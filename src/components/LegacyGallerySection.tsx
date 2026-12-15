import {
  ARCHIVAL_SOURCES,
  HONORS_AND_LEGACY,
  MILKHA_PHOTOS,
  PERSONAL_PROFILE,
  type ArchivalPhoto,
} from '../data/milkhaData';
import { ArchivalImage } from './ArchivalImage';

interface LegacyGallerySectionProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

export function LegacyGallerySection({ onExpandPhoto }: LegacyGallerySectionProps) {
  return (
    <section id="legacy" aria-labelledby="legacy-heading" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-[1220px] space-y-16 px-5 sm:px-8">
        {/* Archival Photographic Triptych */}
        <div>
          <p className="font-mono text-xs font-bold text-track">04 · Archival Plates &amp; Honors</p>
          <h2
            id="legacy-heading"
            className="mt-1 font-display text-4xl font-bold tracking-tight text-emerald-stadium sm:text-5xl"
          >
            Honors, Family &amp; Public Legacy
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[MILKHA_PHOTOS.bindraBaton, MILKHA_PHOTOS.khelRattan, MILKHA_PHOTOS.londonBaton].map(
              (photo) => (
                <figure key={photo.plate} className="space-y-3">
                  <ArchivalImage
                    photo={photo}
                    aspectClassName="aspect-[4/3]"
                    onExpand={onExpandPhoto}
                  />
                  <figcaption className="space-y-1 px-1">
                    <p className="font-mono text-[11px] font-bold text-track">
                      {photo.plate} · {photo.credit}
                    </p>
                    <p className="text-xs leading-relaxed text-ink-body">{photo.caption}</p>
                  </figcaption>
                </figure>
              ),
            )}
          </div>
        </div>

        {/* 2-Column Structured Ledger: Honors & Personal Profile */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Honors & Cultural Milestones (7 cols) */}
          <div className="rounded-2xl border border-line bg-white p-7 sm:p-8 lg:col-span-7">
            <p className="font-mono text-xs font-bold text-track">Recognition &amp; Autobiography</p>
            <h3 className="mt-1 font-display text-3xl font-bold text-emerald-stadium">
              Civilian Honors &amp; Sporting Milestones
            </h3>

            <div className="mt-6 divide-y divide-line">
              {HONORS_AND_LEGACY.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-1.5 py-4 first:pt-1 last:pb-0 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="font-mono text-xs font-bold text-track tabular-nums sm:col-span-2">
                    {item.year}
                  </div>
                  <div className="sm:col-span-10">
                    <h4 className="font-sans text-sm font-bold text-emerald-stadium">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-ink-body sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Personal & Sporting Family Ledger (5 cols) */}
          <div className="rounded-2xl border border-line bg-white p-7 sm:p-8 lg:col-span-5">
            <p className="font-mono text-xs font-bold text-track">Biographical Record</p>
            <h3 className="mt-1 font-display text-3xl font-bold text-emerald-stadium">
              Personal Profile &amp; Family
            </h3>

            <dl className="mt-5 divide-y divide-line text-xs sm:text-sm">
              {PERSONAL_PROFILE.map((row) => (
                <div key={row.label} className="py-3 first:pt-1 last:pb-0">
                  <dt className="text-xs font-semibold text-ink-muted">{row.label}</dt>
                  <dd className="mt-0.5 leading-relaxed font-medium text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Verified Archival Sources */}
        <div className="border-t border-line pt-12">
          <p className="font-mono text-xs font-bold text-track">Documentation &amp; Credits</p>
          <h3 className="mt-1 font-display text-3xl font-bold text-emerald-stadium">
            Verified Sources &amp; Open-Licensed Imagery
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ARCHIVAL_SOURCES.map((source) => (
              <div key={source.title} className="rounded-xl border border-line bg-white p-5">
                <h4 className="font-sans text-sm font-bold text-emerald-stadium">{source.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-body">{source.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
