import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type TrackSectionId = 'overview' | 'story' | 'medals' | 'rome-1960' | 'legacy';

interface HeaderProps {
  activeSection: TrackSectionId;
  scrollProgress: number;
}

const NAV_LINKS: { id: TrackSectionId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'story', label: '400m Story' },
  { id: 'medals', label: 'Medals' },
  { id: 'rome-1960', label: 'Rome 1960' },
  { id: 'legacy', label: 'Legacy' },
];

export function Header({ activeSection, scrollProgress }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const jumpTo = (id: TrackSectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-chalk/95 backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="h-[3px] bg-track transition-[width] duration-75 ease-linear"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between gap-8 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => jumpTo('overview')}
          className="shrink-0 whitespace-nowrap font-display text-2xl font-bold tracking-tight text-emerald-stadium transition-colors hover:text-track"
        >
          Milkha Singh
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'font-semibold text-emerald-stadium' : 'text-ink-muted hover:text-emerald-stadium'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-track transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => jumpTo('rome-1960')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-track px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-track-deep sm:inline-flex"
          >
            Rome 1960 Split
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-track-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-emerald-stadium transition-colors hover:border-track md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-track-nav"
          aria-label="Mobile Navigation"
          className="border-t border-line bg-chalk px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-soft font-semibold text-emerald-stadium'
                      : 'text-ink-body hover:bg-sand'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="font-mono text-xs text-track">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => jumpTo('rome-1960')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-track px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-track-deep"
            >
              Rome 1960 Split
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
