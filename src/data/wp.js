export const wpSubject = {
  id: 'wp',
  short: 'WP',
  name: 'Wirtschaftspolitik',
  prof: 'Prof. Dr. Alexander Ruddies',
  color: '#f59e0b',
  gradient: 'from-amber-500 to-orange-600',
  badge: 'Graphisch & Verbal',
  examInfo: 'Aussagen „graphisch und verbal“ bewerten · 5-Schritt-Antwortschema',
  profTip: 'Bei Ruddies ist die Antwort fast nie ein glattes Ja/Nein, sondern „nur kurzfristig“, „teilweise“ oder „u. U.“. Schema: 1. Urteil → 2. Modell + Grafik → 3. Wirkungskette → 4. Aber/u. U. (kurz vs. lang, Fallen, Lags) → 5. Fazit.',
  videoKey: 'wp',
  officialPdfs: [
    { label: 'Kap. 1 – Aufgaben der Wirtschaftspolitik (Prof. Ruddies)', path: '04_Wirtschaftspolitik/01_Vorlesung/1 - Aufgaben der Wirtschaftspolitik.pdf' },
    { label: 'Kap. 2 – Stabilisierungspolitische Konzeptionen (Prof. Ruddies)', path: '04_Wirtschaftspolitik/01_Vorlesung/2 - Stabilisierungspolitische Konzeptionen.pdf' },
    { label: 'Kap. 3 – Instrumente der Wirtschaftspolitik (Prof. Ruddies)', path: '04_Wirtschaftspolitik/01_Vorlesung/3 - Instrumente der Wirtschaftspolitik.pdf' },
    { label: 'Original-Altklausur Ruddies (Prüfungsstil SoSe 2020)', path: '04_Wirtschaftspolitik/02_Altklausur/Altklausur Ruddies - Take-Home IWB SoSe 2020 (Prüfungsstil).pdf' },
  ],
  lessons: [
    {
      id: 'wp-1',
      title: 'Marktversagen, Pigou-Steuer & Coase',
      subtitle: 'Wann der Staat eingreifen darf – und wann Staatsversagen droht',
      duration: '8 Min',
      xp: 60,
      profPdf: { path: '04_Wirtschaftspolitik/01_Vorlesung/1 - Aufgaben der Wirtschaftspolitik.pdf', page: 22, label: 'Prof-Folien Kap. 1 (ab S. 22)' },
      originalVideo: { subjectKey: 'wp', startSec: 133, label: 'Kapitel-Video S. 2 (02:13)' },
      diagramId: 'pigou',
      scenes: [
        {
          badge: 'Kapitel 1.1–1.2',
          title: '3 Gründe für Wirtschaftspolitik',
          bullets: [
            'Marktversagen → Allokationspolitik',
            'Ungewünschte Verteilung → Sozialpolitik',
            'Konjunkturschwankungen → Stabilisierungspolitik'
          ],
          highlight: 'Aufgaben: Ordnungsrahmen setzen & Marktergebnis korrigieren',
          caption: 'Vollständige Konkurrenz schafft ein Pareto-Optimum – in der Realität greift der Staat bei 3 Schwächen ein.'
        },
        {
          badge: '4 Ursachen',
          title: 'Wann versagt der Markt?',
          bullets: [
            'Öffentliche Güter: nicht rival + nicht ausschließbar (Trittbrettfahrer)',
            'Externe Effekte: Wirkung auf Dritte (SGK ≠ GK)',
            'Natürliche Monopole: Netze/Fixkosten → Regulierung',
            'Asymmetrische Info: Moral Hazard & Adverse Selektion'
          ],
          highlight: 'Gütermatrix: Privat · Klub · Allmende · Öffentlich',
          caption: 'Öffentliches Gut heißt NICHT automatisch staatliche Produktion – entscheidend ist die Finanzierung über Zwangsabgaben.'
        },
        {
          badge: 'Diagramm-Klassiker',
          title: 'Negativer externer Effekt & Pigou-Steuer',
          bullets: [
            'Formel: SGK = GK + EGK (soziale über privaten Kosten)',
            'Marktergebnis: Menge x_M zu hoch, Preis p_M zu niedrig',
            'Pigou-Steuer t = EGK verschiebt Angebot auf SGK',
            'Ergebnis: x* sinkt, p* steigt, Wohlfahrtsverlust weg'
          ],
          highlight: 'Alternative Coase: Private Verhandlung bei klaren Rechten & geringen Transaktionskosten',
          caption: 'Chemiewerk am Fluss: Ohne Steuer zahlt der Fischer mit – die Pigou-Steuer internalisiert die Kosten.'
        },
        {
          badge: 'Ruddies-Falle ⚠️',
          title: 'Staatsversagen prüfen!',
          bullets: [
            'Marktversagen allein reicht NIE als Eingriffsgrund',
            'Ursachen: Informationsmängel, Wiederwahl, Lobbyismus',
            'Beweislast liegt beim Staat (Kosten-Nutzen-Analyse)'
          ],
          highlight: 'Merksatz: „Der Staat muss nachweisen, dass er es besser kann als der Markt.“',
          caption: 'Diesen Satz in jeder Marktversagens-Aufgabe als Aber-Schritt einbauen!'
        }
      ],
      summary: {
        tldr: 'Staatseingriffe brauchen Marktversagen (öffentliche Güter, externe Effekte, Monopole, Info-Asymmetrie), Verteilung oder Konjunktur – aber der Staat muss per Kosten-Nutzen-Analyse beweisen, dass kein Staatsversagen überwiegt.',
        merke: 'Negativer externer Effekt: SGK > GK → Markt produziert zu viel (x_M > x*) zum zu niedrigen Preis (p_M < p*). Pigou-Steuer t = EGK internalisiert den Effekt.',
        trap: '„Marktversagen → Staat muss sofort eingreifen“ ist FALSCH! Immer Staatsversagen und Coase-Theorem abwägen.',
        formula: 'SGK = GK + EGK   |   Pigou-Steuer: t = EGK(x*)',
        example: 'Chemiefabrik (neg. Produktion) · Masernimpfung (pos. Konsum) · Landesverteidigung (öffentliches Gut) · Fischgründe (Allmendegut).'
      },
      exercises: [
        {
          id: 'wp-1-q1',
          type: 'mc',
          question: 'Eine Chemiefabrik leitet ungefiltert Abwasser in einen Fluss (negativer externer Effekt). Wie weicht das unregulierte Marktergebnis vom sozialen Optimum ab?',
          options: [
            'Marktmenge zu hoch, Marktpreis zu niedrig',
            'Marktmenge zu niedrig, Marktpreis zu hoch',
            'Marktmenge zu hoch, Marktpreis zu hoch',
            'Marktmenge optimal, nur Preis zu niedrig'
          ],
          answer: 0,
          explanation: 'Da private Grenzkosten GK unter den sozialen Grenzkosten SGK = GK + EGK liegen, produziert der Markt zu viel (x_M > x*) zu einem zu niedrigen Preis (p_M < p*).'
        },
        {
          id: 'wp-1-q2',
          type: 'tf',
          question: 'Aussage: „Sobald ein öffentliches Gut vorliegt, muss der Staat es selbst produzieren und es besteht sofort eine eindeutige Pflicht zum Eingriff.“',
          answer: false,
          explanation: 'Falsch! Erstens heißt öffentliches Gut Finanzierung über Zwangsabgaben (nicht zwingend Eigenproduktion). Zweitens gilt nach Ruddies immer die Beweislast wegen möglicher Staatsversagen (Kosten-Nutzen-Analyse).'
        },
        {
          id: 'wp-1-q3',
          type: 'mc',
          question: 'Welche Voraussetzungen braucht das Coase-Theorem für eine private Lösung externer Effekte ohne Staat?',
          options: [
            'Hohe Pigou-Steuer und staatliche Preisbindung',
            'Klar definierte Eigentumsrechte und geringe/keine Transaktionskosten',
            'Viele Beteiligte und zwingend ein Verbot',
            'Staatliche Subventionierung der Geschädigten'
          ],
          answer: 1,
          explanation: 'Nach Coase führt private Verhandlung unabhängig von der Rechteverteilung zu E*, sofern Eigentumsrechte klar durchsetzbar sind und Transaktionskosten vernachlässigbar bleiben (scheitert z. B. beim Klimawandel).'
        },
        {
          id: 'wp-1-q4',
          type: 'case',
          question: 'Ruddies-Stil: „Weil Flugreisen CO₂ verursachen, versagt der Markt. Deshalb sollte der Staat Inlandsflüge sofort verbieten.“ Bewerte kurz nach dem 5-Schritt-Schema.',
          promptHint: 'Denke an: Urteil → Externer Effekt (SGK > GK) → Verbote vs. Pigou/Zertifikate → Aber (Staatsversagen/KNA) → Fazit.',
          rubric: [
            'Differenziertes Urteil („nur teilweise Recht“ – Problem real, pauschales Verbot aber nicht automatisch optimal)',
            'Modell: Negativer externer Effekt (SGK = GK + EGK, x_M > x*, p_M < p*)',
            'Marktbasierte Alternativen genannt (Pigou-Steuer / Zertifikate bieten Anreiz zur Vermeidung statt starrem Verbot)',
            'Aber/Einschränkung: Staatsversagen, Höhe der EGK unbekannt, Kosten-Nutzen-Analyse nötig'
          ],
          modelAnswer: 'Der Kommentator hat nur teilweise Recht. CO₂-Emissionen sind ein negativer externer Effekt (SGK > GK → zu viele Flüge, zu niedriger Preis). Marktbasierte Instrumente wie Pigou-Steuer oder Zertifikate sind jedoch effizienter als ein Verbot, weil sie Vermeidungsanreize setzen. Aber: Auch staatliche Eingriffe bergen Staatsversagen (Informationsmängel, Ausweichreaktionen) – eine Kosten-Nutzen-Analyse ist nötig.'
        },
        {
          id: 'wp-1-q5',
          type: 'mc',
          question: 'Welche Kombination von Eigenschaften kennzeichnet ein klassisches Allmendegut (z. B. offene Fischgründe in internationalen Gewässern)?',
          options: [
            'Nicht rivalisierend und ausschließbar (wie Pay-TV)',
            'Rivalisierend im Konsum, aber nicht ausschließbar → Gefahr der Übernutzung!',
            'Weder rivalisierend noch ausschließbar (wie Landesverteidigung)',
            'Rivalisierend und problemlos ausschließbar (wie ein Brot)'
          ],
          answer: 1,
          explanation: 'Allmendegüter sind rivalisierend (ein gefangener Fisch fehlt dem anderen), aber nicht ausschließbar → Tragik der Allmende (Übernutzung). Klubgüter = nicht rival + ausschließbar; Öffentliche Güter = nicht rival + nicht ausschließbar.'
        },
        {
          id: 'wp-1-q6',
          type: 'mc',
          question: 'Was unterscheidet Adverse Selektion von Moral Hazard bei asymmetrischer Information?',
          options: [
            'Adverse Selektion tritt VOR Vertragsabschluss auf (Hidden Characteristics, z. B. „Market for Lemons“); Moral Hazard NACH Vertragsabschluss (Hidden Action, z. B. riskanteres Verhalten mit Vollkasko)',
            'Adverse Selektion tritt nur bei Monopolen auf; Moral Hazard nur bei öffentlichen Gütern',
            'Moral Hazard tritt vor Vertragsabschluss auf; Adverse Selektion danach',
            'Beide Begriffe bedeuten identisch das Trittbrettfahrerproblem'
          ],
          answer: 0,
          explanation: 'Klausur-Standard: Adverse Selektion = ex ante (vor Vertrag, Qualitätsunsicherheit → gute Risiken wandern ab). Moral Hazard = ex post (nach Vertrag, verändertes Risikoverhalten).'
        },
        {
          id: 'wp-1-q7',
          type: 'tf',
          question: 'Aussage: „Bei einem positiven externen Konsumeffekt (z. B. Schutzimpfung) produziert der freie Markt eine zu hohe Menge zum zu hohen Preis.“',
          answer: false,
          explanation: 'Falsch! Beim positiven externen Effekt liegt der soziale Grenznutzen ÜBER dem privaten Grenznutzen → der freie Markt produziert ZU WENIG (x_M < x*)! Korrektur erfolgt über eine Pigou-Subvention statt Steuer.'
        }
      ]
    },
    {
      id: 'wp-2',
      title: 'Magisches Viereck, Inflation & Phillips-Kurve',
      subtitle: 'Warum mehr Inflation langfristig KEINE Jobs schafft (A → B → C)',
      duration: '9 Min',
      xp: 65,
      profPdf: { path: '04_Wirtschaftspolitik/01_Vorlesung/1 - Aufgaben der Wirtschaftspolitik.pdf', page: 51, label: 'Prof-Folien Kap. 1 (ab S. 51)' },
      originalVideo: { subjectKey: 'wp', startSec: 403, label: 'Kapitel-Video S. 3 (06:43)' },
      diagramId: 'phillips',
      scenes: [
        {
          badge: '§ 1 StWG (1967)',
          title: 'Das Magische Viereck & Inflation',
          bullets: [
            '4 Ziele: Preisstabilität · hohe Beschäftigung · Wachstum · außenw. Gleichgewicht',
            'Verlierer von Inflation: Arbeitnehmer (Lohn-Lag), Rentner (Transfer-Lag), Gläubiger, Steuerzahler (kalte Progression)',
            'Gewinner: Schuldner & Staat'
          ],
          highlight: 'Realwert-Formel: Nominalwert ÷ (1 + π)^t',
          caption: '„Magisch“, weil nicht alle vier Ziele gleichzeitig voll erreichbar sind.'
        },
        {
          badge: 'Diagramm-Pflicht!',
          title: 'Phillips-Kurve: Von A über B nach C',
          bullets: [
            'Kurzfristig (A → B): Bewegung AUF der Kurve – überraschende Inflation senkt Reallohn → AL sinkt',
            'Anpassung (B → C): Arbeitnehmer fordern Ausgleich → Reallohn steigt zurück → Kurve VERSCHIEBT sich nach oben',
            'Langfristig: Senkrechte PK bei natürlicher Arbeitslosenquote!'
          ],
          highlight: 'Bei rationalen Erwartungen fällt AL nicht einmal kurzfristig!',
          caption: 'A → B ist Bewegung auf der Kurve, B → C ist Verschiebung nach oben!'
        },
        {
          badge: 'Arbeitsmarkt & KI',
          title: 'Quoten & KI-Effekte (Acemoglu/Restrepo)',
          bullets: [
            'Höchste registrierte Quote: AL^reg / (E^a + AL^reg) (kleinster Nenner!)',
            '3 KI-Effekte: Verdrängung · Produktivität · Wiedereinsetzung (neue Aufgaben)',
            'Befund: 22–25-Jährige in exponierten Berufen −19 %, nur 27 % der KI-Betriebe schulen'
          ],
          highlight: 'Langfristig: Zielharmonie statt Zielkonflikt (Preisstabilität hilft dem Arbeitsmarkt)',
          caption: 'Stagflation = Inflation und Arbeitslosigkeit steigen gleichzeitig.'
        }
      ],
      summary: {
        tldr: 'Inflation verteilt um (weg von Gläubigern/Arbeitnehmern/Rentnern hin zu Schuldnern/Staat). Die Phillips-Kurve bietet nur kurzfristig durch Überraschung einen Trade-off (A→B); langfristig verschiebt sie sich nach oben (B→C) und steht senkrecht.',
        merke: 'Drei Schritte der Phillips-Kurve: 1) Unerwartet sinkender Reallohn schafft kurz Jobs. 2) Niemand irrt dauerhaft in die gleiche Richtung. 3) Danach gleiche AL, aber höhere Inflation.',
        trap: 'A → B ist eine Bewegung AUF der kurzfristigen PK; B → C ist eine VERSCHIEBUNG der PK nach oben! Nicht verwechseln!',
        formula: 'Realwert = Nominal / (1 + π)^n   |   AL-Quote (abh.) = AL^reg / (E^a + AL^reg)',
        example: '1.000 € zu 5 % linear über 10 Jahre = 1.500 € nominal. Bei 7 % Inflation: 1.500 / 1,07^10 = 762,52 € real (Verlust ~237 €)!'
      },
      exercises: [
        {
          id: 'wp-2-q1',
          type: 'calc',
          question: 'Du legst 1.000 € zu 5 % einfachen (linearen) Zinsen für 10 Jahre an. Die Inflation liegt bei 7 % p. a. Wie hoch ist der reale Endwert in Euro? (Auf volle Euro runden)',
          unit: '€',
          answer: 763,
          tolerance: 2,
          hint: 'Erst Nominalwert = 1.000 · (1 + 10 · 0,05), dann durch 1,07^10 teilen.',
          steps: [
            'Nominalwert nach 10 Jahren: 1.000 × (1 + 10 × 0,05) = 1.500 €',
            'Inflationsfaktor: 1,07^10 ≈ 1,96715',
            'Realwert: 1.500 / 1,96715 = 762,52 € (≈ 763 €) → Gläubiger verliert ~237 € real!'
          ]
        },
        {
          id: 'wp-2-q2',
          type: 'mc',
          question: 'Was beschreibt der Übergang von Punkt B zu Punkt C in der modifizierten Phillips-Kurve?',
          options: [
            'Eine Bewegung entlang der ursprünglichen Phillips-Kurve nach links oben',
            'Eine Verschiebung der kurzfristigen Phillips-Kurve nach oben durch angepasste Inflationserwartungen',
            'Eine dauerhafte Senkung der natürlichen Arbeitslosenquote',
            'Einen Rückgang der Nominallöhne durch Produktivitätsgewinne'
          ],
          answer: 1,
          explanation: 'A → B ist die Bewegung AUF der Kurve (Überraschungsinflation). Sobald Arbeitnehmer höhere Löhne fordern, verschiebt sich die kurzfristige PK nach oben (B → C) zurück auf die natürliche AL-Quote.'
        },
        {
          id: 'wp-2-q3',
          type: 'mc',
          question: 'Welche registrierte Arbeitslosenquote ist rechnerisch immer am höchsten?',
          options: [
            'AL^reg / (E^a + E^s + AL^reg + AL^SR)',
            'AL^reg / (E^a + E^s + AL^reg)',
            'AL^reg / (E^a + AL^reg) (bezogen auf abhängige Erwerbspersonen)',
            'Alle drei liefern denselben Prozentwert'
          ],
          answer: 2,
          explanation: 'Weil die Selbstständigen (E^s) und stille Reserve (AL^SR) im Nenner fehlen, ist der Nenner am kleinsten → Quote am höchsten.'
        },
        {
          id: 'wp-2-q4',
          type: 'tf',
          question: 'Aussage: „Bei rationalen Erwartungen kann die Politik die Arbeitslosigkeit durch wiederholte expansive Programme kurzfristig zuverlässig senken.“',
          answer: false,
          explanation: 'Falsch! Bei rationalen Erwartungen antizipieren die Akteure das Programm sofort in den Lohnforderungen – dann sinkt die Arbeitslosigkeit nicht einmal kurzfristig.'
        },
        {
          id: 'wp-2-q5',
          type: 'mc',
          question: 'Wer gehört zu den typischen GEWINNERN einer unerwartet hohen Inflation?',
          options: [
            'Gläubiger mit langfristig festverzinslichen Krediten',
            'Rentner (Transfer-Lag) und Arbeitnehmer mit starren Tarifverträgen (Lohn-Lag)',
            'Schuldner (inkl. hochverschuldeter Staat), weil der Realwert nominaler Schulden schrumpft',
            'Steuerzahler bei progressivem Einkommensteuertarif (kalte Progression)'
          ],
          answer: 2,
          explanation: 'Unerwartete Inflation entwertet nominale Schulden → Schuldner & Staat (zusätzlich über kalte Progression!) gewinnen, während Gläubiger, Sparer, Arbeitnehmer und Rentner real verlieren.'
        },
        {
          id: 'wp-2-q6',
          type: 'mc',
          question: 'Welche drei Effekte von KI auf den Arbeitsmarkt unterscheiden Acemoglu & Restrepo in Prof. Ruddies’ Vorlesung?',
          options: [
            'Verdrängungseffekt (Displacement), Produktivitätseffekt und Wiedereinsetzungseffekt (Reinstatement / neue Aufgaben)',
            'Einkommenseffekt, Substitutionseffekt und Vermögenseffekt',
            'Lohn-Lag, Transfer-Lag und Wirkungs-Lag',
            'Crowding Out, Haavelmo-Effekt und Pigou-Effekt'
          ],
          answer: 0,
          explanation: 'Acemoglu & Restrepo: Verdrängung (Aufgaben automatisiert) vs. Produktivität (höhere Nachfrage) vs. Wiedereinsetzung (neue menschliche Aufgaben entstehen — entscheidend für langfristige Beschäftigung!).'
        },
        {
          id: 'wp-2-q7',
          type: 'case',
          question: 'Ruddies-Stil: „Die EZB sollte dauerhaft 5 % Inflation zulassen, damit die Arbeitslosigkeit nachhaltig niedrig bleibt.“ Bewerte graphisch & verbal nach dem 5-Schritt-Schema.',
          promptHint: 'Urteil (nur kurzfristig!) → Modifizierte Phillips-Kurve A → B (Bewegung AUF Kurve) → B → C (Verschiebung NACH OBEN) → Aber (rationale Erwartungen) → Fazit.',
          rubric: [
            'Urteil: Aussage stimmt allenfalls sehr kurzfristig, langfristig FALSCH',
            'Kurzfristig (A → B): Überraschungsinflation senkt Reallohn w/p → Beschäftigung steigt auf kurzfristiger PK',
            'Langfristig (B → C): Lohnanpassung verschiebt PK nach oben → Rückkehr zur natürlichen AL-Quote u* bei höherer Inflation',
            'Einschränkung: Bei rationalen Erwartungen entfällt sogar der kurzfristige Effekt (direkt A → C)'
          ],
          modelAnswer: 'Die Aussage ist langfristig falsch und gilt allenfalls sehr kurzfristig. In der modifizierten Phillips-Kurve senkt überraschende Inflation zunächst den Reallohn (Bewegung A → B auf der kurzfristigen PK), wodurch die Arbeitslosigkeit kurz sinkt. Da Arbeitnehmer ihre Inflationserwartungen jedoch anpassen und höhere Nominallöhne durchsetzen, verschiebt sich die PK nach oben (B → C): Langfristig kehrt die Arbeitslosigkeit zu u* zurück, nur die Inflation bleibt dauerhaft höher. Bei rationalen Erwartungen tritt nicht einmal der kurzfristige Beschäftigungseffekt ein.'
        }
      ]
    },
    {
      id: 'wp-3',
      title: 'Keynes vs. Neoklassik & Multiplikator',
      subtitle: 'Zwei Weltbilder, das keynesianische Kreuz & Haavelmo',
      duration: '8 Min',
      xp: 60,
      profPdf: { path: '04_Wirtschaftspolitik/01_Vorlesung/2 - Stabilisierungspolitische Konzeptionen.pdf', page: 3, label: 'Prof-Folien Kap. 2 (ab S. 3)' },
      originalVideo: { subjectKey: 'wp', startSec: 956, label: 'Kapitel-Video S. 5 (15:56)' },
      scenes: [
        {
          badge: 'Kapitel 2.1–2.2',
          title: 'Neoklassik vs. Keynesianismus',
          bullets: [
            'Neoklassik: Privatsektor stabil, flexible Löhne, Say (Angebot schafft Nachfrage), Geld neutral, Ordnungspolitik',
            'Keynes: Privatsektor instabil, Löhne nach unten starr, Unterbeschäftigung möglich, antizyklische Prozesspolitik',
            'Ruddies-Fazit: Langfristig Angebot, kurzfristig verstetigende Nachfragepolitik'
          ],
          highlight: 'Neoklassik-Gewinnmax: ∂Y/∂N = w/p (Grenzprodukt = Reallohn)',
          caption: 'Zwei Paradigmen: Der Neoklassiker vertraut auf Selbstheilung, der Keynesianer auf staatliche Impulse.'
        },
        {
          badge: 'Kapitel 2.3',
          title: 'Keynesianisches Kreuz & Multiplikatoren',
          bullets: [
            'Ausgabenmultiplikator (G, I, Ca): 1 / (1 − c) → bei c = 0,8 gleich 5!',
            'Steuermultiplikator (T): −c / (1 − c) → bei c = 0,8 gleich −4',
            'Haavelmo-Theorem (ΔG = ΔT): Multiplikator = +1!'
          ],
          highlight: 'Warum wirkt G stärker als T↓? Weil G zu 100 % in Nachfrage fließt, T↓ nur zum Anteil c!',
          caption: 'Achtung: Im Einnahmen-Ausgaben-Modell ist der Zins noch exogen – deshalb gilt Haavelmo nur hier!'
        },
        {
          badge: 'Tafelbild Ruddies',
          title: 'Keynesianischer Arbeitsmarkt (S. 149)',
          bullets: [
            'Arbeitsnachfrage N^d knickt bei effektiver Güternachfrage N_0^UB senkrecht ab',
            'Frage: Hilft eine Lohnsenkung gegen Arbeitslosigkeit?',
            'Antwort bei Keynes: NEIN! Sie senkt eher Einkommen & Konsum → Senkrechte wandert weiter nach links!'
          ],
          highlight: 'Bei Neoklassik hilft Reallohnsenkung – bei Keynes hängt N an der Güternachfrage!',
          caption: 'Original-Tafelbild aus Ruddies’ Vorlesung am 11.11.!'
        }
      ],
      summary: {
        tldr: 'Neoklassik setzt auf Selbstheilung, Saysches Theorem und langfristige Angebotspolitik. Keynes erklärt Unterbeschäftigung über Nachfragemangel und zeigt im Einnahmen-Ausgaben-Modell die Multiplikatorwirkung.',
        merke: 'Bei c = 0,8: ΔY/ΔG = 5, ΔY/ΔT = −4, Haavelmo (ΔG = ΔT) = +1.',
        trap: 'Haavelmo (ΔY = ΔG) gilt NUR im Einnahmen-Ausgaben-Modell mit festem Zins – NICHT im IS-LM-Modell (dort bremst Crowding Out)!',
        formula: 'Y* = 1/(1−c) · (Ca + I + G) − c/(1−c) · T + c/(1−c) · Tr',
        example: 'C = 80 + 0,8Y, I = 100 → Y* = 180 / 0,2 = 900. Steigt I auf 200 (+100), steigt Y* um 5 × 100 = +500 auf 1.400!'
      },
      exercises: [
        {
          id: 'wp-3-q1',
          type: 'calc',
          question: 'Gegeben: C = 80 + 0,8Y, I = 100 (ohne Staat). Um wie viel steigt das Gleichgewichtseinkommen Y*, wenn die Investitionen I von 100 auf 200 steigen?',
          unit: 'ΔY',
          answer: 500,
          tolerance: 1,
          hint: 'Multiplikator = 1 / (1 − c) = 1 / 0,2 = 5.',
          steps: [
            'Konsumquote c = 0,8 → Ausgabenmultiplikator m = 1 / (1 − 0,8) = 5',
            'ΔI = 200 − 100 = 100',
            'ΔY = 5 × 100 = 500 (Y* steigt von 900 auf 1.400)'
          ]
        },
        {
          id: 'wp-3-q2',
          type: 'mc',
          question: 'Warum ist im Einnahmen-Ausgaben-Modell der Staatsausgabenmultiplikator betragsmäßig größer als der Steuermultiplikator?',
          options: [
            'Weil Steuern die Zentralbankgeldmenge verringern',
            'Weil Staatsausgaben G in der ersten Runde zu 100 % nachfragewirksam sind, eine Steuersenkung aber teilweise (Anteil 1−c) gespart wird',
            'Weil der Zins bei Steuersenkungen stärker steigt',
            'Er ist nicht größer – beide sind gleich groß'
          ],
          answer: 1,
          explanation: 'G geht direkt voll in Y^d ein (Faktor 1/(1−c)), während ΔT zunächst nur das verfügbare Einkommen erhöht und über die Konsumquote c wirkt (−c/(1−c)).'
        },
        {
          id: 'wp-3-q3',
          type: 'tf',
          question: 'Aussage: „Im keynesianischen Arbeitsmarkt (S. 149) lässt sich unfreiwillige Arbeitslosigkeit zuverlässig durch eine Senkung der Nominallöhne beseitigen.“',
          answer: false,
          explanation: 'Falsch! Im keynesianischen Arbeitsmarkt knickt N^d bei der effektiven Güternachfrage senkrecht ab. Sinkende Löhne senken tendenziell Konsum und Nachfrage noch weiter.'
        },
        {
          id: 'wp-3-q4',
          type: 'mc',
          question: 'Was besagt das Haavelmo-Theorem im Einnahmen-Ausgaben-Modell?',
          options: [
            'Kreditfinanzierte Staatsausgaben haben einen Multiplikator von 0',
            'Steuerfinanzierte Staatsausgaben (ΔG = ΔT) erhöhen das BIP dennoch um genau ΔG (Multiplikator = 1)',
            'Steuersenkungen wirken immer stärker als Staatsausgaben',
            'Es gilt nur bei vollständiger Liquiditätsfalle'
          ],
          answer: 1,
          explanation: '1/(1−c) + (−c/(1−c)) = (1−c)/(1−c) = 1. Achtung: Im IS-LM-Modell gilt es wegen steigender Zinsen (Crowding Out) nicht mehr!'
        },
        {
          id: 'wp-3-q5',
          type: 'calc',
          question: 'Gegeben: Konsumquote c = 0,75. Der Staat erhöht die Pauschalsteuern T um ΔT = +40 Mrd. € (bei konstantem G). Um wie viel Mrd. € verändert sich Y* im Einnahmen-Ausgaben-Modell? (Vorzeichen beachten!)',
          unit: 'Mrd. €',
          answer: -120,
          tolerance: 1,
          hint: 'Steuermultiplikator = −c / (1 − c) = −0,75 / 0,25 = −3.',
          steps: [
            'Steuermultiplikator: ΔY / ΔT = −c / (1 − c) = −0,75 / 0,25 = −3',
            'ΔY = −3 × (+40 Mrd. €) = −120 Mrd. €'
          ]
        },
        {
          id: 'wp-3-q6',
          type: 'mc',
          question: 'Welche Kombination beschreibt das NEOKLASSISCHE Paradigma (Kap. 2.1) korrekt?',
          options: [
            'Privatsektor instabil · starre Löhne · antizyklische Prozesspolitik',
            'Privatsektor stabil · flexible Preise/Löhne · Saysches Theorem · Neutralität des Geldes · Ordnungspolitik',
            'Dauerhafte Unterbeschäftigung im Gleichgewicht · Staatsausgaben als Hauptmotor',
            'Zins ausschließlich durch Spekulationskasse bestimmt'
          ],
          answer: 1,
          explanation: 'Neoklassik: Selbstheilungskräfte des Marktes, Say („Angebot schafft sich seine Nachfrage“), flexible Reallöhne (∂Y/∂N = w/p), langfristig neutrales Geld, Fokus auf Ordnungspolitik.'
        },
        {
          id: 'wp-3-q7',
          type: 'tf',
          question: 'Aussage: „Das Haavelmo-Theorem (ΔY = ΔG bei ΔG = ΔT) gilt uneingeschränkt auch im IS-LM-Modell mit normal steigender LM-Kurve.“',
          answer: false,
          explanation: 'Falsch! Das Haavelmo-Theorem gilt NUR im Einnahmen-Ausgaben-Modell (fixer Zins). Im IS-LM-Modell lässt ΔY > 0 die Geldnachfrage und den Zins i steigen → teilweises Crowding Out drückt den Multiplikator unter 1!'
        }
      ]
    },
    {
      id: 'wp-4',
      title: 'IS-LM, Crowding Out & Die zwei Fallen',
      subtitle: 'Der wichtigste Diagramm-Motor im gesamten Fach',
      duration: '10 Min',
      xp: 75,
      profPdf: { path: '04_Wirtschaftspolitik/01_Vorlesung/2 - Stabilisierungspolitische Konzeptionen.pdf', page: 30, label: 'Prof-Folien Kap. 2 (IS-LM)' },
      originalVideo: { subjectKey: 'wp', startSec: 1337, label: 'Kapitel-Video S. 6 (22:17)' },
      diagramId: 'islm',
      scenes: [
        {
          badge: 'Güter + Geld',
          title: 'IS fällt, LM steigt',
          bullets: [
            'IS (Gütermarkt, I = S) fällt: Höherer Zins i → weniger Investitionen I → niedrigeres Y',
            'LM (Geldmarkt, L = M/p) steigt: Höheres Y → mehr Transaktionskasse → höheres i',
            'Fiskalpolitik (G, T) verschiebt IS · Geldpolitik (M) verschiebt LM'
          ],
          highlight: 'Preisänderung verschiebt LM (über M/p), NICHT IS!',
          caption: 'Probiere gleich im interaktiven IS-LM-Simulator alle Politik-Hebel selbst aus!'
        },
        {
          badge: 'Wirkungsketten',
          title: 'Fiskal vs. Geld im IS-LM',
          bullets: [
            'Fiskal expansiv (G↑): IS rechts → Y↑ → L↑ → i↑ → I↓ (teilweises Crowding Out!)',
            'Geld expansiv (M↑): LM rechts → Geldangebotsüberschuss → i↓ → I↑ → Y↑',
            'Merke: Fiskalpolitik erhöht i, Geldpolitik senkt i!'
          ],
          highlight: 'Vollständiges Crowding Out: LM senkrecht ODER IS waagerecht!',
          caption: 'Wegen des Zinsanstiegs ist der Fiskaleffekt im IS-LM kleiner als im keynesianischen Kreuz.'
        },
        {
          badge: 'Klausur-Liebling!',
          title: 'Liquiditätsfalle & Investitionsfalle',
          bullets: [
            'Liquiditätsfalle (LM waagerecht, Japan nach 1990): Geld landet in Spekulationskasse, i sinkt nicht',
            'Investitionsfalle (IS senkrecht): i sinkt zwar, aber I reagiert nicht (Pessimismus)',
            'Beide Fallen: Geldpolitik wirkungslos, Fiskalpolitik 100 % wirksam ohne Crowding Out!'
          ],
          highlight: 'Ruddies’ Schlüsselwort: „Die Wirkungskette ist durchbrochen.“',
          caption: 'In der Klausur unbedingt klar trennen: Liquiditätsfalle = Geldmarkt (LM), Investitionsfalle = Gütermarkt (IS).'
        }
      ],
      summary: {
        tldr: 'IS-LM verbindet Güter- und Geldmarkt bei fixem Preisniveau. Fiskalpolitik (IS rechts) erhöht Y und i (Crowding Out); Geldpolitik (LM rechts) erhöht Y und senkt i. In Liquiditäts- und Investitionsfalle versagt Geldpolitik, während Fiskalpolitik voll wirkt.',
        merke: 'Fiskal = IS (i ↑) · Geld = LM (i ↓). Beide Fallen (LM waagerecht / IS senkrecht): Geldpolitik wirkungslos, Fiskalpolitik ohne Crowding Out.',
        trap: 'Liquiditätsfalle (Geldnachfrage, LM flach) nicht mit Investitionsfalle (Investitionen, IS steil) verwechseln!',
        formula: 'IS: Y = C(Y−T) + I(i) + G   |   LM: M/p = L(Y, i)',
        example: 'Folienrechnung S. 177: IS: Y = 4.000 − 8.000i, LM: Y = 2.850 + 15.000i → Gleichgewicht bei i* = 5 % (0,05) und Y* = 3.600!'
      },
      exercises: [
        {
          id: 'wp-4-q1',
          type: 'mc',
          question: 'Welche Kombination entsteht bei expansiver Fiskalpolitik (G ↑) im normalen IS-LM-Modell?',
          options: [
            'IS nach rechts → Y steigt, i steigt, private Investitionen I sinken teilweise (Crowding Out)',
            'LM nach rechts → Y steigt, i sinkt, private Investitionen I steigen',
            'IS nach links → Y sinkt, i sinkt',
            'IS nach rechts → Y steigt, i sinkt, kein Crowding Out'
          ],
          answer: 0,
          explanation: 'Wirkungskette: G ↑ → Y ↑ → Transaktionskasse L ↑ → i ↑ → I ↓ (teilweises Crowding Out).'
        },
        {
          id: 'wp-4-q2',
          type: 'mc',
          question: 'In welcher Situation ist Geldpolitik wirkungslos, weil der Zins zwar sinkt, die Unternehmen aber trotzdem nicht mehr investieren?',
          options: [
            'Liquiditätsfalle (LM waagerecht)',
            'Investitionsfalle (IS senkrecht)',
            'Klassischer Bereich (LM senkrecht)',
            'Haavelmo-Fall'
          ],
          answer: 1,
          explanation: 'In der Investitionsfalle sind Investitionen völlig zinsunelastisch (IS senkrecht). LM rechts senkt zwar i, aber I und Y bleiben unverändert.'
        },
        {
          id: 'wp-4-q3',
          type: 'calc',
          question: 'Folienrechnung S. 177: IS lautet Y = 4.000 − 8.000i und LM lautet Y = 2.850 + 15.000i. Wie hoch ist das Gleichgewichtseinkommen Y*?',
          unit: 'Y*',
          answer: 3600,
          tolerance: 2,
          hint: 'Setze IS = LM, löse nach i auf (ergibt 0,05 = 5 %), setze in IS ein.',
          steps: [
            '4.000 − 8.000i = 2.850 + 15.000i',
            '1.150 = 23.000i → i* = 0,05 (5 %)',
            'Y* = 4.000 − 8.000 × 0,05 = 4.000 − 400 = 3.600'
          ]
        },
        {
          id: 'wp-4-q4',
          type: 'tf',
          question: 'Aussage: „Bei einem Rückgang des Preisniveaus p verschiebt sich im IS-LM-Modell die IS-Kurve nach rechts.“',
          answer: false,
          explanation: 'Falsch! Ein niedrigeres Preisniveau p erhöht die reale Geldmenge M/p und verschiebt daher die LM-Kurve nach rechts (nicht die IS-Kurve!).'
        },
        {
          id: 'wp-4-q5',
          type: 'mc',
          question: 'Wann kommt es im IS-LM-Modell zu VOLLSTÄNDIGEM Crowding Out (expansive Fiskalpolitik steigert Y um genau 0)?',
          options: [
            'Wenn die LM-Kurve waagerecht verläuft (Liquiditätsfalle)',
            'Wenn die LM-Kurve senkrecht verläuft (klassischer Bereich) ODER die IS-Kurve waagerecht ist',
            'Wenn die IS-Kurve senkrecht verläuft (Investitionsfalle)',
            'Immer sobald die Konsumquote c unter 0,5 liegt'
          ],
          answer: 1,
          explanation: 'Bei senkrechter LM (keine zinselastische Spekulationskasse) steigt i nach IS-Rechtsverschiebung so stark, bis private Investitionen I exakt um ΔG verdrängt sind → ΔY = 0!'
        },
        {
          id: 'wp-4-q6',
          type: 'mc',
          question: 'Welcher Politik-Mix (Kombination aus Fiskal- und Geldpolitik) kann das BIP Y steigern, OHNE dass der Zinssatz i steigt (also ohne Crowding Out)?',
          options: [
            'Expansive Fiskalpolitik (IS rechts) kombiniert mit akkommodierender expansiver Geldpolitik (LM rechts)',
            'Restriktive Fiskalpolitik (IS links) kombiniert mit restriktiver Geldpolitik (LM links)',
            'Alleinige Steuererhöhung (IS links)',
            'Alleinige Leitzinserhöhung (LM links)'
          ],
          answer: 0,
          explanation: 'IS nach rechts treibt i hoch, LM nach rechts drückt i herunter → bei abgestimmtem Policy Mix steigt Y kräftig bei konstantem Zins i (0 Crowding Out)!'
        },
        {
          id: 'wp-4-q7',
          type: 'case',
          question: 'Ruddies-Stil: „In einer tiefen Rezession mit Nullzinsen sollte allein die Zentralbank die Konjunktur ankurbeln, der Staat darf nichts tun.“ Bewerte im IS-LM-Modell.',
          promptHint: 'Nenne beide Fallen (Liquiditätsfalle LM waagerecht + Investitionsfalle IS senkrecht), durchbrochene Wirkungskette & volle Fiskalwirkung ohne Crowding Out.',
          rubric: [
            'Urteil: Aussage ist in der Nullzins-/Depressionslage FALSCH (Geldpolitik allein stößt an Grenzen)',
            'Liquiditätsfalle (LM waagerecht): Zusätzliches Geld versickert in der Spekulationskasse → i sinkt nicht weiter',
            'Investitionsfalle (IS senkrecht): Selbst niedrigere Zinsen beleben I bei extremem Pessimismus nicht',
            'Schluss: In beiden Fallen ist die geldpolitische Wirkungskette durchbrochen, während expansive Fiskalpolitik (IS rechts) ohne Crowding Out voll wirkt'
          ],
          modelAnswer: 'Die Aussage ist in einer tiefen Rezession mit Nullzinsen falsch. Im IS-LM-Modell drohen hier die Liquiditätsfalle (LM waagerecht: zusätzliches Geld versickert in der Spekulationskasse, i fällt nicht weiter) und die Investitionsfalle (IS senkrecht: Unternehmen investieren trotz billiger Kredite aus Pessimismus nicht). In beiden Fällen ist die geldpolitische Wirkungskette durchbrochen. Gerade dann wirkt expansive Fiskalpolitik (IS nach rechts) maximal und ohne Crowding Out — allerdings unter Beachtung von Time-Lags und Schuldenregeln.'
        }
      ]
    },
    {
      id: 'wp-5',
      title: 'AS-AD: Neoklassische Synthese (Kurz vs. Lang)',
      subtitle: 'Warum expansive Politik langfristig nur die Preise treibt',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '04_Wirtschaftspolitik/01_Vorlesung/2 - Stabilisierungspolitische Konzeptionen.pdf', page: 80, label: 'Prof-Folien Kap. 2 (AS-AD)' },
      originalVideo: { subjectKey: 'wp', startSec: 1760, label: 'Kapitel-Video S. 7 (29:20)' },
      diagramId: 'asad',
      scenes: [
        {
          badge: 'Die Synthese',
          title: 'AD (Keynes) trifft AS (Neoklassik)',
          bullets: [
            'AD fällt: p ↓ → M/p ↑ → LM rechts → i ↓ → I ↑ → Y ↑',
            'AS steigt kurzfristig (w̄ starr): p ↑ → Reallohn w̄/p ↓ → N ↑ → Y ↑',
            'AS langfristig senkrecht bei Y* (alle Preise & Löhne flexibel!)'
          ],
          highlight: 'AD & AS sind KEINE Mikrokurven – Achsen sind Preisniveau p und BIP Y!',
          caption: 'Die senkrechte langfristige AS entspricht exakt der senkrechten langfristigen Phillips-Kurve!'
        },
        {
          badge: 'Kurzfristig vs. Langfristig',
          title: 'Expansive Fiskalpolitik im AS-AD',
          bullets: [
            'Kurzfristig: AD rechts → Y ↑, p ↑, i ↑ (M/p ↓ bremst LM etwas ab)',
            'Langfristig (AS senkrecht): Nur p ↑ → M/p ↓ → LM wandert links bis Y wieder = Y*',
            'Langfristiges Ergebnis: Vollständiges Crowding Out (Y unverändert, i ↑, p ↑)!'
          ],
          highlight: 'Kurzfristig wirkt G↑ – langfristig verdrängt es private Investitionen komplett!',
          caption: 'Genau das ist das Herzstück der Ruddies-Unterscheidung „kurzfristig vs. langfristig“.'
        },
        {
          badge: 'Neutralität des Geldes',
          title: 'Expansive Geldpolitik im AS-AD',
          bullets: [
            'Kurzfristig: LM & AD rechts → Y ↑, i ↓, p ↑',
            'Langfristig: p steigt proportional zu M → M/p kehrt zum Ausgangswert zurück',
            'Ergebnis: Y und i unverändert, nur p steigt → Geld ist langfristig neutral!'
          ],
          highlight: 'Fazit Kap 2: Kurzfristig verstetigende Nachfrage, langfristig Angebotsseite stärken!',
          caption: 'Perfekter Schlusssatz für jede Makro-Bewertung bei Ruddies.'
        }
      ],
      summary: {
        tldr: 'AS-AD hebt die Fixpreisannahme von IS-LM auf. Kurzfristig (starrer Nominallohn) steigern Geld- und Fiskalpolitik Y und p. Langfristig (senkrechte AS) führt Fiskalpolitik zu vollständigem Crowding Out und Geldpolitik nur zu Inflation (Neutralität des Geldes).',
        merke: 'Kurzfristig (w̄ starr): Fiskal → Y↑, i↑, p↑ | Geld → Y↑, i↓, p↑. Langfristig (AS senkrecht): Fiskal → Y gleich, i↑, p↑ | Geld → Y gleich, i gleich, p↑.',
        trap: 'Vollständiges Crowding Out gibt es im IS-LM nur in Extremfällen, im AS-AD aber LANGFRISTIG IMMER!',
        formula: 'AD: p ↓ → M/p ↑ → LM → i ↓ → I ↑ → Y ↑   |   AS kurz: p ↑ → w̄/p ↓ → N ↑ → Y ↑',
        example: 'Ruddies-Klausurfrage: „Ein Konjunkturprogramm auf Pump steigert den Wohlstand dauerhaft.“ → Falsch: kurzfristig Y↑, langfristig im AS-AD nur p↑, i↑ und vollständiges Crowding Out!'
      },
      exercises: [
        {
          id: 'wp-5-q1',
          type: 'mc',
          question: 'Was ist das LANGFRISTIGE Ergebnis expansiver Geldpolitik (M ↑) im AS-AD-Modell bei Vollbeschäftigung?',
          options: [
            'Y steigt dauerhaft, p bleibt konstant, i sinkt',
            'p steigt proportional zu M; Y und i bleiben unverändert (Neutralität des Geldes)',
            'Y bleibt unverändert, i steigt stark (vollständiges Crowding Out)',
            'Y sinkt, p sinkt'
          ],
          answer: 1,
          explanation: 'Durch p ↑ sinkt M/p wieder auf das Ausgangsniveau zurück → LM kehrt an den Startpunkt zurück → Y und i unverändert, nur p höher.'
        },
        {
          id: 'wp-5-q2',
          type: 'mc',
          question: 'Warum steigt die kurzfristige AS-Kurve im AS-AD-Modell von links unten nach rechts oben?',
          options: [
            'Weil bei höherem Preisniveau p und starrem Nominallohn w̄ der Reallohn w̄/p sinkt und Unternehmen mehr Arbeit nachfragen',
            'Weil höhere Preise die reale Geldmenge M/p erhöhen',
            'Weil der Staat bei Inflation mehr ausgibt',
            'Weil Haushalte bei höheren Preisen mehr konsumieren'
          ],
          answer: 0,
          explanation: 'Kurzfristig ist der Nominallohn w̄ fix. Steigt p, sinkt der Reallohn w̄/p → Arbeit wird günstiger → N ↑ → Y ↑.'
        },
        {
          id: 'wp-5-q3',
          type: 'tf',
          question: 'Aussage: „Im AS-AD-Modell führt expansive Fiskalpolitik langfristig zu einer dauerhaften Erhöhung des realen BIP über Y* hinaus.“',
          answer: false,
          explanation: 'Falsch! Langfristig steht AS senkrecht bei Y*. Steigende Preise lassen M/p schrumpfen, der Zins steigt, bis private Investitionen exakt um ΔG verdrängt werden (vollständiges Crowding Out).'
        },
        {
          id: 'wp-5-q4',
          type: 'mc',
          question: 'Welche Wirkungskette erklärt den FALLENDEN Verlauf der aggregierten Nachfragekurve AD im p-Y-Diagramm?',
          options: [
            'p ↓ → reale Geldmenge M/p ↑ → LM nach rechts → Zins i ↓ → Investitionen I ↑ → BIP Y ↑',
            'p ↓ → Reallohn w/p steigt → Arbeitsnachfrage steigt → Y ↑',
            'p ↓ → Staatsausgaben G steigen automatisch → IS nach rechts',
            'p ↓ → Haushalte kaufen weniger Güter (Giffen-Paradoxon)'
          ],
          answer: 0,
          explanation: 'Wichtig bei Ruddies: AD ist KEINE Mikro-Nachfragekurve! Sie entsteht aus dem IS-LM-Gleichgewicht über den Realkasseneffekt (p ↓ → M/p ↑ → LM rechts → i ↓ → I ↑ → Y ↑).'
        },
        {
          id: 'wp-5-q5',
          type: 'mc',
          question: 'Ein negativer Angebotsschock (z. B. drastisch steigende Energiepreise) trifft die Volkswirtschaft. Wie verschiebt sich die kurzfristige AS-Kurve und was passiert mit Y und p?',
          options: [
            'AS nach links/oben → Y sinkt und p steigt gleichzeitig (Stagflation!)',
            'AS nach rechts/unten → Y steigt und p sinkt',
            'AD nach rechts → Y steigt und p steigt',
            'Weder AS noch AD bewegen sich'
          ],
          answer: 0,
          explanation: 'Höhere Produktionskosten verschieben AS nach links/oben → sinkendes BIP (Rezession) bei gleichzeitig steigendem Preisniveau (Inflation) = klassisches Stagflations-Dilemma!'
        },
        {
          id: 'wp-5-q6',
          type: 'case',
          question: 'Ruddies-Stil: „Vergleiche die kurz- und langfristige Wirkung einer expansiven Fiskalpolitik (G ↑) mit einer expansiven Geldpolitik (M ↑) im AS-AD-Modell.“',
          promptHint: 'Trenne sauber: kurzfristig (w̄ starr, AS steigend) vs. langfristig (AS senkrecht bei Y*): Crowding Out bei Fiskal vs. Geldneutralität bei Geld.',
          rubric: [
            'Kurzfristig (AS steigend): Beide verschieben AD nach rechts → Y ↑ und p ↑ (Fiskal: i ↑; Geld: i ↓)',
            'Langfristig Fiskal (AS senkrecht): Nur p ↑ → M/p ↓ → LM links → i ↑ bis Y = Y* (vollständiges Crowding Out!)',
            'Langfristig Geld (AS senkrecht): p steigt proportional zu M → M/p kehrt zurück → Y und i unverändert (Neutralität des Geldes!)',
            'Fazit: Nachhaltiges Wachstum über Y* hinaus erfordert Angebotspolitik (AS nach rechts)'
          ],
          modelAnswer: 'Kurzfristig (bei starrem Nominallohn w̄ und steigender AS) verschieben beide Maßnahmen die AD nach rechts, sodass Y und p steigen (Fiskalpolitik treibt i hoch, Geldpolitik senkt i). Langfristig steht AS senkrecht bei Y*: Expansive Fiskalpolitik führt dann zu p ↑, sinkendem M/p und steigendem i, bis private Investitionen vollständig verdrängt sind (vollständiges Crowding Out, Y unverändert). Expansive Geldpolitik erhöht langfristig lediglich p proportional zu M, sodass M/p, i und Y unverändert bleiben (Neutralität des Geldes). Dauerhaftes Wachstum erfordert daher Angebotspolitik (AS nach rechts).'
        }
      ]
    },
    {
      id: 'wp-6',
      title: 'Fiskalregeln, Laffer/Lorenz, EZB & Altklausur-Stil',
      subtitle: 'SWP (3 %/60 %), Schuldenbremse 2025, Laffer, Lorenz/Gini, EZB & Altklausur Ruddies',
      duration: '12 Min',
      xp: 85,
      profPdf: { path: '04_Wirtschaftspolitik/01_Vorlesung/3 - Instrumente der Wirtschaftspolitik.pdf', page: 1, label: 'Prof-Folien Kap. 3 (Instrumente)' },
      originalVideo: { subjectKey: 'wp', startSec: 2017, label: 'Kapitel-Video S. 8 (33:37)' },
      scenes: [
        {
          badge: 'Kapitel 3.1',
          title: 'Fiskalpolitik, Time-Lags, SWP & Schuldenbremse',
          bullets: [
            '3 Time-Lags: Erkennungs-, Handlungs- (nicht Entscheidungs-!), Wirkungs-Lag → Gefahr prozyklischer Wirkung; automatische Stabilisatoren (Steuerprogression, ALG) wirken sofort ohne Beschluss',
            'StWG 1967 (§ 1) & Art. 109 Abs. 2 GG: Magisches Viereck (Preisstabilität, Beschäftigung, außenw. Gleichgewicht, Wachstum); Kritik: Nachhaltigkeit/Umwelt & Verteilung (Magisches Sechseck)',
            'Maastricht (1992) & Stabilitäts- und Wachstumspakt (SWP, 1997): ≤ 3 % Defizit & ≤ 60 % Schuldenstand des BIP (Defizitverfahren mit Sanktionen) · Sixpack (2011): 1/20-Abbau · Fiskalvertrag (2013): 0,5 % strukturell · EU-Reform 30.04.2024: 4-Jahres-Referenzpfad (streckbar auf 7 J.), 3 %/60 % bleiben!',
            'Schuldenbremse (Art. 109/115 GG): 0,35 % strukturell Bund · GG-Änderung 24./25.03.2025 (Art. 109/115/143h GG): Verteidigung > 1 % BIP frei + 500 Mrd. € Sondervermögen Infrastruktur (12 J.) + Länder erhalten 0,35 % BIP Spielraum'
          ],
          highlight: 'Ruddies: „Schulden von heute = Steuern von morgen. Aber: Staat kann ihnen entwachsen!“ (Nachhaltigkeitslücke = explizite + implizite Schulden)',
          caption: 'Dilemma der Fiskalregeln: Starre Regeln sind glaubwürdig, aber unflexibel; flexible binden niemanden.'
        },
        {
          badge: 'Steuern & Verteilung',
          title: 'Laffer-Kurve, Lorenz-Kurve & Gini-Koeffizient',
          bullets: [
            'Laffer-Kurve (Steuersatz t ↔ Steueraufkommen T): Umgekehrt U-förmig — bei t = 0 % und t = 100 % ist das Aufkommen 0 €! Jenseits des optimalen Steuersatzes t* senken weitere Steuererhöhungen das Aufkommen (Leistungsanreize ↓, Ausweichreaktionen, Schattenwirtschaft)',
            'Angebotsorientierte Fiskalpolitik (Kap. 3.1): Unternehmenssteuersenkung wirkt nach Keynes über Einkommenseffekt (I ↑ kurzfristig), nach Neoklassik über Kapazitätseffekt (Potenzial ↑)',
            'Lorenz-Kurve (Verteilungspolitik): Kumulierter Anteil der Einkommensempfänger (x-Achse) vs. kumulierter Einkommensanteil (y-Achse); 45°-Diagonale = perfekte Gleichverteilung — je stärker die Kurve durchhängt („Bauch“), desto ungleicher!',
            'Gini-Koeffizient = Fläche zwischen 45°-Linie & Lorenz-Kurve ÷ Gesamtfläche unter 45°-Linie: Gini = 0 (absolute Gleichverteilung) bis Gini = 1 (maximale Ungleichverteilung: 1 Person hat alles)! Umverteilung (Primär- → Sekundärverteilung) rückt die Lorenz-Kurve näher an die Diagonale'
          ],
          highlight: 'Merke: Gini = 0 → alle gleich · Gini = 1 → maximale Ungleichheit! Laffer rechts von t* → Steuersenkung kann Aufkommen ERHÖHEN!',
          caption: 'Steuerlast DE (Kap. 3, S. 250): Oberstes 10. Dezil trägt 48,2 % der ESt+Soli, unterstes 1. Dezil 0,0 % (43,8 % Sozialtransfers).'
        },
        {
          badge: 'Kapitel 3.2',
          title: 'Geldschöpfung & EZB-Instrumente',
          bullets: [
            'EZB steuert nur Zentralbankgeld (ZBG) – Giralgeld schaffen Banken per Kredit!',
            'Multiplikator: ΔM = 1 / (c + r·(1 − c)) · ÜR',
            'Quantitätsgleichung: M·V = P·Y bzw. p = m − y',
            'EZB-Ziel: Preisstabilität, HVPI mittelfristig 2 % symmetrisch'
          ],
          highlight: 'Korridor: Spitzenrefinanzierung (+25 BP) = Obergrenze · Einlagefazilität (−15 BP) = Untergrenze',
          caption: 'Nach 2008 gab es kaum Inflation, weil Banken Liquidität bei der EZB parkten (Multiplikator sank!).'
        },
        {
          badge: 'Kapitel 3.2 (Geldschöpfung)',
          title: 'Zentralbank-, Aktive/Passive Giralgeldschöpfung & Multiplikator',
          bullets: [
            'Zentralbankgeldschöpfung: Nur die EZB schafft Zentralbankgeld (ZBG = Bargeld + Bankreserven bei der EZB) durch Wertpapierkäufe & Tender-Kredite an Geschäftsbanken (GB).',
            'Passive Giralgeldschöpfung: Kunde zahlt Bargeld auf Girokonto ein → Bargeld wird Buchgeld (M1 erst unverändert, aber Bank erhält neue Überschussreserve ÜR!).',
            'Aktive Giralgeldschöpfung: GB vergibt Kredit → Bilanzverlängerung (Forderung an Kunden + Sichteinlage auf Girokonto) → echtes NEUES Buchgeld (M1 steigt!).',
            'Mindestreservepflicht (r = 1 %, seit 09/2023 unverzinst 0 %) & Bargeldquote (c) begrenzen die Schöpfung: m = 1 ÷ [c + r · (1 − c)] · ΔM = m · ÜR (S. 341: ÜR=1.500, r=25 %, c=1/3 → m=2 → ΔM=3.000 €)!'
          ],
          highlight: 'Merksatz: Höhere Bargeldquote c ODER höhere Mindestreserve r verkleinern den Geldschöpfungsmultiplikator m!',
          caption: 'Auch komplett visuell erklärt im Graphen-Masterblatt unter „Zentralbank- & Giralgeldschöpfung“!'
        },
        {
          badge: 'Kapitel 3.3',
          title: 'Tender, 4 Arten der Arbeitslosigkeit (Strukturelle AL!) & AMP',
          bullets: [
            'Geldmengenaggregate (S. 309): M1 = Bargeld + Sichteinlagen · M2 = M1 + Spar (≤3M) & Termin (≤2J) · M3 = M2 + kurzfr. Bankschuldverschreibungen',
            'Haupttender (wöchentlich, 1 Woche) vs. Basistender (monatlich, 3 Monate): Mengentender (EZB setzt Zins, Repartierung) vs. Zinstender (amerikanisch vs. holländisch)',
            '4 Arten der Arbeitslosigkeit: Friktionell (Jobwechsel) · Saisonal (Wetter) · Konjunkturell (Rezession → Makropolitik) · STRUKTURELL (Mismatch Qualifikation/Region/Branche → KEIN Konjunkturpaket, sondern Bildung, Umschulung, Mobilität!)',
            'Aktive AMP (Weiterbildung, Vermittlung) vs. Passive AMP (Lohnersatz) · Insider-Outsider-Effekt · Ordnungspolitik statt Erhaltungssubventionen („Anmaßung von Wissen“ nach Hayek)!'
          ],
          highlight: 'Klausur-Klassiker: Strukturelle Arbeitslosigkeit (Mismatch) lässt sich NICHT durch Konjunkturpakete lösen!',
          caption: 'Erhaltungssubventionen für schrumpfende Branchen schaden florierenden Branchen und erhöhen langfristig die AL.'
        },
        {
          badge: 'Altklausur Ruddies',
          title: 'Prüfungsstil (SoSe 2020) & 5-Schritt-Antwortschema',
          bullets: [
            'Original-Altklausur (Take-Home IWB SoSe 2020, 90 P.): Jede Aufgabe startet mit zugespitzter Aussage aus Zeitung, TV oder von einem Minister („Hat der Kommentator Recht?“), oft mit fiktivem Land („Absurdistan“) & Wortrichtwerten (50–275 Wörter)',
            'Pflichtanforderung: „graphisch und verbal“ bewerten — in vollständigen Sätzen und eigenen Worten! Achsen, Kurven, Verschiebungen sowie altes & neues Gleichgewicht sauber benennen',
            'Ruddies-Denkmuster: Die Antwort ist fast NIE ein glattes Ja/Nein, sondern „nur kurzfristig“, „teilweise“ oder „u. U.“ — immer kurz- vs. langfristig abwägen und Staatsversagen / Time-Lags / Fallen prüfen!',
            '5-Schritt-Schema: 1. Differenziertes Urteil → 2. Modell + Grafik → 3. Wirkungskette mit Pfeilen → 4. „Aber / u. U.“ (Langfrist, Fallen, Lags, Empirie) → 5. Fazit mit Bezug auf die Aussage'
          ],
          highlight: 'Ruddies’ Schlüsselbegriffe exakt nutzen: Handlungs-Lag · Staatsversagen · Internalisierung · Crowding Out · Zielharmonie · entwachsen · Nachhaltigkeitslücke!',
          caption: 'Auch Art. 123 AEUV (Verbot monetärer Staatsfinanzierung durch die EZB) & Zielkonflikt Preis- vs. Finanzmarktstabilität (OMT/QE/PEPP) parat haben!'
        }
      ],
      summary: {
        tldr: 'Fiskalpolitik unterliegt 3 Time-Lags und Fiskalregeln (SWP 3 %/60 %, EU-Reform 2024, Schuldenbremse 2025). Laffer-Kurve (umgekehrt U-förmig) und Lorenz-Kurve/Gini (0 = gleich, 1 = maximal ungleich) erklären Steuer- und Verteilungsfragen. Die EZB steuert 2 % Inflation symmetrisch über ZBG, Tender und Zinskorridor; bei Ruddies stets im 5-Schritt-Schema „graphisch & verbal“ antworten.',
        merke: 'SWP: 3 % Defizit / 60 % Schulden (EU-Reform 2024: 4 bzw. 7 J.) · Schuldenbremse: 0,35 % strukturell · Gini: 0 = gleich, 1 = extrem ungleich · Laffer: 0 % & 100 % → 0 € Aufkommen · Ruddies: fast nie glattes Ja/Nein!',
        trap: 'Die Zentralbank steuert NICHT M1 direkt, sondern Zentralbankgeld! Es heißt „Handlungs-Lag“, nicht „Entscheidungs-Lag“. Und Gini = 0 bedeutet GLEICHverteilung (nicht Ungleichheit)!',
        formula: 'ΔM = 1 / (c + r·(1−c)) · ÜR   |   M·V = P·Y   |   Gini = A / (A + B) ∈ [0, 1]   |   Repartierung = Zuteilung / Gesamtgebote',
        example: 'ÜR = 1.500, r = 25 %, c = 1/3 → m = 2 → ΔM = 3.000! Mengentender: Gebote 30/40/70 = 140, Zuteilung 105 → 75 % Quote → 22,5 / 30 / 52,5. Lorenz: Fläche A = 0,15, A+B = 0,5 → Gini = 0,30.'
      },
      exercises: [
        {
          id: 'wp-6-q1',
          type: 'calc',
          question: 'Geldschöpfung (Folie S. 341): Überschussreserve ÜR = 1.500 €, Mindestreservesatz r = 25 % (0,25), Bargeldquote c = 1/3. Wie hoch ist die maximale Geldmengenausweitung ΔM in Euro?',
          unit: '€',
          answer: 3000,
          tolerance: 5,
          hint: 'Multiplikator = 1 / (c + r · (1 − c)) = 1 / (1/3 + 0,25 · 2/3).',
          steps: [
            'Nenner: 1/3 + 0,25 × (2/3) = 1/3 + 1/6 = 1/2 = 0,5',
            'Geldschöpfungsmultiplikator = 1 / 0,5 = 2',
            'ΔM = 2 × 1.500 € = 3.000 €'
          ]
        },
        {
          id: 'wp-6-q2',
          type: 'calc',
          question: 'Mengentender: Drei Banken bieten 30, 40 und 70 Mio. € (gesamt 140 Mio. €). Die EZB teilt 105 Mio. € zu. Wie viel Mio. € erhält die dritte Bank (Gebot 70 Mio. €)?',
          unit: 'Mio. €',
          answer: 52.5,
          tolerance: 0.2,
          hint: 'Repartierungsquote = 105 / 140 = 75 %.',
          steps: [
            'Gesamtgebote = 30 + 40 + 70 = 140 Mio. €',
            'Zuteilungsquote = 105 / 140 = 0,75 (75 %)',
            'Bank 3 erhält: 70 × 0,75 = 52,5 Mio. €'
          ]
        },
        {
          id: 'wp-6-q3',
          type: 'mc',
          question: 'Welche EZB-Fazilität bildet die UNTERGRENZE des Tagesgeldsatzes am Interbankenmarkt?',
          options: [
            'Spitzenrefinanzierungsfazilität',
            'Einlagefazilität',
            'Hauptrefinanzierungsgeschäft',
            'Mindestreserve'
          ],
          answer: 1,
          explanation: 'Keine Bank verleiht Geld am Interbankenmarkt billiger, als sie es risikolos über Nacht bei der EZB anlegen kann → Einlagefazilität = Untergrenze; Spitzenrefinanzierung = Obergrenze.'
        },
        {
          id: 'wp-6-q4',
          type: 'tf',
          question: 'Aussage: „Die deutsche Schuldenbremse verbietet dem Bund jegliche konjunkturellen Defizite in einer Rezession.“',
          answer: false,
          explanation: 'Falsch! Die 0,35 %-Grenze gilt für das STRUKTURELLE Defizit; die Konjunkturkomponente erlaubt konjunkturelle Defizite (plus Notlagenausnahme & GG-Reform vom 24.03.2025).'
        },
        {
          id: 'wp-6-q5',
          type: 'mc',
          question: 'Welche Bestandteile gehören im Eurosystem (Folie S. 309) zum engsten Geldmengenaggregat M1?',
          options: [
            'Nur Bargeldumlauf ohne Sichteinlagen',
            'Bargeldumlauf außerhalb des Bankensektors plus Sichteinlagen der Nichtbanken',
            'Bargeld, Sichteinlagen plus Termineinlagen bis 2 Jahre',
            'Nur das Zentralbankgeld (Mindestreserve + Überschussreserve)'
          ],
          answer: 1,
          explanation: 'M1 = Bargeldumlauf + Sichteinlagen der Nichtbanken. M2 ergänzt Spar- (≤3M) & Termineinlagen (≤2J); M3 ergänzt u. a. kurzfristige Bankschuldverschreibungen.'
        },
        {
          id: 'wp-6-q6',
          type: 'mc',
          question: 'Wie lauten die drei Time-Lags diskretionärer Fiskalpolitik in Prof. Ruddies’ exakter Terminologie?',
          options: [
            'Erkennungs-Lag, Handlungs-Lag (nicht Entscheidungs-Lag!) und Wirkungs-Lag',
            'Inflations-Lag, Zins-Lag und Steuer-Lag',
            'Planungs-Lag, Budget-Lag und Prüfungs-Lag',
            'Bargeld-Lag, Reserve-Lag und Tender-Lag'
          ],
          answer: 0,
          explanation: 'Exakte Klausur-Terminologie: Erkennungs-Lag, Handlungs-Lag, Wirkungs-Lag. Wegen dieser Verzögerungen besteht die Gefahr, dass Konjunkturprogramme zu spät („prozyklisch“) im Aufschwung ankommen!'
        },
        {
          id: 'wp-6-q7',
          type: 'mc',
          question: 'Warum argumentiert Prof. Ruddies gegen staatliche Erhaltungssubventionen für schrumpfende Branchen und gegen gezielte Industriepolitik?',
          options: [
            'Weil Subventionen die Zentralbankgeldmenge direkt erhöhen',
            'Wegen der „Anmaßung von Wissen“ (Hayek) — der Staat weiß nicht besser als der Markt, welche Branchen zukunftsfähig sind, und entzieht florierenden Branchen über Steuern Ressourcen',
            'Weil automatische Stabilisatoren bereits alle Strukturprobleme lösen',
            'Weil die EZB Subventionen über den Mindestreservesatz verbietet'
          ],
          answer: 1,
          explanation: 'Ordnungspolitische Kernlinie: Statt Strukturwandel durch Erhaltungssubventionen zu bremsen („Anmaßung von Wissen“), sollte der Staat Rahmenbedingungen verbessern (Bildung, Infrastruktur, flexible Arbeitsmärkte).'
        },
        {
          id: 'wp-6-q8',
          type: 'mc',
          question: 'Worin liegt der Unterschied zwischen AKTIVER und PASSIVER Giralgeldschöpfung durch Geschäftsbanken (GB)?',
          options: [
            'Beide Begriffe beschreiben den Druck von Euro-Banknoten durch die EZB',
            'Aktiv = GB vergibt einen Kredit (Bilanzverlängerung: Forderung + Sichteinlage → echtes NEUES Buchgeld, M1 steigt!); Passiv = Kunde zahlt Bargeld auf sein Konto ein (Umwandlung Bargeld → Buchgeld, M1 zunächst gleich, aber ÜR steigt)',
            'Passiv erhöht M1 sofort; Aktiv senkt die Geldmenge',
            'Geschäftsbanken können kein Giralgeld schöpfen, sondern nur die EZB'
          ],
          answer: 1,
          explanation: 'Nur die EZB schafft Zentralbankgeld (ZBG), aber Geschäftsbanken schaffen per Kreditvergabe aktiv neues Buchgeld (Giralgeld) — begrenzt durch Mindestreserve r und Bargeldquote c!'
        },
        {
          id: 'wp-6-q9',
          type: 'mc',
          question: 'Durch den Strukturwandel fehlen IT- und Pflegekräfte, während Beschäftigte aus schrumpfenden Branchen arbeitslos sind. Welche Art von Arbeitslosigkeit liegt vor und welche Maßnahme passt?',
          options: [
            'Konjunkturelle Arbeitslosigkeit → großes schuldenfinanziertes Konjunkturpaket',
            'Saisonale Arbeitslosigkeit → Abwarten bis zum Sommer',
            'Strukturelle Arbeitslosigkeit (Mismatch) → aktive Arbeitsmarktpolitik (Weiterbildung, Umschulung, Mobilität) & bessere Bildungs-/Rahmenbedingungen statt Erhaltungssubventionen',
            'Friktionelle Arbeitslosigkeit → Erhöhung des Mindestreservesatzes'
          ],
          answer: 2,
          explanation: 'Bei struktureller Arbeitslosigkeit (Mismatch zwischen Qualifikation/Region und offenen Stellen) verpuffen Konjunkturpakete in Inflation — hier helfen Bildung, Umschulung, Mobilität und flexible Arbeitsmärkte!'
        },
        {
          id: 'wp-6-q10',
          type: 'mc',
          question: 'Was beschreibt die Laffer-Kurve im Zusammenhang zwischen Steuersatz t und staatlichem Steueraufkommen T?',
          options: [
            'Je höher der Steuersatz, desto höher steigt das Steueraufkommen linear bis t = 100 %',
            'Umgekehrt U-förmiger Verlauf: Bei 0 % und 100 % ist das Aufkommen 0 €; jenseits des Maximums t* führen weitere Steuererhöhungen zu SINKENDEN Einnahmen durch Leistungsanreizverlust, Ausweichreaktionen & Schattenwirtschaft',
            'Sie misst die Einkommensungleichheit zwischen 0 und 1',
            'Sie beschreibt den kurzfristigen Zielkonflikt zwischen Inflation und Arbeitslosigkeit'
          ],
          answer: 1,
          explanation: 'Laffer-Kurve: Bei 0 % zahlt niemand, bei 100 % arbeitet legal niemand mehr → Aufkommen 0 €. Im fallenden Ast (rechts von t*) kann eine Steuersenkung das Aufkommen sogar steigern!'
        },
        {
          id: 'wp-6-q11',
          type: 'mc',
          question: 'Wie werden Lorenz-Kurve und Gini-Koeffizient (0 vs. 1) bei der Messung der Einkommensverteilung korrekt interpretiert?',
          options: [
            'Gini = 0 bedeutet maximale Ungleichheit; Gini = 1 bedeutet absolute Gleichverteilung',
            'Gini = 0 bedeutet absolute Gleichverteilung (Lorenz-Kurve liegt exakt auf der 45°-Diagonale); Gini = 1 bedeutet maximale Ungleichverteilung (eine Person besitzt das gesamte Einkommen)',
            'Die Lorenz-Kurve liegt stets OBERHALB der 45°-Diagonale',
            'Staatliche Umverteilung verschiebt die Lorenz-Kurve weiter weg von der 45°-Diagonale'
          ],
          answer: 1,
          explanation: 'Gini = 0 (auf der 45°-Linie) = perfekte Gleichverteilung; Gini = 1 = maximale Ungleichverteilung. Staatliche Umverteilung (Sekundärverteilung) verringert den „Bauch“ und senkt den Gini-Koeffizienten.'
        },
        {
          id: 'wp-6-q12',
          type: 'mc',
          question: 'Welche Fiskalregeln gelten im Europäischen Stabilitäts- und Wachstumspakt (SWP) inklusive der EU-Reform vom 30.04.2024?',
          options: [
            'Die 3-%-Defizit- und 60-%-Schuldenstands-Grenze wurden 2024 ersatzlos abgeschafft',
            'Die Maastricht-Grenzen (≤ 3 % Defizit, ≤ 60 % Schuldenstand des BIP) gelten unverändert weiter; die EU-Reform 2024 ergänzt länderspezifische 4-Jahres-Referenzpfade (streckbar auf 7 Jahre bei Reformen/Investitionen)',
            'Nur Länder mit unter 20 % Schuldenquote unterliegen dem SWP',
            'Der SWP erlaubt der EZB die unbegrenzte direkte Staatsfinanzierung'
          ],
          answer: 1,
          explanation: 'Maastricht 1992 & SWP 1997: 3 % Defizit / 60 % Schuldenstand bleiben unverändert in Kraft. Seit 30.04.2024 gelten länderspezifische 4-Jahres-Pläne (auf 7 Jahre streckbar), und Art. 123 AEUV verbietet der EZB direkte Staatsfinanzierung.'
        },
        {
          id: 'wp-6-q13',
          type: 'mc',
          question: 'Altklausur-Stil Prof. Ruddies (Take-Home SoSe 2020): Wie sollte eine zugespitzte Zeitungs-Aussage („Hat der Kommentator Recht?“) beantwortet werden?',
          options: [
            'Mit einem knappen „Ja“ oder „Nein“ in Stichpunkten ohne Grafik',
            'Im 5-Schritt-Schema „graphisch und verbal“ in vollständigen Sätzen: Differenziertes Urteil („nur kurzfristig / teilweise / u. U.“) → Modell & beschriftete Grafik → Wirkungskette → Aber/Einschränkungen (Langfrist, Fallen, Time-Lags, Staatsversagen) → Fazit',
            'Ausschließlich durch Aufzählen von Paragraphen ohne ökonomisches Modell',
            'Nur eine Seite der Diskussion darstellen und Gegenargumente weglassen'
          ],
          answer: 1,
          explanation: 'Ruddies’ Markenzeichen: Zuspitzende Aussagen aus Medien/Politik differenziert („nur kurzfristig“, „teilweise“, „u. U.“), graphisch UND verbal in ganzen Sätzen nach dem 5-Schritt-Schema bewerten!'
        }
      ]
    }
  ]
};
