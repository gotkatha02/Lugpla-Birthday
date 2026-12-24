// Walking, collisions, path finding and the partner who follows along.
const CELL = 8, BLOCK = 64, SPEED = 78;
const HALF_W = 7, FOOT_H = 5;

export class World {
  constructor(room) {
    this.player = { who: 'partner', x: 0, y: 0, dir: 'down', dist: 0, moving: false };
    this.buddy = { who: 'me', x: 0, y: 0, dir: 'down', dist: 0, moving: false };
    this.enter(room, []);
  }

  /** Moves both characters into a room: the house, or a place that a memory brings along. */
  enter(room, objects) {
    this.room = room; this.cols = Math.ceil((room.width || 480) / CELL); this.rows = Math.ceil((room.height || 270) / CELL);
    this.speed = SPEED * (room.speed || 1);
    this.solids = [...room.COLLIDERS];
    for (const o of objects) {
      if (o.collider) this.solids.push(o.collider);
      else if (o.solid) this.solids.push({ x: o.x, y: o.y + o.h - 10, w: o.w, h: 10 });
    }
    // Large maps hold hundreds of colliders, so look them up by block instead of testing them all.
    this.blocks = new Map();
    for (const c of this.solids) for (let r = Math.floor((c.y - 8) / BLOCK); r <= (c.y + c.h + 8) / BLOCK; r++) for (let q = Math.floor((c.x - 8) / BLOCK); q <= (c.x + c.w + 8) / BLOCK; q++) {
      const k = r * 1000 + q; if (!this.blocks.has(k)) this.blocks.set(k, []); this.blocks.get(k).push(c);
    }
    const { SPAWN } = room, s = this.nearestFree(SPAWN);
    Object.assign(this.player, s, { dir: SPAWN.dir || 'down', moving: false });
    const b = this.nearestFree(SPAWN.partner || { x: s.x - 22, y: s.y });
    Object.assign(this.buddy, b, { dir: SPAWN.partner?.dir || SPAWN.dir || 'down', moving: false });
    this.stop(); this.trail = [{ ...b }, { ...s }];
  }

  free(x, y) {
    const f = this.room.FLOOR;
    if (x - HALF_W < f.x || x + HALF_W > f.x + f.w || y - FOOT_H < f.y || y > f.y + f.h) return false;
    return !this.blocks.get(Math.floor(y / BLOCK) * 1000 + Math.floor(x / BLOCK))?.some((c) => x + HALF_W > c.x && x - HALF_W < c.x + c.w && y > c.y && y - FOOT_H < c.y + c.h);
  }

  cell(i) { return { x: (i % this.cols) * CELL + CELL / 2, y: ((i / this.cols) | 0) * CELL + CELL / 2 }; }

  nearestFree(p) {
    let best = p, bd = Infinity;
    if (this.free(p.x, p.y)) return { x: p.x, y: p.y };
    for (let i = 0; i < this.cols * this.rows; i++) {
      const c = this.cell(i), d = Math.hypot(c.x - p.x, c.y - p.y);
      if (d < bd && this.free(c.x, c.y)) { bd = d; best = c; }
    }
    return { x: best.x, y: best.y };
  }

