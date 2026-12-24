// What plays on the screen: three short pixel loops, 300x130, one per film.
// These are our own drawings in the mood of each film, not frames from it.
// draw(ctx, t, ev): ev is null, or 0..1 while the "big moment" plays.
import { R, P, line, ellipse, poly, glow, bake, rng } from '../christmas/px.js';
import { bayer } from '../../art/draw.js';

export const FW = 300, FH = 130;
const wrap = (v, m) => ((v % m) + m) % m;

function sky(ctx, bands, h = FH) {
  const n = bands.length;
  for (let y = 0; y < h; y++) for (let x = 0; x < FW; x++) {
    const i = Math.floor((y / h) * n + (bayer(x, y) - 0.5) * 0.9);
    P(ctx, x, y, bands[Math.max(0, Math.min(n - 1, i))]);
  }
}
const lazy = (fn) => { let c; return () => (c ||= bake(FW, FH, fn)); };

/* ------------------------------------------------ a snowy town that is not asleep */
const town = lazy((ctx) => {
  sky(ctx, ['#0c1130', '#111a42', '#1a2756', '#2a3a6e', '#435689', '#6377a2'], 92);
  const r = rng(5);
  for (let i = 0; i < 40; i++) P(ctx, r() * 300, r() * 40, '#7f93c4');
  glow(ctx, 196, 24, 26, '#9db4e0', 0.1, 4); ellipse(ctx, 196, 24, 11, 11, '#dfe8f5'); ellipse(ctx, 193, 22, 8, 8, '#fbfdff'); ellipse(ctx, 200, 27, 2, 2, '#b9c9e2'); P(ctx, 192, 28, '#c9d6ea');
  // far roofs and spires
  const far = '#26335f';
  for (let x = 60, i = 0; x < 250; x += 13, i++) {
    const h = 14 + r() * 16; R(ctx, x, 82 - h, 13, h, far); poly(ctx, [[x - 1, 82 - h], [x + 6, 75 - h], [x + 14, 82 - h]], far); line(ctx, x, 81 - h, x + 6, 75 - h, '#8fa3cc');
    if (i % 4 === 2) { poly(ctx, [[x + 2, 80 - h], [x + 6, 48 - h], [x + 10, 80 - h]], far); P(ctx, x + 6, 47 - h, '#8fa3cc'); }
    if (r() > 0.5) R(ctx, x + 4, 88 - h, 2, 3, '#d9a14a');
  }
  // street
  R(ctx, 0, 80, 300, 50, '#8496bd');
  poly(ctx, [[134, 80], [166, 80], [286, 130], [14, 130]], '#56668f');
  for (let y = 84; y < 130; y++) { const k = (y - 80) / 50; for (const s of [-1, 1]) { P(ctx, 150 + s * (5 + k * 44), y, '#3f4d75'); R(ctx, 150 + s * (6 + k * 47), y, 1 + k * 4, 1, '#465582'); } }
  for (let i = 0; i < 90; i++) { const y = 84 + r() * 46; R(ctx, r() * 300, y, 2 + r() * 6, 1, r() > 0.5 ? '#a9b8d6' : '#7183ad'); }
  // buildings on both sides, running towards the far end
  for (const s of [0, 1]) {
    const X = (x) => (s ? 299 - x : x);
    const block = (x0, x1, t0, t1, b0, b1, wall, edge, lit) => {
      for (let x = x0; x < x1; x++) {
        const k = (x - x0) / (x1 - x0), t = t0 + (t1 - t0) * k, b = b0 + (b1 - b0) * k;
        R(ctx, X(x), t, 1, b - t, wall); R(ctx, X(x), t, 1, 2, '#c9d6ea'); P(ctx, X(x), t + 2, '#8fa3cc');
        R(ctx, X(x), b - 14 * (1 - k * 0.4), 1, 1, edge);
      }
      const cols = 3;
      for (let c = 0; c < cols; c++) for (let f = 0; f < 3; f++) {
        const k = (c + 0.5) / cols, x = x0 + (x1 - x0) * k, t = t0 + (t1 - t0) * k, b = b0 + (b1 - b0) * k, w = Math.max(3, (x1 - x0) / 6), h = (b - t) * 0.14;
        const y = t + (b - t) * (0.12 + f * 0.22), on = lit.includes(c + f * 3);
        R(ctx, X(x) - w / 2 - 1, y - 1, w + 2, h + 2, edge); R(ctx, X(x) - w / 2, y, w, h, on ? '#e9b45c' : '#141a3a'); R(ctx, X(x), y, 1, h, edge); R(ctx, X(x) - w / 2 - 1, y + h + 1, w + 2, 1, '#c9d6ea');
        if (on) glow(ctx, X(x), y + h / 2, 9, '#c98a3a', 0.1, 2);
      }
    };
    block(84, 116, 38, 50, 92, 84, '#2c3663', '#1c2449', s ? [4] : [2, 7]);
    block(42, 86, 14, 34, 104, 92, s ? '#3a3560' : '#33406e', '#1c2449', s ? [0] : [5]);
    block(-6, 44, -14, 10, 122, 104, s ? '#2b3560' : '#3f3860', '#191f42', s ? [7] : [3]);
  }
  // barricade tape and a car left in the snow
  ellipse(ctx, 219, 112, 27, 4, '#3f4d75');
  poly(ctx, [[194, 108], [198, 98], [207, 97], [212, 89], [230, 89], [237, 98], [245, 100], [245, 110], [194, 110]], '#0f1430');
  poly(ctx, [[195, 107], [199, 99], [244, 101], [244, 107]], '#7a2b3b'); R(ctx, 199, 99, 38, 1, '#b9505a'); poly(ctx, [[210, 97], [214, 91], [220, 91], [220, 97]], '#8fb0d6'); poly(ctx, [[222, 97], [222, 91], [229, 91], [234, 97]], '#5f7eac');
  R(ctx, 212, 88, 18, 2, '#e6eef8'); R(ctx, 200, 98, 9, 1, '#e6eef8');
  for (const x of [204, 235]) { ellipse(ctx, x, 109, 4, 4, '#0b0f24'); ellipse(ctx, x, 109, 2, 2, '#6377a2'); }
});
function zombie(ctx, x, y, h, p, dir, c, eye) {
  const s = Math.sin(p), th = Math.max(1, Math.round(h * 0.1)), hip = y - h * 0.42, neck = y - h * 0.78, lean = dir * h * 0.1;
  line(ctx, x, hip, x + s * h * 0.17, y - 1, c, th); line(ctx, x + th * 0.7, hip, x - s * h * 0.17 + 1, y - 1, c, th);
  poly(ctx, [[x - h * 0.1, hip + 1], [x + h * 0.14, hip + 1], [x + lean + h * 0.16, neck], [x + lean - h * 0.13, neck]], c);
  for (const o of [0, h * 0.09]) line(ctx, x + lean, neck + th + o, x + lean + dir * h * 0.36, neck + h * 0.1 + o + Math.sin(p * 0.7 + o) * h * 0.05, c, th);
  const hx = x + lean + dir * h * 0.04 + s * h * 0.03; ellipse(ctx, hx, y - h * 0.88, h * 0.1, h * 0.12, c);
  if (h > 17) { P(ctx, hx + dir, y - h * 0.89, eye); P(ctx, hx + dir * 3, y - h * 0.89, eye); }
}
const HORDE = [[122, 88, 10, 1], [139, 86, 8, -1], [160, 87, 9, 1], [175, 90, 11, -1], [104, 100, 18, 1], [192, 98, 16, -1], [146, 94, 13, 1], [76, 114, 27, 1], [251, 118, 29, -1]];
const SNOW = (() => { const r = rng(8); return Array.from({ length: 110 }, () => [r() * 300, r() * 130, 10 + r() * 22, r() * 6, r() > 0.75 ? 2 : 1]); })();
function residentEvil(ctx, t, ev) {
  ctx.drawImage(town(), 0, 0);
  for (const [x, y, k] of [[96, 96, 1], [204, 88, 0.7]]) { // street lamps
    const on = Math.sin(t * 9 + x) * Math.sin(t * 2.3 + x) > -0.72;
    R(ctx, x, y - 48 * k, 2, 48 * k, '#0f1430'); R(ctx, x - 3, y - 50 * k, 8, 3, '#0f1430'); R(ctx, x - 3, y - 51 * k, 8, 1, '#e6eef8');
    if (on) { R(ctx, x - 2, y - 47 * k, 6, 2, '#ffe9a8'); glow(ctx, x + 1, y - 45 * k, 16 * k, '#ffc86a', 0.12, 4); ctx.save(); ctx.globalAlpha = 0.13; poly(ctx, [[x - 2, y - 45 * k], [x + 4, y - 45 * k], [x + 18 * k, y], [x - 16 * k, y]], '#ffd98a'); ctx.restore(); }
  }
  if (Math.floor(t * 1.6) % 2) { R(ctx, 195, 102, 2, 3, '#ffb347'); glow(ctx, 194, 103, 9, '#ff9a3c', 0.16, 3); R(ctx, 243, 103, 2, 2, '#ff5a4a'); }
  const rush = ev === null ? 0 : Math.sin(ev * Math.PI);
  for (const [i, [x, y, h, d]] of HORDE.entries()) {
    const g = 1 + rush * 0.55, px = x + Math.sin(t * 0.18 + i) * 5 + (150 - x) * rush * 0.25;
    zombie(ctx, Math.round(px), Math.round(y + rush * 9), h * g, t * (2.4 + rush * 9) + i * 1.7, d, ['#1b2248', '#151b3c', '#0e1330'][h < 12 ? 0 : h < 20 ? 1 : 2], '#ff5548');
  }
  // the one with the torch, seen from behind
  const sway = Math.sin(t * 0.7) * 26, bob = Math.round(Math.sin(t * 5) * 0.7);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.09;
  for (const w of [12, 20, 28]) poly(ctx, [[158, 111], [162, 111], [150 + sway + w, 78], [150 + sway - w, 78]], '#ffe9b0'); ctx.restore();
  R(ctx, 147, 121 + bob, 4, 9, '#0b0f24'); R(ctx, 153, 121 + bob, 4, 9, '#0b0f24');
  R(ctx, 144, 104 + bob, 16, 18, '#0b0f24'); R(ctx, 145, 105 + bob, 14, 16, '#a4552f'); R(ctx, 145, 105 + bob, 14, 1, '#e08a4a'); R(ctx, 147, 107 + bob, 10, 11, '#3b4a34'); R(ctx, 147, 107 + bob, 10, 2, '#6f8356'); R(ctx, 151, 112 + bob, 2, 2, '#c9b060');
  R(ctx, 158, 108 + bob, 4, 3, '#0b0f24'); R(ctx, 160, 109 + bob, 3, 2, '#ffe9b0');
  ellipse(ctx, 152, 99 + bob, 5, 5, '#0b0f24'); ellipse(ctx, 152, 98 + bob, 4, 4, '#7a2f3a'); R(ctx, 148, 101 + bob, 8, 1, '#b9505a'); ellipse(ctx, 152, 93 + bob, 1, 1, '#e6eef8');
  for (const [x, y, v, p, s] of SNOW) R(ctx, wrap(x + Math.sin(t * 0.7 + p) * 6 - t * 6, 300), wrap(y + t * v, 130), s, s, s > 1 ? '#fbfdff' : '#b9c9e2');
  if (ev !== null) {
    if (ev < 0.06 || (ev > 0.1 && ev < 0.14)) R(ctx, 0, 0, 300, 130, '#e6eef8');
    if (ev > 0.3 && ev < 0.92) { // a hand slaps the glass
      const x = 214, y = 34, c = '#8e1f2c';
      ellipse(ctx, x, y + 26, 13, 13, c); for (const [a, b, h] of [[-13, 2, 17], [-6, -6, 22], [2, -7, 23], [9, -2, 20]]) { R(ctx, x + a, y + b, 5, h, c); R(ctx, x + a + 1, y + b - 1, 3, 1, c); }
      line(ctx, x + 11, y + 28, x + 21, y + 14, c, 5); for (const [a, h] of [[-9, 14], [-2, 24], [6, 10]]) R(ctx, x + a, y + 36, 2, Math.min(1, (ev - 0.3) * 3) * h, c);
      R(ctx, x - 5, y + 19, 4, 2, '#c23a42');
    }
  }
}

