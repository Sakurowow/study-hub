# Fach-Übersicht: 04 Betriebswirtschaftslehre (BWL)

> **Modul:** EG 1.05 Betriebswirtschaftslehre (Hochschule Rhein-Waal)  
> **Dozent:** Mag.rer.publ. Christoph Borbe B.A., M.A.  
> **Fach-ID im Study Hub:** `bwl` (`theory-quiz`)

---

## Fach-Steckbrief & Exakte Kennzahlen

| Kennzahl | Wert | Quelle / Hinweis |
| :--- | :---: | :--- |
| **Physische Vorlesungs-PDFs** | **12** | `slides/bwl/bwl-01-oekonomie-1.pdf` bis `bwl-12-fuehrung.pdf` |
| **Physische Audio-MP3s** | **0** | Keine MP3s in `audio/` vorhanden; Audio läuft über TTS (`podcastScript`) |
| **Vorlesungsmodule** | **12** | `subjects/bwl/lectures.js` (`bwl-vl-01` bis `bwl-vl-12`) |
| **Übungsblätter** | **9** | `subjects/bwl/bwl-data.js` (`b-s1` bis `b-s9`) |
| **Übungsaufgaben (gesamt)** | **200** | `b-1` bis `b-200` in **7 Aufgaben-Sektionen** (`BWL_SECTIONS`) |
| **BWL-Checks (Kurz-Tests)** | **12** | `b-e1` bis `b-e12` (je 25 Min, 6 Aufgaben) |
| **Probeklausuren** | **6** | `b-k1` bis `b-k6` (je 60 Min, 8 Aufgaben) |
| **Klausur-Fokus-Sets** | **3** | `b-p1` bis `b-p3` (`BWL_PROJECTS`) |
| **Praxis-Fallstudien (in VL)** | **6** | Akkufabrik, Städtische Musikschule, KaLi AG / Unternehmen X, BüroMax GmbH, FIN-Übung, HSRW E-Learning |
| **Lernzettel-Karten** | **9** | `bwl-card-1` bis `bwl-card-9` (`BWL_CARDS` / `BWL_CHEATSHEET_CARDS`) |
| **Karteikarten** | **200** | `fc-bwl-001` bis `fc-bwl-200` in `subjects/bwl/flashcards.js` |
| **Glossar-Begriffe** | **9** | `gl-bwl-ext-1` bis `gl-bwl-ext-9` in `core/glossary-data.js` |

---

## Tabelle 1: Physisch abgelegte Quelldateien (`slides/bwl/`)

