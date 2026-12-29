import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Lock } from 'lucide-react';
import { FEATURED_PROJECTS } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

export default function ProjectsSection() {
  const lead = FEATURED_PROJECTS.find((p) => p.featured) || FEATURED_PROJECTS[0];
  const others = FEATURED_PROJECTS.filter((p) => p.id !== lead.id);

  const renderActions = (project) => (
    <div className="flex flex-wrap items-center gap-3">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--border-frost-strong)] bg-[var(--bg-badge)] px-5 py-2 text-sm font-semibold text-[var(--accent-primary)] transition-all hover:-translate-y-0.5"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          View GitHub
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <span
          title="Repository URL placeholder — update githubUrl in src/config/portfolioData.js when published"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-dashed border-[var(--border-frost)] bg-[var(--bg-input)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] sm:text-sm"
        >
          <Lock className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
          GitHub link coming soon
        </span>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-winter inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
        >
          Live Demo
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Projects"
          title="Things I've Built"
          subtitle="A focused collection of my work across cybersecurity deception, local AI systems, full-stack platforms, machine learning, and hackathons."
        />

        {/* Lead Featured Project (Pure Editorial Typography — Zero Generated Images) */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="frost-card group relative mt-14 overflow-hidden rounded-[2rem] border-[var(--border-frost-strong)]/35 p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-4xl font-medium italic text-[var(--accent-primary)]/90 sm:text-5xl">
                  {lead.number}
                </span>
                <span className="h-px w-8 bg-[var(--border-frost-strong)]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
                  {lead.category}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl leading-tight font-medium text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                {lead.title}
              </h3>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {lead.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Technologies used in ${lead.title}`}>
                {lead.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-badge)] px-3.5 py-1 font-mono text-xs text-[var(--accent-primary)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-[var(--border-subtle)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  Key Highlights
                </p>
                <ul className="mt-4 space-y-3.5">
                  {lead.highlights.map((item) => (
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

              {renderActions(lead)}
            </div>
          </div>
        </motion.article>

        {/* Remaining Projects Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {others.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="frost-card group flex flex-col justify-between rounded-3xl p-7 hover:-translate-y-1 sm:p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-3xl font-medium italic text-[var(--accent-primary)]/85">
                    {project.number}
                  </span>
                  <span className="text-right font-mono text-[11px] tracking-[0.14em] text-[var(--accent-secondary)] uppercase">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl leading-snug font-medium text-[var(--text-primary)]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                <ul className="mb-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {renderActions(project)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
