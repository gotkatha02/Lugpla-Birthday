// The seaside terrace as a place to walk in. Same shape as the house: FLOOR, COLLIDERS, SPAWN...
import { RAMP, PAL } from '../../art/palette.js';
import { makeCanvas, bayer, rng } from '../../art/draw.js';
import { R, P, line, ellipse } from '../christmas/px.js';
import { fill, blob, limb, figure } from './paint.js';
import { wideSea, rock, rope, ropeWrap, post, beam, gull, RIPPLES, HOR } from './sea.js';

const UP = 52, EDGE = 130, DECK_L = 62, DECK_R = 360, W = 640; // the big picture is moved up this much; the floor starts at EDGE
const PLANK = ['#4b3a40', '#6d575a', '#7d6564', '#8d7470', '#9d847b', '#b09789'];
const SAND = ['#a98a6b', '#c6a680', '#d9bd94', '#e8d2aa', '#f3e4c2'];
const LEAF = RAMP.green;
const shoreY = (x) => 137 + Math.sin(x * 0.045) * 4 - (x - DECK_R) * 0.045;

function paintGround(g) {
  // Sand on the right, wet where the waves reach.
  for (let x = DECK_R; x < W; x++) for (let y = Math.round(shoreY(x)); y < 270; y++) {
    const d = y - shoreY(x), v = d < 9 ? 0.12 + d * 0.022 : 0.62 + Math.sin(x * 0.06 + y * 0.11) * 0.1 + Math.sin(x * 0.21 - y * 0.27) * 0.07;
    P(g, x, y, SAND[Math.max(0, Math.min(4, Math.floor(v * 5 + (bayer(x, y) - 0.5) * 0.8)))]);
  }
  const r = rng(31);
  for (let i = 0; i < 170; i++) { const x = DECK_R + 6 + r() * 270, y = 158 + r() * 108; P(g, x, y, r() > 0.5 ? SAND[0] : '#fffaf0'); if (r() > 0.7) R(g, x, y, 2, 1, SAND[1]); }
  // Deck boards run out towards the sea.
  R(g, DECK_L - 2, EDGE - 2, DECK_R - DECK_L + 6, 142, PLANK[0]);
  for (let k = 0, x = DECK_L; x < DECK_R; k++, x += 14) {
    const w = Math.min(13, DECK_R - x), tone = 2 + Math.floor(r() * 3), joint = EDGE + 24 + Math.floor(r() * 90);
    R(g, x, EDGE, w, 140, PLANK[tone]); R(g, x, EDGE, 1, 140, PLANK[Math.min(5, tone + 1)]); R(g, x + w - 1, EDGE, 1, 140, PLANK[tone - 1]);
    for (let i = 0; i < 9; i++) R(g, x + 2 + Math.floor(r() * 9), EDGE + r() * 130, 1, 6 + r() * 18, r() > 0.6 ? PLANK[Math.min(5, tone + 1)] : PLANK[tone - 1]);
    for (const j of [joint, joint + 58]) { R(g, x, j, w, 1, PLANK[0]); R(g, x, j + 1, w, 1, PLANK[Math.min(5, tone + 1)]); for (const n of [3, w - 4]) { P(g, x + n, j - 3, PLANK[0]); P(g, x + n, j + 4, PLANK[0]); } }
  }
  R(g, DECK_L, EDGE, DECK_R - DECK_L, 1, '#c9b2a2');
  // Edge of the deck above the sand, with its shade.
  R(g, DECK_R, EDGE, 5, 140, PLANK[0]); R(g, DECK_R, EDGE, 2, 140, PLANK[4]); g.globalAlpha = 0.28; R(g, DECK_R + 5, 142, 5, 128, '#2e1830'); g.globalAlpha = 1;
  // Rocks beside the deck.
  rock(g, [[0, 156], [14, 144], [30, 140], [46, 148], [60, 166], [64, 192], [60, 226], [66, 270], [0, 270]], 2, 0.06);
  rock(g, [[0, 214], [18, 204], [38, 212], [50, 234], [54, 270], [0, 270]], 14, 0.14);
}
function paintBack(g) {
  rock(g, [[0, 74], [14, 78], [24, 88], [22, 98], [8, 102], [0, 102]], 5);
  rock(g, [[56, 90], [66, 82], [82, 78], [96, 78], [98, 88], [92, 96], [68, 98]], 8);
  rock(g, [[352, 87], [362, 81], [376, 77], [390, 81], [404, 80], [411, 88], [400, 95], [366, 95]], 3);
  rock(g, [[420, 91], [434, 88], [450, 91], [462, 90], [466, 96], [432, 97]], 6, -0.1);
  rock(g, [[540, 108], [548, 98], [562, 92], [576, 96], [588, 102], [592, 112], [570, 116], [546, 115]], 12);
}
// Railing along the sea side.
function paintRail(g) {
  for (let i = 0; i < 4; i++) { const a = 66 + i * 74, b = a + 74; beam(g, a, 115, b, 129, 3); beam(g, a, 129, b, 115, 3); }
  beam(g, DECK_L, 108, DECK_R, 107, 5);
  for (let i = 0; i < 5; i++) { const x = 62 + i * 73.5; post(g, Math.round(x), 100, 9, 34); ropeWrap(g, Math.round(x), 113, 9, 3); }
  for (const [x, l] of [[216, 10], [218, 13], [220, 9]]) for (let i = 0; i < l; i++) R(g, x + Math.round(Math.sin(i * 0.6 + x)), 123 + i, 1, 1, i % 3 ? '#dcc9ae' : '#8e7768');
}
export function paintSign(g) { // the way home
  limb(g, [[19, 3, 2.2], [19, 60, 2.2]], RAMP.wood);
  fill(g, [[2, 10], [31, 10], [37, 19], [31, 28], [2, 28]], RAMP.wood.slice(2, 6), (x, y) => 0.8 - (y - 10) * 0.02 + Math.sin(y * 1.3 + x * 0.1) * 0.1); R(g, 3, 10, 28, 1, RAMP.wood[6]);
  for (let i = 0; i < 6; i++) R(g, 16 - i, 12 + i, i * 2 + 1, 1, '#fffaf0'); R(g, 12, 18, 9, 7, '#fffaf0'); R(g, 15, 20, 3, 5, RAMP.red[3]); R(g, 5, 13, 1, 1, RAMP.wood[1]); R(g, 5, 24, 1, 1, RAMP.wood[1]);
}
function paintLog(g) { // driftwood to sit on
  const c = ['#5c4a4e', '#7d6867', '#9d8a80', '#bda996', '#d8c7ae'];
  limb(g, [[8, 20, 7], [30, 17, 7.6], [60, 18, 7]], c); limb(g, [[42, 12, 3], [50, 4, 2]], c);
  for (let i = 0; i < 5; i++) line(g, 14 + i * 9, 13 + (i % 2) * 5, 21 + i * 9, 13 + (i % 2) * 5, c[1]);
  ellipse(g, 61, 18, 4, 6, c[1]); ellipse(g, 61, 18, 3, 4, c[4]); ellipse(g, 61, 18, 1, 2, c[2]);
}
function paintBush(g, seed) {
  const r = rng(seed);
  for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = Math.sqrt(r()), x = 34 + Math.cos(a) * d * 26, y = 30 + Math.sin(a) * d * 18, s = 3 + r() * 3, c = Math.max(0, Math.min(3, Math.floor(2.6 - d * Math.sin(a) * 1.6 - Math.cos(a) * d * 0.6 + r() * 0.8)));
    ellipse(g, x, y + 1, s, s * 0.7, LEAF[Math.max(0, c - 1)]); ellipse(g, x, y, s, s * 0.6, LEAF[c]); ellipse(g, x - 1, y - 1, s * 0.5, s * 0.3, LEAF[c + 1]); }
  for (let i = 0; i < 5; i++) { const x = 16 + r() * 36, y = 18 + r() * 20; R(g, x, y, 3, 3, '#f6b5b0'); P(g, x + 1, y + 1, '#ffdd8a'); }
}

