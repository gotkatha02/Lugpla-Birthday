// Close-up view of the gift: the factory on a table by a snowy window.
import { C, R, P, box, line, ellipse, poly, glow, bake, rng, art, heart, bigText, gift, GIFTS } from './px.js';
import { drawFactory, factoryLayers, PARTS } from './factory.js';
import { setMusic, duck } from '../../core/audio.js';

const CAPTIONS = {
  production: ['ปิดไฟโรงงานแล้ว กดอีกทีเพื่อเปิด', 'เปิดไฟแล้ว โรงงานของขวัญเริ่มทำงาน!'],
  tank: 'เติมวัตถุดิบเต็มถัง ของเล่นไหลลงมาใหญ่เลย',
  tree: ['ต้นคริสต์มาสหมุนไปกับเสียงกล่องดนตรี', 'พักเพลงไว้ก่อน'],
  tube: 'ของเล่นกำลังไถลลงไปที่ถัง Raw Stock',
  door: 'เอลฟ์เปิดประตูออกมาทักทาย',
  workline: 'เร่งสายพาน ห่อของขวัญให้ทันคืนนี้',
  gifts: 'ของขวัญห่อเสร็จแล้ว พร้อมส่ง!',
  bells: 'กริ๊ง กริ๊ง กริ๊ง',
};
const ORDER = ['bells', 'production', 'door', 'tube', 'tank', 'workline', 'gifts', 'tree'];
const START = 'ลองกดส่วนต่างๆ ของโรงงานดู มีอะไรซ่อนอยู่ 8 จุด';
const FINALE = 'เจอครบทุกจุดแล้ว สุขสันต์วันคริสต์มาสนะ';

const FLAKES = (() => { const r = rng(9); return Array.from({ length: 70 }, () => ({ x: r() * 480, y: r() * 200, v: 6 + r() * 12, s: r() > 0.8 ? 2 : 1, p: r() * 6 })); })();

