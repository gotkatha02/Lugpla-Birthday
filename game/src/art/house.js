// The house interior. drawHouse paints the room and everything that is always behind
// people; PROPS are pieces to depth sort with people; drawForeground is light and dust.
import { RAMP as R, PAL } from './palette.js';
import { rect, box, ellipse, sprite, outline, rng, cached, bayer, hex } from './draw.js';
import { VIEW, WALL_BOTTOM, CALENDAR, DOOR } from './layout.js';
export * from './layout.js';

const { w: W, h: H } = VIEW;
// 'day' is the everyday room without its decor, so memory objects have space.
// 'evening' is the birthday sunset, which has nothing birthday-only painted into it.
const THEMES = ['home', 'day', 'birthday', 'christmas', 'valentine', 'cinema'];
const norm = (theme) => (theme === 'evening' ? 'birthday' : THEMES.includes(theme) ? theme : 'home');
const isDay = (th) => th === 'home' || th === 'day';
// Fabric colour of each theme, for the pieces that change with it.
const fabric = (th, xmas, normal) => (th === 'christmas' ? xmas : th === 'valentine' ? R.rose : normal);
const LINE = PAL.outline;

/* ------------------------------------------------------------------ room shell */

function paintWall(g, th) {
  // Wallpaper: soft stripes with a small sprig every other stripe.
  rect(g, R.wall[3], 8, 6, W - 16, 62);
  for (let x = 8; x < W - 8; x += 16) {
    rect(g, R.wall[4], x, 6, 8, 62);
    rect(g, R.wall[2], x + 8, 6, 1, 62);
  }
  for (let x = 12, k = 0; x < W - 12; x += 16, k++) {
    for (let y = 16 + (k % 2) * 8; y < 64; y += 16) {
      rect(g, R.rose[4], x - 1, y, 2, 1); rect(g, R.rose[4], x, y - 1, 1, 1);
      rect(g, R.green[5], x - 1, y + 1, 1, 2);
    }
  }
  // Shade under the ceiling.
  g.globalAlpha = 0.22; rect(g, R.ink[2], 8, 9, W - 16, 2);
  g.globalAlpha = 0.1; rect(g, R.ink[2], 8, 11, W - 16, 3); g.globalAlpha = 1;
  // Wainscot.
  rect(g, R.cream[3], 8, 66, W - 16, 26);
  rect(g, R.cream[4], 8, 64, W - 16, 2);
  rect(g, R.cream[1], 8, 66, W - 16, 1);
  rect(g, R.wall[1], 8, 63, W - 16, 1);
  for (let x = 12; x < W - 24; x += 24) {
    rect(g, R.cream[1], x, 70, 19, 1); rect(g, R.cream[1], x, 70, 1, 16);
    rect(g, R.cream[4], x + 1, 86, 19, 1); rect(g, R.cream[4], x + 19, 71, 1, 16);
    rect(g, R.cream[2], x + 2, 72, 16, 13);
  }
  rect(g, R.cream[1], 8, 90, W - 16, 1);
  rect(g, R.cream[4], 8, 91, W - 16, 1);
  rect(g, R.cream[2], 8, 92, W - 16, 3);
  rect(g, R.wood[1], 8, 95, W - 16, 1);
  // Crown moulding.
  rect(g, R.cream[4], 8, 5, W - 16, 2); rect(g, R.cream[2], 8, 7, W - 16, 1); rect(g, R.wall[0], 8, 8, W - 16, 1);
}

function paintFloor(g) {
  const r = rng(7);
  rect(g, R.floor[2], 8, WALL_BOTTOM, W - 16, H - WALL_BOTTOM);
  for (let y = WALL_BOTTOM, row = 0; y < H; y += 9, row++) {
    let x = 8 - Math.floor(r() * 50);
    while (x < W - 8) {
      const len = 44 + Math.floor(r() * 44), tone = 3 + Math.floor(r() * 2.4) - (r() < 0.16 ? 1 : 0);
      const x0 = Math.max(8, x), x1 = Math.min(W - 8, x + len);
      if (x1 > x0) {
        rect(g, R.floor[tone], x0, y, x1 - x0, 9);
        rect(g, R.floor[Math.min(5, tone + 1)], x0, y, x1 - x0, 1);
        rect(g, R.floor[1], x0, y + 8, x1 - x0, 1);
        // Grain.
        for (let k = 0; k < 4; k++) {
          const gx = x0 + Math.floor(r() * (x1 - x0)), gl = 4 + Math.floor(r() * 14);
          rect(g, R.floor[tone - 1], gx, y + 2 + Math.floor(r() * 5), Math.min(gl, x1 - gx), 1);
        }
        if (x1 < W - 8) { rect(g, R.floor[1], x1 - 1, y, 1, 9); rect(g, R.floor[1], x1 - 3, y + 4, 1, 1); }
      }
      x += len;
    }
  }
  // Contact shade along the wall.
  g.globalAlpha = 0.3; rect(g, R.wood[0], 8, 96, W - 16, 2);
  g.globalAlpha = 0.16; rect(g, R.wood[0], 8, 98, W - 16, 3); g.globalAlpha = 1;
}

function paintFrame(g) {
  // Cut-away walls around the room.
  rect(g, R.ink[1], 0, 0, W, 5); rect(g, R.ink[1], 0, 0, 8, H); rect(g, R.ink[1], W - 8, 0, 8, H);
  rect(g, R.ink[2], 0, 3, W, 1); rect(g, R.ink[2], 6, 4, 1, H); rect(g, R.ink[2], W - 7, 4, 1, H);
  rect(g, R.ink[1], 0, H - 8, W, 8); rect(g, R.ink[2], 7, H - 8, W - 14, 1); rect(g, R.ink[3], 7, H - 9, W - 14, 1);
}

/* ------------------------------------------------------------------ window */

const WIN = { x: 230, y: 14, w: 58, h: 48 };

