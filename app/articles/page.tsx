import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllArticles, shortDate } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Articles',
  description:
    'Writing from Unkad Labs on Somali language AI, alignment, and building open research infrastructure. Research notes with their evidence attached; failed predictions stay published.',
  alternates: { canonical: '/articles' },
  openGraph: {
    siteName: 'Unkad Labs',
    locale: 'en_US',
    title: 'Articles · Unkad Labs',
    description: 'Writing from Unkad Labs on Somali language AI and alignment research.',
    type: 'website',
    url: '/articles',
  },
};

// The first sentence of the description serves as the dek: enough context
// to choose what to read without repeating the whole standfirst.
function dek(description: string): string {
  const i = description.indexOf('. ');
  return i > 40 ? description.slice(0, i + 1) : description;
}

export default function ArticlesIndexPage() {
  const articles = getAllArticles();

  return (
    <div className="container">
      <section className="page-open">
        <h1>Articles</h1>
        <div className="prose">
          <p>
            Research notes with their evidence attached, and the occasional piece about
            building the lab itself. Failed predictions stay published.
          </p>
        </div>
      </section>

      <section className="wide" aria-label="All articles">
        <ul className="article-list">
          {articles.map((article) => (
            <li key={article.slug}>
              <time dateTime={article.date}>{shortDate(article.date)}</time>
              <div>
                <h2>
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h2>
                <p>{dek(article.description)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="meta">
          The <Link href="/research">research page</Link> has the same notes with their figures,
          data and citations.
        </p>
      </section>
    </div>
  );
}