/* ------------------------------------------------ an old teak house and its centipede */
const manor = lazy((ctx) => {
  sky(ctx, ['#160b22', '#241030', '#3b173b', '#5c2342', '#87363f', '#b4543f'], 104);
  const r = rng(11);
  for (let i = 0; i < 50; i++) P(ctx, r() * 300, r() * 50, r() > 0.6 ? '#f3c98a' : '#8a5a78');
  glow(ctx, 150, 46, 60, '#d9603a', 0.07, 4); ellipse(ctx, 150, 46, 37, 37, '#e8894a'); ellipse(ctx, 147, 44, 33, 33, '#f6b061'); ellipse(ctx, 144, 41, 26, 26, '#fbc87c'); ellipse(ctx, 162, 56, 5, 4, '#e8994f'); ellipse(ctx, 138, 30, 4, 3, '#f2b564');
  for (let x = 0; x < 300; x++) { const h = 14 + Math.sin(x * 0.06) * 4 + Math.sin(x * 0.19) * 3; R(ctx, x, 104 - h, 1, h, '#2a1230'); }
  R(ctx, 0, 102, 300, 28, '#1d0d22'); for (let i = 0; i < 70; i++) R(ctx, r() * 300, 104 + r() * 26, 3 + r() * 10, 1, r() > 0.6 ? '#3d1c33' : '#120816');
  const O = '#12070f', W0 = '#3a1a20', W1 = '#542728', W2 = '#743a2f';
  // stilts and floor
  for (let x = 74; x < 230; x += 25) { R(ctx, x, 92, 6, 18, O); R(ctx, x + 1, 92, 2, 17, W1); }
  R(ctx, 64, 88, 172, 6, O); R(ctx, 65, 89, 170, 3, W2); R(ctx, 65, 89, 170, 1, '#9a5540');
  // walls: panelled teak
  const wall = (x, y, w, h) => { R(ctx, x, y, w, h, O); R(ctx, x + 1, y + 1, w - 2, h - 1, W1); for (let i = 5; i < w; i += 8) { R(ctx, x + i, y + 1, 1, h - 1, W0); R(ctx, x + i + 1, y + 1, 1, h - 1, W2); } R(ctx, x + 1, y + h * 0.55, w - 2, 1, W0); };
  wall(76, 58, 148, 31);
  // steep gables with curled tips
  const roof = (cx, top, w, h) => {
    for (let y = 0; y < h; y++) {
      const k = y / h, hw = Math.round(2 + (w / 2) * (k * 0.55 + k * k * k * 0.45));
      R(ctx, cx - hw - 2, top + y, hw * 2 + 4, 1, O); R(ctx, cx - hw, top + y, hw * 2, 1, y % 4 === 3 ? '#4a1c26' : y % 4 === 0 ? '#93423a' : '#742f33');
      R(ctx, cx - hw, top + y, 2, 1, '#d9963f'); R(ctx, cx + hw - 2, top + y, 2, 1, '#ab6a34');
    }
    line(ctx, cx, top, cx, top - 9, O, 2); P(ctx, cx, top - 9, '#ffdd8a'); P(ctx, cx, top - 5, '#d9963f');
    for (const s of [-1, 1]) { const x = cx + s * (w / 2 + 2), y = top + h - 1; line(ctx, x, y, x + s * 5, y - 5, O, 2); P(ctx, x + s * 5, y - 6, '#ffdd8a'); }
    R(ctx, cx - w / 2 - 2, top + h, w + 5, 2, O);
  };
  roof(94, 34, 46, 26); roof(206, 34, 46, 26); roof(150, 16, 78, 42);
  // gable fretwork
  for (let i = 0; i < 4; i++) { ellipse(ctx, 150, 36 + i * 5, 2 + i * 3, 1, '#d9963f'); }
  // windows and the doorway
  for (const x of [87, 106, 185, 204]) { R(ctx, x, 65, 11, 17, O); R(ctx, x + 1, 66, 9, 15, '#e8994f'); R(ctx, x + 2, 67, 7, 7, '#ffc96b'); R(ctx, x + 5, 66, 1, 15, W0); R(ctx, x + 1, 74, 9, 1, W0); glow(ctx, x + 5, 73, 14, '#b4543f', 0.13, 3); }
  R(ctx, 134, 58, 32, 31, O); R(ctx, 136, 60, 28, 29, '#c96a3a'); R(ctx, 139, 63, 22, 26, '#f0a552'); R(ctx, 142, 66, 16, 23, '#ffd483'); glow(ctx, 150, 76, 30, '#c9603a', 0.1, 4);
  // stairs
  for (let i = 0; i < 6; i++) { R(ctx, 134 - i * 2, 92 + i * 4, 32 + i * 4, 4, O); R(ctx, 135 - i * 2, 92 + i * 4, 30 + i * 4, 2, W2); R(ctx, 135 - i * 2, 92 + i * 4, 30 + i * 4, 1, '#c97a4a'); }
});
const leaves = lazy((ctx) => {
  const leaf = (x, y, a, n, c, h) => { for (let i = 0; i < n; i++) { const k = i / n, px = x + Math.cos(a) * i, py = y + Math.sin(a) * i + k * k * 24, w = Math.sin(k * Math.PI) * 9 + 1; for (let j = -w; j < w; j++) if ((i + (j > 0 ? 2 : 0)) % 9 !== 0) P(ctx, px - Math.sin(a) * j, py + Math.cos(a) * j, j < 0 ? h : c); P(ctx, px, py, '#5a2f45'); } };
  for (const [x, y, a, n] of [[-4, 118, -1.2, 66], [2, 122, -0.7, 60], [-8, 112, -1.7, 58], [-4, 128, -0.3, 44], [303, 118, -1.95, 66], [298, 122, -2.4, 60], [306, 112, -1.5, 56], [304, 128, -2.8, 44]]) leaf(x, y, a, n, '#150a18', '#241026');
});
export function centipede(ctx, path, s0, n, size, t, pal = ['#2a0a14', '#8e2a2c', '#d2543a', '#f3b04e']) {
  const step = size * 1.35, at = (i) => path(s0 - i * step);
  for (let i = n - 1; i >= 0; i--) {
    const [x, y] = at(i), [a, b] = at(i + 0.5), [c, d] = at(i - 0.5), L = Math.hypot(c - a, d - b) || 1, nx = -(d - b) / L, ny = (c - a) / L, r = size * (i > n - 4 ? 0.6 + (n - i) * 0.1 : 1) * 0.62;
    for (const s of [-1, 1]) { // legs
      const w = Math.sin(t * 14 - i * 0.9 + (s > 0 ? 2 : 0)) * size * 0.35, kx = x + nx * s * size * 1.05 + ((c - a) / L) * w * 0.4, ky = y + ny * s * size * 1.05 + ((d - b) / L) * w * 0.4;
      line(ctx, x, y, kx, ky, pal[0], size > 9 ? 3 : 1); line(ctx, kx, ky, x + nx * s * size * 1.5 + ((c - a) / L) * w, y + ny * s * size * 1.5 + ((d - b) / L) * w, pal[3], size > 9 ? 2 : 1);
    }
  }
  for (let i = n - 1; i >= 0; i--) {
    const [x, y] = at(i), r = size * (i > n - 4 ? 0.55 + (n - i) * 0.1 : 1) * 0.66;
    ellipse(ctx, x, y, r + 1, r * 0.9 + 1, pal[0]); ellipse(ctx, x, y, r, r * 0.9, pal[1]); if (size > 4) { ellipse(ctx, x - r * 0.2, y - r * 0.3, r * 0.6, r * 0.45, pal[2]); if (size > 9) R(ctx, x - r * 0.4, y - r * 0.55, r * 0.5, 1, pal[3]); }
  }
  const [hx, hy] = at(-0.8), [px, py] = at(0), L = Math.hypot(hx - px, hy - py) || 1, ux = (hx - px) / L, uy = (hy - py) / L;
  for (const s of [-1, 1]) {
    const w = Math.sin(t * 5 + s) * size * 0.25; line(ctx, hx, hy, hx + ux * size * 1.8 - uy * s * size * 0.9 + w, hy + uy * size * 1.8 + ux * s * size * 0.9 + w, pal[3], size > 9 ? 2 : 1);
    if (size > 5) line(ctx, hx - uy * s * size * 0.5, hy + ux * s * size * 0.5, hx + ux * size * 1.05 - uy * s * size * 0.2, hy + uy * size * 1.05 + ux * s * size * 0.2, pal[0], 2);
  }
  ellipse(ctx, hx, hy, size * 0.72 + 1, size * 0.68 + 1, pal[0]); ellipse(ctx, hx, hy, size * 0.72, size * 0.68, pal[2]);
  for (const s of [-1, 1]) R(ctx, hx + ux * size * 0.25 - uy * s * size * 0.35, hy + uy * size * 0.25 + ux * s * size * 0.35, size > 9 ? 3 : 1, size > 9 ? 3 : 1, size > 9 ? '#fff2c4' : pal[0]);
}
function inherit(ctx, t, ev) {
  ctx.drawImage(manor(), 0, 0);
  for (const x of [87, 106, 185, 204]) if (Math.sin(t * 3 + x) * Math.sin(t * 1.3 + x * 2) > 0.62) { ctx.globalAlpha = 0.55; R(ctx, x + 1, 66, 9, 15, '#3a1a20'); ctx.globalAlpha = 1; }
  // the lady in the doorway
  const c = '#1d0a18', sw = Math.round(Math.sin(t * 0.8) * 0.8);
  poly(ctx, [[147, 72], [153, 72], [154, 80], [157, 89], [143, 89], [146, 80]], c); R(ctx, 146 + sw, 71, 8, 4, c); ellipse(ctx, 150 + sw, 68, 3, 3, c); ellipse(ctx, 150 + sw, 64, 3, 2, c); P(ctx, 153 + sw, 64, '#ffdd8a'); line(ctx, 146, 73, 144, 80, c); line(ctx, 153, 73, 155, 80, c); R(ctx, 146, 80, 8, 1, '#d9963f');
  if (ev !== null || Math.sin(t * 0.9) > 0.9) { P(ctx, 149 + sw, 68, '#ff5548'); P(ctx, 151 + sw, 68, '#ff5548'); }
  // small one, over the roof ridge and back
  const ridge = (s) => { const x = wrap(s, 420) - 60, k = Math.abs(x - 150); return [x, k < 39 ? 21 + 34 * (k / 39) ** 0.8 : k < 82 ? 40 + Math.abs(k - 56) * 0.75 : 60 + (k - 82) * 0.6]; };
  centipede(ctx, ridge, t * 13 + 120, 11, 3, t);
  ctx.drawImage(leaves(), Math.round(Math.sin(t * 0.6) * 1.5), 0);
  for (let i = 0; i < 5; i++) { // mist
    ctx.globalAlpha = 0.1; const x = wrap(t * (5 + i * 2) + i * 90, 420) - 90; ellipse(ctx, x, 104 + i * 5, 70, 5, '#e8b0a0'); ellipse(ctx, x + 30, 102 + i * 5, 40, 4, '#e8b0a0'); ctx.globalAlpha = 1;
  }
  for (let i = 0; i < 12; i++) { const a = 0.5 + 0.5 * Math.sin(t * 2 + i * 2.2), x = wrap(i * 53 + Math.sin(t * 0.5 + i) * 14, 300), y = 78 + (i * 17) % 44 + Math.sin(t * 0.9 + i * 3) * 5; if (a > 0.4) { P(ctx, x, y, '#fff2a8'); glow(ctx, x, y, 4, '#c9b040', 0.12 * a, 2); } }
  if (ev !== null) centipede(ctx, (s) => [s - 80, 66 + Math.sin(s * 0.028 + 0.8) * 34], ev * 780, 18, 15, t);
}

