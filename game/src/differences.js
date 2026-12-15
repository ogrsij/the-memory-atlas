// THE MEMORY ATLAS — difference hunting rules, kept pure for testing.
// A click on either plate is judged against the same plate coordinates;
// the nearest unfound difference inside its radius wins, so generous
// targets never steal a neighbouring find.

export function judgeClick(diffs, found, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of diffs) {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  if (!best) return { result: 'miss', diff: null };
  if (found.has(best.id)) return { result: 'already', diff: best };
  return { result: 'found', diff: best };
}

export function remainingCount(diffs, found) {
  return diffs.filter((d) => !found.has(d.id)).length;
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

// Structural checks over a scene table: counts, bounds, target spacing.
export function auditScenes(scenes, plateW, plateH) {
  const problems = [];
  const seen = new Set();
  for (const scene of scenes) {
    if (!scene.diffs.length) problems.push(`${scene.id}: no differences`);
    for (const d of scene.diffs) {
      if (seen.has(d.id)) problems.push(`${d.id}: duplicate id`);
      seen.add(d.id);
      if (d.x - d.r < 0 || d.x + d.r > plateW || d.y - d.r < 0 || d.y + d.r > plateH) {
        problems.push(`${d.id}: target leaves the plate`);
      }
      if (d.r < 24) problems.push(`${d.id}: target too small (${d.r})`);
    }
    for (let i = 0; i < scene.diffs.length; i++) {
      for (let j = i + 1; j < scene.diffs.length; j++) {
        const a = scene.diffs[i];
        const b = scene.diffs[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < Math.max(a.r, b.r) + 10) {
          problems.push(`${a.id}/${b.id}: targets crowd each other (${Math.round(dist)}px)`);
        }
      }
    }
  }
  return problems;
}
