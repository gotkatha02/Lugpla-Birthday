// Movie night at home. movieMemory() builds one date: the tickets, the big screen,
// the marquee and the popcorn cart are shared, `extras` belong to that film.
import { C, R, P, box, line, ellipse, poly, glow, bake, rng, art, heart } from '../christmas/px.js';
import { PAL, RAMP } from '../../art/palette.js';
import { FILMS, FW, FH, HEROES, hero, centipede } from './films.js';
import { cinemaScene, corn } from './scene.js';
import { centre } from './font.js';

const once = (w, h, fn) => { let c; return () => (c ||= bake(w, h, fn)); };
const shadow = (ctx, x, y, rx, ry) => ellipse(ctx, x, y, rx, ry, PAL.shadow);
const photo = (name) => new URL(`./photos/${name}.jpg`, import.meta.url).href;

/* ---- popcorn cart: 38x64 ---- */
const cart = once(44, 66, (ctx) => {
  const K = RAMP.red;
  for (const x of [9, 33]) { ellipse(ctx, x, 59, 6, 6, C.ink); ellipse(ctx, x, 59, 4, 4, C.y0); ellipse(ctx, x, 59, 2, 2, C.w1); }
  box(ctx, 4, 38, 34, 19, K[3], K[4], K[1]); R(ctx, 7, 42, 28, 11, K[2]); art(ctx, heart, 18, 44, C.y2);
  box(ctx, 2, 35, 38, 4, C.y1, C.y3, C.y0);
  R(ctx, 5, 15, 32, 21, C.ink); R(ctx, 6, 16, 30, 19, '#5a3a3a'); R(ctx, 7, 16, 28, 19, '#8a5a40');
  for (const x of [5, 35]) R(ctx, x, 14, 2, 22, C.y1);
  for (let i = 0; i < 9; i++) R(ctx, 3 + i * 4, 5, 4, 10, i % 2 ? C.i3 : K[3]);
  for (let i = 0; i < 9; i++) { ellipse(ctx, 5 + i * 4, 15, 1.6, 2, i % 2 ? C.i3 : K[3]); } R(ctx, 2, 4, 38, 2, C.ink); poly(ctx, [[8, 4], [21, -2], [34, 4]], C.ink); poly(ctx, [[11, 4], [21, 0], [31, 4]], C.y1);
  R(ctx, 2, 5, 1, 10, C.ink); R(ctx, 39, 5, 1, 10, C.ink);
});
function drawCart(ctx, x, y, t) {
  shadow(ctx, x + 21, y + 63, 21, 3); ctx.drawImage(cart(), x, y);
  R(ctx, x + 16, y + 18, 11, 5, C.ink); R(ctx, x + 17, y + 18, 9, 4, C.m4); R(ctx, x + 17, y + 18, 9, 1, C.i3);
  const r = rng(4); for (let i = 0; i < 26; i++) corn(ctx, x + 7 + r() * 23, y + 27 + r() * 5, i);
  for (let i = 0; i < 5; i++) { const k = (t * 0.9 + i * 0.2) % 1; corn(ctx, x + 19 + Math.sin(i * 2.4) * 11 * k, y + 20 - Math.sin(k * 3.1) * 3 + k * k * 9, i); }
  glow(ctx, x + 21, y + 24, 18, '#ffb45a', 0.09, 3);
}

/* ---- pull-down screen: 126x58 ---- */
let small, lastFrame = '';
function drawScreen(ctx, x, y, t, film) {
  small ||= bake(FW, FH, () => {});
  const f = film + Math.floor(t * 10); // ten pictures a second is plenty at this size
  if (f !== lastFrame) { lastFrame = f; FILMS[film](small.getContext('2d'), Math.floor(t * 10) / 10, null); }
  R(ctx, x - 2, y, 130, 5, C.ink); R(ctx, x - 1, y + 1, 128, 3, C.m4); R(ctx, x - 1, y + 1, 128, 1, C.i3);
  R(ctx, x, y + 4, 126, 54, C.ink); R(ctx, x + 1, y + 5, 124, 51, '#0d0914');
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(small, x + 3, y + 6, 120, 49); ctx.restore();
  R(ctx, x - 1, y + 57, 128, 3, C.ink); R(ctx, x, y + 57, 126, 1, C.m5); line(ctx, x + 63, y + 60, x + 63, y + 64, C.m2); ellipse(ctx, x + 63, y + 65, 1, 1, C.y1);
}

