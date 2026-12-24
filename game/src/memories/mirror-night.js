// The mirror photo, 21 November. The year is a guess (the photo only shows day and month).
import { RAMP, PAL } from '../art/palette.js';
import { R, line, ellipse } from './christmas/px.js';
import { fill, figure, shrink } from './trips/paint.js';
import { scene, mirrorPicture } from './trips/mirror.js';
import { place } from './trips/mirror-place.js';

const { wood: W, gold: G, steel: S } = RAMP;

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
    player: figure(52, 40, (g) => {
      R(g, 3, 18, 46, 17, W[2]); R(g, 3, 18, 46, 1, W[5]); R(g, 3, 34, 46, 1, W[1]); R(g, 5, 35, 5, 3, W[1]); R(g, 42, 35, 5, 3, W[1]);
      R(g, 4, 28, 44, 6, W[3]); for (let x = 6; x < 32; x += 2) R(g, x, 29, 1, 4, W[1]); ellipse(g, 38, 31, 1, 1, G[4]); ellipse(g, 43, 31, 1, 1, G[4]);
      fill(g, [[8, 10], [44, 10], [49, 19], [3, 19]], W, (x, y) => 0.8 - (y - 10) * 0.02);
    }),
    table: figure(62, 34, (g) => {
      R(g, 5, 10, 4, 22, W[2]); R(g, 53, 10, 4, 22, W[1]); R(g, 2, 2, 58, 9, W[4]); R(g, 2, 2, 58, 1, W[6]); R(g, 2, 9, 58, 3, W[2]); R(g, 9, 24, 44, 2, W[2]);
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
  place,
  outfit: { partner: 'mirrorHer' },
  drawBack() {},
  drawFront() {},
  objects: [
    {
      id: 'mirror', label: 'กระจกบานยาว', x: 217, y: 24, w: 54, h: 98, solid: true, collider: { x: 220, y: 110, w: 48, h: 12 },
      draw(g, t) {
        shade(g, this.x + 27, this.y + 96, 23); g.drawImage(art21().mirror, this.x, this.y);
        const k = Math.sin(t * 2) * 0.5 + 0.5, x = this.x + 40, y = this.y + 46; // the phone light
        g.globalAlpha = 0.5 + k * 0.5; R(g, x - 2, y, 5, 1, '#fffaf0'); R(g, x, y - 2, 1, 5, '#fffaf0'); g.globalAlpha = 1;
      },
      inspect: { scene },
    },
    {
      id: 'city-art', label: 'ผนังลายเส้นเมือง', x: 14, y: 8, w: 124, h: 60, solid: false, sortY: 0,
      draw() {}, // painted on the wall of the place
      inspect: { title: 'ผนังลายเส้นเมือง', text: 'ผนังสีน้ำเงินลายเส้นรูปเมือง ฉากหลังของรูปคู่วันที่ 21 พฤศจิกายน' },
    },
    {
      id: 'song', label: 'เพลงของคืนนั้น', x: 374, y: 146, w: 62, h: 62, solid: true,
      draw(g, t) {
        const x = this.x + 5, y = this.y; shade(g, x + 26, y + 60, 28); g.drawImage(art21().table, x - 5, y + 29); g.drawImage(art21().player, x, y);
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
      id: 'orange-sofa', label: 'โซฟาสีส้มกับผ้าห่ม', x: 16, y: 78, w: 122, h: 56, solid: false, sortY: 0,
      draw() {}, // furniture of the place
      inspect: { title: 'โซฟาสีส้มกับผ้าห่ม', text: 'โซฟาสีส้มกับผ้าห่มผืนขาว เหมือนที่เห็นข้างหลังในรูป' },
    },
  ],
};
