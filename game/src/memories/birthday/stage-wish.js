// One wish: the bouquet opens flower by flower, and a tap sends up a shooting star.
import { RAMP } from '../../art/palette.js';
import { sprite, blit, halo, lerp, clamp, ease, backOut, tone } from './px.js';
import { flower, leaf, BOUQUET, BLOOMS } from './sprites.js';
import { Particles, twinkle } from './fx.js';
import { drawNight } from './night.js';
import { TEXT } from './text.js';

const OX = 140, OY = 30, S = 0.84, KNOT = [OX + 120 * S, OY + 190 * S];
const FILLER = [[206, 90], [232, 96], [264, 92], [284, 92], [222, 132], [262, 130], [196, 136], [292, 136], [176, 86], [306, 84]];
const pos = f => [OX + f.x * S, OY + f.y * S];

let art = null;
const build = () => (art ||= {
  // every flower at five sizes, for the opening animation
  flowers: BOUQUET.map((f, i) => [0.25, 0.45, 0.65, 0.85, 1, 1.12].map(k => flower(Math.max(3, Math.round(19 * f.s * k)), f.n, BLOOMS[i]))),
  leaves: [leaf(30, 13), leaf(30, 13, true), leaf(24, 16), leaf(24, 16, true)],
  tiny: flower(4, 5, RAMP.cream),
  glow: halo(150, 130, [[0.35, 'rgba(255,214,150,.22)'], [0.65, 'rgba(255,206,122,.14)'], [1, 'rgba(255,196,120,.07)']]),
  wrap: sprite(92, 66, p => {
    // paper cone with a ribbon
    p.each(1, 1, 90, 64, (x, y) => {
      const k = (y - 1) / 63, w = lerp(43, 9, Math.pow(k, 0.8)), n = (x - 46) / w;
      if (Math.abs(n) > 1 || y < 2 + Math.abs(Math.sin(n * 5)) * 6) return null;
      const fold = Math.abs(((n + 1) * 3) % 1 - 0.5);
      return tone(RAMP.cream, 0.86 - Math.abs(n + 0.3) * 0.34 - (fold < 0.07 ? 0.26 : 0), x, y, 0.5);
    });
    const rose = RAMP.rose;
    p.rect(33, 42, 27, 6, rose[3]); p.rect(33, 42, 27, 1, rose[4]); p.rect(33, 47, 27, 1, rose[1]);
    for (const s of [-1, 1]) {
      p.each(20, 30, 54, 36, (x, y) => {
        const u = ((x - 46) * s) / 21, v = (y - 44 + 5 * u) / 11;
        if (u < 0 || u > 1) return null;
        const half = 0.14 + 0.8 * Math.sin(Math.pow(u, 0.75) * 2.9);
        if (Math.abs(v) > half) return null;
        return ((u - 0.6) / 0.22) ** 2 + ((v - 0.05) / 0.38) ** 2 < 1 ? rose[v > 0.1 ? 1 : 0] : tone(rose, 0.7 - v * 0.3 - s * u * 0.12, x, y, 0.4);
      });
      p.each(24, 46, 46, 19, (x, y) => { const k = (y - 46) / 18, c = 46 + s * k * 13; return Math.abs(x - c) < 3.4 && !(k > 0.82 && Math.abs(x - c) < 1.4) ? tone(rose, 0.56 - k * 0.12, x, y, 0.3) : null; });
    }
    p.ball(46, 44, 5, 5, RAMP.gold.slice(1), 0.3);
    p.outline();
  }),
});

