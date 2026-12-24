// Birthday memory, 3 September 2026: everything from the original birthday page
// (cake, wishes, twig, bouquet) as things in the room, with an album of hand-painted pictures.
// got asked for no real photos here (24 Dec 2026), so keep photo files out of this memory.
import { PAL, RAMP } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow } from './birthday/px.js';
import * as S from './birthday/sprites.js';
import { twinkle } from './birthday/fx.js';
import { birthdayScene, progress } from './birthday/scene.js';
import { albumScene } from './birthday/album.js';
import { indexOf } from './birthday/pictures.js';
import { TEXT } from './birthday/text.js';
import { presents, paintPresents } from './birthday/presents.js';

// The pictures on the string: hand-painted, like the ones in the album.
const HUNG = ['selfie', 'beach', 'plush', 'cafe', 'grill', 'road'].map(indexOf);

let A = null;
function paint() {
  const g = S.gift(1);
  const { wallBed: wb, wallMain: wm } = SLOTS;
  A = {
    cake: S.smallCake(), vase: [S.vase(false), S.vase(true)], card: S.card(), keys: S.keychains(), album: S.album(), cat: S.cat(), rug: S.rug(), gift: g,
    foil: [S.foil(2), S.foil(5)],
    balloons: PAL.party.map((c, i) => S.balloon([8, 7, 9, 7, 8][i], [10, 9, 11, 9, 10][i], c)),
    hung: HUNG.map(n => S.polaroid(n, true)),
    peg: S.peg(),
    banner: sprite(wb.w, 36, p => {
      const row = (word, y, x0) => {
        p.curve(Math.max(0, x0 - 6), y, x0 + word.length * 6, y + 5, Math.min(wb.w - 1, x0 + word.length * 12 + 6), y, RAMP.wood[2]);
        [...word].forEach((l, i) => {
          const k = (i + 0.5) / word.length;
          blit(p.ctx, S.flag(l, PAL.party[(i + y) % 5]), x0 + i * 12, y + Math.round(k * (1 - k) * 8));
        });
      };
      row('HAPPY', 0, 26); row('BIRTHDAY', 17, 8);
    }),
    garland: sprite(480, 24, p => {
      for (let i = 0; i < 6; i++) {
        const x = i * 80;
        p.curve(x, 2, x + 40, 15, x + 80, 2, RAMP.wood[2]);
        for (let j = 0; j < 5; j++) { const k = (j + 0.5) / 5, q = 1 - k; blit(p.ctx, S.pennant(PAL.party[(i * 2 + j) % 5]), x + 80 * k - 5, q * q * 2 + 2 * q * k * 15 + k * k * 2); }
      }
    }),
    flame: ['#f4813f', '#ffc65a', '#fff6d2'],
  };
  // picture string: rope sag per card
  A.rope = x => 3 + Math.round(Math.sin((x / wm.w) * Math.PI) * 6);
}

// Object boxes, from the art thread's free slots.
const at = (slot, w, h, dx = 0) => ({ x: Math.round(slot.cx - w / 2 + dx), y: slot.baseY - h, w, h });
const { diningTable, coffeeTable, corner, frontLeft, frontCentre, wallMain, wallBed } = SLOTS;
const box = {
  cake: at(diningTable, 52, 52),
  vase: at(coffeeTable, 30, 40, -9),
  card: at(coffeeTable, 18, 18, 14),
  gift: at(corner, 32, 36),
  balloons: at(frontLeft, 60, 74),
  album: { x: frontCentre.cx - 36, y: frontCentre.baseY - 30, w: 36, h: 22 },
  cat: { x: frontCentre.cx + 6, y: frontCentre.baseY - 30, w: 32, h: 20 },
  keys: { x: 340, y: 60, w: 20, h: 24 },
  string: { x: wallMain.x, y: wallMain.y, w: wallMain.w, h: 40 },
  banner: { x: wallBed.x, y: wallBed.y + 9, w: wallBed.w, h: 36 },
};

