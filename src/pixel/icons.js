import { memo } from 'react';
import { Sprite } from './Sprite';
import { ART, iconNames } from './iconArt';
import { polish, gray, darken } from './shade';

// Every icon is drawn on a 14 x 14 grid, then outlined and shaded into a 16 x 16 sprite (see shade.js).
const GRID = 14;
export const ICON_PIXELS = GRID + 2;
export { iconNames };

// centers a drawing on the 14 x 14 grid so every icon has the same footprint
function center(rows) {
  const w = Math.max(...rows.map((r) => r.length));
  const left = Math.floor((GRID - w) / 2);
  const top = Math.floor((GRID - rows.length) / 2);
  const blank = '.'.repeat(GRID);
  const out = Array.from({ length: GRID }, () => blank);
  rows.forEach((row, i) => {
    const line = '.'.repeat(left) + row.padEnd(w, '.');
    out[top + i] = line.padEnd(GRID, '.');
  });
  return out;
}

// colors for the grayed-out version (locked or inactive)
const grayed = (palette) => {
  const out = {};
  Object.entries(palette).forEach(([k, v]) => {
    out[k] = darken(gray(v, 1), 0.28);
  });
  return out;
};

const BUILT = {};
iconNames.forEach((name) => {
  const a = ART[name];
  const outline = a.outline === null ? null : a.outline;
  const color = polish(center(a.rows), a.pal, { outline: outline ?? undefined, shade: a.shade !== false });
  const dull = polish(center(a.rows), grayed(a.pal), {
    outline: outline ? darken(gray(outline, 1), 0.3) : null,
    shade: a.shade !== false,
  });
  BUILT[name] = { color, dull };
});

// <Icon name="flame" size={3} /> draws the icon at size * 16 pixels wide. dull makes it gray.
export const Icon = memo(function Icon({ name, size = 3, dull = false }) {
  const built = BUILT[name];
  if (!built) return null;
  const sprite = dull ? built.dull : built.color;
  return <Sprite rows={sprite.rows} palette={sprite.palette} size={size} />;
});
