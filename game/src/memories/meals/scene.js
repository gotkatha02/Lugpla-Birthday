// The table seen from above. Tap a dish: chopsticks carry a piece to the grill or pot,
// it cooks, then it lands in one of the two bowls, turn by turn.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, blit, shadow, tone, rng, ease } from '../birthday/px.js';
import { DISH, DECOR, eatingBowl, chopsticks, grill, pot, side } from './food.js';

const TABLES = {
  wood: ['#6b4a40', '#80594a', '#956a55', '#a87a60'], walnut: ['#5f3836', '#75463c', '#8a5644', '#9e6850'],
  dark: ['#241a26', '#30232f', '#3c2d38', '#4a3a44'], stone: ['#6f7480', '#7d838e', '#8b919a', '#a3a8ae'],
};
function tableTop(kind) {
  const c = TABLES[kind], r = rng(12), off = Array.from({ length: 20 }, () => r() * 200);
  return sprite(480, 270, (p) => {
    if (kind === 'stone') { p.each(0, 0, 480, 270, (x, y) => tone(c, 0.55 - Math.hypot(x - 240, y - 110) / 900, x, y, 0.8)); for (let i = 0; i < 900; i++) p.rect(r() * 480, r() * 270, 1 + r() * 2, 1, ['#565b68', '#c4c8cc', '#64495f'][i % 3]); return; }
    const H = 30;
    p.each(0, 0, 480, 270, (x, y) => {
      const b = Math.floor(y / H), v = y % H;
      if (v === 0) return '#1d1424'; if (v === 1) return c[3];
      return tone(c, 0.5 + (b % 3) * 0.1 - 0.1 + Math.sin(v * 0.9 + Math.sin((x + off[b]) * 0.02) * 3) * 0.16 - Math.hypot(x - 240, y - 110) / 1500, x, y);
    });
    if (kind !== 'dark') for (let b = 0; b < 9; b++) for (let k = 0; k < 2; k++) p.rect((off[b] * 2.4 + k * 260) % 480, b * H, 1, H, '#4a3034');
  });
}
const trayMat = (w, h) => sprite(w, h, (p) => { p.rect(0, 0, w, h, '#17111c'); p.rect(1, 1, w - 2, h - 2, '#4a2c30'); p.rect(4, 4, w - 8, h - 8, '#17111c'); p.each(5, 5, w - 10, h - 10, (x, y) => (y % 3 ? '#2a1d28' : '#382834')); });

/* cfg: { table, vessel: 'grill' | 'shabu' | 'mala' | null, mats, dishes: [{ kind (or make, a painter), x, y, text, takes }],
          decor: [{ make, x, y }], bowls: [{ kind, garlic, x, y }], start, done } */
