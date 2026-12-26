import React from 'react';

/**
 * Grafische Musterlösungen (SVGs im DIN-A4-Druck- & App-Stil) für alle
 * Zeichenaufgaben in den Klausur-Arbeitsblättern (v. a. WP + IUF, PRM, CC, UPS).
 * Weißer Hintergrund, klare Achsen, exakte Schnittpunkte & prüfungsrelevante Beschriftungen.
 */

const Wrap = ({ caption, children }) => (
  <div className="my-2.5 rounded-xl bg-white border border-emerald-300/80 p-3 shadow-sm break-inside-avoid">
    <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5">
      {caption}
    </div>
    <div className="w-full max-w-[460px] mx-auto">{children}</div>
  </div>
);

export const WORKSHEET_SOLUTION_SVGS = {
  // ================= WP-01 =================
  'wp-01-t1': () => (
    <Wrap caption="Grafische Musterlösung · Negative Externalität & Pigou-Steuer (t* = 12 €, WFV = 24 €)">
      <svg viewBox="0 0 360 210" className="w-full h-auto block">
        <rect x="0" y="0" width="360" height="210" fill="#ffffff" />
        {/* Grid */}
        <g stroke="#e2e8f0" strokeWidth="0.8">
          {[50, 90, 130, 170].map((y) => <line key={y} x1="48" y1={y} x2="336" y2={y} />)}
          {[100, 150, 200, 250, 300].map((x) => <line key={x} x1={x} y1="20" x2={x} y2="180" />)}
        </g>
        {/* WFV-Dreieck exakt zwischen E*(176, 78), M(212, 96) und MSC(xM)(212, 54) */}
        <polygon points="176,78 212,96 212,54" fill="rgba(225,29,72,0.22)" stroke="#e11d48" strokeWidth="1.5" />
        <text x="197" y="79" fontSize="9" fontWeight="800" fill="#be123c" textAnchor="middle">WFV</text>
        {/* Nachfrage D: p = 70 - x */}
        <line x1="60" y1="20" x2="320" y2="150" stroke="#0284c7" strokeWidth="2.4" />
        <text x="314" y="142" fontSize="10" fontWeight="800" fill="#0369a1" textAnchor="end">D = GN (70 − x)</text>
        {/* MPC: 10 + 2x */}
        <line x1="60" y1="168" x2="290" y2="58" stroke="#d97706" strokeWidth="2.4" />
        <text x="292" y="61" fontSize="10" fontWeight="800" fill="#b45309">MPC (10 + 2x)</text>
        {/* MSC: 22 + 2x */}
        <line x1="60" y1="133" x2="290" y2="23" stroke="#059669" strokeWidth="2.6" />
        <text x="292" y="27" fontSize="10" fontWeight="800" fill="#047857">MSC = MPC + 12</text>
        {/* Pigou-Steuer-Pfeil */}
        <line x1="212" y1="94" x2="212" y2="56" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 2" />
        <text x="218" y="78" fontSize="9.5" fontWeight="800" fill="#be123c">t* = MEC = 12 €</text>
        {/* Projektionen */}
        <line x1="176" y1="78" x2="176" y2="180" stroke="#059669" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="48" y1="78" x2="176" y2="78" stroke="#059669" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="212" y1="96" x2="212" y2="180" stroke="#d97706" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="48" y1="96" x2="212" y2="96" stroke="#d97706" strokeWidth="1.2" strokeDasharray="3 3" />
        {/* Punkte */}
        <circle cx="212" cy="96" r="4.5" fill="#d97706" stroke="#ffffff" strokeWidth="1.5" />
        <text x="219" y="106" fontSize="10" fontWeight="800" fill="#b45309">E_M (20 | 50 €)</text>
        <circle cx="176" cy="78" r="4.5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
        <text x="170" y="69" fontSize="10" fontWeight="800" fill="#047857" textAnchor="end">E* (16 | 54 €)</text>
        {/* Achsen */}
        <line x1="48" y1="180" x2="342" y2="180" stroke="#0f172a" strokeWidth="2" />
        <line x1="48" y1="180" x2="48" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="336" y="196" fontSize="10.5" fontWeight="800" fill="#0f172a" textAnchor="end">Menge x</text>
        <text x="16" y="24" fontSize="10.5" fontWeight="800" fill="#0f172a">p (€)</text>
        <text x="43" y="81" fontSize="9" fontWeight="700" fill="#047857" textAnchor="end">54</text>
        <text x="43" y="100" fontSize="9" fontWeight="700" fill="#b45309" textAnchor="end">50</text>
        <text x="176" y="194" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="middle">x* = 16</text>
        <text x="218" y="194" fontSize="9.5" fontWeight="800" fill="#b45309" textAnchor="middle">x_M = 20</text>
      </svg>
    </Wrap>
  ),

  'wp-01-t2': () => (
    <Wrap caption="Grafische Musterlösung · Positiver externer Effekt & Pigou-Subvention (s* = EGN)">
      <svg viewBox="0 0 360 210" className="w-full h-auto block">
        <rect x="0" y="0" width="360" height="210" fill="#ffffff" />
        <polygon points="154,110 198,84 154,60" fill="rgba(245,158,11,0.28)" stroke="#d97706" strokeWidth="1.5" />
        <text x="169" y="88" fontSize="9" fontWeight="800" fill="#b45309" textAnchor="middle">WFV</text>
        {/* Angebot A = GK */}
        <line x1="64" y1="162" x2="306" y2="20" stroke="#475569" strokeWidth="2.4" />
        <text x="308" y="26" fontSize="10" fontWeight="800" fill="#334155">A = GK</text>
        {/* Privater GN = MPB */}
        <line x1="72" y1="62" x2="288" y2="176" stroke="#0284c7" strokeWidth="2.4" />
        <text x="290" y="176" fontSize="10" fontWeight="800" fill="#0369a1">MPB (GN)</text>
        {/* Sozialer SGN = MSB */}
        <line x1="72" y1="16" x2="288" y2="130" stroke="#059669" strokeWidth="2.6" />
        <text x="290" y="134" fontSize="10" fontWeight="800" fill="#047857">MSB = MPB + EGN</text>
        {/* Subvention Pfeil */}
        <line x1="154" y1="108" x2="154" y2="62" stroke="#d97706" strokeWidth="2" strokeDasharray="3 2" />
        <text x="148" y="88" fontSize="9.5" fontWeight="800" fill="#b45309" textAnchor="end">s* = EGN</text>
        {/* Projektionen */}
        <line x1="154" y1="110" x2="154" y2="180" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="198" y1="84" x2="198" y2="180" stroke="#059669" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="154" cy="110" r="4.5" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />
        <text x="144" y="122" fontSize="10" fontWeight="800" fill="#0369a1" textAnchor="end">E_M (Unterversorgung)</text>
        <circle cx="198" cy="84" r="4.5" fill="#059669" stroke="#fff" strokeWidth="1.5" />
        <text x="206" y="82" fontSize="10" fontWeight="800" fill="#047857">E* (Optimum)</text>
        <line x1="48" y1="180" x2="342" y2="180" stroke="#0f172a" strokeWidth="2" />
        <line x1="48" y1="180" x2="48" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="336" y="196" fontSize="10.5" fontWeight="800" fill="#0f172a" textAnchor="end">Menge x</text>
        <text x="16" y="24" fontSize="10.5" fontWeight="800" fill="#0f172a">p / GN</text>
        <text x="154" y="194" fontSize="9.5" fontWeight="800" fill="#0369a1" textAnchor="middle">x_M</text>
        <text x="198" y="194" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="middle">x*</text>
      </svg>
    </Wrap>
  ),

  'wp-01-t3': () => (
    <Wrap caption="Grafische Musterlösung · Phillips-Kurve (A → B kurzfristig, B → C langfristig bei u*, Rechtsverschiebung = Stagflation)">
      <svg viewBox="0 0 360 210" className="w-full h-auto block">
        <rect x="0" y="0" width="360" height="210" fill="#ffffff" />
        {/* LRPC senkrecht bei u* */}
        <line x1="196" y1="18" x2="196" y2="180" stroke="#059669" strokeWidth="2.4" strokeDasharray="5 3" />
        <text x="202" y="28" fontSize="10" fontWeight="800" fill="#047857">LRPC (senkrecht bei u*)</text>
        {/* PK1 (niedrigere π^e) */}
        <path d="M 88 54 Q 146 116 304 162" fill="none" stroke="#0284c7" strokeWidth="2.5" />
        <text x="284" y="172" fontSize="10" fontWeight="800" fill="#0369a1">PK₁ (π₁ᵉ)</text>
        {/* PK2 (höhere π^e / Stagflation) */}
        <path d="M 102 18 Q 168 78 318 124" fill="none" stroke="#e11d48" strokeWidth="2.5" />
        <text x="292" y="114" fontSize="10" fontWeight="800" fill="#be123c">PK₂ (π₂ᵉ ↑ / Stagflation)</text>
        {/* Punkte A(196,125), B(118,84), C(196,84) */}
        <circle cx="196" cy="125" r="4.5" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />
        <text x="205" y="132" fontSize="10" fontWeight="800" fill="#0369a1">A (Start)</text>
        <circle cx="118" cy="84" r="4.5" fill="#d97706" stroke="#fff" strokeWidth="1.5" />
        <text x="108" y="88" fontSize="10" fontWeight="800" fill="#b45309" textAnchor="end">B (kurzfr.)</text>
        <circle cx="196" cy="84" r="4.5" fill="#e11d48" stroke="#fff" strokeWidth="1.5" />
        <text x="205" y="82" fontSize="10" fontWeight="800" fill="#be123c">C (langfr.: u*, π ↑)</text>
        {/* Pfeile A -> B und B -> C */}
        <line x1="190" y1="121" x2="124" y2="88" stroke="#d97706" strokeWidth="1.8" strokeDasharray="3 2" />
        <line x1="125" y1="84" x2="189" y2="84" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="3 2" />
        <text x="156" y="77" fontSize="8.8" fontWeight="800" fill="#be123c" textAnchor="middle">πᵉ ↑ →</text>
        <line x1="48" y1="180" x2="342" y2="180" stroke="#0f172a" strokeWidth="2" />
        <line x1="48" y1="180" x2="48" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="336" y="196" fontSize="10" fontWeight="800" fill="#0f172a" textAnchor="end">Arbeitslosenquote u</text>
        <text x="12" y="24" fontSize="10.5" fontWeight="800" fill="#0f172a">π (%)</text>
        <text x="196" y="194" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="middle">u* (NAIRU)</text>
      </svg>
    </Wrap>
  ),

  'wp-01-t4': () => (
    <Wrap caption="Grafische Musterlösung · 45°-Modell (ΔG = +20 → ΔY = +80) & IS-LM (Crowding-Out + Liquiditätsfalle)">
      <svg viewBox="0 0 380 185" className="w-full h-auto block">
        <rect x="0" y="0" width="380" height="185" fill="#ffffff" />
        {/* Links: 45-Grad-Modell */}
        <text x="95" y="14" fontSize="9.5" fontWeight="800" fill="#0f172a" textAnchor="middle">1) 45°-Modell (Multiplikator m = 4)</text>
        <line x1="28" y1="158" x2="176" y2="158" stroke="#0f172a" strokeWidth="1.7" />
        <line x1="28" y1="158" x2="28" y2="24" stroke="#0f172a" strokeWidth="1.7" />
        <line x1="28" y1="158" x2="156" y2="30" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="150" y="28" fontSize="8.5" fontWeight="700" fill="#475569">45°</text>
        {/* Yd0 */}
        <line x1="28" y1="126" x2="168" y2="62" stroke="#0284c7" strokeWidth="2.2" />
        <text x="166" y="73" fontSize="8.5" fontWeight="800" fill="#0369a1" textAnchor="end">Yᵈ₀</text>
        {/* Yd1 (+ΔG) */}
        <line x1="28" y1="104" x2="168" y2="40" stroke="#059669" strokeWidth="2.3" />
        <text x="166" y="38" fontSize="8.5" fontWeight="800" fill="#047857" textAnchor="end">Yᵈ₁ (+ΔG)</text>
        <circle cx="88" cy="98" r="3.8" fill="#0284c7" />
        <circle cx="129" cy="57" r="3.8" fill="#059669" />
        <line x1="88" y1="98" x2="88" y2="158" stroke="#0284c7" strokeDasharray="2 2" />
        <line x1="129" y1="57" x2="129" y2="158" stroke="#059669" strokeDasharray="2 2" />
        <text x="88" y="170" fontSize="8.5" fontWeight="700" fill="#0369a1" textAnchor="middle">Y₀</text>
        <text x="129" y="170" fontSize="8.5" fontWeight="800" fill="#047857" textAnchor="middle">Y₁ (+80)</text>
        <text x="108" y="180" fontSize="8.5" fontWeight="800" fill="#0f172a" textAnchor="middle">BIP Y</text>

        {/* Rechts: IS-LM + Liquiditätsfalle */}
        <text x="285" y="14" fontSize="9.5" fontWeight="800" fill="#0f172a" textAnchor="middle">2) IS-LM (Crowding-Out &amp; Falle)</text>
        <line x1="210" y1="158" x2="366" y2="158" stroke="#0f172a" strokeWidth="1.7" />
        <line x1="210" y1="158" x2="210" y2="24" stroke="#0f172a" strokeWidth="1.7" />
        {/* LM mit waagerechter Liquiditätsfalle bei i_min */}
        <path d="M 218 142 L 260 142 Q 290 142 350 42" fill="none" stroke="#d97706" strokeWidth="2.4" />
        <text x="352" y="42" fontSize="9" fontWeight="800" fill="#b45309">LM</text>
        <text x="240" y="153" fontSize="7.5" fontWeight="800" fill="#b45309" textAnchor="middle">Liquiditätsfalle (i_min)</text>
        {/* IS0 und IS1 */}
        <line x1="230" y1="42" x2="328" y2="138" stroke="#0284c7" strokeWidth="2.2" />
        <text x="234" y="38" fontSize="8.5" fontWeight="800" fill="#0369a1">IS₀</text>
        <line x1="262" y1="42" x2="358" y2="138" stroke="#059669" strokeWidth="2.4" />
        <text x="272" y="38" fontSize="8.5" fontWeight="800" fill="#047857">IS₁ (G ↑)</text>
        <circle cx="294" cy="105" r="3.8" fill="#0284c7" />
        <circle cx="315" cy="95" r="3.8" fill="#059669" />
        <text x="205" y="32" fontSize="9.5" fontWeight="800" fill="#0f172a" textAnchor="end">i</text>
        <text x="360" y="172" fontSize="9" fontWeight="800" fill="#0f172a" textAnchor="end">Y (i ↑ → CO!)</text>
      </svg>
    </Wrap>
  ),

  // ================= WP-02 =================
  'wp-02-t1': () => (
    <Wrap caption="Grafische Musterlösung · Mengenabhängige externe Kosten (MSC dreht steiler nach oben als MPC)">
      <svg viewBox="0 0 360 205" className="w-full h-auto block">
        <rect x="0" y="0" width="360" height="205" fill="#ffffff" />
        {/* WFV-Dreieck zwischen E*(168,78), M(208,98), MSC(xM)(208,52) */}
        <polygon points="168,78 208,98 208,52" fill="rgba(225,29,72,0.22)" stroke="#e11d48" strokeWidth="1.5" />
        <text x="193" y="80" fontSize="9" fontWeight="800" fill="#be123c" textAnchor="middle">WFV</text>
        {/* Nachfrage */}
        <line x1="56" y1="22" x2="316" y2="152" stroke="#0284c7" strokeWidth="2.4" />
        <text x="310" y="144" fontSize="9.5" fontWeight="800" fill="#0369a1" textAnchor="end">Nachfrage D</text>
        {/* MPC (flacher) */}
        <line x1="56" y1="168" x2="300" y2="54" stroke="#d97706" strokeWidth="2.4" />
        <text x="302" y="58" fontSize="9.5" fontWeight="800" fill="#b45309">MPC</text>
        {/* MSC (gleicher Achsenabschnitt, aber STEILER wegen MEC(x) = a·x!) */}
        <line x1="56" y1="168" x2="254" y2="18" stroke="#059669" strokeWidth="2.6" />
        <text x="256" y="25" fontSize="9.5" fontWeight="800" fill="#047857">MSC = MPC + MEC(x) (steiler!)</text>
        <line x1="168" y1="78" x2="168" y2="176" stroke="#059669" strokeDasharray="3 3" />
        <line x1="208" y1="98" x2="208" y2="176" stroke="#d97706" strokeDasharray="3 3" />
        <circle cx="168" cy="78" r="4.5" fill="#059669" />
        <text x="160" y="70" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="end">E* (x*)</text>
        <circle cx="208" cy="98" r="4.5" fill="#d97706" />
        <text x="216" y="106" fontSize="9.5" fontWeight="800" fill="#b45309">E_M (x_M)</text>
        <line x1="48" y1="176" x2="342" y2="176" stroke="#0f172a" strokeWidth="2" />
        <line x1="48" y1="176" x2="48" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="168" y="191" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="middle">x*</text>
        <text x="208" y="191" fontSize="9.5" fontWeight="800" fill="#b45309" textAnchor="middle">x_M</text>
        <text x="336" y="192" fontSize="10" fontWeight="800" fill="#0f172a" textAnchor="end">x</text>
        <text x="18" y="24" fontSize="10" fontWeight="800" fill="#0f172a">p</text>
      </svg>
    </Wrap>
  ),

  'wp-02-t2': () => (
    <Wrap caption="Grafische Musterlösung · 45°-Modell: Staatsausgaben-Multiplikator (m_G) vs. Haavelmo (m = 1)">
      <svg viewBox="0 0 340 190" className="w-full h-auto block">
        <rect x="0" y="0" width="340" height="190" fill="#ffffff" />
        <line x1="46" y1="164" x2="316" y2="164" stroke="#0f172a" strokeWidth="2" />
        <line x1="46" y1="164" x2="46" y2="14" stroke="#0f172a" strokeWidth="2" />
        <line x1="46" y1="164" x2="196" y2="14" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="202" y="22" fontSize="9.5" fontWeight="800" fill="#475569">45°-Linie (Y = Yᵈ)</text>
        <line x1="46" y1="126" x2="278" y2="68" stroke="#0284c7" strokeWidth="2.2" />
        <text x="280" y="72" fontSize="9" fontWeight="800" fill="#0369a1">Yᵈ₀</text>
        <line x1="46" y1="112" x2="278" y2="54" stroke="#d97706" strokeWidth="2.2" strokeDasharray="4 2" />
        <text x="280" y="57" fontSize="9" fontWeight="800" fill="#b45309">Haavelmo (ΔY = ΔG)</text>
        <line x1="46" y1="88" x2="278" y2="30" stroke="#059669" strokeWidth="2.5" />
        <text x="280" y="34" fontSize="9" fontWeight="800" fill="#047857">Kreditfinanziert (m_G·ΔG)</text>
        <circle cx="97" cy="113" r="4" fill="#0284c7" />
        <circle cx="116" cy="94" r="4" fill="#d97706" />
        <circle cx="147" cy="63" r="4" fill="#059669" />
        <line x1="97" y1="113" x2="97" y2="164" stroke="#0284c7" strokeDasharray="2 2" />
        <line x1="116" y1="94" x2="116" y2="164" stroke="#d97706" strokeDasharray="2 2" />
        <line x1="147" y1="63" x2="147" y2="164" stroke="#059669" strokeDasharray="2 2" />
        <text x="97" y="178" fontSize="9" fontWeight="700" fill="#0369a1" textAnchor="middle">Y₀</text>
        <text x="118" y="178" fontSize="9" fontWeight="700" fill="#b45309" textAnchor="middle">Y_H</text>
        <text x="150" y="178" fontSize="9" fontWeight="800" fill="#047857" textAnchor="middle">Y₁</text>
        <text x="312" y="180" fontSize="10" fontWeight="800" fill="#0f172a" textAnchor="end">BIP Y</text>
        <text x="14" y="24" fontSize="10" fontWeight="800" fill="#0f172a">Yᵈ</text>
      </svg>
    </Wrap>
  ),

  'wp-02-t4': () => (
    <Wrap caption="Grafische Musterlösung · Laffer-Kurve (0 % & 100 % → 0 € Aufkommen, Maximum bei t*)">
      <svg viewBox="0 0 340 190" className="w-full h-auto block">
        <rect x="0" y="0" width="340" height="190" fill="#ffffff" />
        <rect x="180" y="24" width="130" height="136" fill="rgba(225,29,72,0.08)" />
        <path d="M 50 160 Q 180 -64 310 160" fill="none" stroke="#0284c7" strokeWidth="2.8" />
        <line x1="180" y1="48" x2="180" y2="160" stroke="#059669" strokeWidth="1.6" strokeDasharray="4 3" />
        <circle cx="180" cy="48" r="4.8" fill="#059669" stroke="#fff" strokeWidth="1.5" />
        <text x="180" y="37" fontSize="10" fontWeight="800" fill="#047857" textAnchor="middle">T_max (Optimum t*)</text>
        <text x="114" y="128" fontSize="9" fontWeight="700" fill="#0369a1" textAnchor="middle">Normalbereich</text>
        <text x="114" y="140" fontSize="8" fill="#475569" textAnchor="middle">(t ↑ → T ↑)</text>
        <text x="246" y="128" fontSize="9" fontWeight="800" fill="#be123c" textAnchor="middle">Prohibitivbereich</text>
        <text x="246" y="140" fontSize="8" fill="#be123c" textAnchor="middle">(t ↑ → T ↓ !)</text>
        <line x1="46" y1="160" x2="326" y2="160" stroke="#0f172a" strokeWidth="2" />
        <line x1="46" y1="160" x2="46" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="50" y="174" fontSize="9" fontWeight="700" fill="#0f172a" textAnchor="middle">0 %</text>
        <text x="180" y="174" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="middle">t*</text>
        <text x="310" y="174" fontSize="9" fontWeight="700" fill="#0f172a" textAnchor="middle">100 %</text>
        <text x="12" y="24" fontSize="9.5" fontWeight="800" fill="#0f172a">T (€)</text>
      </svg>
    </Wrap>
  ),

  'wp-02-t5': () => (
    <Wrap caption="Grafische Musterlösung · Lorenz-Kurve (echtes 45°-Quadrat) & Gini-Koeffizient = A / (A + B)">
      <svg viewBox="0 0 320 190" className="w-full h-auto block">
        <rect x="0" y="0" width="320" height="190" fill="#ffffff" />
        {/* Echtes 140x140 Quadrat: x=60..200, y=20..160 */}
        <rect x="60" y="20" width="140" height="140" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
        {/* Gleichverteilungsgerade 45° */}
        <line x1="60" y1="160" x2="200" y2="20" stroke="#059669" strokeWidth="2" strokeDasharray="5 3" />
        {/* Fläche A zwischen Diagonale und Lorenzkurve */}
        <path d="M 60 160 L 200 20 Q 170 146 60 160 Z" fill="rgba(225,29,72,0.18)" />
        {/* Lorenzkurve */}
        <path d="M 60 160 Q 170 146 200 20" fill="none" stroke="#e11d48" strokeWidth="2.8" />
        <text x="136" y="106" fontSize="11" fontWeight="800" fill="#be123c">A</text>
        <text x="172" y="144" fontSize="11" fontWeight="800" fill="#475569">B</text>
        {/* Legende rechts */}
        <text x="214" y="46" fontSize="9.5" fontWeight="800" fill="#047857">45°-Diagonale</text>
        <text x="214" y="58" fontSize="8.5" fill="#475569">Gini = 0 (gleich)</text>
        <text x="214" y="84" fontSize="9.5" fontWeight="800" fill="#be123c">Lorenz-Kurve</text>
        <text x="214" y="96" fontSize="8.5" fill="#475569">Bauchiger = ungleicher</text>
        <text x="214" y="124" fontSize="9.5" fontWeight="800" fill="#0f172a">Gini = A / (A + B)</text>
        <text x="214" y="138" fontSize="8.5" fill="#475569">Gini = 1 (1 Person alles)</text>
        <text x="130" y="177" fontSize="9.5" fontWeight="800" fill="#0f172a" textAnchor="middle">Kum. Bevölkerung (%)</text>
        <text x="18" y="92" fontSize="9" fontWeight="800" fill="#0f172a" textAnchor="middle" transform="rotate(-90 18 92)">Kum. Einkommen (%)</text>
      </svg>
    </Wrap>
  ),

  'wp-02-t6': () => (
    <Wrap caption="Grafische Musterlösung · Mengensteuer, Steuerinzidenz (Käufer vs. Verkäufer) & Wohlfahrtsverlust">
      <svg viewBox="0 0 360 205" className="w-full h-auto block">
        <rect x="0" y="0" width="360" height="205" fill="#ffffff" />
        {/* Steueraufkommen-Rechtecke (Käufer oben blau, Verkäufer unten gelb) */}
        <rect x="48" y="72" width="128" height="24" fill="rgba(2,132,199,0.18)" stroke="#0284c7" strokeWidth="1" />
        <rect x="48" y="96" width="128" height="24" fill="rgba(217,119,6,0.18)" stroke="#d97706" strokeWidth="1" />
        <text x="112" y="88" fontSize="8.5" fontWeight="800" fill="#0369a1" textAnchor="middle">Traglast Käufer</text>
        <text x="112" y="112" fontSize="8.5" fontWeight="800" fill="#b45309" textAnchor="middle">Traglast Verkäufer</text>
        {/* WFV Dreieck */}
        <polygon points="176,72 212,96 176,120" fill="rgba(225,29,72,0.25)" stroke="#e11d48" strokeWidth="1.5" />
        <text x="190" y="99" fontSize="8.5" fontWeight="800" fill="#be123c" textAnchor="middle">WFV</text>
        {/* Nachfrage & Angebot */}
        <line x1="68" y1="18" x2="318" y2="152" stroke="#0284c7" strokeWidth="2.4" />
        <line x1="68" y1="174" x2="318" y2="40" stroke="#d97706" strokeWidth="2.4" />
        <line x1="68" y1="126" x2="280" y2="16" stroke="#059669" strokeWidth="2.4" />
        <text x="282" y="24" fontSize="9.5" fontWeight="800" fill="#047857">A + t</text>
        <text x="318" y="44" fontSize="9.5" fontWeight="800" fill="#b45309">A</text>
        <text x="318" y="156" fontSize="9.5" fontWeight="800" fill="#0369a1">D</text>
        <line x1="176" y1="72" x2="176" y2="178" stroke="#059669" strokeDasharray="3 3" />
        <line x1="212" y1="96" x2="212" y2="178" stroke="#475569" strokeDasharray="3 3" />
        <line x1="48" y1="178" x2="342" y2="178" stroke="#0f172a" strokeWidth="2" />
        <line x1="48" y1="178" x2="48" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="43" y="75" fontSize="8.5" fontWeight="800" fill="#0369a1" textAnchor="end">p_B</text>
        <text x="43" y="99" fontSize="8.5" fontWeight="700" fill="#0f172a" textAnchor="end">p₀</text>
        <text x="43" y="123" fontSize="8.5" fontWeight="800" fill="#b45309" textAnchor="end">p_N</text>
        <text x="176" y="192" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="middle">x_t</text>
        <text x="212" y="192" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">x₀</text>
      </svg>
    </Wrap>
  ),

  'wp-03-t3': () => (
    <Wrap caption="Grafische Musterlösung · Bindender Mindestlohn (w_min > w*) → Arbeitslosigkeit (Angebotsüberschuss)">
      <svg viewBox="0 0 360 200" className="w-full h-auto block">
        <rect x="0" y="0" width="360" height="200" fill="#ffffff" />
        <line x1="68" y1="26" x2="306" y2="164" stroke="#0284c7" strokeWidth="2.4" />
        <text x="308" y="166" fontSize="9.5" fontWeight="800" fill="#0369a1">Nᵈ (Nachfrage)</text>
        <line x1="68" y1="164" x2="306" y2="26" stroke="#059669" strokeWidth="2.4" />
        <text x="308" y="30" fontSize="9.5" fontWeight="800" fill="#047857">Nᵃ (Angebot)</text>
        {/* Mindestlohn-Linie w_min > w* */}
        <line x1="48" y1="64" x2="316" y2="64" stroke="#e11d48" strokeWidth="2.4" />
        <text x="318" y="67" fontSize="9.5" fontWeight="800" fill="#be123c">w_min</text>
        {/* Arbeitslosigkeits-Strecke zwischen N_d(134,64) und N_a(240,64) */}
        <line x1="134" y1="54" x2="240" y2="54" stroke="#e11d48" strokeWidth="2.5" />
        <text x="187" y="48" fontSize="9" fontWeight="800" fill="#be123c" textAnchor="middle">Arbeitslosigkeit (Nᵃ − Nᵈ)</text>
        <circle cx="187" cy="95" r="4" fill="#475569" />
        <text x="196" y="102" fontSize="9" fontWeight="700" fill="#475569">E* (w*)</text>
        <line x1="134" y1="64" x2="134" y2="174" stroke="#0284c7" strokeDasharray="3 3" />
        <line x1="240" y1="64" x2="240" y2="174" stroke="#059669" strokeDasharray="3 3" />
        <line x1="48" y1="174" x2="342" y2="174" stroke="#0f172a" strokeWidth="2" />
        <line x1="48" y1="174" x2="48" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="134" y="188" fontSize="9" fontWeight="800" fill="#0369a1" textAnchor="middle">Nᵈ (eingestellt)</text>
        <text x="240" y="188" fontSize="9" fontWeight="800" fill="#047857" textAnchor="middle">Nᵃ (Arbeitssuch.)</text>
        <text x="14" y="24" fontSize="10" fontWeight="800" fill="#0f172a">w/P</text>
      </svg>
    </Wrap>
  ),

  // ================= IUF, PRM, CC, UPS Key Graphical Solutions =================
  'iuf-01-t2': () => (
    <Wrap caption="Grafische Musterlösung · BCG-Matrix Donau Getränke GmbH (Achtung: X-Achse HOCH → NIEDRIG!)">
      <svg viewBox="0 0 340 190" className="w-full h-auto block">
        <rect x="48" y="18" width="130" height="72" fill="#ecfdf5" stroke="#059669" />
        <rect x="178" y="18" width="130" height="72" fill="#fffbeb" stroke="#d97706" />
        <rect x="48" y="90" width="130" height="72" fill="#eff6ff" stroke="#0284c7" />
        <rect x="178" y="90" width="130" height="72" fill="#fef2f2" stroke="#e11d48" />
        <text x="54" y="31" fontSize="8.5" fontWeight="800" fill="#047857">STARS</text>
        <text x="184" y="31" fontSize="8.5" fontWeight="800" fill="#b45309">QUESTION MARKS</text>
        <text x="54" y="103" fontSize="8.5" fontWeight="800" fill="#0369a1">CASH COWS</text>
        <text x="184" y="103" fontSize="8.5" fontWeight="800" fill="#be123c">POOR DOGS</text>
        {/* Bubbles: Bio-Limo (Star), Energy (QM), Mineralwasser (Cash Cow), Fruchtsaft (Dog) */}
        <circle cx="122" cy="54" r="15" fill="rgba(5,150,105,0.35)" stroke="#059669" strokeWidth="1.8" />
        <text x="122" y="57" fontSize="8" fontWeight="800" fill="#065f46" textAnchor="middle">Bio-Limo</text>
        <circle cx="256" cy="48" r="10" fill="rgba(217,119,6,0.35)" stroke="#d97706" strokeWidth="1.8" />
        <text x="256" y="68" fontSize="8" fontWeight="800" fill="#92400e" textAnchor="middle">Energy (10M)</text>
        <circle cx="96" cy="130" r="20" fill="rgba(2,132,199,0.32)" stroke="#0284c7" strokeWidth="1.8" />
        <text x="96" y="133" fontSize="8" fontWeight="800" fill="#075985" textAnchor="middle">Wasser (40M)</text>
        <circle cx="244" cy="134" r="12" fill="rgba(225,29,72,0.30)" stroke="#e11d48" strokeWidth="1.8" />
        <text x="244" y="154" fontSize="8" fontWeight="800" fill="#9f1239" textAnchor="middle">Saft (15M)</text>
        <text x="178" y="178" fontSize="9" fontWeight="800" fill="#0f172a" textAnchor="middle">Rel. Marktanteil (HOCH 2,0 ← 1,0 → NIEDRIG 0,1)</text>
        <text x="16" y="90" fontSize="8.5" fontWeight="800" fill="#0f172a" textAnchor="middle" transform="rotate(-90 16 90)">Marktwachstum (%)</text>
      </svg>
    </Wrap>
  ),

  'prm-02-t1': () => (
    <Wrap caption="Graphical Model Solution · Sprint 5 Burndown Chart (Ideal 2 SP/day vs. Actual Plateaus & 3 SP Left)">
      <svg viewBox="0 0 360 185" className="w-full h-auto block">
        <rect x="44" y="16" width="296" height="134" fill="#f8fafc" stroke="#cbd5e1" />
        <line x1="44" y1="22" x2="332" y2="150" stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 3" />
        <polyline points="44,22 73,22 102,48 130,48 159,48 188,84 217,104 246,104 274,122 303,122 332,131" fill="none" stroke="#e11d48" strokeWidth="2.5" />
        <circle cx="159" cy="48" r="4" fill="#e11d48" />
        <text x="166" y="42" fontSize="8.8" fontWeight="800" fill="#be123c">Day 3–4: Flat → Flag Impediment!</text>
        <circle cx="332" cy="131" r="4" fill="#b45309" />
        <text x="328" y="145" fontSize="8.5" fontWeight="800" fill="#92400e" textAnchor="end">3 SP left → Product Backlog</text>
        <text x="278" y="84" fontSize="8.5" fontWeight="700" fill="#475569">Ideal (2 SP/day)</text>
        <line x1="44" y1="150" x2="342" y2="150" stroke="#0f172a" strokeWidth="2" />
        <line x1="44" y1="150" x2="44" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="38" y="25" fontSize="8.5" fontWeight="700" fill="#0f172a" textAnchor="end">20</text>
        <text x="38" y="152" fontSize="8.5" fontWeight="700" fill="#0f172a" textAnchor="end">0</text>
        <text x="192" y="172" fontSize="9.5" fontWeight="800" fill="#0f172a" textAnchor="middle">Sprint Days (Day 1 → Day 10 · Reject Day 8 +3 SP Scope Creep!)</text>
      </svg>
    </Wrap>
  ),

  'ups-01-t3': () => (
    <Wrap caption="Grafische Musterlösung · Break-Even-Point (Gewinnschwelle: Erlös = Gesamtkosten)">
      <svg viewBox="0 0 360 190" className="w-full h-auto block">
        <rect x="0" y="0" width="360" height="190" fill="#ffffff" />
        <line x1="48" y1="126" x2="328" y2="126" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="328" y="122" fontSize="8.5" fontWeight="700" fill="#475569" textAnchor="end">Fixkosten K_fix</text>
        <line x1="48" y1="126" x2="328" y2="54" stroke="#d97706" strokeWidth="2.4" />
        <text x="328" y="50" fontSize="9" fontWeight="800" fill="#b45309" textAnchor="end">K_ges = K_fix + k_v·x</text>
        <line x1="48" y1="168" x2="306" y2="20" stroke="#059669" strokeWidth="2.5" />
        <text x="296" y="28" fontSize="9.5" fontWeight="800" fill="#047857" textAnchor="end">Erlös E = p·x</text>
        <circle cx="184" cy="91" r="4.8" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />
        <line x1="184" y1="91" x2="184" y2="168" stroke="#0284c7" strokeDasharray="3 3" />
        <text x="192" y="96" fontSize="9.5" fontWeight="800" fill="#0369a1">BEP (Gewinn = 0)</text>
        <text x="112" y="148" fontSize="8.5" fontWeight="800" fill="#be123c">Verlustzone</text>
        <text x="250" y="64" fontSize="8.5" fontWeight="800" fill="#047857">Gewinnzone</text>
        <line x1="48" y1="168" x2="342" y2="168" stroke="#0f172a" strokeWidth="2" />
        <line x1="48" y1="168" x2="48" y2="14" stroke="#0f172a" strokeWidth="2" />
        <text x="184" y="182" fontSize="9.5" fontWeight="800" fill="#0369a1" textAnchor="middle">x_BEP = K_fix / db</text>
        <text x="16" y="24" fontSize="9.5" fontWeight="800" fill="#0f172a">€</text>
      </svg>
    </Wrap>
  ),
};

// Alias wp-02-t3 and iuf-02-t3 if needed
WORKSHEET_SOLUTION_SVGS['iuf-02-t3'] = WORKSHEET_SOLUTION_SVGS['iuf-01-t2'];
