import React, { useMemo, useState } from 'react';
import { Link2, Calculator, Shuffle, RotateCcw, Check, X, Eye, ArrowRight, Trophy, Flame } from 'lucide-react';
import { GRAPH_GUIDES } from '../data/graphGuides';
import { FORMULAS } from '../data/glossary';

/**
 * Wirkungsketten- & Formel-Trainer
 *  - Wirkungsketten: Pfeilketten (↑ ↓ ⇒) in die richtige Reihenfolge bringen oder Lücke füllen
 *  - Formeln: Rechenaufgaben mit zufälligen Zahlen (Auto-Check + Lösungsweg) & Selbsttest aus dem Kopf
 */

const CHAIN_TITLES = {
  'wp-pigou': 'Negative Externalität & Pigou-Steuer',
  'wp-pigou-pos': 'Positive Externalität & Pigou-Subvention',
  'wp-am-keyn': 'Keynesianischer Arbeitsmarkt',
  'wp-traps': 'Liquiditäts- & Investitionsfalle',
  'wp-ezb-korridor': 'EZB-Zinskorridor',
  'wp-geldschoepfung': 'Geldschöpfung & Multiplikator',
  'wp-phillips': 'Phillips-Kurve',
  'wp-islm': 'IS-LM: Fiskal- & Geldpolitik',
  'wp-asad': 'AS-AD / Stagflation',
  'wp-ea-45': 'Einnahmen-Ausgaben-Modell',
  'wp-is-ableitung': 'Herleitung IS-Kurve',
  'wp-lm-ableitung': 'Herleitung LM-Kurve',
  'wp-ad-herleitung': 'Herleitung AD-Kurve',
  'wp-keynes-gesamtsystem': 'Keynes-Gesamtsystem',
  'wp-konjunktur': 'Konjunkturzyklus',
  'wp-neoklassik-keynes': 'Neoklassik vs. Keynes',
  'wp-neoklassik-gleichgewicht': 'Neoklassisches Gleichgewicht',
  'wp-islm-quadranten': 'IS-LM Quadranten',
  'wp-islm-politik-alle': 'IS-LM Politik-Shifts',
  'wp-laffer-lorenz': 'Laffer- & Lorenz-Kurve',
  'wp-arbeitslosigkeit-typen': 'Arten der Arbeitslosigkeit',
};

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

// ---------- Ketten aus graphGuides.shortChain parsen ----------
function buildChains() {
  const out = [];
  for (const [id, g] of Object.entries(GRAPH_GUIDES)) {
    if (!g.shortChain) continue;
    const branches = g.shortChain.split(/\s+\|\|?\s+/);
    branches.forEach((br, bi) => {
      const steps = br.split('⇒').map((s) => s.trim()).filter(Boolean);
      if (steps.length >= 3) {
        out.push({
          key: `${id}#${bi}`,
          title: CHAIN_TITLES[id] || id,
          steps,
        });
      }
    });
  }
  return out;
}

