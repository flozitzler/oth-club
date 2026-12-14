import React, { useState } from 'react';
import {
  Printer, Eye, EyeOff, CheckSquare, Square, FileSpreadsheet,
  PenTool, Award, Clock, Calculator
} from 'lucide-react';
import { useProgressList, ProgressBar } from '../utils/progressStore.jsx';
import { playFlip } from '../utils/soundFx';

/**
 * Druckfertige DIN-A4 Klausur-Arbeitsblätter im echten OTH-Prüfungsformat
 * für WP (extra ausführlich mit Rechen- & Zeichenfeldern), IUF, PRM, CC (EN) & UPS.
 */

export const WORKSHEETS = {
  wp: {
    id: 'wp',
    short: 'WP',
    title: 'Wirtschaftspolitik — Klausur-Arbeitsblatt',
    meta: 'Prof. Dr. Alexander Ruddies · 90 Min. · 90 Punkte · Mit Rechen- & Zeichenfeldern',
    allowed: 'Hilfsmittel: Nicht-programmierbarer Taschenrechner, Lineal & Stifte (Diagramme sauber beschriften!)',
    color: '#0284c7',
    tasks: [
      {
        id: 'wp-w1',
        title: 'Aufgabe 1: Negative Externalität, Pigou-Steuer & Coase-Theorem',
        points: 16,
        needsGrid: true,
        prompt: [
          'Auf einem Chemiemarkt gelten die privaten Grenzkosten MPC(x) = 10 + 2x und die Nachfrage D: p(x) = 70 − x. Jede produzierte Einheit verursacht konstante externe Umweltschäden von MEC = 12 €.',
          'a) Berechnen Sie das freie Marktgleichgewicht (x_M, p_M) und das gesellschaftliche Optimum (x*, p*).',
          'b) Berechnen Sie die optimale Pigou-Steuer t* sowie die Größe des Wohlfahrtsverlusts (Dreieck) ohne staatlichen Eingriff.',
          'c) Skizzieren Sie den Markt im Kästchenfeld (Achsen p, x; MPC, MSC, D, E_M, E*, t*, Wohlfahrtsverlust) und schreiben Sie die formale Wirkungskette mit Pfeilen auf.',
          'd) Unter welchen zwei Bedingungen macht das Coase-Theorem die Pigou-Steuer überflüssig?'
        ],
        solution: [
          'a) Marktgleichgewicht (MPC = D): 10 + 2x = 70 − x ⇒ 3x = 60 ⇒ x_M = 20, p_M = 50 €. Soziales Optimum (MSC = MPC + 12 = 22 + 2x = 70 − x): 3x = 48 ⇒ x* = 16, p* = 54 €.',
          'b) Optimale Pigou-Steuer: t* = MEC(x*) = 12 € pro Einheit. Wohlfahrtsverlust = ½ · (x_M − x*) · MEC = ½ · (20 − 16) · 12 = 24 €.',
          'c) Wirkungskette: Negative Externalität ⇒ MPC < MSC ⇒ x_M > x* (Überproduktion) ⇒ Pigou-Steuer t* = MEC ⇒ Angebot ↑/links auf MSC ⇒ p ↑ (50→54), x ↓ (20→16) ⇒ E* erreicht, WFV = 0.',
          'd) Coase-Theorem gilt bei (1) klar definierten Eigentumsrechten und (2) Transaktionskosten = 0.'
        ],
      },
      {
        id: 'wp-w2',
        title: 'Aufgabe 2: Positiver externer Effekt, Subvention & Sonderfälle',
        points: 14,
        needsGrid: true,
        prompt: [
          'a) Erklären Sie am Beispiel Impfungen oder Bildung, warum der freie Markt bei positiven externen Effekten zu wenig produziert (MPB vs. MSB, x_M vs. x*).',
          'b) Zeichnen Sie das Diagramm inkl. Pigou-Subvention und notieren Sie die exakte Pfeil-Wirkungskette.',
          'c) Warum ist der externe Grenznutzen (EGN) in der Praxis schwer messbar — und warum ist der Zertifikatehandel bei negativen Externalitäten ein Sonderfall (Mengen- vs. Preissteuerung)?'
        ],
        solution: [
          'a) Unbeteiligte Dritte profitieren ohne zu zahlen ⇒ gesellschaftlicher Grenznutzen MSB = MPB + EGN > MPB ⇒ Markt produziert x_M < x* (Unterproduktion).',
          'b) Wirkungskette: Positiver externer Effekt ⇒ MPB < MSB ⇒ x_M < x* ⇒ Pigou-Subvention s* = EGN(x*) ⇒ Nachfrage/Zahlungsbereitschaft ↑ (oder Kosten ↓) ⇒ x ↑ auf x* ⇒ E* erreicht.',
          'c) EGN schwer messbar, weil Nutzen bei unbeteiligten Dritten subjektiv/verstreut ist (nur über Zahlungsbereitschaftsstudien/Schätzungen messbar). Zertifikatehandel = Sonderfall, weil der Staat die Gesamtmenge (Cap) fixiert und der Markt den Preis bildet (umgekehrt zur Pigou-Steuer).'
        ],
      },
      {
        id: 'wp-w3',
        title: 'Aufgabe 3: Phillips-Kurve (kurzfristig vs. langfristig) & Stagflation',
        points: 16,
        needsGrid: true,
        prompt: [
          'a) Zeichnen Sie eine kurzfristige (PK_1, fallend) und die langfristige (senkrecht bei u*) Phillips-Kurve.',
          'b) Der Staat erhöht schuldenfinanziert die Staatsausgaben (G ↑). Zeigen Sie in der Grafik und als Wirkungskette, was kurzfristig (Bewegung A → B) und langfristig nach Anpassung der Inflationserwartungen π^e (B → C) passiert.',
          'c) Erklären Sie Stagflation (z. B. Ölpreisschock): Wohin verschiebt sich die PK und warum entsteht gleichzeitig höhere Inflation UND höhere Arbeitslosigkeit?'
        ],
        solution: [
          'a) Achsen: Ordinate = Inflationsrate π, Abszisse = Arbeitslosenquote u. PK_1 fallend, langfristige PK senkrecht bei u*.',
          'b) Kurzfristig: G ↑ ⇒ Y ↑ ⇒ u ↓ (unter u*), π ↑ (Bewegung links oben auf PK_1: A → B). Langfristig: Arbeitnehmer passen π^e ↑ an ⇒ höhere Lohnforderungen ⇒ PK verschiebt sich nach rechts oben (PK_2) ⇒ u kehrt zurück zu u*, aber π bleibt dauerhaft höher (Punkt C).',
          'c) Negativer Angebotsschock (z. B. Energiepreis ↑) ⇒ Produktionskosten ↑ ⇒ PK verschiebt sich nach rechts oben ⇒ π ↑ UND u ↑ gleichzeitig (Stagflation).'
        ],
      },
      {
        id: 'wp-w4',
        title: 'Aufgabe 4: Einnahmen-Ausgaben-Modell (45°), Multiplikator & IS-LM',
        points: 16,
        needsGrid: true,
        prompt: [
          'Die marginale Konsumneigung beträgt c = 0,75. Der Staat erhöht die Staatsausgaben dauerhaft um ΔG = +20 Mrd. €.',
          'a) Berechnen Sie den Staatsausgabenmultiplikator m und die gesamte BIP-Steigerung ΔY (bei festem Zins im 45°-Modell).',
          'b) Wie hoch wäre ΔY nach dem Haavelmo-Theorem, wenn die +20 Mrd. € komplett über zusätzliche Steuern (ΔT = +20 Mrd. €) finanziert werden?',
          'c) Übertragen Sie ΔG > 0 ins IS-LM-Modell: Welche Kurve verschiebt sich, was passiert mit Zins i und privaten Investitionen I (Crowding-Out)?',
          'd) Warum ist Geldpolitik in der Liquiditätsfalle wirkungslos, während Fiskalpolitik dort maximal wirkt?'
        ],
        solution: [
          'a) m = 1 / (1 − 0,75) = 4. ΔY = 4 · 20 = +80 Mrd. €.',
          'b) Haavelmo-Theorem (Multiplikator = 1): ΔY = ΔG = +20 Mrd. € (weil Steuererhöhung den Konsum nur um c·ΔT dämpft, während G zu 100 % nachfragewirksam ist).',
          'c) IS verschiebt sich nach rechts ⇒ Y ↑ ⇒ Transaktionskasse L_T ↑ ⇒ Zins i ↑ ⇒ private Investitionen I ↓ (teilweises Crowding-Out).',
          'd) Liquiditätsfalle = waagerechter Bereich der LM-Kurve bei i_min: Mehr Geld (LM rechts) senkt i nicht weiter ⇒ I und Y unverändert. IS nach rechts erhöht dagegen Y maximal ohne Zinsanstieg (0 % Crowding-Out)!'
        ],
      },
      {
        id: 'wp-w5',
        title: 'Aufgabe 5: Neoklassik vs. Keynes & AS-AD-Gesamtmodell',
        points: 14,
        needsGrid: false,
        prompt: [
          'a) Nennen Sie die drei Teilmärkte des neoklassischen Gleichgewichts und erklären Sie, warum nach dem Sayschen Theorem kein eigener Gütermarkt mit Nachfragelücke existiert.',
          'b) Stellen Sie Neoklassik und Keynesianismus in 4 Kriterien gegenüber (Preise/Löhne, Ursache von Arbeitslosigkeit, Rolle des Geldes, Rolle des Staates).',
          'c) Wie leitet man die fallende AD-Kurve aus dem IS-LM-Modell ab (Wirkungskette bei sinkendem Preisniveau P ↓)?'
        ],
        solution: [
          'a) Arbeitsmarkt (flexibler Reallohn w/P → Vollbeschäftigung N*), Produktionsfunktion (Y* = f(N*)), Kapitalmarkt (flexibler Zins r gleicht S = I aus). Saysches Theorem: Jedes Angebot schafft sich über Einkommen & zinsgesteuerte Investitionen seine eigene Nachfrage.',
          'b) Neoklassik: flexible Preise/Löhne, freiwillige/Mindestlohn-AL, Geld neutral (nur P ↑), minimaler Staat. Keynes: starre Löhne/Preise, unfreiwillige Nachfrage-AL, Geld wirkt kurzfristig über Zins auf Y, aktive antizyklische Fiskalpolitik.',
          'c) P ↓ ⇒ reale Geldmenge M/P ↑ ⇒ LM nach rechts ⇒ i ↓ ⇒ I ↑ ⇒ Y ↑ ⇒ jeder (P, Y)-Punkt ergibt die fallende AD-Kurve!'
        ],
      },
      {
        id: 'wp-w6',
        title: 'Aufgabe 6: EZB-Geldpolitik, Geldschöpfung & Laffer-/Lorenz-Kurve',
        points: 14,
        needsGrid: false,
        prompt: [
          'a) Eine Geschäftsbank erhält 10.000 € Zentralbankgeld. Der Mindestreservesatz beträgt r = 2 % (kein Bargeldabfluss). Berechnen Sie den Geldschöpfungsmultiplikator und die maximal mögliche Giralgeldschöpfung.',
          'b) Beschreiben Sie den EZB-Zinskorridor (Spitzenrefinanzierungsfazilität, Hauptrefinanzierungssatz, Einlagefazilität) und wo der Interbanken-Geldmarktsatz liegt.',
          'c) Erklären Sie kurz Laffer-Kurve (Steuersatz vs. Steueraufkommen) und Lorenz-Kurve / Gini-Koeffizient (0 vs. 1).'
        ],
        solution: [
          'a) Multiplikator m = 1 / 0,02 = 50. Maximale Gesamtgeldmenge = 50 · 10.000 € = 500.000 € (davon 490.000 € zusätzlich geschöpftes Giralgeld).',
          'b) Obergrenze = Spitzenrefinanzierungsfazilität (SRF), Mitte = Hauptrefinanzierungssatz (HRS), Untergrenze = Einlagefazilität (EF). Der Interbankensatz (€STR) bewegt sich immer innerhalb dieses Korridors.',
          'c) Laffer-Kurve: Bei 0 % und 100 % Steuersatz ist das Aufkommen 0 €; rechts vom Optimum senken zu hohe Steuern Leistungsanreize/Aufkommen. Lorenz-Kurve zeigt Einkommensverteilung: Gini = 0 (perfekte Gleichverteilung auf 45°-Linie), Gini = 1 (maximale Ungleichheit).'
        ],
      },
    ],
  },
  iuf: {
    id: 'iuf',
    short: 'IUF',
    title: 'Internationale Unternehmensführung — Klausur-Arbeitsblatt',
    meta: 'Prof. Dr. Nina Leffers & Prof. Dr. Claudia Wörz-Hackenberg · 60 Min. · 60 Punkte',
    allowed: 'Wichtig bei Prof. Leffers: Immer 1) Modell + Autor nennen, 2) kurz definieren, 3) konkret auf den Praxisfall anwenden!',
    color: '#7c3aed',
    tasks: [
      {
        id: 'iuf-w1',
        title: 'Aufgabe 1: St. Galler Management-Modell (Bleicher) & 7-S-Modell auf Bayer DSO',
        points: 15,
        needsGrid: false,
        prompt: [
          'Bayer führt seit 2024 „Dynamic Shared Ownership“ (DSO) ein: selbstorganisierte Teams, 90-Tage-Zyklen, > 12.000 gestrichene Stellen (v. a. Management).',
          'a) Ordnen Sie Bayers DSO in die 3 Ebenen des St. Galler Management-Modells (Autor nennen!) ein.',
          'b) Analysieren Sie DSO mit dem 7-S-Modell (Peters/Waterman): Trennen Sie harte und weiche S und begründen Sie, warum Strukturänderungen allein nicht reichen.'
        ],
        solution: [
          'a) Knut Bleicher: Normativ = Vision („Health for all, Hunger for none“), Werte, Eigenverantwortung; Strategisch = Organisationsstruktur DSO, 90-Tage-Programme; Operativ = tägliche Arbeit in autonomen Mission-Teams.',
          'b) Hart (leicht änderbar): Strategy, Structure, Systems. Weich (schwer änderbar): Shared Values, Style, Staff, Skills. Bei Bayer ändern sich Kultur/Führungsstil (weich) zwingend mit — „Culture eats strategy for breakfast“.'
        ],
      },
      {
        id: 'iuf-w2',
        title: 'Aufgabe 2: BCG-Matrix Rechenübung „Donau Getränke GmbH“ (Kap. 5)',
        points: 14,
        needsGrid: true,
        prompt: [
          'Mineralwasser: Umsatz 40 Mio., Wachstum 2 %, eig. MA 30 %, größter WB 15 %. Energy Drinks: 10 Mio., 15 %, 5 % vs. 40 %. Bio-Limo: 25 Mio., 12 %, 25 % vs. 20 %. Fruchtsaft: 15 Mio., −1 %, 8 % vs. 24 %.',
          'a) Berechnen Sie für alle 4 Geschäftsfelder den relativen Marktanteil.',
          'b) Ordnen Sie jedes Feld der BCG-Matrix zu (Trennlinien: rel. MA = 1, Wachstum = 10 %) und nennen Sie je die Normstrategie.',
          'c) Ist das Portfolio ausgewogen? Begründen Sie kurz.'
        ],
        solution: [
          'a) Mineralwasser: 30/15 = 2,0 · Energy: 5/40 = 0,125 · Bio-Limo: 25/20 = 1,25 · Fruchtsaft: 8/24 = 0,33.',
          'b) Mineralwasser = Cash Cow (Abschöpfen/Halten) · Bio-Limo = Star (Investieren/Wachsen) · Energy = Question Mark (Selektiv investieren oder abstoßen) · Fruchtsaft = Poor Dog (Desinvestieren).',
          'c) Ja, weitgehend ausgewogen: Starke Cash Cow (40 Mio.) finanziert Star (25 Mio.) und Question Mark (10 Mio.); Poor Dog (15 Mio.) prüfen/bereinigen.'
        ],
      },
      {
        id: 'iuf-w3',
        title: 'Aufgabe 3: Make, Ally or Buy, M&A-Scheitern & Strategische Kontrolle (Kap. 5.4–5.5)',
        points: 16,
        needsGrid: false,
        prompt: [
          'Ein Oberpfälzer Maschinenbauer (800 MA) braucht schnell KI-Wartung, hat aber kaum eigene KI-Kompetenz.',
          'a) Vergleichen Sie Make, Ally und Buy (Geschwindigkeit, Kontrolle, Risiko) und geben Sie eine begründete Empfehlung.',
          'b) Nennen Sie 3 typische Gründe, warum M&A-Übernahmen wie Bayer/Monsanto (63 Mrd. $) scheitern.',
          'c) Erklären Sie die 3 Formen strategischer Kontrolle nach Steinmann/Schreyögg am Beispiel des deutschen E-Auto-Marktes 2024.'
        ],
        solution: [
          'a) Make = langsam, hohe Kontrolle, Kompetenz fehlt; Buy = schnell, sehr teuer & Kultur-/Integrationsrisiko; Ally (Kooperation/JV mit KI-Spezialist) = mittel schnell, Risiko & Kosten geteilt → beste Empfehlung für 800-MA-Mittelständler!',
          'b) Überzahlung/zu optimistische Synergien, schwache Due Diligence (Rechtsrisiken übersehen), Kultur- & Integrationsprobleme.',
          'c) Prämissenkontrolle (Annahme „Umweltbonus bleibt“ kippt 12/2023), Durchführungskontrolle (Absatzplan vs. Ist −27 %), Strategische Überwachung (ungerichtetes Radar: günstige China-EVs).'
        ],
      },
      {
        id: 'iuf-w4',
        title: 'Aufgabe 4: Wörz-Organisation & Gastvortrag Prof. Hartmann (Leadership)',
        points: 15,
        needsGrid: false,
        prompt: [
          'a) Erklären Sie Dunbars Zahl (150) & Hararis „Imagined Realities“ für die Skalierung großer Organisationen.',
          'b) Nennen Sie die 3 Komponenten des „Toxic Triangle“ (Destructive Leadership, Prof. Hartmann) sowie die 2 Säulen von Ethical Leadership.',
          'c) Welche 3 Management-Theorien bilden das Fundament für AI-driven Leadership?'
        ],
        solution: [
          'a) Über ~150 Personen reichen persönliche Bindungen nicht mehr → geteilte Narrative, Kultur, Marken & Strukturen (Imagined Realities) koordinieren Tausende Fremde.',
          'b) Toxic Triangle = Destruktive Führungskraft + anfällige Geführte + förderliches Umfeld. Ethical Leadership = „Moral Person“ + „Moral Manager“.',
          'c) Upper Echelons Theory (UET), Resource-Based View (RBV) und New Institutional Theory (NIT).'
        ],
      },
    ],
  },
  prm: {
    id: 'prm',
    short: 'PRM',
    title: 'Project Management — Klausur-Arbeitsblatt',
    meta: 'Prof. Dr. Sabine Jaritz & Prof. Chow · 60 Min. · 60 Punkte',
    allowed: 'Fokus: Stacey-Matrix, Scrum-Fallen, Earned Value (CPI/SPI/EAC), Netzplan, ADKAR & Design Thinking.',
    color: '#059669',
    tasks: [
      {
        id: 'prm-w1',
        title: 'Aufgabe 1: Earned Value Management (EVM) — Rechenaufgabe',
        points: 16,
        needsGrid: true,
        prompt: [
          'Ein Softwareprojekt hat ein Gesamtbudget BAC = 200.000 €. Zum Stichtag sind PV = 100.000 €, EV = 80.000 € und AC = 100.000 €.',
          'a) Berechnen Sie CV, SV, CPI und SPI.',
          'b) Interpretieren Sie den Projektstatus klar (Kosten & Zeit).',
          'c) Berechnen Sie EAC (typische Abweichung: BAC / CPI) und VAC.'
        ],
        solution: [
          'a) CV = EV − AC = −20.000 € · SV = EV − PV = −20.000 € · CPI = 80/100 = 0,80 · SPI = 80/100 = 0,80.',
          'b) Over Budget (CPI < 1: pro 1 € nur 0,80 € Wert) UND Behind Schedule (SPI < 1: 20 % im Verzug).',
          'c) EAC = 200.000 / 0,80 = 250.000 € ⇒ VAC = BAC − EAC = −50.000 € drohende Budgetüberschreitung.'
        ],
      },
      {
        id: 'prm-w2',
        title: 'Aufgabe 2: Stacey-Matrix & Scrum-Rollen / Fallen',
        points: 15,
        needsGrid: true,
        prompt: [
          'a) Zeichnen Sie die Stacey-Matrix (Achsen: Anforderungen vs. Technologie) und ordnen Sie Klassisch, Agil/Scrum und Chaos zu.',
          'b) Wer priorisiert das Product Backlog, wer ist für die Definition of Done verantwortlich und darf der Scrum Master dem Team Aufgaben zuteilen?'
        ],
        solution: [
          'a) Einfach (beides klar) = Klassisch/Wasserfall · Kompliziert/Komplex (unklar/dynamisch) = Agil/Scrum · Chaos = erst stabilisieren.',
          'b) Product Owner priorisiert Product Backlog; Developers/Scrum Team halten DoD ein; Scrum Master ist Servant Leader/Coach und erteilt KEINE fachlichen Arbeitsanweisungen!'
        ],
      },
      {
        id: 'prm-w3',
        title: 'Aufgabe 3: Change Management (ADKAR / Lewin) & Design Thinking',
        points: 15,
        needsGrid: false,
        prompt: [
          'a) Buchstabieren Sie ADKAR und erklären Sie, was passiert, wenn „Desire“ fehlt.',
          'b) Nennen Sie die Phasen von Design Thinking (Prof. Chow) und den Unterschied zwischen Problemraum und Lösungsraum.'
        ],
        solution: [
          'a) Awareness, Desire, Knowledge, Ability, Reinforcement. Ohne Desire entsteht Widerstand — Schulungen (Knowledge) verpuffen!',
          'b) Problemraum (Understand, Observe, Point of View) streng getrennt vom Lösungsraum (Ideate, Prototype, Test) — erst tief verstehen, dann Lösungen entwickeln!'
        ],
      },
      {
        id: 'prm-w4',
        title: 'Aufgabe 4: Risiko-Matrix, RACI & Velocity',
        points: 14,
        needsGrid: false,
        prompt: [
          'a) Was bedeutet jeder Buchstabe in RACI — und welche goldene Regel gilt für das „A“?',
          'b) Warum darf man Scrum-Velocity (Story Points/Sprint) NICHT zum Vergleich zweier verschiedener Teams benutzen?'
        ],
        solution: [
          'a) Responsible (Durchführung), Accountable (Gesamtverantwortung — GENAU EINE Person pro Aufgabe!), Consulted, Informed.',
          'b) Story Points sind teamspezifische relative Schätzgrößen — unterschiedliche Teams kalibrieren ihre Skala völlig verschieden.'
        ],
      },
    ],
  },
  cc: {
    id: 'cc',
    short: 'CC (EN)',
    title: 'Corporate Communications — Exam Practice Worksheet (English)',
    meta: 'Prof. Dr. Claudia Wörz-Hackenberg · 60 Min. · 60 Points · 100% English',
    allowed: 'Exam Tip: Always use exact Cornelissen & lecture terminology (Influence vs. Control, Crowd-Casting, Bridging vs. Buffering).',
    color: '#d97706',
    tasks: [
      {
        id: 'cc-w1',
        title: 'Task 1: Identity, Image, Reputation & AI in the Communication Model (17.11.2026)',
        points: 16,
        needsGrid: true,
        prompt: [
          'a) Define Corporate Identity, Corporate Image, and Corporate Reputation (Cornelissen) and state the #1 exam trap regarding control.',
          'b) Sketch the classic Communication Model (Sender, Encoding, Channel, Noise, Decoding, Receiver, Feedback).',
          'c) Based on the new 17.11.2026 slide ("How AI Sees the Role of AI in the Communication Model"), explain all 5 ways AI transforms the model.'
        ],
        solution: [
          'a) Identity = sent via behavior, communication, symbolism; Image = immediate mental snapshot; Reputation = collective value judgement evolving over time (even from misinformation). Trap: Firms can only INFLUENCE, NEVER control image or reputation!',
          'b) Overlapping Fields of Experience + Source → Encode → Channel (+ Noise) → Decode → Receiver → Feedback.',
          'c) (1) Sender & AI as Co-Producer (prompt → AI encodes/translates), (2) Channel & Algorithmic Control (amplification/filtering), (3) Receiver & AI as Co-Receiver (summaries/prioritization), (4) New Noise (hallucinations, deepfakes, bot comments), (5) AI as Autonomous Actor (chatbots/news tickers).'
        ],
      },
      {
        id: 'cc-w2',
        title: 'Task 2: Stakeholder Salience Model & Engagement',
        points: 15,
        needsGrid: true,
        prompt: [
          'a) Draw the 3-circle Stakeholder Salience Venn diagram (Power, Legitimacy, Urgency) and distinguish Dangerous vs. Dependent vs. Definitive.',
          'b) Explain the "Megaphone Effect" and distinguish Stakeholder Management (Buffering) from Stakeholder Engagement (Bridging).'
        ],
        solution: [
          'a) Dangerous = P+U (no L, e.g., wildcat strikes); Dependent = L+U (no P, rely on press/NGOs); Definitive = P+L+U (engage immediately!).',
          'b) Megaphone Effect: Media hands Power to Dependent stakeholders → they jump to Definitive overnight. Management = short-term Buffering; Engagement = long-term transparent Bridging.'
        ],
      },
      {
        id: 'cc-w3',
        title: 'Task 3: Media Relations, Agenda Setting & Framing',
        points: 14,
        needsGrid: false,
        prompt: [
          'a) Explain First-Level vs. Second-Level Agenda Setting (Framing).',
          'b) Explain why journalists and PR professionals live in "mutual dependence" (up to 80% rule) and list the PESO media categories.'
        ],
        solution: [
          'a) 1st Level = WHAT people think about (issue salience); 2nd Level = HOW people evaluate it (Framing).',
          'b) Journalists distrust PR as biased, yet up to 80% of corporate news originates from CC. PESO = Paid, Earned, Shared, Owned media.'
        ],
      },
      {
        id: 'cc-w4',
        title: 'Task 4: CSR (Carroll’s Pyramid) & Crisis Communication (SCCT)',
        points: 15,
        needsGrid: false,
        prompt: [
          'a) List the 4 levels of Carroll’s CSR Pyramid from base to top and explain Greenwashing vs. Greenhushing.',
          'b) In Coombs’ SCCT, match the 3 crisis clusters (Victim, Accidental, Preventable) with the appropriate response strategy.'
        ],
        solution: [
          'a) Base→Top: Economic (be profitable), Legal (obey law), Ethical (do what is right), Philanthropic (good corporate citizen). Greenwashing = overstating green claims; Greenhushing = hiding real sustainability work out of fear of backlash.',
          'b) Victim (low attribution) → Deny/Inform; Accidental (moderate) → Diminish (excuse/justification); Preventable (high) → Rebuild (apology & compensation!).'
        ],
      },
    ],
  },
  ups: {
    id: 'ups',
    short: 'UPS',
    title: 'Unternehmensplanspiel — Original-Prüfungs-Arbeitsblatt',
    meta: 'Prüfung: Fr, 29.01.2027 · 13:30 Uhr · Raum S051 · 60 Min. · 60 Punkte',
    allowed: 'Hilfsmittel: NUR nicht-programmierbarer Taschenrechner (KEIN Handbuch, kein Smartphone!).',
    color: '#e11d48',
    tasks: [
      {
        id: 'ups-w1',
        title: 'Aufgabe 1: Rechengrößen-Übung „Kopiererhersteller“ (NEU) & 5 Bilanzvorgänge',
        points: 15,
        needsGrid: true,
        prompt: [
          'Ein Kopiererhersteller kauft im Oktober 70 Tsd. Einsatzstoffe à 400 € (= 28 Mio. €). Bezahlung: je 14 Mio. € im Oktober & November. Verbrauch in der Produktion: Nov 20 Tsd., Dez 30 Tsd., Jan 20 Tsd.',
          'a) Ordnen Sie Auszahlung (Fi-Li), Ausgabe (Bilanz), Aufwand (GuV) und Kosten (KLR) exakt den Monaten Okt, Nov, Dez, Jan zu.',
          'b) Nennen Sie zu (1) Maschinenkauf bar, (2) Kredittilgung bar und (3) planmäßiger AfA jeweils den Bilanzvorgang und ob Auszahlung/Aufwand vorliegt.'
        ],
        solution: [
          'a) Auszahlung (Fi-Li): Okt 14, Nov 14 (Summe 28) · Ausgabe (Bilanz): Okt 28 · Aufwand (GuV) & Kosten (KLR): Nov 8, Dez 12, Jan 8 (Summe 28).',
          'b) (1) Aktivtausch: Auszahlung JA, Aufwand NEIN · (2) Bilanzverkürzung: Auszahlung JA, Aufwand NEIN · (3) Erfolgswirksam (EK ↓, AV ↓): Auszahlung NEIN, Aufwand JA!'
        ],
      },
      {
        id: 'ups-w2',
        title: 'Aufgabe 2: GuV nach GKV vs. UKV bei Lageraufbau',
        points: 15,
        needsGrid: true,
        prompt: [
          'COPYFIX produziert 50.000 Kopierer (HK = 1.600 €/Stk.), verkauft aber nur 40.000 Stück zu 2.500 €/Stk. Vertriebs-/Verwaltungskosten = 18 Mio. €.',
          'a) Berechnen Sie das Betriebsergebnis nach GKV (Gesamtkostenverfahren) inkl. Bestandsveränderung.',
          'b) Berechnen Sie das Betriebsergebnis nach UKV (Umsatzkostenverfahren) und prüfen Sie die Identität!'
        ],
        solution: [
          'a) GKV: Umsatz (40T · 2.500 = 100 Mio.) + Bestandserhöhung (+10T · 1.600 = +16 Mio.) − HK der Produktion (50T · 1.600 = 80 Mio.) − V&V (18 Mio.) = +18 Mio. €.',
          'b) UKV: Umsatz (100 Mio.) − HK des Umsatzes (40T · 1.600 = 64 Mio.) − V&V (18 Mio.) = +18 Mio. € → EXAKT identisch!'
        ],
      },
      {
        id: 'ups-w3',
        title: 'Aufgabe 3: Deckungsbeitragsrechnung (DB I–V) & Break-Even-Point',
        points: 15,
        needsGrid: true,
        prompt: [
          'Verkaufspreis p = 2.600 €, variable Stückkosten k_v = 1.400 €, Fixkosten K_f = 36 Mio. €.',
          'a) Berechnen Sie Stückdeckungsbeitrag db und Break-Even-Menge x_BEP.',
          'b) Ein Großabnehmer bietet 5.000 Zusatzgeräte zu 1.550 € an (freie Kapazität vorhanden). Annehmen oder ablehnen? Begründen Sie mit der kurzfristigen Preisuntergrenze (PUG)!'
        ],
        solution: [
          'a) db = 2.600 − 1.400 = 1.200 €/Stk. · x_BEP = 36.000.000 / 1.200 = 30.000 Stück.',
          'b) ANNEHMEN! Kurzfristige PUG = k_v = 1.400 €. Da 1.550 € > 1.400 €, bringt jedes Zusatzgerät +150 € DB ⇒ +750.000 € Zusatzgewinn!'
        ],
      },
      {
        id: 'ups-w4',
        title: 'Aufgabe 4: Indirekter Cash-Flow & Liquiditätsfalle',
        points: 15,
        needsGrid: true,
        prompt: [
          'Jahresüberschuss = 12 Mio. €, Abschreibungen (AfA) = 8 Mio. €, Erhöhung Pensionsrückstellungen = +2 Mio. €, Forderungsaufbau = +5 Mio. €, Vorratsabbau = −3 Mio. €.',
          'a) Berechnen Sie den operativen Cash-Flow (indirekte Methode).',
          'b) Warum kann ein Unternehmen trotz hohem Gewinn (JÜ > 0) insolvent werden?'
        ],
        solution: [
          'a) CF = 12 (JÜ) + 8 (AfA) + 2 (+Rückst.) − 5 (+Forderungen binden Geld!) + 3 (−Vorräte setzen Geld frei!) = 20 Mio. €.',
          'b) Zahlungsunfähigkeit (Illiquidität): Gewinn entsteht bei Rechnungsstellung/Lageraufbau, aber Geld fließt erst bei Zahlungseingang — hohe Investitionen, Kredittilgungen oder offene Forderungen können die Kasse leeren!'
        ],
      },
    ],
  },
};

