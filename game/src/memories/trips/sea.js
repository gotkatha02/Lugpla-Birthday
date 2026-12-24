// 16 November: the two of them at the rope railing, looking out to sea.
import { RAMP } from '../../art/palette.js';
import { makeCanvas, bayer, rng } from '../../art/draw.js';
import { R, P, line, ellipse } from '../christmas/px.js';
import { fill, blob, limb, figure, sparks, wink, hitTest, brackets } from './paint.js';

export const HOR = 100; // horizon
const ROCK = ['#241f2b', '#3a323c', '#554a4e', '#746560', '#978476', '#b9a48c'];
const POST = ['#17121c', '#241c27', '#372a34', '#4d3b41', '#675156'];
const ROPE = ['#8e7768', '#b9a28c', '#dcc9ae', '#f5e8d0'];
const WHITE = ['#8d8b9e', '#aeb0be', '#cbd0d6', '#e3e7e6', '#f7f7f0'];
const YELLOW = ['#a99a63', '#cdbd7e', '#e6d99e', '#f4ecbd', '#fdf9da'];
const CAP = ['#15121b', '#211d28', '#302b36', '#454049', '#5c5660'];
const HAIR = ['#120d14', '#1d151c', '#2c2027', '#432f34', '#604543'];
const SKIN_ME = RAMP.skinMe, SKIN_HER = RAMP.skinHer;

const SKY = {
  day: { sky: ['#5b8fc4', '#6da0d0', '#86b4dc', '#a5cae6', '#c6dcea', '#e6dfe4', '#f3dcd6'], sea: ['#a9c3d0', '#8db1c2', '#739eb2', '#5b8a9f', '#48778c', '#3a687c', '#38726f'], cloud: ['#8a9ab6', '#a6b3c8', '#c5cedb', '#e3e5e6'], lit: ['#f0cfae', '#fae3bd', '#fff4d6'], land: ['#16302b', '#21463a', '#30604a', '#4a7b55', '#6e9a62'], isle: '#7f9ab8' },
  dusk: { sky: ['#3f3f7d', '#5f4f92', '#8d61a0', '#c0739c', '#e88d8b', '#f8b183', '#ffd48f'], sea: ['#f0ab8c', '#cf8696', '#a26e97', '#785a8d', '#564b7c', '#40406c', '#363d62'], cloud: ['#5d4c86', '#83588f', '#b3688f', '#dd8486'], lit: ['#f59a78', '#ffbf81', '#ffe3a2'], land: ['#1c1730', '#2a2142', '#3d2e55', '#573c64', '#7a5072'], isle: '#8d6296' },
};

