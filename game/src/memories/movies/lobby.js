// The cinema lobby: the place you arrive at on a movie date.
// Same shape as art/house.js, so the world can walk in it: layout, PROPS, drawPlace, drawForeground.
import { C, R, P, box, line, ellipse, poly, glow, bake, rng, art, heart } from '../christmas/px.js';
import { PAL, RAMP } from '../../art/palette.js';
import { bayer, hex } from '../../art/draw.js';
import { FILMS, FW, FH } from './films.js';
import { corn } from './scene.js';
import { centre } from './font.js';

const W = 480, H = 270;
export const FLOOR = { x: 16, y: 102, w: 448, h: 156 };
export const SPAWN = { x: 228, y: 196, dir: 'up', partner: { x: 254, y: 196, dir: 'up' } };
export const CALENDAR = { x: 162, y: 34, w: 26, h: 32, hit: { x: 158, y: 28, w: 34, h: 42 }, stand: { x: 175, y: 110, dir: 'up' } };
export const ENTRANCE = { x: 202, y: 34, w: 78, h: 62 };
export const EXIT = { x: 214, y: 242, w: 54, h: 16 };
export const COLLIDERS = [
  { id: 'counter', x: 14, y: 96, w: 140, h: 24 },
  { id: 'ropeLeft', x: 193, y: 104, w: 6, h: 34 },
  { id: 'ropeRight', x: 283, y: 104, w: 6, h: 34 },
  { id: 'podium', x: 306, y: 124, w: 32, h: 12 },
  { id: 'loungeTable', x: 374, y: 200, w: 60, h: 20 },
  { id: 'bench', x: 384, y: 100, w: 80, h: 16 },
  { id: 'plantRight', x: 444, y: 242, w: 20, h: 14 },
];

