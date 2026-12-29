import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolioData';
import LinkedInLogo from './LinkedInLogo';
import SectionHeading from './SectionHeading';

export default function ContactSection() {
  const formRef = useRef(null);
  const announcerRef = useRef(null);
  const announceTimerRef = useRef(null);
  const flaggedRef = useRef(new WeakSet());
  const announcedRef = useRef(new WeakSet());

  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();

    const linkError = (el, shown) => {
      const errorId = el.dataset?.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el) => {
      const errorEl = document.getElementById(el.dataset.error);
      if (!errorEl || !announcerRef.current) return;
      const label = el.labels?.[0]?.textContent?.replace(/\*/g, '').trim() || '';
      const text = errorEl.textContent?.trim() || '';
      window.clearTimeout(announceTimerRef.current);
      announcerRef.current.textContent = '';
      announceTimerRef.current = window.setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = label ? `${label}: ${text}` : text;
        }
      }, 450);
    };

    const syncAria = (el, announce = false) => {
      if (!el?.matches?.('input, textarea')) return;
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (invalid) {
        if (announce && !announcedRef.current.has(el)) {
          announceError(el);
          announcedRef.current.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flaggedRef.current.add(el);
      } else if (flaggedRef.current.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flaggedRef.current.delete(el);
        announcedRef.current.delete(el);
      }
    };

    const updateFallback = (el) => {
      const isValid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !isValid);
      el.classList.toggle('user-valid-fallback', isValid);
      syncAria(el, !isValid);
    };

    form.querySelectorAll('input, textarea').forEach((el) => el.setAttribute('aria-invalid', 'false'));

    const onBlur = (e) => {
      const el = e.target;
      if (!el?.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (state.hasInteracted) updateFallback(el);
      } else {
        syncAria(el, true);
      }
    };

    const onInput = (e) => {
      const el = e.target;
      if (!el?.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (state.hasBlurred) updateFallback(el);
      } else if (el.hasAttribute('aria-invalid')) {
        syncAria(el);
      }
    };

    const onInvalid = (e) => {
      const el = e.target;
      if (!el?.matches?.('input, textarea')) return;
      announcedRef.current.add(el);
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallback(el);
      } else {
        syncAria(el);
      }
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      window.clearTimeout(announceTimerRef.current);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (SITE_CONFIG.formEndpoint) {
      setIsSubmitting(true);
      setStatus({ type: 'idle', message: '' });
      try {
        const res = await fetch(SITE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        });
        if (res.ok) {
          setStatus({
            type: 'success',
            message: 'Thank you for reaching out! Your message has been sent successfully.',
          });
          form.reset();
        } else {
          setStatus({
            type: 'error',
            message: 'Unable to send right now. Please try again later or reach out on GitHub.',
          });
        }
      } catch {
        setStatus({
          type: 'error',
          message: 'Network error while sending message. Please check your connection and try again.',
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (SITE_CONFIG.socials.email) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${SITE_CONFIG.socials.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        message: 'Opening your email app with your message pre-filled. Thank you for connecting!',
      });
      return;
    }

    setStatus({
      type: 'info',
      message:
        'Form validated! Connect your Formspree endpoint or email address in src/config/portfolioData.js to enable live delivery.',
    });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle twilight glow — zero generated images */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[28rem] bg-[radial-gradient(ellipse_at_50%_100%,rgba(155,197,183,0.09),transparent_68%)]"
      />

      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Extraordinary."
          subtitle="Have an idea, opportunity or interesting project? Let's connect and create something meaningful."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="frost-card flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
                Connect Directly
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                Open to software engineering internships, full-stack &amp; AI collaborations, hackathons, and technical leadership opportunities.
              </p>

              <div className="mt-8 space-y-3.5">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--border-frost-strong)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-badge)] text-[var(--accent-primary)]">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[var(--accent-primary)] uppercase">GitHub</p>
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      github.com/Priya-P350
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--border-frost-strong)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-badge)]">
                    <LinkedInLogo className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[var(--accent-primary)] uppercase">LinkedIn</p>
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      linkedin.com/in/priya-kumari-patel-a2a1272a4
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-badge)] text-[var(--accent-primary)]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[var(--accent-primary)] uppercase">Email</p>
                    {SITE_CONFIG.socials.email ? (
                      <a
                        href={`mailto:${SITE_CONFIG.socials.email}`}
                        className="truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                      >
                        {SITE_CONFIG.socials.email}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-[var(--text-muted)]">
                        priyapatel36306@gmail.com
                      </p>
                    )}
                  </div>
                </div>

                {SITE_CONFIG.phone && (
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="flex items-center gap-4 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--border-frost-strong)]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-badge)] text-[var(--accent-primary)]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-[var(--accent-primary)] uppercase">Phone</p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {SITE_CONFIG.phone}
                      </p>
                    </div>
                  </a>
                )}

                <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-frost)] bg-[var(--bg-input)] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-badge)] text-[var(--accent-secondary)]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[var(--accent-secondary)] uppercase">Location</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-[var(--border-subtle)] pt-5 font-display text-sm italic text-[var(--text-muted)]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            aria-labelledby="contact-form-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="frost-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <h3 id="contact-form-heading" className="font-display text-2xl font-medium text-[var(--text-primary)]">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Fields marked with <span aria-hidden="true" className="text-[var(--accent-primary)]">*</span>
              <span className="visually-hidden">an asterisk</span> are required.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Full Name <span aria-hidden="true" className="text-[var(--accent-primary)]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  enterKeyHint="next"
                  data-error="contact-name-error"
                  placeholder="Your name"
                  className="form-field-input w-full rounded-xl px-4 py-3"
                />
                <p id="contact-name-error" className="field-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Please enter your name (at least 2 characters).
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Email Address <span aria-hidden="true" className="text-[var(--accent-primary)]">*</span>
                </label>
                <span id="contact-email-hint" className="mb-1.5 block text-xs text-[var(--text-muted)]">
                  Format: you@example.com
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-describedby="contact-email-hint"
                  data-error="contact-email-error"
                  placeholder="you@example.com"
                  className="form-field-input w-full rounded-xl px-4 py-3"
                />
                <p id="contact-email-error" className="field-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Enter a valid email address in the format you@example.com.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Message <span aria-hidden="true" className="text-[var(--accent-primary)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  enterKeyHint="send"
                  data-error="contact-message-error"
                  placeholder="Tell me about your idea, opportunity, or project..."
                  className="form-field-input w-full resize-y rounded-xl px-4 py-3"
                />
                <p id="contact-message-error" className="field-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Please write a short message (at least 10 characters).
                </p>
              </div>

              <div aria-hidden="true" className="visually-hidden">
                <label htmlFor="contact-website">Leave this blank</label>
                <input id="contact-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary-winter inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-2xl border p-4 text-sm ${
                    status.type === 'success'
                      ? 'border-[var(--status-success-border)]/50 bg-[var(--status-success-border)]/10 text-[var(--status-success)]'
                      : status.type === 'error'
                        ? 'border-[var(--status-error-border)]/50 bg-[var(--status-error-bg)] text-[var(--status-error)]'
                        : 'border-[var(--border-frost-strong)]/40 bg-[var(--bg-badge)] text-[var(--text-primary)]'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
