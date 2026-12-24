// The football field, once at night (14 March) and once in the sun (10 April).
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, blit, tone, rng } from '../birthday/px.js';
import { centre } from '../movies/font.js';
import { LINE, lightMap, multiply, halo, prop, box, homeBoard, crown } from './kit.js';

export const TURF = ['#1c4634', '#27583b', '#357046', '#458450', '#5a9a5a'];
const CHALK = ['#a9b8a4', '#cdd6c4', '#f1f2e4'];
const W = 640, TOP = 104;

/** Artificial grass: bands from the mower, short blades and black rubber crumbs. */
export function turf(p, w, y0, seed, bands = [0, 10, 24, 44, 72, 108, 160, 300]) {
  p.each(0, y0, w, 270 - y0, (x, y) => { const i = bands.findIndex((b) => y - y0 < b); return tone(TURF, (i % 2 ? 0.62 : 0.42) + Math.sin(x * 0.03 + y * 0.05) * 0.04, x, y, 0.9); });
  const r = rng(seed);
  for (let i = 0; i < w * 5; i++) { const y = y0 + Math.sqrt(r()) * (270 - y0), x = r() * w, k = r(); p.rect(x, y, 1, k > 0.5 && y > y0 + 40 ? 2 : 1, k > 0.72 ? TURF[4] : k > 0.12 ? TURF[1] : '#16241f'); }
}
/** Worn white line, wider the closer it is. */
function chalk(p, x0, y0, x1, y1, r) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n, th = Math.abs(x1 - x0) > Math.abs(y1 - y0) ? [1, 2 + Math.floor((y - TOP) / 50)] : [3 + Math.floor((y - TOP) / 50), 1]; for (let a = 0; a < th[0]; a++) for (let b = 0; b < th[1]; b++) if (r() > 0.07) p.px(x + a, y + b, CHALK[r() > 0.8 ? 0 : r() > 0.6 ? 1 : 2]); }
}

