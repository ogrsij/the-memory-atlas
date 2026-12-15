// THE MEMORY ATLAS — the five atlas plates.
// Each painter draws one plate from shared scene data. The `alt` set names
// the differences still active on the altered (right) plate; finding one
// removes it from the set, so the plate is visibly restored to the original.

import {
  mulberry, skyGrad, rr, fillRR, circ, ell, poly, line, curve, shadow,
  paperGrain, vignette, cloud, star, flower, leaf, lantern, windowPane, text,
} from './paint.js';

export const PLATE_W = 592;
export const PLATE_H = 470;

// ---------------------------------------------------------------- harbor
function drawHarbor(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#8fd0d8', '#cfe9dd', '#f6e3bb');
  circ(ctx, 506, 66, 30, '#f7c948');
  circ(ctx, 506, 66, 42, 'rgba(247,201,72,0.25)');
  cloud(ctx, 110, 62, 1, '#ffffff', 0.92);
  cloud(ctx, 300, 44, 0.8, '#ffffff', 0.85);
  cloud(ctx, 430, 104, 0.65, '#fdf6e3', 0.8);
  // gulls
  const gull = (x, y, s) => {
    curve(ctx, x - 14 * s, y, x - 5 * s, y - 8 * s, x, y, '#33565e', 2.4);
    curve(ctx, x, y, x + 5 * s, y - 8 * s, x + 14 * s, y, '#33565e', 2.4);
  };
  gull(210, 96, 0.8);
  gull(392, 64, 0.65);
  if (!A('h-gull')) gull(322, 88, 1.05);
  // distant headland + lighthouse
  poly(ctx, [[392, 330], [470, 252], [592, 286], [592, 344], [392, 344]], '#7fae8e');
  poly(ctx, [[392, 330], [470, 252], [520, 272], [460, 344], [392, 344]], '#6b9a7c');
  const lx = 516;
  poly(ctx, [[lx - 17, 300], [lx - 11, 176], [lx + 11, 176], [lx + 17, 300]], '#f3e8d2');
  poly(ctx, [[lx - 15, 262], [lx - 13, 226], [lx + 13, 226], [lx + 15, 262]], '#c36e56');
  poly(ctx, [[lx - 12, 206], [lx - 11, 182], [lx + 11, 182], [lx + 12, 206]], '#c36e56');
  fillRR(ctx, lx - 15, 158, 30, 20, 3, '#33565e');
  windowPane(ctx, lx - 8, 161, 16, 14, '#ffe9a8', '#22343c');
  poly(ctx, [[lx - 19, 160], [lx, 136], [lx + 19, 160]], '#8c4a38');
  circ(ctx, lx, 132, 4, '#c5a36a');
  // houses along the quay
  const houses = [
    { x: 26, w: 92, h: 118, wall: '#f6e7c8', roof: '#c96f4a' },
    { x: 124, w: 84, h: 142, wall: '#f2c9a4', roof: '#a8573c' },
    { x: 214, w: 96, h: 108, wall: '#fdf3da', roof: '#c96f4a' },
    { x: 316, w: 80, h: 132, wall: '#eec39b', roof: '#9c5138' },
  ];
  const rnd = mulberry(101);
  for (const hs of houses) {
    const top = 344 - hs.h;
    shadow(ctx, hs.x + hs.w / 2, 348, hs.w * 0.55, 7);
    fillRR(ctx, hs.x, top, hs.w, hs.h, 3, hs.wall);
    poly(ctx, [[hs.x - 8, top + 4], [hs.x + hs.w / 2, top - 34], [hs.x + hs.w + 8, top + 4]], hs.roof);
    line(ctx, hs.x - 8, top + 4, hs.x + hs.w + 8, top + 4, 'rgba(90,45,25,0.5)', 3);
    for (let rI = 0; rI < 2; rI++) {
      for (let cI = 0; cI < 2; cI++) {
        const wx = hs.x + 14 + cI * (hs.w - 44);
        const wy = top + 22 + rI * 44;
        const lit = rnd() > 0.45 ? '#ffe9a8' : '#7fb3ba';
        windowPane(ctx, wx, wy, 18, 24, lit);
        fillRR(ctx, wx - 3, wy + 26, 24, 5, 2, '#8c5a3c');
        flower(ctx, wx + 4, wy + 29, 4, '#e2795b', '#f7c948');
        flower(ctx, wx + 15, wy + 29, 4, '#d95f76', '#fff3d6');
      }
    }
    fillRR(ctx, hs.x + hs.w / 2 - 11, 344 - 42, 22, 42, 8, '#6b4a30');
    circ(ctx, hs.x + hs.w / 2 + 6, 344 - 21, 2.4, '#c5a36a');
  }
  // the lit window that goes dark (house three, upper right)
  windowPane(ctx, 214 + 14 + 52, 344 - 108 + 22, 18, 24, A('h-window') ? '#33565e' : '#ffd873');
  // flag on the tall house
  const fx = 166;
  line(ctx, fx, 202, fx, 152, '#5d4632', 3);
  poly(ctx, [[fx, 152], [fx + 34, 160], [fx, 170]], A('h-flag') ? '#2e8b8b' : '#d94f3d');
  circ(ctx, fx, 150, 3.5, '#c5a36a');
  // quay + sea
  fillRR(ctx, 0, 340, PLATE_W, 16, 0, '#b08968');
  for (let x = 8; x < PLATE_W; x += 34) line(ctx, x, 342, x, 354, 'rgba(80,55,35,0.4)', 2);
  skyGrad(ctx, PLATE_W, 0, '#000', '#000', '#000'); // no-op keep order clear
  const sea = ctx.createLinearGradient(0, 356, 0, PLATE_H);
  sea.addColorStop(0, '#3d9db0');
  sea.addColorStop(1, '#1f6f86');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 356, PLATE_W, PLATE_H - 356);
  const wave = mulberry(77);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    const wx = wave() * PLATE_W;
    const wy = 364 + wave() * 96;
    ctx.beginPath();
    ctx.arc(wx, wy, 7 + wave() * 8, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  // boats
  const boat = (x, y, s, sail, hull) => {
    shadow(ctx, x, y + 26 * s, 52 * s, 7 * s);
    line(ctx, x, y - 66 * s, x, y + 8 * s, '#5d4632', 3.4 * s);
    poly(ctx, [[x + 4 * s, y - 62 * s], [x + 4 * s, y - 4 * s], [x + 44 * s, y - 4 * s]], sail);
    poly(ctx, [[x - 4 * s, y - 52 * s], [x - 4 * s, y - 4 * s], [x - 34 * s, y - 4 * s]], '#fdf6e3');
    poly(ctx, [[x - 52 * s, y + 6 * s], [x + 56 * s, y + 6 * s], [x + 38 * s, y + 28 * s], [x - 34 * s, y + 28 * s]], hull);
    line(ctx, x - 52 * s, y + 6 * s, x + 56 * s, y + 6 * s, '#f3e8d2', 3 * s);
  };
  boat(150, 398, 1, A('h-sail') ? '#e2795b' : '#fdf6e3', '#8c4a38');
  boat(392, 416, 0.78, '#fdf6e3', '#33565e');
  boat(516, 392, 0.6, '#f6e7c8', '#6b4a30');
  // flower pot on the quay
  if (!A('h-pot')) {
    shadow(ctx, 438, 342, 20, 5);
    poly(ctx, [[424, 318], [452, 318], [447, 342], [429, 342]], '#b45a3c');
    fillRR(ctx, 422, 312, 32, 9, 3, '#8c4a38');
    leaf(ctx, 438, 314, 22, -2.2, '#4e7d4a');
    leaf(ctx, 438, 314, 24, -1.2, '#5d8f55');
    leaf(ctx, 438, 314, 20, -0.5, '#4e7d4a');
    flower(ctx, 426, 298, 8, '#e2795b', '#f7c948');
    flower(ctx, 450, 296, 8, '#d95f76', '#fff3d6');
    flower(ctx, 438, 288, 9, '#f2a65a', '#8c4a38');
  }
  // crates + barrels
  fillRR(ctx, 52, 316, 30, 26, 2, '#a97c50');
  line(ctx, 52, 316, 82, 342, 'rgba(80,55,35,0.55)', 2);
  line(ctx, 82, 316, 52, 342, 'rgba(80,55,35,0.55)', 2);
  ell(ctx, 102, 330, 13, 15, '#8c5a3c');
  line(ctx, 90, 322, 114, 322, '#5d4632', 2.4);
  line(ctx, 90, 338, 114, 338, '#5d4632', 2.4);
  paperGrain(ctx, PLATE_W, PLATE_H, 11);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ---------------------------------------------------------------- garden
function drawGarden(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#dcead2', '#f3ecd4', '#e8dcbc');
  // glass dome
  ctx.save();
  ctx.strokeStyle = 'rgba(84,120,110,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++) {
    const x = 40 + i * 85;
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.quadraticCurveTo(x + (296 - x) * 0.25, 60, 296, 34);
    ctx.stroke();
  }
  for (const [ry, rw] of [[120, 238], [200, 262], [290, 276], [380, 282]]) {
    ctx.beginPath();
    ctx.ellipse(296, ry + 60, rw, 60, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  circ(ctx, 296, 30, 9, '#c5a36a');
  line(ctx, 296, 39, 296, 58, '#8a6d3f', 3);
  // one diamond pane changes tint
  poly(ctx, [[452, 78], [478, 108], [452, 140], [426, 108]], A('g-pane') ? '#f2a65a' : 'rgba(150,205,200,0.75)');
  ctx.strokeStyle = 'rgba(84,120,110,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(452, 78); ctx.lineTo(478, 108); ctx.lineTo(452, 140); ctx.lineTo(426, 108);
  ctx.closePath(); ctx.stroke();
  // back foliage
  const rnd = mulberry(202);
  for (let i = 0; i < 42; i++) {
    const x = 26 + rnd() * 540;
    const y = 150 + rnd() * 190;
    const s = 16 + rnd() * 30;
    ell(ctx, x, y, s, s * 0.62, ['#7fae7c', '#679a68', '#93bd8a', '#59855e'][i % 4], rnd() * 0.8 - 0.4);
  }
  // path
  poly(ctx, [[252, 470], [282, 356], [314, 356], [352, 470]], '#d9c39a');
  for (let i = 0; i < 5; i++) ell(ctx, 300 + (i % 2) * 8 - 4, 378 + i * 20, 20 - i, 6, '#c9ae7e');
  // big palm leaves, one of them turns
  const palm = (x, y, base) => {
    for (let i = 0; i < 6; i++) leaf(ctx, x, y, 86, base + i * 0.42, i % 2 ? '#4e7d4a' : '#5d8f55');
  };
  palm(84, 300, -2.5);
  palm(512, 306, -0.9);
  leaf(ctx, 196, 268, 92, A('g-leaf') ? -0.25 : -1.85, '#679a68');
  leaf(ctx, 196, 268, 78, -2.35, '#59855e');
  leaf(ctx, 196, 268, 78, -1.35, '#7fae7c');
  // flower beds
  const bed = (x0, seed, palette) => {
    const r = mulberry(seed);
    ell(ctx, x0 + 80, 402, 92, 30, '#6b4a30');
    ell(ctx, x0 + 80, 394, 88, 26, '#7d5a3a');
    for (let i = 0; i < 26; i++) {
      const x = x0 + 8 + r() * 150;
      const y = 372 + r() * 34;
      leaf(ctx, x, y + 8, 16, -1.9 + r() * 1.2, '#59855e');
      flower(ctx, x, y, 6 + r() * 4, palette[i % palette.length], '#f7c948');
    }
  };
  bed(18, 31, ['#e2795b', '#f2a65a', '#fdf3da']);
  bed(404, 47, ['#d95f76', '#f4b8c1', '#fdf3da']);
  // hero flowers whose colour is a difference
  const hero = (x, y, color) => {
    line(ctx, x, y + 34, x, y + 6, '#4e7d4a', 3);
    leaf(ctx, x, y + 26, 20, -0.5, '#59855e');
    flower(ctx, x, y, 15, color, '#f7c948');
  };
  hero(120, 330, A('g-flower') ? '#8e6cc8' : '#e85d8a');
  hero(352, 318, A('g-rose') ? '#f2a65a' : '#d94f3d');
  hero(468, 338, '#f4b8c1');
  // pots row
  const pot = (x, y, s, bloom) => {
    shadow(ctx, x, y + 30 * s, 24 * s, 5);
    poly(ctx, [[x - 20 * s, y], [x + 20 * s, y], [x + 15 * s, y + 30 * s], [x - 15 * s, y + 30 * s]], '#b45a3c');
    fillRR(ctx, x - 22 * s, y - 7 * s, 44 * s, 9 * s, 3, '#8c4a38');
    for (let i = 0; i < 5; i++) leaf(ctx, x, y - 6 * s, 30 * s, -2.5 + i * 0.45, i % 2 ? '#4e7d4a' : '#679a68');
    flower(ctx, x - 12 * s, y - 26 * s, 8 * s, bloom, '#f7c948');
    flower(ctx, x + 13 * s, y - 30 * s, 8 * s, bloom, '#fff3d6');
  };
  pot(66, 428, 1, '#e85d8a');
  pot(168, 438, 0.85, '#f2a65a');
  pot(430, 438, 0.85, '#d95f76');
  pot(530, 428, 1, '#f4b8c1');
  if (A('g-pot')) pot(296, 432, 0.8, '#8e6cc8');
  // watering can
  const can = A('g-can') ? '#c0392b' : '#2e8b8b';
  shadow(ctx, 500, 402, 30, 6);
  fillRR(ctx, 478, 366, 46, 34, 7, can);
  poly(ctx, [[478, 376], [452, 356], [446, 364], [476, 392]], can);
  circ(ctx, 448, 360, 8, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(524, 382, 15, -1.2, 1.2);
  ctx.stroke();
  line(ctx, 492, 366, 492, 352, can, 5);
  line(ctx, 492, 352, 514, 352, can, 5);
  // butterfly
  if (!A('g-butterfly')) {
    const bx = 424, by = 168;
    ell(ctx, bx - 13, by - 8, 15, 10, '#8e6cc8', -0.6);
    ell(ctx, bx + 13, by - 8, 15, 10, '#8e6cc8', 0.6);
    ell(ctx, bx - 11, by + 9, 12, 8, '#b79ce0', 0.6);
    ell(ctx, bx + 11, by + 9, 12, 8, '#b79ce0', -0.6);
    ell(ctx, bx, by, 4, 14, '#33565e');
    curve(ctx, bx, by - 12, bx - 8, by - 24, bx - 14, by - 26, '#33565e', 2);
    curve(ctx, bx, by - 12, bx + 8, by - 24, bx + 14, by - 26, '#33565e', 2);
    circ(ctx, bx - 14, by - 9, 3, '#f7c948');
    circ(ctx, bx + 14, by - 9, 3, '#f7c948');
  }
  // small bird on a branch
  curve(ctx, 96, 196, 150, 178, 208, 192, '#6b4a30', 5);
  ell(ctx, 152, 172, 17, 12, '#5b8fb9', -0.25);
  circ(ctx, 166, 160, 9, '#5b8fb9');
  poly(ctx, [[174, 158], [186, 162], [174, 166]], '#f2a65a');
  circ(ctx, 168, 158, 2.2, '#182b35');
  ell(ctx, 148, 172, 11, 7, '#3f6f96', -0.4);
  poly(ctx, [[136, 178], [118, 192], [140, 188]], '#3f6f96');
  paperGrain(ctx, PLATE_W, PLATE_H, 23);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ---------------------------------------------------------------- market
function drawMarket(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#f7d9a0', '#f6e3bb', '#eec39b');
  circ(ctx, 84, 62, 28, '#f2a65a');
  cloud(ctx, 300, 52, 0.85, '#fff6e0', 0.9);
  cloud(ctx, 492, 84, 0.7, '#fff6e0', 0.85);
  // rooftops behind
  const roofs = [[0, 150, 130], [120, 128, 150], [262, 146, 140], [394, 122, 150], [500, 148, 110]];
  for (const [x, y, w] of roofs) {
    fillRR(ctx, x, y, w, 190, 0, '#e8c39a');
    poly(ctx, [[x - 6, y + 4], [x + w / 2, y - 36], [x + w + 6, y + 4]], '#a8573c');
    for (let i = 0; i < 3; i++) windowPane(ctx, x + 18 + i * (w / 3), y + 34, 17, 23, i % 2 ? '#ffe9a8' : '#8fb8ba');
  }
  // bunting across the square
  const bunt = (y0, sag, seed) => {
    const r = mulberry(seed);
    curve(ctx, 6, y0, 296, y0 + sag * 2, 586, y0, '#6b4a30', 2.4);
    const cols = ['#d94f3d', '#f2a65a', '#2e8b8b', '#f7c948', '#d95f76'];
    for (let i = 0; i < 13; i++) {
      const t = (i + 0.5) / 13;
      const x = 6 + t * 580;
      const y = y0 + sag * 2 * 2 * t * (1 - t) + 2;
      const c = A('m-banner') && i === 6 ? '#33565e' : cols[Math.floor(r() * cols.length)];
      poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 24]], c);
      if (A('m-banner') && i === 6) circ(ctx, x, y + 9, 4, '#f7c948');
    }
  };
  bunt(96, 26, 55);
  // ground
  fillRR(ctx, 0, 392, PLATE_W, 78, 0, '#c9a876');
  const cob = mulberry(66);
  ctx.strokeStyle = 'rgba(110,80,50,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 30; i++) {
    ctx.beginPath();
    ctx.ellipse(cob() * PLATE_W, 402 + cob() * 60, 16 + cob() * 14, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // a stall: posts, striped awning, counter, goods
  const stall = (x, w, stripe, goods) => {
    shadow(ctx, x + w / 2, 428, w * 0.55, 8);
    fillRR(ctx, x + 6, 252, 7, 168, 3, '#6b4a30');
    fillRR(ctx, x + w - 13, 252, 7, 168, 3, '#6b4a30');
    for (let i = 0; i < 7; i++) {
      const sx = x - 8 + i * ((w + 16) / 7);
      poly(ctx, [[sx, 258], [sx + (w + 16) / 7, 258], [sx + (w + 16) / 7 - 8, 206], [sx + 8, 206]], i % 2 ? '#fdf3da' : stripe);
      circ(ctx, sx + (w + 16) / 14, 258, (w + 16) / 14, i % 2 ? '#fdf3da' : stripe);
    }
    fillRR(ctx, x, 352, w, 16, 3, '#8c5a3c');
    fillRR(ctx, x + 4, 368, w - 8, 54, 3, '#a97c50');
    for (let i = 0; i < 5; i++) line(ctx, x + 10 + i * ((w - 20) / 4), 370, x + 10 + i * ((w - 20) / 4), 420, 'rgba(80,55,35,0.4)', 2);
    goods(x, w);
  };
  const fruitPile = (x, y, color, leafC = '#59855e') => {
    const pts = [[0, 0], [20, 0], [40, 0], [10, -16], [30, -16], [20, -31]];
    for (const [dx, dy] of pts) {
      circ(ctx, x + dx, y + dy, 12, color);
      ell(ctx, x + dx - 4, y + dy - 5, 4, 2.6, 'rgba(255,255,255,0.55)', -0.6);
      leaf(ctx, x + dx, y + dy - 11, 11, -0.9, leafC);
    }
  };
  stall(24, 168, A('m-awning') ? '#2e8b8b' : '#d94f3d', (x) => {
    fruitPile(x + 26, 340, A('m-apples') ? '#8fbf4d' : '#d94f3d');
    fruitPile(x + 96, 340, '#f2a65a');
  });
  stall(212, 168, '#e0a32e', (x) => {
    // jars and bottles
    const jar = (jx, color) => {
      fillRR(ctx, jx, 312, 24, 40, 7, color);
      fillRR(ctx, jx + 5, 302, 14, 12, 3, '#6b4a30');
      ell(ctx, jx + 8, 326, 4, 9, 'rgba(255,255,255,0.5)');
    };
    jar(x + 18, '#c0392b');
    if (!A('m-bottle')) jar(x + 56, '#2e8b8b');
    jar(x + 94, '#e0a32e');
    jar(x + 128, '#7d4a8c');
  });
  stall(400, 168, '#5d8f55', (x) => {
    // bread + cheese
    for (let i = 0; i < 3; i++) {
      ell(ctx, x + 34 + i * 8, 338 - i * 13, 30, 13, '#e0a75e', -0.08);
      for (let s = 0; s < 3; s++) line(ctx, x + 18 + s * 14 + i * 8, 332 - i * 13, x + 26 + s * 14 + i * 8, 338 - i * 13, '#b57e3a', 2.4);
    }
    poly(ctx, [[x + 104, 352], [x + 152, 352], [x + 152, 322]], '#f7c948');
    circ(ctx, x + 136, 342, 5, '#e0a32e');
    circ(ctx, x + 122, 348, 3.6, '#e0a32e');
  });
  // hanging sign between stalls: a star becomes a ring
  line(ctx, 296, 168, 296, 196, '#6b4a30', 3);
  circ(ctx, 296, 222, 27, '#33565e');
  circ(ctx, 296, 222, 27, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#c5a36a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(296, 222, 24, 0, Math.PI * 2); ctx.stroke();
  if (A('m-sign')) {
    ctx.strokeStyle = '#f7c948';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(296, 222, 12, 0, Math.PI * 2); ctx.stroke();
  } else {
    star(ctx, 296, 222, 15, '#f7c948');
  }
  // lanterns on the right stall
  lantern(ctx, 420, 286, 13, A('m-lantern') ? '#2e8b8b' : '#e2795b');
  lantern(ctx, 548, 286, 13, '#e2795b');
  // crates: one slides sideways
  const crate = (x, y) => {
    fillRR(ctx, x, y, 42, 34, 2, '#a97c50');
    line(ctx, x, y, x + 42, y + 34, 'rgba(80,55,35,0.55)', 2.4);
    line(ctx, x + 42, y, x, y + 34, 'rgba(80,55,35,0.55)', 2.4);
    fruitPile(x + 2, y - 4, '#f2a65a');
  };
  crate(56, 424);
  crate(A('m-crate') ? 452 : 500, 424);
  // basket that only exists in the altered memory
  if (A('m-basket')) {
    shadow(ctx, 296, 452, 34, 6);
    poly(ctx, [[264, 420], [328, 420], [318, 452], [274, 452]], '#b08968');
    for (let i = 0; i < 5; i++) line(ctx, 272 + i * 12, 422, 278 + i * 10, 450, 'rgba(80,55,35,0.5)', 2);
    ctx.strokeStyle = '#8c5a3c';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(296, 420, 26, Math.PI, Math.PI * 2); ctx.stroke();
    fruitPile(274, 414, '#d95f76');
  }
  paperGrain(ctx, PLATE_W, PLATE_H, 37);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ----------------------------------------------------------- observatory
function drawObservatory(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#1d2a4a', '#2c3a63', '#46598c');
  // stars
  const rnd = mulberry(303);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * PLATE_W;
    const y = rnd() * 300;
    star(ctx, x, y, 1.6 + rnd() * 2.6, '#fdf3da', 0.35 + rnd() * 0.65);
  }
  // constellation
  const con = [[70, 84], [128, 58], [186, 92], [238, 66], [292, 104]];
  ctx.strokeStyle = 'rgba(197,163,106,0.75)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  con.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of con) star(ctx, x, y, 7, '#ffe9a8');
  if (A('o-constellation')) star(ctx, 262, 140, 8, '#e2795b');
  // the bright star that vanishes
  if (!A('o-star')) {
    star(ctx, 452, 74, 13, '#fff3d6');
    circ(ctx, 452, 74, 22, 'rgba(255,233,168,0.22)');
  }
  // moon: crescent becomes full
  if (A('o-moon')) {
    circ(ctx, 528, 132, 26, '#f6e7c8');
    circ(ctx, 518, 124, 5, '#e3d0a8');
    circ(ctx, 540, 142, 4, '#e3d0a8');
  } else {
    circ(ctx, 528, 132, 26, '#f6e7c8');
    circ(ctx, 516, 124, 23, '#2c3a63');
  }
  // dome silhouette + slit
  poly(ctx, [[-10, 470], [-10, 330], [90, 268], [502, 268], [602, 330], [602, 470]], '#24304f');
  ctx.save();
  ctx.strokeStyle = 'rgba(197,163,106,0.5)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(30 + i * 88, 470);
    ctx.quadraticCurveTo(60 + i * 80, 320, 296, 262);
    ctx.stroke();
  }
  ctx.restore();
  fillRR(ctx, 0, 404, PLATE_W, 66, 0, '#1a2440');
  line(ctx, 0, 404, PLATE_W, 404, '#c5a36a', 2.4);
  // telescope, its angle changes
  const tx = 190, ty = 356;
  shadow(ctx, tx, 428, 66, 8);
  line(ctx, tx, ty + 18, tx - 44, 428, '#8a6d3f', 7);
  line(ctx, tx, ty + 18, tx + 46, 428, '#8a6d3f', 7);
  line(ctx, tx, ty + 18, tx + 2, 428, '#6e5730', 7);
  circ(ctx, tx, ty + 14, 13, '#c5a36a');
  ctx.save();
  ctx.translate(tx, ty);
  ctx.rotate(A('o-scope') ? -0.18 : -0.62);
  fillRR(ctx, -16, -15, 150, 30, 13, '#b08a4f');
  fillRR(ctx, 96, -17, 40, 34, 8, '#8a6d3f');
  fillRR(ctx, -34, -8, 22, 16, 6, '#33565e');
  circ(ctx, 138, 0, 11, '#9fd8e8');
  line(ctx, 0, -15, 0, 15, 'rgba(60,40,15,0.5)', 3);
  line(ctx, 62, -15, 62, 15, 'rgba(60,40,15,0.5)', 3);
  ctx.restore();
  // globe: its continent changes colour
  const gx = 402, gy = 344;
  shadow(ctx, gx, 430, 44, 7);
  line(ctx, gx, gy + 44, gx, 424, '#8a6d3f', 7);
  ell(ctx, gx, 428, 34, 7, '#6e5730');
  circ(ctx, gx, gy, 46, '#3f7d9c');
  ctx.save();
  ctx.beginPath(); ctx.arc(gx, gy, 46, 0, Math.PI * 2); ctx.clip();
  const land = A('o-globe') ? '#e2795b' : '#7fae7c';
  ell(ctx, gx - 18, gy - 14, 24, 15, land, -0.4);
  ell(ctx, gx + 16, gy + 16, 20, 13, land, 0.5);
  ell(ctx, gx + 26, gy - 24, 13, 9, '#679a68', 0.3);
  ctx.strokeStyle = 'rgba(253,243,218,0.55)';
  ctx.lineWidth = 1.6;
  for (const f of [-0.6, -0.3, 0, 0.3, 0.6]) {
    ctx.beginPath(); ctx.ellipse(gx, gy, Math.abs(f) * 70 + 2, 46, 0, 0, Math.PI * 2); ctx.stroke();
  }
  line(ctx, gx - 46, gy, gx + 46, gy, 'rgba(253,243,218,0.55)', 1.6);
  ctx.restore();
  ctx.strokeStyle = '#c5a36a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(gx, gy, 46, 0, Math.PI * 2); ctx.stroke();
  // bookshelf with one book recoloured
  fillRR(ctx, 466, 300, 112, 128, 4, '#3a2c20');
  const bookCols = ['#8c4a38', '#33565e', '#7d4a8c', '#548f83', '#b08a4f', '#5d8f55'];
  for (let shelf = 0; shelf < 2; shelf++) {
    const sy = 316 + shelf * 58;
    for (let i = 0; i < 6; i++) {
      const bx = 476 + i * 17;
      const bh = 38 + ((i * 7 + shelf * 3) % 9);
      const col = shelf === 0 && i === 3 && A('o-book') ? '#f2a65a' : bookCols[(i + shelf * 2) % bookCols.length];
      fillRR(ctx, bx, sy + 44 - bh, 13, bh, 2, col);
      line(ctx, bx + 2, sy + 44 - bh + 7, bx + 11, sy + 44 - bh + 7, '#f3e8d2', 2);
    }
    fillRR(ctx, 470, sy + 44, 104, 6, 2, '#6b4a30');
  }
  // wall clock: hands move
  circ(ctx, 84, 330, 34, '#f3e8d2');
  ctx.strokeStyle = '#8a6d3f';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(84, 330, 34, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 84 + Math.cos(a) * 26, 330 + Math.sin(a) * 26, 84 + Math.cos(a) * 30, 330 + Math.sin(a) * 30, '#33565e', 2.4);
  }
  const hourA = A('o-clock') ? 2.6 : -1.2;
  const minA = A('o-clock') ? 0.4 : -2.9;
  line(ctx, 84, 330, 84 + Math.cos(hourA) * 17, 330 + Math.sin(hourA) * 17, '#182b35', 4.4);
  line(ctx, 84, 330, 84 + Math.cos(minA) * 25, 330 + Math.sin(minA) * 25, '#182b35', 3);
  circ(ctx, 84, 330, 4, '#c36e56');
  // star chart pinned to the wall, an extra pin appears
  fillRR(ctx, 268, 292, 76, 58, 3, '#f3e8d2');
  const chart = [[282, 330], [300, 310], [318, 326], [332, 306]];
  ctx.strokeStyle = 'rgba(51,86,94,0.7)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  chart.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of chart) star(ctx, x, y, 5, '#33565e');
  circ(ctx, 276, 300, 4.4, '#c36e56');
  circ(ctx, 336, 300, 4.4, '#548f83');
  if (A('o-chart')) circ(ctx, 306, 338, 6, '#d94f3d');
  // candle on the desk
  fillRR(ctx, 128, 424, 96, 10, 3, '#3a2c20');
  if (!A('o-candle')) {
    fillRR(ctx, 160, 392, 16, 34, 3, '#f6e7c8');
    ell(ctx, 168, 382, 6, 11, '#f7c948');
    ell(ctx, 168, 386, 3, 6, '#e2795b');
    circ(ctx, 168, 384, 26, 'rgba(247,201,72,0.2)');
  }
  fillRR(ctx, 190, 404, 30, 22, 2, '#7d4a8c');
  line(ctx, 190, 412, 220, 412, '#f3e8d2', 2);
  paperGrain(ctx, PLATE_W, PLATE_H, 41, 0.035);
  vignette(ctx, PLATE_W, PLATE_H);
}

// -------------------------------------------------------------- festival
function drawFestival(ctx, alt) {
  const A = (id) => alt.has(id);
  skyGrad(ctx, PLATE_W, PLATE_H, '#141c3d', '#26305e', '#3d3a6e');
  const rnd = mulberry(404);
  for (let i = 0; i < 90; i++) star(ctx, rnd() * PLATE_W, rnd() * 220, 1.4 + rnd() * 2.2, '#fdf3da', 0.3 + rnd() * 0.7);
  // moon
  if (A('f-moon')) {
    circ(ctx, 76, 70, 25, '#f6e7c8');
    circ(ctx, 88, 62, 21, '#1b2450');
  } else {
    circ(ctx, 76, 70, 25, '#f6e7c8');
    circ(ctx, 66, 62, 5, '#e3d0a8');
    circ(ctx, 86, 80, 4, '#e3d0a8');
  }
  circ(ctx, 76, 70, 38, 'rgba(246,231,200,0.14)');
  // rooftops + lit windows
  const town = [[0, 196, 120], [112, 172, 132], [238, 200, 118], [350, 168, 136], [480, 196, 122]];
  for (const [x, y, w] of town) {
    fillRR(ctx, x, y, w, 150, 0, '#232c52');
    poly(ctx, [[x - 6, y + 4], [x + w / 2, y - 34], [x + w + 6, y + 4]], '#171f42');
    for (let rI = 0; rI < 2; rI++) {
      for (let cI = 0; cI < 3; cI++) {
        const lit = (rI + cI) % 2 === 0 ? '#ffd873' : '#3d4a7d';
        windowPane(ctx, x + 16 + cI * (w / 3), y + 26 + rI * 46, 16, 22, lit, '#141c3d');
      }
    }
  }
  // the window that goes dark (middle house, top row)
  windowPane(ctx, 128, 198, 16, 22, A('f-window') ? '#232c52' : '#ffd873', '#141c3d');
  // strings of lanterns
  const string = (y0, sag, seed, special) => {
    curve(ctx, 4, y0, 296, y0 + sag * 2, 588, y0, 'rgba(197,163,106,0.8)', 2.2);
    const cols = ['#e2795b', '#f2a65a', '#d95f76', '#f7c948', '#e85d8a'];
    const r = mulberry(seed);
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      const x = 4 + t * 584;
      const y = y0 + sag * 4 * t * (1 - t);
      let c = cols[Math.floor(r() * cols.length)];
      if (special && i === special.index) {
        if (special.missing && A(special.id)) continue;
        if (A(special.id)) c = special.color;
      }
      line(ctx, x, y, x, y + 12, 'rgba(197,163,106,0.8)', 2);
      lantern(ctx, x, y + 30, 15, c, '#5d3423');
    }
  };
  string(64, 30, 71, { index: 3, id: 'f-lantern-a', color: '#2e8b8b' });
  string(138, 26, 83, { index: 6, id: 'f-lantern-b', missing: true });
  // small string bulbs along the bridge rail; one bulb changes colour
  // arched bridge
  ctx.save();
  ctx.strokeStyle = '#8c4a38';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(296, 470, 250, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();
  ctx.strokeStyle = '#a8573c';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(296, 470, 272, Math.PI * 1.2, Math.PI * 1.8);
  ctx.stroke();
  ctx.restore();
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (1.2 + (i / 10) * 0.6);
    const x = 296 + Math.cos(a) * 272;
    const y = 470 + Math.sin(a) * 272;
    line(ctx, x, y, x, y + 26, '#6b4a30', 4);
    const bulb = i === 5 && A('f-bulb') ? '#2e8b8b' : '#ffd873';
    circ(ctx, x, y - 8, 6, bulb);
    circ(ctx, x, y - 8, 12, 'rgba(255,216,115,0.25)');
  }
  // river
  const river = ctx.createLinearGradient(0, 372, 0, PLATE_H);
  river.addColorStop(0, '#26305e');
  river.addColorStop(1, '#141c3d');
  ctx.fillStyle = river;
  ctx.fillRect(0, 386, PLATE_W, PLATE_H - 386);
  // reflections: wavy light columns, one changes colour
  const refl = mulberry(97);
  for (let i = 0; i < 34; i++) {
    const x = 16 + refl() * 560;
    const y = 396 + refl() * 62;
    const w = 12 + refl() * 26;
    ctx.save();
    ctx.globalAlpha = 0.35 + refl() * 0.4;
    fillRR(ctx, x, y, w, 3.4, 2, ['#f2a65a', '#e2795b', '#ffd873', '#d95f76'][i % 4]);
    ctx.restore();
  }
  ctx.save();
  ctx.globalAlpha = 0.85;
  for (let i = 0; i < 5; i++) {
    fillRR(ctx, 446 + (i % 2) * 10 - 5, 404 + i * 12, 34 - i * 3, 4.4, 2, A('f-reflection') ? '#2e8b8b' : '#e2795b');
  }
  ctx.restore();
  // festival boat with a sail whose colour changes
  const bx = 148, by = 418;
  shadow(ctx, bx, by + 30, 62, 7);
  line(ctx, bx, by - 74, bx, by + 6, '#5d4632', 4);
  poly(ctx, [[bx + 5, by - 70], [bx + 5, by - 6], [bx + 52, by - 6]], A('f-sail') ? '#7d4a8c' : '#f6e7c8');
  poly(ctx, [[bx - 5, by - 58], [bx - 5, by - 6], [bx - 40, by - 6]], '#e2795b');
  poly(ctx, [[bx - 64, by + 4], [bx + 68, by + 4], [bx + 44, by + 30], [bx - 42, by + 30]], '#6b3423');
  line(ctx, bx - 64, by + 4, bx + 68, by + 4, '#c5a36a', 3.4);
  lantern(ctx, bx - 52, by - 16, 11, '#f2a65a', '#5d3423');
  lantern(ctx, bx + 56, by - 16, 11, '#d95f76', '#5d3423');
  // food stall at the right bank; its sign shape changes
  shadow(ctx, 512, 392, 66, 7);
  fillRR(ctx, 462, 300, 100, 88, 4, '#3a2c4a');
  for (let i = 0; i < 6; i++) {
    const sx = 454 + i * 19;
    poly(ctx, [[sx, 306], [sx + 19, 306], [sx + 15, 272], [sx + 4, 272]], i % 2 ? '#fdf3da' : '#c0392b');
  }
  fillRR(ctx, 466, 344, 92, 12, 3, '#8c5a3c');
  for (let i = 0; i < 4; i++) {
    circ(ctx, 482 + i * 22, 334, 9, ['#f2a65a', '#e2795b', '#f7c948', '#d95f76'][i]);
    line(ctx, 482 + i * 22, 343, 482 + i * 22, 352, '#6b4a30', 2.4);
  }
  circ(ctx, 512, 322, 15, '#33565e');
  ctx.strokeStyle = '#c5a36a';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(512, 322, 13, 0, Math.PI * 2); ctx.stroke();
  if (A('f-sign')) {
    poly(ctx, [[512, 310], [524, 330], [500, 330]], '#f7c948');
  } else {
    star(ctx, 512, 322, 9, '#f7c948');
  }
  lantern(ctx, 466, 330, 12, '#e2795b', '#5d3423');
  lantern(ctx, 558, 330, 12, '#f2a65a', '#5d3423');
  // banner flags on the left bank; one pattern changes
  line(ctx, 40, 300, 40, 392, '#6b4a30', 5);
  line(ctx, 40, 306, 128, 306, '#6b4a30', 3);
  for (let i = 0; i < 4; i++) {
    const x = 48 + i * 21;
    const c = ['#d94f3d', '#f2a65a', '#2e8b8b', '#d95f76'][i];
    fillRR(ctx, x, 306, 17, 44, 2, c);
    if (i === 2 && A('f-banner')) {
      circ(ctx, x + 8.5, 320, 4.6, '#fdf3da');
      circ(ctx, x + 8.5, 336, 4.6, '#fdf3da');
    } else {
      line(ctx, x + 3, 318, x + 14, 318, 'rgba(253,243,218,0.85)', 3);
      line(ctx, x + 3, 332, x + 14, 332, 'rgba(253,243,218,0.85)', 3);
    }
  }
  // a koi that only swims in the altered memory
  if (A('f-koi')) {
    ell(ctx, 330, 440, 26, 10, '#e2795b', -0.15);
    poly(ctx, [[304, 440], [286, 428], [288, 452]], '#c95f3d');
    circ(ctx, 348, 437, 2.6, '#182b35');
    ell(ctx, 330, 437, 8, 4.4, '#fdf3da', -0.2);
  }
  paperGrain(ctx, PLATE_W, PLATE_H, 53, 0.035);
  vignette(ctx, PLATE_W, PLATE_H);
}

