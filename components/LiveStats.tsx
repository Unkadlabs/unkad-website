'use client';

// The live corpus count, from the platform's public stats API: the number, and
// a line showing how much of the goal it covers, to scale. Renders nothing until data arrives, and nothing
// at all if the fetch fails, so the static page stays whole without it.

import { useEffect, useState } from 'react';

type Stats = {
  accepted: number;
  pending: number;
  contributors: number;
  goal: number;
};

export default function LiveStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('https://qor.unkad.com/api/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setStats(d))
      .catch(() => {});
  }, []);

  if (!stats) return null;

  const n = (v: number) => v.toLocaleString('en-US');

  return (
    <figure className="corpus">
      <p className="corpus-count">{n(stats.accepted)}</p>
      <div
        className="corpus-line"
        role="progressbar"
        aria-valuenow={stats.accepted}
        aria-valuemin={0}
        aria-valuemax={stats.goal}
        aria-label={`Progress toward ${n(stats.goal)} accepted sentences`}
      >
        <i style={{ width: `${Math.min(100, (stats.accepted / stats.goal) * 100)}%` }} />
      </div>
      <figcaption>
        <span>
          Somali sentences accepted, from {n(stats.contributors)} people. Another{' '}
          {n(stats.pending)} are waiting to be checked.
        </span>
        <span>{n(stats.goal)}</span>
      </figcaption>
    </figure>
  );
}
