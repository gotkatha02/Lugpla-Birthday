// The Dream Gift Factory model, drawn large for the close-up view (480x270).
import {
  C, R, P, box, line, ellipse, poly, glow, bricks, text, art, bigText, bake, rng, gift, GIFTS,
  SCRIPT_DREAM_GIFT,
} from './px.js';
import { drawTurningTree, star } from './tree.js';

export const PARTS = {
  production: { x: 238, y: 48, w: 78, h: 28 },
  tank: { x: 288, y: 80, w: 88, h: 88 },
  tree: { x: 296, y: 169, w: 72, h: 78 },
  tube: { x: 212, y: 84, w: 76, h: 54 },
  door: { x: 146, y: 100, w: 44, h: 38 },
  workline: { x: 128, y: 166, w: 82, h: 62 },
  gifts: { x: 216, y: 176, w: 72, h: 54 },
  bells: { x: 134, y: 52, w: 70, h: 26 },
};

const TUBE = { x0: 216, y0: 108, x1: 292, y1: 146 }; // floor of the slide

function ball(ctx, x, y, r, a, b, c) {
  ellipse(ctx, x, y, r, r, C.ink); ellipse(ctx, x, y, r - 1, r - 1, a);
  ellipse(ctx, x - 1, y - 1, Math.max(0, r - 3), Math.max(0, r - 3), b); P(ctx, x - 1, y - 2, c);
}

function rail(ctx, x, y, w, h) {
  R(ctx, x, y, w, 3, C.ink); R(ctx, x, y, 3, h, C.ink); R(ctx, x + w - 3, y, 3, h, C.ink);
  R(ctx, x + 1, y + 1, w - 2, 1, C.c3); R(ctx, x + 1, y + 1, 1, h - 1, C.c3); R(ctx, x + w - 2, y + 1, 1, h - 1, C.c1);
}

function quoins(ctx, x, y, h, w, side) {
  for (let j = 0, i = 0; j < h; j += 5, i++) {
    const ww = i % 2 ? w : w - 3, xx = side < 0 ? x : x + w - ww;
    const hh = Math.min(5, h - j);
    R(ctx, xx, y + j, ww, hh, C.c2);
    R(ctx, xx, y + j, ww, 1, C.c4);
    R(ctx, xx, y + j + hh - 1, ww, 1, C.c1);
    R(ctx, xx + (i % 2 ? 4 : 6), y + j, 1, hh, C.c1);
  }
}

function drawBase(ctx) {
  // layered plywood foot, wide lobes like the real one
  const plan = (dx, dy, col) => poly(ctx, [
    [98 + dx, 243 + dy], [116, 239 + dy], [374, 239 + dy], [388 - dx, 243 + dy], [391 - dx, 248 + dy],
    [384 - dx, 253 + dy], [296, 254 + dy], [284, 258 + dy], [110, 258 + dy], [97 + dx, 254 + dy], [94 + dx, 248 + dy],
  ], col);
  plan(-1, 4, C.ink); plan(0, 3, C.w1); plan(0, 1, C.w2); plan(1, 0, C.w4);
  line(ctx, 112, 256, 282, 256, C.w5);
  for (let x = 118; x < 280; x += 23) R(ctx, x, 254, 4, 1, C.w3);
}

function drawShed(ctx) {
  // little lean-to on the left, with the ladder
  box(ctx, 106, 182, 24, 50, C.r2, C.r3, C.r0);
  for (let x = 110; x < 128; x += 4) R(ctx, x, 184, 1, 46, C.r1);
  box(ctx, 109, 192, 9, 12, C.y1, C.y2, C.y0); R(ctx, 113, 193, 1, 10, C.w1); R(ctx, 110, 198, 7, 1, C.w1);
  poly(ctx, [[98, 184], [98, 181], [130, 170], [132, 170], [132, 176]], C.ink);
  poly(ctx, [[99, 183], [131, 171], [131, 174], [101, 184]], C.w3);
  line(ctx, 100, 181, 130, 170, C.i3);
}

function drawTower(ctx) {
  // side wall, seen at an angle
  bricks(ctx, 206, 60, 42, 112, C.b2, C.b1, C.b3);
  R(ctx, 206, 60, 5, 112, C.r2); R(ctx, 206, 60, 1, 112, C.r1); R(ctx, 211, 60, 1, 112, C.b0);
  R(ctx, 247, 60, 1, 112, C.ink);
  for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.09; R(ctx, 212 + i * 6, 60, 36 - i * 6, 112, C.b0); }
  ctx.globalAlpha = 1;
  box(ctx, 216, 66, 5, 7, C.m1, C.m3, C.m0);
  // front wall
  R(ctx, 129, 56, 78, 116, C.ink);
  bricks(ctx, 130, 56, 76, 116, C.r3, C.r2, C.r4);
  R(ctx, 145, 56, 46, 112, C.r3);
  R(ctx, 145, 56, 46, 3, C.r1); R(ctx, 145, 59, 1, 100, C.r1);
  quoins(ctx, 133, 60, 108, 13, 1); quoins(ctx, 190, 60, 108, 13, -1);
  R(ctx, 146, 60, 1, 108, C.r1); R(ctx, 189, 60, 1, 108, C.r1);
  // painted lettering
  text(ctx, 'MAGIC TOYS', 149, 60, C.r5);
  art(ctx, SCRIPT_DREAM_GIFT, 147, 68, C.c4);
  R(ctx, 149, 77, 4, 1, C.y1); R(ctx, 183, 77, 4, 1, C.y1);
  text(ctx, 'FACTORY', 155, 76, C.c4);
  // green transom window
  box(ctx, 147, 84, 42, 15, C.s2, C.s3, C.s1);
  R(ctx, 146, 83, 44, 1, C.c3);
  for (let i = 0; i < 3; i++) box(ctx, 149 + i * 13, 86, 12, 11, C.y1, C.y2, C.y0);
  // door
  poly(ctx, [[149, 139], [149, 105], [152, 101], [185, 101], [188, 105], [188, 139]], C.ink);
  poly(ctx, [[150, 139], [150, 105], [153, 102], [184, 102], [187, 105], [187, 139]], C.w1);
  R(ctx, 153, 103, 30, 1, C.w4); R(ctx, 151, 106, 1, 33, C.w3);
  box(ctx, 153, 105, 31, 34, C.r2, C.r4, C.r1);
  box(ctx, 157, 108, 23, 15, C.y1, C.y2, C.y0);
  R(ctx, 168, 109, 1, 13, C.w2); R(ctx, 158, 115, 21, 1, C.w2);
  // arrow
  R(ctx, 166, 125, 5, 5, C.y1); poly(ctx, [[163, 130], [174, 130], [168.5, 136]], C.y1); R(ctx, 166, 125, 5, 1, C.y3);
  P(ctx, 181, 126, C.y2); P(ctx, 181, 127, C.y0);
}

