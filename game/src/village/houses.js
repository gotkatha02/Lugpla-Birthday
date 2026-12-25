// Homes of the village. Each one is a 104x132 picture: roof, two floors, a yard, and the fence on the lane.
import { RAMP as R, PAL } from '../art/palette.js';
import { rng } from '../art/draw.js';
import { sprite, tone } from '../memories/birthday/px.js';
import { flipped } from '../memories/outings/kit.js';

const INK = PAL.outline;
const ROOFS = [
  ['#3b2630', '#543640', '#6b4849', '#835c55', '#9c7264'], ['#40282c', '#5d3b3a', '#775045', '#8f6653', '#a87d64'], ['#38293a', '#4e3b4b', '#64505a', '#7c6769', '#958079'],
  ['#5a2a2c', '#7f3d35', '#a35340', '#bf6c4e', '#d88b64'], ['#253a5c', '#33527d', '#486d9b', '#648bb5', '#89abcb'],
];
const WALLS = {
  cream: ['#b99a86', '#d3b89b', '#e8d2b1', '#f6e6c9', '#fdf4df'], pink: ['#b3837f', '#cf9f96', '#e5bbae', '#f3d1c3', '#fbe4d8'], white: ['#a9a3aa', '#c6c0c0', '#dcd7d2', '#ede9e2', '#fbf8f1'],
  peach: ['#b67d62', '#d39c78', '#e9b992', '#f6d1ad', '#fde4c8'], butter: ['#b4975f', '#d1b678', '#e6d093', '#f5e4b0', '#fdf2cf'], sky: ['#7d92a6', '#9cb0be', '#b9cad3', '#d3dfe2', '#e9f0ee'],
};
const GLASS = ['#2d4358', '#44637a', '#638799', '#93b4ba', '#cfe3dc'];
export const LEAF = ['#24493f', '#35664a', '#4f8453', '#74a55e', '#a3c873'];
const BRICK = ['#6d3a3a', '#8c4d44', '#a7624f', '#bd7a60'];

