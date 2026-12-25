// Big pictures of the two of them for the cutscene, in the same clothes as their little sprites.
import { RAMP, PAL } from '../../art/palette.js';
import { cached, outline } from '../../art/draw.js';
import { R, P, line, ellipse, poly, art } from './px.js';

const W = 190, H = 190, CX = 95, CY = 74; // canvas, and the middle of the face
const { skinMe, skinHer, hairMe, hairHer, blue, cream, rose, steel, ink } = RAMP;

// A strip of cloth or arm between two points, lit from the left.
function limb(g, ax, ay, bx, by, w, c) {
  poly(g, [[ax - w, ay], [ax + w, ay], [bx + w - 2, by], [bx - w + 2, by]], c[2]);
  poly(g, [[ax - w, ay], [ax - w + 4, ay], [bx - w + 5, by], [bx - w + 2, by]], c[3]);
  poly(g, [[ax + w - 5, ay], [ax + w, ay], [bx + w - 2, by], [bx + w - 6, by]], c[1]);
}

function eye(g, x, y, mode, m, her) {
  // m: -1 for the eye on the left of the picture, 1 for the right
  if (mode === 'happy' || mode === 'blink') {
    for (let i = -6; i <= 6; i++) { const d = Math.round((i * i) / 9) * (mode === 'happy' ? 1 : -1); R(g, x + i, y + 1 + d, 1, 2, ink[0]); }
    if (her) { const k = mode === 'happy' ? 5 : -2; P(g, x + m * 7, y + k, ink[0]); P(g, x + m * 8, y + k - 1, ink[0]); }
    return;
  }
  const h = mode === 'wide' ? 8 : 7;
  ellipse(g, x, y, 6, h, ink[0]); ellipse(g, x, y + 1, 5, h - 1, PAL.white);
  ellipse(g, x, y + 1, 4, h - 1, her ? '#5f3836' : '#4a2c2c'); ellipse(g, x, y + 3, 3, h - 4, her ? '#a96e4c' : '#85503f'); ellipse(g, x, y, 2, 3, ink[0]);
  R(g, x - 3, y - 4, 3, 4, PAL.white); R(g, x + 2, y + 3, 2, 2, PAL.white);
  if (mode === 'wide') { P(g, x - 4, y + 3, PAL.white); R(g, x + 1, y - 5, 2, 1, PAL.white); }
  R(g, x - 3, y - h - 1, 7, 2, ink[0]); R(g, x - 5, y - h, 2, 2, ink[0]); R(g, x + 4, y - h, 2, 2, ink[0]);
  if (her) { R(g, x + m * 6 - (m < 0 ? 1 : 0), y - h, 2, 2, ink[0]); P(g, x + m * 8, y - h - 1, ink[0]); P(g, x + m * 7, y - h + 2, ink[0]); }
}

function mouth(g, x, y, mode) {
  if (mode === 'o') { ellipse(g, x, y + 2, 3, 4, '#7a2a3c'); ellipse(g, x, y + 4, 2, 1, '#d8707a'); return; }
  if (mode === 'laugh') {
    poly(g, [[x - 8, y - 1], [x + 9, y - 1], [x + 6, y + 6], [x + 2, y + 9], [x - 1, y + 9], [x - 5, y + 6]], '#7a2a3c');
    R(g, x - 6, y, 13, 2, PAL.white); ellipse(g, x, y + 7, 3, 1, '#e88b92'); return;
  }
  for (let i = -6; i <= 6; i++) R(g, x + i, y + 2 - Math.round((i * i) / 14), 1, 2, '#9c4a45');
}

function blush(g, x, y) {
  g.globalAlpha = 0.45; ellipse(g, x, y, 6, 3, rose[3]); g.globalAlpha = 1;
  for (const d of [-3, 0, 3]) line(g, x + d + 1, y - 1, x + d, y + 1, rose[2]);
}

function strands(g, list, c) { for (const [a, b, d, e] of list) line(g, CX + a, CY + b, CX + d, CY + e, c); }

