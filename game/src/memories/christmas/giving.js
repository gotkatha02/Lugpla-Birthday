// The cutscene: they give each other their Christmas presents. It starts from the snow globe.
import * as house from '../../art/house.js';
import { drawCharacter } from '../../art/characters.js';
import { PAL } from '../../art/palette.js';
import { setMusic, duck } from '../../core/audio.js';
import { C, R, P, box, line, ellipse, poly, glow, bake, canvas, rng, art, heart, bigText, gift, GIFTS } from './px.js';
import { drawBackdrop } from './scene.js';
import { drawFactory } from './factory.js';
import { drawMiniGift, drawBigTree } from './room.js';
import { drawRibbonBox, drawUnwrap, chargingCase } from './unwrap.js';
import { portrait, arms } from './portraits.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const span = (s, a, b) => clamp((s - a) / (b - a));
const mix = (a, b, k) => a + (b - a) * k;

/* ---- the globe on the coffee table: 18x20 ---- */
let globe;
export function drawGlobe(ctx, x, y, t) {
  globe ||= bake(18, 20, (g) => {
    ellipse(g, 9, 8, 8, 8, C.ink); ellipse(g, 9, 8, 7, 7, C.n2); ellipse(g, 9, 7, 6, 5, C.n3); ellipse(g, 9, 13, 6, 2, C.i2);
    poly(g, [[9, 3], [12.5, 8], [5.5, 8]], C.g3); poly(g, [[9, 5], [13.5, 12], [4.5, 12]], C.g2); P(g, 9, 2, C.y2); P(g, 7, 9, C.r4); P(g, 10, 10, C.y1);
    R(g, 5, 10, 2, 4, C.n1); R(g, 5, 9, 2, 2, C.c3); R(g, 11, 10, 2, 4, C.c4); R(g, 11, 9, 2, 2, C.c3); R(g, 5, 8, 2, 1, C.m0); R(g, 11, 8, 2, 1, C.w1);
    R(g, 2, 14, 14, 6, C.ink); R(g, 3, 15, 12, 2, C.w4); R(g, 3, 17, 12, 2, C.w2); R(g, 6, 16, 6, 2, C.y1);
  });
  ctx.drawImage(globe, x, y);
  for (let i = 0; i < 5; i++) P(ctx, x + 5 + ((i * 5) % 9), y + 3 + ((t * 3 + i * 2.3) % 10), C.i3);
  P(ctx, x + 5, y + 4, C.i3); P(ctx, x + 4, y + 6, C.i3);
}

