// Shared palette. Every ramp runs dark -> light; shadows lean plum, lights lean butter.
// Use these for memory objects too, so everything in the room sits together.
export const RAMP = {
  ink:    ['#1d1424', '#2e2036', '#46324a', '#64495f'],
  wood:   ['#3f2530', '#5f3836', '#85503f', '#a96e4c', '#c98f60', '#e4b47f', '#f5d6a4'],
  floor:  ['#7d4a3e', '#96604a', '#ab7354', '#bd8661', '#cd9a70', '#dcb085'],
  wall:   ['#a88474', '#c9a78e', '#dfc3a4', '#eed9ba', '#f7e8cd', '#fdf5e2'],
  cream:  ['#b79c95', '#d6c0b0', '#ebdcc8', '#f8efdf', '#fffaf0'],
  rose:   ['#6e2a47', '#9c3f5a', '#c95f73', '#e88b92', '#f6b5b0', '#fdd9cf'],
  red:    ['#4f1830', '#7d2138', '#ad2f3f', '#d64c48', '#ef7a62', '#fbaa86'],
  gold:   ['#7a4530', '#ab6a34', '#d9963f', '#f3bd58', '#ffdd8a', '#fff2c4'],
  green:  ['#1c3336', '#28504a', '#3a7356', '#5b9661', '#8bba6e', '#c3da8f'],
  teal:   ['#1f3b4d', '#2b5c69', '#3f8486', '#66aca2', '#9ed0bd', '#d2ebd6'],
  blue:   ['#1b1f3f', '#283562', '#3c5288', '#5b7bb0', '#8cabd3', '#c4dbec'],
  peri:   ['#4a4377', '#6c66a3', '#9593c9', '#b9c0e8', '#dde3f7'],
  steel:  ['#3c3b50', '#5b5e74', '#858b9c', '#b2b9c2', '#dbe0e2', '#f5f7f4'],
  skinMe: ['#7d4438', '#a9654a', '#cb8a62', '#e3ab7f', '#f2c79c'],
  skinHer:['#8f5146', '#c07c5f', '#e0a37c', '#f2c39b', '#fcdcb8'],
  hairMe: ['#17111c', '#271d2b', '#3b2c39', '#574149'],
  hairHer:['#1c1219', '#321f27', '#4d3034', '#704843', '#966555'],
};

// Common single colours.
export const PAL = {
  outline: '#2e2036',   // object outline (never pure black)
  shadow: 'rgba(46,24,48,0.28)', // drop shadow on the floor
  white: '#fffaf0',
  glow: '#ffdd8a',
  // light-string bulbs
  bulbs: ['#ef7a62', '#ffdd8a', '#8bba6e', '#8cabd3', '#f6b5b0'],
  // pastel party colours, taken from the original birthday page
  party: ['#f2a0a8', '#ffce7a', '#8fd9c4', '#b9c3ee', '#ffd6be'],
};
