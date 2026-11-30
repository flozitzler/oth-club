#!/usr/bin/env python3
"""
Generates a specialized 2-host German study podcast for Flo's Deckungsbeitrag quiz tomorrow:
"06_SPECIAL_Deckungsbeitrag_Quiz_Podcast.mp3"
Covers 100% of OTH Regensburg's 5 - Deckungsbeitragsrechnung.pdf + VHB KLR/DB core concepts
(einstufig vs. mehrstufig, DB I-V allgemein & TOPSIM, Break-Even, Make-or-Buy, PUG, Engpass / relativer DB, + 5 Live-Quizfragen).
"""

import asyncio
import json
import math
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

VOICE_MAX = "de-DE-ChristophNeural"
VOICE_LENA = "de-DE-TanjaNeural"

PODCAST = {
    "id": "ups-db-special",
    "filename": "06_SPECIAL_Deckungsbeitrag_Quiz_Podcast.mp3",
    "title": "QUIZ-SPEZIAL: Deckungsbeitragsrechnung (UPS & VHB)",
    "subtitle": "Morgen Quiz-ready! Einstufig vs. Mehrstufig, DB I–V, Break-Even, PUG, Make-or-Buy & Engpass",
    "subjectId": "ups",
    "color": "#f43f5e",
    "description": "Dein maßgeschneiderter Turbo-Podcast fürs morgige Deckungsbeitrag-Quiz im Unternehmensplanspiel: Alle 12 Folien aus der OTH-Lernunterlage plus alle klassischen VHB-Konzepte (einstufig/mehrstufig, kurz- vs. langfristige Preisuntergrenze, Break-Even, Make-or-Buy, relativer DB bei Engpass) und 5 Live-Quizfragen zum Mitraten!",
    "chapters": [
        {
            "title": "1. Grundlagen: Was ist der Deckungsbeitrag eigentlich?",
            "turns": [
                ("Max", "Hey Flo! Kurze Spezialfolge genau für dein Deckungsbeitrag-Quiz morgen im Unternehmensplanspiel! Wir packen alles rein – sowohl deine zwölf OTH-Folien von Höschl und Jaritz als auch alle klassischen Konzepte aus den VHB-Kursen zur Kosten- und Leistungsrechnung."),
                ("Lena", "Fangen wir ganz sauber bei der Einordnung an, denn das ist oft schon Frage eins im Quiz: Wo gehört die Deckungsbeitragsrechnung hin? Ins interne Rechnungswesen! Sie richtet sich nach innen an die Unternehmensleitung, nicht an externe Aktionäre."),
                ("Max", "Und merk dir direkt die zwei Synonyme von Folie zwei: Deckungsbeitragsrechnung heißt auch Bruttogewinnrechnung oder Erfolgsrechnung. Sie ist ein Verfahren der Teilkostenrechnung, um das Betriebsergebnis über die Deckungsbeiträge der Produkte zu ermitteln."),
                ("Lena", "Warum heißt das Ding überhaupt Deckungsbeitrag? Weil der Betrag, der nach Abzug der variablen Kosten vom Erlös übrig bleibt, die Aufgabe hat, die Fixkosten zu decken!"),
                ("Max", "Exakt! Formel Nummer eins, im Schlaf aufsagen können: Stückdeckungsbeitrag kleines d b ist gleich Preis minus variable Stückkosten. Und Gesamtdeckungsbeitrag großes D B ist gleich Umsatzerlöse minus gesamte variable Kosten."),
                ("Lena", "Und was passiert, sobald alle Fixkosten gedeckt sind? Dann fließt jeder weitere Euro Deckungsbeitrag eins zu eins direkt in den Gewinn! Dieser Punkt, an dem der Deckungsbeitrag genau gleich den Fixkosten ist und der Gewinn genau null beträgt, ist der Break-Even-Point, also die Gewinnschwelle."),
                ("Max", "Und noch zwei super wichtige Regeln von Folie zwei: Erstens – das Produkt mit dem höchsten Deckungsbeitrag ist aus betriebswirtschaftlicher Sicht das profitabelste. Zweitens – hat ein Produkt einen negativen Deckungsbeitrag eins, dann deckt es nicht einmal seine variablen Kosten. Mit jedem verkauften Stück verliert die Firma direkt Geld!"),
                ("Lena", "Und drittens die wichtigste Mengen-Regel, auf Folie zehn sogar mit riesigem Ausrufezeichen markiert: Basis für den Deckungsbeitrag pro Stück ist immer der Deckungsbeitrag gesamt geteilt durch die ABGESETZTE Menge – niemals durch die produzierte Menge!"),
            ]
        },
        {
            "title": "2. Einstufig (Direct Costing) vs. Mehrstufige DB-Rechnung",
            "turns": [
                ("Max", "Kommen wir zu einem absoluten VHB-Lieblingsthema: der Unterschied zwischen einstufiger und mehrstufiger Deckungsbeitragsrechnung!"),
                ("Lena", "Bei der einstufigen Deckungsbeitragsrechnung – im Englischen Direct Costing – rechnest du für jedes Produkt einfach Erlös minus variable Kosten gleich Deckungsbeitrag. Dann zählst du alle Deckungsbeiträge zusammen und ziehst den gesamten Fixkostenblock in einem einzigen Rutsch ab. Fertig ist das Betriebsergebnis."),
                ("Max", "Klingt simpel, hat aber einen riesigen Haken: Der Fixkostenblock bleibt eine undurchsichtige Blackbox! Du siehst nicht, ob Produkt A eigentlich riesige eigene Maschinenkosten oder Werbung verursacht, die Produkt B mitbezahlen muss."),
                ("Lena", "Genau deshalb gibt es die mehrstufige Deckungsbeitragsrechnung – auch stufenweise Fixkostendeckungsrechnung genannt! Hier spalten wir den Fixkostenblock in Teilblöcke auf und rechnen sie verursachungsgerecht direkt den Bezugsgrößen zu – und ganz wichtig für Quiz-Fragen: OHNE willkürliche Schlüsselung!"),
                ("Max", "Merk dir die vier allgemeinen Fixkosten-Ebenen und die fünf Stufen von Folie vier: Erst Erlös minus variable Selbstkosten gleich DB eins."),
                ("Lena", "Zweite Stufe: Minus Erzeugnisfixkosten – also Fixkosten, die direkt nur für ein einzelnes Produkt anfallen, wie eine Spezialmaschine, Patente oder Produktwerbung – ergibt DB zwei."),
                ("Max", "Dritte Stufe: Minus Erzeugnisgruppenfixkosten – zum Beispiel Forschung oder Maschinenabschreibungen einer ganzen Produktgruppe – ergibt DB drei."),
                ("Lena", "Vierte Stufe: Minus Bereichsfixkosten – also Kosten einer Abteilung oder Kostenstelle, etwa Entwicklungskosten eines Bereichs – ergibt DB vier."),
                ("Max", "Und fünfte Stufe: Minus Unternehmensfixkosten – alles, was sich unten nicht direkt zuordnen ließ, wie Vorstandsgehälter oder allgemeine Verwaltung – ergibt DB fünf gleich Unternehmenserfolg beziehungsweise Betriebsergebnis!"),
            ]
        },
        {
            "title": "3. Die 5 Stufen im TOPSIM-Planspiel (COPYFIX AG)",
            "turns": [
                ("Lena", "Jetzt pass gut auf, denn im TOPSIM-Planspiel bei COPYFIX gibt es eine ganz konkrete Zuordnung für DB eins bis DB fünf, die im Quiz sehr gerne abgefragt wird!"),
                ("Max", "Im Planspiel wird der Deckungsbeitrag nach Kostenträgern – also zum Beispiel Copy Classic – und nach Vertriebskanälen aufgeschlüsselt: Markt eins, Großabnehmer, Ausschreibung und Markt zwei."),
                ("Lena", "Gehen wir die Treppe im Planspiel exakt von oben nach unten durch: Start sind die Umsatzerlöse. Davon ziehen wir drei variable Blöcke ab: variable Materialkosten – das sind die Einzelkosten Einkauf –, variable Fertigungskosten – das sind die Einzelkosten Fertigung – und Transportkosten. Ergebnis: DB eins!"),
                ("Max", "Achtung Klassiker-Falle beim Transport! In Markt eins und Markt zwei fallen Transportkosten pro Gerät an – beim Großabnehmer sind die Transportkosten aber NULL Euro, weil der Großabnehmer die Distribution selbst bezahlt!"),
                ("Lena", "Und noch ein Detail von Folie sechs mit kleinem Sternchen: Bei Kopierern muss der bewertete Lagerbestand berücksichtigt werden! Wenn du also Geräte aus dem Lager der Vorperiode verkaufst, stecken deren historische variable Kosten im DB eins – darum weicht der Wert leicht von den reinen Produktionskosten der aktuellen Periode ab."),
                ("Max", "Weiter geht's die Treppe runter! Von DB eins ziehen wir fixe Materialkosten – also Gemeinkosten Einkauf – und fixe Fertigungskosten – Gemeinkosten Fertigung – ab. Das ergibt DB zwei!"),
                ("Lena", "Von DB zwei ziehen wir die Werbungskosten ab – also Werbung, Relaunch und Vertriebssonderkosten. Wichtig: Auch Werbung ist beim Großabnehmer null! Ergebnis: DB drei."),
                ("Max", "Von DB drei ziehen wir die Entwicklungskosten ab – das sind Einzelkosten Forschung und Entwicklung für Ökologie und Wertanalyse. Ergebnis: DB vier!"),
                ("Lena", "Und ganz unten ziehen wir die drei großen Gemeinkostenblöcke ab: Forschungskosten, Vertriebskosten und Verwaltungskosten. Das ergibt DB fünf!"),
                ("Max", "Und jetzt der fette Merksatz von Folie neun: Die Summe des Deckungsbeitrags fünf ALLER Produkte ergibt exakt das Betriebsergebnis in der Gewinn- und Verlustrechnung! Nicht der DB fünf eines einzelnen Produkts, sondern die Summe aller Produkte!"),
                ("Lena", "Eselsbrücke für die Reihenfolge im Planspiel, falls im Quiz gefragt wird, was vor DB drei oder DB vier steht: Erst Material und Fertigung fix für DB zwei, dann Werbung für DB drei – W wie drei Spitzen im W –, dann Entwicklung für DB vier!"),
            ]
        },
        {
            "title": "4. VHB-Kernwissen: Entscheidungen, Break-Even, PUG & Engpass",
            "turns": [
                ("Max", "Jetzt zu Folie elf und dem absoluten Kern der VHB-Kurse: Wofür nutzen Manager die Deckungsbeitragsrechnung in der Praxis? Drei große Entscheidungsfelder!"),
                ("Lena", "Entscheidungsfeld eins: Angebotskalkulation, Preisuntergrenze und Zusatzaufträge! Stell dir vor, ein Großabnehmer fragt kurzfristig nach einem Sonderpreis, und du hast noch freie Kapazität auf deinen Maschinen."),
                ("Max", "Wie tief darfst du mit dem Preis maximal gehen? Kurzfristig liegt die absolute Preisuntergrenze genau bei den variablen Stückkosten – also da, wo DB eins gleich null ist! Jeder Cent darüber bringt positiven Deckungsbeitrag und verbessert deinen Gewinn, weil die Fixkosten sowieso schon da sind."),
                ("Lena", "Langfristig reicht das natürlich nicht: Die langfristige Preisuntergrenze entspricht den vollen Selbstkosten – also variable plus fixe Stückkosten –, denn auf Dauer muss jedes Unternehmen alle Fixkosten decken."),
                ("Max", "Direkt damit verwandt ist die Break-Even-Formel aus dem VHB-Kurs: Break-Even-Menge ist gleich Fixkosten geteilt durch Stückdeckungsbeitrag! Beispiel: Du hast hunderttausend Euro Fixkosten und zweitausend Euro DB eins pro Kopierer. Hunderttausend durch zweitausend gleich fünfzig Stück – ab dem einundfünfzigsten Gerät machst du Gewinn!"),
                ("Lena", "Und falls im Quiz nach dem Sicherheitsabstand gefragt wird: Ist-Absatzmenge minus Break-Even-Menge, das Ganze geteilt durch die Ist-Absatzmenge! Das zeigt dir in Prozent, wie stark dein Absatz einbrechen dürfte, bevor du in die Verlustzone rutschst."),
                ("Max", "Entscheidungsfeld zwei: Make or Buy – also Eigenfertigung oder Fremdbezug! Solange du freie Kapazität hast, vergleichst du einfach den Einkaufspreis des Lieferanten mit deinen variablen Stückkosten der Eigenfertigung – plus eventuell direkt abbaubare Fixkosten. Ist der Lieferant billiger als deine variablen Kosten, kaufst du zu. Bist du selbst günstiger, produzierst du selbst!"),
                ("Lena", "Und jetzt Entscheidungsfeld drei – DER absolute Liebling in jedem VHB-Quiz: Das optimale Produktionsprogramm! Hier musst du sofort zwei Fälle unterscheiden: OHNE Engpass gegen MIT Engpass!"),
                ("Max", "Fall A, ohne Engpass – also genug Maschinen- und Personalkapazität für alles: Du nimmst einfach ALLE Produkte mit positivem Stückdeckungsbeitrag ins Programm auf!"),
                ("Lena", "Fall B, mit EINEM Engpass – zum Beispiel knappe Maschinenstunden oder knappe Einsatzstoffe! Achtung, riesige Quiz-Falle: Darfst du jetzt einfach das Produkt mit dem höchsten Stückdeckungsbeitrag zuerst produzieren?"),
                ("Max", "NEIN! Wenn eine Maschine der Engpass ist, zählt nicht der absolute Stück-DB, sondern der RELATIVE Deckungsbeitrag – also Stückdeckungsbeitrag geteilt durch Engpassbeanspruchung pro Stück, zum Beispiel Euro pro Maschinenminute!"),
                ("Lena", "Beispiel zum sofort Verstehen: Produkt A bringt hundert Euro DB, braucht aber zehn Minuten auf der Engpassmaschine – macht zehn Euro pro Minute. Produkt B bringt nur sechzig Euro DB, braucht aber nur drei Minuten – macht zwanzig Euro pro Minute! Also produzierst du erst Produkt B bis zur maximalen Nachfrage, und erst mit der restlichen Zeit Produkt A!"),
                ("Max", "Und dasselbe Prinzip gilt bei einem Zusatzauftrag im Engpass: Wenn du für den Großabnehmer ein normales Produkt verdrängen musst, addierst du zu den variablen Stückkosten noch die Opportunitätskosten – also den entgangenen Deckungsbeitrag des verdrängten Produkts!"),
                ("Lena", "Letzter Entscheidungs-Check: Wann streichst du ein Produkt mit positivem DB eins, aber negativem DB zwei? Nur dann, wenn die Erzeugnisfixkosten beim Streichen auch wirklich abbaubar sind! Bleiben die Fixkosten trotzdem sitzen, würde dein Gewinn beim Streichen sogar sinken, weil dir der positive DB eins verloren geht."),
            ]
        },
        {
            "title": "5. Mini-Quiz-Warmup: 5 Fragen für morgen (mit 3-Sekunden-Pause)",
            "turns": [
                ("Max", "Zum Abschluss testen wir dich direkt mit fünf echten Quiz-Fragen! Kurze Pause nach jeder Frage zum Mitdenken."),
                ("Lena", "Frage eins: Ein Produkt hat einen Preis von dreitausend Euro und variable Stückkosten von tausend Euro. Die Fixkosten betragen vier Millionen Euro. Wie hoch ist die Break-Even-Menge? Drei, zwei, eins..."),
                ("Max", "Zweitausend Stück! Denn Stück-DB ist dreitausend minus tausend gleich zweitausend Euro, und vier Millionen geteilt durch zweitausend gleich zweitausend Stück."),
                ("Lena", "Frage zwei: Durch welche Menge teilst du im Planspiel den Gesamt-DB, um den DB pro Stück zu berechnen – produzierte oder abgesetzte Menge? Drei, zwei, eins..."),
                ("Max", "Immer durch die ABGESETZTE Menge!"),
                ("Lena", "Frage drei: Welche Kosten ziehst du im Planspiel von DB zwei ab, um auf DB drei zu kommen? Drei, zwei, eins..."),
                ("Max", "Werbungskosten – also Werbung, Relaunch und Vertriebssonderkosten! Und Entwicklungskosten kommen erst danach für DB vier."),
                ("Lena", "Frage vier: Deine Fertigungsanlage ist komplett ausgelastet. Nach welcher Kennzahl legst du die Produktionsreihenfolge fest? Drei, zwei, eins..."),
                ("Max", "Nach dem RELATIVEN Deckungsbeitrag – also Stück-DB geteilt durch Engpasszeit pro Stück!"),
                ("Lena", "Und Frage fünf: Ein Großabnehmer bietet dir zweitausend Euro pro Kopierer an. Deine variablen Stückkosten ohne Transport liegen bei tausendfünfhundert Euro, deine vollen Selbstkosten bei zweitausendfünfhundert Euro, und du hast freie Kapazität. Nimmst du an? Drei, zwei, eins..."),
                ("Max", "Ja, kurzfristig annehmen! Weil zweitausend Euro über der kurzfristigen Preisuntergrenze von tausendfünfhundert Euro liegen – jedes Stück bringt fünfhundert Euro positiven DB eins zur Fixkostendeckung, und Transport zahlt der Großabnehmer selbst!"),
                ("Lena", "Stark, Flo! Damit hast du hundert Prozent vom OTH-Skript und vom VHB-Wissen für dein Quiz morgen drauf. Viel Erfolg morgen – das wird ein Spaziergang!"),
            ]
        }
    ]
}


