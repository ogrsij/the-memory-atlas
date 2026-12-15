// THE MEMORY ATLAS v6 — the five atlas plates.
//
// Art direction: each plate is one shared gouache painting (a vintage
// travel-poster plate in assets/, generated for this game and drawn
// identically on both sides). A difference is a patch of the
// painting's own pixels transformed in place (see patches.js): a
// lantern's hue turned, a window's light put out, a floating lantern
// cloned away by the river beside it. No foreign object is ever drawn
// on the painting, so a changed detail keeps the brush grain, light
// and texture of everything around it, and the original plate alone
// gives no hint where the differences hide. Finding one fades its
// patch out and the altered plate heals back to the original, pixel
// for pixel.
//
// Each scene deals `count` differences from its `pool` per run, in
// the EASY / MEDIUM / HARD proportions of its `quota`. A diff's x/y
// is its centre (hint + spacing), `zones` are the generous hit areas
// covering the detail, and `marker` is the ring drawn when found.

import { buildPatch, renderPlate } from './patches.js';
import { paperGrain, vignette } from './paint.js';

export const PLATE_W = 592;
export const PLATE_H = 470;

// Plate paintings, preloaded and pre-rendered once. Until a painting
// arrives the paper colour stands in; patches are derived from the
// pre-rendered pixels the moment it lands.
const plates = {};
if (typeof Image !== 'undefined') {
  for (const id of ['harbor', 'garden', 'market', 'observatory', 'festival']) {
    const img = new Image();
    img.onload = () => { plates[id] = renderPlate(img, PLATE_W, PLATE_H); };
    img.src = `assets/${id}.jpg`;
  }
}

const patchCache = new Map();
function patchFor(sceneId, diff) {
  const key = `${sceneId}:${diff.id}`;
  if (!patchCache.has(key)) patchCache.set(key, buildPatch(plates[sceneId], diff));
  return patchCache.get(key);
}

// alt: Map of difference id -> patch alpha (1 while unfound, fading
// to 0 in the moment after it is found and the memory heals).
function plate(scene) {
  return (ctx, alt) => {
    const p = plates[scene.id];
    if (p) {
      ctx.drawImage(p.canvas, 0, 0);
      for (const d of scene.pool) {
        const alpha = alt.get ? alt.get(d.id) : (alt.has(d.id) ? 1 : 0);
        if (!alpha) continue;
        const patch = patchFor(scene.id, d);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.drawImage(patch.canvas, patch.x, patch.y);
        ctx.restore();
      }
    } else {
      ctx.fillStyle = '#e9dcbc';
      ctx.fillRect(0, 0, PLATE_W, PLATE_H);
    }
    paperGrain(ctx, PLATE_W, PLATE_H, scene.grainSeed, 0.03);
    vignette(ctx, PLATE_W, PLATE_H);
  };
}

// A pool entry: centre, hit radius, kind, difficulty, label, and the
// patch that alters the painting there. rx/ry size the patch ellipse.
function diff(id, x, y, r, kind, level, label, patch, extra = {}) {
  return {
    id, x, y, r, kind, level, label, patch,
    marker: extra.marker || { x, y, r: Math.max(16, r - 6) },
    ...(extra.zones ? { zones: extra.zones } : {}),
  };
}

const WARM = { h: [12, 62], sMin: 0.32 };
const LIT = { h: [22, 68], sMin: 0.22, lMin: 0.42 };
const PINK = { h: [298, 356], sMin: 0.18 };

