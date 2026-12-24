// On the road: the view over the dashboard. kind 'highway' is 1 May, 'morning' is the drive of 14 November.
import { makeCanvas, rng, bayer } from '../../art/draw.js';
import { R, P, line, ellipse, heart, art } from '../christmas/px.js';
import { fill, blob, limb, figure } from './paint.js';
import { stage, once, ease } from './stage.js';
import { kuromi } from './toys.js';

const HOR = 118, VX = 236, DASH = 168;
const DARK = ['#12121b', '#1b1c28', '#262936', '#343846', '#474c5b', '#5f6575'];
const TREE = ['#22423a', '#2f5a45', '#447a4e', '#68985a', '#92b56c'];
const SKIES = { day: ['#6b9fd0', '#82b2db', '#9cc5e4', '#bad7ea', '#d8e4ea', '#efe6e0'], morning: ['#74aed8', '#92c4e2', '#b3d8ea', '#d2e7ec', '#eef0e2', '#fdf0d2'], dusk: ['#46417f', '#73549a', '#b56f9f', '#ea8f86', '#fbb780', '#ffdc97'] };

function sky(ramp) {
  const [c, g] = makeCanvas(480, HOR + 2);
  for (let y = 0; y < HOR + 2; y++) for (let x = 0; x < 480; x++) P(g, x, y, ramp[Math.max(0, Math.min(5, Math.floor((y / HOR) * 6 + (bayer(x, y) - 0.5) * 0.9)))]);
  const r = rng(7);
  for (const [cx, cy, w] of [[90, 74, 60], [300, 84, 80], [410, 62, 50], [200, 98, 90]]) for (let i = 0; i < 16; i++) { const u = r() * 2 - 1, a = cx + u * w, b = cy - (1 - u * u) * 7 * r(), s = 5 + r() * 9; ellipse(g, a, b + 2, s * 1.5, s * 0.32, ramp[4]); ellipse(g, a, b, s * 1.3, s * 0.36, '#fffaf0'); }
  return c;
}
/** Where a thing beside the road sits: k runs from 0 at the horizon to 1 beside the car. */
const at = (k, side) => { const p = k * k * k * 0.97 + 0.012; return { p, x: VX + side * p * 330, y: HOR + p * 78 }; };

