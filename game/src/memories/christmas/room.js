// Christmas things that stand in the room. Each draws at absolute room positions.
import { C, R, P, box, line, ellipse, poly, glow, bake, rng, art, text, bricks, gift, GIFTS } from './px.js';
import { drawTurningTree, star } from './tree.js';
import { PAL } from '../../art/palette.js';

export const once = (w, h, fn) => { let c; return () => (c ||= bake(w, h, fn)); };
const shadow = (ctx, x, y, rx, ry) => ellipse(ctx, x, y, rx, ry, PAL.shadow);

/* ---- the gift, small: 52x52 ---- */
const mini = once(52, 52, (ctx) => {
  // foot
  R(ctx, 1, 47, 50, 5, C.ink); R(ctx, 2, 47, 48, 3, C.w4); R(ctx, 2, 50, 48, 1, C.w2); R(ctx, 2, 47, 48, 1, C.w5);
  // side wall
  R(ctx, 21, 11, 11, 22, C.ink); bricks(ctx, 22, 11, 9, 22, C.b2, C.b1); R(ctx, 22, 11, 2, 22, C.r1);
  // red wedge under the slide
  poly(ctx, [[23, 21], [37, 28], [37, 35], [23, 35]], C.r2); line(ctx, 23, 20, 36, 27, C.c4); line(ctx, 23, 21, 36, 28, C.c1);
  // tower
  R(ctx, 5, 11, 18, 24, C.ink); R(ctx, 6, 11, 16, 23, C.r3);
  for (let y = 12; y < 32; y += 2) { R(ctx, 6, y, y % 4 ? 2 : 3, 1, C.c3); R(ctx, y % 4 ? 20 : 19, y, y % 4 ? 2 : 3, 1, C.c3); }
  R(ctx, 10, 13, 2, 1, C.c4); R(ctx, 13, 13, 3, 1, C.c4); R(ctx, 17, 13, 1, 1, C.c4); R(ctx, 11, 15, 6, 1, C.c4);
  R(ctx, 9, 17, 10, 4, C.s1); R(ctx, 10, 18, 8, 2, C.y1); P(ctx, 12, 18, C.s1); P(ctx, 15, 18, C.s1); P(ctx, 12, 19, C.s1); P(ctx, 15, 19, C.s1);
  R(ctx, 10, 22, 8, 9, C.w1); R(ctx, 11, 23, 6, 8, C.r2); R(ctx, 12, 24, 4, 3, C.y2); P(ctx, 13, 28, C.y1); P(ctx, 14, 28, C.y1);
  // cornice and crown
  R(ctx, 3, 8, 30, 4, C.ink); R(ctx, 4, 9, 28, 1, C.w4); R(ctx, 5, 10, 26, 1, C.c2);
  R(ctx, 23, 5, 8, 4, C.ink); R(ctx, 24, 6, 6, 2, C.w1);
  poly(ctx, [[6, 9], [6, 6], [8, 5], [8, 2], [12, 0], [16, 0], [20, 2], [20, 5], [22, 6], [22, 9]], C.ink);
  poly(ctx, [[7, 8], [7, 7], [9, 5], [9, 3], [13, 1], [15, 1], [19, 3], [19, 5], [21, 7], [21, 8]], C.r3);
  R(ctx, 10, 3, 8, 3, C.c4); R(ctx, 11, 4, 1, 1, C.m0); R(ctx, 13, 4, 1, 1, C.m0); R(ctx, 15, 4, 1, 1, C.m0);
  // pick sign
  R(ctx, 1, 16, 4, 12, C.ink); R(ctx, 2, 17, 2, 7, C.s2); R(ctx, 1, 24, 4, 4, C.r3); P(ctx, 2, 25, C.c4);
  // shop
  R(ctx, 2, 32, 34, 15, C.ink); R(ctx, 4, 35, 15, 10, C.c3); R(ctx, 21, 35, 13, 10, C.c2);
  R(ctx, 5, 36, 6, 4, C.c4); R(ctx, 6, 37, 4, 1, C.r3); R(ctx, 13, 37, 5, 8, C.m2); R(ctx, 14, 38, 3, 2, C.i1); R(ctx, 5, 43, 7, 2, C.w2);
  R(ctx, 21, 43, 13, 2, C.w1);
  R(ctx, 2, 35, 2, 11, C.c4); R(ctx, 18, 35, 3, 11, C.c4); R(ctx, 20, 35, 1, 11, C.c1);
  R(ctx, 2, 45, 33, 2, C.w4); R(ctx, 2, 32, 18, 1, C.w4); for (let i = 0; i < 17; i++) R(ctx, 3 + i, 33, 1, 2, i % 6 < 2 ? C.s2 : C.c4);
  for (let i = 0; i < 15; i++) R(ctx, 21 + i, 32, 1, 3, i % 4 < 2 ? C.r3 : C.c4);
  R(ctx, 5, 29, 14, 4, C.ink); R(ctx, 6, 29, 12, 3, C.r3); R(ctx, 7, 30, 10, 1, C.c4); R(ctx, 9, 28, 6, 1, C.r3);
  // sign and pipe
  R(ctx, 30, 8, 15, 7, C.ink); R(ctx, 31, 9, 13, 5, C.m2); R(ctx, 32, 10, 11, 3, C.r2);
  R(ctx, 45, 10, 3, 2, C.ink); R(ctx, 46, 10, 2, 5, C.ink);
  // glass and tank
  R(ctx, 36, 30, 15, 15, C.n1); R(ctx, 36, 30, 1, 14, C.i1); R(ctx, 50, 30, 1, 14, C.i1);
  R(ctx, 35, 19, 17, 12, C.ink); R(ctx, 36, 20, 15, 10, C.c4); R(ctx, 36, 20, 2, 10, C.c2); R(ctx, 48, 20, 3, 10, C.c2);
  R(ctx, 36, 20, 15, 1, C.s2); R(ctx, 36, 29, 15, 1, C.s2);
  for (let i = 0; i < 5; i++) R(ctx, 38 + i * 2, 23, 1, 3, C.r2); R(ctx, 40, 27, 7, 1, C.w2);
  R(ctx, 34, 18, 18, 2, C.w2); R(ctx, 35, 17, 16, 1, C.w4); R(ctx, 39, 16, 8, 1, C.r3); R(ctx, 34, 30, 18, 1, C.w2);
  // drum
  R(ctx, 34, 43, 18, 6, C.ink); R(ctx, 35, 44, 16, 4, C.c3); R(ctx, 35, 43, 16, 1, C.s2);
});

