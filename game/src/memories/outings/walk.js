// The brick path in the early morning, with stalls of folded lotus.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, blit, tone, rng } from '../birthday/px.js';
import { fill, smooth, limb } from '../trips/paint.js';
import { closeup } from '../gifts/closeup.js';
import { LINE, prop, box, homeBoard, crown, lightMap, multiply } from './kit.js';

export const PINK = ['#8f2f5c', '#bf4a78', '#df7299', '#f3a3bb', '#fbd0d8', '#fff0ee'], WHITE = ['#6f9160', '#a3bd82', '#cfdda9', '#eaf0d0', '#f9f9ea', '#ffffff'];
const LEAF = R.green, W = 640;

/** One lotus. open 0 is a bud, 1 is folded back into a flower. Drawn at (r*1.6, r*1.7) in a 3.2r square. */
export const lotus = (r, c, open = 1) => sprite(Math.ceil(r * 3.2), Math.ceil(r * 3.2), (p) => {
  const cx = r * 1.6, cy = r * 1.7, g = p.ctx;
  const petal = (a, len, wid, ox, oy, lift) => { const X = Math.cos(a), Y = Math.sin(a), q = (u, v) => [cx + ox + X * u * len - Y * v * wid, cy + oy + (Y * u * len + X * v * wid) * 0.86]; const pts = smooth([q(0, -0.45), q(0.5, -1), q(0.82, -0.55), q(1, 0), q(0.82, 0.55), q(0.5, 1), q(0, 0.45)], 4);
    fill(g, pts, c, (x, y) => { const u = ((x - cx - ox) * X + (y - cy - oy) * Y) / len; return lift + u * 0.42 - ((x - cx) + (y - cy)) / (r * 9); }, 0.8);
    const n = Math.ceil(len); for (let i = 0; i < n * 0.8; i++) { const [x, y] = q(i / n, 0); if (r > 9 || i % 2) p.px(x, y, c[1]); } };
  if (open < 0.5) { for (const [a, w, l] of [[-2.25, 0.5, 0.3], [-0.9, 0.5, 0.24], [-1.95, 0.55, 0.4], [-1.2, 0.55, 0.36], [-1.57, 0.6, 0.5]]) petal(a, r * 1.5, r * w, 0, r * 0.7, l - 0.12); p.ell(cx, cy + r * 0.85, r * 0.5, r * 0.28, LEAF[3]); }
  else {
    for (let i = 0; i < 7; i++) petal(i * 0.898 + 0.3, r * 1.2, r * 0.6, 0, 0, 0.14);
    for (let i = 0; i < 6; i++) petal(i * 1.047 + 0.1, r * 0.9, r * 0.5, 0, -r * 0.06, 0.3);
    for (let i = 0; i < 5; i++) petal(i * 1.257 + 0.5, r * 0.58, r * 0.36, 0, -r * 0.1, 0.44);
    p.ball(cx, cy - r * 0.12, r * 0.26, r * 0.22, [c[2], c[3], c[4], c[5]], 0.8); for (let i = 0; i < 7; i++) p.px(cx + Math.cos(i * 0.9) * r * 0.3, cy - r * 0.12 + Math.sin(i * 0.9) * r * 0.25, R.gold[3]);
  }
  p.outline();
});

/** A bouquet in clear wrap, 46 x 66. */
export const bouquet = (mix) => sprite(48, 68, (p) => {
  for (let i = 0; i < 6; i++) p.line(24 + (i - 2.5) * 2, 44, 24 - (i - 2.5) * 1.4, 65, LEAF[1 + i % 3], 2);
  p.each(1, 1, 46, 52, (x, y) => (Math.abs(x - 24) < 22 - Math.max(0, y - 22) * 0.55 && y > 2 + Math.abs(x - 24) * 0.12 ? 'rgba(219,233,232,.38)' : null));
  for (let i = 0; i < 9; i++) p.curve(24, 42, 14 + i * 2.6, 26, 5 + i * 4.8, 8 + (i % 2) * 5, LEAF[2 + i % 2], 1);
  const F = mix.map((c) => lotus(5.6, c, 1)); [[24, 13], [13, 19], [35, 19], [24, 25], [13, 32], [35, 32], [24, 37]].forEach(([x, y], i) => p.draw(F[i % F.length], x - 9, y - 10));
  p.line(3, 6, 13, 46, '#fffaf0'); p.line(5, 5, 11, 26, 'rgba(255,255,255,.7)'); p.line(44, 7, 35, 44, 'rgba(255,255,255,.75)'); p.rect(16, 48, 16, 4, '#dbe9e8'); p.rect(16, 48, 16, 1, '#fffaf0');
});

