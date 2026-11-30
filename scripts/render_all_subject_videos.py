#!/usr/bin/env python3
"""Generate narration + bespoke 1920x1080 HyperFrames SimpleClub chapter videos
for IUF, PRM, CC, and UPS (WP is already rendered to public/videos/wp-chapter.mp4).
"""
import asyncio
import json
import shutil
import subprocess
from pathlib import Path
import edge_tts

ROOT = Path("/Users/flozitzmann/.gemini/antigravity/scratch/oth-lernapp")
VID_ROOT = ROOT / "videos"
OUT_DIR = ROOT / "public/videos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

VOICE = "de-DE-ChristophNeural"
RATE = "+7%"

CHAPTERS = [
    {
        "id": "iuf",
        "accent": "#25d366",
        "accent2": "#38bdf8",
        "tag": "IUF · LEFFERS & WÖRZ-HACKENBERG",
        "hook_q": "Bayer streicht 50 % der Chefs.<br/>Funktioniert das einfach so?",
        "hook_punch": "NUR MIT KULTURWANDEL!",
        "hook_sub": "Bleicher 9-Felder-Matrix · Fiedler Oktant 4 · Dunbar/Harari 150-Schwelle",
        "vo": (
            "Stell dir vor, Bayer streicht plötzlich die Hälfte aller Management-Ebenen und führt Neunzig-Tage-Zyklen ein. "
            "Klingt modern – aber klappt das einfach so? Nur mit Kulturwandel! "
            "Schau auf das St.-Galler-Modell nach Bleicher: Normativ heißt Legitimität, Strategisch Effektivität, Operativ Effizienz. "
            "Merke für die Klausur: Ebenen halbieren ist strategisch bei Strukturen, aber Neunzig-Tage-Zyklen sind operativ! "
            "Bei Fred Fiedler sitzt ein neues Bayer-KI-Team in Oktant vier: gutes Klima, offene Aufgabe, wenig Macht – also beziehungsorientiert führen. "
            "Und bei Professor Wörz gilt die magische Grenze hundertfünfzig: Bis hundertfünfzig reicht Sprache nach Dunbar, darüber braucht es gemeinsame Fiktionen nach Harari. "
            "Dein eins-Komma-null-Fazit: Bei Leffers immer Weil plus Bayer plus Grenze – bei Wörz immer kein One-fits-all!"
        ),
        "cards": [
            ("1. Bleicher (L · E · E)", "Normativ → Legitimität\nStrategisch → Effektivität\nOperativ → Effizienz", "Ebenen = Strategisch · 90-Tage = Operativ!"),
            ("2. Fiedler Oktant 4", "Gut · Niedrig · Schwach\n→ Beziehungsorientiert", "Stil ist FIX → Situation anpassen!"),
            ("3. Wörz: 150-Schwelle", "≤ 150: Dunbar (Sprache)\n> 150: Harari (Fiktionen)", "Mintzberg: Kein „One fits all“!"),
        ],
        "takeaway_l": ("TEIL A · LEFFERS", "Modell + „weil…“ + Bayer + Grenze"),
        "takeaway_r": ("TEIL B · WÖRZ", "≤150 Dunbar → >150 Harari → Kultur"),
    },
    {
        "id": "prm",
        "accent": "#00a884",
        "accent2": "#f59e0b",
        "tag": "PRM · OPEN BOOK (EN) · PROF. JARITZ",
        "hook_q": "Sprints & Dailies einführen =<br/>automatisch ein agiles Team?",
        "hook_punch": "FALSCH! NUR BLÄTTER!",
        "hook_sub": "Agile Tree · Scrum-Fallen · ADKAR Barrier Point · Earned Value (EV vorne!)",
        "vo": (
            "Stell dir vor, eine Firma macht jeden Tag Daily Standups – aber alle haben Angst vor Fehlern. Ist sie agil? "
            "Falsch! Im Agile Tree sind Sprints nur die Blätter oben – echte Power liegt unten im Mindset und in psychologischer Sicherheit. "
            "Bei Gemino zweitausendeinundzwanzig waren über zweiundfünfzig Prozent aller Projekte Hybrid, und bei Stakeholder Success liegen Agile und Hybrid vorn. "
            "Für Scrum auswendig: Nur der Product Owner bricht Sprints ab, das Daily gehört den Developers, und Velocity zählt nur fertige Story Points! "
            "Bei ADKAR startest du immer beim allerersten Wert von drei oder kleiner – niemals einfach beim niedrigsten Balken! "
            "Und bei Earned Value rettet dir eine goldene Regel jeden Rechenpunkt: EV steht immer ganz vorne! CV ist EV minus AC, SV ist EV minus PV – unter null heißt Alarm!"
        ),
        "cards": [
            ("1. Scrum Guide 2020", "PO: einziger Sprint-Abbruch\nDevs: Daily & Sizing", "Velocity = nur COMPLETED SP!"),
            ("2. ADKAR Diagnose", "Awareness → Desire →\nKnowledge → Ability → Reinf.", "Start beim ERSTEN Wert ≤ 3!"),
            ("3. Earned Value (EVM)", "CV = EV − AC · CPI = EV/AC\nSV = EV − PV · SPI = EV/PV", "EV IMMER vorne! <0 / <1 = schlecht!"),
        ],
        "takeaway_l": ("TRUE/FALSE-CHECK", "Falsche Rolle / „always“ = meist FALSE"),
        "takeaway_r": ("NPV-FALLE", "Invest = t₀ · erstes Folgejahr = t₁!"),
    },
    {
        "id": "cc",
        "accent": "#ff4458",
        "accent2": "#f59e0b",
        "tag": "CC · CORPORATE COMMUNICATIONS (EN)",
        "hook_q": "Du kannst Image & Reputation<br/>einfach per PR kontrollieren?",
        "hook_punch": "NIEMALS KONTROLLIERBAR!",
        "hook_sub": "Identity vs. Image vs. Reputation · Salience Model · Mis-/Disinfo · Greenhushing",
        "vo": (
            "Kann ein Konzern sein Image oder seine Reputation einfach per Pressemitteilung steuern? Niemals! "
            "Cornelissen trennt glasklar: Identity sendet das Unternehmen selbst. Image ist das sofortige Bild im Kopf. "
            "Und Reputation ist das langfristige Werturteil, das sogar auf Falschmeldungen beruhen kann – erst recht im Crowd-Casting der neuen Medien! "
            "Im Stakeholder Salience Model merk dir den wichtigsten Sprung: Anwohner ohne Macht sind Dependent. Sobald Medien einsteigen, werden sie Definitive – sofort handeln! "
            "Bei Fake News trennt genau ein Wort: Misinformation passiert ohne böse Absicht, Disinformation ist voll absichtlich – und die Abwehr gehört ins Senior Management! "
            "Und zum Schluss der HBR-Trend: Fünfundachtzig Prozent halten an ESG fest, aber nur sechzehn Prozent reden darüber – das heißt Greenhushing!"
        ),
        "cards": [
            ("1. Cornelissen-Dreiklang", "Identity: sent internally\nImage: immediate picture", "Reputation: value judgement over time"),
            ("2. Stakeholder Salience", "Dependent: L + U (no Power)\n+ Presse → DEFINITIVE!", "Engaging = Bridging (nicht Buffering!)"),
            ("3. Fake News & ESG", "Misinfo = no intent\nDisinfo = DELIBERATE", "Greenhushing: 85 % tun es, 16 % sagen es"),
        ],
        "takeaway_l": ("CRISIS (CULPABLE)", "Accept · Apologize · Compensate · Correct"),
        "takeaway_r": ("CH. 9 & 10 LINK", "No universal solution · Culture ≠ only nation"),
    },
    {
        "id": "ups",
        "accent": "#06b6d4",
        "accent2": "#10b981",
        "tag": "UPS · RECHNUNGSWESEN & TOPSIM",
        "hook_q": "Maschine bar bezahlt =<br/>sofort weniger Gewinn?",
        "hook_punch": "NEIN! AKTIVTAUSCH!",
        "hook_sub": "GKV = UKV · Produziert vs. Abgesetzt · DB I–V · Indirekter Cash-Flow",
        "vo": (
            "Die COPYFIX AG kauft eine neue Anlage bar aus der Kasse – sinkt dadurch sofort der Gewinn? Nein! "
            "Das ist ein reiner Aktivtausch: Auszahlung ja, Aufwand nein – erst die Abschreibung mindert später den Gewinn! "
            "Zweiter Klassiker: GKV und UKV liefern auf den Cent genau dasselbe Betriebsergebnis. Im GKV zählt Bestandserhöhung Plus – im UKV niemals doppelt abziehen! "
            "Und merk dir die Mengen-Falle: Herstellkosten pro Stück teilst du durch produzierte Stück, Selbstkosten und Deckungsbeitrag pro Stück immer durch abgesetzte Stück! "
            "Beim Großabnehmer fallen null Euro Transportkosten an, und bei einem Engpass gewinnt immer der höchste relative Deckungsbeitrag pro Engpassminute. "
            "Zum Schluss Cash-Flow: Abschreibungen Plus, steigende Vorräte und Forderungen Minus – Free Cash-Flow liegt immer vor Krediten und Dividenden!"
        ),
        "cards": [
            ("1. Bilanz & GKV/UKV", "Barkauf Maschine = Aktivtausch\nGKV-BE ≡ UKV-BE (identisch!)", "Steuer im TOPSIM immer 40 %!"),
            ("2. Stückkosten & DB I–V", "HK/Stück ÷ PRODUZIERT\nSK & DB/Stück ÷ ABGESETZT", "Großabnehmer = 0 € Transport!"),
            ("3. Indirekter Cash-Flow", "PÜ + AfA + Rückst.\n− ΔVorräte ↑ − ΔForderungen ↑", "Free CF = A+B · ΔKasse = A+B+C"),
        ],
        "takeaway_l": ("ENGPASS-REGEL", "Relativer DB = Stück-DB ÷ Engpasszeit"),
        "takeaway_r": ("BELBIN 3×3", "Wissen · Handlung · Kommunikation"),
    },
]