function tiles(p, x0, x1, y, yRow, roof, shade) {
  p.each(x0, y, x1 - x0, 1, (x) => {
    const v = yRow % 4, u = (x + (Math.floor(yRow / 4) % 2) * 3) % 6;
    if (v === 3) return roof[0];
    return tone(roof, shade + (v === 0 ? 0.2 : 0) + (u === 0 ? -0.22 : 0), x, y, 0.8);
  });
}
// Hipped roof seen from the front: narrow ridge, wide eaves.
function hipRoof(p, cx, top, ridge, eaves, h, roof) {
  for (let j = 0; j <= h; j++) {
    const k = j / h, half = ridge + (eaves - ridge) * k;
    tiles(p, Math.round(cx - half), Math.round(cx + half), top + j, j, roof, 0.62 - k * 0.12);
  }
  for (let j = 0; j <= h; j++) { const half = ridge + (eaves - ridge) * (j / h); for (const s of [-1, 1]) { p.px(cx + s * half + (s < 0 ? 0 : -1), top + j, INK); p.px(cx + s * half + (s < 0 ? 1 : -2), top + j, s < 0 ? roof[4] : roof[1]); } }
  p.rect(cx - ridge, top - 1, ridge * 2, 1, INK); p.rect(cx - ridge, top, ridge * 2, 2, roof[4]);
  p.rect(cx - eaves, top + h, eaves * 2, 1, INK); p.rect(cx - eaves + 1, top + h + 1, eaves * 2 - 2, 2, '#f3e4d0'); p.rect(cx - eaves + 1, top + h + 2, eaves * 2 - 2, 1, '#b99a86'); p.rect(cx - eaves, top + h + 3, eaves * 2, 1, INK);
}
function wall(p, x, y, w, h, c) {
  p.rect(x, y, w, h, INK);
  p.each(x + 1, y, w - 2, h, (a, b) => tone(c.slice(1), 0.74 - (b - y < 4 ? 0.4 : 0) - ((a - x) / w) * 0.22, a, b, 0.8));
}
function windowAt(p, x, y, w, h, curtain, lit) {
  p.rect(x - 2, y - 2, w + 4, h + 4, INK); p.rect(x - 1, y - 1, w + 2, h + 2, '#fbf8f1');
  p.each(x, y, w, h, (a, b) => tone(lit ? [R.gold[2], R.gold[3], R.gold[4], R.gold[5]] : GLASS, 0.5 + ((a - x) - (b - y)) * 0.03, a, b, 0.7));
  if (curtain) for (const s of [0, 1]) for (let i = 0; i < 4; i++) p.rect(s ? x + w - 1 - i : x + i, y, 1, h - (i === 3 ? 3 : 0), curtain[(i + s) % 2 + 2]);
  p.rect(x + (w >> 1), y, 1, h, '#e8dfd2'); p.rect(x - 2, y + h + 1, w + 4, 2, '#fffaf0'); p.rect(x - 2, y + h + 3, w + 4, 1, INK);
}
function slats(p, x, y, w, h, c = ['#b9a9a6', '#ddd0c8', '#f3eae0', '#fffaf0'], behind = '#5f6b55') {
  p.rect(x, y, w, h, behind);
  for (let i = 1; i < w - 2; i += 5) { p.rect(x + i, y, 4, h, c[2]); p.rect(x + i, y, 1, h, c[3]); p.rect(x + i + 3, y, 1, h, c[1]); }
  p.rect(x, y + 3, w, 2, c[3]); p.rect(x, y + 5, w, 1, c[0]); p.rect(x, y + h - 6, w, 2, c[3]); p.rect(x, y + h - 4, w, 1, c[0]);
  p.rect(x, y - 1, w, 1, INK); p.rect(x, y, w, 1, c[3]); p.rect(x, y + h - 1, w, 1, INK);
}
function bars(p, x, y, w, h) { p.rect(x, y, w, h, '#5b6257'); for (let i = 0; i < w; i += 4) { p.rect(x + i, y, 2, h, '#8d95a0'); p.rect(x + i, y, 1, h, '#c5cbd0'); } for (const v of [0, (h >> 1) - 1, h - 3]) { p.rect(x, y + v, w, 2, '#b2b9c2'); p.rect(x, y + v + 2, w, 1, '#5b5e74'); } p.rect(x, y - 1, w, 1, INK); }
function post(p, x, y, w, h, c) { p.rect(x, y, w, h, INK); p.rect(x + 1, y + 1, w - 2, h - 1, c[3]); p.rect(x + 1, y + 1, 1, h - 1, c[4]); p.rect(x + w - 3, y + 1, 2, h - 1, c[1]); p.rect(x - 1, y - 2, w + 2, 4, INK); p.rect(x, y - 1, w, 2, '#f3eae0'); }
function lowWall(p, x, y, w, h, c) { p.rect(x, y, w, h, INK); p.each(x, y + 1, w, h - 1, (a, b) => tone(c, 0.72 - (b - y) * 0.03, a, b, 0.8)); p.rect(x, y + 1, w, 1, c[4]); }
function brickWall(p, x, y, w, h) {
  p.rect(x, y, w, h, INK);
  for (let j = 0; j < h - 1; j += 4) for (let i = -((j / 4) % 2) * 4; i < w; i += 9) { const a = Math.max(0, i), b = Math.min(w, i + 8); if (b > a) { p.rect(x + a, y + 1 + j, b - a, Math.min(3, h - 1 - j), BRICK[1 + ((i * 7 + j * 3) & 1)]); p.rect(x + a, y + 1 + j, b - a, 1, BRICK[3]); } }
}
export function leaves(p, x, y, w, h, r, flower) {
  for (let i = 0; i < w * h / 7; i++) { const a = x + r() * w, b = r(), s = 2 + r() * 1.6; p.ball(a, y + b * h, s, s * 0.8, LEAF, 0.7, 0.1 - b * 0.3); }
  if (flower) for (let i = 0; i < w * h / 26; i++) { const a = Math.round(x + r() * w), b = Math.round(y + r() * h); p.rect(a, b, 2, 2, flower[2]); p.px(a, b, flower[4]); }
}
function backOfCar(p, x, y, c) {
  p.rect(x + 3, y, 26, 9, INK); p.rect(x + 4, y + 1, 24, 7, c[3]); p.rect(x + 6, y + 2, 20, 5, GLASS[1]); p.rect(x + 7, y + 2, 7, 2, GLASS[3]);
  p.rect(x, y + 8, 32, 12, INK); p.rect(x + 1, y + 9, 30, 9, c[2]); p.rect(x + 1, y + 9, 30, 2, c[3]); p.rect(x + 2, y + 12, 5, 3, R.red[3]); p.rect(x + 25, y + 12, 5, 3, R.red[3]); p.rect(x + 11, y + 13, 10, 4, '#f5f7f4'); p.rect(x + 1, y + 17, 30, 2, c[0]);
}

