'use client';

// The corpus against its goal, one mark for one sentence. Close up, every
// sentence we have fills the screen and can be read. Scrolling pulls back until
// all 100,000 are in view and what exists is a dark corner of it. Touching a
// pale mark says which sentence is still unwritten.
//
// Marks are laid out so that the sentences we have form a block with the same
// proportions as the whole field. Pulling back is then only a change of scale.
// The count comes from the platform's public stats API. If that fails, the
// scene falls back to the released count, which is also true.
// Sentences: public/lab/sentences.json, copied from the released Qor corpus.

import { useEffect, useMemo, useRef, useState } from 'react';

type Read = [row: number, text: string];
type Field = {
  w: number; h: number; dpr: number; // canvas size in device pixels
  px: number; py: number; // one mark's cell, seen from furthest away
  cols: number; rows: number; // the whole goal
  c: number; r: number; // the block we have
};

const INK = '#171715';
const STUB = '#aeaa9e'; // a step darker than the page's stubs, which are never this small
const TEAL = '#0f6b5c';
const fmt = (n: number) => n.toLocaleString('en-US');
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// Whole device pixels keep the far view crisp, so not every cell size fits the
// screen. Of the sizes that leave a mark taller than it is wide, take the one
// that fills the most of it.
function layout(w: number, h: number, dpr: number, have: number, goal: number): Field {
  const size = (px: number) => {
    const cols = Math.ceil(w / px);
    const rows = Math.ceil(goal / cols);
    return { px, cols, rows, py: Math.max(2, Math.floor(h / rows)) };
  };
  const fits = [2, 3, 4, 5, 6, 7, 8]
    .map(size)
    .filter((f) => f.rows * f.py <= h && f.py / f.px >= 1.2 && f.py / f.px <= 4);
  const best = fits.sort((a, b) => b.rows * b.py - a.rows * a.py)[0] ?? size(2);
  const c = Math.max(1, Math.round(best.cols * Math.sqrt(have / goal)));
  return { w, h, dpr, ...best, c, r: Math.ceil(have / c) };
}

const closest = (f: Field) => f.w / (f.c * f.px);
const scaleAt = (f: Field, e: number) => Math.pow(closest(f), 1 - e);

function draw(ctx: CanvasRenderingContext2D, f: Field, have: number, e: number, mark: number | null) {
  const s = scaleAt(f, e);
  const cw = f.px * s;
  const ch = f.py * s;
  const x = (col: number) => Math.round(col * cw);
  const y = (row: number) => Math.round(row * ch);
  const bar = Math.max(1, Math.round(cw * 0.62));
  const stub = Math.max(1, Math.round(ch * 0.2));
  const gap = Math.max(1, Math.round(ch * 0.16));
  const cols = Math.min(f.cols, Math.ceil(f.w / cw));
  const rows = Math.min(f.rows, Math.ceil(f.h / ch));
  const bw = x(f.c);
  const bh = y(f.r);

  ctx.clearRect(0, 0, f.w, f.h);
  // The goal: full columns, then everything above each stub wiped away.
  ctx.fillStyle = STUB;
  for (let i = 0; i < cols; i++) ctx.fillRect(x(i), 0, bar, y(rows));
  for (let j = 0; j < rows; j++) ctx.clearRect(0, y(j), f.w, y(j + 1) - y(j) - stub);
  // What we have: the same columns in ink, with a thin gap between rows.
  ctx.clearRect(0, 0, bw, bh);
  ctx.fillStyle = INK;
  for (let i = 0; i < f.c; i++) ctx.fillRect(x(i), 0, bar, bh);
  for (let j = 0; j < Math.min(f.r, rows); j++) ctx.clearRect(0, y(j), bw, gap);
  // The last row is rarely full. Its missing marks go back to stubs.
  const last = have - (f.r - 1) * f.c;
  ctx.clearRect(x(last), y(f.r - 1), bw - x(last), bh - y(f.r - 1));
  ctx.fillStyle = STUB;
  for (let i = last; i < f.c; i++) ctx.fillRect(x(i), bh - stub, bar, stub);

  if (mark === null) return;
  // The visitor's mark, never smaller than a fingertip can find again.
  const [col, row] = cellOf(f, have, mark);
  const mw = Math.max(bar, 11 * f.dpr);
  const mh = Math.max(ch - gap, 38 * f.dpr);
  const left = clamp(x(col) + bar / 2 - mw / 2, 0, f.w - mw);
  const top = clamp(y(row) + ch / 2 - mh / 2, 0, f.h - mh);
  const air = 4 * f.dpr;
  ctx.clearRect(left - air, top - air, mw + 2 * air, mh + 2 * air);
  ctx.fillStyle = TEAL;
  ctx.fillRect(left, top, mw, mh);
}

// Sentences we have fill the block row by row. The unwritten ones are numbered
// across the rest of the field in the same order.
function cellOf(f: Field, have: number, n: number): [number, number] {
  if (n < have) return [n % f.c, Math.floor(n / f.c)];
  const rest = n - have;
  const beside = f.cols - f.c;
  if (rest < beside * f.r) return [f.c + (rest % beside), Math.floor(rest / beside)];
  const below = rest - beside * f.r;
  return [below % f.cols, f.r + Math.floor(below / f.cols)];
}
function markAt(f: Field, have: number, col: number, row: number): number {
  if (row < f.r && col < f.c) return Math.min(have - 1, row * f.c + col);
  if (row < f.r) return have + row * (f.cols - f.c) + (col - f.c);
  return have + f.r * (f.cols - f.c) + (row - f.r) * f.cols + col;
}

