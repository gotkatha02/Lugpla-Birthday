// Painters shared by the gift memories (Valentine's, the Thailand shirts, the Santa keyring).
import { RAMP, PAL } from '../../art/palette.js';
import { sprite, tone, rng, clamp } from '../birthday/px.js';

const R = RAMP;
export const BLACK = ['#0e0c16', '#1b1925', '#2b2937', '#454354', '#6d6a7c'];

const inside = (pts, x, y) => {
  let on = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[j];
    if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) on = !on;
  }
  return on;
};
/** Fills a polygon; `c` is a colour or fn(x, y). */
export function poly(p, pts, c) {
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const x0 = Math.floor(Math.min(...xs)), y0 = Math.floor(Math.min(...ys));
  p.each(x0, y0, Math.ceil(Math.max(...xs)) - x0 + 1, Math.ceil(Math.max(...ys)) - y0 + 1,
    (x, y) => (inside(pts, x + 0.5, y + 0.5) ? (typeof c === 'function' ? c(x, y) : c) : null));
}

/* ---------- shirts ---------- */

// A shirt seen from the front, `w` pixels wide. kind: 'thai' (black polo) or 'red' (football shirt).
export const shirt = (w, kind) => sprite(w + 2, w + 6, (p) => {
  const u = w / 100, big = w > 80, thai = kind === 'thai', ramp = thai ? BLACK : R.red;
  const at = (pts) => pts.map(([x, y]) => [1 + x * u, 4 + y * u]);
  const flip = (pts) => pts.map(([x, y]) => [100 - x, y]);
  const cloth = (bias) => (x, y) => {
    const a = (x - 1) / u, b = (y - 4) / u;
    let l = 0.58 + bias - Math.abs(a - 40) * 0.004 + Math.sin(a * 0.21 + b * 0.05) * 0.07 + Math.sin(a * 0.09 - b * 0.12) * 0.06 - (b > 90 ? 0.08 : 0);
    if (thai) { l -= 0.1; if (big && ((x + y) % 6 === 0 || (x - y + 600) % 12 === 0)) l += 0.13; }
    return tone(ramp, l, x, y, 0.5);
  };
  const sleeve = [[22, 9], [12, 16], [0, 38], [15, 46], [27, 32]];
  poly(p, at(sleeve), cloth(-0.02)); poly(p, at(flip(sleeve)), cloth(-0.16));
  poly(p, at([[37, 3], [20, 10], [25, 34], [24, 98], [76, 98], [75, 34], [80, 10], [63, 3], [50, 9]]), cloth(0));
  // seams where the sleeves join
  p.line(1 + 21 * u, 4 + 11 * u, 1 + 25 * u, 4 + 36 * u, ramp[0]); p.line(1 + 79 * u, 4 + 11 * u, 1 + 75 * u, 4 + 36 * u, ramp[0]);
  // cuffs
  const cuff = [[0, 38], [15, 46], [17, 41], [3, 33]], trim = thai ? BLACK[1] : BLACK[1];
  poly(p, at(cuff), trim); poly(p, at(flip(cuff)), trim);
  if (!thai) {
    const pipe = big ? 2 : 1;
    p.line(1 + 3 * u, 4 + 32 * u, 1 + 17 * u, 4 + 40 * u, R.cream[4], pipe); p.line(1 + 97 * u, 4 + 32 * u, 1 + 83 * u, 4 + 40 * u, R.cream[4], pipe);
    for (const k of big ? [0, 4, 8] : [0, 7]) { // shoulder stripes
      p.line(1 + (34 - k) * u, 4 + (5 + k * 0.4) * u, 1 + (13 - k * 0.8) * u, 4 + (17 + k * 1.2) * u, R.cream[4]);
      p.line(1 + (66 + k) * u, 4 + (5 + k * 0.4) * u, 1 + (87 + k * 0.8) * u, 4 + (17 + k * 1.2) * u, R.cream[3]);
    }
    // side panels with white piping
    for (const f of [(q) => q, flip]) { poly(p, at(f([[24, 60], [24, 98], [32, 98], [28, 78]])), BLACK[1]); }
    p.line(1 + 25 * u, 4 + 60 * u, 1 + 32 * u, 4 + 97 * u, R.cream[4]); p.line(1 + 75 * u, 4 + 60 * u, 1 + 68 * u, 4 + 97 * u, R.cream[4]);
  }
  // inside of the neck, then the collar
  poly(p, at([[38, 2], [50, 0], [62, 2], [58, 12], [50, thai ? 20 : 15], [42, 12]]), thai ? BLACK[0] : R.red[0]);
  const collar = thai ? [[36, 0], [42, 2], [51, 18], [42, 24], [33, 8]] : [[36, 1], [41, 2], [51, 15], [51, 20], [35, 6]];
  poly(p, at(collar), thai ? BLACK[3] : BLACK[1]); poly(p, at(flip(collar)), thai ? BLACK[2] : BLACK[2]);
  if (thai) {
    p.line(1 + 36 * u, 4 + u, 1 + 42 * u, 4 + 23 * u, BLACK[4]);
    if (big) { // woven collar, placket and buttons
      p.line(1 + 50 * u, 4 + 20 * u, 1 + 50 * u, 4 + 38 * u, BLACK[0]); p.line(1 + 55 * u, 4 + 20 * u, 1 + 55 * u, 4 + 38 * u, BLACK[1]);
      for (const b of [25, 34]) { p.rect(1 + 52 * u, 4 + b * u, 2, 2, BLACK[4]); }
    }
  } else if (big) p.line(1 + 38 * u, 4 + 7 * u, 1 + 50 * u, 4 + 18 * u, R.cream[4]);
  crest(p, 1 + 66 * u, 4 + 34 * u, u, thai);
  // maker's mark on the other side of the chest
  const mx = 1 + 36 * u, my = 4 + 33 * u;
  if (big) {
    const c = thai ? BLACK[4] : R.cream[4];
    if (thai) { p.line(mx - 5, my - 4, mx - 1, my, c, 2); p.line(mx - 1, my, mx - 5, my + 4, c, 2); p.line(mx + 5, my - 4, mx + 1, my, c, 2); p.line(mx + 1, my, mx + 5, my + 4, c, 2); }
    else for (let i = 0; i < 3; i++) for (let j = 0; j < 4 + i * 2; j++) p.px(mx - 4 + i * 4 + (j >> 1), my + 4 - j, c);
  } else p.rect(mx, my, 2, 1, thai ? BLACK[4] : R.cream[4]);
  p.outline(PAL.outline);
});

