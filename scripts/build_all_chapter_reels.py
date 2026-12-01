#!/usr/bin/env python3
"""
Builds and renders dedicated 1080x1920 Paper-Diorama 9:16 Reels for EVERY SINGLE CHAPTER/LESSON
in OTH Club (all 31 lessons across WP, IUF, PRM, CC, UPS) using:
- Pure UNSHIFTED natural neural voice: de-DE-FlorianMultilingualNeural (rate=+0%, pitch=+0Hz)
- Flo's exact Paper-Diorama visual world (Newsreader + Inter, Blue-Drop mascot, hills, sun, grain, bgm, sfx)
- Visual Formula & Abbreviation Breakdown cards right inside Beat 2!
- Parallel HyperFrames rendering (2 workers on Apple Silicon)

Usage:
  python3 scripts/build_all_chapter_reels.py --batch core --voices   # 6 WP reels + ups-5 + 31 natural MP3s
  python3 scripts/build_all_chapter_reels.py --batch rest            # remaining 24 lesson reels
  python3 scripts/build_all_chapter_reels.py --batch all --voices    # everything
"""
import argparse
import asyncio
import concurrent.futures
import html
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
import edge_tts

ROOT = Path("/Users/flozitzmann/.gemini/antigravity/scratch/oth-lernapp")
REF_ASSETS = Path("/Users/flozitzmann/videos/clawd-ki/flo-ep01-halluzination/assets")
VID_ROOT = ROOT / "videos/lessons_diorama"
OUT_LESSONS = ROOT / "public/videos/lessons"
OUT_EXPL = ROOT / "public/explainers"
LESSONS_JSON = Path("/tmp/oth_all_lessons.json")

OUT_LESSONS.mkdir(parents=True, exist_ok=True)
VID_ROOT.mkdir(parents=True, exist_ok=True)

# Pure unshifted natural studio voice (NO +6Hz pitch distortion!)
VOICE = "de-DE-FlorianMultilingualNeural"
RATE = "+0%"
PITCH = "+0Hz"

SUBJECT_BRANDS = {
    "wp": ("#1D56E8", "#123BB0"),
    "iuf": ("#4F46E5", "#3730A3"),
    "prm": ("#0F8A6C", "#0A614B"),
    "cc": ("#C2410C", "#9A3412"),
    "ups": ("#0891B2", "#0E7490"),
}

# Spoken expansion dictionary so TTS pronounces acronyms naturally and explains them clearly!
SPOKEN_FIXES = [
    (r"\bIS-LM\b", "I-S-L-M"),
    (r"\bAS-AD\b", "A-S-A-D"),
    (r"\bBIP\b", "Bruttoinlandsprodukt"),
    (r"\bSGK\b", "soziale Grenzkosten"),
    (r"\bEGK\b", "externe Grenzkosten"),
    (r"\bEZB\b", "E-Z-B"),
    (r"\bHVPI\b", "Verbraucherpreisindex"),
    (r"\bZBG\b", "Zentralbankgeld"),
    (r"\bSRF\b", "Spitzenrefinanzierungsfazilität"),
    (r"\bKNA\b", "Kosten-Nutzen-Analyse"),
    (r"\bNOPAT\b", "operativer Gewinn nach Steuern"),
    (r"\bWACC\b", "Kapitalkostensatz WACC"),
    (r"\bNOA\b", "betriebsnotwendiges Vermögen"),
    (r"\bDCGK\b", "Corporate Governance Kodex"),
    (r"\bHinSchG\b", "Hinweisgeberschutzgesetz"),
    (r"\bCSRD\b", "Nachhaltigkeitsberichterstattung"),
    (r"\bGKV\b", "Gesamtkostenverfahren"),
    (r"\bUKV\b", "Umsatzkostenverfahren"),
    (r"\bHKU\b", "Herstellkosten des Umsatzes"),
    (r"\bPUG\b", "Preisuntergrenze"),
    (r"\bPÜ\b", "Periodenüberschuss"),
    (r"\bAfA\b", "Abschreibungen"),
    (r"\bKFR\b", "Kapitalflussrechnung"),
    (r"\bRBW\b", "Restbuchwert"),
    (r"\bEVM\b", "Earned Value Management"),
    (r"\bNPV\b", "Kapitalwert"),
    (r"\bMTA\b", "Meilenstein-Trendanalyse"),
    (r"\bDoD\b", "Definition of Done"),
    (r"\bDoI\b", "Umsetzungsgrad"),
    (r"\bΔ\b", "Delta "),
    (r"→", " führt zu "),
    (r"≠", " ungleich "),
    (r"≤", " höchstens "),
    (r"≥", " mindestens "),
    (r"÷", " geteilt durch "),
    (r"×", " mal "),
    (r"\|", ", "),
    (r"•", ", "),
    (r"[⚠️🎯💡✅❌🔥]", ""),
]


