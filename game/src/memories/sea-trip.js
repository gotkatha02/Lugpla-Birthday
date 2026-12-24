// The seaside, 16 November. The year is a guess (the photos only show day and month).
import { RAMP, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { R, line, heart, art } from './christmas/px.js';
import { fill, blob, limb, figure, shrink } from './trips/paint.js';
import { scene, seaPicture } from './trips/sea.js';

const { wood: W, cream: K, gold: G, teal: T, rose: P } = RAMP;
const { frontRight, frontLeft, coffeeTable, frontCentre } = SLOTS;

let A = null;
// Painted when the room is first shown, so the game itself opens quickly.
function art16() {
  if (A) return A;
  const pic = seaPicture();
  const whole = shrink(48, 30, (g) => {
    const all = (im, x = 0, y = 0) => g.drawImage(im, ((x - 60) * 48) / 368, ((y - 34) * 30) / 230, (im.width * 48) / 368, (im.height * 30) / 230);
    all(pic.view); all(pic.shore); all(pic.me, 118, 120); all(pic.her, 176, 120);
  });
  const one = (who, sx) => shrink(32, 28, (g) => { g.drawImage(pic.view, sx, 60, 128, 112, 0, 0, 32, 28); g.drawImage(who, 10, 0, 100, 88, 0, 1, 32, 28); });
  const cards = [one(pic.her, 220), one(pic.me, 300)];
  A = {
    easel: figure(56, 64, (g) => {
      limb(g, [[28, 4, 1.5], [28, 40, 1.5]], W); limb(g, [[22, 34, 1.6], [12, 61, 1.6]], W); limb(g, [[34, 34, 1.6], [44, 61, 1.6]], W, -0.1); limb(g, [[28, 38, 1.4], [28, 57, 1.4]], W, -0.25);
      R(g, 1, 6, 54, 36, W[1]); R(g, 1, 6, 54, 1, W[5]); R(g, 1, 6, 1, 36, W[5]); R(g, 2, 7, 52, 34, W[3]); R(g, 3, 8, 50, 32, K[4]); g.drawImage(whole, 4, 9);
      R(g, 6, 42, 44, 3, W[3]); R(g, 6, 42, 44, 1, W[5]);
    }),
    cards: cards.map((im) => figure(40, 42, (g) => { R(g, 1, 1, 38, 38, K[4]); R(g, 1, 38, 38, 1, K[1]); R(g, 3, 3, 34, 30, K[0]); g.drawImage(im, 4, 4); art(g, heart, 17, 33, P[2]); })),
    bag: figure(56, 44, (g) => {
      const c = ['#3f2530', '#85503f', '#a96e4c', '#c98f60', '#e4b47f'];
      limb(g, [[14, 24, 1.6], [18, 12, 1.6], [28, 8, 1.6], [38, 12, 1.6], [42, 24, 1.6]], W, -0.1);
      fill(g, [[6, 20], [50, 20], [54, 26], [54, 40], [51, 43], [5, 43], [2, 40], [2, 26]], c, (x, y) => 0.85 - (y - 20) * 0.02 - (x - 4) * 0.004);
      R(g, 4, 25, 48, 1, W[1]); R(g, 4, 26, 48, 1, W[5]); for (const x of [13, 40]) { R(g, x, 20, 4, 23, W[1]); R(g, x, 20, 1, 23, W[2]); R(g, x, 29, 4, 4, G[4]); R(g, x + 1, 30, 2, 2, W[0]); }
      R(g, 22, 31, 12, 8, T[3]); R(g, 22, 31, 12, 1, T[5]); art(g, heart, 25, 32, K[4]);
      const cap = ['#15121b', '#211d28', '#302b36', '#454049', '#5c5660']; // the black cap on top
      blob(g, [[16, 18], [18, 9], [25, 4], [33, 5], [38, 11], [39, 18], [28, 20]], cap, (x, y) => 0.9 - (x - 16) * 0.022 - (y - 4) * 0.01);
      fill(g, [[33, 15], [46, 17], [50, 20], [46, 22], [31, 20]], cap, (x, y) => 0.75 - (y - 15) * 0.07); line(g, 27, 5, 24, 18, cap[1]); R(g, 26, 3, 3, 2, cap[4]);
    }),
    jar: figure(30, 34, (g) => {
      R(g, 4, 9, 20, 23, '#c4dbec'); R(g, 5, 10, 18, 9, '#dfeaf0'); fill(g, [[4, 24], [10, 22], [18, 24], [24, 22], [24, 32], [4, 32]], ['#cdaa78', '#e4c997', '#f5e3bd'], (x) => 0.8 - (x - 4) * 0.02);
      R(g, 6, 5, 16, 4, W[3]); R(g, 6, 5, 16, 1, W[5]); R(g, 5, 9, 18, 2, K[1]);
      blob(g, [[7, 24], [9, 18], [13, 17], [16, 21], [14, 25]], P, (x, y) => 0.75 + Math.sin(x * 1.8) * 0.2); blob(g, [[15, 25], [17, 20], [21, 21], [21, 26]], K, (x) => 0.8 + Math.sin(x * 2) * 0.2);
      R(g, 6, 12, 1, 9, '#fffaf0'); R(g, 7, 11, 1, 3, '#fffaf0');
    }),
    star: figure(16, 16, (g) => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * Math.PI * 2) / 5; limb(g, [[8, 8, 2.8], [8 + Math.cos(a) * 5.5, 8 + Math.sin(a) * 5, 1.2]], G, 0.05); } R(g, 7, 7, 1, 1, G[5]); R(g, 9, 9, 1, 1, G[1]); }),
    mat: figure(76, 40, (g) => { fill(g, [[8, 2], [68, 2], [75, 38], [1, 38]], [T[2], T[3], T[4]], (x, y) => 0.8 - y * 0.004, 0.5); for (const y of [6, 9, 31, 34]) { const s = (y - 2) * 0.19; R(g, 8 - s, y, 60 + s * 2, y === 9 || y === 31 ? 1 : 2, K[4]); } for (let i = 0; i < 9; i++) art(g, ['.#.', '###', '.#.'], 9 + i * 7, 19, K[3]); }),
  };
  return A;
}
const shade = (g, x, y, rx) => { g.save(); g.fillStyle = PAL.shadow; g.fillRect(x - rx, y - 1, rx * 2, 3); g.restore(); };
const see = { title: 'ทะเลของเรา', scene, sceneLabel: 'ไปดูทะเล' };

