// Birthday sprites, painted in code from the shared palette.
import { RAMP, PAL } from '../../art/palette.js';
import { Pix, sprite, tone, rng, lerp, clamp } from './px.js';

const R = RAMP;
export const LILAC = ['#6a4a78', '#9470a4', '#c29ccb', '#e3c5e6', '#f6e6f5'];
export const PEACH = ['#a4563f', '#d18157', '#f0a877', '#fcc99b', '#ffe3bd'];
export const PINK = ['#93425e', '#c8657f', '#ee93a4', '#fab9c1', '#ffdadb'];
export const BARK = ['#2b1a1c', '#4a3122', '#6b4a33', '#8e6746', '#b88f5f'];
export const BLOOMS = [
  PINK, R.gold.slice(1), R.peri, ['#8f3b34', '#cc5f48', '#f08a64', '#ffb38c', '#ffd8b4'], R.teal.slice(1), LILAC,
];

/* ---------- cake ---------- */

// One round cake tier. (cx, top) is the centre of its top ellipse.
function tier(p, cx, top, rx, ry, h, ramp, seed, u) {
  const rand = rng(seed), edge = x => top + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  // side
  p.each(cx - rx, top, rx * 2 + 1, h + ry + 1, (x, y) => {
    const n = (x - cx) / rx;
    if (Math.abs(n) > 1 || y < edge(x) || y > edge(x) + h) return null;
    let l = 0.86 - Math.pow(Math.abs(n + 0.32), 1.7) * 0.62;
    if (y > edge(x) + h - 2 * u) l -= 0.2;
    return tone(ramp, l, x, y, 0.5);
  });
  // frosting drips
  const drips = [];
  for (let x = -rx; x < rx;) { const w = (4 + rand() * 3) * u; drips.push([x + w / 2, w / 2, (3 + rand() * 8) * u]); x += w; }
  const depth = x => {
    let d = 2 * u;
    for (const [c, w, l] of drips) { const k = Math.abs(x - cx - c) / w; if (k < 1) d = Math.max(d, 2 * u + l * Math.sqrt(1 - k * k)); }
    return d;
  };
  p.each(cx - rx, top, rx * 2 + 1, h + ry, (x, y) => {
    const n = (x - cx) / rx;
    if (Math.abs(n) > 1) return null;
    const e = edge(x), d = depth(x);
    if (y < e || y > e + d + 1) return null;
    if (y > e + d) return tone(ramp, 0.3 - Math.abs(n) * 0.2, x, y, 0);       // drip shadow
    return tone(R.cream, 0.98 - Math.pow(Math.abs(n + 0.3), 1.6) * 0.55 - (y > e + d - 1.5 * u ? 0.16 : 0), x, y, 0.4);
  });
  // top surface
  p.ell(cx, top, rx, ry, (x, y, nx, ny) => tone(R.cream, 0.92 - (nx * nx + ny * ny > 0.86 ? 0.2 : 0) - nx * 0.1 + ny * 0.05, x, y, 0.5));
  return edge;
}

function strawberry(p, x, y, r) {
  p.ball(x, y, r, r * 1.15, R.red.slice(1), 0.3);
  if (r > 2.5) for (const [a, b] of [[-1, 1], [1, 0], [0, 2], [2, 2], [-2, 0]]) p.px(x + a, y + b, R.gold[4]);
  p.rect(x - 1, y - r - 1, 3, 1, R.green[3]);
  p.px(x, y - r - 2, R.green[2]);
}

function cream(p, x, y, r) {
  p.ball(x, y, r, r * 0.8, R.cream, 0.3);
  if (r >= 3) { p.ball(x, y - r * 0.7, r * 0.6, r * 0.55, R.cream, 0.3); p.px(x, y - r * 1.4, PAL.white); }
}

function heart(p, x, y, c, hi) {
  p.map(['ab.bb', 'bbbbb', '.bbb.', '..b..'], { a: hi, b: c }, Math.round(x) - 2, Math.round(y) - 1);
}

