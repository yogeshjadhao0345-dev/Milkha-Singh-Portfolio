import { useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Header, type TrackSectionId } from './components/Header';
import { HeroTrackPoster } from './components/HeroTrackPoster';
import { LapTimelineSection } from './components/LapTimelineSection';
import { LegacyGallerySection } from './components/LegacyGallerySection';
import { LightboxModal } from './components/LightboxModal';
import { MedalScoreboardSection } from './components/MedalScoreboardSection';
import { RomeFinalSection } from './components/RomeFinalSection';
import type { ArchivalPhoto } from './data/milkhaData';

const SECTION_IDS: TrackSectionId[] = ['overview', 'story', 'medals', 'rome-1960', 'legacy'];

export default function App() {
  const [activeSection, setActiveSection] = useState<TrackSectionId>('overview');
  const [lightboxPhoto, setLightboxPhoto] = useState<ArchivalPhoto | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.title = 'Milkha Singh — The Flying Sikh · Olympic & Athletic Archive';
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      const triggerY = scrollTop + 140;
      let current: TrackSectionId = 'overview';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-chalk text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-stadium focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header activeSection={activeSection} scrollProgress={scrollProgress} />

      <main id="main-content" className="w-full flex-1">
        <HeroTrackPoster onExpandPhoto={setLightboxPhoto} />
        <LapTimelineSection onExpandPhoto={setLightboxPhoto} />
        <MedalScoreboardSection />
        <RomeFinalSection />
        <LegacyGallerySection onExpandPhoto={setLightboxPhoto} />
      </main>

      <Footer />
      <BackToTop />
      <LightboxModal photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
