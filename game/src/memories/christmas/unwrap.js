// The gift he got: a white earbuds box tied with a sheer burgundy ribbon.
import { C, R, P, box, line, ellipse, poly, glow, art, heart, bake } from './px.js';
import { drawBackdrop } from './scene.js';
import { setMusic, duck } from '../../core/audio.js';
import { PAL } from '../../art/palette.js';

const W0 = '#aeb0bd', W1 = '#cfd1da', W2 = '#e6e7ec', W3 = '#f6f6f8', W4 = '#ffffff';
const EDGE = '#4c0f26', SILK = '#8b2547', SHEEN = '#c0587a';
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };

/* ---- in the room: the box on a little stool, 38x46 ---- */
let small;
export function drawRibbonBox(ctx, x, y, t) {
  small ||= bake(38, 46, (g) => {
    ellipse(g, 19, 43, 17, 2, PAL.shadow);
    for (const lx of [5, 29]) { R(g, lx, 34, 4, 11, C.ink); R(g, lx + 1, 34, 2, 10, C.w3); }
    R(g, 17, 34, 4, 9, C.ink); R(g, 18, 34, 2, 8, C.w1);
    ellipse(g, 19, 33, 17, 4, C.ink); ellipse(g, 19, 32, 17, 4, C.ink); ellipse(g, 19, 32, 16, 3, C.w3); ellipse(g, 18, 31, 14, 2, C.w5);
    // the box
    box(g, 6, 4, 26, 28, W3, W4, W1, C.ink); R(g, 7, 5, 24, 2, W4); R(g, 29, 7, 2, 24, W1);
    ellipse(g, 14, 13, 2, 2, W1); R(g, 14, 12, 1, 3, C.m1); ellipse(g, 25, 13, 2, 2, W1); R(g, 24, 12, 1, 3, C.m1);
    // ribbon: band, loops, tails
    poly(g, [[15, 5], [24, 5], [20, 18], [18, 18]], SILK); line(g, 15, 5, 18, 17, EDGE); line(g, 23, 5, 20, 17, EDGE);
    poly(g, [[18, 20], [20, 20], [22, 31], [15, 31]], SILK); line(g, 18, 20, 15, 30, EDGE); line(g, 20, 20, 22, 30, EDGE);
    const loop = (pts, hi) => { poly(g, pts, SILK); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; line(g, p[0], p[1], q[0], q[1], EDGE); }); line(g, ...hi, SHEEN); };
    loop([[18, 18], [4, 12], [2, 17], [3, 24], [12, 22]], [5, 15, 12, 18]);
    loop([[20, 18], [30, 10], [36, 12], [36, 21], [28, 21]], [26, 15, 33, 13]);
    loop([[20, 20], [27, 22], [35, 33], [30, 34]], [26, 24, 31, 31]);
    loop([[17, 20], [11, 24], [7, 33], [12, 31]], [13, 24, 10, 30]);
    R(g, 17, 17, 5, 5, EDGE); R(g, 18, 18, 2, 2, SHEEN);
  });
  ctx.drawImage(small, x, y);
  if (Math.sin(t * 2.3) > 0.6) P(ctx, x + 33, y + 14, C.i3);
}

/* ---- large pieces ---- */
const K = [244, 185]; // the knot
const BX = 179, BY = 113, BS = 120;

function bud(ctx, x, y, m, print) {
  // (x, y) is the middle of the round head; m mirrors it
  const o = print ? W1 : C.m2, a = print ? W2 : W3;
  const X = (d, w) => (m > 0 ? x + d : x - d - w + 1);
  R(ctx, X(-3, 8), y + 4, 8, 32, o); R(ctx, X(-2, 6), y + 4, 6, 31, a);
  R(ctx, X(-2, 2), y + 6, 2, 28, W4); R(ctx, X(3, 1), y + 6, 1, 28, W1);
  R(ctx, X(-1, 4), y + 34, 4, 1, W0);
  ellipse(ctx, x, y, 11, 10, o); ellipse(ctx, x, y, 10, 9, a); ellipse(ctx, x - 2, y - 2, 7, 6, W4);
  if (!print) ellipse(ctx, x + 3, y + 5, 5, 2, W2);
  R(ctx, X(-2, 4), y - 5, 4, 9, C.m1); R(ctx, X(-1, 2), y - 6, 2, 11, C.m1); P(ctx, X(-1, 1), y - 3, C.m3);
}