export default {
  id: 'sea-trip',
  date: '2026-11-16',
  title: 'ไปทะเลด้วยกัน',
  theme: 'day',
  outfit: { me: 'seaMe', partner: 'seaHer' },
  drawBack(g) { g.drawImage(art16().mat, frontCentre.cx - 38, frontCentre.baseY - 40); },
  drawFront() {},
  objects: [
    {
      id: 'sea-painting', label: 'ภาพทะเล', x: frontRight.cx - 28, y: frontRight.baseY - 62, w: 56, h: 62, solid: true, collider: { x: frontRight.cx - 18, y: frontRight.baseY - 8, w: 36, h: 8 },
      draw(g) { shade(g, this.x + 28, this.y + 61, 20); g.drawImage(art16().easel, this.x, this.y); },
      inspect: { scene },
    },
    {
      id: 'sea-cards', label: 'รูปคู่ริมทะเล', x: 322, y: 13, w: 92, h: 44, solid: false, sortY: 0,
      draw(g, t) {
        line(g, 310, 14, 368, 18, W[1]); line(g, 368, 18, 428, 14, W[1]);
        art16().cards.forEach((c, i) => { const x = this.x + i * 50 + Math.round(Math.sin(t + i * 2) * 0.7); g.drawImage(c, x, this.y + 3); R(g, x + 18, this.y + 1, 3, 5, G[3]); R(g, x + 18, this.y + 1, 1, 5, G[5]); });
      },
      inspect: { ...see, title: 'รูปคู่ริมทะเล', text: '16 พฤศจิกายน ยืนที่ระเบียงไม้ริมทะเลเดียวกัน ผลัดกันถ่ายจากข้างหลังคนละรูป' },
    },
    {
      id: 'sea-bag', label: 'กระเป๋ากับหมวกแก๊ป', x: frontLeft.cx - 28, y: frontLeft.baseY - 46, w: 56, h: 44, solid: true,
      draw(g) { shade(g, this.x + 28, this.y + 43, 27); g.drawImage(art16().bag, this.x, this.y); },
      inspect: { title: 'กระเป๋ากับหมวกแก๊ป', text: 'หมวกแก๊ปสีดำใบที่ใส่ไปดูทะเลวันนั้น วางไว้บนกระเป๋า พร้อมออกเดินทางอีกรอบ' },
    },
    {
      id: 'sea-jar', label: 'โหลเปลือกหอย', x: coffeeTable.cx - 22, y: coffeeTable.baseY - 32, w: 44, h: 34, solid: false, sortY: coffeeTable.sortY,
      draw(g) { shade(g, this.x + 14, this.y + 32, 11); g.drawImage(art16().jar, this.x, this.y); g.drawImage(art16().star, this.x + 28, this.y + 19); },
      inspect: { title: 'โหลเปลือกหอย', text: 'ของแต่งบ้านให้เข้ากับวันทะเล ทราย เปลือกหอย กับปลาดาวตัวเล็ก' },
    },
  ],
};
