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

const SUBJECT_META = {
  wp: {
    subtitle: 'Wirtschaftspolitik (Prof. Ruddies) · Marktversagen, Makro-Modelle, EZB-Geldpolitik & Wirkungsketten',
    accentBorder: 'border-emerald-400/30',
    pillBg: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300',
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    tabActive: 'bg-emerald-500 text-slate-950 shadow-md',
    coreLabel: 'Modell-Kernaussage, Wirkungskette & Formeln',
    exampleLabel: 'Klausur-Rechen- & Anwendungsbeispiel',
    trapLabel: 'Ruddies-Klausurfalle & „Aber“-Argument',
  },
  iuf: {
    subtitle: 'Internationale Unternehmensführung (Leffers & Wörz) · 24 Management- & Strategie-Modelle',
    accentBorder: 'border-cyan-400/30',
    pillBg: 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300',
    badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    tabActive: 'bg-cyan-500 text-slate-950 shadow-md',
    coreLabel: 'Kernmodell & Struktur',
    exampleLabel: 'Praxis- & Fallbeispiel',
    trapLabel: 'Klausur-Falle',
  },
  prm: {
    subtitle: 'Project Management (EN) · Waterfall, Stacey Matrix, Scrum Guide 2020, EVM, ADKAR/OKR & Design Thinking',
    accentBorder: 'border-indigo-400/35',
    pillBg: 'bg-indigo-500/15 border-indigo-400/35 text-indigo-300',
    badgeBg: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
    tabActive: 'bg-indigo-500 text-white shadow-md',
    coreLabel: 'Core Framework, Rules & Key Formulas',
    exampleLabel: 'Applied Exam Example',
    trapLabel: 'PRM Exam Trap',
  },
  cc: {
    subtitle: 'Corporate Communications (EN) · Identity/Reputation, Stakeholder Salience, CSR/ESG, Crisis, PESO & AI',
    accentBorder: 'border-pink-400/35',
    pillBg: 'bg-pink-500/15 border-pink-400/35 text-pink-300',
    badgeBg: 'bg-pink-500/15 text-pink-300 border-pink-400/30',
    tabActive: 'bg-pink-500 text-white shadow-md',
    coreLabel: 'Core Theory & Communication Framework',
    exampleLabel: 'Case & Exam Application',
    trapLabel: 'CC Exam Trap',
  },
  ups: {
    subtitle: 'Unternehmensplanspiel & ReWe (COPYFIX AG) · Bilanz, GKV/UKV, DB I–V, Cash-Flow & TOPSIM-Hebel',
    accentBorder: 'border-amber-400/35',
    pillBg: 'bg-amber-500/15 border-amber-400/35 text-amber-300',
    badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    tabActive: 'bg-amber-500 text-slate-950 shadow-md',
    coreLabel: 'Rechenschema & TOPSIM-Goldregeln',
    exampleLabel: 'COPYFIX-Praxis- & Rechenbeispiel',
    trapLabel: 'Buchungs- & Klausurfalle',
  },
};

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
    { id: 'prm-m1', badge: 'PRM · Topics 01–03 (EN)', title: 'Project Characteristics, Iron Triangle, WBS & RACI', slide: 'lesson-slides/prm-1-1.jpg', slideLabel: 'Topics 01–03 · Fundamentals', core: 'Project = unique, goal-oriented, temporary, limited resources. Iron Triangle: Time · Cost · Scope/Quality. WBS (Work Breakdown Structure) decomposes the full scope hierarchically. RACI: Responsible · Accountable (EXACTLY 1×!) · Consulted · Informed.', example: 'Risk Exposure = Probability × Impact → Strategies: Avoid, Mitigate, Transfer, Accept.', trap: 'Every single row in a RACI matrix MUST have EXACTLY ONE “A” (Accountable)!' },
    { id: 'prm-m2', badge: 'PRM · Topic 03 (EN)', title: 'Stacey Matrix: Traditional (Waterfall) vs. Agile (Scrum)', slide: 'master-slides/prm-stacey-agile.jpg', slideLabel: 'Topic 03 · Stacey Matrix', core: '2 Axes: Agreement on WHAT (requirements) × Certainty on HOW (technology). Simple (close/close) → Waterfall. Complicated → Expert/Hybrid. Complex (far/far) → Agile/Scrum. Anarchy → stop & stabilize chaos first!', example: 'Standard house construction = Simple (Waterfall) · Novel AI app = Complex (Scrum).', trap: 'Never blindly apply Scrum to Simple or Anarchy, nor Waterfall to Complex!' },
    { id: 'prm-m3', badge: 'PRM · Topic 04 & Mock #2 (EN)', title: 'Scrum Guide 2020, 3 Cs, Velocity & Kanban WIP Limits', slide: 'lesson-slides/prm-3-1.jpg', slideLabel: 'Topic 04c · Scrum & Velocity', core: '3 Accountabilities: Product Owner (value, backlog, ONLY role allowed to cancel a Sprint!) · Developers (“how much” in Sprint & Daily) · Scrum Master (coach, removes impediments). 3 Artifacts: Product Backlog, Sprint Backlog, Increment. 3 Cs: Card (User Story with “so that”) · Conversation · Confirmation (testable Acceptance Criteria!).', example: 'Story Points (Fibonacci) measure relative effort; Kanban WIP limits stop multitasking and speed up flow.', trap: 'Mock #2 Trap: Burndown Chart is NOT an official Scrum artifact! And the back/right side of a Story Card holds Acceptance Criteria, NOT the “so that” clause!' },
    { id: 'prm-m4', badge: 'PRM · Module 05 (EN)', title: 'Earned Value Management (EVM) & Critical Path', slide: 'master-slides/prm-evm.jpg', slideLabel: 'Module 05 · EVM & Network Plan', core: 'EV ALWAYS comes FIRST! CV = EV − AC · SV = EV − PV · CPI = EV/AC · SPI = EV/PV · EAC = BAC/CPI. Value < 0 or < 1 = trouble (over budget / behind schedule)! Network diagram: Total Float TF = LS − ES; Critical Path has TF = 0.', example: 'BAC 100k, EV 40k, AC 50k ⇒ CPI = 0.80 ⇒ EAC = 100k / 0.80 = 125k € forecasted total cost!', trap: 'Never compute AC − EV! Forward pass takes the MAXIMUM; backward pass takes the MINIMUM.' },
    { id: 'prm-m5', badge: 'PRM · Topics 06–10 (EN)', title: 'NPV, ADKAR, Lewin, OKR, MTA & DoI', slide: 'master-slides/prm-adkar-okr-burndown.jpg', slideLabel: 'Topics 06–10 · Change & Steering', core: 'NPV = −I₀ + Σ CF_t/(1+k)^t (I₀ at t=0 is NOT discounted!). ADKAR (individual) vs. Lewin (organizational: Unfreeze-Change-Refreeze). OKR: Objective (no number) + Key Results (with number, 70 % = success). Rising MTA = delay. DoI 4 = implemented, 5 = economic impact realized.', example: 'ADKAR A=4, D=2, K=2, A=3, R=1 ⇒ Barrier Point is DESIRE (2), the FIRST score ≤ 3 from left to right!', trap: 'For the ADKAR Barrier Point, NEVER pick the smallest bar further to the right!' },
    { id: 'prm-m6', badge: 'PRM · Topics 13–14 (EN)', title: 'Matheson Portfolio & Design Thinking (Prof. Chow)', slide: 'master-slides/prm-portfolio-dt.jpg', slideLabel: 'Topic 14 · Design Thinking 03.12.', core: 'Matheson: Pearls (winners), Oysters (breakthrough bets), Bread & Butter, White Elephants (STOP!). Design Thinking: iterative across 5 modes (Empathize → Define POV without solution → Ideate → Prototype → Test) + 5 HP D-School Pillars + Abductive Reasoning (“logic of what might be”).', example: 'Reinecke (2016): Market Research = Business POV / large quantitative samples vs. DT = End-User POV / small deep insights.', trap: 'Only Abduction creates genuinely new ideas (Deduction tests; Induction generalizes).' },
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
  const meta = SUBJECT_META[subject] || SUBJECT_META.wp;
  const isEn = subject === 'cc' || subject === 'prm';
  const safeIdx = Math.min(focusIdx, Math.max(0, cards.length - 1));
  const rendered = focusMode ? [cards[safeIdx]].filter(Boolean) : cards;

  const doneCount = useMemo(
    () => cards.filter((c) => doneIds.includes(c.id)).length,
    [cards, doneIds]
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* 5-Subject Top Selector */}
      <div className={`rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#131c31] to-[#111827] border ${meta.accentBorder} p-5 shadow-2xl space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider mb-1.5 ${meta.pillBg}`}>
              <Layers className="w-3.5 h-3.5" />
              {isEn
                ? '5 Tailored Subject Master Sheets · Original Slides & Progress'
                : '5 Eigene Fach-Masterblätter · Mit Original-Folien & Fortschritt'}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {isEn ? `Master Sheet: ${subObj?.name || subject.toUpperCase()}` : `Masterblatt: ${subObj?.name || subject.toUpperCase()}`}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">{meta.subtitle}</p>
          </div>
          {subject !== 'iuf' && (
            <div className="print:hidden flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFocusMode((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-extrabold text-slate-200 cursor-pointer"
              >
                {focusMode
                  ? (isEn ? `Show all ${cards.length} cards` : `Alle ${cards.length} Karten zeigen`)
                  : (isEn ? 'Focus Mode: 1 card at a time' : 'Ruhig: 1 Karte auf einmal')}
              </button>
              <button
                type="button"
                onClick={() => { setFocusMode(false); setTimeout(() => window.print(), 100); }}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> {isEn ? 'Print A4 / PDF' : 'DIN-A4 / PDF'}
              </button>
            </div>
          )}
        </div>

        {/* 5 Subject Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
          {[
            { id: 'wp', label: 'WP · Wirtschaftspolitik (7)' },
            { id: 'iuf', label: 'IUF · 24 Modelle (Leffers & Wörz)' },
            { id: 'prm', label: 'PRM · Project Mgmt EN (6)' },
            { id: 'cc', label: 'CC · Corporate Comms EN (6)' },
            { id: 'ups', label: 'UPS · Planspiel & ReWe (5)' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => { setSubject(s.id); setFocusIdx(0); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                subject === s.id
                  ? (SUBJECT_META[s.id]?.tabActive || 'bg-sky-500 text-slate-950 shadow-md')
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
            label={
              isEn
                ? `${subject.toUpperCase()} Master Sheet Progress (saved automatically)`
                : `Masterblatt-Fortschritt ${subject.toUpperCase()} (dauerhaft gespeichert)`
            }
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
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border mb-1.5 ${meta.badgeBg}`}>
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
                      {isDone ? (isEn ? 'Mastered ✓' : 'Sitzt ✓') : (isEn ? 'Mark Done' : 'Abhaken')}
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
                      <BookOpen className="w-3.5 h-3.5" /> {meta.coreLabel}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{card.core}</p>
                  </div>

                  <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/30 p-3.5 space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" /> {meta.exampleLabel}
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-50/95 leading-relaxed">{card.example}</p>
                  </div>

                  <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-3.5 mt-auto space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" /> {meta.trapLabel}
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
