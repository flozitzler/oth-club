// 5 authentische OTH-Regensburg-Altklausuren im offiziellen Design der Fakultät Betriebswirtschaft
// (exaktes Deckblatt- & Aufgabenblatt-Layout der WP-Altklausur, Fragenformate je Fach angepasst)

export const MOCK_EXAMS = [
  {
    id: 'exam-wp',
    subjectId: 'wp',
    short: 'WP',
    color: '#f59e0b',
    lang: 'de',
    faculty: 'FAKULTÄT BETRIEBSWIRTSCHAFT',
    examTypeLabel: 'Klausur\nWiSe 2026/27',
    moduleName: 'Wirtschaftspolitik',
    title: 'Altklausur-Simulation: Wirtschaftspolitik',
    prof: 'Prof. Dr. Alexander Ruddies',
    examFormat: 'Präsenzklausur (Closed Book)',
    examDate: 'WiSe 2026/27 (Prüfungszeitraum)',
    hilfsmittelLabel: 'Zugelassene Hilfsmittel:',
    hilfsmittel: 'nicht-programmierbarer Taschenrechner, Lineal / Geodreieck',
    durationMin: 60,
    totalPoints: 60,
    modeTag: 'Closed Book · Zeitungszitate + Grafik + Rechnen',
    hinweise: [
      'Bitte tragen Sie oben Namen, Vornamen, Semestergruppe und Matrikelnummer ein.',
      'Es sind alle Aufgaben zu bearbeiten; die Reihenfolge der Bearbeitung ist beliebig.',
      'Hinter jeder offenen Aufgabe finden Sie einen Richtwert zum Umfang in Wörtern. Mehr zu schreiben ist nicht nötig!',
      'Bewerten Sie Zeitungs- und Politiker-Kommentare strukturiert nach dem 5-Schritt-Schema (Urteil → Modell & Grafik → Wirkungskette → Aber / u. U. → Fazit).',
      'Bitte benutzen Sie Ihre eigenen Worte und schreiben Sie vollständige Sätze.',
    ],
    instructions:
      'Original-Ruddies-Stil: Zeitungs-/Politiker-Aussagen nach dem 5-Schritt-Schema graphisch und verbal bewerten plus 2 Rechenaufgaben (IS-LM & Geldschöpfung).',
    tasks: [
      {
        id: 'wp-ex-1',
        type: 'open',
        points: 15,
        wordGuide: '150–200 Wörter',
        graphRef: 'Negativer externer Effekt (Pigou-Steuer)',
        title: 'Aufgabe 1',
        subtitle: 'Marktversagen & Pigou-Steuer',
        intro: 'In der Zeitung lesen Sie folgenden Kommentar:',
        quote:
          '„Da Inlandsflüge enorme CO₂-Emissionen verursachen, liegt ein eindeutiges Marktversagen vor. Deshalb sollte der Staat Inlandsflüge sofort pauschal verbieten – nur so erreichen wir das gesellschaftliche Optimum.“',
        prompt:
          'Hat der Zeitungskommentator Recht mit seiner Schlussfolgerung? Begründen Sie Ihre Antwort graphisch und verbal!',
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
        title: 'Aufgabe 2',
        subtitle: 'Inflation & Modifizierte Phillips-Kurve',
        intro: 'Im Fernsehsender POX News erklärt ein Abgeordneter:',
        quote:
          '„Die EZB sollte dauerhaft 5 % statt 2 % Inflation zulassen. Dann sinkt die Arbeitslosigkeit in Absurdistan nachhaltig und wir haben für immer Vollbeschäftigung.“',
        prompt:
          'Prüfen Sie den Wahrheitsgehalt dieser Aussage graphisch und verbal anhand der modifizierten Phillips-Kurve!',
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
        title: 'Aufgabe 3',
        subtitle: 'IS-LM, Geldpolitik, Fallen & AS-AD',
        intro: 'Betrachten Sie die Wirtschaftslage in Absurdistan während einer tiefen Rezession. Der Finanzminister behauptet:',
        quote:
          '„Die Zentralbank muss nur die Geldmenge massiv ausweiten, dann steigen Investitionen und BIP garantiert und dauerhaft – ein Konjunkturprogramm des Staates ist völlig unnötig.“',
        subQuestions: [
          'a) Zeigen Sie im IS-LM-Modell graphisch und verbal die normale Wirkungskette einer expansiven Geldpolitik (6 Punkte).',
          'b) Erläutern Sie anhand der Liquiditäts- und der Investitionsfalle, warum die Wirkungskette in einer tiefen Rezession durchbrochen sein kann (6 Punkte).',
          'c) Beurteilen Sie im AS-AD-Modell, ob Geldpolitik das BIP langfristig dauerhaft steigern kann (6 Punkte).',
        ],
        prompt: 'Bearbeiten Sie die Teilaufgaben a), b) und c) strukturiert in vollständigen Sätzen.',
        rubric: [
          { label: 'Urteil: „Falsch / zu pauschal“ – kurzfristig nur im Normalfall wirksam, in Fallen wirkungslos, langfristig neutral', pts: 2 },
          { label: 'a) Normalfall IS-LM: M↑ → LM rechts → i↓ → I↑ → Y↑ (inkl. Rückkopplung L(Y₁) rechts → i zieht etwas an, i_tmp < i₁ < i₀)', pts: 4 },
          { label: 'b) Fallen-Kritik: Liquiditätsfalle (LM waagerecht: i sinkt nicht) & Investitionsfalle (IS senkrecht: I reagiert nicht) → hier hilft nur Fiskalpolitik!', pts: 5 },
          { label: 'c) Langfristig (AS-AD): Senkrechte langfristige AS → M↑ treibt nur Preisniveau P proportional hoch → M/P sinkt zurück → Geld ist langfristig neutral', pts: 5 },
          { label: 'Fazit: Kurzfristig ggf. Fiskalpolitik in Fallen (aber Time-Lags!), langfristig Angebotsseite stärken', pts: 2 },
        ],
        modelAnswer:
          'a) Im normalen IS-LM-Modell verschiebt expansive Geldpolitik (M↑) die LM-Kurve nach rechts: Der Zins sinkt, Investitionen I und BIP Y steigen (wobei die steigende Transaktionskasse L(Y₁) den Zins teilweise wieder hochzieht). b) In einer tiefen Rezession kann die Kette doppelt durchbrochen sein: In der Liquiditätsfalle (LM waagerecht) versickert neues Geld in der Spekulationskasse, der Zins sinkt nicht; in der Investitionsfalle (IS senkrecht) investieren pessimistische Unternehmen trotz fallender Zinsen nicht. In beiden Fallen ist Geldpolitik wirkungslos, während Fiskalpolitik ohne Crowding Out wirkt (allerdings drohen Time-Lags). c) Langfristig (AS-AD mit senkrechter AS bei Y*) führt M↑ nur zu proportional steigenden Preisen (Neutralität des Geldes): M/P kehrt zurück, Y steigt NICHT dauerhaft.',
      },
      {
        id: 'wp-ex-4',
        type: 'calc',
        points: 6,
        title: 'Aufgabe 4',
        subtitle: 'Rechenaufgabe: IS-LM-Gleichgewicht',
        prompt:
          'Gegeben sind die Gütermarktgleichung IS: Y = 4.000 − 8.000i und die Geldmarktgleichung LM: Y = 2.850 + 15.000i.\nBerechnen Sie das Gleichgewichtseinkommen Y* (reine Zahl).',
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
        title: 'Aufgabe 5',
        subtitle: 'Rechenaufgabe: Geldschöpfungsmultiplikator',
        prompt:
          'Eine Geschäftsbank verfügt über Überschussreserven ÜR = 2.000 €. Der Mindestreservesatz beträgt r = 10 % (0,10), die Bargeldquote c = 0,40.\nWie hoch ist die maximal mögliche Geldmengenausweitung ΔM (in €)?',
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
    lang: 'de',
    faculty: 'FAKULTÄT BETRIEBSWIRTSCHAFT',
    examTypeLabel: 'Klausur\nWiSe 2026/27',
    moduleName: 'Internationale Unternehmensführung',
    title: 'Altklausur-Simulation: Internationale Unternehmensführung',
    prof: 'Prof. Dr. Nina Leffers & Prof. Dr. Claudia Wörz-Hackenberg',
    examFormat: 'Gemeinsame Präsenzklausur (Closed Book)',
    examDate: 'WiSe 2026/27 (Prüfungszeitraum)',
    hilfsmittelLabel: 'Zugelassene Hilfsmittel:',
    hilfsmittel: 'nicht-programmierbarer Taschenrechner (Teil A: EVA/WACC); keine Skripte',
    durationMin: 90,
    totalPoints: 60,
    modeTag: 'Closed Book · Teil A Leffers (Bayer) + Teil B Wörz',
    hinweise: [
      'Bitte tragen Sie oben Namen, Vornamen, Semestergruppe und Matrikelnummer ein.',
      'Die Klausur besteht aus zwei Teilen: Teil A (Prof. Dr. Leffers, 32 Punkte, Fallstudie Bayer AG) und Teil B (Prof. Dr. Wörz-Hackenberg, 28 Punkte, Organisation & Kultur).',
      'Begründen Sie im Teil A jede Modellzuordnung explizit mit „weil…“, stellen Sie konkreten Bezug zur Bayer AG (DSO) her und nennen Sie Grenzen des Modells.',
      'Im Teil B achten Sie auf präzise Theoriebezüge (Dunbar, Harari, Steers/Osland, Mintzberg, Byrne).',
      'Es sind alle 5 Aufgaben zu bearbeiten; nutzen Sie die angegebenen Wort-Richtwerte als Orientierung.',
    ],
    instructions:
      'Originalformat: Gemeinsame 90-Minuten-Klausur aus Teil A (Leffers: Bayer-DSO, Bleicher, Fiedler, CAPM/WACC/EVA) und Teil B (Wörz-Hackenberg: Dunbar/Harari, Regionalmodelle, Organisation/Mintzberg, DEI).',
    tasks: [
      {
        id: 'iuf-ex-1',
        type: 'open',
        sectionBanner: 'TEIL A – Prof. Dr. Nina Leffers (Fallstudie Bayer AG · 32 Punkte)',
        points: 12,
        wordGuide: '120–160 Wörter',
        title: 'Aufgabe 1',
        subtitle: 'St. Galler Management-Modell (Bleicher) & Bayer DSO',
        intro: 'Die Bayer AG setzt unter dem Titel „Dynamic Shared Ownership (DSO)“ einen tiefgreifenden Konzernumbau um:',
        subQuestions: [
          'a) Ordnen Sie den Abbau von 50 % der Managementebenen sowie die Einführung von 90-Tage-Zyklen begründet („weil…“) in die 3×3-Matrix nach Bleicher ein (6 Punkte).',
          'b) Erklären Sie die Bedeutung horizontaler Integration am Beispiel Bayer und nennen Sie eine Grenze des Modells (6 Punkte).',
        ],
        prompt: 'Beantworten Sie die Teilaufgaben a) und b) mit klarem Bezug auf Bayer DSO.',
        rubric: [
          { label: '50 % weniger Ebenen → Strategisch / Strukturen (Organisationssysteme), WEIL Aufbauorganisation langfristig umgebaut wird', pts: 3 },
          { label: '90-Tage-Zyklen → Operativ / Strukturen (Prozesse/Dispositionssysteme), WEIL Tagesgeschäft gesteuert wird (NICHT strategisch!)', pts: 3 },
          { label: 'Horizontale Integration: Strukturen, Aktivitäten & Verhalten auf einer Ebene müssen zusammenpassen (DSO scheitert, wenn Chefs weiter kontrollieren)', pts: 3 },
          { label: 'Grenze auf Bayer bezogen: Modell denkt top-down & abstrakt – passt nur bedingt zu selbstorganisierten DSO-Teams', pts: 3 },
        ],
        modelAnswer:
          'a) Im St. Galler Management-Modell nach Bleicher gehört die Halbierung der Managementebenen in Strategisch / Strukturen (Organisationssysteme), weil die langfristige Aufbauorganisation neu ausgerichtet wird. Die 90-Tage-Zyklen gehören in Operativ / Strukturen (Prozesse/Dispositionssysteme), weil sie die laufende Steuerung im Tagesgeschäft regeln. b) Horizontale Integration bedeutet, dass Strukturen, Aktivitäten und Verhalten auf derselben Ebene zusammenpassen: Bei Bayer bleibt der Strukturabbau wirkungslos, wenn Manager im Verhalten weiter Kontroll-Chefs statt Coaches bleiben. Grenze: Bleichers Modell ist stark top-down und abstrakt gedacht, was zu dezentralen, selbstorganisierten DSO-Teams bei Bayer nur eingeschränkt passt.',
      },
      {
        id: 'iuf-ex-2',
        type: 'open',
        points: 10,
        wordGuide: '100–130 Wörter',
        title: 'Aufgabe 2',
        subtitle: 'Fiedlers Kontingenzmodell & KI-Projektteam',
        intro: 'Fallbeispiel bei der Bayer AG:',
        quote:
          '„Ein neu geformtes Bayer-DSO-Team entwickelt einen KI-gestützten Diagnoseservice. Das Teamklima ist sehr gut, die Aufgabe völlig neu und unstrukturiert, und der Team-Coach besitzt kaum formale Positionsmacht.“',
        prompt:
          'Bestimmen Sie nach Fiedler (1967) den exakten Oktanten, den passenden Führungsstil und erläutern Sie, welche Maßnahme Bayer ergreifen sollte, wenn der Coach einen niedrigen LPC-Wert (50) aufweist.',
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
        title: 'Aufgabe 3',
        subtitle: 'Wertorientierte Steuerung: CAPM, WACC & EVA',
        prompt:
          'Für einen Konzernbereich liegen folgende Daten vor: EBIT = 30 Mio. €, Steuern = 10 Mio. €, Eigenkapital (EK) = 100 Mio. €, Fremdkapital (FK) = 100 Mio. € (Fremdkapitalkostensatz k_f = 5 %). Für das CAPM gelten: risikofreier Zins r_f = 3 %, Marktrendite r_m = 8 %, Beta β = 1,2.\nBerechnen Sie den Economic Value Added (EVA) in Mio. €.',
        unit: 'Mio. €',
        answer: 6,
        tolerance: 0.2,
        hint: 'k_e = 3 % + 1,2·(8 % − 3 %) = 9 %. WACC = 0,5·9 % + 0,5·5 % = 7 %. NOPAT = 30 − 10 = 20. NOA = 200.',
        steps: [
          'Eigenkapitalkosten k_e = 3 % + 1,2 × (8 % − 3 %) = 9 %',
          'WACC = 9 % × (100/200) + 5 % × (100/200) = 4,5 % + 2,5 % = 7,0 %',
          'NOPAT = EBIT − Steuern = 30 − 10 = 20 Mio. €',
          'EVA = NOPAT − (WACC × NOA) = 20 − (7 % × 200) = 20 − 14 = +6,0 Mio. €',
        ],
      },
      {
        id: 'iuf-ex-4',
        type: 'open',
        sectionBanner: 'TEIL B – Prof. Dr. Claudia Wörz-Hackenberg (Organisation, Kultur & DEI · 28 Punkte)',
        points: 14,
        wordGuide: '130–180 Wörter',
        title: 'Aufgabe 4',
        subtitle: '150-Personen-Schwelle, Kulturfunktionen & Regionalmodelle',
        intro: 'Ein schnell wachsendes Tech-Startup wächst innerhalb von zwei Jahren von 80 auf 320 Mitarbeitende; plötzlich stockt die informelle Zusammenarbeit.',
        subQuestions: [
          'a) Erklären Sie dieses Phänomen theoretisch mithilfe von Robin Dunbar und Yuval Harari (7 Punkte).',
          'b) Nennen Sie mindestens 5 der 7 Funktionen von Unternehmenskultur und grenzen Sie kurz das US-Investor-Model vom deutschen Codetermination-Model nach Steers/Osland ab (7 Punkte).',
        ],
        prompt: 'Beantworten Sie a) und b) präzise und in vollständigen Sätzen.',
        rubric: [
          { label: 'Dunbar’s Number (~150): Bis ~150 Personen reichen direkte soziale Bindungen, Sprache & Klatsch ohne formale Organisation', pts: 4 },
          { label: 'Harari („Dr. Fiction“): Über 150 Menschen braucht Kooperation gemeinsame Fiktionen (Werte, Marke, Vision, Kultur, Regeln)', pts: 3 },
          { label: 'Mind. 5 von 7 Kulturfunktionen genannt (Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung, Legitimation)', pts: 4 },
          { label: 'Regionalmodelle: Investor (US: Aktionäre/ROI/Quartalsdruck) vs. Codetermination (DE: Stakeholder, Technical Mastery, AR + Betriebsrat)', pts: 3 },
        ],
        modelAnswer:
          'a) Nach Robin Dunbar können Sprache und informeller Austausch Gruppen bis ca. 150 Personen stabil zusammenhalten. Mit 320 Mitarbeitenden überschreitet das Startup diese Schwelle: Nach Yuval Harari braucht Großkooperation ab >150 Menschen gemeinsame Fiktionen (Vision, Werte, Markenidentität, formale Regeln), aus denen Kultur entsteht. b) Kultur erfüllt 7 Funktionen (O-S-M-I-K-V-L): Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung und Legitimation. Im internationalen Vergleich (Steers/Osland) dominiert im US-Investor-Model die kurzfristige Aktionärs-/ROI-Orientierung mit schwachem Kündigungsschutz, während das deutsche Codetermination-Model Stakeholder-Orientierung, technische Meisterschaft und starke gesetzliche Mitbestimmung (Aufsichtsrat + Betriebsrat) betont.',
      },
      {
        id: 'iuf-ex-5',
        type: 'open',
        points: 14,
        wordGuide: '120–160 Wörter',
        title: 'Aufgabe 5',
        subtitle: 'Organisationsformen, Mintzberg & Diversity (DEI)',
        subQuestions: [
          'a) Vergleichen Sie die divisionale Organisation mit der Matrixorganisation hinsichtlich Weisungsprinzip sowie Vor- und Nachteilen (8 Punkte).',
          'b) Begründen Sie mit Henry Mintzberg, warum es keine „beste“ Struktur gibt, und leiten Sie aus Donn Byrnes Similarity-Attraction-Paradigma eine zentrale Führungsaufgabe in diversen Teams ab (6 Punkte).',
        ],
        prompt: 'Beantworten Sie die Teilaufgaben a) und b) strukturiert.',
        rubric: [
          { label: 'Divisional = EINLINIE (klare Verantwortung, Objekt auf 2. Ebene, Gefahr Spartenegoismus/Doppelarbeit)', pts: 4 },
          { label: 'Matrix = MEHRLINIE (2 gleichberechtigte Dimensionen, Fach- & Marktperspektive, Gefahr Kompetenzkonflikte/Abstimmungsaufwand)', pts: 4 },
          { label: 'Mintzberg-Fazit: Kein „one fits all“ – Konfiguration hängt von Größe, Branche, Kultur & Umfeld ab', pts: 3 },
          { label: 'DEI / Byrne (Similarity-Attraction): Menschen fühlen sich unter Ähnlichen wohler → diverse Teams brauchen aktives Management, um Gemeinsamkeiten & Wir-Gefühl zu fördern', pts: 3 },
        ],
        modelAnswer:
          'a) Die divisionale Organisation ist ein Einliniensystem (klare Einheit der Auftragserteilung, 2. Ebene nach Objekt/Sparte, 3. Ebene nach Funktion): schnell und marktnahe, birgt aber Spartenegoismus und Doppelstrukturen. Die Matrixorganisation ist ein Mehrliniensystem (zwei gleichberechtigte Dimensionen): Sie ermöglicht Mehrperspektivität und kürzeste Wege, führt aber oft zu Kompetenzkonflikten und hohem Abstimmungsaufwand. b) Nach Mintzberg gibt es kein „one fits all“ – die optimale Struktur richtet sich nach Größe, Branche, Dynamik und Kultur. In diversen Teams zeigt Donn Byrnes Similarity-Attraction-Paradigma, dass Menschen sich zunächst unter Ähnlichen wohler fühlen; Führungskräfte müssen daher bewusst gemeinsame Ziele und verbindende Ähnlichkeiten fördern, um ein starkes Wir-Gefühl aufzubauen.',
      },
    ],
  },

  {
    id: 'exam-prm',
    subjectId: 'prm',
    short: 'PRM',
    color: '#10b981',
    lang: 'en',
    faculty: 'FACULTY OF BUSINESS STUDIES',
    examTypeLabel: 'Written Exam (CIP-Pool)\nWiSe 2026/27',
    moduleName: 'Project Management – Methods & Tools',
    title: 'Altklausur-Simulation: Project Management (Open Book EN)',
    prof: 'Prof. Dr. Sabine Jaritz',
    examFormat: 'Open Book Exam (English · CIP-Pool)',
    examDate: 'WiSe 2026/27 (Exam Period)',
    hilfsmittelLabel: 'Permitted Aids:',
    hilfsmittel: 'Open Book (course slides, notes, calculator; NO communication / AI)',
    durationMin: 90,
    totalPoints: 50,
    modeTag: 'Open Book · English · True/False + MC + Velocity + EVM + NPV',
    openBook: true,
    hinweise: [
      'Please enter your Name, First Name, Semester Group, and Matriculation Number at the top of the sheet.',
      'This is an Open-Book exam in English. Use the integrated Open-Book Search Bar in the toolbar to practice fast CIP-Pool lookup.',
      'All 6 tasks must be completed (True/False, Multiple Choice, Scrum Velocity, ADKAR, Earned Value Management, and Portfolio NPV).',
      'Watch out for classic True/False traps: wrong Scrum role, absolute words ("always"/"never"), and EV always comes FIRST in EVM formulas!',
      'Show clean numeric results with the requested unit. Good luck!',
    ],
    instructions:
      'Original CIP-Pool Format (English, Open Book): True/False, Multiple Choice & Calculations (Velocity, EVM, NPV) with live Open-Book Search.',
    tasks: [
      {
        id: 'prm-ex-1',
        type: 'tf',
        points: 5,
        title: 'Task 1',
        subtitle: 'True / False · Hybrid & Agile Study (Gemino et al. 2021)',
        quote:
          '“In Gemino, Horner Reich & Serrador (2021), agile projects significantly outperformed traditional projects on budget and schedule, whereas hybrid projects proved to be a poor second choice.”',
        prompt: 'Evaluate whether the statement above is TRUE or FALSE.',
        answer: false,
        explanation:
          'FALSE! Gemino et al. (477 projects, 52.2 % Hybrid) found NO significant difference on budget/schedule or scope/quality – Agile & Hybrid significantly outperformed on Stakeholder Success (Hybrid = “maturing of PM”)!',
      },
      {
        id: 'prm-ex-2',
        type: 'mc',
        points: 8,
        title: 'Task 2',
        subtitle: 'Multiple Choice · Scrum Guide 2020 Roles & Rules',
        intro: 'Scenario from Mock Exam #2:',
        quote:
          '“Halfway through a Sprint, an important stakeholder contacts a Developer directly and demands an urgent feature be added to the Sprint Backlog immediately.”',
        prompt: 'Select the ONE correct Scrum response:',
        options: [
          'The Developer adds it directly to the Sprint Backlog to maximize customer satisfaction.',
          'The Scrum Master cancels the Sprint immediately.',
          'The Developer refers the stakeholder to the Product Owner, who orders the Product Backlog and is the only person who can cancel a Sprint if the Sprint Goal becomes obsolete.',
          'The team extends the Sprint by one week to accommodate the request.',
        ],
        answer: 2,
        explanation:
          'Stakeholders always go through the Product Owner (single person accountable for ordering the Product Backlog & canceling a Sprint). Sprints are fixed-length timeboxes and are never extended!',
      },
      {
        id: 'prm-ex-3',
        type: 'calc',
        points: 8,
        title: 'Task 3',
        subtitle: 'Calculation · Scrum Velocity (Topic 04c)',
        prompt:
          'A Scrum team planned 25, 22, 24, and 20 Story Points in Sprints 1–4, and completed 20, 21, 18, and 19 Story Points respectively.\nCalculate the team’s average Velocity (in Story Points).',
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
        title: 'Task 4',
        subtitle: 'Multiple Choice · ADKAR Change Diagnosis (Topic 8)',
        intro: 'An employee’s individual ADKAR assessment yields the following scores (scale 1–5):',
        quote: 'Awareness = 4  |  Desire = 2  |  Knowledge = 2  |  Ability = 3  |  Reinforcement = 1',
        prompt: 'Which element is the Barrier Point where change managers must intervene FIRST?',
        options: [
          'Reinforcement (lowest absolute score = 1)',
          'Desire (first score ≤ 3 in sequential order A–D–K–A–R)',
          'Knowledge (offer technical software training immediately)',
          'Awareness (send another executive memo)',
        ],
        answer: 1,
        explanation:
          'ADKAR Rule: Always start at the FIRST score ≤ 3 from left to right (A-D-K-A-R)! Awareness = 4 (ok), Desire = 2 → Barrier Point is Desire!',
      },
      {
        id: 'prm-ex-5',
        type: 'calc',
        points: 11,
        title: 'Task 5',
        subtitle: 'Calculation · Earned Value Management (Topic 11)',
        prompt:
          'A project has BAC = 20,000 €. At the reporting date, 60 % of work was planned (PV), 50 % is actually completed (EV), and Actual Costs (AC) are 12,500 €.\nCalculate the Estimate at Completion EAC = BAC / CPI (in €).',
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
        title: 'Task 6',
        subtitle: 'Calculation · Portfolio Net Present Value (Topic 13)',
        prompt:
          'A project requires an initial investment of 10,000 € in 2026 (t₀) and yields net savings of 2,000 € (2027), 3,000 € (2028), and 6,000 € (2029) at a discount rate of k = 9 %.\nCompute the Net Present Value (NPV) in € (rounded to integer, include minus sign).',
        unit: '€',
        answer: -1007,
        tolerance: 5,
        hint: 'NPV = −10,000 + 2,000/1.09 + 3,000/1.09² + 6,000/1.09³.',
        steps: [
          'PV(t₁) = 2,000 / 1.09 = 1,834.86 €',
          'PV(t₂) = 3,000 / 1.09² = 2,525.04 €',
          'PV(t₃) = 6,000 / 1.09³ = 4,633.10 €',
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
    lang: 'en',
    faculty: 'FACULTY OF BUSINESS STUDIES',
    examTypeLabel: 'Written Exam\nWiSe 2026/27',
    moduleName: 'Corporate Communications',
    title: 'Altklausur-Simulation: Corporate Communications (EN)',
    prof: 'Prof. Dr. Claudia Wörz-Hackenberg',
    examFormat: 'Written Exam (Closed Book · English)',
    examDate: 'WiSe 2026/27 (Exam Period)',
    hilfsmittelLabel: 'Permitted Aids:',
    hilfsmittel: 'none (Closed Book; bilingual dictionary only if explicitly approved)',
    durationMin: 60,
    totalPoints: 80,
    modeTag: 'Closed Book · English · 4 Case Essay Questions (45 sec/pt)',
    hinweise: [
      'Please enter your Name, First Name, Semester Group, and Matriculation Number at the top.',
      'Language of examination: English. Answer all 4 questions (20 points each = 80 points total; pace ≈ 15 minutes per question).',
      'Use precise academic terminology from the course script (Cornelissen, Salience Model, Buffering/Bridging, Greenhushing, Culture A/B).',
      'Check the word guideline below each question and write clear, complete English exam sentences.',
      'Good luck!',
    ],
    instructions:
      'Original Format (60 Min, 80 Points, English): 4 structured case & concept essay questions requiring exact course concepts and cross-chapter links.',
    tasks: [
      {
        id: 'cc-ex-1',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 1',
        subtitle: 'Chapters 1–2 · Identity, Image, Reputation & New Media',
        subQuestions: [
          'a) Distinguish clearly between Corporate Identity, Corporate Image, and Corporate Reputation according to Cornelissen (12 points).',
          'b) Explain why organizations can never directly control image or reputation—especially in the new media environment (contrast traditional vs. new media; 8 points).',
        ],
        prompt: 'Write concise, well-structured English paragraphs covering both a) and b).',
        rubric: [
          { label: 'Corporate Identity = internal self-presentation (behavior, communication, symbolism)', pts: 4 },
          { label: 'Corporate Image = immediate mental picture held by audiences', pts: 4 },
          { label: 'Corporate Reputation = value judgement evolving over time (can rely on misinformation!)', pts: 4 },
          { label: 'Traditional (one-to-many broadcasting, controlled) vs. New Media (many-to-many crowd-casting, messy & emergent)', pts: 5 },
          { label: 'Link to Communication Model: Decoding happens in receiver’s field of experience (cannot be controlled by sender)', pts: 3 },
        ],
        modelAnswer:
          'a) Corporate identity is what an organization sends through behavior, communication, and symbolism. Corporate image is the immediate mental picture audiences form at a specific moment, whereas corporate reputation is a collective value judgement that evolves over time—and can even be shaped by misinformation. b) Companies can influence, but never control, image and reputation because decoding takes place inside the receiver’s field of experience. This loss of control intensifies in the new media environment: whereas traditional media operated via controlled one-to-many broadcasting, new media relies on messy, emergent many-to-many crowd-casting across arenas and platforms.',
      },
      {
        id: 'cc-ex-2',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 2',
        subtitle: 'Chapters 3 & 5 · Stakeholder Salience & Crisis Communication',
        intro: 'Read the following case scenario:',
        quote:
          '“Local residents discover groundwater contamination near a chemical plant. They have legitimate claims and urgent health concerns, yet lack direct power—until investigative journalists join their campaign.”',
        subQuestions: [
          'a) Classify the residents BEFORE and AFTER media involvement using the Stakeholder Salience Model (10 points).',
          'b) Contrast Issues Management vs. Crisis Management and recommend an appropriate crisis response assuming the company is directly culpable (10 points).',
        ],
        prompt: 'Answer parts a) and b) with exact terminology.',
        rubric: [
          { label: 'Before media: Dependent stakeholder (Legitimacy + Urgency, no Power)', pts: 5 },
          { label: 'After media joins: Definitive stakeholder (Power + Legitimacy + Urgency → must communicate immediately!)', pts: 5 },
          { label: 'Distinction Issue (proactive pre-emption) vs. Crisis (immediate, reactive damage limitation)', pts: 4 },
          { label: 'Directly culpable crisis strategy: Accept responsibility, apologize, compensate, take corrective action (NO denial/buffering!)', pts: 6 },
        ],
        modelAnswer:
          'a) Before media involvement, the local residents hold legitimacy and urgency but lack power, making them Dependent stakeholders in the Stakeholder Salience Model. Once journalists amplify their cause with media power, they acquire all three attributes (power, legitimacy, urgency) and become Definitive stakeholders who must be engaged immediately. b) While issues management is proactive pre-emption, this situation requires reactive crisis management to limit damage. Because the company is perceived as directly culpable, denial or buffering would destroy reputation; the firm must accept responsibility, apologize sincerely, compensate affected residents, and take visible corrective action (bridging).',
      },
      {
        id: 'cc-ex-3',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 3',
        subtitle: 'Chapters 6 & 8 · Disinformation, Greenwashing & Greenhushing',
        subQuestions: [
          'a) Explain the exact dividing line between misinformation and disinformation, including the 3 threat actors and 3 organizational defenses (10 points).',
          'b) Contrast “greenwashing” with “greenhushing” (Hawkins & Cooper, HBR 2025) and evaluate greenhushing critically using stakeholder engagement principles (10 points).',
        ],
        prompt: 'Answer both parts clearly in English.',
        rubric: [
          { label: 'Exact divider: INTENT (misinformation = false without malicious intent; disinformation = deliberate)', pts: 4 },
          { label: '3 Threat actors (Trolls, Profiteers, Foreign flags) + 3 defenses (Social listening, active direct comm, responsibility in SENIOR management!)', pts: 6 },
          { label: 'Greenwashing (promotional CSR: say more than you do) vs. Greenhushing (do more than you say: 85 % maintain ESG, only 16 % reaffirm)', pts: 6 },
          { label: 'Critical evaluation: Avoids short-term political backlash, but violates transparency/openness & wastes reputation potential', pts: 4 },
        ],
        modelAnswer:
          'a) Both misinformation and disinformation are false, but the dividing line is intent: misinformation spreads without malicious intent, whereas disinformation is deliberate. Key threat actors are trolls, profiteers, and foreign flags; firms counter them via social listening, active direct communication, and anchoring responsibility in senior (!) management. b) Similarly, sustainability communication faces two extremes: greenwashing (Cornelissen’s promotional CSR—saying more than you do) versus greenhushing (doing more than you say). Hawkins & Cooper (2025) report that while 85 % of firms maintain or expand ESG, only 16 % reaffirm it publicly to avoid political backlash. Critically, greenhushing violates stakeholder engagement transparency and forfeits long-term reputation.',
      },
      {
        id: 'cc-ex-4',
        type: 'open',
        points: 20,
        wordGuide: '120–160 words (EN)',
        title: 'Question 4',
        subtitle: 'Chapters 9–10 · Employee Communication & Intercultural CC',
        subQuestions: [
          'a) Name the 5 goals of Employee Communication and explain why there is “no universal solution” for internal channels (12 points).',
          'b) Connect this to Chapter 10 (Cultures and Communication) by explaining why culture extends far beyond nationality (8 points).',
        ],
        prompt: 'Structure your answer clearly along a) and b).',
        rubric: [
          { label: '5 Goals named: Driving motivation, Creating emotions, Getting feedback, Creating awareness, Building knowledge', pts: 6 },
          { label: 'No universal solution: Tailor multi-directional mix of digital & traditional channels to diverse workforce (e.g., factory vs. office)', pts: 6 },
          { label: 'Ch. 10 link: Culture A / Culture B replace fields of experience; channels must exist in BOTH cultures', pts: 4 },
          { label: 'Broad definition: Culture includes corporate, departmental, professional, and generational cultures (not only national!)', pts: 4 },
        ],
        modelAnswer:
          'a) Employees are vital brand advocates, and employee communication pursues five goals: driving motivation, creating emotions, getting feedback, creating awareness, and building knowledge. Because workforces are diverse, there is no universal solution—organizations must win the battle for attention through a tailored, multi-directional mix of new and traditional channels (e.g., mobile apps and briefings for shift workers alongside intranets for office staff). b) In Chapter 10, the fields of experience become Culture A and Culture B, and culture extends far beyond nationality to include corporate, departmental, professional, and generational cultures. If overlap is small or channels are not shared by both groups, noise and decoding failures follow.',
      },
    ],
  },

  {
    id: 'exam-ups',
    subjectId: 'ups',
    short: 'UPS',
    color: '#06b6d4',
    lang: 'de',
    faculty: 'FAKULTÄT BETRIEBSWIRTSCHAFT',
    examTypeLabel: 'Schriftliche Prüfung\nJanuar 2027 (WiSe 26/27)',
    moduleName: 'Unternehmensplanspiel (Rechnungswesen & Teamrollen)',
    title: 'Altklausur-Simulation: UPS Rechnungswesen (TOPSIM)',
    prof: 'Prof. Dr. Michael Höschl & Prof. Dr. Sabine Jaritz',
    examFormat: 'Präsenzklausur Rechnungswesen (50 % Modulnote)',
    examDate: 'Januar 2027 (1. Prüfung im Semester!)',
    hilfsmittelLabel: 'Zugelassene Hilfsmittel:',
    hilfsmittel: 'nicht-programmierbarer Taschenrechner; keine eigenen Formelsammlungen',
    durationMin: 60,
    totalPoints: 66,
    modeTag: '1. Prüfung im Jan. · 5 Rechenblöcke COPYFIX AG + Belbin',
    hinweise: [
      'Bitte tragen Sie oben Namen, Vornamen, Semestergruppe und Matrikelnummer ein.',
      'Alle Zahlen beziehen sich auf das TOPSIM-Planspiel (COPYFIX AG; Steuersatz = 40 % auf EBT, Mindestkasse = 0,10 MEUR).',
      'Achten Sie streng auf Vorzeichen (Bestandserhöhung im GKV +, bei HKU −, im Cash-Flow −) und Bezugsmengen (HK ÷ produziert, DB ÷ abgesetzt)!',
      'Runden Sie Zwischenergebnisse sauber und tragen Sie Endergebnisse mit der geforderten Einheit ein.',
      'Es sind alle 6 Aufgaben (5 Rechenblöcke + 1 Teamrollen-Aufgabe nach Belbin) zu bearbeiten. Viel Erfolg!',
    ],
    instructions:
      'Originalformat COPYFIX AG: Alle 5 Rechenblöcke (Bilanz, GKV/UKV, Lager/HK, DB I–V, Indirekter Cash-Flow) plus Belbin-Teamrollen.',
    tasks: [
      {
        id: 'ups-ex-1',
        type: 'calc',
        points: 10,
        title: 'Aufgabe 1',
        subtitle: 'Block 1 · Bilanzgleichung (COPYFIX AG)',
        prompt:
          'Für die Bilanz der COPYFIX AG liegen folgende Werte (in MEUR) vor:\nAktiva: Anlagen 52, Vorräte 14, Forderungen 18, Kasse 6.\nPassiva: Gezeichnetes Kapital 35, Rücklagen 12, Periodenüberschuss 9, Verbindlichkeiten = ?.\n\nBerechnen Sie die Höhe der Verbindlichkeiten (in MEUR).',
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
        title: 'Aufgabe 2',
        subtitle: 'Block 2 · GuV (GKV/UKV) & Periodenüberschuss',
        prompt:
          'Gegeben (alle Werte in MEUR): Umsatz = 120, Bestandserhöhung Fertigerzeugnisse = +6, Materialaufwand = 36, Personalaufwand = 30, Abschreibungen (AfA) = 12, sonstiger Aufwand = 18.\nZinsaufwand = 5 MEUR, Steuersatz = 40 %.\n\nBerechnen Sie den Periodenüberschuss PÜ (in MEUR).',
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
        title: 'Aufgabe 3',
        subtitle: 'Block 3 · Lagerbewertung (gewichteter Durchschnittssatz)',
        prompt:
          'Im Fertigwarenlager der COPYFIX AG gelten:\nAnfangsbestand = 2.000 Stück à 1.900 €, Zugang aus Produktion = 6.000 Stück à 2.100 €, Abgang (Absatz) = 5.500 Stück.\n\nBerechnen Sie den gewichteten Durchschnittssatz für die Lagerbewertung (in EUR/Stück).',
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
        title: 'Aufgabe 4',
        subtitle: 'Block 4 · Mehrstufige Deckungsbeitragsrechnung (DB I–III)',
        prompt:
          'Verkaufspreis = 3.200 €, var. Materialkosten = 400 €, var. Fertigungskosten = 550 €, Transportkosten = 50 €, abgesetzte Menge = 10.000 Stück, Erzeugnisfixkosten (fix Mat/Fert) = 14 MEUR, Werbung = 3,5 MEUR.\n\nBerechnen Sie den Deckungsbeitrag III (in MEUR).',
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
        title: 'Aufgabe 5',
        subtitle: 'Block 5 · Indirekter Cash-Flow, Free CF & Δ Kasse',
        prompt:
          'Gegeben (alle Werte in MEUR): Periodenüberschuss PÜ = 14, Abschreibungen (AfA) = 8, Erhöhung Pensionsrückstellungen = +3, Vorräte SINKEN um 2, Forderungen STEIGEN um 5, Auszahlungen für Investitionen (B) = −20, Dividendenzahlung = −4, Aufnahme neuer Bankkredite = +6.\n\nBerechnen Sie die Veränderung des Kassenbestands Δ Kasse (in MEUR).',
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
      {
        id: 'ups-ex-6',
        type: 'mc',
        points: 6,
        title: 'Aufgabe 6',
        subtitle: 'Teamrollen nach Belbin (Vorlesung Prof. Jaritz)',
        prompt:
          'Welche drei Teamrollen gehören nach Meredith Belbin zu den HANDLUNGSORIENTIERTEN Rollen (und warum ist eine ausgewogene Mischung im Planspiel entscheidend)?',
        options: [
          'Erfinder, Beobachter, Spezialist (wissensorientiert)',
          'Macher, Umsetzer, Perfektionist (treiben an, setzen diszipliniert um und prüfen auf Fehler)',
          'Koordinator, Teamarbeiter, Weichensteller (kommunikationsorientiert)',
          'Vorstand, Controller, Vertriebsleiter (funktionale Jobtitel)',
        ],
        answer: 1,
        explanation:
          'Handlungsorientiert = Macher, Umsetzer, Perfektionist! Zusammen mit den wissens- und kommunikationsorientierten Rollen bilden sie die 3×3 = 9 Belbin-Teamrollen.',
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
