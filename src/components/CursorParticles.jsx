import { useEffect, useRef } from 'react';

export default function CursorParticles({ paused = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const particles = [];
    let rafId = null;
    let lastSpawn = 0;

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const isDark = () => document.querySelector('meta[name="color-scheme"]')?.content === 'dark';

    const onMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn < 32) return;
      lastSpawn = now;

      if (particles.length > 36) particles.shift();
      particles.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.45,
        vy: Math.random() * 0.72 + 0.3,
        life: 1,
        decay: Math.random() * 0.02 + 0.018,
        size: Math.random() * 2.1 + 1.1,
        white: Math.random() > 0.5,
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDark();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.life * (dark ? 0.65 : 0.75);
        ctx.fillStyle = dark ? (p.white ? '#ffffff' : '#90d5ff') : '#90d5ff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', setSize);
    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [paused]);

  if (paused) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
