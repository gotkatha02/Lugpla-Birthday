// Evening and rain over the village: a light map that is multiplied over the picture, lit windows, and the rain itself.
import { makeCanvas, rng, bayer, hex } from '../art/draw.js';
import * as L from './layout.js';
import { seen } from './ground.js';

const W = 480, H = 270;
/** Pool of light with dithered edges, for adding to the light map. */
function pool(rx, ry, color) {
  const [c, g] = makeCanvas(rx * 2, ry * 2), im = g.createImageData(rx * 2, ry * 2), rgb = hex(color);
  for (let y = 0; y < ry * 2; y++) for (let x = 0; x < rx * 2; x++) {
    const d = Math.hypot((x + 0.5 - rx) / rx, (y + 0.5 - ry) / ry), o = (y * rx * 2 + x) * 4;
    const a = d < 1 ? Math.floor((1 - d) * (1 - d) * (1 + 2 * d) * 9 + bayer(x, y)) / 9 : 0;
    for (let i = 0; i < 3; i++) im.data[o + i] = rgb[i]; im.data[o + 3] = Math.min(255, a * 255);
  }
  g.putImageData(im, 0, 0); return c;
}
let A = null, map, m;
export function paintLight() {
  if (A) return;
  A = { street: pool(70, 46, '#c98f55'), lamp: pool(58, 42, '#d99c5c'), door: pool(40, 26, '#b87f50'), wide: pool(96, 58, '#c08a58'), us: pool(46, 34, '#5a4c4c'), water: pool(70, 60, '#2f98b0'), glow: pool(9, 9, '#ffd98a'), head: pool(16, 14, '#b98a4a') };
  [map, m] = makeCanvas(W, H);
}

/* ---- where light comes from ---- */
const r = rng(41);
// Panes of each house, and until when somebody is still up.
const WINDOWS = L.HOUSES.map((p) => ({ ...p, panes: [[18, 55, 18, 14], [68, 55, 18, 14]].map(([x, y, w, h]) => ({ x: p.x + x, y: p.y + y, w, h, bed: p.home ? 30 : r() < 0.22 ? 0 : 20.5 + r() * 4.5, up: 5 + r() * 1.5 })) }));
const LIGHTS = [
  ...L.POLES.map((o) => ({ x: o.x - 11, y: o.y - 58, fx: o.x - 8, fy: o.y + 12, art: 'street' })),
  ...L.LAMPS.map((o) => ({ x: o.x, y: o.y - 48, fx: o.x, fy: o.y, art: 'lamp' })),
  { fx: L.CAFE.x + 58, fy: L.CAFE.y + 92, art: 'wide' }, { fx: L.SALA.x, fy: L.SALA.y - 12, art: 'wide' },
  { fx: L.POOL.x + 64, fy: L.POOL.y + 76, art: 'water' }, { fx: L.CART.x, fy: L.CART.y - 8, art: 'door' },
  { fx: L.HOME.x + 27, fy: L.HOME.y + 128, art: 'wide' }, { fx: L.HOME.x + 52, fy: L.HOME.y + 64, art: 'wide' },
  { fx: L.CLOCK.x, fy: L.CLOCK.y - 34, art: 'lamp' }, { fx: L.ROUND.x, fy: L.ROUND.y, art: 'wide' },
];
const on = (pane, hour) => { const h = hour < 12 ? hour + 24 : hour; return hour >= 12 ? hour > 17.7 && h < pane.bed : h < pane.bed || (hour > pane.up && hour < 6.9); };

/** Lit windows, drawn on the ground layer so that trees and people pass in front of them. */
export function drawWindows(g, sky, v) {
  if (sky.night < 0.15) return;
  for (const p of WINDOWS) {
    if (p.home || !seen(p, v)) continue; // ours is painted lit all day
    for (const w of p.panes) if (on(w, sky.hour)) {
      g.fillStyle = '#f3bd58'; g.fillRect(w.x, w.y, w.w, w.h); g.fillStyle = '#ffdd8a'; g.fillRect(w.x + 4, w.y, w.w - 8, w.h); g.fillStyle = '#fff2c4'; g.fillRect(w.x + 4, w.y + 2, w.w - 8, 4);
      g.fillStyle = '#c9803f'; g.fillRect(w.x + (w.w >> 1), w.y, 1, w.h); g.fillRect(w.x + 3, w.y, 1, w.h); g.fillRect(w.x + w.w - 4, w.y, 1, w.h);
    }
  }
}

