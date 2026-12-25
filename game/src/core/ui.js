// Everything readable is HTML above the canvas: Thai is illegible at 480x270.
import { sfx, duck } from './audio.js';
export const $ = (id) => document.getElementById(id);

const MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
export function dateParts(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m, d, be: y + 543, month: MONTHS[m - 1], short: `${d} ${SHORT[m - 1]} ${y + 543}` };
}

/* ---- modals ---- */
let open = null, lastFocus = null;
export const modalOpen = () => open !== null;
function show(el) {
  hide(true); lastFocus = document.activeElement; open = el; el.hidden = false; duck(true);
  el.querySelector('[data-close]').focus({ preventScroll: true });
}
export function hide(silent) {
  if (!open) return;
  open.hidden = true; open = null; duck(false);
  if (!silent) sfx('close');
  lastFocus?.focus?.({ preventScroll: true });
}
for (const m of document.querySelectorAll('.modal')) {
  m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) hide(); });
}

/* ---- inspect panel ---- */
let images = [], at = 0;
function photo(i) {
  at = (i + images.length) % images.length;
  const im = images[at];
  $('photo-img').src = im.src; $('photo-img').alt = im.caption || $('panel-title').textContent;
  $('photo-cap').textContent = im.caption || ''; $('count').textContent = `${at + 1} / ${images.length}`;
  if (images.length > 1) new Image().src = images[(at + 1) % images.length].src;
}
const turn = (by) => { if (images.length > 1) { photo(at + by); sfx('blip'); } };
$('prev').onclick = () => turn(-1);
$('next').onclick = () => turn(1);
let sx = null;
$('photo-img').addEventListener('pointerdown', (e) => { sx = e.clientX; });
$('photo-img').addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 35) turn(e.clientX < sx ? 1 : -1); sx = null; });

// A row of buttons where one is chosen: { label, options: [{ name, on(), pick() }] }.
function choiceRow({ label, options }) {
  const row = Object.assign(document.createElement('div'), { className: 'choice' });
  row.setAttribute('role', 'group'); row.setAttribute('aria-label', label);
  const buttons = options.map((o) => Object.assign(document.createElement('button'), { textContent: o.name, onclick() { o.pick(); mark(); sfx('blip'); } }));
  const mark = () => buttons.forEach((b, i) => b.setAttribute('aria-pressed', options[i].on()));
  mark(); row.append(Object.assign(document.createElement('b'), { textContent: label }), ...buttons); return row;
}
export function openPanel(info, onScene) {
  $('panel-title').textContent = info.title || '';
  $('panel-text').replaceChildren(...(info.text ? [].concat(info.text) : []).map((t) => Object.assign(document.createElement('p'), { textContent: t })));
  $('panel-text').append(...(info.choices || []).map(choiceRow));
  images = (info.images || []).map((i) => (typeof i === 'string' ? { src: i } : i));
  $('photo').hidden = !images.length;
  $('photo').querySelector('.nav').hidden = images.length < 2;
  if (images.length) photo(0);
  const b = $('panel-scene');
  b.hidden = !info.scene; b.textContent = info.sceneLabel || 'เปิดดู';
  b.onclick = () => { hide(true); onScene(); };
  show($('panel')); sfx('open');
  $('panel').querySelector('.body').scrollTop = 0;
}

