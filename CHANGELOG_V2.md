# Study Hub — Changelog

## v0.9.0 (15.12.2026) — Overdrive Feature Polish
- Einheitliches Branding als **Study Hub** mit semantischer Vorab-Versionierung (`v0.9.0`).
- Interaktiver Changelog direkt im Info-Bereich (`#view-info`, `#info-changelog-select`) mit Versionsauswahl (`v0.9.0`, `v0.8.0`, `v0.7.0`, `v0.6.0`, `v0.5.0`, `all`).
- Feinschliff an Lern-Modi, UI-Übergängen und Hilfetexten.

## v0.8.0 (15.12.2026) — Deep-Learning-Lernbereiche, WS2026/27-Kalender, Pflicht-Login & Auto-Sync, AES-256-GCM-Chat & Schwarzes Brett

### 1. Neue Deep-Learning-Lernbereiche & Fach-Audits (`9011`–`9016`)
- **Zentrale Lern-Engine (`core/deep-learning-engine.js`, `#view-learn`):**
  - 5 Lernmodi pro Fach: **Verstehen / Lernpfad** (Intuition → Formal → Beispiel → Klausurfalle, Worked Examples, Feynman-Checks), **Gezielt üben**, **Prüfungs-Simulator**, **Spaced-Repetition-Queue (SM-2)** und **Spickzettel & Fach-Trainer**.
  - Mastery-Übersicht (*Offen → Gelesen → Verstanden → Klausurready*), „Nächster 15-Minuten-Schritt“ auf dem Dashboard und transparente Quellen-Badges.
- **9011 GdI (`subjects/gdi/gdi-data.js`, `subjects/gdi/learning-hub.js`):** 240 Aufgaben auditiert/ergänzt (`gdi-233`..`240`), 7 Kapitel, Zahlensystem-/2K-/IEEE-754-Rechner, KV-Diagramm-Helfer & druckbarer A4-Spickzettel-Builder.
- **9012 SOOP (`subjects/soop/exercises.js`, `probeklausuren.js`, `learning-hub.js`):** Abgleich mit GitLab-Skript (`01`–`10`), Übungen (`01`–`09`), Lösungen (`01`–`06`), Praktikum, Vorlesungscode & Probeklausur; 220 Aufgaben (`ex-klausur-41`..`52`), Stack/Heap-Tracer, Bug-Hunt mit IDE-Link & 90-Min.-Probeklausur-Modus.
- **9013 MCI (`subjects/mci/mci-data.js`, `subjects/mci/learning-hub.js`):** 230 Aufgaben (`mci-223`..`230`), 6 Kapitel, interaktiver Nielsen- & ISO-9241-110-Heuristik-Checker, Gestaltgesetze-Galerie, Methoden-Kompass & Projektarbeit-Leitfaden (28.02.2027).
- **9014 E-Gov (`subjects/egov/egov-data.js`, `subjects/egov/learning-hub.js`):** 212 Aufgaben auditiert, 9 Kapitel, Vergleichsmatrizen, Prozess-Flows & authentischer E-Testat-Simulator (60 Min., 50 Single-Choice-Fragen, ohne Hilfsmittel).
- **9015 BWL (`subjects/bwl/bwl-data.js`, `subjects/bwl/learning-hub.js`):** Aufgaben auditiert, 7 Kapitel, interaktive Schritt-für-Schritt-Rechen-Walkthroughs (DB, BEP, Wirtschaftlichkeit, ABC, Andler, Bilanz) & Formelsammlung.
- **9016 Mathe (`subjects/mathe/mathe-data.js`, `subjects/mathe/learning-hub.js`):** 215 Aufgaben (`m-211`..`215`), KaTeX-Rendering, Beweis-Baukasten, Wahrheitstabellen-Tool & interaktiver Dijkstra-Stepper.

## 2. Kalender & Prüfungstermine (`core/calendar-stats.js`)
- Alle 6 verifizierten WS2026/27-Prüfungen (`9011`–`9016`), 28 Fristen, FKU-Wochenkalender, Prüfungsregeln und 18 Lern-Meilensteine (`-28d`, `-14d`, `-3d`).
- Monats-, Wochen- und Countdown-Ansicht, Event-Detail-Modal inkl. erlaubter Hilfsmittel & „Jetzt lernen“-Link sowie `.ics`-Export.

## 3. Pflicht-Login, Realtime Auto-Sync, Presence & Verschlüsselter Chat
- **Auth-Gate (`core/profile-engine.js`):** Kein Gast-/Standardprofil; Login per Name/Matrikelnummer + 4-stelliger PIN (SHA-256-Hash mit Salt), automatische Legacy-Migration.
- **Realtime Auto-Sync (`core/cloud-sync.js`):** Automatisches Laden & debounced Auto-Save über Firebase RTDB (`/profiles/<key>.json`), SSE + Polling-Fallback + `BroadcastChannel`, Live-Status-Pill (`#cloud-sync-pill`).
- **Community & Verschlüsselung (`core/social-hub.js`, `core/group-notes.js`, `#view-community`):** Live-Online-Leiste (`#online-bar`), klickbare Profile inkl. Matrikelnummer, Schwarzes Brett, AES-256-GCM-verschlüsselte 1:1 DMs & Gruppen-Chats (Web Crypto API, kein Klartext in Firebase).

## 4. UI-Feinschliff & Bugfixes (`core/v2-polish.css`, `core/themes.css`, `index.html`, `core/podcast-player.js`)
- Bestehendes Design (Miami & Standard Themes) 1:1 beibehalten.
- Behoben: verirrtes `Aufgabe 1`-IDE-Panel außerhalb von `#view-workspace` (`</section>`-Fix in `index.html`), eingeklappte Sidebar-Lücke, Toast/`?`-Kollision, Mobile-390px-Modal-Overflow, `System.in`-Textarea-Höhe, `soop-vl-01.mp3`-404 im Podcast-Player.

## 5. Bekannte fehlende/ausgeschlossene Quellen
- `9014_Einfuehrung_E-Government/videos/E-Partizipation_1_3.mp4` (>100 MB GitHub-Limit)
- `9015_Betriebswirtschaftslehre/Santiago_Chile_1_1.pptx` (Duplikat)
- 3 nicht auflösbare `9011`-YouTube-Playlists & `NnPpFnqID4M` (keine Untertitel)
