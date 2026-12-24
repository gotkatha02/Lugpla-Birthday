// Close-ups of the watch and the card.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone, blit, shadow, rng } from './px.js';
import { closeup } from '../gifts/closeup.js';
import { watch, watchFace, watchBox, FACES, WATCH, cardArt, CARD, foilAt } from './presents-art.js';

const backdrop = (sky, seed) => sprite(480, 270, (p) => {
  p.each(0, 0, 480, 206, (x, y) => tone(sky, 0.25 + (1 - Math.hypot((x - 240) / 300, (y - 110) / 170)) * 0.6, x, y, 1));
  const r = rng(seed);
  for (let i = 0; i < 46; i++) { const x = r() * 480, y = r() * 190, c = PAL.party[i % 5]; if (i % 3) p.rect(x, y, 3, 5, c); else { p.rect(x, y + 1, 5, 3, c); p.rect(x + 1, y, 3, 5, c); } }
  p.each(0, 206, 480, 64, (x, y) => tone(R.rose.slice(2), 0.78 - Math.abs(x - 240) / 600 - (y - 206) / 260, x, y, 0.7)); p.rect(0, 205, 480, 1, PAL.outline); p.rect(0, 206, 480, 1, '#fffaf0');
  for (let x = 0; x < 480; x += 12) p.rect(x, 210, 6, 2, '#fffaf0');
});

/* ---------- watch ---------- */
const WX = 262, WY = 20, BX = 112, BY = 44;
let W = null;
export const watchScene = closeup({
  parts: [{ id: 'box', x: BX, y: BY, w: 100, h: 188 }, { id: 'face', x: WX + 8, y: WY + 56, w: 80, h: 104 }, { id: 'strap', x: WX + 14, y: WY + 162, w: 68, h: 50 }],
  start: 'แตะหน้าจอนาฬิกาเพื่อเปลี่ยนหน้าปัด',
  finale: 'ทุกเวลาต่อจากนี้ มีเราอยู่ด้วยกันนะ',
  tint: '#f2aab0',
  enter(st) { W ||= { bg: backdrop(['#c98a9c', '#e0a4ae', '#f2bfc0', '#fbd8d0', '#fff0e4'], 4), watch: watch(), box: watchBox(true), faces: Array.from({ length: FACES }, (_, i) => watchFace(i)) }; st.face = 0; st.flash = 0; st.wag = 0; st.hop = 0; },
  update(st, dt) { for (const k of ['flash', 'wag', 'hop']) st[k] = Math.max(0, st[k] - dt * (k === 'flash' ? 4 : 1.4)); },
  tap(id, st, fx, api) {
    if (id === 'face') { st.face = (st.face + 1) % FACES; st.flash = 1; api.sfx('blip'); if (st.face === 1) fx.hearts(WX + 48, WY + 90, 5); return ['10:09 เหมือนบนกล่องเลย', 'ตึกตัก ตึกตัก', 'สุขสันต์วันเกิดปีที่ 25', 'หน้าปัดดอกไม้สีชมพู'][st.face]; }
    if (id === 'strap') { st.wag = 1; api.sfx('pop'); fx.sparks(WX + 48, WY + 186, 14, ['#fbc6c6', '#ffffff', '#f2aab0'], 70); return 'สายสีชมพูนุ่มๆ'; }
    st.hop = 1; api.sfx('sparkle'); fx.confetti(BX + 50, BY + 10, 18, 0.7); return 'กล่องสีขาวเรียบๆ มีรูปนาฬิกาอยู่ข้างหน้า';
  },
  draw(ctx, st) {
    ctx.drawImage(W.bg, 0, 0);
    const hop = Math.round(Math.abs(Math.sin(st.hop * 6.3)) * 6 * st.hop), wag = Math.round(Math.sin(st.wag * 25) * 3 * st.wag);
    shadow(ctx, BX + 54, BY + 188, 54, 4, 'rgba(110,42,71,.4)'); blit(ctx, W.box, BX, BY - hop);
    shadow(ctx, WX + 50, WY + 216, 40, 4, 'rgba(110,42,71,.4)'); blit(ctx, W.watch, WX + wag, WY);
    const s = WATCH.screen; ctx.drawImage(W.faces[st.face], WX + s.x + wag, WY + s.y);
    if (st.face === 1 && Math.sin(st.t * 7) > 0.3) { ctx.fillStyle = 'rgba(255,194,204,.22)'; ctx.fillRect(WX + s.x + wag, WY + s.y, 68, 86); }
    if (st.flash) { ctx.globalAlpha = st.flash * 0.8; ctx.fillStyle = '#fffaf0'; ctx.fillRect(WX + s.x + wag, WY + s.y, 68, 86); ctx.globalAlpha = 1; }
    ctx.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 40; i++) ctx.fillRect(WX + s.x + wag + 60 - i, WY + s.y + i, Math.min(8, 8 + i), 1);
  },
});

