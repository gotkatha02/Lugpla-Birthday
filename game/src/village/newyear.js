// Watching the New Year fireworks together from the canal bank, with the village roofs across the water.
// In the last ten minutes of the year it counts down with the real clock; at any other time it counts from ten.
import { drawCharacter } from '../art/characters.js';
import { sprite, tone, rng, canvas, shadow } from '../memories/birthday/px.js';
import { crown } from '../memories/outings/kit.js';
import { setMusic, duck, setRain } from '../core/audio.js';
import { house } from './houses.js';
import { Fireworks, DIGITS, NAMES } from './fireworks.js';
import * as Sky from './sky.js';

const W = 480, H = 270, SHORE = 186, BANK = 216, INK = '#17112b';
const SKY = ['#0b0d26', '#10123a', '#181a4c', '#25225c', '#392c69', '#553872', '#774672'];
let A = null;
function paint() {
  if (A) return A;
  const r = rng(31);
  const sky = sprite(W, H, (p) => {
    p.each(0, 0, W, SHORE, (x, y) => tone(SKY, y / SHORE, x, y, 1.2));
    for (let i = 0; i < 130; i++) { const x = r() * W, y = r() ** 1.4 * 130; p.px(x, y, ['#6d6aa8', '#a9a6d6', '#fff3d8'][Math.floor(r() * 3)]); }
  });
  // Homes across the water, darkened by night, with their windows still lit.
  const land = canvas(W, H), g = land.getContext('2d');
  const trees = sprite(W, H, (p) => { for (let x = -10; x < W + 20; x += 30) crown(p, x + r() * 12, 134 + r() * 8, 24, 15, ['#141a3a', '#182244', '#1e2c4e', '#263a59'], 26, Math.floor(r() * 999), 8); });
  g.drawImage(trees, 0, 0); g.fillStyle = '#141a3a'; g.fillRect(0, 146, W, SHORE - 146);
  const lit = [];
  [7, 12, 18, 23, 28].forEach((seed, i) => {
    const x = -22 + i * 105, home = i === 2; const im = house(home ? 16 : seed, home);
    // Roof ridge first, then the rest: the garden wall behind it stays out of the picture.
    g.drawImage(im, 27, 11, 50, 6, x + 27, SHORE - 81, 50, 6); g.drawImage(im, 0, 17, 104, 75, x, SHORE - 75, 104, 75);
    for (const wx of [18, 68]) if (home || r() < 0.75) lit.push([x + wx, SHORE - 92 + 55]);
  });
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(20,20,62,.66)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  for (const [x, y] of lit) { g.fillStyle = '#e0953f'; g.fillRect(x, y, 18, 14); g.fillStyle = '#ffd27a'; g.fillRect(x + 4, y, 10, 14); g.fillStyle = '#fff0bd'; g.fillRect(x + 4, y + 2, 10, 4); g.fillStyle = '#6b3f3c'; g.fillRect(x + 9, y, 1, 14); }
  g.fillStyle = INK; g.fillRect(0, SHORE - 3, W, 3); g.fillStyle = '#4a4672'; g.fillRect(0, SHORE - 3, W, 1);
  const water = sprite(W, BANK - SHORE, (p) => p.each(0, 0, W, BANK - SHORE, (x, y) => tone(['#0f1734', '#141f42', '#1b2b50', '#25395f'], 0.7 - y / 60 + Math.sin(y * 2 + Math.sin(x * 0.03) * 2) * 0.12, x, y, 0.9)));
  const bank = sprite(W, H - BANK + 8, (p) => {
    p.each(0, 6, W, H - BANK + 2, (x, y) => tone(['#131b36', '#192641', '#20324a', '#294253'], 0.75 - y / 70 + (r() - 0.5) * 0.2, x, y, 1));
    for (let i = 0; i < 420; i++) { const x = r() * W, y = 6 + r() * 36, h = 2 + r() * 5; p.line(x, y, x + (r() - 0.5) * 4, y - h, ['#20324a', '#2f4f5c', '#3d6466'][Math.floor(r() * 3)]); }
  });
  A = { sky, land, water, bank, lit, fx: canvas(W, H), pair: canvas(110, 50) };
  A.fg = A.fx.getContext('2d'); A.pg = A.pair.getContext('2d');
  return A;
}

