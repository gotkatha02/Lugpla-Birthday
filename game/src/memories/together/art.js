// Painters shared by the days at home: clay night, hands over the laptop, porridge evening, the tree.
import { RAMP as R, PAL } from '../../art/palette.js';
import { makeCanvas, outline } from '../../art/draw.js';
import { sprite, tone, rng } from '../birthday/px.js';
import { limb } from '../trips/paint.js';

/** Paints onto its own see-through sheet, outlines it, and lays it on g. For things that overlap. */
export function layer(g, paint, line = PAL.outline) {
  const [c, q] = makeCanvas(g.canvas.width, g.canvas.height);
  paint(q); if (line) outline(c, q, line);
  g.drawImage(c, 0, 0);
}
export const limbOn = (g, pts, ramp, lift = 0, line = '#5a2e34') => layer(g, (q) => limb(q, pts, ramp, lift), line);

export const SKIN_A = ['#a9654a', '#cb8a62', '#e0a37c', '#f2c39b', '#fcdcb8']; // the lighter hand
export const SKIN_B = ['#7d4438', '#a0604a', '#bd7c58', '#d79a70', '#eab88c']; // the tanned hand

/** Potted fan palm, as in the photos. */
export const fanPalm = (w = 62, h = 100) => sprite(w, h, (p) => {
  const cx = w / 2, base = h - 24, k = w / 62;
  const fans = [[cx - 15 * k, h * 0.3, 15 * k, -2.2], [cx + 15 * k, h * 0.34, 15 * k, -0.9], [cx, h * 0.18, 17 * k, -1.57], [cx - 17 * k, h * 0.55, 12 * k, -2.7], [cx + 17 * k, h * 0.58, 12 * k, -0.4]];
  for (const [x, y] of fans) p.curve(cx, base, cx + (x - cx) * 0.2, y + 16 * k, x, y, R.green[2], k > 1.4 ? 2 : 1);
  for (const [x, y, r, a] of fans) {
    for (let i = -7; i <= 7; i++) {
      const b = a + i * 0.25, n = r * (1 - Math.abs(i) * 0.035), ex = x + Math.cos(b) * n, ey = y + Math.sin(b) * n;
      p.line(x, y, ex, ey, R.green[i % 2 ? 2 : 3 + (i < 0 ? 1 : 0)], k > 1.4 ? 3 : 2); p.px(ex, ey, R.green[5]);
    }
    p.ell(x, y, 2 * k, 2 * k, R.green[1]);
  }
  p.each(cx - 12 * k, base - 2, 24 * k, h - base, (x, y) => (Math.abs(x + 0.5 - cx) < 11.5 * k - (y - base) * 0.16 ? tone(R.cream, 0.92 - (x - cx) / (32 * k) - 0.3, x, y, 0.4) : null));
  p.rect(cx - 12 * k, base - 3, 24 * k, 4, R.cream[4]); p.rect(cx - 12 * k, base, 24 * k, 1, R.cream[0]);
  p.outline(PAL.outline);
});

