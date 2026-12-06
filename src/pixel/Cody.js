import { memo, useEffect, useMemo, useState } from 'react';
import { PixelRatio, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Sprite } from './Sprite';
import { polish, darken, lighten } from './shade';
import { springs } from '../theme';

// Cody is a little code robot: a rounded body with a glowing screen for a face, an antenna, stubby arms and legs.
// The art is built from shapes (see buildGrid), then shade.js adds the outline and the light and dark edges.
// Grid: 24 wide, 26 tall. Body x 3..20, y 6..21. Screen x 6..17, y 9..17.

export const CODY_COLORS = {
  mint: { name: 'Mint', body: '#63e6be' },
  cyan: { name: 'Cyan', body: '#4cc9f0' },
  orange: { name: 'Orange', body: '#ff9f5a' },
  purple: { name: 'Purple', body: '#b794f6' },
  pink: { name: 'Pink', body: '#ff7eb6' },
  ruby: { name: 'Ruby', body: '#e0405a' },
  gold: { name: 'Gold', body: '#f2c230' },
  obsidian: { name: 'Obsidian', body: '#3b4060', eye: '#c4a6ff' },
  // the body slowly changes through these
  prism: { name: 'Prism', body: '#ff7eb6', cycle: ['#ff7eb6', '#ffb35a', '#ffd23f', '#63e6be', '#4cc9f0', '#b794f6'] },
};
export const colorMoves = (id) => !!CODY_COLORS[id]?.cycle;

const W = 24;
const H = 26;

// Hats are drawn on top of the head. rows: letters like body (UPPERCASE shaded, lowercase flat). A hat is placed so its
// middle is the middle of Cody (x = 12 - width / 2, so keep the widths even) and y is the row of its first line.
// draw: extra shapes for hats that are not a simple picture. fx: an animated effect, called with the frame number (0 to 19).
// The antenna is hidden while a hat is on, unless the hat says noHide.
const CENTER = 12;

// a ring of pixels around (cx, cy), used for halos and helmets. rx and ry are the radii.
function ellipse(put, cx, cy, rx, ry, ch, from = 0, to = Math.PI * 2, thick = 1) {
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const a = from + ((to - from) * i) / steps;
    for (let t = 0; t < thick; t++) {
      put(Math.round(cx + Math.cos(a) * (rx - t)), Math.round(cy + Math.sin(a) * (ry - t)), ch);
    }
  }
}

