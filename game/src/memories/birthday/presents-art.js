// The watch, its box and the card, at room size and close up.
import { RAMP as R, PAL } from '../../art/palette.js';
import { drawCharacter } from '../../art/characters.js';
import { sprite, tone, canvas } from './px.js';
import { text, textWidth } from '../christmas/px.js';

const PINK = ['#b8606e', '#dc8a94', '#f2aab0', '#fbc6c6', '#ffe2de'];
const DIGIT = {
  0: ['.###.', '##.##', '##.##', '##.##', '##.##', '##.##', '.###.'], 1: ['..##.', '.###.', '..##.', '..##.', '..##.', '..##.', '..##.'],
  2: ['.###.', '##.##', '...##', '..##.', '.##..', '##...', '#####'], 5: ['#####', '##...', '####.', '...##', '...##', '##.##', '.###.'], 9: ['.###.', '##.##', '##.##', '.####', '...##', '##.##', '.###.'],
};
export const digits = (p, s, x, y, u, c, d) => [...s].forEach((ch, i) => DIGIT[ch].forEach((row, j) => [...row].forEach((v, k) => { if (v === '#') p.rect(x + (i * 6 + k) * u, y + j * u, u, u, j < 3 ? c : d); })));

/** Text at twice the size of the 3x5 letters. */
export function text2(p, s, cx, y, c, shade, k = 2) {
  const t = canvas(textWidth(s) + 1, 6), g = t.getContext('2d');
  for (const [d, col] of [[1, shade], [0, c]]) if (col) { g.clearRect(0, 0, t.width, 6); text(g, s, 0, 0, col); p.ctx.drawImage(t, Math.round(cx - (textWidth(s) * k) / 2) + d, y + d, t.width * k, 6 * k); }
}

/** Watch faces: time, heartbeat, 25, flower. */
export const FACES = 4;
export const watchFace = (n) => sprite(68, 86, (p) => {
  const bg = [['#a8202e', '#d83a44', '#f0686a', '#ff9a90'], ['#2e2036', '#46324a', '#64495f', '#7d5f74'], ['#4a4377', '#6c66a3', '#9593c9', '#b9c0e8'], ['#2b5c69', '#3f8486', '#66aca2', '#9ed0bd']][n];
  p.each(0, 0, 68, 86, (x, y) => tone(bg, 0.85 - y / 130 + (n === 0 ? Math.sin((x + y) * 0.05) * 0.1 : 0), x, y, 0.8));
  if (n === 0) { digits(p, '10', 6, 8, 5, '#fff0ec', '#ffd0c8'); digits(p, '09', 6, 47, 5, '#ffe0da', '#ffb8b0'); }
  if (n === 1) { heart(p, 34, 34, 17, ['#7d2138', '#d64c48', '#ff7a88', '#ffc2cc']); let py = 68; [0, 0, 0, -3, 0, 8, -14, 10, 0, 0, -4, 0, 0, 0].forEach((v, i) => { p.line(i * 5, py, i * 5 + 5, 68 + v, '#ffdd8a', 2); py = 68 + v; }); }
  if (n === 2) { digits(p, '25', 6, 14, 5, '#fff2c4', '#ffdd8a'); text2(p, 'HAPPY', 34, 58, '#fffaf0'); text2(p, 'BDAY', 34, 71, '#fffaf0'); }
  if (n === 3) { for (let i = 0; i < 6; i++) p.ball(34 + Math.cos(i * 1.047) * 15, 42 + Math.sin(i * 1.047) * 15, 10, 10, PINK, 0.4, 0.05); p.ball(34, 42, 8, 8, R.gold.slice(2), 0.4); }
});
function heart(p, cx, cy, r, ramp) { p.each(cx - r - 2, cy - r - 2, r * 2 + 4, r * 2 + 4, (x, y) => { const a = (x + 0.5 - cx) / r * 1.2, b = -(y + 0.5 - cy) / r * 1.2 + 0.15, q = a * a + b * b - 1; return q ** 3 - a * a * b ** 3 < 0 ? tone(ramp, 0.65 - a * 0.2 + b * 0.25, x, y, 0.4) : null; }); }

