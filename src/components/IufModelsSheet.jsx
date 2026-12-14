import React, { useState } from 'react';
import {
  BookOpen, User, AlertTriangle, CheckCircle2, Circle, Printer, Filter, Layers, Maximize2, X, ChevronLeft, ChevronRight, FileText
} from 'lucide-react';
import { IufModelSvg } from './IufModelSvgs';
import { ProgressBar, useProgressList } from '../utils/progressStore';

const SLIDE_SOURCES = {
  kotter: 'Kap 1 · Einführung · Folie 37',
  bleicher: 'Kap 2 · St. Galler Modell · Folie 5',
  fiedler: 'Kap 3 · Führung · Folie 12',
  'hersey-blanchard': 'Kap 3 · Führung · Folie 13',
  'transformational-ai': 'Kap 3 · Führung · Folie 15',
  'eva-dupont-capm': 'Kap 4 Teil 1 · Wertorientierung · Folie 37',
  'schein-dcgk': 'Kap 4 Teil 2 · Governance & Kultur · Folie 27',
  'chandler-mintzberg-5p': 'Kap 5 Teil 1 · Strategie · Folie 11',
  'pestel-fiveforces-bias': 'Kap 5 Teil 2 · Analyse · Folie 11',
  'vrio-teece': 'Kap 5 Teil 2 · Analyse · Folie 15',
  'tows-gap': 'Kap 5 Teil 2 · Analyse · Folie 24',
  'ansoff-erfahrung': 'Kap 5 Teil 2 · Optionen · Folie 31',
  'bcg-mckinsey': 'Kap 5 Teil 2 · Optionen · Folie 40',
  'porter-wertkette-outpacing': 'Kap 5 Teil 2 · Optionen · Folie 53',
  'blue-ocean': 'Kap 5 Teil 2 · Optionen · Folie 54',
  'krones-china': 'Gastvortrag Krones AG · S. 1',
  'dunbar-harari': 'Skript Wörz-Hackenberg · Folie 14',
  'kultur-7': 'Skript Wörz-Hackenberg · Folie 24',
  'regional-models': 'Skript Wörz-Hackenberg · Folie 26',
  'orga-center': 'Skript Wörz-Hackenberg · Folie 49',
  'mintzberg-orga': 'Skript Wörz-Hackenberg · Folie 68',
  'dei-byrne': 'Skript Wörz-Hackenberg · Folie 82',
  'make-ally-buy-7s': 'Kap 5 Teil 3 · Umsetzung & Kontrolle · Folie 2',
  'hartmann-leadership': 'Gastvortrag Prof. Hartmann (04.12.2026) · Folie 35',
};

/**
 * IUF Modelle-Master-Blatt (Frau Prof. Leffers & Frau Prof. Wörz-Hackenberg)
 * Exakt im Stil des Graphen-Master-Blatts:
 * Jedes Modell mit Autor, Kernaussage, konkretem Klausur-Anwendungsbeispiel & Grenze/Falle.
 */