function crest(p, cx, cy, u, thai) {
  if (u < 0.8) {
    p.rect(cx - 2, cy - 2, 4, 4, thai ? BLACK[4] : R.gold[3]); p.rect(cx - 1, cy + 2, 2, 1, thai ? BLACK[4] : R.gold[2]);
    p.rect(cx - 1, cy - 1, 2, 2, thai ? BLACK[1] : R.red[2]);
    return;
  }
  const s = [[-7, -8], [7, -8], [7, 2], [0, 9], [-7, 2]].map(([a, b]) => [cx + a, cy + b]);
  poly(p, s, thai ? BLACK[4] : R.gold[3]);
  poly(p, s.map(([a, b]) => [cx + (a - cx) * 0.78, cy + (b - cy) * 0.78]), thai ? BLACK[1] : R.red[3]);
  if (thai) { // elephant: brow, trunk and tusk
    p.curve(cx - 4, cy - 3, cx, cy - 6, cx + 4, cy - 3, BLACK[4]); p.curve(cx, cy - 3, cx - 3, cy + 3, cx + 2, cy + 4, BLACK[4]); p.px(cx + 2, cy, R.cream[1]); p.px(cx - 3, cy, BLACK[4]);
  } else { p.rect(cx - 5, cy - 6, 10, 2, R.gold[4]); p.rect(cx - 1, cy - 2, 2, 5, R.gold[4]); p.rect(cx - 2, cy, 4, 1, R.gold[4]); p.rect(cx - 4, cy + 3, 8, 1, R.gold[4]); }
}

