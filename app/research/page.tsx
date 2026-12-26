import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';
import PublicationsList from '@/components/PublicationsList';
import { publications } from '@/lib/publications';

export const metadata: Metadata = {
  // The title carries the search phrases this page is the natural home for.
  // "Research" alone told search engines nothing about what kind.
  title: 'AI alignment and scalable oversight research for Somali',
  description:
    'Safety and alignment research for Somali and other low-resource languages: nine published research notes with open code and data, refusal evaluations, guard-model failures, LLM judge collapse, and the evaluation infrastructure underneath.',
  alternates: { canonical: '/research' },
  openGraph: {
    siteName: 'Unkad Labs',
    locale: 'en_US',
    title: 'Research · Unkad Labs',
    description:
      'Nine research notes with open code and data: refusal gaps, guard-model failures, judge collapse, frontier evaluation, and grammaticality evaluation for Somali.',
    type: 'website',
    url: '/research',
  },
};

// The active research programs. Each answers: question, current experiment,
// latest output, next uncertainty. Vertical records, not cards.
const PROGRAMS = [
  {
    name: 'Refusal and safety evaluation',
    question: 'Do models refuse the same harmful requests in Somali that they refuse in English?',
    now: 'SomaliBench puts identical harmful requests to models in both languages, with the Somali checked by a native speaker, and publishes the refusal gap per model on a live leaderboard.',
    latest: 'All four models refuse less in Somali. Llama 3.1 falls from 100 of 100 to 7, Aya 23 from 83 to 5.',
    next: 'A low refusal rate does not always mean fluent harmful compliance; some Somali failures surface as incoherent output. Separating genuine compliance from low-quality generation is the central task for the next version.',
    link: {
      label: 'SomaliBench leaderboard',
      href: 'https://huggingface.co/spaces/unkadlabs/somalibench',
    },
  },
  {
    name: 'Oversight under language and access limits',
    question:
      'What happens to AI judges, guards, and overseers when the content they must judge is in a language they barely know?',
    now: 'A series of evaluations of guard models, LLM judges, and frontier models on community-labeled Somali, each with the raw judgments published.',
    latest:
      'The weakest guard catches 6% of harmful Somali while passing harmless Somali almost perfectly; frontier models reproduce almost none of a community’s quality rejections.',
    next: 'Whether a longer rubric with worked examples can recover any of the judgment gap, and whether the collapse tracks training-data volume across a ladder of languages.',
    link: {
      label: 'Latest note',
      href: '/articles/the-frontier-cannot-judge-somali',
    },
  },
  {
    name: 'Data and representation for low-resource languages',
    question:
      'Which properties of Somali text data (quantity, provenance, tokenization, dialect coverage) limit safety evaluation?',
    now: 'Building the Qor corpus with per-sentence provenance, measuring tokenizer treatment of Somali, and recording each contributor\u2019s own spoken variety.',
    latest:
      'Nine major tokenizers charge Somali 1.5 to 2.2 times the tokens of English for identical content; a Somali-first tokenizer reaches 0.68.',
    next: 'Whether tokenizer fragmentation contributes independently to the refusal gap, or both are symptoms of data scarcity. A separate limitation we have measured in our own corpus: Maay speakers write in standard Somali orthography, because the Maay writing system is recent and few speakers have been taught it, so dialect-disaggregated evaluation is not yet possible from text alone.',
    link: { label: 'Method and code', href: 'https://github.com/Unkadlabs/somali-token-tax' },
  },
];

