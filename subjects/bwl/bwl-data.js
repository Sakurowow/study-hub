// Betriebswirtschaftslehre — Komplette Lern- & Prüfungsdaten (Study Hub v10)
const BWL_CARDS = [
  {
    id: 'bwl-card-1',
    title: '1. Ökonomie & Grundlagen',
    subtitle: 'Wirtschaftsprinzipien, Güter, Faktoren & Kreislauf',
    content: `<h3>Ökonomisches Prinzip</h3>
<ul>
  <li><strong>Maximalprinzip:</strong> Gegebener Input → maximaler Output.</li>
  <li><strong>Minimalprinzip:</strong> Gegebener Output → minimaler Input.</li>
  <li><strong>Optimumprinzip:</strong> Bestmögliches Verhältnis von Output zu Input.</li>
</ul>
<h3>Kennzahlen</h3>
<ul>
  <li><strong>Produktivität:</strong> Outputmenge / Inputmenge</li>
  <li><strong>Wirtschaftlichkeit:</strong> Ertrag (€) / Aufwand (€) &gt; 1</li>
  <li><strong>Rentabilität:</strong> (Gewinn / eingesetztes Kapital) × 100 %</li>
</ul>
<h3>Produktionsfaktoren (Gutenberg)</h3>
<p>Elementarfaktoren (ausführende Arbeit, Betriebsmittel, Werkstoffe) + Dispositiver Faktor (Leitung, Planung, Organisation, Kontrolle).</p>`
  },
  {
    id: 'bwl-card-2',
    title: '2. Privat vs. Öffentlicher Sektor & Rechtsformen',
    subtitle: 'Daseinsvorsorge, Trägerschaft & Gesellschaftsformen',
    content: `<h3>Privatwirtschaft vs. Öffentlicher Sektor</h3>
<ul>
  <li><strong>Privatwirtschaft:</strong> Erwerbswirtschaftliches Prinzip (Gewinnmaximierung), Marktpreise.</li>
  <li><strong>Öffentlicher Sektor:</strong> Bedarfsdeckung / Daseinsvorsorge, Kostendeckungs- oder Zuschussprinzip.</li>
  <li><strong>Organisationsformen:</strong> Regiebetrieb (unselbstständig) → Eigenbetrieb (Sondervermögen) → AöR (rechtlich selbstständig) → Eigengesellschaft (GmbH/AG in öffentl. Hand) → PPP/ÖPP.</li>
</ul>
<h3>Rechtsformen</h3>
<ul>
  <li><strong>Personengesellschaften:</strong> Einzelunternehmen (e.K.), GbR, OHG (unbeschränkte Haftung), KG (Komplementär unbeschränkt, Kommanditist bis Einlage), GmbH &amp; Co. KG.</li>
  <li><strong>Kapitalgesellschaften:</strong> GmbH (25.000 €), UG (ab 1 €, 25 % Rücklage), AG (50.000 €, Vorstand/Aufsichtsrat/Hauptversammlung).</li>
</ul>`
  },
  {
    id: 'bwl-card-3',
    title: '3. Ziele, SMART, Standort & Strategie',
    subtitle: 'SMART, Nutzwertanalyse, SWOT, PESTEL, Porter, Ansoff, BCG',
    content: `<h3>SMART &amp; Zielbeziehungen</h3>
<p><strong>S</strong>pezifisch · <strong>M</strong>essbar · <strong>A</strong>kzeptiert/Erreichbar · <strong>R</strong>ealistisch/Relevant · <strong>T</strong>erminiert. Beziehungen: Komplementär, Konflikt, Indifferent.</p>
<h3>Standortanalyse</h3>
<p>Harte Faktoren (Löhne, Steuern, Grundstück, Verkehr) vs. weiche Faktoren (Image, Lebensqualität). Bewertung per <strong>Nutzwertanalyse</strong>: ∑(Gewicht × Punktzahl).</p>
<h3>Strategische Werkzeuge</h3>
<ul>
  <li><strong>SWOT:</strong> Intern (Strengths, Weaknesses) × Extern (Opportunities, Threats) → SO, WO, ST, WT.</li>
  <li><strong>PESTEL:</strong> Political, Economic, Social, Technological, Ecological, Legal.</li>
  <li><strong>Porters 5 Forces &amp; 3 Strategien:</strong> Kostenführerschaft, Differenzierung, Nische.</li>
  <li><strong>Ansoff:</strong> Marktdurchdringung, Marktentwicklung, Produktentwicklung, Diversifikation.</li>
  <li><strong>BCG-Matrix:</strong> Question Marks, Stars, Cash Cows, Poor Dogs.</li>
</ul>`
  },
  {
    id: 'bwl-card-4',
    title: '4. Produktion & Break-Even-Analyse',
    subtitle: 'Kostenfunktionen, Deckungsbeitrag & Fertigungstypen',
    content: `<h3>Kosten &amp; Break-Even</h3>
<ul>
  <li><strong>Gesamtkosten:</strong> K(x) = K<sub>f</sub> + k<sub>v</sub> · x</li>
  <li><strong>Stückdeckungsbeitrag:</strong> db = p − k<sub>v</sub></li>
  <li><strong>Break-Even-Menge:</strong> x<sub>BEP</sub> = K<sub>f</sub> / (p − k<sub>v</sub>)</li>
  <li><strong>Gewinn:</strong> G(x) = (p − k<sub>v</sub>) · x − K<sub>f</sub> = DB − K<sub>f</sub></li>
  <li><strong>Engpassplanung:</strong> Priorisierung nach relativem DB = db / Engpassminuten.</li>
</ul>
<h3>Fertigungstypen</h3>
<p>Leistungstyp: Einzel-, Serien-, Sorten-, Massenfertigung. Anordnung: Werkstattfertigung (flexibel) vs. Fließfertigung (produktiv) vs. Gruppen-/Inselfertigung.</p>`
  },
  {
    id: 'bwl-card-5',
    title: '5. Lager & Logistik',
    subtitle: 'ABC/XYZ, Andler-Formel, Meldebestand & Kennzahlen',
    content: `<h3>ABC- &amp; XYZ-Analyse</h3>
<p><strong>ABC:</strong> Wertanteil (A ~70–80 %, B ~15 %, C ~5 %). <strong>XYZ:</strong> Verbrauchsregelmäßigkeit (X konstant, Y schwankend, Z unregelmäßig). AX → Just-in-Time.</p>
<h3>Bestellmengen &amp; Lagerkennzahlen</h3>
<ul>
  <li><strong>Andler-Formel:</strong> x<sub>opt</sub> = √((2 · M · K<sub>B</sub>) / (p · (z + l)))</li>
  <li><strong>Meldebestand:</strong> (Tagesbedarf × Wiederbeschaffungszeit) + Sicherheitsbestand</li>
  <li><strong>Ø Lagerbestand:</strong> (AB + EB)/2 bzw. Sicherheitsbestand + x/2</li>
  <li><strong>Umschlagshäufigkeit:</strong> Jahresverbrauch / Ø Lagerbestand</li>
  <li><strong>Ø Lagerdauer:</strong> 360 / Umschlagshäufigkeit</li>
</ul>`
  },
  {
    id: 'bwl-card-6',
    title: '6. Rechnungswesen & Controlling',
    subtitle: 'Bilanz, GuV, KLR, Zuschlagskalkulation & BSC',
    content: `<h3>Externes ReWe (HGB)</h3>
<p><strong>Bilanz:</strong> Aktiva (Anlage- &amp; Umlaufvermögen) = Passiva (Eigen- &amp; Fremdkapital). 4 Bewegungen: Aktivtausch, Passivtausch, Bilanzverlängerung, Bilanzverkürzung. <strong>GuV:</strong> Erträge − Aufwendungen = Jahresüberschuss.</p>
<h3>Internes ReWe (KLR)</h3>
<ul>
  <li><strong>3 Stufen:</strong> Kostenarten → Kostenstellen (BAB) → Kostenträger (Kalkulation).</li>
  <li><strong>Kalkulation:</strong> MEK + MGK + FEK + FGK = Herstellkosten; + VerwGK + VertrGK = Selbstkosten.</li>
  <li><strong>Controlling:</strong> Operativ (Effizienz, Soll-Ist) vs. Strategisch (Effektivität). <strong>BSC:</strong> Finanzen, Kunden, Prozesse, Lernen/Entwicklung.</li>
</ul>`
  },
  {
    id: 'bwl-card-7',
    title: '7. Finanzierung & Investition',
    subtitle: 'Kapitalarten, Leverage, Liquidität & Investitionsrechnung',
    content: `<h3>Finanzierungsmatrix</h3>
<p>Außen/Eigen (Einlagen, Aktien), Außen/Fremd (Kredit, Anleihe, Lieferantenkredit), Innen/Eigen (Selbstfinanzierung), Innen/Fremd (Rückstellungen). Sonderformen: Factoring, Leasing, Mezzanine.</p>
<h3>Kennzahlen &amp; Regeln</h3>
<ul>
  <li><strong>Leverage-Effekt:</strong> r<sub>EK</sub> steigt bei höherer Verschuldung, solange r<sub>GK</sub> &gt; r<sub>FK</sub>.</li>
  <li><strong>Liquidität 1./2./3. Grades:</strong> Liquide Mittel / (L+F) / UV jeweils geteilt durch kurzfr. FK.</li>
  <li><strong>Goldene Bilanzregel:</strong> Anlagevermögen ≤ EK + langfr. FK.</li>
</ul>
<h3>Investitionsrechnung</h3>
<p>Statisch (Kosten-, Gewinn-, Rentabilitäts-, Amortisationsvergleich) vs. Dynamisch (Kapitalwert NPV ≥ 0, IRR, Annuität).</p>`
  },
  {
    id: 'bwl-card-8',
    title: '8. Marketing I & II',
    subtitle: 'STP, 4 Ps, Lebenszyklus, Preis- & Kommunikationspolitik',
    content: `<h3>Strategisches Marketing (STP)</h3>
<p><strong>S</strong>egmentation (geografisch, demografisch, psychografisch, verhaltensorientiert) → <strong>T</strong>argeting → <strong>P</strong>ositioning (USP).</p>
<h3>Operativer Marketing-Mix (4 Ps)</h3>
<ul>
  <li><strong>Product:</strong> Produktlebenszyklus (Einführung, Wachstum, Reife, Sättigung, Rückgang), Sortiment.</li>
  <li><strong>Price:</strong> Skimming (hoch starten) vs. Penetration (niedrig starten), Preisdifferenzierung.</li>
  <li><strong>Place:</strong> Direkter vs. indirekter Vertrieb, Omnichannel.</li>
  <li><strong>Promotion:</strong> AIDA (Attention, Interest, Desire, Action), Above- vs. Below-the-Line.</li>
</ul>`
  },
  {
    id: 'bwl-card-9',
    title: '9. Führung & Organisation',
    subtitle: 'Aufbau/Ablauf, Leitungssysteme, Führungsstile & Motivation',
    content: `<h3>Aufbauorganisation</h3>
<p>Einliniensystem (klare Verantwortung) vs. Mehrliniensystem (Fachvorgesetzte) vs. Stab-Linien-System vs. Matrixorganisation. Gliederung: funktional vs. divisional (Sparten).</p>
<h3>Führung &amp; Motivation</h3>
<ul>
  <li><strong>Lewin:</strong> Autoritär, Kooperativ, Laissez-faire.</li>
  <li><strong>Hersey/Blanchard:</strong> Situatives Führen nach Reifegrad.</li>
  <li><strong>Management by:</strong> Objectives (MbO), Exception (MbE), Delegation (MbD).</li>
  <li><strong>Herzberg:</strong> Hygienefaktoren (verhindern Unzufriedenheit) vs. Motivatoren (schaffen Zufriedenheit).</li>
</ul>`
  }
];

