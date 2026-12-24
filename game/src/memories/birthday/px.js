// Small pixel-painting toolkit used by the birthday sprites.
// Sprites are painted once into an offscreen canvas and then blitted.

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => 1 - Math.pow(1 - clamp(k), 3);
export const backOut = k => { k = clamp(k) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };

// Ordered-dither threshold for a pixel, 0..1.
export const bayer = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

// Repeatable random numbers, so art looks the same on every load.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let z = Math.imul(s ^ (s >>> 15), 1 | s);
    z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick a tone from a dark -> light ramp. `soft` is how wide the dithered edge is.
export function tone(ramp, v, x = 0, y = 0, soft = 0.45) {
  const n = ramp.length;
  const i = Math.floor(clamp(v, 0, 0.9999) * n + (bayer(x, y) - 0.5) * soft);
  return ramp[clamp(i, 0, n - 1)];
}

const rgb = hex => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export class Pix {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.cv = canvas(w, h);
    this.ctx = this.cv.getContext('2d', { willReadFrequently: true });
    this.ctx.imageSmoothingEnabled = false;
  }
  px(x, y, c) { this.ctx.fillStyle = c; this.ctx.fillRect(Math.round(x), Math.round(y), 1, 1); }
  rect(x, y, w, h, c) { this.ctx.fillStyle = c; this.ctx.fillRect(x | 0, y | 0, w | 0, h | 0); }

  // Paint every pixel of a box with fn(x, y) -> colour or null.
  each(x0, y0, w, h, fn) {
    x0 = Math.floor(x0); y0 = Math.floor(y0);
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
      const c = fn(x, y);
      if (c) this.px(x, y, c);
    }
  }

  // Shaded ellipsoid, light from the upper left.
  ball(cx, cy, rx, ry, ramp, soft = 0.4, bias = 0) {
    this.each(cx - rx - 1, cy - ry - 1, rx * 2 + 3, ry * 2 + 3, (x, y) => {
      const nx = (x - cx) / rx, ny = (y - cy) / ry, d = nx * nx + ny * ny;
      if (d > 1) return null;
      const l = (-nx * 0.5 - ny * 0.62 + Math.sqrt(1 - d) * 0.6) * 0.55 + 0.42 + bias;
      return tone(ramp, l, x, y, soft);
    });
  }

  ell(cx, cy, rx, ry, c) {
    this.each(cx - rx - 1, cy - ry - 1, rx * 2 + 3, ry * 2 + 3, (x, y) => {
      const nx = (x - cx) / rx, ny = (y - cy) / ry;
      return nx * nx + ny * ny <= 1 ? (typeof c === 'function' ? c(x, y, nx, ny) : c) : null;
    });
  }

  line(x0, y0, x1, y1, c, t = 1) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    this.ctx.fillStyle = c;
    for (let i = 0; i <= n; i++) {
      this.ctx.fillRect(Math.round(lerp(x0, x1, i / n) - (t - 1) / 2), Math.round(lerp(y0, y1, i / n) - (t - 1) / 2), t, t);
    }
  }

  // Quadratic curve.
  curve(x0, y0, cx, cy, x1, y1, c, t = 1) {
    let px = x0, py = y0;
    for (let i = 1; i <= 24; i++) {
      const k = i / 24, m = 1 - k;
      const x = m * m * x0 + 2 * m * k * cx + k * k * x1, y = m * m * y0 + 2 * m * k * cy + k * k * y1;
      this.line(px, py, x, y, c, t);
      px = x; py = y;
    }
  }

  // ASCII sprite: each character looks up a colour in `pal`, '.' or ' ' is empty.
  map(rows, pal, x0 = 0, y0 = 0) {
    rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) this.px(x0 + x, y0 + y, pal[ch]); }));
    return this;
  }

  draw(img, x, y) { this.ctx.drawImage(img.cv || img, Math.round(x), Math.round(y)); return this; }

  // 1px outline outside the shape. Without a colour it uses a dark version of the
  // neighbouring pixel, which keeps soft shapes soft.
  outline(col) {
    const { w, h, ctx } = this, im = ctx.getImageData(0, 0, w, h), s = im.data, out = [];
    const solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && s[(y * w + x) * 4 + 3] > 200;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (s[(y * w + x) * 4 + 3] > 200) continue;
      const n = [[0, 1], [1, 0], [0, -1], [-1, 0]].find(([a, b]) => solid(x + a, y + b));
      if (n) out.push([x, y, ((y + n[1]) * w + x + n[0]) * 4]);
    }
    const f = col && rgb(col);
    for (const [x, y, i] of out) {
      const c = f || [s[i] * 0.36 + 22, s[i + 1] * 0.26 + 14, s[i + 2] * 0.34 + 26];
      ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
      ctx.fillRect(x, y, 1, 1);
    }
    return this;
  }
}

export function sprite(w, h, fn) {
  const p = new Pix(w, h);
  fn(p);
  return p.cv;
}

export const blit = (ctx, img, x, y) => ctx.drawImage(img, Math.round(x), Math.round(y));

// Rotate by a small angle with two integer shears: pixels move but are never blended.
export function tilt(src, deg) {
  const a = (deg * Math.PI) / 180, pad = Math.ceil(Math.abs(Math.sin(a)) * Math.max(src.width, src.height)) + 2;
  const w = src.width + pad * 2, h = src.height + pad * 2;
  const cur = canvas(w, h);
  cur.getContext('2d').drawImage(src, pad, pad);
  const shear = (img, k, vertical) => {
    const out = canvas(w, h), c = out.getContext('2d');
    if (vertical) for (let x = 0; x < w; x++) c.drawImage(img, x, 0, 1, h, x, Math.round((x - w / 2) * k), 1, h);
    else for (let y = 0; y < h; y++) c.drawImage(img, 0, y, w, 1, Math.round((y - h / 2) * k), y, w, 1);
    return out;
  };
  return shear(shear(cur, Math.sin(a), true), -Math.sin(a), false);
}

// Banded, dithered halo. `stops` go from the centre outwards: [[radius 0..1, rgba], ...].
export function halo(r, ry, stops) {
  return sprite(r * 2, ry * 2, p => p.each(0, 0, r * 2, ry * 2, (x, y) => {
    const d = Math.hypot((x + 0.5 - r) / r, (y + 0.5 - ry) / ry) + (bayer(x, y) - 0.5) * 0.07;
    for (const [s, c] of stops) if (d < s) return c;
    return null;
  }));
}

// Dithered vertical gradient. stops: [[0..1, '#hex'], ...]
export function gradient(p, x0, y0, w, h, colors, soft = 1) {
  p.each(x0, y0, w, h, (x, y) => tone(colors, (y - y0) / h, x, y, soft));
}

export function shadow(ctx, cx, y, rx, ry, c) {
  ctx.fillStyle = c;
  for (let j = -ry; j <= ry; j++) {
    const w = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.5)) ** 2));
    ctx.fillRect(Math.round(cx - w), Math.round(y + j), w * 2, 1);
  }
}
