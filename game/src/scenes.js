// THE MEMORY ATLAS v4 — the five atlas plates.
//
// Art direction: each plate is one shared gouache painting (a vintage
// travel-poster plate in assets/, generated for this game and drawn
// identically on both sides) plus a layer of small painted objects
// from sprites.js. A difference is one sprite whose altered state
// differs from its original — colour, pattern, count, position, or
// presence. The background is never drawn twice or varied, so the
// two plates can only differ where a sprite differs; finding a
// difference removes it from the `alt` set and the altered plate
// heals back to the original, pixel for pixel.
//
// Each scene deals `count` differences from its `pool` per run. A
// diff's x/y is its centre (hint + spacing), `zones` are the generous
// hit areas covering the detail in both states, and `marker` is the
// ring drawn when found — sized to the detail itself.

import { drawSprite } from './sprites.js';
import { paperGrain, vignette } from './paint.js';

export const PLATE_W = 592;
export const PLATE_H = 470;

// Plate paintings, preloaded once. The render loop redraws every
// frame, so a plate simply appears when its painting arrives; until
// then the paper colour stands in.
const plateImages = {};
if (typeof Image !== 'undefined') {
  for (const id of ['harbor', 'garden', 'market', 'observatory', 'festival']) {
    const img = new Image();
    img.src = `assets/${id}.jpg`;
    plateImages[id] = img;
  }
}

function plate(id, grainSeed, pool) {
  return (ctx, alt) => {
    const img = plateImages[id];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, 0, 0, PLATE_W, PLATE_H);
    } else {
      ctx.fillStyle = '#e9dcbc';
      ctx.fillRect(0, 0, PLATE_W, PLATE_H);
    }
    // Sprites in painter's order so nearer objects overlap farther ones.
    const ordered = [...pool].sort((a, b) => a.y - b.y);
    for (const d of ordered) drawSprite(ctx, d.sprite, alt.has(d.id));
    paperGrain(ctx, PLATE_W, PLATE_H, grainSeed, 0.03);
    vignette(ctx, PLATE_W, PLATE_H);
  };
}

// A pool entry: game data (centre, hit radius, kind, label, marker)
// plus the sprite that paints it. The sprite defaults to the centre.
function diff(id, x, y, r, kind, label, sprite, extra = {}) {
  return {
    id, x, y, r, kind, label,
    marker: extra.marker || { x, y, r: Math.max(18, r - 5) },
    ...(extra.zones ? { zones: extra.zones } : {}),
    sprite: { x, y, ...sprite },
  };
}