function paintView(g, p, W = 480) {
  const n = p.sky.length;
  for (let y = 0; y < HOR; y++) for (let x = 0; x < W; x++) {
    const v = (y / HOR) ** 1.15 * n;
    P(g, x, y, p.sky[Math.max(0, Math.min(n - 1, Math.floor(v + (bayer(x, y) - 0.5) * 0.8)))]);
  }
  // Clouds: long grey sheets above, small sunlit ones low on the right.
  const cloud = (cx, cy, w, h, ramp, seed) => {
    const r = rng(seed), puffs = Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1; return [cx + u * w, cy + (r() - 0.5) * h * 0.5, w * (0.2 + r() * 0.14), h * (1 - u * u * 0.75) * (0.55 + r() * 0.4)]; });
    for (let y = Math.floor(cy - h * 1.5); y < cy + h * 1.5; y++) for (let x = Math.floor(cx - w * 1.4); x < cx + w * 1.4; x++) {
      let d = 0, top = 0;
      for (const [a, b, rx, ry] of puffs) { const k = 1 - ((x - a) / rx) ** 2 - ((y - b) / ry) ** 2; if (k > d) { d = k; top = (b - y) / ry; } }
      if (d > 0.04 + bayer(x, y) * 0.34 && y < HOR && y >= 0) P(g, x, y, ramp[Math.max(0, Math.min(ramp.length - 1, Math.floor((0.5 + top * 0.45 + d * 0.1) * ramp.length + (bayer(x, y) - 0.5) * 0.7)))]);
    }
  };
  cloud(330, 13, 150, 13, p.cloud, 4); cloud(440, 27, 90, 9, p.cloud, 9); cloud(90, 34, 74, 5, p.cloud, 2); cloud(215, 55, 90, 4, p.cloud, 7);
  cloud(398, 57, 46, 7, p.lit, 5); cloud(430, 68, 44, 4, p.lit, 12); cloud(300, 80, 11, 8, p.lit, 3); cloud(60, 78, 62, 3, p.lit, 8); cloud(190, 86, 90, 2.4, p.lit, 6);
  if (W > 480) { cloud(560, 40, 80, 6, p.cloud, 15); cloud(590, 74, 60, 5, p.lit, 18); }
  // Islands far off on the left.
  for (let x = 0; x < 62; x++) { const h = Math.max(0, 6 * Math.sin((x + 8) / 14) * (x < 36 ? 1 : 0), x > 38 ? 3 * Math.sin((x - 38) / 7.6) : 0); R(g, x, HOR - Math.round(h), 1, Math.round(h), p.isle); }
  // Sea, finer near the horizon.
  const m = p.sea.length;
  for (let y = HOR; y < 270; y++) for (let x = 0; x < W; x++) {
    const v = ((y - HOR) / 150) ** 0.75 * m, swell = Math.sin(y * 0.9 / (1 + (y - HOR) * 0.02) + Math.sin(x * 0.021 + y * 0.3) * 1.6) * 0.32;
    P(g, x, y, p.sea[Math.max(0, Math.min(m - 1, Math.floor(v + swell + (bayer(x, y) - 0.5) * 0.7)))]);
  }
  R(g, 0, HOR, W, 1, p.sea[1]);
  // Wooded headland at the right end with a small pier at its foot.
  const r = rng(21); g.save(); g.translate(W - 480, 0);
  const ridge = (x) => HOR + 4 - 46 * Math.min(1, Math.max(0, (x - 398) / 82)) ** 0.7 - Math.sin(x * 0.4) * 2 - Math.sin(x * 0.13) * 3;
  fill(g, [[372, HOR + 5], [398, HOR + 1], [480, HOR - 6], [480, HOR + 15], [430, HOR + 13], [396, HOR + 9]], [p.land[0], ...ROCK.slice(1, 5)], (x, y) => 0.75 - (y - HOR) / 26 + Math.sin(x * 0.7 + y) * 0.12);
  for (let x = 400; x < 480; x++) for (let y = Math.round(ridge(x)); y < HOR + 3; y++) P(g, x, y, p.land[1]);
  for (let i = 0; i < 230; i++) {
    const x = 402 + r() * 80, top = ridge(x), y = top + r() ** 1.3 * (HOR - top), s = 2 + r() * 3.4;
    ellipse(g, x, y + 1, s, s * 0.7, p.land[0]); ellipse(g, x, y, s, s * 0.6, p.land[1 + Math.floor(r() * 2)]);
    ellipse(g, x - 1, y - 1, s * 0.55, s * 0.34, p.land[2 + Math.floor(r() * 3)]);
  }
  R(g, 372, HOR - 1, 30, 1, p.lit[1]); for (let x = 374; x < 402; x += 4) R(g, x, HOR, 1, 4, p.land[0]);
  for (let x = 380; x < 398; x += 3) R(g, x, HOR - 3, 1, 2, p.land[1]);
  g.restore();
}

export function rock(g, pts, seed, sun = 0) {
  const r = rng(seed), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  // Broken faces, long along the tilt of the stone, with cracks where two faces meet.
  const faces = Array.from({ length: Math.round(8 + (w * h) / 330) }, () => ({ x: x0 + r() * w, y: y0 + r() * h, v: (r() - 0.5) * 0.42 }));
  const far = (f, x, y) => { const dx = x - f.x, dy = y - f.y, a = dx * 0.94 - dy * 0.34, b = dx * 0.34 + dy * 0.94; return Math.hypot(a * 0.34, b); };
  fill(g, pts, ROCK, (x, y, u) => {
    let a = 1e9, b = 1e9, f = faces[0];
    for (const c of faces) { const d = far(c, x, y); if (d < a) { b = a; a = d; f = c; } else if (d < b) b = d; }
    const edge = b - a < 0.9 ? -0.3 : y < f.y - 1 && b - a < 2.2 ? 0.16 : 0;
    return 0.84 - ((y - y0) / h) * 0.42 - u * 0.2 + f.v + edge + (Math.sin(x * 0.5 + y * 1.5) > 0.86 ? -0.1 : 0) + sun;
  }, 0.6);
}