/** Big pixel numbers with a dark edge. */
function numbers(g, text, cx, cy, s, color, light) {
  const w = [...text].reduce((n, ch) => n + DIGITS[ch][0].length + 1, -1) * s;
  for (const [grow, c] of [[2, INK], [0, color]]) {
    let x = Math.round(cx - w / 2); g.fillStyle = c;
    for (const ch of text) {
      DIGITS[ch].forEach((row, j) => [...row].forEach((dot, i) => { if (dot !== '#') return; const a = x + i * s, b = Math.round(cy - 3.5 * s) + j * s; g.fillStyle = c; g.fillRect(a - grow, b - grow, s + grow * 2, s + grow * 2); if (!grow && s > 3 && DIGITS[ch][j - 1]?.[i] !== '#') { g.fillStyle = light; g.fillRect(a, b, s, 2); } }));
      x += (DIGITS[ch][0].length + 1) * s;
    }
  }
}

// Seconds after midnight, then what goes up.
const PLAN = [];
const plan = (at, x, y, kind, color, size = 1) => PLAN.push({ at, x, y, kind, color, size });
[[60, 70], [420, 66]].forEach(([x, y], i) => plan(1.6, x, y, 'ball', i ? 'mint' : 'rose'));
plan(4.2, 150, 62, 'ring', 'sky'); plan(4.8, 330, 58, 'ring', 'violet'); plan(6.2, 240, 72, 'heart', 'rose', 1.15);
plan(8.6, 90, 60, 'double', 'gold'); plan(9.1, 390, 64, 'double', 'sky'); plan(10.4, 240, 50, 'willow', 'gold', 1.2);
plan(12.6, 130, 78, 'heart', 'violet', 0.8); plan(12.9, 350, 78, 'heart', 'rose', 0.8); plan(14.6, 60, 52, 'willow', 'gold'); plan(14.8, 420, 52, 'willow', 'gold');
for (let i = 0; i < 9; i++) plan(17 + i * 0.32, 48 + i * 48, 74 - Math.sin(i / 8 * 3.14) * 34, 'ball', NAMES[i % 5], 0.72);
plan(20.6, 240, 66, 'heart', 'rose', 1.6);
const FREE = 23.5;

