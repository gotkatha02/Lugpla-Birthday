// The two people. drawCharacter(ctx, who, dir, frame, x, y, t): x,y is the centre of the feet.
// who 'me' | 'partner', dir 'up' | 'down' | 'left' | 'right'.
// frame 0 stands still (t makes it breathe and blink); 1..4 is the walk cycle.
import { RAMP as R, PAL } from './palette.js';
import { rect, sprite, outline, cached } from './draw.js';

const CW = 32, CH = 42, FX = 16, FY = 39; // sprite canvas and feet position in it

const LOOK = {
  me: {
    colors: { a: R.hairMe[0], b: R.hairMe[1], c: R.hairMe[2], d: R.hairMe[3], q: R.skinMe[1], r: R.skinMe[2], s: R.skinMe[3], t: R.skinMe[4], g: R.wood[2], e: R.ink[0], w: R.steel[5], m: '#9c4a45', p: '#e39a78' },
    skin: R.skinMe, top: [R.blue[0], R.blue[1], R.blue[2], R.blue[3]], leg: [R.wall[0], R.cream[0], R.cream[1], R.cream[2]], shoe: [R.steel[2], R.steel[4], R.steel[5]],
    legLen: 9, shoulder: 14,
  },
  partner: {
    colors: { a: R.hairHer[0], b: R.hairHer[1], c: R.hairHer[2], d: R.hairHer[3], h: R.hairHer[4], q: R.skinHer[1], r: R.skinHer[2], s: R.skinHer[3], t: R.skinHer[4], e: R.ink[0], w: R.steel[5], m: '#c0505a', p: R.rose[4] },
    skin: R.skinHer, top: [R.cream[0], R.cream[1], R.cream[3], R.cream[4]], leg: [R.ink[1], R.ink[2], R.ink[3], '#7d5f74'], shoe: [R.steel[2], R.steel[4], R.steel[5]],
    legLen: 8, shoulder: 12, her: true,
  },
};

// Heads: 18 wide, from the top of the hair down to the neck. Side views face right.
const HEAD = {
  me: {
    down: [
      '......cc...c......',
      '....ccddcccdcc....',
      '...cddccddccddc...',
      '..bcdcccdcccdccb..',
      '..bccbcccbccccbb..',
      '.abcbbccbbccbbcba.',
      '.abbsbbssbbsbbbba.',
      '.abttttttttttttba.',
      '.abtcccttttccctba.',
      '.asgggggttgggggsa.',
      '.ssgtweggggwetgss.',
      '.rsgteegttgeetgsr.',
      '..spgggttttgggps..',
      '..rstttmttmtttsr..',
      '...rstttmmtttsr...',
      '....rsssttsssr....',
      '......qrrrrq......',
    ],
    side: [
      '......ccc..cc.....',
      '....ccdddccddc....',
      '...cddcccddccdcc..',
      '..bcccdcccdccccc..',
      '..bcbccccbccbccb..',
      '.abbbbcbbbcbbbcb..',
      '.abbbbbbbsbbssb...',
      '.abbbbbsstttttt...',
      '.abbbbssttttccc...',
      '.abbsgggggggggg...',
      '..abrsstttgtweg...',
      '..abqrstttgteegt..',
      '...bsrssttggggt...',
      '....rssttttttts...',
      '....qrssttttmm....',
      '.....qrsssssr.....',
      '......qrrrrq......',
    ],
    up: [
      '......cc...c......',
      '....ccddcccdcc....',
      '...cddccddccddc...',
      '..bcdcccdcccdccb..',
      '..bccbccccbcccbb..',
      '.abccbcccbccccbba.',
      '.abcbbccbbccbbcba.',
      '.abbcbbcbbcbbcbba.',
      '.abbbbbbbbbbbbbba.',
      '.sabbcbbbbbcbbbas.',
      '.rabbbbbbbbbbbbar.',
      '..aabbbbbbbbbbaa..',
      '...aabbbbbbbbaa...',
      '....raabbbbaar....',
      '....rsraaaarsr....',
      '.....rrssssrr.....',
      '......qrrrrq......',
    ],
  },
  partner: {
    down: [
      '......cccccc......',
      '....ccddccddcc....',
      '...cddhdcchddcc...',
      '..bcdhdccccdhdcb..',
      '..bcddccbbccddcb..',
      '.abcdccbttbccdcba.',
      '.abccbbttttbbccba.',
      '.abcbttttttttbcba.',
      '.abtthhtttthhttba.',
      '.abttttttttttttba.',
      '.abttwettttwettba.',
      '.abtteetttteettba.',
      '.abtthhtttthhttba.',
      '.abppttmttmttppba.',
      '.abrstttmmtttsrba.',
      '.abbrsssttsssrbba.',
      '.abb..qrrrrq..bba.',
    ],
    side: [
      '.....ccccccc......',
      '...ccdddddcccc....',
      '..cddhhhddcccccc..',
      '.bcdhhddcccccccc..',
      '.bcddccccccccccccb',
      'abcdccccccccccccb.',
      'abccccccccccbbccb.',
      'abccccccccbbttbcb.',
      'abcccccccbttttttb.',
      'abccccccbttttthht.',
      'abccccbrsttttwett.',
      'abccccbqrtttteett.',
      'abccccbrstttthhttt',
      'abccccbsstttpptts.',
      'abcccccbrstttttm..',
      'abccccccbrssssss..',
      'abcccccccqrrrq....',
    ],
    up: [
      '......cccccc......',
      '....ccddccddcc....',
      '...cddddccddddc...',
      '..bcddddccddddcb..',
      '..bcdddccccdddcb..',
      '.abdhhddccddhhdba.',
      '.abdhhhdhhdhhhdba.',
      '.abcddhdhhdhddcba.',
      '.abccddcddcddccba.',
      '.abccccbccccbccba.',
      '.abcbcccccccbccba.',
      '.abcbccbccccbccba.',
      '.abccccbccbcccbba.',
      '.abccbccccbcccbba.',
      '.abccbccccccbccba.',
      '.abccccbccccbccba.',
      '.abcbccbccbcccbba.',
    ],
  },
};