export function drawMiniGift(ctx, x, y, t) {
  ctx.drawImage(mini(), x, y);
  drawTurningTree(ctx, x + 43, y + 31, 11, 6, t * 0.6, { tiers: 3, fins: 5, t, rails: false });
  R(ctx, x + 35, y + 43, 16, 1, C.s2);
  for (let i = 0; i < 16; i++) { const f = (i + Math.floor(t * 3)) % 4; R(ctx, x + 35 + i, y + 44, 1, f === 1 ? 3 : f === 3 ? 0 : 2, C.r3); }
  R(ctx, x + 34, y + 42, 1, 1, C.w4);
  for (let i = 0; i < 5; i++) P(ctx, x + 33 + i * 2, y + 11, (i + Math.floor(t * 4)) % 3 ? C.y3 : C.y0);
  star(ctx, x + 43, y + 15, false);
  // presents: down the slide, along the belt
  for (let i = 0; i < 2; i++) { const p = (t * 0.22 + i * 0.5) % 1; box(ctx, Math.round(x + 23 + p * 10), Math.round(y + 16 + p * 5), 4, 4, i ? C.g3 : C.r4); }
  for (let i = 0; i < 2; i++) { const p = (t * 0.3 + i * 0.5) % 1; R(ctx, x + 21 + p * 10, y + 40, 3, 3, i ? C.r3 : C.blue); P(ctx, x + 22 + p * 10, y + 40, C.y2); }
  ctx.globalAlpha = 0.5; R(ctx, x + 38, y + 32, 1, 9, C.i3); ctx.globalAlpha = 1;
  glow(ctx, x + 14, y + 38, 14, C.y0, 0.05, 2); glow(ctx, x + 14, y + 20, 9, C.y0, 0.05, 2);
}

