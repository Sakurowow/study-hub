/* =========================================================================
   SUBJECTS/EGOV/LECTURES.JS — 8 STRUKTURIERTE VORLESUNGEN (E-GOVERNMENT)
   Modul 1.04 / 9014 „Einführung E-Government“ (HSRW, Reintjes / Borbe)
   inkl. Original-PDF-Folien, BPMN 2.0 Poster, D21 MONITOR 2025 & NOOTS
   ========================================================================= */

(function () {
  const EGOV_LECTURES = [
    {
      id: 'egov-vl-01',
      number: 1,
      title: 'VL 01: How to Study & Einführung E-Government',
      subtitle: 'Modul 9014 · Selbststudium, Prüfungsamt, KI-Nutzung & Verwaltungswissenschaft',
      durationMin: 6,
      slidesPdf: 'slides/egov/egov-01-how-to-study.pdf',
      learningGoals: [
        'Struktur, Workload (5 CP = 150 h) und Selbststudiumsanteil (105 h) im Modul „Einführung E-Government“ kennen',
        'Den Unterschied zwischen Schule und Hochschule (Bringschuld, Eigenverantwortung, Informationspflicht) verstehen',
        'Die 5 Wahrheiten über das Prüfungsamt sowie verbindliche Informationsquellen (Prüfungsordnung, Modulhandbuch) sicher einordnen',
        'Verwaltungswissenschaft als interdisziplinäre Grundlage von E-Government und den konstruktiven Umgang mit KI reflektieren'
      ],
      sections: [
        {
          heading: 'Modul 9014 & Selbststudium an der Hochschule',
          body: 'Das Modul „Einführung E-Government“ (Modul 1.04 / 9014, 1. Semester WiSe) umfasst 5 Credit Points bzw. 150 Stunden Gesamt-Workload. Davon entfallen 60 Unterrichtseinheiten (30 UE Vorlesung = 2 SWS + 30 UE Übung = 2 SWS) auf die Kontaktzeit und ganze 105 Stunden auf das eigenständige Selbststudium. An der Hochschule gilt das Prinzip der Bringschuld: Niemand erinnert an Fristen, es gibt keine klassische Anwesenheitspflicht, und ein Vollzeitstudium entspricht realistisch 36–45 Stunden pro Woche (Studierendensurvey Uni Konstanz: u.a. Informatik ~30,5 h, Jura 33 h, Humanmedizin 38,9 h).',
          formula: '5 CP = 150 h Workload = 45 h (60 UE) Kontaktzeit + 105 h Selbststudium\nBringschuld ≠ Schule: Selbstlernen · Selbstorganisation · Mitmachen · Sich herausfordern'
        },
        {
          heading: 'Die 5 Wahrheiten über das Prüfungsamt & Infoquellen',
          body: 'Verbindlich für das Studium sind die Prüfungsordnung, das Modulhandbuch (Version 4.2), Moodle (Arbeitsplattform — ersetzt aber KEINE Prüfungsordnung!) sowie die Hochschul-E-Mail (unbedingt Weiterleitung einrichten). Über das Prüfungsamt gelten fünf zentrale Wahrheiten: (1) Es wendet vorgegebene Regeln an und erfindet sie nicht selbst; (2) Fristen für Anmeldung, Rücktritt und Atteste sind harte Fristen; (3) Unwissen schützt nicht vor Folgen (Informationspflicht); (4) Professoren können keine Prüfungsordnung aushebeln; (5) Probleme müssen frühzeitig und schriftlich gemeldet werden.',
          formula: 'Merksatz Prüfungsamt: „Das Prüfungsamt ist nicht Ihr Gegner – aber es kann Sie auch nicht vor Ihren eigenen Versäumnissen retten.“\nMerksatz Moodle: „Moodle ist keine Prüfungsordnung.“'
        },
        {
          heading: 'KI-Nutzung & Interdisziplinäre Verwaltungswissenschaft',
          body: 'Generative KI ist im Studium ein mächtiges Werkzeug, ersetzt aber kein eigenes Durchdenken. Der Leitspruch der Vorlesung lautet: „Nur wer zuerst denkt und dann promptet, lernt durch KI-Nutzen dazu.“ Inhaltlich baut E-Government auf der inter- bzw. multidisziplinären Verwaltungswissenschaft auf, die mehr als sieben Bezugsdisziplinen (Politik-, Rechts-, Volks- und Betriebswirtschaftslehre, Informatik, Psychologie, Soziologie, Geschichtswissenschaften) vereint und öffentliche Verwaltung auf Makro-, Meso- und Mikroebene untersucht.',
          formula: 'Verwaltungswissenschaft: Interdisziplinär (> 7 Disziplinen) · Ebenen: Makro · Meso · Mikro\nKI-Regel: Erst selbst denken → dann gezielt prompten → kritisch prüfen'
        }
      ],
      examTraps: [
        'Mündliche Zusagen („Mein Professor hat gesagt …“) ersetzen niemals die schriftliche Prüfungsordnung oder fristgerechte Anträge beim Prüfungsamt.',
        'Der Selbststudiumsanteil im 5-CP-Modul beträgt 105 Stunden — also mehr als zwei Drittel des gesamten Workloads.',
        'Verwaltungswissenschaft ist KEINE rein juristische oder technische Disziplin, sondern stark interdisziplinär.'
      ],
      podcastScript: 'Willkommen zur ersten Vorlesung von Einführung in E-Government: How to Study und Grundlagen der Verwaltungswissenschaft. Gleich zu Beginn eine wichtige Realität des Hochschulstudiums: Niemand wartet auf dich, es gilt das Prinzip der Bringschuld. Unser Modul 9014 umfasst 5 Credit Points, also 150 Stunden Arbeitsaufwand. Davon sind ganze 105 Stunden Selbststudium! Plane also von Anfang an wie in einem Vollzeitjob mit 36 bis 45 Stunden pro Woche. Ein zweiter zentraler Baustein sind die fünf Wahrheiten über das Prüfungsamt: Es wendet nur bestehende Regeln aus Prüfungsordnung und Modulhandbuch an, Fristen sind absolut verbindlich, Unwissen schützt nicht, auch Professoren können keine Prüfungsordnung überschreiben, und wer ein Problem hat, meldet sich frühzeitig und schriftlich. Merke dir auch: Moodle ist keine Prüfungsordnung, und richte sofort eine Weiterleitung deiner Hochschul-E-Mail ein. Beim Einsatz von KI gilt der Leitsatz: Nur wer zuerst denkt und dann promptet, lernt durch KI-Nutzen dazu. Fachlich starten wir damit, dass Verwaltungswissenschaft interdisziplinär ist — sie verbindet Recht, Politik, BWL, VWL, Informatik und Sozialwissenschaften auf Makro-, Meso- und Mikroebene.'
    },
    {
      id: 'egov-vl-02',
      number: 2,
      title: 'VL 02: Staat, Gesellschaft & Verwaltungshandeln (Teil 1)',
      subtitle: 'Grundgesetz, Grundrechte, 5 Verfassungsprinzipien, Föderalismus & Kommunen',
      durationMin: 8,
      slidesPdf: 'slides/egov/egov-03-staat-1.pdf',
      learningGoals: [
        'Stellung, Aufbau (146 Artikel) und Ewigkeitsgarantie (Art. 79 Abs. 3 GG) des Grundgesetzes erklären',
        'Funktionen der Grundrechte (Art. 1 Abs. 1 & Abs. 3 GG) und die 5 Verfassungsprinzipien aus Art. 20 GG benennen',
        'Rechtsstaatsprinzip (Gesetzmäßigkeit der Verwaltung) sowie horizontale und vertikale Gewaltenteilung unterscheiden',
        'Die Sonderrolle der Kommunen (70 % der Verwaltungsleistungen, Art. 28 Abs. 2 GG, staatsrechtlich Teil der Länder) für E-Government bewerten'
      ],
      sections: [
        {
          heading: 'Grundgesetz, Grundrechte & die 5 Verfassungsprinzipien',
          body: 'Leitmotiv der Veranstaltung nach Peter Drucker (adaptiert): „Sie können nur das digitalisieren, was Sie auch kennen.“ Das Grundgesetz (GG) trat am 23. Mai 1949 in Kraft (146 Artikel) und steht über allen einfachen Gesetzen. Durch die Ewigkeitsgarantie (Art. 79 Abs. 3 GG) sind insbesondere Art. 1 (Menschenwürde) und Art. 20 GG unantastbar. Grundrechte wirken als subjektive Abwehr-/Teilhaberechte, objektive Wertordnung und Auslegungsgrundsätze und binden nach Art. 1 Abs. 3 GG alle drei Staatsgewalten unmittelbar. Art. 20 GG verankert die fünf Strukturprinzipien: Rechtsstaat, Bundesstaat, Republik, Sozialstaat und Demokratie (Art. 20 Abs. 4: Widerstandsrecht).',
          formula: 'Art. 20 GG — 5 Verfassungsprinzipien:\n1. Rechtsstaat · 2. Bundesstaat · 3. Republik · 4. Sozialstaat · 5. Demokratie\nEwigkeitsgarantie: Art. 79 Abs. 3 GG schützt Art. 1 & Art. 20 GG'
        },
        {
          heading: 'Rechtsstaats- & Bundesstaatsprinzip (Gewaltenteilung)',
          body: 'Das Rechtsstaatsprinzip garantiert die Gewaltenteilung zur Machtbegrenzung sowie die Gesetzmäßigkeit der Verwaltung: Das Gesetz ist Auftrag und Grenze zugleich (Vorrang und Vorbehalt des Gesetzes). Das Bundesstaatsprinzip (Föderalismus) macht Deutschland — anders als zentralistische Einheitsstaaten wie Frankreich, Polen oder Estland — zu einem Verbund aus Gesamtstaat (Bund) und 16 Gliedstaaten (Ländern) mit eigener Staatsgewalt. Dadurch ergänzt eine vertikale Gewaltenteilung (Bund/Länder) die klassische horizontale Gewaltenteilung (Legislative, Exekutive, Judikative).',
          formula: 'Horizontal: Legislative (Parlamente) · Exekutive (Regierung/Verwaltung) · Judikative (Gerichte)\nVertikal: Bund (Gesamtstaat) ↔ 16 Länder (Gliedstaaten mit eigener Staatsgewalt)'
        },
        {
          heading: 'Kommunale Ebene: 70 % der Praxis, aber Teil der Länder',
          body: 'Rund 70 % aller Verwaltungsleistungen werden von den ca. 11.000 Gemeinden und 294 Landkreisen erbracht. Art. 28 Abs. 2 GG schützt die kommunale Selbstverwaltung (alle Angelegenheiten der örtlichen Gemeinschaft in eigener Verantwortung inkl. Organisations-, Personal-, Finanz- und Planungshoheit). Staatsrechtlich bilden Kommunen jedoch KEINE dritte eigenständige Staatsebene, sondern sind Teil der Länder; Gemeindeordnungen (z.B. GO NRW) sind einfache Landesgesetze ohne Verfassungsrang. In der Digitalisierung führt kommunale Autonomie häufig zum „Flickenteppich“ und zu Debatten über kommunale IT-Dienstleister (z.B. KRZN, regio iT, d.nrw) statt zentraler Landes-IT (IT.NRW). Zudem unterscheidet man Pflichtaufgaben (z.B. Schulen) von freiwilligen Aufgaben (z.B. Sportvereine, lokale Wirtschaftsförderung).',
          formula: 'Art. 28 Abs. 2 GG: Kommunale Selbstverwaltung (70 % aller Verwaltungsleistungen)\nAber staatsrechtlich: 2-stufiger Staatsaufbau (Bund + Länder) — Kommunen sind Teil der Länder!'
        }
      ],
      examTraps: [
        'Altklausur-Fangfrage: „Verfassungsprinzip“ selbst ist KEINES der 5 Prinzipien aus Art. 20 GG (richtig sind: Rechts-, Bundes-, Sozialstaat, Republik, Demokratie).',
        'Kommunen sind staatsrechtlich KEINE eigenständige 3. Staatsebene, sondern Teil der Bundesländer; die Gemeindeordnung hat keinen Verfassungsrang.',
        'Schulen zählen zu den kommunalen Pflichtaufgaben, Sportvereine und lokale Wirtschaftsförderung dagegen zu den freiwilligen Aufgaben.'
      ],
      podcastScript: 'In Vorlesung 2 geht es um das staatsrechtliche Fundament von E-Government: Sie können nur das digitalisieren, was Sie auch kennen. Das Grundgesetz vom 23. Mai 1949 umfasst 146 Artikel und schützt über die Ewigkeitsgarantie in Artikel 79 Absatz 3 vor allem Artikel 1, die Menschenwürde, und Artikel 20. Merk dir für die Klausur unbedingt alle fünf Verfassungsprinzipien aus Artikel 20: Rechtsstaat, Bundesstaat, Republik, Sozialstaat und Demokratie. Aus dem Rechtsstaatsprinzip folgt die Gesetzmäßigkeit der Verwaltung — das Gesetz ist Auftrag und Grenze zugleich. Das Bundesstaatsprinzip sorgt dafür, dass neben der horizontalen Gewaltenteilung aus Legislative, Exekutive und Judikative eine vertikale Gewaltenteilung zwischen Bund und 16 Ländern besteht. Besonders spannend für E-Government sind die Kommunen: Rund 70 Prozent aller Verwaltungsleistungen laufen über die rund 11.000 Gemeinden und 294 Landkreise. Artikel 28 Absatz 2 garantiert die kommunale Selbstverwaltung mit Organisations-, Personal-, Finanz- und Planungshoheit. Aber Achtung, beliebte Prüfungsfalle: Staatsrechtlich sind Kommunen keine dritte Staatsebene, sondern Teil der Länder, und ihre Gemeindeordnungen sind einfache Landesgesetze. Genau diese föderale Autonomie erklärt den berühmten digitalen Flickenteppich.'
    },
    {
      id: 'egov-vl-03',
      number: 3,
      title: 'VL 03: Staat, Gesellschaft & Verwaltungshandeln (Teil 2)',
      subtitle: 'Demokratie, PAS nach Easton, Bundesorgane, Gesetzgebung, Art. 91c GG & Finanzen',
      durationMin: 8,
      slidesPdf: 'slides/egov/egov-04-staat-2.pdf',
      learningGoals: [
        'Sozialstaatsprinzip (dynamisches Prinzip, 3 Leistungsarten) und Demokratieprinzip (Legitimationskette) darstellen',
        'Das Politisch-Administrative System (PAS) nach David Easton (1965) und die Rolle von Parteien, Verbänden und Medien erklären',
        'Die 6 Bundesorgane sowie Einspruchs- vs. Zustimmungsgesetze und Gesetzgebungskompetenzen unterscheiden',
        'Art. 91c GG und die 5 Finanzierungsprobleme der Verwaltungsdigitalisierung (inkl. Konnexitätsprinzip) analysieren'
      ],
      sections: [
        {
          heading: 'Sozialstaat, Demokratische Legitimationskette & PAS (Easton)',
          body: 'Während das Rechtsstaatsprinzip zeitlos gilt, ist das Sozialstaatsprinzip ein dynamisches Prinzip mit drei Leistungstypen: Fürsorge (Bürgergeld, Sozialhilfe, Wohngeld), Versorgung (Kindergeld, Elterngeld, Pensionen) und Versicherung (KV, RV, ALV, UV, PV). Nach Art. 20 Abs. 2 GG geht alle Staatsgewalt vom Volke aus; Verwaltungshandeln erfordert eine ununterbrochene demokratische Legitimationskette (Volk → Wahlen → Bundestag → Kanzler → Minister → Ministerialverwaltung/Behörden). Nach David Easton (1965) verarbeitet das Politisch-Administrative System (PAS) gesellschaftliche Inputs (Demands & Support) zu verbindlichen Outputs (Gesetze, Verwaltungsleistungen) und erhält über Feedback neue Impulse.',
          formula: 'Legitimationskette: Volk → Wahlen → Bundestag → Kanzler → Minister → Verwaltung\nPAS (Easton 1965): Environment → Inputs (Demands/Support) → Political System → Outputs → Feedback'
        },
        {
          heading: 'Bundesorgane, Politische Kräfte & Gesetzgebung',
          body: 'Die zentralen Bundesorgane sind Bundestag (Gesetzgebung, Kanzlerwahl, Haushalt, Kontrolle), Bundesregierung (Kanzlerprinzip/Richtlinienkompetenz, Ressortprinzip, Kollegialprinzip; inkl. BMDS), Bundesrat (69 Stimmen, absolute Mehrheit 35, Länderstimmen 3–6 je Einwohnerzahl), Bundespräsident (5 Jahre, max. 1 Wiederwahl) und Bundesverfassungsgericht (2 Senate, 12 Jahre, keine Wiederwahl, 2/3-Mehrheit). Politische Willensbildung prägen Parteien (Art. 21 GG), Verbände/organisierte Interessen (Art. 9 GG: Artikulation, Aggregation, Vermittlung — aber Risiko von Reformblockaden) und Medien als „Vierte Gewalt“ (Art. 5 GG; Wandel durch Social Media, Verlust des Gatekeeper-Monopols, Echokammern, Deepfakes). Bei Bundesgesetzen unterscheidet man Einspruchsgesetze (Bundesrat kann nur verzögern) und Zustimmungsgesetze (Bundesrat kann verhindern, z.B. bei Länderfinanzen oder Verwaltungshoheit Art. 84/85 GG).',
          formula: 'Bundesrat: 69 Stimmen (3–6 pro Land, absolute Mehrheit = 35)\nKompetenzen: Ausschließliche · Konkurrierende (Art. 72 Abs. 1) · Abweichungsgesetzgebung (Art. 72 Abs. 3, 7 Bereiche)'
        },
        {
          heading: 'IT im Grundgesetz (Art. 91c GG) & Finanzföderalismus',
          body: 'Das Grundgesetz kennt keine umfassende zentrale IT-Kompetenz des Bundes, weil Länder Bundesgesetze grundsätzlich in eigener Verantwortung ausführen. Erst Art. 91c GG (2009 Föderalismusreform II; Abs. 5 seit 2017) verankert die Pflicht zur föderalen IT-Kooperation und erlaubt dem Bund, den übergreifenden IT-Zugang zu Verwaltungsleistungen (OZG, BundID) zu regeln. Im Finanzföderalismus stehen Gemeinschaftsteuern (Einkommen-, Körperschaft-, Umsatzsteuer) neben dem Trennsystem (Bundes-, Landes-, Gemeindesteuern). Die Digitalisierung scheitert häufig an 5 Finanzierungsproblemen: ungleiche Finanzkraft, verteilte Zuständigkeiten, komplexe Förderprogramme, dauerhafte Betriebskosten sowie Fehlanreize (Kosten entstehen kommunal, Nutzen oft auf anderer Ebene) — verschärft durch das Konnexitätsprinzip („Wer bestellt, zahlt“).',
          formula: 'Einkommensteuer: 42,5 % Bund · 42,5 % Länder · 15 % Gemeinden\n5 Digital-Finanzprobleme: Finanzkraft · Zuständigkeiten · Förderkomplexität · Betriebskosten · Fehlanreize'
        }
      ],
      examTraps: [
        'Bundesratsstimmen sind NICHT gleichmäßig verteilt, sondern staffeln sich nach Einwohnerzahl (3 bis 6 Stimmen, insgesamt 69 Stimmen, Mehrheit ab 35).',
        'Bei Zustimmungsgesetzen kann der Bundestag den Bundesrat NICHT überstimmen — das betrifft zentrale E-Gov-Gesetze mit Eingriff in Länderverwaltung oder Finanzen.',
        'Verbände (Art. 9 GG) streben im Gegensatz zu Parteien (Art. 21 GG) KEINE Regierungsbeteiligung an und vertreten ein begrenztes Themenspektrum.'
      ],
      podcastScript: 'Vorlesung 3 vertieft Staat, Gesellschaft und Verwaltungshandeln. Merke dir zunächst den Unterschied zwischen dem zeitlosen Rechtsstaat und dem dynamischen Sozialstaatsprinzip mit seinen drei Säulen Fürsorge, Versorgung und Versicherung. Demokratie nach Artikel 20 Absatz 2 verlangt eine ununterbrochene Legitimationskette vom Volk über Wahlen, Bundestag, Kanzler und Minister bis in jede einzelne Behörde. Mit dem Politisch-Administrativen System nach David Easton begreifen wir E-Government nicht als isolierte Technik, sondern als Kreislauf aus gesellschaftlichen Inputs, staatlichen Outputs und Feedback. Neben den Bundesorganen — Bundestag, Bundesregierung mit Richtlinien-, Ressort- und Kollegialprinzip, Bundesrat mit 69 Stimmen, Bundespräsident und Bundesverfassungsgericht — prägen Parteien, Verbände und Medien als Vierte Gewalt die Reformfähigkeit. In der Gesetzgebung ist entscheidend, ob ein Einspruchs- oder ein Zustimmungsgesetz vorliegt. Und für die IT-Kooperation im Föderalismus bildet Artikel 91c Grundgesetz das verfassungsrechtliche Scharnier. Vergiss schließlich nicht die fünf Finanzierungsprobleme der Digitalisierung: ungleiche Finanzkraft, verteilte Zuständigkeiten, Förderbürokratie, laufende Betriebskosten und Fehlanreize durch auseinanderfallende Kosten- und Nutzenebenen.'
    },
    {
      id: 'egov-vl-04',
      number: 4,
      title: 'VL 04: Rechtsgrundlagen der Verwaltungsdigitalisierung (Teil 1)',
      subtitle: 'VwVfG (§§ 3a, 35, 35a), QES, De-Mail, eID/BundID, EGovG Bund & NRW, beBPo/EGVP',
      durationMin: 9,
      slidesPdf: 'slides/egov/egov-05-rechtsgrundlagen-1.pdf',
      learningGoals: [
        'Die Rechtsquellen-Pyramide (EU, Bund, Land/NRW) und die Rolle des VwVfG als „Grundgesetz der Verwaltung“ beherrschen',
        'Verwaltungsakt (§ 35 VwVfG), vollständig automatisierten VA (§ 35a) und Schriftformersatz (§ 3a Abs. 2 & 3 VwVfG) sicher anwenden',
        'Entwicklung von eID/BundID, das Scheitern von De-Mail (Ende 31.08.2024) und den Teufelskreis des E-Government erklären',
        'Zentrale Regelungen von EGovG Bund (2013) & EGovG NRW (2016) inkl. XRechnung, E-Akte sowie beBPo/EGVP/OSCI unterscheiden'
      ],
      sections: [
        {
          heading: 'VwVfG: Verwaltungsakt, elektronische Kommunikation & Schriftformersatz',
          body: 'Das Verwaltungsverfahrensgesetz (VwVfG) gilt als „Grundgesetz der Verwaltung“. § 35 VwVfG definiert den Verwaltungsakt (hoheitliche Maßnahme einer Behörde zur Einzelfallregelung im öffentlichen Recht mit unmittelbarer Außenwirkung); § 35a ermöglicht den vollständig automatisierten VA (ohne Ermessen/Beurteilungsspielraum). Nach § 3a Abs. 1 VwVfG eröffnen Behörden elektronische Zugänge — Bürger sind jedoch NICHT zur Entgegennahme elektronischer Dokumente verpflichtet (§ 3 BMG speichert keine digitalen Adressen). Wo Gesetze Schriftform verlangen, erlaubt § 3a Abs. 2 VwVfG die qualifizierte elektronische Signatur (QES nach eIDAS; Stufen: EES, FES, QES; Pseudonym unzulässig) und § 3a Abs. 3 Schriftformersatz über: (1) Online-Formular + eID, (2) besondere elektronische Postfächer (beA, beBPo, eBO) oder (3) qualifiziertes elektronisches Behördensiegel. De-Mail wurde gestrichen und endete in der Verwaltung am 31.08.2024 (Bundesrechnungshof: Faktor 1.000 verschätzt).',
          formula: '§ 3a Abs. 2 VwVfG: QES (höchste von 3 eIDAS-Stufen: EES < FES < QES)\n§ 3a Abs. 3 VwVfG: Formular + eID · besondere Postfächer (beA/beBPo/eBO) · Behördensiegel\n(De-Mail abgeschaltet zum 31.08.2024!)'
        },
        {
          heading: 'eID, BundID & der Teufelskreis des E-Government',
          body: 'Die elektronische Identifizierung (eID) über den neuen Personalausweis (§ 18 PAuswG, seit 01.11.2010), die eID-Karte für Unionsbürger (§ 12 eIDKG) oder den eAT (§ 78 AufenthG) erfordert für Behörden ein staatliches Berechtigungszertifikat. Über Jahre bremste der „Teufelskreis des E-Government“ die Nutzung: Keine Angebote → Kein Nutzen → Keine Nutzung → Keine Einsparung → Keine Angebote (2016 konnten nur 4 % den nPA voll nutzen; 2025 sind 42 % einsatzbereit und 25 % nutzen ihn). Mit der BundID (Login via eID, EU-ID, ELSTER oder Benutzername/Passwort) entsteht eine „Zentralisierung von unten“ — NRW wechselte als 6. Land vom Servicekonto.NRW zur BundID.',
          formula: 'Teufelskreis: Keine Angebote → Kein Nutzen → Keine Nutzung → Keine Einsparung → Keine Angebote\nDigitalbudget Bund 2026: 20,1 Mrd. € (BMDS: 1,28 Mrd. € / 6,4 %; Verteidigung: 36,7 %)'
        },
        {
          heading: 'EGovG Bund (2013), EGovG NRW (2016) & beBPo / EGVP / OSCI',
          body: 'Das EGovG Bund regelt elektronischen Zugang (§ 2 — bloße E-Mail reicht nicht!), E-Payment (§ 4), E-Rechnung (§ 4a, XRechnung), E-Akte (§ 6 Soll-Frist 2020; Novelle 2024: Ende-zu-Ende bis 2029), Verfahrensoptimierung (§ 12) und Open Data (§ 12a). Das EGovG NRW ergänzt Serviceportal.NRW (§ 6/7), E-Rechnungspflicht seit April 2020 unabhängig vom Auftragswert (§ 7a: nur strukturierte XRechnung — PDF/Scans sind KEINE E-Rechnung!), E-Akte Landesbehörden (§ 9 Abs. 3), Open.NRW (§ 16a) sowie E-Gov-Check & Experimentierklausel. Kommunen unterliegen wegen des Konnexitätsprinzips meist nur „Soll“-Vorschriften. Für den sicheren elektronischen Rechtsverkehr (ERV) nutzt die Verwaltung das beBPo (2022) auf Basis von EGVP (2004) und OSCI: keine QES nötig, rechtssichere Prüfprotokolle, max. 1.000 Dateien und 200 MB pro Nachricht (Schwesterpostfächer: beA, beN, eBO, beSt, MJP).',
          formula: 'E-Rechnung (§ 7a EGovG NRW): XRechnung (XML) = JA · PDF/Scan = NEIN!\nbeBPo (EGVP/OSCI): keine QES nötig · Quittungen · max. 1.000 Dateien & 200 MB'
        }
      ],
      examTraps: [
        'Ein PDF per E-Mail oder ein Scan ist rechtlich KEINE E-Rechnung — verlangt wird ein strukturiertes maschinenlesbares Format wie XRechnung.',
        'Bürger sind nach § 3a VwVfG NICHT verpflichtet, elektronische Bescheide zu empfangen; De-Mail ist seit 31.08.2024 in der Verwaltung Geschichte.',
        'Im EGovG NRW gelten für Kommunen wegen des Konnexitätsprinzips überwiegend „Soll“-Vorschriften statt harter Pflichten.'
      ],
      podcastScript: 'Willkommen zu Vorlesung 4: Rechtsgrundlagen der Verwaltungsdigitalisierung, Teil 1. Im Zentrum steht das Verwaltungsverfahrensgesetz, kurz VwVfG — das Grundgesetz der Verwaltung. Paragraph 35 definiert den Verwaltungsakt als hoheitliche Einzelfallregelung mit Außenwirkung, und Paragraph 35a erlaubt sogar den vollständig automatisierten Verwaltungsakt, solange kein Ermessen besteht. Bei der elektronischen Kommunikation nach Paragraph 3a gilt: Behörden müssen den elektronischen Zugang eröffnen, aber Bürger sind niemals verpflichtet, Dokumente elektronisch zu empfangen. Für den gesetzlichen Schriftformersatz gibt es die qualifizierte elektronische Signatur nach Absatz 2 — die höchste der drei eIDAS-Stufen neben einfacher und fortgeschrittener Signatur — oder nach Absatz 3 Online-Formulare mit eID, besondere elektronische Postfächer wie beBPo und das elektronische Behördensiegel. De-Mail dagegen wurde zum 31. August 2024 endgültig abgeschaltet. Merke dir auch das EGovG Bund von 2013 und das EGovG NRW von 2016: Eine echte E-Rechnung nach Paragraph 7a EGovG NRW ist ausschließlich eine strukturierte XRechnung — ein PDF reicht nicht! Und im elektronischen Rechtsverkehr bildet das beBPo über EGVP und OSCI mit bis zu 1.000 Dateien und 200 Megabyte den rechtssicheren Kanal ohne separate QES.'
    },
    {
      id: 'egov-vl-05',
      number: 5,
      title: 'VL 05: Rechtsgrundlagen 2 — OZG, OZG 2.0, IT-Planungsrat & NOOTS',
      subtitle: '575 Leistungen, EfA, OZG-Reifegrad, BundID/EUDI-Wallet, RegMoG & NOOTS-Staatsvertrag',
      durationMin: 9,
      slidesPdf: 'slides/egov/egov-06-rechtsgrundlagen-2.pdf',
      learningGoals: [
        'Ziele, Trichter (575 OZG-Leistungen in 14 Themenfeldern), EfA-Prinzip und Ursachen der OZG-Fristverfehlung (31.12.2022) erklären',
        'Die 4 Zieldimensionen des OZG, das 5-stufige OZG-Reifegradmodell (Stufen 0–4) und die 13 Usability-Kriterien kennen',
        'Neuerungen durch OZG 2.0 (24.07.2024), Governance im IT-Planungsrat (FITKO, KoSIT) und eIDAS 2.0 (EUDI-Wallet) einordnen',
        'Architektur von Registermodernisierung (Steuer-ID, IDA, Datenschutzcockpit) und NOOTS (Staatsvertrag 01.02.2026) sicher beschreiben'
      ],
      sections: [
        {
          heading: 'OZG (2017), 4 Zieldimensionen, EfA & OZG-Reifegradmodell',
          body: 'Das Onlinezugangsgesetz (OZG, 2017) verpflichtete Bund und Länder, bis zum 31.12.2022 insgesamt 575 OZG-Leistungsbündel (14 Themenfelder; aus ~5.980 LeiKa-Einträgen) über einen Portalverbund online anzubieten. Dieses Ziel wurde deutlich verfehlt („Potemkinsche Dörfer“: Online-Formular ohne Ende-zu-Ende-Digitalisierung). Das OZG ruht auf 4 Zieldimensionen: (1) Online-Services, (2) Portalverbund & EfA („Einer für Alle“: Umsetzendes Land UL entwickelt zentral, Anschließende Länder AL nutzen mit), (3) Nutzerkonten (Konsolidierung auf BundID & MUK) und (4) Standards (13 Usability-Kriterien, OZG-Standardprozess). Das OZG-Reifegradmodell misst Digitalisierung von Stufe 0 (keine Infos) über Stufe 1 (Info + PDF), Stufe 2 (Online-Antrag, Nachweise ggf. noch analog) und Stufe 3 (vollständig digital inkl. Nachweise & Bescheid) bis Stufe 4 (Once-Only via Registerabruf).',
          formula: 'OZG-Reifegradmodell:\nStufe 0: Keine Online-Info · Stufe 1: Info + PDF · Stufe 2: Online-Antrag\nStufe 3: Vollständig digital inkl. Bescheid · Stufe 4: Once-Only (Registerabruf)'
        },
        {
          heading: 'IT-Planungsrat, OZG 2.0 (2024) & EUDI-Wallet (eIDAS 2.0)',
          body: 'Der 2010 auf Basis von Art. 91c GG gegründete IT-Planungsrat (1 Bund + 16 Länder + beratende Mitglieder wie kommunale Spitzenverbände) steuert die föderale IT-Kooperation mit operativer Unterstützung von FITKO (z.B. FIT-Connect) und KoSIT (XÖV-Standards). Mit OZG 2.0 (in Kraft seit 24.07.2024) folgt eine „behutsame Zentralisierung auf den Bund“: Priorisierung auf 16 Fokusleistungen nach Fallzahlen, BundID als zentrales Konto (Perspektive: nur noch eID/ELSTER), verbindliche Standards (OZSV seit 01.10.2025), Ende-zu-Ende-Fokus sowie ein einklagbares Recht auf digitale Verwaltung — allerdings ausschließlich für Bundesleistungen! Parallel verpflichtet eIDAS 2.0 zur Einführung der EUDI-Wallet (Stufe 1: PID Identitätsdaten; Stufe 2: (Q)EAA Attributsbescheinigungen). Hinweis aus der Praxis: Ab 01.01.2027 wird elektronische Steuerbescheid-Bekanntgabe via ELSTER der Regelfall (§ 122a AO).',
          formula: 'OZG 2.0 (24.07.2024): BundID zentral · 16 Fokusleistungen · Once-Only-Priorität\nRecht auf digitale Verwaltung = NUR für Bundesleistungen! · OZSV ab 01.10.2025'
        },
        {
          heading: 'Registermodernisierung (RegMoG) & NOOTS-Staatsvertrag (2026)',
          body: 'Für echtes Once-Only (Stufe 4) verknüpft das Registermodernisierungsgesetz (RegMoG 2021) die Top-19-Personenregister über die Steuer-ID (beim BZSt) als bereichsübergreifendes Ordnungsmerkmal — datenschutzkonform über das BVA-Proxyregister IDA (ohne eigenen Datenbestand) und volle Transparenz im Datenschutzcockpit (für Unternehmen: UBRegG & W-IdNr.). Das Nationale Once-Only-Technical-System (NOOTS, Staatsvertrag in Kraft am 01.02.2026 auf Basis Art. 91c GG) bildet die sichere Vermittlungs- und Transportinfrastruktur („Datendrehscheibe“ — KEINE zentrale Vorratsdatenspeicherung!). Es erfüllt 4 Funktionen (Register finden via DVDV, Person identifizieren, Nachweis transportieren, Rechtmäßigkeit prüfen), ist Teil des Deutschland-Stacks (D-Stack) und nationales Gateway zum EU-OOTS. Der Bund trägt zentralen Betrieb und Kosten; die größte Hürde bleibt die „letzte Meile“ zu heterogenen Kommunalregistern.',
          formula: 'NOOTS = Datendrehscheibe (KEINE zentrale Datenbank!)\n4 Funktionen: Register finden (DVDV) · Person prüfen · Nachweis transportieren · Rechtmäßigkeit prüfen'
        }
      ],
      examTraps: [
        'Das im OZG 2.0 eingeführte einklagbare „Recht auf digitale Verwaltung“ gilt NUR für Bundesleistungen, nicht für Landes- oder Kommunalleistungen!',
        'NOOTS und IDA sind ausdrücklich KEINE zentralen „Super-Datenbanken“ mit Vorratsdatenspeicherung, sondern reine Vermittlungs-/Proxy-Infrastrukturen.',
        'Im OZG-Reifegradmodell bedeutet Stufe 2 noch KEINE Ende-zu-Ende-Digitalisierung — erst Stufe 3 umfasst Nachweise & digitalen Bescheid, Stufe 4 das Once-Only-Prinzip.'
      ],
      podcastScript: 'In Vorlesung 5 tauchen wir tief in OZG, OZG 2.0, Registermodernisierung und NOOTS ein. 2017 versprach das Onlinezugangsgesetz, bis Ende 2022 alle 575 OZG-Leistungsbündel in 14 Themenfeldern online zu bringen. Das Ziel wurde verfehlt — oft entstanden bloße Potemkinsche Dörfer, also Online-Formulare ohne digitale Weiterverarbeitung im Hintergrund. Präge dir das fünfstufige OZG-Reifegradmodell gut ein: Stufe 0 heißt keine Online-Infos, Stufe 1 Info plus PDF, Stufe 2 Online-Beantragung, Stufe 3 vollständig digital inklusive Nachweisen und Bescheid, und Stufe 4 ist echtes Once-Only. Weil EfA — also Einer für Alle — in der föderalen Abstimmung stockte, brachte OZG 2.0 im Juli 2024 eine behutsame Zentralisierung auf den Bund: Fokus auf 16 besonders häufige Leistungen, BundID als zentrales Bürgerkonto, verbindliche Standards und ein Recht auf digitale Verwaltung — Achtung Klausurfalle: dieses Recht gilt nur für Bundesleistungen! Der eigentliche Gamechanger für Stufe 4 sind Registermodernisierung und NOOTS. Die Steuer-ID dient als Ordnungsmerkmal, das BVA betreibt IDA als Proxy ohne eigenen Datenbestand, und Bürger behalten im Datenschutzcockpit volle Kontrolle. NOOTS, geregelt im Staatsvertrag ab Februar 2026, ist die reine Datendrehscheibe ohne Vorratsdatenspeicherung — der Weg vom Laufzettel-Prinzip zur unsichtbaren Verwaltung.'
    },
    {
      id: 'egov-vl-06',
      number: 6,
      title: 'VL 06: Prozessmanagement & BPMN 2.0',
      subtitle: 'Modernisierungslücke, Prozessarten, PM-Zyklus, Workflows, Kennzahlen & BPMN 2.0',
      durationMin: 9,
      slidesPdf: 'slides/egov/egov-07-prozessmanagement.pdf',
      extraPdfs: [
        { label: 'BPMN 2.0 Poster', url: 'slides/egov/egov-bpmn-poster.pdf' }
      ],
      learningGoals: [
        'Zusammenhang von Digitalisierung & Prozessmanagement (Modernisierungslücke, Dirks-Zitat, Gadatsch-Evolution) begründen',
        'Aufbau- vs. Ablauforganisation, die 3 Prozessarten (SP, KP, UP) sowie Geschäftsprozess vs. Workflow (3 Kategorien) abgrenzen',
        'PM-Zyklus, SMART-Ziele, die „Vier Musketiere“ (inkl. Zielkonflikten) und Durchlaufzeit-/Prozesskosten-Kennzahlen anwenden',
        'Alle zentralen BPMN-2.0-Symbole (Ereignisse, Aktivitäten, Gateways XOR/AND/OR, Sequenz- vs. Nachrichtenfluss, Pools/Lanes) lesen und anwenden'
      ],
      sections: [
        {
          heading: 'Prozessgrundlagen, Aufbau- vs. Ablauforganisation & Workflows',
          body: 'Weil das öffentliche Aufgabenvolumen schneller wächst als das Leistungspotenzial, entsteht eine Modernisierungslücke. Nach Thorsten Dirks gilt: „Wenn Sie einen Scheißprozess digitalisieren, dann haben Sie einen scheiß digitalen Prozess.“ Ein Geschäftsprozess (Becker/Kahn) ist eine inhaltlich abgeschlossene, zeitliche und sachlogische Folge von Aktivitäten zur Bearbeitung eines prozessprägenden Objekts. Im Gegensatz zur hierarchischen Aufbauorganisation (Organigramm) verläuft die Ablauforganisation querschnittlich durch Organisationseinheiten. Die Prozesslandkarte gliedert in Steuerungsprozesse (SP), Kernprozesse (KP) und Unterstützungsprozesse (UP). Nach Gadatsch beantwortet ein Geschäftsprozess fachlich „Wer macht was?“, ein Workflow dagegen technisch-operativ „Wie wird es (teil-)automatisiert umgesetzt?“ — unterteilt in allgemeine (repetitiv/modellierbar), fallbezogene (flexibel) und Ad-hoc-Workflows (nicht modellierbar, z.B. Krisen).',
          formula: 'Prozesslandkarte: Steuerungsprozesse (SP) · Kernprozesse (KP) · Unterstützungsprozesse (UP)\nWorkflow-Typen: Allgemein (hoch automatisierbar) · Fallbezogen · Ad-hoc (nicht modellierbar)'
        },
        {
          heading: 'PM-Zyklus, „Vier Musketiere“, SMART-Ziele & Prozesscontrolling',
          body: 'Der PM-Zyklus umfasst Zieldefinition → IST-Prozessmodellierung → SOLL-Prozessoptimierung (Minimierung von Transport-, Bearbeitungs- und Liegezeiten) → Implementierung. Zielgrößen sind die „Vier Musketiere“: Qualität (Ergebnis-, Prozess-, Strukturqualität), Zeitersparnis, Kostenersparnis und Kundenzufriedenheit — zwischen denen typische Zielkonflikte bestehen. Ziele werden SMART (Spezifisch, Messbar, Attraktiv, Realistisch, Terminiert) operationalisiert. Das Prozesscontrolling vergleicht Ist- und Zielwerte mithilfe absoluter Kennzahlen und Verhältniskennzahlen (z.B. Bearbeitungs-, Rüst-, Transport-, Liegezeitquote sowie gewichtete Durchlaufzeiten bei Verzweigungen und gewichtete Personalkostensätze).',
          formula: 'Vier Musketiere: Qualität · Zeitersparnis · Kostenersparnis · Kundenzufriedenheit\nSMART: Spezifisch · Messbar · Attraktiv · Realistisch · Terminiert\nGewichtete DLZ: DL = t_fix + p1 · t_Pfad1 + p2 · t_Pfad2'
        },
        {
          heading: 'Modellierungsvorgehen, eEPK & BPMN 2.0 (Poster)',
          body: 'Die Modellierung erfolgt in 5 Schritten: (1) Strategische Zielsetzung, (2) Prozesslandkarte, (3) Auswahl erfolgsrelevanter Prozesse, (4) Identifikation Schlüsselprozesse, (5) Modellierung inkl. Prozesssteckbrief. Während ältere eEPK-Modelle streng zwischen Ereignis (Sechseck) und Funktion (abgerundetes Rechteck) wechseln, ist heute BPMN 2.0 der Standard. Kernelemente: Ereignisse (dünner Kreis = Start, doppelter = Zwischen, dicker = Ende; u.a. Nachricht, Timer, Fehler, Terminierung), Aktivitäten (Aufgabe, Teilprozess [+], Aufruf-Aktivität), Gateways als Rauten (XOR [X] = genau 1 Pfad; AND [+] = alle Pfade parallel & Synchronisation; OR [O] = ein oder mehrere Pfade; ereignisbasiertes Gateway), Sequenzflüsse (durchgezogener Pfeil, NUR innerhalb eines Pools!) vs. Nachrichtenflüsse (gestrichelter Pfeil, NUR zwischen Pools!) sowie Swimlanes (Pools = Beteiligte/Organisationen, Lanes = Rollen/Abteilungen) und Datenobjekte/-speicher.',
          formula: 'BPMN 2.0 Gateways: [X] XOR (genau 1) · [+] AND (alle parallel) · [O] OR (≥ 1)\nFlüsse: Sequenzfluss (───►) NUR im Pool · Nachrichtenfluss (○- - -►) NUR zwischen Pools!'
        }
      ],
      examTraps: [
        'In BPMN 2.0 darf ein Sequenzfluss NIEMALS Poolgrenzen überschreiten — zwischen zwei Pools sind ausschließlich Nachrichtenflüsse erlaubt!',
        'Ad-hoc-Workflows (z.B. Krisenmanagement) sind unvorhersehbar und daher NICHT sinnvoll modellierbar oder voll automatisierbar.',
        'Bei einem AND-Gateway (+) als Zusammenführung (Join) muss der Prozess auf ALLE ankommenden parallelen Pfade warten (Synchronisation), sonst droht ein Deadlock.'
      ],
      podcastScript: 'Vorlesung 6 widmet sich dem Prozessmanagement und BPMN 2.0. Denk an den berühmten Satz von Thorsten Dirks: Wenn Sie einen Scheißprozess digitalisieren, dann haben Sie einen scheiß digitalen Prozess. Prozessmanagement und Digitalisierung sind zwei Seiten einer Medaille, um die wachsende Modernisierungslücke zu schließen. Unterscheide sauber zwischen Aufbauorganisation, also dem statischen Organigramm, und der Ablauforganisation, die quer durch die Abteilungen läuft. In der Prozesslandkarte findest du Steuerungs-, Kern- und Unterstützungsprozesse. Wichtig für die Klausur ist auch die Abgrenzung nach Gadatsch: Ein Geschäftsprozess klärt fachlich Wer macht was, ein Workflow technisch Wie es automatisiert läuft — unterteilt in allgemeine, fallbezogene und nicht modellierbare Ad-hoc-Workflows. Die vier Hauptziele sind die Vier Musketiere: Qualität, Zeit, Kosten und Kundenzufriedenheit, gemessen mit SMART-Zielen und Kennzahlen wie Durchlaufzeitquoten. Und bei BPMN 2.0 solltest du die Grundregeln im Schlaf beherrschen: Startkreis dünn, Zwischenkreis doppelt, Endkreis dick; Rauten sind Gateways — XOR genau eins, AND alle parallel mit Synchronisation, OR eins oder mehrere. Und die wichtigste Regel: Sequenzflüsse bleiben immer im eigenen Pool, zwischen Pools fließen ausschließlich gestrichelte Nachrichtenflüsse!'
    },
    {
      id: 'egov-vl-07',
      number: 7,
      title: 'VL 07: GPO, Rollen, CIO & E-Akte / DMS',
      subtitle: 'Process Owner, CPO, CIO-Hüte, Stakeholder, DMS, Aktenplan, GoBD & 6 Schritte zur E-Akte',
      durationMin: 8,
      slidesPdf: 'slides/egov/egov-08-pm-02.pdf',
      extraPdfs: [
        { label: 'BPMN 2.0 Poster', url: 'slides/egov/egov-bpmn-poster.pdf' }
      ],
      learningGoals: [
        'Prozessrollen (Process Owner, Prozessmitarbeiter, CPO) und den Rollenwandel des CIO (4 CIO-Hüte, Dirigent, KGSt-Modell) erklären',
        'Interne und externe Stakeholder der Verwaltungsdigitalisierung systematisch identifizieren',
        'E-Akte, DMS (6 Bausteine & 6-Phasen-Lebenszyklus), Aktenplan-Hierarchie, GoBD und Revisionssicherheit beherrschen',
        'Das 7-stufige Inputmanagement und die 6 Schritte zur E-Akte nach Piesold (2020) sicher wiedergeben'
      ],
      sections: [
        {
          heading: 'Prozessrollen, CIO-Rollenwandel & Stakeholder',
          body: 'Erfolgreiches Prozessmanagement braucht klare Verantwortlichkeiten: Der Prozessverantwortliche (Process Owner) steuert Prozesse quer zur Aufbauorganisation, setzt Ziele und löst Schnittstellenkonflikte; Prozessmitarbeiter sind die eigentlichen operativen Experten; der Chief Process Officer (CPO) verantwortet unternehmens-/behördenweite Prozessstandards. Der Chief Information Officer (CIO) vereint strategische und operative IT-Führung in 4 Rollen („4 CIO-Hüte“: Jack of all Trades, The Implementer, The Strategist, The Transformer) und wandelt sich vom reinen IT-Verwalter zum „Dirigenten“ (Krcmar) für dezentrale digitale Transformation. Im KGSt-Modell kommunaler IT wird zwischen Beigeordnetem/Vorstand (CIO), zentralem IT-Steuerer und internem/externem IT-Leiter (Rechenzentrum) differenziert. Eine Stakeholder-Analyse erfasst interne (Rat, HVB, DSB, ISB, Personalrat, RPA, Controlling) wie externe Anspruchsgruppen (Bürger, Wirtschaft, IT-Dienstleister, Medien).',
          formula: '4 CIO-Hüte: 1. Jack of all Trades · 2. Implementer · 3. Strategist · 4. Transformer\nKGSt-Modell: CIO (Vorstand) ↔ IT-Steuerer (zentral) ↔ IT-Leiter (intern/Rechenzentrum)'
        },
        {
          heading: 'E-Akte, DMS, GoBD, Revisionssicherheit & Aktenplan',
          body: 'Die E-Akte bildet die behördliche Schriftgutverwaltung elektronisch ab und baut auf einem Dokumentenmanagementsystem (DMS) mit 6 Bausteinen nach Riggert (2019) auf: Erfassung, Verwaltung, Speicherung, Ausgabe, Archivierung und Löschung (analog zum 6-Phasen-Dokumentenlebenszyklus). Rechtliche Leitplanken setzen die GoBD (Nachvollziehbarkeit, Wahrheit, Klarheit, Vollständigkeit, Richtigkeit, Ordnung, Unveränderbarkeit), ISO 15489 sowie Revisionssicherheit (Verfahrensdokumentation, ordnungsgemäße Nutzung, sicherer Ablauf/Betrieb, Organisation). Zentrales Ordnungselement bleibt der verbindliche Aktenplan: Hauptgruppe → Gruppe → Untergruppe → Betreffseinheit → Akte → Vorgang → Dokument (mit OE davor = Geschäftszeichen). Eine bloße Volltextsuche („Googeln“) ersetzt weder Aktenplan noch gepflegte Metadaten!',
          formula: 'Aktenplan: Hauptgruppe (02) → Gruppe (020) → Untergruppe (0202) → Betreffseinheit (020210)\n→ Akte (020210/1) → Vorgang (020210/1#1) → Dokument (020210/1#1-2011#1)\n+ OE (22) davor = Geschäftszeichen'
        },
        {
          heading: 'Inputmanagement (7 Schritte) & E-Akte-Einführung (6 Schritte)',
          body: 'Beim Übergang von Papier zur E-Akte (inkl. E-Umlaufmappe statt Aktenwagen) durchlaufen Eingänge das 7-stufige Inputmanagement: (1) Input, (2) Digitalisierung (ersetzendes Scannen; dezentral vs. zentral mit KI/RPA), (3) Qualitätskontrolle, (4) Klassifikation, (5) Extraktion, (6) Verteilung an DMS/Fachverfahren, (7) Archivierung. Die Einführung einer E-Akte folgt nach Piesold (2020) 6 Schritten: (1) Planung, (2) Soll-Konzeption, (3) Auswahl des Anbieters, (4) Softwarekomponenten, (5) Einführung der eAkte, (6) Evaluation. Fazit der Vorlesung: Die E-Akte allein optimiert noch keinen Ablauf — Prozessmanagement und E-Akte müssen stets zusammen gedacht werden!',
          formula: '6 Schritte zur E-Akte (Piesold 2020):\n1. Planung → 2. Soll-Konzeption → 3. Anbieterauswahl → 4. Software → 5. Einführung → 6. Evaluation\n(Altklausur-Merker: Ohne Evaluation sind es 5 Schritte!)'
        }
      ],
      examTraps: [
        'Altklausur-Klassiker: „Wie viele Schritte umfasst die Einführung der E-Akte OHNE Evaluation?“ → Antwort: 5 Schritte (mit Evaluation nach Piesold 2020 sind es 6!).',
        'Revisionssicherheit ist KEINE reine Software-Eigenschaft, sondern erfordert Verfahrensdokumentation, sicheren Betrieb und organisatorische Regeln.',
        'Semantische Suche („Googeln“) ersetzt in Behörden niemals den verbindlichen Aktenplan und strukturierte Metadaten.'
      ],
      podcastScript: 'Vorlesung 7 verbindet Prozessoptimierung mit Organisation, CIO und E-Akte. Damit Prozesse nicht zwischen Abteilungen versanden, braucht es den Process Owner als Querschnittsverantwortlichen, die Prozessmitarbeiter als eigentliche Experten und auf Leitungsebene den CPO sowie den CIO. Merk dir die vier CIO-Hüte: Jack of all Trades, Implementer, Strategist und Transformer — heute agiert der CIO als Dirigent einer dezentralen Transformation. Im zweiten Teil geht es um E-Akte und DMS: Ein Dokumentenmanagementsystem hat sechs Bausteine nach Riggert — Erfassung, Verwaltung, Speicherung, Ausgabe, Archivierung und Löschung. Rechtsverbindlich werden elektronische Akten erst durch GoBD — besonders das Gebot der Unveränderbarkeit — und umfassende Revisionssicherheit inklusive Verfahrensdokumentation. Ganz wichtig: Googeln ersetzt keinen Aktenplan! Kenn die Hierarchie von Hauptgruppe über Betreffseinheit bis Akte, Vorgang und Dokument, zusammen mit der Organisationseinheit als Geschäftszeichen. Und vergiss die beliebte Altklausur-Fangfrage zu Piesolds E-Akte-Einführung nicht: Insgesamt sind es sechs Schritte von Planung bis Evaluation — fragt die Klausur ausdrücklich ohne Evaluation, lautet die Antwort fünf!'
    },
    {
      id: 'egov-vl-08',
      number: 8,
      title: 'VL 08: D21 eGovernment MONITOR 2025, Estland & Praxisfälle',
      subtitle: 'Empirie DE/AT/CH, Vertrauen, Nutzungslücke, Digital Only, Cybersicherheit, ePA & Fallstudien',
      durationMin: 9,
      slidesPdf: 'slides/egov/egov-monitor-2025.pdf',
      learningGoals: [
        'Studiendesign (DE n = 8.058, AT/CH je 1.000) und Vertrauensentwicklung (diffuses vs. spezifisches Vertrauen nach Easton 1975) einordnen',
        'Digitale Nutzungslücke (DE 33 %, Wohnsitzummeldung 58 % vs. Steuer 15 %), bund.de-Nutzung (12 %) und eID-Trends (25 % / 42 %) interpretieren',
        'Die Schlaglichter Digital Only (68 % offen), Cybersicherheit (Verfügbarkeitsheuristik, SIT-Angriff) und ePA (91 % bekannt, 13 % genutzt) bewerten',
        'Wirkungstreppe (Phineo), den Estland-Vergleich („Äpfel & Birnen“) und kommunale Praxisfälle (Stadt N, Stadt Digihausen) anwenden'
      ],
      sections: [
        {
          heading: 'D21 eGovernment MONITOR 2025: Vertrauen, Erwartungen & Nutzungslücke',
          body: 'Der D21 eGovernment MONITOR 2025 (Initiative D21 & TU München/Krcmar; Schirmherrschaft BMDS, Premiumpartnerin FITKO; CAWI ab 16 J., DE n = 8.058, AT/CH je 1.000) misst die Bürgerwahrnehmung. Das Vertrauen in den Staat sinkt in DE weiter (2022: 38 % → 2023: 35 % → 2025: 33 %; AT 39 %, CH 60 %; Vertrauen in Verwaltung: 37 %). Nach Easton (1975) unterscheidet man diffuses Systemvertrauen und spezifisches Behördenvertrauen; wer den Staat als Erleichterung erlebt, vertraut ihm zu 81 %! Doch nur 15 % sehen Erwartungen an digitale Verwaltung erfüllt, 59 % finden Behördenkontakt anstrengend. Top-Hebel sind Auffindbarkeit (61 %), Geschwindigkeit (56 %) und Once-Only (55 %). Die digitale Nutzungslücke (alles offline trotz Bedarf) liegt in DE bei 33 % (AT 21 %, CH 18 %; NRW 31 %, Hamburg 23 %, MV/SL 39 %; Einkommensteuer 15 % vs. Wohnsitzummeldung 58 %). Das Bundesportal bund.de nutzen nur 12 % (oesterreich.gv.at: 62 %).',
          formula: 'DE 2025: Staatsvertrauen 33 % · Erwartungen erfüllt 15 % · Nutzungslücke 33 %\nTop-Hebel: Finden (61 %) · Schnelligkeit (56 %) · Once-Only (55 %)\neID 2025: 42 % einsatzbereit · 25 % genutzt (vs. ID Austria 65 %)'
        },
        {
          heading: 'Schlaglichter: Digital Only, Cybersicherheit & ePA für alle',
          body: 'Überraschend hohe Offenheit bei „Digital Only“: 68 % in DE sind offen (34 % selbstverständlich, 34 % mit Bedenken; nur 9 % klare Ablehnung). Online punktet bei Zeitersparnis (58 %), vor Ort bei hilfreicher Beratung (62 %). Leitprinzip bleibt „Digital für alle“ statt „Digital um jeden Preis“. Bei Cybersicherheit (Hygienefaktor; Realbeispiel: Cyberangriff auf die Südwestfalen-IT/SIT am 30.10.2023) sind 69 % besorgt und 81 % fordern harte Verfolgung, doch nur 25 % vertrauen staatlicher Schutzfähigkeit (Verfügbarkeitsheuristik trotz 83 % ohne eigene Negativerfahrung; BSI-Trias: Cyber Crime, Cyber Conflict, Cyber Dominance). Die „ePA für alle“ (Opt-out 2025) kennen 91 %, aber erst 13 % nutzen sie aktiv (72 % einverstanden, nur 15 % Widerspruch).',
          formula: 'Digital Only: 68 % offen · 20 % kritisch · 9 % Ablehnung\nCybersicherheit: 69 % besorgt · 25 % Schutzvertrauen · BSI: Crime / Conflict / Dominance\nePA 2025: 91 % Bekanntheit · 13 % Nutzung · 72 % einverstanden'
        },
        {
          heading: 'Wirkungstreppe (Phineo), Estland-Vergleich & Fallstudien (Stadt N / Digihausen)',
          body: 'Nach der Phineo-Wirkungstreppe sind Stufen 1–3 lediglich Outputs (Aktivitäten, Erreichbarkeit, Akzeptanz); erst ab Stufe 4 (verändertes Bewusstsein/Fähigkeiten, Handeln, Lebenslage, Gesellschaft) entsteht echte Wirkung (z.B. antragslose Verfahren). Vergleiche Deutschlands mit Estland (Einheitsstaat, 101 Abgeordnete, 15 Kreise, 79 Gemeinden) hinken bei 1:1-Übertragung („Äpfel und Birnen“), liefern aber Impulse zu Einzelaspekten wie dem Digital Age Gap. In den kommunalen Fallstudien (Stadt N & Stadt Digihausen) gilt: Eine Kommune darf Papierformulare NICHT komplett abschaffen — das verbieten Art. 3 GG (Gleichheit/Inklusion), informationelle Selbstbestimmung, Sozialstaatsprinzip und § 3a VwVfG. Nachhaltige Kommunaldigitalisierung erfordert Mehrkanal-Garantie, Bürgerbeteiligung (Input-/Throughput-/Output-Legitimation) und menschliche Prüfung bei Ermessensentscheidungen.',
          formula: 'Wirkungstreppe (Phineo): Stufen 1–3 = Output · Stufen 4–7 = echte Wirkung!\nFallstudie Digihausen: Kein Zwangs-Digital-Only wegen Art. 3 GG, Sozialstaat & § 3a VwVfG'
        }
      ],
      examTraps: [
        'Der D21 eGovernment MONITOR misst die subjektive Bürgerwahrnehmung (Online-Befragung ab 16 J., CAWI), NICHT direkt die objektive technische Qualität von Fachverfahren.',
        'Auf der Phineo-Wirkungstreppe beginnt echte „Wirkung“ erst ab Stufe 4 — Stufen 1 bis 3 sind nur Outputs/Vorstufen!',
        'Die hohe Digital-Only-Offenheit (68 %) bedeutet rechtlich NICHT, dass Kommunen analoge Zugänge einfach streichen dürfen (Mehrkanal-Garantie / Inklusion / § 3a VwVfG).'
      ],
      podcastScript: 'Willkommen zur achten Vorlesung: Empirie aus dem D21 eGovernment MONITOR 2025, Estland-Vergleich und kommunale Praxisfälle. Der Monitor von Initiative D21 und TU München befragt über 8.000 Menschen in Deutschland sowie je 1.000 in Österreich und der Schweiz zu ihrer Wahrnehmung digitaler Verwaltung. Die ernüchternde Kernzahl: Das Staatsvertrauen in Deutschland ist auf 33 Prozent gesunken, und nur 15 Prozent sehen ihre Erwartungen an eine moderne digitale Verwaltung erfüllt. Gleichzeitig zeigt die Studie nach David Easton: Wer erlebt, dass der Staat das Leben leichter macht, vertraut ihm zu 81 Prozent! Die digitale Nutzungslücke — also Menschen mit Bedarf, die alles offline erledigen — beträgt in Deutschland 33 Prozent; am kleinsten bei der Einkommensteuer mit 15 Prozent, am größten bei der Wohnsitzummeldung mit 58 Prozent. Beim Online-Ausweis steigt die Nutzung langsam auf 25 Prozent bei 42 Prozent Einsatzbereitschaft, während Österreich mit ID Austria schon bei 65 Prozent steht. Spannend sind die drei Schlaglichter: 68 Prozent sind offen für Digital Only, fordern aber Beratung und Hilfe — Motto: Digital für alle statt um jeden Preis. Bei Cybersicherheit vertrauen nur 25 Prozent der staatlichen Schutzfähigkeit, und die ePA für alle kennen zwar 91 Prozent, erst 13 Prozent nutzen sie. Für die Praxis merk dir: Auf der Phineo-Wirkungstreppe beginnt echte Wirkung erst ab Stufe 4, Estland ist als kleiner Einheitsstaat nicht eins zu eins auf föderale Strukturen übertragbar, und in Fallstudien wie Stadt Digihausen darf Papier wegen Artikel 3 Grundgesetz, Sozialstaatsprinzip und Paragraph 3a VwVfG nicht ersatzlos abgeschafft werden.'
    },
    {
      id: 'egov-vl-09',
      number: 9,
      title: 'VL 09: E-Partizipation und Open Government',
      subtitle: 'Digitale Bürgerbeteiligung in NRW (Beteiligung.NRW), Informelle vs. Formelle Verfahren & Verwaltungsinformatik',
      durationMin: 8,
      slidesPdf: 'slides/egov/egov-09-epartizipation.pdf',
      learningGoals: [
        'Das Prinzip von E-Partizipation und Open Government als Erweiterung des klassischen E-Government verstehen',
        'Möglichkeiten digitaler Bürgerbeteiligung auf dem Landesportal Beteiligung.NRW kennen',
        'Informelle (Bürgerdialog/Online-Umfrage) und formelle Beteiligungsverfahren aus Verwaltungssicht bewerten',
        'Anforderungen an Datenschutz, Barrierefreiheit, IT-Sicherheit, Usability und Revisionsfähigkeit berücksichtigen',
        'Eigene digitale Beteiligungskonzepte für kommunale Praxisszenarien entwickeln'
      ],
      sections: [
        {
          heading: 'E-Partizipation, Open Government & Landesportal Beteiligung.NRW',
          body: 'E-Partizipation erweitert das klassische E-Government (Verwaltungsleistungen) um digitale Mitwirkung und demokratische Teilhabe an politischen und planerischen Entscheidungsprozessen. Open Government verbindet Transparenz (Open Data), Partizipation und Kooperation zwischen Staat, Zivilgesellschaft und Wirtschaft. In Nordrhein-Westfalen stellt das Landesportal Beteiligung.NRW Kommunen und Landesbehörden eine zentrale, kostenfreie Plattform für formelle und informelle Beteiligungsverfahren bereit (im Seminar umgesetzt in 2 Projektteams à 15–20 Min Präsentation).',
          formula: 'Open Government = Transparenz + Partizipation + Kooperation\nBeteiligung.NRW = Zentrales Landesportal für formelle & informelle Verfahren in NRW'
        },
        {
          heading: 'Informelle vs. Formelle digitale Beteiligung (Stadtpark vs. Wohngebiet)',
          body: 'Gruppe 1 (Informelle Beteiligung — Bürgerdialog & Online-Umfrage, Szenario: Öffentlicher Stadtpark): Über Beteiligung.NRW (Dialoge & Umfragen) werden fünf konkrete Umfragefragen gestellt, Ergebnisse ausgewertet und in die Planung integriert. Zentrale Fragen der Verwaltungsinformatik sind Usability, Barrierefreiheit (Menschen mit Behinderungen), Datensparsamkeit bei personenbezogenen Daten, Schutz gegen Mehrfachteilnahme sowie die Vermeidung eines Digital Divide. Gruppe 2 (Formelle digitale Beteiligung — Szenario: Neues Wohngebiet / Bauleitplanung): Formelle Verfahren auf Beteiligung.NRW umfassen digitale Stellungnahmen von Bürgern sowie Trägern öffentlicher Belange (TÖB), einen strukturierten internen Bearbeitungs-, Prüf- und Dokumentationsablauf und transparente Ergebniskommunikation. Zentrale Fragen der Verwaltungsinformatik sind digitale Speicherung (E-Akte/DMS), Fristen & Eingangsbestätigungen, Datenschutz & Informationssicherheit, revisionsfähige Dokumentation sowie nachvollziehbare Abwägung.',
          formula: 'Informell (Stadtpark): Freiwillig · Dialog/Umfrage · Fokus Usability, Barrierefreiheit & Digital Divide\nFormell (Wohngebiet/Bauleitplanung): Gesetzlich geregelt · TÖB · Fokus Fristen, E-Akte & Revisionsfähigkeit'
        },
        {
          heading: 'Demokratische Qualität, Manipulationsrisiken & Vertrauensbildung',
          body: 'In der Plenumsdiskussion stehen sechs Leitfragen im Fokus: (1) Vorteile gegenüber klassischen Bürgerversammlungen (zeit- und ortsunabhängig, größere Reichweite), (2) Verbesserung demokratischer Mitbestimmung, (3) Ausschlussrisiken bei rein digitalen Angeboten (Digital Divide, ältere/nicht-affine Gruppen), (4) Manipulationsrisiken durch Fake-Beiträge, Bots und Mehrfachabstimmungen, (5) Vertrauensbildung durch nachvollziehbare Rückmeldung der Verwaltung sowie (6) die Erkenntnis, dass digitale Beteiligung nicht automatisch echte Mitbestimmung bedeutet (Scheinpartizipation vs. reale Entscheidungsmacht).',
          formula: '6 Leitfragen: Reichweite · Mitbestimmung · Ausschlussrisiken · Bots/Fake · Vertrauen · Scheinpartizipation'
        }
      ],
      examTraps: [
        'Digitale Beteiligung führt NICHT automatisch zu echter Mitbestimmung — ohne transparente Rückkopplung und reale Entscheidungsmacht droht „Scheinpartizipation“.',
        'Formelle Beteiligungsverfahren (z.B. Bauleitplanung) erfordern zwingend Fristenkontrolle, Eingangsbestätigungen und revisionsfähige Dokumentation in E-Akte/DMS.',
        'Rein digitale Beteiligungsangebote bergen das Risiko eines Digital Divide (Ausschluss nicht-digitaler Bevölkerungsgruppen) und müssen durch hybride/analoge Kanäle ergänzt werden.'
      ],
      podcastScript: 'Willkommen zur neunten und letzten Vorlesung: E-Partizipation und Open Government. Während klassisches E-Government Verwaltungsleistungen digitalisiert, geht es bei E-Partizipation um digitale Bürgerbeteiligung und demokratische Teilhabe, eingebettet in Open Government aus Transparenz, Partizipation und Kooperation. In Nordrhein-Westfalen bietet das Landesportal Beteiligung.NRW Kommunen eine zentrale Plattform. Wichtig für die Praxis und Klausur ist die Unterscheidung zweier Verfahrenstypen: Bei der informellen Beteiligung — etwa einem Bürgerdialog oder einer Online-Umfrage zur Neugestaltung eines Stadtparks — stehen Usability, Barrierefreiheit, Datensparsamkeit, Schutz vor Mehrfachteilnahme und die Vermeidung des Digital Divide im Vordergrund. Bei der formellen Beteiligung — etwa der Bauleitplanung für ein neues Wohngebiet inklusive Trägern öffentlicher Belange — gelten dagegen strenge gesetzliche Vorgaben: Fristen, Eingangsbestätigungen, Datenschutz, E-Akte-Anbindung, revisionsfähige Dokumentation und eine nachvollziehbare Abwägung. Merke dir auch die sechs Leitfragen der Plenumsdiskussion: E-Partizipation erhöht zwar die Reichweite gegenüber klassischen Bürgerversammlungen, birgt aber Risiken durch Bots, Fake-Beiträge, digitale Ausschlüsse und vor allem Scheinpartizipation, wenn Ergebnisse nicht sichtbar in Entscheidungen einfließen.'
    }
  ];

  window.LECTURES_BY_SUBJECT = window.LECTURES_BY_SUBJECT || {};
  window.LECTURES_BY_SUBJECT['egov'] = EGOV_LECTURES;
})();