export function wishStage({ caption, sfx, go }) {
  const A = build(), fx = new Particles();
  let time = 0, opened = 0, stars = [], told = false, wished = 0;
  caption(`${TEXT.snapped} · ${TEXT.wish}`);

  const shoot = () => {
    const right = Math.random() < 0.5;
    stars.push({ x: right ? 120 + Math.random() * 120 : 260 + Math.random() * 130, y: 8 + Math.random() * 26, v: right ? 1 : -1, age: 0 });
  };

  return {
    update(dt) {
      time += dt;
      fx.update(dt);
      const n = clamp(Math.floor((time - 0.7) / 0.32), 0, 6);
      if (n > opened) { const [x, y] = pos(BOUQUET[opened]); opened = n; fx.sparks(x, y, 12, undefined, 60); sfx(n === 6 ? 'sparkle' : 'pop'); }
      if (!told && time > 3) { told = true; shoot(); }
      for (const s of stars) s.age += dt;
      stars = stars.filter(s => s.age < 1.1);
    },
    draw(ctx, t) {
      drawNight(ctx, t);
      for (const s of stars) for (let i = 0; i < 26; i++) {
        const k = s.age * 190 - i * 2.2;
        if (k < 0) break;
        ctx.fillStyle = i < 3 ? '#ffffff' : i < 11 ? '#ffe9a8' : '#a8794f';
        const z = i < 2 ? 2 : 1;
        if (i < 14 || i & 1) ctx.fillRect(Math.round(s.x + k * s.v), Math.round(s.y + k * 0.42), z, z);
      }
      blit(ctx, A.glow, 90, 2);
      const up = ease(time / 0.8), sway = Math.sin(t * 1.15), dy = (1 - up) * 50 + Math.sin(t * 1.15) * 1.5;
      if (up <= 0) return;
      // stems
      BOUQUET.forEach((f, i) => {
        const [x, y] = pos(f), bx = lerp(KNOT[0], x, 0.25), by = lerp(KNOT[1], y, 0.55), sx = sway * (1 - f.y / 214) * 2.4;
        for (let j = 0; j <= 90; j++) {
          const k = j / 90, m = 1 - k, px = m * m * KNOT[0] + 2 * m * k * bx + k * k * (x + sx), py = m * m * KNOT[1] + 2 * m * k * by + k * k * y + dy;
          ctx.fillStyle = RAMP.green[1]; ctx.fillRect(Math.round(px) - 1, Math.round(py), 3, 2);
          ctx.fillStyle = RAMP.green[3]; ctx.fillRect(Math.round(px), Math.round(py), 1, 2);
        }
      });
      // baby's breath and leaves fill the gaps
      FILLER.forEach(([x, y], i) => {
        const k = clamp((time - 1.2 - i * 0.12) / 0.4), sx = sway * (1 - (y - OY) / 180) * 2;
        if (!k) return;
        for (let j = 0; j <= 40; j++) { const q = j / 40 * k; ctx.fillStyle = RAMP.green[2]; ctx.fillRect(Math.round(lerp(KNOT[0], x + sx, q)), Math.round(lerp(KNOT[1] - 30, y, q) + dy), 1, 2); }
        if (k === 1) blit(ctx, A.tiny, x + sx - 6, y + dy - 6);
      });
      blit(ctx, A.leaves[0], 250 + sway, 118 + dy); blit(ctx, A.leaves[1], 200 + sway, 116 + dy);
      blit(ctx, A.leaves[2], 262 + sway, 134 + dy); blit(ctx, A.leaves[3], 192 + sway, 134 + dy);
      BOUQUET.map((f, i) => i).sort((a, b) => (a === 5) - (b === 5)).forEach(i => {
        const f = BOUQUET[i], k = clamp((time - 0.7 - i * 0.32) / 0.45);
        const [x, y] = pos(f), im = A.flowers[i][k <= 0 ? 0 : Math.min(5, Math.round(backOut(k) * 4))];
        blit(ctx, im, x + sway * (1 - f.y / 214) * 2.4 - im.width / 2, y + dy - im.height / 2);
      });
      blit(ctx, A.wrap, KNOT[0] - 46, KNOT[1] - 44 + dy);
      for (let i = 0; i < 7; i++) twinkle(ctx, 160 + ((i * 53) % 170), Math.round(34 + ((i * 37) % 130)), Math.sin(t * 2 + i * 1.7) * 0.5 + 0.5);
      fx.draw(ctx);
    },
    pointer(x, y, type) {
      if (type !== 'down' || time < 2.8) return;
      wished++;
      const hit = BOUQUET.findIndex(f => { const [a, b] = pos(f); return Math.hypot(a - x, b - y) < 20; });
      if (hit >= 0) fx.sparks(x, y, 16, BLOOMS[hit].slice(2), 80); else shoot();
      fx.hearts(x, y, 6);
      sfx('sparkle');
      caption(TEXT.wish);
    },
    action() { this.pointer(240, 110, 'down'); shoot(); },
  };
}
