// A trip to the cinema. movieMemory() builds one date: the cinema, tickets, poster
// and seats are shared, `extras` belong to that film.
import { C, R, P, box, line, ellipse, poly, glow, bake, rng, art } from '../christmas/px.js';
import { PAL } from '../../art/palette.js';
import { HEROES, hero, centipede } from './films.js';
import { cinemaScene, corn, ticket } from './scene.js';
import { SCREEN, SEATS, cinemaFor } from './place.js';

const shadow = (ctx, x, y, rx, ry) => ellipse(ctx, x, y, rx, ry, PAL.shadow);

/* ---- the pair of tickets up close, on a table with something from that day ---- */
const VW = 190, VH = 304, ZOOM = 3;
function keepsake(m) {
  const small = bake(VW, VH, (ctx) => {
    const [wall, stripe, top, vein] = m.table;
    R(ctx, 0, 0, VW, 60, wall); for (let x = 0; x < VW; x += 12) R(ctx, x, 0, 5, 60, stripe);
    const r = rng(9); for (let i = 0; i < 26; i++) { const x = r() * VW, y = 4 + r() * 34; ellipse(ctx, x, y, 2, 2, stripe); P(ctx, x, y, i % 3 ? C.y1 : C.y3); }
    R(ctx, 0, 59, VW, 1, C.ink); R(ctx, 0, 60, VW, VH - 60, top); R(ctx, 0, 60, VW, 2, C.i3);
    for (let i = 0; i < 20; i++) { const x = r() * VW, y = 66 + r() * 230; line(ctx, x, y, x + 14 + r() * 30, y + 4 + r() * 10, vein); }
    m.keepsake(ctx);
    ctx.save(); ctx.globalAlpha = 0.25; R(ctx, 13, 81, 150, 112, C.ink); R(ctx, 32, 192, 150, 104, C.ink); ctx.restore();
    ctx.drawImage(ticket(m, m.ticket.seats[0]), 10, 77); ctx.drawImage(ticket(m, m.ticket.seats[1]), 29, 184);
  });
  return bake(VW * ZOOM, VH * ZOOM, (ctx) => ctx.drawImage(small, 0, 0, VW * ZOOM, VH * ZOOM)).toDataURL();
}

/* ---- tickets on the stand by the doors: 34x20 ---- */
function drawTickets(ctx, x, y, t) {
  const b = Math.round(Math.sin(t * 2) * 0.6); shadow(ctx, x + 17, y + 19, 15, 1);
  for (const [dx, dy] of [[1, 3], [16, 1]]) {
    const X = x + dx, Y = y + dy + b; box(ctx, X, Y, 17, 15, '#3a62c0', '#7fa0e8', '#24458f'); R(ctx, X + 2, Y + 5, 13, 5, C.i3); R(ctx, X + 3, Y + 7, 6, 1, C.m2); R(ctx, X + 11, Y + 6, 3, 3, C.r3); R(ctx, X + 2, Y + 2, 6, 2, C.i3); R(ctx, X + 12, Y + 2, 2, 2, C.i3); R(ctx, X + 1, Y + 11, 15, 1, '#f08a3a'); R(ctx, X + 1, Y + 12, 15, 2, C.i3);
  }
}

