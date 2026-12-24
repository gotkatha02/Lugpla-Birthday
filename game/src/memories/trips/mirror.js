// 21 November: a photo in front of the mirror, two poses.
import { RAMP } from '../../art/palette.js';
import { makeCanvas, rng, bayer } from '../../art/draw.js';
import { R, P, line, ellipse, poly, heart, art } from '../christmas/px.js';
import { fill, smooth, blob, limb, figure, sparks, wink, hitTest, brackets } from './paint.js';

export const NAVY = ['#142236', '#1a2d45', '#223a55', '#2b4865', '#355775', '#456b88'];
export const OAK = ['#8a6248', '#ad8160', '#cda27a', '#e2bf97', '#f2d9b6'];
export const ORANGE = ['#7a3420', '#a84a24', '#cf642c', '#e67f3e', '#f29b5c'];
const SHIRT = ['#121a30', '#1b2745', '#26365a', '#34486f', '#4a6087'];
const TEE = ['#a29a9f', '#c6bfbe', '#e2dcd6', '#f3efe7', '#fffaf0'];
const TANK = ['#1f1e27', '#2c2b35', '#3b3a45', '#4c4b56', '#62616b'];
const HAIR = ['#120d14', '#1d151c', '#2c2027', '#432f34', '#604543'];
const MINE = ['#130e18', '#1f1823', '#2f2530', '#443742', '#5c4c55'];
const ME = RAMP.skinMe, HER = RAMP.skinHer, LINE = '#1d1526';

/* ---- the room ---- */
// The line-drawn city: every stroke is kept in order, so it can draw itself.
const CITY = (() => {
  const r = rng(12), out = [], seg = (...p) => out.push(p), solid = (...p) => out.push({ solid: p });
  const block = (x, y, w, h, d) => {
    solid([x, y], [x + d, y - d], [x + w + d, y - d - 2], [x + w + d, y + h - d], [x + w, y + h], [x, y + h]);
    seg(x, y, x + w, y - 2); seg(x + w, y - 2, x + w, y + h); seg(x, y, x, y + h);
    seg(x, y, x + d, y - d); seg(x + d, y - d, x + w + d, y - d - 2); seg(x + w, y - 2, x + w + d, y - d - 2); seg(x + w + d, y - d - 2, x + w + d, y + h - d);
    for (let j = 4; j < h; j += 3) seg(x + 2, y + j, x + w - 2, y + j - 1);
  };
  const drum = (x, y, w, h, rows = 0) => {
    solid([x, y], [x + w * 0.25, y - 3], [x + w * 0.75, y - 3], [x + w, y], [x + w, y + h], [x + w * 0.75, y + h + 3], [x + w * 0.25, y + h + 3], [x, y + h]);
    seg(x, y, x + w * 0.25, y - 3); seg(x + w * 0.25, y - 3, x + w * 0.75, y - 3); seg(x + w * 0.75, y - 3, x + w, y);
    for (const k of [0, ...Array.from({ length: rows }, (_, i) => ((i + 1) * h) / (rows + 1)), h]) { seg(x, y + k, x + w * 0.25, y + k + 3); seg(x + w * 0.25, y + k + 3, x + w * 0.75, y + k + 3); seg(x + w * 0.75, y + k + 3, x + w, y + k); }
    seg(x, y, x, y + h); seg(x + w, y, x + w, y + h);
  };
  for (let i = 0; i < 11; i++) drum(-4 + i * 16 + r() * 4, 30 + i * 2 + r() * 5, 13 + r() * 5, 12 + r() * 6);
  for (let i = 0; i < 12; i++) block(-6 + i * 15 + r() * 3, 50 + i * 1.6 + r() * 5, 11 + r() * 5, 14 + r() * 6, 5);
  for (let i = 0; i < 9; i++) (i % 3 === 1 ? drum(-4 + i * 20, 70 + i + r() * 4, 16, 16, 2) : block(-4 + i * 20, 72 + i + r() * 5, 14 + r() * 4, 16, 6));
  solid([-6, 96], [180, 84], [180, 104], [-6, 114]);
  seg(0, 97, 178, 86); seg(0, 104, 178, 94); seg(0, 112, 178, 103); // road
  for (let i = 0; i < 16; i++) seg(3 + i * 11, 100 - i * 0.66, 8 + i * 11, 99.6 - i * 0.66);
  drum(4, 114, 34, 26, 4); block(46, 116, 20, 26, 7); drum(80, 112, 20, 26, 3); block(108, 112, 18, 28, 6); drum(138, 112, 26, 26, 5);
  return out;
})();
const MURAL = [16, 24, 172, 112];

