// The cinema: a lobby on the left and the hall with the big screen on the right.
// cinemaFor(film) returns a `place` as described in ../PLACES.md, dressed for that film.
import { C, R, P, box, line, ellipse, poly, glow, bake, rng, art, heart } from '../christmas/px.js';
import { PAL, RAMP } from '../../art/palette.js';
import { bayer, hex } from '../../art/draw.js';
import { FILMS, FW, FH } from './films.js';
import { corn } from './scene.js';
import { centre } from './font.js';

const W = 720, H = 270, HALL = 472; // the hall starts at this wall
const FLOOR = { x: 16, y: 102, w: 688, h: 156 };
const SPAWN = { x: 228, y: 176, dir: 'down', partner: { x: 254, y: 176, dir: 'down' } };
const EXIT = { x: 202, y: 34, w: 78, h: 62 };
export const SCREEN = { x: 494, y: 8, w: 206, h: 88 };
export const SEATS = { x: 562, y: 196, w: 74, h: 38 };
const COLLIDERS = [
  { id: 'counter', x: 14, y: 96, w: 140, h: 24 },
  { id: 'ropeLeft', x: 193, y: 104, w: 6, h: 34 },
  { id: 'ropeRight', x: 283, y: 104, w: 6, h: 34 },
  { id: 'podium', x: 306, y: 124, w: 32, h: 12 },
  { id: 'loungeTable', x: 374, y: 200, w: 60, h: 20 },
  { id: 'bench', x: 384, y: 100, w: 70, h: 16 },
  { id: 'plant', x: 444, y: 242, w: 20, h: 14 },
  { id: 'wallUpper', x: HALL, y: 96, w: 12, h: 52 },
  { id: 'wallLower', x: HALL, y: 214, w: 12, h: 48 },
  { id: 'rowA', x: 522, y: 132, w: 154, h: 12 },
  { id: 'rowB', x: 522, y: 170, w: 154, h: 12 },
  { id: 'ourSeats', x: SEATS.x, y: 220, w: SEATS.w, h: 14 },
];

// What changes from film to film: walls, carpet, the street outside and the mood of the light.
const LOOKS = {
  residentEvil: { wall: ['#243352', '#1b2742', '#33476c', '#5b7bb0'], floor: ['#27324f', '#35456a', '#2e3b5c'], street: ['#a9d1e6', '#d9ebec', '#93a9c4', '#6f86a8'], base: '#a0aac8', flicker: true },
  inherit: { wall: ['#4a2530', '#381a28', '#64343a', '#d9963f'], floor: ['#5f2a2c', '#7d3c34', '#6b3230'], street: ['#5e3063', '#e08a92', '#4a2f58', '#33203f'], base: '#b8988e', lanterns: true },
  doomsday: { wall: ['#1d3a3c', '#142a30', '#2a5450', '#58a04a'], floor: ['#22343c', '#31504e', '#294244'], street: ['#1d2448', '#445686', '#2a2f5c', '#191d3e'], base: '#98aebc', banners: true },
};

