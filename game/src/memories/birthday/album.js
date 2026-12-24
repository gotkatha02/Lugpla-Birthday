// The picture album, full screen: two hand-painted pictures on each spread.
// Tap a side, swipe, or use the arrow keys to turn the page.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, blit, tone, tilt, canvas, clamp, shadow } from './px.js';
import { picture, captionOf, indexOf, COUNT, PW, PH } from './pictures.js';
import { flower, leaf, PINK, LILAC, BLOOMS } from './sprites.js';
import { twinkle } from './fx.js';

const BX = 58, BY = 22, W = 182, H = 212, MID = BX + W; // left page corner, page size, spine
const LAST = Math.ceil(COUNT / 2) - 1;

let A = null;
function build() {
  if (A) return A;
  const desk = sprite(480, 270, p => {
    p.each(0, 0, 480, 270, (x, y) => {
      const plank = Math.floor(y / 34), v = y % 34;
      if (v === 0) return R.wood[1];
      if ((x + plank * 170) % 290 === 0) return R.wood[1];
      const grain = Math.sin(y * 0.9 + Math.sin(x * 0.021 + plank * 3) * 5) * 0.09;
      return tone(R.wood.slice(1, 6), 0.62 - Math.hypot((x - 200) / 400, (y - 90) / 260) * 0.42 + grain + (v === 1 ? 0.12 : 0), x, y, 0.7);
    });
    // cover and its shadow
    p.each(BX - 10, BY - 4, W * 2 + 30, H + 26, (x, y) => (x > BX - 2 && y > BY + 6 && (x < BX + W * 2 + 14 || (x + y) & 1) && (y < BY + H + 15 || (x + y) & 1) ? '#4a2a30' : null));
    p.each(BX - 7, BY - 7, W * 2 + 14, H + 14, (x, y) => tone(R.rose, 0.4 - (y - BY) / 900 - (y > BY + H + 4 ? 0.2 : 0) + (y < BY - 5 ? 0.2 : 0), x, y, 0.4));
    for (const [x, y] of [[BX - 7, BY - 7], [BX + W * 2 - 3, BY - 7], [BX - 7, BY + H - 3], [BX + W * 2 - 3, BY + H - 3]]) p.rect(x, y, 10, 10, R.gold[3]), p.rect(x, y, 10, 1, R.gold[5]), p.rect(x, y + 9, 10, 1, R.gold[1]);
    // page edges showing under the open pages
    for (let i = 0; i < 4; i++) { p.rect(BX - 3 + i, BY - 1, W * 2 + 6 - i * 2, H + 4 - i, i & 1 ? R.cream[3] : R.cream[1]); }
    // flowers and a cup on the desk
    p.draw(flower(12, 6, PINK), 6, 212); p.draw(leaf(18, 10), 26, 216); p.draw(flower(8, 5, LILAC), 28, 236);
    p.ell(28, 40, 19, 19, R.wood[1]); p.ell(26, 37, 18, 18, R.cream[2]); p.ell(26, 36, 17, 17, R.cream[4]); p.ell(26, 36, 12, 12, R.wood[1]); p.ell(26, 36, 10.5, 10.5, (x, y) => tone(R.wood, 0.42 - Math.hypot(x - 23, y - 33) / 60, x, y, 0.5));
    p.map(['##.##', '#####', '.###.', '..#..'], { '#': R.cream[3] }, 24, 34);
  });
  // one page; the spine side is darker
  const paper = side => sprite(W, H, p => {
    p.each(0, 0, W, H, (x, y) => {
      const d = side ? x : W - 1 - x, l = d < 14 ? 0.35 + d * 0.036 : 0.93;
      return tone(['#cfb5a4', '#e6d3bf', '#f5e8d5', '#fdf6e8'], l, x, y, 0.8);
    });
    for (let y = 10; y < H - 8; y += 10) for (let x = 10; x < W - 6; x += 10) p.px(x, y, '#ecdcc6');
  });
  const tape = c => tilt(sprite(26, 8, p => { p.each(0, 0, 26, 8, (x, y) => ((x === 0 || x === 25) && y & 1 ? null : y === 0 || y === 7 ? c[3] : (x + y) % 6 < 2 ? c[4] : c[2])); }), -7);
  const arrow = s => sprite(17, 17, p => { p.ell(8, 8, 7, 7, R.cream[4]); p.outline(PAL.outline); for (let i = 0; i < 4; i++) p.rect(s > 0 ? 10 - i : 6 + i, 8 - i, 2, i * 2 + 1, R.rose[2]); });
  A = { desk, paper: [paper(0), paper(1)], tapes: [PINK, R.teal, R.gold, R.peri, LILAC].map(tape), arrows: [arrow(-1), arrow(1)], pages: [] };
  return A;
}

