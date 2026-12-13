import React, { useEffect, useMemo, useState } from 'react';
import {
  Bot, Sparkles, Target, Brain, Link2, Timer, Play, Pause, RotateCcw,
  CheckCircle2, ArrowRight, RefreshCw, Flame, ShieldAlert, Lightbulb, Headphones, Layers
} from 'lucide-react';
import { SUBJECTS } from '../data';
import { STEP_BY_STEP_CHAINS as STEP_CHAINS } from '../data/stepByStepChains';
import { exportAllProgress } from '../utils/progressStore.jsx';
import { triggerConfetti, playLevelUp, playFlip } from '../utils/soundFx';

/**
 * StudyFlow AI-Swarm Hub — 4 spezialisierte Lern-Agenten, die live auf deine
 * gespeicherten Fortschrittsbalken, Fehler & Lektionen zugreifen und deinen
 * persönlichen Klausur-Sprint steuern.
 */

const SUBJECT_META = [
  { id: 'wp', short: 'WP', name: 'Wirtschaftspolitik', color: '#38bdf8', masterKey: 'subject_master_wp', masterTotal: 12, audioId: 'drive-wp-1' },
  { id: 'iuf', short: 'IUF', name: 'Int. Unternehmensführung', color: '#a78bfa', masterKey: 'subject_master_iuf', masterTotal: 12, audioId: 'drive-iuf-1' },
  { id: 'prm', short: 'PRM', name: 'Projektmanagement', color: '#34d399', masterKey: 'subject_master_prm', masterTotal: 10, audioId: 'drive-prm-1' },
  { id: 'cc', short: 'CC', name: 'Corporate Communications', color: '#fbbf24', masterKey: 'subject_master_cc', masterTotal: 10, audioId: 'drive-cc-1' },
  { id: 'ups', short: 'UPS', name: 'Unternehmensplanspiel', color: '#fb7185', masterKey: 'subject_master_ups', masterTotal: 10, audioId: 'drive-ups-1' },
];

