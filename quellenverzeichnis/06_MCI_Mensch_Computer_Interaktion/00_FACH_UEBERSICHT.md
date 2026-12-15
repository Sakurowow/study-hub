# 06 — Mensch-Computer Interaktion & Usability Engineering (MCI)

## Fach-Steckbrief & Kennzahlen

- **Dozent:** Prof. Dr. Kai Essig (Hochschule Rhein-Waal, UXLab Kamp-Lintfort)
- **Prüfungsform:** Testat (HISInOne-Anmeldung Pflicht; keine klassische Klausur; Leistungsnachweis über Kleingruppen-Übungen ≥ 75 % + angeleitetes Projekt & eigenes Abschlussprojekt mit Bericht 8–12 Seiten)
- **Physische Quelldateien:** 13 PDFs in `slides/mci/` (`mci-vl-01.pdf` bis `mci-vl-10.pdf`, `mci-ueb-interaktionsgesetze.pdf`, `mci-ueb-09-storyboard.pdf`, `mci-ueb-10-prototyp.pdf`), 0 MP3-Audiodateien in `audio/`
- **Vorlesungen:** 10 Vorlesungen (VL 01–10) in `subjects/mci/lectures.js` (alle mit `podcastScript` für TTS)
- **Übungen & Praxis:** 9 Übungsblätter in `subjects/mci/mci-data.js` (`mci-s1` bis `mci-s9`: Üb 03, Üb 04, Üb 05, Üb 07, Üb 08, Üb Gesetze, Üb 09, Üb 10 + Praxisprojekte) sowie Übungszettel 01 (6 P, Einzelarbeit) aus VL 01
- **Aufgaben:** 222 Übungsaufgaben (`mci-1` bis `mci-222`) in 8 Sektionen
- **Checks & Probeklausuren:** 0 Checks (`getExamGroups` leer), 0 Probeklausuren (`getKlausuren` leer)
- **Fokus-Module:** 3 Fokus-Sets (`mci-p1` bis `mci-p3`)
- **Zusatzquellen:** 10 Lernzettel-Karten (`MCI_CARDS`), 230 Karteikarten (`MCI_FLASHCARDS`), 41 Glossarbegriffe (`MCI_GLOSSARY_TERMS`), Dual-Mode UI/UX-Werkzeug (`core/mci-figma-studio.js`)

---

## Tabelle 1: Physisch abgelegte Quelldateien (`slides/mci/`)