const BWL_EXERCISES = [
  // === SEKTION 1: ÖKONOMIE & GRUNDLAGEN (b-1 .. b-28) ===
  {
    id: 'b-1', section: '1. Ökonomie & Grundlagen', title: 'Ökonomisches Prinzip: Maximalprinzip', difficulty: 'leicht', type: 'mc',
    question: 'Ein Unternehmen hat ein festes Werbebudget von 20.000 € und möchte damit möglichst viele Neukunden gewinnen. Welches Prinzip liegt vor?',
    options: ['Maximalprinzip', 'Minimalprinzip', 'Optimumprinzip', 'Kostendeckungsprinzip'],
    correct: 0, explanation: 'Beim Maximalprinzip ist der Input (20.000 € Budget) vorgegeben und der Output (Neukunden) soll maximiert werden.',
    tags: ['Ökonomie I', 'Ökonomisches Prinzip']
  },
  {
    id: 'b-2', section: '1. Ökonomie & Grundlagen', title: 'Ökonomisches Prinzip: Minimalprinzip', difficulty: 'leicht', type: 'mc',
    question: 'Ein Paketdienst soll täglich genau 500 Pakete ausliefern und dabei möglichst wenig Kraftstoff verbrauchen. Welches Prinzip wird angewendet?',
    options: ['Minimalprinzip', 'Maximalprinzip', 'Erwerbswirtschaftliches Prinzip', 'Sustentationsprinzip'],
    correct: 0, explanation: 'Beim Minimalprinzip ist das Ziel/Output (500 Pakete) fest vorgegeben und der Input (Kraftstoff) soll minimiert werden.',
    tags: ['Ökonomie I', 'Ökonomisches Prinzip']
  },
  {
    id: 'b-3', section: '1. Ökonomie & Grundlagen', title: 'Produktivität berechnen', difficulty: 'mittel', type: 'text',
    question: 'Eine Fertigungslinie produziert in 8 Stunden 1.200 Bauteile mit 3 Mitarbeitenden (insgesamt 24 Arbeitsstunden). Berechnen Sie die Arbeitsproduktivität in Stück pro Arbeitsstunde.',
    placeholder: 'z. B. 50 Stück/Std',
    answer: '50 Stück pro Arbeitsstunde (1.200 Stück / 24 Arbeitsstunden = 50).',
    acceptedKeywords: ['50'],
    explanation: 'Arbeitsproduktivität = Outputmenge / Arbeitsstunden = 1.200 / (8 × 3) = 1.200 / 24 = 50 Stück/Std.',
    tags: ['Ökonomie I', 'Kennzahlen', 'Rechnung']
  },
  {
    id: 'b-4', section: '1. Ökonomie & Grundlagen', title: 'Wirtschaftlichkeit berechnen', difficulty: 'mittel', type: 'text',
    question: 'Ein Betrieb erzielt im Monat einen Ertrag von 180.000 € bei einem Aufwand von 150.000 €. Berechnen Sie die Wirtschaftlichkeit.',
    placeholder: 'z. B. 1,2',
    answer: '1,2 (180.000 € / 150.000 € = 1,2). Da > 1, arbeitet der Betrieb wirtschaftlich.',
    acceptedKeywords: ['1,2', '1.2'],
    explanation: 'Wirtschaftlichkeit = Ertrag / Aufwand = 180.000 / 150.000 = 1,2.',
    tags: ['Ökonomie I', 'Kennzahlen', 'Rechnung']
  },
  {
    id: 'b-5', section: '1. Ökonomie & Grundlagen', title: 'Eigenkapitalrentabilität', difficulty: 'mittel', type: 'text',
    question: 'Ein Unternehmen erwirtschaftet einen Jahresgewinn von 45.000 € bei einem Eigenkapital von 300.000 €. Wie hoch ist die Eigenkapitalrentabilität in %?',
    placeholder: 'z. B. 15 %',
    answer: '15 % ((45.000 / 300.000) × 100 % = 15 %).',
    acceptedKeywords: ['15'],
    explanation: 'EK-Rentabilität = (Gewinn / Eigenkapital) × 100 = (45.000 / 300.000) × 100 = 15 %.',
    tags: ['Ökonomie I', 'Rentabilität', 'Rechnung']
  },
  {
    id: 'b-6', section: '1. Ökonomie & Grundlagen', title: 'Bedürfnis, Bedarf, Nachfrage', difficulty: 'leicht', type: 'mc',
    question: 'Wann wird aus einem bloßen Bedürfnis ein wirtschaftlicher Bedarf?',
    options: [
      'Wenn Kaufkraft hinzukommt und sich der Wunsch auf ein konkretes Gut richtet',
      'Sobald ein Unternehmen Werbung schaltet',
      'Wenn das Gut ein freies Gut ist',
      'Erst nach Abschluss des Kaufvertrags'
    ],
    correct: 0, explanation: 'Bedarf = konkretisiertes Bedürfnis + Kaufkraft. Nachfrage = am Markt wirksam werdender Bedarf.',
    tags: ['Ökonomie I', 'Grundbegriffe']
  },
  {
    id: 'b-7', section: '1. Ökonomie & Grundlagen', title: 'Maslowsche Bedürfnispyramide', difficulty: 'leicht', type: 'mc',
    question: 'Welche Bedürfnisstufe steht an der Spitze der Maslowschen Pyramide?',
    options: ['Selbstverwirklichung', 'Sicherheitsbedürfnisse', 'Soziale Bedürfnisse', 'Wertschätzung/Anerkennung'],
    correct: 0, explanation: 'Von unten nach oben: Physiologie → Sicherheit → Soziales → Individualbedürfnisse/Anerkennung → Selbstverwirklichung.',
    tags: ['Ökonomie I', 'Maslow']
  },
  {
    id: 'b-8', section: '1. Ökonomie & Grundlagen', title: 'Freie vs. wirtschaftliche Güter', difficulty: 'leicht', type: 'mc',
    question: 'Welches der folgenden Güter ist im Regelfall ein freies Gut?',
    options: ['Atemluft im Freien', 'Trinkwasser aus dem Wasserhahn', 'Solarstrom vom Dach', 'Öffentlicher Nahverkehr'],
    correct: 0, explanation: 'Freie Güter stehen unbegrenzt zur Verfügung und haben keinen Marktpreis.',
    tags: ['Ökonomie I', 'Güterarten']
  },
  {
    id: 'b-9', section: '1. Ökonomie & Grundlagen', title: 'Substitutions- vs. Komplementärgüter', difficulty: 'leicht', type: 'mc',
    question: 'Drucker und Druckerpatronen sind ein klassisches Beispiel für:',
    options: ['Komplementärgüter', 'Substitutionsgüter', 'Freie Güter', 'Inferiore Güter'],
    correct: 0, explanation: 'Komplementärgüter ergänzen einander und werden gemeinsam nachgefragt.',
    tags: ['Ökonomie I', 'Güterarten']
  },
  {
    id: 'b-10', section: '1. Ökonomie & Grundlagen', title: 'Produktionsfaktoren nach Gutenberg', difficulty: 'mittel', type: 'mc',
    question: 'Welcher Faktor zählt bei Gutenberg zum dispositiven Faktor?',
    options: ['Geschäftsleitung, Planung und Organisation', 'Rohstoffe und Hilfsstoffe', 'Produktionsmaschinen', 'Ausführende Montagearbeit'],
    correct: 0, explanation: 'Gutenberg unterscheidet Elementarfaktoren (ausführende Arbeit, Betriebsmittel, Werkstoffe) vom dispositiven Faktor (Leitung/Planung/Organisation/Kontrolle).',
    tags: ['Ökonomie I', 'Produktionsfaktoren']
  },
  {
    id: 'b-11', section: '1. Ökonomie & Grundlagen', title: 'Opportunitätskosten', difficulty: 'mittel', type: 'text',
    question: 'Ein Student arbeitet 10 Stunden für 15 €/Std statt in dieser Zeit auf einer Baustelle 22 €/Std zu verdienen. Wie hoch sind seine Opportunitätskosten?',
    placeholder: 'Betrag in €',
    answer: '220 € (10 Stunden × 22 €/Std = entgangener Ertrag der besten Alternative).',
    acceptedKeywords: ['220'],
    explanation: 'Opportunitätskosten messen den entgangenen Nutzen der besten nicht gewählten Alternative.',
    tags: ['Ökonomie I', 'Opportunitätskosten']
  },
  {
    id: 'b-12', section: '1. Ökonomie & Grundlagen', title: 'Arbeitsteilung', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Nachteil kann durch zu starke Arbeitsteilung entstehen?',
    options: ['Monotonie und hoher Koordinationsaufwand', 'Sinkende Spezialisierung', 'Längere Einarbeitungszeit pro Handgriff', 'Wegfall von Lerneffekten'],
    correct: 0, explanation: 'Starke Arbeitsteilung steigert zwar die Produktivität, führt aber oft zu Monotonie, Entfremdung und Koordinationsbedarf.',
    tags: ['Ökonomie I', 'Arbeitsteilung']
  },
  {
    id: 'b-13', section: '1. Ökonomie & Grundlagen', title: 'Marktgleichgewicht', difficulty: 'leicht', type: 'mc',
    question: 'Was entsteht auf einem Markt, wenn der aktuelle Preis über dem Gleichgewichtspreis liegt?',
    options: ['Ein Angebotsüberhang', 'Ein Nachfrageüberhang', 'Ein Monopol', 'Eine Deflation'],
    correct: 0, explanation: 'Bei zu hohem Preis bieten Unternehmen mehr an, als Konsumenten nachfragen → Angebotsüberhang.',
    tags: ['Ökonomie II', 'Marktgleichgewicht']
  },
  {
    id: 'b-14', section: '1. Ökonomie & Grundlagen', title: 'Marktformen', difficulty: 'leicht', type: 'mc',
    question: 'Welche Marktform liegt vor, wenn wenige große Anbieter vielen Nachfragern gegenüberstehen (z. B. Mobilfunknetzbetreiber)?',
    options: ['Angebotsoligopol', 'Angebotsmonopol', 'Polypol', 'Nachfragemonopol'],
    correct: 0, explanation: 'Wenige Anbieter + viele Nachfrager = Angebotsoligopol.',
    tags: ['Ökonomie II', 'Marktformen']
  },
  {
    id: 'b-15', section: '1. Ökonomie & Grundlagen', title: 'Preiselastizität der Nachfrage', difficulty: 'mittel', type: 'text',
    question: 'Der Preis eines Produkts steigt um 10 %, die Nachfragemenge sinkt daraufhin um 25 %. Berechnen Sie die Preiselastizität und geben Sie an, ob die Nachfrage elastisch oder unelastisch ist.',
    placeholder: 'z. B. -2,5, elastisch',
    answer: 'Elastizität = -25 % / 10 % = -2,5 (|ε| > 1 → elastische Nachfrage).',
    acceptedKeywords: ['2,5', '2.5', 'elastisch'],
    explanation: 'ε = %ΔMenge / %ΔPreis = -25 / 10 = -2,5. Da |ε| > 1, reagiert die Nachfrage überproportional (elastisch).',
    tags: ['Ökonomie II', 'Elastizität', 'Rechnung']
  },
  {
    id: 'b-16', section: '1. Ökonomie & Grundlagen', title: 'Bruttoinlandsprodukt (BIP)', difficulty: 'leicht', type: 'mc',
    question: 'Welches Prinzip liegt dem Bruttoinlandsprodukt (BIP) zugrunde?',
    options: ['Inlandsprinzip (alle Leistungen innerhalb der Landesgrenzen)', 'Inländerprinzip', 'Nur Exporte minus Importe', 'Nur private Konsumausgaben'],
    correct: 0, explanation: 'Das BIP misst die wirtschaftliche Leistung innerhalb der Landesgrenzen (Inlandsprinzip).',
    tags: ['Ökonomie II', 'BIP']
  },
  {
    id: 'b-17', section: '1. Ökonomie & Grundlagen', title: 'Magisches Viereck', difficulty: 'leicht', type: 'mc',
    question: 'Welches Ziel gehört NICHT zum klassischen magischen Viereck des Stabilitätsgesetzes?',
    options: ['Vollständige Schuldenfreiheit des Staates', 'Preisniveaustabilität', 'Hoher Beschäftigungsstand', 'Außenwirtschaftliches Gleichgewicht'],
    correct: 0, explanation: 'Die 4 Ziele sind: Preisniveaustabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht und stetiges, angemessenes Wirtschaftswachstum.',
    tags: ['Ökonomie II', 'Magisches Viereck']
  },
  {
    id: 'b-18', section: '1. Ökonomie & Grundlagen', title: 'Nominales vs. reales BIP', difficulty: 'mittel', type: 'mc',
    question: 'Warum verwendet man für Wachstumsvergleiche meist das reale BIP statt des nominalen BIP?',
    options: [
      'Weil das reale BIP preisbereinigt ist und Inflationseffekte herausrechnet',
      'Weil das reale BIP auch Schwarzarbeit exakt misst',
      'Weil das nominale BIP nur Exporte enthält',
      'Weil das reale BIP immer höher ist als das nominale BIP'
    ],
    correct: 0, explanation: 'Das reale BIP bereinigt Preissteigerungen (Inflation) und zeigt das echte Mengenwachstum.',
    tags: ['Ökonomie II', 'BIP']
  },
  {
    id: 'b-19', section: '1. Ökonomie & Grundlagen', title: 'Öffentliche Güter & Trittbrettfahrer', difficulty: 'mittel', type: 'text',
    question: 'Erklären Sie die beiden Merkmale öffentlicher Güter und warum daraus das Trittbrettfahrerproblem entsteht.',
    placeholder: 'Stichworte: Nicht-Ausschließbarkeit, Nicht-Rivalität...',
    answer: 'Öffentliche Güter sind durch Nicht-Ausschließbarkeit und Nicht-Rivalität im Konsum gekennzeichnet. Da niemand von der Nutzung ausgeschlossen werden kann, zahlen Konsumenten nicht freiwillig (Trittbrettfahrerproblem).',
    acceptedKeywords: ['Ausschließbarkeit', 'Rivalität', 'Trittbrettfahrer'],
    explanation: 'Deshalb stellt der Staat öffentliche Güter (z. B. Straßenbeleuchtung, Sicherheit) über Steuern bereit.',
    tags: ['Ökonomie II', 'Öffentliche Güter']
  },
  {
    id: 'b-20', section: '1. Ökonomie & Grundlagen', title: 'Externe Effekte', difficulty: 'mittel', type: 'mc',
    question: 'Eine Fabrik leitet ungefiltert Abwässer in einen Fluss und schädigt damit Fischer flussabwärts. Wie nennt man dies ökonomisch?',
    options: ['Negativer externer Effekt', 'Positiver externer Effekt', 'Skaleneffekt', 'Substitutionswirkung'],
    correct: 0, explanation: 'Kosten werden auf unbeteiligte Dritte abgewälzt, ohne dass sie im Marktpreis der Fabrik enthalten sind.',
    tags: ['Ökonomie II', 'Marktversagen']
  },
  {
    id: 'b-21', section: '1. Ökonomie & Grundlagen', title: 'Erweiterter Wirtschaftskreislauf', difficulty: 'leicht', type: 'mc',
    question: 'Welche 5 Sektoren umfasst der erweiterte Wirtschaftskreislauf?',
    options: [
      'Haushalte, Unternehmen, Staat, Banken/Vermögensänderung, Ausland',
      'Haushalte, Unternehmen, Gewerkschaften, Medien, Ausland',
      'Nur Haushalte und Unternehmen',
      'Bund, Länder, Gemeinden, EU, Unternehmen'
    ],
    correct: 0, explanation: 'Zum einfachen Kreislauf (Haushalte + Unternehmen) kommen Staat, Banken/Kapitalmarkt und Ausland hinzu.',
    tags: ['Ökonomie II', 'Wirtschaftskreislauf']
  },
  {
    id: 'b-22', section: '1. Ökonomie & Grundlagen', title: 'Inflation', difficulty: 'leicht', type: 'mc',
    question: 'Was beschreibt Inflation?',
    options: [
      'Einen anhaltenden Anstieg des allgemeinen Preisniveaus (Kaufkraftverlust)',
      'Einen einmaligen Preisanstieg bei Benzin',
      'Einen allgemeinen Rückgang der Preise',
      'Eine Erhöhung der Zinsen durch die Zentralbank'
    ],
    correct: 0, explanation: 'Inflation ist ein dauerhafter Anstieg des Preisniveaus, wodurch die Kaufkraft des Geldes sinkt.',
    tags: ['Ökonomie II', 'Inflation']
  },
  {
    id: 'b-23', section: '1. Ökonomie & Grundlagen', title: 'Kartellverbot', difficulty: 'leicht', type: 'mc',
    question: 'Warum sind Preisabsprachen zwischen Wettbewerbern (Kartelle) in Deutschland grundsätzlich verboten?',
    options: [
      'Sie schränken den Wettbewerb ein und führen zu überhöhten Preisen für Verbraucher',
      'Sie senken die Steuereinnahmen des Staates automatisch auf null',
      'Sie sind nur bei Kapitalgesellschaften erlaubt',
      'Sie führen immer zu Deflation'
    ],
    correct: 0, explanation: 'Nach § 1 GWB sind wettbewerbsbeschränkende Vereinbarungen (Kartelle) verboten.',
    tags: ['Ökonomie II', 'Wettbewerbspolitik']
  },
  {
    id: 'b-24', section: '1. Ökonomie & Grundlagen', title: 'Konjunkturphasen', difficulty: 'leicht', type: 'mc',
    question: 'In welcher Reihenfolge verlaufen die 4 klassischen Phasen eines Konjunkturzyklus?',
    options: [
      'Aufschwung → Hochkonjunktur (Boom) → Abschwung (Rezession) → Tiefphase (Depression)',
      'Boom → Aufschwung → Depression → Rezession',
      'Rezession → Boom → Tiefphase → Aufschwung',
      'Aufschwung → Rezession → Boom → Depression'
    ],
    correct: 0, explanation: 'Der Zyklus folgt der Abfolge Aufschwung, Boom, Rezession und Depression.',
    tags: ['Ökonomie II', 'Konjunktur']
  },
  {
    id: 'b-25', section: '1. Ökonomie & Grundlagen', title: 'Stakeholder vs. Shareholder', difficulty: 'mittel', type: 'text',
    question: 'Nennen Sie den Unterschied zwischen Shareholdern und Stakeholdern und geben Sie je 2 Beispiele.',
    placeholder: 'Shareholder = ..., Stakeholder = ...',
    answer: 'Shareholder sind Anteilseigner/Eigentümer (z. B. Aktionäre, GmbH-Gesellschafter). Stakeholder sind alle Anspruchsgruppen (z. B. Mitarbeitende, Kunden, Lieferanten, Staat).',
    acceptedKeywords: ['Eigentümer', 'Anteilseigner', 'Anspruchsgruppen'],
    explanation: 'Der Stakeholder-Ansatz berücksichtigt alle vom Unternehmen betroffenen Gruppen.',
    tags: ['Ökonomie I', 'Stakeholder']
  },
  {
    id: 'b-26', section: '1. Ökonomie & Grundlagen', title: 'Betrieb vs. Unternehmen', difficulty: 'mittel', type: 'mc',
    question: 'Worin unterscheidet sich der Begriff „Betrieb“ vom Begriff „Unternehmen“?',
    options: [
      'Betrieb ist die technisch-organisatorische Einheit; Unternehmen die rechtlich-wirtschaftliche Einheit',
      'Betrieb gibt es nur im öffentlichen Sektor',
      'Unternehmen haben keine Mitarbeitenden',
      'Beide Begriffe sind juristisch exakt identisch'
    ],
    correct: 0, explanation: 'Ein Unternehmen kann mehrere räumlich getrennte Betriebe (Werke/Filialen) umfassen.',
    tags: ['Ökonomie I', 'Grundbegriffe']
  },
  {
    id: 'b-27', section: '1. Ökonomie & Grundlagen', title: 'Soziale Marktwirtschaft', difficulty: 'mittel', type: 'mc',
    question: 'Welches Element verbindet die Soziale Marktwirtschaft mit dem Sozialprinzip?',
    options: [
      'Staatliche Umverteilung, Sozialversicherung und Schutz schwächerer Marktteilnehmer',
      'Verstaatlichung aller Produktionsmittel',
      'Zentrale Planwirtschaft durch Ministerien',
      'Abschaffung von Privateigentum'
    ],
    correct: 0, explanation: 'Die Soziale Marktwirtschaft kombiniert freien Wettbewerb mit sozialem Ausgleich.',
    tags: ['Ökonomie II', 'Wirtschaftsordnung']
  },
  {
    id: 'b-28', section: '1. Ökonomie & Grundlagen', title: 'Gleichgewichtspreis bestimmen', difficulty: 'schwer', type: 'text',
    question: 'Die Nachfragefunktion lautet N(p) = 100 − 2p, die Angebotsfunktion A(p) = 20 + 2p. Berechnen Sie den Gleichgewichtspreis p* und die Gleichgewichtsmenge x*.',
    placeholder: 'p* = ..., x* = ...',
    answer: '100 − 2p = 20 + 2p → 80 = 4p → p* = 20 €. Eingesetzt: x* = 100 − 40 = 60 Stück.',
    acceptedKeywords: ['20', '60'],
    explanation: 'Im Marktgleichgewicht gilt N(p) = A(p).',
    tags: ['Ökonomie II', 'Marktgleichgewicht', 'Rechnung']
  },

  // === SEKTION 2: PRIVAT VS. ÖFFENTLICH & RECHTSFORMEN (b-29 .. b-54) ===
  {
    id: 'b-29', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Sachziel Privat vs. Öffentlich', difficulty: 'leicht', type: 'mc',
    question: 'Welches Prinzip prägt typischerweise öffentliche Betriebe der Daseinsvorsorge?',
    options: ['Bedarfsdeckungs- und Kostendeckungs-/Zuschussprinzip', 'Reine Gewinnmaximierung', 'Ausschüttung an Aktionäre', 'Verbot von Haushaltsplänen'],
    correct: 0, explanation: 'Öffentliche Betriebe verfolgen Gemeinwohl- und Bedarfsdeckungsziele statt reiner Gewinnmaximierung.',
    tags: ['Privat vs. Öffentlich', 'Daseinsvorsorge']
  },
  {
    id: 'b-30', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Regiebetrieb vs. Eigenbetrieb', difficulty: 'mittel', type: 'mc',
    question: 'Was kennzeichnet einen kommunalen Eigenbetrieb im Unterschied zum Regiebetrieb?',
    options: [
      'Er ist organisatorisch und finanzwirtschaftlich als Sondervermögen verselbstständigt, aber rechtlich unselbstständig',
      'Er hat eine eigene Rechtspersönlichkeit als GmbH',
      'Er ist vollständig im allgemeinen Haushalt ohne eigene Wirtschaftsführung',
      'Er gehört privaten Investoren'
    ],
    correct: 0, explanation: 'Regiebetrieb: voll im Haushalt. Eigenbetrieb: organisatorisch/finanziell selbstständig (Sondervermögen), rechtlich Teil der Kommune.',
    tags: ['Privat vs. Öffentlich', 'Organisationsformen']
  },
  {
    id: 'b-31', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Anstalt des öffentlichen Rechts (AöR)', difficulty: 'mittel', type: 'mc',
    question: 'Welches Merkmal trifft auf eine Anstalt des öffentlichen Rechts (AöR) zu?',
    options: [
      'Sie besitzt eine eigene Rechtspersönlichkeit auf öffentlich-rechtlicher Grundlage',
      'Sie ist eine reine Kapitalgesellschaft nach HGB',
      'Sie darf keine eigenen Verträge schließen',
      'Sie hat immer Aktionäre'
    ],
    correct: 0, explanation: 'Eine AöR ist rechtlich selbstständig (z. B. Sparkassen, Rundfunkanstalten, kommunale Entsorgungs-AöR).',
    tags: ['Privat vs. Öffentlich', 'AöR']
  },
  {
    id: 'b-32', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Formelle vs. materielle Privatisierung', difficulty: 'mittel', type: 'text',
    question: 'Erklären Sie den Unterschied zwischen formeller (Organisations-)Privatisierung und materieller Privatisierung.',
    placeholder: 'Formell = ..., Materiell = ...',
    answer: 'Formelle Privatisierung: Umwandlung in eine private Rechtsform (z. B. GmbH), Anteile bleiben zu 100 % öffentlich. Materielle Privatisierung: Verkauf von Anteilen/Aufgaben an private Investoren.',
    acceptedKeywords: ['Rechtsform', 'Eigentum', 'Verkauf'],
    explanation: 'Bei der formellen Privatisierung bleibt die öffentliche Hand Alleineigentümerin (Eigengesellschaft).',
    tags: ['Privat vs. Öffentlich', 'Privatisierung']
  },
  {
    id: 'b-33', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Public Private Partnership (PPP)', difficulty: 'leicht', type: 'mc',
    question: 'Was versteht man unter Public Private Partnership (PPP / ÖPP)?',
    options: [
      'Langfristige vertragliche Zusammenarbeit zwischen öffentlicher Hand und privaten Unternehmen zur Erfüllung öffentlicher Aufgaben',
      'Vollständiger Verkauf eines Staatsunternehmens an die Börse',
      'Verstaatlichung einer privaten Bank',
      'Kurzfristiger Werkvertrag ohne Risikoteilung'
    ],
    correct: 0, explanation: 'PPP verbindet öffentliche Verantwortung mit privatem Know-how und Kapital über den Lebenszyklus eines Projekts.',
    tags: ['Privat vs. Öffentlich', 'PPP']
  },
  {
    id: 'b-34', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Kameralistik vs. Doppik', difficulty: 'mittel', type: 'mc',
    question: 'Welchen Vorteil hat die kommunale Doppik gegenüber der klassischen Kameralistik?',
    options: [
      'Sie erfasst neben Zahlungen auch den Ressourcenverbrauch (Abschreibungen, Rückstellungen) und das Vermögen in einer Bilanz',
      'Sie verzichtet komplett auf eine Bilanz',
      'Sie kennt nur Einnahmen und Ausgaben',
      'Sie ist nur für Aktiengesellschaften zulässig'
    ],
    correct: 0, explanation: 'Die Doppik (doppelte Buchführung) macht Generationengerechtigkeit durch Erfassung von Abschreibungen sichtbar.',
    tags: ['Privat vs. Öffentlich', 'Doppik']
  },
  {
    id: 'b-35', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'New Public Management', difficulty: 'mittel', type: 'text',
    question: 'Nennen Sie 3 zentrale Elemente des New Public Management (Neues Steuerungsmodell) in der öffentlichen Verwaltung.',
    placeholder: 'z. B. Outputorientierung, Controlling...',
    answer: 'Output-/Wirkungsorientierung statt reiner Inputsteuerung, Budgetierung, Kosten- und Leistungsrechnung (KLR), Controlling, Zielvereinbarungen.',
    acceptedKeywords: ['Output', 'Budgetierung', 'Controlling', 'KLR', 'Zielvereinbarung'],
    explanation: 'NPM überträgt betriebswirtschaftliche Steuerungsprinzipien auf öffentliche Verwaltungen.',
    tags: ['Privat vs. Öffentlich', 'NPM']
  },
  {
    id: 'b-36', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Einzelunternehmen', difficulty: 'leicht', type: 'mc',
    question: 'Wie haftet ein eingetragener Kaufmann (e.K.) als Einzelunternehmer?',
    options: [
      'Unbeschränkt mit seinem gesamten Geschäfts- und Privatvermögen',
      'Nur bis 25.000 €',
      'Nur mit dem Geschäftsvermögen',
      'Gar nicht persönlich'
    ],
    correct: 0, explanation: 'Einzelunternehmer haften unbeschränkt, unmittelbar und persönlich.',
    tags: ['Rechtsformen', 'Einzelunternehmen']
  },
  {
    id: 'b-37', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'OHG vs. KG', difficulty: 'mittel', type: 'mc',
    question: 'Worin liegt der Hauptunterschied zwischen OHG und KG?',
    options: [
      'In der KG gibt es neben mindestens einem voll haftenden Komplementär auch beschränkt haftende Kommanditisten',
      'Die OHG ist eine Kapitalgesellschaft',
      'Die KG benötigt 50.000 € Grundkapital',
      'In der OHG haftet niemand persönlich'
    ],
    correct: 0, explanation: 'OHG: alle Gesellschafter haften unbeschränkt. KG: Komplementär unbeschränkt, Kommanditist nur bis zur Haftsumme.',
    tags: ['Rechtsformen', 'Personengesellschaften']
  },
  {
    id: 'b-38', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'GmbH Mindeststammkapital', difficulty: 'leicht', type: 'mc',
    question: 'Wie hoch ist das gesetzliche Mindeststammkapital einer GmbH in Deutschland?',
    options: ['25.000 €', '50.000 €', '1 €', '100.000 €'],
    correct: 0, explanation: 'Eine GmbH erfordert mindestens 25.000 € Stammkapital (§ 5 GmbHG).',
    tags: ['Rechtsformen', 'GmbH']
  },
  {
    id: 'b-39', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'UG (haftungsbeschränkt)', difficulty: 'mittel', type: 'text',
    question: 'Welche besondere gesetzliche Pflicht gilt für die Gewinnverwendung einer UG (haftungsbeschränkt)?',
    placeholder: 'Rücklage in %...',
    answer: '25 % des jährlichen Jahresüberschusses (abzüglich Verlustvortrag) müssen in eine gesetzliche Rücklage eingestellt werden, bis 25.000 € Stammkapital erreicht sind.',
    acceptedKeywords: ['25', 'Rücklage'],
    explanation: 'So soll die UG schrittweise das reguläre GmbH-Stammkapital ansparen.',
    tags: ['Rechtsformen', 'UG']
  },
  {
    id: 'b-40', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Organe der Aktiengesellschaft (AG)', difficulty: 'leicht', type: 'mc',
    question: 'Welche 3 Pflichtorgane hat eine deutsche Aktiengesellschaft (AG)?',
    options: [
      'Vorstand, Aufsichtsrat, Hauptversammlung',
      'Geschäftsführer, Beirat, Gesellschafterversammlung',
      'Vorstand, Betriebsrat, Finanzamt',
      'Komplementär, Kommanditist, Prokurist'
    ],
    correct: 0, explanation: 'Vorstand (Leitung), Aufsichtsrat (Kontrolle), Hauptversammlung (Aktionäre).',
    tags: ['Rechtsformen', 'AG']
  },
  {
    id: 'b-41', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'GmbH & Co. KG', difficulty: 'mittel', type: 'mc',
    question: 'Warum wählen viele mittelständische Unternehmen die Rechtsform GmbH & Co. KG?',
    options: [
      'Sie verbindet die Haftungsbeschränkung der GmbH mit der Flexibilität/Besteuerung einer Personengesellschaft',
      'Sie ermöglicht den direkten Börsengang',
      'Sie benötigt gar keinen Gesellschaftsvertrag',
      'Sie ist von der Gewerbesteuer komplett befreit'
    ],
    correct: 0, explanation: 'Vollhafter (Komplementär) ist eine GmbH, deren Haftung auf ihr Gesellschaftsvermögen begrenzt ist.',
    tags: ['Rechtsformen', 'GmbH & Co. KG']
  },
  {
    id: 'b-42', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Rechtsformwahl-Kriterien', difficulty: 'mittel', type: 'text',
    question: 'Nennen Sie 4 zentrale Kriterien für die Wahl der Rechtsform bei einer Unternehmensgründung.',
    placeholder: 'z. B. Haftung, Kapitalbedarf...',
    answer: 'Haftung, Kapitalbeschaffung/Mindestkapital, Leitungsbefugnis, Gewinn-/Verlustverteilung, Steuerbelastung, Publizitäts- und Prüfungspflichten.',
    acceptedKeywords: ['Haftung', 'Kapital', 'Steuer', 'Leitung'],
    explanation: 'Die optimale Rechtsform hängt immer vom individuellen Risiko-, Kapital- und Steuerprofil ab.',
    tags: ['Rechtsformen', 'Gründung']
  },
  {
    id: 'b-43', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Daseinsvorsorge Beispiele', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Bereich gehört typischerweise zur kommunalen Daseinsvorsorge?',
    options: ['Trinkwasserversorgung, Abwasserentsorgung und ÖPNV', 'Luxusuhren-Produktion', 'Aktienhandel', 'Videospielentwicklung'],
    correct: 0, explanation: 'Grundlegende Infrastruktur- und Versorgungsleistungen für die Bevölkerung.',
    tags: ['Privat vs. Öffentlich', 'Daseinsvorsorge']
  },
  {
    id: 'b-44', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Kostendeckungsprinzip vs. Zuschussprinzip', difficulty: 'mittel', type: 'mc',
    question: 'Ein städtisches Theater erwirtschaftet durch Ticketverkäufe 35 % seiner Kosten; 65 % trägt der städtische Haushalt. Welches Prinzip liegt vor?',
    options: ['Zuschussprinzip', 'Kostendeckungsprinzip', 'Erwerbswirtschaftliches Prinzip', 'Maximalprinzip'],
    correct: 0, explanation: 'Beim Zuschussprinzip werden die nicht gedeckten Kosten aus Steuermitteln bezuschusst.',
    tags: ['Privat vs. Öffentlich', 'Finanzierung']
  },
  {
    id: 'b-45', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'GbR (Gesellschaft bürgerlichen Rechts)', difficulty: 'leicht', type: 'mc',
    question: 'Wann entsteht eine GbR?',
    options: [
      'Wenn sich mindestens zwei Personen zur Verfolgung eines gemeinsamen Zwecks zusammenschließen (kein Handelsgewerbe)',
      'Erst ab 25.000 € Einlage',
      'Nur durch notarielle Beurkundung',
      'Nur bei Aktiengesellschaften'
    ],
    correct: 0, explanation: 'Die GbR (§ 705 BGB) ist die Grundform der Personengesellschaft.',
    tags: ['Rechtsformen', 'GbR']
  },
  {
    id: 'b-46', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Eigengesellschaft', difficulty: 'leicht', type: 'mc',
    question: 'Was ist eine kommunale Eigengesellschaft (z. B. Stadtwerke GmbH)?',
    options: [
      'Ein Unternehmen in privater Rechtsform, dessen Anteile zu 100 % der Kommune gehören',
      'Ein privater Konzern ohne staatliche Beteiligung',
      'Ein unselbstständiges Amt im Rathaus',
      'Eine Behörde ohne eigene Bilanz'
    ],
    correct: 0, explanation: 'Private Rechtsform (GmbH/AG), aber 100 % öffentliches Eigentum.',
    tags: ['Privat vs. Öffentlich', 'Eigengesellschaft']
  },
  {
    id: 'b-47', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'AG Grundkapital', difficulty: 'leicht', type: 'mc',
    question: 'Wie hoch ist das gesetzliche Mindestgrundkapital einer Aktiengesellschaft (AG)?',
    options: ['50.000 €', '25.000 €', '10.000 €', '100.000 €'],
    correct: 0, explanation: 'Nach § 7 AktG beträgt das Mindestgrundkapital einer AG 50.000 €.',
    tags: ['Rechtsformen', 'AG']
  },
  {
    id: 'b-48', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Besteuerung Personen- vs. Kapitalgesellschaft', difficulty: 'schwer', type: 'mc',
    question: 'Welche Ertragsteuer zahlen Kapitalgesellschaften (GmbH, AG) auf ihren Gewinn (zusätzlich zur Gewerbesteuer)?',
    options: ['Körperschaftsteuer (15 % zzgl. SolZ)', 'Einkommensteuer der Gesellschafter direkt', 'Keine Ertragsteuer', 'Umsatzsteuer auf den Gewinn'],
    correct: 0, explanation: 'Kapitalgesellschaften sind eigene Steuersubjekte und zahlen Körperschaftsteuer + Gewerbesteuer.',
    tags: ['Rechtsformen', 'Steuern']
  },
  {
    id: 'b-49', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Rekommunalisierung', difficulty: 'mittel', type: 'mc',
    question: 'Was bedeutet Rekommunalisierung?',
    options: [
      'Rückübertragung zuvor privatisierter öffentlicher Aufgaben/Betriebe in kommunale Hand',
      'Verkauf aller Stadtwerke an ausländische Investoren',
      'Abschaffung von Gemeinden',
      'Umwandlung einer GmbH in eine AG'
    ],
    correct: 0, explanation: 'Gegenteil der materiellen Privatisierung: Kommunen übernehmen z. B. Energienetze oder Abfallentsorgung wieder selbst.',
    tags: ['Privat vs. Öffentlich', 'Rekommunalisierung']
  },
  {
    id: 'b-50', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Publizitätspflicht', difficulty: 'mittel', type: 'mc',
    question: 'Warum müssen Kapitalgesellschaften ihren Jahresabschluss im Unternehmensregister/Bundesanzeiger offenlegen?',
    options: [
      'Als Ausgleich für die beschränkte Haftung zum Schutz von Gläubigern und Geschäftspartnern',
      'Nur um Werbung zu machen',
      'Weil sie keine Steuern zahlen',
      'Das gilt nur für Einzelunternehmen'
    ],
    correct: 0, explanation: 'Gläubigerschutz: Da Gesellschafter nicht privat haften, muss die wirtschaftliche Lage transparent sein.',
    tags: ['Rechtsformen', 'Publizität']
  },
  {
    id: 'b-51', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Kommanditist Haftung', difficulty: 'mittel', type: 'text',
    question: 'Ein Kommanditist hat seine vereinbarte Einlage von 30.000 € vollständig eingezahlt. Die KG geht mit 200.000 € Schulden insolvent. Wie viel muss der Kommanditist noch privat nachzahlen?',
    placeholder: 'Betrag in €',
    answer: '0 €. Sobald die Hafteinlage vollständig geleistet ist, ist die persönliche Haftung des Kommanditisten ausgeschlossen.',
    acceptedKeywords: ['0', 'nichts', 'keine'],
    explanation: 'Der Kommanditist haftet nur bis zur Höhe seiner Einlage.',
    tags: ['Rechtsformen', 'KG']
  },
  {
    id: 'b-52', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Gemischtwirtschaftliches Unternehmen', difficulty: 'mittel', type: 'mc',
    question: 'Was ist ein gemischtwirtschaftliches Unternehmen?',
    options: [
      'Ein Unternehmen, an dem sowohl öffentliche Hände als auch private Investoren beteiligt sind',
      'Ein Unternehmen, das sowohl Waren als auch Dienstleistungen verkauft',
      'Ein Betrieb mit Teilzeit- und Vollzeitkräften',
      'Eine reine Behörde'
    ],
    correct: 0, explanation: 'Öffentliche und private Anteilseigner halten gemeinsam Anteile (z. B. Flughafengesellschaften, Energieversorger).',
    tags: ['Privat vs. Öffentlich', 'Beteiligungen']
  },
  {
    id: 'b-53', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Stille Gesellschaft', difficulty: 'schwer', type: 'mc',
    question: 'Was kennzeichnet eine stille Gesellschaft nach HGB?',
    options: [
      'Ein stiller Gesellschafter beteiligt sich mit einer Einlage am Handelsgewerbe eines anderen, tritt nach außen aber nicht in Erscheinung',
      'Alle Gesellschafter müssen im Handelsregister stehen',
      'Sie ist eine Kapitalgesellschaft',
      'Sie darf keinen Gewinn erzielen'
    ],
    correct: 0, explanation: 'Innengesellschaft ohne eigenes Gesellschaftsvermögen nach außen.',
    tags: ['Rechtsformen', 'Stille Gesellschaft']
  },
  {
    id: 'b-54', section: '2. Privat vs. Öffentlich & Rechtsformen', title: 'Öffentliches Auftragswesen (Vergaberecht)', difficulty: 'mittel', type: 'mc',
    question: 'Warum unterliegen öffentliche Betriebe bei Einkäufen dem strengen Vergaberecht?',
    options: [
      'Zur Sicherung von Wettbewerb, Transparenz, Wirtschaftlichkeit und Gleichbehandlung bei Steuergeldern',
      'Um nur lokale Unternehmen zu bevorzugen',
      'Um Preise künstlich zu erhöhen',
      'Weil sie keine Verträge schließen dürfen'
    ],
    correct: 0, explanation: 'Öffentliche Aufträge müssen ab bestimmten Schwellenwerten transparent ausgeschrieben werden.',
    tags: ['Privat vs. Öffentlich', 'Vergaberecht']
  },

  // === SEKTION 3: ZIELE, SMART, STANDORT & STRATEGIE (b-55 .. b-84) ===
  {
    id: 'b-55', section: '3. Ziele, Standort & Strategie', title: 'SMART-Formel', difficulty: 'leicht', type: 'mc',
    question: 'Wofür steht das „M“ in der SMART-Regel zur Zielformulierung?',
    options: ['Messbar', 'Motiviert', 'Maximal', 'Monatlich'],
    correct: 0, explanation: 'SMART = Spezifisch, Messbar, Akzeptiert/Erreichbar, Realistisch/Relevant, Terminiert.',
    tags: ['Ziele', 'SMART']
  },
  {
    id: 'b-56', section: '3. Ziele, Standort & Strategie', title: 'SMART-Ziel formulieren (Musikschule)', difficulty: 'mittel', type: 'text',
    question: 'Formulieren Sie das vage Ziel „Unsere Musikschule soll mehr Schüler gewinnen“ nach allen 5 SMART-Kriterien um.',
    placeholder: 'Konkretes Ziel mit Zahl und Datum...',
    answer: 'Beispiel: „Die Musikschule steigert die Zahl der angemeldeten Gitarrenschüler durch eine lokale Schnupperaktion bis zum 31.12.2026 um 15 % (von 80 auf 92 Schüler).“',
    acceptedKeywords: ['%', 'bis', 'Schüler', 'Steigerung'],
    explanation: 'Ein SMARTes Ziel braucht konkreten Gegenstand (S), Kennzahl (M), Realisierbarkeit (A/R) und Enddatum (T).',
    tags: ['Ziele', 'SMART', 'Fallstudie']
  },
  {
    id: 'b-57', section: '3. Ziele, Standort & Strategie', title: 'Zielbeziehungen', difficulty: 'leicht', type: 'mc',
    question: 'Ein Unternehmen investiert in energieeffiziente Maschinen und senkt dadurch sowohl Stromkosten als auch CO₂-Ausstoß. Welche Zielbeziehung liegt vor?',
    options: ['Zielkomplementarität', 'Zielkonflikt', 'Zielindifferenz', 'Zielneutralität'],
    correct: 0, explanation: 'Beide Ziele (Kostensenkung und Umweltschutz) fördern sich gegenseitig → komplementär.',
    tags: ['Ziele', 'Zielbeziehungen']
  },
  {
    id: 'b-58', section: '3. Ziele, Standort & Strategie', title: 'Zielkonflikt Beispiel', difficulty: 'leicht', type: 'mc',
    question: 'Welche Kombination stellt typischerweise einen Zielkonflikt dar?',
    options: [
      'Kurzfristige Gewinnmaximierung vs. hohe Ausgaben für Forschung & Umweltschutz',
      'Höherer Umsatz vs. höhere Kundenzufriedenheit',
      'Bessere Qualität vs. geringere Reklamationsquote',
      'Schnellere Durchlaufzeit vs. geringere Lagerkosten'
    ],
    correct: 0, explanation: 'Hohe F&E-/Umweltinvestitionen mindern kurzfristig den Gewinn → Zielkonkurrenz.',
    tags: ['Ziele', 'Zielbeziehungen']
  },
  {
    id: 'b-59', section: '3. Ziele, Standort & Strategie', title: 'Einfluss auf den Zielbildungsprozess', difficulty: 'mittel', type: 'text',
    question: 'Nennen Sie je 2 interne und 2 externe Einflussgruppen auf den betrieblichen Zielbildungsprozess.',
    placeholder: 'Intern: ..., Extern: ...',
    answer: 'Intern: Eigentümer/Anteilseigner, Management/Geschäftsführung, Betriebsrat/Mitarbeitende. Extern: Kunden, Banken/Gläubiger, Staat/Gesetzgeber, Gewerkschaften/Verbände.',
    acceptedKeywords: ['Management', 'Betriebsrat', 'Kunden', 'Banken', 'Staat'],
    explanation: 'Unternehmensziele entstehen im Verhandlungs- und Machtprozess zwischen internen und externen Stakeholdern.',
    tags: ['Ziele', 'Zielbildung']
  },
  {
    id: 'b-60', section: '3. Ziele, Standort & Strategie', title: 'Harte vs. weiche Standortfaktoren', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Faktor zählt zu den weichen Standortfaktoren?',
    options: ['Kultur-, Freizeitangebot und Image der Stadt', 'Gewerbesteuerhebesatz', 'Grundstückspreise', 'Autobahnanbindung'],
    correct: 0, explanation: 'Weiche Faktoren sind qualitativ/subjektiv (Lebensqualität, Image, Wirtschaftsklima), harte Faktoren sind quantifizierbar.',
    tags: ['Standortanalyse', 'Standortfaktoren']
  },
  {
    id: 'b-61', section: '3. Ziele, Standort & Strategie', title: 'Nutzwertanalyse berechnen (Standort)', difficulty: 'mittel', type: 'text',
    question: 'Standort München vs. Berlin: Kriterium „Fachkräfte“ (Gewicht 40 %) erhält München 9 Pkt, Berlin 8 Pkt. „Miete“ (Gewicht 60 %) erhält München 4 Pkt, Berlin 7 Pkt. Berechnen Sie beide Nutzwerte.',
    placeholder: 'München = ..., Berlin = ...',
    answer: 'München: 0,4×9 + 0,6×4 = 3,6 + 2,4 = 6,0. Berlin: 0,4×8 + 0,6×7 = 3,2 + 4,2 = 7,4. Berlin gewinnt.',
    acceptedKeywords: ['6,0', '6.0', '7,4', '7.4', 'Berlin'],
    explanation: 'Nutzwert = ∑(Gewicht × Punktzahl).',
    tags: ['Standortanalyse', 'Nutzwertanalyse', 'Rechnung']
  },
  {
    id: 'b-62', section: '3. Ziele, Standort & Strategie', title: 'Internationale Standortanalyse (Shanghai)', difficulty: 'mittel', type: 'mc',
    question: 'Welcher Risikofaktor spielt bei einer Standortentscheidung für Shanghai eine besondere Rolle im Vergleich zu einem Inlandsstandort?',
    options: [
      'Wechselkursrisiken, Zölle, rechtliche/politische Rahmenbedingungen und kulturelle Distanz',
      'Nur die lokale Gewerbesteuer',
      'Fehlende Seehäfen',
      'Keine Unterschiede vorhanden'
    ],
    correct: 0, explanation: 'Internationale Standorte erfordern zusätzlich die Prüfung von Handelsbarrieren, Rechtssicherheit, Währung und Kultur.',
    tags: ['Standortanalyse', 'International']
  },
  {
    id: 'b-63', section: '3. Ziele, Standort & Strategie', title: 'SWOT-Analyse: Intern vs. Extern', difficulty: 'leicht', type: 'mc',
    question: 'Welche beiden Dimensionen der SWOT-Analyse beziehen sich auf das externe Unternehmensumfeld?',
    options: ['Opportunities (Chancen) und Threats (Risiken)', 'Strengths und Weaknesses', 'Strengths und Opportunities', 'Weaknesses und Threats'],
    correct: 0, explanation: 'Intern = Stärken/Schwächen (S/W), Extern = Chancen/Risiken (O/T).',
    tags: ['Strategie', 'SWOT']
  },
  {
    id: 'b-64', section: '3. Ziele, Standort & Strategie', title: 'SWOT-Normstrategien', difficulty: 'mittel', type: 'text',
    question: 'Eine Hochschule hat als Stärke „starke Praxispartner“ (S) und sieht als Chance „wachsende Nachfrage nach Dualen Studiengängen“ (O). Welche SWOT-Strategie ergibt sich?',
    placeholder: 'Strategietyp und Maßnahme...',
    answer: 'SO-Strategie (Ausbau-/Wachstumsstrategie): Bestehende Stärke nutzen, um die externe Chance aktiv zu ergreifen (z. B. neue duale Studiengänge mit Praxispartnern aufbauen).',
    acceptedKeywords: ['SO', 'Ausbau', 'Wachstum', 'Stärke'],
    explanation: 'SO kombiniert interne Stärken mit externen Chancen.',
    tags: ['Strategie', 'SWOT']
  },
  {
    id: 'b-65', section: '3. Ziele, Standort & Strategie', title: 'PESTEL-Analyse', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Faktor gehört in der PESTEL-Analyse zum Buchstaben „L“?',
    options: ['Legal (Rechtliche Rahmenbedingungen wie Gesetze, Datenschutz, Arbeitsrecht)', 'Logistik', 'Lohnniveau', 'Liquidität'],
    correct: 0, explanation: 'PESTEL = Political, Economic, Social, Technological, Ecological, Legal.',
    tags: ['Strategie', 'PESTEL']
  },
  {
    id: 'b-66', section: '3. Ziele, Standort & Strategie', title: 'PESTEL Fallbeispiel', difficulty: 'mittel', type: 'text',
    question: 'Ordnen Sie der PESTEL-Analyse zu: (a) neues Lieferkettengesetz, (b) steigende Zinsen, (c) Trend zu Homeoffice, (d) KI-Automatisierung.',
    placeholder: '(a) Legal, (b) ...',
    answer: '(a) Legal/Political, (b) Economic, (c) Social, (d) Technological.',
    acceptedKeywords: ['Legal', 'Economic', 'Social', 'Technological'],
    explanation: 'PESTEL strukturiert die Makro-Umweltanalyse systematisch.',
    tags: ['Strategie', 'PESTEL']
  },
  {
    id: 'b-67', section: '3. Ziele, Standort & Strategie', title: 'Porters Five Forces', difficulty: 'mittel', type: 'mc',
    question: 'Welche Kraft gehört NICHT zu Michael Porters Five Forces der Branchenstrukturanalyse?',
    options: [
      'Interne Mitarbeitermotivation',
      'Verhandlungsmacht der Lieferanten',
      'Bedrohung durch neue Wettbewerber',
      'Bedrohung durch Ersatzprodukte (Substitute)'
    ],
    correct: 0, explanation: 'Five Forces: Rivalität, neue Anbieter, Substitute, Lieferantenmacht, Abnehmermacht.',
    tags: ['Strategie', 'Porter']
  },
  {
    id: 'b-68', section: '3. Ziele, Standort & Strategie', title: 'Porters generische Wettbewerbsstrategien', difficulty: 'leicht', type: 'mc',
    question: 'Was versteht Porter unter „Stuck in the Middle“?',
    options: [
      'Ein Unternehmen entscheidet sich weder klar für Kostenführerschaft noch für Differenzierung und bleibt unprofitabel dazwischen',
      'Ein Unternehmen ist Marktführer im mittleren Preissegment',
      'Eine perfekte Balance aus beiden Strategien',
      'Eine Nischenstrategie'
    ],
    correct: 0, explanation: 'Ohne klaren Wettbewerbsvorteil droht „Stuck in the Middle“.',
    tags: ['Strategie', 'Porter']
  },
  {
    id: 'b-69', section: '3. Ziele, Standort & Strategie', title: 'Ansoff-Matrix', difficulty: 'leicht', type: 'mc',
    question: 'Ein Smartphone-Hersteller verkauft seine bestehenden Geräte nun erstmals in Südamerika. Welche Ansoff-Strategie ist das?',
    options: ['Marktentwicklung', 'Marktdurchdringung', 'Produktentwicklung', 'Diversifikation'],
    correct: 0, explanation: 'Bestehendes Produkt + neuer Markt = Marktentwicklung.',
    tags: ['Strategie', 'Ansoff']
  },
  {
    id: 'b-70', section: '3. Ziele, Standort & Strategie', title: 'Ansoff-Matrix: Diversifikation', difficulty: 'mittel', type: 'mc',
    question: 'Welche Wachstumsstrategie nach Ansoff birgt das höchste Risiko?',
    options: ['Diversifikation (neues Produkt auf neuem Markt)', 'Marktdurchdringung', 'Marktentwicklung', 'Produktentwicklung'],
    correct: 0, explanation: 'Bei der Diversifikation fehlen sowohl Markt- als auch Produkterfahrung.',
    tags: ['Strategie', 'Ansoff']
  },
  {
    id: 'b-71', section: '3. Ziele, Standort & Strategie', title: 'BCG-Portfolio-Matrix', difficulty: 'leicht', type: 'mc',
    question: 'Welche beiden Achsen bilden die BCG-Portfolio-Matrix?',
    options: [
      'Marktwachstum und relativer Marktanteil',
      'Umsatz und Gewinn',
      'Preis und Qualität',
      'Fixkosten und variable Kosten'
    ],
    correct: 0, explanation: 'Vertikal: Marktwachstum; Horizontal: relativer Marktanteil.',
    tags: ['Strategie', 'BCG']
  },
  {
    id: 'b-72', section: '3. Ziele, Standort & Strategie', title: 'BCG Normstrategien', difficulty: 'mittel', type: 'text',
    question: 'Welche Normstrategie empfiehlt die BCG-Matrix für „Cash Cows“ und welche für „Poor Dogs“?',
    placeholder: 'Cash Cows: ..., Poor Dogs: ...',
    answer: 'Cash Cows: Melken/Abschöpfen (Überschüsse für Stars/Question Marks nutzen). Poor Dogs: Desinvestieren/Abstoßen.',
    acceptedKeywords: ['Abschöpfen', 'Melken', 'Desinvestieren', 'Abstoßen'],
    explanation: 'Cash Cows liefern Liquidität; Poor Dogs binden Kapital ohne Wachstumsperspektive.',
    tags: ['Strategie', 'BCG']
  },
  {
    id: 'b-73', section: '3. Ziele, Standort & Strategie', title: 'Erfahrungskurveneffekt', difficulty: 'mittel', type: 'mc',
    question: 'Was besagt das Erfahrungskurvenkonzept?',
    options: [
      'Bei jeder Verdopplung der kumulierten Produktionsmenge sinken die realen Stückkosten um ca. 20–30 %',
      'Ältere Mitarbeitende arbeiten immer langsamer',
      'Steigende Mengen führen zu höheren Stückkosten',
      'Die Fixkosten steigen proportional zur Menge'
    ],
    correct: 0, explanation: 'Lerneffekte, Skaleneffekte und Prozessverbesserungen senken die Stückkosten.',
    tags: ['Strategie', 'Erfahrungskurve']
  },
  {
    id: 'b-74', section: '3. Ziele, Standort & Strategie', title: 'Make-or-Buy', difficulty: 'mittel', type: 'text',
    question: 'Nennen Sie 2 Argumente für „Make“ (Eigenfertigung) und 2 Argumente für „Buy“ (Fremdbezug).',
    placeholder: 'Make: ..., Buy: ...',
    answer: 'Make: Know-how-Schutz, Unabhängigkeit, Qualitätskontrolle. Buy: Kostenvorteile durch Spezialisierung des Lieferanten, Flexibilität, geringere Fixkosten.',
    acceptedKeywords: ['Know-how', 'Unabhängigkeit', 'Kosten', 'Flexibilität'],
    explanation: 'Make-or-Buy ist eine zentrale strategische Entscheidung der Wertschöpfungstiefe.',
    tags: ['Strategie', 'Make-or-Buy']
  },
  {
    id: 'b-75', section: '3. Ziele, Standort & Strategie', title: 'Vision vs. Mission', difficulty: 'leicht', type: 'mc',
    question: 'Was beschreibt die „Vision“ eines Unternehmens?',
    options: [
      'Ein langfristiges, inspirierendes Zukunftsbild („Wo wollen wir in 10 Jahren stehen?“)',
      'Den detaillierten Monatsabschluss',
      'Die aktuelle Preisliste',
      'Die Urlaubsregelung'
    ],
    correct: 0, explanation: 'Vision = Zukunftsbild; Mission = Unternehmenszweck heute.',
    tags: ['Strategie', 'Leitbild']
  },
  {
    id: 'b-76', section: '3. Ziele, Standort & Strategie', title: 'Ökologische & soziale Ziele', difficulty: 'leicht', type: 'mc',
    question: 'Welches Konzept verbindet ökonomische, ökologische und soziale Unternehmensziele gleichberechtigt?',
    options: ['Triple Bottom Line (Nachhaltigkeitsdreieck)', 'Shareholder-Value-Only', 'Minimalprinzip', 'Taylorismus'],
    correct: 0, explanation: 'People, Planet, Profit = Triple Bottom Line.',
    tags: ['Ziele', 'Nachhaltigkeit']
  },
  {
    id: 'b-77', section: '3. Ziele, Standort & Strategie', title: 'Agglomerationsvorteile', difficulty: 'mittel', type: 'mc',
    question: 'Warum siedeln sich viele Tech-Unternehmen im Silicon Valley oder Biotech-Firmen in Clustern an?',
    options: [
      'Wegen Agglomerationsvorteilen (Fachkräftepool, Zulieferer, Wissensaustausch)',
      'Weil dort die höchsten Mieten verlangt werden',
      'Um Wettbewerb komplett zu vermeiden',
      'Weil es dort keine Gesetze gibt'
    ],
    correct: 0, explanation: 'Räumliche Nähe erzeugt positive Cluster- und Netzwerkeffekte.',
    tags: ['Standortanalyse', 'Cluster']
  },
  {
    id: 'b-78', section: '3. Ziele, Standort & Strategie', title: 'Operative vs. strategische Planung', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Zeithorizont gilt typischerweise für strategische Unternehmensziele?',
    options: ['Langfristig (ca. 3–5+ Jahre)', 'Tagesgenau (1 Woche)', 'Nur 1 Monat', 'Maximal 1 Quartal'],
    correct: 0, explanation: 'Strategisch = langfristig (>3–5 Jahre), taktisch = mittelfristig (1–3 Jahre), operativ = kurzfristig (<1 Jahr).',
    tags: ['Ziele', 'Planung']
  },
  {
    id: 'b-79', section: '3. Ziele, Standort & Strategie', title: 'Kernkompetenz', difficulty: 'mittel', type: 'mc',
    question: 'Wodurch zeichnet sich eine Kernkompetenz nach Prahalad & Hamel aus?',
    options: [
      'Sie stiftet hohen Kundennutzen, ist schwer imitierbar und eröffnet Zugang zu mehreren Märkten',
      'Sie ist eine gesetzliche Pflichtaufgabe wie Buchhaltung',
      'Jeder Wettbewerber beherrscht sie genauso gut',
      'Sie betrifft nur die Kantinenführung'
    ],
    correct: 0, explanation: 'Kernkompetenzen sind die Basis nachhaltiger Wettbewerbsvorteile.',
    tags: ['Strategie', 'Kernkompetenz']
  },
  {
    id: 'b-80', section: '3. Ziele, Standort & Strategie', title: 'Benchmarking', difficulty: 'leicht', type: 'mc',
    question: 'Was bedeutet Benchmarking?',
    options: [
      'Systematischer Vergleich eigener Prozesse/Leistungen mit den Besten (Best-in-Class), um Verbesserungspotenziale zu erkennen',
      'Preisabsprachen mit Konkurrenten',
      'Entlassung von Mitarbeitenden',
      'Abschreibung von Maschinen'
    ],
    correct: 0, explanation: 'Benchmarking orientiert sich an Spitzenleistungen innerhalb oder außerhalb der Branche.',
    tags: ['Strategie', 'Benchmarking']
  },
  {
    id: 'b-81', section: '3. Ziele, Standort & Strategie', title: 'SWOT: WT-Strategie', difficulty: 'mittel', type: 'mc',
    question: 'Was empfiehlt eine WT-Strategie (Weaknesses + Threats) in der SWOT-Matrix?',
    options: [
      'Defensive Absicherung, Risikominimierung oder Rückzug aus gefährdeten Bereichen',
      'Aggressive Expansion mit voller Investition',
      'Ignorieren aller Risiken',
      'Preiserhöhung um 50 %'
    ],
    correct: 0, explanation: 'Wenn interne Schwächen auf externe Risiken treffen, ist Defensive/Schadensbegrenzung geboten.',
    tags: ['Strategie', 'SWOT']
  },
  {
    id: 'b-82', section: '3. Ziele, Standort & Strategie', title: 'Standortwahl: Kundenorientierung', difficulty: 'leicht', type: 'mc',
    question: 'Für welche Unternehmensart ist die unmittelbare Nähe zum Endkunden (Laufkundschaft, Sichtbarkeit) der wichtigste Standortfaktor?',
    options: ['Einzelhandel / Gastronomie', 'Bergbau', 'Schwerindustrie / Stahlwerk', 'Online-Softwareentwicklung'],
    correct: 0, explanation: 'Stationärer Handel und Gastronomie sind absatz-/kundenorientiert.',
    tags: ['Standortanalyse', 'Branchen']
  },
  {
    id: 'b-83', section: '3. Ziele, Standort & Strategie', title: 'Zielhierarchie', difficulty: 'mittel', type: 'mc',
    question: 'Wie hängen Ober-, Zwischen- und Unterziele in einer Zielhierarchie zusammen?',
    options: [
      'Unterziele dienen als Mittel zur Erreichung der übergeordneten Oberziele (Mittel-Zweck-Beziehung)',
      'Sie widersprechen sich immer',
      'Unterziele werden vor den Oberzielen ohne Bezug festgelegt',
      'Es gibt nur ein einziges Ziel'
    ],
    correct: 0, explanation: 'Mittel-Zweck-Kette: Strategische Oberziele werden in operative Bereichsziele heruntergebrochen.',
    tags: ['Ziele', 'Zielhierarchie']
  },
  {
    id: 'b-84', section: '3. Ziele, Standort & Strategie', title: 'First-Mover-Vorteil', difficulty: 'mittel', type: 'mc',
    question: 'Welchen Vorteil hat ein Pionierunternehmen (First Mover) bei einem neuen Produkt?',
    options: [
      'Frühe Markenbekanntheit, Kundenbindung und Setzen von Marktstandards',
      'Keine Entwicklungskosten',
      'Kein Marktrisiko',
      'Garantierter Schutz vor Nachahmern für immer'
    ],
    correct: 0, explanation: 'First Mover tragen zwar hohe Entwicklungskosten, können aber Standards und hohe Marktanteile sichern.',
    tags: ['Strategie', 'Wettbewerb']
  },

  // === SEKTION 4: PRODUKTION & BREAK-EVEN (b-85 .. b-112) ===
  {
    id: 'b-85', section: '4. Produktion & Break-Even', title: 'Break-Even-Point berechnen', difficulty: 'mittel', type: 'text',
    question: 'Ein Produkt hat Fixkosten von 60.000 €, variable Stückkosten von 25 € und einen Verkaufspreis von 45 €. Berechnen Sie die Break-Even-Menge x_BEP.',
    placeholder: 'Menge in Stück',
    answer: 'x_BEP = 60.000 / (45 − 25) = 60.000 / 20 = 3.000 Stück.',
    acceptedKeywords: ['3.000', '3000'],
    explanation: 'Stückdeckungsbeitrag db = 45 − 25 = 20 €. 60.000 / 20 = 3.000 Stück.',
    tags: ['Produktion', 'Break-Even', 'Rechnung']
  },
  {
    id: 'b-86', section: '4. Produktion & Break-Even', title: 'Gewinn bei gegebener Absatzmenge', difficulty: 'mittel', type: 'text',
    question: 'Bei Kf = 40.000 €, kv = 12 € und p = 20 € werden 7.000 Stück verkauft. Wie hoch ist der Gewinn?',
    placeholder: 'Gewinn in €',
    answer: 'db = 20 − 12 = 8 €. Gesamt-DB = 8 × 7.000 = 56.000 €. Gewinn = 56.000 − 40.000 = 16.000 €.',
    acceptedKeywords: ['16.000', '16000'],
    explanation: 'G(x) = (p − kv)·x − Kf = 8·7.000 − 40.000 = 16.000 €.',
    tags: ['Produktion', 'Gewinn', 'Rechnung']
  },
  {
    id: 'b-87', section: '4. Produktion & Break-Even', title: 'Fixkostendegression', difficulty: 'leicht', type: 'mc',
    question: 'Was passiert mit den fixen Stückkosten (kf = Kf / x), wenn die Produktionsmenge x steigt?',
    options: ['Sie sinken (Fixkostendegression)', 'Sie steigen proportional', 'Sie bleiben immer exakt gleich', 'Sie werden negativ'],
    correct: 0, explanation: 'Die Fixkosten verteilen sich auf eine größere Stückzahl.',
    tags: ['Produktion', 'Kostentheorie']
  },
  {
    id: 'b-88', section: '4. Produktion & Break-Even', title: 'Sprungfixe Kosten', difficulty: 'mittel', type: 'mc',
    question: 'Eine Maschine schafft maximal 1.000 Stück/Monat. Ab dem 1.001. Stück muss eine zweite Maschine gemietet werden (+2.000 €/Monat). Wie nennt man diese Kosten?',
    options: ['Sprungfixe (intervallfixe) Kosten', 'Variable Stückkosten', 'Einzelkosten', 'Kalkulatorischer Unternehmerlohn'],
    correct: 0, explanation: 'Innerhalb eines Kapazitätsintervalls fix, bei Überschreitung sprunghafter Anstieg.',
    tags: ['Produktion', 'Kostenarten']
  },
  {
    id: 'b-89', section: '4. Produktion & Break-Even', title: 'Werkstatt- vs. Fließfertigung', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Vorteil spricht für die Werkstattfertigung gegenüber der Fließfertigung?',
    options: [
      'Hohe Flexibilität bei Kundenwünschen und geringe Störanfälligkeit des Gesamtsystems',
      'Niedrigste Transportwege',
      'Keine Zwischenlagerung nötig',
      'Maximale Taktbindung'
    ],
    correct: 0, explanation: 'Werkstattfertigung ist ideal für Einzel- und Kleinserienfertigung mit hoher Variantenvielfalt.',
    tags: ['Produktion', 'Fertigungstypen']
  },
  {
    id: 'b-90', section: '4. Produktion & Break-Even', title: 'Sorten- vs. Serienfertigung', difficulty: 'mittel', type: 'mc',
    question: 'Eine Brauerei stellt auf denselben Anlagen nacheinander Pils, Weizen und Export her. Welcher Fertigungstyp liegt vor?',
    options: ['Sortenfertigung', 'Einzelfertigung', 'Baustellenfertigung', 'Massenfertigung eines Einheitsprodukts'],
    correct: 0, explanation: 'Sortenfertigung = artverwandte Erzeugnisse auf denselben Anlagen in größeren Mengen.',
    tags: ['Produktion', 'Fertigungstypen']
  },
  {
    id: 'b-91', section: '4. Produktion & Break-Even', title: 'Engpassplanung (Relativer Deckungsbeitrag)', difficulty: 'schwer', type: 'text',
    question: 'Produkt A hat db = 30 € und braucht 5 Min auf der Engpassmaschine. Produkt B hat db = 40 € und braucht 8 Min. Welches Produkt sollte zuerst gefertigt werden?',
    placeholder: 'Produkt A oder B mit Begründung...',
    answer: 'Produkt A! Relativer DB(A) = 30 / 5 = 6 €/Min. Relativer DB(B) = 40 / 8 = 5 €/Min. A nutzt den Engpass besser.',
    acceptedKeywords: ['A', '6', '5'],
    explanation: 'Bei einem Engpass entscheidet der relative Deckungsbeitrag (db / Engpasszeit), nicht der absolute db.',
    tags: ['Produktion', 'Engpass', 'Rechnung']
  },
  {
    id: 'b-92', section: '4. Produktion & Break-Even', title: 'Auslastungsgrad berechnen', difficulty: 'leicht', type: 'text',
    question: 'Die maximale Kapazität eines Werks liegt bei 5.000 Stück/Monat. Tatsächlich werden 4.250 Stück produziert. Wie hoch ist der Auslastungsgrad?',
    placeholder: 'in %',
    answer: '85 % (4.250 / 5.000 × 100 % = 85 %).',
    acceptedKeywords: ['85'],
    explanation: 'Auslastungsgrad = Ist-Leistung / Maximal-Kapazität × 100 %.',
    tags: ['Produktion', 'Kapazität', 'Rechnung']
  },
  {
    id: 'b-93', section: '4. Produktion & Break-Even', title: 'Anpassungsformen nach Gutenberg', difficulty: 'mittel', type: 'mc',
    question: 'Ein Betrieb ordnet Überstunden an, um einen kurzfristigen Nachfrageanstieg zu bewältigen. Welche Anpassungsform nach Gutenberg ist das?',
    options: ['Zeitliche Anpassung', 'Intensitätsmäßige Anpassung', 'Quantitative Anpassung', 'Qualitative Anpassung'],
    correct: 0, explanation: 'Überstunden/Kurzarbeit = zeitliche Anpassung; Maschinengeschwindigkeit = intensitätsmäßig; Maschinen zu-/abschalten = quantitativ.',
    tags: ['Produktion', 'Anpassung']
  },
  {
    id: 'b-94', section: '4. Produktion & Break-Even', title: 'Durchlaufzeit', difficulty: 'leicht', type: 'mc',
    question: 'Woraus setzt sich die Durchlaufzeit eines Auftrags in der Produktion zusammen?',
    options: [
      'Bearbeitungszeit + Rüstzeit + Transportzeit + Liege-/Wartezeit',
      'Nur aus der reinen Maschinenlaufzeit',
      'Nur aus der Lieferzeit zum Kunden',
      'Nur aus der Pausenzeit'
    ],
    correct: 0, explanation: 'Oft macht die reine Bearbeitungszeit nur einen kleinen Teil der gesamten Durchlaufzeit aus.',
    tags: ['Produktion', 'Durchlaufzeit']
  },
  {
    id: 'b-95', section: '4. Produktion & Break-Even', title: 'Lean Production / Muda', difficulty: 'leicht', type: 'mc',
    question: 'Was ist das Hauptziel von Lean Production?',
    options: [
      'Vermeidung jeder Form von Verschwendung (Muda) und Ausrichtung am Kundennutzen',
      'Maximierung der Lagerbestände',
      'Erhöhung der Durchlaufzeiten',
      'Abschaffung von Qualitätskontrollen'
    ],
    correct: 0, explanation: 'Lean Production reduziert Verschwendung (Überproduktion, Wartezeiten, unnötige Transporte, Bestände, Ausschuss).',
    tags: ['Produktion', 'Lean']
  },
  {
    id: 'b-96', section: '4. Produktion & Break-Even', title: 'Kaizen / KVP', difficulty: 'leicht', type: 'mc',
    question: 'Was bedeutet Kaizen (Kontinuierlicher Verbesserungsprozess, KVP)?',
    options: [
      'Ständige, schrittweise Verbesserung von Prozessen unter Einbeziehung aller Mitarbeitenden',
      'Einmalige Radikalumstrukturierung alle 10 Jahre',
      'Verzicht auf Mitarbeiterschulungen',
      'Erhöhung der Ausschussquote'
    ],
    correct: 0, explanation: 'Kaizen = japanisch für „Veränderung zum Besseren“.',
    tags: ['Produktion', 'Lean']
  },
  {
    id: 'b-97', section: '4. Produktion & Break-Even', title: 'Push- vs. Pull-Prinzip', difficulty: 'mittel', type: 'mc',
    question: 'Wodurch wird beim Pull-Prinzip (z. B. Kanban) die Produktion ausgelöst?',
    options: [
      'Durch einen konkreten Bedarf der nachfolgenden Stufe bzw. des Kunden',
      'Durch eine langfristige Jahresprognose am Jahresanfang',
      'Durch maximale Maschinenauslastung ohne Auftrag',
      'Durch Lieferantenrabatte'
    ],
    correct: 0, explanation: 'Pull produziert erst auf Abruf („Hol-Prinzip“), Push schiebt auf Basis von Prognosen.',
    tags: ['Produktion', 'Steuerung']
  },
  {
    id: 'b-98', section: '4. Produktion & Break-Even', title: 'Stückliste (BOM)', difficulty: 'leicht', type: 'mc',
    question: 'Wozu dient eine Stückliste (Bill of Materials) in der Produktionsplanung?',
    options: [
      'Sie listet alle benötigten Rohstoffe, Einzelteile und Baugruppen für ein Endprodukt auf',
      'Sie enthält die Gehälter der Geschäftsführung',
      'Sie dokumentiert nur die Werbeausgaben',
      'Sie ersetzt die Bilanz'
    ],
    correct: 0, explanation: 'Basis für die Materialbedarfsplanung (Sekundärbedarfsermittlung).',
    tags: ['Produktion', 'PPS']
  },
  {
    id: 'b-99', section: '4. Produktion & Break-Even', title: 'Sicherheitsmarge beim Break-Even', difficulty: 'mittel', type: 'text',
    question: 'Der geplante Absatz liegt bei 4.000 Stück, der Break-Even-Point bei 3.000 Stück. Berechnen Sie die Sicherheitsmarge in %.',
    placeholder: 'in %',
    answer: '25 % ((4.000 − 3.000) / 4.000 = 1.000 / 4.000 = 25 %).',
    acceptedKeywords: ['25'],
    explanation: 'Der Absatz darf um maximal 25 % einbrechen, bevor ein Verlust entsteht.',
    tags: ['Produktion', 'Break-Even', 'Rechnung']
  },
  {
    id: 'b-100', section: '4. Produktion & Break-Even', title: 'Mindestpreis (kurzfristige Preisuntergrenze)', difficulty: 'schwer', type: 'mc',
    question: 'Wo liegt die kurzfristige Preisuntergrenze eines Produkts bei Unterbeschäftigung?',
    options: [
      'Bei den variablen Stückkosten (k_v)',
      'Bei den gesamten Stückkosten (Vollkosten)',
      'Bei 0 €',
      'Bei den Fixkosten pro Stück'
    ],
    correct: 0, explanation: 'Solange p ≥ k_v, entsteht kein zusätzlicher Verlust durch die Produktion (jeder Euro über k_v deckt Fixkosten).',
    tags: ['Produktion', 'Preisuntergrenze']
  },
  {
    id: 'b-101', section: '4. Produktion & Break-Even', title: 'Losgröße & Rüstkosten', difficulty: 'mittel', type: 'mc',
    question: 'Welcher Zielkonflikt besteht bei der Bestimmung der optimalen Losgröße in der Fertigung?',
    options: [
      'Rüstkosten (sinken bei großen Losen) vs. Lagerkosten (steigen bei großen Losen)',
      'Lohnkosten vs. Strompreis',
      'Miete vs. Werbung',
      'Steuern vs. Abschreibungen'
    ],
    correct: 0, explanation: 'Analog zur Andler-Formel in der Beschaffung.',
    tags: ['Produktion', 'Losgröße']
  },
  {
    id: 'b-102', section: '4. Produktion & Break-Even', title: 'Gruppen-/Inselfertigung', difficulty: 'mittel', type: 'mc',
    question: 'Was kennzeichnet eine Fertigungsinsel (Gruppenfertigung)?',
    options: [
      'Teilautonome Teams fertigen komplette Teilefamilien an räumlich zusammengefassten, unterschiedlichen Maschinen',
      'Jeder Mitarbeiter macht nur einen einzigen Handgriff am Fließband',
      'Alle Bohrmaschinen stehen in Halle A, alle Fräsen in Halle B',
      'Es gibt keine Teamarbeit'
    ],
    correct: 0, explanation: 'Verbindet Flexibilität der Werkstatt- mit kurzen Wegen der Fließfertigung.',
    tags: ['Produktion', 'Fertigungstypen']
  },
  {
    id: 'b-103', section: '4. Produktion & Break-Even', title: 'Zielgewinn-Menge berechnen', difficulty: 'mittel', type: 'text',
    question: 'Kf = 50.000 €, db = 25 €/Stück. Wie viele Stück müssen verkauft werden, um einen Zielgewinn von 30.000 € zu erreichen?',
    placeholder: 'Menge in Stück',
    answer: '3.200 Stück ((50.000 + 30.000) / 25 = 80.000 / 25 = 3.200).',
    acceptedKeywords: ['3.200', '3200'],
    explanation: 'x = (Kf + Zielgewinn) / db.',
    tags: ['Produktion', 'Break-Even', 'Rechnung']
  },
  {
    id: 'b-104', section: '4. Produktion & Break-Even', title: 'Qualitätsmanagement (TQM)', difficulty: 'leicht', type: 'mc',
    question: 'Wofür steht TQM in der Produktion?',
    options: [
      'Total Quality Management (unternehmensweite Qualitätsorientierung über alle Prozesse)',
      'Technical Quantity Measurement',
      'Time Queue Management',
      'Total Quota Marketing'
    ],
    correct: 0, explanation: 'TQM bezieht alle Mitarbeitenden und Prozesse in die Qualitätssicherung ein.',
    tags: ['Produktion', 'Qualität']
  },
  {
    id: 'b-105', section: '4. Produktion & Break-Even', title: 'Variable Kosten Beispiele', difficulty: 'leicht', type: 'mc',
    question: 'Welche Kostenart gehört typischerweise zu den variablen Kosten?',
    options: ['Fertigungsmaterial (Rohstoffe pro Stück)', 'Hallenmiete', 'Gehalt des Geschäftsführers', 'Grundsteuer'],
    correct: 0, explanation: 'Rohstoffverbrauch steigt und fällt direkt mit der Produktionsmenge.',
    tags: ['Produktion', 'Kostenarten']
  },
  {
    id: 'b-106', section: '4. Produktion & Break-Even', title: 'Fixkosten Beispiele', difficulty: 'leicht', type: 'mc',
    question: 'Welche Kostenart zählt zu den Fixkosten?',
    options: ['Lineare Abschreibung auf ein Fabrikgebäude', 'Stücklohn/Akkordlohn', 'Verpackungsmaterial pro Stück', 'Bezugskosten pro geliefertem Teil'],
    correct: 0, explanation: 'Gebäudeabschreibungen fallen unabhängig von der Ausbringungsmenge an.',
    tags: ['Produktion', 'Kostenarten']
  },
  {
    id: 'b-107', section: '4. Produktion & Break-Even', title: 'Deckungsbeitrag II (mehrstufig)', difficulty: 'schwer', type: 'mc',
    question: 'Was wird in der mehrstufigen Deckungsbeitragsrechnung vom DB I eines Produkts abgezogen, um zum DB II zu gelangen?',
    options: ['Die erzeugnisfixen Kosten (Produktfixkosten)', 'Die Unternehmensfixkosten', 'Die variablen Stückkosten', 'Die Umsatzsteuer'],
    correct: 0, explanation: 'DB I − Erzeugnisfixkosten = DB II.',
    tags: ['Produktion', 'Deckungsbeitrag']
  },
  {
    id: 'b-108', section: '4. Produktion & Break-Even', title: 'Industrie 4.0', difficulty: 'leicht', type: 'mc',
    question: 'Was kennzeichnet Industrie 4.0 in der modernen Produktion?',
    options: [
      'Vernetzung von Maschinen, Produkten und Systemen über IoT, Cyber-Physische Systeme und Datenanalyse',
      'Rückkehr zur reinen Handarbeit',
      'Erfindung der Dampfmaschine',
      'Verbot von Automatisierung'
    ],
    correct: 0, explanation: '4. industrielle Revolution: digitale Vernetzung und intelligente Fabriken (Smart Factory).',
    tags: ['Produktion', 'Digitalisierung']
  },
  {
    id: 'b-109', section: '4. Produktion & Break-Even', title: 'Einzelfertigung Beispiel', difficulty: 'leicht', type: 'mc',
    question: 'Welches Produkt wird typischerweise in Einzelfertigung hergestellt?',
    options: ['Ein maßgeschneidertes Kreuzfahrtschiff oder Spezialkraftwerk', 'Schrauben M8', 'Tageszeitungen', 'Standard-Smartphones'],
    correct: 0, explanation: 'Einmalige oder stark kundenindividuelle Großprojekte.',
    tags: ['Produktion', 'Fertigungstypen']
  },
  {
    id: 'b-110', section: '4. Produktion & Break-Even', title: 'Massenfertigung Beispiel', difficulty: 'leicht', type: 'mc',
    question: 'Welches Produkt ist ein typisches Beispiel für Massenfertigung?',
    options: ['Elektrischer Strom oder Standard-Zement', 'Maßanzug', 'Individualsoftware für eine Bank', 'Kreuzfahrtschiff'],
    correct: 0, explanation: 'Einheitliches Gut in sehr großen Mengen über lange Zeiträume.',
    tags: ['Produktion', 'Fertigungstypen']
  },
  {
    id: 'b-111', section: '4. Produktion & Break-Even', title: 'Umsatz am Break-Even-Point', difficulty: 'mittel', type: 'text',
    question: 'x_BEP beträgt 2.500 Stück, der Verkaufspreis p = 40 €. Wie hoch ist der Break-Even-Umsatz?',
    placeholder: 'Umsatz in €',
    answer: '100.000 € (2.500 Stück × 40 € = 100.000 €).',
    acceptedKeywords: ['100.000', '100000'],
    explanation: 'Break-Even-Umsatz = x_BEP × p.',
    tags: ['Produktion', 'Break-Even', 'Rechnung']
  },
  {
    id: 'b-112', section: '4. Produktion & Break-Even', title: 'Make-or-Buy Break-Even', difficulty: 'schwer', type: 'text',
    question: 'Eigenfertigung kostet 50.000 € Fixkosten + 10 € variabel/Stück. Fremdbezug kostet 20 €/Stück ohne Fixkosten. Ab welcher Menge ist Eigenfertigung günstiger?',
    placeholder: 'Menge in Stück',
    answer: '50.000 + 10x = 20x → 10x = 50.000 → x = 5.000 Stück. Ab > 5.000 Stück ist Eigenfertigung günstiger.',
    acceptedKeywords: ['5.000', '5000'],
    explanation: 'Gleichsetzen der beiden Kostenfunktionen liefert die kritische Menge.',
    tags: ['Produktion', 'Make-or-Buy', 'Rechnung']
  },

  // === SEKTION 5: LAGER & LOGISTIK (b-113 .. b-138) ===
  {
    id: 'b-113', section: '5. Lager & Logistik', title: '7 R der Logistik', difficulty: 'leicht', type: 'mc',
    question: 'Welches „R“ gehört NICHT zu den klassischen 7 R der Logistik?',
    options: ['Richtige Werbung', 'Richtiges Produkt', 'Richtige Menge', 'Richtige Kosten'],
    correct: 0, explanation: 'Richtiges Produkt, richtige Menge, richtiger Zustand, richtiger Ort, richtige Zeit, richtiger Kunde, richtige Kosten.',
    tags: ['Logistik', 'Grundlagen']
  },
  {
    id: 'b-114', section: '5. Lager & Logistik', title: 'ABC-Analyse', difficulty: 'leicht', type: 'mc',
    question: 'Was kennzeichnet A-Güter in der ABC-Analyse?',
    options: [
      'Hoher Wertanteil (~70–80 %) bei geringem Mengenanteil (~10–20 %)',
      'Geringer Wertanteil (~5 %) bei hohem Mengenanteil (~70 %)',
      'Nur verdorbene Güter',
      'Güter ohne Einkaufspreis'
    ],
    correct: 0, explanation: 'A-Güter erfordern besonders genaue Bestands- und Beschaffungssteuerung.',
    tags: ['Logistik', 'ABC-Analyse']
  },
  {
    id: 'b-115', section: '5. Lager & Logistik', title: 'XYZ-Analyse', difficulty: 'leicht', type: 'mc',
    question: 'Was beschreibt die Klasse „Z“ in der XYZ-Analyse?',
    options: [
      'Unregelmäßiger, schwer vorhersagbarer Verbrauch',
      'Konstanter, sehr gut vorhersagbarer Verbrauch',
      'Höchster Einkaufspreis',
      'Kürzeste Lieferzeit'
    ],
    correct: 0, explanation: 'X = konstant, Y = schwankend/saisonal, Z = unregelmäßig.',
    tags: ['Logistik', 'XYZ-Analyse']
  },
  {
    id: 'b-116', section: '5. Lager & Logistik', title: 'ABC/XYZ-Kombination: AX-Güter', difficulty: 'mittel', type: 'mc',
    question: 'Welche Beschaffungsstrategie eignet sich optimal für AX-Güter?',
    options: [
      'Just-in-Time (JIT) / fertigungssynchrone Beschaffung',
      'Einmalige Jahresbestellung mit riesigem Lagerbestand',
      'Gar keine Planung',
      'Vorratskauf für 5 Jahre'
    ],
    correct: 0, explanation: 'Hoher Wert (hohe Kapitalbindung) + sehr gute Planbarkeit → JIT minimiert Lagerkosten.',
    tags: ['Logistik', 'ABC/XYZ']
  },
  {
    id: 'b-117', section: '5. Lager & Logistik', title: 'Andler-Formel berechnen', difficulty: 'schwer', type: 'text',
    question: 'Jahresbedarf M = 10.000 Stück, fixe Bestellkosten K_B = 100 €, Einstandspreis p = 20 €, Zins- & Lagerkostensatz (z+l) = 10 % (0,10). Berechnen Sie die optimale Bestellmenge x_opt.',
    placeholder: 'x_opt in Stück',
    answer: 'x_opt = √((2 × 10.000 × 100) / (20 × 0,10)) = √(2.000.000 / 2) = √1.000.000 = 1.000 Stück.',
    acceptedKeywords: ['1.000', '1000'],
    explanation: 'Bei 1.000 Stück pro Bestellung wird 10-mal im Jahr bestellt.',
    tags: ['Logistik', 'Andler', 'Rechnung']
  },
  {
    id: 'b-118', section: '5. Lager & Logistik', title: 'Meldebestand berechnen', difficulty: 'mittel', type: 'text',
    question: 'Der Tagesbedarf eines Teils beträgt 40 Stück, die Wiederbeschaffungszeit 6 Tage, der Sicherheitsbestand 100 Stück. Wie hoch ist der Meldebestand?',
    placeholder: 'Meldebestand in Stück',
    answer: 'Meldebestand = (40 × 6) + 100 = 240 + 100 = 340 Stück.',
    acceptedKeywords: ['340'],
    explanation: 'Sobald der Bestand auf 340 Stück sinkt, muss nachbestellt werden.',
    tags: ['Logistik', 'Bestellpunkt', 'Rechnung']
  },
  {
    id: 'b-119', section: '5. Lager & Logistik', title: 'Bestellpunkt- vs. Bestellrhythmusverfahren', difficulty: 'mittel', type: 'mc',
    question: 'Was ist beim Bestellpunktverfahren fix und was ist variabel?',
    options: [
      'Bestellmenge ist fix, Bestellzeitpunkt ist variabel (abhängig vom Erreichen des Meldebestands)',
      'Bestellzeitpunkt ist fix, Bestellmenge ist variabel',
      'Beides ist immer zufällig',
      'Es wird nie bestellt'
    ],
    correct: 0, explanation: 'Bestellpunkt = fixe Menge, variabler Zeitpunkt. Bestellrhythmus = fixer Zeitpunkt, variable Menge.',
    tags: ['Logistik', 'Bestellverfahren']
  },
  {
    id: 'b-120', section: '5. Lager & Logistik', title: 'Durchschnittlicher Lagerbestand', difficulty: 'leicht', type: 'text',
    question: 'Anfangsbestand = 400 Stück, Endbestand = 600 Stück. Wie hoch ist der durchschnittliche Lagerbestand?',
    placeholder: 'in Stück',
    answer: '500 Stück ((400 + 600) / 2 = 500).',
    acceptedKeywords: ['500'],
    explanation: 'Ø Lagerbestand = (AB + EB) / 2.',
    tags: ['Logistik', 'Kennzahlen', 'Rechnung']
  },
  {
    id: 'b-121', section: '5. Lager & Logistik', title: 'Lagerumschlagshäufigkeit & Lagerdauer', difficulty: 'mittel', type: 'text',
    question: 'Der Jahresverbrauch beträgt 180.000 €, der durchschnittliche Lagerbestand 30.000 €. Berechnen Sie die Lagerumschlagshäufigkeit und die durchschnittliche Lagerdauer (360 Tage).',
    placeholder: 'Umschlag = ..., Lagerdauer = ... Tage',
    answer: 'Umschlagshäufigkeit = 180.000 / 30.000 = 6. Ø Lagerdauer = 360 / 6 = 60 Tage.',
    acceptedKeywords: ['6', '60'],
    explanation: 'Das Lager schlägt sich 6-mal pro Jahr um; Ware liegt durchschnittlich 60 Tage.',
    tags: ['Logistik', 'Kennzahlen', 'Rechnung']
  },
  {
    id: 'b-122', section: '5. Lager & Logistik', title: 'Just-in-Time vs. Just-in-Sequence', difficulty: 'mittel', type: 'mc',
    question: 'Worin geht Just-in-Sequence (JIS) über Just-in-Time (JIT) hinaus?',
    options: [
      'Die Teile werden nicht nur pünktlich, sondern auch exakt in der benötigten Einbaureihenfolge ans Band geliefert',
      'Die Teile werden 6 Monate früher geliefert',
      'Es werden nur C-Güter geliefert',
      'Es gibt keine Unterschiede'
    ],
    correct: 0, explanation: 'JIS wird z. B. bei Autositzen in der Automobilindustrie eingesetzt.',
    tags: ['Logistik', 'JIT/JIS']
  },
  {
    id: 'b-123', section: '5. Lager & Logistik', title: 'Bullwhip-Effekt', difficulty: 'mittel', type: 'mc',
    question: 'Wie entsteht der Bullwhip-Effekt (Peitscheneffekt) in Lieferketten?',
    options: [
      'Kleine Nachfrageschwankungen beim Endkunden schaukeln sich über die Stufen der Lieferkette zu immer größeren Bestellschwankungen auf',
      'Lagerkosten sinken auf null',
      'Lieferanten liefern immer schneller',
      'Kunden kaufen jedes Jahr exakt dieselbe Menge'
    ],
    correct: 0, explanation: 'Ursachen: mangelnde Transparenz, Bestellbündelung, Sicherheitszuschläge auf jeder Stufe.',
    tags: ['Logistik', 'Supply Chain']
  },
  {
    id: 'b-124', section: '5. Lager & Logistik', title: 'FIFO vs. LIFO', difficulty: 'leicht', type: 'mc',
    question: 'Welches Entnahmeprinzip ist bei verderblichen Lebensmitteln zwingend sinnvoll?',
    options: ['FIFO (First In, First Out)', 'LIFO (Last In, First Out)', 'Zufallsprinzip', 'HIFO'],
    correct: 0, explanation: 'Zuerst eingelagerte Ware muss zuerst verbraucht werden, um Verderb zu vermeiden.',
    tags: ['Logistik', 'Lagerhaltung']
  },
  {
    id: 'b-125', section: '5. Lager & Logistik', title: 'Single vs. Multiple Sourcing', difficulty: 'mittel', type: 'text',
    question: 'Nennen Sie je einen Vorteil und einen Nachteil von Single Sourcing.',
    placeholder: 'Vorteil: ..., Nachteil: ...',
    answer: 'Vorteil: Enge Partnerschaft, Mengenrabatte, geringere Transaktionskosten. Nachteil: Hohes Ausfallrisiko und Abhängigkeit von einem Lieferanten.',
    acceptedKeywords: ['Abhängigkeit', 'Ausfallrisiko', 'Rabatt', 'Partnerschaft'],
    explanation: 'Multiple Sourcing streut das Risiko auf mehrere Lieferanten.',
    tags: ['Logistik', 'Beschaffung']
  },
  {
    id: 'b-126', section: '5. Lager & Logistik', title: 'Primär-, Sekundär-, Tertiärbedarf', difficulty: 'mittel', type: 'mc',
    question: 'Ein Fahrradhersteller benötigt Schrauben und Schmieröl für die Montage. Was ist der Sekundärbedarf?',
    options: [
      'Die Bauteile/Rohstoffe (z. B. Rahmen, Räder, Schrauben), die direkt in das Endprodukt eingehen',
      'Die fertigen Fahrräder für den Verkauf',
      'Nur die Büromöbel',
      'Die Werbung im TV'
    ],
    correct: 0, explanation: 'Primärbedarf = Endprodukt (Fahrrad), Sekundärbedarf = Einzelteile/Rohstoffe, Tertiärbedarf = Hilfs-/Betriebsstoffe (Schmieröl).',
    tags: ['Logistik', 'Bedarfsarten']
  },
  {
    id: 'b-127', section: '5. Lager & Logistik', title: 'Kanban-System', difficulty: 'leicht', type: 'mc',
    question: 'Wie funktioniert die Materialsteuerung mit Kanban?',
    options: [
      'Dezentral nach dem Pull-Prinzip: Leere Behälter/Karten lösen automatisch Nachschub aus',
      'Zentral über einen 5-Jahres-Plan',
      'Ohne jegliche Kommunikation',
      'Nur per Luftfracht'
    ],
    correct: 0, explanation: 'Kanban vermeidet unnötige Zwischenlager.',
    tags: ['Logistik', 'Kanban']
  },
  {
    id: 'b-128', section: '5. Lager & Logistik', title: 'Lagerfunktionen', difficulty: 'leicht', type: 'mc',
    question: 'Welche Funktion erfüllt ein Wein- oder Käselager neben der Pufferfunktion?',
    options: ['Veredelungs-/Reifungsfunktion', 'Spekulationsfunktion nur bei Aktien', 'Entsorgungsfunktion', 'Werbefunktion'],
    correct: 0, explanation: 'Manche Güter gewinnen durch Lagerung an Qualität und Wert.',
    tags: ['Logistik', 'Lagerhaltung']
  },
  {
    id: 'b-129', section: '5. Lager & Logistik', title: 'Sicherheitsbestand', difficulty: 'leicht', type: 'mc',
    question: 'Wozu dient der Sicherheitsbestand (Eiserner Bestand)?',
    options: [
      'Er puffert unvorhergesehene Lieferverzögerungen oder Nachfragespitzen ab',
      'Er erhöht absichtlich die Lagerkosten',
      'Er darf niemals angerührt werden, auch nicht im Notfall',
      'Er ersetzt den Meldebestand'
    ],
    correct: 0, explanation: 'Sichert die Lieferbereitschaft bei Unsicherheit.',
    tags: ['Logistik', 'Lagerhaltung']
  },
  {
    id: 'b-130', section: '5. Lager & Logistik', title: 'Bereichsgliederung der Logistik', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Bereich ist für den Transport der fertigen Produkte vom Werk zum Kunden zuständig?',
    options: ['Distributionslogistik', 'Beschaffungslogistik', 'Produktionslogistik', 'Entsorgungslogistik'],
    correct: 0, explanation: 'Distributionslogistik steuert den Warenfluss zum Kunden.',
    tags: ['Logistik', 'Bereiche']
  },
  {
    id: 'b-131', section: '5. Lager & Logistik', title: 'Andler-Zielkonflikt', difficulty: 'mittel', type: 'mc',
    question: 'Welche beiden Kostenarten werden bei der Andler-Formel gegeneinander abgewogen?',
    options: [
      'Fixe Bestellkosten und Lagerhaltungs-/Zinskosten',
      'Lohnkosten und Steuern',
      'Werbekosten und Miete',
      'Vertriebs- und Verwaltungskosten'
    ],
    correct: 0, explanation: 'Im Optimum sind jährliche Bestellfixkosten gleich jährliche Lagerhaltungskosten.',
    tags: ['Logistik', 'Andler']
  },
  {
    id: 'b-132', section: '5. Lager & Logistik', title: 'ABC-Analyse Beispiel', difficulty: 'mittel', type: 'text',
    question: 'Ein Artikel macht 0,5 % der Bestellmenge aus, verursacht aber 45 % des gesamten Einkaufswerts. In welche ABC-Klasse gehört er?',
    placeholder: 'A, B oder C',
    answer: 'Klasse A (sehr hoher Wertanteil bei geringem Mengenanteil).',
    acceptedKeywords: ['A'],
    explanation: 'Der Wertanteil entscheidet über die ABC-Zuordnung.',
    tags: ['Logistik', 'ABC-Analyse']
  },
  {
    id: 'b-133', section: '5. Lager & Logistik', title: 'Lagerkostensatz', difficulty: 'mittel', type: 'mc',
    question: 'Welche Kosten fließen in den Lagerkostensatz (z + l) ein?',
    options: [
      'Kapitalbindung/Zinsen (z) sowie Raum-, Personal-, Versicherungs- und Schwundkosten (l)',
      'Nur die Einkaufspreise der Ware',
      'Nur die Transportkosten zum Kunden',
      'Nur die Gewerbesteuer'
    ],
    correct: 0, explanation: 'Typischerweise liegt der Lagerkostensatz bei ca. 10–25 % des durchschnittlichen Lagerwerts pro Jahr.',
    tags: ['Logistik', 'Lagerkosten']
  },
  {
    id: 'b-134', section: '5. Lager & Logistik', title: 'Cross-Docking', difficulty: 'schwer', type: 'mc',
    question: 'Was versteht man unter Cross-Docking in der Logistik?',
    options: [
      'Umschlag von Waren ohne langfristige Einlagerung direkt vom Wareneingang zum Warenausgang',
      'Doppelte Einlagerung aller Produkte',
      'Verzicht auf Lkw-Transporte',
      'Lagerung über mindestens 1 Jahr'
    ],
    correct: 0, explanation: 'Reduziert Lagerdauer und Handlingkosten erheblich.',
    tags: ['Logistik', 'Distribution']
  },
  {
    id: 'b-135', section: '5. Lager & Logistik', title: 'Eiserner Bestand vs. Höchstbestand', difficulty: 'leicht', type: 'mc',
    question: 'Was passiert bei Überschreiten des Höchstbestands im Lager?',
    options: [
      'Es drohen Platzmangel, unnötig hohe Kapitalbindung und steigende Lagerkosten',
      'Es gibt sofortige Lieferengpässe',
      'Die Umschlagshäufigkeit steigt auf unendlich',
      'Der Meldebestand wird negativ'
    ],
    correct: 0, explanation: 'Der Höchstbestand begrenzt die maximale Lagerkapazität und Kapitalbindung.',
    tags: ['Logistik', 'Lagerhaltung']
  },
  {
    id: 'b-136', section: '5. Lager & Logistik', title: 'Lagerumschlag berechnen (2)', difficulty: 'mittel', type: 'text',
    question: 'Ein Unternehmen hat eine durchschnittliche Lagerdauer von 45 Tagen (bei 360 Tagen/Jahr). Wie hoch ist die Lagerumschlagshäufigkeit?',
    placeholder: 'Zahl',
    answer: '8 (360 / 45 = 8 Umschläge pro Jahr).',
    acceptedKeywords: ['8'],
    explanation: 'Umschlagshäufigkeit = 360 / Lagerdauer.',
    tags: ['Logistik', 'Kennzahlen', 'Rechnung']
  },
  {
    id: 'b-137', section: '5. Lager & Logistik', title: 'Incoterms', difficulty: 'mittel', type: 'mc',
    question: 'Was regeln Incoterms (z. B. EXW, FOB, CIF, DDP) im internationalen Handel?',
    options: [
      'Kosten- und Risikoübergang sowie Transport- und Zollpflichten zwischen Käufer und Verkäufer',
      'Die Höhe der Einkommensteuer',
      'Die Arbeitszeiten im Lager',
      'Die Qualität der Produkte'
    ],
    correct: 0, explanation: 'Standardisierte internationale Handelsklauseln der ICC.',
    tags: ['Logistik', 'International']
  },
  {
    id: 'b-138', section: '5. Lager & Logistik', title: 'Entsorgungslogistik (Reverse Logistics)', difficulty: 'leicht', type: 'mc',
    question: 'Womit beschäftigt sich die Entsorgungs- / Rückführungslogistik?',
    options: [
      'Mit Rücknahme, Recycling, Wiederverwertung und fachgerechter Entsorgung von Retouren, Verpackungen und Abfällen',
      'Nur mit dem Einkauf von Rohstoffen',
      'Nur mit der Personalplanung',
      'Mit der Preisgestaltung im Online-Shop'
    ],
    correct: 0, explanation: 'Schließt den Stoffkreislauf (Kreislaufwirtschaft).',
    tags: ['Logistik', 'Nachhaltigkeit']
  },

  // === SEKTION 6: RECHNUNGSWESEN & CONTROLLING (b-139 .. b-164) ===
  {
    id: 'b-139', section: '6. Rechnungswesen & Controlling', title: 'Aktiva vs. Passiva', difficulty: 'leicht', type: 'mc',
    question: 'Was zeigt die Aktivseite einer Bilanz?',
    options: [
      'Die Mittelverwendung (Anlage- und Umlaufvermögen)',
      'Die Mittelherkunft (Eigen- und Fremdkapital)',
      'Nur die Umsatzerlöse',
      'Nur die Steuern'
    ],
    correct: 0, explanation: 'Aktiva = Vermögen (Mittelverwendung), Passiva = Kapital (Mittelherkunft).',
    tags: ['Rechnungswesen', 'Bilanz']
  },
  {
    id: 'b-140', section: '6. Rechnungswesen & Controlling', title: 'Bilanzveränderungen', difficulty: 'mittel', type: 'mc',
    question: 'Ein Unternehmen kauft eine Maschine für 20.000 € per Banküberweisung. Welche Bilanzveränderung liegt vor?',
    options: ['Aktivtausch (Maschinen +, Bank −, Bilanzsumme unverändert)', 'Passivtausch', 'Bilanzverlängerung', 'Bilanzverkürzung'],
    correct: 0, explanation: 'Zwei Aktivposten verändern sich gegenläufig.',
    tags: ['Rechnungswesen', 'Bilanz']
  },
  {
    id: 'b-141', section: '6. Rechnungswesen & Controlling', title: 'Bilanzverlängerung', difficulty: 'mittel', type: 'mc',
    question: 'Ein Unternehmen kauft Rohstoffe auf Ziel (auf Rechnung) für 10.000 €. Was passiert in der Bilanz?',
    options: [
      'Aktiv-Passiv-Mehrung (Bilanzverlängerung: Vorräte +10.000 €, Verbindlichkeiten +10.000 €)',
      'Aktivtausch',
      'Passivtausch',
      'Bilanzverkürzung'
    ],
    correct: 0, explanation: 'Sowohl Aktiv- als auch Passivseite nehmen um 10.000 € zu.',
    tags: ['Rechnungswesen', 'Bilanz']
  },
  {
    id: 'b-142', section: '6. Rechnungswesen & Controlling', title: 'Lineare Abschreibung berechnen', difficulty: 'mittel', type: 'text',
    question: 'Eine Maschine kostet 50.000 € (Anschaffungskosten) und hat eine Nutzungsdauer von 5 Jahren (Restwert 0 €). Wie hoch ist die jährliche lineare Abschreibung?',
    placeholder: 'Betrag in €',
    answer: '10.000 € pro Jahr (50.000 € / 5 Jahre = 10.000 €).',
    acceptedKeywords: ['10.000', '10000'],
    explanation: 'AfA = Anschaffungskosten / Nutzungsdauer.',
    tags: ['Rechnungswesen', 'Abschreibung', 'Rechnung']
  },
  {
    id: 'b-143', section: '6. Rechnungswesen & Controlling', title: 'GuV Ergebnis', difficulty: 'leicht', type: 'mc',
    question: 'Wie berechnet sich der Jahresüberschuss in der Gewinn- und Verlustrechnung (GuV)?',
    options: ['Erträge minus Aufwendungen', 'Einzahlungen minus Auszahlungen', 'Aktiva minus Passiva', 'Umsatz minus Eigenkapital'],
    correct: 0, explanation: 'Die GuV stellt Erträge und Aufwendungen einer Periode gegenüber.',
    tags: ['Rechnungswesen', 'GuV']
  },
  {
    id: 'b-144', section: '6. Rechnungswesen & Controlling', title: 'Einzel- vs. Gemeinkosten', difficulty: 'leicht', type: 'mc',
    question: 'Welche Kostenart ist ein klassisches Beispiel für Einzelkosten?',
    options: ['Fertigungsmaterial (z. B. Holz für einen Tisch)', 'Miete für die Fabrikhalle', 'Gehalt der Buchhaltung', 'Werbekosten für das Gesamtunternehmen'],
    correct: 0, explanation: 'Einzelkosten sind einem Kostenträger direkt zurechenbar.',
    tags: ['Rechnungswesen', 'KLR']
  },
  {
    id: 'b-145', section: '6. Rechnungswesen & Controlling', title: 'Zuschlagskalkulation (Herstellkosten)', difficulty: 'mittel', type: 'text',
    question: 'MEK = 100 €, MGK-Zuschlag = 10 %, FEK = 80 €, FGK-Zuschlag = 50 %. Berechnen Sie die Herstellkosten.',
    placeholder: 'Herstellkosten in €',
    answer: 'MK = 100 + 10 = 110 €. FK = 80 + 40 = 120 €. Herstellkosten = 110 + 120 = 230 €.',
    acceptedKeywords: ['230'],
    explanation: 'Herstellkosten = Materialkosten + Fertigungskosten.',
    tags: ['Rechnungswesen', 'Kalkulation', 'Rechnung']
  },
  {
    id: 'b-146', section: '6. Rechnungswesen & Controlling', title: 'Selbstkosten berechnen', difficulty: 'mittel', type: 'text',
    question: 'Herstellkosten = 200 €, Verwaltungsgemeinkosten-Zuschlag = 15 %, Vertriebsgemeinkosten-Zuschlag = 10 %. Berechnen Sie die Selbstkosten.',
    placeholder: 'Selbstkosten in €',
    answer: 'VerwGK = 30 €, VertrGK = 20 €. Selbstkosten = 200 + 30 + 20 = 250 €.',
    acceptedKeywords: ['250'],
    explanation: 'Verwaltungs- und Vertriebsgemeinkosten beziehen sich auf die Herstellkosten.',
    tags: ['Rechnungswesen', 'Kalkulation', 'Rechnung']
  },
  {
    id: 'b-147', section: '6. Rechnungswesen & Controlling', title: 'Kalkulatorische Zusatzkosten', difficulty: 'mittel', type: 'mc',
    question: 'Was ist ein Beispiel für kalkulatorische Zusatzkosten (kein Aufwand in der Finanzbuchhaltung)?',
    options: ['Kalkulatorischer Unternehmerlohn bei einem Einzelunternehmen', 'Bezahlte Stromrechnung', 'Gehälter der Angestellten', 'Materialeinkauf'],
    correct: 0, explanation: 'Einzelunternehmer erhalten kein Gehalt als Aufwand, setzen aber kalkulatorischen Unternehmerlohn in der KLR an.',
    tags: ['Rechnungswesen', 'KLR']
  },
  {
    id: 'b-148', section: '6. Rechnungswesen & Controlling', title: 'Betriebsabrechnungsbogen (BAB)', difficulty: 'leicht', type: 'mc',
    question: 'Welche Aufgabe hat der Betriebsabrechnungsbogen (BAB)?',
    options: [
      'Verteilung der Gemeinkosten auf Kostenstellen und Ermittlung von Zuschlagssätzen',
      'Erstellung der Steuererklärung',
      'Auszahlung von Dividenden',
      'Erfassung der täglichen Arbeitszeit'
    ],
    correct: 0, explanation: 'Der BAB bildet das Herzstück der Kostenstellenrechnung.',
    tags: ['Rechnungswesen', 'BAB']
  },
  {
    id: 'b-149', section: '6. Rechnungswesen & Controlling', title: 'Balanced Scorecard (BSC)', difficulty: 'leicht', type: 'mc',
    question: 'Welche 4 Perspektiven umfasst die Balanced Scorecard nach Kaplan & Norton?',
    options: [
      'Finanzen, Kunden, Interne Prozesse, Lernen & Entwicklung',
      'Marketing, Produktion, Lager, Personal',
      'Aktiva, Passiva, GuV, Cashflow',
      'Stärken, Schwächen, Chancen, Risiken'
    ],
    correct: 0, explanation: 'Die BSC verbindet finanzielle mit nicht-finanziellen Steuerungsgrößen.',
    tags: ['Controlling', 'BSC']
  },
  {
    id: 'b-150', section: '6. Rechnungswesen & Controlling', title: 'Operatives vs. strategisches Controlling', difficulty: 'mittel', type: 'mc',
    question: 'Welcher Leitsatz beschreibt das strategische Controlling treffend?',
    options: ['„Die richtigen Dinge tun“ (Effektivität, langfristige Erfolgspotenziale)', '„Die Dinge richtig tun“ (Effizienz)', 'Nur Kassensturz am Abend', 'Nur Lohnabrechnung'],
    correct: 0, explanation: 'Strategisch = Effektivität (langfristig); Operativ = Effizienz (kurzfristig).',
    tags: ['Controlling', 'Grundlagen']
  },
  {
    id: 'b-151', section: '6. Rechnungswesen & Controlling', title: 'Cashflow berechnen', difficulty: 'mittel', type: 'text',
    question: 'Jahresüberschuss = 80.000 €, Abschreibungen = 30.000 €, Erhöhung langfristiger Rückstellungen = 10.000 €. Berechnen Sie den vereinfachten Cashflow.',
    placeholder: 'Cashflow in €',
    answer: '120.000 € (80.000 + 30.000 + 10.000 = 120.000 €).',
    acceptedKeywords: ['120.000', '120000'],
    explanation: 'Abschreibungen und Rückstellungserhöhungen sind nicht zahlungswirksame Aufwendungen und werden wieder hinzugerechnet.',
    tags: ['Rechnungswesen', 'Cashflow', 'Rechnung']
  },
  {
    id: 'b-152', section: '6. Rechnungswesen & Controlling', title: 'EBIT vs. EBITDA', difficulty: 'mittel', type: 'mc',
    question: 'Wie unterscheidet sich EBITDA von EBIT?',
    options: [
      'EBITDA rechnet Abschreibungen (Depreciation & Amortization) zum EBIT hinzu',
      'EBITDA zieht die Steuern ab',
      'EBITDA ist immer kleiner als EBIT',
      'Beide sind identisch'
    ],
    correct: 0, explanation: 'EBITDA = Earnings Before Interest, Taxes, Depreciation and Amortization.',
    tags: ['Controlling', 'Kennzahlen']
  },
  {
    id: 'b-153', section: '6. Rechnungswesen & Controlling', title: 'Eigenkapitalquote berechnen', difficulty: 'leicht', type: 'text',
    question: 'Eigenkapital = 240.000 €, Fremdkapital = 560.000 €. Wie hoch ist die Eigenkapitalquote in %?',
    placeholder: 'in %',
    answer: '30 % (Gesamtkapital = 800.000 €; 240.000 / 800.000 × 100 % = 30 %).',
    acceptedKeywords: ['30'],
    explanation: 'EK-Quote = Eigenkapital / Gesamtkapital × 100 %.',
    tags: ['Rechnungswesen', 'Bilanzkennzahlen', 'Rechnung']
  },
  {
    id: 'b-154', section: '6. Rechnungswesen & Controlling', title: 'Vorsichtsprinzip im HGB', difficulty: 'mittel', type: 'mc',
    question: 'Was besagt das Realisationsprinzip als Teil des Vorsichtsprinzips?',
    options: [
      'Gewinne dürfen erst ausgewiesen werden, wenn sie am Bilanzstichtag tatsächlich realisiert sind',
      'Gewinne müssen geschätzt und sofort gebucht werden',
      'Verluste dürfen nie gebucht werden',
      'Schulden werden weggelassen'
    ],
    correct: 0, explanation: 'Imparitätsprinzip: Drohende Verluste müssen sofort gebucht werden, nicht realisierte Gewinne nicht.',
    tags: ['Rechnungswesen', 'HGB']
  },
  {
    id: 'b-155', section: '6. Rechnungswesen & Controlling', title: 'Target Costing', difficulty: 'mittel', type: 'mc',
    question: 'Wie geht Target Costing (Zielkostenrechnung) vor?',
    options: [
      'Vom am Markt durchsetzbaren Zielpreis wird der Zielgewinn abgezogen, um die erlaubten Kosten (Allowable Costs) zu bestimmen',
      'Es schlägt auf alle Ist-Kosten einfach 20 % auf',
      'Es ignoriert den Marktpreis völlig',
      'Es wird nur im öffentlichen Sektor genutzt'
    ],
    correct: 0, explanation: '„Was darf ein Produkt kosten?“ statt „Was wird es kosten?“.',
    tags: ['Controlling', 'Target Costing']
  },
  {
    id: 'b-156', section: '6. Rechnungswesen & Controlling', title: 'Rückstellungen vs. Verbindlichkeiten', difficulty: 'mittel', type: 'mc',
    question: 'Wann bildet man in der Bilanz eine Rückstellung statt einer Verbindlichkeit?',
    options: [
      'Wenn eine Verpflichtung dem Grunde oder der Höhe nach noch ungewiss ist (z. B. Prozessrisiko)',
      'Wenn eine Rechnung exakt vorliegt',
      'Wenn man Geld auf der Bank hat',
      'Bei Eigenkapitalerhöhungen'
    ],
    correct: 0, explanation: 'Rückstellungen gehören zum Fremdkapital und decken ungewisse Verbindlichkeiten ab.',
    tags: ['Rechnungswesen', 'Bilanz']
  },
  {
    id: 'b-157', section: '6. Rechnungswesen & Controlling', title: 'Auszahlung vs. Aufwand', difficulty: 'schwer', type: 'mc',
    question: 'Ein Unternehmen kauft eine Maschine bar und nutzt sie 5 Jahre. Wann liegt eine Auszahlung vor und wann Aufwand?',
    options: [
      'Auszahlung sofort beim Kauf; Aufwand verteilt über die 5 Jahre als Abschreibung',
      'Beides nur im 5. Jahr',
      'Nie Aufwand',
      'Beides nur beim Verkauf'
    ],
    correct: 0, explanation: 'Zahlungsströme (Auszahlung) und Werteverzehr (Aufwand) fallen zeitlich auseinander.',
    tags: ['Rechnungswesen', 'Grundbegriffe']
  },
  {
    id: 'b-158', section: '6. Rechnungswesen & Controlling', title: 'Soll-Ist-Vergleich', difficulty: 'leicht', type: 'mc',
    question: 'Welches Ziel verfolgt die Abweichungsanalyse im Controlling?',
    options: [
      'Ursachen für Differenzen zwischen Plan- (Soll) und Ist-Werten erkennen und Gegenmaßnahmen einleiten',
      'Fehler vertuschen',
      'Keine Pläne mehr aufstellen',
      'Nur Steuern berechnen'
    ],
    correct: 0, explanation: 'Regelkreis des Controllings: Planung → Umsetzung → Kontrolle → Steuerung.',
    tags: ['Controlling', 'Soll-Ist']
  },
  {
    id: 'b-159', section: '6. Rechnungswesen & Controlling', title: 'Umlaufvermögen Beispiele', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Posten gehört zum Umlaufvermögen?',
    options: ['Vorräte (Rohstoffe, fertige Erzeugnisse) und Forderungen', 'Grundstücke und Gebäude', 'Patente', 'Maschinenpark'],
    correct: 0, explanation: 'Umlaufvermögen ist zum kurzfristigen Verbrauch oder Verkauf bestimmt.',
    tags: ['Rechnungswesen', 'Bilanz']
  },
  {
    id: 'b-160', section: '6. Rechnungswesen & Controlling', title: 'Internes vs. externes ReWe', difficulty: 'leicht', type: 'mc',
    question: 'Für wen wird das externe Rechnungswesen (HGB-Jahresabschluss) primär erstellt?',
    options: [
      'Für externe Adressaten wie Finanzamt, Banken, Gläubiger und Anteilseigner',
      'Nur für den Lagermeister',
      'Ausschließlich freiwillig ohne gesetzliche Vorgaben',
      'Nur für interne Projektteams'
    ],
    correct: 0, explanation: 'Extern = gesetzlich geregelt (HGB) für Außenstehende; Intern = freiwillig für Unternehmenssteuerung.',
    tags: ['Rechnungswesen', 'Grundlagen']
  },
  {
    id: 'b-161', section: '6. Rechnungswesen & Controlling', title: 'Kostenartenrechnung', difficulty: 'leicht', type: 'mc',
    question: 'Welche Frage beantwortet die Kostenartenrechnung?',
    options: ['Welche Kosten sind in welcher Höhe angefallen?', 'Wo sind die Kosten angefallen?', 'Wofür sind die Kosten angefallen?', 'Wie hoch ist der Aktienkurs?'],
    correct: 0, explanation: 'Kostenarten (Welche?), Kostenstellen (Wo?), Kostenträger (Wofür?).',
    tags: ['Rechnungswesen', 'KLR']
  },
  {
    id: 'b-162', section: '6. Rechnungswesen & Controlling', title: 'ROI (Return on Investment)', difficulty: 'mittel', type: 'text',
    question: 'Ein Projekt erzielt bei einem Umsatz von 500.000 € einen Gewinn von 50.000 € und bindet 250.000 € Kapital. Berechnen Sie Umsatzrentabilität, Kapitalumschlag und ROI.',
    placeholder: 'Umsatzrent. %, Kapitalumschlag, ROI %',
    answer: 'Umsatzrentabilität = 50.000 / 500.000 = 10 %. Kapitalumschlag = 500.000 / 250.000 = 2. ROI = 10 % × 2 = 20 %.',
    acceptedKeywords: ['10', '2', '20'],
    explanation: 'DuPont-Schema: ROI = Umsatzrentabilität × Kapitalumschlag.',
    tags: ['Controlling', 'ROI', 'Rechnung']
  },
  {
    id: 'b-163', section: '6. Rechnungswesen & Controlling', title: 'Break-Even im Controlling', difficulty: 'leicht', type: 'mc',
    question: 'Warum ist die Vollkostenrechnung für kurzfristige Zusatzauftragsentscheidungen ungeeignet?',
    options: [
      'Weil sie Fixkosten auf einzelne Stücke umlegt (Fixkostenproportionalisierung) und dadurch falsche Preisuntergrenzen vortäuscht',
      'Weil sie keine Materialkosten kennt',
      'Weil sie gesetzlich verboten ist',
      'Weil sie nur für Banken gilt'
    ],
    correct: 0, explanation: 'Fixkosten fallen ohnehin an; entscheidend ist der Deckungsbeitrag.',
    tags: ['Rechnungswesen', 'Teilkostenrechnung']
  },
  {
    id: 'b-164', section: '6. Rechnungswesen & Controlling', title: 'Inventur', difficulty: 'leicht', type: 'mc',
    question: 'Was ist eine Inventur?',
    options: [
      'Die körperliche oder buchmäßige Bestandsaufnahme aller Vermögensgegenstände und Schulden zu einem Stichtag',
      'Die Gewinnverteilung an Aktionäre',
      'Die Beantragung eines Bankkredits',
      'Die Erstellung eines Werbespots'
    ],
    correct: 0, explanation: 'Das Ergebnis der Inventur wird im Inventar festgehalten und bildet die Basis für die Bilanz.',
    tags: ['Rechnungswesen', 'Inventur']
  },

  // === SEKTION 7: FINANZIERUNG, MARKETING & FÜHRUNG (b-165 .. b-200) ===
  {
    id: 'b-165', section: '7. Finanzierung, Marketing & Führung', title: 'Finanzierungsarten zuordnen', difficulty: 'mittel', type: 'mc',
    question: 'Ein Unternehmen behält 100.000 € seines Jahresüberschusses ein und stellt sie in die Gewinnrücklagen ein. Welche Finanzierungsart ist das?',
    options: ['Innenfinanzierung / Eigenfinanzierung (offene Selbstfinanzierung)', 'Außenfinanzierung / Fremdfinanzierung', 'Factoring', 'Mezzanine-Finanzierung'],
    correct: 0, explanation: 'Gewinnthesaurierung = Selbstfinanzierung (aus dem Unternehmen heraus als Eigenkapital).',
    tags: ['Finanzierung', 'Arten']
  },
  {
    id: 'b-166', section: '7. Finanzierung, Marketing & Führung', title: 'Leverage-Effekt', difficulty: 'mittel', type: 'mc',
    question: 'Wann wirkt der Leverage-Effekt positiv auf die Eigenkapitalrentabilität?',
    options: [
      'Solange die Gesamtkapitalrentabilität höher ist als der Fremdkapitalzinssatz (r_GK > r_FK)',
      'Wenn der Kreditzins höher ist als die Gesamtrendite',
      'Nur bei 100 % Eigenkapital',
      'Nur bei Verlusten'
    ],
    correct: 0, explanation: 'Bei r_GK < r_FK kehrt sich der Hebel um (negativer Leverage-Effekt).',
    tags: ['Finanzierung', 'Leverage']
  },
  {
    id: 'b-167', section: '7. Finanzierung, Marketing & Führung', title: 'Liquidität 1. Grades berechnen', difficulty: 'mittel', type: 'text',
    question: 'Kasse + Bankguthaben = 45.000 €, kurzfristige Verbindlichkeiten = 150.000 €. Berechnen Sie die Liquidität 1. Grades (Barliquidität) in %.',
    placeholder: 'in %',
    answer: '30 % (45.000 / 150.000 × 100 % = 30 %).',
    acceptedKeywords: ['30'],
    explanation: 'Liquidität 1. Grades = flüssige Mittel / kurzfristige Verbindlichkeiten × 100 %.',
    tags: ['Finanzierung', 'Liquidität', 'Rechnung']
  },
  {
    id: 'b-168', section: '7. Finanzierung, Marketing & Führung', title: 'Goldene Bilanzregel', difficulty: 'mittel', type: 'mc',
    question: 'Was fordert die Goldene Bilanzregel (im engeren/weiteren Sinn)?',
    options: [
      'Langfristig gebundenes Anlagevermögen soll durch langfristig verfügbares Kapital (EK + langfr. FK) gedeckt sein',
      'Alle Schulden müssen jeden Abend zurückgezahlt werden',
      'Eigenkapital muss immer genau 50 % betragen',
      'Vorräte dürfen nur mit Krediten bezahlt werden'
    ],
    correct: 0, explanation: 'Prinzip der Fristenkongruenz zur Sicherung der Zahlungsfähigkeit.',
    tags: ['Finanzierung', 'Bilanzregeln']
  },
  {
    id: 'b-169', section: '7. Finanzierung, Marketing & Führung', title: 'Factoring', difficulty: 'leicht', type: 'mc',
    question: 'Welchen Vorteil bietet Factoring (Verkauf offener Kundenforderungen)?',
    options: [
      'Sofortige Liquidität, Übernahme des Ausfallrisikos (Delkredere) und Entlastung beim Mahnwesen',
      'Erhöhung der Lagerbestände',
      'Senkung der Produktqualität',
      'Umwandlung in eine AG'
    ],
    correct: 0, explanation: 'Factoring verbessert Liquidität und Eigenkapitalquote (Bilanzverkürzung bei Tilgung von Krediten).',
    tags: ['Finanzierung', 'Factoring']
  },
  {
    id: 'b-170', section: '7. Finanzierung, Marketing & Führung', title: 'Statische Amortisationszeit berechnen', difficulty: 'mittel', type: 'text',
    question: 'Eine Maschine kostet 120.000 € und bringt jährlich 20.000 € Gewinn sowie 20.000 € Abschreibungen. Nach wie vielen Jahren hat sie sich statisch amortisiert?',
    placeholder: 'Jahre',
    answer: '3 Jahre (120.000 / (20.000 + 20.000) = 120.000 / 40.000 = 3 Jahre).',
    acceptedKeywords: ['3'],
    explanation: 'Amortisationszeit = Anschaffungskosten / jährlicher Rückfluss (Gewinn + AfA).',
    tags: ['Investition', 'Amortisation', 'Rechnung']
  },
  {
    id: 'b-171', section: '7. Finanzierung, Marketing & Führung', title: 'Kapitalwertmethode (NPV)', difficulty: 'schwer', type: 'text',
    question: 'Eine Investition kostet heute (t=0) 10.000 € und bringt in t=1 genau 12.100 € Einzahlung. Der Kalkulationszinssatz beträgt 10 %. Berechnen Sie den Kapitalwert (NPV) und entscheiden Sie.',
    placeholder: 'NPV in €, vorteilhaft?',
    answer: 'NPV = -10.000 + 12.100 / 1,10 = -10.000 + 11.000 = +1.000 €. Da NPV > 0, ist die Investition vorteilhaft.',
    acceptedKeywords: ['1.000', '1000', 'vorteilhaft'],
    explanation: 'Abzinsung mit (1 + i)^t.',
    tags: ['Investition', 'Kapitalwert', 'Rechnung']
  },
  {
    id: 'b-172', section: '7. Finanzierung, Marketing & Führung', title: 'Annuitäten- vs. Tilgungsdarlehen', difficulty: 'mittel', type: 'mc',
    question: 'Was bleibt bei einem Annuitätendarlehen über die Laufzeit konstant?',
    options: [
      'Die gesamte jährliche/monatliche Rate (Summe aus Zins und Tilgung)',
      'Nur der Zinsbetrag',
      'Nur die Restschuld',
      'Der Tilgungsanteil sinkt auf null'
    ],
    correct: 0, explanation: 'Bei konstanter Annuität sinkt der Zinsanteil und steigt der Tilgungsanteil im Zeitablauf.',
    tags: ['Finanzierung', 'Kredit']
  },
  {
    id: 'b-173', section: '7. Finanzierung, Marketing & Führung', title: 'Lieferantenkredit & Skonto', difficulty: 'mittel', type: 'mc',
    question: 'Warum ist das Nicht-Ausnutzen von Skonto (z. B. 2 % bei 10 Tagen, sonst 30 Tage netto) finanziell meist ungünstig?',
    options: [
      'Weil der Verzicht auf 2 % Skonto für 20 Tage Kreditlaufzeit einem extrem hohen effektiven Jahreszins (~36 % p. a.) entspricht',
      'Weil Lieferanten sonst die Ware zurückholen',
      'Weil Skonto steuerpflichtig ist',
      'Weil Bankkredite immer teurer sind als 40 %'
    ],
    correct: 0, explanation: 'Ggf. lohnt es sich sogar, den Kontokorrentkredit zu nutzen, um Skonto mitzunehmen.',
    tags: ['Finanzierung', 'Lieferantenkredit']
  },
  {
    id: 'b-174', section: '7. Finanzierung, Marketing & Führung', title: 'Working Capital', difficulty: 'mittel', type: 'text',
    question: 'Umlaufvermögen = 180.000 €, kurzfristige Verbindlichkeiten = 120.000 €. Wie hoch ist das Working Capital?',
    placeholder: 'Betrag in €',
    answer: '60.000 € (180.000 − 120.000 = 60.000 €).',
    acceptedKeywords: ['60.000', '60000'],
    explanation: 'Positives Working Capital zeigt solide kurzfristige Finanzierungsstruktur.',
    tags: ['Finanzierung', 'Working Capital', 'Rechnung']
  },
  {
    id: 'b-175', section: '7. Finanzierung, Marketing & Führung', title: '4 Ps des Marketing-Mix', difficulty: 'leicht', type: 'mc',
    question: 'Welche 4 Instrumente bilden den klassischen Marketing-Mix?',
    options: [
      'Product, Price, Place, Promotion',
      'Plan, Produce, Pay, Profit',
      'People, Process, Politics, Power',
      'Purchase, Pack, Post, Promote'
    ],
    correct: 0, explanation: 'Produkt-, Preis-, Distributions- und Kommunikationspolitik.',
    tags: ['Marketing I', 'Marketing-Mix']
  },
  {
    id: 'b-176', section: '7. Finanzierung, Marketing & Führung', title: 'STP-Prozess', difficulty: 'leicht', type: 'mc',
    question: 'Wofür steht STP im strategischen Marketing?',
    options: [
      'Segmentation, Targeting, Positioning',
      'Sales, Taxes, Profit',
      'Standard, Time, Price',
      'Service, Team, Product'
    ],
    correct: 0, explanation: 'Markt segmentieren → Zielsegmente auswählen → Angebot positionieren.',
    tags: ['Marketing I', 'STP']
  },
  {
    id: 'b-177', section: '7. Finanzierung, Marketing & Führung', title: 'USP (Unique Selling Proposition)', difficulty: 'leicht', type: 'mc',
    question: 'Was ist ein USP?',
    options: [
      'Ein einzigartiges Verkaufsversprechen, das sich klar von Wettbewerbern abhebt',
      'Ein gesetzliches Gütesiegel',
      'Der niedrigste mögliche Einkaufspreis',
      'Eine interne Software'
    ],
    correct: 0, explanation: 'Der USP liefert dem Kunden den entscheidenden Kaufgrund.',
    tags: ['Marketing I', 'Positionierung']
  },
  {
    id: 'b-178', section: '7. Finanzierung, Marketing & Führung', title: 'Primär- vs. Sekundärforschung', difficulty: 'leicht', type: 'mc',
    question: 'Ein Unternehmen führt eigene Online-Umfragen unter 500 Kunden durch. Welche Art der Marktforschung ist das?',
    options: ['Primärforschung (Field Research)', 'Sekundärforschung (Desk Research)', 'Interne Revision', 'Bilanzanalyse'],
    correct: 0, explanation: 'Primärforschung erhebt neue Daten direkt am Markt.',
    tags: ['Marketing I', 'Marktforschung']
  },
  {
    id: 'b-179', section: '7. Finanzierung, Marketing & Führung', title: 'Produktlebenszyklus', difficulty: 'leicht', type: 'mc',
    question: 'In welcher Phase des Produktlebenszyklus erreicht der Umsatz typischerweise sein Maximum, während der Wettbewerb am intensivsten ist?',
    options: ['Reife- / Sättigungsphase', 'Einführungsphase', 'Ideenfindungsphase', 'Degenerationsphase'],
    correct: 0, explanation: 'In der Reife-/Sättigungsphase flacht das Wachstum ab und der Preisdruck steigt.',
    tags: ['Marketing I', 'Produktpolitik']
  },
  {
    id: 'b-180', section: '7. Finanzierung, Marketing & Führung', title: 'Skimming vs. Penetration', difficulty: 'mittel', type: 'mc',
    question: 'Ein neues Smartphone wird zunächst zu einem sehr hohen Preis eingeführt und später schrittweise günstiger. Welche Preisstrategie ist das?',
    options: ['Skimming-Strategie (Abschöpfungsstrategie)', 'Penetrations-Strategie', 'Dumping-Strategie', 'Kostenlos-Strategie'],
    correct: 0, explanation: 'Skimming schöpft zuerst hohe Zahlungsbereitschaft ab; Penetration startet niedrig für schnelle Marktanteile.',
    tags: ['Marketing II', 'Preispolitik']
  },
  {
    id: 'b-181', section: '7. Finanzierung, Marketing & Führung', title: 'Preisdifferenzierung', difficulty: 'leicht', type: 'mc',
    question: 'Ein Kino verlangt dienstags günstigere Eintrittspreise als samstags. Welche Form der Preisdifferenzierung liegt vor?',
    options: ['Zeitliche Preisdifferenzierung', 'Räumliche Preisdifferenzierung', 'Personelle Preisdifferenzierung', 'Mengenmäßige Preisdifferenzierung'],
    correct: 0, explanation: 'Unterschiedliche Preise je nach Wochentag/Tageszeit = zeitliche Preisdifferenzierung.',
    tags: ['Marketing II', 'Preispolitik']
  },
  {
    id: 'b-182', section: '7. Finanzierung, Marketing & Führung', title: 'AIDA-Modell', difficulty: 'leicht', type: 'mc',
    question: 'Wofür steht das „D“ im AIDA-Werbewirkungsmodell?',
    options: ['Desire (Kaufwunsch / Verlangen)', 'Distribution', 'Design', 'Discount'],
    correct: 0, explanation: 'Attention → Interest → Desire → Action.',
    tags: ['Marketing II', 'Kommunikation']
  },
  {
    id: 'b-183', section: '7. Finanzierung, Marketing & Führung', title: 'Direkter vs. indirekter Vertrieb', difficulty: 'leicht', type: 'mc',
    question: 'Ein Hersteller verkauft seine Schuhe ausschließlich über einen eigenen Online-Shop direkt an Endkunden. Welcher Vertriebsweg ist das?',
    options: ['Direkter Vertrieb', 'Indirekter Vertrieb über Großhandel', 'Multi-Level-Handel', 'Kommissionsgeschäft'],
    correct: 0, explanation: 'Kein zwischengeschalteter Handel = direkter Vertrieb.',
    tags: ['Marketing II', 'Distribution']
  },
  {
    id: 'b-184', section: '7. Finanzierung, Marketing & Führung', title: '7 Ps im Dienstleistungsmarketing', difficulty: 'mittel', type: 'mc',
    question: 'Welche 3 Ps erweitern den Marketing-Mix speziell bei Dienstleistungen?',
    options: [
      'People, Process, Physical Evidence',
      'Profit, Patent, Politics',
      'Paper, Pen, Phone',
      'Packaging, Pallet, Port'
    ],
    correct: 0, explanation: 'Personal, Prozessqualität und physisches Umfeld sind bei Dienstleistungen entscheidend.',
    tags: ['Marketing II', 'Dienstleistungen']
  },
  {
    id: 'b-185', section: '7. Finanzierung, Marketing & Führung', title: 'Marktanteil berechnen', difficulty: 'mittel', type: 'text',
    question: 'Das gesamte Marktvolumen beträgt 20 Mio. €. Unternehmen X erzielt 5 Mio. € Umsatz, der stärkste Konkurrent 10 Mio. €. Berechnen Sie den absoluten und den relativen Marktanteil von X.',
    placeholder: 'absolut = ... %, relativ = ...',
    answer: 'Absoluter Marktanteil = 5 / 20 = 25 %. Relativer Marktanteil = 25 % / 50 % = 0,5.',
    acceptedKeywords: ['25', '0,5', '0.5'],
    explanation: 'Relativer Marktanteil = eigener Anteil / Anteil des stärksten Wettbewerbers.',
    tags: ['Marketing I', 'Kennzahlen', 'Rechnung']
  },
  {
    id: 'b-186', section: '7. Finanzierung, Marketing & Führung', title: 'B2B Buying Center', difficulty: 'mittel', type: 'mc',
    question: 'Wer entscheidet im B2B-Buying-Center als „Gatekeeper“?',
    options: [
      'Personen, die den Informationsfluss zu den Entscheidern filtern oder steuern (z. B. Assistenz, Einkauf)',
      'Immer der Endkunde im Supermarkt',
      'Der Hausmeister',
      'Nur der Finanzamt-Prüfer'
    ],
    correct: 0, explanation: 'Rollen im Buying Center: Initiator, Nutzer, Beeinflusser, Entscheider, Einkäufer, Gatekeeper.',
    tags: ['Marketing I', 'B2B']
  },
  {
    id: 'b-187', section: '7. Finanzierung, Marketing & Führung', title: 'Corporate Identity (CI)', difficulty: 'leicht', type: 'mc',
    question: 'Aus welchen 3 Säulen besteht die Corporate Identity?',
    options: [
      'Corporate Design, Corporate Communication, Corporate Behavior',
      'Logo, Preis, Rabatt',
      'Bilanz, GuV, Anhang',
      'Vorstand, Aufsichtsrat, Hauptversammlung'
    ],
    correct: 0, explanation: 'Erscheinungsbild, Kommunikation und gelebtes Verhalten.',
    tags: ['Marketing II', 'CI']
  },
  {
    id: 'b-188', section: '7. Finanzierung, Marketing & Führung', title: 'Aufbau- vs. Ablauforganisation', difficulty: 'leicht', type: 'mc',
    question: 'Was regelt die Aufbauorganisation?',
    options: [
      'Die statische Struktur: Stellen, Abteilungen, Hierarchie und Weisungsbefugnisse',
      'Die minutengenaue Reihenfolge eines Montageprozesses',
      'Die Lieferzeiten der Spedition',
      'Die Urlaubsvertretung am Dienstag'
    ],
    correct: 0, explanation: 'Aufbau = Struktur (Wer macht was?); Ablauf = Prozesse (Wann und wie?).',
    tags: ['Führung & Organisation', 'Organisation']
  },
  {
    id: 'b-189', section: '7. Finanzierung, Marketing & Führung', title: 'Einlinien- vs. Mehrliniensystem', difficulty: 'mittel', type: 'mc',
    question: 'Welcher Vorteil kennzeichnet das Einliniensystem?',
    options: [
      'Eindeutige Unterstellungsverhältnisse und klare Verantwortung (keine widersprüchlichen Weisungen)',
      'Kürzeste Kommunikationswege ohne Dienstweg',
      'Jeder Mitarbeiter hat 5 Vorgesetzte',
      'Keine Hierarchie'
    ],
    correct: 0, explanation: 'Jede Stelle hat genau einen Vorgesetzten.',
    tags: ['Führung & Organisation', 'Leitungssysteme']
  },
  {
    id: 'b-190', section: '7. Finanzierung, Marketing & Führung', title: 'Stabsstelle', difficulty: 'leicht', type: 'mc',
    question: 'Welche Befugnis hat eine klassische Stabsstelle (z. B. Rechtsabteilung)?',
    options: [
      'Beratungs- und Informationsfunktion ohne eigene Weisungsbefugnis gegenüber der Linie',
      'Volle Disziplinargewalt über alle Abteilungen',
      'Alleinige Prokura',
      'Keine Aufgaben'
    ],
    correct: 0, explanation: 'Stäbe entlasten und beraten die Leitung.',
    tags: ['Führung & Organisation', 'Stab-Linie']
  },
  {
    id: 'b-191', section: '7. Finanzierung, Marketing & Führung', title: 'Matrixorganisation', difficulty: 'mittel', type: 'text',
    question: 'Nennen Sie einen Vorteil und einen Nachteil einer Matrixorganisation.',
    placeholder: 'Vorteil: ..., Nachteil: ...',
    answer: 'Vorteil: Hohe Flexibilität, Bündelung von Fach- und Produkt-/Projektkompetenz, kurze Wege. Nachteil: Gefahr von Kompetenzkonflikten durch Doppelunterstellung und hoher Abstimmungsaufwand.',
    acceptedKeywords: ['Flexibilität', 'Kompetenzkonflikt', 'Doppelunterstellung', 'Abstimmung'],
    explanation: 'Zwei gleichberechtigte Dimensionen (z. B. Funktion × Produkt) kreuzen sich.',
    tags: ['Führung & Organisation', 'Matrix']
  },
  {
    id: 'b-192', section: '7. Finanzierung, Marketing & Führung', title: 'Funktionale vs. divisionale Organisation', difficulty: 'mittel', type: 'mc',
    question: 'Ein Konzern gliedert sich in die Sparten „PKW“, „Nutzfahrzeuge“ und „Finanzdienstleistungen“. Welche Organisationsform ist das?',
    options: ['Divisionale Organisation (Spartenorganisation)', 'Funktionale Organisation', 'Einzelunternehmen', 'Reine Projektorganisation'],
    correct: 0, explanation: 'Gliederung nach Objekten/Produkten/Regionen = divisional.',
    tags: ['Führung & Organisation', 'Gliederung']
  },
  {
    id: 'b-193', section: '7. Finanzierung, Marketing & Führung', title: 'Führungsstile nach Lewin', difficulty: 'leicht', type: 'mc',
    question: 'Welcher Führungsstil nach Kurt Lewin lässt Mitarbeitenden maximale Freiheit ohne Vorgaben oder Kontrolle?',
    options: ['Laissez-faire-Führungsstil', 'Autoritärer Führungsstil', 'Kooperativer Führungsstil', 'Transaktionaler Führungsstil'],
    correct: 0, explanation: 'Lewin unterscheidet autoritär, kooperativ/demokratisch und laissez-faire.',
    tags: ['Führung & Organisation', 'Führungsstile']
  },
  {
    id: 'b-194', section: '7. Finanzierung, Marketing & Führung', title: 'Situatives Führen (Hersey & Blanchard)', difficulty: 'mittel', type: 'mc',
    question: 'Wovon hängt beim situativen Führungsmodell nach Hersey & Blanchard der optimale Führungsstil ab?',
    options: [
      'Vom aufgabenbezogenen Reifegrad (Fähigkeit und Motivation/Bereitschaft) der Mitarbeitenden',
      'Vom Alter des Gebäudes',
      'Vom Aktienkurs',
      'Von der Rechtsform'
    ],
    correct: 0, explanation: 'Niedriger Reifegrad → Unterweisen; hoher Reifegrad → Delegieren.',
    tags: ['Führung & Organisation', 'Führungsmodelle']
  },
  {
    id: 'b-195', section: '7. Finanzierung, Marketing & Führung', title: 'Management by Objectives (MbO)', difficulty: 'leicht', type: 'mc',
    question: 'Was steht im Mittelpunkt von Management by Objectives (MbO)?',
    options: [
      'Gemeinsame Vereinbarung messbarer Ziele mit Freiraum bei der Umsetzung',
      'Eingreifen nur im Notfall',
      'Detailkontrolle jedes Arbeitsschritts',
      'Abschaffung aller Ziele'
    ],
    correct: 0, explanation: 'MbO motiviert durch klare Zielvereinbarungen und Eigenverantwortung.',
    tags: ['Führung & Organisation', 'Management-Techniken']
  },
  {
    id: 'b-196', section: '7. Finanzierung, Marketing & Führung', title: 'Herzbergs Zwei-Faktoren-Theorie', difficulty: 'mittel', type: 'text',
    question: 'Unterscheiden Sie Hygienefaktoren und Motivatoren nach Herzberg und geben Sie je 2 Beispiele.',
    placeholder: 'Hygienefaktoren: ..., Motivatoren: ...',
    answer: 'Hygienefaktoren (z. B. Gehalt, Arbeitsplatzsicherheit, Arbeitsbedingungen) verhindern Unzufriedenheit, motivieren aber nicht dauerhaft. Motivatoren (z. B. Anerkennung, Verantwortung, interessante Aufgabe, Aufstieg) schaffen echte Zufriedenheit.',
    acceptedKeywords: ['Unzufriedenheit', 'Zufriedenheit', 'Gehalt', 'Anerkennung', 'Verantwortung'],
    explanation: 'Nur Motivatoren führen zu intrinsischer Leistungsbereitschaft.',
    tags: ['Führung & Organisation', 'Motivation']
  },
  {
    id: 'b-197', section: '7. Finanzierung, Marketing & Führung', title: 'Transaktionale vs. transformationale Führung', difficulty: 'mittel', type: 'mc',
    question: 'Was kennzeichnet transformationale Führung?',
    options: [
      'Inspiration durch Vision, Vorbildfunktion, intellektuelle Anregung und individuelle Förderung',
      'Reiner Austausch von Arbeitszeit gegen Bonus',
      'Vermeidung jeder Veränderung',
      'Strenge Bestrafung bei Fehlern'
    ],
    correct: 0, explanation: 'Transformational = Werte/Vision/Sinn; Transaktional = Leistung gegen Belohnung.',
    tags: ['Führung & Organisation', 'Führung']
  },
  {
    id: 'b-198', section: '7. Finanzierung, Marketing & Führung', title: 'Kongruenzprinzip', difficulty: 'mittel', type: 'mc',
    question: 'Was besagt das Kongruenzprinzip bei der Stellengestaltung?',
    options: [
      'Aufgabe, Kompetenz und Verantwortung einer Stelle müssen deckungsgleich sein',
      'Alle Mitarbeitenden müssen dasselbe verdienen',
      'Jede Abteilung muss gleich groß sein',
      'Es darf keine Stellvertreter geben'
    ],
    correct: 0, explanation: 'Wer Verantwortung trägt, braucht auch die entsprechenden Entscheidungskompetenzen.',
    tags: ['Führung & Organisation', 'Organisation']
  },
  {
    id: 'b-199', section: '7. Finanzierung, Marketing & Führung', title: 'Change Management (Lewin)', difficulty: 'leicht', type: 'mc',
    question: 'Welche 3 Phasen umfasst das Change-Management-Modell nach Kurt Lewin?',
    options: [
      'Unfreezing → Moving (Changing) → Refreezing',
      'Plan → Do → Check',
      'Start → Stop → Restart',
      'Input → Output → Profit'
    ],
    correct: 0, explanation: 'Auftauen bestehender Routinen → Verändern → Stabilisieren.',
    tags: ['Führung & Organisation', 'Change Management']
  },
  {
    id: 'b-200', section: '7. Finanzierung, Marketing & Führung', title: 'Leitungsspanne', difficulty: 'leicht', type: 'mc',
    question: 'Was bedeutet eine große Leitungsspanne in einem Unternehmen?',
    options: [
      'Einer Führungskraft sind viele Mitarbeitende direkt unterstellt (flache Hierarchie)',
      'Es gibt besonders viele Hierarchieebenen',
      'Die Arbeitszeit beträgt 60 Stunden',
      'Die Fabrikhalle ist besonders breit'
    ],
    correct: 0, explanation: 'Große Leitungsspanne → flache Hierarchien und kürzere Entscheidungswege.',
    tags: ['Führung & Organisation', 'Organisation']
  }
];