/* ------------------------------------------------ the one on the green throne */
const throne = lazy((ctx) => {
  for (let y = 0; y < 130; y++) for (let x = 0; x < 300; x++) {
    const v = 1 - Math.min(1, Math.hypot((x - 150) / 150, (y - 46) / 84)), i = Math.floor(v * 7 + (bayer(x, y) - 0.5) * 0.9);
    P(ctx, x, y, ['#060d12', '#0a171a', '#0f2723', '#16392e', '#1f5238', '#31743f', '#58a04a', '#8fcf62'][Math.max(0, Math.min(7, i))]);
  }
  for (const s of [0, 1]) for (const [i, x] of [14, 52, 88].entries()) { // pillars
    const X = s ? 299 - x : x, w = 15 - i * 3, h = 108 - i * 6; R(ctx, X - w / 2 - 1, 0, w + 2, h, '#05090d'); R(ctx, X - w / 2, 0, w, h, ['#10201f', '#14302a', '#1b4233'][i]);
    R(ctx, s ? X - w / 2 : X + w / 2 - 2, 0, 2, h, ['#2b5c45', '#3a7a50', '#58a04a'][i]); R(ctx, X - w / 2 - 3, h - 3, w + 6, 4, '#05090d'); R(ctx, X - w / 2 - 2, h - 3, w + 4, 1, '#3a7a50');
    for (let y = 8; y < h; y += 16) R(ctx, X - w / 2, y, w, 1, '#05090d');
  }
  R(ctx, 0, 106, 300, 24, '#0a1418'); for (let i = 0; i < 6; i++) R(ctx, 0, 107 + i * i, 300, 1, '#1b4233'); for (let i = -9; i <= 9; i++) line(ctx, 150 + i * 14, 106, 150 + i * 34, 130, '#12302a');
  // throne
  poly(ctx, [[104, 106], [108, 34], [118, 14], [126, 30], [138, 6], [150, -4], [162, 6], [174, 30], [182, 14], [192, 34], [196, 106]], '#05090d');
  poly(ctx, [[108, 106], [111, 36], [118, 20], [127, 36], [139, 10], [150, 0], [161, 10], [173, 36], [182, 20], [189, 36], [192, 106]], '#1a2b30');
  for (const s of [-1, 1]) { line(ctx, 150 + s * 40, 104, 150 + s * 37, 38, '#4e7a6a'); line(ctx, 150 + s * 27, 104, 150 + s * 22, 40, '#0d181c', 2); }
  for (let i = 0; i < 4; i++) { R(ctx, 96 - i * 8, 104 + i * 4, 108 + i * 16, 4, '#05090d'); R(ctx, 97 - i * 8, 104 + i * 4, 106 + i * 16, 1, '#4a8a5a'); }
});
const villain = lazy((ctx) => {
  const O = '#05090d', G = ['#0f2f22', '#1b4d33', '#2c6f42', '#4c9a55'], S = ['#3a424d', '#626d78', '#94a0a6', '#d2dad6'];
  poly(ctx, [[134, 34], [166, 34], [186, 54], [196, 106], [104, 106], [114, 54]], O); poly(ctx, [[135, 36], [165, 36], [184, 56], [193, 105], [107, 105], [116, 56]], G[1]);
  for (const s of [-1, 1]) { poly(ctx, [[150 + s * 16, 40], [150 + s * 33, 57], [150 + s * 42, 105], [150 + s * 30, 105]], s < 0 ? G[2] : G[0]); for (const k of [22, 28, 35]) line(ctx, 150 + s * k * 0.75, 58, 150 + s * k, 104, s < 0 ? G[3] : G[1]); }
  // armour and tunic
  R(ctx, 133, 58, 34, 47, O); R(ctx, 134, 58, 32, 46, G[1]); R(ctx, 136, 58, 9, 46, G[2]); R(ctx, 134, 84, 32, 5, O); R(ctx, 134, 85, 32, 3, '#c98a3a'); R(ctx, 146, 84, 8, 5, '#f3bd58'); R(ctx, 149, 90, 2, 15, G[0]);
  // crossed steel arms
  for (const s of [-1, 1]) { ellipse(ctx, 150 + s * 21, 59, 8, 7, O); ellipse(ctx, 150 + s * 21, 59, 7, 6, S[1]); ellipse(ctx, 150 + s * 21 - 2, 57, 4, 3, S[2]); R(ctx, 150 + s * 21 - 3, 62, 7, 12, O); R(ctx, 150 + s * 21 - 2, 62, 5, 11, S[1]); }
  for (const [y, x, w] of [[74, 126, 40], [68, 134, 40]]) { R(ctx, x, y, w, 9, O); R(ctx, x + 1, y + 1, w - 2, 7, S[1]); R(ctx, x + 1, y + 1, w - 2, 2, S[2]); R(ctx, x + 4, y + 1, 12, 1, S[3]); for (let i = 8; i < w; i += 8) R(ctx, x + i, y + 1, 1, 7, S[0]); }
  R(ctx, 166, 67, 9, 11, O); R(ctx, 167, 68, 7, 9, S[2]); R(ctx, 125, 73, 9, 11, O); R(ctx, 126, 74, 7, 9, S[2]);
  // hood and clasps
  poly(ctx, [[150, 12], [162, 17], [169, 34], [166, 52], [150, 57], [134, 52], [131, 34], [138, 17]], O); poly(ctx, [[150, 14], [161, 19], [167, 35], [164, 50], [150, 55], [136, 50], [133, 35], [139, 19]], G[2]); poly(ctx, [[150, 14], [161, 19], [167, 35], [164, 50], [157, 53], [160, 34]], G[1]); line(ctx, 139, 20, 134, 35, G[3]); line(ctx, 140, 19, 150, 14, G[3]);
  poly(ctx, [[150, 20], [158, 25], [161, 36], [158, 49], [150, 53], [142, 49], [139, 36], [142, 25]], O);
  // mask
  poly(ctx, [[143, 26], [157, 26], [159, 36], [156, 47], [150, 51], [144, 47], [141, 36]], S[1]); poly(ctx, [[143, 26], [151, 26], [151, 50], [144, 46], [141, 36]], S[2]); R(ctx, 144, 27, 5, 1, S[3]); R(ctx, 142, 31, 16, 2, S[0]);
  R(ctx, 143, 34, 5, 3, O); R(ctx, 152, 34, 5, 3, O); R(ctx, 149, 36, 2, 5, S[0]); R(ctx, 145, 43, 10, 3, O); for (let i = 0; i < 4; i++) R(ctx, 147 + i * 2, 43, 1, 3, S[1]);
  for (const s of [-1, 1]) { ellipse(ctx, 150 + s * 14, 56, 3, 3, O); ellipse(ctx, 150 + s * 14, 56, 2, 2, '#f3bd58'); P(ctx, 149 + s * 14, 55, '#fff2c4'); }
});
function bolt(ctx, x0, y0, x1, y1, seed, c0, c1) {
  const r = rng(seed); let x = x0, y = y0;
  for (let i = 1; i <= 7; i++) { const k = i / 7, nx = x0 + (x1 - x0) * k + (i < 7 ? (r() - 0.5) * 22 : 0), ny = y0 + (y1 - y0) * k + (i < 7 ? (r() - 0.5) * 12 : 0); line(ctx, x, y, nx, ny, c0, 3); line(ctx, x + 1, y + 1, nx + 1, ny + 1, c1); x = nx; y = ny; }
}
// [x, body colour, light colour, what they carry]
export const HEROES = [[42, '#2f62c0', '#7fb0f0', 'shield'], [72, '#a63232', '#ef7a62', 'bolt'], [101, '#7a6a9a', '#c4b4e0', 'hammer'], [199, '#3f7a3c', '#8bcf5e', 'big'], [230, '#d9963f', '#ffdd8a', 'star'], [260, '#2b9a9a', '#8ee6dc', 'wing']];
export function hero(ctx, x, y, [, c, l, kind], t, i) {
  const O = '#05090d', b = Math.round(Math.sin(t * 3 + i) * 0.7), k = kind === 'big' ? 1.35 : 1, h = 26 * k, w = 5 * k; y += b;
  if (kind === 'hammer' || kind === 'star') { poly(ctx, [[x - w, y - h * 0.72], [x + w, y - h * 0.72], [x + w + 5 + Math.sin(t * 4 + i) * 2, y - 2], [x - w - 4 + Math.sin(t * 4 + i) * 2, y - 1]], kind === 'star' ? '#7d2138' : '#8e2a2c'); }
  if (kind === 'wing') for (const s of [-1, 1]) { poly(ctx, [[x, y - h * 0.66], [x + s * 17, y - h * 0.95 + Math.sin(t * 6) * 2], [x + s * 12, y - h * 0.45], [x, y - h * 0.4]], '#5b7f90'); line(ctx, x, y - h * 0.66, x + s * 17, y - h * 0.95 + Math.sin(t * 6) * 2, l); }
  R(ctx, x - w - 1, y - h * 0.74, w * 2 + 2, h * 0.42, O); R(ctx, x - w, y - h * 0.72, w * 2, h * 0.38, c); R(ctx, x - w, y - h * 0.72, w * 2, 1, l);
  for (const s of [-1, 1]) { R(ctx, x + s * w * 0.55 - 2, y - h * 0.36, 4, h * 0.36, O); R(ctx, x + s * w * 0.55 - 1, y - h * 0.36, 2, h * 0.34, c); R(ctx, x + s * (w + 1) - 1.5, y - h * 0.7, 3, h * 0.36, O); R(ctx, x + s * (w + 1) - 0.5, y - h * 0.68, 2, h * 0.3, c); }
  ellipse(ctx, x, y - h * 0.85, 4 * k, 4 * k, O); ellipse(ctx, x, y - h * 0.85, 3 * k, 3 * k, kind === 'big' ? '#6fb44e' : kind === 'bolt' ? c : '#3b2c39'); P(ctx, x - 1, y - h * 0.94, l);
  if (kind === 'shield') { ellipse(ctx, x + 7, y - 13, 6, 6, O); ellipse(ctx, x + 7, y - 13, 5, 5, '#d64c48'); ellipse(ctx, x + 7, y - 13, 3, 3, '#f5f7f4'); ellipse(ctx, x + 7, y - 13, 1, 1, '#2f62c0'); }
  if (kind === 'bolt') { glow(ctx, x - 7, y - 9, 6, '#6fd6ff', 0.25, 2); R(ctx, x - 8, y - 10, 2, 2, '#e6fbff'); }
  if (kind === 'hammer') { line(ctx, x + 8, y - 8, x + 8, y - 22, '#c98f60', 2); R(ctx, x + 3, y - 28, 12, 7, O); R(ctx, x + 4, y - 27, 10, 5, '#b2b9c2'); R(ctx, x + 4, y - 27, 10, 1, '#f5f7f4'); }
  if (kind === 'star') glow(ctx, x, y - 14, 10, '#ffb347', 0.12, 2);
}
function doomsday(ctx, t, ev) {
  ctx.drawImage(throne(), 0, 0);
  for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.13; ellipse(ctx, wrap(t * 9 + i * 130, 400) - 50, 100 + i * 9, 62, 5, '#8fcf62'); ctx.globalAlpha = 1; }
  // sparks circling behind him
  for (let i = 0; i < 46; i++) { const a = i * 0.71 + t * (0.5 + (i % 3) * 0.12), r = 56 + (i % 4) * 5; R(ctx, 150 + Math.cos(a) * r * 1.25, 48 + Math.sin(a) * r * 0.78, i % 5 ? 1 : 2, i % 5 ? 1 : 2, i % 3 ? '#8fcf62' : '#e2ffa8'); }
  ctx.drawImage(villain(), 0, 0);
  const g = 0.5 + 0.5 * Math.sin(t * 2.4), e = ev === null ? g : 1;
  for (const x of [144, 153]) { R(ctx, x, 35, 3, 1, e > 0.4 ? '#e2ffa8' : '#8fcf62'); glow(ctx, x + 1, 35, 6 + e * 4, '#6fce4a', 0.16 + e * 0.12, 3); }
  if (ev !== null) {
    if (ev < 0.05 || (ev > 0.5 && ev < 0.54)) R(ctx, 0, 0, 300, 130, '#e2ffc8');
    const s = Math.floor(t * 14);
    if (ev < 0.55) for (const [i, H] of HEROES.entries()) if ((s + i) % 3) bolt(ctx, i < 3 ? 130 : 170, 76, H[0], 96, s * 7 + i, '#4caf3f', '#f0ffd0');
  }
  const jump = ev === null || ev < 0.45 ? 0 : Math.sin(((ev - 0.45) / 0.55) * Math.PI);
  HEROES.forEach((H, i) => { const x = H[0] + (150 - H[0]) * jump * 0.42, y = 127 - jump * (34 + (i % 3) * 12); if (jump) glow(ctx, x, y - 14, 16, H[2], 0.1, 3); hero(ctx, Math.round(x), Math.round(y), H, t, i); });
  if (jump > 0.8) for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; line(ctx, 150 + Math.cos(a) * 14, 60 + Math.sin(a) * 10, 150 + Math.cos(a) * 60 * jump, 60 + Math.sin(a) * 38 * jump, i % 2 ? '#fff2c4' : '#ffdd8a', 2); }
}

export const FILMS = { residentEvil, inherit, doomsday };