function cabin() {
  const [c, g] = makeCanvas(480, 270);
  // pillars and roof edge
  fill(g, [[0, 0], [34, 0], [0, 92]], DARK, (x, y) => 0.5 - x * 0.006); fill(g, [[0, 0], [480, 0], [480, 7], [0, 7]], DARK, () => 0.3); fill(g, [[480, 0], [452, 0], [480, 80]], DARK, () => 0.35);
  // dashboard: soft top, seam, vent
  fill(g, [[0, DASH + 4], [90, DASH - 3], [240, DASH - 6], [390, DASH - 3], [480, DASH + 4], [480, 270], [0, 270]], DARK, (x, y) => 0.74 - (y - DASH) * 0.0062 + Math.sin(x * 2.1 + y * 1.7) * 0.03 - Math.abs(x - 240) * 0.0005);
  for (let x = 0; x < 480; x++) { const y = DASH - 6 + ((x - 240) / 240) ** 2 * 10; P(g, x, y, DARK[5]); }
  R(g, 0, 211, 318, 1, DARK[0]); R(g, 0, 212, 318, 1, DARK[4]); fill(g, [[0, 218], [316, 218], [312, 240], [0, 244]], DARK, (x, y) => 0.24 - (y - 218) * 0.004); for (let y = 222; y < 240; y += 5) { R(g, 6, y, 302, 1, DARK[3]); R(g, 6, y + 1, 302, 1, DARK[0]); } R(g, 160, 217, 4, 26, DARK[3]); R(g, 0, 250, 480, 1, DARK[0]); R(g, 0, 251, 480, 1, DARK[3]);
  // screen housing
  fill(g, [[322, 174], [458, 170], [464, 176], [462, 256], [330, 258], [322, 250]], DARK, (x, y) => 0.2 + (y < 176 ? 0.4 : 0)); R(g, 446, 186, 3, 3, DARK[5]); R(g, 446, 200, 3, 3, DARK[5]); R(g, 446, 214, 3, 3, DARK[5]);
  return c;
}
const mirrorArt = () => figure(170, 58, (g) => {
  R(g, 80, 0, 10, 12, DARK[2]); fill(g, [[8, 10], [162, 8], [167, 16], [160, 44], [150, 50], [18, 50], [6, 42], [3, 16]], DARK, (x, y) => 0.75 - (y - 8) * 0.012);
  fill(g, [[11, 15], [158, 13], [161, 18], [154, 42], [147, 45], [21, 45], [12, 40], [8, 18]], ['#3c3b50', '#5b5e74', '#7d8a9c', '#a3b4c0'], (x, y) => 0.8 - (y - 13) * 0.015 + Math.sin((x + y) * 0.08) * 0.12);
});
const faces = () => figure(120, 32, (g) => { // the two of them in the mirror
  const pair = [[34, ['#cb8a62', '#e3ab7f', '#f2c79c'], '#1f1823'], [84, ['#e0a37c', '#f2c39b', '#fcdcb8'], '#2c2027']];
  pair.forEach(([x, skin, hair], i) => {
    ellipse(g, x, 15, i ? 15 : 13, 14, hair); fill(g, [[x - 9, 10], [x + 9, 10], [x + 9, 20], [x + 4, 28], [x - 4, 28], [x - 9, 20]], skin, (a) => 0.85 - (a - x + 9) * 0.02); fill(g, [[x - 11, 6], [x + 11, 6], [x + 9, 12], [x + 2, 10], [x - 5, 13], [x - 10, 12]], [hair], () => 0);
    for (const s of [-1, 1]) { R(g, x + s * 5 - 1, 17, 2, 3, '#1d1424'); if (!i) { R(g, x + s * 5 - 3, 15, 7, 1, '#85503f'); R(g, x + s * 5 - 3, 20, 7, 1, '#85503f'); } }
    line(g, x - 2, 24, x + 2, 24, '#a24b4b'); P(g, x - 3, 23, '#a24b4b'); P(g, x + 3, 23, '#a24b4b'); if (i) { R(g, x - 13, 14, 4, 18, hair); R(g, x + 10, 14, 4, 18, hair); R(g, x - 8, 22, 3, 1, '#f6b5b0'); R(g, x + 6, 22, 3, 1, '#f6b5b0'); }
  });
});
const A = once(() => ({ day: sky(SKIES.day), morning: sky(SKIES.morning), dusk: sky(SKIES.dusk), cabin: cabin(), mirror: mirrorArt(), faces: faces() }));

