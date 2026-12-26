import type { NoteFigure as Figure } from '@/lib/publications';

// A finding drawn as bars, one for each thing counted, in the same language as
// the opening scene: a full bar happened, a stub did not, rust is a failure.

export default function NoteFigure({ figure }: { figure: Figure }) {
  return (
    <figure className="note-figure">
      {figure.rows.map((r) => (
        <div key={r.label}>
          <p className="note-row-label">
            <span>{r.label}</span> <b>{r.value ?? r.on}</b>
          </p>
          <div
            className={r.tone === 'bad' ? 'tally is-bad' : 'tally'}
            style={{ '--of': r.of } as React.CSSProperties}
            aria-hidden="true"
          >
            {Array.from({ length: r.of }, (_, i) => (
              <i key={i} className={i < r.on ? 'on' : undefined} />
            ))}
          </div>
        </div>
      ))}
      <figcaption>{figure.unit}</figcaption>
    </figure>
  );
}
