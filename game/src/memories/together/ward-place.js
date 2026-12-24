// A quiet, sunny hospital room with a bed and a chair pulled close to it.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, rng, blit, shadow } from '../birthday/px.js';

const W = 480, H = 270, WALL = 98;
const MINT = ['#a9c4bc', '#c4dad0', '#dcebe0', '#eef6ec', '#f8fbf4'];
const ORANGE = ['#8f3a1c', '#c8541e', '#ee7a2c', '#fba050', '#ffcb8c'];
const TILE = ['#a8a49c', '#c2beb2', '#d6d1c4', '#e6e1d4', '#f2eee4'];

const bed = () => sprite(156, 84, (p) => {
  // head board, frame and wheels
  for (const x of [14, 134]) { p.rect(x, 62, 4, 12, R.steel[1]); p.ball(x + 2, 77, 4, 4, R.steel); }
  p.rect(8, 58, 138, 6, R.steel[2]); p.rect(8, 58, 138, 1, R.steel[4]);
  p.each(2, 12, 9, 52, (x, y) => tone(ORANGE, 0.8 - (x - 2) / 12, x, y, 0.3)); p.each(145, 30, 9, 34, (x, y) => tone(ORANGE, 0.7 - (x - 145) / 12, x, y, 0.3));
  // mattress, pillow, white blanket
  p.each(11, 36, 134, 24, (x, y) => tone(R.steel.slice(2), 0.95 - (y - 36) / 40, x, y, 0.4));
  p.ball(30, 33, 18, 10, ['#b2b9c2', '#cfd6da', '#e8ecec', '#fafbf8']);
  p.each(48, 27, 97, 34, (x, y) => (y < 30 + Math.sin(x * 0.12) * 1.6 ? null : tone(['#b2b9c2', '#d0d6da', '#e9edec', '#fafbf8', '#ffffff'], 0.86 - (y - 27) / 70 + Math.sin(x * 0.14 + y * 0.18) * 0.1, x, y, 0.6))); p.each(46, 28, 12, 33, (x, y) => tone(['#c4dbec', '#dcebf4', '#f2f8fa'], 0.9 - (x - 46) / 20, x, y, 0.4));
  // side rail, orange like the one they held on to
  p.rect(56, 44, 66, 4, ORANGE[2]); p.rect(56, 44, 66, 1, ORANGE[4]); p.rect(56, 47, 66, 1, ORANGE[1]); for (let i = 0; i < 5; i++) { p.rect(60 + i * 14, 48, 2, 13, R.steel[2]); p.rect(60 + i * 14, 48, 1, 13, R.steel[4]); }
  p.outline(PAL.outline);
});
const chair = () => sprite(36, 48, (p) => {
  for (const x of [5, 28]) p.rect(x, 32, 3, 15, R.wood[2]); p.each(4, 3, 28, 22, (x, y) => tone(R.teal.slice(1), 0.8 - (x - 4) / 60 - (y - 3) / 60, x, y, 0.4)); p.rect(4, 3, 28, 1, R.teal[5]);
  p.each(2, 24, 32, 9, (x, y) => tone(R.teal.slice(1), 0.92 - (y - 24) / 12, x, y, 0.3)); p.rect(2, 32, 32, 2, R.wood[3]); p.map(['.h.h.', 'hhhhh', 'hhhhh', '.hhh.', '..h..'], { h: R.rose[4] }, 15, 10); p.outline(PAL.outline);
});
const cabinet = () => sprite(40, 68, (p) => {
  p.each(2, 30, 36, 36, (x, y) => tone(R.wood.slice(3), 0.84 - (x - 2) / 80 - (y - 30) / 90, x, y, 0.4)); p.rect(0, 28, 40, 4, R.cream[4]); p.rect(0, 31, 40, 1, R.cream[1]);
  for (const y of [36, 51]) { p.rect(5, y, 30, 12, R.wood[2]); p.rect(6, y + 1, 28, 10, R.wood[5]); p.rect(17, y + 5, 6, 2, R.steel[3]); }
  // small vase, and a glass of water
  p.each(7, 17, 10, 11, (x, y) => tone(R.peri.slice(1), 0.85 - (x - 7) / 14, x, y, 0.3)); for (const [x, y, c] of [[8, 9, R.rose], [15, 7, R.gold], [12, 3, R.rose]]) { p.line(12, 18, x, y, R.green[2]); for (let i = 0; i < 5; i++) p.ball(x + Math.cos(i * 1.26) * 2.6, y + Math.sin(i * 1.26) * 2.6, 2, 2, c.slice(2)); p.px(x, y, R.gold[2]); }
  p.each(26, 17, 8, 11, (x, y) => tone(['#8cbcd4', '#b8dcea', '#e2f3f8'], y < 20 ? 0.95 : 0.7 - (x - 26) / 14, x, y, 0.3)); p.outline(PAL.outline);
});
const stand = () => sprite(34, 88, (p) => {
  p.rect(16, 28, 3, 52, R.steel[3]); p.rect(16, 28, 1, 52, R.steel[5]); p.line(17, 78, 5, 85, R.steel[2], 2); p.line(17, 78, 29, 85, R.steel[1], 2);
  p.rect(2, 3, 30, 26, R.steel[4]); p.rect(2, 3, 30, 1, R.steel[5]); p.rect(2, 27, 30, 2, R.steel[2]); p.rect(5, 6, 24, 18, '#152a38'); p.outline(PAL.outline);
});

