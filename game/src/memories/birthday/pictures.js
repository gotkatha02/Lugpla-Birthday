// Hand-painted pixel pictures of moments the two of them had. No photo files are used:
// every picture is drawn here in code, in the same style as the room.
import { RAMP as R, PAL } from '../../art/palette.js';
import { drawCharacter } from '../../art/characters.js';
import { Pix, sprite, tone, rng, lerp, canvas } from './px.js';
import { flower, LILAC, PINK } from './sprites.js';

export const PW = 88, PH = 92;
const HER = ['#1c1219', '#321f27', '#4d3034', '#6a4140', '#8d5f51'];
const HIM = ['#17111c', '#231a28', '#352735', '#4a3846', '#66525e'];
const SKIN = { her: R.skinHer.slice(1), me: R.skinMe.slice(1) };
const TOP = { cream: R.cream, black: ['#0f0c15', '#1b1722', '#2a2532', '#3c3645', '#544d5e'], navy: ['#12142c', '#1b1f3f', '#283562', '#34477a', '#4a6296'], grey: ['#6c6672', '#8f8892', '#b3abb0', '#d0c8c8', '#e6dfdb'], white: ['#a79aa6', '#cfc4c8', '#e8e0dd', '#f7f2ea', '#ffffff'] };

/* ---------- people, seen close ---------- */

