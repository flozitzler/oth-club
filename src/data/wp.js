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
        }
      ]
    },
    {
      id: 'wp-6',
      title: 'Fiskalregeln, EZB-Geldpolitik & Arbeitsmarkt',
      subtitle: 'Schuldenbremse 2025, Geldschöpfung, Mengentender & Zinskorridor',
      duration: '10 Min',
      xp: 75,
      profPdf: { path: '04_Wirtschaftspolitik/01_Vorlesung/3 - Instrumente der Wirtschaftspolitik.pdf', page: 1, label: 'Prof-Folien Kap. 3 (Instrumente)' },
      originalVideo: { subjectKey: 'wp', startSec: 2017, label: 'Kapitel-Video S. 8 (33:37)' },
      scenes: [
        {
          badge: 'Kapitel 3.1',
          title: 'Fiskalpolitik, Time-Lags & Schuldenbremse',
          bullets: [
            '3 Time-Lags: Erkennungs-, Handlungs- (nicht Entscheidungs-!), Wirkungs-Lag → Gefahr prozyklischer Wirkung',
            'Automatische Stabilisatoren (Steuerprogression, ALG) wirken sofort ohne Beschluss',
            'Maastricht: 3 % Defizit / 60 % Schulden · Schuldenbremse: 0,35 % strukturell Bund (GG-Änderung 24.03.2025, Art. 109/115/143h GG: Verteidigung > 1 % BIP frei + 500 Mrd. € Infrastruktur + Länder erhalten 0,35 % BIP Spielraum)'
          ],
          highlight: 'Ruddies: „Schulden von heute = Steuern von morgen. Aber: Staat kann ihnen entwachsen!“',
          caption: 'Dilemma der Fiskalregeln: Starre Regeln sind glaubwürdig, aber unflexibel; flexible binden niemanden.'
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
          badge: 'Kapitel 3.3',
          title: 'Tender & Arbeitsmarktpolitik',
          bullets: [
            'Geldmengenaggregate (S. 309): M1 = Bargeld + Sichteinlagen · M2 = M1 + Spar (≤3M) & Termin (≤2J) · M3 = M2 + kurzfr. Bankschuldverschreibungen',
            'Haupttender (wöchentlich, 1 Woche) vs. Basistender (monatlich, 3 Monate): Mengentender (EZB setzt Zins, Repartierung) vs. Zinstender (Banken bieten Zins + Menge)',
            'Mindestreserve: 1 % Satz (seit Sept. 2023 mit 0 % verzinst) · Arbeitsmarkt: Rahmenbedingungen (Bildung, Deregulierung) statt Erhaltungssubventionen oder Zöllen!'
          ],
          highlight: 'Keine gezielte Struktur-/Industriepolitik („Anmaßung von Wissen“)!',
          caption: 'Erhaltungssubventionen für schrumpfende Branchen schaden florierenden Branchen und erhöhen langfristig die AL.'
        }
      ],
      summary: {
        tldr: 'Fiskalpolitik leidet unter 3 Time-Lags; automatische Stabilisatoren wirken sofort. Die EZB sichert 2 % Inflation symmetrisch über ZBG, Tender und Zinskorridor. Auf dem Arbeitsmarkt gilt Ordnungspolitik statt Erhaltungssubventionen.',
        merke: 'Schuldenbremse 0,35 % strukturell (konjunkturelle Defizite erlaubt). Mengentender: EZB setzt Zins. Zinskorridor: Spitzenrefi oben, Einlage unten.',
        trap: 'Die Zentralbank steuert NICHT M1 direkt, sondern Zentralbankgeld! Und es heißt „Handlungs-Lag“, nicht „Entscheidungs-Lag“.',
        formula: 'ΔM = 1 / (c + r·(1−c)) · ÜR   |   M·V = P·Y   |   Repartierung = Zuteilung / Gesamtgebote',
        example: 'ÜR = 1.500, r = 25 %, c = 1/3 → Multiplikator = 1 / (1/3 + 0,25·2/3) = 2 → ΔM = 3.000! Mengentender: Gebote 30/40/70 = 140, Zuteilung 105 → 75 % Quote → 22,5 / 30 / 52,5.'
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
        }
      ]
    }
  ]
};
