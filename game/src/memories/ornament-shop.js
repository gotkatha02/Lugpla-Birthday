// 6 December 2026, 13:42: choosing ornaments. That evening they went on the tree in tree-evening.js.
import { place } from './together/shop-place.js';
import { packScene } from './together/pack-scene.js';

const none = () => {}; // drawn by the place itself
export default {
  id: 'ornament-shop',
  date: '2026-12-06',
  title: 'เลือกของแต่งต้นคริสต์มาส',
  theme: 'day',
  music: 'christmas',
  place,
  preload() { place.preload(); },
  drawBack: none,
  drawFront: none,
  objects: [
    { id: 'shop-packs', label: 'ชั้นของแต่งต้นไม้', x: 98, y: 32, w: 108, h: 88, solid: false, sortY: 0, draw: none, inspect: { title: 'ชั้นของแต่งต้นไม้', text: '6 ธันวาคม เวลา 13:42 น. มีทั้งสีทอง สีเงิน สีแดง', scene: packScene, sceneLabel: 'เลือกด้วยกัน' } },
    { id: 'shop-pens', label: 'ชั้นเครื่องเขียน', x: 234, y: 32, w: 108, h: 88, solid: false, sortY: 0, draw: none, inspect: { title: 'ชั้นเครื่องเขียน', text: 'ตั้งใจมาซื้อของแต่งต้นไม้ แต่ก็อดแวะดูปากกาไม่ได้' } },
    { id: 'shop-toys', label: 'ชั้นตุ๊กตา', x: 370, y: 32, w: 108, h: 88, solid: false, sortY: 0, draw: none, inspect: { title: 'ชั้นตุ๊กตา', text: 'ตัวไหนน่ารักสุด ห้ามเลือกพร้อมกันสองตัวนะ' } },
    { id: 'shop-baskets', label: 'ตะกร้าลูกบอล', x: 192, y: 144, w: 112, h: 56, solid: false, sortY: 0, draw: none, inspect: { title: 'ตะกร้าลูกบอล', text: 'หยิบทีละลูกก็ได้ ฟูๆ วิบวับๆ', scene: packScene, sceneLabel: 'ดูใกล้ๆ' } },
    { id: 'shop-tree', label: 'กลับไปแต่งต้นไม้ที่บ้าน', x: 502, y: 14, w: 68, h: 114, solid: false, sortY: 0, draw: none, goto: 'tree-evening' },
    { id: 'shop-counter', label: 'เคาน์เตอร์', x: 440, y: 172, w: 92, h: 66, solid: false, sortY: 0, draw: none, inspect: { title: 'เคาน์เตอร์', text: 'ครบแล้ว จ่ายเงิน แล้วรีบกลับบ้านไปประกอบต้นกัน' } },
  ],
};
