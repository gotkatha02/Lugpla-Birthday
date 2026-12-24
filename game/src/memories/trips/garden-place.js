// The indoor tulip garden, walkable. Two memories share it: they start at different ends.
import { PAL } from '../../art/palette.js';
import { makeCanvas, rng, bayer } from '../../art/draw.js';
import { R, P, line, ellipse } from '../christmas/px.js';
import { fill, figure } from './paint.js';
import { tulip, lattice, urn } from './tulips.js';
import { once } from './stage.js';

const W = 640, GL = 176; // glass front on the left up to GL, flower beds beyond it
const HEDGE = ['#1c3336', '#24493f', '#356b49', '#4f8f55', '#79b365'], STONE = ['#8f8d92', '#a9a7a8', '#c0bdba', '#d3d0ca', '#e3e0d8'], CARPET = ['#6d6f7c', '#7c7f8b', '#8b8e99', '#9a9da6'];

function hedge(g, x0, x1, y, h, seed) {
  const r = rng(seed); R(g, x0, y - h + 2, x1 - x0, h, HEDGE[1]);
  for (let i = 0; i < (x1 - x0) * 0.9; i++) { const x = x0 + r() * (x1 - x0), v = r(), py = y - h + 1 + v * (h - 1), c = 1 + Math.floor((1 - v) * 2.4); ellipse(g, x, py, 2, 1, HEDGE[c]); P(g, x, py - 1, HEDGE[Math.min(4, c + 1)]); }
}
const BEDS = [['purple', 88, 9, 3, 5], ['purple', 93, 9, 3, 5], ['purple', 98, 10, 3, 5], ['orange', 104, 11, 4, 5], ['orange', 110, 12, 4, 6], ['white', 118, 14, 4, 6], ['white', 125, 15, 4, 6], ['white', 131, 15, 4, 6]];

const A = once(() => {
  const layer = (paint) => { const [c, g] = makeCanvas(W, 270); paint(g); return c; };
  const back = layer((g) => {
    lattice(g, W, 44); R(g, 0, 42, W, 6, '#f5f7f4'); R(g, 0, 47, W, 2, '#9aa5a8');
    // ivy wall behind the beds, tall green pillars, urns
    fill(g, [[GL, 49], [W, 49], [W, 136], [GL, 136]], HEDGE, (x, y) => 0.42 + Math.sin(x * 0.5 + Math.sin(y * 0.7) * 2) * 0.2 + Math.sin(y * 0.9 + x * 0.13) * 0.16 - (y - 49) * 0.002, 1);
    for (const x of [236, 372, 512, 606]) { fill(g, [[x, 30], [x + 18, 30], [x + 18, 96], [x, 96]], ['#12332b', '#1b4a3b', '#2a6850', '#3f8a68'], (a, b, u) => 0.85 - u * 0.75); ellipse(g, x + 9, 30, 9, 2, '#4f9c78'); }
    urn(g, 212, 83, 1, 3); urn(g, 306, 83, 1.1, 5); urn(g, 444, 83, 1.1, 7); urn(g, 566, 83, 1, 9);
    // glass front with a double door
    fill(g, [[0, 49], [GL, 49], [GL, 132], [0, 132]], ['#5b7a80', '#7899a0', '#98b6ba', '#bcd2d3', '#dfeaea'], (x, y) => 0.5 + Math.sin((x + y) * 0.05) * 0.2 - (y - 49) * 0.002, 0.9);
    const r = rng(4); g.globalAlpha = 0.55; for (let x = 4; x < GL; x += 5) if (x < 58 || x > 122) tulip(g, x, 126, 10, 3, x < 60 ? 'orange' : 'yellow', r); g.globalAlpha = 0.35; for (let i = 0; i < 5; i++) line(g, 10 + i * 36, 126, 46 + i * 36, 50, '#ffffff', 2); g.globalAlpha = 1;
    for (const x of [0, 56, 122, GL - 4]) { R(g, x, 48, 4, 88, '#d8c3b4'); R(g, x, 48, 1, 88, '#f5ead9'); R(g, x + 3, 48, 1, 88, '#8a7468'); }
    R(g, 0, 70, GL, 2, '#8a9ca0'); R(g, 0, 131, GL, 5, '#c9b4a4'); R(g, 0, 131, GL, 1, '#f5ead9'); R(g, 90, 72, 1, 60, '#50666c'); for (const x of [85, 93]) { R(g, x, 84, 3, 36, '#e2bf97'); R(g, x, 84, 1, 36, '#fff0d0'); R(g, x + 2, 84, 1, 36, '#94694c'); }
    R(g, 66, 53, 48, 12, '#2a6850'); R(g, 66, 53, 48, 1, '#4f9c78'); for (let i = 0; i < 4; i++) R(g, 88 - i, 55 + i, i * 2 + 1, 1, '#fffaf0'); R(g, 86, 59, 5, 4, '#fffaf0'); R(g, 88, 60, 1, 3, '#2a6850'); // home sign over the door
    // floor: striped carpet by the door, pale stone in the garden
    for (let y = 136; y < 270; y++) for (let x = 0; x < W; x++) {
      const e = GL + 6 + Math.round(Math.sin(y * 0.05) * 3);
      if (x < e) { P(g, x, y, CARPET[Math.max(0, Math.min(3, Math.floor(1.7 + Math.sin(y * 1.9 + Math.sin(x * 0.07) * 0.7) + (bayer(x, y) - 0.5) * 1.2)))]); continue; }
      const row = Math.floor((y - 136) / 17), u = (x + row * 17) % 34, v = (y - 136) % 17;
      P(g, x, y, u === 0 || v === 0 ? STONE[1] : STONE[Math.max(1, Math.min(4, Math.floor(2.4 + (((row * 7 + Math.floor((x + row * 17) / 34) * 5) % 5) - 2) * 0.2 + 0.5 + (v === 1 || u === 1 ? 0.8 : 0) + (bayer(x, y) - 0.5) * 0.7)))]);
    }
    R(g, GL + 4, 136, 3, 134, '#c9b4a4');
    g.globalAlpha = 0.16; for (let k = 0; k < 9; k++) for (let i = 0; i < 90; i++) R(g, 200 + k * 52 - i * 0.6, 150 + i, 9, 1, '#ffffff'); g.globalAlpha = 1; // light through the roof
  });
  const beds = BEDS.map(([kind, y, h, s, gap], i) => layer((g) => { const r = rng(20 + i); for (let x = GL + 8; x < W + 8; x += gap) tulip(g, Math.round(x + (r() - 0.5) * 3), y + Math.round(r() * 2), Math.round(h * (0.85 + r() * 0.3)), s, kind === 'orange' && r() > 0.8 ? 'yellow' : kind, r); }));
  const edge = layer((g) => { hedge(g, GL + 4, W, 139, 8, 2); });
  const round = (seed, kinds) => figure(96, 62, (g) => { // round planter
    const r = rng(seed); fill(g, [[6, 38], [90, 38], [84, 58], [70, 61], [26, 61], [12, 58]], STONE, (x, y) => 0.85 - (x - 6) * 0.006 - (y - 38) * 0.012); ellipse(g, 48, 38, 42, 7, STONE[4]); ellipse(g, 48, 38, 38, 5, HEDGE[1]);
    for (let j = 0; j < 4; j++) for (let x = 14 + (j % 2) * 3; x < 84; x += 6) { const d = Math.sqrt(Math.max(0, 1 - ((x - 48) / 38) ** 2)); tulip(g, x, Math.round(38 + (j - 1.5) * 2.4 * d), 16 + Math.round(r() * 5), 4, kinds[j % kinds.length], r); }
  });
  const bench = figure(66, 30, (g) => { const o = ['#8a6248', '#ad8160', '#cda27a', '#e2bf97']; for (let i = 0; i < 3; i++) { R(g, 3, 8 + i * 4, 60, 3, o[2]); R(g, 3, 8 + i * 4, 60, 1, o[3]); } for (const x of [8, 54]) { R(g, x, 20, 4, 8, '#5b5e74'); R(g, x, 20, 1, 8, '#858b9c'); } });
  const near = layer((g) => { const r = rng(33); for (const [a, b] of [[-6, 40], [590, 646]]) for (let x = a; x < b; x += 11) tulip(g, x, 274, 26 + r() * 8, 9, ['white', 'orange', 'purple'][Math.floor(r() * 3)], r); });
  return { back, beds, edge, near, planters: [round(3, ['white', 'orange']), round(6, ['purple', 'white'])], bench };
});

