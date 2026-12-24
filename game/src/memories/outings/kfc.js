// The fried-chicken shop in the evening: white tiles, the days of the week on the wall, soft serve at the counter.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, blit, tone, rng } from '../birthday/px.js';
import { limb } from '../trips/paint.js';
import { write, centre } from '../movies/font.js';
import { closeup } from '../gifts/closeup.js';
import { LINE, prop, box, frameRoom, homeBoard, lightMap, multiply, halo, flipped } from './kit.js';

const TILE = ['#cbb494', '#e6d3b4', '#f3e5ca', '#fbf2dd'], CHOC = ['#2a1518', '#43221f', '#5f342a', '#7e4a38', '#a26a4e'], MILK = ['#b7aaa8', '#d8cdc4', '#efe6d8', '#fbf6ea', '#ffffff'], WAF = ['#96683a', '#bd8c50', '#dcb273', '#f0d199', '#fbe9c4'];
const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const tiles = (p, x0, y0, w, h, tw, th) => { p.each(x0, y0, w, h, (x, y) => { const j = Math.floor((y - y0) / th), a = x - x0 + (j % 2) * tw / 2; return a % tw === 0 || (y - y0) % th === 0 ? TILE[0] : tone(TILE.slice(1), 0.75 + ((Math.floor(a / tw) * 5 + j * 3) % 4) * 0.06 - (a % tw) / tw * 0.12, x, y, 0.5); }); };
/** Raised letters, dark face with a shadow under them. */
const raised = (g, s, x, y, c, k) => { write(g, s, x + k, y + k, 'rgba(90,60,40,.35)', k); write(g, s, x, y, c, k); };

