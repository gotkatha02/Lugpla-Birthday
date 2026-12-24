// What a meal memory puts in the room: the laid table, a photo stand, a clock, menu boards.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, rng } from '../birthday/px.js';
import { DISH, DECOR, grill, pot, BOWL } from './food.js';
import { heartBalloon } from '../gifts/art.js';

const shrink = (img, w, h) => sprite(w, h, (p) => { p.ctx.imageSmoothingEnabled = true; p.ctx.imageSmoothingQuality = 'high'; p.ctx.drawImage(img, 0, 0, w, h); });
// Shrinking blurs edges; this makes every pixel solid or empty again and adds the outline.
function solid(img) {
  return sprite(img.width + 2, img.height + 2, (p) => {
    p.ctx.drawImage(img, 1, 1); const d = p.ctx.getImageData(0, 0, p.w, p.h);
    for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 120 ? 255 : 0;
    p.ctx.putImageData(d, 0, 0); p.outline(PAL.outline);
  });
}
const dishMini = (kind, w) => { const d = DISH[kind](), full = sprite(d.base.width, d.base.height, (p) => { p.draw(d.base, 0, 0); for (const b of d.bits) p.draw(b.img, b.x, b.y); }); return solid(shrink(full, w, Math.max(6, Math.round(full.height / full.width * w * 0.8)))); };
const vesselMini = (kind, w) => { const v = kind === 'grill' ? grill() : pot(kind); return solid(shrink(sprite(v.w, v.h, (p) => { p.draw(v.under, 0, 0); if (v.mesh) { p.rect(18, 22, 120, 76, '#b8361f'); p.draw(v.mesh, 0, 0); } }), w, Math.round(w * 0.62))); };

/** The laid table, 96x45, standing on the table top. */
export const laidTable = ({ vessel, main, left, right }) => sprite(96, 45, (p) => {
  const mid = vessel ? vesselMini(vessel, 44) : dishMini(main, 40), put = (img, cx, base) => { p.ctx.fillStyle = PAL.shadow; p.ctx.fillRect(Math.round(cx - img.width / 2) + 1, base - 1, img.width, 2); p.draw(img, cx - img.width / 2, base - img.height); };
  put(dishMini(left[0], 23), 13, 24); put(dishMini(right[0], 23), 83, 24);
  put(mid, 48, 39); put(dishMini(left[1], 23), 14, 42); put(dishMini(right[1], 23), 82, 42);
});

/** Photo stand for the coffee table, showing the real photo very small. */
export const photoStand = (img) => sprite(30, 30, (p) => {
  p.line(20, 10, 26, 28, R.wood[1], 2); p.rect(1, 1, 24, 26, PAL.outline); p.rect(2, 2, 22, 24, R.wood[3]); p.rect(2, 2, 22, 1, R.wood[5]); p.rect(2, 2, 1, 24, R.wood[5]); p.rect(4, 4, 18, 20, '#fffaf0');
  const s = Math.min(img.naturalWidth / 16, img.naturalHeight / 18); p.ctx.imageSmoothingEnabled = true; p.ctx.imageSmoothingQuality = 'high';
  p.ctx.drawImage(img, (img.naturalWidth - 16 * s) / 2, (img.naturalHeight - 18 * s) / 2, 16 * s, 18 * s, 5, 5, 16, 18);
});

/** Wall clock stopped at the time on the photo. */
export const clock = (h, m) => sprite(28, 28, (p) => {
  p.ell(14, 14, 12, 12, PAL.outline); p.ell(14, 14, 11, 11, R.wood[3]); p.ell(14, 14, 9, 9, '#fffaf0');
  for (let i = 0; i < 12; i++) p.px(14 + Math.sin(i * Math.PI / 6) * 7.6, 14 - Math.cos(i * Math.PI / 6) * 7.6, i % 3 ? R.steel[3] : R.ink[2]);
  const ma = m / 60 * Math.PI * 2, ha = ((h % 12) + m / 60) / 12 * Math.PI * 2;
  p.line(14, 14, 14 + Math.sin(ma) * 7, 14 - Math.cos(ma) * 7, R.ink[1]); p.line(14, 14, 14 + Math.sin(ha) * 4, 14 - Math.cos(ha) * 4, R.red[2], 2);
});

/** Wooden boards on strings, one per dish. */
export const menuBoards = (kinds) => sprite(112, 38, (p) => {
  p.rect(2, 1, 108, 2, R.wood[1]); p.rect(2, 1, 108, 1, R.wood[4]);
  kinds.forEach((k, i) => {
    const x = 1 + i * 28, y = 7 + (i % 2) * 2, d = DISH[k]();
    p.rect(x + 6, 3, 1, y - 2, R.wood[1]); p.rect(x + 19, 3, 1, y - 2, R.wood[1]);
    p.rect(x, y, 26, 27, PAL.outline); p.rect(x + 1, y + 1, 24, 25, R.wood[4]); p.rect(x + 1, y + 1, 24, 1, R.wood[6]); p.rect(x + 1, y + 24, 24, 2, R.wood[2]);
    p.rect(x + 3, y + 4, 20, 18, R.cream[3]);
    const s = Math.min(1, 18 / d.piece.width, 16 / d.piece.height), img = s < 1 ? solid(shrink(d.piece, Math.round(d.piece.width * s) - 2, Math.round(d.piece.height * s) - 2)) : d.piece;
    p.draw(img, x + 13 - img.width / 2, y + 13 - img.height / 2);
  });
});

