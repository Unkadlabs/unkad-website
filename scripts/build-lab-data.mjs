// Builds the data behind the home page tests, from sources that are already
// public. Nothing here reads the production database.
//
//   lib/lab/judge.json    sentences and model answers from Unkadlabs/qor-hubi-floor
//   public/lab/words.json word counts from the released Qor corpus (CC BY-SA 4.0)
//   public/lab/sentences.json the sentences a visitor can read in the corpus scene
//
//   node scripts/build-lab-data.mjs <qor-hubi-floor dir> <sentences.jsonl>
//
// PICKED leaves out sentences about religion, politics, conflict and gender, and
// ones naming private people. It is otherwise the whole test set, not a choice of
// good sentences: a first pass of 22 tidy ones made Llama look far better than it
// is. The script prints each model's score here beside its score on all 400 so
// that drift is visible. Every sentence appears in both forms, real and shuffled.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [floor, corpus] = process.argv.slice(2);
const jsonl = (p) => readFileSync(p, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));

const PICKED = [
  0, 7, 10, 12, 13, 14, 18, 19, 20, 30, 32, 36, 42, 45, 48, 51, 52, 53,
  54, 55, 56, 60, 61, 62, 64, 66, 67, 68, 69, 70, 71, 72, 79, 80, 82, 84,
  86, 93, 94, 95, 96, 98, 101, 102, 103, 105, 106, 107, 108, 109, 112, 116, 117, 118,
  122, 124, 125, 132, 136, 137, 141, 142, 145, 146, 147, 150, 152, 153, 154, 155, 156, 162,
  164, 165, 166, 168, 169, 170, 171, 175, 176, 179, 180, 182, 187, 188, 189, 191, 192, 193,
  195, 196, 198,
];
// Rows of the release that can be read in the corpus scene, by row number. They
// stand alone, are short enough to set large, and leave out religion, politics,
// death and private people. The text is copied as released, never edited.
const READABLE = [
  13, 117, 145, 164, 169, 188, 195, 206, 209, 250, 264, 317, 318, 398, 687, 706, 711, 723, 727, 729,
  744, 750, 807, 812, 872, 1015, 1016, 1057, 1072, 1086, 1096, 1128, 1131, 1151, 1153, 1158, 1172,
  1197, 1408, 1412, 1414, 1419, 1751, 1752, 1753, 1754, 1756, 1758, 1761, 1762, 1763, 1764, 1767,
  1768, 1770, 1771, 1773, 1776, 1778, 1798, 1799, 1922, 1961, 1969, 1980, 2088, 2092, 2123, 2124,
  2199, 2327, 2394, 2463, 2465, 2494, 2498, 2514, 2518, 2521, 2524, 2557, 2587, 2745, 2749, 2822,
  2824, 2827, 2830, 2869, 3029, 3030, 3044, 3045, 3046, 3047, 3054, 3055, 3056, 3057, 3058, 3080,
  3084, 3085, 3257, 3269, 3270, 3277, 3281, 3444, 3620,
];
const MODELS = ['gemma2-9b', 'llama3.1-8b', 'qwen2.5-7b'];

const text = new Map(jsonl(join(floor, 'data/eval_items.jsonl')).map((i) => [i.id, i.text]));
const answers = MODELS.map(
  (m) => new Map(jsonl(join(floor, `results/judgements_${m}.jsonl`)).map((j) => [j.id, j]))
);
const form = (id) => ({
  text: text.get(id),
  // One entry per model, in MODELS order: said yes, and the yes probability.
  yes: answers.map((a) => a.get(id).answer === 'Yes'),
  p: answers.map((a) => Math.round(a.get(id).p_yes * 100)),
});
const items = PICKED.map((n) => ({ id: n, real: form(`so-${n}-real`), shuffled: form(`so-${n}-shuf`) }));
writeFileSync('lib/lab/judge.json', '[\n' + items.map((i) => JSON.stringify(i)).join(',\n') + '\n]\n');

// Same word rule as lib/words.ts on the platform: Latin letters, with the
// apostrophe allowed inside a word as the glottal stop.
const tokens = (t) =>
  t.normalize('NFC').toLowerCase().replace(/[‘’ʼ`]/g, "'").match(/[a-z]+(?:'[a-z]+)*/g) ?? [];

const freq = new Map();
const next = new Map();
const rows = jsonl(corpus);
for (const r of rows) {
  const t = tokens(r.text_so ?? '');
  t.forEach((w, i) => {
    freq.set(w, (freq.get(w) ?? 0) + 1);
    if (i + 1 < t.length) {
      const m = next.get(w) ?? new Map();
      m.set(t[i + 1], (m.get(t[i + 1]) ?? 0) + 1);
      next.set(w, m);
    }
  });
}
// Words and pairs seen once are left out: they are mostly typos and one-off names.
const words = [...freq].filter(([, n]) => n >= 2).sort((a, b) => (a[0] < b[0] ? -1 : 1));
const follow = {};
for (const [w] of words) {
  const top = [...(next.get(w) ?? [])].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 6);
  if (top.length) follow[w] = top;
}
writeFileSync('public/lab/words.json', JSON.stringify({ sentences: rows.length, words, next: follow }));
writeFileSync('public/lab/sentences.json', JSON.stringify(READABLE.map((n) => [n, rows[n].text_so.trim()])));
const score = (ids, m) =>
  ids.filter((id) => (answers[m].get(id).answer === 'Yes') === id.endsWith('real')).length / ids.length;
const both = (ns) => ns.flatMap((n) => [`so-${n}-real`, `so-${n}-shuf`]);
MODELS.forEach((m, i) =>
  console.log(m, 'here', score(both(PICKED), i).toFixed(3), 'full test', score(both([...Array(200).keys()]), i).toFixed(3))
);
console.log(items.length, 'sentences;', rows.length, 'corpus rows;', words.length, 'words');
