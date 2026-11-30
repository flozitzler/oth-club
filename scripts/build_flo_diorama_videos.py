#!/usr/bin/env python3
"""Build & render all 5 OTH Club Chapter Reels (1080x1920) in Flo's exact
Clawd-Welt / aibyflo Paper-Diorama style using his fonts, Blue-Drop mascot,
paper textures, tilted karaoke captions, bgm, SFX, and FlorianMultilingualNeural (+8%, +6Hz).
Also upgrades all 31 lesson explainers to FlorianMultilingualNeural (+8%, +6Hz).
"""
import asyncio
import json
import math
import shutil
import subprocess
from pathlib import Path
import edge_tts

ROOT = Path("/Users/flozitzmann/.gemini/antigravity/scratch/oth-lernapp")
REF_ASSETS = Path("/Users/flozitzmann/videos/clawd-ki/flo-ep01-halluzination/assets")
VID_ROOT = ROOT / "videos/diorama"
OUT_VIDS = ROOT / "public/videos"
OUT_EXPL = ROOT / "public/explainers"
OUT_VIDS.mkdir(parents=True, exist_ok=True)
VID_ROOT.mkdir(parents=True, exist_ok=True)

VOICE = "de-DE-FlorianMultilingualNeural"
RATE = "+8%"
PITCH = "+6Hz"

