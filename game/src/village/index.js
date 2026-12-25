// The village outside the front door. The map is in layout.js; no real names appear anywhere.
import { PAL, RAMP as R } from '../art/palette.js';
import { makeCanvas, rng } from '../art/draw.js';
import { shadow } from '../memories/birthday/px.js';
import * as L from './layout.js';
import { paintGround, drawGround, drawWater, seen } from './ground.js';
import { house, workshop, cafe } from './houses.js';
import { paintThings, stand } from './things.js';
import * as Sky from './sky.js';
import { paintLight, drawWindows, drawPuddles, drawLight, drawRain, umbrella } from './light.js';
import { Fireworks } from './fireworks.js';
import { newYearScene } from './newyear.js';
import { clockTower, drawFace } from './clock.js';
import { setRain } from '../core/audio.js';

let tiles = null, cloud;
const map = { src: '' }; // painted by preload, shown on the boards
const PROPS = []; // filled by preload

async function preload() {
  if (tiles) return;
  const A = paintThings(), homes = [];
  for (const [i, p] of L.HOUSES.entries()) { homes.push(house(p.seed, p.home)); if (i % 6 === 5) await new Promise((done) => setTimeout(done)); }
  const shop = workshop(), bar = cafe();
  const painted = await paintGround((g, t) => {
    border(g);
    for (const w of L.WOODS) woods(g, w, A, t);
    L.HOUSES.forEach((p, i) => { if (seen(p, t)) g.drawImage(homes[i], p.x, p.y); });
    g.drawImage(shop, L.WORKSHOP.x, L.WORKSHOP.y); g.drawImage(bar, L.CAFE.x, L.CAFE.y);
    poolside(g, A);
    for (const x of [L.BRIDGE.x - 2, L.BRIDGE.x + L.BRIDGE.w - 6]) g.drawImage(A.rail, x, L.CANAL.y - 12);
  });
  const add = (img, o, shade) => PROPS.push(stand(() => img, o.x, o.y, shade));
  L.TREES.forEach((o, i) => add(A.trees[o.kind][i % 3], o));
  L.BENCHES.forEach((o) => add(A.bench, o, 16)); L.PLANTERS.forEach((o, i) => add(A.planters[i % 3], o, 13));
  L.CARS.forEach((o) => add(A.cars[o.c], o, 29)); add(A.cars.blue, L.OUR_CAR, 29);
  L.BIKES.forEach((o) => add(A.bike, o, 14)); L.LAMPS.forEach((o) => add(A.lamp, o, 5)); L.BOARDS.forEach((o) => add(A.board, o, 14));
  L.POLES.forEach((o) => add(A.pole, o, 5));
  add(A.sala, L.SALA, 0); add(A.swings, L.SWINGS, 22); add(A.slide, L.SLIDE, 18); add(A.cart, L.CART, 16); add(A.isle, { x: L.ROUND.x, y: L.ROUND.y + 12 }, 0);
  L.TABLES.forEach((o) => add(A.table, o, 14));
  const tower = stand(() => A.tower, L.CLOCK.x, L.CLOCK.y, 15);
  PROPS.push({ ...tower, draw(g, t) { tower.draw(g); drawFace(g, L.CLOCK.x, L.CLOCK.y - 84, t); } });
  add(A.arch, { x: L.mainX(64), y: 70 }, 0);
  cloud = clouds(); paintLight();
  tiles = painted; map.src = picture();
}

