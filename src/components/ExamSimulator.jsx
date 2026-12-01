import React, { useEffect, useMemo, useState } from 'react';
import {
  FileCheck2, Clock, Play, CheckCircle2, XCircle, Trophy, RotateCcw,
  Eye, EyeOff, Search, Pencil, Sparkles, HelpCircle, Printer
} from 'lucide-react';
import { MOCK_EXAMS, computeGermanGrade } from '../data/mockExams';
import { PRM_SEARCH_INDEX } from '../data';
import { playCorrect, playWrong, playLevelUp, triggerConfetti } from '../utils/soundFx';

// Exaktes OTH-Regensburg-Logo (schwarzes Rechteck mit weißer OTH-Geometrie wie auf der WP-Altklausur)
function OthOfficialHeader({ faculty = 'FAKULTÄT BETRIEBSWIRTSCHAFT' }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 pb-6">
      <div className="flex items-center gap-3.5">
        <div className="bg-black text-white px-3.5 py-2 flex items-center justify-center select-none">
          <svg width="78" height="32" viewBox="0 0 110 44" fill="none" aria-label="OTH Logo">
            {/* O */}
            <circle cx="22" cy="22" r="15" stroke="white" strokeWidth="2.4" />
            {/* T */}
            <line x1="44" y1="8" x2="70" y2="8" stroke="white" strokeWidth="2.4" />
            <line x1="57" y1="8" x2="57" y2="37" stroke="white" strokeWidth="2.4" />
            {/* H */}
            <line x1="79" y1="7" x2="79" y2="37" stroke="white" strokeWidth="2.4" />
            <line x1="101" y1="7" x2="101" y2="37" stroke="white" strokeWidth="2.4" />
            <line x1="79" y1="22" x2="101" y2="22" stroke="white" strokeWidth="2.4" />
          </svg>
        </div>
        <div className="text-[11px] font-semibold tracking-[0.06em] leading-[1.3] text-black uppercase">
          <div>OSTBAYERISCHE</div>
          <div>TECHNISCHE HOCHSCHULE</div>
          <div>REGENSBURG</div>
        </div>
      </div>
      <div className="text-[12px] font-medium tracking-[0.04em] text-black uppercase pt-0.5">
        {faculty}
      </div>
    </div>
  );
}