const BWL_DIFF_MAP = { leicht: 'Leicht', mittel: 'Mittel', schwer: 'Schwer' };
const BWL_DIFF_LEVEL_MAP = { leicht: 1, easy: 1, mittel: 2, medium: 2, schwer: 3, hard: 3 };

const BWL_SECTION_META = {
  '1. Ökonomie & Grundlagen': {
    sourceRef: 'BWL_Einf._Ökonomie_I.pdf · BWL_Einf._Ökonomie_II.pdf · BWL_Einf._Ökonomie_Übung.pdf',
    examRelevance: 'high',
    commonMistakes: [
      'Maximalprinzip (fixer Input) und Minimalprinzip (fixer Output) verwechseln.',
      'Wirtschaftlichkeit (Ertrag/Aufwand, einheitenlos) mit Produktivität (Outputmenge/Inputmenge) verwechseln.'
    ],
    defaultHints: [
      'Prüfe zuerst, ob Input oder Output fest vorgegeben ist (Ökonomisches Prinzip).',
      'Achte bei Kennzahlen auf die Einheiten: Mengen → Produktivität, Euro → Wirtschaftlichkeit, % → Rentabilität.'
    ]
  },
  '2. Privat vs. Öffentlich & Rechtsformen': {
    sourceRef: 'BWL_Privat_Öffl_I.pdf · BWL_Privat_Öff_II.pdf',
    examRelevance: 'high',
    commonMistakes: [
      'Regiebetrieb (unselbstständig, im Haushalt) mit Eigenbetrieb (Sondervermögen) oder AöR (eigene Rechtspersönlichkeit) verwechseln.',
      'Bei der KG die Haftung von Komplementär (unbeschränkt) und Kommanditist (beschränkt auf Einlage) vertauschen.'
    ],
    defaultHints: [
      'Unterscheide Erwerbswirtschaftliches Prinzip (Privat) vs. Bedarfsdeckung/Daseinsvorsorge (Öffentlich).',
      'Prüfe rechtliche Selbstständigkeit, Haftung und Mindestkapital der Rechtsform.'
    ]
  },
  '3. Ziele, Standort & Strategie': {
    sourceRef: 'BWL_Strategie.pdf · 23_10_2026_BWL_Musikschule_SMART.pptx · BWL_Übung_Standortanalyse_-_Shanghai.pptx',
    examRelevance: 'high',
    commonMistakes: [
      'Bei PESTEL politische (P) und rechtliche (L) Faktoren nicht sauber trennen.',
      'Bei der Nutzwertanalyse vergessen, die Gewichte mit den Punkten zu multiplizieren und aufzusummieren.'
    ],
    defaultHints: [
      'SMART: Spezifisch, Messbar, Akzeptiert/Attraktiv, Realistisch, Terminiert.',
      'PESTEL = Makroumfeld (Political, Economic, Social, Technological, Ecological, Legal); SWOT = Intern (S/W) × Extern (O/T).'
    ]
  },
  '4. Produktion & Break-Even': {
    sourceRef: 'BWL_Produktion_VL.pdf · BWL_Produktion_Übung.pdf · BWL_Produktion_Übung_Lösung.pdf',
    examRelevance: 'high',
    commonMistakes: [
      'Break-Even-Menge mit Stückdeckungsbeitrag verwechseln: x_BEP = K_f / (p - k_v).',
      'Bei Engpassplanung nach absolutem statt nach relativem Deckungsbeitrag (db / Engpassminute) priorisieren.'
    ],
    defaultHints: [
      'Berechne zuerst den Stückdeckungsbeitrag db = p − k_v.',
      'Setze für den Break-Even-Punkt Erlös = Gesamtkosten: p · x = K_f + k_v · x.'
    ]
  },
  '5. Lager & Logistik': {
    sourceRef: 'BWL_Lager_Logistik.pdf · BWL_Lager_Logistik_Übung_Lösung.pdf · ABC-Analyse Transkript (HHOMvSEFfyU)',
    examRelevance: 'high',
    commonMistakes: [
      'Bei der ABC-Analyse nach Stückzahl statt nach wertmäßigem Verbrauchsanteil (Menge × Preis) klassifizieren.',
      'In der Andler-Formel den Lagerhaltungskostensatz (z + l) als Prozentzahl statt als Dezimalzahl (z. B. 0,20) einsetzen.'
    ],
    defaultHints: [
      'ABC-Analyse: Zuerst Verbrauchswert = Menge × Preis berechnen, absteigend sortieren, kumulierte %-Anteile bilden.',
      'Andler-Formel: x_opt = √((2 · M · K_B) / (p · (z + l))).'
    ]
  },
  '6. Rechnungswesen & Controlling': {
    sourceRef: 'BWL_ReWe_Controlling (Vorlesungsfolien) · 07_Prozessmanagement_26_1_2.pdf',
    examRelevance: 'medium',
    commonMistakes: [
      'Aktivtausch/Passivtausch (Bilanzsumme unverändert) mit Bilanzverlängerung/-verkürzung verwechseln.',
      'Herstellkosten (inkl. MGK + FGK) mit Selbstkosten (inkl. VerwGK + VertrGK) verwechseln.'
    ],
    defaultHints: [
      'Bilanz: Aktiva = Mittelverwendung (AV + UV), Passiva = Mittelherkunft (EK + FK).',
      'Zuschlagskalkulation: MEK + MGK + FEK + FGK = HK; HK + VerwGK + VertrGK = SK.'
    ]
  },
  '7. Finanzierung, Marketing & Führung': {
    sourceRef: 'BWL_FIN_VL.pdf · BWL_Marketing_VLI.pdf · BWL_Marketing_VLII.pdf · Einfluss_auf_den_Betrieblichen_Zielbildungsprozess.pdf',
    examRelevance: 'high',
    commonMistakes: [
      'Außen- vs. Innenfinanzierung mit Eigen- vs. Fremdfinanzierung vermischen.',
      'Bei den 4 Ps (Product, Price, Place, Promotion) Place (Distributionspolitik) mit Standort verwechseln.'
    ],
    defaultHints: [
      'Finanzierungsmatrix: Rechtsstellung (EK vs. FK) × Mittelherkunft (Außen vs. Innen).',
      'Marketing-Mix: 4 Ps (Product, Price, Place, Promotion); Führung: Einlinien- vs. Mehrliniensystem.'
    ]
  }
};

