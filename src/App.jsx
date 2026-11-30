import React, { useEffect, useState } from 'react';
import {
  Home, Headphones, Zap, GraduationCap, Menu, X, Pencil, Layers, Flame,
  Volume2, VolumeX, Share2, Check, Shield, FileCheck2, Waves, Eye,
  Maximize2, Minimize2, Radio, Sparkles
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
import ExamSimulator from './components/ExamSimulator';
import PomodoroWidget from './components/PomodoroWidget';
import AdminPanel from './components/AdminPanel';
import AmbientBackdrop, { VISUAL_MODES } from './components/AmbientBackdrop';
import { isSoundEnabled, setSoundEnabled, playLevelUp, triggerConfetti, playFlip } from './utils/soundFx';
import { FOCUS_SOUNDS, startFocusSound, stopBrownNoise, setBrownNoiseVolume } from './utils/brownNoise';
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
  );
  const [mobileMenu, setMobileMenu] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const [sharedToast, setSharedToast] = useState(false);

  // ADHD Focus, Soundscapes, Visual Ambience & Twitch Stream HUD
  const [bionicMode, setBionicMode] = useState(() => {
    try { return localStorage.getItem('oth_club_bionic') === '1'; } catch { return false; }
  });
  const [tunnelMode, setTunnelMode] = useState(false);
  const [focusSound, setFocusSound] = useState(null); // null | 'brown' | 'pink' | 'rain' | 'cabin' | 'gamma'
  const [soundVol, setSoundVol] = useState(0.24);
  const [visualMode, setVisualMode] = useState(() => {
    try { return localStorage.getItem('oth_club_visual') || 'off'; } catch { return 'off'; }
  });
  const [fidgetCount, setFidgetCount] = useState(0);
  const [streamMode, setStreamMode] = useState(false);
  const [streamMission, setStreamMission] = useState('Klausur-Grind · 7. Semester OTH Regensburg');
  const [streamSeconds, setStreamSeconds] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);

  const viewLabel = (v) => {
    if (v.type === 'lesson') return `Lektion ${v.lessonId}`;
    if (v.type === 'subject') return `Fach ${(v.subjectId || '').toUpperCase()}`;
    return v.type;
  };

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    syncUserRecord(state, viewLabel(view));
  }, [state, view]);

  useEffect(() => {
    try { localStorage.setItem('oth_club_bionic', bionicMode ? '1' : '0'); } catch {}
  }, [bionicMode]);

  useEffect(() => {
    try { localStorage.setItem('oth_club_visual', visualMode); } catch {}
  }, [visualMode]);

  useEffect(() => {
    if (!streamMode) return;
    const id = setInterval(() => setStreamSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [streamMode]);

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#admin') setView({ type: 'admin' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const selectFocusSound = (modeId) => {
    if (focusSound === modeId) {
      stopBrownNoise();
      setFocusSound(null);
    } else {
      startFocusSound(modeId, soundVol);
      setFocusSound(modeId);
    }
  };

  const handleSoundVol = (v) => {
    setSoundVol(v);
    if (focusSound) setBrownNoiseVolume(v);
  };

  const activateAdhdHardMode = () => {
    if (!focusSound) {
      startFocusSound('brown', soundVol);
      setFocusSound('brown');
    }
    if (visualMode === 'off') setVisualMode('embers');
    setBionicMode(true);
    setTunnelMode(true);
    setView({ type: 'exams' });
    setMobileMenu(false);
  };

  const handleFidgetPop = () => {
    playFlip();
    setFidgetCount((c) => c + 1);
  };

  const addXp = (prev, amount) => {
    setSessionXp((x) => x + amount);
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
        detail: `Aufgabe ${exId} ${ok ? 'richtig' : 'falsch'}`,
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
          detail: `Lektion ${lessonId} abgeschlossen`,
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
        detail: `Podcast ${podId} durchgehört`,
        xpDelta: 100,
      });
      return next;
    });
  };

  const handleAwardXp = (amount) => {
    setState((prev) => {
      const next = { ...prev, ...addXp(prev, amount) };
      syncUserRecord(next, viewLabel(view), {
        type: 'activity',
        detail: `Aktivität in ${viewLabel(view)}`,
        xpDelta: amount,
      });
      return next;
    });
  };

  const handleUpdateName = (name) => setState((prev) => ({ ...prev, userName: name }));
  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleShareApp = async () => {
    const url = window.location.href.split('#')[0];
    const text = `OTH Club – Interaktive Lern-App fürs 7. Semester OTH Regensburg (WP, IUF, PRM, CC, UPS): 5 neue Kapitelvideos, 5 Altklausuren, 6 Podcasts, Swipe-Karten & WP Zeichen-Trainer 👉 ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'OTH Club · 7. Semester OTH Regensburg', text, url });
        return;
      } catch {}
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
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
  const openExams = () => { setView({ type: 'exams' }); setMobileMenu(false); };
  const openAdmin = () => { setView({ type: 'admin' }); setMobileMenu(false); };

  const activeSubject = view.subjectId ? SUBJECT_MAP[view.subjectId] : null;
  const activeLessonIdx = activeSubject && view.lessonId
    ? activeSubject.lessons.findIndex((l) => l.id === view.lessonId)
    : -1;
  const activeLesson = activeLessonIdx >= 0 ? activeSubject.lessons[activeLessonIdx] : null;
  const nextLesson = activeLessonIdx >= 0 ? activeSubject.lessons[activeLessonIdx + 1] : null;

  const dailyPct = Math.min(100, Math.round(((state.dailyXp || 0) / DAILY_GOAL) * 100));
  const fmtStreamClock = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const NavItems = () => (
    <div className="flex flex-col h-full justify-between gap-4">
      <div className="space-y-4">
        {/* Clean WhatsApp-style App Header */}
        <div className="flex items-center justify-between px-1">
          <div onClick={openDashboard} className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-[#00a884] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-[#0b141a]" />
            </div>
            <div>
              <div className="font-bold text-base tracking-tight text-[#e9edef] leading-none">OTH Club</div>
              <div className="text-[11px] text-[#8696a0] mt-0.5">7. Semester · Regensburg</div>
            </div>
          </div>
          <button
            onClick={toggleSound}
            title={soundOn ? 'Feedback-Töne aus' : 'Feedback-Töne an'}
            className="p-2 rounded-full bg-[#202c33] text-[#aebac1] hover:text-white cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[#00a884]" /> : <VolumeX className="w-4 h-4 text-[#8696a0]" />}
          </button>
        </div>

        {/* Daily Goal Pill */}
        <div className="p-3 rounded-2xl bg-[#111b21] border border-[#222e35] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#e9edef] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#ff4458]" /> Tagesziel
            </span>
            <span className="font-mono text-[#00a884] font-bold">{state.dailyXp || 0} / {DAILY_GOAL} XP</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#202c33] overflow-hidden">
            <div className="h-full bg-[#00a884] transition-all duration-500" style={{ width: `${dailyPct}%` }} />
          </div>
        </div>

        {/* Clean Primary Navigation */}
        <nav className="space-y-0.5 text-[13px]">
          {[
            { id: 'dashboard', label: 'Start & Lernplan', icon: Home, onClick: openDashboard },
            { id: 'exams', label: 'Altklausuren', icon: FileCheck2, badge: '5', onClick: openExams },
            { id: 'swipe', label: 'Swipe-Karten', icon: Layers, badge: '85+', onClick: openSwipe },
            { id: 'blitz', label: 'Klausur-Sprint', icon: Flame, badge: '3 ❤️', onClick: openBlitz },
            { id: 'wp-draw', label: 'WP Zeichen-Trainer', icon: Pencil, badge: '9', onClick: openGraphTrainer },
            { id: 'podcasts', label: 'Podcasts (Fahrt)', icon: Headphones, badge: '6', onClick: () => openPodcast('ups-db-special') },
            { id: 'trainer', label: 'Fehler & PRM-Suche', icon: Zap, badge: state.wrongIds.length > 0 ? String(state.wrongIds.length) : null, onClick: openTrainer },
          ].map((item) => {
            const Icon = item.icon;
            const active = view.type === item.id;
            return (
              <button
                key={item.id}
                onClick={item.onClick}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#202c33] text-[#00a884] font-semibold'
                    : 'text-[#aebac1] hover:bg-[#111b21] hover:text-[#e9edef]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    active ? 'bg-[#00a884] text-[#0b141a]' : 'bg-[#202c33] text-[#8696a0]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Immersive Focus Studio (5 Sounds + 5 Visuals + Tunnel + Marker + Stream) */}
        <div className="p-3 rounded-2xl bg-[#111b21] border border-[#222e35] space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#8696a0] uppercase tracking-wider">
            <span>Fokus &amp; Atmosphäre</span>
            <button
              onClick={handleFidgetPop}
              title="Fidget Pop für unruhige Finger"
              className="px-2 py-0.5 rounded-full bg-[#202c33] hover:bg-[#2a3942] text-[#e9edef] normal-case font-mono text-[10px] cursor-pointer active:scale-90 transition"
            >
              Pop {fidgetCount > 0 ? `×${fidgetCount}` : '●'}
            </button>
          </div>

          {/* 5 Focus Soundscapes */}
          <div className="flex flex-wrap gap-1">
            {FOCUS_SOUNDS.map((s) => {
              const active = focusSound === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => selectFocusSound(s.id)}
                  title={s.desc}
                  className={`px-2 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#00a884] text-[#0b141a]'
                      : 'bg-[#202c33] text-[#aebac1] hover:text-white'
                  }`}
                >
                  {s.emoji} {s.label}
                </button>
              );
            })}
          </div>

          {focusSound && (
            <div className="flex items-center gap-2 text-[10px] text-[#00a884]">
              <Waves className="w-3.5 h-3.5 shrink-0" />
              <input
                type="range"
                min="0.04"
                max="0.55"
                step="0.02"
                value={soundVol}
                onChange={(e) => handleSoundVol(parseFloat(e.target.value))}
                className="flex-1 h-1 accent-[#00a884] cursor-pointer"
              />
              <span className="font-mono">{Math.round(soundVol * 180)}%</span>
            </div>
          )}

          {/* 5 Immersive Visual Modes */}
          <div className="flex flex-wrap gap-1 pt-1 border-t border-[#222e35]">
            {VISUAL_MODES.map((v) => {
              const active = visualMode === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setVisualMode(v.id)}
                  className={`px-2 py-1 rounded-full text-[10px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#ff4458] text-white'
                      : 'bg-[#0b141a] text-[#8696a0] hover:text-white'
                  }`}
                >
                  {v.emoji} {v.label}
                </button>
              );
            })}
          </div>

          {/* Marker / Tunnel / Twitch HUD */}
          <div className="grid grid-cols-3 gap-1 pt-1 border-t border-[#222e35] text-[10px]">
            <button
              onClick={() => setBionicMode((b) => !b)}
              className={`py-1.5 rounded-lg font-semibold cursor-pointer ${
                bionicMode ? 'bg-[#00a884]/20 text-[#00a884]' : 'bg-[#0b141a] text-[#8696a0] hover:text-white'
              }`}
            >
              <Eye className="w-3 h-3 mx-auto mb-0.5" /> Marker
            </button>
            <button
              onClick={() => setTunnelMode((t) => !t)}
              className={`py-1.5 rounded-lg font-semibold cursor-pointer ${
                tunnelMode ? 'bg-[#00a884]/20 text-[#00a884]' : 'bg-[#0b141a] text-[#8696a0] hover:text-white'
              }`}
            >
              <Maximize2 className="w-3 h-3 mx-auto mb-0.5" /> Zen
            </button>
            <button
              onClick={() => setStreamMode((s) => !s)}
              className={`py-1.5 rounded-lg font-semibold cursor-pointer ${
                streamMode ? 'bg-[#ff4458]/20 text-[#ff4458]' : 'bg-[#0b141a] text-[#8696a0] hover:text-white'
              }`}
            >
              <Radio className="w-3 h-3 mx-auto mb-0.5" /> Stream
            </button>
          </div>
        </div>

        {/* WhatsApp-Style Compact Subject List */}
        <div className="space-y-0.5">
          <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#8696a0]">
            Fächer
          </div>
          {SUBJECTS.map((s) => {
            const done = s.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const active = (view.type === 'subject' || view.type === 'lesson') && view.subjectId === s.id;
            return (
              <button
                key={s.id}
                onClick={() => openSubject(s.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition cursor-pointer ${
                  active ? 'bg-[#202c33] text-white font-semibold' : 'text-[#aebac1] hover:bg-[#111b21]'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold text-[#0b141a] shrink-0"
                    style={{ backgroundColor: s.color }}
                  >
                    {s.short.slice(0, 2)}
                  </span>
                  <span className="truncate">{s.name}</span>
                </span>
                <span className="font-mono text-[10px] text-[#8696a0] shrink-0">{done}/{s.lessons.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <PomodoroWidget onCompleteSprint={(xpBonus) => handleAwardXp(xpBonus)} />
        <button
          onClick={handleShareApp}
          className="w-full py-2.5 px-3 rounded-full bg-[#00a884] hover:bg-[#06cf9c] text-[#0b141a] text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition"
        >
          {sharedToast ? <><Check className="w-3.5 h-3.5" /> Link kopiert!</> : <><Share2 className="w-3.5 h-3.5" /> Mit Kommilitonen teilen</>}
        </button>
        {!streamMode && (
          <div className="flex items-center justify-between px-1 pt-0.5 text-[10px] text-[#667781]">
            <span>OTH Club · WiSe 26/27</span>
            <button
              onClick={openAdmin}
              className={`inline-flex items-center gap-1 hover:text-[#e9edef] cursor-pointer ${
                view.type === 'admin' ? 'text-[#00a884] font-bold' : ''
              }`}
            >
              <Shield className="w-3 h-3" /> Admin
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b141a] text-[#e9edef] flex relative">
      {/* Live Immersive Ambient Backdrop */}
      <AmbientBackdrop mode={visualMode} />

      {/* Desktop Sidebar (WhatsApp Left Pane — hidden in Zen/Tunnel Mode) */}
      {!tunnelMode && (
        <aside className="hidden lg:block w-72 shrink-0 border-r border-[#222e35] p-3.5 sticky top-0 h-screen overflow-y-auto bg-[#0b141a]/95 relative z-10">
          <NavItems />
        </aside>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 pb-20 lg:pb-0">
        {/* Twitch / Study-With-Me Live Streamer HUD */}
        {streamMode && (
          <div className="px-4 py-2.5 bg-[#111b21]/95 border-b border-[#ff4458]/40 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30 backdrop-blur">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ff4458] text-white text-[10px] font-extrabold tracking-wider animate-pulse shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-white" /> LIVE STUDY
              </span>
              <input
                value={streamMission}
                onChange={(e) => setStreamMission(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-bold text-[#e9edef] focus:outline-none border-b border-transparent focus:border-[#00a884] min-w-0 flex-1 max-w-md"
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-mono shrink-0">
              <span className="px-2.5 py-1 rounded-full bg-[#202c33] text-[#e9edef] font-bold">{fmtStreamClock(streamSeconds)}</span>
              <span className="px-2.5 py-1 rounded-full bg-[#202c33] text-[#00a884] font-bold">+{sessionXp} XP</span>
              <button
                onClick={() => setStreamMode(false)}
                className="px-3 py-1 rounded-full bg-[#202c33] hover:bg-[#2a3942] text-[#aebac1] font-sans text-[11px] font-semibold cursor-pointer"
              >
                Aus
              </button>
            </div>
          </div>
        )}

        {/* Zen / Tunnel Mode Exit Bar */}
        {tunnelMode && (
          <div className="px-4 py-2 bg-[#111b21]/95 border-b border-[#222e35] flex flex-wrap items-center justify-between gap-2 text-xs backdrop-blur">
            <span className="font-semibold text-[#00a884]">Zen-Modus aktiv · Null Ablenkung</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => selectFocusSound(focusSound || 'brown')}
                className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
                  focusSound ? 'bg-[#00a884] text-[#0b141a]' : 'bg-[#202c33] text-[#aebac1]'
                }`}
              >
                {focusSound ? `Sound: ${focusSound}` : 'Brown Noise'}
              </button>
              <button
                onClick={() => setBionicMode((b) => !b)}
                className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
                  bionicMode ? 'bg-[#00a884]/20 text-[#00a884]' : 'bg-[#202c33] text-[#aebac1]'
                }`}
              >
                Marker {bionicMode ? 'AN' : 'AUS'}
              </button>
              <button
                onClick={() => setTunnelMode(false)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#202c33] hover:bg-[#2a3942] text-white font-semibold cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" /> Menü
              </button>
            </div>
          </div>
        )}

        {/* Clean Mobile Header */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[#222e35] sticky top-0 z-20 bg-[#111b21]/95 backdrop-blur">
          <div onClick={openDashboard} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-[#00a884] flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-[#0b141a]" />
            </div>
            <span className="font-bold text-sm text-[#e9edef]">OTH Club</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => selectFocusSound(focusSound || 'brown')}
              className={`p-2 rounded-full ${focusSound ? 'bg-[#00a884] text-[#0b141a]' : 'bg-[#202c33] text-[#aebac1]'}`}
              title="Focus Sound"
            >
              <Waves className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="p-2 rounded-full bg-[#202c33] text-[#e9edef]"
            >
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {mobileMenu && (
          <div className="lg:hidden fixed inset-0 z-40 bg-[#0b141a] p-4 overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button onClick={() => setMobileMenu(false)} className="p-2 rounded-full bg-[#202c33] text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <NavItems />
          </div>
        )}

        {/* Main Content */}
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
              focusSound={focusSound}
              visualMode={visualMode}
              streamMode={streamMode}
              onSelectFocusSound={selectFocusSound}
              onSelectVisualMode={setVisualMode}
              onToggleStreamMode={() => setStreamMode((s) => !s)}
              onActivateAdhdHardMode={activateAdhdHardMode}
              onOpenSubject={openSubject}
              onOpenLesson={openLesson}
              onOpenPodcast={openPodcast}
              onOpenTrainer={openTrainer}
              onOpenGraphTrainer={openGraphTrainer}
              onOpenSwipe={openSwipe}
              onOpenBlitz={openBlitz}
              onOpenExams={openExams}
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
              bionicMode={bionicMode}
              onAwardXp={handleAwardXp}
              onBack={() => openSubject(activeSubject.id)}
              onOpenLesson={openLesson}
              onRecordExercise={handleRecordExercise}
              onMarkLessonDone={handleMarkLessonDone}
            />
          )}

          {view.type === 'podcasts' && (
            <PodcastStudio initialPodcastId={view.podcastId} onListenXp={handleListenXp} />
          )}

          {view.type === 'trainer' && (
            <ErrorTrainer wrongIds={state.wrongIds} onRecordExercise={handleRecordExercise} />
          )}

          {view.type === 'wp-draw' && <GraphTrainer onAwardXp={handleAwardXp} />}

          {view.type === 'swipe' && <SwipeCards onAwardXp={handleAwardXp} />}

          {view.type === 'blitz' && (
            <ExamBlitz onAwardXp={handleAwardXp} onRecordExercise={handleRecordExercise} />
          )}

          {view.type === 'exams' && (
            <ExamSimulator
              bionicMode={bionicMode}
              onAwardXp={handleAwardXp}
              onOpenGraphTrainer={openGraphTrainer}
            />
          )}

          {view.type === 'admin' && <AdminPanel />}
        </main>

        {/* Native WhatsApp / Tinder Bottom Tab Bar on Mobile */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#111b21]/95 backdrop-blur border-t border-[#222e35] grid grid-cols-5 py-2 px-1 text-[10px]">
          {[
            { id: 'dashboard', label: 'Start', icon: Home, onClick: openDashboard },
            { id: 'swipe', label: 'Swipe', icon: Layers, onClick: openSwipe },
            { id: 'exams', label: 'Klausur', icon: FileCheck2, onClick: openExams },
            { id: 'blitz', label: 'Sprint', icon: Flame, onClick: openBlitz },
            { id: 'podcasts', label: 'Audio', icon: Headphones, onClick: () => openPodcast('ups-db-special') },
          ].map((t) => {
            const Icon = t.icon;
            const active = view.type === t.id;
            return (
              <button
                key={t.id}
                onClick={t.onClick}
                className={`flex flex-col items-center gap-0.5 py-1 rounded-xl cursor-pointer ${
                  active ? 'text-[#00a884] font-bold' : 'text-[#8696a0]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