function drawRoof(ctx) {
  // flat roof block behind
  R(ctx, 200, 30, 44, 14, C.ink); R(ctx, 201, 31, 42, 12, C.w1);
  for (let x = 203; x < 242; x += 4) R(ctx, x, 33, 1, 10, C.w0);
  R(ctx, 201, 31, 42, 1, C.w4); R(ctx, 208, 27, 22, 4, C.ink); R(ctx, 209, 28, 20, 2, C.w2);
  // cornice
  R(ctx, 122, 42, 132, 5, C.ink); R(ctx, 123, 43, 130, 3, C.w2); R(ctx, 123, 43, 130, 1, C.w5); R(ctx, 207, 44, 46, 2, C.w1);
  R(ctx, 125, 47, 126, 3, C.ink); R(ctx, 126, 47, 124, 2, C.w3); R(ctx, 207, 47, 43, 2, C.w1);
  R(ctx, 127, 49, 122, 10, C.ink); R(ctx, 128, 49, 120, 9, C.c2); R(ctx, 207, 49, 41, 9, C.c1);
  R(ctx, 128, 49, 79, 1, C.c4); R(ctx, 128, 57, 120, 1, C.c0);
  for (let x = 212; x < 246; x += 9) { R(ctx, x, 50, 4, 7, C.w1); R(ctx, x, 50, 1, 7, C.c3); }
  // medallion
  poly(ctx, [[156, 58], [152, 54], [156, 50], [180, 50], [184, 54], [180, 58]], C.r1);
  poly(ctx, [[157, 57], [154, 54], [157, 51], [179, 51], [182, 54], [179, 57]], C.r3);
  art(ctx, ['#.#.#', '.###.', '#####', '.###.', '#.#.#'], 166, 52, C.y2);
  // knobs
  for (const x of [134, 203]) { R(ctx, x - 3, 34, 7, 8, C.ink); R(ctx, x - 2, 35, 5, 7, C.w2); R(ctx, x - 2, 35, 1, 7, C.w4); ball(ctx, x, 30, 4, C.w2, C.w3, C.w5); }
  // stepped crown
  const crown = [[142, 43], [142, 34], [149, 31], [152, 24], [150, 24], [150, 20], [158, 18], [158, 14], [156, 14], [156, 11], [168, 5], [170, 5],
    [182, 11], [182, 14], [180, 14], [180, 18], [188, 20], [188, 24], [186, 24], [189, 31], [196, 34], [196, 43]];
  const cx = 169;
  const grow = (d) => crown.map(([x, y]) => [x + Math.sign(x - cx) * d, y - (y < 43 ? d : 0)]);
  poly(ctx, grow(1), C.ink); poly(ctx, crown, C.r3);
  line(ctx, 157, 11, 168, 5, C.r5); line(ctx, 169, 5, 181, 11, C.r4);
  R(ctx, 150, 20, 38, 1, C.r5); R(ctx, 150, 23, 38, 1, C.r1); R(ctx, 156, 13, 26, 1, C.r1);
  R(ctx, 143, 35, 52, 1, C.r4); R(ctx, 142, 41, 54, 2, C.r1);
  for (let x = 147; x < 193; x += 6) { R(ctx, x, 36, 2, 5, C.r0); P(ctx, x, 36, C.y1); }
  for (const x of [158, 169, 180]) art(ctx, ['.#.', '###', '#.#'], x - 1, 29, C.y1);
  // ROKR plaque
  ellipse(ctx, 169, 20, 9, 8, C.ink); ellipse(ctx, 169, 20, 8, 7, C.c3);
  box(ctx, 156, 15, 27, 10, C.c4, null, C.c1);
  R(ctx, 157, 16, 25, 1, C.i3);
  text(ctx, 'ROKR', 162, 18, C.m0);
  R(ctx, 166, 26, 7, 1, C.c1);
}

