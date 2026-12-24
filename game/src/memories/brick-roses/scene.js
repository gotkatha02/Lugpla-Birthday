// Put the bouquet together: every tap clicks one rose into place, piece by piece.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, shadow, rng } from '../birthday/px.js';
import { closeup } from '../gifts/closeup.js';
import { brickRose, wrapBack, wrapFront, brick, REDS, GREENS } from './art.js';

const X = 130, Y = 8;
// centre, size and turn of each rose, back row first
const ROSES = [[92, 40, 22, 0.2], [140, 36, 24, 0.9], [52, 66, 24, 1.3], [178, 72, 24, 0.5], [112, 74, 23, 0], [74, 106, 27, 0.7], [152, 112, 26, 1.1], [112, 128, 27, 0.35]];
let A = null;
function paint() {
  const r = rng(31);
  A = {
    bg: sprite(480, 270, (p) => {
      // slatted wood wall and a table in midday light
      p.each(0, 0, 480, 204, (x, y) => { const v = x % 20; return v < 5 ? tone(['#5a4438', '#6e5444'], 0.5, x, y) : v === 5 ? '#e8cfa8' : tone(['#a88768', '#bd9b78', '#d0ae8a', '#e0c29c'], 0.95 - v / 30 - Math.hypot(x - 170, y - 40) / 700, x, y, 0.5); });
      p.each(0, 204, 480, 66, (x, y) => tone(R.wood.slice(2), 0.72 - Math.abs(x - 240) / 700 - (y - 204) / 260 + (Math.sin(x * 0.04 + Math.sin(y * 0.4) * 3) > 0.93 ? -0.14 : 0), x, y, 0.6));
      p.rect(0, 203, 480, 1, PAL.outline); p.rect(0, 204, 480, 1, R.wood[6]);
      for (let i = 0; i < 34; i++) { // loose bricks at both ends of the table
        const left = i % 2, x = left ? 10 + r() * 96 : 366 + r() * 92, y = 200 + (i / 34) * 40;
        const b = brick(1 + Math.floor(r() * 3), i % 5 === 0 ? GREENS : REDS); if (left && y > 236) continue;
        p.ctx.fillStyle = 'rgba(46,24,48,.28)'; p.ctx.fillRect(Math.round(x) + 2, Math.round(y) + 11, b.width, 3); p.draw(b, x, y);
      }
    }),
    back: wrapBack(), front: wrapFront(),
    roses: ROSES.map(([, , r0, t]) => [1, 2, 3].map((s) => brickRose(r0, t, s))),
  };
}
const PARTS = ROSES.map(([x, y, r], i) => ({ id: 'rose' + i, x: X + x - r + 4, y: Y + y - r + 4, w: r * 2 - 8, h: r * 2 - 8 }));
const SAY = ['แกร๊ก ดอกแรกเข้าที่แล้ว', 'กลีบโค้งๆ ต่อทีละชิ้น', 'เริ่มเป็นช่อแล้ว', 'ครึ่งช่อแล้ว', 'ดอกนี้แน่นเปรี๊ยะ', 'อีกสามดอก', 'ใกล้ครบแล้ว', 'ดอกสุดท้าย'];

export const brickScene = closeup({
  parts: PARTS,
  start: 'แตะในช่อเพื่อต่อกุหลาบทีละดอก',
  finale: 'ครบช่อแล้ว กุหลาบช่อนี้ไม่มีวันเหี่ยว',
  tint: R.red[4],
  enter(st) { if (!A) paint(); st.k = ROSES.map(() => 0); st.on = ROSES.map(() => false); st.n = 0; },
  update(st, dt, fx, api) {
    st.on.forEach((on, i) => {
      if (!on || st.k[i] >= 3) return;
      const was = Math.floor(st.k[i]); st.k[i] = Math.min(3, st.k[i] + dt * 5);
      if (Math.floor(st.k[i]) > was) { api.sfx(st.k[i] >= 3 ? 'sparkle' : 'step'); fx.sparks(X + ROSES[i][0], Y + ROSES[i][1], 6, [REDS[4], '#ff8a78', GREENS[3]], 60); }
    });
  },
  tap(id, st, fx, api) {
    const i = +id.slice(4);
    if (st.on[i]) { fx.sparks(X + ROSES[i][0], Y + ROSES[i][1], 10, ['#ff8a78', '#fffaf0'], 60); api.sfx('pop'); return 'กุหลาบตัวต่อ เงาวับทุกกลีบ'; }
    st.on[i] = true; api.sfx('pop');
    return SAY[Math.min(7, st.n++)];
  },
  draw(ctx, st) {
    ctx.drawImage(A.bg, 0, 0); shadow(ctx, X + 110, Y + 234, 70, 5, 'rgba(46,24,48,.4)'); ctx.drawImage(A.back, X, Y);
    ROSES.forEach(([x, y, r], i) => {
      const k = st.k[i], cx = X + x, cy = Y + y;
      if (!st.on[i]) { // green socket waiting for its rose
        const b = Math.round(Math.sin(st.t * 3 + i) * 1);
        ctx.fillStyle = GREENS[0]; ctx.fillRect(cx - 6, cy - 5 + b, 12, 10); ctx.fillStyle = GREENS[2]; ctx.fillRect(cx - 5, cy - 4 + b, 10, 8);
        ctx.fillStyle = GREENS[4]; ctx.fillRect(cx - 4, cy - 3 + b, 3, 2); ctx.fillRect(cx + 1, cy - 3 + b, 3, 2); ctx.fillRect(cx - 4, cy + 1 + b, 3, 2); ctx.fillRect(cx + 1, cy + 1 + b, 3, 2);
        return;
      }
      const stage = Math.floor(k), f = k - stage;
      if (stage) blit(ctx, A.roses[i][stage - 1], cx - r - 2, cy - r - 2);
      if (stage < 3) for (let j = 0; j < 5; j++) { // the next ring of pieces closing in
        const a = j * 1.2566 + stage * 0.6, d = r * (0.5 + (1 - f) * 1.5);
        ctx.fillStyle = REDS[0]; ctx.fillRect(Math.round(cx + Math.cos(a) * d) - 4, Math.round(cy + Math.sin(a) * d) - 4, 8, 8);
        ctx.fillStyle = REDS[3]; ctx.fillRect(Math.round(cx + Math.cos(a) * d) - 3, Math.round(cy + Math.sin(a) * d) - 3, 6, 6); ctx.fillStyle = '#ff8a78'; ctx.fillRect(Math.round(cx + Math.cos(a) * d) - 2, Math.round(cy + Math.sin(a) * d) - 2, 2, 2);
      }
    });
    blit(ctx, A.front, X, Y);
  },
});
