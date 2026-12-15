/* SUBJECTS/MCI/LEARNING-HUB.JS — Deep-Learning-Modul für 9013 MCI & Usability Engineering (WS 2026/27) */
window.LEARNING_HUB_DATA = window.LEARNING_HUB_DATA || {};

window.LEARNING_HUB_DATA['mci'] = {
  subjectId: 'mci',
  courseCode: '9013',
  title: 'Mensch-Computer Interaktion & Usability Engineering',
  examInfo: {
    date: '2027-02-28',
    durationMinutes: 0,
    format: 'Testat — Projektarbeit inklusive Präsentation (Prüfungsnr. 90131, PO 2026)',
    permittedMaterials: 'Projektartefakte, Prototyp (Figma/Marvel/Canva), Präsentationsfolien & Evaluationsdaten (SUS/UEQ/Usability-Test)',
    simulatorConfig: {
      enabled: true,
      durationMinutes: 45,
      questionCount: 20,
      passScorePercent: 50,
      mode: 'theory-quiz',
      aidsBanner: 'Projekt- & Methodencheck (Prof. Dr. Kai Essig · Prof. Dr. Ido Iurgel · Termin: 28.02.2027)'
    }
  },
  sourcesUsed: [
    'MK_1_03_MCI_UX_WS2025_26_Lecture_1_08_10_26.pdf',
    'MK_1_03_MCI_UX_WS2025_26_Lecture_2_15_10_26.pdf',
    'MK_1_03_MCI_UX_WS2025_26_Lecture_3_22_10_26.pdf',
    'MK_1_03_MCI_UX_WS2025_26_Lecture_4_29_10_26.pdf',
    'MK_1_03_MCI_UX_WS2025_26_Lecture_5_05_11_26.pdf',
    'MK_1_03_MCI_UX_WS2025_26_Lecture_6_12_11_26.pdf',
    'MK_1_03_MCI_UX_Lecture_7_Nov_19_2026.pdf',
    'MCI_UE_Lecture_8_Final.pdf',
    'MCI_UE_Lecture_9_03_12_26.pdf',
    'MCI_UE_Lecture_10_10_12_26.pdf',
    'MCI_UE_WS2023_24__bung_3_23_10_2026.pdf',
    'MCI_UE_WS2023_24__bung_4_30_10_2026_Final.pdf',
    'MCI_UE__bung_5_06_11_2026.pdf',
    'MCI_UE_Uebung_7_Fragebogen_19_11_26.pdf',
    'MCI_UE_Uebung_8_27_11_2026.pdf',
    'MCI_UE_Uebung_9_04_12_2026.pdf',
    'MCI_UE_Uebung_10_11_12_2026.pdf',
    'MCI_Uebungsblatt_Motorische_Gesetze_Beispiele.pdf',
    'Punkte__bungen_MCI_UE_WS_2026_27_ohne_Namen.pdf',
    'Eye_Tracking_Visualizer_Installation_Guide_Windows.docx',
    'Eye_Tracking_Visualizer_macOS_Student_Guide.docx',
    'kursinfos.md'
  ],
  missingSources: [],
  chapters: [
    {
      id: 'mci-ch1',
      order: 1,
      title: 'Grundlagen, ISO 9241-11/210 & Model Human Processor',
      subtitle: 'HCI-Definition, Usability vs. UX, Nutzungskontext & MHP',
      estimatedMinutes: 30,
      examRelevance: 'high',
      sourceBadges: ['VL 01–02', 'Üb 03', 'ISO 9241-11/210'],
      concepts: [
        {
          id: 'mci-c1-usability',
          title: 'Usability (DIN EN ISO 9241-11) vs. UX (ISO 9241-210)',
          intuition: 'Usability misst, ob ein Werkzeug im konkreten Kontext funktioniert; UX umfasst zusätzlich das emotionale Erleben vor, während und nach der Nutzung.',
          formal: 'Usability = Ausmaß, in dem ein System durch bestimmte Nutzer in einem bestimmten Nutzungskontext genutzt werden kann, um Ziele effektiv, effizient und zufriedenstellend zu erreichen.',
          example: 'Akkuschrauber vs. Schweizer Taschenmesser: Es gibt keinen „One Best Way“, sondern nur das passende Werkzeug für Nutzer, Aufgabe und Kontext.',
          examTrap: 'Effektivität (Ziel erreicht?) und Effizienz (Ressourcenaufwand?) niemals verwechseln.',
          latex: '\\text{Usability} = \\text{Effektivität} + \\text{Effizienz} + \\text{Zufriedenheit}'
        },
        {
          id: 'mci-c1-mhp',
          title: 'Model Human Processor (Card, Moran & Newell)',
          intuition: 'Der Mensch verarbeitet Informationen in drei gekoppelten Teilsystemen: Perzeption, Kognition und Motorik.',
          formal: 'Sensorische Register (visuell ~200 ms, auditiv ~1500 ms) → Perzeptueller Prozessor (~100 ms) → Kognitiver Prozessor (~70 ms, AG 5–7 Chunks) → Motorischer Prozessor (~70 ms).',
          example: 'Ein rotes Warnsignal wird gesehen (perzeptuell), als Gefahr erkannt (kognitiv) und löst einen Tastendruck aus (motorisch).',
          examTrap: 'Arbeitsgedächtnis fasst nur 5–7 (Miller: 7±2) Chunks; ohne Wiederholung zerfällt Information schnell.',
          latex: 'T_{\\text{Reaktion}} \\approx \\tau_P + \\tau_K + \\tau_M \\approx 240\\text{ ms}'
        }
      ],
      workedExamples: [
        {
          id: 'mci-we1',
          title: 'Usability-Metriken für eine Hochschul-App definieren',
          problem: 'Wie misst man Effektivität, Effizienz und Zufriedenheit bei der Raumsuche in einer Campus-App?',
          steps: [
            { label: '1. Effektivität', content: 'Task Completion Rate (% der Studierenden, die den korrekten Raum finden) + Fehlerquote.' },
            { label: '2. Effizienz', content: 'Time-on-Task (Sekunden bis zum Ziel) und Anzahl benötigter Taps/Klicks.' },
            { label: '3. Zufriedenheit', content: 'System Usability Scale (SUS, 0–100) oder UEQ nach dem Test.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'mci-fc1',
          prompt: 'Erkläre in eigenen Worten, warum ein Schweizer Taschenmesser nicht pauschal „bessere Usability“ als ein Akkuschrauber hat.',
          rubric: ['Nutzungskontext nennen', 'Nutzer & Aufgabe einbeziehen', 'Effektivität/Effizienz als kontextabhängig erklären'],
          modelAnswer: 'Usability existiert nach ISO 9241-11 nie isoliert, sondern immer relativ zu Nutzer, Aufgabe und Nutzungskontext. Für 100 Schrauben im Möbelbau ist der Akkuschrauber effektiver und effizienter; beim Wandern für kleine Notfälle das Taschenmesser.'
        }
      ],
      practiceFilterTags: ['Grundlagen', 'ISO 9241-11', 'Usability'],
      linkedExerciseIds: ['mci-1', 'mci-3', 'mci-4', 'mci-5', 'mci-6']
    },
    {
      id: 'mci-ch2',
      order: 2,
      title: 'Wahrnehmung, Auge, Farbe & Täuschungen',
      subtitle: 'Goldstein-Prozess, Fovea vs. Peripherie, Blindness & Kontrast',
      estimatedMinutes: 35,
      examRelevance: 'high',
      sourceBadges: ['VL 03–04', 'VL 05–07'],
      concepts: [
        {
          id: 'mci-c2-goldstein',
          title: 'Goldstein-Wahrnehmungsprozess & Visuelle Agnosie',
          intuition: 'Sehen ist kein passives Abfilmen: Zwischen Umweltreiz und Erkennung liegt aktive neuronale Verarbeitung.',
          formal: '9 Schritte: Umweltreiz → Transduktion → Transmission → Verarbeitung (keine Kopie!) → Wahrnehmung → Erkennung → Handlung.',
          example: 'Fall Dr. P. (visuelle Agnosie): Er kann Details beschreiben, erkennt aber den Handschuh nicht als Handschuh (Wahrnehmung ≠ Erkennung).',
          examTrap: 'Inattentional Blindness (Gorilla-Experiment) vs. Change Blindness (Veränderung über Schnitt/Blinzeln hinweg) sauber trennen.',
          latex: ''
        },
        {
          id: 'mci-c2-retina',
          title: 'Fovea, Stäbchen, Zapfen & Farbenblindheit',
          intuition: 'Nur ein winziger Bereich (2°) sieht scharf und farbig; die Peripherie erkennt Bewegung und Helligkeit.',
          formal: '125 Mio. Stäbchen (SW, Dämmerung) vs. 7 Mio. Zapfen (64 % L-Rot, 32 % M-Grün, 2 % S-Blau). Fovea = 2° (0,01 % Retina → 8–10 % V1).',
          example: '8 % der Männer sind rot-grün-sehschwach → Fehlerzustände niemals nur rot einfärben, sondern Icon + Text + Farbe kombinieren.',
          examTrap: 'Cornea liefert 80 % der Brechkraft (fix), Linse nur 20 % (Akkommodation).',
          latex: ''
        }
      ],
      workedExamples: [
        {
          id: 'mci-we2',
          title: 'Barrierefreie Statusanzeige entwerfen',
          problem: 'Ein Formular zeigt gültige und ungültige Eingaben aktuell nur über grüne bzw. rote Rahmen. Warum ist das problematisch?',
          steps: [
            { label: '1. Diagnose', content: 'Ca. 8 % der Männer haben eine Rot-Grün-Schwäche; zudem fehlt bei reinem Rahmen die Semantik für Screenreader.' },
            { label: '2. Lösung', content: 'Redundante Kodierung: Farbe + eindeutiges Icon (Häkchen/Ausrufezeichen) + Klartext-Fehlermeldung + Kontrast ≥ 4,5:1 (WCAG AA).' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'mci-fc2',
          prompt: 'Warum wirkt ein graues Quadrat RGB(128,128,128) auf schwarzem Hintergrund heller als auf weißem?',
          rubric: ['Simultankontrast nennen', 'Laterale Hemmung erwähnen', 'Kontextabhängigkeit der Helligkeitswahrnehmung'],
          modelAnswer: 'Durch Simultankontrast und laterale Hemmung in der Retina bewerten benachbarte Rezeptoren relative Helligkeitsunterschiede statt absoluter Pixelwerte.'
        }
      ],
      practiceFilterTags: ['Wahrnehmung', 'Auge & Farbe', 'WCAG'],
      linkedExerciseIds: ['mci-32', 'mci-33', 'mci-38', 'mci-182']
    },
    {
      id: 'mci-ch3',
      order: 3,
      title: 'Eyetracking, Visualizer & Expertise',
      subtitle: 'Fixationen, Sakkaden, Eye-Mind-Hypothese & EyeTrackingVisualizer',
      estimatedMinutes: 35,
      examRelevance: 'high',
      sourceBadges: ['VL 05–07', 'EyeTrackingVisualizer Guides'],
      concepts: [
        {
          id: 'mci-c3-eyemind',
          title: 'Fixationen, Sakkaden & Eye-Mind-Hypothese',
          intuition: 'Das Auge springt (Sakkaden) und hält kurz an (Fixationen) — wo wir lange hinschauen, dort denken wir.',
          formal: 'Fixationen: Express (<100 ms), Bild (100–300 ms), Text (>300 ms). Sakkaden: ~3/s, 30–80 ms, ballistisch, sakkadische Suppression. Strong Eye-Mind (Just & Carpenter): tiefe Verarbeitung = lange Fixationen + kurze Sakkaden.',
          example: 'Experten (z. B. Schachmeister) nutzen Chunking und zeigen bei sinnvollen Stellungen weniger, aber gezieltere Fixationen als Novizen.',
          examTrap: 'Bei zufälligen Schachstellungen bricht der Chunking-Vorteil der Experten zusammen.',
          latex: ''
        },
        {
          id: 'mci-c3-visualizer',
          title: 'EyeTrackingVisualizer (Python / WebGazer)',
          intuition: 'Webcam-basiertes Eyetracking benötigt eine saubere Kalibrierung, um Blickkoordinaten auf den Stimulus zu mappen.',
          formal: 'Workflow: 1. Python/WebGazer-Setup & Webcam-Freigabe, 2. Kalibrierung an Fixationspunkten, 3. Stimulus-Aufzeichnung, 4. Export als CSV, Heatmap (räumliche Dichte) oder Gaze Plot (zeitliche Sequenz).',
          example: 'Mit einem Gaze Plot erkennt man, ob Nutzer das Hauptmenü erst nach drei Irrwegen finden.',
          examTrap: 'Heatmap zeigt aggregierte Verweildauer, aber KEINE zeitliche Reihenfolge (dafür Gaze Plot!).',
          latex: ''
        }
      ],
      workedExamples: [
        {
          id: 'mci-we3',
          title: 'Heatmap vs. Gaze Plot in der Praxis wählen',
          problem: 'Du willst prüfen, in welcher Reihenfolge Nutzer auf einer Produktseite Preis, Bild und „Kaufen“-Button ansehen.',
          steps: [
            { label: '1. Analyse', content: 'Eine Heatmap aggregiert nur die Gesamtdauer, verliert aber die Reihenfolge 1 → 2 → 3.' },
            { label: '2. Entscheidung', content: 'Gaze Plot (Scanpath) wählen, da nummerierte Fixationskreise und Sakkadenlinien die exakte Abfolge zeigen.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'mci-fc3',
          prompt: 'Was versteht man unter sakkadischer Suppression (Spiegelphänomen)?',
          rubric: ['Während Sakkaden ist visuelle Wahrnehmung unterdrückt', 'Verhindert Bewegungsunschärfe', 'Man sieht eigene Augenbewegung im Spiegel nicht'],
          modelAnswer: 'Während einer schnellen Sakkade (30–80 ms) unterdrückt das Gehirn die visuelle Informationsverarbeitung, damit kein verschwommenes Bild entsteht — deshalb sieht man seine eigenen Augen im Spiegel nicht springen.'
        }
      ],
      practiceFilterTags: ['Eyetracking', 'Visualizer'],
      linkedExerciseIds: ['mci-75', 'mci-95', 'mci-97', 'mci-223', 'mci-224']
    },
    {
      id: 'mci-ch4',
      order: 4,
      title: 'Motorische Interaktionsgesetze (Hick, Fitts, Steering)',
      subtitle: 'Entscheidungszeit, Zielbewegung, Kanalsteuerung & Design-Konsequenzen',
      estimatedMinutes: 40,
      examRelevance: 'high',
      sourceBadges: ['VL 08–09', 'Üb Gesetze'],
      concepts: [
        {
          id: 'mci-c4-hick',
          title: 'Hick-Hyman Law (Entscheidungszeit)',
          intuition: 'Je mehr geordnete Alternativen zur Wahl stehen, desto länger dauert die Entscheidung — aber logarithmisch, nicht linear.',
          formal: 'RT = a + b · log₂(n) (mit a ≈ 50 ms, b ≈ 150 ms). Gilt nur bei bekannter/geordneter Struktur logarithmisch; bei ungeordneter Liste linear!',
          example: 'Ein alphabetisch sortiertes 8-Punkte-Menü ist deutlich schneller zu erfassen als 8 zufällig angeordnete Icons.',
          examTrap: 'Ungeordnete Listen → lineare Suche O(n), nicht logarithmisch!',
          latex: 'RT = a + b \\cdot \\log_2(n)'
        },
        {
          id: 'mci-c4-fitts',
          title: 'Fitts’ Law (Zielbewegungszeit)',
          intuition: 'Kleine, weit entfernte Buttons sind schwer und langsam zu treffen; große, nahe Buttons (oder Bildschirmränder) sind schnell.',
          formal: 'MT = a + b · log₂(D/W + 1), wobei D = Distanz zum Zielzentrum und W = Zielbreite IN BEWEGUNGSRICHTUNG.',
          example: 'Die macOS-Menüleiste am oberen Bildschirmrand hat effektiv W → ∞, da der Cursor am Rand stoppt (MT ≈ 50 ms vs. Windows ~321 ms).',
          examTrap: 'W immer in Bewegungsrichtung messen, nicht senkrecht dazu!',
          latex: 'MT = a + b \\cdot \\log_2\\left(\\frac{D}{W} + 1\\right)'
        },
        {
          id: 'mci-c4-steering',
          title: 'Steering Law (Kanalsteuerung)',
          intuition: 'Durch einen engen Tunnel oder ein kaskadierendes Untermenü zu fahren dauert linear länger, je länger und schmaler der Kanal ist.',
          formal: 'T = a + b · (W / H), wobei W = Pfadlänge und H = Kanalhöhe/-breite.',
          example: 'Bei Kaskadenmenüs dominiert oft das horizontale Steuern durch den schmalen Menüeintrag.',
          examTrap: 'Steering Law ist LINEAR in W/H, nicht logarithmisch!',
          latex: 'T = a + b \\cdot \\frac{W}{H}'
        }
      ],
      workedExamples: [
        {
          id: 'mci-we4',
          title: 'Fitts’ Law & Steering Law rechnen',
          problem: 'Fitts: D = 240 px, W = 40 px, a = 100 ms, b = 150 ms/bit. Steering: W = 552 px, H = 12 px, a = 200 ms, b = 100 ms.',
          steps: [
            { label: '1. Fitts ID', content: 'ID = log₂(240/40 + 1) = log₂(7) ≈ 2,807 bit.' },
            { label: '2. Fitts MT', content: 'MT = 100 + 150 · 2,807 ≈ 521,1 ms.' },
            { label: '3. Steering T', content: 'T = 200 + 100 · (552 / 12) = 200 + 4600 = 4800 ms.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'mci-fc4',
          prompt: 'Warum sind Pie Menus (Tortenmenüs) nach Fitts’ Law oft schneller als lineare Listenmenüs?',
          rubric: ['Kurze, gleiche Distanz D zu allen Einträgen', 'Große Zielbreite W durch Sektorfläche', 'Geringerer Index of Difficulty'],
          modelAnswer: 'In einem Pie Menu liegen alle Optionen im gleichen geringen Abstand D um den Cursor und bieten große Sektorflächen W, wodurch der Index of Difficulty log₂(D/W + 1) sinkt.'
        }
      ],
      practiceFilterTags: ['Fitts Law', 'Hick-Hyman', 'Steering Law', 'Motorik'],
      linkedExerciseIds: ['mci-114', 'mci-119', 'mci-120', 'mci-198', 'mci-227', 'mci-228']
    },
    {
      id: 'mci-ch5',
      order: 5,
      title: 'User Research: Affinity, Empathy, Fragebogen, Personas & Storyboard',
      subtitle: 'Methoden der Nutzerforschung sauber anwenden & Bias vermeiden',
      estimatedMinutes: 35,
      examRelevance: 'high',
      sourceBadges: ['Üb 03–04', 'Üb 07–09'],
      concepts: [
        {
          id: 'mci-c5-affinity-empathy',
          title: 'Affinity Map & Empathy Map (6 Felder)',
          intuition: 'Erst Beobachtungen unvoreingenommen sammeln und clustern (Affinity), dann die Perspektive des Nutzers einnehmen (Empathy).',
          formal: 'Affinity Map: Einzeln auf Zettel → still clustern → priorisieren (gegen Confirmation Bias). Empathy Map: Denken & Fühlen, Hören, Sehen, Sagen & Tun, Pain, Gain.',
          example: 'In Üb 3 & 4 werden Interview-Zitate zuerst geclustert und dann in Pain/Gain verdichtet.',
          examTrap: 'Nicht schon beim Sammeln diskutieren, sonst dominiert die lauteste Stimme (Confirmation Bias).',
          latex: ''
        },
        {
          id: 'mci-c5-persona-storyboard',
          title: 'Personas (Alan Cooper) & Storyboards',
          intuition: 'Personas machen abstrakte Zielgruppen greifbar; Storyboards zeigen das System im echten Nutzungskontext.',
          formal: 'Personas: Primär, Sekundär, Tertiär, Non-Persona. Storyboard: Zeit × Interaktion mit Dreiklang Kontext → Handlung → Konsequenz.',
          example: 'Eine Non-Persona („Technik-Experte mit Admin-Rechten“) verhindert, dass eine Senioren-App mit Profi-Features überladen wird.',
          examTrap: 'Ein Storyboard ist KEIN reines UI-Clickthrough, sondern zeigt Situation, Emotion und Ergebnis.',
          latex: ''
        }
      ],
      workedExamples: [
        {
          id: 'mci-we5',
          title: 'Fragebogen-Flow nach Übung 07 aufbauen',
          problem: 'Wie strukturiert man einen 5–8-minütigen UX-Fragebogen (8–12 Fragen) ohne Suggestivfragen?',
          steps: [
            { label: '1. Aufbau', content: 'Kontext (2) → Probleme (2–3) → Bedürfnisse (2) → Ideen (2–3) → Priorisierung (1–2).' },
            { label: '2. Qualitätssicherung', content: 'Pretest mit 1–2 Personen, danach explorativ 5–8 TN; keine Suggestivfragen, Likert-Skalen als Diverging Stacked Bar Chart visualisieren.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'mci-fc5',
          prompt: 'Wozu dient eine Non-Persona nach Alan Cooper?',
          rubric: ['Explizite Abgrenzung der Zielgruppe', 'Verhindert Feature-Creep', 'Fokussiert Designentscheidungen'],
          modelAnswer: 'Eine Non-Persona beschreibt bewusst, für wen das System NICHT entwickelt wird, um Feature-Creep zu vermeiden und das Team auf die Primär-Persona zu fokussieren.'
        }
      ],
      practiceFilterTags: ['User Research', 'Affinity Map', 'Empathy Map', 'Personas', 'Storyboard'],
      linkedExerciseIds: ['mci-141', 'mci-143', 'mci-146', 'mci-150', 'mci-154', 'mci-225', 'mci-226']
    },
    {
      id: 'mci-ch6',
      order: 6,
      title: 'Prototyping, Heuristiken & Usability Evaluation',
      subtitle: 'Lo-Fi/Hi-Fi, Nielsen 10, ISO 9241-110, Thinking Aloud & SUS',
      estimatedMinutes: 40,
      examRelevance: 'high',
      sourceBadges: ['Üb 05', 'Üb 10', 'VL Interaktionsdesign'],
      concepts: [
        {
          id: 'mci-c6-proto',
          title: 'Rapid Prototyping: Crazy 8s, Paper & Marvel/Figma',
          intuition: 'Früh billig scheitern: Erst skizzieren (Crazy 8s), dann Papierprototyp, dann klickbarer Prototyp.',
          formal: 'Crazy 8s: 8 Skizzen in 8 Minuten. Canva (390×844 px) + Marvel: Hotspots & Timer; „Hide hotspot hints“ für realistische Tests aktivieren.',
          example: 'Gossamer Condor: Schnelle Iterationen mit einfachem Material schlagen jahrelange theoretische Perfektion.',
          examTrap: 'Ohne „Hide hotspot hints“ testen Probanden nur, wie schnell sie blaue Blink-Hinweise finden.',
          latex: ''
        },
        {
          id: 'mci-c6-eval',
          title: 'Discount Usability, Nielsen 10 & SUS',
          intuition: 'Schon 5 Testpersonen finden ~85 % der Usability-Probleme; Heuristische Evaluation deckt vorab grobe Verstöße auf.',
          formal: 'SUS-Score = (Σ(Pos−1) + Σ(5−Neg)) × 2,5 (0–100, Ø ≈ 68). Thinking Aloud: Concurrent (CTA) vs. Retrospective (RTA).',
          example: 'Regel beim Usability-Test: „Shut up and let them do the talking“ — nicht eingreifen, nur beobachten.',
          examTrap: 'Heuristische Evaluation idealerweise mit 3–5 unabhängigen Evaluatoren durchführen.',
          latex: '\\text{SUS} = \\left(\\sum (\\text{Pos}-1) + \\sum (5-\\text{Neg})\\right) \\cdot 2{,}5'
        }
      ],
      workedExamples: [
        {
          id: 'mci-we6',
          title: 'SUS-Score berechnen',
          problem: 'Ein Nutzer vergibt bei den 5 positiven Items jeweils 4 Punkte und bei den 5 negativen Items jeweils 2 Punkte. Wie hoch ist der SUS-Score?',
          steps: [
            { label: '1. Positive Items', content: '5 × (4 − 1) = 15 Punkte.' },
            { label: '2. Negative Items', content: '5 × (5 − 2) = 15 Punkte.' },
            { label: '3. Skalierung', content: '(15 + 15) × 2,5 = 75 Punkte (überdurchschnittlich, Ø ≈ 68).' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'mci-fc6',
          prompt: 'Warum empfiehlt Jakob Nielsen ca. 5 Testpersonen pro Iterationsschleife?',
          rubric: ['~85 % der Usability-Probleme werden gefunden', 'Abnehmender Grenznutzen ab 5 TN', 'Budget lieber auf mehrere Iterationen verteilen'],
          modelAnswer: 'Mit 5 Testpersonen entdeckt man bereits rund 85 % der Usability-Probleme; danach wiederholen sich die Befunde, sodass man das Budget besser in die nächste Iteration nach dem Redesign steckt.'
        }
      ],
      practiceFilterTags: ['Prototyping', 'Nielsen Heuristiken', 'ISO 9241-110', 'Usability Test'],
      linkedExerciseIds: ['mci-162', 'mci-170', 'mci-215', 'mci-229', 'mci-230']
    }
  ],
  cheatsheetBlocks: [
    {
      id: 'mci-cs-1',
      category: 'Normen',
      title: 'ISO 9241-11, 9241-210 & 9241-110',
      content: '9241-11 (Usability): Effektivität, Effizienz, Zufriedenheit. 9241-210 (UX): vor, während & nach Nutzung. 9241-110 (7 Dialogprinzipien): Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität, Lernförderlichkeit, Steuerbarkeit, Fehlertoleranz, Individualisierbarkeit.',
      priority: 1
    },
    {
      id: 'mci-cs-2',
      category: 'Formeln',
      title: 'Hick-Hyman, Fitts, Steering & SUS',
      content: 'Hick: RT = a + b·log₂(n) | Fitts: MT = a + b·log₂(D/W + 1) | Steering: T = a + b·(W/H) | SUS = (Σ(Pos−1) + Σ(5−Neg)) × 2,5 (Ø ≈ 68).',
      priority: 1
    },
    {
      id: 'mci-cs-3',
      category: 'Kognition & Auge',
      title: 'Grenzwerte & Eyetracking',
      content: 'Fovea 2° · 125 Mio. Stäbchen / 7 Mio. Zapfen · 8 % Männer farbfehlsichtig · Arbeitsgedächtnis 7±2 Chunks · Fixation: Express <100 ms, Bild 100–300 ms, Text >300 ms · Sakkaden 30–80 ms.',
      priority: 2
    },
    {
      id: 'mci-cs-4',
      category: 'WCAG & Praxis',
      title: 'Barrierefreiheit (POUR)',
      content: 'Perceivable, Operable, Understandable, Robust · AA-Kontrast ≥ 4,5:1 (großer Text ≥ 3:1) · Redundante Kodierung: Farbe + Icon + Text.',
      priority: 2
    }
  ],
  specialTools: {
    'heuristic-checker': {
      id: 'heuristic-checker',
      title: 'Heuristik- & ISO-9241-110-Checker',
      description: 'Prüfe deinen Prototyp systematisch gegen alle 10 Usability-Heuristiken nach Jakob Nielsen und die 7 Dialogprinzipien der DIN EN ISO 9241-110.',
      nielsenHeuristics: [
        { id: 'n1', name: '1. Sichtbarkeit des Systemstatus', check: 'Gibt das System zeitnah klares Feedback (Ladebalken, aktiver Tab, Speicherbestätigung)?' },
        { id: 'n2', name: '2. Übereinstimmung System & reale Welt', check: 'Nutzt das UI die Sprache und mentalen Modelle der Zielgruppe statt Technik-Jargon?' },
        { id: 'n3', name: '3. Nutzerkontrolle und Freiheit', check: 'Gibt es klare „Notausgänge“ (Abbrechen, Zurück, Undo/Redo) ohne Datenverlust?' },
        { id: 'n4', name: '4. Konsistenz und Standards', check: 'Sind Begriffe, Icons, Farben und Platzierungen über alle Screens hinweg einheitlich?' },
        { id: 'n5', name: '5. Fehlervermeidung', check: 'Werden gefährliche Aktionen durch Bestätigungsdialoge oder Constraints vorab verhindert?' },
        { id: 'n6', name: '6. Wiedererkennen statt Erinnern', check: 'Sind Optionen, Aktionen und Kontext sichtbar, statt aus dem Gedächtnis abrufbar?' },
        { id: 'n7', name: '7. Flexibilität und Effizienz der Nutzung', check: 'Gibt es Shortcuts/Abkürzungen für erfahrene Nutzer, ohne Anfänger zu überfordern?' },
        { id: 'n8', name: '8. Ästhetisches und minimalistisches Design', check: 'Enthält jeder Screen nur wirklich relevante Informationen (hohes Signal-Rausch-Verhältnis)?' },
        { id: 'n9', name: '9. Hilfe bei Erkennen, Diagnose und Behebung von Fehlern', check: 'Sind Fehlermeldungen in Klartext formuliert und nennen eine konkrete Lösung?' },
        { id: 'n10', name: '10. Hilfe und Dokumentation', check: 'Ist Hilfe bei Bedarf leicht auffindbar, durchsuchbar und auf konkrete Aufgaben bezogen?' }
      ],
      iso9241110Principles: [
        { id: 'iso1', name: '1. Aufgabenangemessenheit', check: 'Unterstützt das System die Erledigung der Arbeitsaufgabe ohne unnötigen Ballast?' },
        { id: 'iso2', name: '2. Selbstbeschreibungsfähigkeit', check: 'Ist jeder Dialogschritt durch Rückmeldungen oder Erläuterungen unmittelbar verständlich?' },
        { id: 'iso3', name: '3. Erwartungskonformität', check: 'Entspricht das Verhalten den Vorkenntnissen, Konventionen und Nutzererwartungen?' },
        { id: 'iso4', name: '4. Lernförderlichkeit', check: 'Leitet das System neue Nutzer beim Erlernen der Bedienung sinnvoll an?' },
        { id: 'iso5', name: '5. Steuerbarkeit', check: 'Kann der Nutzer Richtung und Geschwindigkeit des Dialogablaufs selbst bestimmen?' },
        { id: 'iso6', name: '6. Fehlertoleranz', check: 'Kann das beabsichtigte Arbeitsergebnis trotz erkennbar fehlerhafter Eingaben mit minimalem Aufwand erreicht werden?' },
        { id: 'iso7', name: '7. Individualisierbarkeit', check: 'Lässt sich das System an individuelle Fähigkeiten und Vorlieben (z. B. Schriftgröße, Sprache) anpassen?' }
      ]
    },
    'gestalt-gallery': {
      id: 'gestalt-gallery',
      title: 'Gestaltgesetze-Galerie für UI-Design',
      description: 'Die wichtigsten Gestaltprinzipien für visuelle Hierarchie, Gruppierung und Figur-Grund-Trennung.',
      laws: [
        { id: 'g1', name: 'Gesetz der Nähe', rule: 'Nahe beieinander liegende Elemente werden als zusammengehörig wahrgenommen.', uiExample: 'Label direkt über dem zugehörigen Eingabefeld platzieren, Abstand zur nächsten Gruppe vergrößern.' },
        { id: 'g2', name: 'Gesetz der Ähnlichkeit', rule: 'Elemente mit gleicher Farbe, Form oder Größe werden als Gruppe interpretiert.', uiExample: 'Alle primären Action-Buttons teilen dieselbe Akzentfarbe und Form.' },
        { id: 'g3', name: 'Gesetz der Geschlossenheit', rule: 'Unvollständige Konturen werden vom Gehirn zu geschlossenen Formen ergänzt.', uiExample: 'Karten-Container oder dezente Rahmen/Schatten bündeln zusammengehörige Infos.' },
        { id: 'g4', name: 'Gesetz der guten Fortsetzung', rule: 'Elemente entlang einer glatten Linie oder Kurve werden als zusammenhängend gesehen.', uiExample: 'Saubere vertikale/horizontale Ausrichtung in Formularen und Tabellen.' },
        { id: 'g5', name: 'Figur-Grund-Prinzip', rule: 'Das Auge trennt automatisch Vordergrund (Figur) und Hintergrund (Grund).', uiExample: 'Modale Dialoge mit abgedunkeltem Backdrop heben die aktive Aufgabe klar hervor.' },
        { id: 'g6', name: 'Gesetz des gemeinsamen Schicksals', rule: 'Elemente, die sich gemeinsam bewegen, gehören zusammen.', uiExample: 'Beim Swipen einer Liste bewegen sich Icon, Titel und Untertitel synchron.' }
      ]
    },
    'method-compass': {
      id: 'method-compass',
      title: 'UCD-Methodenkompass',
      description: 'Wähle die passende MCI-Methode für jede Phase des Human-Centered Design.',
      phases: [
        { phase: '1. Verstehen & Kontext', methods: ['Kontextanalyse', 'Affinity Map (Miro, gegen Confirmation Bias)', 'Empathy Map (6 Felder)'] },
        { phase: '2. Zielgruppe & Anforderungen', methods: ['Fragebogen (8–12 Fragen, Pretest 1–2 P.)', 'Personas (Primär, Sekundär, Tertiär, Non-Persona)', 'Storyboard (Kontext → Handlung → Konsequenz)'] },
        { phase: '3. Ideation & Prototyping', methods: ['Crazy 8s (8 Skizzen / 8 Min.)', 'Paper Prototyping', 'Klickbarer Prototyp (Canva 390×844 + Marvel / Figma)'] },
        { phase: '4. Evaluation', methods: ['Heuristische Evaluation (Nielsen 10, 3–5 Evaluatoren)', 'Thinking Aloud Usability Test (~5 TN → ~85 % Probleme)', 'SUS (0–100, Ø 68) / UEQ / AttrakDiff / EyeTrackingVisualizer'] }
      ]
    },
    'project-guide': {
      id: 'project-guide',
      title: 'Projektarbeit & Präsentation (28.02.2027)',
      description: 'Leitfaden für die Prüfungsleistung 90131 bei Prof. Dr. Kai Essig & Prof. Dr. Ido Iurgel.',
      examDate: '2027-02-28',
      milestones: [
        { step: '1. Problemstellung & Research', deliverable: 'Affinity Map, Empathy Map, Fragebogen-Auswertung (Diverging Stacked Bar Chart)' },
        { step: '2. Zielgruppe & Szenario', deliverable: 'Primär-/Non-Persona nach Alan Cooper + Storyboard (Kontext → Handlung → Konsequenz)' },
        { step: '3. Konzeption & Prototyping', deliverable: 'Crazy 8s / Paper Prototype → Klickbarer Hi-Fi-Prototyp (Figma/Marvel, Hide hotspot hints)' },
        { step: '4. Evaluation & Iteration', deliverable: 'Heuristische Evaluation (Nielsen 10 / ISO 9241-110) + Usability-Test (5 TN) + SUS/UEQ' },
        { step: '5. Präsentation (28.02.2027)', deliverable: 'Roter Faden: Problem → Research-Erkenntnisse → Design-Entscheidungen → Evaluation → Fazit' }
      ],
      checklist: [
        'Sind alle Design-Entscheidungen mit MCI-Modellen/Normen (ISO 9241-11/110, Nielsen, Fitts/Hick, WCAG) begründet?',
        'Wurden Barrierefreiheit (Kontrast ≥ 4,5:1, redundante Kodierung) und Fehlertoleranz (Undo) berücksichtigt?',
        'Sind Live-Demo-Backup (Screenshots/Video) für die Präsentation vorhanden (Murphy’s Law)?'
      ]
    }
  }
};