EPISODES = [
    {
        "id": "wp",
        "series": "OTH CLUB · WP ERKLÄRT #1",
        "brand": "#1D56E8",
        "brand_d": "#123BB0",
        "q_from": "ZEITUNGSKOMMENTAR",
        "q_top": "Der Staat pumpt Milliarden in die Krise – sicherer Boom?",
        "q_ans": "Klingt logisch. Aber der Zins zieht mit nach oben.",
        "stamp": "✗ NUR TEILWEISE!",
        "stamp_bg": "#D94436",
        "diag_title": "IS-LM: Der Zins bremst",
        "diag_type": "wp_islm",
        "trap_kicker": "KLAUSUR-FALLE BEI RUDDIES",
        "trap_main": "Liquiditäts- & Investitionsfalle",
        "trap_badge": "Geldpolitik = 0 % Wirkung",
        "punch_label": "DAS NENNT MAN",
        "punch_word": "Crowding Out.",
        "tip_title": "WP-Klausur?",
        "tip_line": "Immer 5-Schritt-Schema + Grafik prüfen",
        "lines": [
            {"id": "h1", "text": "Der Staat pumpt Milliarden in die Krise.", "emph": "Milliarden", "gap": 0.18},
            {"id": "h2", "text": "Klingt nach garantiertem Boom. Oder?", "emph": "garantiertem", "gap": 0.35},
            {"id": "h3", "text": "Falsch gedacht. Ich zeig dir warum.", "emph": "Falsch", "gap": 0.35},
            {"id": "d1", "text": "Im IS-LM-Modell schiebt der Staat die IS-Kurve nach rechts.", "emph": "IS-Kurve", "gap": 0.25},
            {"id": "d2", "text": "Das Einkommen steigt – aber der Zins steigt mit.", "emph": "Zins", "gap": 0.30},
            {"id": "d3", "text": "Höhere Zinsen verdrängen private Investitionen.", "emph": "verdrängen", "gap": 0.35},
            {"id": "t1", "text": "Und jetzt Ruddies' Lieblingsfalle für die Klausur:", "emph": "Lieblingsfalle", "gap": 0.22},
            {"id": "t2", "text": "In der Liquiditäts- oder Investitionsfalle verpufft Geldpolitik komplett.", "emph": "komplett.", "gap": 0.38},
            {"id": "p1", "text": "Den Zins-Bremseffekt nennt man: Crowding Out.", "emph": "Crowding", "gap": 0.45},
            {"id": "tip", "text": "Mein Tipp: Fiskal hebt den Zins, Geld senkt den Zins.", "emph": "senkt", "gap": 0.35},
            {"id": "out", "text": "Zeichne es jetzt direkt im WP Zeichen-Trainer nach.", "emph": "Zeichen-Trainer", "gap": 0.8},
        ],
    },
    {
        "id": "iuf",
        "series": "OTH CLUB · IUF ERKLÄRT #2",
        "brand": "#2B4EE6",
        "brand_d": "#1A35B3",
        "q_from": "FALLSTUDIE BAYER AG",
        "q_top": "Bayer streicht 50 % der Chefs und startet 90-Tage-Zyklen.",
        "q_ans": "Reicht eine neue Struktur für den Turnaround?",
        "stamp": "✗ NUR MIT KULTUR!",
        "stamp_bg": "#D94436",
        "diag_title": "Bleicher 3×3 & Fiedler",
        "diag_type": "iuf_bleicher",
        "trap_kicker": "LEFFERS-FALLE (2 PUNKTE!)",
        "trap_main": "90-Tage-Zyklen = Operativ!",
        "trap_badge": "NICHT strategisch",
        "punch_label": "AB 150 MENSCHEN",
        "punch_word": "Fiktionen.",
        "tip_title": "IUF-Klausur?",
        "tip_line": "Modell + „weil…“ + Bayer + Grenze",
        "lines": [
            {"id": "h1", "text": "Bayer streicht einfach die Hälfte aller Chefs.", "emph": "Hälfte", "gap": 0.18},
            {"id": "h2", "text": "Problem gelöst? Auf keinen Fall.", "emph": "keinen", "gap": 0.35},
            {"id": "h3", "text": "In der IUF-Klausur zählt genau das Zusammenspiel.", "emph": "Zusammenspiel.", "gap": 0.32},
            {"id": "d1", "text": "Bei Bleicher heißt die Regel L, E, E: Legitimität, Effektivität, Effizienz.", "emph": "Effizienz.", "gap": 0.28},
            {"id": "d2", "text": "Ebenen halbieren ist strategisch – aber Neunzig-Tage-Zyklen sind operativ!", "emph": "operativ!", "gap": 0.32},
            {"id": "d3", "text": "Und bei Fiedler sitzt ein neues KI-Team exakt in Oktant vier.", "emph": "Oktant", "gap": 0.35},
            {"id": "t1", "text": "Bei Professor Wörz gilt die magische Zahl hundertfünfzig:", "emph": "hundertfünfzig:", "gap": 0.22},
            {"id": "t2", "text": "Bis hundertfünfzig reicht Sprache nach Dunbar – darüber braucht es Kultur.", "emph": "Kultur.", "gap": 0.38},
            {"id": "p1", "text": "Harari nennt das: gemeinsame Fiktionen.", "emph": "Fiktionen.", "gap": 0.45},
            {"id": "tip", "text": "Mein Tipp: Bei Leffers immer Weil plus Bayer plus Grenze schreiben.", "emph": "Bayer", "gap": 0.35},
            {"id": "out", "text": "Und bei Wörz merk dir: Es gibt kein One-fits-all.", "emph": "One-fits-all.", "gap": 0.8},
        ],
    },
    {
        "id": "prm",
        "series": "OTH CLUB · PRM ERKLÄRT #3",
        "brand": "#0F8A6C",
        "brand_d": "#0A614B",
        "q_from": "MOCK EXAM #1 · FRAGE 4",
        "q_top": "Tägliche Standups & Sprints = automatisch agil?",
        "q_ans": "Alle haben Angst vor Fehlern – das Team blockiert.",
        "stamp": "✗ NUR BLÄTTER!",
        "stamp_bg": "#D94436",
        "diag_title": "ADKAR Barrier Point",
        "diag_type": "prm_adkar",
        "trap_kicker": "EARNED VALUE GOLDREGEL",
        "trap_main": "EV steht IMMER vorne!",
        "trap_badge": "CV = EV−AC · SV = EV−PV",
        "punch_label": "MERK DIR DAS",
        "punch_word": "Earned Value.",
        "tip_title": "PRM Open-Book?",
        "tip_line": "Scrum auswendig + NPV startet bei t₀",
        "lines": [
            {"id": "h1", "text": "Eine Firma macht jeden Morgen Daily Standups.", "emph": "Standups.", "gap": 0.18},
            {"id": "h2", "text": "Aber alle haben Angst vor Fehlern. Ist sie agil?", "emph": "agil?", "gap": 0.35},
            {"id": "h3", "text": "Nein! Im Agile Tree sind Sprints nur die Blätter oben.", "emph": "Blätter", "gap": 0.32},
            {"id": "d1", "text": "Für Scrum auswendig: Nur der Product Owner bricht Sprints ab.", "emph": "Product", "gap": 0.25},
            {"id": "d2", "text": "Und bei ADKAR startest du immer beim allerersten Wert drei oder kleiner.", "emph": "allerersten", "gap": 0.32},
            {"id": "d3", "text": "Nie beim niedrigsten Balken – sonst verpufft jedes Training.", "emph": "Training.", "gap": 0.35},
            {"id": "t1", "text": "Bei den Rechenaufgaben rettet dir eine Regel alle Punkte:", "emph": "Regel", "gap": 0.22},
            {"id": "t2", "text": "EV steht immer vorne – und bei NPV ist das Investitionsjahr t null.", "emph": "vorne", "gap": 0.38},
            {"id": "p1", "text": "Die Königskennzahl heißt: Earned Value.", "emph": "Value.", "gap": 0.45},
            {"id": "tip", "text": "Mein Tipp: Bei True-False sind Wörter wie always oder only fast immer falsch.", "emph": "falsch.", "gap": 0.35},
            {"id": "out", "text": "Trainiere jetzt direkt die Open-Book-Suche in der Altklausur.", "emph": "Altklausur.", "gap": 0.8},
        ],
    },
    {
        "id": "cc",
        "series": "OTH CLUB · CC ERKLÄRT #4",
        "brand": "#D93860",
        "brand_d": "#A62344",
        "q_from": "PR-MYTHOS IM SKRIPT",
        "q_top": "Kann eine Firma ihr Image & ihre Reputation steuern?",
        "q_ans": "Im Crowd-Casting der neuen Medien unmöglich.",
        "stamp": "✗ NUR BEEINFLUSSBAR!",
        "stamp_bg": "#D94436",
        "diag_title": "Salience: Dependent → Definitive",
        "diag_type": "cc_salience",
        "trap_kicker": "FAKE NEWS TRENNLINIE",
        "trap_main": "Misinfo ≠ Disinfo",
        "trap_badge": "Unterschied = ABSICHT!",
        "punch_label": "HBR TREND 2025",
        "punch_word": "Greenhushing.",
        "tip_title": "CC-Klausur (EN)?",
        "tip_line": "Exam Sentences + Kapitel verknüpfen",
        "lines": [
            {"id": "h1", "text": "Kann ein Konzern sein Image einfach per PR steuern?", "emph": "steuern?", "gap": 0.18},
            {"id": "h2", "text": "Niemals. Du kannst es nur beeinflussen.", "emph": "beeinflussen.", "gap": 0.35},
            {"id": "h3", "text": "Identity sendest du. Image ist sofort. Reputation wächst über Zeit.", "emph": "Reputation", "gap": 0.32},
            {"id": "d1", "text": "Im Salience Model haben Anwohner ohne Macht nur zwei Kreise.", "emph": "Anwohner", "gap": 0.25},
            {"id": "d2", "text": "Holen sie die Presse dazu, werden sie sofort Definitive Stakeholders!", "emph": "Definitive", "gap": 0.32},
            {"id": "d3", "text": "Und bei echter Schuld hilft kein Leugnen – nur Verantwortung und Korrektur.", "emph": "Verantwortung", "gap": 0.35},
            {"id": "t1", "text": "Bei Falschmeldungen trennt genau ein einziges Wort:", "emph": "einziges", "gap": 0.22},
            {"id": "t2", "text": "Misinformation ist unabsichtlich – Disinformation ist voll absichtlich gesteuert.", "emph": "absichtlich", "gap": 0.38},
            {"id": "p1", "text": "Und wenn Firmen still Nachhaltigkeit machen, heißt das: Greenhushing.", "emph": "Greenhushing.", "gap": 0.45},
            {"id": "tip", "text": "Mein Tipp: Fünfundachtzig Prozent machen ESG, nur sechzehn Prozent sagen es.", "emph": "sechzehn", "gap": 0.35},
            {"id": "out", "text": "Lerne die englischen Exam Sentences jetzt direkt im Swipe-Modus.", "emph": "Swipe-Modus.", "gap": 0.8},
        ],
    },
    {
        "id": "ups",
        "series": "OTH CLUB · UPS ERKLÄRT #5",
        "brand": "#0B84A5",
        "brand_d": "#075F78",
        "q_from": "COPYFIX AG · PRÜFUNG",
        "q_top": "Du kaufst eine Maschine bar – sinkt sofort dein Gewinn?",
        "q_ans": "Kasse minus, Anlage plus. Das Eigenkapital bleibt gleich!",
        "stamp": "✓ AKTIVTAUSCH!",
        "stamp_bg": "#15803D",
        "diag_title": "DB I → DB V Wasserfall",
        "diag_type": "ups_db",
        "trap_kicker": "FIESESTE MENGEN-FALLE",
        "trap_main": "HK ÷ produziert · DB ÷ abgesetzt",
        "trap_badge": "Großabnehmer = 0 € Transport!",
        "punch_label": "CASH-FLOW-REGEL",
        "punch_word": "AfA ist Plus.",
        "tip_title": "1. Prüfung im Jan.?",
        "tip_line": "Alle 5 Rechenblöcke blind durchrechnen",
        "lines": [
            {"id": "h1", "text": "Die COPYFIX AG kauft eine neue Maschine bar.", "emph": "Maschine", "gap": 0.18},
            {"id": "h2", "text": "Sinkt dadurch sofort der Gewinn in der GuV?", "emph": "Gewinn", "gap": 0.35},
            {"id": "h3", "text": "Nein! Auszahlung ja, Aufwand nein – ein reiner Aktivtausch.", "emph": "Aktivtausch.", "gap": 0.32},
            {"id": "d1", "text": "GKV und UKV liefern auf den Cent genau dasselbe Betriebsergebnis.", "emph": "dasselbe", "gap": 0.25},
            {"id": "d2", "text": "In der Deckungsbeitragsrechnung fällst du von DB eins bis DB fünf.", "emph": "DB", "gap": 0.30},
            {"id": "d3", "text": "Und beim Großabnehmer fallen null Euro Transportkosten an!", "emph": "Transportkosten", "gap": 0.35},
            {"id": "t1", "text": "Jetzt die fieseste Mengen-Falle in der ganzen Klausur:", "emph": "Mengen-Falle", "gap": 0.22},
            {"id": "t2", "text": "Herstellkosten durch produziert – Selbstkosten und DB immer durch abgesetzt!", "emph": "abgesetzt!", "gap": 0.38},
            {"id": "p1", "text": "Und im indirekten Cash-Flow gilt: Abschreibung ist Plus.", "emph": "Plus.", "gap": 0.45},
            {"id": "tip", "text": "Mein Tipp: Steigen Vorräte oder Forderungen, ziehst du sie im Cash-Flow ab.", "emph": "ab.", "gap": 0.35},
            {"id": "out", "text": "Rechne alle fünf Blöcke jetzt direkt im Altklausur-Simulator durch.", "emph": "Altklausur-Simulator", "gap": 0.8},
        ],
    },
]

