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