def make_jingle(wav_path: Path, is_outro: bool = False):
    sr = 24000
    dur = 2.0 if is_outro else 2.6
    n = int(sr * dur)
    notes = [587.33, 739.99, 880.0, 1174.66] if not is_outro else [880.0, 739.99, 587.33]
    step = 0.2
    samples = [0.0] * n
    for idx, freq in enumerate(notes):
        start = int(idx * step * sr)
        for i in range(start, n):
            t = (i - start) / sr
            env = math.exp(-t * 2.5) * min(1.0, t / 0.015)
            val = (0.55 * math.sin(2 * math.pi * freq * t)
                   + 0.25 * math.sin(2 * math.pi * (freq * 0.5) * t)
                   + 0.12 * math.sin(2 * math.pi * (freq * 2.0) * t)) * env
            samples[i] += val * 0.22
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
    res = subprocess.run([FFMPEG, "-i", str(path)], capture_output=True, text=True)
    for line in res.stderr.splitlines():
        if "Duration:" in line:
            t = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = t.split(":")
            return int(h) * 3600 + int(m) * 60 + float(s)
    return 0.0


async def synth_turn(sem: asyncio.Semaphore, voice: str, text: str, out_mp3: Path):
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=text, voice=voice, rate="+5%")
                await comm.save(str(out_mp3))
                if out_mp3.exists() and out_mp3.stat().st_size > 500:
                    return
            except Exception as e:
                if attempt == 2:
                    raise e
                await asyncio.sleep(1.5)


