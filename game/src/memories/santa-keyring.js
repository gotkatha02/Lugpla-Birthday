// 23 November 2026: the Santa plush keyring.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow, tone, halo } from './birthday/px.js';
import { twinkle } from './birthday/fx.js';
import { smallSanta, giftBox } from './santa-keyring/santa.js';
import { santaScene } from './santa-keyring/scene.js';

const photo = [{ src: new URL('./santa-keyring/photo.jpg', import.meta.url).href, caption: '' }];
const { diningTable, coffeeTable, corner, frontLeft, wallBed } = SLOTS;

let A = null;
function paint() {
  A = {
    santa: smallSanta(), box: [giftBox(26, 32, 0), giftBox(26, 32, 1)],
    lamp: sprite(30, 92, (p) => {
      p.rect(14, 24, 2, 62, R.wood[3]); p.rect(14, 24, 1, 62, R.wood[5]); p.ell(15, 87, 10, 3, R.wood[2]); p.ell(15, 86, 9, 2, R.wood[4]);
      p.each(1, 1, 28, 25, (x, y) => (Math.abs(x + 0.5 - 15) < 7 + y * 0.28 ? tone(R.gold.slice(2), 0.95 - Math.abs(x - 13) * 0.035, x, y, 0.4) : null));
      p.rect(2, 24, 26, 1, R.gold[2]); p.outline(PAL.outline);
    }),
    glow: halo(38, 34, [[0.45, 'rgba(255,205,120,.26)'], [0.72, 'rgba(255,190,110,.15)'], [1, 'rgba(255,180,100,.07)']]),
    bag: sprite(36, 44, (p) => {
      p.curve(11, 14, 11, 2, 18, 3, R.gold[3], 2); p.curve(18, 3, 25, 2, 25, 14, R.gold[2], 2);
      p.each(2, 13, 32, 29, (x, y) => tone(R.red, x > 27 ? 0.36 : 0.66 - (y - 13) * 0.006, x, y, 0.4)); p.rect(2, 13, 32, 1, R.red[5]); p.rect(27, 14, 1, 28, R.red[1]);
      for (const [a, b, c] of [[8, 9, 0], [14, 7, 1], [20, 9, 0]]) { p.ball(a, b + 4, 4, 4, c ? R.cream : R.teal.slice(1), 0.3); }
      p.each(2, 14, 25, 28, (x, y) => ((x * 3 + y * 5) % 31 === 0 ? R.gold[4] : null));
      p.map(['..s..', '.sss.', 'sssss', '.sss.', '..s..'], { s: R.gold[4] }, 12, 24); p.outline(PAL.outline);
    }),
    card: sprite(28, 20, (p) => {
      p.rect(1, 1, 26, 18, R.red[3]); p.rect(1, 1, 26, 1, R.red[4]); p.rect(1, 18, 26, 1, R.red[1]); p.line(2, 14, 9, 18, R.gold[3]);
      p.ball(17, 11, 6, 6, R.cream, 0.3); p.rect(13, 9, 8, 5, '#f2b8a0'); p.px(15, 10, R.ink[1]); p.px(19, 10, R.ink[1]); p.rect(15, 12, 5, 1, R.cream[4]); p.rect(13, 4, 8, 3, R.red[1]); p.rect(12, 7, 10, 2, R.cream[4]); p.px(21, 4, R.cream[4]); p.px(4, 4, R.gold[4]); p.px(7, 8, R.gold[4]); p.px(24, 4, R.gold[4]);
      p.outline(PAL.outline);
    }),
    star: ['#ffdd8a', '#c98f60'].map((c) => sprite(9, 9, (p) => { p.map(['...s...', '...s...', 'sssssss', '.sssss.', '..sss..', '.ss.ss.', '.s...s.'], { s: c }, 1, 1); p.outline(PAL.outline); })),
  };
}

