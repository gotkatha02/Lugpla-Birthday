// Chiptune music and sound effects, synthesised so nothing has to be downloaded.
let ac, master, musicBus, theme = null, step = 0, nextAt = 0, ducked = false;
// Storage can be blocked (private mode, embedded previews); the game must still start.
const store = {
  get: () => { try { return localStorage.getItem('house-muted'); } catch { return null; } },
  set: (v) => { try { localStorage.setItem('house-muted', v); } catch { /* not remembered */ } },
};
export let muted = store.get() === '1';

const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const freq = (n) => {
  const m = /^([A-G])(#|b)?(\d)$/.exec(n);
  return 440 * 2 ** ((SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (m[3] - 4) * 12 - 9) / 12);
};
// "E5:2" is a note lasting two steps, "-:2" a rest.
const parse = (s) => {
  const out = [];
  for (const tok of s.trim().split(/\s+/)) {
    const [n, d = '1'] = tok.split(':');
    out.push(n === '-' ? null : { f: freq(n), d: +d });
    for (let i = 1; i < +d; i++) out.push(null);
  }
  return out;
};
const arp = (chords) => chords.flatMap((c) => { const [a, b, d] = c.split(','); return parse(`${a} ${b} ${d} ${b}`); });

const SONGS = {
  home: { bpm: 92, lead: parse('E5:3 G5 A5:2 G5:2 E5:4 D5:2 E5:2 C5:3 D5 E5:2 G5:2 D5:8 E5:3 G5 A5:2 C6:2 B5:4 G5:4 A5:3 G5 E5:2 D5:2 C5:8'),
    bass: arp(['C3,G3,E4', 'C3,G3,E4', 'A2,E3,C4', 'A2,E3,C4', 'F2,C3,A3', 'F2,C3,A3', 'G2,D3,B3', 'G2,D3,B3', 'C3,G3,E4', 'F2,C3,A3', 'E3,B3,G4', 'E3,B3,G4', 'F2,C3,A3', 'G2,D3,B3', 'C3,G3,E4', 'C3,G3,E4']) },
  // "Happy Birthday to You", public domain
  birthday: { bpm: 100, lead: parse('G4 G4 A4:2 G4:2 C5:2 B4:4 G4 G4 A4:2 G4:2 D5:2 C5:4 G4 G4 G5:2 E5:2 C5:2 B4:2 A4:2 F5 F5 E5:2 C5:2 D5:2 C5:4'),
    bass: parse('-:2 C3:2 G3:2 G3:2 G2:2 G3:2 -:2 G2:2 G3:2 G3:2 C3:2 G3:2 -:2 C3:2 G3:2 G3:2 F2:2 C3:2 -:2 C3:2 G3:2 G2:2 C3:4') },
  // "Jingle Bells", public domain
  christmas: { bpm: 108, lead: parse('E5:2 E5:2 E5:4 E5:2 E5:2 E5:4 E5:2 G5:2 C5:3 D5 E5:8 F5:2 F5:2 F5:3 F5 F5:2 E5:2 E5:2 E5 E5 E5:2 D5:2 D5:2 E5:2 D5:4 G5:4 G5:3 F5 E5:2 D5:2 C5:2 D5:2 E5:2 C5:2 D5 E5 F5 D5 E5:3 D5 C5:2 B4:2 C5:4 -:4'),
    bass: arp(['C3,G3,E4', 'C3,G3,E4', 'C3,G3,E4', 'C3,G3,E4', 'C3,G3,E4', 'G2,D3,B3', 'C3,G3,E4', 'C3,G3,E4', 'F2,C3,A3', 'F2,C3,A3', 'C3,G3,E4', 'C3,G3,E4', 'D3,A3,F4', 'D3,A3,F4', 'G2,D3,B3', 'G2,D3,B3', 'C3,G3,E4', 'C3,G3,E4', 'C3,G3,E4', 'C3,G3,E4', 'G2,D3,B3', 'C3,G3,E4', 'G2,D3,B3', 'C3,G3,E4', 'C3,G3,E4']) },
  // The movie nights: a sleepy waltz at home, then one loop for each mood on the screen (all original)
  cinema: { bpm: 96, lead: parse('E5:2 G5:2 B5:2 A5:4 G5:2 E5:2 G5:2 D5:2 E5:6 C5:2 E5:2 A5:2 G5:4 E5:2 D5:2 F5:2 A5:2 G5:6 E5:2 G5:2 C6:2 B5:4 A5:2 A5:2 G5:2 E5:2 F5:6 D5:2 F5:2 A5:2 G5:2 E5:2 D5:2 C5:6 -:6'),
    bass: parse('C3:2 G3:2 E4:2 C3:2 G3:2 E4:2 A2:2 E3:2 C4:2 A2:2 E3:2 C4:2 F2:2 C3:2 A3:2 C3:2 G3:2 E4:2 G2:2 D3:2 B3:2 G2:2 D3:2 B3:2 C3:2 G3:2 E4:2 E3:2 B3:2 G4:2 A2:2 E3:2 C4:2 F2:2 C3:2 A3:2 G2:2 D3:2 B3:2 G2:2 D3:2 B3:2 C3:2 G3:2 E4:2 C3:2 G3:2 E4:2') },
  horror: { bpm: 84, lead: parse('A4:4 -:2 E5:2 D#5:6 -:2 A4:4 -:2 F5:2 E5:6 -:2 C5:3 B4:3 A4:2 G#4:6 -:2 D5:2 C5:2 B4:2 G#4:2 A4:6 -:2'),
    bass: arp(['A2,E3,C4', 'A2,D#3,C4', 'A2,E3,C4', 'A2,F3,C4', 'A2,E3,C4', 'A2,D#3,C4', 'F2,C3,A3', 'E2,B2,G#3', 'D3,A3,F4', 'D3,A3,F4', 'E2,B2,G#3', 'E2,B2,G#3', 'F2,C3,A3', 'E2,B2,G#3', 'A2,E3,C4', 'A2,E3,C4']) },
  heroes: { bpm: 126, lead: parse('D5:3 A4 D5:2 F5:2 E5:3 C5 E5:4 F5:3 D5 F5:2 A5:2 G5:6 -:2 A5:3 F5 A5:2 C6:2 Bb5:3 G5 Bb5:4 A5:2 G5:2 F5:2 E5:2 D5:6 -:2'),
    bass: arp(['D3,A3,D3', 'D3,A3,F3', 'C3,G3,C3', 'C3,G3,E3', 'Bb2,F3,D3', 'Bb2,F3,D3', 'C3,G3,E3', 'C3,G3,E3', 'F2,C3,A2', 'F2,C3,A2', 'G2,D3,Bb2', 'G2,D3,Bb2', 'A2,E3,C#3', 'A2,E3,C#3', 'D3,A3,F3', 'D3,A3,D3']) },
  // "Auld Lang Syne", traditional, for the New Year fireworks
  newyear: { bpm: 104, lead: parse('G4:2 C5:3 C5 C5:2 E5:2 D5:3 C5 D5:2 E5:2 C5:3 C5 E5:2 G5:2 A5:6 A5:2 G5:3 E5 E5:2 C5:2 D5:3 C5 D5:2 E5:2 C5:3 A4 A4:2 G4:2 C5:6 A5:2 G5:3 E5 E5:2 C5:2 D5:3 C5 D5:2 A5:2 G5:3 E5 E5:2 G5:2 A5:6 A5:2 G5:3 E5 E5:2 C5:2 D5:3 C5 D5:2 E5:2 C5:3 A4 A4:2 G4:2 C5:6'),
    bass: [null, null, ...arp(['C3,G3,E4', 'C3,G3,E4', 'G2,D3,B3', 'G2,D3,B3', 'C3,G3,E4', 'C3,G3,E4', 'F2,C3,A3', 'F2,C3,A3', 'C3,G3,E4', 'C3,G3,E4', 'G2,D3,B3', 'G2,D3,B3', 'F2,C3,A3', 'G2,D3,B3', 'C3,G3,E4', 'C3,G3,E4', 'C3,G3,E4', 'C3,G3,E4', 'G2,D3,B3', 'G2,D3,B3', 'C3,G3,E4', 'C3,G3,E4', 'F2,C3,A3', 'F2,C3,A3', 'C3,G3,E4', 'C3,G3,E4', 'G2,D3,B3', 'G2,D3,B3', 'F2,C3,A3', 'G2,D3,B3', 'C3,G3,E4']), null, null] },
  // "We Wish You a Merry Christmas", traditional, for the music box in the Christmas memory
  musicbox: { bpm: 150, soft: true, bass: [], lead: parse('D5:2 G5:2 G5 A5 G5 F#5 E5:2 E5:2 E5:2 A5:2 A5 B5 A5 G5 F#5:2 D5:2 D5:2 B5:2 B5 C6 B5 A5 G5:2 E5:2 D5 D5 E5:2 A5:2 F#5:2 G5:4 D5:2 G5:2 G5:2 G5:2 F#5:4 F#5:2 G5:2 F#5:2 E5:2 D5:4 A5:2 B5:2 A5:2 G5:2 D6:2 D5:2 D5 D5 E5:2 A5:2 F#5:2 G5:4 -:4') },
};

function tone(type, f, at, dur, vol, bus = master, to = f) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, at);
  if (to !== f) o.frequency.exponentialRampToValueAtTime(to, at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.linearRampToValueAtTime(vol, at + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(bus); o.start(at); o.stop(at + dur + 0.02);
}

function schedule() {
  const song = SONGS[theme];
  if (!song || ac.state !== 'running') return;
  const len = 60 / song.bpm / 2;
  if (nextAt < ac.currentTime) nextAt = ac.currentTime + 0.05;
  while (nextAt < ac.currentTime + 0.3) {
    const l = song.lead[step % song.lead.length], b = song.bass[step % song.lead.length];
    if (l && song.soft) { tone('sine', l.f * 2, nextAt, 1.3, 0.13, musicBus); tone('sine', l.f * 6, nextAt, 0.35, 0.025, musicBus); }
    else if (l) { tone('square', l.f, nextAt, l.d * len * 0.95, 0.05, musicBus); tone('triangle', l.f * 2, nextAt, l.d * len * 0.7, 0.035, musicBus); }
    if (b) tone('triangle', b.f, nextAt, b.d * len * 1.4, 0.13, musicBus);
    step++; nextAt += len;
  }
}

/** Must be called from a tap or key press: browsers keep audio locked until then. */
export function unlockAudio() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ac.destination);
    musicBus = ac.createGain(); musicBus.gain.value = ducked ? 0.35 : 0.8; musicBus.connect(master);
    setInterval(schedule, 100);
  }
  ac.resume();
}
export const setPaused = (p) => { if (ac) p ? ac.suspend() : ac.resume(); };
export function setMusic(name) { const n = SONGS[name] ? name : 'home'; if (n !== theme) { theme = n; step = 0; } }
export function duck(on) { ducked = on; if (ac) musicBus.gain.linearRampToValueAtTime(on ? 0.35 : 0.8, ac.currentTime + 0.3); }
export function toggleMute() { muted = !muted; store.set(muted ? '1' : '0'); if (ac) master.gain.value = muted ? 0 : 0.9; return muted; }

