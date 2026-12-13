import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';

const fmtEur = (n) =>
  Number(n).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const fmtNum = (n, dec = 2) =>
  Number(n).toLocaleString('de-DE', { minimumFractionDigits: dec, maximumFractionDigits: dec });

function SliderRow({ label, valueLabel, value, min, max, step = 1, onChange, accent = '#0a84ff' }) {
  return (
    <label className="space-y-1 block">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-[#98989d] font-medium">{label}</span>
        <span className="sf-ink font-mono font-bold tabular-nums" style={{ '--sf-ink': accent }}>
          {valueLabel}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full cursor-pointer"
        style={{ accentColor: accent }}
      />
    </label>
  );
}

// 1. WP KAPITEL 2: REALWERT-FORMEL (Nominalwert ÷ (1 + π)^t)
function RealwertLab() {
  const [nom, setNom] = useState(1500);
  const [piPct, setPiPct] = useState(7);
  const [years, setYears] = useState(10);

  const pi = piPct / 100;
  const factor = Math.pow(1 + pi, years);
  const real = nom / factor;
  const loss = nom - real;
  const pctLeft = (real / nom) * 100;
  const doenerNow = Math.round(nom / 8);
  const doenerReal = Math.round(real / 8);

  // Compact SVG Kaufkraft curve
  const padL = 34;
  const padR = 12;
  const padT = 10;
  const padB = 22;
  const W = 280 - padL - padR;
  const H = 120 - padT - padB;
  const pts = [];
  for (let yr = 0; yr <= years; yr++) {
    const val = nom / Math.pow(1 + pi, yr);
    pts.push({
      x: padL + (yr / years) * W,
      y: padT + (1 - val / nom) * H,
    });
  }
  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L${pts[pts.length - 1].x.toFixed(1)},${(padT + H).toFixed(1)} L${padL},${(padT + H).toFixed(1)} Z`;
  const last = pts[pts.length - 1];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5" /> Interaktives Kaufkraft-Lab (Live ausprobieren!)
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setNom(1500); setPiPct(7); setYears(10); }}
            className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-[#f5f5f7] font-medium cursor-pointer transition"
          >
            Ruddies-Beispiel (1.500 € · 7 % · 10 J.)
          </button>
          <button
            type="button"
            onClick={() => { setNom(1500); setPiPct(2); setYears(10); }}
            className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-[#98989d] font-medium cursor-pointer transition"
          >
            EZB-Ziel (2 %)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SliderRow label="Nominalwert (Papier)" valueLabel={`${Math.round(nom).toLocaleString('de-DE')} €`} value={nom} min={500} max={5000} step={100} onChange={setNom} accent="#0a84ff" />
        <SliderRow label="Inflation π / Jahr" valueLabel={`${fmtNum(piPct, 1)} %`} value={piPct} min={0} max={15} step={0.5} onChange={setPiPct} accent="#ff375f" />
        <SliderRow label="Laufzeit t (Jahre)" valueLabel={`${years} ${years === 1 ? 'Jahr' : 'Jahre'}`} value={years} min={1} max={20} step={1} onChange={setYears} accent="#ff9f0a" />
      </div>

      {/* Live Step-by-Step Equation */}
      <div className="p-3 rounded-xl bg-black/50 border border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[#30d158] font-bold">Realwert</span>
          <span className="text-[#8e8e93]">=</span>
          <span className="px-1.5 py-0.5 rounded bg-[#0a84ff]/20 text-[#64d2ff] font-bold tabular-nums">{Math.round(nom).toLocaleString('de-DE')} €</span>
          <span className="text-[#8e8e93]">÷ (1 +</span>
          <span className="px-1.5 py-0.5 rounded bg-[#ff375f]/20 text-[#ff375f] font-bold tabular-nums">{fmtNum(pi, 2)}</span>
          <span className="text-[#8e8e93]">)<sup className="text-[#ffd60a] font-bold ml-0.5">{years}</sup> = {Math.round(nom).toLocaleString('de-DE')} ÷ <strong className="text-white">{fmtNum(factor, 3)}</strong> =</span>
          <span className="px-2 py-0.5 rounded bg-[#30d158]/20 text-[#30d158] font-bold text-sm tabular-nums">{fmtEur(real)}</span>
        </div>
        <span className="text-[11px] font-sans text-[#98989d]">
          Preise steigen auf <strong className="text-white tabular-nums">{fmtNum(factor, 2)}×</strong>
        </span>
      </div>

      {/* Visual Bars + SVG Erosion Curve */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-2.5">
          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#98989d]">Kontoauszug (Nominal)</span>
              <span className="font-mono font-bold text-[#64d2ff] tabular-nums">{Math.round(nom).toLocaleString('de-DE')} €</span>
            </div>
            <div className="h-4 rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full w-full bg-[#0a84ff]/80 rounded-full" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#98989d]">Echte Kaufkraft (Real)</span>
              <span className="font-mono font-bold text-[#30d158] tabular-nums">{fmtEur(real)} ({Math.round(pctLeft)} %)</span>
            </div>
            <div className="h-4 rounded-full bg-white/[0.06] overflow-hidden flex">
              <div className="h-full bg-[#30d158] transition-all duration-150" style={{ width: `${pctLeft}%` }} />
              <div className="h-full bg-[#ff375f]/35 transition-all duration-150" style={{ width: `${100 - pctLeft}%` }} />
            </div>
            <div className="text-[11px] text-[#ff375f] font-medium tabular-nums">
              {loss > 0.01 ? `−${fmtEur(loss)} Kaufkraft von Inflation weggefressen` : 'Kein Kaufkraftverlust (0 % Inflation)'}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[11px] text-[#d1d1d6]">
            Alltags-Check (8 € pro Döner): Statt <strong className="text-white">{doenerNow}</strong> bekommst du nach {years} Jahren real nur noch <strong className="text-[#30d158]">{doenerReal}</strong> Döner!
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#98989d]">Kaufkraft-Verlauf (Jahr 0 → {years})</span>
            <span className="font-mono text-[#30d158] font-bold tabular-nums">Jahr {years}: {Math.round(real)} €</span>
          </div>
          <svg viewBox="0 0 280 120" className="w-full h-[120px] overflow-visible">
            <line x1={padL} y1={padT} x2={padL + W} y2={padT} stroke="#0a84ff" strokeDasharray="3 3" strokeOpacity="0.5" />
            <line x1={padL} y1={padT + H / 2} x2={padL + W} y2={padT + H / 2} stroke="rgba(255,255,255,0.12)" />
            <line x1={padL} y1={padT + H} x2={padL + W} y2={padT + H} stroke="rgba(255,255,255,0.16)" />
            <text x={padL - 5} y={padT + 4} textAnchor="end" fontSize="10" fill="#8e8e93">100%</text>
            <text x={padL - 5} y={padT + H / 2 + 4} textAnchor="end" fontSize="10" fill="#8e8e93">50%</text>
            <text x={padL - 5} y={padT + H + 3} textAnchor="end" fontSize="10" fill="#8e8e93">0%</text>
            <path d={areaD} fill="#30d158" fillOpacity="0.18" />
            <path d={lineD} fill="none" stroke="#30d158" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={last.x} cy={last.y} r="4.5" fill="#30d158" stroke="#1c1c1e" strokeWidth="2" />
            <text x={padL} y={padT + H + 15} textAnchor="start" fontSize="10" fill="#8e8e93">t = 0</text>
            <text x={padL + W} y={padT + H + 15} textAnchor="end" fontSize="10" fill="#ffd60a" fontWeight="600">t = {years}</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

// 2. WP KAPITEL 2: REALLOHN & PHILLIPS-KURVE
function ReallohnLab() {
  const [dw, setDw] = useState(2);
  const [pi, setPi] = useState(5);
  const dReal = dw - pi;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> Reallohn- &amp; Phillips-Kurven-Simulator
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SliderRow label="Nominallohn-Änderung ΔW" valueLabel={`+${fmtNum(dw, 1)} %`} value={dw} min={0} max={10} step={0.5} onChange={setDw} accent="#0a84ff" />
        <SliderRow label="Inflation π" valueLabel={`${fmtNum(pi, 1)} %`} value={pi} min={0} max={10} step={0.5} onChange={setPi} accent="#ff375f" />
      </div>
      <div className="p-3 rounded-xl bg-black/50 border border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono">
          Δw_real ≈ <strong className="text-[#64d2ff]">+{fmtNum(dw, 1)} %</strong> − <strong className="text-[#ff375f]">{fmtNum(pi, 1)} %</strong> ={' '}
          <strong className={dReal < 0 ? 'text-[#ff375f] text-sm' : 'text-[#30d158] text-sm'}>
            {dReal >= 0 ? '+' : ''}{fmtNum(dReal, 1)} %
          </strong>
        </span>
        <span className="text-[11px] text-[#e5e5ea]">
          {dReal < 0
            ? 'Reallohn sinkt → Firmen stellen KURZFRISTIG mehr ein (A → B), danach Lohnforderungen (B → C)!'
            : dReal === 0
            ? 'Reallohn konstant → Gleichgewicht bei natürlicher AL-Quote u* (senkrechte PK).'
            : 'Reallohn steigt → höhere Arbeitskosten → Beschäftigung kann sinken.'}
        </span>
      </div>
    </div>
  );
}

// 3. WP KAPITEL 3: KEYNESIANISCHER MULTIPLIKATOR
function MultiplikatorLab() {
  const [c, setC] = useState(0.8);
  const [dG, setDG] = useState(10);
  const multG = 1 / (1 - c);
  const multT = -c / (1 - c);
  const dY = multG * dG;
  const r1 = dG;
  const r2 = dG * c;
  const r3 = dG * c * c;
  const rest = Math.max(0, dY - r1 - r2 - r3);

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> Multiplikator-Kettenreaktion live testen
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SliderRow label="Konsumquote c" valueLabel={fmtNum(c, 2)} value={c} min={0.2} max={0.9} step={0.05} onChange={setC} accent="#ff9f0a" />
        <SliderRow label="Staatsausgaben-Impuls ΔG" valueLabel={`${dG} Mrd. €`} value={dG} min={2} max={50} step={2} onChange={setDG} accent="#0a84ff" />
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px]">
          <span className="text-[#98989d]">BIP-Wirkung ΔY = {fmtNum(multG, 2)} × {dG} Mrd. €</span>
          <span className="font-mono font-bold text-[#30d158] tabular-nums">+{fmtNum(dY, 1)} Mrd. €</span>
        </div>
        <div className="h-5 rounded-full bg-white/[0.06] overflow-hidden flex text-[9px] font-bold text-black">
          <div style={{ width: `${(r1 / dY) * 100}%` }} className="bg-[#0071e3] flex items-center justify-center truncate">R1</div>
          <div style={{ width: `${(r2 / dY) * 100}%` }} className="bg-[#5e5ce6] flex items-center justify-center truncate text-white">R2</div>
          <div style={{ width: `${(r3 / dY) * 100}%` }} className="bg-[#30d158] flex items-center justify-center truncate">R3</div>
          <div style={{ width: `${(rest / dY) * 100}%` }} className="bg-[#30d158]/45 flex items-center justify-center truncate text-white">Folgerunden</div>
        </div>
        <div className="text-[11px] text-[#98989d] flex flex-wrap justify-between gap-2">
          <span>Ausgabenmultiplikator: <strong className="text-white">{fmtNum(multG, 2)}</strong></span>
          <span>Steuermultiplikator (−c/(1−c)): <strong className="text-[#ffd60a]">{fmtNum(multT, 2)}</strong> (immer kleiner!)</span>
        </div>
      </div>
    </div>
  );
}

// 4. WP KAPITEL 6: GELDSCHÖPFUNGSMULTIPLIKATOR
function GeldschoepfungLab() {
  const [uer, setUer] = useState(2000);
  const [rPct, setRPct] = useState(10);
  const [cPct, setCPct] = useState(40);

  const r = rPct / 100;
  const c = cPct / 100;
  const denom = c + r * (1 - c);
  const mult = denom > 0 ? 1 / denom : 0;
  const dM = uer * mult;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> Geldschöpfungs-Simulator (inkl. Bargeldquote c!)
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SliderRow label="Überschussreserve ÜR" valueLabel={`${uer.toLocaleString('de-DE')} €`} value={uer} min={500} max={5000} step={250} onChange={setUer} accent="#0a84ff" />
        <SliderRow label="Mindestreserve r" valueLabel={`${rPct} %`} value={rPct} min={1} max={30} step={1} onChange={setRPct} accent="#ff9f0a" />
        <SliderRow label="Bargeldquote c" valueLabel={`${cPct} %`} value={cPct} min={0} max={80} step={5} onChange={setCPct} accent="#ff375f" />
      </div>
      <div className="p-3 rounded-xl bg-black/50 border border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span>
          m = 1 ÷ ({fmtNum(c, 2)} + {fmtNum(r, 2)}·{fmtNum(1 - c, 2)}) = <strong className="text-[#ffd60a]">{fmtNum(mult, 2)}×</strong>
        </span>
        <span className="text-[#30d158] font-bold text-sm">
          ΔM = {fmtEur(dM)}
        </span>
      </div>
    </div>
  );
}

// 5. IUF: DUPONT ROI-BAUM
function DuPontLab() {
  const [umsatz, setUmsatz] = useState(200);
  const [gewinn, setGewinn] = useState(20);
  const [kapital, setKapital] = useState(100);
  const marge = (gewinn / umsatz) * 100;
  const umschlag = umsatz / kapital;
  const roi = marge * umschlag;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> DuPont-Hebel live ausprobieren
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SliderRow label="Umsatz" valueLabel={`${umsatz} Mio. €`} value={umsatz} min={50} max={500} step={10} onChange={setUmsatz} accent="#0a84ff" />
        <SliderRow label="Gewinn" valueLabel={`${gewinn} Mio. €`} value={gewinn} min={2} max={100} step={2} onChange={setGewinn} accent="#30d158" />
        <SliderRow label="Gesamtkapital" valueLabel={`${kapital} Mio. €`} value={kapital} min={50} max={400} step={10} onChange={setKapital} accent="#ff9f0a" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
          <div className="text-[10px] text-[#98989d]">Umsatzrendite</div>
          <div className="font-mono font-bold text-[#64d2ff] text-sm">{fmtNum(marge, 1)} %</div>
        </div>
        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
          <div className="text-[10px] text-[#98989d]">Kapitalumschlag</div>
          <div className="font-mono font-bold text-[#ffd60a] text-sm">{fmtNum(umschlag, 2)}×</div>
        </div>
        <div className="p-2.5 rounded-xl bg-[#30d158]/15 border border-[#30d158]/35">
          <div className="text-[10px] text-[#30d158]">ROI (Marge × Umschlag)</div>
          <div className="font-mono font-bold text-[#30d158] text-sm">{fmtNum(roi, 1)} %</div>
        </div>
      </div>
    </div>
  );
}

// 6. IUF: EVA WERTSCHAFFUNG
function EvaLab() {
  const [nopat, setNopat] = useState(20);
  const [waccPct, setWaccPct] = useState(7);
  const [noa, setNoa] = useState(200);
  const capCost = (waccPct / 100) * noa;
  const eva = nopat - capCost;
  const roce = (nopat / noa) * 100;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> EVA-Wertschaffungs-Check (Klausuraufgabe)
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SliderRow label="NOPAT (EBIT − Steuer)" valueLabel={`${nopat} Mio. €`} value={nopat} min={5} max={50} step={1} onChange={setNopat} accent="#0a84ff" />
        <SliderRow label="WACC (%)" valueLabel={`${fmtNum(waccPct, 1)} %`} value={waccPct} min={3} max={15} step={0.5} onChange={setWaccPct} accent="#ff9f0a" />
        <SliderRow label="NOA (Kapitalbasis)" valueLabel={`${noa} Mio. €`} value={noa} min={50} max={400} step={10} onChange={setNoa} accent="#5e5ce6" />
      </div>
      <div className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${eva >= 0 ? 'bg-[#30d158]/10 border-[#30d158]/35' : 'bg-[#ff375f]/10 border-[#ff375f]/35'}`}>
        <span className="font-mono">
          EVA = {nopat} − ({fmtNum(waccPct, 1)} % × {noa}) = {nopat} − {fmtNum(capCost, 1)} ={' '}
          <strong className={eva >= 0 ? 'text-[#30d158] text-sm' : 'text-[#ff375f] text-sm'}>
            {eva >= 0 ? '+' : ''}{fmtNum(eva, 1)} Mio. €
          </strong>
        </span>
        <span className="text-[11px] font-semibold">
          ROCE {fmtNum(roce, 1)} % {eva >= 0 ? '> WACC ⇒ Wert geschaffen!' : '< WACC ⇒ Wert vernichtet!'}
        </span>
      </div>
    </div>
  );
}

