'use client';

// The lab's record as one bar a day. A full bar is a day something shipped, a
// stub is a day nothing did. The control is a native range input laid over the
// bars, as in the opening scene. It lands on the nearest day with something on it.

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Shipped } from '@/lib/timeline';

const DAY = 86400000;
const at = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const say = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(at(iso));

export default function Year({ shipped }: { shipped: Shipped[] }) {
  const first = at(shipped[0].date);
  const days = Math.round((at(shipped[shipped.length - 1].date) - first) / DAY) + 1;
  const byDay = useMemo(() => {
    const m = new Map<number, Shipped[]>();
    for (const s of shipped) {
      const d = Math.round((at(s.date) - first) / DAY);
      m.set(d, [...(m.get(d) ?? []), s]);
    }
    return m;
  }, [shipped, first]);
  const busy = useMemo(() => [...byDay.keys()], [byDay]);
  const [day, setDay] = useState(busy[busy.length - 1]);

  const months = useMemo(() => {
    const out: { name: string; left: number }[] = [];
    for (let d = 0; d < days; d++) {
      const t = new Date(first + d * DAY);
      if (t.getUTCDate() === 1)
        out.push({ name: say(t.toISOString().slice(0, 10), { month: 'short' }), left: (d / days) * 100 });
    }
    return out;
  }, [days, first]);

  // Arrow keys move one step from the day in hand, so they go to the next busy
  // day rather than back to the one they came from.
  const go = (d: number) => {
    if (Math.abs(d - day) === 1) {
      const next = busy[busy.indexOf(day) + (d > day ? 1 : -1)];
      if (next !== undefined) setDay(next);
      return;
    }
    setDay(busy.reduce((a, b) => (Math.abs(b - d) < Math.abs(a - d) ? b : a)));
  };

  const here = byDay.get(day) ?? [];
  const date = here[0].date;

  return (
    <div className="year">
      <div className="container year-say" aria-live="polite">
        <p className="year-date">{say(date, { day: 'numeric', month: 'long' })}</p>
        <ul>
          {here.map((s) => (
            <li key={s.what}>
              {s.href?.startsWith('/') ? <Link href={s.href}>{s.what}</Link> : <a href={s.href}>{s.what}</a>}
            </li>
          ))}
        </ul>
      </div>
      <div className="year-bars">
        <input
          type="range"
          min={0}
          max={days - 1}
          value={day}
          aria-label="Move through the days something shipped"
          aria-valuetext={`${say(date, { day: 'numeric', month: 'long' })}: ${here.map((s) => s.what).join('; ')}`}
          onChange={(e) => go(Number(e.target.value))}
        />
        <div aria-hidden="true">
          {Array.from({ length: days }, (_, d) => (
            <i key={d} className={d === day ? 'is-here' : byDay.has(d) ? 'on' : undefined} />
          ))}
        </div>
      </div>
      <p className="year-months" aria-hidden="true">
        {months.map((m) => (
          <span key={m.name} style={{ left: `${m.left}%` }}>
            {m.name}
          </span>
        ))}
      </p>
    </div>
  );
}