function boxFront(ctx, dy) {
  const x = BX, y = BY + dy;
  poly(ctx, [[x - 1, y], [x + 6, y - 9], [x + BS - 5, y - 9], [x + BS + 1, y]], C.ink);
  poly(ctx, [[x + 1, y], [x + 7, y - 8], [x + BS - 6, y - 8], [x + BS - 1, y]], W4);
  R(ctx, x - 1, y, BS + 2, BS, C.ink); R(ctx, x, y, BS, BS - 1, W3);
  R(ctx, x, y, BS, 1, W4); R(ctx, x, y, 2, BS - 1, W4); R(ctx, x + BS - 4, y, 4, BS - 1, W1); R(ctx, x, y + BS - 5, BS, 4, W2);
  for (let i = 0; i < 40; i++) P(ctx, x + BS - 5 - (i * 7) % 9, y + i * 3, W2);
  bud(ctx, 226, 162 + dy, 1, true); bud(ctx, 260, 164 + dy, -1, true);
}

function tray(ctx) {
  R(ctx, BX + 3, 184, BS - 6, 49, C.ink); R(ctx, BX + 4, 185, BS - 8, 24, W1); R(ctx, BX + 8, 188, BS - 16, 20, W2);
  round(ctx, 202, 191, 76, 30, 10, W0); R(ctx, 212, 191, 56, 1, C.m4);
}
function trayFront(ctx) {
  R(ctx, BX + 3, 204, BS - 6, 29, C.ink); R(ctx, BX + 4, 205, BS - 8, 27, W3); R(ctx, BX + 4, 205, BS - 8, 1, W4);
  R(ctx, BX + BS - 8, 205, 4, 27, W1); R(ctx, BX + 4, 228, BS - 8, 4, W2);
}

function round(ctx, x, y, w, h, r, col) {
  for (let j = 0; j < h; j++) {
    const d = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0;
    const k = Math.round(r - Math.sqrt(Math.max(0, r * r - d * d)));
    R(ctx, x + k, y + j, w - k * 2, 1, col);
  }
}

// case: (cx, top) with the lid opened by o, buds lifted by b
export function chargingCase(ctx, cx, top, o, b, t, play) {
  const x = cx - 36, seam = top + 19;
  if (o > 0) { // lid tipped back, its hollow inside showing
    const h = Math.round(21 + o * 5), y = Math.round(seam - 1 - h * (0.35 + 0.65 * o));
    round(ctx, x, y, 72, seam - y + 20, 13, C.ink); round(ctx, x + 1, y + 1, 70, seam - y + 18, 12, W2);
    round(ctx, x + 6, y + 5, 60, seam - y + 10, 9, W1); R(ctx, x + 12, y + 5, 48, 1, W0);
    R(ctx, x + 1, seam - 1, 70, 3, W0); R(ctx, x + 10, seam - 1, 52, 3, C.m3);
  }
  if (o > 0.5) {
    const lift = Math.round(b * 47), bob = play ? Math.round(Math.sin(t * 5) * 2) : 0;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 480, seam + 2); ctx.clip();
    const spread = Math.round(b * 14);
    if (play) for (const q of [-1, 1]) glow(ctx, cx + q * (14 + spread), seam - lift + 10, 26, C.y1, 0.05, 3);
    bud(ctx, cx - 14 - spread, seam + 6 - lift + bob, 1, false); bud(ctx, cx + 14 + spread, seam + 6 - lift - bob, -1, false);
    ctx.restore();
  }
  const y0 = o > 0 ? seam : top;
  if (o > 0) {
    R(ctx, x, seam, 72, 24, C.ink); round(ctx, x, seam + 10, 72, 30, 14, C.ink);
    R(ctx, x + 1, seam + 1, 70, 23, W3); round(ctx, x + 1, seam + 10, 70, 29, 13, W3); R(ctx, x + 1, seam + 1, 70, 1, W4);
  } else {
    round(ctx, x, top, 72, 59, 14, C.ink); round(ctx, x + 1, top + 1, 70, 57, 13, W3);
    R(ctx, x + 14, top + 2, 40, 2, W4); R(ctx, x + 1, seam, 70, 1, W0); R(ctx, x + 1, seam + 1, 70, 1, W4);
  }
  R(ctx, x + 2, y0 + 14, 2, 20, W4); R(ctx, x + 67, y0 + 10, 3, 18, W1); R(ctx, x + 16, seam + 36, 40, 2, W1);
  const on = o > 0 || Math.sin(t * 3) > 0;
  R(ctx, cx - 1, seam + 9, 3, 2, on ? C.g4 : W1); if (on) glow(ctx, cx, seam + 10, 5, C.g4, 0.1, 2);
}