/** start: 'door' or 'beds'. */
export const garden = (start) => {
  const x = start === 'door' ? 96 : 330;
  return {
    name: 'สวนทิวลิปในโดม',
    width: W,
    FLOOR: { x: 8, y: 144, w: 624, h: 116 },
    SPAWN: { x, y: 200, dir: 'down', partner: { x: x + 26, y: 200, dir: 'down' } },
    EXIT: { x: 60, y: 72, w: 62, h: 62 },
    COLLIDERS: [{ x: 386, y: 206, w: 88, h: 22 }, { x: 534, y: 226, w: 88, h: 22 }, { x: 214, y: 236, w: 62, h: 8 }],
    PROPS: [
      { baseY: 229, draw(g) { g.fillStyle = PAL.shadow; g.fillRect(392, 226, 80, 5); g.drawImage(A().planters[0], 382, 169); } },
      { baseY: 249, draw(g) { g.fillStyle = PAL.shadow; g.fillRect(540, 246, 80, 5); g.drawImage(A().planters[1], 530, 189); } },
      { baseY: 245, draw(g) { g.fillStyle = PAL.shadow; g.fillRect(216, 243, 60, 3); g.drawImage(A().bench, 212, 216); } },
    ],
    draw(g, t = 0) {
      const a = A(); g.drawImage(a.back, 0, 0);
      g.save(); g.beginPath(); g.rect(GL, 0, W, 270); g.clip(); a.beds.forEach((c, i) => g.drawImage(c, Math.round(Math.sin(t * 0.9 + i * 0.8) * 0.8), 0)); g.restore();
      g.drawImage(a.edge, 0, 0);
    },
    drawForeground(g, t = 0) {
      g.drawImage(A().near, Math.round(Math.sin(t) * 0.7), 0);
      for (let i = 0; i < 4; i++) { // butterflies
        const x = Math.round(240 + i * 96 + Math.sin(t * 0.5 + i * 2) * 34), y = Math.round(88 + Math.sin(t * 1.3 + i) * 14 + i * 9), w = Math.abs(Math.sin(t * 12 + i)) * 2 + 1;
        R(g, x - w, y, w, 2, '#fff2c4'); R(g, x + 1, y, w, 2, '#ffce7a'); R(g, x, y, 1, 3, '#2e2036');
      }
    },
  };
};
