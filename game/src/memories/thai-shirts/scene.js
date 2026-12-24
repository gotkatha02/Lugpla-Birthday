// Fitting room: tap a shirt and its owner changes into it.
import { RAMP as R, PAL } from '../../art/palette.js';
import { drawCharacter } from '../../art/characters.js';
import { sprite, tone, blit, shadow, ease } from '../birthday/px.js';
import { shirt, hanger } from '../gifts/art.js';
import { closeup } from '../gifts/closeup.js';

export const worn = { me: false, partner: false };

const W = 104, SPOT = { me: { x: 18, y: 36, feet: 206 }, partner: { x: 358, y: 36, feet: 274 } }, FLOOR = 238;
let A = null;
function paint() {
  A = {
    bg: sprite(480, 270, (p) => {
      p.each(0, 0, 480, 206, (x, y) => tone(R.wall.slice(1), 0.9 - Math.abs(x - 240) / 620 - y / 900 - ((x >> 4) & 1 ? 0.12 : 0), x, y, 0.6));
      p.each(0, 206, 480, 64, (x, y) => tone(R.floor, 0.82 - Math.abs(x - 240) / 560 - (y - 206) / 300, x, y, 0.6));
      for (const y of [206, 222, 240]) p.rect(0, y, 480, 1, R.floor[0]);
      for (let i = 0; i < 14; i++) p.rect((i * 97) % 480, 207 + (i % 3) * 16, 1, 15, R.floor[0]);
      p.rect(0, 198, 480, 8, R.cream[3]); p.rect(0, 198, 480, 1, R.cream[4]); p.rect(0, 205, 480, 1, R.wood[1]);
      // mirror
      p.rect(142, 12, 196, 214, PAL.outline); p.rect(144, 14, 192, 210, R.wood[4]); p.rect(144, 14, 192, 2, R.wood[6]); p.rect(144, 14, 2, 210, R.wood[5]); p.rect(334, 16, 2, 208, R.wood[2]); p.rect(144, 221, 192, 3, R.wood[2]);
      p.rect(151, 21, 178, 196, PAL.outline);
      p.each(152, 22, 176, 194, (x, y) => tone(['#7fa9b4', '#98c0c4', '#b4d4d2', '#d0e6de'], 0.95 - y / 250 - (x - 152) / 700, x, y, 0.8));
      for (const [x, y, n, w] of [[300, 30, 90, 14], [322, 34, 60, 5], [214, 130, 60, 9]]) for (let i = 0; i < n; i++) p.each(x - i, y + i, w, 1, (a, b) => ((a + b) & 1 ? '#e6f2ec' : null));
      // rug and hooks
      p.ell(240, 244, 108, 18, R.teal[1]); p.ell(240, 242, 108, 18, R.teal[3]); p.ell(240, 242, 98, 15, R.cream[3]); p.ell(240, 242, 92, 13.5, R.teal[4]);
      for (const s of Object.values(SPOT)) { p.rect(s.x - 4, s.y - 12, W + 10, 7, PAL.outline); p.rect(s.x - 3, s.y - 11, W + 8, 5, R.wood[4]); p.rect(s.x - 3, s.y - 11, W + 8, 1, R.wood[6]); }
    }),
    shirt: shirt(W, 'thai'), hanger: hanger(66),
    tags: [['#3a3846', '#25232f'], ['#a9c0bd', '#7f9c9b']].map(([c, d]) => sprite(20, 40, (p) => {
      p.line(10, 0, 10, 6, R.steel[4]);
      p.each(1, 5, 18, 34, (x, y) => { const cy = y < 14 ? 14 : y > 29 ? 29 : y, k = Math.hypot(x - 9.5, y - cy); return k > 9 ? null : k > 7.6 ? R.gold[4] : (x + Math.abs((y % 6) - 3)) % 4 === 0 ? d : c; });
      p.line(5, 12, 8, 15, R.gold[5]); p.line(8, 12, 5, 15, R.gold[5]); p.rect(11, 12, 4, 3, R.gold[4]); p.rect(12, 15, 2, 1, R.gold[4]);
      p.rect(5, 20, 10, 2, R.gold[4]); for (const [a, b] of [[5, 25], [9, 25], [13, 25], [7, 29], [11, 29]]) p.rect(a, b, 2, 2, R.gold[3]);
      p.outline(PAL.outline);
    })),
    small: Object.assign(document.createElement('canvas'), { width: 40, height: 44 }),
  };
  A.sg = A.small.getContext('2d');
}
const parts = Object.entries(SPOT).map(([id, s]) => ({ id, x: s.x, y: s.y, w: W, h: 116 }));