const HATS = {
  // ---------- common ----------
  cap: {
    name: 'Cap',
    y: 1,
    rows: [
      '......HHHHHHHH......',
      '....HHHHHHHHHHHH....',
      '...HHHHHHHHHHHHHH...',
      '..HHHHHHHwwHHHHHHH..',
      '..HHHHHHHwwHHHHHHH..',
      '.JJJJJJJJJJJJJJJJJJ.',
    ],
    palette: { H: '#ff5d5d', J: '#c93a3a', w: '#fff2f2' },
  },
  crown: {
    name: 'Crown',
    y: 1,
    rows: [
      '.HH....HH....HH.',
      '.HHH...HH...HHH.',
      '.HHHH.HHHH.HHHH.',
      '.HHHHHHHHHHHHHH.',
      '.HHjHHHuuHHHjHH.',
      '.HHHHHHHHHHHHHH.',
    ],
    palette: { H: '#ffd23f', j: '#ff5d7a', u: '#4cc9f0' },
  },
  wizard: {
    name: 'Wizard hat',
    y: 0,
    rows: [
      '.......HH.......',
      '......HHHH......',
      '.....HHHgHH.....',
      '....HHHHHHHH....',
      '....HHHgHHHH....',
      '...HHHHHHHHHH...',
      '.JJJJJJJJJJJJJJ.',
    ],
    palette: { H: '#8b66d1', J: '#6a47ad', g: '#ffd23f' },
  },
  party: {
    name: 'Party hat',
    y: 0,
    rows: [
      '.......gg.......',
      '......gggg......',
      '.......HH.......',
      '......HHJH......',
      '.....HHJHHH.....',
      '....HHHHHHJH....',
      '...JJJJJJJJJJ...',
    ],
    palette: { H: '#ff7eb6', J: '#ffffff', g: '#ffd23f' },
  },
  headphones: {
    name: 'Headphones',
    y: 2,
    rows: [
      '.....HHHHHHHH.....',
      '...HHHHHHHHHHHH...',
      '..HHH........HHH..',
      '..HH..........HH..',
      '.HHH..........HHH.',
    ],
    palette: { H: '#7d8bb0', J: '#4cc9f0', g: '#9ae7ff' },
    draw: (put, rect) => {
      [1, 20].forEach((x) => {
        rect(x, 7, 3, 6, 'J');
        rect(x + 1, 8, 1, 4, 'g');
      });
    },
  },
  shades: {
    name: 'Sunglasses',
    noHide: true,
    rows: [],
    palette: { f: '#e8ecf6', g: '#27479a', h: '#9cc2ff' },
    draw: (put, rect) => {
      rect(6, 10, 12, 1, 'f');
      rect(7, 11, 4, 3, 'g');
      rect(13, 11, 4, 3, 'g');
      rect(11, 11, 2, 1, 'f');
      put(7, 11, 'h');
      put(8, 11, 'h');
      put(13, 11, 'h');
      put(14, 11, 'h');
    },
  },

  // ---------- rare ----------
  cat: {
    name: 'Cat ears',
    y: 2,
    rows: [
      '.BB..........BB.',
      '.BBB........BBB.',
      '.BnBB......BBnB.',
      '.BnnBB....BBnnB.',
      '.BBBBBB..BBBBBB.',
    ],
    palette: { n: '#ff9ec4' },
  },
  pirate: {
    name: 'Pirate hat',
    y: 1,
    rows: [
      '.......HHHHHHHH.......',
      '.....HHHHHHHHHHHH.....',
      '...HHHHHHHHHHHHHHHH...',
      '..HHHHHHHwwwwHHHHHHH..',
      '.HHHHHHHHwddwHHHHHHHH.',
      'JJJJJJJJJJwwJJJJJJJJJJ',
    ],
    palette: { H: '#2a3048', J: '#ffd23f', w: '#f4f6fb', d: '#2a3048' },
  },
  halo: {
    name: 'Halo',
    y: 0,
    rows: [],
    palette: { H: '#ffd23f', w: '#fffbe0' },
    fx: (put, rect, f) => {
      ellipse(put, 12, 3, 7, 2, 'H', 0, Math.PI * 2, 2);
      // a glint travels round the ring
      const spots = [[8, 1], [12, 1], [17, 2], [12, 5], [7, 3]];
      const [gx, gy] = spots[f % spots.length];
      put(gx, gy, 'w');
    },
  },
  astro: {
    name: 'Space helmet',
    noHide: true,
    rows: [],
    palette: { H: '#9ae7ff', w: '#ffffff', g: '#d8f4ff' },
    fx: (put, rect, f) => {
      // glass dome that wraps the whole head
      ellipse(put, 12, 11, 11, 10, 'H', Math.PI, Math.PI * 2);
      for (let y = 11; y <= 15; y++) {
        put(1, y, 'H');
        put(22, y, 'H');
      }
      // a shine that slides across the glass
      const sx = [4, 6, 8, 6][f % 4];
      put(sx, 4 - (f % 4 === 1 ? 1 : 0), 'w');
      put(sx + 1, 3, 'g');
      // little collar
      rect(4, 21, 16, 1, 'H');
    },
  },

  // ---------- epic ----------
  flame: {
    name: 'Flame crown',
    rows: [],
    palette: { H: '#ff7a2f', J: '#ffd23f', w: '#fff6c2' },
    fx: (put, rect, f) => {
      // three flames that lick up and down
      const flame = (cx, h) => {
        for (let k = 0; k < h; k++) {
          const y = 5 - k;
          const top = k === h - 1;
          if (top) put(cx, y, 'H');
          else {
            put(cx - 1, y, 'H');
            put(cx, y, k < h - 2 ? 'J' : 'H');
            put(cx + 1, y, 'H');
          }
        }
      };
      const wob = [0, 1, 0, -1];
      flame(7, 4 + wob[f % 4]);
      flame(12, 6 + wob[(f + 1) % 4]);
      flame(17, 4 + wob[(f + 2) % 4]);
      rect(6, 6, 12, 1, 'J');
      put(12, 4, 'w');
      // embers
      const e = [[5, 1], [19, 2], [14, 0], [9, 1]];
      const [ex, ey] = e[f % 4];
      put(ex, ey, 'w');
    },
  },
  storm: {
    name: 'Storm cloud',
    y: 1,
    rows: [
      '.......HHHH.........',
      '....HHHHHHHHHH.HH...',
      '...HHHHHHHHHHHHHHH..',
      '..HHHHHHHHHHHHHHHHH.',
      '.HHHHHHHHHHHHHHHHHHH',
      '.JJJJJJJJJJJJJJJJJJ.',
    ],
    palette: { H: '#6d7a9c', J: '#46506f', n: '#7dd3fc', u: '#fff27a', w: '#ffffff' },
    fx: (put, rect, f) => {
      const g = f % 4;
      if (g === 1) {
        // a bolt on the left
        [[2, 7], [2, 8], [1, 9], [2, 9], [1, 10], [1, 11]].forEach(([x, y]) => put(x, y, 'u'));
        put(1, 12, 'w');
      } else if (g === 3) {
        // and one on the right
        [[21, 7], [21, 8], [22, 9], [21, 9], [22, 10], [22, 11]].forEach(([x, y]) => put(x, y, 'u'));
        put(22, 12, 'w');
      } else {
        // rain
        [[3, 8 + g], [8, 9 - g], [15, 8 + g], [20, 9 - g]].forEach(([x, y]) => put(x, y, 'n'));
      }
    },
  },
  laser: {
    name: 'Laser visor',
    noHide: true,
    rows: [],
    palette: { V: '#10131c', j: '#ff3b52', x: '#7a1f2e', g: '#2a3350' },
    draw: (put, rect) => {
      rect(5, 11, 14, 3, 'V');
      rect(4, 12, 1, 1, 'g');
      rect(19, 12, 1, 1, 'g');
    },
    fx: (put, rect, f) => {
      // the red scanner sweeps left, right, left
      const xs = [7, 10, 13, 15, 13, 10];
      const x = xs[f % xs.length];
      rect(x - 1, 12, 1, 1, 'x');
      rect(x, 11, 2, 3, 'j');
      rect(x + 2, 12, 1, 1, 'x');
    },
  },

  // ---------- legendary ----------
  galaxy: {
    name: 'Galaxy cap',
    y: 2,
    rows: [
      '.....HHHHHHHH.....',
      '...HHHHHHHHHHHH...',
      '..HHHHHHHHHHHHHH..',
      '.HHHHHHHHHHHHHHHH.',
      '.JJJJJJJJJJJJJJJJ.',
    ],
    palette: { H: '#2a1d63', J: '#6a47ad', a: '#ffffff', b: '#9ae7ff', m: '#ff9ec4', u: '#ffd23f' },
    fx: (put, rect, f) => {
      // stars on the cap that twinkle one after another
      const stars = [[7, 3], [10, 4], [13, 3], [16, 4], [9, 5], [15, 5], [12, 2]];
      const cols = ['a', 'b', 'm', 'u'];
      stars.forEach(([x, y], i) => {
        const phase = (i + f) % 4;
        put(x, y, phase === 3 ? 'H' : cols[phase]);
      });
      // a spark that orbits the cap
      const orbit = [[2, 4], [3, 1], [8, 0], [15, 0], [20, 1], [21, 4]];
      const [ox, oy] = orbit[f % orbit.length];
      put(ox, oy, 'a');
    },
  },
  dragon: {
    name: 'Dragon horns',
    y: 1,
    rows: [
      'HH............HH',
      '.HH..........HH.',
      '..HH........HH..',
      '...HH......HH...',
      '...HHH....HHH...',
      '...HHHH..HHHH...',
    ],
    palette: { H: '#e8dcc0', m: '#ff7a2f', w: '#fff6c2', j: '#ff3b52' },
    fx: (put, rect, f) => {
      // embers float up between the horns
      [[10, 5], [13, 4], [12, 6]].forEach(([x, y], i) => {
        const up = (f + i * 2) % 6;
        const yy = y - up;
        if (yy >= 0) put(x, yy, up < 3 ? 'm' : up < 5 ? 'j' : 'w');
      });
      // hot glowing tips
      put(4, 1, 'j');
      put(19, 1, 'j');
    },
  },
  aurora: {
    name: 'Aurora crown',
    rows: [],
    palette: { a: '#63e6be', b: '#4cc9f0', m: '#b794f6', u: '#ff7eb6', g: '#ffd23f', w: '#ffffff' },
    fx: (put, rect, f) => {
      // a ribbon of northern lights arching over the head, colors rolling along it
      const cols = ['a', 'b', 'm', 'u', 'g'];
      for (let x = 3; x <= 20; x++) {
        const y = 5 - Math.round(3 * Math.sin(((x - 3) / 17) * Math.PI));
        const c = cols[(x + f) % cols.length];
        put(x, y, c);
        put(x, y + 1, c);
      }
      const [sx, sy] = [[6, 0], [12, 0], [18, 1], [12, 1]][f % 4];
      put(sx, sy, 'w');
    },
  },
};

