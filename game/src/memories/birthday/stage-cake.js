// Blow out seven candles. Each one brings up the next line of the birthday wish.
import { RAMP, PAL } from '../../art/palette.js';
import { sprite, canvas, blit, halo, tone, gradient, tilt, rng, ease, backOut, clamp, shadow } from './px.js';
import { bigCake, candle, flames, balloon, polaroid, pennant, peg, shades, CAKE, CANDLES, gift } from './sprites.js';
import { COUNT } from './pictures.js';
import { Particles, twinkle, wipe } from './fx.js';
import { TEXT } from './text.js';

const CX = 135, CY = 94; // cake sprite position
const SLOTS = [[8, 34, -6], [66, 42, 5], [10, 108, 5], [68, 116, -5], [350, 42, -5], [410, 38, 6], [348, 116, 6], [408, 110, -6]];
const TABLE = 214;

let art = null;
function build() {
  if (art) return art;
  const back = sprite(480, 270, p => {
    // the page's butter -> peach -> periwinkle sky, as wallpaper
    gradient(p, 0, 0, 480, TABLE, ['#fff3d6', '#ffecca', '#ffe3c2', '#ffdabd', '#fbd0bf', '#f0c6c8', '#dfc1d6'], 1);
    p.each(0, 0, 480, TABLE, (x, y) => {
      const u = x % 24, v = (y + (Math.floor(x / 24) & 1) * 12) % 24;
      return (u === 12 && Math.abs(v - 12) < 2) || (v === 12 && Math.abs(u - 12) < 2) ? '#fff8ea' : null;
    });
    // scalloped tablecloth
    p.each(0, TABLE, 480, 56, (x, y) => {
      const top = y < TABLE + 24;
      if (top) return tone(RAMP.cream, 0.96 - ((y - TABLE) / 24) * 0.14 - Math.abs(x - 210) / 1500, x, y, 0.7);
      const fold = Math.sin(x * 0.13) * 0.1 + Math.sin(x * 0.051 + 1) * 0.08;
      const s = 7 * Math.sqrt(1 - (((x % 20) - 9.5) / 10) ** 2), edge = TABLE + 33 + s;
      if (y > edge) return tone(RAMP.rose, 0.55 + fold - (y < edge + 3 ? 0.18 : 0), x, y, 0.5);
      return y > edge - 1 ? RAMP.cream[1] : (x % 20 === 10 && y === TABLE + 34) ? RAMP.rose[3] : tone(RAMP.cream, 0.74 + fold * 0.7, x, y, 0.5);
    });
    p.rect(0, TABLE, 480, 1, RAMP.cream[4]);
    p.rect(0, TABLE + 24, 480, 1, RAMP.cream[1]);
    shadow(p.ctx, CX + CAKE.cx + 6, TABLE + 14, 50, 5, '#c9b2ad');
  });
  // strings that carry the pictures and pennants
  const front = sprite(480, 130, p => {
    p.curve(0, 6, 120, 34, 240, 8, RAMP.wood[2]); p.curve(240, 8, 340, 30, 436, 4, RAMP.wood[2]);
    PAL.party.concat(PAL.party, PAL.party, PAL.party).slice(0, 18).forEach((c, i) => {
      const k = (i + 0.5) / 18, a = k < 0.5, u = a ? k * 2 : k * 2 - 1, m = 1 - u;
      const y = a ? m * m * 6 + 2 * m * u * 34 + u * u * 8 : m * m * 8 + 2 * m * u * 30 + u * u * 4;
      const x = a ? 240 * u : m * m * 240 + 2 * m * u * 340 + u * u * 436;
      blit(p.ctx, pennant(c), x - 5, y);
    });
  });
  const g = gift(2);
  art = {
    back, front, cake: bigCake(), flames: flames(), peg: peg(), gift: g,
    candles: CANDLES.map(c => candle(c.h)),
    balloons: PAL.party.map((c, i) => balloon([9, 11, 8, 12, 10][i], [11, 13, 10, 14, 12][i], c)),
    glow: [
      halo(150, 100, [[0.4, 'rgba(255,214,140,.30)'], [0.7, 'rgba(255,206,122,.20)'], [1, 'rgba(255,196,120,.10)']]),
      halo(11, 13, [[0.55, 'rgba(255,240,190,.55)'], [1, 'rgba(255,206,122,.35)']]),
    ],
  };
  return art;
}

