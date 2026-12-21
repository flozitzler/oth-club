import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Car, Play, Pause, SkipBack, SkipForward, RotateCcw, RotateCw,
  Headphones, HelpCircle, Layers, Volume2, Download, CheckCircle2, BookOpen
} from 'lucide-react';
import { ProgressBar, useProgressList, useProgressMap } from '../utils/progressStore';

/**
 * StudyFlow Auto-Modus (CarPlay & iOS Sperrbildschirm-ready!)
 *  - Ein einziges persistentes <audio>-Element (kein key-Remount!), damit die iOS/CarPlay
 *    Audio-Session beim Titelwechsel im Hintergrund stabil bleibt.
 *  - Volle navigator.mediaSession Integration (Play, Pause, Nächster/Vorheriger Titel,
 *    ±15s, Sperrbildschirm-Cover & Live-Fortschritt wie bei Spotify).
 *  - Riesige, blinde-Bedienung-Buttons + Kapitel-Struktur & englische UI für PRM/CC.
 */

export default function CarMode({ onListenXp }) {
  const [episodes, setEpisodes] = useState([]);
  const [playlist, setPlaylist] = useState('all'); // all | drive | quiz | podcast
  const [activeId, setActiveId] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const { ids: completedIds, markDone: markAudioDone } = useProgressList('audio_completed');
  const { map: savedPositions, setEntry: savePosition } = useProgressMap('audio_positions');
  const audioRef = useRef(null);
  const wantPlayRef = useRef(false);
  const lastSavedSecRef = useRef(0);

  const assetUrl = (u) => (u ? `${import.meta.env.BASE_URL}${u.replace(/^\//, '')}` : '');

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}podcasts/podcasts_meta.json`)
      .then((r) => r.json())
      .then((data) => {
        setEpisodes(data);
        if (data.length > 0) setActiveId(data[0].id);
      })
      .catch(() => {});
  }, []);

  const queue = useMemo(() => {
    if (playlist === 'all') return episodes;
    return episodes.filter((e) => (e.group || 'podcast') === playlist);
  }, [episodes, playlist]);

  const activeIdx = Math.max(0, queue.findIndex((e) => e.id === activeId));
  const active = queue[activeIdx] || queue[0] || episodes[0];
  const isEn = active?.subjectId === 'prm' || active?.subjectId === 'cc';

  // Keep same <audio> element & only swap src so iOS Lockscreen / CarPlay keeps background audio alive!
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !active?.url) return;
    const nextSrc = new URL(assetUrl(active.url), window.location.href).href;
    if (el.src !== nextSrc) {
      el.src = nextSrc;
      el.load();
      el.playbackRate = speed;
      const resumeSec = savedPositions[active.id] || 0;
      const safeResume = resumeSec > 5 && resumeSec < (active.durationSec || 600) - 8 ? resumeSec : 0;
      el.currentTime = safeResume;
      setCurrentTime(safeResume);
      setDuration(active.durationSec || 0);
      if (wantPlayRef.current) {
        el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }
  }, [active?.url, active?.durationSec]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  const playPause = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      wantPlayRef.current = true;
      el.playbackRate = speed;
      el.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      wantPlayRef.current = false;
      el.pause();
      setPlaying(false);
    }
  };

  const jumpTrack = (delta, autoStart = true) => {
    if (!queue.length) return;
    const next = queue[(activeIdx + delta + queue.length) % queue.length];
    if (!next) return;
    wantPlayRef.current = autoStart;
    setActiveId(next.id);
  };

  const seekBy = (delta) => {
    const el = audioRef.current;
    if (!el) return;
    const maxD = el.duration || active?.durationSec || 600;
    const t = Math.max(0, Math.min(maxD, el.currentTime + delta));
    el.currentTime = t;
    setCurrentTime(t);
  };

  const seekTo = (sec) => {
    const el = audioRef.current;
    if (!el) return;
    const maxD = el.duration || active?.durationSec || 600;
    const t = Math.max(0, Math.min(maxD, sec));
    el.currentTime = t;
    setCurrentTime(t);
  };

  // Full iOS Lockscreen & CarPlay MediaSession API
  useEffect(() => {
    if (!('mediaSession' in navigator) || !active) return;
    const artUrl = new URL(`${import.meta.env.BASE_URL}icons/icon-512.png`, window.location.href).href;
    const activeEn = active.subjectId === 'prm' || active.subjectId === 'cc';
    const chapterPrefix = active.chapterOrder
      ? `${activeEn ? 'Chapter' : 'Kapitel'} ${active.chapterOrder}`
      : '';
    const albumName = active.chapterTitle
      ? `${(active.subjectId || '').toUpperCase()} · ${chapterPrefix}: ${active.chapterTitle}`
      : activeEn
      ? 'StudyFlow Audio'
      : 'StudyFlow Lern-Audio';
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: active.title,
        artist: 'StudyFlow · Max & Lea',
        album: albumName,
        artwork: [
          { src: artUrl, sizes: '512x512', type: 'image/png' },
        ],
      });
      navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => {
        wantPlayRef.current = true;
        audioRef.current?.play().then(() => setPlaying(true)).catch(() => {});
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        wantPlayRef.current = false;
        audioRef.current?.pause();
        setPlaying(false);
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => jumpTrack(-1, true));
      navigator.mediaSession.setActionHandler('nexttrack', () => jumpTrack(1, true));
      navigator.mediaSession.setActionHandler('seekbackward', (d) => seekBy(-(d?.seekOffset || 15)));
      navigator.mediaSession.setActionHandler('seekforward', (d) => seekBy(d?.seekOffset || 15));
      navigator.mediaSession.setActionHandler('seekto', (d) => {
        if (typeof d?.seekTime === 'number') seekTo(d.seekTime);
      });
    } catch {
      // ignore unsupported handlers
    }
  }, [active, playing, activeIdx, queue]);

  // Sync position state to Lockscreen & CarPlay scrubber
  useEffect(() => {
    if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
    const d = duration || active?.durationSec || 0;
    if (d > 0 && currentTime >= 0 && currentTime <= d) {
      try {
        navigator.mediaSession.setPositionState({
          duration: d,
          playbackRate: speed,
          position: currentTime,
        });
      } catch {
        // ignore
      }
    }
  }, [Math.floor(currentTime), duration, speed, active]);

  const fmt = (s) => {
    const m = Math.floor((s || 0) / 60);
    const sec = Math.floor((s || 0) % 60);
    return `${m}:${String(sec).padStart(2, '0')}`;
  };

  const totalMin = Math.round(queue.reduce((a, e) => a + (e.durationSec || 0), 0) / 60);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-24">
      {/* Persistent single <audio> element (never remounted!) */}
      <audio
        ref={audioRef}
        preload="auto"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || active?.durationSec || 0)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrentTime(t);
          if (active && Math.abs(t - lastSavedSecRef.current) >= 4) {
            lastSavedSecRef.current = t;
            savePosition(active.id, Math.floor(t));
          }
        }}
        onEnded={() => {
          if (active) {
            markAudioDone(active.id);
            savePosition(active.id, 0);
            if (onListenXp) onListenXp(active.id);
          }
          if (activeIdx + 1 < queue.length) {
            jumpTrack(1, true);
          } else {
            wantPlayRef.current = false;
            setPlaying(false);
          }
        }}
      />

      {/* Car-Mode Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-400">
            <Car className="w-4 h-4" />
            {isEn ? 'Car Mode · CarPlay & Lockscreen Active' : 'Auto-Modus · CarPlay & Sperrbildschirm aktiv'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            {isEn ? `Hands-Free Audio Learning (${totalMin} min)` : `Nur Zuhören & Mitdenken (${totalMin} Min)`}
          </h1>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs font-bold text-emerald-200 inline-flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5" />
          {isEn ? 'Auto-Next ON · Lockscreen Controls' : 'Auto-Weiter AN · Lockscreen-Steuerung'}
        </div>
      </div>

      {/* Saved Audio Progress Bar */}
      <ProgressBar
        done={episodes.filter((e) => completedIds.includes(e.id)).length}
        total={episodes.length || 34}
        label={
          isEn
            ? 'Total Audio Progress (Position & Completed saved automatically)'
            : 'Audio-Gesamtfortschritt (Position & Gehört dauerhaft gespeichert)'
        }
        color="#10b981"
      />

      {/* 4 Clean Playlists */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          {
            id: 'all',
            label: isEn ? `All (${episodes.length})` : `Komplett (${episodes.length})`,
            icon: Layers,
          },
          {
            id: 'drive',
            label: isEn
              ? `Lessons (${episodes.filter((e) => e.group === 'drive').length})`
              : `Lektionen (${episodes.filter((e) => e.group === 'drive').length})`,
            icon: Car,
          },
          {
            id: 'quiz',
            label: isEn
              ? `Audio Quiz (${episodes.filter((e) => e.group === 'quiz').length})`
              : `Hör-Quiz (${episodes.filter((e) => e.group === 'quiz').length})`,
            icon: HelpCircle,
          },
          {
            id: 'podcast',
            label: isEn
              ? `Deep Dives (${episodes.filter((e) => (e.group || 'podcast') === 'podcast').length})`
              : `Vertiefung (${episodes.filter((e) => (e.group || 'podcast') === 'podcast').length})`,
            icon: Headphones,
          },
        ].map((pl) => {
          const Icon = pl.icon;
          const isSel = playlist === pl.id;
          return (
            <button
              key={pl.id}
              type="button"
              onClick={() => {
                setPlaylist(pl.id);
                const nextList = pl.id === 'all' ? episodes : episodes.filter((e) => (e.group || 'podcast') === pl.id);
                if (nextList.length && !nextList.some((e) => e.id === activeId)) {
                  setActiveId(nextList[0].id);
                }
              }}
              className={`px-3 py-3 rounded-2xl text-xs font-extrabold border inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                isSel
                  ? 'bg-sky-500 text-slate-950 border-sky-300 shadow-lg shadow-sky-500/25'
                  : 'bg-[#0d1424] text-slate-300 border-white/10 hover:bg-white/[0.08]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" /> {pl.label}
            </button>
          );
        })}
      </div>

      {/* Giant CarPlay-Style Player Card */}
      {active && (
        <section className="rounded-3xl bg-gradient-to-b from-[#111b33] to-[#0a1020] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-2 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-extrabold text-slate-950"
                style={{ backgroundColor: active.color || '#38bdf8' }}
              >
                {activeIdx + 1} / {queue.length} · {(active.subjectId || '').toUpperCase()}
                {active.group === 'quiz'
                  ? isEn
                    ? ' · INTERACTIVE AUDIO QUIZ'
                    : ' · INTERAKTIVES HÖR-QUIZ'
                  : ''}
              </span>
            </div>
            {active.chapterTitle && (
              <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-slate-200 max-w-full">
                <BookOpen className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                <span className="truncate">
                  {isEn ? `Chapter ${active.chapterOrder || 1}` : `Kapitel ${active.chapterOrder || 1}`}: {active.chapterTitle}
                </span>
              </div>
            )}
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug pt-0.5">
              {active.title}
            </h2>
            <p className="text-sm text-slate-400">{active.subtitle}</p>
          </div>

          {/* Scrubber */}
          <div className="space-y-1.5">
            <input
              type="range"
              min="0"
              max={duration || active.durationSec || 100}
              step="0.5"
              value={currentTime}
              onChange={(e) => seekTo(+e.target.value)}
              className="w-full h-3 rounded-lg cursor-pointer"
              style={{ accentColor: active.color || '#38bdf8' }}
            />
            <div className="flex justify-between text-xs font-mono text-slate-400">
              <span>{fmt(currentTime)}</span>
              <span>-{fmt(Math.max(0, (duration || active.durationSec || 0) - currentTime))}</span>
            </div>
          </div>

          {/* GIANT Eyes-Free Controls */}
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => jumpTrack(-1, playing)}
              className="w-14 h-14 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-white flex items-center justify-center cursor-pointer"
              title={isEn ? 'Previous Episode' : 'Vorheriger Abschnitt'}
            >
              <SkipBack className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => seekBy(-15)}
              className="w-14 h-14 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-slate-200 flex flex-col items-center justify-center text-[10px] font-bold cursor-pointer"
              title={isEn ? 'Rewind 15 seconds' : '15 Sekunden zurück'}
            >
              <RotateCcw className="w-5 h-5" />
              15s
            </button>
            <button
              type="button"
              onClick={playPause}
              className="w-20 h-20 rounded-full text-slate-950 flex items-center justify-center shadow-2xl hover:scale-105 transition cursor-pointer"
              style={{ backgroundColor: active.color || '#38bdf8' }}
              title={playing ? 'Pause' : isEn ? 'Play' : 'Abspielen'}
            >
              {playing ? <Pause className="w-9 h-9" /> : <Play className="w-9 h-9 ml-1" />}
            </button>
            <button
              type="button"
              onClick={() => seekBy(15)}
              className="w-14 h-14 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-slate-200 flex flex-col items-center justify-center text-[10px] font-bold cursor-pointer"
              title={isEn ? 'Forward 15 seconds' : '15 Sekunden vor'}
            >
              <RotateCw className="w-5 h-5" />
              15s
            </button>
            <button
              type="button"
              onClick={() => jumpTrack(1, playing)}
              className="w-14 h-14 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-white flex items-center justify-center cursor-pointer"
              title={isEn ? 'Next Episode' : 'Nächster Abschnitt'}
            >
              <SkipForward className="w-6 h-6" />
            </button>
          </div>

          {/* Speed & Offline Download */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
            <div className="flex items-center gap-1.5">
              {[1, 1.25, 1.5].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeed(sp)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-extrabold cursor-pointer ${
                    speed === sp ? 'bg-white text-slate-950' : 'bg-white/[0.07] text-slate-300'
                  }`}
                >
                  {sp}×
                </button>
              ))}
            </div>
            <a
              href={assetUrl(active.url)}
              download={active.filename}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-xs font-bold text-slate-200"
            >
              <Download className="w-3.5 h-3.5" /> {isEn ? 'Save MP3' : 'MP3 sichern'}
            </a>
          </div>
        </section>
      )}

      {/* Chapter-Organized Queue List */}
      <div className="rounded-3xl bg-[#0d1424] border border-white/10 p-4 space-y-2">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 px-2 pb-1">
          {isEn
            ? `Queue by Chapter (${queue.length} Episodes · ${totalMin} min)`
            : `Warteschlange nach Kapiteln (${queue.length} Folgen · ${totalMin} Min)`}
        </div>
        <div className="space-y-1.5 max-h-[28rem] overflow-y-auto pr-1">
          {queue.map((ep, idx) => {
            const isSel = active?.id === ep.id;
            const isDone = completedIds.includes(ep.id);
            const epEn = ep.subjectId === 'prm' || ep.subjectId === 'cc';
            const prevEp = idx > 0 ? queue[idx - 1] : null;
            const showChapterDivider = ep.chapterId && ep.chapterId !== prevEp?.chapterId;

            return (
              <React.Fragment key={ep.id}>
                {showChapterDivider && (
                  <div className="flex items-center gap-2 px-2 pt-2.5 pb-1 first:pt-0.5">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: ep.color || '#38bdf8' }}
                    />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-300 truncate">
                      {(ep.subjectId || '').toUpperCase()} · {epEn ? `Chapter ${ep.chapterOrder || 1}` : `Kapitel ${ep.chapterOrder || 1}`} — {ep.chapterTitle}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    wantPlayRef.current = true;
                    setActiveId(ep.id);
                  }}
                  className={`w-full text-left px-3.5 py-3 rounded-2xl border flex items-center justify-between gap-3 transition cursor-pointer ${
                    isSel
                      ? 'bg-sky-500/15 border-sky-400/50 text-white'
                      : 'bg-white/[0.02] border-white/[0.06] text-slate-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="shrink-0 w-7 h-7 rounded-xl bg-white/[0.08] text-xs font-mono font-bold flex items-center justify-center">
                      {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">{ep.title}</div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {ep.chapterTitle ? `${epEn ? `Ch. ${ep.chapterOrder}` : `Kap. ${ep.chapterOrder}`} · ${ep.subtitle}` : ep.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-mono text-slate-400">{fmt(ep.durationSec)}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