const IUF_MODELS = [
  // ===================== FRAU PROF. LEFFERS (17 Modelle) =====================
  {
    id: 'kotter',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 1',
    title: 'Management vs. Leadership (+ 3 Aspekte der Führung)',
    author: 'John P. Kotter (1990) · Dietger Hahn',
    accent: 'cyan',
    core: 'Management = Komplexität beherrschen (Planen, Budgetieren, Organisieren, Kontrollieren). Leadership = Wandel gestalten (Richtung vorgeben, Menschen ausrichten, motivieren). Dazu 3 Aspekte: Institutionell (wer führt?), Funktional (was tun sie?), Prozessual (wie läuft Führung ab?).',
    example: 'Bayer DSO (Dynamic Shared Ownership): 90-Tage-Planungszyklen & 50 % weniger Ebenen = Management/Struktur. Kulturwandel „vom Chef zum Coach“ & neue Vision = Leadership!',
    limit: 'Beide sind komplementär nötig: Starkes Leadership ohne Management führt ins Chaos; starkes Management ohne Leadership erstarrt in Bürokratie.',
  },
  {
    id: 'bleicher',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 2',
    title: 'St. Galler Management-Modell (9-Felder-Matrix)',
    author: 'Knut Bleicher (1991)',
    accent: 'cyan',
    core: '3 Ebenen × 3 Dimensionen (Strukturen · Aktivitäten · Verhalten) = 9 Felder. Merkwort L-E-E für die 3 Zielgrößen: Normativ → Legitimität · Strategisch → Effektivität („richtige Dinge tun“) · Operativ → Effizienz („Dinge richtig tun“).',
    example: 'Bayer DSO: 50 % weniger Ebenen = Strategisch/Strukturen · 90-Tage-Zyklen = Operativ/Strukturen (NICHT strategisch!) · Werte LIFE = Normativ/Verhalten. Horizontale Integration: Struktur scheitert, wenn Verhalten (Chef → Coach) nicht mitzieht!',
    limit: 'Stark konzeptionell/deskriptiv — liefert keine exakten Kennzahlen oder Reihenfolge bei Zielkonflikten (z. B. kurzfristiger Kostendruck vs. langfristige Kultur bei Bayer).',
  },
  {
    id: 'fiedler',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 3',
    title: 'Kontingenzmodell der Führung (8 Oktanten)',
    author: 'Fred E. Fiedler (1967)',
    accent: 'cyan',
    core: 'Führungsstil ist FIX in der Persönlichkeit (gemessen über LPC-Score: ≤57 aufgabenorientiert, ≥64 beziehungsorientiert) → Situation anpassen! 3 Faktoren in fester Rangfolge: 1. Führer-Mitarbeiter-Beziehung · 2. Aufgabenstruktur · 3. Positionsmacht. Oktant 1–3 & 8 = Aufgabe · Oktant 4–7 = Beziehung.',
    example: 'Neues Bayer-KI-Team: Beziehung gut + Aufgabenstruktur niedrig (neues Thema) + Positionsmacht schwach = Oktant 4 → BEZIEHUNGSORIENTIERTE Führungskraft nötig!',
    limit: 'Annahme eines völlig starren Führungsstils ist empirisch umstritten; LPC-Score schwer messbar & in der Praxis kann man nicht ständig Chefs austauschen.',
  },
  {
    id: 'hersey-blanchard',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 3',
    title: 'Situatives Führen (Reifegradmodell)',
    author: 'Paul Hersey & Ken Blanchard (1969)',
    accent: 'cyan',
    core: 'Gegenentwurf zu Fiedler: Führungsstil ist FLEXIBEL und passt sich dem Reifegrad (Können + Wollen) des Mitarbeiters an: R1 → S1 (Unterweisen) · R2 → S2 (Verkaufen/Coachen) · R3 → S3 (Beteiligen) · R4 → S4 (Delegieren).',
    example: 'Bayer DSO: Erfahrene Forscher-Teams (R4) bekommen hohe Eigenverantwortung (S4 Delegieren), während Berufseinsteiger klare Anleitung (S1/S2) brauchen.',
    limit: 'Schwierige objektive Einschätzung des Reifegrads im Alltag; bei gemischten Teams entstehen schnell unterschiedliche Behandlungen (Fairness-Konflikte).',
  },
  {
    id: 'transformational-ai',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 3',
    title: 'Transformationale Führung (4 I’s) & EU AI Act',
    author: 'Bernard Bass & Bruce Avolio (1994)',
    accent: 'cyan',
    core: '4 I’s: Idealized Influence (Vorbild), Inspirational Motivation (Vision), Intellectual Stimulation (Innovation), Individualized Consideration (individuelle Förderung). EU AI Act: Verbotene KI (Emotionserkennung) seit 02/2025 · Transparenz 08/2026 · Hochrisiko HR ab 12/2027.',
    example: 'Bayer DSO braucht echte Vorbilder im Management (Idealized Influence), sonst bleibt der Wandel vom Chef zum Coach ein Lippenbekenntnis.',
    limit: 'Gefahr von Personenkult/Überforderung („Dark Side“ charismatischer Führung); ersetzt kein sauberes operatives Tagesgeschäft (transaktionale Basis bleibt nötig).',
  },
  {
    id: 'eva-dupont-capm',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 4.1–4.2',
    title: 'Wertorientierte Führung: DuPont, EVA, CAPM & DCF',
    author: 'DuPont · Stern Stewart (EVA) · Alfred Rappaport (DCF) · Sharpe (CAPM)',
    accent: 'cyan',
    core: 'ROI (DuPont) = Umsatzrendite × Kapitalumschlag. EVA = NOPAT − (WACC × NOA) = (ROIC − WACC) × NOA. CAPM: k_e = r_f + β · (r_m − r_f). DCF: Barwert aller Free Cash-Flows + Restwert − Fremdkapital = Shareholder Value.',
    example: 'Mietshaus-/Bayer-Falle: NOPAT = 80 Mio. €, NOA = 1.000 Mio. €, WACC = 10 % → Kapitalkosten = 100 Mio. € → EVA = −20 Mio. €! Trotz 80 Mio. € Bilanzgewinn wird Wert VERNICHTET!',
    limit: 'DuPont ignoriert Kapitalkosten & Risiko (reine Buchwerte). DCF/Restwert reagiert extrem sensibel auf kleine Änderungen beim WACC; EVA ist einperiodig (Gefahr kurzfristigen Investitionsstopps).',
  },
  {
    id: 'schein-dcgk',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 4.3–4.5',
    title: 'Unternehmenskultur (3 Ebenen) & Corporate Governance (DCGK)',
    author: 'Edgar H. Schein (1985) · Deutscher Corporate Governance Kodex',
    accent: 'cyan',
    core: 'Schein 3 Ebenen (Eisberg): 1. Artefakte (sichtbar: Büros, Dresscode) · 2. Bekundete Werte (Leitbild, LIFE) · 3. Grundannahmen (unsichtbar, tief verankert). DCGK: Muss (Gesetz) · Soll („Comply or Explain“ § 161 AktG) · Sollte (Anregung).',
    example: 'Boeing 737 MAX: Auf dem Papier stand „Sicherheit zuerst“ (Ebene 2), aber die echte Grundannahme (Ebene 3) war „Kosten & Zeitdruck über alles“! Bayer Vision: „Health for all, Hunger for none“ · Mission: „Science for a better life“.',
    limit: 'Ebene 3 (Grundannahmen) lässt sich nicht per Vorstandsbeschluss über Nacht ändern — Kulturwandel dauert Jahre und scheitert ohne gelebtes Vorbild.',
  },
  {
    id: 'chandler-mintzberg-5p',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.1',
    title: 'Strategiebegriff, 5 P der Strategie & KKV',
    author: 'Alfred Chandler (1962) · Henry Mintzberg (1987) · Backhaus/Voeth (KKV)',
    accent: 'cyan',
    core: 'Chandler = rationaler Plan vs. Mintzberg = Muster (Realisierte Strategie = Bewusst + Emergent). 5 P: Plan · Ploy · Pattern · Position · Perspective. KKV muss aus Kundensicht (1) wichtig, (2) wahrgenommen und (3) dauerhaft verteidigbar sein.',
    example: 'Emergent: Honda USA 1959 (Plan große Maschinen scheiterte → kleine Super Cub wurde Welterfolg!). 5 P: Plan (VW 2030), Ploy (Spielzug), Pattern (IKEA Flachpaket), Position (Aldi/Miele), Perspective (Apple Design).',
    limit: 'Reine Planung (Chandler) versagt bei plötzlichen Krisen; rein emergentes Handeln (Mintzberg) droht richtungslos zu werden.',
  },
  {
    id: 'pestel-fiveforces-bias',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.2',
    title: 'PESTEL, Five Forces & Hindsight Bias (Pre-Mortem)',
    author: 'Michael E. Porter (1979) · Baruch Fischhoff (1975) · Gary Klein (2007)',
    accent: 'cyan',
    core: 'Außenanalyse von grob nach fein: PESTEL (globale Umwelt) → Porters Five Forces (5 Branchenkräfte: Rivalität, neue Anbieter, Substitute, Kunden-, Lieferantenmacht) → Strategische Gruppen. Hindsight Bias = Rückschaufehler → Gegenmittel Pre-Mortem!',
    example: 'PESTEL: US-Zölle 2025/26. Five Forces: Streaming-Markt (hohe Rivalität, niedrige Wechselkosten). Hindsight Bias Rollenspiel: Daimler Truck China 2022 → Annahmen vorher dokumentieren & Pre-Mortem durchführen!',
    limit: 'Five Forces ist eine statische Momentaufnahme — unterschätzt digitale Ökosysteme, Kooperationen (Komplementoren) und schnelle Disruption.',
  },
  {
    id: 'vrio-teece',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.2',
    title: 'VRIO-Modell (5 Stufen) & Dynamic Capabilities',
    author: 'Jay B. Barney (1991) · David J. Teece (1997)',
    accent: 'cyan',
    core: 'VRIO prüft interne Ressourcen: Valuable · Rare · Inimitable · Organized. 5 Stufen: Nachteil → Gleichheit → vorübergehend → UNGENUTZTER Vorteil (O=Nein!) → dauerhafter Vorteil. Dynamic Capabilities: Sensing → Seizing → Transforming.',
    example: 'VRIO-Falle (O=Nein): Xerox PARC erfand Computermaus & GUI, war aber nicht organisiert sie zu vermarkten → Apple & Microsoft machten das Geschäft! Dynamic Capabilities: Netflix (DVD → Streaming → Originals → Werbe-Abo).',
    limit: 'VRIO ist statisch (Ressourcen können über Nacht wertlos werden, z. B. Verbrenner-Know-how) — genau deshalb ergänzt Teece es um Dynamic Capabilities.',
  },
  {
    id: 'tows-gap',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.2',
    title: 'SWOT → TOWS-Matrix & Gap-Analyse',
    author: 'Heinz Weihrich (1982) · Igor Ansoff (Gap)',
    accent: 'cyan',
    core: 'SWOT ist nur eine Bestandsaufnahme (noch keine Strategie!). Erst TOWS kombiniert systematisch: SO (Ausbauen) · WO (Aufholen) · ST (Absichern) · WT (Vermeiden). Gap-Analyse misst die Lücke zwischen Ziel- und Basisentwicklung.',
    example: 'TOWS: Mercedes-Benz 2026 (Luxusmarke + E-Transformation). Gap-Analyse: Bayer Xarelto-Patentklippe mit −1 bis −1,5 Mrd. € Umsatzverlust → strategische Lücke schließen!',
    limit: 'Ohne harte Daten wird SWOT/TOWS schnell zu subjektiven Wunschlisten ohne Priorisierung oder Finanzierungsprüfung.',
  },
  {
    id: 'ansoff-erfahrung',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.3',
    title: 'Ansoff-Wachstumsmatrix & 80-%-Erfahrungskurve',
    author: 'Igor Ansoff (1957) · Bruce Henderson / BCG (1968)',
    accent: 'cyan',
    core: 'Ansoff 4 Felder (steigendes Risiko): Marktdurchdringung (alt/alt) · Marktentwicklung (alt/neu) · Produktentwicklung (neu/alt) · Diversifikation (neu/neu). 80-%-Erfahrungskurve: Jede Verdopplung der kumulierten Stückzahl senkt reale Stückkosten potenziell um 20 %.',
    example: 'Netflix alle 4 Felder: Passwort-Ende (Durchdringung) · Werbe-Abo/190 Länder (Marktentwicklung) · Originals/Sport (Produktentwicklung) · Handyspiele (Diversifikation). Warnung: LEGO 2004! 80-%-Kurve: 1.000→100 € · 2.000→80 € · 4.000→64 € · 8.000→51 €.',
    limit: 'Erfahrungskurve greift NICHT automatisch (erfordert aktives Management) und verliert bei Technologiebrüchen sofort ihren Wert.',
  },
  {
    id: 'bcg-mckinsey',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.3',
    title: 'BCG-Matrix & GE/McKinsey 9-Felder-Portfolio',
    author: 'Boston Consulting Group (1970) · McKinsey / General Electric',
    accent: 'cyan',
    core: 'BCG (Marktwachstum × rel. Marktanteil, x-Achse HOCH links → NIEDRIG rechts!): Stars (investieren), Cash Cows (abschöpfen), Question Marks (selektieren), Poor Dogs (desinvestieren). McKinsey erweitert auf mehrdimensionale Marktattraktivität × Wettbewerbsstärke.',
    example: 'Apple BCG: Services = Star, iPhone/Mac = Cash Cow, Vision Pro = Question Mark, iPod = Poor Dog. Bayer McKinsey (Folie 45): Pharma = Wachsen/Selektiv · Crop Science = Selektiv/Halten · Consumer Health = Abschöpfen/Carve-out.',
    limit: '6 BCG-Grenzen (Folie 43): schwierige Marktabgrenzung (BMW), ignoriert Verbundeffekte (ohne Cash Cow iPhone kein Star Services!), selbsterfüllende Prophezeiung beim Totsparen.',
  },
  {
    id: 'porter-wertkette-outpacing',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.3',
    title: 'Wettbewerbsstrategien, Wertkette („Fit“) & Outpacing',
    author: 'Michael E. Porter (1980/1996) · Xavier Gilbert & Paul Strebel (1987)',
    accent: 'cyan',
    core: 'Porter: Kostenführerschaft vs. Differenzierung (gesamt oder Fokus) — dazwischen = „Stuck in the Middle“! Wertkette: 5 primäre + 4 unterstützende Aktivitäten brauchen „Fit“. Outpacing kombiniert erst Kosten-, dann Differenzierungsvorteile zeitlich nacheinander.',
    example: 'Kosten: Aldi, Ryanair (nur B737, 25 Min Boden), Shein (100–200 Stück Testauflagen). Differenzierung: Apple, Miele, Lufthansa. Stuck in the Middle: Galeria (3 Insolvenzen!). Outpacing: Toyota → Lexus, BYD → Denza. Hybrid-Fit: ZARA.',
    limit: 'Porters strenges „Entweder-Oder“ wird in der Praxis durch digitale Hybride (ZARA, Toyota/Lexus) zunehmend aufgebrochen.',
  },
  {
    id: 'blue-ocean',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.3',
    title: 'Blue Ocean Strategy (ERRC-Raster)',
    author: 'W. Chan Kim & Renée Mauborgne (2005)',
    accent: 'cyan',
    core: 'Value Innovation: Gleichzeitig Kundennutzen ERHÖHEN und Kosten SENKEN statt Preiskampf im „Red Ocean“. ERRC-Raster: Eliminieren · Reduzieren · Steigern · Neu schaffen.',
    example: 'Cirque du Soleil: Eliminierte teure Tiere & Stars, steigerte Theater-/Kunst-Atmosphäre → neuer zahlungskräftiger Markt ohne klassische Zirkus-Konkurrenz.',
    limit: 'Erfolgreiche blaue Ozeane ziehen extrem schnell Nachahmer an und färben sich rasch rot; hohes Risiko, dass der neue Markt nicht angenommen wird.',
  },
  {
    id: 'krones-china',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Gastvortrag',
    title: 'Strategische Antworten auf China-Wettbewerb (Krones AG)',
    author: 'Dr. Josef Plank (CSO Krones AG · Gastvortrag)',
    accent: 'cyan',
    core: '3 China-Treiber: (1) Inländische Überkapazitäten, (2) höhere Margen im Ausland, (3) 15. Fünfjahresplan (2026–2030, Ziel Weltspitze 2035). 4 strategische Antworten: 1. Upgrade Premium (TCO) · 2. Value-Zweitmarke · 3. Pay-per-use · 4. New Business.',
    example: 'Krones argumentiert im Premium-Feld über TCO = CAPEX + OPEX (Lebenszykluskosten). Industrie-Vorbilder für Value-Zweitmarken: Jungheinrich „AntOn“ (mit EP Equipment) & ENGEL „WINTEC“!',
    limit: 'Zweitmarke birgt Kannibalisierungsrisiko fürs Premium-Kerngeschäft; reine Premium-Nische schrumpft, wenn chinesische Anbieter qualitativ schnell aufholen.',
  },
  {
    id: 'make-ally-buy-7s',
    prof: 'leffers',
    badge: 'Frau Prof. Leffers · Kap. 5.4–5.5',
    title: 'Make, Ally or Buy, McKinsey 7-S & Strategische Kontrolle',
    author: 'Capron/Mitchell (2012) · Peters/Waterman (1982) · Steinmann/Schreyögg (2013)',
    accent: 'cyan',
    slide: 'lesson-slides/iuf-11-1.jpg',
    core: '3 Strategie-Wege: Make (organisch: langsam, hohe Kontrolle, Risiko verteilt) · Ally (Kooperation: Allianz, Joint Venture, Ökosystem, Lizenz/Franchising — Kontrolle & Risiko geteilt) · Buy (Akquisition/M&A: schnell, hohe Kosten auf einen Schlag). 7-S-Modell: Hart (leicht änderbar: Strategy, Structure, Systems) vs. Weich (schwer änderbar: Shared Values, Style, Staff, Skills). 3 Kontrollformen ab Planungsbeginn: Prämissenkontrolle, Durchführungskontrolle, Strategische Überwachung.',
    example: 'Make: Amazon AWS (Gegenbeispiel: VW Cariad zu langsam → 2024 JV mit Rivian = Ally). Ally: Star Alliance, Catena-X, McDonald’s. Buy: Siemens/Altair; M&A-Warnungen: Bayer/Monsanto (63 Mrd. $), Daimler-Chrysler. 7-S: Bayer DSO verändert Struktur, Systeme, Stil & Kultur zugleich. Prämissenkontrolle: Wegfall E-Auto-Umweltbonus 12/2023 (−27 % Neuzulassungen 2024).',
    limit: 'M&A scheitert am häufigsten an KULTUR & Integration (nicht nur am Kaufpreis). Im 7-S-Modell verpuffen neue Organigramme („harte S“), wenn „weiche S“ nicht mitziehen („Culture eats strategy for breakfast“). Kontrolle beginnt NICHT erst am Ende!',
  },

  // ===================== FRAU PROF. WÖRZ-HACKENBERG (7 Modelle) =====================
  {
    id: 'dunbar-harari',
    prof: 'woerz',
    badge: 'Frau Prof. Wörz-Hackenberg · Teil 1',
    title: 'Dunbar’s Number & Gemeinsame Fiktionen',
    author: 'Robin Dunbar (1992) · Yuval Noah Harari („Sapiens“)',
    accent: 'violet',
    core: 'Kognitives Limit unseres Gehirns: Bis ca. 150 Menschen (Dunbar) funktioniert Zusammenarbeit informell durch Sprache, Klatsch & persönliches Vertrauen. Ab >150 Fremden braucht eine Organisation gemeinsame „Fiktionen“ (Harari: Vision, Werte, Marke, Regeln) → daraus entsteht Unternehmenskultur!',
    example: 'Ein 30-Personen-Startup braucht kaum Handbücher (alle kennen sich). Ein Konzern mit 100.000 Mitarbeitern (Bayer, Siemens) hält nur durch gemeinsame Kultur, Marke & Spielregeln zusammen.',
    limit: 'Die 150-Personen-Grenze ist ein biologischer Richtwert, keine harte gesetzliche Schwelle; digitale Tools verändern Kommunikation, ersetzen aber kein Vertrauen.',
  },
  {
    id: 'kultur-7',
    prof: 'woerz',
    badge: 'Frau Prof. Wörz-Hackenberg · Teil 1',
    title: 'Die 7 Funktionen von Unternehmenskultur (O-S-M-I-K-V-L)',
    author: 'Organisationskultur-Ansatz (Vorlesung Wörz-Hackenberg)',
    accent: 'violet',
    core: 'Merkwort O-S-M-I-K-V-L: Orientierung · Sinnstiftung · Motivation · Integration · Koordination · Vereinfachung · Legitimation. Starke Kultur spart teure formale Kontrollen.',
    example: 'Bei neuen Mitarbeitern sorgt Kultur für schnelle Orientierung und Koordination, ohne dass für jeden Handgriff ein Vorgesetzter gefragt werden muss.',
    limit: 'Zu starke, starre Kulturen erzeugen Gruppendenken („das haben wir schon immer so gemacht“) und blockieren notwendigen Wandel oder Innovationen!',
  },
  {
    id: 'regional-models',
    prof: 'woerz',
    badge: 'Frau Prof. Wörz-Hackenberg · Teil 1',
    title: '4 Regional Models of Organizing',
    author: 'International Comparative Management (Vorlesung Wörz-Hackenberg)',
    accent: 'violet',
    core: '1. Investor Model (US/UK: Shareholder-Fokus, kurzfristige Finanzmärkte) · 2. Chinese Family Business (Guanxi-Netzwerke, familiäre Kontrolle) · 3. Japanese Keiretsu (Main Bank, Überkreuzbeteiligungen, sehr sozial/langfristig) · 4. German Codetermination (Mitbestimmung, dualistisches Board, Konsens).',
    example: 'Schwellenwerte in Deutschland: HinSchG ab 50 MA · DrittelbG >500 MA · CSRD >1.000 MA · paritätische Mitbestimmung (MitbestG) >2.000 MA.',
    limit: 'Kein Modell ist universell „am besten“ — jedes hat Trade-offs zwischen Geschwindigkeit (US/China) und langfristiger Stabilität/Sozialfrieden (DE/Japan).',
  },
  {
    id: 'orga-center',
    prof: 'woerz',
    badge: 'Frau Prof. Wörz-Hackenberg · Teil 2',
    title: 'Organisationsformen & Center-Autonomie',
    author: 'Klassische Organisationslehre (Vorlesung Wörz-Hackenberg)',
    accent: 'violet',
    core: 'Einlinie (1 Chef): funktional, Stablinie (Stäbe OHNE Weisung!), divisional (Sparten!). Mehrlinie (mehrere Chefs): Matrix, Tensor. Center-Autonomie steigt: Cost → Revenue → Profit → Investment Center (erst hier Investitionsentscheidung!).',
    example: 'Klausur-Falle: Divisionale Spartenorganisation ist EINLINIE (nicht Mehrlinie!). Und informelle Organisation (Flurfunk/Netzwerke) niemals verbieten — sie ist ein wichtiges Korrektiv!',
    limit: 'Matrix bringt hohe Spezialisierung, führt aber oft zu Kompetenzkonflikten und langsamen Entscheidungen („Diener zweier Herren“).',
  },
  {
    id: 'mintzberg-orga',
    prof: 'woerz',
    badge: 'Frau Prof. Wörz-Hackenberg · Teil 2',
    title: 'Konfigurationen & 5+1 Bausteine („Kein One fits all“)',
    author: 'Henry Mintzberg (1979)',
    accent: 'violet',
    core: 'Jede Organisation besteht aus 5+1 Bausteinen: Strategische Spitze · Mittellinie · Operativer Kern · Technostruktur · Hilfsstab (+ Ideologie/Kultur). Je nach Größe, Alter, Technik & Umwelt passt eine andere Struktur — es gibt KEIN „One fits all“!',
    example: 'Eine Fast-Food-Kette braucht hohe Standardisierung (Maschinenbürokratie), eine KI-Forschungsfirma dagegen flexible Projektteams (Adhokratie).',
    limit: 'Reale Großkonzerne sind meist Mischformen (Hybride) — reine Idealtypen kommen selten vor.',
  },
  {
    id: 'dei-byrne',
    prof: 'woerz',
    badge: 'Frau Prof. Wörz-Hackenberg · Teil 2',
    title: 'DEI: Diversity, Equity, Inclusion & Kritik',
    author: 'Donn Byrne (Similarity-Attraction) · Frank Dobbin & Alexandra Kalev (HBR)',
    accent: 'violet',
    core: 'Similarity-Attraction-Effekt (Byrne): Menschen fühlen sich automatisch zu Ähnlichen hingezogen → diverse Teams haben mehr Kreativität, aber anfangs oft mehr Reibung. Dobbin & Kalev: Zwangstrainings erzeugen Gegenwehr → besser freiwillige Programme für ALLE öffnen!',
    example: 'In einem internationalen Projektteam bewusst gemeinsame Ziele & Schnittmengen betonen (Wir-Gefühl), statt nur Unterschiede herauszustellen; Mentoring für alle öffnen.',
    limit: 'Diversity allein verbessert Leistung nicht automatisch — ohne echte Inclusion und psychologische Sicherheit steigen Konflikte und Fluktuation.',
  },
  {
    id: 'hartmann-leadership',
    prof: 'woerz',
    badge: 'Gastvortrag · Prof. Dr. Julia Hartmann (04.12.2026)',
    title: 'New Leadership, Toxic Triangle & AI-driven Leadership',
    author: 'Bergmann (2019) · Lang & Rybnikova (2021) · Kunz et al. (2025) · Hambrick & Mason (UET) · Barney (RBV)',
    accent: 'violet',
    slide: 'lesson-slides/iuf-12-2.jpg',
    core: 'New Work (Bergmann: Sinn, Partizipation & Eigenverantwortung — mehr als Homeoffice!) trifft 5 moderne Führungsansätze: Transformational (4 I’s), Destructive Leadership (Toxic Triangle: destruktive FK + anfällige Geführte + förderliches Umfeld), Ethical Leadership (Moral Person + Moral Manager), Digital Leadership (Führen auf Distanz, Effort-Recovery) & AI-driven Leadership (hybride Mensch-KI-Teams; 3 Theorien: UET, RBV, NIT).',
    example: 'Toxic Triangle: Destruktive Führung entsteht erst im Zusammenspiel mit anfälligen Mitarbeitenden und fehlenden Kontrollen im Umfeld. Digital Leadership (Kunz et al. 2025): Technologiegestützte Arbeit außerhalb der Arbeitszeit (TASW) gefährdet Erholung → Führungskräfte müssen klare Erreichbarkeits-Grenzen setzen!',
    limit: 'New Work ≠ „nur Homeoffice“; destruktive Führung erfordert systematisches, wiederholtes Verhalten (nicht einen einmaligen schlechten Tag). KI ersetzt Führung nicht, sondern verschiebt sie hin zu Sinnstiftung, ethischer Steuerung & kritischem Hinterfragen.',
  },
];

