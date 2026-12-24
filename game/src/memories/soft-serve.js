// 27 August: two soft-serve cones. The year is not on the photo; 2026 is a guess.
import { put } from './outings/kit.js';
import { place, cone, tray, swirlArt, coneScene } from './outings/kfc.js';

let A = null;
const art = () => A || (A = { cone: cone(1), tray: tray(), swirl: swirlArt() });

export default {
  id: 'soft-serve', date: '2026-08-27', title: 'ไอศกรีมโคนคนละอัน', theme: 'evening', place,
  preload() { place.preload(); art(); },
  drawBack() {}, drawFront() {},
  objects: [
    { id: 'cones', label: 'ไอศกรีมสองโคน', x: 194, y: 94, w: 54, h: 62, solid: false, sortY: 184.5, draw(g, t) { const b = Math.sin(t * 2) > 0.4 ? 1 : 0; g.drawImage(art().tray, this.x - 2, this.y + 46); g.drawImage(art().cone, this.x, this.y - b); g.drawImage(art().cone, this.x + 26, this.y - (1 - b)); },
      inspect: { title: 'ไอศกรีมสองโคน', text: '27 สิงหาคม 19:13 น. ไอศกรีมโคนคนละอัน ถือคู่กันถ่ายรูปก่อนละลาย', scene: coneScene, sceneLabel: 'กินด้วยกัน' } },
    { id: 'week-wall', label: 'ผนังวันทั้งเจ็ด', x: 228, y: 8, w: 60, h: 80, solid: false, sortY: 0, draw() {},
      inspect: { title: 'ผนังวันทั้งเจ็ด', text: 'ผนังกระเบื้องที่มีชื่อวันภาษาอังกฤษเรียงลงมา อยู่ข้างหลังไอศกรีมในรูป' } },
    { id: 'choc-swirl', label: 'ป้ายไอศกรีมช็อกโกแลต', x: 292, y: 42, w: 40, h: 86, solid: true, draw(g) { put(g, art().swirl, { x: this.x - 6, y: this.y, h: this.h }, 20); },
      inspect: { title: 'ป้ายไอศกรีมช็อกโกแลต', text: 'ป้ายไอศกรีมช็อกโกแลตอันใหญ่ข้างเคาน์เตอร์' } },
    { id: 'kfc-counter', label: 'เคาน์เตอร์', x: 340, y: 44, w: 122, h: 78, solid: false, sortY: 0, draw() {},
      inspect: { title: 'เคาน์เตอร์', text: 'เครื่องทำไอศกรีมสีดำอยู่ริมขวา ขอสองโคนครับ' } },
  ],
};