def build_html(ch, dur):
    s1_end = 8.0
    s2_dur = max(18.0, dur - 16.0)
    s3_start = round(s1_end + s2_dur, 2)
    s3_dur = round(dur - s3_start + 1.2, 2)
    total_dur = round(s3_start + s3_dur, 2)

    t_c1 = round(s1_end + 1.2, 2)
    t_c2 = round(s1_end + s2_dur * 0.36, 2)
    t_c3 = round(s1_end + s2_dur * 0.68, 2)

    cards_html = ""
    for i, (title, body, badge) in enumerate(ch["cards"]):
        lines = "<br/>".join(body.split("\n"))
        cards_html += f"""
          <div id="c{i+1}" class="card" style="opacity:0; border-color: rgba(255,255,255,0.14);">
            <div style="font-size:24px; font-weight:800; color:{ch['accent']}; text-transform:uppercase; letter-spacing:0.04em;">{title}</div>
            <div style="font-size:34px; font-weight:800; line-height:1.3; margin-top:16px; color:#f8fafc;">{lines}</div>
            <div class="mono" style="margin-top:20px; padding:12px 18px; border-radius:14px; background:rgba(255,255,255,0.06); font-size:21px; font-weight:700; color:#fde68a;">{badge}</div>
          </div>
        """

    return f"""<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1920px; height: 1080px; overflow: hidden; background: #0b141a; font-family: Inter, sans-serif; color: #f8fafc; }}
      #root {{ position: relative; width: 1920px; height: 1080px; overflow: hidden; }}
      #bg {{ position: absolute; inset: 0; background: radial-gradient(circle at 20% 20%, {ch['accent']}22, transparent 48%), radial-gradient(circle at 80% 80%, {ch['accent2']}1e, transparent 48%), #0b141a; z-index: 0; }}
      .scene {{ position: absolute; inset: 0; padding: 110px 110px; display: flex; flex-direction: column; justify-content: center; }}
      .pill {{ display: inline-flex; padding: 10px 24px; border-radius: 999px; font-size: 22px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; width: fit-content; }}
      .mono {{ font-family: "Space Mono", monospace; }}
      .card {{ background: #111b21; border: 2px solid rgba(255,255,255,0.12); border-radius: 28px; padding: 34px; display: flex; flex-direction: column; justify-content: space-between; }}
      #topbar {{ position: absolute; top: 40px; left: 96px; right: 96px; display: flex; justify-content: space-between; align-items: center; z-index: 20; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total_dur}" data-width="1920" data-height="1080">
      <div id="bg"></div>
      <div id="topbar" class="clip" data-start="0" data-duration="{total_dur}" data-track-index="10">
        <div style="font-size:24px; font-weight:800; color:#e2e8f0;">OTH Club <span style="color:{ch['accent']};">· Kapitel-Video</span></div>
        <div class="pill mono" style="background:{ch['accent']}22; color:{ch['accent']}; border:2px solid {ch['accent']}66; font-size:19px;">{ch['tag']}</div>
      </div>

      <!-- SCENE 1: HOOK -->
      <div id="s1" class="clip scene" data-start="0" data-duration="{s1_end}" data-track-index="1" style="z-index:5;">
        <div style="display:flex; flex-direction:column; align-items:center; text-align:center; gap:34px;">
          <div id="s1-tag" class="pill" style="background:{ch['accent']}25; color:{ch['accent']}; border:2px solid {ch['accent']};">⚡ KLAUSUR-CHECK</div>
          <h1 id="s1-q" style="font-size:74px; font-weight:900; line-height:1.12; max-width:1460px; letter-spacing:-0.03em;">{ch['hook_q']}</h1>
          <div id="s1-punch" style="padding:26px 60px; border-radius:26px; background:rgba(244,63,94,0.16); border:3px solid #f43f5e;">
            <span style="font-size:54px; font-weight:900; color:#fda4af; letter-spacing:0.04em;">{ch['hook_punch']}</span>
          </div>
          <div id="s1-sub" style="font-size:30px; color:#cbd5e1;">{ch['hook_sub']}</div>
        </div>
      </div>

      <!-- SCENE 2: 3 CORE KINETIC PILLARS -->
      <div id="s2" class="clip scene" data-start="{s1_end}" data-duration="{round(s2_dur, 2)}" data-track-index="2" style="z-index:6;">
        <div style="display:flex; flex-direction:column; gap:32px; padding-top:24px;">
          <div id="s2-head" style="text-align:center; font-size:46px; font-weight:900;">Die 3 wichtigsten Prüfungs-Hebel auf einen Blick</div>
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:30px; min-height:460px;">
            {cards_html}
          </div>
          <div id="s2-bar" style="height:10px; border-radius:99px; background:#1f2c34; overflow:hidden;">
            <div id="s2-fill" style="height:100%; width:0%; background:{ch['accent']};"></div>
          </div>
        </div>
      </div>

      <!-- SCENE 3: EXAM TAKEAWAY -->
      <div id="s3" class="clip scene" data-start="{s3_start}" data-duration="{s3_dur}" data-track-index="3" style="z-index:7;">
        <div id="s3-in" style="display:flex; flex-direction:column; align-items:center; text-align:center; gap:34px;">
          <div class="pill" style="background:{ch['accent']}25; color:{ch['accent']}; border:2px solid {ch['accent']};">🏆 1,0-MERKSATZ</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:36px; width:100%; max-width:1460px;">
            <div class="card" style="border-color:{ch['accent']}; padding:46px; text-align:center;">
              <div style="font-size:26px; font-weight:800; color:{ch['accent']};">{ch['takeaway_l'][0]}</div>
              <div style="font-size:44px; font-weight:900; margin-top:16px;">{ch['takeaway_l'][1]}</div>
            </div>
            <div class="card" style="border-color:{ch['accent2']}; padding:46px; text-align:center;">
              <div style="font-size:26px; font-weight:800; color:{ch['accent2']};">{ch['takeaway_r'][0]}</div>
              <div style="font-size:44px; font-weight:900; margin-top:16px;">{ch['takeaway_r'][1]}</div>
            </div>
          </div>
          <div style="font-size:28px; color:#94a3b8; font-weight:700;">Direkt testen im <span style="color:{ch['accent']};">Altklausur-Simulator</span> &amp; <span style="color:#f8fafc;">Swipe-Modus</span>!</div>
        </div>
      </div>

      <audio id="vo" class="clip" src="assets/vo.mp3" data-start="0.3" data-volume="1" data-track-index="5"></audio>
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      tl.fromTo("#s1-tag", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.4 }}, 0.2);
      tl.fromTo("#s1-q", {{ opacity: 0, y: 30 }}, {{ opacity: 1, y: 0, duration: 0.5 }}, 0.5);
      tl.fromTo("#s1-punch", {{ opacity: 0, scale: 0.65 }}, {{ opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }}, 4.2);
      tl.fromTo("#s1-sub", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.4 }}, 5.1);

      tl.fromTo("#s2-head", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.4 }}, {s1_end + 0.2});
      tl.fromTo("#c1", {{ opacity: 0, y: 36 }}, {{ opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }}, {t_c1});
      tl.fromTo("#c2", {{ opacity: 0, y: 36 }}, {{ opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }}, {t_c2});
      tl.fromTo("#c3", {{ opacity: 0, y: 36 }}, {{ opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }}, {t_c3});
      tl.fromTo("#s2-fill", {{ width: "0%" }}, {{ width: "100%", duration: {round(s2_dur - 1.0, 2)}, ease: "none" }}, {s1_end + 0.4});

      tl.fromTo("#s3-in", {{ opacity: 0, y: 24 }}, {{ opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }}, {s3_start + 0.2});

      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
"""

