// Shaded pixel shapes for the two trip scenes: a shape is filled with a dithered ramp, dark to light.
import { bayer, hex, makeCanvas, outline } from '../../art/draw.js';
import { heart, art, C } from '../christmas/px.js';

/** Closed smooth curve through the points. */
export function smooth(pts, n = 7) {
  const out = [], m = pts.length;
  for (let i = 0; i < m; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => pts[(i + k + m) % m]);
    for (let j = 0; j < n; j++) {
      const t = j / n, f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([f(0), f(1)]);
    }
  }
  return out;
}

const pick = (ramp, v, x, y, dither) => ramp[Math.max(0, Math.min(ramp.length - 1, Math.floor(v * ramp.length + (bayer(x, y) - 0.5) * dither)))];

/** Fills a polygon. light(x, y, u) gives 0..1; u runs 0..1 across the row. */
export function fill(g, pts, ramp, light = () => 0.5, dither = 0.7) {
  const ys = pts.map((p) => p[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const yc = y + 0.5, xs = [];
    pts.forEach(([ax, ay], i) => {
      const [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= yc) !== (by <= yc)) xs.push(ax + ((yc - ay) / (by - ay)) * (bx - ax));
    });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.round(xs[i]), b = Math.round(xs[i + 1]);
      for (let x = a; x < b; x++) { g.fillStyle = pick(ramp, light(x, y, (x - a + 0.5) / (b - a)), x, y, dither); g.fillRect(x, y, 1, 1); }
    }
  }
}
export const blob = (g, pts, ramp, light, dither) => fill(g, smooth(pts), ramp, light, dither);

/** A round limb through points [x, y, radius], lit from the upper left. */
export function limb(g, pts, ramp, lift = 0, dither = 0.5) {
  const best = new Map();
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay, ar] = pts[i], [bx, by, br] = pts[i + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay) * 2) || 1;
    for (let j = 0; j <= n; j++) {
      const k = j / n, cx = ax + (bx - ax) * k, cy = ay + (by - ay) * k, r = ar + (br - ar) * k;
      for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy) / r;
        if (d > 1) continue;
        const key = x * 4096 + y, old = best.get(key);
        if (!old || d < old[2]) best.set(key, [x, y, d, 0.62 - (dx * 0.42 + dy * 0.16) / r + lift]);
      }
    }
  }
  for (const [x, y, , v] of best.values()) { g.fillStyle = pick(ramp, v, x, y, dither); g.fillRect(x, y, 1, 1); }
}

export function figure(w, h, paint, line) {
  const [c, g] = makeCanvas(w, h);
  paint(g); outline(c, g, line);
  return c;
}

/** Floating hearts and drops shared by both scenes. */
export function sparks() {
  let list = [];
  return {
    clear() { list = []; },
    hearts(x, y, n = 6) { for (let i = 0; i < n; i++) list.push({ x: x + (Math.random() - 0.5) * 30, y: y + Math.random() * 8, vx: (Math.random() - 0.5) * 10, vy: -18 - Math.random() * 18, g: 0, life: 1.4 + Math.random(), heart: true }); },
    drops(x, y, n = 14, colors = ['#f5f7f4', '#c4dbec', '#9ed0bd']) { for (let i = 0; i < n; i++) list.push({ x: x + (Math.random() - 0.5) * 12, y, vx: (Math.random() - 0.5) * 46, vy: -26 - Math.random() * 44, g: 110, life: 0.5 + Math.random() * 0.5, c: colors[i % colors.length] }); },
    update(dt) { for (const p of list) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.life -= dt; } list = list.filter((p) => p.life > 0); },
    draw(g) {
      for (const p of list) {
        if (p.heart) { const x = Math.round(p.x + Math.sin(p.life * 4) * 3), y = Math.round(p.y); art(g, heart, x + 1, y + 1, C.r1); art(g, heart, x, y, C.r4); } else { g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), p.life > 0.4 ? 2 : 1, 1); }
      }
    },
  };
}

/** Small glint that marks something to press. */
export function wink(g, x, y, t, i) {
  const k = (t * 0.7 + i * 0.43) % 2.6;
  if (k > 0.5) return;
  const n = k < 0.12 || k > 0.38 ? 1 : 3;
  g.fillStyle = '#fff2c4'; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
}

/** Smallest matching box wins. Boxes are [x, y, w, h]. */
export function hitTest(spots, x, y) {
  return Object.entries(spots).filter(([, [a, b, w, h]]) => x >= a && x < a + w && y >= b && y < b + h)
    .sort((p, q) => p[1][2] * p[1][3] - q[1][2] * q[1][3])[0]?.[0] ?? null;
}

/** Corner brackets round the chosen thing, for keyboard and mouse. */
export function brackets(g, [x, y, w, h], t) {
  const o = Math.floor(t * 3) % 2, x0 = Math.max(1, x - o), y0 = Math.max(1, y - o), x1 = Math.min(478, x + w + o), y1 = Math.min(268, y + h + o);
  for (const [a, b, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
    for (const [d, c] of [[1, '#2e2036'], [0, '#fff2c4']]) { g.fillStyle = c; g.fillRect(sx > 0 ? a + d : a - 5 + d, b + d, 6, 1); g.fillRect(a + d, sy > 0 ? b + d : b - 5 + d, 1, 6); }
  }
}

/** A smaller copy of a picture, brought back to few flat colours so it still reads as pixel art. */
export function shrink(w, h, paint, step = 26) {
  const [c, g] = makeCanvas(w, h);
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; paint(g);
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) d[i + k] = Math.round((128 + (d[i + k] - 128) * 1.14) / step) * step;
  g.putImageData(im, 0, 0);
  return c;
}

/** Multiply layer: a base mood plus pools of light [x, y, radius, colour], in dithered steps. */
export function lightLayer(base, pools) {
  const [c, g] = makeCanvas(480, 270), im = g.createImageData(480, 270), b = hex(base), P = pools.map(([x, y, r, k]) => [x, y, r, hex(k)]), STEP = 12;
  for (let y = 0; y < 270; y++) for (let x = 0; x < 480; x++) {
    const v = [...b], o = (y * 480 + x) * 4;
    for (const [px, py, r, k] of P) { const d = Math.hypot(x - px, (y - py) * 1.25) / r; if (d < 1) { const f = (1 - d) * (1 - d) * (1 + 2 * d) * 1.25; for (let i = 0; i < 3; i++) v[i] += k[i] * f; } }
    for (let i = 0; i < 3; i++) im.data[o + i] = Math.min(255, Math.floor(Math.min(255, v[i]) / STEP + bayer(x, y)) * STEP);
    im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  return c;
}

/** The calendar page that hangs in every place. */
export function calendarPage(g, x, y, day) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(x + a, y + b, w, h); };
  r('#2e2036', 0, 0, 24, 30); r('#fffaf0', 1, 1, 22, 28); r('#d64c48', 1, 1, 22, 7); r('#ef7a62', 1, 1, 22, 1); r('#fffaf0', 10, 3, 1, 2); r('#fffaf0', 12, 3, 1, 2); r('#fffaf0', 10, 4, 3, 1); r('#fffaf0', 11, 5, 1, 1);
  for (let i = 1; i <= 30; i++) { const a = 3 + ((i - 1) % 7) * 3 - (i > 28 ? 0 : 0), b = 10 + Math.floor((i - 1) / 7) * 4; r(i === day ? '#d64c48' : '#9aa0b0', a, b, 2, 2); }
  r('#d6c0b0', 1, 28, 22, 1);
}
