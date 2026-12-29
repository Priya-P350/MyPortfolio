import { Camera, MapPin, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolioData';

export default function ProfilePhotoCard({ compact = false }) {
  const hasPhoto = Boolean(SITE_CONFIG.profileImage);

  if (compact) {
    return (
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#90D5FF] bg-[var(--bg-badge)] shadow-[0_8px_24px_-10px_rgba(144,213,255,0.65)]">
        {hasPhoto ? (
          <img
            src={SITE_CONFIG.profileImage}
            alt={`Portrait of ${SITE_CONFIG.name}`}
            className="h-full w-full object-cover object-[48%_32%]"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center">
            <span className="font-display text-xl font-semibold text-[var(--accent-primary)]">
              PKP
            </span>
            <span className="mt-0.5 font-mono text-[9px] text-[var(--text-muted)] uppercase">
              Photo
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="frost-card group relative overflow-hidden rounded-[2rem] border-[#90D5FF]/70 p-4 sm:p-5">
      <div
        className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#90D5FF]/60"
        style={{
          background:
            'linear-gradient(180deg, var(--bg-badge) 0%, var(--bg-elevated) 55%, var(--bg-badge) 100%)',
        }}
      >
        {hasPhoto ? (
          <img
            src={SITE_CONFIG.profileImage}
            alt={`Portrait of ${SITE_CONFIG.name}`}
            className="h-full w-full object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#90D5FF] bg-[var(--bg-card)] shadow-[0_12px_32px_-12px_rgba(144,213,255,0.55)]">
              <Camera className="h-9 w-9 text-[var(--accent-primary)]" aria-hidden="true" />
            </div>

            <p className="mt-6 font-display text-2xl font-medium text-[var(--text-primary)]">
              Your Picture Here
            </p>
            <p className="mt-2 max-w-[230px] text-sm leading-relaxed text-[var(--text-secondary)]">
              Add your photo to <code className="rounded bg-[var(--bg-badge)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent-primary)]">public/priya.jpg</code> and set{' '}
              <code className="rounded bg-[var(--bg-badge)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent-primary)]">profileImage</code> in{' '}
              <code className="font-mono text-xs text-[var(--accent-primary)]">portfolioData.js</code>.
            </p>
          </div>
        )}
      </div>

      {/* Clean Caption Under Frame */}
      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <div>
          <p className="font-display text-lg font-medium text-[var(--text-primary)]">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            Bhopal, India
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#90D5FF] bg-[var(--bg-badge)] px-3 py-1 font-mono text-[10px] font-medium text-[var(--accent-primary)] uppercase">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          CSE &apos;27
        </span>
      </div>
    </div>
  );
}