function paintRoom(g) {
  fill(g, [[0, 0], [336, 0], [336, 270], [0, 270]], NAVY, (x, y) => 0.5 - (x - 90) * 0.0011 + (Math.hypot(x - 95, (y + 10) * 1.6) < 150 ? (1 - Math.hypot(x - 95, (y + 10) * 1.6) / 150) * 0.5 : 0) - y * 0.0006, 0.9);
  // pale wood panel and the orange sofa
  fill(g, [[0, 144], [206, 144], [206, 270], [0, 270]], ['#8f8a86', '#aaa39b', '#c1b9ae', '#d3cbbf'], (x, y) => 0.75 + Math.sin(x * 0.9) * 0.12 + Math.sin(x * 0.23 + y * 0.01) * 0.12 - (y - 144) * 0.002, 0.6);
  R(g, 0, 143, 206, 2, '#e6dfd2'); R(g, 0, 145, 206, 1, '#6d6666'); for (const x of [52, 110, 164]) R(g, x, 146, 1, 124, '#8f8a86');
  fill(g, [[0, 192], [8, 186], [150, 186], [158, 194], [160, 270], [0, 270]], ORANGE, (x, y) => (y < 190 ? 0.95 : y < 226 ? 0.72 - (y - 190) * 0.006 : y < 230 ? 0.1 : 0.78 - (y - 230) * 0.008) + Math.sin(x * 0.15) * 0.05);
  R(g, 76, 190, 1, 36, ORANGE[0]); R(g, 77, 190, 1, 36, ORANGE[4]);
  // folded blanket on the sofa
  const cloth = ['#7f9ab8', '#a3bacd', '#c4d5e0', '#dfe8ea', '#f5f7f4'];
  ellipse(g, 84, 256, 54, 4, ORANGE[0]);
  [[34, 240, 100], [37, 226, 95], [40, 213, 88]].forEach(([x, y, w], i) => {
    fill(g, smooth([[x, y + 7], [x + 5, y + 1], [x + w * 0.5, y - 1], [x + w - 6, y], [x + w, y + 7], [x + w - 5, y + 14], [x + w * 0.5, y + 15], [x + 5, y + 15]]), cloth, (px, py) => 0.95 - ((py - y) / 15) * 0.62 + Math.sin(px * 0.12 + i * 2) * 0.05);
    for (const k of [16, 21, w - 24, w - 19]) for (let j = 2; j < 14; j++) R(g, x + k, y + j, 2, 1, j > 10 ? '#4a6087' : '#5b7bb0');
    line(g, x + 5, y + 15, x + w - 6, y + 15, '#5c7590');
  });
  // wardrobe on the right
  R(g, 336, 0, 144, 270, NAVY[1]); fill(g, [[350, 42], [480, 42], [480, 270], [350, 270]], NAVY, (x, y) => 0.42 - (x - 350) * 0.0018 - (y < 58 ? 0.2 : 0));
  fill(g, [[446, 42], [480, 34], [480, 270], [446, 270]], NAVY, () => 0.12);
  fill(g, [[344, 0], [480, 0], [480, 34], [344, 34]], OAK, (x, y) => 0.7 + Math.sin(y * 0.8 + Math.sin(x * 0.05) * 2) * 0.1 - y * 0.004); R(g, 344, 34, 136, 7, OAK[1]); R(g, 344, 34, 136, 1, OAK[4]); R(g, 344, 41, 136, 1, LINE);
  R(g, 350, 60, 120, 6, '#b2b9c2'); R(g, 350, 60, 120, 2, '#f5f7f4'); R(g, 350, 65, 120, 1, '#5b5e74');
  // edge of the mirror door
  fill(g, [[330, 0], [350, 0], [350, 270], [330, 270]], OAK, (x) => (x < 334 ? 0.95 : x < 344 ? 0.72 : 0.3)); R(g, 329, 0, 1, 270, LINE); R(g, 350, 0, 1, 270, LINE);
}
// Lamp light in dithered steps.
function halo() {
  const [c, g] = makeCanvas(150, 130);
  g.fillStyle = '#d9963f';
  for (let y = 0; y < 130; y++) for (let x = 0; x < 150; x++) {
    const d = Math.hypot(x - 75, (y - 65) * 1.15) / 75, v = Math.floor((1 - d) * (1 - d) * 6 + bayer(x, y)) / 6;
    if (d < 1 && v > 0) { g.globalAlpha = Math.min(1, v); g.fillRect(x, y, 1, 1); }
  }
  return c;
}
function lampShade(g, on) {
  R(g, 196, 104, 3, 40, '#5b5e74');
  fill(g, [[184, 78], [208, 78], [214, 108], [178, 108]], on ? ['#d9963f', '#f3bd58', '#ffdd8a', '#fff2c4'] : ['#8d9bac', '#b2c0cc', '#d3dee4', '#eef3f3'], (x) => 0.9 - (x - 178) * 0.016);
}

