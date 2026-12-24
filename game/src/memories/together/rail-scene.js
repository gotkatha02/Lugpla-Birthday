// One hand over another on the orange bed rail.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, halo } from '../birthday/px.js';
import { limb, blob } from '../trips/paint.js';
import { closeup } from '../gifts/closeup.js';
import { layer, limbOn, SKIN_A, SKIN_B } from './art.js';

const ORANGE = ['#8f3a1c', '#c8541e', '#ee7a2c', '#fba050', '#ffcb8c'];
const KHAKI = ['#6f5844', '#8f7458', '#ae9170', '#c8ac88', '#dcc4a0'];
const GREY = ['#55525c', '#77747c', '#98959a', '#b8b5b4', '#d6d3ce'];
const SHEET = ['#a9adb8', '#c9cdd4', '#e2e5e8', '#f4f5f3', '#ffffff'];
const nail = (g, x, y, w, h) => layer(g, (q) => { q.fillStyle = '#f0c0b0'; q.fillRect(x, y, w, h); q.fillStyle = '#fbe0d4'; q.fillRect(x, y, w, 2); }, '#a9654a');

let A = null;
function paint() {
  A = {
    bg: sprite(480, 270, (p) => {
      p.each(0, 0, 480, 270, (x, y) => tone(['#c9b8a4', '#ddd0be', '#ece3d4', '#f7f1e6', '#fffaf0'], 0.92 - Math.hypot(x - 330, y - 30) / 620, x, y, 0.9));
      p.each(330, 0, 74, 150, (x, y) => (Math.abs(x - 360 - (y - 60) * 0.2) < 12 ? tone(['#d8cbb8', '#e9dfd0', '#f6f0e6'], 0.5, x, y) : null)); p.rect(0, 206, 480, 64, '#cfc2ae'); p.rect(0, 204, 480, 3, '#b5a690');
      // posts, then the rail
      for (const x of [58, 330, 418]) { p.each(x, 112, 16, 158, (a, b) => tone(R.steel.slice(1), 0.86 - (a - x) / 20, a, b, 0.3)); p.rect(x - 1, 112, 1, 158, PAL.outline); p.rect(x + 16, 112, 1, 158, PAL.outline); }
      p.rect(0, 84, 480, 38, '#5a2414'); p.each(0, 86, 480, 34, (x, y) => tone(ORANGE, 0.98 - Math.abs(y - 93) / 30, x, y, 0.5)); p.rect(0, 90, 480, 2, '#ffdcae');
      for (const x of [54, 326, 414]) { p.rect(x, 116, 24, 12, PAL.outline); p.rect(x + 1, 117, 22, 10, R.steel[2]); p.rect(x + 1, 117, 22, 1, R.steel[4]); p.rect(x + 10, 120, 4, 4, R.steel[0]); }
    }),
    sheet: sprite(480, 270, ({ ctx: g }) => layer(g, (q) => blob(q, [[236, 262], [268, 210], [318, 178], [392, 168], [500, 160], [500, 310], [220, 310]], SHEET, (x, y) => 0.72 + Math.sin(x * 0.03 + y * 0.075) * 0.14 + Math.sin(x * 0.07 - y * 0.03) * 0.07 - (y > 240 ? 0.08 : 0), 0.8), '#77747c')),
    // the arm lying on the rail: cuff, sleeve, watch, hand
    under: sprite(480, 270, ({ ctx: g }) => {
      limbOn(g, [[196, 156, 17], [224, 122, 20], [246, 104, 22]], SKIN_A, 0.02);
      for (const [a, b, c] of [[[252, 122], [282, 126], [304, 134]], [[258, 110], [290, 110], [314, 116]]]) limbOn(g, [[...a, 10], [...b, 9.4], [...c, 8]], SKIN_A, 0.04);
      nail(g, 306, 130, 7, 8); nail(g, 316, 111, 7, 8);
      limbOn(g, [[250, 92, 11], [280, 84, 10], [306, 76, 9]], SKIN_A, 0.06);
      layer(g, (q) => { limb(q, [[84, 268, 42], [128, 218, 34], [178, 170, 23]], KHAKI, 0.02); }, '#4a382c');
      g.fillStyle = KHAKI[0]; for (const [x, y, n] of [[112, 208, 34], [130, 196, 30], [146, 186, 24], [96, 226, 30]]) for (let i = 0; i < n; i++) g.fillRect(x + i, Math.round(y + i * 0.7 + Math.sin(i * 0.2) * 2), 2, 1);
      // smart watch with a pale strap
      layer(g, (q) => limb(q, [[186, 146, 9], [206, 160, 9]], ['#c4a8a0', '#e0c8be', '#f4e2da', '#fff4ee'], 0.1), '#6d5450');
      layer(g, (q) => limb(q, [[190, 142, 8], [198, 148, 8]], ['#141019', '#1e1a26', '#2e2938'], 0), '#07060c'); g.fillStyle = '#ff8a9a'; for (const [x, y, w] of [[190, 142, 2], [193, 142, 2], [190, 143, 5], [191, 144, 3], [192, 145, 1]]) g.fillRect(x, y, w, 1);
      layer(g, (q) => { limb(q, [[10, 306, 60], [70, 268, 47], [92, 248, 42]], ['#1e2440', '#2b3558', '#3d4a72', '#56648e'], 0.0); }, '#141830');
      g.fillStyle = '#8492b8'; for (let i = 0; i < 60; i++) g.fillRect(74 + i * 0.8, 206 + i * 1.0, 1, 1);
      // finger clip and its blue cable
      layer(g, (q) => { for (let i = 0; i <= 400; i++) { const k = i / 400, m = 1 - k, x = m * m * 304 + 2 * m * k * 236 + k * k * -6, y = m * m * 84 + 2 * m * k * 196 + k * k * 214; q.fillStyle = '#3c5a9c'; q.fillRect(Math.round(x), Math.round(y) + 1, 4, 3); q.fillStyle = '#7f9cd4'; q.fillRect(Math.round(x), Math.round(y), 4, 1); } }, '#1e2a50');
      layer(g, (q) => limb(q, [[298, 78, 15], [330, 64, 14]], GREY, 0.08), '#35323c'); g.fillStyle = GREY[1]; for (let i = 0; i < 4; i++) g.fillRect(308 + i * 6, 58 - i * 2, 2, 12); g.fillStyle = '#ff8a7a'; g.fillRect(339, 58, 3, 3);
    }),
    // the hand that came to hold it
    over: sprite(480, 270, ({ ctx: g }) => {
      limbOn(g, [[226, 160, 8], [246, 150, 9], [262, 134, 10]], SKIN_B, -0.06, '#4e2830'); // fingertips from below
      limbOn(g, [[150, -30, 30], [172, 22, 25], [194, 62, 24], [214, 84, 25]], SKIN_B, 0.02, '#4e2830');
      for (const [a, b, c, r] of [[[226, 74], [256, 70], [276, 92], 11.5], [[222, 88], [252, 90], [270, 112], 11.5], [[214, 100], [240, 108], [256, 130], 11]]) limbOn(g, [[...a, r + 1], [...b, r], [...c, r - 2.5]], SKIN_B, 0.05, '#4e2830');
      nail(g, 274, 93, 7, 9); nail(g, 268, 113, 7, 9); nail(g, 254, 130, 7, 8);
      limbOn(g, [[196, 92, 13], [204, 114, 11.5], [216, 132, 9.5]], SKIN_B, 0.06, '#4e2830'); nail(g, 214, 133, 8, 7); // thumb
      limb(g, [[188, 66, 16], [200, 82, 15], [204, 92, 11]], SKIN_B, 0.04);
      g.fillStyle = SKIN_B[1]; for (const [x, y] of [[250, 62], [247, 83], [236, 101]]) { g.fillRect(x, y, 5, 1); g.fillRect(x + 1, y + 3, 4, 1); }
    }),
    glow: halo(110, 90, [[0.35, 'rgba(255,220,150,.20)'], [0.65, 'rgba(255,210,140,.12)'], [1, 'rgba(255,200,130,.06)']]),
  };
}
const PARTS = [
  { id: 'hold', x: 180, y: 56, w: 104, h: 84 }, { id: 'watch', x: 176, y: 141, w: 40, h: 30 }, { id: 'rail', x: 360, y: 82, w: 96, h: 42 }, { id: 'sheet', x: 300, y: 186, w: 120, h: 60 },
];
const SAY = { hold: 'จับมือไว้ตรงนี้ ไม่ไปไหน', watch: '15:36 น. เวลาเดินช้าๆ ก็ไม่เป็นไร', rail: 'ราวเตียงสีส้ม กั้นไว้แต่มือก็ยังถึงกัน', sheet: 'ผ้าขาวนุ่มๆ ห่มไว้ให้อุ่น' };
export const railScene = closeup({
  parts: PARTS,
  start: 'แตะที่มือ',
  finale: 'ไม่ว่าวันไหน ก็จะจับมือกันไว้แบบนี้',
  enter(st) { if (!A) paint(); st.hold = 0; },
  update(st, dt) { st.hold = Math.max(0, st.hold - dt * 0.5); },
  tap(id, st, fx, api) { api.sfx(id === 'hold' ? 'sparkle' : 'pop'); if (id === 'hold') { st.hold = 1; fx.hearts(232, 66, 6); } return SAY[id]; },
  draw(ctx, st) {
    const b = Math.sin(st.t * 1.4) > 0.3 ? 1 : 0, s = Math.round(Math.sin(st.hold * Math.PI) * 2);
    ctx.drawImage(A.bg, 0, 0); ctx.drawImage(A.sheet, 0, b); ctx.drawImage(A.under, 0, 0); blit(ctx, A.over, s, s);
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.45 + 0.1 * Math.sin(st.t * 1.4) + st.hold * 0.4; ctx.drawImage(A.glow, 122, 8); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  },
});
