import React, { useEffect, useMemo, useState } from 'react';
import {
  FileCheck2, Clock, Play, CheckCircle2, XCircle, Trophy, RotateCcw,
  Eye, EyeOff, Search, Pencil, Sparkles, HelpCircle, Printer,
  Flag, Bell, BookOpen, Monitor, FileText, ChevronDown, ListChecks,
  Bold, Italic, Underline, List, ListOrdered, AlignLeft, AlignCenter,
  AlignRight, Undo2, Redo2, Calculator, Link2, CheckSquare
} from 'lucide-react';
import { MOCK_EXAMS, computeGermanGrade } from '../data/mockExams';
import { PRM_SEARCH_INDEX } from '../data';
import { playCorrect, playWrong, playLevelUp, triggerConfetti } from '../utils/soundFx';

// Exaktes OTH-Regensburg-Logo (schwarzes Rechteck mit weißer OTH-Geometrie)
function OthLogoBox({ compact = false }) {
  return (
    <div
      className={`bg-black text-white flex items-center justify-center select-none ${
        compact ? 'px-2.5 py-1.5' : 'px-3.5 py-2'
      }`}
    >
      <svg
        width={compact ? '56' : '78'}
        height={compact ? '22' : '32'}
        viewBox="0 0 110 44"
        fill="none"
        aria-label="OTH Logo"
      >
        <circle cx="22" cy="22" r="15" stroke="white" strokeWidth="2.4" />
        <line x1="44" y1="8" x2="70" y2="8" stroke="white" strokeWidth="2.4" />
        <line x1="57" y1="8" x2="57" y2="37" stroke="white" strokeWidth="2.4" />
        <line x1="79" y1="7" x2="79" y2="37" stroke="white" strokeWidth="2.4" />
        <line x1="101" y1="7" x2="101" y2="37" stroke="white" strokeWidth="2.4" />
        <line x1="79" y1="22" x2="101" y2="22" stroke="white" strokeWidth="2.4" />
      </svg>
    </div>
  );
}

