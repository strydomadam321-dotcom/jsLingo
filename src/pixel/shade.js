// Turns plain pixel art into polished pixel art.
//
// You draw flat regions. UPPERCASE letters are "shaded" regions: their top and left edges get a lighter
// pixel and their bottom and right edges get a darker one, as if a light shines from the top left.
// lowercase letters are flat colors (eyes, sparkles, details). '.' is empty.
// Finally a dark outline is drawn around the whole shape.

const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
const toHex = ([r, g, b]) => `#${[r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('')}`;

// amount 0..1 moves the color toward white
export function lighten(hex, amount) {
  const [r, g, b] = hexToRgb(hex);
  return toHex([r + (255 - r) * amount, g + (255 - g) * amount, b + (255 - b) * amount]);
}
// amount 0..1 moves the color toward black
export function darken(hex, amount) {
  const [r, g, b] = hexToRgb(hex);
  return toHex([r * (1 - amount), g * (1 - amount), b * (1 - amount)]);
}
// turns a color into a gray of the same brightness (for locked or inactive icons)
export function gray(hex, mix = 1) {
  const [r, g, b] = hexToRgb(hex);
  const y = r * 0.3 + g * 0.59 + b * 0.11;
  return toHex([r + (y - r) * mix, g + (y - g) * mix, b + (y - b) * mix]);
}

const SPARE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&*+=?@^_~<>:;,/|';

// rows: array of strings. palette: letter -> hex. options: { outline: hex, shade: true }
// Returns { rows, palette, width, height } ready for <Sprite />. outline: null draws no outline.
export function polish(rows, palette, { outline = '#0b1220', shade = true, light = 0.32, dark = 0.3, pad = 1 } = {}) {
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const W = w + pad * 2;
  const H = h + pad * 2;
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? rows[y][x] || '.' : '.');
  const filled = (ch) => ch !== '.' && ch !== ' ';

  const outPalette = {};
  const keyFor = {};
  let next = 0;
  const key = (id, color) => {
    if (keyFor[id]) return keyFor[id];
    const k = SPARE[next++];
    keyFor[id] = k;
    outPalette[k] = color;
    return k;
  };

  const out = Array.from({ length: H }, () => Array(W).fill('.'));
  for (let y = -pad; y < h + pad; y++) {
    for (let x = -pad; x < w + pad; x++) {
      const ch = at(x, y);
      let cell = '.';
      if (filled(ch) && palette[ch]) {
        const base = palette[ch];
        const shaded = shade && ch === ch.toUpperCase() && ch !== ch.toLowerCase();
        if (shaded) {
          const sameAbove = at(x, y - 1) === ch;
          const sameBelow = at(x, y + 1) === ch;
          const sameLeft = at(x - 1, y) === ch;
          const sameRight = at(x + 1, y) === ch;
          const emptyAbove = !filled(at(x, y - 1));
          const emptyBelow = !filled(at(x, y + 1));
          const emptyLeft = !filled(at(x - 1, y));
          const emptyRight = !filled(at(x + 1, y));
          if ((emptyBelow || emptyRight) && !(emptyAbove && emptyLeft)) cell = key(`${ch}d`, darken(base, dark));
          else if ((emptyAbove || emptyLeft) && !(emptyBelow && emptyRight)) cell = key(`${ch}l`, lighten(base, light));
          else cell = key(ch, base);
          // keep a 1 pixel thick region from turning into only edge colors
          if (sameAbove === false && sameBelow === false && sameLeft === false && sameRight === false) cell = key(ch, base);
        } else {
          cell = key(ch, base);
        }
      } else {
        const near = filled(at(x - 1, y)) || filled(at(x + 1, y)) || filled(at(x, y - 1)) || filled(at(x, y + 1));
        if (near && outline) cell = key('outline', outline);
      }
      out[y + pad][x + pad] = cell;
    }
  }
  return { rows: out.map((r) => r.join('')), palette: outPalette, width: W, height: H };
}
