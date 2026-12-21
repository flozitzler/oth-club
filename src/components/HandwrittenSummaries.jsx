import React, { useMemo, useState } from 'react';
import {
  Highlighter, CheckCircle2, Printer, BookOpen, Sparkles,
  FileText, StickyNote, AlertTriangle, CheckSquare, Square
} from 'lucide-react';
import { SUBJECTS } from '../data';
import { DEEP_DIVE } from '../data/deepDive';
import { STEP_BY_STEP_CHAINS as STEP_CHAINS } from '../data/stepByStepChains';
import { useProgressList, ProgressBar } from '../utils/progressStore.jsx';
import { playFlip } from '../utils/soundFx';

/**
 * „Textmarker-Zusammenfassung“ — Authentischer handgeschriebener Collegeblock / GoodNotes-Look
 * auf echtem DIN-A4-Papier (Karo / Liniert / Blanko) mit Stabilo-Pastell-Textmarkern,
 * Post-Its, Randnotizen & 100 % Abdeckung aller Folien pro Fach.
 */

const SUBJECT_TABS = [
  { id: 'wp', short: 'WP', label: 'Wirtschaftspolitik', tape: '#bae6fd', ink: '#075985', prof: 'Prof. Dr. Ruddies' },
  { id: 'iuf', short: 'IUF', label: 'Int. Unternehmensführung', tape: '#e9d5ff', ink: '#6d28d9', prof: 'Prof. Leffers & Prof. Wörz' },
  { id: 'prm', short: 'PRM (EN)', label: 'Project Management', tape: '#bbf7d0', ink: '#047857', prof: 'Prof. Jaritz & Prof. Chow', lang: 'en' },
  { id: 'cc', short: 'CC (EN)', label: 'Corporate Communications', tape: '#fef08a', ink: '#92400e', prof: 'Prof. Wörz-Hackenberg', lang: 'en' },
  { id: 'ups', short: 'UPS', label: 'Unternehmensplanspiel', tape: '#fbcfe8', ink: '#9d174d', prof: 'TOPSIM COPYFIX' },
];

const PAPER_STYLES = [
  { id: 'grid', label: 'Karo (5mm)' },
  { id: 'lined', label: 'Liniert' },
  { id: 'blank', label: 'Blanko' },
];

