// Two close-ups on the football field: sitting on the grass at night, and shooting at goal by day.
import { RAMP as R, PAL } from '../../art/palette.js';
import { drawCharacter } from '../../art/characters.js';
import { sprite, blit, tone, rng } from '../birthday/px.js';
import { limb, blob, smooth, fill } from '../trips/paint.js';
import { closeup } from '../gifts/closeup.js';
import { LINE, lightMap, halo, multiply } from './kit.js';
import { backdrop, turf, ball, slide, turn, powerbank } from './pitch.js';

/* ---- 14 March: the two of us from behind, sitting under the lights ---- */
const TEE = ['#6f675f', '#978d80', '#bfb5a4', '#dcd3c1', '#f0e8d8'], KNIT = R.cream, GREY = ['#5b5e6c', '#7a7e8b', '#9aa0aa', '#b8bec4', '#d3d8da'], BLACK = ['#0e0c16', '#1b1925', '#2b2937', '#454354'];
const him = () => sprite(110, 116, (p) => {
  const g = p.ctx;
  limb(g, [[38, 98, 9], [14, 92, 9], [8, 102, 6]], BLACK, 0.1); limb(g, [[72, 98, 9], [96, 92, 9], [102, 102, 6]], BLACK, -0.05); // knees out to the sides
  limb(g, [[14, 92, 7], [6, 101, 5]], R.skinMe, 0.1); limb(g, [[96, 92, 7], [104, 101, 5]], R.skinMe, 0);
  blob(g, [[36, 52], [55, 46], [74, 52], [80, 76], [80, 106], [55, 110], [30, 106], [30, 76]], TEE, (x, y) => 0.95 - (x - 30) * 0.011 - (y - 46) * 0.004 + Math.sin(x * 0.2 + y * 0.12) * 0.05);
  limb(g, [[34, 58, 8], [25, 78, 7]], TEE, 0.1); limb(g, [[76, 58, 8], [85, 78, 7]], TEE, -0.15); limb(g, [[25, 82, 5], [22, 96, 4]], R.skinMe); limb(g, [[85, 82, 5], [88, 96, 4]], R.skinMe, -0.1);
  p.rect(48, 40, 14, 10, R.skinMe[2]); p.rect(48, 46, 14, 3, R.skinMe[1]); p.curve(44, 50, 55, 54, 66, 50, TEE[1], 1);
  p.ball(39, 31, 3, 4, R.skinMe, 0.4); p.ball(71, 31, 3, 4, R.skinMe, 0.4); p.ball(55, 25, 17, 18, R.hairMe, 0.9, 0); const r = rng(4);
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 14, x = 55 + Math.cos(a) * d, y = 23 + Math.sin(a) * d; p.curve(x, y, x + 3, y - 3, x + 6, y + 1, R.hairMe[i % 3 ? 2 : 3], 1); }
  for (const [x, y] of [[43, 9], [50, 6], [59, 5], [67, 9]]) p.ball(x, y + 2, 5, 4, R.hairMe, 0.8, 0.05);
  p.outline(LINE);
});
const her = () => sprite(104, 112, (p) => {
  const g = p.ctx, H = R.hairHer;
  limb(g, [[38, 96, 10], [15, 90, 10], [9, 101, 6]], GREY, 0.05); limb(g, [[66, 96, 10], [88, 90, 10], [95, 101, 6]], GREY, -0.1);
  blob(g, [[36, 52], [52, 47], [68, 52], [74, 78], [74, 103], [52, 107], [30, 103], [30, 78]], KNIT, (x, y) => 0.95 - (x - 30) * 0.012 - (y - 46) * 0.004);
  limb(g, [[34, 58, 7], [25, 78, 7], [24, 92, 5]], KNIT, 0.05); limb(g, [[70, 58, 7], [79, 78, 7], [80, 92, 5]], KNIT, -0.15);
  p.ball(52, 26, 18, 19, H, 1, -0.08);
  fill(g, smooth([[35, 22], [52, 18], [69, 22], [73, 46], [71, 70], [64, 80], [52, 82], [40, 80], [33, 70], [31, 46]]), H, (x, y) => 0.5 + Math.sin(x * 0.6 + Math.sin(y * 0.07) * 1.6) * 0.09 - (x - 52) * 0.011 - (y - 40) * 0.003 + (Math.abs(y - 24 - ((x - 52) ** 2) / 60) < 3 ? 0.22 : 0), 1);
  p.outline(LINE);
});
let N = null;
const night = () => N || (N = {
  bg: sprite(480, 270, (p) => {
    backdrop(p, 480, true, 118); turf(p, 480, 118, 9, [0, 8, 22, 46, 84, 160]); const r = rng(3);
    for (let x = 0; x < 480; x++) for (let y = 141; y < 147; y++) if (r() > 0.12) p.px(x, y, r() > 0.5 ? '#cdd6c4' : '#a9b8a4');
    for (let i = 0; i < 420; i++) { const x = r() * 480, y = 200 + r() * 68; p.line(x, y, x + (r() - 0.5) * 4, y - 3 - r() * 4, r() > 0.5 ? '#458450' : '#1c4634'); }
    for (const x of [70, 392]) { p.rect(x + 14, 44, 4, 78, LINE); p.rect(x + 15, 44, 2, 78, R.steel[2]); p.rect(x - 4, 14, 40, 31, LINE); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { p.rect(x - 2 + i * 9.5, 16 + j * 9, 8, 8, '#fff8d8'); p.rect(x - 1 + i * 9.5, 17 + j * 9, 3, 2, '#ffffff'); } }
  }),
  on: lightMap(480, '#74749e', [[240, 190, 250, '#8c8660'], [84, 40, 110, '#6a6448'], [406, 40, 110, '#6a6448']]), off: lightMap(480, '#5a5c92', [[330, 40, 170, '#2a2c4a']]),
  halo: halo(74, '#fff2c4'), him: him(), her: her(), slide: slide(2), slide2: turn(slide(2)), bank: powerbank(2),
});
const NIGHT = [{ id: 'him', x: 118, y: 104, w: 104, h: 112 }, { id: 'her', x: 226, y: 108, w: 100, h: 108 }, { id: 'light', x: 384, y: 8, w: 48, h: 60 }, { id: 'sky', x: 170, y: 6, w: 150, h: 70 }, { id: 'shoes', x: 354, y: 150, w: 64, h: 86 }, { id: 'bank', x: 46, y: 188, w: 64, h: 54 }];
export const nightScene = closeup({
  parts: NIGHT, start: 'นั่งพักบนหญ้า ใต้ไฟสนาม ลองแตะดูรอบๆ', finale: 'คืนวันที่ 14 มีนาคม นั่งอยู่ข้างๆ กันแบบนี้', tint: R.gold[3],
  enter(st) { night(); st.off = false; st.stars = []; st.nod = [0, 0]; },
  update(st, dt) { st.nod = st.nod.map((n) => Math.max(0, n - dt)); st.stars = st.stars.filter((s) => (s.t += dt) < 1.1); },
  tap(id, st, fx, api) {
    if (id === 'light') { st.off = !st.off; api.sfx('blip'); return st.off ? 'ปิดไฟสนาม แล้วดาวก็ชัดขึ้น' : 'เปิดไฟสนาม'; }
    if (id === 'sky') { api.sfx('sparkle'); for (let i = 0; i < 3; i++) st.stars.push({ x: 150 + Math.random() * 180, y: 8 + Math.random() * 30, t: -i * 0.25 }); return 'ดาวตก รีบอธิษฐานเร็ว'; }
    if (id === 'shoes') { api.sfx('step'); return 'ถอดรองเท้าแตะสีดำวางไว้บนหญ้า'; }
    if (id === 'bank') { api.sfx('blip'); fx.sparks(78, 204, 10, ['#fff1f2', '#f6b5b0', '#ffdd8a'], 60); return 'แบตสำรองสีชมพูกับกุญแจรถ'; }
    st.nod[id === 'him' ? 0 : 1] = 0.5; api.sfx('pop'); fx.hearts(id === 'him' ? 173 : 278, 104, 5); return id === 'him' ? 'คนที่นั่งขัดสมาธิอยู่ข้างๆ' : 'กางเกงวอร์มสีเทา นั่งสบายที่สุด';
  },
  draw(g, st) {
    const a = night(), t = st.t; g.drawImage(a.bg, 0, 0);
    g.fillStyle = PAL.shadow; g.fillRect(124, 208, 208, 8); g.fillRect(112, 211, 230, 6);
    blit(g, a.slide, 372, 150); blit(g, a.slide2, 356, 204); blit(g, a.bank, 44, 186);
    const by = (i, s) => Math.round(Math.sin(t * 1.7 + i) * 0.8 - Math.sin((s / 0.5) * Math.PI) * 4);
    blit(g, a.him, 118, 102 + by(0, st.nod[0])); blit(g, a.her, 226, 106 + by(1.4, st.nod[1]));
    multiply(g, st.off ? a.off : a.on);
    g.fillStyle = '#fff2c4'; for (let i = 0; i < (st.off ? 70 : 22); i++) if (Math.sin(t * 1.3 + i * 2.3) > -0.2) g.fillRect((i * 89) % 480, 4 + (i * 31) % 74, i % 9 === 0 ? 2 : 1, i % 9 === 0 ? 2 : 1);
    for (const s of st.stars) if (s.t > 0) for (let i = 0; i < 26; i++) { g.globalAlpha = (1 - i / 26) * (1.1 - s.t); g.fillRect(Math.round(s.x + s.t * 120 - i * 1.6), Math.round(s.y + s.t * 46 - i * 0.6), 2, 1); } g.globalAlpha = 1;
    if (!st.off) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.6; for (const x of [86, 408]) g.drawImage(a.halo, x - 74, -44); g.restore(); }
  },
});

