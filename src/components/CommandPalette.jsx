import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search, X, BookOpen, Sparkles, Headphones, Car, Link2, Layers,
  FileCheck2, Flame, Brain, Bot, Sun, Moon, ArrowRight, Command
} from 'lucide-react';
import { SUBJECTS } from '../data';
import { STEP_BY_STEP_CHAINS as STEP_CHAINS } from '../data/stepByStepChains';

/**
 * StudyFlow Spotlight / Command Palette (⌘K / Ctrl+K)
 * Sofortsuche über alle 5 Fächer, 33 Lektionen, 15 Wirkungsketten,
 * 34 SimpleClub-Audio-Episoden & alle Lern-Tools.
 */
export default function CommandPalette({
  open,
  onClose,
  onOpenSubject,
  onOpenLesson,
  onOpenPodcast,
  onOpenView,
  lightMode,
  onToggleLightMode,
}) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [podcasts, setPodcasts] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIdx(0);
    setTimeout(() => inputRef.current?.focus(), 30);
    if (podcasts.length === 0) {
      fetch(`${import.meta.env.BASE_URL}podcasts/podcasts_meta.json`)
        .then((r) => (r.ok ? r.json() : []))
        .then((data) => { if (Array.isArray(data)) setPodcasts(data); })
        .catch(() => {});
    }
  }, [open, podcasts.length]);

  const items = useMemo(() => {
    const list = [
      // Top Actions / Tools
      { id: 'act-swarm', group: 'AI & Fokus', title: 'AI-Lern-Swarm (4 Agenten)', subtitle: 'Diagnose-Scout · Prüfer · Eselsbrücken · Flow-Sprint', icon: Bot, badge: 'SWARM', action: () => onOpenView({ type: 'swarm' }) },
      { id: 'act-paper', group: 'Zusammenfassung', title: 'Textmarker-Blätter (Papier-Zusammenfassung)', subtitle: 'Handschriftliche Collegeblock-Zusammenfassung aller Folien für alle 5 Fächer', icon: Sparkles, badge: 'Papier', action: () => onOpenView({ type: 'paper-notes', subject: 'wp' }) },
      { id: 'act-worksheets', group: 'Prüfung', title: 'Klausur-Arbeitsblätter (DIN A4 Druckvorlage)', subtitle: 'WP (90 P.), IUF, PRM, CC (EN) & UPS mit Rechen-/Zeichenfeldern + Lösungen', icon: FileCheck2, badge: 'A4', action: () => onOpenView({ type: 'worksheets', subject: 'wp' }) },
      { id: 'act-masters', group: 'Masterblätter', title: '5 Fach-Masterblätter (Original-Folien)', subtitle: 'WP, IUF, PRM, CC & UPS mit ausgefüllten Folien', icon: Layers, badge: '5 Fächer', action: () => onOpenView({ type: 'subject-masters', subject: 'wp' }) },
      { id: 'act-graphs', group: 'Masterblätter', title: 'Graphen-Master-Blatt (37 Karten)', subtitle: 'Alle Diagramme, Zoom & Original-Folien', icon: Sparkles, badge: '37', action: () => onOpenView({ type: 'graph-master' }) },
      { id: 'act-iuf-models', group: 'Masterblätter', title: 'IUF Modelle (22 visuell)', subtitle: 'Bleicher, Fiedler, EVA, BCG, Porter, Blue Ocean, Wörz', icon: BookOpen, badge: '22', action: () => onOpenView({ type: 'iuf-models' }) },
      { id: 'act-chains', group: 'Trainer', title: 'Ketten- & Formel-Trainer (Schritt für Schritt)', subtitle: '15 WP-Wirkungsketten + Abkürzungen + Rechnen', icon: Link2, badge: '15', action: () => onOpenView({ type: 'chain-trainer' }) },
      { id: 'act-car', group: 'Audio', title: 'Auto-Modus (CarPlay · SimpleClub-Stimmen)', subtitle: '34 Episoden · 100 % Folien-Abdeckung · Sperrbildschirm', icon: Car, badge: '34 Audio', action: () => onOpenView({ type: 'car-mode' }) },
      { id: 'act-exams', group: 'Prüfung', title: 'Altklausuren & Klausur-Simulator', subtitle: '5 Fächer unter echten Prüfungsbedingungen', icon: FileCheck2, badge: '5', action: () => onOpenView({ type: 'exams' }) },
      { id: 'act-blitz', group: 'Prüfung', title: 'Klausur-Sprint (3 Leben)', subtitle: 'Schnelle ADHS-Abfrage mit Zeitdruck', icon: Flame, badge: 'Sprint', action: () => onOpenView({ type: 'blitz' }) },
      { id: 'act-swipe', group: 'Trainer', title: 'Swipe-Karten (85+)', subtitle: 'Tinder-Style Karteikarten für schnelles Wiederholen', icon: Layers, badge: '85+', action: () => onOpenView({ type: 'swipe' }) },
      { id: 'act-methods', group: 'Lernen', title: 'Lernmethoden-Hub', subtitle: 'Active Recall, Feynman, Interleaving & Spaced Repetition', icon: Brain, badge: '5', action: () => onOpenView({ type: 'methods' }) },
      { id: 'act-theme', group: 'Einstellungen', title: lightMode ? 'Zu Dark Mode wechseln' : 'Zu White Mode (Hell) wechseln', subtitle: 'Globales Farbschema sofort umschalten', icon: lightMode ? Moon : Sun, badge: 'Theme', action: () => onToggleLightMode() },
    ];

    // 5 Subjects + 33 Lessons
    for (const s of SUBJECTS) {
      list.push({
        id: `sub-${s.id}`,
        group: 'Fächer',
        title: `${s.short}: ${s.name}`,
        subtitle: `${s.lessons.length} Lektionen · ${s.prof || ''}`,
        icon: BookOpen,
        badge: s.short,
        keywords: `${s.id} ${s.short} ${s.name} ${s.prof || ''}`,
        action: () => onOpenSubject(s.id),
      });
      for (const l of s.lessons) {
        list.push({
          id: `les-${l.id}`,
          group: `Lektionen (${s.short})`,
          title: `${s.short} · ${l.title}`,
          subtitle: l.subtitle || l.summary?.tldr || `Lektion ${l.number || ''}`,
          icon: BookOpen,
          badge: l.id.toUpperCase(),
          keywords: `${s.short} ${s.name} ${l.title} ${l.subtitle || ''} ${(l.summary?.tldr || '')}`,
          action: () => onOpenLesson(s.id, l.id),
        });
      }
    }

    // 15 Step-by-Step Chains
    for (const ch of STEP_CHAINS) {
      list.push({
        id: `chain-${ch.id}`,
        group: 'Wirkungsketten',
        title: ch.title,
        subtitle: ch.shortChain || ch.subtitle || 'Schritt-für-Schritt Wirkungskette',
        icon: Link2,
        badge: 'Kette',
        keywords: `${ch.title} ${ch.shortChain || ''} ${ch.category || ''} ${ch.plainSummary || ''}`,
        action: () => onOpenView({ type: 'chain-trainer' }),
      });
    }

    // 34 Audio Episodes
    for (const ep of podcasts) {
      const mins = Math.max(1, Math.round((ep.durationSec || 0) / 60));
      list.push({
        id: `pod-${ep.id}`,
        group: 'Audio & Podcasts (SimpleClub)',
        title: ep.title,
        subtitle: ep.subtitle || `${mins} Min. · ${(ep.subjectId || 'Alle').toUpperCase()}`,
        icon: Headphones,
        badge: `${mins}m`,
        keywords: `${ep.title} ${ep.subtitle || ''} ${ep.subjectId || ''} ${(ep.chapters || []).map((c) => c.title).join(' ')}`,
        action: () => onOpenPodcast(ep.id),
      });
    }

    return list;
  }, [podcasts, lightMode, onOpenSubject, onOpenLesson, onOpenPodcast, onOpenView, onToggleLightMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    const terms = q.split(/\s+/).filter(Boolean);
    return items
      .filter((it) => {
        const hay = `${it.title} ${it.subtitle || ''} ${it.group} ${it.badge || ''} ${it.keywords || ''}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 18);
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/65 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-[#11151d] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-5 h-5 text-sky-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Suche nach Pigou, BCG, Fiedler, Cash-Flow, Stacey, Audio, Lektion..."
            className="flex-1 bg-transparent text-white placeholder:text-slate-500 text-base focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/10 text-[11px] font-mono text-slate-400">
            ESC
          </kbd>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              Keine Treffer für „{query}“. Probier z. B. <span className="text-sky-400 font-semibold">Pigou</span>, <span className="text-sky-400 font-semibold">BCG</span>, <span className="text-sky-400 font-semibold">IS-LM</span> oder <span className="text-sky-400 font-semibold">Swarm</span>.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500/20 border border-sky-400/40 text-white'
                      : 'border border-transparent text-slate-300 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? 'bg-sky-500 text-white' : 'bg-white/[0.06] text-slate-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{item.title}</div>
                      <div className="text-xs text-slate-400 truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/[0.08] text-slate-300">
                      {item.badge || item.group}
                    </span>
                    {isSelected && <ArrowRight className="w-3.5 h-3.5 text-sky-400" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-5 py-2.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1"><Command className="w-3 h-3" />K Suche</span>
            <span>↑↓ Navigieren</span>
            <span>↵ Öffnen</span>
          </div>
          <span>{items.length} Einträge durchsuchbar</span>
        </div>
      </div>
    </div>
  );
}
