// 15 November: crouching among the tulips to take their picture.
import { RAMP } from '../../art/palette.js';
import { makeCanvas, rng } from '../../art/draw.js';
import { R, P, line, ellipse, heart, art } from '../christmas/px.js';
import { fill, blob, limb, figure } from './paint.js';
import { stage, once } from './stage.js';

const LEAF = ['#1c3336', '#24493f', '#356b49', '#4f8f55', '#79b365', '#a8d07c'];
export const BLOOM = {
  white: ['#a9b5b0', '#cfd8cf', '#eef1e6', '#ffffff'], orange: ['#a8401f', '#d9622a', '#f58b36', '#ffc065'],
  purple: ['#6e2a6b', '#9c3f8c', '#c95fae', '#ec95cd'], yellow: ['#b0762a', '#e0a63a', '#f8cf57', '#fff0a0'],
};
/** One tulip; y is the ground, s the size of the flower. */
export function tulip(g, x, y, h, s, kind, r) {
  const c = BLOOM[kind], top = y - h, lean = (r() - 0.5) * s * 0.8;
  if (s < 5) {
    line(g, x, y, x + lean, top, LEAF[3]); line(g, x - 1, y, x - 2, y - h * 0.55, LEAF[2]); line(g, x + 1, y, x + 3, y - h * 0.5, LEAF[4]);
    const X = Math.round(x + lean), T = Math.round(top);
    R(g, X - 2, T - 2, 4, 4, c[2]); R(g, X - 2, T - 3, 1, 2, c[2]); R(g, X + 1, T - 3, 1, 2, c[1]); R(g, X, T - 3, 1, 1, c[3]); R(g, X - 2, T - 1, 1, 2, c[3]); R(g, X + 1, T - 1, 1, 3, c[1]); R(g, X - 1, T + 2, 3, 1, c[0]);
    return;
  }
  const leaf = (dx, dh, w) => fill(g, [[x, y], [x + dx * 0.5 - w, y - dh * 0.55], [x + dx, y - dh], [x + dx * 0.55 + w, y - dh * 0.4], [x + 2, y]], LEAF.slice(1), (px, py, u) => 0.85 - u * 0.5 - (py - y + dh) / dh * 0.25);
  leaf(-s * 1.1, h * 0.66, s * 0.22); leaf(s * 1.2, h * 0.56, s * 0.22);
  limb(g, [[x, y, 1.1], [x + lean, top, 1.1]], LEAF.slice(2, 5)); leaf(s * 0.4, h * 0.42, s * 0.2);
  const X = x + lean, a = s * 0.62;
  blob(g, [[X - a, top - s * 0.25], [X - a * 0.95, top - s], [X - a * 0.4, top - s * 0.85], [X, top - s * 1.12], [X + a * 0.4, top - s * 0.85], [X + a * 0.95, top - s], [X + a, top - s * 0.25], [X + a * 0.5, top + s * 0.18], [X - a * 0.5, top + s * 0.18]], c, (px, py) => 0.82 - ((px - X + a) / (2 * a)) * 0.45 + ((top - py) / s) * 0.16);
  line(g, X - a * 0.35, top - s * 0.7, X - a * 0.15, top, c[1]); line(g, X + a * 0.45, top - s * 0.7, X + a * 0.25, top, c[0]);
}

const DOME_SKY = ['#a9c3d0', '#c3d6de', '#dbe7ea', '#eef3f3'];
/** The lattice roof: triangles of glass between white bars. */
export function lattice(g, w, h) {
  fill(g, [[0, 0], [w, 0], [w, h], [0, h]], DOME_SKY, (x, y) => 0.3 + (y / h) * 0.6 + Math.sin(x * 0.02) * 0.1, 0.8);
  const bar = ['#7e8d98', '#f5f7f4'];
  for (let k = -h; k < w + h; k += 26) { for (const [a, b] of [[k, k + h * 0.9], [k + 26, k + 26 - h * 0.9]]) { line(g, a, h, b, 0, bar[0], 2); line(g, a, h - 1, b, -1, bar[1]); } }
  for (let y = 0; y < h; y += 14) { R(g, 0, y + 1, w, 1, bar[0]); R(g, 0, y, w, 1, bar[1]); }
}
/** Stone urn with a round green plant. */
export function urn(g, x, y, k, seed) {
  const r = rng(seed), S = ['#8d8b90', '#b4b1b0', '#d6d3cc', '#f0eee6'];
  fill(g, [[x - 7 * k, y - 14 * k], [x + 7 * k, y - 14 * k], [x + 6 * k, y - 7 * k], [x + 2 * k, y - 4 * k], [x + 5 * k, y], [x - 5 * k, y], [x - 2 * k, y - 4 * k], [x - 6 * k, y - 7 * k]], S, (a, b, u) => 0.9 - u * 0.6); R(g, x - 8 * k, y - 15 * k, 16 * k, 2, S[3]);
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.sqrt(r()), px = x + Math.cos(a) * d * 14 * k, py = y - 20 * k + Math.sin(a) * d * 8 * k, c = 1 + Math.floor(r() * 2 + (Math.sin(a) * d < 0 ? 1.6 : 0)); ellipse(g, px, py, 2.4 * k, 1.6 * k, LEAF[c]); P(g, px - 1, py - 1, LEAF[c + 1]); }
}

