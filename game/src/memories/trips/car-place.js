// Beside the parked car: a car park at night, a rest stop by the highway, a sunny car park.
import { PAL, RAMP } from '../../art/palette.js';
import { makeCanvas, rng, bayer } from '../../art/draw.js';
import { R, P, line, ellipse } from '../christmas/px.js';
import { fill, blob, figure, lightLayer } from './paint.js';
import { paintSign } from './sea-place.js';
import { once } from './stage.js';

const TREE = ['#1c3336', '#2a5040', '#3f7350', '#5f965c', '#8bba6e', '#b3d487'];
const CARS = { white: ['#8d8b9e', '#b5b8c4', '#d8dcdf', '#eef0ec', '#fffdf6'], red: ['#4a0f1c', '#7d1c2c', '#b02c38', '#d64c48', '#f08a72'], blue: ['#1b1f3f', '#283562', '#3c5288', '#5b7bb0', '#8cabd3'] };
export const carArt = (kind) => figure(124, 62, (g) => {
  const c = CARS[kind];
  fill(g, [[4, 34], [10, 28], [30, 25], [44, 8], [52, 5], [92, 5], [102, 9], [112, 27], [119, 32], [120, 48], [116, 52], [6, 52], [3, 47]], c, (x, y) => (y < 10 ? 0.95 : y < 28 ? 0.7 : y < 33 ? 0.95 : 0.76 - (y - 33) * 0.018));
  fill(g, [[38, 25], [49, 11], [70, 10], [70, 25]], ['#1f3b4d', '#33586c', '#5b8598', '#a9cfd8'], (x, y) => 0.3 + ((x + y) % 26 < 6 ? 0.55 : 0)); fill(g, [[75, 10], [91, 10], [98, 14], [104, 25], [75, 25]], ['#1f3b4d', '#33586c', '#5b8598', '#a9cfd8'], (x, y) => 0.25 + ((x + y) % 26 < 6 ? 0.55 : 0));
  R(g, 71, 9, 3, 42, c[1]); R(g, 34, 29, 1, 22, c[1]); R(g, 105, 29, 1, 14, c[1]); R(g, 60, 33, 7, 2, c[0]); R(g, 92, 33, 7, 2, c[0]); R(g, 6, 40, 113, 1, c[1]); R(g, 6, 48, 112, 4, '#343846');
  fill(g, [[4, 33], [15, 31], [12, 38], [4, 39]], ['#f3bd58', '#fff2c4', '#ffffff'], (x) => (x - 3) / 14); R(g, 114, 31, 6, 7, '#d64c48'); R(g, 114, 31, 6, 2, '#f08a72'); R(g, 36, 21, 6, 5, c[2]); R(g, 36, 21, 6, 1, c[4]);
  for (const x of [26, 96]) { ellipse(g, x, 50, 12, 11, '#1d1a26'); ellipse(g, x, 51, 9, 9, '#2e2b38'); ellipse(g, x, 51, 6, 6, '#b2b9c2'); ellipse(g, x, 51, 4, 4, '#5b5e74'); ellipse(g, x, 51, 1, 1, '#f5f7f4'); for (const [a, b] of [[0, -5], [5, 0], [0, 5], [-5, 0]]) P(g, x + a, 51 + b, '#f5f7f4'); }
});
const treeArt = (seed) => figure(70, 96, (g) => {
  const r = rng(seed); fill(g, [[31, 58], [38, 58], [41, 93], [28, 93]], RAMP.wood, (x) => 0.7 - (x - 28) * 0.03);
  for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = Math.sqrt(r()), x = 35 + Math.cos(a) * d * 27, y = 35 + Math.sin(a) * d * 27, c = Math.max(1, Math.min(4, Math.round(2.4 - Math.sin(a) * d * 1.7 - Math.cos(a) * d * 0.7 + r() * 0.8))), s = 3 + r() * 5; ellipse(g, x, y + 1, s, s * 0.8, TREE[c - 1]); ellipse(g, x, y, s, s * 0.7, TREE[c]); ellipse(g, x - 1, y - 1, s * 0.5, s * 0.3, TREE[c + 1]); }
});
const bench = () => figure(66, 30, (g) => { const o = ['#8a6248', '#ad8160', '#cda27a', '#e2bf97']; for (let i = 0; i < 3; i++) { R(g, 3, 8 + i * 4, 60, 3, o[2]); R(g, 3, 8 + i * 4, 60, 1, o[3]); } for (const x of [8, 54]) { R(g, x, 20, 4, 8, '#5b5e74'); R(g, x, 20, 1, 8, '#858b9c'); } });
const lampArt = () => figure(30, 122, (g) => { R(g, 14, 10, 3, 108, '#5b5e74'); R(g, 14, 10, 1, 108, '#858b9c'); R(g, 10, 116, 11, 4, '#46424e'); R(g, 6, 8, 19, 4, '#46424e'); R(g, 7, 12, 17, 3, '#fff2c4'); });

