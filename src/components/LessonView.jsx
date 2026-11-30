import React, { useState, useEffect } from 'react';
import { ArrowLeft, PlayCircle, BookOpen, CheckSquare, AlertTriangle, Lightbulb, Calculator, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import AnimatedExplainer from './AnimatedExplainer';
import InteractiveDiagrams from './InteractiveDiagrams';
import QuizEngine from './QuizEngine';
import BionicText from './BionicText';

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
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Zurück zu {subject.name}
        </button>
        <div className="flex items-center gap-2 text-xs">
          {isDone && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30">
              <CheckCircle2 className="w-3.5 h-3.5" /> Abgeschlossen
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-mono">{lesson.duration}</span>
          <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 font-bold">+{lesson.xp} XP</span>
        </div>
      </div>

      {/* Lesson Title */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: subject.color }}>
          {subject.short} · {subject.prof}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">{lesson.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{lesson.subtitle}</p>
      </div>

      {/* SimpleClub 3-Step Loop Switcher */}
      <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
        {[
          { id: 'video', label: '1. Erklärvideo', icon: PlayCircle },
          { id: 'summary', label: '2. Spickzettel & Lab', icon: BookOpen },
          { id: 'quiz', label: `3. Übungen (${lesson.exercises.length})`, icon: CheckSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = step === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setStep(tab.id)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                active ? 'text-slate-950 shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              style={active ? { backgroundColor: subject.color } : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* STEP 1: EXPLAINER VIDEO */}
      {step === 'video' && (
        <div className="space-y-4">
          <AnimatedExplainer
            lesson={lesson}
            subject={subject}
            bionicMode={bionicMode}
            onAwardXp={onAwardXp}
            onFinishExplainer={() => {}}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs sm:text-sm text-slate-300">
              <strong className="text-white">SimpleClub-Regel:</strong> Thema verstanden? Dann jetzt direkt das Wissen mit Übungen festigen!
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStep('summary')}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                Spickzettel ansehen
              </button>
              <button
                onClick={() => setStep('quiz')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 cursor-pointer"
                style={{ backgroundColor: subject.color }}
              >
                Direkt zu den Übungen <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: SUMMARY + INTERACTIVE LAB */}
      {step === 'summary' && (
        <div className="space-y-4 animate-slide-up">
          {lesson.diagramId && <InteractiveDiagrams diagramId={lesson.diagramId} />}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-400">
                <Sparkles className="w-4 h-4" /> Kurz & Knapp
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{lesson.summary.tldr}</p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-300">
                <Lightbulb className="w-4 h-4" /> Merke für die Klausur
              </div>
              <p className="text-sm text-emerald-100 leading-relaxed">{lesson.summary.merke}</p>
            </div>

            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-rose-300">
                <AlertTriangle className="w-4 h-4" /> Klausurfalle ⚠️
              </div>
              <p className="text-sm text-rose-100 leading-relaxed">{lesson.summary.trap}</p>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-indigo-300">
                <Calculator className="w-4 h-4" /> Formel / Schema & Beispiel
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-800 font-mono text-xs text-indigo-200">
                {lesson.summary.formula}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{lesson.summary.example}</p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep('quiz')}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold text-slate-950 cursor-pointer"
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