// ---------- Rechenaufgaben ----------
function genTask() {
  const kind = pick(['pigou', 'pigou', 'pigoupos', 'mult', 'real', 'geld', 'infl', 'evm', 'npv', 'alq', 'eva', 'pue']);

  if (kind === 'pigou') {
    const c = pick([10, 20, 30]);
    const e = pick([10, 20, 30]);
    const a = 100;
    const xM = (a - c) / 2;
    const xS = (a - c - e) / 2;
    const ask = pick(['xs', 't', 'T', 'wlv']);
    const base = `Negative Externalität: Nachfrage GN = ${a} − x · private Grenzkosten GK = ${c} + x · externe Grenzkosten EGK = ${e}.`;
    const steps = [
      `Marktgleichgewicht: GK = GN ⇒ ${c} + x = ${a} − x ⇒ x_M = ${xM}`,
      `SGK = GK + EGK = ${c + e} + x`,
      `Optimum: SGK = GN ⇒ ${c + e} + x = ${a} − x ⇒ x* = ${xS}`,
      `Pigou-Steuer t* = EGK = ${e} €/Stück`,
      `Aufkommen T = t* · x* = ${e} · ${xS} = ${e * xS} · WLV = ½ · (${xM} − ${xS}) · ${e} = ${((xM - xS) * e) / 2}`,
    ];
    if (ask === 'xs') return { title: 'Pigou-Steuer', q: `${base} Wie hoch ist die optimale Menge x*?`, answer: xS, tol: 0.01, unit: 'Stück', steps };
    if (ask === 't') return { title: 'Pigou-Steuer', q: `${base} Wie hoch ist die optimale Pigou-Steuer t* pro Stück?`, answer: e, tol: 0.01, unit: '€', steps };
    if (ask === 'T') return { title: 'Pigou-Steuer', q: `${base} Wie hoch ist das Steueraufkommen T = t*·x*?`, answer: e * xS, tol: 0.01, unit: '€', steps };
    return { title: 'Pigou-Steuer', q: `${base} Wie groß ist der Wohlfahrtsverlust WLV ohne Steuer?`, answer: ((xM - xS) * e) / 2, tol: 0.01, unit: '€', steps };
  }

  if (kind === 'pigoupos') {
    const c = pick([10, 20, 30]);
    const e = pick([10, 20, 30]);
    const a = 100;
    const xM = (a - c) / 2;
    const xS = (a - c + e) / 2;
    const ask = pick(['xs', 'S', 'wlv']);
    const base = `Positiver externer Effekt: private Nachfrage GN = ${a} − x · Angebot GK = ${c} + x · externer Grenznutzen EGN = ${e}.`;
    const steps = [
      `Marktgleichgewicht: GK = GN ⇒ ${c} + x = ${a} − x ⇒ x_M = ${xM}`,
      `SGN = GN + EGN = ${a + e} − x`,
      `Optimum: GK = SGN ⇒ ${c} + x = ${a + e} − x ⇒ x* = ${xS}`,
      `Subvention s* = EGN = ${e} €/Stück`,
      `Kosten S = s* · x* = ${e} · ${xS} = ${e * xS} · WLV = ½ · (${xS} − ${xM}) · ${e} = ${((xS - xM) * e) / 2}`,
    ];
    if (ask === 'xs') return { title: 'Pigou-Subvention', q: `${base} Wie hoch ist die optimale Menge x*?`, answer: xS, tol: 0.01, unit: 'Stück', steps };
    if (ask === 'S') return { title: 'Pigou-Subvention', q: `${base} Wie hoch sind die Subventionskosten S = s*·x*?`, answer: e * xS, tol: 0.01, unit: '€', steps };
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
        q: `Konsumquote c = ${fmt(c)}. Der Staat erhöht die Steuern um ΔT = ${dG} Mrd. €. Um wie viel ändert sich Y (in Mrd. €)?`,
        answer: ans, tol: 0.05, unit: 'Mrd. €',
        steps: [`Steuermultiplikator = −c ÷ (1 − c) = −${fmt(c)} ÷ ${fmt(1 - c)} = ${fmt(-c / (1 - c))}`, `ΔY = ${fmt(-c / (1 - c))} · ${dG} = ${fmt(ans)} Mrd. €`],
      };
    }
    const ans = dG / (1 - c);
    return {
      title: 'Staatsausgaben-Multiplikator',
      q: `Konsumquote c = ${fmt(c)}. Der Staat erhöht seine Ausgaben um ΔG = ${dG} Mrd. €. Um wie viel steigt Y (in Mrd. €)?`,
      answer: ans, tol: 0.05, unit: 'Mrd. €',
      steps: [`Multiplikator = 1 ÷ (1 − c) = 1 ÷ ${fmt(1 - c)} = ${fmt(1 / (1 - c))}`, `ΔY = ${fmt(1 / (1 - c))} · ${dG} = ${fmt(ans)} Mrd. €`],
    };
  }

  if (kind === 'real') {
    const nom = pick([1000, 1500, 2000]);
    const pi = pick([2, 3, 5, 7]);
    const t = pick([2, 3, 5]);
    const ans = nom / Math.pow(1 + pi / 100, t);
    return {
      title: 'Realwert',
      q: `Du erhältst in ${t} Jahren nominal ${nom} €. Die Inflation beträgt jährlich ${pi} %. Wie hoch ist der Realwert (auf 1 € genau)?`,
      answer: ans, tol: 1, unit: '€',
      steps: [`Realwert = Nominalwert ÷ (1 + π)^t`, `= ${nom} ÷ ${fmt(1 + pi / 100, 4)}^${t} = ${nom} ÷ ${fmt(Math.pow(1 + pi / 100, t), 4)} = ${fmt(ans)} €`],
    };
  }

  if (kind === 'geld') {
    const c = pick([0.1, 0.2]);
    const r = pick([0.05, 0.1, 0.25]);
    const den = c + r * (1 - c);
    const m = 1 / den;
    const ur = pick([1000, 1500, 2000]);
    const askDm = Math.random() < 0.5;
    if (askDm) {
      return {
        title: 'Geldschöpfungsmultiplikator',
        q: `Bargeldquote c = ${fmt(c)}, Mindestreservesatz r = ${fmt(r)}. Wie hoch ist der Multiplikator m (2 Nachkommastellen)?`,
        answer: m, tol: 0.02, unit: '',
        steps: [`m = 1 ÷ [c + r · (1 − c)]`, `= 1 ÷ [${fmt(c)} + ${fmt(r)} · ${fmt(1 - c)}] = 1 ÷ ${fmt(den, 4)} = ${fmt(m)}`],
      };
    }
    return {
      title: 'Geldmengenausweitung',
      q: `Überschussreserve ÜR = ${ur} €, c = ${fmt(c)}, r = ${fmt(r)}. Um wie viel kann die Geldmenge maximal wachsen (ΔM = m · ÜR, auf 10 € genau)?`,
      answer: m * ur, tol: 10, unit: '€',
      steps: [`m = 1 ÷ [${fmt(c)} + ${fmt(r)} · ${fmt(1 - c)}] = ${fmt(m)}`, `ΔM = m · ÜR = ${fmt(m)} · ${ur} = ${fmt(m * ur, 0)} €`],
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
      steps: [`π = (P₁ − P₀) ÷ P₀ = (${fmt(p1)} − ${p0}) ÷ ${p0} = ${fmt(pct / 100, 3)} = ${pct} %`, 'Immer durch den ALTEN Wert P₀ teilen!'],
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
    if (ask === 'cpi') return { title: 'EVM', q: `${base} Wie hoch ist der CPI (2 Nachkommastellen)?`, answer: cpi, tol: 0.01, unit: '', steps: [`CPI = EV ÷ AC = ${ev} ÷ ${ac} = ${fmt(cpi)}`, 'CPI < 1 ⇒ zu teuer'] };
    if (ask === 'spi') return { title: 'EVM', q: `${base} Wie hoch ist der SPI (2 Nachkommastellen)?`, answer: spi, tol: 0.01, unit: '', steps: [`SPI = EV ÷ PV = ${ev} ÷ ${pv} = ${fmt(spi)}`, 'SPI < 1 ⇒ im Verzug'] };
    return { title: 'EVM', q: `${base} Wie hoch sind die erwarteten Endkosten EAC (in k €, auf 1 genau)?`, answer: bac / cpi, tol: 1, unit: 'k €', steps: [`CPI = EV ÷ AC = ${fmt(cpi)}`, `EAC = BAC ÷ CPI = ${bac} ÷ ${fmt(cpi)} = ${fmt(bac / cpi)} k €`] };
  }

  if (kind === 'npv') {
    const A = pick([50, 60, 70]);
    const B = pick([50, 60, 70]);
    const cf1 = +(A * 1.1).toFixed(1);
    const cf2 = +(B * 1.21).toFixed(2);
    return {
      title: 'NPV (Kapitalwert)',
      q: `Investition I₀ = 100 (in t=0), Rückflüsse CF₁ = ${fmt(cf1)} und CF₂ = ${fmt(cf2)}, Zinssatz i = 10 %. Wie hoch ist der NPV (in k €, auf 0,1 genau)?`,
      answer: -100 + A + B, tol: 0.15, unit: 'k €',
      steps: [`NPV = −I₀ + CF₁ ÷ 1,1 + CF₂ ÷ 1,1²`, `= −100 + ${A} + ${B} = ${-100 + A + B}`, 'Investitionsjahr = t₀ (nicht abzinsen!)'],
    };
  }

  if (kind === 'alq') {
    const al = pick([2, 3, 4]);
    const e = pick([40, 42, 44]);
    return {
      title: 'Arbeitslosenquote',
      q: `${al} Mio. Arbeitslose, ${e} Mio. zivile Erwerbstätige. Wie hoch ist die Arbeitslosenquote in % (auf 0,1 genau)?`,
      answer: (al / (e + al)) * 100, tol: 0.1, unit: '%',
      steps: [`ALQ = AL ÷ (Erwerbstätige + AL) = ${al} ÷ ${e + al} = ${fmt((al / (e + al)) * 100)} %`, 'Nenner = Erwerbspersonen (Erwerbstätige PLUS Arbeitslose)!'],
    };
  }

  if (kind === 'eva') {
    const nopat = pick([60, 80, 100]);
    const noa = pick([800, 1000]);
    const wacc = pick([8, 10]);
    const ans = nopat - (wacc / 100) * noa;
    return {
      title: 'EVA',
      q: `NOPAT = ${nopat} Mio. €, NOA = ${noa} Mio. €, WACC = ${wacc} %. Wie hoch ist der EVA (in Mio. €)?`,
      answer: ans, tol: 0.05, unit: 'Mio. €',
      steps: [`EVA = NOPAT − WACC · NOA = ${nopat} − ${wacc / 100} · ${noa} = ${fmt(ans)} Mio. €`, ans < 0 ? 'EVA < 0 ⇒ Wertvernichtung trotz Gewinn!' : 'EVA > 0 ⇒ Wert geschaffen'],
    };
  }

  const ebt = pick([20, 30, 50]);
  return {
    title: 'TOPSIM-Steuer',
    q: `EBT = ${ebt} MEUR, Steuer 40 %. Wie hoch ist der Periodenüberschuss PÜ (in MEUR)?`,
    answer: ebt * 0.6, tol: 0.05, unit: 'MEUR',
    steps: [`Steuer = 0,4 · ${ebt} = ${fmt(ebt * 0.4)} · PÜ = ${ebt} − ${fmt(ebt * 0.4)} = ${fmt(ebt * 0.6)}`, 'PÜ steht auf der PASSIVSEITE im Eigenkapital!'],
  };
}

