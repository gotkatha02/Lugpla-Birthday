// The mirror photo, 21 November. The year is a guess (the photo only shows day and month).
import { RAMP, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { rng } from '../art/draw.js';
import { R, line, ellipse, heart, art } from './christmas/px.js';
import { fill, blob, figure, shrink } from './trips/paint.js';
import { scene, mirrorPicture } from './trips/mirror.js';

const { wood: W, cream: K, gold: G, steel: S } = RAMP;
const { corner, wallBed, diningTable, frontLeft } = SLOTS;
const ORANGE = ['#7a3420', '#a84a24', '#cf642c', '#e67f3e', '#f29b5c'];

// The mural again, redrawn by hand for this size: two rows of roofs and a road.
function smallCity(g) {
  const r = rng(5), ink = '#b9cbdc', back = '#25425d';
  for (const [y, n, step] of [[9, 10, 12], [23, 8, 15]]) {
    for (let i = 0; i < n; i++) {
      const x = 1 + i * step + Math.floor(r() * 3), w = 8 + Math.floor(r() * (step - 9)), top = y - Math.floor(r() * 4), h = y === 9 ? 9 : 12;
      if (i % 3 === 1) { // round tank
        R(g, x, top, w, h, back); R(g, x, top + 1, 1, h, ink); R(g, x + w - 1, top + 1, 1, h, ink); R(g, x + 1, top, w - 2, 1, ink); R(g, x + 1, top + 2, w - 2, 1, ink); R(g, x + 1, top + 6, w - 2, 1, '#7f9ab8');
      } else {
        R(g, x, top, w, h, back); R(g, x, top, w, 1, ink); R(g, x, top, 1, h, ink); R(g, x + w - 3, top, 1, h, ink); R(g, x + w - 1, top, 1, h, ink);
        for (let j = 3; j < h - 1; j += 3) for (let k = 2; k < w - 4; k += 2) R(g, x + k, top + j, 1, 1, '#7f9ab8');
      }
    }
    if (y === 9) { R(g, 3, 18, 108, 4, back); line(g, 3, 19, 110, 17, ink); for (let x = 5; x < 110; x += 6) R(g, x, 19, 3, 1, '#7f9ab8'); }
  }
}

let A = null;
function art21() {
  if (A) return A;
  const pic = mirrorPicture();
  const small = shrink(38, 76, (g) => g.drawImage(pic, 172, 0, 135, 270, 0, 0, 38, 76));
  A = {
    mirror: figure(54, 98, (g) => {
      R(g, 8, 90, 5, 7, W[2]); R(g, 41, 90, 5, 7, W[1]); // feet
      fill(g, [[5, 5], [9, 1], [45, 1], [49, 5], [49, 91], [5, 91]], ['#8a6248', '#ad8160', '#cda27a', '#e2bf97', '#f2d9b6'], (x, y) => 0.8 - (x - 5) * 0.007 + Math.sin(y * 0.5 + x * 0.1) * 0.07);
      R(g, 7, 8, 40, 78, W[1]); g.drawImage(small, 8, 9); R(g, 5, 90, 44, 1, W[2]);
      g.globalAlpha = 0.28; for (let i = 0; i < 30; i++) { R(g, 10 + i * 0.55, 46 - i * 1.1, 5, 1, '#fffaf0'); R(g, 20 + i * 0.75, 78 - i * 1.4, 2, 1, '#fffaf0'); } g.globalAlpha = 1;
    }),
    city: figure(114, 38, (g) => {
      R(g, 1, 1, 112, 36, W[3]); R(g, 1, 1, 112, 1, W[5]); R(g, 1, 36, 112, 1, W[1]); R(g, 3, 3, 108, 32, '#223a55');
      g.save(); g.beginPath(); g.rect(3, 3, 108, 32); g.clip(); smallCity(g); g.restore();
    }),
    player: figure(52, 40, (g) => {
      R(g, 3, 18, 46, 17, W[2]); R(g, 3, 18, 46, 1, W[5]); R(g, 3, 34, 46, 1, W[1]); R(g, 5, 35, 5, 3, W[1]); R(g, 42, 35, 5, 3, W[1]);
      R(g, 4, 28, 44, 6, W[3]); for (let x = 6; x < 32; x += 2) R(g, x, 29, 1, 4, W[1]); ellipse(g, 38, 31, 1, 1, G[4]); ellipse(g, 43, 31, 1, 1, G[4]);
      fill(g, [[8, 10], [44, 10], [49, 19], [3, 19]], W, (x, y) => 0.8 - (y - 10) * 0.02);
    }),
    pouf: figure(56, 44, (g) => {
      fill(g, [[6, 18], [50, 18], [54, 24], [53, 38], [48, 43], [8, 43], [3, 38], [2, 24]], ORANGE, (x, y) => 0.8 - (y - 18) * 0.016 - (x - 28) * 0.005); blob(g, [[4, 20], [16, 13], [40, 13], [52, 20], [40, 27], [16, 27]], ORANGE, () => 0.82);
      for (const x of [14, 28, 42]) line(g, x, 27, x, 42, ORANGE[1]);
      const c = ['#7f9ab8', '#a3bacd', '#c4d5e0', '#dfe8ea', '#f5f7f4']; // folded blanket
      [[11, 14], [13, 7]].forEach(([x, y]) => { fill(g, [[x, y + 1], [x + 2, y], [x + 31, y], [x + 33, y + 1], [x + 33, y + 6], [x + 31, y + 7], [x + 2, y + 7], [x, y + 6]], c, (a, b) => 0.98 - (b - y) * 0.09); R(g, x + 5, y, 2, 7, '#5b7bb0'); R(g, x + 26, y, 2, 7, '#5b7bb0'); R(g, x + 1, y + 7, 31, 1, c[0]); });
    }),
  };
  return A;
}
const shade = (g, x, y, rx) => { g.save(); g.fillStyle = PAL.shadow; g.fillRect(x - rx, y - 1, rx * 2, 3); g.restore(); };

export default {
  id: 'mirror-night',
  date: '2026-11-21',
  title: 'รูปคู่หน้ากระจก',
  theme: 'evening',
  outfit: { partner: 'mirrorHer' },
  drawBack() {},
  drawFront() {},
  objects: [
    {
      id: 'mirror', label: 'กระจกบานยาว', x: corner.cx - 27, y: corner.baseY - 97, w: 54, h: 98, solid: true, collider: { x: corner.cx - 24, y: corner.baseY - 9, w: 48, h: 9 },
      draw(g, t) {
        shade(g, this.x + 27, this.y + 96, 23); g.drawImage(art21().mirror, this.x, this.y);
        const k = Math.sin(t * 2) * 0.5 + 0.5, x = this.x + 40, y = this.y + 46; // the phone light
        g.globalAlpha = 0.5 + k * 0.5; R(g, x - 2, y, 5, 1, '#fffaf0'); R(g, x, y - 2, 1, 5, '#fffaf0'); g.globalAlpha = 1;
      },
      inspect: { scene },
    },
    {
      id: 'city-art', label: 'ภาพลายเส้นเมือง', x: wallBed.x - 1, y: wallBed.y - 3, w: 114, h: 38, solid: false, sortY: 0,
      draw(g) { g.drawImage(art21().city, this.x, this.y); },
      inspect: { title: 'ภาพลายเส้นเมือง', text: 'ผนังสีน้ำเงินลายเส้นรูปเมือง ฉากหลังของรูปคู่คืนวันที่ 21 พฤศจิกายน' },
    },
    {
      id: 'song', label: 'เพลงของคืนนั้น', x: diningTable.cx - 26, y: diningTable.baseY - 38, w: 52, h: 40, solid: false, sortY: diningTable.sortY,
      draw(g, t) {
        const x = this.x, y = this.y; shade(g, x + 26, y + 38, 24); g.drawImage(art21().player, x, y);
        ellipse(g, x + 23, y + 14, 14, 3, '#1d1424'); ellipse(g, x + 23, y + 14, 5, 1, '#3a7356');
        const a = t * 3; R(g, x + 23 + Math.cos(a) * 10, y + 14 + Math.sin(a) * 2, 3, 1, '#64495f'); R(g, x + 23 - Math.cos(a) * 10, y + 14 - Math.sin(a) * 2, 3, 1, '#64495f');
        line(g, x + 43, y + 11, x + 34, y + 14, S[4]); R(g, x + 42, y + 10, 3, 3, S[2]);
        for (let i = 0; i < 3; i++) { // notes
          const k = (t * 0.3 + i / 3) % 1, nx = Math.round(x + 18 + i * 9 + Math.sin(k * 6 + i) * 3), ny = Math.round(y + 6 - k * 24); g.globalAlpha = 1 - k;
          R(g, nx, ny + 4, 3, 2, i % 2 ? '#c95f73' : '#3c5288'); R(g, nx + 2, ny, 1, 5, i % 2 ? '#c95f73' : '#3c5288'); R(g, nx + 3, ny, 2, 1, i % 2 ? '#c95f73' : '#3c5288');
        }
        g.globalAlpha = 1;
      },
      inspect: { title: 'เพลงของคืนนั้น', text: 'เพลง “ยินดี” ของโปเตโต้ เพลงที่ใส่ไว้กับรูปคู่คืนนั้น' },
    },
    {
      id: 'orange-pouf', label: 'เบาะสีส้มกับผ้าห่ม', x: frontLeft.cx - 28, y: frontLeft.baseY - 45, w: 56, h: 44, solid: true,
      draw(g) { shade(g, this.x + 28, this.y + 43, 26); g.drawImage(art21().pouf, this.x, this.y); },
      inspect: { title: 'เบาะสีส้มกับผ้าห่ม', text: 'สีส้มเหมือนโซฟาในรูป มีผ้าห่มพับวางไว้ข้างบน' },
    },
  ],
};
