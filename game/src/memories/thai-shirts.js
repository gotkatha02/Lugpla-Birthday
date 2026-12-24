// 27 June 2026: two black Thailand shirts.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow, tone } from './birthday/px.js';
import { shirt, hanger, poly } from './gifts/art.js';
import { shirtScene, worn } from './thai-shirts/scene.js';

const photo = [{ src: new URL('./thai-shirts/photo.jpg', import.meta.url).href, caption: '' }];
const { coffeeTable, frontRight, frontLeft, wallMain, wallBed } = SLOTS;

const football = (r) => sprite(r * 2 + 3, r * 2 + 3, (p) => {
  const c = r + 1;
  p.ball(c, c, r, r, R.steel.slice(2), 0.4);
  const spot = (a, b, s) => p.ell(c + a * r, c + b * r, s * r, s * r, R.ink[1]);
  spot(0, 0, 0.32); for (let i = 0; i < 5; i++) { const a = i * 1.257 - 1.57; spot(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0.24); p.line(c, c, c + Math.cos(a) * r * 0.8, c + Math.sin(a) * r * 0.8, R.steel[1]); }
  p.outline(PAL.outline);
});

let A = null;
function paint() {
  A = {
    shirt: shirt(38, 'thai'), hanger: hanger(26), ball: football(9),
    rail: sprite(82, 5, (p) => { p.rect(1, 1, 80, 3, R.wood[4]); p.rect(1, 1, 80, 1, R.wood[5]); p.outline(PAL.outline); }),
    tag: ['#8fa9a6', '#3a3846'].map((c) => sprite(7, 12, (p) => { p.rect(1, 1, 5, 10, c); p.rect(2, 3, 3, 1, R.gold[4]); p.rect(2, 6, 3, 1, R.gold[3]); p.outline(PAL.outline); })),
    mirror: sprite(40, 92, (p) => {
      p.rect(6, 84, 4, 7, R.wood[2]); p.rect(30, 84, 4, 7, R.wood[2]);
      p.ell(20, 20, 18, 18, R.wood[4]); p.rect(2, 20, 37, 65, R.wood[4]); p.rect(2, 20, 1, 65, R.wood[5]); p.rect(37, 20, 2, 65, R.wood[2]); p.rect(2, 83, 37, 2, R.wood[2]);
      const glass = (x, y) => tone(['#8fb9bd', '#a8ccca', '#c4dfd8', '#deefe6'], 0.9 - y / 130, x, y, 0.8);
      p.ell(20, 21, 15, 15, glass); p.each(5, 21, 31, 60, glass);
      for (const [a, b, n, w] of [[28, 22, 22, 4], [33, 32, 22, 2], [30, 58, 18, 3]]) for (let i = 0; i < n; i++) p.rect(a - i, b + i, w, 1, '#f5f7f4');
      p.outline(PAL.outline);
    }),
    flags: sprite(wallBed.w, 24, (p) => {
      const sag = (x) => 2 + Math.sin((x / wallBed.w) * Math.PI) * 6;
      for (let i = 0; i < 8; i++) { // red, white and navy pennants
        const x = 2 + i * 13.6, y = sag(x + 6);
        poly(p, [[x, y], [x + 12, y], [x + 6, y + 15]], (a, b) => { const k = b - y; return k < 3 ? R.red[3] : k < 5 ? R.cream[4] : k < 9 ? R.blue[1] : k < 11 ? R.cream[4] : R.red[3]; });
      }
      for (let x = 0; x < wallBed.w; x++) p.px(x, sag(x), R.wood[2]);
      p.outline(PAL.outline);
    }),
    glass: [['#e8a24a', '#ffdd8a'], ['#d8626a', '#f6b5b0']].map(([a, b]) => sprite(11, 20, (p) => {
      p.line(7, 6, 9, 1, R.red[3]); p.rect(1, 5, 9, 14, '#d2ebe6'); p.rect(2, 8, 7, 10, a); p.rect(2, 8, 2, 10, b); p.rect(3, 9, 3, 3, '#fff2c4'); p.rect(5, 13, 3, 3, b); p.outline(PAL.outline);
    })),
  };
}