// Noise for bangs and rain, made once.
let hiss = null;
const noise = () => { if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const n = ac.createBufferSource(); n.buffer = hiss; n.loop = true; return n; };
function bang() {
  const at = ac.currentTime, n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(), far = 0.7 + Math.random() * 0.6;
  f.type = 'lowpass'; f.frequency.setValueAtTime(1500 * far, at); f.frequency.exponentialRampToValueAtTime(140, at + 0.7);
  g.gain.setValueAtTime(0.2, at); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
  n.connect(f).connect(g).connect(master); n.start(at, Math.random()); n.stop(at + 0.95);
  tone('sine', 110 * far, at, 0.35, 0.2, master, 42);
}
let rainGain = null;
/** Sound of rain, 0 (none) to 1; safe to call every frame. */
export function setRain(k) {
  if (!ac || (!rainGain && !k)) return;
  if (!rainGain) { const n = noise(), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 0.4; rainGain = ac.createGain(); rainGain.gain.value = 0; rainGain.level = 0; n.connect(f).connect(rainGain).connect(master); n.start(); }
  if (Math.abs(rainGain.level - k) < 0.02 && !(k === 0 && rainGain.level)) return;
  rainGain.level = k; rainGain.gain.setTargetAtTime(k * 0.07, ac.currentTime, 0.4);
}

