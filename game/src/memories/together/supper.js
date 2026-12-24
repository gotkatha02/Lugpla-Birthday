// The rice porridge supper of 1 December: dishes for the shared table scene.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, rng, tone, clamp } from '../birthday/px.js';

const PORRIDGE = ['#cfc8b8', '#e6e0d0', '#f5f0e2', '#fffdf4'];
const EGG = ['#b8702c', '#d99236', '#efb44c', '#fbd276', '#ffe9ac'];
const MINCE = ['#3a2224', '#573430', '#75493c', '#94624c', '#b98864'];
const CHICKEN = ['#7a4a30', '#a06a42', '#c48e5c', '#e2b884'];
const LEAF = ['#3f5a2c', '#5f7c38', '#8aa04a', '#b8c46e'];

// A round dish with a decorated rim. rim(angle, d, x, y) may give a colour.
const dish = (rx, ry, depth, ramp, rim, inside) => sprite(rx * 2 + 4, ry * 2 + depth + 4, (p) => {
  const cx = rx + 2, cy = ry + 2;
  for (let d = depth; d > 0; d--) p.ell(cx, cy + d, rx - d * 0.7, ry - d * 0.35, (x, y, nx) => tone(ramp.slice(0, 4), 0.6 - nx * 0.35 - d * 0.04, x, y));
  p.ell(cx, cy, rx, ry, (x, y, nx, ny) => { const d = Math.hypot(nx, ny); if (d > 0.95) return ramp[4]; if (d > 0.7) return rim(Math.atan2(ny, nx), d, x, y) || ramp[3]; return d > 0.67 ? ramp[1] : inside?.(x, y, nx, ny) || tone(ramp, 0.66 + (nx + ny) * 0.14, x, y); });
  p.outline();
});
const WHITE = ['#9a94a4', '#c9c4c8', '#e6e2e0', '#f7f4ee', '#fffdf8'];
const BLUE = ['#1b2558', '#283a80', '#3d57a8', '#6f8acc', '#b4c4ea'];

const lump = (w, h, ramp, seed) => sprite(w + 2, h + 2, (p) => { const r = rng(seed); p.ball(w / 2 + 1, h / 2 + 1, w / 2, h / 2, ramp, 0.6); for (let i = 0; i < w * h * 0.12; i++) p.px(3 + r() * (w - 4), 3 + r() * (h - 4), ramp[(r() * ramp.length) | 0]); p.outline(); });
const herb = (p, x, y) => { p.rect(x, y, 3, 1, R.green[3]); p.px(x + 1, y - 1, R.green[4]); p.px(x + 1, y + 1, R.green[2]); };