def clean_speech(text: str, max_len: int = 190) -> str:
    t = str(text or "").strip()
    for pat, rep in SPOKEN_FIXES:
        t = re.sub(pat, rep, t)
    t = re.sub(r"\s+", " ", t).strip()
    if len(t) > max_len:
        # cut at last sentence or clause boundary
        cut = t[:max_len]
        for sep in [". ", "! ", "? ", "; ", ", "]:
            pos = cut.rfind(sep)
            if pos > max_len * 0.55:
                t = cut[: pos + 1].strip()
                break
        else:
            t = cut.rsplit(" ", 1)[0].strip() + "."
    if t and t[-1] not in ".!?":
        t += "."
    return t


def short_display(text: str, max_len: int = 88) -> str:
    t = re.sub(r"[⚠️🎯💡✅❌🔥]", "", str(text or "")).strip()
    if len(t) <= max_len:
        return t
    return t[: max_len - 1].rsplit(" ", 1)[0] + "…"


def pick_emph(text: str) -> str:
    words = [w.strip(".,!?:;()„“\"") for w in text.split() if len(w.strip(".,!?:;()„“\"")) >= 5]
    return words[len(words) // 2] if words else ""


def build_lesson_episode(subj: dict, lesson: dict) -> dict:
    brand, brand_d = SUBJECT_BRANDS.get(subj["id"], ("#1D56E8", "#123BB0"))
    scenes = lesson.get("scenes") or []
    summ = lesson.get("summary") or {}
    vforms = lesson.get("visualFormulas") or []

    # Build spoken lines (10 rich, natural beats ~50-65s per chapter!)
    s0 = scenes[0] if len(scenes) > 0 else {}
    s1 = scenes[1] if len(scenes) > 1 else s0
    s0_b = (s0.get("bullets") or [""])[0]
    s1_b = (s1.get("bullets") or [""])[0]

    formula_line = ""
    if vforms:
        vf = vforms[0]
        v_desc = "; ".join([f"{v['sym']} steht für {v['name']}" for v in vf["variables"][:3]])
        formula_line = clean_speech(f"Wichtigste Formel: {vf['title']}. Dabei gilt: {v_desc}. {vf['purpose']}", 200)
    else:
        formula_line = clean_speech(f"Der Kern dieses Kapitels: {summ.get('tldr', lesson['subtitle'])}", 190)

    lines = [
        {"id": "h1", "text": clean_speech(f"{subj['short']} Kapitel {lesson['num']}: {lesson['title']}.", 110), "gap": 0.22},
        {"id": "h2", "text": clean_speech(lesson.get("subtitle", ""), 130), "gap": 0.30},
        {"id": "h3", "text": clean_speech("Lass uns alle Begriffe und Formeln sauber Schritt für Schritt durchgehen.", 120), "gap": 0.32},
        {"id": "d1", "text": clean_speech(s0_b or summ.get("tldr", ""), 165), "gap": 0.26},
        {"id": "d2", "text": formula_line, "gap": 0.32},
        {"id": "d3", "text": clean_speech(s1_b or summ.get("merke", ""), 165), "gap": 0.34},
        {"id": "t1", "text": "Achtung, genau hier lauert die typische Klausurfalle:", "gap": 0.20},
        {"id": "t2", "text": clean_speech(summ.get("trap", summ.get("merke", "")), 170), "gap": 0.36},
        {"id": "p1", "text": clean_speech(summ.get("merke", lesson["title"]), 145), "gap": 0.42},
        {"id": "tip", "text": clean_speech(f"Konkretes Beispiel: {summ.get('example', summ.get('tldr', ''))}", 170), "gap": 0.32},
        {"id": "out", "text": "Schau dir unten alle Abkürzungen und Formeln im Detail an und teste dich direkt im Quiz.", "gap": 0.75},
    ]
    for ln in lines:
        ln["emph"] = pick_emph(ln["text"])

    # Build Beat 2 visual card HTML (Formula Visual Blocks if formula exists, else crisp Concept Cards!)
    if vforms:
        vf = vforms[0]
        chips = "".join([
            f'<div style="padding:12px 18px; border-radius:14px; background:{"#141413" if p.get("role")=="result" else (brand+"1c" if p.get("role")=="accent" else "#F0EEE6")}; color:{"#FFFDF8" if p.get("role")=="result" else "#141413"}; border:2px solid {brand if p.get("role") in ("accent","highlight") else "#D9D2BF"}; font-weight:800; font-size:24px;">{html.escape(p["text"])}</div>'
            for p in vf.get("parts", [])[:6]
        ])
        vars_html = "".join([
            f'<div style="display:flex; gap:12px; align-items:baseline; font-size:22px; line-height:1.28;"><span style="padding:4px 12px; border-radius:10px; background:{brand}; color:#FFFDF8; font-weight:900; flex-shrink:0;">{html.escape(v["sym"])}</span><span style="font-weight:700; color:#141413;">{html.escape(short_display(v["name"] + ": " + v["desc"], 68))}</span></div>'
            for v in vf.get("variables", [])[:3]
        ])
        diag_title = short_display(vf["title"], 38)
        diag_html = f"""
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:12px; margin-bottom:20px;">{chips}</div>
        <div style="display:flex; flex-direction:column; gap:12px; padding:18px 20px; border-radius:18px; background:#F0EEE6; border:2px solid #D9D2BF;">{vars_html}</div>
        """
    else:
        bullets_show = []
        for sc in scenes[:2]:
            for b in (sc.get("bullets") or [])[:2]:
                bullets_show.append(short_display(b, 76))
        rows = "".join([
            f'<div style="padding:14px 18px; border-radius:16px; background:{"#F0EEE6" if i%2 else brand+"16"}; border-left:8px solid {brand if i%2==0 else "#141413"}; font-size:23px; font-weight:700; color:#141413; line-height:1.25;">{html.escape(b)}</div>'
            for i, b in enumerate(bullets_show[:3])
        ])
        diag_title = short_display(s0.get("title") or lesson["title"], 36)
        diag_html = f'<div style="display:flex; flex-direction:column; gap:12px; margin-top:14px;">{rows}</div>'

    punch_word = short_display(lesson["title"].split(":")[0].split("&")[0].strip(), 22)
    return {
        "id": lesson["id"],
        "series": f"OTH CLUB · {subj['short']} KAPITEL #{lesson['num']}",
        "brand": brand,
        "brand_d": brand_d,
        "q_from": f"{subj['short']} · LEKTION {lesson['num']}",
        "q_top": html.escape(short_display(lesson["title"], 68)),
        "q_ans": html.escape(short_display(lesson.get("subtitle", ""), 82)),
        "stamp": "✓ SCHRITT FÜR SCHRITT!",
        "stamp_bg": "#15803D",
        "diag_title": html.escape(diag_title),
        "diag_html": diag_html,
        "trap_kicker": f"{subj['short']} KLAUSURFALLE",
        "trap_main": html.escape(short_display(summ.get("trap", summ.get("merke", "")), 72)),
        "trap_badge": html.escape(short_display(summ.get("formula", "Sicher punkten!"), 44)),
        "punch_label": f"{subj['short']} MERKSATZ",
        "punch_word": html.escape(punch_word),
        "tip_title": html.escape(f"{subj['short']} #{lesson['num']} Check"),
        "tip_line": html.escape(short_display(summ.get("merke", lesson["title"]), 64)),
        "lines": lines,
    }


def probe_dur(p: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(p)],
        capture_output=True, text=True
    )
    return float(r.stdout.strip())


