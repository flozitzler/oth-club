import React, { useEffect, useRef, useState } from 'react';
import {
  Play, Pause, RotateCcw, FastForward, Film, Sparkles, ChevronLeft,
  ChevronRight, Volume2, FileText, ExternalLink, Brain, CheckCircle2, Zap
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
  const [showDeepDiveInVideo, setShowDeepDiveInVideo] = useState(false);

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
    // Highlight causal chains (A → B → C) cleanly in SimpleClub Wirtschaft charcoal + yellow arrow style!
    if (b.includes('→')) {
      const parts = b.split('→').map((p) => p.trim());
      return (
        <div className="flex flex-wrap items-center gap-1.5">
          {parts.map((part, idx) => (
            <React.Fragment key={idx}>
              <span className="text-[#dadcd9] font-normal text-sm sm:text-[15px]">
                <BionicText text={part} enabled={bionicMode} subjectShort={subject.short} />
              </span>
              {idx < parts.length - 1 && (
                <span className="font-bold text-sm text-[#e5d84e]">→</span>
              )}
            </React.Fragment>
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
              mode === 'simpleclub' ? 'bg-[#0a84ff] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Motion-Clip
          </button>
          <button
            onClick={() => { setMode('step'); setManualScene(0); setStepRevealIdx(1); }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition cursor-pointer ${
              mode === 'step' ? 'bg-[#5e5ce6] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" /> Klick-Schritte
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
            <Film className="w-3.5 h-3.5" /> {subject.short} SimpleClub-Video (16:9)
          </button>
        </div>

        {/* ELI12 & Deep-Dive im Video Toggles */}
        {(mode === 'simpleclub' || mode === 'step') && (
          <div className="flex flex-wrap items-center gap-1.5">
            {deepBlocks.length > 0 && (
              <button
                onClick={() => setShowDeepDiveInVideo((d) => !d)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                  showDeepDiveInVideo
                    ? 'bg-[#5e5ce6]/25 border-[#5e5ce6]/60 text-[#c7d2fe]'
                    : 'bg-[#1c1c1e]/90 border-white/[0.08] text-[#98989d] hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> {showDeepDiveInVideo ? '📚 Deep-Dive im Video AN' : '📚 Deep-Dive im Video'}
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
              <Brain className="w-3.5 h-3.5" /> {eli12 ? '💡 Einfach-Modus AN' : '💡 Einfach erklärt'}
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

          {/* Exact Reverse-Engineered SimpleClub Wirtschaft Stage (#1d1d1d Charcoal / #75c5b5 Mint / #539186 Zusammenfassung) */}
          {(() => {
            const isSummarySlide = scenes.length > 1 && computedSceneIdx === scenes.length - 1;
            return (
          <div
            className="relative min-h-[380px] p-6 sm:p-9 flex flex-col justify-between overflow-hidden transition-colors duration-500"
            style={{
              backgroundColor: isSummarySlide ? '#539186' : '#1d1d1d',
            }}
          >

            {/* Mid-Video Active-Recall Pause Overlay */}
            {midCheckOpen && quickCheckQ && (
              <div className="absolute inset-0 z-30 bg-slate-950/95 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center space-y-4 animate-slide-up">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  ⚡ SimpleClub Zwischen-Check (+15 XP)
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
                      { label: '✅ Richtig', val: true },
                      { label: '❌ Falsch', val: false },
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
                      Weiter im Clip →
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={resumeAfterCheck}
                    className="text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    Überspringen &amp; weitersehen
                  </button>
                )}
              </div>
            )}

            {/* Minimal SimpleClub Wirtschaft Top Row (Zero HUD clutter — white Zusammenfassung badge on last slide!) */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.14em]"
                style={{ color: isSummarySlide ? 'rgba(255,255,255,0.85)' : '#7a7d7a' }}
              >
                STUDYFLOW · {subject.short} · {computedSceneIdx + 1}/{scenes.length}
              </span>
              {isSummarySlide ? (
                <span className="px-3.5 py-1 bg-white text-[#539186] text-xs font-semibold tracking-wide">
                  Zusammenfassung
                </span>
              ) : (
                <div className="flex items-center gap-2 text-[11px] text-[#919491]">
                  {playing ? (
                    <div className="flex items-end gap-0.5 h-3" aria-label="Audio läuft">
                      <span className="w-0.5 bg-[#75c5b5] animate-pulse h-1.5" />
                      <span className="w-0.5 bg-[#e5d84e] animate-bounce h-3" />
                      <span className="w-0.5 bg-[#75c5b5] animate-pulse h-2" />
                    </div>
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-[#75c5b5]" />
                  )}
                  <span>Max &amp; Lea</span>
                </div>
              )}
            </div>

            {/* ELI12 Everyday Hook (clean minimal line, zero boxy clutter) */}
            {eli12 && lesson.summary && (
              <div className="relative z-10 mt-3 pl-3.5 border-l-2 border-[#e5d84e] text-xs sm:text-sm text-[#e5e5e3] space-y-1 animate-slide-up">
                <div className="text-[10px] uppercase tracking-widest text-[#e5d84e] font-semibold">
                  Einfach erklärt (ELI12)
                </div>
                <div><BionicText text={lesson.summary.tldr} enabled={bionicMode} /></div>
                {lesson.summary.example && (
                  <div className="text-[#c8cac7] text-xs">
                    <span className="text-[#e5d84e]">→</span> <BionicText text={lesson.summary.example} enabled={bionicMode} />
                  </div>
                )}
              </div>
            )}

            {/* Exact SimpleClub Wirtschaft Typography & Layout (ALL-CAPS Mint Title + Italic Serif + ○ Bullets + Yellow →) */}
            <div key={`${computedSceneIdx}-${mode}`} className="relative z-10 my-6 space-y-5 animate-slide-up">
              <div className="text-center space-y-1">
                <h3
                  className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.04em] leading-tight"
                  style={{
                    color: isSummarySlide ? '#f2f2f0' : '#75c5b5',
                    fontFamily: '"DIN Condensed", "Arial Narrow", system-ui, sans-serif',
                  }}
                >
                  {scene?.title}
                </h3>
                <div
                  className="text-xs italic uppercase tracking-[0.16em]"
                  style={{ color: isSummarySlide ? 'rgba(255,255,255,0.75)' : '#8f928f' }}
                >
                  {scene?.badge || `Teil ${computedSceneIdx + 1}`}
                </div>
              </div>

              {/* Clean floating hollow-circle bullets (exact MT1QAGextqs style — zero cards!) */}
              <ul className="space-y-3 max-w-2xl mx-auto">
                {bullets.slice(0, visibleBulletCount).map((b, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm sm:text-[16px] leading-relaxed animate-slide-up"
                    style={{ color: isSummarySlide ? '#ffffff' : '#dadcd9' }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border-2 mt-2 shrink-0"
                      style={{ borderColor: isSummarySlide ? '#ffffff' : '#75c5b5' }}
                    />
                    <div className="flex-1">{renderKineticBullet(b)}</div>
                  </li>
                ))}
              </ul>

              {/* Tap-to-Reveal button in ADHD Step Mode */}
              {mode === 'step' && (
                <div className="pt-2 text-center">
                  {stepRevealIdx < bullets.length ? (
                    <button
                      onClick={() => setStepRevealIdx((n) => n + 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#75c5b5] hover:opacity-90 text-[#1d1d1d] font-bold text-xs cursor-pointer"
                    >
                      Nächsten Punkt aufdecken ({stepRevealIdx}/{bullets.length}) →
                    </button>
                  ) : computedSceneIdx + 1 < scenes.length ? (
                    <button
                      onClick={() => {
                        setManualScene(computedSceneIdx + 1);
                        setStepRevealIdx(1);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e5d84e] hover:opacity-90 text-[#1d1d1d] font-bold text-xs cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Nächste Szene ({computedSceneIdx + 2}/{scenes.length}) →
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                      <CheckCircle2 className="w-4 h-4" /> Alle Szenen durch! Jetzt direkt zu den Übungen 👇
                    </span>
                  )}
                </div>
              )}

              {/* Minimal Wirkungskette inline with yellow arrows */}
              {activeDeepBlock?.flow && activeDeepBlock.flow.length > 0 && (
                <div className="max-w-2xl mx-auto pt-1 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
                  {activeDeepBlock.flow.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <span
                        className="font-medium"
                        style={{
                          color: isSummarySlide ? '#ffffff' : '#f2f2f0',
                          fontFamily: 'Georgia, "Times New Roman", serif',
                          fontStyle: 'italic',
                        }}
                      >
                        {step}
                      </span>
                      {idx < activeDeepBlock.flow.length - 1 && (
                        <span className="text-[#e5d84e] font-bold">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* Subtle yellow-arrow analogy line */}
              {activeDeepBlock?.analogy && (
                <div
                  className="max-w-2xl mx-auto flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed"
                  style={{ color: isSummarySlide ? 'rgba(255,255,255,0.92)' : '#c9cbc8' }}
                >
                  <span className="text-[#e5d84e] font-bold shrink-0">→</span>
                  <span>{activeDeepBlock.analogy}</span>
                </div>
              )}

              {/* Centered Italic Serif Formula / Key Highlight (exact MT1QAGextqs math aesthetic!) */}
              {scene?.highlight && (visibleBulletCount >= bullets.length || mode === 'simpleclub') && (
                <div
                  className="max-w-2xl mx-auto pt-2 text-center text-base sm:text-lg italic"
                  style={{
                    color: '#f2f2f0',
                    fontFamily: 'Georgia, "Times New Roman", serif',
                  }}
                >
                  <BionicText text={scene.highlight} enabled={bionicMode} />
                </div>
              )}
              {/* Subtle Studio StudyFlow Character Accent (Max on even scenes, Lea on odd scenes) */}
              <img
                src={`${import.meta.env.BASE_URL}avatars/${computedSceneIdx % 2 === 0 ? 'max' : 'lea'}.png`}
                alt={computedSceneIdx % 2 === 0 ? 'Max erklärt' : 'Lea erklärt'}
                className="hidden sm:block pointer-events-none select-none absolute right-3 bottom-6 h-32 md:h-40 w-auto object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)] opacity-95"
              />
            </div>

            {/* Clean ultra-thin bottom progress line (zero boxy subtitle dock!) */}
            <div className="relative z-10 space-y-2">
              {scene?.caption && (
                <div
                  className="text-center text-xs italic"
                  style={{ color: isSummarySlide ? 'rgba(255,255,255,0.85)' : '#919491' }}
                >
                  <BionicText text={scene.caption} enabled={bionicMode} />
                </div>
              )}
              <div className="h-[2px] w-full bg-white/15 overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${Math.max(2, Math.min(100, (currentTime / Math.max(1, duration)) * 100))}%`,
                    backgroundColor: isSummarySlide ? '#ffffff' : '#75c5b5',
                  }}
                />
              </div>
            </div>
          </div>
            );
          })()}

          {/* Live Interactive Curve / Model right below the SimpleClub Stage if lesson has a diagram! */}
          {lesson.diagramId && (
            <div className="p-4 bg-[#0d0e12] border-t border-white/[0.08]">
              <InteractiveDiagrams diagramId={lesson.diagramId} />
            </div>
          )}

          {/* Optional Full Visual Deep-Dive directly inside Tab 1 when toggled */}
          {showDeepDiveInVideo && deepBlocks.length > 0 && (
            <div className="p-4 bg-[#0d0e12] border-t border-white/[0.08]">
              <DeepDivePanel lessonId={lesson.id} subjectShort={subject.short} onAwardXp={onAwardXp} compact />
            </div>
          )}

          {/* Video Controls Bar */}
          <div className="px-4 py-3 bg-[#141416]/95 border-t border-white/[0.08] space-y-2.5">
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
                    setMidCheckShown(false);
                    setMidCheckOpen(false);
                    setMidCheckPicked(null);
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
              🎬 {useSubjectFallbackReel ? `${subject.short} Kapitel-Video` : `${lesson.title} · SimpleClub-Erklärvideo`} (16:9)
            </span>
            <span className="text-[11px] text-[#75c5b5] font-medium">1280×720 HD · 2-Host Max &amp; Lea · SimpleClub Wirtschaft Stil</span>
          </div>
        </div>
      )}
    </div>
  );
}
