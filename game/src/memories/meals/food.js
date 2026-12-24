// Food and tableware for the meal memories, painted once as pixel sprites.
// A dish is { base, bits: [{ img, x, y }], piece, cooked }: bits disappear from the
// end of the list as it is eaten, piece is what the chopsticks carry.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, rng, tone, clamp, bayer } from '../birthday/px.js';

const LEAN = { pork: ['#a8424e', '#cf666a', '#e58a86', '#f0a59c'], beef: ['#7a1a2e', '#a32a38', '#c8424a', '#dd6660'], tongue: ['#8a4a5c', '#b06a78', '#cf8c92', '#e0a8a8'] };
const FAT = ['#e9b3aa', '#f8d8cd', '#fdeee4'];
const DONE = ['#5f3836', '#85503f', '#a96e4c', '#c98f60'], DONE_FAT = ['#c98f60', '#dcab7c', '#f0cf9e'];
const SALMON = ['#a8482e', '#cf6638', '#ea8650', '#f6a874', '#fdd3ac'];
const FRY = ['#96562c', '#c17e38', '#dfa64e', '#f3c976', '#fde6a8'];
export const BOWL = {
  black: ['#17111c', '#231a2a', '#362b3e', '#5a4c62', '#8b7d92'],
  white: ['#9a94a4', '#c4bfc8', '#e2dee0', '#f5f2ee', '#fffdf8'],
  teal: ['#1f3b4d', '#2b5c69', '#3f8486', '#66aca2', '#9ed0bd'],
  brown: ['#3f2530', '#5f3836', '#85503f', '#a97a54', '#cfa679'],
  cream: ['#a08a76', '#c9b496', '#e0cfae', '#f0e3c8', '#fbf4e0'],
  gold: ['#6b4a26', '#94692e', '#b98d3c', '#d6ae58', '#efd28a'],
  green: ['#3f6b45', '#6d9a5a', '#a3c47c', '#cfe0a2', '#eaf2c8'],
  steel: ['#3c3b50', '#5b5e74', '#858b9c', '#b2b9c2', '#e6eaea'],
};

/* ---- tableware ---- */
const bowl = (rx, ry, ramp, depth = 5, inner = null) => sprite(rx * 2 + 4, ry * 2 + depth + 4, (p) => {
  const cx = rx + 2, cy = ry + 2;
  for (let d = depth; d > 0; d--) p.ell(cx, cy + d, rx - d * 0.6, ry - d * 0.3, (x, y, nx) => tone(ramp.slice(0, 4), 0.62 - nx * 0.4 - d * 0.03, x, y));
  p.ell(cx, cy, rx, ry, (x, y, nx, ny) => ramp[nx + ny < 0.1 ? 4 : 3]);
  p.ell(cx, cy, rx - 2, ry - 2, (x, y, nx, ny) => (inner ? inner(x, y, nx, ny) : tone(ramp.slice(0, 4), 0.5 + (nx + ny) * 0.32, x, y)));
  p.outline();
});
// The striped blue rice bowl from 7 February.
const stripes = (x, y, nx, ny) => (Math.floor((Math.atan2(ny, nx) + 7) * 9) % 2 ? '#3c5288' : '#e8ebf0');
const stripedBowl = (rx, ry) => sprite(rx * 2 + 4, ry * 2 + 10, (p) => {
  const cx = rx + 2, cy = ry + 2;
  for (let d = 6; d > 0; d--) p.ell(cx, cy + d, rx - d * 0.6, ry - d * 0.3, (x) => (x % 4 < 2 ? '#283562' : '#b9c0d8'));
  p.ell(cx, cy, rx, ry, '#f5f7f4'); p.ell(cx, cy, rx - 1, ry - 1, stripes); p.ell(cx, cy, rx - 4, ry - 4, '#dbe0e2');
  p.outline();
});
const tray = (w, h, ramp, depth = 4, ribs = null) => sprite(w + 2, h + depth + 2, (p) => {
  const rr = (x, y, a, b, c) => { p.rect(x + 1, y, a - 2, b, c); p.rect(x, y + 1, a, b - 2, c); };
  rr(1, 1 + depth, w, h, ramp[1]); rr(1, 1, w, h, ramp[3]); p.rect(2, 1, w - 2, 1, ramp[4]); p.rect(1, 2, 1, h - 2, ramp[4]);
  rr(4, 4, w - 6, h - 6, ramp[2]); p.rect(5, 4, w - 8, 2, ramp[1]); p.rect(4, 5, 1, h - 8, ramp[1]);
  if (ribs) for (let y = 7; y < h - 4; y += 3) p.rect(6, y, w - 10, 1, ribs);
  p.outline();
});
export const plate = (rx, ry, ramp = BOWL.white) => bowl(rx, ry, ramp, 2, (x, y, nx, ny) => (nx * nx + ny * ny > 0.62 ? ramp[3] : ramp[nx + ny > 0.5 ? 4 : 2]));

