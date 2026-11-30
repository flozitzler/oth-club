#!/usr/bin/env python3
"""Generate lively, conversational SimpleClub-style German explainers for all 30 OTH Club lessons
using de-DE-ChristophNeural (warm, friendly, energetic — zero bullet-reading!).
Also generates narration tracks for the 5 flagship HyperFrames animated chapter videos.
"""
import asyncio
import json
import os
import subprocess
from pathlib import Path
import edge_tts

OUT_DIR = Path("/Users/flozitzmann/.gemini/antigravity/scratch/oth-lernapp/public/explainers")
VID_AUDIO_DIR = Path("/Users/flozitzmann/.gemini/antigravity/scratch/oth-lernapp/videos/audio")
OUT_DIR.mkdir(parents=True, exist_ok=True)
VID_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

VOICE = "de-DE-ChristophNeural"
RATE = "+7%"

# Every single script is written like a real SimpleClub explainer:
# Hook ("Stell dir vor...") -> Intuitive WHY -> Exam Trap -> Punchline!
LESSON_SCRIPTS = {
    "wp-1": (
        "Stell dir eine Chemiefabrik direkt an einem Fluss vor. Sie produziert billig, aber der Fischer flussabwärts hat plötzlich tote Fische im Netz. "
        "Genau das ist ein negativer externer Effekt: Die Firma zahlt nur ihre privaten Kosten, die Gesellschaft trägt den Rest. "
        "Deshalb produziert der freie Markt zu viel zu einem zu niedrigen Preis. "
        "Die clevere Lösung heißt Pigou-Steuer: Der Staat schlägt exakt den Schaden pro Stück drauf, damit die Fabrik die wahren Kosten spürt. "
        "Aber Achtung, klassische Ruddies-Falle! Marktversagen heißt niemals, dass der Staat automatisch eingreifen darf. "
        "Immer erst Staatsversagen und das Coase-Theorem prüfen – der Staat trägt die Beweislast!"
    ),
    "wp-2": (
        "Warum sagen Politiker oft: Ein bisschen mehr Inflation ist doch super, dann kriegen mehr Leute einen Job? "
        "Schau auf die Phillips-Kurve: Kurzfristig stimmt das sogar – aber nur durch einen Trick! "
        "Wenn die Preise überraschend steigen, bleiben die Nominallöhne kurz stehen. Arbeit wird real billiger, Firmen stellen ein. Wir rutschen auf der Kurve von A nach B. "
        "Doch niemand lässt sich ewig verarschen. Sobald die Arbeitnehmer merken, dass ihr Einkaufswagen teurer wird, fordern sie höhere Löhne. "
        "Die gesamte Phillips-Kurve verschiebt sich nach oben zu Punkt C! "
        "Langfristig steht die Kurve senkrecht: Gleiche Arbeitslosigkeit wie vorher, nur mit dauerhaft höherer Inflation."
    ),
    "wp-3": (
        "Zwei wirtschaftspolitische Weltbilder prallen aufeinander: Der Neoklassiker vertraut auf Selbstheilung – sinken die Löhne, findet jeder Arbeit. "
        "Keynes sagt dagegen: Quatsch! Wenn niemand kauft, stellen Firmen selbst bei niedrigeren Löhnen niemanden ein. "
        "Im keynesianischen Kreuz zündet deshalb der Multiplikator: Gibt der Staat hundert Euro extra aus und die Konsumquote liegt bei null Komma acht, wandert das Geld durch fünf Runden – das BIP wächst um fünfhundert Euro! "
        "Steuersenkungen wirken schwächer, weil ein Teil gespart wird. "
        "Und beim Haavelmo-Theorem steigt das BIP selbst bei steuerfinanzierten Ausgaben um Faktor eins – aber Achtung: nur im Festzins-Modell, nicht im IS-LM!"
    ),
    "wp-4": (
        "Jetzt kommt der wichtigste Motor für deine WP-Klausur: IS-LM! "
        "Merk dir nur zwei Richtungen: Die IS-Kurve steht für den Gütermarkt und fällt – höhere Zinsen killen Investitionen. "
        "Die LM-Kurve steht für den Geldmarkt und steigt – mehr Einkommen erhöht die Geldnachfrage und treibt den Zins hoch. "
        "Gibt der Staat mehr aus, wandert IS nach rechts. Das BIP steigt, aber der Zins steigt mit und verdrängt private Investitionen – das berühmte Crowding Out! "
        "Und jetzt Ruddies' Lieblingsfalle: die zwei Fallen! In der Liquiditätsfalle liegt LM waagerecht, Geld wird gehortet. "
        "In der Investitionsfalle steht IS senkrecht, niemand will investieren. In beiden Fällen ist die Wirkungskette durchbrochen: Geldpolitik verpufft, nur Fiskalpolitik wirkt voll!"
    ),
    "wp-5": (
        "Bisher waren Preise im IS-LM eingefroren. Im AS-AD-Modell tauen wir die Preise endlich auf! "
        "Die AD-Kurve fällt, weil niedrigere Preise deine reale Geldmenge aufblasen und Zinsen senken. "
        "Kurzfristig steigt die AS-Kurve, weil Nominallöhne starr bleiben. Ein Konjunkturprogramm schiebt AD nach rechts: Output und Preise steigen. "
        "Doch langfristig passen sich alle Löhne an, die AS-Kurve steht knallhart senkrecht beim Produktionspotenzial. "
        "Das Ergebnis haut in der Klausur rein: Expansive Fiskalpolitik führt langfristig zu vollständigem Crowding Out – null extra Wachstum, nur höhere Zinsen und Preise. "
        "Und expansive Geldpolitik treibt langfristig nur die Preise hoch: Geld ist langfristig neutral!"
    ),
    "wp-6": (
        "Warum kommen Konjunkturprogramme im echten Leben oft zu spät? Wegen der drei Time-Lags: Erkennungs-, Handlungs- und Wirkungs-Lag! "
        "Bis das Geld fließt, boomt die Wirtschaft schon wieder – genau deshalb liebt Ruddies automatische Stabilisatoren wie das Arbeitslosengeld. "
        "Bei der Schuldenbremse merk dir das Update vom vierundzwanzigsten März zweitausendfünfundzwanzig: Verteidigung über ein Prozent BIP raus, fünfhundert Milliarden für Infrastruktur und null Komma drei fünf Prozent Spielraum für die Länder. "
        "Und bei der EZB ganz wichtig: Sie steuert nur Zentralbankgeld, niemals direkt M eins! "
        "Der Tagesgeldsatz klebt sauber im Zinskorridor zwischen Einlagefazilität unten und Spitzenrefinanzierung oben."
    ),
    "iuf-1": (
        "Stell dir einen riesigen Tanker vor, der fast dreißig Milliarden Euro Schulden schleppt und sich radikal umbauen muss: genau das ist Bayer mit Dynamic Shared Ownership! "
        "Statt zehn Hierarchie-Ebenen streicht Bayer die Hälfte, arbeitet in Neunzig-Tage-Zyklen und macht aus Kontroll-Chefs echte Coaches. "
        "Dieser Fall ist dein goldener Anker für jede Leffers-Aufgabe! "
        "Dabei greifen drei Führungsaspekte ineinander: institutionell, wer führt; funktional, welche Aufgaben anfallen; und prozessual, wie der Ablauf tickt. "
        "Und nach Kotter sind Management und Leadership keine Gegner: Management schafft Ordnung, Leadership treibt Wandel – beides zusammen macht Bayer überhaupt erst steuerbar."
    ),
    "iuf-2": (
        "Das St.-Galler-Management-Modell nach Bleicher ist wie eine Neun-Felder-Landkarte für jedes Unternehmen. "
        "Oben sitzt die normative Ebene – ihr Ziel heißt Legitimität. In der Mitte die strategische Ebene – Ziel Effektivität, also die richtigen Dinge tun. "
        "Unten die operative Ebene – Ziel Effizienz, also Dinge richtig tun. Merk dir einfach L, E, E! "
        "Und jetzt die klassische Bayer-Falle aus dem Erwartungshorizont: Ebenen halbieren ist strategisch bei Strukturen. "
        "Aber die Neunzig-Tage-Zyklen sind operativ bei Strukturen, weil sie den Alltag steuern! "
        "Schreib bei Leffers immer ein klares Weil dazu und nenn als Grenze: Das Modell denkt stark top-down, obwohl Bayers DSO-Teams selbstorganisiert arbeiten."
    ),
    "iuf-3": (
        "Kann jeder Chef einfach seinen Führungsstil wie ein Hemd wechseln? Fred Fiedler sagt: Nein, dein Stil ist in deiner Persönlichkeit fest verdrahtet! "
        "Deshalb musst du bei Fiedler die Situation prüfen – immer in dieser Rangfolge: erst Beziehung, dann Aufgabenstruktur, dann Positionsmacht. "
        "In den Extrem-Oktanten eins bis drei und acht gewinnt Aufgabenorientierung; in der Mitte, Oktant vier bis sieben, gewinnt Beziehungsorientierung. "
        "Ein neues Bayer-KI-Team hat gutes Klima, offene Aufgaben und wenig formale Macht: genau Oktant vier, also beziehungsorientiert! "
        "Passt der Chef nicht? Bei Fiedler änderst du die Situation, nicht den Menschen! Und beim EU AI Act merk dir: Emotionserkennung ist schon verboten, HR-Hochrisiko greift ab Dezember zweitausendsiebenundzwanzig."
    ),
    "iuf-4": (
        "Stell dir vor, du machst fünftausend Euro Gewinn mit einer Wohnung – und vernichtest trotzdem Wert! Wie geht das? "
        "Weil du deine Kapitalkosten vergessen hast. Genau das ist die Schwäche von DuPont: ROI zerlegt zwar sauber in Umsatzrentabilität mal Kapitalumschlag, ignoriert aber Risiko und Zinsanspruch. "
        "Deshalb rechnest du mit CAPM die Eigenkapitalkosten, mischst sie im WACC mit dem Fremdkapital und prüfst im EVA: Liegt mein NOPAT über den Kapitalkosten? "
        "Drei Rechenfallen, die du nie wieder machst: Erstens bei NOPAT nur EBIT minus Steuern, keine Zinsen abziehen! "
        "Zweitens beim CAPM Beta mal Risikoprämie, nicht mal Marktrendite! Drittens beim DCF für den Shareholder Value immer das Fremdkapital abziehen."
    ),
    "iuf-5": (
        "Warum konnte ein Skandal wie Wirecard trotz strenger Regeln passieren? Weil Gesetze und Kodizes allein Betrug nicht verhindern! "
        "In Deutschland trennt das dualistische System strikt zwischen Vorstand und Aufsichtsrat, während in den USA ein einziges Board leitet und kontrolliert. "
        "Merk dir die vier magischen Schwellenwerte: Hinweisgeberschutz ab fünfzig, Drittelbeteiligung über fünfhundert, CSRD nach Omnibus eins über tausend und paritätische Mitbestimmung über zweitausend Beschäftigte. "
        "Und für Bayers Kulturwandel gilt Edgar Schein: Neue Coach-Titel sind bloß sichtbare Artefakte. "
        "Wirklich nachhaltig wird DSO erst, wenn sich ganz unten die unsichtbaren Basisannahmen im Kopf verändern."
    ),
    "iuf-6": (
        "Stell dir vor, dein Startup wächst von fünfzig auf dreihundert Leute – und plötzlich funktioniert der Flurfunk nicht mehr. Warum? "
        "Robin Dunbar hat die magische Grenze entdeckt: Bis etwa hundertfünfzig Menschen hält uns direktes Reden zusammen. "
        "Darüber hinaus kommt Yuval Harari ins Spiel: Ab hundertfünfzig Menschen braucht der Homo sapiens gemeinsame Fiktionen – Marken, Gesetze, Geld und Unternehmenskultur! "
        "Kultur übernimmt sieben klare Funktionen von Orientierung bis Legitimation. "
        "Und weltweit organisiert sich jede Kultur anders: US-Investoren jagen Quartalszahlen, japanische Keiretsus schützen Stammkräfte sozial stark, und Deutschland setzt auf Mitbestimmung und technische Meisterschaft."
    ),
    "iuf-7": (
        "Welche Organisationsform ist die beste für ein Unternehmen? Wenn du in der Wörz-Klausur nur eine Sache auswendig weißt, dann Mintzbergs goldenen Satz: Es gibt kein One-fits-all! "
        "Einliniensysteme wie funktionale oder divisionale Strukturen geben klare Befehle – Achtung Falle: auch die Spartenorganisation ist eine Einlinie, und Stäbe dürfen niemals anweisen! "
        "Erst die Matrixorganisation ist eine echte Mehrlinie mit zwei Chefs gleichzeitig: super für Fach- und Marktblick, aber voller Konfliktpotenzial. "
        "Bei den Centern steigt die Freiheit vom Cost Center bis zum Investment Center. "
        "Und bei Diversity gilt nach Donn Byrne: Menschen fühlen sich unter Ähnlichen wohler – diverse Teams brauchen deshalb aktives Management für echtes Wir-Gefühl."
    ),
    "iuf-8": (
        "Zweitausendsieben lacht Nokia über das erste iPhone – ein paar Jahre später ist Nokia weg vom Fenster. Warum? "
        "Alfred Chandler sah Strategie als festen, rationalen Plan. Henry Mintzberg hielt dagegen: Echte Strategien entstehen oft erst unterwegs als Muster! "
        "Bestes Beispiel ist Honda in den USA: Die großen Motorräder floppten, aber alle wollten die winzigen Super Cubs der Mitarbeiter – eine perfekte emergente Strategie. "
        "Auseinanderhalten musst du die drei Strategieebenen: Konzern-Portfolio macht der Vorstand, Geschäftsfeld entscheidet wie wir gewinnen, Funktion wie Produktion oder HR beiträgt. "
        "Und im Ausblick auf Kapitel fünf zwei sitzen die Analyse-Klassiker: PESTEL, Porters Five Forces, VRIO und Ansoff!"
    ),
    "prm-1": (
        "Warum scheitern klassische Wasserfall-Pläne bei einer neuen App, während sie beim Hausbau perfekt funktionieren? "
        "Schau auf das Eiserne Dreieck: Klassisch friert den Scope ein, Agil friert Zeit und Budget ein und passt den Scope flexibel nach Kundenwert an. "
        "Die Stacey Matrix ordnet das blitzschnell: Simple heißt klassisch, Complex heißt agil – aber Achtung Falle: In der Anarchy-Zone hilft überhaupt keine Methode, erst Klarheit schaffen! "
        "Und fürs Pflichtpaper von Gemino zweitausendeinundzwanzig merk dir die Zahl: Über zweiundfünfzig Prozent aller Projekte sind Hybrid! "
        "Bei Budget und Zeit sind alle Ansätze gleichauf, aber bei Stakeholder Success schlagen Agile und Hybrid klar den klassischen Weg."
    ),
    "prm-2": (
        "Stell dir eine Firma vor, die jeden Morgen brav Daily Standups macht – aber sobald jemand einen Fehler zugibt, rastet der Chef aus. Ist diese Firma agil? "
        "Auf keinen Fall! Schau auf Boris Glogers Agile Tree: Dailies und Sprints sind nur die sichtbaren Blätter ganz oben mit geringer Wirkung. "
        "Die echte Power liegt unsichtbar ganz unten im Boden und in den Wurzeln: Growth Mindset, Werte und psychologische Sicherheit nach Amy Edmondson! "
        "Und hier die gemeinste Mock-Exam-Falle zu Prinzip zehn, Simplicity: Es bedeutet niemals, möglichst wenige Aufgaben in den Sprint zu packen! "
        "Es bedeutet, durch schnelles Feedback unnötige Arbeit wegzulassen und konsequent zuerst echten Wert zu liefern."
    ),
    "prm-3": (
        "In der PRM-Klausur darfst du fast alles nachschlagen – aber Scrum musst du im Schlaf beherrschen! "
        "Drei Rollen, glasklar getrennt: Der Product Owner ist eine einzelne Person, maximiert Wert und darf als Einziger einen Sprint abbrechen. "
        "Die Developers schätzen selbst und besitzen das Daily Scrum – der Scrum Master moderiert das Daily also nicht zwingend! "
        "Achtung beim neuen Velocity-Foliensatz: Velocity zählt immer nur wirklich fertige Story Points für die Zukunftsplanung, während das Burndown Chart täglich die Restarbeit zeigt. "
        "Und bei Kanban vs. Scrumban: Kanban hat keine Sprints und keine Rollen; erst Scrumban bringt die Ein-Jahres-, Sechs- und Drei-Monats-Planning-Buckets ins Spiel."
    ),
    "prm-4": (
        "Du kommst als Berater in ein chaotisches Unternehmen – wie behältst du in fünf Minuten Struktur? Mit SCQA: Situation, Complication, Question, Answer! "
        "Beim Change Management trennst du zwei Ebenen: Kurt Lewin schaut auf die ganze Organisation mit Unfreeze, Change, Refreeze. "
        "ADKAR schaut auf den einzelnen Menschen – und hier liegt die wichtigste Klausurregel: Schau von A nach R und starte immer beim allerersten Wert von drei oder kleiner, nicht beim niedrigsten Balken! "
        "Fehlt also Awareness, bringt teures Training null Komma gar nichts. "
        "Und bei OKRs ganz klar: Das Objective ist inspirierend ohne Zahl, die harten Messzahlen gehören ausschließlich in die Key Results!"
    ),
    "prm-5": (
        "Woher weißt du mitten im Projekt, ob du wirklich im Plan bist – oder nur dein Geld zu schnell verbrennst? Mit Earned Value Management! "
        "Und es gibt nur eine einzige goldene Regel, die dir alle Formeln rettet: Der Earned Value steht immer ganz vorne! "
        "CV ist EV minus AC, SV ist EV minus PV. Ist ein Wert negativ oder der Index unter eins, läuft etwas schief. "
        "Eine fiese Zeitfalle lauert bei der Meilenstein-Trendanalyse: Steigt die Kurve nach oben, ist das schlecht – dein Termin rutscht in den Verzug! "
        "Und beim Ampelsystem bedeutet Gelb: im Projekt selbst lösbar. Erst bei Rot muss das Steering Board eingreifen."
    ),
    "prm-6": (
        "Projektmanagement heißt, Projekte richtig zu machen. Portfoliomanagement heißt, überhaupt die richtigen Projekte auszuwählen! "
        "Beim Kapitalwert NPV gibt es eine legendäre Stolperfalle: Das Investitionsjahr ist immer t null, erst das Folgejahr wird mit t eins abgezinst! "
        "Ist der NPV negativ, verfehlt das Projekt deine Mindestrendite – ab in den Papierkorb wie ein White Elephant in der Matheson-Matrix. "
        "Bei Design Thinking nach Stanford und Prof. Chow startest du nie mit der fertigen Lösung im Point of View, sondern nutzt Abduktion und günstige Prototypen. "
        "Und bei den Standards ganz sauber: ISO einundzwanzigfünfhundert und DIN sind de jure, während PMBOK, PRINCE zwei und ICB de facto sind."
    ),
    "cc-1": (
        "Stell dir vor, eine Automarke wirbt mit Nachhaltigkeit, aber die Kunden verbinden sie sofort mit Abgasskandalen. Genau hier trennt Cornelissen drei Begriffe, die du im Schlaf auf Englisch bringen musst: "
        "Corporate Identity ist das, was die Firma selbst sendet. Corporate Image ist das sofortige Bild im Kopf der Leute. "
        "Und Corporate Reputation ist das langfristige Werturteil, das über die Zeit wächst – sogar auf Basis von Falschmeldungen! "
        "Deshalb kann kein Konzern sein Image einfach steuern, vor allem heute nicht: Früher lief Kommunikation als kontrolliertes Broadcasting von einem an viele. "
        "Heute herrscht unkontrollierbares Crowd-Casting von allen an alle!"
    ),
    "cc-2": (
        "Wem musst du als Kommunikationschef sofort antworten – und wen kannst du warten lassen? Das Stakeholder Salience Model liefert die Antwort mit drei Kreisen: Power, Legitimacy und Urgency. "
        "Anwohner neben einer lauten Fabrik haben berechtigte Ansprüche und Eile, aber keine eigene Macht: Sie sind Dependent Stakeholder. "
        "Holen sie die Presse dazu, bekommen sie Macht und werden sofort zu Definitive Stakeholders – höchste Alarmstufe! "
        "Achtung in der Klausur: Management schirmt kurzfristig ab, das heißt Buffering. Echtes Engagement baut langfristig Brücken, also Bridging. "
        "Und in den Media Relations entscheidet First-Level Agenda Setting über das Thema, Second-Level über das Framing!"
    ),
    "cc-3": (
        "Ein Problem schwelt schon Monate lang in Foren, aber niemand reagiert – bis plötzlich die Tagesschau anruft. "
        "Genau das ist der Unterschied zwischen Issue und Crisis: Issues Management handelt proaktiv, bevor es knallt. Crisis Management ist reaktive Schadensbegrenzung, wenn die Existenz bedroht ist. "
        "Ist die Firma öffentlich sichtbar schuld, vernichtet Leugnen alles – dann helfen nur Verantwortung, Entschuldigung, Entschädigung und Korrektur. "
        "Und bei Fake News merk dir die messerscharfe Trennlinie: Falsch sind beide, aber Misinformation passiert ohne böse Absicht, Disinformation ist voll absichtlich gesteuert! "
        "Die Abwehr gehört laut Skript mit Ausrufezeichen direkt ins Senior Management."
    ),
    "cc-4": (
        "Künstliche Intelligenz schreibt heute tausend personalisierte Mails pro Sekunde – aber wenn jeder Kunde eine andere Story hört, zerbricht die einheitliche Markenstimme! "
        "Genau diese Brücke zu Hararis gemeinsamen Fiktionen bringt dir in der Klausur Extrapunkte. "
        "Bei Nachhaltigkeit trennst du CSR und ESG: CSR ist unternehmerische Verantwortung, ESG sind messbare Bewertungskriterien für Investoren. "
        "Und merk dir den heißesten Trend aus zweitausendfünfundzwanzig: Greenwashing heißt, mehr versprechen als tun. "
        "Greenhushing ist das genaue Gegenteil: Fünfundachtzig Prozent der Firmen halten an ESG fest, aber nur sechzehn Prozent reden noch laut darüber, um politischen Gegenwind zu vermeiden!"
    ),
    "cc-5": (
        "Deine eigenen Mitarbeiter sind deine glaubwürdigsten Markenbotschafter – aber wie erreichst du gleichzeitig den Gen-Z-Entwickler im Homeoffice und den Schichtarbeiter ohne Firmen-E-Mail? "
        "Mit der goldenen Regel aus Kapitel neun: Es gibt keine Universallösung! Du brauchst einen gezielten Mix aus digitalen und analogen Kanälen in alle Richtungen. "
        "Und genau hier dockt Kapitel zehn genial an: Kultur ist nämlich nicht nur Nationalität! "
        "Auch Generationen, Berufe und Abteilungen sind eigene Kulturen mit unterschiedlichen Erfahrungsfeldern. "
        "Überlappen die Kanäle nicht zwischen Culture A und Culture B, entsteht Noise – und deine Botschaft verpufft komplett."
    ),
    "ups-1": (
        "Das Unternehmensplanspiel ist deine allererste Prüfung im Januar – und die meisten Punkte gehen nicht an schwerer Theorie verloren, sondern an zwei simplen Denkfallen! "
        "Wenn die COPYFIX AG eine Maschine bar kauft, fließt zwar Geld aus der Kasse, aber es entsteht null Aufwand: Es ist ein reiner Aktivtausch, erst die Abschreibung mindert später den Gewinn. "
        "Umgekehrt ist Abschreibung Aufwand ohne Auszahlung! "
        "Zweite Falle: Der Periodenüberschuss steht niemals bei der Kasse auf der Aktivseite, sondern immer rechts auf der Passivseite im Eigenkapital. "
        "Und im TOPSIM-Spiel gilt für die Steuer immer glatt vierzig Prozent auf das Ergebnis vor Steuern."
    ),
    "ups-2": (
        "Gesamtkostenverfahren oder Umsatzkostenverfahren – welches bringt den höheren Gewinn? Fangfrage! Beide liefern auf den letzten Cent exakt dasselbe Betriebsergebnis! "
        "Sie schauen nur aus zwei Blickwinkeln auf denselben Kuchen: Das GKV zieht alle Kosten der Periode ab und korrigiert über die Bestandsveränderung. "
        "Wandern fertige Kopierer ins Lager, rechnest du im GKV Plus! "
        "Das UKV zieht dagegen direkt die Kosten der verkauften Geräte plus Forschung, Vertrieb und Verwaltung ab – deshalb darfst du im UKV die Bestandsveränderung niemals noch einmal extra abziehen, sonst zählst du doppelt!"
    ),
    "ups-3": (
        "Jetzt kommt die fieseste Rechenfalle im gesamten UPS-Modul – merk sie dir wie deinen eigenen Namen! "
        "Willst du die Herstellkosten pro Stück berechnen, teilst du immer durch die produzierte Menge, weil jedes gebaute Gerät Material und Fertigung gekostet hat. "
        "Willst du aber die Selbstkosten pro Stück berechnen, teilst du durch die abgesetzte Menge, weil Vertrieb und Verwaltung nur die verkauften Geräte tragen! "
        "Zweiter Dreh: Im GKV wird eine Bestandserhöhung addiert – beim Sprung von Herstellkosten zu Herstellkosten des Umsatzes wird sie dagegen abgezogen. "
        "Und fürs Lager rechnest du sauber den gewichteten Durchschnittssatz aus Anfangsbestand plus Zugang."
    ),
    "ups-4": (
        "Warum wirft man ein Produkt mit positivem Deckungsbeitrag eins trotzdem nicht sofort raus, wenn DB zwei negativ ist? "
        "Weil DB eins dir zeigt, ob jedes verkaufte Stück überhaupt Geld für die Fixkosten übrig lässt! "
        "Beim Großabnehmer im Planspiel merk dir den Sonderbonus: Er holt selbst ab, es fallen null Euro Transportkosten an! "
        "Die Treppe geht ohne künstliche Schlüsselung sauber runter: erst variable Kosten, dann Erzeugnisfixkosten, dann Werbung für DB drei, Entwicklung für DB vier – und die Summe aller DB fünf ist exakt dein Betriebsergebnis. "
        "Und bei einem Maschinen-Engpass zählt niemals der höchste absolute Stück-DB, sondern immer der relative DB pro Engpassminute!"
    ),
    "ups-5": (
        "Gewinn auf dem Papier zahlt keine Löhne – genau deshalb brauchst du die Cash-Flow-Rechnung! "
        "Bei der indirekten Methode startest du beim Periodenüberschuss und korrigierst alles, was kein echtes Geld bewegt hat: Abschreibungen und Pensionsrückstellungen werden addiert! "
        "Und jetzt die klassische Vorzeichenfalle beim Working Capital: Steigen deine Forderungen oder Vorräte, steckt dein Geld fest – also Minus im Cash-Flow! Sinken sie, fließt Geld rein – also Plus! "
        "Operativer Cash-Flow A plus Investitionen B ergibt den Free Cash-Flow – immer noch vor Krediten und Dividenden. Erst mit Finanzierung C bekommst du die echte Kassenänderung."
    ),
    "ups-6": (
        "Stell dir vor, fünf geniale kreative Köpfe gründen ein Planspiel-Team – und gehen trotzdem pleite, weil niemand die Tabellen sauber eintippt! "
        "Genau das erklärt Meredith Belbin mit neun Teamrollen in drei Gruppen: wissensorientiert mit Erfinder, Beobachter und Spezialist; "
        "handlungsorientiert mit Macher, Umsetzer und Perfektionist; und kommunikationsorientiert mit Koordinator, Teamarbeiter und Weichensteller. "
        "Das Geniale an Belbin: Jede Rolle hat völlig normale, zulässige Schwächen – niemand muss perfekt sein, solange das Team alle drei Bereiche abdeckt! "
        "Im Planspiel gewinnt am Ende die Kombi aus balanciertem Team, sauberer DB-Rechnung und dem Blick auf die Mindestkasse von hunderttausend Euro."
    ),
}

