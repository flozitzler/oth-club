// Pure Web Audio ADHD Focus Soundscape Studio (5 offline modes, zero external audio files)
// Modes: 'brown' | 'pink' | 'rain' | 'cabin' | 'gamma'

let ctx = null;
let activeNodes = [];
let masterGain = null;
let currentMode = null;
let currentVolume = 0.5;

function ensureCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx || ctx.state === 'closed') {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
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
  const len = audioCtx.sampleRate * 6;
  const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    if (type === 'brown' || type === 'cabin' || type === 'gamma') {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.03 * w) / 1.03;
        out[i] = last;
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
        let sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
        if (type === 'rain') {
          const swell = 0.84 + 0.16 * Math.sin((i / audioCtx.sampleRate) * Math.PI * 0.8 + ch);
          sample *= swell;
          if (Math.random() < 0.0007) sample += (Math.random() * 2 - 1) * 0.22;
        }
        out[i] = sample;
      }
    }

    // Seamless crossfade at loop seam
    const fade = 4096;
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      out[len - fade + i] = out[len - fade + i] * (1 - t) + out[i] * t;
    }

    // Remove DC offset and normalize RMS so every mode is clearly audible on laptop & headphones
    let mean = 0;
    for (let i = 0; i < len; i++) mean += out[i];
    mean /= len;

    let sumSq = 0;
    for (let i = 0; i < len; i++) {
      out[i] -= mean;
      sumSq += out[i] * out[i];
    }
    const rms = Math.sqrt(sumSq / len) || 1;
    const targetRms = type === 'brown' || type === 'cabin' ? 0.28 : 0.22;
    const gainScale = targetRms / rms;
    for (let i = 0; i < len; i++) {
      const v = out[i] * gainScale;
      out[i] = Math.max(-0.95, Math.min(0.95, v));
    }
  }
  return buf;
}

function applyGainNow(gainNode, audioCtx, volume) {
  const safeVol = Math.max(0.02, Math.min(1.0, volume));
  try {
    gainNode.gain.cancelScheduledValues(audioCtx.currentTime);
    gainNode.gain.setValueAtTime(Math.max(0.01, gainNode.gain.value || 0.01), audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(safeVol, audioCtx.currentTime + 0.18);
  } catch {
    gainNode.gain.value = safeVol;
  }
}

export function startFocusSound(mode = 'brown', volume = 0.5) {
  const audioCtx = ensureCtx();
  if (!audioCtx) return false;
  stopBrownNoise();

  currentVolume = Math.max(0.05, Math.min(1.0, volume));

  const master = audioCtx.createGain();
  // Set immediate baseline so even if ramp doesn't tick while resuming, audio is audible right away
  master.gain.value = currentVolume;
  master.connect(audioCtx.destination);

  const src = audioCtx.createBufferSource();
  src.buffer = makeLoopBuffer(audioCtx, mode);
  src.loop = true;

  const filter = audioCtx.createBiquadFilter();
  if (mode === 'brown') {
    // Warm, rich Brown Noise that still translates clearly on MacBook / phone speakers
    filter.type = 'lowpass';
    filter.frequency.value = 560;
    filter.Q.value = 0.7;
  } else if (mode === 'pink') {
    filter.type = 'lowpass';
    filter.frequency.value = 1600;
  } else if (mode === 'rain') {
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 0.5;
  } else if (mode === 'cabin') {
    filter.type = 'lowpass';
    filter.frequency.value = 340;
  } else {
    filter.type = 'lowpass';
    filter.frequency.value = 460;
  }

  src.connect(filter);
  filter.connect(master);
  src.start(0);
  activeNodes.push(src, filter);

  // Extra resonant cabin hum for Airplane mode
  if (mode === 'cabin') {
    const hum1 = audioCtx.createOscillator();
    const hum2 = audioCtx.createOscillator();
    const humGain = audioCtx.createGain();
    hum1.type = 'sine';
    hum2.type = 'sine';
    hum1.frequency.value = 110;
    hum2.frequency.value = 220;
    humGain.gain.value = 0.14;
    hum1.connect(humGain);
    hum2.connect(humGain);
    humGain.connect(master);
    hum1.start(0);
    hum2.start(0);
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
    beatGain.gain.value = 0.12;
    leftOsc.connect(merger, 0, 0);
    rightOsc.connect(merger, 0, 1);
    merger.connect(beatGain);
    beatGain.connect(master);
    leftOsc.start(0);
    rightOsc.start(0);
    activeNodes.push(leftOsc, rightOsc, merger, beatGain);
  }

  masterGain = master;
  currentMode = mode;

  // Resume suspended or interrupted AudioContext (Chrome / Safari / macOS WebView)
  if (audioCtx.state !== 'running') {
    audioCtx
      .resume()
      .then(() => {
        if (masterGain === master) {
          applyGainNow(master, audioCtx, currentVolume);
        }
      })
      .catch(() => {});
  } else {
    master.gain.setValueAtTime(0.01, audioCtx.currentTime);
    master.gain.linearRampToValueAtTime(currentVolume, audioCtx.currentTime + 0.25);
  }

  return true;
}

export function startBrownNoise(volume = 0.5) {
  return startFocusSound('brown', volume);
}

export function setBrownNoiseVolume(volume) {
  currentVolume = Math.max(0.02, Math.min(1.0, volume));
  if (masterGain && ctx) {
    if (ctx.state !== 'running') {
      ctx.resume().catch(() => {});
    }
    try {
      masterGain.gain.setTargetAtTime(currentVolume, ctx.currentTime, 0.05);
    } catch {
      masterGain.gain.value = currentVolume;
    }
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
