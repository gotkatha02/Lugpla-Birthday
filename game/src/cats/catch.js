// Winning a cat over: hold to offer a treat while it is relaxed, let go when it stares.
// Nothing can be lost; a fright only makes the cat step back a little.
import { sprite, tone, clamp, lerp, rng, shadow } from '../memories/birthday/px.js';
import { CATS } from './coats.js';
import { catCloseup, UNIT } from './closeup.js';

const W = 480, H = 270, GRACE = 0.45, SIZES = [1.5, 1.8, 2.1, 2.5, 2.9, 3.3];
const INK = '#2e2036';
const between = ([a, b]) => a + Math.random() * (b - a);

let backdrop = null;
const lane = () => backdrop || (backdrop = sprite(W, H, (p) => {
  const r = rng(12);
  const SKY = ['#8fc3dc', '#a9d3e2', '#c6e3e6', '#e4f0e4', '#f8f1d8'];
  const LEAF = ['#24493f', '#356b49', '#4f8f55', '#79b365', '#a8cf7e'];
  const WALL = ['#b98d80', '#cda294', '#ddb7a6', '#ebcdbb', '#f6e0cf'];
  const ROAD = ['#7d7678', '#8f8886', '#a19a95', '#b3aca4', '#c5beb3'];
  p.each(0, 0, W, 70, (x, y) => tone(SKY, y / 70, x, y, 1));
  for (let i = 0; i < 90; i++) { // trees behind the wall
    const x = r() * W, y = 30 + r() * 34 + Math.sin(x * 0.02) * 12;
    p.ball(x, y, 12 + r() * 10, 9 + r() * 7, LEAF, 0.9, -0.05);
  }
  p.each(0, 62, W, 58, (x, y) => tone(WALL, 0.85 - (y - 62) * 0.007 + (r() - 0.5) * 0.06, x, y, 0.8)); // garden wall
  p.rect(0, 58, W, 6, WALL[4]); p.rect(0, 64, W, 2, WALL[0]);
  for (let x = 30; x < W; x += 112) { p.rect(x, 54, 16, 66, WALL[3]); p.rect(x, 54, 2, 66, WALL[4]); p.rect(x + 14, 54, 2, 66, WALL[0]); p.rect(x - 2, 50, 20, 5, WALL[4]); p.rect(x - 2, 54, 20, 1, WALL[0]); }
  p.each(0, 118, W, 8, (x, y) => tone(ROAD, y === 118 ? 0.95 : 0.75 - (y - 118) * 0.05, x, y, 0.6)); p.rect(0, 125, W, 2, ROAD[0]); // kerb
  p.each(0, 127, W, H - 127, (x, y) => {
    const k = (y - 127) / 143, groove = Math.sin(Math.log(1 + k * 5) * 58 + Math.sin(x * 0.05) * 0.25) > 0.55 ? -0.13 : 0; // brushed concrete
    return tone(ROAD, 0.52 + k * 0.12 + groove + (r() - 0.5) * 0.16, x, y, 0.8);
  });
  for (const [x, s] of [[70, 1], [410, 1.15], [448, 0.8]]) { // cement planters
    const w = 30 * s, h = 34 * s, y = 124 - h;
    p.each(x - w / 2, y, w, h, (a, b) => { const u = (a - x) / (w / 2), q = 1 - ((b - y) / h) * 0.16; return Math.abs(u) > q ? null : tone(ROAD, 0.75 - u * 0.4 - (b - y) * 0.006, a, b, 0.8); });
    p.ell(x, y, w / 2 + 1, 3 * s, ROAD[4]); p.ell(x, y, w / 2 - 2, 2 * s, INK);
    for (let i = 0; i < 16; i++) p.curve(x + (r() - 0.5) * w * 0.5, y, x + (r() - 0.5) * w, y - 18 * s, x + (r() - 0.5) * w * 1.9, y - (8 + r() * 20) * s, LEAF[1 + Math.floor(r() * 4)], r() > 0.5 ? 2 : 1);
  }
  for (let i = 0; i < 70; i++) { const x = r() * W; p.line(x, 128, x + (r() - 0.5) * 5, 124 - r() * 5, LEAF[1 + Math.floor(r() * 3)]); } // weeds along the kerb
  for (let i = 0; i < 9; i++) { const x = r() * W, y = 150 + r() * 110; p.rect(x, y, 4, 2, '#c98f3e'); p.rect(x + 1, y - 1, 3, 1, '#e8b75e'); }
}));