function paintSky(g, th) {
  // Local canvas, WIN sized.
  const bands = {
    valentine: ['#231a40', '#3a2352', '#5e3063', '#8d446c', '#bd6a78'],
    home: ['#7fb4d9', '#93c3e0', '#a9d1e6', '#c1dfea', '#d9ebec'],
    birthday: ['#6c66a3', '#a873a0', '#e08a92', '#f7ab86', '#ffd18f'],
    christmas: ['#161a38', '#1d2448', '#27325c', '#334270', '#445686'],
    cinema: ['#17163a', '#22204c', '#322c62', '#4a3f7c', '#6a5a96'],
  }[isDay(th) ? 'home' : th];
  const n = bands.length, bh = 40 / n;
  for (let y = 0; y < WIN.h; y++) for (let x = 0; x < WIN.w; x++) {
    const v = y / bh, i = Math.min(n - 1, Math.floor(v + (bayer(x, y) - 0.5) * 0.7));
    rect(g, bands[Math.max(0, i)], x, y, 1, 1);
  }
  if (th === 'birthday') { ellipse(g, '#ffdd8a', 39, 31, 9, 9); ellipse(g, '#fff2c4', 39, 31, 6, 6); }
  if (th === 'christmas' || th === 'valentine' || th === 'cinema') {
    ellipse(g, '#fff2c4', 43, 11, 6, 6); ellipse(g, '#fdf5e2', 42, 10, 4, 4); rect(g, '#f3dca0', 44, 12, 2, 2);
    for (const [x, y] of [[6, 5], [14, 12], [22, 4], [31, 9], [54, 20], [10, 21], [24, 18], [52, 4]]) rect(g, '#dde3f7', x, y, 1, 1);
  }
  const key = isDay(th) ? 'home' : th;
  const far = { cinema: '#3d3870', valentine: '#5c3560', home: '#8fbfa0', birthday: '#8a5a86', christmas: '#56689a' }[key];
  const near = { cinema: '#262450', valentine: '#3f2a50', home: R.green[3], birthday: '#5e3f6b', christmas: '#dde3f7' }[key];
  const nearHi = { cinema: '#4a4680', valentine: '#6d4168', home: R.green[4], birthday: '#7a4f78', christmas: '#fffaf0' }[key];
  for (let x = 0; x < WIN.w; x++) {
    const a = 34 - Math.round(4 * Math.sin(x / 9 + 1)), b = 41 - Math.round(3 * Math.sin(x / 6 + 4));
    rect(g, far, x, a, 1, 20); rect(g, near, x, b, 1, 20); rect(g, nearHi, x, b, 1, 1);
  }
  // A neighbour's house and trees.
  const roof = th === 'christmas' ? '#fffaf0' : !isDay(th) ? '#4a2f58' : R.red[3];
  const wall = th === 'christmas' ? '#3a2b4a' : !isDay(th) ? '#6b4570' : R.cream[3];
  rect(g, wall, 6, 33, 15, 9);
  for (let i = 0; i < 6; i++) rect(g, i > 1 && th === 'christmas' ? '#7d2138' : roof, 12 - i * 1.6, 27 + i, 3 + i * 3.2, 1);
  const lit = isDay(th) ? R.teal[2] : '#ffdd8a';
  rect(g, lit, 9, 35, 3, 3); rect(g, lit, 15, 35, 3, 3);
  for (const [x, y, s] of [[26, 26, 1], [51, 25, 1]]) {
    const c = { cinema: ['#1c1a3c', '#2c2a58'], valentine: ['#2a1c3a', '#382648'], home: [R.green[1], R.green[2]], birthday: ['#3c2a4e', '#4a3560'], christmas: ['#1c3336', '#28504a'] }[key];
    for (let i = 0; i < 16; i++) {
      const hw = 1 + (i % 6) * 0.6 + i * 0.18;
      rect(g, c[0], x - hw, y + i, hw * 2 + 1, 1); rect(g, c[1], x - hw, y + i, hw, 1);
      if (th === 'christmas' && i % 6 < 2) rect(g, '#fffaf0', x - hw, y + i, hw * 2, 1);
    }
  }
}

const SNOW = (() => { const r = rng(3); return Array.from({ length: 34 }, () => [r() * WIN.w, r() * WIN.h, 5 + r() * 8, r() * 6, r() < 0.3 ? 2 : 1]); })();
const wrap = (v, m) => ((v % m) + m) % m;

function drawView(g, t, th) {
  const { x, y, w, h } = WIN;
  g.drawImage(cached('sky' + th, w, h, (c) => paintSky(c, th)), x, y);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (th === 'christmas') {
    for (const [sx, sy, v, p, s] of SNOW)
      rect(g, s > 1 ? '#fffaf0' : '#b9c0e8', x + wrap(sx + Math.sin(t * 0.8 + p) * 3, w), y + wrap(sy + t * v, h), s, s);
  } else {
    const cs = isDay(th) ? ['#fffaf0', '#e4eff2'] : th === 'valentine' ? ['#8a4f78', '#6f3f6c'] : th === 'cinema' ? ['#5a4f8c', '#463d74'] : ['#fbc0a0', '#e59a98'];
    [[4, 8, 1.1], [38, 15, 0.7], [66, 5, 0.9]].forEach(([cx, cy, v]) => {
      const px = Math.round(wrap(cx + t * v, w + 30) - 20) + x, py = y + cy;
      rect(g, cs[1], px, py + 3, 17, 2); rect(g, cs[0], px + 1, py + 2, 14, 2); rect(g, cs[0], px + 3, py, 6, 3); rect(g, cs[0], px + 9, py + 1, 4, 2);
    });
  }
  g.restore();
}

function paintWindowFrame(g, th) {
  const { x, y, w, h } = WIN, C = R.cream;
  // Glass shine.
  g.globalAlpha = 0.22;
  for (let i = 0; i < 18; i++) { rect(g, '#fffaf0', x + 20 - i, y + 3 + i, 4, 1); rect(g, '#fffaf0', x + 48 - i, y + 5 + i, 2, 1); }
  g.globalAlpha = 1;
  const bar = (a, b, c, d) => { rect(g, C[3], a, b, c, d); };
  rect(g, LINE, x - 4, y - 3, w + 8, 1); rect(g, LINE, x - 4, y - 3, 1, h + 4); rect(g, LINE, x + w + 3, y - 3, 1, h + 4);
  bar(x - 3, y - 2, w + 6, 2); bar(x - 3, y - 2, 3, h + 2); bar(x + w, y - 2, 3, h + 2);
  rect(g, C[4], x - 3, y - 2, w + 6, 1); rect(g, C[1], x - 1, y, 1, h); rect(g, C[1], x, y, w, 1);
  bar(x + w / 2 - 1, y, 3, h); rect(g, C[1], x + w / 2 + 1, y, 1, h);
  bar(x, y + 17, w, 2); rect(g, C[1], x, y + 19, w, 1);
  // Sill.
  box(g, x - 7, y + h, w + 14, 6, C[3], C[4], C[1]);
  if (th === 'christmas') { // snow resting on the outside ledge
    rect(g, '#fffaf0', x + 1, y + h - 3, 27, 3); rect(g, '#dde3f7', x + 3, y + h - 4, 9, 1);
    rect(g, '#fffaf0', x + 31, y + h - 2, 26, 2); rect(g, '#dde3f7', x + 44, y + h - 3, 10, 1);
  }
}

function paintCurtains(g, th) {
  const C = th === 'cinema' ? R.red : fabric(th, R.green, R.teal);
  // Rod.
  rect(g, LINE, 212, 10, 92, 4); rect(g, R.gold[2], 213, 11, 90, 2); rect(g, R.gold[4], 213, 11, 90, 1);
  for (const x of [210, 302]) { rect(g, LINE, x, 9, 5, 6); rect(g, R.gold[3], x + 1, 10, 3, 4); rect(g, R.gold[5], x + 1, 10, 1, 1); }
  for (const side of [0, 1]) {
    for (let y = 13; y < 80; y++) {
      // Gathered at the tie-back (y 52), opening out again below.
      const k = y < 52 ? 1 - Math.pow((y - 13) / 39, 2) * 0.42 : 0.58 + Math.min(1, (y - 52) / 16) * 0.2;
      const w = Math.round(23 * k), x = side ? 304 - w : 212;
      rect(g, LINE, x - 1, y, w + 2, 1);
      for (let i = 0; i < w; i++) {
        const f = (side ? w - 1 - i : i) / w * 4, m = f % 1;
        rect(g, m < 0.18 ? C[1] : m < 0.42 ? C[2] : m < 0.75 ? C[3] : C[2], x + i, y, 1, 1);
      }
    }
    const x = side ? 290 : 211;
    rect(g, LINE, x, 50, 15, 5); rect(g, R.gold[3], x + 1, 51, 13, 3); rect(g, R.gold[4], x + 1, 51, 13, 1);
  }
}

/* ------------------------------------------------------------------ wall pieces */

