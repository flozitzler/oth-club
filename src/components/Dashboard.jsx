import React, { useState } from 'react';
import {
  Flame, Sparkles, Calendar, Play, Headphones, ArrowRight, CheckCircle2,
  Zap, Clock, Pencil, Layers, Share2, Check, Edit3, FileCheck2, Waves, Radio, Film, User, BookOpen
} from 'lucide-react';
import { SUBJECTS, CATCHUP_PLAN, getAllLessons } from '../data';
import { FOCUS_SOUNDS } from '../utils/brownNoise';
import { VISUAL_MODES } from './AmbientBackdrop';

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
      {/* Classic Header Restored — Pure Apple SF Typography & Glass KPIs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#75c5b5]">
            <span>StudyFlow · 7. Semester OTH Regensburg</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#75c5b5]/15 text-[#75c5b5] border border-[#75c5b5]/30 text-[11px] font-semibold">
              31 SimpleClub-Videos · Geprüft
            </span>
          </div>

          {editingName ? (
            <form onSubmit={saveName} className="flex items-center gap-2 pt-0.5">
              <input
                autoFocus
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Dein Vorname..."
                className="px-3.5 py-1.5 rounded-xl bg-[#1c1c1e] border border-[#0a84ff] text-[#f5f5f7] font-semibold text-lg focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#0a84ff] text-white text-xs font-semibold cursor-pointer"
              >
                Speichern
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2.5">
              <h1 className="text-3xl sm:text-[34px] font-semibold tracking-[-0.03em] text-[#f5f5f7] leading-tight">
                Hey {displayName}. Rocken wir die Klausuren.
              </h1>
              <button
                onClick={() => { setNameInput(userName || ''); setEditingName(true); }}
                title="Namen anpassen"
                className="p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[#8e8e93] hover:text-white cursor-pointer transition"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <p className="text-[14px] text-[#98a2b3] max-w-2xl">
            16:9 SimpleClub-Videos &amp; Deep-Dive → Graphen-Master-Blatt → Altklausuren → Formeln &amp; Labs → Podcasts.
          </p>
        </div>

        {/* Classic 3 KPI Tiles + Share Pill (Apple Glass) */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl apple-glass">
            <Calendar className="w-4 h-4 text-[#ff375f]" />
            <div className="text-xs leading-tight">
              <div className="font-semibold text-[#f5f5f7] tabular-nums">{daysLeft} Tage</div>
              <div className="text-[10px] text-[#8e8e93]">bis Mitte Jan.</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl apple-glass">
            <Flame className="w-4 h-4 text-[#ff9f0a]" />
            <div className="text-xs leading-tight">
              <div className="font-semibold text-[#f5f5f7] tabular-nums">{streak} Tag{streak === 1 ? '' : 'e'}</div>
              <div className="text-[10px] text-[#8e8e93] tabular-nums">{dailyXp}/{dailyGoal} XP heute</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl apple-glass">
            <Sparkles className="w-4 h-4 text-[#0a84ff]" />
            <div className="text-xs leading-tight">
              <div className="font-semibold text-[#f5f5f7] tabular-nums">{xp} XP · Lvl {level}</div>
              <div className="text-[10px] text-[#8e8e93] tabular-nums">{masteryPct} % fertig</div>
            </div>
          </div>
          {onOpenAccount && (
            <button
              onClick={onOpenAccount}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.12] text-[#f5f5f7] text-xs font-semibold cursor-pointer transition"
            >
              <User className="w-3.5 h-3.5 text-[#64d2ff]" />
              {account ? `${account.username} · Sync` : 'Account & Sync'}
            </button>
          )}
          {onShareApp && (
            <button
              onClick={onShareApp}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0a84ff] hover:bg-[#409cff] text-white text-xs font-semibold cursor-pointer transition shadow-[0_4px_16px_rgba(10,132,255,0.35)]"
            >
              {sharedToast ? <><Check className="w-3.5 h-3.5" /> Kopiert</> : <><Share2 className="w-3.5 h-3.5" /> Teilen</>}
            </button>
          )}
        </div>
      </div>

      {/* Classic ADHD Hard-Mode & Apple Control-Center Focus Bar */}
      <div className="p-5 rounded-[26px] apple-glass space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64d2ff]">
              Fokus-Starter · Null Ablenkung, echte Prüfungshärte
            </div>
            <div className="text-[15px] font-semibold text-[#f5f5f7] tracking-[-0.01em]">
              Direkt in den Hard-Mode mit Soundscape, Fokus-Marker &amp; echten Altklausuren.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={onActivateAdhdHardMode}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#f5f5f7] hover:bg-white text-black font-semibold text-xs cursor-pointer transition shadow-sm"
            >
              <FileCheck2 className="w-4 h-4" /> Hard-Mode + Altklausur
            </button>
            {onOpenGlossary && (
              <button
                onClick={onOpenGlossary}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#0a84ff]/15 hover:bg-[#0a84ff]/25 border border-[#0a84ff]/35 text-[#64d2ff] font-semibold text-xs cursor-pointer transition"
              >
                <BookOpen className="w-3.5 h-3.5" /> Formeln &amp; Abkürzungen
              </button>
            )}
            <button
              onClick={onToggleStreamMode}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border font-medium text-xs cursor-pointer transition ${
                streamMode
                  ? 'bg-[#ff375f]/20 border-[#ff375f]/60 text-[#ff375f]'
                  : 'bg-white/[0.06] border-white/[0.1] text-[#e5e5ea] hover:bg-white/[0.12]'
              }`}
            >
              <Radio className="w-3.5 h-3.5" /> {streamMode ? 'Twitch HUD AN' : 'Twitch HUD'}
            </button>
          </div>
        </div>

        {/* Apple Segmented Soundscapes & Visual Vibes */}
        <div className="pt-3.5 border-t border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-[#8e8e93] mr-1 flex items-center gap-1">
              <Waves className="w-3.5 h-3.5 text-[#0a84ff]" /> Sound:
            </span>
            {FOCUS_SOUNDS.map((s) => (
              <button
                key={s.id}
                onClick={() => onSelectFocusSound(s.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                  focusSound === s.id
                    ? 'bg-[#0a84ff] text-white shadow-sm'
                    : 'bg-white/[0.06] text-[#d1d1d6] hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                {s.emoji} {s.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-[#8e8e93] mr-1">Vibe:</span>
            {VISUAL_MODES.map((v) => (
              <button
                key={v.id}
                onClick={() => onSelectVisualMode(v.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                  visualMode === v.id
                    ? 'bg-[#5e5ce6] text-white shadow-sm'
                    : 'bg-white/[0.06] text-[#d1d1d6] hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                {v.emoji} {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* StudyFlow Quick-Launch Tool Grid (Find everything in 1 second!) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          {
            title: 'Graphen-Master-Blatt',
            sub: 'Alle Kurven, Wirkungsketten & Formeln',
            badge: 'NEU',
            icon: Sparkles,
            accent: '#75c5b5',
            onClick: onOpenGraphMaster || onOpenGraphTrainer,
          },
          {
            title: '5 Altklausuren',
            sub: 'Original Prof-Stil + Note 1,0–5,0',
            badge: 'EXAM',
            icon: FileCheck2,
            accent: '#30d158',
            onClick: onOpenExams,
          },
          {
            title: 'Formeln & Labs',
            sub: '13 Live-Rechner inkl. Realwert',
            badge: '13 LABS',
            icon: BookOpen,
            accent: '#2b7fff',
            onClick: onOpenGlossary,
          },
          {
            title: 'Lernmethoden',
            sub: 'Active Recall, Feynman & Leitner',
            badge: '5 MODI',
            icon: Zap,
            accent: '#a78bfa',
            onClick: onOpenMethods || onOpenSwipe,
          },
          {
            title: 'Swipe-Karten',
            sub: '85+ Merksätze & Spaced Repetition',
            badge: '85+',
            icon: Layers,
            accent: '#ff9f0a',
            onClick: onOpenSwipe,
          },
          {
            title: 'Podcasts (Fahrt)',
            sub: '~70 Min Audio inkl. Cash-Flow',
            badge: '7 AUDIO',
            icon: Headphones,
            accent: '#38bdf8',
            onClick: () => onOpenPodcast('ups-cashflow-special'),
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.title}
              onClick={card.onClick}
              className="p-4 rounded-[22px] apple-glass apple-glass-hover text-left cursor-pointer flex flex-col justify-between gap-3 group"
            >
              <div className="flex items-center justify-between w-full">
                <div
                  className="w-9 h-9 rounded-[11px] flex items-center justify-center"
                  style={{ backgroundColor: `${card.accent}22`, color: card.accent }}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className="text-[9.5px] font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${card.accent}22`, color: card.accent }}
                >
                  {card.badge}
                </span>
              </div>
              <div>
                <div className="font-semibold text-[14px] tracking-[-0.01em] text-[#f4f6fa] group-hover:text-white leading-snug">
                  {card.title}
                </div>
                <div className="text-[11.5px] text-[#98a2b3] mt-1 leading-snug">{card.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Classic Hero Row: Next 10-Min Block + Error Trainer / PRM Search */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div
          onClick={() => onOpenLesson(nextLesson.subjectId, nextLesson.id)}
          className="lg:col-span-2 p-6 sm:p-7 rounded-[28px] bg-gradient-to-br from-[#0a84ff] via-[#0071e3] to-[#4f46e5] border border-white/20 shadow-[0_18px_45px_rgba(10,132,255,0.28),inset_0_1px_0_rgba(255,255,255,0.3)] cursor-pointer group relative overflow-hidden flex flex-col justify-between gap-5 transition hover:brightness-[1.04]"
        >
          <div className="pointer-events-none absolute -right-14 -top-14 w-64 h-64 rounded-full bg-white/15 blur-3xl group-hover:scale-110 transition duration-500" />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] px-3 py-1 rounded-full bg-white/20 backdrop-blur text-white">
              Dein nächster 10-Minuten-Block · {nextLesson.subjectShort}
            </span>
            <span className="text-xs font-medium text-white/85 flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" /> {nextLesson.duration} · +{nextLesson.xp} XP
            </span>
          </div>

          <div className="relative z-10 space-y-1.5">
            <h2 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-white leading-snug">
              {nextLesson.title}
            </h2>
            <p className="text-sm text-white/80 max-w-xl">{nextLesson.subtitle}</p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-white/85">
              16:9 SimpleClub-Video &amp; Deep-Dive → Spickzettel → {nextLesson.exercises.length} Übungen
            </span>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0066cc] font-semibold text-sm shadow-md group-hover:scale-[1.02] transition">
              <Play className="w-4 h-4 fill-[#0066cc]" /> Lektion starten
            </span>
          </div>
        </div>

        {/* Classic Side Card: Fehler-Trainer & Open-Book PRM-Suche */}
        <div
          onClick={onOpenTrainer}
          className="p-6 rounded-[28px] apple-glass apple-glass-hover cursor-pointer flex flex-col justify-between gap-5"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-[12px] bg-[#ff9f0a]/15 text-[#ff9f0a] flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.08] text-[#d1d1d6] tabular-nums">
                {wrongIds.length > 0 ? `${wrongIds.length} offen` : 'Alles sauber'}
              </span>
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#f5f5f7]">
              Fehler-Trainer &amp; PRM-Suche
            </h3>
            <p className="text-xs text-[#98989d] leading-relaxed">
              {wrongIds.length > 0
                ? `Trainiere gezielt deine ${wrongIds.length} falsch beantworteten Klausurfragen bis sie sitzen.`
                : 'Blitzschnelle Open-Book-Stichwortsuche für die PRM-Klausur (DIN, PMI, IPMA, Netzplan) und gezieltes Fehlertraining.'}
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a84ff]">
            <span>{wrongIds.length > 0 ? 'Fehler jetzt ausmerzen' : 'PRM-Suche & Trainer öffnen'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Classic 5 Subject Cards Grid Restored (Apple Bento Cards!) */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#f5f5f7]">
              Deine 5 Prüfungsfächer
            </h2>
            <p className="text-xs text-[#98989d] mt-0.5">
              Jedes Fach mit neuem 9:16 Papier-Diorama Erklär-Reel, Lektions-Clips, Spickzetteln &amp; Übungen.
            </p>
          </div>
          <span className="text-xs text-[#8e8e93] tabular-nums">
            {doneCount} / {totalLessons} Lektionen abgeschlossen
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
                className="p-4 rounded-[24px] apple-glass apple-glass-hover cursor-pointer flex flex-col justify-between gap-4 group relative overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-15 group-hover:opacity-25 transition"
                  style={{ backgroundColor: s.color }}
                />

                <div className="relative z-10 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full text-black"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.short}
                    </span>
                    <div className="flex items-center gap-1">
                      <span
                        title="9:16 Papier-Diorama Reel verfügbar"
                        className="p-1.5 rounded-full bg-white/[0.07] text-[#d1d1d6]"
                      >
                        <Film className="w-3.5 h-3.5" />
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenPodcast(s.id);
                        }}
                        title={`${s.short} Podcast anhören`}
                        className="p-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.16] text-[#d1d1d6] hover:text-white cursor-pointer transition"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[15px] tracking-[-0.015em] text-[#f5f5f7] leading-snug group-hover:text-white">
                      {s.name}
                    </h3>
                    <div className="text-[11px] text-[#8e8e93] mt-1">{s.badge}</div>
                  </div>
                </div>

                <div className="relative z-10 space-y-1.5">
                  <div className="flex justify-between text-[11px] tabular-nums">
                    <span className="text-[#8e8e93]">{done}/{s.lessons.length} Lektionen</span>
                    <span className="text-[#f5f5f7] font-semibold">{pct} %</span>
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
      </div>

      {/* Classic 6-Week Catch-Up Plan Restored — Apple Glass Grid */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#f5f5f7]">
              6-Wochen-Aufholplan bis Mitte Januar
            </h2>
            <p className="text-xs text-[#98989d] mt-0.5">
              Abgestimmt auf Paper CC (06.12.), erste UPS-Prüfung im Januar und alle 5 Klausuren im WiSe 26/27.
            </p>
          </div>
        </div>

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
                    : 'apple-glass'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#f5f5f7]">{w.week}</span>
                  <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.08] text-[#64d2ff]">
                    {w.tag}
                  </span>
                </div>
                <p className="text-xs text-[#98989d] leading-relaxed">{w.focus}</p>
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
                            : 'bg-white/[0.06] border-white/[0.08] text-[#f5f5f7] hover:bg-white/[0.14]'
                        }`}
                      >
                        {isD && <CheckCircle2 className="w-3 h-3" />}
                        {lObj.subjectShort} #{lObj.lessonNumber}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => onOpenPodcast(w.podcast)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0a84ff]/15 border border-[#0a84ff]/30 text-[#64d2ff] hover:bg-[#0a84ff]/25 cursor-pointer transition"
                  >
                    <Headphones className="w-3 h-3" /> Podcast
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