function stand(p, cx, y, rx, ry, foot) {
  p.each(cx - rx, y, rx * 2 + 1, ry + foot + 4, (x, yy) => {
    const n = (x - cx) / rx;
    if (Math.abs(n) > 1) return null;
    const e = y + ry * Math.sqrt(1 - n * n);
    return yy >= e && yy <= e + 3 ? tone(R.peri, 0.9 - Math.abs(n + 0.3) * 0.6 - (yy > e + 2 ? 0.2 : 0), x, yy, 0.3) : null;
  });
  p.ell(cx, y, rx, ry, (x, yy, nx, ny) => tone(R.peri, 0.95 - (nx * nx + ny * ny > 0.88 ? 0 : 0.18) - nx * 0.12, x, yy, 0.4));
}

export const CAKE = { w: 210, h: 142, cx: 105, top: 40 };
// Where each of the seven candles stands on the big cake (relative to the sprite).
export const CANDLES = [[-36, 0], [-24, 5], [-12, -5], [0, 6], [12, -5], [24, 5], [36, 0]]
  .map(([x, y], i) => ({ x: CAKE.cx + x, y: CAKE.top + y, h: 27 + (i % 3) * 3 }));

export const bigCake = () => sprite(CAKE.w, CAKE.h, p => {
  const cx = CAKE.cx;
  // foot of the stand
  p.each(cx - 30, 122, 61, 17, (x, y) => {
    const k = (y - 122) / 16, w = 9 + 20 * k * k * k;
    return Math.abs(x - cx) <= w ? tone(R.peri, 0.82 - Math.abs((x - cx) / w + 0.3) * 0.55, x, y, 0.4) : null;
  });
  stand(p, cx, 108, 96, 16, 0);
  p.ell(cx + 5, 108, 82, 13, R.peri[1]);
  const lower = tier(p, cx, 74, 78, 14, 32, PEACH, 11, 1);
  p.ell(cx + 4, 74, 59, 11, R.cream[1]);
  const upper = tier(p, cx, CAKE.top, 54, 11, 30, PINK, 5, 1);
  // piping where the tiers meet, and round the bottom
  for (let i = -8; i <= 8; i++) { const a = i * 0.185, x = cx + Math.sin(a) * 56; cream(p, x, 70 + Math.cos(a) * 12, 3); }
  for (let i = -11; i <= 11; i++) { const a = i * 0.138, x = cx + Math.sin(a) * 80; cream(p, x, 105 + Math.cos(a) * 15, 4); }
  for (let i = -3; i <= 3; i++) { const x = cx + i * 14; heart(p, x, upper(x) + 19, R.rose[2], R.rose[4]); }
  for (let i = -5; i <= 5; i++) {
    const x = cx + i * 13.4, y = lower(x) + 18;
    if (i & 1) heart(p, x, y, R.red[3], R.red[5]);
    else { p.rect(x - 1, y - 1, 3, 3, PAL.white); p.px(x + 1, y + 1, R.cream[1]); }
  }
  for (const a of [-1.25, -0.8, -0.36, 0.36, 0.8, 1.25]) strawberry(p, Math.round(cx + Math.sin(a) * 68), Math.round(71 + Math.cos(a) * 12), 4);
  p.outline();
});

// Candle with a twisted stripe, drawn from its base point.
export const candle = h => sprite(7, h + 5, p => {
  const ramp = [PINK[1], PINK[2], PINK[3]], wh = [R.cream[1], R.cream[3], R.cream[4]];
  p.each(1, 4, 5, h, (x, y) => ((y + x) % 8 < 4 ? ramp : wh)[x < 2 ? 1 : x < 4 ? 2 : 0]);
  p.rect(2, 3, 3, 1, R.cream[4]);
  p.outline();
  p.rect(3, 0, 1, 4, R.ink[2]);
});

