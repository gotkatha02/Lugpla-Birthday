// Close-up of the bouquet. Every kind of flower can be nudged.
import { RAMP as R } from '../../art/palette.js';
import { sprite, tone, blit, shadow } from '../birthday/px.js';
import { poly, fern, bloom, statice, PURPLE, BLUSH } from '../gifts/art.js';
import { closeup } from '../gifts/closeup.js';
import { backdrop } from './room.js';

const X = 140, Y = 12; // where the 200x240 bouquet stands on screen
let A = null;
function paint() {
  const paper = (dark) => (x, y) => tone(R.cream, 0.9 - dark - Math.abs(Math.sin(x * 0.07 + y * 0.02)) * 0.18 - y * 0.0008, x, y, 0.5);
  A = {
    bg: backdrop(11),
    back: sprite(200, 240, (p) => {
      poly(p, [[8, 74], [34, 40], [70, 58], [100, 34], [134, 56], [168, 38], [192, 76], [130, 186], [70, 186]], paper(0.16));
      for (const l of [[8, 74, 34, 40], [34, 40, 70, 58], [70, 58, 100, 34], [100, 34, 134, 56], [134, 56, 168, 38], [168, 38, 192, 76]]) p.line(...l, R.gold[3], 2);
      p.outline();
      fern(p, 96, 130, 30, 34, 15); fern(p, 96, 120, 62, 16, 14); fern(p, 106, 120, 122, 8, 14); fern(p, 106, 130, 176, 44, 15); fern(p, 96, 140, 20, 72, 13); fern(p, 104, 140, 184, 84, 13);
    }),
    front: sprite(200, 240, (p) => {
      poly(p, [[80, 178], [120, 178], [140, 226], [126, 232], [100, 226], [74, 232], [60, 226]], paper(0.1));
      p.line(60, 226, 74, 232, R.gold[3], 2); p.line(74, 232, 100, 226, R.gold[3], 2); p.line(100, 226, 126, 232, R.gold[3], 2); p.line(126, 232, 140, 226, R.gold[3], 2);
      for (const x of [84, 94, 108, 116]) p.line(100 + (x - 100) * 0.8, 184, x + (x - 100) * 0.9, 222, R.cream[1]);
      poly(p, [[8, 74], [60, 122], [112, 150], [122, 186], [78, 186]], paper(0)); poly(p, [[192, 76], [146, 122], [98, 152], [78, 186], [122, 186]], paper(0.12));
      p.line(8, 74, 60, 122, R.gold[4], 2); p.line(60, 122, 112, 150, R.gold[3], 2); p.line(192, 76, 146, 122, R.gold[3], 2); p.line(146, 122, 108, 146, R.gold[2], 2);
      p.line(40, 116, 84, 180, R.cream[2]); p.line(62, 130, 92, 180, R.cream[2]); p.line(160, 118, 118, 180, R.cream[1]); p.line(138, 132, 108, 180, R.cream[1]);
      // gold ribbon
      const ribbon = (x, y) => tone(R.gold.slice(1), 0.72 - Math.abs(Math.sin(x * 0.13)) * 0.3, x, y, 0.4);
      poly(p, [[76, 176], [124, 176], [124, 188], [76, 188]], ribbon);
      p.curve(98, 188, 80, 206, 88, 232, R.gold[2], 5); p.curve(98, 188, 82, 206, 90, 232, R.gold[4], 2);
      p.curve(104, 188, 124, 204, 114, 234, R.gold[1], 5); p.curve(104, 188, 126, 204, 116, 234, R.gold[3], 2);
      for (const s of [-1, 1]) { p.ell(100 + s * 17, 178, 15, 9, ribbon); p.ell(100 + s * 18, 179, 8, 4, R.gold[0]); }
      p.ball(100, 182, 7, 7, R.gold.slice(1), 0.4);
      p.outline();
    }),
    flowers: {
      purple: [[statice(29, 25, PURPLE, 4), 28, 28], [statice(16, 14, PURPLE, 9), 128, 38]],
      white: [[statice(22, 20, R.cream, 7), 92, 30], [statice(14, 13, R.cream, 13), 28, 78], [statice(13, 11, R.cream, 15), 132, 88]],
      rose: [[bloom(30, R.red.slice(0, 5), 'rose'), 48, 72]],
      carnation: [[bloom(25, BLUSH, 'frill'), 102, 78]],
    },
  };
}
const PARTS = [
  { id: 'purple', x: 36, y: 36, w: 58, h: 38 }, { id: 'white', x: 98, y: 36, w: 46, h: 40 },
  { id: 'rose', x: 52, y: 76, w: 58, h: 56 }, { id: 'carnation', x: 112, y: 84, w: 46, h: 46 }, { id: 'ribbon', x: 68, y: 168, w: 64, h: 64 },
].map((r) => ({ ...r, x: r.x + X, y: r.y + Y }));
const SAY = {
  purple: 'ดอกสแตติสสีม่วง แห้งแล้วสีก็ยังสวยอยู่', white: 'ดอกสแตติสสีขาว แทรกอยู่รอบช่อ', rose: 'กุหลาบแดงดอกใหญ่กลางช่อ', carnation: 'คาร์เนชั่นสีชมพูอ่อน กลีบฟูๆ', ribbon: 'ริบบิ้นสีทอง ผูกไว้แน่นเลย',
};
const DUST = { purple: PURPLE.slice(2), white: R.cream.slice(2), rose: R.red.slice(3), carnation: BLUSH.slice(1), ribbon: R.gold.slice(3) };

export const bouquetScene = closeup({
  parts: PARTS,
  start: 'ลองแตะดอกไม้แต่ละดอกดู',
  finale: 'สุขสันต์วันวาเลนไทน์นะ',
  enter(st) { if (!A) paint(); st.hop = {}; },
  update(st, dt) { for (const k in st.hop) st.hop[k] = Math.max(0, st.hop[k] - dt * 0.9); },
  tap(id, st, fx, api) {
    const r = PARTS.find((q) => q.id === id), x = r.x + r.w / 2, y = r.y + r.h / 2;
    st.hop[id] = 1; api.sfx(id === 'ribbon' ? 'sparkle' : 'pop');
    if (id === 'ribbon') fx.sparks(x, y - 12, 22, DUST[id], 90);
    else for (let i = 0; i < 16; i++) fx.add({ kind: 'paper', x: x + (Math.random() - 0.5) * r.w * 0.6, y: y + (Math.random() - 0.5) * r.h * 0.5, vx: (Math.random() - 0.5) * 70, vy: -30 - Math.random() * 40, g: 46, drag: 1.4, life: 2 + Math.random(), color: DUST[id][i % DUST[id].length], spin: 3 + Math.random() * 4, size: 3 });
    return SAY[id];
  },
  draw(ctx, st) {
    ctx.drawImage(A.bg, 0, 0);
    shadow(ctx, X + 100, Y + 232, 62, 5, 'rgba(24,10,28,.45)');
    ctx.drawImage(A.back, X, Y);
    for (const id of ['purple', 'white', 'rose', 'carnation']) {
      const k = st.hop[id] || 0, sway = Math.sin(st.t * 1.1 + id.length) * 0.8;
      for (const [im, x, y] of A.flowers[id]) blit(ctx, im, X + x + sway + Math.sin(k * 16) * k * 4, Y + y - Math.sin(k * Math.PI) * 5);
    }
    blit(ctx, A.front, X, Y + Math.round(Math.sin((st.hop.ribbon || 0) * 12) * (st.hop.ribbon || 0) * 2));
  },
});
