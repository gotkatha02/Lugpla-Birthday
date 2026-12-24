// Warm night garden behind the twig and the wish.
import { sprite, tone, rng, halo, blit } from './px.js';
import { twinkle } from './fx.js';

const SKY = ['#160d14', '#1d1119', '#28171f', '#352026', '#452b2d', '#5a3a34'];
let art = null;

function build() {
  if (art) return art;
  const r = rng(21);
  const far = sprite(480, 270, p => {
    p.each(0, 0, 480, 270, (x, y) => tone(SKY, 1 - Math.hypot((x - 240) / 330, (y - 128) / 200) * 0.95, x, y, 1));
    // tree line
    const hill = (base, amp, c, f) => p.each(0, 150, 480, 120, (x, y) => {
      const h = base - Math.abs(Math.sin(x * f) * amp) - Math.abs(Math.sin(x * f * 2.7 + 1) * amp * 0.5) - (Math.sin(x * 0.9) > 0.3 ? 2 : 0);
      return y > h ? c : null;
    });
    hill(226, 16, '#2c1b22', 0.021);
    hill(244, 12, '#1f131a', 0.034);
    // grass
    for (let i = 0; i < 260; i++) { const x = r() * 480, h = 5 + r() * 14, l = (r() - 0.5) * 8; p.curve(x, 270, x, 270 - h * 0.6, x + l, 270 - h, i % 3 ? '#150c12' : '#2a1a1d'); }
    // small moon
    p.ell(66, 48, 17, 17, (x, y) => tone(['#c9a27c', '#ecd0a0', '#fff0ce'], 0.95 - Math.hypot(x - 60, y - 42) / 34, x, y, 0.4));
    p.ell(72, 52, 3, 3, '#d9b98c'); p.ell(60, 54, 2, 2, '#e2c596'); p.ell(68, 40, 2, 2, '#ecd3a4');
  });
  // hanging willow fronds, in slices so they can sway
  const frond = (len, c1, c2, seed) => {
    const q = rng(seed);
    return sprite(15, len, p => {
      p.rect(7, 0, 1, len - 2, c1);
      for (let y = 6 + q() * 4; y < len - 3; y += 4) { p.line(7, y, 3, y + 5, c2); p.line(7, y + 2, 11, y + 7, c1); p.px(4, y + 5, c1); }
    });
  };
  const fronds = [];
  for (let i = 0; i < 30; i++) {
    const side = i % 2, d = Math.pow(r(), 1.3) * 150, x = side ? 474 - d : d - 8;
    if (x > 32 && x < 88) continue; // keep the moon clear
    fronds.push({ x, img: frond(Math.round(34 + (1 - d / 150) * 105 * (0.6 + r() * 0.5)), i % 3 ? '#21171a' : '#2e2322', i % 3 ? '#2c2020' : '#43332b', i + 3), p: r() * 6 });
  }
  const stars = Array.from({ length: 46 }, () => ({ x: (r() * 480) | 0, y: (r() * 150) | 0, p: r() * 6.3, s: 0.8 + r() * 1.8 }));
  const flies = Array.from({ length: 22 }, () => ({ x: r() * 480, y: 110 + r() * 140, p: r() * 6.3, v: 3 + r() * 5 }));
  art = { far, fronds, stars, flies, moon: halo(44, 44, [[0.6, 'rgba(255,214,150,.13)'], [1, 'rgba(255,206,122,.07)']]) };
  return art;
}

export function drawNight(ctx, t) {
  const A = build();
  blit(ctx, A.far, 0, 0);
  blit(ctx, A.moon, 22, 4);
  for (const s of A.stars) twinkle(ctx, s.x, s.y, Math.sin(t * s.s + s.p) * 0.5 + 0.5);
  for (const f of A.fronds) {
    const h = f.img.height;
    for (let y = 0; y < h; y += 6) ctx.drawImage(f.img, 0, y, 15, 6, Math.round(f.x + Math.sin(t * 0.8 + f.p + y * 0.015) * (y / 60) * 2), y, 15, 6);
  }
  for (const f of A.flies) {
    const k = Math.sin(t * 1.4 + f.p) * 0.5 + 0.5, x = Math.round(f.x + Math.sin(t * 0.4 + f.p) * 18), y = Math.round(110 + ((f.y - 110 - t * f.v) % 145 + 145) % 145);
    if (k > 0.3) { ctx.fillStyle = 'rgba(255,206,122,.28)'; ctx.fillRect(x - 1, y - 1, 3, 3); ctx.fillStyle = k > 0.7 ? '#fff0ce' : '#ffce7a'; ctx.fillRect(x, y, 1, 1); }
  }
}
