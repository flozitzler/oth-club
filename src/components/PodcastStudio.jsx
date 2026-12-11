import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Play, Pause, RotateCcw, RotateCw, Download, FileText, ChevronDown, ChevronUp, Car, CheckCircle2 } from 'lucide-react';
import { ProgressBar, useProgressList } from '../utils/progressStore';

export default function PodcastStudio({ initialPodcastId = null, onListenXp }) {
  const [podcasts, setPodcasts] = useState([]);
  const [activeId, setActiveId] = useState(initialPodcastId || 'drive-wp-1');
  const [groupFilter, setGroupFilter] = useState('all'); // all | drive | podcast
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [autoNext, setAutoNext] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showScript, setShowScript] = useState(false);
  const { ids: completedAudio, markDone: markAudioDone } = useProgressList('audio_completed');
  const audioRef = useRef(null);

  const assetUrl = (u) => (u ? `${import.meta.env.BASE_URL}${u.replace(/^\//, '')}` : '');

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}podcasts/podcasts_meta.json`)
      .then((r) => r.json())
      .then((data) => {
        setPodcasts(data);
        if (initialPodcastId && data.some((p) => p.id === initialPodcastId)) {
          setActiveId(initialPodcastId);
        } else if (data.length > 0) {
          setActiveId(data[0].id);
        }
      })
      .catch(() => {});
  }, [initialPodcastId]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  const filteredPodcasts = podcasts.filter(
    (p) =>
      (groupFilter === 'all' || (p.group || 'podcast') === groupFilter) &&
      (subjectFilter === 'all' || p.subjectId === subjectFilter)
  );
  const active = podcasts.find((p) => p.id === activeId) || filteredPodcasts[0] || podcasts[0];

  // Lockscreen & CarPlay MediaSession controls in PodcastStudio too!
  useEffect(() => {
    if (!('mediaSession' in navigator) || !active) return;
    const artUrl = new URL(`${import.meta.env.BASE_URL}icons/icon-512.png`, window.location.href).href;
    const list = filteredPodcasts.length ? filteredPodcasts : podcasts;
    const curIdx = list.findIndex((p) => p.id === active.id);
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: active.title,
        artist: 'StudyFlow · Max & Lea',
        album: 'StudyFlow Lern-Audio',
        artwork: [{ src: artUrl, sizes: '512x512', type: 'image/png' }],
      });
      navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => {
        audioRef.current?.play().then(() => setPlaying(true)).catch(() => {});
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        audioRef.current?.pause();
        setPlaying(false);
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        if (list.length) selectPodcast(list[(curIdx - 1 + list.length) % list.length].id, true);
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        if (list.length) selectPodcast(list[(curIdx + 1) % list.length].id, true);
      });
      navigator.mediaSession.setActionHandler('seekbackward', () => seekTo(currentTime - 15));
      navigator.mediaSession.setActionHandler('seekforward', () => seekTo(currentTime + 15));
    } catch {
      // ignore
    }
  }, [active, playing, filteredPodcasts.length]);

  const selectPodcast = (id, autoPlayNow = false) => {
    setActiveId(id);
    setPlaying(autoPlayNow);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (autoPlayNow) {
      setTimeout(() => {
        audioRef.current?.play().catch(() => {});
      }, 150);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const seekTo = (sec) => {
    if (!audioRef.current) return;
    const clamped = Math.max(0, Math.min(duration || active?.durationSec || 600, sec));
    audioRef.current.currentTime = clamped;
    setCurrentTime(clamped);
    if (!playing) {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const fmt = (s) => {
    const m = Math.floor((s || 0) / 60);
    const sec = Math.floor((s || 0) % 60);
    return `${m}:${String(sec).padStart(2, '0')}`;
  };

  const totalMin = Math.round(podcasts.reduce((a, p) => a + (p.durationSec || 0), 0) / 60);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-400">
            <Car className="w-4 h-4" /> StudyFlow · Lern-Podcasts für die Fahrt
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Lern-Audio für die Fahrt (Neue Stimmen · {totalMin} Min)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Max &amp; Lea gehen alle 5 Fächer in kompakten Abschnitten durch — ideal fürs Auto mit automatischem Weiterhören.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAutoNext((v) => !v)}
          className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
            autoNext
              ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
              : 'bg-white/[0.06] border-white/15 text-slate-300'
          }`}
        >
          {autoNext ? 'Auto-Weiter im Auto: AN' : 'Auto-Weiter im Auto: AUS'}
        </button>
      </div>

      {/* Gespeicherte Audio-Progress-Bar */}
      <ProgressBar
        done={podcasts.filter((p) => completedAudio.includes(p.id)).length}
        total={podcasts.length || 34}
        label="Audio-Fortschritt (100 % Unterrichtsstoff · dauerhaft gespeichert)"
        color="#6366f1"
      />

      {/* Section & Subject Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: `Alle (${podcasts.length})` },
            { id: 'drive', label: `Fahrt-Module (${podcasts.filter((p) => p.group === 'drive').length})` },
            { id: 'quiz', label: `Hör-Quiz (${podcasts.filter((p) => p.group === 'quiz').length})` },
            { id: 'podcast', label: `Vertiefung (${podcasts.filter((p) => (p.group || 'podcast') === 'podcast').length})` },
          ].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                groupFilter === g.id
                  ? 'bg-sky-500 text-slate-950'
                  : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['all', 'wp', 'iuf', 'prm', 'cc', 'ups'].map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold uppercase transition cursor-pointer ${
                subjectFilter === sub
                  ? 'bg-white text-slate-950'
                  : 'bg-white/[0.05] text-slate-400 hover:text-white'
              }`}
            >
              {sub === 'all' ? 'Alle Fächer' : sub}
            </button>
          ))}
        </div>
      </div>

      {/* Episode Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {filteredPodcasts.map((p, idx) => {
          const isSel = active?.id === p.id;
          const isDrive = p.group === 'drive';
          const isSpecial = p.id.endsWith('-special');
          return (
            <button
              key={p.id}
              onClick={() => selectPodcast(p.id)}
              className={`p-3.5 rounded-[20px] border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                isSel
                  ? 'bg-[#2c2c2e]/90 border-[#0a84ff]/60 shadow-lg scale-[1.01]'
                  : isDrive
                  ? 'bg-emerald-500/[0.07] border-emerald-400/25 hover:border-emerald-300/60'
                  : 'apple-glass hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full text-black"
                  style={{ backgroundColor: p.color }}
                >
                  {isDrive ? `Fahrt ${idx + 1} · ${(p.subjectId || '').toUpperCase()}` : p.group === 'quiz' ? `Hör-Quiz · ${(p.subjectId || '').toUpperCase()}` : `Vertiefung · ${(p.subjectId || '').toUpperCase()}`}
                </span>
                <span className="text-xs tabular-nums text-[#8e8e93]">{fmt(p.durationSec)}</span>
              </div>
              <div>
                <div className="font-semibold text-sm text-[#f5f5f7] leading-snug line-clamp-2">{p.title.split(':')[0]}</div>
                <div className="text-[11px] text-[#98989d] mt-0.5 line-clamp-2">{p.title.split(':')[1] || p.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Active Player */}
      {active && (
        <div className="rounded-[28px] apple-glass overflow-hidden">
          <audio
            ref={audioRef}
            playsInline
            src={assetUrl(active.url)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || active.durationSec)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => {
              setPlaying(false);
              if (active) markAudioDone(active.id);
              if (onListenXp) onListenXp(active.id);
              if (autoNext) {
                const list = filteredPodcasts.length ? filteredPodcasts : podcasts;
                const idx = list.findIndex((p) => p.id === active.id);
                if (idx >= 0 && idx + 1 < list.length) {
                  selectPodcast(list[idx + 1].id, true);
                }
              }
            }}
          />

          <div className="p-6 sm:p-7 relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: active.color }}
            />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${playing ? 'animate-pulse-soft' : ''}`}
                  style={{ backgroundColor: active.color }}
                >
                  <Headphones className="w-8 h-8 text-slate-950" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400">{active.subtitle}</div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">{active.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-2xl leading-relaxed">
                    {active.description}
                  </p>
                </div>
              </div>
              <a
                href={assetUrl(active.url)}
                download={active.filename}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.1] hover:bg-white/[0.18] border border-white/[0.1] text-xs font-semibold text-white shrink-0 self-start transition"
              >
                <Download className="w-4 h-4" /> MP3 herunterladen
              </a>
            </div>

            {/* Scrubber & Controls */}
            <div className="relative z-10 mt-6 space-y-3">
              <input
                type="range"
                min="0"
                max={duration || active.durationSec || 100}
                step="0.5"
                value={currentTime}
                onChange={(e) => seekTo(+e.target.value)}
                className="w-full h-2 rounded-lg cursor-pointer"
                style={{ accentColor: active.color }}
              />
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{fmt(currentTime)}</span>
                <span>{fmt(duration || active.durationSec)}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => seekTo(currentTime - 15)}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> 15s
                  </button>
                  <button
                    onClick={togglePlay}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-extrabold text-sm text-slate-950 cursor-pointer shadow-lg hover:opacity-90"
                    style={{ backgroundColor: active.color }}
                  >
                    {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    {playing ? 'Pause' : 'Abspielen'}
                  </button>
                  <button
                    onClick={() => seekTo(currentTime + 15)}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
                  >
                    15s <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {[1, 1.25, 1.5, 1.75].map((sp) => (
                    <button
                      key={sp}
                      onClick={() => setSpeed(sp)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                        speed === sp ? 'bg-white text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {sp}×
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chapter Jumps */}
          <div className="px-6 py-4 bg-slate-950/70 border-t border-slate-800 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Kapitelmarken (Klicken zum Springen)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {active.chapters?.map((ch, i) => {
                const nextStart = active.chapters[i + 1]?.startSec ?? Infinity;
                const isCurrent = currentTime >= ch.startSec && currentTime < nextStart;
                return (
                  <button
                    key={i}
                    onClick={() => seekTo(ch.startSec)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                      isCurrent
                        ? 'bg-slate-800 border-white/30 text-white font-bold'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <span className="truncate">{i + 1}. {ch.title}</span>
                    <span className="font-mono text-slate-400 shrink-0">{fmt(ch.startSec)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expandable Synced Transcript */}
          <div className="px-6 py-3 bg-slate-950 border-t border-slate-800">
            <button
              onClick={() => setShowScript(!showScript)}
              className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Mitlese-Skript ({active.transcript?.length || 0} Beiträge)
              {showScript ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {showScript && (
              <div className="mt-3 max-h-72 overflow-y-auto space-y-2 pr-2">
                {active.transcript?.map((t, i) => {
                  const nextS = active.transcript[i + 1]?.startSec ?? Infinity;
                  const isNow = currentTime >= t.startSec && currentTime < nextS;
                  return (
                    <div
                      key={i}
                      onClick={() => seekTo(t.startSec)}
                      className={`p-2.5 rounded-xl text-xs cursor-pointer transition ${
                        isNow ? 'bg-indigo-500/20 border border-indigo-500/40 text-white' : 'bg-slate-900/60 text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <span className={`font-bold mr-2 ${t.speaker === 'Max' ? 'text-sky-400' : 'text-pink-400'}`}>
                        {t.speaker}:
                      </span>
                      <span>{t.text}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
