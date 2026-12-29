import { useEffect, useRef } from 'react';

function drawNaturalFlake(ctx, radius) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    ctx.moveTo(0, 0);
    ctx.lineTo(cos * radius, sin * radius);

    const branchStart = radius * 0.56;
    const branchLen = radius * 0.34;
    const bx = cos * branchStart;
    const by = sin * branchStart;
    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(angle - Math.PI / 3) * branchLen,
      by + Math.sin(angle - Math.PI / 3) * branchLen
    );
    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(angle + Math.PI / 3) * branchLen,
      by + Math.sin(angle + Math.PI / 3) * branchLen
    );
  }
  ctx.stroke();
}

export default function SnowfallCanvas({
  paused = false,
  density = 130,
  fullScreen = false,
  className = '',
}) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let speedScale = motionQuery.matches ? 0.55 : 1;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = null;

    const setSize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (fullScreen) {
        width = window.innerWidth;
        height = window.innerHeight;
      } else {
        width = parent?.clientWidth || window.innerWidth;
        height = parent?.clientHeight || 260;
      }
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const flakeCount = width < 768 ? Math.floor(density * 0.6) : density;

    const flakes = Array.from({ length: flakeCount }, (_, i) => {
      const layer = i % 9 === 0 ? 'near' : i % 3 === 0 ? 'mid' : 'far';
      const isCrystal = layer === 'mid' && i % 6 === 0;
      const r =
        layer === 'near'
          ? Math.random() * 2.8 + 2.6
          : isCrystal
            ? Math.random() * 3.8 + 4.8
            : layer === 'mid'
              ? Math.random() * 1.6 + 1.4
              : Math.random() * 1.15 + 0.75;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r,
        layer,
        isCrystal,
        speedY:
          layer === 'near'
            ? Math.random() * 0.9 + 1.65
            : layer === 'mid'
              ? Math.random() * 0.65 + 1.0
              : Math.random() * 0.45 + 0.55,
        swayAmp:
          layer === 'near'
            ? Math.random() * 0.55 + 0.3
            : Math.random() * 0.36 + 0.14,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.008,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.016,
        alpha:
          layer === 'near'
            ? Math.random() * 0.25 + 0.34
            : isCrystal
              ? Math.random() * 0.3 + 0.46
              : layer === 'mid'
                ? Math.random() * 0.3 + 0.42
                : Math.random() * 0.25 + 0.24,
        whiteCore: i % 4 === 0,
      };
    });

    const isDarkTheme = () => document.querySelector('meta[name="color-scheme"]')?.content === 'dark';

    let windTime = 0;
    let lastTime = performance.now();

    const drawFrame = (now) => {
      const dt = Math.min((now - lastTime) / 16.6667, 2.5);
      lastTime = now;

      const animate = !pausedRef.current;
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();

      if (animate) windTime += 0.005 * dt;
      const gentleWind = Math.sin(windTime) * 0.18;

      for (const f of flakes) {
        if (animate) {
          const factor = dt * speedScale;
          f.swayPhase += f.swaySpeed * factor;
          f.x += (Math.sin(f.swayPhase) * f.swayAmp + gentleWind) * factor;
          f.y += f.speedY * factor;
          f.angle += f.spin * factor;

          if (f.y > height + 20) {
            f.y = -18;
            f.x = Math.random() * (width + 40) - 20;
          }
          if (f.x > width + 24) f.x = -24;
          if (f.x < -24) f.x = width + 24;
        }

        if (f.isCrystal) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.angle);
          ctx.lineWidth = 1.0;
          ctx.lineCap = 'round';
          // Visible #90D5FF flakes on white background, crisp white/#90D5FF on dark
          ctx.strokeStyle = dark
            ? f.whiteCore
              ? `rgba(255, 255, 255, ${f.alpha})`
              : `rgba(144, 213, 255, ${f.alpha})`
            : f.whiteCore
              ? `rgba(92, 184, 242, ${f.alpha * 0.9})`
              : `rgba(144, 213, 255, ${Math.min(0.95, f.alpha + 0.25)})`;
          drawNaturalFlake(ctx, f.r);
          ctx.restore();
        } else if (f.layer === 'near') {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.9);
          if (dark) {
            grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
            grad.addColorStop(0.55, `rgba(144, 213, 255, ${f.alpha * 0.45})`);
            grad.addColorStop(1, 'rgba(144, 213, 255, 0)');
          } else {
            grad.addColorStop(0, `rgba(144, 213, 255, ${Math.min(0.85, f.alpha + 0.15)})`);
            grad.addColorStop(0.55, `rgba(255, 255, 255, ${f.alpha * 0.7})`);
            grad.addColorStop(1, 'rgba(144, 213, 255, 0)');
          }
          ctx.beginPath();
          ctx.fillStyle = grad;
          ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? f.whiteCore
              ? `rgba(255, 255, 255, ${f.alpha})`
              : `rgba(144, 213, 255, ${f.alpha * 0.85})`
            : f.whiteCore
              ? `rgba(116, 198, 249, ${f.alpha * 0.85})`
              : `rgba(144, 213, 255, ${Math.min(0.95, f.alpha + 0.25)})`;
          ctx.fill();
        }
      }

      animationId = window.requestAnimationFrame(drawFrame);
    };

    const handleResize = () => setSize();
    const handleMotionChange = (e) => {
      speedScale = e.matches ? 0.55 : 1;
    };

    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionChange);
    animationId = window.requestAnimationFrame(drawFrame);

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [density, fullScreen]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
