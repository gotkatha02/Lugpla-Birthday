// The ground of the village: roads, kerbs, paving, grass and water, painted once into tiles.
import { RAMP as R } from '../art/palette.js';
import { makeCanvas, rng, bayer, hex } from '../art/draw.js';
import * as L from './layout.js';

export const ROAD = ['#857a80', '#978c8d', '#a79d9a', '#b6aca5', '#c5bcb1', '#d5ccbf'];
export const GRASS = ['#3f7a4b', '#4f8d50', '#639e57', '#7bb061', '#95c16d', '#b1d27e'];
const PAVE = ['#8a5f56', '#a87462', '#bd8870', '#cd9b80', '#dbb093'];
const WATER = ['#24515a', '#2d6167', '#397374', '#4b8881', '#68a394'];
const POOL = ['#3f97b8', '#57b0ca', '#74c6d8', '#9adbe4', '#c9f0f0'];
const STONE = ['#a59a98', '#c2b8b0', '#d8cfc4', '#e8e0d4', '#f5efe4'];
const FIELD = ['#4c7d43', '#66964a', '#84ad54', '#a4c162', '#c4d47a'];

const pack = (ramp) => Uint32Array.from(ramp, (c) => { const [r, g, b] = hex(c); return (255 << 24 | b << 16 | g << 8 | r) >>> 0; });

// Smooth noise from a small table, 0 to 1.
const NOISE = (() => { const r = rng(77); return Float32Array.from({ length: 4096 }, r); })();
function noise(x, y, size) {
  const u = x / size, v = y / size, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j;
  const at = (p, q) => NOISE[((q & 63) << 6) | (p & 63)], s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b);
  return (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t;
}
const inside = (r, x, y) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
// Rounded corners where two roads meet.
const join = (a, b, k = 26) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4; };

/** Distance to the nearest road edge; negative on the road. */
function roadDistance(x, y, main, lane) {
  let d = Math.abs(x - main) - L.MAIN_R;
  if (y >= L.CANAL.y - 26 && y < L.CANAL.y + L.CANAL.h + 24) return d;
  const [x0, x1] = L.LANE_X[lane];
  d = join(d, Math.max(Math.abs(y - L.LANES[lane]) - L.LANE_R, x0 - x, x - x1));
  return join(d, Math.hypot(x - L.ROUND.x, y - L.ROUND.y) - L.ROUND.r);
}

// Winding footpath through each park.
const parkPath = (p, x, y) => Math.abs(y - (p.y + p.h * 0.62 + Math.sin((x - p.x) * 0.022) * 22)) < 7;

function brick(P, x, y, shade) {
  const u = ((x % 12) + 12) % 12, v = ((y % 12) + 12) % 12, c = Math.min(u, 12 - u) + Math.min(v, 12 - v);
  if (c === 3 || (c > 3 && (u === 0 || v === 0))) return P[0];
  const n = NOISE[((Math.floor(y / 12) * 31 + Math.floor(x / 12) * 7 + (c < 3 ? 13 : 0)) & 4095)];
  return P[Math.max(1, Math.min(4, Math.floor(1.2 + n * 1.6 + shade + (v === 1 || u === 1 ? 0.6 : 0) + (bayer(x, y) - 0.5) * 0.6)))];
}

