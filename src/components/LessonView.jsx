import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, PlayCircle, BookOpen, CheckSquare, AlertTriangle, Lightbulb,
  Calculator, Sparkles, ArrowRight, CheckCircle2, Layers
} from 'lucide-react';
import AnimatedExplainer from './AnimatedExplainer';
import InteractiveDiagrams from './InteractiveDiagrams';
import QuizEngine from './QuizEngine';
import BionicText from './BionicText';
import GlossaryText, { LessonGlossaryStrip } from './GlossaryText';
import FormulaVisualizer from './FormulaVisualizer';
import DeepDivePanel from './DeepDivePanel';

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
  const [step, setStep] = useState('video'); // 'video' | 'summary' | 'quiz'

  useEffect(() => {
    setStep('video');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.id]);

  const isDone = completedLessons.includes(lesson.id);

  return (
    <div className="space-y-5 max-w-4xl mx-auto animate-slide-up">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a84ff] hover:text-[#409cff] cursor-pointer transition"
        >
          <ArrowLeft className="w-4 h-4" /> Zurück zu {subject.name}
        </button>
        <div className="flex items-center gap-2 text-xs">
          {isDone && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#30d158]/15 text-[#30d158] font-semibold border border-[#30d158]/30">
              <CheckCircle2 className="w-3.5 h-3.5" /> Abgeschlossen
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
        <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: subject.color }}>
          {subject.short} · {subject.prof}
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f5f5f7] mt-0.5">
          {lesson.title}
        </h1>
        <p className="text-sm text-[#98989d] mt-1">
          <GlossaryText text={lesson.subtitle} subjectShort={subject.short} />
        </p>
      </div>

      {/* Apple Segmented 3-Step Loop Switcher */}
      <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-full apple-glass">
        {[
          { id: 'video', label: '1. Erklärvideo & Reel', icon: PlayCircle },
          { id: 'summary', label: '2. Deep-Dive, Formeln & Lab', icon: BookOpen },
          { id: 'quiz', label: `3. Übungen (${lesson.exercises.length})`, icon: CheckSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = step === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setStep(tab.id)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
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
                <Layers className="w-4 h-4" /> Alle Vorlesungspunkte dieser Lektion im Überblick ({lesson.scenes.length} Bausteine)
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
              <strong className="text-[#f5f5f7]">Nächster Schritt:</strong> Formeln visuell zerlegen oder direkt in die Übungen!
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStep('summary')}
                className="px-4 py-2 rounded-full bg-white/[0.09] hover:bg-white/[0.16] text-xs font-semibold text-[#f5f5f7] cursor-pointer transition"
              >
                Formeln &amp; Spickzettel
              </button>
              <button
                onClick={() => setStep('quiz')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-black cursor-pointer transition"
                style={{ backgroundColor: subject.color }}
              >
                Direkt zu den Übungen <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

          {/* STEP 2: VISUAL FORMULAS + FULL SLIDE DEEP-DIVE + SUMMARY + INTERACTIVE LAB */}
      {step === 'summary' && (
        <div className="space-y-4 animate-slide-up">
          {/* Complete Slide-Level Deep Dive (100% of Prof Slides, Tables & Exam Phrases) */}
          <DeepDivePanel lessonId={lesson.id} subjectShort={subject.short} onAwardXp={onAwardXp} />

          {/* Rich Visual Formula Breakdown + Interactive Labs */}
          <FormulaVisualizer lessonId={lesson.id} />

          {lesson.diagramId && <InteractiveDiagrams diagramId={lesson.diagramId} />}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-[22px] apple-glass space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#64d2ff]">
                <Sparkles className="w-4 h-4" /> Kurz &amp; Knapp
              </div>
              <p className="text-sm text-[#e5e5ea] leading-relaxed">
                <BionicText text={lesson.summary.tldr} enabled={bionicMode} subjectShort={subject.short} />
              </p>
            </div>

            <div className="p-4 rounded-[22px] bg-[#30d158]/10 border border-[#30d158]/25 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#30d158]">
                <Lightbulb className="w-4 h-4" /> Merke für die Klausur
              </div>
              <p className="text-sm text-[#e5e5ea] leading-relaxed">
                <BionicText text={lesson.summary.merke} enabled={bionicMode} subjectShort={subject.short} />
              </p>
            </div>

            <div className="p-4 rounded-[22px] bg-[#ff375f]/10 border border-[#ff375f]/25 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#ff375f]">
                <AlertTriangle className="w-4 h-4" /> Klausurfalle ⚠️
              </div>
              <p className="text-sm text-[#e5e5ea] leading-relaxed">
                <BionicText text={lesson.summary.trap} enabled={bionicMode} subjectShort={subject.short} />
              </p>
            </div>

            <div className="p-4 rounded-[22px] bg-[#5e5ce6]/12 border border-[#5e5ce6]/30 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#a5a3ff]">
                <Calculator className="w-4 h-4" /> Formel / Schema &amp; Beispiel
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
              Jetzt Übungen zu diesem Thema starten <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: QUIZ / EXERCISES */}
      {step === 'quiz' && (
        <QuizEngine
          key={lesson.id}
          exercises={lesson.exercises}
          subjectColor={subject.color}
          onRecordResult={(exId, ok) => onRecordExercise(exId, ok)}
          completeLabel={nextLesson ? `Weiter: ${nextLesson.title} →` : 'Fach-Übersicht öffnen →'}
          onCompleteAll={(score, total, navigateNow) => {
            onMarkLessonDone(lesson.id, lesson.xp);
            if (navigateNow) {
              if (nextLesson) onOpenLesson(subject.id, nextLesson.id);
              else onBack();
            }
          }}
        />
      )}
    </div>
  );
}
