// The Santa plush at both sizes, and the red boxes behind it.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, rng } from '../birthday/px.js';
import { poly, fur } from '../gifts/art.js';
import { bigText } from '../christmas/px.js';

const MAROON = ['#3a0f1c', '#5c1a28', '#7c2634', '#9c3a44', '#b9545a'];
const SKIN = ['#b9655a', '#dd8f7c', '#f0b29c', '#fbcdb6', '#ffe2cf'];
const TEAL = ['#0f2a30', '#1a4148', '#27595f', '#3d7a7e', '#69a5a4'];
const KNIT = ['#2a1a18', '#3f2a24', '#573c32', '#6f5042'];

const cord = (ramp, base = 0.55) => (x, y) => tone(ramp, base + ((x + (y >> 2)) % 3 === 0 ? -0.16 : 0.06) - y * 0.0004, x, y, 0.4);

// Big plush, 170x232. The ring's centre is at RING.
export const RING = { x: 85, y: 14 };
export const bigSanta = () => sprite(170, 232, (p) => {
  const c = 85;
  p.ctx.translate(0, 16); // the body hangs below the ring and bow
  // feet
  for (const s of [-1, 1]) { p.ell(c + s * 19, 196, 17, 17, (x, y, a, b) => tone(KNIT, 0.7 - a * 0.2 - b * 0.35 + ((x + (y % 4 < 2 ? 0 : 1)) % 3 === 0 ? -0.2 : 0), x, y, 0.4)); }
  // arms: striped sleeve and fluffy mitten
  for (const s of [-1, 1]) {
    poly(p, [[c + s * 30, 126], [c + s * 42, 126], [c + s * 66, 148], [c + s * 52, 162], [c + s * 32, 150]], (x, y) => ((Math.floor(((x - c) * s - (y - 126) * 0.9 + 60) / 5) % 2) ? MAROON[2] : tone(R.cream, 0.7 - s * 0.08, x, y, 0.4)));
    fur(p, c + s * 60, 159, 15, 14, 3 + s, s * -0.06);
  }
  // coat
  poly(p, [[c - 34, 122], [c + 34, 122], [c + 44, 184], [c - 44, 184]], cord(MAROON));
  fur(p, c, 144, 9, 26, 5); fur(p, c, 186, 47, 9, 6, -0.04);
  // belt
  p.rect(c - 41, 158, 82, 12, R.ink[0]); p.rect(c - 41, 159, 82, 1, R.ink[3]); p.rect(c - 41, 168, 82, 1, '#0b0610');
  p.rect(c - 20, 155, 24, 18, R.gold[1]); p.rect(c - 20, 155, 24, 2, R.gold[4]); p.rect(c - 20, 155, 2, 18, R.gold[3]); p.rect(c - 16, 159, 16, 10, R.ink[0]); p.rect(c - 16, 163, 12, 2, R.gold[3]);
  for (const x of [c + 16, c + 22, c + 28]) p.rect(x, 163, 2, 2, '#0b0610');
  // beard ruff and ear flaps
  fur(p, c, 124, 40, 13, 9, -0.02); fur(p, c - 47, 92, 15, 28, 11, 0.02); fur(p, c + 47, 92, 15, 28, 13, -0.08);
  // face
  p.each(c - 41, 64, 82, 58, (x, y) => {
    const a = (x + 0.5 - c) / 40, b = (y + 0.5 - 92) / 28;
    if (Math.abs(a) ** 3.2 + Math.abs(b) ** 3.2 > 1) return null;
    const cheek = Math.max(0, 1 - Math.hypot((Math.abs(a) - 0.62) / 0.36, (b - 0.5) / 0.42));
    return cheek > 0.35 ? tone(['#ffc0ae', '#f7968c', '#ee7d7a'], cheek - 0.15, x, y, 0.8) : tone(SKIN, 0.82 - a * 0.1 - b * 0.16, x, y, 0.5);
  });
  // eyes: white on one side, brown on the other, looking right
  for (const [x, w] of [[c - 34, 24], [c + 11, 23]]) {
    p.rect(x, 74, w, 22, SKIN[0]); p.rect(x + 1, 74, w - 2, 21, '#fffaf0'); p.rect(x + (x < c ? 7 : 8), 74, 15, 21, '#3c241d'); p.rect(x + (x < c ? 7 : 8), 74, 15, 3, '#22130f'); p.rect(x + (x < c ? 9 : 10), 84, 11, 9, '#54342a');
    p.rect(x + (x < c ? 10 : 11), 79, 3, 3, '#fffaf0');
  }
  for (const [x, s] of [[c - 23, -1], [c + 24, 1]]) { p.ball(x, 72, 16, 5, R.cream, 0.3); p.ball(x + s * 8, 74, 8, 5, R.cream, 0.3); p.ball(x - s * 9, 71, 6, 4, R.cream, 0.3); }
  // tear beads, freckles, nose, mouth and moustache
  p.ball(c - 38, 98, 6, 6, ['#8d7787', '#ab95a4', '#c8b5c0', '#e8dbe2'], 0.3); p.ball(c + 37, 99, 6, 6, ['#8d7787', '#ab95a4', '#c8b5c0', '#e8dbe2'], 0.3);
  p.rect(c - 1, 80, 2, 2, SKIN[1]); p.rect(c - 6, 86, 2, 2, SKIN[1]); p.rect(c + 4, 86, 2, 2, SKIN[1]);
  p.ball(c, 113, 4, 4, ['#c84a5a', '#ee7f88', '#fbb0b0'], 0.2);
  for (const s of [-1, 1]) for (let i = 0; i < 24; i++) { const h = 5.5 * Math.sin(Math.min(1, (i + 5) / 15) * 1.57) * (1 - Math.max(0, i - 12) / 14); const y = 101 + Math.sin(i / 24 * 2.4) * 7; for (let j = -h; j <= h; j++) p.px(c + s * (i + 1), y + j, j > h - 2 ? R.cream[1] : j > 1 ? R.cream[2] : R.cream[4]); }
  p.ball(c, 97, 5, 5, ['#a8482a', '#d9713f', '#f2935c', '#ffc092'], 0.3);
  // hat with its fur band
  poly(p, [[c - 44, 62], [c - 39, 34], [c - 29, 17], [c + 29, 17], [c + 39, 34], [c + 44, 62]], cord(MAROON, 0.6));
  fur(p, c, 58, 52, 13, 2, 0.03); fur(p, c - 14, 54, 30, 9, 8, 0.08);
  p.ctx.setTransform(1, 0, 0, 1, 0, 0);
  // ring, strap and bow
  p.each(c - 16, 0, 32, 30, (x, y) => { const d = Math.hypot(x + 0.5 - RING.x, y + 0.5 - RING.y); return d < 13 && d > 8.4 ? tone(['#6f7f74', '#93a596', '#b9c9b4', '#dfe8d2'], 0.7 - (x - c) * 0.02 - (y - 14) * 0.02, x, y, 0.3) : null; });
  p.rect(c - 5, 24, 10, 8, TEAL[2]); p.rect(c - 5, 24, 2, 8, TEAL[4]);
  const satin = (ramp) => (x, y) => tone(ramp, 0.6 + Math.sin(x * 0.4 + y * 0.25) * 0.26, x, y, 0.5);
  const SILVER = R.steel.slice(1);
  for (const s of [-1, 1]) {
    poly(p, [[c, 34], [c + s * 30, 20], [c + s * 46, 27], [c + s * 44, 38], [c + s * 26, 42]], satin(TEAL)); poly(p, [[c, 33], [c + s * 26, 22], [c + s * 40, 28], [c + s * 22, 36]], satin(SILVER)); poly(p, [[c + s * 10, 32], [c + s * 26, 27], [c + s * 32, 30], [c + s * 20, 34]], TEAL[1]);
    poly(p, [[c, 36], [c + s * 16, 36], [c + s * 38, 58], [c + s * 28, 60], [c + s * 26, 66]], satin(s < 0 ? TEAL : SILVER));
    poly(p, [[c, 36], [c + s * 8, 36], [c + s * 18, 60], [c + s * 11, 56], [c + s * 5, 62]], satin(s < 0 ? SILVER : TEAL));
  }
  p.each(c - 7, 28, 14, 13, satin(SILVER)); p.rect(c - 7, 28, 14, 1, R.steel[5]); p.rect(c - 7, 40, 14, 1, R.steel[1]);
  p.outline();
});