export function ropeWrap(g, x, y, w, turns) {
  for (let i = 0; i < turns; i++) {
    R(g, x - 1, y + i * 3, w + 2, 3, ROPE[1]); R(g, x - 1, y + i * 3, w + 2, 1, ROPE[3]); R(g, x - 1, y + i * 3 + 2, w + 2, 1, ROPE[0]);
    for (let j = 0; j < w + 2; j += 3) P(g, x - 1 + j, y + i * 3 + 1, ROPE[2]);
  }
}
export function rope(g, x0, y0, x1, y1, sag) {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5);
  for (let i = 0; i <= n; i++) {
    const k = i / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * sag;
    R(g, x, y + 2, 2, 1, ROPE[0]); R(g, x, y, 2, 2, i % 5 < 2 ? ROPE[1] : ROPE[3]);
  }
}
export function post(g, x, y, w, h) {
  fill(g, [[x, y + 2], [x + 2, y], [x + w - 2, y], [x + w, y + 2], [x + w, y + h], [x, y + h]], POST, (a, b, u) => 0.85 - u * 0.75 + (((a * 7 + (b >> 3) * 5) % 11) < 2 ? -0.15 : 0), 0.4);
  R(g, x + 1, y, w - 3, 1, POST[4]);
}
export function beam(g, x0, y0, x1, y1, th) {
  for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
    const y = Math.round(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0));
    R(g, x, y - 1, 1, th + 2, POST[0]); R(g, x, y, 1, th, POST[2]); R(g, x, y, 1, 1, (x * 5) % 17 < 12 ? POST[4] : POST[3]); if ((x * 3) % 13 < 7) P(g, x, y + 3, POST[1]);
  }
}

function paintShore(g) {
  rock(g, [[0, 118], [12, 121], [27, 131], [31, 143], [24, 153], [9, 160], [0, 161]], 5);
  rock(g, [[62, 141], [72, 131], [88, 126], [102, 124], [106, 133], [104, 146], [92, 153], [72, 154], [62, 151]], 8);
  rock(g, [[352, 137], [362, 131], [374, 128], [384, 126], [392, 131], [404, 129], [412, 137], [411, 147], [386, 149], [366, 146]], 3);
  rock(g, [[417, 143], [432, 140], [446, 144], [458, 143], [462, 149], [430, 150]], 6, -0.1);
  // The big slab below the deck.
  rock(g, [[0, 236], [26, 216], [60, 200], [96, 190], [128, 184], [152, 196], [168, 222], [180, 270], [0, 270]], 2);
  rock(g, [[296, 270], [300, 232], [322, 212], [344, 206], [362, 222], [384, 240], [398, 270]], 7, -0.12);
  // Railing.
  beam(g, 150, 186, 480, 182, 7);
  beam(g, 352, 192, 480, 252, 6); beam(g, 480, 196, 352, 254, 6);
  post(g, 342, 172, 11, 98); post(g, 140, 174, 12, 96);
  // Deck.
  for (let y = 250; y < 270; y++) for (let x = 104; x < 480; x++) {
    const plank = Math.floor((x - 290) / (1 + (y - 250) * 0.035) / 13 + 100), e = ((x - 290) / (1 + (y - 250) * 0.035) / 13 + 100) % 1;
    P(g, x, y, e < 0.1 ? '#1d1720' : y === 250 ? '#a48b85' : ['#5c4a4e', '#66535a', '#705c5e', '#7d6867'][(plank * 7 + ((y * 31 + plank * 17) % 7 === 0 && (x + y * 11) % 40 < 14 ? 1 : 0)) % 4]);
  }
  R(g, 104, 249, 376, 1, '#1d1720');
  post(g, 100, 206, 13, 64); post(g, 438, 212, 14, 58);
  rope(g, 452, 222, 480, 246, 5); rope(g, 143, 194, 104, 216, 8); rope(g, 101, 226, 72, 270, 3);
  ropeWrap(g, 140, 190, 12, 6); ropeWrap(g, 140, 226, 12, 3); ropeWrap(g, 100, 214, 13, 4); ropeWrap(g, 438, 218, 14, 3);
  for (const [x, l] of [[148, 15], [151, 19], [154, 13]]) for (let i = 0; i < l; i++) R(g, x + Math.round(Math.sin(i * 0.5 + x)), 206 + i, 2, 1, i % 4 < 2 ? ROPE[2] : ROPE[1]); // tassel
}

