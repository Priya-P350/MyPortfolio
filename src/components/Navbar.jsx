import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Pause, Play, Snowflake, Sun, User, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/portfolioData';

export default function Navbar({
  view = 'portfolio',
  motionPaused,
  onToggleMotion,
  onToggleTheme,
  onOpenAboutSidebar,
  onOpenResume,
  onGoHome,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');

  useEffect(() => {
    if (view !== 'portfolio') return;
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href);
          return;
        }
      }
      setActiveHref('#hero');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [view]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (view !== 'portfolio') {
      onGoHome(href);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled ? 'frost-nav border-[var(--border-frost-strong)]/35' : 'frost-nav'
        }`}
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            if (view !== 'portfolio') {
              e.preventDefault();
              onGoHome('#hero');
            }
          }}
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2"
          aria-label={`${SITE_CONFIG.name} — Back to top`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-primary)] transition-transform duration-500 group-hover:rotate-45">
            <Snowflake className="h-4.5 w-4.5 stroke-[1.6]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
              {SITE_CONFIG.shortName}
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
              Portfolio
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = view === 'portfolio' && activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (view !== 'portfolio') {
                    e.preventDefault();
                    onGoHome(link.href);
                  }
                }}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-[var(--border-frost)] bg-[var(--bg-badge)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenResume}
            aria-current={view === 'resume' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
              view === 'resume'
                ? 'border border-[#90D5FF] bg-[#90D5FF] text-[#0b223d]'
                : 'text-[var(--accent-primary)] hover:bg-[var(--bg-badge)]'
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </button>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAboutSidebar}
            aria-label="Open About Me sidebar"
            title="About Me sidebar"
            className="hidden h-10 items-center gap-1.5 rounded-xl border border-[#90D5FF] bg-[var(--bg-badge)] px-3 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[#90D5FF] hover:text-[#0b223d] xl:inline-flex"
          >
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            Profile
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionPaused ? 'Play ambient snowfall and motion' : 'Pause ambient snowfall and motion'}
            title={motionPaused ? 'Resume snow' : 'Pause snow'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-frost)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-frost-strong)] hover:text-[var(--accent-primary)]"
          >
            {motionPaused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-frost)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-frost-strong)] hover:text-[var(--accent-primary)]"
            title="Switch between light and dark winter palette"
          >
            <span className="theme-icon-sun items-center justify-center">
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span className="visually-hidden">Switch to light winter theme</span>
            </span>
            <span className="theme-icon-moon items-center justify-center">
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span className="visually-hidden">Switch to dark winter theme</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-frost)] bg-[var(--bg-card)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="frost-nav mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (view !== 'portfolio') e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    view === 'portfolio' && activeHref === link.href
                      ? 'border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-badge)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="btn-primary-winter mt-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Open Resume Page
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