const floodlight = () => sprite(50, 108, (p) => {
  p.rect(23, 24, 4, 84, R.steel[1]); p.rect(23, 24, 1, 84, R.steel[3]); for (let y = 34; y < 106; y += 12) p.rect(22, y, 6, 1, R.steel[0]);
  p.rect(3, 2, 44, 22, R.steel[0]); for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { p.rect(5 + i * 10, 4 + j * 9, 9, 8, R.steel[2]); p.rect(6 + i * 10, 5 + j * 9, 7, 6, '#fff8d8'); p.rect(6 + i * 10, 5 + j * 9, 3, 2, '#ffffff'); } p.outline(LINE);
});
const goal = () => sprite(120, 66, (p) => {
  for (let i = 0; i <= 20; i++) p.line(6 + i * 5.4, 4, 16 + i * 4.4, 54, '#dfe6dc99'); for (let j = 0; j < 10; j++) p.rect(8 + j, 8 + j * 5, 104 - j * 2, 1, '#dfe6dc99');
  p.line(6, 4, 16, 54, R.steel[3]); p.line(114, 4, 104, 54, R.steel[3]); p.rect(16, 54, 89, 1, R.steel[3]);
  for (const x of [2, 114]) { p.rect(x - 1, 1, 6, 65, LINE); p.rect(x, 2, 4, 63, '#f5f7f4'); p.rect(x + 3, 2, 1, 63, R.steel[3]); } p.rect(1, 0, 118, 6, LINE); p.rect(2, 1, 116, 4, '#f5f7f4'); p.rect(2, 4, 116, 1, R.steel[3]);
});
const dugout = () => sprite(112, 60, (p) => {
  p.each(4, 6, 104, 42, (x, y) => tone(['#7fa6b5', '#a5c7cd', '#cfe3df'], 0.8 - y / 80 + ((x + y) % 34 < 7 ? 0.35 : 0), x, y)); for (const x of [2, 54, 106]) { p.rect(x, 4, 4, 54, R.blue[2]); p.rect(x, 4, 1, 54, R.blue[4]); }
  p.rect(0, 0, 112, 7, R.blue[2]); p.rect(0, 0, 112, 2, R.blue[4]); p.rect(0, 6, 112, 1, R.blue[0]);
  p.rect(6, 36, 100, 7, R.wood[4]); p.rect(6, 36, 100, 1, R.wood[6]); p.rect(6, 42, 100, 2, R.wood[1]); for (const x of [14, 52, 92]) p.rect(x, 44, 4, 14, R.steel[1]);
  // a sports bag and two bottles wait on the bench
  p.ball(28, 30, 14, 7, R.ink.concat('#8b7d92'), 0.5, 0.1); p.rect(15, 29, 27, 2, R.red[3]); p.curve(20, 25, 28, 14, 36, 25, R.ink[1], 1);
  for (const [x, c] of [[72, '#8cabd3'], [80, '#f6b5b0']]) { p.rect(x, 24, 5, 12, c); p.rect(x, 24, 1, 12, '#fffaf0'); p.rect(x + 1, 21, 3, 3, R.steel[5]); } p.outline(LINE);
});
const board = (date, night) => sprite(96, 44, (p) => {
  for (const x of [14, 78]) p.rect(x, 32, 4, 12, R.steel[1]); box(p, 0, 0, 96, 34, ['#0e0c16', '#1b1925', '#2b2937', '#454354'], 1); p.rect(4, 4, 88, 26, '#12101a');
  centre(p.ctx, date, 48, 7, night ? '#ffb45a' : '#f3bd58', 2); for (let y = 5; y < 23; y += 2) p.rect(5, y, 86, 1, 'rgba(18,16,26,.25)'); for (let i = 0; i < 7; i++) p.rect(27 + i * 6, 25, 3, 2, i % 2 ? '#e88b92' : '#8bba6e');
});
export const ball = (r) => sprite(r * 2 + 3, r * 2 + 3, (p) => {
  const c = r + 1; p.ball(c, c, r, r, ['#8b8da0', '#bcc1cb', '#e4e8e8', '#ffffff'], 0.5, 0.15);
  for (const [a, b] of [[0, 0], [0.75, -0.3], [-0.7, -0.45], [0.5, 0.72], [-0.55, 0.65], [0.05, -0.88]]) p.ell(c + a * r, c + b * r, r * 0.25, r * 0.23, (x, y) => (Math.hypot(x - c, y - c) < r ? R.ink[1] : null)); p.outline(LINE);
});
export const slide = (s = 1) => sprite(16 * s, 30 * s, (p) => { // one black rubber slide seen from above
  const K = ['#17151d', '#24222b', '#34323c', '#494651', '#625e6a'];
  p.ell(8 * s, 9 * s, 6 * s, 7.5 * s, (x, y) => tone(K, 0.5 - x / (60 * s), x, y)); p.ell(8 * s, 20 * s, 5 * s, 8 * s, (x, y) => tone(K, 0.72 - (x - 8 * s) / (22 * s), x, y)); p.ell(8 * s, 19 * s, 3.4 * s, 6 * s, K[1]);
  p.each(1 * s, 6 * s, 14 * s, 9 * s, (x, y) => tone(K, 0.95 - x / (20 * s) - ((y / s | 0) % 3 === 0 ? 0.25 : 0), x, y)); p.outline('#0d0b12');
});
/** Quarter turn, so no pixel is blended. */
export const turn = (img) => sprite(img.height, img.width, (p) => { p.ctx.translate(img.height, 0); p.ctx.rotate(Math.PI / 2); p.ctx.drawImage(img, 0, 0); });
export const powerbank = (s = 1) => sprite(34 * s, 30 * s, (p) => { // pink power bank, white cable and a car key
  const C = ['#b88f9c', '#dcb9c2', '#f3dbe0', '#fff1f2'];
  p.each(4 * s, 3 * s, 15 * s, 21 * s, (x, y) => { const cx = Math.min(x - 4 * s, 19 * s - 1 - x), cy = Math.min(y - 3 * s, 24 * s - 1 - y); return cx + cy < 2 * s ? null : tone(C, 1 - (x - 4 * s) / (22 * s) - (y - 3 * s) / (70 * s), x, y); });
  p.rect(9 * s, 5 * s, 5 * s, 2 * s, '#ffffff'); p.curve(14 * s, 7 * s, 32 * s, 8 * s, 24 * s, 21 * s, '#fffaf0', s); p.curve(24 * s, 21 * s, 21 * s, 27 * s, 17 * s, 20 * s, '#e4dce0', s);
  p.each(20 * s, 19 * s, 12 * s, 7 * s, (x, y) => tone(['#14121a', '#262430', '#3d3a48'], 0.9 - (x - 20 * s) / (18 * s), x, y)); p.rect(23 * s, 21 * s, 5 * s, Math.max(1, s), R.steel[4]); p.ell(18 * s, 24 * s, 3 * s, 3 * s, (x, y, a, b) => (a * a + b * b > 0.4 ? R.steel[3] : null)); p.outline(LINE);
});
export const shirt = (s = 1) => sprite(34 * s, 32 * s, (p) => { // blue and black football shirt on a hanger
  const B = ['#0b0d24', '#17205c', '#2a3fa8', '#5a78dc', '#a9bdf4'], K = ['#0c0b14', '#181722', '#2a2836'];
  p.each(1 * s, 6 * s, 32 * s, 25 * s, (x, y) => {
    const u = x / s - 17, v = y / s - 6, body = Math.abs(u) < 9.5 && v < 25, arm = Math.abs(u) < 16 && v > Math.abs(u) * 0.35 - 3.5 && v < 15 - (16 - Math.abs(u)) * 0.3;
    if (!body && !arm) return null; if (v < 3 && Math.abs(u) < 3.5) return null;
    if (Math.abs(u) > 8) return tone(K, 0.7 - u * 0.02, x, y);
    return tone(B, 0.42 + Math.sin(u * 1.35 + Math.sin(v * 0.7) * 0.8) * 0.32 - v * 0.008, x, y, 0.8);
  });
  p.rect(20 * s, 11 * s, 3 * s, 4 * s, R.red[2]); p.rect(20 * s, 11 * s, 3 * s, s, R.gold[3]); for (let i = 0; i < 5; i++) p.rect((11 + i * 2.4) * s, (19 + Math.sin(i * 2)) * s, 1.6 * s, 2 * s, R.gold[2 + (i % 2)]);
  p.outline(LINE); p.curve(12 * s, 7 * s, 17 * s, 3 * s, 22 * s, 7 * s, R.steel[3], s); p.rect(17 * s, 1 * s, s, 4 * s, R.steel[3]);
});