function her(g, eyes, lips) {
  const S = skinHer, H = hairHer, T = [cream[0], cream[1], cream[3], cream[4]];
  // long hair behind the shoulders
  ellipse(g, CX, CY - 6, 47, 44, H[1]);
  poly(g, [[CX - 47, CY - 8], [CX + 47, CY - 8], [CX + 53, CY + 50], [CX + 47, CY + 92], [CX + 28, CY + 84], [CX - 28, CY + 84], [CX - 47, CY + 92], [CX - 53, CY + 50]], H[1]);
  poly(g, [[CX - 46, CY], [CX - 38, CY], [CX - 41, CY + 88], [CX - 50, CY + 60]], H[2]);
  // sweater and neck
  poly(g, [[CX - 18, CY + 38], [CX + 18, CY + 38], [CX + 46, CY + 50], [CX + 55, CY + 66], [CX + 58, 190], [CX - 58, 190], [CX - 55, CY + 66], [CX - 46, CY + 50]], T[2]);
  poly(g, [[CX + 28, CY + 46], [CX + 46, CY + 50], [CX + 55, CY + 66], [CX + 58, 190], [CX + 38, 190]], T[1]);
  poly(g, [[CX - 46, CY + 50], [CX - 38, CY + 48], [CX - 48, 190], [CX - 58, 190], [CX - 55, CY + 66]], T[3]);
  for (let y = CY + 58; y < 190; y += 6) for (let x = CX - 50; x < CX + 52; x += 6) if (g.getImageData(x, y, 1, 1).data[3]) R(g, x + (((y - CY) / 6) % 2 | 0) * 3, y, 2, 1, x > CX + 30 ? T[0] : T[1]);
  R(g, CX - 9, CY + 26, 18, 20, S[2]); R(g, CX - 9, CY + 32, 18, 4, S[1]); ellipse(g, CX, CY + 45, 13, 5, S[3]);
  for (let i = -15; i <= 15; i++) { const y = CY + 45 + Math.round(Math.sqrt(1 - (i / 16) ** 2) * 6); R(g, CX + i, y, 1, 4, i % 3 ? T[3] : T[1]); }
  art(g, ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], CX - 3, CY + 64, rose[3]);
  // face
  ellipse(g, CX, CY, 36, 31, S[3]); ellipse(g, CX, CY + 10, 31, 25, S[3]);
  ellipse(g, CX - 5, CY - 2, 28, 26, S[4]); ellipse(g, CX - 3, CY + 9, 25, 21, S[4]);
  for (const m of [-1, 1]) { eye(g, CX + m * 16, CY + 6, eyes, m, true); line(g, CX + m * 11, CY - 9, CX + m * 20, CY - 8, H[2]); blush(g, CX + m * 24, CY + 18); }
  R(g, CX, CY + 14, 2, 1, S[1]); mouth(g, CX, CY + 21, lips);
  // curtain fringe, parted in the middle, and side locks
  for (const m of [-1, 1]) {
    const f = (l) => l.map(([x, y]) => [CX + x * m, CY + y]);
    poly(g, f([[-1, -49], [22, -47], [40, -32], [48, -8], [49, 24], [44, 44], [36, 48], [37, 22], [35, 2], [27, -8], [14, -18], [3, -33]]), m < 0 ? H[2] : H[1]);
    poly(g, f([[2, -47], [20, -45], [34, -30], [40, -14], [28, -18], [14, -28]]), m < 0 ? H[3] : H[2]);
    poly(g, f([[40, 0], [45, 4], [44, 34], [40, 44]]), m < 0 ? H[3] : H[2]);
  }
  strands(g, [[-6, -46, -30, -22], [-12, -46, -40, -12], [-20, -44, -43, 20], [-41, 24, -42, 42]], H[1]);
  strands(g, [[-14, -42, -30, -28], [-24, -38, -38, -20]], H[4]);
  strands(g, [[6, -46, 28, -24], [14, -46, 41, -10], [43, 0, 43, 38]], H[0]);
  strands(g, [[12, -42, 24, -33]], H[3]);
}