function brick(p, y0, y1, k0 = 1) {
  const B = ['#5b3b3c', '#7a4f48', '#8f6054', '#a37263', '#b88876'];
  p.each(0, y0, W, y1 - y0, (x, y) => { const bh = 9 * k0, bw = 22 * k0, v = y - y0, j = Math.floor(v / bh), a = x + (j % 2) * bw / 2 + j * 3; if (v % bh >= bh - k0 || a % bw >= bw - k0) return B[0]; const k = (Math.floor(a / bw) * 7 + j * 5) % 9; return tone(B.slice(1), 0.4 + k * 0.05 + (v % bh < k0 / 2 ? 0.25 : 0) + (k0 > 1 ? Math.sin(x * 0.9 + y * 1.7) * 0.05 : 0), x, y, 0.8); });
}
const shell = () => sprite(W, 270, (p) => {
  const r = rng(23); p.each(0, 0, W, 100, (x, y) => tone(['#9ec6df', '#c3dcdf', '#ecdfc6', '#f8e6c4'], y / 100, x, y, 1.1));
  for (let x = -10; x < W + 20; x += 30) crown(p, x + r() * 12, 62 - r() * 14, 26, 22, ['#5b8a6a', '#79a578', '#9dbf86', '#c0d59b'], 20, 80 + x, 8);
  // slatted white building
  p.rect(118, 34, 178, 64, LINE); p.each(119, 40, 176, 58, (x, y) => (x % 7 < 2 ? '#8d93a0' : tone(['#c3c8cc', '#dbe0e2', '#eff0ea'], 0.95 - (y - 40) / 90, x, y))); p.rect(112, 26, 190, 9, LINE); p.rect(113, 27, 188, 7, R.steel[3]); p.rect(113, 27, 188, 2, R.steel[5]); p.rect(186, 52, 42, 46, LINE); p.each(188, 54, 38, 44, (x, y) => tone(['#3c3b50', '#5b4a50', '#a5805e'], (y - 50) / 60, x, y)); p.rect(206, 54, 2, 44, R.steel[2]);
  // green railing with red flags
  for (let x = 304; x < W; x += 9) { p.rect(x, 60, 3, 40, '#1f3b3a'); p.rect(x, 60, 1, 40, '#3f7d6a'); } for (const y of [62, 92]) { p.rect(302, y, W, 4, '#1f3b3a'); p.rect(302, y, W, 1, '#5b9f86'); }
  // gravel by the wall, brick path, leaves along the edge
  p.each(0, 98, W, 26, (x, y) => tone(['#8e7f74', '#a99a8a', '#c1b3a0', '#d3c7b2'], 0.55 + Math.sin(x * 0.05 + y) * 0.08, x, y, 1.4)); p.rect(0, 97, W, 1, LINE); p.rect(0, 122, W, 7, LINE); for (let x = 0; x < W; x += 26) { p.rect(x + 1, 123, 24, 5, '#b2a898'); p.rect(x + 1, 123, 24, 1, '#dcd3c1'); }
  brick(p, 129, 240); p.rect(0, 239, W, 6, LINE); for (let x = -8; x < W; x += 26) { p.rect(x + 1, 240, 24, 4, '#b2a898'); p.rect(x + 1, 240, 24, 1, '#dcd3c1'); }
  p.each(0, 245, W, 25, (x, y) => tone(LEAF.slice(1, 5), 0.5 + Math.sin(x * 0.09 + y * 0.4) * 0.15, x, y, 1.6)); for (let i = 0; i < 900; i++) { const x = r() * W, y = 246 + r() * 22; p.line(x, y, x + (r() - 0.5) * 3, y - 4, LEAF[2 + (r() * 3 | 0)]); }
  for (let i = 0; i < 260; i++) { const x = r() * W, y = 100 + Math.pow(r(), 0.8) * 140; p.rect(x, y, 2 + r() * 2, 1, ['#d9963f', '#c9a04a', '#8a9a4c', '#a9654a'][r() * 4 | 0]); }
  // gate posts at the way home
  for (const x of [34, 78]) { box(p, x, 34, 9, 64, ['#8f8298', '#b7a9a6', '#dcd0c2', '#f1e8d8'], 2); p.rect(x - 2, 30, 13, 5, LINE); p.rect(x - 1, 31, 11, 3, '#f1e8d8'); } p.each(43, 38, 35, 60, (x, y) => tone(['#9dbf86', '#dfe3b0', '#fbeec8', '#fffaf0'], (y - 38) / 60, x, y)); p.draw(homeBoard(), 44, 26); p.each(38, 98, 46, 26, (x, y) => (Math.abs(x - 61) < 17 + (y - 98) * 0.2 ? tone(['#c9b99c', '#e3d6ba', '#f4ead0'], 0.6, x, y) : null));
});
const tree = (seed) => sprite(110, 176, (p) => { const T = ['#4a3436', '#6b4c46', '#8a6558', '#a9806c', '#c39c84']; limb(p.ctx, [[54, 172, 12], [52, 150, 8], [56, 90, 7], [52, 50, 5]], T); limb(p.ctx, [[55, 92, 5], [78, 62, 3.5], [88, 44, 2]], T, -0.1); limb(p.ctx, [[53, 80, 4], [30, 56, 3], [20, 40, 2]], T); for (let i = 0; i < 5; i++) p.line(48 + i * 3, 100 + i * 9, 49 + i * 3, 118 + i * 9, T[1]); crown(p, 54, 38, 44, 27, LEAF.slice(1), 74, seed, 9); p.outline(LINE); });
const pole = () => sprite(50, 128, (p) => { limb(p.ctx, [[42, 125, 4], [6, 2, 3]], ['#7d5a44', '#a37a58', '#c69c72', '#e2c096'], 0.05); for (const y of [28, 62, 96]) p.line(6 + y * 0.29, y, 14 + y * 0.29, y - 2, '#6b4636', 2); p.outline(LINE); });
const stall = () => sprite(150, 104, (p) => {
  for (const x of [8, 138]) { p.rect(x, 18, 4, 84, LINE); p.rect(x + 1, 18, 2, 83, R.steel[3]); } for (let i = 0; i < 10; i++) { const x = i * 15; p.each(x, 0, 15, 24, (a, b) => (b > 20 && Math.abs(a - x - 7) > 7 - (b - 20) * 1.6 ? null : tone(i % 2 ? PINK.slice(2, 6) : ['#d6c0b0', '#ebdcc8', '#f8efdf', '#fffaf0'], 0.95 - b / 34, a, b))); }
  p.rect(4, 66, 142, 34, LINE); p.each(5, 67, 140, 32, (x, y) => (y < 76 ? tone(R.wood.slice(3), 0.9 - (y - 67) / 20, x, y) : tone(R.teal.slice(1, 5), 0.72 - (y - 76) / 60 + Math.sin(x * 0.5) * 0.14, x, y)));
  const b = [lotus(5, PINK, 0), lotus(5, WHITE, 0), lotus(5, PINK, 1), lotus(5, WHITE, 1)];
  [[12, 0, 2], [58, 1, 3], [104, 0, 3]].forEach(([x, m, n]) => { for (const [a, q, k] of [[-2, 34, m], [8, 28, n], [18, 33, m], [3, 40, n], [14, 41, n]]) { p.line(x + a + 8, q + 12, x + 16, 58, LEAF[3], 1); p.draw(b[k], x + a, q); } p.each(x + 3, 54, 27, 18, (a, y) => (Math.abs(a - x - 16) > 13 - (y - 54) * 0.2 ? null : tone(R.steel.slice(1), 0.95 - (a - x) / 34, a, y))); p.rect(x + 3, 54, 27, 1, R.steel[5]); p.rect(x + 3, 71, 27, 1, LINE); });
  p.outline(LINE);
});
const bench = () => sprite(104, 36, (p) => { const S = ['#6f6470', '#978c90', '#bcb1aa', '#d9cfc2', '#eee6d8']; for (const x of [10, 78]) { p.rect(x, 15, 16, 20, LINE); p.each(x + 1, 16, 14, 18, (a, y) => tone(S, 0.6 - (a - x) / 40, a, y)); } p.rect(0, 0, 104, 18, LINE); p.each(1, 1, 102, 11, (x, y) => tone(S.slice(1), 0.8 + Math.sin(x * 1.7 + y * 2.3) * 0.08, x, y, 1)); p.rect(1, 12, 102, 5, S[1]); p.rect(1, 12, 102, 1, S[2]); });

