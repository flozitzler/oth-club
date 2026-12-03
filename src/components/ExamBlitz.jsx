import React, { useEffect, useMemo, useState } from 'react';
import {
  Heart, Flame, Timer, Trophy, Zap, Play, RotateCcw, Share2, CheckCircle2, XCircle
} from 'lucide-react';
import { SUBJECTS, getAllExercises } from '../data';
import { playCorrect, playWrong, playLevelUp, triggerConfetti } from '../utils/soundFx';

const HIGHSCORE_KEY = 'oth_club_blitz_highscores_v1';
const SECONDS_PER_Q = 22;

export default function ExamBlitz({ onAwardXp, onRecordExercise }) {
  const allBlitzQuestions = useMemo(() => {
    return getAllExercises().filter((ex) => ex.type === 'mc' || ex.type === 'tf');
  }, []);

  const [subjectFilter, setSubjectFilter] = useState('all');
  const [phase, setPhase] = useState('lobby'); // lobby | playing | over
  const [deck, setDeck] = useState([]);
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_Q);
  const [feedback, setFeedback] = useState(null); // { ok, explanation }
  const [copied, setCopied] = useState(false);

  const [highscores, setHighscores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(HIGHSCORE_KEY) || '{}');
    } catch {
      return {};
    }
  });

  const pool = useMemo(() => {
    return subjectFilter === 'all'
      ? allBlitzQuestions
      : allBlitzQuestions.filter((q) => q.subjectId === subjectFilter);
  }, [allBlitzQuestions, subjectFilter]);

  const startSprint = () => {
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(15, pool.length));
    setDeck(shuffled);
    setIdx(0);
    setHearts(3);
    setScore(0);
    setCorrectCount(0);
    setCombo(0);
    setBestCombo(0);
    setTimeLeft(SECONDS_PER_Q);
    setFeedback(null);
    setCopied(false);
    setPhase('playing');
  };

  // Countdown timer during active question
  useEffect(() => {
    if (phase !== 'playing' || feedback) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(null, true);
          return SECONDS_PER_Q;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase, feedback, idx, hearts]);

  const finishGame = (finalScore) => {
    setPhase('over');
    const prevBest = highscores[subjectFilter] || 0;
    if (finalScore > prevBest) {
      const updated = { ...highscores, [subjectFilter]: finalScore };
      setHighscores(updated);
      try {
        localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(updated));
      } catch {}
      playLevelUp();
      triggerConfetti();
    }
  };

  const handleAnswer = (val, timedOut = false) => {
    if (feedback) return;
    const q = deck[idx];
    if (!q) return;
    const ok = !timedOut && val === q.answer;

    if (onRecordExercise) onRecordExercise(q.id, ok);

    if (ok) {
      const nextCombo = combo + 1;
      const mult = nextCombo >= 5 ? 3 : nextCombo >= 3 ? 2 : 1;
      const pts = (100 + timeLeft * 5) * mult;
      const nextScore = score + pts;
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setCorrectCount((c) => c + 1);
      setScore(nextScore);
      if (onAwardXp) onAwardXp(15 * mult);
      playCorrect(nextCombo);
      setFeedback({ ok: true, pts, mult, explanation: q.explanation });
    } else {
      const nextHearts = hearts - 1;
      setHearts(nextHearts);
      setCombo(0);
      playWrong();
      setFeedback({
        ok: false,
        timedOut,
        explanation: q.explanation,
        dead: nextHearts <= 0,
      });
    }
  };

  const nextQuestion = () => {
    if (hearts <= 0 || idx + 1 >= deck.length) {
      finishGame(score);
    } else {
      setIdx((i) => i + 1);
      setTimeLeft(SECONDS_PER_Q);
      setFeedback(null);
    }
  };

  const shareScore = () => {
    const label = subjectFilter === 'all' ? 'Alle 5 Fächer' : SUBJECTS.find((s) => s.id === subjectFilter)?.short;
    const url = window.location.href.split('#')[0];
    const msg = `🔥 StudyFlow Klausur-Sprint (${label}): ${score} Punkte · ${correctCount}/${deck.length} richtig · Max-Combo ${bestCombo}×! Schaffst du mehr? 👉 ${url}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(msg).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  const q = deck[idx];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-400">
            <Zap className="w-4 h-4" /> Klausur-Sprint · Überlebensmodus
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            3 Herzen · 22 Sek./Frage · Combo-Multiplikator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Schnelle Klausur-Abfrage wie im Spiel: Speed-Bonus + bis zu 3× Combo-XP. Fordere deine Kommilitonen heraus!
          </p>
        </div>
        <div className="px-3.5 py-2 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
          <Trophy className="w-4 h-4" /> Bestscore: {highscores[subjectFilter] || 0} P.
        </div>
      </div>

      {phase === 'lobby' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Wähle dein Sprint-Gebiet</div>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <button
                onClick={() => setSubjectFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                  subjectFilter === 'all' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                🔥 Alle 5 Fächer ({allBlitzQuestions.length})
              </button>
              {SUBJECTS.map((s) => {
                const cnt = allBlitzQuestions.filter((x) => x.subjectId === s.id).length;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSubjectFilter(s.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                      subjectFilter === s.id ? 'text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                    style={subjectFilter === s.id ? { backgroundColor: s.color } : undefined}
                  >
                    {s.short} ({cnt})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-xs">
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="text-lg">❤️❤️❤️</div>
              <div className="font-bold text-white mt-1">3 Herzen</div>
              <div className="text-slate-400">3 Fehler = K.O.</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="text-lg">⏱️</div>
              <div className="font-bold text-white mt-1">22 Sek.</div>
              <div className="text-slate-400">Speed-Bonus</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="text-lg">🔥</div>
              <div className="font-bold text-white mt-1">Bis 3× XP</div>
              <div className="text-slate-400">Combo-Streak</div>
            </div>
          </div>

          <button
            onClick={startSprint}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 hover:opacity-95 text-white font-extrabold text-base shadow-xl shadow-rose-500/20 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white" /> Sprint starten ({Math.min(15, pool.length)} Fragen)
          </button>
        </div>
      )}

      {phase === 'playing' && q && (
        <div className="space-y-4">
          {/* HUD */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  className={`w-5 h-5 transition ${i < hearts ? 'text-rose-500 fill-rose-500' : 'text-slate-700'}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs font-extrabold">
              <span className="text-slate-400">Frage {idx + 1}/{deck.length}</span>
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${
                timeLeft <= 6 ? 'bg-rose-500/20 text-rose-300 animate-pulse' : 'bg-slate-800 text-slate-200'
              }`}>
                <Timer className="w-3.5 h-3.5" /> {timeLeft}s
              </span>
              {combo >= 2 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-300">
                  <Flame className="w-3.5 h-3.5" /> {combo}×
                </span>
              )}
              <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                {score} P.
              </span>
            </div>
          </div>

          {/* Timer Bar */}
          <div className="h-1.5 rounded-full bg-slate-900 overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 linear ${timeLeft <= 6 ? 'bg-rose-500' : 'bg-emerald-400'}`}
              style={{ width: `${(timeLeft / SECONDS_PER_Q) * 100}%` }}
            />
          </div>

          {/* Question Card */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-slate-950"
                style={{ backgroundColor: q.subjectColor }}
              >
                {q.subjectShort}
              </span>
              <span className="text-xs text-slate-400 truncate">{q.lessonTitle}</span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">{q.question}</h2>

            {q.type === 'mc' ? (
              <div className="space-y-2.5">
                {q.options.map((opt, i) => {
                  let cls = 'bg-slate-950 border-slate-800 hover:border-indigo-400 text-slate-200';
                  if (feedback) {
                    if (i === q.answer) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold';
                    else cls = 'bg-slate-950 border-slate-800 text-slate-500 opacity-70';
                  }
                  return (
                    <button
                      key={i}
                      disabled={!!feedback}
                      onClick={() => handleAnswer(i)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm transition cursor-pointer ${cls}`}
                    >
                      <span className="font-mono font-bold mr-2 text-slate-400">{String.fromCharCode(65 + i)})</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: '✅ Richtig / True', val: true },
                  { label: '❌ Falsch / False', val: false },
                ].map((btn) => {
                  let cls = 'bg-slate-950 border-slate-800 hover:border-indigo-400 text-white';
                  if (feedback) {
                    if (btn.val === q.answer) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-200';
                    else cls = 'bg-slate-950 border-slate-800 text-slate-500 opacity-60';
                  }
                  return (
                    <button
                      key={String(btn.val)}
                      disabled={!!feedback}
                      onClick={() => handleAnswer(btn.val)}
                      className={`p-4 rounded-2xl border font-bold text-sm cursor-pointer transition ${cls}`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            )}

            {feedback && (
              <div className={`p-4 rounded-2xl border space-y-2 ${
                feedback.ok ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-rose-500/10 border-rose-500/40'
              }`}>
                <div className="flex items-center justify-between gap-2">
                  <div className={`font-extrabold text-sm flex items-center gap-1.5 ${
                    feedback.ok ? 'text-emerald-300' : 'text-rose-300'
                  }`}>
                    {feedback.ok ? (
                      <><CheckCircle2 className="w-4 h-4" /> Volltreffer! +{feedback.pts} P. {feedback.mult > 1 ? `(${feedback.mult}× Combo!)` : ''}</>
                    ) : (
                      <><XCircle className="w-4 h-4" /> {feedback.timedOut ? 'Zeit abgelaufen!' : 'Daneben! −1 Herz ❤️'}</>
                    )}
                  </div>
                  <button
                    onClick={nextQuestion}
                    className="px-4 py-1.5 rounded-xl bg-white text-slate-950 font-extrabold text-xs cursor-pointer"
                  >
                    {feedback.dead || idx + 1 >= deck.length ? 'Ergebnis ansehen →' : 'Weiter →'}
                  </button>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{feedback.explanation}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'over' && (
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
            <Trophy className="w-8 h-8 text-amber-400" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {hearts > 0 ? 'Sprint überlebt! 🎉' : 'Alle Herzen aufgebraucht – stark gekämpft!'}
            </div>
            <h2 className="text-3xl font-extrabold text-white mt-1">{score} Punkte</h2>
            <p className="text-sm text-slate-400 mt-1">
              {correctCount} von {deck.length} richtig · Beste Serie: {bestCombo}× Combo · Highscore: {highscores[subjectFilter] || score} P.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              onClick={startSprint}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-extrabold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Nochmal sprinten
            </button>
            <button
              onClick={shareScore}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm cursor-pointer"
            >
              <Share2 className="w-4 h-4" /> {copied ? 'Challenge kopiert! ✅' : 'Kommilitonen herausfordern'}
            </button>
            <button
              onClick={() => setPhase('lobby')}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm cursor-pointer"
            >
              Fach wechseln
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
