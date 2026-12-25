import { loadMemories, prepare } from '../memories/index.js';
import { World, frameOf } from './world.js';
import { Pets, stepOf } from './pets.js';
import { icon } from './icons.js';
import * as audio from './audio.js';
import * as ui from './ui.js';
import * as house from '../art/house.js';
import * as characters from '../art/characters.js';

const W = 480, H = 270, { $ } = ui, { sfx } = audio;
const memories = await loadMemories();
if (!memories.length) { $('start').textContent = 'โหลดไม่สำเร็จ ลองรีเฟรชหน้าอีกครั้ง'; throw new Error('no memories loaded'); }

// The village and its cats are extras: if either is broken the house still opens.
const extra = (load) => load().catch((e) => { console.error('extra failed to load', e); return null; });
const [villagePart, cats] = await Promise.all([extra(() => import('../village/index.js')), extra(() => import('../cats/index.js'))]);
const village = villagePart && { objects: [], ...villagePart.default, id: 'village', title: villagePart.default.place.name };
if (village) village.preload = async () => { await villagePart.default.preload?.(); await cats?.preload?.(); };

/* ---- state ---- */
const world = new World(house);
const places = memories.filter((m) => m.place);
const calendarSpot = { id: 'calendar', label: 'ปฏิทิน', ...house.CALENDAR, open: openCalendar };
const doorSpot = { id: 'door', label: 'ออกไปข้างนอก', ...house.DOOR, open: openDoor };
const particles = [], pets = new Pets(cats?.CATS || []);
// room is where we are: the house module, or the place object of a memory (same shape).
let memory, room = house, roomW = W, roomH = H, homeMemory, objects, focus = null, scene = null, warp = null, started = false, time = 0, stepDist = 0;
const theme = () => memory.theme || 'home';

function setMemory(m) {
  room.leave?.();
  memory = m; room = m.place || house; roomW = room.width || W; roomH = room.height || H;
  // The way home leads to the same day's room when there is one, otherwise to the last room visited.
  if (m !== village) homeMemory = m.place ? memories.find((x) => !x.place && x.date === m.date) || homeMemory : m;
  const spots = m.place ? [{ id: 'exit', label: 'กลับบ้าน', ...room.EXIT, open: goHome }] : [calendarSpot, ...(places.length ? [doorSpot] : [])];
  objects = [...m.objects, ...spots];
  world.enter(room, m.objects);
  if (m === village) pets.enter(world, room.CATS); else if (!m.place) pets.enter(world); else pets.leave();
  placeCats();
  Object.assign(cam, camTarget());
  $('btn-home').hidden = !m.place;
  document.body.dataset.theme = theme();
  $('date-label').textContent = m.date ? ui.dateParts(m.date).short : 'หมู่บ้าน';
  audio.setMusic(m.music || theme());
}
const camTarget = () => ({ x: Math.max(0, Math.min(roomW - viewW, world.player.x - viewW / 2)), y: Math.max(0, Math.min(roomH - H, world.player.y - 16 - H / 2)) });
// Each cat is something to walk up to, like any other object, only it moves.
function placeCats() {
  objects = objects.filter((o) => !o.cat);
  for (const a of pets.actors) objects.push({
    id: `cat-${a.cat.id}`, cat: a, label: a.cat.name, verb: pets.stray ? 'จับ' : 'ลูบ', yields: pets.stray ? 0 : 10, w: 24, h: 20, solid: false,
    get x() { return a.x - 12; }, get y() { return a.y - 19; },
    open: () => (pets.stray ? enterScene(cats.catchScene(a.cat), a) : pet(a)),
  });
  $('btn-cats').hidden = memory !== village || !pets.cats.length; $('cat-count').textContent = `${pets.home.size}/${pets.cats.length}`;
}
function pet(a) { pets.hold(a, 2.5, 'happy'); hearts({ x: a.x, y: a.y + 16 }); sfx('meow'); }
function listCats() {
  ui.openPanel({ title: `แมวที่มาอยู่บ้านเรา ${pets.home.size}/${pets.cats.length}`, text: pets.cats.map((c) => (pets.has(c.id) ? `${c.name} · ${c.text}` : '??? · ยังเดินเล่นอยู่ในหมู่บ้าน')) });
}