BWL_EXERCISES.forEach((e) => {
  const rawDiff = String(e.difficulty || '').toLowerCase();
  const secMeta = BWL_SECTION_META[e.section] || {};
  e.kind = e.kind || 'theory';
  e.qType = e.qType || e.type || 'text';
  e.description = e.description || e.question || '';
  e.difficulty = BWL_DIFF_MAP[rawDiff] || e.difficulty || 'Mittel';
  e.difficultyLevel = e.difficultyLevel || BWL_DIFF_LEVEL_MAP[rawDiff] || 2;
  e.correctIndices = Array.isArray(e.correctIndices)
    ? e.correctIndices
    : (typeof e.correct === 'number' ? [e.correct] : []);
  e.sampleAnswer = e.sampleAnswer || e.answer || '';
  e.className = e.className || 'BWL';
  e.category = e.category || e.section || 'BWL';
  e.options = e.options || [];
  e.tags = Array.isArray(e.tags) ? e.tags : [];
  e.sourceRef = e.sourceRef || secMeta.sourceRef || '9015_Betriebswirtschaftslehre';
  e.examRelevance = e.examRelevance || secMeta.examRelevance || 'medium';
  e.hints = Array.isArray(e.hints) && e.hints.length > 0
    ? e.hints
    : [
        e.hint || (secMeta.defaultHints && secMeta.defaultHints[0]) || 'Siehe BWL-Lernzettel & Vorlesungsfolien.',
        (secMeta.defaultHints && secMeta.defaultHints[1]) || 'Prüfe die passende Formel bzw. Definition aus dem Skript.'
      ];
  e.hint = e.hint || e.hints[0];
  e.workedSolution = e.workedSolution || e.explanation || e.sampleAnswer || 'Siehe Musterlösung.';
  e.commonMistakes = Array.isArray(e.commonMistakes) && e.commonMistakes.length > 0
    ? e.commonMistakes
    : (secMeta.commonMistakes || ['Fachbegriffe und Formeln sauber abgrenzen.']);
  e.signature = e.signature || (e.qType === 'mc' ? 'Multiple-Choice' : 'Freitext- / Rechenaufgabe');
  e.mainRequirement = e.mainRequirement || (e.qType === 'mc'
    ? 'Wähle die fachlich zutreffende Antwort.'
    : 'Begründe bzw. berechne mit den passenden BWL-Kennzahlen und Formeln.');
});