/* ---- shell ---- */
let shell;
function paintShell(ctx, L) {
  // carpet: deep red with a gold lattice
  R(ctx, 0, 0, W, H, C.m0); R(ctx, 8, 96, 704, 166, L.floor[0]);
  for (let y = 96; y < 262; y++) for (let x = 8; x < 472; x++) {
    const u = (x + y * 2) % 32, v = (x - y * 2 + 640) % 32;
    if (u === 0 || v === 0) P(ctx, x, y, L.floor[1]); else if ((x * 7 + y * 13) % 29 === 0) P(ctx, x, y, L.floor[2]);
  }
  for (let j = 0; j < 12; j++) for (let i = 0; i < 16; i++) { const x = 8 + i * 32 + (j % 2) * 16, y = 104 + j * 16 - 8; if (x > 10 && x < 468 && y > 98 && y < 258) { R(ctx, x - 1, y, 3, 1, C.y0); R(ctx, x, y - 1, 1, 3, C.y0); P(ctx, x, y, C.y2); } }
  // runner from the doors to the front mat
  R(ctx, 208, 96, 66, 166, '#4f1830'); R(ctx, 209, 96, 64, 166, '#ad2f3f'); R(ctx, 211, 96, 1, 166, C.y1); R(ctx, 270, 96, 1, 166, C.y1); for (let y = 98; y < 262; y += 3) R(ctx, 213, y, 56, 1, '#a02a3b');
  // wall
  R(ctx, 8, 6, 464, 90, L.wall[0]);
  for (let x = 8; x < 472; x += 16) { R(ctx, x, 6, 1, 64, L.wall[1]); R(ctx, x + 1, 6, 1, 64, L.wall[2]); for (let y = 22 + ((x / 16) | 0) % 2 * 10; y < 66; y += 20) { P(ctx, x + 8, y - 1, L.wall[3]); R(ctx, x + 7, y, 3, 1, L.wall[3]); P(ctx, x + 8, y + 1, L.wall[3]); } }
  R(ctx, 8, 70, 464, 26, '#3f2530'); R(ctx, 8, 70, 464, 2, C.y1); R(ctx, 8, 72, 464, 1, C.w0); for (let x = 12; x < 468; x += 24) { R(ctx, x, 75, 20, 16, '#5f3836'); R(ctx, x, 75, 20, 1, '#2e2036'); R(ctx, x + 1, 90, 19, 1, '#85503f'); } R(ctx, 8, 94, 464, 2, C.ink);
  R(ctx, 8, 6, 464, 4, C.y0); R(ctx, 8, 6, 464, 1, C.y2); R(ctx, 8, 10, 464, 1, C.ink);
  // frame of the picture
  R(ctx, 0, 0, W, 6, C.m0); R(ctx, 0, 262, W, 8, C.m0); R(ctx, 0, 0, 8, H, C.m0); R(ctx, W - 8, 0, 8, H, C.m0); R(ctx, 7, 5, W - 14, 1, C.m2); R(ctx, 7, 262, W - 14, 1, C.m2);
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
  // glass doors to the street
  R(ctx, 194, 28, 94, 68, C.ink); R(ctx, 196, 30, 90, 66, C.y0); R(ctx, 196, 30, 90, 1, C.y3); R(ctx, 196, 30, 1, 66, C.y2); R(ctx, 201, 35, 80, 61, C.ink);
  const [s0, s1, b0, b1] = L.street; R(ctx, 202, 36, 78, 60, s0); for (let y = 52; y < 74; y++) for (let x = 202; x < 280; x++) if (bayer(x, y) < (y - 52) / 22) P(ctx, x, y, s1);
  const r = rng(7); for (let x = 202; x < 280; x += 9) { const h = 14 + r() * 24; R(ctx, x, 86 - h, Math.min(8, 280 - x), h, x % 2 ? b0 : b1); for (let y = 89 - h; y < 82; y += 5) for (const k of [2, 5]) if (x + k < 279 && r() > 0.45) R(ctx, x + k, y, 1, 2, '#ffdd8a'); }
  R(ctx, 202, 86, 78, 10, b1); R(ctx, 202, 86, 78, 1, s1);
  ctx.save(); ctx.globalAlpha = 0.22; for (const x of [222, 262]) { line(ctx, x, 38, x - 14, 92, '#fffaf0', 4); line(ctx, x + 8, 38, x - 6, 92, '#fffaf0'); } ctx.restore();
  for (const x of [202, 278]) R(ctx, x, 36, 2, 60, C.y1); R(ctx, 239, 36, 4, 60, C.ink); R(ctx, 240, 36, 1, 60, C.y2); R(ctx, 202, 90, 78, 6, C.y0); R(ctx, 202, 90, 78, 1, C.y2);
  for (const x of [233, 246]) { R(ctx, x, 60, 3, 16, C.ink); R(ctx, x + 1, 61, 1, 14, C.y3); }
  box(ctx, 220, 13, 42, 13, '#28504a', '#5b9661', '#1c3336'); centre(ctx, 'EXIT', 241.5, 16, '#c3f0a0');
  // the hall: dark walls, screen frame, stepped floor with aisle lights
  R(ctx, HALL, 6, 240, 90, '#1c1024'); for (let x = HALL + 12; x < 712; x += 14) { R(ctx, x, 6, 1, 84, '#2a1630'); } R(ctx, HALL, 92, 240, 4, C.ink); R(ctx, HALL, 92, 240, 1, '#5a3348');
  R(ctx, HALL, 96, 240, 166, '#2a1a34'); for (let y = 96; y < 262; y++) for (let x = HALL; x < 712; x++) if ((x * 11 + y * 17) % 31 === 0) P(ctx, x, y, '#38243f');
  for (const y of [148, 186, 238]) { R(ctx, 514, y, 170, 2, '#180d20'); R(ctx, 514, y, 170, 1, '#4a3050'); }
  for (let y = 104; y < 258; y += 12) for (const x of [512, 686]) { R(ctx, x, y, 2, 2, C.y2); glow(ctx, x + 1, y + 1, 6, '#ffb45a', 0.12, 2); }
  // the wall between them, with a curtained opening
  for (const [y, h] of [[6, 142], [214, 48]]) { R(ctx, HALL - 1, y, 14, h, C.ink); R(ctx, HALL, y, 12, h, L.wall[1]); R(ctx, HALL, y, 3, h, L.wall[2]); R(ctx, HALL + 9, y, 3, h, '#140a1b'); }
  R(ctx, HALL - 1, 138, 14, 10, C.ink); R(ctx, HALL, 139, 12, 8, C.y0); R(ctx, HALL, 139, 12, 1, C.y3); R(ctx, HALL - 1, 214, 14, 5, C.ink); R(ctx, HALL, 215, 12, 3, C.y0); R(ctx, HALL, 215, 12, 1, C.y3);
  R(ctx, HALL - 14, 148, 44, 66, '#4f1830'); R(ctx, HALL - 13, 149, 42, 64, '#ad2f3f'); for (let y = 151; y < 212; y += 3) R(ctx, HALL - 11, y, 38, 1, '#a02a3b'); R(ctx, HALL - 13, 150, 42, 1, C.y1); R(ctx, HALL - 13, 211, 42, 1, C.y1);
  if (L.lanterns) for (const x of [160, 188, 296]) { line(ctx, x, 10, x, 20, C.ink); ellipse(ctx, x, 27, 6, 7, C.ink); ellipse(ctx, x, 27, 5, 6, '#d9603a'); ellipse(ctx, x - 1, 26, 2, 5, '#ffb45a'); R(ctx, x - 3, 20, 7, 2, C.y1); R(ctx, x - 3, 33, 7, 2, C.y1); line(ctx, x, 35, x, 39, C.r3); }
  if (L.banners) for (const x of [180, 296]) { poly(ctx, [[x - 7, 34], [x + 8, 34], [x + 8, 66], [x, 60], [x - 7, 66]], C.ink); poly(ctx, [[x - 6, 35], [x + 7, 35], [x + 7, 63], [x, 58], [x - 6, 63]], '#2c6f42'); art(ctx, ['...#...', '..###..', '#######', '.#####.', '.##.##.', '.#...#.'], x - 3, 42, C.y2); R(ctx, x - 8, 33, 17, 2, C.y1); }
  if (L.flicker) { // yellow tape and a warning sign
    for (const [x0, y0, x1, y1] of [[156, 40, 194, 52], [288, 50, 303, 44]]) { line(ctx, x0, y0, x1, y1, C.ink, 5); line(ctx, x0, y0 + 1, x1, y1 + 1, C.y1, 3); for (let i = 3; i < x1 - x0; i += 6) R(ctx, x0 + i, y0 + 1 + ((y1 - y0) * i) / (x1 - x0), 2, 3, C.ink); }
  }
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
function drawCounter(ctx, x, y, t) {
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
  shadow(ctx, 419, 116, 37, 3); R(ctx, 384, 92, 70, 23, C.ink); R(ctx, 385, 93, 68, 10, C.b3); R(ctx, 385, 93, 68, 2, C.pink); R(ctx, 385, 103, 68, 7, C.b2); for (let x = 398; x < 450; x += 13) { P(ctx, x, 98, C.b0); R(ctx, x + 6, 103, 1, 7, C.b0); } R(ctx, 385, 110, 68, 1, C.y0); for (const x of [387, 447]) R(ctx, x, 111, 4, 5, C.ink);
}
function drawPodium(ctx) {
  shadow(ctx, 322, 135, 18, 2); R(ctx, 306, 112, 32, 24, C.ink); R(ctx, 307, 113, 30, 22, C.w2); R(ctx, 307, 113, 30, 1, C.w5); R(ctx, 310, 117, 24, 14, C.w1); R(ctx, 311, 118, 22, 12, C.w3); art(ctx, heart, 319, 121, C.y2);
  R(ctx, 303, 108, 38, 6, C.ink); R(ctx, 304, 109, 36, 4, C.w4); R(ctx, 304, 109, 36, 1, C.w5);
}
function drawPlant(ctx) {
  shadow(ctx, 454, 255, 14, 3); poly(ctx, [[444, 236], [465, 236], [461, 256], [448, 256]], C.ink); poly(ctx, [[446, 237], [463, 237], [460, 255], [449, 255]], C.y0); R(ctx, 446, 237, 17, 2, C.y2);
  for (const [a, n] of [[-2.7, 20], [-2.2, 27], [-1.75, 32], [-1.35, 32], [-0.95, 27], [-0.45, 20]]) { let x = 454, y = 236; for (let i = 0; i < n; i++) { x += Math.cos(a) * 0.9; y += Math.sin(a) * 0.95 + (i / n) ** 3 * 0.9; const w = Math.sin((i / n) * 3.1) * 3; R(ctx, x - w - 1, y, w * 2 + 3, 1, C.g0); R(ctx, x - w, y, w, 1, C.g3); R(ctx, x, y, w + 1, 1, C.g2); } }
}
// theatre seats from behind, in two rows, and the wide one at the back for two
let seat;
function drawRow(ctx, y) {
  seat ||= bake(20, 30, (c) => { ellipse(c, 10, 28, 9, 2, '#120812'); R(c, 1, 2, 17, 24, C.ink); R(c, 2, 1, 15, 1, C.ink); R(c, 2, 2, 15, 18, '#8e2538'); R(c, 2, 2, 15, 2, '#c23a42'); R(c, 5, 6, 9, 11, '#7d2138'); R(c, 2, 20, 15, 5, '#4f1830'); R(c, 0, 14, 2, 9, C.ink); R(c, 17, 14, 2, 9, C.ink); R(c, 4, 26, 3, 3, C.ink); R(c, 12, 26, 3, 3, C.ink); });
  for (let i = 0; i < 8; i++) ctx.drawImage(seat, 521 + i * 19, y - 28);
}
function drawOurSeats(ctx) {
  const { x, y, w } = SEATS; shadow(ctx, x + w / 2, y + 37, w / 2, 3);
  box(ctx, x + 3, y, w - 6, 32, C.b3, C.pink, C.b1); R(ctx, x + 4, y + 1, w - 8, 3, '#e88b92'); R(ctx, x + w / 2 - 1, y + 5, 1, 26, C.b1); for (const k of [18, w - 19]) art(ctx, heart, x + k - 3, y + 11, C.c4); R(ctx, x + 4, y + 25, w - 8, 6, C.b1);
  for (const k of [0, w - 9]) { box(ctx, x + k, y + 11, 9, 24, C.b2, C.pink, C.b0); } R(ctx, x + 8, y + 32, 4, 5, C.ink); R(ctx, x + w - 12, y + 32, 4, 5, C.ink);
}
const PROPS = [
  { id: 'counter', baseY: 119, draw: (ctx, t) => drawCounter(ctx, 14, 48, t) },
  { id: 'bench', baseY: 115, draw: drawBench },
  { id: 'ropeLeft', baseY: 137, draw: (ctx) => rope(ctx, 193) },
  { id: 'ropeRight', baseY: 137, draw: (ctx) => rope(ctx, 283) },
  { id: 'podium', baseY: 135, draw: drawPodium },
  { id: 'loungeTable', baseY: 219, draw: drawTable },
  { id: 'plant', baseY: 256, draw: drawPlant },
  { id: 'rowA', baseY: 144, draw: (ctx) => drawRow(ctx, 144) },
  { id: 'rowB', baseY: 182, draw: (ctx) => drawRow(ctx, 182) },
  { id: 'ourSeats', baseY: 234, draw: drawOurSeats },
];

/* ---- light: a dim lobby with warm pools, a darker hall lit by its screen ---- */
function paintLight(ctx, L, glowColor) {
  const lobby = hex(L.base), hall = hex('#8c7fb2'), g = hex(glowColor).map((v) => v * 0.8);
  const pools = [[80, 60, 120, '#80683a'], [241, 60, 100, '#806040'], [340, 46, 80, '#705c50'], [430, 50, 70, '#605048'], [404, 200, 90, '#70583c'], [92, 226, 90, '#705c40'], [241, 200, 100, '#604c40'], [599, 214, 60, '#6a4a40']].map(([x, y, r, c]) => [x, y, r, hex(c)]);
  pools.push([597, 52, 120, g], [597, 52, 70, g], [530, 52, 60, g], [664, 52, 60, g]);
  const im = ctx.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = [...(x < HALL + 12 ? lobby : hall)];
    for (const [px, py, r, c] of pools) { if ((px > HALL) !== (x > HALL + 12)) continue; const d = Math.hypot(x - px, (y - py) * 1.25) / r; if (d < 1) { const k = (1 - d) * (1 - d) * (1 + 2 * d) * 1.25; for (let i = 0; i < 3; i++) v[i] += c[i] * k; } }
    const o = (y * W + x) * 4; for (let i = 0; i < 3; i++) im.data[o + i] = Math.min(255, Math.floor(Math.min(255, v[i]) / 12 + bayer(x, y)) * 12); im.data[o + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
}

export function cinemaFor(m) {
  const L = LOOKS[m.film], others = Object.keys(POSTERS).filter((f) => f !== m.film);
  let shell, light, frame, frameNo = -1;
  return {
    name: 'โรงหนัง', width: W, FLOOR, COLLIDERS, SPAWN, EXIT, PROPS,
    draw(ctx, t = 0) {
      shell ||= bake(W, H, (c) => paintShell(c, L)); ctx.drawImage(shell, 0, 0);
      // name of the film over the way into the hall
      const w = 122, sx = 346; box(ctx, sx, 11, w, 17, C.r2, C.r4, C.r1); R(ctx, sx + 4, 14, w - 8, 11, C.ink); R(ctx, sx + 5, 15, w - 10, 9, C.y3); centre(ctx, m.ticket.movie, sx + w / 2 + 0.5, 16, C.r2);
      for (let i = 0; i < 19; i++) for (const y of [12, 26]) { const on = (i + (y > 20 ? 1 : 0) + Math.floor(t * 4)) % 3 === 0; P(ctx, sx + 5 + i * 6, y, on ? '#fffaf0' : C.y0); P(ctx, sx + 6 + i * 6, y, on ? C.y2 : C.y0); }
      // posters: this film lit up, the other two beside it
      R(ctx, 304, 31, 40, 54, C.ink); R(ctx, 305, 32, 38, 52, C.y1); R(ctx, 305, 32, 38, 1, C.y3); R(ctx, 306, 33, 36, 50, C.ink); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(poster(m.film), 307, 34, 34, 48); others.forEach((f, i) => { const X = 368 + i * 46; R(ctx, X - 2, 33, 40, 50, C.ink); R(ctx, X - 1, 34, 38, 48, C.w3); R(ctx, X, 35, 36, 46, C.ink); ctx.globalAlpha = 0.75; ctx.drawImage(poster(f), X + 1, 36, 34, 44); ctx.globalAlpha = 1; }); ctx.restore();
      // round rug for this film's display
      ellipse(ctx, 92, 227, 46, 19, C.ink); ellipse(ctx, 92, 226, 45, 18, L.wall[0]); ellipse(ctx, 92, 226, 42, 16, C.y0); ellipse(ctx, 92, 226, 41, 15, L.wall[2]);
      // the film is already running; ten pictures a second is plenty at this size
      frame ||= bake(FW, FH, () => {}); const n = Math.floor(t * 10); if (n !== frameNo) { frameNo = n; FILMS[m.film](frame.getContext('2d'), n / 10, null); }
      const S = SCREEN; R(ctx, S.x - 2, S.y - 1, S.w + 4, S.h, C.ink); R(ctx, S.x - 1, S.y, S.w + 2, 1, '#5a3348'); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(frame, S.x + 3, S.y + 1, 200, 84); ctx.restore();
      for (const s of [0, 1]) for (let i = 0; i < 9; i++) R(ctx, s ? 711 - i : HALL + 13 + i, 7, 1, 88, ['#4f1830', '#8e2538', '#c23a42', '#8e2538'][i % 4]);
    },
    drawForeground(ctx, t = 0) {
      light ||= bake(W, H, (c) => paintLight(c, L, m.light));
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(light, 0, 0); ctx.globalCompositeOperation = 'source-over';
      if (L.flicker && Math.sin(t * 11) * Math.sin(t * 1.9) > 0.8) { ctx.globalAlpha = 0.16; R(ctx, 8, 6, HALL - 8, 256, '#0b1026'); ctx.globalAlpha = 1; }
      for (let x = 40; x < 470; x += 40) { R(ctx, x - 3, 10, 7, 2, C.ink); R(ctx, x - 2, 10, 5, 1, C.y3); glow(ctx, x, 13, 11, '#ffb45a', 0.07, 3); }
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.045 + 0.012 * Math.sin(t * 5) * Math.sin(t * 1.7); for (const y of [126, 150, 172, 190]) poly(ctx, [[500, 96], [694, 96], [694 + (y - 96) / 9, y], [500 - (y - 96) / 9, y]], m.light); ctx.restore();
    },
  };
}