const strip = (paint, w = 520, h = 270) => { const [c, g] = makeCanvas(w, h); paint(g); return c; };
function rows(list, seed) {
  // each row is its own picture, so the wind can move them apart
  const r = rng(seed);
  return list.map(([y, h, s, gap, kind]) => strip((g) => { for (let x = -4; x < 520; x += gap) tulip(g, Math.round(x + (r() - 0.5) * gap * 0.7), Math.round(y + (r() - 0.5) * s), Math.round(h * (0.85 + r() * 0.3)), s, typeof kind === 'function' ? kind(x, r) : kind, r); }));
}

const PINK = ['#c98f92', '#e3b0ae', '#f3cfca', '#fce8e0', '#fffaf4'], WHITE = ['#9d9cab', '#bdbfca', '#dadde0', '#eff1ec', '#fffdf6'], HAIR = ['#120d14', '#1d151c', '#2c2027', '#432f34', '#604543'], HER = RAMP.skinHer;
function paintHer(g, aim) { // crouching, from behind; the ground is at y 150
  // sandals and shorts
  for (const x of [66, 98]) fill(g, [[x - 14, 141], [x + 12, 141], [x + 15, 150], [x - 16, 150]], ['#7a6250', '#a68b72', '#c9b094'], (a, b) => 0.9 - (b - 141) * 0.08);
  limb(g, [[68, 118, 9], [57, 131, 7.4], [64, 143, 5.6]], HER, -0.05); limb(g, [[102, 118, 9], [112, 130, 7.4], [105, 143, 5.6]], HER, -0.15);
  blob(g, [[64, 106], [84, 102], [106, 106], [112, 122], [107, 138], [86, 143], [64, 138], [58, 122]], WHITE, (x, y) => 0.85 - (x - 50) * 0.005 - (y - 98) * 0.004 + Math.sin(x * 0.22 + y * 0.1) * 0.08); line(g, 86, 106, 86, 144, WHITE[1]);
  // far arm holding the phone
  limb(g, [[50, 70, 7], [30, 86, 6], [22, 74 - aim, 5]], HER, 0.06); limb(g, [[22, 74 - aim, 5], [20, 62 - aim, 4.6]], HER, 0.08);
  R(g, 8, 42 - aim, 15, 25, '#1d1526'); R(g, 9, 43 - aim, 13, 23, '#2f2a3c'); R(g, 10, 45 - aim, 11, 18, '#4f8f55'); for (const [a, b] of [[12, 49], [17, 47], [15, 54], [19, 56], [11, 58]]) { R(g, a, b - aim, 2, 2, '#ffffff'); R(g, a, b + 2 - aim, 1, 3, '#a8d07c'); }
  for (let i = 0; i < 3; i++) limb(g, [[24, 52 + i * 5 - aim, 2.4], [20, 53 + i * 5 - aim, 2.2]], HER, 0.1);
  // blouse: pale pink check with a ruffle over the shoulders
  const plaid = (x, y) => 0.76 - ((x + (y >> 3)) % 12 < 2 ? 0.26 : 0) - ((y + (x >> 4)) % 11 < 2 ? 0.2 : 0) + Math.sin(x * 0.16 + y * 0.05) * 0.08 - (x - 46) * 0.0018;
  blob(g, [[56, 60], [70, 56], [96, 56], [108, 62], [110, 84], [118, 114], [102, 120], [84, 117], [66, 120], [52, 113], [58, 84]], PINK, plaid);
  limb(g, [[112, 72, 6.6], [122, 90, 5.6], [116, 106, 4.6]], HER, -0.08);
  blob(g, [[62, 48], [82, 46], [102, 48], [108, 62], [84, 70], [58, 62]], HER, (x, y) => 0.85 - (x - 58) * 0.006);
  // two wide ruffles over the arms, edged with lace
  for (const [pts, x0, x1] of [[[[60, 56], [70, 62], [74, 74], [62, 82], [44, 84], [38, 76], [46, 62]], 39, 73], [[[98, 60], [108, 56], [122, 62], [130, 76], [124, 84], [106, 82], [94, 74]], 95, 129]]) {
    blob(g, pts, PINK, (x, y) => plaid(x, y) + 0.08 + Math.sin(x * 0.9) * 0.16);
    for (let x = x0; x < x1; x += 3) { const u = (x - x0) / (x1 - x0), y = 77 + Math.sin(u * Math.PI) * 7; ellipse(g, x, y, 2, 1, '#ffffff'); P(g, x, y + 2, PINK[1]); }
  }
  for (let x = 66; x < 104; x += 3) R(g, x, 63 + Math.sin(((x - 66) / 38) * Math.PI) * 4, 2, 2, '#ffffff');
  // white bag on her elbow
  for (let i = 0; i <= 26; i++) { const u = i / 26; R(g, 30 + u * 20, 88 + Math.sin(u * Math.PI) * -12 + u * 4, 2, 2, WHITE[2]); }
  fill(g, [[24, 98], [52, 98], [56, 124], [20, 124]], WHITE, (x, y) => 0.95 - (y - 98) * 0.018 - (x - 24) * 0.006); R(g, 24, 105, 30, 1, WHITE[1]); R(g, 37, 103, 4, 5, '#d9b77a');
  // head and long hair, turned a little to the phone
  blob(g, [[62, 26], [70, 12], [84, 6], [98, 10], [107, 24], [109, 42], [116, 66], [118, 88], [110, 98], [102, 88], [96, 100], [88, 90], [82, 96], [76, 78], [68, 62], [62, 46]], HAIR, (x, y) => 0.52 + Math.sin(x * 0.42 - y * 0.12 + Math.sin(y * 0.06) * 2) * 0.27 - (x - 62) * 0.003);
  limb(g, [[63, 36, 2.6], [64, 40, 2.4]], HER);
}