export default {
  id: 'thai-shirts',
  date: '2026-06-27',
  title: 'เสื้อทีมชาติไทยสองตัว',
  theme: 'day',
  // Who has changed into a shirt; the characters keep wearing it around the house.
  get outfit() { return { me: worn.me && 'thai', partner: worn.partner && 'thai' }; },
  preload() { if (!A) paint(); },
  objects: [
    {
      id: 'thai-shirts', label: 'เสื้อทีมชาติไทย', x: wallMain.x - 3, y: wallMain.y, w: 82, h: 52, solid: false, sortY: 0,
      draw(ctx, t) {
        blit(ctx, A.rail, this.x, this.y);
        ['me', 'partner'].forEach((who, i) => {
          const x = this.x + 1 + i * 40, y = this.y + 2;
          if (!worn[who]) { ctx.fillStyle = 'rgba(46,24,48,.2)'; ctx.fillRect(x + 12, y + 14, 22, 34); }
          blit(ctx, A.hanger, x + 7, y);
          if (worn[who]) return;
          blit(ctx, A.shirt, x, y + 6);
          blit(ctx, A.tag[i], x + 21 + Math.round(Math.sin(t * 1.4 + i * 2) * 0.8), y + 22);
        });
      },
      inspect: { title: 'เสื้อทีมชาติไทยสีดำ', images: photo, text: 'เสื้อทีมชาติไทยสีดำสองตัว ป้ายยังห้อยอยู่เลย', scene: shirtScene, sceneLabel: 'ลองใส่กัน' },
    },
    {
      id: 'thai-mirror', label: 'กระจกบานใหญ่', x: frontRight.cx - 20, y: frontRight.baseY - 92, w: 40, h: 92, solid: true,
      draw(ctx) { shadow(ctx, this.x + 20, this.y + 90, 19, 2, PAL.shadow); blit(ctx, A.mirror, this.x, this.y); },
      inspect: { scene: shirtScene },
    },
    {
      id: 'thai-football', label: 'ลูกฟุตบอล', x: frontLeft.cx - 11, y: frontLeft.baseY - 26, w: 21, h: 21, solid: true,
      draw(ctx, t) { const h = Math.max(0, Math.sin(t * 1.5)) * (t % 8.4 < 2.1 ? 5 : 0); shadow(ctx, this.x + 10, this.y + 20, 9, 1, PAL.shadow); blit(ctx, A.ball, this.x, this.y - Math.round(h)); },
      inspect: { title: 'ลูกฟุตบอล', text: 'ใส่เสื้อทีมชาติแล้ว ก็ต้องมีลูกบอลสักลูก' },
    },
    {
      id: 'thai-drinks', label: 'น้ำเย็นสองแก้ว', x: coffeeTable.cx - 14, y: coffeeTable.baseY - 18, w: 28, h: 20, solid: false, sortY: coffeeTable.sortY,
      draw(ctx) { A.glass.forEach((im, i) => { shadow(ctx, this.x + 6 + i * 16, this.y + 19, 5, 1, PAL.shadow); blit(ctx, im, this.x + i * 16, this.y); }); },
      inspect: { title: 'น้ำเย็นสองแก้ว', text: 'ของเราคนละแก้ว วันอากาศร้อนๆ' },
    },
    {
      id: 'thai-flags', label: 'ธงสามสี', x: wallBed.x, y: wallBed.y + 6, w: wallBed.w, h: 24, solid: false, sortY: 0,
      draw(ctx) { blit(ctx, A.flags, this.x, this.y); },
      inspect: { title: 'เสื้อทีมชาติไทยสองตัว', text: '27 มิถุนายน' },
    },
  ],
};