const objects = [
  {
    id: 'cake', label: 'เค้กวันเกิด', ...box.cake, solid: false, sortY: diningTable.sortY,
    draw(ctx, t) {
      const { x, y } = this;
      shadow(ctx, x + 27, y + 50, 13, 2, PAL.shadow);
      blit(ctx, A.cake, x, y);
      S.smallCandles.forEach((c, i) => {
        const cx = x + c.x, cy = y + c.y;
        // two pixels wide: lit side and shaded side
        for (let j = 0; j < 7; j++) {
          const pink = (j + i) & 2;
          ctx.fillStyle = pink ? RAMP.rose[3] : PAL.white; ctx.fillRect(cx - 1, cy - j, 1, 1);
          ctx.fillStyle = pink ? RAMP.rose[1] : RAMP.rose[2]; ctx.fillRect(cx, cy - j, 1, 1);
        }
        ctx.fillStyle = PAL.outline; ctx.fillRect(cx - 1, cy - 7, 1, 1);
        if (progress.blown) return;
        const f = Math.floor(t * 8 + i * 1.7) % 3;
        ctx.fillStyle = 'rgba(255,206,122,.35)'; ctx.fillRect(cx - 2, cy - 12, 5, 5);
        ctx.fillStyle = A.flame[0]; ctx.fillRect(cx - 1, cy - 10, 3, 3); ctx.fillRect(cx + (f === 1 ? 1 : 0), cy - 12, 1, 2);
        ctx.fillStyle = A.flame[1]; ctx.fillRect(cx, cy - 11 + (f === 2 ? 1 : 0), 1, 3);
        ctx.fillStyle = A.flame[2]; ctx.fillRect(cx, cy - 9, 1, 1);
      });
    },
    inspect: { title: 'เค้กวันเกิด', scene: birthdayScene('cake'), sceneLabel: 'เป่าเทียน' },
  },
  {
    id: 'gift', label: 'กล่องของขวัญ', ...box.gift, solid: true,
    draw(ctx, t) {
      const { x, y } = this, hop = !progress.snapped && t % 4 < 0.5 ? Math.round(Math.abs(Math.sin(t * 12.6)) * 2) : 0;
      shadow(ctx, x + 17, y + 35, 16, 2, PAL.shadow);
      blit(ctx, A.gift.body, x + 2, y + 17);
      if (progress.snapped) { // open, lid leaning on the side
        ctx.fillStyle = RAMP.ink[1]; ctx.fillRect(x + 4, y + 18, 24, 3);
        ctx.fillStyle = RAMP.peri[1]; ctx.fillRect(x + 4, y + 21, 24, 1);
        for (let i = 0; i < 3; i++) twinkle(ctx, x + 8 + i * 8, y + 13 - i % 2 * 4, Math.sin(t * 3 + i * 2) * 0.5 + 0.5, '#ffdd8a');
      } else blit(ctx, A.gift.lid, x, y + 2 - hop);
    },
    inspect: { title: 'กล่องของขวัญ', scene: birthdayScene('twig'), sceneLabel: 'เปิดกล่อง' },
  },
  {
    id: 'vase', label: 'ช่อดอกไม้', ...box.vase, solid: false, sortY: coffeeTable.sortY,
    draw(ctx, t) {
      shadow(ctx, this.x + 16, this.y + 38, 8, 1, PAL.shadow);
      blit(ctx, A.vase[progress.snapped ? 1 : 0], this.x, this.y);
      if (progress.snapped) twinkle(ctx, this.x + 5 + (Math.floor(t / 2) * 7) % 20, this.y + 6 + (Math.floor(t / 2) * 5) % 10, Math.sin((t / 2 % 1) * Math.PI));
    },
    // The flowers open once the twig has been snapped.
    get inspect() {
      return progress.snapped
        ? { title: 'ช่อดอกไม้', scene: birthdayScene('wish'), sceneLabel: TEXT.wish }
        : { title: 'ช่อดอกไม้', text: 'ดอกยังตูมอยู่เลย ลองเปิดกล่องของขวัญดูก่อนนะ' };
    },
  },
  {
    id: 'card', label: 'การ์ดวันเกิด', ...box.card, solid: false, sortY: coffeeTable.sortY + 0.1,
    draw(ctx) { shadow(ctx, this.x + 10, this.y + 16, 8, 1, PAL.shadow); blit(ctx, A.card, this.x, this.y); },
    inspect: { title: TEXT.open, text: `${TEXT.lede}\n\n3 กันยายน` },
  },
  {
    id: 'balloons', label: 'ลูกโป่งเลข 25', ...box.balloons, solid: true, collider: { x: frontLeft.cx - 10, y: frontLeft.baseY - 8, w: 20, h: 8 },
    draw(ctx, t) {
      const { x, y } = this, kx = x + 30, ky = y + 68;
      shadow(ctx, kx, y + 73, 9, 2, PAL.shadow);
      const spots = [[2, 24, 0], [44, 22, 1], [20, 28, 2], [8, 6, 3], [36, 4, 4]].map(([a, b, i]) => [a, b, A.balloons[i], i]);
      const digits = [[7, 4, A.foil[0], 6], [31, 5, A.foil[1], 7]];
      const place = ([a, b, im, i]) => [x + a + Math.sin(t * 0.9 + i) * 1.4, y + b + Math.sin(t * 1.3 + i * 2) * 1.2, im];
      const all = [...spots, ...digits].map(place);
      ctx.fillStyle = RAMP.cream[1];
      for (const [a, b, im] of all) {
        const sx = a + im.width / 2, sy = b + im.height - 2;
        for (let j = 0; j <= 30; j++) { const k = j / 30; ctx.fillRect(Math.round(sx + (kx - sx) * k * k), Math.round(sy + (ky - sy) * k), 1, 1); }
      }
      for (const [a, b, im] of all) blit(ctx, im, a, b);
      // little weight on the floor
      ctx.fillStyle = PAL.outline; ctx.fillRect(kx - 5, ky - 1, 10, 7);
      ctx.fillStyle = RAMP.rose[2]; ctx.fillRect(kx - 4, ky, 8, 5);
      ctx.fillStyle = RAMP.rose[4]; ctx.fillRect(kx - 4, ky, 8, 1);
    },
    inspect: { title: 'ลูกโป่งเลข 25', text: TEXT.candles[1] },
  },
  {
    id: 'album', label: 'อัลบั้มรูป', ...box.album, solid: false, sortY: 2,
    draw(ctx) { shadow(ctx, this.x + 18, this.y + 21, 17, 1, PAL.shadow); blit(ctx, A.album, this.x, this.y); },
    inspect: { title: 'อัลบั้มรูปของเรา', scene: albumScene('selfie'), sceneLabel: 'เปิดอัลบั้ม' },
  },
  {
    id: 'cat', label: 'แมวขาว', ...box.cat, solid: true,
    draw(ctx, t) { shadow(ctx, this.x + 17, this.y + 18, 13, 1, PAL.shadow); blit(ctx, A.cat[Math.sin(t * 1.8) > 0 ? 1 : 0], this.x, this.y); },
    inspect: { title: 'แมวขาว', scene: albumScene('cat'), sceneLabel: 'เปิดอัลบั้ม' },
  },
  {
    id: 'photo-string', label: 'รูปบนเชือก', ...box.string, solid: false, sortY: 0,
    draw(ctx, t) {
      const { x, y, w } = this;
      ctx.fillStyle = RAMP.wood[1];
      for (let i = 0; i < w; i++) ctx.fillRect(x + i, y + A.rope(i), 1, 1);
      A.hung.forEach((im, i) => {
        const a = 2 + i * 22, top = y + A.rope(a + 10) + 1, sw = Math.round(Math.sin(t * 1.1 + i * 1.3) * 0.8);
        blit(ctx, im, x + a + sw, top);
        blit(ctx, A.peg, x + a + 8, top - 3);
      });
    },
    inspect: { title: 'รูปบนเชือก', scene: albumScene('beach'), sceneLabel: 'เปิดอัลบั้ม' },
  },
  {
    id: 'keychains', label: 'พวงกุญแจคู่', ...box.keys, solid: false, sortY: 0,
    draw(ctx) {
      ctx.fillStyle = RAMP.wood[1]; ctx.fillRect(this.x + 1, this.y, 18, 3);
      ctx.fillStyle = RAMP.wood[4]; ctx.fillRect(this.x + 1, this.y, 18, 1);
      blit(ctx, A.keys, this.x, this.y + 2);
    },
    inspect: { title: 'พวงกุญแจคู่', scene: albumScene('tags'), sceneLabel: 'เปิดอัลบั้ม' },
  },
  {
    id: 'banner', label: 'ธงวันเกิด', ...box.banner, solid: false, sortY: 0,
    draw(ctx) { blit(ctx, A.banner, this.x, this.y); },
    inspect: { title: TEXT.open, text: '3 กันยายน' },
  },
];

// A few loose balloons that drift under the ceiling.
const LOOSE = [[150, 0], [222, 3], [292, 1], [456, 4]];

export default {
  id: 'birthday',
  date: '2026-09-03',
  title: 'วันเกิดน้องลูกปลา',
  theme: 'birthday',
  async preload() { if (!A) { paint(); paintPresents(); } },
  drawBack(ctx) {
    if (!A) return;
    blit(ctx, A.garland, 0, 0);
    blit(ctx, A.rug, frontCentre.cx - 42, frontCentre.baseY - 34);
  },
  drawFront(ctx, t) {
    if (!A) return;
    LOOSE.forEach(([x, c], i) => {
      const im = A.balloons[c], bx = Math.round(x + Math.sin(t * 0.35 + i * 2) * 5), by = Math.round((x > 430 ? 24 : 12) + Math.sin(t * 0.8 + i) * 2);
      ctx.fillStyle = RAMP.cream[1];
      for (let j = 0; j < 18; j++) ctx.fillRect(bx + Math.round(im.width / 2 + Math.sin(j * 0.35 + t * 1.6 + i) * 1.3), by + im.height - 2 + j, 1, 1);
      blit(ctx, im, bx, by);
    });
  },
  objects: [...objects, ...presents],
};