/* ---- screen: draw at 480x270, then scale up without smoothing ---- */
const buf = Object.assign(document.createElement('canvas'), { width: W, height: H });
const g = buf.getContext('2d'); g.imageSmoothingEnabled = false;
const tiny = document.createElement('canvas'), tg = tiny.getContext('2d');
const screen = $('screen'), sg = screen.getContext('2d');
const touch = matchMedia('(pointer: coarse)');
const cam = { x: 0, y: 0 };
let viewW = W, css = 1;

function layout() {
  const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1, wide = w >= h;
  document.body.classList.toggle('wide', wide);
  $('pad').hidden = !(touch.matches && started && !scene);
  // Portrait phones: the room fills the height it can get and the camera pans sideways.
  let s = wide || scene ? Math.min(w / W, h / H) : Math.min(w / 240, (h * 0.62) / H);
  const whole = Math.floor(s * dpr) / dpr;
  const crisp = whole / s > 0.9;
  if (crisp) s = whole;
  css = s; viewW = Math.min(W, Math.ceil(w / s));
  // At in-between sizes draw one step larger and let the browser shrink it, so pixels stay even.
  const k = Math.max(1, crisp ? Math.round(s * dpr) : Math.ceil(s * dpr));
  screen.width = viewW * k; screen.height = H * k; screen.classList.toggle('crisp', crisp);
  $('view').style.width = `${viewW * s}px`; $('view').style.height = `${H * s}px`;
  sg.imageSmoothingEnabled = false;
}
addEventListener('resize', layout); touch.addEventListener('change', layout);

// ?d=<id> opens a given memory, otherwise the newest one at home.
homeMemory = memories.findLast((m) => !m.place) || memories.at(-1);
const wanted = new URLSearchParams(location.search).get('d'), first = [...memories, ...(village ? [village] : [])].find((m) => m.id === wanted) || homeMemory;
if (pets.home.size) await extra(async () => cats.preload?.());
await prepare(first).catch((e) => console.error('memory failed to prepare', e));
setMemory(first);

/* ---- drawing ---- */
const failed = new Set();
function safely(key, fn) {
  g.save();
  try { fn(); } catch (e) { if (!failed.has(key)) { failed.add(key); console.error('draw failed:', key, e); } }
  g.restore();
}
function person(c) { characters.drawCharacter(g, c.who, c.dir, frameOf(c), Math.round(c.x), Math.round(c.y), time, memory.outfit?.[c.who]); room.drawOver?.(g, c); }

