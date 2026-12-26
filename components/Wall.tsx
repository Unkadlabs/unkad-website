import type { NoteFigure } from '@/lib/publications';

// A finding drawn across the whole screen, one bar for each thing counted, in
// the same language as the opening scene: a full bar happened, a stub did not,
// rust is a failure. Rows share one scale, so ten bars are half as wide as twenty.
//
// The bars rise as the wall scrolls into view (app/globals.css, `.wall-bars`).
// Without scroll timelines, or with reduced motion, they simply stand there.

export default function Wall({ figure, low = false }: { figure: NoteFigure; low?: boolean }) {
  const widest = Math.max(...figure.rows.map((r) => r.of));
  return (
    <figure
      className={low ? 'wall is-low' : 'wall'}
      style={{ '--rows': figure.rows.length } as React.CSSProperties}
    >
      {figure.rows.map((r) => {
        const edge = (r.on / widest) * 100;
        const share = (r.of / widest) * 100;
        // Past half way the number has no room beside the bars, so it sits on them.
        const inside = edge > 50 || (share < 100 && r.on === r.of);
        return (
          <div className="wall-row" key={r.label}>
            <p className="wall-label">
              <span>{r.label}</span>
              {r.failed && <span className="rust">{r.failed}</span>}
            </p>
            <div className="wall-plot">
              <div
                className={r.tone === 'bad' ? 'wall-bars is-bad' : 'wall-bars'}
                style={{ width: `${share}%`, '--of': r.of } as React.CSSProperties}
                aria-hidden="true"
              >
                {Array.from({ length: r.of }, (_, i) => (
                  <i key={i} className={i < r.on ? 'on' : r.failed ? 'on is-bad' : undefined} />
                ))}
              </div>
              <p
                className={inside ? 'wall-number is-inside' : 'wall-number'}
                style={{ '--edge': edge } as React.CSSProperties}
              >
                {r.value ?? r.on}
              </p>
              {r.failed && (
                <p className="wall-number is-inside" style={{ '--edge': 100 } as React.CSSProperties}>
                  {r.of - r.on}
                </p>
              )}
            </div>
          </div>
        );
      })}
      <figcaption>{figure.unit}</figcaption>
    </figure>
  );
}
