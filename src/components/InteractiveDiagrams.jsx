import React, { useState } from 'react';
import { Sliders, RotateCcw, Sparkles } from 'lucide-react';

function PigouLab() {
  const [tax, setTax] = useState(0); // 0 to 100% of EGK
  const shift = (tax / 100) * 52;
  const eqX = 195 - (tax / 100) * 37;
  const eqY = 148 - (tax / 100) * 26;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-amber-300">Interaktiv: Pigou-Steuer internalisiert externe Kosten</div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Steuer t:</span>
          <input type="range" min="0" max="100" value={tax} onChange={(e) => setTax(+e.target.value)} className="w-32 accent-amber-500" />
          <span className="font-mono text-amber-300 w-20">{tax === 100 ? 't = EGK ✓' : `${tax} % EGK`}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 220" className="w-full rounded-xl bg-slate-900/90 border border-slate-800 p-2">
          {/* Axes */}
          <line x1="40" y1="190" x2="295" y2="190" stroke="#64748b" strokeWidth="1.5" />
          <line x1="40" y1="190" x2="40" y2="20" stroke="#64748b" strokeWidth="1.5" />
          <text x="292" y="206" fill="#94a3b8" fontSize="11">x (Menge)</text>
          <text x="14" y="26" fill="#94a3b8" fontSize="11">p</text>
          {/* Demand */}
          <line x1="65" y1="45" x2="265" y2="180" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="255" y="170" fill="#38bdf8" fontSize="11" fontWeight="bold">D</text>
          {/* Private GK */}
          <line x1="65" y1="180" x2="255" y2="85" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <text x="245" y="102" fill="#94a3b8" fontSize="10">GK (privat)</text>
          {/* Social SGK */}
          <line x1="65" y1="128" x2="255" y2="33" stroke="#f43f5e" strokeWidth="2" />
          <text x="235" y="30" fill="#f43f5e" fontSize="10" fontWeight="bold">SGK = GK+EGK</text>
          {/* Current Shifted Supply */}
          <line x1="65" y1={180 - shift} x2="255" y2={85 - shift} stroke="#f59e0b" strokeWidth="2.8" />
          {/* Welfare loss triangle shrinks as tax -> 100 */}
          {tax < 98 && (
            <polygon
              points={`158,122 ${eqX},${eqY} ${eqX},${eqY - (1 - tax / 100) * 52}`}
              fill="#f43f5e"
              fillOpacity="0.32"
            />
          )}
          {/* Optimum E* */}
          <circle cx="158" cy="122" r="4.5" fill="#10b981" />
          <text x="146" y="114" fill="#10b981" fontSize="10" fontWeight="bold">E*</text>
          {/* Current equilibrium */}
          <circle cx={eqX} cy={eqY} r="5.5" fill="#f59e0b" />
          <line x1={eqX} y1={eqY} x2={eqX} y2="190" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1" />
          <line x1="40" y1={eqY} x2={eqX} y2={eqY} stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1" />
          <text x={eqX - 8} y="204" fill="#f59e0b" fontSize="10">{tax === 100 ? 'x*' : 'x_M'}</text>
          <text x="16" y={eqY + 4} fill="#f59e0b" fontSize="10">{tax === 100 ? 'p*' : 'p_M'}</text>
        </svg>
        <div className="space-y-2 text-xs text-slate-300">
          <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
            <div className="font-semibold text-white mb-1">
              {tax === 0 ? 'Ohne Steuer (Marktversagen!)' : tax === 100 ? 'Soziales Optimum E* erreicht!' : 'Teilweise Internalisierung'}
            </div>
            <p className="leading-relaxed">
              {tax === 0
                ? 'Private GK liegen unter SGK. Der Markt produziert zu viel (x_M > x*) zum zu niedrigen Preis (p_M < p*). Das rote Dreieck ist der Wohlfahrtsverlust.'
                : tax === 100
                ? 'Die Pigou-Steuer t = EGK hebt das Angebot exakt auf SGK. Menge sinkt auf x*, Preis steigt auf p*, der Wohlfahrtsverlust verschwindet komplett!'
                : 'Schiebe den Regler auf 100 %, um die externen Grenzkosten komplett zu internalisieren.'}
            </p>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200">
            <strong>Ruddies-Aber:</strong> In der Realität sind die EGK schwer messbar → Staatsversagen & Kosten-Nutzen-Analyse prüfen!
          </div>
        </div>
      </div>
    </div>
  );
}