function drawWorld() {
  const th = theme(), view = { x: Math.round(cam.x), y: Math.round(cam.y), w: W, h: H };
  const seen = (p) => p.w === undefined || (p.x < view.x + W && p.x + p.w > view.x && p.y < view.y + H && p.y + p.h > view.y);
  g.translate(-view.x, -view.y);
  safely('room', () => (memory.place ? room.draw(g, time, view) : house.drawHouse(g, time, th)));
  safely('back', () => memory.drawBack?.(g, time));
  const items = [
    ...(room.PROPS || []).filter(seen).map((p, i) => ({ y: p.baseY, key: `prop${p.baseY},${i}`, draw: () => p.draw(g, time, th) })),
    ...memory.objects.map((o) => ({ y: o.sortY ?? o.y + o.h, key: o.id, draw: () => o.draw(g, time) })),
    ...pets.actors.map((a) => ({ y: a.y, key: `cat-${a.cat.id}`, draw: () => cats.drawCat(g, a.cat.id, Math.round(a.x), Math.round(a.y), { pose: a.pose, dir: a.dir, frame: stepOf(a), t: time }) })),
    { y: world.buddy.y, key: 'buddy', draw: () => person(world.buddy) },
    { y: world.player.y + 0.1, key: 'player', draw: () => person(world.player) },
  ].sort((a, b) => a.y - b.y);
  for (const i of items) safely(i.key, i.draw);
  safely('front', () => memory.drawFront?.(g, time));
  safely('foreground', () => room.drawForeground?.(g, time, memory.place ? view : th));
  if (started && !warp) {
    for (const o of objects) if (o !== focus && !o.cat) twinkle(o);
    if (focus) arrow(focus);
  }
  for (const p of particles) heart(Math.round(p.x), Math.round(p.y), p.life < 0.3 ? '#ffc2cc' : '#ff6f88');
}
// A small glint now and then marks what can be opened.
function twinkle(o) {
  const ph = (time + o.x * 0.37 + o.y * 0.11) % 3.2;
  if (ph > 0.6) return;
  const x = Math.round(o.x + o.w * 0.75), y = Math.round(o.y + o.h * 0.2), r = ph < 0.2 || ph > 0.4 ? 1 : 3;
  g.fillStyle = '#fffbe0'; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1);
}
function arrow(o) {
  const x = Math.round(o.x + o.w / 2), y = Math.max(Math.round(cam.y) + 8, Math.round(o.y - 9 + Math.sin(time * 6) * 1.5));
  g.fillStyle = '#43293a'; g.fillRect(x - 5, y - 1, 11, 4); g.fillRect(x - 3, y + 3, 7, 2); g.fillRect(x - 1, y + 5, 3, 2);
  g.fillStyle = '#ffce7a'; g.fillRect(x - 4, y, 9, 2); g.fillRect(x - 2, y + 2, 5, 2); g.fillRect(x, y + 4, 1, 2);
}
function heart(x, y, color) {
  g.fillStyle = color;
  g.fillRect(x - 3, y - 2, 3, 3); g.fillRect(x + 1, y - 2, 3, 3); g.fillRect(x - 2, y, 5, 2); g.fillRect(x - 1, y + 2, 3, 1); g.fillRect(x, y + 3, 1, 1);
}
function hearts(c, n = 5) { for (let i = 0; i < n; i++) particles.push({ x: c.x + (Math.random() - 0.5) * 18, y: c.y - 34 - Math.random() * 6, vx: (Math.random() - 0.5) * 14, life: 0.7 + Math.random() * 0.6 }); }

function present() {
  let src = buf;
  if (warp) {
    // Mosaic: shrink the picture, then blow it back up in chunky blocks.
    const n = 1 + Math.round(warp.amount * 20);
    if (n > 1) {
      tiny.width = Math.ceil(W / n); tiny.height = Math.ceil(H / n);
      tg.imageSmoothingEnabled = true; tg.drawImage(buf, 0, 0, tiny.width, tiny.height); src = tiny;
    }
  }
  const r = src.width / W;
  sg.drawImage(src, 0, 0, viewW * r, src.height, 0, 0, screen.width, screen.height);
  if (warp) { sg.fillStyle = theme() === 'christmas' ? '#10231f' : '#1d1430'; sg.globalAlpha = Math.min(1, warp.amount * 1.1); sg.fillRect(0, 0, screen.width, screen.height); sg.globalAlpha = 1; }
}
function placePrompt() {
  const el = $('prompt'), on = focus && started && !scene && !warp && !ui.modalOpen();
  el.hidden = !on; $('act').classList.toggle('on', !!on); $('act').textContent = on && focus.verb || 'ดู';
  if (!on) return;
  if (el.textContent !== focus.label) el.textContent = focus.label;
  const half = el.offsetWidth / 2, x = (focus.x + focus.w / 2 - cam.x) * css, top = focus.y - cam.y;
  const above = top * css - 12 * css - el.offsetHeight;
  const y = above > 2 ? above : (top + focus.h) * css + 6;
  el.style.transform = `translate(${Math.round(Math.max(4, Math.min(viewW * css - half * 2 - 4, x - half)))}px,${Math.round(y)}px)`;
}