export const HAT_LIST = Object.keys(HATS);
export const hatName = (id) => HATS[id]?.name ?? 'None';
export const hatMoves = (id) => !!HATS[id]?.fx;
export const itemName = (kind, id) => (kind === 'color' ? (CODY_COLORS[id] || CODY_COLORS.mint).name : hatName(id));

function buildGrid({ mood, hat, blinking, wave, orbOn, frame }) {
  const grid = Array.from({ length: H }, () => Array(W).fill('.'));
  const put = (x, y, ch) => {
    if (x >= 0 && x < W && y >= 0 && y < H) grid[y][x] = ch;
  };
  const rect = (x, y, w, h, ch) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, ch);
  };
  const pts = (list, ch) => list.forEach(([x, y]) => put(x, y, ch));
  const hatDef = HATS[hat];
  const hideAntenna = hatDef && !hatDef.noHide;

  // antenna
  if (!hideAntenna) {
    rect(11, 4, 2, 2, 'S');
    pts([[11, 0], [12, 0]], 'O');
    rect(10, 1, 4, 2, 'O');
    pts([[11, 3], [12, 3]], 'O');
    if (orbOn) pts([[11, 1], [11, 2]], 'k');
  }

  // legs and feet
  rect(7, 22, 3, 3, 'L');
  rect(14, 22, 3, 3, 'L');
  rect(6, 25, 4, 1, 'F');
  rect(14, 25, 4, 1, 'F');

  // arms
  const up = mood === 'excited' || mood === 'angry';
  const think = mood === 'think';
  const waving = mood === 'wave';
  const arm = (side) => {
    const left = side === 'l';
    const x0 = left ? 0 : 21;
    const raised = up || (waving && !left);
    const half = think && !left;
    // the hand part, next to the body
    pts(
      left
        ? [[1, 13], [2, 13], [0, 14], [1, 14], [2, 14], [0, 15], [1, 15], [2, 15], [0, 16], [1, 16], [2, 16], [1, 17], [2, 17]]
        : [[21, 13], [22, 13], [21, 14], [22, 14], [23, 14], [21, 15], [22, 15], [23, 15], [21, 16], [22, 16], [23, 16], [21, 17], [22, 17]],
      'A'
    );
    if (raised) {
      // clear the resting pose, draw a raised arm
      rect(x0, 13, 3, 5, '.');
      const sway = waving && !left && wave ? 1 : 0;
      rect(left ? 0 : 21, 11, 3, 4, 'A');
      rect(left ? 0 + sway : 22 + sway, 5, 2, 6, 'A');
      if (left) rect(0, 11, 3, 4, 'A');
    } else if (half) {
      rect(22, 9, 2, 4, 'A');
    }
  };
  arm('l');
  arm('r');

  // body with rounded corners
  rect(3, 6, 18, 16, 'B');
  pts([[3, 6], [4, 6], [3, 7], [19, 6], [20, 6], [20, 7], [3, 21], [20, 21], [3, 20], [20, 20]], '.');
  // bezel and screen
  rect(5, 8, 14, 11, 'r');
  pts([[5, 8], [18, 8], [5, 18], [18, 18]], 'B');
  rect(6, 9, 12, 9, 's');
  rect(7, 9, 9, 1, 'q');
  pts([[6, 9], [6, 10]], 'q');
  // lights and a vent under the screen
  put(7, 20, 'p');
  put(9, 20, 'y');
  put(11, 20, 'c');
  [14, 15, 16, 17].forEach((x) => put(x, 20, 'v'));

  // eyes
  const tall = (x, y = 11, h = 3) => rect(x, y, 2, h, 'e');
  const flat = (x) => rect(x, 13, 4, 1, 'e');
  const arch = (x) => pts([[x, 13], [x + 1, 12], [x + 2, 12], [x + 3, 13]], 'e');
  const L = 8;
  const R = 14;
  const blinkNow = blinking && mood !== 'sleep';
  const eyes = (l, r) => {
    l();
    r();
  };
  if (mood === 'happy' || mood === 'wave') {
    eyes(() => arch(7), () => arch(13));
  } else if (mood === 'sleep') {
    eyes(() => flat(7), () => flat(13));
  } else if (mood === 'wink') {
    eyes(() => (blinkNow ? flat(7) : tall(L)), () => flat(13));
  } else if (mood === 'think') {
    eyes(() => tall(9, 10), () => tall(15, 10));
  } else if (mood === 'excited') {
    eyes(() => (blinkNow ? flat(7) : tall(L, 10, 4)), () => (blinkNow ? flat(13) : tall(R, 10, 4)));
  } else if (mood === 'angry') {
    // slanted brows pointing down to the middle, small hard eyes
    pts([[7, 10], [8, 10], [9, 11], [10, 11], [16, 10], [15, 10], [14, 11], [13, 11]], 'R');
    rect(9, 12, 2, 2, 'R');
    rect(13, 12, 2, 2, 'R');
  } else {
    eyes(() => (blinkNow ? flat(7) : tall(L)), () => (blinkNow ? flat(13) : tall(R)));
  }

  // mouth
  if (mood === 'idle') pts([[10, 15], [11, 16], [12, 16], [13, 15]], 'e');
  if (mood === 'happy' || mood === 'wave' || mood === 'wink') pts([[9, 15], [10, 16], [11, 16], [12, 16], [13, 16], [14, 15]], 'e');
  if (mood === 'excited') rect(10, 15, 4, 2, 'e');
  if (mood === 'sad') pts([[10, 16], [11, 15], [12, 15], [13, 16]], 'e');
  if (mood === 'think') rect(12, 16, 3, 1, 'e');
  if (mood === 'sleep') rect(11, 16, 2, 1, 'e');
  if (mood === 'oops') pts([[9, 16], [10, 15], [11, 16], [12, 15], [13, 16], [14, 15]], 'e');
  if (mood === 'angry') pts([[9, 16], [10, 15], [11, 15], [12, 15], [13, 15], [14, 16]], 'R');

  // extras around the head
  if (mood === 'sad') pts([[8, 14], [8, 15]], 't');
  if (mood === 'oops') pts([[22, 4], [22, 5], [22, 6]], 't');
  if (mood === 'angry') {
    pts([[19, 3], [20, 3], [19, 4], [22, 3], [23, 3], [23, 4]], 'R');
    pts([[1, 3], [2, 3], [1, 4], [4, 2], [5, 2]], 'R');
  }
  if (mood === 'sleep') {
    pts([[19, 2], [20, 2], [21, 2], [20, 3], [19, 4], [20, 4], [21, 4]], 'z');
    pts([[22, 0], [23, 0], [22, 1]], 'z');
  }
  if (mood === 'think') pts([[19, 4], [21, 2], [22, 2], [21, 1], [22, 1]], 'z');
  if (mood === 'excited') {
    pts([[2, 2], [1, 3], [2, 3], [3, 3], [2, 4]], 'k');
    pts([[22, 0], [21, 1], [22, 1], [23, 1], [22, 2]], 'k');
  }

  // hat: centered on Cody, then any extra shapes, then the animated effect
  if (hatDef) {
    const width = hatDef.rows.reduce((m, r) => Math.max(m, r.length), 0);
    const left = hatDef.x ?? Math.round(CENTER - width / 2);
    hatDef.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) if (row[i] !== '.') put(left + i, (hatDef.y ?? 0) + j, row[i]);
    });
    if (hatDef.draw) hatDef.draw(put, rect);
    if (hatDef.fx) hatDef.fx(put, rect, frame);
  }

  return grid.map((r) => r.join(''));
}

