// What time it is and whether it rains. The village follows the clock of the device it is played on.
// Nothing here draws. Weather is made up from the date, so everyone who plays that day gets the same sky.
import { hex } from '../art/draw.js';

// ?now=2026-12-31T23:59:40 starts the clock at another moment, for trying things out.
const wanted = new URLSearchParams(globalThis.location?.search || '').get('now');
const shift = wanted && !Number.isNaN(Date.parse(wanted)) ? Date.parse(wanted) - Date.now() : 0;
export const now = () => new Date(Date.now() + shift);

/** What the clock tower is set to; null follows the real time and the day's own weather. */
export const choice = { hour: null, rain: null };

const KEYS = [ // hour, colour the village is multiplied by
  [0, '#4c5798'], [5, '#4c5798'], [6, '#c08fae'], [7, '#ffe3cc'], [8.5, '#ffffff'], [16, '#ffffff'],
  [17.2, '#ffe0b0'], [18, '#f7b598'], [18.7, '#8d6ca6'], [19.6, '#4c5798'], [24, '#4c5798'],
].map(([h, c]) => [h, hex(c)]);
const ramp = (h, a, b) => Math.max(0, Math.min(1, (h - a) / (b - a)));

const hash = (n) => { let v = Math.imul(n ^ (n >>> 15), 2246822519); v = Math.imul(v ^ (v >>> 13), 3266489917); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
/** Rain, 0 to 1: about one spell of two hours in seven, never on New Year's Eve or New Year's Day. */
function weather(d) {
  if ((d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() === 1)) return 0;
  const slot = (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 12 + (d.getHours() >> 1);
  if (hash(slot) > 0.15) return 0;
  const m = (d.getHours() % 2) * 60 + d.getMinutes() + d.getSeconds() / 60; // comes and goes over ten minutes
  return Math.min(1, m / 10, (120 - m) / 10);
}

/** { hour, tint: [r, g, b], lights 0..1, night 0..1, rain 0..1 } */
export function look() {
  const d = now(), hour = choice.hour ?? d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  const rain = choice.rain ?? weather(d);
  let i = 1; while (KEYS[i][0] < hour) i++;
  const [a, from] = KEYS[i - 1], [b, to] = KEYS[i], k = ramp(hour, a, b);
  const tint = from.map((v, n) => (v + (to[n] - v) * k) * (1 - rain * [0.24, 0.17, 0.1][n]));
  const night = Math.max(1 - ramp(hour, 5.6, 6.8), ramp(hour, 17.9, 19));
  return { hour, tint, night, rain, lights: Math.max(night, rain * 0.45) };
}

/* ---- New Year ---- */
/** Seconds until the next New Year. */
export const untilNewYear = () => { const d = now(); return (new Date(d.getFullYear() + 1, 0, 1) - d) / 1000; };
/** The Buddhist year to celebrate: this one until June, then the one to come. */
export const partyYear = () => { const d = now(); return d.getFullYear() + (d.getMonth() < 6 ? 0 : 1) + 543; };
/** How often fireworks go up over the village by themselves: 0 on ordinary nights. */
export function festive() {
  const d = now(), h = d.getHours();
  if (d.getMonth() === 11 && d.getDate() === 31 && h >= 19) return 0.35;
  return d.getMonth() === 0 && d.getDate() === 1 && (h < 2 || h >= 19) ? (h < 1 ? 1 : 0.35) : 0;
}
export const inFirstWeek = () => { const d = now(); return d.getMonth() === 0 && d.getDate() <= 7; };
const two = (n) => String(n).padStart(2, '0');
/** Splits seconds left into days, hours, minutes and seconds. */
export const split = (s) => { s = Math.max(0, Math.ceil(s)); return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 }; };
export const clockText = () => { const d = now(); return `${two(d.getHours())}:${two(d.getMinutes())}`; };
export const leftText = (s) => { const t = split(s); return t.d ? `${t.d} วัน ${t.h} ชั่วโมง` : t.h ? `${t.h} ชั่วโมง ${t.m} นาที` : `${t.m} นาที ${t.s} วินาที`; };