// Legs for each walk frame: [left, right] as {fwd: pixels forward, up: pixels lifted}.
const STEP = [
  [[0, 0], [0, 0]],
  [[1, 0], [-1, 2]],
  [[0, 0], [0, 1]],
  [[-1, 2], [1, 0]],
  [[0, 1], [0, 0]],
];

// Shorts: the lower half of a leg shows the knee, then a white sock.
function bareLeg(g, L, x, top, w, h) {
  rect(g, L.skin[3], x, top + 4, w, 2); rect(g, L.skin[2], x + w - 1, top + 4, 1, 2);
  if (h > 8) { rect(g, R.steel[5], x, top + 6, w, h - 8); rect(g, R.steel[3], x + w - 1, top + 6, 1, h - 8); }
}

function legsFront(g, L, frame, back) {
  const len = L.legLen, top = FY - len - 1, [a, b] = STEP[frame], her = L.her;
  [a, b].forEach(([, up], i) => {
    const x = i ? FX + (her ? 0 : 1) : FX - 5 - (her ? 0 : 1), w = 5, h = len - up;
    rect(g, L.leg[2], x, top, w, h - 1);
    rect(g, L.leg[i ? 1 : 3], i ? x + w - 1 : x, top, 1, h - 1);
    rect(g, L.leg[1], i ? x : x + w - 1, top, 1, h - 1);
    if (up) rect(g, L.leg[1], x, top + h - 3, w, 2);
    // Shoes.
    const y = top + h - 1;
    rect(g, L.shoe[1], x, y - (her ? 0 : 1), w, her ? 2 : 3); rect(g, L.shoe[2], x, y - (her ? 0 : 1), w - 1, 1); rect(g, L.shoe[0], x, y + 1, w, 1);
    if (!back && !her) rect(g, L.shoe[0], x + 2, y - 1, 1, 1);
    if (L.shorts) bareLeg(g, L, x, top, w, h);
  });
  rect(g, L.leg[1], FX - 5, top, 10, 1); rect(g, L.leg[2], FX - 5, top - 1, 10, 1);
}

function legsSide(g, L, frame) {
  const len = L.legLen, top = FY - len - 1, her = L.her;
  const S = [[0, 0, 0, 0], [4, 0, -4, 1], [1, 0, -1, 2], [-4, 1, 4, 0], [-1, 2, 1, 0]][frame];
  // Far leg first, then near leg; feet slide forward and back while the hip stays.
  [[S[2], S[3], 0], [S[0], S[1], 1]].forEach(([fwd, up, near]) => {
    const C = near ? [L.leg[1], L.leg[2], L.leg[3]] : [L.leg[0], L.leg[1], L.leg[1]], w = her ? 6 : 5, h = len - up;
    let fx = 0;
    for (let i = 0; i < h; i++) {
      fx = Math.round((fwd * i) / (len - 1));
      rect(g, C[1], FX - 3 + fx, top + i, w, 1); rect(g, C[0], FX - 3 + fx, top + i, 1, 1); rect(g, C[2], FX - 4 + fx + w, top + i, 1, 1);
      if (L.shorts && i > 3) { rect(g, i < 6 ? L.skin[near ? 3 : 1] : R.steel[near ? 5 : 3], FX - 3 + fx, top + i, w, 1); }
    }
    const y = top + h - 1;
    rect(g, L.shoe[near ? 1 : 0], FX - 3 + fx, y - (her ? 0 : 1), w + 2, her ? 2 : 3); if (near) rect(g, L.shoe[2], FX - 3 + fx, y - (her ? 0 : 1), w, 1);
    rect(g, L.shoe[0], FX - 3 + fx, y + 1, w + 2, 1);
  });
  rect(g, L.leg[2], FX - 4, top - 1, 8, 2);
}