/* ---- shot: the globe, large ---- */
function globeShot(ctx, s, t) {
  drawBackdrop(ctx, t);
  const k = 1 - span(s, 0.5, 1.7), cx = 240 + Math.round(Math.sin(s * 26) * 7 * k * (s > 0.35 ? 1 : 0)), cy = 126, r = 82;
  ctx.globalAlpha = 0.35; ellipse(ctx, 240, 246, 84, 7, C.r0); ctx.globalAlpha = 1;
  ellipse(ctx, cx, cy, r + 3, r + 3, C.ink); ellipse(ctx, cx, cy, r + 2, r + 2, C.i1); ellipse(ctx, cx, cy, r, r, C.n1);
  ctx.save(); ctx.beginPath();
  for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); ctx.rect(cx - w, cy + y, w * 2, 1); }
  ctx.clip();
  R(ctx, cx - r, cy - r, r * 2, 60, C.n1); R(ctx, cx - r, cy - 30, r * 2, 50, C.n2); R(ctx, cx - r, cy + 15, r * 2, 30, C.n3);
  ellipse(ctx, cx - 44, cy + 54, 60, 26, C.n4); ellipse(ctx, cx + 46, cy + 58, 66, 28, C.n4); ellipse(ctx, cx, cy + 74, 90, 30, C.i2); ellipse(ctx, cx - 10, cy + 76, 80, 28, C.i3);
  drawBigTree(ctx, cx - 31, cy - 48, t);
  drawCharacter(ctx, 'me', 'right', 0, cx - 32, cy + 64, t); drawCharacter(ctx, 'partner', 'left', 0, cx + 32, cy + 64, t);
  const f = rng(12);
  for (let i = 0; i < 90; i++) { // the shake throws the snow up, then it settles
    const a = f() * 6.28 + s * (1 + k * 5) * (i % 2 ? 1 : -1), d = f() * r, y0 = f() * 170;
    const x = cx + Math.cos(a) * d, y = k > 0.02 ? cy + Math.sin(a) * d * 0.9 : cy - r + ((y0 + s * 16) % 170);
    R(ctx, x, y, i % 4 ? 1 : 2, i % 4 ? 1 : 2, C.i3);
  }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.5; for (let a = 3.5; a < 4.5; a += 0.012) R(ctx, cx + Math.cos(a) * 72, cy + Math.sin(a) * 72, 4, 4, C.i3); ctx.globalAlpha = 0.25; for (let a = 0.3; a < 1; a += 0.012) R(ctx, cx + Math.cos(a) * 75, cy + Math.sin(a) * 75, 2, 2, C.i3); ctx.restore();
  poly(ctx, [[cx - 58, 194], [cx + 58, 194], [cx + 72, 246], [cx - 72, 246]], C.ink); poly(ctx, [[cx - 56, 196], [cx + 56, 196], [cx + 69, 244], [cx - 69, 244]], C.w2);
  poly(ctx, [[cx - 56, 196], [cx + 56, 196], [cx + 59, 206], [cx - 59, 206]], C.w4); R(ctx, cx - 56, 196, 112, 1, C.w5); R(ctx, cx - 68, 238, 136, 5, C.w1);
  box(ctx, cx - 28, 212, 56, 19, C.y1, C.y3, C.y0); art(ctx, heart, cx - 3, 218, C.r3); art(ctx, heart, cx - 17, 218, C.r3); art(ctx, heart, cx + 11, 218, C.r3);
}

/* ---- shots in the room ---- */
let stage, sg;
const HIDDEN = new Set(['dream-gift', 'gift-airpods', 'xmas-globe']);
function room(t, people, all) {
  if (!stage) [stage, sg] = canvas(480, 270);
  const m = givingScene.room, th = 'christmas';
  house.drawHouse(sg, t, th); m.drawBack(sg, t);
  [
    ...house.PROPS.map((p) => ({ y: p.baseY, draw: () => p.draw(sg, t, th) })),
    ...m.objects.filter((o) => all || !HIDDEN.has(o.id)).map((o) => ({ y: o.sortY ?? o.y + o.h, draw: () => o.draw(sg, t) })),
    ...people.map((p) => ({ y: p.y, draw: () => { drawCharacter(sg, p.who, p.dir, p.f || 0, p.x, p.y - (p.hop || 0), t); p.hold?.(p); } })),
  ].sort((a, b) => a.y - b.y).forEach((i) => { sg.save(); i.draw(); sg.restore(); });
  house.drawForeground(sg, t, th);
}
// Whole-number zooms only, so every pixel stays square.
function look(ctx, z, x, y) {
  const w = 480 / z, h = 270 / z;
  const sx = Math.round(Math.max(0, Math.min(480 - w, x - w / 2)) * z) / z, sy = Math.round(Math.max(0, Math.min(270 - h, y - h / 2)) * z) / z;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(stage, sx, sy, w, h, 0, 0, 480, 270);
  return (px, py) => [Math.round((px - sx) * z), Math.round((py - sy) * z)];
}
const step = (d) => 1 + (Math.floor(d / 8) % 4);
const bigPresent = (dx, dy) => (p) => gift(sg, Math.round(p.x + dx) - 9, Math.round(p.y + dy) - 16, 19, 17, GIFTS[0][0], C.y2, C.y0);
const ribbonBox = (dx, dy) => (p) => {
  const x = Math.round(p.x + dx) - 7, y = Math.round(p.y + dy) - 13;
  box(sg, x, y, 14, 14, C.c4, C.i3, C.c2); R(sg, x + 6, y + 1, 2, 12, '#8b2547');
  art(sg, ['aa.....aa', 'abaa.aaba', 'abbaaabba', '.aaaaaaa.', '.aa.a.aa.', 'aa..a..aa'], x + 3, y + 4, { a: '#641a37', b: '#c0587a' });
};
function bubble(ctx, [x, y], k, mark) {
  const s = k < 0.3 ? Math.round(k * 20) : 0; y -= s ? 0 : Math.round(Math.sin(k * 9) * 1.5);
  ellipse(ctx, x, y - 13, 13, 12, C.ink); poly(ctx, [[x - 4, y - 4], [x + 5, y - 4], [x, y + 4]], C.ink); ellipse(ctx, x, y - 13, 12, 11, C.i3); poly(ctx, [[x - 3, y - 5], [x + 4, y - 5], [x, y + 2]], C.i3);
  if (mark === '!') { R(ctx, x - 2, y - 21, 4, 10, C.r3); R(ctx, x - 2, y - 9, 4, 4, C.r3); } else bigHeart(ctx, x, y - 13, 2, C.r3, C.r5);
}
function bigHeart(ctx, x, y, s, a, b) {
  heart.forEach((row, j) => [...row].forEach((c, i) => { if (c === '#') R(ctx, x + (i - 3.5) * s, y + (j - 3) * s, s, s, a); }));
  R(ctx, x - 2.5 * s, y - 2 * s, s, s, b);
}
const SPOT = 176; // the line on the floor where they meet, in front of the tree
const HER = 306, HIM = 278;