| Nr. | Dateiname im Repo | Original-Dateiname (`subtitle`) | Folien | Sprechender Name | Steckbrief |
|---|---|---|---|---|---|
| 1 | [mci-vl-01.pdf](../../slides/mci/mci-vl-01.pdf) | `MK_1_03_MCI_UX_WS2025_26_Lecture_1_08_10_26.pdf` | 42 | VL 01: Einführung MCI, UXLab & Roadmap | [VL01_Einfuehrung_MCI_UXLab_Roadmap.md](Vorlesungen/VL01_Einfuehrung_MCI_UXLab_Roadmap.md) |
| 2 | [mci-vl-02.pdf](../../slides/mci/mci-vl-02.pdf) | `MK_1_03_MCI_UX_WS2025_26_Lecture_2_15_10_26.pdf` | 64 | VL 02: Definitionen, Usability & MHP | [VL02_Definitionen_Usability_Informationsverarbeitung.md](Vorlesungen/VL02_Definitionen_Usability_Informationsverarbeitung.md) |
| 3 | [mci-vl-03.pdf](../../slides/mci/mci-vl-03.pdf) | `MK_1_03_MCI_UX_WS2025_26_Lecture_3_22_10_26.pdf` | 45 | VL 03: Human Factors, Goldstein & Blindness | [VL03_Human_Factors_Wahrnehmung_Blindness.md](Vorlesungen/VL03_Human_Factors_Wahrnehmung_Blindness.md) |
| 4 | [mci-vl-04.pdf](../../slides/mci/mci-vl-04.pdf) | `MK_1_03_MCI_UX_WS2025_26_Lecture_4_29_10_26.pdf` | 52 | VL 04: Auge, Netzhaut, Gesichtsfeld & Farbe | [VL04_Auge_Netzhaut_Gesichtsfeld_Farbsehen.md](Vorlesungen/VL04_Auge_Netzhaut_Gesichtsfeld_Farbsehen.md) |
| 5 | [mci-vl-05.pdf](../../slides/mci/mci-vl-05.pdf) | `MK_1_03_MCI_UX_WS2025_26_Lecture_5_05_11_26.pdf` | 37 | VL 05: Eyetracking, Fixationen & Sakkaden | [VL05_Eyetracking_Blickbewegungen_Visualisierung.md](Vorlesungen/VL05_Eyetracking_Blickbewegungen_Visualisierung.md) |
| 6 | [mci-vl-06.pdf](../../slides/mci/mci-vl-06.pdf) | `MK_1_03_MCI_UX_WS2025_26_Lecture_6_12_11_26.pdf` | 51 | VL 06: ET-Praxis, Eye-Mind & Expertise | [VL06_Eyetracking_Praxis_Eye_Mind_Expertise.md](Vorlesungen/VL06_Eyetracking_Praxis_Eye_Mind_Expertise.md) |
| 7 | [mci-vl-07.pdf](../../slides/mci/mci-vl-07.pdf) | `MK_1_03_MCI_UX_Lecture_7_Nov_19_2026.pdf` | 92 | VL 07: Visuelle Verarbeitung & Täuschungen | [VL07_Visuelle_Verarbeitung_Taeuschungen_Farbrichtlinien.md](Vorlesungen/VL07_Visuelle_Verarbeitung_Taeuschungen_Farbrichtlinien.md) |
| 8 | [mci-vl-08.pdf](../../slides/mci/mci-vl-08.pdf) | `MCI_UE_Lecture_8_Final.pdf` | 47 | VL 08: Hick-Hyman, Fitts’ & Steering Law | [VL08_Motorische_Gesetze_Hick_Fitts_Steering.md](Vorlesungen/VL08_Motorische_Gesetze_Hick_Fitts_Steering.md) |
| 9 | [mci-vl-09.pdf](../../slides/mci/mci-vl-09.pdf) | `MCI_UE_Lecture_9_03_12_26.pdf` | 62 | VL 09: Farbunterscheidung, Woodworth & Pie Menu | [VL09_Farbunterscheidung_Woodworth_PieMenu_Maschinen.md](Vorlesungen/VL09_Farbunterscheidung_Woodworth_PieMenu_Maschinen.md) |
| 10 | [mci-vl-10.pdf](../../slides/mci/mci-vl-10.pdf) | `MCI_UE_Lecture_10_10_12_26.pdf` | 63 | VL 10: Intelligente Maschinen, Buxton/Murphy & Gedächtnis | [VL10_Intelligente_Maschinen_Buxton_Murphy_Gedaechtnis.md](Vorlesungen/VL10_Intelligente_Maschinen_Buxton_Murphy_Gedaechtnis.md) |
| 11 | [mci-ueb-interaktionsgesetze.pdf](../../slides/mci/mci-ueb-interaktionsgesetze.pdf) | `MCI_Uebungsblatt_Motorische_Gesetze_Beispiele.pdf` | 4 S. | Üb Interaktionsgesetze: Hick, Fitts & Steering | [UE_Interaktionsgesetze_Rechnungen.md](Uebungen_und_Praxis/UE_Interaktionsgesetze_Rechnungen.md) |
| 12 | [mci-ueb-09-storyboard.pdf](../../slides/mci/mci-ueb-09-storyboard.pdf) | `MCI_UE_Uebung_9_04_12_2026.pdf` | 31 | Üb 09: Storyboarding (Kontext → Handlung → Konsequenz) | [UE09_Storyboard_Kontext_Handlung_Konsequenz.md](Uebungen_und_Praxis/UE09_Storyboard_Kontext_Handlung_Konsequenz.md) |
| 13 | [mci-ueb-10-prototyp.pdf](../../slides/mci/mci-ueb-10-prototyp.pdf) | `MCI_UE_Uebung_10_11_12_2026.pdf` | 53 | Üb 10: Sketching, Paper Prototyping & Heuristiken | [UE10_Sketch_Paper_Prototyp_Heuristiken.md](Uebungen_und_Praxis/UE10_Sketch_Paper_Prototyp_Heuristiken.md) |

---

