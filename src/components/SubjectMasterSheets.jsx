import React, { useMemo, useState } from 'react';
import {
  Layers, CheckCircle2, Circle, FileText, Maximize2, X, Printer,
  BookOpen, AlertTriangle, Lightbulb, ChevronLeft, ChevronRight
} from 'lucide-react';
import { SUBJECTS } from '../data';
import IufModelsSheet from './IufModelsSheet';
import { ProgressBar, useProgressList } from '../utils/progressStore';

/**
 * Eigene Fach-Masterblätter für JEDES der 5 Fächer (WP, IUF, PRM, CC [EN], UPS):
 *  - IUF nutzt das voll ausgebaute 22-Modelle-Masterblatt mit Original-Folien.
 *  - WP, PRM, CC und UPS bekommen jeweils ihr eigenes, komplettes Fach-Masterblatt
 *    direkt aus allen Lektionen + Original-Vorlesungsfolien + dauerhaft gespeicherter Progress-Bar!
 */

const SUBJECT_MASTER_CARDS = {
  wp: [
    { id: 'wp-m1', badge: 'WP · Kap. 1', title: 'Negative Externalität & Pigou-Steuer', slide: 'master-slides/wp-pigou.jpg', slideLabel: 'Kap. 1 · Externalitäten', core: 'EGK > 0 ⇒ GK < SGK (= GK + EGK) ⇒ Markt produziert zu viel (x_M > x*) & zu billig (p_M < p*). Pigou-Steuer t* = EGK(x*) hebt Angebot auf SGK ⇒ p ↑, x ↓ ⇒ Optimum E*.', example: 'GN = 100 − x, GK = 20 + x, EGK = 20 ⇒ x_M = 40, x* = 30, t* = 20 €, T = 600 €, WLV = 100 €.', trap: 'Coase-Theorem gilt nur bei 0 Transaktionskosten. Zertifikatehandel (EU-ETS) fixiert die Menge x*, Markt bildet den Preis!' },
    { id: 'wp-m2', badge: 'WP · Kap. 1', title: 'Positive Externalität, Öffentliche Güter & Asym. Info', slide: 'master-slides/wp-pigou-pos.jpg', slideLabel: 'Kap. 1 · Marktversagen', core: 'EGN > 0 ⇒ SGN = GN + EGN ⇒ Unterversorgung (x_M < x*) ⇒ Pigou-Subvention s = EGN schiebt NACHFRAGE hoch! Öffentliche Güter: nicht ausschließbar & nicht rival (Trittbrettfahrer). Asym. Info: Adverse Selection (vor Vertrag) vs. Moral Hazard (nach Vertrag).', example: 'Impfung (Herdenschutz), Bildung · Gebrauchtwagen (Akerlof) → TÜV/Garantie · Versicherung → Selbstbeteiligung.', trap: 'EGN schwer messbar → Gefahr von Mitnahmeeffekten & Staatsversagen (KNA prüfen!).' },
    { id: 'wp-m3', badge: 'WP · Kap. 1–2', title: 'Phillips-Kurve (Ursprünglich · Modifiziert · Kurz-/Langfristig)', slide: 'master-slides/wp-phillips.jpg', slideLabel: 'Kap. 1–2 · Phillips-Kurve', core: '1958: u ↔ Lohnwachstum. 1960: u ↔ Inflation π. Friedman/Phelps: Kurzfristig (A→B auf PK₁) senkt überraschende Inflation (π > πᵉ) den Reallohn w/p ↓ → u ↓. Langfristig (B→C) ziehen Löhne nach (PK₁→PK₂) → senkrecht bei u* (NAIRU)!', example: 'Staatsausgaben senken u nur kurzfristig; langfristig bleibt nur höhere Inflation.', trap: 'Bei Stagflation (Angebotsschock) verschiebt sich PK nach rechts oben → π ↑ UND u ↑!' },
    { id: 'wp-m4', badge: 'WP · Kap. 2', title: 'Neoklassik (3 Märkte, Say) vs. Keynesianismus (Knick)', slide: 'master-slides/wp-neoklassik-gleichgewicht.jpg', slideLabel: 'Kap. 2 · Konzeptionen', core: 'Neoklassik: Flexible Löhne & Zinsen ⇒ Vollbeschäftigung N*, BIP Y*, Kapitalmarkt S = I (Say’sches Theorem: kein eigener Gütermarkt nötig!), Geld neutral (M·V = P·Y*). Keynes: Starre Löhne + Nachfragemangel ⇒ Nᵈ knickt ab ⇒ Lohnsenkung verschärft Rezession!', example: 'Kurzfristig eher Keynes (antizyklisch G ↑), langfristig eher Neoklassik (Selbstheilung).', trap: 'Im keynesianischen Arbeitsmarkt senken niedrigere Löhne die Kaufkraft → noch mehr Arbeitslosigkeit!' },
    { id: 'wp-m5', badge: 'WP · Kap. 2', title: '45°-Linie, Multiplikator, Haavelmo & IS-LM + Fallen', slide: 'master-slides/wp-islm.jpg', slideLabel: 'Kap. 2 · IS-LM & Fallen', core: 'Multiplikator = 1/(1−c); Haavelmo (ΔG=ΔT) ⇒ ΔY = ΔG. IS = Staat (G↑ ⇒ IS rechts ⇒ Y↑, i↑ ⇒ Crowding-Out). LM = Money (M↑ ⇒ LM rechts ⇒ i↓, I↑, Y↑). Liquiditätsfalle (LM flach) & Investitionsfalle (IS senkrecht): Geldpolitik 0 %, Fiskalpolitik 100 %!', example: 'Bei c = 0,8: Multiplikator = 5 (10 Mrd. € G → +50 Mrd. € BIP im einfachen 45°-Modell).', trap: 'Klassischer Bereich (senkrechte LM): 100 % Crowding-Out bei Fiskalpolitik!' },
    { id: 'wp-m6', badge: 'WP · Kap. 2', title: 'AS-AD-Modell, AD-Herleitung & Stagflation', slide: 'master-slides/wp-asad.jpg', slideLabel: 'Kap. 2 · AS-AD', core: 'P ↑ ⇒ M/P ↓ ⇒ LM links ⇒ i ↑ ⇒ I ↓ ⇒ Y ↓ ⇒ AD-Kurve fällt. Angebotsschock (Energie/Löhne ↑) schiebt AS nach links oben ⇒ P ↑ UND Y ↓ (Stagflation → EZB-Dilemma!).', example: 'Energiekrise 2022: Gas/Strom teurer → Inflation & Stagnation zugleich.', trap: 'Mikro (Pigou) = 1 Markt (p, x) · Makro (AS-AD) = gesamte Volkswirtschaft (P, Y)!' },
    { id: 'wp-m7', badge: 'WP · Kap. 3', title: 'EZB-Zinskorridor, Geldschöpfung & WP-Formeln', slide: 'master-slides/wp-ezb-korridor.jpg', slideLabel: 'Kap. 3 · Geld- & Finanzpolitik', core: 'Zinskorridor: EF (HRS − 15 BP ab 09/2024) ≤ €STR ≤ SRF (HRS + 25 BP). Aktive Giralgeldschöpfung (Kredit → M1 ↑) vs. Passiv (Bareinzahlung). m = 1 / [c + r·(1−c)]. Realwert = Nom / (1+π)^t. Schuldenbremse: 0,35 % strukturell (+ Reform 2025: Verteidigung >1 % & 500 Mrd. €).', example: 'Strukturelle AL (Mismatch) ≠ konjunkturelle AL: Konjunkturpaket löst keinen Mismatch!', trap: 'Abh. AL-Quote = AL/(E_abh+AL) ist immer höher als ALQ aller Erwerbspersonen!' },
  ],
  prm: [
    { id: 'prm-m1', badge: 'PRM · Topic 01–03', title: 'Projektmerkmale, Magisches Dreieck, WBS & RACI', slide: 'lesson-slides/prm-1-1.jpg', slideLabel: 'Topic 01–03 · Grundlagen', core: 'Projekt = einmalig, zielgerichtet, befristet, begrenzte Ressourcen. Magisches Dreieck: Zeit · Kosten · Leistung/Qualität. WBS (PSP) zerlegt den Scope vollständig. RACI: Responsible · Accountable (genau 1×!) · Consulted · Informed.', example: 'Risiko = Eintrittswahrscheinlichkeit × Schaden → Vermeiden, Vermindern, Übertragen, Akzeptieren.', trap: 'In einer RACI-Zeile darf es IMMER genau EIN „A“ (Accountable) geben!' },
    { id: 'prm-m2', badge: 'PRM · Topic 03', title: 'Stacey-Matrix: Klassisch (Wasserfall) vs. Agil (Scrum)', slide: 'master-slides/prm-stacey-agile.jpg', slideLabel: 'Topic 03 · Stacey-Matrix', core: '2 Achsen: Einigkeit über WAS (Agreement) × Sicherheit über WIE (Certainty). Simple (nah/nah) → Wasserfall. Complicated → Experten/Hybrid. Complex (fern/fern) → Agil/Scrum. Anarchy → erst Chaos stoppen!', example: 'Standard-Hausbau = Simple (Wasserfall) · Neue KI-App = Complex (Scrum).', trap: 'Nie blind Scrum auf Simple oder Wasserfall auf Complex anwenden!' },
    { id: 'prm-m3', badge: 'PRM · Topic 04 & Mock #2', title: 'Scrum Guide 2020, 3 Cs, Velocity & Kanban WIP-Limits', slide: 'lesson-slides/prm-3-1.jpg', slideLabel: 'Topic 04c · Scrum & Velocity', core: '3 Rollen: PO (Wert, Backlog, einziger Sprint-Abbruch!) · Developers (Wie viel im Sprint & Daily) · Scrum Master (Coach, Impediments). 3 Artefakte: Product Backlog, Sprint Backlog, Increment. 3 Cs: Card (User Story mit „so that“) · Conversation · Confirmation (testbare Acceptance Criteria!).', example: 'Story Points (Fibonacci) messen relativen Aufwand; Kanban WIP-Limits stoppen Multitasking.', trap: 'Mock #2 Falle: Burndown Chart ist KEIN offizielles Scrum-Artefakt! Und rechts auf der Story-Card stehen Acceptance Criteria, NICHT „so that“!' },
    { id: 'prm-m4', badge: 'PRM · Modul 05', title: 'Earned Value Management (EVM) & Netzplan', slide: 'master-slides/prm-evm.jpg', slideLabel: 'vhb Modul 05 · EVM', core: 'EV steht IMMER vorn! CV = EV − AC · SV = EV − PV · CPI = EV/AC · SPI = EV/PV · EAC = BAC/CPI. Wert < 0 bzw. < 1 = Problem (zu teuer / im Verzug)! Netzplan: GP = SAZ − FAZ; kritischer Pfad hat GP = 0.', example: 'BAC 100k, EV 40k, AC 50k ⇒ CPI = 0,80 ⇒ EAC = 100k / 0,80 = 125k € Endkosten!', trap: 'Niemals AC − EV rechnen! Vorwärtsrechnung = Maximum, Rückwärtsrechnung = Minimum.' },
    { id: 'prm-m5', badge: 'PRM · Topic 06–08', title: 'NPV (Kapitalwert), ADKAR, Lewin, OKR, MTA & DoI', slide: 'master-slides/prm-adkar-okr-burndown.jpg', slideLabel: 'Topic 06–08 · Change & Steuerung', core: 'NPV = −I₀ + Σ CF_t/(1+i)^t (I₀ in t=0 nicht abzinsen!). ADKAR (Individuum) vs. Lewin (Organisation: Unfreeze-Change-Refreeze). OKR: Objective (ohne Zahl) + Key Results (mit Zahl, 70 % = Erfolg). MTA steigend = Verzug. DoI 4 = umgesetzt, 5 = wirtschaftl. Wirkung.', example: 'ADKAR A=4, D=2, K=2, A=3, R=1 ⇒ Barrier Point ist DESIRE (2), der ERSTE Wert ≤ 3 von links!', trap: 'Beim ADKAR Barrier Point niemals den kleinsten Balken weiter rechts wählen!' },
    { id: 'prm-m6', badge: 'PRM · Topic 13–14', title: 'Matheson-Portfolio & Design Thinking (Prof. Chow)', slide: 'master-slides/prm-portfolio-dt.jpg', slideLabel: 'Topic 14 · Design Thinking 03.12.', core: 'Matheson: Pearls (gewinnen), Oysters (Wetten), Bread & Butter, White Elephants (stoppen!). DT: iterativ in 5 Modi (Empathize → Define POV ohne Lösung → Ideate → Prototype → Test) + 5 HP D-School Pillars + Abduktion („Logic of what might be“).', example: 'Reinecke (2016): Market Research = Business POV / große Zahlen vs. DT = End-User POV / kleine tiefe Insights.', trap: 'Nur Abduktion erschafft wirklich neue Ideen (Deduktion testet, Induktion verallgemeinert).' },
  ],
  cc: [
    { id: 'cc-m1', badge: 'CC · Ch. 1–2 (EN)', title: 'Corporate Identity → Image → Reputation (Cornelissen)', slide: 'master-slides/cc-identity-carroll-culpability.jpg', slideLabel: 'CC Script · Identity & CSR', core: 'Identity = internal self-presentation (behavior, communication, symbolism — controlled by firm). Image = immediate snapshot in stakeholders’ minds. Reputation = long-term collective value judgement across stakeholders (influenceable, NEVER 100 % controllable!).', example: 'Strong alignment between what a firm says, does, and delivers builds lasting trust.', trap: 'Do not confuse Image (short-term snapshot) with Reputation (long-term collective judgement)!' },
    { id: 'cc-m2', badge: 'CC · Ch. 3 (EN)', title: 'Stakeholder Salience Model (Mitchell, Agle & Wood)', slide: 'master-slides/cc-salience-venn.jpg', slideLabel: 'CC Script · Salience Venn', core: '3 Attributes: Power · Legitimacy · Urgency. 1 attr = Latent (Dormant/Discretionary/Demanding) · 2 attr = Expectant (Dominant P+L / Dangerous P+U / Dependent L+U) · 3 attr = Definitive (highest priority, immediate action!).', example: 'Dynamism: Local residents start Dependent (L+U) → media reports protest → gain Power → jump straight into Definitive!', trap: 'Stakeholder salience is dynamic, never static — always check media amplification!' },
    { id: 'cc-m3', badge: 'CC · Ch. 5–6 (EN)', title: 'CSR Pyramid (Carroll), 5 Approaches & Greenhushing', slide: 'lesson-slides/cc-2-1.jpg', slideLabel: 'CC Script · CSR & ESG', core: 'Carroll Pyramid (bottom → top): Economic (required) → Legal (required) → Ethical (expected) → Philanthropic (desired). 5 Approaches: Defensive, Charitable, Promotional (Greenwashing!) sit in CC only; Strategic & Transformational span the whole business.', example: 'Greenhushing (Hawkins & Cooper, HBR 2025): 85 % keep/expand ESG, only 16 % state it publicly to avoid backlash.', trap: 'Promotional CSR risks Greenwashing accusations; Greenhushing erodes transparency & trust.' },
    { id: 'cc-m4', badge: 'CC · Ch. 7–8 (EN)', title: 'Issues vs. Crisis, Culpability & Mis-/Disinformation', slide: 'master-slides/cc-crisis-csr-culture.jpg', slideLabel: 'CC Script · Crisis & Culture', core: 'Issues Mgmt = proactive early detection (Latent → Active → Intense) · Crisis Mgmt = reactive emergency. High Culpability → Bridging (apologize, compensate, fix). Not Culpable → 4 Slide-44 options (denial with facts, excuse, provable scapegoating, sympathy/help).', example: 'Misinformation = unintentional falsehood vs. Disinformation = deliberate deception (divider: INTENT!).', trap: 'Defenses against disinformation (social listening, direct comms) must sit in SENIOR management!' },
    { id: 'cc-m5', badge: 'CC · Ch. 9–10 (EN)', title: 'PESO Media, Internal (M-E-F-A-K), IR, Public Affairs & Evaluation', slide: 'lesson-slides/cc-5-1.jpg', slideLabel: 'CC Script · Media & Culture', core: 'PESO: Paid · Earned (highest credibility) · Shared · Owned. Agenda Setting (what to think ABOUT) vs. Framing (HOW to interpret). M-E-F-A-K employee goals. Culture A ↔ B includes corporate, departmental & generational cultures. Evaluation: Output → Outtake → Outcome.', example: 'Ad-hoc disclosure in Investor Relations requires simultaneous publication to all market participants.', trap: 'Never confuse media clippings (Output) with real reputation/behavior change (Outcome)!' },
    { id: 'cc-m6', badge: 'CC · NEW 17.11. (EN)', title: 'How AI Transforms the Classic Communication Model', slide: 'lesson-slides/cc-1-3.jpg', slideLabel: 'NEW Slide · AI in Comm Model (17.11.2026)', core: '5 AI Shifts: (1) Sender & AI as Co-Producer (prompt → AI encodes/translates), (2) Channel & Algorithmic Control (algorithms amplify/hide), (3) Receiver & AI as Co-Receiver (summaries/prioritization), (4) New Noise (hallucinations, deepfakes, bot comments), (5) AI as Autonomous Actor (chatbots, news tickers).', example: 'Readers often see only an AI-generated summary instead of the original corporate message.', trap: 'The channel is NO LONGER neutral — algorithmic control & AI noise distort encoding, decoding and feedback!' },
  ],
  ups: [
    { id: 'ups-m1', badge: 'UPS · LU 1 & NEU', title: 'Bilanzgleichung, 5 Vorgänge & 4 Rechengrößen (Kopiererhersteller)', slide: 'lesson-slides/ups-1-3.jpg', slideLabel: 'LU 1 & Übung RW (NEU 14.12.)', core: 'Aktiva (AV + UV) = Passiva (EK + FK). 4 Rechengrößen: Auszahlung (Fi-Li) · Ausgabe (Bilanz) · Aufwand (GuV) · Kosten (KLR). Kopiererhersteller (70T × 400 € = 28 Mio.): Auszahlung Okt 14 + Nov 14 · Ausgabe Okt 28 · Aufwand & Kosten Nov 8 / Dez 12 / Jan 8!', example: 'Prüfung: Fr, 29.01.2027, 13:30 Uhr, Raum S051 · 60 Min. / 60 P. · NUR nicht-programmierbarer TR (KEIN Handbuch!).', trap: 'SEED, Werbevideo & Hauptversammlung sind NICHT prüfungsrelevant; PÜ steht immer im EK (Passivseite)!' },
    { id: 'ups-m2', badge: 'UPS · LU 2–3', title: 'GKV vs. UKV, Ø-Lagerbewertung & HK/HKU-Mengenregel', slide: 'lesson-slides/ups-2-1.jpg', slideLabel: 'LU 2–3 · GKV/UKV & Kosten', core: 'GKV (Produktion: + Bestandserhöhung) = UKV (Absatz: HKU = HK − Bestandserhöhung) = Σ DB V → immer identisches Betriebsergebnis! Gewichteter Ø-Satz = (W_AB + W_Zug) ÷ (M_AB + M_Zug).', example: 'Nenner-Regel: HK ÷ PRODUZIERTE Stück · HKU, Selbstkosten & DB ÷ ABGESETZTE Stück!', trap: 'Im UKV die Bestandsveränderung NIEMALS nochmal extra abziehen (Doppelzählung)!' },
    { id: 'ups-m3', badge: 'UPS · LU 5', title: 'Break-Even-Point, PUG & Mehrstufige DB-Rechnung (DB I–V)', slide: 'master-slides/ups-bep.jpg', slideLabel: 'LU 5 · Deckungsbeitrag', core: 'Stück-DB: db = p − kv. Break-Even: x_BEP = Kf ÷ db. Kurzfr. Preisuntergrenze PUG = kv (bei freier Kapazität lohnt jeder Auftrag mit p > kv; beim Großabnehmer 0 € Transport!). Treppe: DB I (−var) → II (−Erzeugnisfix) → III (−Werbung) → IV (−F&E) → Σ DB V = BE!', example: 'Kf = 10 Mio. €, p = 3.000 €, kv = 2.000 € ⇒ db = 1.000 € ⇒ x_BEP = 10.000 Stück.', trap: 'Fällt der Preis unter kv, macht jedes verkaufte Stück direkten Verlust!' },
    { id: 'ups-m4', badge: 'UPS · LU 6', title: 'Indirekter Cash-Flow, Free CF & Mindestkasse', slide: 'master-slides/ups-gkv-cashflow-schema.jpg', slideLabel: 'LU 6 · Cash-Flow', core: 'Start beim PÜ: + AfA (unbar), − Zuschreibung, − Anstieg Vorräte/Forderungen (bindet Geld), + Anstieg Verbindlichkeiten/Rückstellungen. Block A (Operativ) + B (Investition) = Free CF (vor Dividenden/Krediten!). A+B+C = Δ Kasse.', example: 'Desinvestition bringt genau 20 % vom Restbuchwert (RBW) in die Kasse (80 % = unbarer Buchverlust).', trap: 'Sinkt die Kasse unter 0,10 MEUR, zieht TOPSIM automatisch teuren Überziehungskredit!' },
    { id: 'ups-m5', badge: 'UPS · Spielbetrieb', title: 'Teamrollen (Belbin), Tuckman, TOPSIM-Hebel & Aufgabe P1', slide: 'lesson-slides/ups-6-1.jpg', slideLabel: 'Prof. Jaritz · Teamrollen & P1', core: 'Belbin: 9 Rollen in 3 Gruppen (Handlungs-, Kommunikations-, Wissensorientiert) → ausgewogene Mischung! Tuckman: Forming → Storming → Norming → Performing → Adjourning. F&E wirkt zeitverzögert. Aufgabe P1 Video: 60 s (±10 %), max. 2 USPs, B2B.', example: 'Über 10 % Plenum-Votings in Aufgabe P1 bringen den Bekanntheits-Bonus in Markt 1!', trap: 'Verstoß gegen Zeit-/USP-Limit bei Aufgabe P1 gibt −0,5 Malus!' },
  ],
};

