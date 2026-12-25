// The clock tower: real time on its face, the countdown under it, and a panel to change the sky or watch fireworks.
import * as L from './layout.js';
import * as Sky from './sky.js';
import { newYearScene } from './newyear.js';

const FONT = {
  0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['###', '..#', '###', '#..', '###'], 3: ['###', '..#', '###', '..#', '###'], 4: ['#.#', '#.#', '###', '..#', '..#'],
  5: ['###', '#..', '###', '..#', '###'], 6: ['###', '#..', '###', '#.#', '###'], 7: ['###', '..#', '..#', '..#', '..#'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '###'],
  ':': ['.', '#', '.', '#', '.'], ' ': ['..', '..', '..', '..', '..'], D: ['##.', '#.#', '#.#', '#.#', '##.'], '♥': ['##.##', '#####', '#####', '.###.', '..#..'],
};
const two = (n) => String(n).padStart(2, '0');
function counter() {
  if (Sky.inFirstWeek()) return `♥ ${Sky.partyYear()} ♥`;
  const s = Sky.split(Sky.untilNewYear());
  return s.d ? `${s.d}D ${two(s.h)}:${two(s.m)}` : `${two(s.h)}:${two(s.m)}:${two(s.s)}`;
}
/** x is the middle of the tower, y the top of its picture. */
export function drawFace(g, x, y, t) {
  const d = Sky.now(), cx = x, cy = y + 26;
  const hand = (turn, len, c) => { g.fillStyle = c; for (let i = 0; i <= len; i++) g.fillRect(Math.round(cx + Math.sin(turn * 6.283) * i), Math.round(cy - Math.cos(turn * 6.283) * i), 1, 1); };
  hand((d.getHours() % 12 + d.getMinutes() / 60) / 12, 4, '#43293a'); hand(d.getMinutes() / 60, 7, '#43293a'); hand(d.getSeconds() / 60, 7, '#d64c48');
  const text = counter(), w = [...text].reduce((n, ch) => n + FONT[ch][0].length + 1, -1); let at = Math.round(x - w / 2);
  for (const ch of text) { g.fillStyle = ch === '♥' ? (t % 1 < 0.5 ? '#ff6f88' : '#ffb3bd') : '#ffce7a'; FONT[ch].forEach((row, j) => [...row].forEach((dot, i) => { if (dot === '#') g.fillRect(at + i, y + 43 + j, 1, 1); })); at += FONT[ch][0].length + 1; }
}

const picks = (label, key, list) => ({ label, options: list.map(([name, value]) => ({ name, on: () => Sky.choice[key] === value, pick: () => { Sky.choice[key] = value; } })) });
export const clockTower = {
  id: 'clock', label: 'หอนาฬิกา', x: L.CLOCK.x - 22, y: L.CLOCK.y - 82, w: 44, h: 82, draw() {},
  // Read each time it is opened, because the countdown moves.
  get inspect() {
    const left = Sky.untilNewYear(), year = Sky.partyYear();
    return {
      title: 'หอนาฬิกา',
      text: [Sky.inFirstWeek() ? `ตอนนี้ ${Sky.clockText()} น. สวัสดีปีใหม่ ${year}` : `ตอนนี้ ${Sky.clockText()} น. อีก ${Sky.leftText(left)} จะปีใหม่ ${Sky.now().getFullYear() + 544}`],
      choices: [
        picks('ท้องฟ้า', 'hour', [['ตามเวลาจริง', null], ['เช้า', 6.6], ['กลางวัน', 12], ['เย็น', 17.9], ['กลางคืน', 21]]),
        picks('ฝน', 'rain', [['แล้วแต่ฟ้า', null], ['ฝนตก', 1], ['ไม่มีฝน', 0]]),
      ],
      scene: newYearScene(), sceneLabel: 'ดูพลุปีใหม่ด้วยกัน',
    };
  },
};