export const smallSanta = () => sprite(34, 62, (p) => {
  const c = 17;
  p.ctx.translate(0, 6);
  for (const s of [-1, 1]) { p.ball(c + s * 4, 51, 4, 4, KNIT, 0.3); p.ball(c + s * 10, 40, 3, 3, [MAROON[2], R.cream[3]], 0); p.ball(c + s * 12, 42, 3.4, 3.2, R.cream, 0.3); }
  p.rect(c - 8, 33, 16, 14, MAROON[2]); p.rect(c - 8, 33, 1, 14, MAROON[3]); p.rect(c + 7, 33, 1, 14, MAROON[1]); p.rect(c - 1, 33, 3, 14, R.cream[3]);
  p.rect(c - 8, 41, 16, 3, R.ink[0]); p.rect(c - 4, 40, 6, 5, R.gold[3]); p.rect(c - 3, 41, 4, 3, R.ink[0]); p.ball(c, 47, 9, 2.4, R.cream, 0.3);
  p.ball(c, 33, 9, 3, R.cream, 0.3); p.ball(c - 10, 26, 3.6, 7, R.cream, 0.3); p.ball(c + 10, 26, 3.6, 7, R.cream, 0.3);
  p.rect(c - 8, 20, 17, 12, SKIN[3]); p.rect(c + 7, 20, 2, 12, SKIN[2]); p.rect(c - 8, 28, 4, 3, '#f7968c'); p.rect(c + 5, 28, 4, 3, '#f7968c');
  for (const x of [c - 7, c + 3]) { p.rect(x, 22, 5, 5, '#fffaf0'); p.rect(x + 2, 22, 3, 5, '#3c241d'); p.px(x + 2, 23, '#fffaf0'); p.rect(x - 1, 20, 6, 2, R.cream[4]); }
  p.rect(c - 5, 29, 11, 1, R.cream[4]); p.rect(c - 4, 28, 9, 1, R.cream[4]); p.px(c - 6, 30, R.cream[3]); p.px(c + 6, 30, R.cream[3]); p.rect(c, 27, 1, 1, '#d9713f'); p.rect(c, 30, 1, 1, '#ee7f88');
  p.rect(c - 9, 6, 19, 12, MAROON[2]); p.rect(c - 7, 4, 15, 2, MAROON[3]); p.rect(c - 9, 6, 1, 10, MAROON[3]); p.rect(c + 8, 6, 2, 11, MAROON[1]); p.ball(c, 18, 11, 3.4, R.cream, 0.3);
  p.ctx.setTransform(1, 0, 0, 1, 0, 0);
  p.each(c - 5, 0, 10, 9, (x, y) => { const d = Math.hypot(x + 0.5 - c, y + 0.5 - 4.5); return d < 4.4 && d > 2.6 ? '#b9c9b4' : null; });
  for (const s of [-1, 1]) { poly(p, [[c, 10], [c + s * 9, 6], [c + s * 10, 12]], TEAL[3]); p.line(c + s * 2, 9, c + s * 7, 8, R.steel[4]); p.line(c + s * 2, 11, c + s * 5, 15, s < 0 ? TEAL[3] : R.steel[4], 2); }
  p.rect(c - 1, 8, 3, 4, R.steel[4]);
  p.outline(PAL.outline);
});