const FL = { r: '#d9503a', o: '#f4813f', y: '#ffc65a', w: '#fff6d2' };
export const flames = () => [
  ['...o...', '...o...', '..oo...', '..oyo..', '.oyyo..', '.oywyo.', 'royywyo', 'oyywwyo', 'oywwwyr', '.oywyo.', '..ryr..'],
  ['.......', '...o...', '...oo..', '..oyo..', '..oyyo.', '.oywyo.', '.oywyyo', 'oyywwyo', 'oywwwyo', '.oywyo.', '..ryr..'],
  ['....o..', '...o...', '...oo..', '..oyoo.', '..oyyo.', '.oyywo.', 'oyywyyo', 'oywwwyo', 'rywwwyo', '.oywyo.', '..ryr..'],
  ['.......', '..o....', '..oo...', '..oyo..', '.oyyo..', '.oywyo.', 'oyywyo.', 'oywwyyo', 'oywwwyo', '.oywyo.', '..ryr..'],
].map(rows => sprite(7, 11, p => p.map(rows, FL)));

// The cake as it stands on the dining table.
export const SMALL = { w: 52, h: 52 };
export const smallCandles = [[-9, 0], [-6, 2], [-3, -2], [0, 2], [3, -2], [6, 2], [9, 0]].map(([x, y]) => ({ x: 26 + x, y: 17 + y }));
export const smallCake = () => sprite(SMALL.w, SMALL.h, p => {
  p.each(18, 44, 17, 7, (x, y) => (Math.abs(x - 26) <= 3 + (y - 44) * 0.8 ? tone(R.peri, 0.8 - Math.abs(x - 24) * 0.08, x, y, 0) : null));
  stand(p, 26, 40, 24, 5, 0);
  tier(p, 26, 28, 19, 5, 11, PEACH, 3, 0.5);
  p.ell(27, 28, 14, 3, R.cream[1]);
  tier(p, 26, 17, 13, 4, 10, PINK, 8, 0.5);
  for (let i = -5; i <= 5; i++) { const a = i * 0.29; p.rect(26 + Math.sin(a) * 19 - 1, 38 + Math.cos(a) * 5, 2, 2, i & 1 ? R.cream[3] : R.cream[4]); }
  for (const a of [-1.2, -0.5, 0.5, 1.2]) {
    const x = Math.round(26 + Math.sin(a) * 16), y = Math.round(26 + Math.cos(a) * 4);
    p.rect(x - 1, y - 1, 3, 3, R.red[3]); p.px(x - 1, y - 1, R.red[5]); p.px(x, y - 2, R.green[3]); p.px(x + 1, y + 1, R.red[2]);
  }
  for (const x of [19, 26, 33]) { p.rect(x - 1, 29 - Math.abs(x - 26) / 7, 3, 1, R.rose[2]); p.px(x, 30 - Math.abs(x - 26) / 7, R.rose[2]); }
  p.outline(PAL.outline);
});

/* ---------- balloons ---------- */

export const balloon = (rx, ry, hex) => sprite(rx * 2 + 4, ry * 2 + 7, p => {
  const cx = rx + 1.5, cy = ry + 1.5, ramp = shades(hex);
  p.ball(cx, cy, rx, ry, ramp, 0.4);
  p.rect(cx - 1, cy + ry, 3, 2, ramp[1]);
  p.outline();
  const r = Math.max(1, Math.round(rx / 5));
  p.rect(cx - rx * 0.5, cy - ry * 0.6, r + 1, r * 2, '#ffffff');
  if (rx > 6) p.px(cx - rx * 0.5 + r + 2, cy - ry * 0.72, '#ffffff');
});

// Five tones built around one pastel, shadows leaning plum.
export function shades(hex) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255];
  const mix = (to, k) => '#' + c.map((v, i) => Math.round(lerp(v, to[i], k)).toString(16).padStart(2, '0')).join('');
  return [mix([92, 40, 92], 0.6), mix([120, 50, 100], 0.32), hex, mix([255, 246, 226], 0.38), mix([255, 252, 244], 0.72)];
}

