// Large sitting cat for the catching scene, shaded from the same coats as the small one.
import { sprite, tone, lerp } from '../memories/birthday/px.js';
import { CATS, PINK } from './coats.js';

const INK = '#2e2036';

function blob(p, C, part, cx, cy, rx, ry, bias = 0) {
  p.each(cx - rx - 1, cy - ry - 1, rx * 2 + 3, ry * 2 + 3, (x, y) => {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v;
    if (d > 1 + Math.sin(Math.atan2(v, u) * 23) * 0.02) return null;
    const l = (-u * 0.4 - v * 0.5 + Math.sqrt(Math.max(0, 1 - d)) * 0.6) * 0.5 + 0.48 + bias + Math.sin(x * 1.3 + y * 0.6) * 0.03;
    return tone(C.ramp(part, u, v), l, x, y, 0.7);
  });
}
function triangle(p, a, b, c, color) {
  const pts = [a, b, c], ys = pts.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const xs = [];
    pts.forEach(([ax, ay], i) => {
      const [bx, by] = pts[(i + 1) % 3], q = y + 0.5;
      if ((ay <= q) !== (by <= q)) xs.push(ax + ((q - ay) / (by - ay)) * (bx - ax));
    });
    xs.sort((m, n) => m - n);
    if (xs.length > 1) p.rect(Math.round(xs[0]), y, Math.max(1, Math.round(xs[1]) - Math.round(xs[0])), 1, color);
  }
}

function face(p, C, x, y, s, mood) {
  const wary = mood === 'alert', happy = mood === 'happy' || (C.squint && mood === 'calm'), half = mood === 'calm';
  for (const k of [-1, 1]) {
    // Ears turn outwards when the cat is on guard.
    const ear = C.ramp('ear', k * 0.7, -1), tx = x + k * (wary ? 11.5 : 8.4) * s, ty = y - (wary ? 11 : 14) * s;
    triangle(p, [x + k * 9.6 * s, y - 1.5 * s], [tx, ty], [x + k * 1.8 * s, y - 6.8 * s], ear[k < 0 ? 3 : 2]);
    triangle(p, [x + k * 8 * s, y - 4 * s], [lerp(x + k * 6 * s, tx, 0.78), lerp(y - 5 * s, ty, 0.72)], [x + k * 3.8 * s, y - 6.8 * s], PINK[k < 0 ? 1 : 0]);
  }
  blob(p, C, 'head', x, y, 10.4 * s, 8.6 * s, 0.06);
  for (const k of [-1, 1]) {
    const ex = x + k * 4.5 * s, ey = y + 0.3 * s;
    if (happy) { p.curve(ex - 2.2 * s, ey + 0.7 * s, ex, ey - 1.6 * s, ex + 2.2 * s, ey + 0.7 * s, INK, Math.max(1, Math.round(s * 0.6))); continue; }
    p.ell(ex, ey, 2.5 * s, 2.6 * s, INK);
    p.ell(ex, ey, 2 * s, 2.1 * s, (a, b) => (b < ey - 0.4 * s ? C.eye[0] : C.eye[1]));
    p.ell(ex, ey, (wary ? 1.5 : 0.7) * s, (wary ? 1.7 : 1.8) * s, '#1d1424');
    p.rect(Math.round(ex - 1.2 * s), Math.round(ey - 1.4 * s), Math.ceil(s * 0.7), Math.ceil(s * 0.7), '#ffffff');
    if (half) p.each(ex - 3 * s, ey - 3 * s, 6 * s + 1, 1.7 * s, (a, b) => { // relaxed upper lid
      const u = (a + 0.5 - ex) / (2.6 * s), v = (b + 0.5 - ey) / (2.7 * s);
      return u * u + v * v > 1 ? null : b >= Math.floor(ey - 3 * s) + Math.floor(1.7 * s) - 1 ? INK : C.ramp('head', (a - x) / (10.4 * s), (b - y) / (8.6 * s))[2];
    });
  }
  triangle(p, [x - 1.3 * s, y + 2.6 * s], [x + 1.3 * s, y + 2.6 * s], [x, y + 4.2 * s], C.nose);
  const t = Math.max(1, Math.round(s / 2.5));
  for (const k of [-1, 1]) {
    p.curve(x, y + 4 * s, x + k * 0.8 * s, y + 6.9 * s, x + k * 2.6 * s, y + 4.7 * s, '#6e4a58', t);
    for (const d of [-0.7, 0.5]) p.line(x + k * 5.4 * s, y + (3.9 + d) * s, x + k * 13.5 * s, y + (3.4 + d * 3) * s, '#fffaf0');
  }
}

const store = new Map();
export const UNIT = { w: 42, h: 44, feet: 41 };
/** mood: calm, alert or happy. s is pixels per unit; the cat is 42x44 units. */
export function catCloseup(id, s, mood = 'calm', sway = 0) {
  const key = `${id}/${s}/${mood}/${sway}`;
  if (!store.has(key)) store.set(key, sprite(Math.ceil(UNIT.w * s), Math.ceil(UNIT.h * s), (p) => {
    const C = CATS.find((c) => c.id === id), x = 20 * s;
    for (let i = 0; i <= 60; i++) { // tail, base to tip
      const k = i / 60, m = 1 - k, tx = m * m * 27 + 2 * m * k * 41 + k * k * (35 + sway), ty = m * m * 38 + 2 * m * k * 39 + k * k * 24;
      p.ball(tx * s, ty * s, 2.4 * s, 2.3 * s, C.ramp('tail', k * 2 - 1, 0).slice(1), 0.5);
    }
    blob(p, C, 'body', x, 28.5 * s, 10.8 * s, 11.5 * s);
    for (const k of [-1, 1]) { blob(p, C, 'thigh', x + k * 7.4 * s, 34.5 * s, 5 * s, 5.6 * s); blob(p, C, 'paw', x + k * 8 * s, 39 * s, 3.6 * s, 1.9 * s, 0.05); }
    blob(p, C, 'chest', x, 27.5 * s, 6.6 * s, 8.6 * s, 0.05);
    for (const k of [-1, 1]) {
      blob(p, C, 'leg', x + k * 3.4 * s, 32.5 * s, 2.9 * s, 7.2 * s, 0.04);
      blob(p, C, 'paw', x + k * 3.6 * s, 38.8 * s, 3.4 * s, 2.3 * s, 0.12);
      for (const d of [-1, 1]) p.rect(x + (k * 3.6 + d) * s, 38.6 * s, 1, 1.8 * s, C.ramp('paw', 0, 0)[1]);
    }
    face(p, C, x, 15 * s, s, mood);
    p.outline();
  }));
  return store.get(key);
}