/* ---- pieces ---- */
function slice(w, h, seed, kind, done = false) {
  const lean = done ? DONE : LEAN[kind], fat = done ? DONE_FAT : FAT, marble = kind === 'pork' ? 0.35 : kind === 'beef' ? 0.62 : 9;
  return sprite(w + 2, h + 4, (p) => {
    p.each(1, 1, w, h + 2, (x, y) => {
      const wave = Math.sin(x * 0.45 + seed) * 1.1, v = (y - 2 - wave) / h;
      if (v < 0 || v > 1 || ((x < 2 || x > w - 1) && (v < 0.25 || v > 0.75))) return null;
      const band = Math.sin(v * 7 + Math.sin(x * 0.3 + seed * 2) * 1.4 + seed) + Math.sin(x * 0.9 + y * 1.7 + seed) * 0.25;
      if (band > marble || v > 0.86) return tone(fat, 0.9 - v * 0.6, x, y);
      return tone(lean, 0.95 - v * 0.75, x, y);
    });
    p.outline();
  });
}
const disc = (r, ramp, seed = 1) => sprite(r * 2 + 3, r * 2 + 1, (p) => {
  p.ell(r + 1, r, r, r - 1, (x, y, nx, ny) => (nx * nx + ny * ny > 0.72 ? ramp[3] : tone(ramp, 0.6 - ny * 0.3 + Math.sin(x * 2.1 + y * 3 + seed) * 0.12, x, y)));
  p.outline();
});
const shrimp = () => sprite(26, 14, (p) => {
  p.map(['.r..', 'rr..', 'orrr', 'rr..', '.r..'], { r: '#d64c48', o: '#fbaa86' }, 1, 5);
  for (let i = 0; i < 6; i++) p.ball(7 + i * 3, 7 + Math.sin(i * 1.9) * 1.2, 4, 4.2, FRY, 0.6, 0.05);
  const r = rng(5); for (let i = 0; i < 16; i++) p.px(6 + r() * 16, 3 + r() * 8, FRY[r() > 0.5 ? 4 : 1]);
  p.outline();
});
const chickenSlice = () => sprite(13, 24, (p) => {
  p.each(1, 1, 11, 22, (x, y) => { const e = Math.abs(y - 11.5) / 11, l = 1 + e * e * 2.5; if (x < l || x > 11.5 - e * e * 2) return null; return x > 8 ? tone(['#e3bf8e', '#f5dcae', '#fff0d0'], 0.7 - e * 0.5, x, y) : tone(['#85503f', '#ab6a34', '#d9963f', '#f3bd58'], 0.75 - x * 0.05 - e * 0.35, x, y); });
  for (const [x, y] of [[4, 6], [6, 10], [3, 14], [6, 17]]) p.px(x, y, '#fff2c4');
  p.outline();
});
const salmonSlab = (w = 24, h = 11, s = 0) => sprite(w + 2, h + 4, (p) => {
  p.each(1, 1, w, h + 2, (x, y) => {
    const v = (y - 1.5 - Math.sin(x * 0.22 + s) * 1.2) / h; if (v < 0 || v > 1 || ((x < 3 || x > w - 2) && (v < 0.2 || v > 0.8))) return null;
    return (x + Math.round(v * 5) + s) % 6 === 0 ? SALMON[4] : tone(SALMON.slice(0, 4), 0.95 - v * 0.8, x, y);
  });
  p.outline();
});
const leaf = (w, h, ramp, seed = 1) => sprite(w + 2, h + 2, (p) => {
  p.ell(w / 2 + 1, h / 2 + 1, w / 2, h / 2, (x, y, nx, ny) => {
    const a = Math.atan2(ny, nx), d = Math.hypot(nx, ny); if (d > 0.9 + Math.sin(a * 15 + seed) * 0.06 + Math.sin(a * 4 + seed * 2) * 0.05) return null;
    if (Math.abs(ny + nx * 0.2) < 0.13 && nx < 0.6) return ramp[ramp.length - 1];
    return tone(ramp, 0.6 - ny * 0.3 + Math.sin(a * 13 + seed * 3) * 0.14 * d, x, y);
  });
  p.outline();
});
const stick = (w, h, ramp, skin) => sprite(w + 2, h + 2, (p) => {
  p.each(1, 1, w, h, (x, y) => ((x === 1 || x === w) && (y === 1 || y === h) ? null : y > h - 1 && skin ? skin : tone(ramp, 1 - (y - 1) / h, x, y)));
  p.outline();
});
const egg = () => sprite(16, 18, (p) => { p.ball(8, 9, 6, 7, ['#8a4a34', '#b56a44', '#d68f60', '#eab488', '#fbd9b4'], 0.4, 0.05); p.outline(); });
const poached = () => sprite(28, 22, (p) => { p.ell(14, 11, 12, 9, (x, y, nx, ny) => { const a = Math.atan2(ny, nx); return Math.hypot(nx, ny) > 0.9 + Math.sin(a * 5 + 1) * 0.06 ? null : nx + ny > 0.7 ? '#dcd6cc' : '#fffaf0'; }); p.ball(15, 11, 5, 4.5, ['#d9863f', '#f0a550', '#fbc274', '#ffe0a0'], 0.5, 0.05); p.outline(); });
const roll = () => sprite(22, 12, (p) => { p.each(1, 1, 20, 10, (x, y) => ((x < 3 || x > 18) && (y < 3 || y > 8) ? null : (x * 3 + y * 2) % 7 < 2 ? '#d9b25a' : tone(['#c99a48', '#e6c270', '#f6dd98'], 1 - y / 11, x, y))); p.ell(3, 5.5, 2, 4, '#a87a38'); p.px(3, 5, '#f6dd98'); p.outline(); });
const GREENS = ['#3a7356', '#5b9661', '#8bba6e', '#c3da8f', '#eaf0c0'], WEED = ['#122a26', '#1c3f36', '#2c5a48', '#4a7a5a'], NAPA = ['#7ea050', '#a8c468', '#cfdd90', '#eef0c0', '#fbf8e0'];

