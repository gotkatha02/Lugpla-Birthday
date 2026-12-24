// Lying down, looking up at someone who tucks the blanket in and rubs a tired leg.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, clamp } from '../birthday/px.js';
import { blob, fill, limb } from '../trips/paint.js';
import { closeup } from '../gifts/closeup.js';
import { layer, limbOn, fanPalm, SKIN_B } from './art.js';

const TIE = ['#121019', '#1e1b25', '#312c35', '#5a4f50', '#a8947c', '#dcc8a6'];
const KNIT = ['#8d8290', '#b0a5aa', '#cfc6c2', '#e6dfd6', '#f6f1e8', '#fffdf6'];
const PURPLE = ['#3c2360', '#573488', '#7548ac', '#9a72c8'];
// Uneven bleached patches on black cloth.
const dye = (x, y) => { const v = Math.sin(x * 0.061 + Math.sin(y * 0.05) * 1.7) + Math.sin(y * 0.083 - x * 0.034 + 1.4) + Math.sin(x * 0.17 + y * 0.13) * 0.45; const w = v + Math.sin(x * 0.9 + Math.sin(y * 0.31) * 3) * 0.16 + Math.sin(y * 0.74 + x * 0.22) * 0.2; return w > 1.02 ? 0.93 : w > 0.8 ? 0.72 : w > 0.62 ? 0.52 : 0.22 + Math.sin(x * 0.09 + y * 0.06) * 0.1; };

let A = null;
function paint() {
  A = {
    bg: sprite(480, 270, (p) => {
      p.each(0, 0, 480, 270, (x, y) => tone(['#c79f78', '#dcbb90', '#ecd3a8', '#f8e6c2', '#fff4da'], 0.86 - Math.hypot(x - 150, y - 60) / 560, x, y, 0.9));
      p.rect(452, 0, 5, 270, '#b98f6c'); p.rect(457, 0, 23, 270, '#8f6a56');
      p.draw(fanPalm(150, 230), 92, 26);
    }),
    curtain: sprite(98, 176, (p) => {
      p.each(1, 0, 94, 172, (x, y) => {
        if (y > 168 + Math.sin(x * 0.3) * 3) return null;
        const fold = Math.sin(x * 0.27) * 0.5 + 0.5, u = ((x + 4) % 26) - 13, v = ((y + (((x + 4) / 26) | 0) * 13) % 26) - 13, a = Math.abs(u) + Math.abs(v);
        const ring = (a > 8 && a < 12) || (Math.abs(u) < 2 && Math.abs(v) < 5) || (Math.abs(v) < 2 && Math.abs(u) < 5);
        return ring ? tone(['#a990c4', '#d6c6e4', '#f4ecf6'], 0.3 + fold * 0.6, x, y) : tone(PURPLE, 0.16 + fold * 0.62, x, y);
      });
      p.outline(PAL.outline);
    }),
    body: sprite(480, 270, ({ ctx: g }) => {
      // shorts and legs behind the bed
      layer(g, (q) => { limb(q, [[262, 190, 20], [266, 270, 18]], SKIN_B, -0.12); limb(q, [[334, 190, 21], [340, 270, 19]], SKIN_B, -0.06); }, '#4e2830');
      layer(g, (q) => { fill(q, [[236, 128], [362, 124], [370, 214], [316, 220], [300, 176], [288, 214], [240, 214]], TIE.slice(0, 4), (x, y, u) => 0.52 - Math.abs(u - 0.4) * 0.5); }, '#07060c');
      // neck, chin and the edge of a smile
      layer(g, (q) => { limb(q, [[268, 34, 17], [262, 14, 19]], SKIN_B, -0.18); }, '#4e2830');
      // shirt, leaning towards the bed
      layer(g, (q) => {
        blob(q, [[214, 24], [246, 22], [268, 40], [292, 22], [338, 26], [362, 60], [366, 104], [368, 146], [300, 152], [238, 146], [230, 104], [212, 62]], TIE, (x, y, u) => dye(x, y) - (u > 0.82 ? 0.1 : 0), 0.7);
      }, '#07060c');
      g.fillStyle = TIE[3]; for (let i = 0; i < 40; i++) g.fillRect(248 + i, Math.round(28 + Math.sin((i / 40) * Math.PI) * 15), 1, 2);
      layer(g, (q) => { limb(q, [[258, 14, 19], [250, 0, 27]], SKIN_B, 0.02); }, '#4e2830');
      g.fillStyle = SKIN_B[0]; for (let i = 0; i < 17; i++) g.fillRect(238 + i, Math.round(8 + Math.sin((i / 16) * Math.PI) * 3), 1, 1); // smile
      g.fillStyle = '#c98268'; g.fillRect(242, 13, 9, 1); g.fillStyle = '#5a3a34'; for (let i = 0; i < 9; i++) { g.fillRect(238 + i * 2, 3 + (i % 2), 1, 1); g.fillRect(243 + i, 18 + (i % 3), 1, 1); }
    }),
    // blanket over a raised knee, falling away to the right
    blanket: sprite(480, 270, ({ ctx: g }) => {
      layer(g, (q) => {
        blob(q, [[-20, 196], [10, 164], [56, 142], [96, 146], [120, 168], [140, 196], [196, 214], [280, 210], [370, 200], [500, 206], [500, 300], [-20, 300]], KNIT, (x, y) => {
          const knee = 0.8 - Math.hypot((x - 62) / 150, (y - 158) / 130) * 0.5, folds = Math.sin(x * 0.055 + y * 0.12 + Math.sin(y * 0.06) * 2) * 0.12 + Math.sin(x * 0.02 - y * 0.09) * 0.1;
          return clamp(Math.max(0.58, knee) + folds * 1.5 - (y > 250 ? 0.1 : 0) + ((x + y * 2) % 7 === 0 ? 0.05 : 0), 0.05, 0.98);
        }, 0.7);
      }, '#6f6070');
      for (const [a, b, c, d, e, f] of [[128, 190, 150, 230, 136, 268], [150, 208, 200, 236, 260, 262], [60, 160, 84, 206, 70, 262], [300, 214, 340, 240, 420, 246]]) for (let i = 0; i <= 60; i++) { const k = i / 60, m = 1 - k; g.fillStyle = KNIT[i % 5 ? 1 : 2]; g.fillRect(Math.round(m * m * a + 2 * m * k * c + k * k * e), Math.round(m * m * b + 2 * m * k * d + k * k * f), 2, 1); }
      for (let x = 0; x < 480; x += 5) { g.fillStyle = '#d88a90'; g.fillRect(x, 262 + Math.round(Math.sin(x * 0.03) * 3), 3, 2); }
    }),
    // arms are separate so the hands can move
    far: sprite(480, 270, ({ ctx: g }) => {
      limbOn(g, [[214, 82, 15], [178, 122, 13], [140, 146, 11], [112, 158, 11]], SKIN_B, -0.08, '#4e2830');
      for (const [x, y] of [[84, 154], [82, 162], [86, 170]]) limbOn(g, [[112, y - 2, 6.5], [98, y - 3, 6], [x, y, 5]], SKIN_B, -0.02, '#4e2830');
      layer(g, (q) => blob(q, [[206, 34], [236, 40], [236, 92], [212, 102], [186, 84]], TIE, (x, y) => dye(x + 60, y) - 0.04, 0.7), '#07060c');
    }),
    near: sprite(480, 270, ({ ctx: g }) => {
      limbOn(g, [[352, 92, 18], [312, 140, 15], [250, 172, 12.5], [206, 186, 12], [184, 190, 13]], SKIN_B, 0.06, '#4e2830');
      for (const [x, y] of [[146, 178], [140, 187], [144, 196], [152, 204]]) limbOn(g, [[182, y + (190 - y) * 0.3, 7.5], [164, y - 3, 7], [x, y, 5.6]], SKIN_B, 0.08, '#4e2830');
      limbOn(g, [[190, 180, 7], [178, 170, 6.6], [164, 166, 5.6]], SKIN_B, 0.1, '#4e2830');
      layer(g, (q) => blob(q, [[320, 34], [356, 44], [376, 84], [368, 118], [330, 122], [310, 92]], TIE, (x, y) => dye(x - 30, y + 40) + 0.04, 0.7), '#07060c');
    }),
  };
}

