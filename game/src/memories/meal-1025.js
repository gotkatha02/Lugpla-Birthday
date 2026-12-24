// 25 October: Flower Mala Hotpot. The year is not on the photo; 2026 is a guess.
import { mealMemory } from './meals/memory.js';
import { RAMP } from '../art/palette.js';

export default mealMemory({
  date: '2026-10-25', title: 'หม่าล่าหม้อไฟ', theme: 'evening', time: [21, 11], photos: ['1025-1'],
  room: { table: { vessel: 'mala', left: ['napa', 'beefBox'], right: ['marbled', 'rolls'] }, menu: ['beefBox', 'porkBox', 'napa', 'rolls'], noren: [RAMP.red, 'chili'], floor: 'chilies' },
  text: {
    table: 'ร้าน Flower Mala Hotpot ครึ่งหนึ่งเผ็ดชา อีกครึ่งซุปขาว แตะของบนโต๊ะเพื่อลงหม้อ',
    menu: 'เนื้อสไลซ์ หมูสไลซ์ ผักกาดขาวจานใหญ่ ฟองเต้าหู้ม้วน และน้ำจิ้มหลายถ้วย',
    floorLabel: 'ถังพริกแห้ง', floor: 'พริกทั้งถังนี้คือความเผ็ดของซุปแดง',
  },
  sceneLabel: 'ลงหม้อ',
  scene: {
    table: 'stone', vessel: 'mala', vesselY: 88,
    dishes: [
      { kind: 'beefBox', x: 122, y: 38, takes: 3, text: 'เนื้อแดงสไลซ์ ลงซุปเผ็ด' },
      { kind: 'napa', x: 56, y: 98, takes: 3, text: 'ผักกาดขาวจานยักษ์' },
      { kind: 'porkBox', x: 360, y: 38, takes: 2, text: 'หมูสไลซ์บางๆ' },
      { kind: 'marbled', x: 430, y: 88, takes: 3, text: 'แผ่นยาวลายหินอ่อน' },
      { kind: 'rolls', x: 368, y: 136, text: 'ฟองเต้าหู้ม้วน จุ่มแป๊บเดียวพอ' },
    ],
    decor: [
      { make: (D) => D.sauce(['#94602e', '#b88444', '#d8a868', '#f0cc94'], 3, ['#fff2c4', '#d64c48']), x: 48, y: 42 },
      { make: (D) => D.sauce(['#7a4a24', '#a06a34', '#c89454', '#e8c080'], 8, ['#3a7356', '#d64c48', '#fff2c4', '#5b9661']), x: 122, y: 142 },
      { make: (D) => D.sauce(['#8a1c1a', '#c8382a', '#e86040', '#ffb070'], 5, ['#5b9661', '#fff2c4']), x: 438, y: 38 },
    ],
    bowls: [{ kind: 'white', x: 178, y: 194 }, { kind: 'white', x: 302, y: 194 }],
    start: 'แตะของสดเพื่อลงหม้อ จะลงฝั่งเผ็ดหรือไม่เผ็ดก็ลุ้นเอา', done: 'เกลี้ยงโต๊ะ เผ็ดจนปากชา\nแตะเพื่อกินอีกรอบ',
  },
});