/* ---- the couple, on a canvas as large as the view ---- */
export function hand(g, x, y, kind, S, flip = 1) {
  const f = (pts, l = 0) => limb(g, pts.map(([a, b, r]) => [x + a * flip, y + b, r]), S, l);
  const crease = (a, b, c, d) => line(g, x + a * flip, y + b, x + c * flip, y + d, S[1]);
  if (kind === 'rock') { // thumb, first and little finger up
    f([[-6, -4, 2.9], [-8, -15, 2.6], [-9, -24, 2.1]]); f([[7, -3, 2.5], [10, -11, 2.2], [12, -17, 1.8]]);
    f([[8, 6, 2.9], [14, 2, 2.4], [18, -1, 2]], -0.05);
    f([[0, 3, 8.4], [1, 9, 7]]); f([[-1, -5, 2.8], [-1, 2, 2.7]], 0.08); f([[4, -4, 2.7], [4, 3, 2.5]], 0.04);
    crease(-4, 1, 6, 3); crease(2, -5, 2, 2);
  } else { // thumb up
    f([[-3, -2, 3.4], [-5, -10, 3], [-6, -18, 2.6]], 0.06); f([[0, 4, 8.2], [2, 8, 7.4]]);
    for (let i = 0; i < 4; i++) f([[-3, -1 + i * 4.4, 2.5], [7, -1 + i * 4.4, 2.6]], 0.08 - i * 0.05);
    for (let i = 0; i < 3; i++) crease(-2, 1 + i * 4.4, 8, 1 + i * 4.4);
  }
}