// Offizieller Papier-Briefkopf (exakt WP-Altklausur Seite 1)
function OthOfficialHeader({ faculty = 'FAKULTÄT BETRIEBSWIRTSCHAFT' }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 pb-6">
      <div className="flex items-center gap-3.5">
        <OthLogoBox />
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

// Exakte OTH-Regensburg Moodle/ELO Prüfungsserver-Topbar (assessment.oth-regensburg.de)
function OthMoodleTopBar({ studentLabel, studentInitials }) {
  return (
    <div className="bg-white border-b border-[#dee2e6] px-4 sm:px-6 h-14 flex items-center justify-between gap-4 text-[#212529] font-['Segoe_UI',-apple-system,BlinkMacSystemFont,Roboto,Arial,sans-serif]">
      <div className="flex items-center gap-6 min-w-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <OthLogoBox compact />
          <span className="text-[15px] tracking-[0.14em] font-normal text-black uppercase">
            REGENSBURG
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-5 text-[13px] text-[#343a40]">
          <span className="hover:text-[#0f6cbf] cursor-default">Dashboard</span>
          <span className="font-medium text-black border-b-2 border-[#0f6cbf] py-4">
            Meine Prüfungen
          </span>
          <span className="hover:text-[#0f6cbf] cursor-default text-[#6c757d]">
            Kursbeantragung (Lehrende)
          </span>
        </nav>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <div className="relative text-[#495057]">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-[2px] bg-[#ca3120] text-white text-[9px] font-bold flex items-center justify-center">
            1
          </span>
        </div>
        <div
          title={studentLabel}
          className="flex items-center gap-1 cursor-default"
        >
          <span className="w-8 h-8 rounded-full bg-[#e9ecef] text-[#343a40] text-[11px] font-semibold flex items-center justify-center uppercase">
            {studentInitials}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-[#6c757d]" />
        </div>
      </div>
    </div>
  );
}

function countWords(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export default function ExamSimulator({
  bionicMode = false,
  onAwardXp,
  onOpenGraphTrainer,
  account = null,
}) {
  const [selectedId, setSelectedId] = useState(MOCK_EXAMS[0].id);
  const [started, setStarted] = useState(false);
  const [timedMode, setTimedMode] = useState(true);
  const [secLeft, setSecLeft] = useState(3600);
  const [answers, setAnswers] = useState({});
  const [checkedTasks, setCheckedTasks] = useState({});
  const [rubricChecks, setRubricChecks] = useState({});
  const [showHint, setShowHint] = useState({});
  const [finished, setFinished] = useState(false);

  // Moodle / Digital Exam State
  const [moodlePage, setMoodlePage] = useState(0);
  const [flaggedTasks, setFlaggedTasks] = useState({});
  const [hideMoodleTimer, setHideMoodleTimer] = useState(false);
  const [openBookOpen, setOpenBookOpen] = useState(false);
  const [openBookQuery, setOpenBookQuery] = useState('');
  const [moodleReviewAll, setMoodleReviewAll] = useState(false);

  // Ausfüllbare Papier-Deckblatt-Felder (wie im echten OTH-WP-Dokument)
  const [studentName, setStudentName] = useState('');
  const [studentFirstName, setStudentFirstName] = useState('');
  const [semesterGroup, setSemesterGroup] = useState('BW 7');
  const [matrikelNr, setMatrikelNr] = useState('');

  const exam = MOCK_EXAMS.find((e) => e.id === selectedId) || MOCK_EXAMS[0];
  const isEn = exam.lang === 'en';
  const isDigital = exam.deliveryFormat === 'digital-moodle';

  // Dynamischer Studierenden-Name für Moodle (niemals hardcodiert!)
  const studentDisplayName = useMemo(() => {
    const raw = (account?.displayName || account?.username || '').trim();
    if (raw) return raw;
    const typed = `${studentFirstName} ${studentName}`.trim();
    return typed || 'Studierende/r';
  }, [account, studentFirstName, studentName]);

  const studentInitials = useMemo(() => {
    const parts = studentDisplayName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return studentDisplayName.slice(0, 2).toUpperCase() || 'ST';
  }, [studentDisplayName]);

  const startExam = (withTimer) => {
    setTimedMode(withTimer);
    setSecLeft(exam.durationMin * 60);
    setAnswers({});
    setCheckedTasks({});
    setRubricChecks({});
    setShowHint({});
    setFlaggedTasks({});
    setMoodlePage(0);
    setMoodleReviewAll(false);
    setHideMoodleTimer(false);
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

  const evaluateTfMatrix = (task, matrixAns = {}) => {
    const total = task.statements.length;
    const ptsPerRow = task.points / total;
    let correctRows = 0;
    task.statements.forEach((st, idx) => {
      if (matrixAns[idx] === st.answer) correctRows += 1;
    });
    const earned = Math.round(correctRows * ptsPerRow * 10) / 10;
    return {
      ok: correctRows === total,
      correctRows,
      totalRows: total,
      pts: earned,
      revealed: true,
    };
  };

  const earnedPoints = useMemo(() => {
    let sum = 0;
    for (const t of exam.tasks) {
      if (t.type === 'open' || t.type === 'moodle-essay') {
        (t.rubric || []).forEach((r, idx) => {
          if (rubricChecks[`${t.id}-${idx}`]) sum += r.pts;
        });
      } else if (checkedTasks[t.id]) {
        sum += checkedTasks[t.id].pts || 0;
      }
    }
    return Math.round(sum * 10) / 10;
  }, [exam, rubricChecks, checkedTasks]);

  const isTaskAnswered = (task) => {
    const val = answers[task.id];
    if (task.type === 'tf-matrix') {
      if (!val || typeof val !== 'object') return false;
      return Object.keys(val).length > 0;
    }
    if (task.type === 'open' || task.type === 'moodle-essay') {
      return String(val || '').trim().length > 0;
    }
    return val !== undefined && val !== '';
  };

  const checkAutoTask = (task) => {
    const raw = answers[task.id];
    if (task.type === 'tf-matrix') {
      const res = evaluateTfMatrix(task, raw || {});
      setCheckedTasks((prev) => ({ ...prev, [task.id]: res }));
      if (res.ok) playCorrect(2);
      else playWrong();
      return;
    }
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
    setCheckedTasks((prev) => ({
      ...prev,
      [task.id]: { ok, pts: ok ? task.points : 0, revealed: true },
    }));
    if (ok) playCorrect(2);
    else playWrong();
  };

  const revealOpenTask = (task) => {
    setCheckedTasks((prev) => ({
      ...prev,
      [task.id]: { revealed: !prev[task.id]?.revealed },
    }));
  };

  const toggleRubric = (taskId, idx) => {
    const key = `${taskId}-${idx}`;
    setRubricChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleFlag = (taskId) => {
    setFlaggedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const submitExam = () => {
    const nextChecked = { ...checkedTasks };
    for (const t of exam.tasks) {
      if (t.type === 'open' || t.type === 'moodle-essay') {
        nextChecked[t.id] = { revealed: true };
      } else if (t.type === 'tf-matrix') {
        nextChecked[t.id] = evaluateTfMatrix(t, answers[t.id] || {});
      } else if (!nextChecked[t.id] && answers[t.id] !== undefined && answers[t.id] !== '') {
        let ok = false;
        if (t.type === 'calc') {
          const num = parseFloat(String(answers[t.id]).replace(',', '.').replace(/[^0-9.-]/g, ''));
          ok = !Number.isNaN(num) && Math.abs(num - t.answer) <= (t.tolerance ?? 0.5);
        } else {
          ok = answers[t.id] === t.answer;
        }
        nextChecked[t.id] = { ok, pts: ok ? t.points : 0, revealed: true };
      } else if (!nextChecked[t.id]) {
        nextChecked[t.id] = { ok: false, pts: 0, revealed: true };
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

  const fmtMoodleClock = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const openBookHits = useMemo(() => {
    const q = openBookQuery.trim().toLowerCase();
    if (!q) return PRM_SEARCH_INDEX;
    return PRM_SEARCH_INDEX.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.rule.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
    );
  }, [openBookQuery]);

  const pct = Math.round((earnedPoints / exam.totalPoints) * 100);
  const gradeObj = computeGermanGrade(pct);

  const insertSnippet = (taskId, snippet) => {
    setAnswers((prev) => {
      const cur = prev[taskId] || '';
      return { ...prev, [taskId]: cur ? `${cur}${snippet}` : snippet.trimStart() };
    });
  };

  const printFullExam = () => {
    if (!started) {
      startExam(false);
      setTimeout(() => window.print(), 220);
    } else {
      window.print();
    }
  };

  // ============================================================================
  // 1. PAPIER-KLAUSUR: OFFIZIELLES OTH-DECKBLATT (WP, IUF, CC, UPS)
  // ============================================================================
  const renderCoverSheet = (interactiveInputs = false) => (
    <div className="oth-exam-page bg-white text-black rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-neutral-300 px-7 sm:px-14 py-9 sm:py-12 font-['Calibri','Segoe_UI','Helvetica_Neue',Arial,sans-serif] relative">
      <OthOfficialHeader faculty={exam.faculty} />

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
                  <span className="text-neutral-600">{studentName || ''}</span>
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
                  <span className="text-neutral-600">{studentFirstName || ''}</span>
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
                  <span className="font-mono text-neutral-600">{matrikelNr || ''}</span>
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
              <div>
                {isEn ? 'Exam Date:' : 'Prüfungstermin:'} {exam.examDate}
              </div>
              <div>
                {isEn ? 'Duration:' : 'Arbeitszeit:'}{' '}
                <strong className="font-semibold">
                  {exam.durationMin} {isEn ? 'Minutes' : 'Minuten'}
                </strong>
              </div>
            </td>
            <td className="border border-black p-2.5 align-top">
              <div>{exam.hilfsmittelLabel}</div>
              <div className="mt-0.5">{exam.hilfsmittel}</div>
            </td>
          </tr>
        </tbody>
      </table>

      <table className="w-full border-collapse border border-black text-[13px] sm:text-[14px] mt-7">
        <tbody>
          <tr>
            <td className="w-1/3 border border-black p-2.5 align-bottom">
              <div>{isEn ? 'Points:' : 'Punkte:'}</div>
              <div className="mt-1">
                {isEn ? 'Max' : 'Soll'}&nbsp;&nbsp;&nbsp;&nbsp;
                <strong>{exam.totalPoints}</strong>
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

      <div className="text-right text-[13px] text-black pt-6 select-none">1</div>
    </div>
  );

  // ============================================================================
  // 2. DIGITALE ELO / MOODLE PRÜFUNG (PRM — EXAKT NACH MOCK EXAM #1 SCREENSHOTS!)
  // ============================================================================
  const renderMoodlePreStart = () => (
    <div className="rounded-[10px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-[#dee2e6] bg-white text-[#212529] font-['Segoe_UI',-apple-system,BlinkMacSystemFont,Roboto,Arial,sans-serif]">
      <OthMoodleTopBar studentLabel={studentDisplayName} studentInitials={studentInitials} />

      <div className="p-6 sm:p-10 max-w-4xl mx-auto space-y-6">
        <div className="text-[12px] text-[#0f6cbf] flex flex-wrap items-center gap-1.5">
          <span>{exam.moodleCourse}</span>
          <span className="text-[#6c757d]">/</span>
          <span>{exam.moodleSection}</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[6px] bg-[#e83e8c]/10 border border-[#e83e8c]/40 flex items-center justify-center text-[#e83e8c] shrink-0">
            <ListChecks className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1d2125]">
              {exam.moodleTitle}
            </h2>
            <p className="text-[13px] text-[#495057]">
              {exam.prof} · assessment.oth-regensburg.de (CIP-Pool · Open Book)
            </p>
          </div>
        </div>

        <div className="rounded-[6px] bg-[#e7f3f5] border border-[#b8dce2] p-5 text-[13.5px] leading-relaxed space-y-2.5">
          <div className="font-bold text-[#0c4a6e] flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Prüfungsbedingungen (ELO / CIP-Pool · Open Book)
          </div>
          <ul className="list-disc pl-5 space-y-1 text-[#212529]">
            {exam.hinweise.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
          <div className="p-3.5 rounded-[4px] bg-[#f8f9fa] border border-[#dee2e6]">
            <div className="text-[#6c757d] text-[11px] uppercase font-semibold">Zeitbegrenzung</div>
            <div className="font-bold text-[#212529] mt-0.5">1 Stunde 30 Minuten</div>
          </div>
          <div className="p-3.5 rounded-[4px] bg-[#f8f9fa] border border-[#dee2e6]">
            <div className="text-[#6c757d] text-[11px] uppercase font-semibold">Umfang &amp; Bewertung</div>
            <div className="font-bold text-[#212529] mt-0.5">
              {exam.tasks.length} Fragen · {exam.totalPoints},0 Punkte
            </div>
          </div>
          <div className="p-3.5 rounded-[4px] bg-[#f8f9fa] border border-[#dee2e6]">
            <div className="text-[#6c757d] text-[11px] uppercase font-semibold">Hilfsmittel (CIP-Pool)</div>
            <div className="font-bold text-[#0f6cbf] mt-0.5">Open Book (PDF-Suche aktiv)</div>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => startExam(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#0f6cbf] hover:bg-[#0c5aa0] text-white font-semibold text-[14px] cursor-pointer transition shadow-sm"
          >
            <Play className="w-4 h-4 fill-white" /> Test jetzt durchführen (90 Min)
          </button>
          <button
            onClick={() => startExam(false)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#ced4da] hover:bg-[#adb5bd] text-[#212529] font-medium text-[13.5px] cursor-pointer transition"
          >
            {isEn ? 'Practice Without Timer' : 'Ohne Zeitbegrenzung üben'}
          </button>
          <button
            type="button"
            onClick={printFullExam}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-sky-600 hover:bg-sky-700 text-white font-semibold text-[13.5px] cursor-pointer transition shadow-sm"
          >
            <Printer className="w-4 h-4" /> {isEn ? 'Print Exam / PDF' : 'Klausur ausdrucken / PDF'}
          </button>
        </div>
      </div>
    </div>
  );

  // Einzelne Moodle-Frage rendern (exakt Screenshots 1–4!)
  const renderMoodleQuestionBlock = (task, idx) => {
    const res = checkedTasks[task.id];
    const answered = isTaskAnswered(task);
    const flagged = !!flaggedTasks[task.id];
    const essayWords = task.type === 'moodle-essay' ? countWords(answers[task.id]) : 0;
    const overWordLimit = task.maxWords && essayWords > task.maxWords;

    const taskEarnedPts =
      task.type === 'moodle-essay'
        ? (task.rubric || []).reduce((acc, r, rIdx) => acc + (rubricChecks[`${task.id}-${rIdx}`] ? r.pts : 0), 0)
        : res?.pts ?? 0;

    return (
      <div key={task.id} className="oth-exam-page flex flex-col sm:flex-row items-start gap-4">
        {/* Linke Moodle-Frage-Infobox (Frage X / Status / Punkte / Flagge) */}
        <div className="w-full sm:w-[136px] shrink-0 bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-3 text-[12px] text-[#212529] space-y-2 leading-snug">
          <div className="text-[14px]">
            Frage <strong className="font-bold text-[16px]">{idx + 1}</strong>
          </div>
          <div className={answered ? 'text-[#212529]' : 'text-[#6c757d]'}>
            {finished || res?.revealed
              ? task.type === 'moodle-essay'
                ? `Selbstbewertet: ${taskEarnedPts.toFixed(1).replace('.', ',')} / ${task.points},0`
                : `Erreicht: ${taskEarnedPts.toFixed(1).replace('.', ',')} von ${task.points},0`
              : answered
              ? 'Antwort gespeichert'
              : 'Bisher nicht beantwortet'}
          </div>
          <div className="text-[#495057]">
            Erreichbare Punkte: {task.points},0
          </div>
          <button
            type="button"
            onClick={() => toggleFlag(task.id)}
            className={`no-print inline-flex items-center gap-1 text-[12px] cursor-pointer hover:underline ${
              flagged ? 'text-[#ca3120] font-semibold' : 'text-[#0f6cbf]'
            }`}
          >
            <Flag className={`w-3.5 h-3.5 ${flagged ? 'fill-[#ca3120]' : ''}`} />
            {flagged ? 'Markiert' : 'Frage markieren'}
          </button>
        </div>

        {/* Mittlere hellblaue Moodle-Fragebox (#e7f3f5) */}
        <div className="flex-1 min-w-0 w-full space-y-3">
          <div className="bg-[#e7f3f5] rounded-[4px] p-5 text-[#212529] text-[14px] leading-relaxed space-y-3.5">
            {/* Titel + Herkunfts-Hinweis */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-[15px] text-[#1d2125]">{task.title}</div>
              {task.originTag && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-white/80 text-[#0c4a6e] border border-[#b8dce2]">
                  {task.originTag}
                </span>
              )}
            </div>

            {task.quote && (
              <p className="italic text-[#1d2125]">{task.quote}</p>
            )}

            {task.intro && <p className="text-[#212529]">{task.intro}</p>}

            {task.situation && (
              <p className="text-[#212529]">
                <strong className="font-bold">Situation:</strong> {task.situation}
              </p>
            )}

            {task.task && (
              <p className="text-[#212529]">
                <strong className="font-bold">Task:</strong> {task.task}
              </p>
            )}

            {task.prompt && (
              <p className="text-[#212529] whitespace-pre-line">{task.prompt}</p>
            )}

            {/* === FRAGETYP A: TRUE / FALSE MATRIX (EXAKT SCREENSHOT 1 & 4) === */}
            {task.type === 'tf-matrix' && (
              <div className="pt-1 overflow-x-auto">
                <table className="w-full border-collapse text-[13.5px]">
                  <thead>
                    <tr>
                      <th className="w-16 text-center pb-2 font-bold text-[#212529]">True</th>
                      <th className="w-16 text-center pb-2 font-bold text-[#212529]">False</th>
                      <th className="pb-2 text-left" />
                    </tr>
                  </thead>
                  <tbody>
                    {task.statements.map((st, sIdx) => {
                      const chosen = answers[task.id]?.[sIdx];
                      const showEval = !!res?.revealed;
                      const rowCorrect = chosen === st.answer;
                      return (
                        <React.Fragment key={sIdx}>
                          <tr
                            className={
                              sIdx % 2 === 0
                                ? 'bg-[#d8e6e9]/75'
                                : 'bg-white'
                            }
                          >
                            <td className="py-3 px-2 text-center align-middle">
                              <input
                                type="radio"
                                name={`${task.id}-row-${sIdx}`}
                                checked={chosen === true}
                                onChange={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [task.id]: { ...(prev[task.id] || {}), [sIdx]: true },
                                  }))
                                }
                                className="w-4 h-4 accent-[#0f6cbf] cursor-pointer"
                                aria-label={`Statement ${sIdx + 1} True`}
                              />
                            </td>
                            <td className="py-3 px-2 text-center align-middle">
                              <input
                                type="radio"
                                name={`${task.id}-row-${sIdx}`}
                                checked={chosen === false}
                                onChange={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [task.id]: { ...(prev[task.id] || {}), [sIdx]: false },
                                  }))
                                }
                                className="w-4 h-4 accent-[#0f6cbf] cursor-pointer"
                                aria-label={`Statement ${sIdx + 1} False`}
                              />
                            </td>
                            <td className="py-3 px-3 align-middle text-[#1d2125]">
                              <div className="flex items-start justify-between gap-2">
                                <span>{st.text}</span>
                                {showEval && (
                                  <span
                                    className={`shrink-0 inline-flex items-center gap-1 text-[11.5px] font-bold px-2 py-0.5 rounded ${
                                      rowCorrect
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-rose-100 text-rose-800'
                                    }`}
                                  >
                                    {rowCorrect ? (
                                      <>
                                        <CheckCircle2 className="w-3.5 h-3.5" /> +1,0
                                      </>
                                    ) : (
                                      <>
                                        <XCircle className="w-3.5 h-3.5" /> 0,0 ({st.answer ? 'True' : 'False'})
                                      </>
                                    )}
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                          {showEval && (
                            <tr className="bg-[#fff9db] border-b border-[#ffe8a1]">
                              <td colSpan={3} className="px-4 py-2 text-[12px] text-[#664d03]">
                                <strong>Begründung:</strong> {st.explanation}
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>

                {!finished && (
                  <div className="no-print pt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => checkAutoTask(task)}
                      className="px-3.5 py-1.5 rounded-[4px] bg-[#0f6cbf] hover:bg-[#0c5aa0] text-white text-[12.5px] font-medium cursor-pointer transition"
                    >
                      Aussagen jetzt prüfen
                    </button>
                    {res?.revealed && (
                      <span className="text-[12.5px] font-bold text-[#0c4a6e]">
                        {res.correctRows} / {res.totalRows} Aussagen korrekt ({res.pts.toFixed(1).replace('.', ',')} / {task.points},0 P.)
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* === FRAGETYP B: MOODLE TINYMCE FREITEXT-EDITOR (EXAKT SCREENSHOT 2 & 3) === */}
            {task.type === 'moodle-essay' && (
              <div className="space-y-3">
                <div className="bg-white border border-[#ced4da] rounded-[4px] overflow-hidden shadow-xs">
                  {/* TinyMCE Menüleiste */}
                  <div className="flex flex-wrap items-center gap-3.5 px-3 py-1.5 border-b border-[#e9ecef] text-[12px] text-[#495057] select-none bg-[#fdfdfd]">
                    <span>Bearbeiten</span>
                    <span>Ansicht</span>
                    <span>Einfügen</span>
                    <span>Format</span>
                    <span>Werkzeuge</span>
                    <span>Tabelle</span>
                    <span>Hilfe</span>
                  </div>
                  {/* TinyMCE Icon-Toolbar */}
                  <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 border-b border-[#e9ecef] text-[#495057] bg-[#fdfdfd]">
                    <button
                      type="button"
                      title="Satzbaustein: According to..."
                      onClick={() => insertSnippet(task.id, 'According to ..., the case shows "..." which indicates ... Therefore, ')}
                      className="no-print px-2 py-1 rounded hover:bg-[#e9ecef] text-[11px] font-medium text-[#0f6cbf] cursor-pointer"
                    >
                      + Jaritz-Satzbaustein
                    </button>
                    <span className="w-px h-4 bg-[#dee2e6] mx-1" />
                    <button
                      type="button"
                      title="Zitat-Zeichen einfügen"
                      onClick={() => insertSnippet(task.id, ' “”')}
                      className="no-print p-1 rounded hover:bg-[#e9ecef] cursor-pointer"
                    >
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Kursiv / Hervorhebung"
                      onClick={() => insertSnippet(task.id, ' — ')}
                      className="no-print p-1 rounded hover:bg-[#e9ecef] cursor-pointer"
                    >
                      <Italic className="w-3.5 h-3.5" />
                    </button>
                    <span className="p-1 text-[#adb5bd]"><Underline className="w-3.5 h-3.5" /></span>
                    <span className="w-px h-4 bg-[#dee2e6] mx-0.5" />
                    <span className="p-1 text-[#adb5bd]"><Undo2 className="w-3.5 h-3.5" /></span>
                    <span className="p-1 text-[#adb5bd]"><Redo2 className="w-3.5 h-3.5" /></span>
                    <span className="w-px h-4 bg-[#dee2e6] mx-0.5" />
                    <span className="p-1 text-[#adb5bd]"><AlignLeft className="w-3.5 h-3.5" /></span>
                    <span className="p-1 text-[#adb5bd]"><AlignCenter className="w-3.5 h-3.5" /></span>
                    <span className="p-1 text-[#adb5bd]"><AlignRight className="w-3.5 h-3.5" /></span>
                    <span className="w-px h-4 bg-[#dee2e6] mx-0.5" />
                    <button
                      type="button"
                      title="Aufzählungspunkt einfügen"
                      onClick={() => insertSnippet(task.id, '\n- ')}
                      className="no-print p-1 rounded hover:bg-[#e9ecef] cursor-pointer"
                    >
                      <List className="w-3.5 h-3.5" />
                    </button>
                    <span className="p-1 text-[#adb5bd]"><ListOrdered className="w-3.5 h-3.5" /></span>
                    <span className="p-1 text-[#adb5bd]"><Link2 className="w-3.5 h-3.5" /></span>
                    <span className="p-1 text-[#adb5bd]"><Calculator className="w-3.5 h-3.5" /></span>
                  </div>
                  {/* TinyMCE Editor-Textfeld */}
                  <textarea
                    rows={7}
                    value={answers[task.id] || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                    placeholder="Write your English answer here (Model → Case Quote → Zone/Level → Concrete Action → Reasoning)..."
                    className="w-full p-3.5 text-[14px] text-[#212529] bg-white focus:outline-none leading-relaxed resize-y"
                  />
                  {/* TinyMCE Statusleiste mit Live-Wörterzähler */}
                  <div className="border-t border-[#e9ecef] px-3 py-1 flex items-center justify-between text-[11px] bg-[#fdfdfd]">
                    <span className="text-[#6c757d] font-mono">p</span>
                    <span className={overWordLimit ? 'text-[#ca3120] font-bold' : 'text-[#6c757d]'}>
                      {essayWords} Wörter
                      {task.maxWords ? ` (Limit: max. ${task.maxWords} Wörter!)` : task.wordGuide ? ` · Richtwert: ${task.wordGuide}` : ''}
                    </span>
                  </div>
                </div>

                <div className="no-print flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => revealOpenTask(task)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white hover:bg-[#f1f3f5] border border-[#ced4da] text-[#212529] text-[12.5px] font-medium cursor-pointer"
                  >
                    {res?.revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {res?.revealed ? 'Musterlösung ausblenden' : 'Musterlösung & Punkte-Bausteine prüfen'}
                  </button>
                </div>

                {/* Gelbe Moodle-Feedbackbox für Musterlösung + Selbstbewertung */}
                {res?.revealed && (
                  <div className="rounded-[4px] bg-[#fff3cd] border border-[#ffe69c] p-4 space-y-3 text-[13px] text-[#664d03]">
                    <div>
                      <div className="font-bold uppercase text-[11px] tracking-wider mb-1">
                        Musterantwort (Prof. Dr. Jaritz · English)
                      </div>
                      <p className="whitespace-pre-line leading-relaxed text-[#212529]">
                        {task.modelAnswer}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#ffe69c] space-y-1.5">
                      <div className="font-bold text-[12px]">
                        Bewertungsschema (1 Baustein = 1 Punkt — hake deine Treffer ab):
                      </div>
                      {task.rubric.map((r, rIdx) => {
                        const checked = !!rubricChecks[`${task.id}-${rIdx}`];
                        return (
                          <button
                            key={rIdx}
                            type="button"
                            onClick={() => toggleRubric(task.id, rIdx)}
                            className={`w-full text-left px-3 py-2 rounded-[4px] border text-[12.5px] flex items-center justify-between gap-2 cursor-pointer transition ${
                              checked
                                ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium'
                                : 'bg-white border-[#dee2e6] text-[#212529] hover:border-[#0f6cbf]'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <CheckSquare
                                className={`w-4 h-4 shrink-0 ${
                                  checked ? 'text-emerald-700' : 'text-[#adb5bd]'
                                }`}
                              />
                              <span>{r.label}</span>
                            </span>
                            <span className="font-bold tabular-nums shrink-0">+{r.pts},0 P.</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* === FRAGETYP C: MOODLE RECHENAUFGABE (VELOCITY, EVM, NPV) === */}
            {task.type === 'calc' && (
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[13.5px] font-semibold text-[#212529]">Antwort:</span>
                  <div className="flex items-center bg-white border border-[#ced4da] rounded-[4px] overflow-hidden focus-within:border-[#0f6cbf] focus-within:ring-2 focus-within:ring-[#0f6cbf]/20">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={answers[task.id] || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                      placeholder="Zahl eingeben..."
                      className="w-36 px-3 py-1.5 text-[14px] font-mono text-[#212529] focus:outline-none"
                    />
                    <span className="px-2.5 py-1.5 text-[12.5px] font-semibold text-[#495057] bg-[#f8f9fa] border-l border-[#dee2e6]">
                      {task.unit}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => checkAutoTask(task)}
                    className="no-print px-3.5 py-1.5 rounded-[4px] bg-[#0f6cbf] hover:bg-[#0c5aa0] text-white text-[12.5px] font-medium cursor-pointer"
                  >
                    Prüfen
                  </button>
                  {task.hint && (
                    <button
                      type="button"
                      onClick={() => setShowHint((p) => ({ ...p, [task.id]: !p[task.id] }))}
                      className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-white hover:bg-[#f1f3f5] border border-[#ced4da] text-[#495057] text-[12px] cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" /> Formel-Hinweis
                    </button>
                  )}
                </div>

                {showHint[task.id] && (
                  <div className="text-[12.5px] text-[#0c4a6e] bg-white/90 border border-[#b8dce2] rounded-[4px] px-3 py-2">
                    <strong>Formel-Hinweis:</strong> {task.hint}
                  </div>
                )}

                {res?.revealed && (
                  <div
                    className={`rounded-[4px] p-3.5 border text-[13px] space-y-1 ${
                      res.ok
                        ? 'bg-[#d1e7dd] border-[#badbcc] text-[#0f5132]'
                        : 'bg-[#f8d7da] border-[#f5c2c7] text-[#842029]'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      {res.ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {res.ok
                        ? `Korrekt! (+${task.points},0 Punkte)`
                        : `Erwartetes Ergebnis: ${task.answer} ${task.unit} (0,0 / ${task.points},0 Punkte)`}
                    </div>
                    {task.steps?.map((st, sIdx) => (
                      <div key={sIdx} className="text-[12.5px] pl-5 text-[#212529]">
                        • {st}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Vollständige aktive Moodle-Prüfungsoberfläche (3-Spalten-Layout exakt wie Screenshots!)
  const renderMoodleActiveExam = () => {
    const currentTask = exam.tasks[moodlePage] || exam.tasks[0];

    return (
      <div className="rounded-[10px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-[#dee2e6] bg-white text-[#212529] font-['Segoe_UI',-apple-system,BlinkMacSystemFont,Roboto,Arial,sans-serif]">
        {/* OTH REGENSBURG Moodle Topbar */}
        <OthMoodleTopBar studentLabel={studentDisplayName} studentInitials={studentInitials} />

        {/* 2-Spalten Hauptcontainer: Links/Mitte = Prüfungsbereich, Rechts = Test-Navigation */}
        <div className="flex flex-col lg:flex-row min-h-[680px]">
          {/* Hauptbereich */}
          <div className="flex-1 min-w-0 p-5 sm:p-8 space-y-5 bg-white">
            {/* Breadcrumb + Titel */}
            <div className="space-y-2.5">
              <div className="text-[12px] text-[#0f6cbf] flex flex-wrap items-center gap-1.5">
                <span>{exam.moodleCourse}</span>
                <span className="text-[#6c757d]">/</span>
                <span>{exam.moodleSection}</span>
                <span className="text-[#6c757d]">/</span>
                <span className="text-[#212529]">{exam.moodleTitle}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[4px] bg-[#e83e8c]/10 border border-[#e83e8c]/40 flex items-center justify-center text-[#e83e8c] shrink-0">
                    <ListChecks className="w-4 h-4" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1d2125]">
                    {exam.moodleTitle}
                  </h2>
                </div>

                {/* Open-Book PDF-Suche Toggle (CIP-Pool!) + Print */}
                <div className="no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={printFullExam}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-sky-600 hover:bg-sky-700 text-white text-[12.5px] font-semibold cursor-pointer transition shadow-sm"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    {isEn ? 'Print Exam / PDF' : 'Klausur drucken'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenBookOpen((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[12.5px] font-semibold border cursor-pointer transition ${
                      openBookOpen
                        ? 'bg-[#0f6cbf] text-white border-[#0f6cbf]'
                        : 'bg-[#e7f3f5] text-[#0c4a6e] border-[#b8dce2] hover:bg-[#d8ebef]'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Open-Book Nachschlagewerk {openBookOpen ? 'schließen' : '(PDF-Suche)'}
                  </button>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStarted(false)}
                  className="px-3.5 py-1.5 rounded-[4px] bg-[#ced4da] hover:bg-[#adb5bd] text-[#212529] text-[13px] cursor-pointer transition"
                >
                  Zurück
                </button>

                {/* Exakter rot-umrandeter Moodle-Countdown + Verbergen-Button */}
                {timedMode && !finished && (
                  <div className="flex items-center gap-1.5 ml-auto">
                    {!hideMoodleTimer && (
                      <div
                        className={`px-3 py-1.5 border bg-white text-[13px] tabular-nums rounded-[2px] ${
                          secLeft < 300
                            ? 'border-[#ca3120] text-[#ca3120] font-bold animate-pulse'
                            : 'border-[#c94a4a] text-[#212529]'
                        }`}
                      >
                        Verbleibende Zeit {fmtMoodleClock(secLeft)}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setHideMoodleTimer((v) => !v)}
                      className="px-3 py-1.5 rounded-[4px] bg-[#ced4da] hover:bg-[#adb5bd] text-[#212529] text-[13px] cursor-pointer"
                    >
                      {hideMoodleTimer ? 'Zeit anzeigen' : 'Verbergen'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Integriertes Open-Book CIP-Pool Nachschlagewerk (aufklappbar!) */}
            {openBookOpen && (
              <div className="no-print rounded-[6px] border border-[#0f6cbf]/30 bg-[#f8fbff] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[12.5px] font-bold text-[#0c4a6e] flex items-center gap-1.5">
                    <Search className="w-4 h-4 text-[#0f6cbf]" />
                    CIP-Pool Open-Book PDF-Suche (Scrum Guide 2020, Stacey, Agile Tree, Kanban, ADKAR, EVM, NPV, Design Thinking)
                  </div>
                  <span className="text-[11px] text-[#6c757d]">{openBookHits.length} Einträge</span>
                </div>
                <input
                  type="text"
                  value={openBookQuery}
                  onChange={(e) => setOpenBookQuery(e.target.value)}
                  placeholder="⌘F Stichwort suchen (z. B. Simplicity, Agile Tree, ADKAR, EVM, Abduction, Cancel)..."
                  className="w-full px-3 py-2 rounded-[4px] bg-white border border-[#ced4da] text-[13px] text-[#212529] focus:outline-none focus:border-[#0f6cbf]"
                />
                <div className="max-h-56 overflow-y-auto divide-y divide-[#dee2e6] bg-white border border-[#dee2e6] rounded-[4px]">
                  {openBookHits.map((h) => (
                    <div key={h.term} className="px-3 py-2 text-[12.5px]">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-[#0f6cbf]">{h.term}</strong>
                        <span className="text-[11px] text-[#6c757d]">{h.topic}</span>
                      </div>
                      <p className="text-[#212529] mt-0.5 leading-snug">{h.rule}</p>
                    </div>
                  ))}
                  {openBookHits.length === 0 && (
                    <div className="p-3 text-[12.5px] text-[#6c757d]">
                      Kein Treffer — probiere z. B. „Scrum“, „Stacey“, „ADKAR“, „EVM“ oder „Design“.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Auswertungs-Banner nach Versuch abschließen */}
            {finished && (
              <div className="rounded-[6px] border border-[#dee2e6] bg-[#f8f9fa] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#e7f3f5] border-b border-[#b8dce2] flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-[14px] text-[#0c4a6e] flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-[#0f6cbf]" />
                    Überprüfung des Versuchs · Endnote {gradeObj.grade} ({gradeObj.label})
                  </div>
                  <div className="no-print flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMoodleReviewAll((v) => !v)}
                      className="px-3 py-1 rounded-[4px] bg-white border border-[#ced4da] text-[12px] font-medium text-[#212529] hover:bg-[#e9ecef] cursor-pointer"
                    >
                      {moodleReviewAll ? 'Einzelseiten-Ansicht' : 'Alle 11 Fragen auf einer Seite'}
                    </button>
                    <button
                      type="button"
                      onClick={() => startExam(timedMode)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-[4px] bg-[#0f6cbf] text-white text-[12px] font-medium hover:bg-[#0c5aa0] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Neuer Versuch
                    </button>
                  </div>
                </div>
                <table className="w-full text-[13px] border-collapse">
                  <tbody>
                    <tr className="border-b border-[#dee2e6]">
                      <th className="text-right py-2 px-4 w-44 bg-[#f1f3f5] font-semibold text-[#495057]">Status</th>
                      <td className="py-2 px-4">Beendet (automatische + Rubrik-Auswertung)</td>
                    </tr>
                    <tr className="border-b border-[#dee2e6]">
                      <th className="text-right py-2 px-4 bg-[#f1f3f5] font-semibold text-[#495057]">Punkte</th>
                      <td className="py-2 px-4 font-bold">
                        {earnedPoints.toFixed(1).replace('.', ',')} / {exam.totalPoints},0 ({pct} %)
                      </td>
                    </tr>
                    <tr>
                      <th className="text-right py-2 px-4 bg-[#f1f3f5] font-semibold text-[#495057]">Bewertung</th>
                      <td className="py-2 px-4 font-bold text-[#0f6cbf]">
                        Note {gradeObj.grade} — {gradeObj.label} (Hake bei Freitextfragen unten deine erreichten Bausteine ab!)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Aktive Frage(n) */}
            {moodleReviewAll ? (
              <div className="space-y-6">
                {exam.tasks.map((t, idx) => renderMoodleQuestionBlock(t, idx))}
              </div>
            ) : (
              renderMoodleQuestionBlock(currentTask, moodlePage)
            )}

            {/* Untere Moodle-Seitennavigation: Vorherige Seite / Nächste Seite / Versuch abschließen ... */}
            {!moodleReviewAll && (
              <div className="no-print flex items-center justify-between gap-3 pt-4 border-t border-[#e9ecef]">
                <div>
                  {moodlePage > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setMoodlePage((p) => Math.max(0, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-4 py-2 rounded-[4px] bg-[#ced4da] hover:bg-[#adb5bd] text-[#212529] text-[13.5px] font-medium cursor-pointer transition"
                    >
                      Vorherige Seite
                    </button>
                  )}
                </div>

                <div>
                  {moodlePage < exam.tasks.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMoodlePage((p) => Math.min(exam.tasks.length - 1, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-4 py-2 rounded-[4px] bg-[#0f6cbf] hover:bg-[#0c5aa0] text-white text-[13.5px] font-medium cursor-pointer transition"
                    >
                      Nächste Seite
                    </button>
                  ) : !finished ? (
                    <button
                      type="button"
                      onClick={submitExam}
                      className="px-4 py-2 rounded-[4px] bg-[#0f6cbf] hover:bg-[#0c5aa0] text-white text-[13.5px] font-semibold cursor-pointer transition"
                    >
                      Versuch abschließen ...
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setMoodleReviewAll(true)}
                      className="px-4 py-2 rounded-[4px] bg-[#0f6cbf] hover:bg-[#0c5aa0] text-white text-[13.5px] font-medium cursor-pointer transition"
                    >
                      Alle Fragen anzeigen
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Rechte Sidebar: Test-Navigation (EXAKT wie in allen 4 PRM Screenshots!) */}
          <aside className="no-print w-full lg:w-[250px] shrink-0 bg-[#f8f9fa] border-t lg:border-t-0 lg:border-l border-[#dee2e6] p-4 space-y-4">
            <div className="bg-white border border-[#dee2e6] rounded-[4px] p-4 space-y-3.5">
              <div className="font-bold text-[15px] text-[#1d2125]">Test-Navigation</div>

              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#e9ecef] text-[#343a40] text-[11px] font-semibold flex items-center justify-center uppercase shrink-0">
                  {studentInitials}
                </span>
                <span className="text-[13px] text-[#212529] truncate">{studentDisplayName}</span>
              </div>

              {/* Moodle Fragen-Kacheln (1..11) */}
              <div className="flex flex-wrap gap-1.5">
                {exam.tasks.map((t, idx) => {
                  const isCurrent = !moodleReviewAll && moodlePage === idx;
                  const answered = isTaskAnswered(t);
                  const flagged = !!flaggedTasks[t.id];
                  const res = checkedTasks[t.id];

                  let bottomFill = 'bg-transparent';
                  if (finished && res) {
                    if (t.type === 'moodle-essay') {
                      const ePts = (t.rubric || []).reduce(
                        (acc, r, rIdx) => acc + (rubricChecks[`${t.id}-${rIdx}`] ? r.pts : 0),
                        0
                      );
                      bottomFill =
                        ePts >= t.points
                          ? 'bg-[#198754]'
                          : ePts > 0
                          ? 'bg-[#ffc107]'
                          : 'bg-[#ced4da]';
                    } else if (res.ok) {
                      bottomFill = 'bg-[#198754]';
                    } else if ((res.pts || 0) > 0) {
                      bottomFill = 'bg-[#ffc107]';
                    } else {
                      bottomFill = 'bg-[#dc3545]';
                    }
                  } else if (answered) {
                    bottomFill = 'bg-[#adb5bd]/70';
                  }

                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setMoodleReviewAll(false);
                        setMoodlePage(idx);
                      }}
                      title={`Frage ${idx + 1}: ${t.title} (${t.points},0 P.)`}
                      className={`relative w-[32px] h-[42px] rounded-[3px] bg-white flex flex-col justify-between items-center overflow-hidden cursor-pointer transition ${
                        isCurrent
                          ? 'border-2 border-black shadow-xs'
                          : 'border border-[#adb5bd] hover:border-[#0f6cbf]'
                      }`}
                    >
                      <span className="text-[12px] font-medium text-[#212529] pt-0.5 leading-none z-10">
                        {idx + 1}
                      </span>
                      <span className={`w-full h-[18px] ${bottomFill}`} />
                      {flagged && (
                        <span
                          className="absolute top-0 right-0 w-0 h-0 border-t-[9px] border-t-[#ca3120] border-l-[9px] border-l-transparent"
                          aria-label="Markiert"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-1">
                {!finished ? (
                  <button
                    type="button"
                    onClick={submitExam}
                    className="text-[13px] text-[#0f6cbf] hover:underline cursor-pointer"
                  >
                    Versuch abschließen ...
                  </button>
                ) : (
                  <div className="text-[12px] text-[#495057] space-y-1">
                    <div>
                      Stand: <strong>{earnedPoints.toFixed(1).replace('.', ',')} / {exam.totalPoints},0 P.</strong>
                    </div>
                    <div className="text-[#0f6cbf] font-bold">Note: {gradeObj.grade}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Kompakter Open-Book-Hinweis in der Sidebar */}
            <div className="bg-white border border-[#dee2e6] rounded-[4px] p-3.5 text-[12px] space-y-2">
              <div className="font-bold text-[#0c4a6e] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#0f6cbf]" />
                Open Book (CIP-Pool)
              </div>
              <p className="text-[#495057] leading-snug">
                Im CIP-Pool sind eigene PDFs erlaubt. Nutze die eingebaute Stichwortsuche oben zum schnellen Nachschlagen!
              </p>
              <button
                type="button"
                onClick={() => setOpenBookOpen((v) => !v)}
                className="w-full py-1.5 px-2.5 rounded-[4px] bg-[#e7f3f5] hover:bg-[#d8ebef] text-[#0c4a6e] font-semibold text-[12px] cursor-pointer transition"
              >
                {openBookOpen ? 'Nachschlagewerk ausblenden' : 'Nachschlagewerk öffnen'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  };

  // ============================================================================
  // HAUPT-RENDER
  // ============================================================================
  return (
    <div
      className={`space-y-6 mx-auto animate-slide-up ${
        isDigital ? 'max-w-6xl' : 'max-w-4xl'
      }`}
    >
      {/* Apple Glass Header & 5-Fach-Auswahl */}
      <div className="no-print space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a84ff]">
              <FileCheck2 className="w-4 h-4" /> OTH Regensburg · Echtes Prüfungsformat je Fach
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f5f5f7] mt-1">
              Altklausuren im Original-Format
            </h1>
            <p className="text-sm text-[#98989d] mt-1">
              Papierklausuren (WP, IUF, CC, UPS) im exakten OTH-DIN-A4-Bogen-Design · PRM als digitale ELO/Moodle-Prüfung (CIP-Pool, Open Book) exakt wie im Mock Exam #1.
            </p>
          </div>
          <button
            type="button"
            onClick={printFullExam}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold cursor-pointer shadow-lg transition"
          >
            <Printer className="w-3.5 h-3.5" /> {isEn ? 'Print Exam / PDF' : 'Klausur ausdrucken / PDF'}
          </button>
        </div>

        {/* 5-Fach-Klausur-Auswahl mit Format-Badge (Papier vs. Digital ELO) */}
        {!started && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {MOCK_EXAMS.map((ex) => {
              const active = ex.id === selectedId;
              const digital = ex.deliveryFormat === 'digital-moodle';
              return (
                <button
                  key={ex.id}
                  onClick={() => setSelectedId(ex.id)}
                  className={`p-3.5 rounded-[20px] border text-left transition cursor-pointer flex flex-col justify-between gap-2.5 ${
                    active
                      ? 'bg-[#2c2c2e]/95 border-[#0a84ff] shadow-lg'
                      : 'apple-glass hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-black"
                      style={{ backgroundColor: ex.color }}
                    >
                      {ex.short}
                    </span>
                    <span className="text-[11px] tabular-nums text-[#98989d]">{ex.durationMin} Min</span>
                  </div>
                  <div>
                    <div className="font-semibold text-xs text-[#f5f5f7] leading-snug">
                      {ex.moduleName}
                    </div>
                    <div className="text-[10px] text-[#8e8e93] mt-0.5 tabular-nums">
                      {ex.totalPoints} P. · {ex.tasks.length} Aufgaben
                    </div>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full w-fit ${
                      digital
                        ? 'bg-[#0f6cbf]/25 text-[#64d2ff] border border-[#0f6cbf]/40'
                        : 'bg-white/[0.08] text-[#d1d1d6] border border-white/[0.1]'
                    }`}
                  >
                    {digital ? (
                      <>
                        <Monitor className="w-3 h-3" /> Digital ELO · Open Book
                      </>
                    ) : (
                      <>
                        <FileText className="w-3 h-3" /> Papier · Closed Book
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* PRE-START: MOODLE STARTSEITE (PRM) ODER OTH-PAPIER-DECKBLATT (WP, IUF, CC, UPS) */}
      {!started && (
        isDigital ? (
          renderMoodlePreStart()
        ) : (
          <div className="space-y-5">
            <div className="no-print p-4 rounded-[22px] apple-glass flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => startExam(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs sm:text-sm cursor-pointer shadow-[0_4px_16px_rgba(10,132,255,0.35)] transition"
                >
                  <Play className="w-4 h-4 fill-white" /> Klausur mit {exam.durationMin}-Min-Timer starten
                </button>
                <button
                  onClick={() => startExam(false)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#f5f5f7] font-semibold text-xs sm:text-sm cursor-pointer transition"
                >
                  {isEn ? 'Practice Without Timer' : 'Ohne Zeitdruck üben'}
                </button>
                <button
                  type="button"
                  onClick={printFullExam}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs sm:text-sm cursor-pointer shadow-lg transition"
                >
                  <Printer className="w-4 h-4" /> {isEn ? 'Print Exam / PDF' : 'Klausur ausdrucken'}
                </button>
              </div>
              <span className="text-xs text-[#98989d]">{exam.modeTag}</span>
            </div>

            {renderCoverSheet(true)}
          </div>
        )
      )}

      {/* AKTIVE PRÜFUNG: ENTWEDER DIGITALES ELO/MOODLE (PRM) ODER DIN-A4-PAPIERKLAUSUR */}
      {started && isDigital && renderMoodleActiveExam()}

      {started && !isDigital && (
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
              <button
                type="button"
                onClick={printFullExam}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-bold cursor-pointer transition shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" /> {isEn ? 'Print' : 'Drucken'}
              </button>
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

          {/* Finale Auswertung oben */}
          {finished && (
            <div className="no-print p-6 rounded-[24px] apple-glass border border-[#30d158]/40 text-center space-y-2.5">
              <Trophy className="w-9 h-9 text-[#ffd60a] mx-auto" />
              <div className="text-3xl font-bold text-[#f5f5f7] tracking-tight">
                Note {gradeObj.grade} · {gradeObj.label}
              </div>
              <div className="text-sm text-[#98989d]">
                <strong className="text-[#f5f5f7]">{earnedPoints}</strong> von{' '}
                <strong className="text-[#f5f5f7]">{exam.totalPoints}</strong> Punkten ({pct} %) ·{' '}
                <span className="text-[#30d158] font-semibold">+120 XP!</span>
              </div>
              <p className="text-xs text-[#98989d]">
                Bei offenen Fragen: Hake auf den Aufgabenblättern unten die erreichten Bewertungskriterien ab — Deckblatt &amp; Note aktualisieren sich live!
              </p>
            </div>
          )}

          {/* SEITE 1: OFFIZIELLES OTH-DECKBLATT */}
          {renderCoverSheet(true)}

          {/* SEITEN 2..N: AUFGABENBLÄTTER IM EXAKTEN WP-ALTKLAUSUR-STIL */}
          {exam.tasks.map((task, idx) => {
            const res = checkedTasks[task.id];
            const pageNum = idx + 2;

            return (
              <div
                key={task.id}
                className="oth-exam-page bg-white text-black rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-neutral-300 px-7 sm:px-14 py-9 sm:py-12 font-['Calibri','Segoe_UI','Helvetica_Neue',Arial,sans-serif] space-y-5 relative"
              >
                {task.sectionBanner && (
                  <div className="border-y-2 border-black py-2 px-3 bg-neutral-100 text-[13px] font-bold tracking-[0.03em] uppercase text-black">
                    {task.sectionBanner}
                  </div>
                )}

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-[16px] sm:text-[17px] font-bold text-black">
                    {task.title} ({task.points} {isEn ? 'Points' : 'Punkte'})
                  </h2>
                  {task.subtitle && (
                    <span className="text-[12px] text-neutral-600">{task.subtitle}</span>
                  )}
                </div>

                {task.intro && (
                  <p className="text-[14px] leading-[1.6] text-black">{task.intro}</p>
                )}

                {task.quote && (
                  <blockquote className="pl-7 pr-4 py-1 text-[14px] leading-[1.6] text-black border-l-2 border-neutral-300">
                    {task.quote}
                  </blockquote>
                )}

                {task.subQuestions && task.subQuestions.length > 0 && (
                  <div className="space-y-2 pl-2 text-[14px] leading-[1.6] text-black">
                    {task.subQuestions.map((sq, sIdx) => (
                      <p key={sIdx}>{sq}</p>
                    ))}
                  </div>
                )}

                <p className="text-[14px] leading-[1.6] text-black whitespace-pre-line">
                  {task.prompt}
                </p>

                {task.wordGuide && (
                  <p className="text-[13.5px] text-neutral-800">
                    ({isEn ? 'Guideline' : 'Richtwert'}: {task.wordGuide})
                  </p>
                )}

                {task.graphRef && onOpenGraphTrainer && (
                  <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[12px] px-2.5 py-1 rounded border border-neutral-400 bg-neutral-50 text-black font-medium">
                      Pflicht-Grafik: {task.graphRef}
                    </span>
                    <button
                      onClick={onOpenGraphTrainer}
                      className="inline-flex items-center gap-1 text-[12px] px-3 py-1 rounded bg-black text-white hover:bg-neutral-800 font-medium cursor-pointer transition"
                    >
                      <Pencil className="w-3 h-3" /> Im Grafik-Trainer üben
                    </button>
                  </div>
                )}

                <div className="pt-2 space-y-3">
                  <div className="text-[14px] font-bold underline underline-offset-4 text-black">
                    {isEn ? 'Answer:' : 'Antwort:'}
                  </div>

                  {/* === OFFENE AUFGABE === */}
                  {task.type === 'open' && (
                    <div className="space-y-3">
                      <textarea
                        rows={7}
                        value={answers[task.id] || ''}
                        onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                        placeholder={
                          isEn
                            ? 'Write your structured exam answer here...'
                            : 'Schreibe hier deine strukturierte Klausurantwort in vollständigen Sätzen...'
                        }
                        className="w-full p-3.5 rounded-[4px] bg-[#fcfcfc] border border-neutral-400 text-[14px] text-black placeholder-neutral-400 focus:outline-none focus:border-black leading-[1.6]"
                      />
                      <div className="no-print flex flex-wrap items-center justify-between gap-2 text-[12px] text-neutral-600">
                        <span>
                          {isEn ? 'Words written:' : 'Geschriebene Wörter:'}{' '}
                          <strong className="text-black tabular-nums">
                            {countWords(answers[task.id])}
                          </strong>
                        </span>
                        <button
                          onClick={() => revealOpenTask(task)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-black bg-white hover:bg-neutral-100 text-black font-semibold text-xs cursor-pointer transition"
                        >
                          {res?.revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {res?.revealed
                            ? isEn
                              ? 'Hide Sample Solution'
                              : 'Musterlösung ausblenden'
                            : isEn
                            ? 'Show Sample Solution & Self-Grade'
                            : 'Musterlösung & Selbstkorrektur anzeigen'}
                        </button>
                      </div>

                      {res?.revealed && (
                        <div className="p-4 rounded-[4px] bg-[#f6f8fa] border border-neutral-400 space-y-3">
                          <div>
                            <div className="text-[11px] uppercase tracking-wider text-black font-bold mb-1">
                              {isEn ? 'Model Answer (Full Points)' : 'Musterlösung (Volle Punktzahl)'}
                            </div>
                            <p className="text-[13.5px] text-neutral-900 leading-[1.6]">
                              {task.modelAnswer}
                            </p>
                          </div>
                          <div className="space-y-1.5 pt-2 border-t border-neutral-300">
                            <div className="text-[11px] uppercase tracking-wider text-neutral-700 font-bold">
                              {isEn
                                ? 'Self-Assessment Rubric (check achieved points):'
                                : 'Selbstbewertung (hake deine erreichten Punkte ab):'}
                            </div>
                            {task.rubric.map((r, rIdx) => {
                              const checked = !!rubricChecks[`${task.id}-${rIdx}`];
                              return (
                                <button
                                  key={rIdx}
                                  onClick={() => toggleRubric(task.id, rIdx)}
                                  className={`w-full text-left px-3 py-2 rounded-[4px] border text-[13px] flex items-center justify-between gap-2 cursor-pointer transition ${
                                    checked
                                      ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium'
                                      : 'bg-white border-neutral-300 text-neutral-800 hover:border-black'
                                  }`}
                                >
                                  <span className="flex items-center gap-2">
                                    <CheckCircle2
                                      className={`w-4 h-4 shrink-0 ${
                                        checked ? 'text-emerald-600' : 'text-neutral-300'
                                      }`}
                                    />
                                    <span>{r.label}</span>
                                  </span>
                                  <span className="text-xs font-bold shrink-0 tabular-nums">
                                    +{r.pts} P.
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* === RECHENAUFGABE === */}
                  {task.type === 'calc' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <div className="flex items-center bg-[#fcfcfc] border border-black rounded-[4px] overflow-hidden">
                          <input
                            type="text"
                            inputMode="decimal"
                            value={answers[task.id] || ''}
                            onChange={(e) => setAnswers((p) => ({ ...p, [task.id]: e.target.value }))}
                            placeholder={isEn ? 'Enter value...' : 'Ergebnis eintragen...'}
                            className="w-40 px-3 py-2 text-[14px] text-black font-mono focus:outline-none bg-transparent"
                          />
                          <span className="px-3 py-2 text-[13px] font-semibold text-neutral-700 bg-neutral-100 border-l border-neutral-300">
                            {task.unit}
                          </span>
                        </div>
                        <button
                          onClick={() => checkAutoTask(task)}
                          className="no-print px-4 py-2 rounded-[4px] bg-black hover:bg-neutral-800 text-white font-semibold text-xs cursor-pointer transition"
                        >
                          {isEn ? 'Check Result' : 'Prüfen'}
                        </button>
                        {task.hint && (
                          <button
                            onClick={() => setShowHint((p) => ({ ...p, [task.id]: !p[task.id] }))}
                            className="no-print inline-flex items-center gap-1 px-3 py-2 rounded-[4px] border border-neutral-400 text-neutral-700 hover:border-black text-xs cursor-pointer"
                          >
                            <HelpCircle className="w-3.5 h-3.5" /> {isEn ? 'Hint' : 'Formel-Hinweis'}
                          </button>
                        )}
                      </div>

                      {showHint[task.id] && (
                        <div className="text-[13px] text-neutral-800 bg-amber-50 border border-amber-300 rounded-[4px] p-2.5">
                          <strong>{isEn ? 'Formula hint:' : 'Hinweis:'}</strong> {task.hint}
                        </div>
                      )}

                      {res?.revealed && (
                        <div
                          className={`p-3.5 rounded-[4px] border text-[13px] space-y-1 ${
                            res.ok
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                              : 'bg-rose-50 border-rose-600 text-rose-950'
                          }`}
                        >
                          <div className="font-bold flex items-center gap-1.5">
                            {res.ok ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-700" />
                            )}
                            {res.ok
                              ? `${isEn ? 'Correct!' : 'Richtig!'} (+${task.points} P.)`
                              : `${isEn ? 'Expected:' : 'Erwartet:'} ${task.answer} ${task.unit}`}
                          </div>
                          {task.steps?.map((st, sIdx) => (
                            <div key={sIdx} className="text-neutral-800 pl-5">
                              • {st}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* === MULTIPLE CHOICE === */}
                  {task.type === 'mc' && (
                    <div className="space-y-2">
                      {task.options.map((opt, oIdx) => {
                        const chosen = answers[task.id] === oIdx;
                        let style = 'bg-white border-neutral-400 text-black hover:border-black';
                        if (res?.revealed) {
                          if (oIdx === task.answer)
                            style = 'bg-emerald-50 border-emerald-700 text-emerald-950 font-semibold';
                          else if (chosen) style = 'bg-rose-50 border-rose-700 text-rose-950';
                        } else if (chosen) {
                          style = 'bg-neutral-100 border-black font-semibold text-black';
                        }
                        return (
                          <button
                            key={oIdx}
                            onClick={() => setAnswers((p) => ({ ...p, [task.id]: oIdx }))}
                            className={`w-full text-left px-3.5 py-2.5 rounded-[4px] border text-[13.5px] transition cursor-pointer flex items-start gap-3 ${style}`}
                          >
                            <span className="mt-0.5 w-4 h-4 border border-black inline-flex items-center justify-center text-[11px] font-bold shrink-0">
                              {chosen ? '×' : ''}
                            </span>
                            <span>
                              <strong>{String.fromCharCode(97 + oIdx)})</strong> {opt}
                            </span>
                          </button>
                        );
                      })}
                      <div className="no-print pt-1">
                        <button
                          onClick={() => checkAutoTask(task)}
                          className="px-4 py-1.5 rounded-[4px] bg-black hover:bg-neutral-800 text-white font-semibold text-xs cursor-pointer"
                        >
                          {isEn ? 'Check Answer' : 'Antwort prüfen'}
                        </button>
                      </div>
                      {res?.revealed && (
                        <div className="text-[13px] text-neutral-900 bg-neutral-100 border border-neutral-400 rounded-[4px] p-3">
                          <strong>{isEn ? 'Explanation:' : 'Begründung:'}</strong> {task.explanation}
                        </div>
                      )}
                    </div>
                  )}

                  {/* === TRUE / FALSE === */}
                  {task.type === 'tf' && (
                    <div className="space-y-2.5">
                      <div className="flex gap-3">
                        {[
                          { val: true, label: isEn ? 'TRUE (Richtig)' : 'RICHTIG' },
                          { val: false, label: isEn ? 'FALSE (Falsch)' : 'FALSCH' },
                        ].map((opt) => {
                          const chosen = answers[task.id] === opt.val;
                          let style = 'bg-white border-neutral-400 text-black hover:border-black';
                          if (res?.revealed) {
                            if (opt.val === task.answer)
                              style = 'bg-emerald-50 border-emerald-700 text-emerald-950 font-bold';
                            else if (chosen) style = 'bg-rose-50 border-rose-700 text-rose-950';
                          } else if (chosen) {
                            style = 'bg-neutral-100 border-black font-bold text-black';
                          }
                          return (
                            <button
                              key={String(opt.val)}
                              onClick={() => setAnswers((p) => ({ ...p, [task.id]: opt.val }))}
                              className={`flex-1 py-2.5 px-4 rounded-[4px] border text-[13.5px] transition cursor-pointer flex items-center justify-center gap-2 ${style}`}
                            >
                              <span className="w-4 h-4 border border-black inline-flex items-center justify-center text-[11px] font-bold">
                                {chosen ? '×' : ''}
                              </span>
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                      <div className="no-print">
                        <button
                          onClick={() => checkAutoTask(task)}
                          className="px-4 py-1.5 rounded-[4px] bg-black hover:bg-neutral-800 text-white font-semibold text-xs cursor-pointer"
                        >
                          {isEn ? 'Check Answer' : 'Antwort prüfen'}
                        </button>
                      </div>
                      {res?.revealed && (
                        <div className="text-[13px] text-neutral-900 bg-neutral-100 border border-neutral-400 rounded-[4px] p-3">
                          <strong>{isEn ? 'Explanation:' : 'Begründung:'}</strong> {task.explanation}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Authentische Seitenzahl rechts unten (2, 3, 4, ...) */}
                <div className="text-right text-[13px] text-black pt-6 select-none">
                  {pageNum}
                </div>
              </div>
            );
          })}

          {!finished && (
            <div className="no-print flex justify-center pt-2 pb-6">
              <button
                onClick={submitExam}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#30d158] hover:bg-[#34c759] text-black font-semibold text-sm cursor-pointer shadow-[0_4px_20px_rgba(48,209,88,0.35)] transition"
              >
                <Sparkles className="w-4 h-4" /> Klausur abgeben &amp; Endnote berechnen
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