// Foil number balloon, from the page's "ปีนี้อายุ 25 แล้ว".
const DIGIT = {
  2: ['.#####.', '#######', '##...##', '.....##', '....###', '...###.', '..###..', '.###...', '###....', '#######', '#######'],
  5: ['#######', '#######', '##.....', '##.....', '######.', '#######', '.....##', '.....##', '##...##', '#######', '.#####.'],
};
export const foil = d => sprite(23, 35, p => {
  const on = (x, y) => DIGIT[d][Math.floor((y - 1) / 3)]?.[Math.floor((x - 1) / 3)] === '#';
  p.each(1, 1, 21, 33, (x, y) => {
    if (!on(x, y)) return null;
    // distance to the edge gives the puffed-up look
    let e = 0;
    while (e < 4 && on(x - e - 1, y) && on(x + e + 1, y) && on(x, y - e - 1) && on(x, y + e + 1)) e++;
    const lit = (on(x - 2, y - 2) ? 0 : 0.28) - (on(x + 2, y + 2) ? 0 : 0.34);
    return tone(R.gold.slice(1), 0.5 + e * 0.05 + lit, x, y, 0.35);
  });
  p.outline();
  p.px(4, 4, '#ffffff'); p.px(5, 4, '#ffffff'); p.px(4, 5, '#ffffff');
});

/* ---------- bunting and photos ---------- */

const FONT = {
  H: ['#.#', '#.#', '###', '#.#', '#.#'], A: ['.#.', '#.#', '###', '#.#', '#.#'], P: ['##.', '#.#', '##.', '#..', '#..'],
  Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], B: ['##.', '#.#', '##.', '#.#', '##.'], I: ['###', '.#.', '.#.', '.#.', '###'],
  R: ['##.', '#.#', '##.', '#.#', '#.#'], T: ['###', '.#.', '.#.', '.#.', '.#.'], D: ['##.', '#.#', '#.#', '#.#', '##.'],
};

export const flag = (letter, hex) => sprite(13, 16, p => {
  const s = shades(hex);
  p.each(1, 1, 11, 14, (x, y) => (y < 10 || Math.abs(x - 6) <= 14 - y ? (y < 3 ? s[1] : x < 3 ? s[3] : s[2]) : null));
  p.outline();
  if (letter) p.map(FONT[letter], { '#': R.ink[2] }, 5, 4);
});

export const pennant = hex => sprite(11, 11, p => {
  const s = shades(hex);
  p.each(1, 1, 9, 9, (x, y) => (Math.abs(x - 5) <= 5 - y / 2 - 0.4 ? (y === 1 ? s[1] : x < 5 ? s[3] : s[2]) : null));
  p.outline();
});

export const COUNT = 46;
let sheets = null;
export async function loadThumbs() {
  if (sheets) return;
  const load = f => new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i); i.onerror = no;
    i.src = new URL(f, import.meta.url).href;
  });
  const [big, mini] = await Promise.all([load('./thumbs.png'), load('./thumbs-mini.png')]);
  sheets = { big, mini };
}

// Polaroid holding a pixel version of photo n (1..46).
export function polaroid(n, mini = false) {
  const w = mini ? 14 : 44, h = mini ? 14 : 46, b = mini ? 2 : 4, foot = mini ? 4 : 10;
  return sprite(w + b * 2 + 2, h + b + foot + 2, p => {
    p.rect(1, 1, w + b * 2, h + b + foot, '#fffdf4');
    p.rect(1, h + b + foot, w + b * 2, 1, R.cream[2]);
    p.rect(w + b * 2, 1, 1, h + b + foot, R.cream[2]);
    p.rect(1 + b, 1 + b, w, h, R.ink[1]);
    if (sheets) p.ctx.drawImage(mini ? sheets.mini : sheets.big, ((n - 1) % 8) * w, Math.floor((n - 1) / 8) * h, w, h, 1 + b, 1 + b, w, h);
    p.outline(mini ? PAL.outline : '#7a5a58');
  });
}

export const peg = () => sprite(4, 6, p => { p.rect(0, 0, 4, 6, R.wood[2]); p.rect(1, 0, 2, 5, R.wood[5]); p.rect(1, 2, 2, 1, R.steel[2]); });

/* ---------- gift box ---------- */

