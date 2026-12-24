// The three café cats: white, grey-and-white shorthair and grey-and-white long hair. s = pixels per unit.
import { sprite, tone } from '../birthday/px.js';

const SNOW = ['#8f8298', '#c0b3bf', '#e2d8da', '#f8f2ec', '#ffffff'], GREY = ['#322d38', '#4a444e', '#625b66', '#7d7680', '#9b949b'], PINK = ['#b5656f', '#e39aa0', '#f6bfc0'];
export const COATS = {
  white: { patch: () => false, eye: ['#4a7a92', '#8cc4d8'], },
  tux: { patch: (part, u, v) => (part === 'head' ? Math.abs(u) > 0.1 + Math.max(0, v + 0.25) * 1.05 : part === 'body' ? Math.abs(u) > 0.5 - v * 0.1 : part !== 'leg'), eye: ['#a8642a', '#f0b04a'] },
  fluff: { patch: (part, u, v) => (part === 'head' ? v < 0.05 + Math.abs(u) * 0.55 && !(Math.abs(u) < 0.1 && v > -0.35) : part === 'body' ? v > 0.05 && u > 0.1 : part !== 'leg'), eye: ['#a8642a', '#f0b04a'], fur: true },
};
const body = (p, C, part, cx, cy, rx, ry, bias = 0) => p.each(cx - rx - 2, cy - ry - 2, rx * 2 + 5, ry * 2 + 5, (x, y) => {
  let u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; const d = u * u + v * v;
  const edge = C.fur ? 1 + (Math.abs(Math.sin(Math.atan2(v, u) * 11)) - 0.6) * 0.16 : 1; if (d > edge) return null;
  const l = (-u * 0.42 - v * 0.55 + Math.sqrt(Math.max(0, 1 - d)) * 0.55) * 0.5 + 0.5 + bias;
  return tone(C.patch(part, u, v) ? GREY : SNOW, l + (C.fur ? Math.sin(x * 1.1 + y * 0.5) * 0.05 : 0), x, y, 0.7);
});
const tri = (p, pts, c) => { const g = p.ctx; const ys = pts.map((q) => q[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) { const xs = []; pts.forEach(([ax, ay], i) => { const [bx, by] = pts[(i + 1) % 3], q = y + 0.5; if ((ay <= q) !== (by <= q)) xs.push(ax + ((q - ay) / (by - ay)) * (bx - ax)); }); xs.sort((a, b) => a - b); if (xs.length > 1) { g.fillStyle = c; g.fillRect(Math.round(xs[0]), y, Math.round(xs[1]) - Math.round(xs[0]), 1); } } };

/** Head seen from the front; mood 0 looks, 1 blinks or purrs. */
function head(p, C, x, y, s, mood) {
  const grey = C.patch('ear', 1, -1), E = grey ? GREY : SNOW;
  for (const k of [-1, 1]) { tri(p, [[x + k * 9.5 * s, y - 1 * s], [x + k * 8.6 * s, y - 13.5 * s], [x + k * 1.5 * s, y - 7 * s]], E[k < 0 ? 3 : 2]); tri(p, [[x + k * 7.9 * s, y - 4 * s], [x + k * 7.6 * s, y - 10.5 * s], [x + k * 4 * s, y - 7 * s]], PINK[k < 0 ? 1 : 0]); }
  body(p, C, 'head', x, y, 10 * s, 8.4 * s, 0.06);
  for (const k of [-1, 1]) {
    const ex = x + k * 4.4 * s, ey = y + 0.2 * s;
    if (mood) p.curve(ex - 2 * s, ey + s * 0.6, ex, ey - 1.4 * s, ex + 2 * s, ey + s * 0.6, '#2e2036', Math.max(1, s * 0.6));
    else if (s < 2) { p.rect(ex - 0.8, ey - 1, 2, 3, '#2e2036'); p.px(ex - 0.8, ey - 1, C.eye[1]); }
    else { p.ell(ex, ey, 2.3 * s, 2.5 * s, '#2e2036'); p.ell(ex, ey, 1.8 * s, 2 * s, (a, b) => (b < ey ? C.eye[0] : C.eye[1])); p.ell(ex, ey, 0.9 * s, 1.7 * s, '#1d1424'); p.rect(ex - 1.1 * s, ey - 1.3 * s, Math.ceil(s * 0.7), Math.ceil(s * 0.7), '#ffffff'); }
    if (s >= 2) for (const d of [-0.6, 0.6]) p.line(x + k * 5 * s, y + (4 + d) * s, x + k * 13 * s, y + (3.6 + d * 3) * s, '#fffaf0');
  }
  p.rect(x - 0.9 * s, y + 2.6 * s, Math.max(2, 1.9 * s), Math.max(1, 1.2 * s), PINK[1]); if (s >= 2) { p.curve(x, y + 3.8 * s, x - 1.2 * s, y + 5.6 * s, x - 2.6 * s, y + 4.6 * s, '#6e4a58', Math.max(1, s / 2)); p.curve(x, y + 3.8 * s, x + 1.2 * s, y + 5.6 * s, x + 2.6 * s, y + 4.6 * s, '#6e4a58', Math.max(1, s / 2)); }
}
const tail = (p, C, pts, s) => { const T = C.patch('tail', 0, 0) ? GREY : SNOW, [a, b, c] = pts; for (let i = 0; i <= 40; i++) { const k = i / 40, m = 1 - k, x = m * m * a[0] + 2 * m * k * b[0] + k * k * c[0], y = m * m * a[1] + 2 * m * k * b[1] + k * k * c[1]; p.ball(x, y, (C.fur ? 3.4 : 2.3) * s, (C.fur ? 3.2 : 2.2) * s, T.slice(1), 0.5); } };

/** Sitting, 34 x 42 units. */
export const sitting = (name, s = 1, mood = 0, sway = 0) => sprite(36 * s, 42 * s, (p) => {
  const C = COATS[name], x = 17 * s;
  tail(p, C, [[24 * s, 37 * s], [36 * s, 38 * s], [(31 + sway) * s, 25 * s]], s);
  body(p, C, 'body', x, 28 * s, 10.5 * s, 11.5 * s); for (const k of [-1, 1]) body(p, C, 'side', x + k * 7 * s, 34 * s, 5 * s, 5.5 * s);
  for (const k of [-1, 1]) { body(p, C, 'leg', x + k * 3.4 * s, 32 * s, 2.8 * s, 7 * s, 0.04); body(p, C, 'leg', x + k * 3.6 * s, 38 * s, 3.4 * s, 2.3 * s, 0.12); }
  if (s >= 2) for (const k of [-1, 1]) for (const d of [-1, 1]) p.rect(x + (k * 3.6 + d) * s, 38 * s, 1, 1.8 * s, SNOW[1]);
  head(p, C, x, 15 * s, s, mood); p.outline();
});
/** Walking to the right with the tail up, 42 x 36 units. step 0..3 */
export const walking = (name, s = 1, step = 0, mood = 0) => sprite(44 * s, 38 * s, (p) => {
  const C = COATS[name], f = [0, 1.6, 0, -1.6][step];
  tail(p, C, [[8 * s, 21 * s], [1 * s, 12 * s], [(7 + f * 0.6) * s, 4 * s]], s);
  for (const [x, k] of [[10, 1], [15, -1], [24, -1], [29, 1]]) body(p, C, 'leg', (x + f * k) * s, 31 * s, 2.3 * s, 5.4 * s, k < 0 ? -0.2 : 0);
  body(p, C, 'side', 18 * s, 24 * s, 12.5 * s, 7 * s); head(p, C, 31 * s, 17 * s, s, mood); p.outline();
});
/** Curled up asleep, 34 x 20 units. */
export const loaf = (name, s = 1, up = 0) => sprite(36 * s, 28 * s, (p) => { const C = COATS[name]; body(p, C, 'side', 20 * s, (18 - up) * s, 13 * s, (8 + up) * s); tail(p, C, [[31 * s, 21 * s], [28 * s, 27 * s], [15 * s, 24 * s]], s); head(p, C, 11 * s, 16 * s, s, 1); p.outline(); });

/** Mint cushion shaped like a paw, 44 x 28 units. */
export const pawCushion = (s = 1) => sprite(46 * s, 30 * s, (p) => {
  const M = ['#6f9f95', '#93bfb2', '#b5d8ca', '#d2ebdf', '#ebf7ef'];
  for (const [x, y] of [[7, 12], [15, 6], [27, 5], [37, 11]]) p.ball(x * s, y * s, 6.5 * s, 5.5 * s, M, 0.8); p.ball(23 * s, 18 * s, 20 * s, 11 * s, M, 0.8, 0.05); p.ball(23 * s, 18 * s, 13 * s, 6 * s, M, 0.9, 0.16); for (const [x, y] of [[8, 11], [16, 6], [27, 5], [36, 10]]) p.ball(x * s, y * s, 3 * s, 2.3 * s, M, 0.7, 0.25); p.outline();
});
/** Beige drawstring bag, 32 x 34 units. */
export const bag = (s = 1) => sprite(34 * s, 36 * s, (p) => {
  const B = ['#8f7a63', '#b9a184', '#d6c2a4', '#eadbc0', '#f8eed9'];
  p.each(3 * s, 11 * s, 28 * s, 23 * s, (x, y) => { const u = (x / s - 17) / 14, v = (y / s - 11) / 23; return Math.abs(u) > 0.72 + v * 0.28 - (v > 0.88 ? (v - 0.88) * 2 : 0) ? null : tone(B, 0.85 - u * 0.25 - v * 0.3 + Math.sin(x / s * 1.2) * 0.08 * (1 - v), x, y, 0.7); });
  p.curve(8 * s, 12 * s, 17 * s, -6 * s, 26 * s, 12 * s, B[1], Math.max(1, s)); p.curve(9 * s, 13 * s, 17 * s, -3 * s, 25 * s, 13 * s, B[3], Math.max(1, s * 0.7)); p.rect(11 * s, 11 * s, 12 * s, 3 * s, B[1]); p.rect(14 * s, 10 * s, 6 * s, 5 * s, B[4]); p.line(6 * s, 28 * s, 28 * s, 28 * s, B[1]); p.line(20 * s, 14 * s, 23 * s, 23 * s, B[0], Math.max(1, s / 2)); p.outline();
});