export default function CorpusField({
  released,
  version,
  goal = 100000,
}: {
  released: number;
  version: string;
  goal?: number;
}) {
  const [have, setHave] = useState(released);
  const [people, setPeople] = useState<number | null>(null);
  const [reads, setReads] = useState<Read[]>([]);
  const [read, setRead] = useState(0); // which readable sentence is up
  const [empty, setEmpty] = useState<number | null>(null); // an unwritten one, if touched
  const [e, setE] = useState(0); // 0 close, 1 the whole goal

  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState<[number, number, number] | null>(null);

  useEffect(() => {
    fetch('https://qor.unkad.com/api/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !(d.accepted >= released)) return;
        setHave(d.accepted);
        setPeople(d.contributors);
      })
      .catch(() => {});
    fetch('/lab/sentences.json')
      .then((r) => (r.ok ? r.json() : []))
      .then((all: Read[]) => {
        setReads(all);
        // A different sentence greets each visit.
        setRead(Math.floor(Math.random() * all.length));
      })
      .catch(() => {});
  }, [released]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const fit = () => {
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      setSize([Math.round(el.clientWidth * dpr), Math.round(el.clientHeight * dpr), dpr]);
    };
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = track.current;
      if (!el) return;
      const room = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight;
      const p = room > 0 ? -el.getBoundingClientRect().top / room : 0;
      const k = clamp((p - 0.14) / 0.62, 0, 1);
      setE(still.matches ? (k < 0.5 ? 0 : 1) : k * k * (3 - 2 * k));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const field = useMemo(() => (size ? layout(size[0], size[1], size[2], have, goal) : null), [size, have, goal]);
  const far = e > 0.55;
  const missing = far ? empty : null;
  const mark = missing ?? reads[read]?.[0] ?? null;

  useEffect(() => {
    const el = canvas.current;
    if (!el || !field) return;
    if (el.width !== field.w) el.width = field.w;
    if (el.height !== field.h) el.height = field.h;
    const ctx = el.getContext('2d');
    if (ctx) draw(ctx, field, have, e, mark);
  }, [field, have, e, mark]);

  const touch = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    if (!field) return;
    const box = ev.currentTarget.getBoundingClientRect();
    const s = scaleAt(field, e);
    const col = Math.floor(((ev.clientX - box.left) * field.dpr) / (field.px * s));
    const row = Math.floor(((ev.clientY - box.top) * field.dpr) / (field.py * s));
    if (col < 0 || row < 0 || col >= field.cols || row >= field.rows) return;
    const n = markAt(field, have, col, row);
    if (n >= have) {
      if (n < goal) setEmpty(n);
      return;
    }
    setEmpty(null);
    if (!reads.length) return;
    // Not every sentence is offered here, so take the nearest one that is.
    let best = 0;
    let least = Infinity;
    reads.forEach(([at], i) => {
      const [a, b] = cellOf(field, have, at);
      const d = ((a - col) * field.px) ** 2 + ((b - row) * field.py) ** 2;
      if (d < least) [least, best] = [d, i];
    });
    setRead(best);
  };

  const count = Math.round(have * Math.pow(goal / have, e));

  return (
    <section className="field" id="corpus" aria-labelledby="h-corpus">
      <div className="field-track" ref={track}>
      <div className="field-view">
        <div className="container field-top">
          <p className="field-count" aria-hidden="true">
            {fmt(e > 0.995 ? goal : count)}
          </p>
          <div className="say">
            <h2 id="h-corpus" className="field-title">
              {far ? 'Somali sentences is our goal' : 'Somali sentences, every one with an author'}
            </h2>
            <p>
              {far
                ? `The dark corner is the ${fmt(have)} we have. Every pale mark is one nobody has written yet.`
                : `Written by ${people ? `${fmt(people)} people` : 'people'} who agreed to share them, and checked by two other speakers. Touch the marks to read some, or scroll to step back.`}
            </p>
            <p className="actions">
              {far ? (
                <a className="btn" href="https://qor.unkad.com">
                  Write one on Qor
                </a>
              ) : (
                reads.length > 1 && (
                  <button className="link" onClick={() => setRead((read + 1) % reads.length)}>
                    Read another
                  </button>
                )
              )}
            </p>
          </div>
        </div>
        <div className="container field-read" aria-live="polite">
          {missing !== null ? (
            <p>Sentence {fmt(missing + 1)} has not been written yet.</p>
          ) : (
            reads[read] && <p lang="so">{reads[read][1]}</p>
          )}
        </div>
        <canvas ref={canvas} onPointerMove={touch} onPointerDown={touch} aria-hidden="true" />
      </div>
      </div>
      <p className="container method meta">
        One mark is one sentence, to scale. You can read {reads.length || 'some'} of them here, as they
        appear in release {version}. All {fmt(released)} released sentences are in{' '}
        <a href="https://huggingface.co/datasets/unkadlabs/qor-af-soomaali">the open dataset</a>,
        under CC BY-SA 4.0, with{' '}
        <a href="https://huggingface.co/datasets/unkadlabs/qor-af-soomaali/blob/main/CREDITS.md">
          credit to the people who wrote them
        </a>
        .
      </p>
    </section>
  );
}