function terrain(x0, y0, w, h) {
  const [c, g] = makeCanvas(w, h), im = g.createImageData(w, h), out = new Uint32Array(im.data.buffer);
  const road = pack(ROAD), grass = pack(GRASS), pave = pack(PAVE), water = pack(WATER), pool = pack(POOL), stone = pack(STONE), field = pack(FIELD);
  const pick = (P, v, x, y, soft = 0.9) => P[Math.max(0, Math.min(P.length - 1, Math.floor(v * P.length + (bayer(x, y) - 0.5) * soft)))];
  const { CANAL, BRIDGE, POND, POOL: PL } = L;
  for (let y = y0; y < y0 + h; y++) {
    const main = L.mainX(y);
    let lane = 0;
    for (let i = 1; i < L.LANES.length; i++) if (Math.abs(y - L.LANES[i]) < Math.abs(y - L.LANES[lane])) lane = i;
    for (let x = x0; x < x0 + w; x++) {
      const big = noise(x, y, 46), mid = noise(x + 500, y, 13), fine = NOISE[(x * 131 + y * 977) & 4095];
      const d = roadDistance(x, y, main, lane), overCanal = y >= CANAL.y && y < CANAL.y + CANAL.h;
      const isle = Math.hypot(x - L.ROUND.x, y - L.ROUND.y);
      let v;
      if (overCanal && !(x >= BRIDGE.x && x < BRIDGE.x + BRIDGE.w)) {
        const k = y - CANAL.y;
        if (k < 14) v = k < 2 ? stone[4] : (k === 7 || (x + (k > 7 ? 14 : 0)) % 28 === 0) ? stone[0] : pick(stone, 0.55 - k * 0.025 + mid * 0.2, x, y); // wall
        else v = pick(water, 0.18 + (k - 14) * 0.007 + noise(x * 0.5, y * 2, 14) * 0.42, x, y, 1.1);
        if (k === 14 || k === 15) v = water[0];
      } else if (isle < L.ROUND.island) {
        v = isle > L.ROUND.island - 3 ? stone[isle > L.ROUND.island - 1.4 ? 1 : 4] : pick(grass, 0.45 + mid * 0.4, x, y);
      } else if (d < 0) {
        // Ribbed concrete, poured in slabs.
        const along = Math.abs(x - main) < L.MAIN_R && !(Math.abs(y - L.LANES[lane]) < L.LANE_R && Math.abs(x - main) > L.MAIN_R - 6);
        const s = along ? y : x, t = along ? x - Math.round(main) : y - L.LANES[lane];
        const joint = s % 56 === 0 || t === 0;
        const rib = (s % 3 === 0 && fine > 0.25 ? -0.09 : 0) + (fine > 0.985 ? 0.2 : fine < 0.012 ? -0.25 : 0);
        v = joint && isle > L.ROUND.r ? road[0] : pick(road, 0.6 + (big - 0.5) * 0.3 + (mid - 0.5) * 0.22 + rib - (d > -5 ? 0.12 : 0), x, y);
      } else if (d < 3) v = d < 1.6 ? stone[1] : stone[3];
      else if (inside(PL, x, y)) {
        const e = Math.min(x - PL.x, PL.x + PL.w - 1 - x, y - PL.y, PL.y + PL.h - 1 - y);
        if (e < 14 || y < PL.y + 34) v = (x % 14 === 0 || y % 14 === 0) ? stone[1] : pick(stone, 0.72 + mid * 0.2, x, y);
        else if (e < 17) v = stone[4];
        else if (y < PL.y + 42) v = pool[y % 4 && (x >> 2) % 2 ? 1 : 0];
        else v = pick(pool, 0.35 + noise(x, y * 1.6, 9) * 0.4, x, y);
      } else if (inside(L.CAFE, x, y - 34)) {
        const a = Math.floor(x / 9) + Math.floor(y / 9); v = (x % 9 === 0 || y % 9 === 0) ? stone[0] : a % 2 ? stone[3] : pave[4];
      } else if (inside({ ...L.WORKSHOP, h: 134 }, x, y)) {
        const crack = Math.abs(noise(x, y, 22) - 0.5) < 0.012; v = crack ? road[0] : pick(road, 0.42 + (big - 0.5) * 0.4 + mid * 0.25, x, y);
      } else if (L.PATHS.some((p) => inside(p, x, y))) v = brick(pave, x, y, (big - 0.5) * 1.6);
      else if (inside(POND, x, y)) {
        if (y < 250) {
          const e = Math.min(POND.x + POND.w - x, 250 - y, y - 60) + mid * 9;
          v = e < 9 ? pick(grass, 0.2 + mid * 0.3, x, y) : pick(water, 0.3 + noise(x, y * 2, 16) * 0.5 + (y - 62) * 0.0008, x, y, 1.1);
        } else { const k = (y - 250) % 9; v = pick(field, 0.35 + big * 0.4 + (k < 2 ? -0.28 : k < 5 ? 0.16 : 0) + (fine - 0.5) * 0.25, x, y); }
      } else if (d < 12 || (parkPath(L.PARK1, x, y) && inside(L.PARK1, x, y)) || (parkPath(L.PARK2, x, y) && inside(L.PARK2, x, y))) v = brick(pave, x, y, (big - 0.5) * 1.6);
      else {
        const shade = L.WOODS.some((p) => inside(p, x, y)) ? -0.3 : 0;
        v = d < 13 ? grass[0] : pick(grass, 0.5 + (big - 0.5) * 0.55 + (mid - 0.5) * 0.35 + shade, x, y, 1.2);
      }
      out[(y - y0) * w + x - x0] = v;
    }
  }
  g.putImageData(im, 0, 0);
  return [c, g];
}

