// 21 April, at night: the sleepy shark on his lap in the car.
import { RAMP } from '../../art/palette.js';
import { makeCanvas, rng } from '../../art/draw.js';
import { R, P, line, ellipse, poly } from '../christmas/px.js';
import { fill, blob, limb, figure } from './paint.js';
import { stage, once } from './stage.js';
import { shark } from './toys.js';

const ME = RAMP.skinMe, RED = ['#4a0f1c', '#741626', '#a11f30', '#c5343c', '#e25a52'], DARK = ['#0b0a11', '#14131c', '#1e1e2a', '#2c2c3a', '#3f404f'], LINE = '#0e0a14';
const LIGHTS = (() => { const r = rng(23); return Array.from({ length: 34 }, () => ({ x: r() * 560, y: 14 + r() * 68, s: 2 + r() * 6, v: 6 + r() * 26, c: ['#f3bd58', '#ffdd8a', '#ef7a62', '#8cabd3', '#fff2c4', '#d64c48'][Math.floor(r() * 6)] })); })();

const A = once(() => {
  const [cabin, g] = makeCanvas(480, 270);
  fill(g, [[0, 0], [480, 0], [480, 270], [0, 270]], DARK, (x, y) => 0.45 - Math.abs(x - 200) * 0.0008 + (y > 96 && y < 100 ? 0.4 : 0)); g.clearRect(16, 8, 300, 84);
  for (const [a, b, c, d] of [[16, 8, 316, 8], [16, 92, 316, 92], [16, 8, 16, 92]]) line(g, a, b, c, d, DARK[4], 2); fill(g, [[300, 0], [330, 0], [350, 96], [320, 96]], DARK, () => 0.3);
  // door: handle, trim, speaker
  R(g, 0, 128, 220, 2, DARK[4]); R(g, 0, 130, 220, 2, DARK[0]); fill(g, [[28, 106], [86, 106], [90, 120], [32, 120]], ['#454654', '#858b9c', '#b2b9c2', '#dbe0e2'], (x, y) => 0.9 - (y - 106) * 0.05); R(g, 38, 110, 42, 7, DARK[0]);
  ellipse(g, 56, 206, 32, 32, DARK[0]); ellipse(g, 56, 206, 29, 29, DARK[2]); for (let y = 182; y < 232; y += 4) for (let x = 32; x < 82; x += 4) if ((x - 56) ** 2 + (y - 206) ** 2 < 640) P(g, x, y, DARK[0]);
  const body = figure(330, 270, (c) => {
    // seat, then him from the smile down
    blob(c, [[60, 270], [66, 80], [96, 34], [180, 22], [264, 34], [300, 80], [310, 270]], DARK, (x, y) => 0.75 - (y - 22) * 0.0016);
    limb(c, [[178, 24, 21], [178, 66, 23]], ME, -0.22);
    fill(c, [[142, -4], [214, -4], [211, 20], [196, 36], [180, 42], [164, 36], [146, 20]], ME, (x, y) => 0.86 - Math.max(0, x - 176) * 0.01 - Math.max(0, y - 22) * 0.02);
    fill(c, [[162, 12], [196, 12], [188, 23], [170, 23]], ['#fffaf0', '#7d2a34'], (x, y) => (y < 18 ? 0 : 0.9), 0); R(c, 161, 11, 36, 1, '#7d3a38'); P(c, 160, 10, '#7d3a38'); P(c, 197, 10, '#7d3a38'); for (let i = 0; i < 24; i++) P(c, 160 + (i * 13) % 38, 30 + (i % 4), ME[1]);
    blob(c, [[52, 280], [58, 130], [84, 88], [140, 66], [178, 84], [216, 66], [276, 88], [304, 130], [312, 280]], RED, (x, y) => 0.72 + Math.sin(x * 0.07 + y * 0.045) * 0.14 - (x - 58) * 0.0012 - (y - 66) * 0.0012);
    for (let i = 0; i < 60; i++) { const u = i / 59; R(c, 146 + u * 64, 72 + Math.sin(u * Math.PI) * 20, 2, 3, RED[1]); }
    // seat belt
    fill(c, [[258, 72], [276, 80], [110, 270], [84, 270]], DARK, (x, y, u) => 0.9 - u * 0.4);
  }, LINE);
  const arms = figure(330, 270, (c) => {
    limb(c, [[74, 138, 21], [58, 186, 18]], RED, 0.02); limb(c, [[288, 138, 21], [300, 190, 18]], RED, -0.12);
    limb(c, [[56, 200, 13], [74, 232, 11], [112, 238, 9]], ME, 0.05); limb(c, [[302, 202, 13], [286, 234, 11], [240, 242, 9]], ME, -0.05);
    for (let i = 0; i < 4; i++) { limb(c, [[118, 226 + i * 6, 4.6], [142 - i * 3, 224 + i * 7, 4]], ME, 0.12 - i * 0.05); limb(c, [[234, 230 + i * 6, 4.6], [212 + i * 3, 228 + i * 7, 4]], ME, 0.08 - i * 0.05); }
    limb(c, [[82, 226, 12.4], [90, 238, 12.4]], ['#14131c', '#22222d', '#31313e']); R(c, 74, 222, 22, 20, '#0b0a11'); R(c, 76, 224, 18, 16, '#1b1f3f'); R(c, 80, 228, 10, 2, '#9ed0bd'); R(c, 80, 233, 6, 2, '#ef7a62'); // watch
  }, LINE);
  const [sky, s] = makeCanvas(320, 94); fill(s, [[14, 6], [320, 6], [320, 94], [14, 94]], ['#12142c', '#1a1d3d', '#262a52'], (x, y) => y / 100, 0.8);
  return { sky, cabin, body, arms };
});