| Nr. | Physische Datei | Original-PDF-Name (`subtitle`) | Sprechender Name | Steckbrief |
| :---: | :--- | :--- | :--- | :--- |
| 01 | [`bwl-01-oekonomie-1.pdf`](../../slides/bwl/bwl-01-oekonomie-1.pdf) | `BWL_Einf.Ökonomie I.pdf` | Einführung in die Ökonomie I | [VL_01_Oekonomie_I.md](Vorlesungen/VL_01_Oekonomie_I.md) |
| 02 | [`bwl-02-oekonomie-2.pdf`](../../slides/bwl/bwl-02-oekonomie-2.pdf) | `BWL_Einf.Ökonomie II.pdf` | Einführung in die Ökonomie II | [VL_02_Oekonomie_II.md](Vorlesungen/VL_02_Oekonomie_II.md) |
| 03 | [`bwl-03-privat-oeff-1.pdf`](../../slides/bwl/bwl-03-privat-oeff-1.pdf) | `BWL_Privat_Öffl I.pdf` | Privat vs. Öffentliche Betriebe I | [VL_03_Privat_vs_Oeffentlich_I.md](Vorlesungen/VL_03_Privat_vs_Oeffentlich_I.md) |
| 04 | [`bwl-04-privat-oeff-2.pdf`](../../slides/bwl/bwl-04-privat-oeff-2.pdf) | `BWL_Privat_Öff II.pdf` | Privat vs. Öffentliche Betriebe II | [VL_04_Privat_vs_Oeffentlich_II.md](Vorlesungen/VL_04_Privat_vs_Oeffentlich_II.md) |
| 05 | [`bwl-05-strategie.pdf`](../../slides/bwl/bwl-05-strategie.pdf) | `BWL_Strategie.pdf` | Entscheidungsfindung & Strategieentwicklung | [VL_05_Strategie.md](Vorlesungen/VL_05_Strategie.md) |
| 06 | [`bwl-06-produktion.pdf`](../../slides/bwl/bwl-06-produktion.pdf) | `BWL_Produktion_VL.pdf` | Produktion, Break-Even & Smart Production | [VL_06_Produktion_Break_Even.md](Vorlesungen/VL_06_Produktion_Break_Even.md) |
| 07 | [`bwl-07-lager-logistik.pdf`](../../slides/bwl/bwl-07-lager-logistik.pdf) | `BWL_Lager_Logistik.pdf` | Materialwirtschaft, Lagerhaltung & Logistik | [VL_07_Lager_und_Logistik.md](Vorlesungen/VL_07_Lager_und_Logistik.md) |
| 08 | [`bwl-08-rewe-controlling.pdf`](../../slides/bwl/bwl-08-rewe-controlling.pdf) | `BWL_Int_Ex_Rechnungswesen_Controlling.pdf` | Internes & Externes ReWe sowie Controlling | [VL_08_Rechnungswesen_Controlling.md](Vorlesungen/VL_08_Rechnungswesen_Controlling.md) |
| 09 | [`bwl-09-finanzierung.pdf`](../../slides/bwl/bwl-09-finanzierung.pdf) | `BWL_FIN_VL.pdf` | Finanzwirtschaft & Stromgrößen | [VL_09_Finanzwirtschaft.md](Vorlesungen/VL_09_Finanzwirtschaft.md) |
| 10 | [`bwl-10-marketing-1.pdf`](../../slides/bwl/bwl-10-marketing-1.pdf) | `BWL_Marketing_VLI.pdf` | Marketing & Vertriebswege I | [VL_10_Marketing_I.md](Vorlesungen/VL_10_Marketing_I.md) |
| 11 | [`bwl-11-marketing-2.pdf`](../../slides/bwl/bwl-11-marketing-2.pdf) | `BWL_Marketing_VLII.pdf` | Marketing & Vertriebswege II | [VL_11_Marketing_II.md](Vorlesungen/VL_11_Marketing_II.md) |
| 12 | [`bwl-12-fuehrung.pdf`](../../slides/bwl/bwl-12-fuehrung.pdf) | `BWL_MM_Führung Workshop.pdf` | Management & Führung Workshop | [VL_12_Management_und_Fuehrung.md](Vorlesungen/VL_12_Management_und_Fuehrung.md) |

---

## Tabelle 2: Alle 12 Vorlesungen (`subjects/bwl/lectures.js`)

