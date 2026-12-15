// THE MEMORY ATLAS — the five atlas plates.
// Each painter draws one plate from shared scene data. The `alt` set names
// the differences still active on the altered (right) plate; finding one
// removes it from the set, so the plate is visibly restored to the original.
// Every plate carries a pool of candidate differences larger than the
// number dealt per run, so a new expedition reshuffles the hunt. Painters
// must consume seeded randomness identically whether or not a difference
// is active — a branch that skips a draw would repaint half the plate.
//
// v3 art direction: each plate is built around a light source and a
// vanishing point — receding side faces, atmospheric haze, cast shadows
// and light pools — so the pictures read as pages of a travelling atlas
// rather than flat arrangements of shapes.

import {
  mulberry, skyGrad, rr, fillRR, circ, ell, poly, line, curve, shadow,
  paperGrain, vignette, cloud, star, flower, leaf, lantern, windowPane, text,
  shade, gradRect, tileRoof, shutterWindow, stoneWall, woodPlanks, bigLeaf,
  fern, succulent, decoPot, waterLight, glow, lightPool, castShadow, haze,
  house3d, speckle, ripple, sail,
} from './paint.js';

export const PLATE_W = 592;
export const PLATE_H = 470;

// ---------------------------------------------------------------- harbor
// Morning light from the right; the town recedes along a curving quay
// toward the lighthouse headland, hills dissolving into haze behind.
function drawHarbor(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#6fb8cc', '#bfe0d2', '#f6e3bb');
  glow(ctx, 506, 64, 110, 'rgba(247,201,72,0.5)');
  circ(ctx, 506, 64, 29, '#f7c948');
  circ(ctx, 506, 64, 29, 'rgba(255,240,200,0.35)');
  cloud(ctx, 104, 58, 1.05, '#ffffff', 0.94);
  cloud(ctx, 296, 40, 0.8, '#ffffff', 0.88);
  cloud(ctx, 424, 102, 0.62, '#fdf6e3', 0.82);
  cloud(ctx, 180, 118, 0.55, '#ffffff', 0.7);
  const gull = (x, y, s) => {
    curve(ctx, x - 15 * s, y, x - 6 * s, y - 9 * s, x, y, '#33565e', 2.6);
    curve(ctx, x, y, x + 6 * s, y - 9 * s, x + 15 * s, y, '#33565e', 2.6);
    ell(ctx, x, y + 1, 5 * s, 2.6 * s, '#f4f7f5');
  };
  gull(206, 94, 0.85);
  gull(392, 60, 0.65);
  gull(452, 128, 0.55);
  if (!A('h-gull')) gull(322, 88, 1.1);
  // layered hills, each paler with distance, then a band of haze
  poly(ctx, [[0, 300], [90, 214], [190, 262], [300, 204], [420, 266], [592, 224], [592, 344], [0, 344]], '#b3cdb0');
  haze(ctx, 196, 90, 'rgba(230,242,230,0.35)');
  poly(ctx, [[0, 330], [130, 254], [260, 302], [392, 330], [470, 244], [592, 280], [592, 344], [0, 344]], '#84b08e');
  poly(ctx, [[392, 330], [470, 244], [522, 266], [462, 344], [392, 344]], '#6b9a7c');
  speckle(ctx, 0, 230, 592, 110, 17, 90, '#4e7d5a', 0.18, 3);
  // hilltop houses, tiny and hazy
  for (const [hx, hy, s] of [[96, 244, 0.5], [150, 258, 0.42], [330, 240, 0.46]]) {
    fillRR(ctx, hx, hy, 34 * s * 2, 26 * s * 2, 2, 'rgba(246,231,200,0.85)');
    poly(ctx, [[hx - 4, hy + 2], [hx + 34 * s, hy - 20 * s], [hx + 68 * s + 4, hy + 2]], 'rgba(168,87,60,0.85)');
  }
  haze(ctx, 262, 60, 'rgba(240,244,226,0.28)');
  // rocky headland under the lighthouse
  poly(ctx, [[452, 352], [478, 300], [516, 288], [556, 302], [592, 330], [592, 360], [452, 360]], '#7d7468');
  poly(ctx, [[478, 300], [516, 288], [540, 312], [500, 330], [472, 326]], '#8f8578');
  speckle(ctx, 460, 296, 128, 56, 23, 40, '#554e44', 0.25, 3);
  // lighthouse
  const lx = 516;
  castShadow(ctx, lx, 304, 40, 60, -0.35, 0.16);
  poly(ctx, [[lx - 18, 302], [lx - 11, 176], [lx + 11, 176], [lx + 18, 302]], '#f3e8d2');
  poly(ctx, [[lx + 2, 176], [lx + 11, 176], [lx + 18, 302], [lx + 6, 302]], 'rgba(120,90,60,0.20)');
  poly(ctx, [[lx - 15.4, 264], [lx - 13.2, 226], [lx + 13.2, 226], [lx + 15.4, 264]], '#c36e56');
  poly(ctx, [[lx - 12.4, 208], [lx - 11.4, 184], [lx + 11.4, 184], [lx + 12.4, 208]], '#c36e56');
  shutterWindow(ctx, lx - 7, 278, 14, 18, '#33565e', null);
  fillRR(ctx, lx - 16, 160, 32, 6, 2, '#8c5a3c');
  for (let i = 0; i < 5; i++) line(ctx, lx - 14 + i * 7, 160, lx - 14 + i * 7, 148, '#5d4632', 2);
  line(ctx, lx - 16, 148, lx + 16, 148, '#5d4632', 2.4);
  fillRR(ctx, lx - 13, 128, 26, 22, 3, '#33565e');
  windowPane(ctx, lx - 8, 131, 16, 16, '#ffe9a8', '#22343c');
  glow(ctx, lx, 139, 34, 'rgba(255,233,168,0.45)');
  poly(ctx, [[lx - 18, 130], [lx, 106], [lx + 18, 130]], '#8c4a38');
  circ(ctx, lx, 102, 4, '#c5a36a');
  // houses along the quay — side faces recede toward the headland.
  // Drawn right to left so each front overlaps its neighbour's side.
  const houses = [
    { x: 24, w: 94, h: 118, wall: '#f6e7c8', roof: '#c96f4a', shutter: '#548f83' },
    { x: 124, w: 84, h: 142, wall: '#f2c9a4', roof: '#a8573c', shutter: '#2e8b8b' },
    { x: 214, w: 96, h: 108, wall: '#fdf3da', roof: '#c96f4a', shutter: '#b45a3c' },
    { x: 316, w: 80, h: 132, wall: '#eec39b', roof: '#9c5138', shutter: '#33565e' },
  ];
  const rnd = mulberry(101);
  // window light pattern is drawn from the seeded stream in house order
  // BEFORE painting, so painting order can never shift the randomness.
  const litPattern = houses.map(() => [rnd() > 0.45, rnd() > 0.45, rnd() > 0.45, rnd() > 0.45]);
  [...houses].reverse().forEach((hs) => {
    const hi = houses.indexOf(hs);
    const top = 344 - hs.h;
    castShadow(ctx, hs.x + hs.w / 2, 348, hs.w * 1.05, 26, -0.4, 0.15);
    house3d(ctx, hs.x, top + 18, hs.w, hs.h - 18, hs.wall, hs.roof, 24, -15);
    // stone ground floor on the front
    stoneWall(ctx, hs.x, 344 - 34, hs.w, 34, '#c8a982', 20 + hi);
    // chimney with drifting woodsmoke on the last house
    if (hi === 1 || hi === 3) {
      const cx = hs.x + hs.w - 22;
      fillRR(ctx, cx, top - 34, 15, 30, 2, '#a9714f');
      fillRR(ctx, cx - 2, top - 38, 19, 7, 2, '#8c5a3c');
      if (hi === 3) {
        const puff = (px, py, r, a) => { ctx.save(); ctx.globalAlpha = a; ell(ctx, px, py, r, r * 0.72, '#ffffff'); ctx.restore(); };
        puff(cx + 10, top - 50, 9, 0.75);
        puff(cx + 22, top - 64, 12, 0.55);
        if (!A('h-smoke')) puff(cx + 38, top - 80, 15, 0.4);
      }
    }
    for (let rI = 0; rI < 2; rI++) {
      for (let cI = 0; cI < 2; cI++) {
        const wx = hs.x + 15 + cI * (hs.w - 46);
        const wy = top + 24 + rI * 42;
        const lit = litPattern[hi][rI * 2 + cI] ? '#ffe9a8' : '#7fb3ba';
        let shutter = hs.shutter;
        if (hi === 1 && rI === 0 && cI === 0 && A('h-shutter')) shutter = null;
        shutterWindow(ctx, wx, wy, 17, 23, lit, shutter);
        fillRR(ctx, wx - 4, wy + 27, 25, 6, 2, '#7a4a2b');
        flower(ctx, wx + 2, wy + 29, 4.2, '#e2795b', '#f7c948');
        flower(ctx, wx + 10, wy + 27, 4.2, '#d95f76', '#fff3d6');
        flower(ctx, wx + 17, wy + 29, 4.2, '#f2a65a', '#8c4a38');
        leaf(ctx, wx + 6, wy + 31, 9, 0.7, '#59855e');
        leaf(ctx, wx + 14, wy + 31, 9, 2.2, '#4e7d4a');
      }
    }
    if (hi === 1) {
      const by = top + 78;
      fillRR(ctx, hs.x + 8, by + 26, hs.w - 16, 5, 2, '#6b4a30');
      for (let i = 0; i <= 8; i++) line(ctx, hs.x + 12 + i * ((hs.w - 24) / 8), by, hs.x + 12 + i * ((hs.w - 24) / 8), by + 26, '#5d4632', 2);
      line(ctx, hs.x + 8, by, hs.x + hs.w - 8, by, '#5d4632', 3);
      flower(ctx, hs.x + 22, by + 4, 5, '#e85d8a', '#f7c948');
      flower(ctx, hs.x + hs.w - 22, by + 4, 5, '#f2a65a', '#8c4a38');
    }
    // arched door with step and lantern
    const dx = hs.x + hs.w / 2;
    fillRR(ctx, dx - 12, 344 - 44, 24, 44, 10, '#6b4a30');
    line(ctx, dx, 344 - 42, dx, 344 - 2, 'rgba(40,24,12,0.6)', 2);
    circ(ctx, dx + 6, 344 - 22, 2.6, '#c5a36a');
    fillRR(ctx, dx - 16, 342, 32, 5, 2, '#9c8468');
    lantern(ctx, dx + 24, 344 - 52, 7, '#f2a65a', '#5d3423');
  });
  // laundry line strung between the first two houses — harbour life
  curve(ctx, 112, 252, 128, 262, 142, 248, 'rgba(90,70,50,0.8)', 1.8);
  poly(ctx, [[116, 254], [126, 257], [125, 272], [117, 270]], '#fdf3da');
  poly(ctx, [[128, 257], [138, 254], [139, 268], [129, 271]], '#7fb3ba');
  // the lit window that goes dark (house three, upper right)
  shutterWindow(ctx, 279, 260, 17, 23, A('h-window') ? '#33565e' : '#ffd873', '#b45a3c');
  if (!A('h-window')) glow(ctx, 288, 272, 26, 'rgba(255,216,115,0.35)');
  // flag on the tall house
  const fx = 166;
  line(ctx, fx, 204, fx, 150, '#5d4632', 3.2);
  poly(ctx, [[fx, 150], [fx + 36, 159], [fx, 170]], A('h-flag') ? '#2e8b8b' : '#d94f3d');
  poly(ctx, [[fx, 163], [fx + 24, 159.5], [fx, 170]], 'rgba(0,0,0,0.14)');
  circ(ctx, fx, 148, 3.6, '#c5a36a');
  // stone quay with a sunlit top edge and lamp posts
  stoneWall(ctx, 0, 340, PLATE_W, 18, '#b08968', 31);
  gradRect(ctx, 0, 340, PLATE_W, 5, 'rgba(255,240,210,0.55)', 'rgba(255,240,210,0)');
  for (const px of [70, 262, 452]) {
    castShadow(ctx, px + 8, 344, 26, 30, -0.4, 0.14);
    line(ctx, px, 342, px, 296, '#33565e', 4);
    curve(ctx, px, 296, px + 4, 286, px + 14, 286, '#33565e', 3.4);
    lantern(ctx, px + 16, 298, 8, '#ffe9a8', '#33565e');
  }
  // sea: gradient, sun glitter path, wavy reflections of the town
  const sea = ctx.createLinearGradient(0, 358, 0, PLATE_H);
  sea.addColorStop(0, '#43a7b8');
  sea.addColorStop(0.5, '#2b84a0');
  sea.addColorStop(1, '#1f6f86');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 358, PLATE_W, PLATE_H - 358);
  for (const hs of houses) {
    for (let i = 0; i < 7; i++) {
      ctx.save();
      ctx.globalAlpha = 0.20 - i * 0.024;
      ripple(ctx, hs.x + hs.w / 2 + (i % 2 ? 7 : -7), 366 + i * 13, hs.w * (0.86 - i * 0.05), hs.wall, 5.5 - i * 0.4, 2.6);
      ctx.restore();
    }
  }
  // sun glitter under the morning sun
  const glit = mulberry(77);
  for (let i = 0; i < 42; i++) {
    const gy = 364 + glit() * 100;
    const spread = 26 + (gy - 358) * 0.55;
    const gx = 506 + (glit() - 0.5) * spread * 2;
    ctx.save();
    ctx.globalAlpha = 0.25 + glit() * 0.5;
    ripple(ctx, gx, gy, 12 + glit() * 30, '#ffe9a8', 2.6, 2);
    ctx.restore();
  }
  waterLight(ctx, 0, 362, 430, 100, 78);
  // wave rows shrinking toward the horizon
  for (let row = 0; row < 5; row++) {
    const wy = 374 + row * 21;
    for (let i = 0; i < 7; i++) {
      const wx = 36 + i * 84 + (row % 2) * 38;
      ctx.save();
      ctx.globalAlpha = 0.16 + row * 0.05;
      ripple(ctx, wx, wy, 34 + row * 7, '#eaf6f2', 2.4, 2.6);
      ctx.restore();
    }
  }
  // boats: curved hulls, billowing sails, rigging
  const boat = (x, y, s, sailColor, hull, rigging = true) => {
    ell(ctx, x, y + 36 * s, 60 * s, 5.5 * s, 'rgba(255,255,255,0.28)');
    ripple(ctx, x, y + 40 * s, 96 * s, 'rgba(255,255,255,0.35)', 2.4, 2.4);
    line(ctx, x, y - 70 * s, x, y + 10 * s, '#5d4632', 3.6 * s);
    if (rigging) {
      line(ctx, x, y - 68 * s, x + 54 * s, y + 6 * s, 'rgba(60,42,26,0.75)', 1.7 * s);
      line(ctx, x, y - 68 * s, x - 50 * s, y + 6 * s, 'rgba(60,42,26,0.75)', 1.7 * s);
    }
    sail(ctx, x + 5 * s, y - 66 * s, y - 4 * s, 41 * s, sailColor, 1);
    sail(ctx, x - 5 * s, y - 56 * s, y - 4 * s, 31 * s, '#fdf6e3', -1);
    poly(ctx, [[x, y - 72 * s], [x + 20 * s, y - 68 * s], [x, y - 62 * s]], '#d94f3d');
    // curved hull with a shaded belly and bright gunwale
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(x - 56 * s, y + 4 * s);
    ctx.quadraticCurveTo(x, y + 40 * s, x + 58 * s, y + 4 * s);
    ctx.quadraticCurveTo(x + 30 * s, y + 14 * s, x, y + 14 * s);
    ctx.quadraticCurveTo(x - 30 * s, y + 14 * s, x - 56 * s, y + 4 * s);
    ctx.fill();
    ctx.save();
    ctx.clip();
    gradRect(ctx, x - 58 * s, y + 2 * s, 118 * s, 40 * s, 'rgba(255,240,210,0.20)', 'rgba(0,0,0,0.22)');
    ctx.restore();
    curve(ctx, x - 56 * s, y + 4 * s, x, y + 17 * s, x + 58 * s, y + 4 * s, '#f3e8d2', 3.2 * s);
    for (let i = 0; i < 4; i++) circ(ctx, x + (-30 + i * 20) * s, y + 21 * s, 3.4 * s, '#f3e8d2');
  };
  boat(150, 400, 1, A('h-sail') ? '#e2795b' : '#fdf6e3', '#8c4a38');
  boat(392, 418, 0.78, '#fdf6e3', '#33565e', !A('h-rope'));
  boat(518, 394, 0.58, '#f6e7c8', '#6b4a30');
  // flower pot on the quay
  if (!A('h-pot')) {
    decoPot(ctx, 438, 316, 0.95);
    leaf(ctx, 438, 312, 24, -2.2, '#4e7d4a');
    leaf(ctx, 438, 312, 26, -1.2, '#5d8f55');
    leaf(ctx, 438, 312, 22, -0.5, '#4e7d4a');
    flower(ctx, 424, 296, 8.5, '#e2795b', '#f7c948');
    flower(ctx, 452, 294, 8.5, '#d95f76', '#fff3d6');
    flower(ctx, 438, 286, 9.5, '#f2a65a', '#8c4a38');
  }
  // crates, barrels, coiled rope, a fishing net and the harbour cat
  woodPlanks(ctx, 48, 314, 32, 28, '#a97c50', false, 41);
  line(ctx, 48, 314, 80, 342, 'rgba(80,55,35,0.55)', 2.2);
  line(ctx, 80, 314, 48, 342, 'rgba(80,55,35,0.55)', 2.2);
  const barrel = (bx, by, band) => {
    castShadow(ctx, bx, by + 16, 30, 12, -0.4, 0.16);
    ell(ctx, bx, by, 14, 17, '#9c6b42');
    ell(ctx, bx - 4, by, 8, 16, 'rgba(255,240,210,0.18)');
    ctx.strokeStyle = band;
    ctx.lineWidth = 3;
    for (const oy of [-9, 0, 9]) {
      ctx.beginPath();
      ctx.ellipse(bx, by + oy, 14 - Math.abs(oy) * 0.22, 4.6, 0, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
    ell(ctx, bx, by - 16, 11, 3.6, '#b98a5c');
  };
  barrel(102, 328, A('h-barrel') ? '#c5a36a' : '#5d4632');
  barrel(128, 332, '#5d4632');
  ctx.strokeStyle = '#c9a876';
  ctx.lineWidth = 3.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(216, 338 - i * 3, 17 - i * 4, 5.4 - i, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // net draped over the quay edge
  ctx.save();
  ctx.strokeStyle = 'rgba(90,110,100,0.55)';
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 6; i++) {
    line(ctx, 330 + i * 9, 344, 336 + i * 9, 366, 'rgba(90,110,100,0.55)', 1.3);
    line(ctx, 330, 348 + i * 4, 378, 348 + i * 4, 'rgba(90,110,100,0.45)', 1.3);
  }
  ctx.restore();
  // the harbour cat, watching the boats
  ell(ctx, 252, 334, 13, 9, '#4a4238');
  circ(ctx, 263, 326, 7.5, '#4a4238');
  poly(ctx, [[258, 321], [260, 314], [264, 320]], '#4a4238');
  poly(ctx, [[265, 320], [269, 314], [270, 321]], '#4a4238');
  curve(ctx, 240, 338, 228, 336, 230, 326, '#4a4238', 4);
  ell(ctx, 256, 331, 6, 4, 'rgba(255,240,210,0.25)');
  // foreground mooring posts frame the plate
  for (const [px, py, s] of [[16, 470, 1], [576, 470, 1.15]]) {
    fillRR(ctx, px - 9 * s, py - 74 * s, 18 * s, 78 * s, 5, '#4a3626');
    ell(ctx, px, py - 74 * s, 10 * s, 4.5 * s, '#6b4a30');
    ctx.strokeStyle = '#c9a876';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.ellipse(px, py - 58 * s, 11 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
    ripple(ctx, px, py - 2, 54 * s, 'rgba(255,255,255,0.3)', 2.6, 2.4);
  }
  paperGrain(ctx, PLATE_W, PLATE_H, 11);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ---------------------------------------------------------------- garden
// One-point perspective conservatory: glass walls and roof ribs converge
// on a tall arched window, the gravel path leads to its door, and every
// plant is rooted in soil, a pot, or a hanging basket.
function drawGarden(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#cfe6d8', '#f3ecd4', '#e2d2ac');
  // the garden beyond the glass: hazy tree line and hills
  glow(ctx, 486, 56, 170, 'rgba(255,240,190,0.6)');
  poly(ctx, [[0, 210], [120, 150], [280, 196], [430, 142], [592, 196], [592, 320], [0, 320]], '#a9c8a4');
  const treeRnd = mulberry(202);
  for (let i = 0; i < 26; i++) {
    const x = treeRnd() * 592;
    const y = 196 + treeRnd() * 66;
    const s = 20 + treeRnd() * 30;
    ell(ctx, x, y, s, s * 0.72, ['#8fb98e', '#7cab7e', '#9dc49a'][i % 3]);
    line(ctx, x, y + s * 0.5, x, y + s * 0.95, '#7a8a6a', 3);
  }
  haze(ctx, 150, 130, 'rgba(238,246,226,0.4)');
  // back arched window (the vanishing focus) with mullions and a door
  const arch = (inset) => {
    ctx.beginPath();
    ctx.moveTo(196 + inset, 336);
    ctx.lineTo(196 + inset, 168);
    ctx.quadraticCurveTo(196 + inset, 66 + inset, 296, 60 + inset);
    ctx.quadraticCurveTo(396 - inset, 66 + inset, 396 - inset, 168);
    ctx.lineTo(396 - inset, 336);
    ctx.closePath();
  };
  arch(0);
  const archG = ctx.createLinearGradient(0, 60, 0, 336);
  archG.addColorStop(0, 'rgba(255,248,216,0.75)');
  archG.addColorStop(1, 'rgba(214,232,204,0.45)');
  ctx.fillStyle = archG;
  ctx.fill();
  ctx.save();
  arch(0);
  ctx.clip();
  // trees seen through the arch, softer with distance
  for (const [x, y, s, c] of [[238, 210, 44, '#9dc49a'], [352, 196, 52, '#8fb98e'], [296, 240, 38, '#a9c8a4']]) {
    ell(ctx, x, y, s, s * 0.74, c);
    line(ctx, x, y + s * 0.5, x, y + s * 1.15, '#7a8a6a', 4);
  }
  glow(ctx, 348, 110, 80, 'rgba(255,240,190,0.55)');
  ctx.restore();
  ctx.strokeStyle = 'rgba(62,102,92,0.85)';
  ctx.lineWidth = 5;
  arch(0);
  ctx.stroke();
  ctx.lineWidth = 2.6;
  for (const mx of [246, 296, 346]) line(ctx, mx, 336, mx, mx === 296 ? 62 : 92, 'rgba(62,102,92,0.7)', 2.6);
  for (const my of [150, 216, 278]) line(ctx, 198, my, 394, my, 'rgba(62,102,92,0.55)', 2.2);
  // arched door at the path's end
  fillRR(ctx, 272, 262, 48, 76, 20, '#4e6b5a');
  fillRR(ctx, 278, 268, 36, 70, 16, '#5d7f6a');
  line(ctx, 296, 270, 296, 336, 'rgba(30,48,40,0.6)', 2.4);
  circ(ctx, 288, 306, 3, '#c5a36a');
  circ(ctx, 304, 306, 3, '#c5a36a');
  ell(ctx, 296, 340, 40, 6, 'rgba(90,70,40,0.25)');
  // side glass walls converging on the arch; roof ribs overhead
  ctx.strokeStyle = 'rgba(70,110,100,0.55)';
  for (const [x0, y0, x1, y1] of [
    [0, 470, 196, 336], [0, 330, 196, 262], [0, 190, 196, 186], [0, 60, 214, 96],
    [592, 470, 396, 336], [592, 330, 396, 262], [592, 190, 396, 186], [592, 60, 378, 96],
  ]) {
    line(ctx, x0, y0, x1, y1, 'rgba(70,110,100,0.55)', 3.4);
  }
  for (const t of [0.22, 0.45, 0.68]) {
    const lx2 = 196 * t;
    line(ctx, lx2, 470 - 134 * t, lx2, 60 + 36 * t, 'rgba(70,110,100,0.4)', 2.6);
    const rx2 = 592 - 196 * t;
    line(ctx, rx2, 470 - 134 * t, rx2, 60 + 36 * t, 'rgba(70,110,100,0.4)', 2.6);
  }
  ctx.strokeStyle = 'rgba(62,102,92,0.6)';
  ctx.lineWidth = 3.4;
  for (const [rx, ry, top] of [[150, 470, 26], [240, 470, 18], [352, 470, 18], [442, 470, 26]]) {
    ctx.beginPath();
    ctx.moveTo(rx - 150, ry);
    ctx.quadraticCurveTo(rx, top, rx + 150, ry);
    ctx.stroke();
  }
  circ(ctx, 296, 24, 8, '#c5a36a');
  // glass sheen on the side walls
  poly(ctx, [[30, 120], [120, 96], [170, 220], [70, 260]], 'rgba(255,255,255,0.14)');
  poly(ctx, [[470, 92], [560, 116], [522, 252], [440, 214]], 'rgba(255,255,255,0.12)');
  // one diamond pane changes tint (right wall)
  poly(ctx, [[452, 78], [478, 108], [452, 140], [426, 108]], A('g-pane') ? '#f2a65a' : 'rgba(150,205,200,0.8)');
  poly(ctx, [[452, 78], [478, 108], [452, 140]], 'rgba(255,255,255,0.35)');
  ctx.strokeStyle = 'rgba(70,110,100,0.75)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(452, 78); ctx.lineTo(478, 108); ctx.lineTo(452, 140); ctx.lineTo(426, 108);
  ctx.closePath(); ctx.stroke();
  // floor: perspective tiles converging on the door
  poly(ctx, [[0, 470], [196, 336], [396, 336], [592, 470]], '#e6d7b4');
  ctx.strokeStyle = 'rgba(150,124,84,0.45)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 8; i++) {
    const bx = i * 74;
    line(ctx, bx, 470, 196 + i * 25, 336, 'rgba(150,124,84,0.45)', 2);
  }
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const y = 344 + Math.pow(t, 1.6) * 122;
    const inset = 196 * (1 - Math.pow(t, 1.6));
    line(ctx, inset, y, 592 - inset, y, 'rgba(150,124,84,0.45)', 2);
  }
  speckle(ctx, 0, 344, 592, 126, 29, 130, '#b89a6a', 0.14, 2.4);
  // gravel path to the door, stepping stones growing toward the viewer
  poly(ctx, [[246, 470], [280, 340], [314, 340], [358, 470]], '#dcc7a0');
  speckle(ctx, 250, 350, 104, 116, 31, 70, '#b89a6a', 0.2, 2);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    ell(ctx, 298 + (i % 2) * 10 - 5, 356 + t * 100, 15 + t * 13, 5.5 + t * 3.4, i % 2 ? '#c9ae7e' : '#d3ba8c');
    ell(ctx, 298 + (i % 2) * 10 - 5, 354 + t * 100, 15 + t * 13, 5.5 + t * 3.4, 'rgba(255,248,230,0.35)');
  }
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    fillRR(ctx, 252 + (280 - 252) * (1 - t) - 6, 348 + t * 112, 13, 8, 2, '#b45a3c');
    fillRR(ctx, 322 + (352 - 322) * t, 348 + t * 112, 13, 8, 2, '#b45a3c');
  }
  // light shafts from the high right glass, pools on the floor
  ctx.save();
  for (const [sx, sw] of [[330, 110], [462, 76]]) {
    const g = ctx.createLinearGradient(sx, 30, sx - 90, 450);
    g.addColorStop(0, 'rgba(255,246,200,0.30)');
    g.addColorStop(1, 'rgba(255,246,200,0)');
    ctx.fillStyle = g;
    poly(ctx, [[sx, 30], [sx + sw, 30], [sx + sw - 110, 452], [sx - 110, 452]], g);
  }
  ctx.restore();
  lightPool(ctx, 330, 436, 96, 20, 'rgba(255,240,190,0.35)');
  lightPool(ctx, 150, 452, 80, 16, 'rgba(255,240,190,0.26)');
  // mid-ground planting rows receding along both walls (rooted in soil)
  const soilRow = (x0, y, w, seed, palette) => {
    const r = mulberry(seed);
    ell(ctx, x0 + w / 2, y + 14, w / 2, 15, '#5d4030');
    ell(ctx, x0 + w / 2, y + 9, w / 2 - 4, 12, '#6e4c36');
    for (let i = 0; i < 16; i++) {
      const x = x0 + 8 + r() * (w - 16);
      const stemH = 20 + r() * 26;
      curve(ctx, x, y + 12, x + 3, y + 12 - stemH * 0.6, x, y + 12 - stemH, '#4e7d4a', 2.4);
      leaf(ctx, x, y + 6 - stemH * 0.5, 16, -2.4 + r(), '#59855e');
      leaf(ctx, x, y + 2 - stemH * 0.7, 15, -0.7 + r() * 0.6, '#679a68');
      flower(ctx, x, y + 10 - stemH, 5.5 + r() * 4, palette[i % palette.length], '#f7c948');
    }
  };
  soilRow(26, 322, 150, 41, ['#f4b8c1', '#fdf3da', '#e85d8a']);
  soilRow(420, 322, 148, 43, ['#f2a65a', '#fdf3da', '#d95f76']);
  // hanging baskets on chains, trailing over the path edges
  const hanging = (x, y, s, bloom) => {
    line(ctx, x, 30, x, y - 16 * s, 'rgba(90,70,50,0.8)', 2);
    line(ctx, x - 14 * s, y - 2 * s, x, y - 16 * s, 'rgba(90,70,50,0.8)', 1.8);
    line(ctx, x + 14 * s, y - 2 * s, x, y - 16 * s, 'rgba(90,70,50,0.8)', 1.8);
    poly(ctx, [[x - 17 * s, y], [x + 17 * s, y], [x + 11 * s, y + 15 * s], [x - 11 * s, y + 15 * s]], '#8c5a3c');
    ell(ctx, x, y, 17 * s, 5 * s, '#6e4c36');
    for (let i = 0; i < 7; i++) {
      const a = -2.6 + i * 0.42;
      leaf(ctx, x, y - 2 * s, 24 * s, a, i % 2 ? '#59855e' : '#679a68');
    }
    flower(ctx, x - 12 * s, y - 10 * s, 7 * s, bloom, '#f7c948');
    flower(ctx, x + 12 * s, y - 12 * s, 7 * s, bloom, '#fff3d6');
    curve(ctx, x - 14 * s, y + 8 * s, x - 20 * s, y + 30 * s, x - 15 * s, y + 48 * s, '#59855e', 2.2);
    leaf(ctx, x - 17 * s, y + 30 * s, 13 * s, 2.4, '#679a68');
    leaf(ctx, x - 15 * s, y + 46 * s, 12 * s, 0.8, '#59855e');
  };
  hanging(96, 128, 1, '#e85d8a');
  hanging(508, 196, 0.9, '#f2a65a');
  // hanging vine with flowers, top left (one bloom is a difference)
  curve(ctx, 138, 44, 150, 120, 166, 196, '#4e7d4a', 3);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const vx = 140 + t * 26 + Math.sin(t * 5) * 7;
    const vy = 62 + t * 128;
    leaf(ctx, vx, vy, 24, i % 2 ? -0.5 : 2.6, i % 2 ? '#679a68' : '#59855e');
    if (i === 2) {
      if (!A('g-vine')) flower(ctx, vx + 12, vy + 4, 9, '#e85d8a', '#f7c948');
    } else if (i % 2 === 0) {
      flower(ctx, vx + 12, vy + 4, 8, '#f4b8c1', '#f7c948');
    }
  }
  // great palms rooted in corner beds; one frond turns
  const palm = (x, y, base, s = 1) => {
    ell(ctx, x, y + 96 * s, 44 * s, 11 * s, '#5d4030');
    curve(ctx, x, y + 96 * s, x - 6 * s, y + 48 * s, x, y, '#7a5c3e', 9 * s);
    for (let i = 0; i < 6; i++) bigLeaf(ctx, x, y, 92 * s, base + i * 0.42, i % 2 ? '#4e7d4a' : '#5d8f55');
    circ(ctx, x, y, 7 * s, '#6b4a30');
  };
  palm(80, 252, -2.55, 0.92);
  palm(516, 258, -0.85, 0.92);
  curve(ctx, 196, 356, 190, 312, 196, 272, '#7a5c3e', 8);
  ell(ctx, 196, 360, 38, 10, '#5d4030');
  bigLeaf(ctx, 196, 272, 96, A('g-leaf') ? -0.22 : -1.88, '#679a68');
  bigLeaf(ctx, 196, 272, 82, -2.4, '#59855e');
  bigLeaf(ctx, 196, 272, 82, -1.32, '#7fae7c');
  bigLeaf(ctx, 196, 272, 76, -0.72, '#5d8f55');
  circ(ctx, 196, 272, 7, '#6b4a30');
  // foreground flower beds with soil, edging stones and layered blooms
  const bed = (x0, seed, palette) => {
    const r = mulberry(seed);
    castShadow(ctx, x0 + 82, 432, 180, 22, -0.35, 0.13);
    ell(ctx, x0 + 82, 408, 96, 31, '#5d4030');
    ell(ctx, x0 + 82, 400, 92, 27, '#6e4c36');
    speckle(ctx, x0, 380, 164, 44, seed + 5, 46, '#4a3226', 0.3, 2.4);
    for (let i = 0; i < 9; i++) {
      ell(ctx, x0 + 2 + i * 20, 424 + Math.sin(i * 1.2) * 3, 10, 6, '#b8a888');
      ell(ctx, x0 + 2 + i * 20, 421 + Math.sin(i * 1.2) * 3, 8, 4, '#cbbc9c');
    }
    for (let i = 0; i < 30; i++) {
      const x = x0 + 8 + r() * 152;
      const y = 374 + r() * 34;
      curve(ctx, x, y + 16, x + 2, y + 8, x, y + 3, '#4e7d4a', 2.2);
      leaf(ctx, x, y + 9, 17, -1.9 + r() * 1.2, i % 2 ? '#59855e' : '#679a68');
      flower(ctx, x, y, 6 + r() * 4.5, palette[i % palette.length], '#f7c948');
    }
  };
  bed(14, 31, ['#e2795b', '#f2a65a', '#fdf3da']);
  bed(402, 47, ['#d95f76', '#f4b8c1', '#fdf3da']);
  // plant name tag in the left bed; its stripe pattern changes
  line(ctx, 196, 412, 196, 390, '#8c5a3c', 3.4);
  fillRR(ctx, 178, 368, 36, 24, 3, '#f6ecd4');
  ctx.strokeStyle = '#8c5a3c';
  ctx.lineWidth = 1.8;
  rr(ctx, 178, 368, 36, 24, 3);
  ctx.stroke();
  if (A('g-tag')) {
    fillRR(ctx, 182, 374, 28, 5, 2, '#c0392b');
    fillRR(ctx, 182, 383, 28, 5, 2, '#c0392b');
  } else {
    line(ctx, 184, 376, 208, 376, '#7a6a4a', 2.4);
    line(ctx, 184, 384, 202, 384, '#7a6a4a', 2.4);
  }
  // hero flowers whose colour is a difference, rooted in the beds
  const hero = (x, y, color) => {
    curve(ctx, x, y + 38, x + 4, y + 18, x, y + 6, '#4e7d4a', 3.4);
    bigLeaf(ctx, x, y + 30, 30, -0.4, '#59855e');
    bigLeaf(ctx, x, y + 34, 26, 2.7, '#679a68');
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      ell(ctx, x + Math.cos(ang) * 11, y + Math.sin(ang) * 11, 10, 6.4, shade(color, i % 2 ? 0.92 : 1.08), ang);
    }
    circ(ctx, x, y, 7, '#f7c948');
    circ(ctx, x - 2, y - 2, 2.4, '#e0a32e');
  };
  hero(120, 330, A('g-flower') ? '#8e6cc8' : '#e85d8a');
  hero(352, 318, A('g-rose') ? '#f2a65a' : '#d94f3d');
  hero(468, 340, '#f4b8c1');
  // foreground fern whose fronds thin out
  fern(ctx, 56, 452, 86, '#4e7d4a', A('g-fern') ? 5 : 8, 97);
  fern(ctx, 548, 456, 74, '#59855e', 8, 101);
  // pots row: decorated pots, each plant different, shadows cast left
  const potPlant = (x, y, s, kind, bloom) => {
    castShadow(ctx, x, y + 32 * s, 52 * s, 16 * s, -0.35, 0.15);
    decoPot(ctx, x, y, s);
    if (kind === 'fern') fern(ctx, x, y - 4 * s, 52 * s, '#59855e', 7, x);
    else if (kind === 'succulent') succulent(ctx, x, y - 12 * s, 24 * s, '#7fae8e', 9);
    else {
      for (let i = 0; i < 5; i++) bigLeaf(ctx, x, y - 6 * s, 40 * s, -2.5 + i * 0.45, i % 2 ? '#4e7d4a' : '#679a68');
      flower(ctx, x - 14 * s, y - 34 * s, 9 * s, bloom, '#f7c948');
      flower(ctx, x + 15 * s, y - 38 * s, 9 * s, bloom, '#fff3d6');
      flower(ctx, x, y - 46 * s, 8 * s, bloom, '#f7c948');
    }
  };
  potPlant(128, 436, 0.92, 'flowers', '#e85d8a');
  potPlant(222, 446, 0.8, 'fern');
  potPlant(536, 434, 0.95, 'flowers', '#f4b8c1');
  if (A('g-pot')) potPlant(296, 430, 0.78, 'flowers', '#8e6cc8');
  // a succulent on a stone plinth; its rosette loses petals
  castShadow(ctx, 393, 468, 44, 10, -0.35, 0.15);
  fillRR(ctx, 376, 452, 34, 18, 3, '#b8a888');
  fillRR(ctx, 372, 448, 42, 7, 3, '#cbbc9c');
  succulent(ctx, 393, 444, 21, '#6fa287', A('g-succulent') ? 6 : 10);
  // watering can with spout, rose head and handle
  const can = A('g-can') ? '#c0392b' : '#2e8b8b';
  castShadow(ctx, 500, 406, 58, 18, -0.35, 0.16);
  gradRect(ctx, 478, 366, 46, 36, shade(can, 1.15), shade(can, 0.82));
  ctx.strokeStyle = shade(can, 0.7);
  ctx.lineWidth = 2;
  rr(ctx, 478, 366, 46, 36, 7);
  ctx.stroke();
  poly(ctx, [[480, 378], [452, 354], [444, 364], [478, 394]], shade(can, 0.92));
  ell(ctx, 448, 359, 9, 7, shade(can, 0.75), -0.7);
  for (let i = 0; i < 4; i++) circ(ctx, 444 + i * 3.4, 356 + i * 2.2, 1.3, 'rgba(255,255,255,0.7)');
  ctx.strokeStyle = can;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(526, 384, 15, -1.25, 1.25);
  ctx.stroke();
  line(ctx, 490, 366, 490, 350, can, 5);
  line(ctx, 490, 350, 514, 350, can, 5);
  ell(ctx, 490, 384, 5, 11, 'rgba(255,255,255,0.4)');
  // garden tools leaning by the right bed
  line(ctx, 330, 452, 344, 398, '#8c5a3c', 4.4);
  poly(ctx, [[338, 398], [352, 398], [348, 378], [342, 378]], '#9aa5a8');
  line(ctx, 356, 452, 366, 402, '#8c5a3c', 4.4);
  for (let i = -1; i <= 1; i++) line(ctx, 366 + i * 6, 402, 366 + i * 7, 384, '#9aa5a8', 3);
  // butterfly
  if (!A('g-butterfly')) {
    const bx = 424, by = 168;
    ell(ctx, bx - 14, by - 9, 16, 10.5, '#8e6cc8', -0.6);
    ell(ctx, bx + 14, by - 9, 16, 10.5, '#8e6cc8', 0.6);
    ell(ctx, bx - 12, by + 10, 13, 8.5, '#b79ce0', 0.6);
    ell(ctx, bx + 12, by + 10, 13, 8.5, '#b79ce0', -0.6);
    ell(ctx, bx, by, 4.2, 15, '#33565e');
    curve(ctx, bx, by - 13, bx - 9, by - 26, bx - 16, by - 28, '#33565e', 2);
    curve(ctx, bx, by - 13, bx + 9, by - 26, bx + 16, by - 28, '#33565e', 2);
    circ(ctx, bx - 15, by - 10, 3.4, '#f7c948');
    circ(ctx, bx + 15, by - 10, 3.4, '#f7c948');
    circ(ctx, bx - 12, by + 10, 2.6, '#fdf3da');
    circ(ctx, bx + 12, by + 10, 2.6, '#fdf3da');
  }
  // small bird on a branch reaching in from the left wall
  curve(ctx, 40, 206, 120, 182, 212, 194, '#6b4a30', 5.5);
  leaf(ctx, 80, 196, 26, -2.6, '#679a68');
  leaf(ctx, 196, 190, 24, -0.6, '#59855e');
  ell(ctx, 152, 172, 18, 12.5, '#5b8fb9', -0.25);
  ell(ctx, 150, 178, 12, 8, '#dfeaf2', -0.25);
  circ(ctx, 167, 159, 9.5, '#5b8fb9');
  poly(ctx, [[175, 157], [188, 161], [175, 166]], '#f2a65a');
  circ(ctx, 169, 157, 2.3, '#182b35');
  ell(ctx, 148, 171, 11.5, 7.4, '#3f6f96', -0.4);
  poly(ctx, [[136, 178], [116, 194], [140, 189]], '#3f6f96');
  line(ctx, 150, 184, 150, 192, '#8c5a3c', 2.2);
  line(ctx, 158, 184, 158, 192, '#8c5a3c', 2.2);
  paperGrain(ctx, PLATE_W, PLATE_H, 23);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ---------------------------------------------------------------- market