function ribbonBow(p, x, y, r) {
  for (const s of [-1, 1]) {
    // tail
    p.each(x - r * 2.2, y, r * 4.4, r * 1.5, (px, py) => {
      const u = (py - y) / (r * 1.4), c = x + s * u * r * 1.25;
      return u >= 0 && u <= 1 - Math.abs(px - c) / r * 0.3 && Math.abs(px - c) < r * 0.34 ? tone(R.rose, 0.5 - u * 0.15, px, py, 0.2) : null;
    });
    // loop: narrow at the knot, round at the far end, with the dark inside showing
    p.each(x - r * 2.3, y - r * 1.3, r * 4.6, r * 2.4, (px, py) => {
      const u = ((px - x) * s) / (r * 2.1), v = (py - y + r * 0.35 * u) / r;
      if (u < 0 || u > 1) return null;
      const half = 0.16 + 0.78 * Math.sin(Math.pow(u, 0.75) * Math.PI * 0.92);
      if (Math.abs(v) > half) return null;
      const hu = (u - 0.6) / 0.24, hv = (v - 0.06) / 0.36;
      if (r > 5 && hu * hu + hv * hv < 1) return tone(R.rose, 0.12 + (hv > 0 ? 0.14 : 0), px, py, 0.3);
      return tone(R.rose, 0.7 - v * 0.3 - s * u * 0.12, px, py, 0.4);
    });
  }
  const k = Math.max(1.4, r * 0.36);
  p.ball(x, y, k, k * 1.1, R.rose, 0.3, 0.06);
}

// k scales the box: 1 in the room, 3 in the close-up. Returns body and lid separately.
export function gift(k) {
  const W = 26 * k, H = 17 * k, L = 7 * k, rib = Math.round(5 * k), m = 1;
  const wrap = (x, y, l) => {
    const dot = k > 1 ? ((x % 16) - 8) ** 2 + (((y + (Math.floor(x / 16) & 1) * 8) % 16) - 8) ** 2 < 7 : (x + (y >> 2 & 1) * 3) % 6 === 0 && y % 4 === 0;
    return dot ? PAL.white : tone(R.peri, l, x, y, 0.5);
  };
  const body = sprite(W + 2, H + 2, p => {
    p.each(m, m, W, H, (x, y) => {
      const mid = Math.abs(x - m - W / 2 + 0.5) < rib / 2, l = 0.78 - (x / W) * 0.34 - (y < 3 * k ? 0.22 : 0);
      return mid ? tone(R.rose, l + 0.06, x, y, 0.3) : wrap(x, y, l);
    });
    p.outline(PAL.outline);
  });
  const lid = sprite(W + 4 * k + 2, L + 9 * k + 2, p => {
    const w = W + 4 * k, top = 9 * k;
    p.each(m, top, w, L, (x, y) => {
      const mid = Math.abs(x - m - w / 2 + 0.5) < rib / 2, l = (y < top + 2 * k ? 0.95 : 0.74) - (x / w) * 0.2;
      return mid ? tone(R.rose, l, x, y, 0.3) : wrap(x, y + 5, l);
    });
    ribbonBow(p, m + w / 2, top - 3 * k, 4 * k);
    p.outline(PAL.outline);
  });
  return { body, lid };
}

/* ---------- flowers ---------- */

export const flower = (r, petals, ramp) => sprite(r * 2 + 4, r * 2 + 4, p => {
  const c = r + 1.5;
  const order = [...Array(petals).keys()].sort((a, b) => Math.sin((a / petals) * 6.283 - 1.57) - Math.sin((b / petals) * 6.283 - 1.57));
  for (const i of order) {
    const a = (i / petals) * Math.PI * 2 - Math.PI / 2, ox = Math.cos(a), oy = Math.sin(a), L = r * 0.5, W = r * 0.36;
    p.each(0, 0, p.w, p.h, (x, y) => {
      const dx = x - c - ox * r * 0.5, dy = y - c - oy * r * 0.5;
      const u = (dx * ox + dy * oy) / L, v = (-dx * oy + dy * ox) / W, d = u * u + v * v;
      if (d > 1) return null;
      return tone(ramp, 0.72 - ox * 0.12 - oy * 0.16 + u * 0.16 - (d > 0.72 ? 0.22 : 0) - (Math.abs(v) < 0.16 && u < 0.3 ? 0.18 : 0), x, y, 0.3);
    });
  }
  p.ball(c, c, Math.max(1, r * 0.27), Math.max(1, r * 0.27), R.gold.slice(1), 0.2, 0.08);
  p.outline();
});