def probe_dur(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(p)], capture_output=True, text=True)
    return round(float(r.stdout.strip()), 2)

async def synth_all():
    for ch in CHAPTERS:
        proj = VID_ROOT / f"{ch['id']}-chapter"
        assets = proj / "assets"
        assets.mkdir(parents=True, exist_ok=True)
        # Copy config from wp-islm
        for cfg in ["hyperframes.json", "meta.json", "package.json"]:
            src = VID_ROOT / "wp-islm" / cfg
            if src.exists():
                shutil.copy(src, proj / cfg)
        vo_path = assets / "vo.mp3"
        comm = edge_tts.Communicate(ch["vo"], VOICE, rate=RATE)
        await comm.save(str(vo_path))
        dur = probe_dur(vo_path)
        (proj / "index.html").write_text(build_html(ch, dur), encoding="utf-8")
        print(f"Prepared {ch['id']} ({dur}s VO)")

def render_all():
    for ch in CHAPTERS:
        proj = VID_ROOT / f"{ch['id']}-chapter"
        out_mp4 = OUT_DIR / f"{ch['id']}-chapter.mp4"
        print(f"Rendering {out_mp4.name}...")
        subprocess.run(
            ["npx", "--yes", "hyperframes@0.9.107", "render", "-o", str(out_mp4), "--fps", "30", "--crf", "26"],
            cwd=str(proj),
            check=True,
        )
        print(f"DONE {out_mp4.name}: {out_mp4.stat().st_size / (1024*1024):.2f} MB")

if __name__ == "__main__":
    asyncio.run(synth_all())
    render_all()