// Tufts, small flowers and fallen leaves, only where they belong.
function litter(g, x0, y0, w, h) {
  const r = rng(9), open = (x, y) => {
    if (y < 64 || y > 1508 || L.PATHS.some((p) => inside(p, x, y))) return 'no';
    let lane = 0; for (let i = 1; i < L.LANES.length; i++) if (Math.abs(y - L.LANES[i]) < Math.abs(y - L.LANES[lane])) lane = i;
    if (inside({ ...L.WORKSHOP, h: 134 }, x, y)) return 'no';
    if (y > 1066 && y < 1316 && !(y < 1198 && x > 860)) return 'no';
    const d = roadDistance(x, y, L.mainX(y), lane);
    return d < 0 ? 'road' : d < 18 ? 'no' : 'grass';
  };
  for (let i = 0; i < 5200; i++) {
    const x = Math.floor(r() * L.W), y = Math.floor(r() * L.H), k = r(), c = r();
    if (x < x0 - 8 || y < y0 - 8 || x > x0 + w + 8 || y > y0 + h + 8) continue;
    const at = open(x, y);
    if (at === 'road') { if (k < 0.16) { g.fillStyle = ['#c98f60', '#d9963f', '#8bba6e', '#ab7354'][Math.floor(c * 4)]; g.fillRect(x, y, 2, 1); if (c > 0.5) g.fillRect(x + 1, y + 1, 2, 1); } continue; }
    if (at !== 'grass') continue;
    if (k < 0.7) { g.fillStyle = GRASS[c > 0.5 ? 5 : 4]; g.fillRect(x, y - 2, 1, 3); g.fillRect(x + 2, y - 3, 1, 4); g.fillRect(x + 4, y - 1, 1, 2); g.fillStyle = GRASS[0]; g.fillRect(x - 1, y + 1, 6, 1); }
    else if (k < 0.8) { g.fillStyle = PAL_FLOWERS[Math.floor(c * 4)]; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); g.fillStyle = '#ffdd8a'; g.fillRect(x, y, 1, 1); }
  }
}
const PAL_FLOWERS = ['#fffaf0', '#f6b5b0', '#ffdd8a', '#b9c0e8'];

// Lotus on the big pond by the first lane and in the park.
function lotus(g, x, y, w, h, n, seed) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const a = r() * 6.28, k = Math.sqrt(r()), px = Math.round(x + w / 2 + Math.cos(a) * k * w / 2), py = Math.round(y + h / 2 + Math.sin(a) * k * h / 2), s = 3 + Math.floor(r() * 3);
    g.fillStyle = WATER[0]; g.fillRect(px - s, py + 1, s * 2 + 1, 2);
    g.fillStyle = R.green[3]; g.fillRect(px - s, py, s * 2, 2); g.fillRect(px - s + 1, py - 1, s * 2 - 2, 1); g.fillStyle = R.green[4]; g.fillRect(px - s + 1, py - 1, s, 1);
    if (r() > 0.68) { g.fillStyle = R.rose[3]; g.fillRect(px - 2, py - 4, 5, 3); g.fillStyle = R.rose[5]; g.fillRect(px - 1, py - 5, 3, 3); g.fillStyle = R.gold[4]; g.fillRect(px, py - 3, 1, 1); }
  }
}

