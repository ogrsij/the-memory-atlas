// THE MEMORY ATLAS — difference hunting rules, kept pure for testing.
// A click on either plate is judged against the same plate coordinates.
// Each difference owns one or more hit zones (circles or rectangles) that
// cover the changed detail in BOTH its original and altered positions, so
// a fair click on the thing that changed is never punished. The nearest
// zone wins, so generous targets never steal a neighbouring find.

import { mulberry } from './paint.js';

// Distance from a point to a zone: 0 inside, else pixels outside its edge.
export function zoneDistance(zone, x, y) {
  if (zone.w !== undefined) {
    const dx = Math.max(zone.x - x, 0, x - (zone.x + zone.w));
    const dy = Math.max(zone.y - y, 0, y - (zone.y + zone.h));
    return Math.hypot(dx, dy);
  }
  return Math.max(0, Math.hypot(x - zone.x, y - zone.y) - zone.r);
}

export function diffZones(diff) {
  return diff.zones && diff.zones.length ? diff.zones : [{ x: diff.x, y: diff.y, r: diff.r }];
}

// Clicks are accepted up to this many pixels outside a zone's edge.
export const CLICK_GRACE = 6;

// Gap between two hit zones: 0 when they overlap, else the shortest
// distance between their edges (circle/rectangle aware).
export function zoneGap(a, b) {
  const rectA = a.w !== undefined ? { x0: a.x, y0: a.y, x1: a.x + a.w, y1: a.y + a.h } : null;
  const rectB = b.w !== undefined ? { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h } : null;
  if (rectA && rectB) {
    const dx = Math.max(rectB.x0 - rectA.x1, rectA.x0 - rectB.x1, 0);
    const dy = Math.max(rectB.y0 - rectA.y1, rectA.y0 - rectB.y1, 0);
    return Math.hypot(dx, dy);
  }
  if (!rectA && !rectB) {
    return Math.max(0, Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r);
  }
  const rect = rectA || rectB;
  const circ = rectA ? b : a;
  const nx = Math.max(rect.x0, Math.min(circ.x, rect.x1));
  const ny = Math.max(rect.y0, Math.min(circ.y, rect.y1));
  return Math.max(0, Math.hypot(circ.x - nx, circ.y - ny) - circ.r);
}

// Smallest gap between any zone of one difference and any zone of another.
export function diffGap(a, b) {
  let min = Infinity;
  for (const za of diffZones(a)) {
    for (const zb of diffZones(b)) min = Math.min(min, zoneGap(za, zb));
  }
  return min;
}

// Two differences may be dealt together only when their centres are well
// apart AND their actual hit zones — each widened by the click grace —
// never overlap, so no single click can match both.
export function diffsCompatible(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y) >= 78 && diffGap(a, b) > CLICK_GRACE * 2;
}

export function judgeClick(diffs, found, x, y) {
  // Unfound differences judge first: a restored detail must never steal
  // a click aimed at a neighbour that is still hidden. Only when no
  // unfound difference matches does a found one answer 'already'.
  for (const wantFound of [false, true]) {
    let best = null;
    let bestScore = Infinity;
    for (const d of diffs) {
      if (found.has(d.id) !== wantFound) continue;
      for (const z of diffZones(d)) {
        const dist = zoneDistance(z, x, y);
        // When zones overlap, the difference whose centre is nearest
        // wins, so a wide zone never steals a small neighbour's click.
        const score = dist * 4 + Math.hypot(x - d.x, y - d.y);
        if (dist <= CLICK_GRACE && score < bestScore) {
          best = d;
          bestScore = score;
        }
      }
    }
    if (best) return { result: wantFound ? 'already' : 'found', diff: best };
  }
  return { result: 'miss', diff: null };
}

export function remainingCount(diffs, found) {
  return diffs.filter((d) => !found.has(d.id)).length;
}