function porridge() {
  const base = dish(50, 34, 8, ['#a89c86', '#d2c6ae', '#ebe2cc', '#f8f2e2', '#fffdf4'], (a, d, x, y) => {
    if (d < 0.75 || d > 0.92) return '#3d4a78';
    const k = ((a + 6.283) / 6.283 * 6) % 1; // little red flowers with leaves
    return k < 0.07 ? R.red[3] : k < 0.1 ? R.gold[4] : k < 0.15 ? R.red[2] : k < 0.24 && (x + y) % 2 ? R.green[2] : null;
  });
  const fill = sprite(72, 50, (p) => {
    const r = rng(8), n = Array.from({ length: 1013 }, () => r());
    p.ell(36, 25, 33, 22, (x, y, nx, ny) => { const v = n[(((x / 2) | 0) * 37 + ((y / 2) | 0) * 91) % 1013]; return v > 0.86 ? '#ffffff' : tone(PORRIDGE, 0.66 - (nx + ny) * 0.1 + (v - 0.5) * 0.42, x, y); });
    for (let i = 0; i < 9; i++) { const x = 12 + r() * 44, y = 10 + r() * 26; p.curve(x, y, x + 4, y - 3, x + 9, y, '#ffffff'); }
    for (let i = 0; i < 6; i++) herb(p, 16 + r() * 40, 10 + r() * 28);
  });
  const spoonful = sprite(26, 17, (p) => { p.ell(13, 9, 11, 6, R.steel[2]); p.ell(13, 8, 11, 6, R.steel[4]); p.ell(13, 7, 9, 5, (x, y) => tone(PORRIDGE, 0.8 - y / 30, x, y)); herb(p, 12, 6); p.outline(); });
  return { base, bits: [{ img: fill, x: 16, y: 11 }], piece: spoonful, cooked: spoonful };
}
function omelette() {
  const base = dish(47, 32, 3, WHITE, (a, d, x, y) => { const w = Math.sin(a * 22) * 0.05; return d > 0.9 || d < 0.73 ? BLUE[0] : d + w > 0.82 ? BLUE[1] : Math.sin(a * 22 + d * 30) > 0.5 ? BLUE[4] : BLUE[2]; }, (x, y, nx, ny) => (Math.sin(nx * 14) * Math.sin(ny * 11) > 0.7 ? '#d6d2da' : null));
  const egg = (w, h, seed) => sprite(w + 4, h + 4, (p) => {
    p.ell(w / 2 + 2, h / 2 + 2, w / 2, h / 2, (x, y, nx, ny) => {
      const a = Math.atan2(ny, nx), d = Math.hypot(nx, ny); if (d > 0.9 + Math.sin(a * 7 + seed) * 0.05 + Math.sin(a * 15 + seed * 2) * 0.04) return null;
      return tone(EGG, 0.62 - ny * 0.16 + Math.sin(x * 0.32 + Math.sin(y * 0.4 + seed) * 2.2) * Math.sin(y * 0.36 - x * 0.12) * 0.34 - (d > 0.8 ? 0.22 : 0), x, y, 0.6);
    });
    p.outline();
  });
  return { base, bits: [{ img: egg(36, 32, 1), x: 14, y: 16 }, { img: egg(38, 31, 4), x: 40, y: 17 }], piece: egg(20, 14, 2), cooked: egg(20, 14, 2) };
}
const mince = () => {
  const base = dish(40, 28, 3, ['#a89aa8', '#d2c6cc', '#eee6e4', '#fbf6f0', '#fffdf8'], (a, d, x, y) => { const k = ((a + 6.283) / 6.283 * 5) % 1; return k < 0.3 ? ['#a08ac8', '#c4b2e2'][(x + y) & 1] : k < 0.42 ? R.green[4] : k < 0.52 ? '#f3b0b4' : null; });
  const heap = (w, h, seed) => sprite(w + 4, h + 4, (p) => {
    const r = rng(seed); p.ell(w / 2 + 2, h / 2 + 2, w / 2 - 2, h / 2 - 2, MINCE[0]);
    const g = Array.from({ length: Math.round(w * h * 0.13) }, () => { const a = r() * 6.28, d = Math.sqrt(r()); return [w / 2 + 2 + Math.cos(a) * d * (w / 2 - 2), h / 2 + 2 + Math.sin(a) * d * (h / 2 - 2), r()]; }).sort((a, b) => a[1] - b[1]);
    for (const [x, y, k] of g) p.ball(x, y, 1.6 + k, 1.4 + k * 0.7, MINCE, 0.6, (k - 0.5) * 0.4);
    for (let i = 0; i < w / 9; i++) herb(p, w * 0.25 + r() * w * 0.5, h * 0.3 + r() * h * 0.4); p.outline();
  });
  return { base, bits: [{ img: heap(28, 28, 5), x: 14, y: 14 }, { img: heap(30, 26, 9), x: 34, y: 16 }], piece: heap(18, 13, 3), cooked: heap(18, 13, 3) };
};
const soup = (ramp) => (x, y, nx, ny) => tone(ramp, 0.55 - (nx + ny) * 0.2 + Math.sin(x * 0.5 + Math.sin(y * 0.6) * 2) * 0.12, x, y);
const cabbage = (seed, ramp = LEAF) => sprite(20, 14, (p) => { p.ell(10, 7, 9, 6, (x, y, nx, ny) => { const a = Math.atan2(ny, nx); return Math.hypot(nx, ny) > 0.86 + Math.sin(a * 6 + seed) * 0.12 ? null : tone(ramp, 0.6 - ny * 0.3 + Math.sin(x * 0.9 + seed) * 0.24, x, y); }); p.curve(3, 9, 9, 5, 17, 6, ramp[3]); p.outline(); });
const stew = () => {
  const base = dish(42, 29, 7, ['#8d9a8e', '#bccabc', '#dfe6d8', '#f2f2e4', '#fdfcf2'], (a, d, x, y) => { const k = ((a + 6.283) / 6.283 * 8) % 1; return d > 0.9 || d < 0.74 ? '#2f6a5c' : k < 0.16 ? '#b8452e' : k < 0.22 ? R.gold[4] : (x + y) % 3 ? '#5f9a84' : null; }, soup(['#8a5a26', '#ab7a34', '#c89a4c', '#dcb868']));
  const c = lump(17, 13, CHICKEN, 3), l = cabbage(1);
  return { base, bits: [{ img: c, x: 19, y: 13 }, { img: cabbage(2), x: 34, y: 14 }, { img: lump(18, 13, CHICKEN, 8), x: 47, y: 20 }, { img: l, x: 22, y: 26 }, { img: lump(15, 12, CHICKEN, 6), x: 38, y: 29 }], piece: c, cooked: c };
};
const greens = () => {
  const base = dish(41, 28, 3, WHITE, (a) => { const k = ((a + 6.283) / 6.283 * 14) % 1; return k > 0.3 && k < 0.6 ? '#a8d08a' : null; }, soup(['#a88448', '#c8a868', '#e0cc98']));
  const G = ['#2f6a34', '#4a8c3c', '#76b04c', '#aed470'], l = cabbage(3, G), m = lump(15, 11, ['#a88062', '#cca688', '#e8ccb0', '#f6e4d0'], 4);
  const red = sprite(10, 5, (p) => { p.line(1, 3, 8, 1, R.red[3], 2); p.outline(); });
  return { base, bits: [{ img: m, x: 18, y: 14 }, { img: l, x: 31, y: 11 }, { img: cabbage(5, G), x: 45, y: 18 }, { img: lump(16, 11, ['#a88062', '#cca688', '#e8ccb0', '#f6e4d0'], 7), x: 36, y: 28 }, { img: cabbage(7, G), x: 17, y: 25 }, { img: red, x: 33, y: 23 }, { img: red, x: 52, y: 14 }], piece: l, cooked: l };
};
export const SUPPER = { porridge, omelette, mince, stew, greens };

