import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Headphones,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Download,
  FileText,
  ChevronDown,
  ChevronUp,
  Car,
  CheckCircle2,
  BookOpen,
  Volume2,
  Layers,
} from 'lucide-react';
import { ProgressBar, useProgressList } from '../utils/progressStore';

const SUBJECT_META = {
  wp: { label: 'Wirtschaftspolitik (WP)', short: 'WP', color: '#10b981', en: false },
  iuf: { label: 'Internationale Unternehmensführung (IUF)', short: 'IUF', color: '#06b6d4', en: false },
  prm: { label: 'Project Management (PRM)', short: 'PRM', color: '#6366f1', en: true },
  cc: { label: 'Corporate Communications (CC)', short: 'CC', color: '#f59e0b', en: true },
  ups: { label: 'Unternehmensplanspiel (UPS)', short: 'UPS', color: '#f43f5e', en: false },
};

const SUBJECT_ORDER = ['wp', 'iuf', 'prm', 'cc', 'ups'];

export default function PodcastStudio({ initialPodcastId = null, onListenXp }) {
  const [podcasts, setPodcasts] = useState([]);
  const [activeId, setActiveId] = useState(initialPodcastId || 'drive-wp-1');
  const [groupFilter, setGroupFilter] = useState('all'); // all | drive | quiz | podcast
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [collapsedChapters, setCollapsedChapters] = useState({});
  const [autoNext, setAutoNext] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showScript, setShowScript] = useState(false);
  const { ids: completedAudio, markDone: markAudioDone } = useProgressList('audio_completed');
  const audioRef = useRef(null);
  const playerRef = useRef(null);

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

  // Expand all chapters automatically when switching to a single subject
  useEffect(() => {
    if (subjectFilter !== 'all') {
      setCollapsedChapters({});
    }
  }, [subjectFilter]);

  const isEnPage = subjectFilter === 'cc' || subjectFilter === 'prm';

  const filteredPodcasts = useMemo(
    () =>
      podcasts.filter(
        (p) =>
          (groupFilter === 'all' || (p.group || 'podcast') === groupFilter) &&
          (subjectFilter === 'all' || p.subjectId === subjectFilter)
      ),
    [podcasts, groupFilter, subjectFilter]
  );

  // Group filtered episodes by Subject -> Chapter
  const groupedSubjects = useMemo(() => {
    const subjectMap = new Map();
    for (const ep of filteredPodcasts) {
      const sId = ep.subjectId || 'wp';
      if (!subjectMap.has(sId)) subjectMap.set(sId, new Map());
      const chMap = subjectMap.get(sId);
      const chId = ep.chapterId || `${sId}-ch1`;
      if (!chMap.has(chId)) {
        chMap.set(chId, {
          chapterId: chId,
          chapterOrder: ep.chapterOrder || 1,
          chapterTitle: ep.chapterTitle || 'Kapitel',
          chapterSubtitle: ep.chapterSubtitle || '',
          subjectId: sId,
          color: ep.color || SUBJECT_META[sId]?.color || '#6366f1',
          episodes: [],
        });
      }
      chMap.get(chId).episodes.push(ep);
    }

    return SUBJECT_ORDER.filter((sId) => subjectMap.has(sId)).map((sId) => {
      const chapters = Array.from(subjectMap.get(sId).values())
        .sort((a, b) => a.chapterOrder - b.chapterOrder)
        .map((ch) => ({
          ...ch,
          episodes: [...ch.episodes].sort((a, b) => (a.episodeOrder || 0) - (b.episodeOrder || 0)),
        }));
      return {
        subjectId: sId,
        meta: SUBJECT_META[sId] || { label: sId.toUpperCase(), short: sId.toUpperCase(), color: '#6366f1', en: false },
        chapters,
      };
    });
  }, [filteredPodcasts]);

  const active = podcasts.find((p) => p.id === activeId) || filteredPodcasts[0] || podcasts[0];
  const isActiveEn = isEnPage || active?.subjectId === 'cc' || active?.subjectId === 'prm';

  // Lockscreen & CarPlay MediaSession controls
  useEffect(() => {
    if (!('mediaSession' in navigator) || !active) return;
    const artUrl = new URL(`${import.meta.env.BASE_URL}icons/icon-512.png`, window.location.href).href;
    const list = filteredPodcasts.length ? filteredPodcasts : podcasts;
    const curIdx = list.findIndex((p) => p.id === active.id);
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: active.title,
        artist: 'StudyFlow · Max & Lea',
        album: active.chapterTitle || 'StudyFlow Audio',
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
      // ignore unsupported handlers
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

  const playChapter = (chapter, e) => {
    if (e) e.stopPropagation();
    if (!chapter?.episodes?.length) return;
    // Start at first uncompleted episode in the chapter, or episode 1 if all completed
    const firstUnfinished = chapter.episodes.find((ep) => !completedAudio.includes(ep.id));
    const target = firstUnfinished || chapter.episodes[0];
    setCollapsedChapters((prev) => ({ ...prev, [chapter.chapterId]: false }));
    selectPodcast(target.id, true);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const toggleChapter = (chapterId) => {
    setCollapsedChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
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

  const getEpisodeTag = (ep, en) => {
    if (ep.group === 'quiz') return en ? 'Audio Quiz' : 'Hör-Quiz';
    if (ep.group === 'drive') return en ? 'Lesson' : 'Lektion';
    return en ? 'Deep Dive' : 'Vertiefung';
  };

  const getTagStyle = (ep) => {
    if (ep.group === 'quiz') return 'bg-amber-500/15 text-amber-300 border-amber-400/30';
    if (ep.group === 'drive') return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';
    return 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30';
  };

  const scopePodcasts = subjectFilter === 'all' ? podcasts : podcasts.filter((p) => p.subjectId === subjectFilter);
  const totalMin = Math.round(scopePodcasts.reduce((a, p) => a + (p.durationSec || 0), 0) / 60);
  const doneCount = scopePodcasts.filter((p) => completedAudio.includes(p.id)).length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-400">
            <Car className="w-4 h-4" />
            {isEnPage ? 'StudyFlow · Chapter-Based Audio Courses' : 'StudyFlow · Lern-Podcasts nach Kapiteln'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            {isEnPage
              ? `Audio Chapters (${scopePodcasts.length} Episodes · ${totalMin} min)`
              : `Lern-Audio nach Kapiteln (${scopePodcasts.length} Folgen · ${totalMin} Min)`}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {isEnPage
              ? 'Structured into 3 focused exam chapters per subject — play any chapter hands-free with Auto-Next.'
              : 'Alle 5 Fächer sauber in je 3 Lernkapitel gegliedert — mit Kapitel-Play, Fortschritt & automatischem Weiterhören.'}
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
          {isEnPage
            ? autoNext
              ? 'Auto-Next: ON'
              : 'Auto-Next: OFF'
            : autoNext
            ? 'Auto-Weiter: AN'
            : 'Auto-Weiter: AUS'}
        </button>
      </div>

      {/* Saved Audio Progress Bar */}
      <ProgressBar
        done={doneCount}
        total={scopePodcasts.length || 34}
        label={
          isEnPage
            ? `Audio Progress · ${subjectFilter.toUpperCase()} (${doneCount} / ${scopePodcasts.length} completed)`
            : `Audio-Fortschritt (${doneCount} / ${scopePodcasts.length} gehört · dauerhaft gespeichert)`
        }
        color={SUBJECT_META[subjectFilter]?.color || '#6366f1'}
      />

      {/* Section & Subject Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            {
              id: 'all',
              label: isEnPage
                ? `All (${scopePodcasts.length})`
                : `Alle (${scopePodcasts.length})`,
            },
            {
              id: 'drive',
              label: isEnPage
                ? `Lessons (${scopePodcasts.filter((p) => p.group === 'drive').length})`
                : `Lektionen (${scopePodcasts.filter((p) => p.group === 'drive').length})`,
            },
            {
              id: 'podcast',
              label: isEnPage
                ? `Deep Dives (${scopePodcasts.filter((p) => (p.group || 'podcast') === 'podcast').length})`
                : `Vertiefung (${scopePodcasts.filter((p) => (p.group || 'podcast') === 'podcast').length})`,
            },
            {
              id: 'quiz',
              label: isEnPage
                ? `Audio Quiz (${scopePodcasts.filter((p) => p.group === 'quiz').length})`
                : `Hör-Quiz (${scopePodcasts.filter((p) => p.group === 'quiz').length})`,
            },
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
              {sub === 'all' ? (isEnPage ? 'All Subjects' : 'Alle Fächer') : sub}
            </button>
          ))}
        </div>
      </div>

      {/* Main Active Player */}
      {active && (
        <div ref={playerRef} className="rounded-[28px] apple-glass overflow-hidden">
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
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="text-[11px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-full text-slate-950"
                      style={{ backgroundColor: active.color }}
                    >
                      {(active.subjectId || '').toUpperCase()} · {isActiveEn ? `Chapter ${active.chapterOrder || 1}` : `Kapitel ${active.chapterOrder || 1}`}
                    </span>
                    {active.chapterTitle && (
                      <span className="text-xs font-semibold text-slate-300">{active.chapterTitle}</span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">{active.title}</h2>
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
                <Download className="w-4 h-4" /> {isActiveEn ? 'Download MP3' : 'MP3 herunterladen'}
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
                    {playing ? 'Pause' : isActiveEn ? 'Play' : 'Abspielen'}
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

          {/* Episode Internal Timestamps */}
          <div className="px-6 py-4 bg-slate-950/70 border-t border-slate-800 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {isActiveEn ? 'Episode Timestamps (Click to jump)' : 'Sprungmarken in dieser Folge (Klicken zum Springen)'}
            </div>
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
                    <span className="truncate">{ch.title}</span>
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
              {isActiveEn
                ? `Synced Transcript (${active.transcript?.length || 0} turns)`
                : `Mitlese-Skript (${active.transcript?.length || 0} Beiträge)`}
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
                        isNow
                          ? 'bg-indigo-500/20 border border-indigo-500/40 text-white'
                          : 'bg-slate-900/60 text-slate-300 hover:bg-slate-900'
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

      {/* Chapter-Based Subject Sections */}
      <div className="space-y-8">
        {groupedSubjects.map(({ subjectId, meta, chapters }) => {
          const subEn = meta.en;
          const subEpisodes = chapters.flatMap((c) => c.episodes);
          const subMin = Math.round(subEpisodes.reduce((acc, ep) => acc + (ep.durationSec || 0), 0) / 60);
          const subDone = subEpisodes.filter((ep) => completedAudio.includes(ep.id)).length;

          return (
            <section key={subjectId} className="space-y-3.5">
              {/* Subject Section Header (always shown when viewing All, subtle when single subject) */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: meta.color }}
                  />
                  <h2 className="text-lg sm:text-xl font-extrabold text-white">{meta.label}</h2>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/[0.07] text-slate-300">
                    {chapters.length} {subEn ? 'Chapters' : 'Kapitel'} · {subMin} {subEn ? 'min' : 'Min'}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-400">
                  {subDone} / {subEpisodes.length} {subEn ? 'completed' : 'gehört'}
                </div>
              </div>

              {/* Expandable Chapter Cards */}
              <div className="space-y-3">
                {chapters.map((ch) => {
                  const isCollapsed = !!collapsedChapters[ch.chapterId];
                  const chDurationMin = Math.max(
                    1,
                    Math.round(ch.episodes.reduce((acc, ep) => acc + (ep.durationSec || 0), 0) / 60)
                  );
                  const chDone = ch.episodes.filter((ep) => completedAudio.includes(ep.id)).length;
                  const chTotal = ch.episodes.length;
                  const chPct = chTotal > 0 ? Math.round((chDone / chTotal) * 100) : 0;
                  const hasActiveEp = ch.episodes.some((ep) => ep.id === active?.id);

                  return (
                    <div
                      key={ch.chapterId}
                      className={`rounded-[24px] border overflow-hidden transition ${
                        hasActiveEp
                          ? 'bg-[#12192b]/90 border-white/25 shadow-xl'
                          : 'apple-glass border-white/10 hover:border-white/20'
                      }`}
                    >
                      {/* Chapter Header Row */}
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => toggleChapter(ch.chapterId)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleChapter(ch.chapterId);
                          }
                        }}
                        className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                      >
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-slate-950"
                              style={{ backgroundColor: ch.color }}
                            >
                              <BookOpen className="w-3 h-3" />
                              {subEn ? `Chapter ${ch.chapterOrder}` : `Kapitel ${ch.chapterOrder}`}
                            </span>
                            <span className="text-xs font-mono text-slate-400">
                              {chTotal} {subEn ? (chTotal === 1 ? 'Episode' : 'Episodes') : chTotal === 1 ? 'Folge' : 'Folgen'} · {chDurationMin} {subEn ? 'min' : 'Min'}
                            </span>
                            {chDone === chTotal && chTotal > 0 && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                                <CheckCircle2 className="w-3 h-3" />
                                {subEn ? 'Completed' : 'Abgeschlossen'}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                            {ch.chapterTitle}
                          </h3>
                          {ch.chapterSubtitle && (
                            <p className="text-xs text-slate-400 line-clamp-2">{ch.chapterSubtitle}</p>
                          )}

                          {/* Mini Chapter Progress Bar */}
                          <div className="pt-1 max-w-sm flex items-center gap-2.5">
                            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{ width: `${chPct}%`, backgroundColor: ch.color }}
                              />
                            </div>
                            <span className="text-[11px] font-semibold text-slate-400 tabular-nums shrink-0">
                              {chDone} / {chTotal} {subEn ? 'completed' : 'gehört'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                          <button
                            type="button"
                            onClick={(e) => playChapter(ch, e)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold text-slate-950 shadow-md hover:opacity-90 transition cursor-pointer"
                            style={{ backgroundColor: ch.color }}
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            {subEn ? 'Play Chapter' : 'Kapitel abspielen'}
                          </button>
                          <div className="w-8 h-8 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300">
                            {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                          </div>
                        </div>
                      </div>

                      {/* Episode Rows inside Chapter */}
                      {!isCollapsed && (
                        <div className="border-t border-white/[0.08] bg-slate-950/40 divide-y divide-white/[0.06]">
                          {ch.episodes.map((ep, epIdx) => {
                            const isSel = active?.id === ep.id;
                            const isDone = completedAudio.includes(ep.id);
                            return (
                              <button
                                key={ep.id}
                                type="button"
                                onClick={() => selectPodcast(ep.id, true)}
                                className={`w-full text-left px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 transition cursor-pointer ${
                                  isSel
                                    ? 'bg-white/[0.09]'
                                    : 'hover:bg-white/[0.04]'
                                }`}
                              >
                                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                                  {/* Number / Playing / Done Badge */}
                                  <div
                                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-mono font-bold transition ${
                                      isSel
                                        ? 'text-slate-950 shadow-md'
                                        : isDone
                                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                                        : 'bg-white/[0.07] text-slate-300'
                                    }`}
                                    style={isSel ? { backgroundColor: ep.color || ch.color } : undefined}
                                  >
                                    {isSel && playing ? (
                                      <Volume2 className="w-4 h-4 animate-pulse" />
                                    ) : isSel ? (
                                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                    ) : isDone ? (
                                      <CheckCircle2 className="w-4 h-4" />
                                    ) : (
                                      epIdx + 1
                                    )}
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span
                                        className={`text-sm font-bold leading-snug ${
                                          isSel ? 'text-white' : 'text-slate-100'
                                        }`}
                                      >
                                        {ep.title}
                                      </span>
                                      <span
                                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getTagStyle(ep)}`}
                                      >
                                        {getEpisodeTag(ep, subEn)}
                                      </span>
                                      {isSel && (
                                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                                          {playing
                                            ? subEn
                                              ? '● Playing'
                                              : '● Läuft'
                                            : subEn
                                            ? '● Selected'
                                            : '● Aktiv'}
                                        </span>
                                      )}
                                    </div>
                                    <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                                      {ep.subtitle}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2.5 shrink-0">
                                  {isDone && !isSel && (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 hidden sm:block" />
                                  )}
                                  <span className="text-xs font-mono tabular-nums text-slate-400 bg-white/[0.05] px-2.5 py-1 rounded-lg">
                                    {fmt(ep.durationSec)}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {groupedSubjects.length === 0 && (
          <div className="rounded-3xl apple-glass p-8 text-center text-sm text-slate-400 flex flex-col items-center gap-2">
            <Layers className="w-6 h-6 text-slate-500" />
            {isEnPage ? 'No episodes match this filter.' : 'Keine Folgen für diesen Filter gefunden.'}
          </div>
        )}
      </div>
    </div>
  );
}