function paintDoor(g, th) {
  const { x, y, w, h } = DOOR, M = R.wood;
  rect(g, LINE, x - 4, y - 5, w + 8, h + 5);
  rect(g, R.cream[3], x - 3, y - 4, w + 6, h + 4); rect(g, R.cream[4], x - 3, y - 4, w + 6, 1); rect(g, R.cream[1], x + w + 1, y - 3, 2, h + 3);
  rect(g, LINE, x, y, w, h);
  rect(g, M[3], x + 1, y + 1, w - 2, h - 1); rect(g, M[4], x + 1, y + 1, 1, h - 1); rect(g, M[4], x + 1, y + 1, w - 2, 1); rect(g, M[2], x + w - 2, y + 2, 1, h - 2);
  const panel = (a, b, c, d) => { rect(g, M[1], a, b, c, d); rect(g, M[4], a + 1, b + 1, c - 1, d - 1); rect(g, M[3], a + 1, b + 1, c - 2, d - 2); };
  panel(x + 5, y + 38, 10, 20); panel(x + 17, y + 38, 10, 20);
  // Arched pane.
  rect(g, M[1], x + 7, y + 6, 18, 26); rect(g, M[1], x + 9, y + 5, 14, 1);
  const glass = { cinema: ['#322c62', '#4a3f7c'], valentine: ['#5e3063', '#8d446c'], home: [R.teal[4], R.teal[5]], birthday: ['#f7ab86', '#ffd18f'], christmas: ['#27325c', '#445686'] }[isDay(th) ? 'home' : th];
  rect(g, glass[0], x + 8, y + 7, 16, 24); rect(g, glass[0], x + 10, y + 6, 12, 1);
  for (let i = 0; i < 12; i++) rect(g, glass[1], x + 20 - i, y + 9 + i, 3, 1);
  rect(g, M[2], x + 15, y + 6, 2, 25); rect(g, M[2], x + 8, y + 18, 16, 2);
  // Knob.
  rect(g, LINE, x + 25, y + 33, 5, 5); rect(g, R.gold[3], x + 26, y + 34, 3, 3); rect(g, R.gold[5], x + 26, y + 34, 1, 1);
  if (th === 'christmas') {
    const cx = x + 16, cy = y + 19, r = rng(5);
    g.drawImage(cached('wreath', 30, 32, (c, cv) => {
      for (let i = 0; i < 80; i++) {
        const a = (i / 80) * Math.PI * 2, d = 7.4 + r() * 3.6;
        rect(c, R.green[1 + Math.floor(r() * 4)], 15 + Math.cos(a) * d, 14 + Math.sin(a) * d, 2, 2);
      }
      for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3; rect(c, R.red[3], 15 + Math.cos(a) * 9, 14 + Math.sin(a) * 9, 2, 2); rect(c, R.red[5], 15 + Math.cos(a) * 9, 14 + Math.sin(a) * 9, 1, 1); }
      sprite(c, ['rr...rr', 'rRr.rRr', '.rRrRr.', '..rRr..', '.rr.rr.', 'rr...rr'], { r: R.red[2], R: R.red[3] }, 12, 21);
      outline(cv, c);
    }), cx - 15, cy - 14);
  }
}

function paintCalendar(g) {
  const { x, y, w, h } = CALENDAR;
  g.globalAlpha = 0.25; rect(g, R.ink[1], x + 2, y + 3, w, h); g.globalAlpha = 1;
  // Nail and string.
  rect(g, LINE, x + 13, y - 6, 2, 2);
  for (let i = 0; i < 5; i++) { rect(g, R.wood[1], x + 12 - i, y - 4 + i, 1, 1); rect(g, R.wood[1], x + 15 + i, y - 4 + i, 1, 1); }
  rect(g, LINE, x, y, w, h);
  rect(g, R.cream[4], x + 1, y + 1, w - 2, h - 2);
  rect(g, R.red[3], x + 1, y + 1, w - 2, 9); rect(g, R.red[4], x + 1, y + 1, w - 2, 1); rect(g, R.red[2], x + 1, y + 9, w - 2, 1);
  sprite(g, ['w.w', 'www', '.w.'], { w: R.cream[4] }, x + 12, y + 4);
  rect(g, R.rose[5], x + 5, y + 5, 5, 1); rect(g, R.rose[5], x + 17, y + 5, 5, 1);
  for (let i = 0; i < 5; i++) { rect(g, LINE, x + 4 + i * 5, y - 1, 1, 3); rect(g, R.steel[4], x + 4 + i * 5, y - 1, 1, 1); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) {
    if ((j === 0 && i < 2) || (j === 5 && i > 3)) continue;
    rect(g, i === 0 ? R.red[4] : R.steel[2], x + 4 + i * 3, y + 13 + j * 4, 2, 2);
  }
  // Two marked days and a turned-up corner.
  sprite(g, ['r.r', 'rrr', '.r.'], { r: R.red[3] }, x + 15, y + 20);
  rect(g, R.green[3], x + 9, y + 28, 3, 3); rect(g, R.gold[4], x + 10, y + 29, 1, 1);
  sprite(g, ['...c', '..cd', '.cdd', 'cddd'], { c: R.cream[1], d: R.cream[0] }, x + w - 5, y + h - 5);
}

function paintSlats(g) {
  // Slatted wood panel behind the bed.
  rect(g, LINE, 9, 45, 121, 47); rect(g, R.wood[1], 10, 46, 119, 45);
  for (let x = 11; x < 128; x += 5) { rect(g, R.wood[4], x, 49, 3, 42); rect(g, R.wood[5], x, 49, 1, 42); rect(g, R.wood[3], x + 2, 49, 1, 42); }
  rect(g, R.wood[5], 9, 45, 121, 1); rect(g, R.wood[4], 9, 46, 121, 2); rect(g, R.wood[2], 9, 48, 121, 1); rect(g, LINE, 8, 44, 123, 1);
}

function frame(g, x, y, w, h, wood, art) {
  g.globalAlpha = 0.22; rect(g, R.ink[1], x + 1, y + 2, w, h); g.globalAlpha = 1;
  box(g, x, y, w, h, wood[1], wood[2], wood[0]);
  rect(g, R.cream[4], x + 3, y + 3, w - 6, h - 6);
  g.save(); g.beginPath(); g.rect(x + 4, y + 4, w - 8, h - 8); g.clip(); g.translate(x + 4, y + 4); art(g, w - 8, h - 8); g.restore();
}

function paintHomeDecor(g) {
  // Only in the everyday room: these stand where memory objects go in the other themes.
  const dark = [R.wood[1], R.wood[2], R.wood[3]], gold = [R.gold[1], R.gold[2], R.gold[4]];
  const sea = (c, w, h) => { rect(c, '#f6b5b0', 0, 0, w, h); rect(c, '#ffdd8a', 0, h * 0.35, w, h); ellipse(c, '#fff2c4', w * 0.6, h * 0.5, 3, 3); rect(c, R.teal[2], 0, h * 0.55, w, h); rect(c, R.teal[4], w * 0.4, h * 0.66, 7, 1); rect(c, R.wall[4], 0, h * 0.85, w, h); };
  const heart = (c, w, h) => { rect(c, R.rose[5], 0, 0, w, h); sprite(c, ['.rr.rr.', 'rRrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'], { r: R.red[3], R: R.red[5] }, (w - 7) >> 1, (h - 6) >> 1); };
  const leaf = (c, w, h) => { rect(c, R.teal[5], 0, 0, w, h); for (let i = 0; i < h - 2; i++) { rect(c, R.green[2], w / 2, i + 2, 1, 1); if (i % 3 === 0) { rect(c, R.green[3], w / 2 - 3, i + 1, 3, 2); rect(c, R.green[4], w / 2 + 1, i + 2, 3, 2); } } };
  frame(g, 26, 14, 30, 24, dark, sea); frame(g, 62, 17, 18, 22, gold, heart); frame(g, 87, 13, 20, 26, dark, leaf);
  // Clock.
  ellipse(g, LINE, 408, 32, 12, 12); ellipse(g, R.wood[3], 408, 32, 11, 11); ellipse(g, R.cream[4], 408, 32, 9, 9);
  for (const [a, b] of [[407, 24], [407, 39], [400, 31], [415, 31]]) rect(g, R.ink[3], a, b, 2, 2);
  g.drawImage(cached('bookcase', 64, 96, paintBookcase), 306, 14);
}