const BWL_CARD_COLORS = ['blue', 'purple', 'green', 'yellow', 'red'];
const BWL_CHEATSHEET_CARDS = BWL_CARDS.map((c, idx) => ({
  ...c,
  badge: c.badge || `Modul ${idx + 1}`,
  badgeColor: c.badgeColor || BWL_CARD_COLORS[idx % BWL_CARD_COLORS.length],
  htmlBefore: c.htmlBefore || `<div class="text-xs text-ide-muted space-y-1.5 mb-3">${c.content || ''}</div>`,
  code: c.code || c.subtitle || c.title,
}));

function bwlById(id) {
  const found = BWL_EXERCISES.find((e) => e.id === id);
  if (!found) throw new Error(`BWL exercise not found: ${id}`);
  return found;
}

const BWL_SECTIONS = [
  '1. Ökonomie & Grundlagen',
  '2. Privat vs. Öffentlich & Rechtsformen',
  '3. Ziele, Standort & Strategie',
  '4. Produktion & Break-Even',
  '5. Lager & Logistik',
  '6. Rechnungswesen & Controlling',
  '7. Finanzierung, Marketing & Führung'
];

const BWL_CHECKS = [
  { id: 'b-e1', number: 1, difficulty: 'Leicht', diffColor: 'green', title: 'BWL-Check 1: Ökonomie I (Prinzipien & Kennzahlen)', timeMinutes: 25, description: 'Ökonomisches Prinzip, Produktivität, Wirtschaftlichkeit, Rentabilität & Bedarf.', tasks: ['b-1', 'b-2', 'b-3', 'b-4', 'b-5', 'b-6'].map(bwlById) },
  { id: 'b-e2', number: 2, difficulty: 'Leicht', diffColor: 'green', title: 'BWL-Check 2: Ökonomie II (Märkte & VWL)', timeMinutes: 25, description: 'Marktgleichgewicht, Marktformen, Preiselastizität, BIP & öffentliche Güter.', tasks: ['b-13', 'b-14', 'b-15', 'b-16', 'b-17', 'b-19'].map(bwlById) },
  { id: 'b-e3', number: 3, difficulty: 'Mittel', diffColor: 'yellow', title: 'BWL-Check 3: Privat vs. Öffentlicher Sektor', timeMinutes: 25, description: 'Daseinsvorsorge, Regie-/Eigenbetrieb, AöR, Privatisierung, PPP & Doppik.', tasks: ['b-29', 'b-30', 'b-31', 'b-32', 'b-33', 'b-34'].map(bwlById) },
  { id: 'b-e4', number: 4, difficulty: 'Mittel', diffColor: 'yellow', title: 'BWL-Check 4: Rechtsformen', timeMinutes: 25, description: 'Einzelunternehmen, OHG/KG, GmbH, UG, AG & GmbH & Co. KG.', tasks: ['b-36', 'b-37', 'b-38', 'b-39', 'b-40', 'b-41'].map(bwlById) },
  { id: 'b-e5', number: 5, difficulty: 'Mittel', diffColor: 'yellow', title: 'BWL-Check 5: Ziele, SMART & Standort', timeMinutes: 25, description: 'SMART-Regel, Zielbeziehungen, Standortfaktoren & Nutzwertanalyse.', tasks: ['b-55', 'b-56', 'b-57', 'b-59', 'b-60', 'b-61'].map(bwlById) },
  { id: 'b-e6', number: 6, difficulty: 'Mittel', diffColor: 'yellow', title: 'BWL-Check 6: Strategie (SWOT, PESTEL, Porter, BCG)', timeMinutes: 25, description: 'SWOT-Matrix, PESTEL, Porters 5 Forces, Ansoff & BCG-Portfolio.', tasks: ['b-63', 'b-64', 'b-65', 'b-67', 'b-69', 'b-72'].map(bwlById) },
  { id: 'b-e7', number: 7, difficulty: 'Schwer', diffColor: 'red', section: '4', title: 'BWL-Check 7: Produktion & Break-Even', timeMinutes: 25, description: 'Kostenfunktionen, Deckungsbeitrag, Break-Even-Menge & Engpassplanung.', tasks: ['b-85', 'b-86', 'b-87', 'b-89', 'b-91', 'b-92'].map(bwlById) },
  { id: 'b-e8', number: 8, difficulty: 'Mittel', diffColor: 'yellow', title: 'BWL-Check 8: Lager & Logistik', timeMinutes: 25, description: 'ABC/XYZ-Analyse, Andler-Formel, Meldebestand & Lagerkennzahlen.', tasks: ['b-114', 'b-115', 'b-117', 'b-118', 'b-121', 'b-123'].map(bwlById) },
  { id: 'b-e9', number: 9, difficulty: 'Mittel', diffColor: 'yellow', title: 'BWL-Check 9: Externes ReWe (Bilanz & GuV)', timeMinutes: 25, description: 'Bilanzaufbau, Bilanzbewegungen, GuV, GoB & Abschreibungen.', tasks: ['b-139', 'b-140', 'b-141', 'b-142', 'b-143', 'b-153'].map(bwlById) },
  { id: 'b-e10', number: 10, difficulty: 'Schwer', diffColor: 'red', title: 'BWL-Check 10: KLR & Controlling', timeMinutes: 25, description: 'Kostenarten, BAB, Zuschlagskalkulation, Controlling & Balanced Scorecard.', tasks: ['b-144', 'b-145', 'b-146', 'b-148', 'b-149', 'b-151'].map(bwlById) },
  { id: 'b-e11', number: 11, difficulty: 'Schwer', diffColor: 'red', title: 'BWL-Check 11: Finanzierung & Investition', timeMinutes: 25, description: 'Finanzierungsarten, Leverage-Effekt, Liquidität & Kapitalwert (NPV).', tasks: ['b-165', 'b-166', 'b-167', 'b-168', 'b-170', 'b-171'].map(bwlById) },
  { id: 'b-e12', number: 12, difficulty: 'Mittel', diffColor: 'yellow', title: 'BWL-Check 12: Marketing & Führung', timeMinutes: 25, description: 'STP, 4 Ps, Aufbauorganisation, Führungsstile & Motivation.', tasks: ['b-175', 'b-180', 'b-182', 'b-188', 'b-191', 'b-196'].map(bwlById) }
];

