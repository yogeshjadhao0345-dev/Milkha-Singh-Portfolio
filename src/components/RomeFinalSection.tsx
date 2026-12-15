import { ROME_1960_FINALISTS } from '../data/milkhaData';

export function RomeFinalSection() {
  // Visual scale: compare against 44.5s baseline so 0.13s margin is clearly legible
  const getBarWidth = (autoTime: number) => {
    const pct = ((46.2 - autoTime) / (46.2 - 44.8)) * 100;
    return `${Math.min(100, Math.max(45, pct)).toFixed(1)}%`;
  };

  return (
    <section
      id="rome-1960"
      aria-labelledby="rome-heading"
      className="scroll-mt-20 bg-emerald-stadium py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Rome 1960 Photo-Finish Breakdown (7 cols) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-bold tracking-wide text-white/75">
              03 · Stadio Olimpico · September 6, 1960
            </p>
            <h2
              id="rome-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
            >
              The 1960 Rome Olympic 400m Final
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-white/82">
              In one of the fastest 400-meter finals in Olympic history, all four top finishers
              shattered the previous Olympic record of 45.9 seconds. Leading through the 250-meter
              mark, Milkha Singh clocked 45.6s hand-timed (45.73s electronic), finishing fourth—just
              0.13 seconds behind bronze medalist Malcolm Spence.
            </p>

            {/* Photo-Finish Split Bars */}
            <div className="mt-8 space-y-4 rounded-2xl border border-white/15 bg-emerald-deep/75 p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-white/70">
                <span className="font-mono">Finalist &amp; Nation</span>
                <span className="font-mono">Electronic / Hand Time</span>
              </div>

              {ROME_1960_FINALISTS.map((fin) => (
                <div key={fin.athlete} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold text-white/70 tabular-nums">
                        {fin.rank}
                      </span>
                      <span
                        className={`font-semibold ${
                          fin.isMilkha ? 'text-white' : 'text-white/90'
                        }`}
                      >
                        {fin.athlete}
                      </span>
                      <span className="text-xs text-white/65">· {fin.country}</span>
                    </div>

                    <div className="flex items-baseline gap-2.5 font-mono text-xs tabular-nums">
                      <span className="text-white/75">{fin.handTime}</span>
                      <span
                        className={`font-bold ${
                          fin.isMilkha ? 'text-[#FF9E8A]' : 'text-white'
                        }`}
                      >
                        {fin.autoTime.toFixed(2)}s
                      </span>
                    </div>
                  </div>

                  <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${
                        fin.isMilkha ? 'bg-track' : 'bg-white/45'
                      }`}
                      style={{ width: getBarWidth(fin.autoTime) }}
                    />
                  </div>
                </div>
              ))}

              <p className="pt-2 text-xs leading-relaxed text-white/70">
                Prior Olympic Record entering Rome 1960: <span className="font-mono">45.9s</span>.
                Milkha Singh’s <span className="font-mono">45.73s</span> Indian national record stood
                unbroken for 38 years until Paramjeet Singh ran <span className="font-mono">45.70s</span>{' '}
                in 1998.
              </p>
            </div>
          </div>

          {/* Right: Lahore 1960 "The Flying Sikh" Story Panel (5 cols) */}
          <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-white/15 bg-emerald-deep/65 p-7 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-bold text-[#FF9E8A]">Lahore · 1960</p>
              <h3 className="mt-2 font-display text-3xl font-bold text-white">
                How He Earned “The Flying Sikh”
              </h3>

              <div className="mt-4 space-y-4 text-sm leading-[1.82] text-white/82">
                <p>
                  In 1960, Milkha Singh was invited to compete in an international Indo-Pak
                  athletics meet in Lahore, Pakistan. Having lost his family during Partition, he
                  initially refused to travel until Prime Minister Jawaharlal Nehru encouraged him
                  to run as an ambassador of peace and sportsmanship.
                </p>
                <p>
                  Racing in front of a packed Lahore stadium against Pakistan’s celebrated sprinter
                  Abdul Khaliq in the 200 meters, Milkha surged clear to win gold. Presenting the
                  medal afterward, Pakistan’s President Field Marshal Ayub Khan told him:
                </p>
              </div>

              <blockquote className="mt-5 border-y border-white/15 py-4 font-display text-2xl leading-snug font-semibold text-white">
                “Milkha, you did not run today—you flew.”
              </blockquote>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-2xl font-bold text-white tabular-nums">46.6s</p>
                <p className="mt-1 text-xs text-white/75">
                  Cardiff 1958 440 Yards Gold · 1st Indian Commonwealth Athletics Gold
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-2xl font-bold text-white tabular-nums">1959</p>
                <p className="mt-1 text-xs text-white/75">
                  Conferred Padma Shri &amp; Helms World Trophy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
