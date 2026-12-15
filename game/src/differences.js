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

export function judgeClick(diffs, found, x, y) {
  let best = null;
  let bestScore = Infinity;
  for (const d of diffs) {
    for (const z of diffZones(d)) {
      const dist = zoneDistance(z, x, y);
      // A small grace margin beyond the drawn detail keeps clicks forgiving.
      // When zones overlap, the difference whose centre is nearest wins,
      // so a wide zone never steals a click aimed at a small neighbour.
      const score = dist * 4 + Math.hypot(x - d.x, y - d.y);
      if (dist <= 6 && score < bestScore) {
        best = d;
        bestScore = score;
      }
    }
  }
  if (!best) return { result: 'miss', diff: null };
  if (found.has(best.id)) return { result: 'already', diff: best };
  return { result: 'found', diff: best };
}

export function remainingCount(diffs, found) {
  return diffs.filter((d) => !found.has(d.id)).length;
}

// Pick `count` differences from a scene's candidate pool for one run.
// Deterministic for a seed: the same seed always deals the same plate,
// while a new expedition (or an Endless plate) reshuffles the hunt.
// Picks keep their centres apart so hit zones never crowd each other.
export function selectDiffs(scene, seed) {
  const pool = scene.pool;
  const count = scene.count;
  for (let attempt = 0; attempt < 200; attempt++) {
    const rnd = mulberry((seed * 2654435761 + attempt * 40503) >>> 0);
    const order = pool.map((d, i) => [rnd(), i, d]).sort((a, b) => a[0] - b[0]).map((e) => e[2]);
    const picked = [];
    for (const d of order) {
      if (picked.length >= count) break;
      const clear = picked.every((p) => Math.hypot(p.x - d.x, p.y - d.y) >= 78);
      if (clear) picked.push(d);
    }
    if (picked.length === count) {
      // Stable plate order (top-left to bottom-right) for the FOUND dots.
      return picked.sort((a, b) => (a.y - b.y) || (a.x - b.x));
    }
  }
  return pool.slice(0, count);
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
    // Any pair close enough to crowd must never be dealt together:
    // selectDiffs enforces 78px centre spacing; verify it can always deal.
    for (let seed = 1; seed <= 60; seed++) {
      const picked = selectDiffs(scene, seed * 7919);
      if (picked.length !== scene.count) problems.push(`${scene.id}: seed ${seed} dealt ${picked.length}`);
      for (let i = 0; i < picked.length; i++) {
        for (let j = i + 1; j < picked.length; j++) {
          const dist = Math.hypot(picked[i].x - picked[j].x, picked[i].y - picked[j].y);
          if (dist < 70) problems.push(`${scene.id}: ${picked[i].id}/${picked[j].id} crowd (${Math.round(dist)}px)`);
        }
      }
    }
  }
  return problems;
}