const BWL_KLAUSUREN = [
  { id: 'b-k1', index: 1, level: 3, tag: 'B-01', title: 'Probeklausur 1: Grundlagen, Rechtsformen & Strategie', timeMinutes: 60, description: 'Ökonomie, Elastizität, Privatisierung, GmbH, SMART, Nutzwertanalyse & SWOT.', tasks: ['b-1', 'b-3', 'b-15', 'b-32', 'b-38', 'b-56', 'b-61', 'b-64'].map(bwlById) },
  { id: 'b-k2', index: 2, level: 5, tag: 'B-02', title: 'Probeklausur 2: Produktion, Logistik & KLR', timeMinutes: 60, description: 'Break-Even, Engpassplanung, Andler-Formel, Meldebestand, BAB & Kalkulation.', tasks: ['b-85', 'b-91', 'b-117', 'b-118', 'b-121', 'b-145', 'b-146', 'b-149'].map(bwlById) },
  { id: 'b-k3', index: 3, level: 7, tag: 'B-03', title: 'Probeklausur 3: Bilanz, Finanzierung & Investition', timeMinutes: 60, description: 'Bilanzbewegungen, Controlling, Leverage-Effekt, Liquidität & NPV.', tasks: ['b-140', 'b-142', 'b-151', 'b-153', 'b-166', 'b-167', 'b-170', 'b-171'].map(bwlById) },
  { id: 'b-k4', index: 4, level: 7, tag: 'B-04', title: 'Probeklausur 4: Öffentlicher Sektor, Marketing & Führung', timeMinutes: 60, description: 'Eigenbetrieb, New Public Management, Marketing-Mix, Organisation & Führung.', tasks: ['b-30', 'b-35', 'b-175', 'b-180', 'b-185', 'b-191', 'b-194', 'b-196'].map(bwlById) },
  { id: 'b-k5', index: 5, level: 9, tag: 'B-05', title: 'Probeklausur 5: Rechenintensive Klausur (Mix)', timeMinutes: 60, description: 'Kennzahlen, Gleichgewichtspreis, Break-Even, Lager, Kalkulation & Investition.', tasks: ['b-4', 'b-5', 'b-28', 'b-86', 'b-99', 'b-112', 'b-162', 'b-174'].map(bwlById) },
  { id: 'b-k6', index: 6, level: 10, tag: 'B-06', title: 'Probeklausur 6: Gesamtklausur BWL (Alle Module)', timeMinutes: 60, description: 'Querschnitt über alle 12 BWL-Module auf vollem Klausurniveau.', tasks: ['b-19', 'b-40', 'b-66', 'b-85', 'b-117', 'b-145', 'b-171', 'b-196'].map(bwlById) }
];

