import Link from 'next/link';
import Wall from './Wall';
import { shortDate } from '@/lib/articles';
import { publications, type Publication } from '@/lib/publications';

// One screen per research note: the title, the finding drawn edge to edge, then
// the words. `full` adds the evidence links and BibTeX, which only the research
// page needs; without it the wall is lower and the note is a way in.

export default function PublicationsList({
  pubs,
  full = false,
}: {
  pubs: Publication[];
  full?: boolean;
}) {
  return (
    <>
      {pubs.map((p) => (
        <article className={full ? 'finding' : 'finding is-low'} key={p.slug} id={p.slug}>
          <h3 className="container">
            <Link href={`/articles/${p.slug}`}>{p.title}</Link>
          </h3>
          <Wall figure={p.figure} low={!full} />
          <div className="container finding-foot">
            <p>{p.finding}</p>
            {full && (
              <div>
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
                <details>
                  <summary aria-label={`BibTeX for ${p.title}`}>Cite this note</summary>
                  <pre>{p.bibtex}</pre>
                </details>
              </div>
            )}
          </div>
        </article>
      ))}
    </>
  );
}