## Tabelle 2: Alle 8 Vorlesungen (`subjects/mci/lectures.js`)

| Nr. | ID | Sprechender Name | Folien-PDF | Audio-Status | Steckbrief |
|---|---|---|---|---|---|
| 1 | `mci-vl-01` | Einführung in MCI & Usability Engineering, UXLab & Projekt-Roadmap | [mci-vl-01.pdf](../../slides/mci/mci-vl-01.pdf) (42 S.) | TTS (`podcastScript`, 7 Min.) / keine MP3 | [VL01](Vorlesungen/VL01_Einfuehrung_MCI_UXLab_Roadmap.md) |
| 2 | `mci-vl-02` | Definitionen MCI/HCI/UE, Usability-Probleme & Informationsverarbeitung | [mci-vl-02.pdf](../../slides/mci/mci-vl-02.pdf) (64 S.) | TTS (`podcastScript`, 9 Min.) / keine MP3 | [VL02](Vorlesungen/VL02_Definitionen_Usability_Informationsverarbeitung.md) |
| 3 | `mci-vl-03` | Human Factors — Wahrnehmungsprozess, Kapazitätsgrenzen & Blindness | [mci-vl-03.pdf](../../slides/mci/mci-vl-03.pdf) (45 S.) | TTS (`podcastScript`, 8 Min.) / keine MP3 | [VL03](Vorlesungen/VL03_Human_Factors_Wahrnehmung_Blindness.md) |
| 4 | `mci-vl-04` | Menschliche Wahrnehmung — Auge, Netzhaut, Gesichtsfeld & Farbsehen | [mci-vl-04.pdf](../../slides/mci/mci-vl-04.pdf) (52 S.) | TTS (`podcastScript`, 9 Min.) / keine MP3 | [VL04](Vorlesungen/VL04_Auge_Netzhaut_Gesichtsfeld_Farbsehen.md) |
| 5 | `mci-vl-05` | Eyetracking — Blickbewegungen, Fixationen, Sakkaden & Visualisierung | [mci-vl-05.pdf](../../slides/mci/mci-vl-05.pdf) (37 S.) | TTS (`podcastScript`, 8 Min.) / keine MP3 | [VL05](Vorlesungen/VL05_Eyetracking_Blickbewegungen_Visualisierung.md) |
| 6 | `mci-vl-06` | Praxis Eye Tracking, Geschichte, Eye-Mind-Hypothese & Expertise | [mci-vl-06.pdf](../../slides/mci/mci-vl-06.pdf) (51 S.) | TTS (`podcastScript`, 9 Min.) / keine MP3 | [VL06](Vorlesungen/VL06_Eyetracking_Praxis_Eye_Mind_Expertise.md) |
| 7 | `mci-vl-07` | Visuelle Verarbeitung, Optische Täuschungen, Laterale Hemmung & Farbe | [mci-vl-07.pdf](../../slides/mci/mci-vl-07.pdf) (92 S.) | TTS (`podcastScript`, 10 Min.) / keine MP3 | [VL07](Vorlesungen/VL07_Visuelle_Verarbeitung_Taeuschungen_Farbrichtlinien.md) |
| 8 | `mci-vl-08` | Motorische Gesetze — Hick-Hyman Law, Fitts’ Law & Steering Law | [mci-vl-08.pdf](../../slides/mci/mci-vl-08.pdf) (47 S.) | TTS (`podcastScript`, 9 Min.) / keine MP3 | [VL08](Vorlesungen/VL08_Motorische_Gesetze_Hick_Fitts_Steering.md) |
| 9 | `mci-vl-09` | Farbunterscheidung, Woodworth/Pie Menu & Intelligente Maschinen | [mci-vl-09.pdf](../../slides/mci/mci-vl-09.pdf) (62 S.) | TTS (`podcastScript`, 9 Min.) / keine MP3 | [VL09](Vorlesungen/VL09_Farbunterscheidung_Woodworth_PieMenu_Maschinen.md) |
| 10 | `mci-vl-10` | Intelligente Maschinen, Buxton’s/Murphy’s Law & Gedächtnis | [mci-vl-10.pdf](../../slides/mci/mci-vl-10.pdf) (63 S.) | TTS (`podcastScript`, 10 Min.) / keine MP3 | [VL10](Vorlesungen/VL10_Intelligente_Maschinen_Buxton_Murphy_Gedaechtnis.md) |

