// The shop where they picked the ornaments, as a place to walk in.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, rng, blit, shadow, halo } from '../birthday/px.js';
import { text, textWidth } from '../christmas/px.js';
import { bauble, treeTier, treeStand, treeStar, HANG, TIERS } from './art.js';

const W = 600, H = 270, WALL = 98;
const OAK = ['#8a5f42', '#a87a50', '#c49663', '#d8b07c', '#e8c898', '#f5dfb8'];

const LETTERS = (p, s, x, y, k, c) => { const t = sprite(textWidth(s), 5, (q) => text(q.ctx, s, 0, 0, c)); p.ctx.drawImage(t, x, y, t.width * k, 5 * k); };

// A tall shelf unit: `rows` are painters fn(p, x, y, w) with y the board they stand on.
const unit = (w, h, head, rows) => sprite(w, h, (p) => {
  p.rect(1, 1, w - 2, h - 2, '#fffaf0'); p.each(3, 14, w - 6, h - 18, (x, y) => tone(R.cream, 0.7 - (y - 14) / h * 0.3, x, y, 0.4)); p.rect(1, 1, w - 2, 12, head[1]); p.rect(1, 1, w - 2, 1, head[2]); p.rect(1, 12, w - 2, 1, head[0]);
  LETTERS(p, head[3], Math.round((w - textWidth(head[3])) / 2), 4, 1, '#fffaf0');
  const step = (h - 18) / rows.length;
  rows.forEach((fn, i) => { const y = Math.round(14 + step * (i + 1)); fn(p, 5, y, w - 10); p.rect(1, y, w - 2, 3, OAK[3]); p.rect(1, y, w - 2, 1, OAK[5]); p.rect(1, y + 2, w - 2, 1, OAK[1]); });
  p.rect(1, h - 4, w - 2, 3, OAK[1]); p.outline(PAL.outline);
});
const pack = (kind, look) => sprite(26, 25, (p) => {
  p.each(1, 1, 24, 23, (x, y) => (Math.abs(x + 0.5 - 13) < 2 + (y - 1) * 0.46 ? '#dbe0e2' : null));
  [[13, 7], [9, 13], [17, 13], [6, 19], [13, 19], [20, 19]].forEach(([x, y], i) => p.draw(bauble(2.6, kind, i % 2 ? look : 'plain'), x - 5.6, y - 7.6)); p.rect(10, 0, 7, 3, R.ink[1]); p.outline(PAL.outline);
});
const packs = (kinds) => (p, x, y, w) => { const n = Math.floor(w / 24); for (let i = 0; i < n; i++) p.draw(pack(kinds[i % kinds.length], 'glitter'), x + i * (w / n) - 1, y - 25); };
const tubes = (p, x, y, w) => { for (let i = 0; i < w / 9; i++) { const k = ['silver', 'gold', 'red'][Math.floor(i / 3) % 3]; for (let j = 0; j < 3; j++) p.draw(bauble(2.6, k, 'plain'), x + i * 9 - 1, y - 9 - j * 6); } };
const pens = (p, x, y, w) => { const r = rng(5); for (let c = 0; c < w / 17; c++) { const a = x + c * 17; for (let i = 0; i < 6; i++) { const q = [R.rose, R.blue, R.gold, R.green, R.peri, R.red][(i + c) % 6]; p.rect(a + 1 + i * 2, y - 14 - r() * 6, 2, 14, q[3]); } p.rect(a, y - 9, 14, 9, [R.rose, R.teal, R.peri][c % 3][4]); p.rect(a, y - 9, 14, 1, '#fffaf0'); } };
const books = (p, x, y, w) => { const r = rng(12); let a = x; while (a < x + w - 4) { const c = [R.blue, R.gold, R.rose, R.teal, R.red, R.peri][(r() * 6) | 0], b = 4 + (r() * 4 | 0), h = 13 + r() * 7 | 0; p.rect(a, y - h, b, h, c[3]); p.rect(a, y - h, 1, h, c[4]); p.rect(a + 1, y - h + 3, b - 2, 2, '#fffaf0'); a += b; } };
const plush = (cols) => (p, x, y, w) => { const n = Math.floor(w / 19); for (let i = 0; i < n; i++) { const c = cols[i % cols.length], a = x + 9 + i * (w / n), q = sprite(20, 24, (s) => { for (const d of [-5, 5]) s.ball(10 + d, 5, 3, 3.4, c); s.ball(10, 17, 6.4, 6, c); s.ball(10, 9, 7, 6, c, 0.4, 0.05); s.px(7, 9, R.ink[0]); s.px(12, 9, R.ink[0]); s.px(9, 11, R.rose[2]); s.px(10, 11, R.rose[2]); s.outline(); }); p.draw(q, a - 10, y - 23); } };
const cups = (p, x, y, w) => { const n = Math.floor(w / 16); for (let i = 0; i < n; i++) { const c = [R.rose, R.teal, R.gold, R.peri][i % 4], a = x + i * 16; p.each(a, y - 13, 11, 13, (u, v) => tone(c.slice(2), 0.8 - (u - a) / 18, u, v, 0.4)); p.rect(a, y - 15, 11, 3, '#fffaf0'); p.rect(a + 7, y - 20, 1, 6, R.red[3]); p.map(['h.h', 'hhh', '.h.'], { h: '#fffaf0' }, a + 4, y - 9); } };

