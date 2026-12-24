// Room layout, in internal 480x270 pixels. All positions other modules need are here.
export const VIEW = { w: 480, h: 270 };
export const WALL_BOTTOM = 96; // the wall meets the floor here

// Where a character's FEET may be (x,y passed to drawCharacter is the feet centre).
export const FLOOR = { x: 16, y: 102, w: 448, h: 156 };
export const SPAWN = {
  me:      { x: 210, y: 206, dir: 'down' },
  partner: { x: 240, y: 206, dir: 'down' },
};

// The wall calendar. `hit` is the click area, `stand` is a free floor spot under it.
export const CALENDAR = {
  x: 284, y: 24, w: 28, h: 38,
  hit: { x: 280, y: 18, w: 36, h: 48 },
  stand: { x: 298, y: 108, dir: 'up' },
};
export const DOOR = { x: 136, y: 32, w: 32, h: 64 };

// Footprints that feet cannot enter.
export const COLLIDERS = [
  { id: 'bed',         x: 18,  y: 96,  w: 84, h: 62 },
  { id: 'nightstand',  x: 104, y: 96,  w: 22, h: 14 },
  { id: 'sofa',        x: 178, y: 96,  w: 92, h: 18 },
  { id: 'kitchen',     x: 374, y: 96,  w: 98, h: 14 },
  { id: 'coffeeTable', x: 198, y: 146, w: 52, h: 14 },
  { id: 'diningTable', x: 358, y: 196, w: 92, h: 24 },
  { id: 'plantLeft',   x: 14,  y: 236, w: 22, h: 14 },
];

// Space kept empty for memory objects.
// wall: rectangle on the wall. floor: cx = centre, baseY = where the object touches the
// floor (also its depth-sort key), w/h = room available. top: a table surface.
export const SLOTS = {
  wallMain:    { kind: 'wall',  x: 320, y: 16, w: 48, h: 56 },
  wallBed:     { kind: 'wall',  x: 24,  y: 14, w: 88, h: 30 },
  corner:      { kind: 'floor', cx: 344, baseY: 122, w: 56, h: 100 }, // tall things: tree, cake stand
  frontLeft:   { kind: 'floor', cx: 92,  baseY: 236, w: 88, h: 60 },
  frontCentre: { kind: 'floor', cx: 224, baseY: 246, w: 72, h: 48 },
  frontRight:  { kind: 'floor', cx: 316, baseY: 222, w: 56, h: 60 },
  coffeeTable: { kind: 'top',   cx: 224, baseY: 146, w: 44, h: 40, sortY: 160 },
  diningTable: { kind: 'top',   cx: 404, baseY: 204, w: 40, h: 40, sortY: 220 },
};