// Head and shoulders. (cx, cy) is the centre of the face.
function bust(p, cx, cy, o) {
  const her = o.who !== 'me', hair = her ? HER : HIM, skin = SKIN[her ? 'her' : 'me'], top = TOP[o.top || (her ? 'cream' : 'navy')];
  const q = new Pix(PW, PH), rx = 13, ry = 14;
  const strands = (x, y, l) => tone(hair, l + (Math.sin(x * 1.35 + y * 0.05) > 0.55 ? 0.14 : 0) - (Math.sin(x * 0.9 + 2) > 0.7 ? 0.12 : 0), x, y, 0.3);
  // hair behind
  if (her) q.each(cx - 20, cy - 16, 41, 50, (x, y) => {
    const dy = y - cy, w = dy < 0 ? 17 * Math.sqrt(Math.max(0, 1 - (dy / 17) ** 2)) : dy < 24 ? 17 + Math.sin(dy * 0.16) * 1.6 : 17.5 - (dy - 24) * 1.1;
    return Math.abs(x - cx) <= w ? strands(x, y, 0.34 - Math.abs(x - cx) / 90) : null;
  });
  // shoulders and top
  const sy = cy + 19, sw = her ? 18 : 23;
  q.each(cx - sw - 1, sy, sw * 2 + 3, PH - sy, (x, y) => {
    const dy = y - sy, w = Math.min(sw, sw - 9 + Math.sqrt(dy) * 3.6), n = (x - cx) / w;
    if (Math.abs(n) > 1) return null;
    return tone(top, 0.7 - n * 0.22 - (Math.abs(Math.abs(n) - 0.66) < 0.05 && dy > 7 ? 0.3 : 0) - dy * 0.004, x, y, 0.4);
  });
  // neck and collar
  q.each(cx - 5, cy + 10, 11, 13, (x, y) => (y - cy < 20 || Math.abs(x - cx) < 5 - (y - cy - 20) * 2 ? tone(skin, y - cy < 16 ? 0.2 : 0.55, x, y, 0.3) : null));
  if (!her) { q.line(cx - 6, sy, cx - 1, sy + 5, top[4], 2); q.line(cx + 6, sy, cx + 1, sy + 5, top[4], 2); }
  else q.curve(cx - 7, sy + 1, cx, sy + 7, cx + 7, sy + 1, top[1]);
  // ears, face
  if (!her) for (const s of [-1, 1]) q.ball(cx + s * 13, cy + 2, 2.4, 3.4, skin, 0.2);
  q.each(cx - rx, cy - ry, rx * 2 + 1, ry * 2 + 1, (x, y) => {
    const nx = (x - cx) / rx, ny = (y - cy) / ry, jaw = ny > 0 ? 1 - ny * ny * 0.16 : 1;
    const d = (nx / jaw) ** 2 + ny * ny;
    return d <= 1 ? tone(skin, 0.86 - (d > 0.8 ? 0.2 : 0) - nx * 0.1 - (ny > 0.75 ? 0.16 : 0), x, y, 0.25) : null;
  });
  const E = her ? 6 : 6, ey = cy + 2;
  // blush, brows, nose
  if (!o.mask) for (const s of [-1, 1]) { q.rect(cx + s * 9 - 1, cy + 6, 4, 2, her ? '#f2a08e' : '#d9946c'); q.rect(cx + s * E - 2, cy - 4 - (o.eyes === 'happy' ? 1 : 0), 5, 1, hair[1]); }
  q.px(cx, cy + 5, skin[1]); q.px(cx + 1, cy + 5, skin[1]);
  // eyes
  for (const s of [-1, 1]) {
    const x = cx + s * E;
    if (o.eyes === 'happy') { q.rect(x - 1, ey - 1, 3, 1, hair[0]); q.rect(x - 2, ey, 1, 2, hair[0]); q.rect(x + 2, ey, 1, 2, hair[0]); }
    else if (o.eyes === 'closed') { q.rect(x - 2, ey + 1, 5, 1, hair[0]); q.px(x + s * 3, ey, hair[0]); }
    else {
      q.rect(x - 1, ey - 2, 3, 6, hair[0]); q.rect(x - 2, ey - 2, 5, 1, hair[0]); q.px(x + s * 3, ey - 1, hair[0]);
      q.rect(x - 1, ey - 1, 1, 2, '#ffffff'); q.rect(x, ey + 2, 2, 1, hair[3]);
    }
  }
  // mouth
  const my = cy + 9;
  if (o.mouth === 'laugh') {
    q.each(cx - 5, my - 2, 11, 7, (x, y) => { const u = (x - cx) / 5, v = (y - my + 2) / 6; return u * u + v * v <= 1 ? (y < my ? '#ffffff' : y > my + 1 ? '#e0707a' : '#7a2638') : null; });
  } else if (o.mouth === 'small') q.rect(cx - 1, my, 3, 1, '#b04a52');
  else { q.rect(cx - 2, my + 1, 5, 1, '#a8434c'); q.px(cx - 3, my, '#a8434c'); q.px(cx + 3, my, '#a8434c'); }
  // sheet mask: white with holes for eyes and mouth
  if (o.mask) q.each(cx - rx, cy - ry, rx * 2 + 1, ry * 2 + 1, (x, y) => {
    const nx = (x - cx) / (rx - 1), ny = (y - cy) / (ry - 0.5);
    if (nx * nx + ny * ny > 0.96) return null;
    const hole = (a, b, c, d) => ((x - a) / c) ** 2 + ((y - b) / d) ** 2 < 1;
    if (hole(cx - E, ey, 4, 4.4) || hole(cx + E, ey, 4, 4.4) || hole(cx, my + 1, 5, 2.6)) return null;
    return y === cy + 5 && Math.abs(x - cx) < 3 ? '#cfd8de' : tone(['#b9c6d2', '#dbe5ea', '#f3f8f7', '#ffffff'], 0.8 - nx * 0.2 - (nx * nx + ny * ny > 0.8 ? 0.2 : 0), x, y, 0.3);
  });
  // fringe
  q.each(cx - 17, cy - 18, 35, 44, (x, y) => {
    const dx = x - cx, dy = y - cy, a = Math.abs(dx), r2 = (dx / 15.6) ** 2 + (dy / 17) ** 2;
    const shine = Math.abs(dy + 10 + (a * a) / 40) < 1.3 && a > 3 && a < 12 ? 0.34 : 0;
    if (her) {
      if (dy < 2 && r2 <= 1 && dy < -10 + Math.pow(a / 13, 1.7) * 13) return a < 1 && dy < -10 ? hair[0] : strands(x, y, 0.55 + shine - dx * 0.008);
      if (dy >= 0 && a > 11.4 + Math.sin(dy * 0.2) && a <= 16 && dy < 25) return strands(x, y, 0.5 - (a > 15 ? 0.2 : 0));
    } else if (r2 <= 1 && dy < -5 + ((Math.abs(dx + 40) % 6) - 3) * 0.8 + (a > 11 ? 5 : 0)) return strands(x, y, 0.48 + shine * 0.8 - dx * 0.008);
    return null;
  });
  if (!her) for (const x of [-9, -3, 2, 8]) q.rect(cx + x, cy - 18, 3, 2, hair[2]);
  // glasses
  if (!her) {
    const c = '#6b3f35';
    for (const s of [-1, 1]) { const x = cx + s * 6; q.rect(x - 4, ey - 4, 9, 1, c); q.rect(x - 4, ey + 4, 9, 1, c); q.rect(x - 5, ey - 3, 1, 7, c); q.rect(x + 5, ey - 3, 1, 7, c); q.px(x + 3, ey - 2, '#ffffff'); }
    q.rect(cx, ey - 1, 1, 1, c);
  }
  q.outline();
  p.draw(q, 0, 0);
}

// Arm as a soft thick curve with a hand at the end.
function arm(p, pts, sleeve, skin, bare = 0.7) {
  const q = new Pix(PW, PH), [x0, y0, x1, y1, x2, y2] = pts;
  for (let i = 0; i <= 40; i++) {
    const k = i / 40, m = 1 - k, x = m * m * x0 + 2 * m * k * x1 + k * k * x2, y = m * m * y0 + 2 * m * k * y1 + k * k * y2;
    const c = k < bare ? sleeve : skin, r = k < bare ? 4.4 : 3;
    q.ell(x, y, r, r, c[1]); q.ell(x - 0.6, y - 0.8, r - 1.1, r - 1.1, c[3]);
  }
  q.ball(x2, y2, 3.6, 3.4, skin, 0.2);
  q.outline();
  p.draw(q, 0, 0);
}

