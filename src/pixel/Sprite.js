import { memo, useMemo } from 'react';
import Svg, { Path } from 'react-native-svg';

// Draws pixel art. `rows` is an array of equal-length strings, one character per pixel.
// `palette` maps a character to a color. '.' and ' ' are transparent.
// Each color is drawn as ONE path, so touching pixels have no hairline seams between them.
export const Sprite = memo(function Sprite({ rows, palette, size = 4 }) {
  const width = rows.reduce((m, r) => Math.max(m, r.length), 0);
  const height = rows.length;

  const paths = useMemo(() => {
    const byColor = {};
    rows.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        if (ch === '.' || ch === ' ' || !palette[ch]) {
          x += 1;
          continue;
        }
        let run = 1;
        while (x + run < row.length && row[x + run] === ch) run += 1;
        const color = palette[ch];
        byColor[color] = (byColor[color] || '') + `M${x} ${y}h${run}v1h-${run}z`;
        x += run;
      }
    });
    return Object.entries(byColor);
  }, [rows, palette]);

  return (
    <Svg width={width * size} height={height * size} viewBox={`0 0 ${width} ${height}`}>
      {paths.map(([color, d]) => (
        <Path key={color} d={d} fill={color} />
      ))}
    </Svg>
  );
});