export const hanger = (w) => sprite(w, Math.round(w * 0.42), (p) => {
  const m = w / 2, y = Math.round(w * 0.2);
  p.curve(m, y, m + 5, 1, m - 2, 1, R.steel[3]);
  p.line(m, y, 2, w * 0.36, R.wood[4], 2); p.line(m, y, w - 3, w * 0.36, R.wood[3], 2);
  p.outline(PAL.outline);
});

/* ---------- flowers ---------- */

export const PURPLE = ['#25154a', '#3a2178', '#5630a0', '#7548c0', '#a07fdc'];
export const BLUSH = ['#a85f70', '#cf8a92', '#eab0b0', '#f8d0cb', '#fff0ea'];

// Rose (spiral of petals) or carnation (ragged rings).
export const bloom = (r, ramp, kind) => sprite(r * 2 + 6, r * 2 + 6, (p) => {
  const c = r + 3, rose = kind === 'rose';
  p.each(0, 0, c * 2, c * 2, (x, y) => {
    const dx = (x + 0.5 - c) / r, dy = (y + 0.5 - c) / r, a = Math.atan2(dy, dx);
    const edge = rose ? 1 + 0.08 * Math.cos(a * 5 + 0.6) : 1 + 0.09 * Math.sin(a * 13) + 0.05 * Math.sin(a * 23 + 1);
    const d = Math.hypot(dx, dy) / edge;
    if (d > 1) return null;
    let v = rose ? d * 3.1 + a / (Math.PI * 2) + 0.2 * Math.sin(a * 3 + d * 4) : d * 3.6 + 0.3 * Math.sin(a * 9 + Math.floor(d * 3.6) * 2) + 0.16 * Math.sin(a * 17);
    v -= Math.floor(v);
    const light = -dx * 0.16 - dy * 0.2;
    return tone(ramp, (rose ? 0.1 + v * 0.56 : 0.34 + v * 0.55) + light + (d < 0.16 ? -0.15 : 0), x, y, 0.35);
  });
  p.outline();
});

// A cloud of tiny papery florets.
export const statice = (rx, ry, ramp, seed) => sprite(rx * 2 + 14, ry * 2 + 14, (p) => {
  const r = rng(seed), cx = rx + 7, cy = ry + 7, list = [];
  for (let i = 0; i < rx * ry * 0.11; i++) { const a = r() * 6.28, d = Math.sqrt(r()); list.push([cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, r()]); }
  list.sort((a, b) => a[1] - b[1]);
  p.ell(cx, cy, rx * 0.95, ry * 0.95, ramp[1]);
  for (const [x, y, k] of list) {
    const lit = 0.1 - ((x - cx) / rx) * 0.14 - ((y - cy) / ry) * 0.2;
    p.ell(x, y + 1, 4.6, 4.2, ramp[0]);
    for (let q = 0; q < 5; q++) { const a = q * 1.257 + k * 6; p.ball(x + Math.cos(a) * 2.4, y + Math.sin(a) * 2.2, 2, 1.8, ramp.slice(1), 0.5, lit); }
    p.px(x, y, R.gold[4]); p.px(x + 1, y, R.gold[3]);
  }
  p.outline();
});

export function fern(p, x0, y0, x1, y1, len = 13) {
  const n = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / n, uy = (y1 - y0) / n;
  for (let i = 0; i < n; i += 3) {
    const k = i / n, l = len * (1 - k * 0.75), x = x0 + ux * i, y = y0 + uy * i;
    for (const s of [-1, 1]) p.line(x, y, x + (ux * 0.7 - uy * s * 0.75) * l, y + (uy * 0.7 + ux * s * 0.75) * l, R.green[s < 0 ? 3 : 2 - (i % 2)]);
  }
  p.line(x0, y0, x1, y1, R.green[1]);
}