// ---------- UI-Bausteine ----------
function ScoreBar({ right, total, streak }) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-bold inline-flex items-center gap-1">
        <Trophy className="w-3.5 h-3.5" /> {right} / {total}
      </span>
      <span className="px-2.5 py-1 rounded-xl bg-orange-500/15 border border-orange-400/30 text-orange-200 font-bold inline-flex items-center gap-1">
        <Flame className="w-3.5 h-3.5" /> Serie {streak}
      </span>
    </div>
  );
}

// ---- Ketten ordnen ----
function ChainOrder({ chain, onResult }) {
  const [pool, setPool] = useState(() => shuffle(chain.steps.map((s, i) => ({ s, i }))));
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
    <div className="space-y-4">
      <p className="text-sm text-slate-300">
        Bringe die Pfeilkette <strong className="text-white">„{chain.title}“</strong> in die richtige Reihenfolge. Tippe immer das nächste Glied an.
      </p>
      <div className="rounded-2xl bg-slate-950/70 border border-sky-400/30 p-3 min-h-[64px] flex flex-wrap items-center gap-2 font-mono text-[12.5px]">
        {picked.length === 0 && <span className="text-slate-500">Hier entsteht deine Kette …</span>}
        {picked.map((p, k) => (
          <React.Fragment key={p.i}>
            <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 font-bold">{p.s}</span>
            {k < chain.steps.length - 1 && <ArrowRight className="w-4 h-4 text-sky-400" />}
          </React.Fragment>
        ))}
      </div>
      {!done && (
        <div className="flex flex-wrap gap-2">
          {pool.map((p) => (
            <button
              key={p.i}
              type="button"
              onClick={() => choose(p)}
              className={`px-3 py-1.5 rounded-xl border text-[12.5px] font-mono font-bold cursor-pointer transition ${
                flash === p.i
                  ? 'bg-rose-500/30 border-rose-400 text-rose-100 animate-pulse'
                  : 'bg-slate-900/80 border-white/15 text-slate-100 hover:bg-sky-500/20 hover:border-sky-400/60'
              }`}
            >
              {p.s}
            </button>
          ))}
        </div>
      )}
      <div className="text-xs text-slate-400">Fehlversuche: {wrong}</div>
      {done && (
        <div className={`rounded-xl p-3 text-sm font-bold ${wrong === 0 ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30' : 'bg-amber-500/15 text-amber-200 border border-amber-400/30'}`}>
          {wrong === 0 ? 'Perfekt, ohne Fehler! 🎯' : `Geschafft mit ${wrong} Fehlversuch(en). Beim nächsten Mal ohne!`}
        </div>
      )}
    </div>
  );
}