/* ---------- modelling clay ---------- */
export const CLAY = {
  pink: ['#a83a6a', '#d85a8e', '#f286ae', '#fbb4cc', '#ffdce6'], orange: ['#b0482a', '#de7034', '#f59a4c', '#fdc07c', '#ffe2b4'],
  yellow: ['#b07c24', '#dca634', '#f7cc4e', '#ffe386', '#fff4c4'], green: ['#2c7a5a', '#45a26e', '#72c488', '#a6e0a8', '#d6f4cc'],
  blue: ['#2f5a9c', '#4680c4', '#6ea8e2', '#a0ccf2', '#d2e8fa'], purple: ['#5a3a94', '#7e58ba', '#a480d8', '#c8acec', '#e6d6f8'],
  white: ['#a89ca8', '#cfc6cc', '#ebe4e4', '#faf6f0', '#ffffff'], brown: ['#2c1a20', '#46282c', '#643c38', '#86584a', '#a87a62'],
  skin: ['#b06c50', '#d2946c', '#ecb890', '#fad4b0', '#ffe8cc'],
};
/** A see-through bag of little clay blocks in two columns. */
export const clayBag = (w, h, colours, seed = 1) => sprite(w + 4, h + 4, (p) => {
  const r = rng(seed), n = colours.length / 2, cw = (w - 8) / n, ch = (h - 12) / 2;
  p.each(1, 1, w, h, (x, y) => (((x < 3 || x > w - 2) && (y < 3 || y > h - 2)) ? null : tone(['#8b86a8', '#aaa8c6', '#cac9de', '#e6e6f0'], 0.8 - y / h * 0.5, x, y, 0.6)));
  colours.forEach((c, i) => {
    const col = i % n, row = i < n ? 0 : 1, x = 5 + col * cw, y = 7 + row * (ch + 1), ramp = CLAY[c];
    p.each(x, y, cw, ch, (a, b) => {
      const u = (a + 0.5 - x) / cw, v = (b + 0.5 - y) / ch;
      if (u > 1 || (Math.abs(u - 0.5) > 0.36 && Math.abs(v - 0.5) > 0.4)) return null;
      return tone(ramp, 0.82 - Math.abs(u - 0.32) * 0.8 - v * 0.22, a, b, 0.5);
    });
  });
  // crimped ends, creases and shine of the plastic
  for (let x = 2; x < w; x += 2) { p.px(x, 2, '#fffaf0'); p.px(x, 4, '#8b86a8'); p.px(x + 1, h - 1, '#fffaf0'); }
  for (let i = 0; i < w / 9; i++) { const x = 6 + r() * (w - 16), y = 7 + r() * (h - 18), l = 4 + r() * h * 0.22; for (let k = 0; k < l; k++) p.px(x + k * 0.8, y + l - k, '#fffaf0'); if (r() > 0.4) p.line(x + 3, y + l, x + 3 + l * 0.6, y + l * 0.4, '#e6e6f0'); }
  p.outline('#4a4377');
});

