// 13 December: a silly picture in the car.
import { RAMP } from '../../art/palette.js';
import { makeCanvas, rng } from '../../art/draw.js';
import { R, P, line, ellipse, heart, art } from '../christmas/px.js';
import { fill, blob, limb, figure } from './paint.js';
import { hand } from './mirror.js';
import { stage, once } from './stage.js';
import { cup } from './toys.js';

const ME = RAMP.skinMe, HER = RAMP.skinHer, BLUE = ['#141c5c', '#1c2a86', '#2740b4', '#3a5bd6', '#6484ea'], PINK = ['#5a1244', '#84195c', '#ab2875', '#c9458e', '#e276ae'];
const MINE = ['#130e18', '#1f1823', '#2f2530', '#443742', '#5c4c55'], HAIR = ['#120d14', '#1d151c', '#2c2027', '#432f34', '#604543'], DARK = ['#0e0d14', '#17161f', '#22222d', '#31313e', '#454654'], LINE = '#16101c';

function cabin(g) {
  fill(g, [[0, 0], [480, 0], [480, 270], [0, 270]], DARK, (x, y) => 0.55 - y * 0.0012 + Math.sin(x * 0.9) * 0.02);
  // back and side windows with trees going by outside
  const r = rng(5);
  for (const [x, y, w, h] of [[8, 44, 74, 72], [214, 40, 62, 52], [398, 48, 82, 74]]) {
    fill(g, [[x + 8, y], [x + w - 6, y], [x + w, y + h], [x, y + h]], ['#a9cdb4', '#c7e0c4', '#e4f0dc', '#f7f8ee'], (a, b) => 0.8 - (b - y) * 0.006); g.save(); g.beginPath(); g.rect(x + 2, y + 2, w - 4, h - 4); g.clip();
    for (let i = 0; i < 40; i++) ellipse(g, x + r() * w, y + h * 0.4 + r() * h * 0.6, 4 + r() * 7, 3 + r() * 5, ['#4f8f55', '#6fa862', '#93c07a', '#b9d79a'][Math.floor(r() * 4)]); g.restore();
    for (const [a, b, c, d] of [[x + 8, y, x + w - 6, y], [x + w - 6, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x + 8, y]]) line(g, a, b, c, d, DARK[0], 3);
  }
  R(g, 0, 0, 480, 26, DARK[3]); R(g, 0, 26, 480, 2, DARK[0]); R(g, 190, 8, 60, 10, DARK[1]); R(g, 196, 10, 48, 6, '#e8e2d0');
  for (const x of [86, 262]) { blob(g, [[x, 270], [x - 6, 130], [x + 14, 92], [x + 70, 84], [x + 124, 92], [x + 142, 130], [x + 138, 270]], DARK, (a, b) => 0.62 - (b - 84) * 0.0014 - Math.abs(a - x - 68) * 0.002); blob(g, [[x + 30, 90], [x + 34, 50], [x + 68, 42], [x + 102, 50], [x + 106, 90]], DARK, (a, b) => 0.78 - (b - 42) * 0.004); }
}

