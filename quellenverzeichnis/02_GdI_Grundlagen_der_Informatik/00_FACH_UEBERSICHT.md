# Fach-Übersicht: Grundlagen der Informatik (GdI)

## 1. Fach-Steckbrief & Kennzahlen

- **Fach:** Grundlagen der Informatik (`gdi`)
- **Dozent:** Prof. Dr.-Ing. Ulrich Greveler (Hochschule Rhein-Waal)
- **Modus:** `theory-quiz` (`evaexamHub: true`)
- **Physische Vorlesungs- & Übungs-PDFs:** 16 Dateien (`slides/gdi/gdi-01.pdf` bis `gdi-14.pdf` + `slides/gdi/gdi-ueb-09.pdf`, `slides/gdi/gdi-ueb-10.pdf`)
- **Physische Audio-MP3s:** 5 Dateien (`audio/gdi-vl-01.mp3` bis `gdi-vl-05.mp3`); für VL 06–14 existiert jeweils ein TTS-`podcastScript` in `subjects/gdi/lectures.js`
- **Vorlesungen:** 14 Vorlesungen (`gdi-vl-01` bis `gdi-vl-14`)
- **Übungsblätter & Praxis-Sheets:** 14 Sheets (`gdi-u0` bis `gdi-u10` komplett!, `gdi-ubash`, `gdi-uvl1114`, `gdi-ueva`)
- **Übungsaufgaben:** 232 Aufgaben (`gdi-1` bis `gdi-232` in `subjects/gdi/gdi-data.js`)
- **EVA-Checks (15–25 Min):** 17 Durchläufe (`gdi-e1` bis `gdi-e17`)
- **EVA-Klausuren (60 Min):** 12 Klausuren (`gdi-k1` bis `gdi-k12`), inkl. `Probeklausur_EvaExam.pdf` (Teil A & B) und 5/5 echte EvaExam-Termine (Okt–Dez 2026)
- **Klausur-Fokus-Module:** 4 Module (`gdi-f1` bis `gdi-f4`)
- **Lernhilfen:** 9 Lernzettel-Karten (`GDI_CHEATSHEET_CARDS`), 282 Karteikarten (`GDI_FLASHCARDS`), GdI-Glossar (`GLOSSARY_TERMS`), EvaExam-Mirror (`core/evaexam-page.js`)

---

## 2. Tabelle 1: Physisch abgelegte Quelldateien

