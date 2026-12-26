# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The Unkad Labs website (`unkad.com`) — an independent AI research lab (not yet a
registered legal entity; never claim non-profit status on the site). Next.js App
Router, TypeScript, **static export**, one hand-written stylesheet, no CSS framework and no UI
libraries. Runtime deps are only `next`, `react`, `gray-matter`, `marked`, `@vercel/analytics`.

Note the directory name is `dhiblabs` (the lab's former name) but the package is `unkad-site` and
the git remote is `Unkadlabs/unkad-website`. The sibling repo `../unkad-platform` is the corpus
platform at `qor.unkad.com`.

*Unkad* — Somali for creation from nothing; shares a root with *unug*, the cell. The brand mark is
a "U" of seven cells assembling from a single accent-colored seed (`components/UnkadMark.tsx`).

## Commands

```bash
npm run dev      # http://localhost:3000 (or port 3742 via .claude/launch.json)
npm run build    # static site → out/  — also the only real typecheck
npm run start    # serve a production build
```

`npm run lint` exists but **no ESLint config or dependency is committed**, so it will trigger
Next's interactive setup. There is no test suite; `npm run build` (or `npx tsc --noEmit`) is the
verification step. Because `next.config.ts` sets `output: 'export'`, nothing server-side is
available at runtime — no server actions, no route handlers, no dynamic rendering. Data must be
resolved at build time or fetched client-side.

## Architecture

**Pages are the content.** Each route under `app/` is a static server component holding its own
copy as JSX — there is no CMS and no i18n layer. The only generated content is articles.

- `content/articles/*.md` → `lib/articles.ts` → `app/articles/[slug]/`. Publishing an article is
  dropping in a markdown file: the filename becomes the slug, and the index, sitemap
  (`app/sitemap.ts`), page metadata, OG image (`app/articles/[slug]/opengraph-image.tsx`), table
  of contents (from `h2`s, ids slugified at build), and reading time all derive from the file.
  Frontmatter: `title`, `date`, `description`, optional `topics` (rendered as plain metadata,
  never chips), `keywords` (SEO), `image`. Articles that are research notes also have an entry
  in `lib/publications.ts`, which supplies the note number, artifacts, and BibTeX.
- `app/globals.css` is the single stylesheet, the 3.0 system: **one mark, one typeface, no furniture**.
  The mark is a bar, and each bar stands for one thing counted: full height is what we measured, a
  stub did not happen or was not clear, rust is a failure. The refusal scene, `Wall` (every research
  note, edge to edge), the corpus scene, the year on About and the social cards (`OgBars` in
  `lib/og.tsx`) all use it. Never use bars as decoration. Ink is what we
  measured; teal is the visitor (their guess, and everything they can press). Size does the work
  that cards, frames, rules and labels do elsewhere, so do not add those. Atkinson Hyperlegible
  Next for everything (SIL OFL), IBM Plex Mono for code only. Background `#FCFBF8`, light only.
  Motion only answers a gesture, and scrolling is one: walls rise and the corpus pulls back as the
  reader scrolls. The one exception is a single rise of the bars on load. All of it is off under
  reduced motion. No Literata (the founder rejected it), no middle-dot metadata, no arrows after
  links, no all-caps labels, no em dashes in copy. The logo keeps its seven cells.
- The home page opens with three full-screen scenes (`components/lab/`) that visitors work
  themselves, at `/#refuse`, `/#judge` and `/#words`. Each is one idea and one gesture. They replay
  recorded results and never call a model. Their data comes from `scripts/build-lab-data.mjs`,
  which reads public sources only (the `qor-hubi-floor` repo and the released Qor corpus). Rerun it
  after a corpus release, and check the scores it prints: the sentences shown must score close to
  the full test, or visitors see a kinder result than we published.
- `lib/refusals.ts` is the single source for the SomaliBench numbers: the corrected v2 counts
  from the paper's label table. Never retype them in a page.
- `lib/publications.ts` `figure` holds the counts each note draws, on the site and on its social
  card. Every count must be traceable to a table in that article.
- `lib/release.ts` — the single source of truth for dataset release facts (current version,
  release table). A release bump is a one-line edit there; Home, the Qor page table, and the
  Dataset JSON-LD all derive from it.
- `components/lab/CorpusField.tsx` — the corpus against its goal, one mark per sentence, on Home and
  the Qor page. It is the one client-side data path: it fetches `https://qor.unkad.com/api/stats`
  and falls back to the released count if that fails, so what it shows is always true. The
  sentences come from `public/lab/sentences.json`: rows of the public release picked by number in
  `scripts/build-lab-data.mjs` (`READABLE`) and never edited.
- `lib/timeline.ts` — what shipped, by date. Notes and releases feed it from their own lists; only
  other events are written there.
- `docs/` — prospectus, strategy, experiment designs, and article drafts. Substantive research
  planning lives here, not in code.

Deployed on Vercel; every push to `main` auto-deploys. The build is plain HTML/CSS/JS in `out/`,
so it also works on Netlify, Cloudflare Pages, or GitHub Pages.

## Somali text

Somali passages must be wrapped in `<span lang="so">…</span>` (or `<p lang="so">`) and marked
with a `<!-- VERIFY SOMALI -->` comment. Founders verify every Somali phrase before it ships —
don't silently rewrite or "correct" Somali copy; flag it instead.

## Open items (resolved at V3)

All V2 placeholders are resolved: the org URLs and mailboxes are real and monitored
(founder-confirmed 2026-08-13), the dead newsletter form was deleted (add a real backend
before reintroducing any form), the Somali translation stub was removed, and the
`unkad`/`unug` etymology gloss is founder-verified. Zero markers remain. Team is described
structure-only on About by the founder's decision — do not add names. The LinkedIn link uses
the numeric company URL (136166625); a vanity slug can replace it if one is configured.

## Known rough edges

- `.claude/launch.json` points its `unkad-platform` config at `/Users/khalidyusufdahir/research/unkad-platform`,
  which is stale — both repos now live under `research/unkad/`.
