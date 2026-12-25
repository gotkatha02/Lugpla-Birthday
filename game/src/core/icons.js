// Tiny bitmap icons, drawn from text so there are no image files to load.
const PAL = { k: '#43293a', r: '#e8697d', w: '#fffaf0', g: '#c79a6b', b: '#4f7fc0' };
const MAPS = {
  calendar: ['..k......k..', '.kkkkkkkkkk.', 'krrrrrrrrrrk', 'krrrrrrrrrrk', 'kkkkkkkkkkkk', 'kwwwwwwwwwwk', 'kwwrwwwrwwwk', 'kwrrrwrrrwwk', 'kwwrrrrrwwwk', 'kwwwrrrwwwwk', 'kwwwwrwwwwwk', 'kkkkkkkkkkkk'],
  home: ['.....rr.....', '....rrrr....', '...rrrrrr...', '..rrrrrrrr..', '.rrrrrrrrrr.', 'rrrrrrrrrrrr', '.kwwwwwwwwk.', '.kwwwkkwwwk.', '.kwwwkkwwwk.', '.kwwwkkwwwk.', '.kwwwkkwwwk.', '.kkkkkkkkkk.'],
  swap: ['............', '...bb.......', '..bbb.......', '.bbbbbbbbb..', '.bbbbbbbbb..', '..bbb.......', '...bb..rr...', '.......rrr..', '..rrrrrrrrr.', '..rrrrrrrrr.', '.......rrr..', '.......rr...'],
  sound: ['.....k......', '....kk...k..', '...kkk....k.', 'kkkkkk.k..k.', 'kkkkkk..k.k.', 'kkkkkk..k.k.', 'kkkkkk..k.k.', 'kkkkkk..k.k.', 'kkkkkk.k..k.', '...kkk....k.', '....kk...k..', '.....k......'],
  mute: ['.....k......', '....kk......', '...kkk......', 'kkkkkk.r...r', 'kkkkkk..r.r.', 'kkkkkk...r..', 'kkkkkk...r..', 'kkkkkk..r.r.', 'kkkkkk.r...r', '...kkk......', '....kk......', '.....k......'],
  play: ['............', '..ww........', '..wwww......', '..wwwwww....', '..wwwwwwww..', '..wwwwwwwww.', '..wwwwwwwww.', '..wwwwwwww..', '..wwwwww....', '..wwww......', '..ww........', '............'],
  x: ['............', '.kk......kk.', '.kkk....kkk.', '..kkk..kkk..', '...kkkkkk...', '....kkkk....', '....kkkk....', '...kkkkkk...', '..kkk..kkk..', '.kkk....kkk.', '.kk......kk.', '............'],
};
export function icon(name) {
  const c = document.createElement('canvas'); c.width = c.height = 12;
  const g = c.getContext('2d');
  MAPS[name].forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) { g.fillStyle = PAL[ch]; g.fillRect(x, y, 1, 1); } }));
  return `url(${c.toDataURL()})`;
}