function whiteCat(p, x, y) {
  const q = new Pix(PW, PH), W = ['#a08c93', '#cdbcb8', '#e9ded5', '#faf5ec', '#ffffff'];
  q.ball(x + 13, y + 9, 15, 9, W, 0.4);
  q.curve(x + 25, y + 14, x + 30, y + 21, x + 8, y + 18, W[2], 4); q.curve(x + 25, y + 13, x + 29, y + 19, x + 9, y + 16, W[4], 1);
  q.ball(x, y + 5, 8.5, 7, W, 0.3, 0.05);
  for (const s of [-1, 1]) { q.each(x + s * 5 - 3, y - 6, 7, 7, (a, b) => (Math.abs(a - x - s * 5) <= (b - y + 6) * 0.55 ? (Math.abs(a - x - s * 5) < (b - y + 4) * 0.4 ? R.rose[4] : W[3]) : null)); }
  q.outline();
  q.rect(x - 5, y + 5, 3, 1, R.ink[0]); q.rect(x + 2, y + 5, 3, 1, R.ink[0]); q.px(x - 6, y + 4, R.ink[0]); q.px(x + 5, y + 4, R.ink[0]);
  q.rect(x - 1, y + 7, 2, 1, R.rose[2]); q.px(x - 2, y + 9, R.ink[3]); q.px(x + 1, y + 9, R.ink[3]); q.px(x - 1, y + 8, R.ink[3]);
  p.draw(q, 0, 0);
}

const wash = (p, cols, y0 = 0, h = PH, soft = 0.9) => p.each(0, y0, PW, h, (x, y) => tone(cols, (y - y0) / h, x, y, soft));
const bokeh = (p, seed, n, cols, y1 = PH) => { const r = rng(seed); for (let i = 0; i < n; i++) { const c = cols[i % cols.length], x = r() * PW, y = r() * y1, s = 2 + r() * 4; p.ell(x, y, s, s, (a, b) => ((a + b) & 1 ? c : null)); } };
const person = (p, who, dir, x, y, frame = 0, outfit = null) => drawCharacter(p.ctx, who, dir, frame, x, y, 0, outfit);
const leaves = (p, seed, x0, y0, w, h, n) => { const r = rng(seed); for (let i = 0; i < n; i++) p.ball(x0 + r() * w, y0 + r() * h, 3 + r() * 4, 2.5 + r() * 3, R.green, 0.5, r() * 0.2 - 0.1); };

/* ---------- the pictures ---------- */

function car(p) {
  p.rect(0, 0, PW, PH, '#3b3743');
  p.each(0, 0, PW, 62, (x, y) => { // window with trees going past
    const e = 8 + Math.max(0, 26 - x) * 0.55;
    return y > e && y < 52 && x > 5 && x < 83 ? tone(['#e8f3e6', '#c9e2d0', '#a8cfa8'], y / 52, x, y, 0.8) : null;
  });
  leaves(p, 4, 14, 14, 66, 22, 34);
  p.each(0, 0, PW, 62, (x, y) => { const e = 8 + Math.max(0, 26 - x) * 0.55; return y > e && y < 52 && x > 5 && x < 83 ? null : tone(['#241f2b', '#332d3b', '#494252'], 0.7 - y / 120, x, y, 0.6); });
  p.rect(6, 52, 77, 2, '#6b6374'); p.rect(0, 54, PW, 38, '#2a2532'); p.rect(0, 58, PW, 1, '#4e4759');
  p.rect(68, 64, 14, 4, '#6b6374'); p.rect(68, 64, 14, 1, '#968da0');
  p.line(79, 0, 70, 52, '#4a4453', 3);
  p.each(8, 40, 50, 52, (x, y) => { const d = ((x - 28) / 23) ** 4 + ((y - 72) / 32) ** 4; return d < 1 ? tone(['#17131d', '#241f2b', '#3a3443'], 0.8 - (x - 10) / 60, x, y, 0.5) : null; });
  bust(p, 42, 42, { eyes: 'happy', mouth: 'laugh' });
  arm(p, [58, 74, 70, 84, 66, 72], TOP.cream, SKIN.her, 0.75);
  p.rect(61, 60, 9, 15, R.ink[0]); p.each(62, 61, 7, 13, (x, y) => tone(['#58c6d8', '#8a78d8', '#ee6f9b', '#ffb35c'], (x - 62 + y - 61) / 20, x, y, 0.4));
}