let handImg = null;
// A hand holding a lickable treat, reaching in from the lower right.
const hand = () => handImg || (handImg = sprite(290, 190, (p) => {
  const SKIN = ['#a9654a', '#cb8a62', '#e3ab7f', '#f2c79c', '#fcdcb8'], SLEEVE = ['#b79c95', '#d6c0b0', '#ebdcc8', '#f8efdf', '#fffaf0'], PACK = ['#9c3f5a', '#c95f73', '#e88b92', '#f6b5b0', '#fdd9cf'];
  for (let i = 0; i < 110; i++) p.ball(lerp(94, 290, i / 109), lerp(67, 190, i / 109), 15, 15, SLEEVE, 0.6);
  for (let i = 0; i < 40; i++) p.rect(lerp(20, 78, i / 39), lerp(13, 51, i / 39), 9, 10, tone(PACK, 0.75 - (i % 13) * 0.02, i, 0, 0.5));
  p.line(24, 14, 82, 52, PACK[4], 2); p.line(20, 22, 76, 60, PACK[0], 1);
  p.ball(18, 14, 6, 5, ['#a96e4c', '#c98f60', '#e4b47f', '#f5d6a4', '#fdf0d0'], 0.6);
  p.ball(82, 58, 17, 14, SKIN, 0.6);
  for (const [x, y] of [[66, 58], [70, 66], [77, 72]]) p.ball(x, y, 8, 5, SKIN, 0.6, 0.05);
  p.ball(70, 44, 10, 5.5, SKIN, 0.6, 0.1);
  p.outline();
}));

const HEART = ['.oo.oo.', 'ooooooo', 'ooooooo', '.ooooo.', '..ooo..', '...o...'];
const PAW = ['..oo.oo..', '..oo.oo..', 'oo.....oo', 'oo.ooo.oo', '..ooooo..', '.ooooooo.', '.ooooooo.', '..oo.oo..'];
const stamp = (g, rows, x, y, c, s = 1) => { g.fillStyle = c; rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === 'o') g.fillRect(Math.round(x) + i * s, Math.round(y) + j * s, s, s); })); };

