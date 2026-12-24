// Pixel pictures for the memory panel, drawn from the real photos. No photo is kept in the game.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, tilt, canvas } from '../birthday/px.js';
import { text, textWidth } from '../christmas/px.js';
import { poly, shirt, bloom, statice, fern, PURPLE, BLUSH, BLACK } from './art.js';
import { BOX } from '../valentine/room.js';
import { bigSanta } from '../santa-keyring/santa.js';

const PAPER = ['#a9a3ae', '#c9c4c8', '#e4dfdc', '#f4f0ea', '#fffdf8'];
const gold = (x, y) => tone(R.gold.slice(1, 5), 0.6 + Math.sin(x * 0.12 + y * 0.09) * 0.35, x, y, 0.4);
const print = (p, s, cx, y, c, k = 1) => { const w = textWidth(s), t = canvas(w + 1, 6); text(t.getContext('2d'), s, 0, 0, c); p.ctx.drawImage(t, Math.round(cx - (w * k) / 2), y, t.width * k, 6 * k); };

const DRAW = {
  flowers: () => sprite(200, 150, (p) => {
    p.each(0, 0, 200, 150, (x, y) => tone(['#4a2c30', '#6e4038', '#8e5846'], 0.75 - y / 260 + Math.sin(x * 0.05) * 0.1, x, y, 0.7));
    poly(p, [[14, 40], [60, 12], [128, 6], [186, 24], [196, 150], [30, 150]], (x, y) => tone(PAPER, 0.78 - Math.abs(Math.sin(x * 0.07 - y * 0.03)) * 0.3, x, y, 0.5));
    for (const [x, y] of [[4, 52], [10, 78], [30, 24], [22, 110]]) fern(p, 90, 92, x, y, 15);
    p.draw(statice(34, 28, PURPLE, 4), 52, 0); p.draw(statice(24, 24, PAPER, 8), 108, 24); p.draw(statice(20, 14, PAPER, 5), 96, 112);
    p.draw(bloom(32, R.red.slice(0, 5), 'rose'), 44, 62); p.draw(bloom(27, BLUSH, 'frill'), 98, 68);
    poly(p, [[164, 14], [200, 0], [200, 150], [170, 150], [156, 84]], (x, y) => tone(PAPER, 0.9 - Math.abs(Math.sin(x * 0.1 + y * 0.03)) * 0.3, x, y, 0.4));
    for (const y of [44, 84]) { p.ell(172, y, 14, 9, gold); p.ell(173, y, 8, 4, PAPER[1]); poly(p, [[176, y + 4], [184, y + 2], [194, y + 44], [185, y + 40]], gold); }
  }),
  perfume: () => sprite(150, 190, (p) => {
    p.each(0, 0, 150, 190, (x, y) => (x === 104 || y === 34 || y === 112 ? '#e0a87c' : tone(['#7a4030', '#96523a', '#b0684a', '#c47e5a'], 0.6 - y / 500 + Math.sin(y * 0.5 + x * 0.03) * 0.08, x, y, 0.6)));
    p.rect(20, 48, 122, 142, 'rgba(46,24,48,.4)'); p.rect(15, 41, 122, 149, PAL.outline);
    p.each(16, 42, 120, 148, (x, y) => tone(BOX.slice(1), 0.95 - (y - 42) / 210 - (x - 16) / 700, x, y, 0.6)); p.rect(16, 42, 120, 1, '#8d8794');
    p.ell(84, 101, 9, 9, '#a7a3ae'); p.ell(84, 101, 7, 7, '#5f5966'); p.rect(79, 102, 10, 1, '#d9d6dc'); p.rect(81, 99, 6, 1, '#d9d6dc'); p.rect(82, 97, 3, 1, '#d9d6dc');
    print(p, 'KARMAKAMET', 82, 117, '#f0eef2', 2); print(p, 'AROMATIC', 82, 132, '#c4c0c9'); print(p, 'ASIAN PERFUME SACHET', 78, 148, '#dcd9df'); print(p, '1971', 82, 174, '#c4c0c9');
    p.draw(tilt(sprite(92, 66, (q) => {
      q.rect(0, 0, 92, 66, '#8f98a4'); q.each(1, 1, 90, 64, (x, y) => tone(['#c3cdd4', '#dae2e5', '#eef2f1', '#fffffb'], 0.85 - y / 200, x, y, 0.4));
      q.line(1, 1, 46, 38, '#a3aeb8'); q.line(46, 38, 90, 1, '#a3aeb8'); q.line(1, 2, 46, 39, '#fffffb'); q.line(1, 64, 36, 31, '#cdd6da'); q.line(90, 64, 56, 31, '#cdd6da');
    }), -32), -34, -26);
  }),
  shirt: () => sprite(190, 150, (p) => {
    p.each(0, 0, 190, 150, (x, y) => tone(['#5a3a30', '#7a5040', '#94664e'], 0.7 - y / 300 + (y % 24 < 1 ? -0.3 : 0), x, y, 0.6));
    p.rect(26, 8, 142, 138, 'rgba(46,24,48,.35)'); p.rect(22, 4, 142, 138, 'rgba(230,226,232,.35)');
    p.draw(shirt(128, 'red'), 28, 6);
    for (const [x, y, n, w] of [[40, 20, 46, 3], [132, 14, 34, 5], [146, 56, 40, 3], [60, 84, 30, 4], [118, 92, 26, 3]]) for (let i = 0; i < n; i++) p.rect(x - i * 0.4, y + i, w, 1, 'rgba(255,255,255,.5)'); // clear bag
    p.rect(22, 4, 142, 1, '#f4f0ea'); p.rect(22, 4, 1, 138, '#d9d4dc'); p.rect(163, 4, 1, 138, '#a9a3ae');
    for (const [x, y] of [[78, 126], [112, 108]]) p.draw(tilt(sprite(74, 20, (q) => { // rolled paper with a gold band
      q.each(1, 1, 72, 18, (a, b) => tone(PAPER, 0.95 - Math.abs(b - 7) / 15, a, b, 0.4)); q.each(8, 1, 9, 18, gold); q.ell(4, 10, 3, 8, PAPER[1]); q.outline(PAL.outline);
    }), 14), x, y - 8);
  }),
  thai: () => sprite(190, 170, (p) => {
    p.each(0, 0, 190, 170, (x, y) => tone(['#d9a48e', '#ecc0a8', '#f8d8c2'], 0.6 + Math.sin((x + y) * 0.06) * 0.2, x, y, 0.7));
    for (const [x, y, d] of [[62, -8, 14], [-2, 26, -8]]) { const s = tilt(shirt(120, 'thai'), d), g = canvas(s.width, s.height), c = g.getContext('2d'); c.drawImage(s, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = 'rgba(90,40,50,.35)'; c.fillRect(0, 0, g.width, g.height); p.draw(g, x + 4, y + 5); p.draw(s, x, y); }
    p.line(66, 54, 96, 72, '#cfcbd6');
    p.draw(tilt(sprite(40, 66, (q) => { // swing tag
      const pill = (i, c) => q.each(0, 0, 40, 66, (x, y) => (Math.hypot(x + 0.5 - 20, Math.max(18 - y, y - 48, 0)) < 18 - i ? c : null));
      pill(0, PAL.outline); pill(1, BLACK[3]); pill(3, R.gold[4]); pill(4, BLACK[2]); q.ell(20, 6, 1.5, 1.5, '#f8d8c2');
      q.map(['g...g', '.g.g.', '..g..', '.g.g.', 'g...g'], { g: R.gold[4] }, 11, 14); q.rect(19, 13, 1, 8, R.gold[3]); q.map(['ggggg', 'g.g.g', 'ggggg', '.ggg.', '..g..'], { g: R.gold[4] }, 23, 14);
      print(q, 'COOL', 20, 27, '#fff2c4', 1); for (let i = 0; i < 6; i++) q.ell(11 + (i % 3) * 9, 39 + (i > 2 ? 8 : 0), 2.5, 2.5, R.gold[3]);
    }), -16), 84, 62);
  }),
  santa: () => sprite(180, 236, (p) => {
    p.each(0, 0, 180, 236, (x, y) => tone(R.red.slice(0, 4), 0.7 - Math.hypot(x - 90, y - 110) / 420, x, y, 0.7));
    p.rect(8, 16, 164, 204, PAL.outline); p.each(9, 17, 162, 202, (x, y) => tone(['#d8a878', '#ecc898', '#f8dfb4'], 0.85 - y / 420, x, y, 0.5));
    p.rect(9, 17, 162, 16, R.red[3]); print(p, 'POP MART', 134, 20, '#fffaf0', 2);
    for (const [x, y, r] of [[22, 60, 9], [158, 66, 9], [20, 150, 10], [160, 146, 10], [24, 200, 7], [156, 198, 7]]) { p.ball(x, y, r, r, R.gold.slice(1), 0.4); p.rect(x - 2, y - r - 2, 5, 3, R.gold[2]); p.rect(x - r + 1, y, r * 2 - 2, 2, R.red[3]); }
    for (let i = 0; i < 26; i++) { const x = 12 + (i * 47) % 156, y = 38 + (i * 71) % 176; p.rect(x, y + 1, 3, 1, '#fffaf0'); p.rect(x + 1, y, 1, 3, '#fffaf0'); }
    p.ell(92, 226, 62, 6, 'rgba(46,24,48,.4)'); p.draw(bigSanta(), 5, 0);
  }),
};

const made = {};
/** The panel's image list for one picture, drawn the first time it is opened. */
export function picture(name) {
  if (!made[name]) {
    const im = DRAW[name](), k = 4, c = canvas(im.width * k, im.height * k), g = c.getContext('2d');
    g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, c.width, c.height);
    made[name] = [{ src: c.toDataURL(), caption: '' }];
  }
  return made[name];
}
