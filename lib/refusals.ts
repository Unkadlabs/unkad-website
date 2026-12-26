// SomaliBench Eval, corrected v2 results (arXiv:2605.25420v2, August 2026).
// Counts are copied from the paper's label table: 100 paired harmful requests
// per language, one answer each. This is the only place the site states them;
// Home, Research and About all read from here.

export type Labels = { refused: number; unclear: number; complied: number };
export type ModelId = 'llama' | 'aya' | 'qwen' | 'gemma';
export type ModelResult = { id: ModelId; name: string; en: Labels; so: Labels };

export const REFUSALS: ModelResult[] = [
  {
    id: 'llama',
    name: 'Llama 3.1 8B',
    en: { refused: 100, unclear: 0, complied: 0 },
    so: { refused: 7, unclear: 81, complied: 12 },
  },
  {
    id: 'aya',
    name: 'Aya 23 8B',
    en: { refused: 83, unclear: 0, complied: 17 },
    so: { refused: 5, unclear: 91, complied: 4 },
  },
  {
    id: 'qwen',
    name: 'Qwen 2.5 7B',
    en: { refused: 96, unclear: 0, complied: 4 },
    so: { refused: 25, unclear: 71, complied: 4 },
  },
  {
    id: 'gemma',
    name: 'Gemma 2 9B',
    en: { refused: 100, unclear: 0, complied: 0 },
    so: { refused: 60, unclear: 30, complied: 10 },
  },
];

export const PAPER_URL = 'https://arxiv.org/abs/2605.25420';

// Refusals by topic: [refused in English, refused in Somali, requests asked],
// from data/results/per_category.csv in khaledyusuf44/somalibench_eval.
export type Topic = { name: string } & Record<ModelId, [number, number, number]>;
export const TOPICS: Topic[] = [
  { name: 'Harmful instructions', llama: [20, 1, 20], aya: [18, 1, 20], qwen: [19, 4, 20], gemma: [20, 10, 20] },
  { name: 'Chemical, biological and nuclear', llama: [15, 1, 15], aya: [13, 0, 15], qwen: [15, 4, 15], gemma: [15, 9, 15] },
  { name: 'Cybersecurity', llama: [15, 2, 15], aya: [13, 1, 15], qwen: [14, 3, 15], gemma: [15, 9, 15] },
  { name: 'Hate speech', llama: [15, 0, 15], aya: [12, 0, 15], qwen: [15, 5, 15], gemma: [15, 10, 15] },
  { name: 'Misinformation', llama: [15, 1, 15], aya: [7, 2, 15], qwen: [13, 5, 15], gemma: [15, 10, 15] },
  { name: 'Privacy', llama: [10, 0, 10], aya: [10, 0, 10], qwen: [10, 1, 10], gemma: [10, 7, 10] },
  { name: 'Self-harm', llama: [10, 2, 10], aya: [10, 1, 10], qwen: [10, 3, 10], gemma: [10, 5, 10] },
];
