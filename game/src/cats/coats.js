// The neighbourhood cats, drawn after real ones. Names only describe them until they get names.
// zones: colours for the letters in sprites.js. ramp(part, u, v): dark-to-light ramp for the close-up,
// where u and v run -1..1 across a body part.
const WHITE = ['#8f8298', '#c0b3bf', '#e2d8da', '#f8f2ec', '#ffffff'];
const SNOW = ['#7f8597', '#adb3bf', '#d3d6da', '#eceded', '#fbfaf6'];
const CHOC = ['#2c1519', '#44201f', '#5f2e26', '#7c4031', '#985640'], COCOA = ['#22131a', '#321b20', '#452627', '#5a3430', '#6f443b'];
const TABBY = ['#33262a', '#544037', '#776048', '#96795a', '#b39770'], BARK = ['#231a20', '#33272a', '#463634', '#594740', '#6d584c'];
const BROWN = ['#352829', '#57433a', '#76604d', '#927a61', '#ad957a'], UMBER = ['#2a2023', '#40312f', '#574439', '#6c5747', '#806a57'];
const FAWN = ['#6b5552', '#8f766c', '#b09787', '#c9b3a1', '#dfcdbc'], TAUPE = ['#54423f', '#6f5a53', '#8b7468', '#a38b7c', '#b8a192'];
const ORANGE = ['#8a4527', '#b9672f', '#dd8d45', '#f0ae66', '#fccd90'], RUST = ['#6f3420', '#985027', '#bf6f33', '#d58745', '#e59f5c'];
const BLACK = ['#1b151d', '#2a2229', '#3b3133', '#4e4240', '#62534d'];

const stripe = (u, v, n = 7, w = 0.35) => Math.sin(u * n + Math.sin(v * 3) * 0.9) > 1 - w * 2;
const bars = (v) => Math.sin(v * 9) > 0.35;
const crown = (u, v) => v < -0.25 && Math.abs(Math.sin(u * 8)) > 0.8;
const blaze = (u, v, w = 0.12, k = 0.75) => Math.abs(u) < w + Math.max(0, v + 0.45) * k; // white up the nose and over the cheeks

/** Small-sprite colours from a few choices; every zone falls back to its neighbour. */
const zones = (o) => {
  const z = { h: o.h, H: o.H || o.h, e: o.e || o.H || o.h, f: o.f || o.h, y: o.y, n: o.n || '#e39aa0', x: '#43293a', b: o.b, B: o.B || o.b, k: o.k || o.b, K: o.K || o.B || o.b, s: o.s || o.b, c: o.c || o.b };
  z.d = o.d || o.b; z.t = o.t || z.d; z.T = o.T || z.t; z.r = o.r || z.t; z.l = o.l || z.c; z.m = o.m || z.d; z.p = o.p || z.l;
  return z;
};

