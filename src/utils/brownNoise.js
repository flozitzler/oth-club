// Pure Web Audio ADHD Focus & Lo-Fi Music Studio (10 offline modes, zero external audio files)
// Noise & Nature: 'brown' | 'pink' | 'rain' | 'fireplace' | 'cabin' | 'cafe'
// Musical & Brainwave: 'lofi' | 'piano' | 'alpha' | 'gamma'

let ctx = null;
let activeNodes = [];
let activeTimers = [];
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
  { id: 'lofi', label: 'Lo-Fi Beats', emoji: '🎧', cat: 'Musik', desc: 'Warme Lo-Fi Jazz-Chords, Vinyl & sanfter Beat (74 BPM)' },
  { id: 'piano', label: 'Soft Piano', emoji: '🎹', cat: 'Musik', desc: 'Ruhiges Ambient-Felt-Piano zum tiefen Lernen' },
  { id: 'fireplace', label: 'Kamin-Knistern', emoji: '🔥', cat: 'Natur', desc: 'Echtes warmes Holzfeuer-Knistern & Glühen' },
  { id: 'brown', label: 'Brown Noise', emoji: '🌊', cat: 'Noise', desc: 'Tief & warm gegen Gedankenkarussell' },
  { id: 'rain', label: 'Regen', emoji: '🌧️', cat: 'Natur', desc: 'Weicher Regen ans Fenster' },
  { id: 'cafe', label: 'Study Café', emoji: '☕', cat: 'Natur', desc: 'Gemütliches leises Café-Rauschen' },
  { id: 'pink', label: 'Pink Noise', emoji: '🌸', cat: 'Noise', desc: 'Sanfter Wasserfall für Lesefokus' },
  { id: 'cabin', label: 'Flugzeug', emoji: '✈️', cat: 'Noise', desc: 'Tiefer Kabinen-Brummton (Hyperfokus)' },
  { id: 'alpha', label: '10 Hz Alpha', emoji: '🌿', cat: 'Fokus', desc: 'Entspannter Alpha-Drone (10 Hz Binaural)' },
  { id: 'gamma', label: '40 Hz Fokus', emoji: '🧠', cat: 'Fokus', desc: 'Binaural 40 Hz + warmes Rauschen' },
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
    if (type === 'brown' || type === 'cabin' || type === 'gamma' || type === 'fireplace' || type === 'cafe') {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.03 * w) / 1.03;
        let sample = last;
        if (type === 'fireplace') {
          // Warm hearth rumble + crisp random wood crackles/pops
          const swell = 0.72 + 0.28 * Math.sin((i / audioCtx.sampleRate) * Math.PI * 1.4 + ch * 1.7);
          sample *= swell;
          const r = Math.random();
          if (r < 0.00028) sample += (Math.random() * 2 - 1) * 0.45;
          else if (r < 0.0012) sample += (Math.random() * 2 - 1) * 0.14;
        } else if (type === 'cafe') {
          const murmur = 0.78 + 0.22 * Math.sin((i / audioCtx.sampleRate) * 2.1 + ch) * Math.cos((i / audioCtx.sampleRate) * 0.7);
          sample *= murmur;
        }
        out[i] = sample;
      }
    } else if (type === 'pink' || type === 'rain' || type === 'vinyl') {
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
        } else if (type === 'vinyl') {
          sample *= 0.28;
          if (Math.random() < 0.00022) sample += (Math.random() * 2 - 1) * 0.25;
        }
        out[i] = sample;
      }
    }

    const fade = 4096;
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      out[len - fade + i] = out[len - fade + i] * (1 - t) + out[i] * t;
    }

    let mean = 0;
    for (let i = 0; i < len; i++) mean += out[i];
    mean /= len;

    let sumSq = 0;
    for (let i = 0; i < len; i++) {
      out[i] -= mean;
      sumSq += out[i] * out[i];
    }
    const rms = Math.sqrt(sumSq / len) || 1;
    const targetRms = type === 'vinyl' ? 0.06 : type === 'brown' || type === 'cabin' || type === 'fireplace' ? 0.28 : 0.22;
    const gainScale = targetRms / rms;
    for (let i = 0; i < len; i++) {
      const v = out[i] * gainScale;
      out[i] = Math.max(-0.95, Math.min(0.95, v));
    }
  }
  return buf;
}