/** Split door curtain with a white crest. */
const CREST = {
  bowl: ['..#..#..', '.#..#...', '..#..#..', '........', '########', '########', '.######.', '..####..'],
  flame: ['...#....', '...##...', '.#.###..', '.#####..', '######.#', '########', '.######.', '..####..'],
  pot: ['.#.#.#..', '#.#.#...', '........', '########', '.######.', '.######.', '..####..', '.#....#.'],
  fish: ['...###..', '#.#####.', '######.#', '.#######', '######.#', '#.#####.', '...###..', '........'],
  chili: ['.....##.', '....##..', '..####..', '..#####.', '..####..', '.####...', '###.....', '#.......'],
};
export const noren = (ramp, crest) => sprite(70, 36, (p) => {
  p.rect(0, 1, 70, 3, PAL.outline); p.rect(1, 1, 68, 1, R.wood[4]); p.rect(1, 2, 68, 1, R.wood[2]);
  for (let i = 0; i < 3; i++) {
    const x = 4 + i * 21; p.rect(x, 4, 20, 31, PAL.outline);
    p.each(x + 1, 4, 18, 30, (a, b) => ramp[(a - x) % 9 < 2 ? 1 : (a - x) % 9 > 6 ? 3 : 2]); p.rect(x + 1, 30, 18, 2, '#fffaf0');
    p.map(CREST[crest], { '#': '#fffaf0' }, x + 6, 12);
  }
});

/* ---- floor pieces, about 34x44, standing on their bottom edge ---- */
export const FLOOR = {
  lantern: () => sprite(34, 60, (p) => {
    p.rect(3, 57, 28, 2, R.wood[1]); p.rect(5, 55, 24, 2, R.wood[3]); p.rect(16, 6, 2, 50, R.wood[2]); p.rect(6, 5, 22, 2, R.wood[2]);
    p.rect(12, 9, 10, 3, R.ink[1]); p.ball(17, 27, 13, 16, R.red.slice(1), 0.4, 0.08); for (let y = 14; y < 42; y += 4) p.ell(17, y, 12.5 * Math.sqrt(1 - ((y - 27) / 16) ** 2), 0.6, R.red[1]);
    p.rect(12, 42, 10, 3, R.ink[1]); p.map(CREST.bowl, { '#': '#fff2c4' }, 13, 23); p.outline();
  }),
  brazier: () => sprite(38, 34, (p) => {
    p.ell(19, 14, 17, 7, R.wood[1]); p.each(3, 14, 33, 16, (x, y) => (Math.abs(x - 19) > 17 - (y - 14) * 0.35 ? null : ['#85503f', '#a96e4c', '#c98f60'][x < 13 ? 2 : x < 26 ? 1 : 0])); p.rect(12, 20, 14, 6, R.ink[0]); p.rect(14, 22, 10, 3, '#f4813f'); p.rect(17, 22, 4, 2, '#ffdd8a');
    p.ell(19, 13, 15, 5.4, '#6a1f26'); p.ell(19, 13, 12, 4, '#f4813f'); for (let x = 5; x < 34; x += 4) p.rect(x, 9, 1, 9, '#dbe0e2'); p.rect(5, 12, 29, 1, '#dbe0e2'); p.rect(5, 15, 29, 1, '#dbe0e2');
    const s = DISH.beefStrips().cooked; p.draw(s, 5, 6); p.draw(s, 16, 9); p.rect(7, 30, 4, 3, R.wood[1]); p.rect(27, 30, 4, 3, R.wood[1]); p.outline();
  }),
  veggies: () => sprite(42, 40, (p) => {
    const d = DISH.shabuVeg(), c = d.bits[0].img; p.draw(c, 1, 5); p.draw(c, 15, 1); p.draw(d.bits[4].img, 20, 14); p.draw(d.bits[3].img, 12, 12); p.draw(d.bits[2].img, 4, 17);
    p.each(3, 21, 36, 17, (x, y) => (Math.abs(x - 20.5) > 17.5 - (y - 21) * 0.2 ? null : ((x >> 2) + (y >> 1)) % 2 ? R.wood[4] : R.wood[3])); p.rect(2, 20, 38, 3, R.wood[5]); p.outline();
  }),
  crackers: () => DECOR.crackers(0.62),
  hearts: () => sprite(44, 72, (p) => {
    p.curve(13, 32, 14, 50, 22, 64, R.cream[1]); p.curve(31, 24, 30, 48, 22, 64, R.cream[1]);
    p.draw(heartBalloon(11, R.red.slice(1)), 18, 0); p.draw(heartBalloon(10, R.rose.slice(1)), 1, 11);
    p.rect(16, 63, 12, 8, PAL.outline); p.rect(17, 64, 10, 6, R.gold[2]); p.rect(17, 64, 10, 1, R.gold[4]);
  }),
  chilies: () => sprite(40, 42, (p) => {
    const r = rng(3);
    for (let i = 0; i < 15; i++) { const x = 6 + r() * 26, y = 6 + r() * 12; p.line(x, y, x + r() * 10 - 5, y + 9, R.red[2 + (i % 3)], 3); p.rect(x - 1, y - 2, 2, 3, R.green[3]); }
    p.each(3, 18, 34, 22, (x, y) => (Math.abs(x - 20) > 16.5 - (y - 18) * 0.15 ? null : BOWL.brown[((x + y) >> 2) % 2 ? 3 : 4])); p.rect(2, 17, 36, 3, BOWL.brown[2]); p.rect(11, 25, 18, 9, '#fffaf0'); p.map(CREST.chili, { '#': R.red[2] }, 16, 25); p.outline();
  }),
};