let sky, room;
function backdrop() {
  sky ||= bake(480, 210, (ctx) => {
    [C.n0, C.n1, '#222a55', C.n2, '#33457a', C.n3].forEach((c, i) => {
      R(ctx, 0, i * 32, 480, 32, c);
      if (i) for (let x = 0; x < 480; x += 2) { P(ctx, x, i * 32 - 1, c); P(ctx, x + ((x / 2) % 2), i * 32 - 3, c); }
    });
    const r = rng(3);
    for (let i = 0; i < 60; i++) P(ctx, r() * 480, r() * 110, r() > 0.7 ? C.i3 : C.n4);
    glow(ctx, 412, 50, 30, C.i1, 0.07, 3); ellipse(ctx, 412, 50, 12, 12, C.i2); ellipse(ctx, 410, 48, 9, 9, C.i3); ellipse(ctx, 416, 53, 2, 2, C.i1);
    const hill = (y, a, f, p, c, top) => { for (let x = 0; x < 480; x++) { const h = Math.round(y + Math.sin(x * f + p) * a + Math.sin(x * f * 2.7) * a * 0.3); R(ctx, x, h, 1, 210 - h, c); P(ctx, x, h, top); } };
    hill(138, 12, 0.014, 1, '#3d5590', C.n4);
    const pine = (x, y, h, c, s) => { for (let j = 0; j < h; j++) { const w = Math.round(((j % 7) + j * 0.5) * 0.45); R(ctx, x - w, y - h + j, w * 2 + 1, 1, c); if (j % 7 < 2) R(ctx, x - w, y - h + j, w + 1, 1, s); } };
    for (let i = 0; i < 26; i++) pine(Math.round(r() * 480), Math.round(156 + r() * 8), Math.round(14 + r() * 14), '#243a66', C.n4);
    hill(162, 6, 0.02, 3, C.i1, C.i2);
    const house = (x, y) => {
      box(ctx, x, y, 22, 15, C.w2, null, C.w1); R(ctx, x + 4, y + 5, 4, 5, C.y1); R(ctx, x + 14, y + 5, 4, 5, C.y1);
      glow(ctx, x + 11, y + 8, 14, C.y0, 0.09, 3); R(ctx, x + 16, y - 11, 4, 7, C.w1);
      poly(ctx, [[x - 3, y + 1], [x + 11, y - 9], [x + 25, y + 1]], C.i2); line(ctx, x - 3, y, x + 11, y - 9, C.i3);
    };
    house(48, 158); house(82, 164); house(394, 160); house(428, 156);
    hill(182, 4, 0.03, 0, C.i2, C.i3);
    pine(66, 192, 34, C.g1, C.i2); pine(402, 194, 38, C.g1, C.i2); pine(38, 196, 26, C.g2, C.i2);
  });
  room ||= bake(480, 270, (ctx) => {
    // wall with the window cut out
    R(ctx, 0, 0, 480, 214, '#4a2a43');
    for (let x = 0; x < 480; x += 12) R(ctx, x, 0, 1, 214, '#422439');
    ctx.clearRect(28, 14, 424, 184);
    // window frame
    const bar = (x, y, w, h) => { R(ctx, x, y, w, h, C.ink); R(ctx, x + 1, y + 1, w - 2, h - 2, C.w3); if (w > h) { R(ctx, x + 1, y + 1, w - 2, 1, C.w5); R(ctx, x + 1, y + h - 2, w - 2, 1, C.w1); } else { R(ctx, x + 1, y + 1, 1, h - 2, C.w5); R(ctx, x + w - 2, y + 1, 1, h - 2, C.w1); } };
    bar(22, 8, 436, 8); bar(22, 8, 8, 196); bar(450, 8, 8, 196); bar(236, 14, 6, 186); bar(28, 98, 424, 5);
    for (const [x0, w] of [[30, 206], [242, 208]]) for (const y of [98, 198]) for (let i = 0; i < w; i++) { // snow on the bars
      const h = Math.round(2 + Math.sin(i * 0.11 + x0) * 1.2 + (i < 14 ? (14 - i) / 3 : 0) + (i > w - 14 ? (14 - w + i) / 3 : 0));
      R(ctx, x0 + i, y - h, 1, h, C.i2); P(ctx, x0 + i, y - h, C.i3);
    }
    bar(12, 198, 456, 12);
    // curtains
    for (const s of [0, 1]) {
      for (let y = 0; y < 214; y++) {
        const w = Math.round(y < 128 ? 50 - Math.sin((y / 128) * Math.PI * 0.5) * 24 : 26 + Math.sin(((y - 128) / 86) * Math.PI * 0.5) * 14);
        for (let x = 0; x < w; x++) {
          const f = ((x / w) * 5) % 1, c = f < 0.2 ? C.r1 : f < 0.55 ? C.r2 : f < 0.8 ? C.r3 : C.r2;
          P(ctx, s ? 479 - x : x, y, c);
        }
        P(ctx, s ? 479 - w : w, y, C.ink);
      }
      const x = s ? 453 : 0; R(ctx, x, 126, 27, 5, C.ink); R(ctx, x, 127, 27, 3, C.y1); R(ctx, x, 127, 27, 1, C.y3);
    }
    // table and runner
    R(ctx, 0, 212, 480, 58, C.w1); R(ctx, 0, 213, 480, 57, C.w2); R(ctx, 0, 213, 480, 1, C.w4);
    for (let y = 222; y < 270; y += 11) { R(ctx, 0, y, 480, 1, C.w1); for (let i = 0; i < 26; i++) R(ctx, (i * 71 + y * 13) % 480, y + 2 + ((i * 5) % 8), 8 + ((i * 7) % 13), 1, i % 2 ? '#7a4839' : C.w3); }
    poly(ctx, [[74, 216], [406, 216], [440, 270], [40, 270]], C.r1); poly(ctx, [[78, 216], [402, 216], [434, 270], [46, 270]], C.r2);
    line(ctx, 82, 217, 52, 269, C.y1); line(ctx, 398, 217, 428, 269, C.y1);
    ctx.globalAlpha = 0.35; ellipse(ctx, 246, 256, 158, 9, C.r0); ctx.globalAlpha = 1;
    // cocoa
    ellipse(ctx, 27, 251, 17, 4, C.w1); ellipse(ctx, 27, 249, 16, 4, C.c3); ellipse(ctx, 27, 248, 11, 2, C.c1);
    box(ctx, 17, 230, 20, 19, C.g2, C.g4, C.g1); R(ctx, 18, 236, 18, 3, C.c4); for (let i = 0; i < 5; i++) P(ctx, 19 + i * 4, 237, C.r3);
    R(ctx, 36, 234, 6, 2, C.ink); R(ctx, 41, 235, 2, 8, C.ink); R(ctx, 36, 242, 6, 2, C.ink); R(ctx, 36, 235, 5, 1, C.g3);
    ellipse(ctx, 27, 230, 9, 2, C.ink); ellipse(ctx, 27, 230, 8, 1, C.w2); R(ctx, 21, 228, 5, 3, C.i3); R(ctx, 28, 228, 4, 3, C.c4);
    // presents and pine cuttings
    gift(ctx, 442, 224, 26, 24, GIFTS[1][0], C.r4, C.r2); gift(ctx, 430, 238, 18, 15, GIFTS[0][0], C.y2, C.y0);
    line(ctx, 60, 224, 84, 217, C.g1); for (let i = 0; i < 9; i++) { line(ctx, 61 + i * 3, 223 - i, 58 + i * 3, 218 - i, C.g3); line(ctx, 61 + i * 3, 224 - i, 64 + i * 3, 228 - i, C.g2); }
    ellipse(ctx, 63, 226, 2, 2, C.r3); ellipse(ctx, 68, 226, 2, 2, C.r2); P(ctx, 62, 225, C.r5);
  });
}

