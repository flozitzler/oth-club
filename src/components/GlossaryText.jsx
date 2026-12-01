import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, X, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { ABBREVIATIONS, extractLessonAbbreviations } from '../data/glossary';

// Sort longest abbreviations first so "IS-LM" matches before "IS" and "DB III" before "DB I"
const SORTED_ABBRS = [...ABBREVIATIONS].sort((a, b) => b.abbr.length - a.abbr.length);

function buildAbbrRegex(subjectShort) {
  const candidates = SORTED_ABBRS.filter(
    (item) => item.abbr.length >= 3 || !subjectShort || item.subject === subjectShort
  );
  const pattern = candidates
    .map((item) => item.abbr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'))
    .join('|');
  return new RegExp(`(?<![A-Za-zÄÖÜäöüß0-9])(${pattern})(?![A-Za-zÄÖÜäöüß0-9])`, 'g');
}

function findEntry(token, subjectShort) {
  const norm = token.replace(/\s+/g, ' ').trim().toUpperCase();
  const exactSubject = ABBREVIATIONS.find(
    (a) => a.abbr.toUpperCase() === norm && (!subjectShort || a.subject === subjectShort)
  );
  if (exactSubject) return exactSubject;
  return ABBREVIATIONS.find((a) => a.abbr.toUpperCase() === norm) || null;
}

function InlineAbbrChip({ token, entry }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('touchstart', onClickOutside);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('touchstart', onClickOutside);
    };
  }, [open]);

  return (
    <span ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="inline items-center border-b border-dotted border-[#64d2ff]/80 text-[#f5f5f7] font-semibold hover:text-[#64d2ff] transition cursor-help px-0.5 rounded-sm bg-[#0a84ff]/10"
        title={`${entry.abbr} = ${entry.full}`}
      >
        {token}
      </button>
      {open && (
        <span
          onClick={(e) => e.stopPropagation()}
          className="absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 max-w-[85vw] p-3.5 rounded-2xl bg-[#1c1c1e]/98 border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.75)] backdrop-blur-2xl text-left font-normal text-xs leading-relaxed block animate-slide-up"
        >
          <span className="flex items-center justify-between gap-2 mb-1">
            <span className="font-semibold text-[#64d2ff] text-[13px]">{entry.abbr}</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.08] text-[#98989d] font-medium">
              {entry.subject}
            </span>
          </span>
          <span className="block font-semibold text-[#f5f5f7] text-[12px] mb-1">
            {entry.full}
          </span>
          <span className="block text-[#d1d1d6] mb-1.5">{entry.meaning}</span>
          <span className="block text-[11px] text-[#30d158] bg-[#30d158]/10 border border-[#30d158]/20 rounded-xl px-2.5 py-1.5">
            <strong>Wofür?</strong> {entry.usage}
          </span>
        </span>
      )}
    </span>
  );
}

export default function GlossaryText({ text, subjectShort = '', className = '' }) {
  if (!text) return null;
  const str = String(text);
  const regex = buildAbbrRegex(subjectShort);
  const parts = [];
  let lastIdx = 0;
  let match;

  while ((match = regex.exec(str)) !== null) {
    const token = match[0];
    const entry = findEntry(token, subjectShort);
    if (!entry) continue;
    if (match.index > lastIdx) {
      parts.push(<React.Fragment key={`t-${lastIdx}`}>{str.slice(lastIdx, match.index)}</React.Fragment>);
    }
    parts.push(<InlineAbbrChip key={`a-${match.index}`} token={token} entry={entry} />);
    lastIdx = match.index + token.length;
  }

  if (lastIdx < str.length) {
    parts.push(<React.Fragment key={`t-${lastIdx}`}>{str.slice(lastIdx)}</React.Fragment>);
  }

  return <span className={className}>{parts}</span>;
}

// Immer sichtbare Abkürzungs-Legende für die aktuelle Lektion!
export function LessonGlossaryStrip({ lesson, subjectShort, defaultExpanded = false }) {
  const items = extractLessonAbbreviations(lesson, subjectShort);
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [selected, setSelected] = useState(null);

  if (items.length === 0) return null;

  return (
    <div className="rounded-[22px] apple-glass p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-2 text-xs font-semibold text-[#64d2ff] cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          <span>Abkürzungen in dieser Lektion ({items.length}) – jederzeit antippen</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        <span className="text-[11px] text-[#8e8e93] flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" /> Auch direkt im Text unterstrichen
        </span>
      </div>

      {/* Compact Chips always visible so every abbreviation is 1 tap away */}
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => {
          const isSel = selected?.abbr === item.abbr;
          return (
            <button
              key={item.abbr}
              type="button"
              onClick={() => setSelected(isSel ? null : item)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer border ${
                isSel
                  ? 'bg-[#0a84ff] text-white border-[#0a84ff] shadow-sm'
                  : 'bg-white/[0.06] text-[#f5f5f7] border-white/[0.08] hover:bg-white/[0.12]'
              }`}
            >
              <span className="font-semibold">{item.abbr}</span>
              <span className={`ml-1.5 text-[11px] ${isSel ? 'text-white/85' : 'text-[#98989d]'}`}>
                = {item.full.split('(')[0].trim()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detailed card when user taps any chip */}
      {selected && (
        <div className="p-3.5 rounded-2xl bg-black/45 border border-[#0a84ff]/35 space-y-1.5 animate-slide-up">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-semibold text-[#f5f5f7]">
              <span className="text-[#64d2ff] mr-1.5">{selected.abbr}</span>
              — {selected.full}
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="p-1 rounded-full hover:bg-white/10 text-[#8e8e93] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-[#d1d1d6] leading-relaxed">{selected.meaning}</p>
          <div className="text-xs text-[#30d158] bg-[#30d158]/10 border border-[#30d158]/20 rounded-xl px-3 py-2">
            <strong>Wofür brauchst du das?</strong> {selected.usage}
          </div>
        </div>
      )}

      {/* Full expanded table view */}
      {expanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/[0.08]">
          {items.map((item) => (
            <div
              key={item.abbr}
              className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.07] space-y-1"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-semibold text-xs text-[#64d2ff]">{item.abbr}</span>
                <span className="text-xs font-semibold text-[#f5f5f7]">{item.full}</span>
              </div>
              <p className="text-[11px] text-[#d1d1d6] leading-relaxed">{item.meaning}</p>
              <p className="text-[11px] text-[#30d158]">→ {item.usage}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