function walkIn(ctx, s, t) {
  const k = span(s, 0.2, 2.7), x = mix(206, HIM - 4, k), seen = s > 2.9;
  room(t, [
    { who: 'partner', x: HER, y: SPOT, dir: seen ? 'left' : 'up', hop: seen ? Math.abs(Math.sin(span(s, 2.9, 3.3) * Math.PI)) * 5 : 0 },
    { who: 'me', x, y: SPOT + 1, dir: 'right', f: k > 0 && k < 1 ? step(x - 206) : 0, hold: bigPresent(11, -4) },
  ]);
  const at = look(ctx, 2, mix(262, 292, ease(s / 3)), 138);
  if (seen) bubble(ctx, at(HER, SPOT - 40), span(s, 2.9, 3.6), '!');
}
function handOver(ctx, s, t) {
  const k = ease(span(s, 0.7, 1.4)), hop = s > 1.7 && s < 2.9 ? Math.abs(Math.sin((s - 1.7) * 7.8)) * 5 : 0, shake = s > 3 ? Math.sin(s * 30) * 1.5 : 0;
  room(t, [
    { who: 'me', x: HIM - 4, y: SPOT, dir: 'right' },
    { who: 'partner', x: HER, y: SPOT + 1, dir: 'left', hop, hold: (p) => bigPresent(mix(-21, -11, k) + shake, -4 - hop)(p) },
  ]);
  const at = look(ctx, 3, 292, 152);
  if (s > 1.7) bubble(ctx, at(HER + 6, SPOT - 42), s - 1.7, 'heart');
}
function giveBack(ctx, s, t) {
  const k = ease(span(s, 1.2, 1.9)), out = ease(span(s, 0.3, 0.9)), hop = s > 2.2 ? Math.abs(Math.sin(span(s, 2.2, 3.2) * Math.PI * 2)) * 4 : 0;
  room(t, [
    { who: 'partner', x: HER, y: SPOT, dir: 'left' },
    { who: 'me', x: HIM - 4, y: SPOT + 1, dir: 'right', hop, hold: out > 0 ? (p) => ribbonBox(mix(mix(27, 21, out), 10, k), mix(-2, -5, out) - hop)(p) : null },
  ]);
  const at = look(ctx, 3, 292, 152);
  if (s > 2.2) bubble(ctx, at(HIM - 10, SPOT - 42), s - 2.2, '!');
}
function together(ctx, s, t) {
  const k = ease(span(s, 0.3, 1.2)), walking = k > 0 && k < 1;
  const a = mix(HIM - 4, 286, k), b = mix(HER, 298, k);
  room(t, [
    { who: 'me', x: a, y: SPOT, dir: 'right', f: walking ? step(a * 2) : 0 },
    { who: 'partner', x: b, y: SPOT + 1, dir: 'left', f: walking ? step(b * 2) : 0 },
  ]);
  const at = look(ctx, 3, 292, 150), h = span(s, 1.3, 1.6);
  if (h > 0) {
    const [x, y] = at(292, SPOT - 47), beat = Math.sin(t * 7) > 0.4 ? 1 : 0;
    glow(ctx, x, y, 34, C.r4, 0.07, 3); bigHeart(ctx, x + 1, y + 2, Math.round(h * 4) + beat, C.r0, C.r0); bigHeart(ctx, x, y, Math.round(h * 4) + beat, C.r3, C.r5);
    risingHearts(ctx, s - 1.3, at(292, SPOT - 18), 70);
  }
}
function wide(ctx, s, t) {
  room(t, [{ who: 'me', x: 282, y: SPOT + 4, dir: 'down' }, { who: 'partner', x: 304, y: SPOT + 4, dir: 'down' }], true);
  look(ctx, 1, 240, 135);
  risingHearts(ctx, s, [293, 150], 60);
  const k = ease(s / 0.9), y = Math.round(mix(-34, 24, k));
  R(ctx, 184, 0, 1, Math.max(0, y), C.y0); R(ctx, 295, 0, 1, Math.max(0, y), C.y0);
  box(ctx, 176, y, 128, 28, C.r2, C.r4, C.r1); R(ctx, 179, y + 3, 122, 1, C.y1); R(ctx, 179, y + 24, 122, 1, C.y1);
  for (const [word, x] of [['MERRY', 188], ['CHRISTMAS', 229]]) { bigText(ctx, word, x + 1, y + 10, C.r0); bigText(ctx, word, x, y + 9, C.y3); }
}
function risingHearts(ctx, s, [x, y], w, gap = 0) {
  for (let i = 0; i < 12; i++) {
    const a = s - i * 0.28; if (a < 0) continue;
    const q = (a % 3) / 3, px = x + (i % 2 ? gap : -gap) + Math.sin(i * 2.4) * w * (0.4 + q * 0.6) + Math.sin(a * 3 + i) * 4;
    ctx.globalAlpha = clamp((1 - q) * 2); art(ctx, heart, Math.round(px), Math.round(y - q * 90), [C.r4, C.pink, C.r3][i % 3]);
  }
  ctx.globalAlpha = 1;
}

