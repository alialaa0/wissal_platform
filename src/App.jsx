import { useCallback, useEffect, useState } from 'react';
import { useTheme } from './context/ThemeContext.jsx';
import ScrollProgressBar from './components/ScrollProgressBar.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import SceneDefs from './components/scene/SceneDefs.jsx';
import TrustBand from './components/TrustBand.jsx';
import Stats from './components/Stats.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import About from './components/About.jsx';
import MissionVision from './components/MissionVision.jsx';
import Specialists from './components/Specialists.jsx';
import Articles from './components/Articles.jsx';
import Testimonials from './components/Testimonials.jsx';
import Crisis from './components/Crisis.jsx';
import Faq from './components/Faq.jsx';
import FinalCta from './components/FinalCta.jsx';
import Footer from './components/Footer.jsx';
import BookingModal from './components/BookingModal.jsx';

const TRACKED_SECTIONS = ['top', 'how', 'about', 'specialists', 'articles', 'faq'];

export default function App() {
  const { isLit, toggleLamp } = useTheme();

  const [activeSection, setActiveSection] = useState('top');
  const [selectedMood, setSelectedMood] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedSpecialist, setSelectedSpecialist] = useState(null);

  const openBooking = useCallback((specialist = null) => {
    setSelectedSpecialist(specialist);
    setBookingOpen(true);
  }, []);

  const handleNavigate = useCallback((href, sectionId) => {
    if (!href || !href.startsWith('#')) return;
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('top');
    } else {
      const dest = document.querySelector(href);
      if (dest) dest.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (sectionId) setActiveSection(sectionId);
    }
    window.history.replaceState(null, '', href);
  }, []);

  const handleSelectMood = useCallback((mood) => {
    setSelectedMood(mood);
    const dest = document.getElementById('specialists');
    if (dest) {
      dest.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection('specialists');
      window.history.replaceState(null, '', '#specialists');
    }
  }, []);

  const handleScrollCue = useCallback(() => {
    const next = document.getElementById('trust-band') || document.getElementById('how');
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 240) {
        setActiveSection('top');
        return;
      }
      const probeY = window.innerHeight * 0.36;
      let current = 'top';
      for (const id of TRACKED_SECTIONS) {
        if (id === 'top') continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const handleHeroClick = (e) => {
    const anchor = e.target.closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (href === '#book' || anchor.id === 'book') {
      e.preventDefault();
      openBooking(null);
    } else if (href === '#about') {
      e.preventDefault();
      handleNavigate('#about', 'about');
    }
  };

  return (
    <div className="min-h-[100svh] bg-paper text-ink-body transition-colors duration-700 ease-in-out dark:bg-[#141210] dark:text-[#B8B0A8]">
      <ScrollProgressBar />
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBooking={() => openBooking(null)}
      />

      <div
        id="top"
        onClick={handleHeroClick}
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-wesal transition-colors duration-700 ease-in-out"
      >
        <SceneDefs />
        <div aria-hidden="true" className="h-[72px] shrink-0" />
        <Hero
          isOn={isLit}
          onToggleLamp={toggleLamp}
          selectedMoodId={selectedMood?.id || null}
          onSelectMood={handleSelectMood}
          onScrollCue={handleScrollCue}
        />
      </div>

      <div id="trust-band" className="scroll-mt-16">
        <TrustBand />
      </div>
      <Stats />
      <HowItWorks />
      <About />
      <MissionVision />
      <Specialists
        activeMood={selectedMood}
        onClearMood={() => setSelectedMood(null)}
        onBookSpecialist={openBooking}
        onOpenBookingWithMood={() => openBooking(null)}
      />
      <Articles onOpenBooking={() => openBooking(null)} />
      <Testimonials />
      <Crisis />
      <Faq />
      <FinalCta onOpenBooking={() => openBooking(null)} />
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => openBooking(null)}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialSpecialist={selectedSpecialist}
        initialTopic={selectedMood?.topic || null}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
