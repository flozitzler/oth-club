import React from 'react';

/**
 * 24 crisp vector SVG diagrams — one per IUF model (Frau Prof. Leffers & Frau Prof. Wörz-Hackenberg)
 */
export function IufModelSvg({ id }) {
  switch (id) {
    case 'kotter':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="12" y="16" width="118" height="122" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="71" y="36" fill="#7dd3fc" fontSize="10" fontWeight="800" textAnchor="middle">MANAGEMENT</text>
          <text x="71" y="52" fill="#cbd5e1" fontSize="8" textAnchor="middle">Komplexität ordnen</text>
          <text x="24" y="74" fill="#e2e8f0" fontSize="8">• Planen &amp; Budgetieren</text>
          <text x="24" y="90" fill="#e2e8f0" fontSize="8">• Organisieren &amp; Prüfen</text>
          <text x="24" y="112" fill="#6ee7b7" fontSize="8" fontWeight="700">Bayer: 90-Tage-Zyklen</text>
          <text x="24" y="126" fill="#6ee7b7" fontSize="8" fontWeight="700">&amp; −50 % Ebenen</text>

          <rect x="150" y="16" width="118" height="122" rx="10" fill="rgba(52,211,153,0.12)" stroke="#34d399" strokeWidth="1.8" />
          <text x="209" y="36" fill="#6ee7b7" fontSize="10" fontWeight="800" textAnchor="middle">LEADERSHIP</text>
          <text x="209" y="52" fill="#cbd5e1" fontSize="8" textAnchor="middle">Wandel gestalten</text>
          <text x="162" y="74" fill="#e2e8f0" fontSize="8">• Vision &amp; Richtung</text>
          <text x="162" y="90" fill="#e2e8f0" fontSize="8">• Menschen motivieren</text>
          <text x="162" y="112" fill="#fde68a" fontSize="8" fontWeight="700">Bayer: Chef → Coach</text>
          <text x="162" y="126" fill="#fde68a" fontSize="8" fontWeight="700">&amp; Werte LIFE</text>
          <text x="140" y="82" fill="#94a3b8" fontSize="14" fontWeight="900" textAnchor="middle">+</text>
        </svg>
      );

    case 'bleicher':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <text x="48" y="14" fill="#94a3b8" fontSize="8" fontWeight="700">Strukturen</text>
          <text x="118" y="14" fill="#94a3b8" fontSize="8" fontWeight="700">Aktivitäten</text>
          <text x="194" y="14" fill="#94a3b8" fontSize="8" fontWeight="700">Verhalten</text>
          <rect x="14" y="22" width="252" height="36" rx="7" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.6" />
          <rect x="14" y="64" width="252" height="36" rx="7" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="1.6" />
          <rect x="14" y="106" width="252" height="36" rx="7" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="1.6" />
          <line x1="102" y1="22" x2="102" y2="142" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="184" y1="22" x2="184" y2="142" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="22" y="38" fill="#7dd3fc" fontSize="8.5" fontWeight="800">NORMATIV</text>
          <text x="22" y="50" fill="#bae6fd" fontSize="7.5">→ Legitimität (L)</text>
          <text x="110" y="44" fill="#e2e8f0" fontSize="7.8">Vision / Politik</text>
          <text x="192" y="44" fill="#7dd3fc" fontSize="7.8" fontWeight="700">LIFE-Werte</text>
          <text x="22" y="80" fill="#fde68a" fontSize="8.5" fontWeight="800">STRATEGISCH</text>
          <text x="22" y="92" fill="#fef3c7" fontSize="7.5">→ Effektivität (E)</text>
          <text x="110" y="86" fill="#e2e8f0" fontSize="7.8">−50 % Ebenen</text>
          <text x="192" y="86" fill="#fde68a" fontSize="7.8" fontWeight="700">Chef → Coach</text>
          <text x="22" y="122" fill="#6ee7b7" fontSize="8.5" fontWeight="800">OPERATIV</text>
          <text x="22" y="134" fill="#a7f3d0" fontSize="7.5">→ Effizienz (E)</text>
          <text x="110" y="128" fill="#e2e8f0" fontSize="7.8" fontWeight="700">90-Tage-Zyklen!</text>
          <text x="192" y="128" fill="#6ee7b7" fontSize="7.8">Tagesgeschäft</text>
        </svg>
      );

    case 'fiedler':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <text x="140" y="18" fill="#cbd5e1" fontSize="9" fontWeight="800" textAnchor="middle">Fiedlers 8 Oktanten (LPC-Stil = FIX!)</text>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((o, i) => {
            const x = 16 + i * 31;
            const isRel = o >= 4 && o <= 7;
            const isBayer = o === 4;
            return (
              <g key={o}>
                <rect
                  x={x}
                  y={isBayer ? 32 : 42}
                  width="27"
                  height={isBayer ? 76 : 66}
                  rx="6"
                  fill={isBayer ? 'rgba(52,211,153,0.32)' : isRel ? 'rgba(56,189,248,0.16)' : 'rgba(251,191,36,0.16)'}
                  stroke={isBayer ? '#34d399' : isRel ? '#38bdf8' : '#fbbf24'}
                  strokeWidth={isBayer ? '2.2' : '1.4'}
                />
                <text x={x + 13.5} y="62" fill="#fff" fontSize="9.5" fontWeight="800" textAnchor="middle">{o}</text>
                <text x={x + 13.5} y="82" fill={isRel ? '#7dd3fc' : '#fde68a'} fontSize="7.2" fontWeight="700" textAnchor="middle">
                  {isRel ? 'Bez.' : 'Aufg.'}
                </text>
                {isBayer && <text x={x + 13.5} y="100" fill="#6ee7b7" fontSize="6.8" fontWeight="900" textAnchor="middle">BAYER</text>}
              </g>
            );
          })}
          <text x="140" y="128" fill="#6ee7b7" fontSize="8.3" fontWeight="800" textAnchor="middle">Oktant 4 (Bayer KI-Team): gut · niedrig · schwach ⇒ BEZIEHUNG!</text>
          <text x="140" y="144" fill="#94a3b8" fontSize="7.6" textAnchor="middle">Rangfolge: 1. Beziehung · 2. Aufgabenstruktur · 3. Positionsmacht</text>
        </svg>
      );

    case 'hersey-blanchard':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <line x1="28" y1="126" x2="262" y2="126" stroke="#64748b" strokeWidth="1.6" />
          <text x="145" y="145" fill="#94a3b8" fontSize="8.5" fontWeight="700" textAnchor="middle">Reifegrad Mitarbeiter (Können + Wollen): R1 → R4</text>
          {[
            { s: 'S1', r: 'R1', lbl: 'Unterweisen', c: '#fb7185', x: 34, y: 74 },
            { s: 'S2', r: 'R2', lbl: 'Coachen', c: '#fbbf24', x: 92, y: 36 },
            { s: 'S3', r: 'R3', lbl: 'Beteiligen', c: '#38bdf8', x: 150, y: 36 },
            { s: 'S4', r: 'R4', lbl: 'Delegieren', c: '#34d399', x: 208, y: 74 },
          ].map((b) => (
            <g key={b.s}>
              <rect x={b.x} y={b.y} width="52" height="44" rx="8" fill="rgba(15,23,42,0.9)" stroke={b.c} strokeWidth="1.8" />
              <text x={b.x + 26} y={b.y + 18} fill={b.c} fontSize="10" fontWeight="900" textAnchor="middle">{b.s} ({b.r})</text>
              <text x={b.x + 26} y={b.y + 33} fill="#e2e8f0" fontSize="7.5" textAnchor="middle">{b.lbl}</text>
            </g>
          ))}
          <text x="145" y="18" fill="#7dd3fc" fontSize="8.5" fontWeight="800" textAnchor="middle">Stil ist FLEXIBEL (Gegensatz zu Fiedler!)</text>
        </svg>
      );

    case 'transformational-ai':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          {[
            { t: '1. Idealized Influence', d: 'Vorbild sein', x: 14, y: 14 },
            { t: '2. Inspirational Motiv.', d: 'Vision wecken', x: 144, y: 14 },
            { t: '3. Intellectual Stim.', d: 'Innovation fördern', x: 14, y: 58 },
            { t: '4. Individual. Consid.', d: 'Individuell coachen', x: 144, y: 58 },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y={b.y} width="122" height="38" rx="8" fill="rgba(139,92,246,0.14)" stroke="#a78bfa" strokeWidth="1.5" />
              <text x={b.x + 10} y={b.y + 16} fill="#c4b5fd" fontSize="8.2" fontWeight="800">{b.t}</text>
              <text x={b.x + 10} y={b.y + 30} fill="#e2e8f0" fontSize="7.6">{b.d}</text>
            </g>
          ))}
          <rect x="14" y="106" width="252" height="38" rx="8" fill="rgba(251,113,133,0.12)" stroke="#fb7185" strokeWidth="1.5" />
          <text x="24" y="122" fill="#fda4af" fontSize="8.3" fontWeight="800">EU AI Act Stichtage:</text>
          <text x="24" y="136" fill="#ffe4e6" fontSize="7.8">02/2025 Verboten (Emotion) · 08/2026 Transparenz · 12/2027 HR-Hochrisiko</text>
        </svg>
      );

    case 'eva-dupont-capm':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <text x="140" y="17" fill="#cbd5e1" fontSize="8.8" fontWeight="800" textAnchor="middle">EVA-Falle: Gewinn (+80) ≠ Wertschaffung (−20!)</text>
          <rect x="28" y="46" width="56" height="72" rx="6" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="56" y="78" fill="#7dd3fc" fontSize="10" fontWeight="900" textAnchor="middle">+80</text>
          <text x="56" y="92" fill="#e2e8f0" fontSize="7.5" textAnchor="middle">NOPAT</text>
          <text x="98" y="84" fill="#fff" fontSize="14" fontWeight="900" textAnchor="middle">−</text>
          <rect x="112" y="28" width="56" height="90" rx="6" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="140" y="68" fill="#fde68a" fontSize="10" fontWeight="900" textAnchor="middle">100</text>
          <text x="140" y="82" fill="#e2e8f0" fontSize="7.2" textAnchor="middle">WACC×NOA</text>
          <text x="182" y="84" fill="#fff" fontSize="14" fontWeight="900" textAnchor="middle">=</text>
          <rect x="196" y="82" width="58" height="36" rx="6" fill="rgba(251,113,133,0.32)" stroke="#fb7185" strokeWidth="2" />
          <text x="225" y="102" fill="#fda4af" fontSize="11" fontWeight="900" textAnchor="middle">−20 €</text>
          <text x="225" y="113" fill="#ffe4e6" fontSize="7" textAnchor="middle">EVA &lt; 0!</text>
          <text x="140" y="142" fill="#94a3b8" fontSize="7.8" textAnchor="middle">DuPont: ROI = Marge × Umschlag · CAPM: k_e = r_f + β·(r_m − r_f)</text>
        </svg>
      );

    case 'schein-dcgk':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          {/* Iceberg */}
          <polygon points="88,16 146,56 30,56" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="88" y="45" fill="#7dd3fc" fontSize="8" fontWeight="800" textAnchor="middle">1. Artefakte</text>
          <line x1="12" y1="60" x2="164" y2="60" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="4 3" />
          <polygon points="30,64 146,64 156,100 20,100" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="88" y="85" fill="#fde68a" fontSize="8" fontWeight="800" textAnchor="middle">2. Bekundete Werte</text>
          <polygon points="20,104 156,104 166,140 10,140" fill="rgba(251,113,133,0.22)" stroke="#fb7185" strokeWidth="1.8" />
          <text x="88" y="124" fill="#fda4af" fontSize="8" fontWeight="800" textAnchor="middle">3. Grundannahmen (unsichtbar!)</text>

          <rect x="174" y="20" width="96" height="120" rx="9" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" strokeWidth="1.5" />
          <text x="222" y="38" fill="#c4b5fd" fontSize="8.5" fontWeight="800" textAnchor="middle">DCGK (3 Stufen)</text>
          <text x="184" y="58" fill="#e2e8f0" fontSize="7.8">1. Muss (Gesetz)</text>
          <text x="184" y="78" fill="#fde68a" fontSize="7.8" fontWeight="700">2. Soll (Comply</text>
          <text x="194" y="90" fill="#fde68a" fontSize="7.8" fontWeight="700">or Explain)</text>
          <text x="184" y="110" fill="#cbd5e1" fontSize="7.8">3. Sollte (Tipp)</text>
          <text x="184" y="130" fill="#fda4af" fontSize="7.4" fontWeight="700">Fall: Boeing 737</text>
        </svg>
      );

    case 'chandler-mintzberg-5p':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="14" y="16" width="84" height="36" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="56" y="33" fill="#7dd3fc" fontSize="8.2" fontWeight="800" textAnchor="middle">Bewusst (Plan)</text>
          <text x="56" y="45" fill="#cbd5e1" fontSize="7.2" textAnchor="middle">Chandler</text>
          <rect x="14" y="64" width="84" height="36" rx="8" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="56" y="81" fill="#fde68a" fontSize="8.2" fontWeight="800" textAnchor="middle">Emergent</text>
          <text x="56" y="93" fill="#cbd5e1" fontSize="7.2" textAnchor="middle">Honda Super Cub!</text>
          <line x1="98" y1="34" x2="146" y2="56" stroke="#34d399" strokeWidth="2" />
          <line x1="98" y1="82" x2="146" y2="62" stroke="#34d399" strokeWidth="2" />
          <rect x="148" y="36" width="118" height="44" rx="9" fill="rgba(52,211,153,0.20)" stroke="#34d399" strokeWidth="2" />
          <text x="207" y="56" fill="#6ee7b7" fontSize="9" fontWeight="800" textAnchor="middle">Realisierte Strategie</text>
          <text x="207" y="70" fill="#e2e8f0" fontSize="7.5" textAnchor="middle">Bewusst + Emergent</text>
          <rect x="14" y="112" width="252" height="30" rx="7" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="140" y="130" fill="#c4b5fd" fontSize="8" fontWeight="800" textAnchor="middle">5 P: Plan · Ploy · Pattern · Position · Perspective</text>
        </svg>
      );

    case 'pestel-fiveforces-bias':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="92" y="54" width="96" height="36" rx="8" fill="rgba(251,113,133,0.24)" stroke="#fb7185" strokeWidth="2" />
          <text x="140" y="70" fill="#fda4af" fontSize="8.5" fontWeight="800" textAnchor="middle">Rivalität</text>
          <text x="140" y="82" fill="#ffe4e6" fontSize="7.2" textAnchor="middle">Five Forces (Mitte)</text>
          <rect x="98" y="10" width="84" height="24" rx="6" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="140" y="25" fill="#7dd3fc" fontSize="7.5" fontWeight="700" textAnchor="middle">Neue Anbieter ↓</text>
          <rect x="98" y="106" width="84" height="24" rx="6" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="140" y="121" fill="#7dd3fc" fontSize="7.5" fontWeight="700" textAnchor="middle">↑ Substitute</text>
          <rect x="8" y="58" width="74" height="28" rx="6" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" strokeWidth="1.4" />
          <text x="45" y="75" fill="#fde68a" fontSize="7.5" fontWeight="700" textAnchor="middle">Lieferanten →</text>
          <rect x="198" y="58" width="74" height="28" rx="6" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" strokeWidth="1.4" />
          <text x="235" y="75" fill="#fde68a" fontSize="7.5" fontWeight="700" textAnchor="middle">← Kunden</text>
          <text x="140" y="147" fill="#6ee7b7" fontSize="7.8" fontWeight="800" textAnchor="middle">Hindsight Bias (Daimler China) ⇒ Gegenmittel: Pre-Mortem!</text>
        </svg>
      );

    case 'vrio-teece':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          {[
            { l: 'V?', r: 'Nachteil', c: '#64748b', x: 10, y: 102, h: 36 },
            { l: 'V✓', r: 'Gleichh.', c: '#38bdf8', x: 64, y: 84, h: 54 },
            { l: 'V R✓', r: 'Vorüberg.', c: '#fbbf24', x: 118, y: 66, h: 72 },
            { l: 'V R I (O✗)', r: 'XEROX!', c: '#fb7185', x: 172, y: 46, h: 92 },
            { l: 'V R I O✓', r: 'Dauerhaft', c: '#34d399', x: 226, y: 26, h: 112 },
          ].map((s) => (
            <g key={s.l}>
              <rect x={s.x} y={s.y} width="46" height={s.h} rx="6" fill="rgba(15,23,42,0.9)" stroke={s.c} strokeWidth="1.8" />
              <text x={s.x + 23} y={s.y + 15} fill={s.c} fontSize="7.4" fontWeight="900" textAnchor="middle">{s.l}</text>
              <text x={s.x + 23} y={s.y + 28} fill="#e2e8f0" fontSize="6.8" fontWeight="700" textAnchor="middle">{s.r}</text>
            </g>
          ))}
          <text x="140" y="150" fill="#7dd3fc" fontSize="7.8" fontWeight="800" textAnchor="middle">Dynamic Capabilities (Netflix): Sensing → Seizing → Transforming</text>
        </svg>
      );

    case 'tows-gap':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="14" y="16" width="122" height="46" rx="7" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="1.6" />
          <text x="75" y="36" fill="#6ee7b7" fontSize="9.5" fontWeight="800" textAnchor="middle">SO · Ausbauen</text>
          <text x="75" y="50" fill="#cbd5e1" fontSize="7.4" textAnchor="middle">Stärken + Chancen</text>
          <rect x="144" y="16" width="122" height="46" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="205" y="36" fill="#7dd3fc" fontSize="9.5" fontWeight="800" textAnchor="middle">WO · Aufholen</text>
          <text x="205" y="50" fill="#cbd5e1" fontSize="7.4" textAnchor="middle">Schwächen + Chancen</text>
          <rect x="14" y="68" width="122" height="46" rx="7" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="75" y="88" fill="#fde68a" fontSize="9.5" fontWeight="800" textAnchor="middle">ST · Absichern</text>
          <text x="75" y="102" fill="#cbd5e1" fontSize="7.4" textAnchor="middle">Stärken + Risiken</text>
          <rect x="144" y="68" width="122" height="46" rx="7" fill="rgba(251,113,133,0.18)" stroke="#fb7185" strokeWidth="1.6" />
          <text x="205" y="88" fill="#fda4af" fontSize="9.5" fontWeight="800" textAnchor="middle">WT · Vermeiden</text>
          <text x="205" y="102" fill="#cbd5e1" fontSize="7.4" textAnchor="middle">Schwächen + Risiken</text>
          <text x="140" y="138" fill="#fda4af" fontSize="8" fontWeight="800" textAnchor="middle">Gap-Analyse: Bayer Xarelto Patentklippe (−1 bis −1,5 Mrd. €!)</text>
        </svg>
      );

    case 'ansoff-erfahrung':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          {/* Ansoff Left */}
          <rect x="10" y="16" width="62" height="52" rx="6" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="1.4" />
          <text x="41" y="38" fill="#6ee7b7" fontSize="7.5" fontWeight="800" textAnchor="middle">Durchdring.</text>
          <text x="41" y="52" fill="#cbd5e1" fontSize="6.8" textAnchor="middle">Passwort-Ende</text>
          <rect x="76" y="16" width="62" height="52" rx="6" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="107" y="38" fill="#7dd3fc" fontSize="7.5" fontWeight="800" textAnchor="middle">Produktentw.</text>
          <text x="107" y="52" fill="#cbd5e1" fontSize="6.8" textAnchor="middle">Originals</text>
          <rect x="10" y="72" width="62" height="52" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.4" />
          <text x="41" y="94" fill="#fde68a" fontSize="7.5" fontWeight="800" textAnchor="middle">Marktentw.</text>
          <text x="41" y="108" fill="#cbd5e1" fontSize="6.8" textAnchor="middle">190 Länder</text>
          <rect x="76" y="72" width="62" height="52" rx="6" fill="rgba(251,113,133,0.20)" stroke="#fb7185" strokeWidth="1.6" />
          <text x="107" y="94" fill="#fda4af" fontSize="7.5" fontWeight="800" textAnchor="middle">Diversifik.</text>
          <text x="107" y="108" fill="#ffe4e6" fontSize="6.8" textAnchor="middle">Games/LEGO!</text>
          {/* 80% Curve Right */}
          <line x1="158" y1="120" x2="268" y2="120" stroke="#94a3b8" strokeWidth="1.4" />
          <line x1="158" y1="120" x2="158" y2="24" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M 164 34 Q 195 76 262 104" fill="none" stroke="#34d399" strokeWidth="2.5" />
          <text x="213" y="26" fill="#6ee7b7" fontSize="8" fontWeight="800" textAnchor="middle">80-%-Erfahrungskurve</text>
          <text x="213" y="138" fill="#cbd5e1" fontSize="7.4" textAnchor="middle">100 € → 80 € → 64 € → 51 €</text>
          <text x="74" y="142" fill="#94a3b8" fontSize="7.5" textAnchor="middle">Ansoff (Netflix)</text>
        </svg>
      );

    case 'bcg-mckinsey':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="24" y="14" width="112" height="54" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="1.5" />
          <text x="80" y="38" fill="#6ee7b7" fontSize="9.5" fontWeight="800" textAnchor="middle">★ STARS</text>
          <text x="80" y="52" fill="#cbd5e1" fontSize="7.5" textAnchor="middle">Apple Services</text>
          <rect x="136" y="14" width="112" height="54" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="192" y="38" fill="#fde68a" fontSize="9.5" fontWeight="800" textAnchor="middle">? QUESTION M.</text>
          <text x="192" y="52" fill="#cbd5e1" fontSize="7.5" textAnchor="middle">Vision Pro</text>
          <rect x="24" y="68" width="112" height="54" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="80" y="92" fill="#7dd3fc" fontSize="9.5" fontWeight="800" textAnchor="middle">CASH COWS</text>
          <text x="80" y="106" fill="#cbd5e1" fontSize="7.5" textAnchor="middle">iPhone / Mac</text>
          <rect x="136" y="68" width="112" height="54" fill="rgba(251,113,133,0.16)" stroke="#fb7185" strokeWidth="1.5" />
          <text x="192" y="92" fill="#fda4af" fontSize="9.5" fontWeight="800" textAnchor="middle">POOR DOGS</text>
          <text x="192" y="106" fill="#cbd5e1" fontSize="7.5" textAnchor="middle">iPod</text>
          <text x="136" y="140" fill="#fde68a" fontSize="7.8" fontWeight="800" textAnchor="middle">← Rel. Marktanteil: HOCH links | NIEDRIG rechts (Falle!)</text>
        </svg>
      );

    case 'porter-wertkette-outpacing':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="14" y="14" width="122" height="44" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="75" y="33" fill="#7dd3fc" fontSize="8.8" fontWeight="800" textAnchor="middle">Kostenführerschaft</text>
          <text x="75" y="47" fill="#cbd5e1" fontSize="7.5" textAnchor="middle">Aldi · Ryanair · Shein</text>
          <rect x="144" y="14" width="122" height="44" rx="7" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="1.5" />
          <text x="205" y="33" fill="#6ee7b7" fontSize="8.8" fontWeight="800" textAnchor="middle">Differenzierung</text>
          <text x="205" y="47" fill="#cbd5e1" fontSize="7.5" textAnchor="middle">Apple · Miele · Lufthansa</text>
          <rect x="14" y="64" width="122" height="42" rx="7" fill="rgba(251,113,133,0.20)" stroke="#fb7185" strokeWidth="1.7" />
          <text x="75" y="83" fill="#fda4af" fontSize="8.5" fontWeight="800" textAnchor="middle">Stuck in the Middle!</text>
          <text x="75" y="96" fill="#ffe4e6" fontSize="7.4" textAnchor="middle">Galeria (3 Insolvenzen)</text>
          <rect x="144" y="64" width="122" height="42" rx="7" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="1.5" />
          <text x="205" y="83" fill="#c4b5fd" fontSize="8.5" fontWeight="800" textAnchor="middle">Outpacing (Hybrid)</text>
          <text x="205" y="96" fill="#e2e8f0" fontSize="7.4" textAnchor="middle">Toyota → Lexus · ZARA</text>
          <polygon points="14,116 244,116 266,131 244,146 14,146" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth="1.4" />
          <text x="134" y="134" fill="#fde68a" fontSize="7.8" fontWeight="800" textAnchor="middle">Wertkette: 5 primäre + 4 unterstützende Akt. → „Fit“ = Marge</text>
        </svg>
      );

    case 'blue-ocean':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <text x="140" y="18" fill="#7dd3fc" fontSize="9" fontWeight="800" textAnchor="middle">Blue Ocean ERRC-Raster (Cirque du Soleil)</text>
          {[
            { t: 'E · Eliminieren', d: 'Tiere & teure Stars weg', c: '#fb7185', x: 14, y: 28 },
            { t: 'R · Reduzieren', d: 'Mehrere Manegen', c: '#fbbf24', x: 144, y: 28 },
            { t: 'R · Steigern (Raise)', d: 'Einzigartiges Zelt-Flair', c: '#38bdf8', x: 14, y: 84 },
            { t: 'C · Neu schaffen', d: 'Theater, Musik & Story', c: '#34d399', x: 144, y: 84 },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y={b.y} width="122" height="48" rx="8" fill="rgba(15,23,42,0.9)" stroke={b.c} strokeWidth="1.7" />
              <text x={b.x + 10} y={b.y + 19} fill={b.c} fontSize="8.5" fontWeight="800">{b.t}</text>
              <text x={b.x + 10} y={b.y + 35} fill="#e2e8f0" fontSize="7.6">{b.d}</text>
            </g>
          ))}
          <text x="140" y="148" fill="#6ee7b7" fontSize="7.8" fontWeight="700" textAnchor="middle">Value Innovation: Nutzen ↑ UND Kosten ↓ gleichzeitig!</text>
        </svg>
      );

    case 'krones-china':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <text x="140" y="17" fill="#fde68a" fontSize="8.6" fontWeight="800" textAnchor="middle">Krones AG: 4 Antworten auf China-Wettbewerb</text>
          {[
            { t: '1. Upgrade Premium', d: 'TCO = CAPEX + OPEX', c: '#34d399', x: 14, y: 26 },
            { t: '2. Value-Zweitmarke', d: 'AntOn · ENGEL WINTEC', c: '#38bdf8', x: 144, y: 26 },
            { t: '3. Pay-per-use', d: 'Service & Nutzung', c: '#fbbf24', x: 14, y: 82 },
            { t: '4. New Business', d: 'Neue Geschäftsfelder', c: '#a78bfa', x: 144, y: 82 },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y={b.y} width="122" height="48" rx="8" fill="rgba(15,23,42,0.9)" stroke={b.c} strokeWidth="1.6" />
              <text x={b.x + 10} y={b.y + 19} fill={b.c} fontSize="8.4" fontWeight="800">{b.t}</text>
              <text x={b.x + 10} y={b.y + 35} fill="#e2e8f0" fontSize="7.5">{b.d}</text>
            </g>
          ))}
          <text x="140" y="146" fill="#94a3b8" fontSize="7.5" textAnchor="middle">Treiber: Überkapazitäten · Auslands-Margen · 15. Fünfjahresplan</text>
        </svg>
      );

    case 'dunbar-harari':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="12" y="34" width="76" height="68" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="50" y="58" fill="#7dd3fc" fontSize="10" fontWeight="900" textAnchor="middle">≤ 150 MA</text>
          <text x="50" y="74" fill="#e2e8f0" fontSize="7.6" textAnchor="middle">Dunbar’s No.</text>
          <text x="50" y="88" fill="#cbd5e1" fontSize="7.2" textAnchor="middle">Sprache/Klatsch</text>
          <line x1="90" y1="68" x2="104" y2="68" stroke="#fbbf24" strokeWidth="2.4" />
          <rect x="106" y="34" width="78" height="68" rx="10" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="145" y="58" fill="#fde68a" fontSize="10" fontWeight="900" textAnchor="middle">&gt; 150 MA</text>
          <text x="145" y="74" fill="#e2e8f0" fontSize="7.6" textAnchor="middle">Harari</text>
          <text x="145" y="88" fill="#cbd5e1" fontSize="7.2" textAnchor="middle">Fiktionen/Werte</text>
          <line x1="186" y1="68" x2="200" y2="68" stroke="#34d399" strokeWidth="2.4" />
          <rect x="202" y="34" width="66" height="68" rx="10" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="1.8" />
          <text x="235" y="62" fill="#6ee7b7" fontSize="9.5" fontWeight="900" textAnchor="middle">KULTUR</text>
          <text x="235" y="78" fill="#e2e8f0" fontSize="7.4" textAnchor="middle">hält Konzern</text>
          <text x="235" y="90" fill="#e2e8f0" fontSize="7.4" textAnchor="middle">zusammen</text>
          <text x="140" y="130" fill="#c4b5fd" fontSize="8" fontWeight="700" textAnchor="middle">Roter Faden Frau Prof. Wörz-Hackenberg</text>
        </svg>
      );

    case 'kultur-7':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <text x="140" y="20" fill="#c4b5fd" fontSize="9.5" fontWeight="900" textAnchor="middle">Merkwort: O – S – M – I – K – V – L</text>
          {[
            ['O', 'Orientierung', 14, 34],
            ['S', 'Sinnstiftung', 102, 34],
            ['M', 'Motivation', 190, 34],
            ['I', 'Integration', 14, 78],
            ['K', 'Koordination', 102, 78],
            ['V', 'Vereinfachung', 190, 78],
            ['L', 'Legitimation', 102, 118],
          ].map(([k, lbl, x, y]) => (
            <g key={k}>
              <rect x={x} y={y} width="78" height="32" rx="7" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="1.4" />
              <text x={x + 12} y={y + 20} fill="#fde68a" fontSize="10" fontWeight="900">{k}</text>
              <text x={x + 26} y={y + 20} fill="#e2e8f0" fontSize="7.4" fontWeight="700">{lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'regional-models':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          {[
            { t: 'US / UK · Investor', d: 'Shareholder · kurzfr.', c: '#38bdf8', x: 14, y: 14 },
            { t: 'China · Family', d: 'Guanxi · Familienkontr.', c: '#fb7185', x: 144, y: 14 },
            { t: 'Japan · Keiretsu', d: 'Main Bank · sehr sozial!', c: '#fbbf24', x: 14, y: 68 },
            { t: 'DE · Codetermination', d: 'Mitbestimmung · Konsens', c: '#34d399', x: 144, y: 68 },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y={b.y} width="122" height="46" rx="8" fill="rgba(15,23,42,0.9)" stroke={b.c} strokeWidth="1.6" />
              <text x={b.x + 10} y={b.y + 19} fill={b.c} fontSize="8.2" fontWeight="800">{b.t}</text>
              <text x={b.x + 10} y={b.y + 34} fill="#e2e8f0" fontSize="7.4">{b.d}</text>
            </g>
          ))}
          <text x="140" y="138" fill="#cbd5e1" fontSize="7.6" fontWeight="700" textAnchor="middle">DE-Schwellen: 50 HinSchG · 500 DrittelbG · 1.000 CSRD · 2.000 MitbestG</text>
        </svg>
      );

    case 'orga-center':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="14" y="14" width="122" height="58" rx="8" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="1.5" />
          <text x="75" y="31" fill="#6ee7b7" fontSize="8.5" fontWeight="800" textAnchor="middle">EINLINIE (1 Chef)</text>
          <text x="24" y="46" fill="#e2e8f0" fontSize="7.4">• Funktional &amp; Stablinie</text>
          <text x="24" y="60" fill="#fde68a" fontSize="7.4" fontWeight="700">• DIVISIONAL (Falle!)</text>
          <rect x="144" y="14" width="122" height="58" rx="8" fill="rgba(251,113,133,0.14)" stroke="#fb7185" strokeWidth="1.5" />
          <text x="205" y="31" fill="#fda4af" fontSize="8.5" fontWeight="800" textAnchor="middle">MEHRLINIE (2+ Chefs)</text>
          <text x="154" y="46" fill="#e2e8f0" fontSize="7.4">• Matrix-Organisation</text>
          <text x="154" y="60" fill="#e2e8f0" fontSize="7.4">• Tensor-Organisation</text>
          <text x="140" y="94" fill="#94a3b8" fontSize="7.6" fontWeight="700" textAnchor="middle">Center-Autonomie (steigend →)</text>
          {['Cost', 'Revenue', 'Profit', 'Investment!'].map((c, i) => (
            <g key={c}>
              <rect x={14 + i * 64} y="102" width="58" height="32" rx="7" fill={i === 3 ? 'rgba(56,189,248,0.24)' : 'rgba(255,255,255,0.06)'} stroke={i === 3 ? '#38bdf8' : '#64748b'} strokeWidth="1.4" />
              <text x={43 + i * 64} y="121" fill={i === 3 ? '#7dd3fc' : '#e2e8f0'} fontSize="7.8" fontWeight="800" textAnchor="middle">{c}</text>
            </g>
          ))}
        </svg>
      );

    case 'mintzberg-orga':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <rect x="95" y="12" width="90" height="26" rx="8" fill="rgba(56,189,248,0.20)" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="140" y="28" fill="#7dd3fc" fontSize="8" fontWeight="800" textAnchor="middle">Strateg. Spitze</text>
          <rect x="108" y="44" width="64" height="36" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="140" y="65" fill="#fde68a" fontSize="8" fontWeight="800" textAnchor="middle">Mittellinie</text>
          <rect x="18" y="46" width="80" height="32" rx="8" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="58" y="65" fill="#c4b5fd" fontSize="7.6" fontWeight="700" textAnchor="middle">Technostruktur</text>
          <rect x="182" y="46" width="80" height="32" rx="8" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="222" y="65" fill="#c4b5fd" fontSize="7.6" fontWeight="700" textAnchor="middle">Hilfsstab</text>
          <rect x="34" y="88" width="212" height="32" rx="8" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="1.8" />
          <text x="140" y="107" fill="#6ee7b7" fontSize="8.5" fontWeight="800" textAnchor="middle">Operativer Kern (+ 6. Ideologie / Kultur)</text>
          <text x="140" y="140" fill="#cbd5e1" fontSize="8" fontWeight="700" textAnchor="middle">Merksatz: Kein „One fits all“!</text>
        </svg>
      );

    case 'make-ally-buy-7s':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          {/* Top Row: Make / Ally / Buy */}
          <rect x="8" y="8" width="84" height="44" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="50" y="22" fill="#7dd3fc" fontSize="8.2" fontWeight="800" textAnchor="middle">MAKE · Organisch</text>
          <text x="50" y="34" fill="#e2e8f0" fontSize="6.8" textAnchor="middle">langsam · Kontrolle hoch</text>
          <text x="50" y="45" fill="#bae6fd" fontSize="6.6" fontWeight="700" textAnchor="middle">Amazon AWS</text>

          <rect x="98" y="8" width="84" height="44" rx="7" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="140" y="22" fill="#fde68a" fontSize="8.2" fontWeight="800" textAnchor="middle">ALLY · Kooperation</text>
          <text x="140" y="34" fill="#e2e8f0" fontSize="6.8" textAnchor="middle">mittel · Risiko geteilt</text>
          <text x="140" y="45" fill="#fef3c7" fontSize="6.6" fontWeight="700" textAnchor="middle">VW/Rivian · Catena-X</text>

          <rect x="188" y="8" width="84" height="44" rx="7" fill="rgba(251,113,133,0.18)" stroke="#fb7185" strokeWidth="1.5" />
          <text x="230" y="22" fill="#fda4af" fontSize="8.2" fontWeight="800" textAnchor="middle">BUY · Akquisition</text>
          <text x="230" y="34" fill="#e2e8f0" fontSize="6.8" textAnchor="middle">schnell · hohe Kosten</text>
          <text x="230" y="45" fill="#ffe4e6" fontSize="6.6" fontWeight="700" textAnchor="middle">Siemens/Altair · M&amp;A</text>

          {/* Middle Row: McKinsey 7-S Hart vs. Weich */}
          <rect x="8" y="60" width="128" height="46" rx="7" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="1.5" />
          <text x="72" y="75" fill="#6ee7b7" fontSize="8" fontWeight="800" textAnchor="middle">7-S HART (leicht änderbar)</text>
          <text x="72" y="89" fill="#e2e8f0" fontSize="7.2" textAnchor="middle">Strategy · Structure · Systems</text>
          <text x="72" y="100" fill="#a7f3d0" fontSize="6.6" textAnchor="middle">Organigramme &amp; Prozesse</text>

          <rect x="144" y="60" width="128" height="46" rx="7" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="1.5" />
          <text x="208" y="75" fill="#c4b5fd" fontSize="8" fontWeight="800" textAnchor="middle">7-S WEICH (schwer änderbar)</text>
          <text x="208" y="89" fill="#e2e8f0" fontSize="7.2" textAnchor="middle">Shared Values · Style · Staff · Skills</text>
          <text x="208" y="100" fill="#ddd6fe" fontSize="6.6" textAnchor="middle">Culture eats strategy!</text>

          {/* Bottom Bar: 3 Kontrollformen */}
          <rect x="8" y="114" width="264" height="33" rx="7" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="140" y="128" fill="#7dd3fc" fontSize="7.8" fontWeight="800" textAnchor="middle">3 Kontrollformen (ab Planungsbeginn! · Steinmann/Schreyögg)</text>
          <text x="140" y="141" fill="#fde68a" fontSize="7.3" fontWeight="700" textAnchor="middle">1. Prämissenkontrolle · 2. Durchführungskontrolle · 3. Strateg. Überwachung</text>
        </svg>
      );

    case 'hartmann-leadership':
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          {/* Left: Toxic Triangle */}
          <text x="72" y="16" fill="#fda4af" fontSize="8.3" fontWeight="800" textAnchor="middle">TOXIC TRIANGLE</text>
          <polygon points="72,30 22,102 122,102" fill="rgba(251,113,133,0.22)" stroke="#fb7185" strokeWidth="1.8" />
          <text x="72" y="26" fill="#ffe4e6" fontSize="6.9" fontWeight="800" textAnchor="middle">Destruktive FK</text>
          <text x="72" y="76" fill="#fda4af" fontSize="7.2" fontWeight="800" textAnchor="middle">Destructive</text>
          <text x="72" y="87" fill="#fda4af" fontSize="7.2" fontWeight="800" textAnchor="middle">Leadership</text>
          <text x="34" y="114" fill="#fde68a" fontSize="6.9" fontWeight="700" textAnchor="middle">Umfeld</text>
          <text x="110" y="114" fill="#fde68a" fontSize="6.9" fontWeight="700" textAnchor="middle">Anfällige MA</text>

          {/* Right Top: Ethical Leadership */}
          <rect x="140" y="12" width="132" height="50" rx="8" fill="rgba(52,211,153,0.15)" stroke="#34d399" strokeWidth="1.6" />
          <text x="206" y="27" fill="#6ee7b7" fontSize="8.2" fontWeight="800" textAnchor="middle">ETHICAL LEADERSHIP</text>
          <text x="206" y="41" fill="#e2e8f0" fontSize="7.3" fontWeight="700" textAnchor="middle">Moral Person (Integrität)</text>
          <text x="206" y="54" fill="#a7f3d0" fontSize="7.3" fontWeight="700" textAnchor="middle">+ Moral Manager (Vorleben)</text>

          {/* Right Bottom: AI-driven Leadership */}
          <rect x="140" y="70" width="132" height="50" rx="8" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="1.6" />
          <text x="206" y="85" fill="#c4b5fd" fontSize="8.2" fontWeight="800" textAnchor="middle">AI-DRIVEN LEADERSHIP</text>
          <text x="206" y="99" fill="#fde68a" fontSize="7.5" fontWeight="800" textAnchor="middle">UET · RBV · NIT</text>
          <text x="206" y="112" fill="#e2e8f0" fontSize="7" textAnchor="middle">Hybride Mensch-KI-Teams</text>

          {/* Footer: New Work & Digital */}
          <rect x="10" y="126" width="262" height="22" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="141" y="140" fill="#7dd3fc" fontSize="7.3" fontWeight="700" textAnchor="middle">New Work (Bergmann: Sinn!) · Digital: Effort-Recovery / TASW (Kunz 2025)</text>
        </svg>
      );

    case 'dei-byrne':
    default:
      return (
        <svg viewBox="0 0 280 155" className="w-full h-40">
          <circle cx="96" cy="64" r="38" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="152" cy="64" r="38" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" strokeWidth="1.8" />
          <text x="76" y="62" fill="#7dd3fc" fontSize="7.8" fontWeight="800" textAnchor="middle">Gruppe A</text>
          <text x="172" y="62" fill="#c4b5fd" fontSize="7.8" fontWeight="800" textAnchor="middle">Gruppe B</text>
          <text x="124" y="62" fill="#6ee7b7" fontSize="7.8" fontWeight="900" textAnchor="middle">Wir-</text>
          <text x="124" y="72" fill="#6ee7b7" fontSize="7.8" fontWeight="900" textAnchor="middle">Gefühl</text>
          <text x="140" y="122" fill="#fde68a" fontSize="8" fontWeight="800" textAnchor="middle">Byrne: Similarity-Attraction ⇒ Gemeinsamkeiten betonen!</text>
          <text x="140" y="138" fill="#cbd5e1" fontSize="7.6" textAnchor="middle">Dobbin &amp; Kalev: Freiwillig für ALLE statt Zwangs-Trainings</text>
        </svg>
      );
  }
}