function drawPickSign(ctx) {
  R(ctx, 120, 92, 10, 3, C.ink); R(ctx, 120, 93, 10, 1, C.m3); R(ctx, 120, 122, 10, 3, C.ink); R(ctx, 120, 123, 10, 1, C.m3);
  box(ctx, 107, 78, 15, 38, C.b2, C.b3, C.b0);
  box(ctx, 110, 81, 9, 32, C.s1, null, null, C.m1); R(ctx, 111, 82, 1, 30, C.s2);
  'PICK'.split('').forEach((c, i) => text(ctx, c, 113, 84 + i * 7, C.c4));
  ellipse(ctx, 114, 124, 12, 12, C.ink); ellipse(ctx, 114, 124, 11, 11, C.w3); ellipse(ctx, 114, 124, 9, 9, C.r2);
  ellipse(ctx, 113, 123, 8, 8, C.r3);
  for (let i = 0; i < 12; i++) P(ctx, 114 + Math.round(Math.cos(i * 0.524) * 10), 124 + Math.round(Math.sin(i * 0.524) * 10), C.c4);
  gift(ctx, 110, 122, 9, 8, GIFTS[2][0], C.r3, C.r1);
  poly(ctx, [[112, 136], [118, 136], [118, 149], [112, 149]], C.ink); poly(ctx, [[113, 136], [117, 136], [117, 148], [114, 148]], C.s2);
  box(ctx, 91, 148, 27, 11, C.c3, C.c4, C.c1); text(ctx, 'NO.802', 93, 151, C.r2);
}

function drawInterior(ctx) {
  // two lit rooms behind the columns
  R(ctx, 126, 164, 164, 66, C.ink);
  const room = (x, w) => {
    R(ctx, x, 165, w, 62, C.c2);
    R(ctx, x, 165, w, 14, C.c3); R(ctx, x, 200, w, 27, C.c1);
    for (let i = 0; i < w; i += 7) R(ctx, x + i, 165, 1, 62, C.c1);
    R(ctx, x, 199, w, 1, C.c0);
  };
  room(128, 76); room(214, 75);
  // notice board and shelf
  box(ctx, 143, 176, 32, 24, C.c4, null, C.c1, C.w2);
  for (let i = 0; i < 3; i++) { box(ctx, 146 + i * 9, 179, 8, 7, C.m2, null, null, C.m0); P(ctx, 149 + i * 9, 182, C.c4); P(ctx, 150 + i * 9, 182, C.c4); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) R(ctx, 149 + i * 7, 188 + j * 2, 5 - ((i + j) % 2), 1, C.r3);
  R(ctx, 140, 202, 38, 3, C.ink); R(ctx, 141, 202, 36, 1, C.w4);
  // ladder
  line(ctx, 130, 226, 136, 178, C.w1, 2); line(ctx, 138, 226, 141, 178, C.w1, 2);
  for (let i = 0; i < 7; i++) R(ctx, 132 + i * 0.7, 221 - i * 6, 8 - i * 0.4, 1, C.w4);
  // punch-card machine
  box(ctx, 177, 184, 26, 44, C.m2, C.m3, C.m1);
  R(ctx, 178, 206, 24, 2, C.m0); box(ctx, 179, 187, 22, 14, C.i1, C.i3, C.n4);
  text(ctx, 'GIFTS', 181, 189, C.n2); R(ctx, 181, 196, 6, 3, C.r3); R(ctx, 189, 196, 9, 1, C.n3); R(ctx, 189, 198, 6, 1, C.n3);
  R(ctx, 178, 202, 24, 4, C.w3); for (let i = 0; i < 6; i++) P(ctx, 181 + i * 3, 204, [C.y2, C.r4, C.g4][i % 3]);
  art(ctx, ['#.....#', '#######', '.#...#.', '#.....#'], 186, 210, C.y1);
  ellipse(ctx, 184, 221, 3, 3, C.m0); ellipse(ctx, 196, 221, 3, 3, C.m0);
  // conveyor bed, left room
  box(ctx, 136, 212, 42, 12, C.w3, C.w5, C.w1); R(ctx, 138, 216, 38, 5, C.m0);
  // back shelf right room
  R(ctx, 236, 186, 52, 3, C.ink); R(ctx, 236, 186, 52, 1, C.w4);
  for (let i = 0; i < 6; i++) { box(ctx, 241 + i * 8, 179, 7, 8, [C.y1, C.r4, C.s3][i % 3], C.y3, null, C.w1); }
  // oven-like wrapping machine
  box(ctx, 216, 182, 21, 46, C.w3, C.w5, C.w1); box(ctx, 220, 186, 13, 6, C.y1, C.y2, C.y0);
  poly(ctx, [[219, 216], [219, 205], [223, 200], [230, 200], [234, 205], [234, 216]], C.m0);
  box(ctx, 217, 219, 62, 10, C.w2, C.w4, C.w1); R(ctx, 219, 216, 58, 4, C.m0);
  // bowl with a green pudding
  ellipse(ctx, 281, 204, 5, 4, C.g3); R(ctx, 275, 205, 13, 2, C.c4); R(ctx, 276, 207, 11, 2, C.r3); R(ctx, 273, 209, 16, 2, C.w1);
}

