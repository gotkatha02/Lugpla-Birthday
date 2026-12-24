// 6 December 2026, 18:21: putting up the Christmas tree. The shop trip that afternoon is ornament-shop.js.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { sprite, blit, shadow, tone, halo } from './birthday/px.js';
import { twinkle } from './birthday/fx.js';
import { bauble, BALL } from './together/art.js';
import { tree, treeArt, treeScene } from './together/tree-scene.js';

const { diningTable, coffeeTable, corner, frontLeft, wallBed } = SLOTS;
let A = null;
function paint() {
  A = {
    tree: treeArt(62, 92, 2),
    box: sprite(66, 40, (p) => { // long carton the tree came in
      p.rect(2, 12, 62, 26, '#a87a54'); p.each(2, 12, 62, 26, (x, y) => tone(['#8a5f42', '#a87a54', '#c49a6c', '#d9b483'], 0.8 - x / 130 - (y - 12) / 60, x, y, 0.4)); p.rect(4, 8, 58, 6, R.ink[1]);
      p.map(['...g...', '..ggg..', '.ggggg.', '..ggg..', '.ggggg.', 'ggggggg', '...w...', '...w...'], { g: R.green[2], w: R.wood[1] }, 29, 20); p.rect(8, 24, 14, 2, '#8a5f42'); p.rect(8, 28, 10, 2, '#8a5f42'); p.rect(44, 24, 14, 2, '#8a5f42');
      for (let i = 0; i < 12; i++) for (const d of [-1, 1]) p.line(10 + i * 4, 9, 10 + i * 4 + d * 3, 4 + (i % 3), R.green[1 + (i % 3)]); p.line(2, 12, 0, 6, '#c49a6c', 3); p.line(63, 12, 65, 6, '#a87a54', 3); p.outline(PAL.outline);
    }),
    bag: sprite(40, 48, (p) => {
      p.curve(12, 16, 12, 3, 20, 3, R.red[1], 2); p.curve(20, 3, 28, 3, 28, 16, R.red[1], 2);
      p.draw(bauble(5, 'gold', 'tinsel'), 4, 5); p.draw(bauble(5, 'silver', 'glitter'), 22, 6); p.draw(bauble(5, 'red'), 13, 3);
      p.each(2, 17, 36, 29, (x, y) => tone(R.cream, x > 31 ? 0.42 : 0.94 - (y - 17) * 0.008, x, y, 0.4)); p.rect(2, 17, 36, 2, R.red[3]); p.map(['.r.r.', 'rrrrr', 'rrrrr', '.rrr.', '..r..'], { r: R.red[3] }, 14, 27); p.outline(PAL.outline);
    }),
    tray: sprite(46, 22, (p) => {
      p.each(1, 8, 44, 12, (x, y) => tone(R.wood.slice(2, 6), 0.8 - x / 90 - (y - 8) / 40, x, y, 0.4)); ['gold', 'silver', 'red', 'silver', 'gold'].forEach((k, i) => p.draw(bauble(4, k, ['tinsel', 'glitter', 'plain', 'facet', 'glitter'][i]), i * 8, i % 2 ? 0 : -1)); p.rect(1, 12, 44, 8, R.wood[4]); p.rect(1, 12, 44, 1, R.wood[6]); p.rect(1, 19, 44, 1, R.wood[2]); p.outline(PAL.outline);
    }),
    beads: Object.keys(BALL).map((k) => bauble(3, k)),
    glow: halo(46, 60, [[0.4, 'rgba(255,214,130,.20)'], [0.7, 'rgba(255,200,120,.12)'], [1, 'rgba(255,190,110,.06)']]),
  };
}

export default {
  id: 'tree-evening',
  date: '2026-12-06',
  title: 'ประกอบต้นคริสต์มาส',
  theme: 'evening',
  music: 'christmas',
  outfit: { me: 'treeMe', partner: 'treeHer' },
  preload() { if (!A) paint(); },
  drawBack() {},
  drawFront(ctx, t) { if (tree.size < 7) return; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.8 + 0.2 * Math.sin(t * 2); blit(ctx, A.glow, corner.cx - 46, corner.baseY - 108); },
  objects: [
    {
      id: 'tree-build', label: 'ต้นคริสต์มาส', x: corner.cx - 31, y: corner.baseY - 96, w: 62, h: 98, solid: true, collider: { x: corner.cx - 16, y: corner.baseY - 9, w: 32, h: 11 }, sortY: corner.baseY,
      draw(ctx, t) { shadow(ctx, corner.cx, corner.baseY - 1, 20, 3, PAL.shadow); A.tree(ctx, this.x, this.y + 3, t); if (tree.size === 7) twinkle(ctx, corner.cx + 8, this.y + 34, Math.sin(t * 2.4)); },
      inspect: { title: 'ต้นคริสต์มาส', text: '6 ธันวาคม เวลา 18:21 น. ช่วยกันประกอบทีละกิ่ง', scene: treeScene, sceneLabel: 'ประกอบด้วยกัน' },
    },
    {
      id: 'tree-carton', label: 'กล่องใส่ต้นไม้', x: frontLeft.cx - 33, y: frontLeft.baseY - 42, w: 66, h: 40, solid: true,
      draw(ctx) { shadow(ctx, this.x + 33, this.y + 38, 31, 2, PAL.shadow); blit(ctx, A.box, this.x, this.y); },
      inspect: { title: 'กล่องใส่ต้นไม้', text: 'กิ่งไม้พับอยู่เต็มกล่อง ต้องค่อยๆ กางทีละกิ่ง', scene: treeScene, sceneLabel: 'ประกอบด้วยกัน' },
    },
    {
      id: 'tree-shopbag', label: 'ไปร้านของตกแต่ง', x: diningTable.cx - 20, y: diningTable.baseY - 46, w: 40, h: 48, solid: false, sortY: diningTable.sortY, goto: 'ornament-shop',
      draw(ctx, t) { shadow(ctx, this.x + 20, this.y + 46, 17, 2, PAL.shadow); blit(ctx, A.bag, this.x, this.y); twinkle(ctx, this.x + 28, this.y + 10, Math.sin(t * 1.9)); },
    },
    {
      id: 'tree-tray', label: 'ลูกบอลแขวน', x: coffeeTable.cx - 23, y: coffeeTable.baseY - 18, w: 46, h: 22, solid: false, sortY: coffeeTable.sortY,
      draw(ctx) { shadow(ctx, this.x + 23, this.y + 21, 21, 1, PAL.shadow); blit(ctx, A.tray, this.x, this.y); },
      inspect: { title: 'ลูกบอลแขวน', text: 'สีทอง สีเงิน สีแดง ซื้อมาเมื่อบ่ายวันเดียวกัน' },
    },
    {
      id: 'tree-beads', label: 'สายลูกบอล', x: wallBed.x, y: wallBed.y + 6, w: wallBed.w, h: 26, solid: false, sortY: 0,
      draw(ctx) { const y = (x) => this.y + Math.sin((x / this.w) * Math.PI * 2) ** 2 * 7; for (let x = 0; x < this.w; x++) { ctx.fillStyle = R.green[1 + (x % 3)]; ctx.fillRect(this.x + x, Math.round(y(x)) - 1 + (x % 2), 1, 3); } for (let i = 0; i < 8; i++) { const x = 4 + i * 14; blit(ctx, A.beads[i % 3], this.x + x - 5, y(x)); } },
      inspect: { title: 'สายลูกบอล', text: 'อีกไม่กี่วันก็คริสต์มาสแล้ว' },
    },
  ],
};
