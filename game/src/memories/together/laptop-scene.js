// Two hands held over a laptop late at night. Keys glow red; every squeeze sends light across them.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, halo } from '../birthday/px.js';
import { closeup } from '../gifts/closeup.js';
import { inHeart } from '../gifts/art.js';
import { drawCharacter } from '../../art/characters.js';
import { limb } from '../trips/paint.js';
import { layer, limbOn, SKIN_A, SKIN_B } from './art.js';

const DARK = ['#0e0c16', '#17151f', '#22202c', '#2e2b3a', '#3d3a4c'];
const RED = ['#3a1020', '#7d1c30', '#c42a3a', '#f4524a', '#ff9a80'];
const LABELS = ['1234567890-=', 'QWERTYUIOP[]', 'ASDFGHJKL;', 'ZXCVBNM,./'];
const KEYS = [];
LABELS.forEach((row, j) => [...row].forEach((ch, i) => KEYS.push({ ch, x: 34 + j * 7 + i * 27, y: 12 + j * 20, w: 24, h: 17 })));
const SPACE = { ch: '', x: 110, y: 92, w: 132, h: 15 }; KEYS.push(SPACE);

// 3x5 letters for the key caps.
const FONT = { A: '255755', B: '656567', C: '744447', D: '655556', E: '746447', F: '746444', G: '745557', H: '557555', I: '722227', J: '111157', K: '556655', L: '444447', M: '577555', N: '655555', O: '755557', P: '757444', Q: '755573', R: '656655', S: '747117', T: '722222', U: '555557', V: '555552', W: '555775', X: '552255', Y: '557222', Z: '712447', 1: '262227', 2: '717447', 3: '717117', 4: '557111', 5: '747117', 6: '747557', 7: '711222', 8: '757557', 9: '757117', 0: '755557' };
const glyph = (ctx, ch, x, y, c) => { const f = FONT[ch]; ctx.fillStyle = c; if (!f) { ctx.fillRect(x, y + 3, 3, 1); return; } for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) if ((+f[j] >> (2 - i)) & 1) ctx.fillRect(x + i, y + j, 1, 1); };

function hands(g) {
  // the tanned arm comes from the right, the lighter one from below
  limbOn(g, [[330, 306, 40], [312, 236, 33], [292, 186, 24], [276, 152, 24], [268, 132, 23]], SKIN_B, 0.02);
  // far fingers of the lighter hand, wrapped round the back
  for (const [a, b] of [[[262, 104], [288, 96]], [[268, 112], [298, 108]], [[272, 122], [303, 121]]]) limbOn(g, [[...a, 8], [...b, 7]], SKIN_A, 0.04);
  for (const [x, y] of [[291, 94], [301, 106], [306, 120]]) layer(g, (q) => { for (let i = 0; i < 6; i++) { q.fillStyle = i < 2 ? '#fff2ea' : '#f6cfc4'; q.fillRect(x - 1 + (i > 4 ? 1 : 0), y - 3 + i, 5, 1); } }, '#a9654a');
  limbOn(g, [[176, 316, 38], [190, 244, 30], [206, 194, 22], [218, 164, 23], [226, 142, 22]], SKIN_A, 0.03);
  // fingers of the tanned hand folded over the lighter one
  const fold = [[[282, 116], [262, 98], [234, 100], 10], [[284, 128], [260, 112], [226, 117], 10.5], [[282, 142], [256, 128], [222, 134], 10], [[276, 156], [252, 144], [226, 151], 9]];
  for (const [a, b, c, r] of fold) limbOn(g, [[...a, r + 1], [...b, r], [...c, r - 1.5]], SKIN_B, 0.05, '#4e2830');
  fold.forEach(([, , c, r]) => layer(g, (q) => { q.fillStyle = '#eab8a0'; q.fillRect(c[0] - r + 2, c[1] - 3, 5, 6); q.fillStyle = '#fbe0d0'; q.fillRect(c[0] - r + 2, c[1] - 3, 4, 1); }, '#8a4e40'));
  // knuckle creases
  g.fillStyle = SKIN_B[0]; for (const [, b] of fold) { g.fillRect(b[0] - 2, b[1] - 6, 3, 1); g.fillRect(b[0] - 3, b[1] - 4, 1, 3); }
  // thumb of the lighter hand lies on top
  limbOn(g, [[214, 176, 13], [232, 172, 11], [252, 166, 9.5], [266, 163, 8.5]], SKIN_A, 0.08);
  limb(g, [[210, 180, 13], [216, 176, 12.5], [222, 174, 11]], SKIN_A, 0.08); // melts into the palm
  layer(g, (q) => { q.fillStyle = '#f6cfc4'; q.fillRect(265, 158, 7, 7); q.fillStyle = '#fff2ea'; q.fillRect(265, 158, 6, 2); }, '#a9654a');
  // wrist creases and the small square tattoo
  g.fillStyle = SKIN_A[1]; g.fillRect(190, 204, 17, 1); g.fillRect(193, 208, 12, 1); g.fillStyle = SKIN_B[1]; g.fillRect(286, 200, 16, 1);
  const T = ['iiiiiiiiiiii', 'i..i...i...i', 'i.ii..ii...i', 'iii.iii..iii', 'i...i..iii.i', 'i..ii...i..i', 'iiii.i.ii..i', 'i..i..ii.iii', 'i.ii...i...i', 'iii..iiii..i', 'i...ii..i..i', 'iiiiiiiiiiii'];
  T.forEach((row, j) => [...row].forEach((c, i) => { if (c === 'i') { g.fillStyle = '#4a3a4c'; g.fillRect(304 + i + (j >> 2), 218 + j, 1, 1); } }));
}