// 7. PRM: EARNED VALUE MANAGEMENT (CPI, SPI, EAC)
function EvmLab() {
  const [bac, setBac] = useState(20000);
  const [pvPct, setPvPct] = useState(60);
  const [evPct, setEvPct] = useState(50);
  const [ac, setAc] = useState(12500);

  const pv = (pvPct / 100) * bac;
  const ev = (evPct / 100) * bac;
  const cpi = ac > 0 ? ev / ac : 1;
  const spi = pv > 0 ? ev / pv : 1;
  const eac = cpi > 0 ? bac / cpi : bac;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> EVM-Ampel-Simulator (EV immer zuerst!)
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <SliderRow label="BAC (Budget)" valueLabel={`${bac.toLocaleString('de-DE')} €`} value={bac} min={10000} max={100000} step={5000} onChange={setBac} accent="#0a84ff" />
        <SliderRow label="PV (% geplant)" valueLabel={`${pvPct} % (${Math.round(pv)} €)`} value={pvPct} min={10} max={100} step={5} onChange={setPvPct} accent="#5e5ce6" />
        <SliderRow label="EV (% fertig)" valueLabel={`${evPct} % (${Math.round(ev)} €)`} value={evPct} min={10} max={100} step={5} onChange={setEvPct} accent="#30d158" />
        <SliderRow label="AC (Ist-Kosten)" valueLabel={`${ac.toLocaleString('de-DE')} €`} value={ac} min={2000} max={bac} step={500} onChange={setAc} accent="#ff375f" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className={`p-2.5 rounded-xl border ${cpi >= 1 ? 'bg-[#30d158]/15 border-[#30d158]/35 text-[#30d158]' : 'bg-[#ff375f]/15 border-[#ff375f]/35 text-[#ff375f]'}`}>
          <div className="text-[10px]">CPI = EV ÷ AC</div>
          <div className="font-mono font-bold text-sm">{fmtNum(cpi, 2)}</div>
          <div className="text-[10px]">{cpi >= 1 ? 'Im Budget' : 'Zu teuer!'}</div>
        </div>
        <div className={`p-2.5 rounded-xl border ${spi >= 1 ? 'bg-[#30d158]/15 border-[#30d158]/35 text-[#30d158]' : 'bg-[#ff9f0a]/15 border-[#ff9f0a]/35 text-[#ffd60a]'}`}>
          <div className="text-[10px]">SPI = EV ÷ PV</div>
          <div className="font-mono font-bold text-sm">{fmtNum(spi, 2)}</div>
          <div className="text-[10px]">{spi >= 1 ? 'Im Zeitplan' : 'Im Verzug!'}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1]">
          <div className="text-[10px] text-[#98989d]">EAC = BAC ÷ CPI</div>
          <div className="font-mono font-bold text-sm text-white">{Math.round(eac).toLocaleString('de-DE')} €</div>
          <div className="text-[10px] text-[#98989d]">Endkosten-Prognose</div>
        </div>
      </div>
    </div>
  );
}

