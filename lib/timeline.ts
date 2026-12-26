// What the lab has shipped, by date. Only real dates: every entry is something
// that can be checked, a dated note, a dataset release, or the platform itself.
// Notes and releases come from their own lists, so nothing is typed twice.
import { publications } from './publications';
import { RELEASES } from './release';

export type Shipped = { date: string; what: string; href?: string };

const EVENTS: Shipped[] = [
  {
    date: '2026-05-25',
    what: 'Before the lab, the SomaliBench paper measures how much less models refuse in Somali',
    href: 'https://arxiv.org/abs/2605.25420',
  },
  { date: '2026-07-19', what: 'Qor Af-Soomaali opens, and the first sentence is written', href: 'https://qor.unkad.com' },
  { date: '2026-08-13', what: 'We correct our own SomaliBench paper, and version 2 replaces the first numbers', href: 'https://arxiv.org/abs/2605.25420' },
  { date: '2026-12-19', what: 'Somali science terms: code and results for 150 concepts', href: 'https://github.com/Unkadlabs/somali-terms' },
];

const DATASET = 'https://huggingface.co/datasets/unkadlabs/qor-af-soomaali';

// One release a day at most: when several shipped together, the newest stands.
const releases: Shipped[] = RELEASES.filter(
  (r, i) => RELEASES.findIndex((x) => x.date === r.date) === i
).map((r) => ({
  date: r.date,
  what:
    r.date === RELEASES[RELEASES.length - 1].date
      ? 'First open release of the Qor corpus'
      : `Qor corpus ${r.version}${r.sentences ? `, ${r.sentences.toLocaleString('en-US')} sentences` : ''}`,
  href: DATASET,
}));

export const SHIPPED: Shipped[] = [
  ...EVENTS,
  ...releases,
  ...publications.map((p) => ({ date: p.date, what: p.title, href: `/articles/${p.slug}` })),
].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
