// Vollständiger, folienreferenzierter & BILDLICHER Tiefgang (Deep-Dive) für alle 5 Prüfungsfächer
// Jeder Block hat: Alltagsbild (analogy), visuelle Wirkungskette (flow), Folien-Details, Tabellen & Klausur-Formulierungen

export const DEEP_DIVE = {
  // ============================================================================
  // WP – WIRTSCHAFTSPOLITIK (Prof. Dr. Alexander Ruddies · Folien 1–447)
  // ============================================================================
  'wp-1': [
    {
      title: '1.1 Aufgaben, Klassifikation & Wirtschaftsordnung (Folien 4–19)',
      slideRef: 'Kap. 1, S. 4–19',
      analogy: '⚽ Fußball-Vergleich: Ordnungspolitik = die Spielregeln & der Schiedsrichter. Prozesspolitik = der Schiri schießt plötzlich selbst aufs Tor. Strukturpolitik = der Platz wird umgebaut.',
      flow: ['Vollst. Konkurrenz → Pareto-Optimum', '3 Schwächen (Allokation / Verteilung / Konjunktur)', 'Ordnungsrahmen setzen ODER Marktergebnis korrigieren'],
      points: [
        'Definition Wirtschaftspolitik: Staatliche Maßnahmen, die (1) den institutionellen Ordnungsrahmen festlegen und (2) unerwünschte Marktergebnisse korrigieren.',
        'Drei Bereiche: Ordnungspolitik (rechtlicher/sozialer Rahmen, z. B. Kartellrecht, Eigentumsrechte), Prozesspolitik (direkter Eingriff in den Ablauf, z. B. Zinsen, Konjunkturpaket), Strukturpolitik (sektoral, regional oder faktoral).',
        'Wirtschaftsordnung vs. Wirtschaftsverfassung: Ordnung = Gesamtheit aller Regeln, Normen & Institutionen; Verfassung = rechtlich verankerter Kern (GG, BGB, HGB, Eigentumsschutz, Vertragsfreiheit).',
        'Pareto-Optimum bei vollständiger Konkurrenz: Produktive Effizienz (kein Gut mehr ohne weniger von anderem) + Allokative Effizienz (niemand besserstellbar ohne jemanden schlechter zu stellen). Annahmen: viele Anbieter/Nachfrager, homogene Güter, keine Präferenzen, vollkommene Transparenz.',
      ],
      table: {
        headers: ['Eingriffsgrund', 'Politikbereich', 'Kernfrage'],
        rows: [
          ['Marktversagen', 'Allokationspolitik', 'Produziert der Markt die falsche Menge oder gar nicht?'],
          ['Unerwünschte Verteilung', 'Distributions-/Sozialpolitik', 'Ist das Marktergebnis gesellschaftlich gerecht?'],
          ['Konjunkturschwankungen', 'Stabilisierungspolitik', 'Drohen Rezession, Massenarbeitslosigkeit oder Inflation?'],
        ],
      },
    },
    {
      title: '1.2 Alle 4 Marktversagens-Ursachen & 4-Felder-Gütermatrix (Folien 20–36)',
      slideRef: 'Kap. 1, S. 20–36',
      analogy: '💡 Straßenlaterne-Test: Niemand kann dich aussperren und dein Licht nimmt niemandem Licht weg → Öffentliches Gut! Deshalb wartet jeder, dass der Nachbar zahlt (Trittbrettfahrer).',
      flow: ['4 Ursachen prüfen', 'Öffentliche Güter · Externe Effekte', 'Natürliche Monopole · Info-Asymmetrie'],
      points: [
        'Öffentliche Güter: Nicht-Rivalität im Konsum + Nicht-Ausschließbarkeit → Trittbrettfahrer-Problem (Free Rider) → kein privates Angebot! Achtung: Erfordert staatliche FINANZIERUNG (Steuern), NICHT zwingend staatliche Eigenproduktion (z. B. Straßenbau privat ausgeschrieben).',
        'Allmendegüter (Rivalität JA, Ausschluss NEIN): Übernutzung („Tragik der Allmende“, z. B. Hochseefischerei, überfüllte kostenlose Autobahnen).',
        'Klubgüter (Rivalität NEIN, Ausschluss JA): Privat anbietbar gegen Gebühr (z. B. Pay-TV, Mautstraße, Fitnessstudio).',
        'Natürliches Monopol: Subadditivität der Kostenfunktion (ein Anbieter produziert günstiger als zwei wegen enormer Fixkosten/Netze, z. B. Stromnetz, Schiene) → Gefahr von Monopolpreisen → Netzregulierung (Bundesnetzagentur).',
        'Informationsasymmetrie: (1) Vor Vertragsschluss = Adverse Selektion („Market for Lemons“, schlechte Qualität verdrängt gute → Lösung: Signaling/Garantien, Screening/Zertifikate). (2) Nach Vertragsschluss = Moral Hazard (sorgloseres Verhalten bei Vollkasko → Lösung: Selbstbehalt, Bonus-Malus).',
      ],
      table: {
        headers: ['Güterart', 'Ausschließbarkeit', 'Rivalität', 'Beispiel'],
        rows: [
          ['Privates Gut', 'Ja', 'Ja', 'Brötchen, Smartphone'],
          ['Klubgut (Mautgut)', 'Ja', 'Nein (bis Kapazitätsgrenze)', 'Netflix, Mautstraße'],
          ['Allmendegut', 'Nein', 'Ja', 'Hochseefischerei, freie Straße im Stau'],
          ['Öffentliches Gut', 'Nein', 'Nein', 'Landesverteidigung, Deich, Straßenlaterne'],
        ],
      },
    },
    {
      title: '1.3 Externe Effekte, 4 Instrumente, Coase & Staatsversagen (Folien 26–42)',
      slideRef: 'Kap. 1, S. 26–42',
      analogy: '🏭 Chemiefabrik am Fluss: Die Fabrik spart sich die Filteranlage, aber der Fischer flussabwärts fängt tote Fische. Die Pigou-Steuer klebt die Fischer-Rechnung direkt aufs Preisschild der Fabrik!',
      flow: ['SGK = GK + EGK > GK', 'Markt: x_M zu hoch, p_M zu niedrig', 'Pigou t = EGK → E* (x*, p*)', 'ABER: Staatsversagen + KNA prüfen!'],
      points: [
        'Negativer externer Effekt (z. B. CO₂/Abwasser): Soziale Grenzkosten SGK = GK_privat + EGK liegen ÜBER GK → unregulierter Markt liefert zu viel (x_M > x*) zu zu niedrigem Preis (p_M < p*) → Wohlfahrtsverlust-Dreieck.',
        'Positiver externer Effekt (z. B. Impfung, Bildung): Sozialer Grenznutzen SGN = GN_privat + EGN liegt ÜBER GN → Markt liefert zu wenig (x_M < x*) → Pigou-Subvention s = EGN hebt Nachfrage auf SGN.',
        '4 staatliche Instrumente im Vergleich: (1) Ge-/Verbote (treffsicher, aber starr & kein Vermeidungsanreiz), (2) Pigou-Steuer t = EGK (kosteneffizient + Innovationsanreiz, aber genaue EGK unbekannt!), (3) Emissionszertifikate/Cap-and-Trade (Menge exakt gedeckelt + effizienter Preis am Markt), (4) Coase-Theorem (private Verhandlung ohne Staat — funktioniert NUR bei klar definierten Eigentumsrechten & minimalen Transaktionskosten; scheitert beim Klimawandel wegen Milliarden Beteiligter!).',
        'Ruddies-Pflichtpunkt Staatsversagen (S. 38): Marktversagen ist notwendige, NIE hinreichende Bedingung für Staatseingriffe! 3 Ursachen für Staatsversagen: (1) Informationsmängel (Staat kennt EGK nicht), (2) Politikzyklus/Wiederwahl-Orientierung (kurzfristige Wahlgeschenke), (3) Lobbyismus/Rent-Seeking. Beweislast liegt beim Staat → Kosten-Nutzen-Analyse (KNA)!',
      ],
      examPhrase: '„Zwar liegt hier ein negativer externer Effekt vor (SGK > GK → x_M > x*), doch ein pauschales Verbot ist ineffizienter als marktkonforme Instrumente (Pigou-Steuer/Zertifikate). Aber: Selbst bei Marktversagen besteht keine automatische Eingriffspflicht — wegen drohenden Staatsversagens muss der Staat per Kosten-Nutzen-Analyse belegen, dass er es besser kann als der Markt.“',
    },
  ],

  'wp-2': [
    {
      title: '2.1 Magisches Viereck (§ 1 StWG 1967) & Zielbeziehungen (Folien 45–58)',
      slideRef: 'Kap. 1, S. 45–58',
      analogy: '🧭 Wie 4 Regler an einem Mischpult, die miteinander verbunden sind: Dreh „Wachstum“ hoch, ziehen oft die Preise mit an — „magisch“, weil alle 4 gleichzeitig auf 100 % kaum klappen.',
      flow: ['Preisstabilität (2 % HVPI)', 'Hohe Beschäftigung', 'Stetiges Wachstum (BIP)', 'Außenw. Gleichgewicht'],
      points: [
        'Gesetzliche Grundlage: Gesetz zur Förderung der Stabilität und des Wachstums der Wirtschaft (StWG 1967, § 1) — „im Rahmen der marktwirtschaftlichen Ordnung gleichzeitig“ zu erreichen.',
        'Die 4 klassischen Ziele: (1) Stabilität des Preisniveaus (EZB: 2 % HVPI mittelfristig symmetrisch), (2) Hoher Beschäftigungsstand (niedrige AL-Quote), (3) Außenwirtschaftliches Gleichgewicht (ausgeglichene Leistungsbilanz, EU-Richtwert: −4 % bis +6 % BIP), (4) Stetiges und angemessenes Wirtschaftswachstum (reales BIP).',
        'Erweiterung zum Magischen Sechseck: + gerechte Einkommens-/Vermögensverteilung + Umweltschutz/Nachhaltigkeit.',
        'Zielbeziehungen: Zielharmonie (beide verbessern sich gleichzeitig, z. B. Wachstum ↑ → Beschäftigung ↑), Zielkonflikt (Trade-off, z. B. kurzfristige Phillips-Kurve), Zielneutralität (kein Zusammenhang).',
      ],
    },
    {
      title: '2.2 Inflation, HVPI, Realwert & Umverteilung (Folien 59–76)',
      slideRef: 'Kap. 1, S. 59–76',
      analogy: '🧊 Schmelzender Eiswürfel: Auf deinem Vertrag stehen 1.500 € (Nominalwert). Bei 7 % Inflation schmilzt die Kaufkraft 10 Jahre lang wie Eis in der Sonne — am Ende bleiben real nur 762,52 € (95 statt 188 Döner!).',
      flow: ['1.000 € + 5 % × 10 J. = 1.500 € nominal', 'Preisfaktor (1 + 0,07)^10 = 1,967×', '1.500 ÷ 1,967 = 762,52 € real', 'Gläubiger verliert · Schuldner gewinnt!'],
      points: [
        'Begriffe sauber trennen: Inflation = anhaltender Anstieg des allgemeinen Preisniveaus (π > 0). Disinflation = sinkende, aber noch positive Inflationsrate (z. B. von 8 % auf 3 % — Preise steigen noch!). Deflation = sinkendes Preisniveau (π < 0 — gefährliche Kaufzurückhaltung!). Stagflation = Stagnation/hohe AL + gleichzeitig hohe Inflation.',
        'Ursachen: Nachfrageinflation (Nachfrage > Produktionspotenzial → „Demand-Pull“) vs. Angebots-/Kostendruckinflation (Energiepreise, Löhne, Gewinnmargen → „Cost-Push“).',
        'Umverteilungswirkung (Klausur-Liebling!): Verlierer = Arbeitnehmer (Lohn-Lag: Tariflöhne hinken hinterher), Rentner/Sozialempfänger (Transfer-Lag), Gläubiger/Sparer (Realwert sinkt!), Steuerzahler (kalte Progression: höherer Grenzsteuersatz trotz gleichem Reallohn). Gewinner = Schuldner (zahlen mit entwertetem Geld zurück) & Staat (reale Staatsschuld schrumpft + höhere Steuereinnahmen).',
        'Realwert-Formel: Realwert = Nominalwert ÷ (1 + π)^t. Beispiel Ruddies: 1.000 € für 10 J. zu 5 % linear = 1.500 € nominal; bei 7 % Inflation: 1.500 ÷ 1,07^10 = 762,52 € real (−237,48 € Kaufkraftverlust!).',
      ],
    },
    {
      title: '2.3 Modifizierte Phillips-Kurve, Arbeitslosenquoten & KI (Folien 77–101)',
      slideRef: 'Kap. 1, S. 77–101',
      analogy: '🎢 Der Überraschungs-Trick: Beim ersten Mal merken Arbeitnehmer nicht, dass Inflation ihren Reallohn auffrisst → Chefs stellen ein (A→B). Beim zweiten Mal fordern sie sofort mehr Lohn → Kurve springt hoch (B→C), Jobs weg, Inflation bleibt!',
      flow: ['A: Start bei u*, π₀', 'A → B (AUF PK₁): π ↑ überrascht → w/p ↓ → AL ↓', 'B → C (SHIFT PK₁→PK₂): Lohnforderung → w/p ↑', 'C: AL wieder u*, aber π₁ dauerhaft höher!'],
      points: [
        'Ursprüngliche Phillips-Kurve (1958): Empirischer Zusammenhang zwischen Nominallohnwachstum (ΔW) und AL-Quote in UK. Modifizierte Phillips-Kurve (Samuelson/Solow, Friedman/Phelps): Inflation π auf Y-Achse, AL-Quote u auf X-Achse + Einbau von Inflationserwartungen π^e: π = π^e − α·(u − u*).',
        'Exakter 3-Schritt-Mechanismus (A → B → C): (A) Start bei natürlicher AL u* & π₀. (A→B, kurzfristig): Überraschende expansive Politik treibt π₁ > π^e → bei starrem Nominallohn sinkt Reallohn w/p → Firmen stellen mehr ein → Bewegung AUF der PK₁ nach links oben! (B→C, langfristig): Arbeitnehmer passen Erwartungen an (π^e = π₁) → höhere Lohnforderungen → Reallohn steigt zurück → gesamte PK VERSCHIEBT sich nach oben auf PK₂! Endergebnis C: AL zurück bei u*, aber Inflation dauerhaft höher (π₁)!',
        'Rationale Erwartungen (Lucas): Wiederholte Programme werden sofort durchschaut → Löhne steigen sofort → Direktsprung A → C, AL sinkt nicht einmal kurzfristig!',
        '3 Arbeitslosenquoten (je kleiner der Nenner, desto HÖHER die Quote!): (1) Abhängige zivile EP = AL^reg ÷ (E^a + AL^reg) [IMMER AM HÖCHSTEN!], (2) Alle zivilen EP = AL^reg ÷ (E^a + E^s + AL^reg), (3) Inkl. Stille Reserve = (AL^reg + AL^SR) ÷ (E^a + E^s + AL^reg + AL^SR).',
        '4 Arten von Arbeitslosigkeit: friktionell (Such-AL), saisonal (Wetter), konjunkturell (Nachfragemangel), strukturell (Qualifikations-/Branchenwandel — schwer abbaubar!).',
        'KI-Effekte nach Acemoglu & Restrepo: (1) Verdrängungseffekt (Automatisierung ersetzt Aufgaben), (2) Produktivitätseffekt (günstigere Produktion steigert Nachfrage), (3) Wiedereinsetzungseffekt (neue Aufgaben für Menschen entstehen). Empirie Ruddies: 22–25-Jährige in KI-exponierten Berufen −19 %; nur 27 % der KI-nutzenden Betriebe schulen systematisch.',
      ],
      examPhrase: '„Ein Trade-off zwischen Inflation und Arbeitslosigkeit besteht in der modifizierten Phillips-Kurve allenfalls kurzfristig durch Überraschungsinflation (Bewegung A → B auf PK₁). Langfristig passen Akteure ihre Erwartungen an, die PK verschiebt sich nach oben (B → C) und steht senkrecht bei u* — bei rationalen Erwartungen entfällt sogar der kurzfristige Effekt.“',
    },
  ],

  'wp-3': [
    {
      title: '3.1 Neoklassik & Monetarismus (Angebotsseite · Folien 102–127)',
      slideRef: 'Kap. 2, S. 102–127',
      analogy: '⚖️ Selbstheilende Waage: Die Neoklassik vertraut dem Markt wie einem Stehaufmännchen — solange Löhne & Preise frei wackeln dürfen, findet die Wirtschaft ganz allein zurück zur Vollbeschäftigung.',
      flow: ['Say: Angebot schafft Nachfrage', 'Flexible Löhne: ∂Y/∂N = w/p', 'Geld neutral: M·V = P·Y ⇒ M↑ nur P↑', 'Staat: nur Ordnungspolitik'],
      points: [
        'Grundüberzeugung: Privatsektor ist inhärent stabil; flexible Preise, Löhne und Zinsen räumen alle Märkte automatisch (Vollbeschäftigungsgleichgewicht).',
        'Say’sches Theorem: „Jedes Angebot schafft sich seine eigene Nachfrage“ — über Einkommen aus Produktion fließt alles wieder in Konsum oder Ersparnis (= Investition über flexiblen Zins!).',
        'Neoklassischer Arbeitsmarkt: Unternehmen fragen Arbeit nach bis Grenzprodukt = Reallohn (∂Y/∂N = w/p). Arbeitslosigkeit existiert nur als freiwillige AL oder durch Starrheiten (Mindestlohn, zu hohe Tariflöhne → „Mindestlohn-AL“ oberhalb des Gleichgewichts!).',
        'Klassische Dichotomie & Quantitätstheorie: M · V = P · Y. Da V (Umlaufgeschwindigkeit) und Y (Vollbeschäftigungs-BIP) real fix sind, führt Geldmengenwachstum M ↑ langfristig 1:1 zu Inflation P ↑ („Neutralität des Geldes“). Politikempfehlung: Ordnungspolitik, Deregulierung, stetige Geldmengenregel (Friedman).',
      ],
    },
    {
      title: '3.2 Keynesianismus, Kreuz, Multiplikatoren & Arbeitsmarkt (Folien 128–158)',
      slideRef: 'Kap. 2, S. 128–158',
      analogy: '🌊 Domino-Welle (Multiplikator): Der Staat baut eine Brücke (10 Mrd. €) → Bauarbeiter kaufen Brötchen (8 Mrd. €) → Bäcker kauft Auto (6,4 Mrd. €) → aus 10 Mrd. € werden bei c = 0,8 am Ende 50 Mrd. € BIP!',
      flow: ['Staat gibt ΔG aus', 'Runde 2: +c·ΔG Konsum', 'Runde 3: +c²·ΔG Konsum', 'Gesamt: ΔY = 1/(1−c) · ΔG'],
      points: [
        'Grundüberzeugung: Privatsektor ist instabil (unsichere Erwartungen / „Animal Spirits“); Nominallöhne sind nach unten starr → Märkte räumen sich kurzfristig NICHT selbst → dauerhaftes Unterbeschäftigungsgleichgewicht möglich!',
        'Effektive Nachfrage bestimmt die Produktion (umgekehrt zu Say!): Y = C(Y) + I(i) + G mit Konsumfunktion C = C_aut + c · Y (c = marginale Konsumquote, 0 < c < 1; Sparquote s = 1 − c).',
        'Staatsausgabenmultiplikator: ΔY = [1 / (1 − c)] · ΔG. Beispiel c = 0,8 → Multiplikator = 5! Jeder Euro Staatsausgaben erzeugt Folgekonsum über viele Runden.',
        'Steuermultiplikator: ΔY = [−c / (1 − c)] · ΔT. Immer betragsmäßig um 1 KLEINER als der Ausgabenmultiplikator, weil Haushalte einen Teil der Steuersenkung (1 − c) sparen statt direkt auszugeben!',
        'Haavelmo-Theorem: Ein rein steuerfinanziertes Konjunkturprogramm (ΔG = ΔT) wirkt TROTZDEM expansiv mit Multiplikator = +1 (denn 1/(1−c) − c/(1−c) = (1−c)/(1−c) = 1)!',
        'Keynesianischer Arbeitsmarkt (S. 149): Weil Firmen bei fehlender Güternachfrage nicht mehr verkaufen können, knickt die Arbeitsnachfragekurve N^d bei N_0^UB senkrecht nach unten ab (der gestrichelte rechte Ast ist unwirksam!). Lohnsenkungen lösen die Unterbeschäftigung NICHT — im Gegenteil, sie können die Kaufkraft weiter schwächen! Lösung: Nachfragepolitik (G ↑).',
      ],
      table: {
        headers: ['Merkmal', 'Neoklassik / Angebotspolitik', 'Keynesianismus / Nachfragepolitik'],
        rows: [
          ['Privatsektor', 'Stabil (selbstheilend)', 'Instabil (Schocks, Animal Spirits)'],
          ['Preise & Löhne', 'Vollkommen flexibel', 'Kurzfristig nach unten starr'],
          ['Dominante Marktseite', 'Angebot (Say’sches Theorem)', 'Effektive Nachfrage (Y = C + I + G)'],
          ['Rolle des Geldes', 'Langfristig neutral (nur P ↑)', 'Kurzfristig wirksam über Zins i ↓ → I ↑'],
          ['Staatliche Politik', 'Ordnungspolitik, Reformen', 'Antizyklische Prozesspolitik (G ↑ / T ↓)'],
        ],
      },
    },
  ],

  'wp-4': [
    {
      title: '4.1 Herleitung IS-Kurve (Gütermarkt) & LM-Kurve (Geldmarkt) (Folien 159–175)',
      slideRef: 'Kap. 2, S. 159–175',
      analogy: '⚙️ Zwei Zahnräder: IS ist der Gütermarkt (billiger Zins → Firmen investieren mehr → BIP rauf, also FALLEND). LM ist der Geldmarkt (höheres BIP → alle brauchen mehr Kasse → Zins steigt, also STEIGEND).',
      flow: ['IS fällt: i ↓ → I ↑ → Y ↑', 'LM steigt: Y ↑ → L_T ↑ → i ↑', 'Schnittpunkt E₀ = beide Märkte im Gleichgewicht'],
      points: [
        'IS-Kurve (Gütermarktgleichgewicht I = S bzw. Y = C + I + G): Fällt von links oben nach rechts unten im (Y, i)-Diagramm, weil ein niedrigerer Zins i ↓ die Investitionen I ↑ anregt und über den Multiplikator Y ↑ erhöht.',
        'Verschiebung der IS-Kurve: Nach RECHTS durch G ↑, T ↓, C_aut ↑, I_aut ↑ (optimistische Erwartungen) oder Exporte ↑. Steigung hängt von der Zinselastizität der Investitionen ab (je zinsunelastischer I, desto steiler IS!).',
        'LM-Kurve (Geldmarktgleichgewicht L = M/P): Steigt von links unten nach rechts oben im (Y, i)-Diagramm, weil höheres Einkommen Y ↑ die Transaktionskasse L_T(Y) ↑ erhöht → bei fixer Geldmenge M/P entsteht Geldnachfrageüberschuss → Verkauf von Wertpapieren → Kurse fallen → Zins i ↑ steigt!',
        'Verschiebung der LM-Kurve: Nach RECHTS (unten) durch expansive Geldpolitik (M ↑) oder sinkendes Preisniveau (P ↓ → reale Geldmenge M/P ↑).',
      ],
    },
    {
      title: '4.2 Fiskalpolitik (Crowding Out) vs. Geldpolitik (Feedback L(Y₁)) (Folien 160–178)',
      slideRef: 'Kap. 2, S. 160–178',
      analogy: '💳 Crowding-Out-Bild: Der Staat pumpt Geld in die Wirtschaft → alle brauchen Kredite → Banken erhöhen den Zins → private Firmen verschieben ihre Investition (teilweise Verdrängung!).',
      flow: ['Fiskal G ↑ → IS rechts', 'Y ↑ → Geldnachfrage L_T ↑', 'Zins i ↑ → private I ↓', 'Ergebnis: Y₁ < Y_EA (Crowding Out!)'],
      points: [
        'Expansive Fiskalpolitik (G ↑): IS₀ → IS₁ (rechts). Ohne Zinsanstieg würde Y bis Y_EA steigen. ABER: Höheres Y ↑ erhöht die Transaktionskasse L_T ↑ → am Geldmarkt steigt der Zins von i₀ auf i₁ → private Investitionen I ↓ werden teilweise verdrängt = teilweises Crowding Out (Y₁ < Y_EA)!',
        'Expansive Geldpolitik (M ↑): Am Geldmarkt verschiebt sich M₀/P → M₁/P nach rechts → Geldangebotsüberschuss → Wertpapierkäufe → Zins fällt vorübergehend tief auf i_tmp → Investitionen I ↑ und Einkommen Y ↑ steigen (LM₀ → LM₁). WICHTIGE RÜCKKOPPLUNG: Wegen Y ↑ verschiebt sich auch die Geldnachfrage L(Y₀) → L(Y₁) nach rechts → der Zins zieht wieder etwas an auf i₁ (es gilt: i_tmp < i₁ < i₀)!',
      ],
    },
    {
      title: '4.3 Die drei Extrembereiche (Liquiditäts-, Investitionsfalle & Klassik) (Folien 172–180)',
      slideRef: 'Kap. 2, S. 172–180',
      analogy: '🚗 Gas geben im Leerlauf: In der Liquiditäts- oder Investitionsfalle drückt die Zentralbank voll aufs Gas (M ↑), der Motor heult auf — aber das Auto (BIP Y) bewegt sich keinen Millimeter! Nur Anschieben (Staat G ↑) hilft.',
      flow: ['Liquiditätsfalle (LM flach): M↑ wirkungslos · G↑ 100 %!', 'Investitionsfalle (IS steil): M↑ wirkungslos · G↑ 100 %!', 'Klassik (LM steil): G↑ 100 % Crowding Out · M↑ wirkt!'],
      points: [
        'Liquiditätsfalle (Keynes-Bereich, LM waagerecht bei extrem niedrigem Zins i_min): Niemand kauft mehr Anleihen (Kursverlustrisiko), jedes neue Geld wird gehortet → M ↑ (LM rechts) senkt i NICHT → Geldpolitik komplett WIRKUNGSLOS! Fiskalpolitik (IS rechts) wirkt dagegen zu 100 % ohne Zinsanstieg (0 % Crowding Out)!',
        'Investitionsfalle (IS senkrecht, Unternehmen investieren trotz fallender Zinsen nicht wegen tiefer Rezession/Pessimismus): M ↑ senkt zwar i, aber I und Y bewegen sich nicht → Geldpolitik WIRKUNGSLOS! Fiskalpolitik (IS rechts) wirkt voll!',
        'Klassischer Bereich (LM senkrecht bei Vollauslastung / keine Spekulationskasse): Fiskalpolitik (IS rechts) treibt NUR den Zins i massiv hoch → 100 % vollständiges Crowding Out (Y bleibt gleich!), während Geldpolitik voll wirkt.',
      ],
      examPhrase: '„Im normalen IS-LM-Bereich wirken sowohl Fiskalpolitik (mit teilweisem Crowding Out) als auch Geldpolitik (inkl. Zins-Rückkopplung über L(Y₁)). In einer tiefen Rezession drohen jedoch Liquiditäts- und Investitionsfalle: Dort ist Geldpolitik wirkungslos, sodass nur Fiskalpolitik kurzfristig stabilisieren kann.“',
    },
  ],

  'wp-5': [
    {
      title: '5.1 Herleitung AD & AS (Kurzfristig vs. Langfristig) (Folien 181–202)',
      slideRef: 'Kap. 2, S. 181–202',
      analogy: '🏋️ Fitness-Limit (Y*): Kurzfristig kannst du mit Energy-Drinks (G↑ / M↑) über dein Limit sprinten (Y > Y*). Langfristig holt dich deine echte Kondition (senkrechte AS bei Y*) wieder ein — nur dein Puls (Preisniveau P) bleibt oben!',
      flow: ['P ↑ → reale Geldmenge M/P ↓', 'LM nach links → Zins i ↑', 'Investitionen I ↓ → BIP Y ↓', 'Darum fällt die AD-Kurve!'],
      points: [
        'Warum reicht IS-LM allein nicht? IS-LM unterstellt ein starres Preisniveau P̄. Das AS-AD-Modell (Neoklassische Synthese) hebt diese Annahme auf: X-Achse = reales BIP (Y), Y-Achse = Preisniveau (P).',
        'Herleitung AD-Kurve (fallend): Steigt das Preisniveau P ↑ → sinkt die reale Geldmenge M/P ↓ → LM verschiebt sich nach links → Zins i ↑ steigt → Investitionen I ↓ und BIP Y ↓ sinken! Jede expansive Fiskal- (G ↑) oder Geldpolitik (M ↑) verschiebt AD nach RECHTS.',
        'AS-Kurve kurzfristig (steigend bei starrem Nominallohn w̄): P ↑ senkt Reallohn w̄/P ↓ → Unternehmen produzieren rentabler und stellen ein → Y ↑ steigt.',
        'AS-Kurve langfristig (senkrecht bei Vollbeschäftigung Y*): Löhne passen sich flexibel an das neue Preisniveau an → Reallohn kehrt auf das Gleichgewicht zurück → Produktion kehrt immer zu Y* zurück!',
      ],
    },
    {
      title: '5.2 Neoklassische Synthese & Angebotsschocks (Stagflation)',
      slideRef: 'Kap. 2, S. 190–202',
      analogy: '⛽ Ölpreisschock = Doppel-K.O. (Stagflation): Wenn Energie explodiert, wandert AS nach links oben — alles wird teurer (P↑) UND die Wirtschaft schrumpft (Y↓). Egal was der Staat tut, ein Ziel leidet!',
      flow: ['AD rechts (G↑/M↑)', 'Kurzfristig: Y ↑ und P ↑', 'Langfristig (AS senkrecht): Y zurück auf Y*', 'Nur P ↑↑ (Fiskal: 100 % CO · Geld: neutral!)'],
      points: [
        'Expansive Fiskalpolitik (G ↑ → AD rechts): Kurzfristig Y ↑, P ↑, i ↑ (teilw. Crowding Out). Langfristig steigen Löhne & Preise weiter (AS passt sich an / senkrechte AS bei Y*) → P ↑↑ → reale Geldmenge M/P ↓ → LM wandert nach links → Zins i ↑↑ → 100 % vollständiges Crowding Out! Y landet wieder bei Y*!',
        'Expansive Geldpolitik (M ↑ → AD rechts): Kurzfristig Y ↑, P ↑, i ↓. Langfristig steigt P genau proportional zu M → reale Geldmenge M/P kehrt exakt zum Ausgangswert zurück → Zins i und BIP Y* unverändert = Langfristige Neutralität des Geldes!',
        'Negativer Angebotsschock (z. B. Energiepreisschock 2022 → AS verschiebt sich nach links oben): Y ↓ sinkt UND P ↑ steigt gleichzeitig = STAGFLATION! Dilemma der Politik: Expansive Nachfragepolitik (AD rechts) rettet zwar Jobs, treibt aber die Inflation noch weiter an; restriktive Politik bremst Inflation, vertieft aber die Rezession.',
      ],
    },
  ],

  'wp-6': [
    {
      title: '6.1 Fiskalpolitik, Time-Lags, Schulden & Schuldenbremse 2025 (Folien 203–295)',
      slideRef: 'Kap. 3.1, S. 203–295',
      analogy: '🚿 Kalte Dusche mit Verzögerung (Time-Lags): Du drehst voll auf heiß (Konjunkturpaket), es bleibt kalt, du drehst noch mehr auf — und 2 Jahre später im Boom verbrühst du dich (prozyklische Überhitzung!).',
      flow: ['1. Erkennungs-Lag (Daten spät)', '2. Handlungs-Lag (Parlament!)', '3. Wirkungs-Lag (Bau dauert)', 'Risiko: Impuls trifft erst im Boom!'],
      points: [
        'Automatische Stabilisatoren (wirken sofort ohne Gesetz, z. B. progressive Einkommensteuer & Arbeitslosengeld) vs. diskretionäre Fiskalpolitik (bewusste Konjunkturpakete — langsam!).',
        '3 Time-Lags (Ruddies-Begriffe exakt verwenden!): (1) Erkennungs-Lag (Daten kommen verzögert), (2) Handlungs-Lag (nicht „Entscheidungs-Lag“! Parlament/Gesetzgebung dauert), (3) Wirkungs-Lag (Bauprojekte starten spät) → Gefahr prozyklischer Wirkung (Impuls trifft erst im nächsten Boom!).',
        'Staatsverschuldung (Ruddies „Aber“-Denkmuster, S. 274): Standardthese „Schulden von heute sind die Steuern von morgen“. ABER: (1) Der Staat muss nicht absolut tilgen (kann umschulden), (2) der Staat kann Schulden „entwachsen“, solange nominales BIP-Wachstum g > Zinssatz i! Warnung: Demografie erzeugt langfristige Nachhaltigkeitslücke; Reinhart/Rogoff-Debatte zu hohen Schuldenquoten.',
        'Fiskalregeln: EU-Maastricht (Defizit ≤ 3 % BIP, Gesamtschulden ≤ 60 % BIP). Deutsche Schuldenbremse (Art. 109/115 GG) + Reform vom 24.03.2025: Bund regulär ≤ 0,35 % BIP strukturell; NEU 2025: Verteidigungsausgaben > 1 % BIP ausgenommen, 500-Mrd.-€-Sondervermögen für Infrastruktur/Klimaneutralität (12 Jahre), Bundesländer dürfen neu ebenfalls 0,35 % BIP strukturell aufnehmen.',
      ],
    },
    {
      title: '6.2 Geldschöpfung, EZB-Tender, Zinskorridor (Sept 2024) & Arbeitsmarkt (Folien 296–447)',
      slideRef: 'Kap. 3.2–3.3, S. 296–447',
      analogy: '🎳 Bowling-Bande (EZB-Zinskorridor): Keine Bank leiht sich Geld teurer als bei der EZB (Obergrenze SRF) und keine verleiht billiger als die sichere EZB-Einlage (Untergrenze EF) → der Tagesgeldsatz €STR bleibt immer in der Bahn!',
      flow: ['SRF = HRS + 25 BP (Decke)', 'HRS = Hauptrefinanzierung', 'EF = HRS − 15 BP (Boden ab Sept 24)', '€STR bleibt sicher im Korridor!'],
      points: [
        'Geldschöpfungsmultiplikator: m = 1 ÷ [c + r · (1 − c)], ΔM = m · ÜR (mit ÜR = Überschussreserve, r = Mindestreservesatz, c = Bargeldquote). Höhere Bargeldquote c oder höhere Mindestreserve r verkleinern die Geldschöpfung! Geschäftsbanken schaffen Buchgeld durch Kreditvergabe (Aktiv-Passiv-Mehrung in der Bankbilanz).',
        'EZB-Offenmarktgeschäfte (Tender): (1) Mengentender (EZB gibt festen Zinssatz vor, Banken nennen Mengen → ggf. Repartierung), (2) Zinstender (Banken bieten Zins & Menge: amerikanisches Verfahren = jeder zahlt eigenen Gebotszins vs. holländisches Verfahren = alle zahlen einheitlichen marginalen Zuteilungssatz).',
        'EZB-Zinskorridor (neues operatives Rahmenwerk seit Sept. 2024!): Obergrenze = Spitzenrefinanzierungsfazilität (SRF = HRS + 25 BP), Mitte = Hauptrefinanzierungssatz (HRS), Untergrenze = Einlagefazilität (EF = HRS − 15 BP, der faktische Leitzins im Überschussliquiditäts-Regime!). Im ZBG-Diagramm knickt Angebot A an der SRF waagerecht ab und Nachfrage N an der EF waagerecht ab → Tagesgeldsatz €STR bleibt immer im Korridor!',
        'Arbeitsmarktpolitik (Kap. 3.3): Passive AMP (Lohnersatz wie ALG I/Bürgergeld — sichert Existenz, senkt aber Suchanreiz bei zu hohem Niveau) vs. Aktive AMP (Weiterbildung, Vermittlung, Kurzarbeitergeld — erhält Humankapital). Insider-Outsider-Theorie: Tariflöhne orientieren sich an Arbeitsplatzbesitzern (Insidern) zulasten Arbeitsloser (Outsider).',
      ],
    },
  ],

  // ============================================================================
  // IUF – INTERNATIONALE UNTERNEHMENSFÜHRUNG (Leffers + Wörz-Hackenberg)
  // ============================================================================
  'iuf-1': [
    {
      title: 'Management vs. Leadership & Bayer-Fallstudie (Kap. 1, S. 6–40)',
      slideRef: 'Teil Leffers · Kap. 1',
      analogy: '⛵ Schiff-Bild (Kotter): Management hält das Schiff auf Kurs und im Zeitplan (Komplexität). Leadership setzt das neue Ziel am Horizont und motiviert die Crew durch den Sturm (Wandel).',
      flow: ['Bayer Krise (Glyphosat, 29,8 Mrd. Schulden)', 'DSO: −50 % Ebenen & 90-Tage-Zyklen', 'Vom Chef zum Coach (Span of Coaching)', 'Ziel: 2 Mrd. € Einsparung bis 2026'],
      points: [
        'Bayer AG Kennzahlen GJ 2025 (immer als Anker parat!): Umsatz 45,6 Mrd. €, EBITDA vor SE 9,7 Mrd. €, Konzernergebnis −3,6 Mrd. € (Glyphosat-Rechtsstreitigkeiten, ~5 Mrd. € für 2026 erwartet), Nettofinanzverschuldung 29,8 Mrd. €, 3 Divisionen (Crop Science, Pharmaceuticals, Consumer Health).',
        'Dynamic Shared Ownership (DSO, ab 2024): 50 % weniger Managementebenen, 2/3 weniger Managerstellen, Teams arbeiten in 90-Tage-Zyklen, „span of coaching“ statt „span of control“, Einsparziel 2 Mrd. € bis 2026.',
        'Kotter (1990): Management bewältigt Komplexität (Planen, Organisieren, Kontrollieren → Ordnung & Berechenbarkeit). Leadership bewältigt Wandel (Vision, Ausrichtung, Motivieren/Inspirieren). Beide sind notwendig!',
        '6 Führungsprofile (Musk, Merkel, Klopp, Mandela, Sandberg, Trump): Fazit der Vorlesung = es gibt KEINEN universell besten Stil — es hängt immer von der Situation ab (Start-up in Liquiditätsnot vs. 4.000-MA-Zulieferer vs. Krisenstab).',
      ],
    },
  ],
  'iuf-2': [
    {
      title: 'St. Galler Management-Konzept nach Bleicher (3×3 Matrix · Kap. 2)',
      slideRef: 'Teil Leffers · Kap. 2',
      analogy: '🏢 3-Etagen-Haus (L–E–E): Dach = Normativ (Sinn/Legitimität). Mittelgeschoss = Strategisch (die richtigen Dinge tun = Effektivität). Erdgeschoss = Operativ (die Dinge richtig tun = Effizienz).',
      flow: ['Normativ = Legitimität', 'Strategisch = Effektivität (−50 % Ebenen)', 'Operativ = Effizienz (90-Tage-Zyklen!)', 'Horizontale Integration: Struktur + Verhalten!'],
      points: [
        'Drei Ebenen mit Leitprinzip (L–E–E): Normativ = Legitimität/Lebensfähigkeit (Verfassung, Politik, Kultur); Strategisch = Effektivität („die richtigen Dinge tun“: Organisationssysteme, Programme, Problemverhalten); Operativ = Effizienz („die Dinge richtig tun“: Prozesse/90-Tage-Zyklen, Aufträge, Leistungs-/Kooperationsverhalten).',
        'Horizontale Integration: Strukturen, Aktivitäten und Verhalten auf derselben Ebene müssen zueinander passen (z. B. Bayer streicht Managementebenen, aber ohne Coaching-Verhalten verpufft DSO!).',
        'Vertikale Integration: Normative Vorgaben steuern Strategien, Strategien steuern operative Prozesse — und operative Erfahrungen geben Feedback nach oben.',
        'Klausur-Muster nach Prof. Leffers: (1) Autor + Modell nennen, (2) Feld + Fachbegriff in Klammern + „weil…“, (3) konkreter Bayer-Bezug, (4) Grenze nennen (Bleicher denkt top-down & abstrakt — passt nur bedingt zu agilen, dezentralen DSO-Teams).',
      ],
    },
  ],
  'iuf-3': [
    {
      title: 'Führungstheorien: Katz, Fiedler, Hersey/Blanchard & KI-Führung (Kap. 3)',
      slideRef: 'Teil Leffers · Kap. 3',
      analogy: '🧩 Schlüssel & Schloss (Fiedler): Dein Führungsstil (LPC) ist ein fester Schlüssel aus Stahl — du feilst ihn nicht um, sondern passt das Schloss (die Situation!) an oder tauschst die Führungskraft!',
      flow: ['1. Beziehung prüfen', '2. Aufgabenstruktur prüfen', '3. Positionsmacht prüfen', 'Oktant 1–3 & 8 = Aufgabe · 4–7 = Beziehung'],
      points: [
        'Katz-Kompetenzen: Fach-, Sozial- und Konzeptkompetenz verschieben sich mit Hierarchieebene (oben dominiert Konzept, unten Fachkompetenz; Sozialkompetenz überall zentral!).',
        'Fiedlers Kontingenzmodell (1967): 3 Situationsvariablen in fester Rangfolge: (1) Führer-Mitarbeiter-Beziehung, (2) Aufgabenstruktur, (3) Positionsmacht → 8 Oktanten. Aufgabenorientiert (niedriger LPC) siegt in extrem günstigen (1–3) und extrem ungünstigen (8) Situationen; Beziehungsorientiert (hoher LPC) siegt in mittleren Situationen (4–7). Kernregel: Führungsstil ist laut Fiedler FIX → Situation anpassen oder Führungskraft tauschen!',
        'Hersey/Blanchard (Reifegradmodell): Führungsstil passt sich dem aufgabenbezogenen Reifegrad (Können + Wollen) an: R1 Unterweisen → R2 Verkaufen/Überzeugen → R3 Partizipieren → R4 Delegieren.',
        'Führen im KI-Zeitalter (Dell’Acqua et al. „Jagged Technological Frontier“): KI liefert teils überragende Ergebnisse, versagt aber überraschend jenseits der unsichtbaren Grenze → Gefahr blinden Vertrauens („Falling asleep at the wheel“). Verantwortung bleibt beim Menschen (EU AI Act)!',
      ],
    },
  ],
  'iuf-4': [
    {
      title: 'Normatives Management, CAPM, WACC, EVA, DCF & Governance (Kap. 4)',
      slideRef: 'Teil Leffers · Kap. 4 T1 & T2',
      analogy: '💰 EVA-Hürde: Gewinn auf dem Papier reicht nicht! Erst wenn dein operativer Gewinn (NOPAT) höher ist als die Zins-Erwartung deiner Geldgeber (WACC × NOA), schaffst du echten Wert!',
      flow: ['CAPM → Eigenkapitalkosten k_e', 'WACC = gewichtetes Mittel EK & FK', 'EVA = NOPAT − (WACC × NOA)', 'ROCE > WACC ⇒ Wert geschaffen!'],
      points: [
        'Bayer-Leitbild (Kap. 4 verwenden!): Mission „Science for a better life“, Vision „Health for all, Hunger for none“, Werte LIFE (Leadership, Integrity, Flexibility, Efficiency).',
        'Shareholder Value (Rappaport) vs. Stakeholder-Ansatz (Freeman): Wertorientierte Kennzahlen CAPM k_e = r_f + β·(r_m − r_f), WACC = k_e·(EK/GK) + k_f·(FK/GK), EVA = NOPAT − (WACC × NOA) = (ROCE − WACC) × NOA. Nur wenn ROCE > WACC, wird echter Wert geschaffen!',
        'Corporate Governance: Dualistisches System in DE (Vorstand leitet + Aufsichtsrat überwacht/bestellt, strenge Trennung!) vs. Monistisches Board-System (US/UK). DCGK gilt nach „Comply or Explain“ (§ 161 AktG).',
        'Compliance & Nachhaltigkeit: IDW PS 980 (7 Grundelemente eines CMS), HinSchG (Whistleblower-Schutz ab 50 MA), CSRD (doppelte Wesentlichkeit, Omnibus-Update), EmpCo-Richtlinie (ab Sept. 2026 gegen pauschales Greenwashing wie „klimaneutral“).',
      ],
    },
  ],
  'iuf-5': [
    {
      title: 'Verfassung, Corporate Governance, Kultur (Schein) & ESG (Kap. 4.3–4.5)',
      slideRef: 'Teil Leffers · Kap. 4 Teil 2',
      analogy: '🧊 Eisberg (Edgar Schein): Logo, Büros & Kleidung siehst du über Wasser (Artefakte). Aber ob Mitarbeiter Fehler melden oder vertuschen (Boeing!), entscheiden die tiefen Grundannahmen unter Wasser!',
      flow: ['Dualistisch (Vorstand + Aufsichtsrat)', 'MitbestG >2.000 · DrittelbG >500', 'Schein: Artefakte → Werte → Grundannahmen', 'ESG: CSRD, HinSchG (≥50), EmpCo 09/2026'],
      points: [
        'Corporate Governance DE: Strenge Trennung von Leitung (Vorstand) und Überwachung/Bestellung (Aufsichtsrat). Mitbestimmung: DrittelbG (>500 MA: 1/3 AN), MitbestG (>2.000 MA: Parität + Doppelstimmrecht AR-Vorsitzender). DCGK-Stufen: Muss (Gesetz), Soll (Comply or Explain § 161 AktG), Sollte.',
        'Unternehmenskultur nach Edgar Schein (3 Ebenen): (1) Artefakte (sichtbar, schwer zu deuten), (2) Bekundete Werte/Leitbilder (z. B. Bayer LIFE), (3) Grundannahmen (unsichtbar, prägen echtes Verhalten — Warnbeispiel Boeing 737 MAX!).',
        'Compliance & Nachhaltigkeit: IDW PS 980 (7 Grundelemente eines CMS), HinSchG (Hinweisgeberschutz ab 50 MA), CSRD (doppelte Wesentlichkeit), EmpCo-Richtlinie (ab Sept. 2026 gegen unbelegtes Greenwashing) & EU AI Act Governance.',
      ],
    },
  ],
  'iuf-6': [
    {
      title: 'Dunbar’s Number (150), Harari & 4 Internationale Regionalmodelle (Teil Wörz)',
      slideRef: 'Teil Wörz-Hackenberg · Kap. 1–2',
      analogy: '🏕️ Lagerfeuer-Grenze (150): Bis 150 Menschen kennt jeder jeden am Lagerfeuer (Dunbar). Darüber hinaus braucht es gemeinsame „Geschichten“ wie Marke, Werte & Regeln (Harari), sonst bricht das Team auseinander!',
      flow: ['≤ 150 Personen: Vertrauen & Flurfunk', '> 150 Personen: Grenze geknackt!', 'Harari: Gemeinsame Fiktionen & Kultur', '7 Funktionen: O-S-M-I-K-V-L'],
      points: [
        'Robin Dunbar (~150): Bis ca. 150 Personen funktionieren Gruppen über persönliche Beziehungen, Sprache und informellen Austausch ohne starre Bürokratie.',
        'Yuval Harari („Sapiens / Dr. Fiction“): Ab > 150 Menschen gelingt Kooperation nur durch gemeinsame Fiktionen (Werte, Vision, Marke, Kultur, formale Regeln, Gesetze).',
        '7 Funktionen von Unternehmenskultur (O–S–M–I–K–V–L): Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung, Legitimation.',
        '4 Internationale Regionalmodelle (Steers/Osland): US Investor Model (Shareholder/ROI, kurzfristig) · German Codetermination Model (Stakeholder, Aufsichtsrat & Betriebsrat) · Japanese Keiretsu (Main Bank, Harmonie, langfristige Bindung) · Chinese Family Business (Guanxi, Patriarchat).',
      ],
    },
  ],
  'iuf-7': [
    {
      title: 'Organisationsformen, Mintzberg & Diversity/DEI (Teil Wörz)',
      slideRef: 'Teil Wörz-Hackenberg · Kap. 3–4',
      analogy: '🗺️ Ein Chef vs. zwei Chefs + Spiegel-Falle: Divisional = Einlinie pro Sparte; Matrix = Mehrlinie (2 Chefs!). Und bei DEI gilt Byrne: 5 Klone reden harmonisch, übersehen aber denselben Fehler!',
      flow: ['Funktional / Divisional (Einlinie!) vs. Matrix', 'Center: Cost → Revenue → Profit → Investment', 'Mintzberg: Kein „One fits all“!', 'DEI: Byrne Similarity-Attraction + Dobbin/Kalev'],
      points: [
        'Einlinien-Systeme: Funktional (nach Verrichtung: Silogefahr), Stablinie (Stab berät OHNE Weisungsrecht!), Divisional/Sparten (Einlinie nach Objekt/Region — klare Ergebnisverantwortung!). Mehrliniensystem: Matrix (2 gleichberechtigte Dimensionen — stark, aber Konfliktgefahr!).',
        'Mintzberg: Es gibt KEIN „one fits all“ — die passende Struktur hängt von Größe, Alter, Branche, Umweltdynamik und Kultur ab. Informelle Organisation niemals verbieten (wichtiges Korrektiv!).',
        'DEI & Byrne (Similarity-Attraction): Menschen bevorzugen Ähnliche → Gefahr homogener Echo-Kammern. Diverse Teams sind innovativer, brauchen aber gemeinsame Ziele & psychologische Sicherheit. Dobbin/Kalev: Programme für ALLE öffnen statt Stigma!',
      ],
    },
  ],
  'iuf-8': [
    {
      title: 'Leffers Kap. 5.1: Grundlagen Strategie — Chandler, Mintzberg (5 P), SGE & KKV',
      slideRef: 'Teil Leffers · Kap. 5 Teil 1 (Folien 1–20)',
      analogy: '🏍️ Honda-Überraschung (Mintzberg): Honda plante in den USA riesige Rennmaschinen zu verkaufen — die gingen kaputt. Zufällig liebten Amerikaner die winzigen Super Cubs der Mitarbeiter → emergente Strategie schlug den Plan!',
      flow: ['Beabsichtigt → Bewusst + Emergent (Honda!)', '5 P: Plan · Ploy · Pattern · Position · Perspective', '3 Ebenen: Unternehmen · Geschäftsfeld · Funktion', 'Ziel: KKV (wichtig, wahrgenommen, dauerhaft)'],
      points: [
        'Chandler (1962: Strategie als rationaler Plan) vs. Mintzberg (1987: Muster im Strom von Entscheidungen). Realisierte Strategie = Bewusste + Emergente Strategie (Original-Fall Honda Super Cub 1959–63!).',
        '5 P nach Mintzberg: Plan (VW 2030), Ploy (Kapazitätsausbau ankündigen als Abschreckung), Pattern (IKEA Flachpaket), Position (Aldi/Miele), Perspective (Apple Design-Denkweise).',
        '3 Strategieebenen (Übung Folie 19!): Unternehmensstrategie (Portfolio: Bayer Consumer-Health-Abspaltung, Siemens kauft Altair) · Geschäftsfeldstrategie (Wettbewerb: Ryanair streicht Gratis-Getränke, Mercedes „Value over Volume“) · Funktionalstrategie (VW MQB/MEB, BMW Batteriewerk, dm 1.000 Azubis).',
        'KKV (Backhaus/Voeth): Aus Kundensicht (1) wichtig, (2) wahrgenommen, (3) dauerhaft. 4 SGE-Merkmale: eigene Kunden/Konkurrenz, eigene Strategie, weitgehend unabhängig, eigene Ergebnisverantwortung.',
      ],
    },
  ],
  'iuf-9': [
    {
      title: 'NEU (ELO) Kap. 5.2: Strategische Analyse — PESTEL, VRIO/Xerox, Dynamic Capabilities & SWOT/TOWS',
      slideRef: 'Teil Leffers · Kap. 5 Teil 2 (Folien 1–32)',
      analogy: '🔭 Fernglas + Spiegel + Zeitmaschine: PESTEL/Five Forces schauen raus, VRIO/Dynamic Capabilities in den Spiegel — und Pre-Mortem reist 3 Jahre vorwärts, um den Rückschaufehler (Daimler Truck China!) zu knacken!',
      flow: ['PESTEL (US-Zölle) + Hindsight Bias / Pre-Mortem', 'Five Forces (Streaming) & Strategische Gruppen', 'VRIO (Xerox O=Nein!) & Dynamic Cap. (Netflix)', 'SWOT → TOWS (Mercedes) & Gap (Bayer Xarelto!)'],
      points: [
        'Globale Umwelt: PESTEL (US-Zölle Auto 2025: 2,5 % → +25 % → 15 % EU-Deal; US-Werke BMW/MB/VW im Vorteil), Rückschaufehler / Hindsight Bias (Fischhoff 1975, Fall Daimler Truck China 2022) → Gegenmittel: Pre-Mortem (Klein 2007), Annahmen dokumentieren! Schwache Signale (Ansoff 1975: 2017 Transformer → 2022 ChatGPT) vs. Megatrends (≥25 Jahre).',
        'Branche: Porters Five Forces (Übung Streaming: Netflix/Disney+) & Strategische Gruppen getrennt durch Mobilitätsbarrieren (Lebensmittelhandel: Aldi/Lidl · Edeka/Rewe · Kaufland · Alnatura · Flink).',
        'Unternehmen: Outside-in (Porter) vs. Inside-out (Baum-Metapher Kernkompetenzen: Honda, Canon, Amazon, Trumpf/ASML). VRIO (Barney 1991): Ohne O („Organized“) nur UNGENUTZTER Vorteil (Original-Fall Xerox PARC Maus/GUI → Apple/Microsoft!). Dynamic Capabilities (Teece): Sensing → Seizing → Transforming (Netflix 1997–2023).',
        'Synthese: SWOT (Andrews) → TOWS-Matrix (Weihrich: SO Ausbauen, WO Aufholen, ST Absichern, WT Vermeiden; Beispiel Mercedes-Benz 2026) & Gap-Analyse (Ansoff): Bayers Xarelto-Patentklippe (−1–1,5 Mrd. € 2025, Eylea 2027) = STRATEGISCHE Lücke → neue Pipeline (Nubeqa, Kerendia, Beyonttra)!',
      ],
    },
  ],
  'iuf-10': [
    {
      title: 'NEU (ELO) Kap. 5.3 & Gastvortrag Krones AG: Ansoff, BCG/McKinsey, Porter, Blue Ocean & China-Wettbewerb',
      slideRef: 'Teil Leffers · Kap. 5 Teil 2 (Folien 33–54) + Dr. Plank (Krones AG)',
      analogy: '🌊 Rote Haifischbecken vs. Blauer Ozean + Krones-Dilemma: Galeria landete zwischen den Stühlen; Cirque du Soleil schuf per ERRC einen Blauen Ozean — und Krones entscheidet gegen China-Konkurrenz: Premium über TCO stärken oder Zweitmarke (wie Jungheinrich AntOn / ENGEL WINTEC)!',
      flow: ['Ansoff (Netflix/LEGO) & 80-%-Erfahrungskurve', 'BCG (Apple, 6 Grenzen) & McKinsey (Bayer!)', 'Porter / Outpacing (Toyota/BYD) / ZARA vs Shein', 'Blue Ocean ERRC + Krones 4 China-Optionen'],
      points: [
        'Ansoff (1957): LEGO-Warnung 2004 („back to the brick“) & Netflix-Lösung (Passwort-Ende = Durchdringung · Werbe-Abo/190 Länder = Marktentwicklung · Originals/Sport = Produktentwicklung · Handyspiele = Diversifikation). 80-%-Erfahrungskurve (100 € → 80 € → 64 € → 51 €; 4 Ursachen: Lern-, Skalen-, techn. Fortschritt, Rationalisierung; Grenzen: sinkt nicht automatisch!).',
        'Portfolio: BCG-Matrix (rel. MA > 1 = Marktführer; Apple: Vision Pro = QM, Services = Star, iPhone/Mac = Cash Cow, iPod = Poor Dog; 6 Grenzen inkl. Marktabgrenzung BMW & Verbundeffekte!) & McKinsey-Portfolio (9 Felder: Übung Bayer Pharma / Crop Science / Consumer Health — Aufspaltung?).',
        'Wettbewerb: Porter (Kostenführer, Differenzierung, Fokus; „Stuck in the Middle“ = Galeria 3 Insolvenzen), Outpacing (Gilbert/Strebel: Toyota→Lexus, BYD→Denza), Wertkette & „Fit“ (Ryanair vs. Lufthansa, ZARA Hybrid vs. Shein extrem schnelle Kostenführerschaft 100–200 Stück) & Blue Ocean ERRC (Cirque du Soleil, Nintendo Wii, Nespresso).',
        'Gastvortrag Dr. Josef Plank (Krones AG, 13.11.2026): 3 China-Treiber (Überkapazitäten, Auslands-Margen, 15. Fünfjahresplan 2026–2030) → 4 Premium-Strategiefelder (Infront): (1) Upgrade Premium (TCO = CAPEX + OPEX), (2) Grow into Value Segment (Jungheinrich „AntOn“ & ENGEL „WINTEC“!), (3) Reinvent Premium (Pay-per-use), (4) New Business Areas (Software/Ökosysteme).',
      ],
    },
  ],

  // ============================================================================
  // PRM – PROJECT MANAGEMENT (Prof. Dr. Sabine Jaritz · Topics 1–15)
  // ============================================================================
  'prm-1': [
    {
      title: 'Topics 1–3: Ambidexterity, Stacey Matrix, Gemino & Agile Tree',
      slideRef: 'PRM Topics 01–03 · Mock Exam #1',
      analogy: '🌳 Agile Tree: Wer nur Sprints & Standups einführt (Äste & Blätter), aber Chefs weiter alles befehlen lässt, hat einen Baum ohne Wurzeln (Mindset & Vertrauen) — er kippt sofort um!',
      flow: ['What (Einigkeit?) × How (Technik klar?)', 'Simple → Wasserfall · Complex → Agil', 'Gemino: Hybrid & Agil top bei Stakeholder Success', 'Simplicity = Wert zuerst, Unnötiges weglassen!'],
      points: [
        'Organizational Ambidexterity: Gleichzeitig schnell & innovativ (Explore = Project Portfolio Management) UND effizient & skalierend (Exploit = Operations Management).',
        'Iron Triangle umgedreht: Traditionell = Scope fix, Zeit & Kosten geschätzt (plan-driven). Agil = Zeit & Kosten fix, Scope flexibel (value-driven).',
        'Stacey Matrix: Achse 1 = Agreement („What“ / Anforderungen), Achse 2 = Certainty („How“ / Technologie). Simple → Traditional; Complicated → Trad/Agile; Complex → Agile (Scrum); Anarchy → erst Klarheit schaffen!',
        'Gemino et al. (2021, 477 Projekte, 52,2 % Hybrid): Kein signifikanter Unterschied bei Budget/Zeit & Scope/Qualität; Agile & Hybrid schlagen Traditional signifikant bei Stakeholder Success (Hybrid = „maturing of PM“, keine schlechte 2. Wahl!).',
        'Agile Tree (Boris Gloger): Boden = Mindset (Wachstum/Dweck), Wurzeln = Values, Stamm = Principles, Äste = Frameworks (Scrum), Blätter = Practices (Daily, Board). Jaritz-Klassiker: Sprints einführen ohne Vertrauen/Mindset scheitert an schwachen Wurzeln!',
        'Manifesto Principle 10 („Simplicity – maximizing the amount of work not done“): Wert zuerst über PO-Priorisierung & kurze Feedback-Zyklen — NICHT „möglichst wenige PBIs auswählen“!',
      ],
    },
  ],
  'prm-2': [
    {
      title: 'Topic 4: Scrum Guide 2020 — Alle Rollen, Events, Artefakte & PSM-I-Fallen',
      slideRef: 'PRM Topic 04a–04c · Scrum Guide 2020 (EN)',
      analogy: '🏈 American Football: Der Product Owner wählt den Spielzug (WAS), die Developers spielen ihn selbstständig aus (WIE), und der Scrum Master ist der Coach an der Seitenlinie — er trägt nie den Ball!',
      flow: ['PO = Was & Wert (bricht als EINZIGER ab!)', 'Developers = Wie, Sizing & Sprint Backlog', 'SM = Coach & Barrieren weg (leitet NICHT Daily!)', 'Nicht Done = zurück ins Product Backlog!'],
      points: [
        'Bei Widerspruch zwischen Folie und Scrum Guide 2020 gilt IMMER der Guide! Teamgröße: „typically 10 or fewer people“ (NICHT die alte Folie „8 or less“!). DoD erstellt das Scrum Team (nicht „Development Team“!).',
        '3 Accountabilities: Product Owner (1 Person, kein Komitee! Maximiert Wert, ordnet Product Backlog, EINZIGER der einen Sprint abbrechen darf wenn Sprint Goal obsolet!). Developers (erstellen Sprint Backlog, schätzen/Sizing, liefern Done Increment). Scrum Master (Servant Leader, coacht Team/PO/Org — leitet NICHT das Daily, weist KEINE Tasks zu!).',
        '3 Artefakte & ihre Commitments: Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Increment → Definition of Done (DoD). Nicht Done = kein Increment → zurück ins Product Backlog!',
        '5 Events & Maximal-Timeboxes (Monats-Sprint): Sprint (Container ≤ 1 Monat), Sprint Planning (max. 8 h), Daily Scrum (max. 15 Min — nur für Developers!), Sprint Review (max. 4 h — KEIN Release-Gate!), Sprint Retrospective (max. 3 h). Refinement ist eine laufende Aktivität, KEIN Event!',
        'Scrum Velocity (Topic 04c): Zählt NUR komplett fertige (Done) Story Points pro Sprint — niemals geplante SP oder „80 % fertige“ Items!',
        'Original Mock Exam #2 (12.11.2026) Fallen: „Wie viel Arbeit im Sprint“ = Development Team (NIE SM!) · „Arbeit am Sprint-Ende abnehmen/ablehnen“ = Product Owner (NIE Stakeholder!) · „Product Backlog Refinement verantwortlich“ = Product Owner! Story-Karte (2 Elemente): Links = User Story (As a [role], I want [goal], so that [benefit] · INVEST) · Rechts = Acceptance Criteria (Confirmation, testbar via Given-When-Then — NICHT der „so that“-Satz!).',
      ],
    },
  ],
  'prm-3': [
    {
      title: 'Topics 5–6: Kanban, Scrumban & Skalierung (SAFe, Scrum@Scale, SoS)',
      slideRef: 'PRM Topics 05–06 & vhb-Module',
      analogy: '🛣️ Autobahn-Stau (Kanban WIP-Limit): Wenn zu viele Autos gleichzeitig drauf sind, steht alles. Ein WIP-Limit lässt erst das nächste Ticket rein, wenn vorne eins fertig ist — alles fließt doppelt so schnell!',
      flow: ['Workflow visualisieren', 'WIP-Limit setzen (kein Multitasking!)', 'Pull-Prinzip statt Push', 'Lead Time & Durchsatz messen'],
      points: [
        'Kanban: Kontinuierlicher Flow (Pull-Prinzip), Workflow visualisieren, WIP-Limits pro Spalte (stoppt Multitasking!), Lead Time & Durchsatz optimieren. KEINE Sprints, KEINE vorgeschriebenen Rollen! Ideal für Support/Operations.',
        'Scrumban: Kombiniert kurze Iterationen (≤ 2 Wochen) + On-Demand-Planning (Trigger + Work Freeze + 1J/6M/3M Planning Buckets) mit Kanban-WIP-Limits — weiterhin ohne starre Scrum-Rollen.',
        'Skalierung: SAFe (Enterprise, Agile Release Train 50–125 Personen, Release Train Engineer RTE), Scrum@Scale (SM Cycle = How mit EAT + PO Cycle = What mit EMS), Scrum of Scrums (leichtgewichtige Koordination über Ambassadors).',
      ],
    },
  ],
  'prm-4': [
    {
      title: 'Topics 7–9: Consulting Tools (SCQA, NPS), Change (Lewin, ADKAR) & OKR',
      slideRef: 'PRM Topics 07–09',
      analogy: '🚧 Gartenschlauch-Knick (ADKAR Barrier Point): Wenn der Schlauch bei Desire (Stelle 2) abgeknickt ist, bringt es null, hinten bei Reinforcement (Stelle 5) zu drücken — erst den ERSTEN Knick ≤ 3 von links lösen!',
      flow: ['Awareness (verstehen)', 'Desire (wollen!)', 'Knowledge (wissen)', 'Ability (können) → Reinforcement'],
      points: [
        'SCQA (Barbara Minto / McKinsey): Situation → Complication → Question → Answer. Strukturpyramide für knackige Management-Empfehlungen.',
        'NPS = % Promoters (9–10) − % Detractors (0–6); Passive (7–8) werden ignoriert. Skala −100 bis +100.',
        'Lewin (Organisation: Unfreeze → Change → Refreeze) vs. ADKAR (Individuum: Awareness → Desire → Knowledge → Ability → Reinforcement). ADKAR Barrier-Point-Regel: IMMER beim ERSTEN Wert ≤ 3 von links eingreifen (nicht beim absolut kleinsten Wert weiter rechts!).',
        'OKR: Objective = qualitativ, inspirierend, OHNE Zahl; Key Results = konkret messbar MIT Zahl (max. 3–5 pro Objective, 3-Monats-Zyklus, ca. 40 % top-down / 60 % bottom-up, 70 % Zielerreichung bei Stretch Goals gilt schon als Erfolg!).',
      ],
    },
  ],
  'prm-5': [
    {
      title: 'Topics 10–13: Monitoring, Earned Value (EVM), PMO & Portfolio (NPV)',
      slideRef: 'PRM Topics 10–13 & vhb EVM/PMO',
      analogy: '⛽ Tacho & Tank (EVM): EV (Earned Value) ist immer vorne — wie deine echt gefahrenen Kilometer! Vergleiche EV mit AC (Spritkosten = CPI) und EV mit PV (Zeitplan = SPI). Unter 1,0 = Alarm!',
      flow: ['EV = % fertig × BAC', 'CPI = EV ÷ AC (< 1 = zu teuer!)', 'SPI = EV ÷ PV (< 1 = zu langsam!)', 'EAC = BAC ÷ CPI (Endkosten)'],
      points: [
        'Meilensteintrendanalyse (MTA): Steigende Kurve = Terminverzug! Ampel-System: Grün = im Plan, Gelb = im Projektteam lösbar, Rot = Eskalation ans Steering Committee nötig! Degree of Implementation (DoI): Stufe 4 = Maßnahme umgesetzt, Stufe 5 = wirtschaftliche Wirkung realisiert!',
        'Earned Value Management (EV steht IMMER vorne!): CV = EV − AC, SV = EV − PV, CPI = EV ÷ AC, SPI = EV ÷ PV, EAC = BAC ÷ CPI. Merke: CV/SV < 0 bzw. CPI/SPI < 1 = SCHLECHT (zu teuer / zu langsam)!',
        'PMO (dauerhafte Organisationseinheit für Governance/Standards; Supportive, Controlling oder Directive) vs. Project Office (temporär für EIN einzelnes Großprojekt).',
        'Portfolio Management: NPV = −I₀ + Σ CF_t / (1 + k)^t (Investitionsjahr = t₀, Folgejahr = t₁!). Matheson-Matrix: Pearl (hoch/hoch), Oyster (niedrig/hoch), Bread & Butter (hoch/niedrig), White Elephant (niedrig/niedrig → abbrechen!).',
      ],
    },
  ],
  'prm-6': [
    {
      title: 'Topics 14–15: Design Thinking (Chow ELO 03.12., Abduction, Interviews) & Zertifizierungen',
      slideRef: 'PRM Topics 14–15 · Prof. Chow ELO 03.12. / Dunne & Martin / Reinecke',
      analogy: '🧑‍🍳 Speisekarte vs. Neues Gericht (Dunne & Martin): Decision Attitude wählt das beste Gericht aus 3 auf der Karte. Design Attitude (Abduktion) geht in die Küche und erfindet ein völlig neues Gericht!',
      flow: ['Empathize (Stories statt „usually“!)', 'Define (POV ohne Lösung + HMW!)', 'Ideate (Abduktion: neue Ideen)', 'Prototype (Show don’t tell) → Test'],
      points: [
        'Stanford d.school 5 Modi (iterativ!) + 5 HP D-School Pillars (Chow ELO 03.12.): Human-centered Design, Experimentation & prototyping, Bias towards action, Show don’t tell, Power of iteration. Wallet Challenge = 10-Schritte-Bootcamp!',
        'Close-ended vs. Open-ended Questions & Reinecke (2016): Open-ended („How might we…“) lässt Problem UND Lösung offen. Market Research = Business POV, große Zahlen-Stichproben vs. Design Thinking = End-User POV, kleine fokussierte Stichproben, verborgene emotionale Insights.',
        'Empathetic Interview Tips (Chow Folie 8): Kurze offene Fragen, nach Geschichten fragen („When was the last time…“ statt „usually“!), wiederholt „Why?“, eine Frage auf einmal, Stille aushalten, Körpersprache & Widersprüche beobachten!',
        'Dunne & Martin (Abduktion = „logic of what might be“), De Koning (Co-Creation: Invite → Share → Combine → Select → Continue) & Zertifizierungen: De-facto (PMBOK, ICB 4.0, PRINCE2) vs. De-jure (DIN 69900/1, ISO 21500). PSM I = 80 Fragen, 60 Min, 85 %.',
      ],
    },
  ],

  // ============================================================================
  // CC – CORPORATE COMMUNICATIONS (Prof. Dr. Claudia Wörz-Hackenberg · EN)
  // ============================================================================
  'cc-1': [
    {
      title: 'Chapters 1–2: Identity, Image, Reputation & Communication Model',
      slideRef: 'CC Script Ch. 1–2 (Cornelissen)',
      analogy: '📸 Self-Portrait vs. Polaroid vs. Photo Album: Identity = what you send out. Image = one instant snapshot in the receiver’s head. Reputation = the whole photo album built over years!',
      flow: ['Identity (sent by firm)', 'Channel + Noise', 'Receiver decodes (Field of Experience)', 'Image (now) → Reputation (over time)'],
      points: [
        'Corporate Identity = internal self-presentation (behavior, communication, symbolism). Corporate Image = immediate mental picture held by stakeholders right now. Corporate Reputation = collective value judgement evolving over time (can be damaged by misinformation!).',
        'Communication Model: Sender encodes message → Channel → Receiver decodes inside their OWN field of experience → Feedback (Noise can distort every stage!). Because decoding happens in the receiver’s head, firms can influence but NEVER fully control image or reputation.',
        'Traditional Media (one-to-many broadcasting, high sender control) vs. New Media (many-to-many crowd-casting, interactive, messy, emergent, peer-to-peer word-of-mouth).',
      ],
    },
  ],
  'cc-2': [
    {
      title: 'Chapters 3–4: Stakeholder Salience Model & Media Relations',
      slideRef: 'CC Script Ch. 3–4 (Mitchell, Agle & Wood)',
      analogy: '📢 Megaphone Effect: Local residents have Legitimacy + Urgency (Dependent). The moment journalists hand them a megaphone (Power!), they jump straight to Definitive — answer immediately!',
      flow: ['Power + Legitimacy + Urgency', '1 = Latent · 2 = Expectant', 'Dependent + Media Power → Definitive!', 'Immediate executive action!'],
      points: [
        'Stakeholder Salience Model: 3 attributes — Power, Legitimacy, Urgency. 1 attribute = Latent (Dormant/Discretionary/Demanding); 2 attributes = Expectant (Dominant, Dangerous, Dependent); all 3 = Definitive (MUST engage immediately!).',
        'Classic Exam Case: Local residents (Legitimacy + Urgency = Dependent) gain media coverage → acquire Power → immediately turn into Definitive stakeholders!',
        'Media Relations: Journalists seek news values (timeliness, proximity, conflict, prominence, human interest). Proactive relationship building beats reactive firefighting.',
      ],
    },
  ],
  'cc-3': [
    {
      title: 'Chapter 5: Issues vs. Crisis Management & 4 Non-Culpable Options',
      slideRef: 'CC Script Ch. 5 · Slide 44',
      analogy: '🔥 Smoke Detector vs. Fire Brigade: Issues Management hears the smoke alarm early (proactive). Crisis Management fights the flames right now (reactive) — if YOU lit the fire, apologize & fix it (Bridging)!',
      flow: ['Issue (proactive) vs. Crisis (reactive)', 'Check Culpability!', 'Culpable → Apologize + Compensate (Bridging)', 'Not Culpable → 4 Slide-44 Options'],
      points: [
        'Issues Management = proactive early detection & pre-emption before a topic escalates. Crisis Management = reactive, immediate damage limitation once an event hits.',
        'Culpability determines response: If the company IS culpable → Bridging (accept responsibility, apologize sincerely, compensate, visible corrective action; NEVER deny/buffer!).',
        '4 Response Options when NOT culpable (Slide 44!): (1) Denial/Refutation with facts, (2) Excuse/Explaining lack of control, (3) Scapegoating/Shifting blame only if provable, (4) Sympathy & voluntary support without admitting legal guilt.',
      ],
    },
  ],
  'cc-4': [
    {
      title: 'Chapters 6–8: Disinformation, AI in CC, CSR, Greenwashing & Greenhushing',
      slideRef: 'CC Script Ch. 6–8 · HBR Readings',
      analogy: '🌱 Loud Fake vs. Silent Good: Greenwashing brags without doing; Greenhushing does good ESG work (85 %) but hides it in silence (only 16 % speak up) — wasting trust & transparency!',
      flow: ['False without intent = Misinformation', 'Deliberate lie = Disinformation (INTENT!)', 'Greenwashing = say > do', 'Greenhushing = do > say (85 % vs 16 %)'],
      points: [
        'Misinformation (false without malicious intent) vs. Disinformation (deliberate deception — exact divider is INTENT!). 3 Threat Actors: Trolls, Profiteers, Foreign Flags. 3 Defenses: Social listening, active direct communication, anchoring responsibility in SENIOR management!',
        'AI in CC (Davenport & Mittal, HBR 2022): Accelerates content drafting & personalization, but risks hallucinations, loss of authenticity, and copyright/trust erosion — human editorial oversight stays mandatory.',
        'Greenwashing (promotional CSR: say more than you do) vs. Greenhushing (Hawkins & Cooper, HBR 2025: do more than you say — 85 % maintain/expand ESG, only 16 % reaffirm publicly to avoid political backlash → violates transparency & wastes reputation potential!).',
      ],
    },
  ],
  'cc-5': [
    {
      title: 'Chapters 9–10: Employee Communication & Intercultural CC',
      slideRef: 'CC Script Ch. 9–10',
      analogy: '📻 Wrong Radio Frequency: Sending an intranet PDF to factory shift workers without PCs is like broadcasting on FM when they listen on Bluetooth — channels must exist in BOTH Culture A & Culture B!',
      flow: ['5 Employee Goals (M-E-F-A-K)', 'No universal channel → tailored mix', 'Culture A ↔ Culture B (not just nationality!)', 'Shared channels avoid decoding noise'],
      points: [
        '5 Goals of Employee Communication: (1) Driving motivation, (2) Creating emotions, (3) Getting feedback, (4) Creating awareness, (5) Building knowledge. Employees are powerful brand advocates!',
        'No universal channel solution: Diverse workforces (e.g., shift factory workers vs. desk office staff) require a tailored multi-directional mix of digital & traditional channels.',
        'Cultures & Communication (Ch. 10): Fields of experience become Culture A & Culture B. Culture extends far beyond nationality (corporate, departmental, professional, generational cultures!). Channels must be shared by BOTH cultures to prevent decoding failure.',
      ],
    },
  ],

  // ============================================================================
  // UPS – UNTERNEHMENSPLANSPIEL (TOPSIM COPYFIX AG · LU 1–6 + Teamrollen)
  // ============================================================================
  'ups-1': [
    {
      title: 'LU 1: Bilanz, GuV & TOPSIM-Steuerregel (40 % auf EBT)',
      slideRef: 'UPS Lernunterlage 1 · COPYFIX AG',
      analogy: '📸 Foto vs. Film: Die Bilanz ist ein Foto am 31.12. (Was gehört mir = Aktiva, woher kommt das Geld = Passiva). Die GuV ist der Film über das ganze Jahr (Umsatz − Aufwand = PÜ).',
      flow: ['Aktiva = Passiva (EK + FK)', 'EBT = BE − Zinsen', 'Steuer = 40 % × EBT', 'PÜ = 60 % × EBT · Mindestkasse 0,10 MEUR'],
      points: [
        'Bilanzgleichung: Aktiva (Mittelverwendung: Anlagevermögen + Umlaufvermögen [Vorräte, Forderungen, Kasse]) = Passiva (Mittelherkunft: Eigenkapital [gez. Kapital, Rücklagen, PÜ] + Fremdkapital [Rückstellungen, Verbindlichkeiten]).',
        'Bilanz = Zeitpunktbetrachtung (Stichtag 31.12.); GuV = Zeitraumrechnung (1 Geschäftsjahr).',
        'TOPSIM-Regeln: Steuersatz = 40 % auf EBT (bei positivem EBT ⇒ PÜ = 60 % × EBT). Mindestkasse = 0,10 MEUR (darunter automatischer teurer Überziehungskredit!).',
      ],
    },
  ],
  'ups-2': [
    {
      title: 'LU 2: GKV vs. UKV — Immer dasselbe Betriebsergebnis!',
      slideRef: 'UPS Lernunterlage 2',
      analogy: '🔄 Zwei Wege zum selben Gipfel: GKV zählt alles, was die Fabrik gebaut hat (+Bestandserhöhung). UKV zählt nur, was wirklich verkauft wurde (HKU = HK − Bestandserhöhung). Ergebnis ist IMMER identisch!',
      flow: ['GKV: Umsatz + BV − Gesamtkosten', 'UKV: Umsatz − HKU − F&E − Vertr − Verw', 'HKU = HK − BV (Vorzeichen dreht sich!)', 'BE (GKV) === BE (UKV)!'],
      points: [
        'Gesamtkostenverfahren (GKV, produktionsorientiert): Umsatz + Bestandserhöhung (oder − Bestandsminderung) − alle primären Kosten (Material, Personal, AfA, sonstiger Aufwand) = Betriebsergebnis.',
        'Umsatzkostenverfahren (UKV, absatzorientiert): Umsatz − Herstellkosten des Umsatzes (HKU) − F&E − Vertrieb − Verwaltung = exakt dasselbe Betriebsergebnis!',
        'Vorzeichen-Falle Nr. 1: Eine Bestandserhöhung wird im GKV ADDIERT (+BV), bei der Berechnung der HKU im UKV dagegen ABGEZOGEN (HKU = HK − BV)!',
      ],
    },
  ],
  'ups-3': [
    {
      title: 'LU 3 & 4: Herstellkosten, Selbstkosten & Gewichtete Ø-Lagerbewertung',
      slideRef: 'UPS Lernunterlagen 3–4',
      analogy: '🪣 Misch-Eimer (Ø-Lagerbewertung): Altes Wasser (AB) + neues Wasser (Produktion) kommen in denselben Eimer → du teilst Gesamtwert durch Gesamtstückzahl = gewichteter Durchschnittspreis!',
      flow: ['HK ÷ PRODUZIERTE Menge', 'HKU & SK ÷ ABGESETZTE Menge!', 'Ø-Satz = (W_AB + W_Zug) ÷ (M_AB + M_Zug)', 'BV = Endbestand × Ø − Wert AB'],
      points: [
        'Stückkosten-Falle (extrem klausurrelevant!): Herstellkosten (HK) geteilt durch PRODUZIERTE Menge! Herstellkosten des Umsatzes (HKU) und Selbstkosten (SK = HKU + F&E + Vertrieb + Verwaltung) geteilt durch ABGESETZTE Menge!',
        'Gewichteter Durchschnittssatz im Fertigwarenlager: Ø-Satz = (Wert Anfangsbestand + Wert Zugang aus Produktion) ÷ (Menge Anfangsbestand + Menge Zugang).',
        'Bestandsveränderung (BV) = (Endbestand × Ø-Satz) − Wert Anfangsbestand.',
      ],
    },
  ],
  'ups-4': [
    {
      title: 'LU 5: Mehrstufige Deckungsbeitragsrechnung (DB I–V) & Break-Even',
      slideRef: 'UPS Lernunterlage 5',
      analogy: '🪜 5-Stufen-Treppe: Erst die direkten Stückkosten runter (= DB I), dann Stück für Stück Produkt-, Werbe-, Entwicklungs- und Firmen-Fixkosten abziehen — ganz unten bei DB V steht exakt dein Betriebsergebnis!',
      flow: ['Umsatz − K_var = DB I', '− Erzeugnisfix = DB II', '− Werbung = DB III · − Entw. = DB IV', '− F&E/Vertr/Verw = DB V (= BE!)'],
      points: [
        'DB I = Umsatz − variable Kosten (var. Material, var. Fertigung, Transport). Großabnehmer-Falle: Beim Großabnehmer zahlt der Kunde den Transport selbst → 0 € Transportkosten!',
        'Treppe ohne Schlüsselung: DB I − Erzeugnisfixkosten (fix Mat/Fert) = DB II; − Werbung = DB III; − Entwicklung = DB IV; − Forschung/Vertrieb/Verwaltung = DB V (= Betriebsergebnis!).',
        'Entscheidungsregeln: Negativer DB I → Produkt sofort streichen! Positiver DB I, aber negativer DB II → nur streichen, wenn die Erzeugnisfixkosten wirklich kurzfristig abbaubar sind! Bei Engpass entscheidet der relative DB (= db/Stück ÷ Engpasszeit)!',
      ],
    },
  ],
  'ups-5': [
    {
      title: 'LU 6 (Quiz nächste Woche!): Cash-Flow (§ 297 HGB, A/B/C, 5 Planspiel-Hebel)',
      slideRef: 'UPS Lernunterlage 6 · Alle 11 Prof-Folien',
      analogy: '💵 Kasse statt Papiergewinn: Abschreibungen ziehen Gewinn ab, ohne dass 1 € vom Konto geht (+AfA!). Steht mehr Ware im Lager (+Vorräte), liegt dein Bargeld im Regal (−Cash)!',
      flow: ['A: PÜ + AfA − Zuschr. ± Rückst − ΔVorr − ΔFord', 'B: Investitionen (meist stark −)', 'Free CF = A + B (≠ Δ Kasse!)', 'Δ Kasse = A + B + C (Kredite/Dividende)'],
      points: [
        'Einordnung: Externes Rechnungswesen (Teil des Jahresabschlusses; Pflicht für Konzerne nach § 297 Abs. 1 HGB). Misst Ertrags-, Finanz- und Innenfinanzierungskraft!',
        'Indirekte Methode (Operativer CF = A): Start beim Periodenüberschuss PÜ + AfA − Zuschreibungen + ΔRückstellungen (Erhöhung +, Abbau −) − ΔVorräte (Aufbau bindet Cash = −, Abbau setzt Cash frei = +!) − ΔForderungen (Steigen = −, Sinken = +) + ΔVerbindlichkeiten.',
        'Free Cash-Flow = A (Operativ) + B (Investitionen, meist stark negativ). Veränderung der Kasse (Δ Kasse) = A + B + C (Finanzierung: Kredite +, Tilgung/Dividenden −). Falle: Free CF ≠ Δ Kasse!',
        'Die 5 Liquiditätshebel im Planspiel: (1) Lager abbauen, (2) Preis/Marge optimieren, (3) Investitionen sauber timen, (4) Kredite rechtzeitig langfristig aufnehmen (Überziehungskredit vermeiden!), (5) Dividende maßvoll halten.',
      ],
    },
  ],
  'ups-6': [
    {
      title: 'Teamrollen nach Belbin (3×3) & Spielbetrieb Aufgabe P1 (Image-/Werbevideo)',
      slideRef: 'UPS Teamrollen-Vorlesung + NEU ELO Aufgabe P1',
      analogy: '⚽ Traum-Mannschaft (3×3) + 60-Sekunden-Pitch: Im Team brauchst du Denker, Umsetzer & Kommunikatoren — und im P1-Video genau 60 s (±10 %) mit max. 2 klaren USPs für den Bürofachhandel!',
      flow: ['3 Wissen: Erfinder · Beobachter · Spezialist', '3 Handlung: Macher · Umsetzer · Perfektionist', '3 Komm.: Koordinator · Teamarb. · Weichenst.', 'Aufgabe P1: 60 s (±10 %), max. 2 USPs, >10 % → Bonus!'],
      points: [
        '3 Wissensorientierte Rollen (Denken): Erfinder (kreativ), Beobachter (analytisch-kritisch), Spezialist (tiefes Fachwissen).',
        '3 Handlungsorientierte Rollen (Tun): Macher (treibt an), Umsetzer (diszipliniert/strukturiert), Perfektionist (prüft Details & Fristen).',
        '3 Kommunikationsorientierte Rollen (Menschen): Koordinator (moderiert/delegiert), Teamarbeiter (Harmonie/Empathie), Weichensteller (Netzwerk/Impulse von außen).',
        'NEU (ELO Aufgabe P1 – Image-/Werbevideo): exakt 60 s (±10 % = 54–66 s), max. 2 USPs, Zielgruppe B2B (Bürofachhandel/Unternehmen), 10 Merkmale guter Werbung. Plenum-Voting >10 % → Bekanntheits-Bonus in Markt 1; Zeit-/Fristverstoß = −0,5 Notenmalus!',
      ],
    },
  ],
};