function tree(g, x, y, s, seed) {
  if (s < 1) { R(g, x - 1, y - 2, 3, 2, TREE[1]); return; }
  R(g, x - s * 0.1, y - s * 0.7, Math.max(1, s * 0.2), s * 0.7, '#5f3836');
  for (const [a, b, c, k] of [[0, -1.15, 0.62, 0], [-0.4, -0.9, 0.5, 1], [0.4, -0.95, 0.48, 1], [0, -1.35, 0.5, 2], [-0.25, -1.4, 0.3, 3], [0.18, -1.55, 0.2, 4]]) ellipse(g, x + a * s + ((seed * 7) % 5) * 0.03 * s, y + b * s, c * s, c * s * 0.75, TREE[k]);
}
function roadside(g, st, kind) {
  const t = st.dist, far = kind === 'highway' ? ['#7c9a72', '#93ad7c', '#a9be88'] : ['#4f8f55', '#68a55f', '#8bbd70'];
  // low hills, then grass and road
  for (let x = 0; x < 480; x++) { const h = 5 + Math.sin(x * 0.021) * 3 + Math.sin(x * 0.07 + 2) * 2; R(g, x, HOR - h, 1, h + 1, '#7fa08c'); if (x % 3 === 0) P(g, x, HOR - h, '#9dbb9c'); }
  for (let y = HOR; y < DASH + 8; y++) {
    const p = (y - HOR) / 78, z = 1 / (p + 0.035), band = Math.floor(z * 1.5 + t * 1.6) % 2;
    R(g, 0, y, 480, 1, far[band + (y > 140 ? 0 : 1)]);
    const w = 6 + p * 250; R(g, VX - w, y, w * 2, 1, band ? '#8e8b92' : '#89868e'); R(g, VX - w * 1.09, y, w * 0.09, 1, '#b8ab98'); R(g, VX + w, y, w * 0.09, 1, '#b8ab98');
    R(g, VX - w * 0.95, y, Math.max(1, w * 0.02), 1, '#f3bd58'); R(g, VX + w * 0.94, y, Math.max(1, w * 0.02), 1, '#f5f7f4');
    if (Math.floor(z * 1.1 + t * 1.6) % 2) for (const k of [-0.32, 0.3]) R(g, VX + w * k, y, Math.max(1, w * 0.022), 1, '#fffaf0');
  }
  // things coming past, far ones first
  const list = [];
  const every = (gap, side, make, off = 0) => { for (let i = 0; i < 6; i++) { const k = ((i * gap + off + t * 0.16) % (6 * gap)) / (6 * gap); list.push([k, () => make(at(k, side), i)]); } };
  every(1, -1.5, ({ x, y, p }, i) => tree(g, x, y, p * 62, i)); every(1, 1.55, ({ x, y, p }, i) => tree(g, x, y, p * 56, i + 3), 0.5);
  if (kind === 'highway') {
    every(1, 1.02, ({ x, y, p }) => { const w = Math.max(2, p * 58), h = Math.max(1, p * 24); for (let i = 0; i < 4; i++) R(g, x + (i * w) / 4, y - h, w / 4 + 1, h, i % 2 ? '#fffaf0' : '#d64c48'); R(g, x, y - 1, w, Math.max(1, h * 0.2), '#7d2138'); }, 0.3);
    every(1.5, -1.08, ({ x, y, p }) => { const h = p * 150, w = Math.max(1, p * 4); R(g, x, y - h, w, h, '#b2b9c2'); R(g, x, y - h, p * 40, w, '#b2b9c2'); R(g, x + p * 32, y - h + w, p * 14, w, '#fff2c4'); }, 0.2);
  } else every(1, -1.06, ({ x, y, p }, i) => { for (let j = 0; j < 3; j++) { const s = Math.max(1, p * 5); R(g, x - j * s * 2.4, y - s * (3 + (j % 2)), s, s, ['#f58b36', '#ffffff', '#c95fae'][(i + j) % 3]); R(g, x - j * s * 2.4, y - s * (2 + (j % 2)), Math.max(1, s * 0.4), s * 2, '#356b49'); } }, 0.4);
  // overhead sign
  const k = (t * 0.05 + 0.35) % 1, s = at(k, 0), w = s.p * 300 + 5, h = s.p * 70 + 1, top = s.y - s.p * 190 - 3;
  if (kind === 'highway' && k < 0.9) list.push([k, () => {
    const q = Math.max(1, s.p * 5); R(g, VX - w * 1.08, top, q, s.y - top, '#858b9c'); R(g, VX + w * 1.08, top, q, s.y - top, '#858b9c'); R(g, VX - w * 1.08, top + h * 0.4, w * 2.16, q, '#858b9c');
    for (const d of [-0.52, 0.52]) { R(g, VX + d * w - w * 0.38, top, w * 0.76, h, '#fffaf0'); R(g, VX + d * w - w * 0.38 + 1, top + 1, w * 0.76 - 2, h - 2, '#2f64b0'); if (h > 8) { R(g, VX + d * w - w * 0.26, top + h * 0.28, w * 0.4, Math.max(1, h * 0.12), '#fffaf0'); R(g, VX + d * w - w * 0.26, top + h * 0.56, w * 0.28, Math.max(1, h * 0.12), '#fffaf0'); } }
  }]);
  list.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  // a car ahead
  const cy = HOR + 13 + Math.sin(st.t * 0.4) * 3, cs = 1 + (cy - HOR) * 0.05, cx = Math.round(VX + 12 + Math.sin(st.t * 0.3) * 5); R(g, cx - 7 * cs, cy - 9 * cs, 14 * cs, 9 * cs, '#e3e7e6'); R(g, cx - 5 * cs, cy - 8 * cs, 10 * cs, 4 * cs, '#3c5288'); R(g, cx - 7 * cs, cy - 4 * cs, 3 * cs, 2, '#d64c48'); R(g, cx + 4 * cs, cy - 4 * cs, 3 * cs, 2, '#d64c48'); R(g, cx - 6 * cs, cy, 12 * cs, 1, '#46424e');
}
function gps(g, st) {
  const x = 332, y = 181, w = 106, h = 66; R(g, x - 2, y - 2, w + 4, h + 4, '#0e0c16'); R(g, x, y, w, h, '#e9ead9');
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const o = (st.dist * 5) % 40;
  if (st.map) { // the whole route
    R(g, x, y + 44, w, 22, '#a9cfe0'); limb(g, [[x + 18, y + 56, 2], [x + 36, y + 40, 2], [x + 58, y + 34, 2], [x + 88, y + 12, 2]], ['#2f64d0', '#4a86f0']); ellipse(g, x + 88, y + 12, 4, 4, '#d64c48'); ellipse(g, x + 88, y + 12, 1, 1, '#fffaf0'); const u = (st.t * 0.12) % 1; ellipse(g, x + 18 + u * 70, y + 56 - u * 44, 3, 3, '#fffaf0'); ellipse(g, x + 18 + u * 70, y + 56 - u * 44, 2, 2, '#2f64d0');
  } else {
    for (let i = -1; i < 4; i++) { line(g, x, y + i * 40 + o, x + w, y + i * 40 + o - 26, '#c9ccd6', 3); } line(g, x + 74, y, x + 50, y + h, '#b9bfe0', 4); limb(g, [[x + 34, y + h, 2.4], [x + 34, y + 38, 2.4], [x + 26, y + 18, 2.4], [x + 14, y - 4, 2.4]], ['#2f64d0', '#4a86f0', '#7fb0ff'], 0.1);
    fill(g, [[x + 34, y + 42], [x + 41, y + 57], [x + 34, y + 53], [x + 27, y + 57]], ['#2f64d0'], () => 0.5); R(g, x + 52, y + 4, 50, 28, '#1f6b52'); R(g, x + 52, y + 4, 50, 1, '#4f9c78');
    line(g, x + 62, y + 22, x + 62, y + 13, '#fffaf0', 2); line(g, x + 62, y + 13, x + 57, y + 9, '#fffaf0', 2); R(g, x + 56, y + 8, 5, 2, '#fffaf0'); R(g, x + 56, y + 8, 2, 5, '#fffaf0'); R(g, x + 72, y + 10, 24, 3, '#fffaf0'); R(g, x + 72, y + 17, 18, 3, '#a8dcc4'); R(g, x + 72, y + 24, 21, 2, '#a8dcc4');
  }
  g.restore();
  R(g, x, y, w, 1, '#ffffff');
}

