# 01 — SOOP (Java) · Fach-Übersicht & Quellenverzeichnis

## 1. Fach-Steckbrief & Exakte Kennzahlen

| Merkmal | Wert |
|---|---|
| **Fach** | SOOP (Strukturierte und Objektorientierte Programmierung, Java) |
| **Modul-ID** | `soop-java` (`subjects/soop/module.js`, Modus: `code-java`) |
| **Physische PDFs (`slides/soop/`)** | **4 PDFs** (`soop-theorie.pdf`, `soop-aufgaben-loesungen.pdf`, `soop-probeklausur.pdf`, `soop-klausur.pdf`) |
| **Physische MP3s (`audio/`)** | **0 MP3s** (Audio-Briefings laufen über Browser-TTS via `podcastScript` in `lectures.js`) |
| **Vorlesungen (`VL 01`–`VL 08`)** | **8 Vorlesungen** (Skript Kap. 01–08) |
| **Übungsblätter (`soop-uebungen.js`)** | **11 Übungsblätter** (Üb 01–11) |
| **Übungsaufgaben (`exercises.js`)** | **208 Aufgaben** (Testat 1: 46, Testat 2: 42, Testat 3: 40, Testat 4: 40, Klausur: 40) |
| **Probe-Testate (`probe-testate.js`)** | **40 Durchläufe** (4 Testate × 10 Durchläufe: 2× Leicht, 4× Mittel, 4× Schwer · 25 Min · 0–100 Pkt.) |
| **Probeklausuren (`probeklausuren.js`)** | **40 Probeklausuren** (Stufe 1–10 × 4 Varianten A–D, inkl. Probeklausur Richter, 2024 & 2025) |
| **Miniprojekte (`miniprojekte.js`)** | **4 Miniprojekte** (MP1–MP4 mit JACK-Checks, Einzel-Scanner- & ArrayList-Verbot) |
| **Lernzettel & Karteikarten** | `cheatsheet.js` (inkl. Pyramiden-Konfigurator) & `flashcards.js` (**240 Karteikarten**) |
| **Glossar & Spezial-Tools** | `core/glossary-data.js`, `core/alt-solutions.js`, `core/jack2-pipeline.js` (Java-IDE / JACK-Simulator) |

---

## 2. Tabelle 1: Physisch abgelegte Quelldateien (`slides/soop/`)

| # | Dateiname | Sprechender Name | Steckbrief-Link |
|---|---|---|---|
| 1 | [`soop-theorie.pdf`](../../slides/soop/soop-theorie.pdf) | SOOP Theorie-Skript (Kap. 01–08) | [SOOP_Theorie_Skript_PDF.md](Zusatzquellen_und_Audio/SOOP_Theorie_Skript_PDF.md) |
| 2 | [`soop-aufgaben-loesungen.pdf`](../../slides/soop/soop-aufgaben-loesungen.pdf) | SOOP Aufgaben & Musterlösungen (Üb 01–11) | [SOOP_Aufgaben_Loesungen_PDF.md](Zusatzquellen_und_Audio/SOOP_Aufgaben_Loesungen_PDF.md) |
| 3 | [`soop-probeklausur.pdf`](../../slides/soop/soop-probeklausur.pdf) | SOOP Offizielle Probeklausur | [SOOP_Probeklausur_PDF.md](Klausuren_und_Tests/SOOP_Probeklausur_PDF.md) |
| 4 | [`soop-klausur.pdf`](../../slides/soop/soop-klausur.pdf) | SOOP Altklausur | [SOOP_Altklausur_PDF.md](Klausuren_und_Tests/SOOP_Altklausur_PDF.md) |

---

## 3. Tabelle 2: Alle Vorlesungen (`VL 01`–`VL 08`)

