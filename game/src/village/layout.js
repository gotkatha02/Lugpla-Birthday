// The village map as plain data: where the roads, homes, parks and water are, and where feet may go.
// Nothing here draws. The map is only loosely like the real one, and must never carry real names.
export const W = 1440, H = 1536;

/* ---- roads ---- */
export const LANES = [232, 432, 632, 832, 1032, 1480]; // centre line of each lane that runs left to right
export const LANE_R = 22;   // half a lane, kerb to kerb
export const EDGE = 34;     // from a lane's centre line to the plots beside it
export const MAIN_R = 36;   // half the main road
const BEND = [[-40, 640], [420, 640], [640, 728], [850, 796], [1032, 790], [1180, 770], [1580, 770]];

/** Centre of the winding main road at a given y. */
export function mainX(y) {
  let i = 1;
  while (i < BEND.length - 1 && y > BEND[i][0]) i++;
  const [y0, x0] = BEND[i - 1], [y1, x1] = BEND[i], k = Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
  return x0 + (x1 - x0) * k * k * (3 - 2 * k);
}
export const ROUND = { x: 790, y: 1032, r: 68, island: 24 };
/** How far each lane reaches: [from x, to x]. */
export const LANE_X = [[300, 1416], [24, 1416], [24, 1416], [24, 1416], [24, 1416], [24, 800]];
// Brick footpaths down both sides, and along the canal. They join the lanes into loops.
export const PATHS = [
  { x: 22, y: 410, w: 42, h: 816 },
  { x: 1376, y: 210, w: 42, h: 1016 },
  { x: 22, y: 1198, w: 1396, h: 28 },
  { x: 22, y: 1290, w: 780, h: 24 },
  { x: 22, y: 1300, w: 42, h: 202 },
];

/* ---- water ---- */
export const CANAL = { y: 1226, h: 64 };
export const BRIDGE = { x: mainX(1258) - 44, w: 88 };
export const POND = { x: 16, y: 62, w: 272, h: 336 };  // lotus pond and rice field, seen over a fence
export const POOL = { x: 452, y: 1066, w: 128, h: 132 };

/* ---- plots: homes stand in rows, with their gates on the lane below ---- */
export const PLOT = { w: 104, h: 132, step: 108 };
const row = (y, x, n, extra = {}) => Array.from({ length: n }, (_, i) => ({ x: x + i * PLOT.step, y, ...(extra[i] || {}) }));
const ROWS = [
  row(66, 296, 2), row(66, 700, 3),
  row(266, 296, 2), row(266, 700, 6),
  row(466, 72, 2), row(466, 796, 5, { 0: { home: true } }),
  row(666, 72, 5), row(666, 864, 4),
  row(866, 180, 5), row(866, 880, 1),
  row(1066, 72, 3), row(1066, 880, 4),
  row(1314, 72, 5),
];
export const HOUSES = ROWS.flat().map((p, i) => ({ ...p, w: PLOT.w, h: PLOT.h, seed: i + 1 }));
export const HOME = HOUSES.find((p) => p.home);
export const GATE = { x: HOME.x + 14, y: HOME.y + 100, w: 26, h: 32 }; // our own front gate

export const WORKSHOP = { x: 72, y: 866, w: 104, h: 74 };              // open yard in front of it
export const CAFE = { x: 590, y: 1066, w: 116, h: 84 };                 // terrace in front of it
export const PARK1 = { x: 296, y: 466, w: 340, h: 132 };
export const PARK2 = { x: 996, y: 866, w: 372, h: 132 };
export const WOODS = [{ x: 1030, y: 62, w: 394, h: 136 }, { x: 836, y: 1290, w: 588, h: 222 }];

/* ---- things that stand about; x is the middle and y the foot ---- */
export const TREES = [
  // main road
  [562, 104, 'mango'], [558, 186, 'plumeria'], [566, 300, 'mango'], [552, 376, 'flame'],
  [772, 512, 'plumeria'], [660, 740, 'mango'], [846, 700, 'flame'], [854, 778, 'plumeria'],
  [726, 904, 'flame'], [732, 968, 'plumeria'],
  [868, 1180, 'plumeria'],
  // first park
  [318, 510, 'rain'], [398, 500, 'mango'], [486, 496, 'rain'], [580, 508, 'flame'], [628, 580, 'plumeria'], [312, 588, 'plumeria'],
  // second park
  [1020, 908, 'rain'], [1108, 896, 'mango'], [1206, 900, 'rain'], [1348, 906, 'flame'], [1014, 986, 'plumeria'], [1354, 988, 'plumeria'],
  // canal side
  [410, 1190, 'palm'], [1334, 1130, 'mango'], [1346, 1190, 'palm'], [668, 1360, 'mango'], [690, 1436, 'flame'],
].map(([x, y, kind]) => ({ x, y, kind }));