/* ---- shot: the big present opens ---- */
function opening(ctx, s, t) {
  drawBackdrop(ctx, t);
  const j = s > 0.5 && s < 2.2 ? Math.round(Math.sin(s * 34) * (1 + s)) : 0, up = ease(span(s, 2.3, 3)), x = 168 + j, y = 122;
  ctx.globalAlpha = 0.35; ellipse(ctx, 240, 244, 92, 7, C.r0); ctx.globalAlpha = 1;
  if (up > 0) { // light from inside
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.3 + Math.sin(t + i) * 0.05, L = 210 * up; ctx.globalAlpha = 0.3; poly(ctx, [[232 + (i - 3) * 16, 146], [248 + (i - 3) * 16, 146], [240 + Math.cos(a + 0.09) * L, 146 + Math.sin(a + 0.09) * L], [240 + Math.cos(a - 0.09) * L, 146 + Math.sin(a - 0.09) * L]], C.y1); }
    ctx.restore(); R(ctx, x + 6, 140, 132, 8, C.y3);
  }
  R(ctx, x, y + 22, 144, 100, C.ink); R(ctx, x + 1, y + 23, 142, 98, C.r3); R(ctx, x + 1, y + 23, 4, 98, C.r4); R(ctx, x + 133, y + 23, 10, 98, C.r2); R(ctx, x + 1, y + 113, 142, 8, C.r2);
  for (let j2 = 0; j2 < 5; j2++) for (let i = 0; i < 7; i++) { const sx = x + 13 + i * 19 + (j2 % 2) * 8, sy = y + 34 + j2 * 17; if (sx > x + 134) continue; art(ctx, ['..#..', '#.#.#', '.###.', '#.#.#', '..#..'], sx, sy, C.r4); }
  R(ctx, x + 61, y + 23, 22, 98, C.y1); R(ctx, x + 61, y + 23, 4, 98, C.y3); R(ctx, x + 78, y + 23, 5, 98, C.y0);
  const ly = Math.round(y - 2 - up * 150), lx = Math.round(x - 6 + up * 44);
  R(ctx, lx, ly, 156, 28, C.ink); R(ctx, lx + 1, ly + 1, 154, 26, C.r3); R(ctx, lx + 1, ly + 1, 154, 3, C.r5); R(ctx, lx + 143, ly + 4, 12, 23, C.r2); R(ctx, lx + 1, ly + 24, 154, 3, C.r1);
  R(ctx, lx + 67, ly + 1, 22, 26, C.y1); R(ctx, lx + 67, ly + 1, 4, 26, C.y3); R(ctx, lx + 84, ly + 1, 5, 26, C.y0);
  const cx = lx + 78;
  for (const m of [-1, 1]) {
    const f = (l) => l.map(([a, b]) => [cx + a * m, ly + b]);
    poly(ctx, f([[0, -2], [14, -26], [36, -32], [46, -20], [36, -4], [12, 4]]), C.ink); poly(ctx, f([[2, -3], [15, -24], [35, -30], [43, -20], [34, -6], [12, 2]]), m < 0 ? C.y2 : C.y1); poly(ctx, f([[10, -5], [18, -18], [32, -22], [35, -17], [28, -9]]), C.y0);
    poly(ctx, f([[2, 0], [12, 2], [30, 20], [20, 22]]), C.y0);
  }
  box(ctx, cx - 8, ly - 9, 17, 14, C.y2, C.y3, C.y0);
}
function confetti(ctx, s, n = 60) {
  const f = rng(77), cols = [C.r4, C.y2, C.g4, C.i1, C.pink];
  for (let i = 0; i < n; i++) {
    const vx = (f() - 0.5) * 330, vy = -90 - f() * 150, x = 240 + vx * s * 0.8, y = 170 + vy * s + 75 * s * s;
    if (y < 270) R(ctx, x, y, 3, Math.sin(s * 9 + i) > 0 ? 3 : 1, cols[i % 5]);
  }
}
function reveal(ctx, s, t) {
  drawBackdrop(ctx, t);
  const on = clamp((s - 0.5) * 1.6), slide = [];
  for (let i = 0; i < 4; i++) slide.push({ p: ((s * 0.2 + i * 0.29) % 1.2) - 0.05, k: i });
  drawFactory(ctx, { t, lamp: on, rot: s * 1.3, belt: s * on * 1.5, slide, bells: s < 2.5 ? 1 - s / 2.5 : 0, door: ease(span(s, 1.6, 2)), pack: 0, rush: 0 });
  confetti(ctx, s);
}

