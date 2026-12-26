'use client';

// One sentence fills the screen: real Somali, or the same words shuffled. The
// visitor picks a side, a shuffled sentence slides back into its real order,
// and the three models take their places between the same two sides.
// Data: lib/lab/judge.json, built from the public qor-hubi-floor repo.

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ITEMS from '@/lib/lab/judge.json';

const MODELS = ['Gemma 2 9B', 'Llama 3.1 8B', 'Qwen 2.5 7B'];

type Round = { item: (typeof ITEMS)[number]; real: boolean };

// The exported page always opens on the same shuffled sentence; the rest of the
// deck is dealt in the browser, so server and client agree on the first paint.
const FIRST = ITEMS.find((i) => i.id === 0) ?? ITEMS[0];
const OPENING: Round[] = [{ item: FIRST, real: false }];

function deal(skip?: Round): Round[] {
  const rounds = ITEMS.filter((i) => i !== skip?.item).map((item) => ({
    item,
    real: Math.random() < 0.5,
  }));
  for (let i = rounds.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rounds[i], rounds[j]] = [rounds[j], rounds[i]];
  }
  return rounds;
}

// Position of each word of the shuffled sentence within the real one.
function order(shuffled: string[], real: string[]): number[] {
  const left = shuffled.map((_, i) => i);
  return real.map((w) => left.splice(left.findIndex((i) => shuffled[i] === w), 1)[0]);
}

function Sentence({ round, solved }: { round: Round; solved: boolean }) {
  const words = (round.real ? round.item.real : round.item.shuffled).text.split(/\s+/);
  const shown =
    solved && !round.real ? order(words, round.item.real.text.split(/\s+/)) : words.map((_, i) => i);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const before = useRef<{ x: number; y: number }[]>([]);

  // Every word glides from where it was to where it belongs.
  useLayoutEffect(() => {
    const now = words.map((_, i) => {
      const el = refs.current[i];
      return { x: el?.offsetLeft ?? 0, y: el?.offsetTop ?? 0 };
    });
    if (solved && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      now.forEach((p, i) => {
        const b = before.current[i];
        if (b && (b.x !== p.x || b.y !== p.y)) {
          refs.current[i]?.animate(
            [{ transform: `translate(${b.x - p.x}px, ${b.y - p.y}px)` }, { transform: 'none' }],
            { duration: 900, easing: 'cubic-bezier(0.6, 0, 0.1, 1)' }
          );
        }
      });
    }
    before.current = now;
  });

  const length = words.join(' ').length;
  return (
    <p className={`sentence ${length > 130 ? 'is-long' : length > 75 ? 'is-medium' : ''}`} lang="so">
      {shown.map((i) => (
        <span
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          {words[i]}{' '}
        </span>
      ))}
    </p>
  );
}

export default function JudgeSomali() {
  const [rounds, setRounds] = useState(OPENING);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [at, setAt] = useState(0);
  const nextButton = useRef<HTMLButtonElement>(null);
  const firstChoice = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  useEffect(() => setRounds([...OPENING, ...deal(OPENING[0])]), []);

  const round = rounds[at];
  const { real } = round;
  const form = real ? round.item.real : round.item.shuffled;
  const answer = answers[at];
  const answered = answer !== undefined;

  // Keyboard focus follows the one thing there is to do next.
  useEffect(() => {
    if (!moved.current) return;
    (answered ? nextButton : firstChoice).current?.focus({ preventScroll: true });
  }, [answered, at]);

  const reply = (r: boolean) => {
    moved.current = true;
    setAnswers([...answers, r]);
  };
  const advance = () => {
    if (at + 1 < rounds.length) return setAt(at + 1);
    setRounds(deal());
    setAnswers([]);
    setAt(0);
  };
  const correct = (said: (r: Round, i: number) => boolean) =>
    answers.filter((_, i) => said(rounds[i], i) === rounds[i].real).length;

  const rows = [
    ...(answered ? [{ name: 'You', p: answer ? 100 : 0, yes: answer, you: true }] : []),
    ...MODELS.map((name, k) => ({ name, p: form.p[k], yes: form.yes[k], you: false })),
  ];

  return (
    <>
      <div className="container scene-text">
        <h2 id="h-judge" aria-live="polite">
          {!answered && 'Is this a real Somali sentence, or have we shuffled the words?'}
          {answered && (
            <>
              <b>{answer === real ? 'You are right.' : 'You are wrong.'}</b>{' '}
              {real ? 'A Somali speaker wrote this.' : 'We shuffled it. This is the real sentence.'}
            </>
          )}
        </h2>
        <Sentence key={round.item.id} round={round} solved={answered} />
      </div>

      {answered ? (
        <div className="verdicts">
          <p className="ends" aria-hidden="true">
            <span className={real ? undefined : 'is-true'}>Shuffled</span>
            <span className={real ? 'is-true' : undefined}>Real</span>
          </p>
          <ul>
            {rows.map((r, i) => (
              <li
                key={r.name}
                className={`${r.you ? 'is-you' : ''} ${r.yes === real ? '' : 'is-wrong'} ${r.p > 50 ? 'is-right-side' : ''}`}
                style={{ '--p': r.p, '--i': i } as React.CSSProperties}
              >
                <i aria-hidden="true" />
                <span>
                  <b>{r.name}</b>
                  {!r.you && <em> said {r.yes ? 'real' : 'shuffled'}</em>}
                  {r.yes !== real && ', wrong'}
                </span>
              </li>
            ))}
          </ul>
          <div className="container verdicts-foot">
            <button className="btn" ref={nextButton} onClick={advance}>
              Next sentence
            </button>
            <p>
              After {answers.length} {answers.length === 1 ? 'sentence' : 'sentences'}: you{' '}
              {correct((_, i) => answers[i])}
              {MODELS.map(
                (m, k) =>
                  `, ${m.split(' ')[0]} ${correct((r) => (r.real ? r.item.real : r.item.shuffled).yes[k])}`
              )}
              .
            </p>
          </div>
        </div>
      ) : (
        <div className="sides">
          <button ref={firstChoice} onClick={() => reply(false)}>
            Shuffled
          </button>
          <button onClick={() => reply(true)}>Real</button>
        </div>
      )}

      <div className="container">
        <p className="method meta">
          If you do not read Somali, guess anyway: that is what it is like to check work you cannot
          read. On the full test of 200 sentences, real and shuffled, Gemma scored 94%, Llama 83%
          and Qwen 54%, where guessing scores 50%. This page uses {ITEMS.length} of them.{' '}
          <Link href="/articles/one-model-reads-somali">Read the note</Link>
        </p>
      </div>
    </>
  );
}
