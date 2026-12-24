// 25 September 2026, 22:39: holding hands over the laptop.
import { RAMP as R, PAL } from '../art/palette.js';
import { SLOTS } from '../art/layout.js';
import { drawCharacter } from '../art/characters.js';
import { sprite, blit, shadow, tone, halo } from './birthday/px.js';
import { twinkle } from './birthday/fx.js';
import { laptopScene } from './together/laptop-scene.js';
import { bedLamp } from './together/room.js';

const { diningTable, coffeeTable, corner, frontLeft, wallMain } = SLOTS;
let A = null;
function paint() {
  A = {
    laptop: sprite(56, 46, (p) => {
      p.rect(8, 2, 40, 26, '#17151f'); p.each(10, 4, 36, 21, (x, y) => tone(['#2b1b3c', '#5a2c54', '#a84a62', '#f0906c', '#ffd49a'], (y - 4) / 23, x, y, 0.8));
      p.map(['.h.h.', 'hhhhh', 'hhhhh', '.hhh.', '..h..'], { h: '#fffaf0' }, 25, 11); p.rect(8, 2, 40, 1, '#3d3a4c');
      p.each(3, 29, 50, 14, (x, y) => (Math.abs(x + 0.5 - 28) < 20 + (y - 28) * 0.38 ? '#22202c' : null)); p.rect(4, 42, 48, 1, '#3d3a4c');
      for (let j = 0; j < 3; j++) for (let i = 0; i < 11; i++) p.rect(10 - j + i * 3.3, 31 + j * 3, 2, 2, (i + j) % 3 ? '#c42a3a' : '#f4524a');
      p.rect(21, 40, 14, 2, '#3d3a4c'); p.outline(PAL.outline);
    }),
    glow: halo(44, 32, [[0.4, 'rgba(255,90,90,.20)'], [0.7, 'rgba(255,80,90,.12)'], [1, 'rgba(255,80,100,.06)']]),
    print: sprite(46, 34, (p) => {
      p.line(34, 12, 42, 32, R.wood[1], 2); p.rect(1, 1, 41, 30, '#fffaf0'); p.each(3, 3, 37, 22, (x, y) => tone(['#c87a6a', '#e09a7c', '#fbd6ae'], 1 - y / 27, x, y));
      const f = sprite(40, 44, (q) => { drawCharacter(q.ctx, 'me', 'down', 0, 12, 42, 0.5); drawCharacter(q.ctx, 'partner', 'down', 0, 28, 42, 0.9); }); p.ctx.drawImage(f, 1, 2, 37, 21, 3, 4, 37, 21); p.rect(3, 25, 37, 1, R.cream[1]); p.outline(PAL.outline);
    }),
    seats: sprite(80, 34, (p) => {
      for (const [x, c] of [[20, R.teal], [58, R.rose]]) { p.ell(x, 20, 18, 11, c[1]); p.ball(x, 16, 18, 11, c.slice(1), 0.4); p.ell(x, 15, 2, 1.4, c[1]); for (const a of [-1, 1]) p.curve(x + a * 3, 15, x + a * 9, 13, x + a * 15, 16, c[2]); }
      p.outline(PAL.outline);
    }),
    lamp: bedLamp(), lampGlow: halo(46, 42, [[0.4, 'rgba(255,205,120,.24)'], [0.7, 'rgba(255,190,110,.13)'], [1, 'rgba(255,180,100,.06)']]),
    clock: sprite(54, 24, (p) => {
      p.rect(1, 1, 52, 20, '#17151f'); p.rect(3, 3, 48, 16, '#0e0c16'); p.rect(1, 1, 52, 1, '#3d3a4c');
      const D = { 2: ['aa', '.a', 'aa', 'a.', 'aa'], 3: ['aa', '.a', 'aa', '.a', 'aa'], 9: ['aa', 'aa', 'aa', '.a', 'aa'] };
      // digits are 2x5 cells, each cell 3x2 pixels
      [[2, 6], [2, 15], [3, 30], [9, 39]].forEach(([d, x]) => D[d].forEach((r, j) => [...r].forEach((c, i) => { if (c === 'a') p.rect(x + i * 4, 6 + j * 2, j % 2 ? 2 : (i ? 2 : 4), 2, '#ff6a5a'); })));
      p.rect(25, 8, 2, 2, '#ff6a5a'); p.rect(25, 13, 2, 2, '#ff6a5a'); p.outline(PAL.outline);
    }),
  };
}

