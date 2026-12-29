import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ChevronDown, FileText, Github, Mail, MapPin } from 'lucide-react';
import { HERO_ROLES, SITE_CONFIG } from '../config/portfolioData';
import LinkedInLogo from './LinkedInLogo';

export default function HeroSection({ onOpenResume }) {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-28"
    >
      {/* Pure CSS / SVG Minimal Winter Horizon */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="h-32 w-full sm:h-44 lg:h-52"
        >
          <path
            d="M0,175 L155,112 L310,152 L485,84 L670,138 L855,70 L1055,134 L1235,88 L1440,148 L1440,240 L0,240 Z"
            fill="var(--ridge-far)"
          />
          <path
            d="M0,175 L155,112 L310,152 L485,84 L670,138 L855,70 L1055,134 L1235,88 L1440,148"
            fill="none"
            stroke="var(--ridge-line)"
            strokeWidth="1.2"
          />
          <path
            d="M0,208 L210,148 L415,186 L620,132 L815,176 L1010,126 L1220,178 L1440,142 L1440,240 L0,240 Z"
            fill="var(--ridge-near)"
          />
        </svg>
      </div>

      {/* Subtle ambient frost glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[12%] -z-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(144,213,255,0.22),transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-8%] -z-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(144,213,255,0.16),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)] uppercase"
          >
            <span className="h-px w-8 bg-[var(--accent-primary)]/70" aria-hidden="true" />
            <span>Winter Wonderland</span>
            <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
            <span className="text-[var(--accent-secondary)]">Beyond the Ordinary</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl xl:text-[4.5rem]"
          >
            Hi, I&apos;m{' '}
            <span className="frost-heading-accent frost-heading-animated">
              {SITE_CONFIG.name}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-2xl text-lg font-medium tracking-tight text-[var(--accent-secondary)] sm:text-xl md:text-2xl"
          >
            Building Intelligent Experiences Through Code, Creativity &amp; Innovation.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            I&apos;m a Computer Science Engineering student passionate about Full Stack Development, Artificial Intelligence, Data Structures and Problem Solving. I love transforming ideas into meaningful digital experiences.
          </motion.p>

          {/* Subtle role list */}
          <motion.ul
            variants={item}
            aria-label="Roles and focus areas"
            className="mt-7 flex flex-wrap gap-2.5"
          >
            {HERO_ROLES.map((role) => (
              <li
                key={role}
                className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md sm:text-sm"
              >
                {role}
              </li>
            ))}
          </motion.ul>

          {/* Primary CTAs */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="btn-primary-winter group inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold sm:text-base"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="frost-card inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:-translate-y-0.5 hover:text-[var(--accent-primary)] sm:text-base"
            >
              <FileText className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              View Resume
            </button>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-80 sm:text-base"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Social row with official LinkedIn logo */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]"
          >
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>

            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[var(--accent-primary)]"
            >
              <LinkedInLogo className="h-4.5 w-4.5 shrink-0" />
              <span>priya-kumari-patel-a2a1272a4</span>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.socials.email}`}
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.socials.email}
            </a>

            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              Bhopal, India
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Gentle scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)] md:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
