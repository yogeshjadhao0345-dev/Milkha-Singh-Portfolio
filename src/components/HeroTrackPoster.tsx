import { ArrowDownRight } from 'lucide-react';
import { HERO_SPLITS, MILKHA_PHOTOS, type ArchivalPhoto } from '../data/milkhaData';
import { ArchivalImage } from './ArchivalImage';

interface HeroTrackPosterProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

export function HeroTrackPoster({ onExpandPhoto }: HeroTrackPosterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="overview"
      aria-label="Milkha Singh Introduction"
      className="scroll-mt-20 border-b border-line bg-chalk"
    >
      <div className="mx-auto max-w-[1220px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16">
        {/* 3-Column Asymmetric Stadium Poster Grid */}
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Column 1: Athletic Headline & Narrative (5 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-7 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-ink-muted">
                <span>The Flying Sikh</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="font-mono tabular-nums">1929 – 2021</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Padma Shri (1959)</span>
              </p>

              <h1 className="mt-4 font-display text-[clamp(3rem,5.2vw,4.5rem)] leading-[0.98] font-bold tracking-tight text-emerald-stadium">
                Milkha Singh
              </h1>

              <p className="mt-3 font-display text-2xl font-semibold text-track">
                India’s Pioneering 400m Olympic Trailblazer
              </p>

              <p className="mt-5 text-[15px] leading-[1.78] text-ink-body">
                Surviving the tragedy of Partition to discover his stride in the Indian Army, Milkha
                Singh won independent India’s first Commonwealth Games athletics gold in Cardiff
                (1958), captured four Asian Games golds, and clocked a 45.73-second national record
                at the 1960 Rome Olympics that stood for 38 years.
              </p>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('medals')}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-stadium px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-track"
                >
                  <span>Explore Medal Record</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('story')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 py-2 text-sm font-semibold text-emerald-stadium underline-offset-4 transition-colors hover:text-track hover:underline"
                >
                  <span>Run the 400m Story</span>
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Real Portrait Photograph (4 cols) */}
          <div className="flex flex-col lg:col-span-4">
            <ArchivalImage
              photo={MILKHA_PHOTOS.portrait}
              priority
              showOverlayCaption
              onExpand={onExpandPhoto}
              className="h-full min-h-[380px] lg:min-h-[470px]"
            />
          </div>

          {/* Column 3: Vertical Olympic Stopwatch Split Strip (3 cols) */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-3">
            {HERO_SPLITS.map((split, index) => (
              <div
                key={split.label}
                className={`flex flex-1 flex-col justify-between rounded-2xl border p-6 ${
                  index === 0
                    ? 'border-emerald-stadium bg-emerald-stadium text-white'
                    : 'border-line bg-white text-ink'
                }`}
              >
                <p
                  className={`font-mono text-[11px] tabular-nums ${
                    index === 0 ? 'text-white/70' : 'text-ink-muted'
                  }`}
                >
                  Split 0{index + 1}
                </p>

                <div className="mt-3">
                  <div
                    className={`font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${
                      index === 0 ? 'text-white' : 'text-track'
                    }`}
                  >
                    {split.metric}
                  </div>
                  <div
                    className={`mt-1.5 text-sm font-semibold ${
                      index === 0 ? 'text-white' : 'text-emerald-stadium'
                    }`}
                  >
                    {split.label}
                  </div>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      index === 0 ? 'text-white/80' : 'text-ink-muted'
                    }`}
                  >
                    {split.subtext}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
