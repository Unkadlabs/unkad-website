import Link from 'next/link';
import NoteFigure from './NoteFigure';
import { shortDate } from '@/lib/articles';
import { publications, type Publication } from '@/lib/publications';

// One entry per research note: its finding drawn as bars beside the words.
// `cite` adds the BibTeX disclosure, which only the research page needs.

export default function PublicationsList({
  pubs,
  cite = false,
}: {
  pubs: Publication[];
  cite?: boolean;
}) {
  return (
    <div className="notes">
      {pubs.map((p) => (
        <article className="note" key={p.slug} id={p.slug}>
          <NoteFigure figure={p.figure} />
          <div className="note-text">
            <h3>
              <Link href={`/articles/${p.slug}`}>{p.title}</Link>
            </h3>
            <p className="note-finding">{p.finding}</p>
            <p className="note-meta">
              <span>Research note {publications.length - publications.indexOf(p)}</span>
              <time dateTime={p.date}>{shortDate(p.date)}</time>
              {p.test && <a href={`/#${p.test}`}>Try this test yourself</a>}
              {p.artifacts
                .filter((a) => !a.href.startsWith('/'))
                .map((a) => (
                  <a key={a.href} href={a.href}>
                    {a.label}
                  </a>
                ))}
            </p>
            {cite && (
              <details>
                <summary aria-label={`BibTeX for ${p.title}`}>Cite this note</summary>
                <pre>{p.bibtex}</pre>
              </details>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
