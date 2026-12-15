export function Footer() {
  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-line bg-sand/70">
      <div className="mx-auto max-w-[1220px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-emerald-stadium">
              Milkha Singh · The Flying Sikh
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              1929 – 2021 · Olympic &amp; Athletic Archive honoring India’s pioneering 400m champion
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted"
          >
            <button
              type="button"
              onClick={() => jumpTo('overview')}
              className="whitespace-nowrap transition-colors hover:text-emerald-stadium"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => jumpTo('story')}
              className="whitespace-nowrap transition-colors hover:text-emerald-stadium"
            >
              400m Story
            </button>
            <button
              type="button"
              onClick={() => jumpTo('medals')}
              className="whitespace-nowrap transition-colors hover:text-emerald-stadium"
            >
              Medals
            </button>
            <button
              type="button"
              onClick={() => jumpTo('rome-1960')}
              className="whitespace-nowrap transition-colors hover:text-emerald-stadium"
            >
              Rome 1960
            </button>
            <button
              type="button"
              onClick={() => jumpTo('legacy')}
              className="whitespace-nowrap transition-colors hover:text-emerald-stadium"
            >
              Legacy &amp; Sources
            </button>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Tribute archive compiled from verified World Athletics, Olympic, and PIB records.
          </p>

          <p>
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-stadium underline decoration-track/60 underline-offset-4 transition-colors hover:text-track hover:decoration-track"
            >
              Designed by Incubation Center, DYPCOEI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
