import React, { useMemo, useState } from 'react';
import { Flame, Zap, Search, CheckCircle2, ShieldAlert } from 'lucide-react';
import { getAllExercises, SUBJECTS, PRM_SEARCH_INDEX } from '../data';
import QuizEngine from './QuizEngine';

export default function ErrorTrainer({ wrongIds, onRecordExercise }) {
  const [tab, setTab] = useState(wrongIds.length > 0 ? 'errors' : 'drill');
  const [drillFilter, setDrillFilter] = useState('all');
  const [drillSeed, setDrillSeed] = useState(1);
  const [prmQuery, setPrmQuery] = useState('');

  const allExercises = useMemo(() => getAllExercises(), []);
  const errorExercises = useMemo(
    () => allExercises.filter((e) => wrongIds.includes(e.id)),
    [allExercises, wrongIds]
  );

  const drillExercises = useMemo(() => {
    const pool = drillFilter === 'all' ? allExercises : allExercises.filter((e) => e.subjectId === drillFilter);
    // Deterministic-ish shuffle on seed change
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(((Math.sin(i * 9301 + drillSeed * 49297) + 1) / 2) * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 8);
  }, [allExercises, drillFilter, drillSeed]);

  const filteredPrm = useMemo(() => {
    const q = prmQuery.trim().toLowerCase();
    if (!q) return PRM_SEARCH_INDEX;
    return PRM_SEARCH_INDEX.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.rule.toLowerCase().includes(q)
    );
  }, [prmQuery]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-rose-400">Active Recall &amp; Klausur-Drill</div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">Fehler-Trainer &amp; Speed-Drill</h1>
        <p className="text-sm text-slate-400 mt-1">
          Falsch gelöste Aufgaben landen automatisch hier. Plus gemischter Klausur-Drill und PRM Open-Book-Schnellsuche!
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('errors')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition ${
            tab === 'errors' ? 'bg-rose-500 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300'
          }`}
        >
          <ShieldAlert className="w-4 h-4" /> Fehler-Liste ({errorExercises.length})
        </button>
        <button
          onClick={() => setTab('drill')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition ${
            tab === 'drill' ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300'
          }`}
        >
          <Zap className="w-4 h-4" /> 8-Fragen Speed-Drill
        </button>
        <button
          onClick={() => setTab('prm-search')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition ${
            tab === 'prm-search' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300'
          }`}
        >
          <Search className="w-4 h-4" /> PRM Open-Book Such-Trainer
        </button>
      </div>

      {/* TAB 1: Error Queue */}
      {tab === 'errors' && (
        errorExercises.length === 0 ? (
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Deine Fehler-Liste ist leer!</h3>
            <p className="text-sm text-slate-400">
              Starte einen Speed-Drill oder eine Lektion – sobald du irgendwo stolperst, sammelt der Fehler-Trainer die Frage hier für dich ein.
            </p>
            <button
              onClick={() => setTab('drill')}
              className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
            >
              Jetzt Speed-Drill starten →
            </button>
          </div>
        ) : (
          <QuizEngine
            key={`err-${errorExercises.length}`}
            exercises={errorExercises}
            subjectColor="#f43f5e"
            onRecordResult={onRecordExercise}
            completeLabel="Fehler-Runde abgeschlossen ✓"
          />
        )
      )}

      {/* TAB 2: Speed Drill */}
      {tab === 'drill' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5 text-xs">
              <button
                onClick={() => { setDrillFilter('all'); setDrillSeed((s) => s + 1); }}
                className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                  drillFilter === 'all' ? 'bg-white text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300'
                }`}
              >
                Alle 5 Fächer
              </button>
              {SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setDrillFilter(s.id); setDrillSeed((n) => n + 1); }}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                    drillFilter === s.id ? 'text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300'
                  }`}
                  style={drillFilter === s.id ? { backgroundColor: s.color } : undefined}
                >
                  {s.short}
                </button>
              ))}
            </div>
            <button
              onClick={() => setDrillSeed((s) => s + 1)}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              Neue 8 Fragen mischen 🎲
            </button>
          </div>

          <QuizEngine
            key={`drill-${drillFilter}-${drillSeed}`}
            exercises={drillExercises}
            subjectColor="#6366f1"
            onRecordResult={onRecordExercise}
            completeLabel="Neuen Speed-Drill starten →"
            onCompleteAll={(_s, _t, nav) => {
              if (nav) setDrillSeed((n) => n + 1);
            }}
          />
        </div>
      )}

      {/* TAB 3: PRM Open-Book Search Trainer */}
      {tab === 'prm-search' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200">
            <strong>CIP-Pool-Training (PRM Open Book):</strong> Tippe ein Stichwort (z. B. <em>ADKAR</em>, <em>Stacey</em>, <em>Earned Value</em>, <em>Scrumban</em>, <em>NPV</em>, <em>Abduction</em>) – trainiere, in 3 Sekunden die exakte Regel + Falle zu finden!
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={prmQuery}
              onChange={(e) => setPrmQuery(e.target.value)}
              placeholder="Begriff suchen (z. B. Scrum, ADKAR, NPV, Gemino, DoD)..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredPrm.map((item) => (
              <div key={item.term} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-white">{item.term}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                    {item.topic}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.rule}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