const EXAM_DRILLS = [
  {
    id: 'd-wp-1',
    subject: 'wp',
    prof: 'Prof. Ruddies · WP',
    question: 'Wie korrigiert eine Pigou-Steuer eine negative Externalität und was passiert mit Preis, Menge und Wohlfahrt?',
    hint: 'Stichworte: MPC vs. MSC, t = MEC(x*), Angebotskurve nach links/oben, x_M → x*, Wohlfahrtsverlust = 0.',
    answer: 'Bei negativen Externalitäten liegt MPC unter MSC, der Markt produziert zu viel (x_M > x*). Eine Pigou-Steuer in Höhe t = MEC(x*) internalisiert die externen Kosten, verschiebt die Angebotskurve nach oben auf MSC, senkt die Menge auf x*, erhöht den Preis auf p* und beseitigt das Wohlfahrtsverlust-Dreieck.',
  },
  {
    id: 'd-wp-2',
    subject: 'wp',
    prof: 'Prof. Ruddies · WP',
    question: 'Warum wirkt expansive Geldpolitik in der keynesianischen Liquiditätsfalle nicht auf Y, aber Fiskalpolitik maximal?',
    hint: 'Stichworte: LM-Kurve waagerecht bei i_min, Zins kann nicht weiter sinken, kein Crowding-Out.',
    answer: 'Im waagerechten Bereich der LM-Kurve halten Haushalte zusätzliches Geld komplett als Spekulationskasse — der Zins i sinkt nicht weiter, Investitionen I steigen nicht. Expansive Fiskalpolitik (IS nach rechts) erhöht dagegen Y maximal, weil i konstant bleibt und es NULL Crowding-Out gibt.',
  },
  {
    id: 'd-iuf-1',
    subject: 'iuf',
    prof: 'Prof. Leffers · IUF',
    question: 'Wie wendest du das St. Galler Management-Modell (Bleicher) auf einen Praxisfall wie Bayer DSO an?',
    hint: 'Immer: 1) Modell + Autor nennen, 2) Normativ / Strategisch / Operativ trennen, 3) konkret am Fall belegen.',
    answer: 'Autor: Knut Bleicher (St. Galler Management-Modell). Normativ = Vision, Werte & Kultur (Bayer: „Health for all, Hunger for none“, Eigenverantwortung statt Bürokratie). Strategisch = Strukturen & Programme (Dynamic Shared Ownership, 90-Tage-Zyklen). Operativ = tägliche Umsetzung in autonomen Teams.',
  },
  {
    id: 'd-iuf-2',
    subject: 'iuf',
    prof: 'Prof. Wörz-Hackenberg · IUF',
    question: 'Was besagt Dunbars Zahl (150) im Zusammenhang mit Hararis „Imagined Realities“ für große Unternehmen?',
    hint: 'Stichworte: Grenze persönlicher Bindungen, gemeinsame Mythen/Kultur/Leitbilder als Skalierungskleber.',
    answer: 'Menschen können stabil nur ca. 150 persönliche Beziehungen pflegen (Dunbar). Über 150 Mitarbeitende braucht es geteilte Narrative, Marken, Werte und Strukturen (Harari: Imagined Realities), damit Tausende Fremde verlässlich zusammenarbeiten.',
  },
  {
    id: 'd-prm-1',
    subject: 'prm',
    prof: 'Prof. Jaritz · PRM',
    question: 'Ein Projekt hat EV = 80.000 €, PV = 100.000 € und AC = 100.000 €. Berechne CPI, SPI und interpretiere den Status!',
    hint: 'Formeln: CPI = EV / AC, SPI = EV / PV. Unter 1,0 = Problem!',
    answer: 'CPI = 80.000 / 100.000 = 0,80 (Over Budget: pro 1 € Einsatz nur 0,80 € Wert). SPI = 80.000 / 100.000 = 0,80 (Behind Schedule: 20 % im Zeitverzug). Sofortmaßnahmen bei Scope, Ressourcen oder Risiko nötig.',
  },
  {
    id: 'd-prm-2',
    subject: 'prm',
    prof: 'Prof. Jaritz · PRM',
    question: 'Wann wählst du laut Stacey-Matrix klassisches Projektmanagement (Wasserfall) und wann Agil/Scrum?',
    hint: 'Achsen: Klarheit der Anforderungen (Was?) vs. Sicherheit der Technologie/Lösung (Wie?).',
    answer: 'Einfach (Was & Wie klar) → Klassisch/Wasserfall. Kompliziert/Komplex (Anforderungen oder Technologie unklar, hohe Dynamik) → Agil/Scrum mit kurzen Sprints & Feedback. Chaos → erst stabilisieren!',
  },
  {
    id: 'd-cc-1',
    subject: 'cc',
    prof: 'Prof. Wörz-Hackenberg · CC (EN)',
    question: 'Explain the difference between Identity, Image, and Reputation (Cornelissen) — and the #1 exam trap!',
    hint: 'Keywords: Sent vs. Immediate vs. Over time; Influence vs. Control.',
    answer: 'Identity is what the organization sends (behavior, communication, symbolism). Image is the immediate mental snapshot held by stakeholders. Reputation is the collective value judgement evolving over time. Exam trap: Companies can only INFLUENCE image & reputation — NEVER control them!',
  },
  {
    id: 'd-cc-2',
    subject: 'cc',
    prof: 'Prof. Wörz-Hackenberg · CC (EN)',
    question: 'In Mitchell et al.’s Stakeholder Salience Model, how does a Dependent stakeholder become Definitive?',
    hint: 'Attributes: Power, Legitimacy, Urgency. Think "Megaphone Effect".',
    answer: 'A Dependent stakeholder holds Legitimacy + Urgency, but lacks Power. The moment media, NGOs, or regulators hand them Power ("Megaphone Effect"), they hold all 3 attributes (P+L+U) and become Definitive — requiring immediate engagement.',
  },
  {
    id: 'd-ups-1',
    subject: 'ups',
    prof: 'TOPSIM COPYFIX · UPS',
    question: 'Wie berechnest du den Break-Even-Point (Menge) und warum zählt AfA im indirekten Cash-Flow positiv?',
    hint: 'BEP = Kf / (p − kv). AfA = Aufwand, aber kein Geldabfluss!',
    answer: 'BEP = Fixkosten / Stückdeckungsbeitrag (Kf / db). Im indirekten Cash-Flow werden Abschreibungen (AfA) zum Jahresüberschuss addiert, weil sie zwar den Gewinn gemindert haben, aber zahlungsunwirksam sind (kein Euro ist abgeflossen).',
  },
  {
    id: 'd-ups-2',
    subject: 'ups',
    prof: 'TOPSIM COPYFIX · UPS',
    question: 'Was ist der Unterschied zwischen GKV (Gesamtkostenverfahren) und UKV (Umsatzkostenverfahren) bei Lageraufbau?',
    hint: 'GKV zeigt Bestandsveränderungen; UKV zeigt nur Kosten der tatsächlich verkauften Menge.',
    answer: 'Beide liefern exakt denselben Betriebserfolg! Im GKV werden alle Produktionskosten der Periode erfasst und durch +Bestandserhöhung korrigiert. Im UKV stehen nur die Herstellkosten der abgesetzten Menge direkt den Umsatzerlösen gegenüber.',
  },
];

