// Christmas 2026.
import { scene } from './christmas/scene.js';
import { unwrapScene, drawRibbonBox } from './christmas/unwrap.js';
import { factoryLayers } from './christmas/factory.js';
import { drawMiniGift, drawBigTree, drawPresents, drawStockings, drawFlags, drawTrain, drawLetter, drawCocoa } from './christmas/room.js';

export default {
  id: 'christmas',
  date: '2026-12-25',
  title: 'คริสต์มาสของเรา',
  theme: 'christmas',
  preload() { factoryLayers(); },
  drawBack(ctx) { drawFlags(ctx, 15, 24); },
  drawFront() {},
  objects: [
    {
      id: 'dream-gift', label: 'ของขวัญคริสต์มาส', x: 378, y: 154, w: 52, h: 52, sortY: 221,
      solid: false, // the dining table under it already blocks the way
      draw(ctx, t) { drawMiniGift(ctx, this.x, this.y, t); },
      inspect: { scene },
    },
    {
      id: 'gift-airpods', label: 'ของขวัญจากแฟน', x: 298, y: 190, w: 38, h: 46, solid: true, collider: { x: 300, y: 224, w: 34, h: 12 },
      draw(ctx, t) { drawRibbonBox(ctx, this.x, this.y, t); },
      inspect: { scene: unwrapScene },
    },
    {
      id: 'xmas-letter', label: 'จดหมายคริสต์มาส', x: 236, y: 130, w: 24, h: 16, sortY: 161, solid: false,
      draw(ctx, t) { drawLetter(ctx, this.x, this.y, t); },
      // PLACEHOLDER: waiting for got's own words.
      inspect: { title: 'จดหมายคริสต์มาส', text: '[ข้อความตัวอย่าง รอเจ้าของเขียนเอง]\nตรงนี้จะเป็นข้อความคริสต์มาสถึงแฟน' },
    },
    {
      id: 'xmas-tree', label: 'ต้นคริสต์มาส', x: 307, y: 18, w: 62, h: 104, solid: true, collider: { x: 320, y: 112, w: 36, h: 14 }, sortY: 122,
      draw(ctx, t) { drawBigTree(ctx, this.x, this.y, t); },
      inspect: { title: 'ต้นคริสต์มาส', text: 'ต้นคริสต์มาสประจำบ้านของเรา ไฟกะพริบทั้งคืนเลย' },
    },
    {
      id: 'xmas-presents', label: 'กล่องของขวัญใต้ต้น', x: 311, y: 112, w: 54, h: 20, solid: true, collider: { x: 311, y: 122, w: 54, h: 10 },
      draw(ctx) { drawPresents(ctx, this.x, this.y); },
      inspect: { title: 'กล่องของขวัญใต้ต้น', text: 'กองนี้ห่อไว้สวยๆ ส่วนของขวัญที่เราให้กันวางอยู่ที่โต๊ะกินข้าวกับบนเก้าอี้ข้างๆ ลองไปกดดูสิ' },
    },
    {
      id: 'xmas-stockings', label: 'ถุงเท้าคู่', x: 376, y: 14, w: 58, h: 40, solid: false, sortY: 0,
      draw(ctx, t) { drawStockings(ctx, this.x, this.y, t); },
      inspect: { title: 'ถุงเท้าคู่', text: 'สีแดงข้างหนึ่ง สีเขียวข้างหนึ่ง แขวนไว้คู่กันรอซานต้า' },
    },
    {
      id: 'xmas-train', label: 'รถไฟของเล่น', x: 50, y: 200, w: 84, h: 46, solid: true, collider: { x: 52, y: 212, w: 80, h: 30 }, sortY: 238,
      draw(ctx, t) { drawTrain(ctx, this.x, this.y, t); },
      inspect: { title: 'รถไฟของเล่น', text: 'ปู๊น ปู๊น ขบวนส่งของขวัญวิ่งวนรอบตุ๊กตาหิมะ' },
    },
    {
      id: 'xmas-cocoa', label: 'โกโก้ร้อนสองแก้ว', x: 263, y: 131, w: 19, h: 15, sortY: 161, solid: false,
      draw(ctx, t) { drawCocoa(ctx, this.x, this.y, t); },
      inspect: { title: 'โกโก้ร้อนสองแก้ว', text: 'แก้วแดงกับแก้วเขียว ใส่มาร์ชเมลโลว์ทั้งคู่' },
    },
  ],
};
