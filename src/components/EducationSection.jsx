import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

export default function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Building a strong theoretical and practical foundation in Computer Science Engineering."
        />

        <div className="relative mt-14 pl-8 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-[var(--accent-primary)]/70 before:via-[var(--border-frost)] before:to-transparent sm:pl-12">
          {EDUCATION_TIMELINE.map((edu) => (
            <motion.article
              key={edu.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="frost-card relative rounded-3xl p-7 sm:p-9"
            >
              <span
                aria-hidden="true"
                className="absolute top-9 -left-[27px] flex h-5 w-5 items-center justify-center rounded-full border border-[var(--accent-primary)] bg-[var(--bg-page)] sm:-left-[43px]"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-medium tracking-[0.15em] text-[var(--accent-primary)] uppercase">
                      {edu.period}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
                      {edu.title}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--accent-secondary)]">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  {edu.location}
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
                {edu.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
