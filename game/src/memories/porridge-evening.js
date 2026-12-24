// 1 December 2026: rice porridge at 18:03, a blanket and gentle hands at 20:25.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow, tone } from './birthday/px.js';
import { twinkle } from './birthday/fx.js';
import { mealScene } from './meals/scene.js';
import { SUPPER, supperTray } from './together/supper.js';
import { careScene } from './together/care-scene.js';
import { fanPalm } from './together/art.js';

const { diningTable, coffeeTable, corner, frontLeft, wallMain } = SLOTS;
const supper = mealScene({
  table: 'dark', vessel: null, mats: [],
  dishes: [
    { make: SUPPER.stew, x: 72, y: 66, takes: 3, text: 'ต้มผักน้ำขลุกขลิก' },
    { make: SUPPER.greens, x: 176, y: 44, takes: 3, text: 'ผัดผักจานเขียวๆ' },
    { make: SUPPER.omelette, x: 292, y: 62, takes: 2, text: 'ไข่เจียวสีเหลืองทอง' },
    { make: SUPPER.mince, x: 404, y: 74, takes: 2, text: 'จานผัดแห้งๆ กินกับข้าวต้มเข้ากันมาก' },
    { make: SUPPER.porridge, x: 240, y: 138, takes: 4, text: 'ข้าวต้มอุ่นๆ ชามใหญ่' },
  ],
  bowls: [{ kind: 'white', x: 124, y: 196 }, { kind: 'white', x: 356, y: 196 }],
  start: 'แตะจานเพื่อตักแบ่งกัน', done: 'อิ่มอุ่นทั้งคู่เลย\nแตะเพื่อกินอีกรอบ',
});

const KNIT = ['#a89ca2', '#c8bebc', '#e0d8d0', '#f3ede4', '#fffaf0'];
let A = null;
function paint() {
  A = {
    tray: supperTray(), palm: fanPalm(58, 88),
    blanket: sprite(78, 44, (p) => {
      p.each(1, 1, 76, 41, (x, y) => (y > 38 + Math.sin(x * 0.5) * 2 || y < 4 + Math.sin(x * 0.12) * 2 ? null : tone(KNIT, 0.72 + Math.sin(x * 0.16 + y * 0.2) * 0.14 - y / 190 + ((x + y) % 5 ? 0 : 0.08), x, y, 0.6)));
      p.each(1, 1, 76, 9, (x, y) => (y < 4 + Math.sin(x * 0.12) * 2 ? null : tone(KNIT, 0.94 - y / 40, x, y, 0.3))); for (let x = 2; x < 76; x += 4) p.rect(x, 11, 2, 1, '#d88a90'); for (let x = 3; x < 75; x += 3) p.rect(x, 39, 1, 3, KNIT[3]);
      p.outline(PAL.outline);
    }),
    glasses: sprite(38, 24, (p) => {
      for (const x of [3, 22]) { p.each(x, 5, 12, 17, (a, b) => tone(['#7fb0c8', '#a8d0e0', '#d2ebf2'], 0.8 - (a - x) / 18, a, b, 0.4)); p.rect(x, 5, 12, 3, '#eef8fa'); p.rect(x + 2, 9, 1, 10, '#ffffff'); }
      p.outline(PAL.outline);
    }),
    basket: sprite(46, 38, (p) => {
      p.ball(15, 13, 10, 7, R.rose.slice(1)); p.ball(31, 12, 10, 8, R.peri); p.ball(23, 9, 9, 7, KNIT);
      p.each(3, 15, 40, 21, (x, y) => (Math.abs(x - 22.5) < 19.5 - (y - 15) * 0.16 ? ((x + ((y / 3) | 0) * 3) % 6 < 3 ? R.wood[y % 3 ? 5 : 3] : R.wood[y % 3 ? 4 : 2]) : null)); p.rect(2, 14, 42, 3, R.wood[5]); p.rect(2, 14, 42, 1, R.wood[6]); p.outline(PAL.outline);
    }),
    curtain: sprite(44, 44, (p) => {
      p.rect(0, 2, 44, 3, R.wood[4]); p.rect(0, 2, 44, 1, R.wood[6]);
      p.each(3, 5, 38, 36, (x, y) => { const u = Math.abs(((x + 1) % 10) - 5) + Math.abs((y % 10) - 5); return u === 4 ? '#e0d2ec' : tone(['#3c2360', '#573488', '#7548ac', '#9a72c8'], 0.45 + Math.sin(x * 0.8) * 0.35, x, y); }); p.outline(PAL.outline);
    }),
  };
}

