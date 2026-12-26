'use client';

// The root is the input. Type the start of a Somali word at full size and every
// word in the released Qor corpus that begins with it branches off it. Choosing
// a word says what most often comes after it.
// Data: public/lab/words.json, fetched when the scene comes near the screen.

import { useEffect, useMemo, useRef, useState } from 'react';

type Data = { sentences: number; words: [string, number][]; next: Record<string, [string, number][]> };
type Node = { ending: string; word: string; count: number; kids: Node[]; more: number };

const ROOTS = ['aqoon', 'qor', 'dhis', 'shaq', 'fahm', 'buug', 'nolo', 'bar'];
const WIDEST = 5;
const DRAWN = 18; // the most used words, so the whole tree fits on one screen

// Prefix tree with straight runs merged, so qoraal and qoraalku share one
// branch. Three levels are drawn; the rest is counted in `more`.
function grow(words: [string, number][], root: string, depth = 0): Node[] {
  const groups = new Map<string, [string, number][]>();
  for (const w of words) {
    if (w[0] === root) continue;
    const letter = w[0][root.length];
    groups.set(letter, [...(groups.get(letter) ?? []), w]);
  }
  return [...groups.values()]
    .map((g) => {
      let word = g[0][0];
      for (const [w] of g) while (!w.startsWith(word)) word = word.slice(0, -1);
      const kids = depth < 2 ? grow(g, word, depth + 1) : [];
      return {
        word,
        ending: word.slice(root.length),
        count: g.find(([w]) => w === word)?.[1] ?? 0,
        kids: kids.slice(0, WIDEST),
        more: depth < 2 ? Math.max(0, kids.length - WIDEST) : g.filter(([w]) => w !== word).length,
      };
    })
    .sort((a, b) => weight(b) - weight(a));
}
const weight = (n: Node): number => n.count + n.kids.reduce((s, k) => s + weight(k), 0);

function Branch({ node, root, chosen, choose }: { node: Node; root: string; chosen: string; choose: (w: string) => void }) {
  const label = (
    <>
      <span className="stem">{root}</span>
      {node.ending}
    </>
  );
  return (
    <li>
      {node.count > 0 ? (
        <button
          lang="so"
          aria-pressed={chosen === node.word}
          aria-label={`${node.word}, used ${node.count} times`}
          onClick={() => choose(node.word)}
        >
          {label} <small>{node.count}</small>
        </button>
      ) : (
        <span className="joint" lang="so">
          {label}
        </span>
      )}
      {(node.kids.length > 0 || node.more > 0) && (
        <ul>
          {node.kids.map((k) => (
            <Branch key={k.word} node={k} root={node.word} chosen={chosen} choose={choose} />
          ))}
          {node.more > 0 && <li className="more-words">and {node.more} more</li>}
        </ul>
      )}
    </li>
  );
}

export default function WordFamilies() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [typed, setTyped] = useState('aqoon');
  const [word, setWord] = useState('');

  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scene.current) return;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        fetch('/lab/words.json')
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
          .then(setData)
          .catch(() => setFailed(true));
      },
      { rootMargin: '800px' }
    );
    seen.observe(scene.current);
    return () => seen.disconnect();
  }, []);

  const root = typed.trim().toLowerCase().replace(/[‘’ʼ`]/g, "'");
  const matches = useMemo(
    () => (data && root.length >= 2 ? data.words.filter(([w]) => w.startsWith(root)) : []),
    [data, root]
  );
  // Before anything is chosen, show the word with the clearest habit: the one
  // most often followed by the same next word.
  const habit = (w: string) => data?.next[w]?.[0][1] ?? 0;
  const chosen =
    matches.find(([w]) => w === word) ?? [...matches].sort((a, b) => habit(b[0]) - habit(a[0]) || b[1] - a[1])[0];
  const tree = useMemo(() => {
    const drawn = [...matches].sort((a, b) => b[1] - a[1]).slice(0, DRAWN);
    if (chosen && !drawn.includes(chosen)) drawn.push(chosen);
    return grow(drawn, root);
  }, [matches, root, chosen]);
  const follows = chosen && data ? (data.next[chosen[0]] ?? []) : [];
  const start = (r: string) => {
    setTyped(r);
    setWord('');
  };

  return (
    <div className="container words" ref={scene}>
      <div className="words-root">
        <h2 id="h-words">
          <label htmlFor="root">Type the start of a Somali word</label>
        </h2>
        <input
          id="root"
          value={typed}
          style={{ '--letters': Math.max(4, typed.length) } as React.CSSProperties}
          onChange={(e) => start(e.target.value)}
          lang="so"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          maxLength={16}
        />
        <div className="names" role="group" aria-label="Or start from one of these">
          {ROOTS.map((r) => (
            <button key={r} lang="so" aria-pressed={root === r} onClick={() => start(r)}>
              {r}
            </button>
          ))}
        </div>
        <div className="say" role="status">
          {data && root.length >= 2 && matches.length === 0 && (
            <p>
              No word in the corpus starts with <b lang="so">{root}</b> yet. If you know one, you
              can <a href="https://qor.unkad.com">write it on Qor</a>.
            </p>
          )}
          {data && root.length < 2 && <p>Type at least two letters.</p>}
          {failed && <p>The word list did not load. Reload the page to try again.</p>}
          {chosen && (
            <p>
              {matches.length} {matches.length === 1 ? 'word grows' : 'words grow'} from{' '}
              <span lang="so">{root}</span>
              {matches.length > DRAWN && '; the most used are drawn'}. <b lang="so">{chosen[0]}</b> is used {chosen[1]} times
              {follows.length === 0 && ', and nothing follows it more than once.'}
              {follows.length > 0 && ', most often before '}
              {follows.slice(0, 3).map(([w, n], i, all) => (
                <span key={w}>
                  {i > 0 && (i === all.length - 1 ? ' and ' : ', ')}
                  <button
                    className="link"
                    lang="so"
                    aria-label={`Open ${w}`}
                    onClick={() => {
                      setTyped(w);
                      setWord(w);
                    }}
                  >
                    {w}
                  </button>{' '}
                  ({n})
                </span>
              ))}
              {follows.length > 0 && '.'}
            </p>
          )}
        </div>
      </div>

      <div className="tree-scroll">
        {matches.length > 0 && (
          <div className="tree" key={root}>
            <ul>
              {tree.slice(0, 8).map((n) => (
                <Branch
                  key={n.word}
                  node={n}
                  root={root}
                  chosen={chosen?.[0] ?? ''}
                  choose={setWord}
                />
              ))}
              {tree.length > 8 && <li className="more-words">and {tree.length - 8} more branches</li>}
            </ul>
          </div>
        )}
      </div>

      <p className="method meta">
        From {data ? data.sentences.toLocaleString('en-US') : '3,629'} released Qor sentences, counting words used at least twice. The tree goes by
        spelling, so some neighbours are not relatives: <span lang="so">qorax</span>, the sun, grows
        beside <span lang="so">qor</span>, to write.{' '}
        <a href="https://qor.unkad.com/ereyada">Explore every word on Qor</a>
      </p>
    </div>
  );
}