// Late sun from the left. Stalls stand at angles with shaded side faces,
// an alley runs back to the clock tower, and cobbles converge underfoot.
function drawMarket(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#f6cf92', '#f6e3bb', '#eec39b');
  glow(ctx, 84, 60, 96, 'rgba(242,166,90,0.55)');
  circ(ctx, 84, 60, 27, '#e8893a');
  circ(ctx, 84, 60, 21, '#f2a65a');
  cloud(ctx, 306, 50, 0.85, '#fff6e0', 0.9);
  cloud(ctx, 496, 82, 0.68, '#fff6e0', 0.85);
  // street behind: houses with receding side faces, alley, clock tower
  const backs = [
    { x: -8, w: 128, y: 152, wall: '#eecfa8', roof: '#a8573c' },
    { x: 116, w: 140, y: 130, wall: '#f2ddba', roof: '#9c5138' },
    { x: 372, w: 138, y: 126, wall: '#e8c39a', roof: '#a8573c' },
    { x: 502, w: 108, y: 150, wall: '#f0d4ac', roof: '#8c4a38' },
  ];
  [...backs].reverse().forEach((b) => {
    house3d(ctx, b.x, b.y + 16, b.w, 186, b.wall, b.roof, 22, -13);
    for (let i = 0; i < 3; i++) {
      shutterWindow(ctx, b.x + 18 + i * (b.w / 3), b.y + 30, 16, 22, i % 2 ? '#ffe9a8' : '#8fb8ba', i % 2 ? '#548f83' : null);
      shutterWindow(ctx, b.x + 18 + i * (b.w / 3), b.y + 76, 16, 22, i % 2 ? '#8fb8ba' : '#ffe9a8', null);
    }
  });
  // alley between the middle houses: walls converge to the tower
  poly(ctx, [[256, 352], [288, 238], [288, 150], [256, 150]], '#c9a878');
  poly(ctx, [[372, 352], [340, 238], [340, 150], [372, 150]], '#b89468');
  poly(ctx, [[256, 352], [288, 238], [340, 238], [372, 352]], '#a9835c');
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const y = 252 + t * 92;
    line(ctx, 284 - t * 24, y, 344 + t * 24, y, 'rgba(110,80,50,0.5)', 2);
  }
  // clock tower with a two-tone spire
  fillRR(ctx, 292, 84, 44, 160, 3, '#e8cfae');
  gradRect(ctx, 292, 84, 44, 160, 'rgba(255,244,214,0.25)', 'rgba(120,84,50,0.18)');
  poly(ctx, [[336, 84], [352, 96], [352, 244], [336, 244]], '#c4a276');
  poly(ctx, [[286, 88], [314, 40], [314, 88]], '#8a5a9c');
  poly(ctx, [[314, 40], [342, 88], [314, 88]], '#6e4480');
  poly(ctx, [[342, 88], [358, 100], [314, 88]], '#5d3868');
  circ(ctx, 314, 36, 4, '#c5a36a');
  circ(ctx, 314, 112, 15, '#f3e8d2');
  ctx.strokeStyle = '#8a6d3f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(314, 112, 15, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 314, 112, 314, 102, '#33565e', 3);
  line(ctx, 314, 112, 322, 116, '#33565e', 2.6);
  shutterWindow(ctx, 304, 146, 20, 28, '#ffe9a8', null);
  shutterWindow(ctx, 304, 196, 20, 28, '#8fb8ba', null);
  haze(ctx, 120, 90, 'rgba(246,227,187,0.22)');
  // bunting across the square. The normal colour is always drawn from the
  // seeded stream BEFORE the difference branch, so both plates consume
  // exactly the same randomness (v1 repainted every later flag).
  const bunt = (y0, sag, seed) => {
    const r = mulberry(seed);
    curve(ctx, 6, y0, 296, y0 + sag * 2, 586, y0, '#6b4a30', 2.4);
    const cols = ['#d94f3d', '#f2a65a', '#2e8b8b', '#f7c948', '#d95f76'];
    for (let i = 0; i < 13; i++) {
      const t = (i + 0.5) / 13;
      const x = 6 + t * 580;
      const y = y0 + sag * 4 * t * (1 - t) + 2;
      const normal = cols[Math.floor(r() * cols.length)];
      const c = A('m-banner') && i === 6 ? '#33565e' : normal;
      poly(ctx, [[x - 12, y], [x + 12, y], [x, y + 26]], c);
      poly(ctx, [[x, y], [x + 12, y], [x, y + 26]], 'rgba(0,0,0,0.12)');
      if (A('m-banner') && i === 6) circ(ctx, x, y + 10, 4.4, '#f7c948');
      if (i === 3) {
        if (A('m-flagdot')) {
          circ(ctx, x - 4, y + 8, 2.6, '#fdf3da');
          circ(ctx, x + 4, y + 8, 2.6, '#fdf3da');
          circ(ctx, x, y + 15, 2.6, '#fdf3da');
        } else {
          line(ctx, x - 7, y + 9, x + 7, y + 9, 'rgba(253,243,218,0.9)', 3);
        }
      }
    }
  };
  bunt(96, 26, 55);
  // cobbled square: stones converge toward the alley mouth
  gradRect(ctx, 0, 392, PLATE_W, 78, '#cfae7e', '#b08a5e');
  ctx.strokeStyle = 'rgba(110,80,50,0.42)';
  for (let i = -6; i <= 6; i++) {
    line(ctx, 296 + i * 16, 392, 296 + i * 92, 470, 'rgba(110,80,50,0.42)', 2);
  }
  for (let row = 0; row < 4; row++) {
    const y = 400 + row * 19;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(296, y + 8, 592, y);
    ctx.stroke();
    for (let x = (row % 2) * 26 + 10; x < 592; x += 52) {
      line(ctx, x, y + 2, x - 6, y + 18, 'rgba(110,80,50,0.35)', 1.8);
    }
  }
  lightPool(ctx, 180, 448, 190, 24, 'rgba(255,226,170,0.30)');
  // a stall at an angle: shaded side face, scalloped striped awning with
  // a receding top plane, plank counter, hand-painted sign, goods.
  // side: -1 side face on the left, +1 on the right, 0 straight on.
  const stall = (x, w, topY, stripe, signDraw, goods, side = 0) => {
    castShadow(ctx, x + w / 2, 432, w * 1.02, 30, 0.5, 0.16);
    const depth = side * 30;
    const rise = -15;
    if (side !== 0) {
      // side wall and counter side, in shade
      const sx = side > 0 ? x + w : x;
      poly(ctx, [[sx, topY + 40], [sx + depth, topY + 40 + rise], [sx + depth, 424 + rise], [sx, 424]], 'rgba(96,62,36,0.55)');
      poly(ctx, [[sx, 352], [sx + depth, 352 + rise], [sx + depth, 424 + rise], [sx, 424]], '#8a623e');
      for (let i = 1; i < 4; i++) {
        line(ctx, sx + depth * (i / 4), 356 + rise * (i / 4), sx + depth * (i / 4), 420 + rise * (i / 4), 'rgba(70,45,25,0.5)', 2);
      }
      // awning top plane receding
      poly(ctx, [[x - 9, topY + 2], [x + w + 9, topY + 2], [x + w + 9 + depth, topY + 2 + rise], [x - 9 + depth, topY + 2 + rise]], shade(stripe, 0.8));
      for (let i = 0; i < 7; i++) {
        const sx2 = x - 9 + i * ((w + 18) / 7);
        if (i % 2) poly(ctx, [[sx2, topY + 2], [sx2 + (w + 18) / 7, topY + 2], [sx2 + (w + 18) / 7 + depth, topY + 2 + rise], [sx2 + depth, topY + 2 + rise]], '#e8dcc0');
      }
    }
    fillRR(ctx, x + 6, topY + 44, 7, 424 - topY - 44, 3, '#6b4a30');
    fillRR(ctx, x + w - 13, topY + 44, 7, 424 - topY - 44, 3, '#6b4a30');
    gradRect(ctx, x + 10, topY + 40, w - 20, 104, 'rgba(90,58,32,0.34)', 'rgba(90,58,32,0.06)');
    // hanging goods silhouettes in the shaded interior
    for (let i = 0; i < 4; i++) {
      const hx = x + 26 + i * ((w - 52) / 3);
      line(ctx, hx, topY + 46, hx, topY + 62, 'rgba(70,45,25,0.7)', 2);
      ell(ctx, hx, topY + 74, 9, 12, 'rgba(120,84,50,0.5)');
    }
    for (let i = 0; i < 7; i++) {
      const sx = x - 9 + i * ((w + 18) / 7);
      const c = i % 2 ? '#fdf3da' : stripe;
      poly(ctx, [[sx, topY + 52], [sx + (w + 18) / 7, topY + 52], [sx + (w + 18) / 7 - 9, topY], [sx + 9, topY]], c);
      poly(ctx, [[sx + (w + 18) / 14, topY + 52], [sx + (w + 18) / 7, topY + 52], [sx + (w + 18) / 7 - 9, topY], [sx + (w + 18) / 14 + 4, topY]], 'rgba(0,0,0,0.10)');
      circ(ctx, sx + (w + 18) / 14, topY + 52, (w + 18) / 14, c);
    }
    line(ctx, x - 9, topY + 2, x + w + 9, topY + 2, shade(stripe, 0.7), 3);
    woodPlanks(ctx, x, 352, w, 16, '#8c5a3c', false, x);
    woodPlanks(ctx, x + 4, 368, w - 8, 54, '#a97c50', true, x + 3);
    line(ctx, x + w / 2 - 16, topY + 52, x + w / 2 - 16, topY + 66, '#6b4a30', 2.4);
    line(ctx, x + w / 2 + 16, topY + 52, x + w / 2 + 16, topY + 66, '#6b4a30', 2.4);
    fillRR(ctx, x + w / 2 - 27, topY + 66, 54, 34, 5, '#f6ecd4');
    ctx.strokeStyle = '#8c5a3c';
    ctx.lineWidth = 2.2;
    rr(ctx, x + w / 2 - 27, topY + 66, 54, 34, 5);
    ctx.stroke();
    signDraw(x + w / 2, topY + 83);
    goods(x, w);
  };
  const fruitPile = (x, y, color) => {
    const pts = [[0, 0], [21, 0], [42, 0], [10, -17], [32, -17], [21, -33]];
    for (const [dx, dy] of pts) {
      circ(ctx, x + dx, y + dy, 12.5, color);
      circ(ctx, x + dx + 4, y + dy + 4, 9, 'rgba(0,0,0,0.10)');
      ell(ctx, x + dx - 4.5, y + dy - 5.5, 4.2, 2.7, 'rgba(255,255,255,0.6)', -0.6);
      leaf(ctx, x + dx, y + dy - 11, 12, -0.9, '#59855e');
      line(ctx, x + dx, y + dy - 11, x + dx + 2, y + dy - 16, '#6b4a30', 2);
    }
  };
  const crateOf = (x, y, color) => {
    castShadow(ctx, x + 27, y + 36, 62, 12, 0.5, 0.14);
    woodPlanks(ctx, x - 6, y + 8, 66, 26, '#a97c50', false, x);
    fruitPile(x + 6, y + 6, color);
  };
  // centre stall first (furthest), then the angled pair in front
  stall(212, 168, 196, '#e0a32e', (cx, cy) => {
    fillRR(ctx, cx - 11, cy - 12, 22, 26, 6, '#c0392b');
    fillRR(ctx, cx - 6, cy - 19, 12, 9, 3, '#6b4a30');
    ell(ctx, cx - 4, cy, 3.4, 8, 'rgba(255,255,255,0.55)');
  }, (x) => {
    const jar = (jx, color, label) => {
      castShadow(ctx, jx + 12, 354, 26, 8, 0.5, 0.13);
      gradRect(ctx, jx, 312, 24, 40, shade(color, 1.18), shade(color, 0.85));
      ctx.strokeStyle = shade(color, 0.65);
      ctx.lineWidth = 1.8;
      rr(ctx, jx, 312, 24, 40, 7);
      ctx.stroke();
      fillRR(ctx, jx + 5, 301, 14, 12, 3, '#6b4a30');
      fillRR(ctx, jx + 3, 326, 18, 15, 2, '#f6ecd4');
      if (label === 'dots') {
        circ(ctx, jx + 8, 331, 2.2, color);
        circ(ctx, jx + 16, 331, 2.2, color);
        circ(ctx, jx + 12, 337, 2.2, color);
      } else {
        line(ctx, jx + 5, 331, jx + 19, 331, color, 2.6);
        line(ctx, jx + 5, 337, jx + 19, 337, color, 2.6);
      }
      ell(ctx, jx + 7, 324, 3.6, 9, 'rgba(255,255,255,0.5)');
    };
    jar(x + 16, '#c0392b', 'stripes');
    if (!A('m-bottle')) jar(x + 54, '#2e8b8b', 'dots');
    jar(x + 92, '#e0a32e', 'stripes');
    jar(x + 128, '#7d4a8c', 'dots');
    for (const hx of [x + 34, x + 112]) {
      ell(ctx, hx, 344, 13, 10, '#b57e3a');
      fillRR(ctx, hx - 9, 332, 18, 7, 3, '#8c5a3c');
      ell(ctx, hx - 4, 342, 3.4, 5, 'rgba(255,255,255,0.45)');
    }
  }, 0);
  // fruit stall, angled with its side face toward the square
  stall(24, 168, 204, A('m-awning') ? '#2e8b8b' : '#d94f3d', (cx, cy) => {
    circ(ctx, cx - 8, cy + 4, 10, '#d94f3d');
    leaf(ctx, cx - 8, cy - 6, 13, -0.8, '#59855e');
    circ(ctx, cx + 12, cy + 4, 10, '#f2a65a');
    leaf(ctx, cx + 12, cy - 6, 13, -0.8, '#59855e');
  }, (x) => {
    crateOf(x + 18, 330, A('m-apples') ? '#8fbf4d' : '#d94f3d');
    crateOf(x + 92, 330, '#f2a65a');
    // carrots and cabbages beside the fruit
    for (let i = 0; i < 4; i++) {
      const cx2 = x + 138 + i * 9;
      poly(ctx, [[cx2 - 4, 322], [cx2 + 4, 322], [cx2, 346]], '#e2795b');
      leaf(ctx, cx2, 322, 13, -1.9, '#59855e');
      leaf(ctx, cx2, 322, 13, -1.2, '#679a68');
    }
    for (const gx of [x + 34, x + 132]) {
      line(ctx, gx, 262, gx, 276, '#59855e', 2.4);
      for (let i = 0; i < 7; i++) {
        circ(ctx, gx + (i % 3 - 1) * 7, 282 + Math.floor(i / 3) * 9, 5.4, i % 2 ? '#7d4a8c' : '#8e5aa8');
      }
      leaf(ctx, gx, 276, 16, -2.4, '#59855e');
    }
  }, 1);
  // bakery stall, angled the other way
  stall(400, 168, 210, '#5d8f55', (cx, cy) => {
    ell(ctx, cx, cy + 2, 19, 11, '#e0a75e', -0.06);
    for (let s = 0; s < 3; s++) line(ctx, cx - 11 + s * 10, cy - 3, cx - 5 + s * 10, cy + 3, '#b57e3a', 2.6);
  }, (x) => {
    castShadow(ctx, x + 45, 354, 56, 10, 0.5, 0.13);
    poly(ctx, [[x + 18, 352], [x + 72, 352], [x + 72, 318]], '#f7c948');
    poly(ctx, [[x + 18, 352], [x + 72, 352], [x + 72, 344], [x + 30, 344]], '#e0a32e');
    circ(ctx, x + 56, 340, 5.4, '#e0a32e');
    circ(ctx, x + 42, 347, 3.8, '#e0a32e');
    circ(ctx, x + 64, 328, 3.4, '#e0a32e');
    for (let i = 0; i < 3; i++) {
      const ly = 340 - i * 14;
      castShadow(ctx, x + 116 + i * 6, ly + 13, 56, 8, 0.5, 0.12);
      ell(ctx, x + 116 + i * 6, ly, 32, 13.5, i === 2 ? '#eab26a' : '#e0a75e', -0.06);
      ell(ctx, x + 108 + i * 6, ly - 5, 20, 6, 'rgba(255,244,214,0.5)', -0.06);
      const scores = i === 2 && A('m-bread') ? 1 : 3;
      for (let s = 0; s < scores; s++) {
        line(ctx, x + 98 + s * 15 + i * 6, ly - 6, x + 106 + s * 15 + i * 6, ly + 1, '#b57e3a', 2.6);
      }
    }
    line(ctx, x + 30, 352, x + 30, 306, '#6b4a30', 3.4);
    for (const py of [312, 330]) {
      ctx.strokeStyle = '#c98a4a';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(x + 30, py, 11, 0, Math.PI * 2); ctx.stroke();
      line(ctx, x + 22, py + 8, x + 38, py - 6, '#c98a4a', 4.4);
      line(ctx, x + 38, py + 8, x + 22, py - 6, '#b57e3a', 4.4);
    }
  }, -1);
  // hanging sign between stalls: a star becomes a ring
  line(ctx, 296, 164, 296, 194, '#6b4a30', 3);
  castShadow(ctx, 306, 252, 52, 14, 0.5, 0.12);
  circ(ctx, 296, 222, 28, '#33565e');
  circ(ctx, 296, 214, 22, 'rgba(255,255,255,0.10)');
  ctx.strokeStyle = '#c5a36a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(296, 222, 24.5, 0, Math.PI * 2); ctx.stroke();
  if (A('m-sign')) {
    ctx.strokeStyle = '#f7c948';
    ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.arc(296, 222, 12, 0, Math.PI * 2); ctx.stroke();
  } else {
    star(ctx, 296, 222, 15.5, '#f7c948');
  }
  // herb bundles hanging by the fruit stall; one vanishes
  const herb = (hx, hy) => {
    line(ctx, hx, hy - 22, hx, hy - 8, '#8c5a3c', 2.4);
    for (let i = 0; i < 7; i++) {
      leaf(ctx, hx, hy - 8, 30, Math.PI / 2 + (i - 3) * 0.24, i % 2 ? '#59855e' : '#679a68');
    }
    fillRR(ctx, hx - 6, hy - 13, 12, 7, 2, '#b45a3c');
  };
  herb(196, 292);
  if (!A('m-herb')) herb(222, 296);
  // lanterns on the bakery stall
  lantern(ctx, 420, 288, 13, A('m-lantern') ? '#2e8b8b' : '#e2795b');
  lantern(ctx, 548, 288, 13, '#e2795b');
  // flower buckets in front of the preserves stall
  for (const [bx, cols] of [[238, ['#e85d8a', '#f4b8c1']], [356, ['#f2a65a', '#fdf3da']]]) {
    castShadow(ctx, bx, 448, 46, 12, 0.5, 0.14);
    poly(ctx, [[bx - 17, 414], [bx + 17, 414], [bx + 13, 446], [bx - 13, 446]], '#7d8a8e');
    poly(ctx, [[bx - 17, 414], [bx - 4, 414], [bx - 6, 446], [bx - 13, 446]], 'rgba(255,255,255,0.25)');
    for (let i = 0; i < 6; i++) {
      const fx2 = bx - 14 + i * 6;
      line(ctx, fx2, 416, fx2 + (i - 2.5) * 2, 392, '#4e7d4a', 2.4);
      flower(ctx, fx2 + (i - 2.5) * 2, 388, 7, cols[i % 2], '#f7c948');
    }
  }
  // crates: one slides sideways
  const crate = (x, y) => {
    castShadow(ctx, x + 21, y + 38, 56, 12, 0.5, 0.15);
    woodPlanks(ctx, x, y, 44, 34, '#a97c50', false, x + 9);
    line(ctx, x, y, x + 44, y + 34, 'rgba(80,55,35,0.55)', 2.4);
    line(ctx, x + 44, y, x, y + 34, 'rgba(80,55,35,0.55)', 2.4);
    fruitPile(x + 3, y - 4, '#f2a65a');
  };
  crate(52, 426);
  crate(A('m-crate') ? 448 : 498, 426);
  // basket that only exists in the altered memory
  if (A('m-basket')) {
    castShadow(ctx, 296, 456, 70, 14, 0.5, 0.15);
    poly(ctx, [[262, 420], [330, 420], [319, 454], [273, 454]], '#b08968');
    for (let i = 0; i < 6; i++) line(ctx, 270 + i * 11, 422, 277 + i * 9.4, 452, 'rgba(80,55,35,0.5)', 2.2);
    line(ctx, 264, 434, 328, 434, 'rgba(80,55,35,0.45)', 2.4);
    ctx.strokeStyle = '#8c5a3c';
    ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.arc(296, 420, 27, Math.PI, Math.PI * 2); ctx.stroke();
    fruitPile(273, 414, '#d95f76');
  }
  paperGrain(ctx, PLATE_W, PLATE_H, 37);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ----------------------------------------------------------- observatory
