// Pixel drawings. Each one is a list of rectangles [x, y, width, height, ink] on a small grid.
// Ink: f = the tile's text colour, b = the tile's background (a hole), a = accent, m = half tone.
// A rectangle with a sixth value gets that class, for the few things that blink.
const draw = (w, h, rects, cls = '') =>
  `<svg class="px ${cls}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects
    .map(([x, y, rw, rh, ink = 'f', c]) => `<rect class="${ink}${c ? ' ' + c : ''}" x="${x}" y="${y}" width="${rw}" height="${rh}"/>`)
    .join('')}</svg>`;

// The cat as text, for the relief on the 3D chip (src/chip.js): f is body, r the red cursor.
export const CAT_ROWS = [
  '.f..............f.',
  '.ff............ff.',
  '.fff..........fff.',
  '.ffff........ffff.',
  '.ffffffffffffffff.',
  'ffffffffffffffffff',
  'fff.ffffffffffffff',
  'ffff.fffffffffffff',
  'fffff.ffffffffffff',
  'ffff.fffffffffffff',
  'fff.fffffffrrrrfff',
  'ffffffff..ffffffff',
  'fffffff.ff.fffffff',
  'ffffffff..ffffffff',
  '.ffffffffffffffff.',
  '..ffffffffffffff..',
  '...ffffffffffff...',
];

// The cat as SVG, the same grid as the favicon and the LinkedIn posters.
export const cat = (cls = '') =>
  `<svg class="px ${cls}" viewBox="0 0 18 17" shape-rendering="crispEdges" aria-hidden="true"><path class="f" d="M1 0h1v1h-1zM16 0h1v1h-1zM1 1h2v1h-2zM15 1h2v1h-2zM1 2h3v1h-3zM14 2h3v1h-3zM1 3h4v1h-4zM13 3h4v1h-4zM1 4h16v1h-16zM0 5h18v1h-18zM0 6h3v1h-3zM4 6h14v1h-14zM0 7h4v1h-4zM5 7h13v1h-13zM0 8h5v1h-5zM6 8h12v1h-12zM0 9h4v1h-4zM5 9h13v1h-13zM0 10h3v1h-3zM4 10h7v1h-7zM15 10h3v1h-3zM0 11h8v1h-8zM10 11h8v1h-8zM0 12h7v1h-7zM8 12h2v1h-2zM11 12h7v1h-7zM0 13h8v1h-8zM10 13h8v1h-8zM1 14h16v1h-16zM2 15h14v1h-14zM3 16h12v1h-12z"/><path class="a blink" d="M11 10h4v1h-4z"/></svg>`;

// Arrow of the back to top link.
export const up = draw(9, 9, [[4, 0, 1, 9], [3, 1, 3, 1], [2, 2, 1, 1], [6, 2, 1, 1], [1, 3, 1, 1], [7, 3, 1, 1], [0, 4, 1, 1], [8, 4, 1, 1]]);