function paintBoth(g, pose, face) {
  const rock = pose === 'rock';
  // his far hand comes out behind her
  limb(g, [[312, 186, 8], [320, 170, 6.5], [321, 160, 6]], ME, -0.1); hand(g, 321, rock ? 146 : 150, pose, ME, 1);
  // neck and T-shirt
  limb(g, [[230, 98, 13], [230, 128, 14]], ME, -0.2);
  fill(g, [[208, 124], [254, 124], [280, 140], [284, 270], [186, 270], [190, 140]], TEE, (x, y) => 0.84 - Math.abs(x - 214) * 0.006 + Math.sin(x * 0.13 + y * 0.05) * 0.08);
  blob(g, [[212, 118], [230, 116], [248, 118], [246, 130], [230, 140], [215, 131]], ME, (x, y) => (y < 121 ? 0.24 : 0.62) - (y - 116) * 0.004);
  for (let i = 0; i < 34; i++) { const u = i / 33, x = 212 + i * 1.07, y = 126 + Math.sin(u * Math.PI) * 15; R(g, x, y, 2, 2, TEE[1]); P(g, x, y - 1, ME[1]); }
  // open navy shirt with crinkled stripes
  const cloth = (x, y) => 0.56 + (Math.sin(x * 0.85 + Math.sin(y * 0.09) * 1.6) > 0.5 ? 0.2 : 0) + Math.sin(x * 0.1 + y * 0.06) * 0.14 - (y - 130) * 0.0012;
  fill(g, [[206, 122], [178, 132], [160, 144], [152, 172], [150, 204], [172, 212], [176, 270], [206, 270], [212, 200], [214, 150]], SHIRT, (x, y) => cloth(x, y) - (x < 178 && y > 170 && x > 172 ? 0.2 : 0));
  fill(g, [[252, 122], [282, 132], [304, 146], [318, 176], [322, 200], [300, 214], [290, 270], [262, 270], [258, 180]], SHIRT, (x, y) => cloth(x, y) - 0.08);
  fill(g, [[207, 118], [216, 130], [210, 152], [192, 134]], SHIRT, (x, y) => 0.86 - (y - 118) * 0.008); line(g, 192, 134, 210, 152, SHIRT[0]);
  fill(g, [[252, 118], [244, 130], [250, 150], [270, 134]], SHIRT, (x, y) => 0.74 - (y - 118) * 0.008); line(g, 270, 134, 250, 150, SHIRT[0]);
  line(g, 173, 160, 176, 214, SHIRT[0]);
  // near arm: sleeve, then forearm up
  limb(g, [[163, 206, 9.5], [160, 190, 8], [159, 166, 6.4]], ME, 0.04);
  fill(g, [[156, 152], [176, 156], [178, 200], [162, 206], [145, 196], [149, 176]], SHIRT, (x, y) => cloth(x, y) + 0.02 - (y > 194 ? 0.2 : 0));
  limb(g, [[160, 208, 8.6], [158, 184, 7.4], [159, 158, 6]], ME, 0.06); hand(g, 159, rock ? 142 : 146, pose, ME, rock ? 1 : -1);

  // his head
  const S = ME;
  limb(g, [[203, 78, 4], [204, 86, 3.4]], S, -0.05); limb(g, [[257, 78, 4], [256, 86, 3.4]], S, -0.2);
  fill(g, [[205, 54], [255, 54], [257, 78], [254, 95], [245, 108], [235, 115], [225, 115], [215, 108], [206, 95], [203, 78]], S, (x, y) => 0.92 - Math.max(0, x - 226) * 0.011 - Math.max(0, y - 92) * 0.013 - (x < 208 ? 0.12 : 0), 0.55);
  blob(g, [[201, 72], [199, 54], [203, 38], [214, 27], [230, 23], [246, 27], [257, 38], [261, 54], [259, 72], [255, 70], [253, 61], [246, 57], [239, 63], [230, 56], [220, 63], [212, 60], [207, 65], [205, 72]], MINE, (x, y) => 0.5 + Math.sin(x * 0.5 + y * 0.16 + Math.sin(y * 0.12) * 1.2) * 0.22 - (y - 24) * 0.006 - (x - 210) * 0.003);
  for (const [a, b, c, d] of [[209, 36, 203, 38], [218, 30, 211, 29], [230, 28, 222, 24], [240, 28, 234, 23], [249, 33, 246, 26], [256, 41, 258, 35]]) limb(g, [[a, b, 6], [c, d, 4]], MINE, -0.12);
  for (const [x, s] of [[217, 1], [243, -1]]) { // brow, eye, frame
    R(g, x - 7, 68, 13, 2, MINE[1]); P(g, x - 7 * s, 70, MINE[1]); R(g, x - 5 * s - (s < 0 ? 5 : 0), 67, 6, 1, MINE[2]);
    if (face === 'wink' && s < 0) { R(g, x - 5, 79, 9, 1, MINE[0]); P(g, x - 6, 78, MINE[0]); P(g, x + 4, 78, MINE[0]); } else {
      R(g, x - 5, 77, 9, 5, '#f5efe6'); R(g, x - 5, 76, 9, 1, MINE[0]); P(g, x - 6, 77, MINE[0]); R(g, x - 2, 77, 4, 5, '#3f2530'); R(g, x - 1, 78, 2, 3, MINE[0]); P(g, x - 1, 77, '#fffaf0'); R(g, x - 4, 82, 7, 1, S[1]);
    }
    const F = RAMP.wood;
    R(g, x - 9, 73, 18, 1, F[3]); R(g, x - 9, 74, 18, 1, F[1]); R(g, x - 8, 86, 16, 2, F[2]); R(g, x - 10, 74, 2, 11, F[2]); R(g, x + 8, 74, 2, 11, F[1]); P(g, x - 9, 85, F[2]); P(g, x + 8, 85, F[1]);
    line(g, x - 6, 84, x - 3, 81, '#f2dcc0');
  }
  R(g, 227, 76, 6, 2, RAMP.wood[2]); R(g, 203, 76, 5, 2, RAMP.wood[2]); R(g, 253, 76, 5, 2, RAMP.wood[1]);
  R(g, 232, 80, 1, 10, S[2]); R(g, 226, 92, 9, 1, S[1]); P(g, 225, 91, S[2]); P(g, 235, 91, S[1]); R(g, 228, 89, 3, 2, S[4]); // nose
  R(g, 222, 100, 16, 1, '#7d3a38'); P(g, 221, 99, '#7d3a38'); P(g, 238, 99, '#7d3a38'); R(g, 224, 101, 12, 2, '#c4746a'); R(g, 226, 103, 8, 1, S[2]); // mouth
  g.globalAlpha = 0.35; ellipse(g, 212, 93, 4, 2, '#e07a66'); ellipse(g, 248, 93, 4, 2, '#d0685a'); g.globalAlpha = 1;
  R(g, 202, 90, 1, 2, '#f5f7f4');

  // her: hair behind, body, arms, phone
  const dx = 0;
  blob(g, [[246, 150], [250, 124], [262, 109], [280, 105], [298, 111], [309, 128], [312, 160], [314, 200], [312, 240], [306, 262], [296, 250], [252, 250], [246, 266], [238, 250], [240, 200]], HAIR, (x, y) => 0.46 + Math.sin(x * 0.55 + Math.sin(y * 0.05) * 1.4) * 0.26 - (x - 246) * 0.002);
  limb(g, [[277, 160, 9], [277, 184, 9.5]], HER, -0.18);
  blob(g, [[262, 178], [292, 178], [312, 188], [318, 204], [310, 222], [246, 222], [236, 204], [242, 188]], HER, (x, y) => 0.88 - (x - 238) * 0.004 - (y - 178) * 0.002);
  fill(g, [[246, 200], [256, 205], [277, 208], [298, 205], [309, 200], [313, 236], [311, 270], [243, 270], [241, 236]], TANK, (x, y) => 0.72 - (x - 244) * 0.005 + Math.sin(x * 0.2 + y * 0.15) * 0.08);
  for (const x of [257, 298]) limb(g, [[x + (x < 277 ? 3 : -3), 179, 3.4], [x, 206, 4.6]], TANK, 0.12);
  for (let i = 0; i < 9; i++) { const u = i / 8, x = 251 + u * 53, y = 203 + Math.sin(u * Math.PI) * 5; R(g, x, y, 2, 2, i % 2 ? '#dbe0e2' : '#f6b5b0'); }
  // face, mostly behind the phone
  blob(g, [[258, 130], [266, 117], [280, 113], [294, 119], [300, 134], [298, 152], [288, 166], [278, 170], [267, 165], [259, 150]], HER, (x, y) => 0.95 - (x - 258) * 0.006 - (y - 113) * 0.003);
  blob(g, [[254, 156], [253, 130], [262, 112], [279, 106], [297, 112], [306, 130], [305, 156], [300, 142], [296, 126], [284, 119], [272, 121], [262, 134], [258, 146]], HAIR, (x, y) => 0.55 + Math.sin(x * 0.4 + y * 0.12) * 0.22 - (y - 106) * 0.003);
  limb(g, [[253, 150, 5], [250, 186, 5.4], [247, 222, 4.6], [246, 250, 3], [247, 262, 1]], HAIR); limb(g, [[306, 150, 4.4], [308, 186, 5], [309, 222, 4.2], [307, 248, 1.4]], HAIR);
  R(g, 264, 137, 5, 1, HAIR[2]); // the brow that shows beside the phone
  // arm on her left in the picture
  if (rock) { limb(g, [[240, 202, 8.5], [226, 232, 8], [222, 246, 7.8]], HER, 0.08); limb(g, [[222, 246, 7.8], [238, 212, 6], [252, 178, 4.6]], HER, 0.1); limb(g, [[253, 174, 5.6], [259, 164, 4.4], [265, 158, 2.4]], HER, 0.12); limb(g, [[251, 168, 2.4], [254, 156, 2]], HER, 0.12); for (let i = 0; i < 7; i++) R(g, 240 + i * 1.8, 194 + i * 0.9, 2, 2, i % 2 ? '#fff2c4' : '#d9b77a'); } else { limb(g, [[240, 202, 8.5], [214, 222, 7.6], [186, 246, 7.2]], HER, 0.1); limb(g, [[186, 246, 7.2], [200, 262, 6.2], [222, 274, 5.6]], HER, 0.02); }
  // arm that holds the phone
  limb(g, [[314, 202, 8.8], [324, 226, 8.2], [322, 244, 8]], HER, -0.05); limb(g, [[322, 244, 8], [306, 212, 6.2], [291, 180, 4.8]], HER, 0.05);
  R(g, 264, 122, 28, 46, LINE); R(g, 265, 123, 26, 44, '#efe3d4'); // phone in a pale checked case
  for (let y = 124; y < 166; y++) for (let x = 266; x < 290; x++) if ((x + y) % 7 === 0 || (x - y + 700) % 7 === 0) P(g, x, y, '#d6c0b0');
  R(g, 265, 123, 26, 1, '#fffaf0'); R(g, 290, 124, 1, 43, '#b79c95'); R(g, 274, 125, 15, 14, LINE); R(g, 275, 126, 13, 12, '#46324a');
  for (const [x, y] of [[277, 128], [283, 128], [277, 133]]) { R(g, x, y, 4, 4, '#1d1424'); P(g, x + 1, y + 1, '#8cabd3'); } R(g, 284, 134, 3, 3, '#fff2c4');
  art(g, heart, 270, 146, '#c95f73');
  for (let i = 0; i < 4; i++) limb(g, [[292, 148 + i * 6, 2.9], [282 - (i === 0 ? 3 : 0), 150 + i * 5.4, 2.6]], HER, 0.1 - i * 0.04);
  limb(g, [[290, 176, 6], [288, 166, 5]], HER); limb(g, [[284, 172, 3], [268, 166, 2.6], [263, 160, 2.2]], HER, 0.1);
}