| Nr. | Dateipfad (relativ) | Sprechender Name | Typ | Steckbrief |
|---|---|---|---|---|
| 1 | [../../slides/gdi/gdi-01.pdf](../../slides/gdi/gdi-01.pdf) | VL 01: Einführung, Bits, Bytes, Stellenwertsysteme & Datenmengen | PDF | [VL01](Vorlesungen/VL01_Einfuehrung_Bits_Bytes_Stellenwertsysteme.md) |
| 2 | [../../slides/gdi/gdi-02.pdf](../../slides/gdi/gdi-02.pdf) | VL 02: Zweierkomplement, IEEE-754, ASCII, Unicode & Dateien | PDF | [VL02](Vorlesungen/VL02_Zweierkomplement_IEEE754_ASCII_Unicode.md) |
| 3 | [../../slides/gdi/gdi-03.pdf](../../slides/gdi/gdi-03.pdf) | VL 03: Formale Sprachen & Endliche Automaten (DEA / NEA) | PDF | [VL03](Vorlesungen/VL03_Formale_Sprachen_DEA_NEA.md) |
| 4 | [../../slides/gdi/gdi-04.pdf](../../slides/gdi/gdi-04.pdf) | VL 04: Reguläre Ausdrücke (Kleene vs. Praxis-Regex) | PDF | [VL04](Vorlesungen/VL04_Regulaere_Ausdruecke_Kleene_Regex.md) |
| 5 | [../../slides/gdi/gdi-05.pdf](../../slides/gdi/gdi-05.pdf) | VL 05: Grammatiken, Chomsky-Hierarchie & BNF | PDF | [VL05](Vorlesungen/VL05_Grammatiken_Chomsky_BNF.md) |
| 6 | [../../slides/gdi/gdi-06.pdf](../../slides/gdi/gdi-06.pdf) | VL 06: Turingmaschinen, Berechenbarkeit & Halteproblem | PDF | [VL06](Vorlesungen/VL06_Turingmaschinen_Berechenbarkeit_Halteproblem.md) |
| 7 | [../../slides/gdi/gdi-07.pdf](../../slides/gdi/gdi-07.pdf) | VL 07: Hardware, CPU, Maschinensprache & 8-Bit-Assembler | PDF | [VL07](Vorlesungen/VL07_Hardware_CPU_Maschinensprache_Assembler.md) |
| 8 | [../../slides/gdi/gdi-08.pdf](../../slides/gdi/gdi-08.pdf) | VL 08: UPN, Stack, Queue & Rekursion in Assembler | PDF | [VL08](Vorlesungen/VL08_UPN_Stack_Queue_Rekursion.md) |
| 9 | [../../slides/gdi/gdi-09.pdf](../../slides/gdi/gdi-09.pdf) | VL 09: Codierung & Kompression (RLE, Präfixcodes, LZW) | PDF | [VL09](Vorlesungen/VL09_Codierung_Kompression_RLE_LZW.md) |
| 10 | [../../slides/gdi/gdi-10.pdf](../../slides/gdi/gdi-10.pdf) | VL 10: Computergrafik, Farbräume & Grafikformate | PDF | [VL10](Vorlesungen/VL10_Computergrafik_Farbraeume_Formate.md) |
| 11 | [../../slides/gdi/gdi-11.pdf](../../slides/gdi/gdi-11.pdf) | VL 11: Künstliche Intelligenz, Neuronale Netze & LLMs | PDF | [VL11](Vorlesungen/VL11_KI_Neuronale_Netze_LLMs.md) |
| 12 | [../../slides/gdi/gdi-12.pdf](../../slides/gdi/gdi-12.pdf) | VL 12: Computernetze — Begriffe, Übertragung & ISO-OSI | PDF | [VL12](Vorlesungen/VL12_Computernetze_Begriffe_ISO_OSI.md) |
| 13 | [../../slides/gdi/gdi-13.pdf](../../slides/gdi/gdi-13.pdf) | VL 13: Computernetze (Layer 1–2): Ethernet, WLAN, Hub & Switch | PDF | [VL13](Vorlesungen/VL13_Computernetze_L1_L2_Ethernet_WLAN_Switch.md) |
| 14 | [../../slides/gdi/gdi-14.pdf](../../slides/gdi/gdi-14.pdf) | VL 14: Computernetze (Layer 3–7): IP, Routing, TCP, UDP & Protokolle | PDF | [VL14](Vorlesungen/VL14_Computernetze_L3_L7_IP_TCP_Protokolle.md) |
| 15 | [../../slides/gdi/gdi-ueb-09.pdf](../../slides/gdi/gdi-ueb-09.pdf) | Übungsblatt 09: Rekursion, UPN, KFZ-Regex, LZW & Entropie | PDF | [Üb 09](Uebungen_und_Praxis/Uebungsblatt_09_Rekursion_UPN_LZW_Entropie.md) |
| 16 | [../../slides/gdi/gdi-ueb-10.pdf](../../slides/gdi/gdi-ueb-10.pdf) | Übungsblatt 10: Computergrafik, Kompression & Hexspeak | PDF | [Üb 10](Uebungen_und_Praxis/Uebungsblatt_10_Computergrafik_Kompression_Hexspeak.md) |
| 16 | [../../audio/gdi-vl-01.mp3](../../audio/gdi-vl-01.mp3) | Audio-Briefing VL 01 | MP3 | [Audio_Briefings](Zusatzquellen_und_Audio/Audio_Briefings_MP3_und_TTS.md) |
| 16 | [../../audio/gdi-vl-02.mp3](../../audio/gdi-vl-02.mp3) | Audio-Briefing VL 02 | MP3 | [Audio_Briefings](Zusatzquellen_und_Audio/Audio_Briefings_MP3_und_TTS.md) |
| 17 | [../../audio/gdi-vl-03.mp3](../../audio/gdi-vl-03.mp3) | Audio-Briefing VL 03 | MP3 | [Audio_Briefings](Zusatzquellen_und_Audio/Audio_Briefings_MP3_und_TTS.md) |
| 18 | [../../audio/gdi-vl-04.mp3](../../audio/gdi-vl-04.mp3) | Audio-Briefing VL 04 | MP3 | [Audio_Briefings](Zusatzquellen_und_Audio/Audio_Briefings_MP3_und_TTS.md) |
| 19 | [../../audio/gdi-vl-05.mp3](../../audio/gdi-vl-05.mp3) | Audio-Briefing VL 05 | MP3 | [Audio_Briefings](Zusatzquellen_und_Audio/Audio_Briefings_MP3_und_TTS.md) |

