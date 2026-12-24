// Pieces shared by the outing places: light, floor boards, props and the way home.
import { RAMP as R, PAL } from '../../art/palette.js';
import { hex } from '../../art/draw.js';
import { sprite, blit, shadow, tone, rng, bayer } from '../birthday/px.js';

export const LINE = PAL.outline;

/** Multiply layer for a room of any width: a base mood plus pools of light [x, y, radius, colour]. */
export const lightMap = (w, base, pools) => sprite(w, 270, (p) => {
  const im = p.ctx.createImageData(w, 270), b = hex(base), P = pools.map(([x, y, r, c]) => [x, y, r, hex(c)]);
  for (let y = 0; y < 270; y++) for (let x = 0; x < w; x++) {
    const v = [...b], o = (y * w + x) * 4;
    for (const [px, py, r, c] of P) { const d = Math.hypot(x - px, (y - py) * 1.3) / r; if (d < 1) for (let i = 0; i < 3; i++) v[i] += c[i] * (1 - d) * (1 - d) * (1 + 2 * d) * 1.2; }
    for (let i = 0; i < 3; i++) im.data[o + i] = Math.min(255, Math.floor(Math.min(255, v[i]) / 12 + bayer(x, y)) * 12);
    im.data[o + 3] = 255;
  }
  p.ctx.putImageData(im, 0, 0);
});
export const multiply = (g, img) => { g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(img, 0, 0); g.restore(); };

/** Dithered glow, brightest in the middle. */
export const halo = (r, c) => sprite(r * 2, r * 2, (p) => p.each(0, 0, r * 2, r * 2, (x, y) => {
  const d = Math.hypot(x - r + 0.5, y - r + 0.5) / r, a = Math.floor((1 - d) * (1 - d) * 6 + bayer(x, y)) / 6;
  return a > 0 && d < 1 ? c + Math.min(255, Math.round(a * 255)).toString(16).padStart(2, '0') : null;
}));

export function planks(p, w, c, y0, bh = 13, seed = 4) {
  const r = rng(seed);
  for (let y = y0; y < 270; y += bh) for (let x = -Math.floor(r() * 70); x < w;) {
    const pw = 50 + Math.floor(r() * 54), k = 0.3 + r() * 0.5, s = r() * 9;
    p.each(Math.max(0, x), y, Math.min(pw, w - Math.max(0, x), x + pw), Math.min(bh, 270 - y), (a, b) => { const v = b - y; return v === bh - 1 || a === x ? c[0] : v === 0 ? c[c.length - 1] : tone(c.slice(1), k + Math.sin(a * 0.05 + Math.sin(v * 0.8 + s) * 2) * 0.13, a, b, 0.5); });
    x += pw;
  }
}

/** Scenery that stands with its feet on baseY; lift raises it, for things on a table. */
export const prop = (img, x, baseY, shade = img.width / 2 - 2, lift = 0) => ({ baseY, draw(g) { if (shade) shadow(g, x + img.width / 2 + 2, baseY - 1, shade, 3, PAL.shadow); blit(g, img, x, baseY - img.height - lift); } });
export const put = (g, img, o, shade = img.width / 2 - 2) => { if (shade) shadow(g, o.x + img.width / 2 + 1, o.y + o.h - 1, shade, 2, PAL.shadow); blit(g, img, o.x, o.y + o.h - img.height); };

/** A dark frame round an indoor room, as in the house. */
export const frameRoom = (p, w = 480) => { p.rect(0, 0, w, 5, LINE); p.rect(0, 0, 8, 270, LINE); p.rect(w - 8, 0, 8, 270, LINE); p.rect(0, 262, w, 8, LINE); p.rect(8, 5, w - 16, 1, R.ink[3]); };

export const box = (p, x, y, w, h, c, a = 2) => { p.rect(x, y, w, h, LINE); p.rect(x + 1, y + 1, w - 2, h - 2, c[a]); p.rect(x + 1, y + 1, w - 2, 1, c[a + 1]); p.rect(x + 1, y + h - 2, w - 2, 1, c[a - 1]); };

/** Board with a little house on it, for the ways home. */
export const homeBoard = () => sprite(34, 26, (p) => {
  box(p, 0, 0, 34, 26, R.wood, 4); for (const y of [8, 16]) p.rect(2, y, 30, 1, R.wood[3]);
  for (let i = 0; i < 8; i++) p.rect(16 - i, 4 + i, i * 2 + 2, 1, PAL.white); p.rect(11, 12, 12, 9, PAL.white); p.rect(15, 15, 4, 6, R.red[3]);
});

/** Leafy crown made of round clumps, light from the upper left. */
export const crown = (p, cx, cy, rx, ry, c, n, seed, size = 6) => {
  const r = rng(seed);
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()), x = cx + Math.cos(a) * d * rx, y = cy + Math.sin(a) * d * ry, s = size * (0.6 + r() * 0.7); p.ball(x, y, s, s * 0.75, c, 0.7, -0.1 - Math.sin(a) * d * 0.2 - Math.cos(a) * d * 0.1); }
};

/** Mirror image. Flip finished sprites, never the canvas they are painted on: the outline reads real pixels. */
export const flipped = (img) => sprite(img.width, img.height, (p) => { p.ctx.translate(img.width, 0); p.ctx.scale(-1, 1); p.ctx.drawImage(img, 0, 0); });
