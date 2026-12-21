import React, { useEffect, useRef, useState } from 'react';
import {
  Play, Pause, RotateCcw, FastForward, Film, Sparkles, ChevronLeft,
  ChevronRight, Volume2, FileText, ExternalLink, Brain, CheckCircle2, Zap, ZoomIn, X
} from 'lucide-react';
import BionicText from './BionicText';
import InteractiveDiagrams from './InteractiveDiagrams';
import DeepDivePanel from './DeepDivePanel';
import { DEEP_DIVE } from '../data/deepDive';
import { playCorrect, playWrong } from '../utils/soundFx';

const IS_LOCAL =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export default function AnimatedExplainer({
  lesson,
  subject,
  bionicMode = false,
  onAwardXp,
  onFinishExplainer,
}) {
  const [mode, setMode] = useState('simpleclub'); // 'simpleclub' | 'step' | 'pdf' | 'original'
  const [playing, setPlaying] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(35);
  const [speed, setSpeed] = useState(1);
  const [manualScene, setManualScene] = useState(null);
  const [eli12, setEli12] = useState(false);
  const [stepRevealIdx, setStepRevealIdx] = useState(1); // For ADHD tap-through step mode
  const [midCheckShown, setMidCheckShown] = useState(false);
  const [midCheckOpen, setMidCheckOpen] = useState(false);
  const [midCheckPicked, setMidCheckPicked] = useState(null);
  const [useSubjectFallbackReel, setUseSubjectFallbackReel] = useState(false);
  const [showDeepDiveInVideo, setShowDeepDiveInVideo] = useState(true); // Default AN: 100 % Tiefenerklärung direkt im Motion-Clip!
  const [slideStyle, setSlideStyle] = useState(true); // Default: OTH-Vorlesungsfolien-Aufbau mit echten ausgefüllten Folien
  const [lessonSlideEntry, setLessonSlideEntry] = useState(null);
  const [zoomSlideUrl, setZoomSlideUrl] = useState(null);
  const isEn = subject?.lang === 'en' || subject?.id === 'cc' || subject?.id === 'prm';

  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}lesson-slides/manifest.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        if (alive && m && m[lesson.id]) setLessonSlideEntry(m[lesson.id]);
        else if (alive) setLessonSlideEntry(null);
      })
      .catch(() => { if (alive) setLessonSlideEntry(null); });
    return () => { alive = false; };
  }, [lesson.id]);

  const audioRef = useRef(null);
  const videoRef = useRef(null);

  const scenes = lesson.scenes || [];
  const computedSceneIdx =
    manualScene !== null
      ? manualScene
      : Math.min(scenes.length - 1, Math.floor((currentTime / Math.max(1, duration)) * scenes.length));

  const deepBlocks = DEEP_DIVE[lesson.id] || [];
  const activeDeepBlock = deepBlocks[Math.min(Math.max(0, deepBlocks.length - 1), computedSceneIdx)] || deepBlocks[0];

  // Progress inside the current scene (0..1) -> progressive bullet kinetic reveal!
  const sceneLen = Math.max(1, duration / Math.max(1, scenes.length));
  const sceneProgress =
    manualScene !== null
      ? 1
      : Math.max(0, Math.min(1, (currentTime - computedSceneIdx * sceneLen) / sceneLen));

  const quickCheckQ = (lesson.exercises || []).find((ex) => ex.type === 'mc' || ex.type === 'tf');

  useEffect(() => {
    setPlaying(false);
    setAudioFailed(false);
    setCurrentTime(0);
    setManualScene(null);
    setMode('simpleclub');
    setStepRevealIdx(1);
    setMidCheckShown(false);
    setMidCheckOpen(false);
    setMidCheckPicked(null);
    setUseSubjectFallbackReel(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [lesson.id]);

  // Mid-video interactive SimpleClub check-in pause (~55% through video)
  useEffect(() => {
    if (
      mode === 'simpleclub' &&
      playing &&
      quickCheckQ &&
      !midCheckShown &&
      duration > 10 &&
      currentTime >= duration * 0.55
    ) {
      setMidCheckShown(true);
      setMidCheckOpen(true);
      setPlaying(false);
      if (audioRef.current) audioRef.current.pause();
    }
  }, [currentTime, duration, playing, mode, quickCheckQ, midCheckShown]);

  // Fallback timer for lessons without audio track
  useEffect(() => {
    if (!playing || !audioFailed) return;
    const id = setInterval(() => {
      setCurrentTime((t) => {
        if (t + 0.4 >= duration) {
          setPlaying(false);
          if (onFinishExplainer) onFinishExplainer();
          return duration;
        }
        return t + 0.4 * speed;
      });
    }, 400);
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
    if (mode !== 'simpleclub' && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [mode, lesson.id]);

  const togglePlay = () => {
    setManualScene(null);
    setMidCheckOpen(false);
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
    setStepRevealIdx(1);
    if (audioRef.current && duration > 0 && !audioFailed) {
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
  const bullets = scene?.bullets || [];

  // In SimpleClub kinetic mode, bullets pop in progressively as the clip plays!
  const visibleBulletCount =
    mode === 'step'
      ? stepRevealIdx
      : !playing && currentTime === 0
      ? bullets.length
      : Math.max(1, Math.min(bullets.length, Math.ceil(sceneProgress * bullets.length + 0.15)));

  const renderKineticBullet = (b) => {
    // Highlight causal chains (A → B → C) cleanly with high-contrast colors in BOTH Folien-Aufbau & Dark mode!
    if (b.includes('→')) {
      const parts = b.split('→').map((p) => p.trim());
      return (
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
          {parts.map((part, idx) => (
            // Arrow is glued to the following step so it never dangles alone at a line end
            <span key={idx} className="inline-flex items-baseline gap-1.5 min-w-0">
              {idx > 0 && (
                <span aria-hidden="true" className={`font-extrabold text-sm shrink-0 ${slideStyle ? 'text-sky-700' : 'text-[#e5d84e]'}`}>→</span>
              )}
              <span className={`${slideStyle ? 'text-slate-900 font-medium' : 'text-[#dadcd9] font-normal'} text-sm sm:text-[15px]`}>
                <BionicText text={part} enabled={bionicMode} subjectShort={subject.short} />
              </span>
            </span>
          ))}
        </div>
      );
    }
    return <BionicText text={b} enabled={bionicMode} subjectShort={subject.short} />;
  };

  const handleMidCheckAnswer = (val) => {
    if (midCheckPicked !== null) return;
    setMidCheckPicked(val);
    const ok = val === quickCheckQ.answer;
    if (ok) {
      playCorrect(2);
      if (onAwardXp) onAwardXp(15);
    } else {
      playWrong();
    }
  };

  const resumeAfterCheck = () => {
    setMidCheckOpen(false);
    togglePlay();
  };

  return (
    <div className="space-y-3">
      {/* Apple Segmented Control Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap p-1 rounded-full bg-[#1c1c1e]/90 border border-white/[0.08] text-xs gap-1">
          <button
            onClick={() => setMode('simpleclub')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition cursor-pointer ${
              mode === 'simpleclub' ? 'bg-[#0071e3] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Motion-Clip
          </button>
          <button
            onClick={() => { setMode('step'); setManualScene(0); setStepRevealIdx(1); }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition cursor-pointer ${
              mode === 'step' ? 'bg-[#75c5b5] text-slate-950 font-semibold shadow-sm' : 'text-[#98989d] hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" /> {isEn ? 'Tap Steps' : 'Klick-Schritte'}
          </button>
          {IS_LOCAL && lesson.profPdf && (
            <button
              onClick={() => setMode('pdf')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition cursor-pointer ${
                mode === 'pdf' ? 'bg-[#30d158] text-black shadow-sm' : 'text-[#98989d] hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> {lesson.profPdf.label}
            </button>
          )}
          <button
            onClick={() => setMode('chapter-mp4')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition cursor-pointer ${
              mode === 'chapter-mp4' ? 'bg-[#539186] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
            }`}
          >
            <Film className="w-3.5 h-3.5" /> {isEn ? `${subject.short} Explainer Video (16:9)` : `${subject.short} SimpleClub-Video (16:9)`}
          </button>
          {lesson.originalVideo && (
            <button
              onClick={() => setMode('orig-video')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition cursor-pointer ${
                mode === 'orig-video' ? 'bg-[#e8743b] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5" /> {isEn ? 'Full Chapter Video' : 'Kapitel-Langvideo'}
            </button>
          )}
        </div>

        {/* Folien-Aufbau, ELI12 & Deep-Dive im Video Toggles */}
        {(mode === 'simpleclub' || mode === 'step') && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSlideStyle((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                slideStyle
                  ? 'bg-white text-slate-900 border-slate-300 shadow-sm'
                  : 'bg-[#1c1c1e]/90 border-white/[0.08] text-[#98989d] hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> {slideStyle
                ? (isEn ? '📄 Slide Layout ON' : '📄 Folien-Aufbau AN')
                : (isEn ? '📄 Slide Layout' : '📄 Folien-Aufbau')}
            </button>
            {deepBlocks.length > 0 && (
              <button
                onClick={() => setShowDeepDiveInVideo((d) => !d)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                  showDeepDiveInVideo
                    ? 'bg-[#75c5b5]/20 border-[#75c5b5]/55 text-[#a7f3d0]'
                    : 'bg-[#1c1c1e]/90 border-white/[0.08] text-[#98989d] hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> {showDeepDiveInVideo
                  ? (isEn ? '📚 Deep Dive in Clip ON' : '📚 Deep-Dive im Video AN')
                  : (isEn ? '📚 Deep Dive in Clip' : '📚 Deep-Dive im Video')}
              </button>
            )}
            <button
              onClick={() => setEli12((e) => !e)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                eli12
                  ? 'bg-[#ff9f0a]/20 border-[#ff9f0a]/50 text-[#ffd60a]'
                  : 'bg-[#1c1c1e]/90 border-white/[0.08] text-[#98989d] hover:text-white'
              }`}
            >
              <Brain className="w-3.5 h-3.5" /> {eli12
                ? (isEn ? '💡 Simple Mode ON' : '💡 Einfach-Modus AN')
                : (isEn ? '💡 Explain Simply' : '💡 Einfach erklärt')}
            </button>
          </div>
        )}
      </div>

      {mode === 'simpleclub' || mode === 'step' ? (
        <div className="rounded-[26px] overflow-hidden apple-glass">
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

          {/* Distinct StudyFlow Interactive Motion-Clip Stage — Authentic OTH Lecture-Slide Layout by default! */}
          <div
            className={`relative min-h-[340px] p-5 sm:p-7 flex flex-col justify-between overflow-hidden transition-colors ${
              slideStyle ? 'sf-light-surface bg-[#fcfcfd] text-slate-900 border-b border-slate-200' : ''
            }`}
            style={
              slideStyle
                ? { borderTop: `4px solid ${subject.color}` }
                : {
                    background: 'linear-gradient(145deg, #131926 0%, #10141e 65%, #121c22 100%)',
                    backgroundImage: 'radial-gradient(rgba(117,197,181,0.12) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }
            }
          >
            {/* Subtle StudyFlow triple-wave top-right ambient motif (only in dark motion mode) */}
            {!slideStyle && (
              <svg viewBox="0 0 360 110" fill="none" className="pointer-events-none select-none absolute top-0 right-0 w-72 opacity-20" aria-hidden="true">
                <path d="M 10 34 C 110 8, 210 64, 350 28" stroke="#75c5b5" strokeWidth="3" strokeLinecap="round" />
                <path d="M 10 56 C 110 30, 210 86, 275 56" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 10 78 C 110 52, 210 108, 350 72" stroke="#75c5b5" strokeWidth="2" strokeLinecap="round" />
                <circle cx="305" cy="56" r="5" fill="#e8743b" />
              </svg>
            )}

            {/* Mid-Video Active-Recall Pause Overlay */}
            {midCheckOpen && quickCheckQ && (
              <div className="absolute inset-0 z-30 bg-slate-950/95 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center space-y-4 animate-slide-up">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {isEn ? '⚡ Mid-Clip Quick Check (+15 XP)' : '⚡ SimpleClub Zwischen-Check (+15 XP)'}
                </span>
                <h4 className="text-base sm:text-lg font-extrabold text-white max-w-xl">
                  <BionicText text={quickCheckQ.question} enabled={bionicMode} />
                </h4>
                {quickCheckQ.type === 'mc' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-xl text-left">
                    {quickCheckQ.options.map((opt, i) => {
                      let cls = 'bg-slate-900 border-slate-700 hover:border-indigo-400 text-slate-200';
                      if (midCheckPicked !== null) {
                        if (i === quickCheckQ.answer) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold';
                        else if (i === midCheckPicked) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
                      }
                      return (
                        <button
                          key={i}
                          onClick={() => handleMidCheckAnswer(i)}
                          className={`p-3 rounded-xl border text-xs transition cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex gap-3">
                    {[
                      { label: isEn ? '✅ True' : '✅ Richtig', val: true },
                      { label: isEn ? '❌ False' : '❌ Falsch', val: false },
                    ].map((b) => (
                      <button
                        key={String(b.val)}
                        onClick={() => handleMidCheckAnswer(b.val)}
                        className={`px-6 py-3 rounded-xl border font-bold text-sm cursor-pointer ${
                          midCheckPicked === null
                            ? 'bg-slate-900 border-slate-700 text-white hover:border-indigo-400'
                            : b.val === quickCheckQ.answer
                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                            : 'bg-slate-900 border-slate-800 text-slate-500'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                )}

                {midCheckPicked !== null ? (
                  <div className="space-y-2 max-w-xl">
                    <p className="text-xs text-slate-300">{quickCheckQ.explanation}</p>
                    <button
                      onClick={resumeAfterCheck}
                      className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer"
                    >
                      {isEn ? 'Continue Clip →' : 'Weiter im Clip →'}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={resumeAfterCheck}
                    className="text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {isEn ? 'Skip & continue watching' : 'Überspringen & weitersehen'}
                  </button>
                )}
              </div>
            )}

            {/* StudyFlow Motion-Clip Header — OTH Lecture-Slide Header Bar when slideStyle is active */}
            <div
              className={`relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${
                slideStyle ? 'border-slate-200' : 'border-white/[0.08]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {slideStyle && (
                  <span className="text-[10px] font-black tracking-wider px-2 py-0.5 rounded bg-slate-900 text-white sf-keep-dark">
                    OTH BW
                  </span>
                )}
                <span
                  className="text-[11px] font-bold px-3 py-1 rounded-full text-slate-950"
                  style={{ backgroundColor: subject.color }}
                >
                  {scene?.badge || `${isEn ? 'Slide' : 'Folie'} ${computedSceneIdx + 1}`}
                </span>
                <span className={`text-[11px] font-semibold font-mono ${slideStyle ? 'text-slate-600' : 'text-[#98a2b3]'}`}>
                  {isEn ? 'Slide' : 'Folie'} {computedSceneIdx + 1} / {scenes.length}
                </span>
                {slideStyle && lessonSlideEntry?.label && (
                  <span className="hidden sm:inline text-[11px] font-medium text-slate-500">
                    · {lessonSlideEntry.label}
                  </span>
                )}
              </div>
              <div
                className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border ${
                  slideStyle ? 'bg-slate-100 border-slate-200' : 'bg-white/[0.06] border-white/[0.1]'
                }`}
              >
                <img
                  src={`${import.meta.env.BASE_URL}avatars/${computedSceneIdx % 2 === 0 ? 'max' : 'lea'}.png`}
                  alt={computedSceneIdx % 2 === 0 ? 'Max' : 'Lea'}
                  className="w-6 h-6 rounded-full object-cover object-top bg-[#1b2434] ring-1 ring-[#75c5b5]/50"
                />
                <span className={`text-[11px] font-semibold ${slideStyle ? 'text-slate-800' : 'text-[#f4f6fa]'}`}>
                  {computedSceneIdx % 2 === 0 ? 'Max' : 'Lea'} {isEn ? 'explains' : 'erklärt'}
                </span>
                {playing ? (
                  <div className="flex items-end gap-0.5 h-3" aria-label="Audio läuft">
                    <span className="w-0.5 bg-[#75c5b5] animate-pulse h-1.5" />
                    <span className="w-0.5 bg-[#e8743b] animate-bounce h-3" />
                    <span className="w-0.5 bg-[#75c5b5] animate-pulse h-2" />
                  </div>
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#75c5b5]" />
                )}
              </div>
            </div>

            {/* ELI12 Everyday Hook Banner */}
            {eli12 && lesson.summary && (
              <div
                className={`relative z-10 mt-3 p-3.5 rounded-2xl border text-xs sm:text-sm space-y-1 animate-slide-up ${
                  slideStyle
                    ? 'bg-amber-50 border-amber-300 text-amber-950'
                    : 'bg-[#e8743b]/12 border-[#e8743b]/35 text-[#fef3c7]'
                }`}
              >
                <div className={`text-[10px] uppercase tracking-widest font-bold ${slideStyle ? 'text-amber-700' : 'text-[#fb923c]'}`}>
                  {isEn ? '💡 Explained Simply (ELI12)' : '💡 Einfach erklärt (ELI12)'}
                </div>
                <div><BionicText text={lesson.summary.tldr} enabled={bionicMode} /></div>
                {lesson.summary.example && (
                  <div className={`text-xs ${slideStyle ? 'text-amber-900' : 'text-[#fed7aa]'}`}>
                    <span className="text-[#e8743b] font-bold">→</span> <BionicText text={lesson.summary.example} enabled={bionicMode} />
                  </div>
                )}
              </div>
            )}

            {/* Clean StudyFlow Interactive Body — 2-Column OTH Lecture-Slide + Synced Filled-In Original Slide */}
            {(() => {
              const slideArr = lessonSlideEntry?.slides || [];
              const activeSlide = slideArr.length > 0 ? slideArr[computedSceneIdx % slideArr.length] : null;
              const activeSlideUrl = activeSlide ? `${import.meta.env.BASE_URL}lesson-slides/${activeSlide.file}` : null;

              return (
                <div
                  key={`${computedSceneIdx}-${mode}-${slideStyle}`}
                  className={`relative z-10 my-5 animate-slide-up ${
                    slideStyle && activeSlideUrl ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start' : 'space-y-3.5'
                  }`}
                >
                  <div className={slideStyle && activeSlideUrl ? 'lg:col-span-7 space-y-3' : 'space-y-3.5'}>
                    <h3
                      className={`text-xl sm:text-2xl font-extrabold tracking-[-0.02em] leading-snug ${
                        slideStyle ? 'text-slate-900 border-b-2 border-slate-900/15 pb-2' : 'text-white'
                      }`}
                    >
                      {scene?.title}
                    </h3>

                    <ul className="space-y-2">
                      {bullets.slice(0, visibleBulletCount).map((b, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-3 p-3 rounded-xl border text-sm sm:text-[15px] leading-snug animate-slide-up ${
                            slideStyle
                              ? 'bg-white border-slate-200 text-slate-800 shadow-xs'
                              : 'bg-white/[0.04] border-white/[0.08] text-[#e5e7eb] rounded-2xl'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-md flex items-center justify-center text-[10.5px] font-extrabold text-slate-950 mt-0.5 shrink-0"
                            style={{ backgroundColor: subject.color }}
                          >
                            {i + 1}
                          </span>
                          <div className="flex-1">{renderKineticBullet(b)}</div>
                        </li>
                      ))}
                    </ul>

                    {/* Tap-to-Reveal button in ADHD Step Mode */}
                    {mode === 'step' && (
                      <div className="pt-1">
                        {stepRevealIdx < bullets.length ? (
                          <button
                            onClick={() => setStepRevealIdx((n) => n + 1)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2b7fff] hover:bg-[#4d94ff] text-white font-bold text-xs cursor-pointer shadow"
                          >
                            {isEn
                              ? `Reveal Next Point (${stepRevealIdx}/${bullets.length}) →`
                              : `Nächsten Punkt aufdecken (${stepRevealIdx}/${bullets.length}) →`}
                          </button>
                        ) : computedSceneIdx + 1 < scenes.length ? (
                          <button
                            onClick={() => {
                              setManualScene(computedSceneIdx + 1);
                              setStepRevealIdx(1);
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#75c5b5] hover:opacity-90 text-slate-950 font-bold text-xs cursor-pointer shadow"
                          >
                            <CheckCircle2 className="w-4 h-4" /> {isEn
                              ? `Next Scene (${computedSceneIdx + 2}/${scenes.length}) →`
                              : `Nächste Szene (${computedSceneIdx + 2}/${scenes.length}) →`}
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                            <CheckCircle2 className="w-4 h-4" /> {isEn
                              ? 'All slides done! Jump straight to exercises 👇'
                              : 'Alle Folien durch! Direkt zu den Übungen 👇'}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Compact StudyFlow Wirkungskette Chips */}
                    {activeDeepBlock?.flow && activeDeepBlock.flow.length > 0 && (
                      <div
                        className={`p-3 rounded-xl border flex flex-wrap items-center gap-1.5 text-xs ${
                          slideStyle
                            ? 'bg-sky-50 border-sky-200 text-slate-900'
                            : 'bg-[#75c5b5]/[0.07] border-[#75c5b5]/25 rounded-2xl'
                        }`}
                      >
                        <span className={`text-[10px] font-bold uppercase tracking-wider mr-1 ${slideStyle ? 'text-sky-700' : 'text-[#75c5b5]'}`}>
                          {isEn ? 'Key Flow:' : 'Wirkungskette:'}
                        </span>
                        {activeDeepBlock.flow.map((step, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1.5 min-w-0">
                            {idx > 0 && (
                              <span aria-hidden="true" className={`font-bold shrink-0 ${slideStyle ? 'text-orange-700' : 'text-[#e8743b]'}`}>→</span>
                            )}
                            <span
                              className={`px-2.5 py-1 rounded-lg border font-medium ${
                                slideStyle
                                  ? 'bg-white border-sky-200 text-slate-800'
                                  : 'bg-[#161e2c] border-white/10 text-[#f4f6fa] rounded-xl'
                              }`}
                            >
                              {step}
                            </span>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Warm Flow-Orange Analogy Callout */}
                    {activeDeepBlock?.analogy && (
                      <div
                        className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] leading-snug ${
                          slideStyle
                            ? 'bg-orange-50 border-orange-200 text-orange-950'
                            : 'bg-[#e8743b]/10 border-[#e8743b]/30 text-[#ffedd5] rounded-2xl'
                        }`}
                      >
                        <strong className={slideStyle ? 'text-orange-700' : 'text-[#fb923c]'}>{isEn ? '🖼️ Analogy:' : '🖼️ Bildlich:'}</strong> {activeDeepBlock.analogy}
                      </div>
                    )}

                    {scene?.highlight && (visibleBulletCount >= bullets.length || mode === 'simpleclub') && (
                      <div
                        className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold ${
                          slideStyle
                            ? 'bg-blue-50 border-blue-200 text-slate-900'
                            : 'bg-[#2b7fff]/12 border-[#2b7fff]/35 text-white rounded-2xl'
                        }`}
                      >
                        💡 <BionicText text={scene.highlight} enabled={bionicMode} />
                      </div>
                    )}
                  </div>

                  {/* Right Column: Live Synced Original Filled-In OTH Lecture Slide */}
                  {slideStyle && activeSlideUrl && (
                    <div className="lg:col-span-5 space-y-2">
                      <button
                        type="button"
                        onClick={() => setZoomSlideUrl(activeSlideUrl)}
                        className="group relative w-full rounded-xl overflow-hidden border border-slate-300 bg-white shadow-md hover:shadow-lg transition cursor-zoom-in text-left"
                        title="Original-Folie vergrößern"
                      >
                        <img
                          src={activeSlideUrl}
                          alt={`Original-Folie S. ${activeSlide.page}`}
                          className="w-full h-auto object-contain block"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/85 text-white text-[10px] font-bold opacity-90 group-hover:opacity-100">
                          <ZoomIn className="w-3 h-3" /> Zoom
                        </span>
                      </button>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
                        <span className="truncate font-medium">
                          📄 {lessonSlideEntry?.pdfName || (isEn ? 'Original Script' : 'Original-Skript')}
                        </span>
                        <span className="font-mono font-bold text-slate-700 shrink-0 ml-2">
                          {isEn ? 'p.' : 'S.'} {activeSlide.page}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Clean Caption Strip */}
            {scene?.caption && (
              <div
                className={`relative z-10 px-4 py-2.5 rounded-xl border text-xs sm:text-[13px] text-center ${
                  slideStyle
                    ? 'bg-slate-100 border-slate-200 text-slate-700 font-medium'
                    : 'bg-black/45 border-white/[0.08] text-[#cbd5e1]'
                }`}
              >
                <BionicText text={scene.caption} enabled={bionicMode} />
              </div>
            )}

            {/* Slide Zoom Lightbox */}
            {zoomSlideUrl && (
              <div
                className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
                onClick={() => setZoomSlideUrl(null)}
              >
                <button
                  type="button"
                  onClick={() => setZoomSlideUrl(null)}
                  className="fixed top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={zoomSlideUrl}
                  alt="Original-Folie Zoom"
                  className="max-w-[95vw] max-h-[90vh] rounded-xl shadow-2xl bg-white"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
          </div>

          {/* PLAYBACK BAR DIRECTLY BELOW THE MOTION-CLIP STAGE (as requested!) */}
          <div className="px-4 py-3.5 bg-[#12161f] border-t border-white/[0.08] space-y-2.5">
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
                    className="flex-1 h-2 rounded-full bg-white/[0.08] overflow-hidden cursor-pointer group"
                  >
                    <div
                      className="h-full transition-all duration-150"
                      style={{
                        width: `${i < computedSceneIdx ? 100 : i === computedSceneIdx ? Math.max(pct, 18) : 0}%`,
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
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs text-slate-950 cursor-pointer transition hover:opacity-90 shadow-sm"
                  style={{ backgroundColor: subject.color }}
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {playing ? 'Pause' : (isEn ? 'Play Explainer Clip' : 'Erklärclip abspielen')}
                </button>
                <button
                  onClick={() => jumpScene(computedSceneIdx - 1)}
                  className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 cursor-pointer"
                  title={isEn ? 'Previous Scene' : 'Vorherige Szene'}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => jumpScene(computedSceneIdx + 1)}
                  className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 cursor-pointer"
                  title={isEn ? 'Next Scene' : 'Nächste Szene'}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setMidCheckShown(false);
                    setMidCheckOpen(false);
                    setMidCheckPicked(null);
                    if (audioRef.current) {
                      audioRef.current.currentTime = 0;
                      setCurrentTime(0);
                    }
                  }}
                  className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 cursor-pointer"
                  title={isEn ? 'Restart' : 'Von vorn'}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-[#98a2b3]">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
                <button
                  onClick={() => setSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1))}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 font-mono cursor-pointer"
                >
                  <FastForward className="w-3.5 h-3.5" /> {speed}×
                </button>
              </div>
            </div>
          </div>

          {/* INTERACTIVE GRAPH ONE LEVEL BELOW THE PLAYBACK BAR! */}
          {lesson.diagramId && (
            <div className="p-4 bg-[#0e121a] border-t border-white/[0.08]">
              <InteractiveDiagrams diagramId={lesson.diagramId} />
            </div>
          )}

          {/* Optional Full Visual Deep-Dive directly inside Tab 1 when toggled */}
          {showDeepDiveInVideo && deepBlocks.length > 0 && (
            <div className="p-4 bg-[#0e121a] border-t border-white/[0.08]">
              <DeepDivePanel lessonId={lesson.id} subjectShort={subject.short} onAwardXp={onAwardXp} compact />
            </div>
          )}
        </div>
      ) : mode === 'pdf' && lesson.profPdf ? (
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
          <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2 text-xs">
            <span className="text-emerald-300 font-semibold">
              📄 {isEn ? 'Original Lecture Script' : 'Original-Skript aus „7. Semester OTH Rgb“'} · {lesson.profPdf.label}
            </span>
            <a
              href={`/prof-pdf/${encodeURI(lesson.profPdf.path)}#page=${lesson.profPdf.page || 1}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold"
            >
              {isEn ? 'Fullscreen' : 'Vollbild'} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <iframe
            title={lesson.profPdf.label}
            src={`/prof-pdf/${encodeURI(lesson.profPdf.path)}#page=${lesson.profPdf.page || 1}`}
            className="w-full h-[520px] bg-white"
          />
        </div>
      ) : mode === 'orig-video' && lesson.originalVideo ? (
        <div className="rounded-[26px] overflow-hidden apple-glass">
          <div className="p-3 sm:p-5 flex justify-center items-center bg-[#0d1118]">
            <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-black shadow-[0_20px_50px_rgba(0,0,0,0.75)] border border-white/10">
              <video
                key={`orig-${lesson.id}`}
                controls
                playsInline
                className="w-full h-full object-contain bg-black"
                src={`${import.meta.env.BASE_URL}videos/${subject.id}-chapter.mp4#t=${lesson.originalVideo.startSec || 0}`}
              />
            </div>
          </div>
          <div className="px-5 py-3 bg-[#1c1c1e]/90 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#98989d]">
            <span className="text-[#f5f5f7] font-medium">
              🎥 {subject.short} · {lesson.originalVideo.label} ({isEn ? 'full chapter video' : 'separates Themen-Langvideo'})
            </span>
            <span className="text-[11px] text-[#e8743b] font-medium">{isEn ? 'Jumps straight to the chapter timestamp' : 'Springt direkt zur richtigen Kapitelstelle'}</span>
          </div>
        </div>
      ) : (
        <div className="rounded-[26px] overflow-hidden apple-glass">
          <div className="p-3 sm:p-5 flex justify-center items-center bg-[#141414]">
            <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-[#1d1d1d] shadow-[0_20px_50px_rgba(0,0,0,0.75)] border border-white/10">
              <video
                ref={videoRef}
                key={`${lesson.id}-${useSubjectFallbackReel ? 'subj' : 'lesson'}`}
                controls
                playsInline
                className="w-full h-full object-contain bg-[#1d1d1d]"
                src={
                  useSubjectFallbackReel
                    ? `${import.meta.env.BASE_URL}videos/${subject.id}-chapter.mp4`
                    : `${import.meta.env.BASE_URL}videos/lessons/${lesson.id}-reel.mp4`
                }
                onError={() => {
                  if (!useSubjectFallbackReel) setUseSubjectFallbackReel(true);
                }}
              />
            </div>
          </div>
          <div className="px-5 py-3 bg-[#1c1c1e]/90 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#98989d]">
            <span className="text-[#f5f5f7] font-medium">
              🎬 {useSubjectFallbackReel
                ? `${subject.short} ${isEn ? 'Chapter Video' : 'Kapitel-Video'}`
                : `${lesson.title} · ${isEn ? 'Explainer Video' : 'SimpleClub-Erklärvideo'}`} (16:9)
            </span>
            <span className="text-[11px] text-[#75c5b5] font-medium">
              {isEn ? '1280×720 HD · 2-Host Max & Lea · Explainer Style' : '1280×720 HD · 2-Host Max & Lea · SimpleClub Wirtschaft Stil'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