/* ---- things for each film ---- */
// potted herbs in three colours, on the round rug
const pot = (ctx, x, y, a, b, c, t, i) => {
  shadow(ctx, x, y, 9, 2); const s = Math.round(Math.sin(t * 1.3 + i * 2) * 0.7);
  for (const [dx, dy, r] of [[-6, -17, 4], [6, -17, 4], [0, -23, 5], [-3, -14, 4], [4, -13, 4]]) { ellipse(ctx, x + dx + s, y + dy, r + 1, r, C.ink); ellipse(ctx, x + dx + s, y + dy, r, r - 1, b); ellipse(ctx, x + dx + s - 1, y + dy - 1, r - 2, r - 3, c); line(ctx, x + dx + s, y + dy - 1, x + dx * 0.4, y + dy + 5, a); }
  poly(ctx, [[x - 8, y - 11], [x + 9, y - 11], [x + 6, y + 1], [x - 5, y + 1]], C.ink); poly(ctx, [[x - 6, y - 9], [x + 7, y - 9], [x + 5, y], [x - 4, y]], C.w3); R(ctx, x - 7, y - 11, 15, 3, C.w4); R(ctx, x - 7, y - 11, 15, 1, C.w5); R(ctx, x + 3, y - 8, 2, 7, C.w2);
};
export function drawHerbs(ctx, x, y, t) {
  pot(ctx, x + 14, y + 36, ...['#28504a', '#3a7356', '#8bba6e'], t, 0); pot(ctx, x + 60, y + 36, ...['#283562', '#3c5288', '#8cabd3'], t, 1); pot(ctx, x + 37, y + 46, ...['#4f1830', '#ad2f3f', '#ef7a62'], t, 2);
}
export function drawTypewriter(ctx, x, y, t) {
  shadow(ctx, x + 18, y + 33, 18, 2);
  R(ctx, x + 8, y, 20, 14, C.ink); R(ctx, x + 9, y + 1, 18, 13, C.i3); for (let i = 0; i < 4; i++) R(ctx, x + 11, y + 3 + i * 2, i === 3 ? 3 + (Math.floor(t * 3) % 9) : 12 - (i % 2) * 3, 1, C.m3);
  box(ctx, x + 3, y + 11, 30, 6, C.m3, C.m5, C.m1); R(ctx, x, y + 12, 3, 4, C.ink); R(ctx, x + 33, y + 12, 3, 4, C.ink); R(ctx, x + 1, y + 13, 2, 2, C.y1);
  poly(ctx, [[x + 4, y + 16], [x + 32, y + 16], [x + 36, y + 34], [x, y + 34]], C.ink); poly(ctx, [[x + 5, y + 17], [x + 31, y + 17], [x + 34, y + 33], [x + 2, y + 33]], '#46324a'); R(ctx, x + 6, y + 17, 24, 1, C.m4); R(ctx, x + 14, y + 18, 8, 2, C.y1);
  const k = Math.floor(t * 6) % 21; for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const dn = k === j * 7 + i; R(ctx, x + 6 - j + i * (3.6 + j * 0.2), y + 21 + j * 4 + (dn ? 1 : 0), 2, 2, dn ? C.y2 : C.i3); }
}
export function drawSnacks(ctx, x, y, t) {
  shadow(ctx, x + 23, y + 38, 22, 2);
  poly(ctx, [[x + 1, y + 13], [x + 16, y + 13], [x + 14, y + 38], [x + 3, y + 38]], C.ink); poly(ctx, [[x + 2, y + 13], [x + 15, y + 13], [x + 13, y + 37], [x + 4, y + 37]], '#1f2a5c'); for (const j of [17, 21, 29, 33]) R(ctx, x + 4, y + j, 4 + (j % 3) * 2, 2, '#3a4fa0'); R(ctx, x + 5, y + 24, 7, 4, C.i3); art(ctx, ['#.#', '###', '.#.'], x + 7, y + 24, '#3a3580'); R(ctx, x, y + 10, 17, 4, C.ink); R(ctx, x + 1, y + 11, 15, 1, C.m4); line(ctx, x + 11, y + 10, x + 12, y, C.ink, 2);
  for (let j = 0; j < 25; j++) { const w = 12 - j * 0.12; R(ctx, x + 33 - w - 1, y + 13 + j, w * 2 + 2, 1, C.ink); for (let i = 0; i < w * 2; i++) P(ctx, x + 33 - w + i, y + 13 + j, Math.floor((i / (w * 2)) * 7) % 2 ? C.i3 : '#3a3580'); }
  ellipse(ctx, x + 33, y + 25, 5, 4, C.i3); art(ctx, ['#.#', '###', '.#.'], x + 32, y + 24, '#d64c48'); R(ctx, x + 20, y + 12, 26, 2, C.i3);
  const r = rng(6); for (let i = 0; i < 22; i++) corn(ctx, x + 21 + r() * 20, y + 9 - r() * 6 * Math.sin((i / 22) * 3.14), i);
  const k = (t * 0.45) % 1; if (k < 0.5) corn(ctx, x + 30 + k * 10, y + 4 - Math.sin(k * 6.28) * 9, 1);
}
// this one is friendly: it only wants to walk round the rug
export function drawPet(ctx, x, y, t) {
  const cx = x + 42, cy = y + 24, a = t * 0.35;
  centipede(ctx, (s) => [cx + Math.cos(s / 30) * 33, cy + Math.sin(s / 30) * 13], a * 30, 20, 6, t * 0.5, ['#4f1830', '#d64c48', '#fbaa86', '#ffdd8a']);
  const hx = Math.round(cx + Math.cos(a + 0.15) * 33), hy = Math.round(cy + Math.sin(a + 0.15) * 13);
  R(ctx, hx - 5, hy - 6, 10, 2, C.ink); R(ctx, hx - 3, hy - 11, 6, 5, C.ink); R(ctx, hx - 3, hy - 7, 5, 1, C.r3);
}
export function drawCase(ctx, x, y, t) {
  shadow(ctx, x + 19, y + 47, 19, 2);
  box(ctx, x, y + 41, 38, 6, C.w2, C.w4, C.w1); R(ctx, x + 1, y, 36, 42, C.ink); R(ctx, x + 2, y + 1, 34, 40, '#1b3a38'); R(ctx, x + 2, y + 1, 34, 3, '#ffe9a8'); glow(ctx, x + 19, y + 6, 18, '#8fcf62', 0.08, 3);
  // bucket with a hooded lid
  poly(ctx, [[x + 9, y + 23], [x + 29, y + 23], [x + 27, y + 41], [x + 11, y + 41]], '#05090d'); poly(ctx, [[x + 10, y + 24], [x + 28, y + 24], [x + 26, y + 41], [x + 12, y + 41]], '#28323a'); R(ctx, x + 12, y + 24, 2, 17, '#626d78'); R(ctx, x + 24, y + 24, 2, 17, '#4a545e'); R(ctx, x + 14, y + 30, 10, 5, '#94a0a6'); art(ctx, ['#.#', '###', '.#.'], x + 17, y + 31, '#2c6f42'); R(ctx, x + 8, y + 22, 22, 2, '#4c9a55');
  poly(ctx, [[x + 10, y + 22], [x + 13, y + 15], [x + 25, y + 15], [x + 28, y + 22]], '#05090d'); poly(ctx, [[x + 12, y + 22], [x + 14, y + 16], [x + 24, y + 16], [x + 26, y + 22]], '#2c6f42'); R(ctx, x + 13, y + 18, 12, 3, '#94a0a6'); R(ctx, x + 13, y + 18, 6, 1, '#d2dad6');
  ellipse(ctx, x + 19, y + 11, 6, 7, '#05090d'); ellipse(ctx, x + 19, y + 11, 5, 6, '#4c9a55'); ellipse(ctx, x + 19, y + 12, 3, 4, '#94a0a6'); R(ctx, x + 17, y + 11, 2, 1, '#05090d'); R(ctx, x + 20, y + 11, 2, 1, '#05090d'); R(ctx, x + 18, y + 14, 3, 1, '#05090d');
  if (Math.sin(t * 2) > 0) { P(ctx, x + 18, y + 11, '#e2ffa8'); P(ctx, x + 20, y + 11, '#e2ffa8'); }
  // glass
  const k = ((t * 0.25) % 1) * 70 - 20; ctx.save(); ctx.beginPath(); ctx.rect(x + 2, y + 4, 34, 37); ctx.clip(); ctx.globalAlpha = 0.2; line(ctx, x + k + 12, y + 2, x + k - 8, y + 42, C.i3, 3); line(ctx, x + 32, y + 4, x + 12, y + 41, C.i3); ctx.restore(); R(ctx, x + 2, y + 4, 1, 37, '#9ed0bd'); R(ctx, x + 35, y + 4, 1, 37, '#66aca2');
}
export function drawHeroes(ctx, x, y, t) {
  const order = [0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI * (0.08 + i * 0.168); return [x + 42 - Math.cos(a) * 34, y + 28 + Math.sin(a) * 15, i]; });
  shadow(ctx, x + 42, y + 26, 9, 2); // the villain stands in the middle, outnumbered
  const X = x + 42, Y = y + 26; poly(ctx, [[X - 4, Y - 20], [X + 4, Y - 20], [X + 9, Y], [X - 9, Y]], C.ink); poly(ctx, [[X - 3, Y - 19], [X + 3, Y - 19], [X + 7, Y - 1], [X - 7, Y - 1]], '#2c6f42'); R(ctx, X - 3, Y - 14, 6, 3, '#94a0a6'); ellipse(ctx, X, Y - 22, 5, 5, C.ink); ellipse(ctx, X, Y - 22, 4, 4, '#4c9a55'); R(ctx, X - 2, Y - 23, 5, 4, '#b2b9c2'); P(ctx, X - 1, Y - 22, C.ink); P(ctx, X + 1, Y - 22, C.ink);
  for (const [hx, hy, i] of order.sort((a, b) => a[1] - b[1])) { const j = Math.max(0, Math.sin(t * 3 - i * 1.05) - 0.6) * 12; shadow(ctx, hx, hy, 7, 2); hero(ctx, Math.round(hx), Math.round(hy - j), HEROES[i], 0, i); }
}