// Garden wall round the whole village.
function border(g) {
  const wall = (x, y, w, h) => { g.fillStyle = PAL.outline; g.fillRect(x, y, w, h); g.fillStyle = '#f3d1c3'; g.fillRect(x + 1, y + 1, w - 2, h - 2); g.fillStyle = '#fbe4d8'; g.fillRect(x + 1, y + 1, w - 2, 3); g.fillStyle = '#cf9f96'; g.fillRect(x + 1, y + h - 4, w - 2, 3); };
  const gate = L.mainX(50);
  wall(0, 36, gate - 52, 24); wall(gate + 52, 36, L.W, 24); wall(0, L.H - 24, L.W, 26);
  wall(4, 36, 11, L.CANAL.y - 36); wall(L.W - 15, 36, 11, L.CANAL.y - 36); wall(4, L.CANAL.y + L.CANAL.h, 11, 400); wall(L.W - 15, L.CANAL.y + L.CANAL.h, 11, 400);
  // low fence round the pond and field
  const P = L.POND, post = (x, y) => { g.fillStyle = PAL.outline; g.fillRect(x - 1, y - 13, 5, 14); g.fillStyle = R.wood[4]; g.fillRect(x, y - 12, 3, 12); g.fillStyle = R.wood[6]; g.fillRect(x, y - 12, 1, 12); };
  g.fillStyle = R.wood[2]; g.fillRect(16, 389, P.w, 3); g.fillRect(16, 396, P.w, 2); g.fillStyle = R.wood[5]; g.fillRect(16, 388, P.w, 1); g.fillRect(P.x + P.w - 2, 62, 2, 336);
  for (let x = 20; x < P.x + P.w; x += 18) post(x, 400);
  for (let y = 80; y < 398; y += 20) post(P.x + P.w - 3, y);
}
function woods(g, w, A, t) {
  if (!seen({ x: w.x - 60, y: w.y - 90, w: w.w + 120, h: w.h + 100 }, t)) return;
  const r = rng(w.x), kinds = ['mango', 'mango', 'rain', 'plumeria', 'palm'], list = [];
  for (let y = w.y + 40; y < w.y + w.h; y += 17) for (let x = w.x + 26; x < w.x + w.w - 10; x += 44) list.push([x + r() * 26 - 6, y + r() * 9, A.trees[kinds[Math.floor(r() * 5)]][Math.floor(r() * 3)]]);
  for (const [x, y, im] of list.sort((a, b) => a[1] - b[1])) { shadow(g, x, y - 1, im.width * 0.36, 5, 'rgba(20,34,40,0.35)'); g.drawImage(im, Math.round(Math.max(w.x, x - im.width / 2)), Math.round(y - im.height)); }
}
function poolside(g, A) {
  const P = L.POOL;
  for (let i = 0; i < 4; i++) g.drawImage(A.lounger, P.x + 18 + i * 25, P.y + 6);
  g.fillStyle = PAL.outline; g.fillRect(P.x, P.y + P.h - 14, P.w, 14);
  for (let x = 1; x < P.w - 2; x += 5) { g.fillStyle = '#f3eae0'; g.fillRect(P.x + x, P.y + P.h - 16, 4, 15); g.fillStyle = '#ddd0c8'; g.fillRect(P.x + x + 3, P.y + P.h - 16, 1, 15); }
  g.fillStyle = '#fffaf0'; g.fillRect(P.x, P.y + P.h - 12, P.w, 2);
  g.fillStyle = '#e8697d'; g.fillRect(P.x + 84, P.y + 78, 13, 9); g.fillStyle = '#fbd3cb'; g.fillRect(P.x + 86, P.y + 79, 9, 3); g.fillStyle = '#74c6d8'; g.fillRect(P.x + 88, P.y + 81, 5, 3); // swim ring
}
function clouds() {
  const [c, g] = makeCanvas(260, 130), r = rng(12); g.fillStyle = '#24304a';
  const P = Array.from({ length: 9 }, () => [50 + r() * 160, 40 + r() * 50, 26 + r() * 26]);
  for (let y = 0; y < 130; y++) for (let x = 0; x < 260; x++) if (P.some(([a, b, s]) => (x - a) ** 2 + ((y - b) * 1.6) ** 2 < s * s)) g.fillRect(x, y, 1, 1);
  return c;
}
/** Small picture of the whole village for the map boards. */
function picture() {
  const [c, g] = makeCanvas(L.W / 2, L.H / 2);
  g.scale(0.5, 0.5); g.imageSmoothingEnabled = true;
  for (const t of tiles) g.drawImage(t.c, t.x, t.y);
  for (const p of [...PROPS].sort((a, b) => a.baseY - b.baseY)) p.draw(g);
  g.imageSmoothingEnabled = false;
  const x = L.HOME.x + 52, y = L.HOME.y + 40;
  g.fillStyle = '#43293a'; g.fillRect(x - 48, y - 44, 96, 72); g.fillRect(x - 12, y + 28, 24, 12); g.fillStyle = '#fff3dc'; g.fillRect(x - 42, y - 38, 84, 60);
  g.fillStyle = '#e8697d'; for (const [a, b, w] of [[-26, -26, 20], [6, -26, 20], [-32, -20, 64], [-32, -14, 64], [-26, -8, 52], [-20, -2, 40], [-14, 4, 28], [-8, 10, 16]]) g.fillRect(x + a, y + b, w, 7);
  return c.toDataURL('image/png');
}

