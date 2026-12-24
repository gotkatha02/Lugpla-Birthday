// Furniture shared by the days at home.
import { RAMP as R, PAL } from '../../art/palette.js';
import { sprite, tone } from '../birthday/px.js';

export const bedLamp = () => sprite(30, 92, (p) => {
  for (const d of [-9, 0, 9]) p.line(15, 40, 15 + d, 88, R.wood[d < 0 ? 4 : d ? 2 : 3], 2);
  p.each(3, 6, 24, 34, (x, y) => { const v = (y - 23) / 17, w = 11 * Math.sqrt(Math.max(0, 1 - v * v * 0.55)); return Math.abs(x + 0.5 - 15) < w ? ((y - 6) % 5 === 0 ? R.gold[2] : tone(R.gold.slice(3), 0.95 - Math.abs(x - 13) * 0.05, x, y, 0.4)) : null; });
  p.rect(9, 4, 12, 2, R.wood[2]); p.rect(9, 40, 12, 2, R.wood[2]); p.outline(PAL.outline);
});