// ---- Lücke füllen ----
function ChainGap({ chain, allChains, onResult }) {
  const [state] = useState(() => {
    const gapIdx = 1 + Math.floor(Math.random() * (chain.steps.length - 1));
    const correct = chain.steps[gapIdx];
    const others = shuffle(allChains.filter((c) => c.key !== chain.key).flatMap((c) => c.steps).filter((s) => s !== correct));
    const opts = shuffle([correct, ...others.slice(0, 3)]);
    return { gapIdx, correct, opts };
  });
  const [sel, setSel] = useState(null);

  const choose = (o) => {
    if (sel !== null) return;
    setSel(o);
    onResult(o === state.correct);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-300">
        Welches Glied fehlt in <strong className="text-white">„{chain.title}“</strong>?
      </p>
      <div className="rounded-2xl bg-slate-950/70 border border-sky-400/30 p-3 flex flex-wrap items-center gap-2 font-mono text-[12.5px]">
        {chain.steps.map((s, k) => (
          <React.Fragment key={k}>
            {k === state.gapIdx ? (
              <span className={`px-2.5 py-1 rounded-xl border-2 border-dashed font-bold ${sel === null ? 'border-amber-400/70 text-amber-300' : sel === state.correct ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100' : 'border-rose-400 bg-rose-500/15 text-rose-100'}`}>
                {sel === null ? ' ??? ' : state.correct}
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-xl bg-slate-900/90 border border-white/15 text-slate-100 font-bold">{s}</span>
            )}
            {k < chain.steps.length - 1 && <ArrowRight className="w-4 h-4 text-sky-400" />}
          </React.Fragment>
        ))}
      </div>
      <div className="grid gap-2">
        {state.opts.map((o) => {
          const isRight = sel !== null && o === state.correct;
          const isWrong = sel === o && o !== state.correct;
          return (
            <button
              key={o}
              type="button"
              onClick={() => choose(o)}
              disabled={sel !== null}
              className={`text-left px-3 py-2 rounded-xl border text-[12.5px] font-mono font-bold cursor-pointer transition ${
                isRight ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                : isWrong ? 'bg-rose-500/25 border-rose-400 text-rose-100'
                : 'bg-slate-900/80 border-white/15 text-slate-100 hover:bg-sky-500/20 hover:border-sky-400/60'
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---- Rechenaufgabe ----
function CalcTask({ task, onResult }) {
  const [val, setVal] = useState('');
  const [res, setRes] = useState(null);
  const [showSteps, setShowSteps] = useState(false);

  const check = () => {
    const raw = String(val).trim();
    // Komma = Dezimaltrenner (Punkte = Tausender); ohne Komma gilt der Punkt als Dezimaltrenner
    const guess = parseFloat(raw.includes(',') ? raw.replace(/\./g, '').replace(',', '.') : raw);
    if (Number.isNaN(guess)) return;
    const ok = Math.abs(guess - task.answer) <= task.tol;
    setRes(ok ? 'ok' : 'bad');
    setShowSteps(true);
    onResult(ok);
  };

  return (
    <div className="space-y-4">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">{task.title}</div>
      <p className="text-sm text-slate-100 leading-relaxed">{task.q}</p>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && res === null) check(); }}
          disabled={res !== null}
          inputMode="decimal"
          placeholder="Deine Antwort"
          className="w-44 px-3 py-2 rounded-xl bg-slate-950 border border-white/20 text-white font-mono text-sm outline-none focus:border-sky-400"
        />
        {task.unit && <span className="text-sm text-slate-400">{task.unit}</span>}
        {res === null && (
          <button type="button" onClick={check} className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-sm cursor-pointer">
            Prüfen
          </button>
        )}
        {res === null && (
          <button type="button" onClick={() => setShowSteps((s) => !s)} className="px-3 py-2 rounded-xl bg-white/[0.07] border border-white/15 text-slate-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
            <Eye className="w-3.5 h-3.5" /> Lösungsweg
          </button>
        )}
      </div>
      {res && (
        <div className={`rounded-xl p-3 text-sm font-bold ${res === 'ok' ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30' : 'bg-rose-500/15 text-rose-200 border border-rose-400/30'}`}>
          {res === 'ok' ? 'Richtig! ✅' : `Nicht ganz. Richtig wäre: ${fmt(task.answer)} ${task.unit || ''}`}
        </div>
      )}
      {showSteps && (
        <ol className="rounded-xl bg-slate-950/80 border border-emerald-400/30 p-3 space-y-1 text-[12px] font-mono text-slate-200">
          {task.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      )}
    </div>
  );
}

// ---- Formel-Selbsttest ----
function FormulaSelf({ formula, onResult }) {
  const [shown, setShown] = useState(false);
  const [answered, setAnswered] = useState(false);
  const rate = (ok) => { setAnswered(true); onResult(ok); };

  return (
    <div className="space-y-4">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-300">{formula.subject} · Selbsttest</div>
      <p className="text-sm text-slate-100">
        Schreib die Formel zu <strong className="text-white">„{formula.title}“</strong> aus dem Kopf auf Papier. Dann aufdecken und ehrlich bewerten.
      </p>
      {!shown ? (
        <button type="button" onClick={() => setShown(true)} className="px-4 py-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-extrabold text-sm inline-flex items-center gap-1.5 cursor-pointer">
          <Eye className="w-4 h-4" /> Formel aufdecken
        </button>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-slate-950/90 border border-violet-400/40 p-3 font-mono text-[13px] font-bold text-violet-100 break-words">{formula.equation}</div>
          {formula.variables && (
            <ul className="text-[12px] text-slate-300 space-y-1">
              {formula.variables.map((v) => (
                <li key={v.sym}><span className="font-mono text-violet-300 mr-1.5">{v.sym}</span>= {v.name}</li>
              ))}
            </ul>
          )}
          {formula.trap && <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-2.5 text-[12px] text-amber-100">⚠️ {formula.trap}</div>}
          {!answered && (
            <div className="flex gap-2">
              <button type="button" onClick={() => rate(true)} className="px-4 py-2 rounded-xl bg-emerald-500/25 border border-emerald-400/50 text-emerald-100 font-extrabold text-sm inline-flex items-center gap-1 cursor-pointer"><Check className="w-4 h-4" /> Gewusst</button>
              <button type="button" onClick={() => rate(false)} className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-100 font-extrabold text-sm inline-flex items-center gap-1 cursor-pointer"><X className="w-4 h-4" /> Nochmal üben</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- Hauptkomponente ----------
export default function ChainFormulaTrainer({ onAwardXp }) {
  const chains = useMemo(buildChains, []);
  const [tab, setTab] = useState('chain'); // chain | formula
  const [mode, setMode] = useState('order'); // chain: order|gap · formula: calc|self
  const [subject, setSubject] = useState('ALL');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });
  const [answered, setAnswered] = useState(false);

  const formulaPool = useMemo(
    () => FORMULAS.filter((f) => f.equation && (subject === 'ALL' || f.subject === subject)),
    [subject]
  );

  const item = useMemo(() => {
    if (tab === 'chain') return pick(chains);
    if (mode === 'calc') return genTask();
    return pick(formulaPool.length ? formulaPool : FORMULAS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, mode, round, chains, formulaPool]);

  const handleResult = (ok) => {
    setAnswered(true);
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1, streak: ok ? s.streak + 1 : 0 }));
    if (ok && onAwardXp) onAwardXp(10);
  };
  const next = () => { setAnswered(false); setRound((r) => r + 1); };
  const switchTab = (t) => { setTab(t); setMode(t === 'chain' ? 'order' : 'calc'); setAnswered(false); setRound((r) => r + 1); };
  const switchMode = (m) => { setMode(m); setAnswered(false); setRound((r) => r + 1); };

  const pill = (active) => `px-3.5 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer transition ${active ? 'bg-sky-500 text-slate-950 border-sky-300' : 'bg-white/[0.06] text-slate-200 border-white/15 hover:bg-white/[0.12]'}`;

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-24">
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold text-white inline-flex items-center gap-2">
          <Link2 className="w-6 h-6 text-sky-400" /> Wirkungsketten- &amp; Formel-Trainer
        </h1>
        <p className="text-sm text-slate-400">Pfeilketten (↑ ↓ ⇒) sicher im Kopf haben und Rechenaufgaben mit Zufallszahlen üben.</p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button type="button" className={pill(tab === 'chain')} onClick={() => switchTab('chain')}><Link2 className="w-3.5 h-3.5 inline mr-1" />Wirkungsketten</button>
          <button type="button" className={pill(tab === 'formula')} onClick={() => switchTab('formula')}><Calculator className="w-3.5 h-3.5 inline mr-1" />Formeln</button>
        </div>
        <ScoreBar {...score} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tab === 'chain' ? (
          <>
            <button type="button" className={pill(mode === 'order')} onClick={() => switchMode('order')}>Ordnen</button>
            <button type="button" className={pill(mode === 'gap')} onClick={() => switchMode('gap')}>Lücke füllen</button>
          </>
        ) : (
          <>
            <button type="button" className={pill(mode === 'calc')} onClick={() => switchMode('calc')}>Rechnen</button>
            <button type="button" className={pill(mode === 'self')} onClick={() => switchMode('self')}>Selbsttest</button>
            {mode === 'self' && (
              <select
                value={subject}
                onChange={(e) => { setSubject(e.target.value); setRound((r) => r + 1); }}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-white/15 text-xs text-slate-200"
              >
                {['ALL', 'WP', 'IUF', 'PRM', 'UPS'].map((s) => <option key={s} value={s}>{s === 'ALL' ? 'Alle Fächer' : s}</option>)}
              </select>
            )}
          </>
        )}
      </div>

      <section className="rounded-3xl bg-white/[0.04] border border-white/10 p-5" key={`${tab}-${mode}-${round}`}>
        {tab === 'chain' && mode === 'order' && <ChainOrder chain={item} onResult={handleResult} />}
        {tab === 'chain' && mode === 'gap' && <ChainGap chain={item} allChains={chains} onResult={handleResult} />}
        {tab === 'formula' && mode === 'calc' && <CalcTask task={item} onResult={handleResult} />}
        {tab === 'formula' && mode === 'self' && <FormulaSelf formula={item} onResult={handleResult} />}
      </section>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={next}
          className={`px-5 py-2.5 rounded-2xl font-extrabold text-sm inline-flex items-center gap-1.5 cursor-pointer ${answered ? 'bg-sky-500 text-slate-950 hover:bg-sky-400' : 'bg-white/[0.07] text-slate-200 border border-white/15 hover:bg-white/[0.12]'}`}
        >
          {answered ? <>Weiter <ArrowRight className="w-4 h-4" /></> : <><Shuffle className="w-4 h-4" /> Überspringen</>}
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
  );
}
