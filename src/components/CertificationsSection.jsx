import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { CERTIFICATIONS } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

const CUSTOM_CERTS_KEY = 'priya-portfolio-custom-certs-v1';

function getIssuerInitials(issuer = '') {
  const map = {
    Microsoft: 'MS',
    ServiceNow: 'SN',
    SAP: 'SAP',
    AMD: 'AMD',
  };
  if (map[issuer]) return map[issuer];
  return (
    issuer
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'C'
  );
}

export default function CertificationsSection() {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [customCerts, setCustomCerts] = useState(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_CERTS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [formState, setFormState] = useState({
    title: '',
    issuer: '',
    date: '',
    credentialId: '',
    credentialUrl: '',
    note: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_CERTS_KEY, JSON.stringify(customCerts));
    } catch {
      // Ignore storage access errors
    }
  }, [customCerts]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && modalOpen) setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const normalizedQuery = query.trim().toLowerCase();
  const allCertifications = [...CERTIFICATIONS, ...customCerts];
  const visibleCerts = allCertifications.filter((c) => {
    if (!normalizedQuery) return true;
    return [c.title, c.issuer, c.date, c.note, c.credentialId].some((f) =>
      String(f || '').toLowerCase().includes(normalizedQuery)
    );
  });

  const handleAddCert = (e) => {
    e.preventDefault();
    const title = formState.title.trim();
    const issuer = formState.issuer.trim();
    if (!title || !issuer) {
      setFormError('Please enter both the certification title and issuing organization.');
      return;
    }

    const url = formState.credentialUrl.trim();
    if (url && !/^https?:\/\//i.test(url) && !url.startsWith('/')) {
      setFormError('Verification link should start with https:// or /');
      return;
    }

    const newCert = {
      id: `custom-${Date.now()}`,
      title,
      issuer,
      date: formState.date.trim() || 'Completed',
      credentialId: formState.credentialId.trim(),
      credentialUrl: url,
      note: formState.note.trim(),
      category: 'Certification',
      isCustom: true,
    };

    setCustomCerts((prev) => [newCert, ...prev]);
    setFormState({ title: '', issuer: '', date: '', credentialId: '', credentialUrl: '', note: '' });
    setFormError('');
    setModalOpen(false);
  };

  const handleDeleteCustom = (id) => {
    setCustomCerts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Verified cloud, platform, and technical certifications — with live search and an option to add new credentials anytime."
        />

        {/* Search + Add Control */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
            <ShieldCheck className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="font-semibold text-[var(--text-primary)]">{visibleCerts.length}</span>
            <span>
              {visibleCerts.length === 1 ? 'certification' : 'certifications'} shown
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Azure, SAP, AMD..."
                aria-label="Search certifications"
                className="h-10 w-full rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#90D5FF] focus:outline-none focus:ring-2 focus:ring-[#90D5FF]/40"
              />
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="btn-primary-winter inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-semibold sm:text-sm"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Certification
            </button>
          </div>
        </div>

        {/* Certifications Grid */}
        {visibleCerts.length === 0 ? (
          <div className="frost-card mt-8 rounded-3xl p-8 text-center text-sm text-[var(--text-muted)]">
            No certifications match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleCerts.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="frost-card group flex flex-col justify-between rounded-3xl p-6 hover:-translate-y-1 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 min-w-12 items-center justify-center rounded-2xl border border-[#90D5FF] bg-[var(--bg-badge)] px-2.5 font-mono text-xs font-bold tracking-wider text-[var(--accent-primary)]">
                      {getIssuerInitials(cert.issuer)}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-[#90D5FF]/60 bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] font-medium text-[var(--accent-primary)] uppercase">
                        {cert.date}
                      </span>
                      {cert.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(cert.id)}
                          aria-label={`Remove ${cert.title}`}
                          title="Remove custom certification"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-frost)] text-[var(--text-muted)] transition-colors hover:border-[#dc2626] hover:text-[#dc2626]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-lg leading-snug font-bold text-[var(--text-primary)] sm:text-xl">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--accent-primary)]">
                    {cert.issuer}
                  </p>

                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}

                  {cert.note && (
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cert.note}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#90D5FF] bg-[var(--bg-badge)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[#90D5FF] hover:text-[#0b223d]"
                    >
                      Verify Credential
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <BadgeCheck className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {cert.isCustom ? 'Saved in browser' : 'Completed credential'}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Add Certification Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-[90] bg-[#07162a]/50 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-cert-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              className="fixed top-1/2 left-1/2 z-[100] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[#90D5FF] bg-[var(--bg-drawer)] p-6 shadow-2xl backdrop-blur-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent-primary)] uppercase">
                    Add Credential
                  </p>
                  <h3 id="add-cert-title" className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Add a New Certification
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close dialog"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#90D5FF]/60 bg-[var(--bg-badge)] text-[var(--text-primary)] hover:bg-[#90D5FF] hover:text-[#0b223d]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleAddCert} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="cert-title" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                    Certification Title *
                  </label>
                  <input
                    id="cert-title"
                    type="text"
                    required
                    value={formState.title}
                    onChange={(e) => setFormState((s) => ({ ...s, title: e.target.value }))}
                    placeholder="e.g., AWS Cloud Practitioner"
                    className="form-field-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cert-issuer" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                      Issuing Organization *
                    </label>
                    <input
                      id="cert-issuer"
                      type="text"
                      required
                      value={formState.issuer}
                      onChange={(e) => setFormState((s) => ({ ...s, issuer: e.target.value }))}
                      placeholder="e.g., Microsoft, SAP, AMD"
                      className="form-field-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="cert-date" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                      Date / Year
                    </label>
                    <input
                      id="cert-date"
                      type="text"
                      value={formState.date}
                      onChange={(e) => setFormState((s) => ({ ...s, date: e.target.value }))}
                      placeholder="e.g., 2026"
                      className="form-field-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cert-id" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                      Credential ID
                    </label>
                    <input
                      id="cert-id"
                      type="text"
                      value={formState.credentialId}
                      onChange={(e) => setFormState((s) => ({ ...s, credentialId: e.target.value }))}
                      placeholder="Optional"
                      className="form-field-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="cert-url" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                      Verification Link
                    </label>
                    <input
                      id="cert-url"
                      type="text"
                      value={formState.credentialUrl}
                      onChange={(e) => setFormState((s) => ({ ...s, credentialUrl: e.target.value }))}
                      placeholder="https://..."
                      className="form-field-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cert-note" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                    Short Description
                  </label>
                  <textarea
                    id="cert-note"
                    rows={2}
                    value={formState.note}
                    onChange={(e) => setFormState((s) => ({ ...s, note: e.target.value }))}
                    placeholder="Key skills or topics covered..."
                    className="form-field-input w-full resize-none rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[var(--status-error)]">
                    {formError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full border border-[var(--border-frost)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary-winter rounded-full px-5 py-2 text-sm font-semibold"
                  >
                    Save Certification
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
