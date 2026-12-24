// The room with the city mural and the mirror, as a place to walk in.
import { RAMP, PAL } from '../../art/palette.js';
import { makeCanvas, rng } from '../../art/draw.js';
import { R, P, line, ellipse } from '../christmas/px.js';
import { fill, smooth, figure, lightLayer } from './paint.js';
import { cityPicture, NAVY, OAK, ORANGE } from './mirror.js';

const PANEL = ['#8f8a86', '#aaa39b', '#c1b9ae', '#d3cbbf'], WALL = 104, INK = PAL.outline;
const grain = (x, y) => 0.72 + Math.sin(y * 0.8 + Math.sin(x * 0.05) * 2) * 0.1;

function paintRoom(g) {
  // Floor: pale oak boards.
  const r = rng(6), F = ['#8a6248', '#a57c5e', '#b98e6c', '#c79d7a', '#d5ae8a'];
  R(g, 0, WALL, 480, 270 - WALL, F[2]);
  for (let j = 0, y = WALL; y < 270; y += 11, j++) {
    for (let x = -Math.floor(r() * 60); x < 480;) { const w = 54 + Math.floor(r() * 50), c = 1 + Math.floor(r() * 3); R(g, x, y, w, 11, F[c]); R(g, x, y, w, 1, F[c + 1]); R(g, x + w - 1, y, 1, 11, F[0]); for (let i = 0; i < 4; i++) R(g, x + 4 + r() * (w - 20), y + 3 + r() * 6, 5 + r() * 14, 1, F[Math.max(0, c - 1)]); x += w; }
    R(g, 0, y + 10, 480, 1, F[0]);
  }
  // Navy wall with the mural, pale panelling below.
  fill(g, [[0, 6], [480, 6], [480, WALL], [0, WALL]], NAVY, (x, y) => 0.62 - y * 0.001 + (Math.hypot(x - 150, (y + 6) * 1.5) < 150 ? (1 - Math.hypot(x - 150, (y + 6) * 1.5) / 150) * 0.3 : 0), 0.9);
  g.drawImage(cityPicture(), 0, 0, 180, 76, 14, 7, 180, 76);
  fill(g, [[8, 70], [326, 70], [326, WALL], [8, WALL]], PANEL, (x) => 0.7 + Math.sin(x * 0.9) * 0.12 + Math.sin(x * 0.23) * 0.12, 0.6);
  R(g, 8, 69, 318, 2, '#e6dfd2'); R(g, 8, 71, 318, 1, '#6d6666'); for (let x = 60; x < 318; x += 52) R(g, x, 72, 1, 30, PANEL[0]);
  R(g, 8, 99, 318, 5, OAK[1]); R(g, 8, 99, 318, 1, OAK[3]);
  // Door out.
  R(g, 283, 34, 36, 70, INK); fill(g, [[284, 35], [318, 35], [318, 104], [284, 104]], OAK, () => 0.75); R(g, 287, 38, 28, 66, INK); fill(g, [[288, 39], [314, 39], [314, 104], [288, 104]], OAK, (x, y) => 0.42 + Math.sin(x * 0.7 + Math.sin(y * 0.08) * 1.5) * 0.12, 0.5);
  for (const y of [44, 74]) { R(g, 292, y, 18, 24, OAK[0]); R(g, 293, y + 1, 16, 22, OAK[2]); R(g, 293, y + 1, 16, 1, OAK[0]); R(g, 293, y + 22, 16, 1, OAK[4]); }
  R(g, 309, 70, 4, 4, '#b2b9c2'); R(g, 309, 70, 2, 1, '#f5f7f4'); R(g, 286, 105, 32, 6, '#355775'); R(g, 288, 107, 28, 1, '#a9bfd2');
  // Open wardrobe.
  fill(g, [[326, 6], [472, 6], [472, 28], [326, 28]], OAK, grain); R(g, 326, 28, 146, 3, OAK[0]);
  fill(g, [[326, 28], [333, 28], [333, 112], [326, 112]], OAK, (x) => (x < 328 ? 0.95 : 0.6)); fill(g, [[465, 28], [472, 28], [472, 112], [465, 112]], OAK, (x) => (x < 467 ? 0.8 : 0.4));
  R(g, 333, 31, 132, 76, NAVY[1]); R(g, 333, 31, 132, 5, NAVY[0]); R(g, 333, 31, 4, 76, NAVY[0]); R(g, 333, 104, 132, 8, OAK[2]); R(g, 333, 104, 132, 1, OAK[4]); R(g, 326, 112, 146, 1, INK);
  R(g, 337, 41, 124, 3, '#b2b9c2'); R(g, 337, 41, 124, 1, '#f5f7f4'); R(g, 326, 28, 1, 84, INK); R(g, 471, 28, 1, 84, INK);
  // Frame of the room, as in the house.
  R(g, 0, 0, 480, 6, RAMP.ink[1]); R(g, 0, 0, 8, 270, RAMP.ink[1]); R(g, 472, 0, 8, 270, RAMP.ink[1]); R(g, 0, 262, 480, 8, RAMP.ink[1]); R(g, 6, 4, 468, 2, OAK[3]); R(g, 6, 4, 2, 258, RAMP.ink[2]); R(g, 472, 4, 2, 258, RAMP.ink[2]); R(g, 6, 261, 468, 1, RAMP.ink[2]);
  // Shade where the wall meets the floor.
  g.globalAlpha = 0.25; R(g, 8, WALL, 464, 3, '#2e1830'); g.globalAlpha = 1;
  // Rug.
  R(g, 164, 158, 150, 66, INK); R(g, 165, 159, 148, 64, '#355775'); R(g, 169, 163, 140, 56, '#dfe3e0'); R(g, 171, 165, 136, 52, '#456b88');
  for (let j = 0; j < 5; j++) for (let i = 0; i < 11; i++) { const x = 178 + i * 12, y = 171 + j * 10, c = (i + j) % 2 ? '#a9bfd2' : '#6f93ae'; R(g, x, y - 2, 1, 5, c); R(g, x - 2, y, 5, 1, c); P(g, x, y, '#dfe3e0'); }
  for (let y = 160; y < 222; y += 3) { R(g, 160, y, 4, 1, '#dfe3e0'); R(g, 314, y, 4, 1, '#dfe3e0'); }
}
function paintSofa(g) {
  const box = (x, y, w, h, light) => fill(g, smooth([[x, y + 3], [x + 3, y], [x + w - 3, y], [x + w, y + 3], [x + w, y + h - 2], [x + w - 2, y + h], [x + 2, y + h], [x, y + h - 2]], 3), ORANGE, (a, b) => light - ((b - y) / h) * 0.35 - ((a - x) / w) * 0.1);
  R(g, 8, 54, 5, 5, OAK[0]); R(g, 109, 54, 5, 5, OAK[0]);
  box(6, 2, 110, 32, 0.92); line(g, 61, 5, 61, 28, ORANGE[1]); R(g, 9, 3, 104, 1, ORANGE[4]);
  box(12, 28, 49, 16, 1); box(61, 28, 49, 16, 1); R(g, 60, 30, 2, 13, ORANGE[1]);
  box(8, 42, 106, 14, 0.6); R(g, 10, 42, 102, 1, ORANGE[0]);
  box(1, 18, 13, 38, 0.95); box(108, 18, 13, 38, 0.85);
}
function paintBlanket(g) {
  const c = ['#7f9ab8', '#a3bacd', '#c4d5e0', '#dfe8ea', '#f5f7f4'];
  [[1, 13], [3, 7], [4, 1]].forEach(([x, y]) => { fill(g, [[x, y + 1], [x + 2, y], [x + 31, y], [x + 33, y + 1], [x + 33, y + 6], [x, y + 6]], c, (a, b) => 1 - (b - y) * 0.1); R(g, x + 5, y, 2, 6, '#5b7bb0'); R(g, x + 26, y, 2, 6, '#5b7bb0'); R(g, x, y + 6, 33, 1, c[0]); });
}
function paintLamp(g) {
  R(g, 13, 22, 2, 46, '#5b5e74'); R(g, 13, 22, 1, 46, '#b2b9c2'); ellipse(g, 14, 69, 8, 2, '#5b5e74'); ellipse(g, 14, 68, 7, 1, '#858b9c');
  fill(g, [[7, 2], [21, 2], [26, 22], [2, 22]], ['#d9963f', '#f3bd58', '#ffdd8a', '#fff2c4'], (x) => 0.98 - (x - 2) * 0.02); R(g, 3, 21, 23, 1, '#d9963f');
}

