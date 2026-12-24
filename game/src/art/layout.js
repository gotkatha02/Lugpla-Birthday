// Room layout, in internal 480x270 pixels. All positions other modules need are here.
// house.js re-exports everything in this file.
export const VIEW = { w: 480, h: 270 };
export const WALL_BOTTOM = 96; // the wall meets the floor here

// Where a character's FEET may be (x,y passed to drawCharacter is the feet centre).
export const FLOOR = { x: 16, y: 102, w: 448, h: 156 };
export const SPAWN = { x: 244, y: 192, dir: 'down', partner: { x: 270, y: 192, dir: 'down' } };

// The wall calendar. `hit` is the click area, `stand` is a free floor spot under it.
export const CALENDAR = {
  x: 180, y: 26, w: 28, h: 38,
  hit: { x: 174, y: 18, w: 40, h: 52 },
  stand: { x: 194, y: 108, dir: 'up' },
};
export const DOOR = { x: 136, y: 32, w: 32, h: 64 };

// Footprints that feet cannot enter.
export const COLLIDERS = [
  { id: 'bed',         x: 18,  y: 96,  w: 84, h: 62 },
  { id: 'nightstand',  x: 104, y: 96,  w: 22, h: 14 },
  { id: 'sofa',        x: 214, y: 96,  w: 88, h: 18 },
  { id: 'kitchen',     x: 374, y: 96,  w: 98, h: 14 },
  { id: 'coffeeTable', x: 232, y: 146, w: 52, h: 14 },
  { id: 'diningTable', x: 358, y: 196, w: 92, h: 24 },
  { id: 'plantLeft',   x: 19,  y: 240, w: 22, h: 14 },
  { id: 'plantRight',  x: 441, y: 244, w: 22, h: 14 },
];

// Space kept empty for memory objects.
// wall: rectangle on the wall. floor: cx = centre, baseY = where the object touches the
// floor (also its depth-sort key), w/h = room available. top: a table surface, where
// baseY is the object's bottom edge and sortY its depth-sort key.
export const SLOTS = {
  wallMain:    { kind: 'wall',  x: 306, y: 12, w: 132, h: 44 },
  wallBed:     { kind: 'wall',  x: 14,  y: 12, w: 112, h: 32 },
  ceiling:     { kind: 'wall',  x: 8,   y: 7,  w: 464, h: 14 }, // hanging things, balloons
  corner:      { kind: 'floor', cx: 338, baseY: 122, w: 62, h: 104 }, // tall things: tree
  frontLeft:   { kind: 'floor', cx: 92,  baseY: 236, w: 88, h: 60 },
  frontCentre: { kind: 'floor', cx: 196, baseY: 246, w: 72, h: 48 },
  frontRight:  { kind: 'floor', cx: 316, baseY: 236, w: 56, h: 60 },
  coffeeTable: { kind: 'top',   cx: 258, baseY: 146, w: 46, h: 40, sortY: 161 },
  diningTable: { kind: 'top',   cx: 404, baseY: 206, w: 52, h: 52, sortY: 221 },
  nightstand:  { kind: 'top',   cx: 109, baseY: 92,  w: 8,  h: 12, sortY: 111 },
};