/* ---- fillings: a heap with a ragged edge ---- */
const heap = (rx, ry, fn, rag = 0.1) => sprite(rx * 2 + 2, ry * 2 + 2, (p) => p.ell(rx + 1, ry + 1, rx, ry, (x, y, nx, ny) => (Math.hypot(nx, ny) > 1 - rag * (0.5 + 0.5 * Math.sin(Math.atan2(ny, nx) * 13)) ? null : fn(x, y, nx, ny))));
const grain = (ramp, seed) => { const r = rng(seed), n = Array.from({ length: 997 }, () => r()); return (x, y, nx, ny) => ramp[clamp(Math.floor((0.5 - (nx + ny) * 0.2 + (n[(((x / 2) | 0) * 31 + y * 57) % 997] - 0.5) * 0.9) * ramp.length), 0, ramp.length - 1)]; };
export const riceHeap = (rx, ry, garlic) => heap(rx, ry, grain(garlic ? ['#9a6a34', '#c18f4a', '#dfb36a', '#f2d596', '#c98f4a'] : ['#c9c4c0', '#e6e2da', '#f8f5ec', '#fffdf6'], garlic ? 4 : 3), 0.06);
const soup = (rx, ry, ramp, bits) => heap(rx, ry, (x, y, nx, ny) => tone(ramp, 0.5 - (nx + ny) * 0.22 + Math.sin(x * 0.5 + Math.sin(y * 0.6) * 2) * 0.14, x, y) && (bits?.(x, y, nx, ny) || tone(ramp, 0.5 - (nx + ny) * 0.22 + Math.sin(x * 0.5 + Math.sin(y * 0.6) * 2) * 0.14, x, y)), 0);
const specks = (list, seed, every = 0.12) => { const r = rng(seed), n = Array.from({ length: 1009 }, () => [r(), r()]); return (x, y) => { const v = n[(((x / 2) | 0) * 71 + ((y / 2) | 0) * 131) % 1009]; return v[0] < every ? list[Math.floor(v[1] * list.length)] : null; }; };

/* ---- dishes ---- */
const row = (imgs, x, y, dx, dy = 0) => imgs.map((img, i) => ({ img, x: x + i * dx, y: y + i * dy }));
const one = (img, base) => [{ img, x: Math.round((base.width - img.width) / 2), y: Math.round((base.height - img.height) / 2) - 2 }];
const small = (img, max = 20) => { const k = Math.min(1, max / Math.max(img.width, img.height)); if (k === 1) return img; return sprite(Math.round(img.width * k), Math.round(img.height * k), (p) => p.ctx.drawImage(img, 0, 0, p.w, p.h)); };

