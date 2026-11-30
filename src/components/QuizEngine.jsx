import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, Trophy, RotateCcw, Sparkles, Flame } from 'lucide-react';
import { playCorrect, playWrong, playLevelUp, triggerConfetti } from '../utils/soundFx';

export default function QuizEngine({
  exercises,
  subjectColor = '#6366f1',
  onRecordResult,
  onCompleteAll,
  completeLabel = 'Lektion abschließen & weiter →',
}) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [calcInput, setCalcInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [caseAnswer, setCaseAnswer] = useState('');
  const [checkedRubric, setCheckedRubric] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = exercises[idx];

  const resetQuestion = () => {
    setSelected(null);
    setCalcInput('');
    setShowHint(false);
    setCaseAnswer('');
    setCheckedRubric({});
    setSubmitted(false);
    setIsCorrect(false);
  };

  const handleSubmit = (directValue = null) => {
    if (submitted) return;
    let ok = false;

    if (q.type === 'mc') {
      const val = directValue !== null ? directValue : selected;
      if (val === null) return;
      setSelected(val);
      ok = val === q.answer;
    } else if (q.type === 'tf') {
      const val = directValue !== null ? directValue : selected;
      if (val === null) return;
      setSelected(val);
      ok = val === q.answer;
    } else if (q.type === 'calc') {
      const cleaned = calcInput.replace(',', '.').replace(/[^0-9.-]/g, '');
      const num = parseFloat(cleaned);
      if (Number.isNaN(num)) return;
      ok = Math.abs(num - q.answer) <= (q.tolerance ?? 0.5);
    } else if (q.type === 'case') {
      const total = q.rubric.length;
      const got = Object.values(checkedRubric).filter(Boolean).length;
      ok = got >= Math.ceil(total * 0.75);
    }

    setSubmitted(true);
    setIsCorrect(ok);
    if (ok) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setScore((s) => s + 1);
      playCorrect(nextCombo);
    } else {
      setCombo(0);
      playWrong();
    }
    if (onRecordResult) onRecordResult(q.id, ok);
  };

  const next = () => {
    if (idx + 1 < exercises.length) {
      setIdx(idx + 1);
      resetQuestion();
    } else {
      setFinished(true);
      playLevelUp();
      triggerConfetti();
      if (onCompleteAll) onCompleteAll(score, exercises.length);
    }
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setFinished(false);
    resetQuestion();
  };

  if (!exercises || exercises.length === 0) {
    return <div className="text-sm text-slate-400">Keine Aufgaben vorhanden.</div>;
  }

  if (finished) {
    const pct = Math.round((score / exercises.length) * 100);
    return (
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-4 animate-slide-up">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
          <Trophy className="w-8 h-8 text-emerald-400" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-emerald-400 font-bold">Übungsblock geschafft!</div>
          <h3 className="text-2xl font-extrabold text-white mt-1">
            {score} von {exercises.length} richtig ({pct} %)
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            {pct === 100
              ? 'Perfekt! Dieser Stoff sitzt wie eine Eins.'
              : 'Alle Fehler wurden automatisch in deinem Fehler-Trainer gespeichert.'}
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-sm font-bold">
          <Sparkles className="w-4 h-4" /> +{score * 20 + 20} XP gesammelt!
        </div>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <button
            onClick={restart}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Nochmal üben
          </button>
          {onCompleteAll && (
            <button
              onClick={() => onCompleteAll(score, exercises.length, true)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-slate-950 text-sm font-bold cursor-pointer"
              style={{ backgroundColor: subjectColor }}
            >
              {completeLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5 animate-slide-up">
      {/* Progress Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-300">
            Aufgabe {idx + 1} von {exercises.length}
            <span className="ml-2 px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 uppercase text-[10px]">
              {q.type === 'mc' ? 'Multiple Choice' : q.type === 'tf' ? 'Klausurfalle T/F' : q.type === 'calc' ? 'Rechenaufgabe' : 'Prüfungs-Check'}
            </span>
          </span>
          <span className="font-mono text-emerald-400 font-semibold">{score} richtig</span>
        </div>
        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${((idx + (submitted ? 1 : 0)) / exercises.length) * 100}%`, backgroundColor: subjectColor }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="text-base sm:text-lg font-bold text-white leading-snug">{q.question}</div>

      {/* MC Options */}
      {q.type === 'mc' && (
        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            let cls = 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-600';
            if (submitted) {
              if (i === q.answer) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
              else if (i === selected) cls = 'bg-rose-500/15 border-rose-500 text-rose-200';
              else cls = 'bg-slate-950/40 border-slate-800/60 text-slate-500';
            } else if (selected === i) {
              cls = 'bg-indigo-500/20 border-indigo-400 text-white';
            }
            return (
              <button
                key={i}
                disabled={submitted}
                onClick={() => handleSubmit(i)}
                className={`w-full p-3.5 rounded-xl border text-left text-sm flex items-start gap-3 transition cursor-pointer ${cls}`}
              >
                <span className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="leading-snug">{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* True / False */}
      {q.type === 'tf' && (
        <div className="grid grid-cols-2 gap-3">
          {[
            [true, 'TRUE (Stimmt)'],
            [false, 'FALSE (Falle!)'],
          ].map(([val, label]) => {
            let cls = 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-500';
            if (submitted) {
              if (val === q.answer) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-200';
              else if (val === selected) cls = 'bg-rose-500/20 border-rose-500 text-rose-200';
              else cls = 'bg-slate-950/40 border-slate-800 text-slate-500';
            }
            return (
              <button
                key={String(val)}
                disabled={submitted}
                onClick={() => handleSubmit(val)}
                className={`p-4 rounded-xl border font-bold text-sm text-center cursor-pointer transition ${cls}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Calculation */}
      {q.type === 'calc' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              disabled={submitted}
              value={calcInput}
              onChange={(e) => setCalcInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Dein Ergebnis (nur Zahl)..."
              className="flex-1 min-w-[180px] px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-base focus:outline-none focus:border-indigo-500"
            />
            {q.unit && <span className="text-sm font-mono text-slate-400">{q.unit}</span>}
            {!submitted && (
              <button
                onClick={() => handleSubmit()}
                className="px-5 py-2.5 rounded-xl font-bold text-sm text-slate-950 cursor-pointer"
                style={{ backgroundColor: subjectColor }}
              >
                Prüfen
              </button>
            )}
          </div>
          {!submitted && q.hint && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:underline cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Tipp ausblenden' : 'Rechen-Tipp anzeigen'}
            </button>
          )}
          {showHint && !submitted && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
              💡 {q.hint}
            </div>
          )}
        </div>
      )}

      {/* Prof Case / Self-Check */}
      {q.type === 'case' && (
        <div className="space-y-3">
          {q.promptHint && <div className="text-xs text-slate-400">💡 {q.promptHint}</div>}
          <textarea
            rows={3}
            value={caseAnswer}
            onChange={(e) => setCaseAnswer(e.target.value)}
            placeholder="Schreib deine Stichpunkte aus dem Kopf auf (oder geh sie laut im Kopf durch)..."
            className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2">
            <div className="text-xs font-bold text-indigo-300 uppercase tracking-wide">
              Prof-Erwartungshorizont (hake ab, was du hattest):
            </div>
            {q.rubric.map((item, i) => (
              <label key={i} className="flex items-start gap-2.5 text-xs text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={submitted}
                  checked={!!checkedRubric[i]}
                  onChange={(e) => setCheckedRubric({ ...checkedRubric, [i]: e.target.checked })}
                  className="mt-0.5 accent-emerald-500"
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
          {!submitted && (
            <button
              onClick={() => handleSubmit()}
              className="px-5 py-2.5 rounded-xl font-bold text-sm text-slate-950 cursor-pointer"
              style={{ backgroundColor: subjectColor }}
            >
              Musterlösung & Bewertung zeigen
            </button>
          )}
        </div>
      )}

      {/* Feedback Box */}
      {submitted && (
        <div
          className={`p-4 rounded-xl border space-y-2 animate-slide-up ${
            isCorrect ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-rose-500/10 border-rose-500/40'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-sm">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-emerald-300">Stark! Richtig gelöst (+20 XP)</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-400" />
                <span className="text-rose-300">
                  Knapp daneben – landet automatisch im Fehler-Trainer!
                  {q.type === 'calc' && ` (Richtig: ${q.answer} ${q.unit || ''})`}
                </span>
              </>
            )}
          </div>
          {q.explanation && <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{q.explanation}</p>}
          {q.steps && (
            <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-200 pt-1">
              {q.steps.map((st, i) => (
                <li key={i}>{st}</li>
              ))}
            </ol>
          )}
          {q.modelAnswer && (
            <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800 text-xs text-slate-200 leading-relaxed">
              <strong className="text-indigo-300">Musterlösung: </strong>
              {q.modelAnswer}
            </div>
          )}
          <div className="pt-2 flex justify-end">
            <button
              onClick={next}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs text-slate-950 cursor-pointer"
              style={{ backgroundColor: subjectColor }}
            >
              {idx + 1 < exercises.length ? 'Nächste Aufgabe' : 'Auswertung anzeigen'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