/* ---------- the Christmas tree they put together ---------- */
export const TIERS = 6;
/** One ring of tinsel branches; tier 0 is the lowest. w/h are the size of the whole tree. */
export const treeTier = (w, h, i) => sprite(w + 8, h + 8, (p) => {
  const r = rng(40 + i), cx = w / 2 + 4, k = i / TIERS, reach = (w / 2) * (1 - k * 0.86), y0 = 4 + h * (0.72 - k * 0.7), big = w > 100, n = big ? 15 : 9, len = big ? 5 : 3;
  for (const back of [1, 0]) for (let j = 0; j < n; j++) {
    const u = (j / (n - 1)) * 2 - 1, a = u * 1.2, ex = cx + Math.sin(a) * reach * 1.06, ey = y0 + h * 0.17 * (0.35 + Math.cos(a) * 0.65) - back * h * 0.05;
    const x1 = cx, y1 = y0 - h * 0.03, m = Math.max(4, Math.hypot(ex - x1, ey - y1));
    for (let s = m * 0.12; s < m; s += big ? 1.6 : 1.5) {
      const f = s / m, x = x1 + (ex - x1) * f, y = y1 + (ey - y1) * f + Math.sin(f * Math.PI) * -h * 0.016;
      for (const d of [-1, 1]) {
        const q = (ex - x1) / m, l = len * (0.7 + r() * 0.6), c = Math.max(0, Math.min(4, Math.round((back ? 0.6 : 1.8) + (d < 0 ? 0.8 : -0.4) - u * 0.7 + (r() - 0.5) * 1.6 + f * 0.6)));
        p.line(x, y, x + q * l * 0.7 + d * l * 0.45, y + l * 0.45 + d * q * -l * 0.5, R.green[c]);
      }
    }
  }
  p.outline(R.green[0]);
});
export const treeStand = (w, h) => sprite(w + 8, h + 8, (p) => {
  const cx = w / 2 + 4, t = w > 100 ? 5 : 2, b = h + 3;
  p.rect(cx - t / 2, 10, t, h - 12, R.green[1]); for (let y = 12; y < h - 8; y += 2) p.line(cx - t, y + 1, cx + t, y - 1, R.green[y % 4 ? 2 : 1]);
  for (const d of [-1, -0.45, 0.45, 1]) p.line(cx, h * 0.93, cx + d * w * 0.2, b, d < 0 ? R.steel[1] : R.steel[0], w > 100 ? 3 : 2);
  p.outline(PAL.outline);
});
/** Where things hang: [x, y, tier, kind] as fractions of the tree. */
export const HANG = (() => {
  const out = [], kinds = ['gold', 'silver', 'red'];
  for (let i = 0; i < TIERS; i++) { const n = 6 - i, reach = 0.5 * (1 - (i / TIERS) * 0.86); for (let j = 0; j < n; j++) { const u = n > 1 ? (j / (n - 1)) * 2 - 1 : 0; out.push([0.5 + u * reach * 0.8, 0.72 - (i / TIERS) * 0.7 + 0.1 + (1 - u * u) * 0.055, i, kinds[(j + i * 2) % 3]]); } }
  return out;
})();
export const BALL = { gold: R.gold.slice(1), silver: R.steel.slice(1), red: R.red.slice(1) };
/** One bauble: 'plain', 'glitter' (fine lines), 'facet' (mirror ball) or 'tinsel' (spiky). */
export const bauble = (r, kind, look = 'plain', seed = 3) => sprite(r * 2 + 6, r * 2 + 8, (p) => {
  const c = r + 3, cy = r + 5, ramp = BALL[kind], q = rng(seed);
  if (look === 'tinsel') {
    for (let i = 0; i < r * r * 2.2; i++) { const a = q() * 6.28, d = Math.sqrt(q()) * r, x = c + Math.cos(a) * d, y = cy + Math.sin(a) * d, l = 2 + q() * 2.5, b = q() * 6.28; p.line(x, y, x + Math.cos(b) * l, y + Math.sin(b) * l, tone(ramp, 0.62 - (x - c) / r * 0.2 - (y - cy) / r * 0.3 + (q() - 0.5) * 0.7, x, y)); }
  } else {
    p.ball(c, cy, r, r, ramp, 0.5);
    if (look === 'glitter') p.ell(c, cy, r - 1, r - 1, (x, y, nx, ny) => { const s = Math.round(nx / Math.sqrt(Math.max(0.05, 1 - ny * ny)) * r * 0.6); return s % 2 === 0 && (x + y) % 3 ? tone(ramp, 0.86 - ny * 0.4 - nx * 0.3, x, y) : null; });
    if (look === 'facet') p.ell(c, cy, r - 1, r - 1, (x, y, nx, ny) => { const u = nx / Math.sqrt(Math.max(0.05, 1 - ny * ny)), i = Math.floor((u + 1) * 3), j = Math.floor((ny + 1) * 3), f = ((u + 1) * 3) % 1, g = ((ny + 1) * 3) % 1; return ramp[Math.max(0, Math.min(4, (f + g < 1 ? 3 : 1) + ((i + j) % 2) - (nx + ny > 0.7 ? 1 : 0)))]; });
    if (look === 'plain' && r > 3) p.rect(c - r * 0.5, cy - r * 0.55, Math.max(1, r / 4), Math.max(1, r / 5), '#fffaf0');
  }
  p.rect(c - 1, cy - r - 2, 3, 2, R.gold[2]); p.px(c, cy - r - 3, R.gold[4]);
  p.outline(PAL.outline);
});
export const treeStar = (r) => sprite(r * 2 + 4, r * 2 + 4, (p) => {
  const c = r + 2;
  p.each(0, 0, r * 2 + 4, r * 2 + 4, (x, y) => { const dx = x + 0.5 - c, dy = y + 0.5 - c, a = Math.atan2(dx, -dy), s = (((a / 1.2566) % 1) + 1.5) % 1 - 0.5, lim = r * (1 - Math.abs(s) * 1.16); return Math.hypot(dx, dy) < lim ? tone(R.gold.slice(1), s < 0 ? 0.62 : 0.92, x, y, 0.3) : null; });
  p.outline(PAL.outline);
});