/** The five dishes laid out at room size, 72x44, shrunk from the big ones. */
export const supperTray = () => sprite(76, 46, (p) => {
  const mini = (make, w) => {
    const d = make(), k = w / d.base.width, h = Math.round(d.base.height * k * 0.86);
    return sprite(w + 2, h + 2, (q) => {
      const full = sprite(d.base.width, d.base.height, (f) => { f.draw(d.base, 0, 0); for (const b of d.bits) f.draw(b.img, b.x, b.y); });
      q.ctx.imageSmoothingEnabled = true; q.ctx.imageSmoothingQuality = 'high'; q.ctx.drawImage(full, 1, 1, w, h);
      const im = q.ctx.getImageData(0, 0, w + 2, h + 2); for (let i = 3; i < im.data.length; i += 4) im.data[i] = im.data[i] > 120 ? 255 : 0; q.ctx.putImageData(im, 0, 0); q.outline(PAL.outline);
    });
  };
  for (const [m, w, x, y] of [[stew, 26, 0, 4], [greens, 25, 25, 1], [omelette, 27, 48, 6], [mince, 26, 6, 22], [porridge, 33, 36, 19]]) { const i = mini(m, w); p.ctx.fillStyle = PAL.shadow; p.ctx.fillRect(x + 3, y + i.height - 1, i.width - 5, 2); p.draw(i, x, y); }
});
