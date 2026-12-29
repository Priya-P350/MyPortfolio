import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, Code2, Sparkles, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

function getAchievementIcon(category) {
  switch (category) {
    case 'Leadership & Hackathon':
      return Sparkles;
    case 'Rotaract Recognition':
      return Award;
    case 'Problem Solving':
      return Code2;
    case 'Research':
      return BookOpen;
    default:
      return Trophy;
  }
}

export default function AchievementsSection() {
  const featured = ACHIEVEMENTS.find((a) => a.featured);
  const rest = ACHIEVEMENTS.filter((a) => !a.featured);

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Hackathons & Achievements"
          subtitle="A timeline of competitive programming consistency, national hackathon leadership, builds, and recognitions."
        />

        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="frost-card relative mt-14 overflow-hidden rounded-[2rem] border-[var(--border-frost-strong)]/40 p-7 sm:p-9"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-frost-strong)]/40 bg-[var(--bg-badge)] px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--accent-primary)] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {featured.badge}
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                  {featured.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] px-4 py-3">
                  <Calendar className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase">Dates</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">3–5 April 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] px-4 py-3">
                  <Users className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase">Scale</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">500+ Innovators</p>
                  </div>
                </div>
                <div className="col-span-2 flex items-center gap-3 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] px-4 py-3 sm:col-span-1 lg:col-span-1">
                  <Trophy className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase">Prize Pool</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">₹1,00,000+</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <ol className="relative mt-12 space-y-5 before:absolute before:top-4 before:bottom-4 before:left-[19px] before:w-px before:bg-gradient-to-b before:from-[var(--accent-primary)]/50 before:via-[var(--border-frost)] before:to-transparent md:before:left-1/2 md:before:-translate-x-px">
          {rest.map((item, idx) => {
            const Icon = getAchievementIcon(item.category);
            const isLeft = idx % 2 === 0;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-[12px] z-10 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--accent-primary)] bg-[var(--bg-page)] md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                </span>

                <div
                  className={`pl-11 md:pl-0 ${
                    isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
                  }`}
                >
                  <article className="frost-card rounded-3xl p-6 hover:-translate-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[var(--accent-primary)] uppercase">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-secondary)]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-medium text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </article>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
