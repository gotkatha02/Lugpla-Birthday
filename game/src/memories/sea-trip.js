// The seaside, 16 November. The year is a guess (the photos only show day and month).
import { RAMP, PAL } from '../art/palette.js';
import { R, line, heart, art } from './christmas/px.js';
import { fill, blob, limb, figure, shrink } from './trips/paint.js';
import { scene, seaPicture } from './trips/sea.js';
import { place } from './trips/sea-place.js';

const { wood: W, cream: K, gold: G, teal: T, rose: P } = RAMP;

const CRAB = ['r.......r', 'rr.....rr', '.r.k.k.r.', '..rrrrr..', '.rrrwrrr.', 'r.rrrrr.r', '.r.....r.'];
const crabX = (t) => Math.round(Math.sin(t * 0.35) * 16 + Math.sin(t * 1.1) * 3);

let A = null;
// Painted when the room is first shown, so the game itself opens quickly.
function art16() {
  if (A) return A;
  const pic = seaPicture();
  const one = (who, sx) => shrink(32, 28, (g) => { g.drawImage(pic.view, sx, 60, 128, 112, 0, 0, 32, 28); g.drawImage(who, 10, 0, 100, 88, 0, 1, 32, 28); });
  const cards = [one(pic.her, 220), one(pic.me, 300)];
  A = {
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
    shell: figure(16, 14, (g) => blob(g, [[2, 9], [3, 4], [8, 2], [13, 4], [14, 9], [8, 12]], P, (x, y) => 0.72 + Math.sin((x - 8) * (14 - y) * 0.16) * 0.22)),
    star: figure(16, 16, (g) => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * Math.PI * 2) / 5; limb(g, [[8, 8, 2.8], [8 + Math.cos(a) * 5.5, 8 + Math.sin(a) * 5, 1.2]], G, 0.05); } R(g, 7, 7, 1, 1, G[5]); R(g, 9, 9, 1, 1, G[1]); }),
    mat: figure(76, 40, (g) => { fill(g, [[8, 2], [68, 2], [75, 38], [1, 38]], [T[2], T[3], T[4]], (x, y) => 0.8 - y * 0.004, 0.5); for (const y of [6, 9, 31, 34]) { const s = (y - 2) * 0.19; R(g, 8 - s, y, 60 + s * 2, y === 9 || y === 31 ? 1 : 2, K[4]); } for (let i = 0; i < 9; i++) art(g, ['.#.', '###', '.#.'], 9 + i * 7, 19, K[3]); }),
  };
  return A;
}
const shade = (g, x, y, rx) => { g.save(); g.fillStyle = PAL.shadow; g.fillRect(x - rx, y - 1, rx * 2, 3); g.restore(); };
const MAT = { x: 400, y: 176 };

export default {
  id: 'sea-trip',
  date: '2026-11-16',
  title: 'ไปทะเลด้วยกัน',
  theme: 'day',
  place,
  outfit: { me: 'seaMe', partner: 'seaHer' },
  drawBack(g) { g.drawImage(art16().mat, MAT.x, MAT.y); },
  drawFront() {},
  objects: [
    {
      id: 'sea-view', label: 'ริมระเบียง', x: 150, y: 98, w: 62, h: 36, solid: false, sortY: 0,
      draw() {}, // the railing itself is part of the place
      inspect: { scene },
    },
    {
      id: 'sea-cards', label: 'รูปคู่ริมทะเล', x: 262, y: 104, w: 84, h: 44, solid: false, sortY: 0,
      draw(g, t) {
        art16().cards.forEach((c, i) => { const x = this.x + i * 44 + Math.round(Math.sin(t + i * 2) * 0.7); g.drawImage(c, x, this.y + 3); R(g, x + 18, this.y + 1, 3, 5, G[3]); R(g, x + 18, this.y + 1, 1, 5, G[5]); });
      },
      inspect: { title: 'รูปคู่ริมทะเล', scene, sceneLabel: 'ไปยืนดูทะเล', text: '16 พฤศจิกายน ยืนที่ระเบียงไม้ริมทะเลเดียวกัน ผลัดกันถ่ายจากข้างหลังคนละรูป' },
    },
    {
      id: 'sea-bag', label: 'กระเป๋ากับหมวกแก๊ป', x: 78, y: 206, w: 56, h: 44, solid: true,
      draw(g) { shade(g, this.x + 28, this.y + 43, 27); g.drawImage(art16().bag, this.x, this.y); },
      inspect: { title: 'กระเป๋ากับหมวกแก๊ป', text: 'หมวกแก๊ปสีดำแบบใบที่ใส่ไปดูทะเลวันนั้น วางไว้บนกระเป๋า' },
    },
    {
      id: 'sea-shells', label: 'เปลือกหอยบนทราย', x: MAT.x + 14, y: MAT.y + 10, w: 46, h: 18, solid: false, sortY: 1,
      draw(g) { g.drawImage(art16().shell, this.x, this.y + 3); g.drawImage(art16().star, this.x + 27, this.y); },
      inspect: { title: 'เปลือกหอยบนทราย', text: 'เปลือกหอยกับปลาดาวตัวเล็ก วางเรียงไว้บนผ้าปูริมหาด' },
    },
    {
      id: 'sea-crab', label: 'ปูตัวเล็ก', x: 440, y: 232, w: 44, h: 16, solid: false,
      draw(g, t) { const x = this.x + 17 + crabX(t), y = this.y + 7 - (Math.floor(t * 6) % 2); shade(g, x + 4, this.y + 14, 5); art(g, CRAB, x, y, { r: '#e2574c', k: '#2e2036', w: '#fbaa86' }); },
      inspect: { title: 'ปูตัวเล็ก', text: 'เดินเอียงข้างไปมา เหมือนกำลังเฝ้าหาดให้เรา' },
    },
    {
      id: 'sea-log', label: 'ขอนไม้ริมหาด', x: 508, y: 174, w: 64, h: 26, solid: false, sortY: 0,
      draw() {}, // part of the place
      inspect: { title: 'ขอนไม้ริมหาด', text: 'ที่นั่งสำหรับสองคน หันหน้าออกทะเลพอดี' },
    },
  ],
};