let A = null;
function bakeAll() {
  if (A) return;
  const [room, g] = makeCanvas(480, 270); paintRoom(g);
  const both = (pose, face) => figure(480, 270, (h) => paintBoth(h, pose, face), LINE);
  A = { room, city: makeCanvas(480, 270), drawn: 0, halo: halo(), rock: [both('rock'), both('rock', 'wink')], thumb: [both('thumb'), both('thumb', 'wink')] };
}
export const preload = bakeAll;

const SPOTS = { phone: [240, 106, 76, 100], me: [198, 20, 64, 92], mural: [16, 24, 160, 112], lamp: [176, 74, 40, 40], hangers: [356, 56, 60, 64], blanket: [30, 200, 100, 60] };
const ORDER = ['phone', 'me', 'mural', 'lamp', 'hangers', 'blanket'];
const START = '21 พฤศจิกายน หน้ากระจก กดที่มือถือเพื่อถ่ายรูป';
const st = {}, fx = sparks();
const strips = [makeCanvas(66, 40), makeCanvas(66, 40)];
let api = null;

function press(id) {
  let cap, snd = 'pop';
  if (st.flash > 0.2 || st.wait) return;
  if (id === 'phone') { st.wait = 0.9; cap = 'ยิ้มนะ... หนึ่ง สอง'; snd = 'blip'; }
  if (id === 'me') { st.wink = 1.1; cap = 'ขยิบตาให้หนึ่งที'; fx.hearts(232, 60, 5); }
  if (id === 'mural') { st.city = 0; cap = 'ลายเส้นเมืองบนผนัง ค่อยๆ วาดขึ้นมาใหม่'; snd = 'sparkle'; }
  if (id === 'lamp') { st.lamp = !st.lamp; cap = st.lamp ? 'เปิดโคมไฟแล้ว' : 'ปิดโคมไฟแล้ว'; snd = 'blip'; }
  if (id === 'hangers') { st.swing = 1; cap = 'ไม้แขวนเสื้อแกว่งดังกริ๊งๆ'; snd = 'bells'; }
  if (id === 'blanket') { st.puff = 1; cap = 'ผ้าห่มนุ่มๆ บนโซฟาสีส้ม'; }
  st.found.add(id); api?.sfx?.(snd); api?.caption?.(cap);
}
function shoot() {
  st.shots++; st.flash = 1; st.snap = true; api?.sfx?.('sparkle');
  const n = st.shots;
  api?.caption?.(n === 1 ? 'แชะ! รูปแรกได้แล้ว เปลี่ยนท่าแล้วกดถ่ายอีกรูป' : n === 2 ? 'ได้ครบสองรูปแล้ว เก็บไว้คู่กันเลย' : 'แชะ! ถ่ายเพิ่มอีกรูป');
  if (n === 2) { api?.sfx?.('win'); fx.hearts(240, 150, 16); }
}

