// Valentine's things at room size.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, rng } from '../birthday/px.js';
import { poly, inHeart } from '../gifts/art.js';

export const BOX = ['#17141c', '#26222c', '#38333e', '#4d4753', '#6b6470'];

// Little table with the perfume box and the white envelope leaning on it.
export const sideTable = () => sprite(42, 50, (p) => {
  for (const x of [6, 33]) { p.rect(x, 28, 3, 21, R.wood[3]); p.rect(x, 28, 1, 21, R.wood[4]); }
  p.rect(9, 41, 24, 3, R.wood[2]); p.rect(9, 41, 24, 1, R.wood[4]);
  p.rect(2, 23, 38, 6, R.wood[4]); p.rect(2, 23, 38, 1, R.wood[6]); p.rect(2, 27, 38, 2, R.wood[2]);
  p.outline(PAL.outline);
  p.draw(sprite(24, 27, (q) => {
    q.each(1, 1, 21, 24, (x, y) => tone(BOX, 0.72 - x * 0.012 - y * 0.012, x, y, 0.4));
    q.ell(11, 8, 3, 3.6, BOX[4]); q.ell(11, 8, 1.6, 2.2, BOX[2]);
    q.rect(6, 14, 11, 1, R.steel[3]); q.rect(8, 16, 7, 1, BOX[4]); q.rect(7, 21, 9, 1, BOX[4]);
    q.outline(PAL.outline);
  }), 14, 0);
  p.draw(sprite(23, 17, (q) => {
    q.rect(1, 1, 20, 14, R.cream[3]); poly(q, [[1, 1], [21, 1], [11, 9]], R.cream[4]);
    q.line(1, 1, 11, 9, R.cream[1]); q.line(20, 1, 11, 9, R.cream[1]); q.rect(1, 14, 20, 1, R.cream[2]);
    q.outline(PAL.outline);
  }), 1, 9);
});

// Salmon bowl, takoyaki plate and gyoza tray, seen from the front.
export const dinner = () => sprite(56, 28, (p) => {
  // candle
  p.rect(25, 4, 5, 10, R.rose[3]); p.rect(25, 4, 1, 10, R.rose[5]); p.rect(29, 4, 1, 10, R.rose[1]);
  // salmon
  p.each(35, 9, 20, 11, (x, y) => (((x - 45) / 9.5) ** 2 + ((y - 9) / 10) ** 2 <= 1 ? tone(R.wall, 0.86 - (x - 36) * 0.02 - (y - 9) * 0.03, x, y, 0.3) : null));
  p.ell(45, 9, 9.5, 3, R.cream[1]);
  for (const [x, y] of [[39, 7], [43, 5], [48, 5], [41, 8], [46, 8], [51, 7]]) { p.ball(x, y, 3, 2.4, ['#b8432e', '#e0603a', '#f58a55', '#ffb283'], 0.3); p.line(x - 1, y - 1, x + 1, y, '#ffd6b8'); }
  p.rect(50, 1, 2, 5, R.green[3]); p.rect(37, 9, 3, 2, R.green[2]);
  // takoyaki
  p.ell(11, 11, 10, 4, R.steel[2]); p.ell(11, 10, 9, 3, R.steel[3]);
  for (const x of [5, 11, 17]) { p.ball(x, 8, 3, 3, R.wood.slice(1, 6), 0.3); p.px(x - 1, 6, R.cream[4]); p.px(x + 1, 7, R.wood[0]); p.px(x, 5, '#e8b89a'); }
  // gyoza
  p.rect(12, 18, 32, 8, R.ink[1]); p.rect(13, 18, 30, 1, R.ink[3]); p.rect(14, 20, 28, 4, R.green[5]);
  for (const x of [17, 24, 31, 38]) { p.ball(x, 21, 3, 2.6, ['#a9744a', '#d6a874', '#f0d2a2', '#fbe8c6'], 0.3); p.rect(x - 1, 23, 3, 1, '#a9744a'); }
  p.outline(PAL.outline);
});

export const garland = (w) => sprite(w, 26, (p) => {
  const sag = (x) => 2 + Math.sin((x / w) * Math.PI) * 7;
  for (let x = 0; x < w; x++) p.px(x, sag(x), R.wood[2]);
  for (let i = 0; i < 7; i++) {
    const cx = 9 + i * ((w - 18) / 6), cy = sag(cx) + 7, c = [R.red[3], R.rose[4], R.cream[4]][i % 3], d = [R.red[1], R.rose[2], R.cream[1]][i % 3];
    p.each(cx - 7, cy - 7, 14, 14, (x, y) => (inHeart((x + 0.5 - cx) / 6.5, (y + 0.5 - cy) / 6.5) ? (x + y > cx + cy + 5 ? d : c) : null));
    p.px(cx - 3, cy - 3, '#fffaf0');
  }
  p.outline(PAL.outline);
});

// Shared backdrop of the two close-ups: evening wall with soft lights and a table.
export const backdrop = (seed) => sprite(480, 270, (p) => {
  p.each(0, 0, 480, 200, (x, y) => tone(['#2a1430', '#3a1a3c', '#4d2348', '#642d52', '#7c3a5b'], 0.05 + y / 230 + (1 - Math.hypot((x - 240) / 260, (y - 120) / 150)) * 0.28, x, y, 1));
  const r = rng(seed);
  for (let i = 0; i < 26; i++) {
    const x = r() * 480, y = r() * 170, k = 4 + r() * 11, c = [['#8f4262', '#b45a6c'], ['#93504f', '#c98a5a'], ['#6f3c78', '#8f58a0']][i % 3];
    p.ell(x, y, k, k, (a, b, nx, ny) => ((a + b) & 1 && nx * nx + ny * ny < 0.8 ? null : (a ^ b) & 1 ? null : nx * nx + ny * ny > 0.7 ? c[1] : c[0]));
  }
  p.each(0, 200, 480, 70, (x, y) => tone(R.wood.slice(0, 5), 0.66 - Math.abs(x - 240) / 520 - (y - 200) / 260 + (Math.sin(x * 0.05 + Math.sin(y * 0.4) * 3) > 0.92 ? -0.12 : 0), x, y, 0.6));
  p.rect(0, 200, 480, 1, R.wood[5]); p.rect(0, 199, 480, 1, PAL.outline);
  for (const y of [222, 248]) p.rect(0, y, 480, 1, R.wood[0]);
  for (let i = 0; i < 22; i++) { // stray petals
    const x = r() * 480, y = 206 + r() * 58;
    if (x < 90 && y > 245) continue;
    p.rect(x, y + 1, 6, 1, R.wood[0]); p.ball(x + 2, y, 3, 1.4, R.red.slice(1), 0.3);
  }
});
