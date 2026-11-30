// Zero-dependency Web Audio synthesizer (Duolingo-style chimes) + lightweight confetti burst

let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled() {
  try {
    return localStorage.getItem('oth_club_sound') !== 'off';
  } catch {
    return true;
  }
}

export function setSoundEnabled(on) {
  try {
    localStorage.setItem('oth_club_sound', on ? 'on' : 'off');
  } catch {}
}

function playTone(freq, duration = 0.14, type = 'sine', gainVal = 0.12, delay = 0) {
  if (!isSoundEnabled()) return;
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {}
}

export function playCorrect(combo = 1) {
  // Pitch rises subtly with combo streak for dopamine loop
  const semitoneBoost = Math.pow(2, Math.min(combo - 1, 6) / 12);
  playTone(523.25 * semitoneBoost, 0.12, 'triangle', 0.14, 0);
  playTone(659.25 * semitoneBoost, 0.16, 'triangle', 0.14, 0.08);
}

export function playWrong() {
  playTone(210, 0.14, 'sawtooth', 0.08, 0);
  playTone(175, 0.2, 'sawtooth', 0.07, 0.1);
}

export function playLevelUp() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
    playTone(f, 0.18, 'triangle', 0.13, idx * 0.085);
  });
}

export function playFlip() {
  playTone(390, 0.06, 'sine', 0.05, 0);
}

export function triggerConfetti() {
  if (typeof document === 'undefined') return;
  const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#f43f5e'];
  const container = document.createElement('div');
  container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;';
  document.body.appendChild(container);

  for (let i = 0; i < 36; i++) {
    const p = document.createElement('div');
    const size = 6 + Math.random() * 6;
    const startX = 20 + Math.random() * 60;
    const drift = (Math.random() - 0.5) * 240;
    const dur = 900 + Math.random() * 650;
    p.style.cssText = `
      position:absolute;
      left:${startX}%;
      top:38%;
      width:${size}px;
      height:${size * 0.6}px;
      background:${colors[i % colors.length]};
      border-radius:2px;
      opacity:1;
      transform:translate(0,0) rotate(0deg);
      transition:transform ${dur}ms cubic-bezier(.18,.89,.32,1.28), opacity ${dur}ms ease-out;
    `;
    container.appendChild(p);
    requestAnimationFrame(() => {
      p.style.transform = `translate(${drift}px, ${-160 - Math.random() * 140}px) rotate(${Math.random() * 540}deg)`;
      setTimeout(() => {
        p.style.transform = `translate(${drift * 1.25}px, ${220 + Math.random() * 180}px) rotate(${Math.random() * 900}deg)`;
        p.style.opacity = '0';
      }, dur * 0.45);
    });
  }

  setTimeout(() => container.remove(), 1800);
}