async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(8)

    with tempfile.TemporaryDirectory() as tmp:
        pod_dir = Path(tmp)
        intro_wav = pod_dir / "intro.wav"
        outro_wav = pod_dir / "outro.wav"
        pause_turn = pod_dir / "pause_turn.wav"
        pause_chap = pod_dir / "pause_chap.wav"

        make_jingle(intro_wav, is_outro=False)
        make_jingle(outro_wav, is_outro=True)
        for p_path, dur in [(pause_turn, 0.28), (pause_chap, 0.85)]:
            with wave.open(str(p_path), "w") as wf:
                wf.setnchannels(1)
                wf.setsampwidth(2)
                wf.setframerate(24000)
                wf.writeframes(b"\x00\x00" * int(24000 * dur))

        tasks = []
        turn_files = []
        idx = 0
        for ch in PODCAST["chapters"]:
            ch_files = []
            for speaker, text in ch["turns"]:
                voice = VOICE_MAX if speaker == "Max" else VOICE_LENA
                mp3_path = pod_dir / f"t_{idx:03d}.mp3"
                tasks.append(synth_turn(sem, voice, text, mp3_path))
                ch_files.append((speaker, text, mp3_path))
                idx += 1
            turn_files.append((ch["title"], ch_files))

        await asyncio.gather(*tasks)

        concat_lines = [f"file '{intro_wav}'"]
        cursor = get_duration(intro_wav)
        chapters_meta = []
        transcript = []

        for c_idx, (ch_title, ch_files) in enumerate(turn_files):
            if c_idx > 0:
                concat_lines.append(f"file '{pause_chap}'")
                cursor += 0.85
            chapters_meta.append({"title": ch_title, "startSec": round(cursor, 1)})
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
                    concat_lines.append(f"file '{pause_turn}'")
                    cursor += 0.28

        concat_lines.append(f"file '{pause_chap}'")
        concat_lines.append(f"file '{outro_wav}'")

        list_file = pod_dir / "concat.txt"
        list_file.write_text("\n".join(concat_lines), encoding="utf-8")

        out_mp3 = OUT_DIR / PODCAST["filename"]
        subprocess.run(
            [
                FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", str(list_file),
                "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                "-codec:a", "libmp3lame", "-b:a", "128k",
                str(out_mp3)
            ],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
        )

        DESKTOP_PODCASTS.mkdir(parents=True, exist_ok=True)
        shutil.copy2(out_mp3, DESKTOP_PODCASTS / PODCAST["filename"])

        total_dur = get_duration(out_mp3)
        entry = {
            "id": PODCAST["id"],
            "subjectId": PODCAST["subjectId"],
            "filename": PODCAST["filename"],
            "url": f"/podcasts/{PODCAST['filename']}",
            "title": PODCAST["title"],
            "subtitle": PODCAST["subtitle"],
            "description": PODCAST["description"],
            "color": PODCAST["color"],
            "durationSec": round(total_dur, 1),
            "chapters": chapters_meta,
            "transcript": transcript,
        }

        meta_path = OUT_DIR / "podcasts_meta.json"
        existing = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.exists() else []
        existing = [p for p in existing if p["id"] != entry["id"]]
        # Put the special quiz episode first so Flo sees it immediately!
        updated = [entry] + existing
        meta_path.write_text(json.dumps(updated, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[OK] {PODCAST['filename']} ({total_dur/60:.1f} min, {len(chapters_meta)} chapters, {len(transcript)} turns)")


if __name__ == "__main__":
    asyncio.run(main())