export function newYearScene() {
  let api, fw, clock = 0, stage = 'count', left = 10, shown = 0, next = 0, live = false, year = '', wait = 0;
  const say = (text) => api?.caption?.(text);
  const boomer = (name) => api?.sfx?.(name);
  function midnight() {
    stage = 'show'; clock = 0; next = 0; year = String(Sky.partyYear());
    fw.burst(240, 66, 'text', 'gold', 1.15, false, year); setMusic('newyear'); duck(false); say(`สวัสดีปีใหม่ ${year}`);
  }
  const scene = {
    done: false,
    enter(a) {
      api = a; setRain(0); paint(); fw = new Fireworks(boomer); const real = Sky.untilNewYear();
      live = real < 600; left = live ? real : 10.99; stage = 'count'; clock = 0; shown = 0; year = ''; scene.done = false;
      say(live && real > 11 ? 'อีกนิดเดียวจะปีใหม่แล้ว แตะฟ้าเพื่อจุดพลุรอ' : 'นับถอยหลังด้วยกันนะ');
    },
    exit() { setMusic('home'); api = null; },
    pointer(x, y, type) { if (type === 'down') scene.fire(x, y); },
    key(e) { if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) { e.preventDefault(); scene.fire(40 + Math.random() * 400, 30 + Math.random() * 70); } },
    fire(x, y) {
      if (stage === 'count' && left < 11 || fw.rockets.length + fw.bursts.length > 11) return;
      fw.launch(Math.max(20, Math.min(460, x)), Math.max(24, Math.min(118, y)), { size: 0.85 });
    },
    update(dt) {
      clock += dt; fw.update(dt);
      if (stage === 'count') {
        const real = Sky.untilNewYear();
        // The real clock jumps to next year's countdown the moment it passes midnight.
        if (live) left = real > 86400 ? 0 : real; else left -= dt;
        const n = Math.floor(live ? Math.ceil(left) : left);
        if (n <= 10 && n > 0 && n !== shown) { shown = n; wait = 0; api?.sfx?.('tick'); if (live) say('นับถอยหลังด้วยกันนะ'); }
        wait += dt;
        if (left <= (live ? 0 : 1)) midnight();
        return;
      }
      while (next < PLAN.length && PLAN[next].at <= clock) { const p = PLAN[next++]; fw.launch(p.x, p.y, p); }
      // Small ones fill the gaps between the planned ones.
      if (stage === 'show' && clock > 4 && clock < 20 && Math.random() < dt * 1.1) fw.launch(30 + Math.random() * 420, 40 + Math.random() * 60, { size: 0.55, kind: 'ball', quiet: true });
      if (stage === 'show' && clock > 6) { if (shown !== -1) { shown = -1; say('ปีนี้มาสร้างความทรงจำด้วยกันอีกเยอะๆ นะ'); } if (clock > FREE) { stage = 'free'; say('แตะฟ้าตรงไหนก็ได้ เพื่อจุดพลุเอง'); } }
      if (stage === 'free' && fw.rockets.length + fw.bursts.length < 2 && Math.random() < dt * 1.2) fw.launch(50 + Math.random() * 380, 36 + Math.random() * 50);
    },
    draw(g, t) {
      const a = paint(); g.drawImage(a.sky, 0, 0);
      // The sky brightens gently behind the latest burst.
      if (fw.sky > 0.03) { const R = 150; g.fillStyle = fw.skyColor; for (const [k, al] of [[1, 0.05], [0.66, 0.05], [0.36, 0.07]]) { g.globalAlpha = al * fw.sky; for (let j = -R * k; j < R * k; j += 3) { const w = Math.round(Math.sqrt((R * k) ** 2 - j * j) / 3) * 3; g.fillRect(Math.round(fw.skyX - w), Math.round(fw.skyY + j), w * 2, 3); } } g.globalAlpha = 1; }
      a.fg.clearRect(0, 0, W, H); fw.draw(a.fg); g.drawImage(a.fx, 0, 0); g.drawImage(a.land, 0, 0);
      if (fw.sky > 0.03) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = fw.sky * 0.1; g.fillStyle = fw.skyColor; g.fillRect(0, SHORE - 72, W, 72); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
      // Water mirrors the sky line by line, each line swaying a little.
      g.drawImage(a.water, 0, SHORE);
      for (let y = 0; y < BANK - SHORE; y++) {
        const sway = Math.round(Math.sin(y * 0.9 + t * 2.2) * (1 + y * 0.09)), from = Math.round(150 - y * 4.6);
        g.globalAlpha = 0.6; g.drawImage(a.fx, 0, Math.max(0, from), W, 1, sway, SHORE + y, W, 1);
        if (y < 24 && y % 3) { g.globalAlpha = 0.4 - y * 0.013; g.fillStyle = '#ffce7a'; for (const [x] of a.lit) g.fillRect(x + 4 + sway, SHORE + y, 10, 1); }
      }
      g.globalAlpha = 1; g.drawImage(a.bank, 0, BANK - 8);
      // The two of them from behind, twice as large as on the map because they stand close to us.
      a.pg.clearRect(0, 0, 110, 50); drawCharacter(a.pg, 'partner', 'up', 0, 45, 46, t); drawCharacter(a.pg, 'me', 'up', 0, 65, 46, t);
      a.pg.globalCompositeOperation = 'source-atop'; a.pg.fillStyle = 'rgba(28,26,78,.42)'; a.pg.fillRect(0, 0, 110, 50);
      if (fw.sky > 0.03) { a.pg.globalAlpha = fw.sky * 0.13; a.pg.fillStyle = fw.skyColor; a.pg.fillRect(0, 0, 110, 50); a.pg.globalAlpha = 1; } a.pg.globalCompositeOperation = 'source-over';
      shadow(g, 240, 240, 46, 4, 'rgba(10,12,34,.5)'); g.drawImage(a.pair, 130, 148, 220, 100);
      if (stage === 'count') {
        if (left >= 11) { const s = Sky.split(left); numbers(g, `${String(s.m).padStart(2, '0')}:${String(s.s).padStart(2, '0')}`, 240, 62, 7, '#ffce7a', '#fff3d8'); }
        else if (shown > 0) numbers(g, String(shown), 240, 58, wait < 0.08 ? 15 : wait < 0.16 ? 13 : 12, shown <= 3 ? '#ff6f88' : '#ffce7a', shown <= 3 ? '#ffd9de' : '#fff3d8');
      }
    },
  };
  return scene;
}