// Play a warm felt-piano / Rhodes note with gentle lowpass envelope
function playSoftNote(audioCtx, dest, freq, dur, vol = 0.09, wave = 'triangle', startOffset = 0) {
  const now = audioCtx.currentTime + startOffset;
  const osc = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gain = audioCtx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);

  const overtoneGain = audioCtx.createGain();
  overtoneGain.gain.value = 0.14;

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(1800, freq * 3.4), now);
  filter.frequency.exponentialRampToValueAtTime(Math.max(260, freq * 1.15), now + dur);

  gain.gain.setValueAtTime(0.0008, now);
  gain.gain.linearRampToValueAtTime(vol, now + 0.045);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

  osc.connect(filter);
  osc2.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  osc.start(now);
  osc2.start(now);
  osc.stop(now + dur + 0.06);
  osc2.stop(now + dur + 0.06);
}

// Soft muffled Lo-Fi kick + brush hat
function playLoFiKick(audioCtx, dest, startOffset = 0) {
  const now = audioCtx.currentTime + startOffset;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(115, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
  gain.gain.setValueAtTime(0.24, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.26);
}

function playLoFiRim(audioCtx, dest, startOffset = 0) {
  const now = audioCtx.currentTime + startOffset;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.07);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.1);
}

function startLoFiEngine(audioCtx, master) {
  // Subtle warm vinyl crackle bed
  const vinylSrc = audioCtx.createBufferSource();
  vinylSrc.buffer = makeLoopBuffer(audioCtx, 'vinyl');
  vinylSrc.loop = true;
  const vinylFilter = audioCtx.createBiquadFilter();
  vinylFilter.type = 'bandpass';
  vinylFilter.frequency.value = 1400;
  vinylFilter.Q.value = 0.6;
  vinylSrc.connect(vinylFilter);
  vinylFilter.connect(master);
  vinylSrc.start(0);
  activeNodes.push(vinylSrc, vinylFilter);

  // Lush Jazz Lo-Fi Progression (Dm9 → G13 → Cmaj9 → A7alt-feel) at ~74 BPM (1 bar = 3.24s)
  const chords = [
    [146.83, 261.63, 329.63, 349.23, 440.0], // Dm9
    [196.0, 246.94, 329.63, 349.23, 440.0],  // G13
    [130.81, 246.94, 293.66, 329.63, 392.0], // Cmaj9
    [110.0, 220.0, 261.63, 329.63, 392.0],   // Am9
  ];
  const melodyPool = [523.25, 587.33, 659.25, 783.99, 880.0, 440.0];
  let barIdx = 0;

  const scheduleBar = () => {
    if (currentMode !== 'lofi') return;
    const chord = chords[barIdx % chords.length];
    const beat = 0.81; // 74 BPM

    // Warm strummed Rhodes chord
    chord.forEach((freq, idx) => {
      playSoftNote(audioCtx, master, freq, beat * 3.8, idx === 0 ? 0.11 : 0.065, 'triangle', idx * 0.03);
    });

    // Gentle melody sparkle on beat 2.5 or 3.5
    if (barIdx % 2 === 1) {
      const m1 = melodyPool[Math.floor(Math.random() * melodyPool.length)];
      const m2 = melodyPool[Math.floor(Math.random() * melodyPool.length)];
      playSoftNote(audioCtx, master, m1, 1.1, 0.05, 'sine', beat * 1.5);
      playSoftNote(audioCtx, master, m2, 1.3, 0.045, 'sine', beat * 2.75);
    }

    // Mellow boom-bap pulse
    playLoFiKick(audioCtx, master, 0);
    playLoFiRim(audioCtx, master, beat * 1);
    playLoFiKick(audioCtx, master, beat * 2.5);
    playLoFiRim(audioCtx, master, beat * 3);

    barIdx += 1;
  };

  scheduleBar();
  const timer = setInterval(scheduleBar, 3240);
  activeTimers.push(timer);
}