function drawPorch(ctx) {
  // floor boards and stone plinth
  poly(ctx, [[104, 233], [112, 226], [296, 226], [296, 235], [212, 235], [206, 239], [104, 239]], C.ink);
  poly(ctx, [[106, 233], [113, 227], [295, 227], [295, 233], [211, 233], [205, 237], [106, 237]], C.w4);
  for (let i = 0; i < 3; i++) line(ctx, 112 - i * 2, 229 + i * 2, 208 + (i < 2 ? 86 : 0), 229 + i * 2, C.w3);
  R(ctx, 106, 236, 100, 1, C.w2); ellipse(ctx, 160, 232, 7, 1, C.c3);
  R(ctx, 106, 239, 184, 9, C.ink); bricks(ctx, 107, 239, 98, 8, C.c2, C.c1, C.c4); bricks(ctx, 212, 236, 78, 11, C.c2, C.c1, C.c4);
  for (let x = 114; x < 200; x += 21) { R(ctx, x, 238, 4, 6, C.ink); R(ctx, x + 1, 238, 2, 5, C.w4); }
  // steps
  for (let i = 0; i < 3; i++) box(ctx, 196 + i * 3, 236 + i * 4, 18, 6, C.c3, C.c4, C.c1, C.w1);
}

function drawWorkLine(ctx) {
  // balcony slab
  R(ctx, 116, 157, 98, 9, C.ink); R(ctx, 117, 158, 96, 2, C.c4); R(ctx, 117, 160, 96, 2, C.w4); R(ctx, 117, 162, 96, 2, C.w2);
  R(ctx, 120, 156, 90, 2, C.s3); R(ctx, 214, 160, 78, 5, C.ink); R(ctx, 214, 160, 77, 1, C.s3); R(ctx, 214, 161, 77, 2, C.w3);
  rail(ctx, 118, 143, 18, 14); rail(ctx, 194, 145, 17, 12); rail(ctx, 222, 148, 32, 12);
  // awning roll
  R(ctx, 124, 165, 86, 11, C.ink);
  for (let x = 0; x < 84; x++) {
    const s = Math.floor(x / 8) % 3 === 1;
    R(ctx, 125 + x, 166, 1, 9, s ? C.s2 : C.c3); R(ctx, 125 + x, 166, 1, 2, s ? C.s3 : C.c4); R(ctx, 125 + x, 173, 1, 2, s ? C.s1 : C.c1);
  }
  // fluted columns
  for (const x of [122, 203]) {
    R(ctx, x, 174, 12, 55, C.ink); R(ctx, x + 1, 175, 10, 53, C.c3);
    for (let i = 0; i < 3; i++) R(ctx, x + 3 + i * 3, 178, 1, 46, C.c1);
    R(ctx, x + 10, 175, 1, 53, C.c1);
    R(ctx, x - 1, 174, 14, 4, C.ink); R(ctx, x, 175, 12, 2, C.s3); R(ctx, x - 1, 225, 14, 4, C.ink); R(ctx, x, 226, 12, 2, C.c2);
  }
  // striped canopy, right
  poly(ctx, [[219, 165], [290, 165], [294, 179], [213, 179]], C.ink);
  for (let i = 0; i < 9; i++) {
    const a = 219 + i * 7.9, b = 214 + i * 8.8;
    poly(ctx, [[a + 0.5, 166], [a + 8.4, 166], [b + 9.3, 176], [b + 0.5, 176]], i % 2 ? C.c4 : C.r3);
    poly(ctx, [[b + 0.2, 174], [b + 9.2, 174], [b + 9.3, 177], [b + 0.5, 177]], i % 2 ? C.c2 : C.r1);
  }
  // stack of presents on the balcony
  gift(ctx, 255, 147, 11, 12, GIFTS[0][0], C.c4, C.c2); gift(ctx, 267, 150, 10, 9, GIFTS[1][0], C.y2, C.y0);
  gift(ctx, 196, 140, 14, 17, GIFTS[0][0], C.y2, C.y0);
}

function drawWorkSign(ctx) {
  const s = [[134, 158], [134, 151], [137, 148], [147, 147], [153, 141], [169, 138], [185, 141], [191, 147], [201, 148], [204, 151], [204, 158]];
  poly(ctx, s.map(([x, y]) => [x + Math.sign(x - 169), y + (y > 156 ? 1 : -1)]), C.ink);
  poly(ctx, s, C.r3); poly(ctx, s.map(([x, y]) => [x - Math.sign(x - 169) * 2, y + (y > 156 ? -2 : 2)]), C.c4);
  gift(ctx, 165, 143, 8, 5, GIFTS[3][0], C.r3, C.r1);
  text(ctx, 'WORK LINE', 152, 150, C.m0);
  P(ctx, 145, 152, C.r3); P(ctx, 193, 152, C.r3);
}

function drawSlide(ctx) {
  // red wall under the slide, then the slide's deck
  poly(ctx, [[214, 110], [294, 150], [294, 164], [214, 164]], C.ink);
  poly(ctx, [[214, 112], [292, 151], [292, 163], [214, 163]], C.r2);
  for (let y = 118; y < 162; y += 3) { const x1 = Math.min(292, 214 + (y - 112) * 2); R(ctx, 214, y, x1 - 214, 1, C.r1); }
  for (let i = 0; i < 3; i++) { // carved scallops
    const x = 220 + i * 24, y = 117 + i * 12;
    ellipse(ctx, x + 10, y + 5, 10, 4, C.c1); ellipse(ctx, x + 10, y + 4, 9, 3, C.c3); P(ctx, x + 10, y + 5, C.r3);
  }
  poly(ctx, [[212, 106], [296, 148], [296, 154], [212, 112]], C.ink);
  poly(ctx, [[212, 107], [295, 148.5], [295, 151], [212, 109.5]], C.c4);
  poly(ctx, [[212, 109.5], [295, 151], [295, 153], [212, 111.5]], C.c1);
}