function torso(g, L, dir, frame, y) {
  // y = top of the shoulders. 11 rows tall.
  const her = L.her, jumper = her && !L.polo, T = L.top, S = L.skin, sw = L.shoulder, back = dir === 'up';
  const swing = [0, 2, 0, -2, 0][frame];
  if (dir === 'side') {
    const w = her ? 8 : 9, x = FX - 4;
    const arm = (o, near) => {
      const C = near ? T : [T[0], T[0], T[1], T[2]];
      for (let i = 0; i < 9; i++) {
        const ax = x + 2 + Math.round((o * i) / 5), sleeve = jumper ? i < 7 : i < 4;
        if (sleeve) { rect(g, C[2], ax, y + 1 + i, 4, 1); rect(g, C[near ? 1 : 0], ax, y + 1 + i, 1, 1); if (near) rect(g, C[3], ax + 3, y + 1 + i, 1, 1); }
        else { rect(g, near ? S[3] : S[1], ax, y + 1 + i, 3, 1); if (near) rect(g, S[2], ax, y + 1 + i, 1, 1); }
      }
      if (near) { const i = jumper ? 7 : 4; rect(g, C[jumper ? 1 : 0], x + 2 + Math.round((o * (i - 1)) / 5), y + i, 4, 1); }
    };
    arm(-swing * 1.6, false);
    rect(g, T[2], x, y, w, 11); rect(g, T[1], x, y, 2, 11); rect(g, T[3], x + w - 1, y + 1, 1, 8); rect(g, T[1], x, y + 10, w, 1);
    if (!jumper) rect(g, T[3], x + 5, y, 3, 1);
    // Outline the near arm so it reads against the body.
    const line = T[0];
    for (let i = 1; i < 8; i++) { const ax = x + 2 + Math.round((swing * 1.6 * i) / 5); rect(g, line, ax - 1, y + 1 + i, 1, 1); rect(g, line, ax + 4, y + 1 + i, 1, 1); }
    arm(swing * 1.6, true);
    return;
  }
  const x = FX - sw / 2;
  // Arms.
  for (const s of [0, 1]) {
    const lift = (s ? swing : -swing) > 0 ? 2 : 0, ax = s ? x + sw - 2 : x - 1, len = 10 - lift;
    const sleeve = jumper ? len - 2 : 5;
    rect(g, T[s ? 1 : 2], ax, y + 1, 3, sleeve); rect(g, T[s ? 0 : 3], s ? ax + 2 : ax, y + 2, 1, sleeve - 1); rect(g, T[jumper ? 1 : 0], ax, y + sleeve, 3, 1);
    rect(g, S[3], ax, y + 1 + sleeve, 3, len - sleeve); rect(g, S[2], s ? ax + 2 : ax, y + 1 + sleeve, 1, len - sleeve);
  }
  // Body.
  rect(g, T[2], x + 2, y, sw - 4, 11); rect(g, T[3], x + 2, y + 1, 1, 8); rect(g, T[1], x + sw - 4, y + 1, 2, 10); rect(g, T[1], x + 2, y + 10, sw - 4, 1);
  rect(g, T[0], x + 1, y + 3, 1, 7); rect(g, T[0], x + sw - 2, y + 3, 1, 7);
  if (jumper) {
    if (!back) { rect(g, S[3], FX - 2, y, 4, 1); rect(g, S[2], FX - 1, y + 1, 2, 1); rect(g, T[1], FX - 3, y + 1, 1, 1); rect(g, T[1], FX + 2, y + 1, 1, 1); rect(g, T[1], FX - 2, y + 2, 4, 1); rect(g, R.rose[3], FX - 1, y + 5, 1, 1); rect(g, R.rose[3], FX + 1, y + 5, 1, 1); rect(g, R.rose[3], FX - 1, y + 6, 3, 1); rect(g, R.rose[3], FX, y + 7, 1, 1); }
  } else if (!back) {
    rect(g, T[3], FX - 4, y, 3, 2); rect(g, T[3], FX + 1, y, 3, 2); rect(g, S[2], FX - 1, y, 2, 2); rect(g, T[0], FX - 1, y + 2, 1, 3); rect(g, L.badge || R.gold[2], FX + 2, y + 4, 2, 2);
  } else rect(g, T[3], FX - 4, y, 8, 1);
}

