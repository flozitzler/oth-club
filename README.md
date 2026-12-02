# 🎓 OTH Club — Interaktive Lern-App (7. Semester OTH Regensburg)

> **Live-App direkt im Browser öffnen (kein Login nötig):**  
> 👉 **[https://flozitzler.github.io/oth-club/](https://flozitzler.github.io/oth-club/)**

**OTH Club** bündelt den gesamten Prüfungsstoff aller 5 Module im 7. Semester Betriebswirtschaft an der **OTH Regensburg** in einer schnellen, gamifizierten Web-App (installierbar als Desktop- & Handy-App via PWA).

---

## ✨ Features

- **5 komplette Prüfungsfächer (30 Lektionen):**
  - **WP** — Wirtschaftspolitik *(Prof. Dr. Alexander Ruddies)*: Marktversagen, Pigou/Coase, Phillips-Kurve, Keynes/Neoklassik, IS-LM, AS-AD, Fiskalregeln & EZB-Geldpolitik
  - **IUF** — Internationale Unternehmensführung *(Prof. Dr. Nina Leffers & Prof. Dr. Claudia Wörz-Hackenberg)*: Bayer DSO, Bleicher, Fiedler, DuPont/CAPM/EVA/DCF, Governance/ESG, Strategie (Kap. 5) & Organisation/Mintzberg/DEI
  - **PRM** — Project Management *(Prof. Dr. Sabine Jaritz)*: Stacey, Gemino 2021, Agile Tree, Scrum/Velocity, Kanban/Scrumban, ADKAR, OKR, Earned Value, NPV, Design Thinking (Prof. Chow) & Standards + **Open-Book-Schnellsuche**
  - **CC** — Corporate Communications *(Prof. Dr. Claudia Wörz-Hackenberg)*: Identity/Image/Reputation, Salience Model, Issues & Crisis, Mis-/Disinformation, AI, CSR/ESG/Greenhushing, Employee & Intercultural CC
  - **UPS** — Unternehmensplanspiel *(TOPSIM General Management)*: Bilanz, GKV/UKV, Herstellkosten/Lager, Deckungsbeitragsrechnung (DB I–V + VHB), Cash-Flow & Belbin-Teamrollen
- **✏️ WP Zeichen-Trainer (9 geprüfte Klausur-Graphen):** Freihand-Canvas (Maus, Trackpad, Touch, Apple Pencil), korrigiertes Lehrbuch-Overlay mit Transparenzregler, 5-Punkte-Selbstcheck & Wirkungsketten-Puzzle.
- **🔥 Swipe-Karteikarten („Tinder-Modus“):** 85+ Merksatz-, Formel- & Klausurfallen-Karten mit Spaced Repetition (`Space`, `←`, `→` oder Wischgeste).
- **⚡ Klausur-Sprint (Überlebensmodus):** 3 Herzen, 22-Sekunden-Countdown, Combo-Multiplikator (bis 3× XP), Highscore & Kommilitonen-Challenge.
- **🎧 6 Dialog-Podcasts für unterwegs (~60 Min):** Alle 5 Fächer plus Spezialfolge *Deckungsbeitragsrechnung* zum Streamen oder MP3-Download.
- **🎯 Tagesziel (100 XP), Streak, Fokus-Timer (15/25 Min) & Sound-FX.**
- **🛡️ Geschützter Admin-Bereich (`#admin`):** Interne Statistik-Datenbank mit CSV/JSON-Export und optionaler Firebase-Firestore-Cloud-Anbindung.

---

## 📱 Als App auf Handy oder Desktop installieren (PWA)

1. Öffne **[https://flozitzler.github.io/oth-club/](https://flozitzler.github.io/oth-club/)** in Chrome, Edge oder Safari.
2. Klicke auf **„Als App installieren“** (Desktop-Adressleiste) bzw. **Teilen → „Zum Home-Bildschirm“** (iPhone/Android).

## 🖥️ Mac-App (Electron)

Der Ordner [`desktop/`](desktop/) enthält eine kleine Electron-Hülle, die die Live-Seite in einem eigenen App-Fenster öffnet.

```bash
cd desktop
npm install
npm run dist     # erzeugt dist/OTH-Club-arm64-mac.zip (Apple Silicon) und dist/OTH-Club-x64-mac.zip (Intel)
```

Die App ist nicht von Apple signiert. Nach dem Entpacken einmal im Terminal ausführen:

```bash
xattr -cr "OTH Club.app" && codesign --force --deep -s - "OTH Club.app"
```

---

## 🛠️ Lokale Entwicklung

```bash
npm install
npm run dev      # Startet lokalen Dev-Server
npm run build    # Baut Produktions-Bundle in dist/
```

---

*Hinweis:* Dieses Repository enthält ausschließlich eigenständig erstellte Lernzusammenfassungen, interaktive Diagramme, Übungsaufgaben und Audio-Erklärclips – keine urheberrechtlich geschützten Original-Vorlesungsfolien (diese liegen auf ELO der OTH Regensburg).