// The drawings as data: [width, height, rectangles]. The page shows them as SVG and the chip in cubes.
export const shapes = {
  yogurt: [20, 22, [
    // peeled lid
    [2, 5, 3, 1], [3, 4, 4, 1], [5, 3, 4, 1], [7, 2, 5, 1], [10, 1, 5, 1], [13, 0, 4, 1],
    // rim and cup
    [2, 8, 16, 2], [3, 11, 14, 3], [4, 14, 12, 4], [5, 18, 10, 3], [6, 21, 8, 1],
    // padlock on the cup
    [8, 12, 4, 1, 'b'], [8, 13, 1, 1, 'b'], [11, 13, 1, 1, 'b'], [7, 14, 6, 4, 'b'], [9, 15, 2, 2, 'f'],
  ]],
  server: [24, 20, [
    [0, 0, 24, 6], [0, 7, 24, 6], [0, 14, 24, 6],
    ...[2, 9, 16].flatMap((y, i) => [
      [2, y, 2, 2, i === 1 ? 'b' : 'a', i === 1 ? '' : 'blink'], [5, y, 2, 2, 'b'],
      [11, y, 1, 2, 'b'], [13, y, 1, 2, 'b'], [15, y, 1, 2, 'b'], [17, y, 1, 2, 'b'], [19, y, 1, 2, 'b'], [21, y, 1, 2, 'b'],
    ]),
  ]],
  deck: [32, 15, [
    [2, 0, 28, 15], [1, 1, 30, 13], [0, 3, 32, 9],
    [8, 2, 16, 10, 'b'],
    // prompt on the screen
    [10, 4, 1, 1, 'a'], [11, 5, 1, 1, 'a'], [12, 6, 1, 1, 'a'], [11, 7, 1, 1, 'a'], [10, 8, 1, 1, 'a'], [14, 8, 4, 1, 'a', 'blink'],
    // d-pad, buttons, stick
    [4, 4, 1, 5, 'b'], [2, 6, 5, 1, 'b'],
    [27, 4, 1, 1, 'b'], [27, 8, 1, 1, 'b'], [25, 6, 1, 1, 'b'], [29, 6, 1, 1, 'b'],
    [3, 11, 3, 1, 'b'], [13, 13, 2, 1, 'b'], [16, 13, 2, 1, 'b'],
  ]],
  bike: [20, 24, [
    [2, 0, 16, 24], [1, 1, 18, 22], [3, 3, 14, 15, 'b'],
    // elevation profile on the screen
    [3, 15, 14, 3], [5, 14, 11, 1], [6, 13, 3, 1], [11, 13, 5, 1], [12, 12, 4, 1], [13, 11, 2, 1], [13, 9, 2, 2, 'a', 'blink'],
    [5, 5, 3, 1], [7, 6, 1, 4], [5, 7, 2, 1], [5, 9, 2, 1], [9, 5, 3, 1], [11, 6, 1, 1], [9, 7, 3, 1], [9, 8, 1, 1], [9, 9, 3, 1],
    [4, 20, 3, 1, 'b'], [13, 20, 3, 1, 'b'],
  ]],
  phone: [14, 26, [
    [1, 0, 12, 26], [0, 1, 14, 24],
    [5, 2, 4, 1, 'b'], [1, 4, 12, 17, 'b'], [6, 22, 2, 2, 'b'],
    // 17
    [3, 8, 2, 1], [4, 7, 1, 1], [4, 9, 1, 7], [3, 16, 3, 1], [7, 7, 4, 1], [10, 8, 1, 3], [9, 11, 1, 3], [8, 14, 1, 3],
    [3, 19, 3, 1, 'a', 'blink'],
  ]],
  radio: [26, 24, [
    // waves
    [0, 3, 1, 8, 'a', 'w3'], [1, 1, 1, 2, 'a', 'w3'], [1, 11, 1, 2, 'a', 'w3'],
    [4, 5, 1, 4, 'a', 'w2'], [5, 3, 1, 2, 'a', 'w2'], [5, 9, 1, 2, 'a', 'w2'],
    [25, 3, 1, 8, 'a', 'w3'], [24, 1, 1, 2, 'a', 'w3'], [24, 11, 1, 2, 'a', 'w3'],
    [21, 5, 1, 4, 'a', 'w2'], [20, 3, 1, 2, 'a', 'w2'], [20, 9, 1, 2, 'a', 'w2'],
    // mast
    [11, 5, 4, 4], [12, 9, 2, 3], [11, 12, 1, 4], [14, 12, 1, 4], [12, 14, 2, 1], [10, 16, 1, 4], [15, 16, 1, 4], [11, 18, 4, 1], [9, 20, 1, 4], [16, 20, 1, 4], [10, 22, 6, 1],
  ]],
  card: [24, 24, [
    // back card, front card
    [9, 0, 14, 20, 'm'], [1, 3, 15, 21], [2, 4, 13, 12, 'b'],
    // swirled fruit
    [8, 5, 1, 2, 'f'], [9, 5, 2, 1, 'f'], [5, 7, 7, 1, 'a'], [4, 8, 9, 5, 'a'], [5, 13, 7, 1, 'a'],
    [6, 9, 3, 1, 'b'], [6, 10, 1, 2, 'b'], [8, 11, 1, 1, 'b'], [10, 9, 2, 1, 'b'], [11, 10, 1, 2, 'b'],
    [3, 18, 8, 1, 'b'], [3, 20, 11, 1, 'b'],
  ]],
  windows: [26, 21, [
    [6, 0, 20, 15, 'm'], [0, 5, 21, 16], [1, 8, 19, 12, 'b'], [2, 6, 1, 1, 'a'], [4, 6, 1, 1, 'b'], [6, 6, 1, 1, 'b'],
    [3, 10, 8, 2], [3, 13, 6, 1, 'm'], [3, 15, 6, 1, 'm'], [3, 17, 4, 1, 'm'], [13, 10, 5, 8, 'a'],
  ]],
  photo: [26, 20, [
    [0, 0, 26, 20], [1, 1, 24, 18, 'b'],
    [4, 4, 4, 4, 'f'], [3, 15, 20, 2], [6, 13, 6, 2], [7, 12, 4, 1], [8, 11, 2, 1], [13, 12, 9, 3], [14, 10, 7, 2], [15, 9, 5, 1], [16, 8, 3, 1],
    // crossed out
    ...Array.from({ length: 20 }, (_, i) => [3 + i, i, 2, 1, 'a']),
  ]],
  // a certificate with its seal
  paper: [20, 20, [
    [1, 0, 14, 18], [2, 1, 12, 16, 'b'], [4, 4, 8, 1], [4, 7, 8, 1], [4, 10, 4, 1],
    [11, 9, 6, 1, 'a'], [10, 10, 8, 5, 'a'], [11, 15, 6, 1, 'a'], [11, 16, 2, 4, 'a'], [15, 16, 2, 4, 'a'], [13, 11, 2, 3, 'b'],
  ]],
  // only on the chip, one per study
  lock: [18, 20, [
    [5, 0, 8, 2], [3, 2, 3, 7], [12, 2, 3, 7], [0, 8, 18, 12], [7, 11, 4, 4, 'a'], [8, 15, 2, 3, 'a'],
  ]],
  fifteen: [17, 15, [
    [3, 0, 3, 15], [1, 2, 2, 3], [0, 3, 1, 2], [9, 0, 8, 3, 'a'], [9, 3, 3, 3, 'a'], [9, 6, 7, 3, 'a'], [14, 7, 3, 6, 'a'], [9, 12, 7, 3, 'a'],
  ]],
  hall: [22, 20, [
    [10, 0, 2, 3, 'a'], [8, 3, 6, 1], [5, 4, 12, 1], [2, 5, 18, 2], [1, 7, 20, 1],
    [3, 9, 2, 7], [7, 9, 2, 7], [13, 9, 2, 7], [17, 9, 2, 7], [10, 11, 2, 5, 'a'], [1, 17, 20, 1], [0, 18, 22, 2],
  ]],
  bot: [20, 19, [
    [9, 0, 2, 2, 'a'], [9, 2, 2, 2], [2, 4, 16, 12], [0, 8, 1, 5], [19, 8, 1, 5], [5, 7, 3, 3, 'a'], [12, 7, 3, 3, 'a'], [6, 12, 8, 2, 'b'], [5, 17, 3, 2], [12, 17, 3, 2],
  ]],
};