async def synth_episode_audio(ep: dict, proj_dir: Path, sem: asyncio.Semaphore) -> dict:
    assets = proj_dir / "assets"
    assets.mkdir(parents=True, exist_ok=True)
    for fname in ["clawd.js", "gsap.min.js", "bgm.wav"]:
        dst = assets / fname
        if not dst.exists():
            shutil.copy(REF_ASSETS / fname, dst)
    if not (assets / "fonts").exists():
        shutil.copytree(REF_ASSETS / "fonts", assets / "fonts", dirs_exist_ok=True)
    if not (assets / "sfx").exists():
        shutil.copytree(REF_ASSETS / "sfx", assets / "sfx", dirs_exist_ok=True)

    tmp_dir = proj_dir / ".tmp_vo"
    tmp_dir.mkdir(exist_ok=True)
    lead = 0.35
    cursor = lead
    timeline_lines = []
    concat_parts = []

    lead_wav = tmp_dir / "00_lead.wav"
    subprocess.run(["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(lead), str(lead_wav)], capture_output=True, check=True)
    concat_parts.append(lead_wav)

    # Synthesize lines concurrently per episode
    async def synth_one_line(idx, line):
        mp3_p = tmp_dir / f"{idx+1:02d}_{line['id']}.mp3"
        wav_p = tmp_dir / f"{idx+1:02d}_{line['id']}.wav"
        words_rel = []
        async with sem:
            for attempt in range(3):
                try:
                    comm = edge_tts.Communicate(line["text"], VOICE, rate=RATE, pitch=PITCH)
                    words_rel = []
                    with open(mp3_p, "wb") as f:
                        async for chunk in comm.stream():
                            if chunk["type"] == "audio":
                                f.write(chunk["data"])
                            elif chunk["type"] == "WordBoundary":
                                s_sec = chunk["offset"] / 10_000_000.0
                                d_sec = chunk["duration"] / 10_000_000.0
                                words_rel.append({"w": chunk["text"], "s": s_sec, "e": s_sec + d_sec})
                    if mp3_p.exists() and mp3_p.stat().st_size > 400:
                        break
                except Exception:
                    if attempt == 2:
                        raise
                    await asyncio.sleep(1.5)
        subprocess.run(["ffmpeg", "-y", "-i", str(mp3_p), "-ar", "24000", "-ac", "1", str(wav_p)], capture_output=True, check=True)
        return idx, line, wav_p, probe_dur(wav_p), words_rel

    results = await asyncio.gather(*[synth_one_line(i, l) for i, l in enumerate(ep["lines"])])
    results.sort(key=lambda x: x[0])

    for idx, line, wav_p, dur, words_rel in results:
        if words_rel:
            words = [{"w": w["w"], "s": round(cursor + w["s"], 3), "e": round(cursor + w["e"], 3)} for w in words_rel]
        else:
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

    lst = tmp_dir / "concat.txt"
    lst.write_text("\n".join([f"file '{p.resolve()}'" for p in concat_parts]), encoding="utf-8")
    subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(assets / "voice.wav")], capture_output=True, check=True)
    shutil.rmtree(tmp_dir, ignore_errors=True)

    total = round(cursor + 0.5, 2)
    timeline = {"total": total, "lines": timeline_lines}
    (assets / "timeline.js").write_text(f"window.TIMELINE = {json.dumps(timeline, ensure_ascii=False)};\n", encoding="utf-8")
    return timeline