const meatTray = (w, h, ramp, kind, n, ribs) => () => {
  const lw = h - 14, sw = Math.max(9, Math.floor((w - 12) / n) + 3);
  // slices lie side by side, long edge up and down
  const up = (s) => { const f = slice(lw, sw - 2, s, kind); return sprite(f.height, f.width, (p) => { p.ctx.translate(f.height, 0); p.ctx.rotate(Math.PI / 2); p.ctx.drawImage(f, 0, 0); }); };
  return { base: tray(w, h, ramp, 5, ribs), bits: Array.from({ length: n }, (_, i) => ({ img: up(i * 1.7 + n), x: 5 + Math.round(i * (w - 12) / n), y: 6 + (i % 2) })), piece: slice(20, 8, 2, kind), cooked: slice(18, 8, 2, kind, true) };
};
const filled = (base, fill, piece) => ({ base, bits: one(fill, base), piece, cooked: piece });

export const DISH = {
  tempura() {
    const base = bowl(35, 24, BOWL.black, 3), s = shrimp();
    base.getContext('2d').drawImage(sprite(74, 54, (p) => { p.ell(42, 27, 22, 14, (x, y) => ((x + y) % 4 === 0 || (x - y + 80) % 4 === 0 ? '#b2b9c2' : null)); p.ball(14, 16, 5, 4, BOWL.white, 0.4, 0.1); }), 0, 0);
    return { base, bits: [{ img: s, x: 31, y: 12 }, { img: s, x: 26, y: 20 }, { img: s, x: 35, y: 27 }], piece: s, cooked: s };
  },
  chicken() { const c = chickenSlice(); return { base: tray(66, 40, BOWL.cream, 4), bits: row([c, c, c, c], 8, 8, 12), piece: c, cooked: c }; },
  miso() { const base = bowl(24, 17, BOWL.black, 7); const w = leaf(12, 7, WEED); return filled(base, soup(21, 14, ['#a8834e', '#c4a064', '#dcbe84', '#eed8a6'], specks(['#1c3f36', '#2c5a48', '#fffaf0'], 7, 0.2)), w); },
  kimchi() { const base = bowl(19, 14, BOWL.brown, 4); return filled(base, heap(14, 9, grain(['#a8421f', '#d2622e', '#ee8c48', '#f6c07c', '#f9e0b0'], 8), 0.25), leaf(12, 8, ['#a8421f', '#d2622e', '#ee8c48', '#f9d09a'])); },
  salad() {
    const base = bowl(27, 19, BOWL.cream, 6), h = heap(22, 14, grain(['#8bba6e', '#c3da8f', '#eaf0c0', '#fffaf0', '#7b5a8a', '#e6eec8', '#f3a04a'], 9), 0.2);
    const t = sprite(12, 11, (p) => { p.ball(6, 5, 5, 4.5, R.red, 0.4, 0.08); p.outline(); });
    return { base, bits: [...one(h, base), { img: t, x: 12, y: 19 }], piece: t, cooked: t };
  },
  beefStrips: meatTray(62, 44, BOWL.white, 'beef', 4),
  porkBelly: meatTray(72, 44, BOWL.white, 'pork', 4),
  rawChicken() { const c = (s) => sprite(20, 16, (p) => { p.ball(9, 8, 8, 6, ['#c06a4a', '#dc9068', '#f0b48c', '#fbd4b0'], 0.6); p.ball(12 - s, 9, 5, 4, ['#d08060', '#eaa880', '#f8cca8'], 0.5, 0.1); p.outline(); }); const done = sprite(20, 16, (p) => { p.ball(9, 8, 8, 6, FRY, 0.8, -0.1); p.outline(); }); return { base: tray(50, 40, BOWL.white, 4), bits: [{ img: c(0), x: 7, y: 7 }, { img: c(3), x: 21, y: 10 }, { img: c(1), x: 13, y: 18 }], piece: c(1), cooked: done }; },
  tongue() { const d = disc(9, LEAN.tongue), c = disc(8, [...DONE]); return { base: tray(50, 40, BOWL.white, 4), bits: [{ img: d, x: 6, y: 6 }, { img: d, x: 22, y: 9 }, { img: d, x: 10, y: 17 }, { img: d, x: 24, y: 18 }], piece: d, cooked: c }; },
  onsenEgg() { const e = poached(); return { base: tray(42, 36, BOWL.black, 5), bits: [{ img: e, x: 8, y: 7 }], piece: small(e, 18), cooked: small(e, 18) }; },
  greenSalad() { const base = bowl(28, 20, BOWL.white, 5), h = heap(23, 15, grain(['#28504a', '#3a7356', '#5b9661', '#8bba6e', '#c3da8f', '#7d3a4e'], 12), 0.25), l = leaf(16, 11, GREENS); return { base, bits: [...one(h, base), { img: l, x: 12, y: 11 }, { img: l, x: 26, y: 17 }], piece: l, cooked: l }; },
  porkGold: meatTray(84, 56, BOWL.gold, 'pork', 5, '#94692e'),
  beefBlack: meatTray(62, 44, BOWL.black, 'beef', 4),
  eggs() { const e = egg(); return { base: bowl(23, 17, BOWL.teal, 8), bits: [{ img: e, x: 7, y: 5 }, { img: e, x: 24, y: 6 }, { img: e, x: 15, y: 11 }], piece: e, cooked: poached() && small(poached(), 16) }; },
  shabuVeg() {
    const corn = stick(26, 6, ['#d9963f', '#f3bd58', '#ffe79a', '#fff6c8']), carrot = stick(18, 6, ['#c8602a', '#ee8a3a', '#fbb060']), enoki = stick(28, 6, ['#d6c0b0', '#f0e8d8', '#fffaf0']), choy = leaf(24, 18, GREENS, 2);
    return { base: bowl(38, 25, BOWL.green, 3), bits: [{ img: choy, x: 40, y: 8 }, { img: choy, x: 44, y: 22 }, { img: enoki, x: 18, y: 32 }, { img: corn, x: 14, y: 24 }, { img: carrot, x: 12, y: 16 }, { img: corn, x: 20, y: 11 }], piece: choy, cooked: leaf(20, 13, ['#28504a', '#3a7356', '#5b9661', '#a8c870'], 2) };
  },
  napa() { const l = [1, 2, 3, 4].map((s) => leaf(30, 21, NAPA, s)); return { base: bowl(37, 24, BOWL.white, 3), bits: [{ img: l[0], x: 6, y: 5 }, { img: l[1], x: 34, y: 6 }, { img: l[2], x: 10, y: 21 }, { img: l[3], x: 36, y: 22 }], piece: small(l[0], 22), cooked: small(leaf(28, 19, ['#a8a060', '#d0c884', '#eee6b4', '#fbf6dc'], 2), 20) }; },
  wakame() { const base = bowl(24, 17, BOWL.green, 3), w = leaf(18, 13, WEED, 3); return { base, bits: [{ img: leaf(22, 15, NAPA, 2), x: 4, y: 4 }, { img: w, x: 21, y: 7 }, { img: w, x: 14, y: 16 }], piece: w, cooked: w }; },
  salmonBox() {
    const base = tray(104, 78, ['#6d6c78', '#8d8c96', '#adadb6', '#cfd0d6', '#eff0f2'], 7), c = base.getContext('2d');
    c.drawImage(sprite(96, 70, (p) => { p.each(0, 0, 94, 68, (x, y) => tone(['#1f1216', '#321a1a', '#4a2622', '#6b3a2a'], 0.42 + Math.sin(x * 0.11 + y * 0.06) * Math.sin(y * 0.17) * 0.22, x, y)); }), 6, 6);
    const r = rng(6), bits = [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) bits.push({ img: salmonSlab(25, 11, i + j), x: 9 + i * 29 + (j % 2) * 5, y: 9 + j * 16 + Math.round(r() * 3) });
    const garnish = sprite(104, 78, (p) => { for (let i = 0; i < 30; i++) { const x = 11 + r() * 82, y = 11 + r() * 58; if (i % 2) { p.ell(x, y, 3.4, 2.6, '#8a6a3a'); p.ell(x, y, 2.6, 1.9, '#fdf0c4'); p.px(x, y, '#d9b46a'); } else { p.ell(x, y, 2.4, 2.2, '#8a1a2a'); p.ell(x, y, 1.6, 1.4, '#e04a3e'); p.px(x, y, '#ffd890'); } } });
    return { base, bits, garnish, piece: salmonSlab(22, 10, 1), cooked: salmonSlab(22, 10, 1) };
  },
  roe() { const base = bowl(26, 19, BOWL.black, 4), h = heap(20, 14, grain(['#b8301a', '#e04a20', '#f8702c', '#ff9a4c', '#ffc080'], 14), 0.08); return filled(base, h, sprite(14, 11, (p) => { p.ell(7, 5, 6, 4.5, (x, y) => ((x + y) % 3 ? '#f8702c' : '#ffc080')); p.outline('#7d2138'); })); },
  cukes() {
    const c = stick(28, 7, ['#8bba6e', '#d4e8a8', '#f0f6d0'], '#2f6b45'), l = leaf(30, 22, GREENS, 5);
    return { base: bowl(40, 27, BOWL.green, 4), bits: [{ img: l, x: 6, y: 8 }, { img: l, x: 10, y: 25 }, { img: l, x: 24, y: 28 }, { img: c, x: 36, y: 32 }, { img: c, x: 40, y: 24 }, { img: c, x: 34, y: 16 }, { img: c, x: 42, y: 9 }], piece: small(c, 24), cooked: small(c, 24) };
  },
  seaweed() { const base = bowl(22, 16, BOWL.black, 5); return filled(base, heap(16, 11, (x, y) => tone(WEED, 0.6 + Math.sin(x * 0.7 + Math.sin(y * 0.8) * 2.4) * 0.4, x, y), 0.15), leaf(14, 9, WEED, 4)); },
  beefBox: meatTray(66, 46, BOWL.white, 'beef', 5),
  porkBox: meatTray(66, 46, BOWL.white, 'pork', 4),
  marbled: meatTray(76, 40, BOWL.white, 'pork', 6),
  // 14 February: salmon bowl, takoyaki under bonito flakes, gyoza on shredded cabbage.
  sashimi() {
    const base = sprite(94, 72, (p) => { p.line(74, 24, 82, 2, R.green[2], 4); p.line(74, 24, 81, 3, R.green[4], 1); p.line(80, 28, 91, 10, R.green[1], 4); p.line(80, 28, 90, 11, R.green[3], 1); p.outline(); p.draw(bowl(42, 26, BOWL.cream, 9), 3, 9); p.ell(47, 36, 34, 19, grain(['#c4dbec', '#e6eee8', '#fffaf0'], 5)); });
    const at = [[12, 17], [32, 14], [52, 17], [16, 26], [38, 24], [58, 27], [24, 35], [46, 35]];
    const garnish = sprite(94, 72, (p) => { const r = rng(4); for (let i = 0; i < 16; i++) p.ell(57 + r() * 13, 44 + r() * 7, 2, 1.8, R.green[1 + (i % 3)]); p.ball(76, 38, 5, 4, ['#6d9a5a', '#a3c47c', '#cfe0a2'], 0.5); });
    return { base, bits: at.map(([x, y], i) => ({ img: salmonSlab(23, 11, i * 2), x, y })), garnish, piece: salmonSlab(22, 10, 1), cooked: salmonSlab(22, 10, 1) };
  },
  takoyaki() {
    const ball = sprite(24, 24, (p) => {
      p.ball(12, 13, 9, 8.5, ['#5f3420', '#8a4e28', '#b87438', '#dc9c50', '#f3c67c'], 0.5, 0.02);
      p.ell(12, 9, 7.5, 4.5, (x, y, nx, ny) => (Math.hypot(nx, ny) > 0.86 + Math.sin(x * 2) * 0.1 ? null : tone(['#3a1a14', '#5a2a1a', '#7a3c22'], 0.7 - ny * 0.3, x, y)));
      p.line(6, 9, 11, 6, '#fff2c4'); p.line(9, 12, 16, 7, '#fff2c4'); p.line(14, 12, 18, 9, '#fff2c4');
      for (const [x, y] of [[8, 5], [13, 4], [16, 7], [11, 9]]) { p.line(x, y, x + 3, y - 2, '#e8b89a'); p.px(x + 1, y, '#c9825c'); } p.px(7, 8, R.green[3]); p.px(14, 10, R.green[3]);
      p.outline();
    });
    const base = tray(92, 48, ['#3c3b50', '#5b5e74', '#747987', '#9a9fae', '#c4c8cc'], 5), c = base.getContext('2d');
    c.drawImage(heap(17, 11, grain(['#a3c47c', '#cfe0a2', '#eaf2c8', '#fbf8e0'], 7), 0.35), 54, 13);
    return { base, bits: [[8, 6], [29, 5], [50, 6], [18, 20], [40, 21]].map(([x, y]) => ({ img: ball, x, y })), piece: ball, cooked: ball };
  },
  gyoza() {
    const g = sprite(24, 32, (p) => {
      p.ell(12, 16, 10, 14, (x, y, nx, ny) => (nx < -0.62 + ny * ny * 0.4 ? null : tone(['#8a5230', '#b98048', '#dcb27a', '#f2d8a8', '#fbeccb'], 0.86 - Math.max(0, nx) * 0.75 - Math.abs(ny) * 0.12, x, y, 0.5)));
      for (let i = 0; i < 6; i++) p.line(6, 7 + i * 3.6, 10, 8 + i * 3.6, '#b98048');
      p.outline();
    });
    const base = tray(104, 50, BOWL.black, 5), r = rng(8), c = base.getContext('2d');
    c.drawImage(sprite(92, 38, (p) => { for (let i = 0; i < 260; i++) { const x = 4 + r() * 80, y = 4 + r() * 28; p.line(x, y, x + r() * 12 - 6, y + r() * 6 - 3, ['#cfe0a2', '#eaf2c8', '#fffaf0', '#a3c47c'][i % 4]); } }), 7, 6);
    return { base, bits: row([g, g, g, g], 7, 8, 22), piece: small(g, 24), cooked: small(g, 24) };
  },
  soy() { const base = bowl(20, 13, BOWL.black, 4); base.getContext('2d').drawImage(heap(15, 8, (x, y, nx, ny) => (nx + ny < -0.7 ? '#8a5a4a' : tone(['#1f1216', '#321a1a', '#4a2622'], 0.6 - ny * 0.3, x, y)), 0), 6, 5); return { base, bits: [], piece: salmonSlab(12, 6, 1), cooked: null }; },
  rolls() { const r = roll(); return { base: plate(29, 20), bits: [{ img: r, x: 9, y: 8 }, { img: r, x: 27, y: 11 }, { img: r, x: 12, y: 21 }, { img: r, x: 29, y: 24 }], piece: r, cooked: r }; },
};

