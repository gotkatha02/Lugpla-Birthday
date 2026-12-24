// Pixel drawing helpers: everything lands on whole pixels, no anti-aliasing.
import { RAMP, PAL } from '../../art/palette.js';

const { ink, wood, cream, red, rose, gold, green, teal, blue, steel } = RAMP;
// Short names for the shared ramps, dark to light.
export const C = {
  ink: PAL.outline,
  r0: red[0], r1: red[1], r2: red[2], r3: red[3], r4: red[4], r5: red[5],
  b0: rose[0], b1: '#8a3049', b2: rose[1], b3: '#b65065',
  c0: '#94694c', c1: '#c4986b', c2: '#e3bf8e', c3: '#f5dcae', c4: '#fff0d0',
  w0: wood[0], w1: wood[1], w2: wood[2], w3: wood[3], w4: wood[4], w5: wood[5],
  g0: green[0], g1: green[1], g2: green[2], g3: green[3], g4: green[4],
  s1: teal[1], s2: teal[2], s3: teal[3],
  y0: gold[2], y1: gold[3], y2: gold[4], y3: gold[5],
  m0: ink[0], m1: ink[1], m2: ink[2], m3: ink[3], m4: steel[2], m5: steel[3],
  n0: '#12152f', n1: blue[0], n2: blue[1], n3: blue[2], n4: blue[3],
  i1: blue[4], i2: blue[5], i3: cream[4],
  blue: blue[3], pink: rose[3],
};

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return [c, ctx];
}

export function bake(w, h, fn) {
  const [c, ctx] = canvas(w, h);
  fn(ctx);
  return c;
}

export function R(ctx, x, y, w, h, col) {
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
export const P = (ctx, x, y, col) => R(ctx, x, y, 1, 1, col);

export function box(ctx, x, y, w, h, fill, light, dark, line = C.ink) {
  R(ctx, x, y, w, h, line);
  R(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  if (light) { R(ctx, x + 1, y + 1, w - 2, 1, light); R(ctx, x + 1, y + 1, 1, h - 2, light); }
  if (dark) { R(ctx, x + 1, y + h - 2, w - 2, 1, dark); R(ctx, x + w - 2, y + 1, 1, h - 2, dark); }
}

export function line(ctx, x0, y0, x1, y1, col, th = 1) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let e = dx + dy;
  for (;;) {
    R(ctx, x0, y0, th, th, col);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * e;
    if (e2 >= dy) { e += dy; x0 += sx; }
    if (e2 <= dx) { e += dx; y0 += sy; }
  }
}

export function ellipse(ctx, cx, cy, rx, ry, col) {
  ctx.fillStyle = col;
  for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) {
    const k = 1 - ((y - cy) / (ry + 0.35)) ** 2;
    if (k < 0) continue;
    const w = Math.round(rx * Math.sqrt(k));
    ctx.fillRect(Math.round(cx) - w, y, w * 2 + 1, 1);
  }
}

export function poly(ctx, pts, col) {
  ctx.fillStyle = col;
  const ys = pts.map((p) => p[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const yc = y + 0.5, xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= yc) !== (by <= yc)) xs.push(ax + ((yc - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.round(xs[i]), b = Math.round(xs[i + 1]);
      if (b > a) ctx.fillRect(a, y, b - a, 1);
    }
  }
}

// Stepped light: a few flat discs added together, so it keeps a pixel edge.
export function glow(ctx, cx, cy, r, col, a = 0.1, steps = 4) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha *= a;
  for (let i = steps; i > 0; i--) ellipse(ctx, cx, cy, (r * i) / steps, (r * i) / steps, col);
  ctx.restore();
}

export function bricks(ctx, x, y, w, h, base, mortar, light) {
  R(ctx, x, y, w, h, base);
  for (let j = 0; j < h; j += 3) {
    R(ctx, x, y + j, w, 1, mortar);
    for (let i = (j / 3) % 2 ? 3 : 0; i < w; i += 6) {
      if (j + 1 < h) R(ctx, x + i, y + j, 1, Math.min(3, h - j), mortar);
      if (light && (i * 7 + j * 5) % 11 < 3 && i + 4 < w && j + 1 < h) R(ctx, x + i + 1, y + j + 1, 3, 1, light);
    }
  }
}

// Small deterministic random source, so scenery is the same on every visit.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let v = Math.imul(s ^ (s >>> 15), 1 | s);
    v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}

