import React, { useEffect, useRef } from 'react';

// Immersive, GPU-friendly Apple Dark Liquid Glass ambiences & realistic fireplace
// Modes: 'off' | 'embers' | 'rain' | 'aurora' | 'cafe' | 'stars' | 'ocean' | 'synth' | 'breathe'

export const VISUAL_MODES = [
  { id: 'off', label: 'Clean', emoji: '🖤', desc: 'OLED Schwarz ohne Animation' },
  { id: 'embers', label: 'Kaminfeuer', emoji: '🔥', desc: 'Realistische Flammen & Funkenflug' },
  { id: 'rain', label: 'Regenfenster', emoji: '🌧️', desc: 'Nachtregen mit schimmernden Tropfen' },
  { id: 'aurora', label: 'Nordlicht', emoji: '🌌', desc: 'Sanfte Aurora-Borealis-Wellen' },
  { id: 'cafe', label: 'Café-Abend', emoji: '☕', desc: 'Warme Bokeh-Lichter & Cozy Vibe' },
  { id: 'stars', label: 'Deep Space', emoji: '✨', desc: 'Sternenhimmel & langsame Sternschnuppen' },
  { id: 'ocean', label: 'Ozean', emoji: '🌊', desc: 'Leuchtende ruhige Meereswellen' },
  { id: 'synth', label: 'Lo-Fi Nacht', emoji: '🌆', desc: 'Soft-Neon Skyline & sanfter Regen' },
  { id: 'breathe', label: '4-7-8 Aura', emoji: '🫁', desc: 'Ruhiger Atem-Puls gegen Stress' },
];

export const ACCENT_THEMES = [
  { id: 'blue', label: 'Apple Blue', hex: '#0a84ff', solid: '#0067d1', glow: 'rgba(10,132,255,0.35)' },
  { id: 'amber', label: 'Kamin Gold', hex: '#ff9f0a', solid: '#b45309', glow: 'rgba(255,159,10,0.35)' },
  { id: 'green', label: 'Fokus Mint', hex: '#30d158', solid: '#15803d', glow: 'rgba(48,209,88,0.35)' },
  { id: 'indigo', label: 'Deep Indigo', hex: '#5e5ce6', solid: '#4f46e5', glow: 'rgba(94,92,230,0.35)' },
  { id: 'pink', label: 'Lo-Fi Pink', hex: '#ff375f', solid: '#be123c', glow: 'rgba(255,55,95,0.35)' },
  { id: 'cyan', label: 'Ice Cyan', hex: '#64d2ff', solid: '#0369a1', glow: 'rgba(100,210,255,0.35)' },
];