  clear(a, b) {
    const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2);
    for (let i = 1; i <= n; i++) if (!this.free(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n)) return false;
    return true;
  }

  /** Walks to the reachable spot that scores lowest. */
  walkTo(score, onArrive = null) {
    const p = this.player, prev = new Int32Array(this.cols * this.rows).fill(-2);
    const queue = [];
    // Start from every cell in a straight line of sight, since the player is rarely on the grid.
    const sc = Math.floor(p.x / CELL), sr = Math.floor(p.y / CELL);
    for (let r = sr - 1; r <= sr + 1; r++) for (let c = sc - 1; c <= sc + 1; c++) {
      if (r < 0 || c < 0 || r >= this.rows || c >= this.cols) continue;
      const i = r * this.cols + c, q = this.cell(i);
      if (this.free(q.x, q.y) && this.clear(p, q)) { prev[i] = -1; queue.push(i); }
    }
    let best = -1, bs = score(p.x, p.y);
    for (let k = 0; k < queue.length; k++) {
      const i = queue[k], q = this.cell(i), s = score(q.x, q.y);
      if (s < bs - 0.01) { bs = s; best = i; }
      const c = i % this.cols, r = (i / this.cols) | 0;
      for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const nc = c + dc, nr = r + dr, j = nr * this.cols + nc;
        if (nc < 0 || nr < 0 || nc >= this.cols || nr >= this.rows || prev[j] !== -2) continue;
        const n = this.cell(j);
        if (this.free(n.x, n.y) && this.clear(q, n)) { prev[j] = i; queue.push(j); }
      }
    }
    const cells = [];
    for (let i = best; i >= 0; i = prev[i]) cells.unshift(this.cell(i));
    this.path = [];
    let from = p;
    while (cells.length) {
      let k = cells.length - 1;
      while (k > 0 && !this.clear(from, cells[k])) k--;
      from = cells[k]; this.path.push(from); cells.splice(0, k + 1);
    }
    this.onArrive = onArrive;
    if (!this.path.length) this.arrive();
  }

  arrive() { const f = this.onArrive; this.onArrive = null; f?.(); }
  stop() { this.path = []; this.onArrive = null; }

  /** Distance from a pair of feet to an object; things on the wall count from the floor below them. */
  distance(o, x = this.player.x, y = this.player.y) {
    const top = this.room.FLOOR.y + FOOT_H, bottom = Math.max(o.y + o.h, top);
    const near = o.solid ? Math.max(bottom - 10, top) : bottom;
    const dx = Math.max(o.x - x, 0, x - o.x - o.w), dy = Math.max(near - y, 0, y - bottom);
    return Math.hypot(dx, dy);
  }

  /** The object to inspect from here: closest one, preferring what the player faces. */
  nearest(objects) {
    let best = null, bs = 34;
    for (const o of objects) {
      const d = this.distance(o);
      if (d >= 30) continue;
      const s = d + Math.abs(o.x + o.w / 2 - this.player.x) * 0.15 + (o.yields || 0);
      if (s < bs) { bs = s; best = o; }
    }
    return best;
  }

  face(o) {
    const p = this.player, dx = o.x + o.w / 2 - p.x;
    p.dir = Math.abs(dx) > o.w / 2 + 4 ? (dx < 0 ? 'left' : 'right') : o.y + o.h > p.y + 6 ? 'down' : 'up';
  }

  update(dt, ax, ay) {
    const p = this.player;
    let left = this.speed * dt;
    const before = { x: p.x, y: p.y };
    if (ax || ay) {
      this.stop();
      const m = Math.max(1, Math.hypot(ax, ay));
      const dx = (ax / m) * left, dy = (ay / m) * left;
      if (this.free(p.x + dx, p.y + dy)) { p.x += dx; p.y += dy; }
      else if (dx && this.free(p.x + dx, p.y)) p.x += dx;
      else if (dy && this.free(p.x, p.y + dy)) p.y += dy;
      aim(p, ax, ay);
    } else {
      while (this.path.length && left > 0) {
        const t = this.path[0], d = Math.hypot(t.x - p.x, t.y - p.y);
        if (d > 0.5) aim(p, t.x - p.x, t.y - p.y);
        if (d <= left) { p.x = t.x; p.y = t.y; left -= d; this.path.shift(); if (!this.path.length) this.arrive(); }
        else { p.x += ((t.x - p.x) / d) * left; p.y += ((t.y - p.y) / d) * left; left = 0; }
      }
    }
    const moved = Math.hypot(p.x - before.x, p.y - before.y);
    p.moving = moved > 0.01; p.dist = p.moving ? p.dist + moved : 0;
    const last = this.trail[this.trail.length - 1];
    if (Math.hypot(p.x - last.x, p.y - last.y) > 2) this.trail.push({ x: p.x, y: p.y });
    this.follow(dt);
  }

  // The partner walks the same trail, so they never cut through furniture.
  follow(dt) {
    const b = this.buddy, p = this.player;
    let rest = 0, q = b;
    for (const s of this.trail) { rest += Math.hypot(s.x - q.x, s.y - q.y); q = s; }
    const gap = b.moving ? 24 : 32;
    let left = rest > gap ? Math.min(this.speed * dt * (rest > 60 ? 1.35 : 1), rest - 23) : 0, walked = 0;
    while (left > 0 && this.trail.length) {
      const s = this.trail[0], d = Math.hypot(s.x - b.x, s.y - b.y);
      if (d > 0.5) aim(b, s.x - b.x, s.y - b.y);
      const m = Math.min(d, left);
      if (d <= left) { b.x = s.x; b.y = s.y; if (this.trail.length === 1) { walked += m; break; } this.trail.shift(); }
      else { b.x += ((s.x - b.x) / d) * m; b.y += ((s.y - b.y) / d) * m; }
      left -= m; walked += m;
    }
    b.moving = walked > 0.01; b.dist = b.moving ? b.dist + walked : 0;
    if (!b.moving && !p.moving) aim(b, p.x - b.x, p.y - b.y);
  }

  swap() {
    [this.player, this.buddy] = [this.buddy, this.player];
    this.player.moving = this.buddy.moving = false;
    this.trail = [...this.trail.reverse(), { x: this.player.x, y: this.player.y }];
    this.stop();
  }
}

// Keeps the current facing on near-diagonals so the sprite does not flicker.
function aim(c, dx, dy) {
  const horizontal = c.dir === 'left' || c.dir === 'right';
  const h = Math.abs(dx) * (horizontal ? 1.3 : 1) > Math.abs(dy) * (horizontal ? 1 : 1.3);
  c.dir = h ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
}
/** Walk-cycle frame: 0 standing, 1 to 4 walking. */
export const frameOf = (c) => (c.moving ? 1 + (Math.floor(c.dist / 8) % 4) : 0);
