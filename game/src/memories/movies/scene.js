// The cinema: tear the tickets, the lights go down, and the film plays for two.
import { C, R, P, box, line, ellipse, poly, glow, bake, rng, art, heart } from '../christmas/px.js';
import { setMusic, duck } from '../../core/audio.js';
import { FILMS, FW, FH } from './films.js';
import { write, centre } from './font.js';

const SX = 90, SY = 18, HOT = { screen: { x: SX, y: SY, w: FW, h: FH }, couple: { x: 168, y: 170, w: 144, h: 92 }, popcorn: { x: 326, y: 184, w: 66, h: 80 } };
const ORDER = ['screen', 'couple', 'popcorn'];

let hall, sofa, him, her, bucket;
function build() {
  hall ||= bake(480, 270, (ctx) => {
    R(ctx, 0, 0, 480, 270, '#1c1024');
    for (let x = 0; x < 480; x += 30) { R(ctx, x, 0, 28, 176, '#2a1630'); R(ctx, x, 0, 1, 176, '#3a2040'); R(ctx, x + 27, 0, 1, 176, '#180c20'); }
    R(ctx, 0, 0, 480, 7, '#140a1b'); R(ctx, 0, 7, 480, 1, '#5a3348');
    R(ctx, 0, 170, 480, 100, '#150b1c'); R(ctx, 0, 169, 480, 1, '#5a3348');
    R(ctx, 60, 158, 360, 14, C.ink); R(ctx, 61, 159, 358, 12, '#3b2030'); R(ctx, 61, 159, 358, 1, '#7a4839'); // stage
    R(ctx, SX - 5, SY - 5, FW + 10, FH + 10, '#0b0610'); R(ctx, SX - 4, SY - 4, FW + 8, 1, '#4a2f58');
    // rows of empty seats
    for (const [y, w, c, l] of [[172, 22, '#32152a', '#56243c'], [188, 27, '#3d1830', '#6b2c45']]) for (let x = 240 - w * 9; x < 480; x += w) { R(ctx, x + 1, y, w - 3, 20, '#120812'); R(ctx, x + 2, y + 1, w - 5, 19, c); R(ctx, x + 3, y + 1, w - 7, 1, l); }
  });
  sofa ||= bake(220, 62, (ctx) => {
    ellipse(ctx, 110, 59, 108, 4, '#0b0610');
    box(ctx, 6, 8, 208, 60, '#7d2f48', '#c95f73', '#4f1d38'); R(ctx, 7, 9, 206, 3, '#a8475c'); R(ctx, 109, 12, 2, 50, '#4f1d38');
    for (const x of [34, 72, 146, 184]) { ellipse(ctx, x, 32, 2, 2, '#4f1d38'); P(ctx, x - 1, 31, '#c95f73'); line(ctx, x - 14, 14, x - 2, 30, '#6b2740'); line(ctx, x + 14, 14, x + 2, 30, '#6b2740'); line(ctx, x, 35, x, 60, '#6b2740'); }
    for (const x of [0, 204]) { box(ctx, x, 20, 16, 42, '#8f3a52', '#d97a86', '#4f1d38'); R(ctx, x + 2, 21, 12, 3, '#c95f73'); }
  });
  // both seen from behind, lit by the screen
  him ||= bake(64, 72, (ctx) => {
    const O = '#17111c';
    poly(ctx, [[6, 72], [8, 54], [22, 46], [42, 46], [56, 54], [58, 72]], O); poly(ctx, [[8, 72], [10, 55], [23, 48], [41, 48], [54, 55], [56, 72]], '#283562'); line(ctx, 10, 55, 22, 48, '#5b7bb0'); line(ctx, 42, 48, 53, 54, '#5b7bb0');
    R(ctx, 25, 38, 14, 12, '#7d4438'); R(ctx, 27, 38, 6, 11, '#a9654a'); R(ctx, 23, 46, 18, 4, '#3c5288');
    for (const x of [12, 48]) { ellipse(ctx, x + 2, 28, 4, 6, O); ellipse(ctx, x + 2, 28, 3, 5, '#a9654a'); } R(ctx, 11, 24, 6, 2, '#5f3836'); R(ctx, 47, 24, 6, 2, '#5f3836'); P(ctx, 14, 34, '#ffdd8a');
    ellipse(ctx, 32, 23, 18, 19, O);
    for (const [x, y] of [[18, 7], [25, 3], [33, 2], [40, 4], [46, 9]]) poly(ctx, [[x - 6, y + 9], [x, y - 3], [x + 6, y + 9]], O);
    ellipse(ctx, 32, 23, 16, 17, '#271d2b');
    const r = rng(3); for (let i = 0; i < 54; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 14, x = 32 + Math.cos(a) * d, y = 22 + Math.sin(a) * d; line(ctx, x, y, x + (x - 32) * 0.16, y + 4, y < 16 ? '#574149' : r() > 0.5 ? '#3b2c39' : O); }
    for (const [x, y] of [[19, 8], [26, 5], [33, 4], [40, 6]]) line(ctx, x, y, x + 5, y + 2, '#8a7f9a');
  });
  her ||= bake(64, 72, (ctx) => {
    const O = '#1c1219';
    poly(ctx, [[8, 72], [10, 56], [23, 49], [41, 49], [54, 56], [56, 72]], O); poly(ctx, [[10, 72], [12, 57], [24, 51], [40, 51], [52, 57], [54, 72]], '#d6c0b0'); line(ctx, 12, 56, 20, 52, '#fffaf0'); line(ctx, 44, 52, 52, 56, '#fffaf0');
    for (let y = 0; y < 72; y++) { const w = y < 24 ? Math.sqrt(Math.max(0, 1 - ((24 - y) / 21) ** 2)) * 19 : 19 + Math.sin((y - 24) * 0.07) * 2.5; if (w > 0) { R(ctx, 32 - w - 1, y, w * 2 + 2, 1, O); R(ctx, 32 - w, y, w * 2, 1, '#321f27'); } }
    for (let i = -8; i <= 8; i++) for (let y = 7; y < 72; y++) { const w = y < 24 ? Math.sqrt(Math.max(0, 1 - ((24 - y) / 21) ** 2)) * 17 : 18 + Math.sin((y - 24) * 0.07) * 2.5; if ((i * 5 + y) % 23 < 15) P(ctx, 32 + (i / 8.6) * w, y, i % 3 === 0 ? '#4d3034' : i % 3 === 1 ? '#1c1219' : '#42282f'); }
    for (let i = -11; i <= 11; i++) { const y = 15 + Math.round(i * i * 0.05); if (i % 4) P(ctx, 32 + i, y, '#966555'); if (i % 3) P(ctx, 32 + i, y + 1, '#704843'); }
    line(ctx, 20, 9, 28, 4, '#8a7f9a'); line(ctx, 28, 4, 38, 4, '#8a7f9a'); line(ctx, 38, 4, 45, 9, '#704843');
  });
  bucket ||= bake(66, 74, (ctx) => {
    R(ctx, 0, 58, 66, 16, C.ink); R(ctx, 1, 59, 64, 15, '#3b2030'); R(ctx, 1, 59, 64, 2, '#85503f');
    for (let y = 18; y < 60; y++) { const w = 17 - (y - 18) * 0.11, x = 24 - w; R(ctx, x - 1, y, w * 2 + 2, 1, C.ink); for (let i = 0; i < w * 2; i++) P(ctx, x + i, y, Math.floor((i / (w * 2)) * 9) % 2 ? '#f5f0ec' : i > w * 1.5 ? '#2a2560' : '#3a3580'); }
    ellipse(ctx, 24, 37, 9, 7, '#f5f0ec'); art(ctx, heart, 21, 34, '#d64c48'); R(ctx, 6, 17, 36, 3, C.ink); R(ctx, 7, 17, 34, 2, C.i3);
    const r = rng(6); for (let i = 0; i < 40; i++) corn(ctx, 9 + r() * 28, 16 - r() * 9 * Math.sin((i / 40) * 3.14), i);
    poly(ctx, [[46, 28], [64, 28], [61, 60], [49, 60]], C.ink); poly(ctx, [[47, 28], [63, 28], [60, 59], [50, 59]], '#1f2a5c'); for (let y = 33; y < 58; y += 6) R(ctx, 50, y, 9, 3, '#3a4fa0'); R(ctx, 44, 25, 21, 4, C.ink); R(ctx, 46, 26, 17, 1, C.m4); line(ctx, 56, 25, 58, 6, C.ink, 2);
  });
}
export function corn(ctx, x, y, i = 0) {
  x = Math.round(x); y = Math.round(y);
  R(ctx, x, y + 1, 5, 3, '#ab6a34'); R(ctx, x + 1, y, 3, 4, '#f3bd58'); R(ctx, x, y + (i % 2), 3, 2, i % 3 ? '#ffe7ad' : '#fff6dd'); P(ctx, x + 3, y + 1, '#fff6dd');
}

