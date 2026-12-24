// Stand-in art and memory, used only while the real modules are missing.
export const house = {
  FLOOR: { x: 16, y: 132, w: 448, h: 112 },
  COLLIDERS: [{ x: 200, y: 160, w: 60, h: 18 }],
  PROPS: [{ baseY: 178, draw(ctx) { ctx.fillStyle = '#8a5a3c'; ctx.fillRect(200, 148, 60, 30); ctx.fillStyle = '#b07a50'; ctx.fillRect(200, 148, 60, 14); } }],
  CALENDAR: { x: 226, y: 50, w: 26, h: 30 },
  SPAWN: { x: 230, y: 205 },
  drawHouse(ctx) {
    ctx.fillStyle = '#e8c7a0'; ctx.fillRect(0, 0, 480, 128);
    ctx.fillStyle = '#7a4d34'; ctx.fillRect(0, 122, 480, 6);
    for (let y = 128; y < 270; y += 16) for (let x = 0; x < 480; x += 16) {
      ctx.fillStyle = ((x + y) / 16) & 1 ? '#c08a5c' : '#b98254'; ctx.fillRect(x, y, 16, 16);
    }
    ctx.fillStyle = '#fff3dc'; ctx.fillRect(226, 50, 26, 30); ctx.fillStyle = '#e8697d'; ctx.fillRect(226, 50, 26, 8);
  },
};
export const characters = {
  drawCharacter(ctx, who, dir, frame, x, y) {
    const bob = frame % 2;
    ctx.fillStyle = '#0003'; ctx.fillRect(x - 9, y - 2, 18, 4);
    ctx.fillStyle = who === 'me' ? '#3f6fb5' : '#e8697d'; ctx.fillRect(x - 8, y - 18 - bob, 16, 17);
    ctx.fillStyle = '#ffd9b8'; ctx.fillRect(x - 9, y - 34 - bob, 18, 16);
    ctx.fillStyle = '#3a2430'; ctx.fillRect(x - 10, y - 37 - bob, 20, dir === 'up' ? 16 : 7);
    const ex = { left: -6, right: 2, down: -3 }[dir];
    if (ex !== undefined) { ctx.fillRect(x + ex, y - 27 - bob, 2, 3); ctx.fillRect(x + ex + 5, y - 27 - bob, 2, 3); }
  },
};
let ball = { x: 100, y: 100, vx: 70, vy: 55 }, api;
export const memory = {
  id: 'demo', date: '2026-01-01', title: 'ห้องทดลอง', theme: 'home',
  preload() {}, drawBack() {}, drawFront() {},
  objects: [
    { id: 'box', label: 'กล่องตัวอย่าง', x: 90, y: 160, w: 30, h: 28, solid: true,
      draw(ctx) { ctx.fillStyle = '#c94f4f'; ctx.fillRect(90, 160, 30, 28); ctx.fillStyle = '#ffd77a'; ctx.fillRect(102, 160, 6, 28); },
      inspect: { title: 'กล่องตัวอย่าง', text: 'ข้อความตัวอย่าง\nบรรทัดที่สอง', sceneLabel: 'เล่นเลย',
        scene: { enter(a) { api = a; a.caption('แตะลูกบอล'); }, exit() {},
          update(dt) { ball.x += ball.vx * dt; ball.y += ball.vy * dt; if (ball.x < 0 || ball.x > 470) ball.vx *= -1; if (ball.y < 0 || ball.y > 260) ball.vy *= -1; },
          draw(ctx) { ctx.fillStyle = '#24506e'; ctx.fillRect(0, 0, 480, 270); ctx.fillStyle = '#ffd77a'; ctx.fillRect(ball.x | 0, ball.y | 0, 10, 10); },
          pointer(x, y, type) { if (type === 'down' && Math.hypot(x - ball.x, y - ball.y) < 20) { api.sfx('win'); api.close(); } }, key() {} } } },
    { id: 'frame', label: 'กรอบรูป', x: 340, y: 60, w: 30, h: 24, sortY: 0,
      draw(ctx) { ctx.fillStyle = '#6b4a33'; ctx.fillRect(340, 60, 30, 24); ctx.fillStyle = '#8fd9c4'; ctx.fillRect(343, 63, 24, 18); },
      inspect: { title: 'กรอบรูป', text: 'ของบนผนัง' } },
  ],
};
