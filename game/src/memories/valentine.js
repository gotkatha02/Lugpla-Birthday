// Valentine's Day, 14 February 2026: the gifts and the dinner.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow, tone, rng } from './birthday/px.js';
import { twinkle } from './birthday/fx.js';
import { shirt, hanger, smallBouquet, heartBalloon, inHeart } from './gifts/art.js';
import { sideTable, dinner, garland } from './valentine/room.js';
import { bouquetScene } from './valentine/bouquet.js';
import { perfumeScene } from './valentine/perfume.js';

const photo = (n) => [{ src: new URL(`./valentine/photos/${n}.jpg`, import.meta.url).href, caption: '' }];
const { diningTable, coffeeTable, corner, frontLeft, frontCentre, wallMain, wallBed } = SLOTS;

let A = null;
function paint() {
  A = {
    bouquet: smallBouquet(), shirt: shirt(46, 'red'), hanger: hanger(30), table: sideTable(), dinner: dinner(), garland: garland(wallBed.w),
    balloons: [heartBalloon(11, R.red.slice(1)), heartBalloon(9, R.rose.slice(1)), heartBalloon(10, R.rose.slice(1, 5)), heartBalloon(8, R.cream)],
    petals: sprite(76, 50, (p) => {
      // Rose petals scattered into a heart.
      const r = rng(6), list = [];
      while (list.length < 420) { const x = r() * 2 - 1, y = r() * 2 - 1; if (inHeart(x * 1.02, y * 1.02)) list.push([38 + x * 34, 24 + y * 23, r()]); }
      for (const [x, y, k] of list.sort((m, n) => m[1] - n[1])) {
        const i = Math.floor(k * 3);
        p.rect(x, y + 1, 3, 1, R.red[0]); p.rect(x, y, 3, 1, R.red[3 + (i >> 1)]); p.px(x + 1, y - 1, [R.red[4], R.rose[4], R.red[5]][i]);
      }
    }),
    candle: sprite(7, 9, (p) => { p.each(1, 2, 5, 6, (x, y) => tone(R.cream, 0.9 - x * 0.09, x, y, 0.3)); p.rect(1, 2, 5, 1, R.cream[4]); p.outline(PAL.outline); }),
  };
}

function flame(ctx, x, y, t) {
  const f = Math.floor(t * 8 + x) % 3;
  ctx.fillStyle = 'rgba(255,190,110,.28)'; ctx.fillRect(x - 3, y - 5, 7, 7); ctx.fillRect(x - 2, y - 6, 5, 9);
  ctx.fillStyle = '#f4813f'; ctx.fillRect(x - 1, y - 2, 3, 3); ctx.fillRect(x + (f === 1 ? 1 : 0), y - 4, 1, 2);
  ctx.fillStyle = '#ffdd8a'; ctx.fillRect(x, y - 2 + (f === 2 ? 1 : 0), 1, 2);
}
const CANDLES = [[-34, -28], [34, -28], [-24, -8], [24, -8], [0, 5]];