/* ---------- card ---------- */
const CX = 174, CY = 26, PAD = 16;
let K = null;
export const cardScene = closeup({
  parts: [{ id: 'number', x: CX + 6, y: CY + 5, w: 26, h: 24 }, { id: 'age', x: CX + 80, y: CY + 7, w: 46, h: 19 }, { id: 'face', x: CX + 40, y: CY + 36, w: 52, h: 80 }, { id: 'name', x: CX + 8, y: CY + 122, w: 116, h: 54 }],
  start: 'แตะบนการ์ด หรือลากไปมาให้ฟอยล์เล่นแสง',
  finale: 'การ์ดหายากที่สุดในโลก มีใบเดียวเท่านั้น',
  tint: R.gold[4],
  enter(st) { K ||= { bg: backdrop(['#4a4377', '#6c66a3', '#9593c9', '#b9c0e8', '#dde3f7'], 9), art: cardArt() }; st.light = 0; st.to = 0; st.hop = 0; },
  update(st, dt) { st.light += ((st.to || Math.sin(st.t * 0.8) * 40) - st.light) * Math.min(1, dt * 5); st.hop = Math.max(0, st.hop - dt * 1.6); },
  move(x, y, st) { st.to = (x - 240) * 0.9 + (y - 120) * 0.4; },
  up(st) { st.to = 0; },
  tap(id, st, fx, api) {
    st.hop = 1; api.sfx(id === 'face' ? 'bells' : 'sparkle');
    const at = { number: [CX + 18, CY + 17], age: [CX + 103, CY + 16], face: [CX + 66, CY + 78], name: [CX + 66, CY + 146] }[id];
    fx.sparks(...at, 18, ['#ffdd8a', '#ff9ab0', '#8ac8f4', '#8fe0b4'], 90); if (id === 'face') fx.hearts(at[0], at[1] - 20, 5);
    return { number: 'เลข 3 ตรงกับวันที่ 3 กันยายนพอดี', age: '25Y ครบ 25 ปีแล้ว', face: 'ตัวจริงใส่แว่นดำ เท่สุดๆ', name: 'ชื่อลูกปลาตัวใหญ่ๆ อยู่ข้างล่าง' }[id];
  },
  draw(ctx, st) {
    ctx.drawImage(K.bg, 0, 0);
    const y0 = CY - Math.round(Math.sin(st.hop * Math.PI) * 4), x0 = CX, w = CARD.w + PAD * 2, h = CARD.h + PAD * 2, l = Math.round(st.light);
    shadow(ctx, 243, CY + CARD.h + PAD + 4, 84, 5, 'rgba(46,32,54,.45)');
    // clear case with a magnet in each corner
    ctx.fillStyle = PAL.outline; ctx.fillRect(x0 - PAD - 1, y0 - PAD - 1, w + 2, h + 2); ctx.fillStyle = '#c4dbec'; ctx.fillRect(x0 - PAD, y0 - PAD, w, h); ctx.fillStyle = '#dfeef4'; ctx.fillRect(x0 - PAD + 3, y0 - PAD + 3, w - 6, h - 6); ctx.fillStyle = '#ffffff'; ctx.fillRect(x0 - PAD, y0 - PAD, w, 1); ctx.fillRect(x0 - PAD, y0 - PAD, 1, h);
    for (const [a, b] of [[-9, -9], [CARD.w + 5, -9], [-9, CARD.h + 5], [CARD.w + 5, CARD.h + 5]]) { ctx.fillStyle = R.steel[1]; ctx.fillRect(x0 + a, y0 + b, 5, 5); ctx.fillStyle = R.steel[4]; ctx.fillRect(x0 + a + 1, y0 + b + 1, 2, 2); }
    ctx.drawImage(K.art, x0, y0);
    // the foil border slides through its colours as the light moves
    for (let y = 0; y < CARD.h; y += 2) for (const x of [0, 2, CARD.w - 5, CARD.w - 3]) { ctx.fillStyle = foilAt(x, y, l); ctx.fillRect(x0 + x, y0 + y, x === CARD.w - 5 ? 2 : x === 2 ? 3 : 3, 2); }
    for (let x = 0; x < CARD.w; x += 2) for (const y of [0, CARD.h - 5]) { ctx.fillStyle = foilAt(x, y, l); ctx.fillRect(x0 + x, y0 + y, 2, 5); }
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, y0 + 6, CARD.w - 12, CARD.h - 12); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
    for (let j = 0; j < CARD.h; j += 2) { const x = Math.round(66 + l * 1.4 - (j - 92) * 0.45); ctx.globalAlpha = 0.16; ctx.fillStyle = foilAt(x, j, l * 2); ctx.fillRect(x0 + x - 22, y0 + j, 44, 2); ctx.globalAlpha = 0.2; ctx.fillStyle = '#ffffff'; ctx.fillRect(x0 + x - 5, y0 + j, 10, 2); }
    ctx.restore();
  },
});