---

## 3. Tabelle 2: Alle 14 Vorlesungen

| VL | Sprechender Name | Folien-PDF | Audio-Status | Steckbrief |
|---|---|---|---|---|
| 01 | Einführung, Bits, Bytes, Stellenwertsysteme & Datenmengen | `slides/gdi/gdi-01.pdf` | MP3 (`gdi-vl-01.mp3`) + TTS | [VL01](Vorlesungen/VL01_Einfuehrung_Bits_Bytes_Stellenwertsysteme.md) |
| 02 | Zweierkomplement, IEEE-754, ASCII, Unicode & Dateien | `slides/gdi/gdi-02.pdf` | MP3 (`gdi-vl-02.mp3`) + TTS | [VL02](Vorlesungen/VL02_Zweierkomplement_IEEE754_ASCII_Unicode.md) |
| 03 | Formale Sprachen & Endliche Automaten (DEA / NEA) | `slides/gdi/gdi-03.pdf` | MP3 (`gdi-vl-03.mp3`) + TTS | [VL03](Vorlesungen/VL03_Formale_Sprachen_DEA_NEA.md) |
| 04 | Reguläre Ausdrücke (Kleene vs. Praxis-Regex) | `slides/gdi/gdi-04.pdf` | MP3 (`gdi-vl-04.mp3`) + TTS | [VL04](Vorlesungen/VL04_Regulaere_Ausdruecke_Kleene_Regex.md) |
| 05 | Grammatiken, Chomsky-Hierarchie & BNF | `slides/gdi/gdi-05.pdf` | MP3 (`gdi-vl-05.mp3`) + TTS | [VL05](Vorlesungen/VL05_Grammatiken_Chomsky_BNF.md) |
| 06 | Turingmaschinen, Berechenbarkeit & Halteproblem | `slides/gdi/gdi-06.pdf` | Nur TTS (`podcastScript`) | [VL06](Vorlesungen/VL06_Turingmaschinen_Berechenbarkeit_Halteproblem.md) |
| 07 | Hardware, CPU, Maschinensprache & 8-Bit-Assembler | `slides/gdi/gdi-07.pdf` | Nur TTS (`podcastScript`) | [VL07](Vorlesungen/VL07_Hardware_CPU_Maschinensprache_Assembler.md) |
| 08 | UPN, Stack, Queue & Rekursion in Assembler | `slides/gdi/gdi-08.pdf` | Nur TTS (`podcastScript`) | [VL08](Vorlesungen/VL08_UPN_Stack_Queue_Rekursion.md) |
| 09 | Codierung & Kompression (RLE, Präfixcodes, LZW) | `slides/gdi/gdi-09.pdf` | Nur TTS (`podcastScript`) | [VL09](Vorlesungen/VL09_Codierung_Kompression_RLE_LZW.md) |
| 10 | Computergrafik, Farbräume & Grafikformate (GIF, PNG, JPEG, SVG) | `slides/gdi/gdi-10.pdf` | Nur TTS (`podcastScript`) | [VL10](Vorlesungen/VL10_Computergrafik_Farbraeume_Formate.md) |
| 11 | Künstliche Intelligenz, Neuronale Netze & LLMs | `slides/gdi/gdi-11.pdf` | Nur TTS (`podcastScript`) | [VL11](Vorlesungen/VL11_KI_Neuronale_Netze_LLMs.md) |
| 12 | Computernetze — Begriffe, Übertragung & ISO-OSI | `slides/gdi/gdi-12.pdf` | Nur TTS (`podcastScript`) | [VL12](Vorlesungen/VL12_Computernetze_Begriffe_ISO_OSI.md) |
| 13 | Computernetze (Layer 1–2): Ethernet, Token Ring, WLAN, Hub, Bridge & Switch | `slides/gdi/gdi-13.pdf` | Nur TTS (`podcastScript`) | [VL13](Vorlesungen/VL13_Computernetze_L1_L2_Ethernet_WLAN_Switch.md) |
| 14 | Computernetze (Layer 3–7): IP, Routing, ARP, TCP, UDP & Internet-Protokolle | `slides/gdi/gdi-14.pdf` | Nur TTS (`podcastScript`) | [VL14](Vorlesungen/VL14_Computernetze_L3_L7_IP_TCP_Protokolle.md) |

