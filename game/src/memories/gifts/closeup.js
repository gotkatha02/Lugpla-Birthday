// Frame for a close-up scene: things to tap, glints on what has not been tried,
// one light per part found and a shower of hearts once everything is.
import { PAL, RAMP as R } from '../../art/palette.js';
import { Particles, twinkle } from '../birthday/fx.js';

/**
 * parts: [{ id, x, y, w, h }] (or a function returning them)
 * start, finale: captions. enter(st), update(st, dt), draw(ctx, st, fx) and
 * tap(id, st, fx, api) (returns a caption) are the scene's own.
 */
export function closeup({ parts, start, finale, enter, update, draw, tap, move, up, tint = R.rose[3] }) {
  const list = typeof parts === 'function' ? parts : () => parts;
  let api, st, fx, hover, focus, found, doneT;
  const hit = (x, y) => list().filter((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0]?.id ?? null;
  const press = (id) => {
    const say = tap(id, st, fx, api);
    found.add(id);
    if (doneT < 0 && found.size === list().length) { doneT = 0; api.caption(finale); api.sfx('win'); } else if (say) api.caption(say);
  };
  return {
    enter(a) { api = a; st = { t: 0 }; fx = new Particles(); hover = null; focus = -1; found = new Set(); doneT = -1; enter?.(st); api.caption(start); api.sfx('open'); },
    exit() { fx = null; },
    update(dt) {
      st.t += dt; update?.(st, dt, fx, api); fx.update(dt);
      if (doneT >= 0) { doneT += dt; if (doneT < 7 && Math.random() < dt * 9) fx.hearts(20 + Math.random() * 440, 266, 1); }
    },
    draw(ctx) {
      draw(ctx, st);
      const rs = list();
      rs.forEach((r, i) => {
        if (found.has(r.id) || st.t < 0.8) return;
        const k = (st.t * 0.6 + i * 0.41) % 1.8;
        if (k < 0.5) twinkle(ctx, Math.round(r.x + r.w * 0.7), Math.round(r.y + r.h * 0.25), Math.sin((k / 0.5) * Math.PI));
      });
      const s = focus >= 0 ? rs[focus] : rs.find((r) => r.id === hover);
      if (s) corners(ctx, s, Math.floor(st.t * 3) % 2);
      fx.draw(ctx);
      rs.forEach((r, i) => {
        const x = 12 + i * 11;
        ctx.fillStyle = PAL.outline; ctx.fillRect(x - 4, 258, 9, 6); ctx.fillRect(x - 3, 257, 3, 9); ctx.fillRect(x + 1, 257, 3, 9); ctx.fillRect(x - 1, 264, 3, 3);
        ctx.fillStyle = found.has(r.id) ? tint : R.ink[3]; ctx.fillRect(x - 3, 259, 7, 4); ctx.fillRect(x - 2, 258, 2, 1); ctx.fillRect(x + 1, 258, 2, 1); ctx.fillRect(x - 1, 263, 3, 1);
      });
    },
    pointer(x, y, type) {
      if (type === 'down') { focus = -1; hover = hit(x, y); if (hover) press(hover); }
      else if (type === 'move') { hover = hit(x, y); move?.(x, y, st); } else up?.(st);
    },
    key(e) {
      const n = list().length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') focus = (focus + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') focus = (Math.max(0, focus) + n - 1) % n;
      else if ((e.key === 'Enter' || e.key === ' ') && focus >= 0) press(list()[focus].id);
      else return;
      e.preventDefault();
    },
  };
}

function corners(ctx, r, o) {
  const x0 = Math.round(r.x) - o, y0 = Math.round(r.y) - o, x1 = Math.round(r.x + r.w) + o - 1, y1 = Math.round(r.y + r.h) + o - 1;
  for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
    for (const [d, c] of [[1, PAL.outline], [0, R.gold[5]]]) {
      ctx.fillStyle = c; ctx.fillRect(sx > 0 ? x + d : x - 5 + d, y + d, 6, 1); ctx.fillRect(x + d, sy > 0 ? y + d : y - 5 + d, 1, 6);
    }
  }
}
