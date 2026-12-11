import React, { useMemo, useState } from 'react';
import {
  Link2, Calculator, Shuffle, RotateCcw, Check, X, Eye, ArrowRight, ArrowLeft,
  Trophy, Flame, AlertTriangle, Play, List, ChevronLeft, ChevronRight
} from 'lucide-react';
import { STEP_BY_STEP_CHAINS } from '../data/stepByStepChains';
import { FORMULAS } from '../data/glossary';
import { ProgressBar, useProgressList } from '../utils/progressStore';

/**
 * Wirkungsketten- & Formel-Trainer (Ruhiges Schritt-für-Schritt-Design)
 *  - Kein Durcheinander, keine Textwände: Immer genau EINE Kette oder EINE Formel auf dem Bildschirm.
 *  - Jeder einzelne Schritt wird separat in 1–2 einfachen Sätzen erklärt.
 *  - Per Klick auf „Weiter“ gehst du Schritt für Schritt durch (oder schaltest auf „Alle Schritte“ um).
 */

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const fmt = (n, d = 2) => Number(n).toLocaleString('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: d });

// ---------- Rechenaufgaben mit Zufallszahlen ----------
function genTask() {
  const kind = pick(['pigou', 'pigou', 'pigoupos', 'mult', 'real', 'geld', 'infl', 'evm', 'npv', 'alq', 'eva', 'pue']);

  if (kind === 'pigou') {
    const c = pick([10, 20, 30]);
    const e = pick([10, 20, 30]);
    const a = 100;
    const xM = (a - c) / 2;
    const xS = (a - c - e) / 2;
    const ask = pick(['xs', 't', 'T', 'wlv']);
    const base = `Negative Externalität: Nachfrage GN = ${a} − x · private Kosten GK = ${c} + x · Umweltschaden EGK = ${e}.`;
    const steps = [
      `1. Markt ohne Staat: GK = GN ⇒ ${c} + x = ${a} − x ⇒ x_M = ${xM}`,
      `2. Soziale Kosten: SGK = GK + EGK = ${c + e} + x`,
      `3. Optimum: SGK = GN ⇒ ${c + e} + x = ${a} − x ⇒ x* = ${xS}`,
      `4. Pigou-Steuer: t* = EGK = ${e} €/Stück`,
      `5. Steueraufkommen T = ${e} · ${xS} = ${e * xS} € · WLV = ½ · (${xM} − ${xS}) · ${e} = ${((xM - xS) * e) / 2} €`,
    ];
    if (ask === 'xs') return { title: 'Pigou-Steuer', q: `${base} Wie hoch ist die optimale Menge x*?`, answer: xS, tol: 0.01, unit: 'Stück', steps };
    if (ask === 't') return { title: 'Pigou-Steuer', q: `${base} Wie hoch ist die Pigou-Steuer t* pro Stück?`, answer: e, tol: 0.01, unit: '€', steps };
    if (ask === 'T') return { title: 'Pigou-Steuer', q: `${base} Wie hoch ist das Steueraufkommen T = t* · x*?`, answer: e * xS, tol: 0.01, unit: '€', steps };
    return { title: 'Pigou-Steuer', q: `${base} Wie groß ist der Wohlfahrtsverlust WLV ohne Steuer?`, answer: ((xM - xS) * e) / 2, tol: 0.01, unit: '€', steps };
  }

  if (kind === 'pigoupos') {
    const c = pick([10, 20, 30]);
    const e = pick([10, 20, 30]);
    const a = 100;
    const xM = (a - c) / 2;
    const xS = (a - c + e) / 2;
    const ask = pick(['xs', 'S', 'wlv']);
    const base = `Positiver Effekt: private Nachfrage GN = ${a} − x · Angebot GK = ${c} + x · externer Nutzen EGN = ${e}.`;
    const steps = [
      `1. Markt ohne Staat: GK = GN ⇒ ${c} + x = ${a} − x ⇒ x_M = ${xM}`,
      `2. Sozialer Nutzen: SGN = GN + EGN = ${a + e} − x`,
      `3. Optimum: GK = SGN ⇒ ${c} + x = ${a + e} − x ⇒ x* = ${xS}`,
      `4. Subvention: s* = EGN = ${e} €/Stück`,
      `5. Kosten S = ${e} · ${xS} = ${e * xS} € · WLV = ½ · (${xS} − ${xM}) · ${e} = ${((xS - xM) * e) / 2} €`,
    ];
    if (ask === 'xs') return { title: 'Pigou-Subvention', q: `${base} Wie hoch ist die optimale Menge x*?`, answer: xS, tol: 0.01, unit: 'Stück', steps };
    if (ask === 'S') return { title: 'Pigou-Subvention', q: `${base} Wie hoch sind die Subventionskosten S = s* · x*?`, answer: e * xS, tol: 0.01, unit: '€', steps };
    return { title: 'Pigou-Subvention', q: `${base} Wie groß ist der Wohlfahrtsverlust WLV ohne Subvention?`, answer: ((xS - xM) * e) / 2, tol: 0.01, unit: '€', steps };
  }

  if (kind === 'mult') {
    const c = pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const dG = pick([10, 20, 40]);
    const tax = Math.random() < 0.4;
    if (tax) {
      const ans = (-c / (1 - c)) * dG;
      return {
        title: 'Steuermultiplikator',
        q: `Konsumquote c = ${fmt(c)}. Steuern steigen um ΔT = ${dG} Mrd. €. Um wie viel ändert sich Y?`,
        answer: ans, tol: 0.05, unit: 'Mrd. €',
        steps: [`1. Steuermultiplikator = −c ÷ (1 − c) = −${fmt(c)} ÷ ${fmt(1 - c)} = ${fmt(-c / (1 - c))}`, `2. ΔY = ${fmt(-c / (1 - c))} · ${dG} = ${fmt(ans)} Mrd. €`],
      };
    }
    const ans = dG / (1 - c);
    return {
      title: 'Staatsausgaben-Multiplikator',
      q: `Konsumquote c = ${fmt(c)}. Staatsausgaben steigen um ΔG = ${dG} Mrd. €. Um wie viel steigt Y?`,
      answer: ans, tol: 0.05, unit: 'Mrd. €',
      steps: [`1. Multiplikator = 1 ÷ (1 − c) = 1 ÷ ${fmt(1 - c)} = ${fmt(1 / (1 - c))}`, `2. ΔY = ${fmt(1 / (1 - c))} · ${dG} = ${fmt(ans)} Mrd. €`],
    };
  }

  if (kind === 'real') {
    const nom = pick([1000, 1500, 2000]);
    const pi = pick([2, 3, 5, 7]);
    const t = pick([2, 3, 5]);
    const ans = nom / Math.pow(1 + pi / 100, t);
    return {
      title: 'Realwert',
      q: `In ${t} Jahren bekommst du ${nom} €. Inflation = ${pi} % pro Jahr. Wie hoch ist der Realwert (auf 1 € genau)?`,
      answer: ans, tol: 1, unit: '€',
      steps: [`1. Formel: Realwert = Nominalwert ÷ (1 + π)^t`, `2. Einsetzen: ${nom} ÷ ${fmt(1 + pi / 100, 4)}^${t} = ${fmt(ans)} €`],
    };
  }

  if (kind === 'geld') {
    const c = pick([0.1, 0.2]);
    const r = pick([0.05, 0.1, 0.25]);
    const den = c + r * (1 - c);
    const m = 1 / den;
    const ur = pick([1000, 1500, 2000]);
    if (Math.random() < 0.5) {
      return {
        title: 'Geldschöpfungsmultiplikator',
        q: `Bargeldquote c = ${fmt(c)}, Mindestreserve r = ${fmt(r)}. Wie hoch ist m (2 Nachkommastellen)?`,
        answer: m, tol: 0.02, unit: '',
        steps: [`1. Formel: m = 1 ÷ [c + r · (1 − c)]`, `2. Einsetzen: 1 ÷ [${fmt(c)} + ${fmt(r)} · ${fmt(1 - c)}] = ${fmt(m)}`],
      };
    }
    return {
      title: 'Geldmengenausweitung',
      q: `Überschussreserve ÜR = ${ur} €, c = ${fmt(c)}, r = ${fmt(r)}. Wie groß ist ΔM = m · ÜR (auf 10 € genau)?`,
      answer: m * ur, tol: 10, unit: '€',
      steps: [`1. m = 1 ÷ [${fmt(c)} + ${fmt(r)} · ${fmt(1 - c)}] = ${fmt(m)}`, `2. ΔM = ${fmt(m)} · ${ur} = ${fmt(m * ur, 0)} €`],
    };
  }

  if (kind === 'infl') {
    const p0 = pick([100, 110, 120, 125]);
    const pct = pick([2, 3, 4, 5, 8]);
    const p1 = +(p0 * (1 + pct / 100)).toFixed(2);
    return {
      title: 'Inflationsrate',
      q: `Preisindex Vorjahr P₀ = ${p0}, aktuell P₁ = ${fmt(p1)}. Wie hoch ist die Inflationsrate π in %?`,
      answer: pct, tol: 0.05, unit: '%',
      steps: [`1. Formel: π = (P₁ − P₀) ÷ P₀`, `2. Einsetzen: (${fmt(p1)} − ${p0}) ÷ ${p0} = ${pct} %`],
    };
  }

  if (kind === 'evm') {
    const bac = pick([100, 200]);
    const pvPct = pick([40, 50, 60]);
    const evPct = pvPct - pick([5, 10]);
    const pv = (bac * pvPct) / 100;
    const ev = (bac * evPct) / 100;
    const ac = pv;
    const ask = pick(['cpi', 'spi', 'eac']);
    const base = `BAC = ${bac}k €, PV = ${pv}k €, EV = ${ev}k €, AC = ${ac}k €.`;
    const cpi = ev / ac;
    const spi = ev / pv;
    if (ask === 'cpi') return { title: 'EVM (CPI)', q: `${base} Wie hoch ist der CPI?`, answer: cpi, tol: 0.01, unit: '', steps: [`CPI = EV ÷ AC = ${ev} ÷ ${ac} = ${fmt(cpi)} (< 1 ⇒ zu teuer)`] };
    if (ask === 'spi') return { title: 'EVM (SPI)', q: `${base} Wie hoch ist der SPI?`, answer: spi, tol: 0.01, unit: '', steps: [`SPI = EV ÷ PV = ${ev} ÷ ${pv} = ${fmt(spi)} (< 1 ⇒ im Verzug)`] };
    return { title: 'EVM (EAC)', q: `${base} Wie hoch sind die erwarteten Endkosten EAC (in k €)?`, answer: bac / cpi, tol: 1, unit: 'k €', steps: [`1. CPI = ${ev} ÷ ${ac} = ${fmt(cpi)}`, `2. EAC = BAC ÷ CPI = ${bac} ÷ ${fmt(cpi)} = ${fmt(bac / cpi)} k €`] };
  }

  if (kind === 'npv') {
    const A = pick([50, 60, 70]);
    const B = pick([50, 60, 70]);
    const cf1 = +(A * 1.1).toFixed(1);
    const cf2 = +(B * 1.21).toFixed(2);
    return {
      title: 'NPV (Kapitalwert)',
      q: `Investition I₀ = 100 (t=0), Rückflüsse CF₁ = ${fmt(cf1)} und CF₂ = ${fmt(cf2)}, Zins i = 10 %. Wie hoch ist der NPV?`,
      answer: -100 + A + B, tol: 0.15, unit: 'k €',
      steps: [`1. NPV = −I₀ + CF₁ ÷ 1,1 + CF₂ ÷ 1,1²`, `2. = −100 + ${A} + ${B} = ${-100 + A + B}`],
    };
  }

  if (kind === 'alq') {
    const al = pick([2, 3, 4]);
    const e = pick([40, 42, 44]);
    return {
      title: 'Arbeitslosenquote',
      q: `${al} Mio. Arbeitslose, ${e} Mio. Erwerbstätige. Wie hoch ist die Arbeitslosenquote in %?`,
      answer: (al / (e + al)) * 100, tol: 0.1, unit: '%',
      steps: [`1. ALQ = AL ÷ (Erwerbstätige + AL)`, `2. = ${al} ÷ ${e + al} = ${fmt((al / (e + al)) * 100)} %`],
    };
  }

  if (kind === 'eva') {
    const nopat = pick([60, 80, 100]);
    const noa = pick([800, 1000]);
    const wacc = pick([8, 10]);
    const ans = nopat - (wacc / 100) * noa;
    return {
      title: 'EVA',
      q: `NOPAT = ${nopat} Mio. €, NOA = ${noa} Mio. €, WACC = ${wacc} %. Wie hoch ist der EVA?`,
      answer: ans, tol: 0.05, unit: 'Mio. €',
      steps: [`EVA = NOPAT − WACC · NOA = ${nopat} − ${wacc / 100} · ${noa} = ${fmt(ans)} Mio. €`],
    };
  }

  const ebt = pick([20, 30, 50]);
  return {
    title: 'TOPSIM-Steuer',
    q: `EBT = ${ebt} MEUR, Steuer 40 %. Wie hoch ist der Periodenüberschuss PÜ?`,
    answer: ebt * 0.6, tol: 0.05, unit: 'MEUR',
    steps: [`PÜ = 60 % × EBT = 0,6 · ${ebt} = ${fmt(ebt * 0.6)} MEUR`],
  };
}

// ---------- Trainings-Komponenten ----------
function ChainOrder({ chain, onResult }) {
  const [pool, setPool] = useState(() => shuffle(chain.steps.map((s, i) => ({ sym: s.sym, title: s.title, i }))));
  const [picked, setPicked] = useState([]);
  const [wrong, setWrong] = useState(0);
  const [flash, setFlash] = useState(null);
  const done = picked.length === chain.steps.length;

  const choose = (item) => {
    if (done) return;
    if (item.i === picked.length) {
      const np = [...picked, item];
      setPicked(np);
      setPool((p) => p.filter((x) => x.i !== item.i));
      if (np.length === chain.steps.length) onResult(wrong === 0);
    } else {
      setWrong((w) => w + 1);
      setFlash(item.i);
      setTimeout(() => setFlash(null), 450);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">Kette ordnen</div>
        <h3 className="text-lg font-extrabold text-white">{chain.title}</h3>
        <p className="text-sm text-slate-400 mt-0.5">Tippe immer den nächsten Schritt an.</p>
      </div>
      <div className="rounded-2xl bg-[#090f1d] border border-sky-400/25 p-4 min-h-[76px] flex flex-wrap items-center gap-2">
        {picked.length === 0 && <span className="text-sm text-slate-500">Tippe unten auf Schritt 1 …</span>}
        {picked.map((p, k) => (
          <React.Fragment key={p.i}>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 font-mono text-xs font-bold">
              {k + 1}. {p.sym}
            </span>
            {k < chain.steps.length - 1 && <ArrowRight className="w-4 h-4 text-sky-400" />}
          </React.Fragment>
        ))}
      </div>
      {!done && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {pool.map((p) => (
            <button
              key={p.i}
              type="button"
              onClick={() => choose(p)}
              className={`text-left px-3.5 py-2.5 rounded-xl border cursor-pointer transition ${
                flash === p.i
                  ? 'bg-rose-500/25 border-rose-400 text-rose-100'
                  : 'bg-slate-900/90 border-white/15 hover:bg-sky-500/15 hover:border-sky-400/60'
              }`}
            >
              <div className="font-mono text-xs font-extrabold text-white">{p.sym}</div>
              <div className="text-xs text-slate-400 mt-0.5">{p.title}</div>
            </button>
          ))}
        </div>
      )}
      {done && (
        <div className={`rounded-xl p-3.5 text-sm font-bold ${wrong === 0 ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30' : 'bg-amber-500/15 text-amber-200 border border-amber-400/30'}`}>
          {wrong === 0 ? 'Perfekt – alle Schritte ohne Fehler!' : `Geschafft mit ${wrong} Fehlversuch(en).`}
        </div>
      )}
    </div>
  );
}

function ChainGap({ chain, allChains, onResult }) {
  const [state] = useState(() => {
    const gapIdx = 1 + Math.floor(Math.random() * (chain.steps.length - 1));
    const correct = chain.steps[gapIdx];
    const others = shuffle(allChains.filter((c) => c.id !== chain.id).flatMap((c) => c.steps).filter((s) => s.sym !== correct.sym));
    const opts = shuffle([correct, ...others.slice(0, 3)]);
    return { gapIdx, correct, opts };
  });
  const [sel, setSel] = useState(null);

  const choose = (o) => {
    if (sel !== null) return;
    setSel(o.sym);
    onResult(o.sym === state.correct.sym);
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">Lücke füllen</div>
        <h3 className="text-lg font-extrabold text-white">{chain.title}</h3>
      </div>
      <div className="rounded-2xl bg-[#090f1d] border border-sky-400/25 p-4 flex flex-wrap items-center gap-2 font-mono text-xs">
        {chain.steps.map((s, k) => (
          <React.Fragment key={k}>
            {k === state.gapIdx ? (
              <span className={`px-3 py-1.5 rounded-xl border-2 border-dashed font-bold ${sel === null ? 'border-amber-400 text-amber-300' : sel === state.correct.sym ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100' : 'border-rose-400 bg-rose-500/20 text-rose-100'}`}>
                {sel === null ? '???' : state.correct.sym}
              </span>
            ) : (
              <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/15 text-slate-100 font-bold">{s.sym}</span>
            )}
            {k < chain.steps.length - 1 && <ArrowRight className="w-4 h-4 text-sky-400" />}
          </React.Fragment>
        ))}
      </div>
      <div className="grid gap-2.5">
        {state.opts.map((o) => {
          const isRight = sel !== null && o.sym === state.correct.sym;
          const isWrong = sel === o.sym && o.sym !== state.correct.sym;
          return (
            <button
              key={o.sym}
              type="button"
              onClick={() => choose(o)}
              disabled={sel !== null}
              className={`text-left px-3.5 py-2.5 rounded-xl border cursor-pointer transition ${
                isRight ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                : isWrong ? 'bg-rose-500/25 border-rose-400 text-rose-100'
                : 'bg-slate-900/90 border-white/15 text-slate-100 hover:bg-sky-500/15 hover:border-sky-400/60'
              }`}
            >
              <div className="font-mono text-xs font-extrabold">{o.sym}</div>
              <div className="text-xs opacity-75 mt-0.5">{o.title}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CalcTask({ task, onResult }) {
  const [val, setVal] = useState('');
  const [res, setRes] = useState(null);
  const [showSteps, setShowSteps] = useState(false);

  const check = () => {
    const raw = String(val).trim();
    const guess = parseFloat(raw.includes(',') ? raw.replace(/\./g, '').replace(',', '.') : raw);
    if (Number.isNaN(guess)) return;
    const ok = Math.abs(guess - task.answer) <= task.tol;
    setRes(ok ? 'ok' : 'bad');
    setShowSteps(true);
    onResult(ok);
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">{task.title}</div>
        <p className="text-base text-white leading-relaxed">{task.q}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && res === null) check(); }}
          disabled={res !== null}
          inputMode="decimal"
          placeholder="Zahl eingeben"
          className="w-44 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/20 text-white font-mono text-sm outline-none focus:border-sky-400"
        />
        {task.unit && <span className="text-sm text-slate-400">{task.unit}</span>}
        {res === null && (
          <button type="button" onClick={check} className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-sm cursor-pointer">
            Prüfen
          </button>
        )}
        {res === null && (
          <button type="button" onClick={() => setShowSteps((s) => !s)} className="px-3.5 py-2.5 rounded-xl bg-white/[0.07] border border-white/15 text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
            <Eye className="w-3.5 h-3.5" /> Lösungsweg
          </button>
        )}
      </div>
      {res && (
        <div className={`rounded-xl p-3.5 text-sm font-bold ${res === 'ok' ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30' : 'bg-rose-500/15 text-rose-200 border border-rose-400/30'}`}>
          {res === 'ok' ? 'Richtig!' : `Nicht ganz – richtig wäre: ${fmt(task.answer)} ${task.unit || ''}`}
        </div>
      )}
      {showSteps && (
        <ol className="rounded-2xl bg-[#090f1d] border border-emerald-400/30 p-4 space-y-2 text-xs font-mono text-slate-200">
          {task.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      )}
    </div>
  );
}

// ---------- Hauptkomponente (Ruhiges 1-Schritt-nach-dem-anderen Design) ----------
export default function ChainFormulaTrainer({ onAwardXp }) {
  // 3 klare Haupt-Tabs — niemals durcheinander!
  const [section, setSection] = useState('chains'); // chains | formulas | practice

  // Tab 1: Wirkungsketten Schritt für Schritt
  const [chainGroup, setChainGroup] = useState('Alle');
  const [chainIdx, setChainIdx] = useState(0);
  const [chainStep, setChainStep] = useState(0);
  const [showAllChainSteps, setShowAllChainSteps] = useState(false);
  const { ids: doneChains, toggle: toggleChainDone } = useProgressList('trainer_chains_done');
  const { ids: doneFormulas, toggle: toggleFormulaDone } = useProgressList('trainer_formulas_done');

  // Tab 2: Formeln Schritt für Schritt
  const [formulaSub, setFormulaSub] = useState('ALL');
  const [formulaIdx, setFormulaIdx] = useState(0);
  const [formulaStep, setFormulaStep] = useState(0); // 0: Wofür, 1: Buchstaben, 2: Beispiel, 3: Falle
  const [showAllFormulaSteps, setShowAllFormulaSteps] = useState(false);

  // Tab 3: Üben
  const [practiceMode, setPracticeMode] = useState('order'); // order | gap | calc
  const [pinnedChain, setPinnedChain] = useState(null);
  const [round, setRound] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });

  const chainGroups = ['Alle', 'Marktversagen', 'Konjunktur & Inflation', 'Keynes vs. Neoklassik', 'IS-LM & Multiplikator', 'AS-AD & Geldpolitik'];
  const filteredChains = useMemo(
    () => (chainGroup === 'Alle' ? STEP_BY_STEP_CHAINS : STEP_BY_STEP_CHAINS.filter((c) => c.group === chainGroup)),
    [chainGroup]
  );
  const activeChain = filteredChains[Math.min(chainIdx, filteredChains.length - 1)] || STEP_BY_STEP_CHAINS[0];
  const curChainStepObj = activeChain.steps[Math.min(chainStep, activeChain.steps.length - 1)];

  const filteredFormulas = useMemo(
    () => FORMULAS.filter((f) => f.equation && (formulaSub === 'ALL' || f.subject === formulaSub)),
    [formulaSub]
  );
  const activeFormula = filteredFormulas[Math.min(formulaIdx, filteredFormulas.length - 1)] || FORMULAS[0];

  const practiceItem = useMemo(() => {
    if (practiceMode === 'calc') return genTask();
    return pinnedChain || pick(STEP_BY_STEP_CHAINS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [practiceMode, round, pinnedChain]);

  const selectChain = (nextIdx) => {
    const wrapped = (nextIdx + filteredChains.length) % filteredChains.length;
    setChainIdx(wrapped);
    setChainStep(0);
  };

  const selectFormula = (nextIdx) => {
    const wrapped = (nextIdx + filteredFormulas.length) % filteredFormulas.length;
    setFormulaIdx(wrapped);
    setFormulaStep(0);
  };

  const handlePracticeResult = (ok) => {
    setAnswered(true);
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1, streak: ok ? s.streak + 1 : 0 }));
    if (ok && onAwardXp) onAwardXp(10);
  };

  const startPracticeForChain = (chain) => {
    setPinnedChain(chain);
    setPracticeMode('order');
    setAnswered(false);
    setRound((r) => r + 1);
    setSection('practice');
  };

  const tabBtn = (active) =>
    `flex-1 sm:flex-none px-4 py-2.5 rounded-2xl text-sm font-extrabold transition cursor-pointer inline-flex items-center justify-center gap-2 ${
      active ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/25' : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
    }`;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24">
      {/* Ruhiger, klarer Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ketten- &amp; Formel-Trainer
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Immer nur <strong className="text-slate-200">ein Thema</strong> und <strong className="text-slate-200">ein Schritt</strong> auf einmal – ganz ohne Textwand.
          </p>
        </div>

        {/* 3 klare Haupt-Tabs */}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setSection('chains')} className={tabBtn(section === 'chains')}>
            <Link2 className="w-4 h-4" /> 1. Wirkungsketten ({STEP_BY_STEP_CHAINS.length})
          </button>
          <button type="button" onClick={() => setSection('formulas')} className={tabBtn(section === 'formulas')}>
            <Calculator className="w-4 h-4" /> 2. Formeln ({FORMULAS.filter((f) => f.equation).length})
          </button>
          <button type="button" onClick={() => { setPinnedChain(null); setSection('practice'); }} className={tabBtn(section === 'practice')}>
            <Play className="w-4 h-4" /> 3. Üben &amp; Rechnen
          </button>
        </div>

        {/* Gespeicherte Progress-Bar */}
        <ProgressBar
          done={doneChains.length + doneFormulas.length}
          total={STEP_BY_STEP_CHAINS.length + FORMULAS.filter((f) => f.equation).length}
          label="Ketten- & Formel-Fortschritt (dauerhaft gespeichert)"
          color="#38bdf8"
        />
      </div>

      {/* ===================== TAB 1: WIRKUNGSKETTEN (SCHRITT FÜR SCHRITT) ===================== */}
      {section === 'chains' && (
        <div className="space-y-5">
          {/* Themen-Filter (kompakt) */}
          <div className="flex flex-wrap gap-1.5">
            {chainGroups.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => { setChainGroup(g); setChainIdx(0); setChainStep(0); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  chainGroup === g ? 'bg-sky-500/25 text-sky-200 border border-sky-400/50' : 'bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Ruhige Themen-Auswahl (Vor / Dropdown / Weiter) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectChain(chainIdx - 1)}
              className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 cursor-pointer"
              title="Vorherige Kette"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <select
              value={Math.min(chainIdx, filteredChains.length - 1)}
              onChange={(e) => selectChain(Number(e.target.value))}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0d1424] border border-white/15 text-sm font-bold text-white outline-none focus:border-sky-400 cursor-pointer"
            >
              {filteredChains.map((c, idx) => (
                <option key={c.id} value={idx}>
                  {idx + 1} / {filteredChains.length} — {c.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => selectChain(chainIdx + 1)}
              className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 cursor-pointer"
              title="Nächste Kette"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* EINE große, ruhige Fokus-Karte */}
          <section className="rounded-3xl bg-[#0d1424] border border-white/10 p-6 sm:p-7 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-2">
                  WP · {activeChain.group}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">{activeChain.title}</h2>
                <p className="text-sm text-slate-400 mt-1">{activeChain.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleChainDone(activeChain.id)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                    doneChains.includes(activeChain.id)
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-white/[0.06] hover:bg-emerald-500/20 border-white/15 text-slate-200'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {doneChains.includes(activeChain.id) ? 'Sitzt ✓' : 'Als verstanden abhaken'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAllChainSteps((v) => !v)}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <List className="w-3.5 h-3.5" />
                  {showAllChainSteps ? 'Einzeln (Schritt für Schritt)' : 'Alle Schritte zeigen'}
                </button>
              </div>
            </div>

            {/* Kompakte Pfeilkette oben als Fortschrittsleiste */}
            <div className="rounded-2xl bg-[#090f1d] border border-slate-700/70 p-4 flex flex-wrap items-center gap-2">
              {activeChain.steps.map((st, idx) => {
                const isCurrent = !showAllChainSteps && idx === chainStep;
                const isPast = showAllChainSteps || idx < chainStep;
                return (
                  <React.Fragment key={idx}>
                    <button
                      type="button"
                      onClick={() => { setShowAllChainSteps(false); setChainStep(idx); }}
                      className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition cursor-pointer ${
                        isCurrent
                          ? 'bg-sky-500 text-slate-950 border-sky-300 shadow-md shadow-sky-500/30 scale-[1.03]'
                          : isPast
                          ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35 hover:bg-emerald-500/25'
                          : 'bg-slate-900/70 text-slate-500 border-white/10 hover:text-slate-300'
                      }`}
                    >
                      {idx + 1}. {st.sym}
                    </button>
                    {idx < activeChain.steps.length - 1 && (
                      <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isPast ? 'text-emerald-400' : 'text-slate-600'}`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Fokus-Ansicht: GENAU EIN SCHRITT erklärt */}
            {!showAllChainSteps ? (
              <div className="space-y-5">
                <div className="rounded-2xl bg-sky-500/[0.08] border border-sky-400/35 p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-sky-300">
                    <span>Schritt {chainStep + 1} von {activeChain.steps.length}</span>
                    <span className="font-mono px-2.5 py-0.5 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-100">
                      {curChainStepObj.sym}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white leading-snug">
                    {curChainStepObj.title}
                  </h3>
                  <p className="text-base text-slate-200 leading-relaxed">
                    {curChainStepObj.text}
                  </p>
                  {curChainStepObj.parts?.length > 0 && (
                    <div className="pt-3 border-t border-sky-400/20 space-y-2">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-300">
                        Was bedeuten die Abkürzungen in diesem Schritt?
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {curChainStepObj.parts.map((pt, pi) => (
                          <div
                            key={pi}
                            className="rounded-xl bg-slate-950/80 border border-violet-400/25 px-3 py-2 flex items-baseline gap-2.5 text-sm"
                          >
                            <span className="shrink-0 font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-violet-500/20 text-violet-200 border border-violet-400/35">
                              {pt.s}
                            </span>
                            <span className="text-slate-200 leading-snug">{pt.m}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Große, ruhige Weiter / Zurück Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setChainStep((s) => Math.max(0, s - 1))}
                    disabled={chainStep === 0}
                    className="px-4 py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-35 border border-white/15 text-sm font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-4 h-4" /> Schritt zurück
                  </button>

                  {chainStep < activeChain.steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setChainStep((s) => s + 1)}
                      className="px-6 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 shadow-lg shadow-sky-500/25 cursor-pointer"
                    >
                      Nächster Schritt ({chainStep + 2}/{activeChain.steps.length}) <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => startPracticeForChain(activeChain)}
                        className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-4 h-4" /> Diese Kette jetzt üben
                      </button>
                      <button
                        type="button"
                        onClick={() => selectChain(chainIdx + 1)}
                        className="px-4 py-2.5 rounded-2xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        Nächste Kette <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Merksatz erst am Ende (kein Ballast während der Schritte!) */}
                {chainStep === activeChain.steps.length - 1 && activeChain.trap && (
                  <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-4 flex items-start gap-2.5 text-sm text-amber-100 leading-relaxed">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-amber-300">Merksatz:</strong> {activeChain.trap}</span>
                  </div>
                )}
              </div>
            ) : (
              /* Übersicht: Alle Schritte sauber untereinander */
              <div className="space-y-3">
                {activeChain.steps.map((st, idx) => (
                  <div key={idx} className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex items-start gap-3.5">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 font-extrabold text-xs flex items-center justify-center mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-slate-950 border border-sky-400/35 text-sky-200">
                          {st.sym}
                        </span>
                        <span className="text-sm font-extrabold text-white">{st.title}</span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{st.text}</p>
                      {st.parts?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1.5">
                          {st.parts.map((pt, pi) => (
                            <span key={pi} className="inline-flex items-baseline gap-1.5 rounded-lg bg-slate-950/80 border border-violet-400/25 px-2 py-1 text-xs">
                              <span className="font-mono font-extrabold text-violet-300">{pt.s}</span>
                              <span className="text-slate-300">= {pt.m}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {activeChain.trap && (
                  <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-4 flex items-start gap-2.5 text-sm text-amber-100">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-amber-300">Merksatz:</strong> {activeChain.trap}</span>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ===================== TAB 2: FORMELN (SCHRITT FÜR SCHRITT) ===================== */}
      {section === 'formulas' && (
        <div className="space-y-5">
          {/* Fach-Filter */}
          <div className="flex flex-wrap gap-1.5">
            {['ALL', 'WP', 'IUF', 'PRM', 'UPS'].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => { setFormulaSub(sub); setFormulaIdx(0); setFormulaStep(0); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  formulaSub === sub ? 'bg-sky-500/25 text-sky-200 border border-sky-400/50' : 'bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white'
                }`}
              >
                {sub === 'ALL' ? 'Alle Fächer' : sub}
              </button>
            ))}
          </div>

          {/* Ruhige Formel-Auswahl */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectFormula(formulaIdx - 1)}
              className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <select
              value={Math.min(formulaIdx, filteredFormulas.length - 1)}
              onChange={(e) => selectFormula(Number(e.target.value))}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0d1424] border border-white/15 text-sm font-bold text-white outline-none focus:border-sky-400 cursor-pointer"
            >
              {filteredFormulas.map((f, idx) => (
                <option key={f.id} value={idx}>
                  {idx + 1} / {filteredFormulas.length} — [{f.subject}] {f.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => selectFormula(formulaIdx + 1)}
              className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* EINE große, ruhige Formel-Karte */}
          <section className="rounded-3xl bg-[#0d1424] border border-white/10 p-6 sm:p-7 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-2">
                  {activeFormula.subject} · Formel
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">{activeFormula.title}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleFormulaDone(activeFormula.id)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                    doneFormulas.includes(activeFormula.id)
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-white/[0.06] hover:bg-emerald-500/20 border-white/15 text-slate-200'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {doneFormulas.includes(activeFormula.id) ? 'Sitzt ✓' : 'Als verstanden abhaken'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAllFormulaSteps((v) => !v)}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <List className="w-3.5 h-3.5" />
                  {showAllFormulaSteps ? 'Einzeln (4 Schritte)' : 'Alle 4 Schritte zeigen'}
                </button>
              </div>
            </div>

            {/* Formel groß & glasklar */}
            <div className="rounded-2xl bg-[#090f1d] border border-emerald-400/30 p-5 text-center">
              <div className="font-mono text-base sm:text-lg font-extrabold text-emerald-200 break-words leading-relaxed">
                {activeFormula.equation}
              </div>
            </div>

            {/* 4-Schritt-Leiste */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['1. Wofür?', '2. Buchstaben', '3. Beispiel', '4. Klausur-Falle'].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => { setShowAllFormulaSteps(false); setFormulaStep(idx); }}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    !showAllFormulaSteps && formulaStep === idx
                      ? 'bg-sky-500 text-slate-950 border-sky-300'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.09]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Schritt-Inhalt */}
            {!showAllFormulaSteps ? (
              <div className="space-y-5">
                {formulaStep === 0 && (
                  <div className="rounded-2xl bg-sky-500/[0.08] border border-sky-400/30 p-6 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-sky-300">Schritt 1 — Wofür brauchst du sie?</div>
                    <p className="text-base text-slate-100 leading-relaxed">{activeFormula.purpose}</p>
                  </div>
                )}

                {formulaStep === 1 && (
                  <div className="rounded-2xl bg-violet-500/[0.08] border border-violet-400/30 p-6 space-y-3">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-violet-300">Schritt 2 — Jeder Buchstabe einzeln</div>
                    <div className="space-y-2.5">
                      {(activeFormula.variables || []).map((v) => (
                        <div key={v.sym} className="rounded-xl bg-slate-950/80 border border-violet-400/25 p-3">
                          <span className="font-mono text-sm font-extrabold text-violet-300 mr-2">{v.sym}</span>
                          <span className="text-sm font-bold text-white">{v.name}</span>
                          <p className="text-sm text-slate-300 mt-1">{v.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {formulaStep === 2 && (
                  <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/30 p-6 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">Schritt 3 — Rechenbeispiel mit Zahlen</div>
                    <p className="text-base text-slate-100 leading-relaxed">{activeFormula.example}</p>
                  </div>
                )}

                {formulaStep === 3 && (
                  <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-6 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">Schritt 4 — Häufigste Klausur-Falle</div>
                    <p className="text-base text-amber-50 leading-relaxed">{activeFormula.trap}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setFormulaStep((s) => Math.max(0, s - 1))}
                    disabled={formulaStep === 0}
                    className="px-4 py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-35 border border-white/15 text-sm font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-4 h-4" /> Zurück
                  </button>
                  {formulaStep < 3 ? (
                    <button
                      type="button"
                      onClick={() => setFormulaStep((s) => s + 1)}
                      className="px-6 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                    >
                      Nächster Schritt ({formulaStep + 2}/4) <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => selectFormula(formulaIdx + 1)}
                      className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      Nächste Formel <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-sm">
                <div className="rounded-2xl bg-sky-500/[0.07] border border-sky-400/25 p-4">
                  <div className="text-xs font-extrabold text-sky-300 mb-1">1. Wofür?</div>
                  <p className="text-slate-200 leading-relaxed">{activeFormula.purpose}</p>
                </div>
                <div className="rounded-2xl bg-violet-500/[0.07] border border-violet-400/25 p-4 space-y-1.5">
                  <div className="text-xs font-extrabold text-violet-300 mb-1">2. Buchstaben</div>
                  {(activeFormula.variables || []).map((v) => (
                    <div key={v.sym} className="text-slate-200">
                      <span className="font-mono font-bold text-violet-300 mr-1.5">{v.sym}</span>= <strong>{v.name}:</strong> {v.desc}
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl bg-emerald-500/[0.07] border border-emerald-400/25 p-4">
                  <div className="text-xs font-extrabold text-emerald-300 mb-1">3. Beispiel</div>
                  <p className="text-slate-200 leading-relaxed">{activeFormula.example}</p>
                </div>
                <div className="rounded-2xl bg-amber-500/[0.07] border border-amber-400/25 p-4">
                  <div className="text-xs font-extrabold text-amber-300 mb-1">4. Klausur-Falle</div>
                  <p className="text-amber-100 leading-relaxed">{activeFormula.trap}</p>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ===================== TAB 3: ÜBEN & RECHNEN ===================== */}
      {section === 'practice' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'order', label: 'Kette ordnen' },
                { id: 'gap', label: 'Lücke füllen' },
                { id: 'calc', label: 'Rechenaufgabe' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => { setPracticeMode(m.id); setPinnedChain(null); setAnswered(false); setRound((r) => r + 1); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    practiceMode === m.id ? 'bg-sky-500 text-slate-950 border-sky-300' : 'bg-white/[0.05] text-slate-300 border-white/15 hover:bg-white/[0.12]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-bold inline-flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" /> {score.right} / {score.total}
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-orange-500/15 border border-orange-400/30 text-orange-200 font-bold inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> Serie {score.streak}
              </span>
            </div>
          </div>

          <section className="rounded-3xl bg-[#0d1424] border border-white/10 p-6 shadow-2xl" key={`${practiceMode}-${round}`}>
            {practiceMode === 'order' && <ChainOrder chain={practiceItem} onResult={handlePracticeResult} />}
            {practiceMode === 'gap' && <ChainGap chain={practiceItem} allChains={STEP_BY_STEP_CHAINS} onResult={handlePracticeResult} />}
            {practiceMode === 'calc' && <CalcTask task={practiceItem} onResult={handlePracticeResult} />}
          </section>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => { setPinnedChain(null); setAnswered(false); setRound((r) => r + 1); }}
              className={`px-5 py-2.5 rounded-2xl font-extrabold text-sm inline-flex items-center gap-1.5 cursor-pointer ${
                answered ? 'bg-sky-500 text-slate-950 hover:bg-sky-400' : 'bg-white/[0.07] text-slate-200 border border-white/15 hover:bg-white/[0.12]'
              }`}
            >
              {answered ? <>Nächste Aufgabe <ArrowRight className="w-4 h-4" /></> : <><Shuffle className="w-4 h-4" /> Überspringen</>}
            </button>
            <button
              type="button"
              onClick={() => setScore({ right: 0, total: 0, streak: 0 })}
              className="px-3 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-slate-400 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Zähler zurücksetzen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