// Page n of the album with its picture glued in.
function page(n) {
  build();
  return (A.pages[n] ||= sprite(W, H, p => {
    const side = n & 1, cx = side ? 96 : 86, x = cx - PW / 2, y = 42;
    p.draw(A.paper[side], 0, 0);
    // doodles behind the picture
    const c = BLOOMS[n % BLOOMS.length];
    p.draw(flower(9, 6, c), side ? 150 : 8, 164); p.draw(flower(6, 5, BLOOMS[(n + 2) % 6]), side ? 138 : 32, 178); p.draw(leaf(14, 8, !!side), side ? 134 : 28, 162);
    const heart = (a, b, col) => p.map(['.#.#.', '#####', '#####', '.###.', '..#..'], { '#': col }, a, b);
    heart(side ? 22 : 150, 20, R.rose[3]); heart(side ? 32 : 141, 28, R.rose[4]);
    // print with a white border
    p.rect(x - 4, y - 3, PW + 12, PH + 24, '#d9c3ae');
    p.rect(x - 7, y - 7, PW + 14, PH + 26, '#a98a80'); p.rect(x - 6, y - 6, PW + 12, PH + 24, '#fffdf6');
    p.rect(x - 1, y - 1, PW + 2, PH + 2, R.ink[2]);
    p.draw(picture(n), x, y);
    heart(cx - 2, y + PH + 7, c[2]);
    p.draw(A.tapes[n % 5], cx - 19, y - 16);
  }));
}

export function albumScene(first) {
  let api = {}, at = 0, turn = null, start = null;
  const tell = () => api.caption?.([at * 2, at * 2 + 1].filter(i => i < COUNT).map(captionOf).join('  ·  '));
  const go = d => {
    if (turn || at + d < 0 || at + d > LAST) return;
    turn = { d, k: 0, from: at }; at += d; api.sfx?.('blip'); tell();
  };
  return {
    enter(a = {}) { api = a || {}; at = Math.floor(indexOf(first) / 2); turn = start = null; build(); tell(); },
    exit() { api.caption?.(''); },
    update(dt) { if (turn && (turn.k += dt * 2.6) >= 1) turn = null; },
    draw(ctx, t) {
      ctx.imageSmoothingEnabled = false;
      blit(ctx, A.desk, 0, 0);
      const a = turn ? turn.from : at, fwd = turn?.d > 0;
      // what lies flat while a leaf is in the air
      blit(ctx, page((turn && !fwd ? at : a) * 2), BX, BY);
      blit(ctx, page((turn && fwd ? at : a) * 2 + 1), MID, BY);
      if (turn) {
        const c = Math.cos(clamp(turn.k) * Math.PI), front = c > 0, w = Math.max(1, Math.round(Math.abs(c) * W));
        const right = fwd === front;
        const img = page(fwd ? (front ? a * 2 + 1 : at * 2) : (front ? a * 2 : at * 2 + 1));
        const lift = Math.round(Math.sin(turn.k * Math.PI) * 7), x = right ? MID : MID - w;
        ctx.fillStyle = 'rgba(60,30,40,.22)'; ctx.fillRect(right ? MID : MID - w - 6, BY, w + 6, H);
        // squeezed columns, rising a little towards the free edge
        for (let i = 0; i < w; i++) {
          const far = right ? i / w : 1 - i / w;
          ctx.drawImage(img, Math.floor((i / w) * W), 0, 1, H, x + i, BY - Math.round(far * lift), 1, H);
        }
        ctx.fillStyle = `rgba(70,35,45,${(0.3 * (1 - Math.abs(c))).toFixed(2)})`; ctx.fillRect(x, BY, w, H - lift);
      }
      const bob = Math.round(Math.sin(t * 3));
      if (at > 0) blit(ctx, A.arrows[0], 30 - bob, 120);
      if (at < LAST) blit(ctx, A.arrows[1], 433 + bob, 120);
      for (let i = 0; i <= LAST; i++) { ctx.fillStyle = i === at ? R.gold[4] : R.wood[1]; ctx.fillRect(240 - LAST * 5 + i * 10 - 2, 10, 4, 3); }
      twinkle(ctx, 446, 60, Math.sin(t * 2) * 0.5 + 0.5); twinkle(ctx, 24, 190, Math.sin(t * 1.7 + 2) * 0.5 + 0.5);
    },
    pointer(x, y, type = 'down') {
      if (type === 'down') start = x;
      else if (type === 'up' && start !== null) {
        const dx = x - start; start = null;
        go(Math.abs(dx) > 25 ? (dx < 0 ? 1 : -1) : x > 240 ? 1 : -1);
      }
    },
    key(e) {
      if (['ArrowRight', 'd', 'Enter', ' ', 'e'].includes(e.key)) { e.preventDefault?.(); go(1); }
      else if (['ArrowLeft', 'a'].includes(e.key)) { e.preventDefault?.(); go(-1); }
    },
  };
}
