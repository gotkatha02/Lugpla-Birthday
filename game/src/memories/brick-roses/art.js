// Roses made of building bricks: glossy curved petals, angular inner pieces, a stud in the middle.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, rng } from '../birthday/px.js';
import { poly } from '../gifts/art.js';

export const RED = ['#3a0c14', '#6b1018', '#961820', '#bb2428', '#dc4038', '#ff8a78'];
const LEAF = ['#123c2a', '#1d6b42', '#2c9a58', '#5cc47a', '#a8ecb0'];

// One moulded petal pointing away from the centre at angle `a`.
function petal(p, cx, cy, a, dist, len, wide, light) {
  const ca = Math.cos(a), sa = Math.sin(a), m = Math.ceil(dist + len + 2);
  p.each(cx - m, cy - m, m * 2, m * 2, (x, y) => {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = (dx * ca + dy * sa - dist) / len, v = (-dx * sa + dy * ca) / wide;
    const d = Math.abs(u) ** 2.4 + Math.abs(v) ** 2.4;
    if (d > 1) return null;
    if (d > 0.8) return u > 0 && light > 0.55 ? RED[4] : RED[0];
    if (u > 0.05 && u < 0.45 && v > -0.62 && v < -0.2) return RED[5]; // the shine
    return tone(RED.slice(1, 5), light + u * 0.24 - v * 0.14, x, y, 0.4);
  });
}
// A flat angular piece of the inner ring.
function plate(p, cx, cy, a, dist, len, wide, light) {
  const ca = Math.cos(a), sa = Math.sin(a), at = (u, v) => [cx + ca * (dist + u) - sa * v, cy + sa * (dist + u) + ca * v];
  poly(p, [at(-len, -wide * 0.7), at(len, -wide), at(len, wide), at(-len, wide * 0.7)], RED[0]);
  poly(p, [at(1 - len, 1 - wide * 0.7), at(len - 1, 1 - wide), at(len - 1, wide - 1), at(1 - len, wide * 0.7 - 1)], (x, y) => tone(RED.slice(1, 5), light, x, y, 0.3));
  p.line(...at(len - 1, 1 - wide), ...at(len - 1, wide - 1), RED[4]);
}

/** stage 1: outer petals, 2: inner plates, 3: the stud, a finished rose. */
export const brickRose = (r, turn = 0, stage = 3) => sprite(r * 2 + 4, r * 2 + 4, (p) => {
  const c = r + 2, lit = (a) => 0.62 - Math.cos(a) * 0.1 - Math.sin(a) * 0.2;
  p.ell(c, c, r * 0.6, r * 0.6, RED[0]);
  for (let i = 0; i < 5; i++) { const a = turn + i * 1.2566; petal(p, c, c, a, r * 0.6, r * 0.4, r * 0.56, lit(a)); }
  if (stage > 1) {
    for (let i = 0; i < 5; i++) { const a = turn + 0.63 + i * 1.2566; petal(p, c, c, a, r * 0.4, r * 0.3, r * 0.4, lit(a) - 0.06); }
    p.ell(c, c, r * 0.4, r * 0.4, RED[1]);
    if (r > 9) for (let i = 0; i < 4; i++) { const a = turn + 0.3 + i * 1.571; plate(p, c, c, a, r * 0.3, r * 0.12, r * 0.22, lit(a)); }
  } else for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.ell(c + x * r * 0.16, c + y * r * 0.16, r * 0.1, r * 0.1, LEAF[2]);
  if (stage > 2) { const k = Math.max(1.5, r * 0.15); p.ell(c, c, k + 1, k + 1, RED[0]); p.ell(c, c, k, k, RED[4]); p.ell(c, c, k * 0.45, k * 0.45, RED[1]); p.px(c - k * 0.6, c - k * 0.6, RED[5]); }
  p.outline(RED[0]);
});