/** The snowy window and the table, shared by the close-up views. */
export function drawBackdrop(ctx, t) {
  backdrop();
  ctx.drawImage(sky, 0, 0);
  for (const f of FLAKES) R(ctx, ((f.x + Math.sin(t * 0.6 + f.p) * 8) % 480 + 480) % 480, (f.y + t * f.v) % 200, f.s, f.s, f.s > 1 ? C.i3 : C.i1);
  ctx.drawImage(room, 0, 0);
  // string lights over the window
  let px = 0, py = 3;
  for (let i = 1; i <= 40; i++) {
    const x = i * 12, y = 3 + Math.round(Math.sin(((i % 10) / 10) * Math.PI) * 9);
    line(ctx, px, py, x, y, C.g0);
    const c = [C.r4, C.y2, C.g4, C.i1, C.pink][i % 5], on = Math.sin(t * 2 + i * 2.1) > -0.4;
    R(ctx, x - 1, y + 1, 3, 1, C.g1); R(ctx, x - 1, y + 2, 3, 3, on ? c : C.m2); if (on) { P(ctx, x - 1, y + 2, C.y3); glow(ctx, x, y + 3, 7, c, 0.1, 2); }
    px = x; py = y;
  }
  for (let i = 0; i < 3; i++) { // steam from the cocoa
    const k = (t * 0.35 + i / 3) % 1; ctx.globalAlpha = 0.45 * (1 - k); R(ctx, 23 + i * 4 + Math.sin(t * 2 + i * 2 + k * 5) * 2, 226 - k * 22, 2, 3, C.i3); ctx.globalAlpha = 1;
  }
}

const st = {};
let api = null, tune = false;
function setTune(on) { tune = on; setMusic(on ? 'musicbox' : 'christmas'); duck(!on); }

function reset() {
  Object.assign(st, {
    t: 0, lampOn: true, lamp: 0, rot: 0, spin: 0.5, belt: 0, fast: 0, rush: 0, bells: 0, pack: 0, door: 0, doorT: 0,
    slide: [{ p: 0.1, k: 0 }, { p: 0.42, k: 1 }, { p: 0.74, k: 3 }], next: 0, kinds: 4,
    found: new Set(), sparks: [], hover: null, focus: -1, done: false, doneT: 0, started: false,
  });
}
reset();