function catLap(p) {
  p.each(0, 0, PW, PH, (x, y) => tone(R.wood.slice(3), 0.72 + (Math.floor((y + x * 0.25) / 7) & 1) * 0.12 - ((y * 4 + x) % 28 < 1 ? 0.3 : 0), x, y, 0.4));
  p.rect(0, 0, PW, 26, '#f4d77c'); p.each(0, 0, PW, 26, (x, y) => (x % 9 === 0 ? '#e9c25f' : null)); p.rect(0, 25, PW, 2, '#b98a48');
  p.rect(3, 20, 30, 5, R.cream[4]); p.rect(3, 25, 30, 2, R.cream[1]); p.rect(6, 27, 3, 24, R.cream[3]); p.rect(27, 27, 3, 24, R.cream[2]);
  p.rect(64, 6, 14, 12, '#fffaf0'); p.rect(66, 8, 10, 8, '#8fd9c4'); p.rect(69, 11, 4, 4, R.rose[2]);
  bust(p, 45, 32, { eyes: 'happy', mouth: 'laugh', top: 'black' });
  p.each(18, 72, 54, 20, (x, y) => (((x - 45) / 27) ** 2 + ((y - 92) / 20) ** 2 < 1 ? tone(TOP.black, 0.55 - (x - 45) / 90, x, y, 0.4) : null));
  whiteCat(p, 34, 64);
  arm(p, [66, 62, 74, 76, 62, 80], TOP.black, SKIN.her, 0.6);
}

function beach(p) {
  p.each(0, 0, PW, 40, (x, y) => tone(['#f7a98c', '#fbc09a', '#fdd7ab', '#ffe9c4'], y / 40 + Math.sin(x * 0.07 + y * 0.5) * 0.07, x, y, 1));
  for (const [x, y, w] of [[6, 8, 26], [40, 5, 36], [22, 17, 30], [58, 20, 24]]) { p.each(x, y, w, 5, (a, b) => { const n = (a - x - w / 2) / (w / 2); return Math.abs(b - y - 3) < 2.6 * Math.sqrt(Math.max(0, 1 - n * n)) ? tone(PINK.slice(2), 0.9 - (b - y) * 0.15, a, b, 0.5) : null; }); }
  p.ell(66, 34, 8, 8, '#fff2c4');
  p.each(0, 38, PW, 20, (x, y) => (Math.sin(x * 0.4 + y * 2.3) > 0.72 ? (Math.abs(x - 66) < 12 ? '#fff2c4' : '#d2ebd6') : tone(['#66aca2', '#3f8486', '#2b7079'], (y - 38) / 20, x, y, 0.8)));
  p.each(0, 54, PW, 38, (x, y) => { const e = 58 + Math.sin(x * 0.12) * 2; return y < e ? null : y < e + 2 ? '#ffffff' : tone(['#c98f60', '#e4b47f', '#f0c795', '#f9dcb0'], 0.8 - (y - e) / 60 + (Math.sin(x * 0.5 + y * 1.9) > 0.8 ? -0.2 : 0), x, y, 0.8); });
  // seen from behind, arms wide open
  const q = new Pix(PW, PH), T = TOP.black, S = SKIN.her;
  for (const s of [-1, 1]) {
    for (let i = 0; i <= 26; i++) { const k = i / 26, x = 44 + s * (8 + k * 25), y = 41 - k * 10; q.ell(x, y, 3.4 - k * 0.8, 3.6 - k * 0.8, k > 0.84 ? S[2] : T[k > 0.76 ? 1 : 2]); }
    q.rect(44 + (s < 0 ? -6 : 1), 72, 5, 13, S[2]); q.rect(44 + (s < 0 ? -2 : 5), 72, 1, 13, S[1]); q.rect(44 + (s < 0 ? -7 : 1), 84, 6, 3, S[3]);
  }
  q.each(33, 37, 23, 37, (x, y) => (Math.abs(x - 44) <= 9 + (y - 37) * 0.05 ? tone(T, 0.62 - (x - 44) * 0.022 - (y > 70 ? 0.2 : 0), x, y, 0.5) : null));
  for (const [y, w] of [[47, 9], [50, 12], [54, 7]]) q.rect(44 - w / 2, y, w, 1, '#d6cbd2');
  q.each(33, 14, 23, 40, (x, y) => { const dy = y - 26, w = dy < 0 ? 10.5 * Math.sqrt(Math.max(0, 1 - (dy / 11) ** 2)) : dy < 13 ? 9.6 : 9.6 - (dy - 13) * 1.3; return Math.abs(x - 44) <= w ? tone(HER, 0.45 + (Math.sin(x * 1.4) > 0.5 ? 0.16 : 0) - (x - 44) * 0.012, x, y, 0.3) : null; });
  q.each(33, 14, 23, 11, (x, y) => (((x - 44) / 11) ** 2 + ((y - 25) / 11) ** 2 < 1 ? tone(TOP.grey, 0.7 - (x - 44) * 0.03, x, y, 0.4) : null)); q.rect(40, 23, 9, 2, HER[2]);
  q.outline();
  p.each(30, 86, 34, 4, (x, y) => (((x - 47) / 16) ** 2 + ((y - 87) / 2) ** 2 < 1 ? '#c98f60' : null));
  p.draw(q, 0, 0);
}

