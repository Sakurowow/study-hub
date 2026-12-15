/* SUBJECTS/MCI/LECTURES.JS — Alle 8 Vorlesungen (VL 01–08) Prof. Dr. Kai Essig (HSRW) */
window.LECTURES_BY_SUBJECT = window.LECTURES_BY_SUBJECT || {};
LECTURES_BY_SUBJECT['mci'] = [
  {
    id: 'mci-vl-01',
    number: 1,
    slidesPdf: 'slides/mci/mci-vl-01.pdf',
    title: 'VL 01: Einführung in MCI & Usability Engineering, UXLab & Projekt-Roadmap',
    subtitle: 'Prof. Dr. Kai Essig · MK_1_03_MCI_UX_WS2025_26_Lecture_1_08_10_26.pdf (42 Folien)',
    durationMin: 7,
    learningGoals: [
      'Gegenstand, Ziele und Interdisziplinarität von Mensch-Computer Interaktion (MCI) und Usability Engineering (UE) einordnen',
      'Industrie 1.0 bis 5.0 sowie den Human-Centered Approach (Mensch im Mittelpunkt) verstehen',
      'Aufbau von Testat, Übungen (75 %-Grenze), Semesterprojekten (Museumssystem / ADAS + Eigenes Projekt) und Milestones kennen',
      'Zentrale Anwendungsfelder (Fahrzeugcockpits/H.I.D.E., VR/AR-Museum, Robotik, ADAMAAS-Brille) und die 7±2 Usability-Methoden überblicken'
    ],
    sections: [
      {
        heading: 'UXLab, Industrie 5.0 & Human-Centered Approach',
        body: 'Prof. Dr. Kai Essig leitet das Usability Lab / UXLab an der Hochschule Rhein-Waal (Kamp-Lintfort, u.a. Räume 02 02 115, 02 02 120, PC Pool 5) und verbindet Human Factors, UX, Design, Engineering und Psychologie. Die historische Entwicklung reicht von Industrie 1.0 (1780 Mechanisierung), 2.0 (1870 Elektrifizierung), 3.0 (1970 Automatisierung), 3.5 (1980 Globalisierung) und 4.0 (Digitalisierung) hin zu Industrie 5.0 (Personalisation & Mensch-Maschine-Kooperation). Im Human-Centered Approach stehen menschliche Wahrnehmung, Handlungsplanung, kognitive Funktionen, mentale Repräsentationen und Verhaltensstudien im Zentrum, um natürliche, intuitive und adaptive Assistenzsysteme zu entwickeln.'
      },
      {
        heading: 'Forschungs- & Anwendungsfelder in der MCI',
        body: 'Das UXLab erforscht multimodale Schnittstellen mit Eye Tracking, Motion Tracking, EEG, Biosignalen (HR, EDA), olfaktorischen Interfaces, VR/MR/AR-Simulatoren (HUBRIS & VISTA in Kooperation mit HAN Automotive Research) sowie Robotik-GUIs (Ufactory XArmLite 6, Dobot Magician Lite, Pepper). Besonders anspruchsvoll sind Fahrzeugcockpits (V2V, V2I, interne Sensoren, Infotainment — Project H.I.D.E.): Der Fahrer darf nicht von der Hauptaufgabe „sicheres Fahren“ abgelenkt werden und der Cognitive Load muss minimiert werden. Als Zukunftsbeispiel mobiler kognitiver Assistenzsysteme dient die ADAMAAS-Brille (Arbeit 4.0, Pflege 4.0, Smart Home).'
      },
      {
        heading: 'Kursstruktur, 7±2 Methoden & Semesterprojekte',
        body: 'Das Modul (2 SWS Vorlesung + 2 SWS Übung) schließt mit einem Testat ab (Prüfungsanmeldung in HISInOne ist dennoch Pflicht!). Leistungsbestandteile sind regelmäßige Kleingruppen-Übungen (2–3 Personen, mind. 75 % der Gesamtpunktzahl erforderlich) sowie ein angeleitetes Projekt (Wahl zwischen Museumssystem mit Figma-in-VR oder Fahrerassistenzsystem/ADAS) plus eigenes Abschlussprojekt (z.B. Webseite, AR-Anwendung oder Spiel; Projektbericht 8–12 Seiten). Die Vorlesung deckt Kognitionspsychologie, Motorik, UI-Gestaltung, die 7±2 wichtigsten Usability-Methoden, Eye Tracking, Tools (ProtoPie, Adobe XD, Figma, Marvel, AttrakDiff) und Evaluation ab. Übungszettel 1 (6 P, Einzelarbeit): 3 gute („Hall of Fame“) und 3 schlechte („Hall of Shame“) Schnittstellenbeispiele begründen.'
      }
    ],
    examTraps: [
      'Auch wenn das Modul „nur“ ein Testat ist, ist die Prüfungsanmeldung in HISInOne zwingend erforderlich!',
      'Industrie 4.0 = Digitalisierung/Vernetzung/KI; Industrie 5.0 = Personalisierung und harmonische Kooperation zwischen Mensch und Maschine (kollaborative Roboter).',
      'Hauptziel bei Fahrerassistenzsystemen (ADAS / Project H.I.D.E.): Nicht maximale Informationsmenge, sondern Cognitive Load reduzieren und Ablenkung von der Hauptaufgabe „sicheres Fahren“ vermeiden.'
    ],
    podcastScript: 'Willkommen zu Vorlesung eins von Mensch-Computer Interaktion und Usability Engineering bei Prof. Dr. Kai Essig. Zum Einstieg zeigt die Vorlesung, warum menschenzentrierte Gestaltung heute unverzichtbar ist: Nach Mechanisierung, Elektrifizierung, Automatisierung und Digitalisierung rückt Industrie fünf Punkt null den Menschen und die Zusammenarbeit mit intelligenten Maschinen wieder ins Zentrum. Im Human-Centered Approach analysieren wir visuelle Wahrnehmung, Kognition, mentale Repräsentationen und Verhalten, um natürliche Schnittstellen zu bauen — zum Beispiel im UXLab mit Eye Tracking, EEG, Robotik oder im Fahrzeugsimulator HUBRIS und Project H.I.D.E., wo der Fahrer trotz V2V- und V2I-Daten nicht vom sicheren Fahren abgelenkt werden darf. Merke dir auch die Spielregeln des Moduls: Anmeldung in HISInOne ist Pflicht, in den Übungen brauchst du mindestens fünfundsiebzig Prozent der Punkte, und im Projekt durchläufst du den kompletten Human-Centered-Design-Zyklus vom Problem bis zum evaluierten Prototyp in Tools wie Figma oder Marvel.'
  },
  {
    id: 'mci-vl-02',
    number: 2,
    slidesPdf: 'slides/mci/mci-vl-02.pdf',
    title: 'VL 02: Definitionen MCI/HCI/UE, Usability-Probleme & Menschliche Informationsverarbeitung',
    subtitle: 'Prof. Dr. Kai Essig · MK_1_03_MCI_UX_WS2025_26_Lecture_2_15_10_26.pdf (64 Folien)',
    durationMin: 9,
    learningGoals: [
      'MCI/HCI (ACM/IEEE), interaktives System (GI), Usability Engineering sowie MMI/HMI/MMK/MRI/HAI präzise definieren und abgrenzen',
      'Ursachen und Folgen schlechter Usability (u.a. Expert Blindness, DB-Fahrkartenautomat, Pixar „Lifted“, LINGsCARS, Kodak/Nokia) erklären',
      'Moore’s Law vs. konstante menschliche Fähigkeiten sowie komplementäre Stärken von Mensch und Computer gegenüberstellen',
      'Extero-, Proprio- und Interozeption, Model Human Processor, Homunculus, Sinnesanteile (83 % Sehen) und multimodales Behalten wiedergeben'
    ],
    sections: [
      {
        heading: 'Definitionen: MCI, HCI, Interaktives System & Abkürzungen',
        body: 'Nach ACM/IEEE ist Human-Computer Interaction (HCI) die Disziplin, die sich mit Design, Evaluation und Implementation interaktiver Computersysteme für den menschlichen Gebrauch sowie der Untersuchung der umgebenden Phänomene befasst. Die Gesellschaft für Informatik (GI) definiert ein interaktives System als Einheit aus Soft- und Hardware, die Nutzereingaben empfängt und sofortige Rückmeldung gibt (Beispiel: Star-Trek-Replikator). Drei Faktoren beeinflussen sich gegenseitig und das Design: Humans, Tasks und Technology/Computer. Begriffsabgrenzung: MMI/HMI (Mensch-Maschine-Interaktion), MMK/HMC (Fokus Kommunikation), MCI/HCI (Maschine ist Computer/IKT), MRI/HRI (Roboter, z.B. Servierroboter im Moerser Restaurant: Nutzer wollen natürliche Kommunikation, Status-Feedback und Empathie) sowie HAI (Human-Agent Interaction, Avatare). MCI umfasst Analyse, Gestaltung und Bewertung; Usability Engineering vermittelt die konkreten Mittel und Techniken, um Gebrauchstauglichkeit zu erreichen.'
      },
      {
        heading: 'Gründe & Folgen schlechter Usability — Theorie vs. Praxis',
        body: 'Gutes Schnittstellendesign (vgl. Pixar „Lifted“) bietet klare Schrittfolgen, kein Raten, unmittelbares Systemfeedback (Erfolg/Warnung), keine Bedienungsanleitung sowie Effektivität, Effizienz und Zufriedenheit (Joy of Use). In der Praxis scheitern Systeme wie DB-Fahrkartenautomaten (Gruppenticket-Video, Umstellung NRW 2010) oder LINGsCARS. Gründe sind Zeitdruck, „wir optimieren nächste Woche“, „jeder versteht das“, „wir haben das immer so gemacht“, „zu einfach sieht billig aus“, falsche Selbstsicherheit großer Marken (Kodak, Nokia) und vor allem Expert Blindness (Experten übersehen Probleme von Anfängern oder älteren Nutzern). Schlechte Schnittstellen führen zu mehr Lern-/Bearbeitungszeit, Fehlern, Unzufriedenheit, ungenutzter Funktionalität und Kaufabbruch; nachträgliche Korrekturen sind extrem teuer.'
      },
      {
        heading: 'Problem 1: Moore’s Law vs. Menschliche Fähigkeiten & Vernetztes Auto',
        body: 'Nach Gordon Moore (1965, Moore’s Law) verdoppeln sich Rechenleistung und Speicherkapazität von Silizium-Chips etwa alle 18 Monate (12–24 Monate) exponentiell — die biologischen Fähigkeiten des Menschen bleiben hingegen seit Jahrtausenden konstant. Dadurch müssen Schnittstellen immer mehr Daten verständlich darstellen. Mensch und Computer sind komplementär: Menschen erkennen hervorragend unscharfe Signale, Rauschen und komplexe/unerwartete Kommunikation; Computer brillieren bei algorithmischen Problemen, Datenspeicherung und Wiederholungen. Im vernetzten Auto wandelte sich der Fahrer vom „körperlichen Arbeiter“ (Kutsche) über den „Maschinisten“ (einzelne Taster/Schalter) zum „Kapitän und Social Networker“ mit multifunktionalen „Always-On“-Elementen.'
      },
      {
        heading: 'Problem 2: Sinne, Model Human Processor, Homunculus & Multimodalität',
        body: 'Menschliche Wahrnehmung gliedert sich in Außenwahrnehmung (Exterozeption: visuell, auditiv, taktil, olfaktorisch, Geschmack), Eigenempfindung (Propriozeption: Körperbewegung/-lage im Raum) und Interozeption (interne Signale wie Schmerz, Hunger, Durst). Das Model Human Processor (Eberleh & Streitz 1987) beschreibt die Kette: Stimuli → Sensorische Register → Perzeptueller Prozessor → Kognitiver Prozessor (mit Arbeits- und Langzeitgedächtnis) → Motorischer Prozessor → Effektoren → Reaktionen + Rückmeldung. Sensorischer und motorischer Homunculus zeigen, dass Hände, Lippen und Gesicht riesige Kortexareale einnehmen. Informationsaufnahme beim Menschen: 83 % Augen, 11 % Ohren, 3,5 % Riechen, 1,5 % Tastsinn, 1 % Geschmack. Multimodales passives Behalten nach 14 Tagen: nur Lesen 10 %, nur Hören 20 %, nur Sehen 30 %, kombiniertes Hören + Sehen 50 %.',
        formula: 'Informationsaufnahme: 83 % Sehen · 11 % Hören · 3,5 % Riechen · 1,5 % Tasten · 1 % Geschmack\nBehaltensquote (14 Tage): Lesen 10 % · Hören 20 % · Sehen 30 % · Hören+Sehen 50 %'
      }
    ],
    examTraps: [
      'Verwechsle nicht Exterozeption (5 Außensinne), Propriozeption (Körperlage/-bewegung) und Interozeption (Hunger, Durst, Schmerz)!',
      'Komplementarität: Der Mensch ist NICHT besser bei Wiederholungen oder Datenspeicherung, sondern bei unscharfen Signalen, Rauschen und unerwarteten Situationen.',
      'Im Vergleich zur direkten Mensch-Mensch-Kommunikation stehen in der MCI deutlich WENIGER Interaktionsmöglichkeiten zur Verfügung — deshalb ist explizites Systemfeedback unverzichtbar.'
    ],
    podcastScript: 'In Vorlesung zwei legen wir das definitorische Fundament. Nach ACM und IEEE beschäftigt sich Human-Computer Interaction mit Design, Evaluation und Implementation interaktiver Systeme für Menschen. Die Gesellschaft für Informatik betont dabei Hard- und Software als Einheit mit sofortiger Rückmeldung. Warum scheitern trotzdem so viele Systeme, wie der berühmte DB-Fahrkartenautomat oder überladene Websites wie LINGsCARS? Ein Hauptgrund ist Expert Blindness: Entwickler kennen das System perfekt und vergessen die Sicht von Einsteigern. Gleichzeitig wächst die Technik nach Moore’s Law exponentiell, während unsere menschlichen Fähigkeiten konstant bleiben. Deshalb müssen wir den Menschen als informationsverarbeitendes System verstehen — abgebildet im Model Human Processor aus perzeptuellem, kognitivem und motorischem Prozessor. Merke dir für die Prüfung die Sinnesanteile: dreiundachtzig Prozent visuell, elf Prozent auditiv, drei Komma fünf Prozent olfaktorisch, eins Komma fünf Prozent taktil und ein Prozent Geschmack — und dass kombiniertes Hören und Sehen nach vierzehn Tagen fünfzig Prozent Behaltensleistung erzielt statt nur zehn Prozent beim reinen Lesen.'
  },
  {
    id: 'mci-vl-03',
    number: 3,
    slidesPdf: 'slides/mci/mci-vl-03.pdf',
    title: 'VL 03: Human Factors — Wahrnehmungsprozess, Kapazitätsgrenzen & Blindness-Phänomene',
    subtitle: 'Prof. Dr. Kai Essig · MK_1_03_MCI_UX_WS2025_26_Lecture_3_22_10_26.pdf (45 Folien)',
    durationMin: 8,
    learningGoals: [
      'Wahrnehmung als aktiven, konstruktiven Prozess (Einfluss von Erfahrung, Erwartung, Gedächtnis, Bias) verstehen',
      'Goldsteins 9-stufigen zyklischen Wahrnehmungsprozess inkl. Transduktion und neuronaler Transformation vollständig erklären',
      'Wahrnehmung vs. Erkennung anhand von Visueller Agnosie (Fall Dr. P.) sauber trennen',
      'Kapazitätsgrenzen (Alvarez & Franconeri; Arbeitsgedächtnis), Inattentional Blindness und Change Blindness (5 Ursachen) auf UI-Design übertragen'
    ],
    sections: [
      {
        heading: 'Wahrnehmungspsychologie & Goldsteins 9-stufiger Wahrnehmungsprozess',
        body: 'Wahrnehmung ist der Prozess der (Wieder-)Erkennung, Organisation und Interpretation sensorischer Informationen, um ihnen Bedeutung zu geben — stark geprägt von Vorerfahrung, Erwartungen, Gedächtnis und Voreingenommenheit (z.B. „halb voll vs. halb leer“). Wie bei einem Theaterstück laufen unzählige unbewusste „Behind-the-Scenes“-Prozesse ab. Goldsteins zyklisches Modell (S. 6–9, Beispiel Eiscreme / Ellen sieht Motte am Baum) umfasst 4 Komponenten und 9 Schritte: (1) Umweltreiz, (2) beachteter Reiz, (3) Reiz auf den Rezeptoren (0,4 mm dünne Netzhaut); (4) Transduktion (Umwandlung von Umweltenergie in elektrische Energie — Analogie: Geldautomat/ATM), (5) Transmission (Weiterleitung an das Gehirn; ohne Weiterleitung keine Wahrnehmung), (6) Verarbeitung (anders als beim Telefon keine 1:1-Kopie, sondern neuronale Transformation!); (7) bewusste Wahrnehmung, (8) Erkennung/Kategorisierung („Motte“), (9) Handlung (verändert wieder den Reiz) — durchgängig beeinflusst von (Top-down-)Wissen.'
      },
      {
        heading: 'Wahrnehmung ≠ Erkennung (Visuelle Agnosie) & Kapazitätsgrenzen',
        body: 'Der berühmte neurologische Fall „Dr. P.“ (Oliver Sacks) beweist, dass Wahrnehmung (Perception) und Erkennung (Recognition) getrennte Prozesse sind: Dr. P. erkannte wegen eines Hirntumors (Visuelle Agnosie = „Störung des Erkennens“) vertraute Objekte wie einen blauen Gummihandschuh oder Gesichter nicht als Ganzes, obwohl er alle Einzelteile sah und Schüler an ihrer Stimme erkannte. Zudem unterliegt das menschliche System strengen Kapazitätsgrenzen: Beim visuellen Objekt-Tracking (Alvarez & Franconeri 2007) lassen sich maximal 4–5 bewegte Objekte gleichzeitig verfolgen (bis zu 8 bei langsamer Bewegung). Das Arbeitsgedächtnis hält nur etwa 5–7 Einheiten (Items) gleichzeitig aktiv.'
      },
      {
        heading: 'Inattentional Blindness & Change Blindness',
        body: 'Bei Inattentional Blindness (Unaufmerksamkeitsblindheit) wird ein unerwartetes Objekt selbst bei direktem Hinsehen nicht wahrgenommen, weil die begrenzte Aufmerksamkeit anderweitig gebunden ist — klassisch belegt durch die Monkey Business Illusion (Simons & Chabris 1999: Gorilla beim Basketballpässe-Zählen) und das Tür-Experiment (Simons & Levin 1998: 50 % der Passanten bemerkten den Austausch ihres Gesprächspartners nicht). Change Blindness (Veränderungsblindheit, J. Kevin O’Regan 2000; Filmfehler in New Moon, Blade Runner, Ace Ventura; „Whodunnit?“-Spot) beschreibt das Übersehen von Szenenänderungen über Sakkaden, Blinzeln, Schnitte oder leere Bildschirme hinweg. Fünf Ursachen: (1) Overwriting (neues Bild überschreibt altes), (2) First Impressions (nur erster Eindruck gespeichert), (3) Nothing is stored, (4) Nothing is compared, (5) Feature Combination (Merkmale beider Zeitpunkte werden vermischt).',
        formula: 'Tracking-Limit (Alvarez & Franconeri 2007): 4–5 bewegte Objekte (langsam: max. 8)\nArbeitsgedächtnis: 5–7 Items | Simons & Levin (1998): 50 % übersehen Personentausch'
      }
    ],
    examTraps: [
      'Goldstein-Vergleich: Ein Telefon überträgt eine exakte Kopie des Signals; das Gehirn hingegen verarbeitet und transformiert die elektrischen Signale unterwegs!',
      'Inattentional Blindness (unerwartetes Objekt während fokussierter Aufgabe übersehen) ≠ Change Blindness (Änderung zwischen Zeitpunkt T1 und T2 über eine kurze Unterbrechung wie Blinzeln/Sakkade übersehen).',
      'Dr. P. war NICHT blind — bei visueller Agnosie funktionieren Auge und Wahrnehmung der Einzelteile, aber die Kategorisierung/Erkennung ist gestört.'
    ],
    podcastScript: 'Vorlesung drei fragt provokant: Wie gut ist unsere Wahrnehmung eigentlich? Die ehrliche Antwort: Sie ist ein hochaktiver, aber stark begrenzter Konstruktionsprozess. Nach Goldstein läuft Wahrnehmung zyklisch in neun Schritten ab: vom Umweltreiz über den beachteten Reiz und die Rezeptoren auf der nur null Komma vier Millimeter dünnen Netzhaut über Transduktion, Weiterleitung und neuronale Transformation bis zu bewusster Wahrnehmung, Erkennung und Handlung — ständig beeinflusst von Vorwissen. Dass Sehen nicht automatisch Erkennen bedeutet, beweist der Fall von Doktor P. mit visueller Agnosie. Außerdem hat unser Gehirn enge Limits: maximal vier bis fünf schnell bewegte Objekte nach Alvarez und Franconeri und fünf bis sieben Elemente im Arbeitsgedächtnis. In der Praxis führt das zu Inattentional Blindness — wie beim Gorilla von Simons und Chabris oder dem Tür-Experiment mit fünfzig Prozent Übersehensquote — sowie zu Change Blindness über Blinzeln und Sakkaden hinweg. Merke dir alle fünf Ursachen der Change Blindness: Overwriting, First Impressions, Nothing is stored, Nothing is compared und Feature Combination.'
  },
  {
    id: 'mci-vl-04',
    number: 4,
    slidesPdf: 'slides/mci/mci-vl-04.pdf',
    title: 'VL 04: Menschliche Wahrnehmung — Das Auge, Netzhaut, Gesichtsfeld & Farbsehen',
    subtitle: 'Prof. Dr. Kai Essig · MK_1_03_MCI_UX_WS2025_26_Lecture_4_29_10_26.pdf (52 Folien)',
    durationMin: 9,
    learningGoals: [
      'Sichtbares Spektrum (380–780 nm), Sehbahn (Auge → LGN → V1) sowie Dorsal („Where“) vs. Ventral („What“) Stream erklären',
      'Aufbau und Optik des Auges (Sklera, Cornea 80 %, Linse 20 % & Akkommodation, Pupille Miosis/Mydriasis, Myopie/Hyperopie) sicher beherrschen',
      'Netzhautschichten, Blinden Fleck, Stäbchen (125 Mio.) vs. Zapfen (7 Mio.), Fovea (2°) und Cortical Magnification Factor kennen',
      'Gesichtsfeldzonen, ergonomische Blickwinkel, asymmetrischen Perceptual Span (Aaltonen 2000), S/M/L-Zapfen und Farbenblindheit auf UIs anwenden'
    ],
    sections: [
      {
        heading: 'Sehbahn, Sichtbares Spektrum & Anatomie/Optik des Auges',
        body: 'Der Mensch sieht nur ein extrem schmales Band elektromagnetischer Wellen von ca. 380 bis 780 nm (Weiß = Überlagerung vieler Wellenlängen, Schwarz = keine Reflexion). Visuelle Signale wandern über Auge → Sehnerv → Corpus geniculatum laterale (LGN im Thalamus) → primärer visueller Kortex (V1/Striate Cortex). Von dort teilen sie sich (Goldstein 2010, S. 74) in den Dorsalen Pfad („Where-Pathway“ → Parietallappen: räumliche Lage) und den Ventralen Pfad („What-Pathway“ → Temporallappen: Objekterkennung). Die weiße Sklera (0,4–1,2 mm) schützt den Augapfel. Die durchsichtige Cornea (Hornhaut, wie eine Windschutzscheibe) liefert 80 % der Brechkraft, ist aber starr. Die elastische Linse liefert 20 % und fokussiert über die Ziliarmuskulatur (Akkommodation: flach für Ferne, bauchig für Nähe). Die Iris regelt über Miosis (Verengung) und Mydriasis (Weitung) die Pupille (1,5 bis 8–12 mm). Fehlsichtigkeit: Kurzsichtigkeit (Myopie) = Augapfel zu lang, Brennpunkt vor der Netzhaut; Weitsichtigkeit (Hyperopie) = Augapfel zu kurz, Brennpunkt hinter der Netzhaut.'
      },
      {
        heading: 'Netzhautschichten, Blinder Fleck, Stäbchen/Zapfen & Fovea',
        body: 'Die Netzhaut (Retina) verarbeitet Reize bereits vor dem Gehirn: Pigmentepithel (Nährstoffe, absorbiert Streulicht), Photorezeptoren, Horizontal- & Amakrinzellen (Lichtadaption, Kontrasterhöhung), Bipolarzellen und Ganglienzellen (Axone bilden den Sehnerv). Am Austritt des Sehnervs (~15–20°) liegt der Blinde Fleck ohne Photorezeptoren. Photorezeptoren: ca. 125 Mio. Stäbchen (sehr lichtempfindlich, Schwarz-Weiß, 200–250 Graustufen, 0 in der Fovea, Maximum bei 15–20°) vs. ca. 7 Mio. Zapfen (Tageslicht, Farbsehen, ~150 Farbtöne / ~7 Mio. Farben, Maximum in der Fovea). Die Fovea deckt nur 2° Gesichtsfeld ab, erhält aber durch den Cortical Magnification Factor (Azzopardi & Cowey 1993) gewaltige Rechenleistung: 0,01 % der Netzhautfläche → 8–10 % des visuellen Kortex V1!'
      },
      {
        heading: 'Gesichtsfeldzonen, Ergonomische Blickwinkel & Perceptual Span',
        body: 'Das Gesichtsfeld gliedert sich in Foveal (1–2°, feine Details), Parafoveal (2–5°) und Peripher (6–220°, räumliche Orientierung, grobe Strukturen, besonders empfindlich für Bewegung, aber ungenau). Wegen der winzigen 2°-Fovea müssen unsere Augen ständig wandern. Ergonomische Blickwinkel: bevorzugter Bereich ±15° (30°), max. Augenbewegung ±35° (70°), Kopfdrehung ±60° (120°), max. Kopf+Auge ±95° (190°). Beim Lesen ist die Wahrnehmungsspanne (Perceptual Span, Antti Aaltonen 2000) asymmetrisch: 3–4 Buchstaben links und 14–15 Buchstaben rechts vom Fixationspunkt (Faustregel: 1° ≈ 3–4 Buchstaben).'
      },
      {
        heading: 'Farbsehen, S/M/L-Zapfen & Farbenblindheit',
        body: 'Farbe erlaubt die Unterscheidung strukturloser Flächen gleicher Helligkeit und ermöglicht nach Gegenfurtner & Rieger (2000) die schnelle Objektsegmentierung in texturierten natürlichen Szenen. Drei Zapfentypen bilden die Basis des RGB-Farbraums: L-Zapfen (Rot, ~560–565 nm, ca. 64 %), M-Zapfen (Grün, ~530–535 nm, ca. 32 %) und S-Zapfen (Blau, ~420 nm, nur ca. 2 %). Da S-Zapfen rar sind und meist außerhalb der Fovea liegen, werden intensiv blaue kleine Details/Texte weniger scharf wahrgenommen als rote oder grüne! Farbenblindheit betrifft ca. 8 % der Männer (v.a. M-Defekt 6,1 %, L-Defekt 2,45 %, S-Defekt 0,011 %) und 0,5 % der Frauen (~300 Mio. Menschen weltweit), am häufigsten als Rot-Grün-Schwäche.',
        formula: 'Brechkraft: Cornea 80 % (fix) + Linse 20 % (Akkommodation)\nCortical Magnification: 0,01 % Retina (Fovea 2°) → 8–10 % V1\nZapfen: 64 % L (Rot) · 32 % M (Grün) · 2 % S (Blau) | Farbenblind: 8 % Männer, 0,5 % Frauen'
      }
    ],
    examTraps: [
      'Nicht die Linse, sondern die CORNEA liefert 80 % der Brechkraft des Auges — die Linse übernimmt nur die feine Anpassung (20 % Akkommodation)!',
      'In der Fovea sitzen AUSSCHLIESSLICH Zapfen (0 Stäbchen), und S-Zapfen (Blau) liegen überwiegend außerhalb der Fovea → keine feine blaue Schrift auf dunklem Grund!',
      'Dorsal = „Where“ (Parietallappen, Raum/Lage), Ventral = „What“ (Temporallappen, Objekterkennung) — klassische Verwechslungsfalle!'
    ],
    podcastScript: 'Vorlesung vier taucht tief in die Biologie des Sehens ein. Wir sehen nur Wellenlängen von dreihundertachtzig bis siebenhundertachtzig Nanometern. Nach der Verarbeitung im Auge wandert das Signal über den Sehnerv und das LGN im Thalamus zum visuellen Kortex und teilt sich dort in den dorsalen Where-Pfad für räumliche Lage und den ventralen What-Pfad für Objekterkennung. Merk dir bei der Augenoptik die achtzig-zwanzig-Regel: achtzig Prozent der Brechkraft kommen von der starren Hornhaut, zwanzig Prozent von der anpassungsfähigen Linse durch Akkommodation. Auf der Netzhaut sitzen rund einhundertfünfundzwanzig Millionen Stäbchen für das Schwarz-Weiß-Sehen und sieben Millionen Zapfen für Farbe. Scharf sehen wir nur im winzigen Zwei-Grad-Bereich der Fovea — doch durch den Cortical Magnification Factor belegen diese null Komma null ein Prozent der Netzhaut ganze acht bis zehn Prozent des visuellen Kortex. Beim Farbsehen dominieren vierundsechzig Prozent L-Zapfen für Rot und zweiunddreißig Prozent M-Zapfen für Grün, während nur zwei Prozent S-Zapfen für Blau zuständig sind und meist außerhalb der Fovea liegen. Deshalb taugt reines Blau schlecht für feine UI-Texte — und da acht Prozent der Männer farbfehlsichtig sind, dürfen UIs nie allein auf Farbe setzen.'
  },
  {
    id: 'mci-vl-05',
    number: 5,
    slidesPdf: 'slides/mci/mci-vl-05.pdf',
    title: 'VL 05: Eyetracking — Blickbewegungen, Fixationen, Sakkaden & Visualisierung',
    subtitle: 'Prof. Dr. Kai Essig · MK_1_03_MCI_UX_WS2025_26_Lecture_5_05_11_26.pdf (37 Folien)',
    durationMin: 8,
    learningGoals: [
      'Gaze Cueing (Baby-Anzeige), Blue Water Spa und die 3 Faktoren der Farbunterscheidung für wirksames UI-Design nutzen',
      'Konjunktive vs. disjunktive Augenbewegungen sowie alle drei Fixationsarten mit exakten Millisekunden-Grenzen unterscheiden',
      'Sakkaden (Geschwindigkeit, Dauer, Ballistik, sakkadische Suppression), Smooth Pursuit, Vergenz und Mikrobewegungen/Nystagmus erklären',
      'Heatmap-Parameter (Gauß-Radius σ, Dauergewichtung), Tobii Pro Glasses 3 + OptiTrack sowie WGazer/WebGazer anwenden'
    ],
    sections: [
      {
        heading: 'Blicklenkung im UI-Design & 3 Faktoren der Farbunterscheidung',
        body: 'Eye-Tracking zeigt gnadenlos, was Nutzer wirklich betrachten: Auf überladenen Seiten wie LINGsCARS verliert sich die Aufmerksamkeit; bei Blue Water Spa konzentrieren sich Fixationen auf Preise und primären CTA statt auf Footer oder Chat-Popups. In der berühmten Baby-Werbeanzeige (Gaze Cueing / Joint Attention) fixieren Betrachter in Version A (Baby schaut den Betrachter an) fast nur das Gesicht, während in Version B (Baby blickt zur Überschrift) der Blick automatisch auf Headline, Text und Markenlogo gelenkt wird. Drei Faktoren erschweren die Farbunterscheidung: (1) Farblosigkeit / geringe Sättigung (Colorlessness), (2) geringe Größe/Breite der Farbfläche (Size) und (3) großer räumlicher Abstand zwischen zwei Farbflächen (Separation).'
      },
      {
        heading: 'Augenbewegungen: Fixationen, Sakkaden, Smooth Pursuit & Vergenz',
        body: 'Eye-Tracking (Blickbewegungsmessung) erfasst räumlich-zeitliche Blickpfade (spatial-temporal scanpaths) auf 2D- oder 3D-Stimuli. Man unterscheidet konjunktive Bewegungen (beide Augen in gleiche Richtung: Sakkaden, Smooth Pursuit) und disjunktive Bewegungen (entgegengesetzte Richtung: Vergenz). Fixationsarten nach Dauer: I. Expressfixation (<100 ms: hochüberlernte Reize wie Logos), II. Bildverarbeitung (100–300 ms: Emotionen & Bilder), III. Textverarbeitung (>300 ms: Lesen & komplexe Zusammenhänge). Sakkaden sind schnelle, ruckartige, ballistische Sprünge (ca. 3/s, Dauer 30–80 ms, max. 100 ms, 30–500 °/s, max. ~1000 °/s), die nach dem Start nicht mehr willkürlich gestoppt werden können; währenddessen ist die Informationsverarbeitung unterdrückt (Sakkadische Suppression → Spiegelphänomen). Smooth Pursuit folgt bewegten Objekten in dynamischen Szenen (25–40 °/s nach Boff & Lincoln 1988; bis 80 °/s nach Velichkowsky et al. 2003). Vergenzbewegungen fokussieren Tiefe sehr langsam (4–20 °/s; Konvergenz schneller als Divergenz).'
      },
      {
        heading: 'Mikrobewegungen, Nystagmus, Heatmap-Parameter & Tools',
        body: 'Photorezeptoren reagieren primär auf Lichtänderungen — stünde das Auge völlig still, würde das Bild verblassen. Deshalb laufen permanent Mikrobewegungen ab: Drift (langsames Abdriften bis 10 Winkelminuten), Tremor (40–100 Hz, <1 Winkelminute), Mikrosakkaden (Korrektur zurück aufs Ziel, ~10 Winkelminuten) sowie Nystagmus (Zugfenster-Phänomen: langsame Folgephase bis 80 °/s + schneller Rücksprung bis 500 °/s). Im Python Eye Tracking Visualizer bestimmen zwei Parameter die Heatmap: Der Gauß-Radius σ (Standard 45 px; klein = 20 px zeigt scharfe lokale Cluster, groß = 60 px verschmilzt Hotspots) steuert die räumliche Glättung; die Dauergewichtung unterscheidet zwischen Fixationsanzahl (AUS) und kumulierter Betrachtungszeit (AN; Opacity 0,73, Farbskala Grün → Gelb → Orange → Rot). Hardware & Software: Mobile Tobii Pro Glasses 3 (auch kombiniert mit OptiTrack Motion Capture für 3D-Kinematik) sowie lokales Webcam-Tracking mit WGazer/WebGazer (Kalman-Filter, lokale Datenschutz-Ausführung).',
        formula: 'Fixationen: Express <100 ms · Bild 100–300 ms · Text >300 ms\nSakkaden: ~3/s · 30–80 ms (max. 100 ms) · 30–500 °/s (max. 1000 °/s)\nSmooth Pursuit: 25–40 °/s (max. 80 °/s) | Vergenz: 4–20 °/s (Konvergenz > Divergenz)'
      }
    ],
    examTraps: [
      'Spiegelphänomen: Man sieht seine eigenen Augen im Spiegel nicht springen wegen der sakkadischen Suppression (Informationsverarbeitung während Sakkaden unterdrückt)!',
      'Heatmap-Falle: Ein größerer Radius σ bedeutet NICHT längere Betrachtungszeit, sondern stärkere räumliche Glättung; Fixationsdauer wird nur über „Weight by Fixation Duration = ON“ berücksichtigt!',
      'Smooth Pursuit gibt es NUR in dynamischen Szenen mit bewegten Objekten — ohne bewegtes Ziel springt das Auge sakkadisch!'
    ],
    podcastScript: 'In Vorlesung fünf geht es um Eyetracking und die Mechanik unserer Augenbewegungen. Ein klassisches Praxisbeispiel ist die Baby-Werbeanzeige: Schaut das Baby den Betrachter direkt an, kleben die Blicke am Gesicht; blickt es dagegen zur Headline, folgen unsere Augen automatisch über Gaze Cueing auf Text und Logo. Bei Augenbewegungen trennen wir konjunktive Bewegungen in gleicher Richtung von disjunktiven Vergenzbewegungen für die Tiefe. Die drei Fixationsarten solltest du sicher kennen: Expressfixation unter einhundert Millisekunden für Logos, Bildverarbeitung zwischen einhundert und dreihundert Millisekunden und Textverarbeitung über dreihundert Millisekunden. Sakkaden sind ballistische Sprünge von dreißig bis achtzig Millisekunden Dauer bei bis zu fünfhundert Grad pro Sekunde — und währenddessen schaltet das Gehirn die Wahrnehmung stumm, weshalb du deine eigenen Augen im Spiegel nie springen siehst. Und merk dir für Auswertungen im Python Visualizer: Der Gauß-Radius regelt die räumliche Glättung, während die Dauergewichtung entscheidet, ob die Heatmap Fixationsanzahl oder gesamte Verweildauer zeigt.'
  },
  {
    id: 'mci-vl-06',
    number: 6,
    slidesPdf: 'slides/mci/mci-vl-06.pdf',
    title: 'VL 06: Praxis Eye Tracking, Geschichte, Eye-Mind-Hypothese & Expertise',
    subtitle: 'Prof. Dr. Kai Essig · MK_1_03_MCI_UX_WS2025_26_Lecture_6_12_11_26.pdf (51 Folien)',
    durationMin: 9,
    learningGoals: [
      'Historische Meilensteine (Javal 1879, Huey 1908, Buswell 1922, Yarbus 1950/1964) und die 6 Eye-Tracking-Technologien einordnen',
      'Aufgabenabhängigkeit (Yarbus), Strong Eye-Mind Hypothesis (Just & Carpenter) und Analysemethoden (AOI, Scanpath, Attentional Landscapes, RTA) anwenden',
      'Kognitive Expertise (de Groot 1964, Chunking- & Template-Theorie) von perzeptuell-motorischer Expertise (Occlusion Paradigm, Antizipation) abgrenzen',
      'Alle 5 Merkmale von Deliberate Practice sowie die Necessary-vs.-Sufficient-Debatte wiedergeben'
    ],
    sections: [
      {
        heading: 'Geschichte & Systeme des Eye Trackings',
        body: 'Die systematische Augenbewegungsforschung begann 1879 mit Émile Javal, der per Spiegel entdeckte, dass Lesen nicht glatt verläuft, sondern aus Fixationen und Sakkaden besteht. 1908 baute Edmund Burke Huey den ersten Eye-Tracker (Kontaktlinse mit Aluminium-Pointer), 1922 entwickelte Guy Thomas Buswell den ersten nicht-invasiven optischen Eye-Tracker (Lichtreflexe auf Film). Sechs heutige/historische Systemklassen: (1) Elektrookulogramm (EOG, Elektroden um das Auge), (2) Kontaktlinsen mit Spiegel oder Induktionsspulen (präziseste, aber aufwendigste/invasive Methode mit Kopffixierung), (3) Limbus-/Pupillentracking, (4) Purkinje-Refraktionstechnik (1.–4. Purkinje-Reflexe), (5) Corneal Reflection (CR) und (6) Videobasiertes Eye-Tracking (Pupillenzentrum + CR, 250–1000 Hz, 0,5–1° Genauigkeit). Die Systemwahl richtet sich nach Messbereich, Genauigkeit, Sampling Rate und experimentellen Bedingungen.'
      },
      {
        heading: 'Aufgabenabhängigkeit, Eye-Mind-Hypothese & Analysemethoden',
        body: 'Alfred L. Yarbus (1950/1964) zeigte an Repins Gemälde „Der unerwartete Besucher“ mit 7 verschiedenen Aufgabenstellungen, dass Blickpfade extrem aufgabenabhängig sind. Marcel Just & Patricia Carpenter (1980er) formulierten die Strong Eye-Mind Hypothesis („Eyes are a window to the mind“): Je länger ein Objekt fixiert wird, desto intensiver wird es kognitiv verarbeitet — tiefe Verarbeitung = lange Fixationen + kurze Sakkaden; grobe Verarbeitung = kurze Fixationen + lange Sakkaden. Analysemethoden: Scanpath-Animation, Regionenanalyse (AOIs, z.B. Ritex-Website: 26–40-Jährige betrachten Bereiche länger und wechseln häufiger als 16–25-Jährige; EyeDataAnalyser Essig/Pohl/Ritter 2005), Attentional Landscapes (3D), A/B-Testing (Sunsilk-Anzeige mit Gaze Cueing auf die Flasche) sowie qualitative Ergänzungen (Interviews, Think-Aloud, Retrospective Think-Aloud/RTA). Eye-Tracking funktioniert auch in der vergleichenden Kognitionsforschung (Affen, Pfauenhennen nach Yorzinski et al. 2013).'
      },
      {
        heading: 'Kognitive & Perzeptuell-Motorische Expertise sowie Deliberate Practice',
        body: 'Anders als allgemeines Problemlösen (flexible Heuristiken) beruht Expertise auf domänenspezifischem Wissen und Erfahrung. Kognitive Expertise (Adriaan de Groot 1964, Schachgroßmeister vs. normale Experten mittels Lautem Denken): Beide Gruppen planen ähnlich viele Züge voraus und haben dieselben Arbeitsgedächtnis-Grenzen, aber Großmeister erfassen die Kernstruktur der Stellung in Sekunden statt >15 Minuten! Ursache sind Chunks (vertraute Muster mit verknüpften Lösungen im Langzeitgedächtnis) und größere Templates (Template-Theorie). Beweis: Bei ZUFÄLLIGEN Schachstellungen sind Großmeister nicht besser als Anfänger, weil Chunking versagt! Perzeptuell-motorische Expertise (Tennis, Fußball): Bei ≥200 ms einfacher Reaktionszeit und <500 ms Flugzeit eines 150-mph-Aufschlags gelingt die Reaktion nur durch Antizipation früher Körperhinweise (belegt durch zeitliche und räumliche Okklusion im Occlusion Paradigm — Experten leiden stärker unter Verdeckung; Beispiel Cristiano Ronaldo im Dunkeln). Experte wird man nicht durch bloßes Wiederholen, sondern durch Deliberate Practice (5 Merkmale): (1) hochstrukturiert zur Schwächenbeseitigung, (2) angemessener Schwierigkeitsgrad, (3) eng überwacht mit konstantem Feedback, (4) stundenlanges Feintuning leichter Variationen, (5) nicht intrinsisch spaßig (oft mit Coach). Debatte: Notwendig ja — aber ob allein hinreichend oder ob Talent nötig ist, bleibt umstritten (Nature vs. Nurture).',
        formula: 'Eye-Mind: Tiefe Verarbeitung = lange Fixationen + kurze Sakkaden\nGrobe Verarbeitung = kurze Fixationen + lange Sakkaden\nVideobasiertes ET: 250–1000 Hz · Fehler 0,5–1°'
      }
    ],
    examTraps: [
      'de Groot (1964) verglich Schachgroßmeister NICHT mit Anfängern, sondern mit normalen Experten — und beide rechneten ähnlich viele Züge voraus!',
      'Bei zufällig verteilten Schachfiguren verlieren Großmeister ihren Gedächtnisvorteil, weil keine sinnvollen Chunks im Langzeitgedächtnis aktiviert werden können.',
      'Im Occlusion Paradigm leiden EXPERTEN stärker unter verdeckten Körperpartien als Novizen — gerade weil sie diese frühen kinematischen Hinweise zur Antizipation nutzen!'
    ],
    podcastScript: 'Vorlesung sechs verbindet Eye-Tracking-Praxis und -Geschichte mit der Psychologie menschlicher Expertise. Die Blickforschung startet achtzehnhundertneunundsiebzig bei Émile Javal mit einem Spiegel, geht über Hueys Kontaktlinsen-Pointer neunzehnhundertacht und Buswells ersten optischen Tracker neunzehnhundertzweiundzwanzig bis zu modernen videobasierten Systemen mit zweihundertfünfzig bis eintausend Hertz. Zwei Schlüsselkonzepte für die Prüfung: Yarbus bewies die starke Aufgabenabhängigkeit von Blickpfaden, und Just und Carpenter prägten die Strong Eye-Mind Hypothesis — tiefe Verarbeitung zeigt sich durch lange Fixationen und kurze Sakkaden, grobe Orientierung umgekehrt. Im zweiten Teil erfährst du, was Experten ausmacht: Nach de Groot erfassen Schachgroßmeister sinnvolle Stellungen durch Chunking und Templates im Langzeitgedächtnis in Sekunden statt fünfzehn Minuten — bei zufälligen Stellungen verschwindet dieser Vorteil aber komplett. Bei Sportlern wie im Tennis oder bei Cristiano Ronaldo sorgt Antizipation trotz zweihundert Millisekunden Reaktionszeit für den Vorsprung, nachweisbar im Occlusion Paradigm. Und echte Expertise entsteht nur durch Deliberate Practice: strukturiert, auf passendem Niveau, mit ständigem Feedback, Feintuning und selten einfach nur spaßig.'
  },
  {
    id: 'mci-vl-07',
    number: 7,
    slidesPdf: 'slides/mci/mci-vl-07.pdf',
    title: 'VL 07: Visuelle Verarbeitung, Optische Täuschungen, Laterale Hemmung & MCI-Farbrichtlinien',
    subtitle: 'Prof. Dr. Kai Essig · MK_1_03_MCI_UX_Lecture_7_Nov_19_2026.pdf (92 Folien)',
    durationMin: 10,
    learningGoals: [
      'Bottom-Up (datengesteuert) vs. Top-Down (wissensgesteuert) sowie serielle vs. parallele Verarbeitung sicher unterscheiden',
      'Kognitive (Penrose-Dreieck, Adelson Checker Shadow) und retinale optische Täuschungen (Nachbilder 20–30 s, Komplementärfarben) erklären',
      'Rezeptive Felder (ON-/OFF-Zentrum), Laterale Hemmung, Mach’sche Bänder (inkl. Rechenmodell) und das Hermann-Gitter (inkl. Schiller & Carvey 2005) verstehen',
      'Externe Farblimitierungen, Simultankontrast (RGB 128,128,128), MCI-Farbrichtlinien und die 4 HCI-Synthese-Erkenntnisse anwenden'
    ],
    sections: [
      {
        heading: 'Bottom-Up vs. Top-Down & Serielle vs. Parallele Verarbeitung',
        body: 'Expertise ist strikt domänenspezifisch (mehr Erfahrung ≠ pauschal besseres Sehen). Visuelle Wahrnehmung kombiniert zwei Richtungen: Bottom-Up-Verarbeitung ist datengesteuert (beginnt mit dem unbekannten sensorischen Reiz ohne vorgefasstes Wissen, z.B. Anfänger im Flugzeugcockpit). Top-Down-Verarbeitung ist theorie-/wissensgesteuert und nutzt Erwartungen und Weltwissen (z.B. Kanizsa-Scheinwürfel oder der berühmte Lesefehler „PARIS IN THE THE SPRING“, bei dem das doppelte „THE“ überlesen wird). Serielle Verarbeitung läuft langsam Schritt für Schritt ab (Fahranfänger bei erster Fahrstunde; mühsame visuelle Suche bei „Finding Waldo“), während hochgeübte Profis (Beispiel Jason Statham beim Fahren) Teilaufgaben parallel und automatisiert bewältigen.'
      },
      {
        heading: 'Optische Täuschungen: Gehirn vs. Auge & Kontextabhängigkeit',
        body: 'Bei optischen Täuschungen nehmen wir etwas wahr, das physikalisch so nicht existiert — in der MCI gilt: Optische Täuschungen bei Schnittstellen unbedingt vermeiden! Zwei Ursachen: (1) Gehirn (kognitiv-interpretativ): Das Auge liefert korrekte Linien, aber das Gehirn interpretiert per 3D-Erfahrung (Beispiel Penrose-Dreieck: lokal plausibel, räumlich unmöglich). (2) Auge (physiologisch-retinal): Visuelle Nachbilder entstehen durch Ermüdung der Farbrezeptoren nach 20–30 s Starren → beim Blick auf eine weiße Fläche dominieren die Gegenfarben (Blau ↔ Gelb, Rot ↔ Cyan, Grün ↔ Magenta). Kontextabhängige Helligkeitswahrnehmung zeigt Edward Adelsons Checker Shadow Illusion (Feld A und B haben exakt denselben Grauwert!) sowie ein homogener grauer Balken vor einem Schwarz-Weiß-Verlauf: Das visuelle System ist sensitiver für relative Unterschiede als für absolute Helligkeitsstufen.'
      },
      {
        heading: 'Rezeptive Felder, Laterale Hemmung, Mach’sche Bänder & Hermann-Gitter',
        body: 'Ein rezeptives Feld ist der Netzhautbereich (Gruppe von Photorezeptoren), der die Antwort einer Ganglienzelle beeinflusst. ON-Zentrum-Zellen werden durch Licht im Zentrum (+) erregt und im Umfeld (−) gehemmt (OFF-Zentrum umgekehrt): Hell im Zentrum + Dunkel im Umfeld → SEHR HOHE Antwort; Dunkel im Zentrum + Hell im Umfeld → SEHR GERINGE Antwort. An einer Hell-Dunkel-Kante führt diese Laterale Hemmung zur Kantenverstärkung (Mach’sche Bänder: scheinbare helle/dunkle Säume). Rechenmodell (10 % Hemmung an direkte Nachbarn, Hell=100, Dunkel=20): A=80, B=80, C=100−10−2=88 (heller Rand!), D=20−10−2=8 (dunkler Rand!), E=16, F=16. Beim Hermann-Gitter entstehen graue Flecken an weißen Kreuzungen, weil das hemmende Umfeld dort an 4 Stellen auf Weiß liegt (auf der Straße nur an 2); am Fixationspunkt verschwinden sie, da die rezeptiven Felder der Foveola winzig sind. Wichtige Ergänzung: Laut Schiller & Carvey (2005) reicht das klassische Zentrum-Umfeld-Modell allein nicht — auch orientierungsselektive Verarbeitung wirkt mit.',
        formula: 'Stufenkante (10 % lat. Hemmung; Hell=100, Dunkel=20):\nA=80 · B=80 · C=88 (Überschwinger) | D=8 (Unterschwinger) · E=16 · F=16'
      },
      {
        heading: 'Simultankontrast, MCI-Farbrichtlinien & 4 HCI-Erkenntnisse',
        body: 'Simultankontrast bewirkt, dass identisches Grau RGB (128,128,128) vor dunklem Hintergrund deutlich heller wirkt als vor hellem — Kontraste daher immer im echten Nutzungskontext prüfen! Externe Farblimitierungen sind Display-Unterschiede, Graustufenanzeigen, Blickwinkel, Umgebungslicht und starke Sonneneinstrahlung. MCI-Farbrichtlinien: Ungünstige Paare bei Farbenblindheit meiden (Schwarz/Dunkelrot, Dunkelgrün/Dunkelrot, Blau/Violett, Hellgrün/Weiß); hohe Kontraste über Sättigung & Helligkeit; redundante Kodierung (Farbe + Form, Icon, Text, Sprache, Bewegung); ausreichend große Farbflächen, Konturen, geringe Entfernung, kulturelle Konventionen (Rot = Warnung) und ggf. anpassbare Farben. Vier HCI-Synthese-Erkenntnisse: (1) Information entdecken, (2) richtig interpretieren, (3) Wissen & Erwartungen berücksichtigen, (4) mit echten Nutzern überprüfen — Leitfrage: Nicht nur „Was zeigen wir?“, sondern „Was nehmen Nutzer wahr?“.'
      }
    ],
    examTraps: [
      'Mach-Bänder-Rechnung sicher beherrschen: Cell C (heller Rand) = 100 − 10 − 2 = 88; Cell D (dunkler Rand) = 20 − 10 − 2 = 8!',
      'Beim Hermann-Gitter NICHT vergessen: Die 10 % Hemmung sind nur eine Modellannahme, und Schiller & Carvey (2005) zeigten, dass auch orientierungsselektive Prozesse beteiligt sind!',
      'Nachbilder (20–30 s Starren) entstehen im AUGE (Rezeptorermüdung in der Retina), das Penrose-Dreieck im GEHIRN (kognitive 3D-Interpretation).'
    ],
    podcastScript: 'Vorlesung sieben schlägt die Brücke von der visuellen Verarbeitung bis zu konkreten MCI-Farbrichtlinien. Merke dir die Gegensätze: Bottom-Up ist datengesteuert, Top-Down ist wissensgesteuert — genau deshalb überlesen wir bei „PARIS IN THE THE SPRING“ fast immer das zweite „THE“. Bei optischen Täuschungen unterscheiden wir kognitive Täuschungen im Gehirn wie das Penrose-Dreieck von retinalen Täuschungen im Auge wie negativen Nachbildern nach zwanzig bis dreißig Sekunden Starren in den Gegenfarben Blau-Gelb, Rot-Cyan und Grün-Magenta. Zentral für die Kantenwahrnehmung sind rezeptive Felder mit ON- und OFF-Zentrum sowie laterale Hemmung: Im Rechenmodell mit einhundert für Hell und zwanzig für Dunkel springt die Randzelle auf achtundachtzig hoch und die dunkle Nachbarzelle auf acht hinunter — das erzeugt Mach’sche Bänder. Auch beim Hermann-Gitter wirken kleine Foveola-Felder und laut Schiller und Carvey zweitausendfünf zusätzlich orientierungsselektive Mechanismen. Für dein UI-Design heißt das: Prüfe Simultankontrast wie identisches RGB einhundertachtundzwanzig immer im realen Kontext, vermeide schlechte Farbpaare wie Dunkelgrün und Dunkelrot und nutze konsequent redundante Kodierung mit Formen, Icons und Labels.'
  },
  {
    id: 'mci-vl-08',
    number: 8,
    slidesPdf: 'slides/mci/mci-vl-08.pdf',
    extraPdfs: [{ label: 'Üb Interaktionsgesetze (PDF)', url: 'slides/mci/mci-ueb-interaktionsgesetze.pdf' }],
    title: 'VL 08: Motorische Gesetze — Hick-Hyman Law, Fitts’ Law & Steering Law',
    subtitle: 'Prof. Dr. Kai Essig · MCI_UE_Lecture_8_Final.pdf (47 Folien)',
    durationMin: 9,
    learningGoals: [
      'Das Hick-Hyman-Gesetz anwenden, RT berechnen und den Zusammenhang zu Cognitive Load & Nutzererfahrung erklären',
      'Automatische vs. kontrollierte motorische Handlungen sowie den Speed-Accuracy Trade-off für GUI-Design nutzen',
      'Fitts’ Law exakt berechnen (inkl. Index of Difficulty ID) und den Geschwindigkeitsvorteil von macOS- vs. Windows-Menüs herleiten',
      'Steering Law (Pfadintegral & Rechteckformel) sowie kombinierte Gesamtzeiten für kaskadierende Menüs und Computerspiele (Defender) anwenden'
    ],
    sections: [
      {
        heading: 'Hick-Hyman-Gesetz (Entscheidungszeit & Cognitive Load)',
        body: 'Das Hick-Hyman-Gesetz beschreibt die Reaktions-/Entscheidungszeit RT bei n gleich wahrscheinlichen Alternativen: RT = a + b · log2(n), mit Richtwerten a ≈ 50 ms (konstante Such-/Grundzeit) und b ≈ 150 ms (Nutzer-/Gerätekonstante). Die Entscheidungszeit wächst linear mit dem Informationsgehalt log2(n) (in Bit), also logarithmisch mit der Anzahl der Optionen. Erfahrung senkt die Steigung b deutlich (Trained Users < Average Users < Novice Users). Praxisbeispiel: Eine überladene TV-Fernbedienung mit ~45 Tasten erzeugt hohen Cognitive Load und lange RT; eine reduzierte Fernbedienung mit wenigen Kernfunktionen senkt n und die Entscheidungszeit drastisch.',
        formula: 'Hick-Hyman-Gesetz: RT = a + b · log2(n)   (Richtwerte: a ≈ 50 ms, b ≈ 150 ms)'
      },
      {
        heading: 'Menschliche Motorik, Speed-Accuracy Trade-off & Fitts’ Law',
        body: 'Motorik (lat. „Motor“ = Beweger) umfasst Finger-, Hand-/Arm- und Ganzkörperbewegungen (Maus, Tastatur, Touchscreen, VR, Gesten). Man unterscheidet automatische Aufgaben (gut gelernt, z.B. A–M aufsagen, gewohnter Weg, dominante Hand) von kontrollierten Aufgaben (neu/ungewohnt, z.B. M–A rückwärts, gekreuzte Hände); Alltagsaufgaben mischen beides. Der Speed-Accuracy Trade-off besagt: Je schneller eine Bewegung, desto ungenauer — je genauer, desto langsamer (individuell abhängig von Alter, Übung, Fitness, Gesundheit). Fitts’ Law modelliert die Bewegungszeit MT zu einem bereits erkannten Ziel der Breite W (in Bewegungsrichtung) im Mittenabstand D: MT = a + b · log2(D/W + 1), mit ID = log2(D/W + 1), a = 50 ms, b = 150 ms. Design-Folgen: Ziele groß genug machen (Menü A mit Icon+Text schlägt kleine reine Icons in Menü B), Zusammengehöriges nah platzieren, feste Positionen nutzen und interaktive Listen kurz halten. Mac vs. Windows: Die macOS-Menüleiste klebt immer oben am Bildschirmrand → der Mauszeiger kann nicht überschießen, also W → ∞! Bei D = 50 px ergibt sich MT_Mac = 50 + 150·log2(50/∞ + 1) = 50 ms vs. MT_Win (W = 20 px) = 50 + 150·log2(3,5) ≈ 321 ms.',
        formula: 'Fitts’ Law: MT = a + b · ID = a + b · log2(D / W + 1)   (a = 50 ms, b = 150 ms)\nMac-Menü (W → ∞): MT = 50 ms   vs.   Windows (D = 50 px, W = 20 px): MT ≈ 321 ms'
      },
      {
        heading: 'Steering Law, Kaskadierende Menüs & Transfer auf Computerspiele',
        body: 'Das Steering Law (Steuerungsgesetz, Accot & Zhai) beschreibt das Führen eines Zeigers durch schmale oder gebogene Pfade („Heißer Draht“, kurvige Straße): T = a + b · ∫_S (1 / W(s)) ds. Im Gegensatz zu Fitts’ Law wächst die Zeit LINEAR mit der Pfadlänge und umgekehrt proportional zur Breite! Für rechteckige GUI-Elemente (Untermenüs) gilt vereinfacht T = a + b · (W / H), wobei W hier die Pfadlänge entlang der Bewegung und H die Kanalhöhe senkrecht dazu ist! Bei kaskadierenden Menüs (z.B. Apple → Dock → Unten positionieren, a = 600 ms, b = 150 ms/bit) kombiniert man vertikale Fitts-Bewegungen mit horizontalem Steering Law: T = [a1 + b1·log2(n·h/h + 1)] + [a2 + b2·(w/h)] + [a3 + b3·log2(m + 1)]. Im Transfer auf Computerspiele (Arcade-Klassiker „Defender“) machen alle drei Gesetze Spiele spannend: Hick’s Law durch Zeitdruck bei vielen Gegnern/Optionen, Fitts’ Law durch kleine/entfernte Trefferziele und Steering Law durch enge Korridore oder Asteroidenfelder.',
        formula: 'Steering Law allgemein: T = a + b · ∫_S (1 / W(s)) ds   |   Rechteck: T = a + b · (W / H)\nKaskadenmenü: T = [a1 + b1·log2(n + 1)] + [a2 + b2·(w / h)] + [a3 + b3·log2(m + 1)]'
      }
    ],
    examTraps: [
      'Achtung Symbol-Falle! Bei Fitts’ Law ist W die Zielbreite IN Bewegungsrichtung; in der vereinfachten Steering-Law-Formel T = a + b · (W/H) ist W die PfadLÄNGE und H die KanalHÖHE!',
      'Fitts’ Law setzt voraus, dass das Ziel bereits erkannt ist (keine visuelle Suchzeit!), und wächst LOGARITHMISCH; Steering Law wächst hingegen LINEAR mit der Pfadlänge!',
      'Bei der Mac-Menüleiste wird log2(D/∞ + 1) = log2(1) = 0 — übrig bleibt genau die Grundzeit a = 50 ms (NICHT 0 ms!).'
    ],
    podcastScript: 'In Vorlesung acht lernst du die drei wichtigsten quantitativen Gesetze der MCI — und alle drei sind absolute Rechen-Favoriten für Prüfungen. Erstens das Hick-Hyman-Gesetz: Die Entscheidungszeit RT gleich a plus b mal Logarithmus zur Basis zwei von n, typischerweise mit a gleich fünfzig und b gleich einhundertfünfzig Millisekunden. Je mehr gleichzeitige Optionen wie auf einer überladenen Fernbedienung, desto höher der Cognitive Load — und Übung senkt die Steigung b. Zweitens Fitts’ Law für gezielte Bewegungen zu einem bereits erkannten Ziel: MT gleich a plus b mal log zwei von D durch W plus eins. Deshalb sind größere Buttons mit Textlabel besser als winzige Icons, und deshalb schlägt die macOS-Menüleiste am oberen Bildschirmrand das Windows-Menü: Weil der Cursor am Rand stoppt, geht W gegen unendlich, der Logarithmus wird null, und übrig bleiben exakt fünfzig Millisekunden gegenüber rund dreihunderteinundzwanzig Millisekunden bei zwanzig Pixeln Menühöhe. Drittens das Steering Law für enge Korridore wie kaskadierende Untermenüs: T gleich a plus b mal W durch H. Achtung bei den Variablen: Hier ist W die Pfadlänge und H die Kanalhöhe, und die Zeit wächst linear statt logarithmisch — genau deshalb ist horizontales Navigieren durch lange schmale Untermenüs so fehleranfällig.'
  },
  {
    id: 'mci-vl-09',
    number: 9,
    slidesPdf: 'slides/mci/mci-vl-09.pdf',
    extraPdfs: [
      { label: 'Üb Interaktionsgesetze (PDF)', url: 'slides/mci/mci-ueb-interaktionsgesetze.pdf' },
      { label: 'Üb 09 Storyboard (PDF)', url: 'slides/mci/mci-ueb-09-storyboard.pdf' }
    ],
    title: 'VL 09: Farbunterscheidung, Motorische Modelle (Woodworth/Pie Menu) & Einstieg Intelligente Maschinen',
    subtitle: 'Prof. Dr. Kai Essig · MCI_UE_Lecture_9_03_12_26.pdf (62 Folien)',
    durationMin: 9,
    learningGoals: [
      'Hermann-Gitter, Simultankontrast, die 3 Faktoren erschwerter Farbunterscheidung und die 4 HCI-Synthese-Erkenntnisse anwenden',
      'Grenzen des Hick-Hyman-Gesetzes (logarithmisch vs. linear bei unbekannten/ungeordneten Items) erklären',
      'Woodworths Zwei-Komponenten-Modell, Pie Menus vs. Rectangular/Linear Menus und Steering Law im Mac-Finder-Untermenü beherrschen',
      'Den Übergang von klassischen GUIs zu intelligenten, autonomen Maschinen und deren Wahrnehmungsherausforderungen einordnen'
    ],
    sections: [
      {
        heading: 'Farbunterscheidung, Simultankontrast & 4 HCI-Synthese-Erkenntnisse',
        body: 'Aufbauend auf Hermann-Gitter und Simultankontrast bestimmen drei Faktoren, wie schwer Farben unterscheidbar sind: (1) geringe Sättigung (Colorlessness), (2) kleine/dünne Objekte (Size) und (3) großer räumlicher Abstand (Separation). Die 4 HCI-Synthese-Erkenntnisse fassen das visuelle System zusammen: (1) Information entdecken, (2) richtig interpretieren, (3) Wissen & Erwartungen berücksichtigen, (4) mit echten Nutzern überprüfen — Leitfrage: Nicht nur „Was zeigen wir?“, sondern „Was nehmen Nutzer wahr?“.'
      },
      {
        heading: 'Hick-Hyman-Grenze, Woodworth-Modell, Pie Menus & Steering Law',
        body: 'Das Hick-Hyman-Gesetz wächst nur bei bekannter, geordneter Struktur logarithmisch (RT = a + b · log2(n)); bei völlig unbekannten oder ungeordneten Items muss der Nutzer linear suchen (lineare Suchzeit!). Fitts’ Law lässt sich über Woodworths Zwei-Komponenten-Modell erklären: (1) grobe, schnelle Initialbewegung (dominiert von Distanz D) und (2) präzise Zielkorrektur per visuellem Feedback (dominiert von Zielbreite W). Bei Menüs schlagen Pie Menus (radiale Anordnung, alle Einträge nah und groß) Rectangular Menus, die wiederum Linear Menus übertreffen. Im Mac-Finder-Untermenü kombiniert die Gesamtzeit vertikales Fitts’ Law mit horizontalem Steering Law.'
      },
      {
        heading: 'Einstieg: Intelligente Maschinen & Autonome Systeme',
        body: 'Moderne MCI geht über Desktop-GUIs hinaus: Intelligente Maschinen (autonome Fahrzeuge, Roboter) müssen komplexe, dynamische Umwelten wahrnehmen, interpretieren und sicher mit Menschen interagieren.'
      }
    ],
    examTraps: [
      'Hick-Hyman-Falle: Logarithmisch gilt NUR bei bekannter/geordneter Struktur — bei unbekannten/ungeordneten Items wächst die Suchzeit LINEAR!',
      'Woodworth-Modell: Phase 1 (Initialbewegung) hängt von D ab, Phase 2 (Zielkorrektur) von W.'
    ],
    podcastScript: 'Vorlesung neun vertieft visuelle Richtlinien und motorische Modelle. Merke dir die drei Faktoren erschwerter Farbunterscheidung: geringe Sättigung, kleine oder dünne Objekte und großer Abstand. Die zentrale Leitfrage lautet: Nicht nur was zeigen wir, sondern was nehmen Nutzer wahr? Bei den motorischen Gesetzen gibt es zwei wichtige Präzisierungen: Erstens gilt Hick-Hyman nur bei bekannter oder geordneter Struktur logarithmisch — bei unbekannten Items sucht man linear. Zweitens erklärt Woodworths Zwei-Komponenten-Modell Fitts’ Law über eine grobe Initialbewegung nach Distanz D und eine präzise Zielkorrektur nach Breite W. Deshalb sind Pie Menus schneller als rechteckige und lineare Menüs.'
  },
  {
    id: 'mci-vl-10',
    number: 10,
    slidesPdf: 'slides/mci/mci-vl-10.pdf',
    extraPdfs: [
      { label: 'Üb 10 Prototyp (PDF)', url: 'slides/mci/mci-ueb-10-prototyp.pdf' }
    ],
    title: 'VL 10: Intelligente Maschinen, Buxton’s/Murphy’s Law & Menschliches Gedächtnis',
    subtitle: 'Prof. Dr. Kai Essig · MCI_UE_Lecture_10_10_12_26.pdf (63 Folien)',
    durationMin: 10,
    learningGoals: [
      'Meilensteine autonomer Systeme (DARPA Challenges 2004/2005/2007, Ernst Dickmanns, HitchBOT, Sami Haddadin) und Wahrnehmungsgrenzen (Inverse Projektion, Verdeckung, Blickwinkelinvarianz) erklären',
      'Buxton’s Law (Threshold of complexity, God’s Law) und Murphy’s Law (Fehlertoleranz, Undo, Live-Demo-Backup) auf UX-Design anwenden',
      'Sensorisches Register (Sperling 1960), Kurzzeitgedächtnis (20 s–min, 30–100 ms), Primacy-Recency-Effekt (Ebbinghaus) und Chunking (Miller 1956, 7±2) sicher beherrschen'
    ],
    sections: [
      {
        heading: 'Intelligente Maschinen & Wahrnehmungsherausforderungen',
        body: 'Meilensteine autonomer Systeme: DARPA Grand Challenge 2004 (Mojave 240 km, 0 im Ziel, CMU Sandstorm 11,78 km), 2005 (5 im Ziel, Stanley/Stanford 6:54 h), 2007 Urban Challenge (Boss/CMU, Ø 14 mph); Pionier Ernst Dickmanns (1986 UniBwM, 1987 Autobahn ~90 km/h, 1994 PROMETHEUS Paris VaMP & VITA-1/2); soziales Experiment HitchBOT (2014 Kanada/NL/DE erfolgreich, 2015 in Philadelphia zerstört); Sami Haddadin (TUM: Embodiment & First-Order Principle Networks). Wahrnehmungsgrenzen: Gesichtserkennung am Flughafen < 50 % (Sinha 2002), Inverse Projektion (2D-Retinabild → mehrdeutige 3D-Welt), Verdeckung & Rauschen sowie fehlende Blickwinkelinvarianz.'
      },
      {
        heading: 'Moore (1965), Buxton’s Law & Murphy’s Law',
        body: 'Während technische Versprechen exponentiell wachsen (Moore 1965 / Buxton’s Law), bleibt die menschliche Kapazität (God’s Law) flach → ab dem „Threshold of complexity“ sinkt die Nutzbarkeit („Less is more“). Murphy’s Law (1949 g-Kraft-Experiment: „Everything that can go wrong, will go wrong“) fordert Fehlertoleranz, Eingabevalidierung, Undo, Verständnis für ASR-Probleme („Zwei Schotten im Aufzug“), Warnung vor überladener AR (Hyper Reality) und für Live-Demos: trotz 99 % Tests immer ein Backup-Video bereithalten!'
      },
      {
        heading: 'Gedächtnis: Sperling (1960), KZG, Primacy-Recency & Miller (1956)',
        body: 'Informationsfluss: Sensorische Register (ikonisch, echoisch, haptisch) → KZG ↔ LZG. George Sperling (1960) zeigte 12 Buchstaben für 50 ms: Ganzbericht liefert nur 4–5 Items, Teilbericht per Tonhöhe beweist aber vollständige Speicherung im ikonischen Register (Zerfall nach > 2,5 s). Das KZG hält Infos 20 s bis wenige Minuten (Recognize-and-act-Zyklus 30–100 ms; Recognition leichter als Free Recall). Primacy-Recency-Effekt (Ebbinghaus, U-Kurve): Anfang und Ende werden besser erinnert; Recency verschwindet bei Zwischenaufgabe (UX-Beispiel: iPad Air 2 Landingpage). Chunking (George A. Miller 1956): 5–9 Chunks (7 ± 2) auf Basis subjektiven Vorwissens; Haltbarkeit 1 Chunk 70–226 s, 3 Chunks 5–34 s; Lernen eines Chunks dauert 5–10 s.',
        formula: 'Sperling (1960): 12 Buchstaben / 50 ms → Ganzbericht 4–5, Zerfall > 2,5 s\nKZG: 20 s – wenige Min. | Recognize-and-act: 30–100 ms | Miller (1956): 7 ± 2 Chunks'
      }
    ],
    examTraps: [
      'Sperling (1960): Im Teilbericht zeigt sich, dass alle 12 Buchstaben kurzzeitig im sensorischen Register gespeichert waren — der Zerfall erfolgt erst nach > 2,5 s!',
      'Primacy-Recency-Effekt: Eine Ablenkung/Zwischenaufgabe direkt nach der Liste zerstört den Recency-Effekt (letzte Items), nicht den Primacy-Effekt!'
    ],
    podcastScript: 'Vorlesung zehn spannt den Bogen von autonomen Fahrzeugen bis zum menschlichen Gedächtnis. Bei intelligenten Maschinen prägen DARPA Grand Challenge, Ernst Dickmanns, HitchBOT und Sami Haddadin die Geschichte — während Inverse Projektion, Verdeckung und Blickwinkelinvarianz die Wahrnehmung erschweren. Buxton’s Law warnt vor dem Threshold of complexity: Weniger ist mehr. Und Murphy’s Law erinnert an Fehlertoleranz, Undo und Backup-Videos bei Live-Demos. Beim Gedächtnis solltest du drei Klassiker kennen: Sperlings Teilbericht-Experiment von neunzehnhundertsechzig mit zwölf Buchstaben für fünfzig Millisekunden, den Primacy-Recency-Effekt nach Ebbinghaus sowie George Millers sieben plus minus zwei Chunks von neunzehnhundertsechsundfünfzig.'
  }
];