---

## Tabelle 3: Übungen, Aufgaben-Sektionen & Praxisprojekte

| Typ / ID | Sprechender Name | Herkunft | Rohdatei-Status | Aufgaben-IDs | Steckbrief |
|---|---|---|---|---|---|
| Übungszettel 01 | Hall of Fame & Hall of Shame (6 P, Einzelarbeit) | VL 01 (Folie 29) | Keine separate PDF-Datei | — | [UE01](Uebungen_und_Praxis/UE01_Uebungszettel_Hall_of_Fame_Shame.md) |
| `mci-s1` (Üb 03) | Usability, UX, UCD & Affinity Mapping | `mci-data.js` / Üb 3 | Keine separate PDF-Datei | `mci-3..6`, `mci-8`, `mci-141`, `mci-142` | [UE03](Uebungen_und_Praxis/UE03_Usability_UX_UCD_Affinity_Map.md) |
| `mci-s2` (Üb 04) | Empathy Map (6 Felder) | `mci-data.js` / Üb 4 | Keine separate PDF-Datei | `mci-143..145` | [UE04](Uebungen_und_Praxis/UE04_Empathy_Map_6_Felder.md) |
| `mci-s3` (Üb 05) | Prototyping mit Canva, Lunacy & Marvel | `mci-data.js` / Üb 5 | Keine separate PDF-Datei | `mci-162..164`, `mci-177`, `mci-187` | [UE05](Uebungen_und_Praxis/UE05_Prototyping_Canva_Lunacy_Marvel.md) |
| `mci-s4` (Üb 07) | Fragebogengestaltung & Pretest | `mci-data.js` / Üb 7 | Keine separate PDF-Datei | `mci-146..149`, `mci-156`, `mci-157`, `mci-173` | [UE07](Uebungen_und_Praxis/UE07_Fragebogengestaltung_Pretest.md) |
| `mci-s5` (Üb 08) | Personas & Storyboards | `mci-data.js` / Üb 8 | Keine separate PDF-Datei | `mci-150..155`, `mci-192` | [UE08](Uebungen_und_Praxis/UE08_Personas_und_Storyboards.md) |
| `mci-s7` (Üb Gesetze) | Motorische Interaktionsgesetze | `mci-data.js` / PDF | [mci-ueb-interaktionsgesetze.pdf](../../slides/mci/mci-ueb-interaktionsgesetze.pdf) | `mci-198..201`, `mci-222` | [UE Gesetze](Uebungen_und_Praxis/UE_Interaktionsgesetze_Rechnungen.md) |
| `mci-s8` (Üb 09) | Storyboarding (Kontext → Handlung → Konsequenz) | `mci-data.js` / PDF | [mci-ueb-09-storyboard.pdf](../../slides/mci/mci-ueb-09-storyboard.pdf) | `mci-153..155`, `mci-213`, `mci-214` | [UE09](Uebungen_und_Praxis/UE09_Storyboard_Kontext_Handlung_Konsequenz.md) |
| `mci-s9` (Üb 10) | Sketching, Paper Prototyping & Heuristiken | `mci-data.js` / PDF | [mci-ueb-10-prototyp.pdf](../../slides/mci/mci-ueb-10-prototyp.pdf) | `mci-215..220` | [UE10](Uebungen_und_Praxis/UE10_Sketch_Paper_Prototyp_Heuristiken.md) |
| `mci-s6` (Projekte) | Praxisprojekte: Lernspiel Museum, KaLi-App & WGFlow | `mci-data.js` / Projekte | Keine separate PDF-Datei | `mci-185`, `mci-186`, `mci-188..191` | [Praxisprojekte](Uebungen_und_Praxis/Praxisprojekte_Museum_KaLi_WGFlow.md) |

**Aufgaben-Sektionen (`MCI_EXERCISES`, 192 Aufgaben):**
1. Grundlagen & ISO (`mci-1..28`, 28 Aufg.) · 2. Wahrnehmung & Kognition (`mci-29..56`, 28 Aufg.) · 3. Auge, Farbe & Täuschungen (`mci-57..84`, 28 Aufg.) · 4. Eyetracking & Expertise (`mci-85..112`, 28 Aufg.) · 5. Motorik & Interaktion (`mci-113..140`, 28 Aufg.) · 6. User Research (`mci-141..160`, 20 Aufg.) · 7. Prototyping & Evaluation (`mci-161..178`, 18 Aufg.) · 8. Barrierefreiheit & Praxis (`mci-179..192`, 14 Aufg.).