function cafe(p) {
  p.each(0, 0, PW, PH, (x, y) => { const w = Math.sin(x * 0.05 + 1) * 7 + Math.sin(y * 0.02) * 4; return tone(['#8f2f2a', '#b8402f', '#d6553a', '#e8704a'], 0.62 + Math.sin((y + w) * 0.33) * 0.24, x, y, 0.5); });
  p.rect(52, 5, 30, 17, R.ink[1]); p.rect(54, 7, 26, 13, '#cfe6ee'); for (let i = 0; i < 3; i++) { p.rect(56 + i * 8, 9, 6, 6, [R.wood[4], R.green[4], R.rose[3]][i]); p.rect(56 + i * 8, 17, 5, 1, R.steel[1]); }
  // barista
  p.ball(30, 21, 6, 6.5, SKIN.me, 0.3); p.each(23, 13, 15, 7, (x, y) => (((x - 30) / 7) ** 2 + ((y - 20) / 7) ** 2 < 1 ? '#f7f2ea' : null)); p.rect(29, 19, 9, 1, '#cfc4c8');
  p.rect(26, 23, 9, 4, '#dbe5ea'); p.rect(27, 21, 2, 1, R.ink[0]); p.rect(32, 21, 2, 1, R.ink[0]);
  p.rect(22, 28, 17, 14, R.ink[1]); p.rect(25, 29, 11, 13, R.green[2]); p.rect(25, 29, 11, 1, R.green[3]);
  // counter
  p.rect(0, 40, PW, 4, R.wood[5]); p.rect(0, 40, PW, 1, R.wood[6]); p.rect(0, 44, PW, 22, R.cream[2]); p.each(0, 44, PW, 22, (x, y) => (x % 11 === 0 ? R.cream[1] : null));
  for (const [x, c] of [[5, R.wood[3]], [14, R.rose[2]], [68, R.gold[2]]]) { p.rect(x, 31, 7, 9, '#fffaf0'); p.rect(x + 1, 33, 5, 5, c); }
  p.rect(56, 30, 9, 10, R.steel[1]); p.rect(57, 31, 7, 5, '#bfe0e6');
  p.rect(0, 66, PW, 26, '#b9604a'); p.each(0, 66, PW, 26, (x, y) => ((x + (y - 66) * 0.6) % 22 < 1 || y === 78 ? '#9d4c3d' : null));
  p.each(30, 84, 30, 6, (x, y) => (((x - 45) / 13) ** 2 + ((y - 87) / 2.4) ** 2 < 1 ? '#8f4236' : null));
  person(p, 'partner', 'up', 45, 87, 0, 'mirrorHer');
  for (const x of [6, 80]) { p.rect(x, 62, 2, 26, R.ink[1]); p.rect(x - 2, 88, 6, 2, R.ink[2]); } p.curve(7, 66, 44, 80, 81, 66, R.ink[0], 2);
}

function plush(p) {
  p.rect(0, 0, PW, PH, '#f7cfd2');
  const r = rng(9), cols = [R.gold.slice(1), R.green.slice(2), R.peri, PINK, LILAC, R.teal.slice(1)];
  for (let row = 0; row < 3; row++) { p.rect(0, 27 + row * 30, PW, 3, R.wood[4]); p.rect(0, 30 + row * 30, PW, 1, R.wood[2]); for (let i = 0; i < 6; i++) { const x = 7 + i * 15 + r() * 3, y = 19 + row * 30, c = cols[(i * 2 + row * 3) % 6]; p.ball(x - 4, y - 7, 2.4, 2.4, c); p.ball(x + 4, y - 7, 2.4, 2.4, c); p.ball(x, y, 6.5, 7, c, 0.4); p.px(x - 2, y - 1, R.ink[0]); p.px(x + 2, y - 1, R.ink[0]); p.px(x, y + 1, R.rose[1]); } }
  bust(p, 36, 40, { eyes: 'closed', mouth: 'smile', top: 'black' });
  const q = new Pix(PW, PH);
  q.each(40, 40, 46, 46, (x, y) => { const u = (x - 62) / 19, v = -(y - 62) / 19, a = u * u + v * v - 0.8; return a * a * a - u * u * v * v * v * 1.4 <= 0 ? tone(PINK, 0.72 - u * 0.2 + v * 0.18, x, y, 0.5) : null; });
  q.outline(); q.rect(55, 58, 2, 4, R.ink[0]); q.rect(67, 58, 2, 4, R.ink[0]); q.px(55, 58, '#ffffff'); q.px(67, 58, '#ffffff'); q.rect(60, 63, 4, 1, R.rose[0]); q.rect(51, 63, 3, 2, '#f7788e'); q.rect(70, 63, 3, 2, '#f7788e');
  p.draw(q, 0, 0);
  arm(p, [22, 74, 40, 90, 58, 76], TOP.black, SKIN.her, 0.55);
}

