// 21 July: grill-it-yourself yakiniku. The year is not on the photo; 2026 is a guess.
import { mealMemory } from './meals/memory.js';
import { RAMP } from '../art/palette.js';

export default mealMemory({
  date: '2026-07-21', title: 'ปิ้งย่างกันสองคน', theme: 'evening', time: [17, 59], photos: ['0721-1'],
  room: { table: { vessel: 'grill', left: ['beefStrips', 'greenSalad'], right: ['tongue', 'porkBelly'] }, menu: ['beefStrips', 'porkBelly', 'tongue', 'onsenEgg'], noren: [RAMP.red, 'flame'], floor: 'brazier' },
  text: {
    table: 'เตาพร้อมแล้ว แตะเนื้อเพื่อวางลงบนตะแกรง สุกแล้วจะแบ่งใส่ชามให้ทั้งสองคน',
    menu: 'เนื้อสไลซ์ สามชั้น ไก่ ลิ้น สลัด ไข่ออนเซ็น กิมจิ ข้าวชามใหญ่ พริกกับกระเทียมสับ',
    floorLabel: 'เตาถ่าน', floor: 'เตาถ่านจิ๋วประจำบ้าน ยังร้อนอยู่เลย',
  },
  sceneLabel: 'เริ่มปิ้ง',
  scene: {
    table: 'walnut', vessel: 'grill', vesselY: 86,
    dishes: [
      { kind: 'beefStrips', x: 118, y: 42, text: 'เนื้อติดมัน วางลงไปเสียงดังฉ่า' },
      { kind: 'rawChicken', x: 48, y: 48, text: 'ไก่ต้องปิ้งนานหน่อย' },
      { kind: 'tongue', x: 48, y: 108, text: 'ลิ้นสไลซ์บาง แป๊บเดียวก็สุก' },
      { kind: 'greenSalad', x: 118, y: 108, ready: true, text: 'สลัดผัก พักจากเนื้อสักคำ' },
      { kind: 'porkBelly', x: 368, y: 44, takes: 3, text: 'สามชั้นแผ่นยาว มันกำลังดี' },
      { kind: 'onsenEgg', x: 362, y: 108, takes: 1, ready: true, text: 'ไข่ออนเซ็น โปะข้าวเลย' },
      { kind: 'kimchi', x: 432, y: 104, ready: true, text: 'กิมจิแก้เลี่ยน' },
    ],
    decor: [
      { make: (D) => D.sauce(['#1f1216', '#3f2020', '#6b3a2a', '#94602e'], 3, ['#8bba6e', '#fff2c4']), x: 440, y: 46 },
      { make: (D) => D.sauce(['#8a1c1a', '#c8382a', '#e86040', '#ffb070'], 5, ['#fff2c4', '#8a1c1a']), x: 60, y: 176 },
      { make: (D) => D.sauce(['#c9a850', '#e6cc7c', '#f8e6ac', '#fff8dc'], 6, ['#fffaf0', '#c9a850']), x: 420, y: 176 },
    ],
    bowls: [{ kind: 'white', garlic: false, x: 178, y: 192 }, { kind: 'white', garlic: false, x: 302, y: 192 }],
    start: 'แตะจานเนื้อเพื่อวางบนเตา', done: 'ปิ้งหมดทุกจานแล้ว\nแตะเพื่อปิ้งอีกรอบ',
  },
});