| Nr. | ID | Sprechender Name | Folien-PDF | Audio-Status | Steckbrief |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 01 | `bwl-vl-01` | Einführung in die Ökonomie I — VWL, BWL, Güter & Kreislauf | `bwl-01-oekonomie-1.pdf` | TTS (`podcastScript`, ~7 Min) · Keine MP3 | [VL_01_Oekonomie_I.md](Vorlesungen/VL_01_Oekonomie_I.md) |
| 02 | `bwl-vl-02` | Einführung in die Ökonomie II — Standort, Faktoren & Rechtsformen | `bwl-02-oekonomie-2.pdf` | TTS (`podcastScript`, ~7 Min) · Keine MP3 | [VL_02_Oekonomie_II.md](Vorlesungen/VL_02_Oekonomie_II.md) |
| 03 | `bwl-vl-03` | Privat vs. Öffentliche Betriebe I — Ziele, Güter, Bilanzphasen & Haushalt | `bwl-03-privat-oeff-1.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_03_Privat_vs_Oeffentlich_I.md](Vorlesungen/VL_03_Privat_vs_Oeffentlich_I.md) |
| 04 | `bwl-vl-04` | Privat vs. Öffentliche Betriebe II — Konzern, AöR, ÖPP/PPP, GmbH & AG | `bwl-04-privat-oeff-2.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_04_Privat_vs_Oeffentlich_II.md](Vorlesungen/VL_04_Privat_vs_Oeffentlich_II.md) |
| 05 | `bwl-vl-05` | Entscheidungsfindung & Strategieentwicklung (Ziele, SWOT, Ansoff, Porter) | `bwl-05-strategie.pdf` | TTS (`podcastScript`, ~7 Min) · Keine MP3 | [VL_05_Strategie.md](Vorlesungen/VL_05_Strategie.md) |
| 06 | `bwl-vl-06` | Produktion, Break-Even-Analyse, Dienstleistungen & Smart Production | `bwl-06-produktion.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_06_Produktion_Break_Even.md](Vorlesungen/VL_06_Produktion_Break_Even.md) |
| 07 | `bwl-vl-07` | Materialwirtschaft, Lagerhaltung, Logistik & Supply Chain Management | `bwl-07-lager-logistik.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_07_Lager_und_Logistik.md](Vorlesungen/VL_07_Lager_und_Logistik.md) |
| 08 | `bwl-vl-08` | Internes & Externes Rechnungswesen sowie Controlling | `bwl-08-rewe-controlling.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_08_Rechnungswesen_Controlling.md](Vorlesungen/VL_08_Rechnungswesen_Controlling.md) |
| 09 | `bwl-vl-09` | Finanzwirtschaft — Ziele, Bestandsgrößen & Stromgrößen-Abgrenzung | `bwl-09-finanzierung.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_09_Finanzwirtschaft.md](Vorlesungen/VL_09_Finanzwirtschaft.md) |
| 10 | `bwl-vl-10` | Marketing & Vertriebswege I — Kaufverhalten, SWOT/PESTEL, BCG & STP | `bwl-10-marketing-1.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_10_Marketing_I.md](Vorlesungen/VL_10_Marketing_I.md) |
| 11 | `bwl-vl-11` | Marketing & Vertriebswege II — 4Ps, Omnichannel & Dienstleistungsmarketing | `bwl-11-marketing-2.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_11_Marketing_II.md](Vorlesungen/VL_11_Marketing_II.md) |
| 12 | `bwl-vl-12` | Management & Führung Workshop — Ebenen, Modelle & Führungsstile | `bwl-12-fuehrung.pdf` | TTS (`podcastScript`, ~8 Min) · Keine MP3 | [VL_12_Management_und_Fuehrung.md](Vorlesungen/VL_12_Management_und_Fuehrung.md) |

---

## Tabelle 3: Übungsblätter, Aufgaben-Sektionen & Praxis-Fallstudien

| Typ | ID / Bereich | Sprechender Name | Herkunft | Rohdatei-Status | Aufgaben-IDs | Steckbrief |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Übungsblatt | `b-s1` bis `b-s9` | 9 Thematische Übungsblätter (Ökonomie bis Führung) | `bwl-data.js` (`BWL_SHEETS`) | Im Code abgebildet; keine Einzel-PDFs | Je 7–9 Aufgaben | [Uebungsblaetter_01_bis_09.md](Uebungen_und_Praxis/Uebungsblaetter_01_bis_09.md) |
| Aufgaben-Pool | `BWL_EXERCISES` | 200 Übungsaufgaben in 7 Sektionen | `bwl-data.js` | Im Code abgebildet | `b-1` bis `b-200` | [Aufgabenpool_200_Uebungen.md](Uebungen_und_Praxis/Aufgabenpool_200_Uebungen.md) |
| Klausur-Fokus | `b-p1` bis `b-p3` | 3 Klausur-Fokus-Sets (Rechenformeln, Strategie/Recht, Marketing/Führung) | `bwl-data.js` (`BWL_PROJECTS`) | Im Code abgebildet | 12–20 Aufgaben je Set | [Klausur_Fokus_Projekte.md](Uebungen_und_Praxis/Klausur_Fokus_Projekte.md) |
| Fallstudien | VL 02, 03, 06, 07, 09, 10 | 6 Praxis-Fallstudien (Akkufabrik, Musikschule, KaLi AG, BüroMax, FIN, HSRW) | `lectures.js` | In Vorlesungs-PDFs integriert | — | [Praxis_Fallstudien_BWL.md](Uebungen_und_Praxis/Praxis_Fallstudien_BWL.md) |