const SKY = { night: ['#0f1230', '#171b40', '#222852', '#323a68', '#4a4f7c'], road: ['#6b9fd0', '#8abadf', '#abcfe8', '#cde1ea', '#f0e6dc'], day: ['#7cb6e0', '#9acae8', '#b9dcec', '#d5e9ec', '#eef0e2'] };
function ground(kind) {
  const [c, g] = makeCanvas(480, 270), r = rng(kind.length * 7), S = SKY[kind], N = kind === 'night';
  for (let y = 0; y < 90; y++) for (let x = 0; x < 480; x++) P(g, x, y, S[Math.max(0, Math.min(4, Math.floor((y / 84) * 5 + (bayer(x, y) - 0.5) * 0.9)))]);
  if (N) { for (let i = 0; i < 70; i++) P(g, r() * 480, r() * 50, r() > 0.6 ? '#dde3f7' : '#6c74a8'); ellipse(g, 402, 22, 10, 10, '#fff2c4'); ellipse(g, 399, 20, 7, 7, '#fffdf0'); P(g, 405, 25, '#e8d9a0'); } else for (const [cx, cy, w] of [[70, 26, 46], [250, 18, 60], [410, 34, 44]]) for (let i = 0; i < 16; i++) { const u = r() * 2 - 1, a = cx + u * w, b = cy - (1 - u * u) * 7 * r(), s = 4 + r() * 8; ellipse(g, a, b + 2, s * 1.5, s * 0.4, S[3]); ellipse(g, a, b, s * 1.3, s * 0.42, '#fffaf0'); }
  if (kind === 'road') { // fields, the highway and its barrier
    for (let x = 0; x < 480; x++) { const h = 8 + Math.sin(x * 0.02) * 4 + Math.sin(x * 0.07) * 2; R(g, x, 66 - h, 1, h, '#7fa08c'); P(g, x, 66 - h, '#a5c2a4'); }
    fill(g, [[0, 66], [480, 66], [480, 78], [0, 78]], ['#7c9a5e', '#93ad6c', '#adc07c'], (x, y) => 0.5 + Math.sin(x * 0.2 + y) * 0.3); R(g, 0, 78, 480, 24, '#86838c'); R(g, 0, 78, 480, 1, '#fffaf0'); R(g, 0, 101, 480, 1, '#f3bd58'); for (let x = 0; x < 480; x += 26) R(g, x, 89, 14, 1, '#fffaf0');
    for (let x = 0; x < 480; x += 16) { R(g, x, 104, 16, 9, (x / 16) % 2 ? '#fffaf0' : '#d64c48'); R(g, x, 104, 16, 1, (x / 16) % 2 ? '#ffffff' : '#f08a72'); } R(g, 0, 113, 480, 2, '#7d5a5a');
  } else { // buildings or trees behind a hedge
    if (N) for (let x = 0; x < 480;) { const w = 26 + r() * 34, h = 26 + r() * 40; R(g, x, 100 - h, w, h, r() > 0.5 ? '#1a1d3d' : '#20244a'); R(g, x, 100 - h, w, 1, '#3a4172'); for (let a = x + 4; a < x + w - 4; a += 7) for (let b = 105 - h; b < 94; b += 8) if (r() > 0.5) R(g, a, b, 3, 4, r() > 0.35 ? '#f3bd58' : '#a9793f'); x += w; } else for (let i = 0; i < 120; i++) { const x = r() * 480, y = 66 + r() * 34, s = 6 + r() * 8, k = 1 + Math.floor(r() * 3); ellipse(g, x, y, s, s * 0.8, TREE[k]); ellipse(g, x - 2, y - 2, s * 0.6, s * 0.4, TREE[k + 1]); }
    fill(g, [[0, 96], [480, 96], [480, 115], [0, 115]], TREE.slice(0, 4), (x, y) => 0.7 - (y - 96) * 0.03 + Math.sin(x * 0.8 + Math.sin(y) * 2) * 0.16, 1);
  }
  // kerb, pavement, then the parking bays
  fill(g, [[0, 115], [480, 115], [480, 136], [0, 136]], ['#8f8d92', '#a9a7a8', '#c0bdba', '#d3d0ca'], (x, y) => 0.7 + Math.sin(x * 1.3 + y * 2.1) * 0.05); for (let x = 0; x < 480; x += 24) R(g, x, 116, 1, 18, '#a09da0'); R(g, 0, 133, 480, 1, '#eceae4'); R(g, 0, 134, 480, 4, '#85828a');
  fill(g, [[0, 138], [480, 138], [480, 270], [0, 270]], ['#54515e', '#5f5c69', '#6a6773', '#76737e'], (x, y) => 0.5 + Math.sin(x * 2.7 + y * 3.1) * Math.sin(x * 0.9 - y * 1.7) * 0.22 + (y - 138) * 0.0012, 0.9);
  for (const x of [40, 194, 348]) { R(g, x, 138, 4, 64, '#e8e4dc'); for (let i = 0; i < 12; i++) R(g, x + r() * 4, 140 + r() * 60, 1, 2, '#76737e'); } for (const x of [82, 236, 390]) { R(g, x, 141, 34, 4, '#c0bdba'); R(g, x, 141, 34, 1, '#eceae4'); }
  for (let i = 0; i < 7; i++) { const x = 30 + i * 66; R(g, x, 252, 34, 3, '#d9b45a'); }
  return c;
}