/** Things that only sit on the table. */
export const DECOR = {
  sauce: (ramp, seed = 3, bits = null) => { const b = bowl(19, 14, BOWL.white, 4), h = soup(15, 10, ramp, bits && specks(bits, seed, 0.24)); return sprite(b.width, b.height, (p) => { p.draw(b, 0, 0); p.draw(h, (b.width - h.width) / 2, (b.height - h.height) / 2 - 2); }); },
  dip: (rim, ramp, bits) => { const b = bowl(25, 18, rim, 6), h = soup(18, 12, ramp, specks(bits, 11, 0.2)); return sprite(b.width, b.height, (p) => { p.draw(b, 0, 0); p.draw(h, (b.width - h.width) / 2, (b.height - h.height) / 2 - 2); }); },
  emptyBowl: (ramp = BOWL.teal) => bowl(23, 17, ramp, 7),
  jar: () => sprite(22, 34, (p) => { p.rect(5, 1, 12, 8, '#cfd0c8'); p.rect(5, 1, 12, 1, '#fffaf0'); p.each(2, 9, 18, 24, (x, y) => tone(['#17111c', '#2e1c22', '#4a2c2a'], 0.9 - x / 22, x, y)); p.rect(5, 16, 12, 9, '#fffaf0'); for (let i = 0; i < 3; i++) p.rect(7, 18 + i * 2, 8 - i * 2, 1, '#64495f'); p.outline(); }),
  crackers: (k = 1) => sprite(Math.round(58 * k), Math.round(74 * k), (p) => {
    const w = p.w, h = p.h;
    p.each(1, 1, w - 2, h - 2, (x, y) => { const e = 2 * k * Math.cos((y / h - 0.5) * 3); return x < e || x > w - 1 - e ? null : (y < 4 * k || y > h - 5 * k) ? (x % 2 ? '#ad2f3f' : '#7d2138') : tone(['#8d1f33', '#b8303a', '#d8443f', '#ea6650'], 0.72 - Math.abs(x / w - 0.35) * 0.9, x, y); });
    p.rect(w * 0.3, h * 0.12, w * 0.4, h * 0.22, '#f3bd58'); p.rect(w * 0.3 + 2, h * 0.12 + 2, w * 0.4 - 4, h * 0.22 - 4, '#ad2f3f'); p.rect(w * 0.42, h * 0.17, w * 0.16, h * 0.12, '#ffdd8a');
    p.ell(w * 0.5, h * 0.65, w * 0.36, h * 0.2, '#a9654a'); p.ell(w * 0.5, h * 0.64, w * 0.31, h * 0.165, grain(FRY, 21)); p.outline();
  }),
  spoon: () => sprite(14, 40, (p) => { p.rect(5, 1, 4, 24, '#fffaf0'); p.rect(8, 1, 1, 24, '#c4bfc8'); p.ell(7, 31, 6, 8, '#fffaf0'); p.ell(7, 31, 4, 6, '#d6d2d6'); p.outline(); }),
};

