# 03 — Mathe (Diskrete Mathematik & Grundlagen der Mathematik)

**Dozent:** Prof. Dr. Frank Zimmer (Hochschule Rhein-Waal)  
**Modul-ID:** `mathe` (`Grundlagen der Mathematik`)  
**Ordner:** `quellenverzeichnis/03_Mathe_Diskrete_Mathematik/`

---

## 1. Fach-Steckbrief & Exakte Kennzahlen

| Kennzahl | Wert | Quelle / Details |
| :--- | :--- | :--- |
| **Physische PDFs (`slides/mathe/`)** | **13 PDFs** | `mathe-skript.pdf` (Gesamtskript) + `mathe-vl-01.pdf` bis `mathe-vl-12.pdf` |
| **Physische MP3s (`audio/`)** | **0 MP3s** | Keine MP3-Dateien vorhanden; Audio läuft über Browser-TTS (`podcastScript`) |
| **Vorlesungen (`lectures.js`)** | **12 Vorlesungen** | VL 01 bis VL 12 (Prof. Dr. Frank Zimmer), je mit Folien-PDF, Skript-Link, Lernzielen, Stolperfallen & TTS-Skript |
| **Übungsblätter (`getSheets`)** | **9 Blätter** | Üb 01 bis Üb 09 (`m-s1` bis `m-s9`), jeweils mit zugeordneten Aufgaben-IDs |
| **Einzelaufgaben (`MATHE_EXERCISES`)** | **210 Aufgaben** | `m-1` bis `m-210` in 7 Themen-Sektionen + Original-Probeklausur Zimmer (`m-201`–`m-210`) |
| **Mathe-Checks (`getExamsByGroup`)** | **12 Checks** | `m-e1` bis `m-e12`, je 25 Min., 5–6 Aufgaben passend zu VL 01–12 |
| **Probeklausuren (`getKlausuren`)** | **6 Klausuren** | `m-k1` (Original-Probeklausur Zimmer WS 21/22, 90 Min) + `m-k2` (90 Min) + `m-k3`–`m-k6` (je 60 Min) |
| **Fokus-Projekte (`getProjects`)** | **3 Sets** | `m-p1` (Klausur-Klassiker Probeklausur Zimmer), `m-p2` (Rechen- & Logikfallen), `m-p3` (Beweis-Training) |
| **Lernzettel (`MATHE_CARDS`)** | **9 Karten** | Kompakte Formelsammlung & Merkhilfen zu VL 01–12 & Exkurs Analysis/Lin. Algebra |
| **Karteikarten (`flashcards.js`)** | **200 Karten** | `fc-mathe-001` bis `fc-mathe-200` |
| **Glossar (`glossary-data.js`)** | **30 Begriffe** | `subjectId: "mathe"` |
| **Interaktive Tools** | **2 Module** | `core/mathe-pinnwand.js` (5 Projekt-Vorlagen) & `core/subject-workspaces.js` (Symbol-Leiste + Rechner) |

---

## 2. Tabelle 1: Physisch abgelegte Quelldateien (`slides/mathe/`)