let A = null;
const bake = () => A || (A = { shell: shell(), hang: [lotus(6, PINK, 1), lotus(5, PINK, 0)], light: lightMap(W, '#d6ccd8', [[90, 60, 240, '#403420'], [330, 160, 240, '#38301c'], [560, 90, 200, '#30281a']]),
  props: [prop(tree(5), 86, 128, 16), prop(stall(), 318, 136, 70), prop(pole(), 268, 160, 0), prop(bench(), 178, 180, 50), prop(tree(12), 520, 134, 16), prop(sprite(70, 40, (p) => { crown(p, 35, 24, 28, 12, LEAF.slice(1), 40, 3, 6); const r = rng(2); for (let i = 0; i < 9; i++) { const x = 10 + r() * 48, y = 12 + r() * 18; p.ell(x, y, 2, 2, PINK[4]); p.px(x, y, R.gold[4]); } p.outline(LINE); }), 566, 262, 0)] });
export const place = {
  name: 'ทางเดินอิฐยามเช้า', width: W, preload: bake, FLOOR: { x: 10, y: 128, w: 620, h: 110 }, SPAWN: { x: 212, y: 212, dir: 'down', partner: { x: 238, y: 212, dir: 'down' } }, EXIT: { x: 38, y: 34, w: 46, h: 86 },
  COLLIDERS: [{ x: 128, y: 118, w: 26, h: 12 }, { x: 318, y: 118, w: 150, h: 20 }, { x: 302, y: 152, w: 14, h: 9 }, { x: 178, y: 160, w: 104, h: 20 }, { x: 562, y: 122, w: 26, h: 14 }],
  get PROPS() { return bake().props; },
  draw(g, t = 0) {
    const a = bake(); g.drawImage(a.shell, 0, 0);
    for (let i = 0; i < 9; i++) { const x = 318 + i * 36, s = Math.round(Math.sin(t * 2 + i)); g.fillStyle = LINE; g.fillRect(x, 66, 11, 12); g.fillStyle = i % 2 ? R.gold[3] : R.red[3]; g.fillRect(x + 1, 67, 9, 9 + s); }
  },
  drawForeground(g, t = 0) {
    const a = bake(), y = (x) => 14 + Math.sin(((x - 90) % 180) / 180 * Math.PI) * 16; // a string of paper lotus overhead
    g.fillStyle = LINE; for (let x = 90; x < W; x++) g.fillRect(x, Math.round(y(x)), 1, 1);
    for (let i = 0; i < 12; i++) { const x = 122 + i * 44; blit(g, a.hang[i % 2], x - a.hang[i % 2].width / 2 + Math.sin(t * 1.2 + i) * 1.4, y(x)); }
    multiply(g, a.light); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ffe2a0'; g.globalAlpha = 0.07;
    for (const [x0, w] of [[150, 26], [196, 12], [420, 34], [474, 14], [600, 22]]) for (let v = 30; v < 240; v++) g.fillRect(Math.round(x0 - (v - 30) * 0.5), v, w + Math.round(v * 0.05), 1); g.restore();
    for (let i = 0; i < 16; i++) { const k = (t * (0.05 + (i % 4) * 0.012) + i * 0.137) % 1, x = ((i * 97 + Math.sin(k * 9 + i) * 16 + k * 60) % W); g.fillStyle = ['#d9963f', '#f3bd58', '#8bba6e'][i % 3]; g.globalAlpha = k > 0.9 ? (1 - k) * 10 : 1; g.fillRect(Math.round(x), Math.round(20 + k * 210), Math.sin(k * 40 + i) > 0 ? 3 : 1, 2); } g.globalAlpha = 1;
  },
};