const run = (notes, gap, type, vol) => notes.forEach((n, i) => tone(type, freq(n), ac.currentTime + i * gap, gap * 2.2, vol));
const FX = {
  step: () => tone('triangle', 150, ac.currentTime, 0.05, 0.05, master, 90),
  blip: () => tone('square', 660, ac.currentTime, 0.06, 0.05),
  open: () => run(['C5', 'E5', 'G5'], 0.05, 'square', 0.05),
  close: () => run(['G5', 'C5'], 0.06, 'square', 0.045),
  pop: () => tone('sine', 300, ac.currentTime, 0.12, 0.2, master, 900),
  meow: () => { tone('triangle', 620, ac.currentTime, 0.16, 0.12, master, 980); tone('triangle', 960, ac.currentTime + 0.13, 0.3, 0.12, master, 520); },
  sparkle: () => run(['E6', 'G6', 'B6', 'E7'], 0.06, 'triangle', 0.09),
  warp: () => { tone('sawtooth', 110, ac.currentTime, 0.9, 0.05, master, 1200); run(['C5', 'E5', 'G5', 'C6', 'E6', 'G6', 'C7'], 0.11, 'triangle', 0.09); },
  tick: () => tone('square', 880, ac.currentTime, 0.12, 0.07),
  whistle: () => tone('sine', 500, ac.currentTime, 0.75, 0.025, master, 1500),
  boom: bang,
  bells: () => run(['G6', 'C7', 'G6', 'C7', 'E7', 'C7'], 0.13, 'sine', 0.11),
  win: () => run(['G5', 'C6', 'E6', 'G6', 'E6', 'G6'], 0.09, 'square', 0.06),
};
export function sfx(name) { if (ac && ac.state === 'running' && !muted) FX[name]?.(); }
