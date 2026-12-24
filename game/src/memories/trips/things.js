// Small shared objects for the garden and car memories.
import { PAL } from '../../art/palette.js';
import { CAR, BENCH, carArt } from './car-place.js';
import { kuromi, shark, cup, small } from './toys.js';
import { once } from './stage.js';

const TOYS = { kuromi: once(() => small(kuromi(), 0.5)), shark: once(() => small(shark()[0], 0.36)), cup: once(() => small(cup(), 0.5)) };
/** The car itself is part of the place; this is only what you tap. */
export const car = (label, scene) => ({ id: 'car', label, x: CAR.x, y: CAR.y, w: CAR.w, h: CAR.h, solid: false, sortY: 0, draw() {}, inspect: { scene } });
/** A toy sitting on the bench. */
export const onBench = (toy, dx, label, inspect) => {
  const w = { kuromi: 30, shark: 54, cup: 17 }[toy], h = { kuromi: 33, shark: 35, cup: 26 }[toy];
  return { id: toy, label, x: BENCH.x + dx, y: BENCH.y + 14 - h, w, h, solid: false, sortY: 235, draw(g, t) { g.drawImage(TOYS[toy](), this.x, this.y + (toy === 'cup' ? 0 : Math.round(Math.sin(t * 1.8) * 0.6))); }, inspect };
};
/** The white car waiting outside the garden's glass front. */
export const parked = once(() => carArt('white'));
export const shade = (g, x, y, w) => { g.save(); g.fillStyle = PAL.shadow; g.fillRect(x, y, w, 3); g.restore(); };