/* ---- the two of them; feet at (60, 136) ---- */
const LINE = '#241a2c';
const folds = (seed, k = 0.13) => (x, y) => Math.sin(x * 0.9 + Math.sin(y * 0.12 + seed) * 2) * k;
function paintMe(g, hold, down) {
  const w = folds(1, 0.09);
  // sandals, trousers
  for (const x of [48, 72]) { R(g, x - 7, 133, 14, 4, '#6b4a3c'); R(g, x - 7, 133, 14, 1, '#a9785a'); }
  fill(g, [[43, 82], [77, 82], [79, 108], [80, 134], [64, 134], [61, 94], [59, 94], [56, 134], [40, 134], [41, 108]], WHITE, (x, y) => 0.74 - Math.abs(x - 50) * 0.004 - (x > 60 ? 0.12 : 0) - (Math.abs(x - 60) < 4 ? 0.3 : 0) + w(x, y) + (y < 88 ? -0.25 : 0));
  // arms
  if (hold) limb(g, [[80, 60, 4.6], [84, 74, 3.9], [90, 88, 3.4]], SKIN_ME); else limb(g, [[80, 60, 4.6], [82, 76, 3.9], [79, 90, 3.4], [78, 94, 3.8]], SKIN_ME);
  limb(g, [[40, 58, 4.6], [35, 70, 4], [32, 80, 3.4], [29, 83, 3.8]], SKIN_ME, 0.06);
  // neck and shirt
  limb(g, [[60, 24, 6], [60, 35, 6.4]], SKIN_ME, -0.18);
  const knit = (x, y, u) => 0.92 - u * 0.36 - (x % 3 === 0 ? 0.12 : 0) + Math.sin(y * 0.19 + x * 0.11) * 0.05 - (y > 80 ? 0.12 : 0);
  fill(g, [[78, 38], [84, 45], [89, 62], [77, 67], [73, 50]], WHITE, (x, y, u) => knit(x, y, u) - 0.16);
  fill(g, [[42, 38], [36, 45], [31, 61], [43, 66], [47, 50]], WHITE, (x, y, u) => knit(x, y, u * 0.6));
  fill(g, [[52, 33], [68, 33], [79, 38], [78, 60], [80, 87], [60, 90], [40, 87], [42, 60], [41, 38]], WHITE, knit);
  for (let i = 0; i < 20; i++) { P(g, 43, 48 + i, WHITE[1]); P(g, 77, 48 + i, WHITE[0]); }
  fill(g, [[51, 31], [69, 31], [71, 37], [60, 39], [49, 37]], WHITE, (x, y) => (y > 36 ? 0.35 : 0.95)); // collar
  // head, turned a little to the right
  const d = down ? 2 : 0;
  blob(g, [[50, 14 + d], [54, 6 + d], [62, 4 + d], [70, 8 + d], [72, 17 + d], [70, 26 + d], [62, 30 + d], [53, 26 + d]], SKIN_ME, (x) => 0.75 - (x - 50) * 0.008);
  blob(g, [[47, 14 + d], [49, 5 + d], [57, 0 + d], [66, 1 + d], [73, 7 + d], [73, 13 + d], [68, 14 + d], [67, 20 + d], [63, 27 + d], [54, 27 + d], [49, 22 + d]], HAIR, (x, y) => 0.62 - (x - 50) * 0.014 - (y - d) * 0.012 + Math.sin(x * 1.1 + y * 0.5) * 0.16);
  limb(g, [[66, 18 + d, 1.8], [66, 21 + d, 1.8]], SKIN_ME); // ear
  R(g, 67, 16 + d, 6, 1, RAMP.wood[1]); R(g, 72, 16 + d, 2, 4, RAMP.wood[2]); // glasses
}
function paintHer(g, pose, wind) {
  const w = folds(4);
  for (const x of [50, 70]) { R(g, x - 6, 133, 12, 4, '#8a6d5c'); R(g, x - 6, 133, 12, 1, '#c9a788'); }
  fill(g, [[45, 88], [75, 88], [78, 112], [79, 134], [63, 134], [61, 100], [59, 100], [57, 134], [41, 134], [42, 112]], WHITE, (x, y) => 0.76 - (x > 60 ? 0.12 : 0) - (Math.abs(x - 60) < 4 ? 0.28 : 0) + w(x, y) * 0.7 + (y < 99 ? -0.25 : 0));
  // back and shoulders
  limb(g, [[60, 34, 5], [60, 44, 5.4]], SKIN_HER, -0.15);
  blob(g, [[54, 41], [66, 41], [76, 46], [77, 56], [74, 66], [46, 66], [43, 56], [44, 46]], SKIN_HER, (x, y) => 0.86 - (x - 44) * 0.012);
  limb(g, [[75, 50, 4.6], [79, 63, 3.9], [79, 72, 3.4], [77, 84, 3]], SKIN_HER, -0.06);
  if (pose === 'hold') limb(g, [[45, 50, 4.6], [40, 64, 3.9], [36, 76, 3.3], [32, 87, 3.2]], SKIN_HER, 0.08);
  // camisole
  fill(g, [[45, 62], [75, 62], [78, 78], [82, 95], [71, 98], [60, 96], [49, 98], [38, 95], [42, 78]], YELLOW, (x, y) => 0.82 - (x - 40) * 0.008 + w(x, y) * 1.4 - (y > 93 ? 0.16 : 0) - (y < 64 ? 0.2 : 0));
  for (let i = 0; i < 17; i++) { P(g, 47 + (i >> 3), 46 + i, YELLOW[4]); P(g, 72 - (i >> 3), 46 + i, YELLOW[3]); }
  // hair, moving with the wind
  const s = Math.sin(wind * Math.PI * 2), q = Math.cos(wind * Math.PI * 2);
  blob(g, [[47, 24], [60, 20], [73, 24], [75, 40], [74 + s, 56], [71 + s * 2, 70], [65 + s * 2.4, 80], [59 + s * 3, 90 + q], [55 + s * 2.6, 82], [50 + s * 2, 74], [46 + s, 58], [45, 40]], HAIR, (x, y) => 0.5 + Math.sin((x - s * (y - 30) * 0.035) * 0.95 + y * 0.03) * 0.3 - (x - 46) * 0.008);
  limb(g, [[49, 62, 1.8], [45 + s * 2, 74, 1.3], [44 + s * 3, 80 + q, 0.8]], HAIR); limb(g, [[72, 56, 1.6], [76 + s * 2, 68, 1.1], [75 + s * 3, 75, 0.8]], HAIR);
  // cap
  blob(g, [[46, 24], [47, 13], [54, 6], [63, 5], [71, 10], [75, 20], [74, 28], [60, 31], [47, 28]], CAP, (x, y) => 0.82 - (x - 46) * 0.017 - (y - 5) * 0.009);
  for (const [a, b] of [[53, 48], [67, 73]]) line(g, 60, 6, a, 16, CAP[1]), line(g, a, 16, b === 48 ? 51 : 70, 25, CAP[1]);
  fill(g, [[53, 26], [54, 21], [58, 18], [63, 18], [67, 21], [68, 26]], HAIR, () => 0.4); R(g, 58, 17, 6, 1, CAP[0]);
  R(g, 52, 26, 18, 3, CAP[2]); R(g, 52, 26, 18, 1, CAP[4]); R(g, 65, 27, 3, 1, '#a99a63'); R(g, 59, 4, 3, 2, CAP[4]);
  if (pose === 'cap') { // hand up at the brim, bracelets on the wrist
    limb(g, [[45, 50, 4.6], [36, 56, 4], [29, 58, 3.8]], SKIN_HER, 0.1); limb(g, [[29, 58, 3.7], [35, 46, 3.2], [41, 34, 2.7]], SKIN_HER, 0.1);
    limb(g, [[41, 33, 3.6], [44, 28, 3], [47, 26, 1.8]], SKIN_HER, 0.12);
    line(g, 36, 41, 41, 43, RAMP.gold[4]); line(g, 34, 44, 39, 46, RAMP.wood[4]);
  }
}

