import React, { useState } from 'react';
import {
  Flame, Sparkles, Calendar, Play, Headphones, ArrowRight, CheckCircle2,
  Zap, Clock, Pencil, Layers, Share2, Check, Edit3, FileCheck2, Waves, Radio,
  Film, User, BookOpen, Brain, SlidersHorizontal, ChevronDown
} from 'lucide-react';
import { SUBJECTS, CATCHUP_PLAN, getAllLessons } from '../data';
import { FOCUS_SOUNDS } from '../utils/brownNoise';
import { VISUAL_MODES } from './AmbientBackdrop';
import { StudyFlowLogo, StudyFlowWaveBg } from './StudyFlowLogo';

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
  onShareApp,
  sharedToast,
}) {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userName || '');
  const [focusStudioOpen, setFocusStudioOpen] = useState(false);
  const [planOpen, setPlanOpen] = useState(true);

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
  const displayName = userName?.trim() || 'OTH-Studi';

  const saveName = (e) => {
    e.preventDefault();
    if (onUpdateName) onUpdateName(nameInput.trim());
    setEditingName(false);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-slide-up">
      {/* ===== 1. CLEAN STUDYFLOW TOP BAR ===== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#75c5b5]">
              <StudyFlowLogo size={18} /> StudyFlow · 7. Semester OTH Regensburg
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#75c5b5]/12 text-[#75c5b5] border border-[#75c5b5]/25 text-[10.5px]">
              31 Studio-Videos · Geprüft
            </span>
          </div>

          {editingName ? (
            <form onSubmit={saveName} className="flex items-center gap-2 pt-0.5">
              <input
                autoFocus
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Dein Vorname..."
                className="px-3.5 py-1.5 rounded-xl bg-[#161a22] border border-[#2b7fff] text-white font-semibold text-lg focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#2b7fff] text-white text-xs font-semibold cursor-pointer"
              >
                Speichern
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl sm:text-[32px] font-bold tracking-[-0.03em] text-white leading-tight">
                Hey {displayName}, ab in den Flow.
              </h1>
              <button
                onClick={() => { setNameInput(userName || ''); setEditingName(true); }}
                title="Namen anpassen"
                className="p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[#98a2b3] hover:text-white cursor-pointer transition"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Clean Compact KPI Strip */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#161a22] border border-white/[0.08]">
            <Calendar className="w-4 h-4 text-[#ff375f]" />
            <div className="text-xs leading-tight">
              <div className="font-semibold text-white tabular-nums">{daysLeft} Tage</div>
              <div className="text-[10px] text-[#98a2b3]">bis Klausur</div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#161a22] border border-white/[0.08]">
            <Flame className="w-4 h-4 text-[#ff9f0a]" />
            <div className="text-xs leading-tight">
              <div className="font-semibold text-white tabular-nums">{streak}d · {dailyXp}/{dailyGoal}</div>
              <div className="text-[10px] text-[#98a2b3]">XP heute</div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#161a22] border border-white/[0.08]">
            <Sparkles className="w-4 h-4 text-[#75c5b5]" />
            <div className="text-xs leading-tight">
              <div className="font-semibold text-white tabular-nums">Lvl {level} · {masteryPct}%</div>
              <div className="text-[10px] text-[#98a2b3] tabular-nums">{xp} XP</div>
            </div>
          </div>
          {onOpenAccount && (
            <button
              onClick={onOpenAccount}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#161a22] hover:bg-[#1f2530] border border-white/[0.1] text-white text-xs font-semibold cursor-pointer transition"
            >
              <User className="w-3.5 h-3.5 text-[#75c5b5]" />
              {account ? `${account.username}` : 'Sync'}
            </button>
          )}
          {onShareApp && (
            <button
              onClick={onShareApp}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#2b7fff] hover:bg-[#4d94ff] text-white text-xs font-semibold cursor-pointer transition shadow-[0_4px_16px_rgba(43,127,255,0.32)]"
            >
              {sharedToast ? <><Check className="w-3.5 h-3.5" /> Kopiert</> : <><Share2 className="w-3.5 h-3.5" /> Teilen</>}
            </button>
          )}
        </div>
      </div>

      {/* ===== 2. STUDYFLOW HERO ("WEITERLERNEN") WITH FLOWING WAVE ART ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div
          onClick={() => onOpenLesson(nextLesson.subjectId, nextLesson.id)}
          className="lg:col-span-2 p-6 sm:p-7 rounded-[28px] bg-gradient-to-br from-[#1d63ff] via-[#2451d6] to-[#3c8d80] border border-white/20 shadow-[0_18px_48px_rgba(29,99,255,0.26),inset_0_1px_0_rgba(255,255,255,0.25)] cursor-pointer group relative overflow-hidden flex flex-col justify-between gap-5 transition hover:brightness-[1.04]"
        >
          {/* Signature StudyFlow Flowing Wave Ribbon Background */}
          <StudyFlowWaveBg className="absolute inset-x-0 bottom-0 w-full h-44 opacity-90" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.07em] px-3 py-1 rounded-full bg-white/20 backdrop-blur text-white">
              Weiterlernen · {nextLesson.subjectShort}
            </span>
            <span className="text-xs font-semibold text-white/90 flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" /> {nextLesson.duration} · +{nextLesson.xp} XP
            </span>
          </div>

          <div className="relative z-10 space-y-1.5">
            <h2 className="text-2xl sm:text-[27px] font-bold tracking-[-0.025em] text-white leading-snug">
              {nextLesson.title}
            </h2>
            <p className="text-sm text-white/85 max-w-xl">{nextLesson.subtitle}</p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-white/85 font-medium">
              16:9 SimpleClub-Video (Max &amp; Lea) → Bildlicher Deep-Dive → {nextLesson.exercises.length} Übungen
            </span>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1d4ed8] font-bold text-sm shadow-lg group-hover:scale-[1.02] transition">
              <Play className="w-4 h-4 fill-[#1d4ed8]" /> Jetzt starten
            </span>
          </div>
        </div>

        {/* Clean Side Card: Graphen-Master-Blatt OR Fehler-Trainer */}
        <div
          onClick={onOpenGraphMaster || onOpenTrainer}
          className="p-6 rounded-[28px] bg-[#161a22] border border-[#75c5b5]/30 hover:border-[#75c5b5]/60 cursor-pointer flex flex-col justify-between gap-4 transition hover:-translate-y-0.5 relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#75c5b5]/12 blur-2xl" />
          <div className="relative z-10 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-[12px] bg-[#75c5b5]/15 text-[#75c5b5] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#75c5b5]/15 text-[#75c5b5]">
                DIN-A4 DRUCKBAR
              </span>
            </div>
            <h3 className="text-lg font-bold tracking-[-0.02em] text-white">
              Graphen-Master-Blatt
            </h3>
            <p className="text-xs text-[#98a2b3] leading-relaxed">
              Alle Prüfungs-Graphen (Pigou, Phillips, IS-LM, AS-AD, Laffer, BCG, EVM, Change, BEP) nebeneinander mit Wirkungskette, Sonderfällen &amp; Formeln.
            </p>
          </div>
          <div className="relative z-10 inline-flex items-center gap-1.5 text-xs font-bold text-[#75c5b5]">
            <span>Master-Übersicht öffnen</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* ===== 3. DEINE 5 PRÜFUNGSFÄCHER (SimpleClub Home Bento Style — Front & Center!) ===== */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-white">
              Deine 5 Fächer
            </h2>
            <p className="text-xs text-[#98a2b3] mt-0.5">
              Jedes Kapitel mit 16:9 Studio-Video, klickbarem Whiteboard, Deep-Dive &amp; Übungen.
            </p>
          </div>
          <span className="text-xs font-medium text-[#98a2b3] tabular-nums">
            {doneCount} / {totalLessons} Kapitel erledigt
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3.5">
          {SUBJECTS.map((s) => {
            const done = s.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = Math.round((done / s.lessons.length) * 100);
            return (
              <div
                key={s.id}
                onClick={() => onOpenSubject(s.id)}
                className="p-4 rounded-[24px] bg-[#161a22] hover:bg-[#1c222d] border border-white/[0.08] hover:border-white/[0.18] cursor-pointer flex flex-col justify-between gap-4 group relative overflow-hidden transition hover:-translate-y-0.5"
              >
                {/* Clean top subject color accent bar */}
                <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: s.color }} />

                <div className="relative z-10 space-y-2.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg text-slate-950"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.short}
                    </span>
                    <div className="flex items-center gap-1">
                      <span
                        title="16:9 SimpleClub-Videos verfügbar"
                        className="p-1.5 rounded-lg bg-white/[0.06] text-[#d0d5dd]"
                      >
                        <Film className="w-3.5 h-3.5" />
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenPodcast(s.id);
                        }}
                        title={`${s.short} Podcast anhören`}
                        className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.15] text-[#d0d5dd] hover:text-white cursor-pointer transition"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-[15px] tracking-[-0.015em] text-white leading-snug">
                      {s.name}
                    </h3>
                    <div className="text-[11px] text-[#98a2b3] mt-1">{s.badge}</div>
                  </div>
                </div>

                <div className="relative z-10 space-y-1.5">
                  <div className="flex justify-between text-[11px] tabular-nums">
                    <span className="text-[#98a2b3]">{done}/{s.lessons.length} Kapitel</span>
                    <span className="text-white font-bold">{pct} %</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(pct, 6)}%`, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===== 4. PRÜFUNGS- & LERN-TOOLS (Clean 4x2 Bento — Alles in 1 Klick auffindbar!) ===== */}
      <div className="space-y-3.5">
        <h2 className="text-xl font-bold tracking-[-0.02em] text-white">
          Prüfung, Training &amp; Audio
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              title: '5 Altklausuren',
              sub: 'Original DIN-A4 & Moodle-ELO + Note',
              badge: 'EXAM',
              icon: FileCheck2,
              accent: '#30d158',
              onClick: onOpenExams,
            },
            {
              title: 'Formeln & Labs',
              sub: '13 Live-Slider inkl. Realwert & Döner',
              badge: '13 LABS',
              icon: BookOpen,
              accent: '#2b7fff',
              onClick: onOpenGlossary,
            },
            {
              title: '5 Lernmethoden',
              sub: 'Blurting, Feynman, Leitner & Mix',
              badge: 'ADHS',
              icon: Brain,
              accent: '#a78bfa',
              onClick: onOpenMethods || onOpenSwipe,
            },
            {
              title: 'WP Zeichen-Trainer',
              sub: '9 Kurven blind zeichnen + Overlay',
              badge: '9 KURVEN',
              icon: Pencil,
              accent: '#ff9f0a',
              onClick: onOpenGraphTrainer,
            },
            {
              title: 'Swipe-Karten',
              sub: '85+ Merksätze & Spaced Repetition',
              badge: '85+',
              icon: Layers,
              accent: '#38bdf8',
              onClick: onOpenSwipe,
            },
            {
              title: 'Klausur-Sprint',
              sub: '22-Sek.-Blitzquiz mit Combo & 3 ❤️',
              badge: 'SPRINT',
              icon: Flame,
              accent: '#ff375f',
              onClick: onOpenBlitz,
            },
            {
              title: 'Podcasts (Fahrt)',
              sub: '~70 Min Audio inkl. Cash-Flow',
              badge: '7 AUDIO',
              icon: Headphones,
              accent: '#75c5b5',
              onClick: () => onOpenPodcast('ups-cashflow-special'),
            },
            {
              title: 'Fehler & PRM-Suche',
              sub: wrongIds.length > 0 ? `${wrongIds.length} offene Fragen trainieren` : 'Open-Book PRM Stichwortsuche',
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
                className="p-4 rounded-[22px] bg-[#161a22] hover:bg-[#1c222d] border border-white/[0.08] hover:border-white/[0.16] text-left cursor-pointer flex flex-col justify-between gap-3 group transition hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className="w-9 h-9 rounded-[11px] flex items-center justify-center"
                    style={{ backgroundColor: `${card.accent}20`, color: card.accent }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className="text-[9.5px] font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${card.accent}1f`, color: card.accent }}
                  >
                    {card.badge}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-[14px] tracking-[-0.01em] text-white leading-snug">
                    {card.title}
                  </div>
                  <div className="text-[11.5px] text-[#98a2b3] mt-1 leading-snug">{card.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== 5. CLEAN EXPANDABLE FOKUS-STUDIO & ATMOSPHÄRE (Alle 10 Sounds, 9 Vibes & Hard-Mode 1 Klick entfernt!) ===== */}
      <div className="rounded-[24px] bg-[#161a22] border border-white/[0.08] overflow-hidden">
        <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2b7fff]/15 text-[#38bdf8] flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Fokus-Studio &amp; Atmosphäre</div>
              <div className="text-xs text-[#98a2b3]">
                10 Focus-Sounds · 9 Vibes (inkl. Kaminfeuer) · Hard-Mode · Twitch HUD
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onApplyVibeCombo && (
              <>
                <button
                  onClick={() => onApplyVibeCombo('embers', 'fireplace', 'amber')}
                  className="px-3 py-1.5 rounded-full bg-[#ff9f0a]/15 hover:bg-[#ff9f0a]/25 border border-[#ff9f0a]/30 text-xs font-semibold text-[#ffd60a] cursor-pointer transition"
                >
                  🔥 Kamin-Abend
                </button>
                <button
                  onClick={() => onApplyVibeCombo('synth', 'lofi', 'pink')}
                  className="px-3 py-1.5 rounded-full bg-[#ff375f]/15 hover:bg-[#ff375f]/25 border border-[#ff375f]/30 text-xs font-semibold text-[#ff6482] cursor-pointer transition"
                >
                  🎧 Lo-Fi Nacht
                </button>
              </>
            )}
            <button
              onClick={onActivateAdhdHardMode}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-950 hover:bg-slate-100 font-bold text-xs cursor-pointer transition"
            >
              <FileCheck2 className="w-3.5 h-3.5" /> Hard-Mode
            </button>
            <button
              onClick={onToggleStreamMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-semibold text-xs cursor-pointer transition ${
                streamMode
                  ? 'bg-[#ff375f]/20 border-[#ff375f]/60 text-[#ff375f]'
                  : 'bg-white/[0.06] border-white/[0.1] text-[#e5e5ea] hover:bg-white/[0.12]'
              }`}
            >
              <Radio className="w-3.5 h-3.5" /> {streamMode ? 'HUD AN' : 'Twitch HUD'}
            </button>
            <button
              type="button"
              onClick={() => setFocusStudioOpen((o) => !o)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-[#d0d5dd] cursor-pointer transition"
            >
              <span>{focusStudioOpen ? 'Weniger' : 'Alle Sounds & Vibes'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${focusStudioOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {focusStudioOpen && (
          <div className="px-5 pb-5 pt-3.5 border-t border-white/[0.07] space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-[#98a2b3] mr-1 flex items-center gap-1">
                <Waves className="w-3.5 h-3.5 text-[#2b7fff]" /> Sounds (10):
              </span>
              {FOCUS_SOUNDS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onSelectFocusSound(s.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                    focusSound === s.id
                      ? 'bg-[#2b7fff] text-white shadow-sm'
                      : 'bg-white/[0.06] text-[#d0d5dd] hover:bg-white/[0.12] hover:text-white'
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
                      ? 'bg-[#6366f1] text-white shadow-sm'
                      : 'bg-white/[0.06] text-[#d0d5dd] hover:bg-white/[0.12] hover:text-white'
                  }`}
                >
                  {v.emoji} {v.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ===== 6. 6-WOCHEN-AUFHOLPLAN (Collapsible, Clean Cards) ===== */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-white">
              6-Wochen-Aufholplan bis Mitte Januar
            </h2>
            <p className="text-xs text-[#98a2b3] mt-0.5">
              Abgestimmt auf alle 5 Prüfungen im WiSe 26/27.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPlanOpen((o) => !o)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-[#d0d5dd] cursor-pointer transition"
          >
            {planOpen ? 'Ausblenden' : 'Aufholplan zeigen'}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${planOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {planOpen && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {CATCHUP_PLAN.map((w, idx) => {
              const wDone = w.lessons.filter((id) => completedLessons.includes(id)).length;
              const allW = wDone === w.lessons.length;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-[22px] border space-y-3 transition ${
                    allW
                      ? 'bg-[#30d158]/10 border-[#30d158]/30'
                      : 'bg-[#161a22] border-white/[0.08]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{w.week}</span>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.08] text-[#75c5b5]">
                      {w.tag}
                    </span>
                  </div>
                  <p className="text-xs text-[#98a2b3] leading-relaxed">{w.focus}</p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {w.lessons.map((lid) => {
                      const lObj = allLessons.find((x) => x.id === lid);
                      if (!lObj) return null;
                      const isD = completedLessons.includes(lid);
                      return (
                        <button
                          key={lid}
                          onClick={() => onOpenLesson(lObj.subjectId, lObj.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer border transition ${
                            isD
                              ? 'bg-[#30d158]/15 border-[#30d158]/35 text-[#30d158]'
                              : 'bg-white/[0.06] border-white/[0.08] text-white hover:bg-white/[0.14]'
                          }`}
                        >
                          {isD && <CheckCircle2 className="w-3 h-3" />}
                          {lObj.subjectShort} #{lObj.lessonNumber}
                        </button>
                      );
                    })}
                    <button
                      onClick={() => onOpenPodcast(w.podcast)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#2b7fff]/15 border border-[#2b7fff]/30 text-[#75c5b5] hover:bg-[#2b7fff]/25 cursor-pointer transition"
                    >
                      <Headphones className="w-3 h-3" /> Podcast
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