/* ---- calendar ---- */
let memories = [], current = null, onPick, ym = 0;
export function openCalendar(list, now, pick) {
  memories = list; current = now; onPick = pick;
  const { y, m } = dateParts(now.date); ym = y * 12 + m - 1;
  renderCalendar(); show($('calendar')); sfx('open');
}
function choose(m) { hide(true); if (m !== current) onPick(m); else sfx('close'); }
function renderCalendar() {
  const y = Math.floor(ym / 12), m = ym % 12, grid = $('cal-grid');
  $('cal-year').textContent = y + 543; $('cal-month').textContent = MONTHS[m];
  const make = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text });
  const kids = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map((d) => make('span', 'dow', d));
  for (let i = new Date(y, m, 1).getDay(); i > 0; i--) kids.push(make('span', '', ''));
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
    const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const hits = memories.filter((x) => x.date === iso), hit = hits.length;
    const el = make(hit ? 'button' : 'span', hit ? (hits.includes(current) ? 'now' : '') : 'day', d);
    if (hit) { el.onclick = () => (hit > 1 ? openPlaces(hits, current, onPick, `วันที่ ${d} ${MONTHS[m]}`) : choose(hits[0])); el.setAttribute('aria-label', `${d} ${MONTHS[m]} ${hits.map((x) => x.title).join(', ')}`); }
    kids.push(el);
  }
  grid.replaceChildren(...kids);
  // Months that hold something are coloured, so a full year can be scanned at a glance.
  $('cal-months').replaceChildren(...SHORT.map((name, i) => {
    const n = memories.filter((x) => x.date.startsWith(`${y}-${String(i + 1).padStart(2, '0')}`)).length;
    const b = make('button', `${n ? 'has' : ''}${i === m ? ' on' : ''}`, name);
    b.setAttribute('aria-label', `${MONTHS[i]} ${n ? `${n} ความทรงจำ` : ''}`); b.setAttribute('aria-pressed', i === m);
    b.onclick = () => { ym = y * 12 + i; renderCalendar(); sfx('blip'); $('cal-months').children[i].focus({ preventScroll: true }); };
    return b;
  }));
  const here = memories.filter((x) => x.date.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`));
  $('cal-list').replaceChildren(...here.map((x) => {
    const b = make('button', `pbtn${x === current ? ' now' : ''}`, ''), t = make('span', '', x.title);
    t.append(make('small', '', dateParts(x.date).short + (x === current ? ' · อยู่ที่นี่' : '')));
    b.append(t); b.onclick = () => choose(x); return b;
  }));
  if (!here.length) $('cal-list').append(make('p', '', 'เดือนนี้ยังไม่มีความทรงจำ'));
}
const page = (by) => { ym += by; renderCalendar(); sfx('blip'); };
$('cal-prev').onclick = () => page(-12);
$('cal-next').onclick = () => page(12);

/* ---- the front door: every place we have been, or everything on one day ---- */
export function openPlaces(list, now, pick, heading = 'ไปที่ไหนกันดี', first = null) {
  $('places').setAttribute('aria-label', heading); $('places').querySelector('h2').textContent = heading;
  const button = (x) => {
    const b = Object.assign(document.createElement('button'), { className: `pbtn${x === now ? ' now' : ''}` }), t = document.createElement('span');
    t.append(x.place?.name || 'ที่บ้าน', Object.assign(document.createElement('small'), { textContent: `${x.title} · ${dateParts(x.date).short}` }));
    b.append(t); b.onclick = () => { hide(true); if (x !== now) pick(x); else sfx('close'); }; return b;
  };
  // A long list is split by month, with a row of months to jump to.
  const months = [...new Set(list.map((x) => x.date.slice(0, 7)))].sort(), long = list.length > 6;
  const groups = long ? months.map((ym) => {
    const h = Object.assign(document.createElement('h3'), { textContent: `${MONTHS[ym.slice(5) - 1]} ${+ym.slice(0, 4) + 543}` });
    return [h, ...list.filter((x) => x.date.startsWith(ym)).map(button)];
  }) : [list.map(button)];
  const kids = groups.flat();
  // Somewhere without a date, such as the village, goes on top.
  if (first) {
    const b = Object.assign(document.createElement('button'), { className: 'pbtn first' }), t = document.createElement('span');
    t.append(first.name, Object.assign(document.createElement('small'), { textContent: first.note }));
    b.append(t); b.onclick = () => { hide(true); first.go(); }; kids.unshift(b);
  }
  $('places-list').replaceChildren(...kids);
  $('places-months').hidden = !long;
  $('places-months').replaceChildren(...(long ? months.map((ym, i) => {
    const b = Object.assign(document.createElement('button'), { className: 'has', textContent: SHORT[ym.slice(5) - 1] });
    b.onclick = () => { $('places-list').scrollTop = groups[i][0].offsetTop - $('places-list').offsetTop; sfx('blip'); }; return b;
  }) : []));
  show($('places')); sfx('open'); $('places-list').scrollTop = 0;
}

const side = (by) => { if (open === $('panel')) turn(by); else if (open === $('calendar')) page(by); };
/** Keys while a modal is up. */
export function modalKey(e) {
  if (e.key === 'Escape') hide();
  else if (e.key === 'ArrowLeft') side(-1);
  else if (e.key === 'ArrowRight') side(1);
  else if (e.key === 'Tab') {
    const f = [...open.querySelectorAll('button')].filter((b) => b.offsetParent);
    const i = f.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1);
    f[(i + f.length) % f.length].focus();
  } else return;
  e.preventDefault();
}

/* ---- small things ---- */
let toastTimer;
export function toast(text) {
  $('toast').textContent = text; $('toast').hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('toast').hidden = true; }, 2600);
}
export function caption(text) { $('caption').textContent = text || ''; $('caption').hidden = !text; }
export function warpCard(memory) {
  $('warp').hidden = !memory;
  if (!memory) return;
  const d = dateParts(memory.date);
  $('warp-month').textContent = d.month; $('warp-day').textContent = d.d; $('warp-year').textContent = d.be; $('warp-title').textContent = memory.place ? `${memory.title}\n${memory.place.name}` : memory.title;
}