/* ---- the two bowls the food goes to ---- */
export function eatingBowl(kind, garlic) {
  const b = kind === 'striped' ? stripedBowl(33, 23) : bowl(32, 22, BOWL[kind], 7);
  if (garlic === undefined) return b;
  const h = riceHeap(27, 17, garlic); b.getContext('2d').drawImage(h, Math.round((b.width - h.width) / 2), 7);
  return b;
}
export const chopsticks = (a = '#5f3836', b = '#3f2530', len = 58) => sprite(12, len, (p) => { for (const [x, d, c] of [[2, 0, a], [8, 0, b]]) p.line(x + d, 1, 5 + (x > 5 ? 2 : -1), len - 2, c, 2); p.outline(PAL.outline); });

/* ---- grill and pots ---- */
export const grill = () => ({
  w: 156, h: 112,
  under: sprite(156, 112, (p) => {
    p.each(0, 0, 156, 112, (x, y) => ((x < 2 || x > 153) && (y < 2 || y > 109) ? null : tone(BOWL.steel.slice(1), 0.72 - (x + y) / 420 + Math.sin(y * 1.9) * 0.05, x, y)));
    p.rect(2, 1, 152, 1, '#f5f7f4'); p.rect(12, 10, 132, 92, '#23202e'); p.rect(12, 10, 132, 9, '#4a4a5c');
    for (let x = 20; x < 138; x += 7) p.rect(x, 12, 3, 5, '#17111c');
    p.outline();
  }),
  mesh: sprite(156, 112, (p) => { for (let x = 16; x < 142; x += 6) { p.rect(x, 20, 1, 80, '#b2b9c2'); p.rect(x + 1, 20, 1, 80, '#5b5e7488'); } for (let y = 22; y < 100; y += 6) { p.rect(14, y, 128, 1, '#dbe0e2'); p.rect(14, y + 1, 128, 1, '#5b5e7488'); } }),
});
export const side = (nx, ny) => nx > 0.36 * Math.sin(ny * Math.PI); // which half of the split pot
export function pot(kind) {
  const rx = 70, ry = 50, mala = kind === 'mala', rim = mala ? ['#3f2a22', '#6b4a2e', '#94713f', '#b9995a', '#e0c98c'] : BOWL.steel;
  const broth = mala ? [['#5a1016', '#8a1c1a', '#b8361f', '#dc6430'], ['#c9bca6', '#e2d8c4', '#f4eddc', '#fffaf0']] : [['#1c1412', '#2e201a', '#4a3424', '#6e5030'], ['#94783a', '#b89a4e', '#d4b868', '#ecd890']];
  return {
    w: 156, h: 122, broth,
    under: sprite(156, 122, (p) => {
      const cx = 78, cy = 56;
      if (!mala) for (const x of [0, 140]) { p.rect(x + 1, 46, 14, 20, rim[3]); for (let i = 0; i < 4; i++) p.rect(x + 3, 49 + i * 4, 10, 1, rim[1]); }
      for (let d = 8; d > 0; d--) p.ell(cx, cy + d, rx, ry, rim[1]);
      p.ell(cx, cy, rx, ry, (x, y, nx, ny) => tone(rim.slice(1), 0.65 - (nx + ny) * 0.3 + (mala ? (bayer(x * 3, y) - 0.5) * 0.3 : 0), x, y));
      if (mala) for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; if (Math.abs(Math.cos(a)) > 0.35) p.ell(cx + Math.cos(a) * 65, cy + Math.sin(a) * 45, 1.4, 1.4, '#2e2036'); }
      p.ell(cx, cy, rx - 11, ry - 9, rim[0]); p.ell(cx, cy + 1, rx - 13, ry - 11, (x, y, nx, ny) => { const s = side(nx, ny); return tone(broth[s ? 1 : 0], 0.48 - (nx + ny) * 0.16 + Math.sin(x * 0.11 + y * 0.07) * Math.sin(y * 0.21 - x * 0.05) * 0.2, x, y); });
      for (let i = -39; i <= 39; i++) { const x = cx + 0.36 * Math.sin((i / 39) * Math.PI) * 57; p.rect(x - 2, cy + 1 + i, 4, 1, rim[3]); p.rect(x - 2, cy + 1 + i, 1, 1, rim[4]); p.rect(x + 1, cy + 1 + i, 1, 1, rim[1]); }
      const r = rng(17);
      if (mala) for (let i = 0; i < 16; i++) { const a = r() * 6.3, k = Math.sqrt(r()) * 0.8, nx = Math.cos(a) * k, ny = Math.sin(a) * k; if (!side(nx - 0.15, ny)) p.line(cx + nx * 57, cy + ny * 39, cx + nx * 57 + r() * 8 - 4, cy + ny * 39 + 3, r() > 0.4 ? '#e04a3e' : '#3f1418', 2); }
      p.outline();
    }),
  };
}
