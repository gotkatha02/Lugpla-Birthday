// Particles and shared scene helpers.
import { PAL } from '../../art/palette.js';
import { clamp } from './px.js';

export const PARTY = ['#f6a6b2', '#ffc97a', '#a7d8c6', '#9fb4e8', '#e7b8e4', '#ffe08a', '#f2a0a8', '#fff3d8'];
const rand = (a, b) => a + Math.random() * (b - a);

export class Particles {
  constructor() { this.list = []; }
  add(o) { this.list.push({ age: 0, vx: 0, vy: 0, g: 0, drag: 0, life: 1, size: 1, ...o }); }

  confetti(x, y, n, power = 1) {
    for (let i = 0; i < n; i++) {
      const a = rand(-Math.PI, 0), v = rand(60, 210) * power;
      this.add({ kind: 'paper', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 150, drag: 1.5, life: rand(1.8, 3.4), color: PARTY[i % PARTY.length], spin: rand(5, 13), size: rand(2, 4) | 0 });
    }
  }
  sparks(x, y, n, colors = ['#fff0ce', '#ffce7a', '#ffe9a8'], v = 110) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(-0.2, 0.2), s = rand(0.35, 1) * v;
      this.add({ kind: 'spark', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.75, g: 60, drag: 1.8, life: rand(0.5, 1.1), color: colors[i % colors.length] });
    }
  }
  smoke(x, y) {
    for (let i = 0; i < 7; i++) this.add({ kind: 'smoke', x: x + rand(-1, 1), y: y - i, vx: rand(-4, 4), vy: rand(-26, -14), life: rand(0.8, 1.5), age: -i * 0.07, color: i & 1 ? '#c9bfc9' : '#e6dde2' });
  }
  hearts(x, y, n) {
    for (let i = 0; i < n; i++) this.add({ kind: 'heart', x: x + rand(-8, 8), y, vx: rand(-16, 16), vy: rand(-48, -22), life: rand(1, 1.9), age: -i * 0.08, color: i & 1 ? '#f2a0a8' : '#e86f83' });
  }

  update(dt) {
    for (const p of this.list) {
      p.age += dt;
      if (p.age < 0) continue;
      const k = Math.max(0, 1 - p.drag * dt);
      p.vx *= k; p.vy = p.vy * k + p.g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    this.list = this.list.filter(p => p.age < p.life && p.y < 290);
  }

  draw(ctx) {
    for (const p of this.list) {
      if (p.age < 0) continue;
      const k = p.age / p.life, x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = p.color;
      if (p.kind === 'paper') {
        if (k > 0.85 && (p.age * 20 | 0) & 1) continue;
        const f = Math.abs(Math.sin(p.age * p.spin));
        ctx.fillRect(x, y, p.size, Math.max(1, Math.round(p.size * 1.6 * f)));
      } else if (p.kind === 'spark') {
        if (k < 0.45) { ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 3); } else ctx.fillRect(x, y, 1, 1);
      } else if (p.kind === 'smoke') {
        const s = 1 + Math.round(k * 3), dx = Math.round(Math.sin(p.age * 5 + p.x) * 2);
        // thin out by skipping pixels, not by blending
        for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) if (k < 0.5 || (i + j + (p.age * 10 | 0)) % 2 === 0) ctx.fillRect(x + dx + i, y + j, 1, 1);
      } else if (p.kind === 'heart') {
        if (k > 0.8 && (p.age * 16 | 0) & 1) continue;
        ctx.fillRect(x - 2, y - 1, 2, 2); ctx.fillRect(x + 1, y - 1, 2, 2); ctx.fillRect(x - 2, y, 5, 2); ctx.fillRect(x - 1, y + 2, 3, 1); ctx.fillRect(x, y + 3, 1, 1);
        ctx.fillStyle = PAL.white; ctx.fillRect(x - 2, y - 1, 1, 1);
      }
    }
  }
}

// Four-point star that breathes between a dot and a cross.
export function twinkle(ctx, x, y, k, color = '#fff3d8') {
  if (k < 0.15) return;
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 1, 1);
  if (k > 0.55) { ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 3); }
  if (k > 0.88) { ctx.fillRect(x - 2, y, 5, 1); ctx.fillRect(x, y - 2, 1, 5); }
}

// Dithered wipe, k from 0 (clear) to 1 (covered).
const wipes = new Map();
export function wipe(ctx, k, color) {
  const step = Math.round(clamp(k) * 16);
  if (!step) return;
  const key = color + step;
  if (!wipes.has(key)) {
    const c = document.createElement('canvas');
    c.width = c.height = 4;
    const x = c.getContext('2d');
    x.fillStyle = color;
    [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].forEach((b, i) => { if (b < step) x.fillRect(i & 3, i >> 2, 1, 1); });
    wipes.set(key, ctx.createPattern(c, 'repeat'));
  }
  ctx.fillStyle = wipes.get(key);
  ctx.fillRect(0, 0, 480, 270);
}