const A = once(() => ({ night: once(() => ground('night')), road: once(() => ground('road')), day: once(() => ground('day')), white: carArt('white'), red: carArt('red'), blue: carArt('blue'), trees: [treeArt(3), treeArt(8)], bench: bench(), lamp: lampArt(), sign: figure(40, 64, paintSign), light: once(() => lightLayer('#aaa0d0', [[60, 190, 130, '#6a5030'], [424, 190, 130, '#6a5030'], [250, 150, 120, '#3a3448']])) }));
const shade = (g, x, y, w) => { g.fillStyle = PAL.shadow; g.fillRect(x, y, w, 4); };
export const CAR = { x: 208, y: 138, w: 124, h: 62 }, BENCH = { x: 396, y: 206, w: 66, h: 30 };

export function carPark(kind, name) {
  const N = kind === 'night', prop = (baseY, draw) => ({ baseY, draw });
  return {
    name,
    FLOOR: { x: 8, y: 122, w: 464, h: 138 },
    SPAWN: { x: 214, y: 228, dir: 'down', partner: { x: 240, y: 228, dir: 'down' } },
    EXIT: { x: 24, y: 178, w: 40, h: 56 },
    COLLIDERS: [{ x: CAR.x, y: 180, w: CAR.w, h: 18 }, { x: 58, y: 180, w: 120, h: 18 }, { x: 38, y: 226, w: 12, h: 8 }, { x: BENCH.x + 2, y: 226, w: 62, h: 8 }, { x: 360, y: 130, w: 14, h: 8 }],
    PROPS: [
      prop(197, (g) => { const a = A(); shade(g, CAR.x + 4, 195, 118); g.drawImage(a.white, CAR.x, CAR.y); }),
      prop(196.5, (g) => { const a = A(); shade(g, 62, 195, 118); g.drawImage(N ? a.red : a.blue, 58, 138); }),
      prop(234, (g) => { const a = A(); shade(g, 32, 232, 24); g.drawImage(a.sign, 25, 172); }),
      prop(234.5, (g) => { shade(g, BENCH.x + 2, 233, 62); g.drawImage(A().bench, BENCH.x, BENCH.y); }),
      ...(N ? [prop(137, (g) => { shade(g, 356, 136, 22); g.drawImage(A().lamp, 352, 18); }), prop(136, (g) => { shade(g, 26, 135, 22); g.drawImage(A().lamp, 22, 17); })]
        : [prop(137, (g, t) => { shade(g, 346, 136, 40); g.drawImage(A().trees[0], 332 + Math.round(Math.sin(t * 0.7) * 0.6), 42); }), prop(136, (g, t) => { if (kind === 'day') { shade(g, 118, 135, 40); g.drawImage(A().trees[1], 104 + Math.round(Math.sin(t * 0.7 + 1) * 0.6), 41); } })]),
    ],
    draw(g, t = 0) {
      g.drawImage(A()[kind](), 0, 0);
      if (kind === 'road') { // traffic
        for (let i = 0; i < 4; i++) { const far = i % 2, x = far ? 520 - ((t * 52 + i * 160) % 620) : ((t * 64 + i * 170) % 620) - 70, y = far ? 81 : 92, c = ['#d64c48', '#f5f7f4', '#5b7bb0', '#f3bd58'][i]; R(g, x, y, 24, 6, '#2e2036'); R(g, x + 1, y + 1, 22, 4, c); R(g, x + 5, y - 4, 13, 5, '#2e2036'); R(g, x + 6, y - 3, 11, 3, '#8cabd3'); R(g, x + 4, y + 5, 4, 3, '#1d1a26'); R(g, x + 16, y + 5, 4, 3, '#1d1a26'); }
        R(g, 118, 34, 3, 74, '#858b9c'); R(g, 182, 34, 3, 74, '#858b9c'); R(g, 108, 28, 88, 30, '#fffaf0'); R(g, 109, 29, 86, 28, '#2f64b0'); R(g, 150, 31, 1, 24, '#fffaf0'); for (const [x, w] of [[122, 22], [164, 26]]) { R(g, x, 34, w, 3, '#fffaf0'); R(g, x, 40, w - 6, 2, '#a9c4ee'); line(g, x + 8, 53, x + 8, 45, '#fffaf0', 2); P(g, x + 6, 47, '#fffaf0'); P(g, x + 11, 47, '#fffaf0'); }
      }
      if (N) for (let i = 0; i < 12; i++) if (Math.sin(t * 1.5 + i * 2.3) > 0.2) R(g, (i * 97) % 470, (i * 23) % 44, 1, 1, '#ffffff');
    },
    drawForeground(g, t = 0) {
      if (N) {
        g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(A().light(), 0, 0); g.globalCompositeOperation = 'lighter';
        for (const x of [37, 367]) { g.globalAlpha = 0.06 + 0.006 * Math.sin(t * 7 + x); fill(g, [[x - 8, 32], [x + 8, 32], [x + 54, 150], [x - 54, 150]], ['#f3bd58'], () => 0); for (const r of [18, 11, 6]) ellipse(g, x, 32, r, r, '#ffdd8a'); } g.restore();
      } else { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.05; R(g, 0, 0, 480, 270, '#ffe3a2'); g.restore(); }
    },
  };
}