export default {
  id: 'santa-keyring',
  date: '2026-11-23',
  title: 'พวงกุญแจซานต้า',
  theme: 'evening',
  preload() { if (!A) paint(); },
  drawBack() {},
  drawFront(ctx) { if (A) { ctx.globalCompositeOperation = 'lighter'; blit(ctx, A.glow, corner.cx - 38, corner.baseY - 112); } },
  objects: [
    {
      id: 'santa-plush', label: 'พวงกุญแจซานต้า', x: diningTable.cx - 28, y: diningTable.baseY - 54, w: 56, h: 56, solid: false, sortY: diningTable.sortY,
      draw(ctx, t) {
        blit(ctx, A.box[0], this.x - 2, this.y + 16); blit(ctx, A.box[1], this.x + 32, this.y + 16);
        shadow(ctx, this.x + 28, this.y + 54, 13, 1, PAL.shadow);
        blit(ctx, A.santa, this.x + 11, this.y - 6 + (Math.sin(t * 2) > 0.6 ? 1 : 0));
        twinkle(ctx, this.x + 14, this.y + 5, Math.sin(t * 2.3));
      },
      inspect: { title: 'พวงกุญแจซานต้า POP MART', images: photo, text: 'ซานต้าหนวดขาวหน้าเศร้า ผูกโบว์สีเขียวกับเงิน', scene: santaScene, sceneLabel: 'เล่นกับซานต้า' },
    },
    {
      id: 'santa-card', label: 'การ์ดซานต้า', x: coffeeTable.cx - 14, y: coffeeTable.baseY - 16, w: 28, h: 20, solid: false, sortY: coffeeTable.sortY,
      draw(ctx) { shadow(ctx, this.x + 14, this.y + 19, 12, 1, PAL.shadow); blit(ctx, A.card, this.x, this.y); },
      inspect: { title: 'การ์ดซานต้า', text: 'การ์ดสีแดงรูปซานต้า วางอยู่ข้างๆ กันในรูปวันนั้น' },
    },
    {
      id: 'santa-bag', label: 'ถุงของขวัญ', x: frontLeft.cx - 18, y: frontLeft.baseY - 48, w: 36, h: 44, solid: true,
      draw(ctx) { shadow(ctx, this.x + 18, this.y + 42, 17, 2, PAL.shadow); blit(ctx, A.bag, this.x, this.y); },
      inspect: { title: 'ถุงของขวัญ', text: 'ถุงว่างแล้ว ซานต้าตัวจริงนั่งรออยู่บนโต๊ะกินข้าว' },
    },
    {
      id: 'santa-lamp', label: 'โคมไฟ', x: corner.cx - 15, y: corner.baseY - 92, w: 30, h: 92, solid: true, collider: { x: corner.cx - 10, y: corner.baseY - 8, w: 20, h: 8 },
      draw(ctx) { shadow(ctx, this.x + 15, this.y + 89, 11, 2, PAL.shadow); blit(ctx, A.lamp, this.x, this.y); },
      inspect: { title: 'โคมไฟ', text: 'เปิดไฟอุ่นๆ ไว้ตอนเย็น ใกล้ถึงคริสต์มาสแล้วนะ' },
    },
    {
      id: 'santa-stars', label: 'สายไฟดาว', x: wallBed.x, y: wallBed.y + 8, w: wallBed.w, h: 22, solid: false, sortY: 0,
      draw(ctx, t) {
        const y = (x) => this.y + Math.sin((x / this.w) * Math.PI * 2) ** 2 * 7;
        ctx.fillStyle = R.wood[2]; for (let x = 0; x < this.w; x++) ctx.fillRect(this.x + x, Math.round(y(x)), 1, 1);
        for (let i = 0; i < 8; i++) { const x = 5 + i * 14.5; blit(ctx, A.star[Math.sin(t * 1.7 + i * 1.9) > -0.5 ? 0 : 1], this.x + x - 4, y(x) + 2); }
      },
      inspect: { title: 'พวงกุญแจซานต้า', text: '23 พฤศจิกายน' },
    },
  ],
};