const SAY = {
  highway: { start: '1 พฤษภาคม บนทางหลวง มุ่งหน้าชลบุรี กรุงเทพฯ ลองกดของในรถดู', finale: 'เดินทางด้วยกัน ไกลแค่ไหนก็สนุก', gps: ['แผนที่บอกว่าอีกไกลอยู่ นั่งคุยกันไปเรื่อยๆ', 'ชิดซ้ายไปทางชลบุรี / กรุงเทพฯ'] },
  morning: { start: '14 พฤศจิกายน ออกเดินทางแต่เช้า ลองกดของในรถดู', finale: 'ไปดูทิวลิปกัน!', gps: ['ปลายทางวันนี้คือสวนทิวลิป', 'ขับตามเส้นสีฟ้าไปได้เลย'] },
};
export function drive(kind) {
  const T = SAY[kind], hw = kind === 'highway';
  const spots = { ...(hw ? { doll: [58, 112, 62, 68] } : { bag: [44, 128, 84, 52] }), gps: [326, 174, 118, 80], mirror: [292, 2, 172, 56], sky: [40, 10, 240, 90], road: [150, 122, 176, 44] };
  return stage({
    start: T.start, finale: T.finale, spots,
    reset: () => ({ dist: 0, speed: 1, boost: 0, bounce: 0, map: false, look: 0, toDusk: false, dusk: 0 }),
    press(st, id, fx) {
      if (id === 'doll') { st.bounce = 1; fx.hearts(88, 120, 7); return ['คุโรมินั่งหน้ารถ คอยนำทางให้', 'pop']; }
      if (id === 'bag') { st.bounce = 1; fx.hearts(86, 134, 5); return ['กระเป๋าใบขาว พร้อมไปเที่ยวแล้ว', 'pop']; }
      if (id === 'gps') { st.map = !st.map; return [T.gps[st.map ? 0 : 1], 'blip']; }
      if (id === 'mirror') { st.look = 5; fx.hearts(378, 40, 6); return ['มองกระจกหลัง เห็นเราสองคนยิ้มอยู่', 'sparkle']; }
      if (id === 'sky') { st.toDusk = !st.toDusk; return [st.toDusk ? 'ขับไปจนฟ้าเปลี่ยนสี' : 'ฟ้าใสเหมือนวันนั้น', 'sparkle']; }
      st.boost = 1; return ['ถนนโล่ง ขับสบายเลย', 'blip'];
    },
    update(st, dt) { st.boost = Math.max(0, st.boost - dt * 0.3); st.speed = ease(st.speed, 1 + (st.boost > 0 ? 1.4 : 0), dt * 2); st.dist += dt * st.speed * 1.5; st.bounce = Math.max(0, st.bounce - dt * 0.8); st.look = Math.max(0, st.look - dt); st.dusk = ease(st.dusk, st.toDusk ? 1 : 0, dt * 0.6); },
    draw(g, st) {
      const a = A(), t = st.t, jolt = Math.sin(t * 9) > 0.93 ? 1 : 0;
      g.drawImage(hw ? a.day : a.morning, 0, 0); if (st.dusk > 0) { g.globalAlpha = st.dusk; g.drawImage(a.dusk, 0, 0); g.globalAlpha = 1; }
      roadside(g, st, kind);
      if (st.dusk > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = st.dusk * 0.5; R(g, 0, HOR - 8, 480, 70, '#b06a92'); g.restore(); }
      g.save(); g.globalAlpha = 0.07; fill(g, [[60, 0], [110, 0], [20, 160], [0, 160]], ['#ffffff'], () => 0); g.restore(); // glare on the glass
      g.drawImage(a.cabin, 0, jolt);
      const b = Math.round(Math.abs(Math.sin(st.bounce * 9)) * st.bounce * 9);
      if (hw) { g.globalAlpha = 0.4; ellipse(g, 90, 177, 27, 3, '#0e0c16'); g.globalAlpha = 1; g.drawImage(kuromi(), 60, 113 + jolt - b); limb(g, [[300, 162, 2.5], [300, 167, 3.5]], ['#7a4530', '#d9963f', '#f3bd58', '#ffdd8a']); limb(g, [[300, 157, 2.2], [300, 158, 2.2]], ['#d9963f', '#ffdd8a']); } else {
        const W = ['#9d9cab', '#bdbfca', '#dadde0', '#eff1ec', '#fffdf6']; g.globalAlpha = 0.4; ellipse(g, 86, 178, 36, 3, '#0e0c16'); g.globalAlpha = 1;
        const y = 142 + jolt - b; limb(g, [[62, y + 6, 1.8], [68, y - 8, 1.8], [86, y - 13, 1.8], [104, y - 8, 1.8], [110, y + 6, 1.8]], W); fill(g, [[56, y + 2], [116, y + 2], [122, y + 34], [50, y + 34]], W, (x, py) => 0.96 - (py - y) * 0.014 - (x - 50) * 0.003); R(g, 54, y + 13, 65, 1, W[1]); R(g, 83, y + 10, 6, 7, '#d9b77a');
      }
      gps(g, st);
      // mirror with the swinging card
      const sw = Math.sin(t * 1.6) * 4; g.drawImage(a.mirror, 292, -1 + jolt); if (st.look > 0) { g.globalAlpha = Math.min(1, st.look); g.drawImage(a.faces, 317, 13 + jolt); g.globalAlpha = 1; }
      line(g, 420, 49, 420 + sw * 0.4, 62, '#b2b9c2'); const cx = Math.round(408 + sw); R(g, cx, 62, 24, 32, '#dbe7ea'); R(g, cx + 2, 66, 20, 26, hw ? '#ad2f3f' : '#3f8486'); R(g, cx + 5, 70, 14, 2, '#fdd9cf'); R(g, cx + 5, 75, 10, 1, '#fdd9cf'); R(g, cx + 5, 79, 12, 1, '#fdd9cf'); art(g, heart, cx + 9, 83, '#fffaf0');
    },
  });
}
export const highway = drive('highway'), morning = drive('morning');