export const smallBouquet = () => sprite(44, 48, (p) => {
  for (const [a, b] of [[4, 14], [9, 5], [38, 7], [41, 17], [22, 1]]) fern(p, 22, 26, a, b, 5);
  poly(p, [[3, 17], [22, 24], [41, 17], [27, 42], [32, 47], [12, 47], [17, 42]], (x, y) => tone(R.cream, 0.86 - (x - 8) * 0.012 - (y > 41 ? 0.12 : 0), x, y, 0.4));
  const puff = (x, y, r, ramp, seed) => { const q = rng(seed); for (let i = 0; i < 9; i++) p.ball(x + (q() - 0.5) * r * 2, y + (q() - 0.5) * r * 1.6, 2.4, 2.2, ramp, 0.4); };
  puff(13, 11, 5, PURPLE.slice(1), 3); puff(20, 7, 4, PURPLE.slice(1), 5); puff(31, 11, 5, R.cream, 8); puff(9, 18, 3, R.cream, 4);
  p.draw(bloom(6, R.red.slice(0, 5), 'rose'), 12, 12); p.draw(bloom(5, BLUSH, 'frill'), 24, 14);
  poly(p, [[3, 17], [20, 29], [17, 42]], (x, y) => tone(R.cream, 0.8, x, y, 0.4)); poly(p, [[41, 17], [22, 30], [27, 42]], R.cream[2]);
  p.line(3, 17, 20, 29, R.gold[3]); p.line(41, 17, 23, 30, R.gold[2]);
  p.rect(16, 40, 12, 3, R.gold[2]); p.rect(16, 40, 12, 1, R.gold[4]);
  p.ball(17, 41, 3, 2, R.gold.slice(1)); p.ball(27, 41, 3, 2, R.gold.slice(1)); p.line(22, 42, 18, 47, R.gold[2]); p.line(23, 42, 26, 47, R.gold[3]);
  p.outline(PAL.outline);
});

/* ---------- small shared bits ---------- */

// Heart shape test in a box of -1..1.
export const inHeart = (x, y) => { const a = x * 1.2, b = -y * 1.2 + 0.15, q = a * a + b * b - 1; return q * q * q - a * a * b * b * b < 0; };
export const heartBalloon = (r, ramp) => sprite(r * 2 + 4, r * 2 + 6, (p) => {
  const c = r + 2;
  p.each(1, 1, r * 2 + 2, r * 2 + 2, (x, y) => {
    const a = (x + 0.5 - c) / r, b = (y + 0.5 - c) / r;
    return inHeart(a, b) ? tone(ramp, 0.66 - a * 0.26 - b * 0.34, x, y, 0.4) : null;
  });
  p.rect(c - r * 0.55, c - r * 0.5, 2, 3, '#fffaf0'); p.px(c - r * 0.55 + 2, c - r * 0.5 - 1, '#fffaf0');
  p.rect(c - 1, r * 2 + 1, 2, 2, ramp[1]);
  p.outline();
});

// Fluffy white fur with a ragged edge.
export function fur(p, cx, cy, rx, ry, seed = 1, bias = 0) {
  p.each(cx - rx - 4, cy - ry - 4, rx * 2 + 8, ry * 2 + 8, (x, y) => {
    const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry, th = Math.atan2(b, a), d = Math.hypot(a, b);
    const n = Math.sin(th * 19 + seed) * 0.5 + Math.sin(th * 31 + seed * 2.3) * 0.5;
    if (d > 1 + (n * 3.2 * d) / Math.max(1, Math.hypot(x + 0.5 - cx, y + 0.5 - cy))) return null;
    const hair = Math.sin(x * 1.9 + seed + Math.sin(y * 0.8) * 2) * Math.sin(y * 1.3 + x * 0.4);
    return tone(R.cream, clamp(0.84 + bias - a * 0.13 - b * 0.24 + hair * 0.13, 0.05, 0.99), x, y, 0.5);
  });
}
