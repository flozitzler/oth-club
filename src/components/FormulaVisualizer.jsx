import React from 'react';
import { Calculator, Compass, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { getFormulasForLesson } from '../data/glossary';
import FormulaLab from './FormulaLab';

const ROLE_STYLES = {
  result: 'bg-[#30d158]/20 border-[#30d158]/45 text-[#30d158]',
  accent: 'bg-[#0a84ff]/20 border-[#0a84ff]/45 text-[#64d2ff]',
  highlight: 'bg-[#ff9f0a]/20 border-[#ff9f0a]/45 text-[#ffd60a]',
  var: 'bg-white/[0.08] border-white/[0.15] text-[#f5f5f7]',
  op: 'bg-transparent border-transparent text-[#8e8e93] px-1',
};

export function FormulaCard({ formula }) {
  return (
    <div className="rounded-[24px] apple-glass p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[10px] bg-[#0a84ff]/20 text-[#64d2ff] flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64d2ff]">
              {formula.subject} · Visuelle Formel-Erklärung
            </div>
            <h3 className="text-base font-semibold text-[#f5f5f7] tracking-[-0.015em]">
              {formula.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Visual Color-Coded Formula Equation Blocks */}
      <div className="p-4 rounded-2xl bg-black/50 border border-white/[0.08] space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {(formula.parts || []).map((p, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span
                className={`px-3 py-1.5 rounded-xl border font-mono text-xs sm:text-sm font-semibold ${
                  ROLE_STYLES[p.role] || ROLE_STYLES.var
                }`}
              >
                {p.text}
              </span>
              {p.label && (
                <span className="text-[10px] text-[#98989d] mt-1 font-medium text-center">
                  {p.label}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="text-[11px] font-mono text-[#8e8e93] pt-2 border-t border-white/[0.06]">
          Kurzform: {formula.equation}
        </div>
      </div>

      {/* Interactive Visual Formula Lab (live sliders, bars & curves) */}
      <FormulaLab formulaId={formula.id} />

      {/* Every Single Variable Explained */}
      <div className="space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8e8e93]">
          Jede Variable &amp; Abkürzung erklärt
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {formula.variables.map((v) => (
            <div
              key={v.sym}
              className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.07] space-y-0.5"
            >
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-lg bg-[#0a84ff]/15 text-[#64d2ff] font-mono text-xs font-semibold">
                  {v.sym}
                </span>
                <span className="text-xs font-semibold text-[#f5f5f7]">{v.name}</span>
              </div>
              <p className="text-[11px] text-[#98989d] leading-relaxed pt-0.5">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Practical Purpose: "Wofür setze ich die Formel ein? Was bringt sie?" */}
      <div className="p-3.5 rounded-2xl bg-[#0a84ff]/10 border border-[#0a84ff]/25 space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#64d2ff]">
          <Compass className="w-3.5 h-3.5" /> Wofür setze ich das ein? Was bringt mir das?
        </div>
        <p className="text-xs text-[#e5e5ea] leading-relaxed">{formula.purpose}</p>
      </div>

      {/* Concrete Example + Exam Trap */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-3.5 rounded-2xl bg-[#30d158]/10 border border-[#30d158]/25 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#30d158]">
            <CheckCircle2 className="w-3.5 h-3.5" /> Konkretes Rechenbeispiel
          </div>
          <p className="text-xs text-[#e5e5ea] leading-relaxed">{formula.example}</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-[#ff375f]/10 border border-[#ff375f]/25 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#ff375f]">
            <AlertTriangle className="w-3.5 h-3.5" /> Typische Klausurfalle
          </div>
          <p className="text-xs text-[#e5e5ea] leading-relaxed">{formula.trap}</p>
        </div>
      </div>
    </div>
  );
}

export default function FormulaVisualizer({ lessonId }) {
  const formulas = getFormulasForLesson(lessonId);
  if (formulas.length === 0) return null;

  return (
    <div className="space-y-4">
      {formulas.map((f) => (
        <FormulaCard key={f.id} formula={f} />
      ))}
    </div>
  );
}