function drawPipes(ctx) {
  // bracket
  poly(ctx, [[248, 92], [244, 84], [252, 82], [264, 73], [272, 73], [256, 90]], C.ink); line(ctx, 250, 87, 266, 75, C.m3);
  R(ctx, 246, 60, 8, 8, C.ink); R(ctx, 247, 61, 6, 3, C.m3);
  // name plate on top
  line(ctx, 252, 53, 252, 48, C.ink, 2); R(ctx, 252, 48, 10, 2, C.ink); R(ctx, 290, 48, 10, 2, C.ink); R(ctx, 299, 48, 2, 7, C.ink);
  box(ctx, 261, 44, 30, 9, C.m1, C.y0, C.y0, C.ink); text(ctx, 'MAGIC', 267, 46, C.y1);
  // sign body
  poly(ctx, [[248, 57], [252, 53], [306, 53], [311, 57], [311, 72], [306, 76], [252, 76], [248, 72]], C.ink);
  poly(ctx, [[249, 57], [252, 54], [306, 54], [310, 57], [310, 72], [306, 75], [252, 75], [249, 72]], C.m2);
  R(ctx, 252, 54, 54, 1, C.m4);
  // valve and elbow to the tank
  R(ctx, 311, 61, 6, 7, C.ink); R(ctx, 312, 62, 4, 3, C.m3);
  ball(ctx, 316, 51, 4, C.m2, C.m3, C.m5); R(ctx, 315, 55, 3, 7, C.ink);
  poly(ctx, [[316, 60], [328, 60], [334, 63], [337, 69], [337, 78], [328, 78], [328, 71], [325, 69], [316, 69]], C.ink);
  poly(ctx, [[317, 62], [328, 62], [333, 65], [335, 70], [335, 77], [331, 77], [331, 70], [327, 66], [317, 66]], C.m2);
  line(ctx, 317, 62, 328, 62, C.m4); line(ctx, 329, 63, 332, 67, C.m3);
  R(ctx, 324, 76, 17, 4, C.ink); R(ctx, 325, 77, 15, 1, C.r4); R(ctx, 325, 78, 15, 1, C.r1);
}

function drawTank(ctx) {
  const cx = 332;
  // side gauge
  R(ctx, 368, 106, 14, 3, C.ink); R(ctx, 380, 106, 3, 50, C.ink); R(ctx, 372, 154, 11, 3, C.ink); R(ctx, 368, 107, 13, 1, C.m3); R(ctx, 381, 107, 1, 48, C.m3);
  ellipse(ctx, 382, 112, 6, 6, C.ink); ellipse(ctx, 382, 112, 5, 5, C.y1); ellipse(ctx, 382, 112, 3, 3, C.c4);
  box(ctx, 376, 128, 12, 21, C.y1, C.y3, C.y0); box(ctx, 379, 132, 6, 13, C.c2, null, null, C.w3);
  // lid
  const disc = (y, rx, ry, h, a, b, top) => {
    ellipse(ctx, cx, y + h, rx + 1, ry + 1, C.ink); R(ctx, cx - rx - 1, y, rx * 2 + 3, h, C.ink);
    ellipse(ctx, cx, y + h, rx, ry, b); R(ctx, cx - rx, y, rx * 2 + 1, h, b); R(ctx, cx - rx, y, (rx * 0.9) | 0, h, a);
    ellipse(ctx, cx, y, rx + 0, ry, top);
  };
  // tank body
  R(ctx, 292, 108, 81, 58, C.ink); ellipse(ctx, cx, 164, 40, 6, C.ink);
  const shade = [C.c2, C.c3, C.c4, C.i3, C.i3, C.c4, C.c4, C.c3, C.c2, C.c1];
  for (let x = -39; x <= 39; x++) {
    const k = (Math.asin(x / 39.5) / Math.PI + 0.5) * 10, y = Math.round(Math.sqrt(1 - (x / 40) ** 2) * 5);
    R(ctx, cx + x, 108, 1, 52 + y, shade[Math.min(9, k | 0)]);
    R(ctx, cx + x, 107 + y, 1, 4, x > 22 ? C.s1 : C.s2); R(ctx, cx + x, 155 + y, 1, 4, x > 22 ? C.s1 : C.s2);
    if ((x + 39) % 6 === 2) { P(ctx, cx + x, 109 + y, C.c4); P(ctx, cx + x, 157 + y, C.c4); }
  }
  disc(103, 43, 6, 3, C.w3, C.w1, C.w2); ellipse(ctx, cx, 102, 40, 5, C.w3); disc(98, 33, 5, 3, C.w3, C.w1, C.w4);
  disc(95, 25, 4, 2, C.r3, C.r1, C.w4); ellipse(ctx, cx, 95, 20, 3, C.y1); ellipse(ctx, cx, 95, 17, 2, C.w3);
  R(ctx, 307, 88, 2, 8, C.w4); R(ctx, 356, 88, 2, 8, C.w2); R(ctx, 304, 88, 16, 2, C.w5); R(ctx, 344, 88, 16, 2, C.w4);
  // label
  for (let i = -5; i <= 5; i++) {
    const a = (i / 5) * 1.05, x = cx + Math.round(Math.sin(a) * 30);
    P(ctx, x, 137 - Math.round(Math.cos(a) * 17), C.g2); P(ctx, x + 1, 137 - Math.round(Math.cos(a) * 17), C.g2);
    if (Math.abs(i) < 5) { P(ctx, x, 136 + Math.round(Math.cos(a) * 18), C.g2); P(ctx, x + 1, 136 + Math.round(Math.cos(a) * 18), C.g2); }
  }
  gift(ctx, 328, 123, 9, 7, GIFTS[1][0], C.c4, C.c2);
  bigText(ctx, 'RAW STOCK', 300, 134, C.r2, 1);
  art(ctx, ['.#.', '###', '.#.'], 294, 137, C.r3); art(ctx, ['.#.', '###', '.#.'], 368, 137, C.r3);
  text(ctx, 'SINCE 1897', 313, 146, C.w2);
  // lower rim
  ellipse(ctx, cx, 167, 43, 6, C.ink); R(ctx, 289, 163, 87, 4, C.ink);
  for (let x = -42; x <= 42; x++) { const y = Math.round(Math.sqrt(1 - (x / 43) ** 2) * 5); R(ctx, cx + x, 162 + y, 1, 2, C.w4); R(ctx, cx + x, 164 + y, 1, 3, x > 20 ? C.w1 : C.w2); }
}