export default function AmbientBackdrop({ mode = 'off', intensity = 0.85 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (mode === 'off' || mode === 'breathe') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Prepare particles/elements per mode
    const W = () => canvas.width;
    const H = () => canvas.height;

    const embers = Array.from({ length: 68 }, () => ({
      x: Math.random() * W(),
      y: H() - Math.random() * H() * 0.85,
      r: 1.1 + Math.random() * 2.6,
      vy: -(0.7 + Math.random() * 1.9),
      vx: (Math.random() - 0.5) * 0.6,
      phase: Math.random() * Math.PI * 2,
      life: Math.random(),
    }));

    const flames = Array.from({ length: 24 }, (_, idx) => ({
      xRatio: (idx + 0.5) / 24,
      width: 55 + Math.random() * 75,
      height: 110 + Math.random() * 145,
      speed: 0.032 + Math.random() * 0.035,
      phase: Math.random() * Math.PI * 2,
      sway: 14 + Math.random() * 22,
    }));

    const raindrops = Array.from({ length: 95 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      len: 14 + Math.random() * 20,
      vy: 8 + Math.random() * 7,
      alpha: 0.14 + Math.random() * 0.34,
    }));

    const glassDrops = Array.from({ length: 28 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      r: 2 + Math.random() * 4.5,
      vy: 0.12 + Math.random() * 0.35,
    }));

    const bokeh = Array.from({ length: 34 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      r: 24 + Math.random() * 68,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.12 + Math.random() * 0.32),
      hue: [28, 36, 42, 18, 210][Math.floor(Math.random() * 5)],
      alpha: 0.07 + Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2,
    }));

    const stars = Array.from({ length: 115 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      r: 0.6 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.03,
    }));
    let shooter = null;

    const loop = () => {
      t += 0.016;
      const w = W();
      const h = H();
      ctx.clearRect(0, 0, w, h);

      if (mode === 'embers') {
        // 1. Pulsing warm hearth glow at the bottom
        const pulse = 0.85 + 0.15 * Math.sin(t * 3.1) + 0.08 * Math.sin(t * 7.3);
        const hearth = ctx.createRadialGradient(w * 0.5, h * 1.05, 20, w * 0.5, h * 0.98, Math.max(w * 0.72, 460));
        hearth.addColorStop(0, `rgba(255, 130, 20, ${0.42 * pulse})`);
        hearth.addColorStop(0.35, `rgba(220, 58, 12, ${0.24 * pulse})`);
        hearth.addColorStop(0.7, `rgba(120, 24, 6, ${0.1 * pulse})`);
        hearth.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = hearth;
        ctx.fillRect(0, 0, w, h);

        // 2. Layered organic flickering flame tongues (additive blending!)
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const f of flames) {
          const baseX = f.xRatio * w + Math.sin(t * 1.4 + f.phase) * 18;
          const flicker = 0.78 + 0.22 * Math.sin(t * 5.2 + f.phase) + 0.12 * Math.cos(t * 9.5 + f.phase * 2);
          const fh = f.height * flicker * (0.75 + 0.35 * intensity);
          const fw = f.width * (0.9 + 0.15 * Math.sin(t * 4.1 + f.phase));
          const tipX = baseX + Math.sin(t * 3.4 + f.phase) * f.sway;
          const tipY = h - fh;

          const grad = ctx.createLinearGradient(baseX, h, tipX, tipY);
          grad.addColorStop(0, 'rgba(255, 235, 130, 0.34)');
          grad.addColorStop(0.28, 'rgba(255, 128, 18, 0.28)');
          grad.addColorStop(0.68, 'rgba(215, 42, 8, 0.14)');
          grad.addColorStop(1, 'rgba(180, 15, 0, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(baseX - fw * 0.55, h + 14);
          ctx.quadraticCurveTo(baseX - fw * 0.45, h - fh * 0.45, tipX, tipY);
          ctx.quadraticCurveTo(baseX + fw * 0.45, h - fh * 0.45, baseX + fw * 0.55, h + 14);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // 3. Glowing hot embers & rising sparks
        for (const p of embers) {
          p.phase += 0.04;
          p.x += p.vx + Math.sin(p.phase) * 0.65;
          p.y += p.vy;
          if (p.y < -15) {
            p.y = h + 10;
            p.x = w * 0.12 + Math.random() * w * 0.76;
          }
          const heightRatio = Math.max(0, Math.min(1, p.y / h));
          const alpha = (0.25 + 0.65 * heightRatio) * (0.65 + 0.35 * Math.sin(p.phase * 2.4));
          const g = ctx.createRadialGradient(p.x, p.y, 0.2, p.x, p.y, p.r * 3.2);
          g.addColorStop(0, `rgba(255, 244, 180, ${alpha})`);
          g.addColorStop(0.4, `rgba(255, 135, 35, ${alpha * 0.75})`);
          g.addColorStop(1, 'rgba(255, 60, 10, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === 'rain') {
        // Cool midnight sky tint
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, 'rgba(12, 32, 58, 0.28)');
        sky.addColorStop(1, 'rgba(4, 12, 24, 0.12)');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        for (const d of raindrops) {
          d.y += d.vy;
          d.x -= 1.2;
          if (d.y > h) { d.y = -24; d.x = Math.random() * (w + 60); }
          if (d.x < -10) d.x = w + 10;
          ctx.strokeStyle = `rgba(147, 197, 253, ${d.alpha})`;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 3.2, d.y + d.len);
          ctx.stroke();
        }
        // Soft sliding water beads on the window pane
        for (const g of glassDrops) {
          g.y += g.vy;
          if (g.y > h + 10) { g.y = -10; g.x = Math.random() * w; }
          ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === 'aurora') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const bands = [
          { y: h * 0.24, c1: 'rgba(16, 185, 129, 0.20)', c2: 'rgba(56, 189, 248, 0.12)', sp: 0.6, amp: 55 },
          { y: h * 0.36, c1: 'rgba(99, 102, 241, 0.18)', c2: 'rgba(45, 212, 191, 0.10)', sp: 0.45, amp: 70 },
          { y: h * 0.18, c1: 'rgba(168, 85, 247, 0.14)', c2: 'rgba(34, 211, 238, 0.08)', sp: 0.75, amp: 40 },
        ];
        for (const b of bands) {
          const grad = ctx.createLinearGradient(0, b.y - 120, 0, b.y + 140);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(0.45, b.c1);
          grad.addColorStop(0.75, b.c2);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, b.y + 140);
          for (let x = 0; x <= w; x += 28) {
            const yy = b.y + Math.sin(x * 0.004 + t * b.sp) * b.amp + Math.cos(x * 0.008 - t * b.sp * 0.7) * 24;
            ctx.lineTo(x, yy);
          }
          ctx.lineTo(w, b.y + 180);
          ctx.lineTo(0, b.y + 180);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else if (mode === 'cafe') {
        const warm = ctx.createRadialGradient(w * 0.75, h * 0.2, 30, w * 0.5, h * 0.5, w * 0.8);
        warm.addColorStop(0, 'rgba(245, 158, 11, 0.14)');
        warm.addColorStop(0.6, 'rgba(120, 53, 15, 0.08)');
        warm.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = warm;
        ctx.fillRect(0, 0, w, h);

        for (const b of bokeh) {
          b.phase += 0.012;
          b.x += b.vx + Math.sin(b.phase) * 0.15;
          b.y += b.vy;
          if (b.y < -b.r) { b.y = h + b.r; b.x = Math.random() * w; }
          if (b.x < -b.r) b.x = w + b.r;
          if (b.x > w + b.r) b.x = -b.r;
          const a = b.alpha * (0.7 + 0.3 * Math.sin(b.phase));
          const g = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
          g.addColorStop(0, `hsla(${b.hue}, 90%, 68%, ${a})`);
          g.addColorStop(0.7, `hsla(${b.hue}, 85%, 55%, ${a * 0.4})`);
          g.addColorStop(1, `hsla(${b.hue}, 85%, 50%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === 'stars') {
        const neb = ctx.createRadialGradient(w * 0.3, h * 0.3, 20, w * 0.3, h * 0.3, w * 0.55);
        neb.addColorStop(0, 'rgba(94, 92, 230, 0.14)');
        neb.addColorStop(0.6, 'rgba(10, 132, 255, 0.06)');
        neb.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = neb;
        ctx.fillRect(0, 0, w, h);

        for (const s of stars) {
          s.phase += s.speed;
          const a = 0.22 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
          ctx.fillStyle = `rgba(241, 245, 249, ${a})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        if (!shooter && Math.random() < 0.005) {
          shooter = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.35, vx: 9, vy: 4, life: 1 };
        }
        if (shooter) {
          ctx.strokeStyle = `rgba(186, 230, 253, ${shooter.life * 0.85})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shooter.x, shooter.y);
          ctx.lineTo(shooter.x - shooter.vx * 5, shooter.y - shooter.vy * 5);
          ctx.stroke();
          shooter.x += shooter.vx;
          shooter.y += shooter.vy;
          shooter.life -= 0.03;
          if (shooter.life <= 0) shooter = null;
        }
      } else if (mode === 'ocean') {
        const layers = [
          { y: h * 0.76, color: 'rgba(14, 165, 233, 0.16)', amp: 22, freq: 0.0045, sp: 0.9 },
          { y: h * 0.82, color: 'rgba(6, 182, 212, 0.18)', amp: 18, freq: 0.006, sp: -0.7 },
          { y: h * 0.88, color: 'rgba(10, 132, 255, 0.22)', amp: 14, freq: 0.008, sp: 1.2 },
        ];
        for (const l of layers) {
          ctx.fillStyle = l.color;
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 20) {
            const yy = l.y + Math.sin(x * l.freq + t * l.sp) * l.amp + Math.cos(x * l.freq * 1.6 - t * 0.5) * 8;
            ctx.lineTo(x, yy);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fill();
        }
      } else if (mode === 'synth') {
        // Lo-Fi Twilight Gradient + glowing horizon + soft neon raindrops
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, 'rgba(30, 27, 75, 0.34)');
        grad.addColorStop(0.55, 'rgba(88, 28, 135, 0.18)');
        grad.addColorStop(1, 'rgba(236, 72, 153, 0.16)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Glowing horizon grid lines
        ctx.strokeStyle = 'rgba(244, 114, 182, 0.13)';
        ctx.lineWidth = 1;
        const horizonY = h * 0.78;
        for (let i = 0; i < 6; i++) {
          const y = horizonY + i * i * 9;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        for (const d of raindrops.slice(0, 50)) {
          d.y += d.vy * 0.7;
          if (d.y > h) { d.y = -20; d.x = Math.random() * w; }
          ctx.strokeStyle = `rgba(244, 114, 182, ${d.alpha * 0.65})`;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x, d.y + d.len * 0.8);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, intensity]);

  if (mode === 'off') return null;

  if (mode === 'breathe') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden flex items-center justify-center"
        style={{ opacity: Math.min(1, 0.35 + intensity * 0.65) }}
      >
        <div
          className="w-[540px] h-[540px] rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #0a84ff 0%, #64d2ff 50%, transparent 75%)',
            animation: 'breatheAura 12s ease-in-out infinite',
          }}
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{ opacity: Math.max(0.25, Math.min(1, intensity)) }}
    />
  );
}
