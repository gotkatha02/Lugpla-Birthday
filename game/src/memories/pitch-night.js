// 14 March: sitting on a football field at night. The year is not on the photo; 2026 is a guess.
import { put } from './outings/kit.js';
import { pitch, ball, slide, turn, powerbank } from './outings/pitch.js';
import { nightScene } from './outings/pitch-scenes.js';

const place = pitch('สนามบอลตอนกลางคืน', true, '14/03');
let A = null;
const art = () => A || (A = { a: slide(), b: turn(slide()), bank: powerbank(), ball: ball(6) });

export default {
  id: 'pitch-night', date: '2026-03-14', title: 'นั่งเล่นในสนามบอลตอนกลางคืน', theme: 'evening', place,
  outfit: { me: 'pitchNight', partner: 'pitchHer' },
  preload() { place.preload(); art(); },
  drawBack() {}, drawFront() {},
  objects: [
    { id: 'night-seat', label: 'ที่นั่งบนหญ้า', x: 296, y: 170, w: 50, h: 34, solid: false, sortY: 1, draw(g) { g.drawImage(art().a, this.x + 2, this.y + 2); g.drawImage(art().b, this.x + 20, this.y + 16); },
      inspect: { title: 'ที่นั่งบนหญ้า', text: '14 มีนาคม 20:05 น. ถอดรองเท้าแตะไว้ข้างตัว แล้วนั่งพักบนหญ้าในสนามด้วยกัน', scene: nightScene, sceneLabel: 'นั่งลงข้างๆ กัน' } },
    { id: 'night-bank', label: 'แบตสำรองกับกุญแจ', x: 370, y: 186, w: 34, h: 30, solid: false, sortY: 1, draw(g) { put(g, art().bank, this); },
      inspect: { title: 'แบตสำรองกับกุญแจ', text: 'แบตสำรองสีชมพูกับกุญแจรถ ของที่ถืออยู่ในมือตอนถ่ายรูปนี้' } },
    { id: 'night-ball', label: 'ลูกบอล', x: 150, y: 176, w: 15, h: 15, solid: false, draw(g) { put(g, art().ball, this); },
      inspect: { title: 'ลูกบอล', text: 'ลูกบอลหนึ่งลูก กลิ้งมาหยุดอยู่ใต้ไฟสนาม' } },
    { id: 'night-board', label: 'ป้ายคะแนน', x: 486, y: 52, w: 96, h: 40, solid: false, sortY: 0, draw() {},
      inspect: { title: 'ป้ายคะแนน', text: 'คืนนี้ไม่มีคะแนน มีแค่วันที่ 14 มีนาคม' } },
  ],
};