const BWL_SHEETS = [
  { id: 'b-s1', tabLabel: 'Üb 01', title: 'Übung 1: Einführung in die Ökonomie', summary: 'Ökonomisches Prinzip, Produktivität, Wirtschaftlichkeit, Rentabilität, Opportunitätskosten & Gleichgewicht.', tasks: ['b-1', 'b-2', 'b-3', 'b-4', 'b-5', 'b-11', 'b-15', 'b-28'].map(bwlById) },
  { id: 'b-s2', tabLabel: 'Üb 02', title: 'Übung 2: Privatwirtschaft vs. Öffentlicher Sektor & Rechtsformen', summary: 'Daseinsvorsorge, Eigenbetrieb, Privatisierung, NPM, OHG/KG, UG & Rechtsformwahl.', tasks: ['b-29', 'b-30', 'b-32', 'b-35', 'b-37', 'b-39', 'b-42', 'b-51'].map(bwlById) },
  { id: 'b-s3', tabLabel: 'Üb 03', title: 'Übung 3: Ziele (SMART), Standortanalyse & Zielbildung', summary: 'SMART-Ziele, Zielbeziehungen, harte/weiche Standortfaktoren & Nutzwertanalyse.', tasks: ['b-55', 'b-56', 'b-57', 'b-59', 'b-60', 'b-61', 'b-62'].map(bwlById) },
  { id: 'b-s4', tabLabel: 'Üb 04', title: 'Übung 4: Strategische Analyse (SWOT, PESTEL, Porter, BCG)', summary: 'SWOT-Strategien, PESTEL, Porters 5 Forces, Ansoff-Matrix & BCG-Portfolio.', tasks: ['b-63', 'b-64', 'b-65', 'b-66', 'b-67', 'b-69', 'b-72', 'b-74'].map(bwlById) },
  { id: 'b-s5', tabLabel: 'Üb 05', title: 'Übung 5: Produktion & Break-Even-Analyse', summary: 'Kostenfunktionen, Deckungsbeitrag, Break-Even-Punkt, Engpassplanung & Fertigungstypen.', tasks: ['b-85', 'b-86', 'b-89', 'b-91', 'b-92', 'b-93', 'b-99', 'b-103', 'b-112'].map(bwlById) },
  { id: 'b-s6', tabLabel: 'Üb 06', title: 'Übung 6: Lager & Logistik (ABC/XYZ, Andler, Bestellpunkt)', summary: 'ABC/XYZ-Kombination, optimale Bestellmenge, Meldebestand & Lagerumschlag.', tasks: ['b-114', 'b-115', 'b-117', 'b-118', 'b-120', 'b-121', 'b-125', 'b-136'].map(bwlById) },
  { id: 'b-s7', tabLabel: 'Üb 07', title: 'Übung 7: Internes & Externes Rechnungswesen & Controlling', summary: 'Bilanz, GuV, Kostenarten/-stellen/-träger, Zuschlagskalkulation & Balanced Scorecard.', tasks: ['b-140', 'b-142', 'b-145', 'b-146', 'b-149', 'b-151', 'b-153', 'b-162'].map(bwlById) },
  { id: 'b-s8', tabLabel: 'Üb 08', title: 'Übung 8: Finanzierung & Investitionsrechnung', summary: 'Finanzierungsmatrix, Leverage-Effekt, Liquiditätsgrade, statische & dynamische Verfahren.', tasks: ['b-165', 'b-166', 'b-167', 'b-169', 'b-170', 'b-171', 'b-173', 'b-174'].map(bwlById) },
  { id: 'b-s9', tabLabel: 'Üb 09', title: 'Übung 9: Marketing I/II & Führung/Organisation', summary: 'STP, 4 Ps, Lebenszyklus, Preispolitik, Leitungssysteme, Führungsstile & Motivation.', tasks: ['b-175', 'b-180', 'b-182', 'b-185', 'b-188', 'b-191', 'b-194', 'b-196'].map(bwlById) }
];

