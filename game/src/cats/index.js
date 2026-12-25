// The neighbourhood cats: who they are, how to draw them, and the little scene for winning one over.
import { CATS as ALL } from './coats.js';
import { catSprite } from './sprites.js';
import { shadow } from '../memories/birthday/px.js';

export { catchScene } from './catch.js';
export const CATS = ALL.map(({ id, name, text }) => ({ id, name, text }));

/** Paints the room-size frames ahead of time. */
export function preload() {
  for (const { id } of CATS) for (const flip of [false, true]) {
    for (let step = 0; step < 4; step++) catSprite(id, 'walk', { step, flip });
    for (const pose of ['sit', 'sleep', 'stretch']) catSprite(id, pose, { flip });
  }
}

/**
 * Draws a cat with its shadow; x, y is the middle of the feet.
 * pose: walk, sit, sleep, happy or stretch. dir: left or right. frame: 0 to 3 while walking.
 */
export function drawCat(ctx, id, x, y, { pose = 'sit', dir = 'right', frame = 0, t = 0 } = {}) {
  x = Math.round(x); y = Math.round(y);
  const seed = id.length * 1.7 + id.charCodeAt(0), beat = Math.max(0, t) + seed;
  const left = dir === 'left', walking = pose === 'walk';
  // The lying sprite looks left, the others right.
  const flip = pose === 'sleep' ? !left : left;
  const img = catSprite(id, pose === 'happy' ? 'sit' : pose, {
    step: walking ? ((frame % 4) + 4) % 4 : 0, flip,
    blink: pose === 'happy' || (pose === 'sit' && beat % 4.3 < 0.16),
    tail: walking && beat % 1.6 < 0.8 ? 1 : 0,
  });
  shadow(ctx, x, y, pose === 'sit' || pose === 'happy' ? 7 : 9, 2, 'rgba(46,24,48,.28)');
  const top = y + 2 - img.height - (pose === 'happy' && beat % 0.6 < 0.3 ? 1 : 0);
  // Asleep, the back rises one row with each breath.
  if (pose === 'sleep' && Math.sin(beat * 1.7) > 0.2) {
    const half = 5;
    ctx.drawImage(img, 0, 0, img.width, half, x - (img.width >> 1), top - 1, img.width, half);
    ctx.drawImage(img, 0, half - 1, img.width, img.height - half + 1, x - (img.width >> 1), top + half - 1, img.width, img.height - half + 1);
  } else ctx.drawImage(img, x - (img.width >> 1), top);
}