function longHair(g, dir, y, sway) {
  // The partner's hair below the chin.
  const H = R.hairHer;
  if (dir === 'down') {
    for (const s of [0, 1]) for (let i = 0; i < 9; i++) {
      const w = i < 6 ? 3 : 8 - i + 1, x = s ? FX + 8 - w - (i > 5 ? 1 : 0) : FX - 8 + (i > 5 ? 1 : 0);
      rect(g, H[2], x, y + i, Math.max(1, w), 1); rect(g, s ? H[0] : H[3], s ? x + w - 1 : x, y + i, 1, 1); if (i % 3 === 1) rect(g, H[1], x + 1, y + i, 1, 1);
    }
  } else if (dir === 'up') {
    for (let i = 0; i < 9; i++) {
      const hw = i < 5 ? 8 : 8 - (i - 4), x = FX - hw + (i > 3 ? sway : 0);
      rect(g, H[2], x, y + i, hw * 2, 1); rect(g, H[1], x, y + i, 1, 1); rect(g, H[1], x + hw * 2 - 1, y + i, 1, 1);
      for (const k of [3, 7, 12]) if ((i + k) % 4 < 3 && k < hw * 2) rect(g, i > 5 ? H[3] : H[k === 7 ? 1 : 3], x + k, y + i, 1, 1);
    }
  } else {
    for (let i = 0; i < 9; i++) {
      const w = i < 5 ? 7 : 7 - (i - 4), x = FX - 9 - (i > 2 ? sway : 0) + (i > 5 ? 1 : 0);
      rect(g, H[2], x, y + i, w, 1); rect(g, H[0], x, y + i, 1, 1); rect(g, H[3], x + 3, y + i, 1, 1); rect(g, H[1], x + w - 1, y + i, 1, 1);
    }
  }
}

// Worn over the hair; the peak points the way the head does.
function cap(g, view, y) {
  const x = FX - 9, C = ['#211d28', '#302b36', '#454049', '#5c5660'];
  [[6, 7], [4, 11], [3, 13], [2, 14], [2, 14], [2, 14]].forEach(([a, w], i) => { rect(g, C[1], x + a, y + i, w, 1); rect(g, C[2], x + a, y + i, 4, 1); rect(g, C[0], x + a + w - 2, y + i, 2, 1); });
  rect(g, C[3], x + 6, y + 1, 3, 1);
  if (view === 'up') { rect(g, R.hairHer[1], x + 6, y + 4, 6, 2); rect(g, C[0], x + 2, y + 6, 14, 1); }
  else if (view === 'side') { rect(g, C[0], x + 2, y + 6, 12, 1); rect(g, C[2], x + 12, y + 6, 8, 1); rect(g, C[0], x + 13, y + 7, 7, 1); }
  else { rect(g, C[2], x + 3, y + 6, 12, 1); rect(g, C[0], x + 3, y + 7, 12, 1); }
}

