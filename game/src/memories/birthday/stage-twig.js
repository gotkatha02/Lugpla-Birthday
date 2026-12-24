// The gift opens, a twig floats up, and holding it down snaps it in two.
import { sprite, blit, halo, lerp, clamp, ease, backOut, canvas } from './px.js';
import { gift, BARK } from './sprites.js';
import { Particles, wipe } from './fx.js';
import { drawNight } from './night.js';
import { TEXT } from './text.js';

const HOLD = 1.25; // seconds, same as the page
const TX = 240, TY = 112;

// The page's twig, on its 340x110 grid. Each branch: [points..., thickness].
const bez = (a, b, c, d) => k => { const m = 1 - k; return [0, 1].map(i => m * m * m * a[i] + 3 * m * m * k * b[i] + 3 * m * k * k * c[i] + k * k * k * d[i]); };
const TWIG = [
  { pivot: [20, 60], mains: [[16, 62, 48, 54, 74, 58, 104, 54], [104, 54, 126, 51, 146, 55, 168, 52]],
    subs: [[62, 57, 60, 48, 48, 34, 38, 30, 3], [116, 53, 118, 40, 126, 32, 138, 27, 2.6], [88, 56, 86, 66, 78, 76, 66, 80, 2.6]], buds: [[37, 28], [139, 25], [65, 82]] },
  { pivot: [320, 50], mains: [[172, 52, 196, 49, 218, 55, 246, 51], [246, 51, 272, 47, 300, 54, 324, 47]],
    subs: [[212, 52, 214, 39, 222, 30, 234, 25, 3], [268, 49, 264, 60, 256, 70, 244, 75, 2.6], [300, 50, 304, 38, 312, 30, 322, 26, 2.6]], buds: [[235, 23], [243, 77], [323, 24]] },
];

const disc = (ctx, x, y, r, c) => {
  ctx.fillStyle = c;
  const R = Math.ceil(r);
  for (let j = -R; j <= R; j++) { const w = Math.floor(Math.sqrt(Math.max(0, r * r - j * j))); if (Math.abs(j) <= r) ctx.fillRect(Math.round(x) - w, Math.round(y) + j, w * 2 + 1, 1); }
};

// Redraws one half with its points moved, so bark stays crisp at any angle.
function drawHalf(ctx, half, angle, dx, dy) {
  const s = Math.sin(angle), c = Math.cos(angle), [px, py] = half.pivot;
  const at = ([x, y]) => [TX - 170 + px + (x - px) * c - (y - py) * s + dx, TY - 52 + py + (x - px) * s + (y - py) * c + dy];
  const strokes = [
    ...half.subs.map(q => ({ f: bez(q.slice(0, 2), q.slice(2, 4), q.slice(4, 6), q.slice(6, 8)), r0: q[8], r1: q[8] * 0.55, n: 34 })),
    ...half.mains.map(q => ({ f: bez(q.slice(0, 2), q.slice(2, 4), q.slice(4, 6), q.slice(6, 8)), r0: 5.6, r1: 5.6, n: 60, main: true })),
  ];
  const pass = (grow, ox, oy, col) => strokes.forEach(q => {
    for (let i = 0; i <= q.n; i++) { const k = i / q.n, [x, y] = at(q.f(k)); disc(ctx, x + ox, y + oy, Math.max(0.6, lerp(q.r0, q.r1, k) + grow), col); }
  });
  pass(1.1, 0, 0, '#160c12');
  pass(0, 0, 0, BARK[1]);
  pass(-1, -0.4, -1, BARK[2]);
  pass(-2.4, -0.6, -1.9, BARK[3]);
  // bark grain and highlight
  strokes.forEach((q, j) => {
    for (let i = 0; i <= q.n; i += 1) {
      const k = i / q.n, [x, y] = at(q.f(k));
      if (q.main && (i * 7 + j * 3) % 13 < 6) { ctx.fillStyle = BARK[4]; ctx.fillRect(Math.round(x), Math.round(y - 4), 2, 1); }
      if (q.main && (i * 5 + j) % 17 < 4) { ctx.fillStyle = BARK[0]; ctx.fillRect(Math.round(x), Math.round(y + 2), 2, 1); }
    }
  });
  for (const b of half.buds) {
    const [x, y] = at(b);
    disc(ctx, x, y, 5, '#160c12'); disc(ctx, x, y, 4, '#b99a78'); disc(ctx, x - 0.6, y - 0.8, 3, '#e8d6b4'); disc(ctx, x - 1, y - 2, 1, '#fffaf0');
  }
  // pale wood at the broken end
  return at(half === TWIG[0] ? [168, 52] : [172, 52]);
}

let art = null;
const build = () => (art ||= {
  gift: gift(3), glow: halo(170, 110, [[0.32, 'rgba(255,214,140,.26)'], [0.62, 'rgba(255,206,122,.16)'], [1, 'rgba(255,196,120,.08)']]),
});

