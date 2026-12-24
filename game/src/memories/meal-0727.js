// 27 July: shabu-shabu at Mo-Mo-Paradise. The year is not on the photo; 2026 is a guess.
import { mealMemory } from './meals/memory.js';
import { RAMP } from '../art/palette.js';

export default mealMemory({
  date: '2026-07-27', title: 'ชาบูหม้อสองน้ำซุป', theme: 'evening', time: [19, 0], photos: ['0727-1'],
  room: { table: { vessel: 'shabu', left: ['shabuVeg', 'porkGold'], right: ['eggs', 'beefBlack'] }, menu: ['porkGold', 'beefBlack', 'shabuVeg', 'eggs'], noren: [RAMP.teal, 'pot'], floor: 'veggies' },
  text: {
    table: 'ร้าน Mo-Mo-Paradise น้ำซุปเดือดแล้ว แตะของบนโต๊ะเพื่อจุ่มลงหม้อ',
    menu: 'หมูสไลซ์ เนื้อสไลซ์ ผักรวม ไข่ไก่ ซุปดำกับซุปใสในหม้อเดียวกัน',
    floorLabel: 'ตะกร้าผัก', floor: 'กวางตุ้ง ข้าวโพดอ่อน แครอท เหมือนจานผักในรูป',
  },
  sceneLabel: 'เริ่มจุ่ม',
  scene: {
    table: 'dark', vessel: 'shabu', vesselY: 88,
    dishes: [
      { kind: 'shabuVeg', x: 108, y: 38, takes: 3, text: 'ผักลงก่อน น้ำซุปจะได้หวาน' },
      { kind: 'porkGold', x: 58, y: 118, takes: 3, text: 'หมูสไลซ์ แกว่งไม่กี่ทีก็สุก' },
      { kind: 'wakame', x: 134, y: 98, text: 'ผักกาดขาวกับสาหร่าย' },
      { kind: 'eggs', x: 356, y: 40, takes: 3, text: 'ไข่ไก่ ตอกลงหม้อเลย' },
      { kind: 'beefBlack', x: 430, y: 60, text: 'เนื้อสไลซ์ถาดดำ' },
      { kind: 'beefBlack', x: 392, y: 124, text: 'เนื้อสไลซ์อีกถาด' },
    ],
    decor: [{ make: (D) => D.emptyBowl(), x: 34, y: 38 }, { make: (D) => D.jar(), x: 450, y: 132 }, { make: (D) => D.sauce(['#28504a', '#3a7356', '#5b9661', '#c3da8f'], 4, ['#fffaf0', '#c3da8f']), x: 420, y: 186 }],
    bowls: [{ kind: 'teal', x: 178, y: 194 }, { kind: 'teal', x: 302, y: 194 }],
    start: 'แตะของสดเพื่อจุ่มลงหม้อ', done: 'หมดหม้อแล้ว\nแตะเพื่อจุ่มอีกรอบ',
  },
});