const PARTS = [
  { id: 'hand', x: 134, y: 158, w: 74, h: 52 }, { id: 'blanket', x: 214, y: 206, w: 150, h: 48 }, { id: 'knee', x: 20, y: 146, w: 72, h: 62 },
  { id: 'smile', x: 222, y: 0, w: 60, h: 32 }, { id: 'palm', x: 116, y: 60, w: 74, h: 66 },
];
const SAY = {
  hand: 'มือค่อยๆ นวดให้เบาๆ', blanket: 'ผ้าห่มนุ่มๆ ห่มให้มิดชิด', knee: 'พักเยอะๆ นะ เดี๋ยวดูแลเอง', smile: 'ก้มหน้าอยู่ แต่เห็นนะว่ายิ้ม', palm: 'ต้นปาล์มต้นเดิม อยู่เป็นเพื่อนข้างเตียง',
};
export const careScene = closeup({
  parts: PARTS,
  start: 'แตะมือหรือผ้าห่มดู',
  finale: 'ขอบคุณที่ดูแลกันนะ',
  enter(st) { if (!A) paint(); st.rub = 0; st.tuck = 0; },
  update(st, dt, fx) { st.rub = Math.max(0, st.rub - dt * 0.5); st.tuck = Math.max(0, st.tuck - dt * 0.9); if (st.rub > 0.1 && Math.random() < dt * 4) fx.hearts(150 + Math.random() * 40, 160, 1); },
  tap(id, st, fx, api) {
    api.sfx(id === 'hand' ? 'sparkle' : 'pop');
    if (id === 'hand' || id === 'knee') st.rub = 1; if (id === 'blanket') st.tuck = 1; if (id === 'smile') fx.hearts(252, 26, 5);
    return SAY[id];
  },
  draw(ctx, st) {
    const breathe = Math.sin(st.t * 1.5) > 0.2 ? 1 : 0, m = Math.sin(st.t * 7) * Math.min(1, st.rub * 2) * 3, idle = Math.sin(st.t * 1.5) * 0.8;
    ctx.drawImage(A.bg, 0, 0); blit(ctx, A.curtain, -2 + Math.sin(st.t * 0.8) * 1.4, 0);
    blit(ctx, A.body, 0, breathe); blit(ctx, A.far, idle, breathe);
    // the blanket is laid in strips so a tuck can ripple through it
    if (st.tuck > 0) for (let x = 0; x < 480; x += 4) ctx.drawImage(A.blanket, x, 0, 4, 270, x, Math.round(Math.sin(x * 0.04 - st.t * 9) * 4 * st.tuck * Math.min(1, x / 180)), 4, 270); else ctx.drawImage(A.blanket, 0, 0);
    if (st.tuck > 0) { ctx.fillStyle = KNIT[3]; ctx.fillRect(0, 266, 480, 4); }
    blit(ctx, A.near, m + idle, Math.abs(m) * 0.4 + breathe);
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#f6e2d2'; ctx.fillRect(0, 0, 480, 270); ctx.globalCompositeOperation = 'source-over'; // lamp light
  },
});