export function mealScene(cfg) {
  let A = null, api = {}, time = 0, still = false, dishes, flying, cooking, bowls, hearts, turn, finished;

  function paint() {
    A = { table: tableTop(cfg.table), sticks: chopsticks(), restSticks: chopsticks(...(cfg.sticks || [])), vessel: cfg.vessel === 'grill' ? grill() : cfg.vessel ? pot(cfg.vessel) : null };
    A.dishes = cfg.dishes.map((d) => (d.make || DISH[d.kind])());
    A.bowls = cfg.bowls.map((b) => eatingBowl(b.kind, b.garlic));
    const g = A.table.getContext('2d');
    for (const [x, y, w, h] of cfg.mats || []) { shadow(g, x + w / 2 + 2, y + h, w / 2, 3, PAL.shadow); g.drawImage(trayMat(w, h), x, y); }
    for (const d of cfg.decor || []) { const img = d.make(DECOR); shadow(g, d.x + 3, d.y + img.height / 2 - 3, img.width / 2, 5, PAL.shadow); blit(g, img, d.x - img.width / 2, d.y - img.height / 2); }
    // everything that never moves is part of the table picture
    A.dishes.forEach((a, i) => { const d = cfg.dishes[i]; shadow(g, d.x + 3, d.y + a.base.height / 2 - 4, a.base.width / 2 - 1, 6, PAL.shadow); blit(g, a.base, d.x - a.base.width / 2, d.y - a.base.height / 2); });
    cfg.bowls.forEach((b, i) => { shadow(g, b.x + 3, b.y + 18, 32, 8, PAL.shadow); blit(g, A.bowls[i], b.x - A.bowls[i].width / 2, b.y - A.bowls[i].height / 2); blit(g, A.restSticks, b.x + (i ? 44 : -56), b.y - 28); });
    if (A.vessel) { const v = A.vessel; shadow(g, 243, cfg.vesselY + v.h / 2 - (cfg.vessel === 'grill' ? 6 : 12), v.w / 2 - 6, 9, PAL.shadow); if (cfg.vessel !== 'grill') blit(g, v.under, 240 - v.w / 2, cfg.vesselY - v.h / 2); }
  }
  function reset() {
    dishes = cfg.dishes.map((d) => ({ ...d, left: d.takes || 2 }));
    flying = []; cooking = []; hearts = []; bowls = cfg.bowls.map(() => []); turn = 0; finished = false;
  }
  const SLOTS = [[-38, -16], [2, -20], [38, -14], [-30, 14], [6, 12], [36, 16]];
  const freeSlot = () => SLOTS.findIndex((_, i) => !cooking.some((c) => c.slot === i) && !flying.some((f) => f.slot === i));
  function toBowl(img, x, y) {
    const b = turn++ % 2, n = bowls[b].length + flying.filter((f) => f.bowl === b).length, a = n * 2.4;
    const at = [cfg.bowls[b].x + Math.round(Math.cos(a) * (n ? 13 : 0)), cfg.bowls[b].y - 5 + Math.round(Math.sin(a) * (n ? 6 : 0)) - Math.floor(n / 6) * 2];
    flying.push({ img, from: [x, y], to: at, t: 0, bowl: b, end() { bowls[b].push({ img, x: at[0], y: at[1] }); api.sfx?.('pop'); heart(at[0], at[1] - 10); if (!busyFood()) finish(); } });
  }
  const busyFood = () => cooking.length || flying.some((f) => f.t < 1) || dishes.some((d) => d.left);
  const heart = (x, y) => hearts.push({ x, y, t: 0, s: Math.random() * 6 });
  function finish() {
    finished = true; api.sfx?.('win'); api.caption?.(cfg.done);
    for (let i = 0; i < 14; i++) hearts.push({ x: 150 + Math.random() * 180, y: 200 + Math.random() * 20, t: -Math.random() * 0.8, s: Math.random() * 6 });
  }
  function take(i) {
    const d = dishes[i], a = A.dishes[i];
    if (!d.left) return;
    const slot = A.vessel && !d.ready ? freeSlot() : -1;
    if (A.vessel && !d.ready && slot < 0) { api.caption?.('เต็มแล้ว รอให้สุกก่อนนะ'); return; }
    d.left--; api.caption?.(d.text); api.sfx?.('blip');
    if (slot < 0) return toBowl(a.piece, d.x, d.y - 4);
    const [sx, sy] = SLOTS[slot], to = [240 + sx, cfg.vesselY + sy];
    flying.push({ img: a.piece, from: [d.x, d.y - 4], to, t: 0, slot, end() { cooking.push({ slot, x: to[0], y: to[1], t: 0, raw: a.piece, done: a.cooked }); api.sfx?.('step'); } });
  }
  const hit = (x, y) => {
    let best = -1, bd = 1;
    cfg.dishes.forEach((d, i) => { const b = A.dishes[i].base, k = Math.max(Math.abs(x - d.x) / (b.width / 2 + 4), Math.abs(y - d.y) / (b.height / 2 + 4)); if (k < bd) { bd = k; best = i; } });
    return best;
  };

  function drawVessel(ctx, t) {
    const v = A.vessel, x0 = 240 - v.w / 2, y0 = cfg.vesselY - v.h / 2;
    if (cfg.vessel === 'grill') {
      blit(ctx, v.under, x0, y0);
      for (let i = 0; i < 60; i++) { // embers under the mesh
        const x = x0 + 16 + (i * 37) % 122, y = y0 + 24 + (i * 23) % 72, k = Math.sin(t * 2 + i * 1.7);
        ctx.fillStyle = k > 0.4 ? '#f4813f' : k > -0.3 ? '#b8361f' : '#6a1f26'; ctx.fillRect(x, y, 4 + (i % 3), 3);
        if (k > 0.7) { ctx.fillStyle = '#ffce7a'; ctx.fillRect(x + 1, y + 1, 2, 1); }
      }
      blit(ctx, v.mesh, x0, y0);
    } else for (let i = 0; i < 26; i++) { // rolling boil
      const u = (t * (0.7 + (i % 5) * 0.12) + i * 0.37) % 1, n = Math.floor(t * (0.7 + (i % 5) * 0.12) + i * 0.37), a = i * 2.4 + n * 1.3, k = 0.2 + ((i * 7 + n * 3) % 10) / 14;
      const nx = Math.cos(a) * k, ny = Math.sin(a) * k, c = v.broth[side(nx, ny) ? 1 : 0], x = Math.round(240 + nx * 54), y = Math.round(cfg.vesselY - 4 + ny * 36), s = u < 0.4 ? 1 : u < 0.8 ? 2 : 3;
      if (Math.abs(nx - 0.36 * Math.sin(ny * Math.PI)) < 0.1) continue;
      ctx.fillStyle = c[3]; ctx.fillRect(x - s + 1, y - s + 1, s * 2 - 1, s * 2 - 1);
      if (s > 1) { ctx.fillStyle = c[1]; ctx.fillRect(x - s + 2, y - s + 2, s * 2 - 3, s * 2 - 3); }
    }
  }
  function steam(ctx, x, y, t, n, spread, tall) {
    for (let i = 0; i < n; i++) {
      const u = (t * 0.3 + i / n) % 1, sx = x + Math.sin(i * 5.1) * spread + Math.sin(u * 6 + i) * 4;
      ctx.globalAlpha = 0.34 * Math.sin(u * Math.PI); ctx.fillStyle = '#fffaf0';
      const s = 2 + Math.round(u * 4); ctx.fillRect(Math.round(sx), Math.round(y - u * tall), s, s);
    }
    ctx.globalAlpha = 1;
  }

  return {
    /** A pixel picture of the meal half way through, for the frame in the room. */
    picture() {
      if (!A) paint();
      reset(); still = true;
      dishes.forEach((d, i) => { d.left = Math.ceil((d.takes || 2) * (i % 2 ? 0.5 : 0.7)); });
      if (A.vessel) dishes.map((d, i) => i).filter((i) => !dishes[i].ready).slice(0, 4).forEach((i, n) => { const [x, y] = SLOTS[n]; cooking.push({ slot: n, x: 240 + x, y: cfg.vesselY + y, t: n % 2 ? 2 : 0.6, raw: A.dishes[i].piece, done: A.dishes[i].cooked }); });
      bowls.forEach((list, b) => [0, 1, 2].forEach((n) => { const a = n * 2.4 + b; list.push({ img: A.dishes[(n * 2 + b) % A.dishes.length].cooked, x: cfg.bowls[b].x + Math.round(Math.cos(a) * 12), y: cfg.bowls[b].y - 5 + Math.round(Math.sin(a) * 6) }); }));
      const all = sprite(480, 270, (p) => this.draw(p.ctx, 2.3));
      still = false; reset();
      // Doubled, with a white border like a print, so the pixels stay crisp.
      return sprite(992, 572, (p) => { p.rect(0, 0, 992, 572, '#fffaf0'); p.rect(14, 14, 964, 544, '#d6c0b0'); p.ctx.drawImage(all, 0, 0, 480, 270, 16, 16, 960, 540); });
    },
    enter(a) { api = a || {}; if (!A) paint(); reset(); api.caption?.(cfg.start); },
    exit() { api.caption?.(''); },
    update(dt) {
      time += dt;
      for (const f of [...flying]) { f.t += dt / 0.55; if (f.t >= 1) { flying.splice(flying.indexOf(f), 1); f.end(); } }
      for (const c of [...cooking]) { c.t += dt; if (c.t > 2.4) { cooking.splice(cooking.indexOf(c), 1); toBowl(c.done, c.x, c.y); } }
      for (const h of hearts) h.t += dt; hearts = hearts.filter((h) => h.t < 1.3);
    },
    draw(ctx, t) {
      ctx.drawImage(A.table, 0, 0);
      dishes.forEach((d, i) => {
        const a = A.dishes[i], x0 = Math.round(d.x - a.base.width / 2), y0 = Math.round(d.y - a.base.height / 2), n = Math.ceil(a.bits.length * d.left / (d.takes || 2));
        for (const b of a.bits.slice(0, n)) blit(ctx, b.img, x0 + b.x, y0 + b.y);
        if (a.garnish) blit(ctx, a.garnish, x0, y0);
        const g = (time + i * 0.6) % 3.4;
        if (d.left && g < 0.5 && !still) { const s = g < 0.15 || g > 0.35 ? 1 : 3, x = x0 + a.base.width - 10, y = y0 + 6; ctx.fillStyle = '#fffbe0'; ctx.fillRect(x - s, y, s * 2 + 1, 1); ctx.fillRect(x, y - s, 1, s * 2 + 1); }
      });
      if (A.vessel) drawVessel(ctx, t);
      for (const c of cooking) {
        const bob = cfg.vessel === 'grill' ? 0 : Math.round(Math.sin(t * 5 + c.slot)), img = c.t > 1.4 ? c.done : c.raw;
        blit(ctx, img, c.x - img.width / 2, c.y - img.height / 2 + bob);
        if (cfg.vessel === 'grill') for (let k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? '#ffce7a' : '#fff6d2'; const a = Math.floor(t * 14) * 1.9 + k * 1.7 + c.slot; ctx.fillRect(Math.round(c.x + Math.cos(a) * 13), Math.round(c.y + Math.sin(a) * 7), 1, 1); }
        steam(ctx, c.x, c.y - 4, t + c.slot, 4, 6, 26);
      }
      if (A.vessel) steam(ctx, 240, cfg.vesselY - 10, t, cfg.vessel === 'grill' ? 5 : 12, 44, 60);
      bowls.forEach((list) => list.forEach((b) => blit(ctx, b.img, b.x - b.img.width / 2, b.y - b.img.height / 2)));
      for (const f of flying) {
        const k = ease(f.t), x = f.from[0] + (f.to[0] - f.from[0]) * k, y = f.from[1] + (f.to[1] - f.from[1]) * k, up = Math.sin(k * Math.PI) * 26;
        shadow(ctx, x, y + 6, 8, 2, PAL.shadow); blit(ctx, f.img, x - f.img.width / 2, y - up - f.img.height / 2);
        blit(ctx, A.sticks, x + 1, y - up - A.sticks.height + 6);
      }
      for (const h of hearts) {
        if (h.t < 0) continue;
        const x = Math.round(h.x + Math.sin(h.t * 5 + h.s) * 4), y = Math.round(h.y - h.t * 34);
        ctx.globalAlpha = Math.min(1, (1.3 - h.t) * 2); ctx.fillStyle = R.red[1]; ctx.fillRect(x - 4, y - 3, 9, 5); ctx.fillRect(x - 2, y + 2, 5, 2); ctx.fillStyle = '#ff6f88';
        ctx.fillRect(x - 3, y - 2, 3, 3); ctx.fillRect(x + 1, y - 2, 3, 3); ctx.fillRect(x - 2, y, 5, 2); ctx.fillRect(x - 1, y + 2, 3, 1); ctx.globalAlpha = 1;
      }
    },
    pointer(x, y, type = 'down') {
      if (type !== 'down') return;
      if (finished) { reset(); api.caption?.(cfg.start); return; }
      const i = hit(x, y); if (i >= 0) take(i);
    },
    key(e) {
      if (e.repeat || !['Enter', ' ', 'e'].includes(e.key)) return;
      e.preventDefault?.();
      if (finished) { reset(); api.caption?.(cfg.start); return; }
      const i = dishes.findIndex((d) => d.left); if (i >= 0) take(i);
    },
  };
}
