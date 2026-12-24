// Putting the Christmas tree together: bundles of branches, then the ornaments, then the star.
import { RAMP as R, PAL } from '../../art/palette.js';
import { drawCharacter } from '../../art/characters.js';
import { sprite, tone, blit, shadow, halo, clamp, backOut } from '../birthday/px.js';
import { closeup } from '../gifts/closeup.js';
import { treeTier, treeStand, treeStar, bauble, HANG, TIERS } from './art.js';

export const tree = new Set(['low']); // the lowest branches are already on; what has been put up; the tree in the room shows the same
const BUNDLES = ['low', 'mid', 'top'], KINDS = ['gold', 'silver', 'red'];
const built = (tier) => tree.has(BUNDLES[tier >> 1]);
const LOOK = { gold: 'tinsel', silver: 'glitter', red: 'plain' };

/** Paints for one size of tree. `drop(what)` gives how far a part still has to fall. */
export function treeArt(w, h, r) {
  const tiers = Array.from({ length: TIERS }, (_, i) => treeTier(w, h, i)), stand = treeStand(w, h), star = treeStar(r * 2 + 1);
  const balls = Object.fromEntries(KINDS.map((k) => [k, [bauble(r, k, LOOK[k]), bauble(r, k, k === 'red' ? 'glitter' : 'facet', 5)]]));
  return (ctx, x, y, t, drop = () => 0) => {
    blit(ctx, stand, x - 4, y - 4);
    for (let i = 0; i < TIERS; i++) {
      if (built(i)) blit(ctx, tiers[i], x - 4, y - 4 - drop(BUNDLES[i >> 1]) * (1 + (i % 2) * 0.4));
      HANG.forEach(([a, b, tier, kind], j) => { if (tier === i && built(i) && tree.has(kind)) { const img = balls[kind][j % 2]; blit(ctx, img, x + a * w - img.width / 2 + (r > 3 ? Math.sin(t * 1.3 + j) * 0.7 : 0), y + b * h - 3 - drop(kind)); } });
    }
    if (tree.has('star')) blit(ctx, star, x + w / 2 - star.width / 2, y - star.height * 0.42 - drop('star'));
  };
}

