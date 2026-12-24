// Builds one meal memory from its content. Each date has its own file next to this folder.
import { PAL } from '../../art/palette.js';
import { blit, shadow } from '../birthday/px.js';
import { mealScene } from './scene.js';
import { laidTable, photoStand, clock, menuBoards, FLOOR } from './room.js';
import { makePlace, SPOT } from './places.js';

const src = (name) => new URL(`./photos/${name}.jpg`, import.meta.url).href;
const load = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(`missing photo ${url}`)); i.src = url; });

/* m: { date, title, theme, place: [kind, name], time: [h, m], photos, room: { table, menu, floor }, text: { table, menu, floor, floorLabel }, scene, sceneLabel } */
export function mealMemory(m) {
  const id = `meal-${m.date.slice(5).replace('-', '')}`, images = m.photos.map((n) => ({ src: src(n), caption: '' }));
  const place = makePlace(...m.place);
  const [h, min] = m.time, at = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
  let A = null;
  return {
    id, date: m.date, title: m.title, theme: m.theme, place,
    async preload() {
      if (A) return;
      A = { table: laidTable(m.room.table), stand: photoStand(await load(images[0].src)), clock: clock(h, min), menu: menuBoards(m.room.menu), floor: FLOOR[m.room.floor]() };
      place.preload();
      const f = this.objects.find((o) => o.id === `${id}-floor`);
      Object.assign(f, { w: A.floor.width, h: A.floor.height, x: SPOT.floor.cx - (A.floor.width >> 1), y: SPOT.floor.baseY - A.floor.height });
    },
    objects: [
      {
        id: `${id}-table`, label: m.title, x: SPOT.table.x, y: SPOT.table.y, w: 96, h: 45, sortY: SPOT.table.sortY, solid: false,
        draw(ctx, t) {
          blit(ctx, A.table, this.x, this.y);
          ctx.fillStyle = PAL.white;
          for (let i = 0; i < 6; i++) { const u = (t * 0.35 + i / 6) % 1; ctx.globalAlpha = 0.5 * (1 - u); ctx.fillRect(Math.round(this.x + 38 + (i * 5) % 21 + Math.sin(u * 7 + i) * 2), Math.round(this.y + 14 - u * 20), u < 0.5 ? 2 : 1, 2); }
          ctx.globalAlpha = 1;
        },
        inspect: { title: m.title, text: m.text.table, scene: mealScene(m.scene), sceneLabel: m.sceneLabel },
      },
      {
        id: `${id}-photo`, label: 'รูปมื้อนี้', x: SPOT.photo.x, y: SPOT.photo.y, w: 28, h: 30, sortY: SPOT.photo.sortY, solid: false,
        draw(ctx) { shadow(ctx, this.x + 15, this.y + 27, 13, 2, PAL.shadow); blit(ctx, A.stand, this.x, this.y); },
        inspect: { title: m.title, images },
      },
      {
        id: `${id}-clock`, label: 'นาฬิกา', ...SPOT.clock, w: 28, h: 28, sortY: 0, solid: false,
        draw(ctx) { blit(ctx, A.clock, this.x, this.y); },
        inspect: { title: `${at} น.`, text: 'เข็มหยุดไว้ตามเวลาบนรูปของมื้อนี้' },
      },
      {
        id: `${id}-menu`, label: 'ป้ายเมนู', ...SPOT.menu, w: 112, h: 38, sortY: 0, solid: false,
        draw(ctx) { blit(ctx, A.menu, this.x, this.y); },
        inspect: { title: 'บนโต๊ะวันนั้น', text: m.text.menu },
      },
      {
        id: `${id}-floor`, label: m.text.floorLabel, x: SPOT.floor.cx - 20, y: SPOT.floor.baseY - 40, w: 40, h: 40, solid: true,
        draw(ctx) { shadow(ctx, this.x + this.w / 2 + 2, this.y + this.h - 1, this.w / 2, 3, PAL.shadow); blit(ctx, A.floor, this.x, this.y); },
        inspect: { title: m.text.floorLabel, text: m.text.floor },
      },
    ],
  };
}