/** Soft serve in a wafer cup. n = turns of cream still there (0..5), s = pixels per unit; 26 x 58 units. */
export const cone = (s, n = 5, paper = true) => sprite(28 * s, 60 * s, (p) => {
  const cx = 14 * s;
  const part = (y0, y1, a, b, c, soft = 0.6) => p.each(0, y0 * s, 28 * s, (y1 - y0) * s, (x, y) => { const k = (y / s - y0) / (y1 - y0), hw = (a + (b - a) * k) * s, u = (x + 0.5 - cx) / hw; return Math.abs(u) > 1 ? null : tone(c, 0.78 - u * 0.32 - Math.max(0, -u - 0.6) * 0.5, x, y, soft); });
  part(39, 52, 6, 4.6, WAF); for (let y = 40; y < 52; y += 3) p.rect(cx - 5 * s, y * s, 10 * s, Math.max(1, s / 2), WAF[1]);
  if (paper) { p.each(0, 41 * s, 28 * s, 18 * s, (x, y) => { const v = (y / s - 41) / 18, u = (x + 0.5 - cx) / ((7 - v * 3.6) * s); return Math.abs(u) > 1 || v < Math.abs(u) * 0.12 ? null : tone(MILK, 0.85 - u * 0.2 + Math.sin(x / s * 1.7 + y / s * 0.5) * 0.1, x, y); }); }
  part(31, 41, 8.4, 7.4, WAF); p.rect(cx - 8.4 * s, 31 * s, 16.8 * s, Math.max(1, s * 0.8), WAF[4]); p.rect(cx - 7.6 * s, 40 * s, 15.2 * s, Math.max(1, s * 0.6), WAF[1]);
  for (let i = 0; i < 5; i++) p.rect(cx + (-5.6 + i * 2.6) * s, 34 * s, Math.max(1, s * 0.8), 3 * s, WAF[1]);
  const T = [[29, 9.6, 4.4], [23.5, 8.8, 4.2], [18.5, 7.2, 3.9], [13.5, 5.2, 3.5], [9, 3.2, 3]];
  T.slice(0, n).forEach(([y, rx, ry], i) => p.each(0, (y - ry - 1.6) * s, 28 * s, (ry * 2 + 3.2) * s, (a, b) => { const u = (a + 0.5 - cx) / (rx * s), v = ((b + 0.5) / s - y + u * 1.4) / ry; if (u * u + v * v > 1) return null; return tone(MILK, 0.72 - u * 0.24 - v * 0.42 + Math.sin(u * 5 + v * 2 + i) * 0.05, a, b, 0.7); }));
  if (n === 5) for (let i = 0; i < 9 * s; i++) { const k = i / (9 * s), w = Math.max(1, (0.5 + k * 2) * s); p.rect(cx - w / 2 + Math.sin(k * 3) * -1.4 * s + s, i + s * 0.5, w, 1, MILK[k < 0.2 ? 4 : 3]); }
  if (n && n < 5) { const [y, rx] = T[n - 1]; p.ell(cx, (y - 3) * s, rx * 0.62 * s, 1.5 * s, MILK[1]); } if (!n) p.ell(cx, 31.6 * s, 7 * s, 1.6 * s, WAF[1]); p.outline();
});
const swirl = () => sprite(52, 86, (p) => { // big chocolate soft-serve stand-up
  box(p, 8, 76, 36, 10, R.steel, 3); [[62, 22, 13], [48, 20, 12], [35, 16, 11], [23, 11, 9], [13, 6, 7]].forEach(([y, rx, ry], i) => p.each(0, y - ry - 6, 52, ry * 2 + 12, (a, b) => { const u = (a - 25.5) / rx, v = (b - y + u * 4) / ry; return u * u + v * v > 1 ? null : tone(CHOC, 0.62 - u * 0.2 - v * 0.42 + (u < -0.3 && v < -0.2 ? 0.2 : 0) + i * 0.01, a, b, 0.6); }));
  p.line(27, 2, 25, 8, CHOC[3], 3); p.outline('#fffaf0'); p.outline(LINE);
});
const bucket = (s = 1) => sprite(34 * s, 38 * s, (p) => {
  const G = ['#8a4a24', '#b86c30', '#db9446', '#f1b964']; for (const [x, y] of [[9, 10], [18, 7], [26, 11], [14, 13], [22, 14]]) p.ball(x * s, y * s, 6 * s, 5 * s, G, 1.2);
  p.each(3 * s, 14 * s, 28 * s, 23 * s, (x, y) => { const u = (x / s - 17) / (13 - (y / s - 14) * 0.14); return Math.abs(u) > 1 ? null : (Math.floor((u + 1) * 3.5) % 2 ? tone(R.steel.slice(3), 0.9 - u * 0.3, x, y) : tone(R.red.slice(1, 5), 0.8 - u * 0.3, x, y)); }); p.ell(17 * s, 26 * s, 6 * s, 5 * s, PAL.white); p.ell(17 * s, 26 * s, 2.5 * s, 2.5 * s, R.red[3]); p.rect(3.6 * s, 14 * s, 26.8 * s, s, '#fffaf0'); p.outline(LINE);
});
const table = (w) => sprite(w, 46, (p) => { p.rect(w / 2 - 4, 26, 8, 18, LINE); p.rect(w / 2 - 3, 26, 3, 17, R.steel[2]); p.rect(w / 2, 26, 3, 17, R.steel[1]); p.rect(w / 2 - 14, 42, 28, 4, LINE); p.rect(w / 2 - 13, 43, 26, 1, R.steel[2]); p.rect(0, 0, w, 28, LINE); p.each(1, 1, w - 2, 21, (x, y) => tone(['#d7c09c', '#eadab8', '#f7ecd4', '#fffaf0'], 0.9 - y / 60, x, y)); p.rect(1, 22, w - 2, 5, R.red[2]); p.rect(1, 22, w - 2, 1, R.red[4]); });
const seat = () => sprite(30, 46, (p) => { p.rect(1, 0, 8, 38, LINE); p.each(2, 1, 6, 36, (x, y) => tone(R.red.slice(1, 5), 0.95 - y / 60 - (x - 2) / 16, x, y)); p.rect(5, 24, 24, 14, LINE); p.each(6, 25, 22, 8, (x, y) => tone(R.red.slice(2, 5), 0.95 - (y - 25) / 14, x, y)); p.rect(6, 33, 22, 4, R.red[1]); p.rect(6, 38, 4, 8, R.steel[1]); p.rect(23, 38, 4, 8, R.steel[1]); });
export const tray = () => sprite(58, 16, (p) => { p.rect(1, 3, 56, 12, R.red[1]); p.rect(2, 3, 54, 10, R.red[3]); p.rect(5, 5, 48, 7, '#fffaf0'); p.outline(LINE); });
const counter = () => sprite(130, 84, (p) => {
  // black soft-serve machine and a till
  box(p, 86, 2, 36, 40, ['#0e0c16', '#1b1925', '#2b2937', '#5c5660'], 1); p.rect(90, 6, 28, 9, '#12101a'); p.rect(92, 8, 12, 2, '#8bba6e'); p.rect(108, 8, 6, 2, R.red[3]); for (const x of [94, 108]) { p.rect(x, 18, 7, 8, R.steel[2]); p.rect(x, 18, 2, 8, R.steel[4]); p.rect(x + 2, 26, 3, 4, R.steel[3]); } p.rect(90, 36, 28, 4, R.steel[1]);
  box(p, 12, 22, 26, 18, R.ink, 2); p.rect(15, 25, 20, 10, '#8cabd3'); p.rect(15, 25, 20, 2, '#dbe9e8'); p.draw(bucket(), 44, 6);
  p.rect(0, 40, 130, 12, LINE); p.rect(1, 41, 128, 6, '#fffaf0'); p.rect(1, 47, 128, 4, R.steel[3]); p.rect(0, 51, 130, 33, LINE); for (let x = 1; x < 129; x++) p.rect(x, 52, 1, 31, Math.floor((x - 1) / 8) % 2 ? (x % 8 === 0 ? R.steel[3] : '#f5f0e4') : (x % 8 === 0 ? R.red[1] : R.red[3])); box(p, 42, 57, 46, 20, ['#b2b9c2', '#dbe0e2', '#fffaf0', '#ffffff'], 2); centre(p.ctx, 'KFC', 65, 60, R.red[2], 2); p.rect(1, 80, 128, 3, R.red[0]);
});
const shell = () => sprite(480, 270, (p) => {
  const r = rng(17); tiles(p, 0, 0, 480, 98, 16, 9);
  p.each(0, 98, 480, 172, (x, y) => { const i = Math.floor(x / 24), j = Math.floor((y - 98) / 18); if (x % 24 === 0 || (y - 98) % 18 === 0) return '#a08d86'; return tone((i + j) % 2 ? ['#b7a59b', '#c9b8ac', '#d8c9bb'] : ['#d9cbbb', '#e8dccb', '#f3eadb'], 0.6 + ((i * 7 + j * 3) % 5) * 0.06, x, y, 0.8); });
  p.rect(8, 88, 464, 9, LINE); p.rect(8, 89, 464, 7, R.red[2]); p.rect(8, 89, 464, 1, R.red[4]); p.rect(8, 97, 464, 1, LINE); p.ctx.fillStyle = PAL.shadow; p.ctx.fillRect(8, 98, 464, 3);
  box(p, 26, 28, 50, 69, R.steel, 1); p.each(30, 32, 42, 64, (x, y) => tone(['#231f47', '#3e3260', '#7b4d63', '#c98a62', '#ffd998'], (y - 28) / 70, x, y)); p.rect(50, 32, 2, 64, R.steel[1]); for (const x of [45, 55]) p.rect(x, 58, 2, 14, R.steel[4]); p.draw(homeBoard(), 34, 34); p.rect(30, 99, 42, 8, LINE); p.rect(31, 100, 40, 6, R.red[1]);
  // window on the street at dusk
  p.rect(90, 16, 124, 70, LINE); p.each(94, 20, 116, 62, (x, y) => tone(['#1f1d48', '#3a2d62', '#6d4770', '#b86d6d', '#eba06a'], (y - 20) / 66, x, y));
  let x = 94; while (x < 210) { const w = Math.min(9 + r() * 14 | 0, 210 - x), h = 14 + r() * 28 | 0; p.rect(x, 82 - h, w, h, '#241d42'); for (let j = 85 - h; j < 78; j += 5) for (let i = x + 2; i < x + w - 2; i += 4) if (r() > 0.45) p.rect(i, j, 2, 2, r() > 0.5 ? '#ffdd8a' : '#f0a070'); x += w; }
  for (const a of [131, 170]) p.rect(a, 17, 4, 68, R.steel[1]); p.rect(90, 16, 124, 4, R.steel[1]); p.rect(90, 82, 124, 4, R.steel[2]); for (let i = 0; i < 12; i++) p.line(100 + i, 74 - i * 4, 104 + i, 74 - i * 4, 'rgba(255,255,255,.25)');
  raised(p.ctx, 'EVERYDAY', 230, 9, R.red[3], 1); DAYS.forEach((d, i) => raised(p.ctx, d, 230, 20 + i * 10, R.ink[1], 1));
  // menu boards
  const M = [bucket(), cone(1, 5), null]; for (let i = 0; i < 3; i++) { const a = 332 + i * 46; box(p, a, 10, 44, 40, ['#0e0c16', '#1b1925', '#2b2937', '#5c5660'], 1); if (M[i]) p.ctx.drawImage(M[i], 0, 0, M[i].width, 34, a + (i ? 8 : 5), 13, M[i].width, 34); else { p.ball(a + 22, 24, 13, 7, ['#a5622e', '#d0893f', '#efb766'], 0.6); p.rect(a + 9, 28, 26, 3, R.green[3]); p.rect(a + 9, 31, 26, 3, '#8a4a24'); p.ball(a + 22, 36, 13, 4, ['#a5622e', '#d0893f', '#efb766'], 0.6); } }
  p.rect(332, 54, 136, 3, LINE); p.rect(332, 55, 136, 1, R.red[3]); frameRoom(p);
});

