// Jede WP-Wirkungskette in klaren, kurzen Einzelschritten — ohne Textwand!
// Jeder Schritt hat:
//   sym:   exakte Vorlesungs-Notation (↑ / ↓)
//   title: kurze Überschrift in Alltagssprache
//   text:  1–2 ganz einfache Sätze, die genau diesen Schritt erklären

export const STEP_BY_STEP_CHAINS = [
  {
    id: 'wp-pigou',
    group: 'Marktversagen',
    title: 'Negative Externalität & Pigou-Steuer',
    subtitle: 'Warum Umweltverschmutzung ohne Staat zu viel wird – und wie die Steuer hilft',
    steps: [
      {
        sym: 'EGK > 0',
        title: 'Es entsteht ein Schaden für Dritte',
        text: 'Eine Fabrik produziert z. B. Benzin oder Chemie und stößt Abgase aus. Diesen Schaden (EGK) tragen andere Menschen – die Firma zahlt dafür nichts.',
      },
      {
        sym: 'GK < SGK (= GK + EGK)',
        title: 'Private Kosten sind zu niedrig',
        text: 'Die Firma rechnet nur ihre eigenen Kosten (GK). Die echten Kosten für die ganze Gesellschaft (SGK) liegen aber um den Umweltschaden EGK höher.',
      },
      {
        sym: 'x_M > x* & p_M < p* (WLV ↑)',
        title: 'Der Markt produziert zu viel & zu billig',
        text: 'Weil der Umweltschaden nicht im Preis steckt, ist das Produkt zu billig (p_M). Deshalb kaufen und produzieren alle zu viel (x_M > x*) – es entsteht ein Wohlfahrtsverlust (WLV).',
      },
      {
        sym: 'Pigou-Steuer t = EGK ↑',
        title: 'Der Staat schlägt den Schaden als Steuer auf',
        text: 'Der Staat verlangt pro Stück genau so viel Steuer (t), wie der Umweltschaden (EGK) beträgt. Jetzt muss der Verursacher den Schaden selbst zahlen.',
      },
      {
        sym: 'GK schiebt auf SGK',
        title: 'Die Angebotskurve wandert nach oben',
        text: 'Jedes Stück ist für die Firma jetzt um t teurer. Deshalb verschiebt sich die Angebotskurve A = GK parallel nach oben auf die sozialen Kosten SGK.',
      },
      {
        sym: 'p ↑ & x ↓ ⇒ E*',
        title: 'Preis steigt, Menge sinkt aufs Optimum',
        text: 'Das Produkt wird teurer (p_M → p*), die Leute kaufen weniger (x_M → x*). Der Schaden ist eingepreist und der Wohlfahrtsverlust verschwindet (Punkt E*).',
      },
    ],
    trap: 'Coase-Theorem gilt nur bei 0 Transaktionskosten (wenige Personen). Bei CO₂ mit Millionen Menschen braucht man Pigou-Steuer (fixiert Preis) oder Zertifikatehandel (fixiert Menge).',
  },
  {
    id: 'wp-pigou-pos',
    group: 'Marktversagen',
    title: 'Positiver externer Effekt & Pigou-Subvention',
    subtitle: 'Warum Impfungen oder Bildung ohne Staat zu wenig genutzt werden',
    steps: [
      {
        sym: 'EGN > 0',
        title: 'Andere profitieren kostenlos mit',
        text: 'Wenn du dich impfen lässt oder eine Solaranlage baust, hilfst du auch anderen (Herdenschutz, besseres Klima). Das ist der externe Grenznutzen (EGN).',
      },
      {
        sym: 'GN < SGN (= GN + EGN)',
        title: 'Der Nutzen für alle ist höher als deiner allein',
        text: 'Im Markt schaut jeder nur auf seinen eigenen Nutzen (GN). Der echte Nutzen für die ganze Gesellschaft (SGN) ist aber um EGN größer.',
      },
      {
        sym: 'x_M < x* (Unterversorgung, WLV ↑)',
        title: 'Es wird zu wenig gekauft',
        text: 'Weil niemand für den Nutzen der anderen bezahlt wird, kaufen zu wenige Menschen das Produkt (x_M < x*). Der Gesellschaft entgeht Wohlstand (WLV).',
      },
      {
        sym: 'Subvention s = EGN ↑',
        title: 'Der Staat gibt einen Zuschuss',
        text: 'Der Staat zahlt pro Stück genau den externen Nutzen als Zuschuss (s = EGN). Dadurch wird das Produkt für Käufer attraktiver.',
      },
      {
        sym: 'GN schiebt auf SGN',
        title: 'Die Nachfragekurve wandert nach oben',
        text: 'Mit dem Zuschuss steigt die Zahlungsbereitschaft. Die Nachfragekurve schiebt sich nach oben auf SGN (hier bewegt sich die Nachfrage, nicht das Angebot!).',
      },
      {
        sym: 'x ↑ (x_M → x*) ⇒ E*',
        title: 'Menge steigt aufs Optimum',
        text: 'Es wird mehr geimpft/gebildet/gebaut, bis die optimale Menge x* im Punkt E* erreicht ist.',
      },
    ],
    trap: 'EGN ist schwer messbar (kein Marktpreis) → Risiko von Mitnahmeeffekten (Leute kriegen Geld, obwohl sie es sowieso gekauft hätten).',
  },
  {
    id: 'wp-phillips',
    group: 'Konjunktur & Inflation',
    title: 'Phillips-Kurve (Kurz- vs. Langfristig)',
    subtitle: 'Warum Staatsausgaben Jobs nur kurzfristig retten – und langfristig nur Inflation bleibt',
    steps: [
      {
        sym: 'G ↑ oder M ↑',
        title: 'Staat oder EZB geben Gas',
        text: 'Der Staat gibt mehr Geld aus (G ↑) oder die EZB erhöht die Geldmenge (M ↑). Die Nachfrage in der Wirtschaft steigt.',
      },
      {
        sym: 'π ↑ (> πᵉ)',
        title: 'Preise steigen überraschend',
        text: 'Durch die hohe Nachfrage steigen die Preise (Inflation π) stärker, als die Arbeitnehmer es erwartet haben (πᵉ).',
      },
      {
        sym: 'Reallohn w/p ↓ ⇒ u ↓ (A → B)',
        title: 'Kurzfristig sinkt die Arbeitslosigkeit',
        text: 'Tariflöhne (w) sind kurzfristig fest. Weil Preise (p) steigen, wird Arbeit für Firmen real billiger (w/p ↓) → Firmen stellen ein, Arbeitslosigkeit u sinkt (Bewegung A → B auf PK₁).',
      },
      {
        sym: 'Arbeitnehmer merken π ↑ ⇒ πᵉ ↑',
        title: 'Die Überraschung fliegt auf',
        text: 'Beim nächsten Einkauf merken alle: Mein Lohn ist weniger wert. Die Inflationserwartung (πᵉ) steigt.',
      },
      {
        sym: 'w ↑ ⇒ w/p ↑',
        title: 'Höhere Löhne werden gefordert',
        text: 'In der nächsten Tarifrunde fordern Gewerkschaften höhere Löhne (w ↑). Arbeit wird für Firmen wieder teurer.',
      },
      {
        sym: 'u zurück auf u* (B → C: PK₁ → PK₂)',
        title: 'Langfristig: gleiche Jobs, höhere Inflation',
        text: 'Firmen bauen die extra Stellen wieder ab. Die ganze Kurve rutscht nach oben (PK₂). Arbeitslosigkeit ist wieder bei u*, nur die Inflation bleibt dauerhaft höher.',
      },
    ],
    trap: 'Langfristig ist die Phillips-Kurve SENKRECHT bei u* (NAIRU) – es gibt keinen dauerhaften Tausch „mehr Inflation = weniger Arbeitslose“!',
  },
  {
    id: 'wp-am-keyn',
    group: 'Keynes vs. Neoklassik',
    title: 'Keynesianischer Arbeitsmarkt (Nachfrage-Knick)',
    subtitle: 'Warum Lohnsenkungen in einer Rezession laut Keynes alles noch schlimmer machen',
    steps: [
      {
        sym: 'Güternachfrage Yᵈ ↓',
        title: 'Krise: Kunden kaufen weniger',
        text: 'In einer Rezession haben Menschen und Firmen Angst und sparen. Aufträge brechen weg.',
      },
      {
        sym: 'Nᵈ knickt bei N₀ᵁᴮ senkrecht ab',
        title: 'Firmen stellen niemanden extra ein',
        text: 'Ohne Kunden brauchen Firmen keine zusätzlichen Mitarbeiter – selbst wenn Löhne niedrig wären. Die Arbeitsnachfrage Nᵈ knickt wie eine Wand nach unten ab.',
      },
      {
        sym: 'Lohnsenkung w ↓',
        title: 'Neoklassik-Idee: Löhne senken',
        text: 'Würde man jetzt die Löhne kürzen, damit Arbeit billiger wird, passiert bei Keynes das Gegenteil von dem, was man hofft.',
      },
      {
        sym: 'Kaufkraft & Konsum C ↓',
        title: 'Arbeitnehmer haben weniger Geld',
        text: 'Wer weniger verdient, kann im Supermarkt und Handel noch weniger einkaufen.',
      },
      {
        sym: 'Yᵈ ↓↓ ⇒ N₀ᵁᴮ → N₁ᵁᴮ (AL ↑↑)',
        title: 'Die Krise verschärft sich',
        text: 'Weil noch weniger gekauft wird, rutscht die senkrechte Wand weiter nach links auf N₁ᵁᴮ – es gibt NOCH mehr Arbeitslose!',
      },
    ],
    trap: 'Merke den Gegensatz: Neoklassik sagt „Löhne senken hilft immer“ – Keynes sagt „In einer Nachfragerezession schadet Lohnsenkung! Der Staat muss Nachfrage schaffen (G ↑).“',
  },
  {
    id: 'wp-neoklassik-gleichgewicht',
    group: 'Keynes vs. Neoklassik',
    title: 'Neoklassisches Gleichgewicht (Die 3 Märkte)',
    subtitle: 'Wie sich laut Neoklassik alles von selbst regelt – Schritt für Schritt von links nach rechts',
    steps: [
      {
        sym: '1. Arbeitsmarkt: w/p flexibel ⇒ N*',
        title: 'Der Lohn sorgt für Vollbeschäftigung',
        text: 'Gibt es Arbeitslose, sinkt der Lohn sofort so weit, bis Firmen alle einstellen. Ergebnis: Vollbeschäftigung N*.',
      },
      {
        sym: '2. Produktionsfunktion: Y(N*, K̄) = Y*',
        title: 'Arbeit ergibt die Produktionsmenge',
        text: 'Wir setzen N* in die Produktionsfunktion ein und lesen ab, wie viel die Wirtschaft insgesamt herstellt: das BIP Y*.',
      },
      {
        sym: '3. Kapitalmarkt: i flexibel ⇒ S(i*) = I(i*)',
        title: 'Der Zins gleicht Sparen & Investieren aus',
        text: 'Wird mehr gespart, sinkt der Zins i. Dann leihen sich Firmen das Geld und investieren es. Jeder gesparte Euro wird ausgegeben (Say’sches Theorem).',
      },
      {
        sym: '4. Geldmarkt: M · V = P · Y*',
        title: 'Mehr Geld erhöht nur die Preise',
        text: 'Weil Y* schon feststeht, ändert mehr Geld (M ↑) nichts an Produktion oder Jobs – es macht nur alles teurer (P ↑, Neutralität des Geldes).',
      },
    ],
    trap: 'Kein eigener Gütermarkt-Graph nötig! Wegen S = I wird automatisch alles gekauft, was produziert wird (Say’sches Theorem).',
  },
  {
    id: 'wp-ea-45',
    group: 'IS-LM & Multiplikator',
    title: 'Einnahmen-Ausgaben-Modell (45°-Linie)',
    subtitle: 'Wie 1 € Staatsausgabe das BIP um ein Vielfaches wachsen lässt',
    steps: [
      {
        sym: 'G ↑ (um ΔG)',
        title: 'Der Staat gibt mehr Geld aus',
        text: 'Beispiel: Der Staat baut eine Brücke für 10 Mrd. € (ΔG). Die Nachfragegerade Yᵈ rutscht um ΔG parallel nach oben.',
      },
      {
        sym: 'Einkommen Y ↑ (1. Runde)',
        title: 'Baufirmen & Arbeiter verdienen Geld',
        text: 'Die 10 Mrd. € werden direkt zu Löhnen und Gewinnen der beteiligten Firmen.',
      },
      {
        sym: 'Konsum C = c · Y ↑ (Folgerunden)',
        title: 'Das Geld wird weiter ausgegeben',
        text: 'Die Arbeiter sparen einen kleinen Teil (1 − c) und geben den Rest (Konsumquote c, z. B. 80 %) beim Bäcker, Autohaus usw. wieder aus – das löst die nächste Runde aus.',
      },
      {
        sym: 'ΔY = [1 ÷ (1 − c)] · ΔG',
        title: 'BIP wächst um ein Vielfaches',
        text: 'Bei c = 0,8 ist der Multiplikator 1 ÷ 0,2 = 5. Aus 10 Mrd. € Staatsausgaben werden +50 Mrd. € mehr BIP!',
      },
      {
        sym: 'Haavelmo (ΔG = ΔT) ⇒ ΔY = ΔG',
        title: 'Sonderfall: über Steuern finanziert',
        text: 'Selbst wenn der Staat die 10 Mrd. € komplett über neue Steuern (ΔT = ΔG) bezahlt, steigt das BIP um exakt +10 Mrd. € (Multiplikator = 1).',
      },
    ],
    trap: 'Die Nachfragegerade muss immer FLACHER als 45° sein (weil c < 1 ist – ein Teil wird immer gespart).',
  },
  {
    id: 'wp-is-ableitung',
    group: 'IS-LM & Multiplikator',
    title: 'Warum fällt die IS-Kurve?',
    subtitle: 'Vom Zinssatz über Investitionen zum Einkommen – in 4 kurzen Schritten',
    steps: [
      {
        sym: 'i ↓ (i₀ → i₁)',
        title: 'Kredite werden billiger',
        text: 'Der Zinssatz sinkt. Firmen müssen weniger Zinsen zahlen, wenn sie sich Geld für neue Maschinen oder Hallen leihen.',
      },
      {
        sym: 'I(i) ↑',
        title: 'Firmen investieren mehr',
        text: 'Weil Kredite günstiger sind, lohnen sich mehr Projekte. Die Investitionen I steigen.',
      },
      {
        sym: 'I > S ⇒ Produktion Y ↑',
        title: 'Mehr Aufträge lassen das BIP wachsen',
        text: 'Mehr Investitionen bedeuten mehr Aufträge und mehr Einkommen (Y₀ → Y₁), bis wieder genau so viel gespart wie investiert wird (I = S).',
      },
      {
        sym: 'i ↓ & Y ↑ ⇒ IS-Kurve fällt',
        title: 'Niedriger Zins passt zu hohem BIP',
        text: 'Verbindest du die Punkte (Y₀, i₀) und (Y₁, i₁), geht die IS-Kurve von links oben nach rechts unten.',
      },
    ],
    trap: 'Zinsänderung = Bewegung AUF der IS-Kurve. Staatsausgaben (G ↑) oder Steuern (T ↓) = Verschiebung DER GANZEN IS-Kurve nach rechts!',
  },
  {
    id: 'wp-lm-ableitung',
    group: 'IS-LM & Multiplikator',
    title: 'Warum steigt die LM-Kurve?',
    subtitle: 'Warum höheres Einkommen am Geldmarkt den Zins nach oben drückt',
    steps: [
      {
        sym: 'Y ↑ (Y₀ → Y₁)',
        title: 'Die Wirtschaft wächst',
        text: 'Menschen verdienen mehr und es wird mehr gekauft und verkauft.',
      },
      {
        sym: 'Geldnachfrage L(Y, i) ↑',
        title: 'Alle brauchen mehr Geld zum Bezahlen',
        text: 'Für die vielen Einkäufe brauchen Haushalte und Firmen mehr Bargeld und Guthaben auf dem Girokonto (Transaktionskasse).',
      },
      {
        sym: 'M/P fix ⇒ Geld wird knapp ⇒ i ↑',
        title: 'Der Zins steigt',
        text: 'Die EZB druckt aber nicht sofort mehr Geld (M/P bleibt gleich). Weil alle Geld wollen, steigt der Preis fürs Geld – also der Zins (i₀ → i₁).',
      },
      {
        sym: 'Y ↑ & i ↑ ⇒ LM-Kurve steigt',
        title: 'Hohes BIP passt zu hohem Zins',
        text: 'Verbindest du beide Punkte, steigt die LM-Kurve von links unten nach rechts oben. Erhöht die EZB M, rutscht LM nach rechts/unten.',
      },
    ],
    trap: 'Merksatz: IS = Staat (Fiskalpolitik bewegt IS) · LM = Money (Geldpolitik bewegt LM).',
  },
  {
    id: 'wp-islm',
    group: 'IS-LM & Multiplikator',
    title: 'IS-LM: Fiskalpolitik (Crowding-Out) vs. Geldpolitik',
    subtitle: 'Was genau passiert, wenn der Staat mehr ausgibt (G ↑) oder die EZB Geld druckt (M ↑)',
    steps: [
      {
        sym: 'Fiskal: G ↑ (oder T ↓) ⇒ IS rechts',
        title: 'Der Staat kurbelt die Nachfrage an',
        text: 'Mehr Staatsaufträge oder niedrigere Steuern verschieben die IS-Kurve nach rechts. Zuerst steigt das BIP (Y ↑).',
      },
      {
        sym: 'Y ↑ ⇒ Geldnachfrage L ↑ ⇒ i ↑',
        title: 'Mehr Einkommen treibt den Zins hoch',
        text: 'Weil die Wirtschaft brummt, brauchen alle mehr Geld zum Bezahlen. Bei fester Geldmenge steigt deshalb der Zins i.',
      },
      {
        sym: 'i ↑ ⇒ private Investitionen I ↓',
        title: 'Teilweises Crowding-Out',
        text: 'Durch die höheren Zinsen verschieben private Firmen eigene Kredite und Investitionen. Der Staat verdrängt also einen Teil privater Investitionen.',
      },
      {
        sym: 'Geld: M ↑ ⇒ LM rechts ⇒ i ↓ ⇒ I ↑ ⇒ Y ↑',
        title: 'Zum Vergleich: Geldpolitik der EZB',
        text: 'Erhöht die EZB die Geldmenge (M ↑), rutscht LM nach rechts. Der Zins SINKT (i ↓), Firmen investieren mehr (I ↑) und das BIP steigt (Y ↑) – ganz ohne Crowding-Out.',
      },
    ],
    trap: 'Im klassischen Bereich (senkrechte LM) entsteht 100 % Crowding-Out: Fiskalpolitik erhöht dort NUR den Zins, Y bewegt sich null!',
  },
  {
    id: 'wp-traps',
    group: 'IS-LM & Multiplikator',
    title: 'Liquiditätsfalle & Investitionsfalle',
    subtitle: 'Die 2 Sonderfälle, in denen Geldpolitik (M ↑) komplett verpufft',
    steps: [
      {
        sym: 'EZB: M ↑ ⇒ LM schiebt nach rechts',
        title: 'Die EZB pumpt Geld in den Markt',
        text: 'Normalerweise würde der Zins sinken und Firmen würden investieren. In beiden Fallen klappt genau das nicht.',
      },
      {
        sym: 'Liquiditätsfalle (LM flach, i ≈ 0)',
        title: 'Fall 1: Zins kann nicht tiefer fallen',
        text: 'Der Zins liegt schon bei 0 %. Niemand kauft Anleihen, alle horten Bargeld. Der Zins bleibt stehen → Y bleibt stehen.',
      },
      {
        sym: 'Investitionsfalle (IS senkrecht)',
        title: 'Fall 2: Firmen haben zu viel Angst',
        text: 'Der Zins sinkt zwar, aber in tiefer Krise will trotzdem keine Firma investieren. Die Investitionen reagieren nicht → Y bleibt stehen.',
      },
      {
        sym: 'Lösung: G ↑ ⇒ IS rechts ⇒ Y ↑↑ (0 % CO!)',
        title: 'Nur der Staat hilft – mit 100 % Wirkung',
        text: 'In beiden Fallen muss der Staat mit Fiskalpolitik (G ↑) einspringen. Weil der Zins nicht stört, gibt es 0 % Crowding-Out!',
      },
    ],
    trap: 'Beide Fallen = Geldpolitik 0 % Wirkung, Fiskalpolitik 100 % Wirkung!',
  },
  {
    id: 'wp-ad-herleitung',
    group: 'AS-AD & Geldpolitik',
    title: 'Herleitung der AD-Kurve (IS-LM → AS-AD)',
    subtitle: 'Warum bei höheren Preisen (P ↑) insgesamt weniger gekauft wird (Y ↓)',
    steps: [
      {
        sym: 'P ↑ (P₀ → P₁)',
        title: 'Das Preisniveau steigt',
        text: 'Alles im Land wird teurer (Inflation).',
      },
      {
        sym: 'M / P ↓',
        title: 'Dein Geld ist real weniger wert',
        text: 'Wenn die EZB die Geldmenge M nicht erhöht, kannst du dir mit demselben Geld real weniger kaufen – die reale Geldmenge M/P schrumpft.',
      },
      {
        sym: 'LM schiebt nach links ⇒ i ↑',
        title: 'Geld wird knapp, der Zins steigt',
        text: 'Weniger reale Geldmenge wirkt wie eine Geldverknappung: Im IS-LM-Diagramm rutscht LM nach links und der Zins steigt (i₀ → i₁).',
      },
      {
        sym: 'i ↑ ⇒ I ↓ ⇒ Y ↓ ⇒ AD-Kurve fällt',
        title: 'Weniger Investitionen, kleineres BIP',
        text: 'Höhere Zinsen bremsen Investitionen (I ↓), das BIP sinkt (Y₀ → Y₁). Deshalb fällt die AD-Kurve von links oben nach rechts unten.',
      },
    ],
    trap: 'Preisänderung P = Bewegung AUF der AD-Kurve. Fiskal- (G ↑) oder Geldpolitik (M ↑) = Verschiebung DER GANZEN AD-Kurve nach rechts!',
  },
  {
    id: 'wp-asad',
    group: 'AS-AD & Geldpolitik',
    title: 'AS-AD: Angebotsschock & Stagflation',
    subtitle: 'Was bei einer Energiekrise (z. B. 2022) passiert – und warum die EZB im Dilemma steckt',
    steps: [
      {
        sym: 'Energie / Löhne ↑ (Schock)',
        title: 'Produzieren wird plötzlich viel teurer',
        text: 'Gas, Strom oder Löhne schießen nach oben. Jede Firma hat deutlich höhere Produktionskosten.',
      },
      {
        sym: 'AS schiebt nach links oben (AS₀ → AS₁)',
        title: 'Gesamtangebot geht zurück',
        text: 'Firmen können zur selben Menge nur noch zu höheren Preisen liefern. Die Angebotskurve AS wandert nach links oben.',
      },
      {
        sym: 'P ↑ UND Y ↓ = STAGFLATION!',
        title: 'Das Schlimmste aus zwei Welten',
        text: 'Im neuen Schnittpunkt E₁ sind die Preise HÖHER (Inflation) und gleichzeitig schrumpft das BIP (Rezession / Arbeitslosigkeit).',
      },
      {
        sym: 'EZB-Dilemma (AD rechts oder links?)',
        title: 'Nachfragepolitik rettet immer nur eins',
        text: 'Schiebt man AD nach rechts (rettet Jobs), wird die Inflation noch schlimmer. Schiebt man AD nach links (bremst Preise), wird die Rezession noch tiefer.',
      },
    ],
    trap: 'Unterschied Mikro vs. Makro: Pigou = 1 Markt (Preis p, Menge x). AS-AD = ganze Volkswirtschaft (Preisniveau P, reales BIP Y)!',
  },
  {
    id: 'wp-ezb-korridor',
    group: 'AS-AD & Geldpolitik',
    title: 'EZB-Interbankenmarkt & Zinskorridor',
    subtitle: 'Warum der Tagesgeldsatz €STR zwischen Boden (EF) und Decke (SRF) gefangen bleibt',
    steps: [
      {
        sym: 'Banken leihen sich ZBG zum €STR',
        title: 'Geschäftsbanken handeln über Nacht',
        text: 'Banken mit zu wenig Geld leihen sich über Nacht Zentralbankgeld (ZBG) von Banken mit Überschuss – zum Geldmarktsatz €STR.',
      },
      {
        sym: 'Obergrenze = SRF (HRS + 25 BP)',
        title: 'Warum der Zins nie über die Decke steigt',
        text: 'Keine Bank zahlt am Markt mehr als bei der EZB: Dort bekommt sie über Nacht immer Geld zum Spitzenrefinanzierungssatz (SRF). Das Angebot knickt dort waagerecht ab.',
      },
      {
        sym: 'Untergrenze = EF (HRS − 15 BP)',
        title: 'Warum der Zins nie unter den Boden fällt',
        text: 'Keine Bank verleiht Geld billiger als bei der EZB: Dort kann sie Überschuss sicher zur Einlagefazilität (EF) parken. Die Nachfrage knickt dort waagerecht ab.',
      },
      {
        sym: 'EF ≤ €STR ≤ SRF',
        title: 'Der Zins bleibt sicher im Korridor',
        text: 'Über diese beiden Grenzen (und den Hauptrefinanzierungssatz HRS in der Mitte) steuert die EZB das gesamte Zinsniveau.',
      },
    ],
    trap: 'Seit Sept. 2024 liegt der Abstand HRS − EF bei 15 Basispunkten (nicht mehr 50 BP!).',
  },
  {
    id: 'wp-geldschoepfung',
    group: 'AS-AD & Geldpolitik',
    title: 'Geldschöpfung & Multiplikator',
    subtitle: 'Wie Geschäftsbanken per Kreditvergabe neues Buchgeld erschaffen – und was sie bremst',
    steps: [
      {
        sym: 'EZB: ZBG ↑ ⇒ Banken: ÜR ↑',
        title: 'Die EZB liefert frisches Zentralbankgeld',
        text: 'Banken erhalten neues Zentralbankgeld (ZBG). Was über die Pflicht-Mindestreserve hinausgeht, ist freie Überschussreserve (ÜR).',
      },
      {
        sym: 'Bank vergibt Kredit ⇒ Buchgeld ↑ (M1 ↑)',
        title: 'Aktive Giralgeldschöpfung',
        text: 'Die Bank schreibt dem Kreditnehmer den Betrag einfach aufs Girokonto – dadurch entsteht echtes neues Buchgeld (Bilanzverlängerung).',
      },
      {
        sym: 'Bremsen: Mindestreserve r & Bargeld c',
        title: 'Warum es nicht unendlich weitergeht',
        text: 'In jeder Runde fließt ein Teil als Bargeld ab (Quote c) und ein Teil muss als Mindestreserve (r) bei der EZB geparkt werden.',
      },
      {
        sym: 'ΔM = m · ÜR  mit  m = 1 ÷ [c + r·(1−c)]',
        title: 'Maximale Geldmengenausweitung',
        text: 'Je höher r oder c sind, desto kleiner ist der Multiplikator m und desto weniger neues Geld entsteht.',
      },
    ],
    trap: 'Bargeld einzahlen = PASSIVE Giralgeldschöpfung (M1 bleibt erst gleich). Kredit vergeben = AKTIVE Giralgeldschöpfung (M1 steigt!).',
  },
  {
    id: 'wp-arbeitslosigkeit-typen',
    group: 'Konjunktur & Inflation',
    title: 'Konjunkturelle vs. Strukturelle Arbeitslosigkeit',
    subtitle: 'Warum ein Konjunkturpaket nicht bei jeder Arbeitslosigkeit hilft',
    steps: [
      {
        sym: '1. Ursache prüfen (Diagnose!)',
        title: 'Nicht jede Arbeitslosigkeit hat denselben Grund',
        text: 'Friktionell = kurzer Jobwechsel · Saisonal = Winter/Wetter · Konjunkturell = Rezession · Strukturell = Mismatch.',
      },
      {
        sym: 'Konjunkturelle AL (Yᵈ ↓) ⇒ G↑ / M↑',
        title: 'Bei Nachfragemangel hilft Konjunkturpolitik',
        text: 'Fehlen nur die Aufträge, helfen Kurzarbeitergeld und staatliche Nachfrage (G ↑) bzw. niedrigere Zinsen.',
      },
      {
        sym: 'Strukturelle AL (Mismatch) ⇒ G↑ verpufft!',
        title: 'Bei Mismatch hilft kein Konjunkturpaket',
        text: 'Passen Qualifikationen oder Regionen nicht zu den offenen Stellen, treibt mehr Geld nur die Preise hoch (Inflation), statt die Stellen zu besetzen.',
      },
      {
        sym: 'Lösung: Bildung · Umschulung · Ordnungspolitik',
        title: 'Was wirklich gegen strukturelle AL hilft',
        text: 'Weiterbildung, Mobilität und flexible Arbeitsmärkte – keine Erhaltungssubventionen für schrumpfende Branchen (Hayek: „Anmaßung von Wissen“).',
      },
    ],
    trap: 'Klausur-Klassiker: „Konjunkturpakete lösen strukturelle Arbeitslosigkeit“ = FALSCH!',
  },
];