export const SCENES = [
  {
    id: 'harbor', chapter: 'CHAPTER 01', name: 'THE SLEEPING HARBOR',
    place: 'A Mediterranean port at morning', seconds: 120, count: 5,
    quota: { EASY: 3, MEDIUM: 2, HARD: 0 }, grainSeed: 11,
    story: 'The harbour woke before the town did, gulls stitching the sky to the sea.',
    pool: [
      diff('h-roof', 60, 270, 34, 'COLOR', 'EASY', 'a terracotta roof',
        { op: 'hue', deg: -45, rx: 52, ry: 15, sel: { h: [8, 48], sMin: 0.28 } }),
      diff('h-sail', 191, 401, 32, 'COLOR', 'EASY', 'the nearest sail',
        { op: 'hue', deg: 150, rx: 19, ry: 34, sel: { lMin: 0.6, sMin: 0.06 } }),
      diff('h-facade', 319, 294, 34, 'COLOR', 'EASY', 'a yellow house',
        { op: 'hue', deg: -40, rx: 34, ry: 32, sel: { h: [32, 62], sMin: 0.22 } }),
      diff('h-gull', 369, 83, 20, 'MISSING', 'MEDIUM', 'a gull over the bay',
        { op: 'remove', dx: 42, dy: -12, rx: 18, ry: 11 }),
      diff('h-boat-r', 554, 353, 26, 'MISSING', 'MEDIUM', 'a sailboat by the point',
        { op: 'remove', dx: -56, dy: 10, rx: 22, ry: 34, feather: 0.5 }),
      diff('h-sun', 527, 79, 30, 'COLOR', 'EASY', 'the morning sun',
        { op: 'hue', deg: -20, satMul: 1.7, rx: 34, ry: 30, sel: { h: [25, 65], sMin: 0.12, lMin: 0.45 } }),
      diff('h-lamp', 516, 196, 20, 'COLOR', 'MEDIUM', 'the lighthouse lamp',
        { op: 'hue', deg: 140, satMul: 1.6, rx: 11, ry: 14, sel: { h: [28, 75], sMin: 0.12, lMin: 0.45 } }),
      diff('h-boat-shift', 465, 343, 24, 'POSITION', 'MEDIUM', 'a small boat',
        { op: 'shift', dx: 20, dy: 0, rx: 30, ry: 28 },
        { zones: [{ x: 465, y: 343, r: 24 }, { x: 485, y: 343, r: 24 }] }),
      diff('h-shutter', 18, 318, 22, 'COLOR', 'MEDIUM', 'the blue shutters',
        { op: 'light', factor: 0.48, rx: 19, ry: 28, sel: { h: [140, 265], sMin: 0.02, lMin: 0.22 } }),
      diff('h-laundry', 197, 307, 22, 'COLOR', 'MEDIUM', 'the laundry line',
        { op: 'light', factor: 0.55, rx: 22, ry: 15, sel: { lMin: 0.42 } }),
      diff('h-pot', 70, 306, 18, 'COLOR', 'MEDIUM', 'a pot on the balcony',
        { op: 'hue', deg: -95, satMul: 1.3, rx: 15, ry: 14, sel: { h: [55, 165], sMin: 0.1 } }),
      diff('h-chimney', 260, 256, 18, 'MISSING', 'MEDIUM', 'a chimney',
        { op: 'remove', dx: 0, dy: 24, rx: 12, ry: 18, feather: 0.5 }),
    ],
  },
  {
    id: 'garden', chapter: 'CHAPTER 02', name: 'THE GLASS GARDEN',
    place: 'A conservatory after rain', seconds: 150, count: 7,
    quota: { EASY: 3, MEDIUM: 3, HARD: 1 }, grainSeed: 28,
    story: 'After the rain, the glass garden held its breath and glowed.',
    pool: [
      diff('g-can', 118, 408, 32, 'COLOR', 'EASY', 'the watering can',
        { op: 'light', factor: 0.58, rx: 36, ry: 30, sel: { h: [70, 200], sMin: 0.02, lMin: 0.18, lMax: 0.85 } }),
      diff('g-pot-r', 463, 349, 36, 'COLOR', 'EASY', 'the pink blooms',
        { op: 'hue', deg: 95, rx: 46, ry: 42, sel: { h: [290, 360], sMin: 0.08 } }),
      diff('g-basket-r', 467, 214, 32, 'SHAPE', 'EASY', 'the hanging basket’s flowers',
        { op: 'scale', k: 0.76, rx: 34, ry: 38 }),
      diff('g-basket-l', 38, 198, 34, 'SHAPE', 'MEDIUM', 'the hanging basket',
        { op: 'scale', k: 0.74, rx: 38, ry: 48 }),
      diff('g-door', 304, 218, 36, 'PATTERN', 'MEDIUM', 'the far doorway',
        { op: 'flip', rx: 34, ry: 52 }),
      diff('g-monstera', 536, 388, 34, 'PATTERN', 'MEDIUM', 'the monstera leaves',
        { op: 'flip', rx: 42, ry: 42 }),
      diff('g-pane', 520, 120, 26, 'COLOR', 'HARD', 'a glass pane',
        { op: 'light', factor: 0.78, rx: 28, ry: 38, sel: { lMin: 0.5 } }),
      diff('g-pot-l', 150, 332, 34, 'COLOR', 'EASY', 'the pink blooms',
        { op: 'hue', deg: -85, rx: 44, ry: 42, sel: PINK }),
      diff('g-fern', 72, 357, 34, 'COLOR', 'MEDIUM', 'the fern',
        { op: 'light', factor: 0.6, rx: 42, ry: 44, sel: { h: [55, 175], sMin: 0.05, lMin: 0.15 } }),
      diff('g-palm', 400, 246, 32, 'SHAPE', 'MEDIUM', 'the palm',
        { op: 'flip', rx: 38, ry: 36 }),
      diff('g-tools', 125, 419, 28, 'MISSING', 'HARD', 'the gardening tools',
        { op: 'remove', dx: 44, dy: 0, rx: 38, ry: 24 }),
      diff('g-pot-cl', 177, 354, 22, 'COLOR', 'HARD', 'a terracotta pot',
        { op: 'hue', deg: 95, satMul: 0.55, rx: 16, ry: 22, sel: { h: [8, 42], sMin: 0.22 } }),
      diff('g-arch', 101, 202, 30, 'COLOR', 'HARD', 'the arched window',
        { op: 'light', factor: 0.76, rx: 25, ry: 46, sel: { lMin: 0.48 } }),
    ],
  },
  {
    id: 'market', chapter: 'CHAPTER 03', name: 'THE SUNDAY MARKET',
    place: 'Stalls under a late sun', seconds: 180, count: 8,
    quota: { EASY: 2, MEDIUM: 4, HARD: 2 }, grainSeed: 45,
    story: 'Sunday smelled of oranges, warm bread, and somebody’s honey.',
    pool: [
      diff('m-oranges', 101, 427, 34, 'COLOR', 'EASY', 'the crate of oranges',
        { op: 'hue', deg: 55, rx: 40, ry: 30, sel: { h: [18, 45], sMin: 0.48 } }),
      diff('m-canopy-l', 86, 234, 38, 'COLOR', 'EASY', 'a striped canopy',
        { op: 'hue', deg: 38, rx: 58, ry: 26, feather: 0.85, sel: { h: [0, 58], sMin: 0.28 } }),
      diff('m-clock', 359, 93, 22, 'SHAPE', 'MEDIUM', 'the clock face',
        { op: 'flip', rx: 17, ry: 19 }),
      diff('m-bouquet', 270, 330, 28, 'SHAPE', 'MEDIUM', 'the flower bouquet',
        { op: 'scale', k: 0.78, rx: 27, ry: 31 }),
      diff('m-bread', 553, 325, 32, 'COLOR', 'MEDIUM', 'the bread loaves',
        { op: 'sat', factor: 0.4, rx: 38, ry: 27, sel: { h: [18, 55], sMin: 0.2 } }),
      diff('m-shutter-l', 36, 133, 26, 'COLOR', 'MEDIUM', 'the blue shutters',
        { op: 'light', factor: 0.52, rx: 17, ry: 36, sel: { h: [140, 265], sMin: 0.02, lMin: 0.22 } }),
      diff('m-dormer', 99, 83, 20, 'COLOR', 'HARD', 'a dormer window',
        { op: 'light', factor: 0.55, rx: 15, ry: 19, sel: { lMin: 0.38 } }),
      diff('m-shutter-r', 568, 164, 24, 'COLOR', 'HARD', 'the green shutters',
        { op: 'light', factor: 0.52, rx: 17, ry: 31, sel: { h: [55, 175], sMin: 0.02, lMin: 0.22 } }),
      diff('m-canopy-m', 180, 240, 34, 'COLOR', 'EASY', 'a striped canopy',
        { op: 'hue', deg: -70, rx: 46, ry: 18, sel: { h: [0, 58], sMin: 0.34 } }),
      diff('m-canopy-r', 548, 245, 34, 'PATTERN', 'MEDIUM', 'a striped canopy',
        { op: 'flip', rx: 46, ry: 25 }),
      diff('m-bunting', 296, 64, 22, 'COLOR', 'MEDIUM', 'a bunting flag',
        { op: 'hue', deg: 125, rx: 13, ry: 16, sel: { sMin: 0.22, lMax: 0.82 } }),
      diff('m-bottles', 43, 320, 30, 'COLOR', 'MEDIUM', 'the bottles',
        { op: 'hue', deg: 70, satMul: 0.5, rx: 36, ry: 25, sel: { h: [18, 65], sMin: 0.25 } }),
      diff('m-flag', 400, 190, 18, 'COLOR', 'HARD', 'a small flag',
        { op: 'hue', deg: 130, satMul: 0.6, rx: 12, ry: 15, sel: { sMin: 0.22, lMax: 0.85 } }),
      diff('m-canopy-c', 300, 245, 30, 'PATTERN', 'HARD', 'a market canopy',
        { op: 'flip', rx: 42, ry: 19 }),
    ],
  },
  {
    id: 'observatory', chapter: 'CHAPTER 04', name: 'THE CELESTIAL ROOM',
    place: 'An astronomer’s quiet dome', seconds: 180, count: 9,
    quota: { EASY: 2, MEDIUM: 4, HARD: 3 }, grainSeed: 62,
    story: 'The astronomer charted the sky by candlelight, one patient star at a time.',
    pool: [
      diff('o-globe', 140, 276, 40, 'COLOR', 'EASY', 'the celestial globe',
        { op: 'light', factor: 0.52, rx: 44, ry: 44, sel: { h: [130, 230], sMin: 0.03, lMin: 0.18 } }),
      diff('o-candle-l', 21, 309, 22, 'COLOR', 'EASY', 'a candle',
        { op: 'light', factor: 0.42, rx: 15, ry: 30, sel: { lMin: 0.48 } }),
      diff('o-moon', 474, 96, 26, 'SHAPE', 'MEDIUM', 'the crescent moon',
        { op: 'scale', k: 0.7, rx: 25, ry: 25 }),
      diff('o-telescope', 486, 235, 38, 'COLOR', 'MEDIUM', 'the brass telescope',
        { op: 'sat', factor: 0.28, rx: 54, ry: 31, sel: { h: [25, 60], sMin: 0.2 } }),
      diff('o-books', 90, 41, 34, 'COLOR', 'MEDIUM', 'the books',
        { op: 'hue', deg: 145, rx: 48, ry: 31, sel: { sMin: 0.12, lMax: 0.8 } }),
      diff('o-rug', 377, 438, 38, 'COLOR', 'MEDIUM', 'the patterned rug',
        { op: 'hue', deg: 98, rx: 54, ry: 20, sel: { h: [150, 270], sMin: 0.12 } }),
      diff('o-scroll', 296, 316, 24, 'POSITION', 'HARD', 'the rolled scroll',
        { op: 'shift', dx: 20, dy: 0, rx: 27, ry: 17 }),
      diff('o-chart', 207, 358, 30, 'PATTERN', 'HARD', 'the star chart',
        { op: 'flip', rx: 36, ry: 23 }),
      diff('o-star', 330, 190, 18, 'MISSING', 'HARD', 'a bright star',
        { op: 'remove', dx: 34, dy: 0, rx: 17, ry: 17 }),
      diff('o-book', 60, 240, 24, 'COLOR', 'EASY', 'a book',
        { op: 'hue', deg: 105, rx: 19, ry: 30, sel: { sMin: 0.22, lMax: 0.75 } }),
      diff('o-armillary', 224, 278, 34, 'COLOR', 'MEDIUM', 'the armillary sphere',
        { op: 'light', factor: 0.52, rx: 36, ry: 38, sel: { h: [25, 62], sMin: 0.18, lMin: 0.3 } }),
      diff('o-candle-c', 191, 316, 22, 'COLOR', 'MEDIUM', 'a candle',
        { op: 'light', factor: 0.45, rx: 13, ry: 26, sel: { lMin: 0.48 } }),
      diff('o-vase', 75, 301, 28, 'PATTERN', 'MEDIUM', 'the vase of branches',
        { op: 'flip', rx: 25, ry: 36 }),
      diff('o-compass', 135, 351, 22, 'PATTERN', 'HARD', 'the compass',
        { op: 'flip', rx: 21, ry: 19 }),
    ],
  },
  {
    id: 'festival', chapter: 'CHAPTER 05', name: 'THE LANTERN FESTIVAL',
    place: 'A river town in celebration', seconds: 210, count: 10,
    quota: { EASY: 2, MEDIUM: 4, HARD: 4 }, grainSeed: 79,
    story: 'On festival night the river carried a second sky, trembling and gold.',
    pool: [
      diff('f-lantern-ur', 519, 106, 26, 'COLOR', 'EASY', 'a lantern on the high string',
        { op: 'hue', deg: 135, rx: 20, ry: 22, sel: WARM }),
      diff('f-window-l', 36, 224, 24, 'COLOR', 'EASY', 'a lit window',
        { op: 'light', factor: 0.36, rx: 17, ry: 27, sel: LIT }),
      diff('f-moon', 63, 45, 26, 'COLOR', 'MEDIUM', 'the moon over the roofs',
        { op: 'light', factor: 0.62, rx: 18, ry: 17, sel: { lMin: 0.62 } }),
      diff('f-lantern-pink', 277, 149, 22, 'COLOR', 'MEDIUM', 'a pink lantern',
        { op: 'hue', deg: 60, rx: 17, ry: 19, sel: PINK }),
      diff('f-canopy-l', 112, 292, 30, 'COLOR', 'MEDIUM', 'a stall canopy',
        { op: 'hue', deg: 40, rx: 35, ry: 14, sel: { h: [8, 55], sMin: 0.34 } }),
      diff('f-float-l', 80, 411, 22, 'MISSING', 'MEDIUM', 'a floating lantern',
        { op: 'remove', dx: 48, dy: 8, rx: 17, ry: 15 }),
      diff('f-window-r', 516, 226, 21, 'COLOR', 'HARD', 'a lit window',
        { op: 'light', factor: 0.38, rx: 16, ry: 23, sel: LIT }),
      diff('f-float-r', 541, 389, 19, 'MISSING', 'HARD', 'a floating lantern',
        { op: 'remove', dx: -46, dy: 6, rx: 15, ry: 13 }),
      diff('f-reflection', 343, 394, 30, 'POSITION', 'HARD', 'the reflection on the river',
        { op: 'shift', dx: 20, dy: 0, rx: 42, ry: 32 }),
      diff('f-window-c', 315, 247, 19, 'COLOR', 'HARD', 'a lit window in the distance',
        { op: 'light', factor: 0.38, rx: 15, ry: 18, sel: LIT }),
      diff('f-lantern-far-r', 582, 107, 20, 'COLOR', 'EASY', 'a lantern on the far string',
        { op: 'hue', deg: -130, rx: 13, ry: 18, sel: WARM },
        { zones: [{ x: 562, y: 86, w: 30, h: 42 }] }),
      diff('f-awning', 30, 266, 26, 'COLOR', 'MEDIUM', 'the striped awning',
        { op: 'hue', deg: 95, rx: 33, ry: 15, sel: { h: [0, 30], sMin: 0.3 } }),
      diff('f-canopy-cl', 181, 292, 28, 'COLOR', 'MEDIUM', 'a pink stall canopy',
        { op: 'hue', deg: -35, rx: 31, ry: 15, sel: { h: [0, 45], sMin: 0.2 } }),
      diff('f-lantern-red', 47, 113, 22, 'COLOR', 'MEDIUM', 'a red lantern',
        { op: 'hue', deg: -135, rx: 18, ry: 20, sel: { h: [348, 28], sMin: 0.3 } }),
      diff('f-lantern-c', 294, 149, 22, 'COLOR', 'MEDIUM', 'a lantern on the string',
        { op: 'hue', deg: 125, rx: 14, ry: 17, sel: WARM }),
      diff('f-canopy-r', 526, 288, 28, 'PATTERN', 'HARD', 'a stall canopy',
        { op: 'flip', rx: 31, ry: 17 }),
      diff('f-lantern-small', 66, 264, 18, 'COLOR', 'HARD', 'a small hanging lantern',
        { op: 'light', factor: 0.34, rx: 13, ry: 15, sel: LIT }),
      diff('f-door', 503, 270, 22, 'COLOR', 'HARD', 'a lit doorway',
        { op: 'light', factor: 0.55, rx: 13, ry: 24, sel: LIT }),
      diff('f-stars', 497, 49, 26, 'MISSING', 'HARD', 'a cluster of stars',
        { op: 'remove', dx: -64, dy: 0, rx: 30, ry: 24 }),
    ],
  },
];

for (const scene of SCENES) scene.draw = plate(scene);

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.count, 0);
export const POOL_DIFFS = SCENES.reduce((n, s) => n + s.pool.length, 0);
