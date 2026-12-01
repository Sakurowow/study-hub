/* =========================================================================
   CORE/CHEATSHEET-ENHANCER.JS — KATEGORIEN & PRÜFUNGS-SPICKZETTEL (6 FÄCHER)
   Ergänzt alle 6 Fächer um prüfungsrelevante Kompakt-Karten und ordnet
   jeder Karte eine saubere Kategorie für Filter & Gruppierung zu.
   ========================================================================= */

(function (global) {
  'use strict';

  const EXTRA_CARDS = {
    'soop-java': [
      {
        category: 'Grundlagen & Typen',
        badge: 'Datentypen & Casting',
        badgeColor: 'blue',
        title: 'Primitive Typen, int-Division & Modulo-Tricks',
        code: `// Achtung int / int schneidet Nachkommastellen ab!
double falsch = 5 / 2;        // 2.0
double richtig = 5.0 / 2;     // 2.5  oder (double) a / b

// Runden auf 2 Nachkommastellen:
double r = Math.round(x * 100.0) / 100.0;
System.out.printf("%.2f%n", x);

// Modulo-Muster:
// n % 2 == 0       -> gerade
// n % 10           -> letzte Ziffer, n / 10 -> ohne letzte Ziffer
// (jahr % 4 == 0 && jahr % 100 != 0) || (jahr % 400 == 0) -> Schaltjahr`,
      },
      {
        category: 'Strings & Schleifen',
        badge: 'String & char',
        badgeColor: 'purple',
        title: 'Wichtigste String- & Character-Methoden',
        code: `String s = "Hallo";
s.length()                  // 5 (bei Arrays: arr.length ohne Klammern!)
s.charAt(0)                 // 'H'
s.substring(1, 4)           // "all" (Ende exklusiv)
s.equals("Hallo")           // IMMER .equals(), NIE == !
s.equalsIgnoreCase("hallo") // true
s.toLowerCase() / s.trim()
Character.isDigit(c) / Character.isLetter(c) / Character.toLowerCase(c)`,
      },
      {
        category: 'Arrays & Rekursion',
        badge: '2D-Matrix',
        badgeColor: 'green',
        title: '2D-Matrix-Muster & Diagonalen',
        code: `// 2D-Matrix durchlaufen (Zeilen i, Spalten j):
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        // Hauptdiagonale: i == j | Nebendiagonale: i + j == m.length - 1
    }
}`,
      },
      {
        category: 'Arrays & Rekursion',
        badge: 'Rekursion',
        badgeColor: 'green',
        title: 'Fakultät: Rekursiv vs. Iterativ (2 Wege)',
        code: `// === Weg 1: Rekursiv ===
int fakRek(int n) { return (n <= 1) ? 1 : n * fakRek(n - 1); }

// === Weg 2: Iterativ ===
int fakIter(int n) {
    int res = 1;
    for (int i = 2; i <= n; i++) res *= i;
    return res;
}`,
      },
      {
        category: 'OOP & Architektur',
        badge: 'OOP-Regeln',
        badgeColor: 'yellow',
        title: 'Konstruktor, super(), this() & Polymorphie',
        code: `class Buch extends Medium {
    private String autor;
    public Buch(String titel, int jahr, String autor) {
        super(titel, jahr); // MUSS erste Anweisung sein!
        this.autor = autor;
    }
    @Override
    public String toString() { return super.toString() + " - " + autor; }
}`,
      },
      {
        category: 'JACK 2 & Prüfung',
        badge: 'JACK 2',
        badgeColor: 'red',
        title: 'JACK 2 & VS-Code-Erweiterung: Java-8-Falle, Umlaute & 4 Phasen',
        code: `// 4 sequenzielle Phasen (Abbruch bei Fehler in frueher Phase -> 0 Punkte):
//   1. Kompilierung (Java 8)  -> 2. Struktur-/Signatur-Check
//   3. JUnit-Testbloecke      -> 4. Stil / Abschlussbewertung
// All-or-Nothing: Pro Testblock nur Punkte, wenn ALLE Tests im Block bestehen.
//
// Java-8-only (VS Code nutzt oft JDK 17/21 -> lokal gruen, auf JACK 2 ROT!):
//   VERBOTEN: var x = ..., List/Set/Map.of(...), """Textblock""", record, case x ->, System.exit()
//   VERBOTEN: package-Deklaration (Standard-Package nutzen!)
//   RISIKO:   Umlaute (ae/oe/ue/ss statt Umlaute -> Windows Cp1252 vs. Linux UTF-8)
//
// Strategie: Nur die LETZTE Abgabe zaehlt! Immer vor Fristende eine
// sauber kompilierende Version ueber JACK 2 / VS-Code-Erweiterung einreichen.`,
      },
    ],
    gdi: [
      {
        category: 'Zahlensysteme & Kodierung',
        badge: '2K & IEEE-754',
        badgeColor: 'blue',
        title: 'Zweierkomplement & IEEE-754 (32-Bit) Schritt-für-Schritt',
        code: `Zweierkomplement (8 Bit, Bereich -128 .. +127):
  1. Betrag binär schreiben (8 Bit)
  2. Alle Bits invertieren (1er-Komplement)
  3. +1 addieren

IEEE-754 Single (32 Bit = 1 Vorzeichen + 8 Exponent + 23 Mantisse):
  - Bias = 127 -> Gespeicherter Exponent E = e + 127
  - Normalisierte Form: (-1)^S * 1,Mantisse * 2^e
  - Beispiel -0,75 = -1,5 * 2^-1 -> S=1, E=126 (01111110), M=1000...`,
      },
      {
        category: 'Automaten & Sprachen',
        badge: 'Chomsky & Automaten',
        badgeColor: 'yellow',
        title: 'Chomsky-Hierarchie (Typ 3 → Typ 0) im Überblick',
        code: `Typ 3 (Regulär):        DEA / NEA / Regex      | A -> aB | a
Typ 2 (Kontextfrei):    Kellerautomat (PDA)    | A -> alpha  (z.B. a^n b^n)
Typ 1 (Kontextsensitiv):Linear beschr. TM      | |alpha| <= |beta|
Typ 0 (Rek. aufzählbar):Turingmaschine (TM)    | beliebige Regeln`,
      },
      {
        category: 'Netze & Protokolle',
        badge: 'Subnetting & Ports',
        badgeColor: 'green',
        title: 'IPv4/CIDR-Rechnung & Standard-Ports',
        code: `CIDR /n -> Host-Bits h = 32 - n -> Nutzbare Hosts = 2^h - 2
  /24 -> 254 Hosts | /25 -> 126 | /26 -> 62 | /27 -> 30 | /28 -> 14
Wichtige Ports:
  22 SSH · 25 SMTP · 53 DNS (UDP/TCP) · 80 HTTP · 443 HTTPS · 67/68 DHCP`,
      },
    ],
    mathe: [
      {
        category: 'Beweise & Logik',
        badge: 'Induktion',
        badgeColor: 'purple',
        title: 'Vollständige Induktion — 4-Schritte-Klausurschema',
        code: `1. Induktionsanfang (IA): Für kleinstes n0 (z.B. n=1) direkt nachrechnen.
2. Induktionsvoraussetzung (IV): Aussage gelte für ein festes, beliebiges n.
3. Induktionsbehauptung (IB): Aussage für n + 1 formulieren.
4. Induktionsschritt (IS): Linke Seite für n+1 auf IV zurückführen -> rechte Seite.`,
      },
      {
        category: 'Graphen & O-Notation',
        badge: 'Graphen & Dijkstra',
        badgeColor: 'blue',
        title: 'Adjazenzmatrix A^k, Euler-Kreis & Dijkstra',
        code: `- Eintrag (i, j) in A^k = Anzahl der Wege der Länge k von i nach j.
- Handshaking-Lemma: Summe der Knotengrade = 2 * |E| (immer gerade!).
- Eulerkreis existiert <=> Graph zusammenhängend & alle Grade gerade.
- Dijkstra: findet kürzeste Wege (nur bei Kantengewichten >= 0!).`,
      },
      {
        category: 'Analysis & Lin. Algebra',
        badge: 'Analysis & Matrizen',
        badgeColor: 'green',
        title: 'Ableitungen, Integrale & 2×2-Determinante',
        code: `(x^n)' = n*x^(n-1) | (e^(kx))' = k*e^(kx) | (ln x)' = 1/x
Produkt: (u*v)' = u'v + uv' | Kette: (f(g(x)))' = f'(g(x))*g'(x)
Integral: int x^n dx = x^(n+1)/(n+1) (n != -1)
det([[a,b],[c,d]]) = a*d - b*c (invertierbar <=> det != 0)`,
      },
    ],
    bwl: [
      {
        category: 'Kosten & Controlling',
        badge: 'Break-Even & DB',
        badgeColor: 'blue',
        title: 'Deckungsbeitrag, Break-Even & BAB',
        code: `db = Preis (p) - variable Stückkosten (kv)
DB = db * Menge (x)   |   Gewinn G = DB - Fixkosten (Kf)
Break-Even-Menge: x_BEP = Kf / (p - kv)
BAB: Gemeinkosten auf Kostenstellen verteilen -> Zuschlagssätze (MGK, FGK, VwGK, VtGK)`,
      },
      {
        category: 'Bilanz & Kennzahlen',
        badge: 'Kennzahlen',
        badgeColor: 'green',
        title: 'Liquidität, Rentabilität & Leverage-Effekt',
        code: `Liquidität 1. Grades = Flüssige Mittel / kurzfr. FK
Liquidität 2. Grades = (Flüssige Mittel + Forderungen) / kurzfr. FK (>= 100%)
EK-Rentabilität = Jahresüberschuss / Eigenkapital
ROI = Umsatzrentabilität * Kapitalumschlag = Gewinn / Gesamtkapital
Leverage: EK-Rendite steigt durch FK, solange GK-Rendite > FK-Zins.`,
      },
      {
        category: 'Investition & Finanzierung',
        badge: 'Investitionsrechnung',
        badgeColor: 'purple',
        title: 'Kapitalwert (NPV) & Lineare Abschreibung (AfA)',
        code: `Kapitalwert C0 = -I0 + Summe( CF_t / (1 + i)^t )   (vorteilhaft wenn C0 >= 0)
Lineare AfA/Jahr = (Anschaffungskosten - Restwert) / Nutzungsdauer
Rentabilitätsvergleich: Gewinn / durchschnittlich gebundenes Kapital`,
      },
    ],
    egov: [
      {
        category: 'OZG & Architektur',
        badge: 'OZG-Reifegrad',
        badgeColor: 'blue',
        title: 'OZG-Reifegradmodell (Stufen 0–4) & EfA-Prinzip',
        code: `Stufe 0: Offline | Stufe 1: Information | Stufe 2: Formular-Download
Stufe 3: Online-Transaktion (Medienbruchfreiheit)
Stufe 4: Once-Only / Proactive Services (Registermodernisierung)
EfA ("Einer für Alle"): Ein Land/Bund entwickelt, alle anderen nutzen mit.`,
      },
      {
        category: 'Recht & Sicherheit',
        badge: 'eIDAS 2.0',
        badgeColor: 'purple',
        title: 'eIDAS-Vertrauensniveaus & EUDI-Wallet',
        code: `Niedrig:       z.B. E-Mail/Passwort
Substanziell:  2-Faktor-Authentifizierung (z.B. ELSTER)
Hoch:          Online-Ausweis (eID-Funktion nPA) / EUDI-Wallet
Schriftformersatz: Qualifizierte elektronische Signatur (QES) = eigenhändige Unterschrift.`,
      },
      {
        category: 'Prozesse & Standards',
        badge: 'BPMN & FIM',
        badgeColor: 'green',
        title: 'FIM-Bausteine & BPMN 2.0 Grundelemente',
        code: `FIM (Föderales Informationsmanagement): Leistungen + Datenfelder + Prozesse
BPMN 2.0:
  Kreis = Ereignis (Start/Zwischen/Ende)
  Rechteck = Aktivität / Task
  Raute = Gateway (XOR = X, AND = +, OR = O)`,
      },
    ],
    mci: [
      {
        category: 'Normen & Heuristiken',
        badge: 'Nielsen & ISO',
        badgeColor: 'blue',
        title: 'ISO 9241-110 (7 Dialogprinzipien) & Nielsen-Heuristiken',
        code: `ISO 9241-110: Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität,
  Erlernbarkeit, Steuerbarkeit, Fehlertoleranz, Individualisierbarkeit.
Nielsen (Top 5): Systemstatus sichtbar, Welt-Metapher, Nutzerkontrolle/Undo,
  Konsistenz & Standards, Fehlervermeidung vor Fehlermeldung.`,
      },
      {
        category: 'Wahrnehmung & Motorik',
        badge: 'Gesetze der MCI',
        badgeColor: 'purple',
        title: 'Fitts’ Law, Hick’s Law, Miller’s Law & Gestaltgesetze',
        code: `Fitts' Law:  MT = a + b * log2(D / W + 1) -> Große & nahe Ziele schneller klickbar!
Hick's Law:  T = b * log2(n + 1) -> Weniger Menü-Optionen = schnellere Entscheidung.
Miller's Law: 7 ± 2 Chunks im Arbeitsgedächtnis.
Gestaltgesetze: Nähe, Ähnlichkeit, Geschlossenheit, Kontinuität, Figur-Grund.`,
      },
      {
        category: 'Barrierefreiheit & Testing',
        badge: 'WCAG 2.1 (POUR)',
        badgeColor: 'green',
        title: 'WCAG-Prinzipien, Kontrast & Usability-Methoden',
        code: `POUR: Perceivable (Wahrnehmbar), Operable (Bedienbar), Understandable, Robust.
Kontrast (AA): Normaler Text >= 4,5 : 1 | Großer Text >= 3 : 1
Evaluation: Thinking Aloud (5–8 Nutzer finden ~85 % der Probleme), SUS-Fragebogen, Eyetracking.`,
      },
    ],
  };

  function inferCategory(subjId, card) {
    if (card.category) return card.category;
    const text = `${card.badge || ''} ${card.title || ''}`.toLowerCase();
    if (subjId === 'soop-java') {
      if (/scanner|if\/else|grundlagen|jack|fehler/.test(text)) return 'Grundlagen & Typen';
      if (/string|ziffer|buchstab|palindrom|schleife|methoden/.test(text)) return 'Strings & Schleifen';
      if (/array|matrix|rekursion/.test(text)) return 'Arrays & Rekursion';
      return 'OOP & Architektur';
    }
    if (subjId === 'gdi') {
      if (/zahl|komplement|unicode|utf|ieee|kompression|grafik/.test(text)) return 'Zahlensysteme & Kodierung';
      if (/automat|grammatik|turing|chomsky/.test(text)) return 'Automaten & Sprachen';
      if (/netz|osi|ip|tcp|udp|port|subnet/.test(text)) return 'Netze & Protokolle';
      return 'Systeme, KI & Prüfung';
    }
    if (subjId === 'mathe') {
      if (/logik|menge|induktion|schalt/.test(text)) return 'Beweise & Logik';
      if (/rest|gruppe|körper|euklid|modulo|relation/.test(text)) return 'Algebra & Strukturen';
      if (/graph|landau|o-notation|folge|reihe|kombi/.test(text)) return 'Graphen & O-Notation';
      return 'Analysis & Lin. Algebra';
    }
    if (subjId === 'bwl') {
      if (/kosten|bab|break|deckung/.test(text)) return 'Kosten & Controlling';
      if (/bilanz|kennzahl|guv|buch/.test(text)) return 'Bilanz & Kennzahlen';
      if (/invest|finanz|afa|kapitalwert/.test(text)) return 'Investition & Finanzierung';
      return 'Grundlagen & Management';
    }
    if (subjId === 'egov') {
      if (/recht|eidas|datenschutz|dsgvo/.test(text)) return 'Recht & Sicherheit';
      if (/ozg|föderal|once-only|architektur/.test(text)) return 'OZG & Architektur';
      if (/prozess|bpmn|fim/.test(text)) return 'Prozesse & Standards';
      return 'Grundlagen & Studium';
    }
    if (subjId === 'mci') {
      if (/norm|iso|heuristik|dialog/.test(text)) return 'Normen & Heuristiken';
      if (/wahrnehmung|auge|motorik|gesetz|eyetracking/.test(text)) return 'Wahrnehmung & Motorik';
      return 'Barrierefreiheit & Testing';
    }
    return 'Allgemein';
  }

  function getCardsForSubject(subj) {
    if (!subj) return [];
    const base = (subj.getCheatsheetCards ? subj.getCheatsheetCards() : []) || [];
    const extras = EXTRA_CARDS[subj.id] || [];
    return [...base, ...extras].map(c => ({
      ...c,
      category: inferCategory(subj.id, c),
    }));
  }

  function getCategories(cards) {
    const counts = new Map();
    cards.forEach(c => counts.set(c.category, (counts.get(c.category) || 0) + 1));
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }

  global.CheatsheetEnhancer = {
    getCardsForSubject,
    getCategories,
  };
})(window);
