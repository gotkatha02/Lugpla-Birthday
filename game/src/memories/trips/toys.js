// The two plush toys and the drink, drawn once and used in the car scenes and beside the car.
import { R, P, line, ellipse, heart, art } from '../christmas/px.js';
import { fill, blob, limb, figure } from './paint.js';
import { once } from './stage.js';

const FUR = ['#131019', '#1e1a27', '#2d2838', '#403a4d', '#585066'], TAN = ['#8a5a36', '#b57f4a', '#d29d62', '#e8bd84'], LILAC = ['#6c66a3', '#9593c9', '#b9c0e8', '#dde3f7'];
const GREY = ['#27303c', '#364250', '#495766', '#5f6f7e', '#7a8a97'], CREAM = ['#b9aeb0', '#d6cdca', '#ebe5de', '#f9f5ec', '#ffffff'];

/** The Kuromi doll from the dashboard, 60x66. */
export const kuromi = once(() => figure(60, 66, (g) => {
  // jester ears with little balls
  fill(g, [[14, 26], [6, 14], [3, 5], [12, 9], [26, 18]], FUR, (x, y) => 0.7 - (y - 5) * 0.012); fill(g, [[46, 26], [54, 14], [57, 5], [48, 9], [34, 18]], FUR, (x, y) => 0.55 - (y - 5) * 0.012);
  ellipse(g, 4, 5, 3, 3, FUR[3]); ellipse(g, 56, 5, 3, 3, FUR[2]); P(g, 3, 4, FUR[4]);
  // body, arms and the check ring in its lap
  blob(g, [[20, 42], [40, 42], [46, 54], [42, 63], [18, 63], [14, 54]], TAN, (x) => 0.8 - (x - 14) * 0.012); limb(g, [[16, 47, 4.5], [10, 55, 4]], TAN, 0.05); limb(g, [[44, 47, 4.5], [50, 55, 4]], TAN, -0.1);
  limb(g, [[9, 58, 4.5], [20, 62, 4.5], [40, 62, 4.5], [51, 58, 4.5]], ['#9c6f86', '#d9a3ae', '#f2ccc9', '#fbe9e2']); for (let x = 8; x < 52; x += 5) R(g, x, 57 + Math.sin(((x - 8) / 44) * Math.PI) * 3, 2, 7, LILAC[1]);
  // hood, face
  blob(g, [[8, 28], [14, 17], [30, 12], [46, 17], [52, 28], [48, 40], [30, 45], [12, 40]], FUR, (x, y) => 0.8 - (x - 8) * 0.009 - (y - 12) * 0.008);
  blob(g, [[14, 33], [22, 29], [30, 32], [38, 29], [46, 33], [44, 40], [30, 44], [16, 40]], TAN, (x, y) => 0.95 - (y - 29) * 0.02);
  for (const s of [-1, 1]) { const x = 30 + s * 8; R(g, x - 2, 34, 4, 4, FUR[0]); line(g, x - 3 * s, 34, x + 3 * s, 32, FUR[0]); P(g, x - 1, 35, '#ffffff'); }
  R(g, 28, 40, 4, 1, FUR[1]);
  // pink skull and lilac bows
  ellipse(g, 30, 21, 5, 4, '#f08aa6'); R(g, 27, 24, 7, 3, '#f08aa6'); R(g, 27, 21, 2, 2, FUR[0]); R(g, 32, 21, 2, 2, FUR[0]); P(g, 30, 24, FUR[0]); R(g, 28, 18, 3, 1, '#fbc0cf');
  for (const x of [12, 47]) { fill(g, [[x - 5, 16], [x, 19], [x - 5, 23]], LILAC, () => 0.6); fill(g, [[x + 6, 16], [x + 1, 19], [x + 6, 23]], LILAC, () => 0.85); R(g, x, 18, 2, 3, LILAC[0]); }
}));

