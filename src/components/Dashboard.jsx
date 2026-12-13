import React, { useState } from 'react';
import {
  Flame, Sparkles, Calendar, Play, Headphones, ArrowRight, CheckCircle2,
  Zap, Clock, Pencil, Layers, Edit3, FileCheck2, Waves, Radio,
  Film, User, BookOpen, Brain, SlidersHorizontal, Circle
} from 'lucide-react';
import { SUBJECTS, CATCHUP_PLAN, getAllLessons } from '../data';
import { FOCUS_SOUNDS } from '../utils/brownNoise';
import { VISUAL_MODES } from './AmbientBackdrop';
import { StudyFlowLogo, StudyFlowWaveBg } from './StudyFlowLogo';

/**
 * StudyFlow Minimalist Home Dashboard:
 * - Zero overwhelm on landing: Hero + 3 clean Home Tabs (Fächer | Prüfungs-Tools | 6-Wochen-Plan & Fokus)
 * - 100% of all unique features, customization, vibes, sounds & tools preserved (only Share button removed!)
 * - Completely redesigned StudyFlow 6-Week Catch-Up Roadmap (clean interactive W1..W6 stepper!)
 */
export default function Dashboard({
  userName,
  onUpdateName,
  xp,
  dailyXp,
  dailyGoal,
  streak,
  completedLessons,
  wrongIds,
  focusSound,
  visualMode,
  streamMode,
  onSelectFocusSound,
  onSelectVisualMode,
  onApplyVibeCombo,
  onToggleStreamMode,
  onActivateAdhdHardMode,
  onOpenSubject,
  onOpenLesson,
  onOpenPodcast,
  onOpenTrainer,
  onOpenGraphTrainer,
  onOpenGraphMaster,
  onOpenMethods,
  onOpenSwipe,
  onOpenBlitz,
  onOpenExams,
  onOpenGlossary,
  account,
  onOpenAccount,
}) {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userName || '');
  const [homeTab, setHomeTab] = useState('subjects'); // 'subjects' | 'tools' | 'roadmap'
  const [activeWeekIdx, setActiveWeekIdx] = useState(0);

  const allLessons = getAllLessons();
  const totalLessons = allLessons.length;
  const doneCount = completedLessons.length;
  const masteryPct = Math.round((doneCount / totalLessons) * 100);

  const now = new Date();
  const examStart = new Date('2027-01-15T00:00:00');
  const daysLeft = Math.max(1, Math.ceil((examStart - now) / (1000 * 60 * 60 * 24)));

  const orderedLessonIds = CATCHUP_PLAN.flatMap((w) => w.lessons);
  const nextId =
    orderedLessonIds.find((id) => !completedLessons.includes(id)) ||
    allLessons.find((l) => !completedLessons.includes(l.id))?.id ||
    allLessons[0].id;
  const nextLesson = allLessons.find((l) => l.id === nextId) || allLessons[0];

  const level = Math.floor(xp / 250) + 1;
  const levelXp = xp % 250;
  const levelPct = Math.round((levelXp / 250) * 100);
  const dailyPct = Math.min(100, Math.round((dailyXp / Math.max(1, dailyGoal)) * 100));
  const displayName = userName?.trim() || 'OTH-Studi';

  const saveName = (e) => {
    e.preventDefault();
    if (onUpdateName) onUpdateName(nameInput.trim());
    setEditingName(false);
  };

  const activeWeek = CATCHUP_PLAN[activeWeekIdx] || CATCHUP_PLAN[0];

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-slide-up">
      {/* ===== 1. CALM STUDYFLOW HEADER ===== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#75c5b5]">
            <StudyFlowLogo size={20} />
            <span>StudyFlow · 7. Semester OTH Regensburg</span>
          </div>

          {editingName ? (
            <form onSubmit={saveName} className="flex items-center gap-2 pt-0.5">
              <input
                autoFocus
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Dein Vorname..."
                className="px-3.5 py-1.5 rounded-xl bg-[#161a22] border border-[#75c5b5] text-white font-semibold text-lg focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#75c5b5] text-slate-950 text-xs font-bold cursor-pointer"
              >
                Speichern
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-[32px] font-bold tracking-[-0.03em] text-white leading-tight">
                Hey {displayName}, ab in den Flow.
              </h1>
              <button
                onClick={() => { setNameInput(userName || ''); setEditingName(true); }}
                title="Namen anpassen"
                className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-[#98a2b3] hover:text-white cursor-pointer transition"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {onOpenAccount && (
          <button
            onClick={onOpenAccount}
            className="self-start md:self-center flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161a22] hover:bg-[#1f2530] border border-white/[0.1] text-white text-xs font-semibold cursor-pointer transition"
          >
            <User className="w-3.5 h-3.5 text-[#75c5b5]" />
            {account ? account.username : 'Account & Cloud-Sync'}
          </button>
        )}
      </div>

      {/* ===== 1b. CLEAR ADHS GAMIFICATION & EXAM-COUNTDOWN HUD (Level · Streak · XP · Tage) ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Level & Gesamt-XP */}
        <div className="p-3.5 rounded-2xl bg-[#141923] border border-[#75c5b5]/25 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#75c5b5] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Level {level}
            </span>
            <span className="font-mono text-[11px] text-[#98a2b3]">{xp} XP gesamt</span>
          </div>
          <div className="h-2 rounded-full bg-white/[0.07] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0284c7] via-[#2dd4bf] to-[#75c5b5] transition-all duration-500"
              style={{ width: `${Math.max(6, levelPct)}%` }}
            />
          </div>
          <div className="text-[11px] text-[#98a2b3] tabular-nums">
            Noch <strong className="text-white">{250 - levelXp} XP</strong> bis Level {level + 1}
          </div>
        </div>

        {/* Streak */}
        <div className="p-3.5 rounded-2xl bg-[#141923] border border-[#ff9f0a]/25 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#ff9f0a] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" /> Lern-Streak
            </span>
            <span className="text-[11px] text-[#98a2b3]">{doneCount}/{totalLessons} Kap.</span>
          </div>
          <div className="text-xl font-bold text-white tabular-nums leading-tight">
            {streak} {streak === 1 ? 'Tag' : 'Tage'} in Folge
          </div>
          <div className="text-[11px] text-[#98a2b3]">
            Gesamtfortschritt: <strong className="text-[#75c5b5]">{masteryPct}%</strong>
          </div>
        </div>

        {/* Tagesziel XP */}
        <div className="p-3.5 rounded-2xl bg-[#141923] border border-[#38bdf8]/25 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#38bdf8] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Tagesziel
            </span>
            <span className="font-mono text-[11px] text-white font-semibold tabular-nums">{dailyXp}/{dailyGoal} XP</span>
          </div>
          <div className="h-2 rounded-full bg-white/[0.07] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#30d158] transition-all duration-500"
              style={{ width: `${Math.max(4, dailyPct)}%` }}
            />
          </div>
          <div className="text-[11px] text-[#98a2b3]">
            {dailyXp >= dailyGoal ? '🎉 Tagesziel heute geknackt!' : `Noch ${dailyGoal - dailyXp} XP für heute`}
          </div>
        </div>

        {/* Prüfungs-Countdown */}
        <div className="p-3.5 rounded-2xl bg-[#141923] border border-[#e8743b]/30 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#e8743b] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Prüfungszeit
            </span>
            <span className="text-[11px] text-[#98a2b3]">15.01.2027</span>
          </div>
          <div className="text-xl font-bold text-white tabular-nums leading-tight">
            Noch {daysLeft} Tage
          </div>
          <div className="text-[11px] text-[#98a2b3]">
            1. Prüfung: <strong className="text-white">UPS Rechnungswesen</strong>
          </div>
        </div>
      </div>

      {/* ===== 2. CLEAN FLAGSHIP HERO ("WEITERLERNEN" — NO wave background inside this card!) ===== */}
      <div
        onClick={() => onOpenLesson(nextLesson.subjectId, nextLesson.id)}
        className="sf-keep-dark p-6 sm:p-7 rounded-[26px] bg-gradient-to-br from-[#141c2b] via-[#152030] to-[#13222a] border border-white/[0.12] shadow-[0_16px_42px_rgba(0,0,0,0.35)] cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition hover:border-[#75c5b5]/55"
      >
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-[#b84a17] text-white">
              Weiterlernen · {nextLesson.subjectShort}
            </span>
            <span className="text-xs font-medium text-[#cbd5e1] flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#75c5b5]" /> {nextLesson.duration} · +{nextLesson.xp} XP
            </span>
          </div>
          <h2 className="text-xl sm:text-[26px] font-bold tracking-[-0.025em] text-white leading-snug">
            {nextLesson.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#cbd5e1]/90">{nextLesson.subtitle}</p>
        </div>

        <div className="shrink-0">
          <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#142033] font-bold text-sm shadow-lg group-hover:scale-[1.03] transition">
            <Play className="w-4 h-4 fill-[#142033]" /> Lektion starten
          </span>
        </div>
      </div>

      {/* ===== 3. MINIMALIST 3-TAB HOME SWITCHER (Clean Landing, Zero Overwhelm, 100% Features Kept!) ===== */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
        <div className="inline-flex p-1 rounded-2xl bg-[#161a22] border border-white/[0.08] gap-1">
          {[
            { id: 'subjects', label: `Deine 5 Fächer`, badge: `${doneCount}/${totalLessons}` },
            { id: 'tools', label: 'Prüfung & Tools', badge: '9' },
            { id: 'roadmap', label: '6-Wochen-Plan & Fokus', badge: 'Flow' },
          ].map((t) => {
            const active = homeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setHomeTab(t.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition cursor-pointer inline-flex items-center gap-2 ${
                  active
                    ? 'bg-[#75c5b5] text-slate-950 shadow-sm'
                    : 'text-[#98a2b3] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <span>{t.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${active ? 'bg-slate-950/15 text-slate-950' : 'bg-white/[0.07] text-[#98a2b3]'}`}>
                  {t.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Always 1-click quick jumps right in the header bar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenGraphMaster || onOpenGraphTrainer}
            className="px-3 py-1.5 rounded-full bg-[#75c5b5]/12 hover:bg-[#75c5b5]/22 border border-[#75c5b5]/30 text-[#75c5b5] text-xs font-semibold cursor-pointer transition inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> Graphen-Master-Blatt
          </button>
          <button
            type="button"
            onClick={onOpenExams}
            className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-white text-xs font-semibold cursor-pointer transition inline-flex items-center gap-1.5"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#30d158]" /> Altklausuren
          </button>
        </div>
      </div>

      {/* ===== TAB A: DEINE 5 FÄCHER (Ultra-Clean SimpleClub Home Grid!) ===== */}
      {homeTab === 'subjects' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-slide-up">
          {SUBJECTS.map((s) => {
            const done = s.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = Math.round((done / s.lessons.length) * 100);
            return (
              <div
                key={s.id}
                onClick={() => onOpenSubject(s.id)}
                className="p-5 rounded-[24px] bg-[#161a22] hover:bg-[#1c222d] border border-white/[0.08] hover:border-[#75c5b5]/35 cursor-pointer flex flex-col justify-between gap-5 group relative overflow-hidden transition hover:-translate-y-0.5"
              >
                <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: s.color }} />

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg text-slate-950"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.short}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        title="16:9 Studio-Videos verfügbar"
                        className="p-1.5 rounded-lg bg-white/[0.05] text-[#cbd5e1]"
                      >
                        <Film className="w-3.5 h-3.5" />
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenPodcast(s.id);
                        }}
                        title={`${s.short} Podcast anhören`}
                        className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.14] text-[#cbd5e1] hover:text-white cursor-pointer transition"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-[17px] tracking-[-0.02em] text-white leading-snug">
                      {s.name}
                    </h3>
                    <div className="text-xs text-[#98a2b3] mt-1">{s.badge}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs tabular-nums">
                    <span className="text-[#98a2b3]">{done} von {s.lessons.length} Kapiteln</span>
                    <span className="text-white font-bold">{pct} %</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(pct, 5)}%`, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===== TAB B: ALLE PRÜFUNGS- & LERN-TOOLS (100% erhalten, sauber gruppiert!) ===== */}
      {homeTab === 'tools' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 animate-slide-up">
          {[
            {
              title: 'Graphen-Master-Blatt',
              sub: 'Alle Kurven (Pigou, Phillips, IS-LM, AS-AD, BCG, EVM, Change, BEP) + Formeln & DIN-A4 Druck',
              badge: 'MASTER',
              icon: Sparkles,
              accent: '#75c5b5',
              onClick: onOpenGraphMaster || onOpenGraphTrainer,
            },
            {
              title: '5 Altklausuren',
              sub: 'Original Prof-Stil (WP/IUF/CC/UPS DIN-A4 + PRM Moodle-ELO) mit Timer & Note 1,0–5,0',
              badge: 'EXAM',
              icon: FileCheck2,
              accent: '#30d158',
              onClick: onOpenExams,
            },
            {
              title: 'Formeln & Live-Labs',
              sub: '13 interaktive Schieberegler inkl. Realwert (Eiswürfel/Döner), DuPont, EVA & EVM',
              badge: '13 LABS',
              icon: BookOpen,
              accent: '#2b7fff',
              onClick: onOpenGlossary,
            },
            {
              title: '5 Lernmethoden',
              sub: 'Pomodoro-Sprints, Active Recall Blurting, Feynman-Check, Leitner & Interleaving',
              badge: 'ADHS',
              icon: Brain,
              accent: '#e8743b',
              onClick: onOpenMethods || onOpenSwipe,
            },
            {
              title: 'WP Zeichen-Trainer',
              sub: '9 VWL-Kurven blind zeichnen + exaktes Korrektur-Overlay',
              badge: '9 KURVEN',
              icon: Pencil,
              accent: '#ff9f0a',
              onClick: onOpenGraphTrainer,
            },
            {
              title: 'Swipe-Karteikarten',
              sub: '85+ Prüfungs-Merksätze, Fallen & Spaced Repetition',
              badge: '85+',
              icon: Layers,
              accent: '#38bdf8',
              onClick: onOpenSwipe,
            },
            {
              title: 'Klausur-Sprint',
              sub: '22-Sekunden-Blitzquiz mit Highscore, Combo & 3 Leben',
              badge: '3 ❤️',
              icon: Flame,
              accent: '#ff375f',
              onClick: onOpenBlitz,
            },
            {
              title: 'Podcasts (Fahrt)',
              sub: '~70 Min Audio für unterwegs inkl. UPS Cash-Flow-Spezial',
              badge: '7 AUDIO',
              icon: Headphones,
              accent: '#75c5b5',
              onClick: () => onOpenPodcast('drive-wp-1'),
            },
            {
              title: 'Fehler-Trainer & PRM-Suche',
              sub: wrongIds.length > 0 ? `${wrongIds.length} offene Fragen gezielt ausmerzen` : 'Blitzschnelle Open-Book-Stichwortsuche für PRM',
              badge: wrongIds.length > 0 ? `${wrongIds.length} OFFEN` : 'SUCHE',
              icon: Zap,
              accent: '#fbbf24',
              onClick: onOpenTrainer,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                onClick={card.onClick}
                className="p-5 rounded-[22px] bg-[#161a22] hover:bg-[#1c222d] border border-white/[0.08] hover:border-[#75c5b5]/35 text-left cursor-pointer flex flex-col justify-between gap-3.5 transition hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className="w-10 h-10 rounded-[12px] flex items-center justify-center"
                    style={{ backgroundColor: `${card.accent}20`, color: card.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: `${card.accent}1f`, color: card.accent }}
                  >
                    {card.badge}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-[15px] text-white">{card.title}</div>
                  <div className="text-xs text-[#98a2b3] mt-1 leading-relaxed">{card.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ===== TAB C: REDESIGNED 6-WOCHEN-ROADMAP & FOKUS-STUDIO ===== */}
      {homeTab === 'roadmap' && (
        <div className="space-y-6 animate-slide-up">
          {/* Completely Redesigned StudyFlow 6-Week Interactive Roadmap Stepper */}
          <div className="p-5 sm:p-6 rounded-[26px] bg-[#161a22] border border-white/[0.08] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#75c5b5]">
                  StudyFlow Prüfungs-Roadmap
                </div>
                <h2 className="text-xl font-bold text-white mt-0.5">
                  Dein 6-Wochen-Flow bis Mitte Januar
                </h2>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.06] text-[#cbd5e1]">
                {doneCount} / {totalLessons} Kapitel gesamt
              </span>
            </div>

            {/* Flowing Horizontal Week Stepper (W1 -> W6) */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {CATCHUP_PLAN.map((w, idx) => {
                const wDone = w.lessons.filter((id) => completedLessons.includes(id)).length;
                const pct = Math.round((wDone / Math.max(1, w.lessons.length)) * 100);
                const selected = idx === activeWeekIdx;
                const complete = wDone === w.lessons.length;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveWeekIdx(idx)}
                    className={`p-3 rounded-2xl border text-left transition cursor-pointer space-y-1.5 ${
                      selected
                        ? 'bg-[#75c5b5]/15 border-[#75c5b5] shadow-sm'
                        : complete
                        ? 'bg-[#30d158]/10 border-[#30d158]/35 hover:bg-[#30d158]/15'
                        : 'bg-[#10141c] border-white/[0.07] hover:border-white/[0.16]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-extrabold ${selected ? 'text-[#75c5b5]' : 'text-white'}`}>
                        Woche {idx + 1}
                      </span>
                      {complete ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#30d158]" />
                      ) : (
                        <span className="text-[10px] font-mono text-[#98a2b3]">{pct}%</span>
                      )}
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.max(pct, 8)}%`,
                          backgroundColor: complete ? '#30d158' : selected ? '#e8743b' : '#75c5b5',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Week Detail Card — Clean Checklist Rows (Zero Tiny Pill Soup!) */}
            {activeWeek && (
              <div className="p-5 rounded-2xl bg-[#10141c] border border-white/[0.08] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{activeWeek.week}</span>
                      <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#e8743b]/15 text-[#fb923c] border border-[#e8743b]/30">
                        {activeWeek.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#98a2b3] mt-1">{activeWeek.focus}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPodcast(activeWeek.podcast)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#75c5b5]/15 hover:bg-[#75c5b5]/25 border border-[#75c5b5]/35 text-[#75c5b5] text-xs font-bold cursor-pointer transition"
                  >
                    <Headphones className="w-3.5 h-3.5" /> Wochen-Podcast starten
                  </button>
                </div>

                <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.07] overflow-hidden">
                  {activeWeek.lessons.map((lid) => {
                    const lObj = allLessons.find((x) => x.id === lid);
                    if (!lObj) return null;
                    const isD = completedLessons.includes(lid);
                    return (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => onOpenLesson(lObj.subjectId, lObj.id)}
                        className="w-full px-4 py-3 bg-[#141923] hover:bg-[#1a2232] flex items-center justify-between gap-3 text-left cursor-pointer transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {isD ? (
                            <CheckCircle2 className="w-4 h-4 text-[#30d158] shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#8b95a7] shrink-0" />
                          )}
                          <span className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-md bg-white/[0.08] text-[#75c5b5] shrink-0">
                            {lObj.subjectShort} #{lObj.lessonNumber}
                          </span>
                          <span className={`text-xs sm:text-sm font-semibold truncate ${isD ? 'text-[#98a2b3] line-through' : 'text-white'}`}>
                            {lObj.title}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#75c5b5] shrink-0 inline-flex items-center gap-1">
                          {isD ? 'Wiederholen' : 'Starten'} <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Full Fokus-Studio & Atmosphäre Controls (All 10 Sounds, 9 Vibes, Hard-Mode & Twitch HUD!) */}
          <div className="p-5 rounded-[24px] bg-[#161a22] border border-white/[0.08] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-[#75c5b5]" />
                <span className="text-sm font-bold text-white">Fokus-Studio &amp; Atmosphäre</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onApplyVibeCombo && (
                  <>
                    <button
                      onClick={() => onApplyVibeCombo('embers', 'fireplace', 'amber')}
                      className="px-3 py-1.5 rounded-full bg-[#ff9f0a]/15 hover:bg-[#ff9f0a]/25 border border-[#ff9f0a]/30 text-xs font-semibold text-[#ffd60a] cursor-pointer"
                    >
                      🔥 Kamin-Abend
                    </button>
                    <button
                      onClick={() => onApplyVibeCombo('synth', 'lofi', 'pink')}
                      className="px-3 py-1.5 rounded-full bg-[#e8743b]/15 hover:bg-[#e8743b]/25 border border-[#e8743b]/30 text-xs font-semibold text-[#fb923c] cursor-pointer"
                    >
                      🎧 Lo-Fi Nacht
                    </button>
                  </>
                )}
                <button
                  onClick={onActivateAdhdHardMode}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-950 font-bold text-xs cursor-pointer"
                >
                  <FileCheck2 className="w-3.5 h-3.5" /> Hard-Mode + Altklausur
                </button>
                <button
                  onClick={onToggleStreamMode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-semibold text-xs cursor-pointer ${
                    streamMode
                      ? 'bg-[#ff375f]/20 border-[#ff375f]/60 text-[#ff375f]'
                      : 'bg-white/[0.06] border-white/[0.1] text-[#e5e5ea]'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5" /> {streamMode ? 'Twitch HUD AN' : 'Twitch HUD'}
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-[#98a2b3] mr-1 flex items-center gap-1">
                  <Waves className="w-3.5 h-3.5 text-[#75c5b5]" /> Sounds (10):
                </span>
                {FOCUS_SOUNDS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => onSelectFocusSound(s.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                      focusSound === s.id
                        ? 'bg-[#2b7fff] text-white'
                        : 'bg-white/[0.06] text-[#d0d5dd] hover:bg-white/[0.12]'
                    }`}
                  >
                    {s.emoji} {s.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-[#98a2b3] mr-1">Vibes (9):</span>
                {VISUAL_MODES.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => onSelectVisualMode(v.id)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                      visualMode === v.id
                        ? 'bg-[#75c5b5] text-slate-950 font-semibold'
                        : 'bg-white/[0.06] text-[#d0d5dd] hover:bg-white/[0.12]'
                    }`}
                  >
                    {v.emoji} {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