function paint(g, cv, who, dir, frame, breath, blink, outfit) {
  const L = { ...LOOK[who], ...outfit }, her = who === 'partner', side = dir === 'left' || dir === 'right', view = side ? 'side' : dir;
  const bob = frame === 1 || frame === 3 ? 1 : 0;
  if (dir === 'left') { g.translate(CW, 0); g.scale(-1, 1); }
  if (side) legsSide(g, L, frame); else legsFront(g, L, frame, dir === 'up');
  const shoulders = FY - L.legLen - 11 + bob, headY = shoulders - 16 + breath;
  torso(g, L, view, frame, shoulders);
  if (her) longHair(g, view, headY + 17, frame === 1 ? 1 : frame === 3 ? (side ? 1 : -1) : 0);
  sprite(g, HEAD[who][view], L.colors, FX - 9, headY);
  if (L.cap) cap(g, view, headY);
  if (!her && dir === 'down') rect(g, R.steel[4], FX - 8, headY + 12, 1, 1); // earring
  if (blink && dir !== 'up') {
    // Cover the eyes with skin and leave one lid line. Columns are head columns.
    const S = L.skin, hx = FX - 9;
    const eyes = side ? [her ? 13 : 12] : [5, 11], w = 2, h = her ? 3 : 2;
    for (const c of eyes) { rect(g, S[4], hx + c, headY + 10, w, h); rect(g, R.ink[1], hx + c, headY + 9 + h, w, 1); }
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  outline(cv, g, R.ink[1]);
}

// Clothes someone can change into. A memory asks for one with its `outfit`.
const OUTFITS = {
  // black football polo with a dark crest
  thai: { top: ['#0e0c16', '#1b1925', '#2b2937', '#454354'], polo: true, badge: '#6d6a7c' },
  // the seaside clothes: white shirt and trousers, yellow top with a black cap
  seaMe: { top: ['#8d8b9e', '#cbd0d6', '#e9ebe8', '#fffaf0'], leg: ['#8d8b9e', '#b9bdc8', '#dfe3e4', '#f7f7f0'], badge: '#cbd0d6' },
  seaHer: { top: ['#a99a63', '#cdbd7e', '#f4ecbd', '#fdf9da'], leg: ['#8d8b9e', '#b9bdc8', '#dfe3e4', '#f7f7f0'], polo: true, badge: '#e6d99e', cap: true },
  // the evening of the mirror photo: charcoal top, open navy shirt
  mirrorHer: { top: ['#1f1e27', '#2c2b35', '#4c4b56', '#62616b'], polo: true, badge: '#dbe0e2' },
  // days at home: black and cream tie-dye, and the red and olive shirts of the tree evening
  tieDye: { top: ['#17151f', '#2b2830', '#4a444a', '#cdb79a'], leg: ['#17151f', '#1f1d28', '#2e2c38', '#3d3a48'], polo: true, badge: '#cdb79a' },
  treeHer: { top: ['#7d2138', '#a82a42', '#d8405a', '#ee6a78'], polo: true, badge: '#d8405a' },
  treeMe: { top: ['#28301c', '#3c4628', '#58643a', '#76824e'], leg: ['#17151f', '#1f1d28', '#2e2c38', '#3d3a48'], polo: true, badge: '#58643a' },
  // tulip garden: pale pink check top with white shorts
  gardenHer: { top: ['#c98f92', '#e3b0ae', '#f8dcd6', '#fffaf4'], leg: ['#9d9cab', '#dadde0', '#eff1ec', '#fffdf6'], polo: true, badge: '#ffffff' },
  // car days: red T-shirt; blue polo with a dark collar and a magenta one
  redMe: { top: ['#4a0f1c', '#741626', '#b02c38', '#d64c48'], badge: '#c5343c' },
  blueMe: { top: ['#141c5c', '#1c2a86', '#2f4cc8', '#22222d'], badge: '#6484ea' },
  pinkHer: { top: ['#5a1244', '#84195c', '#b83080', '#e276ae'], polo: true, badge: '#fff0f4' },
  // the football field: blue and black shirt in the sun, a pale tee at night, grey sweatpants for her
  pitchDay: { top: ['#0c0e26', '#17205c', '#2a3fa8', '#5a78dc'], leg: ['#0e0c16', '#1b1925', '#2b2937', '#454354'], shorts: true, badge: R.red[3] },
  pitchNight: { top: ['#6f675f', '#a39a8c', '#cfc7b6', '#ebe4d3'], leg: ['#0e0c16', '#1b1925', '#2b2937', '#454354'], shorts: true, badge: '#a39a8c' },
  pitchHer: { leg: ['#5b5e6c', '#858b98', '#a9b0b8', '#c9cfd2'] },
};

export function drawCharacter(ctx, who, dir, frame = 0, x = 0, y = 0, t = 0, outfit = null) {
  if (who !== 'me') who = 'partner';
  frame = ((frame | 0) % 5 + 5) % 5;
  x = Math.round(x); y = Math.round(y);
  const off = who === 'me' ? 0 : 1.3, still = frame === 0;
  const breath = still && Math.sin((t + off) * 2.4) > 0.35 ? 1 : 0;
  const blink = (t + off * 1.7) % 3.8 < 0.13;
  // Shadow.
  ctx.fillStyle = PAL.shadow;
  ctx.fillRect(x - 8, y - 2, 16, 4); ctx.fillRect(x - 10, y - 1, 20, 2);
  const key = `chr-${who}-${outfit}-${dir}-${frame}-${breath}-${blink}`;
  ctx.drawImage(cached(key, CW, CH, (g, cv) => paint(g, cv, who, dir, frame, breath, blink, OUTFITS[outfit])), x - FX, y - FY);
}