/* ---- shots: their faces ---- */
const soft = {};
function dreamy(ctx, t, name) {
  soft[name] ||= bake(480, 270, (g) => {
    const cols = name === 'tree' ? ['#1c2433', '#22323a', '#2a4242', '#345048', '#46563f'] : ['#1d1a3a', '#262650', '#343666', '#4c4574', '#6a5078'];
    cols.forEach((c, i) => { R(g, 0, i * 54, 480, 54, c); if (i) for (let y = 1; y < 12; y++) for (let x = (y % 2) * 2; x < 480; x += 2 + (y >> 2) * 2) P(g, x, i * 54 - y, c); });
    const r = rng(name === 'tree' ? 8 : 31);
    for (let i = 0; i < 34; i++) glow(g, r() * 480, r() * 250, 9 + r() * 24, PAL.bulbs[i % 5], 0.09 + r() * 0.06, 2);
  });
  ctx.drawImage(soft[name], 0, 0);
  for (let i = 0; i < 26; i++) { const x = (i * 97 + Math.sin(t * 0.7 + i) * 12) % 480, y = (i * 53 - t * (5 + (i % 5) * 2)) % 270; ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 2 + i); R(ctx, x, (y + 270) % 270, 2, 2, C.y2); }
  ctx.globalAlpha = 1;
}
function sparkles(ctx, s, x, y, rx, ry) {
  for (let i = 0; i < 9; i++) {
    const k = (s * 0.9 + i * 0.31) % 1.4; if (k > 0.6) continue;
    const a = i * 2.4 + Math.floor((s * 0.9 + i * 0.31) / 1.4), px = Math.round(x + Math.cos(a) * rx), py = Math.round(y + Math.sin(a) * ry), n = k < 0.15 || k > 0.45 ? 2 : 5;
    R(ctx, px - n, py, n * 2 + 1, 1, C.y3); R(ctx, px, py - n, 1, n * 2 + 1, C.y3);
  }
}
let twice;
function herSmile(ctx, s, t) {
  dreamy(ctx, t, 'tree');
  const glad = s > 1.3, bob = Math.round(Math.sin(s * (glad ? 6 : 2.4)) * (glad ? 2 : 1)), y = 86 + bob, blink = !glad && s % 1.1 > 1;
  portrait(ctx, 'partner', 240, y, glad ? 'happy' : blink ? 'blink' : 'wide', glad ? 'laugh' : 'o');
  if (!twice) twice = canvas(52, 52);
  twice[1].clearRect(0, 0, 52, 52); drawMiniGift(twice[1], 0, 0, t);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(twice[0], 0, 0, 52, 52, 188, y + 56, 104, 104);
  arms(ctx, 'partner', 240, y + 128, y, 54);
  sparkles(ctx, s, 240, y + 100, 78, 48);
  if (glad) risingHearts(ctx, s - 1.3, [236, 150], 40, 95);
}
function hisSmile(ctx, s, t) {
  dreamy(ctx, t, 'night');
  const glad = s > 1.2, bob = Math.round(Math.sin(s * (glad ? 6 : 2.4)) * (glad ? 2 : 1)), y = 86 + bob;
  portrait(ctx, 'me', 240, y, glad ? 'happy' : 'wide', glad ? 'laugh' : 'o');
  chargingCase(ctx, 240, y + 98, 1, 0.55, t, glad);
  arms(ctx, 'me', 240, y + 132, y, 40);
  sparkles(ctx, s, 240, y + 100, 78, 44);
  if (glad) notes(ctx, s - 1.2);
}
function notes(ctx, s) {
  const shapes = [['..##', '..#.#', '..#..', '###..', '###..'], ['.#####', '.#...#', '.#...#', '##..##', '##..##'], heart];
  for (let i = 0; i < 9; i++) {
    const a = s - i * 0.24; if (a < 0) continue;
    const q = (a % 2.4) / 2.4, m = i % 2 ? 1 : -1, x = Math.round(240 + m * (70 + q * 90) + Math.sin(a * 4) * 4), y = Math.round(170 - q * 110);
    ctx.globalAlpha = clamp((1 - q) * 2); art(ctx, shapes[i % 3], x + 1, y + 1, C.ink); art(ctx, shapes[i % 3], x, y, [C.y2, C.i2, C.r4][i % 3]);
  }
  ctx.globalAlpha = 1;
}