const say = (x) => api?.caption?.(x);
const sfx = (x) => api?.sfx?.(x);
function burst(x, y, n, colors = [C.y2, C.y3, C.r4, C.g4]) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = 14 + Math.random() * 40;
    st.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 18, life: 0.6 + Math.random() * 0.7, c: colors[i % colors.length], h: 0 });
  }
}

function hit(x, y) {
  const s = Object.entries(PARTS).filter(([, r]) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  s.sort((a, b) => a[1].w * a[1].h - b[1].w * b[1].h);
  return s[0]?.[0] ?? null;
}

function activate(id) {
  const r = PARTS[id];
  burst(r.x + r.w / 2, r.y + r.h / 2, 14);
  let cap = CAPTIONS[id], snd = 'pop';
  if (id === 'production') { st.lampOn = !st.lampOn; cap = cap[+st.lampOn]; snd = 'blip'; }
  if (id === 'tank') { st.rush = 1; snd = 'sparkle'; }
  if (id === 'tree') { setTune(!tune); const on = tune; st.spin = on ? 1.5 : 0.5; cap = cap[on ? 0 : 1]; snd = null; }
  if (id === 'tube') { st.next = 0; st.rush = Math.max(st.rush, 0.4); }
  if (id === 'door') { st.doorT = 3.2; snd = 'open'; }
  if (id === 'workline') st.fast = 3;
  if (id === 'gifts') { st.pack = 1; st.sparks.push(...[0, 1, 2, 3, 4].map((i) => ({ x: 226 + i * 11, y: 204, vx: (i - 2) * 5, vy: -26 - i % 2 * 8, life: 1.8, h: 1 }))); snd = 'sparkle'; }
  if (id === 'bells') { st.bells = 1; snd = 'bells'; }
  if (snd) sfx(snd);
  st.found.add(id);
  if (!st.done && st.found.size === ORDER.length) {
    st.done = true; st.doneT = 0; st.lampOn = true; say(FINALE); sfx('win');
  } else say(cap);
}

function hearts(dt) {
  if (st.done && st.doneT < 9 && Math.random() < dt * 9) {
    st.sparks.push({ x: 30 + Math.random() * 420, y: 262, vx: (Math.random() - 0.5) * 8, vy: -34 - Math.random() * 26, life: 5, h: 1 });
  }
}

export const scene = {
  enter(a) {
    api = a || null; reset(); backdrop(); factoryLayers();
    say(START);
  },
  update(dt) {
    dt = Math.min(dt, 0.1); st.t += dt;
    // lamps come up in steps just after opening
    const goal = st.lampOn && st.t > 0.7 ? 1 : 0;
    if (!st.started && st.t > 0.7) { st.started = true; sfx('sparkle'); }
    st.lamp += Math.max(-dt * 3, Math.min(dt * 1.8, goal - st.lamp));
    const pow = 0.25 + 0.75 * st.lamp;
    st.rot += dt * st.spin * pow;
    st.fast = Math.max(0, st.fast - dt); st.rush = Math.max(0, st.rush - dt * 0.25);
    st.belt += dt * (st.fast ? 3.4 : 1) * pow;
    st.bells = Math.max(0, st.bells - dt * 0.45); st.pack = Math.max(0, st.pack - dt * 0.5);
    st.doorT = Math.max(0, st.doorT - dt);
    st.door += Math.max(-dt * 3, Math.min(dt * 3, (st.doorT > 0 ? 1 : 0) - st.door));
    st.next -= dt * (st.rush > 0 ? 5 : 1) * pow;
    if (st.next <= 0) { st.slide.push({ p: -0.08, k: st.kinds++ }); st.next = 1.9; }
    for (const g of st.slide) g.p += dt * 0.17 * (st.rush > 0 ? 2.2 : 1) * pow;
    st.slide = st.slide.filter((g) => g.p < 1.15);
    for (const p of st.sparks) { p.x += p.vx * dt; p.y += p.vy * dt; if (!p.h) p.vy += 70 * dt; p.life -= dt; }
    st.sparks = st.sparks.filter((p) => p.life > 0 && p.y > -10);
    if (st.done) st.doneT += dt;
    hearts(dt);
  },
  draw(ctx) {
    const t = st.t;
    drawBackdrop(ctx, t);
    drawFactory(ctx, st);
    // the lamps warm the table
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.07 * st.lamp;
    ellipse(ctx, 210, 256, 120, 10, C.y0); ellipse(ctx, 210, 254, 80, 7, C.y0); ellipse(ctx, 332, 252, 50, 6, C.y0); ctx.restore();

    // little winks on the parts not tried yet
    ORDER.forEach((id, i) => {
      if (st.found.has(id)) return;
      const k = (t * 0.7 + i * 0.37) % 2.4; if (k > 0.5 || t < 1.5) return;
      const r = PARTS[id], x = r.x + Math.round(r.w * 0.72), y = r.y + Math.round(r.h * 0.3), n = k < 0.12 || k > 0.38 ? 1 : 3;
      R(ctx, x - n, y, n * 2 + 1, 1, C.y3); R(ctx, x, y - n, 1, n * 2 + 1, C.y3);
    });
    const sel = st.focus >= 0 ? ORDER[st.focus] : st.hover;
    if (sel) {
      const r = PARTS[sel], o = Math.floor(t * 3) % 2, x0 = r.x - o, y0 = r.y - o, x1 = r.x + r.w + o - 1, y1 = r.y + r.h + o - 1;
      for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
        for (const [d, c] of [[1, C.ink], [0, C.y3]]) { R(ctx, sx > 0 ? x + d : x - 5 + d, y + d, 6, 1, c); R(ctx, x + d, sy > 0 ? y + d : y - 5 + d, 1, 6, c); }
      }
    }
    for (const p of st.sparks) {
      if (p.h) { art(ctx, heart, Math.round(p.x + Math.sin(p.life * 3) * 3) + 1, Math.round(p.y) + 1, C.r0); art(ctx, heart, Math.round(p.x + Math.sin(p.life * 3) * 3), Math.round(p.y), C.r4); } else R(ctx, p.x, p.y, p.life > 0.5 ? 2 : 1, p.life > 0.5 ? 2 : 1, p.c);
    }
    // one bulb per part found
    ORDER.forEach((id, i) => {
      const x = 10 + i * 9, on = st.found.has(id);
      ellipse(ctx, x, 264, 3, 3, C.ink); ellipse(ctx, x, 264, 2, 2, on ? [C.r4, C.y2, C.g4, C.i1][i % 4] : C.m2); if (on) P(ctx, x - 1, 263, C.y3);
    });
    if (st.done && st.doneT < 9) {
      const k = Math.min(1, st.doneT * 2), y = Math.round(-34 + 52 * (1 - (1 - k) ** 3)) + (st.doneT > 8 ? -Math.round((st.doneT - 8) * 60) : 0);
      R(ctx, 184, 0, 1, Math.max(0, y), C.y0); R(ctx, 295, 0, 1, Math.max(0, y), C.y0);
      box(ctx, 176, y, 128, 28, C.r2, C.r4, C.r1); R(ctx, 179, y + 3, 122, 1, C.y1); R(ctx, 179, y + 24, 122, 1, C.y1);
      bigText(ctx, 'MERRY', 189, y + 10, C.r0); bigText(ctx, 'MERRY', 188, y + 9, C.y3);
      bigText(ctx, 'CHRISTMAS', 230, y + 10, C.r0); bigText(ctx, 'CHRISTMAS', 229, y + 9, C.y3);
    }
  },
  pointer(x, y, type = 'down') {
    if (type === 'up') return;
    st.hover = hit(x, y);
    if (type === 'down') { st.focus = -1; if (st.hover) activate(st.hover); }
  },
  key(e) {
    const n = ORDER.length, k = e?.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') st.focus = (st.focus + 1) % n;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') st.focus = (Math.max(0, st.focus) + n - 1) % n;
    else if ((k === 'Enter' || k === ' ') && st.focus >= 0) activate(ORDER[st.focus]);
    else return;
    e.preventDefault?.();
  },
  exit() { if (tune) setTune(false); api = null; st.sparks = []; },
};