/* ---- shell ---- */
let shell;
function paintShell(ctx, hall) {
  // carpet: deep red with a gold lattice
  R(ctx, 0, 0, W, H, C.m0); R(ctx, 8, 96, 464, 166, '#6e2034');
  for (let y = 96; y < 262; y++) for (let x = 8; x < 472; x++) {
    const u = (x + y * 2) % 32, v = (x - y * 2 + 640) % 32;
    if (u === 0 || v === 0) P(ctx, x, y, '#8e3040'); else if ((x * 7 + y * 13) % 29 === 0) P(ctx, x, y, '#7d2940');
  }
  for (let j = 0; j < 12; j++) for (let i = 0; i < 16; i++) { const x = 8 + i * 32 + (j % 2) * 16, y = 104 + j * 16 - 8; if (x > 10 && x < 468 && y > 98 && y < 258) { R(ctx, x - 1, y, 3, 1, C.y0); R(ctx, x, y - 1, 1, 3, C.y0); P(ctx, x, y, C.y2); } }
  // runner from the doors to the front mat
  R(ctx, 208, 96, 66, 166, '#4f1830'); R(ctx, 209, 96, 64, 166, '#ad2f3f'); R(ctx, 211, 96, 1, 166, C.y1); R(ctx, 270, 96, 1, 166, C.y1); for (let y = 98; y < 262; y += 3) R(ctx, 213, y, 56, 1, '#a02a3b');
  // wall
  R(ctx, 8, 6, 464, 90, '#2b2350');
  for (let x = 8; x < 472; x += 16) { R(ctx, x, 6, 1, 64, '#211a42'); R(ctx, x + 1, 6, 1, 64, '#3b3168'); for (let y = 22 + ((x / 16) | 0) % 2 * 10; y < 66; y += 20) { P(ctx, x + 8, y - 1, '#5a4f8c'); R(ctx, x + 7, y, 3, 1, '#5a4f8c'); P(ctx, x + 8, y + 1, '#5a4f8c'); } }
  R(ctx, 8, 70, 464, 26, '#3f2530'); R(ctx, 8, 70, 464, 2, C.y1); R(ctx, 8, 72, 464, 1, C.w0); for (let x = 12; x < 468; x += 24) { R(ctx, x, 75, 20, 16, '#5f3836'); R(ctx, x, 75, 20, 1, '#2e2036'); R(ctx, x + 1, 90, 19, 1, '#85503f'); } R(ctx, 8, 94, 464, 2, C.ink);
  R(ctx, 8, 6, 464, 4, C.y0); R(ctx, 8, 6, 464, 1, C.y2); R(ctx, 8, 10, 464, 1, C.ink);
  // frame of the picture
  R(ctx, 0, 0, W, 6, C.m0); R(ctx, 0, 262, W, 8, C.m0); R(ctx, 0, 0, 8, H, C.m0); R(ctx, 472, 0, 8, H, C.m0); R(ctx, 7, 5, 466, 1, C.m2); R(ctx, 7, 262, 466, 1, C.m2);
  // snack boards over the counter
  R(ctx, 16, 14, 136, 24, C.ink); for (let i = 0; i < 3; i++) {
    const x = 18 + i * 45; R(ctx, x, 16, 42, 20, ['#ad2f3f', '#283562', '#2b5c69'][i]); R(ctx, x, 16, 42, 1, ['#ef7a62', '#5b7bb0', '#66aca2'][i]);
    for (let k = 0; k < 3; k++) { R(ctx, x + 19, 20 + k * 5, 12 + (k * 5) % 7, 2, C.c4); R(ctx, x + 36, 20 + k * 5, 4, 2, C.y2); }
  }
  R(ctx, 22, 23, 12, 10, C.ink); for (let i = 0; i < 10; i++) R(ctx, 23 + i, 24, 1, 8, i % 4 < 2 ? C.r3 : C.i3); corn(ctx, 23, 19, 1); corn(ctx, 28, 19, 2);
  R(ctx, 70, 20, 10, 14, C.ink); R(ctx, 71, 22, 8, 11, '#5b7bb0'); R(ctx, 71, 22, 8, 1, C.i3); R(ctx, 76, 16, 1, 6, C.i3); R(ctx, 73, 26, 4, 3, C.i3);
  ellipse(ctx, 118, 27, 7, 3, C.w1); ellipse(ctx, 118, 26, 7, 3, C.c1); R(ctx, 112, 25, 13, 2, C.r3); // hot dog
  // back shelf with cups
  R(ctx, 16, 62, 136, 3, C.w4); R(ctx, 16, 65, 136, 1, C.w1);
  for (let i = 0; i < 5; i++) { box(ctx, 96 + i * 10, 53, 8, 9, i % 2 ? '#3a4fa0' : C.r3, C.i3); }
  // theatre doorway: velvet, sign box, hall number
  R(ctx, 194, 28, 94, 68, C.ink); R(ctx, 196, 30, 90, 66, C.y0); R(ctx, 196, 30, 90, 1, C.y3); R(ctx, 196, 30, 1, 66, C.y2); R(ctx, 201, 35, 80, 61, C.ink); R(ctx, 202, 36, 78, 60, '#0d0914');
  for (let y = 40; y < 96; y += 7) { const k = (y - 40) / 56; R(ctx, 241 - 10 - k * 16, y, 20 + k * 32, 2, '#2e2036'); } // steps going in
  glow(ctx, 241, 44, 22, '#6c66a3', 0.12, 4);
  for (const s of [0, 1]) for (let y = 36; y < 96; y++) { const w = Math.round(y < 72 ? 30 - ((y - 36) / 36) ** 2 * 15 : 15 + (y - 72) * 0.25); for (let i = 0; i < w; i++) { const f = (i / w * 4) % 1; P(ctx, s ? 279 - i : 202 + i, y, f < 0.2 ? '#4f1830' : f < 0.5 ? '#8e2538' : f < 0.8 ? '#c23a42' : '#8e2538'); } }
  for (const x of [202, 264]) { R(ctx, x, 71, 16, 4, C.ink); R(ctx, x, 72, 16, 2, C.y2); }
  ellipse(ctx, 241, 44, 9, 7, C.ink); ellipse(ctx, 241, 44, 8, 6, C.y1); centre(ctx, hall, 242, 41, C.ink);
}

