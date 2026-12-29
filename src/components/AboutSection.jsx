import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Globe2, Terminal, Trophy, User } from 'lucide-react';
import { ABOUT_STATS, SITE_CONFIG } from '../config/portfolioData';
import SectionHeading from './SectionHeading';
import ProfilePhotoCard from './ProfilePhotoCard';

const STAT_ICONS = {
  code: Code2,
  terminal: Terminal,
  trophy: Trophy,
  globe: Globe2,
};

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frameId;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round((1 - Math.pow(1 - progress, 3)) * value));
      if (progress < 1) frameId = window.requestAnimationFrame(step);
    };
    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function AboutSection({ onOpenSidebar }) {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="A Little About Me"
          subtitle="Combining engineering discipline, creative curiosity, and people-first leadership."
        />

        {/* Dedicated Photo Section + About Narrative */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Picture Frame Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none"
          >
            <ProfilePhotoCard />
          </motion.div>

          {/* Bio + Stats */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="frost-card rounded-3xl p-7 sm:p-9"
            >
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.03rem]">
                <p>
                  I&apos;m <strong className="font-semibold text-[var(--text-primary)]">{SITE_CONFIG.name}</strong>, a third-year Computer Science Engineering student at{' '}
                  <strong className="font-medium text-[var(--accent-primary)]">{SITE_CONFIG.institution}</strong>.
                </p>
                <p>
                  I&apos;m passionate about developing scalable web applications, exploring Artificial Intelligence and solving complex programming challenges.
                </p>
                <p>
                  My interests include Full Stack Development, AI-powered applications, Machine Learning, Data Structures and Algorithms, and building technology-driven solutions.
                </p>
                <p>
                  Beyond coding, I actively participate in technical events, hackathons and leadership initiatives, where I collaborate with people, manage teams and turn ideas into impactful projects.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#90D5FF] bg-[var(--bg-badge)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                    B.Tech CSE · 3rd Year
                  </span>
                  <span className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] px-3.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                    TIT &amp; Science, Bhopal
                  </span>
                  <span className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] px-3.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                    Rotaract · RID 3040
                  </span>
                </div>

                {onOpenSidebar && (
                  <button
                    type="button"
                    onClick={onOpenSidebar}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#90D5FF] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[#90D5FF] hover:text-[#0b223d]"
                  >
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Quick Sidebar
                  </button>
                )}
              </div>
            </motion.article>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_STATS.map((stat, idx) => {
                const Icon = STAT_ICONS[stat.icon] || Code2;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="frost-card flex items-start gap-4 rounded-3xl p-5 hover:-translate-y-1 sm:p-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#90D5FF]/70 bg-[var(--bg-badge)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
                        {typeof stat.value === 'number' ? (
                          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                        ) : (
                          stat.customValue
                        )}
                      </p>
                      <h3 className="mt-0.5 font-sans text-sm font-semibold text-[var(--accent-primary)]">
                        {stat.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {stat.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
