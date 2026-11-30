import React, { useEffect, useMemo, useState } from 'react';
import {
  FileCheck2, Clock, Play, CheckCircle2, XCircle, Trophy, RotateCcw,
  Eye, EyeOff, Search, Pencil, Sparkles, HelpCircle
} from 'lucide-react';
import { MOCK_EXAMS, computeGermanGrade } from '../data/mockExams';
import { PRM_SEARCH_INDEX } from '../data';
import BionicText from './BionicText';
import { playCorrect, playWrong, playLevelUp, triggerConfetti } from '../utils/soundFx';

export default function ExamSimulator({ bionicMode = false, onAwardXp, onOpenGraphTrainer }) {
  const [selectedId, setSelectedId] = useState(MOCK_EXAMS[0].id);
  const [started, setStarted] = useState(false);
  const [timedMode, setTimedMode] = useState(true);
  const [secLeft, setSecLeft] = useState(3600);
  const [answers, setAnswers] = useState({}); // taskId -> string | number | boolean
  const [checkedTasks, setCheckedTasks] = useState({}); // taskId -> { ok, pts, revealed }
  const [rubricChecks, setRubricChecks] = useState({}); // `${taskId}-${idx}` -> bool
  const [showHint, setShowHint] = useState({});
  const [finished, setFinished] = useState(false);
  const [openBookQuery, setOpenBookQuery] = useState('');

  const exam = MOCK_EXAMS.find((e) => e.id === selectedId) || MOCK_EXAMS[0];

  const startExam = (withTimer) => {
    setTimedMode(withTimer);
    setSecLeft(exam.durationMin * 60);
    setAnswers({});
    setCheckedTasks({});
    setRubricChecks({});
    setShowHint({});
    setFinished(false);
    setStarted(true);
  };

  useEffect(() => {
    if (!started || !timedMode || finished) return;
    const id = setInterval(() => {
      setSecLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [started, timedMode, finished]);

  const earnedPoints = useMemo(() => {
    let sum = 0;
    for (const t of exam.tasks) {
      if (t.type === 'open') {
        t.rubric.forEach((r, idx) => {
          if (rubricChecks[`${t.id}-${idx}`]) sum += r.pts;
        });
      } else if (checkedTasks[t.id]) {
        sum += checkedTasks[t.id].pts || 0;
      }
    }
    return sum;
  }, [exam, rubricChecks, checkedTasks]);

  const checkAutoTask = (task) => {
    const raw = answers[task.id];
    if (raw === undefined || raw === '') return;
    let ok = false;
    if (task.type === 'calc') {
      const cleaned = String(raw).replace(',', '.').replace(/[^0-9.-]/g, '');
      const num = parseFloat(cleaned);
      if (Number.isNaN(num)) return;
      ok = Math.abs(num - task.answer) <= (task.tolerance ?? 0.5);
    } else if (task.type === 'mc' || task.type === 'tf') {
      ok = raw === task.answer;
    }
    setCheckedTasks((prev) => ({ ...prev, [task.id]: { ok, pts: ok ? task.points : 0, revealed: true } }));
    if (ok) playCorrect(2);
    else playWrong();
  };

  const revealOpenTask = (task) => {
    setCheckedTasks((prev) => ({ ...prev, [task.id]: { revealed: true } }));
  };

  const toggleRubric = (taskId, idx) => {
    const key = `${taskId}-${idx}`;
    setRubricChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const submitExam = () => {
    // Auto-check any unsubmitted calc/mc/tf tasks
    const nextChecked = { ...checkedTasks };
    for (const t of exam.tasks) {
      if (t.type === 'open') {
        nextChecked[t.id] = { revealed: true };
      } else if (!nextChecked[t.id] && answers[t.id] !== undefined && answers[t.id] !== '') {
        let ok = false;
        if (t.type === 'calc') {
          const num = parseFloat(String(answers[t.id]).replace(',', '.').replace(/[^0-9.-]/g, ''));
          ok = !Number.isNaN(num) && Math.abs(num - t.answer) <= (t.tolerance ?? 0.5);
        } else {
          ok = answers[t.id] === t.answer;
        }
        nextChecked[t.id] = { ok, pts: ok ? t.points : 0, revealed: true };
      }
    }
    setCheckedTasks(nextChecked);
    setFinished(true);
    playLevelUp();
    triggerConfetti();
    if (onAwardXp) onAwardXp(120);
  };

  const fmtClock = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const openBookHits = useMemo(() => {
    const q = openBookQuery.trim().toLowerCase();
    if (!q) return [];
    return PRM_SEARCH_INDEX.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.rule.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [openBookQuery]);

  const pct = Math.round((earnedPoints / exam.totalPoints) * 100);
  const gradeObj = computeGermanGrade(pct);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <FileCheck2 className="w-4 h-4" /> Altklausur-Simulator · Alle 5 Fächer im Prof-Stil
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Realistische Probe-Klausuren mit OTH-Notenrechner (1,0–5,0)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Genau im Format deiner Professoren: Ruddies-Zeitungszitate, Leffers/Wörz-Erwartungshorizont, PRM Open-Book, CC Englisch &amp; UPS 5-Block-Rechnen.
          </p>
        </div>
      </div>

      {/* Exam Picker */}
      {!started && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {MOCK_EXAMS.map((ex) => {
              const active = ex.id === selectedId;
              return (
                <button
                  key={ex.id}
                  onClick={() => setSelectedId(ex.id)}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                    active
                      ? 'bg-slate-800 border-white/35 shadow-lg'
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-slate-950"
                      style={{ backgroundColor: ex.color }}
                    >
                      {ex.short}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">{ex.durationMin} Min</span>
                  </div>
                  <div>
                    <div className="font-bold text-xs text-white leading-snug">{ex.title.replace('Altklausur-Simulation: ', '')}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{ex.totalPoints} Punkte · {ex.tasks.length} Aufgaben</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Exam Briefing */}
          <div className="p-6 sm:p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-xs font-extrabold px-3 py-1 rounded-full text-slate-950"
                style={{ backgroundColor: exam.color }}
              >
                {exam.short} · {exam.modeTag}
              </span>
              <span className="text-xs font-mono text-slate-400">
                ⏱️ {exam.durationMin} Minuten · 🎯 {exam.totalPoints} Punkte
              </span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">{exam.title}</h2>
              <div className="text-xs text-slate-400 mt-0.5">{exam.prof}</div>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                <BionicText text={exam.instructions} enabled={bionicMode} />
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Enthaltene Aufgaben</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {exam.tasks.map((t, i) => (
                  <div key={t.id} className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs flex items-center justify-between gap-2">
                    <span className="text-slate-200 truncate">{i + 1}. {t.title}</span>
                    <span className="font-mono font-bold text-amber-300 shrink-0">{t.points} P.</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => startExam(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-extrabold text-sm text-slate-950 cursor-pointer shadow-lg hover:opacity-95"
                style={{ backgroundColor: exam.color }}
              >
                <Play className="w-4 h-4 fill-slate-950" /> Klausur mit {exam.durationMin}-Min-Timer starten
              </button>
              <button
                onClick={() => startExam(false)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm cursor-pointer"
              >
                🧠 Entspannt ohne Zeitdruck üben (ADHD-freundlich)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE EXAM */}
      {started && (
        <div className="space-y-5">
          {/* Sticky Exam Control Bar */}
          <div className="sticky top-2 z-20 p-3.5 rounded-2xl bg-slate-900/95 backdrop-blur border border-slate-700 shadow-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-slate-950"
                style={{ backgroundColor: exam.color }}
              >
                {exam.short}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white truncate">{exam.title.replace('Altklausur-Simulation: ', '')}</span>
            </div>

            <div className="flex items-center gap-2.5 text-xs">
              {timedMode && (
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono font-bold ${
                  secLeft < 300 ? 'bg-rose-500/20 text-rose-300 animate-pulse' : 'bg-slate-800 text-slate-200'
                }`}>
                  <Clock className="w-3.5 h-3.5" /> {fmtClock(secLeft)}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 font-mono font-bold">
                {earnedPoints} / {exam.totalPoints} P. ({pct} %)
              </span>
              {!finished ? (
                <button
                  onClick={submitExam}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold cursor-pointer"
                >
                  Abgeben &amp; Note berechnen
                </button>
              ) : (
                <button
                  onClick={() => setStarted(false)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Andere Klausur
                </button>
              )}
            </div>
          </div>

          {/* Open-Book Search Helper (PRM only!) */}
          {exam.openBook && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <Search className="w-4 h-4" /> PRM Open-Book Schnellsuche (CIP-Pool Training)
              </div>
              <input
                value={openBookQuery}
                onChange={(e) => setOpenBookQuery(e.target.value)}
                placeholder="Begriff eintippen (z. B. ADKAR, Gemino, Earned Value, NPV, Scrum)…"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400"
              />
              {openBookHits.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {openBookHits.map((h) => (
                    <div key={h.term} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="font-bold text-emerald-300">{h.term}</span>{' '}
                      <span className="text-slate-500">({h.topic}):</span>{' '}
                      <span className="text-slate-200">{h.rule}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Final Grade Banner */}
          {finished && (
            <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-emerald-500/50 text-center space-y-3 animate-slide-up">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold">
                <Trophy className="w-4 h-4" /> Klausur-Auswertung (+120 XP)
              </div>
              <div className="text-4xl font-extrabold text-white">Note {gradeObj.grade}</div>
              <div className="text-sm font-semibold text-emerald-300">{gradeObj.label}</div>
              <div className="text-xs text-slate-400">
                {earnedPoints} von {exam.totalPoints} Punkten ({pct} %) — hake unten bei offenen Aufgaben alle erreichten Erwartungshorizont-Punkte ab, um deine Note live zu aktualisieren!
              </div>
            </div>
          )}

          {/* Exam Tasks */}
          <div className="space-y-5">
            {exam.tasks.map((task, idx) => {
              const state = checkedTasks[task.id];
              const wordCount =
                task.type === 'open' && answers[task.id]
                  ? String(answers[task.id]).trim().split(/\s+/).filter(Boolean).length
                  : 0;

              return (
                <div key={task.id} className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-slate-800 text-white">
                        {task.title}
                      </span>
                      {task.wordGuide && (
                        <span className="text-[11px] text-slate-400">Richtwert: {task.wordGuide}</span>
                      )}
                    </div>
                    <span className="text-xs font-mono font-extrabold text-amber-300">{task.points} Punkte</span>
                  </div>

                  <p className="text-sm text-slate-100 leading-relaxed whitespace-pre-line">
                    <BionicText text={task.prompt} enabled={bionicMode} />
                  </p>

                  {task.graphRef && onOpenGraphTrainer && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                      <span>✏️ Pflicht-Grafik dazu: <strong>{task.graphRef}</strong></span>
                      <button
                        onClick={onOpenGraphTrainer}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Im Zeichen-Trainer üben
                      </button>
                    </div>
                  )}

                  {/* OPEN ESSAY / CASE */}
                  {task.type === 'open' && (
                    <div className="space-y-3">
                      <textarea
                        rows={5}
                        value={answers[task.id] || ''}
                        onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                        placeholder="Schreibe hier deine Stichpunkte oder ausformulierte Klausurantwort…"
                        className="w-full p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 font-mono">{wordCount} Wörter</span>
                        <button
                          onClick={() => revealOpenTask(task)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold cursor-pointer"
                        >
                          {state?.revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {state?.revealed ? 'Erwartungshorizont sichtbar' : 'Musterlösung & Punkteraster aufdecken'}
                        </button>
                      </div>

                      {state?.revealed && (
                        <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/35 space-y-3 animate-slide-up">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                            Offizieller Erwartungshorizont (hake ab, was du getroffen hast):
                          </div>
                          <div className="space-y-1.5">
                            {task.rubric.map((r, rIdx) => {
                              const checked = !!rubricChecks[`${task.id}-${rIdx}`];
                              return (
                                <label
                                  key={rIdx}
                                  className={`flex items-start justify-between gap-3 p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                                    checked
                                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-100'
                                      : 'bg-slate-900 border-slate-800 text-slate-300'
                                  }`}
                                >
                                  <span className="flex items-start gap-2">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleRubric(task.id, rIdx)}
                                      className="mt-0.5 accent-emerald-500"
                                    />
                                    <span>{r.label}</span>
                                  </span>
                                  <span className="font-mono font-bold text-amber-300 shrink-0">+{r.pts} P.</span>
                                </label>
                              );
                            })}
                          </div>
                          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                            <div className="font-bold text-indigo-300 mb-1 flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5" /> Musterantwort (1,0-Niveau):
                            </div>
                            <BionicText text={task.modelAnswer} enabled={bionicMode} />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* CALC TASK */}
                  {task.type === 'calc' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={answers[task.id] || ''}
                          onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                          placeholder={`Ergebnis in ${task.unit}…`}
                          className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white font-mono w-56 focus:outline-none focus:border-cyan-400"
                        />
                        <span className="text-xs font-mono text-slate-400">{task.unit}</span>
                        <button
                          onClick={() => checkAutoTask(task)}
                          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs cursor-pointer"
                        >
                          Prüfen
                        </button>
                        {task.hint && (
                          <button
                            onClick={() => setShowHint((p) => ({ ...p, [task.id]: !p[task.id] }))}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs cursor-pointer"
                          >
                            <HelpCircle className="w-3.5 h-3.5" /> Hinweis
                          </button>
                        )}
                      </div>
                      {showHint[task.id] && (
                        <div className="text-xs text-amber-200 bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl">
                          💡 {task.hint}
                        </div>
                      )}
                      {state?.revealed && (
                        <div className={`p-4 rounded-2xl border space-y-1.5 text-xs ${
                          state.ok ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-rose-500/10 border-rose-500/40'
                        }`}>
                          <div className={`font-extrabold flex items-center gap-1.5 ${state.ok ? 'text-emerald-300' : 'text-rose-300'}`}>
                            {state.ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                            {state.ok ? `Richtig! +${task.points} Punkte` : `Korrektes Ergebnis: ${task.answer} ${task.unit}`}
                          </div>
                          {task.steps?.map((st, sIdx) => (
                            <div key={sIdx} className="text-slate-200 font-mono">• {st}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* MC / TF TASK */}
                  {(task.type === 'mc' || task.type === 'tf') && (
                    <div className="space-y-2.5">
                      {task.type === 'mc' ? (
                        task.options.map((opt, oIdx) => {
                          const picked = answers[task.id] === oIdx;
                          let cls = picked
                            ? 'bg-indigo-600/25 border-indigo-400 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600';
                          if (state?.revealed) {
                            if (oIdx === task.answer) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold';
                            else if (picked) cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                          }
                          return (
                            <button
                              key={oIdx}
                              onClick={() => setAnswers((p) => ({ ...p, [task.id]: oIdx }))}
                              className={`w-full text-left p-3 rounded-xl border text-xs transition cursor-pointer ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })
                      ) : (
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { label: '✅ True / Richtig', val: true },
                            { label: '❌ False / Falsch', val: false },
                          ].map((b) => {
                            const picked = answers[task.id] === b.val;
                            let cls = picked
                              ? 'bg-indigo-600/25 border-indigo-400 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-300';
                            if (state?.revealed) {
                              if (b.val === task.answer) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                              else if (picked) cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                            }
                            return (
                              <button
                                key={String(b.val)}
                                onClick={() => setAnswers((p) => ({ ...p, [task.id]: b.val }))}
                                className={`p-3 rounded-xl border font-bold text-xs cursor-pointer ${cls}`}
                              >
                                {b.label}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {!state?.revealed ? (
                        <button
                          onClick={() => checkAutoTask(task)}
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer"
                        >
                          Antwort prüfen
                        </button>
                      ) : (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                          <strong className={state.ok ? 'text-emerald-300' : 'text-rose-300'}>
                            {state.ok ? `+${task.points} P. · ` : '0 P. · '}
                          </strong>
                          {task.explanation}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