---

## 4. Tabelle 3: Übungsblätter, Praxis-Walkthroughs & Klausur-Fokus-Module

| ID | Sprechender Name | Herkunft | Rohdatei-Status | Aufgaben-IDs | Steckbrief |
|---|---|---|---|---|---|
| `gdi-u0` | Übungsblatt 00: Onboarding & Bash | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-46, 47, 1, 44, 49` | [Üb 00](Uebungen_und_Praxis/Uebungsblatt_00_Onboarding_und_Bash.md) |
| `gdi-u1` | Übungsblatt 01: Zahlen, ASCII & Datenmengen | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-41, 78, 79, 80, 119, 6` | [Üb 01](Uebungen_und_Praxis/Uebungsblatt_01_Zahlen_ASCII_Datenmengen.md) |
| `gdi-u2` | Übungsblatt 02: ls-Größen, 2K & IEEE-754 | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-45, 105, 42, 53, 43, 81, 82` | [Üb 02](Uebungen_und_Praxis/Uebungsblatt_02_ls_Groessen_2K_IEEE754.md) |
| `gdi-u3` | Übungsblatt 03: UTF-8, Homoglyphen, Mengen & DEA | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-11, 83, 86, 87, 88, 56` | [Üb 03](Uebungen_und_Praxis/Uebungsblatt_03_UTF8_Homoglyphen_Mengen_DEA.md) |
| `gdi-u4` | Übungsblatt 04: Uhrzeit-NEA & Kleene-Regex | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-89, 90, 91, 92, 64` | [Üb 04](Uebungen_und_Praxis/Uebungsblatt_04_Uhrzeit_NEA_Kleene_Regex.md) |
| `gdi-u5` | Übungsblatt 05: Regex (HSRW) & Grammatiken | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-93, 63, 94, 28, 29, 66` | [Üb 05](Uebungen_und_Praxis/Uebungsblatt_05_Regex_HSRW_Grammatiken.md) |
| `gdi-u6` | Übungsblatt 06: Turingmaschinen | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-31, 67, 97, 98, 99, 100, 32` | [Üb 06](Uebungen_und_Praxis/Uebungsblatt_06_Turingmaschinen.md) |
| `gdi-u7` | Übungsblatt 07: Assembler (8-Bit-Simulator) | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-33, 35, 37, 36, 71` | [Üb 07](Uebungen_und_Praxis/Uebungsblatt_07_Assembler_8Bit_Simulator.md) |
| `gdi-u8` | Übungsblatt 08: Assembler, Bitarithmetik, Stack & TM | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-102, 69, 103, 40, 104, 48` | [Üb 08](Uebungen_und_Praxis/Uebungsblatt_08_Assembler_Bitarithmetik_Stack_TM.md) |
| `gdi-u9` | Übungsblatt 09: Rekursion, UPN, KFZ-Regex, LZW & Entropie | `GDI_SHEETS` | `slides/gdi/gdi-ueb-09.pdf` | `gdi-221` bis `gdi-225` | [Üb 09](Uebungen_und_Praxis/Uebungsblatt_09_Rekursion_UPN_LZW_Entropie.md) |
| `gdi-u10` | Übungsblatt 10: Computergrafik, Kompression & Hexspeak | `GDI_SHEETS` | `slides/gdi/gdi-ueb-10.pdf` | `gdi-209` bis `gdi-220` | [Üb 10](Uebungen_und_Praxis/Uebungsblatt_10_Computergrafik_Kompression_Hexspeak.md) |
| `gdi-ubash` | Walkthrough: Einführung in Bash/CLI (Fabian Lennartz) | `GDI_SHEETS` | Keine PDF-Rohdatei | `gdi-106` bis `gdi-115` | [Bash/CLI](Uebungen_und_Praxis/Walkthrough_Bash_CLI_Fabian_Lennartz.md) |
| `gdi-uvl1114` | Vorlesungsübungen: KI/LLMs & Computernetze | `GDI_SHEETS` | Aus `gdi-11..14.pdf` | `gdi-118, 127, 129, 139, 140, 150, 158, 163, 165, 169` | [VL 11–14](Uebungen_und_Praxis/Vorlesungsuebungen_VL11_bis_VL14.md) |
| `gdi-ueva` | EvaExam-Sammlung (Echte Tests Okt–Nov 2026) | `GDI_SHEETS` | Screenshots/Rekonstruktion | `gdi-176` bis `gdi-208` | [EvaExam-Sammlung](Uebungen_und_Praxis/EvaExam_Sammlung_WS2026_27.md) |
| `gdi-f1` | Klausur-Fokus 01: Klausur-Dauerbrenner | `GDI_PROJECTS` | Kuratiert in `gdi-data.js` | `gdi-5, 10, 14, 17, 85, 59, 64, 101` | [Fokus 01](Uebungen_und_Praxis/Fokus_01_Klausur_Dauerbrenner.md) |
| `gdi-f2` | Klausur-Fokus 02: Greveler Fangfragen-Check | `GDI_PROJECTS` | Kuratiert in `gdi-data.js` | `gdi-6, 181, 52, 18, 183, 193, 199, 159, 161, 72` | [Fokus 02](Uebungen_und_Praxis/Fokus_02_Greveler_Fangfragen_Check.md) |
| `gdi-f3` | Klausur-Fokus 03: KI, LLMs & Computernetze (VL 11–14) | `GDI_PROJECTS` | Kuratiert in `gdi-data.js` | `gdi-116, 122, 126, 132, 138, 145, 154, 162, 165, 171, 174, 175` | [Fokus 03](Uebungen_und_Praxis/Fokus_03_KI_LLMs_Computernetze_VL11_14.md) |
| `gdi-f4` | Klausur-Fokus 04: Echte EvaExam-Tests (WS 2026/27) | `GDI_PROJECTS` | Kuratiert in `gdi-data.js` | `gdi-176, 179, 184, 187, 189, 192, 194, 196, 198, 199, 200` | [Fokus 04](Uebungen_und_Praxis/Fokus_04_Echte_EvaExam_Tests_WS2026_27.md) |

---

## 5. Tabelle 4: Prüfungsquellen

| Kategorie | Umfang | Beschreibung | Steckbrief |
|---|---|---|---|
| **EVA-Checks (25 Min)** | 16 Durchläufe (`gdi-e1` bis `gdi-e16`) | Kompakte 25-Minuten-Checks (Leicht, Mittel, Schwer inkl. VL 11–14 & EvaExam-Mix) | [EVA_Checks_01_bis_16](Klausuren_und_Tests/EVA_Checks_01_bis_16.md) |
| **EVA-Klausuren (60 Min)** | 12 Klausuren (`gdi-k1` bis `gdi-k12`) | Vollständige 60-Minuten-Simulationen (Grundlagen bis Master-Simulation & WS 2026/27) | [EVA_Exams_01_bis_12](Klausuren_und_Tests/EVA_Exams_01_bis_12.md) |
| **Probeklausur_EvaExam.pdf** | Teil A (`gdi-k3`) & Teil B (`gdi-k4`) | Original-Probeklausur von Prof. Greveler (Aufgaben 1.1–1.28); PDF nicht physisch im Repo | [Probeklausur_EvaExam](Klausuren_und_Tests/Probeklausur_EvaExam_Original.md) |
| **4 echte EvaExam-Termine** | 19.10., 02.11., 23.11. & 30.11.2026 | Authentische Semester-Tests (`gdi-176` bis `gdi-208`, inkl. Kprim, Hotspot, Matrix, Blanks) | [EvaExam_Termine](Klausuren_und_Tests/EvaExam_Termine_Okt_Nov_2026.md) |
| **EvaExam-Mirror** | Single-Page Exam-Hub (`core/evaexam-page.js`) | Authentisches EvaExam-Papier-Layout mit Timer, Filter & „Nur Falsche“-Modus | [EvaExam_Mirror](Klausuren_und_Tests/EvaExam_Mirror_Hub_Integration.md) |

---

## 6. Tabelle 5: Nutzungs-Matrix (Lernen vs. Übungen & Prüfungen)

| Quelle | Gebraucht für LERNEN | Gebraucht für ÜBUNGEN & PRÜFUNGEN |
|---|---|---|
| **Vorlesungs-PDFs (`gdi-01`..`14.pdf`)** | Primärquelle für Theorie, Formeln, Definitionen | Nachschlagewerk für exakte Schreibweisen & Folienbeispiele |
| **Audio-MP3s & TTS (`podcastScript`)** | Schnelle Wiederholung & Lernziel-Check unterwegs | Einprägen typischer Prüfungsfallen (`examTraps`) |
| **Lernzettel (`GDI_CHEATSHEET_CARDS`)** | Kompakte 9-Karten-Zusammenfassung vor dem Lernen | Spickzettel-Struktur für schnelle Formel-Checks |
| **Karteikarten (`GDI_FLASHCARDS`, 255 Stück)** | Aktives Abfragen von Definitionen, Ports, Tupeln | Schnelles Ausmerzen von Wissenslücken vor EVA-Checks |
| **Glossar (`GLOSSARY_TERMS`)** | Nachschlagen von Fachbegriffen & Hover-Erklärungen | Klärung von Abgrenzungen (z.B. DEA vs. NEA, Hub vs. Switch) |
| **Übungsblätter 00–08 & Bash-Walkthrough** | Vertiefung durch Anwendung direkt nach der Vorlesung | Basis für Rechen-, Konstruktions- & CLI-Aufgaben |
| **Klausur-Fokus-Module (`gdi-f1`..`f4`)** | Gezieltes Schließen von Schwachstellen | Last-Minute-Training für Dauerbrenner & Fangfragen |
| **EVA-Checks (16×), EVA-Exams (12×) & EvaExam-Mirror** | Lernstandskontrolle nach Themenblöcken | Realistische Prüfungssimulation unter Zeitdruck (25 / 60 Min) |

---

## 7. Offene Rohdateien & Lücken-Check

1. **Fehlende MP3-Dateien für VL 06–14:** In `audio/` liegen physisch nur `gdi-vl-01.mp3` bis `gdi-vl-05.mp3` vor. Für VL 06–14 existieren aktuell nur die `podcastScript`-Texte in `subjects/gdi/lectures.js` (Browser-TTS).
2. **Fehlende PDF-Rohdateien für Übungsblätter 00–08:** Die Übungsblätter `gdi-u0` bis `gdi-u8` sind vollständig als Aufgaben in `subjects/gdi/gdi-data.js` digitalisiert, die ursprünglichen PDF-Dateien liegen jedoch nicht im Repository. Üb 09 (`gdi-ueb-09.pdf`) und Üb 10 (`gdi-ueb-10.pdf`) liegen als PDF vor (Üb 00–10 komplett).
3. **Fehlende PDF-Rohdatei für Bash-Walkthrough:** Das Dokument „Einführung in Bash/CLI (Fabian Lennartz)“ (`gdi-ubash`) ist inhaltlich über `gdi-106` bis `gdi-115` abgedeckt, aber nicht als PDF/Markdown-Rohdatei abgelegt.
4. **Fehlende PDF-Rohdatei `Probeklausur_EvaExam.pdf`:** Die Aufgaben 1.1–1.28 sind in `gdi-k3` und `gdi-k4` sowie im Aufgabenpool abgebildet, das Original-PDF fehlt physisch im Repo.
5. **Fehlende Original-Exports der 4 EvaExam-Termine (Okt–Nov 2026):** Die Aufgaben `gdi-176` bis `gdi-208` sind aus Screenshots/Rekonstruktionen digitalisiert; Roh-PDFs der 4 Termine liegen nicht vor.