def diag_svg(diag_type, brand):
    if diag_type == "wp_islm":
        return f"""
        <svg viewBox="0 0 760 410" width="100%" height="360">
          <line x1="90" y1="350" x2="90" y2="36" stroke="#141413" stroke-width="5" stroke-linecap="round"/>
          <line x1="90" y1="350" x2="690" y2="350" stroke="#141413" stroke-width="5" stroke-linecap="round"/>
          <text x="110" y="54" fill="#141413" font-size="26" font-weight="800">Zins i</text>
          <text x="688" y="390" fill="#141413" font-size="26" font-weight="800" text-anchor="end">BIP Y</text>
          <line x1="160" y1="75" x2="500" y2="320" stroke="#94a3b8" stroke-width="7" stroke-dasharray="10 8" stroke-linecap="round"/>
          <text x="510" y="326" fill="#5E5D59" font-size="26" font-weight="800">IS₀</text>
          <line id="diag-shift" x1="270" y1="75" x2="610" y2="320" stroke="{brand}" stroke-width="9" stroke-linecap="round"/>
          <text x="622" y="326" fill="{brand}" font-size="28" font-weight="900">IS₁</text>
          <line x1="160" y1="315" x2="610" y2="75" stroke="#15803D" stroke-width="8" stroke-linecap="round"/>
          <text x="620" y="84" fill="#15803D" font-size="28" font-weight="900">LM</text>
          <circle cx="355" cy="212" r="10" fill="#5E5D59"/>
          <circle id="diag-dot" cx="422" cy="176" r="13" fill="#D94436" stroke="#FFFDF8" stroke-width="4"/>
          <text x="444" y="176" fill="#D94436" font-size="26" font-weight="900">i ↑ (Crowding Out)</text>
        </svg>"""
    if diag_type == "iuf_bleicher":
        return f"""
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:14px; margin-top:16px;">
          <div style="padding:18px; border-radius:16px; background:#F0EEE6; border:2px solid #D9D2BF; text-align:center;">
            <div style="font-size:18px; font-weight:800; color:#5E5D59;">NORMATIV</div>
            <div style="font-size:26px; font-weight:900; color:#141413; margin-top:6px;">Legitimität</div>
          </div>
          <div style="padding:18px; border-radius:16px; background:{brand}18; border:2px solid {brand}; text-align:center;">
            <div style="font-size:18px; font-weight:800; color:{brand};">STRATEGISCH</div>
            <div style="font-size:26px; font-weight:900; color:#141413; margin-top:6px;">Effektivität</div>
          </div>
          <div style="padding:18px; border-radius:16px; background:#FEE2E2; border:2px solid #D94436; text-align:center;">
            <div style="font-size:18px; font-weight:800; color:#D94436;">OPERATIV</div>
            <div style="font-size:26px; font-weight:900; color:#141413; margin-top:6px;">Effizienz</div>
          </div>
        </div>
        <div style="margin-top:20px; padding:18px 22px; border-radius:16px; background:#141413; color:#FFFDF8; font-size:24px; font-weight:700; display:flex; justify-content:space-between;">
          <span>Fiedler: Bayer KI-Team</span>
          <span style="color:#FDE68A;">Oktant 4 → Beziehung</span>
        </div>"""
    if diag_type == "prm_adkar":
        return f"""
        <div style="display:flex; flex-direction:column; gap:14px; margin-top:14px;">
          <div style="display:flex; align-items:center; gap:14px;">
            <span style="width:150px; font-weight:800; font-size:22px;">Awareness</span>
            <div style="flex:1; height:28px; background:#E6E1D3; border-radius:99px; overflow:hidden;"><div style="width:80%; height:100%; background:#15803D;"></div></div>
            <span style="font-weight:900; font-size:22px;">4</span>
          </div>
          <div style="display:flex; align-items:center; gap:14px;">
            <span style="width:150px; font-weight:900; font-size:22px; color:#D94436;">Desire ←</span>
            <div style="flex:1; height:28px; background:#E6E1D3; border-radius:99px; overflow:hidden;"><div style="width:40%; height:100%; background:#D94436;"></div></div>
            <span style="font-weight:900; font-size:22px; color:#D94436;">2!</span>
          </div>
          <div style="display:flex; align-items:center; gap:14px;">
            <span style="width:150px; font-weight:800; font-size:22px;">Knowledge</span>
            <div style="flex:1; height:28px; background:#E6E1D3; border-radius:99px; overflow:hidden;"><div style="width:40%; height:100%; background:#5E5D59;"></div></div>
            <span style="font-weight:800; font-size:22px;">2</span>
          </div>
          <div style="display:flex; align-items:center; gap:14px;">
            <span style="width:150px; font-weight:800; font-size:22px;">Reinforce</span>
            <div style="flex:1; height:28px; background:#E6E1D3; border-radius:99px; overflow:hidden;"><div style="width:20%; height:100%; background:#5E5D59;"></div></div>
            <span style="font-weight:800; font-size:22px;">1</span>
          </div>
        </div>"""
    if diag_type == "cc_salience":
        return f"""
        <svg viewBox="0 0 760 350" width="100%" height="300">
          <circle cx="310" cy="140" r="105" fill="{brand}" fill-opacity="0.18" stroke="{brand}" stroke-width="5"/>
          <circle cx="450" cy="140" r="105" fill="#15803D" fill-opacity="0.16" stroke="#15803D" stroke-width="5"/>
          <circle cx="380" cy="235" r="105" fill="#F59E0B" fill-opacity="0.18" stroke="#D97706" stroke-width="5"/>
          <text x="245" y="120" fill="#141413" font-size="24" font-weight="800" text-anchor="middle">Power</text>
          <text x="515" y="120" fill="#141413" font-size="24" font-weight="800" text-anchor="middle">Legitimacy</text>
          <text x="380" y="305" fill="#141413" font-size="24" font-weight="800" text-anchor="middle">Urgency</text>
          <rect x="295" y="152" width="170" height="44" rx="12" fill="#141413"/>
          <text x="380" y="182" fill="#FFFDF8" font-size="22" font-weight="900" text-anchor="middle">DEFINITIVE!</text>
        </svg>"""
    return f"""
        <div style="display:flex; flex-direction:column; gap:12px; margin-top:12px;">
          <div style="padding:14px 20px; border-radius:14px; background:{brand}20; border-left:8px solid {brand}; font-size:24px; font-weight:800;">DB I = Umsatz − variable Kosten</div>
          <div style="padding:14px 20px; border-radius:14px; background:#F0EEE6; border-left:8px solid #141413; font-size:22px; font-weight:700;">DB II (− Erzeugnisfix) → DB III (− Werbung)</div>
          <div style="padding:14px 20px; border-radius:14px; background:#DCFCE7; border-left:8px solid #15803D; font-size:24px; font-weight:900; color:#166534;">Σ DB V = Betriebsergebnis (GKV ≡ UKV)</div>
        </div>"""

