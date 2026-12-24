// Places outside the house for the meal memories: four restaurants and a back terrace.
// They share one floor plan (door left, counter right, the couple's table in the middle),
// so walking and tapping work the same everywhere, and each paints its own look.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, blit, shadow, tone, rng, bayer } from '../birthday/px.js';
import { DISH, DECOR, BOWL } from './food.js';
import { noren } from './room.js';

const W = 480, H = 270, WALL = 96, LINE = PAL.outline;
const FLOOR = { x: 16, y: 102, w: 448, h: 156 };
const SPAWN = { x: 226, y: 226, dir: 'down', partner: { x: 254, y: 226, dir: 'down' } };
const DOOR = { x: 28, y: 32, w: 46, h: 64 };
const COLLIDERS = [
  { x: 112, y: 96, w: 110, h: 22 }, { x: 342, y: 96, w: 122, h: 24 },            // bench, counter
  { x: 164, y: 160, w: 152, h: 24 },                                            // our table and chairs
  { x: 50, y: 200, w: 70, h: 18 }, { x: 372, y: 200, w: 70, h: 18 },             // side tables
  { x: 19, y: 240, w: 24, h: 14 }, { x: 437, y: 240, w: 24, h: 14 },             // corners
];
/** Where the memory's objects stand. */
export const SPOT = { table: { x: 192, y: 126, sortY: 185.5 }, photo: { x: 70, y: 165, sortY: 218.5 }, clock: { x: 78, y: 24 }, menu: { x: 112, y: 16 }, floor: { cx: 338, baseY: 236 } };

/* ---- surfaces ---- */
const planks = (p, c, bh = 12, seed = 4, y0 = WALL, y1 = H) => {
  const r = rng(seed);
  for (let y = y0; y < y1; y += bh) {
    let x = -Math.floor(r() * 70);
    while (x < W) {
      const w = 46 + Math.floor(r() * 50), k = 0.35 + r() * 0.45, s = r() * 9;
      p.each(Math.max(0, x), y, Math.min(w, W - Math.max(0, x), x + w), Math.min(bh, y1 - y), (a, b) => { const v = b - y; return v === bh - 1 || a === x ? c[0] : v === 0 ? c[Math.min(c.length - 1, 1 + Math.round(k * 3))] : tone(c.slice(1), k + Math.sin(a * 0.05 + Math.sin(v * 0.8 + s) * 2) * 0.12, a, b, 0.5); });
      x += w;
    }
  }
};
const slabs = (p, c, w, h, grout) => p.each(0, WALL, W, H - WALL, (x, y) => { const j = Math.floor((y - WALL) / h), i = Math.floor((x + (j % 2) * w / 2) / w); if ((y - WALL) % h === 0 || (x + (j % 2) * w / 2) % w === 0) return grout; return tone(c, 0.5 + ((i * 7 + j * 5) % 5) * 0.06 - 0.12, x, y, 0.9); });
const plaster = (p, c) => p.each(0, 0, W, WALL, (x, y) => tone(c, 0.92 - y / 190 + Math.sin(x * 0.05) * 0.04, x, y, 0.6));
const brick = (p, x0, y0, w, h, c) => p.each(x0, y0, w, h, (x, y) => { const j = Math.floor((y - y0) / 6), a = x + (j % 2) * 7; if ((y - y0) % 6 === 5 || a % 14 === 13) return c[0]; const k = (Math.floor(a / 14) * 5 + j * 3) % 7; return (y - y0) % 6 === 0 ? c[Math.min(c.length - 1, 2 + (k > 4 ? 1 : 0))] : c[k > 4 ? 2 : 1]; });
const beam = (p, x, y, w, h, c = R.wood) => { p.rect(x, y, w, h, LINE); p.rect(x + 1, y + 1, w - 2, h - 2, c[1]); if (w > h) p.rect(x + 1, y + 1, w - 2, 1, c[3]); else p.rect(x + 1, y + 1, 1, h - 2, c[3]); };
const box = (p, x, y, w, h, c, a = 2) => { p.rect(x, y, w, h, LINE); p.rect(x + 1, y + 1, w - 2, h - 2, c[a]); p.rect(x + 1, y + 1, w - 2, 1, c[a + 1]); p.rect(x + 1, y + h - 2, w - 2, 1, c[a - 1]); };
const frameRoom = (p) => { p.rect(0, 0, W, 5, '#2e2036'); p.rect(0, 0, 8, H, '#2e2036'); p.rect(W - 8, 0, 8, H, '#2e2036'); p.rect(0, H - 8, W, 8, '#2e2036'); p.rect(8, 5, W - 16, 1, '#64495f'); p.rect(7, 4, 1, H - 11, '#46324a'); p.rect(W - 8, 4, 1, H - 11, '#46324a'); };
const cityRow = (p, x, y, w, h, seed, body, lit) => { const r = rng(seed); let a = x; while (a < x + w) { const bw = Math.min(8 + Math.floor(r() * 10), x + w - a), bh = Math.floor(h * (0.4 + r() * 0.6)); p.rect(a, y + h - bh, bw, bh, body); for (let j = y + h - bh + 2; j < y + h - 2; j += 4) for (let i = a + 2; i < a + bw - 2; i += 3) if (r() > 0.45) p.rect(i, j, 1, 2, lit[Math.floor(r() * lit.length)]); a += bw; } };
const pane = (p, x, y, w, h, bar) => { p.rect(x - 4, y - 4, w + 8, 4, bar[1]); for (const [a, b, c, d] of [[x - 4, y - 4, w + 8, 4], [x - 4, y + h, w + 8, 5], [x - 4, y - 4, 4, h + 8], [x + w, y - 4, 4, h + 8], [x + (w >> 1) - 1, y, 3, h]]) { p.rect(a, b, c, d, LINE); p.rect(a + 1, b + 1, c - 2, Math.max(1, d - 2), bar[2]); } p.rect(x - 3, y - 3, w + 6, 1, bar[3]); };