# Narration for our Flagship 50s HyperFrames Animated SimpleClub Chapter Video (WP IS-LM)
VIDEO_WP_ISLM_SCRIPT = (
    "Stell dir vor, die Wirtschaft steckt in der Krise und der Staat pumpt Milliarden rein. "
    "Klingt nach garantiertem Boom, oder? Falsch gedacht! "
    "Schau auf das IS-LM-Modell: Die IS-Kurve steht für den Gütermarkt und fällt – höhere Zinsen bremsen Investitionen. "
    "Die LM-Kurve steht für den Geldmarkt und steigt – mehr Einkommen treibt den Zins nach oben. "
    "Jetzt gibt der Staat mehr aus: IS wandert nach rechts, das BIP steigt! "
    "Aber gleichzeitig zieht der Zins an und verdrängt private Investitionen – das berühmte Crowding Out! "
    "Und jetzt Ruddies' Lieblingsfalle für die Klausur: die zwei Extremfälle. "
    "Liegt LM waagerecht in der Liquiditätsfalle, wird frisches Geld nur gehortet. "
    "Steht IS senkrecht in der Investitionsfalle, investiert niemand trotz niedriger Zinsen. "
    "In beiden Fallen ist die Wirkungskette durchbrochen: Geldpolitik verpufft komplett – nur der Staat wirkt voll! "
    "Merk dir für eins Komma null: Fiskal schiebt IS und hebt den Zins, Geld schiebt LM und senkt den Zins!"
)

async def synth_one(sem, text, out_path):
    async with sem:
        comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        await comm.save(str(out_path))

def get_duration(path):
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        capture_output=True, text=True
    )
    try:
        return round(float(res.stdout.strip()), 2)
    except Exception:
        return 30.0

async def main():
    sem = asyncio.Semaphore(6)
    tasks = []
    for lid, text in LESSON_SCRIPTS.items():
        tasks.append(synth_one(sem, text, OUT_DIR / f"{lid}.mp3"))
    tasks.append(synth_one(sem, VIDEO_WP_ISLM_SCRIPT, VID_AUDIO_DIR / "wp-islm-vo.mp3"))
    await asyncio.gather(*tasks)

    durations = {}
    for lid in LESSON_SCRIPTS:
        durations[lid] = get_duration(OUT_DIR / f"{lid}.mp3")
    (OUT_DIR / "durations.json").write_text(json.dumps(durations, indent=2))
    vid_dur = get_duration(VID_AUDIO_DIR / "wp-islm-vo.mp3")
    print(f"Generated {len(LESSON_SCRIPTS)} lively SimpleClub explainers + WP IS-LM video VO ({vid_dur}s)!")

if __name__ == "__main__":
    asyncio.run(main())
