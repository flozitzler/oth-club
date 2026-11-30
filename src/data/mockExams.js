// 5 realistic full-length mock exams modeled directly on each OTH Regensburg professor's exam style

export const MOCK_EXAMS = [
  {
    id: 'exam-wp',
    subjectId: 'wp',
    short: 'WP',
    color: '#f59e0b',
    title: 'Altklausur-Simulation: Wirtschaftspolitik',
    prof: 'Prof. Dr. Alexander Ruddies (im Stil SoSe 2020)',
    durationMin: 60,
    totalPoints: 60,
    modeTag: 'Closed Book · Zeitungszitate + Grafik + Rechnen',
    instructions:
      'Typischer Ruddies-Stil: Zeitungs-/Politiker-Aussagen nach dem 5-Schritt-Schema (1. Differenziertes Urteil → 2. Modell + Grafik → 3. Wirkungskette → 4. Aber/u. U. → 5. Fazit) bewerten plus 2 Rechenaufgaben.',
    tasks: [
      {
        id: 'wp-ex-1',
        type: 'open',
        points: 15,
        wordGuide: '150–200 Wörter',
        graphRef: 'Negativer externer Effekt (Pigou-Steuer)',
        title: 'Aufgabe 1: Zeitungskommentar zu Flugverkehr & Verbot',
        prompt:
          'In der Zeitung lesen Sie folgenden Kommentar: „Da Inlandsflüge enorme CO₂-Emissionen verursachen, liegt ein eindeutiges Marktversagen vor. Deshalb sollte der Staat Inlandsflüge sofort pauschal verbieten – nur so erreichen wir das gesellschaftliche Optimum.“\n\nHat der Kommentator Recht? Begründen Sie Ihre Antwort graphisch und verbal!',
        rubric: [
          { label: 'Differenziertes Urteil („nur teilweise Recht“ – Problem real, pauschales Verbot aber nicht optimal)', pts: 2 },
          { label: 'Modell & Grafik: Negativer externer Effekt (SGK = GK + EGK > GK; x_M > x*, p_M < p*, Wohlfahrtsverlust-Dreieck)', pts: 4 },
          { label: 'Marktkonforme Alternative: Pigou-Steuer (t = EGK) oder Emissionszertifikate setzen Vermeidungsanreize & sind effizienter als Verbot', pts: 4 },
          { label: 'Aber / Einschränkung: Staatsversagen prüfen (Höhe EGK unbekannt, Ausweichreaktionen, Kosten-Nutzen-Analyse) + Coase scheitert wegen hoher Transaktionskosten', pts: 3 },
          { label: 'Klares Fazit (Beweislast liegt beim Staat)', pts: 2 },
        ],
        modelAnswer:
          'Der Kommentator hat nur teilweise Recht. Zwar sind CO₂-Emissionen ein negativer externer Produktionseffekt: Die sozialen Grenzkosten (SGK = GK + EGK) liegen über den privaten Grenzkosten (GK), weshalb im unregulierten Markt zu viele Flüge (x_M > x*) zu einem zu niedrigen Preis (p_M < p*) stattfinden und ein Wohlfahrtsverlust entsteht. Ein pauschales Verbot schießt jedoch über das Optimum x* hinaus. Ökonomisch effizienter ist eine Pigou-Steuer in Höhe von t = EGK (oder ein Zertifikatehandel), weil sie das Angebot auf SGK verschiebt und kostengünstige Vermeidungsanreize setzt (Coase scheitert hier an zu vielen Beteiligten / hohen Transaktionskosten). Aber: Selbst bei Marktversagen besteht keine automatische Eingriffspflicht – wegen drohenden Staatsversagens (Informationsmängel über genaue EGK, Lobbyismus) muss eine Kosten-Nutzen-Analyse belegen, dass der Staat es besser kann als der Markt.',
      },
      {
        id: 'wp-ex-2',
        type: 'open',
        points: 15,
        wordGuide: '150–200 Wörter',
        graphRef: 'Modifizierte Phillips-Kurve (A → B → C)',
        title: 'Aufgabe 2: Politiker-Aussage zu Inflation & Beschäftigung',
        prompt:
          'Im Fernsehsender POX News erklärt ein Abgeordneter: „Die EZB sollte dauerhaft 5 % statt 2 % Inflation zulassen. Dann sinkt die Arbeitslosigkeit in Absurdistan nachhaltig und wir haben für immer Vollbeschäftigung.“\n\nPrüfen Sie diese Aussage graphisch und verbal anhand der modifizierten Phillips-Kurve!',
        rubric: [
          { label: 'Differenziertes Urteil („nur kurzfristig und unter Umständen“ – langfristig FALSCH)', pts: 2 },
          { label: 'Kurzfristig (A → B): Bewegung AUF der kurzfristigen PK – überraschende Inflation senkt Reallohn w/p → Beschäftigung steigt, AL sinkt', pts: 4 },
          { label: 'Anpassung (B → C): Arbeitnehmer passen Inflationserwartungen an → höhere Lohnforderungen → Reallohn steigt zurück → PK VERSCHIEBT sich nach oben', pts: 4 },
          { label: 'Langfristig: Senkrechte PK bei natürlicher Arbeitslosenquote u* – gleiche AL, aber dauerhaft höhere Inflation (5 %)', pts: 3 },
          { label: 'Aber-Punkt: Bei rationalen Erwartungen fällt AL nicht einmal kurzfristig; Zielharmonie langfristig', pts: 2 },
        ],
        modelAnswer:
          'Der Abgeordnete hat nur sehr eingeschränkt (allenfalls kurzfristig) Recht – langfristig ist die Aussage falsch. Kurzfristig kann eine überraschende Inflation in der modifizierten Phillips-Kurve eine Bewegung AUF der Kurve von A nach B auslösen: Da Nominallöhne kurzfristig starr sind, sinkt der Reallohn (w/p ↓), Unternehmen fragen mehr Arbeit nach und die Arbeitslosigkeit fällt. Aber: Arbeitnehmer irren nicht dauerhaft. Sie passen ihre Inflationserwartungen an und setzen höhere Löhne durch. Dadurch verschiebt sich die gesamte kurzfristige Phillips-Kurve nach oben (B → C). Langfristig steht die Phillips-Kurve senkrecht bei der natürlichen Arbeitslosenquote u*: Die Arbeitslosigkeit kehrt auf das Ausgangsniveau zurück, während die Inflation dauerhaft bei 5 % verharrt. Bei rationalen Erwartungen tritt selbst der kurzfristige Effekt nicht ein.',
      },
      {
        id: 'wp-ex-3',
        type: 'open',
        points: 18,
        wordGuide: '180–220 Wörter',
        graphRef: 'IS-LM + Liquiditäts-/Investitionsfalle + AS-AD',
        title: 'Aufgabe 3: Expansive Geldpolitik vs. Konjunkturprogramm',
        prompt:
          'Der Finanzminister von Absurdistan fordert in einer tiefen Rezession: „Die Zentralbank muss nur die Geldmenge massiv ausweiten, dann steigen Investitionen und BIP garantiert und dauerhaft – ein Konjunkturprogramm des Staates ist völlig unnötig.“\n\nBewerten Sie diese Behauptung graphisch und verbal im IS-LM- und AS-AD-Modell!',
        rubric: [
          { label: 'Urteil: „Falsch / zu pauschal“ – kurzfristig nur im Normalfall wirksam, in Fallen wirkungslos, langfristig neutral', pts: 2 },
          { label: 'Normalfall IS-LM: M↑ → LM rechts → i↓ → I↑ → Y↑ (inkl. Rückkopplung L(Y₁) rechts → i zieht etwas an, i_tmp < i₁ < i₀)', pts: 4 },
          { label: 'Fallen-Kritik (durchbrochene Wirkungskette): Liquiditätsfalle (LM waagerecht: i sinkt nicht) & Investitionsfalle (IS senkrecht: I reagiert nicht) → hier hilft nur Fiskalpolitik!', pts: 5 },
          { label: 'Langfristige Perspektive (AS-AD): Bei senkrechter langfristiger AS treibt M↑ nur das Preisniveau p proportional hoch → M/p sinkt zurück → Geld ist langfristig neutral (Y unverändert)', pts: 5 },
          { label: 'Fazit: Kurzfristig ggf. Fiskalpolitik in Fallen (aber Time-Lags!), langfristig Angebotsseite stärken', pts: 2 },
        ],
        modelAnswer:
          'Der Finanzminister irrt in zweifacher Hinsicht. Im normalen IS-LM-Modell verschiebt expansive Geldpolitik (M↑) die LM-Kurve nach rechts: Der Zins sinkt, Investitionen I und BIP Y steigen (wobei die steigende Transaktionskasse L(Y₁) den Zins teilweise wieder hochzieht). Aber in einer tiefen Rezession kann die Wirkungskette doppelt durchbrochen sein: In der Liquiditätsfalle (LM waagerecht) landet das Geld in der Spekulationskasse, der Zins sinkt nicht; in der Investitionsfalle (IS senkrecht) investieren pessimistische Unternehmen trotz fallender Zinsen nicht. In beiden Fallen ist Geldpolitik wirkungslos, während Fiskalpolitik ohne Crowding Out wirkt (allerdings drohen Erkennungs-, Handlungs- und Wirkungs-Lags). Langfristig (AS-AD mit senkrechter AS bei Y*) führt M↑ ohnehin nur zu proportional steigenden Preisen (Neutralität des Geldes): M/p kehrt zurück, Y steigt NICHT dauerhaft.',
      },
      {
        id: 'wp-ex-4',
        type: 'calc',
        points: 6,
        title: 'Aufgabe 4 (Rechnen): IS-LM Gleichgewicht',
        prompt:
          'Gegeben sind IS: Y = 4.000 − 8.000i und LM: Y = 2.850 + 15.000i. Berechnen Sie das Gleichgewichtseinkommen Y* (reine Zahl).',
        unit: 'Y*',
        answer: 3600,
        tolerance: 2,
        hint: 'Setze IS = LM, löse nach i auf (ergibt 0,05 = 5 %), setze i* in IS ein.',
        steps: [
          '4.000 − 8.000i = 2.850 + 15.000i ⇒ 1.150 = 23.000i ⇒ i* = 0,05 (5 %)',
          'Y* = 4.000 − 8.000 × 0,05 = 3.600',
        ],
      },
      {
        id: 'wp-ex-5',
        type: 'calc',
        points: 6,
        title: 'Aufgabe 5 (Rechnen): Geldschöpfungsmultiplikator',
        prompt:
          'Eine Bank verfügt über Überschussreserven ÜR = 2.000 €. Der Mindestreservesatz beträgt r = 10 % (0,10), die Bargeldquote c = 0,40. Wie hoch ist die maximal mögliche Geldmengenausweitung ΔM (in €)?',
        unit: '€',
        answer: 4348,
        tolerance: 5,
        hint: 'ΔM = ÜR × 1 / (c + r · (1 − c)) = 2.000 / (0,40 + 0,10 × 0,60).',
        steps: [
          'Nenner: c + r(1 − c) = 0,40 + 0,10 × 0,60 = 0,46',
          'Multiplikator = 1 / 0,46 ≈ 2,1739',
          'ΔM = 2.000 × 2,1739 = 4.347,83 € (≈ 4.348 €)',
        ],
      },
    ],
  },

  {
    id: 'exam-iuf',
    subjectId: 'iuf',
    short: 'IUF',
    color: '#6366f1',
    title: 'Altklausur-Simulation: Internationale Unternehmensführung',
    prof: 'Prof. Dr. Nina Leffers & Prof. Dr. Claudia Wörz-Hackenberg',
    durationMin: 90,
    totalPoints: 60,
    modeTag: 'Closed Book · Deutsch · Teil A Leffers + Teil B Wörz',
    instructions:
      'Originalformat: Gemeinsame Klausur aus Teil A (Leffers: Bayer-DSO, Bleicher, Fiedler, EVA, Strategie) und Teil B (Wörz-Hackenberg: Dunbar/Harari, Regionalmodelle, Organisation/Mintzberg, DEI). Immer „weil…“ + Bayer-Bezug + Grenze!',
    tasks: [
      {
        id: 'iuf-ex-1',
        type: 'open',
        points: 12,
        wordGuide: '120–160 Wörter',
        title: 'Teil A – Aufgabe 1 (Leffers): St. Galler Modell & Bayer DSO',
        prompt:
          'Ordnen Sie folgende zwei Maßnahmen aus Bayers Umbau „Dynamic Shared Ownership (DSO)“ begründet in das St. Galler Management-Modell nach Bleicher ein: (a) Abbau von 50 % der Managementebenen, (b) Einführung von 90-Tage-Zyklen statt Jahresplanung. Erklären Sie zudem die Bedeutung horizontaler Integration und nennen Sie eine Grenze des Modells am Beispiel Bayer.',
        rubric: [
          { label: '50 % weniger Ebenen → Strategisch / Strukturen (Organisationssysteme), WEIL Aufbauorganisation langfristig umgebaut wird', pts: 3 },
          { label: '90-Tage-Zyklen → Operativ / Strukturen (Prozesse/Dispositionssysteme), WEIL Tagesgeschäft gesteuert wird (NICHT strategisch!)', pts: 3 },
          { label: 'Horizontale Integration: Strukturen, Aktivitäten & Verhalten auf einer Ebene müssen zusammenpassen (DSO scheitert, wenn Chefs weiter kontrollieren)', pts: 3 },
          { label: 'Grenze auf Bayer bezogen: Modell denkt top-down & abstrakt – passt nur bedingt zu selbstorganisierten DSO-Teams', pts: 3 },
        ],
        modelAnswer:
          'Im St. Galler Management-Modell nach Bleicher gehört (a) die Halbierung der Managementebenen in Strategisch / Strukturen (Organisationssysteme), weil die langfristige Aufbauorganisation neu ausgerichtet wird. (b) Die 90-Tage-Zyklen gehören in Operativ / Strukturen (Prozesse/Dispositionssysteme), weil sie die laufende Steuerung im Tagesgeschäft regeln. Horizontale Integration bedeutet, dass Strukturen, Aktivitäten und Verhalten auf derselben Ebene zusammenpassen: Bei Bayer bleibt der Strukturabbau wirkungslos, wenn Manager im Verhalten weiter Kontroll-Chefs statt Coaches bleiben. Grenze: Bleichers Modell ist stark top-down und abstrakt gedacht, was zu dezentralen, selbstorganisierten DSO-Teams bei Bayer nur eingeschränkt passt.',
      },
      {
        id: 'iuf-ex-2',
        type: 'open',
        points: 10,
        wordGuide: '100–130 Wörter',
        title: 'Teil A – Aufgabe 2 (Leffers): Fiedler-Kontingenzmodell & KI-Team',
        prompt:
          'Ein neu geformtes Bayer-DSO-Team entwickelt einen KI-gestützten Diagnoseservice. Das Teamklima ist sehr gut, die Aufgabe völlig neu und unstrukturiert, und der Team-Coach besitzt kaum formale Positionsmacht. Bestimmen Sie nach Fiedler (1967) den exakten Oktanten, den passenden Führungsstil und erklären Sie, was Bayer tun sollte, wenn der Coach einen niedrigen LPC-Wert (50) hat.',
        rubric: [
          { label: '3 Situationsvariablen in Rangfolge angewendet: Beziehung gut + Struktur niedrig + Positionsmacht schwach = Oktant 4', pts: 4 },
          { label: 'Passender Stil in Oktant 4: Beziehungsorientiert (hoher LPC ≥ 64)', pts: 3 },
          { label: 'Fiedler-Kernregel bei LPC 50 (aufgabenorientiert): Stil ist FIX – daher SITUATION anpassen (z. B. Aufgabe stärker strukturieren / Oktant 2) oder Führungskraft tauschen!', pts: 3 },
        ],
        modelAnswer:
          'Nach Fiedlers Kontingenzmodell (Rangfolge: 1. Beziehung, 2. Aufgabenstruktur, 3. Positionsmacht) ergibt gut / niedrig / schwach exakt Oktant 4. In mittlerer Situationsgünstigkeit (Oktant 4–7) ist ein beziehungsorientierter Führungsstil (LPC ≥ 64) am erfolgreichsten. Da der Coach mit LPC = 50 aufgabenorientiert ist und der Führungsstil laut Fiedler eine stabile Persönlichkeitseigenschaft darstellt, sollte man NICHT versuchen, seinen Stil umzutrainieren – stattdessen muss Bayer entweder die Situation ändern (Aufgabe stärker strukturieren → Richtung Oktant 2) oder einen beziehungsorientierten Coach einsetzen.',
      },
      {
        id: 'iuf-ex-3',
        type: 'calc',
        points: 10,
        title: 'Teil A – Aufgabe 3 (Leffers Rechnen): CAPM, WACC & EVA',
        prompt:
          'Ein Unternehmen hat EBIT = 30 Mio. €, Steuern = 10 Mio. €, EK = 100 Mio. € und FK = 100 Mio. € (k_f = 5 %). Für CAPM gilt: r_f = 3 %, r_m = 8 %, Beta β = 1,2. Berechnen Sie den Economic Value Added (EVA) in Mio. €.',
        unit: 'Mio. €',
        answer: 6,
        tolerance: 0.2,
        hint: 'k_e = 3 % + 1,2·(8 % − 3 %) = 9 %. WACC = 0,5·9 % + 0,5·5 % = 7 %. NOPAT = 30 − 10 = 20. Kapital = 200.',
        steps: [
          'Eigenkapitalkosten k_e = 3 % + 1,2 × (8 % − 3 %) = 9 %',
          'WACC = 9 % × (100/200) + 5 % × (100/200) = 4,5 % + 2,5 % = 7,0 %',
          'NOPAT = EBIT − Steuern = 30 − 10 = 20 Mio. €',
          'EVA = 20 − (7 % × 200) = 20 − 14 = +6,0 Mio. €',
        ],
      },
      {
        id: 'iuf-ex-4',
        type: 'open',
        points: 14,
        wordGuide: '130–180 Wörter',
        title: 'Teil B – Aufgabe 4 (Wörz): 150-Personen-Schwelle & Kulturfunktionen',
        prompt:
          'Ein schnell wachsendes Tech-Startup wächst von 80 auf 320 Mitarbeitende; plötzlich stockt die Zusammenarbeit. Erklären Sie dieses Phänomen mit Dunbar und Harari, nennen Sie mindestens 5 der 7 Funktionen von Unternehmenskultur und grenzen Sie kurz das US-Investor-Model vom deutschen Codetermination-Model (Steers/Osland) ab.',
        rubric: [
          { label: 'Dunbar’s Number (~150): Bis ~150 Personen reichen direkte soziale Bindungen, Sprache & Klatsch ohne formale Organisation', pts: 4 },
          { label: 'Harari („Dr. Fiction“): Über 150 Menschen braucht Kooperation gemeinsame Fiktionen (Werte, Marke, Vision, Kultur, Regeln)', pts: 3 },
          { label: 'Mind. 5 von 7 Kulturfunktionen genannt (Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung, Legitimation)', pts: 4 },
          { label: 'Regionalmodelle: Investor (US: Aktionäre/ROI/Quartalsdruck) vs. Codetermination (DE: Stakeholder, Technical Mastery, AR + Betriebsrat)', pts: 3 },
        ],
        modelAnswer:
          'Nach Robin Dunbar können Sprache und informeller Austausch Gruppen bis ca. 150 Personen stabil zusammenhalten. Mit 320 Mitarbeitenden überschreitet das Startup diese Schwelle: Nach Yuval Harari braucht Großkooperation ab >150 Menschen gemeinsame Fiktionen (Vision, Werte, Markenidentität, formale Regeln), aus denen Kultur entsteht. Kultur erfüllt dabei 7 Funktionen (O-S-M-I-K-V-L): Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung und Legitimation. Im internationalen Vergleich (Steers/Osland) dominiert im US-Investor-Model die kurzfristige Aktionärs-/ROI-Orientierung mit schwachem Kündigungsschutz, während das deutsche Codetermination-Model Stakeholder-Orientierung, technische Meisterschaft und starke gesetzliche Mitbestimmung (Aufsichtsrat + Betriebsrat) betont.',
      },
      {
        id: 'iuf-ex-5',
        type: 'open',
        points: 14,
        wordGuide: '120–160 Wörter',
        title: 'Teil B – Aufgabe 5 (Wörz): Organisationsformen, Mintzberg & DEI',
        prompt:
          'Vergleichen Sie divisionale Organisation und Matrixorganisation hinsichtlich Weisungsprinzip sowie Vor-/Nachteilen. Begründen Sie mit Henry Mintzberg, warum es keine „beste“ Struktur gibt, und erklären Sie anhand von Donn Byrnes Similarity-Attraction-Paradigma eine zentrale Führungsaufgabe in diversen Teams.',
        rubric: [
          { label: 'Divisional = EINLINIE (klare Verantwortung, Objekt auf 2. Ebene, Gefahr Spartenegoismus/Doppelarbeit)', pts: 4 },
          { label: 'Matrix = MEHRLINIE (2 gleichberechtigte Dimensionen, Fach- & Marktperspektive, Gefahr Kompetenzkonflikte/Abstimmungsaufwand)', pts: 4 },
          { label: 'Mintzberg-Fazit: Kein „one fits all“ – Konfiguration hängt von Größe, Branche, Kultur & Umfeld ab', pts: 3 },
          { label: 'DEI / Byrne (Similarity-Attraction): Menschen fühlen sich unter Ähnlichen wohler → diverse Teams brauchen aktives Management, um Gemeinsamkeiten & Wir-Gefühl zu fördern', pts: 3 },
        ],
        modelAnswer:
          'Die divisionale Organisation ist ein Einliniensystem (klare Einheit der Auftragserteilung, 2. Ebene nach Objekt/Sparte, 3. Ebene nach Funktion): schnell und marktnahe, birgt aber Spartenegoismus und Doppelstrukturen. Die Matrixorganisation ist die bekannteste Form des Mehrliniensystems (zwei gleichberechtigte Dimensionen): Sie ermöglicht Mehrperspektivität und kürzeste Wege, führt aber oft zu Kompetenzkonflikten und hohem Abstimmungsaufwand. Nach Mintzberg gibt es kein „one fits all“ – die optimale Struktur richtet sich nach Größe, Branche, Dynamik und Kultur. In diversen Teams zeigt Donn Byrnes Similarity-Attraction-Paradigma, dass Menschen sich zunächst unter Ähnlichen wohler fühlen; Führungskräfte müssen daher bewusst gemeinsame Ziele und verbindende Ähnlichkeiten fördern, um ein starkes Wir-Gefühl aufzubauen.',
      },
    ],
  },

  {
    id: 'exam-prm',
    subjectId: 'prm',
    short: 'PRM',
    color: '#10b981',
    title: 'Altklausur-Simulation: Project Management (Open Book EN)',
    prof: 'Prof. Dr. Sabine Jaritz (Mock-Exam-Stil #1–#3)',
    durationMin: 90,
    totalPoints: 50,
    modeTag: 'Open Book · Englisch · True/False + Velocity + EVM + NPV',
    openBook: true,
    instructions:
      'Originalstil CIP-Pool (Englisch, Open Book): Nutze unten direkt die eingebaute Open-Book-Suchleiste! Achte auf Jaritz’ 5 True/False-Regeln (falsche Rolle, absolute Wörter, Wert vor Menge).',
    tasks: [
      {
        id: 'prm-ex-1',
        type: 'tf',
        points: 5,
        title: 'Task 1 (Gemino et al. 2021)',
        prompt:
          'True or False: „In Gemino, Horner Reich & Serrador (2021), agile projects significantly outperformed traditional projects on budget and schedule, whereas hybrid projects proved to be a poor second choice.“',
        answer: false,
        explanation:
          'FALSE! Gemino et al. (477 Projekte, 52,2 % Hybrid) fanden KEINEN signifikanten Unterschied bei Budget/Zeit und Scope/Qualität – Agile & Hybrid lagen beim Stakeholder Success vorn (Hybrid = „maturing of PM“)!',
      },
      {
        id: 'prm-ex-2',
        type: 'mc',
        points: 8,
        title: 'Task 2 (Scrum Guide 2020 & Mock #2)',
        prompt:
          'Halfway through a Sprint, an important stakeholder contacts a Developer directly and demands an urgent feature be added to the Sprint Backlog immediately. What is the correct Scrum response?',
        options: [
          'The Developer adds it directly to the Sprint Backlog to maximize customer satisfaction',
          'The Scrum Master cancels the Sprint immediately',
          'The Developer refers the stakeholder to the Product Owner, who orders the Product Backlog and is the only one who can cancel a Sprint if the Sprint Goal becomes obsolete',
          'The team extends the Sprint by one week to accommodate the request',
        ],
        answer: 2,
        explanation:
          'Stakeholder wenden sich immer an den Product Owner (einzige Person für Backlog-Ordnung & Sprint-Abbruch). Sprints werden niemals verlängert!',
      },
      {
        id: 'prm-ex-3',
        type: 'calc',
        points: 8,
        title: 'Task 3 (Topic 04c – Scrum Velocity)',
        prompt:
          'A Scrum team planned 25, 22, 24, and 20 Story Points in Sprints 1–4, and completed 20, 21, 18, and 19 Story Points respectively. Calculate the team’s average Velocity (Story Points).',
        unit: 'SP',
        answer: 19.5,
        tolerance: 0.1,
        hint: 'Velocity counts ONLY completed Story Points: (20 + 21 + 18 + 19) / 4.',
        steps: [
          'Completed SP = 20 + 21 + 18 + 19 = 78 SP',
          'Average Velocity = 78 / 4 = 19.5 SP (Forecast for Sprint 5 ≈ 20 SP)',
        ],
      },
      {
        id: 'prm-ex-4',
        type: 'mc',
        points: 8,
        title: 'Task 4 (Topic 8 – ADKAR Change Diagnosis)',
        prompt:
          'An employee’s ADKAR profile shows: Awareness = 4, Desire = 2, Knowledge = 2, Ability = 3, Reinforcement = 1. Which element is the Barrier Point where change managers must start?',
        options: [
          'Reinforcement (lowest score = 1)',
          'Desire (first score ≤ 3 in sequence A-D-K-A-R)',
          'Knowledge (offer technical training immediately)',
          'Awareness (send another CEO memo)',
        ],
        answer: 1,
        explanation:
          'ADKAR-Regel: Immer beim ERSTEN Wert ≤ 3 in der Reihenfolge A-D-K-A-R starten! Hier ist A = 4 (ok), aber Desire = 2 → erster Barrier Point ist Desire!',
      },
      {
        id: 'prm-ex-5',
        type: 'calc',
        points: 11,
        title: 'Task 5 (Topic 11 – Earned Value Calculation)',
        prompt:
          'A project has BAC = 20,000 €. At reporting date, 60 % of work was planned (PV), 50 % is actually completed (EV), and Actual Costs (AC) are 12,500 €. Calculate the Estimate at Completion EAC = BAC / CPI (in €).',
        unit: '€',
        answer: 25000,
        tolerance: 10,
        hint: 'EV = 0.50 × 20,000 = 10,000; CPI = EV / AC = 10,000 / 12,500 = 0.80; EAC = 20,000 / 0.80.',
        steps: [
          'EV = 50 % × 20,000 = 10,000 € (PV = 12,000 €)',
          'CPI = EV / AC = 10,000 / 12,500 = 0.80 (over budget!)',
          'EAC = BAC / CPI = 20,000 / 0.80 = 25,000 €',
        ],
      },
      {
        id: 'prm-ex-6',
        type: 'calc',
        points: 10,
        title: 'Task 6 (Topic 13 – Portfolio NPV)',
        prompt:
          'A project requires an investment of 10,000 € in 2026 (t0) and yields savings of 2,000 € (2027), 3,000 € (2028), and 6,000 € (2029) at discount rate k = 9 %. Compute the NPV in € (rounded to integer, include minus sign).',
        unit: '€',
        answer: -1007,
        tolerance: 5,
        hint: 'NPV = −10,000 + 2,000/1.09 + 3,000/1.09² + 6,000/1.09³.',
        steps: [
          'PV(t1) = 2,000 / 1.09 = 1,834.86 €',
          'PV(t2) = 3,000 / 1.09² = 2,525.04 €',
          'PV(t3) = 6,000 / 1.09³ = 4,633.10 €',
          'NPV = −10,000 + 8,993.00 = −1,007 € → Reject project!',
        ],
      },
    ],
  },

  {
    id: 'exam-cc',
    subjectId: 'cc',
    short: 'CC',
    color: '#ec4899',
    title: 'Altklausur-Simulation: Corporate Communications (EN)',
    prof: 'Prof. Dr. Claudia Wörz-Hackenberg',
    durationMin: 60,
    totalPoints: 80,
    modeTag: 'Closed Book · Englisch · 45 Sek./Punkt',
    instructions:
      'Originalformat (60 Min, 80 Punkte, Englisch): Schreibe präzise englische „Exam Sentences“ mit den Schlüsselbegriffen aus dem Skript und baue Kapitel-Querverbindungen ein (Transparenz, Buffering/Bridging, Harari)!',
    tasks: [
      {
        id: 'cc-ex-1',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 1 (Ch. 1–2): Identity, Image, Reputation & New Media',
        prompt:
          'Distinguish clearly between Corporate Identity, Corporate Image, and Corporate Reputation (Cornelissen), and explain why companies cannot directly control image or reputation—especially in the new media environment (contrast traditional vs. new media).',
        rubric: [
          { label: 'Corporate Identity = internal self-presentation (behavior, communication, symbolism)', pts: 4 },
          { label: 'Corporate Image = immediate mental picture held by audiences', pts: 4 },
          { label: 'Corporate Reputation = value judgement evolving over time (can rely on misinformation!)', pts: 4 },
          { label: 'Traditional (one-to-many broadcasting, controlled) vs. New Media (many-to-many crowd-casting, messy & emergent)', pts: 5 },
          { label: 'Link to Communication Model: Decoding happens in receiver’s field of experience (cannot be controlled by sender)', pts: 3 },
        ],
        modelAnswer:
          'Corporate identity is what an organization sends through behavior, communication, and symbolism. Corporate image is the immediate mental picture audiences form at a specific moment, whereas corporate reputation is a collective value judgement that evolves over time—and can even be shaped by misinformation. Companies can influence, but never control, image and reputation because decoding takes place inside the receiver’s field of experience. This loss of control intensifies in the new media environment: whereas traditional media operated via controlled one-to-many broadcasting, new media relies on messy, emergent many-to-many crowd-casting across arenas and platforms.',
      },
      {
        id: 'cc-ex-2',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 2 (Ch. 3 & 5): Stakeholder Salience & Issue/Crisis Strategy',
        prompt:
          'Local residents discover groundwater contamination near a chemical plant. They have legitimate claims and urgent health concerns, yet lack direct power—until investigative journalists join their campaign. Classify the residents BEFORE and AFTER media involvement using the Stakeholder Salience Model, and recommend an appropriate crisis communication strategy assuming the company is directly culpable.',
        rubric: [
          { label: 'Before media: Dependent stakeholder (Legitimacy + Urgency, no Power)', pts: 5 },
          { label: 'After media joins: Definitive stakeholder (Power + Legitimacy + Urgency → must communicate immediately!)', pts: 5 },
          { label: 'Distinction Issue (proactive pre-emption) vs. Crisis (immediate, reactive damage limitation)', pts: 4 },
          { label: 'Directly culpable crisis strategy: Accept responsibility, apologize, compensate, take corrective action (NO denial/buffering!)', pts: 6 },
        ],
        modelAnswer:
          'Before media involvement, the local residents hold legitimacy and urgency but lack power, making them Dependent stakeholders in the Stakeholder Salience Model. Once journalists amplify their cause with media power, they acquire all three attributes (power, legitimacy, urgency) and become Definitive stakeholders who must be engaged immediately. While issues management is proactive pre-emption, this situation requires reactive crisis management to limit damage. Because the company is perceived as directly culpable, denial or buffering would destroy reputation; the firm must accept responsibility, apologize sincerely, compensate affected residents, and take visible corrective action (bridging).',
      },
      {
        id: 'cc-ex-3',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 3 (Ch. 6 & 8): Mis-/Disinformation, Greenwashing & Greenhushing',
        prompt:
          'Explain the exact difference between misinformation and disinformation (including the 3 threat actors and 3 organizational defenses). Then contrast „greenwashing“ with „greenhushing“ (Hawkins & Cooper, HBR 2025) and evaluate greenhushing critically using stakeholder engagement principles.',
        rubric: [
          { label: 'Exact divider: INTENT (misinformation = false without malicious intent; disinformation = deliberate)', pts: 4 },
          { label: '3 Threat actors (Trolls, Profiteers, Foreign flags) + 3 defenses (Social listening, active direct comm, responsibility in SENIOR management!)', pts: 6 },
          { label: 'Greenwashing (promotional CSR: say more than you do) vs. Greenhushing (do more than you say: 85 % maintain ESG, only 16 % reaffirm)', pts: 6 },
          { label: 'Critical evaluation: Avoids short-term political backlash, but violates transparency/openness & wastes reputation potential', pts: 4 },
        ],
        modelAnswer:
          'Both misinformation and disinformation are false, but the dividing line is intent: misinformation spreads without malicious intent, whereas disinformation is deliberate. Key threat actors are trolls, profiteers, and foreign flags; firms counter them via social listening, active direct communication, and anchoring responsibility in senior (!) management. Similarly, sustainability communication faces two extremes: greenwashing (Cornelissen’s promotional CSR—saying more than you do) versus greenhushing (doing more than you say). Hawkins & Cooper (2025) report that while 85 % of firms maintain or expand ESG, only 16 % reaffirm it publicly to avoid political backlash. Critically, greenhushing violates stakeholder engagement transparency and forfeits long-term reputation.',
      },
      {
        id: 'cc-ex-4',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 4 (Ch. 9–10): Employee Communication & Intercultural CC',
        prompt:
          'Name the 5 goals of Employee Communication and explain why there is „no universal solution“ for internal channels. Connect this to Chapter 10 (Cultures and Communication) by explaining why culture is broader than nationality.',
        rubric: [
          { label: '5 Goals named: Driving motivation, Creating emotions, Getting feedback, Creating awareness, Building knowledge', pts: 6 },
          { label: 'No universal solution: Tailor multi-directional mix of digital & traditional channels to diverse workforce (e.g., factory vs. office)', pts: 6 },
          { label: 'Ch. 10 link: Culture A / Culture B replace fields of experience; channels must exist in BOTH cultures', pts: 4 },
          { label: 'Broad definition: Culture includes corporate, departmental, professional, and generational cultures (not only national!)', pts: 4 },
        ],
        modelAnswer:
          'Employees are vital brand advocates, and employee communication pursues five goals: driving motivation, creating emotions, getting feedback, creating awareness, and building knowledge. Because workforces are diverse, there is no universal solution—organizations must win the battle for attention through a tailored, multi-directional mix of new and traditional channels (e.g., mobile apps and briefings for shift workers alongside intranets for office staff). In Chapter 10, the fields of experience become Culture A and Culture B, and culture extends far beyond nationality to include corporate, departmental, professional, and generational cultures. If overlap is small or channels are not shared by both groups, noise and decoding failures follow.',
      },
    ],
  },

  {
    id: 'exam-ups',
    subjectId: 'ups',
    short: 'UPS',
    color: '#06b6d4',
    title: 'Altklausur-Simulation: UPS Rechnungswesen (TOPSIM)',
    prof: 'Prof. Dr. Michael Höschl & Prof. Dr. Sabine Jaritz',
    durationMin: 60,
    totalPoints: 60,
    modeTag: '1. Prüfung im Jan. · 5 Rechenblöcke + Belbin',
    instructions:
      'Alle 5 Rechenblöcke aus dem COPYFIX-Prüfungsprogramm (Bilanz, GKV/UKV, Lager/HK, DB I–V & Engpass, Cash-Flow) plus Teamrollen. Taschenrechner bereithalten!',
    tasks: [
      {
        id: 'ups-ex-1',
        type: 'calc',
        points: 10,
        title: 'Block 1: Bilanzgleichung',
        prompt:
          'COPYFIX AG Bilanz: Anlagen 52, Vorräte 14, Forderungen 18, Kasse 6 (alles in MEUR). Auf der Passivseite: Gezeichnetes Kapital 35, Rücklagen 12, Periodenüberschuss 9, Verbindlichkeiten = ?. Berechnen Sie die Verbindlichkeiten (MEUR).',
        unit: 'MEUR',
        answer: 34,
        tolerance: 0.1,
        hint: 'Aktiva-Summe = 52 + 14 + 18 + 6 = 90. EK = 35 + 12 + 9 = 56.',
        steps: [
          'Bilanzsumme (Aktiva) = 52 + 14 + 18 + 6 = 90 MEUR',
          'Eigenkapital = 35 + 12 + 9 = 56 MEUR',
          'Verbindlichkeiten = 90 − 56 = 34 MEUR',
        ],
      },
      {
        id: 'ups-ex-2',
        type: 'calc',
        points: 12,
        title: 'Block 2: GKV → UKV Überleitung & Periodenüberschuss',
        prompt:
          'Umsatz = 120, Bestandserhöhung = +6, Material = 36, Personal = 30, AfA = 12, Sonstiges = 18 (alle MEUR). Zinsen = 5 MEUR, Steuersatz = 40 %. Berechnen Sie den Periodenüberschuss (MEUR).',
        unit: 'MEUR',
        answer: 15,
        tolerance: 0.1,
        hint: 'Erst BE (GKV) = 120 + 6 − (36+30+12+18) = 30. Dann EBT = 30 − 5 = 25. Dann × 0,60!',
        steps: [
          'Gesamtkosten GKV = 36 + 30 + 12 + 18 = 96 MEUR',
          'Betriebsergebnis (GKV = UKV) = 120 + 6 − 96 = 30 MEUR',
          'EBT = 30 − 5 = 25 MEUR → Steuer (40 %) = 10 MEUR → PÜ = 15 MEUR',
        ],
      },
      {
        id: 'ups-ex-3',
        type: 'calc',
        points: 12,
        title: 'Block 3: Gewichteter Durchschnittssatz im Fertigwarenlager',
        prompt:
          'Anfangsbestand = 2.000 Stück à 1.900 €, Zugang = 6.000 Stück à 2.100 €, Abgang = 5.500 Stück. Wie hoch ist der gewichtete Durchschnittssatz für die Lagerbewertung (in EUR/Stück)?',
        unit: 'EUR/Stück',
        answer: 2050,
        tolerance: 1,
        hint: '(2.000 × 1.900 + 6.000 × 2.100) ÷ (2.000 + 6.000).',
        steps: [
          'Wert AB = 3,8 Mio. € · Wert Zugang = 12,6 Mio. € → Gesamt = 16,4 Mio. €',
          'Gesamtmenge = 2.000 + 6.000 = 8.000 Stück',
          'Ø-Satz = 16.400.000 ÷ 8.000 = 2.050 EUR/Stück',
        ],
      },
      {
        id: 'ups-ex-4',
        type: 'calc',
        points: 12,
        title: 'Block 4: Mehrstufige Deckungsbeitragsrechnung (DB III)',
        prompt:
          'Verkaufspreis = 3.200 €, var. Material = 400 €, var. Fertigung = 550 €, Transport = 50 €, abgesetzte Menge = 10.000 Stück, Erzeugnisfixkosten = 14 MEUR, Werbung = 3,5 MEUR. Berechnen Sie DB III (in MEUR).',
        unit: 'MEUR',
        answer: 4.5,
        tolerance: 0.1,
        hint: 'DB I/Stück = 3.200 − 400 − 550 − 50 = 2.200 € → DB I = 22 MEUR → minus 14 → minus 3,5.',
        steps: [
          'DB I / Stück = 3.200 − 1.000 = 2.200 €',
          'DB I gesamt = 2.200 × 10.000 = 22,0 MEUR',
          'DB II = 22,0 − 14,0 = 8,0 MEUR',
          'DB III = 8,0 − 3,5 = 4,5 MEUR',
        ],
      },
      {
        id: 'ups-ex-5',
        type: 'calc',
        points: 14,
        title: 'Block 5: Indirekter Cash-Flow & Δ Kasse',
        prompt:
          'PÜ = 14, AfA = 8, Pensionsrückstellungen = +3, Vorräte SINKEN um 2, Forderungen STEIGEN um 5, Investitionen = −20, Dividende = −4, neue Bankkredite = +6 (alles MEUR). Berechnen Sie die Kassenveränderung Δ Kasse (MEUR).',
        unit: 'MEUR',
        answer: 4,
        tolerance: 0.1,
        hint: 'Operativer CF (A) = 14 + 8 + 3 + 2 − 5 = 22. Free CF = 22 − 20 = +2. Δ Kasse = +2 − 4 + 6.',
        steps: [
          'Operativer CF (A) = 14 + 8 + 3 + 2 (Vorräte sinken!) − 5 (Forderungen steigen) = 22 MEUR',
          'Free CF (A + B) = 22 − 20 = +2 MEUR',
          'Finanzierungs-CF (C) = −4 + 6 = +2 MEUR → Δ Kasse = +4 MEUR',
        ],
      },
    ],
  },
];

export function computeGermanGrade(pct) {
  if (pct >= 95) return { grade: '1,0', label: 'Sehr gut (Top-Leistung!)' };
  if (pct >= 90) return { grade: '1,3', label: 'Sehr gut' };
  if (pct >= 85) return { grade: '1,7', label: 'Gut' };
  if (pct >= 80) return { grade: '2,0', label: 'Gut' };
  if (pct >= 75) return { grade: '2,3', label: 'Gut' };
  if (pct >= 70) return { grade: '2,7', label: 'Befriedigend' };
  if (pct >= 65) return { grade: '3,0', label: 'Befriedigend' };
  if (pct >= 60) return { grade: '3,3', label: 'Befriedigend' };
  if (pct >= 55) return { grade: '3,7', label: 'Ausreichend' };
  if (pct >= 50) return { grade: '4,0', label: 'Bestanden!' };
  return { grade: '5,0', label: 'Noch nicht bestanden – weiter trainieren!' };
}
