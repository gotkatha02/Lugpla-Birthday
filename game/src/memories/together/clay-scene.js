// Clay table: every bag opened adds a piece to a pair of clay dolls.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, shadow, rng, clamp, backOut } from '../birthday/px.js';
import { closeup } from '../gifts/closeup.js';
import { inHeart } from '../gifts/art.js';
import { CLAY, clayBag } from './art.js';

const BAGS = [
  { id: 'skin', x: 10, y: 14, c: ['orange', 'yellow', 'white', 'skin', 'skin', 'pink', 'skin', 'orange'], say: 'สีเนื้อ ปั้นหน้ากลมๆ สองคน', from: 'skin' },
  { id: 'hair', x: 10, y: 92, c: ['brown', 'purple', 'blue', 'brown', 'pink', 'brown', 'green', 'purple'], say: 'สีน้ำตาล เป็นผมยาวกับผมสั้น', from: 'brown' },
  { id: 'shirt', x: 10, y: 170, c: ['blue', 'white', 'purple', 'blue', 'green', 'blue', 'yellow', 'white'], say: 'สีน้ำเงินกับสีขาว ใส่เสื้อให้ครบคู่', from: 'blue' },
  { id: 'heart', x: 374, y: 14, c: ['pink', 'orange', 'pink', 'yellow', 'purple', 'pink', 'white', 'pink'], say: 'สีชมพู ปั้นหัวใจไว้ตรงกลาง', from: 'pink' },
  { id: 'cat', x: 374, y: 92, c: ['white', 'blue', 'white', 'pink', 'green', 'white', 'yellow', 'purple'], say: 'สีขาว ได้แมวมาหนึ่งตัว', from: 'white' },
  { id: 'flower', x: 374, y: 170, c: ['green', 'yellow', 'orange', 'green', 'yellow', 'green', 'blue', 'pink'], say: 'สีเขียวกับเหลือง เป็นสวนดอกไม้เล็กๆ', from: 'green' },
];
const W = 200, H = 160, OX = 140, OY = 52; // the dolls' sheet on the board

