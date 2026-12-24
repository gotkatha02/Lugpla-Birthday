// Builds one meal memory from its content. Each date has its own file next to this folder.
import { SLOTS } from '../../art/layout.js';
import { PAL } from '../../art/palette.js';
import { blit, shadow } from '../birthday/px.js';
import { mealScene } from './scene.js';
import { laidTable, photoStand, clock, menuBoards, noren, FLOOR } from './room.js';

const src = (name) => new URL(`./photos/${name}.jpg`, import.meta.url).href;
const load = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(`missing photo ${url}`)); i.src = url; });

/* m: { date, title, theme, time: [h, m], photos, room: { table, menu, noren: [ramp, crest], floor }, text: { table, menu, floor, floorLabel }, scene, sceneLabel } */
export function mealMemory(m) {
  const id = `meal-${m.date.slice(5).replace('-', '')}`, images = m.photos.map((n) => ({ src: src(n), caption: '' }));
  const { diningTable: dt, coffeeTable: ct, frontRight: fr, wallBed: wb, wallMain: wm } = SLOTS;
  const [h, min] = m.time, at = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
  let A = null;
  return {
    id, date: m.date, title: m.title, theme: m.theme,
    async preload() {
      if (A) return;
      A = { table: laidTable(m.room.table), stand: photoStand(await load(images[0].src)), clock: clock(h, min), menu: menuBoards(m.room.menu), noren: noren(...m.room.noren), floor: FLOOR[m.room.floor]() };
      const f = this.objects.find((o) => o.id === `${id}-floor`);
      Object.assign(f, { w: A.floor.width, h: A.floor.height, x: fr.cx - (A.floor.width >> 1), y: fr.baseY - A.floor.height });
    },
    drawBack(ctx) { blit(ctx, A.noren, wb.x, wb.y - 2); },
    drawFront() {},
    objects: [
      {
        id: `${id}-table`, label: m.title, x: dt.cx - 32, y: 179, w: 64, h: 30, sortY: dt.sortY, solid: false,
        draw(ctx, t) {
          blit(ctx, A.table, this.x, this.y);
          ctx.fillStyle = PAL.white;
          for (let i = 0; i < 6; i++) { const u = (t * 0.35 + i / 6) % 1; ctx.globalAlpha = 0.5 * (1 - u); ctx.fillRect(Math.round(this.x + 25 + (i * 5) % 15 + Math.sin(u * 7 + i) * 2), Math.round(this.y + 8 - u * 18), u < 0.5 ? 2 : 1, 2); }
          ctx.globalAlpha = 1;
        },
        inspect: { title: m.title, text: m.text.table, scene: mealScene(m.scene), sceneLabel: m.sceneLabel },
      },
      {
        id: `${id}-photo`, label: 'รูปมื้อนี้', x: ct.cx - 14, y: ct.baseY - 28, w: 28, h: 30, sortY: ct.sortY, solid: false,
        draw(ctx) { shadow(ctx, this.x + 15, this.y + 27, 13, 2, PAL.shadow); blit(ctx, A.stand, this.x, this.y); },
        inspect: { title: m.title, images },
      },
      {
        id: `${id}-clock`, label: 'นาฬิกา', x: 94, y: 14, w: 28, h: 28, sortY: 0, solid: false,
        draw(ctx) { blit(ctx, A.clock, this.x, this.y); },
        inspect: { title: `${at} น.`, text: 'เข็มหยุดไว้ตามเวลาบนรูปของมื้อนี้' },
      },
      {
        id: `${id}-menu`, label: 'ป้ายเมนู', x: wm.x + 2, y: wm.y + 1, w: 112, h: 38, sortY: 0, solid: false,
        draw(ctx) { blit(ctx, A.menu, this.x, this.y); },
        inspect: { title: 'บนโต๊ะวันนั้น', text: m.text.menu },
      },
      {
        id: `${id}-floor`, label: m.text.floorLabel, x: fr.cx - 20, y: fr.baseY - 40, w: 40, h: 40, solid: true,
        draw(ctx) { shadow(ctx, this.x + this.w / 2 + 2, this.y + this.h - 1, this.w / 2, 3, PAL.shadow); blit(ctx, A.floor, this.x, this.y); },
        inspect: { title: m.text.floorLabel, text: m.text.floor },
      },
    ],
  };
}
