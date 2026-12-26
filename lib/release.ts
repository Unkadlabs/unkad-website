// The single source of truth for dataset release facts shown on the site.
// Update this file when a release ships; the Qor page table and the live
// ledgers on Home and Qor all read from here (audit P0.7: static metadata
// and live UI must not disagree).

export const CURRENT_RELEASE = 'v0.4.0';

export type Release = {
  version: string;
  date: string; // ISO
  records: number; // verified records in the release
  sentences?: number; // verified sentences, where the release counted them
  notes: string;
};

export const RELEASES: Release[] = [
  { version: 'v0.4.0', date: '2026-09-20', records: 489, sentences: 3629, notes: '3,629 verified sentences' },
  { version: 'v0.3.1', date: '2026-08-31', records: 392, sentences: 3129, notes: '3,129 verified sentences' },
  { version: 'v0.3.0', date: '2026-08-31', records: 350, sentences: 2838, notes: '2,838 verified sentences' },
  { version: 'v0.2.1', date: '2026-08-09', records: 268, sentences: 2282, notes: '2,282 verified sentences' },
  { version: 'v0.2.0', date: '2026-08-04', records: 235, notes: '' },
  { version: 'v0.1.2', date: '2026-07-30', records: 124, notes: '' },
  { version: 'v0.1.1', date: '2026-07-30', records: 124, notes: '' },
  { version: 'v0.1.0', date: '2026-07-30', records: 124, notes: 'First public release' },
];
