// 28 August 2026, 19:53: an armful of modelling clay in every colour.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow, tone } from './birthday/px.js';
import { twinkle } from './birthday/fx.js';
import { CLAY, clayBag, fanPalm } from './together/art.js';
import { clayScene, clayDone, dolls } from './together/clay-scene.js';

const { diningTable, coffeeTable, corner, frontLeft, wallBed, wallMain } = SLOTS;
const NAMES = ['pink', 'orange', 'yellow', 'green', 'blue', 'purple'];
let A = null, pair = null, made = -1;
function paint() {
  const mix = (k) => Array.from({ length: 8 }, (_, i) => NAMES[(i * 5 + k) % 6]);
  A = {
    pile: sprite(74, 52, (p) => { [[4, 26, 0], [38, 27, 2], [20, 14, 4], [26, 30, 1], [21, 1, 3]].forEach(([x, y, k]) => p.draw(clayBag(29, 20, mix(k), k + 2), x, y)); }),
    palm: fanPalm(58, 88),
    tub: sprite(44, 36, (p) => {
      NAMES.forEach((c, i) => p.ball(8 + i * 5.4, 11 - (i % 2) * 4, 5, 5, CLAY[c]));
      p.each(3, 13, 38, 21, (x, y) => (Math.abs(x - 21.5) < 18.5 - (y - 13) * 0.14 ? tone(R.peri, 0.86 - x / 70 - (y - 13) / 60, x, y, 0.4) : null)); p.rect(2, 12, 40, 3, R.peri[4]); p.rect(2, 15, 40, 1, R.peri[1]);
      p.map(['.h.h.', 'hhhhh', 'hhhhh', '.hhh.', '..h..'], { h: '#fffaf0' }, 19, 20); p.outline(PAL.outline);
    }),
    shelf: sprite(78, 40, (p) => {
      p.rect(1, 30, 76, 5, R.wood[4]); p.rect(1, 30, 76, 1, R.wood[6]); p.rect(1, 34, 76, 1, R.wood[2]); for (const x of [12, 62]) p.rect(x, 35, 4, 4, R.wood[2]);
      NAMES.slice(1, 5).forEach((c, i) => {
        const x = 5 + i * 18; p.each(x, 12, 14, 18, (a, b) => tone(CLAY[c], 0.86 - (a - x) / 22, a, b, 0.4)); p.rect(x, 12, 14, 3, '#fffaf0'); p.rect(x - 1, 9, 16, 4, CLAY[c][1]); p.rect(x - 1, 9, 16, 1, CLAY[c][3]); p.rect(x + 3, 19, 8, 6, '#fffaf0'); p.rect(x + 5, 21, 4, 2, CLAY[c][1]);
      });
      p.outline(PAL.outline);
    }),
    beads: NAMES.map((c) => sprite(13, 13, (p) => { p.ball(6, 6, 5, 5, CLAY[c]); p.outline(); })),
    empty: sprite(34, 22, (p) => { p.each(1, 6, 32, 13, (x, y) => tone(R.teal.slice(2), 0.7 - (x + y) / 90, x, y, 0.4)); p.ball(10, 9, 6, 5, CLAY.pink); p.ball(22, 10, 5, 4, CLAY.blue); p.outline(PAL.outline); }),
  };
}
// The coffee table shows whatever has been made so far.
function table() {
  if (made !== clayDone.size) { made = clayDone.size; const full = dolls(); pair = made ? sprite(52, 42, (p) => { p.ctx.imageSmoothingEnabled = true; p.ctx.imageSmoothingQuality = 'high'; p.ctx.drawImage(full, 0, 24, 200, 134, 1, 5, 50, 35); const d = p.ctx.getImageData(0, 0, 52, 42); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0; p.ctx.putImageData(d, 0, 0); p.outline(PAL.outline); }) : A.empty; }
  return pair;
}

