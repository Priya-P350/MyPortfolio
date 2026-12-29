import { motion } from 'framer-motion';
import { Award, CheckCircle2, Globe2, HeartHandshake, Sparkles, Users } from 'lucide-react';
import { LEADERSHIP_DATA } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

export default function LeadershipSection() {
  return (
    <section id="leadership" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Service"
          title="Leadership Beyond Code"
          subtitle="Driving international collaborations, community initiatives, and team-led impact through Rotaract."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="frost-card flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-primary)]">
                  <Globe2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
                    {LEADERSHIP_DATA.organization}
                  </h3>
                  <p className="font-mono text-xs tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
                    Rotary International District · {LEADERSHIP_DATA.district}
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {LEADERSHIP_DATA.roles.map((role) => (
                  <div
                    key={role.title}
                    className="rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-5"
                  >
                    <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                      {role.period}
                    </span>
                    <h4 className="mt-1.5 font-display text-lg font-medium text-[var(--text-primary)]">
                      {role.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {role.focus}
                    </p>
                  </div>
                ))}
              </div>

              <h4 className="mt-8 flex items-center gap-2 font-sans text-sm font-semibold tracking-wide text-[var(--text-primary)] uppercase">
                <Users className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                Responsibilities &amp; Impact
              </h4>
              <ul className="mt-4 space-y-3">
                {LEADERSHIP_DATA.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-[var(--border-frost-strong)]/40 bg-[var(--bg-badge)] p-4 sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-frost)] bg-[var(--bg-input)] text-[var(--accent-primary)]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--accent-primary)] uppercase">
                  Recognition
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  {LEADERSHIP_DATA.recognition}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="frost-card grid grid-cols-2 gap-4 rounded-3xl p-6"
            >
              <div className="rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-4">
                <p className="font-display text-3xl font-medium text-[var(--accent-primary)]">5–6</p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[var(--text-secondary)]">
                  International Exchanges (Nepal &amp; Sri Lanka)
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-4">
                <p className="font-display text-3xl font-medium text-[var(--accent-secondary)]">50+</p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[var(--text-secondary)]">
                  District Exchanges (Gujarat, Coimbatore, Delhi &amp; Mumbai)
                </p>
              </div>
            </motion.div>

            {LEADERSHIP_DATA.initiatives.map((initiative, idx) => (
              <motion.article
                key={initiative.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.12 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="frost-card flex flex-1 flex-col justify-between rounded-3xl p-6 hover:-translate-y-1 sm:p-7"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-frost)] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[11px] text-[var(--accent-primary)]">
                    {idx === 0 ? (
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <HeartHandshake className="h-3 w-3" aria-hidden="true" />
                    )}
                    {initiative.tag}
                  </span>
                  <h4 className="mt-4 font-display text-xl font-medium text-[var(--text-primary)]">
                    {initiative.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                    {initiative.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
