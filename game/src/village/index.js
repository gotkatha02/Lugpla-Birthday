// The village outside the front door.
import * as L from './layout.js';

export default {
  id: 'village', title: 'หมู่บ้านของเรา', theme: 'day', music: 'home',
  objects: [
    { id: 'our-car', label: 'ขึ้นรถไปเที่ยว', x: L.OUR_CAR.x - 30, y: L.OUR_CAR.y - 26, w: 60, h: 26, places: true, draw() {} },
  ],
  place: {
    name: 'หมู่บ้าน', width: L.W, height: L.H, FLOOR: L.FLOOR, COLLIDERS: L.COLLIDERS, SPAWN: L.SPAWN, EXIT: L.EXIT, CATS: L.CATS, PROPS: [],
    draw(g) {
      g.fillStyle = '#8bba6e'; g.fillRect(0, 0, L.W, L.H);
      g.fillStyle = '#64495f'; for (const c of L.COLLIDERS) g.fillRect(c.x, c.y, c.w, c.h);
    },
  },
};