export const WATCH = { w: 96, h: 216, screen: { x: 14, y: 65 } };
export const watch = () => sprite(WATCH.w, WATCH.h, (p) => {
  const c = 47.5;
  p.each(10, 1, 76, 214, (x, y) => { // strap, narrowing towards both ends
    const d = Math.abs(y - 108), hw = 34 - Math.max(0, d - 50) * 0.17;
    return Math.abs(x + 0.5 - c) < hw && !(d > 104 && Math.abs(x - c) > hw - 4) ? tone(PINK, 0.86 - (x - 14) / 130 - (d > 60 ? 0 : 0.12), x, y, 0.4) : null;
  });
  for (let i = 0; i < 6; i++) { p.rect(c - 2, 166 + i * 7, 5, 3, PINK[0]); p.rect(c - 2, 168 + i * 7, 5, 1, PINK[3]); }
  p.rect(c - 11, 14, 23, 5, PINK[1]); p.rect(c - 11, 14, 23, 1, PINK[4]);
  const rr = (x, y, w, h, r, col) => p.each(x, y, w, h, (a, b) => { const dx = Math.max(x + r - a - 0.5, a + 0.5 - (x + w - r), 0), dy = Math.max(y + r - b - 0.5, b + 0.5 - (y + h - r), 0); return Math.hypot(dx, dy) <= r ? (typeof col === 'function' ? col(a, b) : col) : null; });
  rr(5, 54, 86, 108, 15, PAL.outline); rr(6, 55, 84, 106, 14, (x, y) => tone(['#a08088', '#c8a4ac', '#e6c8cc', '#fbe6e6'], 0.95 - (x + y - 60) / 260, x, y, 0.4)); rr(10, 59, 76, 98, 11, '#17111c');
  p.rect(91, 92, 3, 20, PAL.outline); p.rect(91, 93, 2, 18, '#e6c8cc');
  p.outline(PAL.outline);
});

export const watchBox = (big) => (big ? sprite(104, 190, (p) => {
  p.each(1, 1, 92, 186, (x, y) => tone(['#b9bccb', '#d3d6e0', '#eceef2', '#fbfbfa'], 0.95 - y / 420 - x / 500, x, y, 0.5)); p.rect(93, 5, 8, 182, '#a3a7ba'); p.rect(93, 5, 1, 182, '#8f93a8'); p.rect(1, 1, 92, 1, '#ffffff');
  p.rect(70, 10, 16, 16, '#ff6a1e'); p.rect(69, 12, 18, 12, '#ff6a1e'); p.rect(71, 9, 14, 18, '#ff6a1e'); p.map(['mmmmm..m', 'm...mm.m', 'm.m..m.m', 'm.m..m.m', 'm.m..m.m', 'm.m..m.m'], { m: '#fffaf0' }, 74, 15);
  p.ctx.drawImage(watch(), 0, 0, WATCH.w, WATCH.h, 20, 40, 54, 122); p.ctx.drawImage(watchFace(0), 28, 77, 38, 48);
  p.outline(PAL.outline);
}) : sprite(20, 36, (p) => {
  p.rect(1, 1, 16, 34, '#eceef2'); p.rect(17, 2, 2, 33, '#a3a7ba'); p.rect(1, 1, 16, 1, '#ffffff'); p.rect(13, 3, 3, 3, '#ff6a1e');
  p.rect(6, 8, 7, 23, PINK[2]); p.rect(6, 8, 1, 23, PINK[4]); p.rect(4, 13, 11, 13, PAL.outline); p.rect(5, 14, 9, 11, '#d83a44'); p.rect(6, 16, 2, 3, '#fff0ec'); p.rect(10, 16, 3, 3, '#fff0ec'); p.rect(6, 21, 3, 3, '#ffd0c8'); p.rect(11, 21, 2, 3, '#ffd0c8');
  p.outline(PAL.outline);
}));