| VL | Sprechender Name | Folien-PDF | Audio-Status | Steckbrief-Link |
|---|---|---|---|---|
| VL 01 | Einführung & Datentypen (Kap. 01–02) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (7 Min) · Keine MP3 | [VL01_Einfuehrung_Datentypen.md](Vorlesungen/VL01_Einfuehrung_Datentypen.md) |
| VL 02 | Operatoren & Scanner (Kap. 02–03) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (7 Min) · Keine MP3 | [VL02_Operatoren_Scanner.md](Vorlesungen/VL02_Operatoren_Scanner.md) |
| VL 03 | Verzweigungen if/else & switch (Kap. 03) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (6 Min) · Keine MP3 | [VL03_Verzweigungen_if_else_switch.md](Vorlesungen/VL03_Verzweigungen_if_else_switch.md) |
| VL 04 | Schleifen & Pyramiden (Kap. 04) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (8 Min) · Keine MP3 | [VL04_Schleifen_Pyramiden.md](Vorlesungen/VL04_Schleifen_Pyramiden.md) |
| VL 05 | Methoden & Strings (Kap. 05) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (7 Min) · Keine MP3 | [VL05_Methoden_Strings.md](Vorlesungen/VL05_Methoden_Strings.md) |
| VL 06 | 1D- & 2D-Arrays (Kap. 06) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (8 Min) · Keine MP3 | [VL06_1D_2D_Arrays.md](Vorlesungen/VL06_1D_2D_Arrays.md) |
| VL 07 | Rekursion (Kap. 07) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (6 Min) · Keine MP3 | [VL07_Rekursion.md](Vorlesungen/VL07_Rekursion.md) |
| VL 08 | OOP, Vererbung, Polymorphie & UML (Kap. 08) | `slides/soop/soop-theorie.pdf` | TTS `podcastScript` (9 Min) · Keine MP3 | [VL08_OOP_Vererbung_Polymorphie_UML.md](Vorlesungen/VL08_OOP_Vererbung_Polymorphie_UML.md) |

---

## 4. Tabelle 3: Übungsblätter 01–11, Aufgaben-Pool (208) & Miniprojekte 1–4

| Bereich | Sprechender Name | Herkunft | Rohdatei-Status | Aufgaben-IDs / Umfang | Steckbrief-Link |
|---|---|---|---|---|---|
| Üb 01–04 | Grundlagen, Scanner, if/else, Schleifen | `soop-uebungen.js` / `soop-aufgaben-loesungen.pdf` | Sammel-PDF vorhanden (keine Einzel-PDFs) | `uebung-01` bis `uebung-04` | [Uebungsblaetter_01_bis_04_Grundlagen.md](Uebungen_und_Praxis/Uebungsblaetter_01_bis_04_Grundlagen.md) |
| Üb 05–08 | Methoden, Strings, 1D/2D-Arrays, Rekursion | `soop-uebungen.js` / `soop-aufgaben-loesungen.pdf` | Sammel-PDF vorhanden (keine Einzel-PDFs) | `uebung-05` bis `uebung-08` | [Uebungsblaetter_05_bis_08_Methoden_Arrays_Rekursion.md](Uebungen_und_Praxis/Uebungsblaetter_05_bis_08_Methoden_Arrays_Rekursion.md) |
| Üb 09–11 | OOP, Vererbung, Polymorphie | `soop-uebungen.js` / `soop-aufgaben-loesungen.pdf` | Sammel-PDF vorhanden (keine Einzel-PDFs) | `uebung-09` bis `uebung-11` | [Uebungsblaetter_09_bis_11_OOP_Vererbung.md](Uebungen_und_Praxis/Uebungsblaetter_09_bis_11_OOP_Vererbung.md) |
| Übungs-Pool | 208 Übungsaufgaben (Testat 1–4 & Klausur) | `subjects/soop/exercises.js` | Code-basiert (inkl. Multi-Input-Scanner) | `testat1` (46), `testat2` (42), `testat3` (40), `testat4` (40), `klausur` (40) | [Uebungsaufgaben_208_Pool.md](Uebungen_und_Praxis/Uebungsaufgaben_208_Pool.md) |
| Miniprojekte | Miniprojekte 1–4 (JACK-Praxis) | `subjects/soop/miniprojekte.js` | Code-basiert (keine separaten MP-PDFs) | `mp1`–`mp4` (je 3–4 Aufgaben) | [Miniprojekte_1_bis_4.md](Uebungen_und_Praxis/Miniprojekte_1_bis_4.md) |
| Spezial-Tools | Pyramiden-Konfigurator & Java-IDE / JACK | `cheatsheet.js`, `core/jack2-pipeline.js` | Code-basiert | Interaktiver Pyramiden-Generator + JACK-Simulator | [Pyramiden_Konfigurator_und_JACK_IDE.md](Uebungen_und_Praxis/Pyramiden_Konfigurator_und_JACK_IDE.md) |

---

## 5. Tabelle 4: Prüfungsquellen (Testate & Klausuren)