def build_html(ep: dict, timeline: dict) -> str:
    total = timeline["total"]
    by_id = {l["id"]: l for l in timeline["lines"]}
    t_h1 = by_id["h1"]["start"]
    t_h2 = by_id["h2"]["start"]
    t_h3 = by_id["h3"]["start"]
    t_d1 = by_id["d1"]["start"]
    t_t1 = by_id["t1"]["start"]
    t_p1 = by_id["p1"]["start"]
    t_tip = by_id["tip"]["start"]
    t_out = by_id["out"]["start"]

    rots = ["-1.2deg", "1.0deg", "-0.8deg", "1.1deg", "-1.0deg", "0.7deg"]
    caps_html = ""
    for i, l in enumerate(timeline["lines"]):
        rot = rots[i % len(rots)]
        emph_norm = l["emph"].lower().strip(".,!?:;")
        # Dynamically scale font size for longer natural explanations so captions NEVER overflow!
        fsize = 44 if len(l["text"]) > 75 else (48 if len(l["text"]) > 50 else 52)
        spans = []
        for wi, w in enumerate(l["words"]):
            wn = w["w"].lower().strip(".,!?:;")
            is_emph = emph_norm and wn == emph_norm
            style = f' style="color:{ep["brand"]};"' if is_emph else ""
            spans.append(f'<span class="cw" id="cw-{l["id"]}-{wi}"{style}>{html.escape(w["w"])}</span>')
        caps_html += f'<div class="cap" id="cap-{l["id"]}" style="--r:{rot}"><div class="cap-in" style="font-size:{fsize}px;">{" ".join(spans)}</div></div>\n'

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
html, body {{ width:720px; height:1280px; overflow:hidden; background:var(--paper); }}
#root {{ position:relative; width:1080px; height:1920px; transform:scale(0.666667); transform-origin:top left; overflow:hidden; background:var(--paper); font-family:var(--sans); color:var(--ink); }}
.abs {{ position:absolute; }}
.paper {{ background:var(--card); border-radius:26px; box-shadow:var(--shadow); }}
.serif {{ font-family:var(--serif); }}

