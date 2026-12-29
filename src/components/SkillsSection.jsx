import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layout, Server, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  cpu: Cpu,
  sparkles: Sparkles,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Foundations"
          subtitle="Languages, frameworks, databases, and core computer science fundamentals I build with."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="frost-card group relative flex flex-col rounded-3xl p-6 hover:-translate-y-1 sm:p-7"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-badge)] text-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-frost-strong)] hover:text-[var(--accent-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