function PhillipsLab() {
  const [step, setStep] = useState('A');
  const info = {
    A: { label: 'Punkt A (Start)', text: 'Natürliche Arbeitslosenquote u*, Inflation π₀ (erwartet). Gleichgewicht auf kurz- und langfristiger PK.' },
    B: { label: 'A → B (Kurzfristig)', text: 'Expansive Politik überrascht: Inflation steigt auf π₁ > π_erw → Reallohn sinkt → Firmen stellen ein → Bewegung AUF der PK₁ nach links oben!' },
    C: { label: 'B → C (Langfristig)', text: 'Arbeitnehmer merken den Irrtum, fordern Lohnausgleich → Reallohn zurück → PK verschiebt sich nach OBEN auf PK₂! AL zurück bei u*, aber höhere Inflation π₁!' },
    R: { label: 'Rationale Erwartungen', text: 'Wiederholte Programme werden sofort durchschaut → Löhne steigen sofort → Direktsprung A → C ohne jeden Beschäftigungsgewinn!' },
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-amber-300">Interaktiv: Phillips-Kurve A → B → C</div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {['A', 'B', 'C', 'R'].map((k) => (
            <button
              key={k}
              onClick={() => setStep(k)}
              className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition ${
                step === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {k === 'A' ? '1. Start A' : k === 'B' ? '2. Kurz A→B' : k === 'C' ? '3. Lang B→C' : '4. Rational'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 220" className="w-full rounded-xl bg-slate-900/90 border border-slate-800 p-2">
          <line x1="45" y1="185" x2="295" y2="185" stroke="#64748b" strokeWidth="1.5" />
          <line x1="45" y1="185" x2="45" y2="20" stroke="#64748b" strokeWidth="1.5" />
          <text x="250" y="203" fill="#94a3b8" fontSize="11">AL-Quote (u)</text>
          <text x="16" y="28" fill="#94a3b8" fontSize="11">π</text>
          {/* Long-run vertical PK */}
          <line x1="170" y1="25" x2="170" y2="185" stroke="#10b981" strokeWidth="2.2" strokeDasharray="5 4" />
          <text x="176" y="34" fill="#10b981" fontSize="10" fontWeight="bold">PK langfristig</text>
          <text x="164" y="202" fill="#10b981" fontSize="10">u*</text>
          {/* PK1 */}
          <path d="M 80 70 Q 145 145 265 170" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="260" y="164" fill="#38bdf8" fontSize="10">PK₁</text>
          {/* PK2 shifted */}
          {(step === 'C' || step === 'R') && (
            <>
              <path d="M 80 28 Q 145 103 265 128" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
              <text x="260" y="122" fill="#f43f5e" fontSize="10" fontWeight="bold">PK₂</text>
            </>
          )}
          {/* Points */}
          <circle cx="170" cy="142" r={step === 'A' ? 6 : 4.5} fill="#38bdf8" />
          <text x="178" y="148" fill="#e2e8f0" fontSize="11" fontWeight="bold">A</text>
          {(step === 'B' || step === 'C') && (
            <>
              <circle cx="115" cy="100" r={step === 'B' ? 6 : 4.5} fill="#f59e0b" />
              <text x="100" y="96" fill="#f59e0b" fontSize="11" fontWeight="bold">B</text>
            </>
          )}
          {(step === 'C' || step === 'R') && (
            <>
              <circle cx="170" cy="100" r="6" fill="#f43f5e" />
              <text x="178" y="98" fill="#f43f5e" fontSize="11" fontWeight="bold">C</text>
            </>
          )}
          {step === 'C' && <line x1="121" y1="100" x2="162" y2="100" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#arr)" />}
          {step === 'R' && <line x1="170" y1="136" x2="170" y2="108" stroke="#f43f5e" strokeWidth="2.5" />}
        </svg>
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
          <div className="font-bold text-sm text-white">{info[step].label}</div>
          <p className="text-slate-300 leading-relaxed">{info[step].text}</p>
          <div className="pt-2 border-t border-slate-800 text-amber-300">
            <strong>Klausur-Check:</strong> A→B = Bewegung <em>auf</em> der Kurve · B→C = <em>Verschiebung</em> nach oben!
          </div>
        </div>
      </div>
    </div>
  );
}

function IslmLab() {
  const [mode, setMode] = useState('normal'); // normal | liq | inv
  const [policy, setPolicy] = useState('none'); // none | fiscal | money

  const isShift = policy === 'fiscal' ? 38 : 0;
  const lmShift = policy === 'money' ? 38 : 0;

  let summary = 'Wähle Fiskalpolitik (G↑) oder Geldpolitik (M↑) und vergleiche Normalfall, Liquiditätsfalle und Investitionsfalle!';
  if (mode === 'normal' && policy === 'fiscal') summary = 'G ↑ → IS rechts → Y ↑, L ↑ → i ↑ → I ↓ (teilweises Crowding Out!).';
  if (mode === 'normal' && policy === 'money') summary = 'M ↑ → LM rechts → Geldangebotsüberschuss → i ↓ → I ↑ → Y ↑.';
  if (mode === 'liq' && policy === 'money') summary = 'LIQUIDITÄTSFALLE (LM waagerecht): Neues Geld versickert in der Spekulationskasse → i bleibt gleich → Geldpolitik WIRKUNGSLOS!';
  if (mode === 'liq' && policy === 'fiscal') summary = 'LIQUIDITÄTSFALLE: IS rechts → Y steigt VOLL, i bleibt konstant → KEIN Crowding Out!';
  if (mode === 'inv' && policy === 'money') summary = 'INVESTITIONSFALLE (IS senkrecht): LM rechts senkt zwar i, aber I reagiert nicht → Y bleibt gleich → Geldpolitik WIRKUNGSLOS!';
  if (mode === 'inv' && policy === 'fiscal') summary = 'INVESTITIONSFALLE: IS rechts → Y steigt VOLL, i steigt, verdrängt aber nichts (I zinsunelastisch)!';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-1.5">
          {[
            ['normal', 'Normalfall'],
            ['liq', 'Liquiditätsfalle (LM flach)'],
            ['inv', 'Investitionsfalle (IS steil)'],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setMode(k)}
              className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${
                mode === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {[
            ['none', 'Reset'],
            ['fiscal', 'Fiskal G ↑'],
            ['money', 'Geld M ↑'],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setPolicy(k)}
              className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${
                policy === k ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 220" className="w-full rounded-xl bg-slate-900/90 border border-slate-800 p-2">
          <line x1="40" y1="190" x2="295" y2="190" stroke="#64748b" strokeWidth="1.5" />
          <line x1="40" y1="190" x2="40" y2="20" stroke="#64748b" strokeWidth="1.5" />
          <text x="282" y="205" fill="#94a3b8" fontSize="11">Y</text>
          <text x="18" y="26" fill="#94a3b8" fontSize="11">i</text>

          {/* Base IS */}
          {mode === 'inv' ? (
            <line x1="150" y1="35" x2="150" y2="180" stroke="#38bdf8" strokeWidth="2.2" opacity={isShift ? 0.45 : 1} />
          ) : (
            <line x1="75" y1="45" x2="225" y2="175" stroke="#38bdf8" strokeWidth="2.2" opacity={isShift ? 0.45 : 1} />
          )}
          <text x="215" y="170" fill="#38bdf8" fontSize="10">IS₀</text>

          {/* Shifted IS */}
          {isShift > 0 && (
            mode === 'inv' ? (
              <line x1={150 + isShift} y1="35" x2={150 + isShift} y2="180" stroke="#f59e0b" strokeWidth="2.8" />
            ) : (
              <line x1={75 + isShift} y1="45" x2={225 + isShift} y2="175" stroke="#f59e0b" strokeWidth="2.8" />
            )
          )}

          {/* Base LM */}
          {mode === 'liq' ? (
            <path d="M 55 150 L 210 150 Q 250 150 275 55" fill="none" stroke="#10b981" strokeWidth="2.2" opacity={lmShift ? 0.45 : 1} />
          ) : (
            <line x1="75" y1="175" x2="225" y2="45" stroke="#10b981" strokeWidth="2.2" opacity={lmShift ? 0.45 : 1} />
          )}
          <text x="226" y="48" fill="#10b981" fontSize="10">LM₀</text>

          {/* Shifted LM */}
          {lmShift > 0 && (
            mode === 'liq' ? (
              <path d="M 55 150 L 245 150 Q 275 150 295 75" fill="none" stroke="#ec4899" strokeWidth="2.8" />
            ) : (
              <line x1={75 + lmShift} y1="175" x2={225 + lmShift} y2="45" stroke="#ec4899" strokeWidth="2.8" />
            )
          )}
        </svg>
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
          <div className="font-bold text-sm text-white">Wirkungskette</div>
          <p className="text-slate-200 leading-relaxed">{summary}</p>
          <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
            Merksatz: In beiden Fallen ist <strong>Geldpolitik wirkungslos</strong> und <strong>Fiskalpolitik voll wirksam</strong>!
          </div>
        </div>
      </div>
    </div>
  );
}

function AsadLab() {
  const [horizon, setHorizon] = useState('short');
  const [pol, setPol] = useState('fiscal');

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-1.5">
          <button onClick={() => setHorizon('short')} className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${horizon === 'short' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>Kurzfristig (w̄ starr)</button>
          <button onClick={() => setHorizon('long')} className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${horizon === 'long' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>Langfristig (AS senkrecht)</button>
        </div>
        <div className="flex gap-1.5">
          <button onClick={() => setPol('fiscal')} className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${pol === 'fiscal' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'}`}>Fiskal G ↑</button>
          <button onClick={() => setPol('money')} className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${pol === 'money' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'}`}>Geld M ↑</button>
        </div>
      </div>
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
          <div className="text-slate-400">Reales BIP (Y)</div>
          <div className={`text-lg font-bold mt-1 ${horizon === 'short' ? 'text-emerald-400' : 'text-amber-300'}`}>
            {horizon === 'short' ? 'Y ↑ steigt' : 'Y = Y* konstant!'}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
          <div className="text-slate-400">Preisniveau (p)</div>
          <div className="text-lg font-bold mt-1 text-rose-400">p ↑ steigt {horizon === 'long' ? 'stark' : ''}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
          <div className="text-slate-400">Zins (i) & Effekt</div>
          <div className="text-sm font-bold mt-1.5 text-sky-300">
            {horizon === 'short' && pol === 'fiscal' && 'i ↑ (teilw. Crowding Out)'}
            {horizon === 'short' && pol === 'money' && 'i ↓ (Expansiv wirkt)'}
            {horizon === 'long' && pol === 'fiscal' && 'i ↑↑ (100 % Crowding Out!)'}
            {horizon === 'long' && pol === 'money' && 'i konstant (Geld neutral!)'}
          </div>
        </div>
      </div>
    </div>
  );
}

function BleicherLab() {
  const [selected, setSelected] = useState('strat-str');
  const cells = {
    'norm-str': { title: 'Normativ / Strukturen', term: 'Unternehmensverfassung', bayer: 'AG mit mitbestimmtem Aufsichtsrat (20 Mitglieder), DCGK', goal: 'Legitimität' },
    'norm-akt': { title: 'Normativ / Aktivitäten', term: 'Unternehmenspolitik & Missionen', bayer: 'Mission „Science for a better life“, Vision „Health for all, Hunger for none“', goal: 'Legitimität' },
    'norm-ver': { title: 'Normativ / Verhalten', term: 'Unternehmenskultur', bayer: 'Werte LIFE (Leadership, Integrity, Flexibility, Efficiency), Eigenverantwortung', goal: 'Legitimität' },
    'strat-str': { title: 'Strategisch / Strukturen', term: 'Organisations- & Managementsysteme', bayer: 'DSO: 50 % weniger Managementebenen (Original Bayer-Aufgabe 2: 2 P.!)', goal: 'Effektivität' },
    'strat-akt': { title: 'Strategisch / Aktivitäten', term: 'Strategische Programme', bayer: 'Pharma-Pipeline ausbauen, Nettofinanzverschuldung abbauen, Rechtsstreit beilegen', goal: 'Effektivität' },
    'strat-ver': { title: 'Strategisch / Verhalten', term: 'Problemverhalten', bayer: 'Schneller testen, lernen und offen über Fehler sprechen', goal: 'Effektivität' },
    'op-str': { title: 'Operativ / Strukturen', term: 'Prozesse & Dispositionssysteme', bayer: '90-Tage-Zyklen statt Jahresplanung (FALLE: operativ, NICHT strategisch!)', goal: 'Effizienz' },
    'op-akt': { title: 'Operativ / Aktivitäten', term: 'Aufträge & Tagesgeschäft', bayer: 'Konkrete Teamziele je 90-Tage-Zyklus abarbeiten', goal: 'Effizienz' },
    'op-ver': { title: 'Operativ / Verhalten', term: 'Leistungs- & Kooperationsverhalten', bayer: 'Funktionsübergreifende Teams, Führungskräfte als Coaches („span of coaching“)', goal: 'Effizienz' },
  };
  const active = cells[selected];

  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold text-indigo-300">Interaktiv: St. Galler 9-Felder-Matrix (Klicke ein Feld!)</div>
      <div className="grid grid-cols-4 gap-1.5 text-xs">
        <div />
        <div className="text-center font-semibold text-slate-400 py-1">Strukturen</div>
        <div className="text-center font-semibold text-slate-400 py-1">Aktivitäten</div>
        <div className="text-center font-semibold text-slate-400 py-1">Verhalten</div>
        {[
          ['norm', 'Normativ', 'Legitimität'],
          ['strat', 'Strategisch', 'Effektivität'],
          ['op', 'Operativ', 'Effizienz'],
        ].map(([row, label, goal]) => (
          <React.Fragment key={row}>
            <div className="flex flex-col justify-center pr-1 text-right">
              <span className="font-bold text-slate-200">{label}</span>
              <span className="text-[10px] text-indigo-400">{goal}</span>
            </div>
            {['str', 'akt', 'ver'].map((col) => {
              const key = `${row}-${col}`;
              const isSel = selected === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelected(key)}
                  className={`p-2 rounded-lg border text-left transition cursor-pointer ${
                    isSel
                      ? 'bg-indigo-500/25 border-indigo-400 text-white shadow-sm'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="font-semibold text-[11px] leading-tight">{cells[key].term}</div>
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs space-y-1">
        <div className="font-bold text-indigo-200">{active.title} · Ziel: {active.goal}</div>
        <div className="text-slate-200"><strong>Fachbegriff:</strong> {active.term}</div>
        <div className="text-slate-300"><strong>Bayer-Beispiel:</strong> {active.bayer}</div>
      </div>
    </div>
  );
}

function FiedlerLab() {
  const [rel, setRel] = useState(true); // gut
  const [task, setTask] = useState(false); // niedrig (Bayer DSO default!)
  const [power, setPower] = useState(false); // schwach

  const octant = (rel ? 0 : 4) + (task ? 0 : 2) + (power ? 0 : 1) + 1;
  const isRelationStyle = octant >= 4 && octant <= 7;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-indigo-300">Interaktiv: Fiedlers 8-Oktanten-Rechner</div>
        <button
          onClick={() => { setRel(true); setTask(false); setPower(false); }}
          className="text-xs px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 cursor-pointer"
        >
          Preset: Bayer DSO-Team (Oktant 4)
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <button onClick={() => setRel(!rel)} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left cursor-pointer hover:border-indigo-500">
          <div className="text-slate-400">1. Beziehung</div>
          <div className={`font-bold text-sm mt-0.5 ${rel ? 'text-emerald-400' : 'text-rose-400'}`}>{rel ? 'Gut' : 'Schlecht'}</div>
        </button>
        <button onClick={() => setTask(!task)} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left cursor-pointer hover:border-indigo-500">
          <div className="text-slate-400">2. Aufgabenstruktur</div>
          <div className={`font-bold text-sm mt-0.5 ${task ? 'text-emerald-400' : 'text-amber-400'}`}>{task ? 'Hoch (klar)' : 'Niedrig (unklar)'}</div>
        </button>
        <button onClick={() => setPower(!power)} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left cursor-pointer hover:border-indigo-500">
          <div className="text-slate-400">3. Positionsmacht</div>
          <div className={`font-bold text-sm mt-0.5 ${power ? 'text-emerald-400' : 'text-amber-400'}`}>{power ? 'Stark' : 'Schwach'}</div>
        </button>
      </div>
      <div className={`p-3.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${
        isRelationStyle ? 'bg-violet-500/15 border-violet-500/40' : 'bg-sky-500/15 border-sky-500/40'
      }`}>
        <div>
          <div className="text-slate-400">Ergebnis nach Fiedler (1967):</div>
          <div className="text-base font-bold text-white mt-0.5">
            Oktant {octant} → {isRelationStyle ? 'Beziehungsorientierter Stil (hoher LPC ≥ 64)' : 'Aufgabenorientierter Stil (niedriger LPC ≤ 57)'}
          </div>
        </div>
        <div className="text-slate-300 max-w-xs">
          <strong>Fiedler-Regel:</strong> Stil ist fix! Passt er nicht, ändere die <em>Situation</em> (nicht die Persönlichkeit).
        </div>
      </div>
    </div>
  );
}

function DupontEvaLab() {
  const [ebit, setEbit] = useState(23);
  const [tax, setTax] = useState(7);
  const [beta, setBeta] = useState(1.5);
  const [capital, setCapital] = useState(160);

  const nopat = ebit - tax;
  const ke = 3 + beta * (7 - 3); // rf=3%, rm=7%
  const wacc = ke * 0.5 + 6 * 0.5;
  const capCost = (wacc / 100) * capital;
  const eva = nopat - capCost;

  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-indigo-300">Live-Simulator: CAPM → WACC → EVA (Value GmbH)</span>
        <button onClick={() => { setEbit(23); setTax(7); setBeta(1.5); setCapital(160); }} className="flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer">
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <label className="p-2 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">EBIT: <strong className="text-white">{ebit} M</strong></div>
          <input type="range" min="10" max="40" value={ebit} onChange={(e) => setEbit(+e.target.value)} className="w-full accent-indigo-500 mt-1" />
        </label>
        <label className="p-2 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Beta (β): <strong className="text-white">{beta.toFixed(1)}</strong></div>
          <input type="range" min="0.5" max="2.5" step="0.1" value={beta} onChange={(e) => setBeta(+e.target.value)} className="w-full accent-indigo-500 mt-1" />
        </label>
        <label className="p-2 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Kapital: <strong className="text-white">{capital} M</strong></div>
          <input type="range" min="80" max="240" step="10" value={capital} onChange={(e) => setCapital(+e.target.value)} className="w-full accent-indigo-500 mt-1" />
        </label>
        <div className={`p-2 rounded-lg border text-center flex flex-col justify-center ${eva >= 0 ? 'bg-emerald-500/15 border-emerald-500/40' : 'bg-rose-500/15 border-rose-500/40'}`}>
          <div className="text-slate-300">EVA</div>
          <div className={`text-base font-bold font-mono ${eva >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
            {eva >= 0 ? '+' : ''}{eva.toFixed(1)} M€
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2 rounded bg-slate-900/70 border border-slate-800">k_e (CAPM): <strong>{ke.toFixed(1)} %</strong></div>
        <div className="p-2 rounded bg-slate-900/70 border border-slate-800">WACC (50/50): <strong>{wacc.toFixed(2)} %</strong></div>
        <div className="p-2 rounded bg-slate-900/70 border border-slate-800">NOPAT: <strong>{nopat} M€</strong></div>
      </div>
    </div>
  );
}

function EarnedValueLab() {
  const [bac, setBac] = useState(10000);
  const [planPct, setPlanPct] = useState(75);
  const [donePct, setDonePct] = useState(82);
  const [ac, setAc] = useState(8500);

  const pv = (planPct / 100) * bac;
  const ev = (donePct / 100) * bac;
  const cv = ev - ac;
  const sv = ev - pv;
  const cpi = ac > 0 ? ev / ac : 0;
  const spi = pv > 0 ? ev / pv : 0;

  return (
    <div className="space-y-3 text-xs">
      <div className="text-sm font-semibold text-emerald-300">Live-Rechner: Earned Value (EV steht immer vorne!)</div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <label className="p-2 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">BAC: <strong className="text-white">{bac} €</strong></div>
          <input type="range" min="5000" max="20000" step="1000" value={bac} onChange={(e) => setBac(+e.target.value)} className="w-full accent-emerald-500 mt-1" />
        </label>
        <label className="p-2 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">% Geplant: <strong className="text-white">{planPct} %</strong></div>
          <input type="range" min="10" max="100" value={planPct} onChange={(e) => setPlanPct(+e.target.value)} className="w-full accent-emerald-500 mt-1" />
        </label>
        <label className="p-2 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">% Fertig: <strong className="text-white">{donePct} %</strong></div>
          <input type="range" min="10" max="100" value={donePct} onChange={(e) => setDonePct(+e.target.value)} className="w-full accent-emerald-500 mt-1" />
        </label>
        <label className="p-2 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">AC (Ist): <strong className="text-white">{ac} €</strong></div>
          <input type="range" min="2000" max="15000" step="250" value={ac} onChange={(e) => setAc(+e.target.value)} className="w-full accent-emerald-500 mt-1" />
        </label>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">CV = EV − AC</div>
          <div className={`text-sm font-bold font-mono ${cv >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{cv >= 0 ? '+' : ''}{Math.round(cv)} €</div>
          <div className="text-[10px] text-slate-400">{cv >= 0 ? 'Under budget' : 'Over budget!'}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">SV = EV − PV</div>
          <div className={`text-sm font-bold font-mono ${sv >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{sv >= 0 ? '+' : ''}{Math.round(sv)} €</div>
          <div className="text-[10px] text-slate-400">{sv >= 0 ? 'Ahead of schedule' : 'Behind schedule!'}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">CPI = EV / AC</div>
          <div className={`text-sm font-bold font-mono ${cpi >= 1 ? 'text-emerald-400' : 'text-rose-400'}`}>{cpi.toFixed(3)}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400">SPI = EV / PV</div>
          <div className={`text-sm font-bold font-mono ${spi >= 1 ? 'text-emerald-400' : 'text-rose-400'}`}>{spi.toFixed(3)}</div>
        </div>
      </div>
    </div>
  );
}

function SalienceLab() {
  const [p, setP] = useState(false);
  const [l, setL] = useState(true);
  const [u, setU] = useState(true);

  const map = {
    '100': { name: 'Dormant', ex: 'Prospective customers (Macht, aber kein Druck)' },
    '010': { name: 'Discretionary', ex: 'Recipients of corporate charity' },
    '001': { name: 'Demanding', ex: 'Sole demonstrator (laut, aber ohne Macht/Legitimität)' },
    '110': { name: 'Dominant', ex: 'Employees, customers, owners, banks' },
    '101': { name: 'Dangerous ⚠️', ex: 'Wildcat strikes (Power + Urgency, NO legitimacy!)' },
    '011': { name: 'Dependent ⚠️', ex: 'Local residents relying on press/lobby (NO power!)' },
    '111': { name: 'DEFINITIVE 🔥', ex: 'Shareholders demanding instant CEO change → communicate IMMEDIATELY!' },
    '000': { name: 'Non-Stakeholder', ex: 'Wähle mindestens 1 Attribut aus!' },
  };
  const key = `${p ? 1 : 0}${l ? 1 : 0}${u ? 1 : 0}`;
  const res = map[key];

  return (
    <div className="space-y-3 text-xs">
      <div className="text-sm font-semibold text-pink-300">Interaktiv: Stakeholder Salience Model (Cornelissen)</div>
      <div className="flex flex-wrap gap-2">
        {[
          ['Power', p, setP],
          ['Legitimacy', l, setL],
          ['Urgency', u, setU],
        ].map(([label, val, setter]) => (
          <button
            key={label}
            onClick={() => setter(!val)}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer border transition ${
              val ? 'bg-pink-500 text-white border-pink-400' : 'bg-slate-900 text-slate-400 border-slate-700'
            }`}
          >
            {val ? '✓ ' : '+ '}{label}
          </button>
        ))}
      </div>
      <div className="p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30">
        <div className="text-base font-bold text-white">{res.name}</div>
        <div className="text-slate-300 mt-1"><strong>Beispiel (Folie):</strong> {res.ex}</div>
      </div>
    </div>
  );
}

function ScrumLab() {
  const [item, setItem] = useState('po');
  const data = {
    po: { title: 'Product Owner (1 Person!)', desc: 'Maximiert den Produktwert, ordnet Product Backlog, kommuniziert Product Goal. Darf als EINZIGER einen Sprint abbrechen!' },
    dev: { title: 'Developers', desc: 'Erstellen Sprint Backlog, schätzen (Sizing), sichern Qualität via Definition of Done. Das Daily Scrum gehört IHNEN!' },
    sm: { title: 'Scrum Master (Servant Leader)', desc: 'Coacht Team, PO und Organisation, veranlasst Beseitigung von Impediments. Leitet NICHT das Daily und priorisiert NICHT das Backlog!' },
    art: { title: '3 Artefakte → 3 Commitments', desc: 'Product Backlog → Product Goal | Sprint Backlog → Sprint Goal | Increment → Definition of Done (DoD). Burndown ist KEIN Artefakt!' },
    ev: { title: 'Events (Max-Timebox 1-Monats-Sprint)', desc: 'Sprint Planning (8h) · Daily Scrum (15m) · Sprint Review (4h) · Sprint Retrospective (3h). Alles sind MAXIMALwerte!' },
  };
  return (
    <div className="space-y-3 text-xs">
      <div className="text-sm font-semibold text-emerald-300">Interaktiv: Scrum-Guide-Explorer (Null-Fehler-Check)</div>
      <div className="flex flex-wrap gap-1.5">
        {[
          ['po', 'Product Owner'],
          ['dev', 'Developers'],
          ['sm', 'Scrum Master'],
          ['art', 'Artefakte & Commitments'],
          ['ev', 'Events & Timeboxes'],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setItem(k)}
            className={`px-2.5 py-1.5 rounded-lg font-medium cursor-pointer ${
              item === k ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <div className="font-bold text-sm text-white">{data[item].title}</div>
        <p className="text-slate-200 mt-1 leading-relaxed">{data[item].desc}</p>
      </div>
    </div>
  );
}

function DbWaterfallLab() {
  const [grossabnehmer, setGrossabnehmer] = useState(false);
  const preis = 3000;
  const varMat = 350;
  const varFert = 500;
  const transp = grossabnehmer ? 0 : 50;
  const absatz = 10000;
  const db1St = preis - varMat - varFert - transp;
  const db1 = (db1St * absatz) / 1e6;
  const db2 = db1 - 12;
  const db3 = db2 - 3;
  const db4 = db3 - 2;
  const db5 = db4 - 2.5;

  const steps = [
    { name: 'DB I (nach var. Kosten)', val: db1, color: 'bg-cyan-500' },
    { name: 'DB II (− Erzeugnisfix 12)', val: db2, color: 'bg-sky-500' },
    { name: 'DB III (− Werbung 3)', val: db3, color: 'bg-blue-500' },
    { name: 'DB IV (− Entwicklung 2)', val: db4, color: 'bg-indigo-500' },
    { name: 'DB V (− Forsch./Vertr./Verw. 2,5)', val: db5, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-cyan-300">Interaktiv: DB-Treppe I bis V (10.000 Stück à 3.000 €)</div>
        <button
          onClick={() => setGrossabnehmer(!grossabnehmer)}
          className={`px-3 py-1 rounded-lg font-semibold cursor-pointer border ${
            grossabnehmer ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-800 text-slate-200 border-slate-700'
          }`}
        >
          {grossabnehmer ? 'Großabnehmer (0 € Transport ✓)' : 'Normaler Markt (50 € Transport)'}
        </button>
      </div>
      <div className="space-y-2">
        {steps.map((s) => (
          <div key={s.name} className="space-y-0.5">
            <div className="flex justify-between text-slate-300">
              <span>{s.name}</span>
              <span className="font-mono font-bold text-white">{s.val.toFixed(2)} MEUR</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div className={`h-full ${s.color} transition-all duration-300`} style={{ width: `${Math.max(4, (s.val / 22) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="text-cyan-200 bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-2">
        DB I pro Stück: <strong>{db1St.toLocaleString('de-DE')} €</strong> · Summe aller DB V = Betriebsergebnis der GuV!
      </div>
    </div>
  );
}

export default function InteractiveDiagrams({ diagramId }) {
  if (!diagramId) return null;
  return (
    <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
        <Sliders className="w-3.5 h-3.5" /> Interaktives SimpleClub-Lab
      </div>
      {diagramId === 'pigou' && <PigouLab />}
      {diagramId === 'phillips' && <PhillipsLab />}
      {diagramId === 'islm' && <IslmLab />}
      {diagramId === 'asad' && <AsadLab />}
      {diagramId === 'bleicher' && <BleicherLab />}
      {diagramId === 'fiedler' && <FiedlerLab />}
      {diagramId === 'dupont-eva' && <DupontEvaLab />}
      {diagramId === 'scrum' && <ScrumLab />}
      {diagramId === 'earned-value' && <EarnedValueLab />}
      {diagramId === 'salience' && <SalienceLab />}
      {diagramId === 'db-waterfall' && <DbWaterfallLab />}
    </div>
  );
}