export default {
  id: 'clay-night',
  date: '2026-08-28',
  title: 'ดินปั้นเต็มอ้อมแขน',
  theme: 'evening',
  preload() { if (!A) paint(); },
  drawBack() {},
  drawFront() {},
  objects: [
    {
      id: 'clay-bags', label: 'ถุงดินปั้น', x: diningTable.cx - 37, y: diningTable.baseY - 51, w: 74, h: 52, solid: false, sortY: diningTable.sortY,
      draw(ctx, t) { shadow(ctx, this.x + 37, this.y + 50, 33, 2, PAL.shadow); blit(ctx, A.pile, this.x, this.y); twinkle(ctx, this.x + 48, this.y + 6, Math.sin(t * 2.1)); twinkle(ctx, this.x + 14, this.y + 32, Math.sin(t * 1.7 + 2)); },
      inspect: { title: 'ถุงดินปั้นทุกสี', text: 'กอดมาทีเดียวหลายถุง จนบังหน้ามิดเลย', scene: clayScene, sceneLabel: 'มาปั้นด้วยกัน' },
    },
    {
      id: 'clay-pair', label: 'แผ่นรองปั้น', x: coffeeTable.cx - 26, y: coffeeTable.baseY - 38, w: 52, h: 42, solid: false, sortY: coffeeTable.sortY,
      draw(ctx) { const img = table(); shadow(ctx, this.x + 26, this.y + 40, img.width / 2, 1, PAL.shadow); blit(ctx, img, this.x + 26 - img.width / 2, this.y + 42 - img.height); },
      inspect: { title: 'แผ่นรองปั้น', text: 'ของที่ปั้นเสร็จแล้วจะมาวางอยู่ตรงนี้', scene: clayScene, sceneLabel: 'มาปั้นด้วยกัน' },
    },
    {
      id: 'clay-palm', label: 'ต้นปาล์ม', x: corner.cx - 33, y: corner.baseY - 88, w: 58, h: 88, solid: true, collider: { x: corner.cx - 17, y: corner.baseY - 9, w: 26, h: 9 },
      draw(ctx) { shadow(ctx, this.x + 31, this.y + 86, 15, 3, PAL.shadow); blit(ctx, A.palm, this.x, this.y); },
      inspect: { title: 'ต้นปาล์ม', text: 'ต้นปาล์มใบพัดที่อยู่ข้างหลังในรูปวันนั้น' },
    },
    {
      id: 'clay-tub', label: 'กล่องดินปั้น', x: frontLeft.cx - 22, y: frontLeft.baseY - 38, w: 44, h: 36, solid: true,
      draw(ctx) { shadow(ctx, this.x + 22, this.y + 34, 20, 2, PAL.shadow); blit(ctx, A.tub, this.x, this.y); },
      inspect: { title: 'กล่องดินปั้น', text: 'ชมพู ส้ม เหลือง เขียว ฟ้า ม่วง เลือกไม่ถูกเลยว่าจะเริ่มจากสีไหน' },
    },
    {
      id: 'clay-shelf', label: 'ชั้นวางสี', x: wallMain.x + 60, y: wallMain.y + 2, w: 78, h: 40, solid: false, sortY: 0,
      draw(ctx) { blit(ctx, A.shelf, this.x, this.y); },
      inspect: { title: 'ชั้นวางสี', text: '28 สิงหาคม เวลา 19:53 น.' },
    },
    {
      id: 'clay-beads', label: 'สายลูกปัดดินปั้น', x: wallBed.x, y: wallBed.y + 6, w: wallBed.w, h: 24, solid: false, sortY: 0,
      draw(ctx) { const y = (x) => this.y + Math.sin((x / this.w) * Math.PI) * 9; ctx.fillStyle = R.wood[2]; for (let x = 0; x < this.w; x++) ctx.fillRect(this.x + x, Math.round(y(x)) + 5, 1, 1); for (let i = 0; i < 9; i++) { const x = 2 + i * 12; blit(ctx, A.beads[i % 6], this.x + x, y(x + 6)); } },
      inspect: { title: 'สายลูกปัดดินปั้น', text: 'ลูกปัดกลมๆ สีละเม็ด ร้อยไว้เหนือหัวเตียง' },
    },
  ],
};
