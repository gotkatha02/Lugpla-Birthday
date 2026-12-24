// Two birthday presents on a side table: a pink watch and a trading card made for her.
// Drawn from a photo; the photo itself is not in the repo.
import { RAMP as R, PAL } from '../../art/palette.js';
import { SLOTS } from '../../art/layout.js';
import { sprite, blit, shadow } from './px.js';
import { watchBox, card } from './presents-art.js';
import { watchScene, cardScene } from './presents-scene.js';

const { cx, baseY } = SLOTS.frontRight;
let A = null;
export function paintPresents() {
  A = {
    box: watchBox(false), card: card(),
    table: sprite(54, 34, (p) => {
      for (const x of [5, 45]) { p.rect(x, 12, 4, 21, R.wood[3]); p.rect(x, 12, 1, 21, R.wood[5]); }
      p.rect(9, 25, 36, 3, R.wood[2]); p.rect(1, 2, 52, 12, R.wood[4]); p.rect(1, 2, 52, 1, R.wood[6]); p.rect(1, 11, 52, 3, R.wood[2]);
      p.rect(10, 2, 34, 9, R.rose[5]); p.rect(10, 11, 34, 4, R.rose[4]); for (let x = 11; x < 44; x += 4) p.rect(x, 15, 2, 1, R.rose[3]);
      p.outline(PAL.outline);
    }),
  };
}

export const presents = [
  {
    id: 'watch', label: 'นาฬิกาสีชมพู', x: cx - 24, y: baseY - 60, w: 20, h: 36, solid: false, sortY: baseY,
    collider: { x: cx - 27, y: baseY - 12, w: 54, h: 12 },
    draw(ctx) {
      shadow(ctx, cx + 1, baseY - 1, 27, 3, PAL.shadow); blit(ctx, A.table, cx - 27, baseY - 34);
      shadow(ctx, this.x + 11, this.y + 35, 10, 1, PAL.shadow); blit(ctx, A.box, this.x, this.y);
    },
    inspect: { title: 'นาฬิกาสีชมพู', text: 'นาฬิกา Xiaomi สายสีชมพู ของขวัญวันเกิดครบ 25', scene: watchScene, sceneLabel: 'ลองดูใกล้ๆ' },
  },
  {
    id: 'birthday-card', label: 'การ์ดสะสมลูกปลา', x: cx + 1, y: baseY - 58, w: 25, h: 34, solid: false, sortY: baseY + 0.1,
    draw(ctx, t) {
      shadow(ctx, this.x + 13, this.y + 33, 12, 1, PAL.shadow); blit(ctx, A.card, this.x, this.y);
      const k = (t * 0.5) % 2; // foil catching the light
      if (k < 1) for (let j = 0; j < 26; j++) { const x = Math.round(k * 34 - j * 0.4); if (x > 2 && x < 22) { ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(this.x + x, this.y + 4 + j, 2, 1); } }
    },
    inspect: { title: 'การ์ดสะสมลูกปลา', text: 'การ์ดฟอยล์ใบเดียวในโลก ทำขึ้นสำหรับวันเกิดปีที่ 25 เก็บไว้ในกรอบใส', scene: cardScene, sceneLabel: 'ดูการ์ดใกล้ๆ' },
  },
];