export const BENCHES = [[360, 560], [536, 556], [1070, 966], [1270, 966]].map(([x, y]) => ({ x, y }));
export const LILY = { x: 414, y: 520, w: 88, h: 46 };        // little pond in the first park
export const SALA = { x: 1132, y: 958, w: 76, h: 60 };       // pavilion; x is the middle, y the foot
export const SWINGS = { x: 1296, y: 936, w: 52, h: 34 };
export const SLIDE = { x: 566, y: 582, w: 46, h: 36 };
// Large round concrete planters by the walls. y is the foot.
export const PLANTERS = [[420, 1010], [446, 1010], [1146, 408], [1172, 408], [212, 610], [1040, 810]].map(([x, y]) => ({ x, y }));
// Parked against the garden walls on the south side of a lane.
export const CARS = [
  { x: 446, y: 262, c: 'steel' }, { x: 1010, y: 262, c: 'red' }, { x: 380, y: 862, c: 'cream' }, { x: 1010, y: 662, c: 'teal' },
  { x: 176, y: 662, c: 'gold' }, { x: 1180, y: 1062, c: 'steel' },
];
export const OUR_CAR = { x: 924, y: 662, c: 'blue' };          // takes us to the other places
export const BIKES = [[690, 1197], [236, 812]].map(([x, y]) => ({ x, y }));
// Poles stand where two plots meet, so they never block a gate.
export const POLES = [[402, 806, 1022, 1200], [90, 402, 806, 1022, 1238], [178, 902, 1118, 1334], [178, 394, 612, 970, 1186], [178, 394, 612, 988, 1366], [178, 394, 612]]
  .flatMap((xs, lane) => xs.map((x) => ({ x, y: LANES[lane] - EDGE + 9, lane })));
export const LAMPS = [[700, 420], [604, 420], [704, 1216], [844, 1216], [704, 1304], [844, 1304], [530, 590], [1240, 990]].map(([x, y]) => ({ x, y }));
export const CART = { x: 700, y: 648 };                        // ice cream cart by the first park
export const BOARDS = [[572, 207], [792, 674], [724, 1104]].map(([x, y]) => ({ x, y })); // village map boards
export const CLOCK = { x: 764, y: 610 };                       // clock tower beside our gate
export const TABLES = [[612, 1190], [648, 1168]].map(([x, y]) => ({ x, y })); // café terrace

/* ---- where feet may go ---- */
export const FLOOR = { x: 16, y: 64, w: 1408, h: 1446 };
const foot = (o, w, h) => ({ x: o.x - w / 2, y: o.y - h, w, h });
// Neighbouring plots become one long block.
const blocks = ROWS.map((r) => ({ x: r[0].x, y: r[0].y, w: (r.length - 1) * PLOT.step + PLOT.w, h: PLOT.h }));
const isle = [[-10, 24], [-20, 20], [-20, 20]];
export const COLLIDERS = [
  ...blocks, POND, { x: 16, y: 398, w: 272, h: 6 }, ...WOODS, POOL, WORKSHOP, CAFE,
  { x: 0, y: 200, w: 292, h: 200 },                                             // the first lane ends at the field
  { x: 0, y: CANAL.y, w: BRIDGE.x + 5, h: CANAL.h }, { x: BRIDGE.x + BRIDGE.w - 5, y: CANAL.y, w: W, h: CANAL.h },
  { x: ROUND.x - 24, y: ROUND.y - 8, w: 48, h: 18 }, { x: ROUND.x - 17, y: ROUND.y - 17, w: 34, h: 36 },
  { x: LILY.x + 8, y: LILY.y, w: LILY.w - 16, h: LILY.h }, { x: LILY.x, y: LILY.y + 10, w: LILY.w, h: LILY.h - 20 },
  ...TREES.map((o) => foot(o, 12, 7)), ...BENCHES.map((o) => foot(o, 34, 7)), ...PLANTERS.map((o) => foot(o, 24, 9)),
  ...[...CARS, OUR_CAR].map((o) => foot(o, 60, 12)), ...BIKES.map((o) => foot(o, 28, 6)), ...POLES.map((o) => foot(o, 6, 5)), ...LAMPS.map((o) => foot(o, 6, 5)),
  ...TABLES.map((o) => foot(o, 32, 8)), foot(SALA, 72, 26), foot(SWINGS, 50, 8), foot(SLIDE, 46, 9), foot(CART, 34, 8), ...BOARDS.map((o) => foot(o, 32, 6)), foot(CLOCK, 26, 9),
];

export const SPAWN = { x: GATE.x + GATE.w / 2 - 8, y: HOME.y + HOME.h + 28, dir: 'down', partner: { x: GATE.x + GATE.w / 2 + 14, y: HOME.y + HOME.h + 28, dir: 'down' } };
export const EXIT = { ...GATE, label: 'เข้าบ้านเรา' };

/** Good spots for cats, with how far each may roam. */
export const CATS = [
  { x: 432, y: 1024, r: 34 },   // by the big planters
  { x: 1396, y: 560, r: 60 },   // brick footpath beside the grass
  { x: 1012, y: 614, r: 44 },   // by the neighbours' gates
  { x: 96, y: 962, r: 30 }, { x: 128, y: 972, r: 30 }, { x: 156, y: 960, r: 30 }, // the workshop yard, three friends
  { x: 236, y: 640, r: 60 },    // on the lane
  { x: 1180, y: 424, r: 60 },   // on the lane, by the planters
  { x: 460, y: 584, r: 40 },    // first park
  { x: 1160, y: 978, r: 50 },   // second park
  { x: 300, y: 1212, r: 60 },   // canal walk
  { x: 684, y: 1172, r: 30 },   // café terrace
  { x: 420, y: 1480, r: 60 },   // across the bridge
];