/* ---- marquee over the bed: 112x34 ---- */
function drawMarquee(ctx, x, y, t, m) {
  box(ctx, x, y, 112, 34, RAMP.red[2], RAMP.red[4], RAMP.red[1]); R(ctx, x + 5, y + 5, 102, 24, C.ink); R(ctx, x + 6, y + 6, 100, 22, '#fff2c4'); R(ctx, x + 6, y + 16, 100, 1, '#d9b98a');
  centre(ctx, m.sign[0], x + 56, y + 8, '#ad2f3f'); centre(ctx, m.sign[1], x + 56, y + 19, C.ink);
  for (let i = 0; i < 40; i++) {
    const p = i < 16 ? [x + 3 + i * 7, y + 2] : i < 20 ? [x + 108, y + 4 + (i - 16) * 8] : i < 36 ? [x + 108 - (i - 20) * 7, y + 30] : [x + 2, y + 28 - (i - 36) * 8];
    const on = (i + Math.floor(t * 4)) % 3; R(ctx, p[0], p[1], 2, 2, on ? C.y1 : '#fffaf0'); if (!on) glow(ctx, p[0] + 1, p[1] + 1, 4, '#ffb45a', 0.14, 2);
  }
}

/* ---- tickets on the coffee table: 34x20 ---- */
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
  centipede(ctx, (s) => [cx + Math.cos(s / 30) * 33, cy + Math.sin(s / 30) * 13], a * 30, 15, 6, t * 0.5, ['#4f1830', '#d64c48', '#fbaa86', '#ffdd8a']);
  const hx = Math.round(cx + Math.cos(a + 0.2) * 33), hy = Math.round(cy + Math.sin(a + 0.2) * 13);
  R(ctx, hx - 5, hy - 9, 9, 2, C.ink); R(ctx, hx - 3, hy - 13, 5, 4, C.ink); R(ctx, hx - 3, hy - 10, 5, 1, C.r3);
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
  const scene = cinemaScene(m), sceneLabel = 'เข้าโรงดูหนัง';
  return {
    id: m.id, date: m.date, title: m.title, theme: 'cinema',
    drawBack() {},
    drawFront(ctx, t) { // light from the screen on the floorboards
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.07 + 0.015 * Math.sin(t * 5) * Math.sin(t * 1.7);
      poly(ctx, [[306, 97], [373, 97], [352, 150], [256, 150]], m.light); poly(ctx, [[306, 97], [373, 97], [340, 172], [222, 172]], m.light); ctx.restore();
    },
    objects: [
      {
        id: `${m.id}-tickets`, label: 'ตั๋วหนังคู่', x: 241, y: 126, w: 34, h: 20, sortY: 161, solid: false,
        draw(ctx, t) { drawTickets(ctx, this.x, this.y, t); },
        inspect: { title: m.title, text: m.details, images: [{ src: photo(m.photo), caption: '' }], scene, sceneLabel },
      },
      {
        id: `${m.id}-screen`, label: 'จอหนัง', x: 308, y: 8, w: 126, h: 58, sortY: 0, solid: false,
        draw(ctx, t) { drawScreen(ctx, this.x, this.y, t, m.film); },
        inspect: { scene },
      },
      {
        id: `${m.id}-popcorn`, label: 'รถป๊อปคอร์น', x: 317, y: 70, w: 44, h: 66, solid: true, collider: { x: 319, y: 122, w: 40, h: 12 }, sortY: 133,
        draw(ctx, t) { drawCart(ctx, this.x, this.y, t); },
        inspect: { title: 'รถป๊อปคอร์น', text: 'ป๊อปคอร์นคั่วใหม่ๆ หยิบไปกินหน้าจอกันได้เลย' },
      },
      {
        id: `${m.id}-sign`, label: 'ป้ายไฟหน้าโรง', x: 14, y: 10, w: 112, h: 34, sortY: 0, solid: false,
        draw(ctx, t) { drawMarquee(ctx, this.x, this.y, t, m); },
        inspect: { title: 'ป้ายไฟหน้าโรง', text: m.signText },
      },
      ...m.extras.map((o) => ({ ...o, id: `${m.id}-${o.id}` })),
    ],
  };
}
export const ON_TABLE = { sortY: 221, solid: false };
export const ON_RUG = { solid: true };