function drawScene(g, t) {
  g.drawImage(A.room, 0, 0);
  // mural, stroke by stroke
  const my = MURAL[1], shown = Math.floor(st.city * CITY.length);
  const strokes = (c, from, to) => {
    for (let i = from; i < to; i++) {
      const o = CITY[i];
      if (o.solid) { poly(c, o.solid.map(([x, y]) => [x + 2, y + my - 20]), '#25425d'); continue; }
      line(c, o[0] + 2, o[1] + my - 20, o[2] + 2, o[3] + my - 20, i % 5 ? '#a9bfd2' : '#e6eef2');
    }
  };
  if (shown < A.drawn) { A.city[1].clearRect(0, 0, 480, 270); A.drawn = 0; }
  strokes(A.city[1], A.drawn, shown); A.drawn = shown;
  g.drawImage(A.city[0], 0, my, 178, 119, 0, my, 178, 119);
  lampShade(g, st.lamp);
  if (st.lamp) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.4; g.drawImage(A.halo, 121, 31); g.restore(); }
  // hangers
  for (let i = 0; i < 5; i++) {
    const x = 362 + i * 9, a = Math.sin(t * 7 + i * 0.9) * st.swing * 5;
    line(g, x, 60, x, 68, '#b2b9c2'); line(g, x, 68, x - 5 + a, 84, '#14101b'); line(g, x, 68, x + 6 + a, 84, '#14101b'); line(g, x - 5 + a, 84, x + 6 + a, 84, '#14101b'); line(g, x - 5 + a, 85, x + 6 + a, 85, '#454354');
    R(g, x - 4 + a, 86, 2, 4, '#858b9c'); R(g, x + 4 + a, 86, 2, 4, '#858b9c');
  }
  const pose = st.shots % 2 ? 'thumb' : 'rock';
  g.drawImage(A[pose][st.wink > 0 ? 1 : 0], 0, 0);
  // light of the phone in the mirror
  const f = 0.6 + Math.sin(t * 3) * 0.12 + (st.wait ? 0.5 : 0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.13 * f; for (const r of [30, 21, 13, 7]) ellipse(g, 286, 134, r, r, '#c4dbec');
  g.globalAlpha = 0.5 * f; for (const [a, b] of [[1, 0], [0, 1], [0.7, 0.7], [0.7, -0.7]]) line(g, 286 - a * 16, 134 - b * 16, 286 + a * 16, 134 + b * 16, '#8cabd3'); g.restore();
  ellipse(g, 286, 134, 3, 3, '#fffaf0');
}

