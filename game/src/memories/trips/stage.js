// The common part of a full-screen trip scene: things to press, captions, sparks, keyboard.
import { sparks, wink, hitTest, brackets } from './paint.js';

/**
 * spots: { id: [x, y, w, h] }. press(st, id, fx) returns [caption, sound].
 * update(st, dt, fx) and draw(g, st) do the picture. st.t is the time in seconds.
 */
export function stage({ start, finale, spots, reset, press, update, draw }) {
  const st = { found: new Set(), focus: -1, t: 0 }, fx = sparks(), order = Object.keys(spots);
  let api = null;
  const go = (id) => {
    const r = press(st, id, fx);
    if (!r) return;
    st.found.add(id);
    let [cap, snd = 'pop'] = r;
    if (finale && !st.done && st.found.size === order.length) { st.done = true; cap = `${cap}\n${finale}`; snd = 'win'; fx.hearts(240, 170, 14); }
    api?.sfx?.(snd); api?.caption?.(cap);
  };
  return {
    enter(a) { api = a; fx.clear(); for (const k of Object.keys(st)) delete st[k]; Object.assign(st, { t: 0, found: new Set(), focus: -1, done: false }, reset?.()); st.say = (c, s) => { api?.caption?.(c); if (s) api?.sfx?.(s); }; api?.caption?.(start); },
    update(dt) { st.t += dt; fx.update(dt); update?.(st, dt, fx); },
    draw(g) {
      draw(g, st);
      order.forEach((id, i) => { if (!st.found.has(id) && st.t > 1.5) { const s = spots[id]; wink(g, Math.round(s[0] + s[2] * 0.7), Math.round(s[1] + s[3] * 0.3), st.t, i); } });
      fx.draw(g);
      if (st.focus >= 0) brackets(g, spots[order[st.focus]], st.t);
      if (st.flash > 0) { g.globalAlpha = Math.min(1, st.flash * 1.2); g.fillStyle = '#fffdf4'; g.fillRect(0, 0, 480, 270); g.globalAlpha = 1; }
    },
    pointer(x, y, type = 'down') { if (type !== 'down') return; st.focus = -1; const id = hitTest(spots, x, y); if (id) go(id); },
    key(e) {
      const n = order.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') st.focus = (st.focus + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') st.focus = (Math.max(0, st.focus) + n - 1) % n;
      else if ((e.key === 'Enter' || e.key === ' ') && st.focus >= 0) go(order[st.focus]);
      else return;
      e.preventDefault?.();
    },
    press: go,
    exit() { api?.caption?.(''); api = null; fx.clear(); },
  };
}
/** Bake on first use. */
export const once = (make) => { let v; return () => (v ??= make()); };
export const ease = (v, to, step) => v + Math.max(-step, Math.min(step, to - v));