export default function SubjectMasterSheets({ initialSubject = 'wp' }) {
  const [subject, setSubject] = useState(initialSubject); // wp | iuf | prm | cc | ups
  const [focusMode, setFocusMode] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);
  const [zoomCard, setZoomCard] = useState(null);

  const { ids: doneIds, toggle } = useProgressList(`subject_master_${subject}`);
  const cards = SUBJECT_MASTER_CARDS[subject] || [];
  const subObj = SUBJECTS.find((s) => s.id === subject) || SUBJECTS[0];
  const safeIdx = Math.min(focusIdx, Math.max(0, cards.length - 1));
  const rendered = focusMode ? [cards[safeIdx]].filter(Boolean) : cards;

  const doneCount = useMemo(
    () => cards.filter((c) => doneIds.includes(c.id)).length,
    [cards, doneIds]
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* 5-Subject Top Selector */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#131c31] to-[#111827] border border-sky-400/25 p-5 shadow-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-1.5">
              <Layers className="w-3.5 h-3.5" /> 5 Eigene Fach-Masterblätter · Mit Original-Folien &amp; Fortschritt
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Masterblatt: {subObj?.name || subject.toUpperCase()}
            </h1>
          </div>
          {subject !== 'iuf' && (
            <div className="print:hidden flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFocusMode((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-extrabold text-slate-200 cursor-pointer"
              >
                {focusMode ? `Alle ${cards.length} Karten zeigen` : 'Ruhig: 1 Karte auf einmal'}
              </button>
              <button
                type="button"
                onClick={() => { setFocusMode(false); setTimeout(() => window.print(), 100); }}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> DIN-A4 / PDF
              </button>
            </div>
          )}
        </div>

        {/* 5 Subject Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
          {[
            { id: 'wp', label: 'WP · Wirtschaftspolitik (7)' },
            { id: 'iuf', label: 'IUF · 22 Modelle (Leffers & Wörz)' },
            { id: 'prm', label: 'PRM · Project Mgmt (6)' },
            { id: 'cc', label: 'CC · Corporate Comms EN (5)' },
            { id: 'ups', label: 'UPS · Planspiel & ReWe (5)' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => { setSubject(s.id); setFocusIdx(0); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                subject === s.id
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Gespeicherte Progress-Bar für WP / PRM / CC / UPS (IUF hat seine eigene 22er-Bar!) */}
        {subject !== 'iuf' && (
          <ProgressBar
            done={doneCount}
            total={cards.length}
            label={`Masterblatt-Fortschritt ${subject.toUpperCase()} (dauerhaft gespeichert)`}
            color={subObj?.color || '#38bdf8'}
          />
        )}
      </div>

      {/* IUF nutzt das komplette 22-Modelle-Masterblatt */}
      {subject === 'iuf' ? (
        <IufModelsSheet />
      ) : (
        <>
          {focusMode && cards.length > 0 && (
            <div className="max-w-3xl mx-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFocusIdx((i) => (i - 1 + cards.length) % cards.length)}
                className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <select
                value={safeIdx}
                onChange={(e) => setFocusIdx(Number(e.target.value))}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0d1424] border border-white/15 text-sm font-bold text-white cursor-pointer"
              >
                {cards.map((c, i) => (
                  <option key={c.id} value={i}>
                    {i + 1} / {cards.length} — {c.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setFocusIdx((i) => (i + 1) % cards.length)}
                className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className={focusMode ? 'max-w-3xl mx-auto' : 'grid grid-cols-1 lg:grid-cols-2 gap-5'}>
            {rendered.map((card) => {
              const isDone = doneIds.includes(card.id);
              return (
                <article
                  key={card.id}
                  className={`rounded-3xl bg-[#0d1424]/95 border p-5 flex flex-col gap-4 shadow-xl break-inside-avoid transition ${
                    isDone ? 'border-emerald-400/50' : 'border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-sky-500/15 text-sky-300 border border-sky-400/30 mb-1.5">
                        {card.badge}
                      </span>
                      <h2 className="text-lg font-extrabold text-white leading-snug">{card.title}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggle(card.id)}
                      className={`print:hidden shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold border inline-flex items-center gap-1.5 transition cursor-pointer ${
                        isDone
                          ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                          : 'bg-white/[0.06] text-slate-300 border-white/15 hover:bg-emerald-500/20 hover:text-emerald-200'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                      {isDone ? 'Sitzt ✓' : 'Abhaken'}
                    </button>
                  </div>

                  {/* Original-Vorlesungsfolie */}
                  <div
                    onClick={() => setZoomCard(card)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoomCard(card); } }}
                    className="relative rounded-2xl border border-sky-400/40 bg-white p-1.5 cursor-zoom-in overflow-hidden shadow-inner"
                  >
                    <div className="print:hidden absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-950/90 text-sky-200 border border-sky-400/40 text-[10.5px] font-bold">
                      <FileText className="w-3 h-3" /> {card.slideLabel}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setZoomCard(card); }}
                      className="print:hidden absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-950/90 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-400/40 text-[11px] font-extrabold cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3" /> Zoom
                    </button>
                    <img
                      src={`${import.meta.env.BASE_URL}${card.slide}`}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-52 object-contain rounded-xl bg-white"
                    />
                  </div>

                  <div className="rounded-2xl bg-sky-500/[0.07] border border-sky-400/25 p-3.5 space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> Kernaussage &amp; Formeln
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{card.core}</p>
                  </div>

                  <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/30 p-3.5 space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" /> Klausur-Beispiel
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-50/95 leading-relaxed">{card.example}</p>
                  </div>

                  <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-3.5 mt-auto space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" /> Klausur-Falle
                    </div>
                    <p className="text-xs sm:text-sm text-amber-50/90 leading-relaxed">{card.trap}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {zoomCard && (
            <div
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4"
              onClick={() => setZoomCard(null)}
            >
              <div
                className="max-w-5xl w-full rounded-3xl bg-[#0b1222] border border-sky-400/40 p-4 space-y-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white">{zoomCard.title} · {zoomCard.slideLabel}</span>
                  <button
                    type="button"
                    onClick={() => setZoomCard(null)}
                    className="p-2 rounded-xl bg-rose-500/20 text-rose-200 border border-rose-400/40 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="rounded-2xl bg-white p-2 max-h-[80vh] overflow-auto">
                  <img src={`${import.meta.env.BASE_URL}${zoomCard.slide}`} alt={zoomCard.title} className="w-full h-auto rounded-xl" />
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