/** Sky, trees and far things behind the fence. Used by the scenes too. */
export function backdrop(p, w, night, hor) {
  const r = rng(night ? 8 : 5);
  if (night) {
    p.each(0, 0, w, hor, (x, y) => tone(['#10122e', '#191b42', '#272653', '#3d3464', '#5d4672'], y / hor * 0.95, x, y, 1.1));
    for (let i = 0; i < w / 6; i++) { const x = r() * w, y = r() * hor * 0.6; p.rect(x, y, 1, 1, r() > 0.6 ? '#fff2c4' : '#9593c9'); }
    let x = 0; while (x < w) { const bw = 12 + r() * 20 | 0, bh = 10 + r() * 24 | 0; p.rect(x, hor - bh - 14, bw, bh + 14, '#1a1836'); for (let j = hor - bh - 11; j < hor - 6; j += 5) for (let i = x + 2; i < x + bw - 2; i += 4) if (r() > 0.68) p.rect(i, j, 2, 2, r() > 0.5 ? '#f3bd58' : '#d98a62'); x += bw; }
  } else {
    p.each(0, 0, w, hor, (x, y) => tone(['#6fa9d8', '#8dbfe2', '#aed4e9', '#d2e8ec', '#f0f3e4'], y / hor * 0.95, x, y, 1.1));
    for (const [x, y, k] of [[90, 26, 1.1], [300, 16, 0.8], [430, 34, 1.2], [590, 20, 0.9]]) if (x < w) for (const [a, b, s] of [[-20, 4, 8], [-8, 0, 12], [8, -2, 13], [22, 4, 9]]) p.ball(x + a * k, y + b * k, s * k, s * 0.55 * k, ['#b9d2e2', '#dbe8ec', '#f5f7f2', '#ffffff'], 0.8, 0.12);
  }
  const G = night ? ['#0e1a26', '#152631', '#1e343a', '#294643'] : R.green.slice(1, 6);
  for (let x = -6; x < w + 10; x += 26) crown(p, x + r() * 10, hor - 12 - r() * 6, 20, 13, G, 13, 60 + x, 7);
  p.rect(0, hor - 6, w, 8, G[0]);
}

function shell(night) {
  return sprite(W, 270, (p) => {
    backdrop(p, W, night, 88); turf(p, W, TOP - 8, 3); const r = rng(12);
    // fence
    const f = night ? '#6f86a0' : '#3f7d72';
    p.ctx.globalAlpha = 0.5; for (let x = 0; x < W; x++) for (let y = 50; y < 98; y++) if ((x + y) % 8 === 0 || (x - y + 800) % 8 === 0) p.px(x, y, f); p.ctx.globalAlpha = 1;
    for (let x = 2; x < W; x += 62) { p.rect(x, 46, 4, 53, LINE); p.rect(x + 1, 47, 2, 51, f); } p.rect(0, 48, W, 3, LINE); p.rect(0, 49, W, 1, f); p.rect(0, 97, W, 2, LINE);
    // gate, open to the path outside
    p.rect(34, 40, 46, 60, LINE); p.each(37, 43, 40, 56, (x, y) => tone(night ? ['#241f3c', '#4a3a55', '#8d6250', '#d9a868', '#ffe2a0'] : ['#5b9661', '#a9c78a', '#e8dcae', '#f5e9c6'], (y - 40) / 62, x, y)); p.rect(34, 40, 46, 3, f); p.draw(homeBoard(), 40, 24);
    p.rect(26, 44, 9, 55, LINE); for (let y = 46; y < 97; y += 4) p.rect(27, y, 7, 1, f);
    // the lines of the field
    chalk(p, 0, 112, W, 112, r); chalk(p, 212, 113, 176, 196, r); chalk(p, 448, 113, 484, 196, r); chalk(p, 176, 196, 487, 196, r); chalk(p, 262, 113, 250, 142, r); chalk(p, 398, 113, 410, 142, r); chalk(p, 250, 142, 413, 142, r); chalk(p, 594, 113, 634, 269, r);
    for (let a = 0.22; a < Math.PI - 0.2; a += 0.012) { const x = 330 + Math.cos(a) * 66, y = 190 + Math.sin(a) * 34; if (y > 198 && r() > 0.05) p.rect(x, y, 3, 3, CHALK[r() > 0.7 ? 1 : 2]); }
    p.ell(330, 168, 4, 2, CHALK[2]);
  });
}

