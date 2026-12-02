import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Pencil, Eraser, Undo2, Trash2, Eye, EyeOff, CheckCircle2, XCircle,
  AlertTriangle, Sparkles, ArrowRight, RotateCcw, Award
} from 'lucide-react';
import { WP_GRAPHS } from '../data/wpGraphs';

// Verified textbook-accurate SVG master overlays (all 9 WP graphs, including our 3 corrected ones!)
function MasterGraphSvg({ id, opacity = 1 }) {
  const wrap = (children, xLabel, yLabel) => (
    <svg viewBox="0 0 560 360" className="w-full h-full select-none pointer-events-none" style={{ opacity }}>
      <defs>
        <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#f59e0b" />
        </marker>
        <marker id="arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#f43f5e" />
        </marker>
        <marker id="arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#10b981" />
        </marker>
        <marker id="arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
        </marker>
      </defs>
      {/* Axes */}
      <line x1="65" y1="310" x2="520" y2="310" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="65" y1="310" x2="65" y2="28" stroke="#94a3b8" strokeWidth="2.2" />
      <polygon points="520,305 532,310 520,315" fill="#94a3b8" />
      <polygon points="60,30 65,18 70,30" fill="#94a3b8" />
      <text x="524" y="335" fill="#cbd5e1" fontSize="13" fontWeight="700" textAnchor="end">{xLabel}</text>
      <text x="74" y="34" fill="#cbd5e1" fontSize="13" fontWeight="700">{yLabel}</text>
      {children}
    </svg>
  );

  if (id === 'pigou-neg') {
    return wrap(
      <>
        {/* Demand */}
        <line x1="100" y1="60" x2="470" y2="290" stroke="#38bdf8" strokeWidth="3" />
        <text x="455" y="275" fill="#38bdf8" fontSize="13" fontWeight="700">N (priv. GN)</text>
        {/* Private GK */}
        <line x1="100" y1="285" x2="475" y2="120" stroke="#94a3b8" strokeWidth="2.8" />
        <text x="452" y="148" fill="#cbd5e1" fontSize="13" fontWeight="700">GK (Angebot)</text>
        {/* Social SGK */}
        <line x1="100" y1="215" x2="445" y2="63" stroke="#f43f5e" strokeWidth="3.2" />
        <text x="360" y="65" fill="#f43f5e" fontSize="13" fontWeight="700">SGK = GK + EGK</text>
        {/* Welfare loss triangle */}
        <polygon points="247,151 313,192 313,121" fill="#f43f5e" fillOpacity="0.28" />
        <text x="322" y="156" fill="#fda4af" fontSize="11.5" fontWeight="700">Wohlfahrtsverlust</text>
        {/* M */}
        <circle cx="313" cy="192" r="5" fill="#38bdf8" />
        <line x1="313" y1="192" x2="313" y2="310" stroke="#64748b" strokeDasharray="4 4" />
        <line x1="65" y1="192" x2="313" y2="192" stroke="#64748b" strokeDasharray="4 4" />
        <text x="313" y="328" fill="#38bdf8" fontSize="12" fontWeight="700" textAnchor="middle">x_M</text>
        <text x="58" y="196" fill="#38bdf8" fontSize="12" fontWeight="700" textAnchor="end">p_M</text>
        <text x="322" y="205" fill="#38bdf8" fontSize="13" fontWeight="800">M</text>
        {/* O */}
        <circle cx="247" cy="151" r="5.5" fill="#10b981" />
        <line x1="247" y1="151" x2="247" y2="310" stroke="#10b981" strokeDasharray="4 4" />
        <line x1="65" y1="151" x2="247" y2="151" stroke="#10b981" strokeDasharray="4 4" />
        <text x="247" y="328" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="middle">x*</text>
        <text x="58" y="155" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="end">p*</text>
        <text x="236" y="140" fill="#10b981" fontSize="13" fontWeight="800">O</text>
        {/* Pigou tax arrow */}
        <line x1="155" y1="258" x2="155" y2="196" stroke="#10b981" strokeWidth="2.8" markerEnd="url(#arr-emerald)" />
        <text x="163" y="232" fill="#10b981" fontSize="12" fontWeight="700">Pigou t = EGK</text>
      </>,
      'Menge x',
      'Preis p'
    );
  }

  if (id === 'pigou-pos') {
    return wrap(
      <>
        {/* Supply GK */}
        <line x1="100" y1="285" x2="465" y2="75" stroke="#94a3b8" strokeWidth="2.8" />
        <text x="458" y="96" fill="#cbd5e1" fontSize="13" fontWeight="700">Angebot (GK)</text>
        {/* Private GN */}
        <line x1="100" y1="115" x2="415" y2="295" stroke="#38bdf8" strokeWidth="2.8" />
        <text x="380" y="294" fill="#38bdf8" fontSize="13" fontWeight="700">GN privat</text>
        {/* Social SGN */}
        <line x1="135" y1="62" x2="485" y2="262" stroke="#10b981" strokeWidth="3.2" />
        <text x="375" y="185" fill="#10b981" fontSize="13" fontWeight="700">SGN = GN + EGN</text>
        {/* Corrected Welfare Loss Triangle (Underproduction!) */}
        <polygon points="248,200 310,164 248,127" fill="#f59e0b" fillOpacity="0.3" />
        <text x="155" y="160" fill="#fcd34d" fontSize="11.5" fontWeight="700">WV (Unterprod.)</text>
        {/* M */}
        <circle cx="248" cy="200" r="5" fill="#38bdf8" />
        <line x1="248" y1="200" x2="248" y2="310" stroke="#64748b" strokeDasharray="4 4" />
        <line x1="65" y1="200" x2="248" y2="200" stroke="#64748b" strokeDasharray="4 4" />
        <text x="248" y="328" fill="#38bdf8" fontSize="12" fontWeight="700" textAnchor="middle">x_M</text>
        <text x="58" y="204" fill="#38bdf8" fontSize="12" fontWeight="700" textAnchor="end">p_M</text>
        {/* O */}
        <circle cx="310" cy="164" r="5.5" fill="#10b981" />
        <line x1="310" y1="164" x2="310" y2="310" stroke="#10b981" strokeDasharray="4 4" />
        <line x1="65" y1="164" x2="310" y2="164" stroke="#10b981" strokeDasharray="4 4" />
        <text x="310" y="328" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="middle">x*</text>
        <text x="58" y="168" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="end">p*</text>
        <line x1="255" y1="296" x2="303" y2="296" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#arr-emerald)" />
        <text x="320" y="300" fill="#10b981" fontSize="11.5" fontWeight="700">Subvention s = EGN</text>
      </>,
      'Menge x',
      'Preis p'
    );
  }

  if (id === 'phillips') {
    // Exact Bezier points:
    // PK1: M 125 95 Q 230 235 465 280 -> at t=0.555: x=285, y=224 (Point A)
    //                                 -> at t=0.265: x=192, y=166 (Point B)
    // PK2 shifted UP by 58px: M 125 37 Q 230 177 465 222 -> at t=0.555: x=285, y=166 (Point C)!
    return wrap(
      <>
        {/* Long-run vertical PK */}
        <line x1="285" y1="38" x2="285" y2="310" stroke="#10b981" strokeWidth="3" strokeDasharray="6 4" />
        <text x="294" y="54" fill="#10b981" fontSize="13" fontWeight="700">langfr. PK (senkrecht)</text>
        <text x="285" y="328" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="middle">u* (nat. AL)</text>
        {/* PK1 */}
        <path d="M 125 95 Q 230 235 465 280" fill="none" stroke="#38bdf8" strokeWidth="3" />
        <text x="455" y="270" fill="#38bdf8" fontSize="13" fontWeight="700">PK₁ (kurzfr.)</text>
        {/* PK2 (exact +58px vertical shift of PK1) */}
        <path d="M 125 37 Q 230 177 465 222" fill="none" stroke="#f43f5e" strokeWidth="3" />
        <text x="455" y="212" fill="#f43f5e" fontSize="13" fontWeight="700">PK₂ (neu)</text>
        {/* A, B, C (pixel-exact on curves!) */}
        <circle cx="285" cy="224" r="5.5" fill="#38bdf8" />
        <text x="296" y="236" fill="#38bdf8" fontSize="14" fontWeight="800">A</text>
        <line x1="65" y1="224" x2="285" y2="224" stroke="#64748b" strokeDasharray="4 4" />
        <text x="58" y="228" fill="#cbd5e1" fontSize="12" textAnchor="end">π₀</text>

        <circle cx="192" cy="166" r="5.5" fill="#f59e0b" />
        <text x="174" y="164" fill="#f59e0b" fontSize="14" fontWeight="800">B</text>
        <line x1="192" y1="166" x2="192" y2="310" stroke="#f59e0b" strokeDasharray="4 4" />
        <line x1="65" y1="166" x2="285" y2="166" stroke="#f59e0b" strokeDasharray="4 4" />
        <text x="192" y="328" fill="#f59e0b" fontSize="12" fontWeight="700" textAnchor="middle">u₁</text>
        <text x="58" y="170" fill="#f59e0b" fontSize="12" fontWeight="700" textAnchor="end">π₁</text>

        <circle cx="285" cy="166" r="6" fill="#f43f5e" />
        <text x="296" y="160" fill="#f43f5e" fontSize="14" fontWeight="800">C</text>

        <line x1="274" y1="217" x2="203" y2="173" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arr-amber)" />
        <line x1="204" y1="166" x2="274" y2="166" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arr-rose)" />
      </>,
      'AL-Quote u (%)',
      'Inflation π (%)'
    );
  }

  if (id === 'am-keyn') {
    return wrap(
      <>
        {/* Na rising then vertical at Nmax */}
        <path d="M 85 305 Q 290 290 420 155 L 420 45" fill="none" stroke="#94a3b8" strokeWidth="3" />
        <text x="428" y="60" fill="#cbd5e1" fontSize="13" fontWeight="700">Nᵃ (Angebot)</text>
        <line x1="420" y1="155" x2="420" y2="310" stroke="#64748b" strokeDasharray="4 4" />
        <text x="420" y="328" fill="#94a3b8" fontSize="12" textAnchor="middle">Nᵐᵃˣ</text>
        {/* Nd active left part + vertical kink at N0UB + dashed right part */}
        <path d="M 100 58 Q 165 170 255 210" fill="none" stroke="#38bdf8" strokeWidth="3.2" />
        <line x1="255" y1="210" x2="255" y2="310" stroke="#38bdf8" strokeWidth="3.2" />
        <path d="M 255 210 Q 345 245 480 262" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="6 5" />
        <text x="468" y="252" fill="#38bdf8" fontSize="13" fontWeight="700">Nᵈ (gestr.: unwirksam)</text>
        {/* NVB intersection */}
        <circle cx="348" cy="238" r="5" fill="#10b981" />
        <line x1="348" y1="238" x2="348" y2="310" stroke="#10b981" strokeDasharray="4 4" />
        <text x="348" y="328" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="middle">Nᵛᴮ</text>
        <text x="255" y="328" fill="#38bdf8" fontSize="12" fontWeight="700" textAnchor="middle">N₀ᵁᴮ</text>
        {/* Further drop N1UB */}
        <line x1="185" y1="168" x2="185" y2="310" stroke="#f43f5e" strokeWidth="3" />
        <text x="185" y="328" fill="#f43f5e" fontSize="12" fontWeight="700" textAnchor="middle">N₁ᵁᴮ</text>
        <line x1="246" y1="275" x2="195" y2="275" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arr-rose)" />
        <text x="192" y="264" fill="#fda4af" fontSize="11">Nachfrage ↓</text>
      </>,
      'Beschäftigung N',
      'Reallohn w/p'
    );
  }

  if (id === 'islm-fiscal') {
    return wrap(
      <>
        <line x1="115" y1="275" x2="465" y2="65" stroke="#10b981" strokeWidth="3" />
        <text x="468" y="74" fill="#10b981" fontSize="13" fontWeight="700">LM</text>
        <line x1="115" y1="65" x2="405" y2="275" stroke="#38bdf8" strokeWidth="3" />
        <text x="392" y="286" fill="#38bdf8" fontSize="13" fontWeight="700">IS₀</text>
        <line x1="205" y1="65" x2="495" y2="275" stroke="#f59e0b" strokeWidth="3.2" />
        <text x="485" y="286" fill="#f59e0b" fontSize="13" fontWeight="700">IS₁ (G ↑)</text>
        {/* Shift arrow */}
        <line x1="190" y1="112" x2="262" y2="112" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arr-amber)" />
        {/* E0 (exact intersection of LM & IS0: x=273.6, y=179.8) */}
        <circle cx="274" cy="180" r="5" fill="#38bdf8" />
        <line x1="274" y1="180" x2="274" y2="310" stroke="#64748b" strokeDasharray="4 4" />
        <line x1="65" y1="180" x2="364" y2="180" stroke="#64748b" strokeDasharray="4 4" />
        <text x="274" y="328" fill="#38bdf8" fontSize="12" textAnchor="middle">Y₀</text>
        <text x="58" y="184" fill="#38bdf8" fontSize="12" textAnchor="end">i₀</text>
        {/* E1 (exact intersection of LM & IS1: x=322.8, y=150.3) */}
        <circle cx="323" cy="150" r="5.5" fill="#f59e0b" />
        <line x1="323" y1="150" x2="323" y2="310" stroke="#f59e0b" strokeDasharray="4 4" />
        <line x1="65" y1="150" x2="323" y2="150" stroke="#f59e0b" strokeDasharray="4 4" />
        <text x="323" y="328" fill="#f59e0b" fontSize="12" fontWeight="700" textAnchor="middle">Y₁</text>
        <text x="58" y="154" fill="#f59e0b" fontSize="12" fontWeight="700" textAnchor="end">i₁</text>
        {/* Y_EA & Crowding Out */}
        <circle cx="364" cy="180" r="4" fill="#94a3b8" />
        <line x1="364" y1="180" x2="364" y2="310" stroke="#94a3b8" strokeDasharray="3 3" />
        <text x="368" y="328" fill="#94a3b8" fontSize="11.5" textAnchor="middle">Y_EA</text>
        <line x1="362" y1="295" x2="330" y2="295" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#arr-rose)" />
        <text x="385" y="298" fill="#fda4af" fontSize="11.5" fontWeight="700">Crowding Out</text>
      </>,
      'Einkommen Y',
      'Zins i'
    );
  }

  if (id === 'islm-money') {
    return (
      <svg viewBox="0 0 560 360" className="w-full h-full select-none pointer-events-none" style={{ opacity }}>
        <defs>
          <marker id="arr-m-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#f43f5e" />
          </marker>
          <marker id="arr-m-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#10b981" />
          </marker>
        </defs>
        {/* Left: Money Market */}
        <line x1="45" y1="305" x2="255" y2="305" stroke="#94a3b8" strokeWidth="2" />
        <line x1="45" y1="305" x2="45" y2="40" stroke="#94a3b8" strokeWidth="2" />
        <text x="250" y="325" fill="#cbd5e1" fontSize="11.5" fontWeight="700" textAnchor="end">L, M/p</text>
        <text x="52" y="48" fill="#cbd5e1" fontSize="12" fontWeight="700">i</text>
        <line x1="125" y1="55" x2="125" y2="305" stroke="#94a3b8" strokeWidth="2.5" />
        <text x="125" y="320" fill="#94a3b8" fontSize="11" textAnchor="middle">M₀/p</text>
        <line x1="185" y1="55" x2="185" y2="305" stroke="#10b981" strokeWidth="2.8" />
        <text x="185" y="320" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle">M₁/p</text>
        <line x1="130" y1="80" x2="178" y2="80" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#arr-m-em)" />
        {/* L(Y0) */}
        <path d="M 75 75 Q 115 190 225 258" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="225" y="250" fill="#38bdf8" fontSize="11" fontWeight="700">L(Y₀)</text>
        {/* CORRECTED L(Y1) feedback shift! */}
        <path d="M 110 75 Q 150 175 245 228" fill="none" stroke="#f43f5e" strokeWidth="2.8" />
        <text x="242" y="218" fill="#f43f5e" fontSize="11" fontWeight="700">L(Y₁) ✓</text>
        {/* Points: i0=165, i_tmp=235, i1=198 */}
        <circle cx="125" cy="165" r="4.5" fill="#38bdf8" />
        <circle cx="185" cy="235" r="4" fill="#94a3b8" />
        <text x="192" y="246" fill="#94a3b8" fontSize="10">i_tmp</text>
        <circle cx="185" cy="198" r="5" fill="#f43f5e" />
        <line x1="45" y1="165" x2="395" y2="165" stroke="#64748b" strokeDasharray="3 3" />
        <line x1="45" y1="198" x2="435" y2="198" stroke="#f43f5e" strokeDasharray="4 3" />
        <text x="39" y="169" fill="#38bdf8" fontSize="11" textAnchor="end">i₀</text>
        <text x="39" y="202" fill="#f43f5e" fontSize="11" fontWeight="700" textAnchor="end">i₁</text>

        {/* Right: IS-LM */}
        <line x1="305" y1="305" x2="530" y2="305" stroke="#94a3b8" strokeWidth="2" />
        <line x1="305" y1="305" x2="305" y2="40" stroke="#94a3b8" strokeWidth="2" />
        <text x="526" y="325" fill="#cbd5e1" fontSize="11.5" fontWeight="700" textAnchor="end">Y</text>
        <text x="312" y="48" fill="#cbd5e1" fontSize="12" fontWeight="700">i</text>
        <line x1="330" y1="115" x2="505" y2="255" stroke="#38bdf8" strokeWidth="2.8" />
        <text x="498" y="270" fill="#38bdf8" fontSize="12" fontWeight="700">IS</text>
        <line x1="325" y1="245" x2="480" y2="85" stroke="#94a3b8" strokeWidth="2.5" />
        <text x="480" y="80" fill="#94a3b8" fontSize="11.5">LM₀</text>
        <line x1="365" y1="270" x2="520" y2="110" stroke="#10b981" strokeWidth="3" />
        <text x="515" y="104" fill="#10b981" fontSize="12" fontWeight="700">LM₁</text>
        <circle cx="395" cy="165" r="4.5" fill="#38bdf8" />
        <circle cx="435" cy="198" r="5" fill="#f43f5e" />
        <line x1="395" y1="165" x2="395" y2="305" stroke="#64748b" strokeDasharray="3 3" />
        <line x1="435" y1="198" x2="435" y2="305" stroke="#f43f5e" strokeDasharray="3 3" />
        <text x="395" y="322" fill="#38bdf8" fontSize="11" textAnchor="middle">Y₀</text>
        <text x="435" y="322" fill="#f43f5e" fontSize="11" fontWeight="700" textAnchor="middle">Y₁</text>
      </svg>
    );
  }

  if (id === 'traps') {
    return (
      <svg viewBox="0 0 560 360" className="w-full h-full select-none pointer-events-none" style={{ opacity }}>
        {/* Left: Liquiditätsfalle */}
        <text x="145" y="28" fill="#f59e0b" fontSize="12.5" fontWeight="800" textAnchor="middle">Liquiditätsfalle (LM flach)</text>
        <line x1="40" y1="305" x2="255" y2="305" stroke="#94a3b8" strokeWidth="2" />
        <line x1="40" y1="305" x2="40" y2="48" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 45 245 L 170 245 L 240 80" fill="none" stroke="#94a3b8" strokeWidth="2.8" />
        <path d="M 45 245 L 210 245 L 255 135" fill="none" stroke="#f43f5e" strokeWidth="2.6" strokeDasharray="5 3" />
        <text x="235" y="74" fill="#cbd5e1" fontSize="11">LM₀</text>
        <text x="252" y="130" fill="#f43f5e" fontSize="11">LM₁</text>
        <line x1="65" y1="125" x2="175" y2="290" stroke="#38bdf8" strokeWidth="2.8" />
        <text x="68" y="120" fill="#38bdf8" fontSize="11">IS₀</text>
        <line x1="115" y1="125" x2="225" y2="290" stroke="#10b981" strokeWidth="2.8" />
        <text x="118" y="120" fill="#10b981" fontSize="11">IS₁ (G↑)</text>
        <circle cx="145" cy="245" r="4.5" fill="#38bdf8" />
        <circle cx="195" cy="245" r="5" fill="#10b981" />
        <text x="145" y="324" fill="#38bdf8" fontSize="11" textAnchor="middle">Y₀</text>
        <text x="195" y="324" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle">Y₁</text>
        <text x="34" y="249" fill="#cbd5e1" fontSize="11" textAnchor="end">i₀</text>

        {/* Right: Investitionsfalle */}
        <text x="415" y="28" fill="#f59e0b" fontSize="12.5" fontWeight="800" textAnchor="middle">Investitionsfalle (IS senkrecht)</text>
        <line x1="305" y1="305" x2="530" y2="305" stroke="#94a3b8" strokeWidth="2" />
        <line x1="305" y1="305" x2="305" y2="48" stroke="#94a3b8" strokeWidth="2" />
        <line x1="390" y1="60" x2="390" y2="305" stroke="#38bdf8" strokeWidth="3" />
        <text x="383" y="72" fill="#38bdf8" fontSize="11" textAnchor="end">IS₀</text>
        <line x1="455" y1="60" x2="455" y2="305" stroke="#10b981" strokeWidth="3" />
        <text x="462" y="72" fill="#10b981" fontSize="11">IS₁</text>
        <line x1="320" y1="235" x2="510" y2="85" stroke="#94a3b8" strokeWidth="2.6" />
        <line x1="320" y1="285" x2="510" y2="135" stroke="#f43f5e" strokeWidth="2.6" strokeDasharray="5 3" />
        <circle cx="390" cy="180" r="4.5" fill="#38bdf8" />
        <circle cx="390" cy="230" r="4.5" fill="#f43f5e" />
        <circle cx="455" cy="128" r="5" fill="#10b981" />
        <text x="390" y="324" fill="#38bdf8" fontSize="11" textAnchor="middle">Y₀</text>
        <text x="455" y="324" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle">Y₁</text>
      </svg>
    );
  }

  if (id === 'asad') {
    return wrap(
      <>
        {/* Short-run curving AS becoming vertical at Y* */}
        <path d="M 105 280 Q 275 268 355 155 L 355 45" fill="none" stroke="#94a3b8" strokeWidth="3.2" />
        <text x="364" y="60" fill="#cbd5e1" fontSize="12.5" fontWeight="700">AS (langfr. senkrecht bei Y*)</text>
        <line x1="355" y1="155" x2="355" y2="310" stroke="#10b981" strokeDasharray="4 4" />
        <text x="355" y="328" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="middle">Y*</text>
        {/* AD0 */}
        <line x1="125" y1="90" x2="405" y2="295" stroke="#38bdf8" strokeWidth="3" />
        <text x="122" y="82" fill="#38bdf8" fontSize="13" fontWeight="700">AD₀</text>
        {/* AD1 */}
        <line x1="215" y1="75" x2="495" y2="280" stroke="#f59e0b" strokeWidth="3.2" />
        <text x="215" y="68" fill="#f59e0b" fontSize="13" fontWeight="700">AD₁ (G↑ / M↑)</text>
        <line x1="190" y1="130" x2="262" y2="130" stroke="#f59e0b" strokeWidth="2.4" markerEnd="url(#arr-amber)" />
        {/* Short run E0 (275,200) -> E2 (322,155) and Long run at Y* */}
        <circle cx="290" cy="211" r="5" fill="#38bdf8" />
        <line x1="290" y1="211" x2="290" y2="310" stroke="#64748b" strokeDasharray="3 3" />
        <line x1="65" y1="211" x2="290" y2="211" stroke="#64748b" strokeDasharray="3 3" />
        <text x="290" y="328" fill="#38bdf8" fontSize="11.5" textAnchor="middle">Y₀</text>
        <text x="58" y="215" fill="#38bdf8" fontSize="11.5" textAnchor="end">p₀</text>

        <circle cx="330" cy="160" r="5.5" fill="#f59e0b" />
        <line x1="330" y1="160" x2="330" y2="310" stroke="#f59e0b" strokeDasharray="3 3" />
        <line x1="65" y1="160" x2="330" y2="160" stroke="#f59e0b" strokeDasharray="3 3" />
        <text x="328" y="343" fill="#f59e0b" fontSize="11.5" fontWeight="700" textAnchor="middle">Y₂ (kurz)</text>
        <text x="58" y="164" fill="#f59e0b" fontSize="11.5" fontWeight="700" textAnchor="end">p₁</text>
      </>,
      'Einkommen Y',
      'Preisniveau p'
    );
  }

  // 9. EZB Korridor (CORRECTED kinked Supply at SRF + kinked Demand at EF + HRS!)
  return wrap(
    <>
      {/* SRF ceiling */}
      <line x1="65" y1="88" x2="510" y2="88" stroke="#f43f5e" strokeWidth="1.6" strokeDasharray="5 4" />
      <text x="58" y="92" fill="#f43f5e" fontSize="11.5" fontWeight="700" textAnchor="end">SRF</text>
      <text x="505" y="80" fill="#fda4af" fontSize="11" fontWeight="700" textAnchor="end">Obergrenze: HRS + 25 BP</text>
      {/* HRS middle reference */}
      <line x1="65" y1="175" x2="510" y2="175" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 4" />
      <text x="58" y="179" fill="#94a3b8" fontSize="11" textAnchor="end">HRS</text>
      {/* EF floor */}
      <line x1="65" y1="238" x2="510" y2="238" stroke="#10b981" strokeWidth="1.6" strokeDasharray="5 4" />
      <text x="58" y="242" fill="#10b981" fontSize="11.5" fontWeight="700" textAnchor="end">EF</text>
      <text x="505" y="256" fill="#6ee7b7" fontSize="11" fontWeight="700" textAnchor="end">Untergrenze: HRS − 15 BP</text>
      {/* KINKED Supply A: vertical up to SRF, then HORIZONTAL right! */}
      <path d="M 285 310 L 285 88 L 510 88" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
      <text x="295" y="112" fill="#f59e0b" fontSize="12.5" fontWeight="800">Angebot A (geknickt an SRF ✓)</text>
      {/* KINKED Demand N: downward sloping in corridor, then HORIZONTAL right at EF! */}
      <path d="M 165 88 L 365 238 L 510 238" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
      <text x="172" y="135" fill="#38bdf8" fontSize="12.5" fontWeight="800">Nachfrage N (geknickt an EF ✓)</text>
      {/* Equilibrium */}
      <circle cx="285" cy="178" r="5.5" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.5" />
      <text x="285" y="328" fill="#cbd5e1" fontSize="12" fontWeight="700" textAnchor="middle">ZBG*</text>
    </>,
    'Zentralbankgeld (ZBG)',
    'Tagesgeldsatz (€STR)'
  );
}

