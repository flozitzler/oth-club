#!/usr/bin/env python3
"""
Generates a specialized 2-host German study podcast for Flo's Cash-Flow quiz next week:
"07_SPECIAL_CashFlow_Quiz_Podcast.mp3"
Covers 100% of OTH Regensburg's 6 - Cash-Flow.pdf (11 slides, Höschl/Jaritz/Philipps)
+ TOPSIM COPYFIX AG Cash-Flow rules, Working Capital sign traps, Free CF vs. Δ Kasse,
5 Liquidity Levers (20 % RBW, Sozialplan, Überziehungskredit P1-P3), 3 Praxis-Nutzen
+ 6 Live-Quizfragen!
Also updates public/explainers/ups-5.mp3 to match the expanded 3-scene Cash-Flow-Spezial lesson.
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
EXPLAINER_DIR = ROOT / "public" / "explainers"
DESKTOP_PODCASTS = Path("/Users/flozitzmann/Desktop/Lernen jetzt/Podcasts (für die Fahrt)")
FFMPEG = shutil.which("ffmpeg") or "/Users/flozitzmann/.local/bin/ffmpeg"

VOICE_MAX = "de-DE-FlorianMultilingualNeural"
VOICE_LENA = "de-DE-TanjaNeural"

PODCAST = {
    "id": "ups-cashflow-special",
    "filename": "07_SPECIAL_CashFlow_Quiz_Podcast.mp3",
    "title": "QUIZ-SPEZIAL: Cash-Flow & Liquidität (UPS · nächste Woche)",
    "subtitle": "Alle 11 Prof-Folien (LU 6): § 297 HGB, Direkt vs. Indirekt, Vorzeichenfallen, Free CF & 5 Planspiel-Hebel",
    "subjectId": "ups",
    "color": "#0a84ff",
    "description": "Dein maßgeschneiderter Turbo-Podcast für das Cash-Flow-Quiz nächste Woche im Unternehmensplanspiel: Alle 11 Folien der OTH-Lernunterlage 6 (Höschl, Jaritz, Philipps), Einordnung externes RW (§ 297 Abs. 1 HGB), direkte vs. indirekte Methode, alle Vorzeichen-Fallen (AfA +, Zuschreibungen −, Vorräte/Forderungen), Free Cash-Flow vs. Δ Kasse, die 5 Liquiditätshebel im TOPSIM-Planspiel und 6 Live-Quizfragen!",
    "chapters": [
        {
            "title": "1. Einordnung & Sinn: Warum Gewinn nicht gleich Cash ist",
            "turns": [
                ("Max", "Hey Flo! Deckungsbeitrag-Quiz ist abgehakt – jetzt legen wir den kompletten Fokus auf nächste Woche: dein Cash-Flow-Quiz im Unternehmensplanspiel!"),
                ("Lena", "Wir gehen alle elf Folien der Lernunterlage sechs von Höschl, Jaritz und Philipps durch – plus die echten Vorzeichenfallen und sechs Live-Quizfragen am Ende, damit du nächste Woche blind abräumst."),
                ("Max", "Starten wir direkt mit der ersten klassischen Quiz-Frage von Folie eins: Wo gehört die Cash-Flow-Rechnung – auch Kapitalflussrechnung oder kurz KFR genannt – im betrieblichen Rechnungswesen hin?"),
                ("Lena", "Achtung Kontrast zur letzten Woche! Die Deckungsbeitragsrechnung war internes Rechnungswesen. Die Cash-Flow-Rechnung dagegen gehört ins EXTERNE Rechnungswesen als Teil des Jahresabschlusses!"),
                ("Max", "Und direkt der Paragraf dazu von Folie zwei: Für Konzerne ist die Kapitalflussrechnung Pflichtbestandteil des Jahresabschlusses nach Paragraf zweihundertsiebenundneunzig Absatz eins HGB!"),
                ("Lena", "Was genau misst der Cash-Flow eigentlich? Ganz einfach: den Überschuss der regelmäßigen betrieblichen Einnahmen über die regelmäßigen laufenden betrieblichen Ausgaben – also echten Mittelzufluss und Mittelabfluss."),
                ("Max", "Und warum schauen Investoren, Kreditgeber und Aktionäre so extrem genau darauf? Drei Stichwörter von Folie zwei: Ertrags- und Finanzkraft, Innenfinanzierungskraft – also wie viel Geld die Firma aus eigener Kraft erwirtschaftet – und das finanzielle Potenzial der wirtschaftlichen Tätigkeit!"),
            ]
        },
        {
            "title": "2. Direkte vs. Indirekte Methode (Folie 3–4)",
            "turns": [
                ("Lena", "Jetzt zu Folie drei: Warum reicht der normale Jahresüberschuss aus der GuV nicht aus? Weil im Gewinn viele Posten stecken, bei denen gar kein einziger Euro über das Bankkonto geflossen ist!"),
                ("Max", "Genau! Um den echten Cash-Flow zu berechnen, gibt es zwei Wege – die direkte und die indirekte Methode. Wichtig für Multiple-Choice-Fragen: Beide Methoden liefern exakt denselben Cash-Flow im engeren Sinne!"),
                ("Lena", "Wie funktioniert die direkte Methode? Du nimmst direkt nur die zahlungswirksamen Erträge minus die zahlungswirksamen Aufwendungen. Klingt logisch, braucht aber alle einzelnen Kontobewegungen."),
                ("Max", "Deshalb nutzt das TOPSIM-Planspiel – und fast jeder Jahresabschluss in der Praxis – die INDIREKTE Methode! Da startest du oben beim Jahresüberschuss beziehungsweise Periodenüberschuss und rechnest alle unbaren Posten wieder raus."),
                ("Lena", "Merk dir die goldene Formel von Folie drei im Schlaf: Jahresüberschuss minus nicht zahlungswirksame Erträge plus nicht zahlungswirksame Aufwendungen ergibt den Cash-Flow im engeren Sinne!"),
                ("Max", "Hier schnappt sofort Quiz-Falle Nummer eins zu: Abschreibungen! Viele denken reflexartig: Abschreibung sind Kosten, also minus. FALSCH! Abschreibungen haben den Gewinn vorher schon gemindert, aber es ist kein Cent aus der Kasse geflossen – also werden Abschreibungen mit PLUS wieder dazugerechnet!"),
                ("Lena", "Und das genaue Gegenstück auf Folie vier – extrem beliebt als Fangfrage: Zuschreibungen! Zuschreibungen sind ein nicht zahlungswirksamer Ertrag. Sie haben den Gewinn künstlich erhöht, ohne dass Geld kam – also werden Zuschreibungen mit MINUS abgezogen!"),
                ("Max", "Und was ist mit langfristigen Rückstellungen, zum Beispiel Pensionsrückstellungen? Bildest du eine neue Rückstellung, war das Aufwand ohne Auszahlung – also PLUS! Löst du eine Rückstellung auf oder zahlst sie aus, geht es mit MINUS raus!"),
            ]
        },
        {
            "title": "3. Working-Capital-Fallen, A/B/C, Free Cash-Flow & Δ Kasse",
            "turns": [
                ("Lena", "Jetzt kommt die Vorzeichen-Falle, über die die meisten stolpern: das Working Capital – also Fertigerzeugnisse im Lager und Forderungen aus Lieferungen und Leistungen!"),
                ("Max", "Denk einfach immer wie ein echtes Bankkonto, nicht wie ein Buchhalter! Fall eins: Deine Vorräte an Fertigerzeugnissen STEIGEN – du hast also Geräte produziert, Material und Löhne bezahlt, aber die Geräte stehen noch im Lager statt verkauft zu werden. Was passiert mit deinem Cash?"),
                ("Lena", "Cash fließt ab und ist im Lager gebunden! Darum gilt auf Folie vier: Bestandserhöhung Fertigerzeugnisse gleich MINUS! Bestandsminderung – also Lager abverkaufen und zu Geld machen – gleich PLUS!"),
                ("Max", "Genauso bei den Forderungen! Im COPYFIX-Planspiel zahlen Kunden zwanzig Prozent der Umsätze erst in der Folgeperiode. Wenn deine Forderungen STEIGEN, warten wir noch auf das Geld – also MINUS im Cash-Flow! Wenn Forderungen SINKEN, haben Kunden endlich überwiesen – also PLUS!"),
                ("Lena", "Fassen wir die drei großen Blöcke A, B und C im TOPSIM-Planspiel sauber zusammen: Block A ist der operative Cash-Flow aus laufender Geschäftstätigkeit. Der zeigt, wie viel Geld das Kerngeschäft selbst einspielt."),
                ("Max", "Block B ist der Cash-Flow aus Investitionstätigkeit: Einzahlungen aus Anlagenabgängen sind PLUS, Auszahlungen für neue Maschinen und Sachanlagen sind MINUS. Er zeigt, ob das Unternehmen seine Investitionen aus eigener Kraft stemmen kann."),
                ("Lena", "Und jetzt stopp vor Block C – denn genau hier sitzt der FREE CASH-FLOW von Folie fünf und sechs! Free Cash-Flow ist gleich operativer Cash-Flow A plus Investitions-Cash-Flow B – also Investitionen bereits abgezogen, aber VOR Dividenden und VOR Kredittilgungen!"),
                ("Max", "Warum ist der Free Cash-Flow laut Folie sechs so wichtig? Für das Unternehmen zeigt er, wie viel Geld für Dividenden oder Wertpapiere des Umlaufvermögens übrig bleibt. Und für Kreditgeber zeigt er, in welcher Höhe das Unternehmen Schulden tilgen kann!"),
                ("Lena", "Danach kommt Block C – der Cash-Flow aus Finanzierungstätigkeit: Kapitalerhöhungen und neue Kredite sind PLUS; Dividenden, Zinsauszahlungen und Kredittilgungen sind MINUS. Er zeigt, wie gut Kredite bedient und getilgt werden können."),
                ("Max", "Und erst die Summe A plus B plus C ergibt die Veränderung der liquiden Mittel – also Delta Kasse! Achtung Planspiel-Spezialregel von Folie sieben: Ist Delta Kasse positiv und du hast noch einen teuren Überziehungskredit, dann tilgt das System den Überziehungskredit in den Perioden eins bis drei automatisch, bis er auf null ist!"),
            ]
        },
        {
            "title": "4. Die 5 Liquiditätshebel im Planspiel & Praxis-Nutzen (Folie 9–10)",
            "turns": [
                ("Lena", "Auf Folie neun stehen fünf konkrete Hebel, wie du im TOPSIM-Planspiel deine Liquidität verbesserst – die werden im Quiz garantiert abgefragt!"),
                ("Max", "Hebel eins: Desinvestition! Du verkaufst überflüssiges Anlagevermögen – und jetzt die exakte Prozentzahl auswendig lernen: Im Planspiel bekommst du bei einer Desinvestition genau ZWANZIG Prozent vom Restbuchwert als Einzahlung!"),
                ("Lena", "Hebel zwei: Umsatzsteigerung durch mehr Absatz – mehr Umsatz bringt sofort mehr Einzahlungen in der laufenden Periode. Aber Achtung Warnung auf Folie neun: Immer die Fertigungskapazitäten im Blick behalten, sonst entstehen unnötige Fixkosten, die den Effekt wieder auffressen!"),
                ("Max", "Hebel drei: Kosten gezielt senken – also Staffelpreise beim Material nutzen und Fertigungspersonal exakt berechnen statt zu viel zu beschäftigen. Aber auch hier zwei Warnungen von Folie neun: Personalabbau kostet Sozialplan-Geld, und zu große Materialbestellungen treiben die Lagerhaltungskosten hoch!"),
                ("Lena", "Hebel vier: Zinsen senken! Wie? Teuren automatischen Überziehungskredit rechtzeitig auf günstigere lang- oder kurzfristige Kredite umschichten!"),
                ("Max", "Und Hebel fünf: Gezielt Darlehen aufnehmen – wenn der operative Cash-Flow für geplante Investitionen nicht reicht, lieber geplant einen Kredit aufnehmen, statt in die Mindestkasse von hunderttausend Euro und den Überziehungskredit zu rutschen!"),
                ("Lena", "Zum Abschluss noch Folie zehn – die drei großen Nutzen des Cash-Flows in der Praxis: Erstens Wettbewerbsfähigkeit – kann die Firma Investitionen aus eigener Kraft ohne Bank stemmen? Zweitens Barmittel – wie viel Cash ist da für Tilgung, Zinsen und Dividenden? Und drittens Insolvenzgefahr – ein über mehrere Jahre negativer Cash-Flow ist ein klares Warnsignal für drohende Zahlungsunfähigkeit!"),
            ]
        },
        {
            "title": "5. Live-Quiz-Warmup: 6 Fragen für nächste Woche",
            "turns": [
                ("Max", "Jetzt der Schnelltest für nächste Woche – sechs typische Cash-Flow-Quizfragen mit kurzer Denkpause!"),
                ("Lena", "Frage eins: Gehört die Cash-Flow-Rechnung ins interne oder externe Rechnungswesen – und welcher HGB-Paragraf macht sie für Konzerne zur Pflicht? Drei, zwei, eins..."),
                ("Max", "Ins EXTERNE Rechnungswesen! Und Pflicht für Konzerne ist sie nach Paragraf zweihundertsiebenundneunzig Absatz eins HGB."),
                ("Lena", "Frage zwei: Bei der indirekten Methode – werden Abschreibungen addiert oder abgezogen, und wie sieht es bei Zuschreibungen aus? Drei, zwei, eins..."),
                ("Max", "Abschreibungen sind unbarer Aufwand, also PLUS! Zuschreibungen sind unbarer Ertrag, also MINUS!"),
                ("Lena", "Frage drei: Deine Forderungen steigen um fünf Millionen, während deine Vorräte um zwei Millionen SINKEN. Wie wirkt beides auf den operativen Cash-Flow? Drei, zwei, eins..."),
                ("Max", "Forderungen steigen gleich MINUS fünf Millionen, weil Geld bei Kunden hängt; Vorräte sinken gleich PLUS zwei Millionen, weil Lager verkauft wurde – netto also minus drei Millionen!"),
                ("Lena", "Frage vier: Gehört die Dividendenzahlung schon in den Free Cash-Flow oder erst in den Finanzierungs-Cash-Flow C? Drei, zwei, eins..."),
                ("Max", "Erst in Block C! Der Free Cash-Flow ist A plus B – immer VOR Dividenden und VOR Kredittilgungen!"),
                ("Lena", "Frage fünf: Wie viel Prozent vom Restbuchwert bringt eine Desinvestition von Anlagen im TOPSIM-Planspiel an Einzahlung? Drei, zwei, eins..."),
                ("Max", "Exakt zwanzig Prozent vom Restbuchwert!"),
                ("Lena", "Und Frage sechs: Dein Delta Kasse ist positiv, du hast aber noch einen Überziehungskredit in Periode zwei. Was macht das TOPSIM-System? Drei, zwei, eins..."),
                ("Max", "In den Perioden eins bis drei führt das System den Überziehungskredit automatisch zurück, bis er vollständig getilgt ist!"),
                ("Lena", "Stark, Flo! Damit sitzen alle elf Folien zu Cash-Flow und Liquidität bombenfest. Mach jetzt noch die sieben Quiz-Drills in Lektion fünf der App – dann rockst du das Quiz nächste Woche locker!"),
            ]
        }
    ]
}

UPS5_EXPLAINER_TEXT = (
    "Willkommen zum Cash-Flow-Spezial für dein Quiz nächste Woche! "
    "Erstens die Einordnung: Anders als der Deckungsbeitrag gehört die Cash-Flow-Rechnung ins externe Rechnungswesen "
    "und ist für Konzerne nach Paragraf zweihundertsiebenundneunzig Absatz eins HGB Pflicht. "
    "Sie zeigt die Innenfinanzierungskraft aus eigener Kraft. "
    "Zweitens die Berechnung: Direkte und indirekte Methode liefern immer dasselbe Ergebnis. "
    "Im TOPSIM-Planspiel rechnen wir indirekt: Jahresüberschuss plus Abschreibungen, minus Zuschreibungen, "
    "plus Rückstellungsaufbau, minus steigende Vorräte und minus steigende Forderungen ergibt den operativen Cash-Flow A. "
    "Achtung Vorzeichen-Merksatz: Abschreibungen immer Plus, Zuschreibungen immer Minus, steigende Forderungen oder Vorräte immer Minus! "
    "Drittens die drei Stufen: Operativer Cash-Flow A plus Investitions-Cash-Flow B ergibt den Free Cash-Flow – immer vor Dividenden und Kredittilgungen! "
    "Erst A plus B plus Finanzierungs-Cash-Flow C ergibt die Veränderung der Kasse. "
    "In den Perioden eins bis drei tilgt das System einen Überziehungskredit bei positivem Cash-Flow automatisch. "
    "Und merk dir die fünf Planspiel-Hebel: Desinvestition bringt zwanzig Prozent vom Restbuchwert, "
    "Umsatz steigern mit Blick auf Kapazitäten, Kosten senken mit Staffelpreisen aber Vorsicht vor Sozialplan und Lagerkosten, "
    "Überziehungskredit umschichten und Darlehen für Investitionen nutzen. "
    "Jetzt direkt die sieben Quiz-Drills unten durchrechnen!"
)


def make_jingle(wav_path: Path, is_outro: bool = False):
    sr = 24000
    dur = 2.0 if is_outro else 2.6
    n = int(sr * dur)
    notes = [523.25, 659.25, 783.99, 1046.50] if not is_outro else [783.99, 659.25, 523.25]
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


async def synth_turn(sem: asyncio.Semaphore, voice: str, text: str, out_mp3: Path, rate="+6%", pitch="+0Hz"):
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
                await comm.save(str(out_mp3))
                if out_mp3.exists() and out_mp3.stat().st_size > 500:
                    return
            except Exception as e:
                if attempt == 2:
                    raise e
                await asyncio.sleep(1.5)


async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    EXPLAINER_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(8)

    # 1. Regenerate ups-5.mp3 lesson explainer with Florian voice (+8%, +6Hz)
    ups5_mp3 = EXPLAINER_DIR / "ups-5.mp3"
    await synth_turn(sem, "de-DE-FlorianMultilingualNeural", UPS5_EXPLAINER_TEXT, ups5_mp3, rate="+8%", pitch="+6Hz")
    print(f"[OK] Updated lesson explainer {ups5_mp3.name} ({get_duration(ups5_mp3):.1f}s)")

    # 2. Generate full 2-host Cash-Flow-Spezial podcast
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
                pitch = "+4Hz" if speaker == "Max" else "+0Hz"
                mp3_path = pod_dir / f"t_{idx:03d}.mp3"
                tasks.append(synth_turn(sem, voice, text, mp3_path, rate="+6%", pitch=pitch))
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

        if DESKTOP_PODCASTS.parent.exists():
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
        # Update old DB special subtitle so it's normal exam prep instead of "Morgen Quiz!"
        for p in existing:
            if p["id"] == "ups-db-special":
                p["title"] = "Klausur-Vertiefung: Deckungsbeitragsrechnung (UPS & VHB)"
                p["subtitle"] = "Prüfungsstoff Januar: Einstufig vs. Mehrstufig, DB I–V, Break-Even, PUG, Make-or-Buy & Engpass"
                p["color"] = "#06b6d4"
        updated = [entry] + existing
        meta_path.write_text(json.dumps(updated, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[OK] {PODCAST['filename']} ({total_dur/60:.1f} min, {len(chapters_meta)} chapters, {len(transcript)} turns)")


if __name__ == "__main__":
    asyncio.run(main())
