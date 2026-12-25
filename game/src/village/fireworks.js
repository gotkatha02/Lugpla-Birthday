// Pixel fireworks. Every spark follows a closed formula, so its tail is the same path a moment earlier.
const COLORS = {
  rose: ['#fff3f0', '#ffb3bd', '#ff6f88', '#b9405a', '#5f2348'], gold: ['#fffbe0', '#ffe49a', '#ffbf57', '#c9743a', '#6b3530'],
  mint: ['#f2fff4', '#aef2cf', '#5fd3ae', '#2f8f8c', '#1f4a63'], sky: ['#f2fbff', '#aee0ff', '#6cb0f5', '#4468c4', '#2b3377'],
  violet: ['#fff3ff', '#e6b8f7', '#b986ec', '#7450b8', '#3d2a72'], white: ['#ffffff', '#fdf2df', '#dcd3e8', '#9a93b8', '#4b4878'],
};
export const NAMES = Object.keys(COLORS);
const rand = (a, b) => a + Math.random() * (b - a), any = (list) => list[Math.floor(Math.random() * list.length)];
export const DIGITS = {
  0: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], 1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'], 3: ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
  4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'], 5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'], 7: ['#####', '....#', '...#.', '...#.', '..#..', '..#..', '..#..'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'], 9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
  ':': ['.', '#', '.', '.', '.', '#', '.'],
};
const DRAG = 1.9;

export class Fireworks {
  /** sound(name) is called for each launch and bang. */
  constructor(sound = () => {}) { this.sound = sound; this.rockets = []; this.bursts = []; this.sky = 0; this.skyColor = '#ffffff'; }

  /** Sends a rocket up from (x0, y0) to burst at (x, y). */
  launch(x, y, o = {}) {
    const { from = 215, kind = any(['ball', 'ball', 'ring', 'willow', 'double', 'heart']), color = any(NAMES), size = 1, quiet = false } = o;
    this.rockets.push({ x, y, x0: x + rand(-22, 22), y0: from, age: 0, life: rand(0.75, 1), kind, color, size, text: o.text, quiet });
    if (!quiet) this.sound('whistle');
  }

  burst(x, y, kind, color, size = 1, quiet = false, text = '') {
    const sparks = [], add = (vx, vy, more = {}) => sparks.push({ vx, vy, life: rand(1.7, 2.4), g: 22, c: COLORS[color], ...more });
    const ball = (n, v, more) => { for (let i = 0; i < n; i++) { const a = rand(0, 6.283), s = Math.sqrt(1 - rand(0, 1) ** 2 * 0.9) * v * rand(0.9, 1.05); add(Math.cos(a) * s, Math.sin(a) * s, more); } };
    if (kind === 'ball') { ball(84, 122 * size); ball(14, 40 * size, { c: COLORS.white, life: 0.9 }); }
    else if (kind === 'double') { const inner = any(NAMES.filter((n) => n !== color)); ball(64, 130 * size); ball(44, 66 * size, { c: COLORS[inner] }); }
    else if (kind === 'ring') { const tilt = rand(0.35, 0.95), turn = rand(-0.5, 0.5); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, u = Math.cos(a) * 118 * size, v = Math.sin(a) * 118 * size * tilt; add(u * Math.cos(turn) - v * Math.sin(turn), u * Math.sin(turn) + v * Math.cos(turn)); } ball(16, 34 * size, { c: COLORS.gold }); }
    else if (kind === 'willow') ball(72, 106 * size, { c: COLORS.gold, life: rand(2.3, 2.9), g: 40, long: true });
    else if (kind === 'heart') for (let i = 0; i < 60; i++) {
      const a = i / 60 * 6.283, u = 16 * Math.sin(a) ** 3, v = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
      add(u * 6.4 * size, v * 6.4 * size, { life: rand(1.9, 2.2), g: 9 }); if (i % 3 === 0) add(u * 3 * size, v * 3 * size, { life: 1.6, g: 9, c: COLORS.white });
    }
    else if (kind === 'text') { // sparks fly out and settle into the letters
      const width = [...text].reduce((w, ch) => w + DIGITS[ch][0].length + 1, -1), step = 10 * size; let at = -width / 2;
      for (const ch of text) { DIGITS[ch].forEach((row, j) => [...row].forEach((dot, i) => { if (dot === '#') for (const h of [0, 0.5]) add((at + i + h) * step * DRAG, (j - 3 + h) * step * DRAG, { life: rand(4.2, 4.8), g: 0.6, big: true, c: COLORS[any(['gold', 'gold', 'rose'])] }); })); at += DIGITS[ch][0].length + 1; }
    }
    this.bursts.push({ x, y, age: 0, sparks, life: Math.max(...sparks.map((s) => s.life)), color, crackle: kind === 'willow' || kind === 'ball' && Math.random() < 0.3 });
    this.sky = Math.min(1, this.sky + 0.55 * size); this.skyColor = COLORS[color][2]; this.skyX = x; this.skyY = y;
    if (!quiet) this.sound('boom');
  }

  update(dt) {
    this.sky = Math.max(0, this.sky - dt * 1.1);
    for (const r of this.rockets) { r.age += dt; if (r.age >= r.life) this.burst(r.x, r.y, r.kind, r.color, r.size, r.quiet, r.text); }
    this.rockets = this.rockets.filter((r) => r.age < r.life);
    for (const b of this.bursts) b.age += dt;
    this.bursts = this.bursts.filter((b) => b.age < b.life);
  }
  get idle() { return !this.rockets.length && !this.bursts.length; }

  draw(g, dx = 0, dy = 0) {
    for (const r of this.rockets) for (let i = 7; i >= 0; i--) {
      const k = Math.max(0, r.age - i * 0.025) / r.life, e = 1 - (1 - k) ** 2;
      g.fillStyle = COLORS.gold[Math.min(4, i >> 1)];
      g.fillRect(Math.round(dx + r.x0 + (r.x - r.x0) * e + Math.sin(k * 26) * 1.2), Math.round(dy + r.y0 + (r.y - r.y0) * e), i < 2 ? 2 : 1, i < 3 ? 3 : 2);
    }
    for (const b of this.bursts) {
      // Tails first, so bright heads always end up on top.
      for (const tail of [3, 2, 1, 0]) for (const s of b.sparks) {
        const t = b.age - tail * (s.long ? 0.13 : 0.055), k = b.age / s.life;
        if (t <= 0 || k >= 1 || (k > 0.8 && tail > 1 && !s.long)) continue;
        if (k > 0.8 && Math.floor(b.age * 14 + s.vx) % 2) continue; // twinkles out
        const f = (1 - Math.exp(-DRAG * t)) / DRAG, x = Math.round(dx + b.x + s.vx * f), y = Math.round(dy + b.y + s.vy * f + s.g * t * t * 0.5);
        g.fillStyle = s.c[k < 0.06 ? 0 : Math.min(4, 1 + tail + (k > 0.3) + (k > 0.8))];
        const w = s.big && !tail ? (k < 0.8 ? 4 : 2) : tail < 2 && k < 0.75 ? 2 : 1; g.fillRect(x, y, w, w);
      }
      if (b.crackle && b.age > b.life * 0.5) for (let i = 0; i < 9; i++) { // glitter as it falls
        const s = b.sparks[Math.floor(Math.random() * b.sparks.length)], t = b.age, f = (1 - Math.exp(-DRAG * t)) / DRAG;
        const x = Math.round(dx + b.x + s.vx * f), y = Math.round(dy + b.y + s.vy * f + s.g * t * t * 0.5); g.fillStyle = '#fffbe0'; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3);
      }
    }
  }
}
