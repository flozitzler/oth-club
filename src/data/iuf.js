export const iufSubject = {
  id: 'iuf',
  short: 'IUF',
  name: 'Internationale Unternehmensführung',
  prof: 'Prof. Leffers & Prof. Wörz-Hackenberg',
  color: '#6366f1',
  gradient: 'from-indigo-500 to-violet-600',
  badge: 'Closed Book · 90 Min',
  examInfo: 'Eine gemeinsame Klausur (Leffers + Wörz), 90 Min, Closed Book, Deutsch (90 % Note)',
  profTip: 'Leffers-Schema (12 P.): 1. Modell + Autor → 2. Begründete Zuordnung („weil…“) → 3. Bayer-DSO-Bezug (zählt doppelt!) → 4. Grenze am Beispiel Bayer. Wörz-Faden: Sprache (≤150 Dunbar) → Fiktionen (Harari) → Kultur → kein „one fits all“!',
  videoKey: 'iuf',
  officialPdfs: [
    { label: 'Leffers Kap. 1 – Einführung: Was heißt Unternehmen führen?', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 1 - Einführung - Was heißt Unternehmen führen.pdf' },
    { label: 'Leffers Kap. 2 – St. Galler Management-Modell', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 2 - St. Galler Management-Modell.pdf' },
    { label: 'Leffers Kap. 3 – Managementkompetenz und Führung', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 3 - Managementkompetenz und Führung.pdf' },
    { label: 'Leffers Kap. 4 (Teil 1) – Normatives Management & Wertorientierung', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 4 - Normatives Management (Teil 1).pdf' },
    { label: 'Leffers Kap. 4 (Teil 2) – Verfassung, Governance, Kultur, ESG', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 4 - Normatives Management (Teil 2).pdf' },
    { label: 'Leffers Kap. 5 (Teil 1) – Strategisches Management (Grundlagen)', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 5 - Strategisches Management (Teil 1).pdf' },
    { label: 'Leffers Kap. 5 (Teil 2) – Strategische Analyse & Optionen (NEU ELO!)', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 5 - Strategisches Management (Teil 2).pdf' },
    { label: 'Wörz-Hackenberg – Skript IUF Organisation WS 26/27 (komplett)', path: '01_Internationale Unternehmensführung/02_Teil Wörz-Hackenberg - Organisation/01_Vorlesung/Skript IUF Organisation WS 2627.pdf' },
    { label: 'Gastvortrag Dr. Plank (Krones AG) – Reaction to Chinese Competition (NEU ELO!)', path: '01_Internationale Unternehmensführung/02_Teil Wörz-Hackenberg - Organisation/02_Zusatzmaterial/Gastvortrag Plank 13.11.2026 - Reaction to Chinese Competition.pptx' },
  ],
  lessons: [
    {
      id: 'iuf-1',
      title: 'Unternehmensführung, Kotter & Fall Bayer DSO',
      subtitle: 'Die 3 Aspekte, Management vs. Leadership & dein Anker-Fall Bayer',
      duration: '8 Min',
      xp: 60,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 1 - Einführung - Was heißt Unternehmen führen.pdf', page: 21, label: 'Prof. Leffers Kap. 1 (Original-PDF)' },
      originalVideo: { subjectKey: 'iuf', startSec: 205, label: 'Kapitel-Video S. 2 (03:25)' },
      scenes: [
        {
          badge: 'Fall des Semesters',
          title: 'Bayer AG & Dynamic Shared Ownership (DSO)',
          bullets: [
            'Umsatz 45,6 Mrd. €, Konzernergebnis −3,6 Mrd. € (Glyphosat), Verschuldung 29,8 Mrd. €',
            'DSO seit 2024: 50 % weniger Ebenen, 90-Tage-Zyklen, „vom Chef zum Coach“',
            'Vision: „Health for all, Hunger for none“ · Mission: „Science for a better life“ · Werte: LIFE'
          ],
          highlight: 'Jede Leffers-Antwort möglichst an Bayer DSO festmachen!',
          caption: 'Achtung Falle: „Health for all, Hunger for none“ ist laut Kap. 4 die VISION (nicht Mission)!'
        },
        {
          badge: 'Kapitel 1.1–1.3',
          title: 'Die 3 Aspekte & Hahn-Prozess',
          bullets: [
            'Institutionell (WER führt?): Oberes (strategisch), mittleres (taktisch), unteres Management (operativ)',
            'Funktional (WAS wird getan?): Planen, Organisieren, Personaleinsatz, Führen, Kontrollieren (Koontz/O’Donnell)',
            'Prozessual (WIE läuft es ab?): Willensbildung & -durchsetzung in Phasen (Hahn)'
          ],
          highlight: 'KI im Prozess: KI analysiert & simuliert – Management stellt Fragen, gewichtet Werte & trägt Verantwortung!',
          caption: 'Funktional = welche Aufgaben; Prozessual = zeitlicher Ablauf in Phasen!'
        },
        {
          badge: 'Kapitel 1.4',
          title: 'Kotter (1990): Management vs. Leadership',
          bullets: [
            'Management: Planen/Budgetieren, Organisieren, Kontrollieren → Ordnung & Konstanz',
            'Leadership: Richtung vorgeben, Ausrichten, Motivieren/Inspirieren → Wandel & Bewegung',
            'Mintzberg (1973): 10 Rollen (interpersonell, informationell, Entscheidung)'
          ],
          highlight: 'Beide Systeme ERGÄNZEN sich – kein Gegensatz!',
          caption: 'Bei Bayer DSO brauchen Coaches beides: 90-Tage-Ziele steuern (Management) und Kulturwandel vorleben (Leadership).'
        }
      ],
      summary: {
        tldr: 'Unternehmensführung hat drei Aspekte (institutionell, funktional, prozessual). Kotter unterscheidet Management (Ordnung) und Leadership (Wandel) als sich ergänzende Systeme. Bayers DSO-Umbau zieht sich als roter Faden durch alle Aufgaben.',
        merke: 'Bayer DSO: 50 % weniger Managementebenen, 90-Tage-Zyklen, „span of coaching“ statt „span of control“, Werte LIFE (Leadership, Integrity, Flexibility, Efficiency).',
        trap: 'Kotter niemals als „Leadership gut, Management schlecht“ darstellen – beide ergänzen sich! Und bei DSO alle drei Führungsaspekte ansprechen.',
        formula: 'Leffers-Antwort = Modell (+ Autor) → Zuordnung + „weil…“ → Bayer-Satz → Grenze',
        example: 'Budget & Schichtplan = Management (Ordnung). Skeptiker für DSO gewinnen & Vision vermitteln = Leadership (Wandel).'
      },
      exercises: [
        {
          id: 'iuf-1-q1',
          type: 'mc',
          question: 'Welche Aussage grenzt Management und Leadership nach Kotter (1990) korrekt ab?',
          options: [
            'Management ersetzt Leadership in großen Konzernen',
            'Management schafft Ordnung und Konstanz; Leadership schafft Wandel und Bewegung – beide ergänzen sich',
            'Leadership plant Budgets; Management formuliert Visionen',
            'Management ist nur im unteren Management nötig, Leadership nur im Vorstand'
          ],
          answer: 1,
          explanation: 'Nach Kotter sichert Management Ordnung/Konstanz (Planung, Organisation, Kontrolle) und Leadership Wandel/Bewegung (Richtung, Ausrichtung, Motivation). Beide ergänzen sich.'
        },
        {
          id: 'iuf-1-q2',
          type: 'mc',
          question: 'Bei Bayer werden durch DSO 50 % der Managementebenen abgebaut. Welcher Aspekt der Unternehmensführung steht dabei primär im Vordergrund?',
          options: [
            'Institutioneller Aspekt (Wer führt / Instanzen & Ebenen)',
            'Prozessualer Aspekt (Phasenfolge nach Hahn)',
            'Rein operativer Kontrollaspekt',
            'Informationelle Rolle nach Mintzberg'
          ],
          answer: 0,
          explanation: 'Der Abbau von Managementebenen betrifft die Instanzen/Führungsebenen (institutionell). In einer Klausuraufgabe zusätzlich zeigen, dass DSO auch funktional (Coaching) und prozessual (90-Tage-Zyklen) wirkt!'
        },
        {
          id: 'iuf-1-q3',
          type: 'tf',
          question: 'Aussage: „Bei der KI-Unterstützung im Managementprozess (Raisch/Krakowski) übernimmt die KI die finale Entscheidung und Verantwortung, während Manager Daten auswerten.“',
          answer: false,
          explanation: 'Umgekehrt! KI wertet Daten aus, generiert Szenarien und simuliert – das Management stellt die richtigen Fragen, gewichtet Werte/Ziele, entscheidet und trägt die Verantwortung.'
        },
        {
          id: 'iuf-1-q4',
          type: 'mc',
          question: 'Welche 5 Kernfunktionen umfasst der klassische funktionale Ansatz der Unternehmensführung nach Koontz & O’Donnell?',
          options: [
            'Einkauf, Produktion, Marketing, Vertrieb, Buchhaltung',
            'Planung, Organisation, Personaleinsatz, Führung, Kontrolle',
            'Vision, Mission, Werte, Strategie, Kultur',
            'Analyse, Prognose, Budgetierung, Audit, Reporting'
          ],
          answer: 1,
          explanation: 'Funktionaler Aspekt (WAS tun Manager?): Planen, Organisieren, Personaleinsatz (Staffing), Führen (Leading), Kontrollieren.'
        },
        {
          id: 'iuf-1-q5',
          type: 'mc',
          question: 'Welcher Slogan bildet laut Prof. Leffers (Kap. 4) die VISION der Bayer AG — und welcher die MISSION?',
          options: [
            'Vision: „Science for a better life“ · Mission: „Health for all, Hunger for none“',
            'Vision: „Health for all, Hunger for none“ · Mission: „Science for a better life“',
            'Beides sind die Unternehmenswerte LIFE',
            'Vision: „Dynamic Shared Ownership“ · Mission: „90-Tage-Zyklen“'
          ],
          answer: 1,
          explanation: 'Klassische Leffers-Falle! „Health for all, Hunger for none“ = VISION (erstrebenswertes Zukunftsbild), „Science for a better life“ = MISSION (Auftrag), LIFE = Werte.'
        },
        {
          id: 'iuf-1-q6',
          type: 'case',
          question: 'Leffers-Schema (Bayer DSO): Zeige kurz, wie Bayers Dynamic Shared Ownership (DSO) ALLE DREI Aspekte der Unternehmensführung (institutionell, funktional, prozessual) gleichzeitig verändert.',
          promptHint: 'Institutionell (Ebenen −50 %), funktional (Chef → Coach), prozessual (90-Tage-Zyklen statt starrer Jahresplanung).',
          rubric: [
            'Institutionell: Halbierung der Managementebenen & flachere Hierarchien („span of coaching“)',
            'Funktional: Veränderung der Führungs- und Organisationsfunktion („vom Chef zum Coach“)',
            'Prozessual: Willensbildung und -durchsetzung in schnellen 90-Tage-Zyklen statt Jahresplanung',
            'Kritische Grenze an Bayer benannt (z. B. Überforderung von Coaches oder Abstimmungsprobleme)'
          ],
          modelAnswer: 'Bayers DSO greift in alle drei Führungsaspekte ein: Institutionell werden rund 50 % der Managementebenen abgebaut („span of coaching“ statt „span of control“). Funktional verschiebt sich die Führungsrolle nach Koontz/O’Donnell vom anweisenden Kontroll-Chef zum befähigenden Coach. Prozessual laufen Willensbildung und -durchsetzung nach Hahn in agilen 90-Tage-Zyklen ab. Grenze bei Bayer: Ohne kulturelle Begleitung drohen Rollenkonflikte und Koordinationsverluste zwischen den Teams.'
        }
      ]
    },
    {
      id: 'iuf-2',
      title: 'St. Galler Management-Modell (Bleicher)',
      subtitle: 'Die 9-Felder-Matrix blind aufzeichnen & Bayer richtig zuordnen',
      duration: '9 Min',
      xp: 70,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 2 - St. Galler Management-Modell.pdf', page: 8, label: 'Prof. Leffers Kap. 2 (Original-PDF)' },
      originalVideo: { subjectKey: 'iuf', startSec: 573, label: 'Kapitel-Video S. 4 (09:33)' },
      diagramId: 'bleicher',
      scenes: [
        {
          badge: 'Kapitel 2.1–2.2',
          title: '3 Ebenen × 3 Dimensionen = 9 Felder',
          bullets: [
            'Unternehmen = produktives soziales System (Ulrich 1968), Denkrahmen kein Rezept',
            'Darüber: Managementphilosophie („integratives Band“) & Vision („Leitstern“)',
            'Dimensionen: Strukturen · Aktivitäten · Verhalten'
          ],
          highlight: 'Integration: Metaintegration · Vertikal (oben↔unten) · Horizontal (auf einer Ebene)',
          caption: 'Leffers’ Standardargument: Eine neue Struktur allein scheitert, wenn Verhalten & Kultur nicht mitziehen!'
        },
        {
          badge: 'Pflichtwissen!',
          title: 'Die 3 Ebenen & ihre 3 Ziele',
          bullets: [
            'Normativ („Wofür stehen wir?“) → Ziel: LEGITIMITÄT',
            'Strategisch („Wo & wie erfolgreich?“) → Ziel: EFFEKTIVITÄT (richtige Dinge tun)',
            'Operativ („Wie im Alltag umsetzen?“) → Ziel: EFFIZIENZ (Dinge richtig tun)'
          ],
          highlight: 'Merkwort: L – E – E (Legitimität · Effektivität · Effizienz)',
          caption: 'Pro sauber begründeter Zuordnung („weil…“) gibt Leffers 2 volle Punkte!'
        },
        {
          badge: 'Original Bayer-Aufgabe 2',
          title: 'Die zwei wichtigsten Bayer-Zuordnungen',
          bullets: [
            '50 % weniger Managementebenen → Strategisch / Strukturen (Organisationssysteme, weil langfristige Aufbauorganisation)',
            '90-Tage-Zyklen → Operativ / Strukturen (Prozesse/Dispositionssysteme, weil Steuerung des Tagesgeschäfts!)',
            'Werte LIFE / Eigenverantwortung → Normativ / Verhalten (Kultur)'
          ],
          highlight: 'Grenze des Modells: Denkt top-down, passt nur bedingt zu selbstorganisierten DSO-Teams!',
          caption: 'Achtung Falle: 90-Tage-Zyklen sind OPERATIV/Strukturen, NICHT strategisch!'
        }
      ],
      summary: {
        tldr: 'Bleichers Konzept Integriertes Management ordnet Führung in 3 Ebenen (Normativ/Legitimität, Strategisch/Effektivität, Operativ/Effizienz) × 3 Dimensionen (Strukturen, Aktivitäten, Verhalten). Entscheidend ist die horizontale und vertikale Integration.',
        merke: 'Bayer in der Matrix: Ebenen halbieren = strategisch/Strukturen · 90-Tage-Zyklen = operativ/Strukturen · Mission = normativ/Aktivitäten · LIFE-Werte = normativ/Verhalten.',
        trap: '90-Tage-Zyklen NICHT strategisch einordnen! Und bei jeder Zuordnung den Fachbegriff des Felds + „weil…“ dazuschreiben (sonst nur halbe Punktzahl).',
        formula: 'Normativ → Legitimität | Strategisch → Effektivität | Operativ → Effizienz',
        example: 'Offizieller Erwartungshorizont Aufgabe 2: „Ebenen halbieren = strategisch/Strukturen (Organisations- und Managementsysteme), weil die Aufbauorganisation langfristig neu ausgerichtet wird.“ (2 P.)'
      },
      exercises: [
        {
          id: 'iuf-2-q1',
          type: 'mc',
          question: 'Welchem Feld im St. Galler Management-Modell nach Bleicher werden Bayers „90-Tage-Zyklen statt Jahresplanung“ laut offiziellem Erwartungshorizont zugeordnet?',
          options: [
            'Normativ / Aktivitäten',
            'Strategisch / Strukturen',
            'Operativ / Strukturen (Prozesse, Dispositionssysteme)',
            'Strategisch / Verhalten'
          ],
          answer: 2,
          explanation: '90-Tage-Zyklen regeln die Planung und Steuerung im Tagesgeschäft → operativ/Strukturen (Prozesse & Dispositionssysteme).'
        },
        {
          id: 'iuf-2-q2',
          type: 'mc',
          question: 'Welche Zielsetzung gehört zur NORMATIVEN Ebene nach Bleicher?',
          options: [
            'Effizienz',
            'Effektivität',
            'Legitimität',
            'Rentabilität'
          ],
          answer: 2,
          explanation: 'Normativ = Legitimität (Nutzen für Stakeholder sichern), Strategisch = Effektivität, Operativ = Effizienz.'
        },
        {
          id: 'iuf-2-q3',
          type: 'case',
          question: 'Original-Stil Leffers (Bayer-Aufgabe 2): Erkläre am Beispiel Bayer DSO, warum „horizontale Integration“ entscheidend ist, und nenne eine Grenze des St. Galler Modells.',
          promptHint: 'Strukturen (weniger Ebenen) vs. Verhalten/Kultur + Top-down-Kritik am Modell.',
          rubric: [
            'Definition horizontale Integration: Strukturen, Aktivitäten und Verhalten müssen auf derselben Ebene zusammenpassen',
            'Bayer-Anwendung: Halbierte Managementebenen / DSO bleiben wirkungslos, wenn Führungskräfte weiter wie Kontroll-Chefs statt Coaches handeln',
            'Grenze des Modells benannt (z. B. top-down gedacht, abstrakt oder Zuordnung nicht immer eindeutig)',
            'Grenze auf Bayer bezogen (z. B. top-down passt schlecht zu selbstorganisierten DSO-Teams)'
          ],
          modelAnswer: 'Horizontale Integration nach Bleicher bedeutet, dass Strukturen, Aktivitäten und Verhalten auf einer Ebene zusammenpassen. Bei Bayer DSO reicht es nicht, die Strukturen (Managementebenen) abzubauen, wenn Verhalten und Problemverhalten nicht mitziehen und Manager weiter kontrollieren statt coachen. Grenze: Das Modell denkt stark top-down und ist abstrakt – das passt nur bedingt zu selbstorganisierten, agilen DSO-Teams bei Bayer.'
        },
        {
          id: 'iuf-2-q4',
          type: 'mc',
          question: 'Welchem Feld der St. Galler 9-Felder-Matrix nach Bleicher werden die Bayer-Werte „LIFE“ (Leadership, Integrity, Flexibility, Efficiency) zugeordnet?',
          options: [
            'Operativ / Aktivitäten',
            'Strategisch / Strukturen',
            'Normativ / Verhalten (Unternehmenskultur)',
            'Operativ / Verhalten'
          ],
          answer: 2,
          explanation: 'Grundlegende Werte und gelebte Kultur bestimmen die Legitimität und Haltung des gesamten Unternehmens → Normativ / Verhalten (Unternehmenskultur).'
        },
        {
          id: 'iuf-2-q5',
          type: 'mc',
          question: 'Was unterscheidet „vertikale Integration“ von „horizontaler Integration“ im St. Galler Management-Modell?',
          options: [
            'Vertikale Integration verknüpft Normativ ↔ Strategisch ↔ Operativ (oben-unten); horizontale Integration stimmt Strukturen, Aktivitäten und Verhalten auf derselben Ebene ab',
            'Vertikale Integration betrifft Lieferanten; horizontale Integration betrifft Konkurrenten',
            'Horizontale Integration verbindet Vorstand und Werksebene; vertikale betrifft nur die Kultur',
            'Beide Begriffe bedeuten dasselbe wie Metaintegration'
          ],
          answer: 0,
          explanation: 'Merkhilfe: Vertikal = von oben nach unten (Normativ → Strategisch → Operativ); Horizontal = links-rechts auf einer Ebene (Strukturen ↔ Aktivitäten ↔ Verhalten).'
        },
        {
          id: 'iuf-2-q6',
          type: 'tf',
          question: 'Aussage: „Im St. Galler Management-Modell steht die strategische Ebene für Effizienz (‚Dinge richtig tun‘) und die operative Ebene für Effektivität (‚die richtigen Dinge tun‘).“',
          answer: false,
          explanation: 'Genau umgekehrt! Strategisch = EFFEKTIVITÄT („die richtigen Dinge tun“ — Erfolgspotenziale sichern). Operativ = EFFIZIENZ („die Dinge richtig tun“ — Alltag wirtschaftlich umsetzen). Merkwort: L – E – E!'
        }
      ]
    },
    {
      id: 'iuf-3',
      title: 'Führungstheorien: Fiedler, Reifegrad & KI',
      subtitle: 'Fiedlers 8 Oktanten, Hersey/Blanchard, 4 I’s & EU AI Act',
      duration: '10 Min',
      xp: 75,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 3 - Managementkompetenz und Führung.pdf', page: 12, label: 'Prof. Leffers Kap. 3 (Original-PDF)' },
      originalVideo: { subjectKey: 'iuf', startSec: 856, label: 'Kapitel-Video S. 5 (14:16)' },
      diagramId: 'fiedler',
      scenes: [
        {
          badge: 'Generation 1 & 2',
          title: 'Eigenschaften, Katz & Verhaltensansätze',
          bullets: [
            'Katz (1955): Technische, soziale & konzeptionelle Kompetenz (Top = konzeptionell!)',
            'Tannenbaum/Schmidt: 1 Kontinuum von autoritär bis demokratisch',
            'Ohio-State: Aufgaben- & Mitarbeiterorientierung sind 2 UNABHÄNGIGE Dimensionen!'
          ],
          highlight: 'Bei Bayer „Chef → Coach“ steigen soziale & Empowerment-Kompetenzen!',
          caption: 'Achtung Falle: Ohio-State = 2 unabhängige Achsen, Tannenbaum/Schmidt = 1 Kontinuum!'
        },
        {
          badge: 'Klausur-Magnet!',
          title: 'Fiedler (fix!) vs. Hersey/Blanchard (flexibel!)',
          bullets: [
            'Fiedler (1967): Stil ist STABIL (LPC-Skala ≤57 Aufgabe, ≥64 Beziehung) → Situation anpassen!',
            '3 Variablen (Rangfolge): 1. Beziehung · 2. Aufgabenstruktur · 3. Positionsmacht',
            'Oktant 1–3 & 8: Aufgabenorientiert · Oktant 4–7: Beziehungsorientiert!',
            'Hersey/Blanchard: Stil passt sich der Reife an (Telling → Selling → Participating → Delegating)'
          ],
          highlight: 'Neues Bayer-DSO-Team (gut / niedrig / schwach) = Oktant 4 → BEZIEHUNGSORIENTIERT!',
          caption: 'Probiere den interaktiven Fiedler-Oktanten-Rechner im Diagramm-Tab!'
        },
        {
          badge: 'New Work & KI',
          title: 'Transformational, Frontier & EU AI Act',
          bullets: [
            '4 I’s (Bass): Idealisierter Einfluss, Inspirierende Motivation, Intellektuelle Stimulierung, Individuelle Berücksichtigung',
            'Dell’Acqua: Jagged Frontier (+12 % Aufgaben / +40 % Qualität innen, −19 Prozentpunkte außen)',
            'EU AI Act: Emotionserkennung seit 02/2025 verboten · Transparenz 08/2026 · Hochrisiko HR ab 12/2027'
          ],
          highlight: '4 Rollen im Mensch-KI-Team: Architekt · Coach · Qualitätsinstanz · Sinnstifter',
          caption: 'Transformational ERGÄNZT transaktional (Augmentationseffekt), ersetzt es nicht!'
        }
      ],
      summary: {
        tldr: 'Fiedler sieht den Führungsstil als fix (LPC-Skala) und ordnet 8 Situations-Oktanten zu (1–3 & 8 Aufgabe; 4–7 Beziehung). Hersey/Blanchard passen den Stil flexibel an die Reife an. Im KI-Zeitalter zählen Jagged Frontier, 4 Rollen und der EU AI Act.',
        merke: 'Fiedler-Reihenfolge: 1. Beziehung, 2. Aufgabenstruktur, 3. Positionsmacht. Bayer-Coach im neuen KI-Team = gut / niedrig / schwach = Oktant 4 = beziehungsorientiert.',
        trap: 'Bei Fiedler NICHT empfehlen, dass der Manager seinen Stil ändert – die SITUATION muss geändert werden! Und EU AI Act: Emotionserkennung schon verboten, HR-Hochrisiko ab 12/2027.',
        formula: 'LPC ≤ 57 → aufgabenmotiviert   |   LPC ≥ 64 → beziehungsmotiviert',
        example: 'Dell’Acqua et al. (758 BCG-Berater): Innerhalb der Frontier +40 % Qualität, außerhalb −19 Prozentpunkte richtige Lösungen.'
      },
      exercises: [
        {
          id: 'iuf-3-q1',
          type: 'mc',
          question: 'Ein neues Bayer-DSO-Team entwickelt in 90 Tagen einen innovativen KI-Service. Das Klima ist gut, die Aufgabe unstrukturiert, der Coach hat wenig formale Positionsmacht. Welcher Fiedler-Oktant und Stil folgen?',
          options: [
            'Oktant 1 → aufgabenorientiert',
            'Oktant 4 → beziehungsorientiert',
            'Oktant 8 → aufgabenorientiert',
            'Oktant 2 → beziehungsorientiert'
          ],
          answer: 1,
          explanation: 'Beziehung gut (1–4) + Aufgabenstruktur niedrig (3–4) + Positionsmacht schwach (4) = Oktant 4 → beziehungsorientierter Stil (hoher LPC ≥ 64).'
        },
        {
          id: 'iuf-3-q2',
          type: 'tf',
          question: 'Aussage: „Laut Fiedlers Kontingenzmodell sollte eine aufgabenorientierte Führungskraft in Oktant 4 einfach lernen, beziehungsorientierter zu führen.“',
          answer: false,
          explanation: 'Falsch! Bei Fiedler ist der Führungsstil eine stabile Persönlichkeitseigenschaft (LPC). Man passt die SITUATION an (z. B. Aufgabe stärker strukturieren) oder wechselt die Führungskraft.'
        },
        {
          id: 'iuf-3-q3',
          type: 'mc',
          question: 'Ab wann gelten laut Vorlesung (Digital Omnibus) die Pflichten für Hochrisiko-KI im Personalbereich nach dem EU AI Act?',
          options: [
            'Seit Februar 2025',
            'Seit August 2026',
            'Ab Dezember 2027',
            'Gar nicht, HR ist kein Hochrisikobereich'
          ],
          answer: 2,
          explanation: '02/2025 = Verbot Emotionserkennung am Arbeitsplatz; 08/2026 = Transparenzpflichten; 12/2027 = Hochrisiko-Pflichten im Personalbereich.'
        },
        {
          id: 'iuf-3-q4',
          type: 'mc',
          question: 'Worin liegt der strukturelle Unterschied zwischen dem Kontinuum nach Tannenbaum/Schmidt und den Ohio-State-Studien?',
          options: [
            'Tannenbaum/Schmidt ordnen Führung auf EINEM Kontinuum (autoritär ↔ demokratisch); Ohio-State misst Aufgaben- und Mitarbeiterorientierung als ZWEI unabhängige Dimensionen',
            'Ohio-State kennt nur autoritäre Führung',
            'Tannenbaum/Schmidt nutzen die LPC-Skala',
            'Beide Modelle berücksichtigen die Reifegradstufen R1–R4'
          ],
          answer: 0,
          explanation: 'Ohio-State zeigte erstmals, dass eine Führungskraft gleichzeitig stark aufgaben- UND stark mitarbeiterorientiert sein kann (2 unabhängige Achsen!).'
        },
        {
          id: 'iuf-3-q5',
          type: 'mc',
          question: 'Was beschreibt die „Jagged Frontier“ (Dell’Acqua et al. / BCG-Studie mit 758 Beratern) beim KI-Einsatz in Teams?',
          options: [
            'KI verbessert jede Aufgabe pauschal um +40 %',
            'Innerhalb der KI-Grenze steigen Geschwindigkeit (+12 %) & Qualität (+40 %), aber AUSSERHALB der Grenze sinkt die Lösungsqualität um −19 Prozentpunkte durch blindes Vertrauen!',
            'KI funktioniert nur in der Finanzabteilung',
            'Emotionserkennung durch KI steigert die Produktivität am stärksten'
          ],
          answer: 1,
          explanation: 'Deshalb bleiben Führungskräfte als „Qualitätsinstanz“ und „Architekt“ unverzichtbar: Sie müssen wissen, wo die gezackte Grenze der KI verläuft!'
        },
        {
          id: 'iuf-3-q6',
          type: 'mc',
          question: 'Welche der folgenden vier Dimensionen gehört NICHT zu den „4 I’s“ der transformationalen Führung nach Bass?',
          options: [
            'Idealisierter Einfluss (Idealized Influence)',
            'Inspirierende Motivation (Inspirational Motivation)',
            'Intellektuelle Stimulierung (Intellectual Stimulation)',
            'Institutionelle Kontrolle (Institutional Control)'
          ],
          answer: 3,
          explanation: 'Die 4 I’s nach Bass: Idealisierter Einfluss, Inspirierende Motivation, Intellektuelle Stimulierung, Individuelle Berücksichtigung (ergänzt transaktionale Führung via Augmentationseffekt!).'
        }
      ]
    },
    {
      id: 'iuf-4',
      title: 'Ziele, DuPont, CAPM, EVA & DCF rechnen',
      subtitle: 'Von Gewinn- zu Wertorientierung – sichere Rechenpunkte!',
      duration: '10 Min',
      xp: 80,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 4 - Normatives Management (Teil 1).pdf', page: 25, label: 'Prof. Leffers Kap. 4 Teil 1 (PDF)' },
      originalVideo: { subjectKey: 'iuf', startSec: 1484, label: 'Kapitel-Video S. 7 (24:44)' },
      diagramId: 'dupont-eva',
      scenes: [
        {
          badge: 'DuPont (Kap. 4.2.2)',
          title: 'ROI = Umsatzrentabilität × Kapitalumschlag',
          bullets: [
            'ROI = (Gewinn / Umsatz) × (Umsatz / investiertes Kapital)',
            'Stärke: Dezentrale Steuerung & Vergleichbarkeit',
            'Schwäche: Kurzfristig, Relativzahl, KEINE Kapitalkosten, kein Risiko!'
          ],
          highlight: 'Hotel-Hebel: Preis/Auslastung (Rentabilität) & Leasing/schnellere Zahlung (Umschlag)',
          caption: 'Weil DuPont Kapitalkosten ignoriert, gehen wir über zu CAPM, WACC und EVA!'
        },
        {
          badge: 'Wertorientierung',
          title: 'CAPM, WACC & EVA (Value GmbH)',
          bullets: [
            'CAPM: k_e = r_f + β · (r_m − r_f)',
            'WACC = k_e · (EK/GK) + k_f · (FK/GK)',
            'EVA = NOPAT − WACC · Kapital = (ROCE − WACC) · Kapital',
            '4 EVA-Hebel: Operativ ↑ · Wachstum (ROCE > WACC) · Desinvestition (ROCE < WACC) · Kapitalkosten ↓'
          ],
          highlight: 'Achtung Leffers-Falle: NOPAT = EBIT − Steuern laut GuV (Zinsen NICHT abziehen!)',
          caption: 'Mietshaus-Lektion: +5.000 € Gewinn können trotzdem −5.000 € Wertvernichtung sein!'
        },
        {
          badge: 'Zukunftsblick',
          title: 'DCF nach Rappaport (Formel & Folienbeispiel)',
          bullets: [
            'Unternehmenswert = Σ Netto-CF_t / (1 + WACC)^t + Restwert / (1 + WACC)^n',
            'Restwert = letzter CF ÷ WACC (ewige Rente) – mit Faktor des LETZTEN Jahres abzinsen (nicht n+1!)',
            'Shareholder Value = Unternehmenswert MINUS Fremdkapital (nicht EK!)',
            'Folienbeispiel (WACC 10 %, CF 100/180/150/80/50): Barwerte 438,05 + Restwert-BW (500 × 0,6209 = 310,46) = 748,51 Mio. € (41 % im Restwert!) · Übung S. 50 (WACC 15 %, FK 100): UW 605,96 − FK 100 = SV 505,96 Mio. €!'
          ],
          highlight: 'Merksatz: „Theoretisch sauber, praktisch annahmengetrieben“ (Restwert dominiert: 41–60 % des Werts!)',
          caption: 'Vergleich: DuPont (ohne Kapitalkosten) · EVA (1 Jahr rückblickend) · DCF (Zukunft, Barwert).'
        }
      ],
      summary: {
        tldr: 'DuPont zerlegt ROI in Umsatzrentabilität × Kapitalumschlag, ignoriert aber Kapitalkosten. CAPM, WACC und EVA messen den echten Wertbeitrag eines Jahres. DCF zinst alle künftigen Cashflows plus Restwert ab und zieht das Fremdkapital ab.',
        merke: 'Value GmbH Muster: EBIT 23 − Steuern 7 = NOPAT 16. WACC = 9 %·0,5 + 6 %·0,5 = 7,5 %. EVA = 16 − 7,5 %·160 = +4 Mio. €.',
        trap: '1) Beim CAPM β mal (r_m − r_f), nicht mal r_m! 2) Restwert mit (1+WACC)^n abzinsen, nicht n+1! 3) Shareholder Value = UW − FK (nicht − EK)!',
        formula: 'k_e = r_f + β(r_m − r_f)  |  EVA = NOPAT − WACC·Kapital  |  SV = UW − FK',
        example: 'Dachgeschoss-Ausbau: 200.000 € für 8.000 € Miete = 4 % Rendite < 5 % WACC → Gewinn steigt zwar, aber EVA sinkt um 2.000 € → NICHT bauen!'
      },
      exercises: [
        {
          id: 'iuf-4-q1',
          type: 'calc',
          question: 'CAPM-Übung (Hotel, S. 35): r_f = 3 %, r_m = 7 %, Beta β = 1,5. Wie hoch sind die Eigenkapitalkosten k_e in Prozent?',
          unit: '%',
          answer: 9,
          tolerance: 0.1,
          hint: 'k_e = r_f + β × (r_m − r_f). Achtung: erst die Risikoprämie (7 % − 3 %) berechnen!',
          steps: [
            'Marktrisikoprämie = r_m − r_f = 7 % − 3 % = 4 %',
            'k_e = 3 % + 1,5 × 4 % = 3 % + 6 % = 9 %'
          ]
        },
        {
          id: 'iuf-4-q2',
          type: 'calc',
          question: 'Value GmbH (Klausurformat): EBIT = 23 Mio. €, Steuern = 7 Mio. €, EK = 80 Mio. € (k_e = 9 %), FK = 80 Mio. € (k_f = 6 %). Wie hoch ist der EVA in Mio. €?',
          unit: 'Mio. €',
          answer: 4,
          tolerance: 0.1,
          hint: 'NOPAT = EBIT − Steuern; WACC = 0,5·9 % + 0,5·6 %; Kapital = 160.',
          steps: [
            'NOPAT = 23 − 7 = 16 Mio. € (Zinsen nicht abziehen!)',
            'WACC = 9 % × (80/160) + 6 % × (80/160) = 4,5 % + 3,0 % = 7,5 %',
            'Kapitalkosten = 7,5 % × 160 = 12 Mio. €',
            'EVA = 16 − 12 = +4 Mio. € (Wert geschaffen!)'
          ]
        },
        {
          id: 'iuf-4-q3',
          type: 'tf',
          question: 'Aussage: „Beim DCF-Verfahren erhält man den Shareholder Value, indem man vom Unternehmenswert das Eigenkapital abzieht.“',
          answer: false,
          explanation: 'Falsch! Shareholder Value = Unternehmenswert MINUS Fremdkapital (nicht minus Eigenkapital!).'
        },
        {
          id: 'iuf-4-q4',
          type: 'calc',
          question: 'DuPont-Zerlegung: Ein Unternehmen erzielt 50 Mio. € Umsatz, 4 Mio. € Gewinn und setzt 25 Mio. € investiertes Kapital ein. Wie hoch ist der ROI in Prozent?',
          unit: '%',
          answer: 16,
          tolerance: 0.1,
          hint: 'ROI = Umsatzrentabilität (4/50 = 8 %) × Kapitalumschlag (50/25 = 2).',
          steps: [
            'Umsatzrentabilität = 4 / 50 = 8 %',
            'Kapitalumschlag = 50 / 25 = 2,0',
            'ROI = 8 % × 2,0 = 16 % (Kontrolle: 4 / 25 = 16 %)'
          ]
        },
        {
          id: 'iuf-4-q5',
          type: 'calc',
          question: 'DCF-Restwert (ewige Rente): Der nachhaltige Free Cashflow nach Jahr 3 beträgt 12 Mio. €, der WACC liegt bei 8 % (0,08). Wie hoch ist der UNABGEZINSTE Restwert (Terminal Value) am Ende von Jahr 3 in Mio. €?',
          unit: 'Mio. €',
          answer: 150,
          tolerance: 0.5,
          hint: 'Restwert = CF / WACC = 12 / 0,08.',
          steps: [
            'Ewige Rente (Terminal Value am Ende von Jahr 3): 12 Mio. € ÷ 0,08 = 150 Mio. €',
            'Achtung für den Barwert: Danach mit (1 + 0,08)^3 abzinsen (Faktor des LETZTEN Planjahres, nicht hoch 4!)'
          ]
        },
        {
          id: 'iuf-4-q6',
          type: 'mc',
          question: 'Ein Projekt bringt eine Kapitalrendite (ROCE) von 4 %, der WACC des Unternehmens liegt aber bei 5 %. Wie ist das Projekt wertorientiert (EVA) zu bewerten?',
          options: [
            'Unbedingt durchführen, da +4 % Gewinn positiv ist',
            'Ablehnen (bzw. desinvestieren), da ROCE < WACC → der EVA ist negativ (Wertvernichtung trotz Buchgewinn!)',
            'Durchführen, solange der Kapitalumschlag über 1 liegt',
            'WACC spielt bei EVA keine Rolle'
          ],
          answer: 1,
          explanation: 'Dachgeschoss-/Mietshaus-Lektion aus Leffers Kap. 4: Positiver Gewinn ≠ Wertschaffung! Sobald ROCE < WACC, ist EVA = (ROCE − WACC) · Kapital < 0!'
        }
      ]
    },
    {
      id: 'iuf-5',
      title: 'Verfassung, Governance, Kultur & ESG (Kap. 4.3–4.5)',
      subtitle: 'Mitbestimmung, DCGK, Schein-Ebenen, Boeing & KI-Governance',
      duration: '9 Min',
      xp: 65,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 4 - Normatives Management (Teil 2).pdf', page: 3, label: 'Prof. Leffers Kap. 4 Teil 2 (PDF)' },
      originalVideo: { subjectKey: 'iuf', startSec: 2265, label: 'Kapitel-Video S. 11 (37:45)' },
      scenes: [
        {
          badge: 'Kapitel 4.3',
          title: 'Dualistisches System, Mitbestimmung & DCGK',
          bullets: [
            'Dualistisch (DE, AG): HV · Aufsichtsrat (Kontrolle) · Vorstand (eigenverantwortlich) vs. Monistisch (US/UK): ein Board of Directors (Executive + Non-Executive)',
            'Mitbestimmung: > 500 MA = DrittelbG (1/3 AR) · > 2.000 MA = MitbestG (formal paritätisch, Doppelstimme AR-Vorsitz!)',
            'DCGK: Muss (Gesetz) · Soll (Comply or Explain, § 161 AktG) · Sollte (Anregung)',
            'Compliance: IDW PS 980 (7 CMS-Grundelemente: Kultur, Ziele, Organisation, Risiken, Programm, Kommunikation, Überwachung) · HinSchG ab 50 Beschäftigten!'
          ],
          highlight: 'Wirecard-Lehre: Ein Kodex allein verhindert keinen Betrug!',
          caption: 'Bayer HV 2019: Entlastung verweigert (55 %); 2026 wieder ~97 % Zustimmung.'
        },
        {
          badge: 'Kapitel 4.4',
          title: 'Unternehmenskultur nach Edgar Schein',
          bullets: [
            '3 Ebenen: 1. Sichtbare Artefakte · 2. Bekundete Werte · 3. Unsichtbare Basisannahmen',
            'Boeing-Fall: Basisannahme kippte von „Technik & Sicherheit“ zu „Finanzergebnis zuerst“',
            'Starke Kultur = Segen (schnell, motivierend) & Fluch (Abschottung, Blockade von Wandel)'
          ],
          highlight: 'Bayer DSO wirkt nur, wenn sich die BASISANNAHMEN ändern – Coach-Titel allein sind nur Artefakte!',
          caption: 'Toxische Kultur sagt Kündigungen 10× stärker voraus als Bezahlung!'
        },
        {
          badge: 'Kapitel 4.5',
          title: 'Nachhaltigkeit, EmpCo & KI-Governance',
          bullets: [
            'Omnibus I: CSRD erst ab > 1.000 MA & > 450 Mio. € Umsatz; CSDDD ab > 5.000 MA & > 1,5 Mrd. €',
            'EmpCo-RL (seit 27.09.2026): „klimaneutral“ rein durch Kompensation verboten!',
            'KI-Governance: Leitlinien · Verantwortung · Risiko/Recht (inkl. Betriebsrat § 87 BetrVG) · Kompetenz (Art. 4 KI-VO)'
          ],
          highlight: 'Paine (1994): Legalität (Compliance) reicht nicht – Legitimität & Integrität nötig!',
          caption: 'Merke die 3 Stufen: Legalität → Legitimität → Integrität.'
        }
      ],
      summary: {
        tldr: 'Das dualistische System trennt Leitung (Vorstand) und Kontrolle (Aufsichtsrat). MitbestG greift ab > 2.000 MA (Doppelstimme Vorsitz). Der DCGK wirkt über Comply or Explain. Kultur wandelt sich nach Schein erst auf der Ebene der Basisannahmen.',
        merke: 'Schwellenwerte: HinSchG ab 50 · DrittelbG > 500 · CSRD > 1.000 · MitbestG > 2.000 Beschäftigte.',
        trap: 'Der Vorstand der AG ist NICHT weisungsgebunden! Und HinSchG gilt ab 50 (nicht erst 250) Beschäftigten!',
        formula: 'DCGK: Muss (Gesetz) · Soll (Comply or Explain) · Sollte (ohne Erklärung)',
        example: 'Bayer-Aufgabe 4d: DSO muss die Basisannahmen (Menschenbild: Mitarbeitende übernehmen Verantwortung) erreichen – sonst bleiben 90-Tage-Zyklen bloße Artefakte.'
      },
      exercises: [
        {
          id: 'iuf-5-q1',
          type: 'mc',
          question: 'Ab welcher Mitarbeiterzahl greift das deutsche Mitbestimmungsgesetz (1976) für Kapitalgesellschaften, und warum heißt es „formal paritätisch“?',
          options: [
            'Ab > 500 MA, weil Arbeitnehmer 1/3 stellen',
            'Ab > 2.000 MA; bei Pattsituationen gibt die Doppelstimme des Aufsichtsratsvorsitzenden (Anteilseignerseite) den Ausschlag',
            'Ab > 1.000 MA; der Staat hat ein Vetorecht',
            'Ab > 50 MA; der Betriebsrat wählt den Vorstand'
          ],
          answer: 1,
          explanation: 'MitbestG 1976: > 2.000 MA, 50/50 im AR, aber Doppelstimme des Vorsitzenden (Anteilseigner) → formal paritätisch.'
        },
        {
          id: 'iuf-5-q2',
          type: 'mc',
          question: 'Auf welcher Ebene nach Edgar Schein muss Bayers DSO-Wandel ansetzen, damit er nachhaltig wirkt?',
          options: [
            'Nur bei sichtbaren Artefakten (neue Titel wie „Coach“)',
            'Nur bei den bekundeten Werten auf Plakaten',
            'Bei den unsichtbaren Basisannahmen (z. B. Menschenbild und Vertrauen in Eigenverantwortung)',
            'Bei der Rechtsform der AG'
          ],
          answer: 2,
          explanation: 'Ohne Veränderung der tiefen Basisannahmen bleiben neue Strukturen, Titel oder Slogans bloße Fassade.'
        },
        {
          id: 'iuf-5-q3',
          type: 'tf',
          question: 'Aussage: „Empfehlungen (Soll-Regeln) im Deutschen Corporate Governance Kodex sind gesetzlich zwingend ohne Abweichungsmöglichkeit.“',
          answer: false,
          explanation: 'Falsch! Zwingend sind nur Grundsätze („Muss“). Von Empfehlungen („Soll“) darf man abweichen, muss dies aber jährlich erklären (Comply or Explain, § 161 AktG).'
        },
        {
          id: 'iuf-5-q4',
          type: 'mc',
          question: 'Ab welcher Beschäftigtenzahl verpflichtet das Hinweisgeberschutzgesetz (HinSchG) Unternehmen in Deutschland zur Einrichtung interner Meldestellen?',
          options: [
            'Ab 50 Beschäftigten',
            'Erst ab 250 Beschäftigten',
            'Erst ab 500 Beschäftigten (wie DrittelbG)',
            'Erst ab 2.000 Beschäftigten (wie MitbestG)'
          ],
          answer: 0,
          explanation: 'Merke die 4 Schwellenwerte auf einen Blick: HinSchG ab 50 · DrittelbG > 500 · CSRD (Omnibus I) > 1.000 · MitbestG > 2.000!'
        },
        {
          id: 'iuf-5-q5',
          type: 'mc',
          question: 'Was verbietet die EU-EmpCo-Richtlinie (seit 27.09.2026) im Bereich Nachhaltigkeitskommunikation ausdrücklich?',
          options: [
            'Jede Form von ESG-Reporting',
            'Aussagen wie „klimaneutral“ rein auf Basis von CO₂-Kompensationszertifikaten ohne echte Emissionsreduktion',
            'Freiwillige Spenden an Umweltorganisationen',
            'Den Einsatz von KI in der Nachhaltigkeitsabteilung'
          ],
          answer: 1,
          explanation: 'Die EmpCo-RL schiebt rein kompensationsbasiertem Greenwashing („klimaneutral dank Zertifikaten“) seit 09/2026 einen Riegel vor.'
        },
        {
          id: 'iuf-5-q6',
          type: 'tf',
          question: 'Aussage: „Im deutschen dualistischen System der AG kann die Hauptversammlung oder der Aufsichtsrat dem Vorstand im Tagesgeschäft jederzeit direkte Weisungen erteilen.“',
          answer: false,
          explanation: 'Falsch! Der Vorstand leitet die AG in EIGENER Verantwortung (§ 76 AktG) und ist im Tagesgeschäft NICHT weisungsgebunden. Der Aufsichtsrat überwacht, bestellt und beruft ab.'
        }
      ]
    },
    {
      id: 'iuf-6',
      title: 'Wörz Teil 1: Tribe, Dunbar, Harari & Regionalmodelle',
      subtitle: 'Der rote Faden von Prof. Wörz-Hackenberg',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '01_Internationale Unternehmensführung/02_Teil Wörz-Hackenberg - Organisation/01_Vorlesung/Skript IUF Organisation WS 2627.pdf', page: 9, label: 'Prof. Wörz Skript (ab S. 9)' },
      originalVideo: { subjectKey: 'iuf', startSec: 3091, label: 'Kapitel-Video S. 14 (51:31)' },
      scenes: [
        {
          badge: 'Wörz Kap. 1–2',
          title: 'Die 150-Personen-Schwelle: Dunbar → Harari',
          bullets: [
            'Rolf Jensen (1999): „The Company is a Tribe“ (11 Elemente: Mythen, Helden, Rituale, Regeln, Sanktionen...)',
            'Robin Dunbar: Sprache & Klatsch halten bis ca. 150 Menschen ohne formale Organisation zusammen',
            'Yuval Harari („Dr. Fiction“): Über 150 Menschen braucht Sapiens gemeinsame FIKTIONEN (Marken, Geld, Recht, Firmen)'
          ],
          highlight: 'Kulturelle Evolution = „Überholspur der Evolution“ (Wandel ohne Genmutation!)',
          caption: 'Achtung Falle: Dunbar erklärt kleine Gruppen (≤150), Harari erklärt große Kooperation (>150)!'
        },
        {
          badge: 'Wörz Kap. 3',
          title: 'Die 7 Funktionen von Kultur (O-S-M-I-K-V-L)',
          bullets: [
            'Orientierung · Sinnstiftung · Motivation',
            'Integration/Identität (Insider vs. Outsider) · Koordination/Ordnung',
            'Vereinfachung · Legitimation'
          ],
          highlight: 'Eselsbrücke: „Ohne Sinn Motiviert Immer Keiner Viele Leute“',
          caption: 'Kultur prägt nicht nur Firmen, sondern auch die THEORIEN über Unternehmensführung!'
        },
        {
          badge: 'Steers & Osland',
          title: '4 Regional Models of Organizing',
          bullets: [
            'Investor Model (US/UK): Aktionäre, ROI, Quartalsdruck, schwacher Schutz',
            'Chinese Family Model: Familie + Staat, Guanxi-Netzwerk, Loyalität',
            'Japanese Keiretsu: Main Bank + Sogo Shosha, Seniorität, sozial starker Schutz für Stammkräfte',
            'German Codetermination: Stakeholder inkl. Gemeinden, Technical Mastery, AR + Betriebsrat, starker Gesetzesschutz'
          ],
          highlight: 'Kulturwandel nach Zell = Kreislauf (Krise → Führung → Erfolg → neue Kultur → ggf. neue Krise)',
          caption: 'Falle: Im Keiretsu ist Jobsicherheit rechtlich schwach, aber SOZIAL stark!'
        }
      ],
      summary: {
        tldr: 'Bis ~150 Personen organisieren Sprache und Klatsch (Dunbar); darüber schaffen gemeinsame Fiktionen (Harari) Kultur und Großorganisationen. Kultur erfüllt 7 Funktionen und prägt die 4 Regionalmodelle (Investor, Chinese Family, Keiretsu, Codetermination).',
        merke: '7 Kulturfunktionen: Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung, Legitimation (O-S-M-I-K-V-L).',
        trap: 'Dunbar ≠ Harari (150 ist die Schwelle)! Und bei Codetermination: Aufsichtsrat bestellt Vorstand, Betriebsrat wird von Beschäftigten gewählt.',
        formula: 'Sprache (≤150 Dunbar) → Fiktionen (>150 Harari) → Kultur → Regionalmodelle',
        example: 'Wachsendes Startup überschreitet 150 Mitarbeiter: Informeller Flurfunk (Dunbar) bricht weg → formale Strukturen & gelebte Fiktionen/Kultur (Harari) werden nötig.'
      },
      exercises: [
        {
          id: 'iuf-6-q1',
          type: 'mc',
          question: 'Worin liegt der zentrale Unterschied zwischen Dunbar und Harari im Kurs von Prof. Wörz-Hackenberg?',
          options: [
            'Beide behaupten, dass Unternehmen maximal 50 Personen haben dürfen',
            'Dunbar erklärt Zusammenhalt bis ca. 150 Personen durch Sprache/Klatsch; Harari erklärt Großkooperation darüber hinaus durch gemeinsame Fiktionen',
            'Dunbar entwickelte die Matrixorganisation, Harari das Keiretsu-Modell',
            'Harari bezieht sich auf Schimpansen, Dunbar auf Aktiengesellschaften'
          ],
          answer: 1,
          explanation: 'Die Zahl 150 (Dunbar’s Number) markiert genau die Schwelle zwischen direkter sozialer Bindung (Dunbar) und fiktionsbasierter Großorganisation (Harari).'
        },
        {
          id: 'iuf-6-q2',
          type: 'mc',
          question: 'Welches Merkmal kennzeichnet das Japanese Keiretsu Model nach Steers/Osland?',
          options: [
            'Management-Auswahl nach technischer Meisterschaft und Betriebsräte',
            'Main Bank + Sogo Shosha (Handelshaus), Senioritätsprinzip und rechtlich schwacher, aber sozial starker Schutz für Stammkräfte',
            'Quartalsdruck durch Aktionäre und Hire-and-Fire',
            'Familienoberhaupt mit Guanxi-Netzwerk'
          ],
          answer: 1,
          explanation: 'Keiretsu: Kern aus Main Bank, Industrieunternehmen und Sogo Shosha; Management nach Seniorität; Jobsicherheit rechtlich schwach, sozial stark für permanent employees.'
        },
        {
          id: 'iuf-6-q3',
          type: 'tf',
          question: 'Aussage: „Managementtheorien sind kulturfrei und gelten überall auf der Welt gleichermaßen als richtig.“',
          answer: false,
          explanation: 'Falsch! Laut Wörz (S. 25 & 73) ist auch die Theorie der Unternehmensführung kulturell determiniert und muss stets im räumlichen und zeitlichen Kontext beurteilt werden.'
        },
        {
          id: 'iuf-6-q4',
          type: 'mc',
          question: 'Welche Eselsbrücke fasst alle 7 Funktionen von Unternehmenskultur im Wörz-Skript (Kap. 3) vollständig zusammen?',
          options: [
            'O-S-M-I-K-V-L: Orientierung, Sinnstiftung, Motivation, Integration/Identität, Koordination/Ordnung, Vereinfachung, Legitimation',
            'P-O-S-L-C: Planung, Organisation, Staffing, Leadership, Control',
            'V-R-I-O: Valuable, Rare, Inimitable, Organized',
            'L-E-E: Legitimität, Effektivität, Effizienz'
          ],
          answer: 0,
          explanation: '„Ohne Sinn Motiviert Immer Keiner Viele Leute“ → Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung, Legitimation!'
        },
        {
          id: 'iuf-6-q5',
          type: 'mc',
          question: 'Welches Merkmal unterscheidet das „German Codetermination Model“ vom US/UK „Investor Model“ (Steers & Osland)?',
          options: [
            'German Codetermination betont Shareholder-Quartalsdruck und Hire-and-Fire',
            'German Codetermination betont Stakeholder-Orientierung (inkl. Gemeinden), Technical Mastery im Management, Aufsichtsrat + Betriebsrat und starken gesetzlichen Kündigungsschutz',
            'Im Investor Model wählen die Arbeitnehmer die Hälfte des Aufsichtsrats',
            'Beide Modelle sind im Kern identisch'
          ],
          answer: 1,
          explanation: 'Investor Model (US/UK) = Aktionärsfokus, ROI, Quartalsdruck, geringer Schutz; German Codetermination = Stakeholder, Technical Mastery, duale Mitbestimmung.'
        },
        {
          id: 'iuf-6-q6',
          type: 'case',
          question: 'Wörz-Faden: Ein Startup wächst von 40 auf 320 Mitarbeitende und merkt, dass der „Flurfunk“ nicht mehr reicht. Erkläre die Krise mithilfe von Dunbar, Harari und 2 Kulturfunktionen.',
          promptHint: 'Dunbar’s Number (~150) überschritten → Übergang zu Hararis gemeinsamen Fiktionen → gezielte Kultur (Orientierung, Koordination, Integration).',
          rubric: [
            'Erklärt Dunbar (~150): Informelle Sprache/Klatsch trägt bis ~150 Personen',
            'Erklärt Harari (>150): Großkooperation braucht gemeinsame Fiktionen (Werte, Marke, Regeln)',
            'Nennt mindestens 2 der 7 Kulturfunktionen (z. B. Orientierung, Koordination, Integration)',
            'Verbindet dies mit dem Übergang zu formalen Strukturen ohne die Kultur zu vernachlässigen'
          ],
          modelAnswer: 'Bis rund 150 Personen (Dunbar’s Number) genügen informelle Sprache, persönliche Beziehungen und Klatsch zur Koordination. Mit 320 Mitarbeitenden überschreitet das Startup diese Schwelle deutlich: Nach Yuval Harari braucht Großkooperation nun geteilte Fiktionen (klare Vision, gemeinsame Werte, formale Regeln). Eine bewusst gepflegte Kultur übernimmt dabei zentrale Funktionen wie Orientierung, Koordination und Integration (Wir-Gefühl), damit formale Strukturen auch im Alltag getragen werden.'
        }
      ]
    },
    {
      id: 'iuf-7',
      title: 'Wörz Teil 2: Organisationsformen, Mintzberg & DEI',
      subtitle: 'Linien, Sparten, Center, Mintzberg-Bausteine & Diversity-Dynamik',
      duration: '10 Min',
      xp: 75,
      profPdf: { path: '01_Internationale Unternehmensführung/02_Teil Wörz-Hackenberg - Organisation/01_Vorlesung/Skript IUF Organisation WS 2627.pdf', page: 48, label: 'Prof. Wörz Skript (ab S. 48)' },
      originalVideo: { subjectKey: 'iuf', startSec: 3565, label: 'Kapitel-Video S. 17 (59:25)' },
      scenes: [
        {
          badge: 'Aufbau, Ablauf & Linien',
          title: 'Organisationsformen sicher unterscheiden',
          bullets: [
            'Aufbau = statisch (Wer was?) · Ablauf = dynamisch (Wann, wo, wie oft?) · Informelle Orga immer einbeziehen!',
            'Einlinie (Einheit der Auftragserteilung): Funktional · Stablinie (Stab OHNE Weisung!) · Divisional (2. Ebene Objekt, 3. Funktion!)',
            'Mehrlinie (kürzester Weg): Matrix (2 Dimensionen) · Tensor (3+) · Netzwerk'
          ],
          highlight: 'Center-Stufen: Cost (Kosten) → Revenue (Erlös) → Profit (Gewinn) → Investment (+ Investition!)',
          caption: 'Falle: Divisionale Organisation ist ein EINLINIENSYSTEM! Holding-Töchter sind rechtlich selbstständig.'
        },
        {
          badge: 'Henry Mintzberg',
          title: '5+1 Bausteine & „Kein One fits all“',
          bullets: [
            'Bausteine: Strategische Spitze · Mittellinie · Operativer Kern · Technostruktur · Hilfsstäbe (+ Ideologie als Halo)',
            '5 Konfigurationen (1979): Einfache Struktur · Maschinenbürokratie · Expertokratie · Divisionalisierung · Adhocratie',
            'Mintzberg 2024: Personal Enterprise · Programmed Machine · Professional Assembly · Project Pioneer'
          ],
          highlight: 'Goldenes Schlussfazit: Es gibt KEIN „one fits all“ – Struktur hängt von Kontext, Kultur, Größe & Branche ab!',
          caption: 'Mit diesem Kontingenz-Fazit kannst du fast jede Wörz-Beurteilungsfrage abrunden.'
        },
        {
          badge: 'Fokusthema DEI',
          title: 'Diversity, Equity, Inclusion & Kritik',
          bullets: [
            'Diversity = Kollektiv (Einzelne sind einzigartig!) · Equity = Barrieren ausgleichen (Quoten) · Inclusion = Zugehörigkeit',
            'Civil Rights Act 1964 (USA) · Charta der Vielfalt 2006 (DE, 7 Dimensionen, prüft Umsetzung nicht)',
            'Similarity-Attraction (Donn Byrne): Diverse Teams brauchen länger → Ähnlichkeiten fördern für Wir-Gefühl!'
          ],
          highlight: 'Kritik (Dobbin/Kalev): Stigma „Quotenmitarbeiter“ vermeiden → Programme für ALLE öffnen!',
          caption: 'DEI darf laut Skript nicht zulasten von Leistung, Fähigkeiten und Motivation gehen.'
        }
      ],
      summary: {
        tldr: 'Einliniensysteme (funktional, Stablinie, divisional) sichern klare Weisungen; Mehrliniensysteme (Matrix, Tensor) bringen Mehrperspektivität bei höherem Konfliktpotenzial. Mintzbergs Kernbotschaft: Kein „one fits all“. Bei DEI zählt das Zusammenspiel aus Diversity, Equity, Inclusion und aktivem Team-Management (Byrne).',
        merke: 'Stab hat KEINE Weisungsbefugnis. Divisional = Einlinie. Matrix = bekannteste Mehrlinie. Similarity-Attraction = Donn Byrne (nicht Dunbar!).',
        trap: 'Informelle Organisation NICHT verbieten wollen – sie ist ein unvermeidbares Korrektiv! Und Equity ≠ Equality.',
        formula: 'Cost → Revenue → Profit → Investment Center (steigende Autonomie & Agency-Konflikt!)',
        example: 'Krankenhaus / Hochschule = Expertokratie (Mintzberg); Startup = Einfache Struktur; Agentur / Forschung = Adhocratie.'
      },
      exercises: [
        {
          id: 'iuf-7-q1',
          type: 'mc',
          question: 'Welche Aussage zu den Organisationsformen im Wörz-Skript ist RICHTIG?',
          options: [
            'Die divisionale Organisation ist ein klassisches Mehrliniensystem',
            'Stabsstellen besitzen fachliche und disziplinarische Weisungsbefugnis gegenüber der Linie',
            'Die Matrixorganisation ist die bekannteste Form des Mehrliniensystems mit zwei gleichberechtigten Dimensionen',
            'Bei einer Holding sind die Divisionen rechtlich unselbstständige Abteilungen'
          ],
          answer: 2,
          explanation: 'Divisional ist Einlinie, Stäbe haben keine Weisungsbefugnis, Holding-Einheiten sind rechtlich selbstständig – nur Aussage C (Matrix = Mehrlinie) stimmt!'
        },
        {
          id: 'iuf-7-q2',
          type: 'mc',
          question: 'Eine Sparte darf eigenständig über Beschaffung, Produktion, Absatz UND größere Maschineninvestitionen entscheiden. Welches Center-Konzept liegt vor?',
          options: [
            'Cost Center',
            'Revenue Center',
            'Profit Center',
            'Investment Center'
          ],
          answer: 3,
          explanation: 'Erst das Investment Center hat zusätzlich eigene Investitionsentscheidungen und wird an der Kapitalrentabilität gemessen.'
        },
        {
          id: 'iuf-7-q3',
          type: 'mc',
          question: 'Was beschreibt das Similarity-Attraction-Paradigma nach Donn Byrne im DEI-Kapitel?',
          options: [
            'Diverse Teams arbeiten automatisch vom ersten Tag an konfliktfreier',
            'Menschen fühlen sich unter Ähnlichen am wohlsten → Manager müssen in diversen Teams gezielt Gemeinsamkeiten fördern, um ein Wir-Gefühl aufzubauen',
            'Alle Mitarbeitenden einer Firma müssen dieselbe Nationalität haben',
            'Quoten lösen alle Konflikte im Team'
          ],
          answer: 1,
          explanation: 'Nach Byrne fühlen sich Menschen unter Ähnlichen wohler; diverse Teams brauchen daher länger für Identität und aktives Management für ein Wir-Gefühl.'
        },
        {
          id: 'iuf-7-q4',
          type: 'mc',
          question: 'Welcher Konfiguration nach Henry Mintzberg (1979) entsprechen typischerweise ein Krankenhaus oder eine Universität mit hochqualifizierten Fachkräften im operativen Kern?',
          options: [
            'Maschinenbürokratie',
            'Expertokratie (Professional Bureaucracy)',
            'Einfache Struktur',
            'Divisionalisierte Form'
          ],
          answer: 1,
          explanation: 'Expertokratie: Der operative Kern (Ärzte, Professoren) trägt die Hauptmacht, standardisiert über Qualifikationen. Startup = Einfache Struktur; Agentur/Forschung = Adhocratie.'
        },
        {
          id: 'iuf-7-q5',
          type: 'tf',
          question: 'Aussage: „Die informelle Organisation entsteht durch persönliche Netzwerke abseits des Organigramms und sollte von der Geschäftsleitung konsequent verboten werden.“',
          answer: false,
          explanation: 'Falsch! Die informelle Organisation lässt sich nicht verbieten — sie dient oft als unverzichtbares Korrektiv starrer formaler Regeln und muss vom Management bewusst einbezogen werden.'
        },
        {
          id: 'iuf-7-q6',
          type: 'mc',
          question: 'Worin liegt der Unterschied zwischen Equity und Equality im DEI-Kapitel — und was warnen Dobbin & Kalev?',
          options: [
            'Equity gibt allen identisch dasselbe; Equality gleicht Barrieren aus',
            'Equality = gleiche Mittel für alle; Equity = ungleiche Startbedingungen/Barrieren gezielt ausgleichen. Dobbin/Kalev warnen vor Stigma („Quotenmitarbeiter“) → Programme für ALLE öffnen!',
            'Beide Begriffe bedeuten reine Frauenquoten',
            'Equity bedeutet ausschließlich Beteiligung am Eigenkapital'
          ],
          answer: 1,
          explanation: 'Equity gleicht strukturelle Barrieren aus, darf aber laut Skript nicht zulasten von Leistung/Motivation gehen — offene Programme für alle vermeiden Stigma (Dobbin/Kalev).'
        }
      ]
    },
    {
      id: 'iuf-8',
      title: 'NEU (ELO): Leffers Kap. 5.1 – Grundlagen Strategie',
      subtitle: 'Chandler vs. Mintzberg, Honda, 5 P, 3 Strategieebenen, SGE & KKV',
      duration: '8 Min',
      xp: 75,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 5 - Strategisches Management (Teil 1).pdf', page: 1, label: 'Prof. Leffers Kap. 5 Teil 1 (NEU ELO!)' },
      originalVideo: { subjectKey: 'iuf', startSec: 2900, label: 'Kapitel-Video S. 13 (48:20)' },
      scenes: [
        {
          badge: 'Original Kap. 5.1 (Folie 5–10)',
          title: 'Chandler (Plan) vs. Mintzberg (Muster) & Honda',
          bullets: [
            'Nokia vs. Apple (2007): 40 % Marktanteil schützen vs. Ökosystem/Software aufbauen',
            'Alfred Chandler (1962): Strategie als rationaler, vorausschauender PLAN',
            'Henry Mintzberg (1987): Strategie als MUSTER („pattern in a stream of decisions“) → oft erst im Rückblick erkennbar!',
            'Mintzberg/Waters (1985): Beabsichtigt → Bewusst vs. Nicht realisiert + EMERGENT → Realisierte Strategie (Honda 1959–63: große Bikes scheitern, kleine Super Cubs erobern USA!)'
          ],
          highlight: 'Lehre Honda: Erfolg hat, wer Signale am Markt ernst nimmt und schnell umsteuert!',
          caption: 'Direkt aus Leffers’ neuem Original-PDF „Kap 5 - Strategisches Management (Teil 1).pdf“!'
        },
        {
          badge: 'Original Folie 11',
          title: 'Die fünf P der Strategie (Mintzberg 1987)',
          bullets: [
            'Plan: bewusst geplante Handlungsfolge (VW Ziele bis 2030)',
            'Ploy: Spielzug gegen Wettbewerber (Kapazitätsausbau ankündigen zur Abschreckung)',
            'Pattern: Muster im Verhalten (IKEA: Selbstbedienung & Flachpaket)',
            'Position: Platz im Markt (Aldi Discounter, Miele Premium) · Perspective: Denkweise (Apple: Technik & Design)'
          ],
          highlight: 'Alle 5 P sicher mit je 1 Original-Folienbeispiel unterscheiden können!',
          caption: 'Achtung: Ploy = gezielter Spielzug gegen Konkurrenz; Pattern = gelebtes Muster!'
        },
        {
          badge: 'Original Folie 12–17',
          title: '3 Strategieebenen, SGE (Bayer) & KKV',
          bullets: [
            'Unternehmensstrategie (Vorstand: „In welchen Geschäften?“) → Siemens Portfolio-Umbau zur „One Tech Company“',
            'Geschäftsfeldstrategie (Geschäftseinheit: „Wie gewinnen wir?“) → Mercedes-Benz Luxusstrategie („Value over Volume“)',
            'Funktionalstrategie (Funktionsbereiche: „Wie trägt Funktion bei?“) → VW Plattformstrategie (MQB/MEB)',
            'KKV (Backhaus/Voeth): Wettbewerbsvorteil aus Kundensicht muss 1) wichtig, 2) wahrgenommen, 3) dauerhaft sein!'
          ],
          highlight: '4 Merkmale einer SGE (Bayer: Pharma, Crop Science, Consumer Health): eigene Kunden/Wettbewerber, eigene Strategie, weitgehend unabhängig, eigene Ergebnisverantwortung!',
          caption: 'Original-Übung von Folie 19 direkt im Quiz üben!'
        },
        {
          badge: 'Original Folie 18–20',
          title: 'Übung Strategieebenen & Brücke zu Kap. 5.2–5.3',
          bullets: [
            'Unternehmensstrategie (Portfolio): Bayer prüft Consumer-Health-Abspaltung · Siemens kauft Altair',
            'Geschäftsfeldstrategie (Wettbewerb im Markt): Ryanair streicht Gratis-Getränke · Mercedes-Benz „Value over Volume“',
            'Funktionalstrategie (Funktionsbereich): VW MQB/MEB-Plattform · BMW baut Batteriewerk · dm stellt 1.000 Azubis ein',
            'Weiter in den nächsten 2 Kapiteln: Kap. 5.2 Strategische Analyse (PESTEL, VRIO, SWOT/TOWS) & Kap. 5.3 Optionen (Ansoff, BCG, McKinsey, Porter, Blue Ocean) + Krones-Gastvortrag!'
          ],
          highlight: 'Auf ELO jetzt komplett verfügbar: Kap. 5 Teil 2 (54 Folien) ist vollständig in Lektion 9 & 10 eingearbeitet!',
          caption: 'Prüfungs-Tipp: Immer genau unterscheiden, ob Portfolio (Unternehmen), Wettbewerb (Geschäftsfeld) oder Bereich (Funktion) gemeint ist.'
        }
      ],
      summary: {
        tldr: 'Strategie ist zugleich rationaler Plan (Chandler) und emergentes Muster (Mintzberg, Beispiel Honda). Sie wird auf 3 Ebenen formuliert (Unternehmens-, Geschäftsfeld-, Funktionalstrategie) und zielt auf einen komparativen Konkurrenzvorteil (KKV: wichtig, wahrgenommen, dauerhaft).',
        merke: '5 P (Mintzberg): Plan, Ploy, Pattern, Position, Perspective. 3 KKV-Kriterien: wichtig, wahrgenommen, dauerhaft. 4 SGE-Merkmale: eigene Kunden/Konkurrenz, eigene Strategie, unabhängig, eigene Ergebnisverantwortung.',
        trap: 'Beabsichtigte Strategie ≠ realisierte Strategie (ein Teil wird nicht realisiert, dafür kommen emergente Strategien hinzu!).',
        formula: 'Realisierte Strategie = Bewusste (geplante) Strategie + Emergente Strategie',
        example: 'Original-Übung Folie 19: Bayer spaltet Consumer Health ab = Unternehmensstrategie · Ryanair streicht Gratis-Getränke = Geschäftsfeldstrategie · BMW baut Batteriewerk / dm stellt 1.000 Azubis ein = Funktionalstrategie!'
      },
      exercises: [
        {
          id: 'iuf-8-q1',
          type: 'mc',
          question: 'Original-Übung Leffers Kap. 5 Folie 19: „Bayer prüft, die Consumer-Health-Sparte abzuspalten“ und „Siemens kauft Altair“. Auf welcher Strategieebene fallen diese Entscheidungen?',
          options: [
            'Funktionalstrategie',
            'Geschäftsfeldstrategie',
            'Unternehmensstrategie (Portfolio: „In welchen Geschäften wollen wir tätig sein?“)',
            'Operative Disposition'
          ],
          answer: 2,
          explanation: 'Zukäufe und Abspaltungen ganzer Geschäftseinheiten/SGEs betreffen das Portfolio → Unternehmensstrategie (Zuständigkeit: Vorstand).'
        },
        {
          id: 'iuf-8-q2',
          type: 'mc',
          question: 'Welches der 5 P nach Mintzberg (1987) beschreibt das Beispiel „Ein Unternehmen kündigt einen Kapazitätsausbau an, um Konkurrenten abzuschrecken“?',
          options: [
            'Plan',
            'Ploy (Spielzug gegen Wettbewerber)',
            'Pattern',
            'Perspective'
          ],
          answer: 1,
          explanation: 'Ploy = strategischer Spielzug gegen Wettbewerber. Pattern = Verhaltensmuster (IKEA), Position = Platz im Markt (Aldi/Miele), Perspective = Denkweise (Apple).'
        },
        {
          id: 'iuf-8-q3',
          type: 'mc',
          question: 'Welche drei Kriterien muss ein Komparativer Konkurrenzvorteil (KKV nach Backhaus/Voeth, Folie 17) aus Kundensicht erfüllen?',
          options: [
            'Billig, patentiert, international',
            'Wichtig, wahrgenommen, dauerhaft',
            'Kurzfristig, messbar, risikolos',
            'Geplant, emergent, realisiert'
          ],
          answer: 1,
          explanation: 'Ein echter KKV muss für den Kunden 1) wichtig, 2) wahrgenommen und 3) dauerhaft (verteidigbar gegenüber Konkurrenz) sein.'
        },
        {
          id: 'iuf-8-q4',
          type: 'tf',
          question: 'Aussage (Folie 9–10): „Am Beispiel Hondas auf dem US-Motorradmarkt zeigt sich, dass die realisierte Strategie immer identisch mit dem ursprünglichen strategischen Plan ist.“',
          answer: false,
          explanation: 'Falsch! Hondas Plan (große Motorräder) scheiterte technisch – erst die unerwartete Nachfrage nach den kleinen Super Cubs führte als EMERGENTE Strategie zur Marktführerschaft.'
        },
        {
          id: 'iuf-8-q5',
          type: 'mc',
          question: 'Ausblick Kap. 5.2 (Barney VRIO-Framework): Welche vier Kriterien muss eine Ressource erfüllen, um einen dauerhaften Wettbewerbsvorteil zu sichern?',
          options: [
            'Visible, Rapid, International, Operational',
            'Valuable, Rare, Inimitable, Organized (to capture value)',
            'Variable, Reliable, Integrated, Optimal',
            'Vision, Revenue, Innovation, Output'
          ],
          answer: 1,
          explanation: 'VRIO (Resource-Based View nach Barney): Eine Ressource muss wertvoll (Valuable), selten (Rare), schwer imitierbar (Inimitable) und organisatorisch nutzbar (Organized) sein.'
        },
        {
          id: 'iuf-8-q6',
          type: 'mc',
          question: 'Original-Übung Leffers Kap. 5 Folie 19: „Ryanair streicht Gratis-Getränke zur Kostenführerschaft“ und „VW nutzt konzernweit die Plattformen MQB/MEB in der Produktion“. Welche Strategieebenen sind das?',
          options: [
            'Beides sind Unternehmensstrategien',
            'Ryanair = Geschäftsfeldstrategie („Wie gewinnen wir im Markt?“); VW MQB/MEB = Funktionalstrategie („Wie trägt die Funktion Produktion/F&E bei?“)',
            'Ryanair = Funktionalstrategie; VW = Unternehmensstrategie',
            'Beides sind rein operative Maßnahmen'
          ],
          answer: 1,
          explanation: 'Exakte Folie-19-Zuordnung: Portfolio (Abspaltung/Zukauf) = Unternehmensstrategie · Wettbewerbsposition im Markt (Ryanair/Mercedes) = Geschäftsfeldstrategie · Einzelbereich F&E/HR/Produktion (VW-Plattform, dm-Azubis) = Funktionalstrategie!'
        },
        {
          id: 'iuf-8-q7',
          type: 'mc',
          question: 'Welche vier Merkmale machen eine Geschäftseinheit (z. B. Bayer Crop Science) zu einer echten Strategischen Geschäftseinheit (SGE)?',
          options: [
            'Eigene Kunden/Wettbewerber, eigene Strategie, weitgehend unabhängig von anderen SGEs, eigene Ergebnisverantwortung',
            'Mindestens 10.000 Mitarbeitende, Börsennotierung, eigener Vorstand, Sitz in Deutschland',
            'Nur eigenes Marketingbudget und eigene Website',
            'Gleiche Kunden und identische Produkte wie alle anderen Sparten'
          ],
          answer: 0,
          explanation: 'Die 4 SGE-Kriterien aus Leffers Kap. 5: (1) eigener Kunden-/Wettbewerberkreis, (2) eigene Strategie möglich, (3) weitgehend unabhängig, (4) eigene Ergebnisverantwortung.'
        }
      ]
    },
    {
      id: 'iuf-9',
      title: 'NEU (ELO): Leffers Kap. 5.2 – Strategische Analyse',
      subtitle: 'PESTEL & Zölle, Hindsight Bias, Five Forces, VRIO/Xerox, Dynamic Capabilities, SWOT/TOWS & Bayer-Gap',
      duration: '10 Min',
      xp: 85,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 5 - Strategisches Management (Teil 2).pdf', page: 1, label: 'Prof. Leffers Kap. 5 Teil 2 (54 Folien, NEU ELO!)' },
      scenes: [
        {
          badge: 'Globale Umwelt (Folien 3–13)',
          title: 'PESTEL, US-Zölle, Hindsight Bias & Schwache Signale',
          bullets: [
            '3 Analyse-Ebenen: Globale Umwelt (PESTEL, Megatrends, Szenarien) → Branche (Five Forces, Strategische Gruppen) → Unternehmen (Kernkompetenzen, VRIO, Benchmarking) → Synthese: SWOT/TOWS!',
            'PESTEL-Praxis US-Zölle Auto (Stand 11/2026): Bis 2025 2,5 % Zoll → April 2025 +25 % → Sommer 2025 USA–EU 15 %. Profiteure mit US-Werken: BMW (Spartanburg), Mercedes (Tuscaloosa), VW (Chattanooga).',
            'Fall Daimler Truck China 2022 (Diesel vs. Gas-Lkw) → Rückschaufehler (Hindsight Bias, Fischhoff 1975): Im Nachhinein wirkt alles „klar“. Gegenmittel: Annahmen dokumentieren, Pre-Mortem (Klein 2007), Prozess statt nur Ergebnis bewerten!',
            'Megatrends (≥25 Jahre, global, alle Lebensbereiche: Konnektivität, Silver Society, Neo-Ökologie, New Work) vs. Schwache Signale (Ansoff 1975): 2017 Transformer-Paper → 2022 ChatGPT → 2023 Massenmarkt.'
          ],
          highlight: 'Pre-Mortem (Gary Klein 2007): Vor der Entscheidung fragen „Stell dir vor, in 3 Jahren ist es gescheitert – warum?“',
          caption: 'Direkt aus Leffers’ neuem Original-PDF „Kap 5 - Strategisches Management (Teil 2).pdf“ (Folien 3–13)!'
        },
        {
          badge: 'Branchenanalyse (Folien 14–18)',
          title: 'Porters Five Forces (Streaming) & Strategische Gruppen',
          bullets: [
            'Porters Five Forces (1980/2008): (1) Rivalität bestehender Wettbewerber, (2) Bedrohung durch neue Anbieter, (3) Verhandlungsmacht der Lieferanten, (4) Verhandlungsmacht der Abnehmer, (5) Bedrohung durch Ersatzprodukte.',
            'Original-Übung Streaming-Markt (Netflix, Disney+): Niedrige Wechselkosten (hohe Abnehmermacht!), starker Wettbewerb um Exklusiv-Inhalte (hohe Lieferantenmacht bei Studios/Stars), enorme Rivalität & Substitute (YouTube, TikTok, Gaming).',
            'Strategische Gruppen: Unternehmen mit ähnlichem Geschäftsmodell innerhalb einer Branche, getrennt durch Mobilitätsbarrieren.',
            'Original-Beispiel Lebensmittelhandel: Aldi/Lidl (Discounter) · Edeka/Rewe (Vollsortimenter) · Kaufland/Globus (SB-Warenhaus) · Alnatura (Bio) · Flink (Quick Commerce).'
          ],
          highlight: 'Wettbewerb ist innerhalb derselben strategischen Gruppe am härtesten – Wechsel zwischen Gruppen verhindern Mobilitätsbarrieren!',
          caption: 'Klausur-Tipp: Bei Five Forces immer alle 5 Kräfte sauber benennen und konkret an der Branche begründen!'
        },
        {
          badge: 'Unternehmensanalyse (Folien 19–27)',
          title: 'Outside-in vs. Inside-out, VRIO (Xerox), Dynamic Capabilities',
          bullets: [
            'Marktorientiert (outside-in, Porter): Zuerst attraktive Branche wählen, dann Ressourcen aufbauen vs. Ressourcenorientiert (inside-out, Wernerfelt/Barney/Prahalad-Hamel): Baum-Metapher – Wurzeln = Kernkompetenzen, Früchte = Endprodukte (Honda Motoren, Canon Optik/Lithografie, Amazon IT/AWS, Trumpf Laser für ASML)!',
            'VRIO-Modell (Barney 1991) mit 5 Stufen: Wettbewerbsnachteil → Gleichheit → vorübergehender Vorteil → UNGENUTZTER Vorteil (V+R+I=Ja, O=Nein!) → dauerhafter Vorteil.',
            'Prüfungsklassiker Xerox (O = Nein!): Xerox PARC erfand Maus & grafische Oberfläche, organisierte aber keine Vermarktung → Apple & Microsoft machten das Geschäft! Übung auf Folie 24: IKEA VRIO!',
            'Dynamic Capabilities (Teece 1997/2007): Sensing (erkennen) → Seizing (ergreifen) → Transforming (umbauen) – Beispiel Netflix (1997 DVD → 2007 Streaming → 2013 Originals → 2022/23 Werbe-Abo & Passwort-Teilen beendet). Benchmarking (Camp 1989): intern / Wettbewerber / branchenfremd – ersetzt aber keine eigene Strategie!'
          ],
          highlight: 'VRIO-Falle: Ohne O („Organized“) entsteht nur ein UNGENUTZTER Wettbewerbsvorteil (Original-Beispiel Xerox)!',
          caption: 'Dynamic Capabilities erklären, wie sich Unternehmen in dynamischen Märkten immer wieder neu erfinden.'
        },
        {
          badge: 'Synthese & Gap (Folien 28–33)',
          title: 'SWOT/TOWS (Mercedes 2026) & Gap-Analyse (Bayer Patentklippe)',
          bullets: [
            'SWOT (Andrews 1971): Intern = Strengths & Weaknesses · Extern = Opportunities & Threats. Erst die TOWS-Matrix (Weihrich 1982) macht daraus Strategien: SO (Ausbauen) · WO (Aufholen) · ST (Absichern) · WT (Vermeiden)!',
            'Original-Beispiel Mercedes-Benz 2026: Marke/Luxus (S) + E-Plattform/Software-Schwäche & China-Druck (W/T) → konkrete SO/WO/ST/WT-Optionen ableiten (inkl. KI-Lab-Checkliste auf Folie 30).',
            'Gap-Analyse (Ansoff 1965): Differenz zwischen Zielkurve und Status-quo-Projektion = Gesamtlücke → zerfällt in Operative Lücke (Effizienz im Bestand) und Strategische Lücke (neue Produkte/Märkte nötig!).',
            'Bayer-Anker Patentklippe (Folie 32): US-Patent für Blockbuster Xarelto 2025 abgelaufen (1–1,5 Mrd. € Umsatzverlust allein 2025!), Eylea folgt 2027 → strategische Antwort: Pipeline-Wachstum mit Nubeqa, Kerendia, Beyonttra, Lynkuet & Asundexian!'
          ],
          highlight: 'Bayer-Patentklippe (Xarelto −1–1,5 Mrd. €) ist das Paradebeispiel für eine STRATEGISCHE Lücke, die reine Kostensenkung nicht schließen kann!',
          caption: 'SWOT analysiert – TOWS leitet 4 konkrete Stoßrichtungen ab (SO, WO, ST, WT)!'
        }
      ],
      summary: {
        tldr: 'Kap. 5.2 verbindet Außenanalyse (PESTEL, Megatrends, Schwache Signale, Five Forces, Strategische Gruppen) mit Innenanalyse (Kernkompetenzen, VRIO, Dynamic Capabilities, Benchmarking) und überführt sie über SWOT/TOWS und Gap-Analyse (Bayer Patentklippe!) in konkrete Handlungsoptionen.',
        merke: 'Hindsight Bias (Fischhoff) → Pre-Mortem (Klein)! VRIO ohne O = ungenutzter Vorteil (Xerox). Dynamic Capabilities (Teece) = Sensing → Seizing → Transforming (Netflix). TOWS = SO/WO/ST/WT. Bayer-Gap = Xarelto-Patentklippe (−1–1,5 Mrd. €).',
        trap: 'SWOT ist noch KEINE Strategie – erst die TOWS-Matrix verknüpft S/W mit O/T! Und eine strategische Lücke (Patentklippe) lässt sich niemals nur operativ durch Kostensenken schließen!',
        formula: 'Gesamtlücke (Ansoff) = Operative Lücke + Strategische Lücke   |   Dynamic Capabilities = Sensing → Seizing → Transforming',
        example: 'Xerox erfand Maus & GUI (V+R+I = Ja), war aber nicht organisiert (O = Nein) → ungenutzter Vorteil, genutzt von Apple & Microsoft!'
      },
      exercises: [
        {
          id: 'iuf-9-q1',
          type: 'mc',
          question: 'Leffers Kap. 5 Teil 2 (Folie 8–9, Fall Daimler Truck China 2022): Welcher psychologische Denkfehler wird durch das Rollenspiel illustriert und welches Gegenmittel nach Gary Klein (2007) schlägt die Vorlesung vor?',
          options: [
            'Halo-Effekt; Gegenmittel: mehr Hierarchieebenen',
            'Rückschaufehler (Hindsight Bias, Fischhoff 1975); Gegenmittel: Annahmen vorab dokumentieren, Pre-Mortem (Klein 2007) und Prozess statt nur Ergebnis bewerten',
            'Groupthink; Gegenmittel: Benchmarking',
            'Ankereffekt; Gegenmittel: BCG-Matrix'
          ],
          answer: 1,
          explanation: 'Im Rückblick wirkt die China-Gas-Lkw-Entwicklung „offensichtlich“ (Hindsight Bias, Fischhoff 1975). Gegenmittel laut Folie 9: Annahmen dokumentieren, Pre-Mortem (Klein 2007) und Entscheidungsprozess bewerten!'
        },
        {
          id: 'iuf-9-q2',
          type: 'mc',
          question: 'Im VRIO-Modell nach Barney (1991, Folie 21–22) erfüllt eine Ressource V (Valuable), R (Rare) und I (Inimitable), scheitert aber an O (Organized). Was ist die Folge und welches Original-Beispiel nennt Prof. Leffers?',
          options: [
            'Wettbewerbsnachteil – Beispiel Nokia',
            'Wettbewerbsgleichheit – Beispiel Aldi',
            'Ungenutzter Wettbewerbsvorteil – Beispiel Xerox (erfand Maus & GUI im PARC, nutzte sie aber nicht → Apple & Microsoft)',
            'Dauerhafter Wettbewerbsvorteil – Beispiel Trumpf'
          ],
          answer: 2,
          explanation: 'Die 5 VRIO-Stufen auf Folie 21–22: V=Nein (Nachteil) → R=Nein (Gleichheit) → I=Nein (vorübergehend) → O=Nein (UNGENUTZTER Vorteil, Beispiel Xerox!) → alle 4 Ja (dauerhafter Vorteil).'
        },
        {
          id: 'iuf-9-q3',
          type: 'mc',
          question: 'Aus welchen drei Fähigkeiten bestehen die Dynamic Capabilities nach Teece (1997/2007, Folie 25) – illustriert am Wandel von Netflix (DVD → Streaming → Originals → Werbe-Abo)?',
          options: [
            'Planning, Organizing, Controlling',
            'Sensing (Chancen/Risiken erkennen), Seizing (ergreifen/investieren), Transforming (Organisation umbauen)',
            'Strengths, Weaknesses, Opportunities',
            'Eliminating, Reducing, Raising'
          ],
          answer: 1,
          explanation: 'Dynamic Capabilities (Teece): Sensing → Seizing → Transforming. Netflix erkannte Streaming früh (Sensing), investierte in Plattform & Originals (Seizing) und baute das Geschäftsmodell um bis zum DVD-Ende 2023 (Transforming).'
        },
        {
          id: 'iuf-9-q4',
          type: 'mc',
          question: 'Worin liegt laut Gap-Analyse (Ansoff 1965, Folie 31–32) das Kernproblem von Bayers Patentklippe (Xarelto US-Patent 2025 abgelaufen: 1–1,5 Mrd. € Umsatzverlust; Eylea 2027)?',
          options: [
            'Eine rein operative Lücke, die allein durch Überstunden in der Produktion geschlossen wird',
            'Eine strategische Lücke, die nicht allein durch Effizienz im Bestandsgeschäft, sondern nur durch neue Produkte (z. B. Nubeqa, Kerendia, Beyonttra) geschlossen werden kann',
            'Ein reiner Buchungsfehler in der Bilanz',
            'Eine Schwäche im Benchmarking'
          ],
          answer: 1,
          explanation: 'Exakt laut Folie 32: Wenn Blockbuster-Patente auslaufen (Xarelto −1–1,5 Mrd. € in 2025, Eylea 2027), reicht operative Optimierung nicht – Bayer braucht neue Wachstumstreiber aus der Pipeline (strategische Lücke!).'
        },
        {
          id: 'iuf-9-q5',
          type: 'mc',
          question: 'Wie erweitert die TOWS-Matrix (Weihrich 1982, Folie 28–29) die klassische SWOT-Analyse (Andrews 1971)?',
          options: [
            'Sie ersetzt externe Faktoren komplett durch interne Kennzahlen',
            'Sie verknüpft interne Stärken/Schwächen gezielt mit externen Chancen/Risiken zu vier konkreten Strategierichtungen: SO (Ausbauen), WO (Aufholen), ST (Absichern), WT (Vermeiden)',
            'Sie berechnet den relativen Marktanteil',
            'Sie ist identisch mit Porters Wertkette'
          ],
          answer: 1,
          explanation: 'SWOT ist nur Bestandsaufnahme; erst TOWS (Weihrich 1982) leitet konkrete Strategieoptionen ab: SO (Ausbauen), WO (Aufholen), ST (Absichern), WT (Vermeiden) – auf Folie 29 am Beispiel Mercedes-Benz 2026!'
        },
        {
          id: 'iuf-9-q6',
          type: 'tf',
          question: 'Aussage (Folie 17–18 & 27): „Im deutschen Lebensmittelhandel gehören Aldi/Lidl, Edeka/Rewe und Flink derselben strategischen Gruppe an, und durch Benchmarking allein lässt sich eine eigene Strategie vollständig ersetzen.“',
          answer: false,
          explanation: 'Doppelt falsch! (1) Aldi/Lidl (Discounter), Edeka/Rewe (Vollsortimenter) und Flink (Quick Commerce) bilden VERSCHIEDENE strategische Gruppen mit Mobilitätsbarrieren. (2) Folie 27 warnt explizit: Wer nur kopiert (Benchmarking), ersetzt keine eigene Strategie!'
        },
        {
          id: 'iuf-9-q7',
          type: 'mc',
          question: 'Was unterscheidet „Schwache Signale“ (Ansoff 1975, Folie 11) von einem Megatrend – und welches Praxisbeispiel nennt Prof. Leffers?',
          options: [
            'Schwache Signale dauern immer über 50 Jahre; Beispiel: Urbanisierung',
            'Schwache Signale sind frühe, noch unscharfe Vorboten großer Umbrüche – Beispiel: 2017 Transformer-Paper → 2022 ChatGPT → 2023 Massenmarkt (Megatrends wirken dagegen ≥25 Jahre global in allen Lebensbereichen)',
            'Schwache Signale treten nur im Marketing auf',
            'Megatrends sind kurzfristige Modeerscheinungen unter 2 Jahren'
          ],
          answer: 1,
          explanation: 'Megatrends = ≥25 Jahre, global, alle Lebensbereiche (z. B. Silver Society, Neo-Ökologie). Schwache Signale (Ansoff 1975) = frühe, unscharfe Vorboten wie das 2017er Transformer-Paper vor dem ChatGPT-Durchbruch!'
        }
      ]
    },
    {
      id: 'iuf-10',
      title: 'NEU (ELO): Leffers Kap. 5.3 & Krones-Gastvortrag',
      subtitle: 'Ansoff, Erfahrungskurve, BCG/McKinsey (Apple & Bayer), Porter, Wertkette, Blue Ocean & Krones/China',
      duration: '11 Min',
      xp: 90,
      profPdf: { path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 5 - Strategisches Management (Teil 2).pdf', page: 33, label: 'Prof. Leffers Kap. 5 Teil 2 (ab F. 33) + Gastvortrag Krones' },
      scenes: [
        {
          badge: 'Wachstum & Kosten (Folien 33–38)',
          title: 'Ansoff-Matrix (LEGO & Netflix) & 80-%-Erfahrungskurve',
          bullets: [
            'Ansoff-Matrix (1957): Marktdurchdringung (alt/alt, geringstes Risiko) · Marktentwicklung (altes Produkt/neuer Markt) · Produktentwicklung (neues Produkt/alter Markt) · Diversifikation (neu/neu, höchstes Risiko – Warnbeispiel LEGO 2004 fast Pleite → „back to the brick“!).',
            'Original-Übung Netflix (Folien 33–34): Ende Passwort-Teilen = Marktdurchdringung · Werbe-Abo & 190 Länder = Marktentwicklung · Originals & Live-Sport = Produktentwicklung · Handyspiele = Diversifikation!',
            '80-%-Erfahrungskurve (Henderson/BCG): Bei jeder Verdopplung der kumulierten Produktionsmenge sinken reale Stückkosten potenziell um ~20 % (1.000. Stück 100 € → 2.000. 80 € → 4.000. 64 € → 8.000. 51 €; Praxisbeispiel: E-Auto-Batterien!).',
            '4 Ursachen (Folie 36): Lerneffekte (Flugzeugbau) · Skaleneffekte (Autobau Großserie) · Techn. Fortschritt (Solarzellen) · Rationalisierung/Gleichteile (VW-Plattformen). Grenze: sinkt NICHT automatisch; Technologiesprünge entwerten Erfahrung!'
          ],
          highlight: 'Merksatz Folie 36: Lerneffekte entstehen durch Erfahrung über die Zeit, Skaleneffekte durch Größe – beide verstärken sich!',
          caption: 'Achtung Klausurfalle: Die Erfahrungskurve gilt v. a. für Massenprodukte und verführt zu einseitigem Kostenfokus!'
        },
        {
          badge: 'Portfolio-Analyse (Folien 39–45)',
          title: 'BCG-Matrix (Apple), 6 Grenzen & McKinsey-Übung Bayer',
          bullets: [
            'BCG-Matrix (Henderson 1970): Marktwachstum × Relativer Marktanteil (eigener Anteil ÷ Anteil größter Konkurrent; > 1 = Marktführer). Geldfluss: Cash Cows (Abschöpfen) finanzieren Question Marks (Offensive/Rückzug) & Stars (Investieren); Poor Dogs → Desinvestieren.',
            'Original-Beispiel Apple (Folie 42): Question Mark = Vision Pro & Apple Intelligence · Star = Services (App Store, iCloud, Pay) · Cash Cow = iPhone & Mac (Diskussion: wegen Ökosystem mehr als nur Cash Cow!) · Poor Dog = iPod (2022 eingestellt).',
            '6 BCG-Grenzen (Folie 43): Nur 2 Faktoren · Marktabgrenzung (BMW: Marktführer im Premium oder klein im Gesamtmarkt?) · Erfahrungskurve gilt nicht überall · Verbundeffekte („Dog“ stützt andere Sparten) · Selbsterfüllend · Demotivation der „Dog“-Teams!',
            'McKinsey/GE-Portfolio (9 Felder: Marktattraktivität × Wettbewerbsstärke → Wachsen / Selektiv / Abschöpfen) & Übung Bayer (Folie 45): Pharmaceuticals (wachsend/Patentklippe + Pipeline), Crop Science (Weltmarktführer, aber Glyphosat-Klagen & Agrarpreise), Consumer Health (stabil, Handelsmarken-Druck) → Aufspalten?'
          ],
          highlight: 'Relativer Marktanteil = 30 % ÷ 20 % = 1,5 (> 1 ⇒ Marktführer)! Kreisgröße im Portfolio = Umsatz!',
          caption: 'Bayers 3 Divisionen im McKinsey-Portfolio einordnen & begründen können – perfekter Leffers-Klausurstoff!'
        },
        {
          badge: 'Wettbewerb & Wertkette (Folien 46–54)',
          title: 'Porter, Outpacing, Wertkette (ZARA/Shein) & Blue Ocean',
          bullets: [
            'Porters Wettbewerbsstrategien (1980/85): Kostenführerschaft (Aldi, Ryanair, IKEA) · Differenzierung (Miele, Apple, BMW) · Kostenfokus (FlixBus, Dacia) · Differenzierungsfokus (Porsche, Rolex, Manufactum). „Stuck in the middle“: Galeria (teurer als Online, weniger speziell als Fachhandel → 3 Insolvenzen seit 2020!).',
            'Hybride Strategien / Outpacing (Gilbert/Strebel 1987): Kosten- & Leistungsvorteile NACHEINANDER kombinieren (Toyota 1960er → 1980er → Toyota & Lexus heute; BYD → Denza/Yangwang; IKEA, ZARA, dm).',
            'Wertkette (Porter 1985) & „Fit“ (jede Aktivität zahlt ein!): Ryanair (nur B737, 25 Min Boden, Sekundärflughäfen, alles extra) vs. Lufthansa (Hubs FRA/MUC, gemischte Flotte, Business/Lounges + Tochter Eurowings) · Fallstudie ZARA (Hybrid, nah an Europa) vs. Shein (Kostenführer mit extremer Geschwindigkeit, Testauflagen 100–200 Stück) · 4-Airlines-Übung (+ Emirates hybrid/Differenzierung, Condor Kostenfokus).',
            'Blue Ocean Strategy (Kim/Mauborgne 2005): Wettbewerb überflüssig machen durch Value Innovation (Nutzen ↑ UND Kosten ↓) mit dem ERRC-Raster (Eliminieren, Reduzieren, Steigern, Neu schaffen) – Beispiel Cirque du Soleil (Tiere/Stars eliminiert, Theater/Musik neu geschaffen; weitere: Nintendo Wii, Nespresso). Kritik: Blaue Ozeane werden schnell rot!'
          ],
          highlight: 'ERRC-Raster (Blue Ocean): Eliminieren · Reduzieren · Steigern · Neu schaffen – schafft Value Innovation!',
          caption: 'Jedes Modell mit mindestens 1 Original-Folienbeispiel (Galeria, Toyota/BYD, Ryanair/Lufthansa, ZARA/Shein, Cirque du Soleil) merken!'
        },
        {
          badge: 'Gastvortrag Dr. Plank (Krones AG)',
          title: 'Reaction to Chinese Competition & 4 Premium-Optionen',
          bullets: [
            'Krones AG (Head of Group Strategy Dr. Josef Plank, 13.11.2026): ~5,7 Mrd. € Umsatz in 3 Segmenten – Filling & Packaging (~4,8 Mrd., Dynafill 80k/h, Contiroll 72k/h), Process Tech (~500 Mio.), Intralogistics (~400 Mio.).',
            'China-Wettbewerb (EZB-Analogie 2024: Solar → E-Autos/Batterien → Maschinenbau im ~15-Jahres-Zyklus): 3 Treiber – (1) inländische Überkapazitäten, (2) höhere Margen im Ausland, (3) Rückenwind durch 15. Fünfjahresplan 2026–2030 (<2025 Lücken schließen, <2035 Weltspitze, <2050 globaler Benchmark).',
            '4 Strategiefelder „Ansoff to Rethink Premium“ (Infront Consulting): (1) Upgrade Premium (TCO = CAPEX + OPEX optimieren), (2) Grow into Value Segment (fit-for-purpose / Zweitmarke!), (3) Reinvent Premium (Outcome-Promises, Pay-per-use), (4) Opening up new business areas (Software/Ökosysteme).',
            'Peer-Beispiele für Value-Zweitmarken: Jungheinrich „AntOn by Jungheinrich“ (mit chinesischer EP Equipment seit 06/2025) & ENGEL „WINTEC powered by Engel“ (seit 2014)! Reflective Paper: 2 Seiten (Key Insights · Strategische Reaktionen & Priorisierung für Krones · Persönliche Reflexion).'
          ],
          highlight: 'Krones-Kernfrage: Premium upgraden (TCO senken) ODER per Zweitmarke ins Value-Segment (wie Jungheinrich AntOn / ENGEL WINTEC)?',
          caption: 'Perfekte Praxisanwendung von Ansoff, Porter & Hybrid-Strategien direkt aus der Regensburger Spitzenindustrie!'
        }
      ],
      summary: {
        tldr: 'Kap. 5.3 deckt alle großen Strategie-Optionen ab: Wachstum (Ansoff), Kosten (80-%-Erfahrungskurve), Portfolio (BCG & McKinsey inkl. Bayer), Wettbewerb (Porter, Stuck in the Middle, Outpacing, Wertkette & Blue Ocean ERRC) – ergänzt um den Krones-Gastvortrag zur strategischen Antwort auf chinesischen Wettbewerb.',
        merke: 'BCG rel. Marktanteil = eigen ÷ größter Konkurrent (>1 Marktführer). Galeria = Stuck in the Middle. Outpacing = Toyota→Lexus / BYD→Denza. Blue Ocean = ERRC (Cirque du Soleil). Krones 4 Felder = Upgrade Premium (TCO) · Grow into Value (Jungheinrich AntOn / ENGEL WINTEC) · Reinvent Premium · New Business Areas.',
        trap: 'Erfahrungskurve sinkt NICHT von selbst (aktives Management nötig & Technologiesprünge entwerten sie!). In der BCG-Matrix niemals Verbundeffekte vergessen (z. B. iPhone-Ökosystem oder „Dog“ als Türöffner)!',
        formula: 'Rel. Marktanteil = Eigener Anteil ÷ Anteil größter Konkurrent   |   TCO = CAPEX + OPEX   |   ERRC = E–R–R–C',
        example: 'Netflix in Ansoff (Folie 34): Passwort-Teilen-Ende = Durchdringung · Werbe-Abo/190 Länder = Marktentwicklung · Originals/Live-Sport = Produktentwicklung · Handyspiele = Diversifikation!'
      },
      exercises: [
        {
          id: 'iuf-10-q1',
          type: 'mc',
          question: 'Original-Übung Leffers Kap. 5 Teil 2 (Folie 33–34): Wie ordnet die Musterlösung Netflix’ Strategien korrekt in die Ansoff-Matrix (1957) ein?',
          options: [
            'Handyspiele = Marktdurchdringung; Ende Passwort-Teilen = Diversifikation',
            'Ende Passwort-Teilen = Marktdurchdringung; Werbe-Abo & 190 Länder = Marktentwicklung; Originals & Live-Sport = Produktentwicklung; Handyspiele = Diversifikation',
            'Originals = Marktentwicklung; Werbe-Abo = Produktentwicklung',
            'Alle vier Maßnahmen sind reine Marktdurchdringung'
          ],
          answer: 1,
          explanation: 'Exakte Musterlösung Folie 34: Passwort-Teilen beenden = Marktdurchdringung · Werbe-Abo/190 Länder = Marktentwicklung · Originals/Live-Sport = Produktentwicklung · Handyspiele = Diversifikation!'
        },
        {
          id: 'iuf-10-q2',
          type: 'calc',
          question: 'Leffers Folie 35 (80-%-Erfahrungskurve): Das 1.000. Stück eines Produkts kostet 100 €. Wie viel kostet das 4.000. Stück (nach zwei Verdopplungen der kumulierten Menge) bei einer 80-%-Erfahrungskurve?',
          unit: '€',
          answer: 64,
          tolerance: 0.5,
          hint: 'Bei jeder Verdopplung (1.000 → 2.000 → 4.000) multiplizierst du die Stückkosten mit 0,8.',
          steps: [
            '1.000. Stück = 100 €',
            '1. Verdopplung (2.000. Stück) = 100 € × 0,8 = 80 €',
            '2. Verdopplung (4.000. Stück) = 80 € × 0,8 = 64 € (und 8.000. Stück = 51,20 €)'
          ]
        },
        {
          id: 'iuf-10-q3',
          type: 'mc',
          question: 'BCG-Matrix (Folie 40–43): Ein Geschäftsbereich hat 30 % Marktanteil, der größte Konkurrent hat 20 %, das Marktwachstum ist niedrig. Wie lautet der relative Marktanteil, das BCG-Feld und eine zentrale Grenze der Matrix?',
          options: [
            'Rel. Marktanteil 0,67 → Poor Dog; Grenze: zu viele Faktoren',
            'Rel. Marktanteil 1,5 (>1 Marktführer) → Cash Cow (Abschöpfen); Grenzen: nur 2 Faktoren, Marktabgrenzung (BMW), Verbundeffekte („Dog“ stützt andere Sparten) & selbsterfüllende Prophezeiung',
            'Rel. Marktanteil 1,5 → Question Mark (Desinvestieren)',
            'Rel. Marktanteil 10 % → Star (Investieren)'
          ],
          answer: 1,
          explanation: '30 % ÷ 20 % = 1,5 (> 1 = Marktführer) + niedriges Wachstum = Cash Cow (Normstrategie: Abschöpfen, um Stars & Question Marks zu finanzieren). Grenzen auf Folie 43 genau merken!'
        },
        {
          id: 'iuf-10-q4',
          type: 'mc',
          question: 'Porter vs. Gilbert/Strebel (Folien 46–48): Welches Unternehmen dient Prof. Leffers als Warnbeispiel für „Stuck in the Middle“, und was beschreibt „Outpacing“?',
          options: [
            'Ryanair = Stuck in the Middle; Outpacing = Verzicht auf Qualität',
            'Galeria (teurer als Online, weniger speziell als Fachhandel → 3 Insolvenzen seit 2020) = Stuck in the Middle; Outpacing (Gilbert/Strebel 1987) kombiniert Kosten- & Leistungsvorteile nacheinander (z. B. Toyota → Lexus, BYD → Denza)',
            'Porsche = Stuck in the Middle; Outpacing = reine Kostenführerschaft',
            'Aldi = Stuck in the Middle; Outpacing = Blue Ocean'
          ],
          answer: 1,
          explanation: 'Exakt laut Folien 47–48: Galeria ist das deutsche Paradebeispiel für „zwischen den Stühlen“. Outpacing nach Gilbert/Strebel (1987) kombiniert erst Kosten-, dann Leistungsvorteile (Toyota→Lexus, BYD→Denza).'
        },
        {
          id: 'iuf-10-q5',
          type: 'mc',
          question: 'Fallstudie Wertkette (Folie 50–51) & Blue Ocean (Folie 54): Welche Aussage zu ZARA vs. Shein sowie zum ERRC-Raster (Cirque du Soleil) ist richtig?',
          options: [
            'ZARA betreibt reine Kostenführerschaft ohne Filialen; ERRC steht für Efficiency, Risk, Return, Cost',
            'ZARA = Hybrid (nah an Europa, eigene Top-Filialen), Shein = Kostenführerschaft mit extremer Geschwindigkeit (Testauflagen 100–200 Stück); ERRC = Eliminieren, Reduzieren, Steigern, Neu schaffen (Value Innovation: Nutzen ↑ UND Kosten ↓!)',
            'Shein produziert nur in Europa; Blue Oceans bleiben dauerhaft ohne Wettbewerber',
            'Bei Porter zählt nur eine einzelne Aktivität der Wertkette, nicht der „Fit“ zwischen ihnen'
          ],
          answer: 1,
          explanation: 'Folie 50–51: Porter „Fit“ = jede Aktivität zahlt ein; ZARA = Hybrid vs. Shein = extrem schnelle Kostenführerschaft (100–200 Stück Tests). Folie 54: Blue Ocean ERRC (Cirque du Soleil) steigert Nutzen und senkt Kosten zugleich – Kritik: Blaue Ozeane werden schnell rot!'
        },
        {
          id: 'iuf-10-q6',
          type: 'mc',
          question: 'Gastvortrag Dr. Josef Plank (Krones AG, 13.11.2026): Welche drei Haupttreiber verstärken den internationalen Vorstoß chinesischer Maschinenbau-Wettbewerber?',
          options: [
            'Sinkende Produktionskapazitäten in China, niedrigere Margen im Ausland und fehlende Industriepolitik',
            'Inländische Überkapazitäten in China, attraktivere Margen im Ausland und gezielter politischer Rückenwind (15. Fünfjahresplan 2026–2030: Weltspitze bis 2035)',
            'Ausschließlich Wechselkursschwankungen des Euro',
            'Ein vollständiger Verzicht auf Exporte nach Europa'
          ],
          answer: 1,
          explanation: 'Exakt aus Dr. Planks Krones-Präsentation (ECB-Analogie Solar/EV → Maschinenbau): (1) Domestic overcapacity, (2) Higher margins abroad, (3) Political tailwinds (15th Five-Year Plan 2026–2030).'
        },
        {
          id: 'iuf-10-q7',
          type: 'mc',
          question: 'Gastvortrag Krones AG (Infront-Framework „Ansoff to Rethink Premium“): Welche beiden Industrie-Beispiele zeigt Dr. Plank für das Strategiefeld „Grow into Value Segment“ (Fit-for-purpose-Zweitmarke)?',
          options: [
            'Nokia & Blackberry',
            'Jungheinrich („AntOn by Jungheinrich“ mit EP Equipment seit 06/2025) und ENGEL („WINTEC powered by Engel“ seit 2014)',
            'Galeria & Condor',
            'Apple Vision Pro & iPod'
          ],
          answer: 1,
          explanation: 'Die 4 Strategiefelder aus dem Krones-Vortrag: (1) Upgrade Premium (TCO = CAPEX + OPEX), (2) Grow into Value Segment (Beispiele Jungheinrich AntOn & ENGEL WINTEC!), (3) Reinvent Premium (Pay-per-use/Outcome), (4) New Business Areas (Software/Ökosysteme).'
        }
      ]
    },
    {
      id: 'iuf-11',
      title: 'Kap. 5 Teil 3: Make/Ally/Buy, 7-S, Kontrolle & BCG-Übung',
      subtitle: 'NEU (14.12.): Prof. Leffers Kap. 5.4–5.5, Bayer-Aufgabe 5 & Donau Getränke',
      duration: '10 Min',
      xp: 90,
      scenes: [
        {
          badge: '5.4 Make, Ally or Buy',
          title: 'Drei Wege zur Umsetzung einer Strategie (Capron/Mitchell)',
          bullets: [
            'Make (organisch): langsam, hohe Kontrolle, Risiko verteilt (Apple iPhone/Chips, Amazon AWS, dm; Gegenbeispiel: VW Cariad zu langsam → 2024 Rivian)',
            'Ally (Kooperation): mittel schnell, Kontrolle & Risiko geteilt — 4 Formen: Strategische Allianz (Star Alliance), Joint Venture (VW/Rivian), Netzwerk/Ökosystem (Catena-X), Lizenz/Franchising (McDonald’s, LEGO/Star Wars)',
            'Buy (Akquisition): schnell, hohe Kosten auf einen Schlag — Horizontal (Microsoft/Activision), Vertikal (Google/Motorola), Konglomerat (Berkshire Hathaway; Trend: Fokus statt Konglomerat!)'
          ],
          highlight: '5 M&A-Scheitergründe: fehlende Logik, schwache Due Diligence, Überzahlung, Integration & KULTUR (häufigster Grund)!',
          caption: '3 teure Lektionen: Daimler-Chrysler (36 Mrd. $), Microsoft/Skype (8,5 Mrd. $), Bayer/Monsanto (63 Mrd. $, ~12,9 Mrd. € Abschreibungen).'
        },
        {
          badge: '5.5 Umsetzung & 7-S',
          title: '4 Umsetzungsbarrieren & McKinsey 7-S-Modell',
          bullets: [
            '4 Barrieren (Kaplan/Norton 2001): Vision (nicht verstanden), Menschen (falsche Anreize), Ressourcen (Budget folgt Vorjahr), Management (kaum Zeit für Strategie)',
            '7-S-Modell (Peters/Waterman 1982): Hart (leicht änderbar) = Strategy, Structure, Systems · Weich (schwer änderbar) = Shared Values, Style, Staff, Skills',
            'Bayer DSO ab 2024 in 7-S-Sicht: selbstorganisierte Teams mit Missionen, 90-Tage-Zyklen, > 12.000 Stellen abgebaut (v. a. Management) → Struktur, Systeme, Stil & Werte ändern sich zugleich!'
          ],
          highlight: '„Culture eats strategy for breakfast.“ — Strategie-Übersetzung ins Operative über Balanced Scorecard & OKR (Kap. 6)!',
          caption: 'Bei Bayer DSO reichen neue Organigramme allein nicht: erst wenn weiche S (Kultur, Stil, Skills) mitziehen, greift die Strategie.'
        },
        {
          badge: 'Strategische Kontrolle & Übung',
          title: '3 Kontrollformen (Steinmann/Schreyögg) & Donau-Getränke BCG',
          bullets: [
            'Prämissenkontrolle (stimmen Annahmen noch?), Durchführungskontrolle (läuft Umsetzung nach Plan?), Strategische Überwachung (ungerichtet: gibt es Unerwartetes?)',
            'Beispiel Prämissen kippen (E-Autos DE): 12/2023 Umweltbonus-Aus → 2024 E-Neuzulassungen −27 % → Mercedes/Porsche/VW korrigieren E-Ziele',
            'Übung Donau Getränke (14 P., Gesamtumsatz 90 Mio. €, Trennlinien rel. MA = 1, Wachstum = 10 %): Mineralwasser 30%/15% = 2,0 | +2 % Wachstum → Cash Cow (40 Mio., abschöpfen) · Bio-Limo 25%/20% = 1,25 | +12 % → Star (25 Mio., investieren) · Energy Drinks 5%/40% = 0,125 | +15 % → Question Mark (10 Mio., selektiv/Rückzug) · Fruchtsaft 8%/24% = 0,333 | −1 % → Poor Dog (15 Mio., desinvestieren)',
            'Bayer-Aufgabe 5 (Original K5-III S. 18, 12 P.): a) SWOT Crop Science (je 2 Punkte) + ST-Strategie (4 P.) · b) BCG für Pharma, Crop Science & Consumer Health + Normstrategie (3 P.) · c) Aufspaltung Pro/Contra je 2 Argumente (3 P.) · d) 2 M&A-Probleme bei Monsanto (2 P.: Überzahlung ~63 Mrd. $, schwache Due Diligence/Glyphosat, Kultur)'
          ],
          highlight: 'Merke: Kontrolle beginnt NICHT erst am Ende, sondern bereits MIT der strategischen Planung!',
          caption: 'Donau-Portfolio ist weitgehend ausgewogen (40 Mio. Cash Cow trägt Star & QM), aber Poor Dog Fruchtsaft (15 Mio., −1 %) abbauen & Energy Drinks (0,125) klar entscheiden!'
        }
      ],
      summary: {
        tldr: 'Strategie-Wege folgen Make (organisch), Ally (Allianz, JV, Ökosystem, Lizenz) oder Buy (M&A: horizontal, vertikal, konglomerat). Umsetzung gelingt nur, wenn harte UND weiche 7-S-Faktoren zusammenpassen und alle 3 Kontrollformen ab Planungsbeginn laufen.',
        merke: '7-S Hart = Strategy, Structure, Systems · Weich = Shared Values, Style, Staff, Skills · Kontrolle = Prämissen, Durchführung, Überwachung.',
        trap: 'Kontrolle beginnt NICHT erst nach der Umsetzung! Und bei M&A ist KULTUR/Integration der häufigste Scheitergrund — nicht nur der Kaufpreis.',
        formula: 'Relativer Marktanteil (BCG) = Eigener Marktanteil / Marktanteil des größten Wettbewerbers',
        example: 'Donau Getränke: Mineralwasser rel. MA 2,0 & 2 % Wachstum = Cash Cow (40 Mio.) finanziert Star Bio-Limo (1,25; 12 %) & Question Mark Energy (0,125; 15 %).'
      },
      exercises: [
        {
          id: 'iuf-11-q1',
          type: 'mc',
          question: 'Kap. 5.4 (Make, Ally or Buy): Welche Zuordnung der 4 Kooperationsformen & Beispiele von Prof. Leffers ist komplett richtig?',
          options: [
            'Joint Venture = Star Alliance; Strategische Allianz = McDonald’s; Netzwerk = VW/Rivian',
            'Strategische Allianz = Star Alliance · Joint Venture = VW & Rivian · Netzwerk/Ökosystem = Catena-X · Lizenz/Franchising = McDonald’s & LEGO/Star Wars',
            'Akquisition = Catena-X; Organisches Wachstum = Bayer/Monsanto',
            'Franchising = Siemens kauft Altair; Joint Venture = Amazon AWS'
          ],
          answer: 1,
          explanation: 'Folie 8 (Kap. 5 Teil 3): Star Alliance (Allianz), VW/Rivian (JV), Catena-X (Netzwerk/Ökosystem), McDonald’s & LEGO/Star Wars (Lizenz/Franchising).'
        },
        {
          id: 'iuf-11-q2',
          type: 'mc',
          question: '7-S-Modell nach Peters/Waterman (Folie 12): Welche drei Faktoren gehören zu den „harten“ (leichter änderbaren) S?',
          options: [
            'Shared Values, Style, Staff',
            'Strategy, Structure, Systems',
            'Skills, Staff, Strategy',
            'Structure, Style, Shared Values'
          ],
          answer: 1,
          explanation: 'Hart (leicht änderbar) = Strategy, Structure, Systems. Weich (schwer änderbar) = Shared Values, Style, Staff, Skills.'
        },
        {
          id: 'iuf-11-q3',
          type: 'mc',
          question: 'Strategische Kontrolle nach Steinmann/Schreyögg (Folie 14–15): Der plötzliche Wegfall des deutschen E-Auto-Umweltbonus 12/2023 (−27 % Neuzulassungen 2024) ist das Paradebeispiel für welche Kontrollform?',
          options: [
            'Reine Endkontrolle am Jahresende',
            'Prämissenkontrolle (Prüfung, ob zentrale Planungsannahmen noch gelten!)',
            'Buchhalterische Inventur',
            'Ausschließlich operative Stückkostenkontrolle'
          ],
          answer: 1,
          explanation: 'Die Prämisse „Förderung bleibt & E-Nachfrage wächst stetig“ kippte → Prämissenkontrolle deckt auf, dass Annahmen nicht mehr stimmen!'
        },
        {
          id: 'iuf-11-q4',
          type: 'mc',
          question: 'Übung BCG-Matrix Donau Getränke (14 P.): Bio-Limonaden haben 25 % eigenen Marktanteil, größter Wettbewerber 20 %, Marktwachstum 12 % (Trennlinien: rel. MA = 1, Wachstum = 10 %). Ergebnis?',
          options: [
            'Rel. MA = 0,80 → Question Mark (Selektiv investieren)',
            'Rel. MA = 1,25 → Star (Investieren / Marktposition ausbauen)',
            'Rel. MA = 1,25 → Cash Cow (Abschöpfen)',
            'Rel. MA = 2,00 → Poor Dog (Desinvestieren)'
          ],
          answer: 1,
          explanation: 'Rel. MA = 25 % / 20 % = 1,25 (> 1) und Wachstum 12 % (> 10 %) → Star! Normstrategie: Investieren & Wachstum sichern.'
        },
        {
          id: 'iuf-11-q5',
          type: 'calc',
          question: 'Übung Donau Getränke (14 P.): Energy Drinks haben 5 % eigenen Marktanteil, größter Wettbewerber 40 %, Marktwachstum +15 %, Umsatz 10 Mio. €. Wie hoch ist der relative Marktanteil (als Dezimalzahl, 3 Nachkommastellen)?',
          unit: 'rel. MA',
          answer: 0.125,
          tolerance: 0.005,
          hint: 'Relativer Marktanteil = eigener Marktanteil ÷ Marktanteil des größten Wettbewerbers (5 ÷ 40).',
          steps: [
            'Rel. MA = 5 % ÷ 40 % = 0,125 (Wettbewerber ist achtmal so groß!)',
            'Wachstum +15 % > 10 % & rel. MA 0,125 < 1 → Question Mark',
            'Normstrategie: Offensive oder Rückzug — bei nur 0,125 eher selektiv bzw. Rückzug!'
          ]
        },
        {
          id: 'iuf-11-q6',
          type: 'case',
          question: 'Original Bayer-Aufgabe 5 (K5-III S. 18, 12 P.): Nenne (1) zwei Argumente PRO und CONTRA eine Konzernaufspaltung Bayers sowie (2) zwei zentrale M&A-Probleme der Monsanto-Übernahme (~63 Mrd. $).',
          promptHint: 'Pro: Fokus/Konglomeratsabschlag abbauen, Schulden tilgen; Contra: Verlust von Synergien/Risikoausgleich, Transaktionskosten; Monsanto: Überzahlung, Due Diligence (Glyphosat-Klagen), Kultur.',
          rubric: [
            'Pro Aufspaltung: klarerer strategischer Fokus (Investoren belohnen Fokus statt Konglomerat) & Erlöse zum Abbau der 29,8 Mrd. € Schulden',
            'Contra Aufspaltung: Verlust von Diversifikation/Risikoausgleich & Verbundeffekten sowie hohe Transaktions-/Steuerkosten',
            'Monsanto M&A-Problem 1: Überzahlung (~63 Mrd. $) bzw. unzureichende Due Diligence (Glyphosat-Rechtsrisiken → ~12,9 Mrd. € Abschreibungen)',
            'Monsanto M&A-Problem 2: Kulturelle & Integrationskonflikte (häufigster M&A-Scheitergrund) + Reputationsverlust (HV 2019)'
          ],
          modelAnswer: '(1) Aufspaltung: Pro sind höherer strategischer Fokus für die 3 sehr unterschiedlichen SGEs (Abbau des Konglomeratsabschlags) und Verkaufserlöse zum Abbau der hohen Nettofinanzverschuldung (29,8 Mrd. €). Contra sind der Verlust von Risikoausgleich/Synergien sowie hohe Transaktions- und Trennungskosten. (2) Monsanto-M&A-Probleme: Erstens Überzahlung (~63 Mrd. $) und schwache Risiko-/Due-Diligence-Bewertung der Glyphosat-Klagen (~12,9 Mrd. € Abschreibungen); zweitens schwierige kulturelle Integration und massiver Reputationsschaden.'
        }
      ]
    },
    {
      id: 'iuf-12',
      title: 'Gastvortrag Prof. Hartmann: New Leadership & AI-Leadership',
      subtitle: 'NEU (04.12.2026): New Work, 4 I’s, Toxic Triangle, Ethical, Digital & AI',
      duration: '9 Min',
      xp: 85,
      scenes: [
        {
          badge: 'New Work & Transformational',
          title: 'New Leadership angesichts New Work & die Vier I’s',
          bullets: [
            'New Work (Bergmann 2019): deutlich MEHR als Homeoffice & flexible Arbeitszeiten — Kern sind sinnstiftende Arbeit, Partizipation, Eigenverantwortung & individuelle Weiterentwicklung',
            'Transformational Leadership (Avolio/Bass): Führung über Vision, Sinn & Entwicklung statt bloßem Tausch „Leistung gegen Geld“ (transaktional)',
            'Vier I’s: Idealized Influence (Vorbild), Inspirational Motivation (Vision), Intellectual Stimulation (Innovation), Individualized Consideration (individuelle Förderung)'
          ],
          highlight: 'New Leadership reagiert auf Wandel (Digitalisierung, Demografie, Klima, Wertewandel) mit adaptivem Führungshandeln.',
          caption: 'Gastvortrag Prof. Dr. Julia Hartmann (04.12.2026) — prüfungsrelevanter Zusatz im Teil Wörz-Hackenberg!'
        },
        {
          badge: 'Destructive & Ethical',
          title: 'Toxic Triangle (Destructive Leadership) & Ethical Leadership',
          bullets: [
            'Destructive Leadership (Einarsen et al. 2007): systematisches, wiederholtes Verhalten, das Ziele/Ressourcen der Organisation ODER Wohlbefinden/Motivation der Mitarbeitenden schädigt',
            'Toxic Triangle (Lang & Rybnikova 2021): Destruktive Führung entsteht erst im Zusammenspiel aus (1) Destruktiver Führungskraft, (2) anfälligen Geführten & (3) förderlichem Umfeld!',
            'Ethical Leadership: 2 Säulen — „Moral Person“ (Integrität, Fairness, Vorbild) + „Moral Manager“ (Ethik aktiv kommunizieren, belohnen & durchsetzen)'
          ],
          highlight: 'Meta-Analyse Schyns & Schilling (2013): Destruktive Führung wirkt überproportional stark negativ auf Vertrauen, Gesundheit & Leistung!',
          caption: 'Prüfungs-Klassiker: Nie nur die Führungskraft isoliert betrachten — im Toxic Triangle gehören Umfeld & Geführte immer dazu!'
        },
        {
          badge: 'Digital & AI-driven Leadership',
          title: 'Digital Leadership (Entgrenzung) & AI-driven Leadership',
          bullets: [
            'Digital / Virtual / e-Leadership: Führen auf Distanz über IKT — Kultur für Selbstorganisation schaffen; Tagebuchstudie Kunz et al. (2025): TASW & Effort-Recovery-Modell (Erholung schützen, Abgrenzung statt ständiger Erreichbarkeit!)',
            'AI-driven Leadership: Führung hybrider Mensch-KI-Teams; Future Skills = Anpassungsfähigkeit, Kollaboration, kritisches Hinterfragen & ethische Verantwortung',
            '3 Theorien zu AI-driven Leadership: Upper Echelons Theory (UET, Hambrick & Mason 1984), Resource-Based View (RBV, Barney 1991) & New Institutional Theory (NIT)'
          ],
          highlight: 'KI ersetzt Führung nicht, sondern verschiebt sie hin zu Sinnstiftung, ethischer Steuerung & hybrider Team-Koordination!',
          caption: '3 Theorie-Anker merken: UET (Top-Management-Prägung) · RBV (KI als wertvolle Ressource) · NIT (Institutioneller Druck zur KI-Adoption).'
        }
      ],
      summary: {
        tldr: 'Prof. Hartmann verbindet New Work (Sinn & Partizipation statt nur Homeoffice) mit 5 modernen Führungsansätzen: Transformational (4 I’s), Destructive (Toxic Triangle), Ethical (Moral Person + Moral Manager), Digital (Effort-Recovery/Abgrenzung) und AI-driven Leadership (UET, RBV, NIT).',
        merke: 'Toxic Triangle = Destruktive FK + anfällige Geführte + förderliches Umfeld · Ethical = Moral Person + Moral Manager · AI-Theorien = UET, RBV, NIT.',
        trap: 'New Work ist NICHT gleich „nur Homeoffice“! Und destruktive Führung erfordert systematisches, wiederholtes Verhalten — nicht einen einmaligen schlechten Tag.',
        formula: 'Ethical Leadership = Moral Person + Moral Manager  |  Toxic Triangle = Leader + Followers + Environment',
        example: 'Kunz et al. (2025): Technologiegestützte Arbeit außerhalb der Arbeitszeit (TASW) gefährdet Erholung → Führungskräfte müssen klare Erreichbarkeits-Rahmen setzen.'
      },
      exercises: [
        {
          id: 'iuf-12-q1',
          type: 'mc',
          question: 'Gastvortrag Prof. Hartmann: Aus welchen drei Komponenten besteht das „Toxic Triangle“ bei Destructive Leadership (Lang & Rybnikova 2021)?',
          options: [
            'Preis, Qualität und Zeit',
            'Destruktive Führungskraft, anfällige Geführte (Susceptible Followers) und ein förderliches Umfeld (Conducive Environment)',
            'Strategy, Structure und Systems',
            'Macht, Legitimität und Dringlichkeit'
          ],
          answer: 1,
          explanation: 'Toxic Triangle: Destruktive Führung entfaltet sich im Zusammenspiel von destruktiver Führungskraft, anfälligen Geführten und einem Umfeld ohne wirksame Kontrollen.'
        },
        {
          id: 'iuf-12-q2',
          type: 'mc',
          question: 'Welche beiden Säulen definieren Ethical Leadership im Vortrag von Prof. Hartmann?',
          options: [
            'Cost Leader und Differentiator',
            '„Being a moral person“ (eigenes integeres Handeln) und „Being a moral manager“ (Ethik aktiv vorleben, kommunizieren & durchsetzen)',
            'Transaktional und Laissez-faire',
            'Homeoffice und Präsenzpflicht'
          ],
          answer: 1,
          explanation: 'Ethical Leadership erfordert beides: persönlich integer sein (Moral Person) UND die Führungsrolle aktiv für ethische Standards nutzen (Moral Manager).'
        },
        {
          id: 'iuf-12-q3',
          type: 'mc',
          question: 'Welche drei Management-Theorien nennt Prof. Hartmann als Fundament für AI-driven Leadership?',
          options: [
            'BCG, Ansoff und Porter',
            'Upper Echelons Theory (UET), Resource-Based View (RBV) und New Institutional Theory (NIT)',
            'IS-LM, AS-AD und Phillips-Kurve',
            'Maslow, Herzberg und Taylor'
          ],
          answer: 1,
          explanation: 'Folien 90–92: UET (Hambrick & Mason 1984), RBV (Barney 1991; Grant 1991) und NIT (AlNuaimi et al. 2022).'
        },
        {
          id: 'iuf-12-q4',
          type: 'mc',
          question: 'Gastvortrag Prof. Hartmann (Digital Leadership & New Work): Was zeigt die Tagebuchstudie von Kunz et al. (2025) zu TASW (Technology-Assisted Supplemental Work) — und wie grenzt Bergmann (2019) New Work ab?',
          options: [
            'Ständige Erreichbarkeit nach Feierabend verbessert die Erholung; New Work bedeutet ausschließlich Homeoffice',
            'TASW gefährdet nach dem Effort-Recovery-Modell die Erholung → Führungskräfte müssen klare Abgrenzung schützen; New Work (Bergmann) geht weit über Homeoffice hinaus (Sinn, Partizipation, Eigenverantwortung)',
            'Digital Leadership ersetzt alle menschlichen Führungskräfte durch Chatbots',
            'Effort-Recovery gilt nur für Produktionsmitarbeitende ohne Laptop'
          ],
          answer: 1,
          explanation: 'Kunz et al. (2025) belegen über das Effort-Recovery-Modell, dass entgrenzte Arbeit außerhalb der Arbeitszeit (TASW) die Erholung schädigt. Und nach Bergmann (2019) steht New Work primär für sinnstiftende Arbeit, Partizipation und Eigenverantwortung!'
        }
      ]
    }
  ]
};
