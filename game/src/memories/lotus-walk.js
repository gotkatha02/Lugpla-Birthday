// 3 October: two bouquets of folded lotus. The year and the place are not on the photo; 2026 is a guess.
import { put } from './outings/kit.js';
import { place, bouquet, lotus, PINK, WHITE, lotusScene } from './outings/walk.js';

let A = null;
const art = () => A || (A = { pink: bouquet([PINK, WHITE, PINK]), white: bouquet([WHITE]), petal: lotus(7, PINK, 1) });

export default {
  id: 'lotus-walk', date: '2026-10-03', title: 'ช่อดอกบัวคนละช่อ', theme: 'day', place,
  preload() { place.preload(); art(); },
  drawBack() {}, drawFront() {},
  objects: [
    { id: 'lotus-pink', label: 'ช่อบัวสีชมพูขาว', x: 184, y: 90, w: 46, h: 68, solid: false, sortY: 180.5, draw(g) { put(g, art().pink, this, 12); },
      inspect: { title: 'ช่อบัวสีชมพูขาว', text: '3 ตุลาคม 07:43 น. ช่อดอกบัวพับกลีบ สีชมพูแซมขาว ห่อพลาสติกใส', scene: lotusScene, sceneLabel: 'พับกลีบบัวด้วยกัน' } },
    { id: 'lotus-white', label: 'ช่อบัวสีขาว', x: 230, y: 90, w: 46, h: 68, solid: false, sortY: 180.5, draw(g) { put(g, art().white, this, 12); },
      inspect: { title: 'ช่อบัวสีขาว', text: 'อีกช่อเป็นสีขาวอมเขียวทั้งช่อ ถือกันคนละช่อ', scene: lotusScene, sceneLabel: 'พับกลีบบัวด้วยกัน' } },
    { id: 'lotus-stall', label: 'แผงดอกบัว', x: 324, y: 60, w: 138, h: 76, solid: false, sortY: 0, draw() {},
      inspect: { title: 'แผงดอกบัว', text: 'ดอกบัวเต็มถัง ทั้งดอกตูมและดอกที่พับกลีบแล้ว' } },
    { id: 'lotus-fallen', label: 'ดอกบัวบนทางเดิน', x: 498, y: 186, w: 23, h: 23, solid: false, sortY: 1, draw(g) { put(g, art().petal, this, 8); },
      inspect: { title: 'ดอกบัวบนทางเดิน', text: 'มีดอกหนึ่งวางอยู่บนทางเดินอิฐ แสงเช้าส่องลงมาพอดี' } },
  ],
};