def probe_dur(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(p)], capture_output=True, text=True)
    return float(r.stdout.strip())

async def synth_episode_audio(ep, proj_dir):
    assets = proj_dir / "assets"
    assets.mkdir(parents=True, exist_ok=True)
    # Copy Flo's exact fonts, clawd.js, gsap.min.js, bgm.wav, sfx/
    for fname in ["clawd.js", "gsap.min.js", "bgm.wav"]:
        shutil.copy(REF_ASSETS / fname, assets / fname)
    shutil.copytree(REF_ASSETS / "fonts", assets / "fonts", dirs_exist_ok=True)
    shutil.copytree(REF_ASSETS / "sfx", assets / "sfx", dirs_exist_ok=True)

    tmp_dir = proj_dir / ".tmp_vo"
    tmp_dir.mkdir(exist_ok=True)
    lead = 0.35
    cursor = lead
    timeline_lines = []
    concat_parts = []

    # Create lead silence
    lead_wav = tmp_dir / "00_lead.wav"
    subprocess.run(["ffmpeg", "-y", "-f", "lavfi", "-i", f"anullsrc=r=24000:cl=mono", "-t", str(lead), str(lead_wav)], capture_output=True, check=True)
    concat_parts.append(lead_wav)

    for idx, line in enumerate(ep["lines"]):
        mp3_p = tmp_dir / f"{idx+1:02d}_{line['id']}.mp3"
        wav_p = tmp_dir / f"{idx+1:02d}_{line['id']}.wav"
        comm = edge_tts.Communicate(line["text"], VOICE, rate=RATE, pitch=PITCH)
        words = []
        with open(mp3_p, "wb") as f:
            async for chunk in comm.stream():
                if chunk["type"] == "audio":
                    f.write(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    s_sec = chunk["offset"] / 10_000_000.0
                    d_sec = chunk["duration"] / 10_000_000.0
                    words.append({"w": chunk["text"], "s": round(cursor + s_sec, 3), "e": round(cursor + s_sec + d_sec, 3)})

        subprocess.run(["ffmpeg", "-y", "-i", str(mp3_p), "-ar", "24000", "-ac", "1", str(wav_p)], capture_output=True, check=True)
        dur = probe_dur(wav_p)
        if not words:
            # Fallback evenly spaced words
            ws = line["text"].split()
            step = dur / max(1, len(ws))
            words = [{"w": w, "s": round(cursor + i * step, 3), "e": round(cursor + (i + 1) * step, 3)} for i, w in enumerate(ws)]

        timeline_lines.append({
            "id": line["id"],
            "text": line["text"],
            "emph": line.get("emph", ""),
            "start": round(cursor, 3),
            "end": round(cursor + dur, 3),
            "words": words,
        })
        concat_parts.append(wav_p)
        cursor += dur

        gap = line.get("gap", 0.3)
        gap_wav = tmp_dir / f"{idx+1:02d}_gap.wav"
        subprocess.run(["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(gap), str(gap_wav)], capture_output=True, check=True)
        concat_parts.append(gap_wav)
        cursor += gap

    # Join all wavs into assets/voice.wav
    lst = tmp_dir / "concat.txt"
    lst.write_text("\n".join([f"file '{p.resolve()}'" for p in concat_parts]), encoding="utf-8")
    subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(assets / "voice.wav")], capture_output=True, check=True)
    shutil.rmtree(tmp_dir, ignore_errors=True)

    total = round(cursor + 0.5, 2)
    timeline = {"total": total, "lines": timeline_lines}
    (assets / "timeline.js").write_text(f"window.TIMELINE = {json.dumps(timeline, ensure_ascii=False)};\n", encoding="utf-8")
    return timeline

def build_diorama_html(ep, timeline):
    total = timeline["total"]
    by_id = {l["id"]: l for l in timeline["lines"]}
    t_h1 = by_id["h1"]["start"]
    t_h2 = by_id["h2"]["start"]
    t_h3 = by_id["h3"]["start"]
    t_d1 = by_id["d1"]["start"]
    t_d3_end = by_id["d3"]["end"]
    t_t1 = by_id["t1"]["start"]
    t_p1 = by_id["p1"]["start"]
    t_tip = by_id["tip"]["start"]
    t_out = by_id["out"]["start"]

    # Build paper karaoke caption strips (tilted paper cards, exact Flo style!)
    rots = ["-1.4deg", "1.1deg", "-0.9deg", "1.3deg", "-1.2deg", "0.8deg"]
    caps_html = ""
    for i, l in enumerate(timeline["lines"]):
        rot = rots[i % len(rots)]
        emph_norm = l["emph"].lower().strip(".,!?:;")
        spans = []
        for wi, w in enumerate(l["words"]):
            wn = w["w"].lower().strip(".,!?:;")
            is_emph = emph_norm and wn == emph_norm
            style = f' style="color:{ep["brand"]};"' if is_emph else ""
            spans.append(f'<span class="cw" id="cw-{l["id"]}-{wi}"{style}>{w["w"]}</span>')
        caps_html += f'<div class="cap" id="cap-{l["id"]}" style="--r:{rot}"><div class="cap-in">{" ".join(spans)}</div></div>\n'

    return f"""<!doctype html>
<html lang="de">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>{ep["series"]}</title>
<script src="assets/gsap.min.js"></script>
<script src="assets/clawd.js"></script>
<script src="assets/timeline.js"></script>
<style>
@font-face {{ font-family: "Newsreader"; src: url("assets/fonts/newsreader-normal.woff2") format("woff2"); font-weight: 400 800; font-style: normal; }}
@font-face {{ font-family: "Newsreader"; src: url("assets/fonts/newsreader-italic.woff2") format("woff2"); font-weight: 400 800; font-style: italic; }}
@font-face {{ font-family: "Inter"; src: url("assets/fonts/inter-normal.woff2") format("woff2"); font-weight: 400 800; font-style: normal; }}

:root {{
  --paper: #F0EEE6;
  --paper-2: #E6E1D3;
  --paper-3: #D9D2BF;
  --card: #FFFDF8;
  --ink: #141413;
  --ink-2: #5E5D59;
  --brand: {ep["brand"]};
  --brand-d: {ep["brand_d"]};
  --sun: #F2C9A8;
  --shadow: 0 2px 0 rgba(60,40,20,0.06), 0 18px 34px -10px rgba(60,40,20,0.26);
  --serif: "Newsreader", Georgia, serif;
  --sans: "Inter", sans-serif;
}}
* {{ margin:0; padding:0; box-sizing:border-box; }}
html, body {{ width:1080px; height:1920px; overflow:hidden; background:var(--paper); }}
#root {{ position:relative; width:1080px; height:1920px; overflow:hidden; background:var(--paper); font-family:var(--sans); color:var(--ink); }}
.abs {{ position:absolute; }}
.paper {{ background:var(--card); border-radius:26px; box-shadow:var(--shadow); }}
.serif {{ font-family:var(--serif); }}

#sky {{ position:absolute; inset:0; background:radial-gradient(120% 70% at 50% 25%, #F7F5EE 0%, var(--paper) 62%, #E8E3D6 100%); }}
#sun {{ left:770px; top:300px; width:185px; height:185px; border-radius:50%; background:var(--sun); box-shadow:0 0 0 28px rgba(242,201,168,0.28); }}
.hill {{ position:absolute; background:var(--paper-3); border-radius:50% 50% 0 0; opacity:0.55; }}
.ground {{ position:absolute; left:-200px; top:1290px; width:1600px; height:700px; background:var(--paper-2); border-top-left-radius:55% 44px; border-top-right-radius:55% 44px; box-shadow:inset 0 12px 0 rgba(255,253,248,0.65); }}

#series {{ position:absolute; top:220px; left:0; right:0; display:flex; justify-content:center; z-index:40; }}
#series .pill {{ display:flex; align-items:center; gap:14px; padding:14px 28px; background:var(--card); border-radius:999px; box-shadow:var(--shadow); font-weight:800; font-size:24px; letter-spacing:0.11em; text-transform:uppercase; color:var(--ink); }}
#series .dot {{ width:16px; height:16px; background:var(--brand); border-radius:4px; }}

/* Stage Card Area (Center Safe Zone) */
.prop-card {{ position:absolute; left:90px; right:90px; top:430px; padding:42px; opacity:0; z-index:15; }}
.stamp {{ position:absolute; right:-18px; bottom:-24px; padding:14px 28px; border-radius:16px; font-weight:900; font-size:28px; color:#FFFDF8; box-shadow:var(--shadow); opacity:0; }}

/* Stacked Paper Books BG for Trap Scene */
#stacks {{ position:absolute; left:80px; right:80px; top:510px; height:640px; display:flex; align-items:flex-end; justify-content:space-around; opacity:0; z-index:12; }}
.stack-col {{ width:135px; display:flex; flex-direction:column-reverse; gap:6px; }}
.book {{ height:34px; border-radius:8px; box-shadow:0 3px 0 rgba(60,40,20,0.12); }}

/* Full-Bleed Cobalt/Brand Punch Screen */
#punch-screen {{ position:absolute; inset:0; background:var(--brand); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:80px; opacity:0; z-index:35; }}

/* Mascot Host */
.clawd {{ position:absolute; left:375px; top:1055px; width:330px; height:284px; z-index:25; }}
.clawd-svg {{ width:100%; height:100%; overflow:visible; filter:drop-shadow(0 12px 10px rgba(70,35,15,0.22)); }}
.clawd-shadow {{ fill:rgba(60,40,20,0.16); }}

/* Captions — exact tilted paper strips */
#captions {{ position:absolute; left:0; right:0; top:1410px; height:210px; pointer-events:none; z-index:45; }}
.cap {{ position:absolute; left:64px; right:64px; top:0; display:flex; justify-content:center; opacity:0; }}
.cap-in {{ display:inline-block; max-width:940px; text-align:center; padding:18px 32px 22px; background:var(--card); border-radius:20px; box-shadow:var(--shadow); transform:rotate(var(--r)); font-weight:800; font-size:54px; line-height:1.14; letter-spacing:-0.02em; color:var(--ink); }}
.cw {{ opacity:0.28; }}

#grain {{ position:absolute; inset:0; pointer-events:none; opacity:0.48; mix-blend-mode:multiply; z-index:50; background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.38 0 0 0 0 0.3 0 0 0 0.09 0'/></filter><rect width='400' height='400' filter='url(%23n)'/></svg>"); }}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1080" data-height="1920">
  <div id="sky"></div>
  <div id="sun" class="abs"></div>
  <svg id="cloud1" class="abs" style="left:110px; top:370px; opacity:0.85;" width="220" height="90" viewBox="0 0 220 90">
    <path d="M32 72 H188 A22 22 0 0 0 188 28 A34 34 0 0 0 124 14 A30 30 0 0 0 68 24 A24 24 0 0 0 32 72 Z" fill="#FFFDF8"/>
  </svg>
  <div class="hill" style="left:-140px; top:1185px; width:720px; height:220px;"></div>
  <div class="hill" style="left:480px; top:1200px; width:780px; height:210px;"></div>
  <div class="ground"></div>

  <div id="series" class="clip" data-start="0" data-duration="{total}" data-track-index="10">
    <div class="pill"><span class="dot"></span><span>{ep["series"]}</span></div>
  </div>

  <!-- BEAT 1: CHAT / QUOTE CARD + STAMP -->
  <div id="card-hook" class="paper prop-card">
    <div style="font-size:22px; font-weight:800; color:var(--ink-2); letter-spacing:0.08em; margin-bottom:22px;">● {ep["q_from"]}</div>
    <div style="background:var(--brand); color:#FFFDF8; padding:26px 32px; border-radius:22px 22px 6px 22px; font-size:34px; font-weight:700; line-height:1.28; margin-left:40px;">
      {ep["q_top"]}
    </div>
    <div id="hook-ans" style="background:var(--paper); color:var(--ink); padding:26px 32px; border-radius:22px 22px 22px 6px; font-size:32px; font-weight:700; line-height:1.3; margin-top:22px; margin-right:50px; border-bottom:4px solid var(--brand); opacity:0;">
      {ep["q_ans"]}
    </div>
    <div id="hook-stamp" class="stamp" style="background:{ep["stamp_bg"]};">{ep["stamp"]}</div>
  </div>

  <!-- BEAT 2: INTERACTIVE PAPER DIAGRAM CARD -->
  <div id="card-diag" class="paper prop-card" style="top:400px;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <span class="serif" style="font-size:44px; font-weight:700; color:var(--ink);">{ep["diag_title"]}</span>
      <span style="padding:8px 18px; border-radius:999px; background:var(--paper); font-size:20px; font-weight:800; color:var(--brand);">KLAUSUR-KERN</span>
    </div>
    {diag_svg(ep["diag_type"], ep["brand"])}
  </div>

  <!-- BEAT 3: PAPER STACKS + TILTED BLACK CONTRAST TRAP CARD -->
  <div id="stacks">
    <div class="stack-col">
      <div class="book" style="background:#141413;"></div><div class="book" style="background:#D9A436;"></div>
      <div class="book" style="background:#94A3B8;"></div><div class="book" style="background:{ep["brand"]};"></div>
      <div class="book" style="background:#C9A97C;"></div><div class="book" style="background:#141413;"></div>
    </div>
    <div class="stack-col">
      <div class="book" style="background:#C9A97C;"></div><div class="book" style="background:{ep["brand"]};"></div>
      <div class="book" style="background:#141413;"></div><div class="book" style="background:#D9A436;"></div>
      <div class="book" style="background:#94A3B8;"></div><div class="book" style="background:#D9A436;"></div>
      <div class="book" style="background:#141413;"></div><div class="book" style="background:{ep["brand"]};"></div>
    </div>
    <div class="stack-col">
      <div class="book" style="background:#94A3B8;"></div><div class="book" style="background:#141413;"></div>
      <div class="book" style="background:#D9A436;"></div><div class="book" style="background:#C9A97C;"></div>
      <div class="book" style="background:{ep["brand"]};"></div>
    </div>
  </div>

  <div id="card-trap" class="prop-card" style="top:540px; background:#141413; color:#FFFDF8; border-radius:26px; box-shadow:0 28px 50px rgba(20,20,19,0.42);">
    <div style="font-size:22px; font-weight:800; letter-spacing:0.12em; color:#94A3B8;">{ep["trap_kicker"]}</div>
    <div style="font-size:48px; font-weight:900; line-height:1.15; margin-top:14px;">{ep["trap_main"]}</div>
    <div id="trap-badge" class="stamp" style="background:#15803D; opacity:1; position:relative; display:inline-block; right:0; bottom:0; margin-top:26px;">✓ {ep["trap_badge"]}</div>
  </div>

  <!-- BEAT 4: FULL-BLEED BRAND PUNCH SCREEN -->
  <div id="punch-screen">
    <div style="font-size:28px; font-weight:800; letter-spacing:0.18em; color:rgba(255,253,248,0.82);">{ep["punch_label"]}</div>
    <div id="punch-word" class="serif" style="font-style:italic; font-size:132px; font-weight:700; color:#FFFDF8; margin-top:24px; line-height:1.05;">{ep["punch_word"]}</div>
  </div>

  <!-- BEAT 5: FLOS KLAUSUR-TIPP CARD + MAGNIFYING GLASS -->
  <div id="card-tip" class="paper prop-card" style="top:460px; padding:48px;">
    <div style="font-size:22px; font-weight:800; letter-spacing:0.12em; color:var(--ink-2);">FLOS KLAUSUR-TIPP</div>
    <div class="serif" style="font-size:66px; font-weight:700; color:var(--ink); line-height:1.06; margin-top:12px;">{ep["tip_title"]}</div>
    <div style="display:flex; align-items:center; gap:20px; margin-top:32px; font-size:34px; font-weight:700; color:var(--ink);">
      <span id="tip-check" style="width:46px; height:46px; border-radius:12px; border:4px solid var(--brand); display:inline-flex; align-items:center; justify-content:center; color:var(--brand); font-weight:900;">✓</span>
      <span>{ep["tip_line"]}</span>
    </div>
    <svg id="lupe" width="110" height="110" viewBox="0 0 110 110" style="position:absolute; right:42px; bottom:-34px;">
      <circle cx="44" cy="44" r="28" fill="#FFFDF8" fill-opacity="0.7" stroke="#141413" stroke-width="9"/>
      <line x1="65" y1="65" x2="96" y2="96" stroke="#141413" stroke-width="12" stroke-linecap="round"/>
    </svg>
  </div>

  <!-- FLO'S PAPER-CUTOUT BLUE DROP MASCOT -->
  <div class="clawd" id="clawd"></div>

  <!-- TILTED PAPER KARAOKE CAPTIONS -->
  <div id="captions" class="clip" data-start="0" data-duration="{total}" data-track-index="12">
    {caps_html}
  </div>

  <div id="grain"></div>

  <!-- AUDIO MIX: FLO VOICE + COZY BGM + SFX -->
  <audio id="vo" class="clip" src="assets/voice.wav" data-start="0" data-volume="1" data-track-index="20"></audio>
  <audio id="bgm" class="clip" src="assets/bgm.wav" data-start="0" data-duration="{total}" data-volume="0.14" data-fade-in="0.6" data-fade-out="1.2" data-track-index="21"></audio>
  <audio id="sfx1" class="clip" src="assets/sfx/pop.wav" data-start="{t_h1}" data-volume="0.55" data-track-index="22"></audio>
  <audio id="sfx2" class="clip" src="assets/sfx/stamp.wav" data-start="{t_h3}" data-volume="0.65" data-track-index="23"></audio>
  <audio id="sfx3" class="clip" src="assets/sfx/whoosh.wav" data-start="{t_d1}" data-volume="0.55" data-track-index="24"></audio>
  <audio id="sfx4" class="clip" src="assets/sfx/paper.wav" data-start="{t_t1}" data-volume="0.6" data-track-index="25"></audio>
  <audio id="sfx5" class="clip" src="assets/sfx/ding.wav" data-start="{t_p1}" data-volume="0.6" data-track-index="26"></audio>
  <audio id="sfx6" class="clip" src="assets/sfx/sparkle.wav" data-start="{t_tip}" data-volume="0.55" data-track-index="27"></audio>
</div>

<script>
window.EP_CHARACTER = "flo";
const {{ E, create, A, S }} = window.ClawdWorld;
const T = window.TIMELINE;
const tl = gsap.timeline({{ paused: true }});

const flo = create(document.getElementById("clawd"), {{ character: "flo", color: "{ep["brand"]}" }});
const allWords = T.lines.flatMap((l) => l.words);

// Ambient mascot life + cloud drift
A.breathe(tl, flo, 0, T.total);
A.talk(tl, flo, allWords, 0.95);
for (let bt = 3.2; bt < T.total - 2; bt += 4.3) A.blink(tl, flo, bt);
tl.fromTo("#cloud1", {{ x: -40 }}, {{ x: 660, duration: T.total, ease: "none" }}, 0);

// Mascot entrance hop
tl.fromTo("#clawd", {{ x: 480 }}, {{ x: 0, duration: 1.0, ease: E.soft }}, 0.1);
A.hop(tl, flo, 0.25, 110, 0.44);

// Beat 1: Hook Chat Card + Stamp
S.pop(tl, "#card-hook", {t_h1}, {{ rot: -1.2, y: 40 }});
S.pop(tl, "#hook-ans", {t_h2}, {{ rot: 0, y: 20 }});
A.eyes(tl, flo, {t_h2}, "wide");
S.pop(tl, "#hook-stamp", {t_h3}, {{ rot: -4, from: 1.7, y: -20 }});
A.hop(tl, flo, {t_h3}, 90, 0.36);
A.eyes(tl, flo, {t_h3} + 0.4, "open");

// Transition Beat 1 -> Beat 2 (Diagram Card)
S.out(tl, "#card-hook", {t_d1} - 0.35, {{ y: -40 }});
S.pop(tl, "#card-diag", {t_d1}, {{ rot: 0.8, y: 50 }});
A.eyes(tl, flo, {t_d1}, "happy");
A.hop(tl, flo, {t_d1} + 0.2, 80, 0.34);

// Transition Beat 2 -> Beat 3 (Paper Stacks + Dark Contrast Card)
S.out(tl, "#card-diag", {t_t1} - 0.35, {{ y: -40 }});
tl.fromTo("#stacks", {{ opacity: 0, y: 80 }}, {{ opacity: 1, y: 0, duration: 0.6, ease: E.soft }}, {t_t1} - 0.1);
S.pop(tl, "#card-trap", {t_t1} + 0.25, {{ rot: -2.5, from: 0.75, y: 60 }});
A.eyes(tl, flo, {t_t1}, "wide");

// Beat 4: Full-Bleed Brand Punch Screen
tl.fromTo("#punch-screen", {{ opacity: 0, scale: 1.08 }}, {{ opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }}, {t_p1});
tl.fromTo("#punch-word", {{ opacity: 0, y: 50 }}, {{ opacity: 1, y: 0, duration: 0.5, ease: E.pop }}, {t_p1} + 0.18);
tl.to("#punch-screen", {{ opacity: 0, duration: 0.35, ease: "power2.in" }}, {t_tip} - 0.3);
tl.set(["#stacks", "#card-trap"], {{ opacity: 0 }}, {t_tip} - 0.25);

// Beat 5: Flos Klausur-Tipp Card + Magnifying Glass + Wink!
S.pop(tl, "#card-tip", {t_tip}, {{ rot: -0.8, y: 40 }});
tl.fromTo("#lupe", {{ rotation: -22, scale: 0.7 }}, {{ rotation: 6, scale: 1, duration: 0.7, ease: E.pop }}, {t_tip} + 0.4);
A.eyes(tl, flo, {t_tip}, "happy");
A.eyes(tl, flo, {t_out}, "wink");
A.wave(tl, flo, {t_out}, 3, "R");

// Karaoke Paper-Strip Captions synced to exact word timestamps!
T.lines.forEach((l, idx) => {{
  const nextStart = T.lines[idx + 1] ? T.lines[idx + 1].start : T.total;
  const el = document.getElementById("cap-" + l.id);
  tl.fromTo(el, {{ opacity: 0, y: 24, scale: 0.94 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "power3.out" }}, l.start - 0.04);
  l.words.forEach((w, wi) => {{
    tl.to("#cw-" + l.id + "-" + wi, {{ opacity: 1, duration: 0.08 }}, w.s);
  }});
  tl.to(el, {{ opacity: 0, y: -12, duration: 0.18, ease: "power2.in" }}, Math.min(l.end + 0.22, nextStart - 0.06));
}});

window.__timelines = window.__timelines || {{}};
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body>
</html>
"""

async def upgrade_lesson_explainers():
    # Re-synthesize all 31 lesson explainers with Flo's exact FlorianMultilingualNeural (+8%, +6Hz)!
    import importlib.util
    spec = importlib.util.spec_from_file_location("gen_exp", ROOT / "scripts/generate_simpleclub_explainers.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    sem = asyncio.Semaphore(6)

    async def one(lid, txt):
        async with sem:
            c = edge_tts.Communicate(txt, VOICE, rate=RATE, pitch=PITCH)
            await c.save(str(OUT_EXPL / f"{lid}.mp3"))

    await asyncio.gather(*[one(lid, txt) for lid, txt in mod.LESSON_SCRIPTS.items()])
    durations = {lid: round(probe_dur(OUT_EXPL / f"{lid}.mp3"), 2) for lid in mod.LESSON_SCRIPTS}
    (OUT_EXPL / "durations.json").write_text(json.dumps(durations, indent=2))
    print(f"Upgraded all {len(durations)} lesson explainers to FlorianMultilingualNeural (+8%, +6Hz)!")

async def main():
    # 1. Synth all 5 Paper-Diorama episode voiceovers + timelines
    for ep in EPISODES:
        proj = VID_ROOT / ep["id"]
        proj.mkdir(parents=True, exist_ok=True)
        (proj / "hyperframes.json").write_text(json.dumps({"entry": "index.html", "width": 1080, "height": 1920, "fps": 30}, indent=2))
        tl = await synth_episode_audio(ep, proj)
        (proj / "index.html").write_text(build_diorama_html(ep, tl), encoding="utf-8")
        print(f"Prepared Flo Paper-Diorama Reel: {ep['id']} ({tl['total']}s)")

    # 2. Upgrade all 31 lesson explainers to FlorianMultilingualNeural
    await upgrade_lesson_explainers()

    # 3. Render all 5 Paper-Diorama Reels to public/videos/{id}-chapter.mp4
    for ep in EPISODES:
        proj = VID_ROOT / ep["id"]
        out_mp4 = OUT_VIDS / f"{ep['id']}-chapter.mp4"
        print(f"Rendering {out_mp4.name} (1080x1920 Paper-Diorama)...")
        subprocess.run(
            ["npx", "--yes", "hyperframes@0.9.107", "render", "-o", str(out_mp4), "--fps", "30", "--crf", "26"],
            cwd=str(proj),
            check=True,
        )
        print(f"RENDERED {out_mp4.name}: {out_mp4.stat().st_size / (1024*1024):.2f} MB")

if __name__ == "__main__":
    asyncio.run(main())
