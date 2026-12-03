import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Play, Pause, RotateCcw, RotateCw, Download, FileText, ChevronDown, ChevronUp, Car } from 'lucide-react';

export default function PodcastStudio({ initialPodcastId = null, onListenXp }) {
  const [podcasts, setPodcasts] = useState([]);
  const [activeId, setActiveId] = useState(initialPodcastId || 'ups-cashflow-special');
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showScript, setShowScript] = useState(false);
  const audioRef = useRef(null);

  const assetUrl = (u) => (u ? `${import.meta.env.BASE_URL}${u.replace(/^\//, '')}` : '');

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}podcasts/podcasts_meta.json`)
      .then((r) => r.json())
      .then((data) => {
        setPodcasts(data);
        if (initialPodcastId) setActiveId(initialPodcastId);
      })
      .catch(() => {});
  }, [initialPodcastId]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  const active = podcasts.find((p) => p.id === activeId) || podcasts[0];

  const selectPodcast = (id) => {
    setActiveId(id);
    setPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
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
            Alle 5 Fächer im 2-Moderatoren-Podcast
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Max &amp; Lena gehen den gesamten Prüfungsstoff locker, mit Eselsbrücken, Klausurfallen und Mini-Checks für unterwegs durch ({totalMin} Min gesamt).
          </p>
        </div>
        <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
          ✅ Alle {podcasts.length} Folgen direkt im Browser streamen oder als <strong>MP3 fürs Handy</strong> laden!
        </div>
      </div>

      {/* Episode Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {podcasts.map((p, idx) => {
          const isSel = active?.id === p.id;
          const isSpecial = p.id === 'ups-cashflow-special';
          const isArchiveSpecial = p.id === 'ups-db-special';
          return (
            <button
              key={p.id}
              onClick={() => selectPodcast(p.id)}
              className={`p-3.5 rounded-[20px] border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                isSel
                  ? 'bg-[#2c2c2e]/90 border-[#0a84ff]/60 shadow-lg scale-[1.01]'
                  : isSpecial
                  ? 'bg-[#0a84ff]/12 border-[#0a84ff]/45 hover:border-[#64d2ff]'
                  : 'apple-glass hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full text-black"
                  style={{ backgroundColor: p.color }}
                >
                  {isSpecial ? '🔥 CASH-FLOW-SPEZIAL' : isArchiveSpecial ? 'Vertiefung DB' : `Folge ${idx}`}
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
            key={active.url}
            src={assetUrl(active.url)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || active.durationSec)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => {
              setPlaying(false);
              if (onListenXp) onListenXp(active.id);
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
