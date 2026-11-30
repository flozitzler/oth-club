#!/usr/bin/env python3
"""
Generates 5 engaging 2-host German study podcasts ("OTH Club – Für die Fahrt")
for Flo's 7th semester at OTH Regensburg using Microsoft Neural TTS (edge-tts) + ffmpeg.
Also exports exact chapter timestamps to public/podcasts/podcasts_meta.json
and copies the MP3s to Desktop/Lernen jetzt/Podcasts (für die Fahrt)/.
"""

import asyncio
import json
import math
import os
import shutil
import struct
import subprocess
import tempfile
import wave
from pathlib import Path
import edge_tts

ROOT = Path("/Users/flozitzmann/.gemini/antigravity/scratch/oth-lernapp")
OUT_DIR = ROOT / "public" / "podcasts"
DESKTOP_PODCASTS = Path("/Users/flozitzmann/Desktop/Lernen jetzt/Podcasts (für die Fahrt)")
FFMPEG = "/Users/flozitzmann/.local/bin/ffmpeg"

VOICE_MAX = "de-DE-ChristophNeural"  # Host 1: locker, strukturiert, erklärt klar
VOICE_LENA = "de-DE-TanjaNeural"     # Host 2: hakt nach, bringt Beispiele & Klausurfallen

PODCASTS = [
    {
        "id": "wp",
        "filename": "01_Wirtschaftspolitik_Podcast.mp3",
        "title": "Wirtschaftspolitik: Diagramme, Fallen & Ruddies-Code",
        "subtitle": "Prof. Ruddies · Marktversagen, Phillips, IS-LM, AS-AD, Fiskal- & Geldpolitik",
        "subjectId": "wp",
        "color": "#f59e0b",
        "description": "Alles was du bei Ruddies brauchst: Wie du jede Aussage im 5-Schritt-Schema zerlegst, warum die Phillips-Kurve langfristig senkrecht steht, wie du IS-LM und AS-AD blind im Kopf durchgehst und wo die Geld- und Fiskalpolitik ihre Fallen hat.",
        "chapters": [
            {
                "title": "Intro & Der Ruddies-Prüfungscode",
                "turns": [
                    ("Max", "Hey Flo! Willkommen bei deinem OTH-Club Lernpodcast für die Fahrt. Heute knacken wir Wirtschaftspolitik bei Professor Ruddies."),
                    ("Lena", "Und ganz ehrlich: Wirtschaftspolitik klingt erstmal trocken, aber bei Ruddies ist das eigentlich wie ein Spiel mit festen Spielregeln. Wenn du sein Schema kennst, sammelst du extrem sicher Punkte."),
                    ("Max", "Genau! Seine Aufgaben starten fast immer mit einer steilen These aus Zeitung oder Fernsehen, sowas wie: Der Staat muss nur mehr Geld ausgeben, dann verschwindet die Arbeitslosigkeit. Und dann fragt er: Hat der Kommentator Recht? Bewerten Sie graphisch und verbal."),
                    ("Lena", "Und die wichtigste Regel vorweg: Die Antwort bei Ruddies ist fast nie ein glattes Ja oder Nein. Sie lautet fast immer: Nur kurzfristig, nur teilweise oder unter bestimmten Bedingungen!"),
                    ("Max", "Merk dir das Fünf-Schritt-Rezept: Erstens ein klares Urteil in einem Satz. Zweitens Modell nennen und Grafik zeichnen. Drittens die Wirkungskette mit Pfeilen erklären. Viertens das große Aber – also kurzfristig gegen langfristig oder Sonderfälle wie Fallen und Time-Lags. Und fünftens ein kurzes Fazit."),
                ]
            },
            {
                "title": "Kapitel 1: Marktversagen, Pigou, Coase & Phillips-Kurve",
                "turns": [
                    ("Lena", "Lass uns direkt in Kapitel eins springen. Warum darf der Staat überhaupt in die Marktwirtschaft eingreifen? Drei Gründe: Marktversagen, ungewünschte Verteilung und Konjunkturschwankungen."),
                    ("Max", "Beim Marktversagen musst du vier Ursachen wie im Schlaf aufsagen können: Erstens öffentliche Güter – nicht rivalisierend und nicht ausschließbar, Stichwort Trittbrettfahrer wie bei der Landesverteidigung. Zweitens externe Effekte. Drittens natürliche Monopole wie Stromnetze. Und viertens asymmetrische Information – also Moral Hazard und Adverse Selektion."),
                    ("Lena", "Achtung, Lieblingsfalle von Ruddies! Wenn ein Markt versagt, heißt das automatisch, der Staat muss eingreifen?"),
                    ("Max", "Nein! Genau da grätscht er rein: Es gibt auch Staatsversagen durch Informationsmängel, Wiederwahl-Denken und Lobbyismus. Sein Merksatz lautet: Der Staat muss nachweisen, dass er es besser kann als der Markt – zum Beispiel per Kosten-Nutzen-Analyse."),
                    ("Lena", "Und bei negativen externen Effekten, wie einer Chemiefabrik am Fluss: Die sozialen Grenzkosten liegen über den privaten Grenzkosten. Deshalb produziert der Markt zu viel zu einem zu niedrigen Preis. Die Lösung ist die Pigou-Steuer in Höhe der externen Grenzkosten – sie schiebt das Angebot nach oben auf das soziale Optimum."),
                    ("Max", "Oder das Coase-Theorem: Private Verhandlung löst das Problem auch ohne Staat – aber nur, wenn Eigentumsrechte klar verteilt sind und kaum Transaktionskosten anfallen. Beim Klimawandel mit Milliarden Menschen scheitert Coase also."),
                    ("Lena", "Jetzt das nächste große Diagramm: die Phillips-Kurve! Ursprünglich ein Trade-off zwischen Inflation und Arbeitslosigkeit. Aber was passiert, wenn der Staat das ausnutzen will?"),
                    ("Max", "Kurzfristig wandern wir auf der Kurve von Punkt A nach B: Mehr Inflation überrascht die Arbeitnehmer, der Reallohn sinkt unbemerkt, Firmen stellen Leute ein, Arbeitslosigkeit fällt. Aber niemand irrt dauerhaft! In der nächsten Lohnrunde fordern die Leute Inflationsausgleich. Der Reallohn steigt zurück, die Arbeitslosigkeit landet wieder auf der natürlichen Quote – und die ganze Kurve verschiebt sich nach oben zu Punkt C."),
                    ("Lena", "Kurz für dich am Steuer: Wie verläuft die langfristige Phillips-Kurve? Drei, zwei, eins... genau, senkrecht bei der natürlichen Arbeitslosenquote! Langfristig gibt es keinen Zielkonflikt, sondern Zielharmonie – Preisstabilität ist die Voraussetzung für Beschäftigung."),
                    ("Max", "Und noch kurz zur Inflation: Verlierer sind Arbeitnehmer wegen des Lohn-Lags, Rentner wegen Transfer-Lag, Gläubiger und Steuerzahler wegen der kalten Progression. Gewinner sind Schuldner und der Staat."),
                ]
            },
            {
                "title": "Kapitel 2: Keynes vs. Neoklassik, IS-LM & Die zwei Fallen",
                "turns": [
                    ("Lena", "Kommen wir zum Herzstück von Kapitel zwei: Keynesianismus gegen Neoklassik. Stell dir einfach zwei Ärzte vor."),
                    ("Max", "Der Neoklassiker sagt: Der Körper – also der private Sektor – ist stabil und heilt sich selbst über flexible Preise und Löhne. Jedes Angebot schafft sich nach Say seine Nachfrage. Geld ist langfristig neutral, Primärziel ist Preisstabilität, und der Staat soll nur Ordnungspolitik machen."),
                    ("Lena", "Der Keynesianer widerspricht: Der Markt ist instabil, Löhne sind nach unten starr, wir können im Unterbeschäftigungsgleichgewicht stecken bleiben. Deshalb bestimmt die Nachfrage das Einkommen – und der Staat muss kurzfristig antizyklisch mit Deficit Spending eingreifen."),
                    ("Max", "Im einfachen Einnahmen-Ausgaben-Modell gibt es den Multiplikator eins durch eins minus c. Bei einer Konsumquote c von null komma acht ist der Ausgabenmultiplikator fünf, der Steuermultiplikator nur minus vier – weil Staatsausgaben voll wirken, Steuersenkungen aber teilweise gespart werden. Und das Haavelmo-Theorem sagt: Selbst steuerfinanzierte Staatsausgaben haben dort einen Multiplikator von eins."),
                    ("Lena", "Aber Achtung Klausurfalle! Gilt Haavelmo auch im IS-LM-Modell?"),
                    ("Max", "Nein! Denn im IS-LM-Modell ist der Zins nicht mehr fix. Schauen wir uns beide Verschiebungen im Kopf an: Erstens expansive Fiskalpolitik – mehr Staatsausgaben verschieben die IS-Kurve nach rechts. Einkommen steigt, die Leute brauchen mehr Transaktionskasse, die Geldnachfrage steigt, also steigt der Zins! Und der höhere Zins verdrängt private Investitionen. Das ist Crowding Out!"),
                    ("Lena", "Zweitens expansive Geldpolitik: Die Zentralbank erhöht die Geldmenge, die LM-Kurve verschiebt sich nach rechts. Der Zins sinkt, Investitionen steigen, Einkommen steigt. Merksatz: Fiskalpolitik bewegt IS und erhöht den Zins; Geldpolitik bewegt LM und senkt den Zins!"),
                    ("Max", "Und jetzt die beiden berühmten Fallen, die Ruddies liebt: Liquiditätsfalle und Investitionsfalle. Bei der Liquiditätsfalle – wie in Japan nach 1990 – ist die LM-Kurve waagerecht. Neues Geld versickert in der Spekulationskasse, der Zins sinkt nicht weiter. Bei der Investitionsfalle ist die IS-Kurve senkrecht: Der Zins sinkt zwar, aber Firmen investieren aus Pessimismus trotzdem nicht."),
                    ("Lena", "In beiden Fallen gilt derselbe goldene Satz: Geldpolitik ist völlig wirkungslos, aber Fiskalpolitik wirkt zu hundert Prozent ohne jedes Crowding Out!"),
                ]
            },
            {
                "title": "AS-AD: Kurzfristig vs. Langfristig (Die Synthese)",
                "turns": [
                    ("Max", "Im AS-AD-Modell kommen endlich die Preise ins Spiel. Kurzfristig sind die Nominallöhne starr – deshalb steigt die AS-Kurve an. Langfristig sind alle Preise und Löhne flexibel – die AS-Kurve steht senkrecht beim Vollbeschäftigungs-Einkommen."),
                    ("Lena", "Was passiert also bei expansiver Fiskal- oder Geldpolitik im AS-AD?"),
                    ("Max", "Beide verschieben die AD-Kurve nach rechts. Kurzfristig steigen Produktion und Preise. Aber langfristig prallt die Nachfrage gegen die senkrechte AS-Kurve! Die Preise steigen immer weiter, die reale Geldmenge M durch P schrumpft, LM wandert zurück nach links."),
                    ("Lena", "Das Ergebnis langfristig: Bei Fiskalpolitik gibt es vollständiges Crowding Out – nur Preisniveau und Zins steigen, das Einkommen bleibt gleich. Bei Geldpolitik steigen die Preise proportional zur Geldmenge, Einkommen und Zins bleiben gleich – Geld ist langfristig neutral!"),
                    ("Max", "Und genau das ist Ruddies' großes Fazit aus Kapitel zwei: Kein Konzept löst alles allein. Langfristig zählt die Angebotsseite, kurzfristig hilft eine verstetigende Nachfragepolitik."),
                ]
            },
            {
                "title": "Kapitel 3: Fiskalregeln, EZB-Geldpolitik & Arbeitsmarkt",
                "turns": [
                    ("Lena", "Zum Finale noch Kapitel drei – die Instrumente! Bei der Fiskalpolitik unterscheidest du zwischen diskretionären Programmen, die an den drei Time-Lags scheitern können – Erkennungs-Lag, Handlungs-Lag und Wirkungs-Lag – und automatischen Stabilisatoren wie progressiven Steuern und Arbeitslosengeld, die sofort ohne Beschluss wirken."),
                    ("Max", "Bei den Fiskalregeln merk dir die harten Zahlen: Maastricht heißt maximal drei Prozent Defizit und sechzig Prozent Schuldenquote. Die deutsche Schuldenbremse erlaubt dem Bund null komma drei fünf Prozent strukturelles Defizit – konjunkturelle Defizite sind aber erlaubt! Und ganz aktuell durch die Grundgesetzänderung im März 2025: Verteidigung über ein Prozent des BIP ist ausgenommen, plus fünfhundert Milliarden Euro Sondervermögen Infrastruktur über zwölf Jahre."),
                    ("Lena", "Ruddies' Lieblingszitat zu Staatsschulden: Schulden von heute sind die Steuern von morgen – Aber: Keine Tilgung nötig, der Staat kann den Schulden entwachsen!"),
                    ("Max", "Jetzt Geldpolitik der EZB: Vorrangiges Ziel ist Preisstabilität – mittelfristig zwei Prozent Inflation, symmetrisch. Warum nicht null Prozent? Wegen Messfehlern, als Puffer für Zinssenkungen und als Sicherheitsabstand zur Deflation."),
                    ("Lena", "Beim Geldschöpfungsmultiplikator merk dir: Die Zentralbank steuert nur das Zentralbankgeld, das Giralgeld schaffen die Geschäftsbanken per Kreditvergabe! Die Formel lautet eins geteilt durch c plus r mal eins minus c. Und beim Mengentender setzt die EZB den Zins, die Banken bieten Mengen – bei Überzeichnung wird anteilig repartiert."),
                    ("Max", "Und noch die Zinsgrenzen im Interbankenmarkt: Spitzenrefinanzierungsfazilität ist die Obergrenze, Einlagefazilität die Untergrenze. Mindestreserve liegt bei einem Prozent und wird mit null Prozent verzinst."),
                    ("Lena", "Ganz zum Schluss noch die Arbeitsmarktpolitik: Gegen friktionelle Arbeitslosigkeit hilft bessere Vermittlung, gegen strukturelle helfen Bildung und Deregulierung – aber bloß keine Erhaltungssubventionen oder Zölle für sterbende Branchen! Die kosten florierende Branchen Geld und schaffen langfristig mehr Arbeitslosigkeit."),
                    ("Max", "Mega stark, Flo! Du hast gerade die komplette Wirtschaftspolitik in einem Rutsch durchgehört. Wenn du zuhause bist, schnapp dir ein leeres Blatt und zeichne einmal Phillips, IS-LM und AS-AD blind – dann bist du absolut klausurready. Gute Fahrt!"),
                ]
            }
        ]
    },
    {
        "id": "iuf",
        "filename": "02_Internationale_Unternehmensfuehrung_Podcast.mp3",
        "title": "IUF: Bayer-DSO, Leffers-Modelle & Wörz-Organisation",
        "subtitle": "Prof. Leffers & Prof. Wörz-Hackenberg · Eine gemeinsame 90-Min Closed-Book-Klausur",
        "subjectId": "iuf",
        "color": "#6366f1",
        "description": "Das komplette Doppelpaket für die schwerste Closed-Book-Klausur: Alle Leffers-Modelle am Fall Bayer (Bleicher, Fiedler, DuPont, EVA, DCF, Governance, Kultur) plus der rote Faden von Wörz-Hackenberg (Tribe, Dunbar, Harari, Regionalmodelle, Organisationsformen, Mintzberg & DEI).",
        "chapters": [
            {
                "title": "Intro: Zwei Prüferinnen, eine Klausur & Der Bayer-Code",
                "turns": [
                    ("Max", "Hey Flo! Heute im OTH-Club Podcast: Internationale Unternehmensführung – dein größter Closed-Book-Brocken. Eine gemeinsame 90-Minuten-Klausur, geschrieben von Professorin Leffers und Professorin Wörz-Hackenberg."),
                    ("Lena", "Und das Gute ist: Beide Teile haben einen klaren roten Faden! Bei Leffers dreht sich jede einzelne Aufgabe um die Bayer AG und ihren riesigen Umbau namens Dynamic Shared Ownership, kurz DSO."),
                    ("Max", "Richtig! Merk dir die vier Eckdaten zu Bayer: Halb so viele Managementebenen, Arbeiten in 90-Tage-Zyklen, Führungskräfte werden vom Chef zum Coach, und als Leitbild gilt Vision Health for all, Hunger for none, Mission Science for a better life und die Werte LIFE – Leadership, Integrity, Flexibility, Efficiency."),
                    ("Lena", "Und wie vergibt Leffers ihre Punkte? Immer im Vier-Schritt-Muster: Erstens Modell mit Autor nennen. Zweitens sauber zuordnen mit dem Wort weil – ohne Begründung gibt es höchstens die halben Punkte! Drittens konkret auf Bayer anwenden, denn Anwendung zählt doppelt. Und viertens eine Grenze des Modells am Beispiel Bayer nennen."),
                ]
            },
            {
                "title": "Leffers Kap 1 & 2: Führung, Kotter & St. Galler Matrix",
                "turns": [
                    ("Max", "In Kapitel eins unterscheidest du drei Aspekte der Unternehmensführung: Institutionell – wer führt, also die Ebenen. Funktional – was wird getan, also planen, organisieren, kontrollieren. Und prozessual – wie läuft es in Phasen ab, etwa nach Hahn."),
                    ("Lena", "Dazu kommt John Kotter: Management schafft Ordnung und Konstanz durch Planung, Organisation und Kontrolle. Leadership schafft Wandel und Bewegung durch Richtung vorgeben, Ausrichten und Motivieren. Wichtig für die Klausur: Beides ergänzt sich, es ist kein Entweder-oder!"),
                    ("Max", "Jetzt das absolute Pflichtmodell in Kapitel zwei: das St. Galler Management-Modell nach Knut Bleicher! Drei Ebenen mal drei Dimensionen gleich neun Felder."),
                    ("Lena", "Die drei Ebenen mit ihren Zielen musst du im Schlaf können: Normativ fragt Wofür stehen wir und zielt auf Legitimität. Strategisch fragt Wo und wie sind wir erfolgreich und zielt auf Effektivität – die richtigen Dinge tun. Operativ fragt Wie setzen wir es im Alltag um und zielt auf Effizienz – die Dinge richtig tun."),
                    ("Max", "Und die drei Dimensionen sind Strukturen, Aktivitäten und Verhalten. Jetzt der Schnelltest für dich am Steuer, original aus Leffers' Bayer-Aufgabe zwei: Wohin gehören die 90-Tage-Zyklen bei Bayer? Drei, zwei, eins..."),
                    ("Lena", "Operativ und Strukturen! Denn sie steuern die Prozesse im Tagesgeschäft. Und das Halbieren der Managementebenen gehört zu Strategisch und Strukturen, weil die Aufbauorganisation langfristig umgebaut wird."),
                    ("Max", "Und Leffers' Lieblingsargument zur horizontalen Integration: Eine neue Struktur allein scheitert, wenn Verhalten und Kultur auf derselben Ebene nicht mitziehen!"),
                ]
            },
            {
                "title": "Leffers Kap 3: Führungstheorien, Fiedler, Reifegrad & KI",
                "turns": [
                    ("Lena", "Kapitel drei geht die vier Generationen der Führung durch: Erst Eigenschaften und Kompetenzen – Katz unterscheidet technische, soziale und konzeptionelle Kompetenz, wobei im Top-Management konzeptionell am wichtigsten ist. Dann Verhalten – Tannenbaum und Schmidt als Kontinuum, und die Ohio-State-Studien, wo Aufgaben- und Mitarbeiterorientierung zwei unabhängige Dimensionen sind."),
                    ("Max", "Und dann der Klausur-Klassiker: Situative Führung nach Fiedler gegen Hersey und Blanchard! Der riesige Unterschied: Bei Fiedler ist der Führungsstil eine feste Persönlichkeitseigenschaft, gemessen über die LPC-Skala. Du änderst also nicht den Chef, sondern die Situation!"),
                    ("Lena", "Fiedler bewertet die Situation nach drei Variablen in fester Reihenfolge: Erstens Beziehung Führung-Mitarbeitende, zweitens Aufgabenstruktur, drittens Positionsmacht. Das ergibt acht Oktanten. In ganz günstigen Situationen – Oktant eins bis drei – und ganz ungünstigen – Oktant acht – gewinnt der aufgabenorientierte Stil. Im Mittelfeld, also Oktant vier bis sieben, gewinnt der beziehungsorientierte Stil!"),
                    ("Max", "Bei einem neuen Bayer-DSO-Team mit guter Beziehung, aber unklarer Aufgabe und schwacher Positionsmacht als Coach landest du in Oktant vier – also beziehungsorientiert! Bei Hersey und Blanchard dagegen passt die Führungskraft ihren Stil flexibel an die Reife der Mitarbeitenden an: Telling, Selling, Participating, Delegating."),
                    ("Lena", "Dazu noch moderne Führung: Transaktionale Führung tauscht Leistung gegen Belohnung, transformationale Führung nutzt die vier I's – Idealisierter Einfluss, Inspirierende Motivation, Intellektuelle Stimulierung, Individuelle Berücksichtigung – und ergänzt transaktionale Führung, ersetzt sie aber nicht."),
                    ("Max", "Und weil Leffers KI liebt: Merk dir die Jagged Technological Frontier nach Dell'Acqua – innerhalb der Grenze plus zwölf Prozent Aufgaben und plus vierzig Prozent Qualität, außerhalb minus neunzehn Prozentpunkte! Plus den EU AI Act: Emotionserkennung am Arbeitsplatz ist seit Februar 2025 verboten, Hochrisiko-Pflichten im Personalbereich greifen ab Dezember 2027."),
                ]
            },
            {
                "title": "Leffers Kap 4: DuPont, EVA, DCF, Governance & Kultur",
                "turns": [
                    ("Lena", "Jetzt der Rechen- und Finanzteil in Kapitel vier! Zuerst DuPont: ROI ist Umsatzrentabilität mal Kapitalumschlag. Stärke: einfache Steuerung. Schwäche: kurzfristig, ignoriert Kapitalkosten und Risiko."),
                    ("Max", "Genau deshalb gehen wir von Gewinn- zu Wertorientierung über! Denk an das Regensburger Mietshaus: Fünftausend Euro Gewinn klingen gut, aber wenn du zehntausend Euro Eigenkapitalkosten abziehst, hast du fünftausend Euro Wert vernichtet!"),
                    ("Lena", "Die drei Formeln dafür musst du können: Erstens CAPM für die Eigenkapitalkosten – risikofreier Zins plus Beta mal Risikoprämie. Zweitens WACC – gewichteter Durchschnitt aus Eigen- und Fremdkapitalkosten. Und drittens EVA – NOPAT minus WACC mal Kapital. Achtung Falle: Bei Leffers ist NOPAT einfach EBIT minus Steuern laut GuV, Zinsen werden beim NOPAT nicht abgezogen!"),
                    ("Max", "Und für die Zukunft gibt es DCF nach Rappaport: Alle künftigen Netto-Cashflows mit dem WACC abzinsen, plus den Restwert – letzter Cashflow geteilt durch WACC – abgezinst mit dem Faktor des letzten Prognosejahres! Und Shareholder Value ist dann Unternehmenswert minus Fremdkapital. Schwäche: Theoretisch sauber, praktisch annahmengetrieben, der Restwert dominiert."),
                    ("Lena", "Kurz noch zu Unternehmensverfassung und Corporate Governance: In Deutschland gilt das dualistische System mit Hauptversammlung, Aufsichtsrat und eigenverantwortlichem Vorstand. Mitbestimmung: Drittelbeteiligung ab über 500 Beschäftigten, paritätische Mitbestimmung ab über 2.000 – aber mit Doppelstimme des Aufsichtsratsvorsitzenden!"),
                    ("Max", "Beim Corporate Governance Kodex merk dir: Muss sind Gesetze, Soll sind Empfehlungen nach Comply or Explain, Sollte sind unverbindliche Anregungen. Und Wirecard hat gezeigt: Ein Kodex allein verhindert keinen Betrug! Beim Hinweisgeberschutz gilt die Meldestellenpflicht schon ab 50 Beschäftigten."),
                    ("Lena", "Und bei Unternehmenskultur denk an Edgar Schein mit seinen drei Ebenen: sichtbare Artefakte, bekundete Werte und unsichtbare Basisannahmen. Genau wie bei Boeing oder Bayer DSO: Solange sich die Basisannahmen nicht ändern, bleiben neue Titel oder Leitbilder nur Fassade!"),
                ]
            },
            {
                "title": "Wörz-Hackenberg: Tribe, Dunbar, Harari & Regionalmodelle",
                "turns": [
                    ("Max", "Jetzt wechseln wir rüber zu Professorin Wörz-Hackenberg – Teil Organisation! Und ihr kompletter Kurs folgt einer genialen Geschichte, die du in fast jeder Beurteilungsfrage nutzen kannst."),
                    ("Lena", "Los geht's mit Rolf Jensen: The Company is a Tribe – mit elf Elementen wie Mythen, Helden, Ritualen, Regeln und Sanktionen. Aber wie groß kann ein Stamm werden?"),
                    ("Max", "Da kommt Robin Dunbar ins Spiel: Durch Sprache und Klatsch können Menschen bis zu etwa hundertfünfzig Personen ohne formale Organisation zusammenhalten – Dunbar's Number!"),
                    ("Lena", "Und über hundertfünfzig Menschen hinaus braucht es Yuval Harari – Doctor Fiction! Homo sapiens erfindet gemeinsame Fiktionen wie Geld, Marken, Gesetze oder Unternehmen. Aus Fiktionen entsteht Kultur – und Kultur hat sieben Funktionen: Orientierung, Sinnstiftung, Motivation, Integration, Koordination, Vereinfachung und Legitimation."),
                    ("Max", "Weil Kultur auch bestimmt, wie wir Organisationen bauen, zeigt Wörz vier Regionalmodelle nach Steers und Osland: Das anglo-amerikanische Investor Model mit Fokus auf Aktionäre und Quartalszahlen. Das Chinese Family Model mit Familie und Guanxi-Netzwerken. Das japanische Keiretsu mit Hausbank, Handelshaus und sozial starker Jobsicherheit für Stammkräfte. Und das deutsche Codetermination Model mit starkem gesetzlichem Schutz, Aufsichtsrat und Betriebsrat."),
                ]
            },
            {
                "title": "Wörz-Hackenberg: Organisationsformen, Mintzberg & DEI",
                "turns": [
                    ("Lena", "Dann die klassischen Organisationsformen: Aufbauorganisation ist statisch und fragt Wer macht was; Ablauforganisation ist dynamisch und fragt Wann, wo, wie oft. Wichtig: Neben der formalen Struktur entsteht immer eine informelle Organisation – die kannst du nicht verbieten, sondern musst sie einbeziehen!"),
                    ("Max", "Beim Liniensystem merk dir die Fallen: Einliniensystem bedeutet Einheit der Auftragserteilung – dazu gehören funktional, Stablinie und auch die divisionale Spartenorganisation! Der Stab hat dabei null Weisungsbefugnis. Mehrliniensystem heißt kürzester Weg – berühmtestes Beispiel ist die Matrixorganisation, plus Tensor und Netzwerk."),
                    ("Lena", "Bei Sparten gibt es vier Center-Stufen: Cost Center verantwortet Kosten, Revenue Center Erlöse, Profit Center Gewinn und Investment Center zusätzlich Investitionen. Je dezentraler, desto größer das Agency-Problem zwischen Zentrale und Sparte."),
                    ("Max", "Dann Henry Mintzberg! Fünf Grundbausteine – strategische Spitze, Mittellinie, operativer Kern, Technostruktur und Hilfsstäbe – plus später die Ideologie wie ein Heiligenschein drumherum. Daraus entstehen Konfigurationen wie Einfache Struktur, Maschinenbürokratie, Expertokratie, Divisionalisierung und Adhocratie. Und Mintzbergs Kernbotschaft lautet: Es gibt kein One fits all! Jede Struktur hängt vom Kontext ab."),
                    ("Lena", "Zum Schluss noch DEI: Diversity beschreibt immer eine Gruppe, nie eine Einzelperson. Equity heißt gerechte Teilhabe durch Ausgleich von Barrieren, etwa Quoten. Inclusion heißt Zugehörigkeit. Achtung Falle: Nach dem Similarity-Attraction-Paradigma von Donn Byrne fühlen sich Menschen unter Ähnlichen wohler – diverse Teams brauchen also aktives Management für ein Wir-Gefühl! Und Kritik an schlechten DEI-Programmen: Stigma als Quotenmitarbeiter – besser sind Programme, die allen offenstehen."),
                    ("Max", "Bombe! Du hast gerade Leffers und Wörz komplett im Kopf verknüpft. Zieh dir zuhause in der App die Bayer-Checkliste und die EVA-Rechenübungen rein – dann rockst du IUF!"),
                ]
            }
        ]
    },
    {
        "id": "prm",
        "filename": "03_Project_Management_Podcast.mp3",
        "title": "Project Management: Scrum-Fallen, Open-Book & Rechnungen",
        "subtitle": "Prof. Jaritz · 90 Min Digital Open Book (Englisch) · Alle 15 Topics",
        "subjectId": "prm",
        "color": "#10b981",
        "description": "Du darfst eigene PDFs nutzen, aber die Zeit ist knapp! Wir gehen die größten True/False-Fallen durch, machen dich fit in Scrum, Kanban, Scrumban, ADKAR, OKR, Earned Value, NPV und Design Thinking.",
        "chapters": [
            {
                "title": "Open-Book-Strategie & Die 5 True/False-Fallen",
                "turns": [
                    ("Max", "Hey Flo! Jetzt zu Project Management bei Professorin Jaritz. Die beste Nachricht zuerst: Die Klausur ist 90 Minuten digital im CIP-Pool auf Englisch – und Open Book mit deinen eigenen PDFs!"),
                    ("Lena", "Aber genau das ist die Falle, in die viele tappen: Wer alles erst in der Klausur nachschlagen will, dem läuft gnadenlos die Zeit weg – und wer Aussagen einfach nach Bauchgefühl auf True setzt, weil sie agil klingen, verliert Punkte!"),
                    ("Max", "Merk dir die fünf Prüfregeln für True-or-False bei Jaritz: Erstens Wer handelt – falsche Rolle macht die Aussage sofort False, etwa wenn der Scrum Master das Backlog priorisiert oder Aufgaben verteilt. Zweitens absolute Wörter wie always, never, only oder entire sind fast immer False. Drittens: Mehr Regeln oder mehr Praktiken lösen kein Mindset-Problem!"),
                    ("Lena", "Viertens: Agil bedeutet den höchsten Wert zuerst liefern, nicht möglichst wenig machen und nicht alles früh fertigstellen. Und fünftens: Laut dem Pflichtpaper von Gemino und Kollegen ist Agil bei Zeit, Budget und Qualität nicht automatisch besser als traditionell – aber Agile und Hybrid sind klar besser beim Stakeholder Success! Hybrid ist also keine schlechte zweite Wahl."),
                    ("Max", "Und noch ein Praxis-Tipp aus den Mock-Exams: Wenn ein Wortlimit dasteht wie maximal zehn Wörter pro Teilfrage, dann schreib nur knappe Stichpunkte! Und bei Rechenfeldern wie Earned Value oder NPV nur blanke Zahlen ohne Euro-Zeichen oder Punkte."),
                ]
            },
            {
                "title": "Topics 1–3: Stacey Matrix, Agile Tree & Growth Mindset",
                "turns": [
                    ("Lena", "Starten wir mit dem Fundament: Ein Projekt ist temporär und einzigartig – Operations sind laufend und repetitiv. Beides zusammen nennt man Organizational Ambidexterity: Exploit im Tagesgeschäft, Explore in Projekten."),
                    ("Max", "Wann nimmst du traditionell, wann agil? Da kommt das Iron Triangle: Traditionell ist plan-driven mit fixem Scope; Agil ist value-driven mit fixer Zeit und fixen Kosten, während der Scope flexibel bleibt."),
                    ("Lena", "Und die Ralph Stacey Matrix: Auf der einen Achse wie klar sind die Anforderungen – Agreement; auf der anderen wie sicher ist die Technik – Certainty. Simple gleich traditionell, Complicated geht beides, Complex schreit nach Agil – und bei Anarchy hilft gar keine Methode, da musst du erst Klarheit schaffen!"),
                    ("Max", "Bei Topic drei ist der Agile Tree nach Boris Gloger ein Dauerbrenner: Oben die sichtbaren Blätter und Äste sind Practices und Frameworks. Unten im Boden und den Wurzeln sitzen Mindset und Values – unsichtbar, aber mit der größten Wirkung! Being agile schlägt doing agile."),
                    ("Lena", "Dazu Carol Dwecks Growth Mindset – Failure Always Invites Learning – und die Leadership-Kette: Agile Mindset führt zu Servant und Vulnerable Leadership, das schafft Psychological Safety nach Edmondson, und erst dann entstehen Lernen und echte Agilität."),
                ]
            },
            {
                "title": "Topics 4–6: Scrum-Mastery, Kanban, Scrumban & Scaling",
                "turns": [
                    ("Max", "Topic vier, Scrum, musst du auch trotz Open Book auswendig sitzen haben, weil hier die meisten schnellen Fragen kommen! Drei Säulen: Transparency, Inspection, Adaptation. Fünf Werte: Commitment, Focus, Openness, Respect, Courage."),
                    ("Lena", "Die drei Rollen im Scrum Team: Der Product Owner ist genau eine Person, maximiert den Wert, ordnet das Product Backlog und darf als einziger einen Sprint abbrechen. Die Developers erstellen das Sprint Backlog, schätzen den Aufwand und sichern Qualität über die Definition of Done. Und der Scrum Master ist ein Servant Leader, der das Team coacht und die Beseitigung von Impediments veranlasst – aber er leitet nicht das Daily Scrum!"),
                    ("Max", "Kurz für dich am Steuer: Welches Commitment gehört zu welchem Artefakt? Drei, zwei, eins... Product Backlog hat das Product Goal, Sprint Backlog das Sprint Goal, und das Increment die Definition of Done! Und alles was am Sprint-Ende nicht Done ist, geht zurück ins Product Backlog."),
                    ("Lena", "Weitere klassische Scrum-Fallen: Es gibt keinen Sprint Null und keinen Hardening Sprint. Timeboxes sind Maximalwerte, keine Mindestzeiten – ein Daily ist maximal 15 Minuten. Und Acceptance Criteria gelten für ein einzelnes Feature, die Definition of Done für alle Items!"),
                    ("Max", "Und wie grenzt du Kanban und Scrumban ab? Kanban kommt von Toyota, ist pull-basiert, braucht keine neuen Rollen, hat keine Sprints, limitiert Work in Progress und passt für laufenden Support – aber nicht für riesige Projekte. Scrumban kombiniert beides: kurze Iterationen, WIP-Limits, keine neuen Rollen, und das einzigartige Erkennungsmerkmal sind die Planning Buckets für ein Jahr, sechs Monate und drei Monate plus On-Demand Planning über einen Trigger!"),
                    ("Lena", "Beim Scaling merk dir kurz die drei Frameworks: SAFe für riesige Enterprises mit Agile Release Train, Scrum at Scale mit zwei Zyklen – Scrum Master Cycle für das Wie und Product Owner Cycle für das Was –, und Scrum of Scrums als leichteste Koordination über Ambassadors."),
                ]
            },
            {
                "title": "Topics 7–10: Consulting, Change (Lewin/ADKAR), OKR & Monitoring",
                "turns": [
                    ("Max", "In Topic sieben, Consulting, merk dir SCQA – Situation, Complication, Question, Answer –, die BCG-Matrix mit Stars, Cash Cows, Question Marks und Dogs, und den Net Promoter Score: Prozent Promoters minus Prozent Detractors."),
                    ("Lena", "Topic acht, Change Management, ist super prüfungsrelevant! Lewin beschreibt die Organisation in drei Phasen: Unfreeze, Change, Refreeze. ADKAR nach Prosci beschreibt dagegen das Individuum in fünf Stufen: Awareness, Desire, Knowledge, Ability, Reinforcement."),
                    ("Max", "Die goldene ADKAR-Diagnoseregel für Balkendiagramme in der Klausur: Alle Werte bis drei sind kritisch – und du beginnst immer beim ALLERERSTEN Element in der Reihenfolge A-D-K-A-R, das bei drei oder darunter liegt! Wenn Awareness rot ist, bringt dir ein Training für Knowledge gar nichts!"),
                    ("Lena", "Topic neun, OKR: Ein Objective ist qualitativ und inspirierend – OHNE Zahl! Die Key Results sind messbar MIT Zahl. Maximal vier Objectives mit je vier Key Results, Dreimonatszyklus, sechzig Prozent bottom-up und vierzig Prozent top-down."),
                    ("Max", "Topic zehn, Monitoring: Bei der Milestone Trend Analysis bedeutet eine steigende Linie Verzug, waagerecht heißt im Plan, fallend heißt früher fertig. Bei Status-Ampeln ist Gelb kritisch aber im Projekt lösbar, Rot kritisch und braucht das Management-Board. Und beim Degree of Implementation ist die finanzielle Wirkung erst auf Stufe fünf wirklich realisiert!"),
                ]
            },
            {
                "title": "Topics 11–15: Earned Value, PMO, Portfolio & Design Thinking",
                "turns": [
                    ("Lena", "Jetzt die zwei Rechenblöcke, die gratis Punkte bringen! Zuerst Earned Value: Merk dir nur einen Satz – EV steht immer vorne! Cost Variance ist EV minus AC. Schedule Variance ist EV minus PV. CPI ist EV durch AC, SPI ist EV durch PV. Unter null bei der Varianz oder unter eins beim Index heißt immer schlecht: over budget oder behind schedule!"),
                    ("Max", "Und beim Portfolio Management gilt: Portfolio heißt doing the right projects, Projektmanagement heißt doing projects right. Payback ist Investition geteilt durch jährliche Einsparung. Und beim NPV ist das Investitionsjahr immer t gleich null – das erste Jahr danach ist t gleich eins! In der Portfolio-Matrix willst du Pearls und Oysters und wirfst White Elephants raus."),
                    ("Lena", "Beim PMO versus Project Office: Das PMO ist dauerhaft fürs ganze Unternehmen für Standards; das Project Office ist temporär für ein einzelnes Projekt. Und nur ein directive PMO weist Projektmanager direkt zu."),
                    ("Max", "Zum Schluss noch Topic 14, Design Thinking und Co-Creation – genau dazu ist ja auch dein Workshop am dritten Dezember! Die fünf Modi der Stanford d.school sind Empathize, Define, Ideate, Prototype und Test – iterativ, nicht linear! Ein Point of View beschreibt Nutzer und Einsicht, niemals schon die fertige Lösung. Prototypen sind früh und billig, und der Spruch lautet: Prototype as if you know you're right, test as if you know you're wrong!"),
                    ("Lena", "Und denk an Roger Martin: Neben Deduktion und Induktion nutzen Designer vor allem Abduktion – die Logik dessen, was sein könnte! Constraints sind dabei kein Feind, sondern erhöhen die Kreativität."),
                    ("Max", "Stark! In deiner OTH-Club-App hast du extra den PRM-Fallen-Drill und den Open-Book-Suchtrainer – damit holst du dir in PRM entspannt eine Top-Note!"),
                ]
            }
        ]
    },
    {
        "id": "cc",
        "filename": "04_Corporate_Communications_Podcast.mp3",
        "title": "Corporate Communications: Alle 10 Kapitel & English Exam Terms",
        "subtitle": "Prof. Wörz-Hackenberg · 60 Min Closed Book (Englisch) · 80 % Klausur",
        "subjectId": "cc",
        "color": "#ec4899",
        "description": "Kompakt, klar und direkt mit den englischen Schlüsselbegriffen, die in der 60-Minuten-Klausur sitzen müssen: Identity vs. Image vs. Reputation, Communication Model, Stakeholder Salience, Media Framing, Crisis, Misinformation, AI & Greenhushing.",
        "chapters": [
            {
                "title": "Kap 1 & 2: Identity, Image, Reputation & Communication Model",
                "turns": [
                    ("Max", "Hey Flo! Willkommen zur Folge für Corporate Communications bei Professorin Wörz-Hackenberg. Wichtig vorweg: Die Klausur dauert 60 Minuten, ist closed book und komplett auf Englisch – und denk dran, diesen Sonntag ist dein Reflective Paper dran, das 20 Prozent zählt!"),
                    ("Lena", "Deshalb mischen wir in dieser Folge bewusst die deutschen Erklärungen mit den exakten englischen Fachbegriffen aus dem Skript, damit sie direkt hängen bleiben."),
                    ("Max", "Los geht's mit Kapitel eins: Nach Cornelissen ist Corporate Communication die Managementfunktion, die Beziehungen zu den Stakeholdern aufbaut und pflegt, von denen die Organisation wirtschaftlich und sozial abhängt. Früher war das taktische PR – heute geht es um Stakeholder Engagement mit Transparency, Authenticity und Interactivity."),
                    ("Lena", "Der absolute Klassiker als Klausurfrage: Identity versus Image versus Reputation! Merk dir diese Kette: Corporate Identity ist das, was das Unternehmen sendet – durch Behavior, Communication und Symbolism. Corporate Image ist das sofortige, immediate mentale Bild im Kopf des Publikums. Und Corporate Reputation ist das Werturteil, das sich über die Zeit entwickelt – value judgement that evolves over time!"),
                    ("Max", "Achtung Falle: Image und Reputation kann ein Unternehmen nur beeinflussen, niemals kontrollieren – und Reputation kann leider auch auf Misinformation beruhen."),
                    ("Lena", "Bei den drei Branding-Strukturen merk dir: Monolithic wie BMW oder Sony – alles trägt einen Namen. Endorsed wie Nestlé oder Kellogg – Produkte tragen das Dachmarken-Badge. Und Branded wie Procter & Gamble mit Ariel oder Unilever mit Dove – jede Marke steht für sich."),
                    ("Max", "In Kapitel zwei musst du das Communication Model zeichnen können: Source macht Encoding, schickt die Message über einen Channel, Receiver macht Decoding und gibt Feedback zurück – und überall im Kanal stört Noise! Entscheidend sind die Fields of Experience: Überlappen sie sich nicht, entsteht Missverständnis, und Decoding kann der Sender nie direkt kontrollieren."),
                    ("Lena", "Und der Wandel zu neuen Medien: Früher Broadcasting, one-to-many, kontrolliert. Heute Crowd-casting, many-to-many, messy and emergent – Plattformen und Arenen statt Einbahnstraße!"),
                ]
            },
            {
                "title": "Kap 3 & 4: Stakeholder Salience, Engagement & Media Framing",
                "turns": [
                    ("Max", "Kapitel drei ist der Punkte-Garant: das Stakeholder Salience Model nach Cornelissen! Drei Kreise: Power, Legitimacy und Urgency. Das ergibt sieben Typen!"),
                    ("Lena", "Die Einzelkämpfer sind einfach: Nur Power heißt Dormant. Nur Legitimacy heißt Discretionary. Nur Urgency heißt Demanding. Alle drei zusammen sind Definitive Stakeholders – mit denen musst du sofort kommunizieren!"),
                    ("Max", "Und bei den Zweier-Kombis kommt die beliebteste Falle! Power plus Legitimacy ist Dominant – etwa Kunden, Mitarbeiter, Banken. Power plus Urgency ohne Legitimacy ist Dangerous – etwa wilde Streiks. Und Legitimacy plus Urgency ohne Power ist Dependent – etwa Anwohner, die auf Presse oder Lobby angewiesen sind. Eselsbrücke: Dependent ist abhängig, hat also keine eigene Power!"),
                    ("Lena", "Kurz noch zur Power-Interest-Matrix: Low-Low minimal effort, Low Power High Interest keep informed, High Power Low Interest keep satisfied, High-High key players. Grenze des Modells: Informationen fließen heute rasend schnell und Stakeholder wechseln blitzschnell den Quadranten!"),
                    ("Max", "Und der Unterschied zwischen altem Stakeholder Management und modernem Stakeholder Engagement: Management macht Buffering – sich gegen Einmischung abschirmen. Engagement macht Bridging – Partnerschaften bauen und gemeinsame Chancen schaffen!"),
                    ("Lena", "In Kapitel vier, Media Relations, haben Medien einen amplifying effect auf die Reputation. Agenda-Setting hat zwei Ebenen: First Level heißt, Medien bestimmen, WORÜBER die Leute nachdenken. Second Level ist Framing – WIE sie darüber denken! Und obwohl Journalisten und CC-Profis unterschiedliche Ziele haben, stammen bis zu 80 Prozent der Unternehmensberichte direkt aus der Unternehmenskommunikation."),
                ]
            },
            {
                "title": "Kap 5 & 6: Issues, Crisis & Misinformation vs. Disinformation",
                "turns": [
                    ("Max", "Kapitel fünf bringt vier Definitionen, die du fast wörtlich auf Englisch parat haben solltest: Ein Issue ist ein ungelöster Konflikt, der eine Entscheidung braucht – Issues Management ist PROACTIVE. Eine Crisis verlangt IMMEDIATE Action und bedroht die Existenz – Crisis Management ist REACTIVE!"),
                    ("Lena", "Ein Issue wandert von latent über active zu intense – und kann dann zur Krise explodieren. Die vier Issue-Strategien: Buffering heißt leugnen und schweigen. Advocacy heißt über Kampagnen und Lobbying die Meinung der anderen ändern. Bridging heißt das eigene Verhalten anpassen und in den Dialog gehen. Thought Leadership heißt selbst zum progressiven Vorreiter werden!"),
                    ("Max", "In einer Krise hängt die Strategie von der wahrgenommenen Schuld ab: Bist du nicht schuld, geht Denial. Bist du aber direkt verantwortlich, hilft nur Verantwortung übernehmen, entschuldigen, entschädigen und korrigieren!"),
                    ("Lena", "Kapitel sechs, Misleading Information – hier liegt eine super leichte Punkte-Falle! Was ist der Unterschied zwischen Misinformation und Disinformation? Drei, zwei, eins am Steuer..."),
                    ("Max", "Die Absicht! Falsch sind beide – aber Misinformation passiert ohne böse Absicht, Disinformation ist deliberate und manipuliert absichtlich! Dazu kommen Fake News im Netz und Deepfakes durch KI. Die drei Angreifer sind Trolls aus Bosheit, Profiteers fürs Geld und Foreign Flags als staatlich gesteuerte Gruppen. Und Vorbereitung ist ausdrücklich Chefsache im Senior Management – plus Social Listening und direkte Kommunikation!"),
                ]
            },
            {
                "title": "Kap 7–10: AI, CSR/ESG, Greenhushing, Employees & Culture",
                "turns": [
                    ("Lena", "Zum Schlussspurt Kapitel sieben bis zehn! Bei KI in der Unternehmenskommunikation gibt es vier Chancen – automated content creation, bessere Qualität, mehr Vielfalt und vor allem personalized content – aber auch vier Risiken: mehr Deepfakes, ungelöstes Urheberrecht, ethische Verantwortung und die Verschiebung der menschlichen Rolle zu Prompting und Editing. Und Achtung Querverbindung zu Harari aus IUF: Wenn jeder eine eigene personalisierte KI-Botschaft bekommt, zerfallen gemeinsame Fiktionen!"),
                    ("Max", "Kapitel acht, CSR und ESG: Carroll nennt vier Verantwortungen – economic, legal, ethical, philanthropic. Bei den fünf CSR-Ansätzen laufen die ersten drei – Defensive, Charitable und Promotional gleich Greenwashing – nur im CC-Team. Erst bei Strategic und Transformational steckt CSR im gesamten Unternehmen und Geschäftsmodell!"),
                    ("Lena", "ESG ist die Investoren-Brille: Environment, Social, Governance. Und das absolute Trendwort aus dem Skript: Greenhushing statt Greenwashing! Greenwashing heißt mehr sagen als tun; Greenhushing heißt strategisch schweigen, obwohl man etwas tut – von den 85 Prozent der Firmen, die ihre Programme fortführen, kommunizieren es nur 16 Prozent laut, um politischem Gegenwind auszuweichen!"),
                    ("Max", "Kapitel neun, Employee Communication: Mitarbeiter sind heute zentrale Advocates. Fünf Ziele – Motivation, Emotionen, Feedback, Awareness und Wissen. Kanäle müssen attraktiv, sicher und multi-directional sein, und es gibt keine Universal-Lösung, weil die Belegschaft divers ist."),
                    ("Lena", "Und Kapitel zehn, Cultures and Communication: Dasselbe Kommunikationsmodell wie in Kapitel zwei, aber statt Fields of Experience stehen Culture A und Culture B – und Kultur heißt nicht nur Nation, sondern auch Unternehmens-, Abteilungs- und Generationenkultur!"),
                    ("Max", "Perfekt zusammengefasst, Flo! Üb in der App unbedingt die kurzen englischen Exam Sentences – dann fliegen dir die 80 Punkte in 60 Minuten nur so zu!"),
                ]
            }
        ]
    },
    {
        "id": "ups",
        "filename": "05_Unternehmensplanspiel_Podcast.mp3",
        "title": "Unternehmensplanspiel: COPYFIX Rechnungswesen ohne Fallen",
        "subtitle": "TOPSIM General Management · Erste Prüfung schon im Januar (60 Min)",
        "subjectId": "ups",
        "color": "#06b6d4",
        "description": "Deine allererste Prüfung im Januar! Hier zählt Rechnen statt Lesen: Bilanzvorgänge, GKV vs. UKV, Herstell- & Selbstkosten, Lagerbewertung, die fünf Deckungsbeitragsstufen und der indirekte Cash-Flow – inklusive der 10 häufigsten Klausurfallen.",
        "chapters": [
            {
                "title": "Intro: Die erste Prüfung & Die 4-Felder-Landkarte",
                "turns": [
                    ("Max", "Hey Flo! Jetzt zu deiner allerersten Prüfung im Januar: das Unternehmensplanspiel TOPSIM rund um die COPYFIX AG. Fünfzig Prozent der Note kommen aus eurem Team-Spielergebnis, und fünfzig Prozent aus der 60-Minuten-Prüfung zum Rechnungswesen."),
                    ("Lena", "Und der Vorteil bei UPS ist riesig: Der Stoff ist überschaubar, super logisch – und wenn du einmal die zehn klassischen Vorzeichen- und Mengenfallen kennst, kannst du hier richtig abräumen!"),
                    ("Max", "Merk dir zuerst die vier Ebenen der Landkarte: Liquidität misst Ein- und Auszahlungen für die Kasse. Bilanz zeigt Vermögen und Schulden zu einem Stichtag. GuV misst Erträge und Aufwendungen und verändert das Eigenkapital. Und die interne Kostenrechnung schaut auf Leistungen und Kosten für die Steuerung."),
                ]
            },
            {
                "title": "Bilanz, 5 Vorgänge & GKV gegen UKV",
                "turns": [
                    ("Lena", "In der Bilanz gilt immer Aktiva gleich Passiva. Aktiva zeigt die Mittelverwendung – Anlagen, Vorräte, Forderungen, Kasse. Passiva zeigt die Mittelherkunft – Eigenkapital plus Schulden. Falle Nummer eins: Der Periodenüberschuss steht im Eigenkapital auf der Passivseite, niemals links!"),
                    ("Max", "Bei den fünf Bilanzvorgängen musst du sofort unterscheiden können: Kaufst du eine Maschine bar, sinkt die Kasse und die Anlagen steigen – das ist ein Aktivtausch! Es ist eine Auszahlung, aber noch KEIN Aufwand! Aufwand entsteht erst später durch die Abschreibung."),
                    ("Lena", "Kaufst du die Maschine auf Kredit, steigen beide Seiten – Bilanzverlängerung. Tilgst du ein Darlehen bar, schrumpfen beide Seiten – Bilanzverkürzung. Schickst du Überziehungskredit in ein Langfristdarlehen um, ist es ein Passivtausch. Und zahlst du Löhne oder verkaufst mit Gewinn, ist es erfolgswirksam und ändert das Eigenkapital!"),
                    ("Max", "Jetzt der Klassiker: Gesamtkostenverfahren gegen Umsatzkostenverfahren in der GuV! Beim GKV nimmst du alle Kosten der Periode – Material, Personal, Abschreibungen, Sonstiges – und korrigierst um die Bestandsveränderung. Beim UKV ziehst du vom Umsatz nur die Umsatzkosten der verkauften Geräte ab, plus F&E, Vertrieb und Verwaltung."),
                    ("Lena", "Zwei riesige Fallen hier! Erstens: Liefern GKV und UKV verschiedene Betriebsergebnisse? Kurz überlegen am Steuer... Nein! Das Betriebsergebnis ist bei beiden Verfahren auf den Cent genau identisch! Zweitens das Vorzeichen im GKV: Bestandserhöhung wird ADDIERT, Bestandsminderung wird ABGEZOGEN – und im UKV darfst du die Bestandsveränderung auf keinen Fall nochmal extra abziehen!"),
                    ("Max", "Und fürs Spielergebnis nach dem Betriebsergebnis: Zinsen abziehen ergibt Gewinn vor Steuern, und die Steuer beträgt im Planspiel immer genau vierzig Prozent!"),
                ]
            },
            {
                "title": "Herstellkosten, Lager & Die Stückkosten-Falle",
                "turns": [
                    ("Lena", "Weiter zur Kostenrechnung: Einzelkosten rechnest du einem Produkt direkt zu, Gemeinkosten laufen über die Kostenstellen. Herstellkosten sind Einkauf plus Fertigung – jeweils Einzel- und Gemeinkosten."),
                    ("Max", "Um von den Herstellkosten zu den Herstellkosten des Umsatzes zu kommen, ziehst du eine Bestandserhöhung AB – genau umgekehrt zum GKV! Und dann addierst du F&E, Vertrieb und Verwaltung und landest bei den Selbstkosten."),
                    ("Lena", "Und jetzt die fieseste Falle im ganzen Fach – Stückkosten! Durch welche Menge teilst du die Herstellkosten, und durch welche die Selbstkosten?"),
                    ("Max", "Herstellkosten entstehen für alles, was in der Fabrik gebaut wurde – also geteilt durch die PRODUZIERTE Menge! Herstellkosten des Umsatzes und Selbstkosten beziehen sich aber nur auf verkaufte Geräte – also geteilt durch die ABGESETZTE Menge! Wer das verwechselt, rechnet komplett daneben."),
                    ("Lena", "Und wie bewertet COPYFIX das Lager? Zu gewichteten Durchschnittskosten! Du nimmst Wert des Anfangsbestands plus Wert des Zugangs aus der Fertigung und teilst durch Anfangsstückzahl plus Zugangsstückzahl. Endbestand mal diesen Durchschnittssatz minus Anfangswert ergibt die Bestandsveränderung!"),
                ]
            },
            {
                "title": "Deckungsbeitrag I bis V & Cash-Flow-Wasserfall",
                "turns": [
                    ("Max", "Jetzt die Deckungsbeitragstreppe von DB eins bis DB fünf! Start ist Umsatz minus variable Kosten – also variables Material, variable Fertigung und Transport – ergibt DB eins. Falle: Beim Großabnehmer zahlt der Kunde den Transport selbst, also null Transportkosten abziehen! Und DB eins ist noch KEIN Gewinn, sondern muss erst alle Fixkosten decken."),
                    ("Lena", "Dann geht es Stufe für Stufe runter ohne Schlüsselung: Minus fixe Material- und Fertigungskosten gleich DB zwei. Minus Werbung gleich DB drei. Minus Entwicklung gleich DB vier. Minus Forschung, Vertrieb und Verwaltung gleich DB fünf – und die Summe aller DB fünf ist exakt wieder das Betriebsergebnis der GuV!"),
                    ("Max", "Ein Produkt mit negativem DB eins verliert bei jedem verkauften Stück Geld – raus damit! Ist DB eins positiv, aber DB zwei negativ, hängt die Streichung davon ab, ob die Erzeugnisfixkosten wirklich abbaubar sind."),
                    ("Lena", "Zum krönenden Abschluss der Cash-Flow! Warum kann eine Firma hohen Gewinn haben und trotzdem kein Geld in der Kasse? Weil zwanzig Prozent der Umsätze im Planspiel erst in der nächsten Periode bezahlt werden, weil Lager Geld binden und weil Maschinen-Investitionen sofort abfließen!"),
                    ("Max", "Merk dir die indirekte Cash-Flow-Formel: Starte beim Periodenüberschuss. Addiere nicht-zahlungswirksame Aufwendungen – also Abschreibungen und Pensionsrückstellungen PLUS! Dann Working Capital: Steigen Vorräte oder Forderungen, ist Geld gebunden – also MINUS! Sinken sie, PLUS! Das ergibt den operativen Cash-Flow A."),
                    ("Lena", "Dann operativer Cash-Flow A plus Investitions-Cash-Flow B – meist stark negativ – ergibt den Free Cash-Flow! Und erst wenn du noch den Finanzierungs-Cash-Flow C – also Kredite und Dividenden – dazurechnest, hast du die Veränderung der Kasse! Falle Nummer zehn: Free Cash-Flow ist NICHT die Kassenveränderung, weil Kredite und Dividenden dort noch fehlen!"),
                    ("Max", "Das war der komplette UPS-Stoff! Sobald du aus dem Auto steigst, rechne in deiner App einmal M3 bis M7 durch – dann ist deine erste Prüfung im Januar ein sicherer Heimsieg!"),
                ]
            }
        ]
    }
]