// A domed room at night: cool starlight through the great arch, warm
// candlelight on the desk, panelled walls and floorboards receding.
function drawObservatory(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#141f42', '#26335e', '#3d4f82');
  // milky way band
  ctx.save();
  ctx.translate(300, 110);
  ctx.rotate(-0.32);
  for (let i = 0; i < 26; i++) {
    const mx = -320 + i * 26;
    ell(ctx, mx, Math.sin(i * 1.7) * 16, 44, 17, 'rgba(220,228,255,0.055)');
  }
  ctx.restore();
  const rnd = mulberry(303);
  for (let i = 0; i < 150; i++) {
    const x = rnd() * PLATE_W;
    const y = rnd() * 300;
    star(ctx, x, y, 1.4 + rnd() * 2.8, '#fdf3da', 0.3 + rnd() * 0.7);
  }
  for (let i = 0; i < 12; i++) {
    const x = rnd() * PLATE_W;
    const y = rnd() * 240;
    star(ctx, x, y, 4.6, '#fff3d6', 0.95);
    glow(ctx, x, y, 13, 'rgba(255,240,200,0.35)');
  }
  // constellation
  const con = [[70, 84], [128, 58], [186, 92], [238, 66], [292, 104]];
  ctx.strokeStyle = 'rgba(197,163,106,0.8)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  con.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of con) { glow(ctx, x, y, 16, 'rgba(255,233,168,0.4)'); star(ctx, x, y, 7.4, '#ffe9a8'); }
  if (A('o-constellation')) { glow(ctx, 262, 140, 17, 'rgba(226,121,91,0.45)'); star(ctx, 262, 140, 8.4, '#e2795b'); }
  if (!A('o-star')) {
    glow(ctx, 452, 74, 34, 'rgba(255,233,168,0.5)');
    star(ctx, 452, 74, 13.5, '#fff3d6');
    star(ctx, 452, 74, 7, '#ffffff');
  }
  // moon: crescent becomes full, with a shaft of cool light
  glow(ctx, 528, 132, 52, 'rgba(246,231,200,0.35)');
  if (A('o-moon')) {
    circ(ctx, 528, 132, 26, '#f6e7c8');
    circ(ctx, 518, 124, 5.4, '#e3d0a8');
    circ(ctx, 540, 142, 4.2, '#e3d0a8');
    circ(ctx, 534, 120, 3.2, '#e3d0a8');
  } else {
    circ(ctx, 528, 132, 26, '#f6e7c8');
    circ(ctx, 515, 123, 23, '#26335e');
    circ(ctx, 540, 144, 3.6, '#e3d0a8');
  }
  ctx.save();
  const shaft = ctx.createLinearGradient(520, 120, 330, 460);
  shaft.addColorStop(0, 'rgba(220,232,255,0.16)');
  shaft.addColorStop(1, 'rgba(220,232,255,0)');
  ctx.fillStyle = shaft;
  poly(ctx, [[492, 96], [560, 120], [430, 466], [300, 466]], shaft);
  ctx.restore();
  // the great arch framing the sky, with columns and a keystone
  ctx.strokeStyle = '#3a4a78';
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.moveTo(28, 470);
  ctx.lineTo(28, 250);
  ctx.quadraticCurveTo(28, 60, 296, 44);
  ctx.quadraticCurveTo(564, 60, 564, 250);
  ctx.lineTo(564, 470);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(197,163,106,0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(44, 470);
  ctx.lineTo(44, 252);
  ctx.quadraticCurveTo(44, 76, 296, 60);
  ctx.quadraticCurveTo(548, 76, 548, 252);
  ctx.lineTo(548, 470);
  ctx.stroke();
  poly(ctx, [[282, 38], [310, 38], [304, 74], [288, 74]], '#c5a36a');
  // dome ribs sweeping from the arch
  ctx.strokeStyle = 'rgba(197,163,106,0.34)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(40 + i * 86, 470);
    ctx.quadraticCurveTo(70 + i * 76, 320, 296, 258);
    ctx.stroke();
  }
  // finial star at the dome's crown; it vanishes
  if (!A('o-dome')) {
    glow(ctx, 296, 254, 22, 'rgba(255,216,115,0.5)');
    star(ctx, 296, 254, 11, '#ffd873');
  }
  line(ctx, 296, 264, 296, 282, '#c5a36a', 2.6);
  // panelled lower wall with wainscot rail
  gradRect(ctx, 0, 356, PLATE_W, 52, '#2c3a63', '#232f52');
  ctx.strokeStyle = 'rgba(197,163,106,0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    rr(ctx, 22 + i * 96, 366, 76, 34, 4);
    ctx.stroke();
  }
  line(ctx, 0, 356, PLATE_W, 356, '#c5a36a', 2.6);
  // floorboards in perspective and a patterned rug; stripes change
  poly(ctx, [[0, 470], [0, 408], [592, 408], [592, 470]], '#4a3a2c');
  ctx.strokeStyle = 'rgba(30,20,12,0.55)';
  ctx.lineWidth = 2;
  for (let i = -5; i <= 5; i++) {
    line(ctx, 296 + i * 30, 408, 296 + i * 96, 470, 'rgba(30,20,12,0.55)', 2);
  }
  for (const fy of [420, 436, 456]) line(ctx, 0, fy, 592, fy, 'rgba(30,20,12,0.4)', 1.8);
  line(ctx, 0, 408, PLATE_W, 408, '#c5a36a', 2.4);
  lightPool(ctx, 380, 452, 130, 20, 'rgba(220,232,255,0.16)');
  ell(ctx, 296, 450, 118, 17, '#5d3a52');
  ell(ctx, 296, 450, 104, 13.5, '#6e4662');
  ctx.save();
  ctx.beginPath(); ctx.ellipse(296, 450, 104, 13.5, 0, 0, Math.PI * 2); ctx.clip();
  const stripes = A('o-rug') ? 5 : 9;
  for (let i = 0; i < stripes; i++) {
    const sx = 296 - 96 + (i * 192) / (stripes - 1);
    line(ctx, sx, 436, sx, 464, i % 2 ? '#c5a36a' : '#548f83', 4);
  }
  ctx.restore();
  ell(ctx, 296, 450, 30, 6, 'rgba(197,163,106,0.5)');
  // brass telescope, its angle changes; warm sheen along the tube
  const tx = 190, ty = 356;
  castShadow(ctx, tx, 432, 120, 26, 0.3, 0.2);
  line(ctx, tx, ty + 18, tx - 46, 430, '#8a6d3f', 7.5);
  line(ctx, tx, ty + 18, tx + 48, 430, '#8a6d3f', 7.5);
  line(ctx, tx, ty + 18, tx + 2, 430, '#6e5730', 7.5);
  line(ctx, tx - 30, 404, tx + 32, 404, '#6e5730', 4);
  circ(ctx, tx, ty + 14, 14, '#c5a36a');
  circ(ctx, tx, ty + 14, 8, '#8a6d3f');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circ(ctx, tx + Math.cos(a) * 11.5, ty + 14 + Math.sin(a) * 11.5, 2.2, '#6e5730');
  }
  ctx.save();
  ctx.translate(tx, ty);
  ctx.rotate(A('o-scope') ? -0.16 : -0.62);
  const tube = ctx.createLinearGradient(0, -16, 0, 16);
  tube.addColorStop(0, '#e8c98f');
  tube.addColorStop(0.35, '#c09a58');
  tube.addColorStop(0.7, '#8a6d3f');
  tube.addColorStop(1, '#6e5730');
  ctx.fillStyle = tube;
  rr(ctx, -18, -15, 152, 30, 13);
  ctx.fill();
  fillRR(ctx, 98, -18, 42, 36, 9, '#8a6d3f');
  fillRR(ctx, 128, -14, 12, 28, 5, '#6e5730');
  circ(ctx, 141, 0, 11.5, '#9fd8e8');
  circ(ctx, 141, 0, 7, '#cdeef7');
  ell(ctx, 138, -4, 3.4, 2.2, 'rgba(255,255,255,0.85)', -0.5);
  fillRR(ctx, -38, -8, 24, 16, 6, '#33565e');
  circ(ctx, -39, 0, 5, '#9fd8e8');
  for (const bx of [-2, 44, 92]) {
    line(ctx, bx, -15, bx, 15, 'rgba(60,40,15,0.55)', 3.4);
    circ(ctx, bx, -15, 3, '#e8c98f');
    circ(ctx, bx, 15, 3, '#e8c98f');
  }
  fillRR(ctx, 30, -27, 58, 10, 5, '#8a6d3f');
  circ(ctx, 89, -22, 4.6, '#9fd8e8');
  line(ctx, 40, -17, 40, -15, '#6e5730', 4);
  line(ctx, 78, -17, 78, -15, '#6e5730', 4);
  ctx.restore();
  // celestial globe: its continents change colour
  const gx = 402, gy = 344;
  castShadow(ctx, gx, 434, 84, 20, 0.3, 0.2);
  line(ctx, gx, gy + 46, gx, 426, '#8a6d3f', 7);
  ell(ctx, gx, 430, 36, 7.5, '#6e5730');
  ell(ctx, gx, 427, 30, 5.5, '#8a6d3f');
  const globeG = ctx.createRadialGradient(gx - 16, gy - 18, 8, gx, gy, 52);
  globeG.addColorStop(0, '#5b9dbc');
  globeG.addColorStop(1, '#2e5f7d');
  ctx.fillStyle = globeG;
  ctx.beginPath(); ctx.arc(gx, gy, 46, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(gx, gy, 46, 0, Math.PI * 2); ctx.clip();
  const land = A('o-globe') ? '#e2795b' : '#7fae7c';
  const land2 = A('o-globe') ? '#c95f3d' : '#679a68';
  ell(ctx, gx - 19, gy - 15, 25, 15, land, -0.4);
  ell(ctx, gx - 8, gy - 4, 15, 10, land2, 0.3);
  ell(ctx, gx + 17, gy + 17, 21, 13, land, 0.5);
  ell(ctx, gx + 27, gy - 25, 13, 9, land2, 0.3);
  ell(ctx, gx - 30, gy + 22, 11, 7, land2, -0.3);
  ctx.strokeStyle = 'rgba(253,243,218,0.55)';
  ctx.lineWidth = 1.6;
  for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) {
    ctx.beginPath(); ctx.ellipse(gx, gy, Math.abs(f) * 66 + 2, 46, 0, 0, Math.PI * 2); ctx.stroke();
  }
  for (const f of [-0.55, 0, 0.55]) {
    ctx.beginPath(); ctx.ellipse(gx, gy + f * 40, 46 * Math.cos(f * 0.9), 7, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ell(ctx, gx - 17, gy - 20, 17, 10, 'rgba(255,255,255,0.28)', -0.5);
  ctx.restore();
  ctx.strokeStyle = '#c5a36a';
  ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.arc(gx, gy, 49, Math.PI * 0.08, Math.PI * 1.08); ctx.stroke();
  circ(ctx, gx + 34, gy - 36, 4.4, '#c5a36a');
  // bookshelf with a side face; one book is recoloured
  castShadow(ctx, 522, 434, 116, 18, 0.3, 0.2);
  poly(ctx, [[578, 298], [590, 288], [590, 418], [578, 428]], '#3a2c20');
  woodPlanks(ctx, 466, 298, 112, 130, '#4a3626', false, 59);
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 3;
  rr(ctx, 466, 298, 112, 130, 4);
  ctx.stroke();
  const bookCols = ['#8c4a38', '#33565e', '#7d4a8c', '#548f83', '#b08a4f', '#5d8f55'];
  for (let shelf = 0; shelf < 2; shelf++) {
    const sy = 314 + shelf * 58;
    gradRect(ctx, 472, sy - 4, 100, 50, 'rgba(0,0,0,0.35)', 'rgba(0,0,0,0.12)');
    for (let i = 0; i < 6; i++) {
      const bx = 476 + i * 17;
      const bh = 38 + ((i * 7 + shelf * 3) % 9);
      const col = shelf === 0 && i === 3 && A('o-book') ? '#f2a65a' : bookCols[(i + shelf * 2) % bookCols.length];
      gradRect(ctx, bx, sy + 44 - bh, 13, bh, shade(col, 1.12), shade(col, 0.85));
      line(ctx, bx + 2, sy + 44 - bh + 7, bx + 11, sy + 44 - bh + 7, '#f3e8d2', 2);
      line(ctx, bx + 2, sy + 44 - bh + 12, bx + 11, sy + 44 - bh + 12, 'rgba(243,232,210,0.6)', 1.6);
      line(ctx, bx + 2, sy + 38, bx + 11, sy + 38, '#f3e8d2', 2);
      circ(ctx, bx + 6.5, sy + 44 - bh + 22, 2.4, 'rgba(243,232,210,0.75)');
    }
    fillRR(ctx, 470, sy + 44, 104, 6, 2, '#6b4a30');
  }
  // wall clock: hands move
  shadow(ctx, 84, 368, 36, 5);
  circ(ctx, 84, 330, 35, '#f3e8d2');
  ctx.strokeStyle = '#8a6d3f';
  ctx.lineWidth = 5.5;
  ctx.beginPath(); ctx.arc(84, 330, 35, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(138,109,63,0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(84, 330, 29, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 84 + Math.cos(a) * 25, 330 + Math.sin(a) * 25, 84 + Math.cos(a) * 29.5, 330 + Math.sin(a) * 29.5, '#33565e', i % 3 === 0 ? 3.2 : 2);
  }
  const hourA = A('o-clock') ? 2.6 : -1.2;
  const minA = A('o-clock') ? 0.4 : -2.9;
  line(ctx, 84, 330, 84 + Math.cos(hourA) * 17, 330 + Math.sin(hourA) * 17, '#182b35', 4.6);
  line(ctx, 84, 330, 84 + Math.cos(minA) * 25, 330 + Math.sin(minA) * 25, '#182b35', 3.2);
  circ(ctx, 84, 330, 4.2, '#c36e56');
  poly(ctx, [[76, 368], [92, 368], [84, 386]], '#8a6d3f');
  circ(ctx, 84, 392, 6, '#c5a36a');
  // star chart pinned to the wall, an extra pin appears
  shadow(ctx, 306, 354, 42, 5);
  fillRR(ctx, 266, 290, 80, 62, 3, '#f3e8d2');
  ctx.strokeStyle = 'rgba(138,109,63,0.7)';
  ctx.lineWidth = 1.8;
  rr(ctx, 272, 296, 68, 50, 2);
  ctx.stroke();
  const chart = [[282, 330], [300, 310], [318, 326], [332, 306]];
  ctx.strokeStyle = 'rgba(51,86,94,0.75)';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  chart.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of chart) star(ctx, x, y, 5.4, '#33565e');
  circ(ctx, 306, 322, 13, 'rgba(84,143,131,0.18)');
  ctx.strokeStyle = 'rgba(84,143,131,0.55)';
  ctx.beginPath(); ctx.arc(306, 322, 13, 0, Math.PI * 2); ctx.stroke();
  circ(ctx, 274, 298, 4.6, '#c36e56');
  circ(ctx, 338, 298, 4.6, '#548f83');
  if (A('o-chart')) circ(ctx, 306, 340, 6.4, '#d94f3d');
  // hanging astrolabe; its ring pattern changes
  line(ctx, 352, 282, 352, 300, '#c5a36a', 2.4);
  circ(ctx, 352, 322, 22, 'rgba(197,163,106,0.14)');
  ctx.strokeStyle = '#c5a36a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(352, 322, 22, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(352, 322, 22, 8, 0.5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(352, 322, 8, 22, 0.5, 0, Math.PI * 2); ctx.stroke();
  if (A('o-astrolabe')) {
    star(ctx, 352, 322, 9, '#ffd873');
  } else {
    circ(ctx, 352, 322, 6, '#548f83');
    circ(ctx, 352, 322, 2.6, '#f3e8d2');
  }
  // desk with candle, books and charts; warm pool of candlelight
  castShadow(ctx, 190, 468, 150, 16, 0.3, 0.18);
  woodPlanks(ctx, 116, 424, 150, 12, '#4a3626', false, 61);
  fillRR(ctx, 124, 436, 10, 30, 2, '#3a2c20');
  fillRR(ctx, 248, 436, 10, 30, 2, '#3a2c20');
  lightPool(ctx, 190, 428, 86, 13, 'rgba(247,201,72,0.28)');
  if (!A('o-candle')) {
    glow(ctx, 168, 384, 52, 'rgba(247,201,72,0.42)');
    fillRR(ctx, 158, 392, 17, 34, 3, '#f6e7c8');
    fillRR(ctx, 158, 392, 6, 34, 3, 'rgba(190,150,90,0.35)');
    ell(ctx, 166.5, 381, 6.4, 11.5, '#f7c948');
    ell(ctx, 166.5, 385, 3.2, 6.4, '#e2795b');
    ell(ctx, 154, 424, 17, 4.4, '#8a6d3f');
  } else {
    fillRR(ctx, 158, 400, 17, 26, 3, '#e8dcc0');
    ell(ctx, 154, 424, 17, 4.4, '#8a6d3f');
  }
  fillRR(ctx, 192, 404, 32, 22, 2, '#7d4a8c');
  line(ctx, 192, 412, 224, 412, '#f3e8d2', 2);
  fillRR(ctx, 198, 388, 28, 18, 2, '#33565e');
  line(ctx, 198, 395, 226, 395, '#f3e8d2', 1.8);
  // open chart on the desk
  poly(ctx, [[228, 424], [252, 416], [252, 404], [228, 410]], '#f3e8d2');
  poly(ctx, [[252, 416], [272, 422], [272, 408], [252, 404]], '#e8dcc0');
  star(ctx, 240, 414, 4, '#33565e');
  star(ctx, 262, 412, 3.4, '#33565e');
  // orrery on a side table; one planet changes colour
  castShadow(ctx, 462, 468, 80, 14, 0.3, 0.18);
  woodPlanks(ctx, 424, 424, 76, 10, '#4a3626', false, 67);
  fillRR(ctx, 432, 434, 9, 32, 2, '#3a2c20');
  fillRR(ctx, 484, 434, 9, 32, 2, '#3a2c20');
  line(ctx, 462, 424, 462, 402, '#8a6d3f', 4.4);
  circ(ctx, 462, 398, 8, '#f7c948');
  glow(ctx, 462, 398, 20, 'rgba(247,201,72,0.4)');
  ctx.strokeStyle = 'rgba(197,163,106,0.75)';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(462, 398, 30, 10, -0.25, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(462, 398, 18, 6.4, -0.25, 0, Math.PI * 2); ctx.stroke();
  circ(ctx, 444, 392, 5.4, '#5b8fb9');
  circ(ctx, 490, 406, 6.4, A('o-orrery') ? '#e2795b' : '#548f83');
  ell(ctx, 488, 404, 2.2, 1.5, 'rgba(255,255,255,0.7)', -0.5);
  paperGrain(ctx, PLATE_W, PLATE_H, 41, 0.035);
  vignette(ctx, PLATE_W, PLATE_H);
}

// -------------------------------------------------------------- festival
// The cover plate. Three depths of timber town behind a stone embankment,
// lantern light pooling on the bridge and facades, and every light
// answered by a wavering reflection in the river.
function drawFestival(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#101736', '#232c5c', '#3d3a6e');
  const rnd = mulberry(404);
  for (let i = 0; i < 110; i++) star(ctx, rnd() * PLATE_W, rnd() * 230, 1.3 + rnd() * 2.3, '#fdf3da', 0.3 + rnd() * 0.7);
  // moon
  glow(ctx, 76, 70, 62, 'rgba(246,231,200,0.4)');
  if (A('f-moon')) {
    circ(ctx, 76, 70, 25, '#f6e7c8');
    circ(ctx, 89, 61, 21, '#1b2450');
  } else {
    circ(ctx, 76, 70, 25, '#f6e7c8');
    circ(ctx, 66, 62, 5.2, '#e3d0a8');
    circ(ctx, 86, 80, 4.2, '#e3d0a8');
    circ(ctx, 72, 84, 3.2, '#e3d0a8');
  }
  // far rooftops, hazier and higher
  const far = [[-16, 168, 120], [96, 148, 128], [216, 172, 116], [326, 144, 132], [450, 166, 128]];
  for (const [x, y, w] of far) {
    fillRR(ctx, x, y, w, 150, 0, '#2a3468');
    poly(ctx, [[x - 8, y + 4], [x + w / 2, y - 30], [x + w + 8, y + 4]], '#1f2852');
    poly(ctx, [[x + w / 2, y - 30], [x + w + 8, y + 4], [x + w / 2, y + 4]], '#232c5c');
    for (let i = 0; i < 3; i++) {
      fillRR(ctx, x + 16 + i * (w / 3), y + 24, 13, 18, 2, (i + x) % 2 ? 'rgba(255,216,115,0.75)' : 'rgba(80,96,150,0.8)');
    }
  }
  haze(ctx, 150, 90, 'rgba(90,100,170,0.20)');
  // near town: timber facades with side faces, tiled roofs, lit windows,
  // warm lantern light pooling on the walls
  const town = [
    { x: -6, y: 208, w: 122 }, { x: 110, y: 184, w: 134 }, { x: 238, y: 212, w: 118 },
    { x: 350, y: 180, w: 138 }, { x: 482, y: 208, w: 122 },
  ];
  [...town].reverse().forEach((b) => {
    const bi = town.indexOf(b);
    // side face receding right
    poly(ctx, [[b.x + b.w, b.y], [b.x + b.w + 20, b.y - 13], [b.x + b.w + 20, b.y + 137], [b.x + b.w, b.y + 150]], '#1d2650');
    gradRect(ctx, b.x, b.y, b.w, 150, '#2c3768', '#232c52');
    lightPool(ctx, b.x + b.w / 2, b.y + 66, b.w * 0.62, 52, 'rgba(255,190,110,0.16)');
    ctx.strokeStyle = 'rgba(16,20,44,0.65)';
    ctx.lineWidth = 3.4;
    for (let i = 0; i <= 3; i++) line(ctx, b.x + 8 + i * ((b.w - 16) / 3), b.y + 6, b.x + 8 + i * ((b.w - 16) / 3), b.y + 128, 'rgba(16,20,44,0.65)', 3.4);
    line(ctx, b.x + 4, b.y + 64, b.x + b.w - 4, b.y + 64, 'rgba(16,20,44,0.65)', 3.4);
    tileRoof(ctx, b.x - 8, b.y + 6, b.w + 16, 36, '#1c2450');
    poly(ctx, [[b.x + b.w / 2, b.y - 30], [b.x + b.w / 2 + 20, b.y - 43], [b.x + b.w + 28, b.y - 7], [b.x + b.w + 8, b.y + 6]], '#171f44');
    // ridge ornament on the last house; it vanishes
    if (bi === 4 && !A('f-roof')) {
      const px = b.x + b.w / 2;
      poly(ctx, [[px - 9, b.y - 28], [px, b.y - 46], [px + 9, b.y - 28]], '#c5a36a');
      circ(ctx, px, b.y - 34, 3.6, '#8a6d3f');
    }
    for (let rI = 0; rI < 2; rI++) {
      for (let cI = 0; cI < 3; cI++) {
        const lit = (rI + cI + bi) % 2 === 0 ? '#ffd873' : '#3d4a7d';
        shutterWindow(ctx, b.x + 16 + cI * (b.w / 3), b.y + 24 + rI * 46, 16, 22, lit, null, '#141c3d');
        if (lit === '#ffd873') glow(ctx, b.x + 24 + cI * (b.w / 3), b.y + 35 + rI * 46, 22, 'rgba(255,216,115,0.28)');
      }
    }
  });
  // the window that goes dark (second house, top row)
  shutterWindow(ctx, 126, 208, 16, 22, A('f-window') ? '#232c52' : '#ffd873', null, '#141c3d');
  if (!A('f-window')) glow(ctx, 134, 219, 24, 'rgba(255,216,115,0.35)');
  // strings of lanterns in three shapes. Colour is always drawn from the
  // seeded stream before any difference branch (see market bunting).
  const lanternShape = (x, y, r, c, shape, tassel = true) => {
    glow(ctx, x, y, r * 2.6, 'rgba(255,190,110,0.4)');
    if (shape === 1) {
      fillRR(ctx, x - r * 0.72, y - r, r * 1.44, r * 2, r * 0.5, c);
      ctx.strokeStyle = 'rgba(90,40,20,0.4)';
      ctx.lineWidth = 1.3;
      for (const f of [-0.4, 0, 0.4]) line(ctx, x + f * r * 1.6, y - r + 3, x + f * r * 1.6, y + r - 3, 'rgba(90,40,20,0.4)', 1.3);
    } else if (shape === 2) {
      ell(ctx, x, y, r * 0.95, r * 0.8, c);
      ctx.strokeStyle = 'rgba(90,40,20,0.4)';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(x, y, r * 0.95, r * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
    } else {
      lantern(ctx, x, y, r, c, '#5d3423');
      return; // lantern() draws its own caps and tassel
    }
    fillRR(ctx, x - r * 0.4, y - r - 5, r * 0.8, 7, 2, '#5d3423');
    fillRR(ctx, x - r * 0.4, y + r - 2, r * 0.8, 7, 2, '#5d3423');
    if (tassel) {
      line(ctx, x, y + r + 5, x, y + r + 15, '#c5a36a', 2);
      circ(ctx, x, y + r + 18, 3, '#c5a36a');
    }
  };
  const stringXs = [];
  const string = (y0, sag, seed, special) => {
    curve(ctx, 4, y0, 296, y0 + sag * 2, 588, y0, 'rgba(197,163,106,0.85)', 2.2);
    const cols = ['#e2795b', '#f2a65a', '#d95f76', '#f7c948', '#e85d8a'];
    const r = mulberry(seed);
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      const x = 4 + t * 584;
      const y = y0 + sag * 4 * t * (1 - t);
      let c = cols[Math.floor(r() * cols.length)];
      stringXs.push({ x, c });
      const shape = i % 3;
      let tassel = true;
      const specials = Array.isArray(special) ? special : [special];
      let skip = false;
      for (const sp of specials) {
        if (!sp || i !== sp.index) continue;
        if (sp.missing && A(sp.id)) skip = true;
        if (A(sp.id) && sp.color) c = sp.color;
        if (A(sp.id) && sp.noTassel) tassel = false;
      }
      if (skip) continue;
      line(ctx, x, y, x, y + 13, 'rgba(197,163,106,0.85)', 2);
      lanternShape(x, y + 31, 15.5, c, shape, tassel);
    }
  };
  string(62, 30, 71, [{ index: 3, id: 'f-lantern-a', color: '#2e8b8b' }, { index: 8, id: 'f-tassel', noTassel: true }]);
  string(136, 26, 83, { index: 6, id: 'f-lantern-b', missing: true });
  // stone embankment between the town and the river, with cap stones,
  // mooring rings and steps down to the water
  stoneWall(ctx, 0, 350, PLATE_W, 40, '#4a4a68', 43);
  gradRect(ctx, 0, 350, PLATE_W, 6, 'rgba(255,220,170,0.30)', 'rgba(255,220,170,0)');
  for (let i = 0; i < 12; i++) {
    fillRR(ctx, 8 + i * 50, 344, 42, 9, 3, i % 2 ? '#5a5a7c' : '#525274');
  }
  for (const rx of [120, 296, 472]) {
    ctx.strokeStyle = '#8a8aa8';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(rx, 372, 8, 0, Math.PI * 2); ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    fillRR(ctx, 196 + i * 4, 390 + i * 9, 64 - i * 8, 9, 2, '#525274');
  }
  // river with wavy reflection columns under every light. Reflection
  // colours are fixed by position, never by the alt set, so a changed
  // lantern does not repaint the water outside its own hit zone.
  const river = ctx.createLinearGradient(0, 390, 0, PLATE_H);
  river.addColorStop(0, '#2c3768');
  river.addColorStop(1, '#121a3a');
  ctx.fillStyle = river;
  ctx.fillRect(0, 390, PLATE_W, PLATE_H - 390);
  const reflRnd = mulberry(97);
  for (const { x, c } of stringXs) {
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.globalAlpha = 0.42 - i * 0.07;
      ripple(ctx, x + (reflRnd() - 0.5) * 10, 398 + i * 14 + reflRnd() * 5, 30 - i * 3 + reflRnd() * 10, c, 3.6, 2.2);
      ctx.restore();
    }
  }
  for (let i = 0; i < 26; i++) {
    const x = 14 + reflRnd() * 564;
    const y = 396 + reflRnd() * 66;
    ctx.save();
    ctx.globalAlpha = 0.18 + reflRnd() * 0.3;
    ripple(ctx, x, y, 14 + reflRnd() * 26, ['#f2a65a', '#e2795b', '#ffd873', '#d95f76'][i % 4], 3, 2);
    ctx.restore();
  }
  // one reflection column changes colour
  ctx.save();
  for (let i = 0; i < 6; i++) {
    ctx.globalAlpha = 0.9 - i * 0.11;
    fillRR(ctx, 444 + (i % 2) * 12 - 6, 402 + i * 11, 38 - i * 3.4, 4.6, 2, A('f-reflection') ? '#2e8b8b' : '#e2795b');
  }
  ctx.restore();
  glow(ctx, 76, 432, 46, 'rgba(246,231,200,0.22)');
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.globalAlpha = 0.4 - i * 0.06;
    ripple(ctx, 76 + (i % 2 ? 6 : -6), 404 + i * 13, 40 - i * 4, '#f6e7c8', 3.4, 2);
    ctx.restore();
  }
  // arched bridge: deck planks, rail, posts with bulbs, warm light pools
  ctx.save();
  ctx.strokeStyle = '#7a3b2a';
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.arc(296, 472, 248, Math.PI * 1.17, Math.PI * 1.83);
  ctx.stroke();
  ctx.strokeStyle = '#96503a';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(296, 472, 252, Math.PI * 1.17, Math.PI * 1.83);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(60,30,18,0.55)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI * (1.19 + (i / 16) * 0.62);
    line(ctx, 296 + Math.cos(a) * 240, 472 + Math.sin(a) * 240, 296 + Math.cos(a) * 262, 472 + Math.sin(a) * 262, 'rgba(60,30,18,0.55)', 2.2);
  }
  ctx.strokeStyle = '#a8573c';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(296, 472, 276, Math.PI * 1.19, Math.PI * 1.81);
  ctx.stroke();
  ctx.restore();
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (1.2 + (i / 10) * 0.6);
    const x = 296 + Math.cos(a) * 276;
    const y = 472 + Math.sin(a) * 276;
    line(ctx, x, y + 2, x, y + 30, '#5d3423', 4.6);
    circ(ctx, x, y + 32, 4.4, '#8a6d3f');
    const bulb = i === 5 && A('f-bulb') ? '#2e8b8b' : '#ffd873';
    glow(ctx, x, y - 9, 19, 'rgba(255,216,115,0.45)');
    lightPool(ctx, x, y + 16, 30, 9, 'rgba(255,200,120,0.30)');
    circ(ctx, x, y - 9, 6.2, bulb);
    circ(ctx, x - 2, y - 11, 2, 'rgba(255,255,255,0.8)');
  }
  // floating lanterns on the water; one is missing in the altered plate
  const floatLantern = (x, y, s, c) => {
    ell(ctx, x, y + 8 * s, 20 * s, 4.6 * s, 'rgba(255,190,110,0.3)');
    ripple(ctx, x, y + 13 * s, 44 * s, 'rgba(255,200,120,0.4)', 2.4, 2);
    poly(ctx, [[x - 13 * s, y + 6 * s], [x + 13 * s, y + 6 * s], [x + 8 * s, y - 8 * s], [x - 8 * s, y - 8 * s]], c);
    glow(ctx, x, y - 2 * s, 24 * s, 'rgba(255,200,120,0.5)');
    ell(ctx, x, y - 3 * s, 4.6 * s, 6.4 * s, '#ffe9a8');
  };
  floatLantern(356, 424, 0.9, '#e2795b');
  if (!A('f-float')) floatLantern(252, 450, 1.05, '#f2a65a');
  floatLantern(520, 446, 0.85, '#d95f76');
  // festival boat; its sail changes colour
  const bx = 148, by = 418;
  shadow(ctx, bx, by + 32, 64, 7);
  ell(ctx, bx, by + 36, 66, 5, 'rgba(255,220,170,0.22)');
  ripple(ctx, bx, by + 42, 110, 'rgba(255,220,170,0.35)', 2.6, 2.4);
  line(ctx, bx, by - 78, bx, by + 8, '#5d4632', 4.2);
  line(ctx, bx, by - 76, bx + 66, by + 4, 'rgba(197,163,106,0.7)', 1.8);
  line(ctx, bx, by - 76, bx - 62, by + 4, 'rgba(197,163,106,0.7)', 1.8);
  sail(ctx, bx + 6, by - 74, by - 6, 48, A('f-sail') ? '#7d4a8c' : '#f6e7c8', 1);
  circ(ctx, bx + 24, by - 34, 10, A('f-sail') ? '#f6e7c8' : '#c36e56');
  sail(ctx, bx - 6, by - 62, by - 6, 36, '#e2795b', -1);
  poly(ctx, [[bx, by - 80], [bx + 22, by - 75], [bx, by - 69]], '#d94f3d');
  ctx.fillStyle = '#6b3423';
  ctx.beginPath();
  ctx.moveTo(bx - 66, by + 4);
  ctx.quadraticCurveTo(bx, by + 42, bx + 70, by + 4);
  ctx.quadraticCurveTo(bx + 34, by + 15, bx, by + 15);
  ctx.quadraticCurveTo(bx - 34, by + 15, bx - 66, by + 4);
  ctx.fill();
  curve(ctx, bx - 66, by + 4, bx, by + 18, bx + 70, by + 4, '#c5a36a', 3.4);
  for (let i = 0; i < 5; i++) circ(ctx, bx - 40 + i * 20, by + 21, 3.4, '#f3e8d2');
  lanternShape(bx - 54, by - 18, 11.5, '#f2a65a', 0);
  lanternShape(bx + 58, by - 18, 11.5, '#d95f76', 0);
  // food stall at the right bank; its sign shape changes
  shadow(ctx, 512, 394, 68, 7);
  gradRect(ctx, 462, 302, 100, 88, '#46365c', '#382c4a');
  lightPool(ctx, 512, 350, 62, 40, 'rgba(255,200,120,0.20)');
  for (let i = 0; i < 6; i++) {
    const sx = 452 + i * 20;
    const c = i % 2 ? '#fdf3da' : '#c0392b';
    poly(ctx, [[sx, 308], [sx + 20, 308], [sx + 16, 270], [sx + 4, 270]], c);
    circ(ctx, sx + 10, 308, 10, c);
  }
  for (let i = 0; i < 3; i++) {
    fillRR(ctx, 466 + i * 32, 312, 29, 30, 2, '#33565e');
    circ(ctx, 480 + i * 32, 327, 7, 'rgba(243,232,210,0.85)');
    circ(ctx, 480 + i * 32, 327, 3.6, '#33565e');
  }
  woodPlanks(ctx, 464, 346, 96, 13, '#8c5a3c', false, 71);
  for (let i = 0; i < 4; i++) {
    circ(ctx, 482 + i * 22, 336, 9.4, ['#f2a65a', '#e2795b', '#f7c948', '#d95f76'][i]);
    ell(ctx, 479 + i * 22, 333, 3.2, 2.2, 'rgba(255,255,255,0.65)', -0.5);
    line(ctx, 482 + i * 22, 345, 482 + i * 22, 354, '#6b4a30', 2.4);
  }
  circ(ctx, 512, 322, 16, '#33565e');
  ctx.strokeStyle = '#c5a36a';
  ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.arc(512, 322, 13.5, 0, Math.PI * 2); ctx.stroke();
  if (A('f-sign')) {
    poly(ctx, [[512, 310], [525, 331], [499, 331]], '#f7c948');
  } else {
    star(ctx, 512, 322, 9.6, '#f7c948');
  }
  lanternShape(464, 332, 12, '#e2795b', 0);
  lanternShape(560, 332, 12, '#f2a65a', 0);
  // festival drum beside the stall; its face pattern changes
  shadow(ctx, 420, 392, 30, 6);
  line(ctx, 404, 392, 414, 362, '#5d3423', 5);
  line(ctx, 436, 392, 426, 362, '#5d3423', 5);
  circ(ctx, 420, 344, 25, '#c0392b');
  circ(ctx, 420, 344, 20, '#f6ecd4');
  ctx.strokeStyle = '#8c4a38';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(420, 344, 20, 0, Math.PI * 2); ctx.stroke();
  if (A('f-drum')) {
    star(ctx, 420, 344, 11, '#c0392b');
  } else {
    circ(ctx, 420, 344, 8, '#c0392b');
    circ(ctx, 420, 344, 3.6, '#f6ecd4');
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circ(ctx, 420 + Math.cos(a) * 22.5, 344 + Math.sin(a) * 22.5, 2.2, '#5d3423');
  }
  // banner flags on the left bank; one pattern changes
  line(ctx, 38, 298, 38, 394, '#6b4a30', 5.5);
  line(ctx, 38, 304, 132, 304, '#6b4a30', 3.2);
  circ(ctx, 38, 294, 4.4, '#c5a36a');
  for (let i = 0; i < 4; i++) {
    const x = 47 + i * 22;
    const c = ['#d94f3d', '#f2a65a', '#2e8b8b', '#d95f76'][i];
    gradRect(ctx, x, 304, 18, 46, shade(c, 1.1), shade(c, 0.85));
    poly(ctx, [[x, 350], [x + 9, 342], [x + 18, 350]], shade(c, 0.85));
    if (i === 2 && A('f-banner')) {
      circ(ctx, x + 9, 318, 4.8, '#fdf3da');
      circ(ctx, x + 9, 334, 4.8, '#fdf3da');
    } else {
      line(ctx, x + 3, 317, x + 15, 317, 'rgba(253,243,218,0.9)', 3.2);
      line(ctx, x + 3, 331, x + 15, 331, 'rgba(253,243,218,0.9)', 3.2);
    }
  }
  // a koi that only swims in the altered memory
  if (A('f-koi')) {
    ell(ctx, 330, 442, 27, 10.5, '#e2795b', -0.15);
    poly(ctx, [[304, 442], [285, 429], [287, 455]], '#c95f3d');
    ell(ctx, 330, 439, 9, 4.6, '#fdf3da', -0.2);
    ell(ctx, 316, 446, 6, 3.4, '#c95f3d', -0.2);
    circ(ctx, 349, 439, 2.7, '#182b35');
    curve(ctx, 352, 446, 360, 450, 366, 448, 'rgba(253,243,218,0.7)', 2);
    ell(ctx, 330, 456, 30, 4, 'rgba(255,220,170,0.25)');
  }
  paperGrain(ctx, PLATE_W, PLATE_H, 53, 0.035);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ------------------------------------------------------------ the atlas