const table = sprite.bind(null, 116, 58, (p) => {
  for (const x of [8, 102]) { p.rect(x, 34, 6, 22, OAK[1]); p.rect(x, 34, 2, 22, OAK[3]); }
  p.rect(2, 22, 112, 14, OAK[3]); p.each(2, 22, 112, 14, (x, y) => tone(OAK.slice(1, 5), 0.8 - (y - 22) / 24, x, y, 0.3)); p.rect(2, 22, 112, 1, OAK[5]);
  const r = rng(3);
  [['gold', 'tinsel'], ['silver', 'glitter'], ['red', 'plain']].forEach(([k, look], j) => {
    const x = 6 + j * 36; for (let i = 0; i < 11; i++) p.draw(bauble(3.4, k, i % 3 ? look : 'facet', i), x + 1 + r() * 20, 1 + r() * 9);
    p.each(x, 15, 32, 13, (a, b) => ((a - x + (b >> 1) * 3) % 6 < 3 ? OAK[b % 3 ? 4 : 2] : OAK[b % 3 ? 3 : 1])); p.rect(x, 14, 32, 2, OAK[5]); p.rect(x + 10, 19, 12, 6, R.ink[1]); p.rect(x + 12, 21, 8, 1, '#ffffff');
  });
  p.outline(PAL.outline);
});
const displayTree = () => sprite(76, 116, (p) => {
  p.draw(treeStand(66, 100), 0, 8); for (let i = 0; i < TIERS; i++) { p.draw(treeTier(66, 100, i), 0, 8); for (const [a, b, t, k] of HANG) if (t === i) p.draw(bauble(2.6, k, 'plain'), 4 + a * 66 - 5, 12 + b * 100 - 5); }
  p.draw(treeStar(7), 28, 0);
});
const counter = () => sprite(92, 66, (p) => {
  p.each(2, 24, 88, 40, (x, y) => ((x - 2) % 11 === 0 ? OAK[1] : tone(OAK.slice(1, 5), 0.74 - (y - 24) / 90, x, y, 0.4))); p.rect(0, 20, 92, 5, OAK[4]); p.rect(0, 20, 92, 1, OAK[5]); p.rect(2, 60, 88, 4, OAK[0]);
  p.rect(12, 6, 26, 15, R.steel[1]); p.rect(14, 8, 22, 10, R.teal[4]); p.rect(16, 10, 12, 1, '#fffaf0'); p.rect(16, 13, 8, 1, '#fffaf0'); p.rect(22, 18, 6, 3, R.steel[2]);
  p.rect(56, 8, 18, 13, R.red[3]); p.rect(56, 8, 18, 2, '#fffaf0'); p.rect(64, 8, 2, 13, '#fffaf0'); p.map(['h.h', 'hhh', '.h.'], { h: '#fffaf0' }, 58, 13); p.map(['.h.h.', 'hhhhh', 'hhhhh', '.hhh.', '..h..'], { h: R.red[3] }, 43, 40); p.outline(PAL.outline);
});