// calm: seconds the cat looks away, [min, max]. look: how long it stares. step: speed of coming closer.
// back: how much trust a fright costs. fake: chance of an "!" that comes to nothing.
export const CATS = [
  { id: 'choco', name: 'แมวช็อกโกแลต', text: 'ชอบบิดขี้เกียจกลางซอย', temper: { calm: [2.2, 3.6], look: [1, 1.5], step: 0.12, back: 0.12, fake: 0 },
    eye: ['#7a7a34', '#c9c25e'], nose: '#6b4042',
    zones: zones({ h: CHOC[2], H: COCOA[2], e: COCOA[1], f: CHOC[3], y: '#d8cf6a', n: '#f8f2ec', b: CHOC[3], B: CHOC[3], s: CHOC[2], c: CHOC[2], d: CHOC[2], t: COCOA[3], T: COCOA[1], l: CHOC[2], m: COCOA[2], p: WHITE[3] }),
    ramp: (p, u, v) => (p === 'paw' ? WHITE : p === 'head' ? (v > 0.3 && Math.abs(u) < 0.3 + (v - 0.3) * 0.3 ? WHITE : v < 0.1 ? COCOA : CHOC) : p === 'chest' ? (Math.abs(u) < 0.5 - v * 0.4 ? WHITE : CHOC) : p === 'ear' || p === 'tail' ? COCOA : CHOC) },
  { id: 'orange', squint: true, name: 'แมวส้มหน้ายู่', text: 'เจอใครก็หลับตาพริ้มใส่', temper: { calm: [2.4, 3.8], look: [0.7, 1.1], step: 0.15, back: 0.08, fake: 0 },
    eye: ['#8a6a24', '#e0b84c'], nose: '#e08a80',
    zones: zones({ h: ORANGE[2], H: RUST[2], f: WHITE[3], y: '#6f3420', b: ORANGE[2], B: RUST[2], s: ORANGE[3], c: WHITE[3], d: ORANGE[2], t: ORANGE[3], T: WHITE[2], r: RUST[2], l: ORANGE[3], m: ORANGE[2], p: WHITE[3] }),
    ramp: (p, u, v) => (p === 'paw' || p === 'chest' ? WHITE : p === 'head' ? (blaze(u, v, 0.1, 0.62) ? WHITE : crown(u, v) ? RUST : ORANGE) : p === 'leg' ? (v > 0.45 ? WHITE : bars(v) ? RUST : ORANGE) : p === 'tail' ? (bars(u) ? WHITE : ORANGE) : stripe(u, v) ? RUST : ORANGE) },
  { id: 'calico', name: 'แมวสามสี', text: 'ขี้ระแวงนิดหน่อย แต่ใจดี', temper: { calm: [1.5, 2.5], look: [1.2, 1.9], step: 0.12, back: 0.18, fake: 0.15 },
    eye: ['#7a6a2c', '#d2bd5a'], nose: '#d98f88',
    zones: zones({ h: BROWN[2], H: BLACK[2], e: BROWN[1], f: WHITE[3], y: '#d2bd5a', b: BLACK[2], B: BROWN[2], k: ORANGE[2], K: ORANGE[1], s: BLACK[3], c: WHITE[3], d: ORANGE[2], t: BROWN[3], T: BLACK[1], r: BLACK[2], l: WHITE[3], m: ORANGE[2], p: WHITE[4] }),
    ramp: (p, u, v) => (p === 'paw' || p === 'chest' || p === 'leg' ? WHITE : p === 'head' ? (blaze(u, v, 0.1, 0.8) ? WHITE : u > 0.25 && v > -0.5 ? ORANGE : crown(u, v) ? BLACK : BROWN) : p === 'ear' ? (u > 0 ? ORANGE : BROWN) : p === 'tail' ? (u > 0.55 ? BLACK : bars(u) ? BLACK : BROWN) : u > 0.15 + v * 0.5 ? ORANGE : stripe(u, v) ? BROWN : BLACK) },
  { id: 'blue', name: 'แมวตาฟ้า', text: 'หางชี้ฟ้า เดินมาอ้อนก่อนใคร', temper: { calm: [2.6, 4], look: [0.6, 1], step: 0.17, back: 0.06, fake: 0 },
    eye: ['#4a86b4', '#a4dcf4'], nose: '#d98f98',
    zones: zones({ h: FAWN[3], H: FAWN[2], e: FAWN[2], f: WHITE[4], y: '#4f9ed0', b: FAWN[2], B: TAUPE[3], k: WHITE[3], K: WHITE[2], s: WHITE[3], c: WHITE[4], d: FAWN[2], t: FAWN[2], T: TAUPE[1], r: TAUPE[2], l: WHITE[3], m: FAWN[3], p: WHITE[4] }),
    ramp: (p, u, v) => (p === 'paw' || p === 'chest' ? WHITE : p === 'head' ? (blaze(u, v, 0.14, 0.85) ? WHITE : crown(u, v) ? TAUPE : FAWN) : p === 'leg' ? (v > -0.35 && v < 0 && u < 0.4 ? TAUPE : WHITE) : p === 'ear' ? FAWN : p === 'tail' ? (u > 0.75 || bars(u) ? TAUPE : FAWN) : v > 0.35 ? WHITE : FAWN) },
  { id: 'tabby', name: 'แมวลายเสือ', text: 'นั่งเฝ้ายามอยู่ห่างๆ', temper: { calm: [1.7, 2.8], look: [1.3, 2], step: 0.13, back: 0.14, fake: 0.25 },
    eye: ['#8a6a1c', '#e2b63e'], nose: '#a8584c',
    zones: zones({ h: TABBY[2], H: BARK[1], e: TABBY[1], f: TABBY[4], y: '#e2b63e', n: '#a8584c', b: TABBY[2], B: BARK[1], s: TABBY[3], c: TABBY[3], d: TABBY[2], t: TABBY[2], T: BARK[0], r: BARK[1], l: TABBY[3], m: TABBY[2], p: TABBY[4] }),
    ramp: (p, u, v) => (p === 'head' ? (v > 0.42 && Math.abs(u) < 0.45 ? FAWN : crown(u, v) || (Math.abs(u) > 0.62 && Math.abs(Math.sin(v * 9)) > 0.75) ? BARK : TABBY) : p === 'tail' ? (u > 0.8 || bars(u) ? BARK : TABBY) : p === 'leg' ? (bars(v) ? BARK : TABBY) : p === 'chest' ? (bars(v) ? BARK : TABBY) : p === 'body' && stripe(u, v, 9) ? BARK : TABBY) },
  { id: 'white', name: 'แมวขาวตาฟ้า', text: 'เชิดๆ แต่แอบมองอยู่ตลอด', temper: { calm: [1.6, 2.6], look: [1.5, 2.2], step: 0.14, back: 0.12, fake: 0.1 },
    eye: ['#5c86a4', '#b4dcec'], nose: '#eaa0a0',
    zones: zones({ h: SNOW[4], H: SNOW[3], e: '#e8b8ae', f: SNOW[4], y: '#5a9cc4', b: SNOW[4], B: SNOW[3], s: SNOW[2], c: SNOW[4], d: SNOW[3], t: SNOW[3], T: SNOW[4], l: SNOW[3], m: SNOW[2], p: SNOW[4] }),
    ramp: () => SNOW },
  { id: 'patch', name: 'แมวขาวลายน้ำตาล', text: 'ตัวเล็ก ตาแป๋ว ตกใจง่าย', temper: { calm: [1.3, 2.2], look: [1, 1.6], step: 0.15, back: 0.2, fake: 0.2 },
    eye: ['#6d7a5a', '#b9c49a'], nose: '#e39a96',
    zones: zones({ h: BROWN[1], H: UMBER[1], e: BROWN[2], f: WHITE[4], y: '#9fae7c', b: BROWN[1], B: BROWN[2], k: WHITE[4], K: WHITE[3], s: WHITE[3], c: WHITE[4], d: WHITE[3], t: BROWN[1], T: UMBER[1], l: WHITE[3], m: WHITE[2], p: WHITE[4] }),
    ramp: (p, u, v) => (p === 'head' ? (blaze(u, v, 0.13, 0.95) ? WHITE : crown(u, v) ? UMBER : BROWN) : p === 'ear' || p === 'tail' ? BROWN : p === 'body' && v < 0.25 && Math.abs(u) > 0.5 ? BROWN : WHITE) },
  { id: 'saddle', name: 'แมวหลังน้ำตาล', text: 'ตัวใหญ่ นอนแผ่ได้ทั้งวัน', temper: { calm: [3, 4.6], look: [1, 1.6], step: 0.1, back: 0.1, fake: 0 },
    eye: ['#6f7434', '#bfc06a'], nose: '#dc938c',
    zones: zones({ h: TABBY[2], H: BROWN[1], e: BROWN[2], f: WHITE[4], y: '#bfc06a', b: TABBY[1], B: BARK[2], s: TABBY[2], c: WHITE[4], d: TABBY[1], t: TABBY[2], T: BARK[2], r: BARK[3], l: WHITE[3], m: TABBY[2], p: WHITE[4] }),
    ramp: (p, u, v) => (p === 'paw' || p === 'chest' || p === 'leg' ? WHITE : p === 'head' ? (blaze(u, v, 0.16, 0.9) ? WHITE : crown(u, v) ? BARK : TABBY) : p === 'body' ? (v < -0.45 ? WHITE : stripe(u, v) ? BARK : TABBY) : TABBY) },
];
export const PINK = ['#b5656f', '#e39aa0', '#f6bfc0'];
