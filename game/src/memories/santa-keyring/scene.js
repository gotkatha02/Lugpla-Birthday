// Close-up of the plush hanging from its ring. Drag it to make it swing.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, tilt, rng, halo } from '../birthday/px.js';
import { closeup } from '../gifts/closeup.js';
import { bigSanta, giftBox, RING } from './santa.js';

const HOOK = { x: 240, y: 26 }, STEP = 2, MAX = 24;
let A = null;
function paint() {
  const big = bigSanta(), r = rng(21);
  // Put the ring at the centre of a square, so every angle turns around it.
  const pad = sprite(440, 440, (p) => p.draw(big, 220 - RING.x, 220 - RING.y));
  A = {
    frames: new Map(), pad,
    bg: sprite(480, 270, (p) => {
      p.each(0, 0, 480, 212, (x, y) => tone(['#3a2030', '#54303c', '#734448', '#94605a', '#b07c6c'], 0.2 + (1 - Math.hypot((x - 240) / 300, (y - 110) / 170)) * 0.55, x, y, 1));
      p.each(0, 212, 480, 58, (x, y) => tone(R.wood.slice(0, 5), 0.74 - Math.abs(x - 240) / 480 - (y - 212) / 200, x, y, 0.7)); p.rect(0, 212, 480, 1, R.wood[5]);
      p.draw(giftBox(104, 128, 0), 34, 96); p.draw(giftBox(104, 128, 1), 344, 96);
      for (const x of [34, 344]) { for (let i = 0; i < 5; i++) p.rect(x + 4 + i, 224 + i, 102, 1, 'rgba(30,14,24,.35)'); }
      p.rect(0, 10, 480, 8, PAL.outline); p.rect(0, 11, 480, 6, R.wood[4]); p.rect(0, 11, 480, 1, R.wood[6]); p.rect(0, 16, 480, 1, R.wood[2]);
      p.rect(238, 16, 5, 8, R.gold[1]); p.rect(238, 16, 2, 8, R.gold[4]);
      for (let i = 0; i < 40; i++) p.rect(r() * 480, 22 + r() * 180, 1, 1, R.gold[3]);
    }),
    flakes: Array.from({ length: 40 }, () => [r() * 480, r() * 270, 9 + r() * 16, r() * 6, r() > 0.7 ? 2 : 1]),
    bulb: PAL.bulbs.map((c) => halo(9, 9, [[0.4, `${c}66`], [1, `${c}26`]])),
  };
}
const frame = (deg) => {
  const k = Math.round(deg / STEP) * STEP;
  if (!A.frames.has(k)) A.frames.set(k, k ? tilt(A.pad, k) : A.pad);
  return A.frames.get(k);
};

let angle = 0, speed = 0, grab = null;
const LOCAL = { bow: [-46, 6, 92, 38], face: [-40, 66, 80, 60], belt: [-42, 154, 84, 28], paw: [-78, 146, 34, 34], feet: [-38, 188, 76, 30] };
// Tap areas follow the swing.
const parts = () => Object.entries(LOCAL).map(([id, [x, y, w, h]]) => {
  const a = (angle * Math.PI) / 180, cx = x + w / 2, cy = y + h / 2;
  return { id, x: HOOK.x + cx * Math.cos(a) - cy * Math.sin(a) - w / 2, y: HOOK.y + cx * Math.sin(a) + cy * Math.cos(a) - h / 2, w, h };
});
const SAY = {
  bow: 'โบว์สีเขียวกับเงิน ผูกไว้บนหมวก', face: 'หน้าเศร้าแต่น่ากอดสุดๆ', belt: 'เข็มขัดหนังกับหัวเข็มขัดสีทอง', paw: 'ถุงมือขนฟูๆ โบกมือทักทาย', feet: 'ขาไหมพรมสีน้ำตาล เตะไปเตะมา',
};