let A = null;
function paint() {
  if (A) return A;
  const at = (img, x, baseY, shade) => ({ baseY, draw(ctx) { shadow(ctx, x + img.width / 2, baseY - 1, shade, 3, PAL.shadow); blit(ctx, img, x, baseY - img.height); } });
  A = {
    shell: sprite(W, H, (p) => {
      p.each(0, 0, W, WALL, (x, y) => tone(MINT, y > 62 ? 0.42 : 0.92 - Math.abs(x - 250) / 900 - y / 500, x, y, 0.6)); p.rect(0, 0, W, 5, PAL.outline); p.rect(0, 60, W, 3, R.wood[5]); p.rect(0, 60, W, 1, R.wood[6]); p.rect(0, 62, W, 1, R.wood[3]);
      p.rect(0, WALL - 6, W, 5, R.cream[4]); p.rect(0, WALL - 1, W, 1, PAL.outline);
      // door
      p.rect(28, 22, 50, 77, PAL.outline); p.rect(30, 24, 46, 75, R.cream[4]); p.each(34, 28, 38, 71, (x, y) => tone(R.wood.slice(4), 0.84 - (x - 34) / 80, x, y, 0.4)); p.rect(42, 36, 14, 26, PAL.outline); p.each(43, 37, 12, 24, (x, y) => tone(['#8cc4e4', '#b4dcf0', '#e2f3f8'], 0.4 + (y - 37) / 40, x, y)); p.rect(62, 62, 5, 12, R.steel[2]); p.rect(62, 62, 2, 12, R.steel[4]);
      // wide window: afternoon sky and trees
      p.rect(188, 10, 132, 48, PAL.outline); p.rect(189, 11, 130, 46, R.cream[4]); p.each(193, 15, 122, 38, (x, y) => {
        const hill = 42 + Math.sin(x * 0.07) * 3, tr = 38 + Math.abs(Math.sin(x * 0.19)) * -6 + Math.sin(x * 0.5) * 1.4; if (y > hill) return tone(R.green.slice(3), 0.7 - (y - hill) / 20, x, y); if (y > tr) return tone(R.green.slice(2), 0.4 + Math.sin(x * 0.9 + y) * 0.2, x, y);
        const c = Math.hypot((x - 226) / 18, (y - 26) / 5) < 1 || Math.hypot((x - 238) / 12, (y - 23) / 5) < 1 || Math.hypot((x - 288) / 14, (y - 21) / 4) < 1; return c ? '#fffaf0' : tone(['#8cc4e4', '#a9d6ee', '#cfeaf4', '#fdf0d0'], (y - 15) / 32, x, y, 0.9);
      }); p.rect(252, 15, 3, 38, R.cream[4]); p.rect(184, 57, 140, 4, R.cream[4]); p.rect(184, 60, 140, 1, R.cream[0]);
      // curtains, tied back
      for (const [x0, d] of [[176, 1], [332, -1]]) p.each(x0 - (d < 0 ? 18 : 0), 8, 18, 56, (x, y) => { const e = d > 0 ? x - x0 : x0 - 1 - x, w = 17 - Math.sin(Math.min(1, (y - 8) / 50) * Math.PI) * 6; return e > w ? null : tone(['#c98a5c', '#e8b07c', '#f8d2a4', '#fdeacb'], 0.55 + Math.sin(e * 0.9) * 0.35, x, y, 0.4); }); p.rect(170, 6, 168, 3, R.wood[3]);
      // floor tiles with a patch of sun
      p.each(4, WALL, W - 8, H - WALL - 4, (x, y) => ((y - WALL) % 24 === 0 || (x + (((y - WALL) / 24) | 0) * 20) % 40 === 0 ? TILE[1] : tone(TILE.slice(1), 0.7 + ((((x + (((y - WALL) / 24) | 0) * 20) / 40) | 0) % 3) * 0.06 - (y - WALL) / 700, x, y, 0.5)));
      p.ctx.fillStyle = PAL.shadow; p.ctx.fillRect(4, WALL, W - 8, 3);
      for (const [a, b] of [[196, 250], [258, 312]]) p.each(120, 150, 240, 110, (x, y) => { const s = x + (y - 150) * 0.5; return s > a - 40 && s < b - 40 && (x + y) & 1 ? '#fff3cc' : null; });
      p.rect(34, 101, 40, 9, PAL.outline); p.rect(35, 102, 38, 7, R.teal[3]); p.rect(0, 0, 4, H, PAL.outline); p.rect(W - 4, 0, 4, H, PAL.outline); p.rect(0, H - 4, W, 4, PAL.outline);
    }),
    stand: stand(),
  };
  // the little heart on the screen keeps time
  const monitor = { baseY: 122, draw(ctx, t) {
    shadow(ctx, 383, 120, 13, 2, PAL.shadow); blit(ctx, A.stand, 366, 34); const on = (t * 1.1) % 1 < 0.35;
    ctx.fillStyle = on ? '#ff8a9a' : '#c4566c'; const x = 378, y = 43 - (on ? 1 : 0); ctx.fillRect(x, y, 4, 3); ctx.fillRect(x + 5, y, 4, 3); ctx.fillRect(x, y + 2, 9, 3); ctx.fillRect(x + 2, y + 5, 5, 1); ctx.fillRect(x + 3, y + 6, 3, 1);
    ctx.fillStyle = '#8fd9c4'; for (let i = 0; i < 24; i++) { const k = (i + Math.floor(t * 12)) % 24; ctx.fillRect(371 + i, 54 - (k === 11 ? 3 : k === 12 ? -2 : 0), 1, 1); }
  } };
  A.props = [at(bed(), 204, 172, 72), at(chair(), 252, 214, 14), at(cabinet(), 160, 124, 17), monitor];
  return A;
}