const AGENT_PROFILES = [
  { id: 'scout', name: 'Diagnose-Scout', role: 'Fortschritt & Schwachstellen', icon: Target, color: '#38bdf8' },
  { id: 'examiner', name: 'Klausur-Prüfer', role: 'Sokratische Abfrage', icon: Brain, color: '#a78bfa' },
  { id: 'architect', name: 'Ketten-Architekt', role: 'Eselsbrücken & Fallen', icon: Link2, color: '#34d399' },
  { id: 'pacer', name: 'Flow-Taktgeber', role: 'ADHS-Sprint-Timer', icon: Timer, color: '#fbbf24' },
];

export default function AgentSwarmHub({
  completedLessons = [],
  wrongIds = [],
  onAwardXp,
  onOpenSubject,
  onOpenSubjectMasters,
  onOpenGraphMaster,
  onOpenChainTrainer,
  onOpenCarMode,
  onOpenPodcast,
  onOpenIufModels,
}) {
  const [activeAgent, setActiveAgent] = useState('scout');
  const [progressTick, setProgressTick] = useState(0);
  const [swarmRunning, setSwarmRunning] = useState(false);
  const [swarmStep, setSwarmStep] = useState(-1);
  const [swarmReady, setSwarmReady] = useState(false);

  // Examiner state
  const [drillFilter, setDrillFilter] = useState('all');
  const [drillIdx, setDrillIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [solvedDrills, setSolvedDrills] = useState([]);

  // Architect state
  const [chainQuery, setChainQuery] = useState('');

  // Flow-Pacer Timer state
  const [sprintPreset, setSprintPreset] = useState(15);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [timerActive, setTimerActive] = useState(false);
  const [checkedSprintTasks, setCheckedSprintTasks] = useState([]);

  useEffect(() => {
    const onSync = () => setProgressTick((t) => t + 1);
    window.addEventListener('studyflow-progress-updated', onSync);
    return () => window.removeEventListener('studyflow-progress-updated', onSync);
  }, []);

  useEffect(() => {
    if (!timerActive) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setTimerActive(false);
          playLevelUp();
          triggerConfetti();
          onAwardXp?.(40);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerActive, onAwardXp]);

  // Live Swarm Diagnosis across all 5 subjects & all progress bars
  const diagnosis = useMemo(() => {
    void progressTick;
    const all = exportAllProgress();
    const audioDone = Array.isArray(all.audio_completed) ? all.audio_completed.length : 0;
    const graphsDone = Array.isArray(all.graph_master) ? all.graph_master.length : 0;
    const chainsDone = Array.isArray(all.chain_trainer) ? all.chain_trainer.length : 0;
    const iufModelsDone = Array.isArray(all.iuf_models) ? all.iuf_models.length : 0;

    const subjects = SUBJECT_META.map((sm) => {
      const subObj = SUBJECTS.find((s) => s.id === sm.id);
      const lessonsTotal = subObj?.lessons?.length || 5;
      const lessonsDone = (subObj?.lessons || []).filter((l) => completedLessons.includes(l.id)).length;
      const masterDone = Array.isArray(all[sm.masterKey]) ? all[sm.masterKey].length : 0;
      const lessonPct = lessonsDone / Math.max(1, lessonsTotal);
      const masterPct = Math.min(1, masterDone / Math.max(1, sm.masterTotal));
      const readiness = Math.round((lessonPct * 0.55 + masterPct * 0.45) * 100);
      return {
        ...sm,
        lessonsDone,
        lessonsTotal,
        masterDone,
        readiness,
      };
    });

    const sortedWeakest = [...subjects].sort((a, b) => a.readiness - b.readiness);
    const overall = Math.round(subjects.reduce((acc, s) => acc + s.readiness, 0) / subjects.length);

    return {
      subjects,
      weakest: sortedWeakest[0],
      secondWeakest: sortedWeakest[1],
      overall,
      audioDone,
      graphsDone,
      chainsDone,
      iufModelsDone,
    };
  }, [progressTick, completedLessons]);

  const runSwarmPipeline = () => {
    if (swarmRunning) return;
    playFlip();
    setSwarmRunning(true);
    setSwarmReady(false);
    setSwarmStep(0);
    setTimeout(() => setSwarmStep(1), 420);
    setTimeout(() => setSwarmStep(2), 880);
    setTimeout(() => setSwarmStep(3), 1350);
    setTimeout(() => {
      setSwarmRunning(false);
      setSwarmReady(true);
      setSwarmStep(4);
      playLevelUp();
    }, 1800);
  };

  const filteredDrills = useMemo(() => {
    if (drillFilter === 'all') return EXAM_DRILLS;
    return EXAM_DRILLS.filter((d) => d.subject === drillFilter);
  }, [drillFilter]);

  const activeDrill = filteredDrills[drillIdx % Math.max(1, filteredDrills.length)] || EXAM_DRILLS[0];

  const filteredChains = useMemo(() => {
    const q = chainQuery.trim().toLowerCase();
    if (!q) return STEP_CHAINS.slice(0, 6);
    return STEP_CHAINS.filter((c) =>
      `${c.title} ${c.shortChain || ''} ${c.category || ''} ${c.plainSummary || ''}`.toLowerCase().includes(q)
    );
  }, [chainQuery]);

  const sprintTasks = useMemo(() => {
    const w = diagnosis.weakest;
    return [
      {
        id: 't1',
        title: `3 Konzepte im ${w.short}-Masterblatt mit ausgefüllter Original-Folie abhaken`,
        cta: `${w.short}-Masterblatt`,
        action: () => onOpenSubjectMasters?.(w.id),
      },
      {
        id: 't2',
        title: `1 Wirkungskette Schritt für Schritt + Abkürzungen durchgehen`,
        cta: 'Ketten-Trainer',
        action: () => onOpenChainTrainer?.(),
      },
      {
        id: 't3',
        title: `1 kurzes SimpleClub-Audio-Modul für ${w.short} anhören (passiv festigen)`,
        cta: 'Audio starten',
        action: () => onOpenPodcast?.(w.audioId),
      },
    ];
  }, [diagnosis.weakest, onOpenSubjectMasters, onOpenChainTrainer, onOpenPodcast]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-br from-[#0f172a] via-[#131c31] to-[#0b1322] p-6 sm:p-7 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold">
              <Bot className="w-3.5 h-3.5" /> StudyFlow AI-Swarm · 4 autonome Lern-Agenten
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Dein persönlicher Multi-Agent Klausur-Coach
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Vier spezialisierte Agenten scannen live deine Fortschrittsbalken über alle 5 Fächer,
              fragen gezielt deine Schwachstellen ab, liefern Eselsbrücken und takten deinen nächsten ADHS-Fokus-Sprint.
            </p>
          </div>
          <div className="flex flex-col items-stretch sm:items-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={runSwarmPipeline}
              disabled={swarmRunning}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-bold text-sm shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition disabled:opacity-70"
            >
              <RefreshCw className={`w-4 h-4 ${swarmRunning ? 'animate-spin' : ''}`} />
              {swarmRunning ? 'Swarm koordiniert Agenten…' : 'Swarm-Analyse starten'}
            </button>
            <div className="text-xs text-slate-400 text-center sm:text-right">
              Gesamt-Readiness: <span className="text-emerald-400 font-extrabold">{diagnosis.overall} %</span> · Fokus-Tipp:{' '}
              <span className="text-sky-300 font-bold">{diagnosis.weakest.short}</span>
            </div>
          </div>
        </div>

        {/* Live 4-Agent Pipeline Indicator */}
        {(swarmRunning || swarmReady) && (
          <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {AGENT_PROFILES.map((ag, idx) => {
              const done = swarmStep > idx || swarmReady;
              const running = swarmRunning && swarmStep === idx;
              const Icon = ag.icon;
              return (
                <div
                  key={ag.id}
                  className={`rounded-2xl px-3 py-2.5 border text-xs transition ${
                    done
                      ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
                      : running
                      ? 'bg-sky-500/15 border-sky-400/40 text-sky-200 animate-pulse'
                      : 'bg-white/[0.03] border-white/10 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: ag.color }} />
                    <span className="truncate">{ag.name}</span>
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">
                    {done ? '✓ Synchronisiert' : running ? 'Analysiert…' : 'Wartet…'}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4 Agent Selector Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {AGENT_PROFILES.map((ag) => {
          const Icon = ag.icon;
          const active = activeAgent === ag.id;
          return (
            <button
              key={ag.id}
              type="button"
              onClick={() => {
                playFlip();
                setActiveAgent(ag.id);
              }}
              className={`p-4 rounded-2xl border text-left transition cursor-pointer active:scale-[0.98] ${
                active
                  ? 'bg-white/[0.09] border-sky-400/50 shadow-lg'
                  : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${ag.color}22`, color: ag.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                {active && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300">
                    AKTIV
                  </span>
                )}
              </div>
              <div className="font-bold text-sm text-white">{ag.name}</div>
              <div className="text-xs text-slate-400 mt-0.5">{ag.role}</div>
            </button>
          );
        })}
      </div>

      {/* AGENT 1: DIAGNOSE-SCOUT */}
      {activeAgent === 'scout' && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-sky-400" /> Live Klausur-Readiness pro Fach
              </h2>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-white/[0.06] text-slate-300">
                  🎧 Audio: <b>{diagnosis.audioDone}/34</b>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.06] text-slate-300">
                  📊 Graphen: <b>{diagnosis.graphsDone}/37</b>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.06] text-slate-300">
                  🔗 Ketten: <b>{diagnosis.chainsDone}/15</b>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.06] text-slate-300">
                  🧩 IUF-Modelle: <b>{diagnosis.iufModelsDone}/22</b>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {diagnosis.subjects.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl bg-black/25 border border-white/10 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="sf-ink text-xs font-extrabold px-2 py-0.5 rounded-lg" style={{ backgroundColor: `${s.color}25`, '--sf-ink': s.color }}>
                        {s.short}
                      </span>
                      <span className="text-base font-extrabold text-white tabular-nums">{s.readiness}%</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-300 mt-2 truncate">{s.name}</div>
                    <div className="w-full h-2 rounded-full bg-white/10 mt-2 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(4, s.readiness)}%`, backgroundColor: s.color }}
                      />
                    </div>
                    <div className="text-[11px] text-slate-400 mt-2 space-y-0.5">
                      <div>Lektionen: {s.lessonsDone}/{s.lessonsTotal}</div>
                      <div>Masterblatt: {s.masterDone}/{s.masterTotal}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSubjectMasters?.(s.id)}
                    className="w-full py-1.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] text-xs font-semibold text-white transition cursor-pointer"
                  >
                    Masterblatt →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 1-Click Recommended Next Move */}
          <div className="rounded-3xl bg-gradient-to-r from-sky-500/15 via-indigo-500/10 to-emerald-500/15 border border-sky-400/25 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                ⚡ Scout-Empfehlung für den größten Punkte-Hebel jetzt
              </div>
              <div className="text-base font-bold text-white">
                Starte mit <span className="text-sky-300">{diagnosis.weakest.name} ({diagnosis.weakest.readiness}%)</span> – danach direkt in den 15-Minuten-Sprint!
              </div>
              <div className="text-xs text-slate-300">
                Offene Fehler im Fehler-Trainer: <b>{wrongIds.length}</b> · Alle Fortschrittsbalken werden automatisch in deinem Account gesichert.
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenSubject?.(diagnosis.weakest.id)}
                className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
              >
                {diagnosis.weakest.short} öffnen <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveAgent('pacer')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
              >
                <Timer className="w-3.5 h-3.5 text-amber-300" /> 15-Min-Sprint
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AGENT 2: SOKRATISCHER KLAUSUR-PRÜFER */}
      {activeAgent === 'examiner' && (
        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-violet-400" /> Sokratischer Klausur-Prüfer
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {[{ id: 'all', label: 'Alle 5 Fächer' }, ...SUBJECT_META.map((s) => ({ id: s.id, label: s.short }))].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setDrillFilter(f.id);
                    setDrillIdx(0);
                    setShowHint(false);
                    setShowAnswer(false);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition ${
                    drillFilter === f.id ? 'bg-violet-500 text-white' : 'bg-white/[0.07] text-slate-300 hover:bg-white/[0.14]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-black/30 border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-violet-300">{activeDrill.prof}</span>
              <span className="text-slate-400">
                Frage {(drillIdx % filteredDrills.length) + 1} / {filteredDrills.length} · Gelöst: {solvedDrills.length}
              </span>
            </div>
            <p className="text-base sm:text-lg font-bold text-white leading-snug">
              {activeDrill.question}
            </p>

            {showHint && (
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3.5 text-xs text-amber-200 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><b>Prüfer-Hinweis:</b> {activeDrill.hint}</span>
              </div>
            )}

            {showAnswer && (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-4 text-sm text-emerald-100 leading-relaxed">
                <div className="text-xs font-extrabold text-emerald-300 mb-1">✓ Musterlösung (volle Punktzahl):</div>
                {activeDrill.answer}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {!showHint && !showAnswer && (
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 text-xs font-bold cursor-pointer transition"
                >
                  💡 Stichwort-Hinweis
                </button>
              )}
              {!showAnswer ? (
                <button
                  type="button"
                  onClick={() => setShowAnswer(true)}
                  className="px-4 py-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-xs font-bold cursor-pointer transition"
                >
                  Musterlösung prüfen
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (!solvedDrills.includes(activeDrill.id)) {
                        setSolvedDrills((prev) => [...prev, activeDrill.id]);
                        onAwardXp?.(20);
                        playLevelUp();
                      }
                      setDrillIdx((i) => i + 1);
                      setShowHint(false);
                      setShowAnswer(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Sitzt! (+20 XP) → Nächste
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrillIdx((i) => i + 1);
                      setShowHint(false);
                      setShowAnswer(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer transition"
                  >
                    Später nochmal →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* AGENT 3: ESELSBRÜCKEN- & KETTEN-ARCHITEKT */}
      {activeAgent === 'architect' && (
        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Link2 className="w-5 h-5 text-emerald-400" /> Eselsbrücken- &amp; Ketten-Architekt
            </h2>
            <input
              value={chainQuery}
              onChange={(e) => setChainQuery(e.target.value)}
              placeholder="Filter z. B. Pigou, IS-LM, Stagflation, EZB…"
              className="px-3.5 py-2 rounded-xl bg-black/30 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400/60 sm:w-72"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredChains.map((c) => (
              <div key={c.id} className="rounded-2xl bg-black/25 border border-white/10 p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-sm text-white">{c.title}</div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 shrink-0">
                    {c.steps?.length || 0} Schritte
                  </span>
                </div>
                {c.shortChain && (
                  <div className="font-mono text-xs bg-white/[0.05] border border-white/10 rounded-xl px-3 py-2 text-sky-300">
                    {c.shortChain}
                  </div>
                )}
                {c.plainSummary && (
                  <p className="text-xs text-slate-300 leading-relaxed">{c.plainSummary}</p>
                )}
                {c.examTrap && (
                  <div className="text-[11px] text-rose-300 flex items-start gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span><b>Falle:</b> {c.examTrap}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => onOpenChainTrainer?.()}
              className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-200 text-xs font-bold cursor-pointer transition"
            >
              Alle 15 Ketten Schritt für Schritt öffnen →
            </button>
            <button
              type="button"
              onClick={() => onOpenGraphMaster?.()}
              className="px-4 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] text-white text-xs font-bold cursor-pointer transition"
            >
              37 Graphen-Master-Blatt →
            </button>
            <button
              type="button"
              onClick={() => onOpenIufModels?.()}
              className="px-4 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] text-white text-xs font-bold cursor-pointer transition"
            >
              22 IUF-Modelle →
            </button>
          </div>
        </div>
      )}

      {/* AGENT 4: ADHS FLOW-TAKTGEBER */}
      {activeAgent === 'pacer' && (
        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="flex items-center gap-2">
              {[10, 15, 25].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setSprintPreset(m);
                    setSecondsLeft(m * 60);
                    setTimerActive(false);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition ${
                    sprintPreset === m ? 'bg-amber-500 text-slate-950' : 'bg-white/[0.08] text-slate-300 hover:bg-white/[0.15]'
                  }`}
                >
                  {m} Min
                </button>
              ))}
            </div>

            <div className="w-44 h-44 rounded-full border-4 border-amber-400/40 bg-black/30 flex flex-col items-center justify-center shadow-inner">
              <div className="text-4xl font-mono font-extrabold text-white tabular-nums">
                {mins}:{secs}
              </div>
              <div className="text-[11px] font-bold text-amber-300 mt-1">
                {timerActive ? 'FOKUS LÄUFT' : 'BEREIT FÜR SPRINT'}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setTimerActive((v) => !v)}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer transition"
              >
                {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {timerActive ? 'Pause' : 'Sprint starten'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerActive(false);
                  setSecondsLeft(sprintPreset * 60);
                }}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer transition"
                title="Zurücksetzen"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Flame className="w-4 h-4" /> Deine 3 Mikro-Ziele für diesen Sprint (+40 XP)
            </div>
            {sprintTasks.map((t) => {
              const checked = checkedSprintTasks.includes(t.id);
              return (
                <div
                  key={t.id}
                  className={`rounded-2xl p-3.5 border flex items-center justify-between gap-3 transition ${
                    checked ? 'bg-emerald-500/10 border-emerald-400/35' : 'bg-black/25 border-white/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playFlip();
                      setCheckedSprintTasks((prev) =>
                        prev.includes(t.id) ? prev.filter((x) => x !== t.id) : [...prev, t.id]
                      );
                    }}
                    className="flex items-center gap-2.5 text-left cursor-pointer"
                  >
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${checked ? 'text-emerald-400' : 'text-slate-600'}`} />
                    <span className={`text-xs font-medium ${checked ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                      {t.title}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={t.action}
                    className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white shrink-0 cursor-pointer"
                  >
                    {t.cta}
                  </button>
                </div>
              );
            })}
            <button
              type="button"
              onClick={() => onOpenCarMode?.()}
              className="w-full py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <Headphones className="w-4 h-4" /> Oder direkt in den Auto-Modus (34 SimpleClub-Episoden)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
