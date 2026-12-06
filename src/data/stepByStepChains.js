// Jede WP-Wirkungskette in klaren, kurzen Einzelschritten — inkl. Erklärung JEDER Abkürzung im jeweiligen Schritt!
// Jeder Schritt hat:
//   sym:   exakte Vorlesungs-Notation (↑ / ↓)
//   title: kurze Überschrift in Alltagssprache
//   text:  1–2 ganz einfache Sätze, die genau diesen Schritt erklären
//   parts: [{ s: 'Abkürzung', m: 'Klare Bedeutung in Alltagssprache' }]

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
        text: 'Eine Fabrik produziert z. B. Benzin oder Chemie und stößt Abgase aus. Diesen Schaden tragen andere Menschen – die Firma zahlt dafür nichts.',
        parts: [
          { s: 'EGK', m: 'Externe Grenzkosten = Umweltschaden pro zusätzlichem Stück für Dritte' },
          { s: '> 0', m: 'Größer als null = es gibt tatsächlich einen negativen Schaden' },
        ],
      },
      {
        sym: 'GK < SGK (= GK + EGK)',
        title: 'Private Kosten sind niedriger als echte Gesamtkosten',
        text: 'Die Firma rechnet nur ihre eigenen Kosten. Die echten Kosten für die ganze Gesellschaft liegen aber um den Umweltschaden höher.',
        parts: [
          { s: 'GK', m: 'Private Grenzkosten = Kosten der Firma pro Stück (Material, Strom, Lohn)' },
          { s: 'SGK', m: 'Soziale Grenzkosten = echte Gesamtkosten für die Gesellschaft (GK + EGK)' },
          { s: 'GK < SGK', m: 'Private Kosten sind kleiner als gesellschaftliche Kosten' },
        ],
      },
      {
        sym: 'x_M > x* & p_M < p* (WLV ↑)',
        title: 'Der Markt produziert zu viel & zu billig',
        text: 'Weil der Umweltschaden nicht im Preis steckt, ist das Produkt zu billig. Deshalb kaufen und produzieren alle zu viel – der Gesellschaft geht Wohlstand verloren.',
        parts: [
          { s: 'x_M', m: 'Marktmenge = Menge, die der freie Markt ohne Staat tatsächlich produziert' },
          { s: 'x*', m: 'Optimale Menge = Menge, bei der alle Umweltschäden eingerechnet sind' },
          { s: 'x_M > x*', m: 'Überproduktion (es wird mehr hergestellt als gesellschaftlich gut ist)' },
          { s: 'p_M', m: 'Marktpreis ohne Staat (zu niedrig, weil der Schaden fehlt)' },
          { s: 'p*', m: 'Optimaler Preis (höher, weil er den Schaden mitbezahlt)' },
          { s: 'WLV ↑', m: 'Wohlfahrtsverlust steigt (verlorener Nutzen für die Gesellschaft)' },
        ],
      },
      {
        sym: 'Pigou-Steuer t = EGK ↑',
        title: 'Der Staat schlägt den Schaden als Steuer auf',
        text: 'Der Staat verlangt pro Stück genau so viel Steuer, wie der Umweltschaden beträgt. Jetzt muss der Verursacher den Schaden selbst zahlen.',
        parts: [
          { s: 't', m: 'Pigou-Steuer pro Stück (in €)' },
          { s: 't = EGK', m: 'Steuer ist exakt so hoch wie der externe Schaden pro Stück' },
        ],
      },
      {
        sym: 'GK schiebt auf SGK',
        title: 'Die Angebotskurve wandert nach oben',
        text: 'Jedes Stück ist für die Firma jetzt um die Steuer teurer. Deshalb verschiebt sich die Angebotskurve parallel nach oben auf die sozialen Kosten.',
        parts: [
          { s: 'GK (= A)', m: 'Private Angebotskurve der Firmen' },
          { s: 'SGK', m: 'Neue Angebotskurve inklusive Steuer (GK + t)' },
        ],
      },
      {
        sym: 'p ↑ & x ↓ ⇒ E*',
        title: 'Preis steigt, Menge sinkt aufs Optimum',
        text: 'Das Produkt wird teurer, die Leute kaufen weniger. Der Schaden ist eingepreist und wir landen im gesellschaftlichen Optimum.',
        parts: [
          { s: 'p ↑', m: 'Preis steigt von p_M auf p*' },
          { s: 'x ↓', m: 'Menge sinkt von x_M auf x*' },
          { s: 'E*', m: 'Soziales Optimum (Schnittpunkt von SGK und Nachfrage N)' },
        ],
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
        text: 'Wenn du dich impfen lässt oder eine Solaranlage baust, hilfst du auch anderen (Herdenschutz, besseres Klima).',
        parts: [
          { s: 'EGN', m: 'Externer Grenznutzen = kostenloser Zusatznutzen für Dritte pro Stück' },
          { s: '> 0', m: 'Größer als null = es entsteht ein positiver Nebeneffekt' },
        ],
      },
      {
        sym: 'GN < SGN (= GN + EGN)',
        title: 'Der Nutzen für alle ist höher als deiner allein',
        text: 'Im Markt schaut jeder nur auf seinen eigenen Nutzen. Der echte Nutzen für die ganze Gesellschaft ist aber größer.',
        parts: [
          { s: 'GN', m: 'Privater Grenznutzen = eigener Nutzen des Käufers (= private Nachfrage)' },
          { s: 'SGN', m: 'Sozialer Grenznutzen = Gesamtnutzen für alle (GN + EGN)' },
          { s: 'GN < SGN', m: 'Privater Nutzen ist kleiner als der Nutzen für die Gesellschaft' },
        ],
      },
      {
        sym: 'x_M < x* (Unterversorgung, WLV ↑)',
        title: 'Es wird zu wenig gekauft',
        text: 'Weil niemand für den Nutzen der anderen bezahlt wird, kaufen zu wenige Menschen das Produkt. Der Gesellschaft entgeht Wohlstand.',
        parts: [
          { s: 'x_M', m: 'Marktmenge = Menge, die ohne Staat tatsächlich gekauft wird' },
          { s: 'x*', m: 'Optimale Menge = Menge, die für die Gesellschaft ideal wäre' },
          { s: 'x_M < x*', m: 'Unterversorgung (es wird zu wenig konsumiert/geimpft)' },
          { s: 'WLV ↑', m: 'Wohlfahrtsverlust durch verschenkten gesellschaftlichen Nutzen' },
        ],
      },
      {
        sym: 'Subvention s = EGN ↑',
        title: 'Der Staat gibt einen Zuschuss',
        text: 'Der Staat zahlt pro Stück genau den externen Nutzen als Zuschuss. Dadurch wird das Produkt für Käufer günstiger.',
        parts: [
          { s: 's', m: 'Pigou-Subvention = staatlicher Zuschuss pro Stück (in €)' },
          { s: 's = EGN', m: 'Zuschuss entspricht exakt dem externen Nutzen pro Stück' },
        ],
      },
      {
        sym: 'GN schiebt auf SGN',
        title: 'Die Nachfragekurve wandert nach oben',
        text: 'Mit dem Zuschuss steigt die Zahlungsbereitschaft. Die Nachfragekurve schiebt sich nach oben – hier bewegt sich die Nachfrage, nicht das Angebot!',
        parts: [
          { s: 'GN (= N)', m: 'Private Nachfragekurve ohne Staat' },
          { s: 'SGN', m: 'Neue Nachfragekurve inkl. Zuschuss (GN + s)' },
        ],
      },
      {
        sym: 'x ↑ (x_M → x*) ⇒ E*',
        title: 'Menge steigt aufs Optimum',
        text: 'Es wird mehr geimpft, gelernt oder gebaut, bis die optimale Menge im Punkt E* erreicht ist.',
        parts: [
          { s: 'x ↑', m: 'Menge steigt von x_M hoch auf das Optimum x*' },
          { s: 'E*', m: 'Soziales Optimum (Schnittpunkt von Angebot GK und SGN)' },
        ],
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
        text: 'Der Staat gibt mehr Geld aus oder die EZB erhöht die Geldmenge. Die Nachfrage in der Wirtschaft steigt.',
        parts: [
          { s: 'G ↑', m: 'Staatsausgaben steigen (expansive Fiskalpolitik)' },
          { s: 'M ↑', m: 'Geldmenge steigt (expansive Geldpolitik der EZB)' },
        ],
      },
      {
        sym: 'π ↑ (> πᵉ)',
        title: 'Preise steigen überraschend',
        text: 'Durch die hohe Nachfrage steigen die Preise stärker, als die Arbeitnehmer es erwartet haben.',
        parts: [
          { s: 'π', m: 'Tatsächliche Inflationsrate (wie stark Preise wirklich steigen)' },
          { s: 'πᵉ', m: 'Erwartete Inflationsrate (womit Arbeitnehmer gerechnet haben)' },
          { s: 'π > πᵉ', m: 'Überraschungs-Inflation (Preise steigen schneller als erwartet)' },
        ],
      },
      {
        sym: 'Reallohn w/p ↓ ⇒ u ↓ (A → B)',
        title: 'Kurzfristig sinkt die Arbeitslosigkeit',
        text: 'Tariflöhne sind kurzfristig fest. Weil Preise steigen, wird Arbeit für Firmen real billiger → Firmen stellen ein, Arbeitslosigkeit sinkt.',
        parts: [
          { s: 'w', m: 'Nominallohn (Euro-Betrag im Arbeitsvertrag, kurzfristig starr)' },
          { s: 'p', m: 'Preisniveau (steigt durch Inflation)' },
          { s: 'w/p ↓', m: 'Reallohn (Kaufkraft des Lohns) sinkt' },
          { s: 'u ↓', m: 'Arbeitslosenquote sinkt kurzfristig (Bewegung A → B auf PK₁)' },
        ],
      },
      {
        sym: 'Arbeitnehmer merken π ↑ ⇒ πᵉ ↑',
        title: 'Die Überraschung fliegt auf',
        text: 'Beim Einkaufen merken alle: Mein Lohn ist weniger wert. Die Inflationserwartung steigt.',
        parts: [
          { s: 'πᵉ ↑', m: 'Arbeitnehmer erwarten ab jetzt dauerhaft höhere Preise' },
        ],
      },
      {
        sym: 'w ↑ ⇒ w/p ↑',
        title: 'Höhere Löhne werden gefordert',
        text: 'In der nächsten Tarifrunde fordern Gewerkschaften höhere Löhne als Ausgleich. Arbeit wird für Firmen wieder teurer.',
        parts: [
          { s: 'w ↑', m: 'Nominallöhne steigen durch neue Tarifverträge' },
          { s: 'w/p ↑', m: 'Reallohn klettert wieder zurück auf sein altes Niveau' },
        ],
      },
      {
        sym: 'u zurück auf u* (B → C: PK₁ → PK₂)',
        title: 'Langfristig: gleiche Jobs, höhere Inflation',
        text: 'Firmen bauen die extra Stellen wieder ab. Die ganze Kurve rutscht nach oben – Arbeitslosigkeit ist wieder bei u*, nur die Inflation bleibt dauerhaft höher.',
        parts: [
          { s: 'u*', m: 'Natürliche Arbeitslosenquote (NAIRU)' },
          { s: 'PK₁ → PK₂', m: 'Ganze kurzfristige Phillips-Kurve verschiebt sich nach oben' },
        ],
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
        parts: [
          { s: 'Yᵈ', m: 'Gesamtwirtschaftliche Güternachfrage (was alle zusammen kaufen)' },
          { s: '↓', m: 'Sinkt stark ab (Rezession)' },
        ],
      },
      {
        sym: 'Nᵈ knickt bei N₀ᵁᴮ senkrecht ab',
        title: 'Firmen stellen niemanden extra ein',
        text: 'Ohne Kunden brauchen Firmen keine zusätzlichen Mitarbeiter – selbst wenn Löhne niedrig wären. Die Arbeitsnachfrage knickt wie eine Wand ab.',
        parts: [
          { s: 'Nᵈ', m: 'Arbeitsnachfrage der Unternehmen (wie viele Leute Firmen einstellen wollen)' },
          { s: 'N₀ᵁᴮ', m: 'Beschäftigung bei Unterbeschäftigung (begrenzt durch fehlende Kunden)' },
        ],
      },
      {
        sym: 'Lohnsenkung w ↓',
        title: 'Neoklassik-Idee: Löhne senken',
        text: 'Würde man jetzt die Löhne kürzen, damit Arbeit billiger wird, passiert bei Keynes das Gegenteil von dem, was man hofft.',
        parts: [
          { s: 'w ↓', m: 'Nominallöhne werden gesenkt' },
        ],
      },
      {
        sym: 'Kaufkraft & Konsum C ↓',
        title: 'Arbeitnehmer haben weniger Geld',
        text: 'Wer weniger verdient, kann im Supermarkt und Handel noch weniger einkaufen.',
        parts: [
          { s: 'C ↓', m: 'Privater Konsum der Haushalte sinkt' },
        ],
      },
      {
        sym: 'Yᵈ ↓↓ ⇒ N₀ᵁᴮ → N₁ᵁᴮ (AL ↑↑)',
        title: 'Die Krise verschärft sich',
        text: 'Weil noch weniger gekauft wird, rutscht die senkrechte Wand weiter nach links – es gibt noch mehr Arbeitslose!',
        parts: [
          { s: 'N₁ᵁᴮ', m: 'Noch niedrigere Beschäftigung als vorher (weiter links im Graphen)' },
          { s: 'AL ↑↑', m: 'Arbeitslosigkeit steigt noch weiter an' },
        ],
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
        text: 'Gibt es Arbeitslose, sinkt der Lohn sofort so weit, bis Firmen alle einstellen. Ergebnis: Vollbeschäftigung.',
        parts: [
          { s: 'w/p', m: 'Reallohn (Lohn geteilt durch Preisniveau)' },
          { s: 'N*', m: 'Vollbeschäftigungs-Menge (alle Arbeitswilligen haben einen Job)' },
        ],
      },
      {
        sym: '2. Produktionsfunktion: Y(N*, K̄) = Y*',
        title: 'Arbeit ergibt die Produktionsmenge',
        text: 'Wir setzen die Beschäftigung N* in die Produktionsfunktion ein und lesen ab, wie viel die Wirtschaft insgesamt herstellt.',
        parts: [
          { s: 'Y*', m: 'Vollbeschäftigungs-BIP (gesamte hergestellte Gütermenge)' },
          { s: 'K̄', m: 'Konstanter Kapitalstock (Maschinen & Fabriken, kurzfristig fest)' },
        ],
      },
      {
        sym: '3. Kapitalmarkt: i flexibel ⇒ S(i*) = I(i*)',
        title: 'Der Zins gleicht Sparen & Investieren aus',
        text: 'Wird mehr gespart, sinkt der Zins. Dann leihen sich Firmen das Geld und investieren es – jeder gesparte Euro wird ausgegeben.',
        parts: [
          { s: 'i*', m: 'Gleichgewichtszins am Kapitalmarkt' },
          { s: 'S(i*)', m: 'Ersparnisse der Haushalte beim Zins i*' },
          { s: 'I(i*)', m: 'Investitionen der Firmen beim Zins i* (genau gleich groß wie S!)' },
        ],
      },
      {
        sym: '4. Geldmarkt: M · V = P · Y*',
        title: 'Mehr Geld erhöht nur die Preise',
        text: 'Weil Y* schon feststeht, ändert mehr Geld nichts an Produktion oder Jobs – es macht nur alles teurer.',
        parts: [
          { s: 'M', m: 'Geldmenge' },
          { s: 'V', m: 'Umlaufgeschwindigkeit des Geldes (wie oft ein Euro pro Jahr ausgegeben wird)' },
          { s: 'P', m: 'Preisniveau (steigt proportional zu M = Neutralität des Geldes)' },
        ],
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
        text: 'Beispiel: Der Staat baut eine Brücke für 10 Mrd. €. Die Nachfragegerade rutscht um genau diesen Betrag parallel nach oben.',
        parts: [
          { s: 'G', m: 'Staatsausgaben' },
          { s: 'ΔG', m: 'Veränderung („Delta“) der Staatsausgaben, z. B. +10 Mrd. €' },
        ],
      },
      {
        sym: 'Einkommen Y ↑ (1. Runde)',
        title: 'Baufirmen & Arbeiter verdienen Geld',
        text: 'Die 10 Mrd. € werden direkt zu Löhnen und Gewinnen der beteiligten Firmen.',
        parts: [
          { s: 'Y', m: 'Volkseinkommen / reales BIP' },
        ],
      },
      {
        sym: 'Konsum C = c · Y ↑ (Folgerunden)',
        title: 'Das Geld wird weiter ausgegeben',
        text: 'Die Arbeiter sparen einen kleinen Teil und geben den Rest (z. B. 80 %) beim Bäcker, Autohaus usw. wieder aus – das löst die nächste Runde aus.',
        parts: [
          { s: 'C', m: 'Privater Konsum' },
          { s: 'c', m: 'Marginale Konsumquote (Anteil jedes Zusatz-Euros, der ausgegeben wird, z. B. 0,8)' },
        ],
      },
      {
        sym: 'ΔY = [1 ÷ (1 − c)] · ΔG',
        title: 'BIP wächst um ein Vielfaches',
        text: 'Bei c = 0,8 ist der Multiplikator 1 ÷ 0,2 = 5. Aus 10 Mrd. € Staatsausgaben werden +50 Mrd. € mehr BIP!',
        parts: [
          { s: '1 − c', m: 'Sparquote s (Anteil, der gespart wird, z. B. 0,2)' },
          { s: '1 ÷ (1 − c)', m: 'Staatsausgaben-Multiplikator (bei c = 0,8 genau 5)' },
          { s: 'ΔY', m: 'Gesamter Zuwachs beim BIP' },
        ],
      },
      {
        sym: 'Haavelmo (ΔG = ΔT) ⇒ ΔY = ΔG',
        title: 'Sonderfall: über Steuern finanziert',
        text: 'Selbst wenn der Staat die 10 Mrd. € komplett über neue Steuern bezahlt, steigt das BIP um exakt +10 Mrd. €.',
        parts: [
          { s: 'ΔT', m: 'Steuererhöhung (genau so groß wie die neuen Ausgaben ΔG)' },
          { s: 'ΔY = ΔG', m: 'Haavelmo-Theorem: Multiplikator ist exakt 1' },
        ],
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
        text: 'Der Zinssatz sinkt. Firmen müssen weniger Zinsen zahlen, wenn sie sich Geld für neue Maschinen leihen.',
        parts: [
          { s: 'i', m: 'Zinssatz (Preis für Kredite)' },
          { s: 'i₀ → i₁', m: 'Zins fällt vom alten Wert i₀ auf den neuen, niedrigeren Wert i₁' },
        ],
      },
      {
        sym: 'I(i) ↑',
        title: 'Firmen investieren mehr',
        text: 'Weil Kredite günstiger sind, lohnen sich mehr Projekte. Die Investitionen steigen.',
        parts: [
          { s: 'I(i)', m: 'Private Investitionen der Unternehmen (hängen vom Zins i ab)' },
        ],
      },
      {
        sym: 'I > S ⇒ Y ↑ (Y₀ → Y₁)',
        title: 'Mehr Aufträge lassen das BIP wachsen',
        text: 'Mehr Investitionen bedeuten mehr Aufträge und mehr Einkommen, bis wieder genau so viel gespart wie investiert wird.',
        parts: [
          { s: 'S', m: 'Sparen (steigt, wenn Einkommen Y steigt)' },
          { s: 'Y₀ → Y₁', m: 'BIP / Einkommen wächst vom alten Wert Y₀ auf Y₁' },
        ],
      },
      {
        sym: 'i ↓ & Y ↑ ⇒ IS-Kurve fällt',
        title: 'Niedriger Zins passt zu hohem BIP',
        text: 'Verbindest du die Punkte (Y₀, i₀) und (Y₁, i₁), geht die IS-Kurve von links oben nach rechts unten.',
        parts: [
          { s: 'IS', m: 'Investment = Saving (alle Gleichgewichts-Punkte am Gütermarkt)' },
        ],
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
        parts: [
          { s: 'Y₀ → Y₁', m: 'Einkommen / BIP steigt an' },
        ],
      },
      {
        sym: 'L(Y, i) ↑',
        title: 'Alle brauchen mehr Geld zum Bezahlen',
        text: 'Für die vielen Einkäufe brauchen Haushalte und Firmen mehr Bargeld und Guthaben auf dem Girokonto.',
        parts: [
          { s: 'L(Y, i)', m: 'Geldnachfrage („Liquidity“ = Wunsch, Bargeld/Giroguthaben zu halten)' },
        ],
      },
      {
        sym: 'M/P fix ⇒ i ↑ (i₀ → i₁)',
        title: 'Geld wird knapp, der Zins steigt',
        text: 'Die EZB druckt nicht sofort mehr Geld. Weil alle Geld wollen, steigt der Preis fürs Geld – also der Zins.',
        parts: [
          { s: 'M/P', m: 'Reale Geldmenge (Geldmenge M geteilt durch Preisniveau P)' },
          { s: 'i ↑', m: 'Zinssatz steigt von i₀ auf i₁' },
        ],
      },
      {
        sym: 'Y ↑ & i ↑ ⇒ LM-Kurve steigt',
        title: 'Hohes BIP passt zu hohem Zins',
        text: 'Verbindest du beide Punkte, steigt die LM-Kurve von links unten nach rechts oben. Erhöht die EZB M, rutscht LM nach rechts/unten.',
        parts: [
          { s: 'LM', m: 'Liquidity = Money (alle Gleichgewichts-Punkte am Geldmarkt)' },
        ],
      },
    ],
    trap: 'Merksatz: IS = Staat (Fiskalpolitik bewegt IS) · LM = Money (Geldpolitik bewegt LM).',
  },
  {
    id: 'wp-islm',
    group: 'IS-LM & Multiplikator',
    title: 'IS-LM: Fiskalpolitik (Crowding-Out) vs. Geldpolitik',
    subtitle: 'Was passiert, wenn der Staat mehr ausgibt (G ↑) oder die EZB Geld druckt (M ↑)',
    steps: [
      {
        sym: 'Fiskal: G ↑ (oder T ↓) ⇒ IS rechts',
        title: 'Der Staat kurbelt die Nachfrage an',
        text: 'Mehr Staatsaufträge oder niedrigere Steuern verschieben die IS-Kurve nach rechts. Zuerst steigt das BIP.',
        parts: [
          { s: 'G ↑', m: 'Staatsausgaben steigen' },
          { s: 'T ↓', m: 'Steuern sinken' },
          { s: 'IS rechts', m: 'Gütermarktkurve verschiebt sich nach rechts' },
        ],
      },
      {
        sym: 'Y ↑ ⇒ L ↑ ⇒ i ↑',
        title: 'Mehr Einkommen treibt den Zins hoch',
        text: 'Weil die Wirtschaft brummt, brauchen alle mehr Geld zum Bezahlen. Bei fester Geldmenge steigt deshalb der Zins.',
        parts: [
          { s: 'Y ↑', m: 'BIP / Einkommen steigt' },
          { s: 'L ↑', m: 'Geldnachfrage steigt' },
          { s: 'i ↑', m: 'Zinssatz steigt' },
        ],
      },
      {
        sym: 'i ↑ ⇒ I ↓ (Crowding-Out)',
        title: 'Private Investitionen werden gebremst',
        text: 'Durch die höheren Zinsen verschieben private Firmen eigene Kredite und Investitionen. Der Staat verdrängt einen Teil privater Investitionen.',
        parts: [
          { s: 'I ↓', m: 'Private Investitionen sinken wegen teurerer Kredite' },
          { s: 'Crowding-Out', m: 'Verdrängung privater Investitionen durch Staatsausgaben' },
        ],
      },
      {
        sym: 'Geld: M ↑ ⇒ LM rechts ⇒ i ↓ ⇒ I ↑ ⇒ Y ↑',
        title: 'Zum Vergleich: Geldpolitik der EZB',
        text: 'Erhöht die EZB die Geldmenge, rutscht LM nach rechts. Der Zins sinkt, Firmen investieren mehr und das BIP steigt – ganz ohne Crowding-Out.',
        parts: [
          { s: 'M ↑', m: 'EZB erhöht die Geldmenge' },
          { s: 'LM rechts', m: 'Geldmarktkurve rutscht nach rechts/unten' },
          { s: 'i ↓ ⇒ I ↑ ⇒ Y ↑', m: 'Billigere Kredite → mehr Investitionen → höheres BIP' },
        ],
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
        parts: [
          { s: 'M ↑', m: 'Expansive Geldpolitik der EZB' },
          { s: 'LM rechts', m: 'Geldmarktkurve verschiebt sich nach rechts' },
        ],
      },
      {
        sym: 'Liquiditätsfalle (LM flach, i ≈ 0)',
        title: 'Fall 1: Zins kann nicht tiefer fallen',
        text: 'Der Zins liegt schon bei 0 %. Niemand kauft Anleihen, alle horten Bargeld. Der Zins bleibt stehen → das BIP bleibt stehen.',
        parts: [
          { s: 'LM flach', m: 'Waagerechter linker Teil der LM-Kurve' },
          { s: 'i ≈ 0', m: 'Zins ist bereits am Boden (null Prozent)' },
        ],
      },
      {
        sym: 'Investitionsfalle (IS senkrecht)',
        title: 'Fall 2: Firmen haben zu viel Angst',
        text: 'Der Zins sinkt zwar, aber in tiefer Krise will trotzdem keine Firma investieren. Das BIP bleibt stehen.',
        parts: [
          { s: 'IS senkrecht', m: 'Investitionen reagieren überhaupt nicht mehr auf Zinsen' },
        ],
      },
      {
        sym: 'Lösung: G ↑ ⇒ IS rechts ⇒ Y ↑↑ (0 % CO)',
        title: 'Nur der Staat hilft – mit 100 % Wirkung',
        text: 'In beiden Fallen muss der Staat mit Fiskalpolitik einspringen. Weil der Zins nicht stört, gibt es 0 % Crowding-Out!',
        parts: [
          { s: 'G ↑', m: 'Staatsausgaben erhöhen (Fiskalpolitik)' },
          { s: '0 % CO', m: 'Null Prozent Crowding-Out (volle Wirkung aufs BIP)' },
        ],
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
        parts: [
          { s: 'P', m: 'Gesamtwirtschaftliches Preisniveau (alle Preise im Land)' },
          { s: 'P₀ → P₁', m: 'Preise steigen vom alten Niveau P₀ auf P₁' },
        ],
      },
      {
        sym: 'M / P ↓',
        title: 'Dein Geld ist real weniger wert',
        text: 'Wenn die EZB die Geldmenge M nicht erhöht, kannst du dir mit demselben Geld real weniger kaufen.',
        parts: [
          { s: 'M / P', m: 'Reale Geldmenge = Kaufkraft des vorhandenen Geldes' },
        ],
      },
      {
        sym: 'LM links ⇒ i ↑',
        title: 'Geld wird knapp, der Zins steigt',
        text: 'Weniger reale Geldmenge wirkt wie eine Geldverknappung: Im IS-LM-Diagramm rutscht LM nach links und der Zins steigt.',
        parts: [
          { s: 'LM links', m: 'Geldmarktkurve verschiebt sich nach links oben' },
          { s: 'i ↑', m: 'Zinssatz steigt' },
        ],
      },
      {
        sym: 'i ↑ ⇒ I ↓ ⇒ Y ↓ ⇒ AD fällt',
        title: 'Weniger Investitionen, kleineres BIP',
        text: 'Höhere Zinsen bremsen Investitionen, das BIP sinkt. Deshalb fällt die AD-Kurve von links oben nach rechts unten.',
        parts: [
          { s: 'I ↓', m: 'Investitionen sinken' },
          { s: 'Y ↓', m: 'Reales BIP schrumpft' },
          { s: 'AD', m: 'Aggregate Demand = Gesamtnachfrage (C + I + G + NX)' },
        ],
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
        parts: [
          { s: 'Angebotsschock', m: 'Plötzlicher Kostensprung für alle Unternehmen gleichzeitig' },
        ],
      },
      {
        sym: 'AS links oben (AS₀ → AS₁)',
        title: 'Gesamtangebot geht zurück',
        text: 'Firmen können zur selben Menge nur noch zu höheren Preisen liefern. Die Angebotskurve wandert nach links oben.',
        parts: [
          { s: 'AS', m: 'Aggregate Supply = Gesamtangebot aller Firmen im Land' },
          { s: 'AS₀ → AS₁', m: 'Verschiebung der Angebotskurve nach links oben' },
        ],
      },
      {
        sym: 'P ↑ & Y ↓ = STAGFLATION',
        title: 'Das Schlimmste aus zwei Welten',
        text: 'Im neuen Schnittpunkt sind die Preise höher (Inflation) und gleichzeitig schrumpft das BIP (Rezession / Arbeitslosigkeit).',
        parts: [
          { s: 'P ↑', m: 'Preisniveau steigt (Inflation)' },
          { s: 'Y ↓', m: 'Reales BIP sinkt (Stagnation / Rezession)' },
          { s: 'Stagflation', m: 'Stagnation + Inflation gleichzeitig' },
        ],
      },
      {
        sym: 'EZB-Dilemma (AD rechts oder links?)',
        title: 'Nachfragepolitik rettet immer nur eins',
        text: 'Schiebt man AD nach rechts (rettet Jobs), wird die Inflation schlimmer. Schiebt man AD nach links (bremst Preise), wird die Rezession tiefer.',
        parts: [
          { s: 'AD', m: 'Gesamtnachfrage (durch Fiskal- oder Geldpolitik steuerbar)' },
        ],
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
        sym: 'Banken leihen ZBG zum €STR',
        title: 'Geschäftsbanken handeln über Nacht',
        text: 'Banken mit zu wenig Geld leihen sich über Nacht Zentralbankgeld von Banken mit Überschuss.',
        parts: [
          { s: 'ZBG', m: 'Zentralbankgeld (Bargeld + Guthaben der Banken bei der EZB)' },
          { s: '€STR', m: 'Euro Short-Term Rate = Tagesgeldsatz zwischen Banken' },
        ],
      },
      {
        sym: 'Obergrenze = SRF (HRS + 25 BP)',
        title: 'Warum der Zins nie über die Decke steigt',
        text: 'Keine Bank zahlt am Markt mehr als bei der EZB: Dort bekommt sie über Nacht immer Geld zum Spitzenrefinanzierungssatz.',
        parts: [
          { s: 'SRF', m: 'Spitzenrefinanzierungsfazilität = Maximalzins (Decke des Korridors)' },
          { s: 'HRS', m: 'Hauptrefinanzierungssatz = mittlerer Leitzins der EZB' },
          { s: 'BP', m: 'Basispunkte (25 BP = 0,25 Prozentpunkte)' },
        ],
      },
      {
        sym: 'Untergrenze = EF (HRS − 15 BP)',
        title: 'Warum der Zins nie unter den Boden fällt',
        text: 'Keine Bank verleiht Geld billiger als bei der EZB: Dort kann sie Überschuss sicher zur Einlagefazilität parken.',
        parts: [
          { s: 'EF', m: 'Einlagefazilität = Mindestzins (Boden des Korridors)' },
          { s: '15 BP', m: '0,15 Prozentpunkte unter dem HRS (neues EZB-System seit Sept. 2024)' },
        ],
      },
      {
        sym: 'EF ≤ €STR ≤ SRF',
        title: 'Der Zins bleibt sicher im Korridor',
        text: 'Zwischen Boden (EF) und Decke (SRF) steuert die EZB das gesamte Zinsniveau im Euroraum.',
        parts: [
          { s: 'EF ≤ €STR ≤ SRF', m: 'Der Marktzins €STR liegt immer zwischen Einlage- und Spitzenzins' },
        ],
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
        text: 'Banken erhalten neues Zentralbankgeld. Was über die Pflicht-Mindestreserve hinausgeht, dürfen sie als Kredit verleihen.',
        parts: [
          { s: 'ZBG', m: 'Zentralbankgeld (kann nur die EZB erschaffen)' },
          { s: 'ÜR', m: 'Überschussreserve = freies Geld der Banken über die Mindestreserve hinaus' },
        ],
      },
      {
        sym: 'Kreditvergabe ⇒ Buchgeld ↑ (M1 ↑)',
        title: 'Aktive Giralgeldschöpfung',
        text: 'Die Bank schreibt dem Kreditnehmer den Betrag einfach aufs Girokonto – dadurch entsteht echtes neues Buchgeld.',
        parts: [
          { s: 'M1', m: 'Engste Geldmenge = Bargeld + Girokonten (Sichteinlagen)' },
        ],
      },
      {
        sym: 'Bremsen: r & c',
        title: 'Warum es nicht unendlich weitergeht',
        text: 'In jeder Runde heben Kunden etwas Bargeld ab und ein Pflichtteil muss bei der EZB geparkt werden.',
        parts: [
          { s: 'r', m: 'Mindestreservesatz (Pflichtanteil bei der EZB, aktuell 1 %)' },
          { s: 'c', m: 'Bargeldquote (Anteil, den Kunden bar abheben)' },
        ],
      },
      {
        sym: 'ΔM = m · ÜR  mit  m = 1 ÷ [c + r·(1−c)]',
        title: 'Maximale Geldmengenausweitung',
        text: 'Je höher r oder c sind, desto kleiner ist der Multiplikator m und desto weniger neues Geld entsteht.',
        parts: [
          { s: 'm', m: 'Geldschöpfungsmultiplikator (Faktor, wie stark sich ÜR vervielfacht)' },
          { s: 'ΔM', m: 'Gesamter Zuwachs an neuem Geld im Bankensystem' },
        ],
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
        sym: '1. Ursache prüfen (4 Arten)',
        title: 'Nicht jede Arbeitslosigkeit hat denselben Grund',
        text: 'Vor jeder Maßnahme prüfst du zuerst, welche Art von Arbeitslosigkeit vorliegt.',
        parts: [
          { s: 'Friktionell', m: 'Kurze Suchzeit beim normalen Jobwechsel' },
          { s: 'Saisonal', m: 'Wetter-/Jahreszeitbedingt (z. B. Bau im Winter)' },
          { s: 'Konjunkturell', m: 'Rezession (zu wenig Aufträge in der Wirtschaft)' },
          { s: 'Strukturell', m: 'Mismatch (Beruf/Qualifikation/Region passt nicht zu offenen Stellen)' },
        ],
      },
      {
        sym: 'Konjunkturelle AL (Yᵈ ↓) ⇒ G↑ / M↑',
        title: 'Bei Nachfragemangel hilft Konjunkturpolitik',
        text: 'Fehlen nur die Aufträge, helfen Kurzarbeitergeld und staatliche Nachfrage bzw. niedrigere Zinsen.',
        parts: [
          { s: 'AL', m: 'Arbeitslosigkeit' },
          { s: 'Yᵈ ↓', m: 'Fehlende gesamtwirtschaftliche Nachfrage' },
          { s: 'G↑ / M↑', m: 'Expansive Fiskal- oder Geldpolitik' },
        ],
      },
      {
        sym: 'Strukturelle AL (Mismatch) ⇒ G↑ verpufft!',
        title: 'Bei Mismatch hilft kein Konjunkturpaket',
        text: 'Passen Qualifikationen oder Regionen nicht zu den offenen Stellen, treibt mehr Geld nur die Preise hoch (Inflation).',
        parts: [
          { s: 'Mismatch', m: 'Bewerber und freie Jobs passen fachlich oder räumlich nicht zusammen' },
        ],
      },
      {
        sym: 'Lösung: Bildung · Umschulung · Ordnungspolitik',
        title: 'Was wirklich gegen strukturelle AL hilft',
        text: 'Weiterbildung, Mobilität und flexible Arbeitsmärkte – keine Erhaltungssubventionen für schrumpfende Branchen.',
        parts: [
          { s: 'Aktive AMP', m: 'Aktive Arbeitsmarktpolitik (Weiterbildung, Umschulung, Vermittlung)' },
        ],
      },
    ],
    trap: 'Klausur-Klassiker: „Konjunkturpakete lösen strukturelle Arbeitslosigkeit“ = FALSCH!',
  },
];
