// Pure Web Audio warm Brown Noise generator for ADHD focus (zero external files, works offline)

let ctx = null;
let sourceNode = null;
let gainNode = null;
let running = false;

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

export function isBrownNoisePlaying() {
  return running;
}

export function startBrownNoise(volume = 0.22) {
  const audioCtx = ensureCtx();
  if (!audioCtx) return false;
  stopBrownNoise();

  const bufferSize = audioCtx.sampleRate * 4; // 4-second seamless loop
  const buffer = audioCtx.createBuffer(2, bufferSize, audioCtx.sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const out = buffer.getChannelData(ch);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      out[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = out[i];
      out[i] *= 3.2; // normalize gentle brown warmth
    }
    // Crossfade last 2000 samples into first 2000 for click-free loop
    const fade = 2000;
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      out[bufferSize - fade + i] = out[bufferSize - fade + i] * (1 - t) + out[i] * t;
    }
  }

  const src = audioCtx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;

  // Warm low-pass filter so it sounds like soft rain / cabin hum
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 380;

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.02, volume), audioCtx.currentTime + 0.4);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  src.start();

  sourceNode = src;
  gainNode = gain;
  running = true;
  return true;
}

export function setBrownNoiseVolume(volume) {
  if (gainNode && ctx) {
    gainNode.gain.setTargetAtTime(Math.max(0.01, volume), ctx.currentTime, 0.08);
  }
}

export function stopBrownNoise() {
  try {
    if (sourceNode) {
      sourceNode.stop();
      sourceNode.disconnect();
    }
  } catch {}
  sourceNode = null;
  gainNode = null;
  running = false;
}