const shuffled = () => {
  const a = Array.from({ length: COUNT }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

export function cakeStage({ caption, sfx, go, progress }) {
  const A = build(), fx = new Particles(), r = rng(7);
  let queue = shuffled(), lit = CANDLES.map(() => 1), said = 0, dim = 0, time = 0, swapAt = 3.2, swapI = 0, doneAt = null, giftAt = null;
  // never hang a picture that is already on the wall
  const shown = new Map();
  const nextPhoto = slot => {
    for (let tries = 0; ; tries++) {
      if (!queue.length) queue = shuffled();
      const n = queue.pop();
      if (tries > 30 || ![...shown.values()].includes(n)) { shown.set(slot, n); return n; }
    }
  };
  const cards = SLOTS.map(([x, y, deg], i) => ({ x, y, deg, i, img: tilt(polaroid(nextPhoto(i)), deg), born: 0.25 + i * 0.13, flip: 1, next: null }));
  const air = Array.from({ length: 9 }, (_, i) => ({ x: r() * 480, y: r() * 300, v: 7 + r() * 8, p: r() * 6, img: A.balloons[i % 5] }));
  progress.blown = false; // coming back lights the candles again
  caption(TEXT.counter(7));

  const turn = c => { if (!c.next) { c.next = tilt(polaroid(nextPhoto(c.i)), c.deg); c.flip = 0; } };
  const blow = i => {
    lit[i] = 0;
    const c = CANDLES[i];
    fx.smoke(CX + c.x, CY + c.y - c.h - 7);
    caption(TEXT.candles[said++]);
    sfx('pop');
    if (!lit.some(Boolean)) { doneAt = time; progress.blown = true; }
  };
  const relight = () => { lit = CANDLES.map(() => 1); said = 0; doneAt = giftAt = null; progress.blown = false; caption(TEXT.counter(7)); sfx('sparkle'); };

  return {
    update(dt) {
      time += dt;
      fx.update(dt);
      dim += ((1 - lit.filter(Boolean).length / 7) - dim) * Math.min(1, dt * 3);
      for (const c of cards) if (c.flip < 1) {
        const before = c.flip;
        c.flip = Math.min(1, c.flip + dt * 3);
        if (before < 0.5 && c.flip >= 0.5) { c.img = c.next; }
        if (c.flip === 1) c.next = null;
      }
      if (time > swapAt) { swapAt = time + 2.6; turn(cards[(swapI++ * 3) % cards.length]); }
      for (const b of air) { b.y -= b.v * dt; if (b.y < -40) { b.y = 230; b.x = Math.random() * 480; } }
      if (doneAt !== null && giftAt === null && time - doneAt > 2.6) {
        giftAt = time; caption(TEXT.intro.join(' ')); sfx('win');
        fx.confetti(CX + CAKE.cx, 90, 90);
      }
    },
    draw(ctx, t) {
      blit(ctx, A.back, 0, 0);
      for (const b of air) {
        const x = b.x + Math.sin(t * 0.6 + b.p) * 6;
        if (b.y > TABLE - 20) continue;
        ctx.fillStyle = '#d9b6a8';
        for (let j = 0; j < 16; j++) if (b.y + b.img.height + j < TABLE) ctx.fillRect(Math.round(x + b.img.width / 2 + Math.sin(j * 0.4 + t * 2 + b.p)), Math.round(b.y + b.img.height - 1 + j), 1, 1);
        blit(ctx, b.img, x, b.y);
      }
      // the room darkens a little with every candle
      if (dim > 0.02) { ctx.fillStyle = `rgba(58,30,70,${(Math.round(dim * 14) / 14) * 0.42})`; ctx.fillRect(0, 0, 480, 270); }
      const left = lit.filter(Boolean).length;
      if (left) { ctx.globalAlpha = left / 7; blit(ctx, A.glow[0], 240 - 150, 26 + (Math.sin(t * 7) > 0.6 ? 1 : 0)); ctx.globalAlpha = 1; }
      blit(ctx, A.front, 0, 0);
      cards.forEach((c, i) => {
        const k = backOut((time - c.born) / 0.5);
        if (time < c.born) return;
        const sw = Math.max(1, Math.round(c.img.width * (c.flip < 1 ? Math.abs(1 - c.flip * 2) : 1)));
        const y = Math.round(c.y - 5 - (1 - k) * 40 + Math.sin(t * 1.1 + i) * 0.8);
        ctx.drawImage(c.img, Math.round(c.x - 4 + (c.img.width - sw) / 2), y, sw, c.img.height);
      });
      blit(ctx, A.cake, CX, CY - (CAKE.h - (TABLE + 12 - CY)));
      const oy = CY - (CAKE.h - (TABLE + 12 - CY));
      // back candles first
      CANDLES.map((c, i) => i).sort((a, b) => CANDLES[a].y - CANDLES[b].y).forEach(i => {
        const c = CANDLES[i], x = CX + c.x, y = oy + c.y, im = A.candles[i];
        blit(ctx, im, x - 3, y - im.height + 1);
        if (lit[i]) {
          const f = A.flames[(Math.floor(t * 9) + i * 3) % 4], fy = y - im.height - 8;
          blit(ctx, A.glow[1], x - 10, fy - 6);
          blit(ctx, f, x - 3, fy);
        }
      });
      if (giftAt !== null) {
        const k = backOut((time - giftAt) / 0.7), hop = Math.abs(Math.sin(t * 3)) * 3, x = 366, y = 176 - hop + (1 - k) * 110;
        shadow(ctx, x + 27, 213, 26, 3, 'rgba(120,70,90,.35)');
        blit(ctx, A.gift.body, x, y);
        blit(ctx, A.gift.lid, x - 4, y - 28 - (hop > 2 ? 1 : 0));
        for (let i = 0; i < 4; i++) twinkle(ctx, x - 6 + i * 21, Math.round(150 + ((i * 17) % 40)), Math.sin(t * 3 + i * 2) * 0.5 + 0.5);
      }
      fx.draw(ctx);
    },
    pointer(x, y, type) {
      if (type !== 'down') return;
      const oy = CY - (CAKE.h - (TABLE + 12 - CY));
      if (giftAt !== null && x > 350 && y > 140 && y < 236) return sfx('open'), go('twig');
      if (doneAt !== null) { if (giftAt !== null && Math.abs(x - 240) < 90 && y > 60 && y < 236) relight(); return; }
      let best = -1, bd = 15;
      CANDLES.forEach((c, i) => {
        if (!lit[i]) return;
        const dx = Math.abs(x - CX - c.x), top = oy + c.y - c.h - 22;
        if (y > top && y < oy + c.y + 12 && dx < bd) { bd = dx; best = i; }
      });
      if (best >= 0) return blow(best);
      const card = cards.find(c => x > c.x && x < c.x + 54 && y > c.y && y < c.y + 62);
      if (card) { turn(card); sfx('blip'); }
    },
    action() {
      if (giftAt !== null) { sfx('open'); return go('twig'); }
      const i = lit.findIndex(Boolean);
      if (i >= 0) blow(i);
    },
  };
}
