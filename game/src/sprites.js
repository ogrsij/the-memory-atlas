// THE MEMORY ATLAS v4 — difference sprites.
// Each plate is a shared painted background (assets/*.jpg, one original
// per plate, drawn identically on both sides) plus a layer of small
// painted objects. A difference is one sprite whose altered state
// differs from its original state — a colour, a pattern, a count, a
// position, or its very presence. Because the background is shared,
// the two plates can only ever differ where a sprite differs.
//
// Sprites are painted to sit inside the gouache plates: soft radial
// shading, a darker rim, one warm highlight, a contact shadow where
// the object rests on something, and the plate-wide paper grain and
// vignette drawn over everything afterwards.

import { circ, ell, poly, line, curve, rr, shade } from './paint.js';

function grad(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.15, x, y, r * 1.25);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  return g;
}

function rim(ctx, draw, color = 'rgba(40,26,18,0.35)', w = 1.6) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineJoin = 'round';
  draw();
  ctx.stroke();
  ctx.restore();
}

function contact(ctx, x, y, rx) {
  ell(ctx, x, y, rx, rx * 0.22, 'rgba(30,22,16,0.28)');
}

const painters = {
  // A paper lantern hanging from above the plate edge or a string.
  lantern(ctx, x, y, s, p) {
    const w = s * (p.wide || 0.82), h = s;
    if (p.string !== false) line(ctx, x, y - h - 46, x, y - h + 4, 'rgba(30,24,20,0.75)', 2);
    if (p.glow !== false) {
      const g = ctx.createRadialGradient(x, y, 2, x, y, s * 2.1);
      g.addColorStop(0, 'rgba(255,214,140,0.34)');
      g.addColorStop(1, 'rgba(255,214,140,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - s * 2.1, y - s * 2.1, s * 4.2, s * 4.2);
    }
    ell(ctx, x, y, w, h, grad(ctx, x, y, s, shade(p.color, 1.28), shade(p.color, 0.78)));
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = 'rgba(90,40,20,0.28)';
    ctx.lineWidth = 1.4;
    for (const f of [-0.62, -0.32, 0, 0.32, 0.62]) {
      ctx.beginPath();
      ctx.ellipse(x, y, Math.max(2, w * Math.abs(f) + 2), h, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ell(ctx, x - w * 0.34, y - h * 0.38, w * 0.3, h * 0.24, 'rgba(255,246,220,0.5)');
    ctx.restore();
    rim(ctx, () => { ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2); });
    ctx.fillStyle = '#6b4a2b';
    ctx.fillRect(x - w * 0.34, y - h - 4, w * 0.68, 6);
    ctx.fillRect(x - w * 0.34, y + h - 2, w * 0.68, 6);
    const tassels = p.tassels ?? 3;
    for (let i = 0; i < tassels; i++) {
      const tx = x + (i - (tassels - 1) / 2) * 7;
      line(ctx, tx, y + h + 4, tx + (i - (tassels - 1) / 2) * 2, y + h + 20, p.tasselColor || '#c0392b', 2.6);
      circ(ctx, tx, y + h + 6, 2.6, '#e8bd6b');
    }
  },

  // A vertical festival banner on a short pole.
  banner(ctx, x, y, s, p) {
    const w = s * 0.78, h = s * 1.7;
    line(ctx, x - w / 2 - 3, y - h / 2 - 8, x - w / 2 - 3, y + h / 2 + 14, '#5d4632', 4);
    line(ctx, x - w / 2 - 6, y - h / 2 - 6, x + w / 2 + 4, y - h / 2 - 6, '#5d4632', 3.4);
    const g = ctx.createLinearGradient(x - w / 2, y, x + w / 2, y);
    g.addColorStop(0, shade(p.color, 0.82));
    g.addColorStop(0.45, shade(p.color, 1.12));
    g.addColorStop(1, shade(p.color, 0.88));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y - h / 2);
    ctx.quadraticCurveTo(x, y - h / 2 + 5, x + w / 2, y - h / 2);
    ctx.lineTo(x + w / 2, y + h / 2 - 10);
    ctx.lineTo(x, y + h / 2 - 22);
    ctx.lineTo(x - w / 2, y + h / 2 - 10);
    ctx.closePath();
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - w / 2, y - h / 2);
      ctx.lineTo(x + w / 2, y - h / 2);
      ctx.lineTo(x + w / 2, y + h / 2 - 10);
      ctx.lineTo(x, y + h / 2 - 22);
      ctx.lineTo(x - w / 2, y + h / 2 - 10);
      ctx.closePath();
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - w / 2, y - h / 2, w, h - 12);
    ctx.clip();
    if (p.pattern === 'dots') {
      for (const dy of [-0.3, -0.05, 0.2]) circ(ctx, x, y + h * dy, 5.2, 'rgba(253,243,218,0.92)');
    } else if (p.pattern === 'diamond') {
      poly(ctx, [[x, y - 16], [x + 11, y], [x, y + 16], [x - 11, y]], 'rgba(253,243,218,0.92)');
    } else {
      for (const dy of [-0.28, -0.02, 0.24]) {
        ctx.fillStyle = 'rgba(253,243,218,0.9)';
        ctx.fillRect(x - w / 2, y + h * dy, w, 5);
      }
    }
    ctx.restore();
  },

  // A hanging wooden sign with a painted symbol (never letters).
  sign(ctx, x, y, s, p) {
    line(ctx, x - s * 0.5, y - s - 16, x - s * 0.5, y - s * 0.72, 'rgba(40,28,18,0.8)', 2.2);
    line(ctx, x + s * 0.5, y - s - 16, x + s * 0.5, y - s * 0.72, 'rgba(40,28,18,0.8)', 2.2);
    const g = ctx.createLinearGradient(x, y - s, x, y + s);
    g.addColorStop(0, shade(p.color || '#7a4a2b', 1.14));
    g.addColorStop(1, shade(p.color || '#7a4a2b', 0.8));
    ctx.fillStyle = g;
    rr(ctx, x - s * 0.82, y - s * 0.78, s * 1.64, s * 1.56, 7);
    ctx.fill();
    rim(ctx, () => rr(ctx, x - s * 0.82, y - s * 0.78, s * 1.64, s * 1.56, 7));
    ctx.strokeStyle = 'rgba(243,232,210,0.55)';
    ctx.lineWidth = 2;
    rr(ctx, x - s * 0.68, y - s * 0.64, s * 1.36, s * 1.28, 5);
    ctx.stroke();
    const ink = p.ink || '#f3e8d2';
    if (p.symbol === 'moon') {
      circ(ctx, x, y, s * 0.42, ink);
      circ(ctx, x + s * 0.2, y - s * 0.14, s * 0.36, shade(p.color || '#7a4a2b', 0.98));
    } else if (p.symbol === 'fish') {
      ell(ctx, x, y, s * 0.46, s * 0.24, ink);
      poly(ctx, [[x - s * 0.4, y], [x - s * 0.72, y - s * 0.26], [x - s * 0.72, y + s * 0.26]], ink);
      circ(ctx, x + s * 0.26, y - s * 0.05, 2.6, shade(p.color || '#7a4a2b', 0.8));
    } else if (p.symbol === 'flower') {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        ell(ctx, x + Math.cos(a) * s * 0.3, y + Math.sin(a) * s * 0.3, s * 0.2, s * 0.13, ink, a);
      }
      circ(ctx, x, y, s * 0.14, '#e8bd6b');
    } else {
      // star
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 ? s * 0.2 : s * 0.48;
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = ink;
      ctx.fill();
    }
  },

  drum(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.05, s * 0.95);
    line(ctx, x - s * 0.55, y + s * 0.5, x - s * 0.8, y + s * 1.1, '#5d4632', 4.4);
    line(ctx, x + s * 0.55, y + s * 0.5, x + s * 0.8, y + s * 1.1, '#5d4632', 4.4);
    circ(ctx, x, y, s, grad(ctx, x, y, s, '#fdf3da', '#e8d9b8'));
    rim(ctx, () => { ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); }, 'rgba(120,50,30,0.55)', 3);
    ctx.strokeStyle = 'rgba(181,69,47,0.78)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, s * 0.78, 0, Math.PI * 2); ctx.stroke();
    if (p.pattern === 'dots') {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        circ(ctx, x + Math.cos(a) * s * 0.55, y + Math.sin(a) * s * 0.55, 3.6, '#b5452f');
      }
      circ(ctx, x, y, s * 0.2, '#b5452f');
    } else {
      for (const r of [0.55, 0.32]) {
        ctx.beginPath(); ctx.arc(x, y, s * r, 0, Math.PI * 2); ctx.stroke();
      }
      circ(ctx, x, y, s * 0.13, '#b5452f');
    }
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      circ(ctx, x + Math.cos(a) * s * 0.92, y + Math.sin(a) * s * 0.92, 2.4, '#7a4a2b');
    }
  },

  boat(ctx, x, y, s, p) {
    ell(ctx, x, y + s * 0.78, s * 1.25, s * 0.2, 'rgba(255,220,170,0.22)');
    line(ctx, x, y - s * 1.25, x, y + s * 0.55, '#5d4632', 3.4);
    // sail with a painted emblem
    ctx.beginPath();
    ctx.moveTo(x + 3, y - s * 1.22);
    ctx.quadraticCurveTo(x + s * 0.95, y - s * 0.35, x + s * 0.78, y + s * 0.42);
    ctx.lineTo(x + 3, y + s * 0.42);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x + s * 0.4, y - s * 0.4, s, '#fdf6e3', '#e6d3ae');
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x + 3, y - s * 1.22);
      ctx.quadraticCurveTo(x + s * 0.95, y - s * 0.35, x + s * 0.78, y + s * 0.42);
      ctx.lineTo(x + 3, y + s * 0.42);
      ctx.closePath();
    });
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + 3, y - s * 1.22);
    ctx.quadraticCurveTo(x + s * 0.95, y - s * 0.35, x + s * 0.78, y + s * 0.42);
    ctx.lineTo(x + 3, y + s * 0.42);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = 'rgba(190,160,110,0.35)';
    ctx.fillRect(x + s * 0.52, y - s * 1.3, s * 0.5, s * 1.8);
    ctx.restore();
    circ(ctx, x + s * 0.36, y - s * 0.28, s * 0.21, p.emblem || '#c0392b');
    // small pennant at the masthead
    poly(ctx, [[x, y - s * 1.25], [x + s * 0.52, y - s * 1.13], [x, y - s * 1.0]], p.pennant || '#2e8b8b');
    // hull
    ctx.beginPath();
    ctx.moveTo(x - s * 1.05, y + s * 0.45);
    ctx.quadraticCurveTo(x, y + s * 1.05, x + s * 1.05, y + s * 0.45);
    ctx.lineTo(x + s * 0.82, y + s * 0.42);
    ctx.lineTo(x - s * 0.82, y + s * 0.42);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x, y + s * 0.6, s, '#8a5a36', '#5d3a20');
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s * 1.05, y + s * 0.45);
      ctx.quadraticCurveTo(x, y + s * 1.05, x + s * 1.05, y + s * 0.45);
      ctx.closePath();
    });
    circ(ctx, x - s * 0.78, y + s * 0.28, 5, '#e8bd6b');
    circ(ctx, x - s * 0.78, y + s * 0.28, 2.6, '#fff3cf');
  },

  koi(ctx, x, y, s, p) {
    ell(ctx, x, y + 6, s * 1.15, s * 0.3, 'rgba(255,220,170,0.16)');
    ell(ctx, x, y, s, s * 0.38, grad(ctx, x, y, s, shade(p.color || '#e2795b', 1.15), shade(p.color || '#e2795b', 0.82)), -0.12);
    poly(ctx, [[x - s * 0.85, y], [x - s * 1.35, y - s * 0.42], [x - s * 1.3, y + s * 0.42]], shade(p.color || '#e2795b', 0.85));
    ell(ctx, x - s * 0.1, y - s * 0.12, s * 0.34, s * 0.16, 'rgba(253,243,218,0.9)', -0.2);
    ell(ctx, x + s * 0.42, y + s * 0.1, s * 0.2, s * 0.12, 'rgba(253,243,218,0.75)', -0.2);
    ctx.strokeStyle = 'rgba(120,50,30,0.35)';
    ctx.lineWidth = 1.8;
    for (const fx of [-0.45, -0.15, 0.15, 0.45]) {
      ctx.beginPath();
      ctx.arc(x + s * fx, y - s * 0.05, s * 0.2, -0.9, 0.9);
      ctx.stroke();
    }
    circ(ctx, x + s * 0.72, y - s * 0.08, 2.8, '#182b35');
    curve(ctx, x + s * 0.85, y + s * 0.14, x + s * 1.05, y + s * 0.3, x + s * 1.25, y + s * 0.22, 'rgba(253,243,218,0.7)', 2);
  },

  cat(ctx, x, y, s, p) {
    const c = p.color || '#2c3440';
    // sitting cat silhouette, tail curled round
    ell(ctx, x, y + s * 0.42, s * 0.52, s * 0.58, c);
    circ(ctx, x, y - s * 0.38, s * 0.4, c);
    poly(ctx, [[x - s * 0.36, y - s * 0.62], [x - s * 0.3, y - s * 1.0], [x - s * 0.05, y - s * 0.72]], c);
    poly(ctx, [[x + s * 0.36, y - s * 0.62], [x + s * 0.3, y - s * 1.0], [x + s * 0.05, y - s * 0.72]], c);
    curve(ctx, x + s * 0.45, y + s * 0.85, x + s * 1.05, y + s * 0.8, x + s * 0.95, y + s * 0.25, c, s * 0.2);
    if (p.eyes !== false) {
      circ(ctx, x - s * 0.15, y - s * 0.4, 2.2, '#e8bd6b');
      circ(ctx, x + s * 0.15, y - s * 0.4, 2.2, '#e8bd6b');
    }
    if (p.collar) {
      ctx.strokeStyle = p.collar;
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(x, y - s * 0.08, s * 0.34, 0.25, Math.PI - 0.25); ctx.stroke();
      circ(ctx, x, y + s * 0.3, 3.2, '#e8bd6b');
    }
  },

  umbrella(ctx, x, y, s, p) {
    contact(ctx, x + 4, y + s * 1.02, s * 0.8);
    line(ctx, x, y - s * 0.2, x + s * 0.3, y + s * 1.05, '#5d4632', 4);
    curve(ctx, x + s * 0.3, y + s * 1.05, x + s * 0.52, y + s * 1.08, x + s * 0.5, y + s * 0.86, '#5d4632', 3.4);
    ctx.beginPath();
    ctx.moveTo(x - s, y + s * 0.18);
    ctx.quadraticCurveTo(x, y - s * 1.05, x + s, y + s * 0.18);
    for (let i = 0; i < 4; i++) {
      const fx = x + s - (i + 0.5) * (s / 2);
      ctx.quadraticCurveTo(fx, y + s * 0.02, x + s - (i + 1) * (s / 2), y + s * 0.18);
    }
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x, y - s * 0.4, s * 1.15, shade(p.color, 1.22), shade(p.color, 0.8));
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s, y + s * 0.18);
      ctx.quadraticCurveTo(x, y - s * 1.05, x + s, y + s * 0.18);
      ctx.closePath();
    });
    ctx.strokeStyle = 'rgba(60,30,20,0.3)';
    ctx.lineWidth = 1.6;
    for (const f of [-0.5, 0, 0.5]) {
      ctx.beginPath();
      ctx.moveTo(x, y - s * 0.72);
      ctx.quadraticCurveTo(x + s * f * 1.15, y - s * 0.3, x + s * f * 1.9, y + s * 0.16);
      ctx.stroke();
    }
    circ(ctx, x, y - s * 0.78, 3.4, '#e8bd6b');
  },

  crate(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.78, s * 1.05);
    const w = s * 1.7, h = s * 1.05;
    const g = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
    g.addColorStop(0, '#b98a58');
    g.addColorStop(1, '#8a6238');
    ctx.fillStyle = g;
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
    rim(ctx, () => ctx.rect(x - w / 2, y - h / 2, w, h));
    ctx.strokeStyle = 'rgba(70,45,22,0.55)';
    ctx.lineWidth = 2.4;
    for (const f of [-0.18, 0.16]) {
      ctx.beginPath(); ctx.moveTo(x - w / 2, y + h * f); ctx.lineTo(x + w / 2, y + h * f); ctx.stroke();
    }
    for (const f of [-0.5, 0.5]) {
      ctx.beginPath(); ctx.moveTo(x + w * f, y - h / 2); ctx.lineTo(x + w * f, y + h / 2); ctx.stroke();
    }
    // contents mounded above the rim
    const cols = p.contents || ['#e8873a', '#f2a65a', '#d96f2e'];
    const spots = [[-0.55, -0.62], [-0.18, -0.78], [0.2, -0.8], [0.56, -0.6], [-0.36, -0.5], [0.02, -0.58], [0.4, -0.46]];
    spots.forEach(([fx, fy], i) => {
      const cx = x + w * fx * 0.72, cy = y + h * fy;
      circ(ctx, cx, cy, s * 0.3, grad(ctx, cx, cy, s * 0.3, shade(cols[i % cols.length], 1.25), shade(cols[i % cols.length], 0.82)));
      circ(ctx, cx - s * 0.09, cy - s * 0.1, s * 0.07, 'rgba(255,246,220,0.65)');
    });
  },

  floatLantern(ctx, x, y, s, p) {
    ell(ctx, x, y + s * 0.55, s * 1.5, s * 0.32, 'rgba(255,205,130,0.2)');
    const g = ctx.createRadialGradient(x, y, 2, x, y, s * 1.9);
    g.addColorStop(0, 'rgba(255,214,140,0.4)');
    g.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - s * 1.9, y - s * 1.9, s * 3.8, s * 3.8);
    poly(ctx, [[x - s, y + s * 0.42], [x - s * 0.62, y - s * 0.3], [x + s * 0.62, y - s * 0.3], [x + s, y + s * 0.42]],
      grad(ctx, x, y, s, shade(p.color || '#e8a13c', 1.2), shade(p.color || '#e8a13c', 0.85)));
    ctx.strokeStyle = 'rgba(120,70,25,0.4)';
    ctx.lineWidth = 1.8;
    for (const f of [-0.55, -0.2, 0.2, 0.55]) {
      ctx.beginPath();
      ctx.moveTo(x + s * f * 0.62, y - s * 0.3);
      ctx.lineTo(x + s * f, y + s * 0.42);
      ctx.stroke();
    }
    ell(ctx, x, y - s * 0.3, s * 0.62, s * 0.18, shade(p.color || '#e8a13c', 1.18));
    circ(ctx, x, y - s * 0.34, s * 0.2, '#fff3cf');
    circ(ctx, x, y - s * 0.38, s * 0.1, '#ffb84d');
  },

  sparkle(ctx, x, y, s, p) {
    const g = ctx.createRadialGradient(x, y, 1, x, y, s * 1.8);
    g.addColorStop(0, 'rgba(255,243,207,0.6)');
    g.addColorStop(1, 'rgba(255,243,207,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - s * 1.8, y - s * 1.8, s * 3.6, s * 3.6);
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x + s * 0.22, y - s * 0.22, x + s, y);
    ctx.quadraticCurveTo(x + s * 0.22, y + s * 0.22, x, y + s);
    ctx.quadraticCurveTo(x - s * 0.22, y + s * 0.22, x - s, y);
    ctx.quadraticCurveTo(x - s * 0.22, y - s * 0.22, x, y - s);
    ctx.fillStyle = p.color || '#fff3cf';
    ctx.fill();
    circ(ctx, x, y, s * 0.3, '#ffffff');
  },

  pennant(ctx, x, y, s, p) {
    line(ctx, x - s, y - s * 0.55, x + s, y - s * 0.4, 'rgba(40,30,22,0.65)', 2);
    poly(ctx, [[x - s * 0.42, y - s * 0.5], [x + s * 0.42, y - s * 0.44], [x, y + s * 0.75]], grad(ctx, x, y, s, shade(p.color, 1.2), shade(p.color, 0.82)));
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s * 0.42, y - s * 0.5);
      ctx.lineTo(x + s * 0.42, y - s * 0.44);
      ctx.lineTo(x, y + s * 0.75);
      ctx.closePath();
    });
    if (p.dot) { circ(ctx, x, y - s * 0.08, s * 0.3, '#fdf3da'); circ(ctx, x, y - s * 0.08, s * 0.16, '#b5452f'); }
  },

  reflection(ctx, x, y, s, p) {
    const cols = p.colors || ['rgba(255,190,90,', 'rgba(240,140,80,'];
    for (let i = 0; i < 7; i++) {
      const w = s * (1.15 - i * 0.1) * (i % 2 ? 0.72 : 1);
      const yy = y - s * 0.75 + i * s * 0.24;
      ctx.fillStyle = `${cols[i % cols.length]}${0.5 - i * 0.045})`;
      rr(ctx, x - w / 2 + (i % 2 ? 5 : -4), yy, w, 4.6, 2.3);
      ctx.fill();
    }
  },

  moonShadow(ctx, x, y, s, p) {
    // A soft indigo disc sliding over the painted moon: full -> crescent.
    const g = ctx.createRadialGradient(x, y, s * 0.4, x, y, s);
    g.addColorStop(0, p.color || 'rgba(38,52,86,0.94)');
    g.addColorStop(0.62, p.color || 'rgba(38,52,86,0.94)');
    g.addColorStop(1, 'rgba(38,52,86,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  },

  gull(ctx, x, y, s, p) {
    curve(ctx, x - s, y, x - s * 0.45, y - s * 0.55, x, y, '#3d5a63', 3);
    curve(ctx, x, y, x + s * 0.45, y - s * 0.55, x + s, y, '#3d5a63', 3);
    ell(ctx, x, y + 2, s * 0.34, s * 0.17, '#f7f3ea');
    circ(ctx, x + s * 0.3, y - 1, s * 0.15, '#f7f3ea');
    poly(ctx, [[x + s * 0.42, y - 1], [x + s * 0.62, y + 1], [x + s * 0.42, y + 3]], '#e8a13c');
  },

  flag(ctx, x, y, s, p) {
    line(ctx, x - s * 0.7, y - s, x - s * 0.7, y + s * 1.15, '#6b4a30', 3.6);
    circ(ctx, x - s * 0.7, y - s - 3, 3.4, '#c5a36a');
    ctx.beginPath();
    ctx.moveTo(x - s * 0.7, y - s);
    ctx.quadraticCurveTo(x + s * 0.25, y - s * 1.14, x + s * 0.95, y - s * 0.82);
    ctx.quadraticCurveTo(x + s * 0.25, y - s * 0.52, x - s * 0.7, y - s * 0.34);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x, y - s * 0.7, s, shade(p.color, 1.2), shade(p.color, 0.84));
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s * 0.7, y - s);
      ctx.quadraticCurveTo(x + s * 0.25, y - s * 1.14, x + s * 0.95, y - s * 0.82);
      ctx.quadraticCurveTo(x + s * 0.25, y - s * 0.52, x - s * 0.7, y - s * 0.34);
      ctx.closePath();
    });
    if (p.stripe) {
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(253,243,218,0.92)';
      ctx.fillRect(x - s * 0.7, y - s * 0.78, s * 1.7, s * 0.2);
      ctx.restore();
    }
  },

  pot(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.95, s * 0.85);
    // foliage mound
    for (const [fx, fy, fr] of [[-0.42, -0.5, 0.5], [0.05, -0.78, 0.58], [0.48, -0.48, 0.48], [-0.1, -0.42, 0.52]]) {
      circ(ctx, x + s * fx, y + s * fy, s * fr, grad(ctx, x + s * fx, y + s * fy, s * fr, shade(p.leaf || '#5d8a52', 1.22), shade(p.leaf || '#5d8a52', 0.8)));
    }
    ctx.strokeStyle = 'rgba(46,74,40,0.45)';
    ctx.lineWidth = 2;
    for (const [fx, fy, a] of [[-0.55, -0.62, -0.7], [-0.2, -0.92, -0.25], [0.22, -0.95, 0.3], [0.58, -0.6, 0.75], [-0.38, -0.34, -1.0], [0.42, -0.3, 1.0]]) {
      ctx.beginPath();
      ctx.moveTo(x + s * fx * 0.55, y + s * (fy + 0.34));
      ctx.quadraticCurveTo(x + s * fx, y + s * fy, x + s * (fx + Math.sin(a) * 0.22), y + s * (fy - 0.16));
      ctx.stroke();
    }
    const blooms = p.blooms ?? 5;
    for (let i = 0; i < blooms; i++) {
      const a = (i / Math.max(1, blooms)) * Math.PI * 1.5 - Math.PI * 0.78;
      const bx = x + Math.cos(a) * s * 0.52, by = y - s * 0.55 + Math.sin(a) * s * 0.34;
      for (let j = 0; j < 5; j++) {
        const pa = (j / 5) * Math.PI * 2;
        ell(ctx, bx + Math.cos(pa) * 4.4, by + Math.sin(pa) * 4.4, 4.6, 3.2, shade(p.flower || '#e58bb1', 1.08), pa);
      }
      circ(ctx, bx, by, 2.8, '#f7c948');
    }
    // terracotta pot
    poly(ctx, [[x - s * 0.62, y - s * 0.12], [x + s * 0.62, y - s * 0.12], [x + s * 0.46, y + s * 0.92], [x - s * 0.46, y + s * 0.92]],
      grad(ctx, x, y + s * 0.4, s, '#c97a52', '#9a5636'));
    ctx.fillStyle = '#b06a44';
    ctx.fillRect(x - s * 0.7, y - s * 0.3, s * 1.4, s * 0.24);
    rim(ctx, () => ctx.rect(x - s * 0.7, y - s * 0.3, s * 1.4, s * 0.24));
    if (p.band) {
      ctx.fillStyle = p.band;
      ctx.fillRect(x - s * 0.56, y + s * 0.34, s * 1.12, s * 0.16);
    }
  },

  barrel(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.02, s * 0.85);
    ctx.beginPath();
    ctx.moveTo(x - s * 0.62, y - s);
    ctx.quadraticCurveTo(x - s * 0.92, y, x - s * 0.62, y + s);
    ctx.lineTo(x + s * 0.62, y + s);
    ctx.quadraticCurveTo(x + s * 0.92, y, x + s * 0.62, y - s);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x, y, s * 1.15, '#a87a4c', '#77522e');
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s * 0.62, y - s);
      ctx.quadraticCurveTo(x - s * 0.92, y, x - s * 0.62, y + s);
      ctx.lineTo(x + s * 0.62, y + s);
      ctx.quadraticCurveTo(x + s * 0.92, y, x + s * 0.62, y - s);
      ctx.closePath();
    });
    ell(ctx, x, y - s, s * 0.62, s * 0.17, '#c49a68');
    ctx.strokeStyle = p.band || '#4a4a52';
    ctx.lineWidth = 4.4;
    for (const f of [-0.62, 0, 0.62]) {
      ctx.beginPath();
      ctx.moveTo(x - s * (0.78 - Math.abs(f) * 0.18), y + s * f);
      ctx.quadraticCurveTo(x, y + s * f + 5, x + s * (0.78 - Math.abs(f) * 0.18), y + s * f);
      ctx.stroke();
    }
  },

  buoy(ctx, x, y, s, p) {
    ell(ctx, x, y + s * 0.72, s * 1.15, s * 0.24, 'rgba(255,255,255,0.3)');
    ctx.beginPath();
    ctx.moveTo(x - s * 0.66, y + s * 0.62);
    ctx.quadraticCurveTo(x - s * 0.6, y - s * 0.3, x - s * 0.3, y - s * 0.72);
    ctx.lineTo(x + s * 0.3, y - s * 0.72);
    ctx.quadraticCurveTo(x + s * 0.6, y - s * 0.3, x + s * 0.66, y + s * 0.62);
    ctx.quadraticCurveTo(x, y + s * 0.82, x - s * 0.66, y + s * 0.62);
    ctx.fillStyle = grad(ctx, x, y, s, shade(p.color, 1.2), shade(p.color, 0.82));
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = 'rgba(253,243,218,0.92)';
    ctx.fillRect(x - s * 0.66, y - s * 0.14, s * 1.32, s * 0.3);
    ell(ctx, x - s * 0.3, y + s * 0.05, s * 0.13, s * 0.5, 'rgba(255,255,255,0.35)');
    ctx.restore();
    circ(ctx, x, y - s * 0.86, s * 0.17, '#e8bd6b');
    line(ctx, x, y - s * 0.72, x, y - s * 0.8, '#6b4a30', 3);
  },

  kite(ctx, x, y, s, p) {
    poly(ctx, [[x, y - s], [x + s * 0.68, y], [x, y + s * 1.15], [x - s * 0.68, y]],
      grad(ctx, x, y, s, shade(p.color, 1.22), shade(p.color, 0.84)));
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.68, y); ctx.lineTo(x, y + s * 1.15); ctx.lineTo(x - s * 0.68, y);
      ctx.closePath();
    });
    line(ctx, x, y - s, x, y + s * 1.15, 'rgba(90,50,30,0.4)', 1.8);
    line(ctx, x - s * 0.68, y, x + s * 0.68, y, 'rgba(90,50,30,0.4)', 1.8);
    curve(ctx, x, y + s * 1.15, x - s * 0.5, y + s * 1.7, x + s * 0.15, y + s * 2.15, 'rgba(60,50,40,0.6)', 1.8);
    for (const [fx, fy] of [[-0.22, 1.42], [0.02, 1.78], [-0.05, 2.08]]) {
      poly(ctx, [[x + s * fx - 6, y + s * fy], [x + s * fx + 6, y + s * fy], [x + s * fx, y + s * fy + 8]], p.bow || '#2e8b8b');
    }
  },

  anchor(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.05, s * 0.9);
    ctx.strokeStyle = p.color || '#3d4a55';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y - s * 0.82, s * 0.24, 0, Math.PI * 2); ctx.stroke();
    line(ctx, x, y - s * 0.58, x, y + s * 0.82, p.color || '#3d4a55', 5.4);
    line(ctx, x - s * 0.55, y - s * 0.34, x + s * 0.55, y - s * 0.34, p.color || '#3d4a55', 4.6);
    ctx.beginPath();
    ctx.arc(x, y + s * 0.1, s * 0.72, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
    poly(ctx, [[x - s * 0.78, y + s * 0.32], [x - s * 0.42, y + s * 0.3], [x - s * 0.66, y + s * 0.66]], p.color || '#3d4a55');
    poly(ctx, [[x + s * 0.78, y + s * 0.32], [x + s * 0.42, y + s * 0.3], [x + s * 0.66, y + s * 0.66]], p.color || '#3d4a55');
    if (p.rope) curve(ctx, x, y - s * 1.05, x + s * 0.7, y - s * 0.8, x + s * 0.55, y - s * 0.2, '#a8895a', 3.4);
  },

  butterfly(ctx, x, y, s, p) {
    const flap = p.flap ?? 1;
    for (const dir of [-1, 1]) {
      ell(ctx, x + dir * s * 0.55, y - s * 0.3, s * 0.58, s * 0.34, grad(ctx, x + dir * s * 0.5, y - s * 0.3, s * 0.62, shade(p.color, 1.28), shade(p.color, 0.82)), dir * -0.62 * flap);
      ell(ctx, x + dir * s * 0.46, y + s * 0.3, s * 0.44, s * 0.27, shade(p.color, 0.9), dir * 0.55 * flap);
      circ(ctx, x + dir * s * 0.68, y - s * 0.44, s * 0.12, 'rgba(253,243,218,0.85)');
      circ(ctx, x + dir * s * 0.4, y - s * 0.18, s * 0.08, 'rgba(253,243,218,0.7)');
      circ(ctx, x + dir * s * 0.52, y + s * 0.34, s * 0.09, 'rgba(40,30,50,0.35)');
    }
    ell(ctx, x, y, s * 0.13, s * 0.52, '#3a2e26');
    curve(ctx, x, y - s * 0.5, x - s * 0.3, y - s * 0.85, x - s * 0.48, y - s * 0.9, '#3a2e26', 1.8);
    curve(ctx, x, y - s * 0.5, x + s * 0.3, y - s * 0.85, x + s * 0.48, y - s * 0.9, '#3a2e26', 1.8);
  },

  tag(ctx, x, y, s, p) {
    line(ctx, x, y + s * 0.3, x, y + s * 1.15, '#7a5c3e', 3.4);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.tilt ?? -0.06);
    ctx.fillStyle = grad(ctx, 0, 0, s, '#fdf6e3', '#e6d3ae');
    rr(ctx, -s * 0.85, -s * 0.55, s * 1.7, s * 1.1, 4);
    ctx.fill();
    rim(ctx, () => rr(ctx, -s * 0.85, -s * 0.55, s * 1.7, s * 1.1, 4));
    if (p.pattern === 'leaf') {
      ell(ctx, 0, 0, s * 0.42, s * 0.2, '#5d8a52', -0.6);
      line(ctx, -s * 0.36, s * 0.2, s * 0.36, -s * 0.2, '#476b3e', 2);
    } else {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        ell(ctx, Math.cos(a) * s * 0.26, Math.sin(a) * s * 0.26, s * 0.17, s * 0.11, p.color || '#e58bb1', a);
      }
      circ(ctx, 0, 0, s * 0.12, '#f7c948');
    }
    ctx.restore();
  },

  mushroom(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.85, s * 0.8);
    poly(ctx, [[x - s * 0.3, y + s * 0.85], [x - s * 0.2, y], [x + s * 0.2, y], [x + s * 0.3, y + s * 0.85]], '#f0e2c8');
    ctx.beginPath();
    ctx.moveTo(x - s, y + s * 0.12);
    ctx.quadraticCurveTo(x, y - s * 1.05, x + s, y + s * 0.12);
    ctx.quadraticCurveTo(x, y + s * 0.34, x - s, y + s * 0.12);
    ctx.fillStyle = grad(ctx, x, y - s * 0.4, s * 1.1, shade(p.color || '#c0392b', 1.22), shade(p.color || '#c0392b', 0.82));
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s, y + s * 0.12);
      ctx.quadraticCurveTo(x, y - s * 1.05, x + s, y + s * 0.12);
      ctx.closePath();
    });
    const spots = p.spots ?? 4;
    const at = [[-0.45, -0.28], [0.1, -0.52], [0.52, -0.2], [-0.08, -0.14], [0.34, -0.44], [-0.62, -0.05]];
    for (let i = 0; i < spots; i++) {
      ell(ctx, x + s * at[i][0], y + s * at[i][1], s * 0.13, s * 0.09, 'rgba(253,243,218,0.92)');
    }
  },

  snail(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.62, s * 1.05);
    ell(ctx, x + s * 0.25, y + s * 0.42, s * 0.85, s * 0.3, '#c9b18c');
    circ(ctx, x - s * 0.28, y - s * 0.05, s * 0.62, grad(ctx, x - s * 0.28, y - s * 0.05, s * 0.62, shade(p.color || '#d98a4b', 1.22), shade(p.color || '#d98a4b', 0.8)));
    ctx.strokeStyle = 'rgba(90,50,25,0.5)';
    ctx.lineWidth = 2.2;
    for (const r of [0.44, 0.27, 0.12]) {
      ctx.beginPath(); ctx.arc(x - s * 0.28, y - s * 0.05, s * r, 0.4, Math.PI * 1.85); ctx.stroke();
    }
    circ(ctx, x + s * 0.92, y + s * 0.18, s * 0.2, '#c9b18c');
    line(ctx, x + s * 0.92, y + s * 0.05, x + s * 0.8, y - s * 0.42, '#a8895a', 2.4);
    line(ctx, x + s * 1.0, y + s * 0.05, x + s * 1.08, y - s * 0.42, '#a8895a', 2.4);
    circ(ctx, x + s * 0.8, y - s * 0.46, 3, '#3a2e26');
    circ(ctx, x + s * 1.08, y - s * 0.46, 3, '#3a2e26');
  },

  frog(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.62, s * 0.95);
    ell(ctx, x, y + s * 0.18, s * 0.78, s * 0.55, grad(ctx, x, y, s, shade(p.color || '#6fa860', 1.22), shade(p.color || '#6fa860', 0.82)));
    ell(ctx, x, y + s * 0.38, s * 0.48, s * 0.32, 'rgba(240,246,220,0.85)');
    for (const dir of [-1, 1]) {
      circ(ctx, x + dir * s * 0.42, y - s * 0.38, s * 0.24, shade(p.color || '#6fa860', 1.05));
      circ(ctx, x + dir * s * 0.42, y - s * 0.4, s * 0.15, '#fdf6e3');
      circ(ctx, x + dir * s * 0.42, y - s * 0.4, s * 0.08, '#22301f');
      ell(ctx, x + dir * s * 0.78, y + s * 0.52, s * 0.3, s * 0.16, shade(p.color || '#6fa860', 0.9), dir * 0.4);
    }
    curve(ctx, x - s * 0.3, y + s * 0.08, x, y + s * 0.26, x + s * 0.3, y + s * 0.08, 'rgba(34,48,31,0.6)', 2.2);
    if (p.crown) {
      poly(ctx, [[x - s * 0.3, y - s * 0.62], [x - s * 0.3, y - s * 0.95], [x - s * 0.12, y - s * 0.72], [x, y - s * 1.02], [x + s * 0.12, y - s * 0.72], [x + s * 0.3, y - s * 0.95], [x + s * 0.3, y - s * 0.62]], '#e8bd6b');
    }
  },

  bottle(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.02, s * 0.55);
    ctx.beginPath();
    ctx.moveTo(x - s * 0.42, y + s);
    ctx.lineTo(x - s * 0.42, y - s * 0.1);
    ctx.quadraticCurveTo(x - s * 0.42, y - s * 0.55, x - s * 0.16, y - s * 0.72);
    ctx.lineTo(x - s * 0.16, y - s * 1.05);
    ctx.lineTo(x + s * 0.16, y - s * 1.05);
    ctx.lineTo(x + s * 0.16, y - s * 0.72);
    ctx.quadraticCurveTo(x + s * 0.42, y - s * 0.55, x + s * 0.42, y - s * 0.1);
    ctx.lineTo(x + s * 0.42, y + s);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x, y, s * 1.1, shade(p.color, 1.3), shade(p.color, 0.78));
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s * 0.42, y + s);
      ctx.lineTo(x - s * 0.42, y - s * 0.1);
      ctx.quadraticCurveTo(x - s * 0.42, y - s * 0.55, x - s * 0.16, y - s * 0.72);
      ctx.lineTo(x - s * 0.16, y - s * 1.05);
      ctx.lineTo(x + s * 0.16, y - s * 1.05);
      ctx.lineTo(x + s * 0.16, y - s * 0.72);
      ctx.quadraticCurveTo(x + s * 0.42, y - s * 0.55, x + s * 0.42, y - s * 0.1);
      ctx.lineTo(x + s * 0.42, y + s);
      ctx.closePath();
    });
    ctx.fillStyle = 'rgba(253,243,218,0.92)';
    ctx.fillRect(x - s * 0.42, y + s * 0.08, s * 0.84, s * 0.52);
    circ(ctx, x, y + s * 0.34, s * 0.17, p.label || '#c0392b');
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(x - s * 0.18, y - s * 1.22, s * 0.36, s * 0.2);
    ell(ctx, x - s * 0.2, y + s * 0.1, s * 0.09, s * 0.5, 'rgba(255,255,255,0.35)');
  },

  basket(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.92, s * 0.95);
    ctx.beginPath();
    ctx.arc(x, y - s * 0.1, s * 0.78, Math.PI, 0);
    ctx.strokeStyle = '#8a6238';
    ctx.lineWidth = 4;
    ctx.stroke();
    const cols = p.contents || ['#e58bb1', '#f2a65a', '#d95f76'];
    for (let i = 0; i < 6; i++) {
      const fx = x - s * 0.55 + i * s * 0.22;
      const fy = y - s * 0.28 - (i % 2) * s * 0.16;
      for (let j = 0; j < 5; j++) {
        const a = (j / 5) * Math.PI * 2;
        ell(ctx, fx + Math.cos(a) * 4.6, fy + Math.sin(a) * 4.6, 5, 3.4, shade(cols[i % cols.length], 1.1), a);
      }
      circ(ctx, fx, fy, 3, '#f7c948');
    }
    poly(ctx, [[x - s * 0.85, y - s * 0.12], [x + s * 0.85, y - s * 0.12], [x + s * 0.62, y + s * 0.88], [x - s * 0.62, y + s * 0.88]],
      grad(ctx, x, y + s * 0.4, s, '#c49a68', '#96703f'));
    ctx.strokeStyle = 'rgba(90,60,30,0.5)';
    ctx.lineWidth = 2.2;
    for (const f of [0.12, 0.42, 0.7]) {
      ctx.beginPath();
      ctx.moveTo(x - s * (0.85 - f * 0.26), y + s * f);
      ctx.lineTo(x + s * (0.85 - f * 0.26), y + s * f);
      ctx.stroke();
    }
    for (const f of [-0.45, -0.15, 0.15, 0.45]) {
      ctx.beginPath();
      ctx.moveTo(x + s * f * 1.6, y - s * 0.12);
      ctx.lineTo(x + s * f * 1.25, y + s * 0.88);
      ctx.stroke();
    }
  },

  jar(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.95, s * 0.7);
    ctx.beginPath();
    ctx.moveTo(x - s * 0.55, y + s * 0.9);
    ctx.quadraticCurveTo(x - s * 0.72, y, x - s * 0.42, y - s * 0.55);
    ctx.lineTo(x + s * 0.42, y - s * 0.55);
    ctx.quadraticCurveTo(x + s * 0.72, y, x + s * 0.55, y + s * 0.9);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x, y, s * 1.05, shade(p.color || '#e8a13c', 1.28), shade(p.color || '#e8a13c', 0.8));
    ctx.fill();
    rim(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x - s * 0.55, y + s * 0.9);
      ctx.quadraticCurveTo(x - s * 0.72, y, x - s * 0.42, y - s * 0.55);
      ctx.lineTo(x + s * 0.42, y - s * 0.55);
      ctx.quadraticCurveTo(x + s * 0.72, y, x + s * 0.55, y + s * 0.9);
      ctx.closePath();
    });
    ctx.fillStyle = p.lid || '#b5452f';
    rr(ctx, x - s * 0.5, y - s * 0.85, s, s * 0.34, 5);
    ctx.fill();
    rim(ctx, () => rr(ctx, x - s * 0.5, y - s * 0.85, s, s * 0.34, 5));
    ell(ctx, x - s * 0.3, y + s * 0.05, s * 0.11, s * 0.42, 'rgba(255,255,255,0.4)');
    if (p.bee) {
      ell(ctx, x + s * 0.12, y + s * 0.28, s * 0.2, s * 0.15, '#3a2e26');
      ell(ctx, x + s * 0.05, y + s * 0.08, s * 0.16, s * 0.09, 'rgba(255,255,255,0.75)', -0.5);
    }
  },

  pinwheel(ctx, x, y, s, p) {
    line(ctx, x, y, x + s * 0.18, y + s * 1.6, '#8a6238', 3.4);
    const cols = p.colors || ['#d94f3d', '#f2a65a', '#2e8b8b', '#e58bb1'];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + (p.angle || 0.4);
      const tx = x + Math.cos(a) * s, ty = y + Math.sin(a) * s;
      const mx = x + Math.cos(a + 0.9) * s * 0.42, my = y + Math.sin(a + 0.9) * s * 0.42;
      poly(ctx, [[x, y], [tx, ty], [mx, my]], grad(ctx, tx, ty, s, shade(cols[i], 1.22), shade(cols[i], 0.85)));
    }
    circ(ctx, x, y, 4.4, '#e8bd6b');
  },

  balloon(ctx, x, y, s, p) {
    curve(ctx, x, y + s * 1.05, x - s * 0.4, y + s * 1.6, x + s * 0.1, y + s * 2.1, 'rgba(60,50,40,0.55)', 1.8);
    ell(ctx, x, y, s * 0.82, s, grad(ctx, x, y, s * 1.05, shade(p.color, 1.3), shade(p.color, 0.8)));
    rim(ctx, () => { ctx.beginPath(); ctx.ellipse(x, y, s * 0.82, s, 0, 0, Math.PI * 2); });
    ell(ctx, x - s * 0.32, y - s * 0.42, s * 0.2, s * 0.34, 'rgba(255,255,255,0.5)', 0.4);
    poly(ctx, [[x - 5, y + s * 0.98], [x + 5, y + s * 0.98], [x, y + s * 1.16]], shade(p.color, 0.85));
    if (p.stripe) {
      ctx.save();
      ctx.beginPath(); ctx.ellipse(x, y, s * 0.82, s, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = 'rgba(253,243,218,0.9)';
      ctx.fillRect(x - s, y - s * 0.16, s * 2, s * 0.3);
      ctx.restore();
    }
  },

  hat(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.42, s * 1.05);
    ell(ctx, x, y + s * 0.28, s * 1.05, s * 0.3, grad(ctx, x, y, s, '#e8cf96', '#c9a86a'));
    ctx.beginPath();
    ctx.moveTo(x - s * 0.58, y + s * 0.3);
    ctx.quadraticCurveTo(x - s * 0.5, y - s * 0.72, x, y - s * 0.78);
    ctx.quadraticCurveTo(x + s * 0.5, y - s * 0.72, x + s * 0.58, y + s * 0.3);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, x, y - s * 0.3, s, '#f0daa8', '#d4b478');
    ctx.fill();
    ctx.fillStyle = p.band || '#b5452f';
    ctx.fillRect(x - s * 0.57, y + s * 0.02, s * 1.14, s * 0.26);
    if (p.flower) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ell(ctx, x + s * 0.42 + Math.cos(a) * 4.4, y + s * 0.12 + Math.sin(a) * 4.4, 4.8, 3.2, '#e58bb1', a);
      }
      circ(ctx, x + s * 0.42, y + s * 0.12, 2.8, '#f7c948');
    }
  },

  book(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.02, s * 0.62);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.tilt ?? 0.05);
    ctx.fillStyle = grad(ctx, 0, 0, s * 1.1, shade(p.color, 1.18), shade(p.color, 0.8));
    rr(ctx, -s * 0.52, -s, s * 1.04, s * 2, 4);
    ctx.fill();
    rim(ctx, () => rr(ctx, -s * 0.52, -s, s * 1.04, s * 2, 4));
    ctx.fillStyle = 'rgba(232,189,107,0.9)';
    const bands = p.bands ?? 3;
    for (let i = 0; i < bands; i++) {
      ctx.fillRect(-s * 0.52, -s * 0.72 + i * s * 0.62, s * 1.04, 3.6);
    }
    if (p.emblem) {
      circ(ctx, 0, s * 0.42, s * 0.2, 'rgba(232,189,107,0.95)');
      circ(ctx, s * 0.09, s * 0.36, s * 0.16, shade(p.color, 1.02));
    }
    ctx.restore();
  },

  candle(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.05, s * 0.7);
    ell(ctx, x, y + s * 0.98, s * 0.66, s * 0.16, '#a87f3d');
    ctx.fillStyle = grad(ctx, x, y + s * 0.4, s, '#fdf6e3', '#e0cda4');
    rr(ctx, x - s * 0.3, y - s * 0.25, s * 0.6, s * 1.25, 4);
    ctx.fill();
    rim(ctx, () => rr(ctx, x - s * 0.3, y - s * 0.25, s * 0.6, s * 1.25, 4));
    ell(ctx, x - s * 0.18, y - s * 0.18, s * 0.14, s * 0.22, '#fdf6e3');
    if (p.lit !== false) {
      const g = ctx.createRadialGradient(x, y - s * 0.62, 1, x, y - s * 0.62, s * 1.5);
      g.addColorStop(0, 'rgba(255,205,110,0.65)');
      g.addColorStop(1, 'rgba(255,205,110,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - s * 1.5, y - s * 2.1, s * 3, s * 3);
      ctx.beginPath();
      ctx.moveTo(x, y - s * 1.18);
      ctx.quadraticCurveTo(x + s * 0.36, y - s * 0.62, x, y - s * 0.32);
      ctx.quadraticCurveTo(x - s * 0.36, y - s * 0.62, x, y - s * 1.18);
      ctx.fillStyle = '#ffb84d';
      ctx.fill();
      ell(ctx, x, y - s * 0.56, s * 0.16, s * 0.28, '#fff3cf');
    } else {
      curve(ctx, x, y - s * 0.34, x + s * 0.2, y - s * 0.66, x + s * 0.05, y - s * 0.95, 'rgba(200,205,215,0.65)', 2.2);
    }
  },

  scroll(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.55, s * 1.1);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.tilt ?? -0.08);
    ctx.fillStyle = grad(ctx, 0, 0, s * 1.1, '#f6ead0', '#ddc69c');
    rr(ctx, -s * 1.05, -s * 0.42, s * 2.1, s * 0.84, s * 0.4);
    ctx.fill();
    rim(ctx, () => rr(ctx, -s * 1.05, -s * 0.42, s * 2.1, s * 0.84, s * 0.4));
    ell(ctx, -s * 1.05, 0, s * 0.2, s * 0.42, '#e8d9b8');
    ell(ctx, -s * 1.05, 0, s * 0.1, s * 0.24, '#c9ae7e');
    ell(ctx, s * 1.05, 0, s * 0.2, s * 0.42, '#e8d9b8');
    ctx.fillStyle = p.ribbon || '#b5452f';
    ctx.fillRect(-s * 0.14, -s * 0.46, s * 0.28, s * 0.92);
    circ(ctx, 0, 0, s * 0.17, shade(p.ribbon || '#b5452f', 0.85));
    ctx.restore();
  },

  planet(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.18, s * 0.75);
    line(ctx, x, y + s * 0.55, x, y + s * 1.05, '#a87f3d', 4);
    ell(ctx, x, y + s * 1.1, s * 0.62, s * 0.14, '#a87f3d');
    circ(ctx, x, y, s * 0.72, grad(ctx, x, y, s * 0.72, shade(p.color, 1.3), shade(p.color, 0.78)));
    rim(ctx, () => { ctx.beginPath(); ctx.arc(x, y, s * 0.72, 0, Math.PI * 2); });
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, s * 0.72, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = 'rgba(255,246,220,0.4)';
    ctx.lineWidth = 3;
    for (const f of [-0.38, -0.05, 0.3]) {
      ctx.beginPath();
      ctx.moveTo(x - s * 0.72, y + s * f);
      ctx.quadraticCurveTo(x, y + s * f + 7, x + s * 0.72, y + s * f);
      ctx.stroke();
    }
    ctx.restore();
    if (p.ring) {
      ctx.strokeStyle = 'rgba(232,189,107,0.9)';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.ellipse(x, y + s * 0.1, s * 1.12, s * 0.3, -0.32, 0, Math.PI * 2);
      ctx.stroke();
    }
  },

  hourglass(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 1.08, s * 0.72);
    ctx.fillStyle = '#7a4a2b';
    rr(ctx, x - s * 0.62, y - s * 1.08, s * 1.24, s * 0.2, 4); ctx.fill();
    rr(ctx, x - s * 0.62, y + s * 0.88, s * 1.24, s * 0.2, 4); ctx.fill();
    for (const dir of [-1, 1]) line(ctx, x + dir * s * 0.52, y - s * 0.9, x + dir * s * 0.52, y + s * 0.9, '#a87f3d', 3.6);
    poly(ctx, [[x - s * 0.46, y - s * 0.88], [x + s * 0.46, y - s * 0.88], [x, y]], 'rgba(220,232,238,0.4)');
    poly(ctx, [[x - s * 0.46, y + s * 0.88], [x + s * 0.46, y + s * 0.88], [x, y]], 'rgba(220,232,238,0.4)');
    const top = p.top ?? 0.55;
    poly(ctx, [[x - s * 0.46 * top, y - s * 0.88 * top], [x + s * 0.46 * top, y - s * 0.88 * top], [x, y]], '#e8bd6b');
    poly(ctx, [[x - s * 0.4, y + s * 0.88], [x + s * 0.4, y + s * 0.88], [x, y + s * (0.88 - (1 - top) * 0.55)]], '#e8bd6b');
    line(ctx, x, y, x, y + s * 0.5, 'rgba(232,189,107,0.85)', 2);
  },

  key(ctx, x, y, s, p) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.tilt ?? 0.7);
    ctx.strokeStyle = '#c9a24d';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(-s * 0.55, 0, s * 0.42, 0, Math.PI * 2); ctx.stroke();
    line(ctx, -s * 0.18, 0, s * 0.95, 0, '#c9a24d', 5.4);
    line(ctx, s * 0.62, 0, s * 0.62, s * 0.42, '#c9a24d', 5);
    line(ctx, s * 0.95, 0, s * 0.95, s * 0.55, '#c9a24d', 5);
    circ(ctx, -s * 0.55, 0, s * 0.14, p.gem || '#b5452f');
    ctx.restore();
  },

  constellation(ctx, x, y, s, p) {
    const pts = p.points || [[-0.9, 0.5], [-0.35, -0.25], [0.25, 0.05], [0.85, -0.6]];
    ctx.strokeStyle = 'rgba(220,232,255,0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    pts.forEach(([fx, fy], i) => {
      const px = x + s * fx, py = y + s * fy;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    });
    ctx.stroke();
    pts.forEach(([fx, fy], i) => {
      painters.sparkle(ctx, x + s * fx, y + s * fy, i === (p.bright ?? 1) ? s * 0.34 : s * 0.2, {});
    });
    if (p.extra) painters.sparkle(ctx, x + s * 0.55, y + s * 0.62, s * 0.44, { color: '#ffd9a0' });
  },

  wateringCan(ctx, x, y, s, p) {
    contact(ctx, x, y + s * 0.95, s * 0.95);
    ctx.beginPath();
    ctx.arc(x - s * 0.1, y - s * 0.42, s * 0.52, Math.PI, 0);
    ctx.strokeStyle = shade(p.color || '#7d9b8a', 0.85);
    ctx.lineWidth = 4.4;
    ctx.stroke();
    ctx.fillStyle = grad(ctx, x, y + s * 0.3, s, shade(p.color || '#7d9b8a', 1.22), shade(p.color || '#7d9b8a', 0.8));
    rr(ctx, x - s * 0.62, y - s * 0.42, s * 1.24, s * 1.34, 7);
    ctx.fill();
    rim(ctx, () => rr(ctx, x - s * 0.62, y - s * 0.42, s * 1.24, s * 1.34, 7));
    line(ctx, x + s * 0.55, y + s * 0.55, x + s * 1.18, y - s * 0.28, shade(p.color || '#7d9b8a', 0.9), 7);
    ell(ctx, x + s * 1.24, y - s * 0.34, s * 0.2, s * 0.13, shade(p.color || '#7d9b8a', 0.78), -0.7);
    ell(ctx, x - s * 0.34, y + s * 0.2, s * 0.11, s * 0.42, 'rgba(255,255,255,0.35)');
    if (p.flower) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ell(ctx, x + Math.cos(a) * 5, y + s * 0.28 + Math.sin(a) * 5, 5.4, 3.6, '#e58bb1', a);
      }
      circ(ctx, x, y + s * 0.28, 3.2, '#f7c948');
    }
  },
};

// Draw one difference sprite in its original or altered state.
// sp.orig === null  -> absent from the original plate (EXTRA)
// sp.alt  === null  -> absent from the altered plate (MISSING)
// otherwise sp.alt / sp.orig override the base parameters.
export function drawSprite(ctx, sp, altered) {
  const over = altered ? sp.alt : sp.orig;
  if (over === null) return;
  const p = { ...sp, ...(over || {}) };
  const painter = painters[sp.type];
  if (!painter) return;
  ctx.save();
  if (p.flip) {
    ctx.translate(sp.x * 2, 0);
    ctx.scale(-1, 1);
  }
  painter(ctx, sp.x + (p.dx || 0), sp.y + (p.dy || 0), sp.s || 24, p);
  ctx.restore();
}

export const SPRITE_TYPES = Object.keys(painters);