function paintBookcase(g) {
  // 58 wide, stands on the floor at local y 88.
  const M = R.wood, r = rng(21);
  g.globalAlpha = 0.28; rect(g, R.ink[1], 6, 86, 56, 5); g.globalAlpha = 1;
  box(g, 3, 24, 56, 64, M[3], M[4], M[2]);
  rect(g, LINE, 1, 21, 60, 5); rect(g, M[5], 2, 22, 58, 2); rect(g, M[4], 2, 24, 58, 1);
  for (let s = 0; s < 3; s++) {
    const y = 28 + s * 19;
    rect(g, M[0], 6, y, 50, 16); rect(g, M[1], 6, y, 50, 2); rect(g, M[4], 6, y + 16, 50, 1);
    let x = 7;
    const cols = [R.red, R.teal, R.gold, R.peri, R.green, R.rose, R.blue, R.cream];
    while (x < 53) {
      if ((s === 0 && x > 34) || (s === 1 && x < 22) || (s === 2 && x > 28)) { x += 1; continue; }
      const c = cols[Math.floor(r() * cols.length)], w = 3 + Math.floor(r() * 2.5), h = 9 + Math.floor(r() * 5);
      if (x + w > 55) break;
      rect(g, c[2], x, y + 16 - h, w, h); rect(g, c[3], x, y + 16 - h, 1, h); rect(g, c[1], x + w - 1, y + 16 - h, 1, h);
      rect(g, c[4], x, y + 18 - h, w, 1); rect(g, c[4], x, y + 13, w, 1);
      x += w;
    }
  }
  // Small things between the books.
  ellipse(g, R.peri[2], 45, 39, 6, 5); ellipse(g, R.peri[3], 44, 37, 3, 2); rect(g, R.peri[1], 41, 43, 9, 1);           // vase
  for (const [a, b] of [[43, 30], [46, 29], [48, 31]]) { rect(g, R.green[3], a, b + 2, 1, 4); ellipse(g, R.rose[4], a + 0.5, b + 1, 1, 1); }
  box(g, 8, 50, 13, 13, R.gold[2], R.gold[4], R.gold[1]); rect(g, R.cream[4], 11, 53, 7, 7); sprite(g, ['r.r', 'rrr', '.r.'], { r: R.red[3] }, 13, 55);
  box(g, 31, 72, 23, 10, R.wood[4], R.wood[5], R.wood[3]); rect(g, R.wood[1], 40, 75, 5, 2);                          // box
  // Pink rose plush on top, trailing plant beside it.
  ellipse(g, LINE, 17, 13, 9, 9); ellipse(g, R.rose[3], 17, 13, 8, 8); ellipse(g, R.rose[4], 15, 11, 5, 5);
  sprite(g, ['.rrr.', 'r...r', 'r.r.r', 'r..rr'], { r: R.rose[2] }, 15, 5);
  rect(g, LINE, 13, 13, 1, 2); rect(g, LINE, 19, 13, 1, 2); rect(g, R.red[3], 16, 16, 1, 1); rect(g, R.rose[2], 11, 16, 2, 1); rect(g, R.rose[2], 21, 16, 2, 1);
  rect(g, R.green[2], 9, 20, 6, 2); rect(g, R.green[3], 20, 20, 6, 2);
  box(g, 41, 13, 12, 9, R.cream[3], R.cream[4], R.cream[1]);
  for (let i = 0; i < 26; i++) { const a = r() * 22 - 5; ellipse(g, R.green[2 + (i % 3)], 41 + a, 6 + r() * 8, 2, 1.6); }
  for (const [a, n] of [[37, 20], [56, 28], [58, 14]]) for (let k = 0; k < n; k += 3) { rect(g, R.green[2], a, 12 + k, 1, 3); rect(g, R.green[3 + (k % 2)], a + (k % 2 ? 1 : -2), 12 + k, 2, 2); }
}

function paintStringLights(g) {
  // Garland and wire; the glowing bulbs are animated separately.
  for (const [x, y] of lightPath(1)) { rect(g, R.green[1], x, y, 1, 2); if (x % 3 === 0) rect(g, R.green[3], x, y - 1, 2, 1); if (x % 4 === 0) rect(g, R.green[2], x - 1, y + 2, 2, 1); }
}
function lightPath(step) {
  const out = [];
  for (let x = 9; x < W - 9; x += step) { const u = ((x - 8) % 58) / 58; out.push([x, 9 + Math.round(8 * 4 * u * (1 - u))]); }
  return out;
}

/* ------------------------------------------------------------------ furniture (behind people) */

function paintBed(g, th) {
  const M = R.wood, B = fabric(th, R.red, R.blue), x = 18, y = 58;
  g.globalAlpha = 0.28; rect(g, R.ink[1], x + 2, 156, 86, 5); rect(g, R.ink[1], x + 84, 100, 4, 58); g.globalAlpha = 1;
  // Headboard, padded.
  box(g, x - 2, y, 88, 40, M[2], M[4], M[1]);
  for (let i = 0; i < 4; i++) { rect(g, R.rose[1], x + 2 + i * 20, y + 4, 19, 26); rect(g, R.rose[2], x + 3 + i * 20, y + 5, 17, 24); rect(g, R.rose[3], x + 4 + i * 20, y + 6, 12, 2); rect(g, R.rose[3], x + 4 + i * 20, y + 6, 2, 10); }
  // Mattress and sheet.
  rect(g, LINE, x, y + 24, 84, 76); rect(g, R.cream[3], x + 1, y + 25, 82, 72); rect(g, R.cream[2], x + 1, y + 25, 82, 2);
  // Pillows.
  const pillow = (px, C) => {
    rect(g, LINE, px + 1, y + 22, 34, 17); rect(g, LINE, px, y + 24, 36, 13);
    rect(g, C[3], px + 2, y + 23, 32, 15); rect(g, C[3], px + 1, y + 25, 34, 11);
    rect(g, C[4], px + 3, y + 24, 28, 5); rect(g, C[2], px + 3, y + 36, 31, 2); rect(g, C[2], px + 33, y + 27, 2, 9);
    rect(g, C[2], px + 8, y + 31, 6, 1); rect(g, C[2], px + 21, y + 30, 7, 1);
  };
  pillow(x + 4, R.peri); pillow(x + 44, R.rose);
  // Blanket with a folded edge, falling over the foot of the bed.
  rect(g, LINE, x - 1, y + 43, 86, 57);
  rect(g, B[2], x, y + 44, 84, 47); rect(g, B[1], x, y + 90, 84, 9);
  rect(g, R.cream[3], x, y + 44, 84, 7); rect(g, R.cream[4], x, y + 44, 84, 2); rect(g, R.cream[1], x, y + 51, 84, 1);
  rect(g, B[1], x, y + 52, 84, 1); rect(g, B[3], x + 1, y + 88, 82, 1); rect(g, B[3], x, y + 53, 1, 35); rect(g, B[1], x + 82, y + 53, 2, 38);
  for (let i = 6; i < 84; i += 11) { rect(g, B[0], x + i, y + 91, 1, 8); rect(g, B[2], x + i + 1, y + 91, 2, 8); }
  const r = rng(12);
  if (th === 'christmas') {
    const flake = ['..w..', 'w.w.w', '.www.', 'w.w.w', '..w..'];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) if (i * 15 + (j % 2) * 7 < 78) sprite(g, flake, { w: R.rose[5] }, x + 3 + i * 14 + (j % 2) * 7, y + 56 + j * 11);
  } else {
    for (let i = 0; i < 26; i++) {
      const sx = x + 4 + Math.floor((i * 31) % 76), sy = y + 55 + Math.floor(r() * 31), big = i % 4 === 0;
      if (big) sprite(g, ['.s.', 'sss', '.s.'], { s: R.gold[5] }, sx, sy); else rect(g, R.blue[5], sx, sy, 1, 1);
    }
  }
}