let A = null;
function bakeAll() {
  if (A) return;
  const view = (p) => { const [c, g] = makeCanvas(480, 270); paintView(g, p); return c; };
  const [shore, g] = makeCanvas(480, 270); paintShore(g);
  const her = (pose) => Array.from({ length: 8 }, (_, i) => figure(120, 140, (h) => paintHer(h, pose, i / 8), LINE));
  const me = (hold, down) => figure(120, 140, (h) => paintMe(h, hold, down), LINE);
  A = { day: view(SKY.day), dusk: view(SKY.dusk), shore, her: { cap: her('cap'), hold: her('hold') }, me: { cap: [me(false, false), me(false, true)], hold: [me(true, false), me(true, true)] } };
}
export const preload = bakeAll;

export const RIPPLES = (() => { const r = rng(17); return Array.from({ length: 210 }, () => { const k = r() ** 1.5; return { x: r() * 520, y: HOR + 3 + k * 142, w: 3 + k * 15 + r() * 5, p: r() * 6.3, v: 1 + k * 4 }; }); })();
const FOAM = [[14, 160, 26], [84, 154, 25], [386, 149, 28], [440, 150, 22]];
const SPOTS = { me: [152, 118, 50, 134], her: [206, 122, 54, 130], boat: [118, 86, 34, 18], sky: [150, 8, 320, 62], rock: [350, 120, 66, 34], fish: [262, 126, 74, 40], gull: [34, 34, 64, 32] };
const ORDER = ['her', 'me', 'sky', 'boat', 'gull', 'fish', 'rock'];
const START = 'ทะเลวันที่ 16 พฤศจิกายน ลองกดคน ท้องฟ้า หรือของในทะเลดู';
const SAY = {
  her: 'ลมทะเลพัดผม ต้องจับหมวกไว้หน่อย', boat: 'ปู๊น! เรือลำเล็กตรงขอบฟ้า', gull: 'นกบินผ่านไปแล้ว', fish: 'ปลากระโดด!', rock: 'ซ่า! คลื่นซัดโขดหิน',
  hold: 'จับมือกันดูทะเล', post: 'ยืนพิงรั้วดูทะเลเงียบๆ', dusk: 'รอดูพระอาทิตย์ตกด้วยกัน', day: 'กลับมาเป็นตอนกลางวันแล้ว', all: 'เจอครบทุกอย่างแล้ว ไว้ไปทะเลด้วยกันอีกนะ',
};