const FLOWERS = [R.rose, R.gold, R.cream, ['#7a2a5e', '#a53a78', '#cc5590', '#e682aa', '#f7b6cb', '#fddbe4']];
function paintHouse(p, seed, home) {
  const r = rng(seed * 977 + 5); for (let i = 0; i < 3; i++) r();
  const pickR = r(), roof = home ? ['#5e2733', '#843a41', '#a8514f', '#c56d60', '#dd9279'] : ROOFS[pickR < 0.3 ? 0 : pickR < 0.58 ? 1 : pickR < 0.78 ? 2 : pickR < 0.95 ? 3 : 4];
  const names = Object.keys(WALLS), body = home ? WALLS.cream : WALLS[names[Math.floor(r() * names.length)]], fence = home || r() < 0.55 ? WALLS.pink : r() < 0.5 ? WALLS.white : WALLS.cream;
  const curtain = home ? R.teal : [R.cream, R.rose, R.blue, R.gold, null][Math.floor(r() * 5)], gable = r() < 0.5 ? 27 : 77;
  // yard and back garden
  p.rect(0, 0, 104, 4, INK); p.rect(0, 1, 104, 2, fence[3]); p.rect(0, 3, 104, 1, fence[0]);
  leaves(p, 2, 5, 22, 7, r); leaves(p, 80, 5, 22, 7, r, r() < 0.4 && FLOWERS[3]);
  p.rect(44, 98, 58, 32, '#b6aca5'); p.rect(14, 98, 26, 32, '#c5bcb1'); // drive and front path
  // upper floor
  wall(p, 9, 46, 86, 32, body);
  windowAt(p, 18, 55, 18, 14, curtain, home); windowAt(p, 68, 55, 18, 14, curtain, home);
  const mid = r();
  if (home || mid < 0.35) { for (let i = 0; i < 5; i++) { p.rect(43 + i * 4, 52, 3, 24, R.wood[3]); p.rect(43 + i * 4, 52, 1, 24, R.wood[5]); p.rect(46 + i * 4, 52, 1, 24, R.wood[1]); } }
  else if (mid < 0.7) windowAt(p, 47, 55, 10, 14, curtain);
  hipRoof(p, 52, 12, 24, 49, 32, roof);
  // front gable
  {
    const gx = gable, gh = 20, gy = 26;
    for (let j = 0; j <= gh; j++) { const half = Math.round(j * 1.05); p.rect(gx - half - 3, gy + j, half * 2 + 6, 1, INK); p.rect(gx - half - 2, gy + j, half * 2 + 4, 1, j < 2 ? roof[4] : roof[2]); if (j > 4) p.rect(gx - half + 2, gy + j, Math.max(1, half * 2 - 4), 1, body[j < 9 ? 2 : 3]); }
    p.rect(gx - 3, gy + 11, 6, 6, INK); p.rect(gx - 2, gy + 12, 4, 4, home ? R.rose[3] : GLASS[2]);
    if (home) { p.rect(gx - 2, gy + 12, 4, 4, R.rose[5]); p.rect(gx - 2, gy + 12, 1, 2, R.rose[2]); p.rect(gx + 1, gy + 12, 1, 2, R.rose[2]); p.rect(gx - 1, gy + 13, 2, 2, R.rose[2]); }
  }
  const extra = r();
  if (!home && extra < 0.22) { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { p.rect(gable < 50 ? 60 + i * 10 : 18 + i * 10, 20 + j * 9, 10, 9, '#9aa5c0'); p.rect((gable < 50 ? 61 : 19) + i * 10, 21 + j * 9, 8, 7, ['#26345c', '#31457a'][(i + j) % 2]); p.px((gable < 50 ? 62 : 20) + i * 10, 22 + j * 9, '#8cabd3'); } }
  // ground floor under a lean-to roof
  wall(p, 5, 80, 94, 26, body);
  p.rect(48, 84, 50, 22, INK); p.each(49, 85, 48, 21, (x, y) => tone(['#3a2f3c', '#54454f', '#6e5d63'], 0.7 - (y - 85) * 0.02, x, y)); // carport
  if (r() < 0.62 && !home) backOfCar(p, 57, 86, [R.steel, R.red, R.blue, R.cream, R.ink][Math.floor(r() * 5)]);
  else if (home) { p.rect(54, 88, 38, 1, R.wood[4]); for (let i = 0; i < 6; i++) { p.rect(56 + i * 6, 89, 4, 6 + (i % 2) * 2, [R.rose[4], R.teal[3], R.cream[3], R.blue[3]][i % 4]); } } // laundry
  p.rect(18, 84, 15, 22, INK); p.rect(19, 85, 13, 21, home ? R.teal[2] : R.wood[2]); p.rect(19, 85, 13, 1, home ? R.teal[4] : R.wood[4]); p.rect(21, 88, 9, 7, home ? R.gold[4] : GLASS[2]); p.px(29, 98, R.gold[4]);
  windowAt(p, 38, 87, 7, 10, null, home);
  for (let j = 0; j < 8; j++) tiles(p, 3 - (j >> 2), 101 + (j >> 2), 75 + j, j, roof, 0.62 - j * 0.02);
  p.rect(1, 74, 102, 1, INK); p.rect(1, 83, 102, 1, INK); p.each(5, 84, 94, 3, () => 'rgba(46,24,48,0.28)');
  if (!home && r() < 0.4 && mid >= 0.7) { p.rect(38, 60, 9, 7, INK); p.rect(39, 61, 7, 5, '#dbe0e2'); p.rect(40, 62, 4, 3, '#858b9c'); } // air conditioner
  leaves(p, 1, 100, 13, 9, r, r() < 0.5 && FLOWERS[Math.floor(r() * 4)]);
  // fence, two gates and what grows over it
  const style = home ? 0 : r(), g0 = 104;
  if (style < 0.65) slats(p, 14, g0 + 2, 26, 26); else bars(p, 14, g0 + 2, 26, 26);
  if (style < 0.5) slats(p, 48, g0 + 2, 48, 26); else bars(p, 48, g0 + 2, 48, 26);
  p.rect(71, g0 + 2, 2, 25, INK);
  p.rect(2, g0 + 6, 10, 22, INK); if (r() < 0.45) brickWall(p, 1, g0 + 12, 10, 16); else lowWall(p, 1, g0 + 12, 10, 16, fence);
  leaves(p, 1, g0 + 5, 9, 7, r, r() < 0.6 && FLOWERS[Math.floor(r() * 4)]);
  for (const x of [9, 40, 96]) post(p, x, g0, x === 96 ? 8 : 7, 28, fence);
  if (!home && r() < 0.28) leaves(p, 78, g0 - 4, 24, 13, r, FLOWERS[3]); // bougainvillea
  if (home) {
    p.rect(14, g0 + 2, 26, 26, 'rgba(255,221,138,0.18)');
    p.rect(20, g0 + 9, 14, 12, INK); p.rect(21, g0 + 10, 12, 10, R.wood[5]); // heart on our gate
    for (const [x, y, w] of [[23, 11, 3], [28, 11, 3], [22, 12, 10], [22, 13, 10], [23, 14, 8], [24, 15, 6], [25, 16, 4], [26, 17, 2]]) p.rect(x, g0 + y, w, 1, R.rose[2]);
    p.rect(42, g0 + 9, 4, 5, R.red[3]); p.rect(42, g0 + 9, 4, 1, R.red[5]); // letter box
    for (let i = 0; i < 17; i++) { const x = 4 + i * 6, y = 86 + Math.round(Math.sin(i * 1.57) * 1.5); p.rect(x, y, 2, 2, PAL.bulbs[i % 5]); }
  }
  p.rect(0, 131, 104, 1, INK);
}
export const house = (seed, home) => { const im = sprite(104, 132, (p) => paintHouse(p, seed, home)); return !home && (seed * 5) % 7 < 3 ? flipped(im) : im; };

