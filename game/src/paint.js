// THE MEMORY ATLAS — shared painting helpers.
// Every scene is drawn from one deterministic description; the right-hand
// panel replays the same drawing with a few named details altered, so the
// two pictures can never drift apart except where a difference is intended.

export function mulberry(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function skyGrad(ctx, w, h, top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function rr(ctx, x, y, w, h, r) {
  const q = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + q, y);
  ctx.arcTo(x + w, y, x + w, y + h, q);
  ctx.arcTo(x + w, y + h, x, y + h, q);
  ctx.arcTo(x, y + h, x, y, q);
  ctx.arcTo(x, y, x + w, y, q);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circ(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ell(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function poly(ctx, pts, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
}

// A soft cast shadow so objects sit on the page instead of floating.
export function shadow(ctx, x, y, rx, ry = 6) {
  ctx.save();
  ctx.globalAlpha = 0.18;
  ell(ctx, x, y, rx, ry, '#1d2b33');
  ctx.restore();
}

// Paper grain: identical seeded speckle on both panels.
export function paperGrain(ctx, w, h, seed, alpha = 0.05) {
  const rnd = mulberry(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#fff8e6';
  for (let i = 0; i < 260; i++) {
    ctx.fillRect(rnd() * w, rnd() * h, 1.6, 1.6);
  }
  ctx.globalAlpha = alpha * 0.8;
  ctx.fillStyle = '#24343c';
  for (let i = 0; i < 180; i++) {
    ctx.fillRect(rnd() * w, rnd() * h, 1.4, 1.4);
  }
  ctx.restore();
}

// Vignette that darkens the plate edges like an old atlas engraving.
export function vignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, 'rgba(20,30,36,0)');
  g.addColorStop(1, 'rgba(20,30,36,0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function cloud(ctx, x, y, s, color, alpha = 0.9) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ell(ctx, x, y, 34 * s, 13 * s, color);
  ell(ctx, x - 24 * s, y + 4 * s, 24 * s, 10 * s, color);
  ell(ctx, x + 26 * s, y + 4 * s, 26 * s, 11 * s, color);
  ell(ctx, x + 2 * s, y - 9 * s, 22 * s, 12 * s, color);
  ctx.restore();
}

export function star(ctx, x, y, r, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(ang) * rad;
    const py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function flower(ctx, x, y, r, petal, center) {
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    ell(ctx, x + Math.cos(ang) * r * 0.72, y + Math.sin(ang) * r * 0.72, r * 0.62, r * 0.4, petal, ang);
  }
  circ(ctx, x, y, r * 0.42, center);
}

export function leaf(ctx, x, y, len, ang, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(24,43,53,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.lineTo(len - 3, 0);
  ctx.stroke();
  ctx.restore();
}

export function lantern(ctx, x, y, r, body, cap = '#7a4a2b') {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r * 2.1);
  g.addColorStop(0, 'rgba(255,214,140,0.55)');
  g.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.1, 0, Math.PI * 2);
  ctx.fill();
  ell(ctx, x, y, r * 0.82, r, body);
  ctx.save();
  ctx.strokeStyle = 'rgba(90,40,20,0.45)';
  ctx.lineWidth = 1.2;
  for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r * 1.5 + 1, r * 0.97, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  fillRR(ctx, x - r * 0.42, y - r - 5, r * 0.84, 7, 2, cap);
  fillRR(ctx, x - r * 0.42, y + r - 2, r * 0.84, 7, 2, cap);
  line(ctx, x, y + r + 5, x, y + r + 16, '#c5a36a', 2);
  circ(ctx, x, y + r + 19, 3, '#c5a36a');
}

export function windowPane(ctx, x, y, w, h, lit, frame = '#5d4632') {
  fillRR(ctx, x - 2, y - 2, w + 4, h + 4, 3, frame);
  fillRR(ctx, x, y, w, h, 2, lit);
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

export function roofTiles(ctx, x, y, w, color) {
  ctx.save();
  ctx.strokeStyle = 'rgba(60,30,18,0.35)';
  ctx.lineWidth = 1.4;
  for (let tx = x + 8; tx < x + w - 4; tx += 14) {
    ctx.beginPath();
    ctx.arc(tx, y, 7, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
  void color;
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, "Times New Roman", serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// ---------------------------------------------------------- v2 detailing
// Richer building blocks for the atlas plates: shaded forms, tiled roofs,
// shutters, named plants, wood and stone texture, water light. All are
// pure functions of their arguments (seeded where random), so both plates
// render identically except where a difference is intended.

// Darken/lighten a #rrggbb colour by a factor (0.7 darker, 1.15 lighter).
export function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return `rgb(${r},${g},${b})`;
}

// Vertical gradient fill for a rectangle (walls, sky panels, water).
export function gradRect(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

// A pitched roof with rows of curved tiles and a shaded right slope.
export function tileRoof(ctx, x, y, w, h, color) {
  const peak = x + w / 2;
  poly(ctx, [[x, y], [peak, y - h], [x + w, y]], color);
  poly(ctx, [[peak, y - h], [x + w, y], [peak, y]], shade(color, 0.82));
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(peak, y - h); ctx.lineTo(x + w, y); ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = 'rgba(70,32,18,0.4)';
  ctx.lineWidth = 1.5;
  for (let row = 0; row < 4; row++) {
    const ry = y - row * (h / 3.4);
    for (let tx = x + 6 + (row % 2) * 7; tx < x + w - 2; tx += 15) {
      ctx.beginPath();
      ctx.arc(tx, ry, 7.5, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }
  ctx.restore();
  line(ctx, x - 3, y + 1, x + w + 3, y + 1, shade(color, 0.62), 4);
  circ(ctx, peak, y - h, 3.4, shade(color, 0.7));
}

// Window with frame, cross bars, a sill, and optional louvred shutters.
export function shutterWindow(ctx, x, y, w, h, lit, shutter, frame = '#5d4632') {
  if (shutter) {
    for (const sx of [x - w * 0.52 - 2, x + w + 2]) {
      fillRR(ctx, sx, y - 2, w * 0.52, h + 4, 2, shutter);
      ctx.strokeStyle = 'rgba(30,40,35,0.45)';
      ctx.lineWidth = 1.3;
      for (let ly = y + 4; ly < y + h - 2; ly += 5) {
        ctx.beginPath(); ctx.moveTo(sx + 2, ly); ctx.lineTo(sx + w * 0.52 - 2, ly); ctx.stroke();
      }
    }
  }
  fillRR(ctx, x - 2.5, y - 2.5, w + 5, h + 5, 3, frame);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, lit);
  g.addColorStop(1, shade(lit.startsWith('#') ? lit : '#ffe9a8', 0.82));
  ctx.fillStyle = g;
  rr(ctx, x, y, w, h, 2);
  ctx.fill();
  // glass sheen
  poly(ctx, [[x + 2, y + h - 3], [x + w * 0.55, y + 2], [x + w * 0.8, y + 2], [x + w * 0.3, y + h - 3]], 'rgba(255,255,255,0.20)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
  fillRR(ctx, x - 4, y + h + 2, w + 8, 4.5, 2, shade(frame, 1.15));
}

// Stone wall band: staggered blocks with mortar lines.
export function stoneWall(ctx, x, y, w, h, base, seed = 7) {
  gradRect(ctx, x, y, w, h, shade(base, 1.08), shade(base, 0.85));
  const rnd = mulberry(seed);
  ctx.strokeStyle = 'rgba(50,42,34,0.4)';
  ctx.lineWidth = 1.6;
  const rows = Math.max(2, Math.round(h / 15));
  for (let rI = 0; rI < rows; rI++) {
    const ry = y + (rI * h) / rows;
    line(ctx, x, ry, x + w, ry, 'rgba(50,42,34,0.4)', 1.6);
    let bx = x + (rI % 2) * 22 + rnd() * 6;
    while (bx < x + w - 8) {
      line(ctx, bx, ry, bx, ry + h / rows, 'rgba(50,42,34,0.4)', 1.6);
      bx += 34 + rnd() * 22;
    }
  }
  line(ctx, x, y + 1, x + w, y + 1, 'rgba(255,248,230,0.5)', 2.4);
}

// Wooden planks with grain streaks (stall counters, bridge, crates).
export function woodPlanks(ctx, x, y, w, h, base, vertical = false, seed = 13) {
  gradRect(ctx, x, y, w, h, shade(base, 1.07), shade(base, 0.86));
  const rnd = mulberry(seed);
  ctx.strokeStyle = 'rgba(70,45,25,0.45)';
  ctx.lineWidth = 1.6;
  if (vertical) {
    for (let px = x + 14; px < x + w - 4; px += 16) line(ctx, px, y + 2, px, y + h - 2, 'rgba(70,45,25,0.45)', 1.6);
  } else {
    for (let py = y + 12; py < y + h - 3; py += 14) line(ctx, x + 2, py, x + w - 2, py, 'rgba(70,45,25,0.45)', 1.6);
  }
  ctx.strokeStyle = 'rgba(90,58,32,0.30)';
  ctx.lineWidth = 1.1;
  for (let i = 0; i < Math.round(w * h / 900); i++) {
    const gx = x + 4 + rnd() * (w - 8);
    const gy = y + 3 + rnd() * (h - 6);
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + 8, gy + (rnd() - 0.5) * 4, gx + 16 + rnd() * 14, gy);
    ctx.stroke();
  }
}

// A big tropical leaf with a midrib and side veins.
export function bigLeaf(ctx, x, y, len, ang, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, -len * 0.3, 0, len * 0.3);
  g.addColorStop(0, shade(color, 1.18));
  g.addColorStop(0.5, color);
  g.addColorStop(1, shade(color, 0.78));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.42, -len * 0.36, len, -len * 0.04);
  ctx.quadraticCurveTo(len * 0.55, len * 0.30, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(24,50,30,0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.05, len - 4, -len * 0.04);
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(24,50,30,0.35)';
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const vx = len * t;
    const vy = -len * 0.05 * Math.sin(t * Math.PI);
    ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx + len * 0.10, vy - len * 0.20 * (1 - t * 0.6)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx + len * 0.10, vy + len * 0.17 * (1 - t * 0.6)); ctx.stroke();
  }
  ctx.restore();
}

// Fern: arching fronds made of paired leaflets.
export function fern(ctx, x, y, s, color, fronds = 7, seed = 5) {
  const rnd = mulberry(seed);
  for (let f = 0; f < fronds; f++) {
    const ang = -Math.PI / 2 + (f / (fronds - 1) - 0.5) * 1.9 + (rnd() - 0.5) * 0.15;
    const len = s * (0.8 + rnd() * 0.45);
    const tipX = x + Math.cos(ang) * len;
    const tipY = y + Math.sin(ang) * len + len * 0.22;
    const midX = x + Math.cos(ang) * len * 0.55;
    const midY = y + Math.sin(ang) * len * 0.62;
    ctx.strokeStyle = shade(color, 0.8);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(midX, midY, tipX, tipY); ctx.stroke();
    for (let i = 2; i <= 9; i++) {
      const t = i / 10;
      const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * midX + t * t * tipX;
      const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * midY + t * t * tipY;
      const ll = s * 0.30 * (1 - t * 0.75);
      leaf(ctx, px, py, ll, ang - 0.85, i % 2 ? color : shade(color, 1.15));
      leaf(ctx, px, py, ll, ang + 0.85, i % 2 ? shade(color, 0.9) : color);
    }
  }
}

// Succulent rosette of plump pointed leaves.
export function succulent(ctx, x, y, r, color, petals = 9) {
  for (let ring = 0; ring < 3; ring++) {
    const n = petals - ring * 2;
    const rr2 = r * (1 - ring * 0.3);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + ring * 0.5;
      ell(ctx, x + Math.cos(ang) * rr2 * 0.62, y + Math.sin(ang) * rr2 * 0.5,
        rr2 * 0.42, rr2 * 0.26, ring === 2 ? shade(color, 1.25) : shade(color, 0.9 + ring * 0.12), ang);
    }
  }
  circ(ctx, x, y, r * 0.2, shade(color, 1.35));
}

// Decorated terracotta pot with rim band and painted motif.
export function decoPot(ctx, x, y, s, motif = '#f3e8d2') {
  shadow(ctx, x, y + 32 * s, 26 * s, 5);
  const g = ctx.createLinearGradient(x - 22 * s, 0, x + 22 * s, 0);
  g.addColorStop(0, '#9c5138');
  g.addColorStop(0.45, '#c46a48');
  g.addColorStop(1, '#8c4630');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 20 * s, y);
  ctx.lineTo(x + 20 * s, y);
  ctx.lineTo(x + 15 * s, y + 31 * s);
  ctx.lineTo(x - 15 * s, y + 31 * s);
  ctx.closePath();
  ctx.fill();
  fillRR(ctx, x - 23 * s, y - 8 * s, 46 * s, 10 * s, 3, '#8c4a38');
  line(ctx, x - 23 * s, y - 3 * s, x + 23 * s, y - 3 * s, motif, 2);
  ctx.save();
  ctx.strokeStyle = motif;
  ctx.lineWidth = 1.8;
  ctx.globalAlpha = 0.85;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 8 * s - 3.4 * s, y + 14 * s);
    ctx.lineTo(x + i * 8 * s, y + 8 * s);
    ctx.lineTo(x + i * 8 * s + 3.4 * s, y + 14 * s);
    ctx.stroke();
  }
  ctx.restore();
}

// Sparkling water: seeded glints and soft reflection streaks.
export function waterLight(ctx, x, y, w, h, seed, tint = 'rgba(255,255,255,') {
  const rnd = mulberry(seed);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 52; i++) {
    const gx = x + rnd() * w;
    const gy = y + rnd() * h;
    const len = 8 + rnd() * 26;
    ctx.strokeStyle = `${tint}${0.16 + rnd() * 0.4})`;
    ctx.lineWidth = 1.6 + rnd() * 1.6;
    ctx.beginPath();
    ctx.moveTo(gx - len / 2, gy);
    ctx.quadraticCurveTo(gx, gy - 2.4, gx + len / 2, gy);
    ctx.stroke();
  }
  ctx.restore();
}

