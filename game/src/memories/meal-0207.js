// 7 February: two Japanese set meals. The year is not on the photo; 2026 is a guess.
import { mealMemory } from './meals/memory.js';
import { RAMP } from '../art/palette.js';

export default mealMemory({
  date: '2026-02-07', title: 'มื้อเซ็ตญี่ปุ่นของเรา', theme: 'day', time: [14, 44], photos: ['0207-1', '0207-2'],
  room: { table: { main: 'tempura', left: ['salad', 'miso'], right: ['kimchi', 'chicken'] }, menu: ['tempura', 'chicken', 'salad', 'miso'], noren: [RAMP.blue, 'bowl'], floor: 'lantern' },
  text: {
    table: 'คนละถาด แต่ชิมของกันได้ ลองคีบแบ่งกันดู',
    menu: 'เทมปุระกุ้ง ไก่ย่างหนังกรอบ ข้าวสวย ข้าวผัดกระเทียม ซุปมิโสะ สลัด และเครื่องเคียง',
    floorLabel: 'โคมแดง', floor: 'โคมแบบหน้าร้านญี่ปุ่น เข้ากับมื้อนี้พอดี',
  },
  sceneLabel: 'คีบแบ่งกัน',
  scene: {
    table: 'wood', vessel: null, sticks: ['#c23a7c', '#e0a832', 54], mats: [[10, 14, 224, 170], [246, 14, 224, 170]],
    dishes: [
      { kind: 'miso', x: 48, y: 52, text: 'ซุปมิโสะร้อนๆ ใส่สาหร่ายวากาเมะ' },
      { kind: 'tempura', x: 176, y: 58, takes: 3, text: 'เทมปุระกุ้งกรอบๆ' },
      { kind: 'kimchi', x: 114, y: 98, text: 'เครื่องเคียงถ้วยเล็ก' },
      { kind: 'salad', x: 52, y: 136, text: 'สลัดกะหล่ำกับมะเขือเทศลูกเล็ก' },
      { kind: 'chicken', x: 300, y: 62, takes: 4, text: 'ไก่หนังกรอบ โรยงาขาว' },
      { kind: 'miso', x: 422, y: 54, text: 'ซุปมิโสะอีกถ้วย ของอีกคน' },
      { kind: 'kimchi', x: 364, y: 100, text: 'เครื่องเคียงถ้วยเล็กของอีกถาด' },
      { kind: 'salad', x: 428, y: 136, text: 'สลัดของอีกถาด' },
    ],
    bowls: [{ kind: 'striped', garlic: false, x: 166, y: 192 }, { kind: 'striped', garlic: true, x: 314, y: 192 }],
    start: 'แตะจานเพื่อคีบใส่ชามข้าวของเราสองคน', done: 'หมดเกลี้ยงทั้งสองถาด\nแตะเพื่อกินอีกรอบ',
  },
});