/* ---- close-up: fold the petals of both bouquets ---- */
const SPOTS = [['p1', 84, 82, 25, PINK], ['p2', 152, 92, 24, WHITE], ['p3', 112, 142, 27, PINK], ['w1', 334, 58, 25, WHITE], ['w2', 386, 104, 25, WHITE], ['w3', 316, 130, 27, WHITE]];
const EXTRA = [[62, 126, 19, PINK], [122, 46, 20, PINK], [162, 144, 20, PINK], [118, 96, 18, WHITE], [286, 86, 20, WHITE], [366, 150, 20, WHITE], [382, 58, 18, WHITE], [342, 98, 18, WHITE]];
let S = null;
const close = () => S || (S = {
  bg: sprite(480, 270, (p) => { brick(p, 0, 270, 3); const f = rng(6); for (let i = 0; i < 46; i++) p.ell(f() * 480, f() * 270, 3 + f() * 4, 1.6, ['#d9963f', '#c9a04a', '#8a9a4c'][i % 3]); p.ctx.fillStyle = 'rgba(40,20,40,.34)'; p.ctx.fillRect(0, 0, 480, 270);
    for (const [cx, dir, seed] of [[118, 1, 5], [342, -1, 8]]) {
      for (let i = 0; i < 9; i++) limb(p.ctx, [[cx + (i - 4) * 5, 170, 3], [cx + dir * 14 + (4 - i) * 3, 214, 3], [cx + dir * 22 + (4 - i) * 6, 275, 3]], LEAF.slice(1, 5), (i % 3) * 0.1 - 0.1);
      const wrap = smooth([[cx - 86, 44], [cx - 40, 12], [cx + 40, 14], [cx + 88, 42], [cx + 70, 140], [cx + 34 + dir * 8, 206], [cx - 14 + dir * 8, 206], [cx - 68, 144]], 5); p.ctx.globalAlpha = 0.42; fill(p.ctx, wrap, ['#8fa9b4', '#b9ccd0', '#e3ecea'], (x, y) => 0.6 + Math.sin(x * 0.07 - y * 0.05) * 0.3, 0.8); p.ctx.globalAlpha = 1;
      const r = rng(seed); for (let i = 0; i < 26; i++) { const a = r() * 6.28, x = cx + Math.cos(a) * 56, y = 100 + Math.sin(a) * 52; p.curve(cx, 130, (cx + x) / 2, y - 6, x, y, LEAF[2 + i % 3], 3); }
    }
    for (const [x, y, r, c] of EXTRA) p.draw(lotus(r, c, 1), x - r * 1.6, y - r * 1.7);
  }),
  shine: sprite(480, 270, (p) => { for (const cx of [118, 342]) { p.curve(cx - 82, 46, cx - 72, 120, cx - 28, 196, 'rgba(255,255,255,.75)', 2); p.curve(cx - 72, 44, cx - 64, 90, cx - 50, 124, 'rgba(255,255,255,.4)', 3); p.curve(cx + 82, 46, cx + 68, 130, cx + 38, 190, 'rgba(255,255,255,.55)', 2); p.line(cx - 78, 42, cx - 34, 18, 'rgba(255,255,255,.6)', 1); const r = rng(cx); for (let i = 0; i < 26; i++) p.px(cx - 70 + r() * 140, 30 + r() * 150, '#ffffff'); for (let i = 0; i < 5; i++) p.rect(cx - 22 + i, 202 + i, 62, 1, i ? '#c4dbec' : '#fffaf0'); } }),
  flowers: SPOTS.map(([, , , r, c]) => [lotus(r, c, 0), lotus(r * 0.86, c, 1), lotus(r, c, 1)]), light: lightMap(480, '#d8ced6', [[180, 60, 300, '#3c321e']]),
});
export const lotusScene = closeup({
  parts: SPOTS.map(([id, x, y, r]) => ({ id, x: x - r, y: y - r, w: r * 2, h: r * 2 })), start: 'แตะดอกตูม แล้วช่วยกันพับกลีบบัว', finale: 'พับครบแล้ว ได้ช่อดอกบัวคนละช่อ', tint: PINK[2],
  enter(st) { close(); st.k = {}; }, update(st, dt) { for (const id in st.k) st.k[id] += dt; },
  tap(id, st, fx, api) { const [, x, y, , c] = SPOTS.find((s) => s[0] === id), again = id in st.k; st.k[id] = again ? 0.12 : 0; api.sfx(again ? 'pop' : 'sparkle'); fx.sparks(x, y, 14, c.slice(3), 80); fx.hearts(x, y - 14, 2); return again ? 'ดอกนี้พับสวยแล้ว' : c === PINK ? 'พับกลีบสีชมพูเข้าไปทีละชั้น' : 'กลีบสีขาวอมเขียว ค่อยๆ พับนะ'; },
  draw(g, st) {
    const a = close(); g.drawImage(a.bg, 0, 0);
    SPOTS.forEach(([id, x, y, r], i) => { const k = st.k[id], im = a.flowers[i][k === undefined ? 0 : k < 0.18 ? 1 : 2]; blit(g, im, x - im.width / 2, y - im.height / 2 + (k === undefined ? Math.sin(st.t * 1.6 + i) * 1.2 : 0)); });
    g.drawImage(a.shine, 0, 0); multiply(g, a.light);
  },
});
