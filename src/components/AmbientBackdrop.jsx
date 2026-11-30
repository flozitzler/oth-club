import React, { useEffect, useRef } from 'react';

// Subtle, GPU-friendly immersive visual ambiences for ADHD stimulation without text clutter
// Modes: 'off' | 'rain' | 'embers' | 'stars' | 'breathe'

export const VISUAL_MODES = [
  { id: 'off', label: 'Clean', emoji: '🖤' },
  { id: 'rain', label: 'Regen', emoji: '🌧️' },
  { id: 'embers', label: 'Kamin', emoji: '🔥' },
  { id: 'stars', label: 'Nacht', emoji: '✨' },
  { id: 'breathe', label: '4-7-8 Aura', emoji: '🫁' },
];

export default function AmbientBackdrop({ mode = 'off' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (mode === 'off' || mode === 'breathe') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = mode === 'rain' ? 75 : mode === 'embers' ? 42 : 65;
    const items = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: mode === 'rain' ? 1.2 : 1 + Math.random() * 2.2,
      vy:
        mode === 'rain'
          ? 7 + Math.random() * 6
          : mode === 'embers'
          ? -(0.4 + Math.random() * 0.9)
          : 0.15 + Math.random() * 0.35,
      vx: mode === 'rain' ? -0.9 : (Math.random() - 0.5) * 0.35,
      alpha: 0.12 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of items) {
        p.phase += 0.025;
        p.x += p.vx + (mode === 'embers' ? Math.sin(p.phase) * 0.35 : 0);
        p.y += p.vy;

        if (mode === 'rain') {
          if (p.y > canvas.height) { p.y = -18; p.x = Math.random() * canvas.width; }
          if (p.x < 0) p.x = canvas.width;
          ctx.strokeStyle = `rgba(125, 211, 252, ${p.alpha * 0.55})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2.5, p.y + 16);
          ctx.stroke();
        } else if (mode === 'embers') {
          if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
          const glow = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.5));
          ctx.fillStyle = `rgba(251, 146, 60, ${glow})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'stars') {
          if (p.y > canvas.height) { p.y = -4; p.x = Math.random() * canvas.width; }
          const tw = p.alpha * (0.45 + 0.55 * Math.sin(p.phase));
          ctx.fillStyle = `rgba(226, 232, 240, ${tw})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  if (mode === 'off') return null;

  if (mode === 'breathe') {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden flex items-center justify-center">
        <div
          className="w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #00a884 0%, #0ea5e9 55%, transparent 75%)',
            animation: 'breatheAura 12s ease-in-out infinite',
          }}
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