function paintNightstand(g) {
  const M = R.wood;
  g.globalAlpha = 0.28; rect(g, R.ink[1], 106, 108, 22, 4); g.globalAlpha = 1;
  box(g, 105, 91, 20, 19, M[3], M[4], M[2]); rect(g, LINE, 104, 85, 22, 7); rect(g, M[5], 105, 86, 20, 4); rect(g, M[4], 105, 90, 20, 1);
  rect(g, M[1], 108, 95, 14, 5); rect(g, M[4], 109, 96, 12, 3); rect(g, R.gold[4], 114, 97, 2, 1);
  rect(g, M[1], 108, 102, 14, 5); rect(g, M[4], 109, 103, 12, 3); rect(g, R.gold[4], 114, 104, 2, 1);
  // Mushroom lamp.
  rect(g, LINE, 116, 77, 6, 12); rect(g, R.cream[3], 117, 78, 4, 10); rect(g, R.cream[1], 120, 78, 1, 10);
  ellipse(g, LINE, 119, 74, 8, 7); rect(g, LINE, 111, 75, 16, 4);
  ellipse(g, R.gold[3], 119, 74, 7, 6); rect(g, R.gold[3], 112, 75, 14, 3); ellipse(g, R.gold[4], 118, 73, 5, 4); ellipse(g, R.gold[5], 117, 72, 3, 2); rect(g, R.gold[2], 112, 77, 14, 1);
}

function paintSofa(g, th) {
  const C = R.rose, x = 212, y = 68;
  g.globalAlpha = 0.28; rect(g, R.ink[1], x + 3, 112, 92, 5); g.globalAlpha = 1;
  for (const a of [x + 6, x + 80]) { rect(g, LINE, a, 111, 6, 5); rect(g, R.wood[3], a + 1, 111, 4, 4); }
  // Back.
  rect(g, LINE, x + 5, y, 82, 30); rect(g, LINE, x + 7, y - 1, 78, 1);
  rect(g, C[2], x + 6, y + 1, 80, 28); rect(g, C[3], x + 7, y, 78, 4); rect(g, C[4], x + 9, y, 74, 1);
  rect(g, C[1], x + 46, y + 4, 1, 20);
  for (const a of [20, 33, 59, 72]) { rect(g, C[1], x + a, y + 10, 2, 2); rect(g, C[3], x + a, y + 12, 2, 1); }
  // Seat cushions.
  for (const a of [x + 10, x + 47]) { rect(g, LINE, a - 1, y + 20, 37, 16); rect(g, C[3], a, y + 21, 35, 9); rect(g, C[4], a + 1, y + 21, 33, 2); rect(g, C[2], a, y + 30, 35, 5); }
  rect(g, LINE, x + 9, y + 35, 74, 10); rect(g, C[2], x + 10, y + 36, 72, 8); rect(g, C[1], x + 10, y + 41, 72, 3);
  // Arms.
  for (const a of [x, x + 80]) {
    rect(g, LINE, a, y + 14, 12, 31); rect(g, LINE, a + 1, y + 13, 10, 1);
    rect(g, C[3], a + 1, y + 14, 10, 8); rect(g, C[4], a + 2, y + 14, 8, 2); rect(g, C[2], a + 1, y + 22, 10, 22); rect(g, C[1], a + 9, y + 22, 2, 22); rect(g, C[1], a + 1, y + 41, 10, 3);
  }
  // Cushions.
  const cushion = (cx, K, mark) => {
    rect(g, LINE, cx, y + 7, 17, 17); rect(g, K[3], cx + 1, y + 8, 15, 15); rect(g, K[4], cx + 1, y + 8, 14, 2); rect(g, K[4], cx + 1, y + 8, 2, 13); rect(g, K[2], cx + 14, y + 10, 2, 13); rect(g, K[2], cx + 2, y + 21, 14, 2);
    if (mark) sprite(g, mark, { a: R.cream[4], b: R.red[3] }, cx + 5, y + 12);
  };
  const heart = ['.b.b...', 'bbbbb..', 'bbbbb..', '.bbb...', '..b....'];
  if (th === 'christmas') { cushion(x + 13, R.green, ['..a..', 'a.a.a', '.aaa.', 'a.a.a', '..a..']); cushion(x + 29, R.red, null); }
  else { cushion(x + 13, R.gold, null); cushion(x + 29, R.cream, heart); }
  // Throw over the left arm.
  const T = th === 'christmas' || th === 'valentine' ? R.cream : R.teal;
  rect(g, LINE, x - 1, y + 12, 12, 25);
  for (let i = 0; i < 23; i++) rect(g, i % 6 < 2 ? T[4] : i % 6 === 2 ? T[1] : T[3], x, y + 13 + i, 10, 1);
  for (let i = 0; i < 10; i += 2) rect(g, T[4], x + i, y + 36, 1, 3);
}