const TX = 162, TY = 30, TW = 156, TH = 196;
let A = null;
const branch = () => sprite(38, 20, (p) => {
  for (let k = 0; k < 3; k++) for (let i = 0; i < 30; i++) { const x = 4 + i, y = 6 + k * 4 + Math.sin(i * 0.3 + k) * 1.4; for (const d of [-1, 1]) p.line(x, y, x + 2, y + d * 3, R.green[(i + k + d + 4) % 3 + 1]); }
  p.rect(10, 2, 3, 16, R.red[3]); p.rect(10, 2, 1, 16, R.red[4]); p.outline(R.green[0]);
});
const packOf = (kind) => sprite(40, 34, (p) => {
  p.each(1, 1, 38, 32, (x, y) => (Math.abs(x + 0.5 - 20) < 2 + (y - 1) * 0.55 ? ((x + y) % 9 === 0 ? '#ffffff' : 'rgba(219,224,226,.75)') : null));
  [[20, 9], [15, 17], [25, 17], [9, 26], [20, 26], [31, 26]].forEach(([x, y], i) => { const b = bauble(4, kind, i % 2 ? 'plain' : 'glitter'); p.draw(b, x - 7, y - 9); });
  p.rect(16, 0, 9, 4, R.ink[1]); p.rect(18, 1, 5, 1, '#ffffff'); p.outline(PAL.outline);
});
function paint() {
  A = {
    tree: treeArt(TW, TH, 6),
    bg: sprite(480, 270, (p) => {
      p.each(0, 0, 480, 190, (x, y) => ((x % 15) === 0 ? '#9a6f58' : (x % 15) === 1 ? '#f0d0a4' : tone(['#a87a60', '#c49672', '#dcb288', '#efcda0'], 0.86 - Math.abs(x - 240) / 520 - y / 700, x, y, 0.5)));
      p.rect(0, 184, 480, 8, R.cream[3]); p.rect(0, 184, 480, 1, R.cream[4]); p.rect(0, 191, 480, 1, R.wood[1]);
      p.each(0, 192, 480, 78, (x, y) => tone(R.floor, 0.84 - Math.abs(x - 240) / 560 - (y - 192) / 340, x, y, 0.6));
      for (const y of [206, 224, 246]) p.rect(0, y, 480, 1, R.floor[0]); for (let i = 0; i < 16; i++) p.rect((i * 97) % 480, [192, 207, 225][i % 3], 1, [14, 17, 21][i % 3], R.floor[0]);
      p.ell(240, 236, 134, 24, R.red[1]); p.ell(240, 234, 134, 24, R.red[3]); p.ell(240, 234, 124, 21, R.cream[3]); p.ell(240, 234, 118, 19, R.red[2]);
      for (const x of [14, 336]) { p.rect(x + 2, 78, 130, 6, 'rgba(46,24,48,.25)'); p.rect(x, 70, 130, 8, PAL.outline); p.rect(x + 1, 71, 128, 6, R.wood[4]); p.rect(x + 1, 71, 128, 1, R.wood[6]); p.rect(x + 1, 76, 128, 1, R.wood[2]); for (const a of [14, 110]) { p.rect(x + a, 78, 6, 9, PAL.outline); p.rect(x + a + 1, 78, 4, 8, R.wood[3]); } }
      // water bottles on the floor, as that evening
      for (const [x, h] of [[442, 30], [456, 26]]) { p.rect(x, 206 - h, 11, h, PAL.outline); p.each(x + 1, 208 - h, 9, h - 3, (a, b) => tone(['#8cbcd4', '#b8dcea', '#e2f3f8'], 0.9 - (a - x) / 13, a, b, 0.4)); p.rect(x + 1, 212 - h + 6, 9, 6, '#4680c4'); p.rect(x + 3, 203 - h, 5, 4, '#4680c4'); }
    }),
    items: { mid: branch(), top: branch(), gold: packOf('gold'), silver: packOf('silver'), red: packOf('red'), star: treeStar(13) },
    glow: halo(150, 110, [[0.4, 'rgba(255,214,130,.16)'], [0.7, 'rgba(255,200,120,.10)'], [1, 'rgba(255,190,110,.05)']]),
    small: Object.assign(document.createElement('canvas'), { width: 40, height: 44 }),
  };
  A.sg = A.small.getContext('2d');
}
const PARTS = [
  { id: 'mid', x: 30, y: 48, w: 44, h: 24 }, { id: 'top', x: 84, y: 48, w: 44, h: 24 },
  { id: 'gold', x: 332, y: 36, w: 36, h: 36 }, { id: 'silver', x: 369, y: 36, w: 36, h: 36 }, { id: 'red', x: 406, y: 36, w: 34, h: 36 }, { id: 'star', x: 440, y: 40, w: 30, h: 32 },
];
const SAY = {
  mid: 'กิ่งชั้นกลาง จับให้แน่นนะ', top: 'กิ่งยอด ใกล้เป็นต้นแล้ว',
  gold: 'ลูกบอลสีทองวิบวับ', silver: 'ลูกบอลสีเงินลายเส้น', red: 'ลูกบอลสีแดง', star: 'ปักดาวไว้บนยอด',
};
function person(ctx, st, who, x, dir) {
  const hop = Math.round(Math.sin(st.hop * Math.PI) * 9);
  shadow(ctx, x, 240, 28, 4, 'rgba(46,24,48,.3)'); A.sg.clearRect(0, 0, 40, 44);
  drawCharacter(A.sg, who, st.done ? 'down' : dir, 0, 20, 42, st.t, who === 'me' ? 'treeMe' : 'treeHer');
  ctx.drawImage(A.small, x - 60, 240 - 126 - hop, 120, 132);
}
export const treeScene = closeup({
  parts: PARTS,
  start: 'หยิบกิ่งจากชั้นมาประกอบ แล้วแขวนลูกบอล',
  finale: 'เสร็จแล้ว ต้นคริสต์มาสของเรา',
  tint: R.green[4],
  enter(st) { if (!A) paint(); st.at = {}; st.hop = 0; st.done = PARTS.every((p) => tree.has(p.id)); },
  update(st, dt) { st.hop = Math.max(0, st.hop - dt * 2.2); },
  tap(id, st, fx, api) {
    if (tree.has(id)) { st.hop = 1; api.sfx('pop'); return SAY[id]; }
    tree.add(id); st.at[id] = st.t; api.sfx(BUNDLES.includes(id) ? 'step' : 'sparkle');
    if (!BUNDLES.includes(id)) fx.sparks(240, id === 'star' ? 34 : 130, 18, [R.gold[4], R.gold[5], '#ffffff'], 100);
    if (PARTS.every((p) => tree.has(p.id))) { st.done = true; st.hop = 1; }
    return SAY[id];
  },
  draw(ctx, st) {
    ctx.drawImage(A.bg, 0, 0);
    for (const p of PARTS) { const img = A.items[p.id]; if (!tree.has(p.id)) blit(ctx, img, p.x + (p.w - img.width) / 2, 71 - img.height); }
    if (st.done) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.75 + 0.25 * Math.sin(st.t * 2); ctx.drawImage(A.glow, 90, 10); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    shadow(ctx, 240, 230, 44, 5, 'rgba(46,24,48,.35)');
    A.tree(ctx, TX, TY, st.t, (id) => (st.at[id] === undefined ? 0 : Math.round((1 - backOut(clamp((st.t - st.at[id]) / 0.5))) * 46)));
    person(ctx, st, 'partner', 116, 'right'); person(ctx, st, 'me', 384, 'left');
  },
});