export const scene = {
  enter(a) {
    api = a; bakeAll(); fx.clear();
    Object.assign(st, { t: 0, shots: 0, wait: 0, flash: 0, snap: false, wink: 0, city: 0.0, lamp: true, swing: 0, puff: 0, found: new Set(), focus: -1, drop: [0, 0] });
    api?.caption?.(START);
  },
  update(dt) {
    st.t += dt; fx.update(dt);
    if (st.wait) { st.wait -= dt; if (st.wait <= 0) { st.wait = 0; shoot(); } }
    st.flash = Math.max(0, st.flash - dt * 1.4); st.wink = Math.max(0, st.wink - dt); st.swing = Math.max(0, st.swing - dt * 0.45); st.puff = Math.max(0, st.puff - dt * 1.5);
    st.city = Math.min(1, st.city + dt * 0.5);
    for (const i of [0, 1]) if (st.shots > i) st.drop[i] = Math.min(1, st.drop[i] + dt * 1.6);
  },
  draw(g) {
    if (!A || !st.found) return;
    const t = st.t;
    if (st.snap) { // the picture shows the pose that was held when the flash went off
      st.snap = false; st.shots--; drawScene(g, t); st.shots++;
      const [c, s] = strips[(st.shots - 1) % 2]; s.imageSmoothingEnabled = true; s.drawImage(g.canvas, 128, 10, 240, 146, 0, 0, c.width, c.height);
      if (st.shots > 2) st.drop[(st.shots - 1) % 2] = 0;
    }
    drawScene(g, t);
    if (st.puff) R(g, 60, 204 - (1 - st.puff) * 12, 3, 3, '#f5f7f4'), R(g, 90, 206 - (1 - st.puff) * 16, 2, 2, '#f5f7f4');
    // the pictures that came out
    [0, 1].forEach((i) => {
      if (st.shots <= i) return;
      const e = 1 - (1 - st.drop[i]) ** 3, x = 396, y = Math.round(272 - e * (i ? 74 : 146)) + i * 6;
      R(g, x + 2, y + 2, 76, 62, 'rgba(10,8,20,.45)'); R(g, x, y, 76, 62, LINE); R(g, x + 1, y + 1, 74, 60, '#fffaf0'); R(g, x + 1, y + 60, 74, 1, '#d6c0b0');
      g.drawImage(strips[i][0], x + 5, y + 5); art(g, heart, x + 35, y + 50, i ? '#5b7bb0' : '#c95f73');
    });
    ORDER.forEach((id, i) => { if (!st.found.has(id) && t > 1.5) { const s = SPOTS[id]; wink(g, Math.round(s[0] + s[2] * 0.7), Math.round(s[1] + s[3] * 0.25), t, i); } });
    fx.draw(g);
    if (st.focus >= 0) brackets(g, SPOTS[ORDER[st.focus]], t);
    if (st.flash > 0) { g.globalAlpha = Math.min(1, st.flash * 1.2); R(g, 0, 0, 480, 270, '#fffdf4'); g.globalAlpha = 1; }
  },
  pointer(x, y, type = 'down') { if (type !== 'down') return; st.focus = -1; const id = hitTest(SPOTS, x, y); if (id) press(id); },
  key(e) {
    const n = ORDER.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') st.focus = (st.focus + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') st.focus = (Math.max(0, st.focus) + n - 1) % n;
    else if (e.key === 'Enter' || e.key === ' ') press(ORDER[Math.max(0, st.focus)]);
    else return;
    e.preventDefault?.();
  },
  press,
  exit() { api?.caption?.(''); api = null; fx.clear(); },
};

/** Pieces of the scene for the things in the room. */
export function mirrorPicture() {
  bakeAll();
  const [c, g] = makeCanvas(480, 270);
  g.drawImage(A.room, 0, 0); g.drawImage(A.rock[0], 0, 0);
  return c;
}

/** The line-drawn city as a picture, for the wall of the walkable room. */
export function cityPicture() {
  const [c, g] = makeCanvas(182, 122);
  CITY.forEach((o, i) => { if (o.solid) poly(g, o.solid.map(([x, y]) => [x + 2, y - 20]), '#25425d'); else line(g, o[0] + 2, o[1] - 20, o[2] + 2, o[3] - 20, i % 5 ? '#a9bfd2' : '#e6eef2'); });
  return c;
}