function sheetMask(p) {
  p.each(0, 0, PW, PH, (x, y) => tone(['#7a4b36', '#a8714a', '#cf9a68', '#e8bd8a'], (x % 8 < 1 ? 0.2 : x % 8 < 3 ? 0.84 : 0.64) - y / 400, x, y, 0.3));
  p.each(0, 0, PW, 40, (x, y) => (((x - 74) / 30) ** 2 + ((y - 8) / 30) ** 2 < 1 && (x + y) & 1 ? '#ffe3b0' : null));
  p.rect(66, 0, 17, 9, '#fff2c4'); p.rect(65, 9, 19, 2, R.wood[2]);
  bust(p, 42, 40, { eyes: 'open', mouth: 'smile', mask: true, top: 'grey' });
  // a hand doing "I love you"
  const q = new Pix(PW, PH), S = SKIN.her;
  q.ball(72, 70, 7, 7, S, 0.3); q.rect(66, 52, 3, 14, S[3]); q.rect(76, 55, 3, 12, S[2]); q.line(66, 70, 60, 64, S[3], 3); q.rect(70, 63, 5, 4, S[2]); q.rect(72, 63, 1, 4, S[1]); q.rect(68, 76, 8, 16, S[2]); q.outline();
  p.draw(q, 0, 0);
  for (const [x, y] of [[14, 18], [22, 9], [10, 32]]) { p.rect(x - 1, y, 3, 1, '#ffffff'); p.rect(x, y - 1, 1, 3, '#ffffff'); }
}

function tags(p) {
  p.each(0, 0, PW, PH, (x, y) => tone(['#201a22', '#30262d', '#46353a', '#6b4d48'], 0.95 - Math.hypot(x - 56, y - 20) / 90, x, y, 0.8));
  p.each(36, 0, 46, 58, (x, y) => { const d = ((x - 59) / 21) ** 4 + ((y - 24) / 30) ** 4; return d < 1 ? tone(['#e8c9b0', '#f8e4cc', '#fff4e2', '#ffffff'], 0.95 - d * 0.5 - y / 180, x, y, 0.5) : null; });
  leaves(p, 12, -4, 4, 24, 46, 16);
  // a leather strap with a name set in little stones, read from the ring down
  const tag = (cx, cy, C, word, heart) => {
    const q = new Pix(PW, PH);
    q.each(cx - 11, 0, 23, PH, (x, y) => {
      const u = x - cx, v = y - cy, ring = Math.hypot(u, v + 34);
      if (ring < 5.6 && ring > 3.4) return R.steel[4];
      const w = v < -23 ? 5 : 9;
      if (Math.abs(u) > w || v < -30 || v > 36 || (Math.abs(u) > 7 && v > 34)) return null;
      if (Math.hypot(u, v + 26) < 1.7) return R.steel[4];
      if ((Math.abs(u) === 7 && v > -21 && v < 34 && (v & 3) > 1)) return C[4];
      return tone(C, 0.6 - u * 0.02 + Math.sin(v * 0.4 + u) * 0.05, x, y, 0.3);
    });
    q.outline();
    const pitch = word.length > 5 ? 9 : 10, top = cy + 7 - Math.floor((word.length * pitch - 2) / 2);
    word.forEach((g, i) => g.forEach((row, j) => [...row].forEach((ch, k) => {
      if (ch !== '#') return;
      const x = cx - 3 + k * 2, y = top + i * pitch + j * 2;
      q.rect(x, y, 2, 2, i === heart ? R.red[3] : '#eaf4f6'); q.px(x + 1, y + 1, i === heart ? R.red[2] : '#b4c6d2');
    })));
    p.draw(q, 0, 0);
  };
  const G = ['###', '#..', '#.#', '###'], L = ['#..', '#..', '#..', '###'];
  tag(27, 47, [R.wood[0], R.wood[1], R.wood[2], R.wood[3], R.wood[5]], [['###', '.#.', '.#.', '###'], ['#.#', '###', '###', '.#.'], G, ['###', '#.#', '#.#', '###'], ['###', '.#.', '.#.', '.#.']], 1);
  tag(59, 51, ['#4a2f5c', '#6a4a78', '#855f95', '#9f79ae', '#d9b6df'], [L, ['#.#', '#.#', '#.#', '###'], G, ['##.', '#.#', '##.', '#..'], L, ['.#.', '#.#', '###', '#.#']], -1);
}