/* ---- furniture ---- */
const table = (w, c, cloth = null) => sprite(w + 4, 52, (p) => { // surface from y 4 to 32, feet at 50
  for (const x of [6, w - 8]) { p.rect(x, 34, 6, 16, LINE); p.rect(x + 1, 34, 4, 15, c[2]); p.rect(x + 1, 34, 1, 15, c[3]); }
  p.rect(1, 4, w + 2, 36, LINE); p.each(2, 5, w, 28, (x, y) => tone(c.slice(2), 0.8 - (y - 5) / 60 + Math.sin(x * 0.08 + Math.sin(y * 0.9) * 1.6) * 0.1, x, y)); p.rect(2, 5, w, 1, c[c.length - 1]); p.rect(2, 33, w, 6, c[1]); p.rect(2, 33, w, 1, c[2]);
  if (cloth) { p.rect(w / 2 - 14, 5, 32, 28, cloth[2]); p.rect(w / 2 - 14, 5, 1, 28, cloth[3]); p.rect(w / 2 + 17, 5, 1, 28, cloth[1]); p.rect(w / 2 - 14, 33, 32, 4, cloth[1]); }
});
const slatTable = (w) => sprite(w + 4, 52, (p) => { for (const x of [6, w - 8]) { p.rect(x, 34, 6, 16, LINE); p.rect(x + 1, 34, 2, 15, '#5b5e74'); } p.rect(1, 4, w + 2, 36, LINE); for (let y = 5; y < 33; y += 6) { p.rect(2, y, w, 5, '#3c3b50'); p.rect(2, y, w, 1, '#5b5e74'); } p.rect(2, 34, w, 5, '#2e2c3e'); });
const chair = (c, seat) => sprite(24, 48, (p) => { p.rect(2, 2, 5, 44, LINE); p.rect(3, 3, 3, 42, c[3]); p.rect(3, 3, 1, 42, c[4]); p.rect(2, 8, 7, 14, LINE); p.rect(3, 9, 5, 12, c[4]); p.rect(3, 26, 20, 11, LINE); p.rect(4, 27, 18, 6, seat[3]); p.rect(4, 27, 18, 1, seat[4]); p.rect(4, 33, 18, 3, c[2]); p.rect(18, 36, 4, 10, LINE); p.rect(19, 36, 2, 9, c[2]); });
const flip = (img) => sprite(img.width, img.height, (p) => { p.ctx.translate(img.width, 0); p.ctx.scale(-1, 1); p.ctx.drawImage(img, 0, 0); });
const stool = (seat) => sprite(22, 24, (p) => { p.rect(4, 8, 3, 14, LINE); p.rect(15, 8, 3, 14, LINE); p.ell(11, 7, 10, 5.5, LINE); p.ell(11, 6, 9, 4.5, seat[2]); p.ell(10, 5, 6, 2.5, seat[3]); });
const bench = (w, c, seat) => sprite(w, 44, (p) => { p.rect(0, 0, w, 26, LINE); p.rect(1, 1, w - 2, 24, seat[2]); p.rect(1, 1, w - 2, 1, seat[4]); for (let x = 18; x < w - 6; x += 18) { p.rect(x, 2, 1, 22, seat[1]); p.rect(x + 1, 2, 1, 22, seat[3]); } p.rect(0, 25, w, 12, LINE); p.rect(1, 26, w - 2, 7, seat[3]); p.rect(1, 26, w - 2, 1, seat[4]); p.rect(1, 33, w - 2, 3, seat[1]); p.rect(1, 36, w - 2, 7, LINE); p.rect(3, 37, w - 6, 4, c[1]); });
const counter = (w, c, top, paintTop) => sprite(w, 82, (p) => { // stands on y 82, top surface from y 34
  p.rect(0, 40, w, 42, LINE); p.each(1, 50, w - 2, 30, (x, y) => (x % 12 === 0 ? c[1] : x % 12 === 1 ? c[3] : c[2])); p.rect(1, 78, w - 2, 3, c[0]);
  p.rect(0, 36, w, 15, LINE); p.rect(1, 37, w - 2, 9, top[3]); p.rect(1, 37, w - 2, 1, top[4]); p.rect(1, 46, w - 2, 4, top[1]); paintTop(p);
});
const pot = (c, plant) => sprite(40, 58, (p) => { plant(p); p.each(9, 38, 22, 18, (x, y) => (Math.abs(x - 19.5) > 10.5 - (y - 38) * 0.16 ? null : tone(c, 0.9 - (x - 9) / 26, x, y))); p.rect(8, 37, 24, 4, c[c.length - 1]); p.outline(LINE); });
const bamboo = (p) => { for (const [x, h] of [[13, 2], [20, 6], [26, 0]]) { p.rect(x, h, 3, 40 - h, R.green[3]); p.rect(x, h, 1, 40 - h, R.green[4]); for (let y = h + 7; y < 38; y += 9) p.rect(x, y, 3, 1, R.green[1]); } const r = rng(2); for (let i = 0; i < 26; i++) { const x = 6 + r() * 28, y = 3 + r() * 26; p.line(x, y, x + (x < 20 ? -5 : 5), y + 3, R.green[2 + (i % 3)], 2); } };
const bush = (flower) => (p) => { const r = rng(6); for (let i = 0; i < 26; i++) p.ball(9 + r() * 22, 10 + r() * 26, 5, 4, R.green, 0.6, -0.1); if (flower) for (let i = 0; i < 10; i++) { const x = 6 + r() * 26, y = 8 + r() * 24; p.ell(x, y, 2.6, 2.4, flower[3]); p.px(x, y, flower[4]); } };
const paperLamp = (c, w = 22, h = 24) => sprite(w + 2, h + 8, (p) => { p.rect(w / 2 - 2, 0, 6, 4, R.ink[1]); p.ball(w / 2 + 1, h / 2 + 4, w / 2, h / 2, c, 0.4, 0.12); for (let y = 6; y < h + 2; y += 4) { const k = (y - h / 2 - 4) / (h / 2); p.rect(w / 2 + 1 - w / 2 * Math.sqrt(1 - k * k) * 0.94, y, w * Math.sqrt(1 - k * k) * 0.94, 1, c[1]); } p.rect(w / 2 - 2, h + 3, 6, 3, R.ink[1]); });
const pendant = (c) => sprite(30, 18, (p) => { p.rect(14, 0, 2, 5, R.ink[1]); p.each(1, 4, 28, 11, (x, y) => (Math.abs(x - 14.5) > 4 + (y - 4) * 1.05 ? null : tone(c, 0.9 - x / 40, x, y))); p.rect(6, 15, 18, 2, '#fff2c4'); p.outline(LINE); });
const mini = (img, w) => { const h = Math.max(4, Math.round(img.height * w / img.width * 0.8)); return sprite(w + 2, h + 2, (p) => { p.ctx.imageSmoothingEnabled = true; p.ctx.imageSmoothingQuality = 'high'; p.ctx.drawImage(img, 1, 1, w, h); const d = p.ctx.getImageData(0, 0, p.w, p.h); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 120 ? 255 : 0; p.ctx.putImageData(d, 0, 0); p.outline(LINE); }); };
const full = (kind) => { const d = DISH[kind](); return sprite(d.base.width, d.base.height, (p) => { p.draw(d.base, 0, 0); for (const b of d.bits) p.draw(b.img, b.x, b.y); if (d.garnish) p.draw(d.garnish, 0, 0); }); };
const spread = (p, list) => { for (const [img, x, base] of list) p.draw(img, x, base - img.height); };

