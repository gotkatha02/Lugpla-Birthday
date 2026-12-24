// 10 April: on the football field in a blue and black shirt. The year is not on the photo; 2026 is a guess.
import { put } from './outings/kit.js';
import { pitch, ball, shirt } from './outings/pitch.js';
import { kickScene } from './outings/pitch-scenes.js';

const place = pitch('สนามบอลกลางแดด', false, '10/04');
let A = null;
const art = () => A || (A = { ball: ball(8), shirt: shirt() });

export default {
  id: 'pitch-day', date: '2026-04-10', title: 'วันเตะบอลในสนามหญ้า', theme: 'day', place,
  outfit: { me: 'pitchDay', partner: 'pitchHer' },
  preload() { place.preload(); art(); },
  drawBack() {}, drawFront() {},
  objects: [
    { id: 'day-ball', label: 'ลูกบอลตรงจุดโทษ', x: 320, y: 154, w: 19, h: 19, solid: false, draw(g) { put(g, art().ball, this); },
      inspect: { title: 'ลูกบอลตรงจุดโทษ', text: 'ประตูว่างอยู่พอดี ลองยิงดูไหม', scene: kickScene, sceneLabel: 'ยิงประตู' } },
    { id: 'day-shirt', label: 'เสื้อบอลสีน้ำเงินดำ', x: 164, y: 66, w: 34, h: 40, solid: false, sortY: 122.5, draw(g) { g.drawImage(art().shirt, this.x, this.y); },
      inspect: { title: 'เสื้อบอลสีน้ำเงินดำ', text: 'เสื้อบอลลายน้ำเงินดำตัวที่ใส่ในรูปวันที่ 10 เมษายน กับกางเกงขาสั้นดำและถุงเท้าขาว' } },
    { id: 'day-line', label: 'เส้นขาวบนหญ้า', x: 418, y: 190, w: 60, h: 14, solid: false, sortY: 1, draw() {},
      inspect: { title: 'เส้นขาวบนหญ้า', text: 'นั่งยืดขาพักบนหญ้าเทียม ข้างเส้นขาวแบบนี้' } },
    { id: 'day-board', label: 'ป้ายคะแนน', x: 486, y: 52, w: 96, h: 40, solid: false, sortY: 0, draw() {},
      inspect: { title: 'ป้ายคะแนน', text: 'บันทึกไว้ว่า 10 เมษายน วันเตะบอลในสนามหญ้า' } },
  ],
};
