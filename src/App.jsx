import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import SnowfallCanvas from './components/SnowfallCanvas';
import CursorParticles from './components/CursorParticles';
import WinterLoader from './components/WinterLoader';
import Navbar from './components/Navbar';
import AboutSidebar from './components/AboutSidebar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import LeadershipSection from './components/LeadershipSection';
import AchievementsSection from './components/AchievementsSection';
import CertificationsSection from './components/CertificationsSection';
import ResumeSection from './components/ResumeSection';
import EducationSection from './components/EducationSection';
import ResearchSection from './components/ResearchSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const THEME_STORAGE_KEY = 'winter-portfolio-theme-v4';

export default function App() {
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [motionPaused, setMotionPaused] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [view, setView] = useState(() => {
    if (typeof window === 'undefined') return 'portfolio';
    return window.location.hash === '#/resume' ? 'resume' : 'portfolio';
  });

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timer);
  }, [loading]);

  // Sync separate Resume page view with browser hash history (#/resume)
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/resume') {
        setView('resume');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (view === 'resume') {
        setView('portfolio');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [view]);

  const handleOpenResume = useCallback(() => {
    setView('resume');
    if (window.location.hash !== '#/resume') {
      window.history.pushState(null, '', '#/resume');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleGoHome = useCallback((targetHref = '#hero') => {
    setView('portfolio');
    if (window.location.hash === '#/resume') {
      window.history.pushState(null, '', targetHref);
    }
    window.requestAnimationFrame(() => {
      if (targetHref && targetHref !== '#hero') {
        const el = document.querySelector(targetHref);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== THEME_STORAGE_KEY) return;
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (!meta) return;
      meta.content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light';
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggleTheme = useCallback(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;

    const current = meta.content === 'dark' ? 'dark' : 'light';
    const next = current === 'light' ? 'dark' : 'light';
    meta.content = next;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleToggleMotion = useCallback(() => {
    setMotionPaused((prev) => !prev);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-motion-paused={motionPaused ? 'true' : 'false'}
        className="relative min-h-svh overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)]"
      >
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-xl focus:bg-[#90D5FF] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#0b223d] focus:shadow-xl"
        >
          Skip to main content
        </a>

        <WinterLoader visible={loading} />

        {/* Global Continuous Falling Winter Snowfall */}
        <div className="pointer-events-none fixed inset-0 z-[15] overflow-hidden" aria-hidden="true">
          <SnowfallCanvas paused={motionPaused} density={130} fullScreen />
        </div>

        {/* Interactive Cursor Snow Particles */}
        <CursorParticles paused={motionPaused} />

        {/* Frosted Navigation */}
        <Navbar
          view={view}
          motionPaused={motionPaused}
          onToggleMotion={handleToggleMotion}
          onToggleTheme={handleToggleTheme}
          onOpenAboutSidebar={() => setSidebarOpen(true)}
          onOpenResume={handleOpenResume}
          onGoHome={handleGoHome}
        />

        {/* Slide-Out About Me Sidebar */}
        <AboutSidebar
          open={sidebarOpen}
          onOpen={() => setSidebarOpen(true)}
          onClose={() => setSidebarOpen(false)}
          onOpenResume={handleOpenResume}
        />

        {/* Switch cleanly between Main Portfolio and Separate Resume Page */}
        <main id="main-content" className="relative z-20">
          {view === 'resume' ? (
            <ResumeSection onBack={() => handleGoHome('#hero')} />
          ) : (
            <>
              <HeroSection onOpenResume={handleOpenResume} />
              <AboutSection onOpenSidebar={() => setSidebarOpen(true)} />
              <SkillsSection />
              <ProjectsSection />
              <LeadershipSection />
              <AchievementsSection />
              <CertificationsSection />
              <EducationSection />
              <ResearchSection />
              <ContactSection />
            </>
          )}
        </main>

        <Footer motionPaused={motionPaused} onOpenResume={handleOpenResume} />
      </div>
    </MotionConfig>
  );
}
