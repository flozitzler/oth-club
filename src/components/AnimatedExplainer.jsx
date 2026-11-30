import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward, Film, Sparkles, ChevronLeft, ChevronRight, Volume2, FileText, ExternalLink } from 'lucide-react';

const IS_LOCAL =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export default function AnimatedExplainer({ lesson, subject, onFinishExplainer }) {
  const [mode, setMode] = useState('simpleclub'); // 'simpleclub' | 'pdf' | 'original'
  const [playing, setPlaying] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(35);
  const [speed, setSpeed] = useState(1);
  const [manualScene, setManualScene] = useState(null);
  const audioRef = useRef(null);
  const videoRef = useRef(null);

  const scenes = lesson.scenes || [];
  const computedSceneIdx =
    manualScene !== null
      ? manualScene
      : Math.min(scenes.length - 1, Math.floor((currentTime / Math.max(1, duration)) * scenes.length));

  useEffect(() => {
    setPlaying(false);
    setAudioFailed(false);
    setCurrentTime(0);
    setManualScene(null);
    setMode('simpleclub');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [lesson.id]);

  // Fallback timer for lessons without audio track (e.g. brand-new lessons)
  useEffect(() => {
    if (!playing || !audioFailed) return;
    const id = setInterval(() => {
      setCurrentTime((t) => {
        if (t + 0.5 >= duration) {
          setPlaying(false);
          if (onFinishExplainer) onFinishExplainer();
          return duration;
        }
        return t + 0.5 * speed;
      });
    }, 500);
    return () => clearInterval(id);
  }, [playing, audioFailed, duration, speed]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    if (mode === 'original' && videoRef.current && lesson.originalVideo?.startSec) {
      const vid = videoRef.current;
      const seek = () => {
        vid.currentTime = lesson.originalVideo.startSec;
      };
      if (vid.readyState >= 1) seek();
      else vid.addEventListener('loadedmetadata', seek, { once: true });
    }
    if (mode === 'original' && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [mode, lesson.id]);

  const togglePlay = () => {
    setManualScene(null);
    if (audioFailed) {
      if (currentTime >= duration) setCurrentTime(0);
      setPlaying((p) => !p);
      return;
    }
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        setAudioFailed(true);
        setDuration(Math.max(18, scenes.length * 9));
        setPlaying(true);
      });
      setPlaying(true);
    }
  };

  const jumpScene = (idx) => {
    const clamped = Math.max(0, Math.min(scenes.length - 1, idx));
    setManualScene(null);
    if (audioRef.current && duration > 0) {
      const targetTime = (clamped / scenes.length) * duration + 0.05;
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    } else {
      setManualScene(clamped);
    }
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, '0')}`;
  };

  const scene = scenes[computedSceneIdx] || scenes[0];

  return (
    <div className="space-y-3">
      {/* Mode Switcher: SimpleClub Animated vs Official Prof PDF vs Original Video Chapter */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs gap-1">
          <button
            onClick={() => setMode('simpleclub')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              mode === 'simpleclub' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> SimpleClub-Kurzclip
          </button>
          {IS_LOCAL && lesson.profPdf && (
            <button
              onClick={() => {
                if (audioRef.current) audioRef.current.pause();
                setPlaying(false);
                setMode('pdf');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                mode === 'pdf' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> {lesson.profPdf.label}
            </button>
          )}
          {IS_LOCAL && lesson.originalVideo && (
            <button
              onClick={() => setMode('original')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                mode === 'original' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" /> {lesson.originalVideo.label}
            </button>
          )}
        </div>
        <span className="text-xs text-slate-400">7. Semester OTH Regensburg (ELO-basiert)</span>
      </div>

      {mode === 'simpleclub' ? (
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl">
          <audio
            ref={audioRef}
            src={`${import.meta.env.BASE_URL}explainers/${lesson.id}.mp3`}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 35)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onError={() => {
              setAudioFailed(true);
              setDuration(Math.max(18, scenes.length * 9));
            }}
            onEnded={() => {
              setPlaying(false);
              if (onFinishExplainer) onFinishExplainer();
            }}
          />

          {/* Animated Motion Stage */}
          <div className="relative min-h-[290px] p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 overflow-hidden">
            {/* Ambient accent glow */}
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-20 transition-all duration-700"
              style={{ backgroundColor: subject.color }}
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full blur-3xl opacity-15"
              style={{ backgroundColor: subject.color }}
            />

            {/* Top Scene Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className="text-xs font-bold px-2.5 py-1 rounded-full text-slate-950"
                style={{ backgroundColor: subject.color }}
              >
                {scene?.badge || `Szene ${computedSceneIdx + 1}`}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Volume2 className={`w-3.5 h-3.5 ${playing ? 'text-emerald-400 animate-pulse' : ''}`} />
                <span>Szene {computedSceneIdx + 1} / {scenes.length}</span>
              </div>
            </div>

            {/* Animated Content Body */}
            <div key={computedSceneIdx} className="relative z-10 my-5 space-y-3.5 animate-slide-up">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {scene?.title}
              </h3>
              <ul className="space-y-2">
                {scene?.bullets?.map((b, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-200 leading-snug"
                    style={{ animationDelay: `${i * 90}ms` }}
                  >
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: subject.color }}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {scene?.highlight && (
                <div
                  className="mt-3 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold text-white"
                  style={{
                    backgroundColor: `${subject.color}18`,
                    borderColor: `${subject.color}55`,
                  }}
                >
                  💡 {scene.highlight}
                </div>
              )}
            </div>

            {/* Subtitle Caption Bar */}
            <div className="relative z-10 px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs text-slate-300">
              {scene?.caption}
            </div>
          </div>

          {/* Video Controls Bar */}
          <div className="px-4 py-3 bg-slate-950 border-t border-slate-800 space-y-2.5">
            {/* Segmented Scene Progress Bar */}
            <div className="flex gap-1.5">
              {scenes.map((sc, i) => {
                const segStart = (i / scenes.length) * duration;
                const segLen = duration / scenes.length;
                const pct = Math.max(0, Math.min(100, ((currentTime - segStart) / Math.max(0.1, segLen)) * 100));
                return (
                  <button
                    key={i}
                    onClick={() => jumpScene(i)}
                    title={sc.title}
                    className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden cursor-pointer group"
                  >
                    <div
                      className="h-full transition-all duration-150"
                      style={{
                        width: `${i < computedSceneIdx ? 100 : i === computedSceneIdx ? Math.max(pct, 15) : 0}%`,
                        backgroundColor: subject.color,
                      }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs text-slate-950 cursor-pointer transition hover:opacity-90"
                  style={{ backgroundColor: subject.color }}
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {playing ? 'Pause' : 'Erklärclip abspielen'}
                </button>
                <button
                  onClick={() => jumpScene(computedSceneIdx - 1)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                  title="Vorherige Szene"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => jumpScene(computedSceneIdx + 1)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                  title="Nächste Szene"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = 0;
                      setCurrentTime(0);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                  title="Von vorn"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-slate-400">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
                <button
                  onClick={() => setSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1))}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono cursor-pointer"
                >
                  <FastForward className="w-3.5 h-3.5" /> {speed}×
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : mode === 'pdf' && lesson.profPdf ? (
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
          <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2 text-xs">
            <span className="text-emerald-300 font-semibold">
              📄 Original-Skript aus „7. Semester OTH Rgb“ · {lesson.profPdf.label}
            </span>
            <a
              href={`/prof-pdf/${encodeURI(lesson.profPdf.path)}#page=${lesson.profPdf.page || 1}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold"
            >
              Vollbild <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <iframe
            title={lesson.profPdf.label}
            src={`/prof-pdf/${encodeURI(lesson.profPdf.path)}#page=${lesson.profPdf.page || 1}`}
            className="w-full h-[520px] bg-white"
          />
        </div>
      ) : (
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-black">
          <video
            ref={videoRef}
            controls
            className="w-full max-h-[420px]"
            src={`/local-video/${lesson.originalVideo.subjectKey}`}
          />
          <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
            <span>Optionales Kapitel-Video – automatisch gesprungen zu <strong>{lesson.originalVideo.label}</strong></span>
          </div>
        </div>
      )}
    </div>
  );
}