function paintKitchen(g, th) {
  const x = 374, M = R.teal;
  g.globalAlpha = 0.28; rect(g, R.ink[1], x + 2, 108, 98, 4); g.globalAlpha = 1;
  // Splashback tiles.
  rect(g, R.cream[1], x, 58, 68, 8);
  for (let i = 0; i < 9; i++) { rect(g, R.cream[4], x + i * 8, 58, 7, 3); rect(g, R.teal[5], x + i * 8 + (i ? -4 : 0), 62, 7, 3); }
  // Counter body and doors.
  rect(g, LINE, x - 1, 72, 70, 38); rect(g, M[2], x, 73, 68, 32); rect(g, R.wood[0], x, 105, 68, 4);
  const door = (a, w) => { rect(g, M[1], a, 76, w, 27); rect(g, M[4], a, 76, w - 1, 1); rect(g, M[3], a, 77, w - 1, 25); rect(g, M[2], a + 3, 80, w - 7, 19); rect(g, M[4], a + 4, 98, w - 7, 1); };
  door(x + 28, 19); door(x + 48, 19);
  for (const a of [x + 43, x + 50]) { rect(g, R.gold[2], a, 84, 2, 6); rect(g, R.gold[4], a, 84, 1, 6); }
  // Oven.
  rect(g, LINE, x + 1, 73, 26, 34); rect(g, R.steel[4], x + 2, 74, 24, 31); rect(g, R.steel[5], x + 2, 74, 24, 1); rect(g, R.steel[2], x + 25, 75, 1, 30);
  for (let i = 0; i < 4; i++) { rect(g, R.steel[0], x + 5 + i * 5, 76, 3, 3); rect(g, R.red[4], x + 6 + i * 5, 76, 1, 1); }
  rect(g, R.steel[1], x + 4, 82, 20, 1); rect(g, R.steel[5], x + 4, 81, 20, 1);
  rect(g, LINE, x + 4, 85, 20, 15); rect(g, isDay(th) ? R.steel[0] : '#7a4530', x + 5, 86, 18, 13);
  if (!isDay(th)) { rect(g, '#d9963f', x + 6, 92, 16, 6); rect(g, '#ffdd8a', x + 8, 95, 12, 2); }
  rect(g, R.steel[2], x + 6, 87, 5, 1); rect(g, R.steel[2], x + 6, 88, 2, 3);
  // Worktop.
  rect(g, LINE, x - 2, 64, 72, 10); rect(g, R.wood[5], x - 1, 65, 70, 6); rect(g, R.wood[6], x - 1, 65, 70, 1); rect(g, R.wood[3], x - 1, 71, 70, 2);
  rect(g, R.steel[1], x + 2, 65, 24, 6); rect(g, R.steel[0], x + 4, 66, 8, 4); rect(g, R.steel[0], x + 15, 66, 8, 4);
  // Pot.
  rect(g, LINE, x + 1, 57, 15, 12); rect(g, R.red[3], x + 2, 60, 13, 8); rect(g, R.red[4], x + 3, 60, 3, 7); rect(g, R.red[2], x + 12, 60, 3, 8); rect(g, R.red[4], x + 2, 58, 13, 1); rect(g, R.red[2], x + 2, 59, 13, 1); rect(g, LINE, x + 6, 55, 5, 2); rect(g, R.gold[4], x + 7, 56, 3, 1);
  // Sink and tap.
  rect(g, R.steel[2], x + 32, 65, 17, 6); rect(g, R.steel[1], x + 33, 66, 15, 4); rect(g, R.blue[4], x + 34, 68, 13, 2);
  rect(g, LINE, x + 38, 56, 6, 10); rect(g, R.steel[4], x + 39, 57, 4, 2); rect(g, R.steel[4], x + 41, 57, 2, 9); rect(g, R.wall[2], x + 38, 60, 2, 3);
  // Fruit bowl.
  ellipse(g, LINE, x + 59, 61, 7, 4); ellipse(g, R.red[3], x + 56, 60, 3, 3); ellipse(g, R.gold[3], x + 61, 60, 3, 3); ellipse(g, R.green[4], x + 59, 58, 2, 2);
  rect(g, LINE, x + 51, 62, 16, 6); rect(g, R.cream[3], x + 52, 62, 14, 4); rect(g, R.cream[4], x + 52, 62, 14, 1); rect(g, R.cream[1], x + 54, 66, 10, 1);
  // Fridge.
  const f = 443, C = R.cream;
  rect(g, LINE, f, 28, 29, 82); rect(g, LINE, f + 2, 27, 25, 1);
  rect(g, C[3], f + 1, 29, 27, 77); rect(g, C[4], f + 2, 28, 24, 2); rect(g, C[4], f + 1, 30, 2, 74); rect(g, C[1], f + 26, 30, 2, 76); rect(g, C[2], f + 24, 30, 2, 76);
  rect(g, R.steel[0], f + 1, 106, 27, 3); rect(g, LINE, f, 54, 29, 1); rect(g, C[4], f + 1, 55, 25, 1); rect(g, C[1], f + 1, 53, 27, 1);
  for (const a of [40, 60]) { rect(g, LINE, f + 3, a, 4, 12); rect(g, R.steel[4], f + 4, a + 1, 2, 10); rect(g, R.steel[5], f + 4, a + 1, 1, 10); }
  // Magnets, a note and a photo strip.
  rect(g, R.rose[5], f + 12, 60, 9, 10); rect(g, R.rose[3], f + 14, 63, 5, 1); rect(g, R.rose[3], f + 14, 65, 4, 1); rect(g, R.red[3], f + 16, 59, 2, 2);
  rect(g, R.ink[1], f + 14, 75, 7, 17); for (const [a, c] of [[76, R.teal[4]], [81, R.gold[4]], [86, R.rose[4]]]) rect(g, c, f + 15, a, 5, 4);
  sprite(g, ['r.r', 'rrr', '.r.'], { r: R.red[3] }, f + 12, 37); rect(g, R.green[3], f + 19, 42, 3, 3); rect(g, R.gold[3], f + 10, 46, 3, 2);
}

function paintRugs(g, th) {
  const A = fabric(th, R.red, R.peri), x = 194, y = 124, w = 128, h = 64;
  for (let i = 0; i < h - 2; i += 3) { rect(g, R.cream[1], x - 3, y + 1 + i, w + 6, 2); }
  rect(g, R.wood[1], x, y + 1, w, h); rect(g, A[1], x, y, w, h); rect(g, A[2], x + 1, y + 1, w - 2, h - 2);
  rect(g, R.cream[2], x + 5, y + 4, w - 10, h - 8); rect(g, R.cream[3], x + 6, y + 5, w - 12, h - 10);
  // Border of small diamonds.
  for (let i = 0; i < w - 8; i += 6) for (const b of [y + 2, y + h - 3]) { rect(g, R.cream[3], x + 5 + i, b - 0, 2, 1); }
  for (let j = 0; j < h - 10; j += 6) for (const b of [x + 2, x + w - 4]) rect(g, R.cream[3], b, y + 6 + j, 2, 2);
  const K = th === 'christmas' ? R.green : R.rose;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) {
    const cx = x + 15 + i * 14, cy = y + 12 + j * 13;
    sprite(g, ['...a...', '..aba..', '.abcba.', 'abc.cba', '.abcba.', '..aba..', '...a...'], { a: K[(i + j) % 2 ? 4 : 5], b: (i + j) % 2 ? A[3] : K[4], c: R.cream[4] }, cx - 3, cy - 3);
  }
  // Weave.
  g.globalAlpha = 0.07; for (let j = y + 1; j < y + h; j += 2) rect(g, R.ink[1], x, j, w, 1); g.globalAlpha = 1;
  // Round rug, front left.
  const B = fabric(th, R.green, R.teal);
  ellipse(g, R.wood[1], 92, 227, 46, 19); ellipse(g, B[2], 92, 226, 46, 19); ellipse(g, B[3], 92, 226, 44, 17.6);
  ellipse(g, R.cream[3], 92, 226, 38, 14.6); ellipse(g, B[4], 92, 226, 35, 13); ellipse(g, R.cream[3], 92, 226, 26, 9); ellipse(g, B[3], 92, 226, 24, 8);
  // Doormat.
const D = fabric(th, R.red, R.teal);
  for (let j = 0; j < 11; j++) {
    const o = j >> 2; // widens towards the viewer
    rect(g, j === 0 || j === 10 ? D[1] : j === 2 || j === 8 ? R.cream[2] : D[3], 135 - o, 98 + j, 34 + o * 2, 1);
  }
  for (let j = 0; j < 11; j += 2) { rect(g, R.cream[2], 132 - (j >> 2), 98 + j, 3, 1); rect(g, R.cream[2], 169 + (j >> 2), 98 + j, 3, 1); }
  sprite(g, ['.r.r.', 'rrrrr', '.rrr.', '..r..'], { r: R.cream[3] }, 150, 101);
}

/* ------------------------------------------------------------------ props (depth sorted) */

function paintCoffeeTable(g, th) { // local origin = (228, 130)
  const M = R.wood;
  g.globalAlpha = 0.28; rect(g, R.ink[1], 6, 28, 52, 5); g.globalAlpha = 1;
  for (const a of [6, 50]) { rect(g, LINE, a, 20, 5, 12); rect(g, M[3], a + 1, 20, 3, 11); rect(g, M[4], a + 1, 20, 1, 11); }
  rect(g, LINE, 4, 2, 52, 21); rect(g, LINE, 5, 1, 50, 23);
  rect(g, M[4], 5, 2, 50, 17); rect(g, M[5], 6, 2, 48, 1); rect(g, M[2], 5, 19, 50, 4); rect(g, M[3], 5, 19, 50, 1);
  for (const [a, b, n] of [[10, 6, 22], [30, 9, 19], [8, 13, 16], [34, 15, 14], [22, 4, 12]]) rect(g, M[3], a, b, n, 1);
  for (const [a, b, n] of [[12, 7, 12], [36, 10, 8]]) rect(g, M[5], a, b, n, 1);
  if (th === 'home') {
    // Two mugs, together.
    const mug = (x, C) => { rect(g, LINE, x, 5, 8, 9); rect(g, LINE, x + 7, 7, 4, 5); rect(g, C[3], x + 1, 6, 6, 7); rect(g, C[4], x + 1, 6, 1, 7); rect(g, R.wood[1], x + 2, 6, 4, 1); rect(g, C[2], x + 8, 8, 2, 3); rect(g, C[2], x + 6, 7, 1, 6); };
    mug(20, R.blue); mug(32, R.rose);
  }
}