| Quelle | Umfang / Struktur | Herkunft | Steckbrief-Link |
|---|---|---|---|
| Probe-Testate (Testat 1–4) | **40 Durchläufe** (4 × 10: 2× Leicht, 4× Mittel, 4× Schwer · 25 Min · 0–100 Pkt.) | `subjects/soop/probe-testate.js` | [Probe_Testate_1_bis_4_40_Durchlaeufe.md](Klausuren_und_Tests/Probe_Testate_1_bis_4_40_Durchlaeufe.md) |
| Probeklausuren (Stufe 1–10) | **40 Probeklausuren** (10 Stufen × 4 Varianten A–D, inkl. Richter, 2024 & 2025) | `subjects/soop/probeklausuren.js` | [Probeklausuren_40_Stufen_1_bis_10.md](Klausuren_und_Tests/Probeklausuren_40_Stufen_1_bis_10.md) |
| Offizielle Probeklausur (PDF) | Original-Probeklausur (Zeichenzaehler, Bank & Guthabenkonto) | `slides/soop/soop-probeklausur.pdf` | [SOOP_Probeklausur_PDF.md](Klausuren_und_Tests/SOOP_Probeklausur_PDF.md) |
| Altklausur (PDF) | Original-Altklausur | `slides/soop/soop-klausur.pdf` | [SOOP_Altklausur_PDF.md](Klausuren_und_Tests/SOOP_Altklausur_PDF.md) |

---

## 6. Tabelle 5: Nutzungs-Matrix (Lernen vs. Übungen & Prüfungen)

| Quelle | Gebraucht für LERNEN | Gebraucht für ÜBUNGEN & PRÜFUNGEN |
|---|---|---|
| `VL 01`–`VL 08` + `soop-theorie.pdf` | Konzeptverständnis, Syntax, Trace-Tabellen, Prüfungsfallen, TTS-Audio-Briefings | Nachschlagen von Signaturen, Operatoren, Rekursions- und OOP-Mustern |
| `cheatsheet.js` & `flashcards.js` (240 Karten) | Kompakte Wiederholung, Active Recall, Pyramiden-Logik | Schnelle Testat-Vorbereitung & Fehlervermeidung (JACK-Regeln) |
| `soop-uebungen.js` (Üb 01–11) & `soop-aufgaben-loesungen.pdf` | Schrittweises Einüben neuer Kapitel | Pflicht-Übungsstoff mit Musterlösungen |
| `exercises.js` (208 Aufgaben) | Gezieltes Schließen von Themenlücken | Intensivtraining für Testat 1–4 und Klausur |
| `miniprojekte.js` (MP1–MP4) | Praxisnahe Anwendung mehrerer Konzepte | JACK-Vorbereitung (Einzel-Scanner, ArrayList-Verbot, exakte Ausgabe) |
| `probe-testate.js` (40) & `probeklausuren.js` (40) | Selbsteinschätzung nach Lernblöcken | Realistische Zeit- & Prüfungssimulation (25 Min / 90 Min) |
| `soop-probeklausur.pdf` & `soop-klausur.pdf` | Verständnis des echten Klausurformats | Finale Klausursimulation (Richter / 2024 / 2025) |

---

## 7. Offene Rohdateien & Lücken-Check

- **HSRW-GitLab-Wiki (`skript.wiki`, Prof. Thomas Richter / Fabian Lennartz):**
  - **Kap. 01–08** sind bereits **100 %** in `slides/soop/soop-theorie.pdf` und `VL 01`–`VL 08` enthalten.
  - **Kap. 09 (`09.-Ausnahmebehandlung.md`)** und **Kap. 10 (`10.-Generics.md`)** stehen im Original-Wiki selbst noch auf `tbd` — es fehlen in SOOP also **keine** Vorlesungskapitel.
  - Laut `skript.wiki/Übungen.md` gibt es 12 Übungen: Gegenüber `Üb 01–11` fehlt lediglich **`Übung 12: Exceptions`**.
  - Außerdem sind im Wiki die YouTube-Playlist (`WS 2022/23`), der JACK-Server und zwei Eclipse-Import/Export-PDFs verlinkt.
- **Fehlende MP3-Dateien:** Im Ordner `audio/` existieren keine physischen MP3-Dateien für SOOP. Alle 8 Vorlesungen nutzen stattdessen das eingebaute `podcastScript` über die Browser-TTS-Engine (`Zusatzquellen_und_Audio/SOOP_Audio_Briefings_TTS_Status.md`).
- **Fehlende Einzel-PDFs zu Übungsblättern & Miniprojekten:** Es gibt keine separaten PDF-Dateien für `Übung 01`–`11` oder `Miniprojekt 1`–`4`; die Aufgaben sind gebündelt in `slides/soop/soop-aufgaben-loesungen.pdf` bzw. direkt in `subjects/soop/soop-uebungen.js` und `subjects/soop/miniprojekte.js` hinterlegt.
- **Einzel-Vorlesungs-PDFs:** Alle 8 Vorlesungen verweisen auf das gemeinsame Theorie-Skript `slides/soop/soop-theorie.pdf`.
