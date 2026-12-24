// 12 July: the cat café. The year is not on the photo; 2026 is a guess.
import { put } from './outings/kit.js';
import { place, catScene } from './outings/cafe.js';
import { sitting, walking, pawCushion, bag } from './outings/cats.js';

let A = null;
const art = () => A || (A = { tux: [0, 1].map((m) => sitting('tux', 1, m)), fluff: [0, 1].map((w) => sitting('fluff', 1, 0, w * 2)), white: [0, 1, 2, 3].map((s) => walking('white', 1, s)), paw: pawCushion(), bag: bag() });
const flip = (g, img, x, y) => { g.save(); g.translate(Math.round(x) + img.width, Math.round(y)); g.scale(-1, 1); g.drawImage(img, 0, 0); g.restore(); };

export default {
  id: 'cat-cafe', date: '2026-07-12', title: 'ไปคาเฟ่แมวด้วยกัน', theme: 'day', place,
  preload() { place.preload(); art(); },
  drawBack() {}, drawFront() {},
  objects: [
    { id: 'cat-white', label: 'แมวสีขาว', x: 250, y: 218, w: 44, h: 38, solid: false,
      draw(g, t) { // strolls to and fro, resting at each end
        const k = (Math.max(0, t) * 0.07) % 1, go = k < 0.4 ? k / 0.4 : k < 0.5 ? 1 : k < 0.9 ? 1 - (k - 0.5) / 0.4 : 0, still = (k >= 0.4 && k < 0.5) || k >= 0.9;
        this.x = Math.round(176 + go * 170); const img = art().white[still ? 0 : Math.floor(Math.max(0, t) * 6) % 4], y = this.y;
        g.fillStyle = 'rgba(46,24,48,.28)'; g.fillRect(this.x + 6, y + 35, 32, 3); if (k < 0.5) g.drawImage(img, this.x, y + 1); else flip(g, img, this.x, y + 1);
      },
      inspect: { title: 'แมวสีขาว', text: 'ตัวขาวหางชี้ เดินผ่านมาทักทายก่อนใคร', scene: catScene, sceneLabel: 'เล่นกับแมว' } },
    { id: 'cat-tux', label: 'แมวเทาขาวขนสั้น', x: 104, y: 194, w: 36, h: 42, solid: true, draw(g, t) { put(g, art().tux[t % 3.7 < 0.15 ? 1 : 0], this, 13); },
      inspect: { title: 'แมวเทาขาวขนสั้น', text: 'นั่งอยู่ข้างกระเป๋า หน้าเทาอกขาว', scene: catScene, sceneLabel: 'เล่นกับแมว' } },
    { id: 'cat-paw', label: 'เบาะอุ้งเท้ากับแมวขนฟู', x: 342, y: 158, w: 46, h: 48, solid: true, draw(g, t) { put(g, art().paw, this, 20); g.drawImage(art().fluff[Math.sin(t * 1.5) > 0 ? 1 : 0], this.x + 5, this.y - 6); },
      inspect: { title: 'เบาะอุ้งเท้ากับแมวขนฟู', text: 'เบาะสีเขียวมิ้นต์รูปอุ้งเท้าแมว กับเจ้าของตัวจริงขนฟูๆ', scene: catScene, sceneLabel: 'เล่นกับแมว' } },
    { id: 'cat-bag', label: 'กระเป๋าสีครีม', x: 60, y: 206, w: 34, h: 36, solid: true, draw(g) { put(g, art().bag, this); },
      inspect: { title: 'กระเป๋าสีครีม', text: 'กระเป๋าหูรูดสีครีมที่วางไว้บนพื้นวันนั้น มีแมวมานั่งเฝ้าให้' } },
    { id: 'cat-shelf', label: 'ชั้นปีนของแมว', x: 262, y: 20, w: 44, h: 32, solid: false, sortY: 0, draw() {},
      inspect: { title: 'ชั้นปีนของแมว', text: 'มีตัวหนึ่งหลับอยู่ข้างบน อย่าเสียงดังนะ' } },
  ],
};
