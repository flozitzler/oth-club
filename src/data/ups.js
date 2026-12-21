export const upsSubject = {
  id: 'ups',
  short: 'UPS',
  name: 'Unternehmensplanspiel',
  prof: 'TOPSIM General Management (COPYFIX AG)',
  color: '#06b6d4',
  gradient: 'from-cyan-500 to-sky-600',
  badge: '1. Prüfung: 29.01.2027 · 60 Min',
  examInfo: '50 % Spielergebnis + 50 % Prüfung: Fr, 29.01.2027, 13:30 Uhr, S051 (60 Min./60 P., nur nicht-programmierbarer TR, KEIN Handbuch!)',
  profTip: 'Kommt als ALLERERSTE Prüfung im Januar! Hier gewinnst du nicht durch Lesen, sondern durch blindes Durchrechnen der 5 Blöcke (Bilanz, GKV/UKV, Lager/HK, DB I–V, Cash-Flow) und Vermeiden der 10 Vorzeichen- & Mengenfallen!',
  videoKey: 'ups',
  officialPdfs: [
    { label: 'LU 1 – Externes Rechnungswesen (Bilanz, GuV)', path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/1 - Externes Rechnungswesen (Bilanz, GuV).pdf' },
    { label: 'LU 2 – Gesamtkosten- und Umsatzkostenverfahren (GKV/UKV)', path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/2 - GKV und UKV.pdf' },
    { label: 'LU 3 – Kostenrechnung (KAR, KSR, KTR)', path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/3 - Kostenrechnung.pdf' },
    { label: 'LU 4 – Bestandsveränderung Fertigprodukte', path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/4 - Bestandsveränderung.pdf' },
    { label: 'LU 5 – Deckungsbeitragsrechnung (Klausurstoff)', path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/5 - Deckungsbeitragsrechnung.pdf' },
    { label: 'LU 6 – Cash-Flow & Liquidität (QUIZ NÄCHSTE WOCHE!)', path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/6 - Cash-Flow.pdf' },
    { label: 'Teilnehmerhandbuch TOPSIM General Management', path: '05_Unternehmensplanspiel/02_Einführung und Handbuch/1 - Teilnehmerhandbuch TOPSIM General Management.pdf' },
    { label: 'Spielbetrieb Aufgabe P1 – Image- und Werbevideo (NEU ELO!)', path: '05_Unternehmensplanspiel/01_Spielbetrieb (wöchentlich)/Aufgabe P1 - Image- und Werbevideo.pdf' },
  ],
  lessons: [
    {
      id: 'ups-1',
      title: 'Landkarte, Bilanz & Die 5 Vorgänge',
      subtitle: 'Aktiva = Passiva, Auszahlung ≠ Aufwand & die Bilanz-Fallen',
      duration: '7 Min',
      xp: 60,
      profPdf: { path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/1 - Externes Rechnungswesen (Bilanz, GuV).pdf', page: 1, label: 'Prof-LU 1 Bilanz/GuV (PDF)' },
      originalVideo: { subjectKey: 'ups', startSec: 0, label: 'Kapitel-Video S. 1–2 (00:00)' },
      scenes: [
        {
          badge: 'Die 4-Felder-Landkarte',
          title: 'Externes vs. Internes Rechnungswesen',
          bullets: [
            'Liquidität (Ein-/Auszahlung) → Kasse (Bericht 12 & 13)',
            'Bilanz (Einnahmen/Ausgaben) → Vermögen & Schulden (Bericht 14)',
            'GuV (Erträge/Aufwendungen) → ändert Eigenkapital (Bericht 11)',
            'Kostenrechnung (Leistungen/Kosten) → interne Steuerung (Bericht 7–10)'
          ],
          highlight: 'Extern = gesetzlich (Öffentlichkeit) · Intern = freiwillig (Geschäftsleitung)',
          caption: 'Steuer im TOPSIM-Planspiel: immer 40 % auf den Gewinn vor Steuern (PÜ = 60 % von EBT)!'
        },
        {
          badge: 'Bilanz-Logik',
          title: 'Aktiva = Passiva & Die 5 Vorgänge',
          bullets: [
            'Aktiva = Mittelverwendung (Anlagen, Vorräte, Forderungen, Kasse) · Passiva = Herkunft (EK + FK)',
            'Aktivtausch (Kasse −, Anlage +) · Passivtausch (FK-Umschichtung)',
            'Bilanzverlängerung (Maschine auf Kredit: +, +) · Bilanzverkürzung (Tilgung bar: −, −)',
            'Erfolgswirksam: Lohn (Aufwand, EK −) oder Verkauf mit Gewinn (Ertrag, EK +)'
          ],
          highlight: 'Falle #1: Barkauf einer Maschine ist AUSZAHLUNG, aber KEIN AUFWAND (erst über Abschreibung)!',
          caption: 'Falle #2: Periodenüberschuss steht auf der PASSIVSEITE im Eigenkapital, Überziehungskredit ist Fremdkapital!'
        },
        {
          badge: 'NEU · Prüfung 29.01. & RW-Übung',
          title: 'Prüfungshinweise (29.01.2027) & 4 Rechengrößen-Übung',
          bullets: [
            'Prüfung: Fr, 29.01.2027, 13:30 Uhr, Raum S051 · 60 Min. / 60 P. (50 % Portfolioprüfung) · Hilfsmittel: NUR nicht-programmierbarer Taschenrechner (KEIN Handbuch, kein Smartphone!)',
            'Relevant: Alle operativen Planspielbereiche, KLR, DB-Rechnung, externes RW & Finanzplanung · NICHT relevant: SEED, Werbevideo, Hauptversammlung, Auswendig-Zahlen aus dem Handbuch!',
            '4 Rechengrößen & Teilbereiche: Auszahlung/Einzahlung (Fi-Li) · Ausgaben/Einnahmen (Bilanz) · Aufwendungen/Erträge (GuV) · Kosten/Leistungen (KLR)'
          ],
          highlight: 'Übung Kopiererhersteller (70 Tsd. × 400 € = 28 Mio.): Auszahlung Okt 14 + Nov 14 · Ausgabe Okt 28 · Aufwand & Kosten Nov 8 / Dez 12 / Jan 8!',
          caption: 'Immer exakt trennen: Kaufen = Ausgabe (Okt 28), Bezahlen = Auszahlung (Okt 14/Nov 14), Verbrauchen = Aufwand & Kosten (Nov 8/Dez 12/Jan 8)!'
        }
      ],
      summary: {
        tldr: 'Aktiva (Verwendung) = Passiva (Herkunft); EK = Vermögen − Schulden. Entscheidend ist die saubere Trennung zwischen Auszahlung (Kasse) und Aufwand (Eigenkapital/GuV) bei den 5 Bilanzvorgängen.',
        merke: 'Barkauf Maschine = Aktivtausch (Auszahlung JA, Aufwand NEIN). Abschreibung = erfolgswirksam (Auszahlung NEIN, Aufwand JA). Periodenüberschuss = Passivseite (EK)!',
        trap: 'Periodenüberschuss NIEMALS auf der Aktivseite suchen! Und Überziehungskredit ist Fremdkapital, kein Eigenkapital.',
        formula: 'Aktiva = Passiva   |   EK = Vermögen − Schulden   |   Steuer = 40 % × EBT',
        example: 'M1: Aktiva 40+10+20+5 = 75. EK 30+10+8 = 48 → Verbindlichkeiten = 75 − 48 = 27 MEUR!'
      },
      exercises: [
        {
          id: 'ups-1-q1',
          type: 'calc',
          question: 'Mini-Aufgabe M1: Aktiva = Anlagen 40, Vorräte 10, Forderungen 20, Kasse 5. Passiva = Gezeichnetes Kapital 30, Rücklagen 10, Periodenüberschuss 8, Verbindlichkeiten = ?. Berechne die Verbindlichkeiten (MEUR).',
          unit: 'MEUR',
          answer: 27,
          tolerance: 0.1,
          hint: 'Bilanzsumme Aktiva = Passiva; Verbindlichkeiten = Bilanzsumme − Eigenkapital.',
          steps: [
            'Bilanzsumme (Aktiva) = 40 + 10 + 20 + 5 = 75 MEUR',
            'Eigenkapital = 30 + 10 + 8 = 48 MEUR',
            'Verbindlichkeiten = 75 − 48 = 27 MEUR'
          ]
        },
        {
          id: 'ups-1-q2',
          type: 'mc',
          question: 'Die COPYFIX AG kauft eine neue Fertigungsanlage bar aus der Kasse. Welcher Bilanzvorgang liegt vor, und gibt es eine Auszahlung / einen Aufwand?',
          options: [
            'Bilanzverlängerung; keine Auszahlung, sofort Aufwand',
            'Aktivtausch; Auszahlung JA, Aufwand NEIN (erst später über Abschreibung)',
            'Bilanzverkürzung; Auszahlung JA, Aufwand JA',
            'Passivtausch; Auszahlung NEIN, Aufwand NEIN'
          ],
          answer: 1,
          explanation: 'Anlagen steigen, Kasse sinkt → Aktivtausch (Bilanzsumme bleibt gleich). Kasse sinkt = Auszahlung; EK ändert sich nicht = kein Aufwand!'
        },
        {
          id: 'ups-1-q3',
          type: 'mc',
          question: 'Wo steht der Periodenüberschuss in der Bilanz der COPYFIX AG?',
          options: [
            'Auf der Aktivseite unter Kasse',
            'Auf der Aktivseite unter Vorräte',
            'Auf der Passivseite im Eigenkapital',
            'Auf der Passivseite im Fremdkapital'
          ],
          answer: 2,
          explanation: 'Der Gewinn/Periodenüberschuss mehrt das Eigenkapital und steht immer auf der Passivseite!'
        },
        {
          id: 'ups-1-q4',
          type: 'mc',
          question: 'Die COPYFIX AG kauft eine Fertigungsanlage für 10 MEUR auf Ziel (Kredit). Welcher der 5 Bilanzvorgänge liegt vor?',
          options: [
            'Aktivtausch',
            'Passivtausch',
            'Bilanzverlängerung (Anlagen +10 auf Aktivseite, Verbindlichkeiten +10 auf Passivseite)',
            'Bilanzverkürzung'
          ],
          answer: 2,
          explanation: 'Sowohl die Aktivseite (Anlagevermögen +10) als auch die Passivseite (Fremdkapital +10) wachsen → Bilanzverlängerung (erfolgsneutral, kein Aufwand!).'
        },
        {
          id: 'ups-1-q5',
          type: 'mc',
          question: 'Die COPYFIX AG tilgt einen Bankkredit über 5 MEUR bar aus der Kasse. Welcher Bilanzvorgang entsteht — und ist das ein Aufwand?',
          options: [
            'Bilanzverkürzung (Kasse −5, Bankverbindlichkeiten −5); Auszahlung JA, Aufwand NEIN!',
            'Aktivtausch; Auszahlung JA, Aufwand JA',
            'Erfolgswirksamer Aufwand, der das Eigenkapital um 5 MEUR senkt',
            'Passivtausch ohne Veränderung der Bilanzsumme'
          ],
          answer: 0,
          explanation: 'Kredittilgung ist eine reine Bilanzverkürzung (Auszahlung, aber KEIN Aufwand — nur Zinsen sind Aufwand!).'
        },
        {
          id: 'ups-1-q6',
          type: 'tf',
          question: 'Aussage: „Die planmäßige Abschreibung (AfA) einer Maschine um 4 MEUR führt sofort zu einer Auszahlung von 4 MEUR aus der Kasse.“',
          answer: false,
          explanation: 'Falsch! Abschreibungen sind unbare Aufwendungen (Aufwand JA → Eigenkapital sinkt; Auszahlung NEIN → Kasse bleibt unverändert; genau deshalb wird AfA im Cash-Flow wieder addiert!).'
        },
        {
          id: 'ups-1-q7',
          type: 'mc',
          question: 'NEU — Übung Rechnungswesen (Kopiererhersteller): Kauf im Oktober von 70 Tsd. Einsatzstoffen à 400 € (= 28 Mio. €); Zahlung je 14 Mio. € im Okt & Nov; Verbrauch Nov 20 Tsd., Dez 30 Tsd., Jan 20 Tsd. Was fällt im OKTOBER an?',
          options: [
            'Auszahlung 14 Mio. € (Fi-Li), Ausgabe 28 Mio. € (Bilanz), Aufwand 0 € (GuV), Kosten 0 € (KLR)',
            'Auszahlung 28 Mio. €, Ausgabe 14 Mio. €, Aufwand 28 Mio. €, Kosten 28 Mio. €',
            'Auszahlung 14 Mio. €, Ausgabe 14 Mio. €, Aufwand 14 Mio. €, Kosten 0 €',
            'Im Oktober fallen nur Kosten von 8 Mio. € an'
          ],
          answer: 0,
          explanation: 'Im Oktober wird gekauft (Ausgabe = 28 Mio. €) und die erste Hälfte bezahlt (Auszahlung = 14 Mio. €). Verbraucht wird erst ab November (Aufwand & Kosten: Nov 8 Mio., Dez 12 Mio., Jan 8 Mio.)!'
        },
        {
          id: 'ups-1-q8',
          type: 'mc',
          question: 'Offizielle UPS-Prüfungshinweise (29.01.2027, 13:30 Uhr, S051): Welche Hilfsmittel sind erlaubt und was ist NICHT prüfungsrelevant?',
          options: [
            'TOPSIM-Handbuch & Smartphone sind erlaubt; SEED & Werbevideo sind Hauptthema',
            'Nur nicht-programmierbarer Taschenrechner (+ ggf. Fremdsprachen-Wörterbuch), KEIN Handbuch; NICHT relevant sind SEED, Werbevideo, Hauptversammlung & auswendige Handbuch-Zahlen',
            'Open Book mit Laptop; nur Hauptversammlung wird geprüft',
            'Keine Hilfsmittel (auch kein Taschenrechner)'
          ],
          answer: 1,
          explanation: '60 Min. / 60 Punkte, nur nicht-programmierbarer Taschenrechner (kein Handbuch!), Fokus auf operative Zusammenhänge, KLR, DB, externes RW & Finanzplanung.'
        }
      ]
    },
    {
      id: 'ups-2',
      title: 'GuV: GKV vs. UKV ohne Vorzeichenfehler',
      subtitle: 'Zwei Rechenwege, immer EXAKT dasselbe Betriebsergebnis!',
      duration: '7 Min',
      xp: 65,
      profPdf: { path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/2 - GKV und UKV.pdf', page: 1, label: 'Prof-LU 2 GKV & UKV (PDF)' },
      originalVideo: { subjectKey: 'ups', startSec: 420, label: 'Kapitel-Video S. 3 (07:00)' },
      scenes: [
        {
          badge: 'Zwei Verfahren, ein Ergebnis',
          title: 'Gesamtkostenverfahren (GKV) vs. Umsatzkostenverfahren (UKV)',
          bullets: [
            'GKV: Umsatz ± Bestandsveränderung − Material − Personal − AfA − Sonstiges = BE',
            'UKV: Umsatz − Umsatzkosten − F&E − Vertrieb − Verwaltung = BE',
            'Überleitung: Gesamtkosten UKV = Gesamtkosten GKV − Bestandserhöhung (bzw. + Minderung)!'
          ],
          highlight: 'Beide Verfahren liefern IMMER auf den Cent genau dasselbe Betriebsergebnis!',
          caption: 'COPYFIX-Beispiel: Beide liefern exakt 21,56 MEUR Betriebsergebnis!'
        },
        {
          badge: 'Vorzeichen-Alarm ⚠️',
          title: 'Die 2 größten GKV/UKV-Fallen',
          bullets: [
            'Im GKV: Bestandserhöhung PLUS (+), Bestandsminderung MINUS (−)!',
            'Im UKV: Bestandsveränderung NICHT nochmal abziehen (steckt schon in den Umsatzkosten!)',
            'Danach: BE − Zinsen = EBT → − 40 % Steuern = Periodenüberschuss'
          ],
          highlight: 'Kontrolltrick: Umsatzkosten = (Kosten GKV ∓ BV) − F&E − Vertrieb − Verwaltung!',
          caption: 'Rechne M3 und Probeprüfung Aufgabe 2 direkt danach durch – die sitzen sofort!'
        }
      ],
      summary: {
        tldr: 'GKV zieht alle Periodenkosten ab und korrigiert über die Bestandsveränderung (+ Erhöhung, − Minderung). UKV zieht direkt Umsatzkosten (verkaufte Produkte) plus F&E, Vertrieb und Verwaltung ab. Das Betriebsergebnis ist immer identisch.',
        merke: 'GKV: Bestandserhöhung = PLUS, Minderung = MINUS! UKV: KEINE Bestandsveränderung separat abziehen!',
        trap: 'Wer im UKV die Bestandsveränderung zusätzlich abzieht, zählt doppelt! Und GKV ≠ anderes Ergebnis als UKV.',
        formula: 'BE (GKV) = U ± BV − Mat − Pers − AfA − Sonst   =   BE (UKV) = U − UK − F&E − Vertr − Verw',
        example: 'M3: U 100, BV +5, Kosten GKV 80 → BE = 100 + 5 − 80 = 25. UKV-Gesamtkosten = 80 − 5 = 75 → minus Vertrieb(8) − Verw(5) − F&E(4) → Umsatzkosten = 58!'
      },
      exercises: [
        {
          id: 'ups-2-q1',
          type: 'calc',
          question: 'Mini-Aufgabe M3: Umsatz 100, Bestandserhöhung +5, Material 30, Personal 25, AfA 10, Sonstiges 15. Im UKV: Vertrieb 8, Verwaltung 5, F&E 4. Wie hoch sind die Umsatzkosten im UKV (MEUR)?',
          unit: 'MEUR',
          answer: 58,
          tolerance: 0.1,
          hint: 'Erst BE im GKV (= 25), dann Umsatzkosten = Umsatz − BE − Vertrieb − Verwaltung − F&E.',
          steps: [
            'Gesamtkosten GKV = 30 + 25 + 10 + 15 = 80',
            'Betriebsergebnis (GKV) = 100 + 5 − 80 = 25 MEUR',
            'Im UKV gilt dasselbe BE = 25 → Umsatzkosten = 100 − 25 − 8 − 5 − 4 = 58 MEUR'
          ]
        },
        {
          id: 'ups-2-q2',
          type: 'calc',
          question: 'Probeprüfung A2: Betriebsergebnis = 23 MEUR, Zinsen = 3 MEUR, Steuersatz = 40 %. Wie hoch ist der Periodenüberschuss (MEUR)?',
          unit: 'MEUR',
          answer: 12,
          tolerance: 0.1,
          hint: 'EBT = 23 − 3 = 20; Steuer = 40 % von 20 = 8; PÜ = 20 − 8.',
          steps: [
            'Gewinn vor Steuern (EBT) = 23 − 3 = 20 MEUR',
            'Steuern (40 %) = 0,40 × 20 = 8 MEUR',
            'Periodenüberschuss = 20 − 8 = 12 MEUR'
          ]
        },
        {
          id: 'ups-2-q3',
          type: 'tf',
          question: 'Aussage: „Bei einer Bestandsminderung im Fertigwarenlager liefert das Umsatzkostenverfahren ein höheres Betriebsergebnis als das Gesamtkostenverfahren.“',
          answer: false,
          explanation: 'Falsch! GKV und UKV liefern IMMER exakt dasselbe Betriebsergebnis – sie unterscheiden sich nur im Ausweis.'
        },
        {
          id: 'ups-2-q4',
          type: 'calc',
          question: 'GKV-Vorzeichen-Drill: Umsatz = 120 MEUR, BestandsMINDERUNG Fertigprodukte = 6 MEUR, Material 40, Personal 30, AfA 12, Sonstiges 14. Berechne das Betriebsergebnis (MEUR).',
          unit: 'MEUR',
          answer: 18,
          tolerance: 0.1,
          hint: 'Im GKV wird eine BestandsMINDERUNG abgezogen (−6)! BE = 120 − 6 − (40+30+12+14).',
          steps: [
            'Gesamtleistung = 120 − 6 (Bestandsminderung!) = 114 MEUR',
            'Gesamtkosten GKV = 40 + 30 + 12 + 14 = 96 MEUR',
            'Betriebsergebnis = 114 − 96 = 18 MEUR'
          ]
        },
        {
          id: 'ups-2-q5',
          type: 'mc',
          question: 'Wie werden die Gesamtkosten des UKV aus den Gesamtkosten des GKV korrekt übergeleitet?',
          options: [
            'Gesamtkosten UKV = Gesamtkosten GKV MINUS Bestandserhöhung (bzw. PLUS Bestandsminderung)',
            'Gesamtkosten UKV = Gesamtkosten GKV PLUS Bestandserhöhung',
            'Beide Gesamtkosten sind bei Lagerveränderung immer identisch',
            'Im UKV werden Abschreibungen komplett weggelassen'
          ],
          answer: 0,
          explanation: 'Was zusätzlich ins Lager produziert wurde (Bestandserhöhung), steckt im GKV in den Kosten, im UKV aber NICHT in den Umsatzkosten → Gesamtkosten UKV = GKV − Bestandserhöhung!'
        },
        {
          id: 'ups-2-q6',
          type: 'mc',
          question: 'In der COPYFIX-GuV beträgt EBT = 15 MEUR. Wie hoch sind Steueraufwand (40 %) und Periodenüberschuss?',
          options: [
            'Steuer = 4,5 MEUR · PÜ = 10,5 MEUR',
            'Steuer = 6,0 MEUR · PÜ = 9,0 MEUR',
            'Steuer = 3,0 MEUR · PÜ = 12,0 MEUR',
            'Im TOPSIM-Planspiel fallen keine Steuern an'
          ],
          answer: 1,
          explanation: 'TOPSIM-Regel: 40 % Steuern auf positives EBT (0,40 × 15 = 6,0 MEUR) → Periodenüberschuss = 60 % × EBT = 9,0 MEUR.'
        }
      ]
    },
    {
      id: 'ups-3',
      title: 'Herstellkosten, Lager & Stückkosten-Falle',
      subtitle: 'Produzierte vs. abgesetzte Menge & gewichtete Durchschnittskosten',
      duration: '8 Min',
      xp: 70,
      profPdf: { path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/3 - Kostenrechnung.pdf', page: 1, label: 'Prof-LU 3 Kostenrechnung (PDF)' },
      originalVideo: { subjectKey: 'ups', startSec: 726, label: 'Kapitel-Video S. 4 (12:06)' },
      scenes: [
        {
          badge: 'Kostenrechnung',
          title: 'Von den Herstellkosten zu den Selbstkosten',
          bullets: [
            'Einzelkosten (direkt zurechenbar) vs. Gemeinkosten (über Kostenstellen geschlüsselt)',
            'Herstellkosten (HK) = Einkauf (EK+GK) + Fertigung (EK+GK)',
            'HK des Umsatzes (HKU) = HK MINUS Bestandserhöhung (bzw. + Minderung!)',
            'Selbstkosten = HKU + F&E + Vertrieb + Verwaltung'
          ],
          highlight: 'Vorzeichen-Check: Bestandserhöhung im GKV (+), bei den HK des Umsatzes (−)!',
          caption: 'Merk dir die Logik: Was ins Lager wandert, wurde noch nicht verkauft → von den HK abziehen!'
        },
        {
          badge: 'Fieseste Falle im Fach! ⚠️',
          title: 'Stückkosten & Gewichteter Durchschnitt',
          bullets: [
            'HK pro Stück = HK ÷ PRODUZIERTE Menge!',
            'HKU & Selbstkosten pro Stück = ÷ ABGESETZTE Menge!',
            'Lagerbewertung (Ø-Satz) = (Wert AB + Wert Zugang) ÷ (Stück AB + Stück Zugang)',
            'Bestandsveränderung = Wert Endbestand − Wert Anfangsbestand'
          ],
          highlight: 'Produzierte Menge für HK · Abgesetzte Menge für HKU & Selbstkosten!',
          caption: 'Diese Mengen-Unterscheidung spart dir in der Prüfung leicht 4–6 Punkte!'
        }
      ],
      summary: {
        tldr: 'HK = Einkauf + Fertigung; HKU = HK − Bestandserhöhung; Selbstkosten = HKU + F&E + Vertrieb + Verwaltung. Lager wird zu gewichteten Durchschnittskosten bewertet. HK/Stück teilt durch produziert, Selbstkosten/Stück durch abgesetzt.',
        merke: 'Ø-Satz = (AB-Wert + Zugang-Wert) ÷ (AB-Stück + Zugang-Stück). HK/Stück ÷ produziert · Selbstkosten/Stück ÷ abgesetzt.',
        trap: 'Bestandserhöhung wird im GKV ADDIERT, bei HK → HKU aber ABGEZOGEN! Und niemals HK durch die abgesetzte Menge teilen!',
        formula: 'HKU = HK − Bestandserhöhung   |   Ø-Satz = (W_AB + W_Zug) / (M_AB + M_Zug)',
        example: 'M5: AB 1.000×2.000 (2,0M) + Zugang 4.000×2.200 (8,8M) = 10,8M ÷ 5.000 = 2.160 €/Stück. Endbestand 1.500×2.160 = 3,24M → BV = +1,24 MEUR!'
      },
      exercises: [
        {
          id: 'ups-3-q1',
          type: 'calc',
          question: 'Mini-Aufgabe M4: Einkauf (EK 20 + GK 3), Fertigung (EK 30 + GK 50). Produziert: 50.000 Stück, abgesetzt: 46.000 Stück, Bestandserhöhung 8 MEUR. Wie hoch sind die Herstellkosten pro Stück (in EUR)?',
          unit: 'EUR/Stück',
          answer: 2060,
          tolerance: 1,
          hint: 'HK = 20 + 3 + 30 + 50 = 103 MEUR. Achtung: Durch die PRODUZIERTE Menge (50.000) teilen!',
          steps: [
            'Herstellkosten HK = (20 + 3) + (30 + 50) = 103 MEUR = 103.000.000 EUR',
            'HK pro Stück = 103.000.000 ÷ 50.000 (produziert!) = 2.060,00 EUR',
            '(Zum Vergleich: HKU = 103 − 8 = 95 MEUR → 95M ÷ 46.000 abgesetzt = 2.065,22 EUR)'
          ]
        },
        {
          id: 'ups-3-q2',
          type: 'calc',
          question: 'Mini-Aufgabe M5 (Lager): Anfangsbestand 1.000 Stück à 2.000 €, Zugang 4.000 Stück à 2.200 €, Abgang 3.500 Stück. Wie hoch ist der gewichtete Durchschnittssatz in EUR/Stück?',
          unit: 'EUR/Stück',
          answer: 2160,
          tolerance: 1,
          hint: '(1.000 × 2.000 + 4.000 × 2.200) ÷ (1.000 + 4.000).',
          steps: [
            'Gesamtwert = 2.000.000 + 8.800.000 = 10.800.000 EUR',
            'Gesamtmenge = 1.000 + 4.000 = 5.000 Stück',
            'Ø-Satz = 10.800.000 ÷ 5.000 = 2.160 EUR/Stück'
          ]
        },
        {
          id: 'ups-3-q3',
          type: 'mc',
          question: 'Warum teilt man bei HK pro Stück durch die produzierte Menge, bei den Selbstkosten pro Stück aber durch die abgesetzte Menge?',
          options: [
            'Das ist eine willkürliche Konvention im Planspiel',
            'HK fallen für alle produzierten Geräte an; Selbstkosten (inkl. HKU, F&E, Vertrieb, Verwaltung) beziehen sich nur auf die verkauften Geräte',
            'Weil die abgesetzte Menge immer größer ist als die produzierte',
            'Nur um Rundungsfehler zu vermeiden'
          ],
          answer: 1,
          explanation: 'Herstellkosten entstehen für jedes hergestellte Stück (auch fürs Lager); Selbstkosten belasten nur die tatsächlich abgesetzten Einheiten.'
        },
        {
          id: 'ups-3-q4',
          type: 'calc',
          question: 'Lager-Bestandsveränderung (Fortsetzung M5): Anfangsbestand 1.000 Stück à 2.000 € (= 2,00 MEUR), Zugang 4.000 Stück à 2.200 € → Ø-Satz = 2.160 €/Stück. Abgang = 3.500 Stück (Endbestand = 1.500 Stück). Wie hoch ist die Bestandsveränderung in MEUR (2 Nachkommastellen)?',
          unit: 'MEUR',
          answer: 1.24,
          tolerance: 0.02,
          hint: 'Endbestandswert = 1.500 × 2.160 € = 3,24 MEUR → minus Anfangsbestand 2,00 MEUR.',
          steps: [
            'Endbestand Menge = 1.000 + 4.000 − 3.500 = 1.500 Stück',
            'Endbestand Wert = 1.500 × 2.160 € = 3,24 MEUR',
            'Bestandsveränderung = 3,24 − 2,00 = +1,24 MEUR (Bestandserhöhung!)'
          ]
        },
        {
          id: 'ups-3-q5',
          type: 'calc',
          question: 'Selbstkosten-Schema: Herstellkosten HK = 90 MEUR, Bestandserhöhung = 6 MEUR, F&E = 8 MEUR, Vertrieb = 10 MEUR, Verwaltung = 6 MEUR. Wie hoch sind die Selbstkosten in MEUR?',
          unit: 'MEUR',
          answer: 108,
          tolerance: 0.1,
          hint: 'Achtung Vorzeichen: HKU = HK MINUS Bestandserhöhung (90 − 6 = 84)! Dann + F&E + Vertrieb + Verwaltung.',
          steps: [
            'Herstellkosten des Umsatzes (HKU) = 90 − 6 = 84 MEUR',
            'Selbstkosten = 84 + 8 (F&E) + 10 (Vertrieb) + 6 (Verwaltung) = 108 MEUR'
          ]
        },
        {
          id: 'ups-3-q6',
          type: 'tf',
          question: 'Aussage: „Eine Bestandserhöhung im Fertigwarenlager wird sowohl im GKV als auch bei der Berechnung der Herstellkosten des Umsatzes (HKU) mit PLUS addiert.“',
          answer: false,
          explanation: 'Klassische Vorzeichenfalle! Im GKV wird eine Bestandserhöhung mit PLUS (+) addiert — bei der Überleitung von HK zu HKU wird sie dagegen mit MINUS (−) abgezogen!'
        }
      ]
    },
    {
      id: 'ups-4',
      title: 'Deckungsbeitragsrechnung (DB I–V & VHB)',
      subtitle: 'Alle 12 ELO-Folien + VHB-Klassiker: Break-Even, PUG, Make-or-Buy & Engpass!',
      duration: '10 Min',
      xp: 90,
      profPdf: { path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/5 - Deckungsbeitragsrechnung.pdf', page: 1, label: 'Prof-LU 5 Deckungsbeitrag (12 Folien PDF!)' },
      originalVideo: { subjectKey: 'ups', startSec: 1050, label: 'Kapitel-Video S. 5 (17:30)' },
      diagramId: 'db-waterfall',
      scenes: [
        {
          badge: 'Die 5 Stufen (Bericht 10)',
          title: 'Treppe ohne Schlüsselung von DB I bis DB V',
          bullets: [
            'DB I = Umsatz − var. Material − var. Fertigung − Transport (beim Großabnehmer KEIN Transport!)',
            'DB II = DB I − fixe Material-/Fertigungskosten (Erzeugnisfixkosten)',
            'DB III = DB II − Werbung (+ Relaunch) · DB IV = DB III − Entwicklung (Ökologie/Wertanalyse)',
            'DB V = DB IV − Forschung, Vertrieb, Verwaltung → Σ DB V = Betriebsergebnis der GuV!'
          ],
          highlight: 'Kurzfristige Preisuntergrenze = variable Stückkosten (DB I = 0)!',
          caption: 'Probiere den interaktiven DB-Wasserfall im Diagramm-Tab aus!'
        },
        {
          badge: 'Entscheidungs-Logik',
          title: 'Wann fliegt ein Produkt raus?',
          bullets: [
            'DB I < 0: SOFORT streichen – jedes verkaufte Stück verliert direkt Geld!',
            'DB I > 0, aber DB II/III < 0: Nur streichen, wenn die Erzeugnisfixkosten & Werbung wirklich ABBAUBAR sind!',
            'Sind Fixkosten kurzfristig nicht abbaubar, hilft jeder positive DB I bei der Fixkostendeckung!'
          ],
          highlight: 'Reihenfolge merken: Werbung = DB III · Entwicklung = DB IV! DB I ist KEIN Gewinn!',
          caption: 'Genau das ist Probeprüfung Aufgabe 4c (Produkt B) – jetzt kannst du es sauber begründen!'
        }
      ],
      summary: {
        tldr: 'Die mehrstufige DB-Rechnung zieht Fixkosten verursachungsgerecht ohne Schlüsselung ab (DB I → V). Summe aller DB V = Betriebsergebnis. Beim Großabnehmer fallen keine Transportkosten an. Ein Produkt mit DB I < 0 verliert pro Stück Geld.',
        merke: 'I: − var. Kosten (inkl. Transport außer Großabnehmer) · II: − Erzeugnisfix · III: − Werbung · IV: − Entwicklung · V: − Forschung/Vertrieb/Verwaltung.',
        trap: 'DB I ist KEIN Gewinn! Transport beim Großabnehmer = 0! Werbung (DB III) und Entwicklung (DB IV) nicht vertauschen!',
        formula: 'DB I = Erlös − var. Kosten   |   Σ DB V = Betriebsergebnis GuV',
        example: 'M6: Preis 3.000 − Mat 350 − Fert 500 − Transp 50 = 2.100 € DB I/Stück (ohne Transport beim Großabnehmer: 2.150 €!).'
      },
      exercises: [
        {
          id: 'ups-4-q1',
          type: 'calc',
          question: 'Mini-Aufgabe M6: Preis 3.000 €, var. Material 350 €, var. Fertigung 500 €, Transport 50 €, Absatz 10.000 Stück, Erzeugnisfixkosten 12,0 MEUR, Werbung 3,0 MEUR. Berechne DB III (in MEUR).',
          unit: 'MEUR',
          answer: 6,
          tolerance: 0.1,
          hint: 'DB I/Stück = 2.100 € → DB I gesamt = 21,0 MEUR → minus 12,0 (DB II) → minus 3,0 (DB III).',
          steps: [
            'DB I pro Stück = 3.000 − 350 − 500 − 50 = 2.100 €',
            'DB I gesamt = 2.100 × 10.000 = 21,0 MEUR',
            'DB II = 21,0 − 12,0 = 9,0 MEUR',
            'DB III = 9,0 − 3,0 = 6,0 MEUR'
          ]
        },
        {
          id: 'ups-4-q2',
          type: 'mc',
          question: 'Was gilt beim Verkauf an den Großabnehmer im TOPSIM-Planspiel für den Deckungsbeitrag I?',
          options: [
            'Die Transportkosten verdoppeln sich',
            'Es fallen KEINE Transportkosten an, weil der Großabnehmer die Distribution selbst trägt',
            'Die Werbung wird bereits vor DB I abgezogen',
            'Es gibt keinen Unterschied zu Markt 1'
          ],
          answer: 1,
          explanation: 'Handbuch S. 14: Beim Großabnehmer übernimmt der Kunde den Transport → im DB I werden 0 € Transport abgezogen!'
        },
        {
          id: 'ups-4-q3',
          type: 'mc',
          question: 'Produkt B hat DB I = +5 MEUR, aber DB II = −3 MEUR und DB III = −5 MEUR. Wann sollte Produkt B gestrichen werden?',
          options: [
            'Sofort, weil DB II negativ ist – unabhängig von den Fixkosten',
            'Niemals, weil DB I positiv ist',
            'Nur dann, wenn die Erzeugnisfixkosten und Werbung beim Streichen tatsächlich abbaubar sind; sonst hilft DB I = +5 kurzfristig die Fixkosten zu decken',
            'Nur wenn die Abschreibungen steigen'
          ],
          answer: 2,
          explanation: 'Entscheidend ist die Abbaubarkeit der spezifischen Fixkosten: Fallen sie weg, steigt das Ergebnis um 5; bleiben sie bestehen, würde das Ergebnis um 5 sinken!'
        },
        {
          id: 'ups-4-q4',
          type: 'calc',
          question: 'VHB-Quiz-Klassiker (Break-Even): Verkaufspreis = 3.000 €, variable Stückkosten = 1.000 €, gesamte Fixkosten = 4.000.000 €. Ab welcher Stückzahl (Break-Even-Menge) erreicht das Unternehmen die Gewinnschwelle?',
          unit: 'Stück',
          answer: 2000,
          tolerance: 1,
          hint: 'Break-Even-Menge = Fixkosten ÷ Stückdeckungsbeitrag (p − k_v).',
          steps: [
            'Stückdeckungsbeitrag db = 3.000 € − 1.000 € = 2.000 €/Stück',
            'Break-Even-Menge = 4.000.000 € ÷ 2.000 €/Stück = 2.000 Stück',
            'Ab dem 2.001. Stück fließt jeder Stück-DB voll in den Gewinn!'
          ]
        },
        {
          id: 'ups-4-q5',
          type: 'mc',
          question: 'VHB-Quiz-Klassiker (Produktionsprogramm mit Engpass): Eine Maschine ist voll ausgelastet. Produkt A hat 100 € Stück-DB (braucht 10 Min/Stück), Produkt B hat 60 € Stück-DB (braucht 3 Min/Stück). Welches Produkt produzierst du zuerst?',
          options: [
            'Produkt A, weil der absolute Stück-DB (100 €) höher ist',
            'Produkt B, weil der RELATIVE Deckungsbeitrag pro Engpassminute höher ist (20 €/Min vs. 10 €/Min)',
            'Beide genau zu 50 %',
            'Keines von beiden, weil ein Engpass besteht'
          ],
          answer: 1,
          explanation: 'Bei einem Kapazitätsengpass zählt IMMER der relative DB = Stück-DB ÷ Engpassbeanspruchung: B liefert 60/3 = 20 €/Min, A nur 100/10 = 10 €/Min → B hat Vorrang!'
        },
        {
          id: 'ups-4-q6',
          type: 'mc',
          question: 'Kurzfristige Preisuntergrenze & Zusatzauftrag (VHB + LU Folie 11): Ein Großabnehmer bietet 2.000 €/Stück. Variable Stückkosten (ohne Transport) = 1.500 €, volle Selbstkosten = 2.500 €, freie Kapazität vorhanden. Wie entscheidest du kurzfristig?',
          options: [
            'Ablehnen, weil 2.000 € unter den vollen Selbstkosten von 2.500 € liegen',
            'Annehmen, weil 2.000 € über der kurzfristigen Preisuntergrenze (variable Kosten = 1.500 €) liegen → +500 € DB I pro Stück zur Fixkostendeckung!',
            'Ablehnen, weil beim Großabnehmer doppelte Transportkosten anfallen',
            'Nur annehmen, wenn alle Fixkosten abgebaut werden'
          ],
          answer: 1,
          explanation: 'Kurzfristige PUG = variable Stückkosten (1.500 €). Da freie Kapazität vorhanden ist und der Großabnehmer den Transport selbst trägt, verbessert jedes Stück das Ergebnis um +500 €!'
        },
        {
          id: 'ups-4-q7',
          type: 'tf',
          question: 'ELO-Folie 3 & 10: „In der mehrstufigen Deckungsbeitragsrechnung werden Fixkosten per Schlüsselung verteilt, und der DB pro Stück ergibt sich durch Division durch die produzierte Menge.“',
          answer: false,
          explanation: 'Zweifach falsch! Fixkosten werden OHNE Schlüsselung direkt verursachungsgerecht zugeordnet (Folie 3), und der DB pro Stück wird immer durch die ABGESETZTE Menge geteilt (Folie 10)!'
        }
      ]
    },
    {
      id: 'ups-5',
      title: 'Cash-Flow-Spezial & Liquiditätshebel (Quiz nächste Woche!)',
      subtitle: 'Alle 11 Prof-Folien (LU 6): § 297 HGB, Direkt vs. Indirekt, A/B/C, Free CF & 5 Planspiel-Hebel',
      duration: '10 Min',
      xp: 95,
      profPdf: { path: '05_Unternehmensplanspiel/03_Lernunterlagen Rechnungswesen (Prüfung)/6 - Cash-Flow.pdf', page: 1, label: 'Prof-LU 6 Cash-Flow (11 Folien PDF!)' },
      originalVideo: { subjectKey: 'ups', startSec: 1322, label: 'Kapitel-Video S. 6 (22:02)' },
      scenes: [
        {
          badge: 'Einordnung & Methoden (Folien 1–3)',
          title: 'Externes Rechnungswesen: Direkt vs. Indirekt',
          bullets: [
            'Cash-Flow-Rechnung (= Kapitalflussrechnung, KFR) gehört ins EXTERNE Rechnungswesen (Pflicht für Konzerne nach § 297 Abs. 1 HGB)!',
            'Zeigt Innenfinanzierungskraft (Ertrags- & Finanzkraft aus eigener Kraft) für Investoren, Kreditgeber & Aktionäre',
            'Indirekte Methode (Bericht R13 Cash-Flow): Jahresüberschuss − nicht zahlungswirksame Erträge + nicht zahlungswirksame Aufwendungen = CF i.e.S. (COPYFIX: PÜ 11,97 + AfA 8,50 + Pensionsrückst. 3,32 = trad. CF 23,79 → operativer CF 16,58)',
            'Direkte Methode (Bericht R12 Liquiditätsbericht): + zahlungswirksame Einzahlungen (COPYFIX: 213,52 MEUR, davon 80 % aktueller Umsatz 162,62 + Vorperioden-Forderungen 27,95 + Überziehungskredit 22,95) − zahlungswirksame Auszahlungen (213,52 MEUR) → immer identisches Ergebnis!'
          ],
          highlight: 'Achtung Kontrast: Deckungsbeitrag = INTERNES RW · Cash-Flow / KFR = EXTERNES RW (§ 297 Abs. 1 HGB)!',
          caption: 'Merksatz: Der Cash-Flow entfernt alle unbaren Posten (wie AfA, Zuschreibungen, Rückstellungen) aus dem Gewinn.'
        },
        {
          badge: 'A → B → C & Vorzeichen-Fallen (Folien 4–7)',
          title: 'Operativer CF, Free CF & Δ Kasse ohne Vorzeichenfehler',
          bullets: [
            'Operativer CF (A) = PÜ + AfA (+) − Zuschreibungen (−) + Δ Rückst. (+) − Bestandserhöhung FE (−) − Zunahme Forderungen (−)',
            'Investitions-CF (B) = Einzahlungen Anlagenabgang (+) − Auszahlungen Investitionen (−)',
            'FREE CASH-FLOW = A + B (VOR Dividenden & Kredittilgungen! Zeigt Mittel für Dividenden, Wertpapiere & Schuldentilgung)',
            'Δ Kasse = A + B + C (Finanzierung: Kapitalerhöhung +, Kredit +, Dividende −, Zinsen −, Tilgung −) · Überziehungskredit wird in P1–P3 automatisch getilgt!'
          ],
          highlight: 'Vorzeichen-Regel: AfA & Rückstellungs-Aufbau = PLUS (+) · Zuschreibungen, steigende Vorräte & steigende Forderungen = MINUS (−)!',
          caption: '20 % der Umsätze zahlen COPYFIX-Kunden erst in der Folgeperiode → Forderungen binden Cash! Mindestkasse = 0,10 MEUR.'
        },
        {
          badge: '5 Liquiditätshebel & Praxis-Nutzen (Folien 9–10)',
          title: 'Liquidität retten & Insolvenzgefahr erkennen',
          bullets: [
            '1. Desinvestition: Anlagenverkauf zu 20 % vom Restbuchwert · 2. Umsatz steigern (Vorsicht: Kapazität / Fixkosten!)',
            '3. Kosten senken: Staffelpreise nutzen, Personal exakt planen (Vorsicht: Sozialplan & Lagerkosten bei Über-Einkauf!)',
            '4. Zinsen senken: Teuren Überziehungskredit in lang-/kurzfristigen Kredit umschichten · 5. Darlehen für Investitionen aufnehmen',
            '3 Praxis-Nutzen (Folie 10): Wettbewerbsfähigkeit (Invest ohne Bank), Barmittel (Tilgung/Zins/Dividende) & Insolvenzgefahr (mehrjährig negativer CF)'
          ],
          highlight: 'Quiz-Klassiker: Desinvestition bringt im Planspiel exakt 20 % des Restbuchwerts als sofortige Einzahlung!',
          caption: 'Hör dir parallel den neuen „CASH-FLOW-SPEZIAL“-Podcast für unterwegs an – inklusive 6 Live-Quizfragen!'
        }
      ],
      summary: {
        tldr: 'Die Cash-Flow-Rechnung (KFR, externes RW, § 297 Abs. 1 HGB) zeigt die Innenfinanzierungskraft. Indirekt: PÜ + unbare Aufwendungen (AfA, Rückstellungen) − unbare Erträge (Zuschreibungen) ± Working Capital (Zunahme Vorräte/Forderungen = Minus!). Free CF = A + B (vor Dividende/Kredit); Δ Kasse = A + B + C.',
        merke: 'AfA (+) · Zuschreibung (−) · Vorräte/Forderungen steigen (−), sinken (+) · Free CF = A + B · Δ Kasse = A + B + C · Desinvestition = 20 % RBW.',
        trap: 'Free CF ist NICHT Δ Kasse (C mit Dividenden & Krediten fehlt)! Zuschreibungen sind unbare Erträge → MINUS! Und steigende Forderungen/Vorräte ziehen Cash AB!',
        formula: 'A = PÜ + AfA − Zuschr. ± ΔRückst − ΔVorr − ΔFord   |   Free CF = A + B   |   ΔKasse = A + B + C',
        example: 'M7: PÜ 10 + AfA 6 + Rückst 2 − Ford 4 − Vorr 3 = Operativer CF 11 → Free CF = 11 − 15 = −4 → Δ Kasse = −4 + 4 = 0!'
      },
      exercises: [
        {
          id: 'ups-5-q1',
          type: 'calc',
          question: 'Mini-Aufgabe M7: PÜ = 10, Abschreibungen = 6, Pensionsrückstellungen = +2, Forderungen steigen um 4, Vorräte steigen um 3, Investitionen = −15, Bankverbindlichkeiten = +4. Berechne den operativen Cash-Flow (A) in MEUR.',
          unit: 'MEUR',
          answer: 11,
          tolerance: 0.1,
          hint: 'A = 10 + 6 + 2 − 4 − 3.',
          steps: [
            'Traditioneller CF = 10 + 6 + 2 = 18 MEUR',
            'Zunahme Forderungen (−4) & Vorräte (−3) abziehen: 18 − 4 − 3 = 11 MEUR',
            '(Kontrolle: Free CF = 11 − 15 = −4; Δ Kasse = −4 + 4 = 0)'
          ]
        },
        {
          id: 'ups-5-q2',
          type: 'calc',
          question: 'Probeprüfung A5: PÜ 14, AfA 8, Pensionsrückstellungen +3, Vorräte SINKEN um 2, Forderungen STEIGEN um 5, Investitionen −20, Dividende −4, neue Bankkredite +6. Berechne die Veränderung der Kasse (Δ Kasse) in MEUR.',
          unit: 'MEUR',
          answer: 4,
          tolerance: 0.1,
          hint: 'Achtung: Vorräte sinken = +2! A = 14+8+3+2−5 = 22. Dann + B (−20) + C (−4+6).',
          steps: [
            'Operativer CF (A) = 14 + 8 + 3 + 2 (Vorräte sinken!) − 5 (Forderungen steigen) = 22 MEUR',
            'Free CF (A + B) = 22 − 20 = +2 MEUR',
            'Finanzierungs-CF (C) = −4 + 6 = +2 MEUR',
            'Δ Kasse = 22 − 20 + 2 = +4 MEUR'
          ]
        },
        {
          id: 'ups-5-q3',
          type: 'tf',
          question: 'Aussage: „Der Free Cash-Flow entspricht immer genau der Veränderung des Kassenbestands einer Periode.“',
          answer: false,
          explanation: 'Falsch! Der Free Cash-Flow (A + B) wird VOR Finanzierungsmaßnahmen (C: Dividenden, Kreditaufnahme, Tilgung) berechnet. Erst A + B + C ergibt Δ Kasse!'
        },
        {
          id: 'ups-5-q4',
          type: 'mc',
          question: 'Prof-LU 6 (Folie 1 & 2): Wo wird die Cash-Flow-Rechnung (Kapitalflussrechnung) im betrieblichen Rechnungswesen eingeordnet und für wen ist sie nach § 297 Abs. 1 HGB Pflicht?',
          options: [
            'Internes Rechnungswesen; freiwillig nur für die Kostenstellenleitung',
            'Externes Rechnungswesen (Teil des Jahresabschlusses); Pflichtbestandteil für Konzerne nach § 297 Abs. 1 HGB',
            'Internes Rechnungswesen; Pflicht nur bei negativer Bilanzsumme',
            'Steuerrechtliche Nebenrechnung ohne Bedeutung für Investoren oder Kreditgeber'
          ],
          answer: 1,
          explanation: 'Genau! Anders als die Deckungsbeitragsrechnung (internes RW) gehört die Cash-Flow-Rechnung ins EXTERNE Rechnungswesen und ist für Konzerne nach § 297 Abs. 1 HGB Pflicht!'
        },
        {
          id: 'ups-5-q5',
          type: 'calc',
          question: 'Prof-LU 6 Vorzeichen-Drill (Folie 4): Jahresüberschuss = 100, Abschreibungen = 30, Zuschreibungen = 10, Rückstellungen steigen um 15, Fertigerzeugnisse (Vorräte) steigen um 20, Forderungen SINKEN um 12. Berechne den operativen Cash-Flow (in MEUR).',
          unit: 'MEUR',
          answer: 127,
          tolerance: 0.1,
          hint: 'AfA (+), Zuschreibungen (−!), Rückstellungen (+), Bestandserhöhung FE (−), Forderungsabnahme (+!).',
          steps: [
            'Jahresüberschuss: +100',
            '+ Abschreibungen (+30) − Zuschreibungen (−10) + Rückstellungsaufbau (+15) = 135',
            '− Bestandserhöhung Vorräte (−20) + Abnahme Forderungen (+12) = 127 MEUR!'
          ]
        },
        {
          id: 'ups-5-q6',
          type: 'mc',
          question: 'Prof-LU 6 (Folie 9 – Liquidität im Planspiel): Zu welchem Prozentsatz des Restbuchwerts führt eine Desinvestition (Verkauf von Anlagevermögen) im TOPSIM-Planspiel zu einer Einzahlung, und was passiert mit einem Überziehungskredit bei positivem Δ Kasse in P1–P3?',
          options: [
            '100 % des Restbuchwerts; Überziehungskredit muss manuell gekündigt werden',
            '50 % des Restbuchwerts; Überziehungskredit läuft automatisch 5 Jahre weiter',
            '20 % des Restbuchwerts; ein bestehender Überziehungskredit wird in P1–P3 automatisch durch das System zurückgeführt',
            '0 % Einzahlung; Anlagen können im Planspiel gar nicht verkauft werden'
          ],
          answer: 2,
          explanation: 'Exakt laut Folie 7 & 9: Desinvestition erlöst 20 % vom Restbuchwert, und ein bestehender Überziehungskredit wird in den Perioden 1 bis 3 automatisch vom System getilgt!'
        },
        {
          id: 'ups-5-q7',
          type: 'mc',
          question: 'Prof-LU 6 (Folie 3 & 6): Welche Aussage zu direkter vs. indirekter Methode und zum Free Cash-Flow stimmt?',
          options: [
            'Die direkte Methode liefert immer einen höheren Cash-Flow als die indirekte Methode',
            'Beide Methoden liefern denselben Cash-Flow i.e.S.; der Free Cash-Flow (A + B) zeigt vor Dividenden und Tilgungen, wie viel Geld für Ausschüttungen, Wertpapiere oder Schuldentilgung verfügbar ist',
            'Dividenden werden bereits vor dem Free Cash-Flow abgezogen',
            'Abschreibungen werden bei der indirekten Methode abgezogen, weil sie Geld kosten'
          ],
          answer: 1,
          explanation: 'Beide Methoden kommen zum selben Cash-Flow (TOPSIM nutzt die indirekte Methode), und der Free Cash-Flow liegt VOR Dividenden und Kredittilgungen (Folie 3 & 6)!'
        },
        {
          id: 'ups-5-q8',
          type: 'mc',
          question: 'TOPSIM-Berichte R12 vs. R13: Welche Aussage unterscheidet die DIREKTE von der INDIREKTEN Cash-Flow-/Liquiditätsrechnung im Planspiel korrekt?',
          options: [
            'Bericht R12 (Liquiditätsbericht) folgt der DIREKTEN Methode (Einzahlungen − Auszahlungen, inkl. 80 % Sofortzahlung & 20 % Vorperioden-Forderungen); Bericht R13 (Cash-Flow) folgt der INDIREKTEN Methode (Start beim Periodenüberschuss ± unbare Posten & Working Capital)',
            'R12 ist indirekt und R13 ist direkt',
            'In R12 werden Abschreibungen als Auszahlung abgezogen',
            'R12 und R13 liefern unterschiedliche Kassenendbestände'
          ],
          answer: 0,
          explanation: 'Exakt laut Planspiel-Hilfestellungen & LU 6: R12 Liquidität = direkte Methode (reale Ein- und Auszahlungen, Mindestkasse 0,10 MEUR), R13 Cash-Flow = indirekte Methode (Start beim PÜ). Beide führen zur exakt selben Kassenveränderung!'
        }
      ]
    },
    {
      id: 'ups-6',
      title: 'Teamrollen (Belbin), DISG-Modell & TOPSIM-Erfolgshebel',
      subtitle: 'Vorlesung Prof. Jaritz (9 Belbin-Rollen), DISG-Persönlichkeitsmodell & Planspiel-Logik',
      duration: '8 Min',
      xp: 70,
      profPdf: { path: '05_Unternehmensplanspiel/04_Teamrollen/Teamrollen (Vorlesung).pdf', page: 7, label: 'Prof. Jaritz Teamrollen (PDF)' },
      scenes: [
        {
          badge: 'Belbin (3 × 3 Rollen)',
          title: 'Die 9 Teamrollen nach Meredith Belbin',
          bullets: [
            'Wissensorientiert (Denken): Erfinder (kreativ) · Beobachter (kritisch/abwägend) · Spezialist (Fachwissen)',
            'Handlungsorientiert (Tun): Macher (Antreiber unter Druck) · Umsetzer (diszipliniert) · Perfektionist (Detail/Fehlercheck)',
            'Kommunikationsorientiert (Menschen): Koordinator (Überblick/Delegation) · Teamarbeiter (Harmonie) · Weichensteller (Kontakte/Ideen von außen)'
          ],
          highlight: 'Jede Rolle hat „zulässige Schwächen“ (allowable weaknesses) – niemand muss alles allein können!',
          caption: 'Ausgewogene Teams decken alle 3 Orientierungen ab (denken, handeln, kommunizieren).'
        },
        {
          badge: 'Persönlichkeit im Team',
          title: 'Das DISG-Persönlichkeitsmodell (D · I · S · G)',
          bullets: [
            '2 Achsen: Aufgaben- vs. Menschenorientierung sowie aktiv/extrovertiert vs. zurückhaltend/analytisch → 4 Verhaltensstile (keine Schublade, sondern Mischprofil!)',
            'D – Dominant (Rot): ergebnisorientiert, direkt, entscheidungsstark, risikobereit (Gefahr: Ungeduld, Übergehen anderer)',
            'I – Initiativ (Gelb): kommunikativ, optimistisch, begeisternd, kreativ (Gefahr: Detailvergessenheit, Sprunghaftigkeit)',
            'S – Stetig (Grün): harmonisch, verlässlich, geduldig, teamorientiert (Gefahr: Konfliktscheu, zögerlich bei schnellem Wandel)',
            'G – Gewissenhaft (Blau): analytisch, präzise, fakten- & qualitätsorientiert (Gefahr: Perfektionismus, Analyse-Paralyse)'
          ],
          highlight: 'Brücke DISG ↔ Belbin im TOPSIM-Vorstand: D = Macher/Entscheider · I = Weichensteller/Pitch · S = Teamarbeiter · G = Beobachter/Perfektionist (Bilanz, DB & Cash-Flow)!',
          caption: 'Erfolgreiche Planspiel-Teams nutzen DISG- & Belbin-Unterschiede bewusst, statt Konflikte gegeneinander auszuspielen.'
        },
        {
          badge: 'TOPSIM-Praxis',
          title: 'Warum Strategie + Rechnungswesen zusammenhängen',
          bullets: [
            'Aktienkurs reagiert auf Gewinn, Eigenkapitalrendite, F&E-Zukunftsfähigkeit & Ausschüttung',
            'Kapazitätsengpässe (Anlagen/Personal) oder Fehlproduktionen zerstören DB und Liquidität gleichzeitig',
            'Mindestkasse 0,10 MEUR im Blick behalten: Sonst automatischer, teurer Überziehungskredit!'
          ],
          highlight: 'Erfolgsformel im Planspiel: Klare Teamrollen + DB-Rechnung vor Preisentscheidung + Cash-Flow-Check!',
          caption: 'Perfekte Brücke zwischen Spielbetrieb (50 % Note) und Rechnungswesen-Prüfung (50 % Note).'
        },
        {
          badge: 'NEU (ELO): Spielbetrieb P1',
          title: 'Aufgabe P1 – Image- & Werbevideo (COPYFIX AG)',
          bullets: [
            'Vorgaben: exakt 60 Sekunden (±10 % Toleranz, also 54–66 s), max. 2 USPs klar herausarbeiten, Zielgruppe = Bürofachhandel & Geschäftskunden (B2B)!',
            '10 Merkmale guter Werbung: Zielgruppenfokus, klare Kernbotschaft, Emotion + Nutzen, Originalität, Glaubwürdigkeit, prägnante Visualisierung, Wiedererkennung (Marke), Call-to-Action, Konsistenz & rechtliche Sauberkeit.',
            'Plenum-Voting & Spiel-Effekt: Erhält euer Video >10 % der Stimmen im Plenum → direkter Bekanntheits-Bonus in Markt 1!',
            'Benotung (2 Prüfer, Abrundungsregel): −0,5 Notenmalus bei Zeit- oder Fristverstoß · +1,0 Bonusmöglichkeit bei Bestehensgrenze 4,0.'
          ],
          highlight: 'Achtung P1-Falle: Maximal 2 USPs & 54–66 Sekunden strikt einhalten – sonst drohen sofort −0,5 Malus!',
          caption: 'Direkt aus der neuen ELO-Datei „Aufgabe P1 - Image- und Werbevideo.pdf“!'
        }
      ],
      summary: {
        tldr: 'Meredith Belbin unterscheidet 9 Teamrollen in 3 Gruppen (wissens-, handlungs-, kommunikationsorientiert) mit zulässigen Schwächen. Ergänzend beschreibt das DISG-Modell 4 Verhaltensstile (Dominant, Initiativ, Stetig, Gewissenhaft), die im TOPSIM-Vorstand gezielt kombiniert werden sollten.',
        merke: '3×3 Belbin: Wissen (Erfinder, Beobachter, Spezialist) · Handlung (Macher, Umsetzer, Perfektionist) · Kommunikation (Koordinator, Teamarbeiter, Weichensteller) · DISG = Dominant (Rot), Initiativ (Gelb), Stetig (Grün), Gewissenhaft (Blau).',
        trap: 'Weder Belbin-Rollen noch DISG-Typen sind starre Schubladen — Menschen zeigen Mischprofile, und jede Stärke bringt typische zulässige Schwächen mit.',
        formula: '3 Gruppen × 3 Rollen = 9 Belbin-Teamrollen   |   DISG = 4 Verhaltenstypen (2 Achsen)',
        example: 'Ein reines „Erfinder/I“-Team entwickelt tolle Ideen, aber ohne „Umsetzer/Perfektionist (G)“ werden die TOPSIM-Eingaben fehlerhaft oder zu spät fertig!'
      },
      exercises: [
        {
          id: 'ups-6-q1',
          type: 'mc',
          question: 'Welche drei Rollen gehören laut Belbin (Vorlesung Prof. Jaritz) zu den HANDLUNGSORIENTIERTEN Teamrollen?',
          options: [
            'Erfinder, Beobachter, Spezialist',
            'Macher, Umsetzer, Perfektionist',
            'Koordinator, Teamarbeiter, Weichensteller',
            'Vorstand, Controller, Vertriebsleiter'
          ],
          answer: 1,
          explanation: 'Handlungsorientiert = Macher, Umsetzer, Perfektionist. Wissensorientiert = Erfinder, Beobachter, Spezialist. Kommunikationsorientiert = Koordinator, Teamarbeiter, Weichensteller.'
        },
        {
          id: 'ups-6-q2',
          type: 'mc',
          question: 'Welcher Belbin-Rolle entspricht die Stärke „untersucht Vorschläge kühl und kritisch auf Machbarkeit“ mit der zulässigen Schwäche „wirkt wenig motivierend“?',
          options: [
            'Erfinder',
            'Weichensteller',
            'Beobachter (Monitor Evaluator)',
            'Teamarbeiter'
          ],
          answer: 2,
          explanation: 'Der Beobachter (wissensorientiert) prüft nüchtern, strategisch und kritisch auf Machbarkeit – seine zulässige Schwäche ist geringe Inspirationswirkung.'
        },
        {
          id: 'ups-6-q3',
          type: 'tf',
          question: 'Aussage: „Nach Belbin darf jede Person in einem 5-köpfigen Team immer nur exakt eine einzige Teamrolle ausüben, und Schwächen dürfen nicht vorkommen.“',
          answer: false,
          explanation: 'Falsch! Jede Belbin-Rolle hat bewusste „zulässige Schwächen“, und in kleineren Teams übernehmen Personen ganz normal mehrere Rollen gleichzeitig.'
        },
        {
          id: 'ups-6-q4',
          type: 'mc',
          question: 'Welche drei Belbin-Teamrollen bilden die KOMMUNIKATIONSORIENTIERTE Gruppe?',
          options: [
            'Koordinator, Teamarbeiter, Weichensteller',
            'Erfinder, Beobachter, Spezialist',
            'Macher, Umsetzer, Perfektionist',
            'Produktmanager, Controller, CEO'
          ],
          answer: 0,
          explanation: 'Kommunikationsorientiert (Menschen): Koordinator (Überblick/Delegation), Teamarbeiter (Harmonie), Weichensteller (externe Netzwerke & Chancen).'
        },
        {
          id: 'ups-6-q5',
          type: 'mc',
          question: 'Im TOPSIM-Planspiel sinkt der Kassenbestand am Periodenende unter die Mindestkasse von 0,10 MEUR. Was passiert automatisch?',
          options: [
            'Das Unternehmen erhält einen zinsfreien Zuschuss vom Staat',
            'Das System nimmt automatisch einen teuren Überziehungskredit auf, um mindestens 0,10 MEUR Kasse herzustellen — das drückt Gewinn und Aktienkurs!',
            'Die Produktion wird automatisch verdoppelt',
            'Alle Kundenrechnungen werden sofort zu 100 % bar bezahlt'
          ],
          answer: 1,
          explanation: 'Mindestkasse 0,10 MEUR im Blick behalten! Ein ungeplanter Überziehungskredit verursacht hohe Strafzinsen — besser vorher gezielt günstigeren kurz-/langfristigen Kredit planen!'
        },
        {
          id: 'ups-6-q6',
          type: 'mc',
          question: 'Welches Risiko droht einem TOPSIM-Team, das ausschließlich aus „Erfindern“ und „Weichenstellern“ ohne „Umsetzer“ und „Perfektionist“ besteht?',
          options: [
            'Keine neuen Produktideen',
            'Viele kreative Strategien, aber fehlerhafte Zahleneingaben, verpasste Fristen und mangelnde Detailkontrolle bei Cash-Flow & Kapazitäten',
            'Zu hohe Disziplin bei der Umsetzung',
            'Gar kein Risiko, weil kreative Rollen immer genügen'
          ],
          answer: 1,
          explanation: 'Belbin-Kernbotschaft: Erst die Balance aus Wissen (Denken), Handlung (Umsetzer/Perfektionist!) und Kommunikation macht ein Planspiel-Team dauerhaft erfolgreich.'
        },
        {
          id: 'ups-6-q7',
          type: 'mc',
          question: 'NEU (ELO Aufgabe P1 – Image- und Werbevideo): Welche formalen Vorgaben gelten für das COPYFIX-Werbevideo und welchen Spielvorteil bringt ein erfolgreiches Plenum-Voting?',
          options: [
            '5 Minuten Länge, mindestens 8 USPs, kein Einfluss auf das Spielergebnis',
            '60 Sekunden (±10 % = 54–66 s), maximal 2 USPs, Zielgruppe Bürofachhandel/Unternehmen; >10 % der Plenum-Stimmen bringen einen Bekanntheits-Bonus in Markt 1 (bei Zeit-/Fristverstoß drohen −0,5 Notenmalus)',
            '30 Sekunden ohne Ton; ausschließlich für Privatkunden',
            'Beliebige Länge ohne Bewertungsrelevanz'
          ],
          answer: 1,
          explanation: 'Exakt aus Aufgabe P1 (ELO): 60 s (±10 %), max. 2 USPs, B2B-Zielgruppe (Bürofachhandel/Unternehmen), >10 % Stimmen im Plenum → Bekanntheits-Bonus in Markt 1; Zeit-/Fristverstoß = −0,5 Malus!'
        },
        {
          id: 'ups-6-q8',
          type: 'mc',
          question: 'Wofür stehen die vier Buchstaben des DISG-Persönlichkeitsmodells zur Reflexion von Teamverhalten?',
          options: [
            'Digital, Innovativ, Strategisch, Global',
            'Dominant (ergebnisorientiert/direkt), Initiativ (kommunikativ/begeisternd), Stetig (harmonisch/verlässlich), Gewissenhaft (analytisch/präzise)',
            'Delegierend, Instruierend, Steuernd, Gruppierend',
            'Defensiv, Intuitiv, Spontan, Generisch'
          ],
          answer: 1,
          explanation: 'DISG = Dominant (Rot), Initiativ (Gelb), Stetig (Grün), Gewissenhaft (Blau) — beschreibt Verhaltenspräferenzen entlang der Achsen Aufgaben- vs. Menschenorientierung und aktiv vs. zurückhaltend.'
        },
        {
          id: 'ups-6-q9',
          type: 'mc',
          question: 'In einem TOPSIM-Team möchte ein Mitglied „einfach sportlich viele Rahmen bestellen“, während ein anderes erst „alles exakt durchrechnen“ will (Teamrollen-Folie 3). Welche DISG-/Belbin-Kombination prallt hier aufeinander und wie löst man das produktiv?',
          options: [
            'Ausschließlich zwei Gewissenhafte streiten über Farben',
            'Ein eher Dominanter/Initiativer („Macher/Erfinder“) trifft auf einen Gewissenhaften („Beobachter/Perfektionist“) — Lösung: Stärken respektieren, erst Fakten/DB/Cash-Flow prüfen (G) und dann zügig entscheiden (D)!',
            'Alle Teammitglieder müssen denselben DISG-Typ haben, damit es keine Diskussionen gibt',
            'Im Planspiel sollte man immer ohne Rechnung entscheiden'
          ],
          answer: 1,
          explanation: 'Folie 3 & 13: Unterschiedliche Teamrollen/DISG-Typen sind eine Stärke — wenn man sie kennt und respektiert, verbindet man fundierte Zahlenprüfung (G / Beobachter) mit Entscheidungskraft (D / Macher)!'
        }
      ]
    }
  ]
};