/* ---- drawn every frame ---- */
let sky = Sky.look(), people = [], last = 0;
const show = new Fireworks();
function draw(g, t, view) {
  sky = Sky.look(); people = [];
  setRain(sky.rain);
  drawGround(g, tiles, view); drawPuddles(g, t, sky, view); drawWindows(g, sky, view); drawWater(g, t, view);
  if (seen({ x: 0, y: L.CANAL.y, w: L.W, h: L.CANAL.h }, view)) fish(g, t);
}
function fish(g, t) {
  for (let i = 0; i < 5; i++) {
    const x = Math.round(L.BRIDGE.x - 40 - i * 62 + Math.sin(t * 0.3 + i * 2) * 26), y = Math.round(L.CANAL.y + 30 + (i * 11) % 24 + Math.sin(t * 0.7 + i) * 2), s = Math.cos(t * 0.3 + i * 2) < 0 ? -1 : 1;
    g.fillStyle = ['#f2874e', '#fffaf0', '#f3bd58'][i % 3]; g.fillRect(x - 3, y, 7, 2); g.fillRect(x - 2, y - 1, 5, 4); g.fillRect(x - s * 5 - 1, y - 1 + (Math.floor(t * 5 + i) % 2), 2, 3);
  }
}
/** Called by the core after each of the two is drawn. */
function drawOver(g, c) { people.push(c); if (sky.rain > 0.12) umbrella(g, c.who, Math.round(c.x), Math.round(c.y)); }
// On New Year's Eve and New Year's Day the neighbours let off fireworks too.
function neighbours(g, t, view) {
  const dt = Math.min(0.05, Math.max(0, t - last)), often = sky.night > 0.6 ? Sky.festive() : 0; last = t;
  if (often && show.bursts.length < 3 && Math.random() < dt * often) show.launch(30 + Math.random() * 420, 30 + Math.random() * 80, { from: 290, size: 0.7 });
  show.update(dt); show.draw(g, view.x, view.y);
}
function drawForeground(g, t, view) {
  wires(g, view);
  if (sky.night < 0.5) daytime(g, t, view);
  drawLight(g, t, sky, view, people, { color: show.skyColor, k: show.sky });
  if (sky.rain) drawRain(g, t, sky, view);
  neighbours(g, t, view);
}
function daytime(g, t, view) {
  // cloud shadows drifting over the roofs
  g.globalAlpha = 0.1;
  for (let i = 0; i < 6; i++) {
    const x = Math.round(((i * 470 + t * 7) % (L.W + 300)) - 280), y = Math.round((i * 397) % L.H - 60);
    if (seen({ x, y, w: 260, h: 130 }, view)) g.drawImage(cloud, x, y);
  }
  g.globalAlpha = 1;
  // butterflies near the parks and leaves in the wind
  for (const [i, p] of [L.PARK1, L.PARK2, L.PARK1, L.PARK2].entries()) {
    const x = Math.round(p.x + p.w * (0.3 + i * 0.13) + Math.sin(t * 0.5 + i * 2) * 50), y = Math.round(p.y + 50 + Math.sin(t * 0.9 + i) * 24 + Math.sin(t * 5) * 2), open = Math.floor(t * 8 + i) % 2;
    g.fillStyle = [PAL.party[1], PAL.white, PAL.party[0], PAL.party[3]][i]; g.fillRect(x - (open ? 3 : 1), y - 1, open ? 3 : 1, 3); g.fillRect(x + 1, y - 1, open ? 3 : 1, 3); g.fillStyle = PAL.outline; g.fillRect(x, y - 1, 1, 4);
  }
  for (let i = 0; i < 7; i++) {
    const k = (t * 0.07 + i * 0.143) % 1, x = Math.round(view.x + ((i * 83 + k * 150 - view.x * 0.6) % view.w + view.w) % view.w), y = Math.round(view.y + k * (view.h + 10) - 5);
    g.fillStyle = i % 3 ? '#8bba6e' : '#f3bd58'; g.fillRect(x + Math.round(Math.sin(t * 2 + i) * 4), y, 2 + (Math.floor(t * 3 + i) % 2), 1);
  }
}
function wires(g, v) {
  g.fillStyle = 'rgba(46,32,54,0.55)';
  for (let i = 1; i < L.POLES.length; i++) {
    const a = L.POLES[i - 1], b = L.POLES[i];
    if (a.lane !== b.lane || b.x - a.x > 420 || !seen({ x: a.x, y: a.y - 100, w: b.x - a.x, h: 60 }, v)) continue;
    for (const [dy, dx, sag] of [[94, -8, 9], [94, 8, 11], [86, 0, 13]]) for (let x = Math.max(a.x + dx, v.x); x < Math.min(b.x + dx, v.x + v.w); x++) {
      const k = (x - a.x - dx) / (b.x - a.x); g.fillRect(x, Math.round(a.y - dy + 4 * k * (1 - k) * sag), 1, 1);
    }
  }
}

