// Shared pieces for build-time social cards (next/og). White like the site, set
// in the site's typeface, with the same bars. Satori cannot read variable
// fonts, so assets/fonts/ holds two static cuts used only at build time.

import fs from 'fs';
import path from 'path';

export const OG_SIZE = { width: 1200, height: 630 };

export const OG_COLORS = {
  bg: '#FCFBF8',
  ink: '#171715',
  soft: '#5C5A54',
  teal: '#0F6B5C',
  rust: '#A63C2C',
  stub: '#C4C0B5',
};

export function ogFonts() {
  const dir = path.join(process.cwd(), 'assets', 'fonts');
  const face = (file: string, weight: 400 | 700) => ({
    name: 'Atkinson Next',
    data: fs.readFileSync(path.join(dir, file)),
    weight,
    style: 'normal' as const,
  });
  return [face('AtkinsonNext-Regular.ttf', 400), face('AtkinsonNext-Bold.ttf', 700)];
}

export function OgMark({ size = 120 }: { size?: number }) {
  const cells = [
    [38, 70],
    [6, 70],
    [70, 70],
    [6, 38],
    [70, 38],
    [6, 6],
    [70, 6],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {cells.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="24"
          height="24"
          rx="6"
          fill={i === 0 ? OG_COLORS.teal : OG_COLORS.ink}
        />
      ))}
    </svg>
  );
}

// `of` bars in a row: `on` of them stand, the rest are stubs.
export function OgBars({
  on,
  of,
  width,
  height,
  bad = false,
}: {
  on: number;
  of: number;
  width: number;
  height: number;
  bad?: boolean;
}) {
  const step = Math.min(width / of, 22);
  const bar = Math.min(step * 0.72, 9);
  const stub = Math.max(4, height * 0.08);
  return (
    <svg width={width} height={height}>
      {Array.from({ length: of }, (_, i) => {
        const h = i < on ? height : stub;
        return (
          <rect
            key={i}
            x={i * step}
            y={height - h}
            width={bar}
            height={h}
            fill={i >= on ? OG_COLORS.stub : bad ? OG_COLORS.rust : OG_COLORS.ink}
          />
        );
      })}
    </svg>
  );
}
