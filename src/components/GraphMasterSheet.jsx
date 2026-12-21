import React, { useState, useEffect } from 'react';
import { Printer, Layers, AlertTriangle, Calculator, ArrowRight, Filter, BookOpen, HelpCircle, Lightbulb, ChevronDown, ChevronUp, ZoomIn, ZoomOut, Maximize2, X, RotateCcw, FileText, CheckCircle2, Circle, Zap } from 'lucide-react';
import { GRAPH_GUIDES } from '../data/graphGuides';
import { ProgressBar, useProgressList } from '../utils/progressStore';

/** Split a chain string on top-level arrows (⇒ or →) without breaking arrows inside (...) or [...] */
function splitChainSteps(branch) {
  const steps = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < branch.length; i++) {
    const ch = branch[i];
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    if (depth === 0 && (ch === '⇒' || ch === '→')) {
      if (current.trim()) steps.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) steps.push(current.trim());
  return steps;
}

/** Highlight ↑ in emerald and ↓ in rose inside a domino chip */
function renderArrowHighlightedText(text) {
  const parts = text.split(/(↑+|↓+)/g);
  return parts.map((part, i) => {
    if (part.startsWith('↑')) {
      return <span key={i} className="text-emerald-300 font-black">{part}</span>;
    }
    if (part.startsWith('↓')) {
      return <span key={i} className="text-rose-300 font-black">{part}</span>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

/** Visual Horizontal Domino Chip Flow for shortChain */
function DominoChainFlow({ shortChain }) {
  if (!shortChain) return null;
  const branches = shortChain
    .split(/\s*\|\|\s*|\s*\|\s*/g)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-2">
      {branches.map((branch, bIdx) => {
        const steps = splitChainSteps(branch);
        return (
          <div key={bIdx} className="flex flex-wrap items-center gap-1.5">
            {steps.map((step, sIdx) => {
              const hasUp = step.includes('↑');
              const hasDown = step.includes('↓');
              let pillCls = 'bg-slate-900/95 border-sky-400/35 text-sky-100';
              if (hasUp && !hasDown) {
                pillCls = 'bg-emerald-500/15 border-emerald-400/45 text-emerald-100';
              } else if (hasDown && !hasUp) {
                pillCls = 'bg-rose-500/15 border-rose-400/45 text-rose-100';
              } else if (hasUp && hasDown) {
                pillCls = 'bg-violet-500/15 border-violet-400/40 text-slate-100';
              }
              return (
                <React.Fragment key={sIdx}>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-xl border text-[11px] font-mono font-bold leading-snug shadow-sm ${pillCls}`}>
                    {renderArrowHighlightedText(step)}
                  </span>
                  {sIdx < steps.length - 1 && (
                    <span className="text-sky-400 font-black text-xs select-none" aria-hidden="true">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

/** Structured Visual Special-Case Card ("Title: Explanation" → colored ⚡ pill + clean body) */
function SpecialCaseCard({ text }) {
  const colonIdx = text.indexOf(':');
  const hasTitle = colonIdx > 0 && colonIdx <= 78;
  const title = hasTitle ? text.slice(0, colonIdx).trim() : null;
  const body = hasTitle ? text.slice(colonIdx + 1).trim() : text;

  return (
    <div className="rounded-xl bg-slate-950/75 border border-amber-400/25 px-3 py-2.5 space-y-1.5 shadow-sm">
      {title ? (
        <>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[11px] font-extrabold leading-snug">
            <Zap className="w-3 h-3 text-amber-300 shrink-0" />
            <span>{title}</span>
          </div>
          <p className="text-xs text-amber-50/90 leading-relaxed">{body}</p>
        </>
      ) : (
        <div className="flex items-start gap-2 text-xs text-amber-50/90 leading-relaxed">
          <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
          <span>{body}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Prüfungs-Master-Blatt: Alle klausurrelevanten Graphen & Modelle nebeneinander
 * mit exakter SVG-Skizze, Wirkungskette, Sonderfällen & zugehörigen Formeln.
 */
const GRAPH_CARDS = [
  // ===================== WP (Wirtschaftspolitik — Prof. Ruddies) =====================
  {
    id: 'wp-pigou',
    subject: 'WP',
    badge: 'WP · Kap. 1 (Marktversagen & Umwelt)',
    title: 'Negative Externalität & Pigou-Steuer',
    accent: 'emerald',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="242" y="167" fill="#94a3b8" fontSize="10" fontWeight="700"><title>Menge x (produzierte Stückzahl)</title>Menge x</text>
        <text x="10" y="24" fill="#94a3b8" fontSize="10" fontWeight="700"><title>Preis p (in € pro Stück)</title>p</text>
        {/* Wohlfahrtsverlust-Dreieck exakt zwischen E* (121,74), M (154,95) und SGK(xM) (154,60) */}
        <polygon points="121,74 154,95 154,60" fill="rgba(251,113,133,0.34)" stroke="#fb7185" strokeWidth="1.2"><title>Wohlfahrtsverlust-Dreieck (WLV) durch Überproduktion ohne Pigou-Steuer</title></polygon>
        {/* Nachfrage N = GN */}
        <line x1="50" y1="30" x2="236" y2="146" stroke="#38bdf8" strokeWidth="2.4" />
        <text x="218" y="135" fill="#7dd3fc" fontSize="9.5" fontWeight="700"><title>N = GN: Nachfrage = Grenznutzen (engl. D = MSB)</title>N=GN</text>
        {/* A = GK (privat) */}
        <line x1="50" y1="138" x2="220" y2="68" stroke="#fbbf24" strokeWidth="2.4" />
        <text x="222" y="72" fill="#fde68a" fontSize="9.5" fontWeight="700"><title>A = GK: Angebot = Private Grenzkosten ohne Umweltschaden (engl. MPC)</title>A=GK</text>
        {/* SGK (sozial = GK + EGK) */}
        <line x1="50" y1="103" x2="220" y2="33" stroke="#34d399" strokeWidth="2.6" />
        <text x="222" y="37" fill="#6ee7b7" fontSize="9.5" fontWeight="700"><title>SGK = GK + EGK: Soziale Grenzkosten inkl. Umweltschaden (engl. MSC)</title>SGK</text>
        {/* Pigou Pfeil */}
        <line x1="154" y1="93" x2="154" y2="62" stroke="#fb7185" strokeWidth="2" strokeDasharray="3 2" />
        <text x="159" y="80" fill="#fda4af" fontSize="9" fontWeight="800"><title>Pigou-Steuer t = EGK (Umweltschaden pro Stück wird auf GK aufgeschlagen)</title>t = EGK</text>
        {/* Punkte M und E* */}
        <circle cx="154" cy="95" r="4.5" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5"><title>M = Marktgleichgewicht ohne Staat (zu viel Menge x_M, zu billig)</title></circle>
        <text x="160" y="104" fill="#fde68a" fontSize="10" fontWeight="800"><title>M = Marktgleichgewicht ohne Staat</title>M</text>
        <circle cx="121" cy="74" r="4.5" fill="#34d399" stroke="#0f172a" strokeWidth="1.5"><title>E* = Soziales Optimum mit Pigou-Steuer (ideale Menge x*)</title></circle>
        <text x="109" y="66" fill="#6ee7b7" fontSize="10" fontWeight="800"><title>E* = Soziales Optimum mit Pigou-Steuer</title>E*</text>
        {/* Projektionen */}
        <line x1="121" y1="74" x2="121" y2="150" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="154" y1="95" x2="154" y2="150" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" />
        <text x="115" y="164" fill="#6ee7b7" fontSize="9.5" fontWeight="700"><title>x* = gesellschaftlich optimale Menge</title>x*</text>
        <text x="147" y="164" fill="#fde68a" fontSize="9.5" fontWeight="700"><title>x_M = überhöhte Marktmenge ohne Staat</title>x_M</text>
      </svg>
    ),
    chain: [
      'Unregulierter Markt produziert bei GK = GN (Punkt M: Überproduktion x_M > x*, zu niedriger Preis p_M < p*)',
      'Externe Grenzkosten EGK > 0 erzeugen das rote Wohlfahrtsverlust-Dreieck (WLV)',
      'Pigou-Steuer t = EGK(x*) verschiebt die Angebotskurve A = GK parallel nach oben auf SGK = GK + EGK',
      'Neues Gleichgewicht E*: Preis steigt p ↑ (p_M → p*), Menge sinkt x ↓ (x_M → x*), Externalität internalisiert!',
    ],
    specialCases: [
      'Coase-Theorem (wann es gilt & Effekt auf Pigou): Gilt NUR bei (1) klaren Eigentumsrechten UND (2) null/minimalen Transaktionskosten (wenige Beteiligte, z. B. 1 Fabrik vs. 1 Fischer). Dann lösen Private den Schaden selbst → keine Pigou-Steuer nötig! Bei Millionen Betroffenen (z. B. CO₂) sind Transaktionskosten riesig → Coase scheitert, Pigou-Steuer bleibt völlig erlaubt & nötig!',
      'Zertifikatehandel / EU-ETS (Alternative zu Pigou): Dreht das Prinzip um! Pigou fixiert den PREIS (t), Menge bleibt unsicher — Zertifikatehandel fixiert die GESAMTMENGE (Cap = x*) und der Markt bestimmt den Preis → ökologisch treffsicherer bei unbekannten Schadenskosten!',
      'Spiegelbild Pigou-Subvention: Bei positiven Externalitäten (EGN > 0, z. B. Impfung, Bildung) liegt SGN > GN → Unterversorgung (x_M < x*) → siehe nächste Karte!',
    ],
    formulas: [
      'SGK = GK + EGK   (engl. MSC = MPC + MEC)',
      'Pigou-Steuer: t* = EGK(x*)',
      'WLV = ½ · (x_M − x*) · EGK',
    ],
  },
  {
    id: 'wp-pigou-pos',
    subject: 'WP',
    badge: 'WP · Kap. 1 (Marktversagen · Tafelbild)',
    title: 'Positiver externer Effekt & Pigou-Subvention',
    accent: 'emerald',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="242" y="167" fill="#94a3b8" fontSize="10" fontWeight="700"><title>Menge x (z. B. Impfungen oder Bildung)</title>Menge x</text>
        <text x="10" y="24" fill="#94a3b8" fontSize="10" fontWeight="700"><title>Preis p / Nutzen</title>p</text>
        {/* Wohlfahrtsverlust-Dreieck durch Unterproduktion exakt zwischen M(126,94), E*(158,75) und SGN(xM)=(126,58) */}
        <polygon points="126,94 158,75 126,58" fill="rgba(251,191,36,0.30)" stroke="#fbbf24" strokeWidth="1.2"><title>Wohlfahrtsverlust-Dreieck durch Unterproduktion ohne Subvention</title></polygon>
        {/* Angebot A = GK */}
        <line x1="50" y1="138" x2="232" y2="32" stroke="#94a3b8" strokeWidth="2.4" />
        <text x="224" y="26" fill="#cbd5e1" fontSize="9.5" fontWeight="700"><title>Angebot A = Grenzkosten GK</title>A=GK</text>
        {/* Privater GN */}
        <line x1="56" y1="54" x2="220" y2="146" stroke="#38bdf8" strokeWidth="2.4" />
        <text x="220" y="146" fill="#7dd3fc" fontSize="9.5" fontWeight="700"><title>GN: Privater Grenznutzen (private Nachfrage)</title>GN</text>
        {/* Sozialer SGN = GN + EGN */}
        <line x1="56" y1="18" x2="220" y2="110" stroke="#34d399" strokeWidth="2.6" />
        <text x="222" y="114" fill="#6ee7b7" fontSize="9.5" fontWeight="800"><title>SGN: Sozialer Grenznutzen = GN + EGN</title>SGN</text>
        {/* Subvention Pfeil s = EGN */}
        <line x1="126" y1="92" x2="126" y2="60" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 2" />
        <text x="84" y="79" fill="#fde68a" fontSize="8.8" fontWeight="800"><title>Pigou-Subvention s = EGN</title>s = EGN</text>
        {/* Punkte M und E* */}
        <circle cx="126" cy="94" r="4.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.5"><title>M = Marktgleichgewicht (Unterversorgung xM)</title></circle>
        <text x="113" y="106" fill="#7dd3fc" fontSize="10" fontWeight="800">M</text>
        <circle cx="158" cy="75" r="4.5" fill="#34d399" stroke="#0f172a" strokeWidth="1.5"><title>E* = Soziales Optimum mit Subvention (x*)</title></circle>
        <text x="164" y="74" fill="#6ee7b7" fontSize="10" fontWeight="800">E*</text>
        <line x1="126" y1="94" x2="126" y2="150" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="158" y1="75" x2="158" y2="150" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
        <text x="118" y="164" fill="#7dd3fc" fontSize="9.5" fontWeight="700">x_M</text>
        <text x="153" y="164" fill="#6ee7b7" fontSize="9.5" fontWeight="700">x*</text>
      </svg>
    ),
    chain: [
      'Externer Grenznutzen EGN > 0 (z. B. Herdenschutz durch Impfung, Bildung) wird im freien Markt nicht bezahlt',
      'Privater Grenznutzen GN liegt unter dem sozialen Grenznutzen SGN = GN + EGN',
      'Markt landet bei M (Unterproduktion x_M < x*) → gelbes Wohlfahrtsverlust-Dreieck (WLV)',
      'Pigou-Subvention s = EGN hebt die Nachfrage auf SGN → Menge steigt x ↑ auf Optimum x* (Punkt E*)',
    ],
    specialCases: [
      'Warum ist EGN schwer messbar & wie prüft man ihn? Dritte handeln ihren Zusatznutzen auf keinem Markt (kein Marktpreis!). Schätzmethoden: (1) Vermeidungskosten (ersparte Klinik-/Folgekosten bei Impfung), (2) Zahlungsbereitschafts-Umfragen (Kontingente Bewertung — Risiko von Falschangaben!), (3) Hedonische Preise (z. B. höhere Immobilienpreise nahe Parks/Schulen) & Kosten-Nutzen-Analysen.',
      'Ruddies-„Aber“ (Mitnahmeeffekte & Staatsversagen): Wegen der Messprobleme zahlt der Staat oft zu viel oder fördert Käufer, die ohnehin gekauft hätten (Mitnahmeeffekte, z. B. E-Auto/Solar) + Finanzierung über verzerrende Steuern!',
      'Unterschied zu Negativer Externalität: Hier verschiebt sich die NACHFRAGE (GN → SGN) nach oben, NICHT das Angebot (GK → SGK)!',
    ],
    formulas: [
      'SGN = GN + EGN',
      'Pigou-Subvention: s* = EGN(x*)',
      'WLV = ½ · (x* − x_M) · EGN',
    ],
  },
  {
    id: 'wp-am-keyn',
    subject: 'WP',
    badge: 'WP · Kap. 2 (S. 149 Tafelbild)',
    title: 'Keynesianischer Arbeitsmarkt (Güternachfrage-Knick)',
    accent: 'blue',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="218" y="167" fill="#94a3b8" fontSize="9.5" fontWeight="700">Besch. N</text>
        <text x="8" y="24" fill="#94a3b8" fontSize="10" fontWeight="700">w/p</text>
        {/* Arbeitsangebot N^a steigend, dann senkrecht bei N^max */}
        <path d="M 52 138 Q 140 120 218 58 L 218 18" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="223" y="28" fill="#7dd3fc" fontSize="9" fontWeight="800">Nᵃ (Nᵐᵃˣ)</text>
        {/* Klassische Nachfrage N^d gestrichelt weiter */}
        <line x1="52" y1="30" x2="215" y2="132" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 3" />
        {/* Geknickte Arbeitsnachfrage N^d bei N0^UB */}
        <polyline points="52,30 132,80 132,150" fill="none" stroke="#34d399" strokeWidth="2.7" />
        <text x="58" y="28" fill="#6ee7b7" fontSize="9.5" fontWeight="800">Nᵈ</text>
        {/* Noch stärkere Rezession N1^UB nach Lohnsenkung */}
        <line x1="102" y1="61" x2="102" y2="150" stroke="#fb7185" strokeWidth="2.3" strokeDasharray="4 2" />
        <circle cx="160" cy="97" r="4" fill="#94a3b8" />
        <text x="165" y="96" fill="#cbd5e1" fontSize="8.5" fontWeight="700">Nⱽᴮ</text>
        <text x="122" y="164" fill="#6ee7b7" fontSize="9" fontWeight="800">N₀ᵁᴮ</text>
        <text x="90" y="164" fill="#fda4af" fontSize="9" fontWeight="800">N₁ᵁᴮ</text>
        <text x="138" y="138" fill="#fde68a" fontSize="8" fontWeight="700">← Rezession!</text>
      </svg>
    ),
    chain: [
      'Im freien klassischen Markt räumt ein flexibler Reallohn w/p den Arbeitsmarkt bei Vollbeschäftigung Nⱽᴮ',
      'Keynes (S. 149): In einer Rezession fehlt effektive Güternachfrage → Nᵈ knickt bei N₀ᵁᴮ senkrecht nach unten ab!',
      'Lohnsenkungen helfen NICHT, weil Firmen ohne Kunden trotzdem niemanden einstellen',
      'Gegenteil-Effekt: Niedrigere Löhne schwächen Kaufkraft & Konsum → Senkrechte rutscht nach links auf N₁ᵁᴮ (mehr AL!)',
    ],
    specialCases: [
      'Klausur-Klassiker: „Lohnsenkungen beseitigen Arbeitslosigkeit immer“ = Neoklassik JA, Keynes (in Nachfragerezession) NEIN!',
      'Unfreiwillige Arbeitslosigkeit = Abstand zwischen N₀ᵁᴮ und Arbeitsangebot Nᵃ beim herrschenden Reallohn.',
      'Ruddies-„Aber“: Langfristig/angebotsseitig spielen Lohnkosten für internationale Wettbewerbsfähigkeit dennoch eine Rolle.',
    ],
    formulas: [
      'Reallohn = w ÷ p',
      'Nᵈ knickt bei effektiver Güternachfrage N₀ᵁᴮ ab',
      'Lohnsenkung → Konsum ↓ → N₁ᵁᴮ (links!)',
    ],
  },
  {
    id: 'wp-phillips',
    subject: 'WP',
    badge: 'WP · Kap. 1–2 (Ursprüngliche, Modifizierte, Kurz- & Langfr. PK)',
    title: 'Phillips-Kurve: Ursprünglich (1958) · Modifiziert · Kurz- vs. Langfristig',
    accent: 'rose',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <defs>
          <marker id="ms-g" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 1 L8 4 L0 7 z" fill="#34d399" />
          </marker>
          <marker id="ms-a" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 1 L8 4 L0 7 z" fill="#fbbf24" />
          </marker>
        </defs>
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="234" y="167" fill="#94a3b8" fontSize="10" fontWeight="700">AL u</text>
        <text x="12" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">π</text>
        {/* Langfristige PK senkrecht bei u*=152 */}
        <line x1="152" y1="20" x2="152" y2="150" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5 4" />
        <text x="147" y="164" fill="#fbbf24" fontSize="10" fontWeight="800">u*</text>
        <text x="157" y="30" fill="#fde68a" fontSize="8.5" fontWeight="700">Langfr. PK</text>
        {/* PK1 & PK2 */}
        <path d="M 60 56 Q 108 124 240 136" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="242" y="140" fill="#7dd3fc" fontSize="9.5" fontWeight="800">PK₁</text>
        <path d="M 60 16 Q 108 84 240 96" fill="none" stroke="#fb7185" strokeWidth="2.5" />
        <text x="242" y="100" fill="#fda4af" fontSize="9.5" fontWeight="800">PK₂</text>
        {/* Pfeil A -> B entlang PK1 und B -> C horizontal */}
        <path d="M 145 117 Q 106 105 86 84" fill="none" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#ms-g)" />
        <line x1="86" y1="79" x2="145" y2="79" stroke="#fbbf24" strokeWidth="2.2" markerEnd="url(#ms-a)" />
        {/* Punkte A(152,119) exakt auf PK1∩u*, B(80,79) exakt auf PK1, C(152,79) exakt auf PK2∩u* */}
        <circle cx="152" cy="119" r="4.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.4" />
        <text x="159" y="124" fill="#e0f2fe" fontSize="10" fontWeight="800">A</text>
        <circle cx="80" cy="79" r="4.5" fill="#34d399" stroke="#0f172a" strokeWidth="1.4" />
        <text x="66" y="77" fill="#6ee7b7" fontSize="10" fontWeight="800">B</text>
        <circle cx="152" cy="79" r="4.5" fill="#fb7185" stroke="#0f172a" strokeWidth="1.4" />
        <text x="159" y="74" fill="#fda4af" fontSize="10" fontWeight="800">C</text>
      </svg>
    ),
    chain: [
      'A (Start): Natürliche Arbeitslosigkeit u*, Inflation π₀ = πᵉ',
      'A → B (AUF PK₁, kurzfristig): Überraschungsinflation π₁ > πᵉ → Reallohn w/p ↓ → Firmen stellen ein (u ↓)',
      'B → C (SHIFT PK₁ → PK₂, langfristig): Arbeitnehmer merken Kaufkraftverlust → Löhne ↑ → w/p ↑',
      'C (Ende): Arbeitslosigkeit zurück bei u*, aber Inflation dauerhaft höher (π₁)!',
    ],
    specialCases: [
      'Ursprüngliche PK (Phillips 1958): y-Achse = Nominallohnänderung Δw/w! Erst die modifizierte PK (Samuelson/Solow 1960) setzt Inflation π auf die y-Achse!',
      'Kurzfristig (PK₁ fallend) = scheinbarer Zielkonflikt · Langfristig (senkrechte PK bei u*, Friedman/Phelps) = Zielharmonie (kein dauerhafter Jobgewinn!).',
      'Rationale Erwartungen (Lucas): Politik wird sofort durchschaut → Direktsprung A → C! Stagflation (Angebotsschock) schiebt PK nach rechts oben.',
    ],
    formulas: [
      'π = πᵉ − α · (u − u*)',
      'Realwert = Nominalwert ÷ (1 + π)ᵗ',
      'Abh. AL-Quote = AL ÷ (Eᵃ + AL) [höchste!]',
    ],
  },
  {
    id: 'wp-konjunktur',
    subject: 'WP',
    badge: 'WP · Kap. 1–2 (Konjunkturzyklen & Deutschland)',
    title: 'Konjunkturzyklus (4 Phasen, Trend Y* & Output Gap)',
    accent: 'cyan',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="30" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="30" y1="150" x2="30" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="234" y="167" fill="#94a3b8" fontSize="9.5" fontWeight="700">Zeit t</text>
        <text x="8" y="24" fill="#94a3b8" fontSize="9.5" fontWeight="700">BIP Y</text>
        {/* Wachstumstrend Y* */}
        <line x1="36" y1="126" x2="254" y2="48" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x="206" y="44" fill="#cbd5e1" fontSize="8.5" fontWeight="800">Trend Y*</text>
        {/* Konjunkturwelle */}
        <path d="M 38 130 C 66 136, 78 62, 108 56 C 138 50, 148 112, 178 106 C 208 100, 218 28, 250 28" fill="none" stroke="#38bdf8" strokeWidth="2.8" />
        {/* Phasen-Marker */}
        <circle cx="108" cy="56" r="4" fill="#34d399" />
        <text x="92" y="45" fill="#6ee7b7" fontSize="8.5" fontWeight="800">Boom</text>
        <text x="48" y="88" fill="#7dd3fc" fontSize="8" fontWeight="700">Aufschwung</text>
        <text x="122" y="88" fill="#fda4af" fontSize="8" fontWeight="700">Abschwung</text>
        <circle cx="178" cy="106" r="4" fill="#fb7185" />
        <text x="160" y="122" fill="#fda4af" fontSize="8.5" fontWeight="800">Talsohle</text>
        {/* Output Gap Klammer exakt zwischen Boom (108,56) und Trend Y*(108)=100 */}
        <line x1="108" y1="56" x2="108" y2="100" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="3 2" />
        <text x="112" y="75" fill="#fde68a" fontSize="7.5" fontWeight="800">+Gap</text>
      </svg>
    ),
    chain: [
      'Aufschwung (Expansion): Auftragseingänge & Investitionen ziehen an → BIP wächst Richtung Trend Y*',
      'Boom (Hochkonjunktur): Auslastung > 100 % (positives Output Gap Y > Y*) → Engpässe & Inflationsdruck ↑',
      'Abschwung / Rezession: Nachfrage kühlt ab (techn. Rezession = 2 Quartale BIP ↓) → Auslastung sinkt',
      'Talsohle (Depression): Negatives Output Gap (Y < Y*), hohe Arbeitslosigkeit → Ausgangspunkt für nächsten Aufschwung',
    ],
    specialCases: [
      'Indikatoren-Falle: Frühindikatoren (ifo-Geschäftsklima, Aufträge) laufen voraus · Präsenz (BIP) zeitgleich · Spätindikatoren (Arbeitslosenquote!) hinken hinterher!',
      'Konjunktur in Deutschland: Schwere Einbrüche 1974/75 (Ölkrise), 2009 (Finanzkrise −5,7 %), 2020 (Corona), 2023–25 (Energiekrise & Stagnation).',
      'Wachstum (langfristiger Trend Y*) ≠ Konjunktur (kurzfristige Schwankung um den Trend!).',
    ],
    formulas: [
      'Output Gap = (Y − Y*) ÷ Y*',
      'Techn. Rezession = 2 Quartale reales BIP ↓',
      'Früh (ifo) → Präsenz (BIP) → Spät (AL-Quote)',
    ],
  },
  {
    id: 'wp-neoklassik-keynes',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Stabilisierungspolitische Konzeptionen)',
    title: 'Neoklassik vs. Keynesianismus (Angebots- vs. Nachfrageseite)',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Links: Neoklassik */}
        <rect x="12" y="16" width="124" height="144" rx="8" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" strokeWidth="1.6" />
        <text x="22" y="34" fill="#7dd3fc" fontSize="9.5" fontWeight="800">NEOKLASSIK (Angebot)</text>
        <text x="20" y="52" fill="#e2e8f0" fontSize="7.8">• Stabiler Markt (Selbstheilung)</text>
        <text x="20" y="68" fill="#e2e8f0" fontSize="7.8">• Say’sches Theorem</text>
        <text x="20" y="84" fill="#e2e8f0" fontSize="7.8">• Flexible Löhne &amp; Preise</text>
        <text x="20" y="100" fill="#e2e8f0" fontSize="7.8">• Geld neutral (Dichotomie)</text>
        <text x="20" y="116" fill="#6ee7b7" fontSize="7.8" fontWeight="700">→ AS senkrecht bei Y*</text>
        <text x="20" y="134" fill="#fde68a" fontSize="7.8" fontWeight="700">Staat: Ordnungspolitik,</text>
        <text x="20" y="146" fill="#fde68a" fontSize="7.8" fontWeight="700">kein Aktivismus!</text>

        {/* Rechts: Keynesianismus */}
        <rect x="144" y="16" width="124" height="144" rx="8" fill="rgba(251,113,133,0.10)" stroke="#fb7185" strokeWidth="1.6" />
        <text x="152" y="34" fill="#fda4af" fontSize="9.5" fontWeight="800">KEYNES (Nachfrage)</text>
        <text x="152" y="52" fill="#e2e8f0" fontSize="7.8">• Instabiler privater Sektor</text>
        <text x="152" y="68" fill="#e2e8f0" fontSize="7.8">• Effektive Nachfrage zählt</text>
        <text x="152" y="84" fill="#e2e8f0" fontSize="7.8">• Starre Löhne &amp; Preise</text>
        <text x="152" y="100" fill="#e2e8f0" fontSize="7.8">• Unfreiwillige AL möglich</text>
        <text x="152" y="116" fill="#6ee7b7" fontSize="7.8" fontWeight="700">→ AS kurzfr. flach/steigend</text>
        <text x="152" y="134" fill="#fde68a" fontSize="7.8" fontWeight="700">Staat: Antizyklisch,</text>
        <text x="152" y="146" fill="#fde68a" fontSize="7.8" fontWeight="700">Deficit Spending!</text>
      </svg>
    ),
    chain: [
      'Neoklassik (Smith, Say, Walras): Flexible Preise & Löhne räumen alle Märkte → Vollbeschäftigung als Normalfall!',
      'Keynesianismus (J. M. Keynes 1936): Starre Löhne/Preise & Pessimismus → Nachfragelücke → dauerhafte Unterbeschäftigung!',
      'Politik-Rezept Neoklassik: Deregulierung, Steuern/Bürokratie runter, stabile Geldmenge (Angebotspolitik)',
      'Politik-Rezept Keynes: Antizyklische Fiskalpolitik (Deficit Spending in Krise → Multiplikator, Sparen im Boom!)',
    ],
    specialCases: [
      'Neoklassische Synthese (AS-AD): Kurzfristig gilt eher Keynes (starre Löhne → Nachfrage wirkt); langfristig gilt Neoklassik (senkrechte AS bei Y*)!',
      'Keynes-Problem in der Praxis: Time-Lags (prozyklisch!), asymmetrische Politik (im Boom wird nie gespart → Schulden wachsen!) & Crowding-Out.',
      'Ruddies-Klausurformel: Immer BEIDE Perspektiven abwägen (kurzfristige Nachfrage- vs. langfristige Angebotswirkung)!',
    ],
    formulas: [
      'Multiplikator: ΔY = [1 ÷ (1 − c)] · ΔG',
      'Say: Angebot → Einkommen → Nachfrage',
      'Synthese: Kurzfrist = Keynes · Langfrist = Klassik',
    ],
  },
  {
    id: 'wp-neoklassik-gleichgewicht',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Neoklassik · Tafelbild Gleichgewicht)',
    title: 'Neoklassisches Gleichgewicht: Produktionsfunktion Y(N), Arbeits- & Kapitalmarkt',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Oben links: Produktionsfunktion Y über N */}
        <line x1="26" y1="82" x2="132" y2="82" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="26" y1="82" x2="26" y2="14" stroke="#94a3b8" strokeWidth="1.4" />
        <text x="12" y="22" fill="#7dd3fc" fontSize="9" fontWeight="800">Y</text>
        <text x="122" y="92" fill="#94a3b8" fontSize="8.5" fontWeight="700">N</text>
        <path d="M 26 82 Q 56 32 126 22" fill="none" stroke="#34d399" strokeWidth="2.5" />
        <text x="64" y="22" fill="#6ee7b7" fontSize="8" fontWeight="800">Y = Y(N, K̄)</text>
        {/* Projektion N* -> Y* */}
        <line x1="82" y1="34" x2="82" y2="152" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="26" y1="34" x2="82" y2="34" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="82" cy="34" r="3.5" fill="#fbbf24" />
        <text x="8" y="38" fill="#fde68a" fontSize="8.5" fontWeight="800">Y*</text>

        {/* Unten links: Arbeitsmarkt w/p über N */}
        <line x1="26" y1="156" x2="132" y2="156" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="26" y1="156" x2="26" y2="96" stroke="#94a3b8" strokeWidth="1.4" />
        <text x="6" y="106" fill="#94a3b8" fontSize="8" fontWeight="700">w/p</text>
        <line x1="40" y1="148" x2="124" y2="104" stroke="#38bdf8" strokeWidth="2.1" />
        <text x="122" y="106" fill="#7dd3fc" fontSize="7.8" fontWeight="800">Nᵃ</text>
        <line x1="40" y1="104" x2="124" y2="148" stroke="#fb7185" strokeWidth="2.1" />
        <text x="122" y="150" fill="#fda4af" fontSize="7.8" fontWeight="800">Nᵈ</text>
        <circle cx="82" cy="126" r="3.5" fill="#fbbf24" />
        <text x="76" y="168" fill="#fde68a" fontSize="8.5" fontWeight="800">N*</text>

        {/* Rechts oben: Kapitalmarkt S(i) = I(i) */}
        <line x1="164" y1="82" x2="264" y2="82" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="164" y1="82" x2="164" y2="16" stroke="#94a3b8" strokeWidth="1.4" />
        <text x="155" y="24" fill="#94a3b8" fontSize="8.5" fontWeight="700">i</text>
        <text x="242" y="92" fill="#94a3b8" fontSize="8" fontWeight="700">S, I</text>
        <line x1="174" y1="74" x2="250" y2="24" stroke="#34d399" strokeWidth="2.1" />
        <text x="246" y="24" fill="#6ee7b7" fontSize="7.8" fontWeight="800">S(i)</text>
        <line x1="174" y1="24" x2="250" y2="74" stroke="#fb7185" strokeWidth="2.1" />
        <text x="248" y="75" fill="#fda4af" fontSize="7.8" fontWeight="800">I(i)</text>
        <circle cx="212" cy="49" r="3.5" fill="#fbbf24" />
        <text x="218" y="51" fill="#fde68a" fontSize="8" fontWeight="800">i*</text>

        {/* Rechts unten: Quantitätsgleichung */}
        <rect x="154" y="102" width="116" height="54" rx="7" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="162" y="119" fill="#c4b5fd" fontSize="8.5" fontWeight="800">Geldmarkt (Fisher)</text>
        <text x="162" y="135" fill="#ffffff" fontSize="9.5" fontWeight="800">M · V = P · Y*</text>
        <text x="162" y="149" fill="#6ee7b7" fontSize="7.6">M ↑ → nur P ↑ (Y* fix!)</text>
      </svg>
    ),
    chain: [
      'Arbeitsmarkt (unten links): Flexibler Reallohn w/p räumt den Markt → Vollbeschäftigung N* (Nᵃ = Nᵈ, keine unfreiwillige AL!)',
      'Produktionsfunktion Y(N, K̄) (oben links): N* bestimmt eindeutig das Vollbeschäftigungs-BIP Y* (konkav = abnehmender Grenzertrag!)',
      'Kapitalmarkt (oben rechts): Flexibler Realzins i* gleicht Sparen S(i) und Investieren I(i) exakt aus (Say’sches Theorem)',
      'Geldmarkt (unten rechts): Über M · V = P · Y* bestimmt die Geldmenge M ausschließlich das Preisniveau P (Neutralität des Geldes!)',
    ],
    specialCases: [
      'Gewinnmaximierung der Firmen: Eingestellt wird genau bis Grenzproduktivität = Reallohn (∂Y/∂N = w/p)!',
      'Produktionsfunktion Y über N: Steigt nach rechts immer flacher (∂Y/∂N > 0, ∂²Y/∂N² < 0) — mehr Kapital K̄ oder techn. Fortschritt schiebt die ganze Kurve nach oben!',
      'Klassische Dichotomie: Realwirtschaft (N*, Y*, i*, w/p) und Geldwirtschaft (M → P) sind komplett voneinander getrennt.',
    ],
    formulas: [
      'Y = Y(N, K̄)  mit  ∂Y/∂N = w/p',
      'S(i*) = I(i*)  (Kapitalmarkt)',
      'M · V = P · Y*  ⇒  P = (M · V) ÷ Y*',
    ],
  },
  {
    id: 'wp-ea-45',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Einnahmen-Ausgaben · 45°-Modell)',
    title: 'Einnahmen-Ausgaben-Modell (45°-Linie, Multiplikator & Haavelmo)',
    accent: 'blue',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="260" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="236" y="167" fill="#94a3b8" fontSize="9.5" fontWeight="700">BIP Y</text>
        <text x="6" y="24" fill="#94a3b8" fontSize="9.5" fontWeight="700">Yᵈ</text>
        {/* Echte 45°-Linie (Steigung exakt 1:1 von (34,150) nach (166,18)) */}
        <line x1="34" y1="150" x2="166" y2="18" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x="169" y="22" fill="#cbd5e1" fontSize="8.5" fontWeight="800">45° (Y=Yᵈ)</text>
        {/* Yd0 = Ca + cY + I + G (Steigung c = 0.5) */}
        <line x1="34" y1="120" x2="214" y2="30" stroke="#38bdf8" strokeWidth="2.4" />
        <text x="217" y="34" fill="#7dd3fc" fontSize="8.5" fontWeight="800">Yᵈ₀</text>
        {/* Yd1 (+ ΔG = 20px parallel nach oben) */}
        <line x1="34" y1="100" x2="204" y2="15" stroke="#34d399" strokeWidth="2.6" />
        <text x="206" y="18" fill="#6ee7b7" fontSize="8.5" fontWeight="800">Yᵈ₁ (+ΔG)</text>
        {/* Pfeil ΔG */}
        <line x1="48" y1="113" x2="48" y2="93" stroke="#fbbf24" strokeWidth="2" />
        <text x="52" y="106" fill="#fde68a" fontSize="8" fontWeight="800">ΔG</text>
        {/* Exakte Gleichgewichte E0(94,90) & E1(134,50) mit ΔY = 2·ΔG */}
        <circle cx="94" cy="90" r="4.2" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.3" />
        <circle cx="134" cy="50" r="4.2" fill="#34d399" stroke="#0f172a" strokeWidth="1.3" />
        <line x1="94" y1="90" x2="94" y2="150" stroke="#38bdf8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="134" y1="50" x2="134" y2="150" stroke="#34d399" strokeWidth="1.1" strokeDasharray="3 3" />
        <text x="88" y="164" fill="#7dd3fc" fontSize="9" fontWeight="800">Y₀</text>
        <text x="128" y="164" fill="#6ee7b7" fontSize="9" fontWeight="800">Y₁</text>
        <text x="142" y="142" fill="#fde68a" fontSize="8.2" fontWeight="800">ΔY ≫ ΔG!</text>
      </svg>
    ),
    chain: [
      'Güternachfrage Yᵈ = C_a + c · Y + I + G schneidet die 45°-Linie (Y = Yᵈ) im Gleichgewicht Y₀',
      'Expansive Fiskalpolitik (ΔG ↑) verschiebt Yᵈ parallel um ΔG nach oben auf Yᵈ₁',
      'Über den Konsum-Kreislauf (Quote c) steigt das BIP um ein Vielfaches: ΔY = [1 ÷ (1 − c)] · ΔG',
      'Steuersenkung (ΔT ↓) wirkt etwas schwächer: ΔY = [−c ÷ (1 − c)] · ΔT (weil Teil s = 1 − c gespart wird!)',
    ],
    specialCases: [
      'Haavelmo-Theorem: Erhöht der Staat Ausgaben UND Steuern gleich stark (ΔG = ΔT), gilt trotzdem ΔY = +1 · ΔG (Multiplikator = 1)!',
      'Restriktive Fiskalpolitik (ΔG ↓ oder ΔT ↑): Verschiebt Yᵈ nach unten → Y schrumpft um den Multiplikator!',
      'Grenze des 45°-Modells: Zins i und Preise P sind noch fix → kein Crowding-Out (erst im IS-LM-Modell!).',
    ],
    formulas: [
      'Yᵈ = C_a + c · Y + I + G',
      'ΔY = [1 ÷ (1 − c)] · ΔG  (Ausgaben-Mult.)',
      'Haavelmo (ΔG = ΔT): ΔY = ΔG',
    ],
  },
  {
    id: 'wp-is-ableitung',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Herleitung der IS-Kurve)',
    title: 'Ableitung der IS-Kurve aus Sparen S(Y) & Investieren I(i)',
    accent: 'blue',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Oben: S(Y) & I(i) über Y */}
        <line x1="34" y1="80" x2="256" y2="80" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="34" y1="80" x2="34" y2="10" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="10" y="20" fill="#94a3b8" fontSize="8.5" fontWeight="700">S, I</text>
        <line x1="44" y1="76" x2="236" y2="16" stroke="#38bdf8" strokeWidth="2.3" />
        <text x="234" y="18" fill="#7dd3fc" fontSize="8.5" fontWeight="800">S(Y)</text>
        <line x1="34" y1="54" x2="240" y2="54" stroke="#fbbf24" strokeWidth="2" />
        <text x="210" y="50" fill="#fde68a" fontSize="8" fontWeight="800">I(i₀)</text>
        <line x1="34" y1="30" x2="240" y2="30" stroke="#34d399" strokeWidth="2" />
        <text x="210" y="27" fill="#6ee7b7" fontSize="8" fontWeight="800">I(i₁) [i₁&lt;i₀]</text>
        <circle cx="114" cy="54" r="3.6" fill="#fbbf24" />
        <circle cx="191" cy="30" r="3.6" fill="#34d399" />
        {/* Projektionslinien runter ins IS-Diagramm */}
        <line x1="114" y1="54" x2="114" y2="156" stroke="#fbbf24" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="191" y1="30" x2="191" y2="156" stroke="#34d399" strokeWidth="1.1" strokeDasharray="3 3" />
        {/* Unten: IS (i über Y) */}
        <line x1="34" y1="156" x2="256" y2="156" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="34" y1="156" x2="34" y2="94" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="16" y="102" fill="#94a3b8" fontSize="9" fontWeight="700">i</text>
        <text x="242" y="169" fill="#94a3b8" fontSize="9" fontWeight="700">Y</text>
        <line x1="74" y1="98" x2="232" y2="148" stroke="#38bdf8" strokeWidth="2.6" />
        <text x="234" y="148" fill="#7dd3fc" fontSize="9.5" fontWeight="800">IS</text>
        <circle cx="114" cy="111" r="4" fill="#fbbf24" />
        <circle cx="191" cy="135" r="4" fill="#34d399" />
        <text x="108" y="169" fill="#fde68a" fontSize="8.5" fontWeight="800">Y₀</text>
        <text x="185" y="169" fill="#6ee7b7" fontSize="8.5" fontWeight="800">Y₁</text>
      </svg>
    ),
    chain: [
      'Start oben: Bei Zins i₀ gilt I(i₀) = S(Y) beim Einkommen Y₀ → ergibt Punkt (Y₀, i₀) auf der IS-Kurve',
      'Sinkt der Zins auf i₁ (< i₀), werden Kredite billiger → Firmen erhöhen Investitionen von I(i₀) auf I(i₁)',
      'Neuer Schnittpunkt mit S(Y) liegt weiter rechts beim höheren Einkommen Y₁ (Multiplikator!)',
      'Verbindet man (Y₀, i₀) und (Y₁, i₁) unten → FALLENDE IS-Kurve (alle Gütermarkt-Gleichgewichte)!',
    ],
    specialCases: [
      'Verschiebung der IS: Höhere Staatsausgaben G ↑, Steuersenkung T ↓ oder höherer Optimismus verschieben die ganze IS nach RECHTS!',
      'Steigung der IS: Je zinsunempfindlicher Investitionen sind, desto STEILER ist IS (Extremfall senkrecht = Investitionsfalle!).',
    ],
    formulas: [
      'Gütermarkt: I(i) = S(Y)   bzw.   Y = C(Y−T) + I(i) + G',
      'i ↓ → I ↑ → Y ↑  ⇒  IS fällt!',
    ],
  },
  {
    id: 'wp-lm-ableitung',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Herleitung & Verschiebung LM)',
    title: 'Ableitung der LM-Kurve (Geldmarkt) & Geldmengen-Shift',
    accent: 'amber',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Links: Geldmarkt (i über M/P, L) */}
        <line x1="22" y1="146" x2="128" y2="146" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="22" y1="146" x2="22" y2="20" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="8" y="28" fill="#94a3b8" fontSize="8.5" fontWeight="700">i</text>
        <text x="92" y="160" fill="#94a3b8" fontSize="8" fontWeight="700">L, M/P</text>
        {/* Senkrechtes Geldangebot M/P */}
        <line x1="76" y1="24" x2="76" y2="146" stroke="#fbbf24" strokeWidth="2.2" />
        <text x="64" y="20" fill="#fde68a" fontSize="8" fontWeight="800">M/P</text>
        {/* L(Y0) & L(Y1) */}
        <line x1="36" y1="74" x2="112" y2="138" stroke="#38bdf8" strokeWidth="2.1" />
        <text x="102" y="138" fill="#7dd3fc" fontSize="7.5" fontWeight="700">L(Y₀)</text>
        <line x1="48" y1="42" x2="124" y2="106" stroke="#34d399" strokeWidth="2.1" />
        <text x="108" y="96" fill="#6ee7b7" fontSize="7.5" fontWeight="700">L(Y₁)</text>
        <circle cx="76" cy="108" r="3.6" fill="#38bdf8" />
        <circle cx="76" cy="66" r="3.6" fill="#34d399" />
        {/* Projektionen rüber zu LM */}
        <line x1="76" y1="108" x2="187" y2="108" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="76" y1="66" x2="227" y2="66" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
        {/* Rechts: LM (i über Y) + Shift bei M↑ */}
        <line x1="154" y1="146" x2="266" y2="146" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="154" y1="146" x2="154" y2="20" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="142" y="28" fill="#94a3b8" fontSize="8.5" fontWeight="700">i</text>
        <text x="252" y="160" fill="#94a3b8" fontSize="8.5" fontWeight="700">Y</text>
        <line x1="164" y1="132" x2="246" y2="46" stroke="#fbbf24" strokeWidth="2.5" />
        <text x="242" y="42" fill="#fde68a" fontSize="8.5" fontWeight="800">LM₀</text>
        <line x1="184" y1="140" x2="262" y2="64" stroke="#34d399" strokeWidth="2.2" strokeDasharray="4 2" />
        <text x="234" y="138" fill="#6ee7b7" fontSize="8" fontWeight="800">LM₁ (M↑)</text>
        <circle cx="187" cy="108" r="3.6" fill="#38bdf8" />
        <circle cx="227" cy="66" r="3.6" fill="#34d399" />
      </svg>
    ),
    chain: [
      'Links (Geldmarkt): Steigt das Einkommen von Y₀ auf Y₁, brauchen alle mehr Transaktionskasse → L(Y₀) wandert nach rechts auf L(Y₁)',
      'Bei fixer realer Geldmenge M/P wird Geld knapp → Zins steigt von i₀ auf i₁ → rechts ergibt sich die STEIGENDE LM-Kurve!',
      'Geldmengenerhöhung (M ↑): Mehr Angebot M/P → LM verschiebt sich nach RECHTS/UNTEN (Zins sinkt!)',
      'Geldmengensenkung (M ↓) oder Preisanstieg (P ↑): Weniger reales M/P → LM verschiebt sich nach LINKS/OBEN (Zins steigt!)',
    ],
    specialCases: [
      'Achtung Richtungsfalle: LM nach RECHTS = nach UNTEN (Zins sinkt, expansiv)! LM nach LINKS = nach OBEN (Zins steigt, restriktiv)!',
      '3 Bereiche der LM: links flach (Liquiditätsfalle), Mitte steigend (Normalbereich), rechts senkrecht (Klassischer Bereich!).',
    ],
    formulas: [
      'Geldmarkt: M ÷ P = L(Y, i)',
      'M ↑ (oder P ↓) → LM rechts/unten',
      'M ↓ (oder P ↑) → LM links/oben',
    ],
  },
  {
    id: 'wp-islm-quadranten',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Klausuraufgabe Quadranten A, B, C, D & E)',
    title: 'IS-LM Ungleichgewichte: Die 4 Quadranten (A, B, C, D) um E',
    accent: 'rose',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="30" y1="152" x2="262" y2="152" stroke="#94a3b8" strokeWidth="1.6" />
        <line x1="30" y1="152" x2="30" y2="14" stroke="#94a3b8" strokeWidth="1.6" />
        <text x="242" y="167" fill="#94a3b8" fontSize="9.5" fontWeight="700">Y</text>
        <text x="14" y="24" fill="#94a3b8" fontSize="9.5" fontWeight="700">i</text>
        {/* IS & LM kreuzen sich bei E(146,84) */}
        <line x1="56" y1="22" x2="236" y2="146" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="238" y="146" fill="#7dd3fc" fontSize="9.5" fontWeight="800">IS</text>
        <line x1="56" y1="146" x2="236" y2="22" stroke="#fbbf24" strokeWidth="2.5" />
        <text x="238" y="26" fill="#fde68a" fontSize="9.5" fontWeight="800">LM</text>
        {/* Gleichgewicht E */}
        <circle cx="146" cy="84" r="5" fill="#34d399" stroke="#0f172a" strokeWidth="1.5" />
        <text x="142" y="74" fill="#6ee7b7" fontSize="10" fontWeight="900">E</text>
        {/* 4 Quadranten A, B, C, D */}
        <text x="116" y="34" fill="#fda4af" fontSize="8.8" fontWeight="800">A: I&lt;S · L&lt;M/P</text>
        <text x="128" y="46" fill="#cbd5e1" fontSize="8">← Y↓ · ↓ i↓</text>
        <text x="186" y="82" fill="#fde68a" fontSize="8.5" fontWeight="800">B: I&lt;S · L&gt;M/P</text>
        <text x="192" y="94" fill="#cbd5e1" fontSize="8">← Y↓ · ↑ i↑</text>
        <text x="112" y="132" fill="#6ee7b7" fontSize="8.8" fontWeight="800">C: I&gt;S · L&gt;M/P</text>
        <text x="126" y="144" fill="#cbd5e1" fontSize="8">→ Y↑ · ↑ i↑</text>
        <text x="36" y="82" fill="#7dd3fc" fontSize="8.5" fontWeight="800">D: I&gt;S · L&lt;M/P</text>
        <text x="42" y="94" fill="#cbd5e1" fontSize="8">→ Y↑ · ↓ i↓</text>
      </svg>
    ),
    chain: [
      'Punkt E (Schnittpunkt): Simultanes Gleichgewicht auf Gütermarkt (I = S) UND Geldmarkt (L = M/P)',
      'Quadrant A (oben): Über IS (I < S → Y ↓) & über LM (L < M/P → i ↓)',
      'Quadrant B (rechts): Über IS (I < S → Y ↓) & unter LM (L > M/P → i ↑)',
      'Quadrant C (unten): Unter IS (I > S → Y ↑) & unter LM (L > M/P → i ↑) · Quadrant D (links): I > S (Y ↑) & L < M/P (i ↓)',
    ],
    specialCases: [
      'Super-Eselsbrücke für die Klausur: ÜBER einer Kurve ist immer ÜBERANGEBOT (über IS = Güter-ÜA → Y runter; über LM = Geld-ÜA → Zins runter)!',
      'UNTER einer Kurve ist immer ÜBERNACHFRAGE (unter IS = Güter-ÜN → Y hoch; unter LM = Geld-ÜN → Zins hoch)!',
      'Der Geldmarkt passt sich viel schneller an als der Gütermarkt → Zins i springt zuerst vertikal auf LM, dann bewegt man sich auf LM Richtung E!',
    ],
    formulas: [
      'Über IS: I < S (Y ↓)  |  Unter IS: I > S (Y ↑)',
      'Über LM: L < M/P (i ↓)  |  Unter LM: L > M/P (i ↑)',
      'Punkt E: I = S  und  L = M/P',
    ],
  },
  {
    id: 'wp-islm-politik-alle',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Fiskal-/Geldpolitik & Senkrechte LM)',
    title: 'IS-LM: Alle 4 Politik-Shifts + Klassischer Bereich (100 % Crowding-Out)',
    accent: 'blue',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Links: Alle 4 Shifts Tabelle kompakt */}
        <rect x="10" y="16" width="136" height="144" rx="8" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="18" y="33" fill="#7dd3fc" fontSize="8.8" fontWeight="800">4 Politik-Richtungen</text>
        <text x="18" y="54" fill="#6ee7b7" fontSize="8" fontWeight="700">1. Exp. Fiskal (G↑ / T↓)</text>
        <text x="24" y="65" fill="#e2e8f0" fontSize="7.6">IS rechts → Y ↑, i ↑</text>
        <text x="18" y="84" fill="#fda4af" fontSize="8" fontWeight="700">2. Restr. Fiskal (G↓ / T↑)</text>
        <text x="24" y="95" fill="#e2e8f0" fontSize="7.6">IS links → Y ↓, i ↓</text>
        <text x="18" y="114" fill="#6ee7b7" fontSize="8" fontWeight="700">3. Exp. Geld (M↑)</text>
        <text x="24" y="125" fill="#e2e8f0" fontSize="7.6">LM rechts → Y ↑, i ↓</text>
        <text x="18" y="144" fill="#fda4af" fontSize="8" fontWeight="700">4. Restr. Geld (M↓)</text>
        <text x="24" y="154" fill="#e2e8f0" fontSize="7.6">LM links → Y ↓, i ↑</text>

        {/* Rechts: Senkrechte LM (Klassischer Bereich -> 100 % Crowding-Out!) */}
        <line x1="162" y1="148" x2="268" y2="148" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="162" y1="148" x2="162" y2="24" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="164" y="19" fill="#fde68a" fontSize="8.3" fontWeight="800">Senkrechte LM (Klassik)</text>
        <line x1="220" y1="30" x2="220" y2="148" stroke="#fbbf24" strokeWidth="2.6" />
        <text x="224" y="38" fill="#fde68a" fontSize="8.5" fontWeight="800">LM</text>
        <line x1="170" y1="74" x2="256" y2="140" stroke="#38bdf8" strokeWidth="2.1" />
        <line x1="184" y1="36" x2="266" y2="98" stroke="#34d399" strokeWidth="2.2" />
        <circle cx="220" cy="112" r="3.8" fill="#38bdf8" />
        <circle cx="220" cy="63" r="3.8" fill="#34d399" />
        <text x="226" y="92" fill="#fda4af" fontSize="7.8" fontWeight="800">i↑↑, Y fix!</text>
        <text x="168" y="164" fill="#fda4af" fontSize="7.8" fontWeight="700">100 % Crowding-Out!</text>
      </svg>
    ),
    chain: [
      'Expansive vs. Restriktive Fiskalpolitik verschiebt IS nach rechts (Y ↑, i ↑) bzw. links (Y ↓, i ↓)',
      'Expansive vs. Restriktive Geldpolitik verschiebt LM nach rechts (Y ↑, i ↓) bzw. links (Y ↓, i ↑)',
      'Klassischer Bereich (LM senkrecht rechts): Keine Spekulationskasse mehr vorhanden → Geldmenge ist komplett gebunden',
      'Expansive Fiskalpolitik (IS₀ → IS₁) treibt hier nur den Zins hoch (i₀ → i₁) → 100 % Crowding-Out (ΔY = 0)!',
    ],
    specialCases: [
      'Merke die 3 LM-Bereiche: Links flach (Fiskal 100 %, Geld 0 %) · Mitte normal (beides wirkt mit Teil-CO) · Rechts senkrecht (Fiskal 0 % / 100 % CO, Geld 100 %)!',
      'Policy Mix: Expansive Fiskalpolitik (IS rechts) + akkommodierende Geldpolitik (LM rechts) verhindert Zinsanstieg & Crowding-Out!',
    ],
    formulas: [
      'Fiskal = IS-Shift (i & Y gleichgerichtet)',
      'Geld = LM-Shift (i & Y gegenläufig)',
      'Senkrechte LM: 100 % Crowding-Out!',
    ],
  },
  {
    id: 'wp-ad-herleitung',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Herleitung der AD-Kurve aus IS-LM)',
    title: 'Herleitung der AD-Kurve (Preisanstieg P₀ → P₁ schiebt LM links)',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Oben: IS-LM (i über Y) */}
        <line x1="34" y1="78" x2="256" y2="78" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="34" y1="78" x2="34" y2="10" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="16" y="18" fill="#94a3b8" fontSize="9" fontWeight="700">i</text>
        <line x1="68" y1="16" x2="232" y2="72" stroke="#38bdf8" strokeWidth="2.2" />
        <text x="234" y="72" fill="#7dd3fc" fontSize="8.5" fontWeight="800">IS</text>
        <line x1="120" y1="74" x2="226" y2="18" stroke="#34d399" strokeWidth="2.2" />
        <text x="218" y="16" fill="#6ee7b7" fontSize="7.8" fontWeight="800">LM(P₀)</text>
        <line x1="76" y1="74" x2="182" y2="18" stroke="#fb7185" strokeWidth="2.2" />
        <text x="148" y="16" fill="#fda4af" fontSize="7.8" fontWeight="800">LM(P₁)</text>
        <circle cx="166" cy="50" r="3.6" fill="#34d399" />
        <circle cx="140" cy="40" r="3.6" fill="#fb7185" />
        {/* Projektionen runter */}
        <line x1="166" y1="50" x2="166" y2="156" stroke="#34d399" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="140" y1="40" x2="140" y2="156" stroke="#fb7185" strokeWidth="1.1" strokeDasharray="3 3" />
        {/* Unten: AD (P über Y) */}
        <line x1="34" y1="156" x2="256" y2="156" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="34" y1="156" x2="34" y2="94" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="14" y="102" fill="#94a3b8" fontSize="9" fontWeight="700">P</text>
        <text x="242" y="169" fill="#94a3b8" fontSize="9" fontWeight="700">Y</text>
        <line x1="94" y1="98" x2="226" y2="150" stroke="#a78bfa" strokeWidth="2.6" />
        <text x="228" y="150" fill="#c4b5fd" fontSize="9.5" fontWeight="800">AD</text>
        <circle cx="166" cy="126" r="4" fill="#34d399" />
        <circle cx="140" cy="116" r="4" fill="#fb7185" />
        <text x="133" y="169" fill="#fda4af" fontSize="8.5" fontWeight="800">Y₁</text>
        <text x="160" y="169" fill="#6ee7b7" fontSize="8.5" fontWeight="800">Y₀</text>
      </svg>
    ),
    chain: [
      'Ausgangspunkt: Preisniveau P₀ ergibt im oberen IS-LM-Diagramm LM(P₀) und Einkommen Y₀',
      'Steigt das Preisniveau auf P₁ (> P₀), schrumpft die reale Geldmenge M/P ↓',
      'Oben verschiebt sich LM nach links auf LM(P₁) → Zins i steigt → Investitionen I fallen → Y sinkt auf Y₁',
      'Unten im P-Y-Diagramm verbindet man (Y₀, P₀) und (Y₁, P₁) → FALLENDE Gesamtnachfragekurve AD!',
    ],
    specialCases: [
      'Verschiebung der AD-Kurve (bei gleichem P!): G ↑, T ↓ oder M ↑ schieben die gesamte AD-Kurve nach RECHTS!',
      'Bewegung AUF AD (Preisänderung P) ≠ Verschiebung VON AD (Fiskal- oder Geldpolitik)!',
    ],
    formulas: [
      'P ↑ → M/P ↓ → LM links → i ↑ → I ↓ → Y ↓',
      'G ↑ / T ↓ / M ↑  ⇒  AD-Kurve nach rechts!',
    ],
  },
  {
    id: 'wp-keynes-gesamtsystem',
    subject: 'WP',
    badge: 'WP · Kap. 2 (Keynesianisches 4-Quadranten-Gesamtsystem)',
    title: '4-Quadranten-Gesamtsystem: IS-LM ↔ AS-AD ↔ Y(N) ↔ Arbeitsmarkt',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* 4 vernetzte Quadranten */}
        <rect x="12" y="12" width="122" height="72" rx="7" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="20" y="27" fill="#7dd3fc" fontSize="8.5" fontWeight="800">1. IS-LM (i über Y)</text>
        <text x="20" y="42" fill="#e2e8f0" fontSize="7.4">G↑ / M↑ → IS / LM rechts</text>
        <text x="20" y="55" fill="#fda4af" fontSize="7.4">P↑ → M/P↓ → LM leicht links</text>
        <text x="20" y="70" fill="#6ee7b7" fontSize="7.5" fontWeight="700">→ Nachfrage Y &amp; Zins i</text>

        <rect x="146" y="12" width="122" height="72" rx="7" fill="rgba(167,139,250,0.10)" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="154" y="27" fill="#c4b5fd" fontSize="8.5" fontWeight="800">2. AS-AD (P über Y)</text>
        <text x="154" y="42" fill="#e2e8f0" fontSize="7.4">AD₀ → AD₁ (Nachfrage ↑)</text>
        <text x="154" y="55" fill="#fde68a" fontSize="7.4">Kurzfr. (w̄ starr): Y↑ &amp; P↑</text>
        <text x="154" y="70" fill="#fda4af" fontSize="7.5" fontWeight="700">Langfr. (Y*): nur P↑↑!</text>

        <rect x="146" y="94" width="122" height="72" rx="7" fill="rgba(52,211,153,0.10)" stroke="#34d399" strokeWidth="1.5" />
        <text x="154" y="109" fill="#6ee7b7" fontSize="8.5" fontWeight="800">3. Produktion Y(N, K̄)</text>
        <text x="154" y="124" fill="#e2e8f0" fontSize="7.4">Höheres BIP Y braucht</text>
        <text x="154" y="137" fill="#e2e8f0" fontSize="7.4">mehr Beschäftigung N!</text>
        <text x="154" y="152" fill="#6ee7b7" fontSize="7.5" fontWeight="700">Y₀ → Y₂ ⇒ N₀ → N₂</text>

        <rect x="12" y="94" width="122" height="72" rx="7" fill="rgba(251,191,36,0.10)" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="20" y="109" fill="#fde68a" fontSize="8.5" fontWeight="800">4. Arbeitsmarkt (w/p, N)</text>
        <text x="20" y="124" fill="#e2e8f0" fontSize="7.4">Nominallohn w̄ kurzfr. fix!</text>
        <text x="20" y="137" fill="#e2e8f0" fontSize="7.4">P ↑ → Reallohn w̄/P ↓</text>
        <text x="20" y="152" fill="#6ee7b7" fontSize="7.5" fontWeight="700">→ Firmen stellen ein (AL ↓)!</text>
      </svg>
    ),
    chain: [
      'Quadrant 1 (IS-LM): Expansive Politik (G ↑ oder M ↑) schiebt IS oder LM nach rechts → Nachfrage steigt auf Y₁',
      'Quadrant 2 (AS-AD): AD wandert nach rechts → Preise steigen (P₀ → P₁) → reale Geldmenge M/P ↓ bremst IS-LM leicht zurück auf Y₂',
      'Quadrant 3 (Produktionsfunktion Y über N): Das höhere BIP Y₂ erfordert mehr Arbeitskräfte (N₀ → N₂)',
      'Quadrant 4 (Arbeitsmarkt): Weil Nominallohn w̄ kurzfristig starr ist, senkt P ↑ den Reallohn w̄/P ↓ → unfreiwillige Arbeitslosigkeit sinkt!',
    ],
    specialCases: [
      'Langfristige Neoklassische Synthese: Sobald Arbeitnehmer höhere Nominallöhne w fordern, steigt w/p zurück → Y fällt auf Y* (Fiskal: 100 % CO · Geld: Neutralität)!',
      'Ruddies-Folie S. 192 Notation: Y₁ = Impuls bei konstantem P₀ (reines IS-LM) · Y₂ = echtes Kurzfrist-Ergebnis nach Preisanstieg P₁ (kleiner als Y₁)!',
    ],
    formulas: [
      'Kurzfrist: G↑/M↑ → P↑ → w̄/P↓ → N↑ → Y₂ > Y₀',
      'Rückkopplung: P↑ → M/P↓ → LM links → Y₂ < Y₁',
      'Langfrist: w steigt mit P → Y zurück auf Y*',
    ],
  },
  {
    id: 'wp-islm',
    subject: 'WP',
    badge: 'WP · Kap. 2–3 (Güter- & Geldmarkt)',
    title: 'IS-LM-Modell (Fiskal- vs. Geldpolitik)',
    accent: 'blue',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="234" y="167" fill="#94a3b8" fontSize="10" fontWeight="700">BIP Y</text>
        <text x="12" y="24" fill="#94a3b8" fontSize="10" fontWeight="700">Zins i</text>
        {/* LM Kurve */}
        <path d="M 48 134 L 96 134 Q 160 128 232 34" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
        <text x="235" y="38" fill="#fde68a" fontSize="9.5" fontWeight="800">LM</text>
        {/* IS0 und IS1 (expansive Fiskalpolitik) */}
        <line x1="68" y1="30" x2="196" y2="142" stroke="#38bdf8" strokeWidth="2.4" />
        <text x="188" y="148" fill="#7dd3fc" fontSize="9" fontWeight="800">IS₀</text>
        <line x1="108" y1="24" x2="236" y2="136" stroke="#34d399" strokeWidth="2.5" />
        <text x="228" y="144" fill="#6ee7b7" fontSize="9" fontWeight="800">IS₁</text>
        {/* E0(158,109) & E1(183,89) exakt auf IS ∩ LM */}
        <circle cx="158" cy="109" r="4.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.4" />
        <text x="142" y="106" fill="#e0f2fe" fontSize="9.5" fontWeight="800">E₀</text>
        <circle cx="183" cy="89" r="4.5" fill="#34d399" stroke="#0f172a" strokeWidth="1.4" />
        <text x="190" y="89" fill="#6ee7b7" fontSize="9.5" fontWeight="800">E₁</text>
        <text x="48" y="126" fill="#fda4af" fontSize="8" fontWeight="700">Liquiditätsfalle</text>
      </svg>
    ),
    chain: [
      'Expansive Fiskalpolitik (G ↑ / T ↓): IS verschiebt sich nach rechts (IS₀ → IS₁)',
      'Einkommen Y ↑ → Geldnachfrage Lᵀ ↑ → Zins i ↑',
      'Höherer Zins verdrängt private Investitionen (Crowding-Out)',
      'Expansive Geldpolitik (M ↑): LM nach rechts → Zins i ↓ → Investitionen I ↑ → Y ↑',
    ],
    specialCases: [
      'Liquiditätsfalle (flacher LM-Teil, i ≈ 0): Geldpolitik WIRKUNGSLOS („Pushing on a String“), Fiskalpolitik MAXIMAL wirksam (kein Crowding-Out!).',
      'Klassischer Bereich (senkrechter LM-Teil): Fiskalpolitik führt zu 100 % Crowding-Out, nur Geldpolitik wirkt.',
      'Investitionsfalle (senkrechte IS): I reagiert nicht auf Zins → Geldpolitik wirkungslos, nur Fiskalpolitik hilft!',
    ],
    formulas: [
      'IS (Gütermarkt): Y = C(Y−T) + I(i) + G',
      'LM (Geldmarkt): M/P = L(Y, i)',
      'Staatsausgaben-Mult.: ΔY = [1 / (1−c)] · ΔG',
    ],
  },
  {
    id: 'wp-traps',
    subject: 'WP',
    badge: 'WP · Kap. 2–3 (Sonderfälle IS-LM · Tafelbild)',
    title: 'Liquiditätsfalle (LM flach) & Investitionsfalle (IS senkrecht)',
    accent: 'blue',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Links: Liquiditätsfalle */}
        <line x1="18" y1="145" x2="132" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="18" y1="145" x2="18" y2="24" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="22" y="20" fill="#7dd3fc" fontSize="8.8" fontWeight="800">Liquiditätsfalle</text>
        <path d="M 22 124 L 84 124 Q 108 122 126 52" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
        <path d="M 22 124 L 102 124 Q 120 122 132 70" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="4 2" />
        <line x1="26" y1="54" x2="80" y2="142" stroke="#38bdf8" strokeWidth="2.2" />
        <circle cx="69" cy="124" r="4" fill="#fb7185" />
        <text x="26" y="138" fill="#fda4af" fontSize="7.5" fontWeight="700">Y₀ bleibt gleich!</text>
        {/* Rechts: Investitionsfalle */}
        <line x1="156" y1="145" x2="266" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="156" y1="145" x2="156" y2="24" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="160" y="20" fill="#fde68a" fontSize="8.8" fontWeight="800">Investitionsfalle</text>
        <line x1="208" y1="34" x2="208" y2="145" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="212" y="42" fill="#7dd3fc" fontSize="8.5" fontWeight="800">IS</text>
        <line x1="162" y1="124" x2="250" y2="48" stroke="#fbbf24" strokeWidth="2.2" />
        <line x1="178" y1="140" x2="264" y2="66" stroke="#34d399" strokeWidth="2.2" strokeDasharray="4 2" />
        <circle cx="208" cy="84" r="3.8" fill="#fbbf24" />
        <circle cx="208" cy="114" r="3.8" fill="#34d399" />
        <text x="162" y="138" fill="#fda4af" fontSize="7.5" fontWeight="700">i ↓, aber Y₀ fix!</text>
      </svg>
    ),
    chain: [
      'Zentralbank betreibt expansive Geldpolitik (M ↑ → LM₀ verschiebt sich nach rechts auf LM₁)',
      'Liquiditätsfalle (links): Zins ist nahe 0 % (LM flach) → Geld landet in Spekulationskasse → i sinkt nicht, Y bleibt Y₀!',
      'Investitionsfalle (rechts): IS steht senkrecht (Pessimismus) → i sinkt zwar, aber Firmen investieren nicht → Y bleibt Y₀!',
      'Lösung in beiden Fällen: Fiskalpolitik (IS₀ → IS₁ nach rechts) wirkt zu 100 % ohne Crowding-Out!',
    ],
    specialCases: [
      'Geldpolitik-Rückkopplung (Normalfall): M ↑ senkt i zuerst stark auf i_tmp, aber steigendes Y erhöht Geldnachfrage L(Y₁) → Endzins i₁ liegt ZWISCHEN i₀ und i_tmp!',
      'Historisches Beispiel Liquiditätsfalle: Japan seit 1990er Jahren / Eurozone-Nullzinsphase.',
      'Merksatz: Bei waagerechter LM ODER senkrechter IS ist Geldpolitik wirkungslos, Fiskalpolitik maximal wirksam!',
    ],
    formulas: [
      'Liquiditätsfalle: LM waagerecht (∂L/∂i → −∞)',
      'Investitionsfalle: IS senkrecht (∂I/∂i = 0)',
      'Fiskalpolitik hier: 0 % Crowding-Out!',
    ],
  },
  {
    id: 'wp-asad',
    subject: 'WP',
    badge: 'WP · Kap. 2–3 (Güter- & Geldmarkt)',
    title: 'AS-AD-Modell (Nachfrage- vs. Angebotsschock)',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="234" y="167" fill="#94a3b8" fontSize="10" fontWeight="700">BIP Y</text>
        <text x="12" y="24" fill="#94a3b8" fontSize="10" fontWeight="700">Preis P</text>
        {/* Y* Potential */}
        <line x1="150" y1="20" x2="150" y2="150" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="145" y="164" fill="#cbd5e1" fontSize="9.5" fontWeight="800">Y*</text>
        {/* AD0 */}
        <line x1="68" y1="30" x2="226" y2="140" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="228" y="144" fill="#7dd3fc" fontSize="9.5" fontWeight="800">AD</text>
        {/* SRAS0 und SRAS1 (Angebotsschock -> Stagflation!) */}
        <line x1="58" y1="133" x2="228" y2="49" stroke="#34d399" strokeWidth="2.5" />
        <text x="230" y="53" fill="#6ee7b7" fontSize="9" fontWeight="800">AS₀</text>
        <line x1="58" y1="99" x2="228" y2="15" stroke="#fb7185" strokeWidth="2.5" />
        <text x="230" y="20" fill="#fda4af" fontSize="9" fontWeight="800">AS₁</text>
        {/* Exakte Schnittpunkte E0(150,87) auf AD∩AS0∩Y* und E1(122,67) auf AD∩AS1 */}
        <circle cx="150" cy="87" r="4.5" fill="#34d399" stroke="#0f172a" strokeWidth="1.4" />
        <text x="157" y="96" fill="#6ee7b7" fontSize="9.5" fontWeight="800">E₀</text>
        <circle cx="122" cy="67" r="4.5" fill="#fb7185" stroke="#0f172a" strokeWidth="1.4" />
        <text x="100" y="61" fill="#fda4af" fontSize="9.5" fontWeight="800">E₁ (Stagfl.)</text>
      </svg>
    ),
    chain: [
      'Negativer Angebotsschock (Energie/Löhne ↑): AS verschiebt sich nach links oben (AS₀ → AS₁)',
      'Preisniveau P steigt UND reales BIP Y sinkt gleichzeitig (= STAGFLATION!)',
      'Dilemma der Geldpolitik: AD ↑ rettet Jobs, treibt aber P noch höher; AD ↓ bremst P, vertieft aber Rezession',
      'Nur Angebotspolitik (Produktivität ↑, Bürokratie ↓) verschiebt AS wieder nach rechts unten!',
    ],
    specialCases: [
      'Keynesianischer Bereich (flache AS): AD ↑ erhöht Y stark ohne Inflation.',
      'Klassischer Bereich (senkrechte AS bei Y*): AD ↑ erzeugt reine Inflation ohne reales Wachstum!',
      'EZB-Mandat (Art. 127 AEUV): Preisstabilität hat strikten Vorrang vor Beschäftigung.',
    ],
    formulas: [
      'Quantitätsgleichung: M · V = P · Y',
      'EZB-Ziel: π* = 2 % HVPI (symmetrisch)',
      'Geldschöpfung: ΔM = ΔZ · (1 / r)',
    ],
  },
  {
    id: 'wp-laffer-lorenz',
    subject: 'WP',
    badge: 'WP · Kap. 3 (Fiskal & Verteilung)',
    title: 'Laffer-Kurve & Lorenz-Kurve (Gini)',
    accent: 'amber',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Links: Laffer */}
        <line x1="20" y1="145" x2="134" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="20" y1="145" x2="20" y2="25" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M 20 145 Q 76 10 128 145" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
        <line x1="75" y1="78" x2="75" y2="145" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="75" cy="78" r="4" fill="#fbbf24" />
        <text x="16" y="159" fill="#94a3b8" fontSize="7.5" fontWeight="700">0%</text>
        <text x="70" y="160" fill="#fde68a" fontSize="9" fontWeight="800">t*</text>
        <text x="116" y="159" fill="#94a3b8" fontSize="7.5" fontWeight="700">100%</text>
        <text x="26" y="22" fill="#fde68a" fontSize="9.5" fontWeight="800">Laffer (T)</text>
        <text x="81" y="74" fill="#fda4af" fontSize="8" fontWeight="700">Prohibitiv!</text>
        {/* Rechts: Lorenz (echtes Quadrat 105×105 für exakte 45°-Gleichverteilungsgerade) */}
        <rect x="160" y="40" width="105" height="105" fill="none" stroke="#475569" strokeWidth="1.2" />
        <line x1="160" y1="145" x2="265" y2="40" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M 160 145 Q 232 135 265 40" fill="rgba(56,189,248,0.22)" stroke="#34d399" strokeWidth="2.5" />
        <text x="164" y="28" fill="#6ee7b7" fontSize="9.5" fontWeight="800">Lorenz (Gini)</text>
        <text x="204" y="110" fill="#7dd3fc" fontSize="9" fontWeight="800">Fläche A</text>
      </svg>
    ),
    chain: [
      'Laffer: Steuersatz 0 % → T = 0; Steuersatz 100 % → kein Leistungsanreiz → T = 0',
      'Rechts von t* (Prohibitivbereich): Steuersenkung erhöht sogar Steuereinnahmen (Anreize ↑, Schwarzarbeit ↓)',
      'Lorenz: 45°-Diagonale = perfekte Gleichverteilung (Gini = 0)',
      'Je stärker der Bauch nach rechts unten durchhängt, desto ungleicher (Gini → 1)',
    ],
    specialCases: [
      'Schuldenbremse (Art. 109/115 GG): Bund max. 0,35 % BIP strukturelle Neuverschuldung; Konjunkturkomponente & Notlagenklausel.',
      'Maastricht-Kriterien: Max. 3 % Neuverschuldung & max. 60 % Gesamtschuldenstand am BIP.',
      'Kalte Progression: Höhere Grenzsteuer trotz nur inflationsbedingtem Nominallohnplus.',
    ],
    formulas: [
      'Gini = Fläche A ÷ (Fläche A + B) ∈ [0; 1]',
      'Steueraufkommen: T = t · Bemessungsgrundlage(t)',
      'EU-Kriterien: Defizit ≤ 3 % · Schulden ≤ 60 % BIP',
    ],
  },
  {
    id: 'wp-ezb-korridor',
    subject: 'WP',
    badge: 'WP · Kap. 3.2 (Geldpolitik · Sept. 2024)',
    title: 'EZB-Interbankenmarkt & Zinskorridor (SRF / HRS / EF)',
    accent: 'emerald',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="230" y="167" fill="#94a3b8" fontSize="9.5" fontWeight="700">ZBG</text>
        <text x="8" y="24" fill="#94a3b8" fontSize="9.5" fontWeight="700">€STR</text>
        {/* SRF Obergrenze */}
        <line x1="34" y1="42" x2="254" y2="42" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="150" y="36" fill="#fda4af" fontSize="8.5" fontWeight="800">SRF = HRS + 25 BP</text>
        {/* HRS Mitte */}
        <line x1="34" y1="86" x2="254" y2="86" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="220" y="81" fill="#fde68a" fontSize="8.5" fontWeight="800">HRS</text>
        {/* EF Untergrenze */}
        <line x1="34" y1="116" x2="254" y2="116" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="152" y="130" fill="#6ee7b7" fontSize="8.5" fontWeight="800">EF = HRS − 15 BP</text>
        {/* Geknicktes Angebot A: senkrecht bis SRF, dann waagerecht! */}
        <polyline points="122,150 122,42 254,42" fill="none" stroke="#fb7185" strokeWidth="2.6" />
        <text x="126" y="64" fill="#fda4af" fontSize="9.5" fontWeight="800">A</text>
        {/* Geknickte Nachfrage N: fallend bis EF, dann waagerecht! */}
        <polyline points="58,28 168,116 254,116" fill="none" stroke="#38bdf8" strokeWidth="2.6" />
        <text x="64" y="34" fill="#7dd3fc" fontSize="9.5" fontWeight="800">N</text>
        {/* Schnittpunkt €STR */}
        <circle cx="122" cy="79" r="4.5" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.4" />
        <text x="129" y="77" fill="#fde68a" fontSize="8.5" fontWeight="800">€STR</text>
      </svg>
    ),
    chain: [
      'Geschäftsbanken handeln täglich Zentralbankgeld (ZBG) am Interbankenmarkt zum Zinssatz €STR',
      'Steigt Nachfrage stark → Angebot A knickt an der Obergrenze SRF (HRS + 25 BP) WAAGERECHT nach rechts ab',
      'Bei Liquiditätsüberschuss → Nachfrage N knickt an der Untergrenze EF (HRS − 15 BP) WAAGERECHT nach rechts ab',
      'Ergebnis: Der Tagesgeldsatz €STR bleibt zuverlässig im EZB-Zinskorridor [EF ; SRF] gefangen!',
    ],
    specialCases: [
      'Prüfungs-Korrektur (Görgens/Ruckriegel/Seitz): Angebot A und Nachfrage N laufen NICHT gerade durch — beide KNICKEN an SRF bzw. EF waagerecht ab!',
      'Neues operatives EZB-Rahmenwerk (seit Sept. 2024): Asymmetrischer Korridor mit nur noch 15 BP Abstand zwischen HRS und EF (vorher 50 BP)!',
      'Im aktuellen Überschussliquiditäts-Regime liegt €STR dauerhaft knapp an der Untergrenze EF (faktischer Leitzins!).',
    ],
    formulas: [
      'Obergrenze SRF = HRS + 25 BP',
      'Untergrenze EF = HRS − 15 BP (ab 09/2024)',
      'EF ≤ €STR ≤ SRF (Zinskorridor)',
    ],
  },
  {
    id: 'wp-geldschoepfung',
    subject: 'WP',
    badge: 'WP · Kap. 3.2 (Instrumente · Geldschöpfung & Multiplikator)',
    title: 'Zentralbankgeldschöpfung, Aktive/Passive Giralgeldschöpfung & Multiplikator',
    accent: 'emerald',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Oben: EZB schafft ZBG */}
        <rect x="14" y="10" width="252" height="36" rx="7" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="24" y="25" fill="#7dd3fc" fontSize="8.8" fontWeight="800">1. EZB (Zentralbank) → schafft Zentralbankgeld (ZBG)</text>
        <text x="24" y="39" fill="#e2e8f0" fontSize="7.6">Wertpapierkauf / Tender-Kredit an GB → Bargeld + Bankreserven (r = 1 %)</text>

        {/* Pfeil nach unten */}
        <line x1="140" y1="46" x2="140" y2="58" stroke="#fbbf24" strokeWidth="2" />

        {/* Mitte: Geschäftsbank (GB) Bilanz: Aktiv vs. Passiv */}
        <rect x="14" y="58" width="122" height="60" rx="7" fill="rgba(52,211,153,0.12)" stroke="#34d399" strokeWidth="1.5" />
        <text x="22" y="73" fill="#6ee7b7" fontSize="8.3" fontWeight="800">Aktive Giralgeldsch.</text>
        <text x="22" y="86" fill="#e2e8f0" fontSize="7.4">GB vergibt Kredit →</text>
        <text x="22" y="98" fill="#e2e8f0" fontSize="7.4">Forderung (+) &amp; Giro (+)</text>
        <text x="22" y="111" fill="#6ee7b7" fontSize="7.5" fontWeight="800">⇒ NEUES Buchgeld (M1↑)</text>

        <rect x="144" y="58" width="122" height="60" rx="7" fill="rgba(251,191,36,0.10)" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="152" y="73" fill="#fde68a" fontSize="8.3" fontWeight="800">Passive Giralgeldsch.</text>
        <text x="152" y="86" fill="#e2e8f0" fontSize="7.4">Kunde zahlt bar ein →</text>
        <text x="152" y="98" fill="#e2e8f0" fontSize="7.4">Bargeld → Buchgeld</text>
        <text x="152" y="111" fill="#fde68a" fontSize="7.5" fontWeight="800">⇒ M1 erst fix, aber ÜR↑!</text>

        {/* Unten: Multiplikator-Formel */}
        <rect x="14" y="126" width="252" height="40" rx="7" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="24" y="143" fill="#ffffff" fontSize="9.2" fontWeight="900">ΔM = m · ÜR   mit   m = 1 ÷ [ c + r · (1 − c) ]</text>
        <text x="24" y="158" fill="#c4b5fd" fontSize="7.6">Beispiel S. 341: ÜR=1.500 €, r=25 %, c=1/3 → m = 2 → ΔM = 3.000 €</text>
      </svg>
    ),
    chain: [
      'Zentralbankgeldschöpfung: Nur die EZB schafft Zentralbankgeld (ZBG = Bargeld + Bankreserven bei der EZB)',
      'Passive Giralgeldschöpfung: Bargeldeinzahlung bei einer Geschäftsbank (GB) erzeugt Überschussreserve (ÜR)',
      'Aktive Giralgeldschöpfung: Kreditvergabe der GB verlängert ihre Bilanz (Forderung + Sichteinlage) → neues Buchgeld entsteht!',
      'Grenzen der Geldschöpfung: Mindestreservepflicht (r = 1 %, 0 % Zins) & Bargeldquote (c) bestimmen den Multiplikator m = 1 ÷ [c + r·(1−c)]',
    ],
    specialCases: [
      'Warum gab es nach 2008 trotz QE kaum Inflation? Banken ließen ÜR bei der EZB liegen statt Kredite zu vergeben → realer Multiplikator brach ein!',
      'Steigen Bargeldquote c ODER Mindestreservesatz r, wird der Nenner größer → Geldschöpfungsmultiplikator m SINKT!',
      'Mengentender (EZB setzt Zins fest, Repartierung bei Überzeichnung) vs. Zinstender (amerikanisch = eigener Zins vs. holländisch = einheitlicher Zins).',
    ],
    formulas: [
      'm = 1 ÷ [c + r · (1 − c)]   |   ΔM = m · ÜR',
      'M1 = Bargeld + Sichteinlagen (S. 309)',
      'Langfristig: Inflation p ≈ m − y (M·V = P·Y)',
    ],
  },
  {
    id: 'wp-arbeitslosigkeit-typen',
    subject: 'WP',
    badge: 'WP · Kap. 3.3 (Arbeitsmarktpolitik & Strukturelle AL)',
    title: '4 Arten der Arbeitslosigkeit (v. a. Strukturelle AL) & Politik-Mix',
    accent: 'amber',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <rect x="12" y="12" width="124" height="58" rx="7" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="20" y="28" fill="#7dd3fc" fontSize="8.5" fontWeight="800">1. Friktionell (Suche)</text>
        <text x="20" y="42" fill="#e2e8f0" fontSize="7.4">Kurzer Jobwechsel</text>
        <text x="20" y="56" fill="#6ee7b7" fontSize="7.4">→ Vermittlung / normal</text>

        <rect x="144" y="12" width="124" height="58" rx="7" fill="rgba(52,211,153,0.10)" stroke="#34d399" strokeWidth="1.4" />
        <text x="152" y="28" fill="#6ee7b7" fontSize="8.5" fontWeight="800">2. Saisonal (Wetter)</text>
        <text x="152" y="42" fill="#e2e8f0" fontSize="7.4">Bau, Tourismus, Winter</text>
        <text x="152" y="56" fill="#6ee7b7" fontSize="7.4">→ Saison-Kurzarbeit</text>

        <rect x="12" y="78" width="124" height="62" rx="7" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="20" y="94" fill="#fde68a" fontSize="8.5" fontWeight="800">3. Konjunkturell</text>
        <text x="20" y="108" fill="#e2e8f0" fontSize="7.4">Rezession / Nachfrage ↓</text>
        <text x="20" y="121" fill="#fde68a" fontSize="7.4" fontWeight="700">→ Fiskal- / Geldpolitik</text>
        <text x="20" y="133" fill="#cbd5e1" fontSize="7.2">+ Kurzarbeitergeld</text>

        <rect x="144" y="78" width="124" height="62" rx="7" fill="rgba(251,113,133,0.14)" stroke="#fb7185" strokeWidth="1.7" />
        <text x="152" y="94" fill="#fda4af" fontSize="8.5" fontWeight="900">4. STRUKTURELL!</text>
        <text x="152" y="108" fill="#ffe4e6" fontSize="7.4">Mismatch: Quali / Region</text>
        <text x="152" y="121" fill="#fda4af" fontSize="7.4" fontWeight="700">✗ KEIN Konjunkturpaket!</text>
        <text x="152" y="133" fill="#6ee7b7" fontSize="7.2" fontWeight="700">✓ Bildung, Umschulung!</text>

        <rect x="12" y="146" width="256" height="22" rx="6" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" strokeWidth="1.2" />
        <text x="22" y="160" fill="#c4b5fd" fontSize="7.6" fontWeight="700">Ruddies: Ordnungspolitik &amp; Bildung statt Erhaltungssubventionen („Anmaßung von Wissen“)</text>
      </svg>
    ),
    chain: [
      'Ursache genau diagnostizieren: Nicht jede Arbeitslosigkeit hat denselben Grund — falsches Mittel schadet!',
      'Konjunkturelle AL (Nachfragemangel): Kurzarbeit + stabilisierende Makropolitik',
      'Strukturelle AL (Mismatch nach Qualifikation, Branche oder Region): Konjunkturprogramme verpuffen in Inflation!',
      'Lösung bei struktureller AL: Aktive AMP (Weiterbildung, Umschulung, Mobilität), Bildungsreformen & flexible Arbeitsmärkte',
    ],
    specialCases: [
      'Passive AMP (ALG I / Bürgergeld): Sichert Einkommen, aber zu hohe Lohnersatzraten senken den Suchanreiz (Reservationslohn ↑).',
      'Insider-Outsider-Effekt: Hohe Tariflöhne schützen Beschäftigte (Insider), versperren Arbeitslosen (Outsidern) aber den Einstieg.',
      'Erhaltungssubventionen (z. B. für schrumpfende Industrien): Laut Prof. Ruddies schädlich („Anmaßung von Wissen“ nach Hayek)!',
    ],
    formulas: [
      'Natürliche AL (u*) ≈ Friktionell + Strukturell',
      'Abh. AL-Quote = AL ÷ (Eᵃ + AL)  [immer höchste Quote!]',
      'Aktive AMP (Qualifizierung) vs. Passive AMP (Lohnersatz)',
    ],
  },
  // ===================== IUF (Internationale Unternehmensführung) =====================
  {
    id: 'iuf-bcg-dupont',
    subject: 'IUF',
    badge: 'IUF · Kap. 3 & 6',
    title: 'BCG-Portfolio-Matrix & DuPont / EVA',
    accent: 'cyan',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* 2x2 BCG Matrix */}
        <rect x="44" y="20" width="102" height="62" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="1.5" />
        <rect x="146" y="20" width="102" height="62" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.5" />
        <rect x="44" y="82" width="102" height="62" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="146" y="82" width="102" height="62" fill="rgba(251,113,133,0.16)" stroke="#fb7185" strokeWidth="1.5" />
        <text x="64" y="48" fill="#6ee7b7" fontSize="11" fontWeight="800">★ STARS</text>
        <text x="58" y="65" fill="#cbd5e1" fontSize="8.5">Investieren</text>
        <text x="155" y="48" fill="#fde68a" fontSize="11" fontWeight="800">? QUESTION M.</text>
        <text x="160" y="65" fill="#cbd5e1" fontSize="8.5">Selektieren</text>
        <text x="55" y="110" fill="#7dd3fc" fontSize="11" fontWeight="800">💰 CASH COWS</text>
        <text x="58" y="127" fill="#cbd5e1" fontSize="8.5">Abschöpfen</text>
        <text x="158" y="110" fill="#fda4af" fontSize="11" fontWeight="800">🐕 POOR DOGS</text>
        <text x="160" y="127" fill="#cbd5e1" fontSize="8.5">Desinvestieren</text>
        <text x="8" y="88" fill="#94a3b8" fontSize="9" fontWeight="700" transform="rotate(-90 14 88)">Wachstum ↑</text>
        <text x="72" y="162" fill="#94a3b8" fontSize="9" fontWeight="700">← Rel. Marktanteil (hoch | niedrig)</text>
      </svg>
    ),
    chain: [
      'Cash Cows finanzieren mit ihrem Überschuss aussichtsreiche Question Marks',
      'Erfolgreiche Question Marks werden zu Stars (hohes Wachstum + hoher rel. Marktanteil)',
      'Wenn Markt reift, werden Stars zu neuen Cash Cows; Verlierer landen bei Poor Dogs',
      'Finanzsteuerung über EVA: Wert wird nur geschaffen, wenn ROIC > WACC!',
    ],
    specialCases: [
      'BCG-Achsen-Falle: X-Achse (rel. Marktanteil) läuft klassisch von HOCH (links) nach NIEDRIG (rechts)!',
      'Rel. Marktanteil = eigener Umsatz ÷ Umsatz größter Konkurrent (Trennlinie = 1,0).',
      'EVA vs. Gewinn: Buchgewinn kann positiv sein, aber EVA negativ, wenn Kapitalkosten (WACC) nicht gedeckt sind!',
    ],
    formulas: [
      'ROI (DuPont) = Umsatzrendite × Kapitalumschlag',
      'EVA = NOPAT − (NOA × WACC)',
      'EVA = (ROIC − WACC) × NOA',
    ],
  },
  {
    id: 'iuf-bleicher-fiedler',
    subject: 'IUF',
    badge: 'IUF · Kap. 1–3 (Leffers)',
    title: 'St. Galler 9-Felder-Matrix (Bleicher) & Fiedler 8 Oktanten',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* 3x3 St. Galler Matrix */}
        <rect x="26" y="24" width="228" height="36" rx="6" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="1.6" />
        <rect x="26" y="68" width="228" height="36" rx="6" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeWidth="1.6" />
        <rect x="26" y="112" width="228" height="36" rx="6" fill="rgba(52,211,153,0.12)" stroke="#34d399" strokeWidth="1.6" />
        <line x1="102" y1="24" x2="102" y2="148" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="178" y1="24" x2="178" y2="148" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="40" y="16" fill="#cbd5e1" fontSize="8.5" fontWeight="700">Strukturen</text>
        <text x="115" y="16" fill="#cbd5e1" fontSize="8.5" fontWeight="700">Aktivitäten</text>
        <text x="195" y="16" fill="#cbd5e1" fontSize="8.5" fontWeight="700">Verhalten</text>
        <text x="34" y="45" fill="#7dd3fc" fontSize="9" fontWeight="800">NORMATIV</text>
        <text x="110" y="45" fill="#e2e8f0" fontSize="8">Vision / Politik</text>
        <text x="184" y="45" fill="#7dd3fc" fontSize="8" fontWeight="700">→ Legitimität</text>
        <text x="34" y="89" fill="#fde68a" fontSize="9" fontWeight="800">STRATEGISCH</text>
        <text x="110" y="89" fill="#e2e8f0" fontSize="8">Ebenen −50%</text>
        <text x="184" y="89" fill="#fde68a" fontSize="8" fontWeight="700">→ Effektivität</text>
        <text x="34" y="133" fill="#6ee7b7" fontSize="9" fontWeight="800">OPERATIV</text>
        <text x="110" y="133" fill="#e2e8f0" fontSize="8">90-Tage-Zykl.</text>
        <text x="184" y="133" fill="#6ee7b7" fontSize="8" fontWeight="700">→ Effizienz</text>
        <text x="30" y="166" fill="#94a3b8" fontSize="8">Fiedler: Okt. 1–3 &amp; 8 = Aufgabe · Okt. 4–7 (Bayer KI-Team!) = Beziehung</text>
      </svg>
    ),
    chain: [
      'Bleicher-Integration: Normativ (Legitimität) ↔ Strategisch (Effektivität) ↔ Operativ (Effizienz) — Merkwort L-E-E!',
      'Bayer DSO Zuordnung: 50 % weniger Ebenen = Strategisch/Strukturen · 90-Tage-Zyklen = Operativ/Strukturen · LIFE = Normativ/Verhalten',
      'Horizontale Integration: Neue Struktur scheitert ohne Kultur-/Verhaltenswandel (Chef → Coach)!',
      'Fiedler (1967): Stil ist FIX (LPC ≤57 Aufgabe, ≥64 Beziehung) → Situation anpassen! Rangfolge: 1. Beziehung · 2. Aufgabenstruktur · 3. Positionsmacht',
    ],
    specialCases: [
      'Leffers-Falle: 90-Tage-Zyklen sind OPERATIV/Strukturen, NICHT strategisch! Und „Health for all, Hunger for none“ ist VISION (nicht Mission).',
      'Fiedler-Falle: Neues Bayer-KI-Team (gut / niedrig / schwach) = Oktant 4 → BEZIEHUNGSORIENTIERT!',
      'EU AI Act: Emotionserkennung seit 02/2025 verboten · Transparenz 08/2026 · Hochrisiko HR ab 12/2027.',
    ],
    formulas: [
      'Leffers-Schema: Modell (+ Autor) → Zuordnung „weil…“ → Bayer → Grenze',
      'k_e (CAPM) = r_f + β · (r_m − r_f) · SV = UW − FK',
      'DCGK: Muss (Gesetz) · Soll (Comply or Explain) · Sollte',
    ],
  },
  {
    id: 'iuf-woerz-orga',
    subject: 'IUF',
    badge: 'IUF · Kap. 5–7 (Wörz & Strategie)',
    title: 'Wörz-Faden (Dunbar → Harari → Kultur) & Mintzberg / KKV',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <rect x="16" y="26" width="76" height="48" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="26" y="47" fill="#7dd3fc" fontSize="9.5" fontWeight="800">≤ 150 MA</text>
        <text x="24" y="62" fill="#e2e8f0" fontSize="8">Dunbar (Klatsch)</text>
        <line x1="94" y1="50" x2="112" y2="50" stroke="#fbbf24" strokeWidth="2.2" />
        <rect x="114" y="26" width="76" height="48" rx="8" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="1.8" />
        <text x="124" y="47" fill="#fde68a" fontSize="9.5" fontWeight="800">&gt; 150 MA</text>
        <text x="122" y="62" fill="#e2e8f0" fontSize="8">Harari (Fiktion)</text>
        <line x1="192" y1="50" x2="208" y2="50" stroke="#34d399" strokeWidth="2.2" />
        <rect x="210" y="26" width="58" height="48" rx="8" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="1.8" />
        <text x="220" y="47" fill="#6ee7b7" fontSize="9.5" fontWeight="800">Kultur</text>
        <text x="216" y="62" fill="#e2e8f0" fontSize="7.5">7 Funkt.</text>
        <rect x="16" y="96" width="252" height="58" rx="8" fill="rgba(167,139,250,0.10)" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="28" y="114" fill="#c4b5fd" fontSize="9" fontWeight="800">Center-Autonomie: Cost → Revenue → Profit → Investment</text>
        <text x="28" y="130" fill="#e2e8f0" fontSize="8">Mintzberg: Kein „One fits all“ · 5 P (Plan, Ploy, Pattern, Position, Persp.)</text>
        <text x="28" y="145" fill="#6ee7b7" fontSize="8">KKV: 1) wichtig · 2) wahrgenommen · 3) dauerhaft · VRIO (Barney)</text>
      </svg>
    ),
    chain: [
      'Dunbar (≤150: Sprache/Klatsch) → Harari (>150: gemeinsame Fiktionen) → 7 Kulturfunktionen (O-S-M-I-K-V-L)',
      '4 Regionalmodelle: Investor (US/UK) · Chinese Family (Guanxi) · Keiretsu (Main Bank, sozial stark!) · German Codetermination',
      'Organisationsformen: Einlinie (funktional, Stablinie OHNE Weisung, divisional!) vs. Mehrlinie (Matrix, Tensor)',
      'Strategie (Kap. 5): Beabsichtigt → Bewusst + Emergent (Honda Super Cub!) = Realisierte Strategie',
    ],
    specialCases: [
      'Falle: Divisionale Organisation ist EINLINIE! Informelle Orga niemals verbieten (wichtiges Korrektiv).',
      'DEI (Byrne): Similarity-Attraction → in diversen Teams gezielt Gemeinsamkeiten für Wir-Gefühl fördern; Programme für ALLE öffnen (Dobbin/Kalev).',
      '3 Strategieebenen (Folie 19): Portfolio = Unternehmen · Wettbewerb = Geschäftsfeld · F&E/HR/Prod. = Funktional.',
    ],
    formulas: [
      'O-S-M-I-K-V-L = 7 Funktionen von Kultur',
      'Schwellen: HinSchG 50 · DrittelbG >500 · CSRD >1.000 · MitbestG >2.000',
      'Realisierte Strat. = Bewusst + Emergent (Mintzberg)',
    ],
  },
  {
    id: 'iuf-strategie-kap5',
    subject: 'IUF',
    badge: 'IUF · NEU Kap. 5.2–5.3 & Krones',
    title: 'VRIO/TOWS, Porter/Outpacing, Blue Ocean & Krones/China',
    accent: 'cyan',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Porter 2x2 + Blue Ocean + Krones */}
        <rect x="14" y="16" width="122" height="44" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="22" y="34" fill="#7dd3fc" fontSize="8.8" fontWeight="800">Kostenführerschaft</text>
        <text x="22" y="49" fill="#cbd5e1" fontSize="7.8">Aldi · Ryanair · Shein</text>
        <rect x="144" y="16" width="122" height="44" rx="6" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="1.5" />
        <text x="152" y="34" fill="#6ee7b7" fontSize="8.8" fontWeight="800">Differenzierung</text>
        <text x="152" y="49" fill="#cbd5e1" fontSize="7.8">Miele · Apple · Lufthansa</text>
        <rect x="14" y="66" width="122" height="44" rx="6" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="22" y="84" fill="#fde68a" fontSize="8.8" fontWeight="800">Kosten-/Diff.-Fokus</text>
        <text x="22" y="99" fill="#cbd5e1" fontSize="7.8">FlixBus/Dacia · Porsche/Rolex</text>
        <rect x="144" y="66" width="122" height="44" rx="6" fill="rgba(251,113,133,0.16)" stroke="#fb7185" strokeWidth="1.5" />
        <text x="152" y="84" fill="#fda4af" fontSize="8.8" fontWeight="800">Stuck in the Middle!</text>
        <text x="152" y="99" fill="#cbd5e1" fontSize="7.8">Galeria (3 Insolvenzen)</text>
        <rect x="14" y="118" width="252" height="46" rx="7" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="22" y="135" fill="#c4b5fd" fontSize="8.5" fontWeight="800">Outpacing: Toyota→Lexus · BYD→Denza | Blue Ocean ERRC: Cirque du Soleil</text>
        <text x="22" y="152" fill="#6ee7b7" fontSize="8">Krones/China: 1) Upgrade (TCO) · 2) Value (AntOn/WINTEC) · 3) Pay-per-use · 4) New Biz</text>
      </svg>
    ),
    chain: [
      'Analyse (Kap. 5.2): PESTEL (US-Zölle) + Hindsight Bias → Pre-Mortem (Klein) + Five Forces (Streaming) + Strateg. Gruppen',
      'Innen: VRIO (O=Nein → Xerox ungenutzter Vorteil!) · Dynamic Capabilities (Teece: Sensing → Seizing → Transforming · Netflix)',
      'Synthese: SWOT → TOWS (SO/WO/ST/WT · Mercedes 2026) · Gap-Analyse (Bayer Xarelto Patentklippe −1–1,5 Mrd. €!)',
      'Optionen (Kap. 5.3): Ansoff (Netflix/LEGO) · 80-%-Erfahrungskurve · BCG (Apple) & McKinsey (Bayer) · Wertkette „Fit“ (ZARA vs. Shein)',
    ],
    specialCases: [
      'BCG-Falle (Folie 43): 6 Grenzen (u. a. Marktabgrenzung BMW, Verbundeffekte iPhone-Ökosystem, selbsterfüllende Prophezeiung).',
      'Blue Ocean (Kim/Mauborgne): ERRC = Eliminieren, Reduzieren, Steigern, Neu schaffen (Nutzen ↑ & Kosten ↓) — Kritik: wird schnell rot!',
      'Gastvortrag Krones (Dr. Plank): China-Treiber (Überkapazitäten, Auslands-Margen, 15. Fünfjahresplan) → Zweitmarken-Peers: Jungheinrich AntOn & ENGEL WINTEC!',
    ],
    formulas: [
      'Rel. Marktanteil = eigener Anteil ÷ größter Konkurrent (>1 = Führer)',
      '80-%-Kurve: 1.000→100 € · 2.000→80 € · 4.000→64 € · 8.000→51 €',
      'Krones TCO = CAPEX + OPEX · TOWS = SO / WO / ST / WT',
    ],
  },
  {
    id: 'iuf-ansoff-erfahrung-mckinsey',
    subject: 'IUF',
    badge: 'IUF · Kap. 5.3 (Ansoff, Erfahrungskurve & McKinsey Bayer)',
    title: 'Ansoff-Matrix (Netflix/LEGO) · 80-%-Erfahrungskurve · McKinsey-Portfolio',
    accent: 'cyan',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Links: 2x2 Ansoff */}
        <rect x="10" y="16" width="60" height="36" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="1.2" />
        <text x="14" y="31" fill="#6ee7b7" fontSize="7.2" fontWeight="800">Durchdringung</text>
        <text x="14" y="43" fill="#cbd5e1" fontSize="6.6">Passwort-Ende</text>
        <rect x="70" y="16" width="60" height="36" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="74" y="31" fill="#7dd3fc" fontSize="7.2" fontWeight="800">Produktentw.</text>
        <text x="74" y="43" fill="#cbd5e1" fontSize="6.6">Originals/Sport</text>
        <rect x="10" y="52" width="60" height="36" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="14" y="67" fill="#fde68a" fontSize="7.2" fontWeight="800">Marktentw.</text>
        <text x="14" y="79" fill="#cbd5e1" fontSize="6.6">Abo / 190 Länd.</text>
        <rect x="70" y="52" width="60" height="36" fill="rgba(251,113,133,0.16)" stroke="#fb7185" strokeWidth="1.2" />
        <text x="74" y="67" fill="#fda4af" fontSize="7.2" fontWeight="800">Diversifikation</text>
        <text x="74" y="79" fill="#cbd5e1" fontSize="6.6">Games (LEGO!)</text>
        <text x="14" y="11" fill="#94a3b8" fontSize="7.8" fontWeight="800">Ansoff (Netflix/LEGO)</text>

        {/* Rechts oben: 80-%-Erfahrungskurve */}
        <line x1="154" y1="88" x2="266" y2="88" stroke="#94a3b8" strokeWidth="1.3" />
        <line x1="154" y1="88" x2="154" y2="18" stroke="#94a3b8" strokeWidth="1.3" />
        <path d="M 162 24 Q 184 58 260 76" fill="none" stroke="#38bdf8" strokeWidth="2.4" />
        <circle cx="164" cy="28" r="3" fill="#fbbf24" />
        <circle cx="193" cy="51" r="3" fill="#34d399" />
        <circle cx="232" cy="68" r="3" fill="#38bdf8" />
        <text x="158" y="13" fill="#7dd3fc" fontSize="7.8" fontWeight="800">80-%-Erfahrungskurve</text>
        <text x="170" y="31" fill="#fde68a" fontSize="7">100 €</text>
        <text x="195" y="55" fill="#6ee7b7" fontSize="7">80 € → 64 €</text>

        {/* Unten: McKinsey Bayer 9-Felder */}
        <rect x="10" y="102" width="258" height="60" rx="7" fill="rgba(167,139,250,0.10)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="20" y="118" fill="#c4b5fd" fontSize="8.5" fontWeight="800">McKinsey 9-Felder (Übung Bayer Folie 45):</text>
        <text x="20" y="133" fill="#6ee7b7" fontSize="7.6">• Pharma: Hohe Attraktivität × mittl. Stärke (Patentklippe/Pipeline) → Wachsen/Selektiv</text>
        <text x="20" y="145" fill="#fde68a" fontSize="7.6">• Crop Science: Gedrückte Attrakt. (Klagen) × Weltmarktführer → Selektiv/Halten</text>
        <text x="20" y="157" fill="#7dd3fc" fontSize="7.6">• Consumer Health: Niedr. Wachstum × starke Marken → Abschöpfen / Carve-out prüfen</text>
      </svg>
    ),
    chain: [
      'Ansoff-Matrix (1957): Risiko steigt von Marktdurchdringung (alt/alt) bis Diversifikation (neu/neu — Warnbeispiel LEGO 2004!)',
      '80-%-Erfahrungskurve: Jede Mengenverdopplung senkt reale Stückkosten potenziell um 20 % (Lern-, Skalen-, techn. Fortschritt, Rationalisierung)',
      'McKinsey/GE-Portfolio: 9 Felder (Marktattraktivität × Wettbewerbsstärke) → Wachsen / Selektiv / Abschöpfen',
      'Bayer-Aufspaltungsfrage: Erst operativ sanieren (DSO, Schulden 29,8 Mrd. €, Rechtsfrieden), danach Portfolio neu bewerten!',
    ],
    specialCases: [
      'Erfahrungskurve-Grenzen (F. 38): Sinkt NICHT automatisch; gilt v. a. für Massenprodukte; Technologiesprünge entwerten Erfahrung!',
      'Netflix Ansoff-Lösung (F. 34): Passwort-Teilen-Ende = Durchdringung · Werbe-Abo/190 Länder = Marktentwicklung · Originals/Sport = Produktentwicklung · Handyspiele = Diversifikation.',
    ],
    formulas: [
      '80-%-Kurve: k(2x) = 0,8 · k(x)  (1.000→100 € · 4.000→64 €)',
      'Ansoff: 2 Produkte × 2 Märkte = 4 Wachstumsfelder',
      'McKinsey = Marktattraktivität × Wettbewerbsstärke',
    ],
  },
  {
    id: 'iuf-wertkette-vrio',
    subject: 'IUF',
    badge: 'IUF · Kap. 5.2–5.3 (Porters Wertkette & VRIO-Prüfschema)',
    title: 'Porters Wertkette („Fit“ Ryanair/Lufthansa) & 5-Stufen-VRIO (Xerox!)',
    accent: 'violet',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Oben: Porters Wertkette Pfeil */}
        <polygon points="14,14 236,14 266,52 236,90 14,90" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.6" />
        <line x1="14" y1="48" x2="254" y2="48" stroke="#64748b" strokeWidth="1.2" />
        <text x="22" y="28" fill="#cbd5e1" fontSize="7.4" fontWeight="700">Unterstützend: Infrastruktur · Personal · Technik · Beschaffung</text>
        <text x="22" y="42" fill="#7dd3fc" fontSize="7.2">→ „Fit“ (Porter 1996): Jede Aktivität zahlt auf Strategie ein!</text>
        <text x="22" y="66" fill="#6ee7b7" fontSize="7.5" fontWeight="800">Primär: Eingangslog. | Prod. | Ausgangslog. | Mkt/Vertrieb | Service</text>
        <text x="22" y="82" fill="#fde68a" fontSize="7.2">Ryanair (B737, 25m, extra) vs. Lufthansa · ZARA (Hybrid) vs. Shein</text>
        <text x="234" y="55" fill="#34d399" fontSize="7.5" fontWeight="900">Marge</text>

        {/* Unten: 5-Stufen VRIO-Kette */}
        <rect x="14" y="102" width="252" height="62" rx="7" fill="rgba(251,113,133,0.10)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="22" y="118" fill="#fda4af" fontSize="8.5" fontWeight="800">VRIO-Modell (Barney 1991) — Alle 5 Stufen:</text>
        <text x="22" y="133" fill="#e2e8f0" fontSize="7.5">V=Nein → Nachteil  |  R=Nein → Gleichheit  |  I=Nein → vorübergehend</text>
        <text x="22" y="146" fill="#fde68a" fontSize="7.6" fontWeight="800">★ V+R+I = Ja, O = NEIN → UNGENUTZTER Vorteil (Beispiel: XEROX!)</text>
        <text x="22" y="159" fill="#6ee7b7" fontSize="7.5" fontWeight="700">V + R + I + O = alle Ja → DAUERHAFTER Wettbewerbsvorteil (IKEA Logistik!)</text>
      </svg>
    ),
    chain: [
      'Wertkette (Porter 1985): Zerlegt das Unternehmen in 5 primäre + 4 unterstützende Aktivitäten → zeigt, wo Kosten- oder Leistungsvorteile entstehen',
      'Strategischer Fit: Ryanair (nur B737, Sekundärflughäfen, 25 Min Boden) vs. Lufthansa (Hubs FRA/MUC, Lounges + Tochter Eurowings)',
      'VRIO-Prüfung (Barney 1991): Prüft Ressourcen auf Valuable, Rare, Inimitable und Organized → 5 klare Ergebnisstufen!',
      'IKEA-Übung (F. 19): Stadtrand/Flachpaket = heute nur Gleichheit · Weltweites Lieferantennetz & Marke/Kultur = dauerhafter Vorteil!',
    ],
    specialCases: [
      'Klausur-Falle Xerox (O = Nein): Xerox PARC erfand Maus & grafische Oberfläche, war aber nicht zur Vermarktung organisiert → Apple & Microsoft profitierten!',
      'ZARA (Hybrid, nah an Europa, 2×/Woche Filial-Nachschub) vs. Shein (Kostenführer mit extremer Geschwindigkeit, Testauflagen 100–200 Stück).',
    ],
    formulas: [
      'VRIO = Valuable · Rare · Inimitable · Organized',
      'Wertkette = 5 Primäre + 4 Unterstützende Aktivitäten',
      'O = Nein ⇒ Ungenutzter Vorteil (Xerox!)',
    ],
  },
  // ===================== PRM (Project Management · EN) =====================
  {
    id: 'prm-evm',
    subject: 'PRM',
    badge: 'PRM · Ch. 4 & 5 (EN)',
    title: 'Earned Value Management (EVM) & Critical Path',
    accent: 'indigo',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="228" y="167" fill="#94a3b8" fontSize="9.5" fontWeight="700">Time t</text>
        <text x="10" y="24" fill="#94a3b8" fontSize="10" fontWeight="700">€</text>
        {/* BAC ceiling at top of PV */}
        <line x1="34" y1="32" x2="236" y2="32" stroke="#38bdf8" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.6" />
        <text x="40" y="27" fill="#7dd3fc" fontSize="8.5" fontWeight="800">BAC</text>
        {/* Status Date */}
        <line x1="168" y1="20" x2="168" y2="150" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" />
        <text x="142" y="164" fill="#cbd5e1" fontSize="8.2" fontWeight="700">Status Date</text>
        {/* AC (highest = over budget!) */}
        <path d="M 34 150 Q 100 110 168 48" fill="none" stroke="#fb7185" strokeWidth="2.6" />
        <text x="174" y="50" fill="#fda4af" fontSize="9" fontWeight="800">AC (Actual Cost)</text>
        {/* PV (Planned Value) */}
        <path d="M 34 150 Q 115 115 236 32" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="5 3" />
        <text x="239" y="36" fill="#7dd3fc" fontSize="9.5" fontWeight="800">PV</text>
        {/* EV (Earned Value, below PV = behind schedule!) */}
        <path d="M 34 150 Q 108 128 168 96" fill="none" stroke="#34d399" strokeWidth="2.8" />
        <text x="174" y="100" fill="#6ee7b7" fontSize="9" fontWeight="800">EV (Earned Val.)</text>
        {/* CV & SV */}
        <line x1="168" y1="48" x2="168" y2="96" stroke="#fbbf24" strokeWidth="2.2" />
        <text x="115" y="72" fill="#fde68a" fontSize="8.5" fontWeight="800">CV &lt; 0</text>
        <text x="174" y="84" fill="#7dd3fc" fontSize="7.8" fontWeight="700">SV &lt; 0</text>
      </svg>
    ),
    chain: [
      'Always compare EV (value of completed work) against AC (money spent) → Cost performance',
      'Always compare EV against PV (planned value up to status date) → Schedule performance',
      'CPI < 1 or CV < 0 ⇒ OVER BUDGET! SPI < 1 or SV < 0 ⇒ BEHIND SCHEDULE!',
      'Network Diagram: Critical Path has Total Float TF = 0 — any delay shifts the project end date!',
    ],
    specialCases: [
      'Open-Book Exam Golden Rule: EV ALWAYS comes first (CV = EV − AC, SV = EV − PV, CPI = EV ÷ AC, SPI = EV ÷ PV)!',
      'EAC Forecast: Assuming unchanged cost efficiency, forecasted final cost is EAC = BAC ÷ CPI.',
      'Iron Triangle (Time · Cost · Scope/Quality): Changing one constraint directly impacts the others.',
    ],
    formulas: [
      'CV = EV − AC · CPI = EV ÷ AC',
      'SV = EV − PV · SPI = EV ÷ PV',
      'EAC = BAC ÷ CPI · TF = LS − ES',
    ],
  },
  {
    id: 'prm-stacey-agile',
    subject: 'PRM',
    badge: 'PRM · Topics 1–6 (EN · Stacey, Agile Tree & Scrum)',
    title: 'Stacey Matrix · Agile Tree · Scrum / Kanban / Scrumban',
    accent: 'indigo',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="148" x2="256" y2="148" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="148" x2="34" y2="18" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="176" y="166" fill="#94a3b8" fontSize="8.5" fontWeight="700">How (Certainty → far)</text>
        <text x="6" y="24" fill="#94a3b8" fontSize="8" fontWeight="700">What</text>
        <rect x="42" y="106" width="66" height="36" rx="6" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.6" />
        <text x="54" y="125" fill="#7dd3fc" fontSize="9" fontWeight="800">SIMPLE</text>
        <text x="48" y="137" fill="#cbd5e1" fontSize="7">Traditional</text>
        <text x="44" y="96" fill="#94a3b8" fontSize="7" fontWeight="700">Complicated (Hybrid)</text>
        <rect x="114" y="68" width="76" height="46" rx="6" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="1.8" />
        <text x="128" y="88" fill="#6ee7b7" fontSize="9.5" fontWeight="800">COMPLEX</text>
        <text x="124" y="102" fill="#e2e8f0" fontSize="8">→ Agile / Scrum!</text>
        <rect x="196" y="22" width="64" height="42" rx="6" fill="rgba(251,113,133,0.18)" stroke="#fb7185" strokeWidth="1.8" />
        <text x="204" y="40" fill="#fda4af" fontSize="9" fontWeight="800">ANARCHY</text>
        <text x="200" y="54" fill="#ffe4e6" fontSize="7.2">No PM method!</text>
      </svg>
    ),
    chain: [
      'Iron Triangle: Traditional = Scope fixed (plan-driven) · Agile = Time & Cost fixed, Scope flexible (value-driven)',
      'Gemino (2021): 52.2 % Hybrid · No budget/time difference · Stakeholder Success: Agile & Hybrid clearly outperform!',
      'Agile Tree (bottom = highest impact!): Mindset (soil) → Values → Principles → Frameworks → Practices (leaves)',
      'Scrum Guide 2020: PO (only role to cancel Sprint!) · Developers (Daily 15m!) · SM (coaches, does NOT moderate Daily!)',
    ],
    specialCases: [
      'Stacey Trap: In Anarchy, “apply Scrum” is FALSE — create clarity & stabilize first! Complicated = Traditional OR Agile/Hybrid.',
      'Kanban vs. Scrumban: Kanban = Pull + WIP limits, NO Sprints, NO new roles · Scrumban = Planning Buckets (1Y/6M/3M) + On-Demand Trigger.',
      'ADKAR Barrier Point: ALWAYS start at the FIRST score ≤ 3 in sequence A→D→K→A→R (never the lowest bar!).',
    ],
    formulas: [
      'Velocity = Σ Completed SP ÷ Sprints (NOT planned!)',
      'NPS = % Promoters (9–10) − % Detractors (0–6)',
      'NPV = −I₀ + Σ CF_t ÷ (1 + k)^t  (Invest in t0, 1st CF in t1!)',
    ],
  },
  {
    id: 'prm-adkar-okr-burndown',
    subject: 'PRM',
    badge: 'PRM · Topics 4, 8, 9 & 10 (EN · Burndown · ADKAR · OKR)',
    title: 'Scrum Burndown Chart · ADKAR Barrier Point · OKR Rules',
    accent: 'indigo',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Left: Scrum Burndown */}
        <line x1="20" y1="92" x2="132" y2="92" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="20" y1="92" x2="20" y2="20" stroke="#94a3b8" strokeWidth="1.4" />
        <text x="22" y="15" fill="#7dd3fc" fontSize="8" fontWeight="800">Sprint Burndown (SP)</text>
        <line x1="20" y1="24" x2="128" y2="92" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
        <polyline points="20,24 44,30 68,40 92,46 112,68" fill="none" stroke="#fb7185" strokeWidth="2.3" />
        <text x="58" y="34" fill="#fda4af" fontSize="7.2" fontWeight="800">Above Ideal = Delay!</text>

        {/* Right: ADKAR Bars with exact scale 14px/point (y=92 base, score 3 at y=50!) */}
        <text x="150" y="15" fill="#fde68a" fontSize="8" fontWeight="800">ADKAR Barrier Point (≤ 3!)</text>
        <line x1="150" y1="50" x2="266" y2="50" stroke="#fb7185" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="246" y="46" fill="#fda4af" fontSize="7" fontWeight="800">≤ 3</text>
        <rect x="154" y="36" width="16" height="56" fill="#34d399" rx="2" />
        <rect x="176" y="64" width="16" height="28" fill="#fb7185" rx="2" stroke="#ffffff" strokeWidth="1.2" />
        <rect x="198" y="64" width="16" height="28" fill="#fbbf24" rx="2" />
        <rect x="220" y="50" width="16" height="42" fill="#38bdf8" rx="2" />
        <rect x="242" y="78" width="16" height="14" fill="#64748b" rx="2" />
        <text x="158" y="103" fill="#e2e8f0" fontSize="7.5" fontWeight="800">A4  D2!  K2  A3  R1</text>

        {/* Bottom: OKR + MTA/DoI */}
        <rect x="14" y="114" width="252" height="50" rx="7" fill="rgba(99,102,241,0.12)" stroke="#818cf8" strokeWidth="1.4" />
        <text x="22" y="130" fill="#c7d2fe" fontSize="8" fontWeight="800">OKR: Objective (qualitative, NO #!) · Key Results (WITH #, 3–5)</text>
        <text x="22" y="144" fill="#e2e8f0" fontSize="7.5">3-month cycle · 40 % top-down / 60 % bottom-up · 70 % stretch = success!</text>
        <text x="22" y="157" fill="#6ee7b7" fontSize="7.5">Rising MTA = delay · DoI 4 = implemented · DoI 5 = impact realized!</text>
      </svg>
    ),
    chain: [
      'Burndown Chart: Tracks remaining Story Points across Sprint days (practice tool, NOT an official Scrum artifact!)',
      'ADKAR Diagnosis (Individual): Check all scores ≤ 3 → ALWAYS intervene at the FIRST score ≤ 3 from left (here Desire = 2!)',
      'Lewin (Organizational): Unfreeze → Change → Refreeze (Force Field: Driving vs. Restraining Forces)',
      'OKR: Inspiring Objective WITHOUT numbers + 3–5 measurable Key Results WITH numbers (Quarterly, max. 4×4)',
    ],
    specialCases: [
      'ADKAR Exam Trap: For A=4, D=2, K=2, A=3, R=1, DESIRE (2) is the Barrier Point — NEVER start at Reinforcement (1)!',
      'Traffic Light Escalation (Topic 10): Yellow = solvable within project team · Red = escalation to Steering Committee required!',
    ],
    formulas: [
      'ADKAR: First score ≤ 3 from left = Barrier Point!',
      'OKR: Objective (qualitative) + Key Results (quantitative)',
      'DoI 4 = implemented · DoI 5 = economic impact realized',
    ],
  },
  {
    id: 'prm-portfolio-dt',
    subject: 'PRM',
    badge: 'PRM · Topics 13–14 (EN · Portfolio, DT Chow 03.12. & Mock #2)',
    title: 'Matheson Portfolio Matrix · Design Thinking (5 Modes) & 3 Cs (Mock #2)',
    accent: 'indigo',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Left: Matheson 2x2 */}
        <text x="16" y="13" fill="#7dd3fc" fontSize="8" fontWeight="800">Matheson Portfolio Matrix</text>
        <rect x="14" y="18" width="58" height="36" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="24" y="34" fill="#fde68a" fontSize="7.8" fontWeight="800">Oyster</text>
        <text x="18" y="45" fill="#cbd5e1" fontSize="6.6">low F / high P</text>
        <rect x="72" y="18" width="58" height="36" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="1.4" />
        <text x="86" y="34" fill="#6ee7b7" fontSize="7.8" fontWeight="800">Pearl ★</text>
        <text x="76" y="45" fill="#cbd5e1" fontSize="6.6">high F / high P</text>
        <rect x="14" y="54" width="58" height="36" fill="rgba(251,113,133,0.18)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="17" y="70" fill="#fda4af" fontSize="7.2" fontWeight="800">White Eleph.</text>
        <text x="22" y="81" fill="#ffe4e6" fontSize="6.8" fontWeight="800">→ STOP!</text>
        <rect x="72" y="54" width="58" height="36" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="75" y="70" fill="#7dd3fc" fontSize="7.2" fontWeight="800">Bread&amp;Butter</text>
        <text x="76" y="81" fill="#cbd5e1" fontSize="6.6">high F / low P</text>

        {/* Right: Mock #2 Story Card Front & Back */}
        <text x="144" y="13" fill="#fde68a" fontSize="8" fontWeight="800">Mock #2 Q2: 2 Story Cards (3 Cs)</text>
        <rect x="144" y="18" width="124" height="34" rx="5" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="150" y="31" fill="#7dd3fc" fontSize="7.4" fontWeight="800">Front: User Story (Card)</text>
        <text x="150" y="44" fill="#e2e8f0" fontSize="6.8">As a [role], I want [goal], so that [val]</text>
        <rect x="144" y="56" width="124" height="34" rx="5" fill="rgba(52,211,153,0.12)" stroke="#34d399" strokeWidth="1.2" />
        <text x="150" y="69" fill="#6ee7b7" fontSize="7.4" fontWeight="800">Back: Acceptance Criteria!</text>
        <text x="150" y="82" fill="#e2e8f0" fontSize="6.8">Confirmation (Given-When-Then)</text>

        {/* Bottom: 5 DT Modes + Chow 03.12. */}
        <rect x="14" y="102" width="254" height="60" rx="7" fill="rgba(167,139,250,0.10)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="22" y="118" fill="#c4b5fd" fontSize="8.2" fontWeight="800">Design Thinking (iterative!): Empathize → Define (POV!) → Ideate → Proto → Test</text>
        <text x="22" y="133" fill="#e2e8f0" fontSize="7.5">• Abduction (Martin): “logic of what might be” · IDEO DVFR (+ Responsibility!)</text>
        <text x="22" y="146" fill="#fde68a" fontSize="7.5">• Chow 03.12.: Open-ended “How might we…” · Interview: “When was the last time…”</text>
        <text x="22" y="158" fill="#6ee7b7" fontSize="7.5">• Reinecke 2016: DT = End-User POV, small sample, deep hidden insights!</text>
      </svg>
    ),
    chain: [
      'Portfolio Management = “doing the right projects” (NPV > 0; Matheson: fund Pearls & Oysters, stop White Elephants!)',
      'Design Thinking (5 iterative modes): Empathize (stories, not “usually”!) → Define (POV without solution!) → Ideate (HMW, Abduction) → Prototype (low-res) → Test',
      'User Story (Mock #2 Q2, 9 pts): 2 elements = User Story (Card, INVEST) + Acceptance Criteria (Confirmation, Given-When-Then — NOT “so that”!)',
      'Certifications (Topic 15): De-jure = ISO 21500 / DIN 69901 · De-facto = PMBOK, ICB 4.0, PRINCE2 · Students: CAPM, IPMA D, PSM I!',
    ],
    specialCases: [
      'NPV Exam Trap (Mock #3): Investment in 2026 = t0 (NOT discounted!), 1st cash inflow 2027 = t1 (−10,000 + 2,000/1.09 + 3,000/1.09² + 6,000/1.09³ = −1,007 € → Reject!).',
      'Mock #2 Q2 Writing Rule: Always number 1., 2., 3., 4., fully rewrite “Improve” items, and justify every point with “because…”!',
    ],
    formulas: [
      'NPV = −I₀ + Σ CF_t ÷ (1 + k)^t  (t0 = Invest!)',
      '3 Cs: Card · Conversation · Confirmation (AC)',
      'DVFR = Desirability · Feasibility · Viability · Responsibility',
    ],
  },
  // ===================== CC (Corporate Communications · EN) =====================
  {
    id: 'cc-salience-venn',
    subject: 'CC',
    badge: 'CC · Ch. 1–5 (EN)',
    title: 'Stakeholder Salience Model (7 Types) & Comm. Model',
    accent: 'pink',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <circle cx="112" cy="72" r="46" fill="rgba(236,72,153,0.14)" stroke="#f472b6" strokeWidth="2.2" />
        <circle cx="168" cy="72" r="46" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="2.2" />
        <circle cx="140" cy="116" r="46" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="2.2" />
        <text x="64" y="42" fill="#f9a8d4" fontSize="9.5" fontWeight="800">POWER</text>
        <text x="176" y="42" fill="#7dd3fc" fontSize="9.5" fontWeight="800">LEGITIMACY</text>
        <text x="116" y="169" fill="#fde68a" fontSize="9.5" fontWeight="800">URGENCY</text>
        <text x="80" y="70" fill="#cbd5e1" fontSize="7.5">Dormant</text>
        <text x="171" y="70" fill="#cbd5e1" fontSize="7.5">Discret.</text>
        <text x="120" y="144" fill="#cbd5e1" fontSize="7.5">Demanding</text>
        <text x="122" y="55" fill="#e2e8f0" fontSize="7.5" fontWeight="700">Dominant</text>
        <text x="84" y="108" fill="#fda4af" fontSize="7.5" fontWeight="700">Dangerous</text>
        <text x="155" y="108" fill="#7dd3fc" fontSize="7.5" fontWeight="700">Dependent</text>
        <text x="115" y="90" fill="#ffffff" fontSize="8.5" fontWeight="900">DEFINITIVE</text>
      </svg>
    ),
    chain: [
      '1 Attribute (Latent): Dormant (P) · Discretionary (L) · Demanding (U)',
      '2 Attributes (Expectant): Dominant (P+L) · Dangerous (P+U, no legitimacy) · Dependent (L+U, no power!)',
      '3 Attributes: DEFINITIVE (P+L+U) → must be communicated with IMMEDIATELY!',
      'Communication Model: Source (Encode) → Channel (+ Noise) → Receiver (Decode inside Field of Experience) → Feedback',
    ],
    specialCases: [
      'Classic Exam Trap: Local residents (L+U = Dependent) gain press/media coverage → acquire Power → jump straight to Definitive!',
      'Image (immediate mental picture) vs. Reputation (value judgement evolving over time — can rely on misinformation!).',
      'Issue = proactive pre-emption · Crisis = reactive & immediate · Misinformation (no intent) vs. Disinformation (deliberate intent!).',
    ],
    formulas: [
      'Salience = Power ∩ Legitimacy ∩ Urgency (7 Types)',
      'Identity (sent) → Image (now) → Reputation (over time)',
      'Greenhushing: 85 % maintain ESG, only 16 % reaffirm publicly',
    ],
  },
  {
    id: 'cc-crisis-csr-culture',
    subject: 'CC',
    badge: 'CC · Ch. 5–10 (EN)',
    title: 'Issue→Crisis Lifecycle · Disinformation · CSR/ESG · Culture A↔B',
    accent: 'pink',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <path d="M 24 136 Q 82 132 128 96 T 236 28" fill="none" stroke="#f472b6" strokeWidth="3" />
        <circle cx="48" cy="133" r="4" fill="#38bdf8" />
        <text x="30" y="122" fill="#7dd3fc" fontSize="8" fontWeight="700">Latent</text>
        <circle cx="106" cy="108" r="4" fill="#34d399" />
        <text x="84" y="96" fill="#6ee7b7" fontSize="8" fontWeight="700">Active</text>
        <circle cx="164" cy="68" r="4" fill="#fbbf24" />
        <text x="134" y="56" fill="#fde68a" fontSize="8" fontWeight="700">Intense</text>
        <circle cx="228" cy="31" r="5.5" fill="#fb7185" />
        <text x="194" y="20" fill="#fda4af" fontSize="9" fontWeight="900">CRISIS!</text>
        <rect x="20" y="144" width="240" height="24" rx="6" fill="rgba(236,72,153,0.12)" stroke="#f472b6" strokeWidth="1.2" />
        <text x="30" y="159" fill="#fbcfe8" fontSize="8" fontWeight="700">Culture A (Encode) → Shared Channel → Culture B (Decode)</text>
      </svg>
    ),
    chain: [
      'Issue Lifecycle: Latent → Active → Intense → Crisis (Issues Mgmt = PROACTIVE · Crisis Mgmt = REACTIVE)',
      'Perceived Culpability: Directly responsible → Accept, apologize, compensate, correct! Not responsible → 4 Slide-44 options',
      'Mis- vs. Disinformation: Exact divider = INTENT! 3 Threat Actors (Trolls, Profiteers, Foreign Flags) · Defense in SENIOR (!) Mgmt',
      'Employee Comm (5 Goals: M-E-F-A-K): No universal solution! Culture A↔B includes corporate, professional & generational cultures!',
    ],
    specialCases: [
      'Advocacy (change others’ minds) ≠ Bridging (adapt your own practices)!',
      '5 CSR Approaches: Defensive/Charitable/Promotional (= Greenwashing!) sit in CC only; Strategic & Transformational span the whole firm.',
      'Greenhushing critique (Hawkins & Cooper 2025): 85 % act, 16 % speak — dodges political backlash but violates Ch. 3 transparency!',
    ],
    formulas: [
      '4 Issue Strategies: Buffering · Advocacy · Bridging · Thought Leadership',
      'Carroll CSR = Economic + Legal + Ethical + Philanthropic',
      '5 Employee Goals: Motivation · Emotions · Feedback · Awareness · Knowledge',
    ],
  },
  {
    id: 'cc-identity-carroll-culpability',
    subject: 'CC',
    badge: 'CC · Ch. 1, 5 & 8 (EN · Core Frameworks)',
    title: 'Identity→Image→Reputation · Carroll CSR Pyramid · Crisis Culpability',
    accent: 'pink',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* Links: Carroll 4-level CSR Pyramid */}
        <text x="16" y="13" fill="#f9a8d4" fontSize="8" fontWeight="800">Carroll CSR Pyramid</text>
        <polygon points="74,20 100,46 48,46" fill="rgba(236,72,153,0.22)" stroke="#f472b6" strokeWidth="1.2" />
        <text x="58" y="42" fill="#fce7f3" fontSize="6.5" fontWeight="800">Philanth.</text>
        <polygon points="48,46 100,46 112,70 36,70" fill="rgba(167,139,250,0.20)" stroke="#a78bfa" strokeWidth="1.2" />
        <text x="58" y="61" fill="#e9d5ff" fontSize="7" fontWeight="800">Ethical</text>
        <polygon points="36,70 112,70 124,94 24,94" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="61" y="85" fill="#bae6fd" fontSize="7.2" fontWeight="800">Legal</text>
        <polygon points="24,94 124,94 136,118 12,118" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="1.3" />
        <text x="48" y="109" fill="#a7f3d0" fontSize="7.4" fontWeight="800">Economic Base</text>

        {/* Rechts: Crisis Culpability Decision Tree */}
        <text x="148" y="13" fill="#fde68a" fontSize="8" fontWeight="800">Crisis Culpability Tree</text>
        <rect x="148" y="20" width="120" height="44" rx="6" fill="rgba(251,113,133,0.15)" stroke="#fb7185" strokeWidth="1.3" />
        <text x="155" y="34" fill="#fda4af" fontSize="7.6" fontWeight="800">CULPABLE (Our fault)</text>
        <text x="155" y="46" fill="#ffe4e6" fontSize="7">→ Bridging: Apologize,</text>
        <text x="155" y="57" fill="#ffe4e6" fontSize="7">compensate, visible fix!</text>
        <rect x="148" y="70" width="120" height="48" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.3" />
        <text x="155" y="84" fill="#7dd3fc" fontSize="7.6" fontWeight="800">NOT CULPABLE (Slide 44)</text>
        <text x="155" y="96" fill="#e2e8f0" fontSize="6.9">1. Denial w/ facts · 2. Excuse</text>
        <text x="155" y="109" fill="#e2e8f0" fontSize="6.9">3. Scapegoat* · 4. Sympathy</text>

        {/* Unten: Cornelissen Identity -> Image -> Reputation */}
        <rect x="12" y="128" width="256" height="36" rx="7" fill="rgba(236,72,153,0.12)" stroke="#f472b6" strokeWidth="1.3" />
        <text x="20" y="143" fill="#fbcfe8" fontSize="8" fontWeight="800">Identity (sent by firm) → Channel (+Noise) → Image (now) → Reputation (time)</text>
        <text x="20" y="157" fill="#e2e8f0" fontSize="7.2">Receiver decodes in OWN Field of Experience → firms influence, NEVER control!</text>
      </svg>
    ),
    chain: [
      'Identity (behavior, communication, symbolism) → encoded message → Receiver decodes → Image (snapshot) → Reputation (over time)',
      'Carroll CSR Pyramid: Economic (required) → Legal (required) → Ethical (expected) → Philanthropic (desired)',
      'Crisis Response: Always assess perceived culpability FIRST before choosing Bridging vs. the 4 Slide-44 options',
      'New Media Shift: One-to-many broadcasting → many-to-many crowd-casting (interactive, messy, emergent word-of-mouth!)',
    ],
    specialCases: [
      'Scapegoating (Option 3 on Slide 44) is ONLY viable if responsibility can be clearly proven — otherwise it backfires!',
      'Reputation can be damaged even by false claims (misinformation/disinformation) because it lives in stakeholders’ minds.',
    ],
    formulas: [
      'Identity (internal) → Image (instant) → Reputation (cumulative)',
      'Culpable → Bridging (Apologize + Compensate + Correct)',
      'CSR: Defensive / Charitable / Promotional vs. Strategic / Transformational',
    ],
  },
  // ===================== UPS (Unternehmensplanspiel) =====================
  {
    id: 'ups-bep',
    subject: 'UPS',
    badge: 'UPS · Kap. 2–5',
    title: 'Break-Even-Point (Gewinnschwelle) & Cash-Flow',
    accent: 'amber',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <line x1="34" y1="150" x2="262" y2="150" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="34" y1="150" x2="34" y2="14" stroke="#94a3b8" strokeWidth="1.8" />
        <text x="234" y="167" fill="#94a3b8" fontSize="10" fontWeight="700">Menge x</text>
        <text x="10" y="24" fill="#94a3b8" fontSize="10" fontWeight="700">€</text>
        {/* Fixkosten Kf */}
        <line x1="34" y1="106" x2="250" y2="106" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="4 4" />
        <text x="236" y="102" fill="#cbd5e1" fontSize="9" fontWeight="700">Kf</text>
        {/* Gesamtkosten K(x) = Kf + kv*x */}
        <line x1="34" y1="106" x2="250" y2="54" stroke="#fb7185" strokeWidth="2.5" />
        <text x="230" y="48" fill="#fda4af" fontSize="9.5" fontWeight="800">K(x)</text>
        {/* Umsatz U(x) = p*x */}
        <line x1="34" y1="150" x2="236" y2="24" stroke="#34d399" strokeWidth="2.6" />
        <text x="218" y="22" fill="#6ee7b7" fontSize="9.5" fontWeight="800">U(x)</text>
        {/* Schnittpunkt BEP exakt: U: y=150 - 0.6238*(x-34), K: y=106 - 0.2407*(x-34) -> dx=44/0.3831=114.9 -> x=149, y=78 */}
        <circle cx="149" cy="78" r="5" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
        <line x1="149" y1="78" x2="149" y2="150" stroke="#fbbf24" strokeWidth="1.3" strokeDasharray="3 3" />
        <text x="137" y="164" fill="#fde68a" fontSize="9.5" fontWeight="800">xBEP</text>
        <text x="172" y="64" fill="#6ee7b7" fontSize="9" fontWeight="800">Gewinnzone</text>
        <text x="64" y="126" fill="#fda4af" fontSize="9" fontWeight="800">Verlustzone</text>
      </svg>
    ),
    chain: [
      'Jedes verkaufte Stück bringt Deckungsbeitrag db = Preis p − variable Stückkosten kv',
      'Erst wenn Summe der Deckungsbeiträge alle Fixkosten Kf deckt, ist xBEP erreicht (Gewinn = 0)',
      'Ab x > xBEP zählt jeder weitere db direkt als operativer Gewinn!',
      'Cash-Flow-Falle: Hoher Gewinn schützt NICHT vor Insolvenz, wenn Lager voll oder Forderungen unbezahlt sind!',
    ],
    specialCases: [
      'Preisuntergrenzen: Kurzfristig PUG = kv (Hauptsache db ≥ 0); langfristig PUG = volle Stückkosten k.',
      'Indirekter Cash-Flow: Abschreibungen (AfA) + Rückstellungen ΔRSt werden ZUM Jahresüberschuss ADDIERT (nicht zahlungswirksam!).',
      'Bestandserhöhung (Lager wächst) bindet Cash → Cash-Flow sinkt trotz schönem Buchgewinn!',
    ],
    formulas: [
      'db = p − kv · xBEP = Kf ÷ (p − kv)',
      'CF (indirekt) = JÜ + AfA + ΔRSt − ΔUV + ΔVerb',
      'Umsatz-BEP = Kf ÷ (db / p)',
    ],
  },
  {
    id: 'ups-gkv-cashflow-schema',
    subject: 'UPS',
    badge: 'UPS · LU 1–6 (COPYFIX AG · Prüfung Januar)',
    title: 'GKV vs. UKV · DB I–V Treppe · Cash-Flow A/B/C & Belbin 3×3',
    accent: 'amber',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        <rect x="16" y="16" width="120" height="66" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="26" y="34" fill="#7dd3fc" fontSize="9" fontWeight="800">DB I → V Treppe</text>
        <text x="26" y="48" fill="#e2e8f0" fontSize="7.8">I: − var. (0€ Großabn.)</text>
        <text x="26" y="60" fill="#e2e8f0" fontSize="7.8">II: − Erzeugnisfix · III: Werb.</text>
        <text x="26" y="72" fill="#6ee7b7" fontSize="7.8" fontWeight="700">IV: Entw. · Σ DB V = BE!</text>

        <rect x="144" y="16" width="120" height="66" rx="8" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="154" y="34" fill="#fde68a" fontSize="9" fontWeight="800">Cash-Flow A / B / C</text>
        <text x="154" y="48" fill="#e2e8f0" fontSize="7.8">A: PÜ + AfA − Zuschr. − ΔVorr/Ford</text>
        <text x="154" y="60" fill="#6ee7b7" fontSize="7.8" fontWeight="700">Free CF = A + B (vor Div.!)</text>
        <text x="154" y="72" fill="#fde68a" fontSize="7.8" fontWeight="700">Δ Kasse = A + B + C</text>

        <rect x="16" y="94" width="248" height="64" rx="8" fill="rgba(52,211,153,0.10)" stroke="#34d399" strokeWidth="1.5" />
        <text x="26" y="112" fill="#6ee7b7" fontSize="9" fontWeight="800">TOPSIM-Goldregeln &amp; Vorzeichen-Check</text>
        <text x="26" y="127" fill="#e2e8f0" fontSize="8">• Bestandserhöhung: im GKV PLUS (+), bei HK → HKU MINUS (−)!</text>
        <text x="26" y="140" fill="#e2e8f0" fontSize="8">• HK/Stück ÷ PRODUZIERT · Selbstkosten/DB/Stück ÷ ABGESETZT!</text>
        <text x="26" y="153" fill="#fde68a" fontSize="8">• Steuer = 40 % EBT · Desinvest = 20 % RBW · Mindestkasse = 0,10 MEUR</text>
      </svg>
    ),
    chain: [
      'GKV & UKV liefern IMMER auf den Cent genau dasselbe Betriebsergebnis (EBT = BE − Zinsen → PÜ = 60 % EBT)!',
      'Lager Ø-Satz = (Wert AB + Wert Zugang) ÷ (Menge AB + Menge Zugang) · BV = Endbestand − Anfangsbestand',
      'Engpass (VHB): Immer nach RELATIVEM DB = Stück-DB ÷ Engpassminute priorisieren!',
      'Belbin 3×3: Wissen (Erfinder, Beobachter, Spezialist) · Handlung (Macher, Umsetzer, Perfektionist) · Komm. (Koordinator, Teamarbeiter, Weichensteller)',
    ],
    specialCases: [
      'Barkauf Maschine = Aktivtausch (Auszahlung JA, Aufwand NEIN) · Abschreibung = unbarer Aufwand (Auszahlung NEIN, CF PLUS!).',
      'Periodenüberschuss steht auf der PASSIVSEITE (EK), Überziehungskredit ist Fremdkapital (wird in P1–P3 automatisch getilgt!).',
      'Zuschreibungen sind unbare Erträge → im indirekten Cash-Flow MINUS (−)! Steigende Forderungen/Vorräte → MINUS (−)!',
    ],
    formulas: [
      'Aktiva = Passiva · HKU = HK − Bestandserhöhung',
      'Free CF = A + B · Δ Kasse = A + B + C (§ 297 Abs. 1 HGB)',
      'Rel. DB = (p − k_v) ÷ Engpasszeit',
    ],
  },
  {
    id: 'ups-bilanz-vorgang-p1',
    subject: 'UPS',
    badge: 'UPS · LU 1, LU 4 & Aufgabe P1 (COPYFIX AG)',
    title: 'Bilanz (Aktiva = Passiva) · 5 Bilanzvorgänge · Aufgabe P1 Werbevideo',
    accent: 'amber',
    svg: () => (
      <svg viewBox="0 0 280 175" className="w-full h-40">
        {/* T-Konto Bilanz */}
        <line x1="14" y1="24" x2="266" y2="24" stroke="#94a3b8" strokeWidth="1.6" />
        <line x1="140" y1="24" x2="140" y2="96" stroke="#94a3b8" strokeWidth="1.6" />
        <text x="48" y="18" fill="#7dd3fc" fontSize="8.8" fontWeight="800">AKTIVA (Verwendung)</text>
        <text x="166" y="18" fill="#fde68a" fontSize="8.8" fontWeight="800">PASSIVA (Herkunft)</text>
        <text x="20" y="40" fill="#e2e8f0" fontSize="7.6">• Anlagevermögen (Masch.)</text>
        <text x="20" y="53" fill="#e2e8f0" fontSize="7.6">• Vorräte (FE / Rohstoffe)</text>
        <text x="20" y="66" fill="#e2e8f0" fontSize="7.6">• Forderungen</text>
        <text x="20" y="79" fill="#6ee7b7" fontSize="7.6" fontWeight="700">• Kasse (min. 0,10 MEUR!)</text>
        <text x="148" y="40" fill="#e2e8f0" fontSize="7.6">• Gez. Kapital + Rücklagen</text>
        <text x="148" y="53" fill="#6ee7b7" fontSize="7.6" fontWeight="800">• Periodenüberschuss (EK!)</text>
        <text x="148" y="66" fill="#e2e8f0" fontSize="7.6">• Rückstellungen (FK)</text>
        <text x="148" y="79" fill="#fda4af" fontSize="7.6">• Verbindl. / Überz.-Kredit</text>

        {/* Unten: 5 Vorgänge + Aufgabe P1 */}
        <rect x="14" y="102" width="252" height="62" rx="7" fill="rgba(251,191,36,0.10)" stroke="#fbbf24" strokeWidth="1.3" />
        <text x="22" y="117" fill="#fde68a" fontSize="8" fontWeight="800">5 Bilanzvorgänge (Falle: Auszahlung ≠ Aufwand!):</text>
        <text x="22" y="130" fill="#e2e8f0" fontSize="7.4">• Barkauf Maschine = Aktivtausch (Auszahlung JA, Aufwand NEIN!)</text>
        <text x="22" y="142" fill="#e2e8f0" fontSize="7.4">• AfA = Erfolgswirksam (Auszahlung NEIN, Aufwand JA → EK −, CF +!)</text>
        <text x="22" y="156" fill="#6ee7b7" fontSize="7.5" fontWeight="700">★ Aufgabe P1 (ELO): 60 s (±10 %), max. 2 USPs, B2B, &gt;10 % Plenum = Bonus!</text>
      </svg>
    ),
    chain: [
      'Bilanzgleichung gilt zu jedem Stichtag: Aktiva (Mittelverwendung) = Passiva (Eigenkapital + Fremdkapital)',
      'Aktivtausch & Passivtausch lassen Bilanzsumme fix · Bilanzverlängerung (+,+) & -verkürzung (−,−) ändern sie',
      'Erfolgswirksame Vorgänge ändern das Eigenkapital (Aufwand = EK −, Ertrag = EK + → sichtbar in GuV!)',
      'Spielbetrieb Aufgabe P1: 60 s (±10 % = 54–66 s), max. 2 USPs, B2B Bürofachhandel, >10 % Plenum-Votings → Bekanntheits-Bonus Markt 1!',
    ],
    specialCases: [
      'Achtung P1-Malus: Zeit- oder Fristverstoß gibt direkt −0,5 Notenmalus (2 Prüfer, Abrundungsregel, +1,0 Bonus möglich)!',
      'Bilanz-Falle: Periodenüberschuss (PÜ) steht IMMER auf der Passivseite im Eigenkapital, niemals links bei der Kasse!',
    ],
    formulas: [
      'Aktiva = EK + FK   |   EK = Vermögen − Schulden',
      'Ø-Lager = (W_AB + W_Zug) ÷ (M_AB + M_Zug)',
      'P1: 54–66 s · max. 2 USPs · >10 % → Markt-1-Bonus',
    ],
  },
];

const ACCENT_STYLES = {
  emerald: 'border-emerald-500/35 bg-emerald-500/[0.06] text-emerald-300',
  rose: 'border-rose-500/35 bg-rose-500/[0.06] text-rose-300',
  blue: 'border-sky-500/35 bg-sky-500/[0.06] text-sky-300',
  violet: 'border-violet-500/35 bg-violet-500/[0.06] text-violet-300',
  amber: 'border-amber-500/35 bg-amber-500/[0.06] text-amber-300',
  cyan: 'border-cyan-500/35 bg-cyan-500/[0.06] text-cyan-300',
  indigo: 'border-indigo-500/35 bg-indigo-500/[0.06] text-indigo-300',
  pink: 'border-pink-500/35 bg-pink-500/[0.06] text-pink-300',
};

export default function GraphMasterSheet({ onOpenGraphTrainer }) {
  const [filter, setFilter] = useState('ALL');
  const [showAllTermsGlobal, setShowAllTermsGlobal] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});
  const [activeTermByCard, setActiveTermByCard] = useState({});
  const [visualMode, setVisualMode] = useState('svg'); // svg (Standard erhalten!) | slide (Original-Folie!)
  const [slideManifest, setSlideManifest] = useState({});
  const { ids: masteredGraphs, toggle: toggleGraphDone } = useProgressList('graph_master_cards');
  const [zoomCard, setZoomCard] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1.25);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [zoomActiveSym, setZoomActiveSym] = useState(null);
  const subjects = ['ALL', 'WP', 'IUF', 'PRM', 'CC', 'UPS'];
  const visible = filter === 'ALL' ? GRAPH_CARDS : GRAPH_CARDS.filter((c) => c.subject === filter);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}master-slides/manifest.json`)
      .then((r) => r.json())
      .then(setSlideManifest)
      .catch(() => {});
  }, []);

  const openZoom = (card) => {
    setZoomCard(card);
    setZoomLevel(1.25);
    setPan({ x: 0, y: 0 });
    setZoomActiveSym(null);
  };

  useEffect(() => {
    if (!zoomCard) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomCard(null);
      if (e.key === '+' || e.key === '=') setZoomLevel((z) => Math.min(3, +(z + 0.25).toFixed(2)));
      if (e.key === '-') setZoomLevel((z) => Math.max(0.75, +(z - 0.25).toFixed(2)));
      if (e.key === '0') { setZoomLevel(1); setPan({ x: 0, y: 0 }); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomCard]);

  const toggleCardTerms = (cardId) => {
    setExpandedCards((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#131c31] to-[#111827] border border-sky-400/25 p-5 sm:p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Layers className="w-3.5 h-3.5" /> Prüfungs-Master-Blatt · Alle Graphen nebeneinander
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Graphen, Begriffserklärungen, Verschiebungen &amp; Formeln
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl">
              Alle klausurrelevanten Kurven &amp; Modelle für <strong>WP, IUF, PRM, CC &amp; UPS</strong> — fahre oder tippe auf jedes <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/35 text-violet-200 font-bold text-xs">? Symbol</span>, um sofort den voll ausgeschriebenen Begriff &amp; die Erklärung zu sehen!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setVisualMode((v) => (v === 'svg' ? 'slide' : 'svg'))}
              className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 ${
                visualMode === 'slide'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/25'
                  : 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {visualMode === 'slide' ? 'Original-Folie: AN (Vorlesung)' : 'Original-Folien anzeigen'}
            </button>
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
            {onOpenGraphTrainer && (
              <button
                type="button"
                onClick={onOpenGraphTrainer}
                className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-bold text-white transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-300" /> Zum Zeichen-Trainer
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 shadow-lg shadow-sky-500/25"
            >
              <Printer className="w-4 h-4" /> Als DIN-A4 drucken / PDF
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-white/10">
          <span className="text-xs font-semibold text-slate-400 inline-flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Fach:
          </span>
          {subjects.map((sub) => {
            const active = filter === sub;
            const count = sub === 'ALL' ? GRAPH_CARDS.length : GRAPH_CARDS.filter((c) => c.subject === sub).length;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setFilter(sub)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-slate-950 shadow-sm'
                    : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                {sub === 'ALL' ? `Alle (${count})` : `${sub} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Gespeicherte Progress-Bar */}
        <div className="mt-4">
          <ProgressBar
            done={GRAPH_CARDS.filter((c) => masteredGraphs.includes(c.id)).length}
            total={GRAPH_CARDS.length}
            label="Graphen-Master-Blatt Fortschritt (dauerhaft gespeichert)"
            color="#38bdf8"
          />
        </div>
      </div>

      {/* Side-by-Side Grid of all Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {visible.map((card) => {
          const guide = GRAPH_GUIDES[card.id];
          const isExpanded = showAllTermsGlobal || !!expandedCards[card.id];
          const activeSym = activeTermByCard[card.id];
          const activeTermObj = guide?.terms?.find((t) => t.sym === activeSym);
          const isEn = card.subject === 'CC' || card.subject === 'PRM';

          return (
          <article
            key={card.id}
            className="rounded-3xl bg-[#0d1424]/95 border border-white/10 p-5 flex flex-col gap-4 shadow-xl break-inside-avoid"
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border mb-1.5 ${ACCENT_STYLES[card.accent]}`}>
                  {card.badge}
                </span>
                <h2 className="text-lg font-extrabold text-white leading-snug">{card.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => toggleGraphDone(card.id)}
                className={`print:hidden shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border inline-flex items-center gap-1 transition cursor-pointer ${
                  masteredGraphs.includes(card.id)
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-white/[0.06] text-slate-300 border-white/15 hover:bg-emerald-500/20 hover:text-emerald-200'
                }`}
              >
                {masteredGraphs.includes(card.id) ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                {masteredGraphs.includes(card.id) ? (isEn ? 'Mastered ✓' : 'Sitzt ✓') : (isEn ? 'Mark Done' : 'Abhaken')}
              </button>
            </div>

            {/* Whiteboard Graph SVG ODER Original-Vorlesungsfolie (Click to Zoom!) */}
            <div
              onClick={() => openZoom(card)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoom(card); } }}
              title={isEn ? 'Click to zoom fullscreen' : 'Klicken zum Vergrößern / Ranzoomen'}
              className={`group relative rounded-2xl border cursor-zoom-in transition shadow-inner overflow-hidden ${
                visualMode === 'slide' && slideManifest[card.id]
                  ? 'border-sky-400/45 p-1.5 bg-white'
                  : 'border-slate-700/70 hover:border-sky-400/60 p-3 bg-[#090f1d]'
              }`}
              style={
                visualMode === 'slide' && slideManifest[card.id]
                  ? undefined
                  : {
                      backgroundImage: 'radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }
              }
            >
              {visualMode === 'slide' && slideManifest[card.id] && (
                <div className="print:hidden absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-950/90 text-sky-200 border border-sky-400/40 text-[10.5px] font-bold shadow-lg">
                  <FileText className="w-3 h-3" /> {slideManifest[card.id].source}
                </div>
              )}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); openZoom(card); }}
                className="print:hidden absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-900/90 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-400/40 text-[11px] font-extrabold shadow-lg transition cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" /> Zoom
              </button>
              {visualMode === 'slide' && slideManifest[card.id] ? (
                <img
                  src={`${import.meta.env.BASE_URL}master-slides/${slideManifest[card.id].file}`}
                  alt={`${isEn ? 'Original Slide' : 'Original-Folie'}: ${card.title}`}
                  loading="lazy"
                  className="w-full h-52 sm:h-56 object-contain rounded-xl bg-white"
                />
              ) : (
                <div className="[&>svg]:!h-52 sm:[&>svg]:!h-56 transition-transform duration-200 group-hover:scale-[1.01]">
                  {card.svg()}
                </div>
              )}
            </div>

            {/* Interactive ?-Begriffs-Chips (Hover & Tap) + Full Spelled-Out Legend */}
            {guide?.terms && (
              <div className="rounded-2xl bg-violet-500/[0.07] border border-violet-400/30 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    {isEn ? 'Symbols & Terms (Hover / Tap ?)' : 'Begriffe & Abkürzungen (? Hovern / Tippen)'}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCardTerms(card.id)}
                    className="text-[11px] font-bold text-violet-200 hover:text-white inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/30 transition cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        {isEn ? 'Compact' : 'Kompakt'} <ChevronUp className="w-3 h-3" />
                      </>
                    ) : (
                      <>
                        {isEn ? 'Show all' : 'Alle ausschreiben'} <ChevronDown className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </div>

                {/* Hoverable / Clickable ? Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {guide.terms.map((t) => {
                    const isSelected = activeSym === t.sym;
                    return (
                      <button
                        key={t.sym}
                        type="button"
                        onMouseEnter={() => setActiveTermByCard((prev) => ({ ...prev, [card.id]: t.sym }))}
                        onClick={() =>
                          setActiveTermByCard((prev) => ({
                            ...prev,
                            [card.id]: prev[card.id] === t.sym ? null : t.sym,
                          }))
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11.5px] font-bold border transition cursor-pointer ${
                          isSelected
                            ? 'bg-violet-500 text-white border-violet-300 shadow-md shadow-violet-500/30'
                            : 'bg-slate-900/90 text-violet-100 border-violet-400/30 hover:bg-violet-500/25 hover:border-violet-300/60'
                        }`}
                      >
                        <span className="font-mono">{t.sym}</span>
                        <span className={`w-4 h-4 rounded-full text-[10px] font-black inline-flex items-center justify-center ${
                          isSelected ? 'bg-white/25 text-white' : 'bg-violet-500/25 text-violet-300'
                        }`}>?</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Hover/Tap Detail Popout */}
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

                {!isExpanded && !activeTermObj && (
                  <p className="text-[11px] text-violet-200/75">
                    {isEn
                      ? 'Hover or tap any ? chip above to see the full term & plain-English explanation — or click "Show all".'
                      : 'Fahre mit der Maus über ein ?-Symbol (oder tippe darauf), um die volle Ausschreibung & Erklärung zu sehen — oder klicke auf „Alle ausschreiben“.'}
                  </p>
                )}

                {/* Expanded Full Spelled-Out Glossary List (also great for Print!) */}
                {isExpanded && (
                  <dl className="grid grid-cols-1 gap-1.5 pt-1">
                    {guide.terms.map((t) => (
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

            {/* Einfach erklärt: Warum verschiebt sich das? */}
            {guide?.why && (
              <div className="rounded-2xl bg-cyan-500/[0.08] border border-cyan-400/30 p-3.5 space-y-1.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  {isEn ? 'Plain Explanation: Why does it move?' : 'Einfach erklärt: Warum ist das so & warum verschiebt es sich?'}
                </div>
                <p className="text-xs text-cyan-50/95 leading-relaxed">{guide.why}</p>
              </div>
            )}

            {/* Wirkungskette / Causal & Logic Chain */}
            <div className="rounded-2xl bg-sky-500/[0.07] border border-sky-400/25 p-3.5 space-y-3">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5" />
                {isEn ? 'Causal / Logic Chain (Step by Step)' : 'Wirkungskette (Schritt für Schritt)'}
              </div>
              {guide?.shortChain && (
                <div className="rounded-xl bg-slate-950/90 border border-sky-400/35 px-3 py-2.5 space-y-2">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-400">
                    {isEn ? 'Exam Arrow Chain (Lecture Notation ↑ / ↓)' : 'Klausur-Pfeilkette (Vorlesungs-Notation ↑ / ↓)'}
                  </div>
                  <DominoChainFlow shortChain={guide.shortChain} />
                </div>
              )}
              <ol className="relative pl-1 space-y-0">
                {card.chain.map((step, idx) => {
                  const isLast = idx === card.chain.length - 1;
                  return (
                    <li key={idx} className="relative flex items-start gap-2.5 pb-2.5 last:pb-0 text-xs text-slate-200 leading-relaxed">
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="absolute left-[9.5px] top-6 bottom-0 w-px bg-gradient-to-b from-sky-400/60 to-sky-400/15"
                        />
                      )}
                      <div className="relative shrink-0 flex flex-col items-center">
                        <span className="w-5 h-5 rounded-full bg-sky-500/20 border border-sky-400/50 text-sky-200 font-extrabold text-[10px] flex items-center justify-center mt-0.5 shadow-sm">
                          {idx + 1}
                        </span>
                        {!isLast && (
                          <span className="text-[9px] text-sky-400/80 leading-none mt-0.5 select-none" aria-hidden="true">▾</span>
                        )}
                      </div>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Sonderfälle, Alternativen & Klausur-Fallen */}
            <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-3.5 space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                {isEn ? 'Special Cases, Alternatives & Exam Traps' : 'Sonderfälle, Alternativen & Klausur-Fallen'}
              </div>
              <div className="space-y-2">
                {card.specialCases.map((sc, idx) => (
                  <SpecialCaseCard key={idx} text={sc} />
                ))}
              </div>
            </div>

            {/* Formeln (+ Klausur-Rechenbeispiel falls vorhanden) */}
            <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/25 p-3.5 mt-auto space-y-2.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" />
                {isEn ? 'Key Formulas & Metrics' : 'Zugehörige Formeln'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {card.formulas.map((f, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-xl bg-slate-950/80 border border-emerald-400/30 text-[11.5px] font-mono font-bold text-emerald-200"
                  >
                    {f}
                  </span>
                ))}
              </div>
              {guide?.calcGuide && (
                <div className="rounded-xl bg-slate-950/90 border border-emerald-400/35 p-3 space-y-1.5">
                  <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-300">
                    {isEn ? 'Exam Calculation Walkthrough (Step by Step)' : 'Klausur-Rechenbeispiel (Formeln Schritt für Schritt)'}
                  </div>
                  <div className="text-[11px] font-mono font-bold text-emerald-100/95">
                    {guide.calcGuide.setup}
                  </div>
                  <ul className="space-y-1 pt-0.5">
                    {guide.calcGuide.steps.map((st, idx) => (
                      <li key={idx} className="text-[11px] font-mono text-slate-200 leading-relaxed">
                        {st}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
          );
        })}
      </div>

      {/* Fullscreen Interactive Vector Zoom Lightbox */}
      {zoomCard && (() => {
        const zGuide = GRAPH_GUIDES[zoomCard.id];
        const zIsEn = zoomCard.subject === 'CC' || zoomCard.subject === 'PRM';
        const zTerm = zGuide?.terms?.find((t) => t.sym === zoomActiveSym);
        return (
          <div
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col p-3 sm:p-6"
            onClick={() => setZoomCard(null)}
          >
            <div
              className="max-w-6xl w-full mx-auto flex-1 flex flex-col rounded-3xl bg-[#0b1222] border border-sky-400/35 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Lightbox Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-slate-900/80">
                <div className="min-w-0">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold border mr-2 ${ACCENT_STYLES[zoomCard.accent]}`}>
                    {zoomCard.badge}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-white inline">{zoomCard.title}</h3>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                    className="p-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white border border-white/15 cursor-pointer"
                    title={zIsEn ? 'Zoom out (−)' : 'Rauszoomen (−)'}
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="px-2.5 py-1 rounded-xl bg-slate-950 border border-sky-400/35 text-xs font-mono font-extrabold text-sky-200 min-w-[58px] text-center">
                    {Math.round(zoomLevel * 100)} %
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
                    className="p-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white border border-white/15 cursor-pointer"
                    title={zIsEn ? 'Zoom in (+)' : 'Ranzoomen (+)'}
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => { setZoomLevel(1.25); setPan({ x: 0, y: 0 }); }}
                    className="px-2.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-slate-200 border border-white/15 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    title={zIsEn ? 'Reset (0)' : 'Zurücksetzen (0)'}
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomCard(null)}
                    className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 border border-rose-400/40 cursor-pointer ml-1"
                    title={zIsEn ? 'Close (ESC)' : 'Schließen (ESC)'}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Pan & Zoom SVG Stage */}
              <div
                className={`flex-1 relative overflow-hidden flex items-center justify-center p-6 select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                style={{
                  backgroundImage: 'radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
                onWheel={(e) => {
                  e.preventDefault();
                  const delta = e.deltaY < 0 ? 0.15 : -0.15;
                  setZoomLevel((z) => Math.min(3, Math.max(0.75, +(z + delta).toFixed(2))));
                }}
                onMouseDown={(e) => {
                  setDragging(true);
                  setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
                }}
                onMouseMove={(e) => {
                  if (!dragging) return;
                  setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
                }}
                onMouseUp={() => setDragging(false)}
                onMouseLeave={() => setDragging(false)}
              >
                <div
                  className="w-full max-w-3xl aspect-[280/175] [&>svg]:!w-full [&>svg]:!h-full transition-transform duration-75 flex items-center justify-center"
                  style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})` }}
                >
                  {visualMode === 'slide' && slideManifest[zoomCard.id] ? (
                    <img
                      src={`${import.meta.env.BASE_URL}master-slides/${slideManifest[zoomCard.id].file}`}
                      alt={`${zIsEn ? 'Original Slide' : 'Original-Folie'}: ${zoomCard.title}`}
                      className="max-w-full max-h-full rounded-xl bg-white shadow-2xl pointer-events-none"
                    />
                  ) : (
                    zoomCard.svg()
                  )}
                </div>
                <div className="absolute bottom-3 right-4 text-[11px] text-slate-400 bg-slate-950/80 border border-white/10 px-2.5 py-1 rounded-full pointer-events-none">
                  {zIsEn ? 'Scroll / Pinch to zoom · Drag to pan · ESC to close' : 'Mausrad / + − zum Zoomen · Ziehen zum Verschieben · ESC zum Schließen'}
                </div>
              </div>

              {/* Quick ?-Term Strip inside Zoom Modal */}
              {zGuide?.terms && (
                <div className="px-4 sm:px-6 py-3.5 border-t border-white/10 bg-slate-900/90 space-y-2 max-h-48 overflow-y-auto">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-extrabold text-violet-300 uppercase tracking-wider mr-1 inline-flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" /> {zIsEn ? 'Terms:' : 'Begriffe:'}
                    </span>
                    {zGuide.terms.map((t) => (
                      <button
                        key={t.sym}
                        type="button"
                        onMouseEnter={() => setZoomActiveSym(t.sym)}
                        onClick={() => setZoomActiveSym((prev) => (prev === t.sym ? null : t.sym))}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11.5px] font-bold border transition cursor-pointer ${
                          zoomActiveSym === t.sym
                            ? 'bg-violet-500 text-white border-violet-300'
                            : 'bg-slate-950 text-violet-100 border-violet-400/35 hover:bg-violet-500/25'
                        }`}
                      >
                        <span className="font-mono">{t.sym}</span>
                        <span className="text-violet-300 font-black">?</span>
                      </button>
                    ))}
                  </div>
                  {zGuide?.shortChain && (
                    <div className="rounded-xl bg-slate-950 border border-sky-400/35 px-3 py-2 space-y-1.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-400">
                        {zIsEn ? 'Exam Arrow Chain:' : 'Pfeilkette:'}
                      </div>
                      <DominoChainFlow shortChain={zGuide.shortChain} />
                    </div>
                  )}
                  {zTerm ? (
                    <div className="rounded-xl bg-slate-950 border border-violet-400/40 px-3 py-2 text-xs leading-relaxed">
                      <span className="font-mono font-extrabold text-violet-300 mr-1.5">{zTerm.sym}</span>
                      <strong className="text-white">{zTerm.full}:</strong>{' '}
                      <span className="text-slate-200">{zTerm.desc}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-cyan-100/90 leading-relaxed">{zGuide.why}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