function grill(p) {
  p.rect(0, 0, PW, PH, '#a83a3a'); p.each(0, 0, PW, 60, (x, y) => (x % 14 < 1 ? '#8a2c33' : null));
  p.rect(6, 4, 76, 18, '#dfe9ea'); p.each(8, 6, 72, 14, (x, y) => tone(['#a9c6cf', '#c6dde0', '#e6f1ee'], 0.4 + Math.sin(x * 0.2) * 0.4, x, y, 0.8)); p.rect(43, 4, 2, 18, '#8a2c33');
  bust(p, 44, 36, { eyes: 'open', mouth: 'smile', top: 'cream' });
  p.rect(0, 70, PW, 22, R.cream[3]); p.rect(0, 70, PW, 1, R.cream[4]);
  p.ell(46, 78, 30, 11, R.ink[0]); p.ell(46, 77, 28, 9.5, (x, y, a, b) => tone([R.steel[0], R.steel[1], R.steel[2]], 0.6 - a * 0.3 - b * 0.2, x, y, 0.5)); p.ell(46, 75, 18, 6, (x, y) => ((x + y) % 4 === 0 ? R.ink[1] : R.steel[0]));
  for (const [x, y] of [[36, 73], [46, 71], [56, 74], [43, 77], [52, 78]]) { p.ell(x, y, 5, 2.4, R.red[3]); p.rect(x - 3, y - 1, 5, 1, R.rose[5]); p.rect(x - 1, y + 1, 4, 1, R.red[2]); }
  p.ell(9, 82, 9, 6, R.steel[5]); p.ell(9, 81, 7, 4, R.gold[4]); p.rect(5, 79, 2, 4, R.gold[2]); p.rect(9, 78, 2, 5, R.gold[3]); p.rect(12, 80, 2, 3, R.gold[2]);
  p.ell(81, 84, 7, 4.5, R.ink[1]); p.ell(81, 83, 5, 3, R.wood[2]);
  arm(p, [66, 62, 78, 66, 68, 60], TOP.cream, SKIN.her, 0.7); p.line(67, 60, 56, 73, R.wood[1]); p.line(70, 61, 59, 74, R.wood[1]);
  for (const x of [34, 48, 59]) for (let i = 0; i < 12; i++) if (i % 4 < 3) p.px(x + Math.round(Math.sin(i * 0.7) * 2), 66 - i, '#f4dcd2');
}

function aisle(p) {
  p.rect(0, 0, PW, PH, '#2b2733'); p.rect(18, 0, 52, 14, '#4a4356'); for (let i = 0; i < 4; i++) p.ell(26 + i * 12, 5 + (i & 1) * 4, 4, 2, '#fff7dc');
  const r = rng(3), cols = [R.red[3], R.gold[3], R.green[3], R.blue[4], R.rose[3], R.teal[3], LILAC[2], '#ffffff'];
  for (const s of [0, 1]) p.each(0, 0, PW, PH, (x, y) => { // shelves in perspective
    const d = s ? (x - 58) / 30 : (30 - x) / 30;
    if (d < 0) return null;
    const mid = 34, t = mid - 14 - d * 26, b = mid + 16 + d * 46;
    if (y < t || y > b) return null;
    const v = ((y - t) / (b - t)) * 5, u = Math.floor(Math.log(1 + d * 3) * 9);
    if (v % 1 > 0.84) return R.steel[4];
    if (v % 1 < 0.16) return '#4a4356';
    return cols[(u * 5 + Math.floor(v) * 3 + (u >> 2)) % 8];
  });
  p.each(0, 50, PW, 42, (x, y) => { const w = 14 + (y - 50) * 0.78; return Math.abs(x - 44) < w ? tone(['#3a3545', '#565064', '#8a8496', '#c9c4ce'], 0.35 + (Math.floor((x - 44) / (4 + (y - 50) * 0.3)) + Math.floor(Math.sqrt(y - 50) * 2) & 1) * 0.2, x, y, 0.4) : null; });
  p.each(28, 80, 34, 8, (x, y) => (((x - 45) / 14) ** 2 + ((y - 84) / 2.6) ** 2 < 1 ? '#2b2733' : null));
  person(p, 'partner', 'down', 44, 84, 0, 'seaHer');
  p.rect(66, 74, 14, 10, R.steel[2]); p.each(66, 74, 14, 10, (x, y) => (x % 3 === 0 || y % 3 === 0 ? R.steel[4] : null)); p.rect(65, 73, 16, 1, R.red[3]);
}

function selfie(p) {
  p.each(0, 0, PW, PH, (x, y) => tone(['#8f8a92', '#a9a3a6', '#c4bcb8', '#d9d0c8'], 0.7 - x / 260 - y / 300, x, y, 0.8));
  for (let i = 0; i < 7; i++) { p.rect(0, 40 + i * 9, 40 - i * 4, 9, i & 1 ? '#7c7580' : '#8a838c'); p.rect(0, 40 + i * 9, 40 - i * 4, 1, '#b4acb0'); }
  p.line(0, 22, 46, 60, '#5b5e74', 2); for (let i = 0; i < 5; i++) p.line(4 + i * 9, 26 + i * 7, 4 + i * 9, 48 + i * 6, '#5b5e74');
  bust(p, 26, 48, { eyes: 'happy', mouth: 'smile', top: 'cream' });
  bust(p, 60, 38, { who: 'me', eyes: 'open', mouth: 'smile' });
  for (const [x, y, c] of [[42, 14, R.red[3]], [49, 8, R.rose[3]]]) p.map(['##.##', '#####', '.###.', '..#..'], { '#': c }, x - 2, y);
}