export function stem(p, x0, y0, x1, y1) { p.line(x0, y0, x1, y1, LEAF[0], 4); p.line(x0, y0, x1, y1, LEAF[2], 2); }
export const leaf = (p, x, y, s) => { poly(p, [[x, y], [x + s * 6, y - 6], [x + s * 15, y - 5], [x + s * 10, y + 2]], LEAF[2]); p.line(x, y, x + s * 14, y - 4, LEAF[4]); p.line(x, y + 1, x + s * 10, y + 2, LEAF[0]); };

/** A studded brick, seen from slightly above. */
export const brick = (n, ramp) => sprite(n * 6 + 3, 13, (p) => {
  p.rect(1, 4, n * 6 + 1, 8, ramp[2]); p.rect(1, 4, n * 6 + 1, 1, ramp[4]); p.rect(1, 11, n * 6 + 1, 1, ramp[1]);
  for (let i = 0; i < n; i++) { p.rect(2 + i * 6, 2, 4, 2, ramp[3]); p.rect(2 + i * 6, 1, 4, 1, ramp[4]); }
  p.outline(PAL.outline);
});
export const REDS = RED.slice(0, 5), GREENS = LEAF;

const paper = (dark) => (x, y) => tone(['#8f8fa4', '#b4b5c6', '#d3d5df', '#ebecf0', '#fbfaf8'], 0.92 - dark - Math.abs(Math.sin(x * 0.06 + y * 0.025)) * 0.2, x, y, 0.5);
export const wrapBack = () => sprite(220, 240, (p) => {
  poly(p, [[4, 78], [26, 30], [66, 44], [98, 14], [140, 36], [186, 20], [216, 74], [142, 190], [78, 190]], paper(0.12));
  p.line(26, 30, 60, 110, '#b4b5c6'); p.line(98, 14, 104, 100, '#b4b5c6'); p.line(186, 20, 152, 110, '#b4b5c6'); p.outline();
  for (const [x, y] of [[50, 70], [88, 44], [140, 50], [178, 76], [70, 110], [150, 116]]) stem(p, 110, 180, x, y);
  leaf(p, 40, 108, -1); leaf(p, 176, 112, 1); leaf(p, 112, 34, 1); leaf(p, 76, 60, -1);
});
export const wrapFront = () => sprite(220, 240, (p) => {
  poly(p, [[84, 184], [136, 184], [156, 228], [134, 234], [110, 228], [84, 235], [62, 227]], paper(0.08));
  for (const x of [90, 104, 118, 130]) p.line(110 + (x - 110) * 0.8, 192, x + (x - 110) * 0.7, 226, '#b4b5c6');
  poly(p, [[4, 78], [56, 138], [118, 166], [136, 192], [86, 192]], paper(0)); poly(p, [[216, 74], [168, 136], [104, 166], [86, 192], [136, 192]], paper(0.1));
  for (const l of [[40, 122, 92, 184], [70, 146, 102, 184], [182, 120, 128, 184], [154, 146, 118, 184]]) p.line(...l, '#d3d5df');
  p.line(4, 78, 56, 138, '#fffaf0'); p.line(56, 138, 118, 166, '#fffaf0'); p.line(216, 74, 168, 136, '#ebecf0'); p.line(168, 136, 122, 160, '#ebecf0');
  // white satin ribbon
  const satin = (x, y) => tone(['#b4b5c6', '#d8d8e2', '#f3f2f4', '#fffdf8'], 0.75 - Math.abs(Math.sin(x * 0.16 + y * 0.1)) * 0.5, x, y, 0.4);
  poly(p, [[82, 182], [140, 182], [140, 193], [82, 193]], satin);
  for (const s of [-1, 1]) { p.ell(110 + s * 17, 186, 15, 9, satin); p.ell(110 + s * 18, 187, 8, 4, '#8f8fa4'); poly(p, [[110, 190], [110 + s * 8, 190], [110 + s * 22, 222], [110 + s * 14, 220], [110 + s * 10, 228]], satin); }
  p.ball(110, 188, 7, 6, ['#b4b5c6', '#d8d8e2', '#f3f2f4', '#fffdf8'], 0.4); p.outline();
});