/* ---- the places ---- */
const PLACES = {
  // 7 February: a quiet Japanese set-meal restaurant in the afternoon.
  teishoku: {
    lamp: { img: () => paperLamp(['#c98f60', '#e4b47f', '#f8e0b0', '#fff2d0', '#fffaf0'], 26, 20), at: [[246, 0], [288, 8], [330, 0]], glow: '#ffdd8a' },
    light: { base: '#fff0dc', pools: [[240, 150, 120, '#1c140a']] }, door: [R.blue, 'bowl'], chairs: [R.wood, R.blue], corner: ['bamboo', 'bamboo'],
    shell(p) {
      planks(p, ['#6b4636', '#8a5f48', '#a3745a', '#b98a68', '#cba07a'], 13, 3); plaster(p, ['#d8bf98', '#e8d3ae', '#f3e4c6', '#faf0da']);
      for (const x of [8, 80, 224, 338]) beam(p, x, 5, 6, 91); beam(p, 8, 10, 464, 5); beam(p, 8, 88, 464, 9);
      p.rect(236, 16, 100, 72, LINE); p.each(238, 18, 96, 68, (x, y) => tone(['#f3e2bc', '#fbf0d6', '#fffaf0'], 0.75 - y / 260, x, y));
      for (const [x, h] of [[252, 20], [262, 34], [306, 26], [320, 44]]) { p.rect(x, 86 - h - 14, 3, h + 14, '#c8cfa4'); for (let i = 0; i < Math.floor(h / 7); i++) p.line(x + 1, 88 - h + i * 5, x + (i % 2 ? 9 : -7), 92 - h + i * 5, '#c8cfa4', 2); }
      for (let x = 238; x < 335; x += 16) p.rect(x, 18, 2, 68, R.wood[2]); for (let y = 18; y < 87; y += 17) p.rect(238, y, 96, 1, R.wood[3]); p.rect(284, 17, 4, 70, R.wood[1]);
      // shelves of bowls over the counter
      for (const y of [36, 56]) { p.rect(346, y, 116, 4, LINE); p.rect(347, y + 1, 114, 2, R.wood[4]); for (let i = 0; i < 7; i++) { const c = (i + y) % 3 ? ['#3c5288', '#f5f7f4'] : ['#85503f', '#cfa679'], x = 350 + i * 16; p.rect(x, y - 8, 11, 8, LINE); for (let a = 0; a < 9; a++) p.rect(x + 1 + a, y - 7, 1, 6, c[a % 2]); } }
    },
    counter: () => counter(122, R.wood, R.wood, (p) => { spread(p, [[mini(full('miso'), 20), 6, 45], [mini(full('salad'), 20), 30, 45], [mini(full('tempura'), 26), 54, 45]]); box(p, 90, 20, 24, 24, R.steel, 3); p.rect(94, 17, 16, 4, LINE); p.rect(95, 18, 14, 2, R.steel[4]); p.rect(98, 32, 8, 5, R.red[3]); }),
    steam: [[444, 44]], bench: [R.wood, R.blue], tableRamp: R.wood, side: [['miso', 20], ['kimchi', 18]],
  },
  // 14 February: a small Japanese dinner place at night, warm lamps and a salmon counter.
  izakaya: {
    lamp: { img: () => paperLamp(['#b0693a', '#dc9c50', '#f6cf86', '#fff0c0', '#fffaf0'], 16, 26), at: [[238, 0], [284, 6], [330, 0]], glow: '#ffb45a' },
    light: { base: '#b89cae', pools: [[240, 150, 140, '#5a4024'], [402, 80, 92, '#5a4020'], [85, 210, 70, '#33261a'], [407, 210, 70, '#33261a'], [50, 90, 60, '#33261a']] }, door: [R.rose, 'fish'], chairs: [['#2a1a1e', '#3f2530', '#5f3836', '#7a4a3e', '#96604a'], R.rose], corner: ['bamboo', 'flowers'],
    shell(p) {
      planks(p, ['#2e1f26', '#46302f', '#5a3d36', '#6e4c3e', '#835c48'], 13, 17); plaster(p, ['#7a5a48', '#93705a', '#a98468', '#bc977a']);
      p.rect(8, 66, 464, 31, LINE); p.each(8, 67, 464, 28, (x, y) => (x % 14 === 0 ? '#2a1a1e' : x % 14 === 1 ? '#7a4a3e' : tone(['#46302f', '#573a36', '#67463c'], 0.8 - (y - 67) / 40, x, y))); p.rect(8, 66, 464, 2, '#96604a');
      for (const x of [8, 80, 224, 338]) beam(p, x, 5, 6, 91); beam(p, 8, 9, 464, 5);
      // the street outside: rows of windows, a moon and three lit lanterns
      const v = [240, 20, 88, 48]; p.each(...v, (x, y) => tone(['#5e3063', '#3a2a5c', '#231a40', '#17122e'], (68 - y) / 48, x, y)); p.ell(312, 31, 6, 6, '#fff2c4'); p.ell(309, 29, 5, 5, '#2a2048');
      cityRow(p, 240, 36, 88, 32, 21, '#1d1634', ['#ffdd8a', '#f6b5b0', '#ffb45a']); for (const x of [250, 262, 274]) { p.rect(x + 3, 44, 1, 4, LINE); p.ball(x + 3, 52, 4, 5, R.red.slice(2), 0.3, 0.1); } pane(p, ...v, R.wood);
      // shelf of cups, then wooden name strips over the salmon counter
      p.rect(346, 32, 116, 4, LINE); p.rect(347, 33, 114, 2, R.wood[4]);
      for (let i = 0; i < 8; i++) { const c = [BOWL.teal, BOWL.cream, BOWL.brown, BOWL.white][i % 4], x = 350 + i * 14; p.rect(x, 22 + (i % 2) * 2, 10, 10 - (i % 2) * 2, LINE); p.rect(x + 1, 23 + (i % 2) * 2, 8, 9 - (i % 2) * 2, c[2]); p.rect(x + 1, 23 + (i % 2) * 2, 8, 1, c[4]); p.rect(x + 1, 24 + (i % 2) * 2, 2, 7 - (i % 2) * 2, c[3]); }
      for (let i = 0; i < 6; i++) { const x = 352 + i * 18; p.rect(x, 40, 11, 22, LINE); p.rect(x + 1, 41, 9, 20, R.wood[5]); p.rect(x + 1, 41, 9, 1, R.wood[6]); for (let k = 0; k < 4; k++) { p.rect(x + 3, 44 + k * 4, 5, 1, R.ink[1]); p.rect(x + 4 + (k + i) % 3, 43 + k * 4, 1, 3, R.ink[1]); } }
      // paper hearts for the evening
      for (let i = 0; i < 9; i++) { const x = 234 + i * 13, y = 13 + Math.round(Math.sin((i % 4) / 4 * Math.PI) * 4); if (i < 8) p.line(x, y, x + 13, 13 + Math.round(Math.sin(((i + 1) % 4) / 4 * Math.PI) * 4), R.wood[0]); p.map(['.a.a.', 'aaaaa', 'aaaaa', '.aaa.', '..a..'], { a: [R.red[4], R.rose[4], R.cream[4]][i % 3] }, x - 2, y + 1); }
    },
    counter: () => counter(122, ['#2a1a1e', '#46302f', '#67463c', '#83594c'], R.wood, (p) => { // glass case of salmon on ice
      p.rect(4, 16, 84, 25, LINE); p.each(5, 17, 82, 23, (x, y) => (y > 31 ? ((x * 5 + y * 3) % 7 < 3 ? '#fffaf0' : '#c4dbec') : y < 19 ? '#dbe0e2' : '#6f8fa0'));
      const s = DISH.sashimi().piece; for (let i = 0; i < 4; i++) p.draw(s, 5 + i * 19, 24 + (i % 2)); p.line(10, 38, 22, 18, '#e6f2f4'); p.line(13, 38, 25, 18, '#e6f2f4');
      spread(p, [[mini(full('takoyaki'), 30), 90, 45]]);
    }),
    steam: [[448, 62]], bench: [R.wood, R.rose], tableRamp: ['#3f2530', '#5f3836', '#75463c', '#8a5644', '#9e6850', '#b98068'], side: [['soy', 18], ['gyoza', 26]],
  },
  // 21 July: yakiniku, copper pipes over the grills.
  yakiniku: {
    lamp: { img: () => pendant(['#1d1424', '#3b2c39', '#574149', '#8b7d92']), at: [[338, 0]], glow: '#ffb45a' },
    light: { base: '#d8b4a4', pools: [[240, 150, 130, '#4a3018'], [400, 80, 90, '#3a2410'], [85, 210, 70, '#2c1c10'], [407, 210, 70, '#2c1c10']] }, door: [R.red, 'flame'], chairs: [R.wood, R.red], corner: ['bush', 'bush'], pipe: true,
    shell(p) {
      planks(p, ['#3f2a2e', '#573a38', '#6e4a42', '#83594c', '#97695a'], 13, 7); brick(p, 0, 0, W, WALL, ['#4a2a2e', '#7a4038', '#93503f', '#aa6248']);
      p.rect(8, 80, 464, 17, LINE); p.each(8, 81, 464, 14, (x, y) => (x % 10 === 0 ? '#2a1d28' : tone(['#38282f', '#4a343a', '#5a4044'], 0.8 - (y - 81) / 22, x, y)));
      const v = [238, 20, 92, 52]; p.each(...v, (x, y) => tone(['#ffd18f', '#f7ab86', '#e08a92', '#a873a0', '#6c66a3'], (72 - y) / 56, x, y)); p.ell(300, 60, 8, 8, '#ffdd8a'); cityRow(p, 238, 40, 92, 32, 5, '#4a2f58', ['#ffdd8a', '#fbc0a0']); pane(p, ...v, R.wood);
      // sign over the kitchen
      p.rect(362, 14, 84, 26, LINE); p.rect(363, 15, 82, 24, R.red[2]); p.rect(365, 17, 78, 20, R.red[3]); p.rect(365, 17, 78, 1, R.red[4]);
      for (let i = 0; i < 3; i++) { const x = 372 + i * 25; p.map(['....#.....', '...##.....', '...###.#..', '..#######.', '.########.', '.###..###.', '.##....##.', '..#....#..', '..######..'], { '#': i === 1 ? '#ffdd8a' : '#fff2c4' }, x, 22); }
      p.rect(350, 46, 108, 36, LINE); p.rect(351, 47, 106, 34, '#3a2420'); for (let i = 0; i < 5; i++) { p.rect(358 + i * 20, 47, 1, 6, '#b2b9c2'); p.rect(355 + i * 20, 53, 8, 10, i % 2 ? '#c8424a' : '#e58a86'); p.rect(355 + i * 20, 57, 8, 2, '#fdeee4'); }
    },
    counter: () => counter(122, ['#1d1424', '#2e2036', '#46324a', '#64495f'], R.steel, (p) => { p.rect(6, 14, 110, 26, LINE); p.rect(7, 15, 108, 24, '#dbe0e2'); p.rect(7, 15, 108, 3, '#fffaf0'); spread(p, [[mini(full('beefStrips'), 30), 10, 38], [mini(full('porkBelly'), 34), 43, 38], [mini(full('tongue'), 28), 80, 38]]); p.line(12, 19, 6 + 14, 36, '#fffaf0'); }),
    steam: [], bench: [R.wood, R.red], tableRamp: ['#3f2530', '#5f3836', '#75463c', '#8a5644', '#9e6850', '#b98068'], side: [['kimchi', 18], ['greenSalad', 22]],
  },
  // 27 July: shabu, dark wood, teal seats and a vegetable bar.
  shabu: {
    lamp: { img: () => paperLamp(['#94692e', '#d6ae58', '#f3d68a', '#fff0b8', '#fffaf0'], 20, 20), at: [[242, 0], [285, 8], [328, 0]], glow: '#ffdd8a' },
    light: { base: '#c8b4c4', pools: [[240, 150, 140, '#4a3a20'], [402, 90, 90, '#403420'], [85, 210, 70, '#2c2418'], [407, 210, 70, '#2c2418']] }, door: [R.teal, 'pot'], chairs: [['#1d1424', '#2e2036', '#46324a', '#5b4458', '#7d6070'], R.teal], corner: ['bamboo', 'bush'],
    shell(p) {
      slabs(p, ['#4a4452', '#57505e', '#645c6a', '#726a76'], 40, 20, '#352f3e'); plaster(p, ['#3a2c38', '#46343e', '#523e46', '#5e4850']);
      for (let x = 8; x < 472; x += 9) { p.rect(x, 6, 4, 90, '#33252f'); p.rect(x + 4, 6, 1, 90, '#7a5a50'); } p.rect(8, 84, 464, 13, LINE); p.rect(8, 85, 464, 10, R.wood[1]); p.rect(8, 85, 464, 1, R.wood[3]);
      const v = [238, 18, 92, 58]; p.each(...v, (x, y) => tone(['#e08a92', '#a873a0', '#6c66a3', '#3c5288', '#283562'], (76 - y) / 58, x, y)); cityRow(p, 238, 34, 92, 42, 9, '#2a2448', ['#ffdd8a', '#fff2c4', '#8cabd3']); pane(p, ...v, R.gold.slice(0, 5));
      p.ell(403, 28, 20, 18, LINE); p.ell(403, 28, 19, 17, R.gold[3]); p.ell(403, 28, 16, 14, '#3a2c38'); p.map(['..#..#..#.', '.#..#..#..', '..#..#..#.', '..........', '##########', '##########', '.########.', '..######..'], { '#': R.gold[4] }, 398, 24);
    },
    counter: () => counter(122, ['#1b1f3f', '#1f3b4d', '#2b5c69', '#3f8486'], R.steel, (p) => { p.rect(4, 22, 114, 20, LINE); p.each(5, 23, 112, 17, (x, y) => ((x * 5 + y * 3) % 7 < 2 ? '#fffaf0' : '#c4dbec')); spread(p, [[mini(full('shabuVeg'), 34), 6, 40], [mini(full('eggs'), 22), 41, 40], [mini(full('napa'), 30), 64, 40], [mini(full('wakame'), 22), 95, 40]]); }),
    steam: [], bench: [R.wood, R.teal], tableRamp: ['#17111c', '#241a26', '#30232f', '#3c2d38', '#4a3a44', '#64505c'], side: [['eggs', 20], ['beefBlack', 24]],
  },
  // 25 October: mala hotpot at night, red lanterns over grey terrazzo.
  mala: {
    lamp: { img: () => paperLamp(['#7d2138', '#ad2f3f', '#d64c48', '#ef7a62', '#fbaa86'], 26, 20), at: [[238, 0], [284, 8], [334, 0]], glow: '#ff8a5a', tassel: true },
    light: { base: '#c4a8b4', pools: [[240, 150, 140, '#4a3424'], [402, 70, 90, '#4a2420'], [85, 210, 70, '#2c2018'], [407, 210, 70, '#2c2018']] }, door: [R.red, 'chili'], chairs: [['#3f2530', '#4f1830', '#5f2a36', '#7d3a42', '#9c5250'], R.red], corner: ['bush', 'bush'],
    shell(p) {
      slabs(p, ['#777c88', '#858a95', '#9398a1', '#a2a7ae'], 60, 30, '#5f6470'); const r = rng(9); for (let i = 0; i < 700; i++) p.rect(r() * W, WALL + r() * 174, 2, 1, ['#565b68', '#c4c8cc', '#8f5146'][i % 3]);
      plaster(p, ['#5f2030', '#702634', '#812e3a', '#8f3840']);
      for (const x0 of [226, 338]) p.rect(x0, 6, 4, 90, R.gold[2]);
      for (let x = 8; x < 472; x += 16) { p.rect(x, 74, 16, 22, LINE); p.rect(x + 1, 75, 14, 20, '#4f1830'); p.rect(x + 3, 77, 10, 16, R.gold[1]); p.rect(x + 4, 78, 8, 14, '#6a2032'); p.rect(x + 7, 77, 2, 16, R.gold[1]); p.rect(x + 3, 84, 10, 2, R.gold[1]); }
      const v = [240, 18, 88, 52]; p.each(...v, (x, y) => tone(['#445686', '#2c3a6a', '#1b1f3f', '#12152f'], (70 - y) / 50, x, y)); p.ell(256, 30, 6, 6, '#fff2c4'); p.ell(259, 28, 5, 5, '#1b1f3f'); cityRow(p, 240, 32, 88, 38, 13, '#1d1838', ['#ffdd8a', '#f6b5b0', '#9ed0bd']); pane(p, ...v, R.red.slice(1));
      // neon flower and chilli
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; p.ell(386 + Math.cos(a) * 9, 34 + Math.sin(a) * 8, 5.5, 5, '#ff8fa8'); p.ell(386 + Math.cos(a) * 9, 34 + Math.sin(a) * 8, 3.5, 3, '#8f3840'); } p.ell(386, 34, 4, 4, '#ffdd8a');
      p.curve(416, 22, 442, 28, 446, 50, '#ff8a6a', 5); p.curve(418, 23, 438, 29, 444, 46, '#ffd0b0', 1); p.curve(416, 22, 412, 18, 408, 20, '#8fd9a4', 2);
    },
    counter: () => counter(122, ['#4f1830', '#5f2030', '#812e3a', '#ad2f3f'], ['#565b68', '#6f7480', '#8b919a', '#c4c8cc', '#e8eaec'], (p) => { const S = [['#94602e', '#b88444', '#d8a868', '#f0cc94'], ['#8a1c1a', '#c8382a', '#e86040', '#ffb070'], ['#28504a', '#3a7356', '#5b9661', '#c3da8f'], ['#1f1216', '#3f2020', '#6b3a2a', '#94602e'], ['#c9a850', '#e6cc7c', '#f8e6ac', '#fff8dc']]; S.forEach((c, i) => p.draw(mini(DECOR.sauce(c, i + 2, ['#fff2c4', c[0]]), 19), 3 + i * 23, 28)); p.rect(3, 24, 116, 2, LINE); S.forEach((c, i) => p.draw(mini(DECOR.sauce(c.slice().reverse(), i + 5), 19), 3 + i * 23, 8)); }),
    steam: [], bench: [R.wood, R.red], tableRamp: ['#3c3b50', '#5b5e74', '#747987', '#8b919a', '#a3a8ae', '#c4c8cc'], side: [['rolls', 22], ['beefBox', 24]],
  },
  // 19 September: a table behind the house in the late afternoon (the place is a guess).
  terrace: {
    outdoor: true, light: { base: '#fff2dc', pools: [] }, door: null, chairs: [['#2e2c3e', '#3c3b50', '#5b5e74', '#747987', '#9a9fae'], R.green], corner: ['flowers', 'flowers2'],
    shell(p) {
      planks(p, ['#6e5448', '#8d7060', '#a38672', '#b79a84', '#cbb098'], 12, 11);
      p.each(0, 0, W, WALL, (x, y) => tone(['#fff0cc', '#e8ecd8', '#bfdfe4', '#9ccbe0', '#84b8da'], (92 - y) / 92, x, y));
      for (const [x, y, w] of [[250, 22, 34], [392, 14, 44], [330, 34, 24]]) { p.ell(x, y, w / 2, 4, '#fffaf0'); p.ell(x - 4, y - 3, w / 4, 4, '#fffaf0'); }
      const r = rng(5); for (let i = 0; i < 40; i++) p.ball(212 + i * 6.8, 62 + Math.sin(i * 0.9) * 7 + r() * 5, 10, 11, R.green.slice(1), 0.7, 0.05); // hedge
      for (const x of [298, 430]) { p.rect(x - 3, 30, 6, 50, R.wood[1]); p.rect(x - 3, 30, 2, 50, R.wood[3]); for (let i = 0; i < 16; i++) p.ball(x - 22 + r() * 44, 14 + r() * 26, 10, 8, R.green.slice(1), 0.7, 0.08); }
      for (let x = 206; x < 472; x += 11) { p.rect(x, 62, 10, 35, LINE); p.rect(x + 1, 63, 8, 33, (x / 11 | 0) % 2 ? '#e8d6ba' : '#f2e4cc'); p.rect(x + 1, 63, 1, 33, '#fffaf0'); p.rect(x + 3, 60, 4, 3, LINE); p.rect(x + 4, 61, 2, 2, '#f2e4cc'); } p.rect(206, 72, 266, 3, '#c9b496'); p.rect(206, 88, 266, 3, '#c9b496');
      // the back of the house
      p.rect(0, 0, 228, WALL + 1, LINE); p.each(0, 0, 226, WALL, (x, y) => (y % 9 === 8 ? '#c9a78e' : y % 9 === 0 ? '#fdf5e2' : tone(['#eed9ba', '#f7e8cd'], 0.8 - y / 200, x, y)));
      p.rect(0, 0, 232, 12, LINE); p.each(0, 0, 230, 10, (x, y) => ((x + (y > 5 ? 6 : 0)) % 12 === 0 || y === 5 ? R.red[1] : R.red[3]));
      p.rect(24, 26, 54, 71, LINE); p.rect(26, 28, 50, 69, '#fffaf0'); for (const x of [29, 53]) { p.rect(x, 31, 20, 63, LINE); p.each(x + 1, 32, 18, 61, (a, b) => tone(['#8b6a52', '#c98f60', '#f3d6a0', '#fff2c4'], 0.35 + (94 - b) / 110, a, b)); p.line(x + 4, 54, x + 14, 38, '#fffaf0'); } p.rect(50, 58, 2, 10, R.steel[1]);
    },
    counter: () => sprite(122, 82, (p) => { // potting shelf with herbs and the cooler
      p.rect(2, 44, 74, 5, LINE); p.rect(3, 45, 72, 3, R.wood[5]); for (const x of [4, 68]) { p.rect(x, 48, 6, 33, LINE); p.rect(x + 1, 48, 4, 32, R.wood[3]); } p.rect(6, 66, 66, 4, LINE); p.rect(6, 67, 66, 2, R.wood[4]);
      const r = rng(8); for (let i = 0; i < 4; i++) { const x = 5 + i * 18; for (let k = 0; k < 9; k++) p.ball(x + 3 + r() * 9, 26 + r() * 9, 3.5, 3, R.green, 0.6, 0.05); if (i % 2) for (let k = 0; k < 4; k++) p.ell(x + 3 + r() * 9, 25 + r() * 8, 1.8, 1.8, i === 1 ? '#ff9aa8' : '#ffdd8a'); box(p, x + 1, 34, 13, 11, ['#7a4530', '#a9654a', '#c98060', '#e0a37c'], 2); }
      box(p, 12, 54, 20, 13, R.wood, 3); box(p, 40, 56, 22, 11, R.steel, 3);
      box(p, 80, 50, 40, 31, ['#283562', '#3c5288', '#5b7bb0', '#8cabd3'], 2); p.rect(79, 44, 42, 10, LINE); p.rect(80, 45, 40, 8, '#fffaf0'); p.rect(80, 51, 40, 2, '#c4bfc8'); p.rect(94, 60, 12, 4, '#fffaf0');
    }),
    steam: [], bench: null, side: [['seaweed', 18], ['roe', 20]],
  },
};
const CORNER = { bamboo: () => pot(R.ink.concat('#8b7d92'), bamboo), bush: () => pot(R.wood.slice(1, 5), bush(null)), flowers: () => pot(['#7a4530', '#a9654a', '#c98060', '#e0a37c'], bush(R.rose)), flowers2: () => pot(['#7a4530', '#a9654a', '#c98060', '#e0a37c'], bush(R.gold)) };

