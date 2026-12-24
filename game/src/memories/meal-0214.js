// 14 February 2026, 19:48: Valentine's dinner out. The gifts are in valentine.js.
import { mealMemory } from './meals/memory.js';
import { BOWL } from './meals/food.js';

export default mealMemory({
  date: '2026-02-14', title: 'มื้อค่ำวันวาเลนไทน์', theme: 'valentine', place: ['izakaya', 'ร้านอาหารญี่ปุ่นคืนวาเลนไทน์'], time: [19, 48], photos: ['0214-1'],
  room: { table: { main: 'sashimi', left: ['takoyaki', 'soy'], right: ['gyoza', 'soy'] }, menu: ['sashimi', 'takoyaki', 'gyoza'], floor: 'hearts' },
  text: {
    table: 'แซลมอนชามโต ทาโกะยากิ และเกี๊ยวซ่า ลองคีบแบ่งกันดู',
    menu: 'แซลมอนซาชิมิ ทาโกะยากิโรยปลาแห้ง และเกี๊ยวซ่าบนกะหล่ำปลีซอย',
    floorLabel: 'ลูกโป่งหัวใจ', floor: 'ลูกโป่งสำหรับคืนวันวาเลนไทน์',
  },
  sceneLabel: 'คีบแบ่งกัน',
  scene: {
    table: 'walnut', vessel: null, mats: [],
    dishes: [
      { kind: 'takoyaki', x: 88, y: 78, takes: 4, text: 'ทาโกะยากิร้อนๆ ราดมายองเนส โรยปลาแห้ง' },
      { kind: 'sashimi', x: 240, y: 74, takes: 5, text: 'แซลมอนซาชิมิชิ้นหนาๆ' },
      { kind: 'gyoza', x: 394, y: 84, takes: 4, text: 'เกี๊ยวซ่าทอดผิวกรอบ' },
    ],
    decor: [
      { make: (D) => D.dip(BOWL.black, ['#1f1216', '#321a1a', '#4a2622'], ['#6b3a2a']), x: 240, y: 146 },
      { make: (D) => D.emptyBowl(BOWL.white), x: 66, y: 168 },
      { make: (D) => D.emptyBowl(BOWL.white), x: 416, y: 168 },
    ],
    bowls: [{ kind: 'black', x: 166, y: 196 }, { kind: 'black', x: 314, y: 196 }],
    start: 'แตะจานเพื่อคีบแบ่งกัน', done: 'อิ่มทั้งคู่ สุขสันต์วันวาเลนไทน์นะ\nแตะเพื่อกินอีกรอบ',
  },
});
