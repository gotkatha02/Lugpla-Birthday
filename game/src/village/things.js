// Everything that stands in the village: trees, poles, cars, benches, the bridge rails and the gate.
import { RAMP as R, PAL } from '../art/palette.js';
import { rng } from '../art/draw.js';
import { sprite, shadow, tone } from '../memories/birthday/px.js';
import { crown, flipped } from '../memories/outings/kit.js';
import { LEAF, leaves } from './houses.js';

const INK = PAL.outline;
const DEEP = ['#1f4040', '#2b5748', '#3f744f', '#5f9456', '#88b566'], FRESH = ['#2c5a48', '#417850', '#609a57', '#87ba63', '#b3d67b'];
const FLAME = ['#8f2f33', '#bb4438', '#dd6340', '#f2874e', '#fbb270'], TRUNK = ['#4a3038', '#6b4a47', '#8b6656', '#a98468'];
const CEMENT = ['#6c6670', '#8b858b', '#a8a29f', '#c4bdb4', '#ddd6ca'];

const trunk = (p, x, y0, y1, w, lean = 0) => { for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0), a = Math.round(x + lean * (1 - k) - w / 2 - (k > 0.85 ? 1 : 0)), b = w + (k > 0.85 ? 2 : 0); for (let i = 0; i < b; i++) p.px(a + i, y, tone(TRUNK, 0.85 - (i / b) * 0.7, a + i, y, 0.8)); } };
const TREE = {
  mango: (seed) => sprite(66, 78, (p) => { trunk(p, 33, 50, 77, 7); crown(p, 33, 33, 22, 20, DEEP, 70, seed, 8); const r = rng(seed); for (let i = 0; i < 9; i++) { const x = 14 + r() * 38, y = 30 + r() * 22; p.ell(x, y, 1.6, 2.2, i % 3 ? '#c3da8f' : '#f3bd58'); } p.outline(); }),
  rain: (seed) => sprite(112, 92, (p) => { trunk(p, 56, 44, 91, 9); p.line(56, 58, 30, 40, TRUNK[1], 4); p.line(56, 56, 84, 38, TRUNK[2], 4); crown(p, 56, 30, 44, 17, LEAF, 120, seed, 9); const r = rng(seed); for (let i = 0; i < 26; i++) p.rect(14 + r() * 84, 12 + r() * 32, 2, 1, R.rose[4]); p.outline(); }),
  flame: (seed) => sprite(72, 74, (p) => { trunk(p, 36, 42, 73, 6, 2); crown(p, 36, 28, 26, 14, FRESH, 50, seed, 7); crown(p, 36, 25, 25, 12, FLAME, 44, seed + 3, 5); p.outline(); }),
  plumeria: (seed) => sprite(48, 54, (p) => { trunk(p, 24, 32, 53, 4); p.line(24, 40, 12, 26, TRUNK[2], 2); p.line(24, 38, 36, 24, TRUNK[2], 2); crown(p, 24, 22, 15, 11, FRESH, 34, seed, 6); const r = rng(seed); for (let i = 0; i < 17; i++) { const x = Math.round(7 + r() * 33), y = Math.round(8 + r() * 26); p.rect(x - 1, y, 3, 1, '#fffaf0'); p.rect(x, y - 1, 1, 3, '#fffaf0'); p.px(x, y, R.gold[3]); } p.outline(); }),
  palm: () => sprite(64, 84, (p) => { for (let y = 26; y < 83; y++) { const x = 32 + Math.round(Math.sin((y - 26) * 0.03) * 4); p.rect(x - 2, y, 5, 1, y % 4 ? TRUNK[2] : TRUNK[1]); p.px(x - 2, y, TRUNK[3]); } for (const [a, b, c] of [[-28, 10, 1], [28, 8, 1], [-22, -12, 3], [22, -14, 3], [-14, 24, 0], [15, 24, 0], [-2, -22, 3], [30, -3, 2], [-30, -2, 2]]) { p.curve(32, 27, 32 + a * 0.5, 27 + b * 0.5 - 12, 32 + a, 27 + b, FRESH[c], 3); for (let i = 3; i < 10; i++) { const k = i / 10, m = 1 - k, x = m * m * 32 + 2 * m * k * (32 + a * 0.5) + k * k * (32 + a), y = m * m * 27 + 2 * m * k * (15 + b * 0.5) + k * k * (27 + b); p.line(x, y, x + a * 0.06, y + 6, FRESH[Math.max(0, c - (i % 2))], 1); } } p.ball(29, 31, 3, 3, R.wood); p.ball(35, 32, 3, 3, R.wood); p.outline(); }),
};
const PAINT = { steel: ['#3c3b50', '#858b9c', '#b2b9c2', '#dbe0e2', '#f5f7f4'], red: R.red.slice(1), cream: R.cream, teal: R.teal.slice(1), gold: R.gold.slice(1), blue: R.blue.slice(1) };
const car = (c, heart) => sprite(66, 32, (p) => {
  const C = PAINT[c];
  for (let y = 2; y < 13; y++) { const a = 19 - (y - 2) * 0.9, b = 44 + (y - 2) * 0.8; p.rect(a, y, b - a, 1, y < 4 ? C[4] : C[2]); if (y > 4) { p.rect(a + 3, y, 31 - a - 2, 1, y < 8 ? '#93b4ba' : '#638799'); p.rect(33, y, b - 36, 1, y < 8 ? '#93b4ba' : '#638799'); } }
  p.each(3, 12, 60, 13, (x, y) => (y > 21 && (x < 4 || x > 61) ? null : tone(C.slice(1), 0.95 - (y - 12) * 0.055, x, y, 0.7)));
  p.rect(3, 13, 60, 1, C[4]); p.rect(3, 22, 60, 2, C[0]); p.rect(32, 13, 1, 9, C[1]); p.rect(25, 15, 4, 1, C[0]); p.rect(39, 15, 4, 1, C[0]); p.rect(3, 15, 3, 3, R.red[3]); p.rect(60, 15, 3, 3, R.gold[5]);
  for (const x of [15, 50]) { p.ell(x, 24, 6, 6, INK); p.ell(x, 24, 3, 3, '#b2b9c2'); p.px(x, 24, INK); }
  if (heart) { p.rect(17, 15, 2, 2, R.rose[4]); p.rect(20, 15, 2, 2, R.rose[4]); p.rect(17, 16, 5, 2, R.rose[4]); p.rect(18, 18, 3, 1, R.rose[4]); p.px(19, 19, R.rose[4]); }
  p.outline(INK);
});
const bike = () => sprite(36, 26, (p) => { for (const x of [7, 28]) { p.ell(x, 19, 6, 6, INK); p.ell(x, 19, 4, 4, '#b7a59d'); p.ell(x, 19, 1, 1, INK); } p.line(7, 18, 14, 10, R.teal[2], 2); p.line(14, 11, 23, 11, R.teal[3], 2); p.line(23, 11, 28, 18, '#858b9c', 2); p.rect(11, 14, 13, 5, R.teal[2]); p.rect(6, 9, 12, 3, INK); p.rect(24, 4, 2, 8, '#858b9c'); p.rect(21, 3, 7, 2, INK); p.rect(25, 7, 8, 6, R.wood[4]); p.rect(25, 9, 8, 1, R.wood[2]); p.outline(INK); });
const bench = () => sprite(38, 24, (p) => { for (let i = 0; i < 3; i++) { p.rect(2, 3 + i * 4, 34, 3, R.wood[4]); p.rect(2, 3 + i * 4, 34, 1, R.wood[5]); } p.rect(1, 15, 36, 3, R.wood[3]); p.rect(1, 15, 36, 1, R.wood[5]); for (const x of [4, 31]) p.rect(x, 18, 3, 5, '#5b5e74'); p.outline(INK); });
const planter = (seed) => sprite(30, 36, (p) => { const r = rng(seed); for (let i = 0; i < 7; i++) p.curve(15, 18, 15 + (r() - 0.5) * 12, 6, 4 + r() * 22, 3 + r() * 10, LEAF[1 + i % 3], 2); leaves(p, 6, 6, 18, 9, r, i2(r())); p.each(3, 17, 24, 17, (x, y) => tone(CEMENT, 0.75 - (x - 3) * 0.02 - (r() < 0.12 ? 0.25 : 0), x, y, 0.8)); p.rect(1, 15, 28, 4, CEMENT[3]); p.rect(1, 15, 28, 1, CEMENT[4]); p.rect(1, 19, 28, 1, CEMENT[0]); p.outline(INK); });
const i2 = (v) => (v < 0.5 ? R.rose : null);
const pole = () => sprite(26, 100, (p) => { p.rect(11, 4, 4, 95, CEMENT[3]); p.rect(11, 4, 1, 95, CEMENT[4]); p.rect(14, 4, 1, 95, CEMENT[1]); for (const y of [8, 16]) { p.rect(3, y, 20, 2, CEMENT[2]); for (const x of [4, 12, 20]) p.rect(x, y - 3, 2, 3, R.wood[2]); } p.rect(9, 24, 8, 9, '#858b9c'); p.rect(9, 24, 8, 1, '#dbe0e2'); p.rect(3, 38, 9, 2, '#858b9c'); p.rect(0, 40, 7, 3, '#5b5e74'); p.rect(1, 42, 5, 2, R.gold[5]); p.rect(11, 82, 4, 6, R.gold[3]); p.rect(11, 84, 4, 2, INK); p.outline(INK); });
const lamp = () => sprite(16, 56, (p) => { p.rect(7, 12, 2, 43, '#3f5d5c'); p.rect(7, 12, 1, 43, '#66aca2'); p.rect(5, 52, 6, 3, '#2b5c69'); p.rect(4, 3, 8, 9, R.gold[5]); p.rect(4, 3, 8, 1, '#2b5c69'); p.rect(3, 1, 10, 2, '#2b5c69'); p.rect(5, 11, 6, 2, '#2b5c69'); p.outline(INK); });
const board = () => sprite(38, 36, (p) => { p.rect(6, 6, 3, 29, R.wood[2]); p.rect(29, 6, 3, 29, R.wood[2]); p.rect(2, 4, 34, 20, R.wood[3]); p.rect(4, 6, 30, 16, '#d9e6b0'); p.rect(4, 12, 30, 2, '#b6aca5'); p.rect(20, 6, 3, 16, '#b6aca5'); p.rect(4, 18, 30, 2, '#66aca2'); for (const x of [6, 11, 26, 30]) p.rect(x, 8, 3, 3, R.wood[2]); p.rect(12, 15, 2, 2, R.red[3]); for (let j = 0; j < 4; j++) p.rect(4 - j, j, 30 + j * 2, 1, R.red[3]); p.outline(INK); });
const cart = () => sprite(48, 56, (p) => { p.rect(23, 14, 2, 24, '#858b9c'); for (let y = 0; y < 12; y++) { const h = Math.round(6 + y * 1.5); p.each(24 - h, 2 + y, h * 2, 1, (x) => (Math.floor((x - 24) / (3 + y * 0.35) + 20) % 2 ? '#fffaf0' : R.rose[3])); } p.rect(7, 32, 32, 15, '#fffaf0'); p.rect(7, 32, 32, 2, R.rose[4]); p.rect(7, 43, 32, 3, R.teal[3]); p.rect(9, 28, 26, 4, '#dbe0e2'); p.rect(19, 36, 5, 4, R.rose[4]); p.rect(20, 40, 3, 3, R.wood[4]); p.rect(20, 34, 3, 2, '#fffaf0'); for (const x of [13, 33]) { p.ell(x, 49, 5, 5, INK); p.ell(x, 49, 3, 3, '#b2b9c2'); } p.rect(39, 33, 6, 2, '#858b9c'); p.outline(INK); });
const sala = () => sprite(92, 78, (p) => { p.rect(8, 58, 76, 18, CEMENT[3]); p.rect(8, 58, 76, 2, CEMENT[4]); p.rect(8, 70, 76, 6, CEMENT[1]); p.rect(14, 36, 64, 22, '#4f8453'); p.rect(14, 46, 64, 3, R.wood[4]); p.rect(14, 52, 64, 6, R.wood[3]); for (let x = 18; x < 78; x += 8) p.rect(x, 46, 2, 8, R.wood[2]); for (const x of [12, 76]) { p.rect(x, 32, 5, 42, R.wood[4]); p.rect(x, 32, 1, 42, R.wood[6]); p.rect(x + 4, 32, 1, 42, R.wood[2]); } const T = ['#5a2a2c', '#7f3d35', '#a35340', '#bf6c4e', '#d88b64']; for (let j = 0; j < 30; j++) { const h = 7 + j * 1.25 + (j > 15 ? 2 : 0); p.each(46 - h, 4 + j, h * 2, 1, (x) => (j % 4 === 3 || j === 15 ? T[0] : tone(T, 0.72 - Math.abs(x - 46) * 0.004, x, j, 0.8))); } p.rect(45, 0, 2, 5, R.gold[3]); p.outline(INK); });
const swings = () => sprite(60, 46, (p) => { p.line(6, 45, 11, 3, R.blue[3], 2); p.line(16, 45, 11, 3, R.blue[2], 2); p.line(44, 45, 49, 3, R.blue[3], 2); p.line(54, 45, 49, 3, R.blue[2], 2); p.rect(9, 2, 42, 2, R.red[3]); for (const x of [18, 34]) { p.rect(x, 4, 1, 28, '#858b9c'); p.rect(x + 8, 4, 1, 28, '#858b9c'); p.rect(x - 1, 32, 11, 3, R.gold[3]); } p.outline(INK); });
const slide = () => sprite(52, 44, (p) => { for (const x of [34, 46]) p.rect(x, 8, 2, 35, R.blue[3]); for (let y = 14; y < 42; y += 6) p.rect(35, y, 12, 2, R.gold[3]); p.rect(32, 10, 17, 3, R.teal[3]); for (let i = 0; i < 30; i++) { p.rect(32 - i, 11 + i, 5, 4, R.rose[3]); p.rect(32 - i, 11 + i, 4, 1, R.rose[5]); } p.rect(0, 40, 6, 3, R.rose[3]); p.outline(INK); });
const table = () => sprite(40, 40, (p) => { p.rect(19, 12, 2, 20, '#dbe0e2'); for (let y = 0; y < 9; y++) { const h = 4 + y * 1.8; p.each(20 - h, 2 + y, h * 2, 1, (x) => (Math.floor((x - 20) / (2 + y * 0.6) + 20) % 2 ? '#fffaf0' : R.teal[3])); } p.ell(20, 30, 10, 3, R.wood[5]); p.rect(19, 32, 2, 6, R.wood[2]); p.rect(14, 27, 3, 3, '#fffaf0'); p.rect(23, 27, 4, 2, R.gold[2]); for (const x of [3, 31]) { p.rect(x, 29, 6, 2, R.wood[4]); p.rect(x, 31, 1, 6, R.wood[2]); p.rect(x + 5, 31, 1, 6, R.wood[2]); p.rect(x === 3 ? 3 : 36, 20, 1, 10, R.wood[4]); } p.outline(INK); });
const isle = () => sprite(60, 74, (p) => { p.rect(28, 34, 4, 26, TRUNK[2]); crown(p, 30, 24, 15, 13, FRESH, 40, 8, 6); const r = rng(6); p.each(12, 56, 36, 13, (x, y) => tone(CEMENT, 0.75 - (x - 12) * 0.012, x, y, 0.7)); p.rect(10, 54, 40, 3, CEMENT[4]); leaves(p, 12, 48, 36, 5, r, R.rose); for (let i = 0; i < 14; i++) p.rect(12 + r() * 35, 47 + r() * 7, 2, 2, R.gold[4]); p.outline(INK); });
/** Clock tower; the hands and the counter are drawn live by clock.js. */
const tower = () => sprite(48, 84, (p) => {
  p.rect(8, 76, 32, 7, CEMENT[2]); p.rect(8, 76, 32, 1, CEMENT[4]); p.rect(17, 48, 14, 28, R.wood[3]); p.rect(17, 48, 2, 28, R.wood[5]); p.rect(28, 48, 3, 28, R.wood[2]); leaves(p, 7, 71, 12, 6, rng(8), R.rose); leaves(p, 29, 71, 12, 6, rng(9), R.gold);
  p.rect(9, 12, 30, 28, R.teal[2]); p.rect(9, 12, 30, 2, R.teal[4]); p.rect(36, 14, 3, 26, R.teal[1]);
  for (let j = 0; j < 10; j++) p.rect(23 - j * 1.9, 3 + j, 2 + j * 3.8, 1, j < 2 ? R.red[5] : j % 3 ? R.red[3] : R.red[2]);
  p.rect(23, 0, 2, 3, R.gold[4]); p.ell(24, 26, 11, 11, R.gold[2]); p.ell(24, 26, 9.5, 9.5, '#fffaf0'); for (const [x, y] of [[24, 18], [24, 33], [16, 26], [31, 26]]) p.rect(x, y, 1, 1, R.wood[1]);
  p.rect(2, 40, 44, 11, INK); p.rect(3, 41, 42, 9, '#241a33'); p.outline(INK);
});
const lounger = () => sprite(22, 26, (p) => { p.rect(3, 2, 14, 20, '#fffaf0'); for (let y = 4; y < 22; y += 4) p.rect(3, y, 14, 2, R.teal[4]); p.rect(3, 2, 14, 5, R.rose[4]); p.rect(3, 22, 2, 3, R.wood[3]); p.rect(15, 22, 2, 3, R.wood[3]); p.outline(INK); });
/** Village entrance: two posts and an arch with a heart, no name. */
const arch = () => sprite(136, 78, (p) => { for (const x of [4, 116]) { p.rect(x, 20, 16, 57, '#e5bbae'); p.rect(x, 20, 3, 57, '#fbe4d8'); p.rect(x + 13, 20, 3, 57, '#b3837f'); p.rect(x - 1, 62, 18, 15, '#a7624f'); for (let y = 62; y < 77; y += 4) p.rect(x - 1, y, 18, 1, '#6d3a3a'); } for (let x = 2; x < 134; x++) { const y = Math.round(18 - Math.sin(((x - 2) / 132) * Math.PI) * 13); p.rect(x, y, 1, 14, R.wood[3]); p.rect(x, y, 1, 2, R.wood[5]); p.rect(x, y + 12, 1, 2, R.wood[1]); } p.map(['.rr.rr.', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'], { r: R.rose[4] }, 65, 9); for (const x of [30, 46, 88, 104]) p.rect(x, 14, 2, 2, R.gold[4]); leaves(p, 1, 12, 20, 10, rng(3), R.rose); leaves(p, 114, 12, 20, 10, rng(4), R.rose); p.outline(INK); });

/** Rails on both sides of the bridge, drawn flat on the ground layer's scale. */
const rail = () => sprite(8, 92, (p) => { for (let y = 0; y < 90; y += 1) { p.rect(1, y, 6, 1, CEMENT[3]); p.px(1, y, CEMENT[4]); p.rect(5, y, 2, 1, CEMENT[1]); } for (let y = 0; y < 92; y += 18) { p.rect(0, y, 8, 5, INK); p.rect(1, y + 1, 6, 3, R.red[3]); p.rect(1, y + 1, 6, 1, '#fffaf0'); } });

let A;
/** Paints every picture once; called before the first visit. */
export function paintThings() {
  if (A) return A;
  A = { bench: bench(), pole: pole(), lamp: lamp(), tower: tower(), board: board(), cart: cart(), sala: sala(), swings: swings(), slide: slide(), table: table(), isle: isle(), lounger: lounger(), arch: arch(), rail: rail(), bike: bike(), planters: [planter(1), planter(2), planter(3)], cars: {}, trees: {} };
  for (const c in PAINT) A.cars[c] = car(c, c === 'blue');
  for (const k in TREE) { const a = TREE[k](11), b = TREE[k](29); A.trees[k] = [a, b, flipped(a)]; }
  return A;
}

/** Scenery standing with its foot at (x, y): x is the middle. */
export const stand = (img, x, y, shade = img().width * 0.32) => {
  const im = img();
  return { x: Math.round(x - im.width / 2), y: Math.round(y - im.height), w: im.width, h: im.height + 5, baseY: y, draw(g) { if (shade) shadow(g, x + 2, y - 1, shade, 3, PAL.shadow); g.drawImage(im, this.x, this.y); } };
};