export const smallBouquet = () => sprite(46, 50, (p) => {
  const c = paper(0.02);
  poly(p, [[1, 18], [8, 4], [22, 8], [37, 3], [45, 17], [30, 44], [34, 49], [12, 49], [16, 44]], c);
  leaf(p, 9, 19, -1); leaf(p, 36, 18, 1);
  for (const [x, y, r, t] of [[13, 4, 7, 0], [27, 3, 7, 1], [5, 11, 7, 2], [33, 10, 7, 0.4], [12, 14, 8, 0.7], [23, 13, 8, 1.4]]) p.draw(brickRose(r, t), x - 2, y - 2);
  poly(p, [[1, 18], [21, 33], [16, 44]], paper(0)); poly(p, [[45, 17], [22, 34], [30, 44]], paper(0.16)); poly(p, [[21, 32], [16, 44], [30, 44], [24, 32]], paper(0.08));
  p.rect(16, 42, 14, 3, '#f3f2f4'); p.ball(18, 43, 3, 2, ['#b4b5c6', '#f3f2f4', '#fffdf8']); p.ball(28, 43, 3, 2, ['#b4b5c6', '#f3f2f4', '#fffdf8']);
  p.outline(PAL.outline);
});

/** Loose bricks heaped in a tray. */
export const brickTray = (w = 50, h = 26) => sprite(w, h, (p) => {
  p.rect(1, h - 12, w - 2, 11, R.steel[4]); p.rect(1, h - 12, w - 2, 1, R.steel[5]); p.rect(1, h - 3, w - 2, 2, R.steel[2]);
  const r = rng(12); p.ctx.save(); p.ctx.beginPath(); p.ctx.rect(2, 0, w - 4, h - 8); p.ctx.clip();
  for (let i = 0; i < 16; i++) p.draw(brick(1 + Math.floor(r() * 2), i % 4 === 0 ? GREENS : REDS), 1 + r() * (w - 16), 1 + (i / 16) * (h - 16));
  p.ctx.restore(); p.rect(1, h - 9, w - 2, 1, R.steel[5]); p.outline(PAL.outline);
});

export const bigFlower = () => sprite(46, 92, (p) => {
  stem(p, 23, 30, 23, 74); leaf(p, 24, 58, 1); leaf(p, 22, 50, -1); leaf(p, 24, 44, 1);
  p.draw(brickRose(20, 0.3), 1, 0);
  for (let i = 0; i < 2; i++) p.draw(brick(5 - i, ['#5f3836', '#85503f', '#c98f60', '#e4b47f', '#f5d6a4']), 6 + i * 3, 78 - i * 8);
  p.outline(PAL.outline);
});

/** Framed plan: the rose taken apart. */
export const plan = () => sprite(74, 44, (p) => {
  p.rect(1, 1, 72, 42, R.wood[4]); p.rect(1, 1, 72, 1, R.wood[6]); p.rect(3, 3, 68, 38, PAL.outline); p.rect(4, 4, 66, 36, R.blue[2]);
  for (let x = 4; x < 70; x += 6) p.rect(x, 4, 1, 36, R.blue[3]); for (let y = 4; y < 40; y += 6) p.rect(4, y, 66, 1, R.blue[3]);
  p.draw(brickRose(8, 0, 1), 5, 12); p.draw(brickRose(8, 0, 2), 27, 12); p.draw(brickRose(8, 0, 3), 49, 12);
  for (const x of [24, 46]) { p.rect(x, 21, 4, 1, '#fffaf0'); p.px(x + 2, 20, '#fffaf0'); p.px(x + 2, 22, '#fffaf0'); }
  p.outline(PAL.outline);
});