export default function ResearchPage() {
  return (
    <>
      <section className="container page-open">
        <h1>We measure what AI does in Somali</h1>
        <div className="prose">
          <p>
            Safety behaviour in a language model is learned, not installed. A model refuses
            harmful requests because it was trained on examples of refusal, and those examples
            are overwhelmingly English. What happens in the remaining thousands of languages is not a design decision. It is whatever generalisation happens to produce, and nobody had measured it for Somali. We measure it, because Somali is our language
            and because it is a useful hard case: little data, genuine dialect variation, an
            enormous oral tradition, and a writing system standardised only in 1972. Methods
            that hold up here have a reasonable chance of holding up elsewhere.
          </p>
        </div>
      </section>

      <section className="act" aria-labelledby="h-pubs">
        <h2 id="h-pubs" className="container giant">
          {publications.length} research notes, each drawn from its own data
        </h2>
        <p className="container meta">
          None of these notes is peer reviewed yet, and each one says so.
        </p>
        <PublicationsList pubs={publications} full />
      </section>

      <div className="container">
      <Section id="h-agenda" title="Research agenda">
        {PROGRAMS.map((prog) => (
          <article className="program" key={prog.name}>
            <h3>{prog.name}</h3>
            <p className="program-question">{prog.question}</p>
            <dl className="rows">
              <div>
                <dt>What we are doing</dt>
                <dd>{prog.now}</dd>
              </div>
              <div>
                <dt>Latest result</dt>
                <dd>{prog.latest}</dd>
              </div>
              <div>
                <dt>Still unknown</dt>
                <dd>{prog.next}</dd>
              </div>
            </dl>
            <p>
              {prog.link.href.startsWith('/') ? (
                <Link href={prog.link.href}>{prog.link.label}</Link>
              ) : (
                <a href={prog.link.href}>{prog.link.label}</a>
              )}
            </p>
          </article>
        ))}
      </Section>

      <Section id="h-standards" title="Research standards">
        <div className="prose">
          <ol>
            <li>
              Predictions are registered in writing before experiments run; amendments are
              dated and state exactly what had been seen when each change was made.
            </li>
            <li>
              Failed predictions are published as failed. Two of three failed in{' '}
              <Link href="/articles/one-model-reads-somali">the grammaticality note</Link>, one
              experiment is a published null, and one piece documents a confound we found in
              our own earlier work.
            </li>
            <li>
              Everything ships with its evidence: raw judgments, pre-registrations, and
              analysis code live in each repository, and the corpus carries per-sentence
              provenance.
            </li>
            <li>Limitations are stated adjacent to findings, not in a separate section.</li>
            <li>
              Contributors consent explicitly and choose how they are credited; nobody&rsquo;s
              words enter a dataset without their knowledge.
            </li>
          </ol>
        </div>
      </Section>

      <Section id="h-infra" title="Infrastructure">
        <dl className="rows">
          <div>
<dt>
              <a href="https://qor.unkad.com">Qor Af-Soomaali</a>
            </dt>
<dd>
              Community platform for building consented, speaker-attributed Somali text with
              two-tier validation. Evaluation sets have to be built out of language; this is
              where the language comes from.
            </dd>
</div>
          <div>
<dt>
              <a href="https://huggingface.co/spaces/unkadlabs/somalibench">SomaliBench</a>
            </dt>
<dd>
              Live leaderboard publishing English-versus-Somali refusal rates for open-weight
              models, limitations stated alongside.
            </dd>
</div>
          <div>
<dt>
              <a href="https://github.com/Unkadlabs/awesome-somali-nlp">awesome-somali-nlp</a>
            </dt>
<dd>
              An index of what exists for Somali NLP and an honest account of what does not.
            </dd>
</div>
          <div>
            <dt>
              <a href="https://github.com/Unkadlabs/somali-terms">somali-terms</a>
            </dt>
            <dd>
              Which Somali words two Claude models give for 150 science concepts, checked against
              a dictionary and four text collections. Code and results, with limits stated.
            </dd>
          </div>
          <div>
<dt>
              <a href="https://huggingface.co/unkadlabs">Hugging Face</a>
            </dt>
<dd>Datasets and benchmarks, released under open licences.</dd>
</div>
        </dl>
      </Section>
      </div>
    </>
  );
}