const A = once(() => {
  const back = strip((g) => {
    lattice(g, 480, 52); R(g, 0, 50, 480, 7, '#eef1ee'); R(g, 0, 56, 480, 2, '#9aa5a8');
    fill(g, [[0, 58], [480, 58], [480, 110], [0, 110]], LEAF.slice(0, 5), (x, y) => 0.45 + Math.sin(x * 0.5 + Math.sin(y * 0.7) * 2) * 0.22 + Math.sin(y * 0.9 + x * 0.13) * 0.18, 1);
    for (const x of [92, 390]) { fill(g, [[x, 40], [x + 30, 40], [x + 30, 112], [x, 112]], ['#12332b', '#1b4a3b', '#2a6850', '#3f8a68'], (a, b, u) => 0.85 - u * 0.75); ellipse(g, x + 15, 40, 15, 3, '#4f9c78'); }
    urn(g, 60, 101, 1.4, 3); urn(g, 440, 101, 1.6, 7); urn(g, 250, 100, 1.2, 11);
    fill(g, [[0, 104], [480, 104], [480, 270], [0, 270]], LEAF.slice(0, 4), (x, y) => 0.5 + Math.sin(x * 0.7 + y) * 0.2 + Math.sin(x * 0.19 - y * 0.4) * 0.15, 1);
  }, 480);
  const front = strip((g) => {
    fill(g, [[96, 270], [128, 246], [190, 236], [262, 236], [322, 246], [352, 270]], ['#6d7078', '#868a90', '#9fa2a6', '#b6b8ba'], (x, y) => 0.5 + Math.sin(x * 1.7 + y * 2.3) * 0.12 + (y - 236) * 0.006, 0.9);
    const r = rng(8); // low hedge along the path
    for (let i = 0; i < 420; i++) { const side = r() > 0.5, x = side ? 340 + r() * 140 : r() * 118, y = 250 + r() * 20 - (side ? (x - 340) * 0.05 : (118 - x) * 0.05); const c = 1 + Math.floor(r() * 3); ellipse(g, x, y, 3, 2, LEAF[c]); P(g, x - 1, y - 1, LEAF[c + 1]); }
  }, 480);
  return {
    back, front,
    far: rows([[112, 10, 3, 5, 'purple'], [118, 10, 3, 5, 'purple'], [125, 12, 4, 5, 'purple'], [134, 13, 4, 6, 'orange'], [143, 15, 4, 6, 'orange'], [154, 17, 5, 9, (x, r) => (r() > 0.2 ? 'orange' : 'yellow')]], 5),
    near: rows([[172, 22, 7, 13, 'white'], [188, 26, 8, 14, 'white'], [208, 32, 10, 17, 'white'], [232, 38, 12, 20, 'white']], 9),
    side: strip((g) => { const r = rng(14); for (const [x, y] of [[10, 268], [40, 262], [70, 270], [98, 266], [372, 268], [398, 262], [428, 270], [458, 264]]) tulip(g, x, y, 48 + r() * 12, 15, 'white', r); }),
    her: [0, 3].map((a) => figure(140, 154, (g) => paintHer(g, a), '#1d1526')),
  };
});