function meBody(g) {
  limb(g, [[92, 118, 17], [92, 150, 19]], ME, -0.26);
  blob(g, [[8, 270], [10, 196], [34, 168], [70, 154], [92, 162], [116, 154], [152, 168], [176, 196], [178, 270]], BLUE, (x, y) => 0.7 + Math.sin(x * 0.11 + y * 0.06) * 0.13 - (x - 20) * 0.0012 - (y - 154) * 0.0014);
  fill(g, [[62, 150], [76, 146], [94, 172], [84, 188]], DARK, (x, y) => 0.7 - (y - 146) * 0.01); fill(g, [[122, 150], [108, 146], [92, 172], [102, 188]], DARK, (x, y) => 0.6 - (y - 146) * 0.01); line(g, 93, 176, 93, 214, BLUE[0]);
}
function meFace(g, mood) { // head about 74 x 100, centre 60, 58
  const S = ME;
  limb(g, [[22, 62, 5], [24, 72, 4.4]], S, -0.05); limb(g, [[98, 62, 5], [96, 72, 4.4]], S, -0.2);
  fill(g, [[24, 32], [96, 32], [98, 66], [94, 86], [82, 103], [68, 112], [52, 112], [38, 103], [26, 86], [22, 66]], S, (x, y) => 0.93 - Math.max(0, x - 54) * 0.008 - Math.max(0, y - 84) * 0.009, 0.55);
  blob(g, [[20, 60], [16, 36], [22, 18], [38, 7], [60, 3], [82, 7], [98, 18], [104, 36], [100, 60], [95, 58], [92, 48], [82, 44], [73, 49], [62, 43], [50, 49], [39, 45], [29, 51], [25, 60]], MINE, (x, y) => 0.5 + Math.sin(x * 0.36 + y * 0.1 + Math.sin(y * 0.1) * 1.2) * 0.22 - (y - 4) * 0.004);
  for (const [a, b, c, d] of [[34, 20, 24, 17], [48, 14, 38, 10], [62, 12, 54, 6], [78, 14, 72, 7], [92, 22, 90, 13]]) limb(g, [[a, b, 9], [c, d, 5]], MINE, -0.06);
  for (const [x, s] of [[42, 1], [78, -1]]) {
    if (mood === 0) { line(g, x - 8 * s, 47, x + 7 * s, 52, MINE[1], 3); } else R(g, x - 9, 48, 18, 3, MINE[1]);
    if (mood === 2) { for (let i = -5; i <= 5; i++) R(g, x + i, 62 - Math.round(Math.sqrt(25 - i * i) * 0.5), 1, 2, MINE[0]); } else {
      R(g, x - 6, mood ? 58 : 60, 13, mood ? 7 : 5, '#f5efe6'); R(g, x - 7, mood ? 57 : 59, 15, 2, MINE[0]); R(g, x - 2, mood ? 58 : 60, 6, mood ? 7 : 5, '#3f2530'); R(g, x - 1, mood ? 59 : 61, 3, 4, MINE[0]); R(g, x - 1, mood ? 59 : 61, 1, 1, '#ffffff'); R(g, x - 5, 66, 11, 1, S[1]);
    }
    const F = RAMP.wood; // round-cornered glasses
    R(g, x - 12, 52, 24, 2, F[3]); R(g, x - 11, 72, 22, 2, F[2]); R(g, x - 14, 54, 2, 17, F[2]); R(g, x + 12, 54, 2, 17, F[1]); P(g, x - 13, 53, F[2]); P(g, x + 12, 53, F[2]); P(g, x - 13, 71, F[2]); P(g, x - 12, 72, F[2]); P(g, x + 12, 71, F[1]); line(g, x - 10, 69, x - 5, 64, '#f2dcc0'); line(g, x - 9, 70, x - 3, 64, '#f2dcc0');
  }
  R(g, 56, 58, 8, 2, RAMP.wood[2]); R(g, 62, 62, 2, 14, S[2]); R(g, 53, 79, 14, 2, S[1]); R(g, 56, 75, 5, 3, S[4]); P(g, 52, 78, S[2]); P(g, 67, 78, S[1]);
  if (mood === 0) { // shouting along
    blob(g, [[44, 90], [60, 85], [76, 90], [73, 104], [60, 109], [47, 104]], ['#5a1d28', '#7d2a34'], (x, y) => (y < 94 ? 0.2 : 0.8)); fill(g, [[48, 89], [72, 89], [70, 93], [50, 93]], ['#fffaf0'], () => 0); blob(g, [[51, 102], [60, 97], [69, 102], [60, 107]], ['#c4606a', '#e58a8a'], (x) => 0.9 - (x - 50) * 0.03); for (let i = 0; i < 30; i++) { const a = (i / 30) * 6.28; P(g, 60 + Math.cos(a) * 16, 97 + Math.sin(a) * 12, '#b5655a'); }
  } else { fill(g, [[46, 88], [74, 88], [68, 98], [52, 98]], ['#fffaf0', '#7d2a34'], (x, y) => (y < 93 ? 0 : 0.9), 0); R(g, 45, 87, 30, 1, '#7d3a38'); P(g, 44, 86, '#7d3a38'); P(g, 75, 86, '#7d3a38'); R(g, 54, 101, 13, 1, S[1]); }
  for (let i = 0; i < 26; i++) { const x = 46 + (i * 11) % 29; if ((i * 7) % 5 < 3) P(g, x, 106 + (i % 3), S[1]); } // stubble
  g.globalAlpha = 0.32; ellipse(g, 32, 80, 6, 3, '#e07a66'); ellipse(g, 88, 80, 6, 3, '#d0685a'); g.globalAlpha = 1; R(g, 20, 76, 2, 3, '#f5f7f4');
}
function herBody(g) {
  blob(g, [[40, 270], [38, 160], [46, 96], [70, 56], [104, 46], [136, 58], [158, 96], [164, 170], [160, 270]], HAIR, (x, y) => 0.42 + Math.sin(x * 0.32 + Math.sin(y * 0.03) * 1.4) * 0.24);
  limb(g, [[100, 130, 15], [100, 160, 17]], HER, -0.2);
  blob(g, [[-30, 280], [-6, 236], [24, 196], [66, 166], [100, 176], [136, 166], [178, 186], [200, 220], [204, 280]], PINK, (x, y) => 0.72 + Math.sin(x * 0.1 - y * 0.07) * 0.13 - x * 0.0012 - (y - 166) * 0.001);
  fill(g, [[72, 160], [86, 158], [102, 186], [90, 196]], PINK, () => 0.88); fill(g, [[130, 160], [116, 158], [101, 186], [112, 196]], PINK, () => 0.68); line(g, 101, 188, 102, 232, PINK[0]); ellipse(g, 160, 222, 7, 7, '#fff0f4'); ellipse(g, 160, 222, 5, 5, PINK[2]); art(g, heart, 157, 219, '#fff0f4');
  for (const [pts, s] of [[[[44, 100], [60, 100], [66, 150], [68, 200], [64, 240], [58, 262], [50, 238], [42, 190]], 0], [[[140, 100], [156, 100], [162, 160], [160, 214], [152, 250], [146, 264], [140, 236], [136, 180]], 2]]) blob(g, pts, HAIR, (x, y) => 0.5 + Math.sin(x * 0.55 + Math.sin(y * 0.035 + s) * 1.8) * 0.26);
}
function herFace(g, mood) { // centre 60, 60
  const S = HER;
  blob(g, [[22, 50], [28, 26], [60, 14], [92, 26], [98, 50], [96, 76], [84, 98], [62, 110], [40, 99], [25, 78]], S, (x, y) => 0.97 - Math.max(0, x - 58) * 0.006 - Math.max(0, y - 80) * 0.009, 0.55);
  blob(g, [[12, 92], [10, 50], [22, 18], [48, 4], [78, 5], [102, 22], [110, 54], [108, 94], [100, 74], [96, 46], [86, 33], [66, 25], [44, 34], [28, 50], [22, 70]], HAIR, (x, y) => 0.5 + Math.sin(x * 0.3 + y * 0.09) * 0.24 - (y - 4) * 0.002);
  const look = mood === 0 ? 3 : 0;
  for (const x of [43, 79]) {
    line(g, x - 8, 45, x - 1, 43, HAIR[2], 2); line(g, x - 1, 43, x + 8, 45, HAIR[2], 2);
    if (mood === 2) { for (let i = -6; i <= 6; i++) R(g, x + i, 59 - Math.round(Math.sqrt(36 - i * i) * 0.5), 1, 2, HAIR[0]); } else {
      R(g, x - 7, 55, 14, 7, '#fffaf4'); R(g, x - 8, 53, 16, 2, HAIR[0]); P(g, x - 9, 55, HAIR[0]); P(g, x + 8, 55, HAIR[0]); R(g, x - 3 + look, 55, 6, 7, '#4a2c2c'); R(g, x - 2 + look, 56, 4, 5, HAIR[0]); R(g, x - 2 + look, 56, 2, 2, '#ffffff'); R(g, x - 6, 62, 12, 1, S[1]);
    }
  }
  R(g, 62, 60, 1, 12, S[2]); R(g, 55, 76, 13, 1, S[1]); P(g, 54, 75, S[2]); P(g, 68, 75, S[1]); R(g, 58, 72, 5, 3, '#fff0dc');
  if (mood === 0) { R(g, 49, 87, 26, 2, '#a24b52'); P(g, 48, 86, '#a24b52'); blob(g, [[53, 89], [62, 88], [72, 89], [71, 97], [62, 101], [54, 97]], ['#c95f6c', '#ea8f95', '#f8b5b4'], (x, y) => 0.8 - (y - 88) * 0.03); R(g, 62, 90, 1, 6, '#c95f6c'); } else { fill(g, [[50, 87], [75, 87], [69, 95], [56, 95]], ['#fffaf0', '#a24b52'], (x, y) => (y < 92 ? 0 : 0.9), 0); R(g, 49, 86, 27, 1, '#a24b52'); P(g, 48, 85, '#a24b52'); P(g, 76, 85, '#a24b52'); }
  g.globalAlpha = 0.5; ellipse(g, 34, 74, 6, 3, '#f0a09a'); ellipse(g, 90, 74, 6, 3, '#e8948e'); g.globalAlpha = 1;
}
/** Tilts a head by moving whole rows, so it stays on the pixel grid. */
function tilt(im, k) {
  const pad = Math.ceil(Math.abs(k) * im.height), [c, g] = makeCanvas(im.width + pad * 2, im.height);
  for (let y = 0; y < im.height; y++) g.drawImage(im, 0, y, im.width, 1, pad + Math.round((im.height / 2 - y) * k), y, im.width, 1);
  return c;
}
const A = once(() => {
  const [back, g] = makeCanvas(480, 270); cabin(g);
  return {
    back, me: figure(190, 270, meBody, LINE), her: figure(212, 270, herBody, LINE),
    mf: [0, 1, 2].map((m) => tilt(figure(122, 118, (c) => meFace(c, m), LINE), 0.16)), hf: [0, 1, 2].map((m) => tilt(figure(122, 114, (c) => herFace(c, m), LINE), -0.05)),
    rockL: figure(90, 150, (c) => { limb(c, [[14, 146, 14], [36, 100, 10], [42, 62, 7]], ME, 0.05); limb(c, [[4, 162, 22], [18, 138, 18]], BLUE, 0); hand(c, 42, 46, 'rock', ME, 1); }, LINE),
    rockR: figure(80, 150, (c) => { limb(c, [[60, 146, 13], [46, 104, 9], [40, 64, 6.4]], HER, 0); limb(c, [[74, 166, 24], [59, 138, 17]], PINK, 0); hand(c, 40, 48, 'rock', HER, -1); }, LINE),
    hold: figure(50, 44, (c) => { for (let i = 0; i < 4; i++) limb(c, [[8, 8 + i * 7, 4.4], [30, 6 + i * 7, 4]], ME, 0.1 - i * 0.05); limb(c, [[42, 34, 8], [34, 22, 7]], ME, -0.1); }, LINE),
  };
});
const shots = once(() => makeCanvas(66, 40));
export const scene = stage({
  start: '13 ธันวาคม เซลฟี่ในรถ กดปุ่มชัตเตอร์เพื่อถ่ายรูป',
  finale: 'หน้าไหนก็น่ารักที่สุด',
  spots: { shutter: [420, 222, 44, 44], me: [96, 30, 118, 120], her: [262, 42, 122, 116], cup: [178, 184, 44, 70], window: [398, 48, 80, 60] },
  reset: () => ({ flash: 0, mood: 0, wait: 0, n: 0, drop: 0, sip: 0, nod: 0, blink: 0 }),
  press(st, id, fx) {
    if (id === 'shutter') { if (st.wait) return null; st.wait = 0.7; return ['ทำหน้าตลกๆ ไว้... หนึ่ง สอง', 'blip']; }
    if (id === 'me') { st.nod = 1; fx.drops(150, 30, 10, ['#ffdd8a', '#ef7a62', '#8cabd3']); return ['โย่ว!', 'pop']; }
    if (id === 'her') { st.blink = 1.2; fx.hearts(322, 40, 7); return ['แลบลิ้นใส่กล้องด้วยนะ', 'sparkle']; }
    if (id === 'cup') { st.sip = 1; return ['เครื่องดื่มแก้วสีชมพู ดูดกันคนละอึก', 'pop']; }
    return ['ข้างนอกแดดกำลังดี', 'blip'];
  },
  update(st, dt) {
    st.flash = Math.max(0, st.flash - dt * 1.4); st.nod = Math.max(0, st.nod - dt * 0.8); st.sip = Math.max(0, st.sip - dt * 0.7); st.blink = Math.max(0, st.blink - dt); if (st.n) st.drop = Math.min(1, st.drop + dt * 1.6);
    if (st.wait) { st.wait -= dt; if (st.wait <= 0) { st.wait = 0; st.flash = 1; st.snap = true; st.say(['แชะ! ได้รูปหน้าตลกแล้ว', 'แชะ! รูปนี้ยิ้มสวยทั้งคู่', 'แชะ! ยิ้มจนตาหยีเลย'][st.mood], 'sparkle'); } }
  },
  draw(g, st) {
    const a = A(), t = st.t, m = st.mood, b1 = Math.round(Math.sin(t * 2) * 0.7 + Math.abs(Math.sin(st.nod * 12)) * st.nod * 6), b2 = Math.round(Math.sin(t * 2 + 1.4) * 0.7);
    const pic = () => {
      g.drawImage(a.back, 0, 0);
      g.drawImage(a.me, 62, 8); g.drawImage(a.her, 222, 4);
      g.drawImage(a.rockR, 374, 98 + b2); g.drawImage(a.mf[st.nod ? 0 : m], 78, 34 + b1); g.drawImage(a.hf[st.blink ? 2 : m], 256, 46 + b2); g.drawImage(a.rockL, 26, 112 - b1);
      const y = Math.round(192 - Math.sin(st.sip * Math.PI) * 26); g.drawImage(cup(), 184, y); g.drawImage(a.hold, 180, y + 33);
    };
    pic();
    if (st.snap) { st.snap = false; st.n++; st.drop = 0; const [c, s] = shots(); s.imageSmoothingEnabled = false; s.drawImage(g.canvas, 74, 4, 330, 200, 0, 0, c.width, c.height); st.mood = (st.mood + 1) % 3; }
    // camera frame and shutter
    for (const [x, y, sx, sy] of [[8, 8, 1, 1], [471, 8, -1, 1], [8, 261, 1, -1], [471, 261, -1, -1]]) { R(g, sx > 0 ? x : x - 13, y, 14, 1, '#fffaf0'); R(g, x, sy > 0 ? y : y - 13, 1, 14, '#fffaf0'); }
    const p = st.wait ? 2 : 0; ellipse(g, 442, 244, 17, 17, '#fffaf0'); ellipse(g, 442, 244, 15, 15, LINE); ellipse(g, 442, 244, 13 - p, 13 - p, '#ef5a78'); ellipse(g, 439, 240, 4, 3, '#fbaab8');
    if (st.n) { const e = 1 - (1 - st.drop) ** 3, x = 10, y = Math.round(280 - e * 84); R(g, x + 2, y + 2, 76, 62, 'rgba(10,8,20,.4)'); R(g, x, y, 76, 62, LINE); R(g, x + 1, y + 1, 74, 60, '#fffaf0'); g.drawImage(shots()[0], x + 5, y + 5); art(g, heart, x + 35, y + 50, '#c95f73'); }
  },
});
