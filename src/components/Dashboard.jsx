import React, { useState } from 'react';
import {
  Flame, Sparkles, Calendar, Play, Headphones, ArrowRight, CheckCircle2,
  Zap, Clock, Pencil, Layers, Share2, Check, Edit3, FileCheck2, Waves, Radio
} from 'lucide-react';
import { SUBJECTS, CATCHUP_PLAN, getAllLessons } from '../data';

export default function Dashboard({
  userName,
  onUpdateName,
  xp,
  dailyXp,
  dailyGoal,
  streak,
  completedLessons,
  wrongIds,
  brownNoiseOn,
  streamMode,
  onToggleBrownNoise,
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

  // Dynamic days until exam start (Jan 15, 2027)
  const now = new Date();
  const examStart = new Date('2027-01-15T00:00:00');
  const daysLeft = Math.max(1, Math.ceil((examStart - now) / (1000 * 60 * 60 * 24)));

  // Pick next recommended lesson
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
    <div className="space-y-7 max-w-6xl mx-auto">
      {/* Top SimpleClub / Duolingo Gamification Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
            <span>OTH Club · 7. Semester OTH Regensburg</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 normal-case">
              ✓ Geprüft &amp; aktuell
            </span>
          </div>
          {editingName ? (
            <form onSubmit={saveName} className="flex items-center gap-2 mt-1">
              <input
                autoFocus
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Dein Vorname..."
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-indigo-500 text-white font-bold text-lg focus:outline-none"
              />
              <button type="submit" className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer">
                Speichern
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 mt-0.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Hey {displayName}! Rocken wir die Klausuren.
              </h1>
              <button
                onClick={() => { setNameInput(userName || ''); setEditingName(true); }}
                title="Namen anpassen"
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <p className="text-sm text-slate-400 mt-1">
            Erklärclips → Swipe-Karten → Klausur-Sprint → WP Zeichen-Trainer → Podcasts für unterwegs. Dein Fortschritt bleibt lokal im Browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-900 border border-slate-800">
            <Calendar className="w-4 h-4 text-rose-400" />
            <div className="text-xs">
              <div className="font-extrabold text-white">{daysLeft} Tage</div>
              <div className="text-[10px] text-slate-400">bis Mitte Jan.</div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-900 border border-slate-800">
            <Flame className="w-4 h-4 text-orange-400" />
            <div className="text-xs">
              <div className="font-extrabold text-white">{streak} Tag{streak === 1 ? '' : 'e'}</div>
              <div className="text-[10px] text-slate-400">{dailyXp}/{dailyGoal} XP heute</div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-900 border border-slate-800">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <div className="text-xs">
              <div className="font-extrabold text-white">{xp} XP · Lvl {level}</div>
              <div className="text-[10px] text-slate-400">{masteryPct} % fertig</div>
            </div>
          </div>
          {onShareApp && (
            <button
              onClick={onShareApp}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold cursor-pointer transition shadow"
            >
              {sharedToast ? <><Check className="w-4 h-4" /> Kopiert!</> : <><Share2 className="w-4 h-4" /> Teilen</>}
            </button>
          )}
        </div>
      </div>

      {/* ADHD Hard-Mode & Twitch Study-Stream Quick Launch Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-purple-600/20 via-indigo-600/20 to-emerald-600/20 border border-indigo-400/35 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
            🧠 ADHD Challenge-Starter · Null Ablenkung, echte Prüfungshärte
          </div>
          <div className="text-sm sm:text-base font-extrabold text-white">
            Kein Bock auf stumpfes Lesen? Starte direkt im Hard-Mode mit Brown Noise, Bionic Reading &amp; echten Altklausuren!
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={onActivateAdhdHardMode}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer shadow"
          >
            <FileCheck2 className="w-4 h-4" /> Hard-Mode + Altklausur starten
          </button>
          <button
            onClick={onToggleBrownNoise}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border font-bold text-xs cursor-pointer ${
              brownNoiseOn
                ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-400'
            }`}
          >
            <Waves className="w-4 h-4" /> {brownNoiseOn ? 'Brown Noise AN' : 'Brown Noise'}
          </button>
          <button
            onClick={onToggleStreamMode}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border font-bold text-xs cursor-pointer ${
              streamMode
                ? 'bg-purple-500/30 border-purple-400 text-purple-100'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-purple-400'
            }`}
          >
            <Radio className="w-4 h-4" /> {streamMode ? 'Twitch HUD AN' : 'Twitch Stream-HUD'}
          </button>
        </div>
      </div>

      {/* Viral Learning Modes Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div
          onClick={onOpenExams}
          className="p-4 rounded-2xl bg-gradient-to-br from-emerald-600/25 to-slate-900 border border-emerald-500/45 hover:border-emerald-400 transition cursor-pointer flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/25 flex items-center justify-center">
              <FileCheck2 className="w-4 h-4 text-emerald-300" />
            </div>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950">NOTE 1,0–5,0</span>
          </div>
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-emerald-200">5 Altklausuren</div>
            <div className="text-xs text-slate-400 mt-0.5">Original Prof-Stil mit Timer &amp; Erwartungshorizont</div>
          </div>
        </div>
        <div
          onClick={onOpenSwipe}
          className="p-4 rounded-2xl bg-gradient-to-br from-violet-600/25 to-slate-900 border border-violet-500/40 hover:border-violet-400 transition cursor-pointer flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-violet-500/25 flex items-center justify-center">
              <Layers className="w-4 h-4 text-violet-300" />
            </div>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-violet-500 text-white">TINDER-MODUS</span>
          </div>
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-violet-200">Swipe-Karteikarten</div>
            <div className="text-xs text-slate-400 mt-0.5">85+ Merksätze, Fallen &amp; Formeln mit Spaced Repetition</div>
          </div>
        </div>

        <div
          onClick={onOpenBlitz}
          className="p-4 rounded-2xl bg-gradient-to-br from-rose-600/25 to-slate-900 border border-rose-500/40 hover:border-rose-400 transition cursor-pointer flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-rose-500/25 flex items-center justify-center">
              <Flame className="w-4 h-4 text-rose-300" />
            </div>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-500 text-white">3 ❤️ · COMBO</span>
          </div>
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-rose-200">Klausur-Sprint</div>
            <div className="text-xs text-slate-400 mt-0.5">22-Sek.-Blitzquiz mit Highscore &amp; Kommilitonen-Challenge</div>
          </div>
        </div>

        <div
          onClick={onOpenGraphTrainer}
          className="p-4 rounded-2xl bg-gradient-to-br from-amber-600/25 to-slate-900 border border-amber-500/40 hover:border-amber-400 transition cursor-pointer flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-amber-500/25 flex items-center justify-center">
              <Pencil className="w-4 h-4 text-amber-300" />
            </div>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500 text-slate-950">9 GRAPHEN</span>
          </div>
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-amber-200">WP Zeichen-Trainer</div>
            <div className="text-xs text-slate-400 mt-0.5">Blind zeichnen + korrigiertes Overlay &amp; Wirkungskette</div>
          </div>
        </div>

        <div
          onClick={() => onOpenPodcast('ups-db-special')}
          className="p-4 rounded-2xl bg-gradient-to-br from-cyan-600/25 to-slate-900 border border-cyan-500/40 hover:border-cyan-400 transition cursor-pointer flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/25 flex items-center justify-center">
              <Headphones className="w-4 h-4 text-cyan-300" />
            </div>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500 text-slate-950">6 PODCASTS</span>
          </div>
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-cyan-200">Podcasts für die Fahrt</div>
            <div className="text-xs text-slate-400 mt-0.5">~60 Min Dialog-Audio (inkl. Deckungsbeitrag-Spezial)</div>
          </div>
        </div>
      </div>

      {/* Hero Row: Next Lesson CTA + Error Trainer Shortcut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div
          onClick={() => onOpenLesson(nextLesson.subjectId, nextLesson.id)}
          className="lg:col-span-2 p-6 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 border border-indigo-400/30 shadow-xl cursor-pointer group relative overflow-hidden flex flex-col justify-between gap-4"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl group-hover:scale-110 transition duration-500" />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-white">
              ⚡ Dein nächster 10-Minuten-Block
            </span>
            <span className="text-xs font-mono text-indigo-100 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {nextLesson.duration} · +{nextLesson.xp} XP
            </span>
          </div>
          <div className="relative z-10">
            <div className="text-xs font-semibold text-indigo-200">{nextLesson.subjectName}</div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">{nextLesson.title}</h2>
            <p className="text-sm text-indigo-100/90 mt-1">{nextLesson.subtitle}</p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-xs text-indigo-100">
              1. Kurzclip → 2. Spickzettel &amp; Interaktives Lab → 3. {nextLesson.exercises.length} Übungen
            </div>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-950 font-extrabold text-sm shadow group-hover:translate-x-0.5 transition cursor-pointer">
              <Play className="w-4 h-4 fill-slate-950" /> Jetzt starten
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div
            onClick={onOpenTrainer}
            className="flex-1 p-5 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition cursor-pointer flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-300">
                {wrongIds.length > 0 ? `${wrongIds.length} Fehler offen` : 'Open-Book PRM'}
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Fehler-Drill &amp; PRM-Index</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Trainiere gezielt deine falsch beantworteten Fragen + blitzschnelle PRM-Open-Book-Suche!
              </p>
            </div>
            <div className="text-xs font-bold text-emerald-300 inline-flex items-center gap-1">
              Öffnen <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => onOpenLesson('ups', 'ups-4')}
            className="p-4 rounded-2xl bg-slate-900 border border-cyan-500/35 hover:border-cyan-400 transition cursor-pointer flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-[10px] font-extrabold uppercase text-cyan-300">UPS Highlight · ELO + VHB</div>
              <div className="font-bold text-sm text-white">Deckungsbeitrag (DB I–V) + 7 Aufgaben</div>
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-300 shrink-0" />
          </div>
        </div>
      </div>

      {/* All 5 Subjects Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white">Deine 5 Prüfungsfächer</h2>
          <span className="text-xs text-slate-400">{doneCount} / {totalLessons} Lektionen erledigt</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SUBJECTS.map((s) => {
            const done = s.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = Math.round((done / s.lessons.length) * 100);
            return (
              <div
                key={s.id}
                onClick={() => onOpenSubject(s.id)}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition cursor-pointer flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-slate-950"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.short}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenPodcast(s.id);
                      }}
                      title={`${s.short} Podcast anhören`}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                    >
                      <Headphones className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h3 className="font-bold text-sm text-white leading-snug group-hover:text-indigo-200 transition">
                    {s.name}
                  </h3>
                  <div className="text-[11px] text-slate-400">{s.badge}</div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-slate-400">{done}/{s.lessons.length} Lektionen</span>
                    <span className="text-white font-bold">{pct} %</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full transition-all duration-500"
                      style={{ width: `${Math.max(pct, 4)}%`, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6-Week Catch-Up Plan until Mid-January */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-white">6-Wochen-Aufholplan bis Mitte Januar</h2>
            <p className="text-xs text-slate-400">
              Abgestimmt auf Paper CC (06.12.), erste UPS-Prüfung im Januar und alle 5 Klausuren im WiSe 26/27. Klicke direkt in jede Lektion!
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {CATCHUP_PLAN.map((w, idx) => {
            const wDone = w.lessons.filter((id) => completedLessons.includes(id)).length;
            const allW = wDone === w.lessons.length;
            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border space-y-2.5 ${
                  allW ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-900/80 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-white">{w.week}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-indigo-300">
                    {w.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{w.focus}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {w.lessons.map((lid) => {
                    const lObj = allLessons.find((x) => x.id === lid);
                    if (!lObj) return null;
                    const isD = completedLessons.includes(lid);
                    return (
                      <button
                        key={lid}
                        onClick={() => onOpenLesson(lObj.subjectId, lObj.id)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border transition ${
                          isD
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-indigo-500'
                        }`}
                      >
                        {isD && <CheckCircle2 className="w-3 h-3" />}
                        {lObj.subjectShort} #{lObj.lessonNumber}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => onOpenPodcast(w.podcast)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 cursor-pointer"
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
