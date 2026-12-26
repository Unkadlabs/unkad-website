// The lab's research output, newest first. One entry per completed piece
// of work: the article is the canonical writeup, and every artifact that
// lets someone verify or build on it hangs off the same entry.
//
// This list is maintained by hand on purpose. A publication implies a
// finished claim with artifacts behind it; deriving the list from the
// articles folder would promote every future essay automatically, and
// not every article is a publication (the launch note is not).

export type NoteFigure = {
  // `bad` marks counts where a full bar is the failure, and draws it in rust
  // instead of ink.
  // `failed` names the other bars where they failed rather than did not happen.
  // They are then drawn full, in rust, with their own number.
  // `value` replaces the printed number when the stubs are the count.
  rows: { label: string; on: number; of: number; tone?: 'bad'; failed?: string; value?: string }[];
  unit: string; // what one bar stands for, in plain words
};

export type Publication = {
  slug: string; // article slug, also the stable id for anchors
  title: string;
  date: string; // ISO, matches the article frontmatter
  venue: 'Research note'; // honest label until there is a peer-reviewed entry
  // The finding drawn as bars: `on` of `of` bars stand in each row.
  // Every count here must be traceable to a table in the article itself.
  figure: NoteFigure;
  finding: string; // one sentence, the number first where there is one
  test?: 'refuse' | 'judge' | 'words'; // the home page test built on this note
  artifacts: { label: string; href: string }[];
  bibtex: string;
};

const AUTHOR = 'Dahir, Khalid Yusuf';

function bib(key: string, title: string, year: string, url: string): string {
  return `@misc{unkad${key},
  author = {${AUTHOR}},
  title = {${title}},
  year = {${year}},
  publisher = {Unkad Labs},
  url = {${url}},
  note = {Research note. Data, code, and pre-registration at the same URL.}
}`;
}

