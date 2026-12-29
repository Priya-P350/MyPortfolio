import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex max-w-3xl flex-col gap-3 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] text-[var(--accent-primary)] uppercase">
          <span className="h-px w-5 bg-[var(--accent-primary)]/60" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="frost-heading-accent frost-heading-animated font-display text-3xl leading-[1.15] font-medium tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
