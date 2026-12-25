// Room-size cats, about 22x17 pixels. Letters are body zones that each coat colours in:
// h H head and its stripes, e ear, f muzzle, y eye, n nose, x closed eye, b B back and stripes, k K patch,
// s belly, c chest, d rump, t r T tail, its rings and tip, l front leg, m hind leg, p paw.
import { Pix } from '../memories/birthday/px.js';
import { CATS } from './coats.js';

const TAILS = [
  ['.TT.', '.TT.', '.rr.', '.tt.', '.rr.', '.tt.', '..tt'],
  ['TT..', 'TT..', '.rr.', '.tt.', '.rr.', '.tt.', '..tt'],
];
const TOP = [
  '................e...e.',
  '................ee.ee.',
  '...............hHhHhh.',
  '...............hhHhhh.',
  '...............hhyhfy.',
  '...............hhyffy.',
  '.....bBbbKkBbccchffnn.',
  '....bbBbkKkBbcccffff..',
  '...dbbBbkKkBbccccc....',
  '...dddbbbkbbbcccc.....',
  '...dddsssssssccc......',
  '...ddds.sssssll.......',
];
const LEGS = [
  ['...mm.mm....ll.ll.....', '...mm.mm....ll.ll.....', '...pp.pp....pp.pp.....'],
  ['...mm..mm..ll...ll....', '..mm...mm..ll...ll....', '..pp...pp.pp.....pp...'],
  ['....mmmm.....lll......', '....mmmm.....lll......', '....pp.p.....p.pp.....'],
  ['..mmm..mm...ll.ll.....', '..mm....mm..ll..ll....', '..pp....pp..pp..pp....'],
];
const SIT = [
  '..e......e....',
  '..ee....ee....',
  '..hhHhhHhh....',
  '.hhhHhhHhhh...',
  '.hhyhffhyhh...',
  '.hhyhffhyhh...',
  '.hhffnnffhh...',
  '..hffffffh....',
  '...cccccc.....',
  '..bccccccb....',
  '.bbccccccbb.T.',
  '.bBccccccBb.Tr',
  '.bbcllllcbb.tt',
  '.dbcllllcbdtt.',
  '.ddpp..ppddt..',
];
const LOAF = [
  '......bBbKkBb....',
  '.e..ebbBkKkBbbb..',
  '.eeeebbBkKkBbbdd.',
  'hhHhHhbbbkbbbbddd',
  'hhhhhhcbbbbbbbddd',
  'hyhhyhccssssssddd',
  'hffnfhccsssssrtTT',
  '.ffff.pp.pprttt..',
];
const CURL = LOAF.map((r, i) => (i === 5 ? r.replace(/y/g, 'x') : r));
const STRETCH = [
  '..TT..................',
  '.TT...................',
  '.rr...................',
  '.tt...................',
  '..tt..................',
  '..tddbb...............',
  '..ddddBbb.............',
  '..ddddbBbk....e...e...',
  '..ddddsbbKkb..ee.ee...',
  '..mmd.sssbkKbbhHhHhh..',
  '..mm.mm.ssbbKbhhhhhh..',
  '..mm.mm...ssccxhffxh..',
  '..mm.mm.....cchffnf...',
  '..pp.pp......lllllllpp',
];

const walkRows = (leg, tail) => [...TOP, ...LEGS[leg]].map((r, i) => {
  const t = TAILS[tail][i];
  return t ? [...r].map((ch, x) => (x < 4 && t[x] !== '.' ? t[x] : ch)).join('') : r;
});
const blinkRows = (rows) => {
  const eyeRow = rows.findIndex((r) => r.includes('y'));
  return rows.map((r, i) => r.replace(/y/g, i === eyeRow && rows[i + 1]?.includes('y') ? 'h' : 'x'));
};

const paint = (rows, zones, flip) => {
  const w = Math.max(...rows.map((r) => r.length));
  const p = new Pix(w + 2, rows.length + 2);
  p.map(flip ? rows.map((r) => [...r.padEnd(w, '.')].reverse().join('')) : rows, zones, 1, 1);
  return p.outline().cv;
};

const store = new Map();
/** pose: walk (step 0 stands), sit, loaf, sleep or stretch. Frames are painted once per cat. */
export function catSprite(id, pose, { step = 0, blink = false, flip = false, tail = 0 } = {}) {
  const key = `${id}/${pose}/${step}/${+blink}/${+flip}/${tail}`;
  let img = store.get(key);
  if (!img) {
    const { zones } = CATS.find((c) => c.id === id);
    let rows = pose === 'sit' ? SIT : pose === 'loaf' ? LOAF : pose === 'sleep' ? CURL : pose === 'stretch' ? STRETCH : walkRows(step, tail);
    if (blink) rows = blinkRows(rows);
    img = paint(rows, zones, flip); store.set(key, img);
  }
  return img;
}