#sky {{ position:absolute; inset:0; background:radial-gradient(120% 70% at 50% 25%, #F7F5EE 0%, var(--paper) 62%, #E8E3D6 100%); }}
#sun {{ left:770px; top:300px; width:185px; height:185px; border-radius:50%; background:var(--sun); box-shadow:0 0 0 28px rgba(242,201,168,0.28); }}
.hill {{ position:absolute; background:var(--paper-3); border-radius:50% 50% 0 0; opacity:0.55; }}
.ground {{ position:absolute; left:-200px; top:1290px; width:1600px; height:700px; background:var(--paper-2); border-top-left-radius:55% 44px; border-top-right-radius:55% 44px; box-shadow:inset 0 12px 0 rgba(255,253,248,0.65); }}

#series {{ position:absolute; top:210px; left:0; right:0; display:flex; justify-content:center; z-index:40; }}
#series .pill {{ display:flex; align-items:center; gap:14px; padding:14px 28px; background:var(--card); border-radius:999px; box-shadow:var(--shadow); font-weight:800; font-size:24px; letter-spacing:0.11em; text-transform:uppercase; color:var(--ink); }}
#series .dot {{ width:16px; height:16px; background:var(--brand); border-radius:4px; }}

.prop-card {{ position:absolute; left:86px; right:86px; top:410px; padding:40px; opacity:0; z-index:15; }}
.stamp {{ position:absolute; right:-16px; bottom:-22px; padding:14px 26px; border-radius:16px; font-weight:900; font-size:26px; color:#FFFDF8; box-shadow:var(--shadow); opacity:0; }}

#stacks {{ position:absolute; left:80px; right:80px; top:510px; height:640px; display:flex; align-items:flex-end; justify-content:space-around; opacity:0; z-index:12; }}
.stack-col {{ width:135px; display:flex; flex-direction:column-reverse; gap:6px; }}
.book {{ height:34px; border-radius:8px; box-shadow:0 3px 0 rgba(60,40,20,0.12); }}

#punch-screen {{ position:absolute; inset:0; background:var(--brand); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:80px; opacity:0; z-index:35; }}

.clawd {{ position:absolute; left:375px; top:1055px; width:330px; height:284px; z-index:25; }}
.clawd-svg {{ width:100%; height:100%; overflow:visible; filter:drop-shadow(0 12px 10px rgba(70,35,15,0.22)); }}
.clawd-shadow {{ fill:rgba(60,40,20,0.16); }}

#captions {{ position:absolute; left:0; right:0; top:1395px; height:280px; pointer-events:none; z-index:45; }}
.cap {{ position:absolute; left:56px; right:56px; top:0; display:flex; justify-content:center; opacity:0; }}
.cap-in {{ display:inline-block; max-width:960px; text-align:center; padding:16px 30px 20px; background:var(--card); border-radius:20px; box-shadow:var(--shadow); transform:rotate(var(--r)); font-weight:800; line-height:1.18; letter-spacing:-0.02em; color:var(--ink); }}
.cw {{ opacity:0.28; }}

#grain {{ position:absolute; inset:0; pointer-events:none; opacity:0.18; z-index:50; background-image:radial-gradient(rgba(90,70,45,0.12) 1px, transparent 0); background-size:18px 18px; }}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="720" data-height="1280">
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

  <!-- BEAT 1: CHAPTER HOOK CARD -->
  <div id="card-hook" class="paper prop-card">
    <div style="font-size:22px; font-weight:800; color:var(--ink-2); letter-spacing:0.08em; margin-bottom:20px;">● {ep["q_from"]}</div>
    <div style="background:var(--brand); color:#FFFDF8; padding:24px 30px; border-radius:22px 22px 6px 22px; font-size:34px; font-weight:700; line-height:1.25; margin-left:30px;">
      {ep["q_top"]}
    </div>
    <div id="hook-ans" style="background:var(--paper); color:var(--ink); padding:24px 30px; border-radius:22px 22px 22px 6px; font-size:29px; font-weight:700; line-height:1.28; margin-top:20px; margin-right:36px; border-bottom:4px solid var(--brand); opacity:0;">
      {ep["q_ans"]}
    </div>
    <div id="hook-stamp" class="stamp" style="background:{ep["stamp_bg"]};">{ep["stamp"]}</div>
  </div>

  <!-- BEAT 2: FORMULA & CONCEPT VISUALIZER CARD -->
  <div id="card-diag" class="paper prop-card" style="top:385px;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:10px;">
      <span class="serif" style="font-size:38px; font-weight:700; color:var(--ink); line-height:1.1;">{ep["diag_title"]}</span>
      <span style="padding:8px 16px; border-radius:999px; background:var(--paper); font-size:18px; font-weight:800; color:var(--brand); flex-shrink:0;">FORMEL &amp; KERN</span>
    </div>
    {ep["diag_html"]}
  </div>

  <!-- BEAT 3: PAPER STACKS + DARK KLAUSURFALLE CARD -->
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

  <div id="card-trap" class="prop-card" style="top:505px; background:#141413; color:#FFFDF8; border-radius:26px; box-shadow:0 28px 50px rgba(20,20,19,0.42);">
    <div style="font-size:22px; font-weight:800; letter-spacing:0.12em; color:#94A3B8;">{ep["trap_kicker"]}</div>
    <div style="font-size:38px; font-weight:800; line-height:1.2; margin-top:14px;">{ep["trap_main"]}</div>
    <div id="trap-badge" class="stamp" style="background:#15803D; opacity:1; position:relative; display:inline-block; right:0; bottom:0; margin-top:22px; font-size:22px;">✓ {ep["trap_badge"]}</div>
  </div>

  <!-- BEAT 4: FULL-BLEED PUNCH SCREEN -->
  <div id="punch-screen">
    <div style="font-size:28px; font-weight:800; letter-spacing:0.18em; color:rgba(255,253,248,0.82);">{ep["punch_label"]}</div>
    <div id="punch-word" class="serif" style="font-style:italic; font-size:108px; font-weight:700; color:#FFFDF8; margin-top:24px; line-height:1.08;">{ep["punch_word"]}</div>
  </div>

  <!-- BEAT 5: FLOS KLAUSUR-TIPP CARD -->
  <div id="card-tip" class="paper prop-card" style="top:450px; padding:44px;">
    <div style="font-size:22px; font-weight:800; letter-spacing:0.12em; color:var(--ink-2);">FLOS KLAUSUR-TIPP</div>
    <div class="serif" style="font-size:58px; font-weight:700; color:var(--ink); line-height:1.08; margin-top:10px;">{ep["tip_title"]}</div>
    <div style="display:flex; align-items:flex-start; gap:18px; margin-top:26px; font-size:30px; font-weight:700; color:var(--ink); line-height:1.25;">
      <span id="tip-check" style="width:44px; height:44px; border-radius:12px; border:4px solid var(--brand); display:inline-flex; align-items:center; justify-content:center; color:var(--brand); font-weight:900; flex-shrink:0;">✓</span>
      <span>{ep["tip_line"]}</span>
    </div>
    <svg id="lupe" width="105" height="105" viewBox="0 0 110 110" style="position:absolute; right:38px; bottom:-32px;">
      <circle cx="44" cy="44" r="28" fill="#FFFDF8" fill-opacity="0.7" stroke="#141413" stroke-width="9"/>
      <line x1="65" y1="65" x2="96" y2="96" stroke="#141413" stroke-width="12" stroke-linecap="round"/>
    </svg>
  </div>

  <div class="clawd" id="clawd"></div>

  <div id="captions" class="clip" data-start="0" data-duration="{total}" data-track-index="12">
    {caps_html}
  </div>

  <div id="grain"></div>

  <audio id="vo" class="clip" src="assets/voice.wav" data-start="0" data-volume="1" data-track-index="20"></audio>
  <audio id="bgm" class="clip" src="assets/bgm.wav" data-start="0" data-duration="{min(total, 42.8)}" data-volume="0.13" data-fade-in="0.6" data-fade-out="1.2" data-track-index="21"></audio>
  <audio id="sfx1" class="clip" src="assets/sfx/pop.wav" data-start="{t_h1}" data-volume="0.52" data-track-index="22"></audio>
  <audio id="sfx2" class="clip" src="assets/sfx/stamp.wav" data-start="{t_h3}" data-volume="0.6" data-track-index="23"></audio>
  <audio id="sfx3" class="clip" src="assets/sfx/whoosh.wav" data-start="{t_d1}" data-volume="0.52" data-track-index="24"></audio>
  <audio id="sfx4" class="clip" src="assets/sfx/paper.wav" data-start="{t_t1}" data-volume="0.58" data-track-index="25"></audio>
  <audio id="sfx5" class="clip" src="assets/sfx/ding.wav" data-start="{t_p1}" data-volume="0.58" data-track-index="26"></audio>
  <audio id="sfx6" class="clip" src="assets/sfx/sparkle.wav" data-start="{t_tip}" data-volume="0.52" data-track-index="27"></audio>
</div>

<script>
window.EP_CHARACTER = "flo";
const {{ E, create, A, S }} = window.ClawdWorld;
const T = window.TIMELINE;
const tl = gsap.timeline({{ paused: true }});

const flo = create(document.getElementById("clawd"), {{ character: "flo", color: "{ep["brand"]}" }});
const allWords = T.lines.flatMap((l) => l.words);

A.breathe(tl, flo, 0, T.total);
A.talk(tl, flo, allWords, 0.95);
for (let bt = 3.2; bt < T.total - 2; bt += 4.3) A.blink(tl, flo, bt);
tl.fromTo("#cloud1", {{ x: -40 }}, {{ x: 660, duration: T.total, ease: "none" }}, 0);

tl.fromTo("#clawd", {{ x: 480 }}, {{ x: 0, duration: 1.0, ease: E.soft }}, 0.1);
A.hop(tl, flo, 0.25, 110, 0.44);

S.pop(tl, "#card-hook", {t_h1}, {{ rot: -1.1, y: 40 }});
S.pop(tl, "#hook-ans", {t_h2}, {{ rot: 0, y: 20 }});
A.eyes(tl, flo, {t_h2}, "wide");
S.pop(tl, "#hook-stamp", {t_h3}, {{ rot: -3.5, from: 1.6, y: -20 }});
A.hop(tl, flo, {t_h3}, 85, 0.36);
A.eyes(tl, flo, {t_h3} + 0.4, "open");

S.out(tl, "#card-hook", {t_d1} - 0.35, {{ y: -40 }});
S.pop(tl, "#card-diag", {t_d1}, {{ rot: 0.7, y: 50 }});
A.eyes(tl, flo, {t_d1}, "happy");
A.hop(tl, flo, {t_d1} + 0.2, 75, 0.34);

S.out(tl, "#card-diag", {t_t1} - 0.35, {{ y: -40 }});
tl.fromTo("#stacks", {{ opacity: 0, y: 80 }}, {{ opacity: 1, y: 0, duration: 0.6, ease: E.soft }}, {t_t1} - 0.1);
S.pop(tl, "#card-trap", {t_t1} + 0.25, {{ rot: -2.2, from: 0.78, y: 60 }});
A.eyes(tl, flo, {t_t1}, "wide");

tl.fromTo("#punch-screen", {{ opacity: 0, scale: 1.08 }}, {{ opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }}, {t_p1});
tl.fromTo("#punch-word", {{ opacity: 0, y: 50 }}, {{ opacity: 1, y: 0, duration: 0.5, ease: E.pop }}, {t_p1} + 0.18);
tl.to("#punch-screen", {{ opacity: 0, duration: 0.35, ease: "power2.in" }}, {t_tip} - 0.3);
tl.set(["#stacks", "#card-trap"], {{ opacity: 0 }}, {t_tip} - 0.25);

S.pop(tl, "#card-tip", {t_tip}, {{ rot: -0.8, y: 40 }});
tl.fromTo("#lupe", {{ rotation: -22, scale: 0.7 }}, {{ rotation: 6, scale: 1, duration: 0.7, ease: E.pop }}, {t_tip} + 0.4);
A.eyes(tl, flo, {t_tip}, "happy");
A.eyes(tl, flo, {t_out}, "wink");
A.wave(tl, flo, {t_out}, 3, "R");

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


async def upgrade_explainer_voices():
    import importlib.util
    spec = importlib.util.spec_from_file_location("gen_exp", ROOT / "scripts/generate_simpleclub_explainers.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    sem = asyncio.Semaphore(8)

    async def one(lid, txt):
        async with sem:
            for attempt in range(3):
                try:
                    c = edge_tts.Communicate(txt, VOICE, rate=RATE, pitch=PITCH)
                    out = OUT_EXPL / f"{lid}.mp3"
                    await c.save(str(out))
                    if out.exists() and out.stat().st_size > 1000:
                        return
                except Exception:
                    if attempt == 2:
                        raise
                    await asyncio.sleep(1.5)

    # Keep newly generated ups-5.mp3 Cash-Flow-Spezial script!
    items = [(lid, txt) for lid, txt in mod.LESSON_SCRIPTS.items() if lid != "ups-5"]
    await asyncio.gather(*[one(lid, txt) for lid, txt in items])
    durations = {lid: round(probe_dur(OUT_EXPL / f"{lid}.mp3"), 2) for lid in mod.LESSON_SCRIPTS}
    (OUT_EXPL / "durations.json").write_text(json.dumps(durations, indent=2))
    print(f"[OK] Upgraded {len(items)} lesson explainers to natural unshifted {VOICE} (+0%, +0Hz)!")


def render_one_reel(ep_id: str) -> str:
    proj = VID_ROOT / ep_id
    out_mp4 = OUT_LESSONS / f"{ep_id}-reel.mp4"
    print(f"[RENDER START] {ep_id} -> {out_mp4.name}", flush=True)
    subprocess.run(
        ["npx", "--yes", "hyperframes@0.9.107", "render", "-o", str(out_mp4), "--fps", "24", "--crf", "27"],
        cwd=str(proj),
        check=True,
    )
    mb = out_mp4.stat().st_size / (1024 * 1024)
    return f"{out_mp4.name} ({mb:.2f} MB)"


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--batch", choices=["core", "rest", "all"], default="core")
    parser.add_argument("--voices", action="store_true")
    parser.add_argument("--render-only", action="store_true")
    args = parser.parse_args()

    subjects = json.loads(LESSONS_JSON.read_text(encoding="utf-8"))
    all_eps = []
    for s in subjects:
        for l in s["lessons"]:
            all_eps.append(build_lesson_episode(s, l))

    core_ids = {"wp-1", "wp-2", "wp-3", "wp-4", "wp-5", "wp-6", "ups-5"}
    if args.batch == "core":
        target_eps = [e for e in all_eps if e["id"] in core_ids]
    elif args.batch == "rest":
        target_eps = [e for e in all_eps if e["id"] not in core_ids]
    else:
        target_eps = all_eps

    if args.voices:
        await upgrade_explainer_voices()

    if not args.render_only:
        sem = asyncio.Semaphore(10)
        for ep in target_eps:
            proj = VID_ROOT / ep["id"]
            proj.mkdir(parents=True, exist_ok=True)
            (proj / "hyperframes.json").write_text(
                json.dumps({"entry": "index.html", "width": 720, "height": 1280, "fps": 24}, indent=2)
            )
            tl = await synth_episode_audio(ep, proj, sem)
            (proj / "index.html").write_text(build_html(ep, tl), encoding="utf-8")
            print(f"[PREP] {ep['id']} ({tl['total']}s)", flush=True)
    else:
        for ep in target_eps:
            proj = VID_ROOT / ep["id"]
            (proj / "hyperframes.json").write_text(
                json.dumps({"entry": "index.html", "width": 720, "height": 1280, "fps": 24}, indent=2)
            )
            tl_js = (proj / "assets/timeline.js").read_text(encoding="utf-8")
            tl = json.loads(tl_js.split("window.TIMELINE = ", 1)[1].rstrip(";\n "))
            (proj / "index.html").write_text(build_html(ep, tl), encoding="utf-8")

    # Render sequentially so HyperFrames gets exclusive Apple Silicon GPU access (fast & rock-solid!)
    for ep in target_eps:
        res = render_one_reel(ep["id"])
        print(f"[RENDERED] {res}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
