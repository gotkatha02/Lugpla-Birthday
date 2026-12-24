import { C, R, P, ellipse, glow, art } from './px.js';

// A tree of flat cut fins around a trunk, turned by `rot` radians.
// (cx, top) is the tip, `h` the height, `hw` the half width of the lowest tier.
export function drawTurningTree(ctx, cx, top, h, hw, rot, opts = {}) {
  const { tiers = 5, fins = 7, lit = true, t = 0, rails = true, snow = false } = opts;
  const ramp = [C.g0, C.g1, C.g2, C.g3];
  const tier = [];
  for (let i = 0; i < tiers; i++) {
    const y0 = top + (h * i * 0.88) / tiers, y1 = top + (h * (i + 1)) / tiers;
    const w1 = 3 + (hw - 3) * ((i + 1) / tiers);
    tier.push({ y0, y1, w0: i ? w1 * 0.34 : 0.5, w1 });
  }
  R(ctx, cx - 2, top + h - 1, 4, 5, C.w1); R(ctx, cx - 2, top + h - 1, 1, 5, C.w3);
  const orn = [];
  for (let i = tiers - 1; i >= 0; i--) {
    const q = tier[i], y0 = Math.round(q.y0), y1 = Math.round(q.y1);
    for (let y = y0; y < y1; y++) {
      const k = (y - y0) / (y1 - y0);
      const w = q.w0 + (q.w1 - q.w0) * Math.pow(k, 0.85);
      let from = null, col = null;
      const W = Math.round(w);
      for (let x = -W; x <= W + 1; x++) {
        let c = null;
        if (x <= W) {
          const a = Math.asin(Math.max(-1, Math.min(1, x / (w + 0.5)))) + rot;
          const f = (((a * fins) / (Math.PI * 2)) % 1 + 1) % 1;
          // the gap between fins cuts notches into the lower edge
          const notch = y >= y1 - 2 && f > 0.62 && f < 0.95;
          if (!notch) {
            let s = f < 0.18 ? 3 : f < 0.52 ? 2 : f < 0.74 ? 1 : 0;
            if (x > W * 0.55 && s) s--;
            if (k < 0.18 && i) s = Math.max(0, s - 1);
            c = ramp[s];
            if (snow && s === 3 && k > 0.35 && k < 0.6) c = C.i2;
          }
        }
        if (c !== col) {
          if (col) R(ctx, cx + from, y, x - from, 1, col);
          from = x; col = c;
        }
      }
    }
    if (rails) {
      const w = Math.round(q.w1);
      for (let x = -w; x <= w; x++) {
        const dip = Math.round(Math.sqrt(1 - (x / (w + 0.5)) ** 2) * 1.6);
        P(ctx, cx + x, y1 - 1 + dip, C.r3);
        const a = Math.asin(x / (w + 0.5)) + rot;
        const bead = ((((a * fins * 2) / (Math.PI * 2)) % 1) + 1) % 1 < 0.3;
        P(ctx, cx + x, y1 + dip, bead ? C.r5 : C.r1);
      }
    }
    const n = 3 + i;
    for (let j = 0; j < n; j++) {
      const a = (j / n) * Math.PI * 2 + i * 1.3 + rot;
      if (Math.cos(a) < 0.12) continue;
      orn.push({ x: cx + Math.sin(a) * q.w1 * 0.8, y: y1 - 3 - (j % 2) * 2, k: (i * 3 + j) % 4, j: i * 5 + j });
    }
  }
  for (const o of orn) {
    const x = Math.round(o.x), y = Math.round(o.y);
    if (hw > 14 && o.k === 0) { // stocking
      R(ctx, x, y - 1, 2, 3, C.c3); R(ctx, x, y + 2, 3, 1, C.c1); P(ctx, x, y - 1, C.r4); P(ctx, x + 1, y - 1, C.r4);
    } else {
      const on = lit && Math.sin(t * 3 + o.j * 1.9) > -0.3;
      const col = [C.y2, C.r4, C.y1, C.i2][o.k];
      R(ctx, x, y, hw > 14 ? 2 : 1, hw > 14 ? 2 : 1, col);
      if (on) { glow(ctx, x, y, hw > 14 ? 3 : 2, col, 0.16, 2); P(ctx, x, y, C.y3); }
    }
  }
}

export function star(ctx, cx, cy, big, tw = 0) {
  const s = big
    ? ['....a....', '....a....', '...aab...', 'aaaaabbbb', '.aaaabbb.', '..aaabb..', '..aabbb..', '.aa...bb.', '.a.....b.']
    : ['..a..', 'aaabb', '.aab.', '.a.b.'];
  if (tw) glow(ctx, cx, cy, big ? 12 : 7, C.y1, 0.05 + 0.03 * tw, 3);
  art(ctx, s, Math.round(cx - s[0].length / 2), Math.round(cy - s.length / 2), { a: C.y2, b: C.y0 });
}
export { ellipse };
