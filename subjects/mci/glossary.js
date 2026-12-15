/* SUBJECTS/MCI/GLOSSARY.JS — 30 Kernbegriffe für MCI & Usability Engineering (UX) */
const MCI_GLOSSARY_TERMS = [
  {
    id: 'gl-mci-1',
    subjectId: 'mci',
    term: 'Usability',
    aliases: ['Gebrauchstauglichkeit', 'Ease of Use'],
    category: 'Grundlagen & Normen',
    short: 'Ausmaß, in dem ein System durch bestimmte Nutzende in einem bestimmten Nutzungskontext effektiv, effizient und zufriedenstellend genutzt werden kann (ISO 9241-11).',
    detail: 'Usability hat zwei Seiten: (1) ein Qualitätsattribut eines Produkts und (2) ein Prozess bzw. Methodenbündel während der Entwicklung. Es gibt kein „One Best Way“ — Usability hängt immer von Zielgruppe, Aufgabe und Nutzungskontext ab (z.B. Akkuschrauber in der Fabrik vs. Schweizer Taschenmesser am Berg).',
    example: 'Ein Fahrkartenautomat hat schlechte Usability, wenn Reisende ohne Anleitung kein Gruppenticket für 3 Personen lösen können.'
  },
  {
    id: 'gl-mci-2',
    subjectId: 'mci',
    term: 'User Experience',
    aliases: ['UX', 'Nutzungserlebnis', 'Joy of Use'],
    category: 'Grundlagen & Normen',
    short: 'Wahrnehmungen und Reaktionen einer Person, die aus der tatsächlichen oder erwarteten Nutzung eines Produkts entstehen (ISO 9241-210).',
    detail: 'Während Usability enger und technischer auf die Nutzung selbst (Effektivität, Effizienz) fokussiert, ist UX ganzheitlich und umfasst alle Phasen: vor der Nutzung (Anticipated Use / Erwartung), während der Nutzung (Usability + Feel / Joy of Use) und nach der Nutzung (emotionale Bindung oder Distanz).',
    example: 'UX umfasst Look (Glaubwürdigkeit, Harmonie), Feel (Joy of Use, Interaktion) und Usability (Funktionalität, Intuitivität).'
  },
  {
    id: 'gl-mci-3',
    subjectId: 'mci',
    term: 'ISO 9241-11',
    aliases: ['DIN EN ISO 9241-11', 'Effektivität', 'Effizienz', 'Zufriedenheit'],
    category: 'Grundlagen & Normen',
    short: 'Internationale Norm zur Definition von Usability über Effektivität, Effizienz und Zufriedenheit im Nutzungskontext.',
    detail: 'Effektivität misst Genauigkeit und Vollständigkeit der Zielerreichung (Indikatoren: Lösungsqualität, Fehlerhäufigkeit). Effizienz setzt die Zielerreichung ins Verhältnis zum Ressourcenaufwand (Zeit, kognitive Mühe). Zufriedenheit beschreibt Wohlbefinden und positive Einstellung der Nutzenden.',
    example: 'Ein Fahrerassistenzsystem ist effektiv, wenn Gefahren erkannt werden, und effizient, wenn der Fahrer nicht abgelenkt wird.'
  },
  {
    id: 'gl-mci-4',
    subjectId: 'mci',
    term: 'ISO 9241-110',
    aliases: ['Dialogprinzipien', 'Interaktionsprinzipien', 'Grundsätze der Dialoggestaltung'],
    category: 'Interaktionsdesign',
    short: 'Norm mit sieben Gestaltungsprinzipien für gebrauchstaugliche Benutzerdialoge.',
    detail: 'Die sieben Interaktionsprinzipien lauten: (1) Aufgabenangemessenheit, (2) Selbstbeschreibungsfähigkeit, (3) Erwartungskonformität, (4) Lernförderlichkeit, (5) Steuerbarkeit, (6) Fehlertoleranz und (7) Individualisierbarkeit / Nutzerbindung (in ISO 9241-110:2020: Nutzerbindung).',
    example: 'Eine „Rückgängig“-Funktion (Undo) und klare Fehlermeldungen mit Korrekturvorschlag setzen Fehlertoleranz um.'
  },
  {
    id: 'gl-mci-5',
    subjectId: 'mci',
    term: 'ISO 9241-210',
    aliases: ['Human-Centered Design', 'HCD', 'User-Centered Design', 'UCD'],
    category: 'Grundlagen & Normen',
    short: 'Norm für den iterativen Prozess der menschenzentrierten Gestaltung interaktiver Systeme.',
    detail: 'Kernphilosophie des UCD: „Der Nutzer weiß es am besten!“ Vier iterative Basisphasen: (1) Nutzungskontext verstehen & analysieren, (2) Nutzungsanforderungen definieren, (3) Gestaltungslösungen / Prototypen entwickeln, (4) gegen Anforderungen evaluieren (Measure) — bis der Prototyp überzeugt.',
    example: 'Im Semesterprojekt durchlaufen Studierende den HCD-Zyklus von Affinity/Empathy Map über Fragebogen und Lo-Fi- bis zum evaluierten Figma-Hi-Fi-Prototyp.'
  },
  {
    id: 'gl-mci-6',
    subjectId: 'mci',
    term: 'Usability Engineering',
    aliases: ['UE', '7±2 Usability Methoden'],
    category: 'Grundlagen & Normen',
    short: 'Disziplin, die strukturierte Methoden und Techniken bereitstellt, um im Entwicklungsprozess systematisch Usability zu erreichen.',
    detail: 'Entstand Anfang der 1990er (Nielsen, Mayhew, Karat & Karat 2003). Während Software Engineering klassische technische Qualitätskriterien (Funktionalität, Zuverlässigkeit) fokussiert, stellt UE Benutzeranforderungen gleichberechtigt daneben — u.a. mit den 7±2 Kernmethoden (Contextual Inquiry, Personas/Szenarien, Storyboards, Prototyping, Use Cases, Styleguides, Usability Testing, Fragebögen).',
    example: 'Frühe Evaluation mit Prototypen verhindert teure nachträgliche Fehlerkorrekturen nach dem Release.'
  },
  {
    id: 'gl-mci-7',
    subjectId: 'mci',
    term: 'Affordance',
    aliases: ['Angebotscharakter', 'Aufforderungscharakter'],
    category: 'Interaktionsdesign',
    short: 'Beziehung zwischen physischen/visuellen Eigenschaften eines Objekts und den möglichen Handlungen eines Nutzers (Gibson / Don Norman).',
    detail: 'Eine gute Affordance macht ohne Bedienungsanleitung ersichtlich, wie ein Element benutzt werden kann (z.B. ein Türgriff zum Ziehen, eine erhabene Schaltfläche zum Drücken). Verletzte Affordances führen zu Frustration und Bedienfehlern.',
    example: 'Katerina Kampranis „unbrauchbare Gießkanne“ (Ausguss zeigt zurück in den Griff) oder hunderte unbeschriftete Schalter im Pixar-Kurzfilm „Lifted“.'
  },
  {
    id: 'gl-mci-8',
    subjectId: 'mci',
    term: 'Signifier',
    aliases: ['Hinweisreiz', 'Wahrnehmbarer Hinweis'],
    category: 'Interaktionsdesign',
    short: 'Wahrnehmbares Signal (visuell, auditiv, taktil), das dem Nutzer kommuniziert, wo und welche Aktion möglich ist (Don Norman).',
    detail: 'Während Affordances die prinzipiellen Handlungsmöglichkeiten beschreiben, machen Signifier diese konkret sichtbar — etwa durch Beschriftungen („Drücken“), Pfeile, Icons, unterstrichene Links oder hervorgehobene Buttons.',
    example: 'Ein grüner Button „Menü entdecken →“ mit hohem Kontrast ist ein klarer visueller Signifier auf der Startseite der Café-App.'
  },
  {
    id: 'gl-mci-9',
    subjectId: 'mci',
    term: 'Mentales Modell',
    aliases: ['Mental Model', 'Expert Blindness'],
    category: 'Kognition & Psychologie',
    short: 'Innere, auf Erfahrung basierende Vorstellung eines Nutzers darüber, wie ein System aufgebaut ist und funktioniert.',
    detail: 'Weicht das Systemmodell (Implementierung) stark vom mentalen Modell der Zielgruppe ab, entstehen Bedienfehler. Entwickler unterliegen oft der „Expert Blindness“: Sie kennen ihr System in- und auswendig und übersehen Hürden, an denen normale oder ältere Nutzer scheitern.',
    example: 'Im Pixar-Film „Lifted“ bedient der Prüfer die identischen Hebel mühelos (Expert Blindness), während der Neuling komplett überfordert ist.'
  },
  {
    id: 'gl-mci-10',
    subjectId: 'mci',
    term: 'Model Human Processor',
    aliases: ['MHP', 'Eberleh & Streitz', 'Card Moran Newell'],
    category: 'Kognition & Psychologie',
    short: 'Kognitionspsychologisches Grundmodell der menschlichen Informationsverarbeitung aus perzeptuellem, kognitivem und motorischem Prozessor.',
    detail: 'Stimuli gelangen über sensorische Register in den perzeptuellen Prozessor, weiter in den kognitiven Prozessor (verbunden mit Arbeitsgedächtnis und deklarativem/prozeduralem Langzeitgedächtnis) und steuern über den motorischen Prozessor Effektoren (Reaktionen) mit Rückmeldeschleife. Dient zur Vorhersage von Bearbeitungszeiten.',
    example: 'Reaktionszeit auf ein visuelles Signal (Stimulus Onset → Tastendruck) lässt sich als Summe aus perzeptueller, kognitiver und motorischer Zykluszeit modellieren.'
  },
  {
    id: 'gl-mci-11',
    subjectId: 'mci',
    term: 'Fovea & Peripherie',
    aliases: ['Foveales Sehen', 'Peripheres Sehen', 'Cortical Magnification'],
    category: 'Visuelle Wahrnehmung',
    short: 'Aufteilung des Gesichtsfelds in die extrem scharfe zentrale Fovea (ca. 1–2°), die Parafovea (2–5°) und die bewegungssensitive Peripherie (6–220°).',
    detail: 'In der Fovea sitzen ausschließlich Zapfen; obwohl sie nur 0,01 % der Netzhautfläche ausmacht, beansprucht sie 8–10 % des primären visuellen Kortex V1 (Cortical Magnification Factor nach Azzopardi & Cowey 1993). Die Peripherie erkennt grobe Strukturen und Bewegungen sehr gut, aber kaum Details.',
    example: 'HCI-Leitregel: „Sichtbar auf dem Bildschirm heißt nicht automatisch wahrgenommen“ — wichtige Warnungen am Rand brauchen Bewegung oder klare Kontraste.'
  },
  {
    id: 'gl-mci-12',
    subjectId: 'mci',
    term: 'Inattentional Blindness',
    aliases: ['Unaufmerksamkeitsblindheit', 'Gorilla-Experiment'],
    category: 'Visuelle Wahrnehmung',
    short: 'Unfähigkeit, ein unerwartetes Objekt wahrzunehmen, selbst wenn man direkt darauf blickt, weil die Aufmerksamkeit anderweitig gebunden ist.',
    detail: 'Berühmt durch Simons & Chabris (1999, Monkey Business Illusion: Basketballpässe zählen → Gorilla wird übersehen) und Simons & Levin (1998, Tür-Experiment: 50 % bemerken den Austausch des Gesprächspartners nicht). Ursache ist die begrenzte Verarbeitungskapazität des Gehirns.',
    example: 'Im Cockpit oder auf überladenen Websites übersehen Nutzer wichtige Hinweise, wenn ihre Aufmerksamkeit auf eine Primäraufgabe konzentriert ist.'
  },
  {
    id: 'gl-mci-13',
    subjectId: 'mci',
    term: 'Change Blindness',
    aliases: ['Veränderungsblindheit', 'O’Regan'],
    category: 'Visuelle Wahrnehmung',
    short: 'Übersehen deutlicher visueller Veränderungen einer Szene über kurze Unterbrechungen (Sakkaden, Blinzeln, Schnitte, leere Screens) hinweg.',
    detail: 'Gezeigt u.a. von J. Kevin O’Regan (2000) während des Blinzelns sowie in Film-Kontinuitätsfehlern und dem „Whodunnit?“-Spot. Fünf Erklärungsansätze: Overwriting, First Impressions, Nothing is stored, Nothing is compared und Feature Combination.',
    example: 'Wenn eine Webseite nach einem Klick ohne Übergangsanimation still ein Detail am Rand ändert, bemerken viele Nutzer die Zustandsänderung nicht.'
  },
  {
    id: 'gl-mci-14',
    subjectId: 'mci',
    term: 'Laterale Hemmung',
    aliases: ['Rezeptives Feld', 'Mach’sche Bänder', 'Hermann-Gitter'],
    category: 'Visuelle Wahrnehmung',
    short: 'Neuronale Verschaltung in der Netzhaut, bei der angeregte Rezeptoren bzw. Zellen benachbarte Zellen hemmen, um Kontraste an Kanten zu verstärken.',
    detail: 'Ganglienzellen besitzen rezeptive Felder mit ON- oder OFF-Zentrum (+) und gegensätzlichem Umfeld (−). An Hell-Dunkel-Grenzen erzeugt dies überschießende Helligkeits- und Dunkelheitsränder (Mach’sche Bänder, z.B. Stufenkante 80/80/88 | 8/16/16) und trägt klassisch zu den grauen Flecken im Hermann-Gitter bei (ergänzt durch Schiller & Carvey 2005).',
    example: 'Feine kontrastreiche Tabellenraster und Graustufen-Verläufe in Dashboards können ungewollte Flimmer- oder Kantenartefakte erzeugen.'
  },
  {
    id: 'gl-mci-15',
    subjectId: 'mci',
    term: 'Simultankontrast',
    aliases: ['Adelson Checker Shadow', 'Kontextabhängige Helligkeit'],
    category: 'Visuelle Wahrnehmung',
    short: 'Wechselwirkung nebeneinanderliegender Farb- oder Helligkeitsflächen: Derselbe Farbwert erscheint auf dunklem Grund heller und auf hellem Grund dunkler.',
    detail: 'Das menschliche Auge misst keine absoluten Pixelwerte, sondern relative Kontraste im Kontext (Adelsons Checker Shadow Illusion: Felder A und B sind identisch grau; Live-Test mit identischem RGB 128,128,128). Daher müssen UI-Kontraste immer im realen Nutzungskontext geprüft werden.',
    example: 'Ein dezentes graues Status-Badge kann auf weißem Hintergrund gut lesbar sein, auf einer farbigen Kachel aber optisch seinen Ton verändern.'
  },
  {
    id: 'gl-mci-16',
    subjectId: 'mci',
    term: 'Sakkade & Fixation',
    aliases: ['Sakkadische Suppression', 'Expressfixation', 'Scanpath'],
    category: 'Eyetracking',
    short: 'Grundbausteine des menschlichen Blickverhaltens: Fixationen sind kurze Verweilpunkte zur Informationsaufnahme, Sakkaden schnelle Sprünge dazwischen.',
    detail: 'Fixationsarten: Expressfixation (<100 ms, Logos), Bildverarbeitung (100–300 ms), Textverarbeitung (>300 ms). Sakkaden erfolgen ca. 3×/s, dauern 30–80 ms (max. 100 ms), erreichen 30–500 °/s (max. 1000 °/s), sind ballistisch und unterdrücken die visuelle Verarbeitung (sakkadische Suppression → Spiegelphänomen).',
    example: 'Ein spatial-temporaler Scanpath stellt Fixationen als Kreise (Durchmesser = Dauer) und Sakkaden als Verbindungslinien dar.'
  },
  {
    id: 'gl-mci-17',
    subjectId: 'mci',
    term: 'Strong Eye-Mind Hypothesis',
    aliases: ['Eye-Mind-Hypothese', 'Just & Carpenter', 'Yarbus'],
    category: 'Eyetracking',
    short: 'Annahme (Just & Carpenter, 1980er), dass längere Fixationen auf einem Objekt eine intensivere kognitive Verarbeitung genau dieser Information anzeigen.',
    detail: 'Tiefe Verarbeitung zeigt sich durch lange Fixationsdauern + kurze Sakkaden; grobe Orientierung durch kurze Fixationsdauern + lange Sakkaden. Ergänzt durch Yarbus (1950/1964): Blickpfade sind stark aufgabenabhängig („Eyes are a window to the mind“).',
    example: 'Im Sunsilk-A/B-Test lenkte die Blickrichtung des Models (Gaze Cueing) die Fixationen direkt auf die Shampoo-Flasche.'
  },
  {
    id: 'gl-mci-18',
    subjectId: 'mci',
    term: 'Chunking & Deliberate Practice',
    aliases: ['Expertise', 'Template-Theorie', 'Occlusion Paradigm', 'de Groot'],
    category: 'Kognition & Psychologie',
    short: 'Mechanismen menschlicher Expertise: Zusammenfassung von Mustern zu Gedächtniseinheiten (Chunks) und gezieltes, hochstrukturiertes Üben.',
    detail: 'Nach de Groot (1964) erfassen Schachgroßmeister sinnvolle Stellungen dank Chunks & Templates im Langzeitgedächtnis in Sekunden (bei Zufallsstellungen versagt Chunking!). Perzeptuell-motorische Experten (Tennis, Fußball) antizipieren frühe kinematische Hinweise (Occlusion Paradigm). Entstehung erfordert Deliberate Practice (strukturiert, passendes Niveau, konstantes Feedback, Feintuning, nicht intrinsisch spaßig).',
    example: 'Trotz ≥200 ms einfacher Reaktionszeit können Tennisprofis einen 150-mph-Aufschlag (<500 ms Flugzeit) durch Antizipation parieren.'
  },
  {
    id: 'gl-mci-19',
    subjectId: 'mci',
    term: 'Hick-Hyman-Gesetz',
    aliases: ['Hicks Law', 'Hick’s Law', 'Cognitive Load'],
    category: 'Motorische Gesetze',
    short: 'Logarithmischer Zusammenhang zwischen der Anzahl gleich wahrscheinlicher Auswahlmöglichkeiten n und der Entscheidungszeit: RT = a + b · log2(n).',
    detail: 'Mit Richtwerten a ≈ 50 ms (konstante Grundzeit) und b ≈ 150 ms steigt die Reaktionszeit linear mit dem Informationsgehalt log2(n) in Bit. Training flacht die Kurve ab (Trained < Average < Novice Users). Zu viele gleichzeitige Optionen erhöhen den Cognitive Load.',
    example: 'Eine überladene TV-Fernbedienung mit 45 Tasten (hohes n) erfordert deutlich längere Auswahlzeiten als eine minimalistische Fernbedienung mit 6 Tasten.'
  },
  {
    id: 'gl-mci-20',
    subjectId: 'mci',
    term: 'Fitts’s Law',
    aliases: ['Fitts Law', 'Fittssches Gesetz', 'Index of Difficulty'],
    category: 'Motorische Gesetze',
    short: 'Modell der motorischen Zielbewegungszeit anhand von Distanz D und Zielbreite W: MT = a + b · log2(D/W + 1).',
    detail: 'ID = log2(D/W + 1) ist der Index of Difficulty (in Bit); typische Konstanten a = 50 ms, b = 150 ms. Wichtig: Gilt erst, nachdem das Ziel visuell erkannt wurde! Design-Folgen: Ziele groß genug machen, zusammengehörige Elemente nah platzieren, Bildschirmränder nutzen (macOS-Menüleiste hat effektiv W → ∞).',
    example: 'Bei D = 50 px braucht die Mac-Menüleiste (W → ∞) nur 50 ms, ein Windows-Menü (W = 20 px) hingegen 50 + 150 · log2(3,5) ≈ 321 ms.'
  },
  {
    id: 'gl-mci-21',
    subjectId: 'mci',
    term: 'Steering Law',
    aliases: ['Steuerungsgesetz', 'Accot & Zhai', 'Kaskadierende Menüs'],
    category: 'Motorische Gesetze',
    short: 'Motorisches Gesetz für das Führen eines Zeigers durch enge Pfade: allgemein T = a + b · ∫(1/W(s)) ds, für rechteckige GUI-Kanäle T = a + b · (W/H).',
    detail: 'Anders als bei Fitts’ Law wächst die Zeit linear mit der Pfadlänge W und umgekehrt proportional zur Kanalhöhe H („Heißer Draht“, kurvige Straße). In kaskadierenden Untermenüs dominiert oft das horizontale Steuern durch den schmalen Menüeintrag gegenüber den vertikalen Fitts-Bewegungen.',
    example: 'Beim Navigieren von „Apple → Dock → Unten positionieren“ kombiniert die Gesamtzeit vertikales Fitts’ Law mit horizontalem Steering Law.'
  },
  {
    id: 'gl-mci-22',
    subjectId: 'mci',
    term: 'Gestaltgesetze',
    aliases: ['Gesetz der Nähe', 'Gesetz der Ähnlichkeit', 'Prägnanz'],
    category: 'Visuelle Wahrnehmung',
    short: 'Wahrnehmungspsychologische Prinzipien, nach denen das Gehirn einzelne visuelle Reize automatisch zu sinnvollen Gruppen und Figuren ordnet.',
    detail: 'Zentrale Gesetze für UI-Layouts: Nähe (räumlich nahe Elemente gehören zusammen), Ähnlichkeit (gleiche Farbe/Form/Größe), Geschlossenheit (unvollständige Konturen werden ergänzt, vgl. Kanizsa-Würfel), Kontinuität (durchgehende Linien), Figur-Grund-Trennung und gemeinsame Region/Schicksal.',
    example: 'In der Kamp-Lintfort-App gruppiert jede gelbe Karte Titel, Sternebewertung, Foto und „Mehr erfahren“-Button nach dem Gesetz der Nähe und gemeinsamen Region.'
  },
  {
    id: 'gl-mci-23',
    subjectId: 'mci',
    term: 'Affinity Mapping',
    aliases: ['Affinity Map', 'Affinitätsdiagramm'],
    category: 'User Research',
    short: 'Kollaborative Methode zum Sammeln und Gruppieren von Ideen oder Forschungsnotizen auf Haftnotizen nach thematischer Ähnlichkeit (Affinität).',
    detail: 'Drei Schritte (z.B. in Miro): (1) Alle Ideen/Datenpunkte einzeln auf Zettel schreiben (z.B. 5 Min. Zeitlimit), (2) nach Themen clustern, (3) Kategorien reflektieren, diskutieren und priorisieren (Voting). Hilft besonders in der Ideenfindung, neue Verbindungen zu entdecken und Confirmation Bias zu überwinden.',
    example: 'In Übung 3 (Aufgabe 2) strukturierten Gruppen ihr Lernspiel Naturkundemuseum per Miro-Affinity-Map in Zielgruppe, Lerninhalte, Spielmechanik, Hilfestellung und Feedback.'
  },
  {
    id: 'gl-mci-24',
    subjectId: 'mci',
    term: 'Empathy Map',
    aliases: ['Empathiekarte', 'Pain & Gain'],
    category: 'User Research',
    short: 'Visuelles Analysewerkzeug (6 Felder), um Perspektiven, Bedürfnisse, Emotionen und Probleme einer Zielgruppe aus Nutzerforschung zu strukturieren.',
    detail: 'Die 6 Felder (nach Toni Granollers / XPLANE): Denken & Fühlen (Ängste, Motivationen), Hören (Umfeld, Freunde, Medien), Sehen (Umgebung, Marktangebote), Sagen & Tun (Verhalten vs. Aussagen!), Herausforderung (Pain) und Bedürfnis (Gain). Workshop-Richtwert: ca. 7 TN, 60–90 Min., 10 Min. pro Feld vor dem Clustern.',
    example: 'Die NN/g-Variante mit 4 Quadranten (Says, Thinks, Does, Feels) deckt Widersprüche auf — z.B. zwischen dem, was Kunden sagen, und dem, was sie heimlich denken.'
  },
  {
    id: 'gl-mci-25',
    subjectId: 'mci',
    term: 'Persona',
    aliases: ['Primäre Persona', 'Sekundäre Persona', 'Non-Persona', 'Alan Cooper'],
    category: 'User Research',
    short: 'Fiktives, aber empirisch begründetes Nutzerprofil, das Ziele, Nutzungskontext, Verhalten und Bedürfnisse einer Benutzergruppe greifbar macht.',
    detail: 'Von Alan Cooper im Interaction Design etabliert („Maske/Rolle“ im antiken Theater). Nicht mit Marktsegmenten verwechseln und kein Ersatz für echte Nutzerforschung! Typen: Primäre (UI wird für sie optimiert), Sekundäre (kleine Erweiterungen / indirekt betroffen), Ergänzende, Tertiäre (z.B. Zahnarzt/Verkäufer) und Non-Persona (bewusst ausgeschlossen).',
    example: 'Bei einer elektrischen Kinderzahnbürste sind Kinder die primäre Persona, Eltern die sekundäre Persona und Zahnärzte/Verkäufer tertiäre Personas.'
  },
  {
    id: 'gl-mci-26',
    subjectId: 'mci',
    term: 'Storyboard',
    aliases: ['Nutzungsgeschichte', 'Storyboard Dimensions'],
    category: 'User Research',
    short: 'Grafische Visualisierung einer kurzen Handlungssequenz mit dem neuen System entlang der beiden Dimensionen Zeit (time) und Interaktion (interaction).',
    detail: 'Stammt aus dem Film und zeigt mehr als nur das Interface: (1) Kontext (Wer, Was, Wo, Warum, Wann), (2) Handlung/Interaktion und (3) Konsequenz inkl. möglicher Fehler. Bewertbar formal (vermittelt die Zeichnung die Idee?) und inhaltlich (taugt die Anwendungsidee?). Reine Feature-Poster ohne Handlungsfolge sind KEINE Storyboards!',
    example: 'Das „Project Mealicious“-Storyboard (HSRW) begleitet Persona Angelika Schritt für Schritt von der Rezeptsuche über den Supermarkt bis zum Kochen.'
  },
  {
    id: 'gl-mci-27',
    subjectId: 'mci',
    term: 'Lo-Fi- & Hi-Fi-Prototyp',
    aliases: ['Wireframe', 'Paper Prototyping', 'Marvel App', 'Figma'],
    category: 'Prototyping & Evaluation',
    short: 'Abstufung interaktiver Entwürfe von schnellen, günstigen Skizzen/Klickdummys (Low-Fidelity) bis zu detailgetreuen, voll ausgearbeiteten Interfaces (High-Fidelity).',
    detail: 'Lo-Fi-Prototypen (Papier, Wireframes, Canva-Screens + Marvel Hotspots) klären früh Struktur und Abläufe („klappt niemals beim 1. Versuch“). Hi-Fi-Prototypen (Figma, ProtoPie, Adobe XD) bilden visuelles Design und feine Interaktionen ab und eignen sich für realitätsnahe Nutzertests (z.B. Figma-Integration in VR).',
    example: 'In Übung 5 werden drei 390×844-px-Screens in Canva erstellt, als PNG exportiert und in Marvel per Hotspots, Übergängen und Timer verknüpft.'
  },
  {
    id: 'gl-mci-28',
    subjectId: 'mci',
    term: 'Thinking Aloud & RTA',
    aliases: ['Lautes Denken', 'Retrospective Think-Aloud', 'Usability Testing'],
    category: 'Prototyping & Evaluation',
    short: 'Zentrale qualitative Methoden im Usability Testing, bei denen Testpersonen ihre Gedanken während (Thinking Aloud) oder nach der Aufgabe (RTA) verbalisieren.',
    detail: 'Nach Jakob Nielsen hat Usability Testing 3 Kernaktivitäten: repräsentative Nutzer finden, realistische Aufgaben stellen und still zuhören („shut up and let them do the talking“). Bereits ca. 5 Testpersonen decken einen Großteil (~85 %) der Usability-Probleme auf. RTA vermeidet Störungen bei Eye-Tracking-Studien.',
    example: 'Bei einer Eye-Tracking-Studie bearbeitet die Testperson erst still die Aufgabe und kommentiert anschließend anhand des aufgezeichneten Blickpfads (RTA).'
  },
  {
    id: 'gl-mci-29',
    subjectId: 'mci',
    term: 'Heuristische Evaluation',
    aliases: ['Nielsen Heuristiken', 'Expertenbasierte Evaluation', 'Cognitive Walkthrough'],
    category: 'Prototyping & Evaluation',
    short: 'Expertenbasierte Inspektionsmethode, bei der mehrere Usability-Fachleute ein Interface systematisch anhand anerkannter Regeln (Heuristiken) prüfen.',
    detail: 'Besonders bekannt sind Jakob Nielsens 10 Usability-Heuristiken (u.a. Sichtbarkeit des Systemstatus, Übereinstimmung von System und realer Welt, Nutzerkontrolle & Freiheit, Konsistenz & Standards, Fehlervermeidung, Wiedererkennen statt Erinnern, minimalistisches Design). Günstig und früh einsetzbar, ersetzt aber keine echten Nutzertests.',
    example: 'Ein fehlender Zurück-Button auf einer Detailseite verstößt gegen Nielsens Heuristik „Nutzerkontrolle und Freiheit“.'
  },
  {
    id: 'gl-mci-30',
    subjectId: 'mci',
    term: 'SUS, UEQ & AttrakDiff',
    aliases: ['System Usability Scale', 'User Experience Questionnaire', 'AttrakDiff', 'Likert-Skala'],
    category: 'Prototyping & Evaluation',
    short: 'Standardisierte Fragebögen zur quantitativen Messung von Usability (SUS) und ganzheitlicher User Experience (UEQ, AttrakDiff).',
    detail: 'SUS (Brooke) nutzt 10 abwechselnd positiv/negativ formulierte Items (5er-Likert-Skala) und liefert einen Score von 0–100 (Durchschnitt ≈ 68). UEQ misst 6 Skalen (Attraktivität, Durchschaubarkeit, Effizienz, Steuerbarkeit, Stimulation, Originalität). AttrakDiff (Hassenzahl, Burmester & Koller 2003) trennt pragmatische Qualität, hedonische Qualität (Stimulation/Identität) und Attraktivität.',
    example: 'Ergebnisse von Likert-Skalen werden statt reiner Tabellen bevorzugt als „Diverging Stacked Bar Chart“ (Robbins & Heiberger 2011) visualisiert.'
  },
  {
    id: 'gl-mci-31',
    subjectId: 'mci',
    term: 'WCAG & BITV 2.0',
    aliases: ['Barrierefreiheit', 'Accessibility', 'POUR', 'Farbenblindheit'],
    category: 'Barrierefreiheit',
    short: 'Internationale Richtlinien (WCAG) und deutsche Verordnung (BITV 2.0) für barrierefreie digitale Angebote nach den vier POUR-Prinzipien.',
    detail: 'POUR steht für Wahrnehmbar (Perceivable), Bedienbar (Operable), Verständlich (Understandable) und Robust. Konformitätsstufen sind A, AA (gesetzlicher Standard, z.B. Textkontrast ≥ 4,5:1) und AAA. Wichtige MCI-Praxis: Farbenblindheit (8 % Männer, 0,5 % Frauen) durch redundante Kodierung (Icons, Text, Konturen) absichern.',
    example: 'Statusmeldungen dürfen nicht nur über Rot/Grün codiert werden, sondern brauchen zusätzlich Symbole (Häkchen/Warndreieck) und Klartext.'
  },
  {
    id: 'gl-mci-32',
    subjectId: 'mci',
    term: 'Woodworth Zwei-Komponenten-Modell & Pie Menu',
    aliases: ['Woodworth', 'Pie Menu', 'Initialbewegung', 'Zielkorrektur'],
    category: 'Motorische Gesetze',
    short: 'Erklärungsmodell für Fitts’ Law aus grober Initialbewegung (D) und präziser Zielkorrektur (W); Pie Menus nutzen dies radial optimal aus.',
    detail: 'Nach Woodworth besteht jede Zielbewegung aus einer schnellen ballistischen Anfangsphase (dominiert von Distanz D) und einer feedbackgesteuerten Korrekturphase (dominiert von Zielbreite W). Pie Menus (radiale Menüs) schlagen Rectangular und Linear Menus.',
    example: 'In einem radialen Pie Menu liegt jeder Menüpunkt gleich nah am Cursor und bietet einen großen Zielwinkel.'
  },
  {
    id: 'gl-mci-33',
    subjectId: 'mci',
    term: 'Inverse Projektion & Blickwinkelinvarianz',
    aliases: ['Inverse Projection', 'Verdeckung', 'Rauschen'],
    category: 'Visuelle Wahrnehmung',
    short: 'Zentrale Probleme der maschinellen Objekterkennung: Ein 2D-Bild lässt unendlich viele 3D-Interpretationen zu, erschwert durch Verdeckung und Blickwinkelwechsel.',
    detail: 'Während Menschen Objekte aus neuen Winkeln und bei Teilverdeckung mühelos erkennen, scheitern klassische Algorithmen oft (z.B. Gesichtserkennung am Flughafen < 50 % laut Sinha 2002).',
    example: 'Ein teilweise verdecktes Verkehrsschild bei Regen stellt autonome Fahrzeuge vor die Herausforderung von Verdeckung und Rauschen.'
  },
  {
    id: 'gl-mci-34',
    subjectId: 'mci',
    term: 'Buxton’s Law',
    aliases: ['Threshold of complexity', 'God’s Law', 'Less is more'],
    category: 'Grundlagen & Normen',
    short: 'Spannungsfeld zwischen exponentiell wachsenden technischen Möglichkeiten und flacher menschlicher Kapazität (God’s Law).',
    detail: 'Ab dem „Threshold of complexity“ überfordert zusätzliche Funktionalität den Menschen, sodass die tatsächliche Nutzbarkeit sinkt („Less is more“).',
    example: 'Eine überladene TV-Fernbedienung mit 45 Tasten überschreitet den Threshold of complexity.'
  },
  {
    id: 'gl-mci-35',
    subjectId: 'mci',
    term: 'Murphy’s Law (MCI)',
    aliases: ['Fehlertoleranz', 'Backup-Video', 'Hyper Reality'],
    category: 'Grundlagen & Normen',
    short: '„Everything that can go wrong, will go wrong“ (1949) — Leitprinzip für fehlertolerante UIs, Eingabevalidierung, Undo und Live-Demo-Absicherung.',
    detail: 'In der MCI erfordert Murphy’s Law robuste Systeme (Undo, klare Fehlermeldungen) und bei Live-Demos trotz 99 % Tests immer ein Backup-Video.',
    example: 'Spracherkennung scheitert im Aufzug an Dialekten („Zwei Schotten im Aufzug“) — ohne Fallback-Eingabe ist der Nutzer blockiert.'
  },
  {
    id: 'gl-mci-36',
    subjectId: 'mci',
    term: 'Sensorisches Register & Sperling-Experiment',
    aliases: ['Ikonisches Register', 'Echoisches Register', 'Teilbericht', 'Sperling 1960'],
    category: 'Kognition & Psychologie',
    short: 'Ultrakurzzeitspeicher (ikonisch, echoisch, haptisch); Sperling (1960) bewies per Teilbericht die vollständige kurzzeitige Speicherung (Zerfall > 2,5 s).',
    detail: 'Bei 12 Buchstaben für 50 ms erinnert der Ganzbericht nur 4–5 Items; ein Tonhinweis (Teilbericht) zeigt jedoch, dass alle 12 Buchstaben kurzzeitig im ikonischen Register vorlagen.',
    example: 'Flüchtige UI-Toasts ohne Persistenz gehen durch den schnellen Zerfall im sensorischen Register verloren.'
  },
  {
    id: 'gl-mci-37',
    subjectId: 'mci',
    term: 'Primacy-Recency-Effekt',
    aliases: ['Ebbinghaus', 'U-Kurve', 'Serieller Positionseffekt'],
    category: 'Kognition & Psychologie',
    short: 'Gedächtnisphänomen (Ebbinghaus), bei dem erste (Primacy) und letzte Elemente (Recency) einer Reihe am besten erinnert werden.',
    detail: 'Folgt direkt nach der Reihe eine Zwischenaufgabe, verschwindet der Recency-Effekt (KZG-empfindlich), während der Primacy-Effekt (LZG) erhalten bleibt.',
    example: 'Die iPad Air 2 Landingpage platziert die stärksten Kernbotschaften ganz am Anfang und ganz am Ende.'
  },
  {
    id: 'gl-mci-38',
    subjectId: 'mci',
    term: 'Chunking (7 ± 2 nach Miller)',
    aliases: ['George A. Miller', '1956', 'KZG'],
    category: 'Kognition & Psychologie',
    short: 'Kapazitätsgrenze des Kurzzeitgedächtnisses von 5–9 Chunks (7 ± 2) auf Basis subjektiven Vorwissens (Miller 1956).',
    detail: 'Haltbarkeit: 1 Chunk ca. 70–226 s, 3 Chunks ca. 5–34 s; das Lernen eines neuen Chunks dauert ca. 5–10 s.',
    example: 'Eine Telefonnummer lässt sich als 3er/4er-Blöcke (Chunks) deutlich leichter merken als 10 einzelne Ziffern.'
  },
  {
    id: 'gl-mci-39',
    subjectId: 'mci',
    term: 'Crazy 8s & Sketching',
    aliases: ['Paper Prototyping', 'Skizzieren'],
    category: 'Prototyping & Evaluation',
    short: 'Schnelle Ideenfindungs-Methode aus Übung 10: 8 verschiedene Layout-Skizzen in 8 Minuten auf einem gefalteten Blatt.',
    detail: 'Fördert Divergenz und verhindert frühe Festlegung auf die erstbeste UI-Idee.',
    example: 'Vor dem Paper-Prototyp skizziert jedes Teammitglied 8 Varianten der Startseite in 8 Minuten.'
  },
  {
    id: 'gl-mci-40',
    subjectId: 'mci',
    term: 'Rapid Prototyping (Gossamer Condor)',
    aliases: ['MacCready 1977', 'Kremer-Preis 1959'],
    category: 'Prototyping & Evaluation',
    short: 'Prinzip schneller, günstiger, leicht reparierbarer Prototypen mit häufigen Testzyklen (historisch belegt durch MacCreadys Gossamer Condor 1977).',
    detail: 'Während aufwendige Konstruktionen jahrelang scheiterten, gewann MacCready den Kremer-Preis durch konsequentes Rapid Prototyping und sofortiges Reparieren nach jedem Test.',
    example: 'Im UI-Design schlägt ein schneller Papierprototyp am Nachmittag wochenlanges Pixel-Polieren ohne Nutzertest.'
  },
  {
    id: 'gl-mci-41',
    subjectId: 'mci',
    term: 'Discount Usability Engineering',
    aliases: ['4-5 Tester', 'Guerrilla Testing'],
    category: 'Prototyping & Evaluation',
    short: 'Kostengünstige, schnelle Usability-Methoden (z.B. Paper-Prototyp-Tests mit 4–5 Nutzern), die grobe Fehler früh aufdecken, aber Grenzen haben.',
    detail: 'Kritik in Übung 10: Kleine Stichproben finden zwar viele offensichtliche Probleme (~85 %), übersehen aber seltene Fehler und ersetzen keine quantitative Validierung.',
    example: 'In Aufgabe 10.1 wird der Paper-Prototyp mit 4–5 Nutzern getestet.'
  }
];

if (typeof GLOSSARY_TERMS !== 'undefined') {
  GLOSSARY_TERMS.push(...MCI_GLOSSARY_TERMS);
}