export default {
  id: 'porridge-evening',
  date: '2026-12-01',
  title: 'ข้าวต้มกับผ้าห่มอุ่นๆ',
  theme: 'evening',
  music: 'musicbox',
  outfit: { me: 'tieDye' },
  preload() { if (!A) paint(); },
  drawBack() {},
  drawFront() {},
  objects: [
    {
      id: 'porridge-table', label: 'ข้าวต้มมื้อเย็น', x: diningTable.cx - 38, y: diningTable.baseY - 38, w: 76, h: 46, solid: false, sortY: diningTable.sortY,
      draw(ctx, t) {
        blit(ctx, A.tray, this.x, this.y); ctx.fillStyle = PAL.white;
        for (let i = 0; i < 5; i++) { const u = (t * 0.32 + i / 5) % 1; ctx.globalAlpha = 0.55 * (1 - u); ctx.fillRect(Math.round(this.x + 46 + (i * 5) % 15 + Math.sin(u * 7 + i) * 2), Math.round(this.y + 24 - u * 20), u < 0.5 ? 2 : 1, 2); } ctx.globalAlpha = 1;
      },
      inspect: { title: 'ข้าวต้มมื้อเย็น', text: '1 ธันวาคม เวลา 18:03 น. ข้าวต้มอุ่นๆ กับไข่เจียว และกับข้าวอีกสามจาน', scene: supper, sceneLabel: 'กินด้วยกัน' },
    },
    {
      id: 'care-blanket', label: 'ผ้าห่ม', x: 20, y: 116, w: 80, h: 44, solid: false, sortY: 159,
      draw(ctx, t) { blit(ctx, A.blanket, this.x + 1, this.y - 4); twinkle(ctx, this.x + 60, this.y + 6, Math.sin(t * 2)); },
      inspect: { title: 'ผ้าห่ม', text: '20:25 น. คนหนึ่งนอนพัก อีกคนคอยดูแลอยู่ข้างๆ', scene: careScene, sceneLabel: 'ดูแลกัน' },
    },
    {
      id: 'care-water', label: 'น้ำสองแก้ว', x: coffeeTable.cx - 19, y: coffeeTable.baseY - 20, w: 38, h: 24, solid: false, sortY: coffeeTable.sortY,
      draw(ctx) { shadow(ctx, this.x + 19, this.y + 23, 16, 1, PAL.shadow); blit(ctx, A.glasses, this.x, this.y); },
      inspect: { title: 'น้ำสองแก้ว', text: 'ดื่มน้ำเยอะๆ แล้วพักผ่อนด้วยนะ' },
    },
    {
      id: 'care-palm', label: 'ต้นปาล์ม', x: corner.cx - 33, y: corner.baseY - 88, w: 58, h: 88, solid: true, collider: { x: corner.cx - 17, y: corner.baseY - 9, w: 26, h: 9 },
      draw(ctx) { shadow(ctx, this.x + 31, this.y + 86, 15, 3, PAL.shadow); blit(ctx, A.palm, this.x, this.y); },
      inspect: { title: 'ต้นปาล์ม', text: 'ต้นเดิมกับวันที่ปั้นดิน ยังอยู่ในรูปวันนี้ด้วย' },
    },
    {
      id: 'care-basket', label: 'ตะกร้าผ้านุ่มๆ', x: frontLeft.cx - 23, y: frontLeft.baseY - 40, w: 46, h: 38, solid: true,
      draw(ctx) { shadow(ctx, this.x + 23, this.y + 36, 20, 2, PAL.shadow); blit(ctx, A.basket, this.x, this.y); },
      inspect: { title: 'ตะกร้าผ้านุ่มๆ', text: 'หมอนกับผ้าสำรอง หยิบใช้ได้เลย' },
    },
    {
      id: 'care-curtain', label: 'ผ้าม่านสีม่วง', x: wallMain.x + 72, y: wallMain.y, w: 44, h: 44, solid: false, sortY: 0,
      draw(ctx) { blit(ctx, A.curtain, this.x, this.y); },
      inspect: { title: 'ผ้าม่านสีม่วง', text: 'ผ้าม่านลายเดียวกับในรูปตอนสองทุ่มครึ่ง' },
    },
  ],
};