/* ---- the film ---- */
// cue: [seconds, sound]. bars: black bars as in a film.
const SHOTS = [
  { len: 3.2, say: 'เขย่าลูกแก้ว แล้วย้อนไปดูตอนให้ของขวัญกัน', draw: globeShot, cue: [[0.4, 'bells']] },
  { len: 4.2, say: 'ผมถือกล่องของขวัญมาให้แฟน', draw: walkIn, bars: true, cue: [[0.4, 'step'], [0.8, 'step'], [1.2, 'step'], [1.6, 'step'], [2, 'step'], [2.4, 'step'], [2.9, 'pop']] },
  { len: 4, say: 'แฟนรับไป แล้วลองเขย่าดู', draw: handOver, bars: true, cue: [[0.7, 'blip'], [1.7, 'sparkle']] },
  { len: 3.2, say: 'ข้างในมีอะไรนะ', draw: opening, cue: [[0.6, 'step'], [1.1, 'step'], [1.6, 'step'], [2.3, 'open']], flash: true },
  { len: 5.2, say: 'โรงงานของขวัญ Dream Gift Factory!', draw: reveal, cue: [[0.5, 'win'], [1.7, 'pop']], flash: true },
  { len: 4.2, say: 'รอยยิ้มของแฟน', draw: herSmile, bars: true, cue: [[1.3, 'sparkle']] },
  { len: 3.8, say: 'แล้วแฟนก็มีของขวัญให้ผมเหมือนกัน', draw: giveBack, bars: true, cue: [[0.4, 'blip'], [2.2, 'pop']] },
  { len: 3.6, say: 'กล่องสีขาว ผูกโบว์สีแดง', draw: (ctx, s, t) => drawUnwrap(ctx, t, { untie: span(s, 0.7, 2), open: span(s, 2.2, 3.4) }), cue: [[0.7, 'pop'], [2.2, 'open']] },
  { len: 3.4, say: 'AirPods 5!', draw: (ctx, s, t) => drawUnwrap(ctx, t, { untie: 1, open: 1, flip: span(s, 0.1, 1.4), play: s > 1.6 }), cue: [[0.4, 'sparkle']] },
  { len: 4.2, say: 'ได้หูฟังใหม่แล้ว', draw: hisSmile, bars: true, cue: [[1.2, 'win']] },
  { len: 5, say: 'ขอบคุณสำหรับของขวัญนะ', draw: together, bars: true, cue: [[1.3, 'sparkle']] },
  { len: Infinity, say: 'สุขสันต์วันคริสต์มาส\nแตะเพื่อกลับเข้าห้อง', draw: wide, cue: [[0.1, 'bells']] },
];
const FADE = 0.3;
const st = { i: 0, s: 0, t: 0 };
let api = null;