function lightMap({ base, pools }) {
  const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), b = hex(base), P = pools.map(([x, y, r, c]) => [x, y, r, hex(c)]);
  return sprite(W, H, (p) => {
    const im = p.ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const v = [...b]; for (const [px, py, r, c] of P) { const d = Math.hypot(x - px, (y - py) * 1.25) / r; if (d < 1) for (let i = 0; i < 3; i++) v[i] += c[i] * (1 - d) * (1 - d) * (1 + 2 * d) * 1.3; }
      const e = Math.max(0, Math.hypot((x - 240) / 240, (y - 135) / 135) - 0.75) * 0.24, o = (y * W + x) * 4;
      for (let i = 0; i < 3; i++) im.data[o + i] = Math.min(255, Math.floor(Math.min(255, v[i]) * (1 - e) / 12 + bayer(x, y)) * 12); im.data[o + 3] = 255;
    }
    p.ctx.putImageData(im, 0, 0);
  });
}
const halo = (r, c) => sprite(r * 2, r * 2, (p) => p.each(0, 0, r * 2, r * 2, (x, y) => { const d = Math.hypot(x - r + 0.5, y - r + 0.5) / r, a = Math.floor((1 - d) * (1 - d) * 5 + bayer(x, y)) / 5; return a > 0 && d < 1 ? c + Math.min(255, Math.round(a * 255)).toString(16).padStart(2, '0') : null; }));

