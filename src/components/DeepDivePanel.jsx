import React, { useState } from 'react';
import { BookMarked, ChevronDown, ChevronUp, CheckCircle2, Quote, Lightbulb, ArrowRight } from 'lucide-react';
import { DEEP_DIVE } from '../data/deepDive';
import GlossaryText from './GlossaryText';

export default function DeepDivePanel({ lessonId, subjectShort, onAwardXp, compact = false }) {
  const sections = DEEP_DIVE[lessonId] || [];
  const [openIdx, setOpenIdx] = useState(0);
  const [readMap, setReadMap] = useState({});

  if (sections.length === 0) return null;

  const markRead = (idx) => {
    if (readMap[idx]) return;
    setReadMap((prev) => ({ ...prev, [idx]: true }));
    if (onAwardXp) onAwardXp(15);
  };

  const readCount = Object.keys(readMap).length;

  return (
    <div className={`rounded-[24px] apple-glass ${compact ? 'p-4' : 'p-5'} space-y-3.5 border border-[#0a84ff]/25`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[10px] bg-[#5e5ce6]/20 text-[#a5b4fc] flex items-center justify-center">
            <BookMarked className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#a5b4fc]">
              Bildlicher Deep-Dive · 100 % Folien-Tiefe
            </div>
            <h3 className="text-base font-semibold text-[#f5f5f7]">
              Alltagsbilder, Wirkungsketten &amp; alle Folien-Details
            </h3>
          </div>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.06] text-[#98989d]">
          {readCount} / {sections.length} Blöcke abgehakt
        </span>
      </div>

      <div className="space-y-2.5">
        {sections.map((sec, idx) => {
          const isOpen = openIdx === idx;
          const isDone = !!readMap[idx];
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition overflow-hidden ${
                isDone
                  ? 'bg-[#30d158]/[0.06] border-[#30d158]/35'
                  : 'bg-black/40 border-white/[0.08]'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-white/[0.03] transition"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-[#64d2ff]">{sec.slideRef}</div>
                  <div className="text-sm font-semibold text-[#f5f5f7] leading-snug flex items-center gap-2">
                    <span>{sec.title}</span>
                    {isDone && <CheckCircle2 className="w-4 h-4 text-[#30d158] shrink-0" />}
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#8e8e93] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#8e8e93] shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2.5 space-y-3.5 border-t border-white/[0.06] text-xs sm:text-[13px] text-[#e5e5ea] leading-relaxed">
                  {/* Vivid Visual Everyday Analogy Banner */}
                  {sec.analogy && (
                    <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#ff9f0a]/15 via-[#ff9f0a]/8 to-transparent border border-[#ff9f0a]/35 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#ffd60a] flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" /> Bildlich vorgestellt (Sofort im Kopf!)
                      </div>
                      <p className="text-[13px] text-white font-medium leading-snug">{sec.analogy}</p>
                    </div>
                  )}

                  {/* Visual Connected Causal Flowchain */}
                  {sec.flow && sec.flow.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                      {sec.flow.map((stepTxt, fIdx) => (
                        <React.Fragment key={fIdx}>
                          <div className="px-2.5 py-1.5 rounded-xl bg-[#0a84ff]/15 border border-[#0a84ff]/35 text-[11.5px] font-semibold text-[#e5e5ea] flex items-center gap-1.5">
                            <span className="w-4 h-4 rounded-full bg-[#0a84ff] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                              {fIdx + 1}
                            </span>
                            <span>{stepTxt}</span>
                          </div>
                          {fIdx < sec.flow.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#64d2ff] shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}

                  {/* Visual Bullet Cards */}
                  <div className="grid grid-cols-1 gap-2">
                    {sec.points.map((pt, pIdx) => {
                      const colonIdx = pt.indexOf(':');
                      const hasLead = colonIdx > 0 && colonIdx < 52;
                      return (
                        <div
                          key={pIdx}
                          className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-2.5"
                        >
                          <span className="w-5 h-5 rounded-lg bg-[#0a84ff]/20 text-[#64d2ff] font-mono text-[10px] font-bold flex items-center justify-center mt-0.5 shrink-0">
                            {pIdx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            {hasLead ? (
                              <>
                                <strong className="text-white">{pt.slice(0, colonIdx + 1)}</strong>{' '}
                                <GlossaryText text={pt.slice(colonIdx + 1).trim()} subjectShort={subjectShort} />
                              </>
                            ) : (
                              <GlossaryText text={pt} subjectShort={subjectShort} />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {sec.table && (
                    <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-white/[0.06] text-[#f5f5f7]">
                            {sec.table.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-3 py-2 font-semibold border-b border-white/[0.08]">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-white/[0.02]">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-3 py-2 text-[#d1d1d6]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.examPhrase && (
                    <div className="p-3 rounded-xl bg-[#ff9f0a]/10 border border-[#ff9f0a]/30 text-[#ffd60a] text-xs space-y-1">
                      <div className="font-bold uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                        <Quote className="w-3 h-3" /> Klausur-Formulierung (volle Punktzahl)
                      </div>
                      <p className="text-[#f5f5f7] italic leading-relaxed">{sec.examPhrase}</p>
                    </div>
                  )}

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => markRead(idx)}
                      disabled={isDone}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                        isDone
                          ? 'bg-[#30d158]/20 text-[#30d158] cursor-default'
                          : 'bg-[#0a84ff] hover:bg-[#409cff] text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isDone ? 'Durchgearbeitet (+15 XP)' : 'Verstanden & abhaken (+15 XP)'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