// Red holiday box with a yellow bow and stars.
export const giftBox = (w, h, seed) => sprite(w, h, (p) => {
  const r = rng(seed + 3), u = w / 26;
  p.each(1, 1, w - 2, h - 2, (x, y) => tone(R.red, 0.62 - x / w * 0.12 - y / h * 0.12, x, y, 0.5));
  p.rect(1, 1, w - 2, Math.max(1, u), R.red[4]); p.rect(w - 1 - 2 * u, 1, 2 * u, h - 2, R.red[1]);
  for (let i = 0; i < 9; i++) { const x = 2 + r() * (w - 5 * u), y = 2 + r() * (h - 6); p.rect(x, y, Math.max(1, u * 0.7), Math.max(1, u * 0.7), R.gold[4]); }
  p.rect(4 * u, 4 * u, w - 9 * u, 5 * u, R.cream[3]); if (u > 2) bigText(p.ctx, 'MERRY', Math.round(w / 2 - u / 2) - 17, Math.round(6.5 * u) - 4, R.blue[2]); else p.rect(6 * u, 6 * u, w - 13 * u, 1, R.blue[3]);
  p.ball(w / 2 - u, h * 0.66, 7 * u, 6 * u, R.gold.slice(1), 0.4); p.rect(w / 2 - 6 * u, h * 0.68, 10 * u, Math.max(1, u), R.gold[1]); p.rect(w / 2 - 2 * u, h * 0.42, 2 * u, 3 * u, R.red[4]); p.ell(w / 2 - 5 * u, h * 0.45, 3 * u, 2 * u, R.green[2]); p.ell(w / 2 + 3 * u, h * 0.45, 3 * u, 2 * u, R.green[2]);
  p.outline(PAL.outline);
});
