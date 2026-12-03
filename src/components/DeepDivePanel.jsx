import React, { useState } from 'react';
import { BookMarked, CheckCircle2, Quote, Lightbulb, ArrowRight } from 'lucide-react';
import { DEEP_DIVE } from '../data/deepDive';
import GlossaryText from './GlossaryText';

/**
 * StudyFlow DeepDivePanel — Clean tabbed single-block view for effortless scanning:
 * 1. Horizontal section tabs (1..N) with checkmarks
 * 2. Compact visual analogy ('Bildlich vorgestellt')
 * 3. Horizontal Flow-Chain ('Wirkungskette')
 * 4. Scannable bold-lead cards + optional tables + exam phrase
 */
export default function DeepDivePanel({ lessonId, subjectShort, onAwardXp, compact = false }) {
  const sections = DEEP_DIVE[lessonId] || [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [readMap, setReadMap] = useState({});

  if (sections.length === 0) return null;

  const safeIdx = Math.min(activeIdx, sections.length - 1);
  const sec = sections[safeIdx];
  const isDone = !!readMap[safeIdx];
  const readCount = Object.keys(readMap).length;

  const markRead = (idx) => {
    if (readMap[idx]) return;
    setReadMap((prev) => ({ ...prev, [idx]: true }));
    if (onAwardXp) onAwardXp(15);
  };

  return (
    <div className={`rounded-[24px] bg-[#141923] border border-[#75c5b5]/25 ${compact ? 'p-4' : 'p-5'} space-y-4`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[10px] bg-[#75c5b5]/15 text-[#75c5b5] flex items-center justify-center shrink-0">
            <BookMarked className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#75c5b5]">
              StudyFlow Deep-Dive · 100 % Folien-Tiefe
            </div>
            <h3 className="text-base font-bold text-white leading-tight">
              Klar strukturiert: Bild · Flow · Kernpunkte
            </h3>
          </div>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.06] text-[#98a2b3]">
          {readCount} / {sections.length} abgehakt
        </span>
      </div>

      {/* Clean Horizontal Section Switcher Pills (Focus on ONE crisp block at a time!) */}
      <div className="flex flex-wrap gap-1.5 pb-1 border-b border-white/[0.07]">
        {sections.map((s, idx) => {
          const active = idx === safeIdx;
          const done = !!readMap[idx];
          const shortTitle = s.title.replace(/^\d+\.\d+\s*/, '').split('(')[0].trim();
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 ${
                active
                  ? 'bg-[#75c5b5] text-slate-950 shadow-sm'
                  : done
                  ? 'bg-[#30d158]/12 border border-[#30d158]/30 text-[#30d158] hover:bg-[#30d158]/20'
                  : 'bg-white/[0.05] text-[#cbd5e1] hover:bg-white/[0.1] hover:text-white'
              }`}
            >
              <span className="font-mono text-[10px] opacity-80">{idx + 1}.</span>
              <span className="truncate max-w-[190px]">{shortTitle}</span>
              {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Active Deep-Dive Block */}
      <div key={safeIdx} className="space-y-3.5 animate-slide-up">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[10.5px] font-mono text-[#75c5b5]">{sec.slideRef}</div>
            <h4 className="text-sm sm:text-base font-bold text-white">{sec.title}</h4>
          </div>
          {!isDone ? (
            <button
              type="button"
              onClick={() => markRead(safeIdx)}
              className="px-3 py-1.5 rounded-xl bg-[#75c5b5]/15 hover:bg-[#75c5b5]/25 border border-[#75c5b5]/35 text-[#75c5b5] text-xs font-bold cursor-pointer transition inline-flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Sitzt! (+15 XP)
            </button>
          ) : (
            <span className="px-3 py-1 rounded-full bg-[#30d158]/15 border border-[#30d158]/35 text-[#30d158] text-xs font-bold inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Abgehakt
            </span>
          )}
        </div>

        {/* 1. Vivid Everyday Analogy */}
        {sec.analogy && (
          <div className="p-3.5 rounded-2xl bg-[#e8743b]/10 border border-[#e8743b]/30 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#fb923c] flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" /> Bildlich vorgestellt
            </div>
            <p className="text-xs sm:text-[13.5px] text-white font-medium leading-relaxed">{sec.analogy}</p>
          </div>
        )}

        {/* 2. Connected StudyFlow Step Chain */}
        {sec.flow && sec.flow.length > 0 && (
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex flex-wrap items-center gap-1.5">
            {sec.flow.map((stepTxt, fIdx) => (
              <React.Fragment key={fIdx}>
                <div className="px-2.5 py-1.5 rounded-xl bg-[#1a2232] border border-[#75c5b5]/30 text-xs font-semibold text-[#f4f6fa] flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#75c5b5] text-slate-950 text-[10px] font-extrabold flex items-center justify-center shrink-0">
                    {fIdx + 1}
                  </span>
                  <span>{stepTxt}</span>
                </div>
                {fIdx < sec.flow.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#e8743b] shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* 3. Scannable Bold-Lead Cards (2-col on desktop for airy scanning!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {sec.points.map((pt, pIdx) => {
            const colonIdx = pt.indexOf(':');
            const hasLead = colonIdx > 0 && colonIdx < 54;
            return (
              <div
                key={pIdx}
                className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-xs sm:text-[13px] text-[#d0d5dd] leading-relaxed space-y-1"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-[#2b7fff]/20 text-[#7dd3fc] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {pIdx + 1}
                  </span>
                  {hasLead && <strong className="text-white text-[13px]">{pt.slice(0, colonIdx)}</strong>}
                </div>
                <div className="pl-7">
                  <GlossaryText
                    text={hasLead ? pt.slice(colonIdx + 1).trim() : pt}
                    subjectShort={subjectShort}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. Optional Comparison Table */}
        {sec.table && (
          <div className="overflow-x-auto rounded-2xl border border-white/[0.08]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-white/[0.06] text-white">
                  {sec.table.headers.map((h, hIdx) => (
                    <th key={hIdx} className="px-3 py-2 font-bold border-b border-white/[0.08]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {sec.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-white/[0.02]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={`px-3 py-2 ${cIdx === 0 ? 'font-semibold text-white' : 'text-[#d0d5dd]'}`}>
                        <GlossaryText text={cell} subjectShort={subjectShort} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 5. Official Prof Exam Phrase */}
        {sec.examPhrase && (
          <div className="p-3.5 rounded-2xl bg-[#75c5b5]/10 border border-[#75c5b5]/30 flex items-start gap-2.5 text-xs sm:text-[13px] text-[#e2f5f1]">
            <Quote className="w-4 h-4 text-[#75c5b5] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#75c5b5] block mb-0.5">
                Muster-Formulierung für die Klausur
              </span>
              <span className="italic leading-relaxed">{sec.examPhrase}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