export default {
  id: 'valentine',
  date: '2026-02-14',
  title: 'วาเลนไทน์ของเรา',
  theme: 'valentine',
  preload() { if (!A) paint(); },
  drawBack(ctx, t) {
    // hearts strung along the ceiling
    for (let i = 0; i < 24; i++) {
      const x = 14 + i * 20, y = 9 + Math.round(Math.sin((i % 6) / 6 * Math.PI) * 6), on = Math.sin(t * 1.8 + i * 1.7) > -0.3;
      ctx.fillStyle = R.wood[1]; ctx.fillRect(x - 10, y - 1, 20, 1);
      ctx.fillStyle = on ? [R.red[4], R.rose[5], R.gold[4]][i % 3] : R.rose[1];
      ctx.fillRect(x - 2, y, 2, 2); ctx.fillRect(x + 1, y, 2, 2); ctx.fillRect(x - 2, y + 1, 5, 1); ctx.fillRect(x - 1, y + 2, 3, 1); ctx.fillRect(x, y + 3, 1, 1);
    }
    blit(ctx, A.petals, frontCentre.cx - 38, frontCentre.baseY - 46);
  },
  drawFront() {},
  objects: [
    {
      id: 'val-bouquet', label: 'ช่อดอกไม้', x: coffeeTable.cx - 22, y: coffeeTable.baseY - 46, w: 44, h: 47, solid: false, sortY: coffeeTable.sortY,
      draw(ctx, t) { shadow(ctx, this.x + 22, this.y + 47, 13, 1, PAL.shadow); blit(ctx, A.bouquet, this.x, this.y); twinkle(ctx, this.x + 8 + (Math.floor(t / 2) * 11) % 28, this.y + 6 + (Math.floor(t / 2) * 5) % 14, Math.sin((t / 2 % 1) * Math.PI)); },
      inspect: { title: 'ช่อดอกไม้วันวาเลนไทน์', images: photo('flowers'), text: 'กุหลาบแดง คาร์เนชั่นชมพู และดอกสแตติสสีม่วงกับขาว ห่อกระดาษขาวขลิบทอง', scene: bouquetScene, sceneLabel: 'ดูช่อดอกไม้ใกล้ๆ' },
    },
    {
      id: 'val-shirt', label: 'เสื้อแมนยูสีแดง', x: wallMain.x + 20, y: wallMain.y, w: 48, h: 60, solid: false, sortY: 0,
      draw(ctx) {
        ctx.fillStyle = 'rgba(46,24,48,.22)'; ctx.fillRect(this.x + 10, this.y + 16, 30, 44);
        blit(ctx, A.hanger, this.x + 9, this.y); blit(ctx, A.shirt, this.x, this.y + 7);
      },
      inspect: { title: 'เสื้อแมนเชสเตอร์ ยูไนเต็ด', images: photo('shirt'), text: 'เสื้อแมนยูสีแดง ของขวัญวาเลนไทน์ที่มาคู่กับช่อดอกไม้' },
    },
    {
      id: 'val-perfume', label: 'ถุงหอมกับซองจดหมาย', x: corner.cx - 14, y: corner.baseY - 50, w: 42, h: 50, solid: true,
      draw(ctx, t) {
        shadow(ctx, this.x + 21, this.y + 49, 19, 2, PAL.shadow); blit(ctx, A.table, this.x, this.y);
        for (let i = 0; i < 3; i++) { // scent rising from the box
          const k = (t * 0.22 + i / 3) % 1; ctx.globalAlpha = 0.6 * (1 - k); ctx.fillStyle = i & 1 ? '#e3c5e6' : '#ffe3bd';
          ctx.fillRect(Math.round(this.x + 15 + i * 6 + Math.sin(k * 9 + i) * 3), Math.round(this.y + 3 - k * 18), 2, 2);
        }
        ctx.globalAlpha = 1;
      },
      inspect: { title: 'ถุงหอม KARMAKAMET', images: photo('perfume'), text: 'กล่องถุงหอมสีเข้ม กับซองจดหมายสีขาวหนึ่งซอง', scene: perfumeScene, sceneLabel: 'เปิดกล่อง' },
    },
    {
      id: 'val-dinner', label: 'มื้อค่ำวาเลนไทน์', x: diningTable.cx - 28, y: diningTable.baseY - 24, w: 56, h: 26, solid: false, sortY: diningTable.sortY,
      draw(ctx, t) { blit(ctx, A.dinner, this.x, this.y); flame(ctx, this.x + 27, this.y + 1, t); },
      inspect: { title: 'มื้อค่ำวันวาเลนไทน์', images: photo('dinner'), text: 'แซลมอนซาชิมิ ทาโกะยากิ และเกี๊ยวซ่า' },
    },
    {
      id: 'val-balloons', label: 'ลูกโป่งหัวใจ', x: frontLeft.cx - 26, y: frontLeft.baseY - 74, w: 52, h: 74, solid: true, collider: { x: frontLeft.cx - 10, y: frontLeft.baseY - 8, w: 20, h: 8 },
      draw(ctx, t) {
        const kx = this.x + 26, ky = this.y + 69;
        shadow(ctx, kx, ky + 4, 9, 2, PAL.shadow);
        const at = [[0, 16, 1], [30, 14, 2], [14, 0, 0], [17, 26, 3]].map(([a, b, i]) => [this.x + a + Math.sin(t * 0.9 + i) * 1.4, this.y + b + Math.sin(t * 1.3 + i * 2) * 1.3, A.balloons[i]]);
        ctx.fillStyle = R.cream[1];
        for (const [a, b, im] of at) for (let j = 0; j <= 36; j++) { const k = j / 36, sx = a + im.width / 2, sy = b + im.height - 2; ctx.fillRect(Math.round(sx + (kx - sx) * k * k), Math.round(sy + (ky - sy) * k), 1, 1); }
        for (const [a, b, im] of at) blit(ctx, im, a, b);
        ctx.fillStyle = PAL.outline; ctx.fillRect(kx - 5, ky - 1, 10, 7); ctx.fillStyle = R.gold[2]; ctx.fillRect(kx - 4, ky, 8, 5); ctx.fillStyle = R.gold[4]; ctx.fillRect(kx - 4, ky, 8, 1);
      },
      inspect: { title: 'ลูกโป่งหัวใจ', text: 'ลูกโป่งหัวใจประจำห้องวาเลนไทน์ของเรา' },
    },
    {
      id: 'val-candles', label: 'กลีบกุหลาบรูปหัวใจ', x: frontCentre.cx - 34, y: frontCentre.baseY - 42, w: 68, h: 44, solid: false, sortY: 1,
      draw(ctx, t) { for (const [a, b] of CANDLES) { const x = frontCentre.cx + a, y = frontCentre.baseY + b; shadow(ctx, x, y, 4, 1, PAL.shadow); blit(ctx, A.candle, x - 3, y - 8); flame(ctx, x, y - 7, t); } },
      inspect: { title: 'กลีบกุหลาบรูปหัวใจ', text: 'สุขสันต์วันวาเลนไทน์นะ' },
    },
    {
      id: 'val-garland', label: 'ธงหัวใจ', x: wallBed.x, y: wallBed.y + 6, w: wallBed.w, h: 26, solid: false, sortY: 0,
      draw(ctx) { blit(ctx, A.garland, this.x, this.y); },
      inspect: { title: 'วาเลนไทน์ของเรา', text: '14 กุมภาพันธ์' },
    },
  ],
};