/* ---- a ticket, 150 x 112 ---- */
const stubs = new Map();
export function ticket(m, seat) {
  const key = m.id + seat;
  if (!stubs.has(key)) stubs.set(key, bake(150, 112, (ctx) => {
    const B = '#2f55b0', L = '#6a7fb8', I = '#2a2338';
    R(ctx, 0, 0, 150, 112, C.ink); R(ctx, 1, 1, 148, 110, B); R(ctx, 1, 1, 148, 1, '#5b7fd6'); for (let i = 0; i < 60; i++) P(ctx, 2 + (i * 37) % 146, 2 + (i * 53) % 84, '#3a62c0');
    write(ctx, 'SF', 9, 9, '#ffffff', 2); write(ctx, 'CINEMA', 34, 9, '#ffffff'); R(ctx, 34, 19, 35, 2, '#f08a3a');
    R(ctx, 120, 6, 22, 22, '#fffaf0'); art(ctx, heart, 128, 10, '#d64c48'); for (let i = 0; i < 22; i++) R(ctx, 122 + (i * 7) % 18, 19 + ((i * 5) % 4) * 2, 1, 2, I);
    R(ctx, 7, 33, 136, 53, '#fffaf0'); R(ctx, 6, 34, 138, 51, '#fffaf0'); R(ctx, 10, 50, 130, 1, L);
    centre(ctx, m.ticket.movie, 75, 38, I);
    R(ctx, 74, 53, 1, 30, L); R(ctx, 104, 53, 1, 30, L); R(ctx, 10, 68, 60, 1, L);
    write(ctx, m.ticket.date, 11, 56, I); write(ctx, m.ticket.time, 26, 73, I);
    centre(ctx, m.ticket.hall, 90, 60, I, 2); centre(ctx, seat, 124, 60, '#c23a42', 2);
    R(ctx, 1, 90, 148, 21, '#fffaf0'); R(ctx, 1, 90, 148, 4, '#f08a3a'); centre(ctx, 'ADMIT TWO HEARTS', 75, 99, L);
    for (let y = 3; y < 112; y += 6) { R(ctx, 0, y, 2, 3, C.ink); R(ctx, 148, y, 2, 3, C.ink); }
  }));
  return stubs.get(key);
}