export default function ExamSimulator({ bionicMode = false, onAwardXp, onOpenGraphTrainer }) {
  const [selectedId, setSelectedId] = useState(MOCK_EXAMS[0].id);
  const [started, setStarted] = useState(false);
  const [timedMode, setTimedMode] = useState(true);
  const [secLeft, setSecLeft] = useState(3600);
  const [answers, setAnswers] = useState({});
  const [checkedTasks, setCheckedTasks] = useState({});
  const [rubricChecks, setRubricChecks] = useState({});
  const [showHint, setShowHint] = useState({});
  const [finished, setFinished] = useState(false);
  const [openBookQuery, setOpenBookQuery] = useState('');

  // Ausfüllbare Deckblatt-Felder (wie im echten OTH-WP-Dokument!)
  const [studentName, setStudentName] = useState('');
  const [studentFirstName, setStudentFirstName] = useState('');
  const [semesterGroup, setSemesterGroup] = useState('BW 7');
  const [matrikelNr, setMatrikelNr] = useState('');

  const exam = MOCK_EXAMS.find((e) => e.id === selectedId) || MOCK_EXAMS[0];
  const isEn = exam.lang === 'en';

  const startExam = (withTimer) => {
    setTimedMode(withTimer);
    setSecLeft(exam.durationMin * 60);
    setAnswers({});
    setCheckedTasks({});
    setRubricChecks({});
    setShowHint({});
    setFinished(false);
    setStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    setCheckedTasks((prev) => ({ ...prev, [task.id]: { revealed: !prev[task.id]?.revealed } }));
  };

  const toggleRubric = (taskId, idx) => {
    const key = `${taskId}-${idx}`;
    setRubricChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const submitExam = () => {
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // Offizielles OTH-Deckblatt (exakt im Design der WP-Altklausur Seite 1!)
  const renderCoverSheet = (interactiveInputs = false) => (
    <div className="oth-exam-page bg-white text-black rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-neutral-300 px-7 sm:px-14 py-9 sm:py-12 font-['Calibri','Segoe_UI','Helvetica_Neue',Arial,sans-serif] relative">
      <OthOfficialHeader faculty={exam.faculty} />

      {/* Offizielle 2-Spalten-Prüfungstabelle (exakt Seite 1 WP-Altklausur) */}
      <table className="w-full border-collapse border border-black text-[13px] sm:text-[14px] leading-snug">
        <tbody>
          <tr>
            <td className="w-1/2 border border-black p-2.5 align-top whitespace-pre-line font-normal">
              {exam.examTypeLabel}
            </td>
            <td className="w-1/2 border border-black p-2.5 align-top space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="shrink-0">{isEn ? 'Last Name:' : 'Name:'}</span>
                {interactiveInputs ? (
                  <input
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="_______________"
                    className="flex-1 min-w-0 bg-transparent border-b border-neutral-400 focus:border-black focus:outline-none text-[13px] px-1"
                  />
                ) : (
                  <span className="text-neutral-500">{studentName || ''}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="shrink-0">{isEn ? 'First Name:' : 'Vorname:'}</span>
                {interactiveInputs ? (
                  <input
                    value={studentFirstName}
                    onChange={(e) => setStudentFirstName(e.target.value)}
                    placeholder="_______________"
                    className="flex-1 min-w-0 bg-transparent border-b border-neutral-400 focus:border-black focus:outline-none text-[13px] px-1"
                  />
                ) : (
                  <span className="text-neutral-500">{studentFirstName || ''}</span>
                )}
              </div>
            </td>
          </tr>
          <tr>
            <td className="border border-black p-2.5 align-top">
              <div>{isEn ? 'Module:' : 'Modul:'}</div>
              <div className="font-semibold mt-0.5">{exam.moduleName}</div>
            </td>
            <td className="border border-black p-2.5 align-top space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="shrink-0">{isEn ? 'Semester Group:' : 'Semestergruppe:'}</span>
                {interactiveInputs ? (
                  <input
                    value={semesterGroup}
                    onChange={(e) => setSemesterGroup(e.target.value)}
                    className="flex-1 min-w-0 bg-transparent border-b border-neutral-400 focus:border-black focus:outline-none text-[13px] px-1"
                  />
                ) : (
                  <span>{semesterGroup}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="shrink-0">{isEn ? 'Student ID:' : 'Matrikelnummer:'}</span>
                {interactiveInputs ? (
                  <input
                    value={matrikelNr}
                    onChange={(e) => setMatrikelNr(e.target.value)}
                    placeholder="_______________"
                    className="flex-1 min-w-0 bg-transparent border-b border-neutral-400 focus:border-black focus:outline-none text-[13px] px-1 font-mono"
                  />
                ) : (
                  <span className="font-mono text-neutral-500">{matrikelNr || ''}</span>
                )}
              </div>
            </td>
          </tr>
          <tr>
            <td className="border border-black p-2.5 align-top">
              <div>{isEn ? 'Examiner:' : 'Aufgabensteller:'}</div>
              <div className="mt-0.5">{exam.prof}</div>
            </td>
            <td className="border border-black p-2.5 align-top">
              {exam.examFormat}
            </td>
          </tr>
          <tr>
            <td className="border border-black p-2.5 align-top space-y-3">
              <div>{isEn ? 'Exam Date:' : 'Prüfungstermin:'} {exam.examDate}</div>
              <div>
                {isEn ? 'Duration:' : 'Arbeitszeit:'}{' '}
                <strong className="font-semibold">{exam.durationMin} {isEn ? 'Minutes' : 'Minuten'}</strong>
              </div>
            </td>
            <td className="border border-black p-2.5 align-top">
              <div>{exam.hilfsmittelLabel}</div>
              <div className="mt-0.5">{exam.hilfsmittel}</div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Punkte: Soll / Ist / Note Box (exakt Seite 1 WP-Altklausur!) */}
      <table className="w-full border-collapse border border-black text-[13px] sm:text-[14px] mt-7">
        <tbody>
          <tr>
            <td className="w-1/3 border border-black p-2.5 align-bottom">
              <div>{isEn ? 'Points:' : 'Punkte:'}</div>
              <div className="mt-1">
                {isEn ? 'Max' : 'Soll'}&nbsp;&nbsp;&nbsp;&nbsp;<strong>{exam.totalPoints}</strong>
              </div>
            </td>
            <td className="w-1/3 border border-black p-2.5 align-bottom">
              <div className="flex items-baseline justify-between">
                <span>{isEn ? 'Achieved:' : 'Ist:'}</span>
                {(started || finished) && (
                  <strong className="text-[16px] font-bold text-[#0055cc] tabular-nums">
                    {earnedPoints} ({pct} %)
                  </strong>
                )}
              </div>
            </td>
            <td className="w-1/3 border border-black p-2.5 align-bottom">
              <div className="flex items-baseline justify-between">
                <span>{isEn ? 'Grade:' : 'Note:'}</span>
                {finished && (
                  <strong className="text-[18px] font-extrabold text-[#b91c1c] tabular-nums">
                    {gradeObj.grade}
                  </strong>
                )}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Offizielle Hinweise (nummeriert wie Seite 1!) */}
      <div className="mt-7 text-[13px] leading-[1.5] text-black space-y-2">
        <div className="font-bold">{isEn ? 'Instructions:' : 'Hinweise:'}</div>
        <ol className="list-decimal pl-6 space-y-1.5">
          {(exam.hinweise || []).map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ol>
        <div className="font-bold text-[15px] pt-3">
          {isEn ? 'Good luck!' : 'Viel Erfolg!'}
        </div>
      </div>

      {/* Seitenzahl rechts unten wie im Original */}
      <div className="text-right text-[13px] text-black pt-6 select-none">1</div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-slide-up">
      {/* Apple Glass Header & Subject Selector (ausgeblendet beim Drucken!) */}
      <div className="no-print space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a84ff]">
              <FileCheck2 className="w-4 h-4" /> OTH Regensburg · Offizielles Altklausur-Design für alle 5 Fächer
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f5f5f7] mt-1">
              Altklausuren im echten OTH-Prüfungsbogen-Look
            </h1>
            <p className="text-sm text-[#98989d] mt-1">
              Exaktes Deckblatt- &amp; Aufgabenblatt-Layout der WP-Altklausur – jedes Fach im authentischen Fragenformat deiner Professoren (inkl. PDF-Druck &amp; Note 1,0–5,0).
            </p>
          </div>
          {started && (
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.09] hover:bg-white/[0.16] border border-white/[0.12] text-xs font-semibold text-[#f5f5f7] cursor-pointer transition"
            >
              <Printer className="w-3.5 h-3.5" /> Als PDF / Drucken
            </button>
          )}
        </div>

        {/* 5-Fach-Klausur-Auswahl */}
        {!started && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {MOCK_EXAMS.map((ex) => {
              const active = ex.id === selectedId;
              return (
                <button
                  key={ex.id}
                  onClick={() => setSelectedId(ex.id)}
                  className={`p-3.5 rounded-[20px] border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                    active
                      ? 'bg-[#2c2c2e]/95 border-[#0a84ff] shadow-lg'
                      : 'apple-glass hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-black"
                      style={{ backgroundColor: ex.color }}
                    >
                      {ex.short}
                    </span>
                    <span className="text-[11px] tabular-nums text-[#98989d]">{ex.durationMin} Min</span>
                  </div>
                  <div>
                    <div className="font-semibold text-xs text-[#f5f5f7] leading-snug">{ex.moduleName}</div>
                    <div className="text-[10px] text-[#8e8e93] mt-0.5 tabular-nums">
                      {ex.totalPoints} P. · {ex.tasks.length} Aufgaben
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* PRE-START: LIVE PREVIEW OF OFFICIAL OTH EXAM COVER SHEET + START BUTTONS */}
      {!started && (
        <div className="space-y-5">
          {/* Action Launch Strip */}
          <div className="no-print p-4 rounded-[22px] apple-glass flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => startExam(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a84ff] hover:bg-[#409cff] text-white font-semibold text-xs sm:text-sm cursor-pointer shadow-[0_4px_16px_rgba(10,132,255,0.35)] transition"
              >
                <Play className="w-4 h-4 fill-white" /> Klausur mit {exam.durationMin}-Min-Timer starten
              </button>
              <button
                onClick={() => startExam(false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#f5f5f7] font-semibold text-xs sm:text-sm cursor-pointer transition"
              >
                Ohne Zeitdruck üben
              </button>
            </div>
            <span className="text-xs text-[#98989d]">{exam.modeTag}</span>
          </div>

          {/* Authentic OTH Deckblatt Preview */}
          {renderCoverSheet(true)}
        </div>
      )}

      {/* ACTIVE EXAM MODE: FLOATING TOOLBAR + OFFICIAL DIN-A4 COVER SHEET + PAGE-BY-PAGE EXAM SHEETS */}
      {started && (
        <div className="space-y-6">
          {/* Sticky Floating Apple Glass Control Bar */}
          <div className="no-print sticky top-2 z-20 p-3.5 rounded-full bg-[#1c1c1e]/92 backdrop-blur-2xl border border-white/[0.12] shadow-2xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 pl-1">
              <span
                className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-black"
                style={{ backgroundColor: exam.color }}
              >
                {exam.short}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#f5f5f7] truncate">
                {exam.moduleName}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              {timedMode && (
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full tabular-nums font-semibold ${
                    secLeft < 300
                      ? 'bg-[#ff375f]/20 text-[#ff375f] animate-pulse'
                      : 'bg-white/[0.08] text-[#f5f5f7]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" /> {fmtClock(secLeft)}
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-[#ff9f0a]/15 text-[#ffd60a] tabular-nums font-semibold">
                {earnedPoints} / {exam.totalPoints} P. ({pct} %)
              </span>
              {!finished ? (
                <button
                  onClick={submitExam}
                  className="px-4 py-1.5 rounded-full bg-[#30d158] hover:bg-[#34c759] text-black font-semibold cursor-pointer transition"
                >
                  Abgeben &amp; Note berechnen
                </button>
              ) : (
                <button
                  onClick={() => setStarted(false)}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/[0.1] hover:bg-white/[0.18] text-white font-semibold cursor-pointer transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Andere Klausur
                </button>
              )}
            </div>
          </div>

          {/* Open-Book Search Helper (PRM only!) */}
          {exam.openBook && (
            <div className="no-print p-4 rounded-[22px] apple-glass border border-[#30d158]/35 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#30d158]">
                <Search className="w-4 h-4" /> PRM Open-Book Schnellsuche (CIP-Pool Training)
              </div>
              <input
                value={openBookQuery}
                onChange={(e) => setOpenBookQuery(e.target.value)}
                placeholder="Begriff eintippen (z. B. ADKAR, Gemino, Earned Value, NPV, Scrum)…"
                className="w-full px-4 py-2 rounded-full bg-black/50 border border-white/[0.12] text-xs text-white focus:outline-none focus:border-[#30d158]"
              />
              {openBookHits.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {openBookHits.map((h) => (
                    <div key={h.term} className="p-2.5 rounded-xl bg-black/45 border border-white/[0.08] text-xs">
                      <span className="font-semibold text-[#30d158]">{h.term}</span>{' '}
                      <span className="text-[#8e8e93]">({h.topic}):</span>{' '}
                      <span className="text-[#e5e5ea]">{h.rule}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Final Grade Banner (Apple Glass above Cover Sheet) */}
          {finished && (
            <div className="no-print p-6 rounded-[26px] apple-glass border border-[#30d158]/45 text-center space-y-2.5 animate-slide-up">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#30d158]/20 text-[#30d158] text-xs font-semibold">
                <Trophy className="w-4 h-4" /> Klausur-Auswertung (+120 XP)
              </div>
              <div className="text-4xl font-semibold tracking-[-0.03em] text-white tabular-nums">
                Note {gradeObj.grade}
              </div>
              <div className="text-sm font-medium text-[#30d158]">{gradeObj.label}</div>
              <div className="text-xs text-[#98989d] max-w-xl mx-auto">
                {earnedPoints} von {exam.totalPoints} Punkten ({pct} %) – Note und Ist-Punkte sind oben direkt im offiziellen OTH-Deckblatt eingetragen. Hake unten im Erwartungshorizont alle getroffenen Punkte ab, um live nachzujustieren.
              </div>
            </div>
          )}

          {/* PAGE 1: OFFICIAL OTH DECKBLATT (with live filled Ist-Punkte & Note!) */}
          {renderCoverSheet(true)}

          {/* PAGES 2..N: AUTHENTIC DIN-A4 EXAM TASK SHEETS (EXACT WP ALTKLAUSUR PAPER DESIGN!) */}
          {exam.tasks.map((task, idx) => {
            const state = checkedTasks[task.id];
            const wordCount =
              task.type === 'open' && answers[task.id]
                ? String(answers[task.id]).trim().split(/\s+/).filter(Boolean).length
                : 0;
            const pageNum = idx + 2;

            return (
              <div
                key={task.id}
                className="oth-exam-page bg-white text-black rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-neutral-300 px-7 sm:px-14 py-9 sm:py-12 font-['Calibri','Segoe_UI','Helvetica_Neue',Arial,sans-serif] space-y-5 relative"
              >
                {/* Optional Part Divider (e.g., IUF Teil A Leffers / Teil B Wörz) */}
                {task.sectionBanner && (
                  <div className="border-y-2 border-black py-2 text-[13px] font-bold tracking-[0.04em] uppercase text-black mb-4">
                    {task.sectionBanner}
                  </div>
                )}

                {/* Task Heading (exakt wie WP-Altklausur: "Aufgabe 1 (15 Punkte)") */}
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-[17px] sm:text-[18px] font-bold text-black">
                      {task.title}{' '}
                      <span className="font-normal">
                        ({task.points} {isEn ? 'Points' : 'Punkte'})
                      </span>
                    </h2>
                    {task.subtitle && (
                      <div className="text-[12px] text-neutral-600 mt-0.5">{task.subtitle}</div>
                    )}
                  </div>
                  <span className="no-print text-[11px] font-mono px-2.5 py-0.5 rounded bg-neutral-100 border border-neutral-300 text-neutral-700">
                    {task.type === 'open'
                      ? isEn ? 'Essay / Case' : 'Offene Aufgabe'
                      : task.type === 'calc'
                      ? isEn ? 'Calculation' : 'Rechenaufgabe'
                      : task.type === 'tf'
                      ? 'True / False'
                      : 'Multiple Choice'}
                  </span>
                </div>

                {/* Intro / Indented Newspaper or Case Quote (exakt wie WP-Altklausur Seite 2–4!) */}
                {task.intro && (
                  <p className="text-[14px] leading-[1.6] text-black">{task.intro}</p>
                )}

                {task.quote && (
                  <blockquote className="ml-5 sm:ml-10 mr-2 sm:mr-6 pl-4 border-l-2 border-neutral-400 text-[14px] leading-[1.62] text-black">
                    {task.quote}
                  </blockquote>
                )}

                {/* Sub-questions a), b), c) (exakt wie WP-Altklausur Seite 5!) */}
                {task.subQuestions && task.subQuestions.length > 0 && (
                  <div className="space-y-2.5 pl-4 text-[14px] leading-[1.58] text-black">
                    {task.subQuestions.map((sq, sqIdx) => (
                      <p key={sqIdx}>{sq}</p>
                    ))}
                  </div>
                )}

                {/* Main Prompt */}
                <p className="text-[14px] leading-[1.6] text-black whitespace-pre-line">
                  {task.prompt}
                </p>

                {task.wordGuide && (
                  <div className="text-[13px] text-black -mt-2">
                    ({isEn ? 'Guideline' : 'Richtwert'}: {task.wordGuide})
                  </div>
                )}

                {/* Optional Graph Trainer Callout for WP */}
                {task.graphRef && onOpenGraphTrainer && (
                  <div className="no-print flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded border border-neutral-300 bg-neutral-50 text-xs text-neutral-800">
                    <span>
                      ✏️ <strong>Pflicht-Grafik:</strong> {task.graphRef}
                    </span>
                    <button
                      onClick={onOpenGraphTrainer}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded bg-black text-white font-semibold text-[11px] cursor-pointer hover:bg-neutral-800"
                    >
                      <Pencil className="w-3 h-3" /> Im WP Zeichen-Trainer zeichnen
                    </button>
                  </div>
                )}

                {/* Official Underlined "Antwort:" / "Answer:" Heading */}
                <div className="pt-2">
                  <div className="font-bold underline text-[14px] text-black mb-3">
                    {isEn ? 'Answer:' : 'Antwort:'}
                  </div>

                  {/* FORMAT 1: OPEN ESSAY / CASE (WP, IUF, CC) */}
                  {task.type === 'open' && (
                    <div className="space-y-3">
                      <textarea
                        rows={task.subQuestions ? 9 : 7}
                        value={answers[task.id] || ''}
                        onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                        placeholder={
                          task.subQuestions
                            ? 'a) ...\n\nb) ...'
                            : isEn
                            ? 'Write your structured English exam answer here...'
                            : 'Schreibe hier deine strukturierte Klausurantwort in vollständigen Sätzen...'
                        }
                        className="w-full p-3.5 rounded-[4px] bg-[#fcfcfa] border border-neutral-400 focus:border-black focus:outline-none text-[14px] leading-[1.65] text-black placeholder-neutral-400"
                      />
                      <div className="no-print flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-neutral-600 font-mono">
                          {wordCount} {isEn ? 'words' : 'Wörter'}
                          {task.wordGuide ? ` (${isEn ? 'Guideline' : 'Richtwert'}: ${task.wordGuide})` : ''}
                        </span>
                        <button
                          onClick={() => revealOpenTask(task)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black hover:bg-neutral-800 text-white font-semibold cursor-pointer transition"
                        >
                          {state?.revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {state?.revealed
                            ? isEn ? 'Hide Grading Rubric' : 'Erwartungshorizont ausblenden'
                            : isEn ? 'Show Model Answer & Rubric' : 'Musterlösung & Punkteraster aufdecken'}
                        </button>
                      </div>

                      {state?.revealed && (
                        <div className="no-print p-4 rounded-lg bg-neutral-50 border border-neutral-300 space-y-3 animate-slide-up">
                          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                            {isEn
                              ? 'Official Grading Rubric (check off each point you covered):'
                              : 'Offizieller Erwartungshorizont (hake ab, was du getroffen hast):'}
                          </div>
                          <div className="space-y-1.5">
                            {task.rubric.map((r, rIdx) => {
                              const checked = !!rubricChecks[`${task.id}-${rIdx}`];
                              return (
                                <label
                                  key={rIdx}
                                  className={`flex items-start justify-between gap-3 p-2.5 rounded border text-xs cursor-pointer transition ${
                                    checked
                                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium'
                                      : 'bg-white border-neutral-300 text-neutral-800'
                                  }`}
                                >
                                  <span className="flex items-start gap-2">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleRubric(task.id, rIdx)}
                                      className="mt-0.5 accent-emerald-700"
                                    />
                                    <span>{r.label}</span>
                                  </span>
                                  <span className="font-mono font-bold text-neutral-900 shrink-0">
                                    +{r.pts} P.
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                          <div className="p-3.5 rounded bg-white border border-neutral-300 text-xs text-neutral-900 leading-relaxed">
                            <div className="font-bold text-black mb-1 flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-amber-600" />{' '}
                              {isEn ? 'Model Answer (1.0 Standard):' : 'Musterantwort (1,0-Niveau):'}
                            </div>
                            {task.modelAnswer}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* FORMAT 2: CALCULATION BOX (WP, IUF, PRM, UPS) */}
                  {task.type === 'calc' && (
                    <div className="space-y-3">
                      <div className="p-4 rounded-[4px] bg-[#fcfcfa] border border-neutral-400 space-y-3">
                        <div className="text-xs text-neutral-600">
                          {isEn ? 'Enter your final calculated value:' : 'Endergebnis eintragen (Rechenweg optional als Notiz):'}
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <input
                            type="text"
                            value={answers[task.id] || ''}
                            onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                            placeholder={isEn ? `Result in ${task.unit}…` : `Ergebnis in ${task.unit}…`}
                            className="px-3.5 py-2 rounded-[4px] bg-white border border-black text-sm text-black font-mono w-56 focus:outline-none focus:ring-2 focus:ring-black/20"
                          />
                          <span className="text-sm font-mono font-semibold text-black">{task.unit}</span>
                          <button
                            onClick={() => checkAutoTask(task)}
                            className="no-print px-4 py-2 rounded-full bg-black hover:bg-neutral-800 text-white font-semibold text-xs cursor-pointer transition"
                          >
                            {isEn ? 'Check' : 'Prüfen'}
                          </button>
                          {task.hint && (
                            <button
                              onClick={() => setShowHint((p) => ({ ...p, [task.id]: !p[task.id] }))}
                              className="no-print inline-flex items-center gap-1 px-3 py-2 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-900 text-xs font-medium cursor-pointer"
                            >
                              <HelpCircle className="w-3.5 h-3.5" /> {isEn ? 'Hint' : 'Hinweis'}
                            </button>
                          )}
                        </div>
                      </div>

                      {showHint[task.id] && (
                        <div className="no-print text-xs text-amber-950 bg-amber-50 border border-amber-300 p-3 rounded">
                          💡 {task.hint}
                        </div>
                      )}

                      {state?.revealed && (
                        <div
                          className={`no-print p-4 rounded border space-y-1.5 text-xs ${
                            state.ok
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                              : 'bg-rose-50 border-rose-500 text-rose-950'
                          }`}
                        >
                          <div className="font-bold flex items-center gap-1.5">
                            {state.ok ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-rose-700" />}
                            {state.ok
                              ? `${isEn ? 'Correct!' : 'Richtig!'} +${task.points} ${isEn ? 'Points' : 'Punkte'}`
                              : `${isEn ? 'Correct result:' : 'Korrektes Ergebnis:'} ${task.answer} ${task.unit}`}
                          </div>
                          {task.steps?.map((st, sIdx) => (
                            <div key={sIdx} className="font-mono text-neutral-900">• {st}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* FORMAT 3: MULTIPLE CHOICE / TRUE-FALSE (PRM, UPS Belbin) */}
                  {(task.type === 'mc' || task.type === 'tf') && (
                    <div className="space-y-2.5">
                      {task.type === 'mc' ? (
                        <div className="space-y-2">
                          {task.options.map((opt, oIdx) => {
                            const letter = String.fromCharCode(97 + oIdx); // a, b, c, d
                            const picked = answers[task.id] === oIdx;
                            let cls = picked
                              ? 'bg-neutral-900 text-white border-black font-medium'
                              : 'bg-[#fcfcfa] border-neutral-400 text-black hover:bg-neutral-100';
                            if (state?.revealed) {
                              if (oIdx === task.answer)
                                cls = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                              else if (picked)
                                cls = 'bg-rose-50 border-rose-600 text-rose-950';
                            }
                            return (
                              <button
                                key={oIdx}
                                onClick={() => setAnswers((p) => ({ ...p, [task.id]: oIdx }))}
                                className={`w-full text-left p-3 rounded-[4px] border text-[13.5px] transition cursor-pointer flex items-start gap-2.5 ${cls}`}
                              >
                                <span className="font-mono font-bold shrink-0">[{picked ? '×' : ' '}] {letter})</span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-3 max-w-md">
                          {[
                            { label: isEn ? 'TRUE' : 'RICHTIG', val: true },
                            { label: isEn ? 'FALSE' : 'FALSCH', val: false },
                          ].map((b) => {
                            const picked = answers[task.id] === b.val;
                            let cls = picked
                              ? 'bg-neutral-900 text-white border-black'
                              : 'bg-[#fcfcfa] border-neutral-400 text-black hover:bg-neutral-100';
                            if (state?.revealed) {
                              if (b.val === task.answer)
                                cls = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                              else if (picked)
                                cls = 'bg-rose-50 border-rose-600 text-rose-950';
                            }
                            return (
                              <button
                                key={String(b.val)}
                                onClick={() => setAnswers((p) => ({ ...p, [task.id]: b.val }))}
                                className={`p-3 rounded-[4px] border font-bold text-xs cursor-pointer transition ${cls}`}
                              >
                                [{picked ? '×' : ' '}] {b.label}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {!state?.revealed ? (
                        <button
                          onClick={() => checkAutoTask(task)}
                          className="no-print mt-2 px-4 py-2 rounded-full bg-black hover:bg-neutral-800 text-white font-semibold text-xs cursor-pointer transition"
                        >
                          {isEn ? 'Check Answer' : 'Antwort prüfen'}
                        </button>
                      ) : (
                        <div className="no-print p-3.5 rounded bg-neutral-50 border border-neutral-300 text-xs text-neutral-900">
                          <strong className={state.ok ? 'text-emerald-800' : 'text-rose-800'}>
                            {state.ok ? `+${task.points} P. · ` : '0 P. · '}
                          </strong>
                          {task.explanation}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Seitenzahl rechts unten (exakt wie WP-Altklausur Seiten 2, 3, 4, 5!) */}
                <div className="text-right text-[13px] text-black pt-6 select-none">{pageNum}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