// Sheer cloth: see-through fill, woven glints, solid stitched edge.
function silk(ctx, pts, alpha, open = []) {
  const base = ctx.globalAlpha;
  ctx.globalAlpha = base * alpha; poly(ctx, pts, SILK); ctx.globalAlpha = base;
  pts.forEach((p, i) => { if (!open.includes(i)) { const q = pts[(i + 1) % pts.length]; line(ctx, p[0], p[1], q[0], q[1], EDGE, 2); } });
}
function ribbon(ctx, u, t) {
  const k = 1 - ease(u / 0.6), fall = ease((u - 0.55) / 0.45), sway = Math.sin(t * 1.6) * 1.5;
  const pt = (list, s = 1, w = 0) => list.map(([x, y]) => [K[0] + x * s + w * Math.abs(x) / 60, K[1] + y * s + fall * 60 + w * Math.abs(x) / 90]);
  ctx.save(); ctx.globalAlpha = 1 - fall;
  // band over the box
  silk(ctx, pt([[-22, -72], [21, -72], [6, -10], [-2, -10]]), 0.62, [0]);
  silk(ctx, pt([[14, -72], [21, -72], [6, -10], [2, -10]]), 0.35, [0, 1, 2, 3]);
  silk(ctx, pt([[-4, 6], [2, 6], [7, 46], [-25, 46]]), 0.7, [2]);
  // tails
  const L = 1 + u * 0.15;
  silk(ctx, pt([[7, 5], [28, 11], [56, 18], [89, 46], [116, 72], [98, 78], [66, 68], [42, 44], [30, 26]], L, sway), 0.55);
  silk(ctx, pt([[-12, 6], [-44, 24], [-53, 34], [-62, 60], [-54, 76], [-19, 60], [-28, 48], [-44, 54], [-40, 38]], L, sway), 0.62);
  if (k > 0.03) {
    // loops
    silk(ctx, pt([[-53, 26], [-90, 32], [-101, 48], [-86, 61], [-62, 58]], k, sway), 0.5);
    silk(ctx, pt([[0, -1], [-16, -10], [-63, -22], [-84, -33], [-95, 3], [-91, 32], [-40, 21]], k, sway), 0.72);
    silk(ctx, pt([[0, 0], [-30, -6], [-86, 6], [-88, 26], [-40, 18]], k, sway), 0.45, [0, 1, 2, 3, 4]);
    silk(ctx, pt([[4, -9], [30, -22], [54, -40], [80, -47], [94, -43], [99, -3], [102, 15], [59, 17], [5, 5]], k, sway), 0.55);
    silk(ctx, pt([[4, -9], [56, -25], [60, 16], [5, 5]], k, sway), 0.65, [0, 2, 3]);
    silk(ctx, pt([[54, -40], [80, -47], [94, -43], [62, -33]], k, sway), 0.35);
    // folds catching the light
    const f = (a, b, c) => { const [p, q] = pt([a, b], k, sway); ctx.globalAlpha = 0.7 * (1 - fall); line(ctx, p[0], p[1], q[0], q[1], c); ctx.globalAlpha = 1 - fall; };
    f([-10, -3], [-70, -12], SHEEN); f([-14, 5], [-80, 18], EDGE); f([-24, 0], [-84, 2], EDGE); f([12, -6], [50, -18], SHEEN); f([12, 1], [54, 6], EDGE); f([66, -24], [94, -28], SHEEN); f([64, 8], [98, 6], SHEEN);
    const [x, y] = pt([[0, 0]])[0];
    box(ctx, Math.round(x) - 7, Math.round(y) - 8, 15, 15, '#641a37', SHEEN, EDGE, EDGE); line(ctx, x - 3, y - 5, x - 1, y + 4, EDGE); line(ctx, x + 3, y - 5, x + 3, y + 3, SHEEN);
  }
  for (let i = 0; i < 22; i++) { // shimmer in the weave
    if (Math.sin(t * 2.4 + i * 2.3) < 0.55 || k < 0.9) continue;
    const s = i % 2 ? 1 : -1; P(ctx, K[0] + s * (18 + (i * 37) % 68), K[1] - 12 + (i * 23) % 24, SHEEN);
  }
  ctx.restore();
  if (fall > 0) { // the ribbon, now lying on the table
    ctx.save(); ctx.globalAlpha = fall;
    silk(ctx, [[96, 246], [130, 238], [168, 244], [150, 254], [112, 256]], 0.9);
    silk(ctx, [[150, 247], [196, 251], [246, 245], [250, 252], [198, 260], [146, 255]], 0.85);
    silk(ctx, [[240, 247], [300, 254], [352, 243], [368, 250], [304, 263], [242, 254]], 0.85);
    ctx.globalAlpha = fall * 0.7; line(ctx, 112, 249, 148, 246, SHEEN); line(ctx, 160, 252, 230, 250, SHEEN); line(ctx, 262, 254, 340, 250, SHEEN);
    ctx.restore();
  }
}