/* ---- the big tree: 62x104, base centre at (31, 100) ---- */
const TIERS = [[8, 27, 9], [18, 41, 14], [31, 55, 19], [44, 69, 24], [57, 82, 28], [68, 94, 30]];
const bigTree = once(62, 106, (ctx) => {
  const r = rng(21);
  box(ctx, 26, 88, 10, 11, C.w2, C.w4, C.w1);
  poly(ctx, [[17, 95], [45, 95], [42, 105], [20, 105]], C.ink); poly(ctx, [[19, 96], [43, 96], [41, 104], [21, 104]], C.r3);
  R(ctx, 19, 96, 24, 2, C.c4); R(ctx, 36, 98, 5, 6, C.r1); for (let i = 0; i < 4; i++) P(ctx, 23 + i * 4, 101, C.y2);
  for (const [y0, y1, w1] of [...TIERS].reverse()) {
    const lobes = Math.max(3, Math.round(w1 / 3.6));
    const edge = (x) => { const f = ((x / w1 + 1) / 2) * lobes, k = Math.abs((f % 1) - 0.5) * 2; return Math.round((1 - k * k) * 4 - Math.abs(x / w1) ** 2 * 5); };
    for (const outline of [true, false]) for (let x = -w1; x <= w1; x++) {
      const top = y0 + Math.round(Math.abs(x / w1) ** 0.9 * (y1 - y0 - 3)), bot = y1 + edge(x);
      if (bot <= top) continue;
      if (outline) { R(ctx, 30 + x, top - 1, 3, bot - top + 2, C.g0); continue; }
      for (let y = top; y < bot; y++) {
        const f = ((x / w1 + 1) / 2) * lobes, lobe = (f % 1);
        let s = 2 - (x > w1 * 0.35 ? 1 : 0) - (y < y0 + 5 && y0 > 10 ? 1 : 0) + (x < -w1 * 0.1 && lobe < 0.5 ? 1 : 0);
        if (y > bot - 2) s -= 1;
        if (lobe > 0.86) s -= 1;
        if (r() < 0.16) s += r() < 0.5 ? 1 : -1;
        P(ctx, 31 + x, y, [C.g0, C.g1, C.g2, C.g3, C.g4][Math.max(0, Math.min(4, s))]);
      }
    }
  }
  // ribbon garland
  for (const [, y1, w1] of TIERS.slice(1)) for (let x = -w1 + 4; x <= w1 - 4; x++) {
    const y = y1 - 5 + Math.round(Math.sin(((x + w1) / (w1 * 2)) * Math.PI) * 4 + x * 0.06);
    P(ctx, 31 + x, y, x % 5 === 0 ? C.y3 : C.y1); P(ctx, 31 + x, y + 1, C.y0);
  }
  // baubles, a stocking, a candy cane
  const bauble = (x, y, a, b, c) => { ellipse(ctx, x, y, 2, 2, C.g0); R(ctx, x - 1, y - 1, 3, 3, b); P(ctx, x - 1, y - 1, a); P(ctx, x + 1, y + 1, c); };
  const cols = [[C.r5, C.r3, C.r1], [C.y3, C.y1, C.y0], [C.i3, C.i1, C.n4], [C.pink, '#c95f73', C.b2]];
  [[27, 33], [36, 30], [22, 47], [38, 46], [30, 50], [16, 60], [27, 63], [42, 61], [12, 74], [23, 76], [36, 75], [48, 73], [10, 88], [20, 90], [31, 88], [42, 91], [52, 86]]
    .forEach(([x, y], i) => bauble(x, y, ...cols[i % 4]));
  art(ctx, ['.rw.', 'w..r', 'r...', 'w...', 'r...'], 44, 79, { r: C.r3, w: C.c4 });
  art(ctx, ['www.', 'rrr.', 'rrr.', 'rrrr', '.rrr'], 14, 66, { r: C.r3, w: C.c4 });
});
const BULBS = (() => { const r = rng(4), a = []; TIERS.forEach(([y0, y1, w], j) => { for (let i = 0; i < 3 + j; i++) { const f = (i + 0.5) / (3 + j) * 2 - 1; a.push([31 + Math.round(f * w * 0.8), y1 - 2 - Math.round(r() * 7 - Math.abs(f) * -1), i + j]); } }); return a; })();