function person(ctx, st, who, x) {
  // Drawn at room size, then tripled so the pixels stay square.
  const hop = st.hop[who], y = FLOOR - Math.round(Math.sin(hop * Math.PI) * 10);
  shadow(ctx, x, FLOOR, 28, 4, 'rgba(46,24,48,.3)');
  A.sg.clearRect(0, 0, 40, 44);
  const both = worn.me && worn.partner && !hop;
  drawCharacter(A.sg, who, both && Math.sin(st.t * 0.9) > 0.55 ? (who === 'me' ? 'right' : 'left') : 'down', 0, 20, 42, st.t, worn[who] && st.fly[who] >= 1 ? 'thai' : null);
  ctx.drawImage(A.small, x - 60, y - 126, 120, 132);
}

export const shirtScene = closeup({
  parts,
  start: 'แตะเสื้อเพื่อลองใส่',
  finale: 'ใส่คู่กันแล้ว เข้ากันสุดๆ ใส่เดินเล่นในบ้านได้เลย',
  tint: R.gold[4],
  enter(st) { if (!A) paint(); st.fly = { me: worn.me ? 1 : 0, partner: worn.partner ? 1 : 0 }; st.hop = { me: 0, partner: 0 }; },
  update(st, dt, fx, api) {
    for (const who of ['me', 'partner']) {
      const was = st.fly[who];
      st.fly[who] = Math.max(0, Math.min(1, was + (worn[who] ? dt : -dt) * 2.4));
      if (was < 1 && st.fly[who] === 1) { st.hop[who] = 1; api.sfx('sparkle'); fx.sparks(who === 'me' ? 204 : 276, 180, 18, [R.gold[4], R.gold[5], '#ffffff'], 80); fx.hearts(who === 'me' ? 204 : 276, 116, 3); }
      st.hop[who] = Math.max(0, st.hop[who] - dt * 2.2);
    }
  },
  tap(who, st, fx, api) {
    worn[who] = !worn[who]; api.sfx('pop');
    return worn[who] ? 'ใส่แล้วเท่เลย เหลืออีกตัวหนึ่ง' : 'แขวนเก็บไว้เหมือนเดิม';
  },
  draw(ctx, st) {
    ctx.drawImage(A.bg, 0, 0);
    person(ctx, st, 'me', 204); person(ctx, st, 'partner', 276);
    ['me', 'partner'].forEach((who, i) => {
      const s = SPOT[who], k = ease(st.fly[who]), tx = who === 'me' ? 204 : 276;
      blit(ctx, A.hanger, s.x + 20, s.y - 14);
      if (st.fly[who] >= 1) return;
      // the shirt shrinks into its owner's hands on the way
      const n = Math.round(W * (1 - k * 0.6)), cx = s.x + W / 2 + (tx - s.x - W / 2) * k, y = s.y + (182 - s.y) * k - Math.sin(k * Math.PI) * 26;
      if (!k) { ctx.fillStyle = 'rgba(70,40,60,.18)'; ctx.fillRect(s.x + 30, s.y + 26, 56, 84); }
      ctx.drawImage(A.shirt, Math.round(cx - n / 2), Math.round(y), n, Math.round(n * 1.04));
      if (!k) blit(ctx, A.tags[i], s.x + 48 + Math.round(Math.sin(st.t * 1.5 + i * 2) * 1.6), s.y + 34);
    });
  },
});