function road(p) {
  wash(p, ['#8cabd3', '#a9c4e0', '#c4dbec', '#eaf1ea'], 0, 44);
  for (const [x, y] of [[14, 12], [60, 8], [70, 18]]) { p.ell(x, y, 9, 3, '#ffffff'); p.ell(x + 4, y - 3, 5, 3, '#ffffff'); }
  leaves(p, 6, 0, 24, 88, 10, 30);
  p.each(0, 30, PW, 30, (x, y) => (y < 33 ? '#e6dfdb' : ((x + (Math.floor((y - 33) / 5) & 1) * 5) % 10 < 1 || (y - 33) % 5 === 0) ? '#8a5a48' : tone(['#a06a50', '#b87e5e', '#cc9470'], 0.6 + Math.sin(x * 0.7 + y) * 0.2, x, y, 0.5)));
  p.each(0, 60, PW, 32, (x, y) => tone(['#9b929a', '#b0a6aa', '#c6bbb8', '#d8cdc4'], 0.6 + Math.sin(x * 1.7 + y * 2.9) * 0.08 - (y < 62 ? 0.35 : 0), x, y, 0.7));
  p.each(0, 60, PW, 32, (x, y) => (Math.abs(x - 16 - (y - 60) * 0.2) < 1.4 && (y >> 2) % 4 < 2 ? '#fffaf0' : null));
  p.each(44, 80, 34, 6, (x, y) => (((x - 60) / 14) ** 2 + ((y - 83) / 2.2) ** 2 < 1 ? '#8a818c' : null));
  person(p, 'partner', 'up', 50, 83, 1, 'mirrorHer');
  p.rect(60, 66, 4, 7, R.rose[4]); p.rect(60, 66, 4, 1, '#ffffff'); p.px(62, 65, R.ink[1]); p.rect(60, 72, 4, 1, R.rose[2]);
}

function pool(p) {
  p.each(0, 0, PW, PH, (x, y) => { const v = Math.sin(x * 0.34 + Math.sin(y * 0.22) * 2.2) + Math.sin(y * 0.42 + Math.sin(x * 0.17) * 2.4); return v > 1.25 ? '#e4f8f0' : v > 0.95 ? '#a9e0dc' : tone(['#3c8fa6', '#4fa9b8', '#6cc2c8'], 0.6 + v * 0.2, x, y, 0.6); });
  p.each(0, 66, PW, 26, (x, y) => ((x % 9 === 0 || (y - 66) % 9 === 0) ? '#6b6374' : ((x / 9 | 0) * 7 + ((y - 66) / 9 | 0) * 5) % 3 ? '#a9a3ae' : '#d9d2d6'));
  p.rect(0, 64, PW, 2, '#f3efe8');
  const q = new Pix(PW, PH), S = SKIN.her;
  q.curve(46, 34, 48, 52, 44, 66, R.green[3], 2);
  for (let i = 0; i <= 30; i++) { const k = i / 30; q.ell(lerp(14, 38, k), lerp(96, 68, k), 8 - k * 1.4, 8 - k * 1.4, S[k < 0.1 ? 1 : 2]); }
  q.ball(41, 65, 9, 8, S, 0.4); q.line(40, 60, 47, 55, S[3], 4); q.line(45, 65, 51, 61, S[2], 4); q.line(45, 70, 51, 68, S[2], 3); q.rect(47, 54, 2, 2, '#fbd6dc'); q.rect(51, 60, 2, 2, '#fbd6dc');
  q.outline(); p.draw(q, 0, 0);
  p.draw(flower(22, 9, TOP.white), 23, 6);
}

// Order is the order in the album; two go on each spread.
const LIST = [
  ['selfie', 'เราสองคน', selfie], ['tags', 'พวงกุญแจคู่', tags],
  ['car', 'หัวเราะในรถ', car], ['cat', 'กับแมวขาว', catLap],
  ['beach', 'กางแขนรับลมทะเล', beach], ['pool', 'ดอกไม้ริมสระ', pool],
  ['grill', 'มื้อปิ้งย่าง', grill], ['cafe', 'หน้าเคาน์เตอร์กาแฟ', cafe],
  ['plush', 'กอดตุ๊กตาหัวใจ', plush], ['aisle', 'เดินเลือกของ', aisle],
  ['mask', 'คืนมาสก์หน้า', sheetMask], ['road', 'เดินเล่น', road],
];
export const COUNT = LIST.length;
export const indexOf = id => LIST.findIndex(l => l[0] === id);
export const captionOf = i => LIST[i][1];

const full = [], small = new Map();
export const picture = i => (full[i] ||= sprite(PW, PH, LIST[i][2]));

// Smaller copy for cards on the wall: each new pixel is the average of the ones it covers.
export function thumb(i, w, h) {
  const key = `${i}/${w}`;
  if (!small.has(key)) {
    const c = canvas(w, h), g = c.getContext('2d');
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(picture(i), 0, 0, w, h);
    small.set(key, c);
  }
  return small.get(key);
}
