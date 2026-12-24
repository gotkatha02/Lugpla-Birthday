// 5 September 2026: a bouquet of red roses built from bricks. The year is a guess. Pixel art only, no photos.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow } from './birthday/px.js';
import { twinkle } from './birthday/fx.js';
import { smallBouquet, brickTray, bigFlower, plan, brick, REDS } from './brick-roses/art.js';
import { brickScene } from './brick-roses/scene.js';

const { diningTable, coffeeTable, frontLeft, frontRight, wallMain } = SLOTS;
let A = null;
function paint() {
  A = {
    bouquet: smallBouquet(), tray: brickTray(), flower: bigFlower(), plan: plan(),
    heart: sprite(48, 40, (p) => { // a brick heart on the rug
      const rows = [[17, 30, 2], [11, 24, 4], [5, 18, 6], [2, 12, 7], [2, 6, 3], [23, 6, 3]];
      rows.forEach(([x, y, n], i) => p.draw(brick(n, i === 3 ? ['#7d2138', '#c95f73', '#e88b92', '#f6b5b0', '#fdd9cf'] : REDS), x, y - 4));
    }),
  };
}

export default {
  id: 'brick-roses',
  date: '2026-09-05',
  title: 'ช่อกุหลาบตัวต่อ',
  theme: 'day',
  preload() { if (!A) paint(); },
  objects: [
    {
      id: 'brick-bouquet', label: 'ช่อกุหลาบตัวต่อ', x: coffeeTable.cx - 23, y: coffeeTable.baseY - 48, w: 46, h: 50, solid: false, sortY: coffeeTable.sortY,
      draw(ctx, t) { shadow(ctx, this.x + 23, this.y + 49, 13, 1, PAL.shadow); blit(ctx, A.bouquet, this.x, this.y); const n = Math.floor(t / 1.6); twinkle(ctx, this.x + 9 + (n * 11) % 28, this.y + 8 + (n * 7) % 16, Math.sin((t / 1.6 % 1) * Math.PI)); },
      inspect: { title: 'ช่อกุหลาบตัวต่อ', text: 'กุหลาบแดงทั้งช่อที่ทำจากตัวต่อ ห่อกระดาษขาวผูกโบว์เหมือนดอกไม้จริง', scene: brickScene, sceneLabel: 'ลองต่อช่อดอกไม้' },
    },
    {
      id: 'brick-tray', label: 'ถาดตัวต่อ', x: diningTable.cx - 25, y: diningTable.baseY - 24, w: 50, h: 26, solid: false, sortY: diningTable.sortY,
      draw(ctx) { shadow(ctx, this.x + 25, this.y + 26, 24, 1, PAL.shadow); blit(ctx, A.tray, this.x, this.y); },
      inspect: { title: 'ถาดตัวต่อ', text: 'ชิ้นสีแดงเป็นกลีบ ชิ้นสีเขียวเป็นก้านกับใบ' },
    },
    {
      id: 'brick-plan', label: 'แบบต่อกุหลาบ', x: wallMain.x - 1, y: wallMain.y + 4, w: 74, h: 44, solid: false, sortY: 0,
      draw(ctx) { ctx.fillStyle = 'rgba(46,24,48,.2)'; ctx.fillRect(this.x + 2, this.y + 3, 74, 44); blit(ctx, A.plan, this.x, this.y); },
      inspect: { title: 'แบบต่อกุหลาบ', text: 'กลีบนอกก่อน ตามด้วยกลีบใน แล้วปิดด้วยปุ่มตรงกลาง' },
    },
    {
      id: 'brick-flower', label: 'กุหลาบตัวต่อยักษ์', x: frontRight.cx - 23, y: frontRight.baseY - 92, w: 46, h: 92, solid: true, collider: { x: frontRight.cx - 17, y: frontRight.baseY - 9, w: 34, h: 9 },
      draw(ctx) { shadow(ctx, this.x + 23, this.y + 90, 18, 2, PAL.shadow); blit(ctx, A.flower, this.x, this.y); },
      inspect: { title: 'กุหลาบตัวต่อยักษ์', text: 'ถ้าต่อดอกเดียวให้ใหญ่ๆ ก็คงเป็นแบบนี้' },
    },
    {
      id: 'brick-heart', label: 'หัวใจตัวต่อ', x: frontLeft.cx - 24, y: frontLeft.baseY - 38, w: 48, h: 40, solid: false, sortY: 1,
      draw(ctx) { blit(ctx, A.heart, this.x, this.y); },
      inspect: { title: 'หัวใจตัวต่อ', text: 'ต่อเล่นจากชิ้นที่เหลือ วางไว้บนพรม' },
    },
  ],
};