const st = {}, fx = sparks(), [near, ng] = makeCanvas(480, 270);
let api = null;

function press(id) {
  let cap = SAY[id], snd = 'pop';
  if (id === 'me') { st.hold = !st.hold; cap = st.hold ? SAY.hold : SAY.post; if (st.hold) { fx.hearts(206, 150, 8); snd = 'sparkle'; } }
  if (id === 'her') { st.gust = 1; if (!st.hold) fx.hearts(233, 128, 3); }
  if (id === 'sky') { st.toDusk = !st.toDusk; cap = st.toDusk ? SAY.dusk : SAY.day; snd = 'sparkle'; }
  if (id === 'boat') { st.boat = 1; snd = 'blip'; }
  if (id === 'gull') { st.gull = 1; }
  if (id === 'fish') { st.fish = 1; fx.drops(278, 150, 8); }
  if (id === 'rock') { st.wave = 1; fx.drops(372, 138, 22); fx.drops(392, 136, 16); }
  api?.sfx?.(snd); st.found.add(id);
  if (!st.done && st.found.size === ORDER.length) { st.done = true; cap = SAY.all; api?.sfx?.('win'); fx.hearts(206, 140, 14); }
  api?.caption?.(cap);
}

export function gull(g, x, y, flap, c) {
  x = Math.round(x); y = Math.round(y);
  const k = Math.round(flap * 2);
  line(g, x - 5, y - k, x - 2, y - 1, c); line(g, x - 2, y - 1, x, y, c); line(g, x, y, x + 2, y - 1, c); line(g, x + 2, y - 1, x + 5, y - k, c);
}