# Also short SimpleClub-style spoken explainer intros (1 per lesson) for the interactive animated video player!
EXPLAINERS = {
    "wp-1": "Warum greift der Staat überhaupt in Märkte ein? Immer dann, wenn Märkte versagen – bei öffentlichen Gütern, externen Effekten, natürlichen Monopolen oder asymmetrischer Information. Beim negativen externen Effekt wie einer Chemiefabrik liegen die sozialen Grenzkosten über den privaten. Eine Pigou-Steuer schiebt das Angebot genau auf das soziale Optimum. Aber Achtung Ruddies-Falle: Marktversagen reicht nie allein – der Staat muss erst beweisen, dass er es ohne Staatsversagen besser kann!",
    "wp-2": "Inflation trifft nicht alle gleich: Arbeitnehmer, Rentner und Gläubiger verlieren real – Schuldner und Staat gewinnen. Im magischen Viereck wirkt die Phillips-Kurve verlockend wie eine Speisekarte: etwas mehr Inflation für weniger Arbeitslosigkeit. Doch das klappt nur kurzfristig von Punkt A nach B durch Überraschung! Sobald Arbeitnehmer den Reallohnverlust merken, fordern sie Ausgleich, die Kurve wandert nach oben zu Punkt C – langfristig steht die Phillips-Kurve senkrecht!",
    "wp-3": "Zwei wirtschaftspolitische Welten prallen aufeinander: Neoklassiker vertrauen auf Selbstheilung, flexible Löhne und das Saysche Theorem – jedes Angebot schafft sich seine Nachfrage. Keynesianer sehen starre Löhne und Unterbeschäftigung. Im keynesianischen Kreuz sorgt der Multiplikator eins durch eins minus c dafür, dass zusätzliche Staatsausgaben das Einkommen mehrfach hebeln – und zwar stärker als eine gleich große Steuersenkung!",
    "wp-4": "Im IS-LM-Modell treffen Gütermarkt und Geldmarkt aufeinander. Expansive Fiskalpolitik schiebt IS nach rechts: Einkommen steigt, aber auch der Zins steigt und verdrängt private Investitionen – Crowding Out! Expansive Geldpolitik schiebt LM nach rechts und senkt den Zins. Und merk dir die zwei Fallen: In der Liquiditätsfalle mit waagerechter LM und der Investitionsfalle mit senkrechter IS ist Geldpolitik wirkungslos, aber Fiskalpolitik wirkt zu hundert Prozent!",
    "wp-5": "Jetzt kommen im AS-AD-Modell die Preise dazu! Kurzfristig sind die Nominallöhne starr, die AS-Kurve steigt an – expansive Politik erhöht Produktion und Preise. Langfristig sind Löhne flexibel, die AS-Kurve steht senkrecht beim Vollbeschäftigungseinkommen. Jeder Nachfrageimpuls verpufft langfristig in höheren Preisen: Bei Fiskalpolitik gibt es vollständiges Crowding Out, bei Geldpolitik ist Geld neutral!",
    "wp-6": "Bei den Instrumenten bremsen drei Time-Lags die diskretionäre Fiskalpolitik – Erkennungs-, Handlungs- und Wirkungs-Lag. Automatische Stabilisatoren wirken sofort. Die EZB steuert das Zentralbankgeld mit Ziel zwei Prozent Inflation symmetrisch; Giralgeld schaffen erst die Geschäftsbanken über den Geldschöpfungsmultiplikator. Und beim Arbeitsmarkt gilt: Bildung und Rahmenbedingungen ja, Erhaltungssubventionen und Zölle nein!",
    "iuf-1": "Unternehmensführung lässt sich aus drei Blickwinkeln betrachten: Institutionell fragt wer führt, funktional was getan wird und prozessual wie der Ablauf nach Hahn funktioniert. John Kotter trennt Management für Ordnung und Konstanz von Leadership für Wandel und Bewegung – beides ergänzt sich! Im Fall Bayer siehst du das perfekt am DSO-Umbau: weniger Managementebenen, 90-Tage-Zyklen und Führungskräfte als Coaches.",
    "iuf-2": "Das St. Galler Management-Modell nach Bleicher ist dein Neun-Felder-Kompass: Normativ zielt auf Legitimität, Strategisch auf Effektivität und Operativ auf Effizienz – jeweils über Strukturen, Aktivitäten und Verhalten. Für Bayer-Aufgaben gilt: Ebenen halbieren ist strategisch-Strukturen, 90-Tage-Zyklen sind operativ-Strukturen. Und die horizontale Integration ist entscheidend: Struktur allein scheitert, wenn Verhalten und Kultur nicht mitziehen!",
    "iuf-3": "Wie führt man richtig? Fiedler sagt: Dein Stil ist fest in der Persönlichkeit verankert, gemessen per LPC-Skala – also passe die Situation an! In ganz günstigen Oktanten eins bis drei und im schlechtesten Oktant acht gewinnt Aufgabenorientierung, im Mittelfeld vier bis sieben Beziehungsorientierung. Hersey und Blanchard sagen dagegen: Passe den Stil an die Reife der Mitarbeiter an. Und bei KI denk an die Jagged Technological Frontier und den EU AI Act!",
    "iuf-4": "Gewinn heißt noch lange nicht Wert! Im DuPont-Baum zerlegst du den ROI in Umsatzrentabilität mal Kapitalumschlag – aber ohne Kapitalkosten. Erst mit CAPM, WACC und EVA siehst du echten Wertbeitrag: NOPAT minus WACC mal Kapital. Und beim DCF nach Rappaport zinst du künftige Cashflows plus Restwert ab und ziehst das Fremdkapital ab, um den Shareholder Value zu erhalten.",
    "iuf-5": "In deutschen Aktiengesellschaften trennt das dualistische System Hauptversammlung, Aufsichtsrat und eigenverantwortlichen Vorstand. Über 500 Mitarbeiter gilt das Drittelbeteiligungsgesetz, über 2000 das Mitbestimmungsgesetz mit Doppelstimme des Vorsitzenden. Der Corporate Governance Kodex arbeitet mit Muss, Soll nach Comply or Explain und Sollte. Und bei Kultur nach Edgar Schein zählen nicht sichtbare Artefakte, sondern die tiefen Basisannahmen!",
    "iuf-6": "Bei Professorin Wörz startet alles mit der Frage, wie Menschen zusammenarbeiten: Bis etwa 150 Personen reichen Sprache und Klatsch nach Robin Dunbar. Darüber hinaus braucht es nach Harari gemeinsame Fiktionen, aus denen Kultur mit ihren sieben Funktionen entsteht. Weltweit zeigen die vier Regionalmodelle nach Steers und Osland – Investor, Chinese Family, Keiretsu und deutsches Codetermination Model – wie stark Kultur Organisationen prägt.",
    "iuf-7": "Aufbauorganisation regelt statisch wer was tut, Ablauforganisation dynamisch wann und wo. Einliniensysteme wie funktional, Stablinie und divisional sichern klare Weisungswege; Mehrliniensysteme wie die Matrix bündeln zwei Perspektiven, erzeugen aber Konflikte. Henry Mintzberg zeigt fünf Grundbausteine und Konfigurationen mit dem großen Fazit: Es gibt kein One fits all! Und bei DEI vergiss nie: Diversity beschreibt die Gruppe, Equity gleicht Barrieren aus, und nach Byrne müssen Manager aktiv ein Wir-Gefühl schaffen.",
    "prm-1": "Projekte sind temporär und einzigartig, Operations laufen dauerhaft – beides zusammen heißt Organizational Ambidexterity. Ob du traditionell, agil oder hybrid arbeitest, zeigt die Stacey Matrix aus Anforderungsklarheit und technischer Sicherheit: Simple ist traditionell, Complex ist agil. Und Gemino und Kollegen beweisen empirisch: Hybrid ist keine schlechte zweite Wahl, sondern beim Stakeholder Success fast genauso stark wie rein agil!",
    "prm-2": "Echte Agilität beginnt unter der Erde: Im Agile Tree nach Boris Gloger sind Praktiken nur sichtbare Blätter, während Mindset und Werte als Boden und Wurzeln die eigentliche Wirkung entfalten. Carol Dwecks Growth Mindset sieht Fehler als Lernchance. Und über Servant sowie Vulnerable Leadership entsteht Psychological Safety – die Basis dafür, dass Teams offen lernen und sich anpassen können.",
    "prm-3": "Scrum musst du trotz Open Book im Schlaf beherrschen! Drei Säulen – Transparency, Inspection, Adaptation – und drei Rollen: Product Owner maximiert Wert und darf als Einziger Sprints abbrechen, Developers liefern das Increment nach der Definition of Done, und der Scrum Master coacht das System ohne das Daily zu leiten. Kanban arbeitet ohne Rollen im kontinuierlichen Pull-Fluss mit WIP-Limits; Scrumban ergänzt Planungshorizonte in Ein-Jahres-, Sechs- und Drei-Monats-Buckets.",
    "prm-4": "In der Beratung strukturierst du Probleme hypothesengetrieben mit SCQA und Issue Trees. Für Change Management trennst du zwei Ebenen: Lewin beschreibt die Organisation in Unfreeze, Change und Refreeze; ADKAR nach Prosci beschreibt das Individuum über Awareness, Desire, Knowledge, Ability und Reinforcement – und du startest immer bei der ersten Lücke bis drei! Bei OKRs sind Objectives qualitativ ohne Zahl und Key Results messbar mit Zahl.",
    "prm-5": "Monitoring ohne Leistungsbezug täuscht! Bei der Milestone Trend Analysis zeigt eine steigende Linie Verzug an; Status Gelb ist im Projekt lösbar, Rot braucht das Board. Für die Earned-Value-Rechnung gilt eine goldene Regel: EV steht immer vorne! CV ist EV minus AC, SV ist EV minus PV, CPI ist EV durch AC und SPI ist EV durch PV. Werte unter null beziehungsweise unter eins bedeuten sofort Alarm: über Budget oder hinter Zeitplan!",
    "prm-6": "Portfolio Management heißt die richtigen Projekte wählen: Mit Payback, NPV – Achtung Investition in t gleich null – und der Portfolio-Matrix aus Pearls, Oysters, Bread and Butter und White Elephants. Und bei Design Thinking durchläufst du die fünf Modi Empathize, Define, Ideate, Prototype und Test iterativ. Entscheidend nach Roger Martin ist Abduktion – die Logik dessen, was sein könnte – plus Co-Creation direkt mit den Nutzern!",
    "cc-1": "Corporate Communication baut Beziehungen zu strategischen Stakeholdern auf – heute nicht mehr als bloße PR, sondern als transparentes Stakeholder Engagement. Trenne sauber drei Begriffe: Identity ist was die Firma sendet, Image ist das sofortige Bild im Kopf und Reputation ist das langfristige Werturteil. Im Communication Model stören unterschiedliche Fields of Experience und Noise den Weg von Encoding zu Decoding.",
    "cc-2": "Welche Stakeholder zählen am meisten? Das Stakeholder Salience Model nach Cornelissen kombiniert Power, Legitimacy und Urgency zu sieben Typen – wer alle drei hat, ist Definitive und braucht sofortige Kommunikation. Pass auf die Falle auf: Dangerous hat Power und Urgency, Dependent hat Legitimacy und Urgency ohne Macht! Und in Media Relations bestimmen Medien erst das Thema und über Framing dann den Blickwinkel.",
    "cc-3": "Issues Management handelt proaktiv, bevor ein Problem von latent über active zu intense eskaliert – mit vier Strategien: Buffering schweigt, Advocacy will andere überzeugen, Bridging passt eigenes Verhalten an und Thought Leadership geht voran. Explodiert es doch zur Krise, reagiert Crisis Management je nach wahrgenommener Schuld. Und bei Falschmeldungen trennt allein die Absicht Misinformation von böswilliger Disinformation!",
    "cc-4": "Künstliche Intelligenz revolutioniert Corporate Communications durch Automatisierung und personalisierte Inhalte, bringt aber Deepfakes, ungelöstes Urheberrecht und Haftungsfragen. Bei CSR trennt Cornelissen fünf Stufen: Promotional ist klassisches Greenwashing, erst Strategic und Transformational verankern Verantwortung im Geschäftsmodell. Und der Gegentrend heißt Greenhushing – Firmen tun Gutes, schweigen aber strategisch aus Angst vor Gegenwind!",
    "cc-5": "Mitarbeiter sind die wichtigsten Botschafter nach außen. Gute Employee Communication verfolgt fünf Ziele – Motivation, Emotion, Feedback, Awareness und Wissen – über sichere, multi-direktionale Kanäle ohne Patentrezept für alle. Und bei interkultureller Kommunikation ersetzen Culture A und Culture B die Erfahrungsfelder im Kommunikationsmodell – wobei Kultur weit mehr meint als nur Nationalität!",
    "ups-1": "In der Bilanz der COPYFIX AG zeigt Aktiva die Mittelverwendung und Passiva die Mittelherkunft – und der Periodenüberschuss steht immer im Eigenkapital auf der Passivseite! Bei den fünf Vorgängen merk dir vor allem: Ein Barkauf einer Maschine ist ein Aktivtausch und damit eine Auszahlung, aber noch kein Aufwand – Aufwand entsteht erst über die spätere Abschreibung!",
    "ups-2": "Gesamtkostenverfahren und Umsatzkostenverfahren sind nur zwei verschiedene Darstellungen derselben GuV – das Betriebsergebnis ist immer exakt gleich! Im GKV ziehst du alle Periodenkosten ab und addierst eine Bestandserhöhung beziehungsweise ziehst eine Minderung ab. Im UKV ziehst du nur die Umsatzkosten der verkauften Geräte plus F&E, Vertrieb und Verwaltung ab – ohne die Bestandsveränderung doppelt zu zählen!",
    "ups-3": "Herstellkosten umfassen Einkauf und Fertigung. Ziehst du eine Bestandserhöhung ab, bekommst du die Herstellkosten des Umsatzes; plus F&E, Vertrieb und Verwaltung ergeben sich die Selbstkosten. Und jetzt die wichtigste Mengenregel: Herstellkosten pro Stück immer durch die produzierte Menge teilen, Selbstkosten pro Stück immer durch die abgesetzte Menge! Das Lager wird dabei zu gewichteten Durchschnittskosten bewertet.",
    "ups-4": "Die Deckungsbeitragsrechnung zieht Fixkosten stufenweise ohne Schlüsselung ab: Umsatz minus variable Kosten ergibt DB eins – beim Großabnehmer ohne Transportkosten! Danach folgen Erzeugnisfixkosten für DB zwei, Werbung für DB drei, Entwicklung für DB vier und Unternehmensfixkosten für DB fünf. Die Summe aller DB fünf entspricht genau dem Betriebsergebnis der GuV!",
    "ups-5": "Hoher Gewinn heißt noch lange nicht volle Kasse – schließlich zahlen COPYFIX-Kunden zwanzig Prozent erst in der nächsten Periode! Beim indirekten Cash-Flow startest du beim Überschuss, addierst Abschreibungen und Pensionsrückstellungen und ziehst steigende Vorräte oder Forderungen ab. Operativer Cash-Flow A plus Investitionen B ergibt den Free Cash-Flow – und erst mit Finanzierung C bekommst du die echte Kassenveränderung!"
}