/* ---- actions ---- */
function inspect(o) {
  world.stop(); world.face(o);
  if (o.open) return o.open();
  if (o.places) return openDoor();
  if (o.goto) return warpTo(memories.find((m) => m.id === o.goto) || homeMemory);
  const i = o.inspect;
  if (i.scene && !i.text && !i.images?.length) enterScene(i.scene);
  else ui.openPanel(i, () => enterScene(i.scene));
}
// One date can hold several memories, such as gifts at home and a dinner out.
const sameDay = (m) => m.date === memory.date;
function openCalendar() { ui.openCalendar(memories, memory.date ? memory : { date: homeMemory.date }, warpTo); }
function openDoor() { ui.openPlaces([...places.filter(sameDay), ...places.filter((m) => !sameDay(m))], memory, warpTo, undefined, village && memory !== village ? { name: village.title, note: pets.cats.length ? `เดินเล่นและตามหาแมว · มาอยู่บ้านเราแล้ว ${pets.home.size}/${pets.cats.length} ตัว` : 'ออกไปเดินเล่นหน้าบ้าน', go: () => warpTo(village) } : null); }
function goHome() { warpTo(homeMemory); }
function enterScene(s, cat = null) {
  scene = s; keys.clear(); audio.duck(true); $('scene-close').hidden = false; $('hud').hidden = true; layout();
  const api = { close: () => { if (scene === s) leaveScene(); }, caption: ui.caption, sfx, toast: ui.toast };
  if (cat) api.caught = () => { pets.adopt(cat.cat.id); pets.remove(cat); placeCats(); ui.toast(`${cat.cat.name} มาอยู่บ้านเราแล้ว`); };
  try { s.enter?.(api); } catch (e) { console.error('scene failed', e); leaveScene(); }
}
function leaveScene() {
  const s = scene; scene = null;
  try { s.exit?.(); } catch (e) { console.error(e); }
  ui.caption(''); $('scene-close').hidden = true; $('hud').hidden = false; audio.duck(false); sfx('close'); layout();
}
function warpTo(m) {
  world.stop(); focus = null; // Stepping out of the front door is a short walk, not a jump through time.
  warp = { to: m, near: m === village || memory === village && m === homeMemory, t: 0, amount: 0, swapped: false, ready: false }; sfx('warp');
  const w = warp;
  // Start painting once the screen has begun to dissolve, and stay put if it goes wrong.
  setTimeout(() => prepare(m).then(() => { w.ready = true; }, (e) => {
    console.error('memory failed to prepare', e); warp = null; ui.toast('เปิดวันนี้ไม่ได้ ลองอีกครั้งนะ');
  }), 450);
}
function updateWarp(dt) {
  const w = warp; w.t += dt;
  if (!w.ready) w.t = Math.min(w.t, 0.69);
  if (w.near && w.swapped && w.t < 2.1) w.t = 2.1;
  w.amount = w.t < 0.7 ? w.t / 0.7 : w.t < 2.1 ? 1 : Math.max(0, 1 - (w.t - 2.1) / 0.7);
  if (w.t >= 0.7 && !w.swapped) { w.swapped = true; setMemory(w.to); if (!w.near) ui.warpCard(w.to); }
  if (w.t >= 2.1) ui.warpCard(null);
  if (w.t >= 2.8) { warp = null; hearts(world.player, 4); sfx('sparkle'); }
}
function act() { if (focus) inspect(focus); }
function swap() { world.swap(); hearts(world.player, 3); sfx('pop'); }
const busy = () => !started || warp || ui.modalOpen();