export const SCENES = [
  {
    id: 'harbor', chapter: 'CHAPTER 01', name: 'THE SLEEPING HARBOR',
    place: 'A Mediterranean port at morning', seconds: 120, count: 5,
    story: 'The harbour woke before the town did, gulls stitching the sky to the sea.',
    pool: [
      diff('h-flag', 168, 246, 30, 'COLOR', 'the harbour flag',
        { type: 'flag', s: 26, color: '#c0392b', alt: { color: '#2e8b8b' } }),
      diff('h-gull', 330, 92, 28, 'MISSING', 'a gull over the bay',
        { type: 'gull', s: 26, alt: null }),
      diff('h-pot', 92, 344, 30, 'MISSING', 'the flower pot on the quay',
        { type: 'pot', s: 26, flower: '#d95f76', alt: null }),
      diff('h-sail', 452, 428, 38, 'COLOR', 'the nearest sail',
        { type: 'boat', s: 32, emblem: '#c0392b', pennant: '#2e8b8b', alt: { emblem: '#2e6f8e' } },
        { zones: [{ x: 414, y: 388, w: 78, h: 84 }] }),
      diff('h-barrel', 238, 330, 28, 'COLOR', 'the barrel’s iron bands',
        { type: 'barrel', s: 24, band: '#4a4a52', alt: { band: '#b5452f' } }),
      diff('h-buoy', 520, 430, 28, 'COLOR', 'the harbour buoy',
        { type: 'buoy', s: 24, color: '#c0392b', alt: { color: '#2e8b8b' } }),
      diff('h-kite', 452, 120, 32, 'COLOR', 'a kite over the roofs',
        { type: 'kite', s: 20, color: '#c65a44', bow: '#2e8b8b', alt: { color: '#e8a13c' } },
        { zones: [{ x: 424, y: 92, w: 58, h: 96 }] }),
      diff('h-anchor', 316, 330, 30, 'MISSING', 'the old anchor',
        { type: 'anchor', s: 24, rope: true, alt: null }),
      diff('h-cat', 58, 306, 28, 'EXTRA', 'a cat on the harbour wall',
        { type: 'cat', s: 22, color: '#4a3a30', collar: '#c0392b', orig: null }),
      diff('h-lamp', 532, 188, 26, 'MISSING', 'the lighthouse lamp’s gleam',
        { type: 'sparkle', s: 20, alt: null }),
      diff('h-banner', 252, 264, 26, 'PATTERN', 'a balcony banner',
        { type: 'banner', s: 20, color: '#2e8b8b', pattern: 'stripes', alt: { pattern: 'diamond' } },
        { zones: [{ x: 232, y: 232, w: 42, h: 66 }] }),
      diff('h-crate', 162, 374, 32, 'POSITION', 'the crate of oranges',
        { type: 'crate', s: 26, alt: { dx: 36 } },
        { zones: [{ x: 128, y: 340, w: 104, h: 62 }] }),
    ],
  },
  {
    id: 'garden', chapter: 'CHAPTER 02', name: 'THE GLASS GARDEN',
    place: 'A conservatory after rain', seconds: 150, count: 7,
    story: 'After the rain, the glass garden held its breath and glowed.',
    pool: [
      diff('g-butterfly', 424, 166, 30, 'MISSING', 'the butterfly',
        { type: 'butterfly', s: 20, color: '#7a6fc0', alt: null }),
      diff('g-flower', 140, 336, 30, 'COLOR', 'the tall pink bloom',
        { type: 'pot', s: 28, flower: '#e58bb1', alt: { flower: '#8a6fc9' } }),
      diff('g-rose', 452, 336, 30, 'COLOR', 'the red rose',
        { type: 'pot', s: 28, flower: '#c0392b', blooms: 6, alt: { flower: '#f3e8d2' } }),
      diff('g-can', 178, 428, 34, 'COLOR', 'the watering can',
        { type: 'wateringCan', s: 28, color: '#7d9b8a', alt: { color: '#b87347' } },
        { zones: [{ x: 140, y: 392, w: 96, h: 66 }] }),
      diff('g-mushroom', 520, 428, 28, 'EXTRA', 'a toadstool by the monstera',
        { type: 'mushroom', s: 24, spots: 4, orig: null }),
      diff('g-snail', 296, 404, 28, 'MISSING', 'a snail on the path',
        { type: 'snail', s: 24, alt: null }),
      diff('g-tag', 244, 344, 20, 'PATTERN', 'the plant name tag',
        { type: 'tag', s: 19, pattern: 'flower', alt: { pattern: 'leaf' } }),
      diff('g-frog', 392, 452, 28, 'EXTRA', 'a frog on the warm stones',
        { type: 'frog', s: 24, orig: null }),
      diff('g-lantern', 150, 118, 28, 'COLOR', 'a hanging lantern',
        { type: 'lantern', s: 24, color: '#e8a13c', tassels: 1, alt: { color: '#d95f76' } }),
      diff('g-moth', 214, 182, 28, 'COLOR', 'a second butterfly',
        { type: 'butterfly', s: 19, color: '#e8873a', alt: { color: '#4a7fb5' } }),
      diff('g-pot', 352, 300, 26, 'MISSING', 'a pot by the path',
        { type: 'pot', s: 22, flower: '#f2a65a', blooms: 4, alt: null }),
      diff('g-succulent', 62, 434, 26, 'SHAPE', 'the succulent’s blooms',
        { type: 'pot', s: 22, flower: '#e58bb1', blooms: 3, leaf: '#7fae8e', alt: { blooms: 7 } }),
    ],
  },
  {
    id: 'market', chapter: 'CHAPTER 03', name: 'THE SUNDAY MARKET',
    place: 'Stalls under a late sun', seconds: 180, count: 8,
    story: 'Sunday smelled of oranges, warm bread, and somebody’s honey.',
    pool: [
      diff('m-banner', 300, 70, 30, 'PATTERN', 'the middle bunting flag',
        { type: 'pennant', s: 26, color: '#d9a441', alt: { dot: true } },
        { zones: [{ x: 272, y: 40, w: 58, h: 62 }] }),
      diff('m-sign', 150, 238, 32, 'SHAPE', 'the hanging sign',
        { type: 'sign', s: 26, symbol: 'flower', alt: { symbol: 'star' } }),
      diff('m-apples', 98, 396, 36, 'COLOR', 'the crate of oranges',
        { type: 'crate', s: 30, alt: { contents: ['#c0392b', '#8fae4c', '#d94f3d'] } },
        { zones: [{ x: 58, y: 356, w: 82, h: 72 }] }),
      diff('m-bottle', 238, 330, 28, 'MISSING', 'a teal bottle',
        { type: 'bottle', s: 24, color: '#2e8b8b', label: '#e8a13c', alt: null },
        { zones: [{ x: 220, y: 300, w: 38, h: 62 }] }),
      diff('m-lantern', 472, 250, 30, 'COLOR', 'the stall lantern',
        { type: 'lantern', s: 26, color: '#e8a13c', tassels: 1, alt: { color: '#2e8b8b' } }),
      diff('m-basket', 330, 428, 34, 'EXTRA', 'a basket in the square',
        { type: 'basket', s: 28, orig: null },
        { zones: [{ x: 296, y: 384, w: 70, h: 80 }] }),
      diff('m-crate', 520, 404, 34, 'POSITION', 'the crate by the bread stall',
        { type: 'crate', s: 28, contents: ['#e0aa6e', '#c98f4e', '#e8bd84'], alt: { dx: -38 } },
        { zones: [{ x: 446, y: 368, w: 112, h: 66 }] }),
      diff('m-jar', 392, 330, 28, 'COLOR', 'the honey jar’s lid',
        { type: 'jar', s: 24, bee: true, alt: { lid: '#2e8b8b' } }),
      diff('m-pinwheel', 212, 150, 28, 'SHAPE', 'the pinwheel',
        { type: 'pinwheel', s: 24, angle: 0.4, alt: { angle: 1.25 } },
        { zones: [{ x: 182, y: 118, w: 62, h: 92 }] }),
      diff('m-balloon', 454, 96, 30, 'COLOR', 'a balloon over the square',
        { type: 'balloon', s: 20, color: '#c24a3a', alt: { color: '#2e8b8b', stripe: true } },
        { zones: [{ x: 428, y: 66, w: 54, h: 96 }] }),
      diff('m-hat', 152, 452, 28, 'PATTERN', 'the straw hat',
        { type: 'hat', s: 26, band: '#b5452f', alt: { flower: true } }),
      diff('m-cat', 296, 300, 28, 'MISSING', 'the market cat',
        { type: 'cat', s: 22, color: '#8a5a36', collar: '#2e8b8b', alt: null }),
      diff('m-bread', 548, 320, 30, 'PATTERN', 'the bread crate',
        { type: 'crate', s: 26, contents: ['#e0aa6e', '#d49a58', '#e8bd84'], alt: { contents: ['#a86a34', '#8a5526', '#b57a3e'] } },
        { zones: [{ x: 512, y: 288, w: 76, h: 60 }] }),
      diff('m-flag', 84, 120, 28, 'COLOR', 'a flag on the corner house',
        { type: 'flag', s: 24, color: '#2e6f8e', alt: { color: '#d94f3d', stripe: true } }),
    ],
  },
  {
    id: 'observatory', chapter: 'CHAPTER 04', name: 'THE CELESTIAL ROOM',
    place: 'An astronomer’s quiet dome', seconds: 180, count: 9,
    story: 'The astronomer charted the sky by candlelight, one patient star at a time.',
    pool: [
      diff('o-star', 380, 70, 28, 'MISSING', 'the brightest star',
        { type: 'sparkle', s: 19, alt: null }),
      diff('o-moon', 474, 95, 34, 'SHAPE', 'the moon',
        { type: 'moonShadow', s: 27, x: 488, y: 87, orig: null, alt: {} },
        { marker: { x: 474, y: 95, r: 24 } }),
      diff('o-book', 96, 184, 28, 'COLOR', 'a book on the shelf',
        { type: 'book', s: 24, color: '#b5452f', emblem: true, alt: { color: '#2e6f8e' } },
        { zones: [{ x: 78, y: 156, w: 38, h: 58 }] }),
      diff('o-candle', 250, 370, 30, 'SHAPE', 'the candle flame',
        { type: 'candle', s: 24, lit: true, alt: { lit: false } },
        { zones: [{ x: 232, y: 340, w: 36, h: 60 }] }),
      diff('o-planet', 330, 392, 30, 'SHAPE', 'the little planet',
        { type: 'planet', s: 23, color: '#6a5aa8', alt: { ring: true } }),
      diff('o-scroll', 150, 428, 30, 'COLOR', 'the scroll’s ribbon',
        { type: 'scroll', s: 26, ribbon: '#b5452f', alt: { ribbon: '#2e8b8b' } },
        { zones: [{ x: 112, y: 400, w: 78, h: 52 }] }),
      diff('o-cat', 452, 428, 30, 'EXTRA', 'the astronomer’s cat',
        { type: 'cat', s: 24, color: '#3a3f4a', collar: '#e8bd6b', orig: null }),
      diff('o-hourglass', 296, 292, 26, 'SHAPE', 'the hourglass sand',
        { type: 'hourglass', s: 24, top: 0.82, alt: { top: 0.3 } }),
      diff('o-key', 398, 344, 24, 'MISSING', 'the brass key',
        { type: 'key', s: 22, alt: null }),
      diff('o-constellation', 322, 152, 32, 'SHAPE', 'a stranger in the constellation',
        { type: 'constellation', s: 34, alt: { extra: true } },
        { zones: [{ x: 282, y: 118, w: 84, h: 72 }] }),
      diff('o-book-top', 128, 92, 26, 'PATTERN', 'a book on the top shelf',
        { type: 'book', s: 22, color: '#2e5a6e', bands: 3, alt: { bands: 5 } },
        { zones: [{ x: 110, y: 66, w: 38, h: 54 }] }),
      diff('o-ink', 358, 332, 24, 'MISSING', 'the ink bottle',
        { type: 'bottle', s: 20, color: '#2c3e63', label: '#e8bd6b', alt: null },
        { zones: [{ x: 342, y: 306, w: 34, h: 54 }] }),
      diff('o-pin', 232, 442, 24, 'EXTRA', 'a pin in the star chart',
        { type: 'sparkle', s: 17, color: '#ffe9b8', orig: null }),
      diff('o-orrery', 522, 332, 26, 'COLOR', 'a planet by the telescope',
        { type: 'planet', s: 20, color: '#8a6fc9', alt: { color: '#e8a13c' } }),
      diff('o-chart', 200, 258, 26, 'PATTERN', 'the hanging star chart',
        { type: 'tag', s: 22, pattern: 'leaf', tilt: 0.05, alt: { pattern: 'flower', color: '#7a6fc0' } }),
    ],
  },
  {
    id: 'festival', chapter: 'CHAPTER 05', name: 'THE LANTERN FESTIVAL',
    place: 'A river town in celebration', seconds: 210, count: 10,
    story: 'On festival night the river carried a second sky, trembling and gold.',
    pool: [
      diff('f-moon', 66, 48, 32, 'SHAPE', 'the moon over the roofs',
        { type: 'moonShadow', s: 31, x: 84, y: 41, orig: null, alt: {} },
        { marker: { x: 66, y: 48, r: 24 } }),
      diff('f-lantern-a', 512, 80, 32, 'COLOR', 'a lantern on the high string',
        { type: 'lantern', s: 30, color: '#e8a13c', alt: { color: '#d95f76' } }),
      diff('f-sail', 150, 404, 36, 'COLOR', 'the festival boat’s sail',
        { type: 'boat', s: 34, emblem: '#c0392b', alt: { emblem: '#2e6f8e' } },
        { zones: [{ x: 112, y: 364, w: 78, h: 82 }], marker: { x: 150, y: 400, r: 30 } }),
      diff('f-banner', 54, 296, 28, 'PATTERN', 'a festival banner',
        { type: 'banner', s: 26, color: '#2e8b8b', pattern: 'stripes', alt: { pattern: 'dots' } },
        { zones: [{ x: 30, y: 264, w: 48, h: 70 }] }),
      diff('f-sign', 520, 300, 30, 'SHAPE', 'the stall sign',
        { type: 'sign', s: 26, symbol: 'star', alt: { symbol: 'moon' } }),
      diff('f-drum', 438, 326, 30, 'PATTERN', 'the festival drum’s face',
        { type: 'drum', s: 24, pattern: 'rings', alt: { pattern: 'dots' } }),
      diff('f-cat', 322, 258, 30, 'MISSING', 'a cat on the bridge',
        { type: 'cat', s: 21, color: '#2c3440', collar: '#c0392b', alt: null }),
      diff('f-umbrella', 252, 318, 32, 'COLOR', 'a paper umbrella',
        { type: 'umbrella', s: 30, color: '#c0392b', alt: { color: '#3d4a7a' } },
        { zones: [{ x: 220, y: 286, w: 64, h: 70 }] }),
      diff('f-koi', 336, 438, 28, 'EXTRA', 'a koi in the river',
        { type: 'koi', s: 30, orig: null },
        { zones: [{ x: 292, y: 418, w: 92, h: 44 }] }),
      diff('f-float', 458, 432, 30, 'MISSING', 'a floating lantern',
        { type: 'floatLantern', s: 24, alt: null }),
      diff('f-star', 408, 54, 28, 'MISSING', 'the brightest star',
        { type: 'sparkle', s: 19, alt: null }),
      diff('f-tassel', 44, 138, 30, 'SHAPE', 'a lantern’s tassels',
        { type: 'lantern', s: 24, color: '#d94f3d', tassels: 3, alt: { tassels: 1 } }),
      diff('f-crate', 556, 392, 30, 'POSITION', 'the crate on the embankment',
        { type: 'crate', s: 28, alt: { dx: -36 } },
        { zones: [{ x: 482, y: 356, w: 110, h: 66 }] }),
      diff('f-reflection', 248, 444, 30, 'COLOR', 'a reflection in the river',
        { type: 'reflection', s: 34, alt: { colors: ['rgba(120,220,210,', 'rgba(90,180,200,'] } },
        { zones: [{ x: 208, y: 416, w: 82, h: 54 }] }),
      diff('f-pennant', 196, 96, 26, 'PATTERN', 'a flag on the lantern string',
        { type: 'pennant', s: 22, color: '#2e8b8b', alt: { dot: true } },
        { zones: [{ x: 172, y: 68, w: 50, h: 58 }] }),
      diff('f-pot', 136, 326, 24, 'MISSING', 'a flower pot by the stalls',
        { type: 'pot', s: 22, flower: '#e58bb1', blooms: 4, alt: null }),
      diff('f-barrel', 68, 408, 28, 'COLOR', 'the barrel on the embankment',
        { type: 'barrel', s: 24, band: '#4a4a52', alt: { band: '#2e8b8b' } }),
    ],
  },
];

for (const [i, scene] of SCENES.entries()) {
  scene.draw = plate(scene.id, 11 + i * 17, scene.pool);
}

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.count, 0);
export const POOL_DIFFS = SCENES.reduce((n, s) => n + s.pool.length, 0);