/* ---- posters ---- */
const POSTERS = { residentEvil: [['RESIDENT', 'EVIL'], 1.2, 102], inherit: [['INHERIT'], 14, 77], doomsday: [['DOOMSDAY'], 2.6, 77] };
const posterArt = new Map();
function poster(film) {
  if (!posterArt.has(film)) posterArt.set(film, bake(52, 66, (ctx) => {
    const [title, t, sx] = POSTERS[film], full = bake(FW, FH, (c) => FILMS[film](c, t, null));
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; const h = title.length > 1 ? 47 : 55; ctx.drawImage(full, sx, 0, (130 * 52) / h, 130, 0, 0, 52, h);
    R(ctx, 0, h, 52, 66 - h, C.m0); title.forEach((s, i) => centre(ctx, s, 26.5, h + 2 + i * 8, C.y2));
  }));
  return posterArt.get(film);
}

/* ---- things people can walk behind ---- */
const shadow = (ctx, x, y, rx, ry) => ellipse(ctx, x, y, rx, ry, PAL.shadow);
const counterArt = (() => { let c; return () => (c ||= bake(150, 74, (ctx) => {
  // popcorn machine, standing on the counter
  box(ctx, 6, 8, 38, 34, C.r3, C.r5, C.r1); R(ctx, 9, 15, 32, 25, C.ink); R(ctx, 10, 16, 30, 23, '#8a5a40'); R(ctx, 20, 16, 10, 5, C.m4); R(ctx, 20, 16, 10, 1, C.i3); R(ctx, 5, 5, 40, 5, C.ink); R(ctx, 6, 6, 38, 3, C.y1); R(ctx, 6, 6, 38, 1, C.y3);
  // soda fountain
  box(ctx, 104, 14, 32, 28, C.m4, C.i3, C.m2); for (let i = 0; i < 4; i++) { R(ctx, 107 + i * 7, 17, 5, 6, [C.r3, C.y1, C.g3, C.blue][i]); R(ctx, 109 + i * 7, 24, 2, 4, C.ink); } R(ctx, 106, 36, 28, 4, C.ink); box(ctx, 113, 29, 7, 9, '#3a4fa0', C.i3);
  // counter
  R(ctx, 0, 42, 142, 30, C.ink); R(ctx, 1, 43, 140, 5, C.c4); R(ctx, 1, 43, 140, 1, C.i3); R(ctx, 1, 48, 140, 1, C.c1); R(ctx, 1, 49, 140, 22, '#8e2538'); for (let i = 0; i < 140; i += 10) { R(ctx, 1 + i, 49, 5, 22, '#ad2f3f'); } R(ctx, 1, 49, 140, 1, '#4f1830'); R(ctx, 1, 68, 140, 3, C.y0);
  R(ctx, 50, 53, 42, 13, C.ink); R(ctx, 51, 54, 40, 11, C.y3); centre(ctx, 'SNACK', 71, 56, C.r2);
  for (const x of [48, 60]) { R(ctx, x, 32, 9, 12, C.ink); for (let i = 0; i < 7; i++) R(ctx, x + 1 + i, 33, 1, 10, i % 3 === 1 ? '#3a3580' : C.i3); corn(ctx, x, 29, x); corn(ctx, x + 4, 28, x + 1); }
})); })();
// the house cat works here on movie nights
function drawClerk(ctx, x, y, t) {
  const b = Math.sin(t * 1.6) > 0.6 ? 1 : 0, blink = t % 3.7 < 0.14; y += b;
  ellipse(ctx, x, y + 12, 9, 9, C.ink); ellipse(ctx, x, y + 12, 8, 8, C.i3); R(ctx, x - 6, y + 11, 13, 10, C.r3); R(ctx, x - 1, y + 11, 2, 10, C.r1); R(ctx, x - 2, y + 10, 5, 2, C.ink);
  poly(ctx, [[x - 9, y], [x - 8, y - 9], [x - 2, y - 5]], C.ink); poly(ctx, [[x + 10, y], [x + 9, y - 9], [x + 3, y - 5]], C.ink); poly(ctx, [[x - 7, y - 1], [x - 7, y - 7], [x - 3, y - 4]], C.pink); poly(ctx, [[x + 8, y - 1], [x + 8, y - 7], [x + 4, y - 4]], C.pink);
  ellipse(ctx, x, y + 2, 10, 7, C.ink); ellipse(ctx, x, y + 2, 9, 6, C.i3); for (const s of [-4, 4]) R(ctx, x + s, y + (blink ? 3 : 1), blink ? 2 : 1, blink ? 1 : 3, C.ink); P(ctx, x, y + 4, C.b3); R(ctx, x - 7, y + 4, 2, 1, C.pink); R(ctx, x + 6, y + 4, 2, 1, C.pink);
  R(ctx, x - 6, y - 9, 13, 5, C.ink); R(ctx, x - 5, y - 8, 11, 3, C.r3); R(ctx, x - 5, y - 6, 11, 1, C.y2);
}
export function drawCounter(ctx, x, y, t) {
  drawClerk(ctx, x + 84, y + 24, t); ctx.drawImage(counterArt(), x, y);
  const r = rng(4); for (let i = 0; i < 24; i++) corn(ctx, x + 11 + r() * 23, y + 31 + r() * 4, i);
  for (let i = 0; i < 5; i++) { const k = (t * 0.9 + i * 0.2) % 1; corn(ctx, x + 23 + Math.sin(i * 2.4) * 10 * k, y + 21 - Math.sin(k * 3.1) * 3 + k * k * 11, i); }
  glow(ctx, x + 25, y + 27, 20, '#ffb45a', 0.08, 3);
}
const rope = (ctx, x) => {
  for (const y of [112, 137]) { shadow(ctx, x + 3, y, 5, 2); ellipse(ctx, x + 3, y - 1, 4, 1.6, C.ink); ellipse(ctx, x + 3, y - 2, 3, 1, C.y0); R(ctx, x + 1, y - 24, 4, 23, C.ink); R(ctx, x + 2, y - 24, 2, 22, C.y1); R(ctx, x + 2, y - 24, 1, 22, C.y3); ellipse(ctx, x + 3, y - 25, 2, 2, C.ink); ellipse(ctx, x + 3, y - 25, 1, 1, C.y2); }
  for (let i = 0; i <= 24; i++) { const k = i / 24, y = 91 + k * 25 + Math.sin(k * 3.1416) * 9; R(ctx, x + 1, y, 4, 3, i === 0 ? C.ink : '#8e2538'); R(ctx, x + 2, y, 1, 2, '#ef7a62'); }
};
function drawTable(ctx) {
  shadow(ctx, 404, 219, 40, 4); for (const s of [0, 1]) { const x = s ? 434 : 352; R(ctx, x, 197, 22, 20, C.ink); R(ctx, x + 1, 198, 20, 8, C.r3); R(ctx, x + 1, 198, 20, 2, C.r5); R(ctx, x + 1, 206, 20, 9, C.r1); }
  R(ctx, 399, 206, 10, 12, C.ink); R(ctx, 401, 206, 5, 11, C.y1); ellipse(ctx, 404, 217, 14, 3, C.ink); ellipse(ctx, 404, 216, 12, 2, C.y0);
  ellipse(ctx, 404, 202, 35, 10, C.ink); ellipse(ctx, 404, 202, 34, 9, C.c1); ellipse(ctx, 404, 199, 34, 9, C.i3); ellipse(ctx, 404, 199, 31, 7.4, C.c4); line(ctx, 384, 196, 396, 203, C.c2); line(ctx, 412, 194, 428, 200, C.c2);
}
function drawBench(ctx) {
  shadow(ctx, 424, 116, 42, 3); R(ctx, 384, 92, 80, 23, C.ink); R(ctx, 385, 93, 78, 10, C.b3); R(ctx, 385, 93, 78, 2, C.pink); R(ctx, 385, 103, 78, 7, C.b2); for (let x = 398; x < 460; x += 13) { P(ctx, x, 98, C.b0); R(ctx, x + 6, 103, 1, 7, C.b0); } R(ctx, 385, 110, 78, 1, C.y0); for (const x of [387, 457]) R(ctx, x, 111, 4, 5, C.ink);
}
export function drawPodium(ctx) {
  shadow(ctx, 322, 135, 18, 2); R(ctx, 306, 112, 32, 24, C.ink); R(ctx, 307, 113, 30, 22, C.w2); R(ctx, 307, 113, 30, 1, C.w5); R(ctx, 310, 117, 24, 14, C.w1); R(ctx, 311, 118, 22, 12, C.w3); art(ctx, heart, 319, 121, C.y2);
  R(ctx, 303, 108, 38, 6, C.ink); R(ctx, 304, 109, 36, 4, C.w4); R(ctx, 304, 109, 36, 1, C.w5);
}
function drawPlant(ctx) {
  shadow(ctx, 454, 255, 14, 3); poly(ctx, [[444, 236], [465, 236], [461, 256], [448, 256]], C.ink); poly(ctx, [[446, 237], [463, 237], [460, 255], [449, 255]], C.y0); R(ctx, 446, 237, 17, 2, C.y2);
  for (const [a, n] of [[-2.7, 20], [-2.2, 27], [-1.75, 32], [-1.35, 32], [-0.95, 27], [-0.45, 20]]) { let x = 454, y = 236; for (let i = 0; i < n; i++) { x += Math.cos(a) * 0.9; y += Math.sin(a) * 0.95 + (i / n) ** 3 * 0.9; const w = Math.sin((i / n) * 3.1) * 3; R(ctx, x - w - 1, y, w * 2 + 3, 1, C.g0); R(ctx, x - w, y, w, 1, C.g3); R(ctx, x, y, w + 1, 1, C.g2); } }
}
export const PROPS = [
  { id: 'counter', baseY: 119, draw: (ctx, t) => drawCounter(ctx, 14, 48, t) },
  { id: 'bench', baseY: 115, draw: drawBench },
  { id: 'ropeLeft', baseY: 137, draw: (ctx) => rope(ctx, 193) },
  { id: 'ropeRight', baseY: 137, draw: (ctx) => rope(ctx, 283) },
  { id: 'podium', baseY: 135, draw: drawPodium },
  { id: 'loungeTable', baseY: 219, draw: drawTable },
  { id: 'plantRight', baseY: 256, draw: drawPlant },
];