// 8. PRM: PORTFOLIO NPV
function NpvLab() {
  const [inv, setInv] = useState(10000);
  const [cf1, setCf1] = useState(2000);
  const [cf2, setCf2] = useState(3000);
  const [cf3, setCf3] = useState(6000);
  const [kPct, setKPct] = useState(9);

  const k = kPct / 100;
  const pv1 = cf1 / (1 + k);
  const pv2 = cf2 / Math.pow(1 + k, 2);
  const pv3 = cf3 / Math.pow(1 + k, 3);
  const npv = -inv + pv1 + pv2 + pv3;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> Kapitalwert-Rechner (NPV live testen)
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SliderRow label="Investition I₀ (t₀)" valueLabel={`−${inv.toLocaleString('de-DE')} €`} value={inv} min={5000} max={25000} step={1000} onChange={setInv} accent="#ff375f" />
        <SliderRow label="Cashflow Jahr 3 (t₃)" valueLabel={`+${cf3.toLocaleString('de-DE')} €`} value={cf3} min={1000} max={15000} step={500} onChange={setCf3} accent="#30d158" />
        <SliderRow label="Diskontsatz k" valueLabel={`${kPct} %`} value={kPct} min={1} max={18} step={1} onChange={setKPct} accent="#ff9f0a" />
      </div>
      <div className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${npv >= 0 ? 'bg-[#30d158]/10 border-[#30d158]/35' : 'bg-[#ff375f]/10 border-[#ff375f]/35'}`}>
        <span className="font-mono">
          NPV = −{inv.toLocaleString('de-DE')} + {Math.round(pv1)} + {Math.round(pv2)} + {Math.round(pv3)} ={' '}
          <strong className={npv >= 0 ? 'text-[#30d158] text-sm' : 'text-[#ff375f] text-sm'}>
            {npv >= 0 ? '+' : ''}{Math.round(npv).toLocaleString('de-DE')} €
          </strong>
        </span>
        <span className="font-semibold">
          {npv >= 0 ? '✓ NPV > 0 → Projekt ANNEHMEN' : '✗ NPV < 0 → Projekt ABLEHNEN'}
        </span>
      </div>
    </div>
  );
}

// 9. PRM: NPS
function NpsLab() {
  const [prom, setProm] = useState(55);
  const [det, setDet] = useState(20);
  const safeDet = Math.min(det, 100 - prom);
  const pass = 100 - prom - safeDet;
  const nps = prom - safeDet;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> NPS-Verteilung live testen
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SliderRow label="Promotoren (9–10)" valueLabel={`${prom} %`} value={prom} min={0} max={100} step={5} onChange={setProm} accent="#30d158" />
        <SliderRow label="Kritiker / Detractors (0–6)" valueLabel={`${safeDet} %`} value={safeDet} min={0} max={100 - prom} step={5} onChange={setDet} accent="#ff375f" />
      </div>
      <div className="h-4 rounded-full overflow-hidden flex bg-white/[0.06]">
        <div style={{ width: `${prom}%` }} className="bg-[#30d158]" />
        <div style={{ width: `${pass}%` }} className="bg-white/20" />
        <div style={{ width: `${safeDet}%` }} className="bg-[#ff375f]" />
      </div>
      <div className="flex justify-between text-xs">
        <span className="text-[#98989d]">Passive (7–8, ignoriert): {pass} %</span>
        <span className="font-mono font-bold text-white">NPS = {nps >= 0 ? '+' : ''}{nps}</span>
      </div>
    </div>
  );
}

// 10. PRM: ADKAR BARRIER POINT
function AdkarLab() {
  const [scores, setScores] = useState([4, 2, 2, 3, 1]);
  const labels = ['Awareness', 'Desire', 'Knowledge', 'Ability', 'Reinforcement'];
  const barrierIdx = scores.findIndex((s) => s <= 3);

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> ADKAR Barrier-Point-Detektor (1–5)
      </div>
      <div className="grid grid-cols-5 gap-2">
        {labels.map((lbl, idx) => {
          const isBarrier = idx === barrierIdx;
          return (
            <div
              key={lbl}
              className={`p-2 rounded-xl border text-center space-y-1 transition ${
                isBarrier
                  ? 'bg-[#ff9f0a]/20 border-[#ff9f0a] shadow-sm'
                  : 'bg-white/[0.04] border-white/[0.08]'
              }`}
            >
              <div className="text-[10px] font-bold text-[#f5f5f7] truncate">{lbl}</div>
              <div className={`font-mono text-base font-bold ${isBarrier ? 'text-[#ffd60a]' : 'text-white'}`}>
                {scores[idx]}
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={scores[idx]}
                onChange={(e) => {
                  const next = [...scores];
                  next[idx] = parseInt(e.target.value, 10);
                  setScores(next);
                }}
                className="w-full accent-[#ff9f0a] cursor-pointer"
              />
              {isBarrier && <div className="text-[9px] font-bold text-[#ffd60a] uppercase">Barrier!</div>}
            </div>
          );
        })}
      </div>
      <div className="text-xs text-[#e5e5ea]">
        {barrierIdx >= 0 ? (
          <>
            Erster Wert ≤ 3 von links: <strong className="text-[#ffd60a]">{labels[barrierIdx]} ({scores[barrierIdx]})</strong> — genau HIER zuerst eingreifen (nicht beim absolut kleinsten Wert weiter rechts!).
          </>
        ) : (
          <span className="text-[#30d158] font-semibold">Alle Werte ≥ 4 — kein akuter Barrier Point!</span>
        )}
      </div>
    </div>
  );
}

// 11. UPS: LAGER Ø-SATZ
function LagerLab() {
  const [abM, setAbM] = useState(2000);
  const [abP, setAbP] = useState(1900);
  const [zM, setZM] = useState(6000);
  const [zP, setZP] = useState(2100);
  const avg = (abM * abP + zM * zP) / (abM + zM);

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> COPYFIX Ø-Lagerbewertung live
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SliderRow label="AB Menge" valueLabel={`${abM}`} value={abM} min={500} max={5000} step={500} onChange={setAbM} accent="#0a84ff" />
        <SliderRow label="AB €/Stk" valueLabel={`${abP} €`} value={abP} min={1200} max={2800} step={100} onChange={setAbP} accent="#0a84ff" />
        <SliderRow label="Zugang Menge" valueLabel={`${zM}`} value={zM} min={1000} max={10000} step={500} onChange={setZM} accent="#30d158" />
        <SliderRow label="Zugang €/Stk" valueLabel={`${zP} €`} value={zP} min={1200} max={2800} step={100} onChange={setZP} accent="#30d158" />
      </div>
      <div className="p-2.5 rounded-xl bg-black/50 border border-white/[0.08] flex flex-wrap justify-between text-xs font-mono">
        <span>Gesamt: {(abM + zM).toLocaleString('de-DE')} Stk</span>
        <span className="text-[#30d158] font-bold">Ø-Satz = {fmtEur(avg)} / Stk</span>
      </div>
    </div>
  );
}

// 12. UPS: DECKUNGSBEITRAGSRECHNUNG & BREAK-EVEN
function DbLab() {
  const [preis, setPreis] = useState(3200);
  const [kVar, setKVar] = useState(1000);
  const [menge, setMenge] = useState(10000);
  const [fix, setFix] = useState(17.5); // MEUR

  const dbStk = preis - kVar;
  const db1 = (dbStk * menge) / 1e6;
  const rest = db1 - fix;
  const bep = dbStk > 0 ? Math.ceil((fix * 1e6) / dbStk) : 0;

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
        <Sliders className="w-3.5 h-3.5" /> DB- &amp; Break-Even-Rechner (COPYFIX)
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SliderRow label="Preis/Stk" valueLabel={`${preis} €`} value={preis} min={1500} max={4500} step={100} onChange={setPreis} accent="#0a84ff" />
        <SliderRow label="var. Kosten/Stk" valueLabel={`${kVar} €`} value={kVar} min={400} max={2500} step={50} onChange={setKVar} accent="#ff375f" />
        <SliderRow label="Absatzmenge" valueLabel={`${menge.toLocaleString('de-DE')}`} value={menge} min={2000} max={20000} step={1000} onChange={setMenge} accent="#30d158" />
        <SliderRow label="Fixkosten (MEUR)" valueLabel={`${fmtNum(fix, 1)}`} value={fix} min={5} max={35} step={0.5} onChange={setFix} accent="#ff9f0a" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08]">
          <div className="text-[10px] text-[#98989d]">db / Stück</div>
          <div className="font-mono font-bold text-[#64d2ff]">{dbStk.toLocaleString('de-DE')} €</div>
        </div>
        <div className={`p-2 rounded-xl border ${rest >= 0 ? 'bg-[#30d158]/15 border-[#30d158]/35 text-[#30d158]' : 'bg-[#ff375f]/15 border-[#ff375f]/35 text-[#ff375f]'}`}>
          <div className="text-[10px]">DB nach Fixkosten</div>
          <div className="font-mono font-bold">{rest >= 0 ? '+' : ''}{fmtNum(rest, 2)} MEUR</div>
        </div>
        <div className="p-2 rounded-xl bg-[#ff9f0a]/15 border border-[#ff9f0a]/35 text-[#ffd60a]">
          <div className="text-[10px]">Break-Even (Menge)</div>
          <div className="font-mono font-bold">{bep.toLocaleString('de-DE')} Stk</div>
        </div>
      </div>
    </div>
  );
}

// 13. UPS: INDIREKTER CASH-FLOW (QUIZ NÄCHSTE WOCHE!)
function CashflowLab() {
  const [pue, setPue] = useState(14);
  const [afa, setAfa] = useState(8);
  const [dVorr, setDVorr] = useState(-2); // negative = Vorräte sinken = +Cash!
  const [dFord, setDFord] = useState(5); // positive = Forderungen steigen = -Cash!
  const [inv, setInv] = useState(-20);
  const [fin, setFin] = useState(2);

  const opCf = pue + afa - dVorr - dFord;
  const freeCf = opCf + inv;
  const dKasse = freeCf + fin;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[#64d2ff] flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5" /> Indirekter Cash-Flow &amp; Vorzeichen-Trainer (Quiz!)
        </span>
        <button
          type="button"
          onClick={() => { setPue(14); setAfa(8); setDVorr(-2); setDFord(5); setInv(-20); setFin(2); }}
          className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.08] text-[#d1d1d6] hover:bg-white/[0.15] inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-2.5 h-2.5" /> COPYFIX-Beispiel
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <SliderRow label="Periodenüberschuss PÜ" valueLabel={`${pue} MEUR`} value={pue} min={-10} max={30} step={1} onChange={setPue} accent="#0a84ff" />
        <SliderRow label="Abschreibungen (+AfA)" valueLabel={`+${afa} MEUR`} value={afa} min={0} max={20} step={1} onChange={setAfa} accent="#30d158" />
        <SliderRow label="Δ Vorräte (−Cash wenn +!)" valueLabel={`${dVorr >= 0 ? '+' : ''}${dVorr} MEUR`} value={dVorr} min={-10} max={10} step={1} onChange={setDVorr} accent="#ff9f0a" />
        <SliderRow label="Δ Forderungen (−Cash wenn +!)" valueLabel={`${dFord >= 0 ? '+' : ''}${dFord} MEUR`} value={dFord} min={-10} max={10} step={1} onChange={setDFord} accent="#ff9f0a" />
        <SliderRow label="Investitionen (B)" valueLabel={`${inv} MEUR`} value={inv} min={-35} max={5} step={1} onChange={setInv} accent="#ff375f" />
        <SliderRow label="Finanzierung (C)" valueLabel={`${fin >= 0 ? '+' : ''}${fin} MEUR`} value={fin} min={-15} max={20} step={1} onChange={setFin} accent="#5e5ce6" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-xl bg-[#0a84ff]/15 border border-[#0a84ff]/35">
          <div className="text-[10px] text-[#64d2ff]">Operativer CF (A)</div>
          <div className="font-mono font-bold text-white text-sm">{opCf >= 0 ? '+' : ''}{opCf} MEUR</div>
        </div>
        <div className="p-2.5 rounded-xl bg-[#ff9f0a]/15 border border-[#ff9f0a]/35">
          <div className="text-[10px] text-[#ffd60a]">Free CF (A + B)</div>
          <div className="font-mono font-bold text-white text-sm">{freeCf >= 0 ? '+' : ''}{freeCf} MEUR</div>
        </div>
        <div className={`p-2.5 rounded-xl border ${dKasse >= 0 ? 'bg-[#30d158]/15 border-[#30d158]/35 text-[#30d158]' : 'bg-[#ff375f]/15 border-[#ff375f]/35 text-[#ff375f]'}`}>
          <div className="text-[10px]">Δ Kasse (A + B + C)</div>
          <div className="font-mono font-bold text-sm">{dKasse >= 0 ? '+' : ''}{dKasse} MEUR</div>
        </div>
      </div>
    </div>
  );
}

const LAB_MAP = {
  'wp-realwert': RealwertLab,
  'wp-reallohn': ReallohnLab,
  'wp-multiplikator': MultiplikatorLab,
  'wp-geldschoepfung': GeldschoepfungLab,
  'iuf-dupont': DuPontLab,
  'iuf-eva': EvaLab,
  'prm-evm': EvmLab,
  'prm-npv': NpvLab,
  'prm-nps': NpsLab,
  'prm-adkar-schema': AdkarLab,
  'ups-hk-lager': LagerLab,
  'ups-db': DbLab,
  'ups-cashflow': CashflowLab,
};

export default function FormulaLab({ formulaId }) {
  const LabComponent = LAB_MAP[formulaId];
  if (!LabComponent) return null;

  return (
    <div className="p-4 rounded-2xl bg-[#1c1c1e]/85 border border-[#0a84ff]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <LabComponent />
    </div>
  );
}
