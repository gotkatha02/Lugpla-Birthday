// 19 September: soy-marinated salmon at home-style table. The year is not on the photo; 2026 is a guess.
import { mealMemory } from './meals/memory.js';
import { RAMP } from '../art/palette.js';
import { BOWL } from './meals/food.js';

export default mealMemory({
  date: '2026-09-19', title: 'แซลมอนดองซีอิ๊ว', theme: 'day', time: [16, 7], photos: ['0919-1', '0919-2'],
  room: { table: { main: 'salmonBox', left: ['cukes', 'seaweed'], right: ['roe', 'salad'] }, menu: ['salmonBox', 'roe', 'cukes', 'seaweed'], noren: [['#7a4530', '#cf6638', '#ea8650', '#f6a874'], 'fish'], floor: 'crackers' },
  text: {
    table: 'แซลมอนดองกล่องใหญ่ กระเทียมกับพริกเต็มกล่อง แตะเพื่อคีบโปะข้าว',
    menu: 'แซลมอนดองซีอิ๊ว ไข่กุ้ง สาหร่าย แตงกวากับผักสด น้ำจิ้มสองสี และข้าวสวย',
    floorLabel: 'ข้าวตังถุงแดง', floor: 'ข้าวตังหน้าหมูหยอง ถุงเดียวกับในรูป',
  },
  sceneLabel: 'คีบโปะข้าว',
  scene: {
    table: 'dark', vessel: null,
    dishes: [
      { kind: 'salmonBox', x: 240, y: 64, takes: 6, text: 'แซลมอนดอง เนื้อฉ่ำซีอิ๊ว' },
      { kind: 'cukes', x: 124, y: 52, takes: 3, text: 'แตงกวากับผักสด กรอบๆ' },
      { kind: 'roe', x: 354, y: 118, text: 'ไข่กุ้งสีส้ม ตักโปะเยอะๆ' },
      { kind: 'seaweed', x: 428, y: 104, text: 'สาหร่ายเส้น' },
    ],
    decor: [
      { make: (D) => D.crackers(1), x: 46, y: 132 },
      { make: (D) => D.dip(['#28504a', '#3a7356', '#5b9661', '#8bba6e', '#d8e8a8'], ['#7a8a24', '#a0b02e', '#c0cc48', '#dce47c'], ['#eef0a8', '#6d8a24']), x: 366, y: 44 },
      { make: (D) => D.dip(BOWL.cream, ['#a83a18', '#d05a22', '#ec8234', '#f8b060'], ['#8a1c1a', '#ffe0a0', '#5b9661']), x: 130, y: 128 },
    ],
    sticks: ['#e4b47f', '#c98f60', 58],
    bowls: [{ kind: 'white', garlic: false, x: 184, y: 192 }, { kind: 'white', garlic: false, x: 298, y: 192 }],
    start: 'แตะกล่องแซลมอนเพื่อคีบโปะข้าว', done: 'หมดกล่องแล้ว\nแตะเพื่อกินอีกรอบ',
  },
});