/** Builds a place in the format of memories/PLACES.md. */
export function makePlace(kind, name) {
  const D = PLACES[kind]; let A = null;
  const paint = () => {
    if (A) return A;
    const shell = sprite(W, H, (p) => {
      D.shell(p); p.rect(8, WALL, 464, 1, LINE); p.ctx.fillStyle = PAL.shadow; p.ctx.fillRect(8, WALL + 1, 464, 3);
      if (D.door) { p.rect(26, 34, 50, 63, LINE); beam(p, 26, 30, 50, 6); beam(p, 26, 34, 5, 63); beam(p, 71, 34, 5, 63); p.each(31, 36, 40, 60, (x, y) => tone(['#1d1424', '#3a2630', '#7a5040', '#d9a868', '#ffe2a0'], (y - 30) / 74, x, y)); const n = noren(...D.door); p.ctx.drawImage(n, 4, 4, 42, 31, 30, 36, 42, 31); }
      p.rect(32, 99, 38, 8, LINE); p.rect(33, 100, 36, 6, D.outdoor ? R.wood[4] : R.ink[2]); p.rect(35, 102, 32, 1, D.outdoor ? R.wood[2] : R.ink[3]);
      frameRoom(p);
    });
    const T = D.outdoor ? slatTable : (w) => table(w, D.tableRamp, w > 80 ? D.chairs[1] : null), ch = chair(...D.chairs);
    const side = (dishes, right) => sprite(72, 56, (p) => { p.draw(T(68), 0, 4); const l = dishes.map(([k, w]) => mini(full(k), w)); if (right) { p.draw(l[0], 6, 28 - l[0].height + 4); p.draw(l[1], 40, 34 - l[1].height + 2); } else p.draw(l[0], 46, 30 - l[0].height + 2); });
    const pr = (img, x, baseY, shade = img.width / 2 - 2) => ({ baseY, draw(ctx) { if (shade) shadow(ctx, x + img.width / 2 + 2, baseY - 1, shade, 3, PAL.shadow); blit(ctx, img, x, baseY - img.height); } });
    const props = [
      pr(D.counter(), 342, 119, 60), pr(T(108), 184, 185, 54), pr(ch, 163, 182, 10), pr(flip(ch), 293, 182, 10),
      pr(side(D.side, false), 48, 218, 34), pr(side(D.side, true), 370, 218, 34), pr(stool(D.chairs[1]), 30, 214, 10), pr(stool(D.chairs[1]), 440, 214, 10),
      pr(CORNER[D.corner[0]](), 11, 255, 14), pr(CORNER[D.corner[1]](), 429, 255, 14),
    ];
    if (D.bench) props.push(pr(bench(110, ...D.bench), 112, 118, 54));
    else props.push(pr(bench(110, R.wood, R.teal), 112, 118, 54));
    if (D.pipe) { const pipe = sprite(40, 100, (p) => { p.each(15, 0, 10, 84, (x, y) => (y % 14 === 0 ? '#7a4530' : tone(['#8a5a3a', '#c98f60', '#f3c9a0', '#c98f60', '#8a5a3a'], (x - 15) / 10, x, y, 0.2))); p.each(2, 84, 36, 14, (x, y) => (Math.abs(x - 19.5) > 7 + (y - 84) * 0.8 ? null : tone(['#7a4530', '#b9764a', '#e4b47f'], 0.9 - x / 44, x, y))); p.outline(LINE); }); props.push({ baseY: 184.8, draw(ctx) { blit(ctx, pipe, 220, 4); } }); }
    A = { shell, props, light: lightMap(D.light), lamp: D.lamp?.img(), halo: D.lamp && halo(34, D.lamp.glow), far: D.lamp && halo(70, D.lamp.glow) };
    return A;
  };
  const lamps = (ctx, t) => {
    if (D.outdoor) { // string lights from the house to the trees
      for (let i = 0; i <= 44; i++) { const k = i / 44, x = Math.round(150 + k * 314), y = Math.round(14 + Math.sin(k * Math.PI * 3) ** 2 * 11); ctx.fillStyle = LINE; ctx.fillRect(x, y, 7, 1); if (i % 4 === 2) { ctx.fillRect(x + 1, y, 3, 2); ctx.fillStyle = Math.sin(t * 1.6 + i) > -0.6 ? '#fff2c4' : '#f3bd58'; ctx.fillRect(x + 1, y + 2, 3, 3); } }
      return;
    }
    for (const [x, y] of D.lamp.at) { ctx.fillStyle = LINE; ctx.fillRect(x, 5, 1, y + 3); blit(ctx, A.lamp, x - A.lamp.width / 2, y + 6); if (D.lamp.tassel) { ctx.fillStyle = R.gold[3]; const s = Math.round(Math.sin(t * 1.3 + x)); ctx.fillRect(x, y + 34, 1, 4); ctx.fillRect(x - 1 + s, y + 38, 3, 5); } }
  };
  return {
    name, FLOOR, SPAWN, COLLIDERS, EXIT: DOOR, preload: paint,
    get PROPS() { return paint().props; },
    draw(ctx, t = 0) {
      paint(); ctx.drawImage(A.shell, 0, 0); lamps(ctx, t);
      for (const [x, y] of D.steam) for (let i = 0; i < 4; i++) { const u = (t * 0.35 + i / 4) % 1; ctx.globalAlpha = 0.5 * (1 - u); ctx.fillStyle = PAL.white; ctx.fillRect(Math.round(x + Math.sin(u * 7 + i) * 3), Math.round(y - u * 18), 2, 2); } ctx.globalAlpha = 1;
    },
    drawForeground(ctx, t = 0) {
      paint(); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(A.light, 0, 0); ctx.globalCompositeOperation = 'lighter';
      if (D.lamp) D.lamp.at.forEach(([x, y], i) => { ctx.globalAlpha = (kind === 'teishoku' ? 0.12 : 0.26) + 0.03 * Math.sin(t * 3 + i * 2); ctx.drawImage(A.halo, x - 34, y - 14); ctx.globalAlpha *= 0.4; ctx.drawImage(A.far, x - 70, y - 50); });
      if (D.outdoor) for (let i = 0; i < 12; i++) { const u = (t * 0.05 + i / 12) % 1; ctx.globalAlpha = 0.5 * Math.sin(u * Math.PI); ctx.fillStyle = '#ffe9a8'; ctx.fillRect(Math.round((i * 73 + t * 6) % 460 + 10), Math.round(110 + (i * 37) % 130 - u * 20), 1, 1); }
      ctx.restore();
    },
  };
}