---

## Tabelle 4: Prüfungsquellen & Fokus-Module

> **Hinweis:** `getExamGroups()` und `getKlausuren()` in `subjects/mci/mci-data.js` sind aktuell leer (`[]`), da MCI mit einem Testat (Übungen ≥ 75 % + Praxisprojekte) abschließt. Zur gezielten Vorbereitung existieren **3 Fokus-Module (`mci-p1` bis `mci-p3`)**.

| ID | Sprechender Name | Schwerpunkt | Aufgaben-IDs | Steckbrief |
|---|---|---|---|---|
| `mci-p1` | Rechen-Fokus: Hick, Fitts, Steering, Mach & SUS | Quantitative Aufgaben & Formeln | `mci-74`, `mci-114`, `mci-119`, `mci-120`, `mci-122`, `mci-123`, `mci-170` | [Fokus 01](Klausuren_und_Tests/Fokus_01_Rechenfokus_Hick_Fitts_Steering_Mach_SUS.md) |
| `mci-p2` | Kognitions- & Wahrnehmungs-Fokus | Goldstein, Blindness, Eyetracking & Expertise | `mci-32`, `mci-33`, `mci-38`, `mci-75`, `mci-95`, `mci-97`, `mci-98`, `mci-99` | [Fokus 02](Klausuren_und_Tests/Fokus_02_Kognition_Wahrnehmung_Eyetracking_Expertise.md) |
| `mci-p3` | Design-, Research- & WCAG-Fokus | ISO 9241-110, Norman, Nielsen, Research & WCAG | `mci-4`, `mci-77`, `mci-78`, `mci-128`, `mci-135`, `mci-146`, `mci-154`, `mci-182` | [Fokus 03](Klausuren_und_Tests/Fokus_03_Design_Research_WCAG.md) |

---

## Tabelle 5: Nutzungs-Matrix (Lernen vs. Übungen & Praxis)

| Quelle | Gebraucht für LERNEN | Gebraucht für ÜBUNGEN & PRAXIS |
|---|---|---|
| Vorlesungen `VL 01–08` | Theorie, Modelle, Formeln, `podcastScript` | Grundlage für `mci-1..140` & `mci-p1..p3` |
| Übungsblätter `Üb 03–08` | User Research, Prototyping, Evaluation | Direkte Aufgabenbasis (`mci-s1..s6`) |
| Lernzettel (`MCI_CARDS`) | Kompakte 8-Karten-Zusammenfassung | Schnellreferenz für Formeln & Normen |
| Karteikarten (`MCI_FLASHCARDS`) | Aktives Wiederholen (200 Karten) | Testat- & Projekt-Vorbereitung |
| Glossar (`MCI_GLOSSARY_TERMS`) | 31 Fachbegriffe mit Beispielen | Präzise Definitionen in Freitextaufgaben |
| MCI Figma-Studio | Interaktives Verständnis von Wireframes | Lo-Fi/Hi-Fi-Prototyping & Flows |

---

## Abschnitt 6: Offene Rohdateien & Lücken-Check

- **Fehlende MP3-Audiodateien:** In `audio/` liegen keine MP3s für MCI; alle 8 Vorlesungen nutzen stattdessen `podcastScript` (TTS).
- **Fehlende Übungszettel-/Übungsfolien-PDFs:** Übung 01, 03, 04, 05, 07, 08 sowie die Praxisprojekte liegen nicht als physische PDFs in `slides/mci/` vor, sondern sind in `subjects/mci/mci-data.js` und `lectures.js` abgebildet.
- **Üb 01, 02 und 06:** Nicht als eigene Übungsblätter (`mci-s*`) angelegt (Üb 01 ist in VL 01 beschrieben; Üb 02 und Üb 06 fehlen als eigene Sheets).
- **Leere Checks & Probeklausuren:** `getExamGroups()` und `getKlausuren()` liefern `[]` (fachlich bedingt durch Testat-Modus).