function lilyPond(g) {
  const { x, y, w, h } = L.LILY, cx = x + w / 2, cy = y + h / 2;
  const oval = (rx, ry, c, oy = 0) => { g.fillStyle = c; for (let j = -ry; j <= ry; j++) { const k = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry)))); g.fillRect(cx - k, cy + j + oy, k * 2, 1); } };
  oval(w / 2 + 2, h / 2 + 2, STONE[0], 1); oval(w / 2 + 2, h / 2 + 1, STONE[3]); oval(w / 2 - 3, h / 2 - 4, WATER[0]); oval(w / 2 - 4, h / 2 - 6, WATER[2], 2);
  lotus(g, x + 14, y + 12, w - 28, h - 22, 13, 5);
}

const T = 720, TH = 768; // four tiles, each small enough for a phone
/** Paints the ground, then hands every tile to `more` for things that never move. */
export async function paintGround(more) {
  const tiles = [];
  for (let y = 0; y < L.H; y += TH) for (let x = 0; x < L.W; x += T) {
    const [c, g] = terrain(x, y, T, TH);
    g.translate(-x, -y);
    lotus(g, 30, 74, 240, 160, 90, 3); lilyPond(g); litter(g, x, y, T, TH); more(g, { x, y, w: T, h: TH });
    tiles.push({ x, y, w: T, h: TH, c });
    await new Promise((done) => setTimeout(done)); // let the screen breathe between tiles
  }
  return tiles;
}

export const seen = (o, v) => o.x < v.x + v.w && o.x + o.w > v.x && o.y < v.y + v.h && o.y + o.h > v.y;
export function drawGround(g, tiles, v) {
  for (const t of tiles) {
    const x = Math.max(t.x, v.x), y = Math.max(t.y, v.y), w = Math.min(t.x + t.w, v.x + v.w) - x, h = Math.min(t.y + t.h, v.y + v.h) - y;
    if (w > 0 && h > 0) g.drawImage(t.c, x - t.x, y - t.y, w, h, x, y, w, h);
  }
}

/** Glints that drift on the water. */
export function drawWater(g, t, v) {
  const { CANAL, BRIDGE, POOL: P, LILY } = L;
  const glint = (box, n, c, seed) => {
    if (!seen(box, v)) return;
    g.fillStyle = c;
    for (let i = 0; i < n; i++) {
      const a = NOISE[(i * 3 + seed) & 4095], b = NOISE[(i * 7 + seed + 1) & 4095], ph = (t * 0.35 + a * 5 + b * 3) % 1, s = Math.round(Math.sin(ph * 3.14) * 7);
      if (s < 2) continue;
      const x = Math.round(box.x + 6 + ((a * box.w + t * 3 * (b - 0.3)) % (box.w - 16) + box.w - 16) % (box.w - 16)), y = Math.round(box.y + 2 + b * (box.h - 4));
      if (x < v.x - 8 || x > v.x + v.w) continue;
      g.fillRect(x, y, s, 1);
    }
  };
  glint({ x: 0, y: CANAL.y + 18, w: BRIDGE.x - 6, h: CANAL.h - 20 }, 120, '#9ed0bd', 11);
  glint({ x: BRIDGE.x + BRIDGE.w + 6, y: CANAL.y + 18, w: L.W - BRIDGE.x - BRIDGE.w - 6, h: 14 }, 40, '#9ed0bd', 211);
  glint({ x: P.x + 18, y: P.y + 44, w: P.w - 36, h: P.h - 62 }, 34, '#e9fbf8', 311);
  glint({ x: LILY.x + 14, y: LILY.y + 12, w: LILY.w - 28, h: LILY.h - 20 }, 8, '#9ed0bd', 411);
  glint({ x: 28, y: 76, w: 240, h: 160 }, 50, '#9ed0bd', 511);
}