const BWL_PROJECTS = [
  {
    id: 'b-p1',
    title: 'Klausur-Fokus 1: Alle BWL-Rechenformeln sicher beherrschen',
    subtitle: 'Kennzahlen, Break-Even, Andler, Kalkulation & Investitionsrechnung',
    bannerHtml: '<strong>Rechen-Tipp:</strong> Immer zuerst Formel hinschreiben (z. B. x<sub>BEP</sub> = K<sub>f</sub> / (p − k<sub>v</sub>)), Einheiten prüfen und Zwischenschritte angeben!',
    tasks: ['b-3', 'b-4', 'b-5', 'b-15', 'b-28', 'b-61', 'b-85', 'b-86', 'b-91', 'b-117', 'b-118', 'b-121', 'b-145', 'b-146', 'b-151', 'b-162', 'b-167', 'b-170', 'b-171', 'b-185'].map(bwlById)
  },
  {
    id: 'b-p2',
    title: 'Klausur-Fokus 2: Strategie, Rechtsformen & Öffentlicher Sektor',
    subtitle: 'Daseinsvorsorge, Gesellschaftsformen, SMART & Strategiematrizen',
    bannerHtml: '<strong>Merksatz:</strong> Formelle Privatisierung ändert nur die Rechtsform (100 % öffentlich); materielle Privatisierung überträgt Eigentum an Private.',
    tasks: ['b-30', 'b-32', 'b-35', 'b-38', 'b-40', 'b-42', 'b-56', 'b-64', 'b-66', 'b-67', 'b-72', 'b-74'].map(bwlById)
  },
  {
    id: 'b-p3',
    title: 'Klausur-Fokus 3: Marketing, Organisation & Personalführung',
    subtitle: '4 Ps, Leitungssysteme, Lewin, Herzberg & Change Management',
    bannerHtml: '<strong>Praxis-Regel:</strong> Bei Herzberg verhindern Hygienefaktoren nur Unzufriedenheit — echte Zufriedenheit entsteht erst durch Motivatoren!',
    tasks: ['b-175', 'b-177', 'b-180', 'b-181', 'b-182', 'b-186', 'b-188', 'b-191', 'b-192', 'b-194', 'b-196', 'b-199'].map(bwlById)
  }
];

if (typeof SubjectRegistry !== 'undefined') {
  SubjectRegistry.register({
    id: 'bwl',
    name: 'Betriebswirtschaftslehre (BWL)',
    shortName: 'BWL',
    icon: '📊',
    mode: 'theory-quiz',
    hasPyramids: false,
    navLabels: { exams: 'BWL-Checks', sheets: 'Übungsblätter', projects: 'Klausur-Fokus' },
    hero: {
      cheatsheetTitle: 'Betriebswirtschaftslehre (BWL) — Lernzettel',
      cheatsheetSub: 'Ökonomie, Rechtsformen, Strategie, Produktion, Logistik, ReWe, Finanzierung, Marketing & Führung.',
      exercisesTitle: 'BWL — 200 Übungsaufgaben mit Tags',
      exercisesSub: 'Alle 12 BWL-Module als Multiple-Choice-, Rechen- und Transferaufgaben mit Musterlösung.',
      examsTitle: 'BWL — 12 Kurz-Checks (25 Min)',
      examsSub: 'Je ein kompakter Modul-Check zu jedem der 12 BWL-Themenblöcke.',
      klausurenTitle: 'BWL — 6 Probeklausuren (60 Min)',
      klausurenSub: 'Je 8 prüfungsnahe Aufgaben inkl. Rechen-Mix und Gesamtklausur.',
      sheetsTitle: 'BWL — 9 Übungsblätter',
      sheetsSub: 'Thematisch gebündelte Aufgaben von Einführung Ökonomie bis Marketing & Führung.',
      projectsTitle: 'BWL — 3 Klausur-Fokus-Sets',
      projectsSub: 'Gezielte Schwerpunkte: Rechenformeln, Strategie/Rechtsformen & Marketing/Führung.',
    },
    subtitle: 'Ökonomie, Rechtsformen, Strategie, Produktion, Logistik, ReWe, Finanzierung, Marketing & Führung',
    description: 'Alle 12 BWL-Module mit Vorlesungsfolien, 200 Übungsaufgaben, 12 BWL-Checks (25 Min), 6 Probeklausuren, 9 Übungsblättern & 200 Karteikarten.',
    heroStats: [
      '200 Übungen',
      '12 BWL-Checks (25 Min)',
      '6 Probeklausuren',
      '9 Übungsblätter',
      '200 Karteikarten',
      '12 Vorlesungen'
    ],
    getCheatsheetCards: () => BWL_CHEATSHEET_CARDS,
    getCheatsheet: () => BWL_CHEATSHEET_CARDS,
    getExercises: () => BWL_EXERCISES,
    getExerciseSections: () => [
      { id: 'all', label: 'Alle (200)', icon: '📚' },
      { id: '1. Ökonomie & Grundlagen', label: 'Ökonomie', icon: '⚖️' },
      { id: '2. Privat vs. Öffentlich & Rechtsformen', label: 'Rechtsformen', icon: '🏛️' },
      { id: '3. Ziele, Standort & Strategie', label: 'Strategie', icon: '🧭' },
      { id: '4. Produktion & Break-Even', label: 'Produktion', icon: '🏭' },
      { id: '5. Lager & Logistik', label: 'Logistik', icon: '📦' },
      { id: '6. Rechnungswesen & Controlling', label: 'ReWe & KLR', icon: '🧾' },
      { id: '7. Finanzierung, Marketing & Führung', label: 'Finanz & Mktg', icon: '📈' },
    ],
    getExamGroups: () => [{
      id: 'b-all',
      number: 1,
      title: 'BWL-Checks (12 Sets à 25 Min)',
      subtitle: 'Je ein Kurz-Check zu allen 12 BWL-Modulen',
      icon: '📊'
    }],
    getExamsByGroup: () => BWL_CHECKS,
    getById: bwlById,
    getSections: () => BWL_SECTIONS,
    getChecks: () => BWL_CHECKS,
    getKlausuren: () => BWL_KLAUSUREN,
    getSheets: () => BWL_SHEETS,
    getProjects: () => BWL_PROJECTS,
    getFlashcards: () => (typeof BWL_FLASHCARDS !== 'undefined' ? BWL_FLASHCARDS : [])
  });
}
