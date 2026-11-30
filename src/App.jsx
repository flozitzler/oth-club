import React, { useEffect, useState } from 'react';
import {
  Home, Headphones, Zap, GraduationCap, Menu, X, Pencil, Layers, Flame,
  Volume2, VolumeX, Share2, Check, Shield
} from 'lucide-react';
import { SUBJECTS, SUBJECT_MAP } from './data';
import Dashboard from './components/Dashboard';
import SubjectView from './components/SubjectView';
import LessonView from './components/LessonView';
import PodcastStudio from './components/PodcastStudio';
import ErrorTrainer from './components/ErrorTrainer';
import GraphTrainer from './components/GraphTrainer';
import SwipeCards from './components/SwipeCards';
import ExamBlitz from './components/ExamBlitz';
import PomodoroWidget from './components/PomodoroWidget';
import AdminPanel from './components/AdminPanel';
import { isSoundEnabled, setSoundEnabled, playLevelUp, triggerConfetti } from './utils/soundFx';
import { syncUserRecord } from './utils/analyticsDb';

const STORAGE_KEY = 'oth_club_progress_v2';
const DAILY_GOAL = 100;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadState() {
  const today = todayKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('oth_club_progress_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      const sameDay = parsed.lastActiveDate === today;
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const streak = sameDay
        ? (parsed.streak || 1)
        : parsed.lastActiveDate === yesterday
        ? (parsed.streak || 1) + 1
        : 1;
      return {
        userName: parsed.userName || '',
        xp: parsed.xp || 0,
        dailyXp: sameDay ? (parsed.dailyXp || 0) : 0,
        lastActiveDate: today,
        streak,
        completedLessons: parsed.completedLessons || [],
        wrongIds: parsed.wrongIds || [],
        listenedPodcasts: parsed.listenedPodcasts || [],
      };
    }
  } catch {}
  return {
    userName: '',
    xp: 0,
    dailyXp: 0,
    lastActiveDate: today,
    streak: 1,
    completedLessons: [],
    wrongIds: [],
    listenedPodcasts: [],
  };
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [view, setView] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#admin'
      ? { type: 'admin' }
      : { type: 'dashboard' }
  ); // dashboard | subject | lesson | podcasts | trainer | wp-draw | swipe | blitz | admin
  const [mobileMenu, setMobileMenu] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const [sharedToast, setSharedToast] = useState(false);

  const viewLabel = (v) => {
    if (v.type === 'lesson') return `Lektion ${v.lessonId}`;
    if (v.type === 'subject') return `Fach ${(v.subjectId || '').toUpperCase()}`;
    return v.type;
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    syncUserRecord(state, viewLabel(view));
  }, [state, view]);

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#admin') setView({ type: 'admin' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const addXp = (prev, amount) => {
    const prevDaily = prev.dailyXp || 0;
    const nextDaily = prevDaily + amount;
    if (prevDaily < DAILY_GOAL && nextDaily >= DAILY_GOAL) {
      setTimeout(() => {
        playLevelUp();
        triggerConfetti();
      }, 200);
    }
    return {
      xp: prev.xp + amount,
      dailyXp: nextDaily,
      lastActiveDate: todayKey(),
    };
  };

  const handleRecordExercise = (exId, ok) => {
    setState((prev) => {
      const wrongSet = new Set(prev.wrongIds);
      if (ok) wrongSet.delete(exId);
      else wrongSet.add(exId);
      const next = {
        ...prev,
        ...addXp(prev, ok ? 20 : 5),
        wrongIds: Array.from(wrongSet),
      };
      syncUserRecord(next, viewLabel(view), {
        type: 'exercise',
        ok,
        detail: `Aufgabe ${exId} ${ok ? 'richtig ✅' : 'falsch ❌'}`,
        xpDelta: ok ? 20 : 5,
      });
      return next;
    });
  };

  const handleMarkLessonDone = (lessonId, lessonXp) => {
    setState((prev) => {
      const already = prev.completedLessons.includes(lessonId);
      const next = {
        ...prev,
        ...(already ? {} : addXp(prev, lessonXp)),
        completedLessons: already ? prev.completedLessons : [...prev.completedLessons, lessonId],
      };
      if (!already) {
        syncUserRecord(next, `Lektion ${lessonId}`, {
          type: 'lesson',
          detail: `Lektion ${lessonId} abgeschlossen 🎉`,
          xpDelta: lessonXp,
        });
      }
      return next;
    });
  };

  const handleListenXp = (podId) => {
    setState((prev) => {
      if (prev.listenedPodcasts.includes(podId)) return prev;
      const next = {
        ...prev,
        ...addXp(prev, 100),
        listenedPodcasts: [...prev.listenedPodcasts, podId],
      };
      syncUserRecord(next, 'podcasts', {
        type: 'podcast',
        detail: `Podcast ${podId} durchgehört 🎧`,
        xpDelta: 100,
      });
      return next;
    });
  };

  const handleAwardXp = (amount) => {
    setState((prev) => {
      const next = {
        ...prev,
        ...addXp(prev, amount),
      };
      syncUserRecord(next, viewLabel(view), {
        type: 'activity',
        detail: `Aktivität in ${viewLabel(view)}`,
        xpDelta: amount,
      });
      return next;
    });
  };

  const handleUpdateName = (name) => {
    setState((prev) => ({ ...prev, userName: name }));
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleShareApp = async () => {
    const url = window.location.href.split('#')[0];
    const text = `🎓 OTH Club – Interaktive Lern-App fürs 7. Semester OTH Regensburg (WP, IUF, PRM, CC, UPS): Erklärclips, 6 Podcasts, Swipe-Karteikarten, Klausur-Sprint & WP Zeichen-Trainer! 👉 ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'OTH Club · 7. Semester OTH Regensburg', text, url });
        return;
      } catch {}
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setSharedToast(true);
    setTimeout(() => setSharedToast(false), 2600);
  };

  const openDashboard = () => { setView({ type: 'dashboard' }); setMobileMenu(false); };
  const openSubject = (subjectId) => { setView({ type: 'subject', subjectId }); setMobileMenu(false); };
  const openLesson = (subjectId, lessonId) => { setView({ type: 'lesson', subjectId, lessonId }); setMobileMenu(false); };
  const openPodcast = (podcastId = 'wp') => { setView({ type: 'podcasts', podcastId }); setMobileMenu(false); };
  const openTrainer = () => { setView({ type: 'trainer' }); setMobileMenu(false); };
  const openGraphTrainer = () => { setView({ type: 'wp-draw' }); setMobileMenu(false); };
  const openSwipe = () => { setView({ type: 'swipe' }); setMobileMenu(false); };
  const openBlitz = () => { setView({ type: 'blitz' }); setMobileMenu(false); };
  const openAdmin = () => { setView({ type: 'admin' }); setMobileMenu(false); };

  const activeSubject = view.subjectId ? SUBJECT_MAP[view.subjectId] : null;
  const activeLessonIdx = activeSubject && view.lessonId
    ? activeSubject.lessons.findIndex((l) => l.id === view.lessonId)
    : -1;
  const activeLesson = activeLessonIdx >= 0 ? activeSubject.lessons[activeLessonIdx] : null;
  const nextLesson = activeLessonIdx >= 0 ? activeSubject.lessons[activeLessonIdx + 1] : null;

  const dailyPct = Math.min(100, Math.round(((state.dailyXp || 0) / DAILY_GOAL) * 100));

  const NavItems = () => (
    <div className="flex flex-col h-full justify-between gap-5">
      <div className="space-y-5">
        <div className="flex items-center justify-between px-1">
          <div onClick={openDashboard} className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-base tracking-tight text-white leading-none">OTH Club</div>
              <div className="text-[10px] text-slate-400 font-medium mt-0.5">7. Semester · OTH Regensburg</div>
            </div>
          </div>
          <button
            onClick={toggleSound}
            title={soundOn ? 'Sound-Effekte aus' : 'Sound-Effekte an'}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
          </button>
        </div>

        {/* Daily XP Goal Bar */}
        <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-white flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-400" /> Tagesziel
            </span>
            <span className="font-mono text-amber-300 font-bold">
              {state.dailyXp || 0} / {DAILY_GOAL} XP
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
          <div className="text-[10px] text-slate-400">
            {dailyPct >= 100 ? '🔥 Tagesziel geknackt! Streak gesichert!' : `Noch ${DAILY_GOAL - (state.dailyXp || 0)} XP bis zum Tagesziel`}
          </div>
        </div>

        <nav className="space-y-1 text-sm">
          <button
            onClick={openDashboard}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition cursor-pointer ${
              view.type === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Home className="w-4 h-4" /> Lernplan &amp; Home
          </button>
          <button
            onClick={openSwipe}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-semibold transition cursor-pointer ${
              view.type === 'swipe' ? 'bg-violet-500 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center gap-2.5"><Layers className="w-4 h-4" /> Swipe-Karten</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet-500/20 text-violet-300 font-bold">NEU</span>
          </button>
          <button
            onClick={openBlitz}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-semibold transition cursor-pointer ${
              view.type === 'blitz' ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center gap-2.5"><Flame className="w-4 h-4" /> Klausur-Sprint</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold">3 ❤️</span>
          </button>
          <button
            onClick={openGraphTrainer}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-semibold transition cursor-pointer ${
              view.type === 'wp-draw' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center gap-2.5"><Pencil className="w-4 h-4" /> WP Zeichen-Trainer</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
              view.type === 'wp-draw' ? 'bg-slate-950/20 text-slate-950' : 'bg-amber-500/15 text-amber-300'
            }`}>
              9
            </span>
          </button>
          <button
            onClick={() => openPodcast('ups-db-special')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition cursor-pointer ${
              view.type === 'podcasts' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Headphones className="w-4 h-4" /> Podcasts (Fahrt)
            <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-slate-800 text-cyan-300 font-bold">6</span>
          </button>
          <button
            onClick={openTrainer}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-semibold transition cursor-pointer ${
              view.type === 'trainer' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center gap-2.5"><Zap className="w-4 h-4" /> Fehler &amp; PRM-Suche</span>
            {state.wrongIds.length > 0 && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold">
                {state.wrongIds.length}
              </span>
            )}
          </button>
        </nav>

        <div className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Alle 5 Prüfungsfächer
          </div>
          {SUBJECTS.map((s) => {
            const done = s.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const active = (view.type === 'subject' || view.type === 'lesson') && view.subjectId === s.id;
            return (
              <button
                key={s.id}
                onClick={() => openSubject(s.id)}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  active ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="truncate">{s.name}</span>
                </span>
                <span className="font-mono text-[10px] text-slate-500 shrink-0">
                  {done}/{s.lessons.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <PomodoroWidget onCompleteSprint={(xpBonus) => handleAwardXp(xpBonus)} />
        <button
          onClick={handleShareApp}
          className="w-full py-2.5 px-3 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 text-xs font-bold text-indigo-200 flex items-center justify-center gap-1.5 cursor-pointer transition"
        >
          {sharedToast ? <><Check className="w-3.5 h-3.5 text-emerald-400" /> Link kopiert!</> : <><Share2 className="w-3.5 h-3.5" /> Mit Kommilitonen teilen</>}
        </button>
        <div className="flex items-center justify-between px-1 pt-0.5 text-[10px] text-slate-600">
          <span>Lern-Stats lokal/Sync</span>
          <button
            onClick={openAdmin}
            className={`inline-flex items-center gap-1 hover:text-slate-300 cursor-pointer transition ${
              view.type === 'admin' ? 'text-indigo-400 font-bold' : ''
            }`}
          >
            <Shield className="w-3 h-3" /> Admin
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 border-r border-slate-900 p-4 sticky top-0 h-screen overflow-y-auto bg-slate-950/95">
        <NavItems />
      </aside>

      {/* Mobile Header & Drawer */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-slate-900 sticky top-0 z-30 bg-slate-950/95 backdrop-blur">
          <div onClick={openDashboard} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold text-sm text-white">OTH Club</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={openSwipe} className="p-2 rounded-lg bg-slate-900 text-violet-400" title="Swipe-Karten">
              <Layers className="w-4 h-4" />
            </button>
            <button onClick={openBlitz} className="p-2 rounded-lg bg-slate-900 text-rose-400" title="Klausur-Sprint">
              <Flame className="w-4 h-4" />
            </button>
            <button onClick={handleShareApp} className="p-2 rounded-lg bg-slate-900 text-indigo-300" title="Teilen">
              {sharedToast ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="p-2 rounded-lg bg-slate-900 text-slate-200">
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {mobileMenu && (
          <div className="lg:hidden fixed inset-0 z-40 bg-slate-950/95 p-5 overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button onClick={() => setMobileMenu(false)} className="p-2 rounded-lg bg-slate-900 text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            <NavItems />
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {view.type === 'dashboard' && (
            <Dashboard
              userName={state.userName}
              onUpdateName={handleUpdateName}
              xp={state.xp}
              dailyXp={state.dailyXp || 0}
              dailyGoal={DAILY_GOAL}
              streak={state.streak}
              completedLessons={state.completedLessons}
              wrongIds={state.wrongIds}
              onOpenSubject={openSubject}
              onOpenLesson={openLesson}
              onOpenPodcast={openPodcast}
              onOpenTrainer={openTrainer}
              onOpenGraphTrainer={openGraphTrainer}
              onOpenSwipe={openSwipe}
              onOpenBlitz={openBlitz}
              onShareApp={handleShareApp}
              sharedToast={sharedToast}
            />
          )}

          {view.type === 'subject' && activeSubject && (
            <SubjectView
              subject={activeSubject}
              completedLessons={state.completedLessons}
              onBack={openDashboard}
              onOpenLesson={openLesson}
              onOpenPodcast={openPodcast}
              onOpenGraphTrainer={openGraphTrainer}
            />
          )}

          {view.type === 'lesson' && activeSubject && activeLesson && (
            <LessonView
              subject={activeSubject}
              lesson={activeLesson}
              nextLesson={nextLesson}
              completedLessons={state.completedLessons}
              onBack={() => openSubject(activeSubject.id)}
              onOpenLesson={openLesson}
              onRecordExercise={handleRecordExercise}
              onMarkLessonDone={handleMarkLessonDone}
            />
          )}

          {view.type === 'podcasts' && (
            <PodcastStudio
              initialPodcastId={view.podcastId}
              onListenXp={handleListenXp}
            />
          )}

          {view.type === 'trainer' && (
            <ErrorTrainer
              wrongIds={state.wrongIds}
              onRecordExercise={handleRecordExercise}
            />
          )}

          {view.type === 'wp-draw' && (
            <GraphTrainer onAwardXp={handleAwardXp} />
          )}

          {view.type === 'swipe' && (
            <SwipeCards onAwardXp={handleAwardXp} />
          )}

          {view.type === 'blitz' && (
            <ExamBlitz
              onAwardXp={handleAwardXp}
              onRecordExercise={handleRecordExercise}
            />
          )}

          {view.type === 'admin' && <AdminPanel />}
        </main>
      </div>
    </div>
  );
}
