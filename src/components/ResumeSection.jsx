import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Github,
  Mail,
  Phone,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { RESUME_DATA, SITE_CONFIG } from '../config/portfolioData';
import LinkedInLogo from './LinkedInLogo';
import SectionHeading from './SectionHeading';

export default function ResumeSection({ onBack }) {
  const fileInputRef = useRef(null);
  const [uploadedFile, setUploadedFile] = useState(null); // { name, url, sizeKb }
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // Clean up object URL on unmount or file replace
  useEffect(() => {
    return () => {
      if (uploadedFile?.url) URL.revokeObjectURL(uploadedFile.url);
    };
  }, [uploadedFile]);

  const activePdfUrl = uploadedFile?.url || SITE_CONFIG.resumeUrl || '';
  const activeFileName = uploadedFile?.name || 'Priya_Kumari_Patel_Resume.pdf';

  const acceptFile = (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadError('Please choose a valid PDF file (.pdf).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Please select a PDF smaller than 10 MB.');
      return;
    }

    setUploadError('');
    if (uploadedFile?.url) URL.revokeObjectURL(uploadedFile.url);
    const objectUrl = URL.createObjectURL(file);
    setUploadedFile({
      name: file.name,
      url: objectUrl,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    acceptFile(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    acceptFile(file);
  };

  const handleReset = () => {
    if (uploadedFile?.url) URL.revokeObjectURL(uploadedFile.url);
    setUploadedFile(null);
    setUploadError('');
  };

  const handleDownload = async () => {
    if (activePdfUrl) {
      const link = document.createElement('a');
      link.href = activePdfUrl;
      link.download = activeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    const { downloadGeneratedResumePdf } = await import('../utils/generateResumePdf');
    downloadGeneratedResumePdf();
  };

  const handlePrint = () => {
    if (activePdfUrl) {
      window.open(activePdfUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    window.print();
  };

  return (
    <section id="resume" className="relative min-h-svh pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {onBack && (
          <div className="mb-8">
            <button
              type="button"
              onClick={onBack}
              className="frost-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:-translate-x-0.5 hover:text-[var(--accent-primary)]"
            >
              <ArrowLeft className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              Back to Portfolio
            </button>
          </div>
        )}

        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="My Resume"
          subtitle="Dedicated resume page — view it cleanly here, upload a new PDF anytime to preview it live, or download a copy as PDF."
        />

        {/* Action Bar: Download, Upload, Print, Reset */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`frost-card mt-12 flex flex-col gap-4 rounded-3xl p-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
            isDragging ? 'border-2 border-dashed border-[#1b6fa8] bg-[#d6efff]/70' : ''
          }`}
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#90D5FF] bg-[var(--bg-badge)] text-[var(--accent-primary)]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-medium text-[var(--text-primary)]">
                {activeFileName}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {uploadedFile
                  ? `Uploaded PDF preview (${uploadedFile.sizeKb} KB) · Active for this session`
                  : 'Built from your uploaded resume · Drag & drop any PDF here to replace'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
              aria-label="Upload resume PDF"
              className="visually-hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#90D5FF] bg-[var(--bg-card)] px-4 py-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[#90D5FF] hover:text-[#0b223d]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload PDF
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="btn-primary-winter inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={handlePrint}
              aria-label={activePdfUrl ? 'Open PDF in new tab' : 'Print or save resume as PDF'}
              title={activePdfUrl ? 'Open PDF in new tab' : 'Print / Save PDF'}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] text-[var(--text-secondary)] transition-colors hover:border-[#90D5FF] hover:text-[var(--accent-primary)]"
            >
              {activePdfUrl ? (
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Printer className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {uploadedFile && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset to default resume"
                title="Reset to default resume"
                className="inline-flex h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-frost)] bg-[var(--bg-input)] px-3.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[#90D5FF] hover:text-[var(--accent-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </motion.div>

        {uploadError && (
          <p role="alert" className="mt-3 text-center text-sm font-medium text-[var(--status-error)]">
            {uploadError}
          </p>
        )}

        {/* Live On-Page Resume Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 overflow-hidden rounded-[2rem] border border-[#90D5FF]/70 bg-white text-[#0b223d] shadow-[0_24px_60px_-24px_rgba(27,111,168,0.22)]"
        >
          {activePdfUrl ? (
            <div className="h-[780px] w-full bg-[#edf7ff]">
              <iframe
                src={activePdfUrl}
                title={`Resume preview: ${activeFileName}`}
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <article className="mx-auto max-w-4xl px-6 py-9 sm:px-12 sm:py-12" aria-label="Priya Kumari Patel Resume">
              {/* Sheet Header */}
              <header className="border-b-2 border-[#90D5FF] pb-6 text-center">
                <h3 className="font-display text-3xl font-semibold tracking-tight text-[#0b223d] sm:text-4xl">
                  {RESUME_DATA.fullName}
                </h3>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#1b6fa8] sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {RESUME_DATA.phone}
                  </span>
                  <a
                    href={`mailto:${RESUME_DATA.email}`}
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {RESUME_DATA.email}
                  </a>
                  <a
                    href={RESUME_DATA.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <LinkedInLogo className="h-4 w-4 shrink-0" />
                    {RESUME_DATA.linkedin}
                  </a>
                  <a
                    href={RESUME_DATA.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    github.com/Priya-P350
                  </a>
                </div>
              </header>

              {/* About Me */}
              <div className="mt-7">
                <h4 className="border-b border-[#90D5FF] pb-1.5 font-sans text-xs font-bold tracking-[0.16em] text-[#0b223d] uppercase">
                  About Me
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#2d4c6e]">
                  {RESUME_DATA.summary}
                </p>
              </div>

              {/* Education */}
              <div className="mt-7">
                <h4 className="border-b border-[#90D5FF] pb-1.5 font-sans text-xs font-bold tracking-[0.16em] text-[#0b223d] uppercase">
                  Education
                </h4>
                <div className="mt-3 space-y-3">
                  {RESUME_DATA.education.map((edu) => (
                    <div key={edu.school} className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                      <div>
                        <p className="text-sm font-semibold text-[#0b223d]">{edu.school}</p>
                        <p className="text-sm text-[#2d4c6e]">{edu.detail}</p>
                      </div>
                      <span className="font-mono text-xs text-[#587595]">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="mt-7">
                <h4 className="border-b border-[#90D5FF] pb-1.5 font-sans text-xs font-bold tracking-[0.16em] text-[#0b223d] uppercase">
                  Skills
                </h4>
                <ul className="mt-3 space-y-1.5 text-sm text-[#2d4c6e]">
                  {RESUME_DATA.skills.map((skill) => (
                    <li key={skill.label}>
                      <strong className="font-semibold text-[#0b223d]">{skill.label}:</strong>{' '}
                      {skill.value}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Projects */}
              <div className="mt-7">
                <h4 className="border-b border-[#90D5FF] pb-1.5 font-sans text-xs font-bold tracking-[0.16em] text-[#0b223d] uppercase">
                  Projects
                </h4>
                <div className="mt-3 space-y-5">
                  {RESUME_DATA.projects.map((proj) => (
                    <div key={proj.title}>
                      <p className="text-sm text-[#2d4c6e]">
                        <strong className="font-semibold text-[#0b223d]">{proj.title}:</strong>{' '}
                        {proj.summary}
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#2d4c6e]">
                        {proj.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <p className="mt-1.5 text-xs font-medium text-[#1b6fa8]">
                        Tech Stack: {proj.stack}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership Experience */}
              <div className="mt-7">
                <h4 className="border-b border-[#90D5FF] pb-1.5 font-sans text-xs font-bold tracking-[0.16em] text-[#0b223d] uppercase">
                  Leadership Experience
                </h4>
                <div className="mt-3">
                  <p className="text-sm font-semibold text-[#0b223d]">{RESUME_DATA.leadership.role}</p>
                  <p className="text-sm italic text-[#587595]">{RESUME_DATA.leadership.org}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#2d4c6e]">
                    {RESUME_DATA.leadership.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Certifications & Achievements */}
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="border-b border-[#90D5FF] pb-1.5 font-sans text-xs font-bold tracking-[0.16em] text-[#0b223d] uppercase">
                    Certifications
                  </h4>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#2d4c6e]">
                    {RESUME_DATA.certifications.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="border-b border-[#90D5FF] pb-1.5 font-sans text-xs font-bold tracking-[0.16em] text-[#0b223d] uppercase">
                    Achievements
                  </h4>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#2d4c6e]">
                    {RESUME_DATA.achievements.map((ach) => (
                      <li key={ach}>{ach}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )}
        </motion.div>

        <p className="mt-4 text-center font-mono text-[11px] text-[var(--text-muted)]">
          Tip: Uploading a PDF previews and downloads it immediately in this browser session. For permanent hosting, place your PDF in <code>public/</code> and set <code>resumeUrl</code> in <code>src/config/portfolioData.js</code>.
        </p>
      </div>
    </section>
  );
}
