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
    { label: 'Leffers Kap. 5 (Teil 1) – Strategisches Management (NEU aus ELO!)', path: '01_Internationale Unternehmensführung/01_Teil Leffers - Strategisches Management/01_Vorlesung/Kap 5 - Strategisches Management (Teil 1).pdf' },
    { label: 'Wörz-Hackenberg – Skript IUF Organisation WS 26/27 (komplett)', path: '01_Internationale Unternehmensführung/02_Teil Wörz-Hackenberg - Organisation/01_Vorlesung/Skript IUF Organisation WS 2627.pdf' },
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
          title: 'DCF nach Rappaport',
          bullets: [
            'Unternehmenswert = Σ CF_t / (1 + WACC)^t + Restwert / (1 + WACC)^n',
            'Restwert = letzter CF ÷ WACC (ewige Rente) – mit Faktor des LETZTEN Jahres abzinsen!',
            'Shareholder Value = Unternehmenswert MINUS Fremdkapital (nicht EK!)'
          ],
          highlight: 'Merksatz: „Theoretisch sauber, praktisch annahmengetrieben“ (Restwert dominiert!)',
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
          badge: 'Ausblick Kap. 5.2–5.3 (Lehrbuch-Standard)',
          title: 'Strategische Analyse & Optionen (bis ELO-Upload Teil 2)',
          bullets: [
            'Umweltanalyse (außen): PESTEL (Makro) + Porter Five Forces (Branche: Rivalität, Lieferanten, Abnehmer, Ersatzprodukte, neue Anbieter)',
            'Unternehmensanalyse (innen): Wertkette (Porter) + RBV / VRIO (Valuable, Rare, Inimitable, Organized) → mündet in SWOT-Matrix',
            'Geschäftsfeld-Optionen (Porter): Kostenführerschaft · Differenzierung · Nischenstrategie (Falle: „Stuck in the Middle“!)',
            'Wachstumsoptionen (Ansoff): Marktdurchdringung · Marktentwicklung · Produktentwicklung · Diversifikation'
          ],
          highlight: 'Ergänzt aus Standard-Literatur (Welge/Al-Laham, Porter, Barney), da Kap. 5.2–5.5 auf ELO noch folgt!',
          caption: 'So bist du für den gesamten Strategie-Prozess von Analyse bis Optionen schon jetzt perfekt vorbereitet.'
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
    }
  ]
};