/* ---- input ---- */
const keys = new Set(), stick = { x: 0, y: 0, id: null };
const DIRS = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] };
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (!started) return;
  if (ui.modalOpen()) return ui.modalKey(e);
  if (warp) return;
  if (e.code === 'KeyM' && !e.repeat) return mute();
  if (scene) {
    if (e.key === 'Escape') return leaveScene();
    // A focused HTML button keeps its own Enter and Space.
    if (!(e.target instanceof HTMLButtonElement)) scene.key?.(e);
    return;
  }
  if (DIRS[e.code]) { keys.add(e.code); e.preventDefault(); return; }
  if (e.repeat || e.target instanceof HTMLButtonElement && e.key !== 'Tab') { if (e.code !== 'KeyE') return; }
  if (['Enter', 'Space', 'KeyE'].includes(e.code)) { e.preventDefault(); act(); }
  else if (e.code === 'KeyC') openCalendar();
  else if (e.code === 'KeyH' && memory.place) goHome();
  else if (e.code === 'KeyQ') swap();
});
addEventListener('keyup', (e) => { keys.delete(e.code); if (scene) scene.keyUp?.(e); });
addEventListener('blur', () => keys.clear());

const toWorld = (e) => {
  const r = screen.getBoundingClientRect();
  return { x: ((e.clientX - r.left) / r.width) * viewW + (scene ? 0 : Math.round(cam.x)), y: ((e.clientY - r.top) / r.height) * H + (scene ? 0 : Math.round(cam.y)) };
};
const inside = (p, o, pad) => p.x >= o.x - pad && p.x <= o.x + o.w + pad && p.y >= o.y - pad && p.y <= o.y + o.h + pad;
// Scenes may take every event in pointer(x, y, type), or split them into pointerMove and pointerUp.
function scenePointer(e, type) {
  const { x, y } = toWorld(e), split = scene.pointerMove || scene.pointerUp;
  if (type === 'down' || !split) scene.pointer?.(x, y, type);
  else if (type === 'move') scene.pointerMove?.(x, y);
  else scene.pointerUp?.(x, y);
}
let sceneFinger = null;
screen.addEventListener('pointerdown', (e) => {
  if (busy()) return;
  document.activeElement?.blur?.();
  if (scene) { if (sceneFinger !== null) return; sceneFinger = e.pointerId; screen.setPointerCapture(e.pointerId); return scenePointer(e, 'down'); }
  const p = toWorld(e), c = world.buddy;
  const body = (o) => ({ x: o.x - 11, y: o.y - 36, w: 22, h: 38 });
  // Smallest match wins, so a little thing in front of a big one can still be picked.
  const hit = objects.filter((o) => inside(p, o.hit || o, o.hit ? 0 : 5)).sort((a, b) => a.w * a.h - b.w * b.h)[0];
  if (!hit && inside(p, body(c), 2)) { hearts(c); sfx('pop'); return; }
  if (hit?.cat) pets.hold(hit.cat, 12);
  if (hit) world.walkTo((x, y) => { const d = world.distance(hit, x, y), behind = hit.y + hit.h > room.FLOOR.y && y < hit.y + hit.h ? 24 : 0; return Math.max(d, 10) + behind + Math.abs(hit.x + hit.w / 2 - x) * 0.1; }, () => {
    if (world.distance(hit) < 40) inspect(hit);
  });
  else world.walkTo((x, y) => Math.hypot(x - p.x, y - p.y));
});
screen.addEventListener('pointermove', (e) => { if (scene && (sceneFinger === null || sceneFinger === e.pointerId)) scenePointer(e, 'move'); });
for (const type of ['pointerup', 'pointercancel']) screen.addEventListener(type, (e) => {
  if (sceneFinger !== e.pointerId) return;
  sceneFinger = null; if (scene) scenePointer(e, 'up');
});
screen.addEventListener('contextmenu', (e) => e.preventDefault());

const stickEl = $('stick');
function moveStick(e) {
  const r = stickEl.getBoundingClientRect(), m = r.width / 2;
  let x = (e.clientX - r.left - m) / m, y = (e.clientY - r.top - m) / m;
  const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; }
  stick.x = d < 0.2 ? 0 : x; stick.y = d < 0.2 ? 0 : y;
  $('knob').style.transform = `translate(${x * m * 0.55}px,${y * m * 0.55}px)`;
}
stickEl.addEventListener('pointerdown', (e) => { stick.id = e.pointerId; stickEl.setPointerCapture(e.pointerId); moveStick(e); });
stickEl.addEventListener('pointermove', (e) => { if (e.pointerId === stick.id) moveStick(e); });
for (const type of ['pointerup', 'pointercancel']) stickEl.addEventListener(type, () => { stick.id = null; stick.x = stick.y = 0; $('knob').style.transform = ''; });