export default function ExamWorksheets({ initialSubject = 'wp', onAwardXp }) {
  const [subjectId, setSubjectId] = useState(initialSubject);
  const [showSolutions, setShowSolutions] = useState(false);

  const ws = WORKSHEETS[subjectId] || WORKSHEETS.wp;
  const { ids: doneIds, toggle } = useProgressList(`exam_worksheet_${subjectId}`);

  const totalPoints = ws.tasks.reduce((sum, t) => sum + t.points, 0);

  const handleToggle = (id) => {
    const already = doneIds.includes(id);
    playFlip();
    toggle(id);
    if (!already) onAwardXp?.(20);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-24">
      {/* Control Bar (hidden on print) */}
      <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold mb-1.5">
              <FileSpreadsheet className="w-3.5 h-3.5" /> Druckfertige DIN-A4 Klausur-Arbeitsblätter
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Klausur-Übungsblätter zum Ausfüllen &amp; Ausdrucken
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Echte Prüfungsaufgaben mit Punkten, Schreibzeilen &amp; Karo-Zeichenfeldern — Lösungen per Klick ein- oder ausblendbar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowSolutions((v) => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer transition ${
                showSolutions
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                  : 'bg-white/[0.07] border-white/15 text-white hover:bg-white/[0.14]'
              }`}
            >
              {showSolutions ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showSolutions ? 'Lösungen ausblenden' : 'Lösungen einblenden'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-lg transition"
            >
              <Printer className="w-3.5 h-3.5" /> Als DIN-A4 drucken / PDF
            </button>
          </div>
        </div>

        {/* 5 Subject Tabs */}
        <div className="flex flex-wrap gap-2">
          {Object.values(WORKSHEETS).map((item) => {
            const active = item.id === subjectId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playFlip();
                  setSubjectId(item.id);
                }}
                style={active ? { backgroundColor: item.color } : undefined}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition active:scale-[0.98] ${
                  active ? 'text-white shadow-md' : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                {item.short} ({item.tasks.length} Aufgaben)
              </button>
            );
          })}
        </div>

        <ProgressBar
          done={doneIds.length}
          total={ws.tasks.length}
          label={`${ws.short} Arbeitsblatt-Aufgaben gelöst`}
          color={ws.color}
          compact
        />
      </div>

      {/* PRINTABLE DIN-A4 WORKSHEET SHEET (Always crisp black-on-white paper!) */}
      <div className="sf-light-surface oth-exam-page bg-white text-slate-900 rounded-2xl border border-slate-300 shadow-2xl p-6 sm:p-10 space-y-6">
        {/* Official OTH Exam Header */}
        <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-wider uppercase text-slate-700">
              <span className="px-2 py-0.5 rounded bg-slate-900 text-white">OTH REGENSBURG</span>
              <span>Fakultät Betriebswirtschaft · 7. Semester</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">{ws.title}</h2>
            <p className="text-xs font-semibold text-slate-600">{ws.meta}</p>
          </div>
          <div className="text-xs text-slate-700 border border-slate-400 rounded-lg px-3.5 py-2 bg-slate-50 space-y-0.5 shrink-0">
            <div className="font-bold">Gesamtpunktzahl: ____ / {totalPoints} P.</div>
            <div>Datum: ____________</div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-2.5 text-xs text-slate-800 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-slate-700 shrink-0" />
          <span><b>Hinweis:</b> {ws.allowed}</span>
        </div>

        {/* Tasks */}
        <div className="space-y-7">
          {ws.tasks.map((task) => {
            const done = doneIds.includes(task.id);
            return (
              <section key={task.id} className="border border-slate-300 rounded-xl p-5 space-y-3.5 break-inside-avoid">
                <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-2.5">
                  <div className="flex items-start gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleToggle(task.id)}
                      className="print:hidden mt-0.5 cursor-pointer text-slate-500 hover:text-emerald-600"
                      title="Aufgabe als gelöst abhaken"
                    >
                      {done ? <CheckSquare className="w-5 h-5 text-emerald-600" /> : <Square className="w-5 h-5" />}
                    </button>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{task.title}</h3>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-900 text-white shrink-0">
                    {task.points} Punkte
                  </span>
                </div>

                <div className="space-y-1.5 text-sm text-slate-800 leading-relaxed">
                  {task.prompt.map((line, i) => (
                    <p key={i} className={i === 0 && !line.startsWith('a)') ? 'font-medium text-slate-900' : ''}>
                      {line}
                    </p>
                  ))}
                </div>

                {/* Blank Karo Drawing / Calculation Box for Printing */}
                {!showSolutions && (
                  <div className="pt-1 space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <PenTool className="w-3 h-3" /> {task.needsGrid ? 'Rechen- & Zeichenfeld (Diagramm / Rechnung)' : 'Antwortfeld'}
                    </div>
                    <div
                      className={`w-full rounded-lg border border-dashed border-slate-400 ${
                        task.needsGrid ? 'h-44 sf-paper-grid' : 'h-32 sf-paper-lined'
                      } bg-white`}
                    />
                  </div>
                )}

                {/* Model Solution Box */}
                {showSolutions && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-4 space-y-1.5 text-xs sm:text-sm text-emerald-950">
                    <div className="font-extrabold text-emerald-800 flex items-center gap-1.5">
                      <Award className="w-4 h-4" /> Musterlösung ({task.points} P.)
                    </div>
                    {task.solution.map((s, idx) => (
                      <p key={idx} className="leading-relaxed">{s}</p>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <div className="pt-3 border-t border-slate-300 flex items-center justify-between text-[11px] text-slate-500">
          <span>StudyFlow · Klausur-Arbeitsblatt ({ws.short})</span>
          <span>{showSolutions ? 'Musterlösungs-Fassung' : 'Druckvorlage (ohne Lösungen)'}</span>
        </div>
      </div>
    </div>
  );
}