let A = null;
function paint() {
  const face = sprite(40, 44, (p) => { drawCharacter(p.ctx, 'me', 'down', 0, 13, 42, 0.5); drawCharacter(p.ctx, 'partner', 'down', 0, 28, 42, 0.9); });
  const art = sprite(480, 270, (p) => hands(p.ctx));
  A = {
    hands: art,
    bg: sprite(480, 270, (p) => {
      // dark blue-grey bedspread with folds
      p.each(0, 0, 480, 270, (x, y) => tone(['#141726', '#1e2336', '#2b3148', '#3b435c', '#515a74'], 0.34 + Math.sin(x * 0.02 + y * 0.045) * 0.12 + Math.sin(x * 0.05 - y * 0.03) * 0.09 - Math.hypot(x - 230, y - 120) / 1100, x, y, 0.8));
      // the laptop's deck
      p.rect(14, 0, 398, 182, 'rgba(10,8,18,.5)'); p.rect(10, 0, 398, 176, '#07060c'); p.each(12, 0, 394, 173, (x, y) => tone(DARK, 0.62 - Math.abs(x - 180) / 900 - y / 700, x, y, 0.5)); p.rect(12, 172, 394, 2, DARK[4]);
      p.rect(24, 6, 342, 106, '#07060c'); p.rect(25, 7, 340, 104, DARK[0]);
      // touchpad
      p.rect(118, 120, 122, 50, '#07060c'); p.each(119, 121, 120, 48, (x, y) => tone(DARK.slice(1), 0.66 - (x - 119) / 400 - (y - 121) / 160, x, y, 0.5)); p.rect(119, 121, 120, 1, '#5a566c');
      // stickers
      p.rect(28, 124, 34, 17, '#0a3a78'); p.rect(29, 125, 32, 15, '#2f7ac0'); p.rect(33, 129, 12, 2, '#d2e8fa'); p.rect(33, 134, 20, 1, '#a0ccf2');
      p.rect(28, 145, 34, 17, '#24521c'); p.rect(29, 146, 32, 15, '#6cb03c'); p.rect(33, 150, 14, 2, '#eaf6d2'); p.rect(33, 155, 18, 1, '#c4e29a');
      // mouse at the edge
      p.ball(438, 60, 30, 44, DARK, 0.5, 0.02); p.line(438, 18, 438, 58, '#07060c', 2); p.rect(434, 34, 8, 14, '#07060c'); p.rect(436, 36, 4, 10, RED[2]); p.rect(436, 36, 4, 2, RED[4]);
      // instant photo in a clear sleeve
      p.rect(24, 184, 108, 82, 'rgba(10,8,18,.5)'); p.rect(18, 178, 110, 84, '#07060c'); p.each(19, 179, 108, 82, (x, y) => tone(R.cream.slice(1), 0.86 - (x + y - 200) / 420, x, y, 0.4));
      p.rect(27, 187, 76, 62, R.wood[1]); p.each(28, 188, 74, 60, (x, y) => tone(['#c87a6a', '#e09a7c', '#f0b892', '#fbd6ae'], 1 - (y - 188) / 66, x, y, 0.8));
      p.ctx.drawImage(face, 0, 0, 40, 34, 25, 182 - 2, 80, 68); p.rect(27, 248, 76, 1, R.wood[1]);
      p.map(['.h.h.', 'hhhhh', 'hhhhh', '.hhh.', '..h..'], { h: R.red[3] }, 110, 214); for (let i = 0; i < 30; i++) { p.px(98 + i, 262 - i, '#fffaf0'); p.px(92 + i, 262 - i, '#fffaf0'); }
    }),
    glow: halo(200, 90, [[0.3, 'rgba(255,70,70,.10)'], [0.6, 'rgba(255,60,70,.07)'], [1, 'rgba(255,60,80,.04)']]),
    dim: sprite(480, 270, (p) => p.each(0, 0, 480, 270, (x, y) => tone(['#ffffff', '#e2d6ea', '#b8a8cc', '#8c7ca8'], Math.hypot((x - 220) / 330, (y - 110) / 210) - 0.32, x, y, 1))),
  };
}