const FOIL = ['#ff9ab0', '#ffce7a', '#e8f08a', '#8fe0b4', '#8ac8f4', '#b8a4f0'];
export const foilAt = (x, y, k) => FOIL[Math.floor((((x + y * 0.7 + k) / 16) % 6 + 6) % 6)];
export const CARD = { w: 132, h: 184 };
// Comic panels, a portrait in the game's own style with sunglasses, and her name.
export const cardArt = () => sprite(CARD.w, CARD.h, (p) => {
  p.each(0, 0, 132, 184, (x, y) => foilAt(x, y, 0)); p.rect(5, 5, 122, 174, PAL.outline); p.rect(6, 6, 120, 172, '#e9d2a8');
  const panel = (x, y, w, h, a, b) => { p.rect(x, y, w, h, PAL.outline); p.each(x + 1, y + 1, w - 2, h - 2, (i, j) => ((i + j) % 4 === 0 && (i - j + 400) % 4 < 2 ? b : a)); };
  panel(8, 26, 38, 40, '#f0b088', '#c97a5a'); panel(8, 68, 30, 44, '#d8a0a8', '#a86878'); panel(88, 26, 36, 34, '#e8c078', '#b98a48'); panel(94, 62, 30, 50, '#c0a0c8', '#8a6a98');
  for (const [x, y] of [[22, 42], [106, 40]]) heart(p, x, y, 9, ['#7d2138', '#d64c48', '#ff7a88', '#ffc2cc']);
  p.map(['...s...', '...s...', '.sssss.', 'sssssss', '.sssss.', '...s...', '...s...'], { s: '#fffaf0' }, 18, 84); p.map(['...s...', '...s...', '.sssss.', 'sssssss', '.sssss.', '...s...', '...s...'], { s: '#fffaf0' }, 107, 80);
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; p.line(66 + Math.cos(a) * 34, 78 + Math.sin(a) * 34, 66 + Math.cos(a) * 52, 78 + Math.sin(a) * 46, i % 2 ? '#ffdd8a' : '#ef7a62', 2); }
  const small = canvas(32, 42); drawCharacter(small.getContext('2d'), 'partner', 'down', 0, 16, 39, 1);
  p.ctx.drawImage(small, 0, 0, 32, 28, 18, 38, 96, 84); // three times the size, down to the chest
  p.rect(43, 74, 18, 11, '#17111c'); p.rect(67, 74, 18, 11, '#17111c'); p.rect(61, 76, 6, 3, '#17111c'); for (const x of [45, 69]) { p.rect(x, 76, 5, 2, '#8a5a78'); p.rect(x, 78, 2, 2, '#8a5a78'); }
  // name band
  p.rect(8, 122, 116, 54, PAL.outline); p.each(9, 123, 114, 52, (x, y) => tone(R.red.slice(0, 5), 0.62 - (y - 123) / 110, x, y, 0.7)); p.rect(9, 123, 114, 1, R.gold[3]); p.rect(9, 174, 114, 1, R.gold[2]);
  text2(p, 'LUGPLA', 66, 130, '#ffdd8a', '#4f1830', 3); text2(p, 'HAPPY 25TH', 66, 156, '#fffaf0', '#4f1830', 2);
  // number seal and age
  p.ell(18, 17, 10, 10, PAL.outline); p.ell(18, 17, 9, 9, R.gold[3]); p.ell(18, 17, 7, 7, R.red[2]); text2(p, '3', 18, 12, '#fff2c4');
  p.rect(82, 9, 42, 15, PAL.outline); p.rect(83, 10, 40, 13, R.gold[4]); text2(p, '25Y', 103, 12, '#7d2138');
});

export const card = () => sprite(25, 34, (p) => { // small, in its clear case
  p.rect(1, 1, 23, 32, '#c4dbec'); p.rect(1, 1, 23, 1, '#fffaf0'); p.each(4, 3, 17, 26, (x, y) => foilAt(x * 3, y * 3, 0)); p.rect(5, 4, 15, 24, '#e9d2a8');
  p.ball(12, 13, 6, 7, R.hairHer.slice(1), 0.3); p.rect(9, 10, 7, 8, R.skinHer[3]); p.rect(8, 12, 9, 3, '#17111c'); p.rect(11, 16, 3, 1, '#c0505a'); p.rect(8, 18, 9, 3, R.cream[3]);
  p.rect(5, 21, 15, 7, R.red[2]); p.rect(7, 23, 11, 2, R.gold[4]); p.rect(9, 26, 7, 1, R.cream[4]); p.rect(6, 5, 3, 3, R.red[3]); p.rect(15, 5, 4, 2, R.gold[3]);
  for (const [x, y] of [[2, 2], [22, 2], [2, 31], [22, 31]]) p.px(x, y, R.steel[1]); p.outline(PAL.outline);
});