// Pick `count` differences from a scene's candidate pool for one run,
// in the scene's EASY / MEDIUM / HARD quota proportions, so every
// plate mixes a few plain finds with details that melt into the
// painting. Deterministic for a seed: the same seed always deals the
// same plate, while a new expedition (or an Endless plate) reshuffles
// the hunt. The pool is shuffled by the seed, then an exact
// backtracking search deals the first combination that satisfies the
// quota and every spacing constraint (centre distance and real
// hit-zone separation, grace included) — there is no retry loop and
// no constraint-ignoring fallback. If a pool could not satisfy the
// constraints at all, the search reports it through
// `stats.fallbacks` and only then relaxes, widest first.
export function selectDiffs(scene, seed, stats = null) {
  const pool = scene.pool;
  const count = scene.count;
  const quota = scene.quota || null;
  const rnd = mulberry((seed * 2654435761) >>> 0);
  const order = pool.map((d, i) => [rnd(), i, d]).sort((a, b) => a[0] - b[0]).map((e) => e[2]);

  const deal = (compatible, useQuota = true) => {
    const picked = [];
    const left = quota && useQuota ? { ...quota } : null;
    // Remaining candidates per level, for pruning dead branches.
    const remain = {};
    for (const d of order) remain[d.level] = (remain[d.level] || 0) + 1;
    const search = (idx) => {
      if (picked.length === count) return true;
      if (idx >= order.length) return false;
      // Prune: not enough candidates left to fill the plate / quota.
      if (picked.length + (order.length - idx) < count) return false;
      if (left) {
        for (const lv of Object.keys(left)) {
          if (left[lv] > (remain[lv] || 0)) return false;
        }
      }
      const d = order[idx];
      remain[d.level]--;
      if ((!left || left[d.level] > 0) && picked.every((p) => compatible(p, d))) {
        picked.push(d);
        if (left) left[d.level]--;
        if (search(idx + 1)) return true;
        picked.pop();
        if (left) left[d.level]++;
      }
      const ok = search(idx + 1);
      remain[d.level]++;
      return ok;
    };
    return search(0) ? picked : null;
  };

  let picked = deal(diffsCompatible);
  if (!picked) {
    if (stats) stats.fallbacks = (stats.fallbacks || 0) + 1;
    // Relax only the zone gap (keep centre spacing and quota), then
    // the quota, then everything. Pools are audited so this never runs.
    picked = deal((a, b) => Math.hypot(a.x - b.x, a.y - b.y) >= 78)
      || deal(diffsCompatible, false)
      || deal(() => true, false)
      || order.slice(0, count);
  }
  // Stable plate order (top-left to bottom-right) for the FOUND dots.
  return picked.sort((a, b) => (a.y - b.y) || (a.x - b.x));
}

// Combo: finds within eight seconds chain; the multiplier caps at x3.
export function comboMultiplier(chain) {
  return Math.min(3, 1 + Math.max(0, chain - 1) * 0.5);
}

export function findScore(chain, secondsLeft) {
  const base = 100;
  const hurry = Math.round(Math.min(60, Math.max(0, secondsLeft)) * 0.5);
  return Math.round((base + hurry) * comboMultiplier(chain));
}

export function stageBonus(secondsLeft, misses, hintsUsed) {
  return Math.max(0, Math.round(secondsLeft) * 5 - misses * 25 - hintsUsed * 50);
}

export function rankFor(totalScore, accuracy) {
  if (totalScore >= 9000 && accuracy >= 0.9) return 'S — Master Restorer';
  if (totalScore >= 7000) return 'A — Keeper of the Atlas';
  if (totalScore >= 5000) return 'B — Careful Cartographer';
  if (totalScore >= 3000) return 'C — Wandering Reader';
  return 'D — The Atlas Remembers You';
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Structural checks over the candidate pools: counts, bounds, spacing,
// and that every selectable combination keeps its zones apart.
export function auditScenes(scenes, plateW, plateH) {
  const problems = [];
  const seen = new Set();
  for (const scene of scenes) {
    if (scene.pool.length < scene.count) problems.push(`${scene.id}: pool smaller than count`);
    for (const d of scene.pool) {
      if (seen.has(d.id)) problems.push(`${d.id}: duplicate id`);
      seen.add(d.id);
      for (const z of diffZones(d)) {
        const x0 = z.w !== undefined ? z.x : z.x - z.r;
        const y0 = z.w !== undefined ? z.y : z.y - z.r;
        const x1 = z.w !== undefined ? z.x + z.w : z.x + z.r;
        const y1 = z.w !== undefined ? z.y + z.h : z.y + z.r;
        if (x0 < -4 || y0 < -4 || x1 > plateW + 4 || y1 > plateH + 4) {
          problems.push(`${d.id}: zone leaves the plate`);
        }
      }
    }
    // Dealt plates must satisfy the full spacing contract: centre
    // distance and real hit-zone separation including the click grace,
    // with the exact search never falling back.
    const stats = { fallbacks: 0 };
    for (let seed = 1; seed <= 120; seed++) {
      const picked = selectDiffs(scene, seed * 7919, stats);
      if (picked.length !== scene.count) problems.push(`${scene.id}: seed ${seed} dealt ${picked.length}`);
      for (let i = 0; i < picked.length; i++) {
        for (let j = i + 1; j < picked.length; j++) {
          if (!diffsCompatible(picked[i], picked[j])) {
            problems.push(`${scene.id}: ${picked[i].id}/${picked[j].id} incompatible (gap ${Math.round(diffGap(picked[i], picked[j]))}px)`);
          }
        }
      }
    }
    if (stats.fallbacks > 0) problems.push(`${scene.id}: selection fell back ${stats.fallbacks} times`);
  }
  return problems;
}