const shotCanvas = once(() => makeCanvas(66, 40));
export const scene = stage({
  start: 'แปลงทิวลิปบานเต็มไปหมด กดที่มือถือเพื่อถ่ายรูปดอกไม้',
  finale: 'ถ่ายครบทุกสีแล้ว สวยทุกดอกเลย',
  spots: { phone: [166, 130, 52, 62], her: [214, 122, 84, 136], white: [310, 160, 150, 76], orange: [40, 120, 150, 32], purple: [120, 88, 240, 30], roof: [0, 0, 480, 56] },
  reset: () => ({ flash: 0, wind: 0, fly: [], shot: 0, drop: 0 }),
  press(st, id, fx) {
    const petals = (kind, x, y) => fx.drops(x, y, 16, BLOOM[kind].slice(1));
    if (id === 'phone') { st.flash = 1; st.snap = true; st.shot++; st.drop = 0; return ['แชะ! ได้รูปทิวลิปสีขาวแล้ว', 'sparkle']; }
    if (id === 'her') { fx.hearts(256, 130, 7); return ['นั่งยองๆ เล็งมุมอยู่ตั้งนาน', 'pop']; }
    if (id === 'white') { petals('white', 380, 180); st.wind = 1; return ['ทิวลิปสีขาว แถวหน้าสุดของแปลง', 'pop']; }
    if (id === 'orange') { petals('orange', 110, 130); st.wind = 1; return ['ทิวลิปสีส้ม', 'pop']; }
    if (id === 'purple') { st.fly = [0, 1, 2].map((i) => ({ x: 200 + i * 34, y: 100, p: i * 2 })); return ['ผีเสื้อบินขึ้นจากแปลงดอกสีม่วง', 'sparkle']; }
    return ['หลังคาโครงสามเหลี่ยม แสงลงมาเต็มสวน', 'blip'];
  },
  update(st, dt) {
    st.flash = Math.max(0, st.flash - dt * 1.4); st.wind = Math.max(0, st.wind - dt * 0.4); if (st.shot) st.drop = Math.min(1, st.drop + dt * 1.5);
    for (const f of st.fly) { f.x += dt * (18 + Math.sin(st.t * 2 + f.p) * 26); f.y -= dt * (7 + Math.sin(st.t * 3 + f.p) * 12); } st.fly = st.fly.filter((f) => f.x < 500 && f.y > -10);
  },
  draw(g, st) {
    const a = A(), t = st.t, sway = (i, k) => Math.round(Math.sin(t * (1 + st.wind) + i * 0.8) * k * (0.7 + st.wind * 1.6)) - 12;
    g.drawImage(a.back, 0, 0);
    a.far.forEach((c, i) => g.drawImage(c, sway(i, 0.8), 0)); a.near.forEach((c, i) => g.drawImage(c, sway(i + 2, 1.4), 0));
    if (st.snap) { st.snap = false; const [c, s] = shotCanvas(); s.imageSmoothingEnabled = false; s.drawImage(g.canvas, 330, 150, 132, 80, 0, 0, 66, 40); }
    g.drawImage(a.front, 0, 0);
    g.globalAlpha = 0.3; ellipse(g, 250, 257, 56, 5, '#1d1424'); g.globalAlpha = 1;
    g.drawImage(a.her[st.flash > 0.3 ? 1 : 0], 166, 108 + (Math.sin(t * 2) > 0.6 ? 1 : 0));
    g.drawImage(a.side, 0, 0);
    for (const f of st.fly) { const w = Math.abs(Math.sin(t * 14 + f.p)) * 3 + 1, x = Math.round(f.x), y = Math.round(f.y); R(g, x - w, y - 1, w, 3, '#fff2c4'); R(g, x + 1, y - 1, w, 3, '#ffdd8a'); R(g, x, y - 1, 1, 4, '#2e2036'); }
    if (st.shot) { const e = 1 - (1 - st.drop) ** 3, x = 392, y = Math.round(280 - e * 86); R(g, x + 2, y + 2, 76, 62, 'rgba(10,8,20,.4)'); R(g, x, y, 76, 62, '#1d1526'); R(g, x + 1, y + 1, 74, 60, '#fffaf0'); g.drawImage(shotCanvas()[0], x + 5, y + 5); art(g, heart, x + 35, y + 50, '#c95f73'); }
  },
});
