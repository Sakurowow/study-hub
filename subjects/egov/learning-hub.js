/* =========================================================================
   SUBJECTS/EGOV/LEARNING-HUB.JS — DEEP LEARNING HUB (HSRW MODUL 9014)
   Registriert window.LEARNING_HUB_DATA['egov'] nach Architektur-Vertrag v2
   ========================================================================= */

window.LEARNING_HUB_DATA = window.LEARNING_HUB_DATA || {};

window.LEARNING_HUB_DATA['egov'] = {
  subjectId: 'egov',
  courseCode: '9014',
  title: 'Einführung in E-Government',
  examInfo: {
    date: '2027-02-03',
    durationMinutes: 60,
    format: 'Unbenotetes Eva-Exam-Testat (PC Pool 2 - 4: 02 01 520/530/535): 50 Single-Choice-Fragen (immer nur 1 Antwort richtig, je 2 Pkt., max. 100 Pkt., bestanden ab 50 Pkt.) + 3 Offene Fragen. Personalausweis & Studiausweis mitbringen!',
    permittedMaterials: 'Keine Hilfsmittel erlaubt',
    simulatorConfig: {
      enabled: true,
      durationMinutes: 60,
      questionCount: 50,
      passScorePercent: 50,
      mode: 'strict-sc',
      aidsBanner: 'Keine Hilfsmittel · PC Pool 2–4 (02 01 520/530/535) · 50 SC-Fragen + 3 Offene · 60 Min. · Bestanden ab 50 Pkt. · Perso + Studiausweis'
    }
  },
  sourcesUsed: [
    '9014_Einfuehrung_E-Government/kursinfos.md',
    '9014_Einfuehrung_E-Government/11_Weihnachtssitzung.pdf',
    '9014_Einfuehrung_E-Government/transkripte/Video_Einfuehrung.md',
    'VL 01–12 Skripte & Übungsblätter (Verwaltungswissenschaft, GG, Föderalismus, VwVfG, EGovG Bund/NRW, OZG 2.0, NOOTS, BPMN 2.0, E-Akte, E-Partizipation, KI, Smart City, D21 MONITOR 2025)',
    '24 Video-Transkripte (inkl. BPMN 2.0 Tutorials, E-Akte Bund, Registermodernisierung, De-Mail, E-Partizipation, KI & 5G)'
  ],
  missingSources: [
    'E-Partizipation_1_3.mp4 (>100 MB Dateigrößenlimit)',
    'Santiago_Chile_1_1.pptx (Duplikat)'
  ],
  chapters: [
    {
      id: 'egov-ch-01',
      order: 1,
      title: 'Grundbegriffe: Verwaltungswissenschaft, Verwaltungsinformatik & E-Government',
      subtitle: 'Wissenschaft sui generis, Schnittmengenmodell, Digitalisierung & Zwiebelmodell',
      estimatedMinutes: 35,
      examRelevance: 'high',
      sourceBadges: ['VL 01', 'Video_Einfuehrung.md'],
      concepts: [
        {
          id: 'egov-c-vw',
          title: 'Verwaltungswissenschaft (Reintjes 2023)',
          intuition: 'Eigenständige (sui generis), inter- und multidisziplinäre Sozialwissenschaft, die öffentliche Verwaltung auf Makro-, Meso- und Mikroebene untersucht.',
          formal: 'Bezugsdisziplinen: Politikwissenschaft, Öffentliches Recht, VWL/BWL, Verwaltungsinformatik, Psychologie, Soziologie, Geschichte. Abgrenzung zur reinen Verwaltungslehre.',
          example: 'Untersuchung, wie ein Gesetz (Recht) über IT-Verfahren (Informatik) in einer Kommune (Mesoebene) umgesetzt wird.',
          examTrap: 'Verwaltungswissenschaft ≠ reine Verwaltungslehre; sie ist heute als Modernisierungswissenschaft (Mehde 2020) eng mit Digitalisierung verknüpft.'
        },
        {
          id: 'egov-c-vi',
          title: 'Verwaltungsinformatik (Wimmer 2019)',
          intuition: 'Schnittmenge aus Informatik (~70 % im Studium), Verwaltungswissenschaft und BWL/Managementlehre unter Einfluss des Rechts.',
          formal: 'Fokussiert intensive IT-Nutzung in Verwaltung und Politik; passt Methoden an den öffentlichen Sektor an.',
          example: 'Entwicklung eines medienbruchfreien Fachverfahrens unter Beachtung von VwVfG und DSGVO.',
          examTrap: 'Informatik + BWL = Wirtschaftsinformatik; Verwaltungswissenschaft + BWL = Public Management; alle drei = Verwaltungsinformatik.'
        },
        {
          id: 'egov-c-egov',
          title: 'E-Government & Zwiebelmodell (Lucke/Reinermann 2002; Heuermann et al. 2018)',
          intuition: 'Abwicklung geschäftlicher Prozesse im Zusammenhang mit Regieren und Verwalten über elektronische Medien – inklusive Legislative, Exekutive, Judikative & öffentlicher Unternehmen.',
          formal: '4 Quadranten des Zwiebelmodells: Prozessinnovation, Serviceinnovation, Managementinnovation, IT-Innovation.',
          example: 'Online-Wohnsitzummeldung (Service) + automatisierter Registerabgleich (Prozess) + Steuerung über Kennzahlen (Management) + BundID (IT).',
          examTrap: 'IT-Innovation macht nur ein Viertel (25 %) aus – Prozess-, Service- und Managementinnovation sind gleichwertig!'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-01',
          title: 'Abgrenzung: Digitalisierung vs. Digitale Transformation',
          problem: 'Ordne die Einführung eines PDF-Formulars und die Einführung von Once-Only-Verwaltung den Begriffen Digitalisierung (Hess 2019) und Digitale Transformation (Pousttchi 2019 / Krcmar 2022) zu.',
          steps: [
            { label: '1. Digitalisierung', content: 'Überführung analoger Informationen in digitale Form (PDF-Formular) und Übertragung von Aufgaben auf Computer.' },
            { label: '2. Digitale Transformation', content: 'Erhebliche, unumkehrbare, datengetriebene und oft disruptive Veränderung von Alltag, Wirtschaft und Verwaltung (Once-Only, unsichtbare Verwaltung).' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-01',
          prompt: 'Erkläre einem Erstsemester den Unterschied zwischen Multidisziplinarität und Interdisziplinarität in der Verwaltungswissenschaft.',
          rubric: ['Multidisziplinarität = Nebeneinander', 'Interdisziplinarität = Grenzen durchbrechen / gemeinsame Problemlösung'],
          modelAnswer: 'Bei Multidisziplinarität betrachten mehrere Fächer (z. B. Jura, Informatik, BWL) die Verwaltung nebeneinander. Bei Interdisziplinarität werden die Fächergrenzen durchbrochen, um gemeinsam eine Lösung zu entwickeln.'
        }
      ],
      practiceFilterTags: ['Studium & Grundlagen'],
      linkedExerciseIds: ['egov-001', 'egov-007', 'egov-008', 'egov-010', 'egov-012']
    },
    {
      id: 'egov-ch-02',
      order: 2,
      title: 'Staat, Verfassung & Politisches System',
      subtitle: 'Grundgesetz, Art. 20 GG, Ewigkeitsgarantie & Eastons PAS-Modell',
      estimatedMinutes: 30,
      examRelevance: 'high',
      sourceBadges: ['VL 02–03'],
      concepts: [
        {
          id: 'egov-c-art20',
          title: '5 Verfassungsprinzipien (Art. 20 GG) & Ewigkeitsgarantie (Art. 79 Abs. 3 GG)',
          intuition: 'Das Fundament der Bundesrepublik: Rechtsstaat, Bundesstaat, Republik, Sozialstaat, Demokratie.',
          formal: 'Art. 79 Abs. 3 GG schützt Art. 1 GG (Menschenwürde) und Art. 20 GG unabänderlich.',
          example: 'Rechtsstaatsprinzip = Gesetzmäßigkeit der Verwaltung (Auftrag und Grenze zugleich).',
          examTrap: 'Die Ewigkeitsgarantie schützt Art. 1 und Art. 20 GG – nicht pauschal alle Grundrechte oder das gesamte GG.'
        },
        {
          id: 'egov-c-easton',
          title: 'Politisches System nach David Easton (1965)',
          intuition: 'Input-Output-Feedback-Kreislauf: Bürger stellen Forderungen (Demands) und geben Unterstützung (Support).',
          formal: 'Inputs (Demands/Support) → Politisches System → Outputs (Gesetze, Verwaltungsakte) → Outcomes/Feedback.',
          example: 'Gute digitale Services erhöhen den Support (81 % Staatsvertrauen laut D21 MONITOR 2025, wenn der Staat das Leben leichter macht).',
          examTrap: 'Verwaltung ist Teil der Exekutive und erzeugt Outputs, die direkt auf den Support zurückwirken.'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-02',
          title: 'Legitimationskette im Demokratieprinzip',
          problem: 'Wie wird eine kommunale IT-Entscheidung demokratisch legitimiert?',
          steps: [
            { label: '1. Wahl', content: 'Volk wählt Parlament (Bundestag/Landtag/Rat).' },
            { label: '2. Regierung/Verwaltung', content: 'Parlament wählt Regierung bzw. kontrolliert Verwaltungsspitze; Verwaltung handelt auf Basis von Gesetzen.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-02',
          prompt: 'Nenne alle 5 Prinzipien des Art. 20 GG und erkläre, warum das Rechtsstaatsprinzip sowohl Auftrag als auch Grenze ist.',
          rubric: ['Rechtsstaat, Bundesstaat, Republik, Sozialstaat, Demokratie', 'Auftrag = Gesetze ausführen', 'Grenze = nicht gegen Gesetze/Grundrechte verstoßen'],
          modelAnswer: 'Die 5 Prinzipien sind Rechtsstaat, Bundesstaat, Republik, Sozialstaat und Demokratie. Rechtsstaat bedeutet: Die Verwaltung darf nur handeln, wenn ein Gesetz sie ermächtigt (Auftrag), und darf dabei keine Grundrechte verletzen (Grenze).'
        }
      ],
      practiceFilterTags: ['Staat & Verfassung'],
      linkedExerciseIds: ['egov-021', 'egov-022', 'egov-023', 'egov-024', 'egov-032']
    },
    {
      id: 'egov-ch-03',
      order: 3,
      title: 'Föderalismus, Kommunale Selbstverwaltung & Art. 91c GG',
      subtitle: 'Vertikale Gewaltenteilung, Art. 28 Abs. 2 GG, Konnexität & IT-Landschaft',
      estimatedMinutes: 30,
      examRelevance: 'high',
      sourceBadges: ['VL 04'],
      concepts: [
        {
          id: 'egov-c-art28',
          title: 'Kommunale Selbstverwaltung (Art. 28 Abs. 2 GG)',
          intuition: 'Kommunen (~11.000 Gemeinden, 294 Landkreise) erbringen ca. 70 % der Verwaltungsleistungen, sind aber staatsrechtlich Teil der Länder.',
          formal: 'Gewährleistet Organisations-, Personal-, Finanz- und Planungshoheit. Gemeindeordnung (GO NRW) ist einfaches Landesrecht.',
          example: 'Eine Stadt wählt ihr eigenes DMS, solange Landesrecht nichts anderes zwingend vorschreibt.',
          examTrap: 'Kommunen sind KEINE 3. Staatsebene! Und das Konnexitätsprinzip („Wer bestellt, zahlt“) erklärt „Soll“-Regelungen im EGovG NRW.'
        },
        {
          id: 'egov-c-art91c',
          title: 'Föderale IT-Kooperation (Art. 91c GG)',
          intuition: 'Verfassungsrechtliche Grundlage für gemeinsame IT-Standards, Netze und den Portalverbund.',
          formal: '2009 eingeführt (Abs. 1–4); 2017 ergänzt um Abs. 5 (Portalverbund für OZG). Basis für IT-Planungsrat und NOOTS-Staatsvertrag.',
          example: 'Verbindung von Bundesportal (bund.de) mit Landes- und Kommunalportalen.',
          examTrap: 'Art. 91c Abs. 5 GG gibt dem Bund Gesetzgebungskompetenz für den Portalzugang, nicht für alle Fachverfahren.'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-03',
          title: 'Konnexitätsprinzip in NRW',
          problem: 'Warum enthält das EGovG NRW für Kommunen oft „Soll“- statt „Muss“-Vorschriften?',
          steps: [
            { label: '1. Konnexität', content: 'Überträgt das Land den Kommunen eine neue Pflichtaufgabe, muss es die Kosten erstatten.' },
            { label: '2. Soll-Regelung', content: 'Mit „Soll“-Vorschriften (z. B. E-Akte) vermeidet das Land eine sofortige, teure Ausgleichspflicht.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-03',
          prompt: 'Warum ist die deutsche IT-Landschaft auf kommunaler Ebene so fragmentiert?',
          rubric: ['Art. 28 Abs. 2 GG (Organisationshoheit)', 'Eigene Rechenzentren vs. kommunale IT-Dienstleister (KRZN, regio iT, OWL-IT)'],
          modelAnswer: 'Wegen der kommunalen Selbstverwaltung (Art. 28 Abs. 2 GG) entscheiden Kommunen selbst über ihre IT: Große Städte haben eigene Rechenzentren, andere nutzen kommunale IT-Dienstleister wie KRZN oder regio iT.'
        }
      ],
      practiceFilterTags: ['Föderalismus & Kommunen'],
      linkedExerciseIds: ['egov-051', 'egov-053', 'egov-054', 'egov-056', 'egov-066']
    },
    {
      id: 'egov-ch-04',
      order: 4,
      title: 'Rechtsgrundlagen 1: VwVfG & EGovG Bund/NRW',
      subtitle: '§ 35/§ 35a VwVfG, Schriftformersatz (§ 3a), XRechnung, E-Akte & beBPo',
      estimatedMinutes: 40,
      examRelevance: 'high',
      sourceBadges: ['VL 05', 'De-Mail Transkript'],
      concepts: [
        {
          id: 'egov-c-vwvfg',
          title: 'VwVfG: Verwaltungsakt (§ 35), Vollautomation (§ 35a) & Schriftformersatz (§ 3a)',
          intuition: 'Das „Grundgesetz der Verwaltung“. Schriftform kann elektronisch nur über bestimmte sichere Verfahren ersetzt werden.',
          formal: '§ 3a Abs. 1: Behörde eröffnet Zugang; Bürger nicht empfangspflichtig. § 3a Abs. 2/3: QES (eIDAS) ODER Formular + eID / beA-beBPo-eBO / elektronisches Siegel.',
          example: 'Vollautomatisierter Steuerbescheid nach § 35a VwVfG (nur bei gebundenen Entscheidungen ohne Ermessen!).',
          examTrap: 'De-Mail wurde am 31.08.2024 eingestellt! Eine einfache E-Mail mit PDF ersetzt keine Schriftform.'
        },
        {
          id: 'egov-c-egovg',
          title: 'EGovG Bund (2013) & EGovG NRW (2016)',
          intuition: 'Verpflichten Behörden zu elektronischem Zugang, E-Rechnung (XRechnung) und E-Akte.',
          formal: 'EGovG Bund: § 2 Zugang, § 4a XRechnung, § 6 E-Akte (Novelle 2024 verlängert Frist auf 2029). EGovG NRW: § 7a XRechnung (seit 04/2020; PDF ≠ E-Rechnung!), § 9 E-Akte.',
          example: 'beBPo (EGVP/OSCI): keine QES nötig, Quittungen, max. 1.000 Dateien & 200 MB.',
          examTrap: 'Ein PDF per E-Mail ist KEINE E-Rechnung im Sinne der XRechnung (strukturierter XML-Datensatz erforderlich).'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-04',
          title: 'Prüfung Schriftformersatz nach § 3a VwVfG',
          problem: 'Ein Bürger sendet einen Widerspruch, der Schriftform erfordert, als unsigniertes PDF per normaler E-Mail. Gültig?',
          steps: [
            { label: '1. Norm', content: '§ 3a Abs. 2 VwVfG verlangt qualifizierte elektronische Signatur (QES) oder ein zugelassenes Ersatzverfahren (eID-Formular, beBPo/eBO).' },
            { label: '2. Ergebnis', content: 'Unsigniertes PDF per E-Mail ist formunwirksam.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-04',
          prompt: 'Wann darf ein Verwaltungsakt nach § 35a VwVfG vollständig automatisiert erlassen werden?',
          rubric: ['Rechtsvorschrift erlaubt es', 'Weder Ermessen noch Beurteilungsspielraum'],
          modelAnswer: 'Nur wenn eine Rechtsvorschrift dies zulässt UND weder Ermessen noch ein Beurteilungsspielraum besteht (gebundene Entscheidung).'
        }
      ],
      practiceFilterTags: ['VwVfG, EGovG & Postfächer'],
      linkedExerciseIds: ['egov-082', 'egov-083', 'egov-086', 'egov-090', 'egov-092', 'egov-097']
    },
    {
      id: 'egov-ch-05',
      order: 5,
      title: 'Rechtsgrundlagen 2: OZG, OZG 2.0, RegMoG, NOOTS & eIDAS 2.0',
      subtitle: 'Reifegradmodell, EfA, IT-Planungsrat, Steuer-ID, Datendrehscheibe & EUDI-Wallet',
      estimatedMinutes: 45,
      examRelevance: 'high',
      sourceBadges: ['VL 06', 'Registermodernisierung Transkript'],
      concepts: [
        {
          id: 'egov-c-ozg2',
          title: 'OZG (2017) vs. OZG 2.0 (24.07.2024) & EfA',
          intuition: 'OZG 1.0 verfehlte die Frist (575 Leistungen bis 31.12.2022). OZG 2.0 setzt auf „behutsame Zentralisierung auf den Bund“ (16 Fokusleistungen, BundID, OZSV ab 01.10.2025).',
          formal: 'Reifegradmodell: 0 (404) · 1 (PDF) · 2 (Online-Antrag) · 3 (E2E + Bescheid) · 4 (Once-Only). EfA = Umsetzendes Land (UL) ↔ Anschließendes Land (AL).',
          example: 'IT-Planungsrat (2010): 17 Stimmen (Bund + 16 Länder) + 6 beratend; operativ unterstützt durch FITKO & KoSIT.',
          examTrap: 'Das Recht auf digitale Verwaltung im OZG 2.0 gilt NUR für Bundesleistungen – nicht für Länder oder Kommunen!'
        },
        {
          id: 'egov-c-noots',
          title: 'Registermodernisierung (RegMoG 2021), NOOTS & eIDAS 2.0',
          intuition: 'Vom Laufzettel-Prinzip zur unsichtbaren Verwaltung (Once-Only) ohne zentralen Vorratsspeicher.',
          formal: 'RegMoG nutzt Steuer-ID (BZSt) über BVA-Proxyregister IDA + Datenschutzcockpit. NOOTS-Staatsvertrag (01.02.2026, Art. 91c GG): Register finden (DVDV), ID prüfen, Transport, Rechtmäßigkeit. eIDAS 2.0 → EUDI-Wallet: Stage 1 PID, Stage 2 (Q)EAA.',
          example: 'Geburtsurkunde wird für Elterngeld direkt vom Standesamtregister über NOOTS abgerufen.',
          examTrap: 'NOOTS und IDA speichern KEINE Fachdaten auf Vorrat – sie sind reine Vermittlungs-/Datendrehscheiben.'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-05',
          title: 'OZG-Reifegradstufen einordnen',
          problem: 'Eine Behörde bietet ein Online-Formular an, der Bescheid kommt aber per Post. Welcher Reifegrad?',
          steps: [
            { label: '1. Prüfung', content: 'Reifegrad 2 = Online-Antrag ohne medienbruchfreien Rückkanal. Reifegrad 3 erfordert E2E-Digitalisierung inkl. elektronischem Bescheid.' },
            { label: '2. Ergebnis', content: 'Reifegrad 2.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-05',
          prompt: 'Erkläre die 4 Funktionen von NOOTS und warum es datenschutzfreundlich ist.',
          rubric: ['Register finden (DVDV), ID prüfen, Transport, Rechtmäßigkeit', 'Kein zentraler Vorratsspeicher'],
          modelAnswer: 'NOOTS findet das richtige Register (DVDV), prüft die Identität, transportiert die Daten sicher und protokolliert die Rechtmäßigkeit (Datenschutzcockpit) – ohne selbst Fachdaten auf Vorrat zu speichern.'
        }
      ],
      practiceFilterTags: ['OZG, OZG 2.0 & NOOTS'],
      linkedExerciseIds: ['egov-115', 'egov-118', 'egov-120', 'egov-125', 'egov-128', 'egov-131']
    },
    {
      id: 'egov-ch-06',
      order: 6,
      title: 'Prozessmanagement, BPMN 2.0 & E-Akte / DMS',
      subtitle: 'Prozesslandkarte, Gateways, Pools/Lanes, CIO-Hüte, GoBD & Piesold',
      estimatedMinutes: 40,
      examRelevance: 'high',
      sourceBadges: ['VL 07–08', 'BPMN Tutorials 1/2/5', 'E-Akte Bund Transkript'],
      concepts: [
        {
          id: 'egov-c-bpmn',
          title: 'Prozessmanagement & BPMN 2.0',
          intuition: '„Wenn Sie einen Scheißprozess digitalisieren, haben Sie einen scheiß digitalen Prozess.“ (T. Dirks). Erst Prozess optimieren, dann automatisieren.',
          formal: 'Prozesslandkarte: Steuerungs- (SP), Kern- (KP), Unterstützungsprozesse (UP). Ereignisse: Start (dünn), Zwischen (doppelt), Ende (dick). Gateways: XOR (X), AND (+), OR (O).',
          example: 'Bürger (Pool 1) sendet Antrag per Nachrichtenfluss (○- -►) an Bauamt (Pool 2).',
          examTrap: 'Sequenzfluss (───►) NUR innerhalb eines Pools! Nachrichtenfluss (○- -►) NUR zwischen Pools! Ad-hoc-Workflows sind nicht standardisiert modellierbar.'
        },
        {
          id: 'egov-c-eakte',
          title: 'CIO-Hüte, DMS, GoBD & Piesold-Schritte zur E-Akte',
          intuition: 'E-Akte ersetzt Papierakten revisionssicher und strukturiert (Aktenplan).',
          formal: '4 CIO-Hüte: Jack of all Trades, Implementer, Strategist, Transformer. DMS (Riggert): Erfassung, Verwaltung, Speicherung, Ausgabe, Archiv, Löschung. GoBD: Unveränderbarkeit & Verfahrensdokumentation. Piesold (2020): 6 Schritte zur E-Akte (ohne Evaluation = 5).',
          example: 'Aktenplan-Hierarchie: Hauptgruppe → Gruppe → Untergruppe → Betreff → Akte → Vorgang → Dokument.',
          examTrap: 'Ohne Evaluation hat das Piesold-Modell nur 5 Schritte – Klausurfrage nach „6 Schritten“ schließt Evaluation ein!'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-06',
          title: 'BPMN-Gateway-Auswahl',
          problem: 'Ein Antrag muss entweder genehmigt ODER abgelehnt werden. Welches Gateway?',
          steps: [
            { label: '1. Logik', content: 'Exklusives Entweder-Oder (genau ein Pfad).' },
            { label: '2. Symbol', content: 'XOR-Gateway (Raute mit X).' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-06',
          prompt: 'Was ist der Unterschied zwischen Sequenzfluss und Nachrichtenfluss in BPMN 2.0?',
          rubric: ['Sequenzfluss = innerhalb eines Pools (durchgezogen)', 'Nachrichtenfluss = zwischen Pools (gestrichelt)'],
          modelAnswer: 'Der Sequenzfluss (durchgezogene Linie) verbindet Aktivitäten innerhalb eines Pools. Der Nachrichtenfluss (gestrichelte Linie) verbindet Kommunikation zwischen verschiedenen Pools.'
        }
      ],
      practiceFilterTags: ['Prozessmanagement & BPMN'],
      linkedExerciseIds: ['egov-146', 'egov-148', 'egov-150', 'egov-152', 'egov-153', 'egov-164', 'egov-165']
    },
    {
      id: 'egov-ch-07',
      order: 7,
      title: 'E-Partizipation, Open Government & Beteiligung.NRW',
      subtitle: 'Informelle vs. formelle Verfahren, Risiken & Barrierefreiheit',
      estimatedMinutes: 25,
      examRelevance: 'medium',
      sourceBadges: ['VL 09', 'E-Partizipation Transkripte'],
      concepts: [
        {
          id: 'egov-c-epart',
          title: 'Informelle vs. Formelle E-Partizipation',
          intuition: 'Open Government verbindet Transparenz, Partizipation und Kooperation. In NRW bündelt Beteiligung.NRW beide Verfahrensarten.',
          formal: 'Informell (z. B. Stadtpark-Ideen): freiwillig, Fokus auf Usability, Barrierefreiheit, Datensparsamkeit. Formell (z. B. Bauleitplanung/TÖB): gesetzliche Fristen, Eingangsbestätigung, E-Akte/DMS, revisionsfähige Abwägung.',
          example: 'Bürgerbeteiligung zum neuen Wohngebiet erfordert formelle Dokumentation jeder Stellungnahme.',
          examTrap: 'Typische Risiken: Bots/Fake-Beiträge, Digital Divide (Ausschluss nicht-digitaler Gruppen) und Scheinpartizipation.'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-07',
          title: 'Verfahrenswahl',
          problem: 'Eine Stadt möchte Ideen für ein neues Parkfest sammeln. Formell oder informell?',
          steps: [
            { label: '1. Prüfung', content: 'Keine gesetzliche Pflicht zur Beteiligung, kein Bebauungsplan.' },
            { label: '2. Ergebnis', content: 'Informelles Verfahren über Beteiligung.NRW.' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-07',
          prompt: 'Nenne 3 Risiken von E-Partizipation.',
          rubric: ['Digital Divide', 'Bots/Manipulation', 'Scheinpartizipation'],
          modelAnswer: 'Digital Divide (Ausschluss älterer/weniger digitaler Menschen), Manipulation durch Bots/Mehrfachteilnahme und Scheinpartizipation (Ergebnisse werden ignoriert).'
        }
      ],
      practiceFilterTags: ['E-Partizipation & Open Gov'],
      linkedExerciseIds: ['egov-201', 'egov-203', 'egov-204', 'egov-205', 'egov-210']
    },
    {
      id: 'egov-ch-08',
      order: 8,
      title: 'KI im öffentlichen Dienst & Smart-City-Konzepte',
      subtitle: 'Automatisierung, EU AI Act, 5G, Urban Data & digitale Souveränität',
      estimatedMinutes: 25,
      examRelevance: 'medium',
      sourceBadges: ['VL 10 & 12', 'KI & 5G Transkripte'],
      concepts: [
        {
          id: 'egov-c-ki',
          title: 'KI im öffentlichen Dienst',
          intuition: 'KI unterstützt bei Triage, Dokumentenanalyse, Chatbots und Übersetzung – ersetzt aber keine rechtsstaatliche Verantwortung.',
          formal: 'Grenzen: § 35a VwVfG (kein Ermessen bei Vollautomation), Transparenz, Nachvollziehbarkeit, Datenschutz (DSGVO) und EU AI Act (Risikoklassen).',
          example: 'KI-gestützte Vorklassifizierung von Bürgeranfragen im Servicecenter.',
          examTrap: 'KI darf in der Verwaltung keine intransparenten Ermessensentscheidungen („Black Box“) treffen.'
        },
        {
          id: 'egov-c-smartcity',
          title: 'Smart City & Industrial 5G',
          intuition: 'Vernetzte Kommune nutzt Sensorik, 5G-Konnektivität und offene Datenplattformen (Urban Data) für Mobilität, Energie und Verwaltung.',
          formal: '5G bietet hohe Bandbreite, geringe Latenz und hohe Gerätedichte für Echtzeit-Steuerung (z. B. Verkehrsfluss, Umweltmonitoring).',
          example: 'Intelligente Straßenbeleuchtung und smarte Parkraumbewirtschaftung.',
          examTrap: 'Smart City ist mehr als Technik – sie braucht Governance, Datenschutz und Bürgerakzeptanz.'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-08',
          title: 'KI-Einsatz rechtlich prüfen',
          problem: 'Darf eine KI selbstständig über einen Härtefallantrag (Ermessensentscheidung) entscheiden?',
          steps: [
            { label: '1. Rechtsgrundlage', content: '§ 35a VwVfG schließt vollautomatisierte Verwaltungsakte bei Ermessen aus.' },
            { label: '2. Ergebnis', content: 'Nein, ein Mensch muss die Entscheidung treffen (Human-in-the-Loop).' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-08',
          prompt: 'Warum braucht Smart City neben 5G auch offene Datenplattformen?',
          rubric: ['Datensilos vermeiden', 'Interoperabilität zwischen Mobilität, Energie und Verwaltung'],
          modelAnswer: '5G liefert nur die schnelle Übertragung; erst offene Urban-Data-Plattformen verhindern Datensilos und machen Daten für verschiedene kommunale Bereiche nutzbar.'
        }
      ],
      practiceFilterTags: ['eGov MONITOR 2025 & Praxis'],
      linkedExerciseIds: ['egov-191', 'egov-192', 'egov-193', 'egov-200']
    },
    {
      id: 'egov-ch-09',
      order: 9,
      title: 'Empirie: D21 eGovernment MONITOR 2025 & Praxis',
      subtitle: 'Staatsvertrauen, Nutzungslücke, eID, Digital Only & Phineo-Wirkungstreppe',
      estimatedMinutes: 30,
      examRelevance: 'high',
      sourceBadges: ['VL 11 · D21 MONITOR 2025'],
      concepts: [
        {
          id: 'egov-c-d21',
          title: 'D21 eGovernment MONITOR 2025 (D21 & TUM)',
          intuition: 'Jährliche Benchmark-Studie (CAWI, April/Mai 2025, DE n = 8.058, AT/CH je 1.000; Schirmherr BMDS, Partner FITKO).',
          formal: 'Staatsvertrauen DE: 33 % (CH 60 %). Erwartungen erfüllt: 15 %. Hebel: „Staat macht Leben leichter“ → 81 % Vertrauen! Nutzungslücke DE: 33 %. bund.de: 12 %. eID: 42 % bereit / 25 % genutzt (AT ID Austria: 65 %). Digital Only: 68 % offen. Cybersicherheit: 25 % Schutzvertrauen.',
          example: 'Steuererklärung hat geringe Nutzungslücke (15 %), Wohnsitzummeldung hohe (58 %).',
          examTrap: 'Phineo-Wirkungstreppe: Stufen 1–3 sind nur Output; erst ab Stufe 4 beginnt echte Wirkung (Outcome/Impact)!'
        }
      ],
      workedExamples: [
        {
          id: 'egov-we-09',
          title: 'Wirkungstreppe anwenden',
          problem: 'Eine Behörde zählt 10.000 Klicks auf ihr neues Portal. Ist das schon „Wirkung“ nach Phineo?',
          steps: [
            { label: '1. Einordnung', content: 'Klickzahlen/Nutzung sind Output (Stufen 1–3).' },
            { label: '2. Ergebnis', content: 'Nein, echte Wirkung beginnt erst ab Stufe 4 (z. B. Zeitersparnis/Veränderung beim Bürger).' }
          ]
        }
      ],
      feynmanChecks: [
        {
          id: 'egov-fc-09',
          prompt: 'Welcher Faktor hat laut D21 MONITOR 2025 den größten Hebel auf das Staatsvertrauen?',
          rubric: ['Staat macht das Leben leichter', '81 % Vertrauen'],
          modelAnswer: 'Wenn Bürger erleben, dass der Staat ihnen das Leben leichter macht, steigt das Staatsvertrauen auf 81 % (Easton-Feedback).'
        }
      ],
      practiceFilterTags: ['eGov MONITOR 2025 & Praxis'],
      linkedExerciseIds: ['egov-175', 'egov-176', 'egov-177', 'egov-180', 'egov-185']
    }
  ],
  cheatsheetBlocks: [
    { id: 'egov-cs-01', category: 'Prüfung', title: 'Testat-Fakten (03.02.2027)', content: '50 Single-Choice-Fragen · 60 Min. · je 2 Pkt. (max. 100) · bestanden ab 50 Pkt. · keine Hilfsmittel.', priority: 1 },
    { id: 'egov-cs-02', category: 'Verfassung', title: 'Art. 20 GG & Art. 79 Abs. 3 GG', content: '5 Prinzipien: Rechtsstaat, Bundesstaat, Republik, Sozialstaat, Demokratie. Ewigkeitsgarantie schützt Art. 1 & Art. 20 GG.', priority: 2 },
    { id: 'egov-cs-03', category: 'Föderalismus', title: 'Art. 28 Abs. 2 & Art. 91c GG', content: 'Kommunen = Teil der Länder (70 % der Leistungen). Konnexität („Wer bestellt, zahlt“) erklärt Soll-Regeln im EGovG NRW.', priority: 3 },
    { id: 'egov-cs-04', category: 'Recht 1', title: 'VwVfG & EGovG', content: '§ 3a VwVfG (QES, eID, beBPo; De-Mail endete 31.08.2024). § 35a VwVfG (nur ohne Ermessen). XRechnung ≠ PDF!', priority: 4 },
    { id: 'egov-cs-05', category: 'Recht 2', title: 'OZG 2.0, NOOTS & eIDAS 2.0', content: 'OZG 2.0 (24.07.2024): Recht auf dig. Verwaltung nur für Bund! NOOTS = Datendrehscheibe ohne Vorratsspeicher. EUDI-Wallet: PID + (Q)EAA.', priority: 5 },
    { id: 'egov-cs-06', category: 'Prozesse', title: 'BPMN 2.0 & E-Akte', content: 'Sequenzfluss nur im Pool, Nachrichtenfluss nur zwischen Pools! Piesold: 6 Schritte (ohne Evaluation 5). GoBD: Unveränderbarkeit.', priority: 6 },
    { id: 'egov-cs-07', category: 'Empirie', title: 'D21 MONITOR 2025', content: 'Vertrauen DE 33 % (Hebel: Leben leichter → 81 %). Nutzungslücke 33 %. eID 25 % genutzt. Phineo: Wirkung erst ab Stufe 4.', priority: 7 }
  ],
  specialTools: {
    'comparison-matrix': {
      title: 'E-Government Vergleichsmatrix',
      matrices: [
        {
          id: 'mat-ozg',
          title: 'OZG 1.0 (2017) vs. OZG 2.0 (2024)',
          columns: ['Kriterium', 'OZG 1.0 (2017)', 'OZG 2.0 (24.07.2024)'],
          rows: [
            ['Zielumfang', '575 Leistungen in 14 Themenfeldern bis 31.12.2022', '16 Fokusleistungen + BundID + OZSV (ab 01.10.2025)'],
            ['Governance', 'Stark dezentral / EfA ohne harte Durchgriffsrechte', 'Behutsame Zentralisierung auf den Bund'],
            ['Rechtsanspruch', 'Kein einklagbares Recht auf digitale Verwaltung', 'Recht auf digitale Verwaltung (NUR für Bundesleistungen!)']
          ]
        },
        {
          id: 'mat-epart',
          title: 'Informelle vs. Formelle E-Partizipation (Beteiligung.NRW)',
          columns: ['Kriterium', 'Informell (z. B. Stadtpark)', 'Formell (z. B. Wohngebiet/Bauleitplanung)'],
          rows: [
            ['Rechtsbindung', 'Freiwillig, keine gesetzliche Pflicht', 'Gesetzlich vorgeschrieben (z. B. BauGB / TÖB)'],
            ['Fristen & Nachweis', 'Flexibel, Fokus auf Usability & Datensparsamkeit', 'Harte Fristen, Eingangsbestätigung, E-Akte/DMS'],
            ['Abwägung', 'Ergebnisoffene Sammlung von Ideen', 'Revisionsfähige Abwägung jeder Stellungnahme']
          ]
        }
      ]
    },
    'process-flow': {
      title: 'Prozess- & Architektur-Flows',
      flows: [
        {
          id: 'flow-noots',
          title: 'Once-Only-Abruf über NOOTS (Datendrehscheibe)',
          steps: [
            '1. Bürger beantragt Leistung (z. B. Elterngeld) mit BundID / EUDI-Wallet (PID).',
            '2. Fachbehörde fragt über NOOTS-Datendrehscheibe Nachweis an.',
            '3. NOOTS findet zuständiges Register (DVDV) und prüft ID über IDA (Steuer-ID).',
            '4. Register liefert Nachweis direkt an Fachbehörde (kein Vorratsspeicher in NOOTS).',
            '5. Protokollierung im Datenschutzcockpit für den Bürger.'
          ]
        },
        {
          id: 'flow-piesold',
          title: 'Einführung der E-Akte (Piesold 2020 – 6 Schritte)',
          steps: [
            '1. Ausgangsanalyse & Zieldefinition',
            '2. Organisations- & Prozessanalyse (Aktenplan)',
            '3. Konzeption & Ausschreibung (DMS / GoBD)',
            '4. Pilotierung & Schulung',
            '5. Produktivbetrieb / Rollout',
            '6. Evaluation & kontinuierliche Verbesserung'
          ]
        }
      ]
    },
    'egov-testat-sim': {
      title: 'E-Testat-Simulator (Original-Modus 03.02.2027)',
      config: {
        durationMinutes: 60,
        questionCount: 50,
        pointsPerQuestion: 2,
        passPoints: 50,
        noAids: true,
        examDate: '2027-02-03',
        rooms: 'PC Pool 2 - 4 (02 01 520/530/535)',
        openQuestionsCount: 3
      },
      questionBank: [
        { id: 'sim-01', topic: 'Testat', q: 'Wie viele Single-Choice-Fragen umfasst das E-Testat in Modul 9014?', options: ['30 Fragen', '40 Fragen', '50 Fragen', '60 Fragen'], correct: 2 },
        { id: 'sim-02', topic: 'Testat', q: 'Ab wie vielen Punkten ist das E-Testat bestanden?', options: ['40 Punkte', '50 Punkte', '60 Punkte', '66 Punkte'], correct: 1 },
        { id: 'sim-03', topic: 'Grundlagen', q: 'Wie hoch ist der Informatik-Anteil im Studium der Verwaltungsinformatik laut Vorlesung ungefähr?', options: ['ca. 30 %', 'ca. 50 %', 'ca. 70 %', 'ca. 90 %'], correct: 2 },
        { id: 'sim-04', topic: 'Grundlagen', q: 'Welche drei Disziplinen bilden die Schnittmenge der Verwaltungsinformatik nach Wimmer (2019)?', options: ['Informatik, Verwaltungswissenschaft, BWL/Management', 'Informatik, Psychologie, Geschichte', 'Recht, Soziologie, VWL', 'Mathematik, Physik, Politik'], correct: 0 },
        { id: 'sim-05', topic: 'Grundlagen', q: 'Welcher Quadrant gehört NICHT zum Zwiebelmodell der Verwaltungsdigitalisierung (Heuermann et al. 2018)?', options: ['Prozessinnovation', 'Serviceinnovation', 'Managementinnovation', 'Wahlrechtsinnovation'], correct: 3 },
        { id: 'sim-06', topic: 'Grundlagen', q: 'Welche Staatsgewalten umfasst E-Government nach Lucke/Reinermann (2002)?', options: ['Nur Exekutive', 'Legislative, Exekutive, Judikative & öffentliche Unternehmen', 'Nur Kommunen', 'Nur Bundesministerien'], correct: 1 },
        { id: 'sim-07', topic: 'Verfassung', q: 'Welches Prinzip gehört NICHT zu den 5 Verfassungsprinzipien des Art. 20 GG?', options: ['Rechtsstaat', 'Bundesstaat', 'Republik', 'Digitalstaat'], correct: 3 },
        { id: 'sim-08', topic: 'Verfassung', q: 'Was schützt die Ewigkeitsgarantie (Art. 79 Abs. 3 GG)?', options: ['Alle 146 Artikel des GG', 'Art. 1 und Art. 20 GG', 'Nur die Grundrechte', 'Nur die Gemeindeordnung'], correct: 1 },
        { id: 'sim-09', topic: 'Verfassung', q: 'Was beschreibt das PAS-Modell nach David Easton (1965)?', options: ['IT-Netzwerkarchitektur', 'Inputs (Demands/Support) → System → Outputs → Feedback', 'Aktenplan-Hierarchie', 'BPMN-Gateways'], correct: 1 },
        { id: 'sim-10', topic: 'Föderalismus', q: 'Wie viel Prozent der Verwaltungsleistungen werden in Deutschland von Kommunen erbracht?', options: ['ca. 20 %', 'ca. 40 %', 'ca. 70 %', 'ca. 95 %'], correct: 2 },
        { id: 'sim-11', topic: 'Föderalismus', q: 'Welche Aussage zur staatsrechtlichen Stellung der Kommunen ist richtig?', options: ['Sie sind eine eigenständige 3. Staatsebene', 'Sie sind Teil der Länder', 'Sie unterstehen direkt dem Bund', 'Sie haben Verfassungsrang durch die GO NRW'], correct: 1 },
        { id: 'sim-12', topic: 'Föderalismus', q: 'Was besagt das Konnexitätsprinzip?', options: ['Wer bestellt, zahlt', 'Bund bricht Landesrecht', 'Jede Behörde braucht eine E-Akte', 'Daten müssen zentral gespeichert werden'], correct: 0 },
        { id: 'sim-13', topic: 'Föderalismus', q: 'Welcher Artikel des Grundgesetzes regelt die föderale IT-Kooperation und den Portalverbund?', options: ['Art. 20 GG', 'Art. 28 GG', 'Art. 79 GG', 'Art. 91c GG'], correct: 3 },
        { id: 'sim-14', topic: 'Recht 1', q: 'Wann darf ein Verwaltungsakt nach § 35a VwVfG vollständig automatisiert erlassen werden?', options: ['Immer', 'Nie', 'Wenn Rechtsvorschrift es zulässt und kein Ermessen/Beurteilungsspielraum besteht', 'Nur bei Kommunen'], correct: 2 },
        { id: 'sim-15', topic: 'Recht 1', q: 'Wann wurde De-Mail offiziell eingestellt?', options: ['31.12.2022', '31.08.2024', '01.01.2025', '01.02.2026'], correct: 1 },
        { id: 'sim-16', topic: 'Recht 1', q: 'Was ersetzt die gesetzliche Schriftform nach § 3a Abs. 2/3 VwVfG NICHT?', options: ['Qualifizierte elektronische Signatur (QES)', 'Formular mit eID', 'beA/beBPo/eBO', 'Unsigniertes PDF per normaler E-Mail'], correct: 3 },
        { id: 'sim-17', topic: 'Recht 1', q: 'Welche Aussage zur XRechnung (§ 7a EGovG NRW / § 4a EGovG Bund) ist richtig?', options: ['Jedes PDF ist eine XRechnung', 'XRechnung ist ein strukturierter XML-Datensatz', 'XRechnung gilt nur für Privatpersonen', 'XRechnung wurde 2024 abgeschafft'], correct: 1 },
        { id: 'sim-18', topic: 'Recht 1', q: 'Bis wann wurde die E-Akte-Pflicht für Bundesbehörden durch die EGovG-Novelle 2024 verlängert?', options: ['2025', '2027', '2029', '2035'], correct: 2 },
        { id: 'sim-19', topic: 'Recht 1', q: 'Welches Limit gilt beim beBPo (EGVP/OSCI) pro Nachricht?', options: ['max. 10 Dateien / 5 MB', 'max. 100 Dateien / 50 MB', 'max. 1.000 Dateien / 200 MB', 'Unbegrenzt'], correct: 2 },
        { id: 'sim-20', topic: 'Recht 2', q: 'Wie viele Leistungen sollten laut OZG 1.0 bis 31.12.2022 digitalisiert werden?', options: ['100', '250', '575', '1.200'], correct: 2 },
        { id: 'sim-21', topic: 'Recht 2', q: 'Für welche Ebene gilt das „Recht auf digitale Verwaltung“ im OZG 2.0 (24.07.2024)?', options: ['Für alle Ebenen inkl. Kommunen', 'Nur für Bundesleistungen', 'Nur für NRW', 'Nur für die EU'], correct: 1 },
        { id: 'sim-22', topic: 'Recht 2', q: 'Welche Reifegradstufe im OZG-Reifegradmodell steht für „Once-Only“?', options: ['Stufe 1', 'Stufe 2', 'Stufe 3', 'Stufe 4'], correct: 3 },
        { id: 'sim-23', topic: 'Recht 2', q: 'Wofür steht EfA im OZG-Kontext?', options: ['Elektronische Fachakte', 'Einer für Alle', 'Einheitliche Föderale Architektur', 'Erstantrag für Alle'], correct: 1 },
        { id: 'sim-24', topic: 'Recht 2', q: 'Wie viele stimmberechtigte Mitglieder hat der IT-Planungsrat?', options: ['16 (nur Länder)', '17 (Bund + 16 Länder)', '23 (inkl. Kommunen)', '50'], correct: 1 },
        { id: 'sim-25', topic: 'Recht 2', q: 'Welcher Identifikator wird bei der Registermodernisierung (RegMoG 2021) über IDA genutzt?', options: ['Personalausweisnummer', 'Steuer-ID', 'Sozialversicherungsnummer', 'Matrikelnummer'], correct: 1 },
        { id: 'sim-26', topic: 'Recht 2', q: 'Welche Eigenschaft trifft auf NOOTS (Staatsvertrag 01.02.2026) zu?', options: ['Zentraler Vorratsspeicher für alle Bürgerdaten', 'Datendrehscheibe ohne Vorratsspeicherung', 'Reines E-Mail-System', 'Nur für Kommunen in NRW'], correct: 1 },
        { id: 'sim-27', topic: 'Recht 2', q: 'Was speichert die EUDI-Wallet (eIDAS 2.0) in Stage 1?', options: ['PID (Personenidentifizierungsdaten)', 'Nur Zeugnisse', 'Nur Steuerdaten', 'Nur Passwörter'], correct: 0 },
        { id: 'sim-28', topic: 'Prozesse', q: 'Welche Prozessart gehört NICHT zur klassischen Prozesslandkarte?', options: ['Steuerungsprozesse', 'Kernprozesse', 'Unterstützungsprozesse', 'Zufallsprozesse'], correct: 3 },
        { id: 'sim-29', topic: 'Prozesse', q: 'Welcher Workflow-Typ ist in der Regel NICHT standardisiert modellierbar?', options: ['Allgemeiner Workflow', 'Fallbezogener Workflow', 'Ad-hoc-Workflow', 'Genehmigungsworkflow'], correct: 2 },
        { id: 'sim-30', topic: 'Prozesse', q: 'Welches Element gehört NICHT zu den „Vier Musketieren“ der Prozessziele?', options: ['Qualität', 'Zeit', 'Kosten', 'Bürokratie'], correct: 3 },
        { id: 'sim-31', topic: 'Prozesse', q: 'Wie wird ein End-Ereignis in BPMN 2.0 dargestellt?', options: ['Kreis mit dünnem Rand', 'Kreis mit doppeltem Rand', 'Kreis mit dickem Rand', 'Raute'], correct: 2 },
        { id: 'sim-32', topic: 'Prozesse', q: 'Welches BPMN-Gateway steht für ein exklusives Entweder-Oder?', options: ['AND (+)', 'OR (O)', 'XOR (X)', 'Event-Based'], correct: 2 },
        { id: 'sim-33', topic: 'Prozesse', q: 'Welche Fluss-Regel gilt in BPMN 2.0?', options: ['Sequenzfluss nur im Pool, Nachrichtenfluss nur zwischen Pools', 'Sequenzfluss nur zwischen Pools', 'Nachrichtenfluss nur innerhalb eines Pools', 'Beide beliebig'], correct: 0 },
        { id: 'sim-34', topic: 'Prozesse', q: 'Welcher der 4 CIO-Hüte steht für die Rolle des „Dirigenten“ der Transformation?', options: ['Jack of all Trades', 'Implementer', 'Strategist', 'Transformer'], correct: 3 },
        { id: 'sim-35', topic: 'Prozesse', q: 'Wie viele Schritte umfasst das Piesold-Modell (2020) zur E-Akte-Einführung inklusive Evaluation?', options: ['4 Schritte', '5 Schritte', '6 Schritte', '8 Schritte'], correct: 2 },
        { id: 'sim-36', topic: 'Prozesse', q: 'Was fordern die GoBD für revisionssichere E-Akten/DMS?', options: ['Unveränderbarkeit & Verfahrensdokumentation', 'Nur PDF-Format', 'Löschung nach 24 Stunden', 'Speicherung auf USB-Sticks'], correct: 0 },
        { id: 'sim-37', topic: 'Empirie', q: 'Wie hoch ist das Staatsvertrauen in Deutschland laut D21 eGovernment MONITOR 2025?', options: ['15 %', '33 %', '60 %', '81 %'], correct: 1 },
        { id: 'sim-38', topic: 'Empirie', q: 'Auf welchen Wert steigt das Vertrauen laut D21 MONITOR 2025, wenn der Staat das Leben leichter macht?', options: ['33 %', '50 %', '68 %', '81 %'], correct: 3 },
        { id: 'sim-39', topic: 'Empirie', q: 'Wie hoch ist die digitale Nutzungslücke in Deutschland laut D21 MONITOR 2025?', options: ['12 %', '25 %', '33 %', '58 %'], correct: 2 },
        { id: 'sim-40', topic: 'Empirie', q: 'Wie viel Prozent der Deutschen haben die eID-Funktion laut D21 MONITOR 2025 bereits genutzt?', options: ['12 %', '25 %', '42 %', '65 %'], correct: 1 },
        { id: 'sim-41', topic: 'Empirie', q: 'Ab welcher Stufe der Phineo-Wirkungstreppe beginnt echte Wirkung (Outcome/Impact)?', options: ['Stufe 1', 'Stufe 2', 'Stufe 3', 'Stufe 4'], correct: 3 },
        { id: 'sim-42', topic: 'E-Partizipation', q: 'Welche drei Säulen verbindet Open Government?', options: ['Transparenz, Partizipation, Kooperation', 'Hardware, Software, Cloud', 'Bund, Land, Kommune', 'Steuern, Abgaben, Gebühren'], correct: 0 },
        { id: 'sim-43', topic: 'E-Partizipation', q: 'Wie heißt die zentrale Beteiligungsplattform des Landes NRW?', options: ['NRW-Forum.de', 'Beteiligung.NRW', 'Mitmachen.Bund', 'OpenNRW-Vote'], correct: 1 },
        { id: 'sim-44', topic: 'E-Partizipation', q: 'Welches Merkmal ist typisch für ein formelles Beteiligungsverfahren (z. B. Bauleitplanung)?', options: ['Keine Fristen', 'Revisionsfähige Abwägung & E-Akte/DMS', 'Nur anonyme Likes', 'Keine Eingangsbestätigung'], correct: 1 },
        { id: 'sim-45', topic: 'E-Partizipation', q: 'Was beschreibt „Digital Divide“ bei E-Partizipation?', options: ['Teilung von Datenbanken', 'Ausschluss weniger digital-affiner Bevölkerungsgruppen', 'Zwei-Faktor-Authentifizierung', 'Open-Source-Lizenzmodell'], correct: 1 },
        { id: 'sim-46', topic: 'KI & Smart City', q: 'Warum darf eine KI in der Verwaltung keine vollautomatisierte Ermessensentscheidung treffen?', options: ['Wegen § 35a VwVfG', 'Wegen zu hoher Stromkosten', 'Weil KI kein XML kann', 'Wegen des Konnexitätsprinzips'], correct: 0 },
        { id: 'sim-47', topic: 'KI & Smart City', q: 'Welcher Vorteil von 5G ist für Smart-City-Echtzeitanwendungen zentral?', options: ['Geringe Latenz & hohe Gerätedichte', 'Nur für Sprachanrufe', 'Ersetzt das Grundgesetz', 'Funktioniert ohne Antennen'], correct: 0 },
        { id: 'sim-48', topic: 'Studium', q: 'Wie viele Credit Points (CP) und Stunden Workload hat Modul 9014?', options: ['3 CP = 90 h', '5 CP = 150 h', '6 CP = 180 h', '10 CP = 300 h'], correct: 1 },
        { id: 'sim-49', topic: 'Recht 2', q: 'Welche Einrichtung unterstützt den IT-Planungsrat operativ bei föderalen Projekten?', options: ['FITKO', 'BZSt', 'BKA', 'Destatis'], correct: 0 },
        { id: 'sim-50', topic: 'Empirie', q: 'Wie viele Befragte umfasste die deutsche Stichprobe im D21 eGovernment MONITOR 2025?', options: ['n = 1.000', 'n = 2.500', 'n = 8.058', 'n = 20.000'], correct: 2 },
        { id: 'sim-51', topic: 'Prozesse', q: 'Welches Aktenplan-Element steht in der Hierarchie direkt über dem „Dokument“?', options: ['Hauptgruppe', 'Akte', 'Vorgang', 'Betreff'], correct: 2 },
        { id: 'sim-52', topic: 'Recht 1', q: 'Was regelt § 3a Abs. 1 VwVfG?', options: ['Bürger sind zum elektronischen Empfang verpflichtet', 'Behörde eröffnet Zugang; Bürger sind NICHT empfangspflichtig', 'Verbot von E-Government', 'Pflicht zur De-Mail'], correct: 1 }
      ]
    }
  }
};