export const scene = {
  enter(a) {
    api = a; bakeAll(); fx.clear();
    Object.assign(st, { t: 0, dusk: 0, toDusk: false, hold: false, gust: 0, wind: 0, boat: 0, boatX: 128, gull: 0, fish: 0, wave: 0, found: new Set(), done: false, hover: null, focus: -1 });
    api?.caption?.(START);
  },
  update(dt) {
    st.t += dt; fx.update(dt);
    st.dusk += Math.max(-dt * 0.6, Math.min(dt * 0.6, (st.toDusk ? 1 : 0) - st.dusk));
    st.wind += dt * (0.35 + st.gust * 1.3);
    for (const [k, v] of [['gust', 0.4], ['boat', 0.5], ['gull', 0.28], ['fish', 0.9], ['wave', 0.6]]) st[k] = Math.max(0, st[k] - dt * v);
    st.boatX += dt * (0.5 + st.boat * 5); if (st.boatX > 500) st.boatX = -20;
  },
  draw(g) {
    if (!A || !st.found) return;
    const t = st.t, k = st.dusk;
    g.drawImage(A.day, 0, 0);
    if (k > 0) {
      g.globalAlpha = k; g.drawImage(A.dusk, 0, 0); g.globalAlpha = 1;
      // the sun comes down to the horizon, partly behind the sea
      const sy = Math.round(HOR + 3 - 0 - (1 - k) * 60);
      g.save(); g.globalAlpha = k; g.beginPath(); g.rect(0, 0, 480, HOR); g.clip();
      ellipse(g, 312, sy, 17, 17, '#ffbf81'); ellipse(g, 312, sy, 14, 14, '#ffe3a2'); ellipse(g, 312, sy, 10, 10, '#fff6d8'); g.restore();
    }
    // ripples, with a path of light under the sun
    for (const r of RIPPLES) {
      const a = Math.sin(t * 1.3 + r.p); if (a < -0.1) continue;
      const w = Math.round(r.w * (0.5 + a * 0.5)), x = ((r.x + t * r.v) % 520) - 20, y = Math.round(r.y);
      g.globalAlpha = 0.55 - k * 0.2; R(g, x, y, w, 1, '#c9dde2'); g.globalAlpha = 0.35; R(g, x + 2, y + 1, w, 1, '#28506a'); g.globalAlpha = 1;
    }
    if (k > 0) for (let i = 0; i < 46; i++) {
      const y = HOR + 1 + i * 2, sp = 6 + i * 0.7, w = Math.max(2, Math.round((7 + Math.sin(t * 2.2 + i * 2.4) * 6)));
      g.globalAlpha = k * (0.95 - i * 0.016); R(g, 312 + Math.sin(i * 5.1 + t * 0.7) * sp - w / 2, y, w, 1, i % 3 ? '#ffd48f' : '#fff2c4'); g.globalAlpha = 1;
    }
    // boat
    const bx = Math.round(st.boatX), by = HOR + (Math.sin(t * 1.1) > 0.3 ? 1 : 0);
    R(g, bx, by, 14, 2, '#3a4457'); R(g, bx + 1, by + 2, 12, 1, '#26303f'); R(g, bx + 4, by - 3, 5, 3, '#e3e7e6'); R(g, bx + 4, by - 4, 6, 1, '#ad2f3f'); R(g, bx + 11, by - 6, 1, 6, '#3a4457');
    if (st.boat > 0) for (let i = 0; i < 3; i++) R(g, bx + 5 - i * 3, by - 7 - i * 3 - (1 - st.boat) * 8, 2 + i, 2, '#e3e5e6');
    // gulls
    const gc = k > 0.5 ? '#3d2e55' : '#f7f7f0', go = (1 - st.gull) * (st.gull > 0 ? 1 : 0) * 190;
    [[52, 46, 0], [68, 54, 1.4], [82, 43, 2.6]].forEach(([x, y, p], i) => { const f = go ? 11 : 3.2; gull(g, x + go * (1 + i * 0.2) + Math.sin(t * 0.4 + p) * 5, y - go * 0.12 + Math.sin(t * 0.7 + p) * 3, Math.sin(t * f + p), gc); });
    // fish
    if (st.fish > 0) {
      const u = 1 - st.fish, x = 278 + u * 34, y = 152 - Math.sin(u * Math.PI) * 24, up = u < 0.5 ? -1 : 1;
      ellipse(g, x, y, 5, 2, '#5b7bb0'); R(g, x - 3, y + 1, 6, 1, '#dbe0e2'); R(g, x - 8, y - up - 1, 3, 3, '#3c5288'); P(g, x + 3, y - 1, '#1b1f3f');
      if (st.fish < 0.08 && !st.splash) { st.splash = true; fx.drops(312, 152, 10); } if (st.fish > 0.2) st.splash = false;
    }
    // Shore and couple share a layer, so the evening light tints them and not the sea.
    ng.globalCompositeOperation = 'source-over'; ng.clearRect(0, 0, 480, 270); ng.drawImage(A.shore, 0, 0);
    ng.globalAlpha = 0.35; ellipse(ng, 180, 257, 26, 3, '#17121c'); ellipse(ng, 236, 257, 25, 3, '#17121c'); ng.globalAlpha = 1;
    const pose = st.hold ? 'hold' : 'cap', lean = !st.hold && Math.sin(t * 0.5) > 0.72 ? 1 : 0;
    ng.drawImage(A.me[pose][lean], st.hold ? 111 : 118, 120);
    ng.drawImage(A.her[pose][Math.floor(st.wind * 8) % 8], st.hold ? 170 : 176, 120);
    if (k > 0) { ng.globalCompositeOperation = 'source-atop'; ng.globalAlpha = k * 0.3; R(ng, 0, 0, 480, 270, '#6a3f78'); ng.globalAlpha = 1; }
    g.drawImage(near, 0, 0);
    // foam round the rocks
    FOAM.forEach(([x, y, w], i) => {
      const a = Math.sin(t * 1.1 + i), extra = i === 2 ? st.wave * 8 : 0, n = Math.round(w + a * 3 + extra);
      R(g, x - n, y + 1, n * 2, 1, '#dbe9e8'); g.globalAlpha = 0.5; R(g, x - n + 5, y + 3, n * 2 - 12, 1, '#c4dbec'); g.globalAlpha = 1;
      if (extra) for (let j = 0; j < 9; j++) R(g, x - 26 + j * 6, y - st.wave * (6 + (j * 7) % 11), 3, 2, '#f5f7f4');
    });
    ORDER.forEach((id, i) => { if (!st.found.has(id) && t > 1.5) { const s = SPOTS[id]; wink(g, Math.round(s[0] + s[2] * 0.6), Math.round(s[1] + s[3] * 0.3), t, i); } });
    fx.draw(g);
    const sel = st.focus >= 0 ? ORDER[st.focus] : null;
    if (sel) brackets(g, SPOTS[sel], t);
  },
  pointer(x, y, type = 'down') {
    if (type !== 'down') return;
    st.focus = -1;
    const boat = { ...SPOTS, boat: [st.boatX - 8, 84, 32, 22] };
    const id = hitTest(boat, x, y);
    if (id) press(id);
  },
  key(e) {
    const n = ORDER.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') st.focus = (st.focus + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') st.focus = (Math.max(0, st.focus) + n - 1) % n;
    else if ((e.key === 'Enter' || e.key === ' ') && st.focus >= 0) press(ORDER[st.focus]);
    else return;
    e.preventDefault?.();
  },
  press,
  exit() { api?.caption?.(''); api = null; fx.clear(); },
};

/** The view alone, used for the small painting in the room. */
export function seaPicture() { bakeAll(); return { view: A.day, shore: A.shore, her: A.her.cap[0], me: A.me.cap[0] }; }

/** The same sea, as wide as a place needs it. */
export function wideSea(w) { const [c, g] = makeCanvas(w, 270); paintView(g, SKY.day, w); return c; }