// Pieces of the pair in drawing order. Each is painted on a sheet of its own.
const PIECES = [
  ['flower', (p) => {
    p.ell(100, 146, 92, 9, CLAY.green[0]); p.ell(100, 144, 92, 9, (x, y, nx, ny) => tone(CLAY.green, 0.66 - ny * 0.3 - nx * 0.12, x, y));
    [[17, 128, 'yellow'], [30, 134, 'pink'], [172, 134, 'blue'], [184, 126, 'orange']].forEach(([x, y, c]) => {
      p.line(x, y, x, 143, CLAY.green[1], 2); for (let i = 0; i < 5; i++) p.ball(x + Math.cos(i * 1.257 - 1.57) * 5, y + Math.sin(i * 1.257 - 1.57) * 5, 3.6, 3.6, CLAY[c]); p.ball(x, y, 2.6, 2.6, c === 'yellow' ? CLAY.orange : CLAY.yellow);
    });
  }],
  ['hair', (p) => { p.ball(134, 62, 30, 33, CLAY.brown); p.each(105, 62, 58, 42, (x, y) => (Math.abs(x + 0.5 - 134) < 29 - Math.max(0, y - 94) * 0.7 ? tone(CLAY.brown, 0.62 - (x - 105) / 110 + ((x % 7) < 2 ? 0.14 : 0), x, y) : null)); }],
  ['shirt', (p) => {
    for (const [cx, top, leg] of [[66, 'blue', 'white'], [134, 'white', 'purple']]) {
      for (const d of [-9, 9]) { p.ball(cx + d, 131, 8.5, 11, CLAY[leg], 0.4, leg === 'purple' ? -0.2 : -0.08); p.ball(cx + d, 142, 9, 4.6, CLAY.white, 0.4, -0.05); }
      for (const d of [-1, 1]) p.ball(cx + d * 22, 102, 7, 11, CLAY[top], 0.4, -0.06);
      p.ball(cx, 108, 20, 21, CLAY[top], 0.4, -0.02);
    }
    p.map(['.h.h.', 'hhhhh', 'hhhhh', '.hhh.', '..h..'], { h: CLAY.pink[1] }, 132, 105);
  }],
  ['skin', (p) => {
    for (const cx of [66, 134]) {
      for (const d of [-1, 1]) p.ball(cx + d * 23, 115, 5.4, 5.4, CLAY.skin);
      p.ball(cx, 60, 27, 26, CLAY.skin, 0.4, 0.06); if (cx === 66) for (const d of [-1, 1]) p.ball(cx + d * 27, 64, 5, 6, CLAY.skin);
      for (const d of [-1, 1]) { p.ell(cx + d * 10, 65, 2.6, 3.4, R.ink[0]); p.px(cx + d * 10 - 1, 63, '#ffffff'); p.ell(cx + d * 17, 73, 4.4, 2.6, CLAY.pink[2]); }
      p.curve(cx - 4, 74, cx, 78, cx + 4, 74, CLAY.skin[0]);
    }
  }],
  ['hair', (p) => {
    // short hair with a few tufts, and round glasses
    p.ell(66, 51, 29, 22, (x, y, nx, ny) => (y > 52 + Math.sin(x * 0.55) * 3 - Math.abs(nx) * -7 ? null : tone(CLAY.brown.slice(0, 4), 0.55 - nx * 0.3 - ny * 0.42 + (x % 8 < 2 ? 0.1 : 0), x, y)));
    for (const [x, y] of [[52, 31], [63, 28], [76, 30], [86, 38]]) p.ball(x, y, 7, 5, CLAY.brown.slice(0, 4));
    for (const d of [-10, 10]) for (let a = 0; a < 6.3; a += 0.1) p.px(66 + d + Math.cos(a) * 7, 65 + Math.sin(a) * 6.4, CLAY.brown[2]); p.rect(63, 64, 6, 1, CLAY.brown[2]);
    // parted fringe
    p.ell(134, 52, 29, 23, (x, y, nx, ny) => (y > 40 + Math.abs(x - 132) * 0.55 + (Math.abs(nx) > 0.8 ? 20 : 0) ? null : tone(CLAY.brown, 0.56 - nx * 0.3 - ny * 0.36 + (x % 8 < 2 ? 0.12 : 0), x, y)));
  }],
  ['heart', (p) => p.each(84, 92, 32, 32, (x, y) => { const a = (x + 0.5 - 100) / 15, b = (y + 0.5 - 107) / 14; return inHeart(a, b) ? tone(CLAY.pink, 0.72 - a * 0.26 - b * 0.34 + (Math.hypot(a + 0.45, b + 0.45) < 0.2 ? 0.4 : 0), x, y) : null; })],
  ['cat', (p) => {
    p.ball(107, 141, 15, 9, CLAY.white); p.ball(92, 135, 10, 9, CLAY.white, 0.4, 0.04); for (const d of [-6, 6]) { p.ball(92 + d, 127, 3, 4, CLAY.white); p.px(92 + d, 127, CLAY.pink[3]); }
    p.curve(119, 140, 130, 138, 126, 129, CLAY.white[2], 4); p.rect(87, 135, 3, 1, R.ink[1]); p.rect(94, 135, 3, 1, R.ink[1]); p.px(91, 137, CLAY.pink[1]); p.px(92, 137, CLAY.pink[1]);
  }],
];
export const clayDone = new Set(); // which bags have been used; the room shows the same pair

