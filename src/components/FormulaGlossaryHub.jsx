import React, { useMemo, useState } from 'react';
import { Search, Calculator, BookOpen, X } from 'lucide-react';
import { ABBREVIATIONS, FORMULAS } from '../data/glossary';
import { FormulaCard } from './FormulaVisualizer';

const SUBJECT_TABS = ['Alle', 'WP', 'IUF', 'PRM', 'CC', 'UPS'];

export default function FormulaGlossaryHub() {
  const [tab, setTab] = useState('formulas'); // 'formulas' | 'abbr'
  const [subject, setSubject] = useState('Alle');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const filteredFormulas = useMemo(() => {
    return FORMULAS.filter((f) => {
      if (subject !== 'Alle' && f.subject !== subject) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        f.equation.toLowerCase().includes(q) ||
        f.purpose.toLowerCase().includes(q) ||
        f.variables.some((v) => v.sym.toLowerCase().includes(q) || v.name.toLowerCase().includes(q))
      );
    });
  }, [subject, q]);

  const filteredAbbrs = useMemo(() => {
    return ABBREVIATIONS.filter((a) => {
      if (subject !== 'Alle' && a.subject !== subject) return false;
      if (!q) return true;
      return (
        a.abbr.toLowerCase().includes(q) ||
        a.full.toLowerCase().includes(q) ||
        a.meaning.toLowerCase().includes(q) ||
        a.usage.toLowerCase().includes(q)
      );
    });
  }, [subject, q]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-[#0a84ff]">
          StudyFlow · Nachschlagewerk für alle 5 Prüfungsfächer
        </div>
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#f5f5f7]">
          Formeln &amp; Abkürzungen – einfach &amp; visuell erklärt
        </h1>
        <p className="text-sm text-[#98989d]">
          Jede Formel zerlegt in Bausteine, Variablen, Einsatz-Nutzen &amp; Rechenbeispiel – plus alle {ABBREVIATIONS.length} Abkürzungen aus WP, IUF, PRM, CC &amp; UPS.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="p-4 rounded-[24px] apple-glass space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Apple Segmented Switch */}
          <div className="inline-flex p-1 rounded-full bg-white/[0.07] border border-white/[0.08] text-xs">
            <button
              onClick={() => setTab('formulas')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-semibold transition cursor-pointer ${
                tab === 'formulas' ? 'bg-[#0a84ff] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" /> Visuelle Formeln ({filteredFormulas.length})
            </button>
            <button
              onClick={() => setTab('abbr')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-semibold transition cursor-pointer ${
                tab === 'abbr' ? 'bg-[#0a84ff] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Abkürzungen ({filteredAbbrs.length})
            </button>
          </div>

          {/* Search Field */}
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#8e8e93] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Suche z. B. IS-LM, EVA, CPI, HKU, AfA..."
              className="w-full pl-9 pr-8 py-2 rounded-full bg-black/45 border border-white/[0.1] text-xs text-[#f5f5f7] placeholder-[#636366] focus:outline-none focus:border-[#0a84ff]"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8e8e93] hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Subject Pills */}
        <div className="flex flex-wrap gap-1.5">
          {SUBJECT_TABS.map((s) => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                subject === s
                  ? 'bg-[#f5f5f7] text-black font-semibold'
                  : 'bg-white/[0.06] text-[#d1d1d6] hover:bg-white/[0.12]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {tab === 'formulas' ? (
        <div className="space-y-4">
          {filteredFormulas.length === 0 ? (
            <div className="p-8 rounded-[24px] apple-glass text-center text-sm text-[#98989d]">
              Keine passende Formel gefunden – probier einen anderen Suchbegriff oder wechsle zu „Abkürzungen“.
            </div>
          ) : (
            filteredFormulas.map((f) => <FormulaCard key={f.id} formula={f} />)
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredAbbrs.map((a) => (
            <div
              key={`${a.subject}-${a.abbr}`}
              className="p-4 rounded-[22px] apple-glass space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#0a84ff]/20 text-[#64d2ff] font-mono text-sm font-semibold">
                    {a.abbr}
                  </span>
                  <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.08] text-[#98989d]">
                    {a.subject}
                  </span>
                </div>
                <div className="text-sm font-semibold text-[#f5f5f7]">{a.full}</div>
                <p className="text-xs text-[#d1d1d6] leading-relaxed">{a.meaning}</p>
              </div>
              <div className="text-[11px] text-[#30d158] bg-[#30d158]/10 border border-[#30d158]/20 rounded-xl px-3 py-2">
                <strong>Wofür einsetzen?</strong> {a.usage}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
