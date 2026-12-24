// The packs of ornaments held up to look at. Every ball is a little different.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit } from '../birthday/px.js';
import { limb } from '../trips/paint.js';
import { closeup } from '../gifts/closeup.js';
import { poly, fur } from '../gifts/art.js';
import { bauble, layer, limbOn, SKIN_A } from './art.js';

const OAK = ['#8a5f42', '#a87a50', '#c49663', '#d8b07c', '#e8c898'];
// Triangle pack, apex up: [x, y, look, kind]
const BALLS = [
  [216, 60, 'facet', 'gold'],
  [194, 97, 'glitter', 'silver'], [238, 97, 'facet', 'gold'],
  [172, 135, 'tinsel', 'gold'], [216, 134, 'glitter', 'silver'], [260, 135, 'glitter', 'silver'],
  [150, 173, 'glitter', 'silver'], [194, 172, 'facet', 'gold'], [238, 173, 'tinsel', 'gold'], [282, 172, 'glitter', 'silver'],
];
let A = null;
function paint() {
  const big = {}; const get = (k, l, s) => (big[k + l + s] ||= bauble(19, k, l, s));
  A = {
    balls: BALLS.map(([, , l, k], i) => get(k, l, i % 2)),
    bg: sprite(480, 270, (p) => {
      // shop floor seen from above, planks running diagonally
      p.each(0, 0, 480, 270, (x, y) => { const u = x * 0.96 + y * 0.28, v = y * 0.96 - x * 0.28 + 200, b = Math.floor(v / 40), e = v % 40; return e < 1.2 ? OAK[0] : tone(OAK.slice(1), 0.56 + (b % 3) * 0.12 + Math.sin(e * 0.6 + Math.sin(u * 0.022 + b * 2) * 3) * 0.1 - Math.hypot(x - 230, y - 120) / 900, x, y, 0.7); });
      // corner of the pen shelf
      poly(p, [[396, 0], [480, 0], [480, 74], [440, 60]], '#fffaf0'); for (let i = 0; i < 13; i++) { const c = [R.rose, R.gold, R.blue, R.red, R.teal][i % 5]; p.line(404 + i * 6, 2 + i * 2.6, 412 + i * 6, 30 + i * 2.6, c[1], 5); p.line(404 + i * 6, 2 + i * 2.6, 412 + i * 6, 30 + i * 2.6, c[3], 3); }
      // the red pack behind
      poly(p, [[118, 22], [40, 196], [196, 196]], 'rgba(46,24,48,.35)');
      const red = sprite(200, 200, (q) => { poly(q, [[92, 10], [8, 184], [176, 184]], '#e8c4c4'); [[92, 48], [74, 82], [110, 82], [56, 118], [92, 118], [38, 154], [74, 154]].forEach(([x, y], i) => q.draw(bauble(16, 'red', i % 2 ? 'glitter' : 'facet', i), x - 19, y - 21)); q.rect(78, 4, 28, 20, R.ink[1]); q.rect(82, 9, 20, 2, '#ffffff'); q.rect(86, 14, 12, 5, '#ffffff'); q.outline(PAL.outline); });
      p.draw(red, 18, 8);
    }),
    // stiff clear plastic round the triangle
    back: sprite(480, 270, (p) => { poly(p, [[216, 18], [222, 18], [324, 198], [314, 206], [118, 206], [108, 198]], 'rgba(46,24,48,.28)'); poly(p, [[210, 14], [222, 14], [318, 192], [308, 200], [124, 200], [114, 192]], '#cfd6da'); poly(p, [[213, 22], [219, 22], [308, 190], [304, 194], [128, 194], [124, 190]], '#a8b2ba'); p.outline(PAL.outline); }),
    front: sprite(480, 270, (p) => {
      for (const [x, y, n] of [[128, 184, 60], [136, 184, 34], [268, 120, 26], [226, 40, 12]]) for (let i = 0; i < n; i++) { p.px(x + i * 0.54, y - i, '#ffffff'); p.px(x + 1 + i * 0.54, y - i, '#ffffff'); }
      p.rect(198, 8, 36, 24, PAL.outline); p.rect(199, 9, 34, 22, R.ink[1]); p.rect(204, 14, 24, 2, '#ffffff'); p.rect(208, 20, 16, 6, '#fffaf0'); p.map(['h.h', 'hhh', '.h.'], { h: R.red[3] }, 214, 21);
    }),
    // clear tube of small silver balls, held by hand
    tube: sprite(66, 250, (p) => {
      p.rect(12, 4, 42, 240, '#c4ccd2'); p.rect(14, 6, 38, 236, '#98a2ac');
      for (let i = 0; i < 6; i++) p.draw(bauble(15, 'silver', ['glitter', 'plain', 'facet'][i % 3], i), 15, 4 + i * 39);
      for (let y = 8; y < 238; y++) { if (y % 60 < 44) p.rect(16, y, 2, 1, '#ffffff'); } p.rect(12, 4, 42, 8, R.ink[1]); p.rect(18, 7, 30, 2, '#ffffff'); p.outline(PAL.outline);
    }),
    hand: sprite(480, 270, ({ ctx: g }) => {
      limbOn(g, [[500, 206, 40], [452, 176, 30], [424, 164, 24]], SKIN_A, -0.02, '#7a4438');
      for (const [y, x] of [[132, 366], [154, 360], [176, 362], [197, 370]]) limbOn(g, [[424, y + 6, 13], [396, y, 12], [x + 6, y + 2, 10]], SKIN_A, 0.05, '#7a4438');
      for (const [y, x] of [[134, 362], [156, 356], [178, 358], [199, 366]]) layer(g, (q) => { q.fillStyle = '#f6cfc4'; q.fillRect(x, y - 4, 8, 9); q.fillStyle = '#fff2ea'; q.fillRect(x, y - 4, 7, 2); }, '#a9654a');
      limb(g, [[424, 150, 14], [430, 178, 16]], SKIN_A, 0.0);
    }),
    santa: sprite(64, 64, (p) => {
      p.ell(31, 31, 30, 30, R.red[1]); p.ell(31, 31, 28, 28, R.red[3]);
      fur(p, 31, 40, 17, 14, 4); p.ell(31, 32, 11, 8, '#f6c9a8'); p.each(14, 6, 36, 20, (x, y) => (Math.abs(x + 0.5 - 31 - (24 - y) * 0.3) < (y - 5) * 0.75 ? tone(R.red.slice(1), 0.66 - (x - 31) / 60, x, y) : null)); fur(p, 31, 25, 15, 4, 2); fur(p, 38, 9, 4, 4, 6);
      p.rect(26, 31, 2, 3, R.ink[0]); p.rect(35, 31, 2, 3, R.ink[0]); p.ball(31, 35, 2.4, 2, R.rose.slice(2)); p.curve(24, 39, 28, 36, 31, 38, '#ffffff', 2); p.curve(31, 38, 35, 36, 39, 39, '#ffffff', 2);
      for (const [x, y] of [[8, 24], [10, 40], [52, 42], [54, 26], [31, 58]]) { p.px(x, y, '#ffffff'); p.px(x + 1, y, '#ffffff'); p.px(x, y + 1, '#ffffff'); } p.outline(PAL.outline);
    }),
  };
}
const box = (id, i, r = 19) => ({ id, x: BALLS[i][0] - r, y: BALLS[i][1] - r, w: r * 2, h: r * 2 });
const PARTS = [
  box('facet', 0), box('glitter', 5), box('tinsel', 8), { id: 'red', x: 60, y: 40, w: 76, h: 90 }, { id: 'tube', x: 372, y: 20, w: 46, h: 96 }, { id: 'santa', x: 74, y: 182, w: 62, h: 62 },
];
const SAY = {
  facet: 'ลูกทองเหลี่ยมๆ เหมือนลูกบอลดิสโก้', glitter: 'ลูกเงินลายเส้น กลิตเตอร์วิบวับ', tinsel: 'ลูกทองฟูๆ พันริบบิ้นทอง',
  red: 'แพ็กสีแดงอยู่ข้างหลัง เอาด้วยไหม', tube: 'หลอดยาวลูกบอลสีเงิน', santa: 'สติกเกอร์ซานต้า MERRY CHRISTMAS',
};
export const packScene = closeup({
  parts: PARTS,
  start: 'เลือกอันไหนดี แตะดูใกล้ๆ',
  finale: 'เอาหมดนี่แหละ กลับบ้านไปแต่งต้นกัน',
  tint: R.gold[4],
  enter(st) { if (!A) paint(); st.lit = {}; },
  update(st, dt) { for (const k in st.lit) st.lit[k] = Math.max(0, st.lit[k] - dt); },
  tap(id, st, fx, api) {
    st.lit[id] = 1; api.sfx(id === 'red' || id === 'tube' ? 'pop' : 'sparkle'); const p = PARTS.find((q) => q.id === id);
    fx.sparks(p.x + p.w / 2, p.y + p.h / 2, 16, id === 'red' || id === 'santa' ? [R.red[4], R.red[5], '#ffffff'] : [R.gold[4], R.gold[5], '#ffffff'], 90);
    return SAY[id];
  },
  draw(ctx, st) {
    ctx.drawImage(A.bg, 0, 0); ctx.drawImage(A.back, 0, 0);
    BALLS.forEach(([x, y, look], i) => { const j = st.lit[look] ? Math.round(Math.sin(st.t * 30 + i) * st.lit[look] * 1.6) : 0; blit(ctx, A.balls[i], x - 22 + j, y - 24); });
    ctx.drawImage(A.front, 0, 0);
    blit(ctx, A.santa, 72, 180 + (st.lit.santa ? Math.sin(st.t * 24) * 2 * st.lit.santa : 0));
    blit(ctx, A.tube, 362, 8 + (st.lit.tube ? Math.sin(st.t * 24) * 2 * st.lit.tube : 0)); ctx.drawImage(A.hand, 0, 0);
    BALLS.forEach(([x, y], i) => { const k = Math.sin(st.t * 1.7 + i * 2.1); if (k > 0.8) { ctx.fillStyle = '#ffffff'; const n = k > 0.93 ? 3 : 1; ctx.fillRect(x - 7 - n, y - 8, n * 2 + 1, 1); ctx.fillRect(x - 7, y - 8 - n, 1, n * 2 + 1); } });
  },
});
