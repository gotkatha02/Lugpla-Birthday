// Close-up of the perfume sachet box and the envelope that came with it.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, shadow, ease, tilt } from '../birthday/px.js';
import { text, textWidth, bigText } from '../christmas/px.js';
import { poly } from '../gifts/art.js';
import { closeup } from '../gifts/closeup.js';
import { backdrop, BOX } from './room.js';

const BX = 188, BY = 22, BW = 132, BH = 168, OPEN = 48;
const SILVER = '#b2b0b8', SOFT = '#87828e';
let A = null;
function paint() {
  A = {
    bg: backdrop(29),
    box: sprite(BW, BH, (p) => {
      p.each(1, 1, BW - 2, BH - 2, (x, y) => tone(BOX, 0.86 - x * 0.0022 - y * 0.0026, x, y, 0.7));
      p.rect(1, 1, BW - 2, 1, BOX[4]); p.rect(1, 1, 1, BH - 2, BOX[4]); p.rect(BW - 4, 2, 3, BH - 3, BOX[0]);
      const c = 65, line = (s, y, col) => text(p.ctx, s, Math.round(c - textWidth(s) / 2), y, col);
      // embossed oval seal
      p.ell(c, 38, 13, 16, SOFT); p.ell(c, 38, 11, 14, BOX[1]); p.ell(c, 38, 9.5, 12.5, BOX[2]);
      p.curve(57, 42, 61, 32, 65, 36, SILVER); p.curve(65, 36, 69, 30, 74, 42, SILVER); p.line(58, 44, 72, 44, SOFT); p.line(60, 46, 70, 46, SOFT); p.line(59, 31, 62, 31, SOFT);
      bigText(p.ctx, 'KARMAKAMET', c - 35, 62, SILVER);
      line('AROMATIC', 75, SOFT); line('TRADITIONAL', 94, SOFT); line('ASIAN PERFUME SACHET', 102, SILVER);
      line('THE', 130, SOFT); line('REMINISCENCE', 137, SOFT); line('OF LIVING', 144, SOFT); line('1971', 151, SOFT);
      p.outline(PAL.outline);
    }),
    tray: sprite(BW - 8, 78, (p) => {
      p.rect(1, 1, BW - 10, 74, BOX[1]); p.each(4, 1, BW - 16, 69, (x, y) => tone(R.wood, 0.42 - y * 0.001, x, y, 0.6));
      for (const [i, ramp] of [['#6a4a78', '#9470a4', '#c29ccb', '#e3c5e6'], ['#a4563f', '#d18157', '#f0a877', '#ffe3bd'], R.teal.slice(1, 5)].entries()) {
        const x = 9 + i * 36;
        p.each(x, 28, 32, 39, (a, b) => tone(ramp, 0.82 - (a - x) * 0.012 - (b - 28) * 0.006 + ((a + b) % 7 === 0 ? 0.18 : 0) + ((a - b + 70) % 7 === 0 ? 0.1 : 0), a, b, 0.4));
        p.rect(x, 28, 32, 1, ramp[3]); p.rect(x, 66, 32, 1, ramp[0]); p.rect(x + 31, 28, 1, 39, ramp[0]);
        p.rect(x + 5, 40, 22, 12, R.cream[3]); p.rect(x + 8, 43, 16, 1, R.wood[2]); p.rect(x + 10, 46, 12, 1, R.wood[3]); p.rect(x + 12, 49, 8, 1, R.wood[3]);
      }
      p.rect(1, 70, BW - 10, 6, BOX[2]); p.rect(1, 70, BW - 10, 1, BOX[4]);
      p.rect(52, 72, 20, 5, BOX[0]);
      p.outline(PAL.outline);
    }),
    envelope: tilt(sprite(112, 74, (p) => {
      p.each(1, 1, 110, 72, (x, y) => tone(R.cream, 0.84 - y * 0.0016 + ((x + y) % 5 === 0 ? 0.05 : 0), x, y, 0.5));
      poly(p, [[1, 73], [48, 34], [64, 34], [111, 73]], (x, y) => tone(R.cream, 0.7, x, y, 0.5));
      poly(p, [[1, 1], [111, 1], [62, 42], [50, 42]], (x, y) => tone(R.cream, 0.97 - y * 0.002, x, y, 0.3));
      p.line(1, 1, 50, 42, R.cream[1]); p.line(50, 42, 62, 42, R.cream[0]); p.line(62, 42, 110, 1, R.cream[1]);
      p.outline(PAL.outline);
    }), -24),
  };
}
const EX = 122, EY = 36;
let away = 0, open = 0;
const parts = () => [
  { id: 'envelope', x: EX + 14 - ease(away) * 62, y: EY + 30 + ease(away) * 46, w: 104, h: 72 },
  { id: 'box', x: BX, y: BY, w: BW, h: BH + ease(open) * OPEN },
];

export const perfumeScene = closeup({
  parts,
  start: 'แตะซองจดหมาย แล้วลองแตะกล่องดู',
  finale: 'กลิ่นหอมของวันนั้น ยังจำได้อยู่เลย',
  tint: '#c29ccb',
  enter(st) { if (!A) paint(); away = 0; open = 0; st.moved = false; st.opened = false; st.puff = 0; },
  update(st, dt, fx) {
    away = Math.max(0, Math.min(1, away + (st.moved ? dt : -dt) * 1.8)); open = Math.max(0, Math.min(1, open + (st.opened ? dt : -dt) * 1.5));
    st.puff -= dt;
    if (open > 0.6 && st.puff <= 0) { // scent curling up out of the box
      st.puff = 0.16;
      fx.add({ kind: 'smoke', x: BX + 16 + Math.random() * (BW - 32), y: BY + BH + 6, vx: (Math.random() - 0.5) * 8, vy: -26 - Math.random() * 16, life: 2.6 + Math.random(), color: ['#e3c5e6', '#ffe3bd', '#9ed0bd'][Math.random() * 3 | 0] });
    }
  },
  tap(id, st, fx, api) {
    if (id === 'envelope') { st.moved = !st.moved; api.sfx('blip'); return st.moved ? 'ซองจดหมายสีขาว ที่ให้มาคู่กับกล่องหอม' : 'วางซองไว้ที่เดิม'; }
    st.opened = !st.opened; api.sfx(st.opened ? 'sparkle' : 'close');
    if (st.opened) fx.sparks(BX + BW / 2, BY + BH + 10, 20, ['#e3c5e6', '#ffe3bd', '#ffdd8a'], 80);
    return st.opened ? 'เลื่อนกล่องออกมา หอมฟุ้งทั้งห้องเลย' : 'ปิดกล่องเก็บกลิ่นไว้';
  },
  draw(ctx) {
    ctx.drawImage(A.bg, 0, 0);
    const o = Math.round(ease(open) * OPEN);
    shadow(ctx, BX + BW / 2 + 4, BY + BH + 3 + o, 72, 4, 'rgba(24,10,28,.45)');
    blit(ctx, A.tray, BX + 4, BY + BH - 74 + o); blit(ctx, A.box, BX, BY);
    const [e] = parts();
    blit(ctx, A.envelope, e.x - 12, e.y - 32 + 6);
  },
});