// Soft radial glow (lamps, moon, lantern light pools). The gradient
// fades to the SAME hue at zero alpha — fading to transparent black
// would darken a halo around the light (the v2 market sun).
export function glow(ctx, x, y, r, rgba) {
  const clear = rgba.replace(/[\d.]+\)$/, '0)');
  const g = ctx.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, rgba);
  g.addColorStop(1, clear);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// ------------------------------------------------- v3 art direction
// Perspective, light and atmosphere helpers. The v3 plates are built
// around a light source and a vanishing point per scene, so forms
// shade consistently and space recedes instead of stacking flat.

// Elliptical pool of warm light cast on a surface.
export function lightPool(ctx, x, y, rx, ry, rgba) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  glow(ctx, 0, 0, rx, rgba);
  ctx.restore();
}

// Directional cast shadow: a soft elongated shape leaning away from
// the light (dx, dy give the lean; length scales with height h).
export function castShadow(ctx, x, y, w, h, dx = 0.45, alpha = 0.20) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#14202a';
  ctx.beginPath();
  ctx.ellipse(x + h * dx * 0.5, y + h * 0.16, w / 2 + h * 0.34, Math.max(4, w * 0.13), Math.atan2(h * 0.16, h * dx + 1) * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Atmospheric haze band: distant forms dissolve into the air.
export function haze(ctx, y, h, rgba) {
  const clear = rgba.replace(/[\d.]+\)$/, '0)');
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, clear);
  g.addColorStop(0.5, rgba);
  g.addColorStop(1, clear);
  ctx.fillStyle = g;
  ctx.fillRect(0, y, 592, h);
}

