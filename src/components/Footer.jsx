import { ArrowUp, FileText, Github, Mail, Snowflake } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/portfolioData';
import LinkedInLogo from './LinkedInLogo';
import SnowfallCanvas from './SnowfallCanvas';

export default function Footer({ motionPaused, onOpenResume }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-frost)] bg-[var(--bg-elevated)] py-14">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <SnowfallCanvas paused={motionPaused} density={32} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-primary)]">
                <Snowflake className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-medium text-[var(--text-primary)]">
                {SITE_CONFIG.name}
              </span>
            </a>
            <p className="mt-3 max-w-sm font-display text-sm italic text-[var(--text-secondary)]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
              {SITE_CONFIG.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:col-span-2 md:justify-end">
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="frost-card flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            {SITE_CONFIG.socials.linkedin && (
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="frost-card flex h-10 w-10 items-center justify-center rounded-xl"
              >
                <LinkedInLogo className="h-5 w-5" />
              </a>
            )}
            {onOpenResume && (
              <button
                type="button"
                onClick={onOpenResume}
                aria-label="Open Resume page"
                title="Open Resume page"
                className="frost-card flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {SITE_CONFIG.socials.email && (
              <a
                href={`mailto:${SITE_CONFIG.socials.email}`}
                aria-label="Email"
                className="frost-card flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href="#hero"
              aria-label="Back to top"
              title="Back to top"
              className="frost-card flex h-10 w-10 items-center justify-center rounded-xl text-[var(--accent-primary)] hover:-translate-y-0.5"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {year} {SITE_CONFIG.name}. Crafted with React, Tailwind CSS &amp; Framer Motion.</p>
          <p className="font-mono tracking-[0.12em] uppercase">Winter Edition</p>
        </div>
      </div>
    </footer>
  );
}