export const santaScene = closeup({
  parts,
  start: 'แตะซานต้าดู หรือลากให้แกว่งก็ได้',
  finale: 'โฮ่ โฮ่ โฮ่ ซานต้ามาถึงบ้านเราแล้ว',
  tint: R.red[4],
  enter(st) { if (!A) paint(); angle = 0; speed = 26; grab = null; st.snow = 0; },
  update(st, dt) {
    if (grab === null) { speed += (-angle * 22 - speed * 0.55) * dt; angle += speed * dt; }
    if (Math.abs(angle) > MAX) { angle = Math.sign(angle) * MAX; speed *= -0.4; }
    st.snow = Math.max(0, st.snow - dt * 0.3);
  },
  tap(id, st, fx, api) {
    const r = parts().find((q) => q.id === id), x = r.x + r.w / 2, y = r.y + r.h / 2;
    if (id === 'bow') { api.sfx('sparkle'); fx.sparks(x, y, 20, ['#69a5a4', '#dbe0e2', '#ffffff'], 100); }
    else if (id === 'face') { api.sfx('pop'); fx.hearts(x, y - 10, 6); }
    else if (id === 'belt') { api.sfx('bells'); fx.sparks(x - 8, y, 16, [R.gold[3], R.gold[4], R.gold[5]], 80); }
    else { api.sfx('blip'); st.snow = 1; for (let i = 0; i < 12; i++) fx.add({ kind: 'spark', x: x + (Math.random() - 0.5) * r.w, y, vx: (Math.random() - 0.5) * 60, vy: -30 * Math.random(), g: 50, drag: 1, life: 1.2, color: '#fffaf0' }); }
    speed += id === 'paw' ? 70 : id === 'feet' ? -60 : 24;
    grab = null; st.held = true;
    return SAY[id];
  },
  move(x, y, st) {
    if (!st.held) return;
    const to = Math.max(-MAX, Math.min(MAX, (-Math.atan2(x - HOOK.x, Math.max(20, y - HOOK.y)) * 180) / Math.PI));
    if (grab === null) { grab = { from: to, base: angle }; return; }
    const next = Math.max(-MAX, Math.min(MAX, grab.base + to - grab.from));
    if (Math.abs(next - angle) > 0.3) speed = Math.max(-120, Math.min(120, (next - angle) * 14));
    angle = next;
  },
  up(st) { st.held = false; grab = null; },
  draw(ctx, st) {
    const t = st.t;
    ctx.drawImage(A.bg, 0, 0);
    for (let i = 0; i < 20; i++) {
      const x = 12 + i * 24, y = 19 + Math.round(Math.sin((i % 5) / 5 * Math.PI) * 5), c = i % 5, on = Math.sin(t * 2 + i * 1.9) > -0.3;
      if (Math.abs(x - 240) < 14) continue;
      if (on) blit(ctx, A.bulb[c], x - 8, y - 6);
      ctx.fillStyle = PAL.outline; ctx.fillRect(x - 1, y - 2, 4, 7); ctx.fillStyle = on ? PAL.bulbs[c] : R.ink[3]; ctx.fillRect(x, y, 2, 4);
    }
    // soft shadow on the table follows the swing
    ctx.fillStyle = 'rgba(28,12,22,.38)'; const sx = Math.round(240 - Math.sin((angle * Math.PI) / 180) * 190);
    for (let j = -4; j <= 4; j++) { const w = Math.round(48 * Math.sqrt(1 - (j / 4.5) ** 2)); ctx.fillRect(sx - w, 246 + j, w * 2, 1); }
    const im = frame(angle);
    blit(ctx, im, HOOK.x - im.width / 2, HOOK.y - im.height / 2);
    ctx.fillStyle = R.gold[1]; ctx.fillRect(238, 20, 5, 2);
    for (const [x, y, v, p, s] of A.flakes) { ctx.fillStyle = s > 1 ? '#fffaf0' : '#d9c4c4'; ctx.fillRect(Math.round((((x + Math.sin(t * 0.7 + p) * 9) % 480) + 480) % 480), Math.round((y + t * v * 1.2) % 270), s, s); }
  },
});