/* ---- light: a dim lobby with warm pools ---- */
let light;
function paintLight(ctx) {
  const base = hex('#a398c4'), pools = [[80, 60, 120, '#80683a'], [241, 60, 100, '#806040'], [340, 46, 80, '#705c50'], [430, 50, 70, '#605048'], [404, 200, 90, '#70583c'], [92, 226, 90, '#705c40'], [241, 200, 100, '#604c40']].map(([x, y, r, c]) => [x, y, r, hex(c)]);
  const im = ctx.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = [...base]; for (const [px, py, r, c] of pools) { const d = Math.hypot(x - px, (y - py) * 1.25) / r; if (d < 1) { const k = (1 - d) * (1 - d) * (1 + 2 * d) * 1.25; for (let i = 0; i < 3; i++) v[i] += c[i] * k; } }
    const o = (y * W + x) * 4; for (let i = 0; i < 3; i++) im.data[o + i] = Math.min(255, Math.floor(Math.min(255, v[i]) / 12 + bayer(x, y)) * 12); im.data[o + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
}

export function drawForeground(ctx, t = 0) {
  light ||= bake(W, H, paintLight);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(light, 0, 0); ctx.restore();
  for (let x = 40; x < 470; x += 40) { R(ctx, x - 3, 10, 7, 2, C.ink); R(ctx, x - 2, 10, 5, 1, C.y3); glow(ctx, x, 13, 11, '#ffb45a', 0.07, 3); }
}

/** One lobby per film: the same room with its own sign, posters and hall number. */
export function lobbyFor(m) {
  const others = Object.keys(POSTERS).filter((f) => f !== m.film);
  return {
    id: 'cinema-lobby', FLOOR, COLLIDERS, SPAWN, CALENDAR, EXIT, PROPS, drawForeground,
    draw(ctx, t = 0) {
      shell ||= new Map(); if (!shell.has(m.id)) shell.set(m.id, bake(W, H, (c) => paintShell(c, m.ticket.hall)));
      ctx.drawImage(shell.get(m.id), 0, 0);
      // sign over the doors
      const w = Math.max(98, m.ticket.movie.length * 6 + 12), sx = Math.round(241 - w / 2);
      box(ctx, sx, 11, w, 17, C.r2, C.r4, C.r1); R(ctx, sx + 4, 14, w - 8, 11, C.ink); R(ctx, sx + 5, 15, w - 10, 9, C.y3); centre(ctx, m.ticket.movie, 241.5, 16, C.r2);
      for (let i = 0, n = Math.floor((w - 4) / 6); i < n; i++) for (const y of [12, 26]) { const on = (i + (y > 20 ? 1 : 0) + Math.floor(t * 4)) % 3 === 0; P(ctx, sx + 4 + i * 6, y, on ? '#fffaf0' : C.y0); P(ctx, sx + 5 + i * 6, y, on ? C.y2 : C.y0); }
      // calendar
      const { x, y } = CALENDAR; line(ctx, x + 13, y - 5, x + 4, y, C.y0); line(ctx, x + 13, y - 5, x + 22, y, C.y0); box(ctx, x, y, 26, 32, C.i3, null, C.c2); R(ctx, x + 1, y + 1, 24, 9, C.r3); R(ctx, x + 1, y + 9, 24, 1, C.r1); art(ctx, ['#.#', '###', '.#.'], x + 11, y + 4, C.i3); centre(ctx, m.date.slice(8), x + 13.5, y + 13, C.m1, 2);
      // posters: this film lit up, the other two beside it
      R(ctx, 304, 13, 58, 72, C.ink); R(ctx, 305, 14, 56, 70, C.y1); R(ctx, 305, 14, 56, 1, C.y3); R(ctx, 306, 15, 54, 68, C.ink); ctx.drawImage(poster(m.film), 307, 16);
      for (let i = 0; i < 4; i++) glow(ctx, 311 + i * 14, 15, 7, '#ffdd8a', 0.12, 2);
      others.forEach((f, i) => { const X = 376 + i * 46; R(ctx, X - 2, 20, 40, 50, C.ink); R(ctx, X - 1, 21, 38, 48, C.w3); R(ctx, X, 22, 36, 46, C.ink); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.globalAlpha = 0.8; ctx.drawImage(poster(f), X + 1, 23, 34, 44); ctx.restore(); });
      // rug for this film's display, and the mat by the way out
      ellipse(ctx, 92, 227, 46, 19, C.ink); ellipse(ctx, 92, 226, 45, 18, '#283562'); ellipse(ctx, 92, 226, 42, 16, C.y0); ellipse(ctx, 92, 226, 41, 15, '#3c5288');
    },
    // older name, so a lobby can stand in for the house module as it is
    drawHouse(ctx, t) { this.draw(ctx, t); },
  };
}
