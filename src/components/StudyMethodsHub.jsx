import React, { useEffect, useMemo, useState } from 'react';
import {
  Timer, Brain, Lightbulb, Repeat, Shuffle, Play, Pause, RotateCcw,
  CheckCircle2, ArrowRight, Sparkles, Volume2, Eye, EyeOff
} from 'lucide-react';
import { SUBJECTS } from '../data';
import { FOCUS_SOUNDS } from '../utils/brownNoise';
import { playCorrect, playLevelUp, triggerConfetti } from '../utils/soundFx';

const ALL_LESSONS = SUBJECTS.flatMap((s) =>
  s.lessons.map((l) => ({ ...l, subjectId: s.id, subjectShort: s.short, subjectColor: s.color }))
);

const TIMER_PRESETS = [
  { id: 'start5', label: '5-Min-Startregel', mins: 5, breakMins: 1, xp: 30, desc: 'Anti-Prokrastination: Nur 5 Minuten anfangen — danach darfst du freiwillig weitermachen.' },
  { id: 'adhs15', label: 'ADHS-Sprint 15/3', mins: 15, breakMins: 3, xp: 50, desc: 'Kurze Hochfokus-Intervalle für schnellen Dopamin-Erfolg ohne Ermüdung.' },
  { id: 'pomo25', label: 'Pomodoro 25/5', mins: 25, breakMins: 5, xp: 75, desc: 'Klassischer Goldstandard: 25 Min tiefer Fokus + 5 Min echte Pause.' },
  { id: 'deep50', label: 'Deep Work 50/10', mins: 50, breakMins: 10, xp: 120, desc: 'Klausur-Ausdauertraining für Altklausuren und lange Rechenblöcke.' },
];

const FEYNMAN_PROMPTS = [
  {
    id: 'feyn-realwert',
    subject: 'WP',
    topic: 'Realwert-Formel: Nominalwert ÷ (1 + π)^t',
    simpleCore: 'Weil Preise jedes Jahr wie beim Zinseszins steigen, teilst du dein künftiges Geld durch (1 + Inflation)^Jahre. So siehst du, wie viel echte Kaufkraft (z. B. wie viele Döner) du heute dafür bekommst — Gläubiger verlieren bei hoher Inflation real Geld!',
    keywords: ['kaufkraft', 'inflation', 'preis', 'teil', 'nominal', 'real'],
  },
  {
    id: 'feyn-cashflow',
    subject: 'UPS',
    topic: 'Indirekter Cash-Flow (Warum +AfA und −ΔVorräte?)',
    simpleCore: 'Gewinn ist nicht gleich Geld auf dem Konto! Abschreibungen ziehen Gewinn ab, ohne dass echtes Geld abfließt → deshalb +AfA. Wenn mehr im Lager liegt (Vorräte +), steckt dein Bargeld im Regal → deshalb −ΔVorräte!',
    keywords: ['konto', 'geld', 'abschreibung', 'afa', 'lager', 'vorr', 'gewinn'],
  },
  {
    id: 'feyn-islm',
    subject: 'WP',
    topic: 'IS-LM & Crowding Out',
    simpleCore: 'Gibt der Staat mehr Geld aus (IS rechts), wächst die Wirtschaft, alle brauchen mehr Geld, der Zins steigt — und wegen höherer Zinsen investieren private Firmen wieder etwas weniger (Crowding Out).',
    keywords: ['staat', 'zins', 'invest', 'is', 'lm', 'verdr'],
  },
  {
    id: 'feyn-bayer',
    subject: 'IUF',
    topic: 'Bayer Dynamic Shared Ownership (DSO) & Bleicher',
    simpleCore: 'Bayer streicht 50 % der Chef-Ebenen (strategische Struktur) und lässt Teams in 90-Tage-Zyklen (operative Prozesse) selbst entscheiden. Führungskräfte werden vom Kontroll-Chef zum Coach — aber Struktur allein reicht ohne neue Kultur nicht!',
    keywords: ['ebene', '90', 'coach', 'kultur', 'struktur', 'team'],
  },
  {
    id: 'feyn-stacey',
    subject: 'PRM',
    topic: 'Stacey Matrix & Agile Tree',
    simpleCore: 'Sind Ziel (Was) und Technik (Wie) klar → klassischer Wasserfall. Ist beides unsicher/komplex → Agil/Scrum! Aber Sprints allein (Äste) bringen nichts, wenn Vertrauen & Mindset (Wurzeln) fehlen.',
    keywords: ['was', 'wie', 'komplex', 'agil', 'wurzel', 'mindset'],
  },
  {
    id: 'feyn-salience',
    subject: 'CC',
    topic: 'Stakeholder Salience & Greenhushing',
    simpleCore: 'Wer Macht, Legitimität und Dringlichkeit hat (Definitive Stakeholder), braucht sofortige Antwort. Beim Greenhushing tun Firmen Gutes für ESG, verschweigen es aber aus Angst vor Shitstorms — das verschenkt Vertrauen.',
    keywords: ['macht', 'dring', 'legitim', 'esg', 'verschweig', 'vertrau'],
  },
];