const cache = new Map();
function buildSprite(key, opts, color, hat) {
  const hit = cache.get(key);
  if (hit) return hit;
  const def = CODY_COLORS[color] || CODY_COLORS.mint;
  const body = def.cycle ? def.cycle[opts.frame % def.cycle.length] : def.body;
  const hatDef = HATS[hat];
  const palette = {
    B: body,
    A: darken(body, 0.16),
    L: darken(body, 0.36),
    F: '#3b4666',
    S: '#8794b8',
    O: opts.mood === 'sleep' ? '#8d98b5' : '#ffd23f',
    r: darken(body, 0.55),
    s: '#0a1224',
    q: '#16264a',
    e: def.eye || lighten(body, 0.45),
    p: '#ff7eb6',
    y: '#ffd23f',
    c: '#4cc9f0',
    v: darken(body, 0.5),
    t: '#7dd3fc',
    z: '#cbd5e1',
    k: '#fff2a8',
    R: '#ff5d6c',
    ...(hatDef ? hatDef.palette : {}),
  };
  const built = polish(buildGrid(opts), palette, { outline: darken(body, 0.78) });
  if (cache.size > 200) cache.clear();
  cache.set(key, built);
  return built;
}

export const CODY_W = W + 2;
export const CODY_H = H + 2;

