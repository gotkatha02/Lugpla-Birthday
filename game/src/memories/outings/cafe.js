// The cat café: pale boards, low tables with legless chairs, shelves for climbing.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, blit, tone } from '../birthday/px.js';
import { closeup } from '../gifts/closeup.js';
import { LINE, planks, prop, box, frameRoom, homeBoard, crown, lightMap, multiply, flipped } from './kit.js';
import { sitting, walking, loaf, pawCushion, bag } from './cats.js';

const OAK = ['#a87a50', '#c4955f', '#d6aa72', '#e4bf88', '#efd2a0', '#f8e4bc'], CREAM = ['#dcc8a8', '#ecdcc0', '#f7ecd6', '#fdf7e8'];
const paw = (p, x, y, c, k = 1) => { p.ell(x, y + 2 * k, 3 * k, 2.4 * k, c); for (const [a, b] of [[-3.4, -1], [-1.2, -2.8], [1.4, -2.8], [3.6, -1]]) p.ell(x + a * k, y + b * k, 1.2 * k, 1.3 * k, c); };
/** Wall of stacked wooden blocks, light and dark. */
const blocks = (p, x0, y0, w, h) => { for (let j = 0; j * 9 < h; j++) for (let i = 0; i * 14 < w; i++) { const k = (i * 3 + j * 5) % 4, x = x0 + i * 14, y = y0 + j * 9, c = [OAK[1], OAK[3], '#8f6242', OAK[2]][k]; p.rect(x, y, 14, 9, '#6b4636'); p.rect(x + 1, y + 1, 12, 7, c); p.rect(x + 1, y + 1, 12, 1, k === 2 ? OAK[0] : OAK[4]); p.rect(x + 1 + (i + j) % 2 * 4, y + 4, 7, 1, 'rgba(80,44,30,.25)'); } };