let A = null;
function bake() {
  if (A) return A;
  const layer = (paint) => { const [c, g] = makeCanvas(W, 270); paint(g); return c; };
  A = { sea: wideSea(W), back: layer(paintBack), ground: layer(paintGround), rail: figure(480, 270, paintRail), sign: figure(40, 64, paintSign), log: figure(72, 30, paintLog), bushes: [figure(68, 52, (g) => paintBush(g, 4)), figure(68, 52, (g) => paintBush(g, 9))] };
  return A;
}

export const place = {
  name: 'ระเบียงริมทะเล',
  width: W,
  FLOOR: { x: 62, y: 138, w: 574, h: 124 },
  SPAWN: { x: 196, y: 196, dir: 'down', partner: { x: 222, y: 196, dir: 'down' } },
  EXIT: { x: 84, y: 144, w: 40, h: 56 },
  COLLIDERS: [
    { id: 'sign', x: 99, y: 192, w: 10, h: 7 },
    { id: 'rocks', x: 0, y: 138, w: 68, h: 132 },
    { id: 'sea', x: 360, y: 100, w: 280, h: 48 },
    { id: 'log', x: 508, y: 190, w: 64, h: 9 },
    { id: 'bush', x: 582, y: 240, w: 58, h: 30 },
  ],
  draw(g, t = 0) {
    const a = bake();
    g.drawImage(a.sea, 0, -UP);
    for (const r of RIPPLES) {
      const k = Math.sin(t * 1.3 + r.p), y = Math.round(r.y - UP); if (k < -0.1 || y > 148) continue;
      const w = Math.round(r.w * (0.5 + k * 0.5)), x = ((r.x + t * r.v) % 520) - 20;
      for (const u of [x, x + 520]) { g.globalAlpha = 0.55; R(g, u, y, w, 1, '#c9dde2'); g.globalAlpha = 0.35; R(g, u + 2, y + 1, w, 1, '#28506a'); g.globalAlpha = 1; }
    }
    const bx = Math.round(120 + ((t * 0.8) % 480)), by = HOR - UP; // little boat
    R(g, bx, by, 14, 2, '#3a4457'); R(g, bx + 1, by + 2, 12, 1, '#26303f'); R(g, bx + 4, by - 3, 5, 3, '#e3e7e6'); R(g, bx + 4, by - 4, 6, 1, '#ad2f3f'); R(g, bx + 11, by - 6, 1, 6, '#3a4457');
    [[150, 18, 0], [168, 26, 1.4], [184, 15, 2.6]].forEach(([x, y, p]) => gull(g, x + Math.sin(t * 0.4 + p) * 9, y + Math.sin(t * 0.7 + p) * 3, Math.sin(t * 3.2 + p), '#f7f7f0'));
    g.drawImage(a.back, 0, 0);
    [[10, 102, 24], [77, 98, 24], [382, 96, 32], [442, 98, 26], [566, 116, 32]].forEach(([x, y, w], i) => { const n = Math.round(w + Math.sin(t * 1.1 + i) * 3); R(g, x - n, y, n * 2, 1, '#dbe9e8'); });
    g.drawImage(a.ground, 0, 0);
    // Waves run up the sand and slide back.
    const run = Math.sin(t * 0.9) * 4;
    for (let x = 365; x < W; x++) { const y = Math.round(shoreY(x) + 2 + run + Math.sin(x * 0.16 + t) * 1.5); g.globalAlpha = 0.5; R(g, x, y - 9, 1, 9, '#7fb0b8'); g.globalAlpha = 1; R(g, x, y, 1, 2, '#f5f7f4'); if ((x * 7) % 11 < 6) P(g, x, y - 4, '#dbe9e8'); }
    g.drawImage(a.rail, 0, 0);
    rope(g, 60, 114, 30, 148, 7);
  },
  PROPS: [
    { baseY: 199, draw(g) { g.fillStyle = PAL.shadow; g.fillRect(508, 196, 68, 5); g.drawImage(bake().log, 504, 170); } },
    { baseY: 200, draw(g) { const a = bake(); g.fillStyle = PAL.shadow; g.fillRect(94, 198, 22, 3); g.drawImage(a.sign, 85, 137); } },
    { baseY: 262, draw(g, t) { g.drawImage(bake().bushes[0], 580 + Math.round(Math.sin(t * 0.8) * 0.6), 220); } },
  ],
  drawForeground(g, t = 0) {
    // Cloud shade drifting over, and glints of sun.
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.05; R(g, 0, EDGE, W, 140, '#ffe3a2'); g.restore();
    g.drawImage(bake().bushes[1], -30 + Math.round(Math.sin(t * 0.7 + 1) * 0.6), 230);
  },
};