| Nr. | Datei | Sprechender Name | Größe | Steckbrief |
| :--- | :--- | :--- | :--- | :--- |
| 0 | [mathe-skript.pdf](../../slides/mathe/mathe-skript.pdf) | Gesamtskript Grundlagen der Mathematik (Zimmer) | 6,21 MB | [00_Mathe_Gesamtskript_Zimmer.md](Vorlesungen/00_Mathe_Gesamtskript_Zimmer.md) |
| 1 | [mathe-vl-01.pdf](../../slides/mathe/mathe-vl-01.pdf) | VL 01: Elementare Logik | 1,31 MB | [VL01_Elementare_Logik_Aussagen_Quantoren.md](Vorlesungen/VL01_Elementare_Logik_Aussagen_Quantoren.md) |
| 2 | [mathe-vl-02.pdf](../../slides/mathe/mathe-vl-02.pdf) | VL 02: Elementare Mengenlehre | 5,46 MB | [VL02_Elementare_Mengenlehre_Potenzmenge.md](Vorlesungen/VL02_Elementare_Mengenlehre_Potenzmenge.md) |
| 3 | [mathe-vl-03.pdf](../../slides/mathe/mathe-vl-03.pdf) | VL 03: Mengendifferenz, Kartesisches Produkt & Schaltalgebra | 13,59 MB | [VL03_Mengendifferenz_Kartesisches_Produkt_Schaltalgebra.md](Vorlesungen/VL03_Mengendifferenz_Kartesisches_Produkt_Schaltalgebra.md) |
| 4 | [mathe-vl-04.pdf](../../slides/mathe/mathe-vl-04.pdf) | VL 04: Zahlenmengen (ℕ bis ℂ), √2 & Eulersche Formel | 3,04 MB | [VL04_Zahlenmengen_Widerspruchsbeweis_Euler.md](Vorlesungen/VL04_Zahlenmengen_Widerspruchsbeweis_Euler.md) |
| 5 | [mathe-vl-05.pdf](../../slides/mathe/mathe-vl-05.pdf) | VL 05: Summen, Induktion, Zahlensysteme & Maschinenzahlen | 2,08 MB | [VL05_Summen_Induktion_Zahlensysteme_Maschinenzahlen.md](Vorlesungen/VL05_Summen_Induktion_Zahlensysteme_Maschinenzahlen.md) |
| 6 | [mathe-vl-06.pdf](../../slides/mathe/mathe-vl-06.pdf) | VL 06: Teilbarkeit, Primzahlen, Modulo & Prüfziffern | 5,02 MB | [VL06_Algebraische_Strukturen_Teilbarkeit_Modulo_Pruefziffern.md](Vorlesungen/VL06_Algebraische_Strukturen_Teilbarkeit_Modulo_Pruefziffern.md) |
| 7 | [mathe-vl-07.pdf](../../slides/mathe/mathe-vl-07.pdf) | VL 07: Gruppen, Ringe, Körper, Euklid, CRS & Relationen | 2,05 MB | [VL07_Gruppen_Ringe_Koerper_Euklid_CRS_Relationen.md](Vorlesungen/VL07_Gruppen_Ringe_Koerper_Euklid_CRS_Relationen.md) |
| 8 | [mathe-vl-08.pdf](../../slides/mathe/mathe-vl-08.pdf) | VL 08: Relationales Datenmodell (SQL), Funktionen & Analysis | 2,43 MB | [VL08_Relationales_Datenmodell_SQL_Funktionen_Differentialrechnung.md](Vorlesungen/VL08_Relationales_Datenmodell_SQL_Funktionen_Differentialrechnung.md) |
| 9 | [mathe-vl-09.pdf](../../slides/mathe/mathe-vl-09.pdf) | VL 09: Folgen, ε-Konvergenz, Reihen & Periodenbrüche | 4,38 MB | [VL09_Folgen_Konvergenz_Reihen_Periodenbrueche.md](Vorlesungen/VL09_Folgen_Konvergenz_Reihen_Periodenbrueche.md) |
| 10 | [mathe-vl-10.pdf](../../slides/mathe/mathe-vl-10.pdf) | VL 10: Kombinatorik & Binomischer Lehrsatz | 1,47 MB | [VL10_Kombinatorik_Permutationen_Binomischer_Lehrsatz.md](Vorlesungen/VL10_Kombinatorik_Permutationen_Binomischer_Lehrsatz.md) |
| 11 | [mathe-vl-11.pdf](../../slides/mathe/mathe-vl-11.pdf) | VL 11: Rekursionen, O-Notation & Laufzeitanalyse | 0,61 MB | [VL11_Rekursionen_O_Notation_Laufzeitanalyse.md](Vorlesungen/VL11_Rekursionen_O_Notation_Laufzeitanalyse.md) |
| 12 | [mathe-vl-12.pdf](../../slides/mathe/mathe-vl-12.pdf) | VL 12: Einführung in die Graphentheorie | 0,76 MB | [VL12_Graphentheorie_Handschlaglemma_Adjazenzmatrix_Euler_Hamilton.md](Vorlesungen/VL12_Graphentheorie_Handschlaglemma_Adjazenzmatrix_Euler_Hamilton.md) |

---