/** Open workshop: roller door, fans, stools. */
export const workshop = () => sprite(104, 74, (p) => {
  const roof = ['#5b5e74', '#737888', '#8f96a2', '#acb3ba', '#c9cfd1'];
  for (let j = 0; j < 24; j++) p.each(0, j, 104, 1, (x) => (x % 5 === 0 ? roof[1] : tone(roof, 0.75 - j * 0.015 + (x % 5 === 1 ? 0.15 : 0), x, j, 0.6)));
  p.rect(0, 0, 104, 1, INK); p.rect(0, 23, 104, 2, INK); wall(p, 0, 25, 104, 49, WALLS.peach);
  p.rect(38, 29, 44, 45, INK); p.each(39, 30, 42, 44, (x, y) => tone(['#241c2a', '#372c38', '#4d3f48'], 0.3 + (y - 30) * 0.014, x, y)); p.rect(36, 26, 3, 48, R.red[1]); p.rect(81, 26, 3, 48, R.red[1]);
  for (let j = 0; j < 9; j++) { p.rect(39, 30 + j, 42, 1, j % 3 === 2 ? '#3f6d74' : '#5d8f92'); }
  for (let j = 0; j < 40; j += 3) for (const x of [6, 21]) { p.rect(x, 33 + j, 14, 3, '#f3eae0'); p.rect(x, 35 + j, 14, 1, '#b7a59d'); } p.rect(5, 32, 31, 1, INK); p.rect(20, 32, 1, 42, INK); p.rect(17, 50, 7, 2, '#3c3b50');
  const fan = (x, y) => { p.ell(x, y, 6, 6, INK); p.ell(x, y, 5, 5, '#b2b9c2'); p.ell(x, y, 3.5, 3.5, '#dbe0e2'); p.rect(x - 1, y - 1, 2, 2, '#5b5e74'); p.rect(x - 1, y + 6, 2, 66 - y, '#dbe0e2'); p.rect(x - 4, 71, 8, 2, '#dbe0e2'); };
  fan(50, 54); fan(73, 50); p.rect(57, 64, 9, 9, '#3f9f8f'); p.rect(57, 64, 9, 2, '#7fd0bd'); p.rect(59, 68, 5, 5, '#2b5c69'); p.rect(86, 58, 14, 15, INK); p.rect(87, 59, 12, 13, '#3c6fb0'); p.rect(87, 62, 12, 1, '#6d9ad0'); p.rect(87, 67, 12, 1, '#6d9ad0');
  p.rect(88, 36, 7, 14, INK); p.rect(89, 38, 5, 11, R.red[3]); p.rect(90, 40, 3, 4, '#fffaf0'); p.rect(0, 73, 104, 1, INK);
});

