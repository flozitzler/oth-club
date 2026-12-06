import React, { useMemo, useState } from 'react';
import {
  Link2, Calculator, Shuffle, RotateCcw, Check, X, Eye, ArrowRight,
  Trophy, Flame, Layers, Filter, HelpCircle, Lightbulb, AlertTriangle,
  Printer, ChevronDown, ChevronUp, Play
} from 'lucide-react';
import { GRAPH_GUIDES } from '../data/graphGuides';
import { FORMULAS } from '../data/glossary';

/**
 * Wirkungsketten- & Formel-Master-Blatt + Interaktiver Trainer
 *  - Standardansicht: 1:1 im Design des Graphen-Master-Blatts (2-spaltiges Grid,
 *    Whiteboard-Box mit Pfeilkette / Formel, interaktive ?-Begriffs-Chips,
 *    „Einfach erklärt“, Rechenbeispiele, Klausur-Fallen, Fach-Filter & DIN-A4 Druck).
 *  - Trainingsmodus: Ketten ordnen, Lücke füllen, Rechenaufgaben mit Zufallszahlen & Selbsttest.
 */

const SUBJECT_ACCENT = {
  WP: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  IUF: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  PRM: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  CC: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  UPS: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
};

const PART_STYLES = {
  result: 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200',
  accent: 'bg-sky-500/20 border-sky-400/45 text-sky-200',
  highlight: 'bg-amber-500/20 border-amber-400/45 text-amber-200',
  var: 'bg-slate-800/90 border-white/15 text-slate-100',
  op: 'bg-transparent border-transparent text-slate-400 px-1',
};

const CHAIN_TITLES = {
  'wp-pigou': 'Negative Externalität & Pigou-Steuer',
  'wp-pigou-pos': 'Positiver externer Effekt & Pigou-Subvention',
  'wp-am-keyn': 'Keynesianischer Arbeitsmarkt (Güternachfrage-Knick)',
  'wp-traps': 'Liquiditäts- & Investitionsfalle',
  'wp-ezb-korridor': 'EZB-Interbankenmarkt & Zinskorridor',
  'wp-geldschoepfung': 'Geldschöpfung, Mindestreserve & Multiplikator',
  'wp-phillips': 'Phillips-Kurve (Kurz- vs. Langfristig)',
  'wp-islm': 'IS-LM-Modell (Fiskal- vs. Geldpolitik)',
  'wp-asad': 'AS-AD-Modell (Angebotsschock & Stagflation)',
  'wp-ea-45': 'Einnahmen-Ausgaben-Modell (45°-Linie & Haavelmo)',
  'wp-is-ableitung': 'Ableitung der IS-Kurve',
  'wp-lm-ableitung': 'Ableitung der LM-Kurve',
  'wp-ad-herleitung': 'Herleitung der AD-Kurve aus IS-LM',
  'wp-keynes-gesamtsystem': '4-Quadranten-Gesamtsystem (Keynes)',
  'wp-konjunktur': 'Konjunkturzyklus & Indikatoren',
  'wp-neoklassik-keynes': 'Neoklassik vs. Keynesianismus',
  'wp-neoklassik-gleichgewicht': 'Neoklassisches Gleichgewicht (3 Märkte)',
  'wp-islm-quadranten': 'IS-LM Ungleichgewichte (4 Quadranten)',
  'wp-islm-politik-alle': 'IS-LM: Alle 4 Politik-Shifts & 100 % Crowding-Out',
  'wp-laffer-lorenz': 'Laffer-Kurve & Lorenz-Kurve (Gini)',
  'wp-arbeitslosigkeit-typen': '4 Arten der Arbeitslosigkeit & Politik-Mix',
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
          cardId: id,
          title: CHAIN_TITLES[id] || id,
          steps,
        });
      }
    });
  }
  return out;
}