// Each scene deals `count` differences from its `pool` per run. A diff's
// x/y is its centre (hint + spacing), `zones` are the generous hit areas
// covering the detail in both states, and `marker` is the ring drawn when
// found — sized to the detail itself, not to the hit area.
export const SCENES = [
  {
    id: 'harbor', chapter: 'CHAPTER 01', name: 'THE SLEEPING HARBOR',
    place: 'A Mediterranean port at morning', seconds: 120, count: 5, draw: drawHarbor,
    story: 'The harbour woke before the town did, gulls stitching the sky to the sea.',
    pool: [
      { id: 'h-flag', x: 184, y: 161, r: 30, kind: 'COLOR', label: 'the harbour flag', marker: { x: 184, y: 161, r: 26 } },
      { id: 'h-gull', x: 322, y: 88, r: 28, kind: 'MISSING', label: 'a gull over the bay', marker: { x: 322, y: 88, r: 24 } },
      { id: 'h-window', x: 289, y: 270, r: 26, kind: 'COLOR', label: 'a lit window', marker: { x: 289, y: 270, r: 22 } },
      { id: 'h-pot', x: 438, y: 312, r: 32, kind: 'MISSING', label: 'the flower pot on the quay', marker: { x: 438, y: 312, r: 28 } },
      { id: 'h-sail', x: 174, y: 366, r: 38, kind: 'COLOR', label: 'the nearest sail', zones: [{ x: 150, y: 330, w: 52, h: 74 }], marker: { x: 174, y: 366, r: 34 } },
      { id: 'h-shutter', x: 131, y: 238, r: 24, kind: 'MISSING', label: 'a window shutter', zones: [{ x: 122, y: 222, w: 20, h: 32 }, { x: 139, y: 226, r: 14 }], marker: { x: 133, y: 238, r: 20 } },
      { id: 'h-smoke', x: 412, y: 132, r: 28, kind: 'MISSING', label: 'a curl of chimney smoke', marker: { x: 412, y: 132, r: 24 } },
      { id: 'h-rope', x: 414, y: 392, r: 30, kind: 'MISSING', label: 'a boat’s rigging rope', zones: [{ x: 400, y: 372, r: 20 }, { x: 424, y: 402, r: 20 }, { x: 376, y: 380, r: 20 }, { x: 356, y: 408, r: 20 }], marker: { x: 414, y: 392, r: 30 } },
      { id: 'h-barrel', x: 102, y: 328, r: 26, kind: 'COLOR', label: 'the barrel’s iron bands', marker: { x: 102, y: 328, r: 22 } },
    ],
  },
  {
    id: 'garden', chapter: 'CHAPTER 02', name: 'THE GLASS GARDEN',
    place: 'A conservatory after rain', seconds: 150, count: 7, draw: drawGarden,
    story: 'After the rain, the glass garden held its breath and glowed.',
    pool: [
      { id: 'g-pane', x: 452, y: 108, r: 32, kind: 'PATTERN', label: 'a diamond pane', marker: { x: 452, y: 108, r: 28 } },
      { id: 'g-butterfly', x: 424, y: 166, r: 32, kind: 'MISSING', label: 'the butterfly', marker: { x: 424, y: 166, r: 28 } },
      { id: 'g-leaf', x: 222, y: 232, r: 44, kind: 'ROTATION', label: 'the great palm leaf', zones: [{ x: 148, y: 170, w: 74, h: 68 }, { x: 196, y: 218, w: 62, h: 58 }, { x: 238, y: 238, w: 60, h: 46 }], marker: { x: 240, y: 232, r: 40 } },
      { id: 'g-flower', x: 120, y: 330, r: 30, kind: 'COLOR', label: 'the tall pink bloom', marker: { x: 120, y: 330, r: 26 } },
      { id: 'g-rose', x: 352, y: 318, r: 30, kind: 'COLOR', label: 'the red rose', marker: { x: 352, y: 318, r: 26 } },
      { id: 'g-can', x: 492, y: 378, r: 38, kind: 'COLOR', label: 'the watering can', zones: [{ x: 442, y: 348, w: 100, h: 58 }], marker: { x: 492, y: 378, r: 32 } },
      { id: 'g-pot', x: 296, y: 418, r: 36, kind: 'EXTRA', label: 'a pot on the path', zones: [{ x: 262, y: 376, w: 70, h: 82 }], marker: { x: 296, y: 418, r: 32 } },
      { id: 'g-vine', x: 164, y: 122, r: 26, kind: 'MISSING', label: 'a vine flower', marker: { x: 164, y: 122, r: 22 } },
      { id: 'g-tag', x: 196, y: 380, r: 24, kind: 'PATTERN', label: 'the plant name tag', zones: [{ x: 174, y: 364, w: 44, h: 32 }], marker: { x: 196, y: 380, r: 21 } },
      { id: 'g-fern', x: 56, y: 404, r: 38, kind: 'SHAPE', label: 'the great fern’s fronds', zones: [{ x: 6, y: 366, w: 104, h: 88 }], marker: { x: 56, y: 408, r: 34 } },
      { id: 'g-succulent', x: 393, y: 444, r: 26, kind: 'SHAPE', label: 'the succulent’s rosette', marker: { x: 393, y: 444, r: 23 } },
    ],
  },
  {
    id: 'market', chapter: 'CHAPTER 03', name: 'THE SUNDAY MARKET',
    place: 'Stalls under a late sun', seconds: 180, count: 8, draw: drawMarket,
    story: 'Sunday smelled of oranges, warm bread, and somebody’s honey.',
    pool: [
      { id: 'm-banner', x: 296, y: 126, r: 32, kind: 'PATTERN', label: 'the middle bunting flag', marker: { x: 296, y: 126, r: 27 } },
      { id: 'm-sign', x: 296, y: 222, r: 36, kind: 'SHAPE', label: 'the hanging sign', marker: { x: 296, y: 222, r: 31 } },
      { id: 'm-awning', x: 108, y: 230, r: 46, kind: 'COLOR', label: 'the fruit stall awning', zones: [{ x: 14, y: 200, w: 188, h: 66 }], marker: { x: 108, y: 232, r: 40 } },
      { id: 'm-apples', x: 72, y: 322, r: 38, kind: 'COLOR', label: 'the pile of apples', zones: [{ x: 34, y: 292, w: 80, h: 62 }], marker: { x: 72, y: 322, r: 34 } },
      { id: 'm-bottle', x: 278, y: 326, r: 30, kind: 'MISSING', label: 'a teal bottle', zones: [{ x: 262, y: 298, w: 34, h: 58 }], marker: { x: 278, y: 326, r: 26 } },
      { id: 'm-lantern', x: 420, y: 288, r: 30, kind: 'COLOR', label: 'the left lantern', marker: { x: 420, y: 288, r: 26 } },
      { id: 'm-basket', x: 296, y: 428, r: 40, kind: 'EXTRA', label: 'a basket in the square', zones: [{ x: 258, y: 356, w: 78, h: 104 }], marker: { x: 296, y: 428, r: 35 } },
      { id: 'm-crate', x: 494, y: 434, r: 36, kind: 'POSITION', label: 'the crate of oranges', zones: [{ x: 444, y: 362, w: 54, h: 104 }, { x: 494, y: 362, w: 54, h: 104 }], marker: { x: 494, y: 434, r: 34 } },
      { id: 'm-flagdot', x: 162, y: 128, r: 26, kind: 'PATTERN', label: 'a bunting flag’s pattern', marker: { x: 162, y: 128, r: 23 } },
      { id: 'm-herb', x: 222, y: 292, r: 30, kind: 'MISSING', label: 'a bundle of herbs', zones: [{ x: 208, y: 262, w: 34, h: 62 }], marker: { x: 222, y: 292, r: 27 } },
      { id: 'm-bread', x: 528, y: 318, r: 34, kind: 'PATTERN', label: 'the top loaf’s score marks', zones: [{ x: 492, y: 296, w: 78, h: 40 }], marker: { x: 528, y: 318, r: 30 } },
    ],
  },
  {
    id: 'observatory', chapter: 'CHAPTER 04', name: 'THE CELESTIAL ROOM',
    place: 'An astronomer’s quiet dome', seconds: 180, count: 9, draw: drawObservatory,
    story: 'The astronomer charted the sky by candlelight, one patient star at a time.',
    pool: [
      { id: 'o-star', x: 452, y: 74, r: 32, kind: 'MISSING', label: 'the brightest star', marker: { x: 452, y: 74, r: 27 } },
      { id: 'o-constellation', x: 262, y: 140, r: 30, kind: 'EXTRA', label: 'a stranger in the constellation', marker: { x: 262, y: 140, r: 26 } },
      { id: 'o-moon', x: 528, y: 132, r: 36, kind: 'SHAPE', label: 'the moon', marker: { x: 528, y: 132, r: 31 } },
      { id: 'o-scope', x: 244, y: 318, r: 48, kind: 'ROTATION', label: 'the telescope’s aim', zones: [{ x: 196, y: 252, w: 120, h: 62 }, { x: 238, y: 310, w: 104, h: 52 }, { x: 190, y: 356, r: 30 }, { x: 158, y: 368, r: 22 }], marker: { x: 252, y: 314, r: 42 } },
      { id: 'o-chart', x: 306, y: 338, r: 28, kind: 'EXTRA', label: 'a pin in the star chart', marker: { x: 306, y: 338, r: 24 } },
      { id: 'o-globe', x: 402, y: 344, r: 54, kind: 'COLOR', label: 'the globe’s continents', zones: [{ x: 402, y: 344, r: 52 }], marker: { x: 402, y: 344, r: 48 } },
      { id: 'o-clock', x: 84, y: 330, r: 42, kind: 'POSITION', label: 'the wall clock', zones: [{ x: 84, y: 330, r: 40 }], marker: { x: 84, y: 330, r: 37 } },
      { id: 'o-book', x: 533, y: 338, r: 28, kind: 'COLOR', label: 'a book on the top shelf', zones: [{ x: 524, y: 314, w: 20, h: 48 }], marker: { x: 533, y: 338, r: 24 } },
      { id: 'o-candle', x: 166, y: 400, r: 32, kind: 'MISSING', label: 'the candle flame', zones: [{ x: 140, y: 366, w: 54, h: 62 }], marker: { x: 166, y: 398, r: 28 } },
      { id: 'o-dome', x: 296, y: 254, r: 26, kind: 'MISSING', label: 'the dome’s crown star', marker: { x: 296, y: 254, r: 22 } },
      { id: 'o-astrolabe', x: 352, y: 322, r: 30, kind: 'PATTERN', label: 'the hanging astrolabe', marker: { x: 352, y: 322, r: 26 } },
      { id: 'o-orrery', x: 490, y: 406, r: 26, kind: 'COLOR', label: 'a planet on the orrery', marker: { x: 490, y: 406, r: 22 } },
      { id: 'o-rug', x: 296, y: 450, r: 32, kind: 'PATTERN', label: 'the rug’s stripes', zones: [{ x: 182, y: 432, w: 228, h: 36 }], marker: { x: 296, y: 450, r: 30 } },
    ],
  },
  {
    id: 'festival', chapter: 'CHAPTER 05', name: 'THE LANTERN FESTIVAL',
    place: 'A river town in celebration', seconds: 210, count: 10, draw: drawFestival,
    story: 'On festival night the river carried a second sky, trembling and gold.',
    pool: [
      { id: 'f-moon', x: 76, y: 70, r: 36, kind: 'SHAPE', label: 'the moon over the roofs', marker: { x: 76, y: 70, r: 31 } },
      { id: 'f-lantern-a', x: 231, y: 122, r: 34, kind: 'COLOR', label: 'a lantern on the high string', marker: { x: 231, y: 122, r: 29 } },
      { id: 'f-lantern-b', x: 421, y: 196, r: 34, kind: 'MISSING', label: 'a lantern on the low string', marker: { x: 421, y: 196, r: 29 } },
      { id: 'f-window', x: 134, y: 219, r: 26, kind: 'COLOR', label: 'a lit window', marker: { x: 134, y: 219, r: 22 } },
      { id: 'f-bulb', x: 296, y: 187, r: 28, kind: 'COLOR', label: 'the bridge’s middle bulb', marker: { x: 296, y: 187, r: 24 } },
      { id: 'f-banner', x: 100, y: 327, r: 32, kind: 'PATTERN', label: 'a festival banner', zones: [{ x: 88, y: 300, w: 26, h: 56 }], marker: { x: 100, y: 327, r: 27 } },
      { id: 'f-sign', x: 512, y: 322, r: 30, kind: 'SHAPE', label: 'the stall sign', marker: { x: 512, y: 322, r: 26 } },
      { id: 'f-sail', x: 178, y: 380, r: 40, kind: 'COLOR', label: 'the festival boat’s sail', zones: [{ x: 150, y: 340, w: 58, h: 76 }], marker: { x: 178, y: 380, r: 35 } },
      { id: 'f-reflection', x: 462, y: 428, r: 36, kind: 'COLOR', label: 'a reflection in the river', zones: [{ x: 432, y: 398, w: 62, h: 66 }], marker: { x: 462, y: 428, r: 32 } },
      { id: 'f-koi', x: 330, y: 442, r: 32, kind: 'EXTRA', label: 'a koi in the river', zones: [{ x: 282, y: 424, w: 92, h: 40 }], marker: { x: 330, y: 442, r: 29 } },
      { id: 'f-roof', x: 543, y: 168, r: 26, kind: 'MISSING', label: 'a roof ornament', marker: { x: 543, y: 168, r: 22 } },
      { id: 'f-drum', x: 420, y: 344, r: 34, kind: 'PATTERN', label: 'the festival drum’s face', zones: [{ x: 420, y: 344, r: 32 }], marker: { x: 420, y: 344, r: 29 } },
      { id: 'f-tassel', x: 556, y: 124, r: 24, kind: 'MISSING', label: 'a lantern’s tassel', zones: [{ x: 536, y: 96, w: 42, h: 52 }], marker: { x: 556, y: 122, r: 21 } },
      { id: 'f-float', x: 252, y: 448, r: 30, kind: 'MISSING', label: 'a floating lantern', zones: [{ x: 224, y: 428, w: 58, h: 40 }], marker: { x: 252, y: 448, r: 26 } },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.count, 0);
export const POOL_DIFFS = SCENES.reduce((n, s) => n + s.pool.length, 0);