// Shopping baskets stacked by the way in.
const baskets = () => sprite(48, 44, (p) => {
  for (let i = 4; i >= 0; i--) { const y = 12 + i * 5; p.each(2, y, 44, 12, (x, b) => (Math.abs(x + 0.5 - 24) < 22 - (b - y) * 0.3 ? (b - y < 3 ? R.red[4] : (x % 4 < 2 && b - y > 4 && b - y < 10) ? R.red[1] : R.red[3]) : null)); p.rect(2, y, 44, 1, R.red[5]); }
  p.curve(5, 13, 24, -6, 43, 13, R.ink[2], 2); p.outline(PAL.outline);
});

let A = null;
function paint() {
  if (A) return A;
  const kitty = [R.rose.slice(1), R.cream, R.peri], bears = [R.wood.slice(2), R.cream, R.rose.slice(1)];
  const at = (img, x, baseY, shade) => ({ baseY, draw(ctx) { shadow(ctx, x + img.width / 2, baseY - 1, shade, 3, PAL.shadow); blit(ctx, img, x, baseY - img.height); } });
  A = {
    shell: sprite(W, H, (p) => {
      p.each(0, 0, W, WALL, (x, y) => tone(['#e8c9a8', '#f3dcc0', '#fbecd6', '#fff8ea'], 0.94 - y / 220 - ((x >> 3) & 1 ? 0.08 : 0), x, y, 0.6));
      p.rect(0, 0, W, 5, PAL.outline); p.rect(0, 5, W, 3, OAK[4]);
      // sign over the shelves
      p.rect(212, 7, 152, 22, PAL.outline); p.rect(213, 8, 150, 20, R.red[3]); p.rect(213, 8, 150, 1, R.red[5]); p.rect(213, 27, 150, 1, R.red[1]); LETTERS(p, 'MOSHI MOSHI', 224, 11, 3, '#fffaf0');
      // door to the street with afternoon light
      p.rect(22, 26, 54, 73, PAL.outline); p.rect(24, 28, 50, 71, OAK[2]); p.rect(24, 28, 50, 1, OAK[4]); p.rect(28, 32, 42, 66, PAL.outline);
      p.each(29, 33, 40, 65, (x, y) => (y > 78 ? '#c9b8a8' : y > 62 ? tone([R.green[2], R.green[3], R.green[4]], 0.5 + Math.sin(x * 0.7) * 0.4, x, y) : tone(['#8cc4e4', '#b4dcf0', '#e2f3f8'], (y - 33) / 30, x, y))); p.rect(48, 33, 2, 65, OAK[1]);
      for (let i = 0; i < 16; i++) { p.px(33 + i, 60 - i, '#ffffff'); p.px(34 + i, 60 - i, '#ffffff'); } p.rect(45, 64, 2, 8, R.gold[4]); p.rect(51, 64, 2, 8, R.gold[4]);
      p.rect(0, WALL - 6, 22, 5, OAK[3]); p.rect(76, WALL - 6, W - 76, 5, OAK[3]); p.rect(76, WALL - 6, W - 76, 1, OAK[5]); p.rect(0, WALL - 1, W, 1, PAL.outline);
      // long pale planks
      const r = rng(17);
      for (let y = WALL, k = 0; y < H; y += 12, k++) { let x = -r() * 70; while (x < W) { const l = 60 + r() * 60, b = 0.5 + r() * 0.24; p.each(Math.max(0, x), y, Math.min(W, x + l) - Math.max(0, x), 12, (a, c) => (c === y ? OAK[1] : a === Math.floor(Math.max(0, x)) ? OAK[1] : tone(OAK.slice(1), b + Math.sin((a + k * 40) * 0.05 + Math.sin(c * 1.3) * 1.5) * 0.09, a, c, 0.5))); x += l; } }
      p.ctx.fillStyle = PAL.shadow; p.ctx.fillRect(0, WALL, W, 3);
      p.rect(26, 101, 46, 11, PAL.outline); p.rect(27, 102, 44, 9, R.red[2]); p.rect(29, 104, 40, 5, R.red[3]); p.map(['h.h', 'hhh', '.h.'], { h: '#fffaf0' }, 47, 105);
      p.rect(0, 0, 4, H, PAL.outline); p.rect(W - 4, 0, 4, H, PAL.outline); p.rect(0, H - 4, W, 4, PAL.outline);
      // light from the door on the floor
      p.each(20, 112, 90, 90, (x, y) => (x > 26 + (y - 112) * 0.3 && x < 74 + (y - 112) * 0.36 && ((x + y) & 1) ? '#fdeccb' : null));
    }),
    props: [
      at(unit(112, 88, ['#1c3336', R.green[2], R.green[4], 'CHRISTMAS'], [packs(['gold', 'silver', 'red']), tubes, packs(['red', 'gold', 'silver'])]), 96, 120, 54),
      at(unit(112, 88, [R.blue[1], R.blue[3], R.blue[4], 'STATIONERY'], [pens, books, pens]), 232, 120, 54),
      at(unit(112, 88, [R.rose[1], R.rose[2], R.rose[4], 'TOYS'], [plush(kitty), cups, plush(bears)]), 368, 120, 54),
      at(table(), 190, 200, 54), at(displayTree(), 498, 128, 22), at(counter(), 440, 238, 44), at(baskets(), 34, 240, 20),
    ],
    lamp: sprite(30, 14, (p) => { p.each(1, 3, 28, 9, (x, y) => (Math.abs(x + 0.5 - 15) < 5 + (y - 3) * 1.1 ? tone(R.red.slice(1), 0.8 - x / 40, x, y, 0.3) : null)); p.rect(5, 12, 20, 1, '#fff2c4'); p.rect(14, 0, 2, 4, R.ink[1]); p.outline(PAL.outline); }),
    glow: halo(56, 60, [[0.35, 'rgba(255,224,160,.13)'], [0.7, 'rgba(255,214,140,.08)'], [1, 'rgba(255,204,130,.04)']]),
  };
  return A;
}

export const place = {
  name: 'ร้าน Moshi Moshi', width: W,
  FLOOR: { x: 10, y: 104, w: W - 20, h: 156 },
  SPAWN: { x: 128, y: 164, dir: 'up', partner: { x: 154, y: 164, dir: 'up' } },
  EXIT: { x: 24, y: 28, w: 50, h: 71 },
  COLLIDERS: [
    { id: 'shelves', x: 96, y: 98, w: 384, h: 23 }, { id: 'table', x: 194, y: 182, w: 108, h: 18 },
    { id: 'tree', x: 516, y: 112, w: 40, h: 16 }, { id: 'baskets', x: 38, y: 224, w: 42, h: 16 }, { id: 'counter', x: 440, y: 214, w: 92, h: 24 },
  ],
  preload: paint,
  get PROPS() { return paint().props; },
  draw(ctx) { ctx.drawImage(paint().shell, 0, 0); },
  drawForeground(ctx, t = 0) {
    for (const x of [150, 420, 560]) blit(ctx, A.lamp, x - 15, 4);
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.9 + 0.1 * Math.sin(t * 1.3); for (const x of [150, 420, 560]) blit(ctx, A.glow, x - 56, -20); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  },
};