const mute = () => { document.querySelector('#btn-snd .ic').style.backgroundImage = icon(audio.toggleMute() ? 'mute' : 'sound'); };
$('act').onclick = () => { if (!busy()) act(); };
$('btn-cal').onclick = () => { if (!busy()) openCalendar(); };
$('btn-home').onclick = () => { if (!busy()) goHome(); };
$('btn-cats').onclick = () => { if (!busy()) listCats(); };
$('btn-swap').onclick = () => { if (!busy()) swap(); };
$('btn-snd').onclick = mute;
$('scene-close').onclick = () => { if (scene) leaveScene(); };

/* ---- New Year's Eve: a word five minutes before, and nobody in the village misses midnight ---- */
let told = false, called = false;
function newYear() {
  const ny = village?.newYear, left = ny && started && !scene && !warp ? ny.left() : Infinity;
  if (left > 300) return;
  if (!told) { told = true; ui.toast(memory === village ? 'อีกไม่ถึง 5 นาทีจะปีใหม่แล้ว' : 'ใกล้ปีใหม่แล้ว ออกไปดูพลุที่หมู่บ้านกัน'); }
  if (left < 30 && !called && memory === village && !ui.modalOpen()) { called = true; world.stop(); enterScene(ny.scene()); }
}

/* ---- loop ---- */
function update(dt) {
  if (scene) {
    try { scene.update?.(dt); } catch (e) { console.error('scene failed', e); leaveScene(); return; }
    if (scene?.done) leaveScene();
    return;
  }
  if (warp) updateWarp(dt);
  newYear();
  let ax = 0, ay = 0;
  if (!busy()) {
    for (const k of keys) { ax += DIRS[k][0]; ay += DIRS[k][1]; }
    ax += stick.x; ay += stick.y;
  } else keys.clear();
  world.update(dt, ax, ay); pets.update(dt, world.player);
  if (world.player.moving) { stepDist += dt; if (stepDist > 0.26) { stepDist = 0; sfx('step'); } }
  focus = warp ? null : world.nearest(objects);
  for (let i = particles.length; i--;) { const p = particles[i]; p.life -= dt; p.y -= 18 * dt; p.x += p.vx * dt; if (p.life <= 0) particles.splice(i, 1); }
  const to = camTarget(), k = Math.min(1, dt * 7); cam.x += (to.x - cam.x) * k; cam.y += (to.y - cam.y) * k;
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
  update(dt);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  if (scene) safely(`scene ${memory.id}`, () => scene.draw(g, time)); else drawWorld();
  present(); placePrompt();
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => { audio.setPaused(document.hidden); last = performance.now(); });

/* ---- start ---- */
document.documentElement.style.setProperty('--x-icon', icon('x'));
for (const el of document.querySelectorAll('[data-icon]')) el.style.backgroundImage = icon(el.dataset.icon === 'sound' && audio.muted ? 'mute' : el.dataset.icon);
$('how').textContent = touch.matches ? 'แตะพื้นเพื่อเดิน แตะของที่มีประกายเพื่อเปิดดู' : 'เดินด้วยลูกศรหรือคลิกพื้น กด E หรือคลิกที่ของเพื่อเปิดดู กด C เพื่อเปิดปฏิทิน';
const start = $('start'); start.disabled = false; start.textContent = 'เข้าบ้าน'; start.focus({ preventScroll: true });
start.onclick = () => {
  audio.unlockAudio(); started = true; $('title').classList.add('out'); setTimeout(() => { $('title').hidden = true; }, 500);
  $('hud').hidden = false; start.blur(); layout(); hearts(world.player); setTimeout(() => sfx('sparkle'), 150);
};
layout(); Object.assign(cam, camTarget());
requestAnimationFrame(frame);
