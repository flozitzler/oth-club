import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, PlayCircle, BookOpen, CheckSquare, AlertTriangle, Lightbulb,
  Calculator, Sparkles, ArrowRight, CheckCircle2, Layers, PenTool, Eye, EyeOff, RotateCcw,
  FileText, ChevronLeft, ChevronRight, Maximize2, X
} from 'lucide-react';
import AnimatedExplainer from './AnimatedExplainer';
import InteractiveDiagrams from './InteractiveDiagrams';
import QuizEngine from './QuizEngine';
import BionicText from './BionicText';
import GlossaryText, { LessonGlossaryStrip } from './GlossaryText';
import FormulaVisualizer from './FormulaVisualizer';
import DeepDivePanel from './DeepDivePanel';
import { DEEP_DIVE } from '../data/deepDive';
import { StudyFlowLogo } from './StudyFlowLogo';
import { ProgressBar, useProgressList } from '../utils/progressStore';

function KlausurTransferTrainer({ lesson, subject, onAwardXp }) {
  const isEn = subject?.lang === 'en' || subject?.id === 'cc' || subject?.id === 'prm';
  const sections = DEEP_DIVE[lesson.id] || [];
  const transferCards = sections.length > 0
    ? sections.map((sec, idx) => ({
        id: `${lesson.id}-tr-${idx}`,
        title: sec.title,
        prompt: sec.analogy
          ? (isEn
              ? `Explain in your own words for the exam: ${sec.title}. (Memory hook: ${sec.analogy.slice(0, 110)}${sec.analogy.length > 110 ? '…' : ''})`
              : `Erkläre in eigenen Worten für die Klausur: ${sec.title}. (Denkhilfe: ${sec.analogy.slice(0, 110)}${sec.analogy.length > 110 ? '…' : ''})`)
          : (isEn
              ? `Formulate the exam-relevant core statement on "${sec.title}" in 2–3 concise sentences.`
              : `Formuliere die klausurrelevante Kernaussage zu „${sec.title}“ in 2–3 präzisen Sätzen.`),
        solution: sec.examPhrase || (sec.points && sec.points[0]) || lesson.summary.merke,
        checkpoints: (sec.points || []).slice(0, 3),
        flow: Array.isArray(sec.flow) && sec.flow.length >= 2 ? sec.flow : null,
      }))
    : [
        {
          id: `${lesson.id}-tr-fallback`,
          title: lesson.title,
          prompt: isEn
            ? `Summarize the key takeaway and classic exam trap for "${lesson.title}".`
            : `Fasse die wichtigste Kernaussage und typische Klausurfalle zu „${lesson.title}“ kurz zusammen.`,
          solution: isEn
            ? `${lesson.summary.merke} — Watch out for the trap: ${lesson.summary.trap}`
            : `${lesson.summary.merke} — Achtung Falle: ${lesson.summary.trap}`,
          checkpoints: [lesson.summary.tldr],
          flow: null,
        },
      ];

  const [cardIdx, setCardIdx] = useState(0);
  const [drafts, setDrafts] = useState({});
  const [revealed, setRevealed] = useState({});
  const [mastered, setMastered] = useState({});
  const [flowStep, setFlowStep] = useState({});

  useEffect(() => {
    setCardIdx(0);
    setDrafts({});
    setRevealed({});
    setMastered({});
    setFlowStep({});
  }, [lesson.id]);

  const card = transferCards[Math.min(cardIdx, transferCards.length - 1)];
  const isRevealed = !!revealed[card.id];
  const isMastered = !!mastered[card.id];
  const currentFlowCount = flowStep[card.id] ?? 1;
  const masteredCount = Object.keys(mastered).length;

  const handleMarkMastered = () => {
    if (isMastered) return;
    setMastered((m) => ({ ...m, [card.id]: true }));
    if (onAwardXp) onAwardXp(20);
  };

  return (
    <div className="rounded-[24px] bg-[#141923] border border-[#75c5b5]/25 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#75c5b5]/15 border border-[#75c5b5]/30 flex items-center justify-center shrink-0">
            <PenTool className="w-4 h-4 text-[#75c5b5]" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#75c5b5] flex items-center gap-1.5">
              <StudyFlowLogo size={14} variant="flat" /> {isEn ? 'Exam Transfer & Active Recall' : 'Klausur-Transfer & Active Recall'}
            </div>
            <h3 className="text-sm font-semibold text-white">
              {isEn
                ? `Free-Text Training & Causal Chains (${masteredCount}/${transferCards.length} mastered)`
                : `Freitext-Training & Wirkungsketten (${masteredCount}/${transferCards.length} sitzen)`}
            </h3>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {transferCards.map((c, idx) => {
            const active = idx === cardIdx;
            const done = !!mastered[c.id];
            return (
              <button
                key={c.id}
                onClick={() => setCardIdx(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer border ${
                  active
                    ? 'bg-[#75c5b5] text-slate-950 border-[#75c5b5]'
                    : done
                      ? 'bg-[#30d158]/15 text-[#30d158] border-[#30d158]/35'
                      : 'bg-white/[0.04] text-[#98989d] border-white/[0.08] hover:text-white'
                }`}
              >
                {done ? '✓ ' : ''}{idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blind Wirkungsketten-Trainer (if section has a causal chain) */}
      {card.flow && (
        <div className="p-3.5 rounded-2xl bg-[#0e131b] border border-white/[0.08] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#e8743b]">
              {isEn
                ? `🔗 Blind Chain Recall (${Math.min(currentFlowCount, card.flow.length)}/${card.flow.length})`
                : `🔗 Wirkungskette blind testen (${Math.min(currentFlowCount, card.flow.length)}/${card.flow.length})`}
            </span>
            <div className="flex items-center gap-1.5">
              {currentFlowCount < card.flow.length ? (
                <button
                  onClick={() => setFlowStep((s) => ({ ...s, [card.id]: (s[card.id] ?? 1) + 1 }))}
                  className="px-2.5 py-1 rounded-full bg-[#e8743b]/15 border border-[#e8743b]/40 text-[#ffb088] text-[11px] font-semibold hover:bg-[#e8743b]/25 transition cursor-pointer"
                >
                  {isEn ? 'Reveal Next Step →' : 'Nächsten Schritt aufdecken →'}
                </button>
              ) : (
                <button
                  onClick={() => setFlowStep((s) => ({ ...s, [card.id]: 1 }))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] text-[#98989d] hover:text-white text-[11px] font-medium transition cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> {isEn ? 'Restart' : 'Neu starten'}
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {card.flow.map((stepText, idx) => {
              const shown = idx < currentFlowCount;
              return (
                <React.Fragment key={idx}>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs border transition ${
                      shown
                        ? 'bg-[#75c5b5]/12 border-[#75c5b5]/30 text-[#e2f5f0] font-medium'
                        : 'bg-white/[0.03] border-dashed border-white/[0.15] text-[#636366] select-none'
                    }`}
                  >
                    {shown ? stepText : (isEn ? `Step ${idx + 1} (???)` : `Schritt ${idx + 1} (???)`)}
                  </span>
                  {idx < card.flow.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#75c5b5]/60 shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {/* Freitext Active Recall */}
      <div className="space-y-2.5">
        <div className="text-sm font-semibold text-white">{card.title}</div>
        <p className="text-xs text-[#c7c7cc] leading-relaxed">{card.prompt}</p>
        <textarea
          rows={3}
          value={drafts[card.id] || ''}
          onChange={(e) => setDrafts((d) => ({ ...d, [card.id]: e.target.value }))}
          placeholder={isEn
            ? 'Your bullet points or exam answer (optional — formulating it actively boosts recall)…'
            : 'Deine Stichpunkte oder Klausur-Antwort (freiwillig — allein das gedankliche Formulieren stärkt den Abruf)…'}
          className="w-full rounded-2xl bg-[#0b0f17] border border-white/[0.10] focus:border-[#75c5b5]/60 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-[#f5f5f7] placeholder:text-[#636366] resize-y"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => setRevealed((r) => ({ ...r, [card.id]: !r[card.id] }))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white transition cursor-pointer"
          >
            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {isRevealed
              ? (isEn ? 'Hide Model Answer' : 'Musterlösung ausblenden')
              : (isEn ? 'Compare Model Answer' : 'Musterlösung vergleichen')}
          </button>

          {isRevealed && (
            <button
              onClick={handleMarkMastered}
              disabled={isMastered}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                isMastered
                  ? 'bg-[#30d158]/20 text-[#30d158] border border-[#30d158]/35'
                  : 'bg-[#75c5b5] text-slate-950 hover:bg-[#8ad6c7]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isMastered
                ? (isEn ? 'Mastered (+20 XP)' : 'Sitz sicher (+20 XP)')
                : (isEn ? 'Got It & Mastered (+20 XP)' : 'Verstanden & sitzt (+20 XP)')}
            </button>
          )}
        </div>

        {isRevealed && (
          <div className="p-4 rounded-2xl bg-[#0e151d] border border-[#75c5b5]/30 space-y-2.5 animate-slide-up">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#75c5b5]">
              {isEn ? 'Model Answer for Full Marks' : 'Muster-Formulierung für volle Punktzahl'}
            </div>
            <p className="text-xs sm:text-sm text-[#e8f5f2] leading-relaxed">
              <GlossaryText text={card.solution} subjectShort={subject.short} />
            </p>
            {card.checkpoints.length > 0 && (
              <ul className="space-y-1 pt-1 border-t border-white/[0.07]">
                {card.checkpoints.map((pt, i) => (
                  <li key={i} className="text-xs text-[#c7c7cc] flex gap-2">
                    <span className="text-[#e8743b] font-bold">✓</span>
                    <span><GlossaryText text={pt} subjectShort={subject.short} /></span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function LessonView({
  subject,
  lesson,
  nextLesson,
  completedLessons,
  bionicMode = false,
  onAwardXp,
  onBack,
  onOpenLesson,
  onRecordExercise,
  onMarkLessonDone,
}) {
  const [step, setStep] = useState('video'); // 'video' | 'slides' | 'summary' | 'quiz'
  const [slideData, setSlideData] = useState(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [zoomSlide, setZoomSlide] = useState(null);
  const { ids: visitedSteps, markDone: markStepDone } = useProgressList(`lesson_steps_${lesson.id}`);

  useEffect(() => {
    markStepDone(step);
  }, [step, markStepDone]);

  useEffect(() => {
    setStep('video');
    setSlideIdx(0);
    setZoomSlide(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fetch(`${import.meta.env.BASE_URL}lesson-slides/manifest.json`)
      .then((r) => r.json())
      .then((m) => setSlideData(m[lesson.id] || null))
      .catch(() => setSlideData(null));
  }, [lesson.id]);

  const isDone = completedLessons.includes(lesson.id);
  const isEn = subject?.lang === 'en' || subject?.id === 'cc' || subject?.id === 'prm';

  return (
    <div className="space-y-5 max-w-4xl mx-auto animate-slide-up">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a84ff] hover:text-[#409cff] cursor-pointer transition"
        >
          <ArrowLeft className="w-4 h-4" /> {isEn ? `Back to ${subject.name}` : `Zurück zu ${subject.name}`}
        </button>
        <div className="flex items-center gap-2 text-xs">
          {isDone && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#30d158]/15 text-[#30d158] font-semibold border border-[#30d158]/30">
              <CheckCircle2 className="w-3.5 h-3.5" /> {isEn ? 'Completed' : 'Abgeschlossen'}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-white/[0.08] text-[#d1d1d6] tabular-nums">
            {lesson.duration}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#ff9f0a]/15 text-[#ffd60a] font-semibold tabular-nums">
            +{lesson.xp} XP
          </span>
        </div>
      </div>

      {/* Lesson Title */}
      <div>
        <div className="sf-ink text-xs font-semibold uppercase tracking-wider" style={{ '--sf-ink': subject.color }}>
          {subject.short} · {subject.prof}
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f5f5f7] mt-0.5">
          {lesson.title}
        </h1>
        <p className="text-sm text-[#98989d] mt-1">
          <GlossaryText text={lesson.subtitle} subjectShort={subject.short} />
        </p>
      </div>

      {/* Gespeicherte Lektions-Progress-Bar (4 Schritte) */}
      <ProgressBar
        done={isDone ? 4 : visitedSteps.length}
        total={4}
        label={isEn
          ? 'Lesson Progress (Video · Original Slides · Deep Dive · Exercises)'
          : 'Lektions-Fortschritt (Video · Original-Folien · Deep-Dive · Übungen)'}
        color={subject.color}
      />

      {/* Apple Segmented 4-Step Loop Switcher (inkl. Original-Folien!) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl sm:rounded-full apple-glass">
        {[
          { id: 'video', label: isEn ? '1. Explainer Video' : '1. Erklärvideo', icon: PlayCircle },
          { id: 'slides', label: isEn ? '2. Original Slides' : '2. Original-Folien', icon: FileText },
          { id: 'summary', label: isEn ? '3. Deep Dive & Formulas' : '3. Deep-Dive & Formeln', icon: BookOpen },
          { id: 'quiz', label: isEn ? `4. Exercises (${lesson.exercises.length})` : `4. Übungen (${lesson.exercises.length})`, icon: CheckSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = step === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setStep(tab.id)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                active ? 'text-black shadow-sm' : 'text-[#98989d] hover:text-white hover:bg-white/[0.06]'
              }`}
              style={active ? { backgroundColor: subject.color } : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Always-Accessible Abbreviations Legend for this Lesson */}
      <LessonGlossaryStrip lesson={lesson} subjectShort={subject.short} />

      {/* STEP 2: ORIGINAL-VORLESUNGSFOLIEN (1:1 aus dem Dozenten-PDF!) */}
      {step === 'slides' && (
        <div className="rounded-[24px] apple-glass p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-400 inline-flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> {isEn ? 'Original Lecture Slides (1:1 PDF View)' : 'Original-Vorlesungsfolien (1:1 PDF-Ansicht)'}
              </div>
              <h2 className="text-lg font-extrabold text-white mt-0.5">
                {slideData?.pdfName || lesson.profPdf?.label || lesson.title}
              </h2>
            </div>
            {slideData?.slides?.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i - 1 + slideData.slides.length) % slideData.slides.length)}
                  className="p-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-slate-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-slate-300 px-2">
                  {isEn ? 'Slide' : 'Folie'} {slideData.slides[slideIdx]?.page} ({slideIdx + 1}/{slideData.slides.length})
                </span>
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i + 1) % slideData.slides.length)}
                  className="p-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-slate-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {slideData?.slides?.length > 0 ? (
            <>
              <div
                onClick={() => setZoomSlide(slideData.slides[slideIdx])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoomSlide(slideData.slides[slideIdx]); } }}
                className="relative rounded-2xl bg-white border border-sky-400/40 p-2 cursor-zoom-in shadow-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setZoomSlide(slideData.slides[slideIdx]); }}
                  className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-950/90 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-400/40 text-xs font-extrabold cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> {isEn ? 'Fullscreen Zoom' : 'Vollbild-Zoom'}
                </button>
                <img
                  src={`${import.meta.env.BASE_URL}lesson-slides/${slideData.slides[slideIdx].file}`}
                  alt={`Original-Folie ${slideData.slides[slideIdx].page}`}
                  className="w-full h-auto rounded-xl bg-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {slideData.slides.map((sl, idx) => (
                  <button
                    key={sl.file}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`rounded-xl overflow-hidden border-2 transition cursor-pointer bg-white p-1 ${
                      idx === slideIdx ? 'border-sky-400 shadow-lg' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}lesson-slides/${sl.file}`}
                      alt={`Folie ${sl.page}`}
                      className="w-full h-20 object-contain bg-white"
                    />
                    <div className="text-[10px] font-bold text-slate-700 text-center py-0.5">{isEn ? 'Slide' : 'Folie'} {sl.page}</div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-400">{isEn ? 'Loading original slides…' : 'Original-Folien werden geladen…'}</p>
          )}

          {zoomSlide && (
            <div
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4"
              onClick={() => setZoomSlide(null)}
            >
              <div
                className="max-w-5xl w-full rounded-3xl bg-[#0b1222] border border-sky-400/40 p-4 space-y-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white">
                    {slideData?.pdfName} · {isEn ? 'Slide' : 'Folie'} {zoomSlide.page}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomSlide(null)}
                    className="p-2 rounded-xl bg-rose-500/20 text-rose-200 border border-rose-400/40 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="rounded-2xl bg-white p-2 max-h-[80vh] overflow-auto">
                  <img
                    src={`${import.meta.env.BASE_URL}lesson-slides/${zoomSlide.file}`}
                    alt={`Folie ${zoomSlide.page}`}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 1: EXPLAINER VIDEO & CHAPTER REEL */}
      {step === 'video' && (
        <div className="space-y-4">
          <AnimatedExplainer
            lesson={lesson}
            subject={subject}
            bionicMode={bionicMode}
            onAwardXp={onAwardXp}
            onFinishExplainer={() => {}}
          />

          {/* Full Lecture Scene Overview (so every single slide detail is readable & study-ready!) */}
          {lesson.scenes && lesson.scenes.length > 0 && (
            <div className="p-5 rounded-[24px] apple-glass space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#64d2ff]">
                <Layers className="w-4 h-4" /> {isEn
                  ? `All Lecture Key Points at a Glance (${lesson.scenes.length} Modules)`
                  : `Alle Vorlesungspunkte dieser Lektion im Überblick (${lesson.scenes.length} Bausteine)`}
              </div>
              <div className="space-y-3">
                {lesson.scenes.map((sc, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.07] space-y-2"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full text-black"
                        style={{ backgroundColor: subject.color }}
                      >
                        {sc.badge}
                      </span>
                      <h4 className="text-sm font-semibold text-[#f5f5f7]">{sc.title}</h4>
                    </div>
                    <ul className="space-y-1.5 pl-1">
                      {(sc.bullets || []).map((b, bIdx) => (
                        <li key={bIdx} className="text-xs text-[#d1d1d6] leading-relaxed flex gap-2">
                          <span className="text-[#0a84ff] font-bold">•</span>
                          <span>
                            <BionicText text={b} enabled={bionicMode} subjectShort={subject.short} />
                          </span>
                        </li>
                      ))}
                    </ul>
                    {sc.highlight && (
                      <div className="text-xs text-[#ffd60a] bg-[#ff9f0a]/10 border border-[#ff9f0a]/25 rounded-xl px-3 py-2">
                        💡 <BionicText text={sc.highlight} enabled={bionicMode} subjectShort={subject.short} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-[22px] apple-glass">
            <div className="text-xs sm:text-sm text-[#d1d1d6]">
              <strong className="text-[#f5f5f7]">{isEn ? 'Next Step:' : 'Nächster Schritt:'}</strong>{' '}
              {isEn ? 'Break down formulas visually or jump straight into exercises!' : 'Formeln visuell zerlegen oder direkt in die Übungen!'}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStep('summary')}
                className="px-4 py-2 rounded-full bg-white/[0.09] hover:bg-white/[0.16] text-xs font-semibold text-[#f5f5f7] cursor-pointer transition"
              >
                {isEn ? 'Formulas & Cheat Sheet' : 'Formeln & Spickzettel'}
              </button>
              <button
                onClick={() => setStep('quiz')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-black cursor-pointer transition"
                style={{ backgroundColor: subject.color }}
              >
                {isEn ? 'Jump to Exercises' : 'Direkt zu den Übungen'} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

          {/* STEP 2: VISUAL FORMULAS + FULL SLIDE DEEP-DIVE + SUMMARY + INTERACTIVE LAB */}
      {step === 'summary' && (
        <div className="space-y-4 animate-slide-up">
          {/* Eingebettete Original-Vorlesungsfolie direkt im Deep-Dive */}
          {slideData?.slides?.length > 0 && (
            <div className="rounded-[24px] apple-glass p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400 inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> {isEn ? 'Original Slide' : 'Original-Folie'} ({slideData.pdfName} · {isEn ? 'p.' : 'S.'} {slideData.slides[0].page})
                </span>
                <button
                  type="button"
                  onClick={() => setStep('slides')}
                  className="text-xs font-bold text-sky-300 hover:underline cursor-pointer"
                >
                  {isEn ? `Open all ${slideData.slides.length} slides →` : `Alle ${slideData.slides.length} Folien öffnen →`}
                </button>
              </div>
              <div
                onClick={() => setZoomSlide(slideData.slides[0])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoomSlide(slideData.slides[0]); } }}
                className="rounded-xl bg-white p-1.5 border border-sky-400/35 cursor-zoom-in"
              >
                <img
                  src={`${import.meta.env.BASE_URL}lesson-slides/${slideData.slides[0].file}`}
                  alt={`Original-Folie ${slideData.slides[0].page}`}
                  loading="lazy"
                  className="w-full max-h-64 object-contain rounded-lg bg-white"
                />
              </div>
            </div>
          )}
          {/* Complete Slide-Level Deep Dive (100% of Prof Slides, Tables & Exam Phrases) */}
          <DeepDivePanel lessonId={lesson.id} subjectShort={subject.short} onAwardXp={onAwardXp} />

          {/* Rich Visual Formula Breakdown + Interactive Labs */}
          <FormulaVisualizer lessonId={lesson.id} />

          {lesson.diagramId && <InteractiveDiagrams diagramId={lesson.diagramId} />}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-[22px] apple-glass space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#64d2ff]">
                <Sparkles className="w-4 h-4" /> {isEn ? 'In Short (TL;DR)' : 'Kurz & Knapp'}
              </div>
              <p className="text-sm text-[#e5e5ea] leading-relaxed">
                <BionicText text={lesson.summary.tldr} enabled={bionicMode} subjectShort={subject.short} />
              </p>
            </div>

            <div className="p-4 rounded-[22px] bg-[#30d158]/10 border border-[#30d158]/25 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#30d158]">
                <Lightbulb className="w-4 h-4" /> {isEn ? 'Exam Key Takeaway' : 'Merke für die Klausur'}
              </div>
              <p className="text-sm text-[#e5e5ea] leading-relaxed">
                <BionicText text={lesson.summary.merke} enabled={bionicMode} subjectShort={subject.short} />
              </p>
            </div>

            <div className="p-4 rounded-[22px] bg-[#ff375f]/10 border border-[#ff375f]/25 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#ff375f]">
                <AlertTriangle className="w-4 h-4" /> {isEn ? 'Exam Trap ⚠️' : 'Klausurfalle ⚠️'}
              </div>
              <p className="text-sm text-[#e5e5ea] leading-relaxed">
                <BionicText text={lesson.summary.trap} enabled={bionicMode} subjectShort={subject.short} />
              </p>
            </div>

            <div className="p-4 rounded-[22px] bg-[#141923] border border-[#75c5b5]/30 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#75c5b5]">
                <Calculator className="w-4 h-4" /> {isEn ? 'Formula / Framework & Example' : 'Formel / Schema & Beispiel'}
              </div>
              <div className="px-3 py-2 rounded-xl bg-black/50 border border-white/[0.08] font-mono text-xs text-[#e5e5ea]">
                <GlossaryText text={lesson.summary.formula} subjectShort={subject.short} />
              </div>
              <p className="text-xs text-[#d1d1d6] leading-relaxed">
                <BionicText text={lesson.summary.example} enabled={bionicMode} subjectShort={subject.short} />
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep('quiz')}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-black cursor-pointer transition"
              style={{ backgroundColor: subject.color }}
            >
              {isEn ? 'Start Exercises for This Topic' : 'Jetzt Übungen zu diesem Thema starten'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: QUIZ / EXERCISES + KLAUSUR-TRANSFER & WIRKUNGSKETTEN */}
      {step === 'quiz' && (
        <div className="space-y-5 animate-slide-up">
          <QuizEngine
            key={lesson.id}
            exercises={lesson.exercises}
            subjectColor={subject.color}
            onRecordResult={(exId, ok) => onRecordExercise(exId, ok)}
            completeLabel={nextLesson
              ? (isEn ? `Next: ${nextLesson.title} →` : `Weiter: ${nextLesson.title} →`)
              : (isEn ? 'Open Subject Overview →' : 'Fach-Übersicht öffnen →')}
            onCompleteAll={(score, total, navigateNow) => {
              onMarkLessonDone(lesson.id, lesson.xp);
              if (navigateNow) {
                if (nextLesson) onOpenLesson(subject.id, nextLesson.id);
                else onBack();
              }
            }}
          />
          <KlausurTransferTrainer lesson={lesson} subject={subject} onAwardXp={onAwardXp} />
        </div>
      )}
    </div>
  );
}