export function drawBigTree(ctx, x, y, t) {
  shadow(ctx, x + 31, y + 104, 30, 5);
  ctx.drawImage(bigTree(), x, y);
  for (const [bx, by, k] of BULBS) {
    const on = Math.sin(t * 2.2 + k * 2.4 + bx) > -0.35, c = PAL.bulbs[k % PAL.bulbs.length];
    P(ctx, x + bx, y + by, on ? C.y3 : c); if (on) { P(ctx, x + bx + 1, y + by, c); glow(ctx, x + bx, y + by, 4, c, 0.13, 2); }
  }
  star(ctx, x + 31, y + 5, true, 0.7 + 0.3 * Math.sin(t * 2));
}

/* ---- presents under the tree: 54x20 ---- */
export function drawPresents(ctx, x, y) {
  shadow(ctx, x + 27, y + 19, 27, 3);
  gift(ctx, x + 1, y + 5, 15, 14, GIFTS[3][0], C.c4, C.c2);
  gift(ctx, x + 36, y + 3, 17, 16, GIFTS[0][0], C.y2, C.y0);
  gift(ctx, x + 14, y + 9, 12, 11, GIFTS[2][0], C.r3, C.r1);
  gift(ctx, x + 26, y + 12, 11, 8, GIFTS[1][0], C.r4, C.r2);
}

/* ---- two stockings on a garland: 56x40 ---- */
export function drawStockings(ctx, x, y, t) {
  for (let i = 0; i <= 56; i++) {
    const dy = Math.round(Math.sin((i / 28 % 1) * Math.PI) * 4);
    R(ctx, x + i, y + dy + 1, 1, 3, C.g1); P(ctx, x + i, y + dy + (i % 3 ? 1 : 0), C.g3); if (i % 4 === 1) P(ctx, x + i, y + dy + 4, C.g2);
    if (i % 9 === 4) { R(ctx, x + i, y + dy + 2, 2, 2, C.r3); P(ctx, x + i, y + dy + 2, C.r5); }
    if (i % 9 === 0 && Math.sin(t * 2 + i) > -0.3) { P(ctx, x + i, y + dy + 2, C.y3); glow(ctx, x + i, y + dy + 2, 3, C.y1, 0.14, 2); }
  }
  const sock = (sx, a, b, d, toy) => {
    const top = y + 6, s = Math.round(Math.sin(t * 1.2 + sx) * 0.6);
    if (toy) { art(ctx, ['.rw.', 'w..r', 'r...', 'w...'], sx + 6 + s, top + 3, { r: C.r3, w: C.c4 }); gift(ctx, sx + 1, top + 5, 6, 5, GIFTS[1][0], C.y2, C.y0); } else art(ctx, ['o.o', 'www', 'wew', 'www'], sx + 3, top + 4, { o: C.w3, w: C.w4, e: C.m0 });
    poly(ctx, [[sx - 1, top + 13], [sx + 10, top + 13], [sx + 10 + s, top + 23], [sx + 17 + s, top + 26], [sx + 17 + s, top + 31], [sx + 14 + s, top + 33], [sx + 1 + s, top + 33], [sx - 1 + s, top + 30]], C.ink);
    poly(ctx, [[sx, top + 13], [sx + 9, top + 13], [sx + 9 + s, top + 24], [sx + 16 + s, top + 27], [sx + 16 + s, top + 30], [sx + 13 + s, top + 32], [sx + 2 + s, top + 32], [sx + s, top + 29]], a);
    R(ctx, sx + s, top + 15, 1, 14, b); R(ctx, sx + 12 + s, top + 26, 3, 5, C.c3); R(ctx, sx + 8 + s, top + 16, 1, 9, d);
    box(ctx, sx - 2, top + 8, 13, 7, C.c4, C.i3, C.c2);
    art(ctx, ['#.#', '###', '.#.'], sx + 3 + s, top + 19, b);
  };
  sock(x + 7, C.r3, C.r5, C.r1, true); sock(x + 36, C.g2, C.g4, C.g1, false);
}