export const scene = stage({
  start: '21 เมษายน ตอนกลางคืนบนรถ มีตุ๊กตาฉลามมาด้วย ลองลูบดู',
  finale: 'หลับสบายจนถึงบ้านเลย',
  spots: { shark: [250, 128, 152, 88], window: [16, 8, 290, 84], watch: [220, 218, 30, 30], me: [330, 0, 90, 50] },
  reset: () => ({ pet: 0, awake: 0, rush: 0, dist: 0, glow: 0, n: 0 }),
  press(st, id, fx) {
    if (id === 'shark') { st.n++; st.pet = 1; fx.hearts(310, 140, 6); if (st.n % 3 === 0) { st.awake = 2.4; return ['ตื่นแล้ว! แป๊บเดียวก็หลับต่อ', 'sparkle']; } return ['ลูบหัวฉลาม นุ่มมาก', 'pop']; }
    if (id === 'window') { st.rush = 1; return ['ไฟริมทางวิ่งผ่านหน้าต่างไป', 'sparkle']; }
    if (id === 'watch') { st.glow = 1; return ['20:49 น. ได้เวลากลับบ้าน', 'blip']; }
    fx.hearts(370, 40, 5); return ['ยิ้มกว้างเลย ได้กอดฉลาม', 'pop'];
  },
  update(st, dt) { for (const [k, v] of [['pet', 0.8], ['awake', 1], ['rush', 0.35], ['glow', 0.6]]) st[k] = Math.max(0, st[k] - dt * v); st.dist += dt * (1 + st.rush * 4); },
  draw(g, st) {
    const a = A(), t = st.t;
    g.drawImage(a.sky, 0, 0);
    for (let i = 0; i < 9; i++) { const x = ((i * 47 - st.dist * 7) % 423 + 423) % 423 - 40, h = 18 + ((i * 29) % 34); R(g, x, 92 - h, 34, h, '#0e1024'); for (let j = 0; j < 8; j++) if ((i * 5 + j * 3) % 4 < 2) R(g, x + 4 + (j % 4) * 7, 96 - h + Math.floor(j / 4) * 9, 3, 4, j % 3 ? '#a9793f' : '#f3bd58'); }
    for (const l of LIGHTS) { const x = ((l.x - st.dist * l.v) % 560 + 560) % 560 - 60, s = l.s; if (x > 324) continue; g.globalAlpha = 0.22; ellipse(g, x, l.y, s * 1.7, s * 1.7, l.c); g.globalAlpha = 0.6; ellipse(g, x, l.y, s, s, l.c); if (st.rush > 0) R(g, x, l.y, 22 * st.rush, 1, l.c); g.globalAlpha = 1; }
    g.drawImage(a.cabin, 0, 0); g.drawImage(a.body, 150, 0);
    // a street lamp's light slides over him
    const u = ((st.dist * 0.35) % 1.6) - 0.3; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.05; const x0 = 420 - u * 460; poly(g, [[x0, 0], [x0 + 60, 0], [x0 + 10, 270], [x0 - 70, 270]], '#d9963f'); g.restore();
    const br = Math.round(Math.sin(t * 1.6)), w = Math.round(Math.sin(st.pet * 20) * st.pet * 3); g.drawImage(shark()[st.awake > 0 ? 1 : 0], 252 + w, 132 - br);
    if (!st.awake) for (let i = 0; i < 3; i++) { const k = (t * 0.35 + i / 3) % 1, x = Math.round(262 - k * 22 + Math.sin(k * 7) * 3), y = Math.round(164 - k * 44), s = 3 + Math.round(k * 3); g.globalAlpha = 1 - k; R(g, x, y, s, 1, '#dde3f7'); line(g, x + s - 1, y, x, y + s - 1, '#dde3f7'); R(g, x, y + s - 1, s, 1, '#dde3f7'); g.globalAlpha = 1; }
    g.drawImage(a.arms, 150, 0);
    if (st.glow > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.2 * st.glow; for (const r of [30, 20, 12]) ellipse(g, 235, 232, r, r, '#3f8486'); g.restore(); }
  },
});