/** A scene for one entry of CATS. Calls api.caught() once when the cat decides to come along. */
export function catchScene(cat) {
  const { id, name, temper } = CATS.find((c) => c.id === (cat.id || cat));
  let api, trust = 0, shown = 0, held = false, tired = false, state = 'calm', clock = 0, until = 2.4, frights = 0, hop = 0, reach = 0, won = 0, hearts = [];
  const say = (text) => api?.caption?.(text);
  const go = (next, seconds) => { state = next; clock = 0; until = seconds; };

  const scene = {
    done: false,
    enter(a) { api = a; say(`${name}: แตะค้างไว้เพื่อยื่นขนมให้ ถ้าน้องจ้อง ให้ปล่อยก่อน`); },
    exit() {},
    press(on) { held = on; if (!on) tired = false; },
    pointer(x, y, type) { if (type === 'down') scene.press(true); else if (type === 'up') scene.press(false); },
    key(e) { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); if (!e.repeat) scene.press(true); } },
    keyUp(e) { if (e.code === 'Space' || e.code === 'Enter') scene.press(false); },

    update(dt) {
      clock += dt; hop = Math.max(0, hop - dt * 3);
      const offering = won || (held && !tired);
      reach += ((offering ? 1 : 0) - reach) * Math.min(1, dt * 6);
      shown += (trust - shown) * Math.min(1, dt * 5);
      for (const h of hearts) { h.y -= 24 * dt; h.x += Math.sin(h.y * 0.12) * 12 * dt; h.life -= dt; }
      hearts = hearts.filter((h) => h.life > 0);
      if (won) {
        won += dt;
        if (Math.random() < dt * 7) hearts.push({ x: W / 2 + (Math.random() - 0.5) * 130, y: 150 + Math.random() * 30, life: 1.5 });
        if (won > 3.2) scene.done = true;
        return;
      }
      if (state === 'calm') {
        if (offering) trust = Math.min(1, trust + temper.step * dt);
        if (trust >= 1) {
          won = 0.001; api?.sfx?.('win'); say(`${name}ยอมไปอยู่ด้วยกันแล้ว`); api?.caught?.();
        } else if (clock > until) { go(Math.random() < temper.fake ? 'fake' : 'alert', between(temper.look)); api?.sfx?.('blip'); }
      } else if (state === 'fake') { // only a glance
        if (clock > 0.35) go('calm', between(temper.calm));
      } else {
        if (offering && clock > GRACE) {
          trust = Math.max(Math.floor(trust * 5) / 5, trust - temper.back); // a paw print once earned stays
          tired = true; hop = 1; frights++;
          api?.sfx?.('pop'); say(frights > 2 ? 'ค่อยๆ นะ รอให้น้องเลิกจ้องก่อน แล้วแตะค้างใหม่' : 'น้องตกใจ ถอยไปนิดนึง');
          until = clock + 0.7;
        }
        if (clock > until) { go('calm', between(temper.calm)); if (tired) say('ปล่อยก่อน แล้วแตะค้างใหม่นะ'); else if (trust > 0) say(trust > 0.65 ? 'อีกนิดเดียว น้องอยากกินแล้ว' : 'น้องหายจ้องแล้ว ยื่นขนมต่อได้เลย'); }
      }
    },

    draw(g, t) {
      g.drawImage(lane(), 0, 0);
      const near = clamp(shown), s = SIZES[Math.min(SIZES.length - 1, Math.floor(near * SIZES.length))];
      const creeping = held && !tired && state === 'calm' && !won;
      const feet = lerp(152, 246, near), x = W / 2 + Math.sin(near * 9) * 16 * (1 - near) - near * 8;
      const mood = won ? 'happy' : state === 'calm' ? 'calm' : 'alert';
      const img = catCloseup(id, s, mood, Math.round(Math.sin(t * (creeping ? 3.4 : 1.6)) * 1.4) * 2);
      shadow(g, x - s, feet, Math.round(14 * s), Math.round(2.6 * s), 'rgba(46,24,48,.3)');
      const lift = Math.round(Math.sin(hop * Math.PI) * 14) + (creeping || won ? (Math.sin(t * 11) > 0 ? 1 : 0) : 0);
      const left = Math.round(x - 20 * s), top = Math.round(feet - UNIT.feet * s - lift);
      g.drawImage(img, left, top);
      if (mood === 'alert') { // speech mark; "?" for a passing glance
        const bx = left + Math.round(33 * s), by = Math.max(24, top - 6), red = state === 'alert';
        g.fillStyle = INK; g.fillRect(bx - 1, by - 1, 17, 22); g.fillRect(bx + 1, by + 21, 5, 3);
        g.fillStyle = '#fffaf0'; g.fillRect(bx, by, 15, 20); g.fillRect(bx + 2, by + 20, 3, 2);
        g.fillStyle = red ? '#d64c48' : '#858b9c';
        if (red) { g.fillRect(bx + 6, by + 3, 4, 9); g.fillRect(bx + 6, by + 14, 4, 3); }
        else { g.fillRect(bx + 4, by + 3, 7, 3); g.fillRect(bx + 8, by + 5, 3, 4); g.fillRect(bx + 6, by + 8, 3, 4); g.fillRect(bx + 6, by + 14, 3, 3); }
      }
      // Fully reached out, the treat touches the cat's muzzle.
      const mouthX = x + 1.5 * s, mouthY = feet - 20 * s, k = 0.25 + reach * (won ? 0.75 : 0.5);
      g.drawImage(hand(), Math.round(lerp(W + 10, mouthX - 14, k)), Math.round(lerp(H + 10, mouthY - 8, k) + Math.sin(t * 2) * 1.5));
      for (const h of hearts) { stamp(g, HEART, h.x - 1, h.y + 1, INK, 2); stamp(g, HEART, h.x, h.y, h.life < 0.4 ? '#ffc2cc' : '#ff6f88', 2); }
      // Trust, as five paw prints that fill up.
      g.fillStyle = 'rgba(46,32,54,.72)'; g.fillRect(W / 2 - 42, 6, 84, 17);
      for (let i = 0; i < 5; i++) {
        const px = W / 2 - 36 + i * 16, full = clamp(shown * 5 - i);
        stamp(g, PAW, px, 10, '#7a6a80');
        if (full > 0) { g.save(); g.beginPath(); g.rect(px, 18 - Math.round(full * 8), 9, 8); g.clip(); stamp(g, PAW, px, 10, '#ffce7a'); g.restore(); }
      }
    },
  };
  return scene;
}