function him(g, eyes, lips) {
  const S = skinMe, H = hairMe, T = [blue[0], blue[1], blue[2], blue[3]];
  // polo shirt
  poly(g, [[CX - 18, CY + 40], [CX + 18, CY + 40], [CX + 52, CY + 50], [CX + 63, CY + 68], [CX + 66, 190], [CX - 66, 190], [CX - 63, CY + 68], [CX - 52, CY + 50]], T[2]);
  poly(g, [[CX + 30, CY + 45], [CX + 52, CY + 50], [CX + 63, CY + 68], [CX + 66, 190], [CX + 44, 190]], T[1]);
  poly(g, [[CX - 52, CY + 50], [CX - 42, CY + 47], [CX - 56, 190], [CX - 66, 190], [CX - 63, CY + 68]], T[3]);
  R(g, CX - 11, CY + 26, 22, 22, S[2]); R(g, CX - 11, CY + 33, 22, 4, S[1]); poly(g, [[CX - 11, CY + 46], [CX + 11, CY + 46], [CX, CY + 60]], S[3]);
  poly(g, [[CX - 13, CY + 38], [CX - 27, CY + 44], [CX - 14, CY + 61], [CX, CY + 57]], T[3]); poly(g, [[CX + 13, CY + 38], [CX + 27, CY + 44], [CX + 14, CY + 61], [CX, CY + 57]], T[2]);
  line(g, CX - 14, CY + 61, CX - 1, CY + 57, T[0]); line(g, CX + 14, CY + 61, CX + 1, CY + 57, T[0]);
  R(g, CX - 1, CY + 58, 2, 24, T[0]); R(g, CX + 1, CY + 66, 2, 2, steel[4]); R(g, CX + 1, CY + 75, 2, 2, steel[4]);
  // ears, one earring
  for (const m of [-1, 1]) { ellipse(g, CX + m * 37, CY + 6, 5, 8, S[2]); ellipse(g, CX + m * 37, CY + 6, 2, 5, S[1]); }
  R(g, CX + 38, CY + 13, 3, 3, steel[5]); P(g, CX + 40, CY + 15, steel[2]);
  ellipse(g, CX, CY - 2, 36, 32, S[3]); ellipse(g, CX, CY + 10, 32, 26, S[3]);
  ellipse(g, CX - 4, CY + 2, 29, 26, S[4]); ellipse(g, CX - 3, CY + 12, 25, 20, S[4]);
  for (const m of [-1, 1]) {
    eye(g, CX + m * 16, CY + 6, eyes, m, false); blush(g, CX + m * 25, CY + 21);
    const up = eyes === 'wide' ? 3 : 0; for (const j of [0, 1, 2]) line(g, CX + m * 9, CY - 14 - up + j, CX + m * 23, CY - 11 - up + j, H[1]);
  }
  R(g, CX, CY + 15, 3, 2, S[2]); mouth(g, CX, CY + 23, lips);
  // glasses
  for (const m of [-1, 1]) {
    const x = CX + m * 16, y = CY + 6, F = ink[0];
    R(g, x - 10, y - 11, 21, 2, F); R(g, x - 10, y + 10, 21, 2, F); R(g, x - 12, y - 9, 2, 19, F); R(g, x + 11, y - 9, 2, 19, F);
    g.globalAlpha = 0.16; R(g, x - 10, y - 9, 21, 19, steel[5]); g.globalAlpha = 0.6; line(g, x - 8, y - 2, x - 3, y - 7, PAL.white); line(g, x - 8, y + 1, x, y - 7, PAL.white); g.globalAlpha = 1;
    line(g, x + m * 12, y - 5, CX + m * 36, y - 6, F, 2);
  }
  R(g, CX - 4, CY + 2, 9, 2, ink[0]);
  // short, slightly messy hair
  poly(g, [[CX - 40, CY + 4], [CX - 43, CY - 16], [CX - 40, CY - 34], [CX - 30, CY - 45], [CX - 24, CY - 44], [CX - 16, CY - 52], [CX - 4, CY - 48], [CX + 6, CY - 53], [CX + 14, CY - 47], [CX + 27, CY - 47],
    [CX + 36, CY - 38], [CX + 42, CY - 24], [CX + 43, CY - 8], [CX + 40, CY + 4], [CX + 35, CY + 2], [CX + 35, CY - 12], [CX + 27, CY - 18], [CX + 22, CY - 12], [CX + 14, CY - 20], [CX + 6, CY - 13],
    [CX - 3, CY - 20], [CX - 12, CY - 13], [CX - 20, CY - 20], [CX - 28, CY - 13], [CX - 35, CY - 12], [CX - 35, CY + 2]], H[1]);
  poly(g, [[CX - 36, CY - 30], [CX - 26, CY - 42], [CX - 8, CY - 46], [CX + 12, CY - 45], [CX + 26, CY - 40], [CX + 14, CY - 32], [CX - 6, CY - 34], [CX - 24, CY - 26], [CX - 38, CY - 18]], H[2]);
  strands(g, [[-14, -47, -26, -18], [-2, -45, -10, -17], [10, -47, 8, -16], [22, -44, 24, -16], [32, -38, 36, -12]], H[0]);
  strands(g, [[-24, -40, -33, -26], [-8, -44, -16, -32], [6, -45, 2, -34], [18, -43, 17, -34]], H[3]);
}