// <Cody mood="happy" size={4} color="mint" hat="cap" />. size is how many screen pixels one art pixel gets.
// animated={false} turns off the bobbing, blinking and the pop when the mood changes.
const DPR = PixelRatio.get();

const Cody = memo(function Cody({ mood = 'idle', size = 4, color = 'mint', hat = 'none', animated = true, live = false, shadow = true, style }) {
  const [blinking, setBlinking] = useState(false);
  const [tick, setTick] = useState(0);

  const bob = useSharedValue(0);
  const pop = useSharedValue(1);

  // gentle floating bob
  useEffect(() => {
    if (!animated) return undefined;
    bob.value = withRepeat(
      withSequence(
        withTiming(-size * 0.5, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 1400, easing: Easing.inOut(Easing.sin) })
      ),
      -1
    );
    return () => cancelAnimation(bob);
  }, [animated, size, bob]);

  // little pop whenever the mood changes
  useEffect(() => {
    if (!animated) return;
    pop.value = 0.94;
    pop.value = withSpring(1, springs.pop);
  }, [mood, hat, animated, pop]);

  // random blinks, and the antenna light and the wave swapping frames
  useEffect(() => {
    if (!animated && !live) return undefined;
    let t1;
    let t2;
    const schedule = () => {
      t1 = setTimeout(() => {
        setBlinking(true);
        t2 = setTimeout(() => {
          setBlinking(false);
          schedule();
        }, 140);
      }, 2200 + Math.random() * 2600);
    };
    if (animated) schedule();
    const t3 = setInterval(() => setTick((n) => n + 1), 520);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(t3);
    };
  }, [animated, live]);

  const orbOn = animated ? tick % 2 === 0 : true;
  // rare hats and colors have their own effect that plays even when the rest of Cody holds still (live)
  const moves = hatMoves(hat) || colorMoves(color);
  const frame = moves && (animated || live) ? tick % 60 : 0;
  const wave = animated ? tick % 2 === 0 : false;
  const key = `${mood}|${hat}|${color}|${blinking}|${orbOn}|${wave}|${frame}`;
  const sprite = useMemo(
    () => buildSprite(key, { mood, hat, blinking: animated && blinking, wave, orbOn, frame }, color, hat),
    [key, mood, hat, color, animated, blinking, wave, orbOn, frame]
  );

  // (the dependency arrays are needed on the web, where there is no worklets Babel plugin)
  // the bob is snapped to whole device pixels so the pixel art stays crisp while it moves
  const bodyStyle = useAnimatedStyle(() => ({ transform: [{ translateY: Math.round(bob.value * DPR) / DPR }, { scale: pop.value }] }), [bob, pop]);
  const shadowStyle = useAnimatedStyle(
    () => ({
      transform: [{ scaleX: interpolate(bob.value, [-size, 0], [0.88, 1], 'clamp') }],
      opacity: interpolate(bob.value, [-size, 0], [0.28, 0.4], 'clamp'),
    }),
    [bob, size]
  );

  const width = sprite.width * size;
  const height = sprite.height * size;
  return (
    <View style={[{ width, height: height + (shadow ? size * 2 : 0), alignItems: 'center' }, style]}>
      <Animated.View style={bodyStyle}>
        <Sprite rows={sprite.rows} palette={sprite.palette} size={size} />
      </Animated.View>
      {shadow ? (
        <Animated.View
          style={[
            {
              position: 'absolute',
              bottom: 0,
              width: size * 12,
              height: size * 2,
              borderRadius: size,
              backgroundColor: '#000',
            },
            shadowStyle,
          ]}
        />
      ) : null}
    </View>
  );
});

export default Cody;