def make_jingle(wav_path: Path, is_outro: bool = False):
    """Synthesize a clean, pleasant chord chime jingle using pure Python."""
    sr = 24000
    dur = 2.2 if is_outro else 2.8
    n = int(sr * dur)
    # Warm modern podcast triad arpeggio (C major 9 / F major 9)
    notes = [523.25, 659.25, 783.99, 987.77] if not is_outro else [783.99, 659.25, 523.25]
    step = 0.22
    samples = [0.0] * n
    for idx, freq in enumerate(notes):
        start = int(idx * step * sr)
        for i in range(start, n):
            t = (i - start) / sr
            env = math.exp(-t * 2.4) * min(1.0, t / 0.015)
            # Soft sine + warm harmonic
            val = (0.55 * math.sin(2 * math.pi * freq * t)
                   + 0.25 * math.sin(2 * math.pi * (freq * 0.5) * t)
                   + 0.12 * math.sin(2 * math.pi * (freq * 2.0) * t)) * env
            samples[i] += val * 0.22
    # Fade out cleanly at end
    fade_len = int(0.35 * sr)
    for i in range(n - fade_len, n):
        samples[i] *= (n - i) / fade_len

    with wave.open(str(wav_path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        raw = b"".join(struct.pack("<h", max(-32767, min(32767, int(s * 32767)))) for s in samples)
        wf.writeframes(raw)


def get_duration(path: Path) -> float:
    cmd = [
        FFMPEG.replace("ffmpeg", "ffprobe") if Path(FFMPEG.replace("ffmpeg", "ffprobe")).exists() else "ffprobe",
        "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path)
    ]
    try:
        out = subprocess.check_output(cmd, stderr=subprocess.DEVNULL).decode().strip()
        return float(out)
    except Exception:
        # Fallback: parse ffmpeg -i stderr
        res = subprocess.run([FFMPEG, "-i", str(path)], capture_output=True, text=True)
        for line in res.stderr.splitlines():
            if "Duration:" in line:
                t = line.split("Duration:")[1].split(",")[0].strip()
                h, m, s = t.split(":")
                return int(h) * 3600 + int(m) * 60 + float(s)
        return 0.0


async def synth_turn(sem: asyncio.Semaphore, voice: str, text: str, out_mp3: Path, rate: str = "+6%"):
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=text, voice=voice, rate=rate)
                await comm.save(str(out_mp3))
                if out_mp3.exists() and out_mp3.stat().st_size > 500:
                    return
            except Exception as e:
                if attempt == 2:
                    raise e
                await asyncio.sleep(1.5)


async def generate_podcast(sem: asyncio.Semaphore, pod: dict, tmp_root: Path):
    pod_dir = tmp_root / pod["id"]
    pod_dir.mkdir(parents=True, exist_ok=True)

    intro_wav = pod_dir / "intro.wav"
    outro_wav = pod_dir / "outro.wav"
    pause_turn_wav = pod_dir / "pause_turn.wav"
    pause_chap_wav = pod_dir / "pause_chap.wav"

    make_jingle(intro_wav, is_outro=False)
    make_jingle(outro_wav, is_outro=True)

    # Create silence files (0.28s between turns, 0.85s between chapters)
    for p_path, dur in [(pause_turn_wav, 0.28), (pause_chap_wav, 0.85)]:
        with wave.open(str(p_path), "w") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(24000)
            wf.writeframes(b"\x00\x00" * int(24000 * dur))

    # Synthesize all turns concurrently
    tasks = []
    turn_files = []
    idx = 0
    for c_idx, ch in enumerate(pod["chapters"]):
        ch_files = []
        for speaker, text in ch["turns"]:
            voice = VOICE_MAX if speaker == "Max" else VOICE_LENA
            mp3_path = pod_dir / f"t_{idx:03d}.mp3"
            tasks.append(synth_turn(sem, voice, text, mp3_path, rate="+5%"))
            ch_files.append((speaker, text, mp3_path))
            idx += 1
        turn_files.append((ch["title"], ch_files))

    await asyncio.gather(*tasks)

    # Convert all turns to uniform 24kHz mono WAV and track exact chapter start timestamps
    concat_lines = []
    # Convert intro/outro/pauses already 24kHz mono WAV
    intro_dur = get_duration(intro_wav)
    concat_lines.append(f"file '{intro_wav}'")
    cursor = intro_dur

    chapters_meta = []
    transcript = []

    for c_idx, (ch_title, ch_files) in enumerate(turn_files):
        if c_idx > 0:
            concat_lines.append(f"file '{pause_chap_wav}'")
            cursor += 0.85
        chapters_meta.append({
            "title": ch_title,
            "startSec": round(cursor, 1)
        })
        for t_idx, (speaker, text, mp3_path) in enumerate(ch_files):
            wav_path = mp3_path.with_suffix(".wav")
            subprocess.run(
                [FFMPEG, "-y", "-i", str(mp3_path), "-ar", "24000", "-ac", "1", str(wav_path)],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
            )
            dur = get_duration(wav_path)
            transcript.append({
                "chapter": ch_title,
                "speaker": speaker,
                "text": text,
                "startSec": round(cursor, 1)
            })
            concat_lines.append(f"file '{wav_path}'")
            cursor += dur
            if t_idx < len(ch_files) - 1:
                concat_lines.append(f"file '{pause_turn_wav}'")
                cursor += 0.28

    concat_lines.append(f"file '{pause_chap_wav}'")
    cursor += 0.85
    concat_lines.append(f"file '{outro_wav}'")
    cursor += get_duration(outro_wav)

    list_file = pod_dir / "concat.txt"
    list_file.write_text("\n".join(concat_lines), encoding="utf-8")

    out_mp3 = OUT_DIR / pod["filename"]
    subprocess.run(
        [
            FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", str(list_file),
            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
            "-codec:a", "libmp3lame", "-b:a", "128k",
            str(out_mp3)
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
    )

    # Copy to Desktop Podcasts folder too
    DESKTOP_PODCASTS.mkdir(parents=True, exist_ok=True)
    shutil.copy2(out_mp3, DESKTOP_PODCASTS / pod["filename"])

    total_dur = get_duration(out_mp3)
    print(f"[OK] {pod['filename']} ({total_dur/60:.1f} min, {len(chapters_meta)} chapters)")
    return {
        "id": pod["id"],
        "subjectId": pod["subjectId"],
        "filename": pod["filename"],
        "url": f"/podcasts/{pod['filename']}",
        "title": pod["title"],
        "subtitle": pod["subtitle"],
        "description": pod["description"],
        "color": pod["color"],
        "durationSec": round(total_dur, 1),
        "chapters": chapters_meta,
        "transcript": transcript,
    }


async def generate_explainers(sem: asyncio.Semaphore):
    exp_dir = ROOT / "public" / "explainers"
    exp_dir.mkdir(parents=True, exist_ok=True)
    tasks = []
    # Alternate Max & Lena across lessons for variety!
    for i, (lesson_id, text) in enumerate(EXPLAINERS.items()):
        voice = VOICE_MAX if i % 2 == 0 else VOICE_LENA
        out_mp3 = exp_dir / f"{lesson_id}.mp3"
        tasks.append(synth_turn(sem, voice, text, out_mp3, rate="+8%"))
    await asyncio.gather(*tasks)
    durations = {}
    for lesson_id in EXPLAINERS:
        out_mp3 = exp_dir / f"{lesson_id}.mp3"
        durations[lesson_id] = round(get_duration(out_mp3), 1)
    (exp_dir / "durations.json").write_text(json.dumps(durations, indent=2), encoding="utf-8")
    print(f"[OK] Generated {len(EXPLAINERS)} animated lesson explainer voiceovers!")


async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(8)
    with tempfile.TemporaryDirectory() as tmp:
        tmp_root = Path(tmp)
        results = []
        for pod in PODCASTS:
            meta = await generate_podcast(sem, pod, tmp_root)
            results.append(meta)
        (OUT_DIR / "podcasts_meta.json").write_text(
            json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8"
        )
    await generate_explainers(sem)
    print("ALL AUDIO COMPLETE!")


if __name__ == "__main__":
    asyncio.run(main())
