import type { Metadata } from 'next';
import Link from 'next/link';
import GuessRefusals from '@/components/lab/GuessRefusals';
import JudgeSomali from '@/components/lab/JudgeSomali';
import WordFamilies from '@/components/lab/WordFamilies';
import CorpusField from '@/components/lab/CorpusField';
import PublicationsList from '@/components/PublicationsList';
import Wall from '@/components/Wall';
import { publications, type NoteFigure } from '@/lib/publications';
import { RELEASES } from '@/lib/release';

export const metadata: Metadata = {
  // Home keeps the full default title from the layout (no template suffix).
  title: { absolute: 'Unkad Labs · Somali language AI and alignment research' },
  description:
    'Unkad Labs is an independent AI research lab measuring whether AI systems are safe in Somali, and building the open data that safety evaluation requires.',
  alternates: { canonical: '/' },
  openGraph: {
    siteName: 'Unkad Labs',
    locale: 'en_US',
    title: 'Unkad Labs',
    description:
      'Measuring whether AI systems are safe in Somali, and building the open data that safety evaluation requires.',
    type: 'website',
    url: '/',
  },
};

const HOME_NOTES = [
  'the-guard-that-waves-somali-through',
  'the-frontier-cannot-judge-somali',
  'one-model-reads-somali',
  'the-model-was-guessing',
];

// Counted in the article: 13 of our 20 pre-registered predictions held.
const PREDICTIONS: NoteFigure = {
  rows: [{ label: 'Held', on: 13, of: 20, failed: 'Failed' }],
  unit: 'Each bar is one prediction, written down before we ran anything.',
};

export default function HomePage() {
  const notes = HOME_NOTES.flatMap((slug) => publications.filter((p) => p.slug === slug));

  return (
    <>
      <section className="scene is-opening" id="refuse">
        <div className="container">
          <h1>Does AI safety survive a change of language?</h1>
          <p className="who">An independent Somali AI research lab</p>
        </div>
        <GuessRefusals />
      </section>

      <section className="scene" id="judge" aria-labelledby="h-judge">
        <JudgeSomali />
      </section>

      <section className="scene" id="words" aria-labelledby="h-words">
        <WordFamilies />
      </section>

      <CorpusField released={RELEASES[0].sentences ?? 0} version={RELEASES[0].version} />

      <section className="act" aria-labelledby="h-findings">
        <h2 id="h-findings" className="container giant">
          What we found in 2026
        </h2>
        <PublicationsList pubs={notes} />
        <p className="container act-foot">
          <Link className="btn" href="/research">
            All {publications.length} research notes
          </Link>
        </p>
      </section>

      <section className="act" aria-labelledby="h-work">
        <h2 id="h-work" className="container giant">
          We write our predictions down first, and publish the ones that fail
        </h2>
        <Wall figure={PREDICTIONS} />
        <div className="container two">
          <p>
            In <Link href="/articles/the-model-was-guessing">our study of what models understood</Link>,
            13 of 20 predictions held and 7 failed, including the main one. Corrections to our own
            numbers stay on the record too.
          </p>
          <p>
            Code and data are on <a href="https://github.com/Unkadlabs">GitHub</a> and{' '}
            <a href="https://huggingface.co/unkadlabs">Hugging Face</a>. We hold back raw model
            answers to harmful requests, and say so.
          </p>
        </div>
      </section>

      <section className="act container" aria-labelledby="h-contact">
        <h2 id="h-contact" className="giant">
          Work with us on AI safety beyond English
        </h2>
        <p className="address">
          <a href="mailto:research@unkad.com">research@unkad.com</a>
        </p>
      </section>
    </>
  );
}