/* ---- 10 April: five hearts hang in the goal, hit them all ---- */
let D = null;
const GOAL = { x: 90, y: 34, w: 300, h: 124 };
const TARGET = [['tl', 122, 62], ['tr', 358, 62], ['bl', 122, 128], ['br', 358, 128], ['mid', 240, 84]];
const heartArt = (c) => sprite(27, 25, (p) => { p.each(1, 1, 25, 23, (x, y) => { const u = (x - 13) / 11.5, v = (12 - y) / 10; return (u * u + v * v - 0.72) ** 3 - u * u * v * v * v < 0 ? tone(c, 0.9 - (x + y) / 52, x, y) : null; }); p.rect(7, 6, 4, 2, '#fffaf0'); p.outline(LINE); });
const day = () => D || (D = {
  bg: sprite(480, 270, (p) => {
    backdrop(p, 480, false, 120); turf(p, 480, 120, 14, [0, 12, 30, 58, 100, 160]); const r = rng(6);
    const ln = (x0, y0, x1, y1, w, h) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) for (let a = 0; a < w; a++) for (let b = 0; b < h; b++) if (r() > 0.08) p.px(x0 + (x1 - x0) * i / n + a, y0 + (y1 - y0) * i / n + b, r() > 0.7 ? '#cdd6c4' : '#f1f2e4'); };
    ln(0, 158, 480, 158, 1, 4); ln(52, 160, 26, 196, 5, 1); ln(424, 160, 450, 196, 5, 1); ln(26, 196, 454, 196, 1, 5);
  }),
  net: sprite(480, 170, (p) => {
    const { x, y, w, h } = GOAL; for (let i = 0; i <= 30; i++) p.line(x + i * w / 30, y + 4, x + 22 + i * (w - 44) / 30, y + h - 14, '#eef2ea88'); for (let j = 0; j < 14; j++) p.rect(x + 2 + j * 1.6, y + 8 + j * 7.6, w - 4 - j * 3.2, 1, '#eef2ea88');
    for (const a of [x - 6, x + w]) { p.rect(a - 1, y - 6, 8, h + 7, LINE); p.rect(a, y - 5, 6, h + 5, '#f5f7f4'); p.rect(a + 4, y - 5, 2, h + 5, R.steel[3]); } p.rect(x - 7, y - 7, w + 14, 8, LINE); p.rect(x - 6, y - 6, w + 12, 6, '#f5f7f4'); p.rect(x - 6, y - 2, w + 12, 2, R.steel[3]);
  }),
  balls: [13, 11, 9, 8, 7].map(ball), heart: heartArt(R.rose.slice(1, 6)), done: heartArt(R.gold.slice(1, 6)),
  him: sprite(32, 42, (p) => drawCharacter(p.ctx, 'me', 'up', 0, 16, 39, 0, 'pitchDay')), kick: sprite(32, 42, (p) => drawCharacter(p.ctx, 'me', 'up', 1, 16, 39, 0, 'pitchDay')),
  her: sprite(32, 42, (p) => drawCharacter(p.ctx, 'partner', 'left', 0, 16, 39, 0, 'pitchHer')),
});
const big = (g, img, x, y) => { g.imageSmoothingEnabled = false; g.drawImage(img, x, y, img.width * 2, img.height * 2); };
export const kickScene = closeup({
  parts: TARGET.map(([id, x, y]) => ({ id, x: x - 17, y: y - 16, w: 34, h: 32 })), start: 'แตะหัวใจในประตู แล้วยิงให้ครบทุกมุม', finale: 'เข้าครบทุกลูก! กองเชียร์ข้างสนามปลื้มมาก', tint: R.blue[3],
  enter(st) { day(); st.shot = null; st.hit = new Set(); st.net = 0; st.cheer = 0; },
  update(st, dt, fx, api) {
    st.net = Math.max(0, st.net - dt * 2); st.cheer = Math.max(0, st.cheer - dt); const s = st.shot; if (!s) return;
    s.k += dt * 1.9; if (s.k >= 1 && !s.in) { s.in = true; st.hit.add(s.id); st.net = 1; st.cheer = 1.6; api.sfx('sparkle'); fx.hearts(s.x, s.y, 6); fx.hearts(400, 176, 3); } if (s.k > 1.9) st.shot = null;
  },
  tap(id, st, fx, api) { const [, x, y] = TARGET.find((q) => q[0] === id); if (st.shot && !st.shot.in) st.hit.add(st.shot.id); st.shot = { id, x, y, k: 0, in: false }; api.sfx('pop'); return ['ยิงเลย!', 'มุมนี้เข้าแน่นอน', 'โค้งสวยมาก'][st.hit.size % 3]; },
  draw(g, st) {
    const a = day(), t = st.t, s = st.shot; g.drawImage(a.bg, 0, 0); blit(g, a.net, Math.sin(st.net * 18) * st.net * 2, 0);
    for (const [id, x, y] of TARGET) blit(g, st.hit.has(id) ? a.done : a.heart, x - 13, y - 12 + Math.sin(t * 2 + x) * 1.5);
    const kick = s && s.k < 0.35; g.fillStyle = PAL.shadow; g.fillRect(168, 246, 44, 6); g.fillRect(396, 224, 40, 5); big(g, kick ? a.kick : a.him, 158 + (kick ? 8 : 0), 172 - (kick ? 4 : 0)); big(g, a.her, 384, 150 - Math.abs(Math.sin(st.cheer * 9)) * (st.cheer > 0 ? 6 : 0));
    let x = 240, y = 236, im = a.balls[0];
    if (s) { const k = Math.min(1, s.k), u = 1 - (1 - k) ** 1.6; x = 240 + (s.x - 240) * u + Math.sin(k * Math.PI) * (s.x < 240 ? -22 : 22); y = 236 + (s.y - 236) * u - Math.sin(k * Math.PI) * 18; if (s.k > 1) y += Math.min(148 - s.y, (s.k - 1) ** 2 * 190); im = a.balls[Math.min(4, Math.floor(u * 5))]; }
    if (!s) { g.fillStyle = PAL.shadow; g.fillRect(229, 247, 26, 4); } blit(g, im, x - im.width / 2, y - im.height / 2);
  },
});