const shell = () => sprite(480, 270, (p) => {
  p.each(0, 0, 480, 98, (x, y) => tone(CREAM, 0.95 - y / 170, x, y, 0.7)); planks(p, 480, OAK, 98, 13, 6);
  blocks(p, 332, 6, 140, 88); p.rect(330, 5, 2, 90, LINE);
  p.rect(8, 88, 322, 9, LINE); p.rect(8, 89, 322, 7, OAK[2]); p.rect(8, 89, 322, 1, OAK[4]); p.rect(8, 97, 464, 1, LINE); p.ctx.fillStyle = PAL.shadow; p.ctx.fillRect(8, 98, 464, 3);
  // way out
  box(p, 26, 30, 50, 67, R.wood, 2); p.each(31, 35, 40, 61, (x, y) => tone(['#8bba6e', '#c3da8f', '#f2efc4', '#fffaf0'], (y - 30) / 70, x, y)); p.rect(50, 35, 2, 61, R.wood[2]); for (const x of [31, 52]) { p.rect(x, 35, 19, 26, LINE); p.rect(x, 35, 19, 25, R.teal[3]); p.rect(x, 35, 19, 1, R.teal[4]); paw(p, x + 9, 48, PAL.white); } p.draw(homeBoard(), 34, 8); p.rect(32, 99, 38, 8, LINE); p.rect(33, 100, 36, 6, R.teal[2]); paw(p, 51, 102, R.teal[4], 0.7);
  // big window onto the trees at noon
  p.rect(92, 16, 116, 68, LINE); p.rect(93, 17, 114, 66, OAK[1]); p.each(97, 21, 106, 58, (x, y) => tone(['#8dbfe2', '#b9dcec', '#e4f0e6'], (y - 21) / 58, x, y)); p.ctx.save(); p.ctx.beginPath(); p.ctx.rect(97, 21, 106, 58); p.ctx.clip(); crown(p, 120, 70, 26, 18, R.green.slice(2), 34, 4, 7); crown(p, 180, 74, 30, 20, R.green.slice(2), 36, 9, 7); p.ctx.restore();
  for (const x of [131, 167]) { p.rect(x, 20, 3, 60, OAK[1]); p.rect(x, 20, 1, 60, OAK[3]); } p.rect(88, 82, 124, 6, LINE); p.rect(89, 83, 122, 4, OAK[4]); for (let i = 0; i < 14; i++) p.line(103 + i, 78 - i * 3, 108 + i, 78 - i * 3, 'rgba(255,255,255,.45)');
  // climbing shelves with a scratching post between them
  for (const [x, y, w] of [[222, 66, 44], [262, 44, 44], [286, 74, 38]]) { p.rect(x, y, w, 6, LINE); p.rect(x + 1, y + 1, w - 2, 4, OAK[3]); p.rect(x + 1, y + 1, w - 2, 1, OAK[5]); for (const k of [x + 5, x + w - 8]) { p.rect(k, y + 6, 3, 5, LINE); p.rect(k + 1, y + 6, 1, 4, OAK[1]); } }
  for (let i = 0; i < 5; i++) paw(p, 232 + i * 19, 24 - (i % 2) * 7, '#e3bfa0', 0.9);
  frameRoom(p);
});
const table = (w) => sprite(w, 40, (p) => { for (const x of [5, w - 13]) { p.rect(x, 20, 8, 20, LINE); p.rect(x + 1, 20, 6, 19, OAK[1]); p.rect(x + 1, 20, 1, 19, OAK[4]); } p.rect(0, 0, w, 24, LINE); p.each(1, 1, w - 2, 16, (x, y) => tone(OAK.slice(1), 0.7 + Math.sin(x * 0.07 + Math.sin(y * 0.9) * 1.8) * 0.18, x, y)); p.rect(1, 17, w - 2, 6, OAK[1]); p.rect(1, 17, w - 2, 1, OAK[4]); });
const legless = () => sprite(36, 38, (p) => { // seat on the floor with a bent wooden back
  p.each(1, 1, 9, 30, (x, y) => (x > 1 + y * 0.12 && x < 8 + y * 0.05 ? (y > 5 && y < 22 && x % 3 === 0 ? R.wood[1] : R.wood[x < 5 ? 4 : 3]) : null)); p.each(4, 27, 31, 9, (x, y) => tone(['#5a3028', '#7a4436', '#98594a', '#b0705c'], 0.95 - (y - 27) / 13, x, y)); p.rect(4, 35, 31, 2, OAK[1]); p.outline(LINE);
});
const cushion = (c) => sprite(34, 16, (p) => { p.ball(17, 8, 15, 6.5, c, 0.8); p.ell(17, 8, 2, 1, c[1]); p.outline(LINE); });
const catTree = () => sprite(60, 92, (p) => {
  const S = ['#a98a66', '#c9ab84', '#e2c9a2'], M = ['#6f9f95', '#93bfb2', '#b5d8ca', '#d2ebdf'];
  for (const [x, y, h] of [[14, 30, 56], [42, 12, 74]]) { p.each(x, y, 8, h, (a, b) => (b % 3 === 0 ? S[0] : S[a < x + 3 ? 2 : 1])); }
  for (const [x, y, w] of [[2, 26, 32], [28, 8, 32], [26, 52, 34], [0, 84, 60]]) { p.each(x, y, w, 7, (a, b) => tone(M, 0.95 - (b - y) / 9, a, b)); } box(p, 4, 58, 26, 27, ['#93bfb2', '#b5d8ca', '#d2ebdf', '#ebf7ef']); p.ell(17, 72, 8, 9, LINE); p.ell(17, 73, 7, 8, '#4d3a4e'); p.line(44, 15, 44, 28, S[2]); p.ball(44, 30, 3, 3, R.rose.slice(2), 0.5); p.outline(LINE);
});
const cup = (c) => sprite(20, 14, (p) => { p.ell(9, 11, 9, 2.4, PAL.white); p.each(4, 2, 11, 9, (x, y) => tone(c, 0.95 - (x - 4) / 14, x, y)); p.ell(9, 3, 4.5, 1.4, '#85503f'); p.rect(15, 4, 3, 4, c[2]); p.outline(LINE); });

let A = null;
const bake = () => A || (A = { shell: shell(), light: lightMap(480, '#efe4de', [[150, 120, 200, '#201c10'], [330, 190, 180, '#14100a']]), sleep: [0, 1].map((u) => loaf('fluff', 1, u)),
  props: [prop(catTree(), 398, 128, 28), prop(sprite(172, 42, (p) => { p.draw(legless(), 0, 4); p.draw(flipped(legless()), 136, 4); p.draw(table(100), 36, 2); }), 118, 174, 82), prop(sprite(100, 42, (p) => { p.draw(cup(R.teal.slice(2)), 12, 3); p.draw(cup(R.rose.slice(2)), 58, 6); }), 154, 174.5, 0), prop(cushion(R.teal.slice(0, 5)), 306, 156, 0), prop(cushion(R.teal.slice(0, 5)), 62, 172, 0), prop(cushion(R.wood.slice(1, 6)), 396, 236, 0)] });