/** Draws a bust with the face centred on (x, y). eyes: open wide happy blink; lips: smile laugh o. */
export function portrait(ctx, who, x, y, eyes, lips) {
  const c = cached(`xmas-portrait-${who}-${eyes}-${lips}`, W, H, (g, cv) => { (who === 'me' ? him : her)(g, eyes, lips); outline(cv, g, ink[1]); });
  ctx.drawImage(c, Math.round(x - CX), Math.round(y - CY));
}

/** Both arms, reaching in from the shoulders to hold something hw to each side of (x, y). */
export function arms(ctx, who, x, y, faceY, hw) {
  const me = who === 'me', S = me ? skinMe : skinHer, T = me ? [blue[0], blue[1], blue[2], blue[3]] : [cream[0], cream[1], cream[3], cream[4]];
  const w = Math.round(hw * 2 + 90), up = 100;
  const c = cached(`xmas-arms-${who}-${hw}-${Math.round(y - faceY)}`, w, 170, (g, cv) => {
    const m = w / 2, hand = up, sh = hand - (y - faceY) + 64;
    for (const s of [-1, 1]) {
      const hx = m + s * hw, sx = m + s * (me ? 53 : 46), ex = m + s * Math.max(hw + 12, me ? 62 : 58), ey = hand + 18, r = me ? 11 : 10;
      const c2 = T[s < 0 ? 2 : 1];
      // hand and forearm first, then the upper arm rounded into the shoulder
      if (me) limb(g, ex, ey, hx + s * 3, hand + 2, 8, [S[0], S[2], S[3], S[4]]); else limb(g, ex, ey, hx + s * 3, hand + 2, 10, T);
      ellipse(g, ex, ey, r - 1, r - 1, me ? S[3] : c2); ellipse(g, sx, sh, r, r, c2);
      limb(g, sx, sh, ex, me ? hand - 14 : ey, r, s < 0 ? T : [T[0], T[0], T[1], T[2]]);
      if (me) { limb(g, ex, hand - 14, ex, ey, 9, [S[0], S[2], S[3], S[4]]); R(g, ex - 9, hand - 16, 18, 2, T[0]); }
      ellipse(g, hx, hand, 8, 8, S[3]); ellipse(g, hx - 1, hand - 1, 6, 6, S[4]);
      for (let i = 0; i < 3; i++) R(g, hx - s * 6 - (s > 0 ? 0 : 2), hand - 4 + i * 4, 4, 1, S[2]);
    }
    outline(cv, g, ink[1]);
  });
  ctx.drawImage(c, Math.round(x - w / 2), Math.round(y - up));
}