---

## Tabelle 4: Alle Prüfungsquellen (`subjects/bwl/bwl-data.js`)

| Typ | ID-Bereich | Anzahl | Umfang | Beschreibung | Steckbrief |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **BWL-Checks** | `b-e1` bis `b-e12` | 12 | je 25 Min · 6 Aufgaben | Modul-Checks zu allen 12 BWL-Themenblöcken | [BWL_Checks_01_bis_12.md](Klausuren_und_Tests/BWL_Checks_01_bis_12.md) |
| **Probeklausuren** | `b-k1` bis `b-k6` | 6 | je 60 Min · 8 Aufgaben | Prüfungsnahe Klausuren inkl. Rechen-Mix & Gesamtklausur | [Probeklausuren_01_bis_06.md](Klausuren_und_Tests/Probeklausuren_01_bis_06.md) |

---

## Tabelle 5: Nutzungs-Matrix (Lernen vs. Übungen & Prüfungen)

| Quelle | Gebraucht für LERNEN | Gebraucht für ÜBUNGEN & PRÜFUNGEN | Steckbrief |
| :--- | :--- | :--- | :--- |
| **12 Vorlesungs-PDFs & `lectures.js`** | Primäre Wissensbasis, Lernziele, Formeln, Prüfungsfallen | Direkte Vorbereitung auf alle 12 BWL-Checks & 6 Probeklausuren | `Vorlesungen/` |
| **9 Lernzettel (`BWL_CARDS`)** | Schnelle Wiederholung der Kernthemen & Formeln | Spickzettel-Struktur für Klausur-Fokus | [Lernzettel_und_Karteikarten.md](Zusatzquellen_und_Audio/Lernzettel_und_Karteikarten.md) |
| **200 Karteikarten (`flashcards.js`)** | Aktives Abrufen (Active Recall) aller 12 Module | Begriffsdefinitionen & Formel-Sicherheit | [Lernzettel_und_Karteikarten.md](Zusatzquellen_und_Audio/Lernzettel_und_Karteikarten.md) |
| **9 Glossar-Begriffe (`glossary-data.js`)** | Nachschlagen von Kernbegriffen (BEP, DB, ABC, ROI, 4P) | Präzise Fachsprache in Freitextaufgaben | [Glossar_und_Audio_Status.md](Zusatzquellen_und_Audio/Glossar_und_Audio_Status.md) |
| **TTS-Audio (`podcastScript`)** | Akustische Wiederholung unterwegs (~7–8 Min/VL) | Festigung der Prüfungsfallen | [Glossar_und_Audio_Status.md](Zusatzquellen_und_Audio/Glossar_und_Audio_Status.md) |

---

## Abschnitt 6: Offene Rohdateien & Lücken-Check

1. **Keine physischen MP3-Dateien:** Im Ordner `audio/` existieren keine BWL-MP3s. Die Audio-Wiedergabe im Study Hub erfolgt über Web Speech API / TTS auf Basis der `podcastScript`-Felder in `subjects/bwl/lectures.js`.
2. **Keine Einzel-PDFs zu den 9 Übungsblättern:** Die 9 Übungsblätter (`b-s1` bis `b-s9`) sind vollständig im Code (`subjects/bwl/bwl-data.js`) aus dem 200-Aufgaben-Pool zusammengestellt; separate Aufgabenblatt-PDFs liegen nicht im Repository.
3. **Praxis-Fallstudien ohne eigene PDFs:** Die 6 Fallstudien (Akkufabrik, Städtische Musikschule, KaLi AG / Unternehmen X, BüroMax GmbH, FIN-Übung, HSRW E-Learning) sind in den Vorlesungs-PDFs und `lectures.js` integriert.
