import { useMemo, useState } from 'react';
import { CHAMPIONSHIP_RECORDS, type CompetitionFilter } from '../data/milkhaData';

const COMP_FILTERS: { id: CompetitionFilter; label: string }[] = [
  { id: 'all', label: 'All Championships' },
  { id: 'asian', label: 'Asian Games' },
  { id: 'commonwealth', label: 'Commonwealth Games' },
  { id: 'olympics', label: 'Olympic Games' },
];

export function MedalScoreboardSection() {
  const [filter, setFilter] = useState<CompetitionFilter>('all');

  const visibleRecords = useMemo(() => {
    if (filter === 'all') return CHAMPIONSHIP_RECORDS;
    return CHAMPIONSHIP_RECORDS.filter((rec) => rec.category === filter);
  }, [filter]);

  return (
    <section
      id="medals"
      aria-labelledby="medals-heading"
      className="scroll-mt-20 border-t border-line bg-sand/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold text-track">02 · Official Podium Ledger</p>
            <h2
              id="medals-heading"
              className="mt-1 font-display text-4xl font-bold tracking-tight text-emerald-stadium sm:text-5xl"
            >
              Championship &amp; Olympic Record
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter championships"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-line bg-white p-1"
          >
            {COMP_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-emerald-stadium text-white'
                      : 'text-ink-muted hover:text-emerald-stadium'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Summary Strip */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-white px-6 py-5">
            <p className="font-mono text-3xl font-bold text-track tabular-nums">5 Golds</p>
            <p className="mt-1 text-xs font-medium text-ink-body">
              4 Asian Games Golds (1958, 1962) + 1 Commonwealth Games Gold (1958)
            </p>
          </div>
          <div className="rounded-xl border border-line bg-white px-6 py-5">
            <p className="font-mono text-3xl font-bold text-emerald-stadium tabular-nums">3 Olympics</p>
            <p className="mt-1 text-xs font-medium text-ink-body">
              Represented India at Melbourne 1956, Rome 1960, and Tokyo 1964
            </p>
          </div>
          <div className="rounded-xl border border-line bg-white px-6 py-5">
            <p className="font-mono text-3xl font-bold text-emerald-stadium tabular-nums">38 Years</p>
            <p className="mt-1 text-xs font-medium text-ink-body">
              Duration his Rome 1960 400m national record stood before Paramjeet Singh (1998)
            </p>
          </div>
        </div>

        {/* Olympic Scoreboard Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-chalk text-xs font-semibold text-ink-muted">
                  <th className="px-6 py-4">Year</th>
                  <th className="px-6 py-4">Championship</th>
                  <th className="px-6 py-4">Event</th>
                  <th className="px-6 py-4">Finish</th>
                  <th className="px-6 py-4">Official Time</th>
                  <th className="px-6 py-4">Historical Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visibleRecords.map((rec) => {
                  const isGold = rec.result === 'Gold Medal';
                  return (
                    <tr
                      key={`${rec.year}-${rec.competition}-${rec.event}`}
                      className="transition-colors hover:bg-chalk/80"
                    >
                      <td className="px-6 py-4 font-mono text-xs font-bold text-track tabular-nums whitespace-nowrap">
                        {rec.year}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-semibold text-emerald-stadium">{rec.competition}</div>
                        <div className="text-xs text-ink-muted">{rec.city}</div>
                      </td>
                      <td className="px-6 py-4 font-medium text-ink whitespace-nowrap">
                        {rec.event}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-bold ${
                            isGold ? 'text-track' : 'text-emerald-stadium'
                          }`}
                        >
                          {rec.result}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-ink tabular-nums whitespace-nowrap">
                        {rec.time}
                      </td>
                      <td className="px-6 py-4 text-xs leading-relaxed text-ink-body">
                        {rec.note}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