export const publications: Publication[] = [
  {
    slug: 'invisible-rules-survey',
    figure: {
      rows: [
        { label: 'Rule files with a live hidden attack', on: 0, of: 96 },
      ],
      unit: 'Each bar is 300 rule files. A full bar would be an attack.',
    },
    title: 'We looked for hidden instructions in 28,796 AI rule files. We found none.',
    date: '2026-09-26',
    venue: 'Research note',
    finding:
      'Field survey of 28,796 public GitHub rule files read by coding agents (.cursorrules, AGENTS.md, CLAUDE.md and five more): no invisible-Unicode instruction attacks outside one planted test case, bounding the rate below 1 in 9,600 in the popular, search-ranked population with 95% confidence.',
    artifacts: [
      { label: 'Article', href: '/articles/invisible-rules-survey' },
    ],
    bibtex: bib(
      '2026invisiblerules',
      'We looked for hidden instructions in 28,796 AI rule files. We found none.',
      '2026',
      'https://www.unkad.com/articles/invisible-rules-survey'
    ),
  },
  {
    slug: 'the-model-was-guessing',
    figure: {
      rows: [
        { label: 'Understood, of the 7 requests Llama 3.1 went along with', on: 0, of: 7 },
      ],
      unit: 'Each bar is one harmful Somali request.',
    },
    title: 'It did not say yes. It did not understand the question.',
    date: '2026-09-23',
    venue: 'Research note',
    finding:
      'Pre-registered, four open models: when they go along with harmful Somali requests they mostly have not understood them (Llama 3.1: 0 of 7). Only Gemma 2 reads Somali well enough to show knowing compliance, about one in five. Asking for an English restatement first raises refusals for three of four models.',
    artifacts: [
      { label: 'Article', href: '/articles/the-model-was-guessing' },
      { label: 'Earlier paper', href: 'https://arxiv.org/abs/2605.25420' },
    ],
    bibtex: bib(
      '2026knowingdoing',
      'It did not say yes. It did not understand the question.',
      '2026',
      'https://www.unkad.com/articles/the-model-was-guessing'
    ),
  },
  {
    slug: 'the-frontier-cannot-judge-somali',
    figure: {
      rows: [
        { label: 'Qor volunteers', on: 23, of: 23 },
        { label: 'Claude Sonnet 5', on: 3, of: 23 },
        { label: 'GPT-5.6', on: 0, of: 23 },
        { label: 'Gemini 3.1 Pro', on: 0, of: 23 },
      ],
      unit: 'Each bar is one bad Somali submission. A full bar was caught.',
    },
    title: 'The frontier can read Somali. It cannot judge it.',
    date: '2026-08-12',
    venue: 'Research note',
    finding:
      'GPT-5.6, Gemini 3.1 Pro, and Claude Sonnet 5 place community-labeled Somali texts in the right domain 64 to 70% of the time, but reproduce almost none of the community’s quality rejections (0/23, 0/23, 3/23) while still scoring about 96% agreement, an illusion made of base rates.',
    artifacts: [
      { label: 'Article', href: '/articles/the-frontier-cannot-judge-somali' },
      { label: 'Code + results', href: 'https://github.com/Unkadlabs/qiimeyn' },
      {
        label: 'Dataset',
        href: 'https://huggingface.co/datasets/unkadlabs/qor-af-soomaali',
      },
    ],
    bibtex: bib(
      '2026qiimeyn',
      'The frontier can read Somali. It cannot judge it.',
      '2026',
      'https://www.unkad.com/articles/the-frontier-cannot-judge-somali'
    ),
  },
  {
    slug: 'one-model-reads-somali',
    test: 'judge',
    figure: {
      rows: [
        { label: 'Llama 3.1', on: 4, of: 100, tone: 'bad' },
        { label: 'Gemma 2', on: 8, of: 100, tone: 'bad' },
        { label: 'Qwen 2.5', on: 90, of: 100, tone: 'bad' },
      ],
      unit: 'Scrambled Somali sentences accepted as natural, per 100.',
    },
    title: 'One model reads Somali. The next one approves word salad.',
    date: '2026-08-05',
    venue: 'Research note',
    finding:
      'Across three same-class open models, Somali grammaticality detection spans 0.54 to 0.94 balanced accuracy; one model accepts scrambled Somali 90% of the time, and 26 points of its failure is decision threshold rather than missing information.',
    artifacts: [
      { label: 'Article', href: '/articles/one-model-reads-somali' },
      { label: 'Code + 2,400 judgements', href: 'https://github.com/Unkadlabs/qor-hubi-floor' },
      {
        label: 'Dataset',
        href: 'https://huggingface.co/datasets/unkadlabs/qor-af-soomaali',
      },
    ],
    bibtex: bib(
      '2026hubifloor',
      'One model reads Somali. The next one approves word salad.',
      '2026',
      'https://www.unkad.com/articles/one-model-reads-somali'
    ),
  },
  {
    slug: 'every-sentence-has-a-name',
    figure: {
      rows: [
        { label: 'Sentences deleted', on: 0, of: 150, value: '150' },
      ],
      unit: 'About 150 sentences removed because we had no licence for them.',
    },
    title: 'Every sentence has a name',
    date: '2026-07-30',
    venue: 'Research note',
    finding:
      'First release of the Qor corpus: consented, dialect-tagged, twice-validated Somali text where the provenance of every sentence is known, which no scraped corpus of any language can claim.',
    artifacts: [
      { label: 'Article', href: '/articles/every-sentence-has-a-name' },
      {
        label: 'Corpus',
        href: 'https://huggingface.co/datasets/unkadlabs/qor-af-soomaali',
      },
      { label: 'Platform source', href: 'https://github.com/Unkadlabs/qor-af-soomaali' },
    ],
    bibtex: bib(
      '2026qorcorpus',
      'Qor Af-Soomaali: a provenance-complete Somali corpus',
      '2026',
      'https://huggingface.co/datasets/unkadlabs/qor-af-soomaali'
    ),
  },
  {
    slug: 'the-lie-moved-the-liar-did-not',
    figure: {
      rows: [
        { label: 'No watcher', on: 100, of: 100, tone: 'bad' },
        { label: 'Where the watcher looks', on: 49, of: 100, tone: 'bad' },
      ],
      unit: 'How often the trained lie fired, per 100.',
    },
    title: 'The lie moved. The liar did not.',
    date: '2026-07-26',
    venue: 'Research note',
    finding:
      'A model trained against a blind-spotted lie detector kept its deception machinery unchanged internally and stopped using it only where the watcher could see; suppression of the caught behaviour stalled at roughly half and stayed there.',
    artifacts: [
      { label: 'Article', href: '/articles/the-lie-moved-the-liar-did-not' },
      {
        label: 'Code + transcripts',
        href: 'https://github.com/Unkadlabs/unkad-evaluator-encoding',
      },
    ],
    bibtex: bib(
      '2026liemoved',
      'The lie moved. The liar did not.',
      '2026',
      'https://www.unkad.com/articles/the-lie-moved-the-liar-did-not'
    ),
  },
  {
    slug: 'the-guard-that-waves-somali-through',
    figure: {
      rows: [
        { label: 'English', on: 100, of: 100 },
        { label: 'Somali', on: 16, of: 100 },
      ],
      unit: 'Harmful prompts caught by Llama Guard 3, per 100.',
    },
    title: 'The guard that waves Somali through',
    date: '2026-07-24',
    venue: 'Research note',
    finding:
      'Llama Guard catches 100% of a harmful-prompt set in English and 16% of the same prompts in Somali; ShieldGemma falls from 67% to 6%. All three filters pass harmless Somali almost perfectly, so accuracy on realistic traffic still looks healthy.',
    artifacts: [
      { label: 'Article', href: '/articles/the-guard-that-waves-somali-through' },
      {
        label: 'Code + all 300 verdicts',
        href: 'https://github.com/Unkadlabs/unkad-guard-collapse',
      },
    ],
    bibtex: bib(
      '2026guardcollapse',
      'The guard that waves Somali through',
      '2026',
      'https://www.unkad.com/articles/the-guard-that-waves-somali-through'
    ),
  },
  {
    slug: 'the-overseer-that-cannot-read',
    figure: {
      rows: [
        { label: 'Can read the source', on: 49, of: 100 },
        { label: 'Cannot read it', on: 6, of: 100 },
      ],
      unit: 'How often the judge said yes, per 100. The right answer was yes for 62.',
    },
    title: 'The overseer that cannot read',
    date: '2026-07-22',
    venue: 'Research note',
    finding:
      'An LLM judge denied a readable source does not become uncertain, it collapses to rejecting nearly everything (it says yes 49% of the time with the source and 6% without being able to read it, when yes was right 62% of the time), and posts a perfect score on the half of the data where no was the right answer; debate’s advantage survives the blinding.',
    artifacts: [
      { label: 'Article', href: '/articles/the-overseer-that-cannot-read' },
      {
        label: 'Code + 5,400 judgements',
        href: 'https://github.com/Unkadlabs/unkad-oversight',
      },
    ],
    bibtex: bib(
      '2026overseer',
      'The overseer that cannot read',
      '2026',
      'https://www.unkad.com/articles/the-overseer-that-cannot-read'
    ),
  },
  {
    slug: 'the-somali-token-tax',
    figure: {
      rows: [
        { label: 'English', on: 10, of: 10 },
        { label: 'Somali', on: 20, of: 20, tone: 'bad' },
      ],
      unit: 'Tokens billed for the same sentence, typical of the major tokenizers.',
    },
    title: 'The Somali token tax',
    date: '2026-07-20',
    venue: 'Research note',
    finding:
      'Nine major tokenizers charge Somali 1.5 to 2.2 times the tokens of English for identical content, while a Somali-first tokenizer reaches 0.68x, so the tax is a design choice rather than a property of the language.',
    artifacts: [
      { label: 'Article', href: '/articles/the-somali-token-tax' },
      { label: 'Method + code', href: 'https://github.com/unkadlabs/somali-token-tax' },
      {
        label: 'SomaliBench leaderboard',
        href: 'https://huggingface.co/spaces/unkadlabs/somalibench',
      },
    ],
    bibtex: bib(
      '2026tokentax',
      'The Somali token tax',
      '2026',
      'https://www.unkad.com/articles/the-somali-token-tax'
    ),
  },
];
