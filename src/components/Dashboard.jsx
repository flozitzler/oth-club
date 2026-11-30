import React, { useState } from 'react';
import {
  Flame, Sparkles, Calendar, Play, Headphones, ArrowRight, CheckCircle2,
  Zap, Clock, Pencil, Layers, Share2, Check, Edit3, FileCheck2, Waves, Radio, ChevronRight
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
  onOpenSwipe,
  onOpenBlitz,
  onOpenExams,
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
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Clean WhatsApp/Tinder Top Profile Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#222e35]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#00a884] text-[#0b141a] font-extrabold text-lg flex items-center justify-center shrink-0">
            {displayName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            {editingName ? (
              <form onSubmit={saveName} className="flex items-center gap-2">
                <input
                  autoFocus
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Dein Name..."
                  className="px-3 py-1 rounded-full bg-[#202c33] border border-[#00a884] text-[#e9edef] font-semibold text-sm focus:outline-none"
                />
                <button type="submit" className="px-3 py-1 rounded-full bg-[#00a884] text-[#0b141a] text-xs font-bold cursor-pointer">
                  OK
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#e9edef] tracking-tight">
                  Hey {displayName}
                </h1>
                <button
                  onClick={() => { setNameInput(userName || ''); setEditingName(true); }}
                  title="Namen ändern"
                  className="p-1 rounded-full text-[#8696a0] hover:text-white cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <div className="text-xs text-[#8696a0]">
              {daysLeft} Tage bis Prüfungsstart · {doneCount}/{totalLessons} Lektionen ({masteryPct} %)
            </div>
          </div>
        </div>

        {/* Minimal Status Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111b21] border border-[#222e35] text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-[#ff4458]" />
            <span>{streak}d</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111b21] border border-[#222e35] text-xs font-semibold font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#00a884]" />
            <span>{xp} XP · Lvl {level}</span>
          </div>
          {onShareApp && (
            <button
              onClick={onShareApp}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#202c33] hover:bg-[#2a3942] text-[#e9edef] text-xs font-semibold cursor-pointer transition"
            >
              {sharedToast ? <><Check className="w-3.5 h-3.5 text-[#00a884]" /> Kopiert</> : <><Share2 className="w-3.5 h-3.5" /> Teilen</>}
            </button>
          )}
        </div>
      </div>

      {/* Primary Single-Focus Action Card (Zero AI-Slop, High Contrast) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div
          onClick={() => onOpenLesson(nextLesson.subjectId, nextLesson.id)}
          className="lg:col-span-3 p-6 rounded-3xl bg-[#111b21] border border-[#222e35] hover:border-[#00a884]/70 transition cursor-pointer flex flex-col justify-between gap-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#00a884]/15 text-[#00a884]">
              Als Nächstes · {nextLesson.subjectShort}
            </span>
            <span className="text-xs font-mono text-[#8696a0] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {nextLesson.duration} · +{nextLesson.xp} XP
            </span>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#e9edef] tracking-tight">{nextLesson.title}</h2>
            <p className="text-sm text-[#8696a0] mt-1">{nextLesson.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-[#8696a0]">
              SimpleClub-Clip → Spickzettel → {nextLesson.exercises.length} Übungen
            </span>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00a884] hover:bg-[#06cf9c] text-[#0b141a] font-extrabold text-sm cursor-pointer transition">
              <Play className="w-4 h-4 fill-[#0b141a]" /> Starten
            </button>
          </div>
        </div>

        {/* Hard-Mode Challenge Card (Tinder Coral CTA) */}
        <div className="lg:col-span-2 p-5 rounded-3xl bg-[#111b21] border border-[#222e35] flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#ff4458]">
              Challenge-Einstieg · ADHD Hard-Mode
            </div>
            <h3 className="text-lg font-bold text-[#e9edef]">Direkt in echte Altklausuren</h3>
            <p className="text-xs text-[#8696a0] leading-relaxed">
              Aktiviert Brown Noise, Fokus-Marker &amp; Zen-Modus und startet eine realistische Probe-Klausur mit Note 1,0–5,0.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onActivateAdhdHardMode}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#ff4458] hover:bg-[#ff5a6c] text-white font-bold text-xs cursor-pointer transition"
            >
              <FileCheck2 className="w-4 h-4" /> Hard-Mode starten
            </button>
            <button
              onClick={onToggleStreamMode}
              className={`px-3.5 py-2.5 rounded-full text-xs font-bold border cursor-pointer transition ${
                streamMode
                  ? 'bg-[#ff4458]/20 border-[#ff4458] text-[#ff4458]'
                  : 'bg-[#202c33] border-transparent text-[#e9edef] hover:bg-[#2a3942]'
              }`}
            >
              <Radio className="w-3.5 h-3.5 inline mr-1" /> Twitch
            </button>
          </div>
        </div>
      </div>

      {/* Soundscapes & Visual Ambience Quick-Strip (Horizontal Chips like WhatsApp Filter Bar) */}
      <div className="p-4 rounded-2xl bg-[#111b21] border border-[#222e35] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-[#8696a0] mr-1 flex items-center gap-1">
            <Waves className="w-3.5 h-3.5 text-[#00a884]" /> Sound:
          </span>
          {FOCUS_SOUNDS.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelectFocusSound(s.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                focusSound === s.id
                  ? 'bg-[#00a884] text-[#0b141a]'
                  : 'bg-[#202c33] text-[#aebac1] hover:text-white'
              }`}
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-[#8696a0] mr-1">Vibe:</span>
          {VISUAL_MODES.map((v) => (
            <button
              key={v.id}
              onClick={() => onSelectVisualMode(v.id)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                visualMode === v.id
                  ? 'bg-[#ff4458] text-white'
                  : 'bg-[#202c33] text-[#aebac1] hover:text-white'
              }`}
            >
              {v.emoji} {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tactile Mode Pills (Tinder-like Action Row) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {[
          { title: '5 Altklausuren', sub: 'Note 1,0–5,0', icon: FileCheck2, color: '#00a884', onClick: onOpenExams },
          { title: 'Swipe-Karten', sub: 'Tinder-Modus', icon: Layers, color: '#ff4458', onClick: onOpenSwipe },
          { title: 'Klausur-Sprint', sub: '3 Herzen · Combo', icon: Flame, color: '#f59e0b', onClick: onOpenBlitz },
          { title: 'WP Zeichnen', sub: '9 Graphen + Overlay', icon: Pencil, color: '#38bdf8', onClick: onOpenGraphTrainer },
          { title: '6 Podcasts', sub: '60 Min · Fahrt', icon: Headphones, color: '#a855f7', onClick: () => onOpenPodcast('ups-db-special') },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.title}
              onClick={m.onClick}
              className="p-3.5 rounded-2xl bg-[#111b21] hover:bg-[#1a262e] border border-[#222e35] text-left transition cursor-pointer flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${m.color}22`, color: m.color }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-xs sm:text-sm text-[#e9edef] truncate">{m.title}</div>
                <div className="text-[11px] text-[#8696a0] truncate">{m.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* WhatsApp-Style Clean Subject List (Instant Scanning, Zero Clutter) */}
      <div className="rounded-3xl bg-[#111b21] border border-[#222e35] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#222e35] flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#e9edef]">Deine 5 Prüfungsfächer (inkl. neuer HD-Kapitelvideos)</h2>
          <button
            onClick={onOpenTrainer}
            className="text-xs font-semibold text-[#00a884] hover:underline cursor-pointer flex items-center gap-1"
          >
            <Zap className="w-3.5 h-3.5" /> {wrongIds.length > 0 ? `${wrongIds.length} Fehler üben` : 'PRM-Suche'}
          </button>
        </div>

        <div className="divide-y divide-[#222e35]">
          {SUBJECTS.map((s) => {
            const done = s.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = Math.round((done / s.lessons.length) * 100);
            return (
              <div
                key={s.id}
                onClick={() => onOpenSubject(s.id)}
                className="px-5 py-3.5 hover:bg-[#1a262e] transition cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center font-extrabold text-sm text-[#0b141a] shrink-0"
                    style={{ backgroundColor: s.color }}
                  >
                    {s.short}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#e9edef] truncate">{s.name}</div>
                    <div className="text-xs text-[#8696a0] truncate">{s.prof} · {s.badge}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="hidden sm:flex flex-col items-end gap-1 w-28">
                    <span className="text-[11px] font-mono text-[#aebac1]">{done}/{s.lessons.length} · {pct}%</span>
                    <div className="w-full h-1.5 rounded-full bg-[#202c33] overflow-hidden">
                      <div className="h-full" style={{ width: `${Math.max(pct, 6)}%`, backgroundColor: s.color }} />
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); onOpenPodcast(s.id); }}
                    title={`${s.short} Podcast`}
                    className="p-2 rounded-full bg-[#202c33] hover:bg-[#2a3942] text-[#aebac1] hover:text-white cursor-pointer"
                  >
                    <Headphones className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-4 h-4 text-[#667781]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean 6-Week Catch-Up Plan */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#e9edef]">6-Wochen-Aufholplan bis Mitte Januar</h2>
          <span className="text-xs text-[#8696a0]">{dailyXp}/{dailyGoal} XP heute</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {CATCHUP_PLAN.map((w, idx) => {
            const wDone = w.lessons.filter((id) => completedLessons.includes(id)).length;
            const allW = wDone === w.lessons.length;
            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border space-y-2.5 ${
                  allW ? 'bg-[#00a884]/10 border-[#00a884]/40' : 'bg-[#111b21] border-[#222e35]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#e9edef]">{w.week}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#202c33] text-[#aebac1]">
                    {w.tag}
                  </span>
                </div>
                <p className="text-xs text-[#8696a0] leading-relaxed">{w.focus}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {w.lessons.map((lid) => {
                    const lObj = allLessons.find((x) => x.id === lid);
                    if (!lObj) return null;
                    const isD = completedLessons.includes(lid);
                    return (
                      <button
                        key={lid}
                        onClick={() => onOpenLesson(lObj.subjectId, lObj.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition ${
                          isD
                            ? 'bg-[#00a884]/20 text-[#00a884]'
                            : 'bg-[#202c33] text-[#e9edef] hover:bg-[#2a3942]'
                        }`}
                      >
                        {isD && <CheckCircle2 className="w-3 h-3" />}
                        {lObj.subjectShort} #{lObj.lessonNumber}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