export default function HandwrittenSummaries({ initialSubject = 'wp', onAwardXp }) {
  const [subjectId, setSubjectId] = useState(initialSubject);
  const [paperStyle, setPaperStyle] = useState('grid');
  const [showAllDetails, setShowAllDetails] = useState(true);

  const subject = useMemo(
    () => SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0],
    [subjectId]
  );
  const tabMeta = SUBJECT_TABS.find((t) => t.id === subjectId) || SUBJECT_TABS[0];
  const isEn = subject?.lang === 'en' || subjectId === 'cc' || subjectId === 'prm';

  const { ids: readPages, toggle: togglePage } = useProgressList(`paper_summary_${subjectId}`);

  // Build authentic handwritten summary pages from 100% of the subject's lessons + deepDives + WP chains
  const pages = useMemo(() => {
    const lessonPages = (subject?.lessons || []).map((lesson, idx) => {
      const dd = DEEP_DIVE?.[lesson.id] || [];
      const scenes = lesson.scenes || [];
      const bullets = [];
      for (const sc of scenes) {
        if (sc.title) bullets.push({ kind: 'heading', text: sc.title });
        for (const b of sc.bullets || []) {
          bullets.push({ kind: 'bullet', text: b });
        }
        if (sc.highlight) {
          bullets.push({ kind: 'highlight', text: sc.highlight });
        }
      }

      const formulas = [];
      const traps = [];
      const examples = [];
      const merksatzList = [];

      if (lesson.summary?.tldr) merksatzList.push(lesson.summary.tldr);
      if (lesson.summary?.example) examples.push(lesson.summary.example);

      for (const block of dd) {
        if (block.examPhrase) merksatzList.push(block.examPhrase);
        if (block.analogy) examples.push(block.analogy);
        for (const pt of block.points || []) {
          if (/=|÷|×|\/|%|Formel|CPI|SPI|BEP|EVA|WACC|NPV|MPC|MSC|DB\s|GKV|UKV/i.test(pt)) {
            formulas.push(pt);
          } else if (/Falle|Achtung|niemals|nicht verwechseln|NEVER|trap/i.test(pt)) {
            traps.push(pt);
          }
        }
      }

      return {
        id: lesson.id,
        pageNo: idx + 1,
        kicker: isEn
          ? `Chapter ${lesson.number || idx + 1} · ${subject.short}`
          : `Kapitel ${lesson.number || idx + 1} · ${subject.short}`,
        title: lesson.title,
        subtitle: lesson.subtitle || '',
        bullets,
        formulas: Array.from(new Set(formulas)).slice(0, 6),
        traps: Array.from(new Set(traps)).slice(0, 4),
        examples: Array.from(new Set(examples)).slice(0, 3),
        merksatz: merksatzList[0] || lesson.summary?.tldr || '',
      };
    });

    // For WP, add a dedicated handwritten Cheat-Sheet page with all 15 arrow chains!
    if (subjectId === 'wp') {
      lessonPages.push({
        id: 'wp-chains-sheet',
        pageNo: lessonPages.length + 1,
        kicker: 'EXTRA-BLATT · ALLE WIRKUNGSKETTEN',
        title: 'Alle 15 WP-Wirkungsketten auf einen Blick',
        subtitle: 'Auswendig-Spickzettel mit exakten Pfeilen & Abkürzungen',
        bullets: STEP_CHAINS.map((c) => ({
          kind: 'chain',
          title: c.title,
          chain: c.shortChain,
          plain: c.plainSummary,
        })),
        formulas: [],
        traps: ['Immer zuerst Auslöser → Kurvenverschiebung → neues Gleichgewicht (p, x / Y, i) nennen!'],
        examples: [],
        merksatz: 'Kurzfristig Keynes (starre Löhne/Preise, Nachfrage zählt) · Langfristig Neoklassik (flexible Preise, Geld neutral)!',
      });
    }

    return lessonPages;
  }, [subject, subjectId]);

  const handleToggleDone = (pageId) => {
    const already = readPages.includes(pageId);
    playFlip();
    togglePage(pageId);
    if (!already) onAwardXp?.(15);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-24">
      {/* Top Toolbar (App Chrome — compact & calm) */}
      <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-400/30 text-pink-300 text-xs font-bold mb-1.5">
              <Highlighter className="w-3.5 h-3.5" /> {isEn ? 'Handwritten Highlighter Summary' : 'Handschriftliche Textmarker-Zusammenfassung'}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {isEn ? 'All Lecture Slides Summarized Like Paper Notes' : 'Alle Folien wie auf Papier zusammengefasst'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              {isEn
                ? 'Authentic notebook look with pastel highlighters, sticky notes & exam traps — read page by page and check off.'
                : 'Echter Collegeblock-Look mit Stabilo-Pastell-Markern, Post-Its & Klausur-Fallen – einfach Seite für Seite durchlesen & abhaken.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowAllDetails((v) => !v)}
              className="px-3 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] text-xs font-bold text-white cursor-pointer transition"
            >
              {showAllDetails
                ? (isEn ? 'Compact View' : 'Kompakt-Ansicht')
                : (isEn ? 'All Details' : 'Alle Details')}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-2 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/30 text-pink-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <Printer className="w-3.5 h-3.5" /> {isEn ? 'Print / PDF' : 'Drucken / PDF'}
            </button>
          </div>
        </div>

        {/* 5 Subject Tabs */}
        <div className="flex flex-wrap gap-2">
          {SUBJECT_TABS.map((t) => {
            const active = t.id === subjectId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playFlip();
                  setSubjectId(t.id);
                }}
                style={active ? { backgroundColor: t.tape, color: '#1e293b' } : undefined}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer active:scale-[0.98] ${
                  active
                    ? 'shadow-md ring-2 ring-white/40'
                    : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                {t.short} · {t.label}
              </button>
            );
          })}
        </div>

        {/* Paper Style Selector + Progress Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 mr-1">{isEn ? 'Paper:' : 'Papier:'}</span>
            {PAPER_STYLES.map((ps) => {
              const psLabel = isEn
                ? (ps.id === 'grid' ? 'Grid (5mm)' : ps.id === 'lined' ? 'Lined' : 'Blank')
                : ps.label;
              return (
                <button
                  key={ps.id}
                  type="button"
                  onClick={() => setPaperStyle(ps.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                    paperStyle === ps.id
                      ? 'bg-amber-200 text-slate-900'
                      : 'bg-white/[0.06] text-slate-400 hover:text-white'
                  }`}
                >
                  {psLabel}
                </button>
              );
            })}
          </div>
          <div className="flex-1 sm:max-w-xs">
            <ProgressBar
              done={readPages.length}
              total={pages.length}
              label={isEn ? `${tabMeta.short} sheets read` : `${tabMeta.short}-Blätter durchgelesen`}
              color="#ec4899"
              compact
            />
          </div>
        </div>
      </div>

      {/* HANDWRITTEN PAPER SHEETS — Always authentic warm cream paper (ignores dark-mode inversion!) */}
      <div className="space-y-8">
        {pages.map((page) => {
          const isDone = readPages.includes(page.id);
          return (
            <article
              key={page.id}
              className={`sf-paper-sheet sf-paper-${paperStyle} relative rounded-2xl shadow-2xl border border-[#e7dfd1] text-[#1f2937] overflow-hidden transition`}
            >
              {/* Washi-Tape Strip at Top */}
              <div
                className="h-3.5 w-full opacity-85"
                style={{
                  background: `repeating-linear-gradient(45deg, ${tabMeta.tape}, ${tabMeta.tape} 14px, rgba(255,255,255,0.45) 14px, rgba(255,255,255,0.45) 28px)`,
                }}
              />

              {/* Collegeblock Binder Holes (Left Edge) */}
              <div className="hidden sm:flex flex-col justify-around items-center absolute left-3 top-14 bottom-14 pointer-events-none">
                {[0, 1, 2, 3].map((h) => (
                  <div
                    key={h}
                    className="w-4 h-4 rounded-full bg-[#e5e7eb] border border-[#cbd5e1] shadow-inner"
                  />
                ))}
              </div>

              {/* Red Margin Line */}
              <div className="hidden sm:block absolute left-11 top-0 bottom-0 w-[1.5px] bg-[#f4a6b8]/70 pointer-events-none" />

              {/* Sheet Content */}
              <div className="p-6 sm:pl-16 sm:pr-8 sm:py-7 space-y-5">
                {/* Sheet Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-dashed border-[#d6cfc2] pb-3.5">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="sf-hand-title text-sm font-bold px-2.5 py-0.5 rounded-md"
                        style={{ backgroundColor: tabMeta.tape, color: tabMeta.ink }}
                      >
                        {page.kicker}
                      </span>
                      <span className="sf-hand-body text-xs text-[#64748b]">
                        {tabMeta.prof} · {isEn ? `Sheet ${page.pageNo} / ${pages.length}` : `Blatt ${page.pageNo} / ${pages.length}`}
                      </span>
                    </div>
                    <h2 className="sf-hand-title text-2xl sm:text-3xl font-bold text-[#0f172a] leading-tight">
                      <span className="sf-hl-yellow">{page.title}</span>
                    </h2>
                    {page.subtitle && (
                      <p className="sf-hand-body text-sm sm:text-base text-[#475569]">
                        {page.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Read Checkbox */}
                  <button
                    type="button"
                    onClick={() => handleToggleDone(page.id)}
                    className={`print:hidden px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer transition active:scale-95 ${
                      isDone
                        ? 'bg-[#dcfce7] border-[#86efac] text-[#166534]'
                        : 'bg-white/80 border-[#cbd5e1] text-[#475569] hover:bg-[#fdf2f8] hover:border-[#f9a8d4]'
                    }`}
                  >
                    {isDone ? <CheckSquare className="w-4 h-4 text-[#16a34a]" /> : <Square className="w-4 h-4" />}
                    {isDone
                      ? (isEn ? 'Read ✓' : 'Durchgelesen ✓')
                      : (isEn ? 'Mark as Read' : 'Als gelesen abhaken')}
                  </button>
                </div>

                {/* Merksatz Sticky-Note Banner */}
                {page.merksatz && (
                  <div className="relative rounded-xl bg-[#fef9c3] border border-[#fde047] px-4 py-3 shadow-sm -rotate-[0.4deg]">
                    <div className="sf-hand-title text-xs font-bold uppercase tracking-wider text-[#a16207] flex items-center gap-1.5 mb-0.5">
                      <StickyNote className="w-3.5 h-3.5" /> {isEn ? 'Key Takeaway (1-Sentence Rule!)' : 'Kurz & knapp (1-Satz-Merksatz!)'}
                    </div>
                    <p className="sf-hand-body text-base sm:text-[17px] text-[#1f2937] leading-snug font-medium">
                      {page.merksatz}
                    </p>
                  </div>
                )}

                {/* Main Handwritten Notes */}
                <div className="space-y-2.5">
                  {page.bullets.map((item, i) => {
                    if (item.kind === 'heading') {
                      return (
                        <h3
                          key={i}
                          className="sf-hand-title text-xl font-bold text-[#1e293b] pt-2 flex items-center gap-2"
                        >
                          <span className="sf-hl-purple">{item.text}</span>
                        </h3>
                      );
                    }
                    if (item.kind === 'highlight') {
                      return (
                        <div
                          key={i}
                          className="sf-hand-body text-base sm:text-[17px] pl-3 border-l-4 border-[#f472b6] bg-[#fdf2f8]/80 rounded-r-lg py-1.5 pr-3 text-[#831843]"
                        >
                          <span className="font-bold">{isEn ? '★ IMPORTANT:' : '★ WICHTIG:'}</span> {item.text}
                        </div>
                      );
                    }
                    if (item.kind === 'chain') {
                      return (
                        <div key={i} className="rounded-xl bg-white/75 border border-[#e2e8f0] p-3 space-y-1">
                          <div className="sf-hand-title text-lg font-bold text-[#0f172a]">
                            <span className="sf-hl-blue">{item.title}</span>
                          </div>
                          {item.chain && (
                            <div className="font-mono text-xs sm:text-sm font-bold text-[#0369a1] bg-[#f0f9ff] px-2.5 py-1 rounded-lg">
                              {item.chain}
                            </div>
                          )}
                          {showAllDetails && item.plain && (
                            <div className="sf-hand-body text-sm sm:text-base text-[#334155]">→ {item.plain}</div>
                          )}
                        </div>
                      );
                    }
                    return (
                      <div key={i} className="sf-hand-body text-base sm:text-[17px] leading-relaxed text-[#1f2937] flex items-start gap-2.5">
                        <span className="text-[#ec4899] font-bold mt-0.5 select-none">•</span>
                        <span>{item.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Green Highlighter Formulas Box */}
                {showAllDetails && page.formulas.length > 0 && (
                  <div className="rounded-xl bg-[#ecfdf5] border border-[#86efac] p-4 space-y-1.5">
                    <div className="sf-hand-title text-base font-bold text-[#065f46]">
                      <span className="sf-hl-green">{isEn ? '📐 Formulas & Calculation Blocks' : '📐 Formeln & Rechen-Bausteine'}</span>
                    </div>
                    <ul className="space-y-1">
                      {page.formulas.map((f, idx) => (
                        <li key={idx} className="sf-hand-body text-sm sm:text-base text-[#064e3b] flex items-start gap-2">
                          <span className="font-bold">→</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Blue Highlighter Examples + Pink Exam Traps side-by-side */}
                {showAllDetails && (page.examples.length > 0 || page.traps.length > 0) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    {page.examples.length > 0 && (
                      <div className="rounded-xl bg-[#f0f9ff] border border-[#7dd3fc] p-3.5 space-y-1">
                        <div className="sf-hand-title text-base font-bold text-[#0c4a6e]">
                          <span className="sf-hl-blue">{isEn ? '💡 Example / Memory Hook' : '💡 Beispiel / Eselsbrücke'}</span>
                        </div>
                        {page.examples.map((ex, idx) => (
                          <p key={idx} className="sf-hand-body text-sm sm:text-[15.5px] text-[#1e3a8a] leading-snug">
                            {ex}
                          </p>
                        ))}
                      </div>
                    )}
                    {page.traps.length > 0 && (
                      <div className="rounded-xl bg-[#fff1f2] border border-[#fda4af] p-3.5 space-y-1">
                        <div className="sf-hand-title text-base font-bold text-[#9f1239]">
                          <span className="sf-hl-pink">{isEn ? '⚠️ Exam Trap (Watch Out!)' : '⚠️ Klausur-Falle (Nicht reinfallen!)'}</span>
                        </div>
                        {page.traps.map((tr, idx) => (
                          <p key={idx} className="sf-hand-body text-sm sm:text-[15.5px] text-[#881337] leading-snug">
                            • {tr}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Bottom Sheet Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-[#e5dfd3] text-xs text-[#64748b] sf-hand-body">
                  <span>StudyFlow · {tabMeta.label}</span>
                  <span>{isEn ? `Page ${page.pageNo} of ${pages.length}` : `Seite ${page.pageNo} von ${pages.length}`}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
