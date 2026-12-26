import React, { useState, useEffect } from 'react';
import {
  Printer, Eye, EyeOff, CheckSquare, Square, FileSpreadsheet,
  PenTool, Award, Calculator, Layers
} from 'lucide-react';
import { useProgressList, ProgressBar } from '../utils/progressStore.jsx';
import { playFlip } from '../utils/soundFx';
import WORKSHEETS_DATA from '../data/examWorksheetsData.json';
import { WORKSHEET_SOLUTION_SVGS } from './WorksheetSolutionSvgs';

/**
 * Druckfertige DIN-A4 Klausur-Arbeitsblätter im echten OTH-Prüfungsformat:
 * 15 Arbeitsblätter (je 3 pro Fach) für WP, IUF, PRM, CC (100% EN) & UPS.
 */
export const WORKSHEETS = WORKSHEETS_DATA;

export default function ExamWorksheets({ initialSubject = 'wp', onAwardXp }) {
  const [subjectId, setSubjectId] = useState(
    WORKSHEETS[initialSubject] ? initialSubject : 'wp'
  );
  const [sheetIdxBySubject, setSheetIdxBySubject] = useState({
    wp: 0,
    iuf: 0,
    prm: 0,
    cc: 0,
    ups: 0,
  });
  const [showSolutions, setShowSolutions] = useState(false);

  useEffect(() => {
    if (initialSubject && WORKSHEETS[initialSubject]) {
      setSubjectId(initialSubject);
    }
  }, [initialSubject]);

  const subject = WORKSHEETS[subjectId] || WORKSHEETS.wp;
  const activeIdx = sheetIdxBySubject[subject.id] ?? 0;
  const ws = subject.sheets[activeIdx] || subject.sheets[0];
  const isEn = subject?.lang === 'en' || subject?.id === 'cc' || subject?.id === 'prm';

  const { ids: doneIds, toggle } = useProgressList(`exam_worksheet_${ws.id}`);
  const totalPoints = ws.tasks.reduce((sum, t) => sum + t.points, 0);

  const handleToggle = (id) => {
    const already = doneIds.includes(id);
    playFlip();
    toggle(id);
    if (!already) onAwardXp?.(20);
  };

  const handleSelectSubject = (nextId) => {
    playFlip();
    setSubjectId(nextId);
  };

  const handleSelectSheet = (idx) => {
    playFlip();
    setSheetIdxBySubject((prev) => ({ ...prev, [subject.id]: idx }));
  };

  const handlePrintWorksheet = (withSolutions) => {
    if (typeof withSolutions === 'boolean' && withSolutions !== showSolutions) {
      setShowSolutions(withSolutions);
      setTimeout(() => window.print(), 160);
    } else {
      window.print();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-24">
      {/* Control Bar (hidden on print) */}
      <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold mb-1.5">
              <FileSpreadsheet className="w-3.5 h-3.5" /> {isEn ? '15 Printable DIN-A4 Exam Worksheets' : '15 Druckfertige DIN-A4 Klausur-Arbeitsblätter'}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {isEn ? 'Exam Practice Worksheets to Fill In & Print' : 'Klausur-Übungsblätter zum Ausfüllen & Ausdrucken'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              {isEn
                ? '3 worksheets per subject with point allocations, lined answer spaces & diagram grids — toggle model solutions with one click.'
                : '3 Arbeitsblätter pro Fach mit Punkten, Schreibzeilen & Karo-Zeichenfeldern — Lösungen per Klick ein- oder ausblendbar.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowSolutions((v) => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer transition ${
                showSolutions
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                  : 'bg-white/[0.07] border-white/15 text-white hover:bg-white/[0.14]'
              }`}
            >
              {showSolutions ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showSolutions
                ? (isEn ? 'Hide Solutions' : 'Lösungen ausblenden')
                : (isEn ? 'Show Solutions' : 'Lösungen einblenden')}
            </button>
            <button
              type="button"
              onClick={() => handlePrintWorksheet(false)}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-lg transition"
            >
              <Printer className="w-3.5 h-3.5" /> {isEn ? 'Print Worksheet' : 'Arbeitsblatt drucken'}
            </button>
            <button
              type="button"
              onClick={() => handlePrintWorksheet(true)}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-lg transition"
            >
              <Printer className="w-3.5 h-3.5" /> {isEn ? 'Print + Solutions' : 'Mit Lösungen drucken'}
            </button>
          </div>
        </div>

        {/* 5 Subject Tabs */}
        <div className="flex flex-wrap gap-2">
          {Object.values(WORKSHEETS).map((item) => {
            const active = item.id === subject.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSubject(item.id)}
                style={active ? { backgroundColor: item.color } : undefined}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition active:scale-[0.98] ${
                  active
                    ? 'text-white shadow-md'
                    : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                {item.short} ({item.sheets.length} {(item.lang === 'en' || item.id === 'cc' || item.id === 'prm') ? 'Sheets' : 'Blätter'})
              </button>
            );
          })}
        </div>

        {/* 3 Sub-Tabs for the Selected Subject */}
        <div className="pt-2 border-t border-white/10 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            {isEn ? `${subject.name} — Select Worksheet (3 available)` : `${subject.name} — Arbeitsblatt wählen (3 verfügbar)`}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {subject.sheets.map((sheet, idx) => {
              const active = idx === activeIdx;
              const sheetPts = sheet.tasks.reduce((s, t) => s + t.points, 0);
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => handleSelectSheet(idx)}
                  style={
                    active
                      ? { borderColor: subject.color, backgroundColor: `${subject.color}22` }
                      : undefined
                  }
                  className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition cursor-pointer ${
                    active
                      ? 'text-white font-extrabold shadow-sm'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:text-white font-semibold'
                  }`}
                >
                  <div className="truncate">{sheet.tabLabel}</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-0.5">
                    {sheet.tasks.length} {isEn ? 'Tasks' : 'Aufgaben'} · {sheetPts} {isEn ? 'pts' : 'P.'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <ProgressBar
          done={doneIds.length}
          total={ws.tasks.length}
          label={
            isEn
              ? `${subject.short} (${ws.tabLabel}) — Tasks Completed`
              : `${subject.short} (${ws.tabLabel}) — Aufgaben gelöst`
          }
          color={subject.color}
          compact
        />
      </div>

      {/* PRINTABLE DIN-A4 WORKSHEET SHEET (Always crisp black-on-white paper!) */}
      <div className="sf-light-surface oth-exam-page bg-white text-slate-900 rounded-2xl border border-slate-300 shadow-2xl p-6 sm:p-10 space-y-6">
        {/* Official OTH Exam Header */}
        <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-wider uppercase text-slate-700">
              <span className="px-2 py-0.5 rounded bg-slate-900 text-white">OTH REGENSBURG</span>
              <span>
                {isEn
                  ? 'Faculty of Business Studies · 7th Semester'
                  : 'Fakultät Betriebswirtschaft · 7. Semester'}
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">{ws.title}</h2>
            <p className="text-xs font-semibold text-slate-600">{ws.meta}</p>
          </div>
          <div className="text-xs text-slate-700 border border-slate-400 rounded-lg px-3.5 py-2 bg-slate-50 space-y-0.5 shrink-0">
            <div className="font-bold">
              {isEn ? `Total Score: ____ / ${totalPoints} pts` : `Gesamtpunktzahl: ____ / ${totalPoints} P.`}
            </div>
            <div>{isEn ? 'Date: ____________' : 'Datum: ____________'}</div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-2.5 text-xs text-slate-800 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-slate-700 shrink-0" />
          <span>
            <b>{isEn ? 'Note:' : 'Hinweis:'}</b> {ws.allowed}
          </span>
        </div>

        {/* Tasks */}
        <div className="space-y-7">
          {ws.tasks.map((task) => {
            const done = doneIds.includes(task.id);
            return (
              <section key={task.id} className="border border-slate-300 rounded-xl p-5 space-y-3.5 break-inside-avoid">
                <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-2.5">
                  <div className="flex items-start gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleToggle(task.id)}
                      className="print:hidden mt-0.5 cursor-pointer text-slate-500 hover:text-emerald-600"
                      title={isEn ? 'Mark task as completed' : 'Aufgabe als gelöst abhaken'}
                    >
                      {done ? <CheckSquare className="w-5 h-5 text-emerald-600" /> : <Square className="w-5 h-5" />}
                    </button>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{task.title}</h3>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-900 text-white shrink-0">
                    {task.points} {isEn ? 'Points' : 'Punkte'}
                  </span>
                </div>

                <div className="space-y-1.5 text-sm text-slate-800 leading-relaxed">
                  {task.prompt.map((line, i) => (
                    <p key={i} className={i === 0 && !line.startsWith('a)') ? 'font-medium text-slate-900' : ''}>
                      {line}
                    </p>
                  ))}
                </div>

                {/* Blank Karo Drawing / Calculation Box for Printing */}
                {!showSolutions && (
                  <div className="pt-1 space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <PenTool className="w-3 h-3" />{' '}
                      {task.needsGrid
                        ? (isEn ? 'Calculation & Diagram Grid' : 'Rechen- & Zeichenfeld (Diagramm / Rechnung)')
                        : (isEn ? 'Answer Space' : 'Antwortfeld')}
                    </div>
                    <div
                      className={`w-full rounded-lg border border-dashed border-slate-400 ${
                        task.needsGrid ? 'h-44 sf-paper-grid' : 'h-32 sf-paper-lined'
                      } bg-white`}
                    />
                  </div>
                )}

                {/* Model Solution Box */}
                {showSolutions && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-4 space-y-2 text-xs sm:text-sm text-emerald-950">
                    <div className="font-extrabold text-emerald-800 flex items-center gap-1.5">
                      <Award className="w-4 h-4" />{' '}
                      {isEn ? `Model Solution (${task.points} pts)` : `Musterlösung (${task.points} P.)`}
                    </div>
                    {WORKSHEET_SOLUTION_SVGS[task.id] && WORKSHEET_SOLUTION_SVGS[task.id]()}
                    {task.solution.map((s, idx) => (
                      <p key={idx} className="leading-relaxed">{s}</p>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <div className="pt-3 border-t border-slate-300 flex items-center justify-between text-[11px] text-slate-500">
          <span>
            {isEn
              ? `StudyFlow · Exam Worksheet (${subject.short} · ${ws.tabLabel})`
              : `StudyFlow · Klausur-Arbeitsblatt (${subject.short} · ${ws.tabLabel})`}
          </span>
          <span>
            {showSolutions
              ? (isEn ? 'Model Solution Edition' : 'Musterlösungs-Fassung')
              : (isEn ? 'Printable Worksheet (without solutions)' : 'Druckvorlage (ohne Lösungen)')}
          </span>
        </div>
      </div>
    </div>
  );
}
