'use client';

import { useEffect, useRef } from 'react';

/* ── Logo palette (matches the 4 mosaic triangle colors) ── */
const LOGO_COLORS = [
  '#CF5038', // coral-red
  '#4A9FD4', // sky-blue
  '#5BAF6C', // leaf-green
  '#F0A525', // amber-gold
];

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

/* ── Canvas: animated triangulated mesh (mirrors the logo) ── */
function MosaiqueMesh({ alpha = 1 }: { alpha?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    /* Particles — these are the "nodes" (black dots in the logo) */
    const COUNT   = 42;
    const MAX_DIST = Math.min(canvas.width, canvas.height) * 0.28;

    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      vx:    (Math.random() - 0.5) * 0.4,
      vy:    (Math.random() - 0.5) * 0.4,
      color: LOGO_COLORS[i % LOGO_COLORS.length],
    }));

    const draw = () => {
      /* Re-sync MAX_DIST to current canvas size */
      const maxDist = Math.min(canvas.width, canvas.height) * 0.28;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* Move */
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -50)              p.x = canvas.width  + 50;
        if (p.x > canvas.width  + 50) p.x = -50;
        if (p.y < -50)              p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;
      });

      /* ── Draw triangles (3-particle combos within maxDist) ── */
      for (let a = 0; a < particles.length - 2; a++) {
        for (let b = a + 1; b < particles.length - 1; b++) {
          const pa = particles[a], pb = particles[b];
          const dab = Math.hypot(pa.x - pb.x, pa.y - pb.y);
          if (dab > maxDist) continue;

          for (let c = b + 1; c < particles.length; c++) {
            const pc = particles[c];
            const dac = Math.hypot(pa.x - pc.x, pa.y - pc.y);
            if (dac > maxDist) continue;
            const dbc = Math.hypot(pb.x - pc.x, pb.y - pc.y);
            if (dbc > maxDist) continue;

            /* Pick the color of the "most central" particle */
            const cx = (pa.x + pb.x + pc.x) / 3;
            const cy = (pa.y + pb.y + pc.y) / 3;
            let closest = pa;
            let minD = Math.hypot(cx - pa.x, cy - pa.y);
            [pb, pc].forEach((p) => {
              const d = Math.hypot(cx - p.x, cy - p.y);
              if (d < minD) { minD = d; closest = p; }
            });

            const rgb = hexToRgb(closest.color);
            /* Fade opacity by how "open" the triangle is (longer edges → more transparent) */
            const maxEdge = Math.max(dab, dac, dbc);
            const fillAlpha = (1 - maxEdge / maxDist) * 0.13 * alpha;

            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.lineTo(pc.x, pc.y);
            ctx.closePath();
            ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${fillAlpha})`;
            ctx.fill();
          }
        }
      }

      /* ── Draw edges (lines between close particles) ── */
      for (let a = 0; a < particles.length - 1; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const pa = particles[a], pb = particles[b];
          const d = Math.hypot(pa.x - pb.x, pa.y - pb.y);
          if (d > maxDist) continue;
          const lineAlpha = (1 - d / maxDist) * 0.18 * alpha;
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.strokeStyle = `rgba(17,24,39,${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      /* ── Draw nodes (dots) ── */
      particles.forEach((p) => {
        const rgb = hexToRgb(p.color);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${0.55 * alpha})`;
        ctx.fill();
        /* White centre dot — like the logo */
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.8 * alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [alpha]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

/* ── Soft gradient orb (keeps the warm feel) ── */
function GradientOrbs({ hero }: { hero: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Top-left — coral */}
      <div
        className={`absolute rounded-full blur-3xl opacity-20 ${hero ? 'w-[600px] h-[600px] -top-32 -left-32' : 'w-[400px] h-[400px] -top-20 -left-20'}`}
        style={{ background: 'radial-gradient(circle, #CF5038, transparent)' }}
      />
      {/* Bottom-right — blue */}
      <div
        className={`absolute rounded-full blur-3xl opacity-15 ${hero ? 'w-[500px] h-[500px] bottom-0 right-0' : 'w-[300px] h-[300px] bottom-0 right-0'}`}
        style={{ background: 'radial-gradient(circle, #4A9FD4, transparent)' }}
      />
      {/* Centre — gold (hero only) */}
      {hero && (
        <div
          className="absolute rounded-full blur-3xl opacity-10 w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(circle, #F0A525, transparent)' }}
        />
      )}
    </div>
  );
}

/* ── Public component ──────────────────────────────────────── */
interface PageBackgroundProps {
  /** 'hero' = full intensity; 'default' = subtler */
  variant?: 'default' | 'hero';
  /** 0–1 overall opacity multiplier */
  intensity?: number;
}

export default function PageBackground({
  variant = 'default',
  intensity = 1,
}: PageBackgroundProps) {
  const isHero = variant === 'hero';
  const meshAlpha = isHero ? intensity : intensity * 0.6;

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <GradientOrbs hero={isHero} />
      <MosaiqueMesh alpha={meshAlpha} />
      {/* Subtle vignette so edges don't feel harsh */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, transparent 50%, rgba(247,247,245,0.65) 100%)',
        }}
      />
    </div>
  );
}