let A = null;
export function clayArt() {
  if (A) return A;
  const r = rng(9);
  A = {
    bags: BAGS.map((b, i) => clayBag(92, 62, b.c, i * 7 + 3)),
    pieces: PIECES.map(([id, fn]) => ({ id, img: sprite(W, H, (p) => { fn(p); p.outline(); }) })),
    bg: sprite(480, 270, (p) => {
      p.each(0, 0, 480, 270, (x, y) => { const b = Math.floor(y / 34), v = y % 34; return v === 0 ? R.wood[1] : v === 1 ? R.wood[5] : tone(R.wood.slice(2, 6), 0.62 + (b % 3) * 0.08 - Math.hypot(x - 240, y - 120) / 620 + Math.sin(v * 0.8 + Math.sin(x * 0.02 + b * 2) * 3) * 0.08, x, y, 0.7); });
      // cutting mat with a grid
      p.rect(118, 16, 246, 222, 'rgba(46,24,48,.3)'); p.rect(114, 12, 246, 222, PAL.outline); p.rect(115, 13, 244, 220, R.teal[4]);
      p.each(118, 16, 238, 214, (x, y) => ((x - 118) % 17 === 0 || (y - 16) % 17 === 0 ? R.teal[3] : tone(R.teal.slice(3), 0.5 - Math.hypot(x - 240, y - 110) / 700, x, y, 0.5)));
      p.rect(118, 16, 238, 1, R.teal[5]);
      // pink clay tools, and crumbs
      for (const [x, y, x2, y2] of [[126, 214, 176, 224], [130, 221, 172, 229]]) { p.line(x, y + 2, x2, y2 + 2, 'rgba(31,59,77,.4)', 3); p.line(x, y, x2, y2, CLAY.pink[0], 4); p.line(x, y - 1, x2, y2 - 1, CLAY.pink[2], 2); }
      for (let i = 0; i < 46; i++) { const c = Object.values(CLAY)[(r() * 6) | 0], x = 124 + r() * 226, y = 22 + r() * 204; p.rect(x, y, 2, 2, c[2]); p.px(x, y, c[3]); p.px(x + 1, y + 2, R.teal[2]); }
    }),
  };
  return A;
}
/** The pair as made so far. */
export const dolls = () => sprite(W, H, (p) => { for (const q of clayArt().pieces) if (clayDone.has(q.id)) p.draw(q.img, 0, 0); });

export const clayScene = closeup({
  parts: BAGS.map(({ id, x, y }) => ({ id, x, y, w: 96, h: 66 })),
  start: 'แกะถุงดินปั้นทีละถุง แล้วมาปั้นด้วยกัน',
  finale: 'เสร็จแล้ว เป็นเราสองคนกับแมวหนึ่งตัว',
  tint: CLAY.pink[2],
  enter(st) { clayArt(); st.at = Object.fromEntries([...clayDone].map((id) => [id, -9])); st.wob = 0; },
  update(st, dt, fx, api) {
    st.wob = Math.max(0, st.wob - dt * 1.5);
    for (const b of BAGS) if (st.at[b.id] !== undefined && !clayDone.has(b.id) && st.t - st.at[b.id] > 0.55) { clayDone.add(b.id); st.wob = 1; api.sfx('sparkle'); fx.sparks(240, 140, 16, CLAY[b.from].slice(2), 90); }
  },
  tap(id, st, fx, api) {
    const b = BAGS.find((q) => q.id === id);
    api.sfx('pop'); if (st.at[id] === undefined) st.at[id] = st.t; else { st.wob = 1; fx.hearts(240, 90, 3); }
    return b.say;
  },
  draw(ctx, st) {
    ctx.drawImage(A.bg, 0, 0);
    if (clayDone.size) shadow(ctx, OX + 102, OY + 148, 74, 6, 'rgba(31,59,77,.35)');
    for (const q of A.pieces) {
      if (!clayDone.has(q.id)) continue;
      const k = clamp((st.t - st.at[q.id] - 0.55) / 0.4), sq = Math.sin(st.wob * 12) * st.wob * 3;
      const h = Math.round(H * (0.9 + 0.1 * backOut(k)) + sq); ctx.drawImage(q.img, OX, OY + H - h - Math.round((1 - k) * 8), W, h);
    }
    BAGS.forEach((b, i) => {
      const since = st.at[b.id] === undefined ? 9 : st.t - st.at[b.id], j = since < 0.4 ? Math.round(Math.sin(since * 40) * 2) : 0;
      shadow(ctx, b.x + 50, b.y + 64, 46, 4, 'rgba(46,24,48,.3)'); blit(ctx, A.bags[i], b.x + j, b.y);
      if (since < 0.55) { // a lump of clay flies to the board
        const k = since / 0.55, x = b.x + 48 + (240 - b.x - 48) * k, y = b.y + 30 + (140 - b.y - 30) * k - Math.sin(k * Math.PI) * 34, c = CLAY[b.from];
        ctx.fillStyle = c[0]; ctx.fillRect(Math.round(x) - 8, Math.round(y) - 6, 16, 12); ctx.fillRect(Math.round(x) - 6, Math.round(y) - 8, 12, 16);
        ctx.fillStyle = c[2]; ctx.fillRect(Math.round(x) - 7, Math.round(y) - 6, 14, 11); ctx.fillStyle = c[3]; ctx.fillRect(Math.round(x) - 5, Math.round(y) - 6, 7, 5);
      }
    });
  },
});