export const place = {
  name: 'ห้องที่จับมือกัน',
  FLOOR: { x: 8, y: 104, w: 464, h: 156 },
  SPAWN: { x: 150, y: 196, dir: 'right', partner: { x: 176, y: 196, dir: 'left' } },
  EXIT: { x: 30, y: 24, w: 46, h: 75 },
  COLLIDERS: [{ id: 'bed', x: 206, y: 134, w: 152, h: 38 }, { id: 'chair', x: 255, y: 202, w: 30, h: 12 }, { id: 'cabinet', x: 161, y: 104, w: 38, h: 20 }, { id: 'monitor', x: 370, y: 104, w: 28, h: 18 }],
  preload: paint,
  get PROPS() { return paint().props; },
  draw(ctx) { ctx.drawImage(paint().shell, 0, 0); },
  drawForeground(ctx, t = 0) {
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = '#ffe9b0';
    for (let i = 0; i < 12; i++) { const u = (t * 0.04 + i / 12) % 1; ctx.globalAlpha = 0.5 * Math.sin(u * Math.PI); ctx.fillRect(Math.round(170 + (i * 53) % 170 - u * 30), Math.round(70 + (i * 29) % 60 + u * 70), 1, 1); }
    ctx.globalAlpha = 0.05; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  },
};