// A building front with a receding side face and roof planes, so the
// town has volume. (x, y) is the front's top-left; depth leans right
// and up toward the vanishing point by (dx, dy).
export function house3d(ctx, x, y, w, h, wall, roof, dx = 26, dy = -16) {
  // side face (shaded)
  poly(ctx, [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + dy + h], [x + w, y + h]], shade(wall, 0.72));
  // front face with a gentle vertical gradient
  gradRect(ctx, x, y, w, h, shade(wall, 1.05), shade(wall, 0.92));
  // roof: front slope + side slope meeting at the ridge
  const peakY = y - h * 0.30;
  poly(ctx, [[x - 6, y + 2], [x + w / 2, peakY], [x + w + 6, y + 2]], roof);
  poly(ctx, [[x + w / 2, peakY], [x + w / 2 + dx, peakY + dy], [x + w + dx + 6, y + dy + 2], [x + w + 6, y + 2]], shade(roof, 0.78));
  poly(ctx, [[x + w / 2, peakY], [x + w + 6, y + 2], [x + w / 2, y + 2]], shade(roof, 0.88));
  // tile rows clipped to the front slope
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 2); ctx.lineTo(x + w / 2, peakY); ctx.lineTo(x + w + 6, y + 2); ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = 'rgba(70,32,18,0.38)';
  ctx.lineWidth = 1.4;
  for (let row = 0; row < 4; row++) {
    const ry = y - row * (h * 0.085);
    for (let tx = x + 4 + (row % 2) * 7; tx < x + w + 4; tx += 15) {
      ctx.beginPath();
      ctx.arc(tx, ry, 7.5, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }
  ctx.restore();
  line(ctx, x - 8, y + 3, x + w + 8, y + 3, shade(roof, 0.6), 4);
  line(ctx, x + w + 6, y + 2, x + w + dx + 6, y + dy + 2, shade(roof, 0.55), 3.4);
  // corner edge light
  line(ctx, x + w, y, x + w, y + h, 'rgba(255,248,230,0.35)', 2);
}

// Seeded speckle texture over a rectangle (stone, soil, plaster).
export function speckle(ctx, x, y, w, h, seed, n, color, alpha = 0.16, size = 2.2) {
  const rnd = mulberry(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.ellipse(x + rnd() * w, y + rnd() * h, size * (0.5 + rnd()), size * 0.55, rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Wavy horizontal water line (reflection ripple).
export function ripple(ctx, x, y, w, color, width = 2.6, amp = 2.2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.quadraticCurveTo(x - w / 6, y - amp, x, y);
  ctx.quadraticCurveTo(x + w / 6, y + amp, x + w / 2, y);
  ctx.stroke();
  ctx.restore();
}

// A billowing sail: curved leading edge, seams following the belly.
export function sail(ctx, x, yTop, yBot, w, color, dir = 1) {
  const g = ctx.createLinearGradient(x, 0, x + w * dir, 0);
  g.addColorStop(0, shade(color, 0.9));
  g.addColorStop(0.55, color);
  g.addColorStop(1, shade(color, 0.82));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, yTop);
  ctx.quadraticCurveTo(x + w * dir * 0.92, (yTop + yBot) / 2 - 6, x + w * dir, yBot);
  ctx.lineTo(x, yBot);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(120,90,60,0.35)';
  ctx.lineWidth = 1.4;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    const yy = yTop + (yBot - yTop) * t;
    ctx.beginPath();
    ctx.moveTo(x, yy);
    ctx.quadraticCurveTo(x + w * dir * 0.6, yy - 7, x + w * dir, yy + 2);
    ctx.stroke();
  }
  ctx.restore();
}
