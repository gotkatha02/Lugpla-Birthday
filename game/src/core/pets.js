// The cats: which ones have moved in with us, and how they wander about.
const KEY = 'lugpla-cats', SPEED = 26;
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
const save = (ids) => { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* private mode: kept until the page closes */ } };
const rand = (a, b) => a + Math.random() * (b - a);

export class Pets {
  constructor(cats) { this.cats = cats; this.home = new Set(load().filter((id) => cats.some((c) => c.id === id))); this.actors = []; }

  has(id) { return this.home.has(id); }
  adopt(id) { this.home.add(id); save([...this.home]); }

  /** Puts cats in a room: strays on their spots in the village, ours anywhere on the floor at home. */
  enter(world, spots) {
    this.world = world; this.stray = !!spots;
    const f = world.room.FLOOR, list = this.cats.filter((c) => this.has(c.id) !== this.stray);
    this.actors = list.map((cat) => {
      const s = spots ? spots[this.cats.indexOf(cat) % spots.length] : { x: rand(f.x + 20, f.x + f.w - 20), y: rand(f.y + 10, f.y + f.h - 10) };
      const p = world.nearestFree(s);
      return { cat, ...p, spot: { ...p, r: s.r ?? 40 }, pose: 'sit', dir: Math.random() < 0.5 ? 'left' : 'right', wait: rand(0.5, 5), dist: 0, to: null };
    });
  }
  leave() { this.actors = []; }
  remove(actor) { this.actors = this.actors.filter((a) => a !== actor); }

  /** Keeps a cat where it is for a moment, for example while the player walks up to it. */
  hold(a, seconds, pose = 'sit') { a.to = null; a.pose = pose; a.wait = seconds; }

  update(dt, player) {
    for (const a of this.actors) {
      if (a.to) {
        const dx = a.to.x - a.x, dy = a.to.y - a.y, d = Math.hypot(dx, dy), m = SPEED * dt;
        if (d <= m) { a.x = a.to.x; a.y = a.to.y; this.hold(a, rand(2, 7), Math.random() < (this.stray ? 0.15 : 0.35) ? 'sleep' : 'sit'); if (a.pose === 'sleep') a.wait += 8; continue; }
        a.x += (dx / d) * m; a.y += (dy / d) * m; a.dist += m;
        if (Math.abs(dx) > 2) a.dir = dx < 0 ? 'left' : 'right';
        continue;
      }
      a.wait -= dt;
      // An awake cat watches whoever comes close.
      if (a.pose === 'sit' && Math.hypot(player.x - a.x, player.y - a.y) < 60 && Math.abs(player.x - a.x) > 6) a.dir = player.x < a.x ? 'left' : 'right';
      // Now and then a cat stretches before it gets up.
      if (a.wait <= 0 && a.pose !== 'stretch' && Math.random() < 0.25) this.hold(a, 1.6, 'stretch');
      else if (a.wait <= 0) this.stroll(a);
    }
  }
  stroll(a) {
    const f = this.world.room.FLOOR;
    for (let i = 0; i < 8; i++) {
      const o = this.stray ? { x: a.spot.x + rand(-1, 1) * a.spot.r, y: a.spot.y + rand(-1, 1) * a.spot.r } : { x: rand(f.x + 10, f.x + f.w - 10), y: rand(f.y + 8, f.y + f.h - 6) };
      if (Math.hypot(o.x - a.x, o.y - a.y) > 14 && this.world.clear(a, o)) { a.to = o; a.pose = 'walk'; return; }
    }
    this.hold(a, 2);
  }
}
export const stepOf = (a) => Math.floor(a.dist / 5) % 4;