const ACCENT_STYLE = {
  cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35',
  violet: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
};

export default function IufModelsSheet() {
  const [filter, setFilter] = useState('all'); // all | leffers | woerz
  const [visualMode, setVisualMode] = useState('slide'); // slide (Original-Folie!) | svg (Kompakt-Schaubild)
  const [focusMode, setFocusMode] = useState(true); // Ruhig: 1 Modell auf einmal (Standard) vs. Alle
  const [focusIdx, setFocusIdx] = useState(0);
  const [zoomModel, setZoomModel] = useState(null);
  const { ids: doneIds, toggle: toggleDone } = useProgressList('iuf_models_master');

  const slideUrl = (model) =>
    model.slide
      ? `${import.meta.env.BASE_URL}${model.slide}`
      : `${import.meta.env.BASE_URL}iuf-slides/${model.id}.jpg`;

  const visible = filter === 'all' ? IUF_MODELS : IUF_MODELS.filter((m) => m.prof === filter);
  const leffersCount = IUF_MODELS.filter((m) => m.prof === 'leffers').length;
  const woerzCount = IUF_MODELS.filter((m) => m.prof === 'woerz').length;
  const safeIdx = Math.min(focusIdx, Math.max(0, visible.length - 1));
  const renderedList = focusMode ? [visible[safeIdx]].filter(Boolean) : visible;

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* Hero Header — 1:1 im Stil des Graphen-Master-Blatts */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#131c31] to-[#111827] border border-cyan-400/25 p-5 sm:p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Layers className="w-3.5 h-3.5" /> IUF Visuelles Modelle-Master-Blatt · {IUF_MODELS.length} Schaubilder
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              IUF Modelle visualisiert (Frau Prof. Leffers &amp; Frau Prof. Wörz-Hackenberg)
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl">
              Jedes der <strong>{IUF_MODELS.length} Modelle</strong> mit eigenem <strong>Schaubild zum Ranzoomen</strong>, <strong>Autor</strong>, <strong>Anwendungsbeispiel</strong> &amp; <strong>Grenze</strong>.
            </p>
          </div>
          <div className="print:hidden flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setVisualMode((v) => (v === 'slide' ? 'svg' : 'slide'))}
              className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 ${
                visualMode === 'slide'
                  ? 'bg-sky-500 text-slate-950 border-sky-300'
                  : 'bg-white/[0.08] text-slate-200 border-white/15 hover:bg-white/[0.14]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {visualMode === 'slide' ? 'Original-Folie: AN' : 'Auf Original-Folie wechseln'}
            </button>
            <button
              type="button"
              onClick={() => setFocusMode((v) => !v)}
              className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                focusMode
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                  : 'bg-white/[0.08] text-slate-200 border-white/15 hover:bg-white/[0.14]'
              }`}
            >
              {focusMode ? `Alle ${IUF_MODELS.length} gleichzeitig zeigen` : 'Ruhig: 1 Modell auf einmal'}
            </button>
            <button
              type="button"
              onClick={() => { setFocusMode(false); setTimeout(() => window.print(), 100); }}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 shadow-lg shadow-cyan-500/25"
            >
              <Printer className="w-4 h-4" /> Als DIN-A4 drucken / PDF
            </button>
          </div>
        </div>

        {/* Filter Bar: Dozentin */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-white/10">
          <span className="text-xs font-semibold text-slate-400 inline-flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Teilbereich:
          </span>
          {[
            { id: 'all', label: `Alle Modelle (${IUF_MODELS.length})` },
            { id: 'leffers', label: `Frau Prof. Leffers (${leffersCount})` },
            { id: 'woerz', label: `Frau Prof. Wörz-Hackenberg (${woerzCount})` },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => { setFilter(f.id); setFocusIdx(0); }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                filter === f.id
                  ? 'bg-cyan-500 text-slate-950 shadow-sm'
                  : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Dauerhaft gespeicherte Progress-Bar */}
        <div className="mt-4">
          <ProgressBar
            done={IUF_MODELS.filter((m) => doneIds.includes(m.id)).length}
            total={IUF_MODELS.length}
            label="IUF Modelle-Fortschritt (dauerhaft gespeichert)"
            color="#06b6d4"
          />
        </div>
      </div>

      {/* Ruhige 1-Modell-Navigation */}
      {focusMode && visible.length > 0 && (
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFocusIdx((i) => (i - 1 + visible.length) % visible.length)}
            className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <select
            value={safeIdx}
            onChange={(e) => setFocusIdx(Number(e.target.value))}
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0d1424] border border-white/15 text-sm font-bold text-white outline-none focus:border-cyan-400 cursor-pointer"
          >
            {visible.map((m, i) => (
              <option key={m.id} value={i}>
                {i + 1} / {visible.length} — {m.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setFocusIdx((i) => (i + 1) % visible.length)}
            className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Karten-Ansicht (1 fokussiert ODER 2-spaltig alle) */}
      <div className={focusMode ? 'max-w-3xl mx-auto' : 'grid grid-cols-1 lg:grid-cols-2 gap-5'}>
        {renderedList.map((m) => {
          const num = visible.findIndex((x) => x.id === m.id) + 1;
          return (
            <article
              key={m.id}
              className="rounded-3xl bg-[#0d1424]/95 border border-white/10 p-5 sm:p-6 flex flex-col gap-4 shadow-xl break-inside-avoid"
            >
              {/* Header + Autor */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${ACCENT_STYLE[m.accent]}`}>
                    {m.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-500">#{num} / {visible.length}</span>
                    <button
                      type="button"
                      onClick={() => toggleDone(m.id)}
                      className={`print:hidden px-2.5 py-1 rounded-xl text-[11px] font-extrabold border inline-flex items-center gap-1 transition cursor-pointer ${
                        doneIds.includes(m.id)
                          ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                          : 'bg-white/[0.06] text-slate-300 border-white/15 hover:bg-emerald-500/20 hover:text-emerald-200'
                      }`}
                    >
                      {doneIds.includes(m.id) ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
                      {doneIds.includes(m.id) ? 'Sitzt ✓' : 'Abhaken'}
                    </button>
                  </div>
                </div>
                <h2 className="text-xl font-extrabold text-white leading-snug">{m.title}</h2>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-violet-500/15 border border-violet-400/35 text-xs font-bold text-violet-200">
                  <User className="w-3.5 h-3.5 text-violet-300 shrink-0" />
                  <span>Autor: {m.author}</span>
                </div>
              </div>

              {/* Original-Vorlesungsfolie ODER Kompakt-Schaubild (Klick zum Ranzoomen!) */}
              <div
                onClick={() => setZoomModel(m)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoomModel(m); } }}
                className={`group relative rounded-2xl border overflow-hidden cursor-zoom-in transition shadow-inner ${
                  visualMode === 'slide'
                    ? 'border-sky-400/45 bg-white p-1.5'
                    : 'border-slate-700/70 hover:border-cyan-400/60 p-3 bg-[#090f1d]'
                }`}
                style={
                  visualMode === 'slide'
                    ? undefined
                    : {
                        backgroundImage: 'radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                      }
                }
              >
                <div className="print:hidden absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-950/90 text-sky-200 border border-sky-400/40 text-[10.5px] font-bold shadow-lg">
                  <FileText className="w-3 h-3" /> {SLIDE_SOURCES[m.id] || m.badge}
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setZoomModel(m); }}
                  className="print:hidden absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-950/90 hover:bg-cyan-500 text-cyan-200 hover:text-slate-950 border border-cyan-400/40 text-[11px] font-extrabold shadow-lg transition cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" /> Zoom
                </button>
                {visualMode === 'slide' ? (
                  <img
                    src={slideUrl(m)}
                    alt={`Original-Folie: ${m.title}`}
                    loading="lazy"
                    className="w-full h-auto rounded-xl object-contain bg-white"
                  />
                ) : (
                  <div className="[&>svg]:!h-48 sm:[&>svg]:!h-52 transition-transform duration-200 group-hover:scale-[1.01]">
                    <IufModelSvg id={m.id} />
                  </div>
                )}
              </div>

              {/* 1. Kernaussage */}
              <div className="rounded-2xl bg-sky-500/[0.07] border border-sky-400/25 p-3.5 space-y-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Kurz erklärt
                </div>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{m.core}</p>
              </div>

              {/* 2. Anwendungsbeispiel */}
              <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/30 p-3.5 space-y-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Anwendungsbeispiel (Klausur)
                </div>
                <p className="text-xs sm:text-sm text-emerald-50/95 leading-relaxed">{m.example}</p>
              </div>

              {/* 3. Grenze / Kritik */}
              <div className="rounded-2xl bg-amber-500/[0.08] border border-amber-400/30 p-3.5 mt-auto space-y-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" /> Grenze &amp; Klausur-Kritik
                </div>
                <p className="text-xs sm:text-sm text-amber-50/90 leading-relaxed">{m.limit}</p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Zoom Lightbox */}
      {zoomModel && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setZoomModel(null)}
        >
          <div
            className="max-w-4xl w-full rounded-3xl bg-[#0b1222] border border-cyan-400/40 p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-cyan-300">{zoomModel.badge} · {zoomModel.author}</div>
                <h3 className="text-lg font-extrabold text-white">{zoomModel.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setZoomModel(null)}
                className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 border border-rose-400/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-white border border-slate-700/70 p-2 max-h-[72vh] overflow-auto">
              {visualMode === 'slide' ? (
                <img
                  src={slideUrl(zoomModel)}
                  alt={`Original-Folie: ${zoomModel.title}`}
                  className="w-full h-auto rounded-xl"
                />
              ) : (
                <div className="bg-[#090f1d] p-4 rounded-xl [&>svg]:!w-full [&>svg]:!h-auto">
                  <IufModelSvg id={zoomModel.id} />
                </div>
              )}
            </div>
            <p className="text-sm text-emerald-100 leading-relaxed">
              <strong className="text-emerald-300">Beispiel:</strong> {zoomModel.example}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