## 3. Tabelle 2: Alle 12 Vorlesungen (`subjects/mathe/lectures.js`)

| VL | Sprechender Name | Folien-PDF | Skript-Verweis | Audio-Status | Steckbrief |
| :--- | :--- | :--- | :--- | :--- | :--- |
| VL 01 | Elementare Logik (Aussagen, Verknüpfungen, Quantoren & Kontraposition) | `mathe-vl-01.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (8 Min, keine MP3) | [VL01](Vorlesungen/VL01_Elementare_Logik_Aussagen_Quantoren.md) |
| VL 02 | Elementare Mengenlehre (Cantor, Teilmengen, Potenzmenge, ∩/∪) | `mathe-vl-02.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (7 Min, keine MP3) | [VL02](Vorlesungen/VL02_Elementare_Mengenlehre_Potenzmenge.md) |
| VL 03 | Mengendifferenz, Kartesisches Produkt & Schaltalgebra (DNF/KNF) | `mathe-vl-03.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (9 Min, keine MP3) | [VL03](Vorlesungen/VL03_Mengendifferenz_Kartesisches_Produkt_Schaltalgebra.md) |
| VL 04 | Zahlenmengen (ℕ bis ℂ), Widerspruchsbeweis √2 & Eulersche Formel | `mathe-vl-04.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (8 Min, keine MP3) | [VL04](Vorlesungen/VL04_Zahlenmengen_Widerspruchsbeweis_Euler.md) |
| VL 05 | Summen, Vollständige Induktion, Zahlensysteme & Maschinenzahlen | `mathe-vl-05.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (9 Min, keine MP3) | [VL05](Vorlesungen/VL05_Summen_Induktion_Zahlensysteme_Maschinenzahlen.md) |
| VL 06 | Algebraische Strukturen I — Teilbarkeit, Primzahlen, Modulo & Prüfziffern | `mathe-vl-06.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (8 Min, keine MP3) | [VL06](Vorlesungen/VL06_Algebraische_Strukturen_Teilbarkeit_Modulo_Pruefziffern.md) |
| VL 07 | Gruppen, Ringe, Körper (GF(p)), Euklid, Chinesischer Restsatz & Relationen | `mathe-vl-07.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (10 Min, keine MP3) | [VL07](Vorlesungen/VL07_Gruppen_Ringe_Koerper_Euklid_CRS_Relationen.md) |
| VL 08 | Relationales Datenmodell (SQL), Funktionen & Differentialrechnung | `mathe-vl-08.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (9 Min, keine MP3) | [VL08](Vorlesungen/VL08_Relationales_Datenmodell_SQL_Funktionen_Differentialrechnung.md) |
| VL 09 | Folgen, ε-Konvergenz, Reihen, Periodenbrüche & Konvergenzkriterien | `mathe-vl-09.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (10 Min, keine MP3) | [VL09](Vorlesungen/VL09_Folgen_Konvergenz_Reihen_Periodenbrueche.md) |
| VL 10 | Kombinatorik — Summen-/Produktregel, Permutationen & Binomischer Lehrsatz | `mathe-vl-10.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (8 Min, keine MP3) | [VL10](Vorlesungen/VL10_Kombinatorik_Permutationen_Binomischer_Lehrsatz.md) |
| VL 11 | Rekursionen, O-Notation (Landau) & Laufzeitanalyse von Algorithmen | `mathe-vl-11.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (10 Min, keine MP3) | [VL11](Vorlesungen/VL11_Rekursionen_O_Notation_Laufzeitanalyse.md) |
| VL 12 | Einführung in die Graphentheorie (Handschlaglemma, A_G^k, Euler & Hamilton) | `mathe-vl-12.pdf` | `mathe-skript.pdf` | TTS `podcastScript` (9 Min, keine MP3) | [VL12](Vorlesungen/VL12_Graphentheorie_Handschlaglemma_Adjazenzmatrix_Euler_Hamilton.md) |

---

## 4. Tabelle 3: Übungen 01–09, Aufgaben-Sektionen & Fokus-Projekte

| Quelle / ID | Sprechender Name | Herkunft | Rohdatei-Status | Aufgaben-IDs | Steckbrief |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `m-s1` | Übung 01: Logik, Mengen & Schaltalgebra | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-2, m-6, m-9, m-12, m-14, m-24, m-31, m-35` | [Uebung_01](Uebungen_und_Praxis/Uebung_01_Logik_Mengen_Schaltalgebra.md) |
| `m-s2` | Übung 02: Zahlenmengen, ℂ, Induktion & Zahlensysteme | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-61, m-62, m-65, m-66, m-75, m-76, m-79` | [Uebung_02](Uebungen_und_Praxis/Uebung_02_Zahlenmengen_Induktion_Zahlensysteme.md) |
| `m-s3` | Übung 03: Algebraische Strukturen & Modulo | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-94, m-95, m-98, m-99, m-100, m-101, m-103, m-111` | [Uebung_03](Uebungen_und_Praxis/Uebung_03_Algebra_Modulo_Pruefziffern.md) |
| `m-s4` | Übung 04: Relationen, SQL & Funktionen | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-43, m-44, m-46, m-47, m-48, m-49, m-54, m-55` | [Uebung_04](Uebungen_und_Praxis/Uebung_04_Relationen_SQL_Funktionen.md) |
| `m-s5` | Übung 05: Folgen und Reihen | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-125, m-126, m-128, m-130, m-142, m-143` | [Uebung_05](Uebungen_und_Praxis/Uebung_05_Folgen_und_Reihen.md) |
| `m-s6` | Übung 06: Kombinatorik | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-131, m-134, m-135, m-136, m-137, m-144` | [Uebung_06](Uebungen_und_Praxis/Uebung_06_Kombinatorik.md) |
| `m-s7` | Übung 07: Rekursionen, O-Notation & Algorithmen | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-152, m-153, m-154, m-156, m-160, m-172` | [Uebung_07](Uebungen_und_Praxis/Uebung_07_Rekursionen_O_Notation_Algorithmen.md) |
| `m-s8` | Übung 08: Graphentheorie — Grundbegriffe | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-161, m-163, m-164, m-165, m-166, m-169` | [Uebung_08](Uebungen_und_Praxis/Uebung_08_Graphentheorie_Grundbegriffe.md) |
| `m-s9` | Übung 09: Exkurs Analysis & Lineare Algebra | `mathe-data.js` | Digitalisiert (kein Einzel-PDF) | `m-186, m-187, m-189, m-191, m-192, m-195, m-200` | [Uebung_09](Uebungen_und_Praxis/Uebung_09_Exkurs_Analysis_Lineare_Algebra.md) |
| 7 Sektionen + 3 Fokus-Sets | 210 Einzelaufgaben & 3 Klausur-Fokus-Sets (`m-p1`–`m-p3`) | `mathe-data.js` | Digitalisiert in JS | `m-1` bis `m-210` | [Einzelaufgaben & Fokus-Projekte](Uebungen_und_Praxis/Einzelaufgaben_und_Fokus_Projekte.md) |

---

## 5. Tabelle 4: Prüfungsquellen (Checks & Probeklausuren)

| Quelle / ID | Sprechender Name | Dauer | Umfang | Steckbrief |
| :--- | :--- | :--- | :--- | :--- |
| `m-e1` – `m-e12` | 12 Mathe-Checks (je 1 Set pro Vorlesung VL 01–12) | je 25 Min | je 5–6 Aufgaben | [Mathe_Checks_01_bis_12.md](Klausuren_und_Tests/Mathe_Checks_01_bis_12.md) |
| `m-k1` (`M-01`) | Original-Probeklausur Prof. Zimmer (WS 21/22, 1:1 Schema) | 90 Min | 10 Aufgaben (`m-201`–`m-210`) | [Probeklausur_01_Original_Zimmer_WS21_22.md](Klausuren_und_Tests/Probeklausur_01_Original_Zimmer_WS21_22.md) |
| `m-k2` (`M-02`) | 2. Voll-Simulation (90-Min Original-Schema) | 90 Min | 10 Aufgaben | [Probeklausur_02_Voll_Simulation_90Min.md](Klausuren_und_Tests/Probeklausur_02_Voll_Simulation_90Min.md) |
| `m-k3` (`M-03`) | Mathe-Probeklausur 3: Folgen, Reihen & Kombinatorik | 60 Min | 8 Aufgaben | [Probeklausur_03_Folgen_Reihen_Kombinatorik.md](Klausuren_und_Tests/Probeklausur_03_Folgen_Reihen_Kombinatorik.md) |
| `m-k4` (`M-04`) | Mathe-Probeklausur 4: O-Notation, Graphen & Analysis | 60 Min | 8 Aufgaben | [Probeklausur_04_O_Notation_Graphen_Analysis.md](Klausuren_und_Tests/Probeklausur_04_O_Notation_Graphen_Analysis.md) |
| `m-k5` (`M-05`) | Mathe-Probeklausur 5: Original Zimmer-Mix | 60 Min | 8 Aufgaben | [Probeklausur_05_Original_Zimmer_Mix.md](Klausuren_und_Tests/Probeklausur_05_Original_Zimmer_Mix.md) |
| `m-k6` (`M-06`) | Mathe-Probeklausur 6: 1,0-Generalprobe | 60 Min | 8 Aufgaben | [Probeklausur_06_Generalprobe_1_0.md](Klausuren_und_Tests/Probeklausur_06_Generalprobe_1_0.md) |

---

## 6. Tabelle 5: Nutzungs-Matrix (Lernen vs. Übungen & Prüfungen)

| Quellengruppe | Gebraucht für **LERNEN** (Verstehen & Wiederholen) | Gebraucht für **ÜBUNGEN & PRÜFUNGEN** (Anwenden & Bestehen) |
| :--- | :--- | :--- |
| **Gesamtskript (`mathe-skript.pdf`) & 12 VL-PDFs** | Primäre Theoriequelle, Definitionen, Beweise, Beispiele von Prof. Zimmer | Nachschlagewerk für exakte Formeln & Beweisstrukturen |
| **12 Vorlesungen (`lectures.js`) + TTS-Skripte** | Strukturierte Zusammenfassung, Lernziele, Audio-Briefing unterwegs | `examTraps` (Klausurfallen) direkt vor Checks & Klausuren |
| **Lernzettel (`MATHE_CARDS`, 9 Karten)** | Schneller Überblick über alle 12 VL | Kompakte Formelsammlung beim Üben |
| **Karteikarten (200) & Glossar (30)** | Aktives Abrufen (Active Recall) von Definitionen & Gesetzen | Begriffssicherheit bei MC- und Kurzfragen |
| **9 Übungsblätter (`m-s1`–`m-s9`) & 210 Aufgaben** | Vertiefung einzelner Themen direkt nach jeder Vorlesung | Rechenroutine, Fallunterscheidungen, Beweistraining |
| **12 Checks & 6 Probeklausuren** | Lernstandskontrolle pro Vorlesung | Zeitmanagement (25 / 60 / 90 Min) & Original-Zimmer-Schema (`m-k1`) |
| **Mathe-Pinnwand & Workspace-Tools** | Projektarbeit-Strukturierung (RSA, Graphen, Kombi, Markov) | Symbol-Eingabe & Taschenrechner im Quiz-Modus |

---

## 7. Offene Rohdateien & Lücken-Check

1. **Fehlende MP3-Audiodateien:** Im Ordner `audio/` gibt es **0 MP3-Dateien** für Mathe. Alle 12 Vorlesungen besitzen jedoch vollständige `podcastScript`-Texte in `subjects/mathe/lectures.js`, die über die Browser-TTS abgespielt werden.
2. **Fehlende Einzel-PDFs zu Übungen 01–09:** Die 9 Übungsblätter (`m-s1` bis `m-s9`) sind vollständig in `subjects/mathe/mathe-data.js` digitalisiert, liegen aber nicht als separate PDF-Dateien in `slides/mathe/` vor.
3. **Fehlendes Einzel-PDF zur Original-Probeklausur Zimmer:** Die 10 Aufgaben der Original-Probeklausur WS 21/22 (`m-201` bis `m-210`) sind in `mathe-data.js` (`m-k1`) vollständig erfasst; ein separates Klausur-PDF existiert nicht in `slides/mathe/`.