function paintDiningTable(g, th) { // local origin = (354, 172)
  const M = R.wood, T = th === 'christmas' ? R.red : R.cream;
  g.globalAlpha = 0.28; rect(g, R.ink[1], 6, 45, 90, 6); g.globalAlpha = 1;
  // Chairs, seen from the side.
  for (const s of [0, 1]) {
    const X = (a, w) => (s ? 100 - a - w : a);
    rect(g, LINE, X(4, 5), 8, 5, 40); rect(g, M[3], X(5, 3), 9, 3, 38); rect(g, M[4], X(5, 1), 9, 1, 38);
    rect(g, LINE, X(17, 4), 32, 4, 14); rect(g, M[2], X(18, 2), 32, 2, 13);
    rect(g, LINE, X(5, 19), 22, 19, 13); rect(g, R.rose[3], X(6, 17), 23, 17, 7); rect(g, R.rose[4], X(6, 17), 23, 17, 2); rect(g, R.rose[2], X(6, 17), 29, 17, 1); rect(g, M[4], X(6, 17), 30, 17, 1); rect(g, M[2], X(6, 17), 31, 17, 3);
    rect(g, LINE, X(3, 7), 6, 7, 5); rect(g, M[5], X(4, 5), 7, 5, 2); rect(g, M[4], X(4, 5), 9, 5, 1);
  }
  for (const a of [22, 74]) { rect(g, LINE, a, 34, 5, 15); rect(g, M[3], a + 1, 34, 3, 14); rect(g, M[4], a + 1, 34, 1, 14); }
  // Top with cloth.
  rect(g, LINE, 17, 13, 66, 27); rect(g, LINE, 18, 12, 64, 29);
  rect(g, T[3], 18, 13, 64, 21); rect(g, T[4], 19, 13, 62, 1); rect(g, T[2], 18, 34, 64, 6); rect(g, T[1], 18, 34, 64, 1);
  const K = th === 'christmas' ? R.cream : R.rose;
  for (let i = 0; i < 64; i += 4) { rect(g, K[4], 18 + i, 37, 2, 2); rect(g, K[4], 18 + i, 16, 2, 1); rect(g, K[4], 20 + i, 31, 2, 1); }
  rect(g, K[4], 21, 16, 1, 16); rect(g, K[4], 78, 16, 1, 16);
  if (th === 'home') {
    // Small vase of flowers.
    rect(g, LINE, 46, 15, 8, 13); rect(g, R.teal[3], 47, 16, 6, 11); rect(g, R.teal[4], 47, 16, 2, 10);
    for (const [a, b, c] of [[44, 6, R.rose], [50, 2, R.gold], [55, 7, R.red], [49, 9, R.rose]]) { rect(g, R.green[2], a + 1, b + 2, 1, 14 - b); ellipse(g, LINE, a + 1, b + 1, 4, 3.6); ellipse(g, c[3], a + 1, b + 1, 3, 2.6); ellipse(g, c[4], a, b, 1.4, 1.4); }
  }
}

function paintPlant(g, cv, big) { // local base centre = (22, 62)
  const G = R.green, r = rng(big ? 4 : 9);
  const leaves = big
    ? [[8, 14, -0.7], [35, 12, 0.7], [21, 6, 0], [5, 28, -1.1], [39, 27, 1.1], [14, 21, -0.4], [30, 21, 0.45], [22, 30, 0]]
    : [[12, 24, -0.6], [31, 22, 0.6], [22, 15, 0], [9, 34, -1], [35, 34, 1], [22, 33, 0]];
  leaves.forEach(([x, y, a], n) => {
    // Stem, then a heart-shaped leaf with split edges.
    for (let i = 0; i <= 20; i++) { const u = i / 20; rect(g, G[1], x + (22 - x) * u, y + (46 - y) * u * (0.6 + 0.4 * u), 1, 1); }
    const c = n < 5 ? [G[1], G[2], G[3]] : [G[2], G[3], G[4]];
    for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) {
      const u = i * Math.cos(a) - j * Math.sin(a), v = i * Math.sin(a) + j * Math.cos(a);
      const w = 6.2 * Math.sqrt(Math.max(0, 1 - Math.pow((v + 0.5) / 7, 2))) * (v < 0 ? 0.95 : 1);
      if (Math.abs(u) > w || (Math.abs(u) > 3 && Math.abs(Math.round(v)) % 4 === 2)) continue;
      rect(g, Math.abs(u) < 0.6 ? c[2] : u < 0 ? c[1] : c[0], x + i, y + j, 1, 1);
      if (u < -2 && u > -4 && v < 0) rect(g, c[2], x + i, y + j, 1, 1);
    }
  });
  const P = big ? R.gold : R.peri;
  for (let j = 0; j < 16; j++) { const hw = 10 - Math.floor(j / 5); rect(g, P[2], 22 - hw, 46 + j, hw * 2, 1); rect(g, P[3], 22 - hw, 46 + j, 5, 1); rect(g, P[1], 22 + hw - 4, 46 + j, 4, 1); }
  rect(g, P[3], 11, 44, 22, 4); rect(g, P[4], 11, 44, 20, 1); rect(g, P[1], 12, 48, 20, 1);
  outline(cv, g);
}

const CAT = {
  a: ['..............ww..ww....', '..............wpw.wpw...', '.....wwwwwwwwwwwwwwww...', '...wwwwwwwwwwwwwwwwwww..', '..wwwwwwwwwwwwkwwwkwww..', '..wwwwwwwwwwwwwkkkwwww..', '.wwwwwwwwwwwwwwwpwwwww..', '.wwwgwwwwwwwwwwwwwwwgg..', '.gwwwggwwwwwwwggggggg...', '..gggggggggggwwwwwg.....'],
};
function drawCat(g, t) {
  // A white cat asleep on the sofa; its back rises as it breathes and its tail tip twitches.
  const up = Math.sin(t * 1.7) > 0.1 ? 1 : 0, flick = t % 7 < 0.5 ? 1 : 0;
  const c = cached('cat' + up + flick, 30, 16, (k, cv) => {
    const m = { w: R.cream[4], g: R.cream[1], p: R.rose[4], k: R.ink[2] };
    sprite(k, CAT.a, m, 3, 4);
    if (up) rect(k, R.cream[4], 9, 5, 7, 1);
    rect(k, R.cream[4], 2 - flick, 10 - flick * 2, 2, 3); rect(k, R.cream[4], 2, 12, 3, 2);
    outline(cv, k);
  });
  g.drawImage(c, 261, 80);
}

const at = (key, x, y, w, h, baseY, paint) => ({
  id: key, baseY,
  draw(ctx, t, theme) { const th = norm(theme); ctx.drawImage(cached(key + th, w, h, (g, c) => paint(g, th, c)), x, y); },
});
export const PROPS = [
  at('coffeeTable', 228, 130, 60, 34, 160, paintCoffeeTable),
  at('diningTable', 354, 172, 100, 52, 220, paintDiningTable),
  at('plantLeft', 8, 187, 46, 64, 250, (g, th, c) => paintPlant(g, c, true)),
  at('plantRight', 430, 191, 46, 64, 254, (g, th, c) => paintPlant(g, c, false)),
];