function cut(i) {
  if (i >= SHOTS.length) { api?.close?.(); return; }
  st.i = i; st.s = 0; api?.caption?.(SHOTS[i].say);
}

export const givingScene = {
  room: null, // set by christmas.js
  enter(a) { api = a || null; st.t = 0; setMusic('musicbox'); duck(false); cut(0); },
  update(dt) {
    const shot = SHOTS[st.i], from = st.s;
    st.t += dt; st.s += dt;
    for (const [at, name] of shot.cue) if (from < at && st.s >= at) api?.sfx?.(name);
    if (st.s >= shot.len) cut(st.i + 1);
  },
  draw(ctx) {
    const { i, s, t } = st, shot = SHOTS[i];
    shot.draw(ctx, s, t);
    if (shot.bars) { R(ctx, 0, 0, 480, 18, C.m0); R(ctx, 0, 252, 480, 18, C.m0); }
    // each shot fades from the last; the big reveal goes through light instead of dark
    const lit = SHOTS[i - 1]?.flash, veil = Math.max(1 - s / (lit && shot.flash ? 0.6 : FADE), 1 - (shot.len - s) / FADE, 0), out = shot.len - s < FADE;
    if (veil > 0) { ctx.globalAlpha = Math.min(1, Math.ceil(veil * 6) / 6); R(ctx, 0, 0, 480, 270, (out ? shot.draw === opening : shot.draw === reveal) ? C.i3 : C.m0); ctx.globalAlpha = 1; }
  },
  pointer(x, y, type = 'down') { if (type === 'down' && st.s > 0.35) cut(st.i + 1); },
  key(e) { if (!e.repeat && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') && st.s > 0.35) { e.preventDefault?.(); cut(st.i + 1); } },
  exit() { setMusic('christmas'); api = null; },
};