export function cinemaScene(m) {
  const st = {}; let api = null;
  const say = (s) => api?.caption?.(s), sfx = (s) => api?.sfx?.(s);
  const film = bake(FW, FH, () => {}), fg = film.getContext('2d');
  function tear() { if (st.stage !== 'ticket') return; st.stage = 'show'; st.t = 0; say('ไฟในโรงค่อยๆ มืดลงแล้ว'); sfx('pop'); }
  function finish() { if (!st.done && st.found.size === 3 && st.ev === null) { st.done = true; st.doneT = 0; say(m.finale); sfx('win'); } }
  function hearts(n) { for (let i = 0; i < n; i++) st.bits.push({ x: 226 + Math.random() * 30, y: 190, vx: (Math.random() - 0.5) * 24, vy: -26 - Math.random() * 22, life: 2, h: 1 }); }
  function activate(id) {
    if (st.stage === 'ticket') return tear();
    if (st.t < 5.2) return;
    if (id === 'screen') { if (st.ev !== null) return; st.ev = 0; st.close = Math.max(st.close, m.scary ? 5 : 0); say(m.moment); sfx('warp'); }
    if (id === 'couple') { st.close = 6; hearts(7); say('ขยับมานั่งพิงกัน'); sfx('sparkle'); }
    if (id === 'popcorn') { for (let i = 0; i < 16; i++) st.bits.push({ x: 336 + Math.random() * 24, y: 198, vx: (Math.random() - 0.62) * 70, vy: -60 - Math.random() * 60, life: 3, i }); say('ป๊อปคอร์นกระเด็นเต็มเลย'); sfx('pop'); }
    st.found.add(id); finish();
  }
  const hit = (x, y) => ['popcorn', 'couple', 'screen'].find((k) => { const r = HOT[k]; return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h; }) || null;
  return {
    enter(a) {
      api = a || null; build();
      Object.assign(st, { stage: 'ticket', t: 0, film: 0, ev: null, lean: 0, close: 0, found: new Set(), bits: [], done: false, doneT: 0, hover: null, focus: -1, said: false });
      say('แตะตั๋วเพื่อฉีกแล้วเข้าโรงไปด้วยกัน');
    },
    update(dt) {
      dt = Math.min(dt, 0.1); st.t += dt;
      if (st.stage === 'show') {
        if (st.t > 5.2) {
          st.film += dt;
          if (!st.said) { st.said = true; setMusic(m.music); duck(false); say('ลองแตะที่จอ แตะที่เราสองคน หรือแตะป๊อปคอร์น'); }
        } else if (st.t > 2.2 && Math.floor(st.t - 2.2) !== Math.floor(st.t - dt - 2.2)) sfx('blip');
      }
      if (st.ev !== null) { st.ev += dt / 3.6; if (st.ev >= 1) { st.ev = null; finish(); } }
      st.close = Math.max(0, st.close - dt); if (st.done) { st.doneT += dt; st.close = 1; if (Math.random() < dt * 5) st.bits.push({ x: 20 + Math.random() * 440, y: 268, vx: 0, vy: -38 - Math.random() * 22, life: 5, h: 1 }); }
      st.lean += ((st.close > 0 ? 1 : 0) - st.lean) * Math.min(1, dt * 5);
      for (const b of st.bits) { b.x += b.vx * dt; b.y += b.vy * dt; if (!b.h) b.vy += 170 * dt; b.life -= dt; }
      st.bits = st.bits.filter((b) => b.life > 0 && b.y < 275);
    },
    draw(ctx) {
      build(); const t = st.t, show = st.stage === 'show', open = show ? Math.max(0, Math.min(1, (t - 0.7) / 1.4)) : 0, dim = show ? Math.min(1, t / 1.6) : 0, playing = show && t > 5.2;
      ctx.drawImage(hall, 0, 0);
      for (const x of [32, 448]) { box(ctx, x - 4, 74, 9, 16, C.y0, C.y2, C.w1); if (dim < 1) { ctx.globalAlpha = 1 - dim; glow(ctx, x, 74, 46, '#ffb45a', 0.09, 5); ctx.globalAlpha = 1; } }
      // screen
      if (playing) { FILMS[m.film](fg, st.film, st.ev); ctx.drawImage(film, SX, SY); } else {
        R(ctx, SX, SY, FW, FH, show && t > 2.2 ? '#cdbfae' : '#d8d2da');
        if (show && t > 2.2) {
          const n = 3 - Math.floor(t - 2.2), a = ((t - 2.2) % 1) * 6.283, cx = SX + FW / 2, cy = SY + FH / 2;
          for (let i = 0; i < 40; i++) { const b = (i / 40) * a - 1.57; poly(ctx, [[cx, cy], [cx + Math.cos(b) * 170, cy + Math.sin(b) * 170], [cx + Math.cos(b + 0.17) * 170, cy + Math.sin(b + 0.17) * 170]].map(([x, y]) => [Math.max(SX, Math.min(SX + FW, x)), Math.max(SY, Math.min(SY + FH, y))]), '#b3a493'); }
          R(ctx, SX, cy, FW, 1, C.ink); R(ctx, cx, SY, 1, FH, C.ink);
          for (const r of [48, 42]) for (let i = 0; i < 200; i++) P(ctx, cx + Math.cos(i * 0.0314) * r, cy + Math.sin(i * 0.0314) * r, C.ink);
          centre(ctx, String(Math.max(1, n)), cx, cy - 27, C.ink, 8);
          if (Math.sin(t * 60) > 0.6) R(ctx, SX + ((t * 977) % FW), SY, 1, FH, '#fffaf0');
        }
      }
      // curtains: scalloped folds that slide apart
      const cw = Math.round((FW / 2 + 6) * (1 - open) + 12);
      for (const s of [0, 1]) for (let i = 0; i < cw; i++) {
        const f = (i / Math.max(6, cw / 13)) % 1, x = s ? SX + FW + 6 - i : SX - 7 + i;
        R(ctx, x, SY - 8, 1, FH + 14 + Math.round(Math.sin(f * 3.14) * 3), f < 0.15 ? '#4f1830' : f < 0.4 ? '#8e2538' : f < 0.65 ? '#c23a42' : f < 0.85 ? '#8e2538' : '#6b1c33');
      }
      for (let x = SX - 10; x < SX + FW + 10; x++) { const f = ((x - SX + 10) % 32) / 32, h = 9 + Math.round(Math.sin(f * 3.14) * 6); R(ctx, x, 4, 1, h, f < 0.12 ? '#4f1830' : f < 0.5 ? '#ad2f3f' : '#8e2538'); R(ctx, x, 4 + h, 1, 2, '#f3bd58'); }
      if (dim) { ctx.globalAlpha = 0.42 * dim; R(ctx, 0, 158, 480, 112, '#07040c'); R(ctx, 0, 0, SX - 10, 158, '#07040c'); R(ctx, SX + FW + 10, 0, SX, 158, '#07040c'); ctx.globalAlpha = 1; }
      if (playing) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.07 + 0.02 * Math.sin(t * 7); poly(ctx, [[SX, 158], [SX + FW, 158], [470, 270], [10, 270]], m.light); ctx.restore(); }
      // us
      const L = st.lean * 13, jump = m.scary && st.ev !== null && st.ev < 0.25 ? Math.round(Math.sin((st.ev / 0.25) * 3.14) * 9) : 0, br = Math.round(Math.sin(t * 1.7) * 0.6);
      const person = (im, x, y, a) => { ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.imageSmoothingEnabled = false; for (let r = 0; r < 72; r++) ctx.drawImage(im, 0, r, 64, 1, Math.round(a * (72 - r) * 0.13), r, 64, 1); ctx.restore(); };
      person(him, 174 + L * 0.5, 168 + br - jump, st.lean * 0.6); person(her, 242 - L, 170 - br - jump, -st.lean);
      ctx.drawImage(sofa, 130, 212); ctx.drawImage(bucket, 326, 196);
      if (playing) { // screen light along the top edges
        ctx.globalAlpha = 0.5; R(ctx, 138, 220, 204, 1, m.light); ctx.globalAlpha = 1;
        ORDER.forEach((id, i) => { if (st.found.has(id)) return; const k = (t * 0.7 + i * 0.6) % 2; if (k > 0.5) return; const r = HOT[id], x = r.x + Math.round(r.w * 0.7), y = r.y + Math.round(r.h * 0.18), n = k < 0.12 || k > 0.38 ? 1 : 3; R(ctx, x - n, y, n * 2 + 1, 1, C.y3); R(ctx, x, y - n, 1, n * 2 + 1, C.y3); });
        const sel = st.focus >= 0 ? HOT[ORDER[st.focus]] : null;
        if (sel) for (const [x, y, a, b] of [[sel.x, sel.y, 1, 1], [sel.x + sel.w, sel.y, -1, 1], [sel.x, sel.y + sel.h, 1, -1], [sel.x + sel.w, sel.y + sel.h, -1, -1]]) { R(ctx, a > 0 ? x : x - 7, y, 7, 2, C.y3); R(ctx, x - (a > 0 ? 0 : 2), b > 0 ? y : y - 7, 2, 7, C.y3); }
      }
      for (const b of st.bits) if (b.h) { const x = Math.round(b.x + Math.sin(b.life * 3) * 3), y = Math.round(b.y); art(ctx, heart, x + 1, y + 1, C.r0); art(ctx, heart, x, y, C.r4); } else corn(ctx, b.x, b.y, b.i);
      // tickets in front of everything until they are torn
      if (!show || t < 1.1) {
        if (!show) { ctx.globalAlpha = 0.5; R(ctx, 0, 0, 480, 270, '#0b0610'); ctx.globalAlpha = 1; }
        const k = show ? t : 0, y = Math.round((show ? 0 : Math.max(0, 1 - t * 2.5) ** 2 * 160) + 74 + Math.sin(t * 2) * (show ? 0 : 2) + k * k * 210 - k * 40);
        ctx.globalAlpha = 0.4; R(ctx, 92 - k * 70, y + 5, 150, 112, '#07040c'); R(ctx, 243 + k * 70, y + 5, 150, 112, '#07040c'); ctx.globalAlpha = 1;
        ctx.drawImage(ticket(m, m.ticket.seats[0]), Math.round(89 - k * 70), y); ctx.drawImage(ticket(m, m.ticket.seats[1]), Math.round(240 + k * 70), y);
      }
      if (st.done && st.doneT < 8) { const y = Math.round(-26 + 50 * (1 - (1 - Math.min(1, st.doneT * 2)) ** 3)); box(ctx, 180, y, 120, 24, '#2f55b0', '#7fa0e8', '#1f3a80'); centre(ctx, 'THE END', 241, y + 6, C.r0, 2); centre(ctx, 'THE END', 240, y + 5, C.y3, 2); }
    },
    pointer(x, y, type = 'down') { if (type !== 'down') return; st.focus = -1; if (st.stage === 'ticket') return tear(); const h = hit(x, y); if (h) activate(h); },
    key(e) {
      const k = e?.key;
      if (st.stage === 'ticket') { if (k === 'Enter' || k === ' ' || k === 'e') tear(); else return; } else if (k === 'ArrowRight' || k === 'ArrowDown') st.focus = (st.focus + 1) % 3;
      else if (k === 'ArrowLeft' || k === 'ArrowUp') st.focus = (Math.max(0, st.focus) + 2) % 3;
      else if ((k === 'Enter' || k === ' ') && st.focus >= 0) activate(ORDER[st.focus]);
      else return;
      e.preventDefault?.();
    },
    exit() { setMusic('cinema'); api = null; st.bits = []; },
  };
}
