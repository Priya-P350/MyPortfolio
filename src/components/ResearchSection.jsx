import { motion } from 'framer-motion';
import { BookOpen, Brain, Compass, Layers, Network, Scale, ShieldCheck } from 'lucide-react';
import { RESEARCH_INTERESTS } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  brain: Brain,
  shield: ShieldCheck,
  layers: Layers,
  network: Network,
  scale: Scale,
  compass: Compass,
};

export default function ResearchSection() {
  return (
    <section id="research" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Research & Interests"
          title="Exploring the Future"
          subtitle="Areas where curiosity, systems thinking, and applied intelligence come together."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_INTERESTS.map((interest, idx) => {
            const Icon = ICON_MAP[interest.icon] || Brain;
            return (
              <motion.article
                key={interest.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="frost-card group flex flex-col justify-between rounded-3xl p-6 hover:-translate-y-1 sm:p-7"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium text-[var(--text-primary)]">
                    {interest.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {interest.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="frost-card mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-secondary)]">
              <BookOpen className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--accent-primary)] uppercase">
                Current Exploration
              </p>
              <h3 className="mt-1 font-display text-xl font-medium text-[var(--text-primary)]">
                Applied AI Security, Offline Local LLMs &amp; Fair Matching
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Building on my college journal research paper contribution, I continue exploring smart-home deception telemetry, privacy-preserving local inference, and skill-based KNN candidate evaluation.
              </p>
            </div>
          </div>
          <a
            href="#projects"
            className="shrink-0 rounded-full border border-[var(--border-frost-strong)] bg-[var(--bg-badge)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--bg-card-hover)]"
          >
            View Related Builds
          </a>
        </motion.div>
      </div>
    </section>
  );
}