/* ---- one date ---- */
export function movieMemory(m) {
  const scene = cinemaScene(m);
  let picture;
  return {
    id: m.id, date: m.date, title: m.title, theme: 'cinema', place: cinemaFor(m),
    objects: [
      {
        id: `${m.id}-seats`, label: 'ที่นั่งคู่ของเรา', ...SEATS, sortY: 0, solid: false, draw() {},
        inspect: { scene },
      },
      {
        id: `${m.id}-screen`, label: 'จอหนัง', ...SCREEN, sortY: 0, solid: false, draw() {},
        inspect: { title: 'จอหนัง', text: 'หนังกำลังจะเริ่มแล้ว ไปนั่งที่นั่งคู่แถวหลังสุดกัน', scene, sceneLabel: 'นั่งดูด้วยกัน' },
      },
      {
        id: `${m.id}-tickets`, label: 'ตั๋วหนังคู่', x: 305, y: 91, w: 34, h: 20, sortY: 136, solid: false,
        draw(ctx, t) { drawTickets(ctx, this.x, this.y, t); },
        inspect: { title: m.title, text: m.details, get images() { return [picture ||= keepsake(m)]; }, scene, sceneLabel: 'เข้าโรงดูหนัง' },
      },
      {
        id: `${m.id}-counter`, label: 'เคาน์เตอร์ป๊อปคอร์น', x: 14, y: 50, w: 140, h: 70, sortY: 0, solid: false, draw() {},
        inspect: { title: 'เคาน์เตอร์ป๊อปคอร์น', text: 'พนักงานวันนี้คือเจ้าแมวที่บ้าน ป๊อปคอร์นคั่วใหม่ๆ หยิบไปกินในโรงได้เลย' },
      },
      {
        id: `${m.id}-poster`, label: 'โปสเตอร์หนัง', x: 304, y: 31, w: 40, h: 54, sortY: 0, solid: false, draw() {},
        inspect: { title: 'โปสเตอร์หนัง', text: m.signText },
      },
      ...m.extras.map((o) => ({ ...o, id: `${m.id}-${o.id}` })),
    ],
  };
}
export const ON_TABLE = { sortY: 221, solid: false };
export const ON_RUG = { solid: true };