function drawDrum(ctx) {
  const cx = 332;
  ellipse(ctx, cx, 243, 42, 8, C.ink); R(ctx, 290, 226, 85, 17, C.ink);
  ellipse(ctx, cx, 226, 42, 8, C.ink);
  ellipse(ctx, cx, 226, 41, 7, C.c2); ellipse(ctx, cx, 226, 37, 6, C.w3); ellipse(ctx, cx, 226, 34, 5, C.c3); ellipse(ctx, cx, 226, 22, 3, C.w2); ellipse(ctx, cx, 226, 19, 2, C.c2);
}

// the triangle band on the drum, moving with the turntable
function drawDrumBand(ctx, rot) {
  const cx = 332, n = 26;
  for (let x = -41; x <= 41; x++) {
    const y = Math.round(Math.sqrt(1 - (x / 42) ** 2) * 7), a = Math.asin(x / 41.5);
    const dark = x > 24;
    R(ctx, cx + x, 226 + y, 1, 2, dark ? C.s1 : C.s2); R(ctx, cx + x, 228 + y, 1, 10, dark ? C.c2 : C.c3);
    const f = ((((a + rot) * n) / (Math.PI * 2)) % 1 + 1) % 1;
    const h = Math.round((1 - Math.abs(f - 0.5) * 2) * 9);
    R(ctx, cx + x, 228 + y, 1, h, dark ? C.r1 : C.r3);
    if (h > 7) P(ctx, cx + x, 230 + y, C.c4);
    R(ctx, cx + x, 238 + y, 1, 3, (((a * 30) / (Math.PI * 2)) % 1 + 1) % 1 < 0.5 ? C.w1 : C.w3);
    R(ctx, cx + x, 241 + y, 1, 1, C.w1);
  }
}

function drawSanta(ctx, x, y) {
  art(ctx, [
    '......ooo.....', '....oorrRo....', '...orrrrRRo...', '..orrrrRRoWo..', '..oWWWWWWooo..', '..offeffeo....', '..offpffWo....', '..oWWWWWWo....',
    '.orWWWWWRro...', '.orrWWWrRRo...', 'orrrrWrrRRRo..', 'ogrrryrrRRgo..', '.oobbyybboo...', '.orrrorrRo....', '.obbbobbbo....', '.oooooooo.....',
  ], x, y, { o: C.ink, r: C.r3, R: C.r1, W: C.i3, f: C.c2, e: C.m0, p: C.r5, y: C.y1, b: C.m1, g: C.g2 });
}

let layers;
export function factoryLayers() {
  if (layers) return layers;
  const back = bake(480, 270, (ctx) => {
    drawBase(ctx); drawShed(ctx); drawTower(ctx); drawRoof(ctx); drawSlide(ctx); drawInterior(ctx); drawPorch(ctx); drawPickSign(ctx);
    drawDrum(ctx);
    // glass back wall and the frame posts seen through it
    R(ctx, 299, 168, 67, 56, C.n1);
    ctx.globalAlpha = 0.5; R(ctx, 303, 168, 59, 56, C.n2); ctx.globalAlpha = 1;
    ellipse(ctx, 332, 225, 33, 5, C.c3); ellipse(ctx, 332, 225, 22, 3, C.w2); ellipse(ctx, 332, 224, 19, 3, C.c2);
  });
  const front = bake(480, 270, (ctx) => { drawWorkLine(ctx); drawWorkSign(ctx); drawPipes(ctx); drawTank(ctx); });
  // same shapes with the lamps out: a cool multiply over the lit picture
  const dim = (src) => bake(480, 270, (ctx) => {
    ctx.drawImage(src, 0, 0);
    ctx.globalCompositeOperation = 'multiply'; R(ctx, 0, 0, 480, 270, '#7d80b4');
    ctx.globalCompositeOperation = 'destination-in'; ctx.drawImage(src, 0, 0);
  });
  layers = { back, front, backDim: dim(back), frontDim: dim(front) };
  return layers;
}

function drawToy(ctx, x, y, k) {
  // y is the bottom of the toy
  if (k % 4 === 0) gift(ctx, x - 5, y - 9, 10, 9, GIFTS[0][0], C.y2, C.y0);
  else if (k % 4 === 1) { // teddy
    art(ctx, ['.o...o.', 'owooowo', '.owwwo.', '.ocwco.', 'owwwwwo', 'owcccwo', 'owcccwo', '.owwwo.', '.oo.oo.'], x - 3, y - 9, { o: C.w1, w: C.w4, c: C.c4 });
  } else if (k % 4 === 2) gift(ctx, x - 4, y - 8, 9, 8, GIFTS[1][0], C.r4, C.r2);
  else { // rocking horse
    art(ctx, ['.....rr..', '....rrrr.', '#..rrr...', '.rrrrr...', '.ryyrr...', '.r...r...', 'b.r.r..b.', '.bbbbbb..'], x - 4, y - 8, { r: C.r3, y: C.y2, b: C.w2, '#': C.y1 });
  }
}