export function twigStage({ caption, sfx, go, progress }) {
  const A = build(), fx = new Particles();
  let time = 0, said = 0, opened = false, hold = 0, holding = false, broken = null, ready = false;
  caption('');

  const crack = () => {
    broken = time; holding = false; progress.snapped = true;
    caption(TEXT.snapped); sfx('win');
    fx.sparks(TX, TY, 34, undefined, 190);
    fx.confetti(TX, TY, 60, 0.9);
  };

  return {
    update(dt) {
      time += dt;
      fx.update(dt);
      if (said < 2 && time > 0.6 + said * 1.6) caption(TEXT.intro[said++]);
      if (!opened && time > 3.6) { opened = true; sfx('open'); fx.sparks(TX, 160, 26, undefined, 130); }
      if (!ready && time > 5) { ready = true; caption(TEXT.hint); }
      if (broken === null) {
        hold = clamp(hold + (holding ? dt / HOLD : -dt * 3));
        if (holding && Math.random() < hold * 0.6) fx.add({ kind: 'spark', x: TX + (Math.random() - 0.5) * 20, y: TY, vx: (Math.random() - 0.5) * 60, vy: -30 * Math.random(), g: 90, life: 0.5, color: '#ffce7a' });
        if (hold >= 1) crack();
      } else if (time - broken > 1.7) go('wish');
    },
    draw(ctx, t) {
      drawNight(ctx, t);
      if (!opened) { ctx.globalAlpha = 0.6; blit(ctx, A.glow, TX - 170, 50); ctx.globalAlpha = 1; }
      const rise = ease((time - 3.6) / 1.3), sink = clamp((time - 4.2) / 0.8);
      // gift box, close up
      if (sink < 1) {
        const y = 132 + sink * sink * 150, wob = !opened && time > 2.6 ? Math.round(Math.sin(time * 40)) : 0;
        blit(ctx, A.gift.body, 200 + wob, y);
        const l = opened ? time - 3.6 : 0;
        if (l < 1.2) blit(ctx, A.gift.lid, 194 + wob + l * 120, y - 47 - l * 150 + l * l * 260);
      }
      if (opened) {
        const strain = broken === null ? hold : 0, b = broken === null ? 0 : ease((time - broken) / 0.6);
        ctx.globalAlpha = broken === null ? 0.55 + strain * 0.45 : 1 - b;
        blit(ctx, A.glow, TX - 170, TY - 110 + (1 - rise) * 40);
        ctx.globalAlpha = 1;
        const jx = strain > 0.05 ? Math.round((Math.random() - 0.5) * 3 * strain) : 0, jy = strain > 0.05 ? Math.round((Math.random() - 0.5) * 3 * strain) : 0;
        const oy = (1 - rise) * 60 + Math.sin(t * 1.3) * 2 * (1 - strain);
        const bend = 0.075 * Math.pow(strain, 2), a = bend + b * 0.33;
        if (rise > 0.25) {
          const ends = TWIG.map((h, i) => { const s = i ? 1 : -1; return drawHalf(ctx, h, -s * a, jx + s * b * 26, jy + oy + b * 10); });
          if (broken !== null) ends.forEach(([x, y], i) => {
            ctx.fillStyle = '#f5d6a4';
            for (let j = -4; j <= 4; j++) ctx.fillRect(Math.round(x) + (i ? -2 - (j * j) % 4 : 1), Math.round(y) + j, 2 + (j * j) % 4, 1);
          });
          else if (strain > 0.3) { // crack opening in the middle
            ctx.fillStyle = '#ffe9a8';
            const n = Math.round(strain * 10);
            for (let j = 0; j < n; j++) ctx.fillRect(TX + [0, 1, 0, -1, 0, 1, 2, 1, 0, 1][j], Math.round(TY + 5 + oy + jy - j), 1, 1);
          }
        }
        if (ready && broken === null) {
          ctx.fillStyle = '#160c12'; ctx.fillRect(184, 196, 112, 6);
          ctx.fillStyle = '#5a3a34'; ctx.fillRect(185, 197, 110, 4);
          ctx.fillStyle = '#ffce7a'; ctx.fillRect(185, 197, Math.round(110 * hold), 4);
          ctx.fillStyle = '#fff0ce'; ctx.fillRect(185, 197, Math.round(110 * hold), 1);
        }
      }
      fx.draw(ctx);
      if (broken !== null) wipe(ctx, 1 - (time - broken) / 0.45, '#fff6e0');
    },
    pointer(x, y, type) {
      if (!ready) { if (type === 'down' && time < 3.5) { time = 3.55; said = 2; caption(TEXT.intro[1]); } return; }
      if (broken !== null) return;
      if (type === 'down') holding = Math.abs(x - TX) < 185 && Math.abs(y - TY) < 70;
      else if (type === 'up') holding = false;
      else if (Math.abs(x - TX) > 200 || Math.abs(y - TY) > 95) holding = false;
    },
    // On a keyboard one press is enough, as on the page.
    action() { if (ready && broken === null) holding = true; },
  };
}