export default function StudyMethodsHub({
  completedLessons = [],
  wrongIds = [],
  focusSound = null,
  onSelectFocusSound,
  onAwardXp,
  onOpenLesson,
  onOpenTrainer,
  onOpenSwipe,
}) {
  const [tab, setTab] = useState('pomodoro'); // 'pomodoro' | 'blurting' | 'feynman' | 'spaced' | 'interleaving'

  // 1. Pomodoro Studio state
  const [presetId, setPresetId] = useState('adhs15');
  const [phase, setPhase] = useState('focus');
  const [secLeft, setSecLeft] = useState(15 * 60);
  const [running, setRunning] = useState(false);
  const [goalText, setGoalText] = useState('');
  const [autoSound, setAutoSound] = useState('lofi');

  const preset = TIMER_PRESETS.find((p) => p.id === presetId) || TIMER_PRESETS[1];

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          playLevelUp();
          if (phase === 'focus') {
            triggerConfetti();
            if (onAwardXp) onAwardXp(preset.xp);
            setPhase('break');
            return preset.breakMins * 60;
          }
          setPhase('focus');
          return preset.mins * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase, preset, onAwardXp]);

  const togglePomodoro = () => {
    const next = !running;
    setRunning(next);
    if (next && autoSound && autoSound !== 'none' && focusSound !== autoSound && onSelectFocusSound) {
      onSelectFocusSound(autoSound);
    }
  };

  // 2. Blurting / Active Recall state
  const [blurtLessonId, setBlurtLessonId] = useState(ALL_LESSONS[0]?.id || 'wp-2');
  const [blurtSec, setBlurtSec] = useState(120);
  const [blurtRunning, setBlurtRunning] = useState(false);
  const [blurtText, setBlurtText] = useState('');
  const [blurtRevealed, setBlurtRevealed] = useState(false);

  const blurtLesson = ALL_LESSONS.find((l) => l.id === blurtLessonId) || ALL_LESSONS[0];

  useEffect(() => {
    if (!blurtRunning) return;
    const id = setInterval(() => {
      setBlurtSec((s) => {
        if (s <= 1) {
          setBlurtRunning(false);
          setBlurtRevealed(true);
          playLevelUp();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [blurtRunning]);

  // 3. Feynman state
  const [feynIdx, setFeynIdx] = useState(0);
  const [feynText, setFeynText] = useState('');
  const [feynChecked, setFeynChecked] = useState(false);
  const feynItem = FEYNMAN_PROMPTS[feynIdx];

  const feynHits = useMemo(() => {
    const low = feynText.toLowerCase();
    return feynItem.keywords.filter((k) => low.includes(k));
  }, [feynText, feynItem]);

  // 4. Spaced Repetition (Leitner boxes derived from live user state!)
  const leitnerBoxes = useMemo(() => {
    const box1 = ALL_LESSONS.filter((l) => !completedLessons.includes(l.id)).slice(0, 6);
    const box2 = ALL_LESSONS.filter((l) => completedLessons.includes(l.id)).slice(-5);
    const box3 = ALL_LESSONS.filter((l) => completedLessons.includes(l.id)).slice(0, Math.max(0, completedLessons.length - 5));
    return { box1, box2, box3 };
  }, [completedLessons]);

  // 5. Interleaving 3x15 Min Mix
  const [mixSeed, setMixSeed] = useState(0);
  const interleavingPlan = useMemo(() => {
    const picks = [];
    const rotated = [...SUBJECTS.slice(mixSeed % SUBJECTS.length), ...SUBJECTS.slice(0, mixSeed % SUBJECTS.length)];
    for (const subj of rotated.slice(0, 3)) {
      const unfinished = subj.lessons.filter((l) => !completedLessons.includes(l.id));
      const pool = unfinished.length > 0 ? unfinished : subj.lessons;
      const chosen = pool[mixSeed % pool.length];
      if (chosen) picks.push({ subject: subj, lesson: chosen });
    }
    return picks;
  }, [mixSeed, completedLessons]);

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-slide-up">
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#30d158]">
          <Sparkles className="w-4 h-4" /> Wissenschaftlich belegte Lernmethoden · ADHS-optimiert
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f5f5f7] mt-1">
          Lernmethoden-Studio
        </h1>
        <p className="text-sm text-[#98989d] mt-1">
          Wähle die Methode, die gerade zu deinem Kopf passt: Pomodoro &amp; Startregel, Active Recall (Blurting), Feynman-Check, Spaced Repetition oder Fächer-Interleaving.
        </p>
      </div>

      {/* 5-Method Tab Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: 'pomodoro', label: 'Pomodoro & Sprints', icon: Timer, color: '#30d158' },
          { id: 'blurting', label: 'Active Recall', icon: Brain, color: '#0a84ff' },
          { id: 'feynman', label: 'Feynman-Check', icon: Lightbulb, color: '#ff9f0a' },
          { id: 'spaced', label: 'Spaced Repetition', icon: Repeat, color: '#5e5ce6' },
          { id: 'interleaving', label: 'Interleaving-Mix', icon: Shuffle, color: '#ff375f' },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`p-3 rounded-[18px] border text-left transition cursor-pointer flex items-center gap-2.5 ${
                active
                  ? 'bg-[#2c2c2e] border-[#0a84ff] text-white shadow-md'
                  : 'apple-glass text-[#d1d1d6] hover:border-white/20'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" style={{ color: item.color }} />
              <span className="text-xs font-semibold leading-tight">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: POMODORO & ADHS SPRINTS ================= */}
      {tab === 'pomodoro' && (
        <div className="rounded-[24px] apple-glass p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {TIMER_PRESETS.map((p) => {
              const active = p.id === presetId;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setRunning(false);
                    setPresetId(p.id);
                    setPhase('focus');
                    setSecLeft(p.mins * 60);
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer space-y-1 ${
                    active
                      ? 'bg-[#30d158]/15 border-[#30d158] text-white'
                      : 'bg-white/[0.04] border-white/[0.08] text-[#d1d1d6] hover:border-white/20'
                  }`}
                >
                  <div className="text-xs font-bold">{p.label}</div>
                  <div className="text-[11px] text-[#98989d] leading-snug">{p.desc}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center pt-2">
            <div className="p-6 rounded-3xl bg-black/50 border border-white/[0.08] text-center space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64d2ff]">
                {phase === 'break' ? 'Pausen-Phase · kurz durchatmen' : `${preset.label} · Fokus läuft`}
              </div>
              <div className="text-6xl font-bold tabular-nums tracking-tight text-white">
                {fmt(secLeft)}
              </div>
              <div className="flex items-center justify-center gap-2.5 pt-2">
                <button
                  onClick={togglePomodoro}
                  className="px-6 py-2.5 rounded-full bg-[#30d158] hover:bg-[#34c759] text-black font-semibold text-sm inline-flex items-center gap-2 cursor-pointer transition"
                >
                  {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-black" />}
                  {running ? 'Pausieren' : 'Fokus starten'}
                </button>
                <button
                  onClick={() => {
                    setRunning(false);
                    setPhase('focus');
                    setSecLeft(preset.mins * 60);
                  }}
                  className="p-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-[#98989d] block mb-1.5">
                  Mein einziges Ziel für diesen Block (verhindert Abschweifen):
                </label>
                <input
                  type="text"
                  value={goalText}
                  onChange={(e) => setGoalText(e.target.value)}
                  placeholder="z. B. WP Kapitel 2 Realwert-Formel + 3 Übungen knacken"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.12] text-sm text-white placeholder-[#636366] focus:outline-none focus:border-[#0a84ff]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#98989d] flex items-center gap-1.5 mb-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-[#64d2ff]" /> Auto-Sound beim Timer-Start:
                </label>
                <select
                  value={autoSound}
                  onChange={(e) => setAutoSound(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-[#0a84ff]"
                >
                  <option value="none">Kein automatischer Sound</option>
                  {FOCUS_SOUNDS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.emoji} {s.label} — {s.desc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-xs text-[#98989d] p-3 rounded-xl bg-white/[0.04] border border-white/[0.07]">
                Belohnung bei Abschluss: <strong className="text-[#30d158]">+{preset.xp} XP</strong> &amp; automatischer Wechsel in die {preset.breakMins}-Minuten-Pause.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: ACTIVE RECALL / BLURTING SPRINT ================= */}
      {tab === 'blurting' && (
        <div className="rounded-[24px] apple-glass p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">Active Recall · 2-Minuten-Blurting-Sprint</h2>
              <p className="text-xs text-[#98989d]">
                Schreib 2 Minuten lang ALLES frei aus dem Kopf auf (ohne Skript!). Erst danach deckst du das offizielle TL;DR &amp; die Klausurfalle auf.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[#0a84ff]/20 border border-[#0a84ff]/40 text-[#64d2ff] font-mono font-bold text-sm tabular-nums">
              {fmt(blurtSec)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={blurtLessonId}
              onChange={(e) => {
                setBlurtLessonId(e.target.value);
                setBlurtText('');
                setBlurtRevealed(false);
                setBlurtRunning(false);
                setBlurtSec(120);
              }}
              className="flex-1 min-w-[220px] px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-[#0a84ff]"
            >
              {ALL_LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  [{l.subjectShort}] {l.title}
                </option>
              ))}
            </select>
            <button
              onClick={() => setBlurtRunning((r) => !r)}
              className="px-4 py-2.5 rounded-full bg-[#0a84ff] hover:bg-[#409cff] text-white font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              {blurtRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
              {blurtRunning ? 'Stopp' : '2-Min-Sprint starten'}
            </button>
          </div>

          <textarea
            rows={6}
            value={blurtText}
            onChange={(e) => setBlurtText(e.target.value)}
            placeholder="Alles raus aus dem Kopf: Formeln, Begriffe, Modelle, Klausurfallen, Beispiele..."
            className="w-full p-4 rounded-2xl bg-black/50 border border-white/[0.12] text-sm text-white placeholder-[#636366] focus:outline-none focus:border-[#0a84ff] leading-relaxed"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => {
                setBlurtRevealed((r) => !r);
                if (!blurtRevealed && blurtText.trim().length > 20) {
                  playCorrect(2);
                  if (onAwardXp) onAwardXp(40);
                }
              }}
              className="px-4 py-2 rounded-full bg-[#30d158] hover:bg-[#34c759] text-black font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              {blurtRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {blurtRevealed ? 'Spickzettel verstecken' : 'Abgleichen & +40 XP kassieren'}
            </button>
            {onOpenLesson && blurtLesson && (
              <button
                onClick={() => onOpenLesson(blurtLesson.subjectId, blurtLesson.id)}
                className="text-xs text-[#64d2ff] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                Komplettes Kapitel öffnen <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {blurtRevealed && blurtLesson?.summary && (
            <div className="p-4 rounded-2xl bg-[#0a84ff]/10 border border-[#0a84ff]/30 space-y-2 text-xs text-[#e5e5ea]">
              <div><strong className="text-[#64d2ff]">Kern (TL;DR):</strong> {blurtLesson.summary.tldr}</div>
              <div><strong className="text-[#30d158]">Merksatz:</strong> {blurtLesson.summary.merke}</div>
              {blurtLesson.summary.formula && (
                <div className="font-mono text-[#ffd60a]"><strong>Formel:</strong> {blurtLesson.summary.formula}</div>
              )}
              <div><strong className="text-[#ff375f]">Klausurfalle:</strong> {blurtLesson.summary.trap}</div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: FEYNMAN-TECHNIK ================= */}
      {tab === 'feynman' && (
        <div className="rounded-[24px] apple-glass p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Feynman-Technik · Erkläre es einem 12-Jährigen</h2>
            <p className="text-xs text-[#98989d]">
              Erst wenn du ein Uni-Konzept ohne Fachchinesisch in 2–3 simplen Sätzen erklären kannst, hast du es wirklich verstanden.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FEYNMAN_PROMPTS.map((fp, idx) => (
              <button
                key={fp.id}
                onClick={() => { setFeynIdx(idx); setFeynText(''); setFeynChecked(false); }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                  idx === feynIdx
                    ? 'bg-[#ff9f0a] text-black'
                    : 'bg-white/[0.06] text-[#d1d1d6] hover:bg-white/[0.14]'
                }`}
              >
                [{fp.subject}] {fp.topic.split(':')[0]}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-black/45 border border-white/[0.08]">
            <div className="text-[11px] uppercase tracking-wider text-[#ffd60a] font-semibold">Deine Aufgabe</div>
            <div className="text-base font-semibold text-white mt-0.5">{feynItem.topic}</div>
          </div>

          <textarea
            rows={4}
            value={feynText}
            onChange={(e) => setFeynText(e.target.value)}
            placeholder="Erkläre es in ganz einfachen Worten (wie für einen Freund ohne BWL-Studium)..."
            className="w-full p-4 rounded-2xl bg-black/50 border border-white/[0.12] text-sm text-white placeholder-[#636366] focus:outline-none focus:border-[#ff9f0a]"
          />

          <button
            onClick={() => {
              setFeynChecked(true);
              if (feynText.trim().length > 15) {
                playCorrect(2);
                if (onAwardXp) onAwardXp(35);
              }
            }}
            className="px-5 py-2 rounded-full bg-[#ff9f0a] hover:bg-[#ffb340] text-black font-semibold text-xs cursor-pointer"
          >
            Einfachheits-Check &amp; Muster-Erklärung (+35 XP)
          </button>

          {feynChecked && (
            <div className="p-4 rounded-2xl bg-[#30d158]/10 border border-[#30d158]/30 space-y-2 text-xs text-[#e5e5ea]">
              <div className="font-semibold text-[#30d158] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Kern-Signalwörter getroffen: {feynHits.length} / {feynItem.keywords.length}
              </div>
              <p className="leading-relaxed">
                <strong className="text-white">So klingt es glasklar:</strong> {feynItem.simpleCore}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 4: SPACED REPETITION (LEITNER) ================= */}
      {tab === 'spaced' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 rounded-[22px] apple-glass border border-[#ff375f]/35 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#ff375f]">Box 1 · Heute sofort!</span>
                <span className="text-[11px] font-mono text-[#ff375f]">{wrongIds.length} Fehler + {leitnerBoxes.box1.length} offen</span>
              </div>
              <p className="text-[11px] text-[#98989d]">Hohe Vergessensgefahr — zuerst wiederholen:</p>
              {wrongIds.length > 0 && onOpenTrainer && (
                <button
                  onClick={onOpenTrainer}
                  className="w-full py-2 px-3 rounded-xl bg-[#ff375f] text-white font-semibold text-xs cursor-pointer"
                >
                  {wrongIds.length} Fehler im Trainer knacken →
                </button>
              )}
              <div className="space-y-1.5">
                {leitnerBoxes.box1.slice(0, 4).map((l) => (
                  <button
                    key={l.id}
                    onClick={() => onOpenLesson && onOpenLesson(l.subjectId, l.id)}
                    className="w-full text-left px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] text-xs text-white flex justify-between items-center cursor-pointer"
                  >
                    <span className="truncate">[{l.subjectShort}] {l.title}</span>
                    <ArrowRight className="w-3 h-3 text-[#8e8e93] shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-[22px] apple-glass border border-[#ff9f0a]/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#ffd60a]">Box 2 · In 2 Tagen</span>
                <span className="text-[11px] font-mono text-[#ffd60a]">{leitnerBoxes.box2.length} Kapitel</span>
              </div>
              <p className="text-[11px] text-[#98989d]">Gerade gelernt — kurz per Swipe-Karten auffrischen:</p>
              {onOpenSwipe && (
                <button
                  onClick={onOpenSwipe}
                  className="w-full py-2 px-3 rounded-xl bg-[#ff9f0a]/20 border border-[#ff9f0a]/40 text-[#ffd60a] font-semibold text-xs cursor-pointer"
                >
                  Swipe-Karten Wiederholung starten →
                </button>
              )}
              <div className="space-y-1.5">
                {leitnerBoxes.box2.map((l) => (
                  <div key={l.id} className="px-3 py-1.5 rounded-xl bg-white/[0.04] text-xs text-[#d1d1d6] truncate">
                    [{l.subjectShort}] {l.title}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-[22px] apple-glass border border-[#30d158]/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#30d158]">Box 3 · Prüfungssicher</span>
                <span className="text-[11px] font-mono text-[#30d158]">{leitnerBoxes.box3.length} Kapitel</span>
              </div>
              <p className="text-[11px] text-[#98989d]">Im Langzeitgedächtnis — reicht 1× pro Woche in der Altklausur!</p>
              {leitnerBoxes.box3.length === 0 ? (
                <div className="text-xs text-[#8e8e93] pt-2">
                  Schließe weitere Kapitel ab, damit sie automatisch in Box 3 wandern.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {leitnerBoxes.box3.slice(0, 5).map((l) => (
                    <div key={l.id} className="px-3 py-1.5 rounded-xl bg-[#30d158]/10 text-xs text-[#30d158] truncate">
                      ✓ [{l.subjectShort}] {l.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 5: INTERLEAVING-MIX ================= */}
      {tab === 'interleaving' && (
        <div className="rounded-[24px] apple-glass p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">Interleaving-Mix · 3 × 15 Min über verschiedene Fächer</h2>
              <p className="text-xs text-[#98989d]">
                Statt 3 Stunden stupide ein Fach zu büffeln, zwingt der Fächer-Wechsel dein Gehirn jedes Mal zum aktiven Umschalten — genau wie im Prüfungszeitraum!
              </p>
            </div>
            <button
              onClick={() => setMixSeed((s) => s + 1)}
              className="px-4 py-2 rounded-full bg-white/[0.09] hover:bg-white/[0.16] text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" /> Neuen 45-Min-Mix würfeln
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {interleavingPlan.map(({ subject, lesson }, idx) => (
              <div key={lesson.id} className="p-4 rounded-2xl bg-black/45 border border-white/[0.08] flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-black" style={{ backgroundColor: subject.color }}>
                      Block {idx + 1} · {subject.short}
                    </span>
                    <span className="text-[11px] text-[#8e8e93]">15 Min</span>
                  </div>
                  <div className="text-sm font-semibold text-white">{lesson.title}</div>
                  <p className="text-[11px] text-[#98989d] line-clamp-2">{lesson.summary?.tldr}</p>
                </div>
                <button
                  onClick={() => onOpenLesson && onOpenLesson(subject.id, lesson.id)}
                  className="w-full py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  Block {idx + 1} starten <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