function startAmbientPianoEngine(audioCtx, master) {
  // Soft felt-piano pentatonic arpeggios in D major / B minor (ultra calming for studying)
  const bassRoots = [146.83, 123.47, 98.0, 110.0]; // D3, B2, G2, A2
  const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99];
  let step = 0;

  const playPhrase = () => {
    if (currentMode !== 'piano') return;
    const root = bassRoots[step % bassRoots.length];
    playSoftNote(audioCtx, master, root, 4.4, 0.12, 'sine', 0);
    playSoftNote(audioCtx, master, root * 1.5, 4.0, 0.07, 'triangle', 0.08);

    // 4 delicate felt-piano notes drifting across the bar
    for (let i = 0; i < 4; i++) {
      const note = scale[(step * 2 + i * 2 + (Math.random() > 0.6 ? 1 : 0)) % scale.length];
      playSoftNote(audioCtx, master, note, 2.6, 0.065, 'sine', 0.65 + i * 0.85);
    }
    step += 1;
  };

  playPhrase();
  const timer = setInterval(playPhrase, 4400);
  activeTimers.push(timer);
}

function startAlphaDroneEngine(audioCtx, master) {
  // 10 Hz Alpha binaural beat (220 Hz L / 230 Hz R) + warm soft pad fifth (330 Hz)
  const merger = audioCtx.createChannelMerger(2);
  const left = audioCtx.createOscillator();
  const right = audioCtx.createOscillator();
  const fifth = audioCtx.createOscillator();
  const padGain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();

  left.type = 'sine';
  right.type = 'sine';
  fifth.type = 'triangle';
  left.frequency.value = 220;
  right.frequency.value = 230; // 10 Hz Alpha beat!
  fifth.frequency.value = 330;

  filter.type = 'lowpass';
  filter.frequency.value = 480;
  padGain.gain.value = 0.14;

  const fifthGain = audioCtx.createGain();
  fifthGain.gain.value = 0.04;

  left.connect(merger, 0, 0);
  right.connect(merger, 0, 1);
  merger.connect(padGain);
  fifth.connect(fifthGain);
  fifthGain.connect(filter);
  filter.connect(master);
  padGain.connect(master);

  left.start(0);
  right.start(0);
  fifth.start(0);
  activeNodes.push(left, right, fifth, fifthGain, merger, padGain, filter);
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
  currentMode = mode;

  const master = audioCtx.createGain();
  master.gain.value = currentVolume;
  master.connect(audioCtx.destination);
  masterGain = master;

  if (mode === 'lofi') {
    startLoFiEngine(audioCtx, master);
  } else if (mode === 'piano') {
    startAmbientPianoEngine(audioCtx, master);
  } else if (mode === 'alpha') {
    startAlphaDroneEngine(audioCtx, master);
  } else {
    const src = audioCtx.createBufferSource();
    src.buffer = makeLoopBuffer(audioCtx, mode);
    src.loop = true;

    const filter = audioCtx.createBiquadFilter();
    if (mode === 'brown') {
      filter.type = 'lowpass';
      filter.frequency.value = 560;
      filter.Q.value = 0.7;
    } else if (mode === 'fireplace') {
      filter.type = 'lowpass';
      filter.frequency.value = 1850;
      filter.Q.value = 0.5;
    } else if (mode === 'cafe') {
      filter.type = 'bandpass';
      filter.frequency.value = 680;
      filter.Q.value = 0.45;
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
  }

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
  for (const tid of activeTimers) {
    try { clearInterval(tid); } catch {}
  }
  activeTimers = [];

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