export const leaf = (w, h, flip) => sprite(w + 2, h + 2, p => {
  p.each(1, 1, w, h, (x, y) => {
    const k = (x - 1) / (w - 1), mid = lerp(h, 1, k), half = Math.sin(k * Math.PI) * h * 0.42 + 0.4;
    const d = y - mid;
    return Math.abs(d) <= half ? tone(R.green, d < -0.3 ? 0.78 : Math.abs(d) < 0.6 ? 0.5 : 0.56, x, y, 0) : null;
  });
  p.outline();
  if (flip) { const c = p.ctx, o = sprite(p.w, p.h, q => q.ctx.drawImage(p.cv, 0, 0)); c.clearRect(0, 0, p.w, p.h); c.save(); c.scale(-1, 1); c.drawImage(o, -p.w, 0); c.restore(); }
});

// Same six flowers as the page's bouquet, on its 240x250 grid.
export const BOUQUET = [
  { x: 52, y: 98, s: 1.15, n: 6 }, { x: 88, y: 52, s: 1.05, n: 6 }, { x: 128, y: 36, s: 1.2, n: 6 },
  { x: 167, y: 53, s: 1.05, n: 6 }, { x: 198, y: 98, s: 1.1, n: 6 }, { x: 126, y: 90, s: 0.85, n: 5 },
];

// Glass vase with the bouquet, for the coffee table. bloom: false shows buds only.
export const vase = bloom => sprite(30, 40, p => {
  const base = [15, 27];
  BOUQUET.forEach((f, i) => {
    const x = 15 + (f.x - 124) * 0.135, y = 2 + f.y * 0.135 + 3;
    p.curve(base[0], base[1], lerp(base[0], x, 0.35), lerp(base[1], y, 0.6), x, y, R.green[3]);
  });
  p.draw(leaf(8, 5), 16, 19).draw(leaf(8, 5, true), 4, 19);
  BOUQUET.forEach((f, i) => {
    const x = 15 + (f.x - 124) * 0.135, y = 5 + f.y * 0.135;
    if (bloom) p.draw(flower(i === 5 ? 3 : 4, f.n > 5 ? 5 : 4, BLOOMS[i]), x - 5, y - 5);
    else { p.ball(x, y, 1.6, 2.2, BLOOMS[i], 0); p.px(x, y + 2, R.green[2]); }
  });
  p.each(8, 26, 15, 13, (x, y) => {
    const k = (y - 26) / 12, w = 4.5 + Math.sin(k * 2.6 + 0.2) * 2.4;
    return Math.abs(x - 15) <= w ? tone(R.teal, 0.88 - Math.abs((x - 15) / w + 0.35) * 0.4 - (y > 30 ? 0.14 : 0), x, y, 0.3) : null;
  });
  p.rect(11, 29, 1, 6, '#ffffff');
  p.rect(10, 30, 11, 2, R.rose[3]); p.rect(14, 30, 3, 3, R.rose[2]);
  p.outline(PAL.outline);
});

/* ---------- small keepsakes ---------- */

// Birthday card standing open.
export const card = () => sprite(18, 18, p => {
  p.each(1, 2, 7, 15, (x, y) => (y >= 2 + (7 - x) * 0.3 && y <= 16 - (x < 4 ? 1 : 0) ? R.rose[x < 3 ? 2 : 3] : null));
  p.rect(8, 2, 9, 15, R.cream[3]);
  p.rect(8, 2, 9, 1, R.cream[4]); p.rect(16, 3, 1, 14, R.cream[1]);
  heart(p, 12, 6, R.red[3], R.red[5]);
  for (const [y, w] of [[11, 6], [13, 5]]) p.rect(10, y, w, 1, R.cream[0]);
  p.outline(PAL.outline);
});

