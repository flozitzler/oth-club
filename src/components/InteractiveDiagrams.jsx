import React, { useState } from 'react';
import { Sliders, RotateCcw, Sparkles } from 'lucide-react';

function PigouLab() {
  const [tax, setTax] = useState(0); // 0 to 100% of EGK
  // Mathematically exact line equations:
  // Demand D: (65, 45) -> (265, 180) => y = 45 + 0.675 * (x - 65)
  // Private GK: (65, 180) -> (255, 85) => y = 180 - 0.5 * (x - 65)
  // Social SGK = GK shifted up by 52px: (65, 128) -> (255, 33) => y = 128 - 0.5 * (x - 65)
  // Market equilibrium M (tax=0): 45 + 0.675*d = 180 - 0.5*d => d = 135/1.175 = 114.89 => (179.9, 122.6)
  // Social optimum E* (tax=100):  45 + 0.675*d = 128 - 0.5*d => d =  83/1.175 =  70.64 => (135.6,  92.7)
  const shift = (tax / 100) * 52;
  const dEq = (135 - shift) / 1.175;
  const eqX = 65 + dEq;
  const eqY = 45 + 0.675 * dEq;
  const sgkAtEqY = 128 - 0.5 * dEq;
  const optX = 65 + 83 / 1.175; // 135.64
  const optY = 45 + 0.675 * (83 / 1.175); // 92.68

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-amber-300">Interaktiv: Pigou-Steuer internalisiert externe Kosten</div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Steuer t:</span>
          <input type="range" min="0" max="100" value={tax} onChange={(e) => setTax(+e.target.value)} className="w-32 accent-amber-500 cursor-pointer" />
          <span className="font-mono text-amber-300 w-20">{tax === 100 ? 't = EGK ✓' : `${tax} % EGK`}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 220" className="w-full rounded-xl bg-slate-900/90 border border-slate-800 p-2">
          {/* Axes */}
          <line x1="40" y1="190" x2="295" y2="190" stroke="#64748b" strokeWidth="1.5" />
          <line x1="40" y1="190" x2="40" y2="20" stroke="#64748b" strokeWidth="1.5" />
          <text x="292" y="206" fill="#94a3b8" fontSize="11" textAnchor="end">x (Menge)</text>
          <text x="14" y="26" fill="#94a3b8" fontSize="11">p</text>
          {/* Demand */}
          <line x1="65" y1="45" x2="265" y2="180" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="255" y="170" fill="#38bdf8" fontSize="11" fontWeight="bold">D (GN)</text>
          {/* Private GK */}
          <line x1="65" y1="180" x2="255" y2="85" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <text x="242" y="101" fill="#94a3b8" fontSize="10">GK (privat)</text>
          {/* Social SGK */}
          <line x1="65" y1="128" x2="255" y2="33" stroke="#f43f5e" strokeWidth="2.2" />
          <text x="200" y="30" fill="#f43f5e" fontSize="10" fontWeight="bold">SGK = GK+EGK</text>
          {/* Current Shifted Supply (GK + t) */}
          <line x1="65" y1={180 - shift} x2="255" y2={85 - shift} stroke="#f59e0b" strokeWidth="2.8" />
          {/* Exact Welfare Loss Triangle (anchored on E*, current eq, and SGK at eqX!) */}
          {tax < 98 && (
            <polygon
              points={`${optX.toFixed(1)},${optY.toFixed(1)} ${eqX.toFixed(1)},${eqY.toFixed(1)} ${eqX.toFixed(1)},${sgkAtEqY.toFixed(1)}`}
              fill="#f43f5e"
              fillOpacity="0.34"
            />
          )}
          {/* Exact Optimum E* (on D ∩ SGK) */}
          <circle cx={optX} cy={optY} r="4.5" fill="#10b981" />
          <text x={optX - 16} y={optY - 7} fill="#10b981" fontSize="10.5" fontWeight="bold">E*</text>
          <line x1={optX} y1={optY} x2={optX} y2="190" stroke="#10b981" strokeDasharray="3 3" strokeWidth="1" opacity="0.65" />
          {/* Current equilibrium (on D ∩ (GK+t)) */}
          <circle cx={eqX} cy={eqY} r="5.5" fill="#f59e0b" />
          <line x1={eqX} y1={eqY} x2={eqX} y2="190" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="40" y1={eqY} x2={eqX} y2={eqY} stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1.2" />
          <text x={eqX} y="204" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">{tax === 100 ? 'x*' : 'x_M'}</text>
          <text x="35" y={eqY + 4} fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="end">{tax === 100 ? 'p*' : 'p_M'}</text>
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
  // Exact quadratic Bezier points on PK1: M 85 60 Q 150 142 270 166
  // At t=0.52: x = 0.2304*85 + 0.4992*150 + 0.2704*270 = 167.5, y = 0.2304*60 + 0.4992*142 + 0.2704*166 = 129.6 -> A=(168, 130)
  // At t=0.22: x = 0.6084*85 + 0.3432*150 + 0.0484*270 = 116.3, y = 0.6084*60 + 0.3432*142 + 0.0484*166 = 93.3  -> B=(116, 93)
  // PK2 shifted UP by 37px: M 85 23 Q 150 105 270 129 => at x=168, y = 130 - 37 = 93 -> C=(168, 93)! Exact!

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
          <defs>
            <marker id="pk-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#f59e0b" />
            </marker>
            <marker id="pk-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#f43f5e" />
            </marker>
          </defs>
          <line x1="45" y1="185" x2="295" y2="185" stroke="#64748b" strokeWidth="1.5" />
          <line x1="45" y1="185" x2="45" y2="18" stroke="#64748b" strokeWidth="1.5" />
          <text x="292" y="203" fill="#94a3b8" fontSize="11" textAnchor="end">AL-Quote (u)</text>
          <text x="16" y="26" fill="#94a3b8" fontSize="11">π</text>
          {/* Long-run vertical PK at u* = 168 */}
          <line x1="168" y1="22" x2="168" y2="185" stroke="#10b981" strokeWidth="2.2" strokeDasharray="5 4" />
          <text x="174" y="32" fill="#10b981" fontSize="10" fontWeight="bold">PK langfristig</text>
          <text x="168" y="202" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">u*</text>
          {/* PK1 */}
          <path d="M 85 60 Q 150 142 270 166" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="266" y="160" fill="#38bdf8" fontSize="10" fontWeight="bold">PK₁</text>
          {/* PK2 shifted UP by 37px */}
          {(step === 'C' || step === 'R') && (
            <>
              <path d="M 85 23 Q 150 105 270 129" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
              <text x="266" y="123" fill="#f43f5e" fontSize="10" fontWeight="bold">PK₂</text>
            </>
          )}
          {/* Dashed guides */}
          <line x1="45" y1="130" x2="168" y2="130" stroke="#64748b" strokeDasharray="3 3" strokeWidth="1" />
          <text x="40" y="134" fill="#94a3b8" fontSize="10" textAnchor="end">π₀</text>
          {step !== 'A' && (
            <>
              <line x1="45" y1="93" x2="168" y2="93" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1" />
              <text x="40" y="97" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="end">π₁</text>
            </>
          )}
          {/* Point A (exact on PK1 & u*) */}
          <circle cx="168" cy="130" r={step === 'A' ? 6 : 4.5} fill="#38bdf8" />
          <text x="176" y="136" fill="#e2e8f0" fontSize="11" fontWeight="bold">A</text>
          {/* Point B (exact on PK1) */}
          {(step === 'B' || step === 'C') && (
            <>
              <circle cx="116" cy="93" r={step === 'B' ? 6 : 4.5} fill="#f59e0b" />
              <text x="103" y="89" fill="#f59e0b" fontSize="11" fontWeight="bold">B</text>
              <line x1="116" y1="93" x2="116" y2="185" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1" />
              <text x="116" y="202" fill="#f59e0b" fontSize="10" textAnchor="middle">u₁</text>
              <line x1="160" y1="125" x2="124" y2="99" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#pk-arr-amber)" />
            </>
          )}
          {/* Point C (exact on PK2 & u*) */}
          {(step === 'C' || step === 'R') && (
            <>
              <circle cx="168" cy="93" r="6" fill="#f43f5e" />
              <text x="176" y="90" fill="#f43f5e" fontSize="11" fontWeight="bold">C</text>
            </>
          )}
          {step === 'C' && <line x1="123" y1="93" x2="159" y2="93" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#pk-arr-rose)" />}
          {step === 'R' && <line x1="168" y1="123" x2="168" y2="102" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#pk-arr-rose)" />}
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

  const isShift = policy === 'fiscal' ? 40 : 0;
  const lmShift = policy === 'money' ? 40 : 0;

  // Exact equilibria for all 3 modes:
  // Normal: IS0 (75,45)->(225,175) y = 45 + (130/150)*(x-75); LM0 (75,175)->(225,45) y = 175 - (130/150)*(x-75)
  //   E0 = (150, 110). IS+40 -> E1 = (170, 92.7). LM+40 -> E1 = (170, 127.3).
  // Liq: LM flat at y=150 for x in [55..210]; IS0 intersects y=150 at x = 75 + (105*150/130) = 196.1 -> wait shift IS0 left so both fit cleanly:
  //   In liq mode use IS0: (65,45)->(195,175) (slope 1): y=150 at x=170; IS1 (+40) at x=210 (still flat LM -> i constant, Y rises full!).
  // Inv: IS0 vertical at x=150; LM0 (75,175)->(225,45) at x=150 -> y=110.
  //   IS1 (+40) at x=190 -> y = 175 - (130/150)*(115) = 75.3. LM1 (+40) at x=150 -> y = 175 - (130/150)*(35) = 144.7 (Y unchanged!).
  let e0 = { x: 150, y: 110 };
  let e1 = null;
  if (mode === 'normal') {
    e0 = { x: 150, y: 110 };
    if (policy === 'fiscal') e1 = { x: 170, y: 92.7 };
    if (policy === 'money') e1 = { x: 170, y: 127.3 };
  } else if (mode === 'liq') {
    e0 = { x: 155, y: 150 };
    if (policy === 'fiscal') e1 = { x: 195, y: 150 };
    if (policy === 'money') e1 = { x: 155, y: 150 };
  } else if (mode === 'inv') {
    e0 = { x: 150, y: 110 };
    if (policy === 'fiscal') e1 = { x: 190, y: 75.3 };
    if (policy === 'money') e1 = { x: 150, y: 144.7 };
  }

  let summary = 'Wähle Fiskalpolitik (G↑) oder Geldpolitik (M↑) und vergleiche Normalfall, Liquiditätsfalle und Investitionsfalle!';
  if (mode === 'normal' && policy === 'fiscal') summary = 'G ↑ → IS rechts → Y ↑, L ↑ → i ↑ → I ↓ (teilweises Crowding Out: Y steigt weniger als ohne Zinsanstieg!).';
  if (mode === 'normal' && policy === 'money') summary = 'M ↑ → LM rechts → Geldangebotsüberschuss → i ↓ → I ↑ → Y ↑.';
  if (mode === 'liq' && policy === 'money') summary = 'LIQUIDITÄTSFALLE (LM waagerecht): Neues Geld versickert in der Spekulationskasse → i bleibt gleich, Y bleibt gleich → Geldpolitik WIRKUNGSLOS!';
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
          <text x="288" y="205" fill="#94a3b8" fontSize="11" textAnchor="end">Y (BIP)</text>
          <text x="18" y="26" fill="#94a3b8" fontSize="11">i</text>

          {/* Base IS */}
          {mode === 'inv' ? (
            <>
              <line x1="150" y1="35" x2="150" y2="185" stroke="#38bdf8" strokeWidth="2.4" opacity={isShift ? 0.45 : 1} />
              <text x="142" y="42" fill="#38bdf8" fontSize="10" textAnchor="end">IS₀</text>
            </>
          ) : mode === 'liq' ? (
            <>
              <line x1="55" y1="50" x2="180" y2="175" stroke="#38bdf8" strokeWidth="2.4" opacity={isShift ? 0.45 : 1} />
              <text x="60" y="46" fill="#38bdf8" fontSize="10">IS₀</text>
            </>
          ) : (
            <>
              <line x1="75" y1="45" x2="225" y2="175" stroke="#38bdf8" strokeWidth="2.4" opacity={isShift ? 0.45 : 1} />
              <text x="215" y="172" fill="#38bdf8" fontSize="10">IS₀</text>
            </>
          )}

          {/* Shifted IS */}
          {isShift > 0 && (
            mode === 'inv' ? (
              <>
                <line x1={150 + isShift} y1="35" x2={150 + isShift} y2="185" stroke="#f59e0b" strokeWidth="2.8" />
                <text x={154 + isShift} y="42" fill="#f59e0b" fontSize="10" fontWeight="bold">IS₁</text>
              </>
            ) : mode === 'liq' ? (
              <>
                <line x1={55 + isShift} y1="50" x2={180 + isShift} y2="175" stroke="#f59e0b" strokeWidth="2.8" />
                <text x={60 + isShift} y="46" fill="#f59e0b" fontSize="10" fontWeight="bold">IS₁</text>
              </>
            ) : (
              <>
                <line x1={75 + isShift} y1="45" x2={225 + isShift} y2="175" stroke="#f59e0b" strokeWidth="2.8" />
                <text x={215 + isShift} y="172" fill="#f59e0b" fontSize="10" fontWeight="bold">IS₁</text>
              </>
            )
          )}

          {/* Base LM */}
          {mode === 'liq' ? (
            <path d="M 48 150 L 215 150 Q 250 150 278 55" fill="none" stroke="#10b981" strokeWidth="2.4" opacity={lmShift ? 0.45 : 1} />
          ) : (
            <line x1="75" y1="175" x2="225" y2="45" stroke="#10b981" strokeWidth="2.4" opacity={lmShift ? 0.45 : 1} />
          )}
          <text x={mode === 'liq' ? 268 : 226} y="48" fill="#10b981" fontSize="10">LM₀</text>

          {/* Shifted LM */}
          {lmShift > 0 && (
            mode === 'liq' ? (
              <>
                <path d="M 48 150 L 245 150 Q 272 150 294 82" fill="none" stroke="#ec4899" strokeWidth="2.8" />
                <text x="278" y="76" fill="#ec4899" fontSize="10" fontWeight="bold">LM₁</text>
              </>
            ) : (
              <>
                <line x1={75 + lmShift} y1="175" x2={225 + lmShift} y2="45" stroke="#ec4899" strokeWidth="2.8" />
                <text x={226 + lmShift} y="48" fill="#ec4899" fontSize="10" fontWeight="bold">LM₁</text>
              </>
            )
          )}

          {/* Exact Equilibria E0 & E1 */}
          <line x1={e0.x} y1={e0.y} x2={e0.x} y2="190" stroke="#64748b" strokeDasharray="3 3" strokeWidth="1" />
          <line x1="40" y1={e0.y} x2={e0.x} y2={e0.y} stroke="#64748b" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx={e0.x} cy={e0.y} r="4.5" fill="#38bdf8" />
          <text x={e0.x} y="204" fill="#38bdf8" fontSize="10" textAnchor="middle">Y₀</text>
          <text x="35" y={e0.y + 3} fill="#38bdf8" fontSize="10" textAnchor="end">i₀</text>

          {e1 && (
            <>
              <line x1={e1.x} y1={e1.y} x2={e1.x} y2="190" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1.2" />
              <line x1="40" y1={e1.y} x2={e1.x} y2={e1.y} stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1.2" />
              <circle cx={e1.x} cy={e1.y} r="5.5" fill={policy === 'fiscal' ? '#f59e0b' : '#ec4899'} />
              {Math.abs(e1.x - e0.x) > 5 && (
                <text x={e1.x} y="204" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">Y₁</text>
              )}
              {Math.abs(e1.y - e0.y) > 5 && (
                <text x="35" y={e1.y + 3} fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="end">i₁</text>
              )}
            </>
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

  // Exact AS-AD geometry:
  // AD0: (75, 45) -> (235, 175) => y = 45 + 0.8125*(x - 75)
  // AD1 (shifted right +40): (115, 45) -> (275, 175) => y = 45 + 0.8125*(x - 115)
  // Short-run AS: (75, 175) -> (255, 55) => y = 175 - 0.6667*(x - 75)
  //   E0 = AD0 ∩ AS_short: 1.4792*(x - 75) = 130 => x = 162.9, y = 116.4
  //   E_short = AD1 ∩ AS_short: (115-75)*0.8125 = 32.5 => 1.4792*(x-75) = 162.5 => x = 184.9, y = 101.8
  // Long-run vertical AS at Y* = 162.9:
  //   E_long = AD1 at x=162.9 => y = 45 + 0.8125*(47.9) = 83.9 (Y stays Y*, P jumps high!)
  const e0 = { x: 162.9, y: 116.4 };
  const eNew = horizon === 'short' ? { x: 184.9, y: 101.8 } : { x: 162.9, y: 83.9 };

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 220" className="w-full rounded-xl bg-slate-900/90 border border-slate-800 p-2">
          <line x1="40" y1="190" x2="295" y2="190" stroke="#64748b" strokeWidth="1.5" />
          <line x1="40" y1="190" x2="40" y2="20" stroke="#64748b" strokeWidth="1.5" />
          <text x="290" y="205" fill="#94a3b8" fontSize="11" textAnchor="end">Y (reales BIP)</text>
          <text x="15" y="26" fill="#94a3b8" fontSize="11">P</text>

          {/* Long-run vertical AS at Y* */}
          <line x1={e0.x} y1="25" x2={e0.x} y2="190" stroke="#10b981" strokeWidth={horizon === 'long' ? 2.8 : 1.8} strokeDasharray={horizon === 'long' ? undefined : '5 4'} />
          <text x={e0.x + 6} y="34" fill="#10b981" fontSize="10" fontWeight="bold">AS lang (Y*)</text>

          {/* Short-run upward AS */}
          <line x1="75" y1="175" x2="255" y2="55" stroke="#94a3b8" strokeWidth={horizon === 'short' ? 2.6 : 1.5} opacity={horizon === 'short' ? 1 : 0.4} />
          <text x="242" y="52" fill="#cbd5e1" fontSize="10">AS kurz</text>

          {/* AD0 & AD1 */}
          <line x1="75" y1="45" x2="235" y2="175" stroke="#38bdf8" strokeWidth="2.2" opacity="0.55" />
          <text x="72" y="40" fill="#38bdf8" fontSize="10">AD₀</text>
          <line x1="115" y1="45" x2="275" y2="175" stroke="#f59e0b" strokeWidth="2.8" />
          <text x="115" y="40" fill="#f59e0b" fontSize="10" fontWeight="bold">AD₁ ({pol === 'fiscal' ? 'G↑' : 'M↑'})</text>

          {/* E0 & E_new */}
          <circle cx={e0.x} cy={e0.y} r="4.5" fill="#38bdf8" />
          <line x1="40" y1={e0.y} x2={e0.x} y2={e0.y} stroke="#64748b" strokeDasharray="3 3" strokeWidth="1" />
          <text x="35" y={e0.y + 4} fill="#38bdf8" fontSize="10" textAnchor="end">P₀</text>
          <text x={e0.x} y="204" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">Y*</text>

          <circle cx={eNew.x} cy={eNew.y} r="5.5" fill="#f43f5e" />
          <line x1="40" y1={eNew.y} x2={eNew.x} y2={eNew.y} stroke="#f43f5e" strokeDasharray="3 3" strokeWidth="1.2" />
          <text x="35" y={eNew.y + 4} fill="#f43f5e" fontSize="10" fontWeight="bold" textAnchor="end">P₁</text>
          {horizon === 'short' && (
            <>
              <line x1={eNew.x} y1={eNew.y} x2={eNew.x} y2="190" stroke="#f43f5e" strokeDasharray="3 3" strokeWidth="1.2" />
              <text x={eNew.x + 6} y="204" fill="#f43f5e" fontSize="10" fontWeight="bold" textAnchor="middle">Y₁</text>
            </>
          )}
        </svg>

        <div className="space-y-2.5 text-xs">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Reales BIP (Y):</span>
              <strong className={horizon === 'short' ? 'text-emerald-400' : 'text-amber-300'}>
                {horizon === 'short' ? 'Y ↑ steigt (kurzfristig!)' : 'Y = Y* konstant!'}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Preisniveau (P):</span>
              <strong className="text-rose-400">P ↑ steigt {horizon === 'long' ? 'stark (proportional)' : 'moderat'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Zins (i) &amp; Effekt:</span>
              <strong className="text-sky-300">
                {horizon === 'short' && pol === 'fiscal' && 'i ↑ (teilw. Crowding Out)'}
                {horizon === 'short' && pol === 'money' && 'i ↓ (Expansiv wirkt)'}
                {horizon === 'long' && pol === 'fiscal' && 'i ↑↑ (100 % Crowding Out!)'}
                {horizon === 'long' && pol === 'money' && 'i konstant (Geld neutral!)'}
              </strong>
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
            <strong>Ruddies-Synthese:</strong> Kurzfristig wirkt Nachfragepolitik (AD → rechts), langfristig steht AS senkrecht bei Y* — dann steigt nur noch das Preisniveau P!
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
    '100': { name: 'Dormant', ex: 'Prospective customers (Power, but no legitimacy or urgency)' },
    '010': { name: 'Discretionary', ex: 'Recipients of corporate charity (Legitimacy only)' },
    '001': { name: 'Demanding', ex: 'Sole demonstrator (Urgency only — loud, no power or legitimacy)' },
    '110': { name: 'Dominant', ex: 'Employees, customers, owners, banks (Power + Legitimacy)' },
    '101': { name: 'Dangerous ⚠️', ex: 'Wildcat strikes (Power + Urgency, NO legitimacy!)' },
    '011': { name: 'Dependent ⚠️', ex: 'Local residents relying on press/lobby (Legitimacy + Urgency, NO power!)' },
    '111': { name: 'DEFINITIVE 🔥', ex: 'Shareholders demanding instant CEO change → communicate IMMEDIATELY!' },
    '000': { name: 'Non-Stakeholder', ex: 'Select at least 1 attribute above!' },
  };
  const key = `${p ? 1 : 0}${l ? 1 : 0}${u ? 1 : 0}`;
  const res = map[key];

  return (
    <div className="space-y-3 text-xs">
      <div className="text-sm font-semibold text-pink-300">Interactive Lab: Stakeholder Salience Model (Cornelissen)</div>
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
        <div className="text-slate-300 mt-1"><strong>Lecture Example:</strong> {res.ex}</div>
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
