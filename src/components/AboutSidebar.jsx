import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Mail, MapPin, User, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolioData';
import LinkedInLogo from './LinkedInLogo';
import ProfilePhotoCard from './ProfilePhotoCard';

export default function AboutSidebar({ open, onOpen, onClose, onOpenResume }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      {/* Persistent Docked Side Tab */}
      <button
        type="button"
        onClick={onOpen}
        aria-expanded={open}
        aria-controls="about-sidebar-drawer"
        aria-label="Open About Me sidebar"
        className="group fixed top-1/2 right-0 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-l-2xl border border-r-0 border-[#90D5FF] bg-[var(--bg-card)] px-2.5 py-4 text-[var(--text-primary)] shadow-[0_14px_34px_-12px_rgba(27,111,168,0.28)] backdrop-blur-xl transition-all duration-250 hover:bg-[#90D5FF] hover:text-[#0b223d]"
      >
        <User className="h-4 w-4 text-[var(--accent-primary)] transition-colors group-hover:text-[#0b223d]" aria-hidden="true" />
        <span
          className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          About Me
        </span>
      </button>

      {/* Backdrop + Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="about-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={onClose}
              aria-hidden="true"
              className="fixed inset-0 z-[70] bg-[#07162a]/45 backdrop-blur-sm"
            />

            <motion.aside
              key="about-drawer"
              id="about-sidebar-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="about-sidebar-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col border-l border-[#90D5FF]/60 bg-[var(--bg-drawer)] shadow-2xl backdrop-blur-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
                <div>
                  <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-[var(--accent-primary)] uppercase">
                    Quick Profile
                  </p>
                  <h2
                    id="about-sidebar-title"
                    className="font-display text-xl font-bold text-[var(--text-primary)]"
                  >
                    About Me
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close About Me sidebar"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#90D5FF]/60 bg-[var(--bg-badge)] text-[var(--text-primary)] transition-colors hover:bg-[#90D5FF] hover:text-[#0b223d]"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                <div className="flex items-center gap-4">
                  <ProfilePhotoCard compact />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {SITE_CONFIG.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--accent-primary)]">
                      Full Stack Developer &amp; AI Enthusiast
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <p>
                    Third-year Computer Science undergraduate at{' '}
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {SITE_CONFIG.institution}
                    </strong>{' '}
                    ({SITE_CONFIG.yearLabel}).
                  </p>
                  <p>
                    Passionate about scalable full-stack web apps, AI/LLM systems, cybersecurity deception, and competitive programming — alongside international leadership through Rotaract (RID 3040).
                  </p>
                </div>

                {/* Quick Contact & Links */}
                <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                  <a
                    href={SITE_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[#90D5FF]/60 bg-[var(--bg-card)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#90D5FF] hover:bg-[var(--bg-badge)]"
                  >
                    <LinkedInLogo className="h-5 w-5 shrink-0" />
                    <span className="truncate">linkedin.com/in/priya-kumari-patel-a2a1272a4</span>
                  </a>

                  <a
                    href={SITE_CONFIG.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[#90D5FF]/60 bg-[var(--bg-card)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#90D5FF] hover:bg-[var(--bg-badge)]"
                  >
                    <Github className="h-4.5 w-4.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="truncate">github.com/Priya-P350</span>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.socials.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-[#90D5FF]/60 bg-[var(--bg-card)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#90D5FF] hover:bg-[var(--bg-badge)]"
                  >
                    <Mail className="h-4.5 w-4.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="truncate">{SITE_CONFIG.socials.email}</span>
                  </a>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex gap-3 border-t border-[var(--border-subtle)] px-6 py-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                  className="btn-primary-winter inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Open Resume
                </button>
                <a
                  href="#about"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-[#90D5FF] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-badge)]"
                >
                  More
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