/** The present on the table; untie, open and flip run 0 to 1, one after the other. */
export function drawUnwrap(ctx, t, { untie = 0, open = 0, flip = 0, play = false }) {
  drawBackdrop(ctx, t);
  ctx.globalAlpha = 0.35; ellipse(ctx, 240, 234, 74, 6, C.r0); ctx.globalAlpha = 1;
  if (open > 0) {
    tray(ctx);
    const rise = ease((open - 0.45) / 0.55) * 32;
    chargingCase(ctx, 240, Math.round(172 - rise + (flip > 0 ? Math.sin(t * 1.5) : 0)), ease(flip / 0.4), ease((flip - 0.4) / 0.6), t, play);
    trayFront(ctx);
  }
  if (open < 1) boxFront(ctx, -Math.round(ease(open) * 250));
  ribbon(ctx, open > 0 ? 1 : untie, t);
}

/* ---- the scene ---- */
const SAY = [
  'ของขวัญคริสต์มาสจากแฟน แตะเพื่อแก้โบว์',
  'แตะอีกทีเพื่อเปิดกล่อง',
  'เคสสีขาวอยู่ข้างใน แตะเพื่อเปิดฝา',
  'AirPods 5! แตะเพื่อลองฟังเพลง',
  'เพลงคริสต์มาสกำลังเล่นอยู่ แตะเพื่อหยุดหรือเล่นต่อ',
];
const TIME = [0, 1.5, 1.4, 1.5, 0.3]; // how long each step's movement takes
const st = { t: 0, step: 0, p: 1, tune: false, notes: [], next: 0 };
let api = null;

function setTune(on) { st.tune = on; setMusic(on ? 'musicbox' : 'christmas'); duck(!on); }
function next() {
  if (st.p < 1) return;
  if (st.step === 4) { setTune(!st.tune); return; }
  st.step++; st.p = 0;
  api?.caption?.(SAY[st.step]);
  api?.sfx?.([, 'pop', 'open', 'sparkle', 'win'][st.step]);
  if (st.step === 4) setTune(true);
}

export const unwrapScene = {
  enter(a) { api = a || null; Object.assign(st, { t: 0, step: 0, p: 1, tune: false, notes: [], next: 0 }); api?.caption?.(SAY[0]); },
  update(dt) {
    st.t += dt; if (st.step) st.p = Math.min(1, st.p + dt / TIME[st.step]);
    if (st.tune && (st.next -= dt) <= 0) {
      const s = Math.random() < 0.5 ? -1 : 1;
      st.notes.push({ x: 240 + s * (38 + Math.random() * 12), y: 140, vx: s * (6 + Math.random() * 22), k: Math.floor(Math.random() * 3), life: 3.2 }); st.next = 0.28;
    }
    for (const n of st.notes) { n.life -= dt; n.y -= dt * 30; n.x += n.vx * dt; }
    st.notes = st.notes.filter((n) => n.life > 0);
  },
  draw(ctx) {
    const { t, step, p } = st;
    const at = (n) => (step > n ? 1 : step === n ? p : 0);
    drawUnwrap(ctx, t, { untie: at(1), open: at(2), flip: at(3), play: st.tune });
    if (step === 0 && t % 2.4 < 0.5) { const n = t % 2.4 > 0.12 && t % 2.4 < 0.38 ? 3 : 1; R(ctx, 240 - n + 40, 160, n * 2 + 1, 1, C.y3); R(ctx, 280, 160 - n, 1, n * 2 + 1, C.y3); }
    for (const n of st.notes) {
      const x = Math.round(n.x + Math.sin(n.life * 4) * 3), y = Math.round(n.y);
      ctx.globalAlpha = Math.min(1, n.life);
      const shape = [heart, ['..##', '..#.#', '..#..', '###..', '###..'], ['.#####', '.#...#', '.#...#', '##..##', '##..##']][n.k];
      art(ctx, shape, x + 1, y + 1, C.ink); art(ctx, shape, x, y, [C.r4, C.y2, C.i2][n.k]);
      ctx.globalAlpha = 1;
    }
  },
  pointer(x, y, type = 'down') { if (type === 'down') next(); },
  key(e) { if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault?.(); next(); } },
  exit() { if (st.tune) setTune(false); api = null; st.notes = []; },
};