/* ---- things to look at ---- */
const spot = (id, label, box, title, text, more = {}) => ({ id, label, ...box, inspect: { title, text, ...more }, draw() {} });
const around = (o, w, h) => ({ x: o.x - w / 2, y: o.y - h, w, h });
const objects = [
  { id: 'our-car', label: 'ขึ้นรถไปเที่ยว', ...around(L.OUR_CAR, 60, 28), places: true, draw() {} },
  ...L.BOARDS.map((b, i) => spot(`map-${i}`, 'ดูแผนที่', around(b, 34, 32), 'แผนที่หมู่บ้าน', 'หัวใจสีชมพูคือบ้านของเรา', { images: [map] })),
  spot('cafe', 'คาเฟ่ริมสระ', { x: L.CAFE.x + 44, y: L.CAFE.y + 54, w: 28, h: 30 }, 'คาเฟ่ริมสระ', 'กลิ่นครัวซองต์อบใหม่ลอยออกมาถึงหน้าร้าน'),
  spot('pool', 'สระว่ายน้ำ', { x: L.POOL.x + 20, y: L.POOL.y + 90, w: 88, h: 42 }, 'สระว่ายน้ำ', 'น้ำใสแจ๋ว มีห่วงยางสีชมพูลอยอยู่หนึ่งอัน'),
  spot('isle', 'วงเวียน', around({ x: L.ROUND.x, y: L.ROUND.y + 12 }, 40, 26), 'วงเวียน', 'ดอกไม้กลางวงเวียนกำลังบาน'),
  spot('lily', 'สระบัว', L.LILY, 'สระบัวในสวน', 'ดอกบัวบานอยู่หลายดอก ลองนั่งพักที่ม้านั่งข้างๆ ดูสิ'),
  spot('sala', 'ศาลา', around(L.SALA, 70, 30), 'ศาลาในสวน', 'ลมเย็นดี เหมาะกับนั่งเล่นด้วยกันตอนเย็น'),
  spot('cart', 'รถไอศกรีม', around(L.CART, 40, 44), 'รถไอศกรีม', 'กริ๊งๆ ไอศกรีมมาแล้ว รับคนละโคนไหม'),
  spot('canal', 'ดูปลา', { x: L.BRIDGE.x - 74, y: L.CANAL.y - 8, w: 40, h: 10 }, 'คลองหลังหมู่บ้าน', 'ปลาตัวเล็กว่ายมาดูว่าใครยืนอยู่ริมคลอง'),
  clockTower,
  spot('field', 'ดูบึงบัว', { x: 270, y: 215, w: 18, h: 34 }, 'บึงบัวข้างหมู่บ้าน', 'บัวเต็มบึง ถัดไปเป็นทุ่งสีเขียวกว้างๆ'),
];

export default {
  id: 'village', title: 'หมู่บ้านของเรา', theme: 'day', music: 'home', preload, objects,
  newYear: { left: Sky.untilNewYear, scene: newYearScene },
  place: { name: 'หมู่บ้าน', width: L.W, height: L.H, FLOOR: L.FLOOR, COLLIDERS: L.COLLIDERS, SPAWN: L.SPAWN, EXIT: L.EXIT, CATS: L.CATS, PROPS, draw, drawOver, drawForeground, leave: () => setRain(0) },
};