export default {
  id: 'hold-hands-night',
  date: '2026-09-25',
  title: 'จับมือกันตอนดึก',
  theme: 'cinema',
  music: 'musicbox',
  preload() { if (!A) paint(); },
  drawBack() {},
  drawFront(ctx, t) { ctx.globalCompositeOperation = 'lighter'; blit(ctx, A.lampGlow, corner.cx - 46, corner.baseY - 118); ctx.globalAlpha = 0.8 + 0.2 * Math.sin(t * 1.6); blit(ctx, A.glow, diningTable.cx - 44, diningTable.baseY - 44); },
  objects: [
    {
      id: 'night-laptop', label: 'โน้ตบุ๊กไฟแดง', x: diningTable.cx - 28, y: diningTable.baseY - 44, w: 56, h: 46, solid: false, sortY: diningTable.sortY,
      draw(ctx, t) { shadow(ctx, this.x + 28, this.y + 44, 27, 2, PAL.shadow); blit(ctx, A.laptop, this.x, this.y); twinkle(ctx, this.x + 44, this.y + 8, Math.sin(t * 2)); },
      inspect: { title: 'โน้ตบุ๊กไฟแดง', text: '25 กันยายน เวลา 22:39 น. นั่งหน้าจอด้วยกัน แล้วก็จับมือกันไว้', scene: laptopScene, sceneLabel: 'จับมือกัน' },
    },
    {
      id: 'night-print', label: 'รูปใบเล็ก', x: coffeeTable.cx - 22, y: coffeeTable.baseY - 28, w: 44, h: 32, solid: false, sortY: coffeeTable.sortY,
      draw(ctx) { shadow(ctx, this.x + 22, this.y + 31, 20, 1, PAL.shadow); blit(ctx, A.print, this.x, this.y); },
      inspect: { title: 'รูปใบเล็ก', text: 'รูปในกรอบใสที่วางอยู่ข้างโน้ตบุ๊กคืนนั้น' },
    },
    {
      id: 'night-seats', label: 'เบาะนั่งคู่', x: frontLeft.cx - 40, y: frontLeft.baseY - 34, w: 80, h: 32, solid: true,
      draw(ctx) { shadow(ctx, this.x + 40, this.y + 29, 38, 3, PAL.shadow); blit(ctx, A.seats, this.x, this.y); },
      inspect: { title: 'เบาะนั่งคู่', text: 'สองใบวางชิดกัน จะได้เอื้อมมือถึง' },
    },
    {
      id: 'night-lamp', label: 'โคมไฟ', x: corner.cx - 15, y: corner.baseY - 92, w: 30, h: 92, solid: true, collider: { x: corner.cx - 10, y: corner.baseY - 8, w: 20, h: 8 },
      draw(ctx) { shadow(ctx, this.x + 15, this.y + 89, 11, 2, PAL.shadow); blit(ctx, A.lamp, this.x, this.y); },
      inspect: { title: 'โคมไฟ', text: 'เปิดไว้ดวงเดียวพอ ที่เหลือให้ไฟคีย์บอร์ดช่วย' },
    },
    {
      id: 'night-clock', label: 'นาฬิกา', x: wallMain.x + 66, y: wallMain.y + 14, w: 54, h: 22, solid: false, sortY: 0,
      draw(ctx) { blit(ctx, A.clock, this.x, this.y); },
      inspect: { title: '22:39 น.', text: 'ดึกแล้ว แต่ยังไม่อยากปล่อยมือ' },
    },
  ],
};