let A = null;
function bake() {
  if (A) return A;
  const [room, g] = makeCanvas(480, 270); paintRoom(g);
  A = {
    room, sofa: figure(124, 62, paintSofa), blanket: figure(38, 22, paintBlanket), lamp: figure(28, 73, paintLamp),
    light: lightLayer('#c3b2bd', [[156, 78, 120, '#7a5a2c'], [250, 170, 190, '#40362c'], [98, 20, 90, '#40404a'], [262, 80, 70, '#3a3a40']]),
  };
  return A;
}

export const place = {
  name: 'ห้องผนังลายเมือง',
  FLOOR: { x: 12, y: 112, w: 456, h: 146 },
  SPAWN: { x: 224, y: 196, dir: 'down', partner: { x: 250, y: 196, dir: 'down' } },
  EXIT: { x: 284, y: 34, w: 34, h: 70 },
  COLLIDERS: [
    { id: 'sofa', x: 18, y: 104, w: 120, h: 30 },
    { id: 'lamp', x: 146, y: 108, w: 18, h: 9 },
    { id: 'wardrobe', x: 326, y: 100, w: 146, h: 14 },
  ],
  draw(g, t = 0) {
    g.drawImage(bake().room, 0, 0);
    for (let i = 0; i < 6; i++) { // hangers
      const x = 348 + i * 9, a = Math.round(Math.sin(t * 0.9 + i * 0.7));
      line(g, x, 42, x, 48, '#b2b9c2'); line(g, x, 48, x - 5 + a, 58, '#0e0c16'); line(g, x, 48, x + 5 + a, 58, '#0e0c16'); line(g, x - 5 + a, 58, x + 5 + a, 58, '#0e0c16'); P(g, x - 4 + a, 59, '#858b9c'); P(g, x + 4 + a, 59, '#858b9c');
    }
  },
  PROPS: [
    { baseY: 134, draw(g) { const a = bake(); g.fillStyle = PAL.shadow; g.fillRect(20, 132, 122, 5); g.drawImage(a.sofa, 16, 76); g.drawImage(a.blanket, 34, 86); } },
    { baseY: 117, draw(g) { g.fillStyle = PAL.shadow; g.fillRect(146, 115, 20, 3); g.drawImage(bake().lamp, 141, 46); } },
  ],
  drawForeground(g, t = 0) {
    g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(bake().light, 0, 0);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.07 + 0.01 * Math.sin(t * 2); for (const r of [34, 24, 14]) ellipse(g, 155, 60, r, r * 0.9, '#d9963f'); g.restore();
  },
};
