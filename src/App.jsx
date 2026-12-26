import React, { useEffect, useState } from 'react';
import {
  Home, Headphones, Zap, GraduationCap, Menu, X, Pencil, Layers, Flame,
  Volume2, VolumeX, Check, Shield, FileCheck2, Waves, Eye, ArrowLeft,
  Maximize2, Minimize2, Radio, BookOpen, User, Brain, Sparkles, SlidersHorizontal, ChevronDown, Link2, Car, Sun, Moon, Bot, Highlighter, Search, Share2, Copy, MessageCircle, UserPlus
} from 'lucide-react';
import { StudyFlowWordmark, StudyFlowGlobalBackdrop } from './components/StudyFlowLogo';
import { SUBJECTS, SUBJECT_MAP } from './data';
import Dashboard from './components/Dashboard';
import SubjectView from './components/SubjectView';
import LessonView from './components/LessonView';
import PodcastStudio from './components/PodcastStudio';
import ErrorTrainer from './components/ErrorTrainer';
import GraphTrainer from './components/GraphTrainer';
import GraphMasterSheet from './components/GraphMasterSheet';
import SwipeCards from './components/SwipeCards';
import ExamBlitz from './components/ExamBlitz';
import ChainFormulaTrainer from './components/ChainFormulaTrainer';
import CarMode from './components/CarMode';
import IufModelsSheet from './components/IufModelsSheet';
import SubjectMasterSheets from './components/SubjectMasterSheets';
import CommandPalette from './components/CommandPalette';
import AgentSwarmHub from './components/AgentSwarmHub';
import HandwrittenSummaries from './components/HandwrittenSummaries';
import ExamWorksheets from './components/ExamWorksheets';
import ExamSimulator from './components/ExamSimulator';
import PomodoroWidget from './components/PomodoroWidget';
import AdminPanel from './components/AdminPanel';
import AmbientBackdrop, { VISUAL_MODES, ACCENT_THEMES } from './components/AmbientBackdrop';
import FormulaGlossaryHub from './components/FormulaGlossaryHub';
import StudyMethodsHub from './components/StudyMethodsHub';
import AccountModal from './components/AccountModal';
import { isSoundEnabled, setSoundEnabled, playLevelUp, triggerConfetti, playFlip } from './utils/soundFx';
import { FOCUS_SOUNDS, startFocusSound, stopBrownNoise, setBrownNoiseVolume } from './utils/brownNoise';
import { syncUserRecord } from './utils/analyticsDb';
import {
  getActiveAccount,
  saveAccountLocalSnapshot,
  pullAccountFromCloud,
  pushAccountToCloud,
  mergeProgressStates,
  getCloudConfig,
  decodeSyncBundle,
  applyDecodedSync,
  setActiveAccount,
} from './utils/accountSync';
import { mergeAndImportAllProgress } from './utils/progressStore.jsx';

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
  const [account, setAccount] = useState(getActiveAccount);
  const [view, setView] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#admin' && getActiveAccount()?.isAdmin
      ? { type: 'admin' }
      : { type: 'dashboard' }
  );
  const [navHistory, setNavHistory] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const [sharedToast, setSharedToast] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [syncBanner, setSyncBanner] = useState('');
  const [cloudSyncStatus, setCloudSyncStatus] = useState(() => (getCloudConfig().projectId ? 'idle' : 'unconfigured')); // 'unconfigured' | 'idle' | 'syncing' | 'synced' | 'error'
  const [studioOpen, setStudioOpen] = useState(false);

  // Global ⌘K / Ctrl+K Spotlight Search Shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // ADHD Focus, Soundscapes, Visual Ambience & Twitch Stream HUD
  const [bionicMode, setBionicMode] = useState(() => {
    try { return localStorage.getItem('oth_club_bionic') === '1'; } catch { return false; }
  });
  const [tunnelMode, setTunnelMode] = useState(false);
  const [focusSound, setFocusSound] = useState(null);
  const [soundVol, setSoundVol] = useState(0.5);
  const [visualMode, setVisualMode] = useState(() => {
    try { return localStorage.getItem('oth_club_visual') || 'off'; } catch { return 'off'; }
  });
  const [vibeIntensity, setVibeIntensity] = useState(() => {
    try {
      const v = parseFloat(localStorage.getItem('oth_club_vibe_intensity'));
      return Number.isNaN(v) ? 0.85 : v;
    } catch { return 0.85; }
  });
  const [accentId, setAccentId] = useState(() => {
    try { return localStorage.getItem('oth_club_accent') || 'blue'; } catch { return 'blue'; }
  });
  const [largeFont, setLargeFont] = useState(() => {
    try { return localStorage.getItem('oth_club_large_font') === '1'; } catch { return false; }
  });
  const activeAccent = ACCENT_THEMES.find((a) => a.id === accentId) || ACCENT_THEMES[0];

  useEffect(() => {
    try {
      localStorage.setItem('oth_club_vibe_intensity', String(vibeIntensity));
      localStorage.setItem('oth_club_accent', accentId);
      localStorage.setItem('oth_club_large_font', largeFont ? '1' : '0');
    } catch {}
  }, [vibeIntensity, accentId, largeFont]);

  const applyVibeCombo = (visual, sound, accent) => {
    setVisualMode(visual);
    if (accent) setAccentId(accent);
    startFocusSound(sound, soundVol);
    setFocusSound(sound);
  };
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

  const [lightMode, setLightMode] = useState(() => {
    try { return localStorage.getItem('studyflow_theme') === 'light'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', lightMode);
    try { localStorage.setItem('studyflow_theme', lightMode ? 'light' : 'dark'); } catch {}
  }, [lightMode]);

  useEffect(() => {
    document.title = 'StudyFlow';
  }, [view]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    syncUserRecord(state, viewLabel(view));
    if (account) saveAccountLocalSnapshot(account, state);
  }, [state, view, account]);

  // Auto-sync alle Fortschrittsbalken (Masterblätter, Graphen, Audio, Ketten, Lektionen) in den eingeloggten Account
  useEffect(() => {
    if (!account) return;
    let timer = null;
    const onProgressUpdate = (e) => {
      if (e?.detail?.source === 'sync') return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        saveAccountLocalSnapshot(account, state);
      }, 600);
    };
    window.addEventListener('studyflow-progress-updated', onProgressUpdate);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('studyflow-progress-updated', onProgressUpdate);
    };
  }, [account, state]);

  // Echter geräteübergreifender Auto-Sync (Pull + Merge beim Start, Tab-Wechsel/Focus & alle 45s)
  useEffect(() => {
    const cfg = getCloudConfig();
    if (!cfg.projectId) {
      setCloudSyncStatus('unconfigured');
      return;
    }
    if (!account?.accountId) {
      setCloudSyncStatus('idle');
      return;
    }
    let cancelled = false;
    const pullAndMerge = async () => {
      if (cancelled) return;
      setCloudSyncStatus('syncing');
      try {
        const res = await pullAccountFromCloud(account.accountId);
        if (cancelled) return;
        if (res.ok && res.data) {
          if (res.data.progressBars) {
            mergeAndImportAllProgress(res.data.progressBars);
          }
          if (Array.isArray(res.data.mastered)) {
            try {
              const prevM = JSON.parse(localStorage.getItem('oth_club_mastered_cards_v1') || '[]');
              localStorage.setItem('oth_club_mastered_cards_v1', JSON.stringify(Array.from(new Set([...prevM, ...res.data.mastered]))));
            } catch {}
          }
          if (res.data.state) {
            setState((prev) => mergeProgressStates(prev, res.data.state));
          }
          setCloudSyncStatus('synced');
        } else {
          // First push from this device if doc doesn't exist yet
          const pushRes = await pushAccountToCloud(account, state);
          if (!cancelled) setCloudSyncStatus(pushRes.ok ? 'synced' : 'error');
        }
      } catch {
        if (!cancelled) setCloudSyncStatus('error');
      }
    };

    pullAndMerge();
    const onFocus = () => {
      if (document.visibilityState === 'visible') pullAndMerge();
    };
    window.addEventListener('focus', pullAndMerge);
    document.addEventListener('visibilitychange', onFocus);
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') pullAndMerge();
    }, 45000);

    return () => {
      cancelled = true;
      window.removeEventListener('focus', pullAndMerge);
      document.removeEventListener('visibilitychange', onFocus);
      clearInterval(interval);
    };
  }, [account?.accountId, accountModalOpen]);

  // Auto-import Magic Sync Link (?sync=OTH2-...) when opened on Handy / Laptop / Tablet
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const syncCode = params.get('sync');
      if (syncCode) {
        const decoded = decodeSyncBundle(syncCode);
        if (decoded) {
          setState((prev) => applyDecodedSync(decoded, prev));
          if (decoded.accountId) {
            const restored = { accountId: decoded.accountId, username: decoded.username };
            setActiveAccount(restored);
            setAccount(restored);
          }
          setSyncBanner(`Fortschritt von „${decoded.username}“ erfolgreich auf dieses Gerät synchronisiert!`);
          setTimeout(() => setSyncBanner(''), 6000);
          window.history.replaceState({}, '', window.location.pathname + window.location.hash);
        }
      }
    } catch {}
  }, []);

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
      if (window.location.hash === '#admin' && account?.isAdmin) {
        setView({ type: 'admin' });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [account]);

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

  const getInviteUrl = () => {
    try {
      const u = new URL(window.location.href);
      return `${u.origin}${u.pathname}?invite=1`;
    } catch {
      return 'https://flozitzler.github.io/oth-club/?invite=1';
    }
  };

  const getInviteText = () =>
    `Hey! Lern mit mir für die 7.-Semester-Klausuren an der OTH Regensburg (WP, IUF, PRM, CC, UPS) in StudyFlow — mit 35 Erklärvideos, 15 Arbeitsblättern, 34 Podcast-Kapiteln, Graphen-Masterblatt & Probeklausuren. Erstell dir einfach kurz deinen eigenen Account:\n${getInviteUrl()}`;

  const handleShareApp = () => {
    setShareModalOpen(true);
    setMobileMenu(false);
  };

  const handleCopyInvite = async () => {
    const url = getInviteUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch {}
    setSharedToast(true);
    setTimeout(() => setSharedToast(false), 2600);
  };

  const handleNativeShare = async () => {
    const url = getInviteUrl();
    const text = getInviteText();
    if (navigator.share) {
      try {
        await navigator.share({ title: 'StudyFlow · OTH Regensburg', text, url });
        return;
      } catch {}
    }
    handleCopyInvite();
  };

  // Auto-open Account Registration Modal when a friend visits via ?invite=1 without an account
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('invite') === '1') {
        if (!account) {
          setAccountModalOpen(true);
        }
        const cleanUrl = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
        window.history.replaceState({}, '', cleanUrl);
      }
    } catch {}
  }, [account]);

  const navigateTo = (nextView) => {
    setNavHistory((prev) => [...prev.slice(-19), view]);
    setView(nextView);
    setMobileMenu(false);
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
  };

  const goBack = () => {
    if (navHistory.length > 0) {
      const prevView = navHistory[navHistory.length - 1];
      setNavHistory((prev) => prev.slice(0, -1));
      setView(prevView);
      setMobileMenu(false);
    } else if (view.type === 'lesson' && view.subjectId) {
      setView({ type: 'subject', subjectId: view.subjectId });
    } else {
      setView({ type: 'dashboard' });
    }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
  };

  const openDashboard = () => { setNavHistory([]); setView({ type: 'dashboard' }); setMobileMenu(false); };
  const openSubject = (subjectId) => navigateTo({ type: 'subject', subjectId });
  const openLesson = (subjectId, lessonId) => navigateTo({ type: 'lesson', subjectId, lessonId });
  const openPodcast = (podcastId = 'wp') => navigateTo({ type: 'podcasts', podcastId });
  const openTrainer = () => navigateTo({ type: 'trainer' });
  const openGraphTrainer = () => navigateTo({ type: 'wp-draw' });
  const openGraphMaster = () => navigateTo({ type: 'graph-master' });
  const openSwipe = () => navigateTo({ type: 'swipe' });
  const openBlitz = () => navigateTo({ type: 'blitz' });
  const openChainTrainer = () => navigateTo({ type: 'chain-trainer' });
  const openCarMode = () => navigateTo({ type: 'car-mode' });
  const openIufModels = () => navigateTo({ type: 'iuf-models' });
  const openSubjectMasters = (sub = 'wp') => navigateTo({ type: 'subject-masters', subject: sub });
  const openSwarm = () => navigateTo({ type: 'swarm' });
  const openPaperNotes = (sub = 'wp') => navigateTo({ type: 'paper-notes', subject: sub });
  const openWorksheets = (sub = 'wp') => navigateTo({ type: 'worksheets', subject: sub });
  const openExams = () => navigateTo({ type: 'exams' });
  const openGlossary = () => navigateTo({ type: 'glossary' });
  const openMethods = () => navigateTo({ type: 'methods' });
  const openAdmin = () => {
    if (!account?.isAdmin) return;
    navigateTo({ type: 'admin' });
  };

  const handleLogoutAccount = () => {
    setAccount(null);
    if (view.type === 'admin') setView({ type: 'dashboard' });
    // Clear active session view so another user on the same device never sees your private progress
    setState({
      userName: '',
      xp: 0,
      dailyXp: 0,
      lastActiveDate: todayKey(),
      streak: 1,
      completedLessons: [],
      wrongIds: [],
      listenedPodcasts: [],
    });
  };

  const handleResetProgress = (scope) => {
    if (scope === 'all') {
      const fresh = {
        userName: state.userName || account?.username || '',
        xp: 0,
        dailyXp: 0,
        lastActiveDate: todayKey(),
        streak: 1,
        completedLessons: [],
        wrongIds: [],
        listenedPodcasts: [],
      };
      setState(fresh);
      try {
        localStorage.removeItem('oth_club_mastered_cards_v1');
        localStorage.removeItem('oth_club_blitz_highscores_v1');
      } catch {}
      return;
    }
    const subj = SUBJECT_MAP[scope];
    if (!subj) return;
    const idsToDrop = new Set(subj.lessons.map((l) => l.id));
    setState((prev) => ({
      ...prev,
      completedLessons: (prev.completedLessons || []).filter((id) => !idsToDrop.has(id)),
      wrongIds: (prev.wrongIds || []).filter((exId) => !exId.startsWith(`${scope}-`)),
    }));
  };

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
    <div className="flex flex-col h-full justify-between gap-5">
      <div className="space-y-5">
        {/* StudyFlow Brand Header with Custom Flow-Wave Logo */}
        <div className="flex items-center justify-between px-1">
          <div onClick={openDashboard} className="cursor-pointer hover:opacity-95 transition">
            <StudyFlowWordmark />
          </div>
          <button
            onClick={toggleSound}
            title={soundOn ? 'Sound-Effekte aus' : 'Sound-Effekte an'}
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-[#98a2b3] hover:text-white cursor-pointer transition"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5 text-[#75c5b5]" /> : <VolumeX className="w-3.5 h-3.5 text-[#8b95a7]" />}
          </button>
        </div>

        {/* StudyFlow Daily Goal Ring Bar */}
        <div className="p-3 rounded-2xl bg-[#161a22] border border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#f4f6fa] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#ff9f0a]" /> Tagesziel
            </span>
            <span className="tabular-nums text-[#75c5b5] font-bold">
              {state.dailyXp || 0} / {DAILY_GOAL} XP
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2b7fff] to-[#75c5b5] transition-all duration-500"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
        </div>

        {/* ⌘K Spotlight Quick-Search Trigger */}
        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          className="w-full px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.09] text-xs text-[#98a2b3] hover:text-white flex items-center justify-between gap-2 transition cursor-pointer active:scale-[0.98]"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>Schnellsuche…</span>
          </span>
          <kbd className="px-1.5 py-0.5 rounded-md bg-white/[0.08] text-[10px] font-mono text-[#d0d5dd] shrink-0">
            ⌘K
          </kbd>
        </button>

        {/* Grouped, Ultra-Findable StudyFlow Navigation */}
        <nav className="space-y-3.5 text-[13px]">
          {[
            {
              group: 'Lernen',
              items: [
                { id: 'dashboard', label: 'Home & Fächer', icon: Home, onClick: openDashboard },
                { id: 'paper-notes', label: 'Textmarker-Blätter', icon: Highlighter, badge: 'Papier', onClick: () => openPaperNotes('wp') },
                { id: 'swarm', label: 'AI-Lern-Swarm', icon: Bot, badge: '4 AI', onClick: openSwarm },
                { id: 'methods', label: 'Lernmethoden', icon: Brain, badge: '5', onClick: openMethods },
                { id: 'glossary', label: 'Formeln & Labs', icon: BookOpen, badge: '13', onClick: openGlossary },
                { id: 'swipe', label: 'Swipe-Karten', icon: Layers, badge: '85+', onClick: openSwipe },
              ],
            },
            {
              group: 'Prüfung & Graphen',
              items: [
                { id: 'graph-master', label: 'Graphen-Master-Blatt', icon: Sparkles, badge: '37', onClick: openGraphMaster },
                { id: 'subject-masters', label: '5 Fach-Masterblätter', icon: Layers, badge: '5', onClick: () => openSubjectMasters('wp') },
                { id: 'iuf-models', label: 'IUF Modelle (22)', icon: BookOpen, badge: '22', onClick: openIufModels },
                { id: 'worksheets', label: 'Klausur-Arbeitsblätter', icon: FileCheck2, badge: 'A4', onClick: () => openWorksheets('wp') },
                { id: 'exams', label: 'Altklausuren', icon: FileCheck2, badge: '5', onClick: openExams },
                { id: 'wp-draw', label: 'WP Zeichen-Trainer', icon: Pencil, badge: '9', onClick: openGraphTrainer },
                { id: 'chain-trainer', label: 'Ketten- & Formel-Trainer', icon: Link2, badge: 'Neu', onClick: openChainTrainer },
                { id: 'blitz', label: 'Klausur-Sprint', icon: Flame, badge: '3 ❤️', onClick: openBlitz },
              ],
            },
            {
              group: 'Audio & Suche',
              items: [
                { id: 'car-mode', label: 'Auto-Modus (CarPlay)', icon: Car, badge: '3,5 h', onClick: openCarMode },
                { id: 'podcasts', label: 'Podcasts & Audio', icon: Headphones, badge: '34', onClick: () => openPodcast('drive-wp-1') },
                { id: 'trainer', label: 'Fehler & PRM-Suche', icon: Zap, badge: state.wrongIds.length > 0 ? String(state.wrongIds.length) : null, onClick: openTrainer },
              ],
            },
          ].map((section) => (
            <div key={section.group} className="space-y-1">
              <div className="px-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#8b95a7]">
                {section.group}
              </div>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = view.type === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={item.onClick}
                      style={active ? { backgroundColor: activeAccent.solid || activeAccent.hex, boxShadow: `0 2px 14px ${activeAccent.glow}` } : undefined}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-[11px] font-medium transition cursor-pointer ${
                        active
                          ? 'sf-keep-dark text-white'
                          : 'text-[#d0d5dd] hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-[#98a2b3]'}`} />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold tabular-nums ${
                            active
                              ? 'bg-black/20 text-white'
                              : item.badge === 'Neu'
                              ? 'bg-[#75c5b5]/20 text-[#75c5b5]'
                              : 'bg-white/[0.07] text-[#98a2b3]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Global White Mode / Dark Mode Toggle */}
        <button
          type="button"
          onClick={() => setLightMode((v) => !v)}
          className="w-full px-3 py-2.5 rounded-2xl border border-white/[0.10] bg-[#161a22] hover:bg-white/[0.08] text-xs font-bold text-[#f4f6fa] flex items-center justify-between gap-2 transition cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            {lightMode ? <Moon className="w-4 h-4 text-indigo-500" /> : <Sun className="w-4 h-4 text-amber-400" />}
            {lightMode ? 'Dark Mode' : 'White Mode (Hell)'}
          </span>
          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300">
            {lightMode ? 'HELL' : 'DUNKEL'}
          </span>
        </button>

        {/* Cross-Device Auto-Sync Status Pill */}
        <button
          type="button"
          onClick={() => setAccountModalOpen(true)}
          className="w-full px-3 py-2 rounded-2xl border border-white/[0.09] bg-[#161a22] hover:bg-white/[0.08] text-[11px] font-semibold text-[#d0d5dd] flex items-center justify-between gap-2 transition cursor-pointer"
        >
          <span className="truncate">
            {cloudSyncStatus === 'synced'
              ? '☁️ Auto-Sync aktiv'
              : cloudSyncStatus === 'syncing'
              ? '☁️ Synchronisiert…'
              : cloudSyncStatus === 'error'
              ? '⚠️ Cloud-Sync prüfen'
              : '☁️ Auto-Sync verbinden'}
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
              cloudSyncStatus === 'synced'
                ? 'bg-emerald-500/20 text-emerald-300'
                : cloudSyncStatus === 'syncing'
                ? 'bg-sky-500/20 text-sky-300'
                : 'bg-amber-500/20 text-amber-300'
            }`}
          >
            {cloudSyncStatus === 'synced' ? 'LIVE' : cloudSyncStatus === 'syncing' ? 'SYNC' : 'SETUP'}
          </span>
        </button>

        {/* StudyFlow Collapsible Fokus- & Design-Studio (Clean sidebar, 100% customization 1 click away!) */}
        <div className="rounded-2xl bg-[#161a22] border border-white/[0.08] overflow-hidden">
          <button
            type="button"
            onClick={() => setStudioOpen((o) => !o)}
            className="w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-white/[0.04] transition cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#75c5b5] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11.5px] font-semibold text-[#f4f6fa] leading-tight">
                  Fokus &amp; Design-Studio
                </div>
                <div className="text-[10px] text-[#98a2b3] truncate">
                  {focusSound ? `🎵 ${focusSound}` : '10 Sounds'} · {visualMode !== 'off' ? `✨ ${visualMode}` : '9 Vibes'}
                </div>
              </div>
            </div>
            <ChevronDown className={`w-4 h-4 text-[#98a2b3] shrink-0 transition-transform ${studioOpen ? 'rotate-180' : ''}`} />
          </button>

          {studioOpen && (
          <div className="px-3 pb-3 pt-2 border-t border-white/[0.07] space-y-2.5">
          <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#98a2b3]">
            <span>Quick-Combos &amp; Fidget</span>
            <button
              onClick={handleFidgetPop}
              title="Fidget Pop für unruhige Finger"
              className="px-2 py-0.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] text-[#f5f5f7] font-mono text-[10px] cursor-pointer active:scale-90 transition"
            >
              Pop {fidgetCount > 0 ? `×${fidgetCount}` : '●'}
            </button>
          </div>

          {/* 1-Klick Vibe-Combos */}
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => applyVibeCombo('embers', 'fireplace', 'amber')}
              className="px-2 py-1 rounded-full bg-[#ff9f0a]/15 hover:bg-[#ff9f0a]/25 border border-[#ff9f0a]/30 text-[10px] font-semibold text-[#ffd60a] cursor-pointer transition"
            >
              🔥 Kamin-Abend
            </button>
            <button
              onClick={() => applyVibeCombo('synth', 'lofi', 'pink')}
              className="px-2 py-1 rounded-full bg-[#ff375f]/15 hover:bg-[#ff375f]/25 border border-[#ff375f]/30 text-[10px] font-semibold text-[#ff6482] cursor-pointer transition"
            >
              🎧 Lo-Fi Nacht
            </button>
            <button
              onClick={() => applyVibeCombo('rain', 'piano', 'cyan')}
              className="px-2 py-1 rounded-full bg-[#64d2ff]/15 hover:bg-[#64d2ff]/25 border border-[#64d2ff]/30 text-[10px] font-semibold text-[#64d2ff] cursor-pointer transition"
            >
              🌧️ Regen+Piano
            </button>
          </div>

          {/* 10 Focus Sounds & Lo-Fi / Entspannungsmusik */}
          <div className="space-y-1 pt-1.5 border-t border-white/[0.07]">
            <div className="text-[10px] font-semibold text-[#8e8e93]">Sounds &amp; Lernmusik (10)</div>
            <div className="flex flex-wrap gap-1">
              {FOCUS_SOUNDS.map((s) => {
                const active = focusSound === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => selectFocusSound(s.id)}
                    title={s.desc}
                    style={active ? { backgroundColor: activeAccent.solid || activeAccent.hex } : undefined}
                    className={`px-2 py-1 rounded-full text-[10.5px] font-medium transition cursor-pointer ${
                      active
                        ? 'sf-keep-dark text-white shadow-sm'
                        : 'bg-white/[0.06] text-[#d1d1d6] hover:bg-white/[0.12] hover:text-white'
                    }`}
                  >
                    {s.emoji} {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {focusSound && (
            <div className="flex items-center gap-2 text-[10px] text-[#64d2ff]">
              <Waves className="w-3.5 h-3.5 shrink-0" />
              <input
                type="range"
                min="0.08"
                max="1.0"
                step="0.02"
                value={soundVol}
                onChange={(e) => handleSoundVol(parseFloat(e.target.value))}
                className="flex-1 h-1 accent-[#0a84ff] cursor-pointer"
              />
              <span className="tabular-nums font-medium">{Math.round(soundVol * 100)}%</span>
            </div>
          )}

          {/* 9 Immersive Visual Vibes + Intensität */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.07]">
            <div className="text-[10px] font-semibold text-[#8e8e93]">Atmosphäre &amp; Vibes (9)</div>
            <div className="flex flex-wrap gap-1">
              {VISUAL_MODES.map((v) => {
                const active = visualMode === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => setVisualMode(v.id)}
                    title={v.desc}
                    className={`px-2 py-1 rounded-full text-[10px] font-medium transition cursor-pointer ${
                      active
                        ? 'bg-[#75c5b5] text-slate-950 font-semibold shadow-sm'
                        : 'bg-white/[0.05] text-[#98989d] hover:bg-white/[0.11] hover:text-white'
                    }`}
                  >
                    {v.emoji} {v.label}
                  </button>
                );
              })}
            </div>
            {visualMode !== 'off' && (
              <div className="flex items-center gap-2 text-[10px] text-[#98989d] pt-0.5">
                <Sparkles className="w-3 h-3 text-[#ffd60a] shrink-0" />
                <input
                  type="range"
                  min="0.3"
                  max="1.0"
                  step="0.05"
                  value={vibeIntensity}
                  onChange={(e) => setVibeIntensity(parseFloat(e.target.value))}
                  className="flex-1 h-1 accent-[#ff9f0a] cursor-pointer"
                />
                <span className="tabular-nums">{Math.round(vibeIntensity * 100)}%</span>
              </div>
            )}
          </div>

          {/* Akzentfarbe & Schriftgröße (Customization) */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.07]">
            <div className="flex items-center gap-1.5">
              {ACCENT_THEMES.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  title={a.label}
                  onClick={() => setAccentId(a.id)}
                  className={`w-4 h-4 rounded-full cursor-pointer transition ${
                    accentId === a.id ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: a.hex }}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setLargeFont((f) => !f)}
              title="Schriftgröße umschalten"
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer transition ${
                largeFont ? 'bg-white/20 text-white' : 'bg-white/[0.06] text-[#98989d] hover:text-white'
              }`}
            >
              {largeFont ? 'A+ Groß' : 'Aa Normal'}
            </button>
          </div>

          {/* Marker / Zen / Twitch HUD */}
          <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-white/[0.07] text-[10px]">
            <button
              onClick={() => setBionicMode((b) => !b)}
              className={`py-1.5 rounded-[10px] font-medium cursor-pointer transition ${
                bionicMode
                  ? 'bg-[#0a84ff]/20 text-[#64d2ff] border border-[#0a84ff]/40'
                  : 'bg-white/[0.05] text-[#98989d] border border-transparent hover:text-white'
              }`}
            >
              <Eye className="w-3 h-3 mx-auto mb-0.5" /> Marker
            </button>
            <button
              onClick={() => setTunnelMode((t) => !t)}
              className={`py-1.5 rounded-[10px] font-medium cursor-pointer transition ${
                tunnelMode
                  ? 'bg-[#30d158]/20 text-[#30d158] border border-[#30d158]/40'
                  : 'bg-white/[0.05] text-[#98989d] border border-transparent hover:text-white'
              }`}
            >
              <Maximize2 className="w-3 h-3 mx-auto mb-0.5" /> Zen
            </button>
            <button
              onClick={() => setStreamMode((s) => !s)}
              className={`py-1.5 rounded-[10px] font-medium cursor-pointer transition ${
                streamMode
                  ? 'bg-[#ff375f]/20 text-[#ff375f] border border-[#ff375f]/40'
                  : 'bg-white/[0.05] text-[#98989d] border border-transparent hover:text-white'
              }`}
            >
              <Radio className="w-3 h-3 mx-auto mb-0.5" /> Stream
            </button>
          </div>
          </div>
          )}
        </div>

        {/* Classic 5 Subjects List with Colored Status Dots */}
        <div className="space-y-0.5">
          <div className="px-3 pb-1 text-[11px] font-semibold text-[#8e8e93]">
            Alle 5 Prüfungsfächer
          </div>
          {SUBJECTS.map((s) => {
            const done = s.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const active = (view.type === 'subject' || view.type === 'lesson') && view.subjectId === s.id;
            return (
              <button
                key={s.id}
                onClick={() => openSubject(s.id)}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-[10px] text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'bg-white/[0.12] text-white'
                    : 'text-[#d1d1d6] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="truncate">{s.name}</span>
                </span>
                <span className="tabular-nums text-[11px] text-[#8e8e93] shrink-0">
                  {done}/{s.lessons.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5">
        <PomodoroWidget
          onCompleteSprint={(xpBonus) => handleAwardXp(xpBonus)}
          onOpenMethods={openMethods}
        />
        <button
          onClick={handleShareApp}
          className="w-full py-2.5 px-3 rounded-full bg-gradient-to-r from-[#0ea5e9]/20 to-[#10b981]/20 hover:from-[#0ea5e9]/30 hover:to-[#10b981]/30 border border-[#38bdf8]/35 text-[#e0f2fe] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition shadow-sm"
        >
          <Share2 className="w-3.5 h-3.5 text-[#38bdf8]" />
          Mit Freunden teilen
        </button>
        <button
          onClick={() => setAccountModalOpen(true)}
          className="w-full py-2.5 px-3 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] text-[#f5f5f7] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition"
        >
          <User className="w-3.5 h-3.5 text-[#75c5b5]" />
          {account ? `${account.username} · Sync & Reset` : 'Account & Geräte-Sync'}
        </button>
        {!streamMode && (
          <div className="flex items-center justify-between px-1 pt-0.5 text-[11px] text-[#8b95a7]">
            <span>StudyFlow · WiSe 26/27</span>
            {account?.isAdmin && (
              <button
                onClick={openAdmin}
                className={`inline-flex items-center gap-1 hover:text-[#f5f5f7] cursor-pointer transition ${
                  view.type === 'admin' ? 'text-[#0a84ff] font-semibold' : ''
                }`}
              >
                <Shield className="w-3 h-3" /> Admin
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen bg-transparent text-[#f5f5f7] flex relative ${largeFont ? 'text-[16px]' : ''}`}>
      {/* Subtle StudyFlow Triple-Wave Global Brand Backdrop */}
      <StudyFlowGlobalBackdrop />
      {/* Live Immersive Ambient Backdrop */}
      <AmbientBackdrop mode={visualMode} intensity={vibeIntensity} />

      {/* macOS Translucent Sidebar (always pinned on the left while scrolling; hidden in Zen Mode & print) */}
      {!tunnelMode && (
        <aside className="hidden lg:block print:hidden fixed top-0 left-0 bottom-0 w-[276px] border-r border-white/[0.08] p-4 h-screen overflow-y-auto apple-sidebar z-30">
          <NavItems />
        </aside>
      )}

      {/* Main Column */}
      <div className={`flex-1 flex flex-col min-w-0 relative z-10 pb-20 lg:pb-0 ${!tunnelMode ? 'lg:ml-[276px] print:ml-0' : ''}`}>
        {/* Twitch / Study-With-Me Live Streamer HUD */}
        {streamMode && (
          <div className="px-5 py-2.5 bg-[#1c1c1e]/85 border-b border-[#ff375f]/35 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30 backdrop-blur-2xl">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ff375f] text-white text-[10px] font-semibold tracking-wider animate-pulse shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-white" /> LIVE STUDY
              </span>
              <input
                value={streamMission}
                onChange={(e) => setStreamMission(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-semibold text-[#f5f5f7] focus:outline-none border-b border-transparent focus:border-[#0a84ff] min-w-0 flex-1 max-w-md"
              />
            </div>
            <div className="flex items-center gap-2 text-xs tabular-nums shrink-0">
              <span className="px-2.5 py-1 rounded-full bg-white/[0.08] text-[#f5f5f7] font-medium">
                {fmtStreamClock(streamSeconds)}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#30d158]/15 text-[#30d158] font-semibold">
                +{sessionXp} XP
              </span>
              <button
                onClick={() => setStreamMode(false)}
                className="px-3 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#d1d1d6] text-[11px] font-medium cursor-pointer transition"
              >
                Beenden
              </button>
            </div>
          </div>
        )}

        {/* Zen / Tunnel Mode Bar */}
        {tunnelMode && (
          <div className="px-5 py-2.5 bg-[#1c1c1e]/85 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs backdrop-blur-2xl">
            <span className="font-medium text-[#30d158]">Zen-Modus aktiv · Fokus ohne Ablenkung</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => selectFocusSound(focusSound || 'brown')}
                className={`px-3 py-1 rounded-full font-medium cursor-pointer transition ${
                  focusSound ? 'bg-[#0071e3] text-white' : 'bg-white/[0.08] text-[#d1d1d6]'
                }`}
              >
                {focusSound ? `Sound: ${focusSound}` : 'Brown Noise'}
              </button>
              <button
                onClick={() => setBionicMode((b) => !b)}
                className={`px-3 py-1 rounded-full font-medium cursor-pointer transition ${
                  bionicMode ? 'bg-[#0a84ff]/20 text-[#64d2ff]' : 'bg-white/[0.08] text-[#d1d1d6]'
                }`}
              >
                Marker {bionicMode ? 'AN' : 'AUS'}
              </button>
              <button
                onClick={() => setTunnelMode(false)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.1] hover:bg-white/[0.18] text-white font-medium cursor-pointer transition"
              >
                <Minimize2 className="w-3.5 h-3.5" /> Seitenleiste
              </button>
            </div>
          </div>
        )}

        {/* Sync Success Toast Banner */}
        {syncBanner && (
          <div className="px-5 py-2.5 bg-[#30d158]/20 border-b border-[#30d158]/40 text-xs font-semibold text-[#30d158] flex items-center justify-between">
            <span>✅ {syncBanner}</span>
            <button onClick={() => setSyncBanner('')} className="text-white/70 hover:text-white cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* StudyFlow Persistent Back-Arrow Bar (Desktop App & Browser — shown on all sub-views!) */}
        {view.type !== 'dashboard' && (
          <div className="sticky top-0 lg:top-0 z-20 px-4 sm:px-6 lg:px-8 py-2.5 bg-[#0b0f17]/80 backdrop-blur-xl border-b border-white/[0.07] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                onClick={goBack}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] hover:bg-[#75c5b5]/20 hover:border-[#75c5b5]/45 border border-white/[0.10] text-white text-xs font-semibold cursor-pointer transition"
                title="Zurück zur vorherigen Ansicht"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#75c5b5]" /> Zurück
              </button>
              <button
                onClick={openDashboard}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.10] text-[#98a2b3] hover:text-white text-xs font-medium cursor-pointer transition"
              >
                <Home className="w-3.5 h-3.5" /> Übersicht
              </button>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#98a2b3] tabular-nums">
              <span className="text-[#ff9f0a] font-semibold">🔥 {state.streak}d</span>
              <span>·</span>
              <span className="text-[#75c5b5] font-semibold">Lvl {Math.floor(state.xp / 250) + 1}</span>
              <span>·</span>
              <span className="text-white font-semibold">{state.dailyXp}/{DAILY_GOAL} XP</span>
            </div>
          </div>
        )}

        {/* StudyFlow Mobile Header */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-white/[0.08] sticky top-0 z-20 apple-sidebar">
          <div className="flex items-center gap-2">
            {view.type !== 'dashboard' && (
              <button
                onClick={goBack}
                className="p-2 rounded-full bg-white/[0.08] text-[#75c5b5] cursor-pointer"
                title="Zurück"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div onClick={openDashboard} className="cursor-pointer">
              <StudyFlowWordmark compact />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShareApp}
              className="p-2 rounded-full bg-[#0ea5e9]/20 border border-[#38bdf8]/35 text-[#7dd3fc] cursor-pointer"
              title="Mit Freunden teilen"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setAccountModalOpen(true)}
              className="px-2.5 py-1.5 rounded-full bg-white/[0.08] text-[#64d2ff] text-xs font-semibold flex items-center gap-1"
              title="Account & Sync"
            >
              <User className="w-3.5 h-3.5" /> {account ? account.username.slice(0, 8) : 'Sync'}
            </button>
            <button
              onClick={() => selectFocusSound(focusSound || 'brown')}
              className={`p-2 rounded-full transition ${
                focusSound ? 'bg-[#0071e3] text-white' : 'bg-white/[0.08] text-[#d1d1d6]'
              }`}
              title="Focus Sound"
            >
              <Waves className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="p-2 rounded-full bg-white/[0.08] text-[#f5f5f7]"
            >
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {mobileMenu && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl p-4 overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button onClick={() => setMobileMenu(false)} className="p-2 rounded-full bg-white/[0.1] text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <NavItems />
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-5 sm:p-7 lg:p-9 overflow-y-auto">
          <div
            key={`${view.type}-${view.subjectId || view.lessonId || view.subject || view.podcastId || ''}`}
            className="sf-view-enter"
          >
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
              onApplyVibeCombo={applyVibeCombo}
              onToggleStreamMode={() => setStreamMode((s) => !s)}
              onActivateAdhdHardMode={activateAdhdHardMode}
              onOpenSubject={openSubject}
              onOpenLesson={openLesson}
              onOpenPodcast={openPodcast}
              onOpenTrainer={openTrainer}
              onOpenGraphTrainer={openGraphTrainer}
              onOpenGraphMaster={openGraphMaster}
              onOpenMethods={openMethods}
              onOpenSwipe={openSwipe}
              onOpenBlitz={openBlitz}
              onOpenExams={openExams}
              onOpenGlossary={openGlossary}
              account={account}
              onOpenAccount={() => setAccountModalOpen(true)}
              onShareApp={handleShareApp}
              sharedToast={sharedToast}
            />
          )}

          {view.type === 'glossary' && <FormulaGlossaryHub />}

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

          {view.type === 'chain-trainer' && <ChainFormulaTrainer onAwardXp={handleAwardXp} />}

          {view.type === 'car-mode' && <CarMode onListenXp={() => handleAwardXp(25)} />}

          {view.type === 'graph-master' && <GraphMasterSheet onOpenGraphTrainer={openGraphTrainer} />}

          {view.type === 'iuf-models' && <IufModelsSheet />}

          {view.type === 'subject-masters' && <SubjectMasterSheets initialSubject={view.subject || 'wp'} />}

          {view.type === 'paper-notes' && (
            <HandwrittenSummaries initialSubject={view.subject || 'wp'} onAwardXp={handleAwardXp} />
          )}

          {view.type === 'worksheets' && (
            <ExamWorksheets initialSubject={view.subject || 'wp'} onAwardXp={handleAwardXp} />
          )}

          {view.type === 'swarm' && (
            <AgentSwarmHub
              completedLessons={state.completedLessons}
              wrongIds={state.wrongIds}
              onAwardXp={handleAwardXp}
              onOpenSubject={openSubject}
              onOpenSubjectMasters={openSubjectMasters}
              onOpenGraphMaster={openGraphMaster}
              onOpenChainTrainer={openChainTrainer}
              onOpenCarMode={openCarMode}
              onOpenPodcast={openPodcast}
              onOpenIufModels={openIufModels}
            />
          )}

          {view.type === 'swipe' && <SwipeCards onAwardXp={handleAwardXp} />}

          {view.type === 'blitz' && (
            <ExamBlitz onAwardXp={handleAwardXp} onRecordExercise={handleRecordExercise} />
          )}

          {view.type === 'methods' && (
            <StudyMethodsHub
              completedLessons={state.completedLessons}
              wrongIds={state.wrongIds}
              focusSound={focusSound}
              onSelectFocusSound={selectFocusSound}
              onAwardXp={handleAwardXp}
              onOpenLesson={openLesson}
              onOpenTrainer={openTrainer}
              onOpenSwipe={openSwipe}
            />
          )}

          {view.type === 'exams' && (
            <ExamSimulator
              bionicMode={bionicMode}
              onAwardXp={handleAwardXp}
              onOpenGraphTrainer={openGraphTrainer}
              account={account}
            />
          )}

          {view.type === 'admin' && account?.isAdmin && <AdminPanel account={account} />}
          </div>
        </main>

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onOpenSubject={openSubject}
          onOpenLesson={openLesson}
          onOpenPodcast={openPodcast}
          onOpenView={navigateTo}
          lightMode={lightMode}
          onToggleLightMode={() => setLightMode((v) => !v)}
        />

        <AccountModal
          open={accountModalOpen}
          onClose={() => setAccountModalOpen(false)}
          account={account}
          appState={state}
          onAccountChange={setAccount}
          onStateChange={setState}
          onResetProgress={handleResetProgress}
          onOpenAdmin={account?.isAdmin ? openAdmin : undefined}
          onLogoutAccount={handleLogoutAccount}
        />

        {/* Share with Friends Modal */}
        {shareModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShareModalOpen(false)}
          >
            <div
              className="w-full max-w-md rounded-3xl bg-[#141923] border border-white/15 p-6 shadow-2xl space-y-4 text-[#f5f5f7]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-[11px] font-bold mb-1.5">
                    <UserPlus className="w-3.5 h-3.5" /> Freunde einladen
                  </div>
                  <h2 className="text-lg font-extrabold text-white">StudyFlow mit Freunden teilen</h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Schick deinen Kommilitonen den Einladungslink — beim Öffnen erscheint direkt die Registrierung für ihren eigenen Account.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShareModalOpen(false)}
                  className="p-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl bg-black/40 border border-white/10 p-3 flex items-center justify-between gap-2">
                <code className="text-xs text-sky-300 truncate select-all">{getInviteUrl()}</code>
                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold cursor-pointer transition"
                >
                  {sharedToast ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {sharedToast ? 'Kopiert!' : 'Kopieren'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(getInviteText())}`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <MessageCircle className="w-4 h-4" /> Per WhatsApp teilen
                </a>
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="py-2.5 px-4 rounded-2xl bg-white/[0.1] hover:bg-white/[0.18] border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  <Share2 className="w-4 h-4" /> Teilen (AirDrop / iMessage)
                </button>
              </div>

              <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/25 p-3 text-[11.5px] text-emerald-100/90 leading-relaxed">
                <b>Privatsphäre geschützt:</b> Der Einladungslink enthält <b>keinen</b> Zugang zu deinem Account oder Lernfortschritt. Jeder Freund legt sich seinen eigenen Account an.
              </div>
            </div>
          </div>
        )}

        {/* iOS Translucent Bottom Tab Bar on Mobile */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 apple-sidebar border-t border-white/[0.08] grid grid-cols-5 py-2 px-1 text-[10px]">
          {[
            { id: 'dashboard', label: 'Home', icon: Home, onClick: openDashboard },
            { id: 'graph-master', label: 'Graphen', icon: Sparkles, onClick: openGraphMaster },
            { id: 'exams', label: 'Klausur', icon: FileCheck2, onClick: openExams },
            { id: 'swipe', label: 'Swipe', icon: Layers, onClick: openSwipe },
            { id: 'car-mode', label: 'Auto', icon: Car, onClick: openCarMode },
          ].map((t) => {
            const Icon = t.icon;
            const active = view.type === t.id;
            return (
              <button
                key={t.id}
                onClick={t.onClick}
                className={`flex flex-col items-center gap-0.5 py-1 rounded-xl cursor-pointer transition ${
                  active ? 'text-[#0a84ff] font-semibold' : 'text-[#8e8e93]'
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
