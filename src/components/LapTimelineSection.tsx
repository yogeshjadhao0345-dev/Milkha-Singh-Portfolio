import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LAP_CHAPTERS, MILKHA_PHOTOS, type ArchivalPhoto } from '../data/milkhaData';
import { ArchivalImage } from './ArchivalImage';

interface LapTimelineSectionProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

export function LapTimelineSection({ onExpandPhoto }: LapTimelineSectionProps) {
  const [lapIndex, setLapIndex] = useState(0);
  const currentLap = LAP_CHAPTERS[lapIndex];

  return (
    <section id="story" aria-labelledby="story-heading" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold text-track">01 · Interactive 400m Chronology</p>
            <h2
              id="story-heading"
              className="mt-1 font-display text-4xl font-bold tracking-tight text-emerald-stadium sm:text-5xl"
            >
              Four Laps of an Extraordinary Life
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-xs text-ink-muted tabular-nums">
              {currentLap.meters}
            </span>
            <button
              type="button"
              onClick={() => setLapIndex((prev) => Math.max(0, prev - 1))}
              disabled={lapIndex === 0}
              aria-label="Previous 100m chapter"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-emerald-stadium transition-colors hover:border-track hover:text-track disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setLapIndex((prev) => Math.min(LAP_CHAPTERS.length - 1, prev + 1))}
              disabled={lapIndex === LAP_CHAPTERS.length - 1}
              aria-label="Next 100m chapter"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-stadium text-white transition-colors hover:bg-track disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visual 400m Track Lane Meter & Checkpoint Buttons */}
        <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-sand">
            <div
              className="h-full rounded-full bg-track transition-[width] duration-300 ease-out"
              style={{ width: `${currentLap.progress}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="400m biography checkpoints"
            className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {LAP_CHAPTERS.map((lap, idx) => {
              const active = idx === lapIndex;
              return (
                <button
                  key={lap.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLapIndex(idx)}
                  className={`flex min-h-[52px] flex-col items-start justify-center rounded-xl border px-4 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-emerald-stadium bg-emerald-stadium text-white'
                      : 'border-line bg-chalk text-ink hover:border-track'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-bold tabular-nums ${
                      active ? 'text-white/80' : 'text-track'
                    }`}
                  >
                    {lap.meters}
                  </span>
                  <span className="mt-0.5 truncate text-xs font-semibold">{lap.years}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Lap Narrative + Archival Baton Photograph */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          <article
            role="tabpanel"
            className="flex flex-col justify-between rounded-2xl border border-line bg-white p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <p className="text-xs font-medium text-ink-muted">
                <span className="font-mono font-bold text-track tabular-nums">{currentLap.years}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{currentLap.location}</span>
              </p>

              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-emerald-stadium sm:text-4xl">
                {currentLap.title}
              </h3>

              <div className="mt-5 space-y-4 text-[15px] leading-[1.82] text-ink-body">
                {currentLap.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-7 rounded-xl border border-line bg-chalk px-5 py-4">
              <p className="font-mono text-[11px] font-bold text-track">Checkpoint Record</p>
              <p className="mt-1 text-sm font-medium text-emerald-stadium">
                {currentLap.milestoneFact}
              </p>
            </div>
          </article>

          <figure className="flex flex-col justify-between space-y-3 lg:col-span-5">
            <ArchivalImage
              photo={MILKHA_PHOTOS.londonBaton}
              onExpand={onExpandPhoto}
              className="h-full min-h-[300px]"
            />
            <figcaption className="px-1 text-xs leading-relaxed text-ink-muted">
              <span className="font-mono text-emerald-stadium">{MILKHA_PHOTOS.londonBaton.plate}</span>
              {' — '}
              {MILKHA_PHOTOS.londonBaton.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
