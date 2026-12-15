// THE MEMORY ATLAS v5 — difference patches painted from the plate itself.
//
// Each plate is one shared gouache painting. A difference is no longer
// a foreign object drawn on top of it: it is a small patch of the
// painting's own pixels, transformed — a lantern's hue turned, a
// window's light put out, a floating lantern cloned away by the river
// beside it, an awning mirrored, a boat nudged along the water. The
// patch carries a feathered elliptical mask (and, for colour work, a
// soft colour selection), so its edge cannot be seen and the brush
// grain, light and texture are the painting's own. The original plate
// shows the painting untouched; the altered plate shows the painting
// plus the patches of the differences still unfound. Finding one
// fades its patch out and the plate heals back to the original,
// pixel for pixel.
//
// Patches are derived once from the pre-rendered plate canvas (the
// exact pixels both sides draw), so the two plates can only ever
// differ inside a patch, and a fully restored plate is identical to
// the original by construction.

function smoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)];
}

// Soft colour selection: 1 for pixels well inside the chosen hue band
// (and saturation/lightness floors), fading to 0 at its edges, so a
// hue turn touches the lantern and not the sky behind it.
function selection(h, s, l, sel) {
  if (!sel) return 1;
  let a = 1;
  if (sel.h) {
    const [lo, hi] = sel.h;
    const inside = lo <= hi ? (h >= lo && h <= hi) : (h >= lo || h <= hi);
    if (!inside) {
      const dLo = Math.min(Math.abs(h - lo), 360 - Math.abs(h - lo));
      const dHi = Math.min(Math.abs(h - hi), 360 - Math.abs(h - hi));
      a *= Math.max(0, 1 - Math.min(dLo, dHi) / 28);
    }
  }
  if (sel.sMin !== undefined) a *= smoothstep(sel.sMin - 0.12, sel.sMin + 0.1, s);
  if (sel.lMin !== undefined) a *= smoothstep(sel.lMin - 0.1, sel.lMin + 0.08, l);
  if (sel.lMax !== undefined) a *= 1 - smoothstep(sel.lMax - 0.08, sel.lMax + 0.1, l);
  return a;
}

// Bilinear sample of the plate pixels, clamped to its edges.
function sampler(data, w, h) {
  return (x, y, out) => {
    const cx = Math.min(w - 1.001, Math.max(0, x));
    const cy = Math.min(h - 1.001, Math.max(0, y));
    const x0 = Math.floor(cx), y0 = Math.floor(cy);
    const fx = cx - x0, fy = cy - y0;
    for (let c = 0; c < 3; c++) {
      const a = data[(y0 * w + x0) * 4 + c];
      const b = data[(y0 * w + x0 + 1) * 4 + c];
      const d = data[((y0 + 1) * w + x0) * 4 + c];
      const e = data[((y0 + 1) * w + x0 + 1) * 4 + c];
      out[c] = (a * (1 - fx) + b * fx) * (1 - fy) + (d * (1 - fx) + e * fx) * fy;
    }
  };
}

// Build one difference patch: a small canvas holding the transformed
// pixels of the plate region, with the feathered mask as its alpha.
// `plate` is { canvas, data, w, h } — the pre-rendered painting.
export function buildPatch(plate, diff) {
  const p = diff.patch;
  const rx = p.rx || diff.r, ry = p.ry || diff.r;
  const x0 = Math.max(0, Math.round(diff.x - rx));
  const y0 = Math.max(0, Math.round(diff.y - ry));
  const x1 = Math.min(plate.w, Math.round(diff.x + rx));
  const y1 = Math.min(plate.h, Math.round(diff.y + ry));
  const w = x1 - x0, h = y1 - y0;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const sample = sampler(plate.data, plate.w, plate.h);
  const src = [0, 0, 0], orig = [0, 0, 0];
  const feather = p.feather ?? 0.66;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x0 + x, py = y0 + y;
      const nd = Math.hypot((px - diff.x) / rx, (py - diff.y) / ry);
      let alpha = 1 - smoothstep(feather, 1, nd);
      if (alpha <= 0) continue;
      sample(px, py, orig);
      let [r, g, b] = orig;

      if (p.op === 'hue' || p.op === 'sat' || p.op === 'light') {
        const [hh, ss, ll] = rgbToHsl(r, g, b);
        alpha *= selection(hh, ss, ll, p.sel);
        if (alpha <= 0) continue;
        // A hue turn also settles the saturation a little, so a turned
        // colour stays inside the painting's palette instead of
        // glowing against it.
        if (p.op === 'hue') [r, g, b] = hslToRgb(hh + p.deg, ss * (p.satMul ?? 0.78), ll);
        else if (p.op === 'sat') [r, g, b] = hslToRgb(hh, Math.min(1, ss * p.factor), ll);
        else { r *= p.factor; g *= p.factor; b *= p.factor; }
      } else if (p.op === 'remove') {
        // Clone the painting beside the object over the object itself.
        sample(px + p.dx, py + p.dy, src);
        [r, g, b] = src;
      } else if (p.op === 'flip') {
        sample(2 * diff.x - px, py, src);
        [r, g, b] = src;
      } else if (p.op === 'shift') {
        sample(px - p.dx, py - p.dy, src);
        [r, g, b] = src;
      } else if (p.op === 'scale') {
        sample(diff.x + (px - diff.x) / p.k, diff.y + (py - diff.y) / p.k, src);
        [r, g, b] = src;
      }

      const i = (y * w + x) * 4;
      img.data[i] = Math.min(255, r);
      img.data[i + 1] = Math.min(255, g);
      img.data[i + 2] = Math.min(255, b);
      img.data[i + 3] = Math.round(alpha * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { canvas, x: x0, y: y0 };
}

// Pre-render a painting at plate size once; both plates and every
// patch derive from these exact pixels.
export function renderPlate(img, w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);
  return { canvas, data: ctx.getImageData(0, 0, w, h).data, w, h };
}