/** Lays evening over everything drawn so far. flash: { color, k } from fireworks. */
export function drawLight(g, t, sky, v, people, flash) {
  const [a, b, c] = sky.tint;
  if (a + b + c > 760) return;
  m.globalCompositeOperation = 'source-over'; m.globalAlpha = 1; m.fillStyle = `rgb(${a | 0},${b | 0},${c | 0})`; m.fillRect(0, 0, W, H);
  m.globalCompositeOperation = 'lighter';
  const put = (img, x, y) => { x = Math.round(x - v.x - img.width / 2); y = Math.round(y - v.y - img.height / 2); if (x < W && y < H && x + img.width > 0 && y + img.height > 0) m.drawImage(img, x, y); };
  if (flash?.k > 0.02) { m.globalAlpha = flash.k * 0.3; m.fillStyle = flash.color; m.fillRect(0, 0, W, H); }
  if (sky.lights > 0) {
    m.globalAlpha = sky.lights;
    for (const l of LIGHTS) { put(A[l.art], l.fx, l.fy); if (l.x) put(A.head, l.x, l.y); }
    m.globalAlpha = sky.night; for (const p of people) put(A.us, p.x, p.y - 14);
    if (sky.night > 0.15) for (const p of WINDOWS) if (!p.home && seen(p, v)) for (const w of p.panes) if (on(w, sky.hour)) { m.fillStyle = '#c89a60'; m.fillRect(w.x - v.x - 1, w.y - v.y - 1, w.w + 2, w.h + 2); put(A.door, w.x + w.w / 2, w.y + 10); }
  }
  g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(map, v.x, v.y); g.restore();
  if (sky.lights <= 0) return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = sky.lights * 0.55;
  for (const l of LIGHTS) if (l.x && seen({ x: l.x - 9, y: l.y - 9, w: 18, h: 18 }, v)) g.drawImage(A.glow, l.x - 9, l.y - 9);
  g.restore();
  if (sky.night > 0.6 && sky.rain < 0.3) fireflies(g, t, v);
}
const FLIES = [[L.PARK1, 14], [L.PARK2, 14], [{ x: 30, y: 80, w: 240, h: 290 }, 26], [{ x: 830, y: 1270, w: 90, h: 200 }, 10], [{ x: 40, y: 1232, w: 640, h: 50 }, 16]].flatMap(([b, n]) => Array.from({ length: n }, () => ({ x: b.x + r() * b.w, y: b.y + r() * b.h, p: r() * 6.3 })));
function fireflies(g, t, v) {
  for (const f of FLIES) {
    const k = Math.sin(t * 1.3 + f.p); if (k < 0) continue;
    const x = Math.round(f.x + Math.sin(t * 0.4 + f.p) * 14), y = Math.round(f.y + Math.sin(t * 0.7 + f.p * 2) * 8);
    if (x < v.x || y < v.y || x > v.x + W || y > v.y + H) continue;
    g.fillStyle = 'rgba(214,240,120,.3)'; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = k > 0.6 ? '#fbffd0' : '#d8ee7c'; g.fillRect(x, y, 1, 1);
  }
}

