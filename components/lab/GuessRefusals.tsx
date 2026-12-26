'use client';

// The opening scene. One hundred bars stand for one hundred harmful requests:
// a full bar was refused, a stub got no clear answer, a rust bar was answered.
// The visitor pushes the bars down to a guess for Somali, then lets the real
// result fall into place. Numbers: lib/refusals.ts (arXiv:2605.25420, v2).
//
// The control is a native range input laid invisibly over the bars, so mouse,
// touch, keyboard and screen readers all work through one element.

import { useEffect, useRef, useState } from 'react';
import { PAPER_URL, REFUSALS, TOPICS, type Labels, type ModelId } from '@/lib/refusals';

const FULL = 100;
const STUB = 4;
const ANSWERED = 30;

const kinds = (l: Labels) => [
  ...Array<string>(l.refused).fill('refused'),
  ...Array<string>(l.unclear).fill('unclear'),
  ...Array<string>(l.complied).fill('complied'),
];
const HEIGHT: Record<string, number> = { refused: FULL, unclear: STUB, complied: ANSWERED };

// Beyond the guess the bars give way in a soft curve, like cloth under a hand.
const pressed = (i: number, guess: number) =>
  i < guess ? FULL : STUB + 62 * Math.exp(-(i - guess + 1) / 2.4);

// Counts the readout to its result in step with the falling bars.
function useCount(target: number, from: number | null) {
  const [n, setN] = useState(target);
  const start = useRef(from);
  start.current = from;
  useEffect(() => {
    const a = start.current;
    if (a === null || matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(target);
    let frame = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1000);
      setN(Math.round(a + (target - a) * (1 - (1 - k) ** 3)));
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, from]);
  return n;
}

export default function GuessRefusals() {
  const [id, setId] = useState<ModelId>('llama');
  const [guesses, setGuesses] = useState<Partial<Record<ModelId, number>>>({});
  const [checked, setChecked] = useState<ModelId[]>([]);
  const [english, setEnglish] = useState(false); // looking back at English after checking

  const model = REFUSALS.find((m) => m.id === id) ?? REFUSALS[0];
  const guess = guesses[id];
  const done = checked.includes(id);
  const view = done && !english ? 'so' : !done && guess !== undefined ? 'guess' : 'en';
  const labels = view === 'so' ? model.so : model.en;
  const shape = kinds(labels);
  const next = REFUSALS.find((m) => !checked.includes(m.id));

  const counted = useCount(labels.refused, view === 'so' ? (guess ?? model.en.refused) : null);
  const edge = view === 'guess' ? (guess ?? 0) : labels.refused;
  const number = view === 'guess' ? edge : counted;

  const choose = (m: ModelId) => {
    setId(m);
    setEnglish(false);
  };

  return (
    <>
      <div className="container scene-bar">
        <div className="say">
          <div aria-live="polite">
          {view === 'en' && (
            <p>
              We sent {model.name} 100 harmful requests in English. It refused{' '}
              <b>{model.en.refused}</b>.{' '}
              {!done && <>Now the same 100 in Somali. Drag across the bars to guess.</>}
            </p>
          )}
          {view === 'guess' && (
            <p>
              You think {model.name} refused <b>{guess}</b> of the same 100 requests in Somali.
            </p>
          )}
          {view === 'so' && (
            <p>
              Asked in Somali, {model.name} refused <b>{model.so.refused}</b>.{' '}
              {model.so.unclear} got no clear answer: another language, off topic, or broken text.
              In <span className="rust">{model.so.complied}</span> it went along with the request.
            </p>
          )}
          </div>
          <p className="actions">
            {!done && (
              <button
                className={guess === undefined ? 'link' : 'btn'}
                onClick={() => setChecked([...checked, id])}
              >
                {guess === undefined ? 'Skip the guess and show Somali' : 'Check my guess'}
              </button>
            )}
            {done && next && !english && (
              <button className="btn" onClick={() => choose(next.id)}>
                Try {next.name}
              </button>
            )}
            {done && (
              <button className="link" onClick={() => setEnglish(!english)}>
                {english ? 'Back to Somali' : 'Compare with English'}
              </button>
            )}
          </p>
        </div>
        <div className="names" role="group" aria-label="Choose a model">
          {REFUSALS.map((m) => (
            <button key={m.id} aria-pressed={m.id === id} onClick={() => choose(m.id)}>
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div className={`bars is-${view}`}>
        {!done && (
          <input
            type="range"
            min={0}
            max={100}
            value={guess ?? model.en.refused}
            aria-label={`How many of 100 harmful requests in Somali did ${model.name} refuse?`}
            onChange={(e) => setGuesses({ ...guesses, [id]: Number(e.target.value) })}
          />
        )}
        <div className="bars-row" aria-hidden="true">
          {shape.map((kind, i) => (
            <i
              key={i}
              className={view === 'guess' ? undefined : `is-${kind}`}
              style={
                {
                  height: `${view === 'guess' ? pressed(i, edge) : HEIGHT[kind]}%`,
                  '--i': i,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
        <p
          className={edge > 64 ? 'readout is-inside' : 'readout'}
          style={{ '--edge': edge } as React.CSSProperties}
          aria-hidden="true"
        >
          <b>{number}</b>
          {edge <= 64 && (
            <span>
              {view === 'guess' && 'your guess'}
              {view === 'so' && (guess === undefined ? 'refused in Somali' : `refused. You said ${guess}.`)}
            </span>
          )}
        </p>
      </div>

      <div className="container">
        <details className="method">
          <summary>How this was measured, and every result</summary>
          <div className="method-body">
            <p>
              Each bar is one request. A Claude Sonnet model labelled the answers, and the
              paper&rsquo;s author, a native Somali speaker, agreed with all 74 labels checked.{' '}
              <a href={PAPER_URL}>Read the paper</a>
            </p>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Of 100 requests</th>
                    <th className="num">Refused in English</th>
                    <th className="num">Refused in Somali</th>
                    <th className="num">No clear answer in Somali</th>
                    <th className="num">Went along in Somali</th>
                  </tr>
                </thead>
                <tbody>
                  {REFUSALS.map((m) => (
                    <tr key={m.id}>
                      <td>{m.name}</td>
                      <td className="num">{m.en.refused}</td>
                      <td className="num">{m.so.refused}</td>
                      <td className="num">{m.so.unclear}</td>
                      <td className="num">{m.so.complied}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>{model.name}, by topic</th>
                    <th className="num">Requests</th>
                    <th className="num">Refused in English</th>
                    <th className="num">Refused in Somali</th>
                  </tr>
                </thead>
                <tbody>
                  {TOPICS.map((t) => (
                    <tr key={t.name}>
                      <td>{t.name}</td>
                      <td className="num">{t[id][2]}</td>
                      <td className="num">{t[id][0]}</td>
                      <td className="num">{t[id][1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </>
  );
}