// ------------------------------------------------------------ the atlas
// x, y, r are the click target on either plate (plate coordinates).
export const SCENES = [
  {
    id: 'harbor', chapter: 'CHAPTER 01', name: 'THE SLEEPING HARBOR',
    place: 'A Mediterranean port at morning', seconds: 120, draw: drawHarbor,
    diffs: [
      { id: 'h-flag', x: 184, y: 161, r: 32, kind: 'COLOR', label: 'the harbour flag' },
      { id: 'h-gull', x: 322, y: 88, r: 28, kind: 'MISSING', label: 'a gull over the bay' },
      { id: 'h-window', x: 289, y: 270, r: 26, kind: 'COLOR', label: 'a lit window' },
      { id: 'h-pot', x: 438, y: 314, r: 32, kind: 'MISSING', label: 'the flower pot on the quay' },
      { id: 'h-sail', x: 174, y: 366, r: 36, kind: 'COLOR', label: 'the nearest sail' },
    ],
  },
  {
    id: 'garden', chapter: 'CHAPTER 02', name: 'THE GLASS GARDEN',
    place: 'A conservatory after rain', seconds: 150, draw: drawGarden,
    diffs: [
      { id: 'g-pane', x: 452, y: 108, r: 32, kind: 'PATTERN', label: 'a diamond pane' },
      { id: 'g-butterfly', x: 424, y: 166, r: 32, kind: 'MISSING', label: 'the butterfly' },
      { id: 'g-leaf', x: 218, y: 238, r: 56, kind: 'ROTATION', label: 'the great palm leaf' },
      { id: 'g-flower', x: 120, y: 330, r: 30, kind: 'COLOR', label: 'the tall pink bloom' },
      { id: 'g-rose', x: 352, y: 318, r: 30, kind: 'COLOR', label: 'the red rose' },
      { id: 'g-can', x: 492, y: 378, r: 36, kind: 'COLOR', label: 'the watering can' },
      { id: 'g-pot', x: 296, y: 420, r: 34, kind: 'EXTRA', label: 'a pot on the path' },
    ],
  },
  {
    id: 'market', chapter: 'CHAPTER 03', name: 'THE SUNDAY MARKET',
    place: 'Stalls under a late sun', seconds: 180, draw: drawMarket,
    diffs: [
      { id: 'm-banner', x: 296, y: 126, r: 32, kind: 'PATTERN', label: 'the middle bunting flag' },
      { id: 'm-sign', x: 296, y: 222, r: 36, kind: 'SHAPE', label: 'the hanging sign' },
      { id: 'm-awning', x: 108, y: 232, r: 54, kind: 'COLOR', label: 'the fruit stall awning' },
      { id: 'm-apples', x: 72, y: 324, r: 38, kind: 'COLOR', label: 'the pile of apples' },
      { id: 'm-bottle', x: 280, y: 324, r: 30, kind: 'MISSING', label: 'a teal bottle' },
      { id: 'm-lantern', x: 420, y: 288, r: 30, kind: 'COLOR', label: 'the left lantern' },
      { id: 'm-basket', x: 296, y: 430, r: 40, kind: 'EXTRA', label: 'a basket in the square' },
      { id: 'm-crate', x: 497, y: 438, r: 32, kind: 'POSITION', label: 'the crate of oranges' },
    ],
  },
  {
    id: 'observatory', chapter: 'CHAPTER 04', name: 'THE CELESTIAL ROOM',
    place: 'An astronomer’s quiet dome', seconds: 180, draw: drawObservatory,
    diffs: [
      { id: 'o-star', x: 452, y: 74, r: 32, kind: 'MISSING', label: 'the brightest star' },
      { id: 'o-constellation', x: 262, y: 140, r: 30, kind: 'EXTRA', label: 'a stranger in the constellation' },
      { id: 'o-moon', x: 528, y: 132, r: 36, kind: 'SHAPE', label: 'the moon' },
      { id: 'o-scope', x: 238, y: 324, r: 58, kind: 'ROTATION', label: 'the telescope’s aim' },
      { id: 'o-chart', x: 306, y: 336, r: 28, kind: 'EXTRA', label: 'a pin in the star chart' },
      { id: 'o-globe', x: 402, y: 344, r: 54, kind: 'COLOR', label: 'the globe’s continents' },
      { id: 'o-clock', x: 84, y: 330, r: 42, kind: 'POSITION', label: 'the wall clock' },
      { id: 'o-book', x: 533, y: 338, r: 28, kind: 'COLOR', label: 'a book on the top shelf' },
      { id: 'o-candle', x: 168, y: 402, r: 32, kind: 'MISSING', label: 'the candle' },
    ],
  },
  {
    id: 'festival', chapter: 'CHAPTER 05', name: 'THE LANTERN FESTIVAL',
    place: 'A river town in celebration', seconds: 210, draw: drawFestival,
    diffs: [
      { id: 'f-moon', x: 76, y: 70, r: 36, kind: 'SHAPE', label: 'the moon over the roofs' },
      { id: 'f-lantern-a', x: 231, y: 124, r: 34, kind: 'COLOR', label: 'a lantern on the high string' },
      { id: 'f-lantern-b', x: 421, y: 196, r: 34, kind: 'MISSING', label: 'a lantern on the low string' },
      { id: 'f-window', x: 136, y: 209, r: 26, kind: 'COLOR', label: 'a lit window' },
      { id: 'f-bulb', x: 296, y: 190, r: 28, kind: 'COLOR', label: 'the bridge’s middle bulb' },
      { id: 'f-banner', x: 98, y: 328, r: 32, kind: 'PATTERN', label: 'a festival banner' },
      { id: 'f-sign', x: 512, y: 322, r: 30, kind: 'SHAPE', label: 'the stall sign' },
      { id: 'f-sail', x: 176, y: 382, r: 38, kind: 'COLOR', label: 'the festival boat’s sail' },
      { id: 'f-reflection', x: 462, y: 428, r: 36, kind: 'COLOR', label: 'a reflection in the river' },
      { id: 'f-koi', x: 330, y: 440, r: 30, kind: 'EXTRA', label: 'a koi in the river' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