let A = null;
const bake = () => A || (A = { shell: shell(), light: lightMap(480, '#d9c4c6', [[250, 40, 150, '#3a3020'], [400, 80, 150, '#3a3224'], [220, 190, 200, '#2c241c'], [51, 96, 60, '#30241a']]), lamp: halo(46, '#ffdd8a'),
  props: [prop(counter(), 336, 122, 62), prop(sprite(170, 48, (p) => { p.draw(seat(), 0, 0); p.draw(flipped(seat()), 140, 0); p.draw(table(110), 30, 2); }), 136, 184, 80), prop(sprite(72, 46, (p) => { p.draw(table(72), 0, 0); }), 384, 228, 30), prop(bucket(), 402, 228.5, 0, 28), prop(sprite(30, 46, (p) => p.draw(seat(), 0, 0)), 352, 226, 12)] });
export const place = {
  name: 'ร้าน KFC', preload: bake, FLOOR: { x: 14, y: 104, w: 452, h: 152 }, SPAWN: { x: 214, y: 224, dir: 'down', partner: { x: 240, y: 224, dir: 'down' } }, EXIT: { x: 28, y: 32, w: 46, h: 64 },
  COLLIDERS: [{ x: 336, y: 100, w: 130, h: 22 }, { x: 138, y: 162, w: 166, h: 22 }, { x: 354, y: 212, w: 104, h: 16 }],
  get PROPS() { return bake().props; }, draw(g) { g.drawImage(bake().shell, 0, 0); },
  drawForeground(g, t = 0) { const a = bake(); for (const x of [112, 208, 306]) { g.fillStyle = LINE; g.fillRect(x, 5, 1, 6); g.fillRect(x - 7, 11, 15, 5); g.fillStyle = R.red[3]; g.fillRect(x - 6, 12, 13, 3); g.fillStyle = '#fff2c4'; g.fillRect(x - 4, 16, 9, 2); } multiply(g, a.light); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.22 + 0.02 * Math.sin(t * 2); for (const x of [112, 208, 306]) g.drawImage(a.lamp, x - 46, -30); g.restore(); },
};
export const swirlArt = swirl;