const FLAG = (g, t) => { g.fillStyle = LINE; g.fillRect(596, 80, 3, 36); g.fillStyle = '#ffdd8a'; g.fillRect(597, 81, 1, 34); for (let i = 0; i < 12; i++) { const y = Math.round(81 + Math.sin(t * 4 - i * 0.5) * 1.2 + i * 0.2); g.fillStyle = LINE; g.fillRect(599 + i, y - 1, 1, 11 - i * 0.4 | 0); g.fillStyle = i % 5 === 4 ? R.red[2] : R.red[3]; g.fillRect(599 + i, y, 1, 9 - i * 0.4 | 0); } };

export function pitch(name, night, date) {
  let A = null;
  const bake = () => A || (A = {
    shell: shell(night), props: [prop(goal(), 270, 114, 0), prop(dugout(), 100, 122, 54), prop(board(date, night), 486, 96, 0), { baseY: 115, draw: FLAG }],
    lamp: floodlight(), halo: halo(60, '#fff2c4'), light: night ? lightMap(W, '#6a6a9a', [[330, 180, 260, '#8a8458'], [130, 60, 130, '#4a4634'], [560, 60, 130, '#4a4634'], [57, 92, 60, '#5a4428']]) : null,
  });
  return {
    name, width: W, preload: bake,
    FLOOR: { x: 8, y: 116, w: 624, h: 146 }, SPAWN: { x: 226, y: 226, dir: 'down', partner: { x: 252, y: 226, dir: 'down' } }, EXIT: { x: 36, y: 34, w: 42, h: 64 },
    COLLIDERS: [{ x: 100, y: 100, w: 112, h: 22 }, { x: 590, y: 108, w: 14, h: 9 }],
    get PROPS() { return bake().props; },
    draw(g, t = 0) {
      bake(); g.drawImage(A.shell, 0, 0); for (const x of [214, 420]) blit(g, A.lamp, x, -8);
      if (night) { g.fillStyle = '#fff2c4'; for (let i = 0; i < 18; i++) if (Math.sin(t * 1.4 + i * 2.1) > 0.6) g.fillRect((i * 97) % W, 6 + (i * 13) % 34, 1, 1); g.fillStyle = '#fff2c4'; for (let y = -9; y <= 9; y++) { const w = Math.round(Math.sqrt(81 - y * y)); g.fillRect(352 - w, 24 + y, w * 2, 1); } g.fillStyle = '#191b42'; for (let y = -8; y <= 8; y++) { const w = Math.round(Math.sqrt(64 - y * y)); g.fillRect(348 - w, 22 + y, w * 2, 1); } }
    },
    drawForeground(g, t = 0) {
      bake();
      if (night) {
        multiply(g, A.light); g.save(); g.globalCompositeOperation = 'lighter';
        for (const x of [239, 445]) { g.globalAlpha = 0.5; g.drawImage(A.halo, x - 60, -54); g.globalAlpha = 0.03; g.fillStyle = '#fff2c4'; for (let y = 16; y < 262; y += 1) { const w = 20 + (y - 16) * 0.55; g.fillRect(Math.round(x - w), y, Math.round(w * 2), 1); } }
        for (let i = 0; i < 16; i++) { const x = (i % 2 ? 239 : 445) + Math.sin(t * (1 + i % 3 * 0.4) + i * 2) * (16 + i * 2), y = 16 + Math.cos(t * 1.3 + i) * 14; g.globalAlpha = 0.7; g.fillRect(Math.round(x), Math.round(y), 1, 1); } g.restore();
      } else { g.save(); g.globalAlpha = 0.12; g.fillStyle = '#1b1f3f'; const x = ((t * 7) % 900) - 200; for (let y = 120; y < 262; y++) { const w = 90 * Math.sqrt(Math.max(0, 1 - ((y - 190) / 60) ** 2)); if (w > 1) g.fillRect(Math.round(x - w + Math.sin(y * 0.2) * 6), y, Math.round(w * 2), 1); } g.restore(); }
    },
  };
}