/** The café by the pool, with no name on its sign, only a croissant. */
export const cafe = () => sprite(116, 84, (p) => {
  const roof = ROOFS[3]; hipRoof(p, 58, 2, 36, 57, 26, roof); wall(p, 5, 32, 106, 52, WALLS.butter);
  for (let i = 0; i < 13; i++) { const x = 8 + i * 8, w = Math.min(8, 109 - x); p.rect(x, 45, w, 8, i % 2 ? '#fffaf0' : R.teal[2]); p.rect(x, 53, w, 2, i % 2 ? '#d6c0b0' : R.teal[1]); } p.rect(7, 44, 102, 1, INK);
  p.rect(38, 33, 40, 11, INK); p.rect(39, 34, 38, 9, R.wood[1]); p.rect(39, 34, 38, 1, R.wood[3]);
  p.map(['....ggg....', '..ghhghhg..', '.ghghhghhg.', 'gghg...ghgg', 'gg.......gg'], { g: R.gold[2], h: R.gold[4] }, 53, 36);
  for (const x of [12, 76]) { p.rect(x, 57, 28, 20, INK); p.each(x + 1, 58, 26, 18, (a, b) => tone([R.gold[2], R.gold[3], R.gold[4], R.gold[5]], 0.6 + (a - b) * 0.008 % 0.3, a, b)); p.rect(x + 14, 58, 1, 18, '#fffaf0'); p.rect(x + 4, 70, 6, 6, R.wood[2]); p.rect(x + 18, 68, 5, 8, R.wood[2]); }
  p.rect(48, 56, 20, 28, INK); p.rect(49, 57, 18, 27, R.teal[2]); p.rect(51, 59, 14, 17, R.gold[4]); p.rect(51, 59, 14, 2, R.gold[5]); p.rect(64, 72, 1, 5, R.gold[5]); p.rect(0, 83, 116, 1, INK);
});