/* ---- close-up: two cones side by side in front of the wall ---- */
let S = null;
const S4 = 3;
// Arm and palm go behind the cone, fingers in front. The paper's middle is at (150, 40).
const hand = (K) => sprite(200, 144, (p) => { const g = p.ctx; limb(g, [[34, 176, 29], [92, 84, 19], [118, 58, 19], [134, 44, 20]], K, 0.02, 0.8); limb(g, [[126, 34, 9], [148, 20, 7.5], [160, 14, 6]], K, 0.08, 0.8); p.outline(); });
const fingers = (K, nail) => sprite(200, 144, (p) => {
  for (let i = 0; i < 4; i++) { limb(p.ctx, [[122 - i, 32 + i * 11, 7.5], [144 - i, 29 + i * 11, 7], [165 - i * 3, 33 + i * 11, 5.8]], K, 0.05, 0.8); p.ell(166 - i * 3, 32 + i * 11, 3.4, 2.8, nail); p.line(126, 38 + i * 11, 160 - i * 3, 38 + i * 11, K[1]); } p.outline();
});
const close = () => S || (S = {
  bg: sprite(480, 270, (p) => { tiles(p, 0, 0, 480, 270, 48, 26); p.each(0, 196, 480, 74, (x, y) => tone(['#c9bfb6', '#e4dcd0', '#f7f1e6', '#ffffff'], 0.95 - (y - 196) / 110, x, y)); p.rect(0, 194, 480, 3, LINE); p.rect(0, 197, 480, 5, R.red[3]); p.ctx.imageSmoothingEnabled = false; const s = swirl(); p.ctx.drawImage(s, 372, 28, 104, 172); box(p, 4, 122, 84, 72, ['#0e0c16', '#1b1925', '#2b2937', '#454354'], 1); p.rect(14, 132, 64, 18, '#12101a'); p.rect(18, 137, 26, 4, '#8bba6e'); p.rect(26, 158, 12, 18, R.steel[2]); p.rect(54, 158, 12, 18, R.steel[2]); }),
  cones: [0, 1, 2, 3, 4, 5].map((n) => cone(S4, n)), arm: [hand(R.skinHer), flipped(hand(R.skinMe))], hold: [fingers(R.skinHer, '#f9d3d0'), flipped(fingers(R.skinMe, '#f0c4a4'))], light: lightMap(480, '#e2d0ca', [[240, 60, 300, '#342c1c']]),
});
const WALL = ['EVERYDAY', ...DAYS];
export const coneScene = closeup({
  parts: [{ id: 'l', x: 154, y: 50, w: 78, h: 130 }, { id: 'r', x: 252, y: 50, w: 78, h: 130 }, { id: 'wall', x: 92, y: 6, w: 60, h: 150 }, { id: 'swirl', x: 380, y: 34, w: 88, h: 140 }],
  start: 'ไอศกรีมสองโคน แตะเพื่อกินคนละคำ', finale: 'กินไอศกรีมด้วยกันได้ทุกวัน จันทร์ถึงอาทิตย์', tint: R.gold[3],
  enter(st) { close(); st.n = [5, 5]; st.day = 0; st.bump = [0, 0]; }, update(st, dt) { st.bump = st.bump.map((b) => Math.max(0, b - dt * 3)); },
  tap(id, st, fx, api) {
    if (id === 'wall') { st.day = (st.day + 1) % 8; api.sfx('blip'); return ['EVERYDAY ก็คือทุกวันนั่นแหละ', 'กินวันจันทร์', 'กินวันอังคาร', 'กินวันพุธ', 'กินวันพฤหัส', 'กินวันศุกร์', 'กินวันเสาร์', 'กินวันอาทิตย์'][st.day]; }
    if (id === 'swirl') { api.sfx('sparkle'); fx.sparks(424, 80, 16, [CHOC[3], CHOC[4], '#fff2c4'], 90); return 'ป้ายช็อกโกแลตอันใหญ่ ใหญ่กว่าโคนจริงเยอะเลย'; }
    const i = id === 'l' ? 0 : 1, x = i ? 291 : 193; st.bump[i] = 1; st.n[i] = st.n[i] ? st.n[i] - 1 : 5; api.sfx(st.n[i] === 5 ? 'sparkle' : 'pop'); if (st.n[i] === 5) fx.hearts(x, 70, 6); else fx.sparks(x, 74, 9, MILK.slice(2), 60);
    return st.n[i] === 5 ? 'หมดแล้ว เติมให้ใหม่เต็มโคน' : st.n[i] === 0 ? 'เกลี้ยงโคน แตะอีกทีเพื่อเติม' : i ? 'งั้มมม' : 'เย็นชื่นใจ';
  },
  draw(g, st) {
    const a = close(), t = st.t; g.drawImage(a.bg, 0, 0); WALL.forEach((d, i) => raised(g, d, 96, 10 + i * 18, i === st.day ? R.red[3] : R.ink[1], 1)); // small letters, far behind the cones
    const by = (i) => Math.round(Math.sin(t * 1.6 + i) * 1.2 + st.bump[i] * 5);
    for (const i of [0, 1]) { const y = by(i), x = i ? 249 : 151; blit(g, a.arm[i], i ? 241 : 43, 130 + y); blit(g, a.cones[st.n[i]], x, 22 + y); blit(g, a.hold[i], i ? 241 : 43, 130 + y); }
    multiply(g, a.light);
  },
});