export const art = {
  ...Object.fromEntries(Object.entries(shapes).map(([id, shape]) => [id, draw(...shape)])),
  // 20 padlocks, one per password in the study; the 3 that fell are open
  locks: `<svg class="px" viewBox="0 0 48 38" shape-rendering="crispEdges" aria-hidden="true">${Array.from({ length: 20 }, (_, i) => {
    const x = (i % 5) * 10, y = Math.floor(i / 5) * 10, open = i >= 17;
    return `<g transform="translate(${x} ${y})" class="${open ? 'w' : 'f'}"><path d="${open ? 'M2 0h4v1h-4zM1 1h1v3h-1zM6 1h1v1h-1z' : 'M2 0h4v1h-4zM1 1h1v3h-1zM6 1h1v3h-1z'}M0 4h8v4h-8z"/></g>`;
  }).join('')}</svg>`,
};

// One square per item, with the first `hits` in red.
export const field = (total, hits, cols) =>
  `<svg class="px" viewBox="0 0 ${cols * 5 - 1} ${Math.ceil(total / cols) * 5 - 1}" preserveAspectRatio="xMinYMid meet" shape-rendering="crispEdges" aria-hidden="true">${[['a', 0, hits], ['m', hits, total]]
    .map(([c, from, to]) => `<path class="${c}" d="${Array.from({ length: to - from }, (_, k) => `M${((from + k) % cols) * 5} ${Math.floor((from + k) / cols) * 5}h4v4h-4z`).join('')}"/>`)
    .join('')}</svg>`;