const PARTS = [
  { id: 'keys', x: 24, y: 6, w: 190, h: 84 }, { id: 'hands', x: 206, y: 90, w: 104, h: 92 }, { id: 'sticker', x: 26, y: 122, w: 38, h: 42 },
  { id: 'print', x: 18, y: 178, w: 110, h: 84 }, { id: 'tattoo', x: 296, y: 210, w: 30, h: 30 },
];
const SAY = {
  keys: 'ไฟคีย์บอร์ดสีแดง สว่างอยู่ในห้องมืดๆ', hands: 'จับไว้แน่นๆ ไม่ปล่อยเลย', sticker: 'สติกเกอร์บนโน้ตบุ๊ก สีฟ้ากับสีเขียว',
  print: 'รูปใบเล็กในกรอบ วางอยู่ข้างๆ', tattoo: 'รอยสักสี่เหลี่ยมเล็กๆ บนแขน',
};
export const laptopScene = closeup({
  parts: PARTS,
  start: 'ดึกแล้ว แตะมือดูสิ',
  finale: 'สี่ทุ่มกว่าแล้ว ก็ยังจับมือกันอยู่',
  tint: RED[3],
  enter(st) { if (!A) paint(); st.waves = [{ x: 180, y: 60, t: 0 }]; st.hold = 0; },
  update(st, dt) { st.hold = Math.max(0, st.hold - dt * 1.6); for (const w of st.waves) w.t += dt; st.waves = st.waves.filter((w) => w.t < 2.2); },
  tap(id, st, fx, api) {
    if (id === 'hands') { st.hold = 1; fx.hearts(256, 96, 6); st.waves.push({ x: 250, y: 120, t: 0, heart: true }); api.sfx('sparkle'); }
    else if (id === 'keys') { st.waves.push({ x: 60 + Math.random() * 150, y: 20 + Math.random() * 60, t: 0 }); api.sfx('blip'); } else { api.sfx('pop'); if (id === 'print') fx.hearts(72, 190, 4); }
    return SAY[id];
  },
  draw(ctx, st) {
    ctx.drawImage(A.bg, 0, 0);
    for (const k of KEYS) {
      const cx = k.x + k.w / 2, cy = k.y + k.h / 2; let v = 0.42 + 0.1 * Math.sin(st.t * 1.4 + cx * 0.02);
      for (const w of st.waves) { const d = Math.hypot(cx - w.x, cy - w.y); v += Math.max(0, 1 - Math.abs(d - w.t * 210) / 46) * (1 - w.t / 2.4) * 0.6; }
      // after a squeeze the keys light up as a heart for a moment
      if (st.hold > 0 && inHeart((cx - 180) / 92, (cy - 52) / 44)) v += st.hold * 0.7;
      const c = RED[Math.max(0, Math.min(4, Math.floor(v * 4.2)))], e = RED[Math.max(0, Math.min(4, Math.floor(v * 4.2) - 1))];
      ctx.fillStyle = e; ctx.fillRect(k.x, k.y, k.w, k.h); ctx.fillStyle = DARK[0]; ctx.fillRect(k.x + 1, k.y + 1, k.w - 2, k.h - 2); ctx.fillStyle = DARK[2]; ctx.fillRect(k.x + 2, k.y + 2, k.w - 4, k.h - 5); ctx.fillStyle = DARK[3]; ctx.fillRect(k.x + 2, k.y + 2, k.w - 4, 1);
      if (k.ch) glyph(ctx, k.ch, k.x + 6, k.y + 5, c);
    }
    const s = Math.round(Math.sin(st.hold * Math.PI) * 2);
    ctx.fillStyle = 'rgba(8,6,16,.42)'; ctx.fillRect(196, 176, 34, 94); ctx.fillRect(218, 158, 60, 20);
    blit(ctx, A.hands, 0, -s);
    ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(A.dim, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.8 + 0.2 * Math.sin(st.t * 1.4); ctx.drawImage(A.glow, 0, -30); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  },
});