/* ---- paper flags over the bed: 112x18 ---- */
export function drawFlags(ctx, x, y) {
  [...'MERRY XMAS'].forEach((ch, i) => {
    const fx = x + i * 11 + 1, d = Math.round(Math.sin(((i + 0.5) / 10) * Math.PI) * 5);
    const nx = x + (i + 1) * 11 + 1, nd = Math.round(Math.sin(((i + 1.5) / 10) * Math.PI) * 5);
    if (i < 9) line(ctx, fx, y + d, nx, y + nd, C.w1);
    if (ch === ' ') { art(ctx, ['.#.#.', '#####', '#####', '.###.', '..#..'], fx + 2, y + d + 3, C.r3); return; }
    const c = i % 2 ? [C.g2, C.g3] : [C.r3, C.r4];
    poly(ctx, [[fx - 1, y + d], [fx + 10, y + d], [fx + 10, y + d + 10], [fx + 4.5, y + d + 15], [fx - 1, y + d + 10]], C.ink);
    poly(ctx, [[fx, y + d + 1], [fx + 9, y + d + 1], [fx + 9, y + d + 9], [fx + 4.5, y + d + 13], [fx, y + d + 9]], c[0]);
    R(ctx, fx, y + d + 1, 9, 1, c[1]); text(ctx, ch, fx + 3, y + d + 3, C.c4);
  });
}