function bell(ctx, x, y, swing) {
  R(ctx, x - 1, y, 3, 3, C.ink);
  const s = Math.round(swing);
  art(ctx, ['....o....', '...oyo...', '..oYyyo..', '..oYyyo..', '..oYyyo..', '.oYyyydo.', '.oYyyydo.', 'oYyyyyddo', 'ooooooooo'], x - 4 + s, y + 2, { o: C.ink, Y: C.y3, y: C.y1, d: C.y0 });
  R(ctx, x - 1 + s * 2, y + 11, 3, 2, C.w2);
}

// s: { t, lamp 0..1, rot, belt, slide:[{p,k}], bells, door 0..1, pack, starT }
export function drawFactory(ctx, s) {
  const L = factoryLayers(), t = s.t, on = s.lamp;
  ctx.drawImage(L.backDim, 0, 0);
  ctx.globalAlpha = on; ctx.drawImage(L.back, 0, 0); ctx.globalAlpha = 1;

  // someone busy behind the window
  if (on > 0.5) {
    const px = 149 + ((t * 5) % 60);
    if (px < 184) { ctx.save(); ctx.beginPath(); for (let i = 0; i < 3; i++) ctx.rect(150 + i * 13, 87, 10, 9); ctx.clip();
      const by = 90 + (Math.sin(t * 8) > 0 ? 0 : 1);
      ellipse(ctx, px, by + 3, 3, 3, C.y0); poly(ctx, [[px - 3, by + 1], [px + 1, by - 5], [px + 4, by + 1]], C.w3); R(ctx, px - 4, by + 6, 9, 4, C.w3); ctx.restore(); }
  }
  // door leaf swinging open, with a helper waving
  if (s.door > 0) {
    const w = Math.round(29 * (1 - s.door));
    R(ctx, 154, 106, 29, 32, C.y1); R(ctx, 154, 106, 29, 6, C.y2); R(ctx, 154, 132, 29, 6, C.w3);
    if (s.door > 0.5) {
      const wave = Math.sin(t * 9) > 0 ? 1 : 0;
      art(ctx, ['.....ogo..', '....ogGo..', '...oggGo..', '..ogggGGo.', '..orrrrro.', '..offeffeo', '.oofffpffo', '..offffffo', '..oogrgoo.', '.fgggrgGGf', '..ogyygGo.', '..ogggGGo.', '..owwowwo.', '..ooooooo.'],
        163, 124 - Math.round(s.door * 8) + 8, { o: C.ink, g: C.g3, G: C.g2, r: C.r3, f: C.c2, e: C.m0, p: C.r5, y: C.y1, w: C.w2 });
      R(ctx, 162, 130 - wave * 3, 2, 4, C.c2);
    }
    if (w > 1) { R(ctx, 154, 106, w, 32, C.r2); R(ctx, 154 + w - 1, 106, 1, 32, C.r1); if (w > 8) { R(ctx, 157, 109, w - 6, 13, C.y1); } }
  }
  bell(ctx, 139, 58, Math.sin(t * 11) * s.bells * 2.4); bell(ctx, 198, 58, Math.sin(t * 11 + 1) * s.bells * 2.4);

  // left belt and card reader
  const beltOff = Math.floor(s.belt * 10) % 6;
  for (let x = 0; x < 38; x++) if ((x + 600 - beltOff) % 6 < 2) R(ctx, 138 + x, 217, 1, 3, C.m3);
  for (let i = 0; i < 2; i++) { const x = 140 + ((s.belt * 10 + i * 19) % 38); if (x < 172) drawToy(ctx, Math.round(x) + 3, 216, i + 2); }
  if (on > 0.5) for (let i = 0; i < 6; i++) if (Math.floor(t * 4 + i * 1.7) % 3 === 0) P(ctx, 181 + i * 3, 204, C.y3);
  // right belt: wrapped presents leave the machine
  for (let x = 0; x < 58; x++) if ((x + 600 - beltOff) % 6 < 2) R(ctx, 219 + x, 217, 1, 2, C.m3);
  ctx.save(); ctx.beginPath(); ctx.rect(222, 190, 57, 30); ctx.clip();
  for (let i = 0; i < 3; i++) {
    const x = 214 + ((s.belt * 10 + i * 24) % 72), hop = s.pack > 0 ? Math.abs(Math.sin(t * 10 + i)) * 5 * s.pack : 0;
    const g = GIFTS[(i + Math.floor((s.belt * 10 + i * 24) / 72)) % 4];
    gift(ctx, Math.round(x), Math.round(205 - hop), 13, 11, g[0], g[1], g[2]);
  }
  ctx.restore();
  poly(ctx, [[216, 183], [236, 183], [236, 199], [230, 199], [223, 199], [219, 204], [219, 217], [216, 217]], C.w3);
  box(ctx, 220, 186, 13, 6, C.y1, C.y2, C.y0); R(ctx, 222, 188, Math.floor(t * 5) % 9 + 1, 2, C.r3);
  // stamping arm
  const arm = Math.round(Math.max(0, Math.sin(t * 3)) * 6);
  R(ctx, 254, 188, 4, 6 + arm, C.ink); R(ctx, 255, 188, 2, 6 + arm, C.y1); ellipse(ctx, 256, 195 + arm, 4, 2, C.ink); ellipse(ctx, 256, 195 + arm, 3, 1, C.c3);

  // toys inside the slide, then its glass
  const sl = (p) => [TUBE.x0 + (TUBE.x1 - TUBE.x0) * p, TUBE.y0 + (TUBE.y1 - TUBE.y0) * p];
  ctx.save(); ctx.beginPath(); ctx.rect(212, 70, 79, 90); ctx.clip();
  for (const g of s.slide) { const [x, y] = sl(g.p); drawToy(ctx, Math.round(x), Math.round(y), g.k); }
  for (let i = 0; i < 4; i++) {
    const [x, y] = sl(0.08 + i * 0.29);
    const hoop = (q) => [x + 8 - Math.cos(q) * 8, y - 1 - Math.sin(q) * 21 + (1 - Math.cos(q)) * 2];
    for (let a = 0; a < 16; a++) {
      const [ax, ay] = hoop((a / 16) * Math.PI), [bx, by] = hoop(((a + 1) / 16) * Math.PI);
      line(ctx, ax + 1, ay, bx + 1, by, C.r1); line(ctx, ax, ay, bx, by, a < 9 ? C.w5 : C.r3);
    }
  }
  ctx.globalAlpha = 0.16; poly(ctx, [[214, 90], [222, 86], [300, 125], [300, 146], [214, 106]], C.i2);
  ctx.globalAlpha = 0.6; line(ctx, 224, 90, 290, 123, C.i3); ctx.globalAlpha = 0.35; line(ctx, 226, 94, 256, 109, C.i3); ctx.globalAlpha = 1;
  ctx.restore();

  // turning tree under glass
  if (on > 0.3) glow(ctx, 332, 205, 34, C.y0, 0.07 * on, 4);
  drawTurningTree(ctx, 332, 171, 48, 27, s.rot, { t, lit: on > 0.4 });
  const r = rng(5);
  for (let i = 0; i < 16; i++) { // snow in the jar
    const x = 302 + r() * 60, y = 170 + ((r() * 54 + t * (4 + r() * 5)) % 53);
    P(ctx, x + Math.sin(t + i) * 2, y, i % 3 ? C.i2 : C.i3);
  }
  drawDrumBand(ctx, s.rot);
  ctx.globalAlpha = 0.14; R(ctx, 299, 168, 67, 60, C.i2); ctx.globalAlpha = 0.55; R(ctx, 302, 172, 2, 50, C.i3); R(ctx, 306, 174, 1, 30, C.i3);
  ctx.globalAlpha = 0.3; R(ctx, 361, 172, 1, 50, C.i3); ctx.globalAlpha = 1;
  R(ctx, 298, 168, 1, 58, C.i1); R(ctx, 366, 168, 1, 58, C.i1);

  ctx.drawImage(L.frontDim, 0, 0);
  ctx.globalAlpha = on; ctx.drawImage(L.front, 0, 0); ctx.globalAlpha = 1;

  // PRODUCTION sign: lamps chase round the letters
  R(ctx, 253, 57, 54, 15, C.ink); R(ctx, 254, 58, 52, 13, on > 0.5 ? C.r2 : C.r0);
  if (on > 0.5) { R(ctx, 254, 58, 52, 3, C.y0); R(ctx, 254, 61, 52, 2, C.r4); }
  text(ctx, 'PRODUCTION', 261, 63, on > 0.5 ? C.y3 : C.r2);
  for (let i = 0; i < 10; i++) P(ctx, 257 + i * 5, 59, on > 0.5 && (i + Math.floor(t * 5)) % 3 ? C.y3 : C.y0);
  star(ctx, 332, 86, true, on);

  // garland under the canopy
  for (let i = 0; i < 13; i++) {
    const x = 218 + i * 6, y = 180 + (i % 4 === 0 ? 0 : i % 4 === 2 ? 3 : 2);
    if (i < 12) line(ctx, x, y, x + 6, 180 + ((i + 1) % 4 === 0 ? 0 : (i + 1) % 4 === 2 ? 3 : 2), C.g1);
    const lit = on > 0.5 && (i + Math.floor(t * 2)) % 2; const col = [C.y1, C.r4, C.g4, C.i1][i % 4];
    R(ctx, x, y + 1, 2, 2, col); if (lit) glow(ctx, x, y + 2, 5, col, 0.13, 2);
  }
  // gauge needle
  const na = -2.4 + Math.sin(t * 1.3) * 0.7 + (s.rush || 0) * 2;
  line(ctx, 382, 112, 382 + Math.cos(na) * 3, 112 + Math.sin(na) * 3, C.r3);
  for (let i = 0; i < 3; i++) R(ctx, 381, 133 + ((i * 4 + Math.floor(t * 4)) % 11), 2, 2, C.r3);
  drawSanta(ctx, 108, 218);

  if (on > 0.02) {
    const a = on * (0.92 + 0.08 * Math.sin(t * 7));
    glow(ctx, 168, 200, 44, C.y0, 0.05 * a, 4); glow(ctx, 252, 202, 42, C.y0, 0.05 * a, 4);
    glow(ctx, 168, 114, 26, C.y0, 0.05 * a, 3); glow(ctx, 168, 91, 26, C.y0, 0.04 * a, 3);
    glow(ctx, 280, 64, 30, C.r4, 0.05 * a, 2); glow(ctx, 113, 198, 9, C.y0, 0.07 * a, 2);
  }
}