/* ------------------------------------------------------------------ public: room */

export function drawHouse(ctx, t = 0, theme = 'home') {
  const th = norm(theme);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(cached('shell' + th, W, H, (g) => { paintFloor(g); paintWall(g, th); paintFrame(g); paintRugs(g, th); }), 0, 0);
  drawView(ctx, t, th);
  ctx.drawImage(cached('fit' + th, W, H, (g) => {
    paintWindowFrame(g, th); paintSlats(g);
    if (th === 'home') paintHomeDecor(g);
    paintDoor(g, th); paintCalendar(g); paintCurtains(g, th);
    paintBed(g, th); paintNightstand(g); paintSofa(g, th); paintKitchen(g, th);
    if (th === 'christmas') paintStringLights(g);
  }), 0, 0);
  if (th === 'home') { // clock hands
    const a = t / 20 - 1.2, b = t / 240 + 0.6;
    for (let i = 0; i < 7; i++) rect(ctx, R.ink[1], 408 + Math.cos(a) * i, 32 + Math.sin(a) * i, 1, 1);
    for (let i = 0; i < 5; i++) rect(ctx, R.red[2], 408 + Math.cos(b) * i, 32 + Math.sin(b) * i, 1, 1);
  }
  drawCat(ctx, t);
  // Steam from the pot.
  for (let i = 0; i < 3; i++) {
    const u = wrap(t * 0.35 + i / 3, 1);
    ctx.globalAlpha = 0.55 * (1 - u);
    rect(ctx, R.cream[4], 381 + i * 2 + Math.round(Math.sin(u * 7 + i) * 2), 54 - u * 15, u < 0.5 ? 2 : 1, 2);
  }
  ctx.globalAlpha = 1;
}

/* ------------------------------------------------------------------ public: light */

const LIGHTS = {
  home:      { base: '#fff6e8', edge: 0.1, pools: [] },
  day:       { base: '#fff6e8', edge: 0.1, pools: [] },
  valentine: { base: '#c096b4', edge: 0.26, pools: [[119, 78, 96, '#7a5030'], [388, 92, 50, '#5a3414'], [404, 188, 104, '#6a4a34'], [250, 160, 110, '#50303a'], [338, 80, 90, '#4a3030'], [196, 226, 70, '#5a3420']] },
  birthday:  { base: '#eec3b4', edge: 0.2, pools: [[119, 78, 92, '#5a4426'], [259, 60, 120, '#4a2c18'], [404, 190, 104, '#4c3c24'], [388, 92, 40, '#40280c']] },
  christmas: { base: '#a097c4', edge: 0.24, pools: [[119, 78, 96, '#8f6a30'], [388, 92, 54, '#6a4414'], [338, 84, 118, '#8a6a34'], [404, 184, 100, '#7a5c30'], [240, 8, 330, '#2c2016'], [250, 176, 130, '#4a3a20']] },
  cinema:    { base: '#8f88b8', edge: 0.26, pools: [[119, 78, 84, '#7a5a2a'], [371, 36, 112, '#90a0a0'], [70, 26, 84, '#8a6a44'], [339, 100, 60, '#7a5430'], [404, 188, 92, '#806844'], [258, 140, 100, '#6a5c48'], [92, 220, 80, '#5c5044']] },
};

function paintLight(g, th) {
  // Multiply layer: a base mood plus warm pools, in dithered steps.
  const L = LIGHTS[th], base = hex(L.base), pools = L.pools.map(([x, y, r, c]) => [x, y, r, hex(c)]);
  const im = g.createImageData(W, H), STEP = 12;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = [...base];
    for (const [px, py, r, c] of pools) {
      const d = Math.hypot(x - px, (y - py) * 1.25) / r;
      if (d < 1) { const k = (1 - d) * (1 - d) * (1 + 2 * d) * 1.25; for (let i = 0; i < 3; i++) v[i] += c[i] * k; }
    }
    const e = Math.max(0, Math.hypot((x - W / 2) / (W / 2), (y - H / 2) / (H / 2)) - 0.75) * L.edge * 1.6;
    const o = (y * W + x) * 4;
    for (let i = 0; i < 3; i++) im.data[o + i] = Math.min(255, Math.floor(Math.min(255, v[i]) * (1 - e) / STEP + bayer(x, y)) * STEP);
    im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}

function paintSunbeam(g, th) {
  // Light from the window lying on the floor, broken by the window bars.
  const c = isDay(th) ? '#ffe9a8' : th === 'valentine' ? '#a07ad0' : '#ff9d6a';
  for (let y = 116; y < 236; y++) {
    const k = (y - 116) / 120, x0 = 206 - k * 66, w = 62 + k * 14;
    for (let x = 0; x < w; x++) {
      const u = x / w, bar = Math.abs(u - 0.5) < 0.03 || Math.abs(k - 0.4) < 0.022;
      if (!bar && bayer(x + (x0 | 0), y) > k * 0.95 - 0.25) rect(g, c, x0 + x, y, 1, 1);
    }
  }
}

function glow(ctx, x, y, r, color, a) {
  const c = cached('glow' + r + color, r * 2, r * 2, (g) => {
    for (let j = 0; j < r * 2; j++) for (let i = 0; i < r * 2; i++) {
      const d = Math.hypot(i - r + 0.5, j - r + 0.5) / r, v = Math.floor((1 - d) * (1 - d) * 5 + bayer(i, j)) / 5;
      if (v > 0) { g.globalAlpha = Math.min(1, v); rect(g, color, i, j, 1, 1); }
    }
  });
  ctx.globalAlpha = a; ctx.drawImage(c, Math.round(x - r), Math.round(y - r));
}

const DUST = (() => { const r = rng(8); return Array.from({ length: 26 }, () => [r() * 150, r() * 130, r() * 6, 1 + r() * 2]); })();

export function drawForeground(ctx, t = 0, theme = 'home') {
  const th = norm(theme);
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(cached('light' + th, W, H, (g) => paintLight(g, th)), 0, 0);
  ctx.globalCompositeOperation = 'lighter';
  if (th !== 'christmas' && th !== 'cinema') {
    ctx.globalAlpha = (isDay(th) ? 0.11 : 0.14) + 0.015 * Math.sin(t * 0.6);
    ctx.drawImage(cached('beam' + th, W, H, (g) => paintSunbeam(g, th)), 0, 0);
    for (const [x, y, p, v] of DUST) {
      const a = 0.5 + 0.5 * Math.sin(t * v * 0.7 + p);
      ctx.globalAlpha = a * 0.4;
      rect(ctx, '#ffe9a8', 140 + wrap(x + t * 2 + Math.sin(t * 0.4 + p) * 5, 150), 92 + wrap(y - t * v, 130), 1, 1);
    }
  }
  if (!isDay(th)) {
    const f = 0.02 * Math.sin(t * 5) + 0.02 * Math.sin(t * 7.3);
    glow(ctx, 119, 74, 34, '#ffb45a', 0.4 + f);
    glow(ctx, 388, 95, 20, '#ff9a48', 0.3 + f * 2);
  }
  if (th === 'christmas') {
    lightPath(12).forEach(([x, y], i) => {
      const c = PAL.bulbs[i % PAL.bulbs.length], on = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.9);
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, x + 1, y + 4, 9, c, 0.2 + 0.35 * on);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      rect(ctx, LINE, x, y + 1, 2, 1); rect(ctx, c, x, y + 2, 2, 3);
      ctx.globalAlpha = on; rect(ctx, '#fffaf0', x, y + 2, 1, 2);
    });
  }
  ctx.restore();
}
