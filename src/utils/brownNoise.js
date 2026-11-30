// Pure Web Audio ADHD Focus Soundscape Studio (5 offline modes, zero external audio files)
// Modes: 'brown' | 'pink' | 'rain' | 'cabin' | 'gamma'

let ctx = null;
let activeNodes = [];
let masterGain = null;
let currentMode = null;

function ensureCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export const FOCUS_SOUNDS = [
  { id: 'brown', label: 'Brown Noise', emoji: '🌊', desc: 'Tief & warm gegen Gedankenkarussell' },
  { id: 'pink', label: 'Pink Noise', emoji: '🌸', desc: 'Sanfter Wasserfall für Lesefokus' },
  { id: 'rain', label: 'Regen', emoji: '🌧️', desc: 'Weicher Regen ans Fenster' },
  { id: 'cabin', label: 'Flugzeug', emoji: '✈️', desc: 'Tiefer Kabinen-Brummton (Hyperfokus)' },
  { id: 'gamma', label: '40 Hz Fokus', emoji: '🧠', desc: 'Binaural 40 Hz + warmes Rauschen' },
];

export function getActiveSoundMode() {
  return currentMode;
}

export function isBrownNoisePlaying() {
  return currentMode !== null;
}

function makeLoopBuffer(audioCtx, type) {
  const len = audioCtx.sampleRate * 5;
  const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    if (type === 'brown' || type === 'cabin' || type === 'gamma') {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        out[i] = (last + 0.02 * w) / 1.02;
        last = out[i];
        out[i] *= 3.1;
      }
    } else if (type === 'pink' || type === 'rain') {
      // Paul Kellet pink noise filter
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        let sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.09;
        b6 = w * 0.115926;
        if (type === 'rain') {
          // Gentle slow rain swell + subtle droplet sparkle
          const swell = 0.82 + 0.18 * Math.sin((i / audioCtx.sampleRate) * Math.PI * 0.8 + ch);
          sample *= swell;
          if (Math.random() < 0.00055) sample += (Math.random() * 2 - 1) * 0.18;
        }
        out[i] = sample;
      }
    }

    // Seamless crossfade at loop seam
    const fade = 3000;
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      out[len - fade + i] = out[len - fade + i] * (1 - t) + out[i] * t;
    }
  }
  return buf;
}

export function startFocusSound(mode = 'brown', volume = 0.24) {
  const audioCtx = ensureCtx();
  if (!audioCtx) return false;
  stopBrownNoise();

  const master = audioCtx.createGain();
  master.gain.setValueAtTime(0.001, audioCtx.currentTime);
  master.gain.exponentialRampToValueAtTime(Math.max(0.02, volume), audioCtx.currentTime + 0.35);
  master.connect(audioCtx.destination);

  const src = audioCtx.createBufferSource();
  src.buffer = makeLoopBuffer(audioCtx, mode);
  src.loop = true;

  const filter = audioCtx.createBiquadFilter();
  if (mode === 'brown') {
    filter.type = 'lowpass';
    filter.frequency.value = 380;
  } else if (mode === 'pink') {
    filter.type = 'lowpass';
    filter.frequency.value = 1400;
  } else if (mode === 'rain') {
    filter.type = 'bandpass';
    filter.frequency.value = 950;
    filter.Q.value = 0.55;
  } else if (mode === 'cabin') {
    filter.type = 'lowpass';
    filter.frequency.value = 260;
  } else {
    filter.type = 'lowpass';
    filter.frequency.value = 340;
  }

  src.connect(filter);
  filter.connect(master);
  src.start();
  activeNodes.push(src, filter);

  // Extra resonant cabin hum for Airplane mode
  if (mode === 'cabin') {
    const hum1 = audioCtx.createOscillator();
    const hum2 = audioCtx.createOscillator();
    const humGain = audioCtx.createGain();
    hum1.type = 'sine';
    hum2.type = 'sine';
    hum1.frequency.value = 92;
    hum2.frequency.value = 184;
    humGain.gain.value = 0.14;
    hum1.connect(humGain);
    hum2.connect(humGain);
    humGain.connect(master);
    hum1.start();
    hum2.start();
    activeNodes.push(hum1, hum2, humGain);
  }

  // True stereo 40 Hz binaural beat (200 Hz L / 240 Hz R) gently under brown noise
  if (mode === 'gamma') {
    const merger = audioCtx.createChannelMerger(2);
    const leftOsc = audioCtx.createOscillator();
    const rightOsc = audioCtx.createOscillator();
    const beatGain = audioCtx.createGain();
    leftOsc.type = 'sine';
    rightOsc.type = 'sine';
    leftOsc.frequency.value = 200;
    rightOsc.frequency.value = 240;
    beatGain.gain.value = 0.09;
    leftOsc.connect(merger, 0, 0);
    rightOsc.connect(merger, 0, 1);
    merger.connect(beatGain);
    beatGain.connect(master);
    leftOsc.start();
    rightOsc.start();
    activeNodes.push(leftOsc, rightOsc, merger, beatGain);
  }

  masterGain = master;
  currentMode = mode;
  return true;
}

export function startBrownNoise(volume = 0.24) {
  return startFocusSound('brown', volume);
}

export function setBrownNoiseVolume(volume) {
  if (masterGain && ctx) {
    masterGain.gain.setTargetAtTime(Math.max(0.01, volume), ctx.currentTime, 0.08);
  }
}

export function stopBrownNoise() {
  for (const n of activeNodes) {
    try {
      if (typeof n.stop === 'function') n.stop();
      if (typeof n.disconnect === 'function') n.disconnect();
    } catch {}
  }
  activeNodes = [];
  if (masterGain) {
    try { masterGain.disconnect(); } catch {}
    masterGain = null;
  }
  currentMode = null;
}