export default function GraphTrainer({ onAwardXp }) {
  const [graphIdx, setGraphIdx] = useState(0);
  const graph = WP_GRAPHS[graphIdx];

  // Canvas Drawing State
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef([]); // array of { color, width, pts: [{x,y}] }
  const currentStrokeRef = useRef(null);
  const [penColor, setPenColor] = useState('#38bdf8');
  const [penSize, setPenSize] = useState(3);
  const [isEraser, setIsEraser] = useState(false);
  const [showAxesHelp, setShowAxesHelp] = useState(true);
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState(0.75);
  const [checkedItems, setCheckedItems] = useState({});
  const [showRuddies, setShowRuddies] = useState(false);

  // Causal Chain Builder State
  const [pickedChain, setPickedChain] = useState([]);
  const [chainChecked, setChainChecked] = useState(null); // null | true | false

  const shuffledSteps = useMemo(() => {
    const arr = graph.chain.map((text, idx) => ({ text, idx }));
    // Deterministic shuffle per graph
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(((Math.sin((i + 1) * 733 + (graphIdx + 1) * 919) + 1) / 2) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [graphIdx]);

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Optional light grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 40; x < canvas.width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 40; y < canvas.height; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Optional blank axes helper
    if (showAxesHelp) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(65, 28);
      ctx.lineTo(65, 310);
      ctx.lineTo(520, 310);
      ctx.stroke();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
      ctx.font = 'bold 12px -apple-system, sans-serif';
      ctx.fillText('y-Achse ?', 72, 34);
      ctx.fillText('x-Achse ?', 465, 332);
    }

    // User strokes
    for (const s of strokesRef.current) {
      if (s.pts.length < 2) continue;
      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(s.pts[0].x, s.pts[0].y);
      for (let i = 1; i < s.pts.length; i++) {
        ctx.lineTo(s.pts[i].x, s.pts[i].y);
      }
      ctx.stroke();
    }
  };

  useEffect(() => {
    strokesRef.current = [];
    setShowOverlay(false);
    setCheckedItems({});
    setShowRuddies(false);
    setPickedChain([]);
    setChainChecked(null);
    redrawCanvas();
  }, [graphIdx]);

  useEffect(() => {
    redrawCanvas();
  }, [showAxesHelp]);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getCoords(e);
    const stroke = {
      color: isEraser ? '#0f172a' : penColor,
      width: isEraser ? 18 : penSize,
      pts: [pt],
    };
    currentStrokeRef.current = stroke;
    strokesRef.current.push(stroke);
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current || !currentStrokeRef.current) return;
    currentStrokeRef.current.pts.push(getCoords(e));
    redrawCanvas();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    currentStrokeRef.current = null;
  };

  const undo = () => {
    strokesRef.current.pop();
    redrawCanvas();
  };

  const clearCanvas = () => {
    strokesRef.current = [];
    redrawCanvas();
  };

  const pickStep = (stepObj) => {
    if (pickedChain.some((p) => p.idx === stepObj.idx)) return;
    const next = [...pickedChain, stepObj];
    setPickedChain(next);
    setChainChecked(null);
    if (next.length === graph.chain.length) {
      const ok = next.every((item, pos) => item.idx === pos);
      setChainChecked(ok);
      if (ok && onAwardXp) onAwardXp(25);
    }
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
            <Pencil className="w-4 h-4" /> Wirtschaftspolitik · Prof. Ruddies Zeichen-Studio
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            Grafiken selbst zeichnen &amp; Wirkungsketten trainieren
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Zeichne blind auf dem Zeichenbrett, blende danach den 100 % lehrbuch-korrigierten Muster-Graphen direkt als Overlay darüber und setze die Wirkungskette zusammen!
          </p>
        </div>
      </div>

      {/* Graph Picker Pills */}
      <div className="flex flex-wrap gap-1.5">
        {WP_GRAPHS.map((g, i) => (
          <button
            key={g.id}
            onClick={() => setGraphIdx(i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
              i === graphIdx
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow'
                : g.auditStatus === 'fixed'
                ? 'bg-rose-500/10 text-rose-200 border-rose-500/30 hover:border-rose-400'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            {g.short}
          </button>
        ))}
      </div>

      {/* Provocative Ruddies Exam Statement */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/30 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-amber-300">
            📰 Typische Ruddies-Aussage ({graph.chapter})
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
              graph.auditStatus === 'fixed'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
            }`}
          >
            {graph.auditStatus === 'fixed' ? '⚠️ Gegen Lehrbuch korrigiert!' : '✓ Lehrbuch-geprüft'}
          </span>
        </div>
        <div className="text-base sm:text-lg font-extrabold text-white">{graph.statement}</div>
        <div className="text-xs text-slate-300">
          <strong>Aufgabe:</strong> Zeichne zuerst das Modell <em>{graph.title}</em> ohne Vorlage und baue rechts die Wirkungskette zusammen!
        </div>
      </div>

      {/* Audit Note Banner */}
      <div
        className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
          graph.auditStatus === 'fixed'
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
            : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
        }`}
      >
        {graph.auditStatus === 'fixed' ? (
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
        ) : (
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
        )}
        <div>
          <strong>Fakten-Check (gegen Mussel/Pätzold, Blanchard &amp; Görgens/Ruckriegel/Seitz): </strong>
          {graph.auditNote}
        </div>
      </div>

      {/* Main Split: Drawing Canvas (Left) + Causal Chain & Checklist (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT: Interactive Drawing Board */}
        <div className="lg:col-span-7 space-y-3">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-1.5">
              {[
                ['#e2e8f0', 'Achsen'],
                ['#38bdf8', 'Ausgang'],
                ['#f59e0b', 'Shift'],
                ['#f43f5e', 'Falle/WV'],
                ['#10b981', 'Optimum'],
              ].map(([col, title]) => (
                <button
                  key={col}
                  title={title}
                  onClick={() => { setPenColor(col); setIsEraser(false); }}
                  className={`w-7 h-7 rounded-full cursor-pointer border-2 transition ${
                    !isEraser && penColor === col ? 'border-white scale-110' : 'border-slate-700'
                  }`}
                  style={{ backgroundColor: col }}
                />
              ))}
              <button
                onClick={() => setIsEraser(!isEraser)}
                className={`p-1.5 rounded-lg cursor-pointer ml-1 ${
                  isEraser ? 'bg-white text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
                title="Radierer"
              >
                <Eraser className="w-4 h-4" />
              </button>
              <button onClick={undo} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer" title="Rückgängig">
                <Undo2 className="w-4 h-4" />
              </button>
              <button onClick={clearCanvas} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer" title="Alles löschen">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => setShowAxesHelp(!showAxesHelp)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
                  showAxesHelp ? 'bg-slate-800 text-slate-200' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                {showAxesHelp ? 'Achsen-Hilfe: AN' : 'Blind-Blatt'}
              </button>
              <button
                onClick={() => setShowOverlay(!showOverlay)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold cursor-pointer transition ${
                  showOverlay ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                }`}
              >
                {showOverlay ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showOverlay ? 'Muster ausblenden' : 'Muster-Overlay prüfen'}
              </button>
            </div>
          </div>

          {/* Canvas + Transparent Master Overlay Stack */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-[560/360] touch-none shadow-inner">
            <canvas
              ref={canvasRef}
              width={560}
              height={360}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full h-full cursor-crosshair block"
            />
            {showOverlay && (
              <div className="absolute inset-0 pointer-events-none">
                <MasterGraphSvg id={graph.id} opacity={overlayOpacity} />
              </div>
            )}
          </div>

          {showOverlay && (
            <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <span className="text-emerald-300 font-semibold">Overlay-Deckkraft (Vergleiche mit deiner Zeichnung!):</span>
              <input
                type="range"
                min="0.2"
                max="1"
                step="0.05"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(+e.target.value)}
                className="w-36 accent-emerald-500"
              />
            </div>
          )}

          {/* Self-Check Checklist */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-400">
                Zeichen-Checkliste (hake nach dem Overlay ab!)
              </span>
              <span className="font-mono font-bold text-emerald-400">
                {checkedCount}/{graph.checklist.length} Punkte
              </span>
            </div>
            <div className="space-y-1.5">
              {graph.checklist.map((item, i) => (
                <label key={i} className="flex items-start gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!checkedItems[i]}
                    onChange={(e) => {
                      const next = { ...checkedItems, [i]: e.target.checked };
                      setCheckedItems(next);
                      if (
                        e.target.checked &&
                        Object.values(next).filter(Boolean).length === graph.checklist.length &&
                        onAwardXp
                      ) {
                        onAwardXp(30);
                      }
                    }}
                    className="mt-0.5 accent-emerald-500"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Causal Chain Builder + Ruddies 5-Step Solution */}
        <div className="lg:col-span-5 space-y-4">
          {/* Interactive Causal Chain Puzzle */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                🔗 Wirkungskette in richtiger Reihenfolge klicken
              </div>
              <button
                onClick={() => { setPickedChain([]); setChainChecked(null); }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            {/* Assembled chain slots */}
            <div className="space-y-1.5 min-h-[120px] p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              {pickedChain.length === 0 ? (
                <div className="text-xs text-slate-500 text-center py-8">
                  Klicke unten den 1. Schritt der Wirkungskette an…
                </div>
              ) : (
                pickedChain.map((item, pos) => {
                  const ok = chainChecked === null ? null : item.idx === pos;
                  return (
                    <div
                      key={item.idx}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 border ${
                        ok === true
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                          : ok === false
                          ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                          : 'bg-slate-900 border-slate-700 text-slate-200'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-mono shrink-0">
                        {pos + 1}
                      </span>
                      <span>{item.text}</span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Feedback */}
            {chainChecked === true && (
              <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300 font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Perfekte Wirkungskette! (+25 XP)
              </div>
            )}
            {chainChecked === false && (
              <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-rose-400" /> Noch nicht ganz in der richtigen Reihenfolge – probier’s nochmal!
                </div>
              </div>
            )}

            {/* Available scrambled step chips */}
            <div className="space-y-1.5">
              {shuffledSteps.map((s) => {
                const used = pickedChain.some((p) => p.idx === s.idx);
                return (
                  <button
                    key={s.idx}
                    disabled={used}
                    onClick={() => pickStep(s)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs border transition cursor-pointer ${
                      used
                        ? 'bg-slate-950/30 border-slate-800/40 text-slate-600 line-through'
                        : 'bg-slate-950 border-slate-700 text-slate-200 hover:border-indigo-400 hover:bg-slate-800/80'
                    }`}
                  >
                    + {s.text}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ruddies 5-Step Model Answer */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
            <button
              onClick={() => setShowRuddies(!showRuddies)}
              className="w-full flex items-center justify-between text-xs font-bold text-amber-300 cursor-pointer"
            >
              <span>📝 Ruddies 5-Schritt-Musterantwort anzeigen</span>
              <span>{showRuddies ? '▲' : '▼'}</span>
            </button>
            {showRuddies && (
              <p className="text-xs text-slate-200 leading-relaxed pt-1 border-t border-slate-800">
                {graph.ruddiesAnswer}
              </p>
            )}
          </div>

          {/* Next Graph Button */}
          <button
            onClick={() => setGraphIdx((graphIdx + 1) % WP_GRAPHS.length)}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            Nächsten WP-Graphen zeichnen ({WP_GRAPHS[(graphIdx + 1) % WP_GRAPHS.length].short}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