// ---------- Master-Blatt Karten (Ketten + Formeln) ----------
function buildMasterCards() {
  const chainCards = Object.entries(GRAPH_GUIDES)
    .filter(([, g]) => !!g.shortChain)
    .map(([id, g]) => {
      const branches = g.shortChain
        .split(/\s+\|\|?\s+/)
        .map((br) => br.split('⇒').map((s) => s.trim()).filter(Boolean))
        .filter((st) => st.length > 0);
      return {
        uid: `chain-${id}`,
        kind: 'chain',
        sourceId: id,
        subject: 'WP',
        badge: 'WP · Wirkungskette',
        title: CHAIN_TITLES[id] || id,
        shortChain: g.shortChain,
        branches,
        terms: g.terms || [],
        why: g.why || '',
        calcGuide: g.calcGuide || null,
      };
    });

  const formulaCards = FORMULAS.filter((f) => f.equation).map((f) => ({
    uid: `formula-${f.id}`,
    kind: 'formula',
    sourceId: f.id,
    subject: f.subject || 'WP',
    badge: `${f.subject || 'WP'} · Formel`,
    title: f.title,
    equation: f.equation,
    parts: f.parts || [],
    terms: (f.variables || []).map((v) => ({ sym: v.sym, full: v.name, desc: v.desc })),
    why: f.purpose || '',
    example: f.example || '',
    trap: f.trap || '',
    rawFormula: f,
  }));

  return [...chainCards, ...formulaCards];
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

// ---------- Trainings-Bausteine ----------
function ScoreBar({ right, total, streak }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-bold inline-flex items-center gap-1">
        <Trophy className="w-3.5 h-3.5" /> {right} / {total}
      </span>
      <span className="px-2.5 py-1 rounded-xl bg-orange-500/15 border border-orange-400/30 text-orange-200 font-bold inline-flex items-center gap-1">
        <Flame className="w-3.5 h-3.5" /> Serie {streak}
      </span>
    </div>
  );
}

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
      <div className="rounded-2xl bg-[#090f1d] border border-sky-400/30 p-3.5 min-h-[68px] flex flex-wrap items-center gap-2 font-mono text-[12.5px]">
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
          {wrong === 0 ? 'Perfekt, ohne Fehler!' : `Geschafft mit ${wrong} Fehlversuch(en). Beim nächsten Mal ohne!`}
        </div>
      )}
    </div>
  );
}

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
      <div className="rounded-2xl bg-[#090f1d] border border-sky-400/30 p-3.5 flex flex-wrap items-center gap-2 font-mono text-[12.5px]">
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
          {res === 'ok' ? 'Richtig!' : `Nicht ganz. Richtig wäre: ${fmt(task.answer)} ${task.unit || ''}`}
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
          {formula.trap && <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-2.5 text-[12px] text-amber-100">Klausur-Falle: {formula.trap}</div>}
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

// ---------- Hauptkomponente (Master-Blatt + Trainer) ----------
export default function ChainFormulaTrainer({ onAwardXp }) {
  const masterCards = useMemo(buildMasterCards, []);
  const chains = useMemo(buildChains, []);

  // Ansicht: 'master' (Standard, exakt wie Graphen-Master-Blatt!) | 'train'
  const [viewMode, setViewMode] = useState('master');
  const [kindFilter, setKindFilter] = useState('ALL'); // ALL | chain | formula
  const [subjectFilter, setSubjectFilter] = useState('ALL'); // ALL | WP | IUF | PRM | UPS
  const [showAllTermsGlobal, setShowAllTermsGlobal] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});
  const [activeTermByCard, setActiveTermByCard] = useState({});

  // Trainer-State
  const [trainTab, setTrainTab] = useState('chain'); // chain | formula
  const [trainMode, setTrainMode] = useState('order'); // order | gap | calc | self
  const [trainSubject, setTrainSubject] = useState('ALL');
  const [pinnedChain, setPinnedChain] = useState(null);
  const [pinnedFormula, setPinnedFormula] = useState(null);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });
  const [answered, setAnswered] = useState(false);

  const visibleCards = useMemo(
    () =>
      masterCards.filter(
        (c) =>
          (kindFilter === 'ALL' || c.kind === kindFilter) &&
          (subjectFilter === 'ALL' || c.subject === subjectFilter)
      ),
    [masterCards, kindFilter, subjectFilter]
  );

  const formulaPool = useMemo(
    () => FORMULAS.filter((f) => f.equation && (trainSubject === 'ALL' || f.subject === trainSubject)),
    [trainSubject]
  );

  const trainItem = useMemo(() => {
    if (trainTab === 'chain') {
      if (pinnedChain) return pinnedChain;
      return pick(chains);
    }
    if (trainMode === 'calc') return genTask();
    if (pinnedFormula) return pinnedFormula;
    return pick(formulaPool.length ? formulaPool : FORMULAS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trainTab, trainMode, round, chains, formulaPool, pinnedChain, pinnedFormula]);

  const handleResult = (ok) => {
    setAnswered(true);
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1, streak: ok ? s.streak + 1 : 0 }));
    if (ok && onAwardXp) onAwardXp(10);
  };

  const nextTrain = () => {
    setPinnedChain(null);
    setPinnedFormula(null);
    setAnswered(false);
    setRound((r) => r + 1);
  };

  const launchCardPractice = (card) => {
    setAnswered(false);
    setViewMode('train');
    if (card.kind === 'chain') {
      const match = chains.find((c) => c.cardId === card.sourceId) || null;
      setTrainTab('chain');
      setTrainMode('order');
      setPinnedChain(match);
      setPinnedFormula(null);
    } else {
      setTrainTab('formula');
      setTrainMode('self');
      setPinnedFormula(card.rawFormula || null);
      setPinnedChain(null);
    }
    setRound((r) => r + 1);
  };

  const toggleCardTerms = (uid) => {
    setExpandedCards((prev) => ({ ...prev, [uid]: !prev[uid] }));
  };

  const subjects = ['ALL', 'WP', 'IUF', 'PRM', 'UPS'];
  const pill = (active) =>
    `px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
      active ? 'bg-sky-500 text-slate-950 shadow-sm' : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
    }`;

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* Hero Header — 1:1 im Stil des Graphen-Master-Blatts */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#131c31] to-[#111827] border border-sky-400/25 p-5 sm:p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Link2 className="w-3.5 h-3.5" /> Prüfungs-Master-Blatt · Alle Wirkungsketten &amp; Formeln nebeneinander
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Wirkungsketten, Formeln, Rechenwege &amp; Trainer
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl">
              Alle klausurrelevanten <strong>Pfeilketten (↑ ↓ ⇒)</strong> &amp; <strong>Formeln</strong> für <strong>WP, IUF, PRM &amp; UPS</strong> auf einen Blick — fahre oder tippe auf jedes{' '}
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/35 text-violet-200 font-bold text-xs">
                ? Symbol
              </span>
              , oder starte direkt den interaktiven Trainer!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            {viewMode === 'master' && (
              <button
                type="button"
                onClick={() => setShowAllTermsGlobal((v) => !v)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                  showAllTermsGlobal
                    ? 'bg-violet-500 text-white border-violet-400 shadow-lg shadow-violet-500/25'
                    : 'bg-violet-500/15 hover:bg-violet-500/25 border-violet-400/35 text-violet-200'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showAllTermsGlobal ? 'Alle Begriffe einklappen' : 'Alle Begriffe ausschreiben'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'master' ? 'train' : 'master'))}
              className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 ${
                viewMode === 'train'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/25'
                  : 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200'
              }`}
            >
              {viewMode === 'train' ? (
                <>
                  <Layers className="w-3.5 h-3.5" /> Zur Master-Übersicht ({masterCards.length})
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> Interaktiv trainieren
                </>
              )}
            </button>
            {viewMode === 'master' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 shadow-lg shadow-sky-500/25"
              >
                <Printer className="w-4 h-4" /> Als DIN-A4 drucken / PDF
              </button>
            )}
          </div>
        </div>

        {/* Filter Bar (Master-Blatt Modus) */}
        {viewMode === 'master' && (
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 inline-flex items-center gap-1 mr-1">
                <Filter className="w-3.5 h-3.5" /> Typ:
              </span>
              {[
                { id: 'ALL', label: `Alle (${masterCards.length})` },
                { id: 'chain', label: `Wirkungsketten (${masterCards.filter((c) => c.kind === 'chain').length})` },
                { id: 'formula', label: `Formeln (${masterCards.filter((c) => c.kind === 'formula').length})` },
              ].map((t) => (
                <button key={t.id} type="button" onClick={() => setKindFilter(t.id)} className={pill(kindFilter === t.id)}>
                  {t.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-400 mr-1">Fach:</span>
              {subjects.map((sub) => {
                const count = masterCards.filter(
                  (c) => (kindFilter === 'ALL' || c.kind === kindFilter) && (sub === 'ALL' || c.subject === sub)
                ).length;
                if (sub !== 'ALL' && count === 0) return null;
                return (
                  <button key={sub} type="button" onClick={() => setSubjectFilter(sub)} className={pill(subjectFilter === sub)}>
                    {sub === 'ALL' ? `Alle (${count})` : `${sub} (${count})`}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ===================== ANSICHT 1: MASTER-BLATT (2-spaltig wie Graphen-Master-Blatt) ===================== */}
      {viewMode === 'master' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibleCards.map((card) => {
            const isExpanded = showAllTermsGlobal || !!expandedCards[card.uid];
            const activeSym = activeTermByCard[card.uid];
            const activeTermObj = card.terms?.find((t) => t.sym === activeSym);

            return (
              <article
                key={card.uid}
                className="rounded-3xl bg-[#0d1424]/95 border border-white/10 p-5 flex flex-col gap-4 shadow-xl break-inside-avoid"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border mb-1.5 ${
                        SUBJECT_ACCENT[card.subject] || SUBJECT_ACCENT.WP
                      }`}
                    >
                      {card.badge}
                    </span>
                    <h2 className="text-lg font-extrabold text-white leading-snug">{card.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => launchCardPractice(card)}
                    className="print:hidden shrink-0 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-400/35 text-emerald-200 text-[11px] font-extrabold inline-flex items-center gap-1 transition cursor-pointer"
                  >
                    <Play className="w-3 h-3" /> Üben
                  </button>
                </div>

                {/* Whiteboard Hero Box (wie die SVG-Box im Graphen-Master-Blatt!) */}
                <div
                  className="rounded-2xl border border-slate-700/70 p-4 bg-[#090f1d] shadow-inner space-y-2.5"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                >
                  {card.kind === 'chain' ? (
                    <div className="space-y-2.5">
                      {card.branches.map((steps, bi) => (
                        <div key={bi} className="flex flex-wrap items-center gap-1.5 font-mono text-[12px]">
                          {steps.map((st, si) => (
                            <React.Fragment key={si}>
                              <span
                                className={`px-2.5 py-1 rounded-xl border font-bold leading-snug ${
                                  si === 0
                                    ? 'bg-sky-500/20 border-sky-400/45 text-sky-100'
                                    : si === steps.length - 1
                                    ? 'bg-emerald-500/20 border-emerald-400/45 text-emerald-100'
                                    : 'bg-slate-900/95 border-white/15 text-slate-100'
                                }`}
                              >
                                {st}
                              </span>
                              {si < steps.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                            </React.Fragment>
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="font-mono text-sm sm:text-[15px] font-extrabold text-emerald-200 break-words leading-relaxed">
                        {card.equation}
                      </div>
                      {card.parts?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {card.parts.map((p, pi) => (
                            <span
                              key={pi}
                              className={`inline-flex flex-col px-2 py-1 rounded-xl border text-[11px] font-mono font-bold ${
                                PART_STYLES[p.role] || PART_STYLES.var
                              }`}
                            >
                              <span>{p.text}</span>
                              {p.label && <span className="text-[9.5px] font-sans font-semibold opacity-75">{p.label}</span>}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Interaktive ?-Begriffs-Chips (1:1 wie im Graphen-Master-Blatt) */}
                {card.terms?.length > 0 && (
                  <div className="rounded-2xl bg-violet-500/[0.07] border border-violet-400/30 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5" /> Begriffe &amp; Symbole (? Hovern / Tippen)
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCardTerms(card.uid)}
                        className="text-[11px] font-bold text-violet-200 hover:text-white inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/30 transition cursor-pointer"
                      >
                        {isExpanded ? (
                          <>Kompakt <ChevronUp className="w-3 h-3" /></>
                        ) : (
                          <>Alle ausschreiben <ChevronDown className="w-3 h-3" /></>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {card.terms.map((t) => {
                        const isSelected = activeSym === t.sym;
                        return (
                          <button
                            key={t.sym}
                            type="button"
                            onMouseEnter={() => setActiveTermByCard((prev) => ({ ...prev, [card.uid]: t.sym }))}
                            onClick={() =>
                              setActiveTermByCard((prev) => ({
                                ...prev,
                                [card.uid]: prev[card.uid] === t.sym ? null : t.sym,
                              }))
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11.5px] font-bold border transition cursor-pointer ${
                              isSelected
                                ? 'bg-violet-500 text-white border-violet-300 shadow-md shadow-violet-500/30'
                                : 'bg-slate-900/90 text-violet-100 border-violet-400/30 hover:bg-violet-500/25 hover:border-violet-300/60'
                            }`}
                          >
                            <span className="font-mono">{t.sym}</span>
                            <span
                              className={`w-4 h-4 rounded-full text-[10px] font-black inline-flex items-center justify-center ${
                                isSelected ? 'bg-white/25 text-white' : 'bg-violet-500/25 text-violet-300'
                              }`}
                            >
                              ?
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {!isExpanded && activeTermObj && (
                      <div className="rounded-xl bg-slate-950/95 border border-violet-400/45 p-3 shadow-lg">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-violet-500/25 text-violet-200 border border-violet-400/40">
                            {activeTermObj.sym}
                          </span>
                          <span className="text-xs font-extrabold text-white">{activeTermObj.full}</span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed mt-1.5">{activeTermObj.desc}</p>
                      </div>
                    )}

                    {isExpanded && (
                      <dl className="grid grid-cols-1 gap-1.5 pt-1">
                        {card.terms.map((t) => (
                          <div key={t.sym} className="rounded-xl bg-slate-950/85 border border-violet-400/25 px-3 py-2 text-xs leading-relaxed">
                            <dt className="font-bold text-white inline">
                              <span className="font-mono text-violet-300 mr-1.5">{t.sym}</span>= {t.full}:
                            </dt>{' '}
                            <dd className="text-slate-300 inline">{t.desc}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                )}

                {/* Einfach erklärt */}
                {card.why && (
                  <div className="rounded-2xl bg-cyan-500/[0.08] border border-cyan-400/30 p-3.5 space-y-1.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                      {card.kind === 'chain' ? 'Einfach erklärt: Warum läuft diese Kette so?' : 'Wofür brauchst du diese Formel?'}
                    </div>
                    <p className="text-xs text-cyan-50/95 leading-relaxed">{card.why}</p>
                  </div>
                )}

                {/* Rechenbeispiel (Formeln oder Ketten mit calcGuide) */}
                {card.example && (
                  <div className="rounded-2xl bg-sky-500/[0.07] border border-sky-400/25 p-3.5 space-y-1.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                      <Calculator className="w-3.5 h-3.5" /> Klausur-Beispiel
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">{card.example}</p>
                  </div>
                )}

                {card.calcGuide && (
                  <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/25 p-3.5 space-y-1.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                      <Calculator className="w-3.5 h-3.5" /> Klausur-Rechenbeispiel (Schritt für Schritt)
                    </div>
                    <div className="text-[11px] font-mono font-bold text-emerald-100/95">{card.calcGuide.setup}</div>
                    <ul className="space-y-1 pt-0.5">
                      {card.calcGuide.steps.map((st, idx) => (
                        <li key={idx} className="text-[11px] font-mono text-slate-200 leading-relaxed">
                          {st}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Klausur-Falle */}
                {card.trap && (
                  <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-3.5 mt-auto space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" /> Klausur-Falle
                    </div>
                    <p className="text-xs text-amber-50/90 leading-relaxed">{card.trap}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* ===================== ANSICHT 2: INTERAKTIVER TRAINER ===================== */}
      {viewMode === 'train' && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                className={pill(trainTab === 'chain')}
                onClick={() => { setTrainTab('chain'); setTrainMode('order'); setPinnedChain(null); setAnswered(false); setRound((r) => r + 1); }}
              >
                <Link2 className="w-3.5 h-3.5 inline mr-1" /> Wirkungsketten
              </button>
              <button
                type="button"
                className={pill(trainTab === 'formula')}
                onClick={() => { setTrainTab('formula'); setTrainMode('calc'); setPinnedFormula(null); setAnswered(false); setRound((r) => r + 1); }}
              >
                <Calculator className="w-3.5 h-3.5 inline mr-1" /> Formeln
              </button>
            </div>
            <ScoreBar {...score} />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {trainTab === 'chain' ? (
              <>
                <button type="button" className={pill(trainMode === 'order')} onClick={() => { setTrainMode('order'); setAnswered(false); setRound((r) => r + 1); }}>Ordnen</button>
                <button type="button" className={pill(trainMode === 'gap')} onClick={() => { setTrainMode('gap'); setAnswered(false); setRound((r) => r + 1); }}>Lücke füllen</button>
              </>
            ) : (
              <>
                <button type="button" className={pill(trainMode === 'calc')} onClick={() => { setTrainMode('calc'); setPinnedFormula(null); setAnswered(false); setRound((r) => r + 1); }}>Rechnen</button>
                <button type="button" className={pill(trainMode === 'self')} onClick={() => { setTrainMode('self'); setAnswered(false); setRound((r) => r + 1); }}>Selbsttest</button>
                {trainMode === 'self' && (
                  <select
                    value={trainSubject}
                    onChange={(e) => { setTrainSubject(e.target.value); setPinnedFormula(null); setRound((r) => r + 1); }}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-white/15 text-xs text-slate-200"
                  >
                    {['ALL', 'WP', 'IUF', 'PRM', 'UPS'].map((s) => (
                      <option key={s} value={s}>{s === 'ALL' ? 'Alle Fächer' : s}</option>
                    ))}
                  </select>
                )}
              </>
            )}
          </div>

          <section className="rounded-3xl bg-[#0d1424]/95 border border-white/10 p-5 shadow-xl" key={`${trainTab}-${trainMode}-${round}`}>
            {trainTab === 'chain' && trainMode === 'order' && <ChainOrder chain={trainItem} onResult={handleResult} />}
            {trainTab === 'chain' && trainMode === 'gap' && <ChainGap chain={trainItem} allChains={chains} onResult={handleResult} />}
            {trainTab === 'formula' && trainMode === 'calc' && <CalcTask task={trainItem} onResult={handleResult} />}
            {trainTab === 'formula' && trainMode === 'self' && <FormulaSelf formula={trainItem} onResult={handleResult} />}
          </section>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={nextTrain}
              className={`px-5 py-2.5 rounded-2xl font-extrabold text-sm inline-flex items-center gap-1.5 cursor-pointer ${
                answered ? 'bg-sky-500 text-slate-950 hover:bg-sky-400' : 'bg-white/[0.07] text-slate-200 border border-white/15 hover:bg-white/[0.12]'
              }`}
            >
              {answered ? <>Weiter <ArrowRight className="w-4 h-4" /></> : <><Shuffle className="w-4 h-4" /> Nächste Zufallsaufgabe</>}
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