/* ---- toy train on an oval track: 84x46 ---- */
export function drawTrain(ctx, x, y, t) {
  const cx = x + 42, cy = y + 26, rx = 36, ry = 15;
  shadow(ctx, cx, cy + 2, rx + 4, ry + 3);
  const at = (a, k = 0) => [cx + Math.cos(a) * (rx + k), cy + Math.sin(a) * (ry + k * 0.6)];
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, [ax, ay] = at(a, -3), [bx, by] = at(a, 3); line(ctx, ax, ay, bx, by, C.w1); }
  for (const k of [-2, 2]) for (let i = 0; i < 220; i++) { const [ax, ay] = at((i / 220) * Math.PI * 2, k); P(ctx, ax, ay, C.m4); }
  // snowman in the middle
  shadow(ctx, cx, cy + 5, 8, 2); ellipse(ctx, cx, cy, 7, 6, C.ink); ellipse(ctx, cx, cy, 6, 5, C.i3); ellipse(ctx, cx + 3, cy + 2, 2, 2, C.i2);
  ellipse(ctx, cx, cy - 9, 5, 5, C.ink); ellipse(ctx, cx, cy - 9, 4, 4, C.i3); P(ctx, cx - 2, cy - 10, C.m0); P(ctx, cx + 1, cy - 10, C.m0); R(ctx, cx, cy - 9, 3, 1, C.y0);
  R(ctx, cx - 5, cy - 6, 10, 2, C.r3); R(ctx, cx + 3, cy - 5, 2, 5, C.r2); R(ctx, cx - 5, cy - 14, 11, 2, C.ink); R(ctx, cx - 3, cy - 19, 7, 5, C.ink); R(ctx, cx - 3, cy - 15, 7, 1, C.r3);
  P(ctx, cx, cy - 2, C.m0); P(ctx, cx, cy + 1, C.m0);
  const cars = [0, 1, 2, 3].map((i) => { const a = t * 0.7 - i * 0.36; return { i, a, p: at(a) }; }).sort((p, q) => p.p[1] - q.p[1]);
  for (const { i, a, p: [px, py] } of cars) {
    const X = Math.round(px), Y = Math.round(py), dir = -Math.sin(a) >= 0 ? 1 : -1;
    R(ctx, X - 5, Y - 1, 3, 3, C.m0); R(ctx, X + 2, Y - 1, 3, 3, C.m0);
    if (i === 0) {
      box(ctx, X - 6, Y - 8, 13, 8, C.r3, C.r5, C.r1); box(ctx, dir > 0 ? X - 7 : X + 2, Y - 13, 6, 9, C.g2, C.g4, C.g1); R(ctx, dir > 0 ? X - 5 : X + 4, Y - 11, 2, 3, C.y2);
      R(ctx, dir > 0 ? X + 2 : X - 4, Y - 12, 3, 5, C.ink); P(ctx, dir > 0 ? X + 6 : X - 6, Y - 5, C.y3);
      for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k / 3) % 1; ctx.globalAlpha = 0.7 * (1 - q); ellipse(ctx, (dir > 0 ? X + 3 : X - 3) - dir * q * 8, Y - 14 - q * 9, 1 + q * 2, 1 + q * 2, C.i3); ctx.globalAlpha = 1; }
    } else {
      const g = GIFTS[i]; gift(ctx, X - 4, Y - 10, 8, 7, g[0], g[1], g[2]);
      box(ctx, X - 6, Y - 5, 12, 5, [0, C.g3, C.y1, C.blue][i], C.c4, null);
    }
  }
}

/* ---- letter and cocoa for the coffee table: 24x16 and 16x15 ---- */
export function drawLetter(ctx, x, y, t) {
  const b = Math.round(Math.sin(t * 2) * 0.6);
  shadow(ctx, x + 12, y + 15, 11, 1);
  box(ctx, x, y + 1 + b, 24, 14, C.c4, C.i3, C.c2);
  line(ctx, x + 1, y + 2 + b, x + 11, y + 9 + b, C.c1); line(ctx, x + 22, y + 2 + b, x + 12, y + 9 + b, C.c1);
  for (let i = 0; i < 6; i++) R(ctx, x + 2 + i * 4, y + 13 + b, 2, 1, i % 2 ? C.g3 : C.r3);
  art(ctx, ['.#.#.', '#####', '#####', '.###.', '..#..'], x + 9, y + 7 + b, C.r3); P(ctx, x + 10, y + 8 + b, C.r5);
}
export function drawCocoa(ctx, x, y, t) {
  for (const [dx, a, b, d] of [[0, C.r3, C.r5, C.r1], [11, C.g2, C.g4, C.g1]]) {
    const X = x + dx; box(ctx, X, y + 7, 8, 8, a, b, d); R(ctx, X + 1, y + 7, 6, 1, C.w2); R(ctx, X + 2, y + 6, 2, 2, C.i3); P(ctx, X + 5, y + 7, C.c4); R(ctx, X + 1, y + 11, 6, 1, C.c4);
    const q = (t * 0.4 + dx * 0.04) % 1; ctx.globalAlpha = 0.5 * (1 - q); R(ctx, X + 3 + Math.sin(t * 2 + dx + q * 5), y + 4 - q * 7, 1, 2, C.i3); ctx.globalAlpha = 1;
  }
}
