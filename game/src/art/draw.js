// Small pixel drawing helpers. Everything snaps to whole pixels, nothing is antialiased.
import { PAL } from './palette.js';

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingEnabled = false;
  return [c, g];
}

export function rect(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x | 0, y | 0, w | 0, h | 0); }

// Filled box with an outline and optional light top/left and dark bottom/right edges.
export function box(g, x, y, w, h, fill, light, dark, line = PAL.outline) {
  rect(g, line, x, y, w, h);
  rect(g, fill, x + 1, y + 1, w - 2, h - 2);
  if (dark) { rect(g, dark, x + 1, y + h - 2, w - 2, 1); rect(g, dark, x + w - 2, y + 1, 1, h - 2); }
  if (light) { rect(g, light, x + 1, y + 1, w - 2, 1); rect(g, light, x + 1, y + 1, 1, h - 2); }
}

export function ellipse(g, c, cx, cy, rx, ry) {
  g.fillStyle = c;
  for (let y = Math.ceil(-ry); y <= ry; y++) {
    const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))));
    if (hw > 0) g.fillRect(Math.round(cx - hw), Math.round(cy + y), hw * 2, 1);
  }
}

// Draw rows of characters as pixels; `map` turns a character into a colour.
export function sprite(g, rows, map, x, y, flip = false) {
  for (let j = 0; j < rows.length; j++) {
    const r = rows[j];
    for (let i = 0; i < r.length; i++) {
      const c = map[r[i]];
      if (c) { g.fillStyle = c; g.fillRect(x + (flip ? r.length - 1 - i : i), y + j, 1, 1); }
    }
  }
}

// Put a 1px outline around everything opaque on the canvas.
export function outline(canvas, g, color = PAL.outline) {
  const { width: w, height: h } = canvas;
  const d = g.getImageData(0, 0, w, h).data;
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
  g.fillStyle = color;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) g.fillRect(x, y, 1, 1);
  }
}

// Repeatable pseudo-random numbers, so the room looks the same every time.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let v = Math.imul(s ^ (s >>> 15), 1 | s);
    v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}

const store = new Map();
// Draw once, reuse forever.
export function cached(key, w, h, paint) {
  let c = store.get(key);
  if (!c) { let g; [c, g] = makeCanvas(w, h); paint(g, c); store.set(key, c); }
  return c;
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const bayer = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
export const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