// The two leather name tags from one of the photos.
export const keychains = () => sprite(20, 22, p => {
  const tag = (x, y, ramp, studs) => {
    p.rect(x + 1, y, 3, 2, R.steel[3]); p.px(x + 2, y + 1, R.steel[0]);
    p.rect(x, y + 3, 6, 14, ramp[1]); p.rect(x, y + 3, 5, 13, ramp[2]); p.rect(x + 1, y + 2, 4, 1, ramp[3]);
    studs.forEach((c, i) => p.rect(x + 2, y + 5 + i * 2, 2, 1, c));
  };
  const w = R.steel[5];
  tag(2, 1, [R.wood[0], R.wood[1], R.wood[2], R.wood[3]], [w, R.red[3], w, w, w]);
  tag(11, 3, LILAC, [w, R.red[3], w, w, w, w]);
  p.outline(PAL.outline);
});

// Photo album lying open.
export const album = () => sprite(36, 22, p => {
  p.each(1, 4, 34, 17, (x, y) => tone(R.rose, 0.35 + (x < 18 ? 0.08 : 0), x, y, 0));
  const page = x0 => p.each(x0, 2, 16, 17, (x, y) => {
    const u = x0 < 10 ? (17 - x) / 16 : (x - 18) / 16;
    return y >= 2 + Math.round(Math.abs(u - 0.4) * 2) && y <= 17 + Math.round(Math.sin(u * 3) * 0.9) ? tone(R.cream, u < 0.12 ? 0.4 : 0.9, x, y, 0) : null;
  });
  page(2); page(18);
  if (sheets) for (const [n, x, y] of [[12, 4, 5], [5, 21, 5]]) {
    p.rect(x - 1, y - 1, 12, 11, '#fffdf4');
    p.ctx.drawImage(sheets.mini, ((n - 1) % 8) * 14 + 2, Math.floor((n - 1) / 8) * 14 + 2, 10, 9, x, y, 10, 9);
  }
  p.outline(PAL.outline);
});

// White cat, asleep.
export const cat = () => [0, 1].map(b => sprite(32, 20, p => {
  const W = ['#a08c93', '#cdbcb8', '#e9ded5', '#faf5ec', '#ffffff'];
  p.ball(17, 12.5 - b * 0.5, 12, 6.5 + b * 0.5, W, 0.35);
  p.curve(27, 15, 30, 19, 14, 18, W[2], 3); p.curve(27, 14, 30, 18, 14, 17, W[3], 1);
  p.ball(8.5, 11.5, 6, 5, W, 0.3, 0.05);
  p.map(['#...', '##..', '#p#.', '#pp#'], { '#': W[3], p: R.rose[4] }, 3, 4);
  p.map(['...#', '..##', '.#p#', '#pp#'], { '#': W[2], p: R.rose[4] }, 9, 4);
  p.outline(PAL.outline);
  p.rect(5, 12, 2, 1, R.ink[1]); p.rect(10, 12, 2, 1, R.ink[1]); p.rect(8, 13, 1, 1, R.rose[2]);
  p.px(4, 11, R.ink[1]); p.px(12, 11, R.ink[1]);
}));

// Picnic rug under the album and the cat.
export const rug = () => sprite(84, 34, p => {
  p.each(1, 1, 82, 32, (x, y) => {
    const s = (33 - y) * 0.2, a = x - s;
    if (a < 1 || a > 75) return null;
    if (y > 30) return (x & 1) ? R.cream[2] : null;
    const u = Math.floor(a / 6) & 1, v = Math.floor(y / 5) & 1;
    if (a < 3 || a > 73 || y < 3 || y > 28) return R.cream[3];
    return u && v ? R.rose[3] : u || v ? R.rose[4] : R.cream[3];
  });
  p.outline('#9c6a68');
});