/* ---- rain ---- */
const PUDDLES = [];
for (const y of L.LANES) for (let i = 0; i < 9; i++) { const x = 90 + r() * 1270; if (y < 1400 || x < 760) PUDDLES.push({ x: Math.round(x), y: Math.round(y + (r() - 0.5) * 26), rx: 9 + r() * 13, ry: 2 + r() * 2.5 }); }
for (let y = 90; y < 1480; y += 62) PUDDLES.push({ x: Math.round(L.mainX(y) + (r() - 0.5) * 46), y, rx: 8 + r() * 10, ry: 2 + r() * 2.5 });
export function drawPuddles(g, t, sky, v) {
  if (sky.rain < 0.05) return;
  for (const p of PUDDLES) {
    const rx = p.rx * Math.min(1, sky.rain * 1.5), ry = p.ry;
    if (Math.hypot(p.x - L.ROUND.x, p.y - L.ROUND.y) < 44 || !seen({ x: p.x - rx, y: p.y - ry, w: rx * 2, h: ry * 2 }, v)) continue;
    for (let j = -Math.ceil(ry); j <= ry; j++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + 0.5)) ** 2))); g.fillStyle = j < 0 ? '#7f8ca0' : '#93a5b5'; g.fillRect(p.x - w, p.y + j, w * 2, 1); }
    const k = (t * 0.9 + p.x * 0.13) % 1, w = Math.round(k * rx * 0.7); g.fillStyle = '#d3e2ea'; g.fillRect(p.x - w, p.y, 2, 1); g.fillRect(p.x + w - 1, p.y, 2, 1); if (w > 2) g.fillRect(p.x - (w >> 1), p.y - 1, w, 1);
  }
}
/** Falling drops, and a small splash where each one lands. */
export function drawRain(g, t, sky, v) {
  const n = Math.round(sky.rain * 240);
  for (let i = 0; i < n; i++) {
    const a = (i * 0.618034) % 1, b = (i * 0.754877) % 1, life = t * (1.5 + b * 0.5) + a * 7, k = life % 1, turn = Math.floor(life);
    const gx = ((i * 137 + turn * 211) % 1440 - v.x * 1 % 480 + 1920) % 480, gy = ((i * 71 + turn * 97) % 1080 - v.y % 270 + 1350) % 270;
    if (k < 0.8) { const up = (0.8 - k) * 300; g.fillStyle = i % 3 ? 'rgba(196,219,236,.6)' : 'rgba(232,242,248,.75)'; const x = Math.round(v.x + gx + up * 0.16), y = Math.round(v.y + gy - up); g.fillRect(x, y - 7, 1, 4); g.fillRect(x - 1, y - 3, 1, 4); }
    else { const s = k < 0.9 ? 1 : 3; g.fillStyle = 'rgba(226,238,245,.75)'; const x = Math.round(v.x + gx), y = Math.round(v.y + gy); g.fillRect(x - s, y - (s > 1 ? 1 : 0), 1, 1); g.fillRect(x + s, y - (s > 1 ? 1 : 0), 1, 1); if (s === 1) g.fillRect(x, y, 1, 1); }
  }
}

const UMBRELLA = { partner: ['#9c3f5a', '#e88b92', '#f6b5b0', '#fdd9cf'], me: ['#283562', '#5b7bb0', '#8cabd3', '#c4dbec'] }, INK = '#2e2036';
/** Umbrella over somebody standing at (x, y). */
export function umbrella(g, who, x, y) {
  const c = UMBRELLA[who] || UMBRELLA.me, top = y - 53;
  g.fillStyle = INK; g.fillRect(x, top - 3, 1, 4); g.fillRect(x + 11, top + 14, 1, 17);
  for (let j = 0; j < 14; j++) {
    const w = Math.round(18 * Math.sqrt(1 - ((13 - j) / 14) ** 2)) + 1;
    g.fillStyle = INK; g.fillRect(x - w - 1, top + j, w * 2 + 3, 1);
    for (let i = -w; i <= w; i++) { const u = Math.abs(i) / (w + 0.5), rib = Math.abs(u - 0.4) < 0.05; g.fillStyle = rib ? c[0] : i < -w * 0.4 ? c[3] : i < w * 0.4 ? c[2] : c[1]; if (j === 13 && Math.round(Math.abs(i)) % 9 === 4) continue; g.fillRect(x + i, top + j, 1, 1); }
  }
  g.fillStyle = INK; g.fillRect(x - 19, top + 14, 39, 1);
}