// --- lettering -----------------------------------------------------------
const F3 = {
  A: '757 55', B: '656 56', C: '744 47', D: '655 56', E: '746 47', F: '746 44', G: '745 57', H: '557 55',
  I: '722 27', J: '311 57', K: '556 55', L: '444 47', M: '577 55', N: '655 55', O: '755 57', P: '757 44',
  Q: '755 71', R: '756 55', S: '747 17', T: '722 22', U: '555 57', V: '555 52', W: '557 75', X: '552 55',
  Y: '557 22', Z: '712 47', 0: '755 57', 1: '262 27', 2: '717 47', 3: '717 17', 4: '557 11', 5: '747 17',
  6: '747 57', 7: '711 11', 8: '757 57', 9: '757 17', '.': '000 02', '!': '222 02', ' ': '000 00', '-': '007 00',
  ':': '020 20', '/': '112 44',
};
export const textWidth = (s) => s.length * 4 - 1;
export function text(ctx, s, x, y, col) {
  ctx.fillStyle = col;
  [...s].forEach((ch, i) => {
    const g = (F3[ch] || F3[' ']).replace(' ', '');
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) {
      if ((+g[r] >> (2 - c)) & 1) ctx.fillRect(x + i * 4 + c, y + r, 1, 1);
    }
  });
}

export function art(ctx, rows, x, y, colors) {
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const col = typeof colors === 'string' ? (row[i] === '#' ? colors : null) : colors[row[i]];
      if (col) P(ctx, x + i, y + j, col);
    }
  });
}

const BIG = {
  R: ['#####.', '.#..##', '.#..##', '.#..##', '.####.', '.#.#..', '.#.##.', '.#..#.', '##..##'],
  A: ['..##..', '..##..', '..##..', '.#.##.', '.#.##.', '.####.', '.#..##', '.#..##', '##..##'],
  W: ['##..##', '#...#.', '##..#.', '##.##.', '##.##.', '.####.', '.####.', '.#.#..', '.#.#..'],
  S: ['.####.', '##..#.', '##....', '###...', '.####.', '...##.', '....##', '#...##', '#####.'],
  T: ['######', '#.##.#', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '.####.'],
  O: ['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'],
  C: ['.####.', '##..##', '##...#', '##....', '##....', '##....', '##...#', '##..##', '.####.'],
  K: ['##.##.', '##.#..', '####..', '###...', '####..', '##.#..', '##.##.', '##..#.', '##..##'],
  M: ['##..##', '######', '######', '######', '##..##', '##..##', '##..##', '##..##', '##..##'],
  E: ['######', '##...#', '##....', '##.#..', '####..', '##.#..', '##....', '##...#', '######'],
  Y: ['##..##', '##..##', '.#..#.', '.####.', '..##..', '..##..', '..##..', '..##..', '.####.'],
  H: ['##..##', '##..##', '##..##', '##..##', '######', '##..##', '##..##', '##..##', '##..##'],
  I: ['.####.', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '.####.'],
};
export function bigText(ctx, s, x, y, col, gap = 1) {
  for (const ch of s) {
    if (ch === ' ') { x += 4; continue; }
    art(ctx, BIG[ch], x, y, col);
    x += 6 + gap;
  }
}

export const SCRIPT_DREAM_GIFT = [
  '####.......................####..#..##....',
  '.#..#.....................#.........#...#.',
  '.#..#.#.#..##...##.#.#....#.....#..###.###',
  '.#..#.##..#.#..#.#.##.#...#.##..#..#....#.',
  '.#..#.#...##...#.#.#.#.#..#..#..#..#....#.',
  '####..#....##...##.#.#.#...###..#..#....##',
];

export function gift(ctx, x, y, w, h, ramp, rib, ribD) {
  // ramp: [dark, mid, light]
  box(ctx, x, y, w, h, ramp[1], ramp[2], ramp[0]);
  const m = x + (w >> 1) - 1;
  R(ctx, m, y + 1, 2, h - 2, rib); R(ctx, m + 1, y + 1, 1, h - 2, ribD);
  R(ctx, x + 1, y + Math.max(2, (h / 3) | 0), w - 2, 1, ribD);
  R(ctx, m - 2, y - 2, 2, 2, rib); R(ctx, m + 2, y - 2, 2, 2, rib);
  R(ctx, m, y - 1, 2, 1, ribD);
}
export const GIFTS = [
  [[C.r1, C.r3, C.r4], C.y2, C.y1],
  [[C.g1, C.g3, C.g4], C.r4, C.r2],
  [[C.c1, C.c3, C.c4], C.r3, C.r1],
  [['#2b4f8f', C.blue, '#8cc0f0'], C.c4, C.c2],
];

export const heart = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
