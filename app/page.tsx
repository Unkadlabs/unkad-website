import type { Metadata } from 'next';
import Link from 'next/link';
import GuessRefusals from '@/components/lab/GuessRefusals';
import JudgeSomali from '@/components/lab/JudgeSomali';
import WordFamilies from '@/components/lab/WordFamilies';
import LiveStats from '@/components/LiveStats';
import { publications } from '@/lib/publications';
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
  'the-model-was-guessing',
  'the-frontier-cannot-judge-somali',
  'the-guard-that-waves-somali-through',
  'one-model-reads-somali',
];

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

      <div className="container">
        <section className="plain" aria-labelledby="h-findings">
          <h2 id="h-findings">What we found in 2026</h2>
          <ul className="index">
            {notes.map((p) => (
              <li key={p.slug}>
                <h3>
                  <Link href={`/articles/${p.slug}`}>{p.title}</Link>
                </h3>
                <p>{p.finding}</p>
              </li>
            ))}
          </ul>
          <p>
            <Link className="btn" href="/research">
              All {publications.length} research notes
            </Link>
          </p>
        </section>

        <section className="plain" aria-labelledby="h-data">
          <h2 id="h-data">A Somali corpus where every sentence has an author</h2>
          <LiveStats />
          <div className="two">
            <p>
              Safety tests are made of language, and very little open Somali text says who wrote it
              or whether they agreed. So we are building it with the people who speak it, on a
              platform called <span lang="so">Qor Af-Soomaali</span>.
            </p>
            <div>
              <p>
                Every sentence comes from a Somali speaker who agreed to share it, and two other
                speakers check it. The latest release, {RELEASES[0].version}, has{' '}
                {RELEASES[0].notes}.
              </p>
              <p className="actions">
                <a className="btn" href="https://qor.unkad.com">
                  Write Somali on Qor
                </a>
                <a href="https://huggingface.co/datasets/unkadlabs/qor-af-soomaali">
                  Download the dataset
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="plain" aria-labelledby="h-work">
          <h2 id="h-work">
            We write our predictions down before we run anything, publish the ones that fail, and
            show the evidence.
          </h2>
          <div className="two">
            <p>
              In <Link href="/articles/the-model-was-guessing">our study of what models understood</Link>
              , 13 of 20 predictions held and 7 failed, including the main one. Corrections to our
              own numbers stay on the record too.
            </p>
            <p>
              Code and data are on <a href="https://github.com/Unkadlabs">GitHub</a> and{' '}
              <a href="https://huggingface.co/unkadlabs">Hugging Face</a>. We hold back raw model
              answers to harmful requests, and say so.
            </p>
          </div>
        </section>

        <section className="plain" aria-labelledby="h-contact">
          <h2 id="h-contact">Work with us on AI safety beyond English</h2>
          <p className="address">
            <a href="mailto:research@unkad.com">research@unkad.com</a>
          </p>
        </section>
      </div>
    </>
  );
}
