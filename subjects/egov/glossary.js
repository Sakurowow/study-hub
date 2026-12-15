/* =========================================================================
   SUBJECTS/EGOV/GLOSSARY.JS — FACHGLOSSAR EINFÜHRUNG IN E-GOVERNMENT
   30 zentrale Fachbegriffe aus VL 01–08, D21 eGovernment MONITOR 2025,
   OZG / OZG 2.0, EGovG Bund & NRW, Registermodernisierung, NOOTS & BPMN 2.0
   ========================================================================= */

const EGOV_GLOSSARY_TERMS = [
  {
    id: 'gl-egov-1',
    subjectId: 'egov',
    term: 'E-Government',
    aliases: ['Electronic Government', 'Verwaltungsdigitalisierung'],
    category: 'Grundlagen',
    short: 'Abwicklung geschäftlicher Prozesse im Zusammenhang mit Regieren und Verwalten mithilfe von Informations- und Kommunikationstechniken über elektronische Medien.',
    detail: 'E-Government ist kein rein technologisches Projekt, sondern eine interdisziplinäre Verwaltungsmodernisierung an der Schnittstelle von Recht, Politik, Organisation, Prozessmanagement und Informatik. Leitmotiv nach Peter Drucker (adaptiert): „Sie können nur das digitalisieren, was Sie auch kennen.“',
    example: 'Online-Beantragung von Wohngeld oder Wohnsitzummeldung über BundID inkl. elektronischer Vorgangsbearbeitung und digitalem Bescheid.'
  },
  {
    id: 'gl-egov-2',
    subjectId: 'egov',
    term: 'Verwaltungsakt',
    aliases: ['VA', '§ 35 VwVfG', '§ 35a VwVfG'],
    category: 'Verwaltungsrecht',
    short: 'Jede Verfügung, Entscheidung oder andere hoheitliche Maßnahme einer Behörde zur Regelung eines Einzelfalls auf dem Gebiet des öffentlichen Rechts mit unmittelbarer Außenwirkung.',
    detail: 'Legaldefinition in § 35 S. 1 VwVfG. Nach § 37 Abs. 2 VwVfG gilt Formfreiheit (schriftlich, elektronisch, mündlich); ein elektronischer VA muss auf Verlangen schriftlich bestätigt werden. § 35a VwVfG erlaubt den vollständig automatisierten Erlass eines VA, sofern weder Ermessen noch Beurteilungsspielraum besteht.',
    example: 'Steuerbescheid, Baugenehmigung, Wohngeldbescheid oder Bußgeldbescheid.'
  },
  {
    id: 'gl-egov-3',
    subjectId: 'egov',
    term: 'Föderalismus',
    aliases: ['Bundesstaatsprinzip', 'Art. 20 Abs. 1 GG', 'Vertikale Gewaltenteilung'],
    category: 'Staat & Verfassung',
    short: 'Staatsorganisationsprinzip aus Gesamtstaat (Bund) und 16 Gliedstaaten (Ländern) mit jeweils eigener Staatsgewalt.',
    detail: 'Im Gegensatz zum zentralistischen Einheitsstaat (z.B. Frankreich oder Estland) ergänzt der Föderalismus die horizontale Gewaltenteilung (Legislative, Exekutive, Judikative) um eine vertikale Gewaltenteilung. Durch Art. 79 Abs. 3 GG (Ewigkeitsgarantie) geschützt. Für die Verwaltungsdigitalisierung bedeutet er verteilte Zuständigkeiten, fehlende zentrale Durchgriffsrechte des Bundes und hohen Koordinierungsbedarf.',
    example: 'Länder führen Bundesgesetze grundsätzlich als eigene Angelegenheit aus (Art. 83 GG); für gemeinsame IT-Infrastrukturen wurde 2009 Art. 91c GG eingeführt.'
  },
  {
    id: 'gl-egov-4',
    subjectId: 'egov',
    term: 'Kommunale Selbstverwaltung',
    aliases: ['Art. 28 Abs. 2 GG', 'Gemeindeordnung', 'Kommunale Autonomie'],
    category: 'Staat & Verfassung',
    short: 'Verfassungsrechtlich garantiertes Recht der Gemeinden, alle Angelegenheiten der örtlichen Gemeinschaft im Rahmen der Gesetze in eigener Verantwortung zu regeln.',
    detail: 'Rund 70 % aller Verwaltungsleistungen in Deutschland werden auf kommunaler Ebene (~11.000 Gemeinden, 294 Landkreise) erbracht. Staatsrechtlich sind Kommunen jedoch Teil der Länder (keine 3. eigenständige Staatsebene). Die kommunale Autonomie umfasst Organisations-, Personal-, Finanz- und Planungshoheit — was in der Digitalisierung oft zu einem „Flickenteppich“ an IT-Lösungen führt.',
    example: 'Eine Stadt entscheidet eigenständig über ihre IT-Fachverfahren, den Anschluss an kommunale IT-Dienstleister (z.B. KRZN, regio iT) oder lokale Online-Dienste.'
  },
  {
    id: 'gl-egov-5',
    subjectId: 'egov',
    term: 'Subsidiaritätsprinzip',
    aliases: ['Subsidiarität'],
    category: 'Staat & Verfassung',
    short: 'Zuständigkeitsprinzip, wonach staatliche Aufgaben möglichst bürgernah auf der kleinstmöglichen, noch leistungsfähigen Ebene erfüllt werden sollen.',
    detail: 'Die jeweils übergeordnete Ebene (Land, Bund, EU) soll nur dann eingreifen, wenn die nachgeordnete Ebene (Kommune, Land, Mitgliedstaat) die Aufgabe nicht eigenständig oder effektiv lösen kann. Es steht im E-Government oft im Spannungsfeld zu Skaleneffekten zentraler Plattformen.',
    example: 'Kommunen erledigen örtliche Angelegenheiten (z.B. Meldewesen, lokale Kultur) selbst; übergreifende IT-Basisdienste wie BundID oder NOOTS übernimmt der Bund.'
  },
  {
    id: 'gl-egov-6',
    subjectId: 'egov',
    term: 'Konnexitätsprinzip',
    aliases: ['Wer bestellt, zahlt', 'Konnexität'],
    category: 'Staat & Verfassung',
    short: 'Finanzverfassungsrechtlicher Grundsatz: Wer einer anderen Ebene (insbesondere Kommunen) neue Aufgaben überträgt, muss für deren Finanzierung aufkommen.',
    detail: 'Das Konnexitätsprinzip („Wer bestellt, zahlt“) ist ein wesentlicher Grund, warum das EGovG NRW gegenüber Kommunen überwiegend unverbindliche „Soll“-Vorschriften statt harter Pflichten formuliert — verbindliche Digitalisierungspflichten würden Ausgleichszahlungen des Landes an die Kommunen auslösen.',
    example: 'Verpflichtet das Land NRW die Kommunen gesetzlich zur Einführung bestimmter IT-Systeme oder E-Akte-Standards, muss es den finanziellen Mehraufwand erstatten.'
  },
  {
    id: 'gl-egov-7',
    subjectId: 'egov',
    term: 'Gesetzmäßigkeit der Verwaltung',
    aliases: ['Vorrang des Gesetzes', 'Vorbehalt des Gesetzes', 'Rechtsstaatsprinzip'],
    category: 'Staat & Verfassung',
    short: 'Kernbestandteil des Rechtsstaatsprinzips: Das Gesetz ist zugleich Auftrag und Grenze jeden Verwaltungshandelns.',
    detail: 'Aus Art. 20 Abs. 3 GG folgen der Vorrang des Gesetzes (kein Verwaltungshandeln darf gegen geltendes Recht verstoßen) und der Vorbehalt des Gesetzes (insbesondere belastende Eingriffe bedürfen einer gesetzlichen Grundlage). Im E-Government begrenzt dies z.B. automatisierte Entscheidungen (§ 35a VwVfG) oder den Zwang zur rein digitalen Antragstellung.',
    example: 'Eine Stadt darf Papierformulare nicht eigenmächtig abschaffen, weil § 3a VwVfG keine elektronische Empfangspflicht für Bürger kennt und Grundrechte (Art. 3 GG) gewahrt bleiben müssen.'
  },
  {
    id: 'gl-egov-8',
    subjectId: 'egov',
    term: 'Art. 91c GG',
    aliases: ['Föderale IT-Kooperation', 'IT-Staatsvertrag'],
    category: 'Rechtsgrundlagen',
    short: 'Verfassungsartikel zur föderalen Zusammenarbeit von Bund und Ländern bei Planung, Errichtung und Betrieb von IT-Systemen.',
    detail: 'Eingeführt 2009 im Zuge der Föderalismusreform II (Abs. 1–4) und 2017 um Abs. 5 erweitert, der dem Bund erlaubt, den übergreifenden informationstechnischen Zugang zu Verwaltungsleistungen (OZG, Portalverbund, BundID) bundesgesetzlich zu regeln. Er bildet zudem die verfassungsrechtliche Basis für den IT-Staatsvertrag, den IT-Planungsrat und den NOOTS-Staatsvertrag.',
    example: 'Auf Grundlage von Art. 91c Abs. 5 GG wurden das Onlinezugangsgesetz (OZG) und das OZG-Änderungsgesetz (OZG 2.0) erlassen.'
  },
  {
    id: 'gl-egov-9',
    subjectId: 'egov',
    term: 'IT-Planungsrat',
    aliases: ['ITPLR'],
    category: 'Governance',
    short: 'Zentrales politisches Steuerungsgremium von Bund und Ländern für die Verwaltungsdigitalisierung und IT-Interoperabilität.',
    detail: 'Gegründet 2010 auf Basis von Art. 91c GG und dem IT-Staatsvertrag. Zusammensetzung: 17 stimmberechtigte Mitglieder (1 Bund + 16 Länder) sowie beratende Mitglieder (u.a. die 3 kommunalen Spitzenverbände, Datenschutz). Beschließt verbindliche IT-Interoperabilitäts- und Sicherheitsstandards, steuert E-Government-Projekte und wird operativ von FITKO und KoSIT unterstützt.',
    example: 'Der IT-Planungsrat beschließt XÖV-Standards wie XMeld oder XRechnung sowie föderale Architekturvorgaben für FIT-Connect und NOOTS.'
  },
  {
    id: 'gl-egov-10',
    subjectId: 'egov',
    term: 'FITKO',
    aliases: ['Föderale IT-Kooperation'],
    category: 'Governance',
    short: 'Anstalt des öffentlichen Rechts mit Sitz in Frankfurt am Main zur operativen Unterstützung des IT-Planungsrats.',
    detail: 'Die FITKO (Föderale IT-Kooperation) bündelt Ressourcen, steuert das Digitalisierungsbudget, entwickelt föderale Basisinfrastrukturen (z.B. FIT-Connect als standardisierte Zustell-Infrastruktur) und betreibt den Föderalen IT-Architektur- und Standardisierungsprozess — einschließlich der Zusammenarbeit beim NOOTS.',
    example: 'Über FIT-Connect werden Online-Anträge aus einem EfA-Dienst medienbruchfrei und verschlüsselt direkt an das Fachverfahren der zuständigen Kommune zugestellt.'
  },
  {
    id: 'gl-egov-11',
    subjectId: 'egov',
    term: 'EGovG (Bund & NRW)',
    aliases: ['E-Government-Gesetz', 'EGovG Bund', 'EGovG NRW'],
    category: 'Rechtsgrundlagen',
    short: 'Gesetze zur Förderung der elektronischen Verwaltung auf Bundesebene (2013) und in Nordrhein-Westfalen (2016).',
    detail: 'Das EGovG Bund (2013) regelt u.a. elektronischen Zugang (§ 2), E-Payment (§ 4), E-Rechnung (§ 4a), E-Akte (§ 6, Soll-Frist 2020, Novelle 2024: Ende-zu-Ende bis 2029), Verfahrensoptimierung (§ 12) und Open Data (§ 12a). Das EGovG NRW (2016) ergänzt dies für Landesbehörden und Kommunen u.a. um Serviceportal.NRW (§ 6/7), E-Rechnung (§ 7a, Pflicht seit 04/2020), E-Akte (§ 9 Abs. 3), Open.NRW (§ 16a), E-Gov-Check und Experimentierklausel.',
    example: 'Nach § 2 EGovG Bund reicht die bloße Angabe einer E-Mail-Adresse nicht aus — Behörden müssen einen Zugang inkl. technischer Rahmenbedingungen auf ihrer Homepage eröffnen.'
  },
  {
    id: 'gl-egov-12',
    subjectId: 'egov',
    term: 'QES & Schriftformersatz',
    aliases: ['Qualifizierte elektronische Signatur', '§ 3a VwVfG', 'Schriftform'],
    category: 'Rechtsgrundlagen',
    short: 'Rechtlich anerkannte elektronische Verfahren nach § 3a Abs. 2 & 3 VwVfG, die eine gesetzlich vorgeschriebene eigenhändige Unterschrift ersetzen.',
    detail: 'Nach eIDAS gibt es 3 Signaturniveaus: einfache (EES), fortgeschrittene (FES) und qualifizierte elektronische Signatur (QES, höchste Beweiskraft, Pseudonym unzulässig). Alternativ zur kaum verbreiteten QES nennt § 3a Abs. 3 VwVfG: (1) Online-Formular + eID (Online-Ausweis), (2) besondere elektronische Postfächer (beA, beBPo, eBO) und (3) behördliches qualifiziertes elektronisches Siegel. De-Mail wurde gestrichen (Ende 31.08.2024).',
    example: 'Ein Bürger authentifiziert sich im Online-Antrag per Online-Ausweis (eID) statt das Formular auszudrucken und handschriftlich zu unterschreiben.'
  },
  {
    id: 'gl-egov-13',
    subjectId: 'egov',
    term: 'eIDAS & eIDAS 2.0',
    aliases: ['eIDAS-Verordnung', 'Vertrauensdienste'],
    category: 'EU-Recht & Identitäten',
    short: 'EU-Verordnung über elektronische Identifizierung und Vertrauensdienste für elektronische Transaktionen im Binnenmarkt.',
    detail: 'Die ursprüngliche eIDAS-VO (2014/2016) vereinheitlichte elektronische Signaturen (EES, FES, QES), elektronische Siegel, Zeitstempel und grenzüberschreitende eID-Anerkennung. Die Novelle eIDAS 2.0 (2024) verpflichtet alle EU-Mitgliedstaaten, Bürgern und Unternehmen eine kostenlose, datenschutzkonforme EUDI-Wallet bereitzustellen.',
    example: 'Ein in Deutschland ausgestellter Online-Ausweis (Vertrauensniveau „hoch“) kann dank eIDAS auch für digitale Behördengänge in anderen EU-Staaten genutzt werden.'
  },
  {
    id: 'gl-egov-14',
    subjectId: 'egov',
    term: 'EUDI-Wallet',
    aliases: ['European Digital Identity Wallet', 'EU-Brieftasche', 'PID', 'QEAA'],
    category: 'EU-Recht & Identitäten',
    short: 'Staatlich bereitgestellte europäische digitale Brieftasche (Smartphone-App) zur sicheren Speicherung und Vorlage von Identitätsdaten und Nachweisen.',
    detail: 'Auf Basis von eIDAS 2.0 ermöglicht die EUDI-Wallet in Stufe 1 die elektronische Identifizierung über Person Identification Data (PID) und in Stufe 2 die Vorlage qualifizierter elektronischer Attributsbescheinigungen ((Q)EAA), wie Führerschein, Meldebescheinigung oder Studierendenausweis. Bürger geben nur benötigte Attribute frei (selektive Offenlegung).',
    example: 'Altersnachweis (über 18) oder elektronische Meldebescheinigung direkt aus der EUDI-Wallet ohne Übermittlung der vollständigen Ausweisdaten.'
  },
  {
    id: 'gl-egov-15',
    subjectId: 'egov',
    term: 'BundID & MUK',
    aliases: ['BundID', 'Mein Unternehmenskonto', 'Nutzerkonto', 'Servicekonto.NRW'],
    category: 'OZG & Infrastruktur',
    short: 'Zentrale Nutzerkonten für Bürger (BundID) und Unternehmen (Mein Unternehmenskonto auf ELSTER-Basis) im Portalverbund.',
    detail: 'Zur Überwindung der historischen Zersplitterung (Servicekonto.NRW, BayernID, authega etc.) konsolidiert OZG 2.0 die Nutzerkontenlandschaft auf BundID und MUK. BundID bietet Login via Online-Ausweis (eID, empfohlen), EU-Identität, ELSTER-Zertifikat oder Benutzername/Passwort (perspektivisch Fokus auf eID/ELSTER) inkl. digitalem Postfach. NRW wechselte als 6. Bundesland vom Servicekonto.NRW zur BundID („Zentralisierung von unten“).',
    example: 'Ein Bürger stellt über BundID mit eID-Login seinen Wohngeldantrag und empfängt den digitalen Bescheid im BundID-Postfach.'
  },
  {
    id: 'gl-egov-16',
    subjectId: 'egov',
    term: 'beBPo / EGVP / OSCI',
    aliases: ['beBPo', 'EGVP', 'OSCI', 'beA', 'eBO', 'beSt', 'MJP'],
    category: 'Rechtsgrundlagen',
    short: 'Infrastruktur des elektronischen Rechtsverkehrs (ERV) für den sicheren, schriftformersetzenden Dokumentenaustausch zwischen Behörden, Justiz und Bürgern.',
    detail: 'Das besondere elektronische Behördenpostfach (beBPo, seit 2022, §§ 55a VwGO u.a.) läuft über das Elektronische Gerichts- und Verwaltungspostfach (EGVP, seit 2004) auf Basis des OSCI-Transportstandards. Es ersetzt die QES, liefert rechtssichere Quittungen/Prüfprotokolle und erlaubt bis zu 1.000 Dateien bzw. 200 MB pro Nachricht. Schwesterpostfächer: beA (Anwälte), beN (Notare), eBO (Bürger/Organisationen), beSt (Steuerberater) und MJP (Mein Justizpostfach).',
    example: 'Eine Kommune übermittelt eine elektronische Prozessakte rechtssicher ohne separate QES über ihr beBPo an das Verwaltungsgericht.'
  },
  {
    id: 'gl-egov-17',
    subjectId: 'egov',
    term: 'XRechnung',
    aliases: ['E-Rechnung', '§ 4a EGovG', '§ 7a EGovG NRW'],
    category: 'Rechtsgrundlagen',
    short: 'Verbindlicher deutscher XML-Standard für strukturierte elektronische Rechnungen an öffentliche Auftraggeber.',
    detail: 'Nach § 4a EGovG Bund (Pflicht ab 2018/2019) und § 7a EGovG NRW (Pflicht seit April 2020 unabhängig vom Auftragswert) müssen Rechnungen an öffentliche Auftraggeber in einem strukturierten, maschinenlesbaren Format (XRechnung / EN 16931) eingereicht werden. Einfache PDF-Dateien oder eingescannte Papierrechnungen gelten rechtlich ausdrücklich NICHT als E-Rechnungen.',
    example: 'Ein IT-Lieferant sendet eine XRechnung-XML-Datei mit Leitweg-ID über das E-Rechnungsportal NRW direkt in die automatisierte Rechnungsprüfung.'
  },
  {
    id: 'gl-egov-18',
    subjectId: 'egov',
    term: 'OZG & OZG 2.0',
    aliases: ['Onlinezugangsgesetz', 'OZG-Änderungsgesetz', 'OZG-Reifegradmodell'],
    category: 'OZG & Infrastruktur',
    short: 'Bundesgesetz (2017; Novelle OZG 2.0 seit 24.07.2024) zur digitalen Bereitstellung von Verwaltungsleistungen über einen Portalverbund.',
    detail: 'Das OZG 2017 sah vor, bis zum 31.12.2022 alle 575 OZG-Leistungsbündel (14 Themenfelder) online anzubieten — ein Ziel, das deutlich verfehlt wurde („Potemkinsche Dörfer“). OZG 2.0 setzt auf „behutsame Zentralisierung auf den Bund“, BundID als zentrales Konto, 16 priorisierte Fokusleistungen, Once-Only, verbindliche Standards (OZSV seit 01.10.2025) und ein einklagbares Recht auf digitale Verwaltung (jedoch nur für Bundesleistungen).',
    example: 'Im OZG-Reifegradmodell (Stufen 0–4) markiert Stufe 3 eine vollständig digitale Abwicklung inkl. Nachweisen & Bescheid, Stufe 4 den automatischen Registerabruf (Once-Only).'
  },
  {
    id: 'gl-egov-19',
    subjectId: 'egov',
    term: 'EfA (Einer für Alle)',
    aliases: ['Einer für Alle', 'EfA-Prinzip', 'Umsetzendes Land', 'Anschließendes Land'],
    category: 'OZG & Infrastruktur',
    short: 'Föderales Umsetzungsprinzip im OZG: Ein Bundesland entwickelt und betreibt einen Online-Dienst zentral, alle anderen Länder und Kommunen nutzen ihn mit.',
    detail: 'Statt 16-facher oder 11.000-facher Parallelentwicklung entwickelt das Umsetzende Land (UL) mit einem Landes-IT-Dienstleister einen zentralen Dienst, an den sich Anschließende Länder (AL) mit eigenem Branding anschließen („Mitnutzung“). In der Praxis bremsten komplexe Finanzierungs-, Betriebs-, Vergabe- und Schnittstellenfragen („letzte Meile“) die flächendeckende EfA-Nachnutzung.',
    example: 'Ein von NRW oder Hamburg entwickelter EfA-Dienst (z.B. elektronische Wohnsitzanmeldung) wird bundesweit von hunderten Kommunen nachgenutzt.'
  },
  {
    id: 'gl-egov-20',
    subjectId: 'egov',
    term: 'Once-Only-Prinzip',
    aliases: ['Once-Only', 'Einmaligkeitsprinzip', 'OZG-Stufe 4'],
    category: 'Register & NOOTS',
    short: 'Grundsatz, dass Bürger und Unternehmen Daten und Nachweise gegenüber der öffentlichen Verwaltung nur einmal angeben müssen.',
    detail: 'Benötigt eine Behörde bereits bei einer anderen staatlichen Stelle vorliegende Nachweise (z.B. Geburtsurkunde, Meldedaten, Einkommensnachweis), ruft sie diese — nach Zustimmung der Betroffenen — direkt elektronisch aus dem zuständigen Register ab. Das Once-Only-Prinzip entspricht Stufe 4 im OZG-Reifegradmodell und wird im D21 MONITOR 2025 von 55 % der Bürger als Top-Hebel genannt.',
    example: 'Bei der Beantragung von Elterngeld werden Geburts- und Einkommensdaten mit Einwilligung automatisch aus Standesamts- und Steuerregister abgerufen.'
  },
  {
    id: 'gl-egov-21',
    subjectId: 'egov',
    term: 'Registermodernisierung (RegMoG)',
    aliases: ['Registermodernisierungsgesetz', 'RegMoG', 'Top-19-Register'],
    category: 'Register & NOOTS',
    short: 'Umfassende Modernisierung und Vernetzung deutscher Verwaltungsregister als rechtliche und technische Grundlage für das Once-Only-Prinzip.',
    detail: 'Durch das Registermodernisierungsgesetz (RegMoG, 2021) sollen hunderte verteilte, oft historisch gewachsene Register (u.a. Top-19-Personenregister wie Melderegister, Personenstandsregister, Fahrerlaubnisregister sowie das Unternehmensbasisdatenregister nach UBRegG) standardisiert und über ein einheitliches Ordnungsmerkmal (Steuer-ID bzw. W-IdNr.) sicher miteinander verknüpft werden.',
    example: 'Verknüpfung von Melderegister, Standesamtsregister und Finanzverwaltung, damit Nachweise nicht mehr in Papierform von Amt zu Amt getragen werden müssen.'
  },
  {
    id: 'gl-egov-22',
    subjectId: 'egov',
    term: 'Steuer-ID & IDA / Datenschutzcockpit',
    aliases: ['Steuer-ID', 'Identifikationsnummer', 'IDA', 'Datenschutzcockpit'],
    category: 'Register & NOOTS',
    short: 'Architektur der deutschen Registermodernisierung: Steuer-ID als eindeutiges Ordnungsmerkmal, BVA-Proxy IDA und Transparenz über das Datenschutzcockpit.',
    detail: 'Um Verwechslungen auszuschließen und zugleich eine zentrale „Super-Datenbank“ zu vermeiden, dient die beim BZSt geführte Steuer-ID als bereichsübergreifendes Ordnungsmerkmal. Das Bundesverwaltungsamt (BVA) betreibt den Identitätsdatenabruf (IDA) als Proxyregister ohne eigenen Datenbestand. Bürger können im Datenschutzcockpit jederzeit transparent einsehen, welche Behörde wann welche Daten abgerufen hat.',
    example: 'Eine Bürgerin prüft im Datenschutzcockpit, welche Behörde im Zuge ihres BAföG-Antrags über IDA Daten beim Melde- und Finanzamt angefordert hat.'
  },
  {
    id: 'gl-egov-23',
    subjectId: 'egov',
    term: 'NOOTS',
    aliases: ['Nationales Once-Only-Technical-System', 'NOOTS-Staatsvertrag', 'EU-OOTS'],
    category: 'Register & NOOTS',
    short: 'Nationale technische Vermittlungs- und Transportinfrastruktur (Datendrehscheibe) für den automatisierten Nachweisabruf zwischen Registern und Online-Diensten.',
    detail: 'Auf Basis von Art. 91c GG und dem NOOTS-Staatsvertrag (in Kraft 01.02.2026) übernimmt der Bund den operativen Betrieb und die zentralen Kosten, gesteuert über IT-Planungsrat und FITKO. NOOTS speichert ausdrücklich KEINE Vorratsdaten, sondern erfüllt 4 Funktionen: zuständiges Register finden (DVDV), Person identifizieren, Nachweise sicher transportieren und Rechtmäßigkeit prüfen. Zugleich ist es nationales Gateway zum europäischen EU-OOTS (SDG-VO) und Teil des souveränen Deutschland-Stacks (D-Stack).',
    example: 'Statt dem „Laufzettel-Prinzip“ (Bürger als Datenbote) leitet NOOTS nach aktiver Freigabe den Nachweis verschlüsselt vom zuständigen Register direkt an den Online-Antrag.'
  },
  {
    id: 'gl-egov-24',
    subjectId: 'egov',
    term: 'XÖV & KoSIT',
    aliases: ['XÖV', 'KoSIT', 'XML in der öffentlichen Verwaltung', 'XMeld'],
    category: 'Standards & Interoperabilität',
    short: 'Standardisierungsrahmen (XML in der öffentlichen Verwaltung) und zuständige Koordinierungsstelle für IT-Standards (KoSIT) im Auftrag des IT-Planungsrats.',
    detail: 'XÖV definiert einheitliche Datenformate und Schnittstellen, damit Fachverfahren verschiedener Hersteller, Kommunen und Bundesländer Daten medienbruchfrei austauschen können. Die KoSIT (angesiedelt beim Land Bremen) koordiniert Entwicklung, Pflege und Qualitätssicherung dieser Standards.',
    example: 'XMeld (Meldewesen), XPersonenstand (Standesämter), XBau (Bauwesen), XJustiz (Justiz) und XRechnung (Rechnungswesen).'
  },
  {
    id: 'gl-egov-25',
    subjectId: 'egov',
    term: 'BPMN 2.0',
    aliases: ['Business Process Model and Notation', 'Swimlane', 'Gateway', 'eEPK'],
    category: 'Prozessmanagement',
    short: 'Internationaler grafischer Standard (OMG) zur Modellierung und ausführbaren Beschreibung von Geschäftsprozessen und Workflows.',
    detail: 'BPMN 2.0 hat ältere Notationen wie die ereignisgesteuerte Prozesskette (eEPK) als Standard in Verwaltung und IT abgelöst. Kernelemente: Ereignisse (Start dünn, Zwischen doppelt, Ende dick), Aktivitäten (abgerundete Rechtecke), Gateways (Rauten: XOR exklusiv, AND parallel, OR inklusiv, Ereignis-basiert), Flüsse (Sequenzfluss durchgezogen im Pool; Nachrichtenfluss gestrichelt zwischen Pools), Swimlanes (Pools & Lanes) sowie Datenobjekte/-speicher.',
    example: 'Modellierung eines Bauantrags mit einem Pool „Bürger“ (Black-Box), einem Pool „Bauamt“ mit Lanes (Eingang, Sachbearbeitung, Leitung) und einem XOR-Gateway „Unterlagen vollständig?“.'
  },
  {
    id: 'gl-egov-26',
    subjectId: 'egov',
    term: 'Geschäftsprozess vs. Workflow',
    aliases: ['Geschäftsprozess', 'Workflow', 'Ad-hoc-Workflow', 'Prozesslandkarte'],
    category: 'Prozessmanagement',
    short: 'Abgrenzung nach Gadatsch: Ein Geschäftsprozess beantwortet fachlich-strategisch „Wer macht was?“, ein Workflow technisch-operativ „Wie wird es automatisiert ausgeführt?“.',
    detail: 'Geschäftsprozesse unterteilen sich in der Prozesslandkarte in Steuerungsprozesse (SP), Kernprozesse (KP) und Unterstützungsprozesse (UP). Workflows sind die modell- oder algorithmengesteuerte, zumindest teilautomatisierte Verfeinerung und werden in 3 Kategorien eingeteilt: allgemeiner Workflow (strukturiert/repetitiv, z.B. Reisekosten), fallbezogener Workflow (flexibel modifizierbar) und Ad-hoc-Workflow (unvorhersehbar/nicht modellierbar, z.B. Krisen).',
    example: 'Der Geschäftsprozess „Reisekostenabrechnung“ beschreibt fachliche Prüfschritte; der zugehörige allgemeine Workflow steuert automatisch Genehmigungsschleifen und Buchung im System.'
  },
  {
    id: 'gl-egov-27',
    subjectId: 'egov',
    term: 'E-Akte & DMS',
    aliases: ['E-Akte', 'Dokumentenmanagementsystem', 'Inputmanagement', 'E-Umlaufmappe'],
    category: 'Prozessmanagement & E-Akte',
    short: 'Elektronische Abbildung der behördlichen Schriftgutverwaltung (E-Akte) auf Basis eines Dokumentenmanagementsystems (DMS).',
    detail: 'Ein DMS umfasst nach Riggert (2019) 6 Bausteine: Erfassung, Verwaltung, Speicherung, Ausgabe, Archivierung und Löschung (analog zum 6-phasigen Dokumenten-Lebenszyklus). Im 7-stufigen Inputmanagement werden Eingänge digitalisiert (ersetzendes Scannen), qualitätsgeprüft, klassifiziert, extrahiert, verteilt und archiviert. Die E-Akte allein optimiert noch keinen Prozess — sie muss mit Prozessmanagement verbunden werden (6 Schritte nach Piesold 2020 inkl. Evaluation).',
    example: 'Die E-Umlaufmappe des Landes NRW ersetzt den physischen Aktenwagen und ermöglicht gleichzeitigen, ortsunabhängigen Zugriff auf Vorgänge.'
  },
  {
    id: 'gl-egov-28',
    subjectId: 'egov',
    term: 'Aktenplan',
    aliases: ['Geschäftszeichen', 'Schriftgutverwaltung', 'ISO 15489'],
    category: 'Prozessmanagement & E-Akte',
    short: 'Verbindliche, mehrstufige sachliche Ordnungsstruktur für alle Akten, Vorgänge und Dokumente einer Behörde.',
    detail: 'Hierarchie: Hauptgruppe (z.B. 02) → Gruppe (020) → Untergruppe (0202) → Betreffseinheit (020210) → Akte (020210/1) → Vorgang (020210/1#1) → Dokument (020210/1#1-2011#1). Zusammen mit der Organisationseinheit (z.B. 22) entsteht das eindeutige Geschäftszeichen. Eine reine Volltextsuche („Googeln“) ersetzt weder den verbindlichen Aktenplan noch gepflegte Metadaten.',
    example: 'Geschäftszeichen 22-020210/1#1 ordnet einen Vorgang eindeutig der Organisationseinheit 22 und der entsprechenden Betreffseinheit im Aktenplan zu.'
  },
  {
    id: 'gl-egov-29',
    subjectId: 'egov',
    term: 'GoBD & Revisionssicherheit',
    aliases: ['GoBD', 'Revisionssicherheit', 'Unveränderbarkeit', 'Verfahrensdokumentation'],
    category: 'Prozessmanagement & E-Akte',
    short: 'Rechtliche und organisatorische Anforderungen an die ordnungsmäßige, unveränderbare und jederzeit nachprüfbare elektronische Aufbewahrung von Unterlagen.',
    detail: 'Die GoBD fordern Nachvollziehbarkeit und Nachprüfbarkeit, Wahrheit, Klarheit, fortlaufende Aufzeichnung, Vollständigkeit, Richtigkeit, Ordnung sowie Unveränderbarkeit. Revisionssicherheit ist keine reine Software-Eigenschaft, sondern umfasst das gesamte Verfahren: Verfahrensdokumentation, ordnungsgemäße Nutzung, sicherer Ablauf, sicherer Betrieb und Organisation.',
    example: 'Beim ersetzenden Scannen dürfen Papieroriginale erst vernichtet werden, wenn eine revisionssichere Verfahrensdokumentation und Unveränderbarkeit der Scans gewährleistet sind.'
  },
  {
    id: 'gl-egov-30',
    subjectId: 'egov',
    term: 'Digitale Nutzungslücke & Digital Only',
    aliases: ['Digitale Nutzungslücke', 'Digital Only', 'Digital First', 'D21 eGovernment MONITOR'],
    category: 'Empirie & Praxis',
    short: 'Schlüsselkennzahlen des D21 eGovernment MONITOR 2025 zur tatsächlichen Inanspruchnahme und Akzeptanz digitaler Verwaltungsangebote.',
    detail: 'Die digitale Nutzungslücke misst den Anteil der Bürger mit Verwaltungsbedarf, die ihr Anliegen komplett offline erledigen: 2025 liegt sie in Deutschland bei 33 % (Österreich 21 %, Schweiz 18 %; Wohnsitzummeldung 58 % vs. Einkommensteuer 15 %). Bei „Digital Only“ (Verwaltungsleistungen künftig ausschließlich digital) zeigen sich 68 % in Deutschland offen (34 % selbstverständlich, 34 % mit Bedenken; nur 9 % klare Ablehnung). Leitbild bleibt dennoch „Digital für alle“ statt „Digital um jeden Preis“.',
    example: 'Während 85 % die Einkommensteuer online erledigen, bleibt bei der Wohnsitzummeldung trotz digitalem Bedarf eine Nutzungslücke von 58 %.'
  },
  {
    id: 'gl-egov-31',
    subjectId: 'egov',
    term: 'E-Partizipation',
    aliases: ['Elektronische Bürgerbeteiligung', 'Digital Participation'],
    category: 'E-Partizipation & Open Gov',
    short: 'Elektronisch unterstützte Beteiligung von Bürgerinnen und Bürgern an politischen und planerischen Entscheidungsprozessen.',
    detail: 'E-Partizipation ergänzt klassische Präsenzformate (z.B. Bürgerversammlungen) um zeit- und ortsunabhängige Online-Dialoge, Umfragen oder formelle Stellungnahmen. Zentrale Herausforderungen sind Digital Divide, Manipulationsschutz (Bots/Mehrfachteilnahme), Barrierefreiheit und die Vermeidung von Scheinpartizipation.',
    example: 'Bürgerinnen und Bürger geben über ein Online-Portal Ideen zur Neugestaltung eines Stadtparks ab oder reichen Stellungnahmen zu einem Bebauungsplan ein.'
  },
  {
    id: 'gl-egov-32',
    subjectId: 'egov',
    term: 'Open Government',
    aliases: ['Offenes Regierungs- und Verwaltungshandeln'],
    category: 'E-Partizipation & Open Gov',
    short: 'Leitbild einer offenen, transparenten, partizipativen und kooperativen öffentlichen Verwaltung.',
    detail: 'Open Government ruht auf drei Säulen: Transparenz (u.a. Open Data, nachvollziehbares Verwaltungshandeln), Partizipation (E-Partizipation, Bürgerbeteiligung) und Kooperation (Zusammenarbeit zwischen Verwaltung, Zivilgesellschaft, Wissenschaft und Wirtschaft).',
    example: 'Eine Kommune veröffentlicht Haushaltsdaten auf Open.NRW und bindet Bürger über Beteiligung.NRW frühzeitig in Planungsprozesse ein.'
  },
  {
    id: 'gl-egov-33',
    subjectId: 'egov',
    term: 'Beteiligung.NRW',
    aliases: ['Beteiligungsportal NRW'],
    category: 'E-Partizipation & Open Gov',
    short: 'Zentrales Landesportal Nordrhein-Westfalens für formelle und informelle digitale Bürgerbeteiligungsverfahren.',
    detail: 'Beteiligung.NRW stellt Kommunen und Landesbehörden in NRW eine einheitliche, datenschutzkonforme Plattform bereit, um sowohl informelle Dialoge und Online-Umfragen als auch gesetzlich geregelte formelle Verfahren (z.B. Bauleitplanung) digital durchzuführen.',
    example: 'Eine NRW-Kommune nutzt Beteiligung.NRW sowohl für eine informelle Umfrage zum Stadtpark als auch für die formelle Auslegung eines neuen Wohngebiets.'
  },
  {
    id: 'gl-egov-34',
    subjectId: 'egov',
    term: 'Formelle vs. Informelle Bürgerbeteiligung',
    aliases: ['Formelle Beteiligung', 'Informelle Beteiligung', 'TÖB'],
    category: 'E-Partizipation & Open Gov',
    short: 'Unterscheidung zwischen gesetzlich vorgeschriebenen Verfahren mit festen Fristen (formell) und freiwilligen Dialogformaten (informell).',
    detail: 'Informelle Beteiligung (z.B. Bürgerdialog, Online-Umfrage) ist freiwillig und flexibel gestaltbar; Fokus liegt auf Usability, Barrierefreiheit und Reichweite. Formelle Beteiligung (z.B. Bauleitplanung inkl. Trägern öffentlicher Belange / TÖB) unterliegt strengen gesetzlichen Vorgaben zu Fristen, Eingangsbestätigungen, E-Akte/DMS-Speicherung, Datenschutz und revisionsfähiger Abwägungsdokumentation.',
    example: 'Online-Umfrage zur Parkgestaltung (informell) vs. digitale Stellungnahmen von Bürgern und TÖB zum Bebauungsplan eines neuen Wohngebiets (formell).'
  }
];

if (typeof GLOSSARY_TERMS !== 'undefined') {
  GLOSSARY_TERMS.push(...EGOV_GLOSSARY_TERMS);
}