export const place = {
  name: 'คาเฟ่แมว', preload: bake, FLOOR: { x: 14, y: 104, w: 452, h: 152 }, SPAWN: { x: 212, y: 212, dir: 'down', partner: { x: 238, y: 212, dir: 'down' } }, EXIT: { x: 28, y: 32, w: 46, h: 64 },
  COLLIDERS: [{ x: 398, y: 110, w: 60, h: 18 }, { x: 120, y: 152, w: 168, h: 22 }],
  get PROPS() { return bake().props; },
  draw(g, t = 0) { const a = bake(); g.drawImage(a.shell, 0, 0); blit(g, a.sleep[Math.sin(t * 1.6) > 0.2 ? 1 : 0], 266, 18); },
  drawForeground(g) {
    multiply(g, bake().light); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ffe9a8'; g.globalAlpha = 0.09; // noon sun through the window
    for (const x0 of [97, 134, 170]) for (let y = 100; y < 196; y++) g.fillRect(x0 + Math.round((y - 60) * 0.42), y, 33, 1); g.restore();
  },
};

/* ---- close-up: the three of them, waiting to be stroked ---- */
let S = null;
const big = () => S || (S = {
  bg: sprite(480, 270, (p) => { p.each(0, 0, 480, 62, (x, y) => tone(CREAM, 0.8 - y / 120, x, y)); blocks(p, 304, 0, 180, 60); planks(p, 480, OAK, 62, 26, 11); p.rect(0, 60, 480, 3, LINE);
    const t = table(100); p.ctx.imageSmoothingEnabled = false; p.ctx.drawImage(t, 60, 8, 200, 80); p.ctx.drawImage(flipped(legless()), 262, 24, 72, 76); p.draw(pawCushion(3), 206, 66); }),
  cats: ['white', 'tux', 'fluff'].map((n) => [0, 1].map((m) => [0, 1].map((w) => (n === 'white' ? walking(n, 4, w, m) : sitting(n, 4, m, w * 1.2))))), bag: bag(3), light: lightMap(480, '#e8dcd8', [[170, 90, 280, '#2a2414']]),
});
const CATS = [['white', 18, 50, 176, 152], ['tux', 172, 98, 144, 168], ['fluff', 318, 76, 144, 168]];
export const catScene = closeup({
  parts: CATS.map(([id, x, y, w, h]) => ({ id, x: x + 14, y: y + 10, w: w - 34, h: h - 20 })).concat({ id: 'bag', x: 42, y: 176, w: 90, h: 76 }, { id: 'paw', x: 240, y: 62, w: 86, h: 40 }),
  start: 'แมวสามตัวเดินมาหา แตะเพื่อลูบเบาๆ', finale: 'ลูบครบทุกตัวแล้ว ได้ยินเสียงครืดๆ ไหม', tint: R.teal[3],
  enter(st) { big(); st.love = [0, 0, 0]; }, update(st, dt) { st.love = st.love.map((v) => Math.max(0, v - dt)); },
  tap(id, st, fx, api) {
    const i = CATS.findIndex((c) => c[0] === id);
    if (i >= 0) { const [, x, y, w] = CATS[i]; st.love[i] = 2; api.sfx('pop'); fx.hearts(x + w / 2, y + 18, 7); return ['ตัวขาวหางชี้ อารมณ์ดีอยู่แน่ๆ', 'ตัวเทาขาวขนสั้น นั่งนิ่งให้ลูบ', 'ตัวเทาขาวขนฟู หลับตาพริ้มเลย'][i]; }
    api.sfx('blip'); return id === 'bag' ? 'กระเป๋าสีครีมที่วางไว้บนพื้น แมวสนใจมาก' : 'เบาะสีเขียวมิ้นต์ รูปอุ้งเท้าแมว';
  },
  draw(g, st) {
    const a = big(), t = st.t; g.drawImage(a.bg, 0, 0);
    CATS.forEach(([, x, y, w, h], i) => { const m = st.love[i] > 0 || (t + i * 1.3) % 4.1 < 0.14 ? 1 : 0, sw = Math.sin(t * 1.8 + i * 2) > 0 ? 1 : 0; g.fillStyle = PAL.shadow; g.fillRect(x + 16, y + h - 12, w - 36, 8); blit(g, a.cats[i][m][i ? sw : 0], x, y + (st.love[i] > 0 ? Math.round(Math.sin(t * 22) * 0.6) : 0)); });
    g.fillStyle = PAL.shadow; g.fillRect(46, 248, 92, 7); blit(g, a.bag, 38, 150); multiply(g, a.light);
  },
});