/** The sleepy grey shark, 150x96. open: eyes open. */
const sharkArt = (open) => figure(150, 96, (g) => {
  const shade = (x, y) => 0.86 - (y - 14) * 0.007 + Math.sin(x * 0.9 + y * 0.5) * Math.sin(y * 0.8 - x * 0.3) * 0.09;
  // tail
  fill(g, [[110, 50], [128, 36], [142, 16], [146, 40], [140, 52], [147, 72], [128, 66], [112, 66]], GREY, (x, y) => shade(x, y) - 0.12);
  // back fin
  fill(g, [[70, 24], [84, 3], [92, 5], [94, 28]], GREY, (x, y) => shade(x, y) - 0.02);
  blob(g, [[6, 50], [14, 30], [36, 18], [66, 16], [96, 26], [122, 48], [116, 64], [96, 78], [60, 86], [28, 82], [10, 70]], GREY, shade);
  // white face and belly
  blob(g, [[7, 52], [14, 40], [30, 38], [44, 44], [54, 56], [78, 64], [104, 66], [92, 78], [60, 86], [28, 82], [10, 70]], CREAM, (x, y) => 0.98 - (y - 38) * 0.009 - (x - 6) * 0.001 + Math.sin(x * 0.9) * Math.sin(y * 0.9) * 0.07);
  // fins to hug
  fill(g, [[62, 66], [84, 66], [78, 88], [66, 94], [58, 86]], GREY, (x, y) => shade(x, y) - 0.05); fill(g, [[60, 85], [66, 93], [78, 88], [76, 85]], ['#d99aa0', '#f2c0bf'], () => 0.7);
  // sleeping eyes, blush, smile
  if (open) for (const x of [20, 40]) { ellipse(g, x, 54, 3, 4, '#1d1424'); R(g, x - 1, 51, 2, 2, '#ffffff'); } else for (const x of [20, 40]) { line(g, x - 4, 54, x - 1, 57, '#2e2036'); line(g, x - 1, 57, x + 1, 57, '#2e2036'); line(g, x + 1, 57, x + 4, 54, '#2e2036'); }
  ellipse(g, 14, 62, 3, 2, '#f6b5b0'); ellipse(g, 47, 63, 3, 2, '#f6b5b0'); line(g, 26, 63, 29, 65, '#2e2036'); line(g, 29, 65, 32, 65, '#2e2036'); line(g, 32, 65, 35, 63, '#2e2036');
  for (const x of [84, 90, 96]) line(g, x, 46, x - 3, 56, GREY[1]);
});
export const shark = once(() => [sharkArt(false), sharkArt(true)]);

/** The pink cup with a chocolate top, 34x52. */
export const cup = once(() => figure(34, 52, (g) => {
  limb(g, [[21, 22, 1.4], [27, 2, 1.4]], ['#c4bcc0', '#ece6e4', '#ffffff']);
  fill(g, [[4, 18], [30, 18], [28, 26], [6, 26]], ['#c4dbec', '#e6f0f4', '#ffffff'], (x) => 0.85 - (x - 4) * 0.014);
  blob(g, [[6, 24], [10, 19], [17, 18], [24, 19], [28, 24], [17, 27]], ['#4d3034', '#6f4738', '#94694c', '#b98a62'], (x, y) => 0.75 - (y - 18) * 0.04 + Math.sin(x * 1.9 + y) * 0.2);
  R(g, 3, 25, 28, 3, '#f8efdf'); R(g, 3, 27, 28, 1, '#c9b0b0');
  fill(g, [[4, 28], [30, 28], [27, 50], [7, 50]], ['#9c1f55', '#cc2f72', '#ec4a8e', '#fb86b4'], (x) => 0.92 - (x - 4) * 0.024); art(g, heart, 14, 36, '#fff0f4');
}));

/** A toy in the size of the room: whole steps only, so the pixels stay even. */
export function small(im, k) {
  const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, c.width, c.height); return c;
}
