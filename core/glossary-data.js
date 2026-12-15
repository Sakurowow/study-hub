/* Subject Glossaries for Glossary View & Interactive Strg-Hover/Click Explain Mode */
const GLOSSARY_TERMS = [
  {
    "id": "gl-gdi-1",
    "subjectId": "gdi",
    "term": "Zweierkomplement",
    "aliases": [
      "2er-Komplement"
    ],
    "category": "Zahlensysteme",
    "short": "Standard-Binärdarstellung vorzeichenbehafteter ganzer Zahlen ohne doppelte Null.",
    "detail": "Bei b Bits umfasst das Zweierkomplement den Bereich [-2^(b-1), 2^(b-1)-1]. Negative Zahlen beginnen links mit 1 und entstehen durch Invertieren aller Bits + 1. Additionen funktionieren ohne Fallunterscheidung, indem das Überlaufbit ignoriert wird.",
    "example": "8-Bit: -6 -> 0000 0110 invertieren -> 1111 1001 + 1 = 1111 1010. Alle Einsen (1111 1111) = -1."
  },
  {
    "id": "gl-gdi-2",
    "subjectId": "gdi",
    "term": "IEEE-754",
    "aliases": [
      "Gleitkommazahlen",
      "Mantisse",
      "Bias"
    ],
    "category": "Codierung",
    "short": "Internationaler Standard zur binären Darstellung von Gleitkommazahlen (Vorzeichen, Exponent mit Bias, Mantisse).",
    "detail": "32-Bit Single: 1 Bit Vorzeichen (V), 8 Bit Exponent (E = e + 127), 23 Bit normalisierte Mantisse (M ohne führende 1 = Hidden Bit). 64-Bit Double: 1 / 11 (Bias 1023) / 52 Bits.",
    "example": "2,25 = 10,01_2 = 1,001_2 · 2^1 -> V=0, E=128 (10000000), M=001000...0."
  },
  {
    "id": "gl-gdi-3",
    "subjectId": "gdi",
    "term": "UTF-8",
    "aliases": [
      "Unicode",
      "UTF-16",
      "Code Point"
    ],
    "category": "Zeichencodierung",
    "short": "Längenvariable Unicode-Codierung (1–4 Bytes), vollständig abwärtskompatibel zu 7-Bit-ASCII.",
    "detail": "Unicode weist jedem abstrakten Zeichen eine Nummer (Code Point) zu. UTF-8 codiert ASCII (0..127) als 1 Byte (0xxxxxxx); höhere Zeichen nutzen Startbytes (110..., 1110..., 11110...) und Folgebytes (10xxxxxx).",
    "example": "'è' (U+00E8) -> C3 A8 (2 Bytes); '€' (U+20AC) -> E2 82 AC (3 Bytes)."
  },
  {
    "id": "gl-gdi-4",
    "subjectId": "gdi",
    "term": "Lauflängenkodierung",
    "aliases": [
      "RLE",
      "Markerbyte"
    ],
    "category": "Kompression",
    "short": "Verlustfreie Kompression, die Wiederholungen gleicher Werte als Paar (Anzahl, Wert) speichert.",
    "detail": "Run-Length Encoding (RLE) ist besonders stark bei langen Folgen gleicher Bytes/Pixel. Ein Markerbyte (z.B. 0xFF) verhindert Speicher-Overhead bei vielen Einzelwerten; das Markerbyte selbst wird verdoppelt (ff ff).",
    "example": "f0 f0 f0 f1 -> ohne Marker: 03 f0 01 f1 | mit Marker ff: ff 03 f0 f1."
  },
  {
    "id": "gl-gdi-5",
    "subjectId": "gdi",
    "term": "LZW",
    "aliases": [
      "Lempel-Ziv-Welch"
    ],
    "category": "Kompression",
    "short": "Wörterbuchbasiertes, verlustfreies One-Pass-Kompressionsverfahren (z.B. in GIF).",
    "detail": "LZW baut während des einmaligen Lesens der Eingabe (One-Pass) dynamisch ein Wörterbuch (z.B. 12-Bit-Kürzel, max. 4096 Einträge) auf. Der Dekodierer rekonstruiert das Wörterbuch exakt aus dem Codestrom.",
    "example": "Eingabe cdeccdec... -> neue Einträge ab Index 256 (cd, de, ec, ...)."
  },
  {
    "id": "gl-gdi-6",
    "subjectId": "gdi",
    "term": "TrueColor",
    "aliases": [
      "RGB",
      "Pixel",
      "Rastergrafik",
      "Vektorgrafik"
    ],
    "category": "Computergrafik",
    "short": "Echtfarbendarstellung mit je 8 Bit pro RGB-Kanal (24 Bit = 3 Bytes/Pixel; mit Alpha 32 Bit = 4 Bytes).",
    "detail": "Im RGB-Farbraum mischen sich Rot, Grün und Blau additiv zu 2^24 ≈ 16,7 Mio. Farben. Rastergrafiken speichern Pixelwerte; Vektorgrafiken (SVG) speichern skalierbare geometrische Formen in XML.",
    "example": "HDTV (1920×1080) @ 32-Bit: 1920·1080·4 = 8.294.400 Bytes = 8.100 KiB."
  },
  {
    "id": "gl-gdi-7",
    "subjectId": "gdi",
    "term": "DEA",
    "aliases": [
      "NEA",
      "endlicher Automat"
    ],
    "category": "Automaten",
    "short": "Deterministischer (bzw. Nichtdeterministischer) Endlicher Automat zur Erkennung regulärer Sprachen.",
    "detail": "5-Tupel (S, Σ, δ, s0, F). Im DEA ist δ total und eindeutig; im NEA sind mehrere oder keine Übergänge pro Zeichen möglich. Beide sind gleichmächtig und erkennen exakt die regulären Sprachen.",
    "example": "DEA für Wörter über {a,b}, die auf b enden: s0 -b-> s1 (Endzustand), s1 -a-> s0."
  },
  {
    "id": "gl-gdi-8",
    "subjectId": "gdi",
    "term": "Kleene",
    "aliases": [
      "regulärer Ausdruck",
      "Regex"
    ],
    "category": "Formale Sprachen",
    "short": "Formale Syntax für reguläre Sprachen ausschließlich mit ∅, ε, Σ, Konkatenation, | und *.",
    "detail": "Im Gegensatz zu Praxis-Regex (grep, Java) erlaubt strenge Kleene-Syntax kein +, ? oder [0-9]. Jede durch einen Kleene-Ausdruck beschriebene Sprache wird auch von einem DEA/NEA akzeptiert.",
    "example": "Ungerade Bitstrings: (0|1)*1 | Mind. ein 'a': aa*."
  },
  {
    "id": "gl-gdi-9",
    "subjectId": "gdi",
    "term": "Grammatik",
    "aliases": [
      "Chomsky",
      "kontextfrei",
      "BNF"
    ],
    "category": "Formale Sprachen",
    "short": "4-Tupel G = (V, Σ, P, S) aus Variablen, Terminalen, Produktionsregeln und Startsymbol.",
    "detail": "Erzeugt formale Sprachen durch schrittweise Ableitung (=>*). Chomsky-Hierarchie: Typ 3 (regulär) ⊂ Typ 2 (kontextfrei, links nur 1 Variable) ⊂ Typ 1 ⊂ Typ 0.",
    "example": "S -> ab | aSb erzeugt die kontextfreie (nicht-reguläre) Sprache {a^i b^i : i >= 1}."
  },
  {
    "id": "gl-gdi-10",
    "subjectId": "gdi",
    "term": "Turingmaschine",
    "aliases": [
      "Halteproblem",
      "Church-Turing-These"
    ],
    "category": "Berechenbarkeit",
    "short": "Mathematisches Rechnermodell (7-Tupel) mit unendlichem Band, Lese-/Schreibkopf und Zustandsregeln.",
    "detail": "M = (S, Σ, Γ, δ, s0, #, F). Laut Church-Turing-These entspricht Turing-Berechenbarkeit der intuitiven Berechenbarkeit (Algorithmen). Das Halteproblem ist beweisbar unentscheidbar.",
    "example": "Anweisung (s0, 0, s0, 0, R): In s0 bei '0' bleibe in s0, schreibe '0', gehe rechts."
  },
  {
    "id": "gl-gdi-11",
    "subjectId": "gdi",
    "term": "Von-Neumann-Architektur",
    "aliases": [
      "Fetch",
      "Decode",
      "Execute",
      "Harvard-Architektur"
    ],
    "category": "Rechnerarchitektur",
    "short": "Computerarchitektur mit gemeinsamem Speicher für Befehle und Daten sowie Fetch-Decode-Execute-Zyklus.",
    "detail": "Besteht aus ALU (Rechenwerk), Steuerwerk, Speicher, I/O und Bussystem. Harvard trennt dagegen Befehls- und Datenspeicher physisch.",
    "example": "Steuerwerk holt Befehl an Adresse IP (Fetch), decodiert ihn (Decode) und führt ihn aus (Execute)."
  },
  {
    "id": "gl-gdi-12",
    "subjectId": "gdi",
    "term": "Assembler",
    "aliases": [
      "Stack",
      "Queue",
      "UPN",
      "LIFO",
      "FIFO"
    ],
    "category": "Maschinensprache",
    "short": "Hardwarenahe Programmiersprache mit menschenlesbaren Kürzeln (Mnemonics) für Maschinenbefehle.",
    "detail": "Arbeitet direkt auf Registern (A–D), Flags (Z, C), RAM und Stack (LIFO: PUSH/POP, CALL/RET). UPN (Postfix-Notation) wertet Ausdrücke klammerfrei über einen Stack aus.",
    "example": "MOV A, [100] lädt RAM[100] nach A; UPN: 3 4 + 2 * = 14."
  },
  {
    "id": "gl-soop-1",
    "subjectId": "soop-java",
    "term": "Call-by-Value",
    "aliases": [
      "Parameterübergabe"
    ],
    "category": "Methoden",
    "short": "Java übergibt Argumente stets als Kopie — bei Primitiven den Wert, bei Objekten/Arrays die Referenz.",
    "detail": "Änderungen an einem primitiven Parameter (int x) innerhalb einer Methode sind außen nicht sichtbar. Bei Arrays oder Objekten wird die Speicheradresse kopiert, sodass Änderungen am Inhalt (a[0] = 99) außen wirken.",
    "example": "void f(int x) { x = 10; } ändert das Original in main() NICHT."
  },
  {
    "id": "gl-soop-2",
    "subjectId": "soop-java",
    "term": "Polymorphie",
    "aliases": [
      "dynamische Bindung",
      "Overriding",
      "Vererbung"
    ],
    "category": "OOP",
    "short": "Eine Variable vom Oberklassentyp kann Unterklassen-Objekte aufnehmen und ruft deren überschriebene Methoden auf.",
    "detail": "Der Compiler prüft den statischen Typ (z.B. Koerper), zur Laufzeit entscheidet der dynamische Typ (z.B. Kugel oder Wuerfel), welche Implementierung von volumen() ausgeführt wird.",
    "example": "Koerper k = new Kugel(2.0); k.volumen(); // ruft Kugel.volumen() auf!"
  },
  {
    "id": "gl-soop-3",
    "subjectId": "soop-java",
    "term": "Datenkapselung",
    "aliases": [
      "Kapselung",
      "private",
      "Getter",
      "Setter"
    ],
    "category": "OOP",
    "short": "Verbergen interner Attribute mit private und kontrollierter Zugriff über Methoden.",
    "detail": "Schützt Objekte vor ungültigen Zuständen (z.B. negativem Radius oder unzulässigem Dispo) und trennt Schnittstelle von Implementierung.",
    "example": "private double guthaben; public double getGuthaben() { return guthaben; }"
  },
  {
    "id": "gl-soop-4",
    "subjectId": "soop-java",
    "term": "immutable",
    "aliases": [
      "unveränderlich",
      "String-Vergleich"
    ],
    "category": "Strings",
    "short": "Objekte, deren Inhalt nach der Erzeugung nicht mehr geändert werden kann (z.B. Java String).",
    "detail": "Methoden wie s.toLowerCase() oder s.replace() liefern stets ein neues String-Objekt. Strings vergleicht man deshalb immer inhaltlich mit .equals() statt mit ==.",
    "example": "String s = \"abc\"; s = s.toUpperCase(); // Zuweisung nötig!"
  },
  {
    "id": "gl-soop-5",
    "subjectId": "soop-java",
    "term": "Rekursion",
    "aliases": [
      "Basisfall",
      "StackOverflowError"
    ],
    "category": "Algorithmen",
    "short": "Eine Methode ruft sich selbst mit einem verkleinerten Teilproblem bis zu einem Basisfall auf.",
    "detail": "Jeder Aufruf legt einen neuen Frame auf dem Call-Stack ab. Fehlt der Basisfall oder wird er nie erreicht, stürzt das Programm mit StackOverflowError ab.",
    "example": "int fak(int n) { return n <= 1 ? 1 : n * fak(n - 1); }"
  },
  {
    "id": "gl-soop-6",
    "subjectId": "soop-java",
    "term": "Short-Circuit",
    "aliases": [
      "Kurzschluss-Auswertung"
    ],
    "category": "Operatoren",
    "short": "&& und || brechen die Auswertung ab, sobald das Gesamtergebnis links bereits feststeht.",
    "detail": "Schützt vor Laufzeitfehlern: Bei (y != 0 && x % y == 0) wird die Division durch 0 gar nicht erst ausgeführt, wenn y == 0 ist.",
    "example": "if (arr != null && arr.length > 0) { ... }"
  },
  {
    "id": "gl-soop-7",
    "subjectId": "soop-java",
    "term": "Konstruktor",
    "aliases": [
      "Default-Konstruktor",
      "super",
      "this"
    ],
    "category": "OOP",
    "short": "Spezielle Methode mit Klassenname (ohne Rückgabetyp) zum Initialisieren neuer Objekte.",
    "detail": "Sobald ein eigener Konstruktor existiert, erzeugt Java keinen parameterlosen Default-Konstruktor mehr. In Unterklassen ruft super(...) als erste Anweisung den Oberklassen-Konstruktor auf.",
    "example": "public Konto(double guthaben) { this.guthaben = guthaben; }"
  },
  {
    "id": "gl-soop-8",
    "subjectId": "soop-java",
    "term": "Komposition",
    "aliases": [
      "hat-ein",
      "ist-ein"
    ],
    "category": "OOP",
    "short": "Beziehung „hat-ein“: Eine Klasse enthält andere Objekte als Attribute (statt von ihnen zu erben).",
    "detail": "Im Gegensatz zur Vererbung („ist-ein“, z.B. Kugel extends Koerper) baut Komposition komplexe Objekte aus Teilen zusammen (z.B. Bank hat Konto[], Kante hat 2 Punkte).",
    "example": "class Kante { private Punkt anfang, ende; }"
  },
  {
    "id": "gl-mathe-1",
    "subjectId": "mathe",
    "term": "Implikation",
    "aliases": [
      "Kontraposition"
    ],
    "category": "Logik",
    "short": "Aussage A -> B („wenn A, dann B“); nur falsch, wenn A wahr und B falsch ist.",
    "detail": "Logisch äquivalent zu ¬A ∨ B und zur Kontraposition ¬B -> ¬A. Nicht äquivalent zur Umkehrung B -> A!",
    "example": "„Wenn es regnet, ist die Straße nass“ ist nur falsch, wenn es regnet und die Straße trocken bleibt."
  },
  {
    "id": "gl-mathe-2",
    "subjectId": "mathe",
    "term": "De Morgan",
    "aliases": [
      "De-Morgan-Regeln"
    ],
    "category": "Logik",
    "short": "Regeln zum Reinziehen einer Negation in Klammern: ∧ und ∨ tauschen dabei die Rollen.",
    "detail": "¬(A ∧ B) ≡ ¬A ∨ ¬B und ¬(A ∨ B) ≡ ¬A ∧ ¬B. Bei Ungleichungen drehen sich > zu ≤ und < zu ≥.",
    "example": "¬(x > 3 ∧ y ≤ 10) ≡ (x ≤ 3 ∨ y > 10)."
  },
  {
    "id": "gl-mathe-3",
    "subjectId": "mathe",
    "term": "Potenzmenge",
    "aliases": [
      "Kartesisches Produkt"
    ],
    "category": "Mengenlehre",
    "short": "Menge P(M) aller Teilmengen von M; ihre Mächtigkeit ist 2^|M|.",
    "detail": "Enthält immer die leere Menge ∅ und M selbst. Das kartesische Produkt M × N bildet alle geordneten Paare (m, n) mit |M × N| = |M|·|N|.",
    "example": "M = {1, 2} -> P(M) = {∅, {1}, {2}, {1, 2}} (4 Elemente)."
  },
  {
    "id": "gl-mathe-4",
    "subjectId": "mathe",
    "term": "Euklidischer Algorithmus",
    "aliases": [
      "ggT",
      "kgV"
    ],
    "category": "Zahlentheorie",
    "short": "Effizientes Verfahren zur Berechnung des größten gemeinsamen Teilers ggT(a, b) per Modulo.",
    "detail": "Nutzt wiederholt ggT(a, b) = ggT(b, a mod b), bis der Rest 0 ist. Daraus folgt direkt kgV(a, b) = |a·b| / ggT(a, b).",
    "example": "ggT(48, 18) = ggT(18, 12) = ggT(12, 6) = 6."
  },
  {
    "id": "gl-mathe-5",
    "subjectId": "mathe",
    "term": "Skalarprodukt",
    "aliases": [
      "orthogonal",
      "Determinante"
    ],
    "category": "Lineare Algebra",
    "short": "Zahl u · v = Σ u_i v_i zweier Vektoren; gleich 0 genau dann, wenn u und v senkrecht stehen.",
    "detail": "Dient zur Winkel- und Orthogonalitätsprüfung. Die Determinante einer 2×2-Matrix [[a,b],[c,d]] ist ad - bc; det(A) ≠ 0 <=> A ist invertierbar.",
    "example": "(2, -3, 4) · (1, 5, -2) = 2 - 15 - 8 = -21."
  },
  {
    "id": "gl-mathe-6",
    "subjectId": "mathe",
    "term": "O-Notation",
    "aliases": [
      "Adjazenzmatrix",
      "Binomialkoeffizient"
    ],
    "category": "Informatik-Mathe",
    "short": "Asymptotische Obergrenze für das Laufzeitwachstum von Algorithmen (ohne konstante Faktoren).",
    "detail": "Typische Klassen: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n). In der Graphentheorie liefert (A^k)_{ij} der Adjazenzmatrix die Anzahl Wege der Länge k.",
    "example": "Zwei verschachtelte Schleifen bis n laufen in O(n²)."
  },
  {
    "id": "gl-bwl-1",
    "subjectId": "bwl",
    "term": "Break-Even",
    "aliases": [
      "Break-Even-Menge",
      "Gewinnschwelle",
      "Deckungsbeitrag"
    ],
    "category": "Kostenrechnung",
    "short": "Absatzmenge x_BE = K_fix / (p - k_v), ab der Umsatz genau die Gesamtkosten deckt (Gewinn = 0).",
    "detail": "Der Stückdeckungsbeitrag db = p - k_v deckt pro verkauftem Stück einen Teil der Fixkosten. Darüber hinaus entsteht Gewinn. Der Break-Even-Umsatz ist x_BE · p.",
    "example": "Kf = 12.000 €, p = 25 €, kv = 13 € -> db = 12 € -> x_BE = 1.000 Stück."
  },
  {
    "id": "gl-bwl-2",
    "subjectId": "bwl",
    "term": "Zweipunktmethode",
    "aliases": [
      "Kostenauflösung",
      "Fixkostendegression"
    ],
    "category": "Kostenrechnung",
    "short": "Verfahren zur Trennung von variablen und fixen Kosten aus zwei Beobachtungspunkten: k_v = ΔGK / Δx.",
    "detail": "Aus der Kostenänderung geteilt durch die Mengenänderung erhält man k_v; anschließend berechnet man K_f = GK - k_v · x.",
    "example": "ΔGK = 87.500 €, Δx = 5.000 -> kv = 17,50 €."
  },
  {
    "id": "gl-bwl-3",
    "subjectId": "bwl",
    "term": "KLR",
    "aliases": [
      "Betriebsbuchhaltung",
      "Finanzbuchhaltung",
      "Einzelkosten",
      "Gemeinkosten"
    ],
    "category": "Rechnungswesen",
    "short": "Kosten- und Leistungsrechnung (internes Rechnungswesen) für Kalkulation & Steuerung; nicht veröffentlichungspflichtig.",
    "detail": "Dreistufig: Kostenarten-, Kostenstellen- und Kostenträgerrechnung. Im Gegensatz zur externen Finanzbuchhaltung (Bilanz/GuV nach HGB) unterliegt die KLR keinen gesetzlichen Publizitätspflichten.",
    "example": "Preiskalkulation, kurzfristige Preisuntergrenze (p = kv) und Wirtschaftlichkeitskontrolle."
  },
  {
    "id": "gl-bwl-4",
    "subjectId": "bwl",
    "term": "Wirtschaftlichkeit",
    "aliases": [
      "Produktivität",
      "Minimalprinzip",
      "Maximalprinzip"
    ],
    "category": "Grundlagen",
    "short": "Wertmäßige Relation Ertrag / Aufwand (> 1 wirtschaftlich) — im Gegensatz zur mengenmäßigen Produktivität.",
    "detail": "Produktivität misst physische Ausbringung pro Einsatzmenge (z.B. Stück/Stunde), Wirtschaftlichkeit bewertet in Geldeinheiten (€).",
    "example": "Ertrag 50.000 € / Aufwand 40.000 € = 1,25."
  },
  {
    "id": "gl-bwl-5",
    "subjectId": "bwl",
    "term": "Bilanz",
    "aliases": [
      "Aktiva",
      "Passiva",
      "Eigenkapitalquote",
      "ROI",
      "Goldene Bilanzregel"
    ],
    "category": "Finanzierung",
    "short": "Stichtagsbezogene Gegenüberstellung von Vermögen (Aktiva) und Kapital (Passiva); beide Seiten sind stets gleich.",
    "detail": "EK-Quote = EK / GK; ROI = Gewinn / GK. Die Goldene Bilanzregel fordert, langfristiges Anlagevermögen durch langfristiges Kapital zu decken.",
    "example": "EK = 80.000 €, FK = 120.000 € -> GK = 200.000 € -> EK-Quote = 40 %."
  },
  {
    "id": "gl-bwl-6",
    "subjectId": "bwl",
    "term": "4Ps",
    "aliases": [
      "Marketing-Mix",
      "BCG-Matrix",
      "SWOT"
    ],
    "category": "Marketing",
    "short": "Die 4 klassischen Marketing-Instrumente: Product, Price, Place, Promotion.",
    "detail": "Ergänzt durch strategische Analyse-Tools wie SWOT (intern: Strengths/Weaknesses; extern: Opportunities/Threats) und BCG-Portfolio (Question Marks, Stars, Cash Cows, Poor Dogs).",
    "example": "Cash Cows haben hohen Marktanteil bei geringem Wachstum und finanzieren Stars."
  },
  // --- SOOP (Java) ---
  {
    "id": "gl-soop-ext-1",
    "subjectId": "soop-java",
    "term": "Polymorphie",
    "aliases": ["Vielgestaltigkeit", "Dynamic Dispatch", "späte Bindung"],
    "category": "OOP",
    "short": "Fähigkeit einer Referenz vom Basistyp, zur Laufzeit Methoden der konkreten Unterklasse auszuführen.",
    "detail": "Bei Polymorphie entscheidet der dynamische Typ (new Unterklasse()) zur Laufzeit, welche überschriebene Methode aufgerufen wird (Dynamic Dispatch). Der statische Typ bestimmt nur, welche Methoden überhaupt aufrufbar sind.",
    "example": "Tier t = new Hund(); t.lautGeben(); // ruft Hund.lautGeben() auf"
  },
  {
    "id": "gl-soop-ext-2",
    "subjectId": "soop-java",
    "term": "Vererbung",
    "aliases": ["extends", "Oberklasse", "Unterklasse", "super"],
    "category": "OOP",
    "short": "Is-a-Beziehung, bei der eine Unterklasse Attribute und Methoden der Oberklasse erbt.",
    "detail": "In Java mit 'extends' (nur Einfachvererbung bei Klassen). Konstruktoren werden nicht vererbt, sondern per super(...) aufgerufen. Private Member sind vorhanden, aber in der Unterklasse nicht direkt sichtbar.",
    "example": "class Pkw extends Fahrzeug { Pkw() { super(4); } }"
  },
  {
    "id": "gl-soop-ext-3",
    "subjectId": "soop-java",
    "term": "Interface",
    "aliases": ["Schnittstelle", "implements", "Mehrfachvererbung"],
    "category": "OOP",
    "short": "Vertrag aus Methodensignaturen (und Konstanten), den Klassen per 'implements' erfüllen.",
    "detail": "Eine Klasse kann beliebig viele Interfaces implementieren. Interface-Methoden sind standardmäßig public abstract (Ausnahmen: default und static). Interfaces definieren ein 'Can-do'-Verhalten.",
    "example": "class Drucker implements Druckbar, Netzwerkfaehig { ... }"
  },
  {
    "id": "gl-soop-ext-4",
    "subjectId": "soop-java",
    "term": "Konstruktor",
    "aliases": ["Default-Konstruktor", "this()", "super()"],
    "category": "OOP",
    "short": "Spezielle Methode ohne Rückgabetyp zum Initialisieren neuer Objekte beim 'new'-Aufruf.",
    "detail": "Heißt exakt wie die Klasse. Schreibt man keinen Konstruktor, erzeugt Java den parameterlosen Default-Konstruktor. Sobald ein eigener Konstruktor existiert, fällt der Default-Konstruktor weg!",
    "example": "public Punkt(int x, int y) { this.x = x; this.y = y; }"
  },
  {
    "id": "gl-soop-ext-5",
    "subjectId": "soop-java",
    "term": "Overloading vs. Overriding",
    "aliases": ["Überladen", "Überschreiben", "@Override"],
    "category": "OOP",
    "short": "Overloading: gleicher Name, andere Parameter. Overriding: gleiche Signatur in Unterklasse.",
    "detail": "Overloading (Überladen) passiert in derselben Klasse durch unterschiedliche Parameterliste (Anzahl/Typ). Overriding (Überschreiben) ersetzt eine geerbte Methode in der Unterklasse bei identischer Signatur (@Override).",
    "example": "Overload: add(int, int) & add(double, double) | Override: @Override public String toString()"
  },
  {
    "id": "gl-soop-ext-6",
    "subjectId": "soop-java",
    "term": "Static",
    "aliases": ["Klassenmethode", "Klassenvariable", "Math.PI"],
    "category": "Java Grundlagen",
    "short": "Kennzeichnet Member, die zur Klasse selbst gehören und ohne Objektinstanz existieren.",
    "detail": "Statische Variablen werden von allen Instanzen geteilt. Statische Methoden haben keinen 'this'-Zeiger und können nicht direkt auf nicht-statische (Instanz-)Attribute zugreifen.",
    "example": "public static int zaehler = 0; // Zugriff via Klasse.zaehler"
  },
  {
    "id": "gl-soop-ext-7",
    "subjectId": "soop-java",
    "term": "Call-by-Value",
    "aliases": ["Wertübergabe", "Referenzkopie", "Parameterübergabe"],
    "category": "Java Grundlagen",
    "short": "In Java wird bei Methodenaufrufen immer eine Kopie des Wertes (bei Objekten: der Referenz) übergeben.",
    "detail": "Primitive Typen (int, boolean) können im Aufrufer nicht verändert werden. Bei Objekten wird die Speicheradresse kopiert: Objektzustand (z.B. list.add()) lässt sich ändern, ein Neuzuweisen des Parameters (param = new ...) wirkt jedoch nicht nach außen.",
    "example": "void f(int x) { x = 99; } // Original bleibt unverändert"
  },
  {
    "id": "gl-soop-ext-8",
    "subjectId": "soop-java",
    "term": "Exception Handling",
    "aliases": ["try-catch", "finally", "throws", "Checked Exception"],
    "category": "Fehlerbehandlung",
    "short": "Strukturierte Fehlerbehandlung zur Laufzeit mittels try, catch, finally und throws.",
    "detail": "Checked Exceptions (z.B. IOException) müssen gefangen oder mit 'throws' deklariert werden. Unchecked/RuntimeExceptions (z.B. NullPointerException) nicht. Der finally-Block läuft immer (außer bei System.exit).",
    "example": "try { int x = Integer.parseInt(s); } catch (NumberFormatException e) { ... }"
  },
  {
    "id": "gl-soop-ext-9",
    "subjectId": "soop-java",
    "term": "Array vs. ArrayList",
    "aliases": ["ArrayList", "length", "size()", "Generics"],
    "category": "Datenstrukturen",
    "short": "Arrays haben feste Größe (.length) und unterstützen Primitive; ArrayList ist dynamisch (.size()) und nutzt Objekte.",
    "detail": "Array: int[] a = new int[5]; Größe unveränderlich. ArrayList<Integer> list = new ArrayList<>(); wächst dynamisch, braucht aber Wrapper-Klassen (Integer statt int) und Methoden (.get(), .add(), .size()).",
    "example": "arr.length vs. list.size() | arr[0] vs. list.get(0)"
  },
  {
    "id": "gl-soop-ext-10",
    "subjectId": "soop-java",
    "term": "Scanner-Buffer-Falle",
    "aliases": ["nextLine()", "nextInt()", "Zeilenumbruch", "Scanner"],
    "category": "Klausurfalle",
    "short": "Nach nextInt()/nextDouble() bleibt das '\\n' im Puffer, sodass ein direktes nextLine() einen leeren String liest.",
    "detail": "nextInt() liest nur die Ziffern, nicht das abschließende Enter ('\\n'). Ruft man danach sc.nextLine() auf, konsumiert es genau dieses übrig gebliebene '\\n'. Lösung: einmal sc.nextLine() als Dummy-Aufruf dazwischen.",
    "example": "int n = sc.nextInt(); sc.nextLine(); // Puffer leeren\nString name = sc.nextLine();"
  },
  // --- GdI ---
  {
    "id": "gl-gdi-ext-1",
    "subjectId": "gdi",
    "term": "Turingmaschine",
    "aliases": ["TM", "Band", "Halteproblem", "Berechenbarkeit"],
    "category": "Berechenbarkeit",
    "short": "Mathematisches Modell eines universellen Computers mit unendlichem Band, Schreib-Lese-Kopf und Zustandsübergängen.",
    "detail": "7-Tupel. Kann jede berechenbare Funktion ausführen (Church-Turing-These) und erkennt Typ-0-Sprachen. Das Halteproblem (ob eine beliebige TM auf Eingabe w hält) ist unentscheidbar.",
    "example": "Kopf liest Symbol -> schreibt neues Symbol -> bewegt sich L/R/N -> neuer Zustand."
  },
  {
    "id": "gl-gdi-ext-2",
    "subjectId": "gdi",
    "term": "DEA vs. NEA",
    "aliases": ["Potenzmengenkonstruktion", "Nichtdeterminismus"],
    "category": "Automaten",
    "short": "DEA hat genau einen Übergang pro (Zustand, Zeichen); NEA erlaubt 0, 1 oder mehrere (inkl. ε-Übergänge).",
    "detail": "Beide erkennen exakt dieselbe Sprachklasse (reguläre Sprachen). Jeder NEA lässt sich per Potenzmengenkonstruktion in einen äquivalenten DEA überführen (im Worst Case 2^n Zustände).",
    "example": "NEA mit 3 Zuständen -> DEA hat bis zu 2^3 = 8 Zustände (Teilmengen)."
  },
  {
    "id": "gl-gdi-ext-3",
    "subjectId": "gdi",
    "term": "Kleene-Stern",
    "aliases": ["Kleene-Hülle", "Wortmenge", "L*"],
    "category": "Formale Sprachen",
    "short": "Unäre Operation L*, die alle endlichen Verkettungen von Wörtern aus L inklusive des leeren Wortes ε bildet.",
    "detail": "L* = L^0 ∪ L^1 ∪ L^2 ∪ ... mit L^0 = {ε}. Die positive Hülle L+ schließt ε aus (außer ε ∈ L): L+ = L* \\ {ε} bzw. L · L*.",
    "example": "{a}* = {ε, a, aa, aaa, ...} | {a}+ = {a, aa, aaa, ...}"
  },
  {
    "id": "gl-gdi-ext-4",
    "subjectId": "gdi",
    "term": "UPN / Postfix",
    "aliases": ["Umgekehrte Polnische Notation", "Postfixnotation", "Stack-Auswertung"],
    "category": "Ausdrücke",
    "short": "Klammerfreie Notation, bei der Operatoren hinter ihren Operanden stehen (Auswertung mit Stack).",
    "detail": "Bei UPN werden Zahlen auf den Stack gepusht. Trifft man auf einen Operator, poppt man die obersten 2 Operanden, rechnet (Achtung Reihenfolge: zweiter_pop OP erster_pop) und pusht das Ergebnis.",
    "example": "Infix: (3 + 4) * 5 -> UPN: 3 4 + 5 * -> Ergebnis: 35"
  },
  {
    "id": "gl-gdi-ext-5",
    "subjectId": "gdi",
    "term": "Stack vs. Queue",
    "aliases": ["LIFO", "FIFO", "Kellerspeicher", "Warteschlange"],
    "category": "Datenstrukturen",
    "short": "Stack arbeitet nach LIFO (Last-In, First-Out); Queue nach FIFO (First-In, First-Out).",
    "detail": "Stack: push() legt oben auf, pop() nimmt von oben weg (z.B. Call-Stack, UPN). Queue: enqueue() fügt hinten an, dequeue() entnimmt vorne (z.B. Druckerwarteschlange, BFS).",
    "example": "Eingabe 1, 2, 3 -> Stack gibt 3, 2, 1 | Queue gibt 1, 2, 3."
  },
  {
    "id": "gl-gdi-ext-6",
    "subjectId": "gdi",
    "term": "Register / IP / SP / Flags",
    "aliases": ["Instruction Pointer", "Stack Pointer", "Zero Flag", "Carry Flag"],
    "category": "Rechnerarchitektur",
    "short": "Ultraschnelle CPU-Speicherzellen: IP zeigt auf nächsten Befehl, SP auf Stack-Spitze, Flags speichern Status.",
    "detail": "IP/PC (Program Counter) enthält Adresse des nächsten Befehls. SP (Stack Pointer) verwaltet den Call-Stack. Statusregister (Flags): Z (Zero=0), N/S (Negativ), C (Carry/Übertrag), V/O (Overflow).",
    "example": "SUB R1, R1 -> Ergebnis 0 -> Zero-Flag (Z=1) wird gesetzt."
  },
  {
    "id": "gl-gdi-ext-7",
    "subjectId": "gdi",
    "term": "Von-Neumann-Architektur",
    "aliases": ["Fetch-Decode-Execute", "Von-Neumann-Flaschenhals"],
    "category": "Rechnerarchitektur",
    "short": "Rechnermodell mit gemeinsamem Speicher für Programmcode und Daten sowie sequentiellem Befehlszyklus.",
    "detail": "Komponenten: Steuerwerk, Rechenwerk (ALU), Speicherwerk, Ein-/Ausgabewerk. Der Von-Neumann-Zyklus: Fetch (Befehl holen) -> Decode -> Execute. Nachteil: gemeinsamer Bus = Von-Neumann-Flaschenhals.",
    "example": "Gegensatz: Harvard-Architektur (getrennte Busse/Speicher für Code & Daten)."
  },
  {
    "id": "gl-gdi-ext-8",
    "subjectId": "gdi",
    "term": "Huffman-Codierung",
    "aliases": ["Präfixcode", "Entropiekodierung", "Huffman-Baum"],
    "category": "Kompression",
    "short": "Verlustfreie Entropiekodierung mit variabler Bitlänge: häufige Zeichen erhalten kurze Codes.",
    "detail": "Erzeugt einen präfixfreien Binärbaum (kein Codewort ist Anfang eines anderen), indem wiederholt die zwei Knoten mit der kleinsten Häufigkeit zusammengefasst werden.",
    "example": "Häufiges 'e' -> '0' (1 Bit), seltenes 'z' -> '1101' (4 Bit)."
  },
  {
    "id": "gl-gdi-ext-9",
    "subjectId": "gdi",
    "term": "TCP vs. UDP",
    "aliases": ["Transport Layer", "3-Way-Handshake", "Verbindungslos"],
    "category": "Netzwerke",
    "short": "TCP ist verbindungsorientiert & zuverlässig (Handshake, ACK); UDP ist verbindungslos & schnell.",
    "detail": "TCP garantiert Reihenfolge und Vollständigkeit (HTTP, SSH, E-Mail). UDP sendet ohne Handshake oder Empfangsbestätigung – ideal für Echtzeit (VoIP, Gaming, DNS).",
    "example": "TCP: SYN -> SYN-ACK -> ACK | UDP: Fire-and-Forget."
  },
  {
    "id": "gl-gdi-ext-10",
    "subjectId": "gdi",
    "term": "OSI-Schichten",
    "aliases": ["OSI-Modell", "7 Schichten", "TCP/IP"],
    "category": "Netzwerke",
    "short": "7-stufiges Referenzmodell der Netzwerkkommunikation von Bitübertragung (1) bis Anwendung (7).",
    "detail": "1: Physical (Bit), 2: Data Link (MAC/Frame), 3: Network (IP/Paket), 4: Transport (TCP/UDP/Segment), 5: Session, 6: Presentation, 7: Application (HTTP/DNS). Merkspruch: 'All People Seem To Need Data Processing'.",
    "example": "Router arbeitet auf Schicht 3 (IP), Switch auf Schicht 2 (MAC)."
  },
  // --- Mathe ---
  {
    "id": "gl-mathe-ext-1",
    "subjectId": "mathe",
    "term": "Kontraposition",
    "aliases": ["Umkehrschluss", "¬B => ¬A"],
    "category": "Logik",
    "short": "Logisch äquivalente Umformung einer Implikation: (A ⇒ B) ⇔ (¬B ⇒ ¬A).",
    "detail": "Oft leichter zu beweisen als die direkte Implikation. Achtung: Die bloße Umkehrung (B ⇒ A) oder (¬A ⇒ ¬B) ist NICHT äquivalent zu (A ⇒ B)!",
    "example": "'Wenn es regnet, ist die Straße nass' ⇔ 'Straße nicht nass ⇒ es regnet nicht'."
  },
  {
    "id": "gl-mathe-ext-2",
    "subjectId": "mathe",
    "term": "De Morgan",
    "aliases": ["De Morgansche Regeln", "Negation"],
    "category": "Logik & Mengen",
    "short": "Negationsregeln für UND/ODER sowie Schnitt/Vereinigung: ¬(A ∧ B) = ¬A ∨ ¬B.",
    "detail": "Beim Reinziehen der Negation dreht sich der Operator um: ∧ wird zu ∨ (und umgekehrt). Bei Mengen: (A ∩ B)^c = A^c ∪ B^c.",
    "example": "¬(x > 0 ∧ y < 5) ⇔ (x ≤ 0 ∨ y ≥ 5)."
  },
  {
    "id": "gl-mathe-ext-3",
    "subjectId": "mathe",
    "term": "DNF / KNF",
    "aliases": ["Disjunktive Normalform", "Konjunktive Normalform", "Minterm", "Maxterm"],
    "category": "Logik",
    "short": "DNF: ODER-Verknüpfung von UND-Termen. KNF: UND-Verknüpfung von ODER-Klauseln.",
    "detail": "Aus der Wahrheitstabelle: Für DNF alle Zeilen mit Ergebnis 1 als Minterme (UND) verodern. Für KNF alle Zeilen mit Ergebnis 0 als Maxterme (ODER, Literale negiert!) verunden.",
    "example": "DNF: (A ∧ ¬B) ∨ (¬A ∧ B) | KNF: (A ∨ B) ∧ (¬A ∨ ¬B)."
  },
  {
    "id": "gl-mathe-ext-4",
    "subjectId": "mathe",
    "term": "Vollständige Induktion",
    "aliases": ["Induktionsanfang", "Induktionsschritt", "Induktionsvoraussetzung"],
    "category": "Beweistechnik",
    "short": "Beweisverfahren für Aussagen über alle natürlichen Zahlen n ≥ n0 in 3 Schritten.",
    "detail": "1. Induktionsanfang (IA): Aussage für n = n0 zeigen. 2. Induktionsvoraussetzung (IV): Gelte für ein festes n. 3. Induktionsschritt (IS): Zeige Gültigkeit für n+1 unter Nutzung der IV.",
    "example": "Gaußsche Summenformel: ∑(k=1..n) k = n(n+1)/2."
  },
  {
    "id": "gl-mathe-ext-5",
    "subjectId": "mathe",
    "term": "Restklasse Z/mZ",
    "aliases": ["Modulo", "Kongruenz", "mod m", "Restklassenring"],
    "category": "Zahlentheorie",
    "short": "Menge aller ganzen Zahlen, die bei Division durch m denselben Rest lassen.",
    "detail": "a ≡ b (mod m) bedeutet m | (a - b). In Z/mZ gibt es m Elemente: [0], [1], ..., [m-1]. Ein Element [a] ist genau dann invertierbar, wenn ggT(a, m) = 1.",
    "example": "In Z/5Z: 7 ≡ 2 (mod 5), da 5 | (7-2). Inverses zu 2 ist 3, da 2·3 = 6 ≡ 1."
  },
  {
    "id": "gl-mathe-ext-6",
    "subjectId": "mathe",
    "term": "Eulersche Phi-Funktion",
    "aliases": ["φ(n)", "totient", "teilerfremd"],
    "category": "Zahlentheorie",
    "short": "φ(n) zählt die natürlichen Zahlen k ∈ {1..n}, die zu n teilerfremd sind (ggT(k, n) = 1).",
    "detail": "Für Primzahl p: φ(p) = p - 1. Für Produkt zweier verschiedener Primzahlen p, q: φ(p·q) = (p-1)(q-1). Wichtig für RSA und Satz von Euler: a^φ(n) ≡ 1 (mod n).",
    "example": "φ(15) = φ(3·5) = 2 · 4 = 8."
  },
  {
    "id": "gl-mathe-ext-7",
    "subjectId": "mathe",
    "term": "Chinesischer Restsatz",
    "aliases": ["CRT", "Simultane Kongruenzen"],
    "category": "Zahlentheorie",
    "short": "Löst ein System simultaner Kongruenzen x ≡ a_i (mod m_i) bei paarweise teilerfremden Moduln.",
    "detail": "Wenn ggT(m_i, m_j) = 1, existiert eine eindeutige Lösung modulo M = m_1 · m_2 · ... · m_k. Konstruktion über M_i = M/m_i und deren Inverse y_i ≡ M_i^(-1) (mod m_i).",
    "example": "x ≡ 2 (mod 3), x ≡ 3 (mod 5) -> eindeutige Lösung x ≡ 8 (mod 15)."
  },
  {
    "id": "gl-mathe-ext-8",
    "subjectId": "mathe",
    "term": "Äquivalenzrelation",
    "aliases": ["reflexiv", "symmetrisch", "transitiv", "Äquivalenzklasse"],
    "category": "Relationen",
    "short": "Relation ~ auf einer Menge, die reflexiv, symmetrisch und transitiv ist.",
    "detail": "Reflexiv: a ~ a. Symmetrisch: a ~ b ⇒ b ~ a. Transitiv: a ~ b ∧ b ~ c ⇒ a ~ c. Jede Äquivalenzrelation zerlegt die Grundmenge in disjunkte Äquivalenzklassen.",
    "example": "Kongruenz mod m ist eine Äquivalenzrelation auf Z."
  },
  {
    "id": "gl-mathe-ext-9",
    "subjectId": "mathe",
    "term": "Injektiv / Surjektiv / Bijektiv",
    "aliases": ["Abbildung", "Umkehrfunktion", "eineindeutig"],
    "category": "Funktionen",
    "short": "Injektiv: höchstens 1 Urbild. Surjektiv: mindestens 1 Urbild. Bijektiv: genau 1 Urbild (invertierbar).",
    "detail": "Injektiv: f(x1) = f(x2) ⇒ x1 = x2. Surjektiv: Bild(f) = Zielmenge. Bijektiv = injektiv + surjektiv; nur bijektive Funktionen besitzen eine Umkehrfunktion f^(-1).",
    "example": "f: R → R, x ↦ x^2 ist weder injektiv noch surjektiv."
  },
  {
    "id": "gl-mathe-ext-10",
    "subjectId": "mathe",
    "term": "Landau O-Notation",
    "aliases": ["Big-O", "Laufzeitkomplexität", "Asymptotik"],
    "category": "Komplexität",
    "short": "Beschreibt die asymptotische obere Schranke des Wachstums einer Funktion (z.B. Laufzeit).",
    "detail": "f(n) ∈ O(g(n)), wenn es c > 0 und n0 gibt, sodass f(n) ≤ c·g(n) für alle n ≥ n0. Konstante Faktoren und niedrigere Terme fallen weg: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n).",
    "example": "3n^2 + 10n + 5 ∈ O(n^2)."
  },
  {
    "id": "gl-mathe-ext-11",
    "subjectId": "mathe",
    "term": "Adjazenzmatrix",
    "aliases": ["Graphdarstellung", "Knotengrad", "Matrix"],
    "category": "Graphentheorie",
    "short": "n×n-Matrix A eines Graphen, wobei A[i][j] = 1 (oder Gewicht), falls Kante (i, j) existiert.",
    "detail": "Bei ungerichteten Graphen ist die Adjazenzmatrix symmetrisch. Die Zeilensumme ergibt den Ausgangsgrad. Die Potenz A^k gibt die Anzahl der Wege der Länge k zwischen i und j an.",
    "example": "Speicherbedarf immer Θ(n^2), Kantenabfrage in O(1)."
  },
  {
    "id": "gl-mathe-ext-12",
    "subjectId": "mathe",
    "term": "Euler-Kreis vs. Hamilton-Kreis",
    "aliases": ["Eulerzug", "Hamiltonkreis", "Knotengrad"],
    "category": "Graphentheorie",
    "short": "Euler-Kreis nutzt jede Kante genau einmal; Hamilton-Kreis besucht jeden Knoten genau einmal.",
    "detail": "Euler-Kreis existiert in zusammenhängendem ungerichtetem Graph genau dann, wenn alle Knoten geraden Grad haben (leicht prüfbar). Für Hamilton-Kreise gibt es kein einfaches notwendiges+hinreichendes Kriterium (NP-vollständig).",
    "example": "Haus vom Nikolaus: 2 Knoten mit ungeradem Grad -> offener Eulerweg, kein Eulerkreis."
  },
  // --- BWL ---
  {
    "id": "gl-bwl-ext-1",
    "subjectId": "bwl",
    "term": "Break-Even-Point",
    "aliases": ["BEP", "Gewinnschwelle", "Nutzenschwelle"],
    "category": "Kostenrechnung",
    "short": "Absatzmenge, bei der Erlös und Gesamtkosten exakt gleich sind (Gewinn = 0).",
    "detail": "Formel: x_BEP = Fixkosten (K_f) / Stückdeckungsbeitrag (p - k_v). Ab dieser Menge wird Gewinn erzielt.",
    "example": "K_f = 10.000 €, p = 50 €, k_v = 30 € -> db = 20 € -> x_BEP = 500 Stück."
  },
  {
    "id": "gl-bwl-ext-2",
    "subjectId": "bwl",
    "term": "Deckungsbeitrag",
    "aliases": ["db", "DB", "Teilkostenrechnung"],
    "category": "Kostenrechnung",
    "short": "Differenz zwischen Erlös und variablen Kosten; dient zur Deckung der Fixkosten.",
    "detail": "Stück-DB: db = p - k_v. Gesamt-DB: DB = E - K_v = x · db. Betriebsergebnis = DB - K_f. Wichtig für kurzfristige Preisuntergrenzen (p = k_v).",
    "example": "Preis 80 €, variable Kosten 50 € -> db = 30 € pro Stück."
  },
  {
    "id": "gl-bwl-ext-3",
    "subjectId": "bwl",
    "term": "Bilanz / GuV",
    "aliases": ["Gewinn- und Verlustrechnung", "Jahresabschluss", "Erfolgskonten"],
    "category": "Rechnungswesen",
    "short": "Bilanz zeigt Vermögen & Kapital zu einem Stichtag; GuV zeigt Erträge & Aufwendungen eines Zeitraums.",
    "detail": "Bilanz = Bestandsrechnung (Zeitpunkt: 31.12.). GuV = Zeitraumrechnung (01.01.–31.12.), deren Saldo (Jahresüberschuss/-fehlbetrag) das Eigenkapital in der Bilanz verändert.",
    "example": "Erträge 200.000 € - Aufwendungen 170.000 € = 30.000 € Jahresüberschuss."
  },
  {
    "id": "gl-bwl-ext-4",
    "subjectId": "bwl",
    "term": "Abschreibung",
    "aliases": ["AfA", "linear", "degressiv", "Buchwert"],
    "category": "Rechnungswesen",
    "short": "Wertminderung von Anlagevermögen über die Nutzungsdauer (aufwandswirksam, aber nicht zahlungswirksam).",
    "detail": "Linear: jährlich gleicher Betrag = (Anschaffungskosten - Restwert) / Nutzungsdauer. Geometrisch-degressiv: fester Prozentsatz vom jeweiligen Restbuchwert.",
    "example": "Maschine 50.000 €, 5 Jahre linear -> 10.000 € Abschreibung/Jahr."
  },
  {
    "id": "gl-bwl-ext-5",
    "subjectId": "bwl",
    "term": "ABC-Analyse",
    "aliases": ["Pareto", "80-20-Regel", "Materialwirtschaft"],
    "category": "Materialwirtschaft",
    "short": "Klassifizierung von Gütern nach ihrem Wertanteil am Gesamtverbrauch (A: hoch, B: mittel, C: gering).",
    "detail": "A-Güter: ~70–80 % Wertanteil bei nur ~10–20 % Mengenanteil (intensive Steuerung). C-Güter: geringer Wert, hohe Menge (einfache Pauschalen).",
    "example": "Schrauben (C-Gut) vs. Prozessoren (A-Gut)."
  },
  {
    "id": "gl-bwl-ext-6",
    "subjectId": "bwl",
    "term": "Optimale Bestellmenge",
    "aliases": ["Andler-Formel", "Losgröße", "Bestellkosten"],
    "category": "Materialwirtschaft",
    "short": "Bestellmenge, die die Summe aus Bestellfixkosten und Lagerhaltungskosten minimiert.",
    "detail": "Andler-Formel: x_opt = √( (200 · M · K_B) / (p · q) ), mit Jahresbedarf M, Bestellkosten K_B, Preis p, Lagerkostensatz q (%).",
    "example": "Schnittpunkt von sinkenden Bestellkosten und steigenden Lagerkosten."
  },
  {
    "id": "gl-bwl-ext-7",
    "subjectId": "bwl",
    "term": "Liquidität",
    "aliases": ["Liquidität 1./2./3. Grades", "Zahlungsfähigkeit", "Working Capital"],
    "category": "Finanzierung",
    "short": "Fähigkeit eines Unternehmens, fällige Zahlungsverpflichtungen fristgerecht zu erfüllen.",
    "detail": "1. Grades (Barliquidität) = Flüssige Mittel / kurzfr. FK. 2. Grades = (Flüssige Mittel + Forderungen) / kurzfr. FK (Ziel ≥ 100 %). 3. Grades = Umlaufvermögen / kurzfr. FK (Ziel ≥ 200 %).",
    "example": "Zahlungsunfähigkeit (Illiquidität) ist ein gesetzlicher Insolvenzgrund."
  },
  {
    "id": "gl-bwl-ext-8",
    "subjectId": "bwl",
    "term": "ROI / Rentabilität",
    "aliases": ["Eigenkapitalrentabilität", "Gesamtkapitalrentabilität", "Umsatzrentabilität"],
    "category": "Kennzahlen",
    "short": "Verhältnis einer Erfolgsgröße (Gewinn) zum eingesetzten Kapital oder Umsatz in Prozent.",
    "detail": "EK-Rentabilität = Gewinn / EK. GK-Rentabilität = (Gewinn + FK-Zinsen) / GK. ROI = Umsatzrentabilität × Kapitalumschlag = Gewinn / GK.",
    "example": "Gewinn 20.000 € bei GK 200.000 € -> ROI = 10 %."
  },
  {
    "id": "gl-bwl-ext-9",
    "subjectId": "bwl",
    "term": "Marketing-Mix 4P",
    "aliases": ["Product", "Price", "Place", "Promotion"],
    "category": "Marketing",
    "short": "Die vier operativen Marketinginstrumente: Produkt-, Preis-, Distributions- und Kommunikationspolitik.",
    "detail": "Product (Qualität, Design, Marke), Price (Rabatte, Zahlungsbedingungen), Place (Vertriebskanäle, Logistik), Promotion (Werbung, PR, Social Media).",
    "example": "Apple kombiniert Premium-Price mit selektivem Place (Apple Stores)."
  },
  // --- E-Gov ---
  {
    "id": "gl-egov-ext-1",
    "subjectId": "egov",
    "term": "OZG 2.0",
    "aliases": ["OZG-Änderungsgesetz", "Rechtsanspruch", "Ende-zu-Ende"],
    "category": "Recht & Gesetz",
    "short": "Weiterentwicklung des Onlinezugangsgesetzes mit Fokus auf Ende-zu-Ende-Digitalisierung und Rechtsanspruch.",
    "detail": "Verankert das 'Digital-Only'-Prinzip für Unternehmensleistungen, stärkt die BundID als zentrales Bürgerkonto und führt ab 2028 einen einklagbaren Rechtsanspruch auf digitalen Zugang zu Bundesleistungen ein.",
    "example": "Antrag -> digitale Prüfung -> digitaler Bescheid ohne Medienbruch."
  },
  {
    "id": "gl-egov-ext-2",
    "subjectId": "egov",
    "term": "Once-Only / NOOTS",
    "aliases": ["Registermodernisierung", "Nachweisabruf", "Steuer-ID"],
    "category": "Architektur",
    "short": "Bürger müssen Daten der Verwaltung nur einmal mitteilen; Behörden rufen Nachweise über NOOTS ab.",
    "detail": "Das National Once-Only Technical System (NOOTS) verbindet Register (z.B. Melderegister, Standesamt) sicher über das Identitätsmerkmal (Steuer-ID) mit Online-Portalen.",
    "example": "Geburtsurkunde wird beim Elterngeldantrag automatisch abgerufen."
  },
  {
    "id": "gl-egov-ext-3",
    "subjectId": "egov",
    "term": "FIM",
    "aliases": ["Föderales Informationsmanagement", "Leika", "Prozessbausteine"],
    "category": "Standardisierung",
    "short": "Standardisierter Baukasten für Verwaltungsleistungen (Leistungsbeschreibungen, Datenfelder, Prozesse).",
    "detail": "FIM besteht aus drei Bausteinen: Leistungen (LeiKa-ID), Datenfelder (XDF) und Prozesse (BPMN-Referenzprozesse). Verhindert, dass jede Kommune Anträge neu erfindet.",
    "example": "Einheitliches FIM-Stammschema für den Antrag auf Wohngeld."
  },
  {
    "id": "gl-egov-ext-4",
    "subjectId": "egov",
    "term": "XÖV",
    "aliases": ["XMeld", "XRechnung", "XML", "Interoperabilität"],
    "category": "Standards",
    "short": "Familie XML-basierter Datenaustauschstandards für die öffentliche Verwaltung in Deutschland.",
    "detail": "Sorgt für semantische und syntaktische Interoperabilität zwischen Fachverfahren verschiedener Hersteller (z.B. XMeld im Meldewesen, XBau, XRechnung).",
    "example": "Umzugsmeldung zwischen zwei Städten erfolgt per XMeld-Nachricht."
  },
  {
    "id": "gl-egov-ext-5",
    "subjectId": "egov",
    "term": "BundID",
    "aliases": ["Nutzerkonto", "eID", "Postfach", "Vertrauensniveau"],
    "category": "Identität",
    "short": "Zentrales Nutzerkonto des Bundes für Bürger zur sicheren Anmeldung und Kommunikation mit Behörden.",
    "detail": "Unterstützt verschiedene Vertrauensniveaus nach eIDAS: Basis (Benutzername/Passwort), Substantiell (ELSTER) und Hoch (Online-Ausweisfunktion / eID).",
    "example": "BAföG-Digital nutzt BundID mit eID-Funktion auf Vertrauensniveau 'Hoch'."
  },
  {
    "id": "gl-egov-ext-6",
    "subjectId": "egov",
    "term": "Verwaltungsakt § 35 VwVfG",
    "aliases": ["VA", "Behörde", "Einzelfall", "Außenwirkung"],
    "category": "Verwaltungsrecht",
    "short": "Hoheitliche Maßnahme einer Behörde zur Regelung eines Einzelfalls auf dem Gebiet des öffentlichen Rechts mit Außenwirkung.",
    "detail": "6 Tatbestandsmerkmale: (1) Maßnahme, (2) Behörde, (3) öffentliches Recht, (4) hoheitlich, (5) Einzelfall, (6) unmittelbare Außenwirkung. Auch vollautomatisiert möglich (§ 35a VwVfG).",
    "example": "Steuerbescheid, Baugenehmigung, Führerscheinentzug."
  },
  {
    "id": "gl-egov-ext-7",
    "subjectId": "egov",
    "term": "E-Akte / GoBD",
    "aliases": ["Schriftgutverwaltung", "Revisionssicherheit", "TR-RESISCAN"],
    "category": "Digitalisierung",
    "short": "Elektronische Aktenführung nach Grundsätzen der Vollständigkeit, Unveränderbarkeit und Nachvollziehbarkeit.",
    "detail": "Die E-Akte ersetzt Papierakten (Vorgangsbearbeitung, Aktenplan). GoBD / TR-RESISCAN regeln u.a. das ersetzende Scannen und die revisionssichere Langzeitarchivierung.",
    "example": "Jede Änderung an einem Dokument wird mit Zeitstempel protokolliert."
  },
  {
    "id": "gl-egov-ext-8",
    "subjectId": "egov",
    "term": "BPMN 2.0",
    "aliases": ["Prozessmodellierung", "Pool", "Lane", "Gateway"],
    "category": "Prozessmanagement",
    "short": "Standardisierte grafische Notation zur Modellierung von Geschäfts- und Verwaltungsprozessen.",
    "detail": "Kernelemente: Ereignisse (Kreis), Aktivitäten/Tasks (abgerundetes Rechteck), Gateways (Raute: XOR, AND, OR), Pools (Organisationen) und Lanes (Rollen).",
    "example": "XOR-Gateway (×) verzweigt exklusiv in genau einen Pfad."
  },
  // --- MCI ---
  {
    "id": "gl-mci-ext-1",
    "subjectId": "mci",
    "term": "ISO 9241-11 / 110 / 210",
    "aliases": ["Usability", "Dialogprinzipien", "HCD", "Gebrauchstauglichkeit"],
    "category": "Normen",
    "short": "Normenreihe für Ergonomie der Mensch-System-Interaktion: Definition (11), Dialogprinzipien (110), Prozess (210).",
    "detail": "9241-11: Effektivität, Effizienz, Zufriedenstellung. 9241-110: 7 Interaktionsprinzipien (Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität, Lernförderlichkeit, Steuerbarkeit, Fehlertoleranz, Individualisierbarkeit). 9241-210: Human-Centered Design.",
    "example": "Fehlertoleranz: 'Rückgängig'-Button nach versehentlichem Löschen."
  },
  {
    "id": "gl-mci-ext-2",
    "subjectId": "mci",
    "term": "Fitts' Law",
    "aliases": ["Fittssches Gesetz", "Zeigebewegung", "Index of Difficulty"],
    "category": "Kognitionspsychologie",
    "short": "Die Zeit zum Erreichen eines Ziels hängt vom Verhältnis aus Distanz (D) und Zielgröße (W) ab.",
    "detail": "Formel: MT = a + b · log2(D/W + 1). Große und nahe Schaltflächen sind schneller treffbar. Bildschirmränder haben unendliche effektive Breite (z.B. macOS-Menüleiste).",
    "example": "Wichtige Call-to-Action-Buttons groß und nah am Fokus platzieren."
  },
  {
    "id": "gl-mci-ext-3",
    "subjectId": "mci",
    "term": "Hick-Hyman Law",
    "aliases": ["Hicksches Gesetz", "Entscheidungszeit", "Auswahlmöglichkeiten"],
    "category": "Kognitionspsychologie",
    "short": "Die Reaktions-/Entscheidungszeit steigt logarithmisch mit der Anzahl der Wahlmöglichkeiten (n).",
    "detail": "Formel: RT = a + b · log2(n + 1). Zu viele Menüpunkte überfordern Nutzer; Gruppierung und progressive Offenlegung reduzieren die Entscheidungszeit.",
    "example": "7±2 Menüpunkte statt einer 40-Punkte-Liste."
  },
  {
    "id": "gl-mci-ext-4",
    "subjectId": "mci",
    "term": "SUS-Score",
    "aliases": ["System Usability Scale", "Fragebogen", "Usability-Evaluation"],
    "category": "Evaluation",
    "short": "Standardisierter 10-Item-Fragebogen zur schnellen Messung der wahrgenommenen Usability (0–100 Punkte).",
    "detail": "5-stufige Likert-Skala, abwechselnd positiv und negativ formuliert. Auswertung: ungerade Items (Wert - 1), gerade Items (5 - Wert), Summe × 2,5. Ein Score ≥ 68 gilt als überdurchschnittlich.",
    "example": "SUS = 82 bedeutet exzellente wahrgenommene Gebrauchstauglichkeit."
  },
  {
    "id": "gl-mci-ext-5",
    "subjectId": "mci",
    "term": "Affordance / Signifier",
    "aliases": ["Angebotscharakter", "Don Norman", "Wahrnehmbarkeit"],
    "category": "Design-Prinzipien",
    "short": "Affordance ist die tatsächliche Handlungsmöglichkeit; Signifier ist der sichtbare Hinweis darauf.",
    "detail": "Nach Don Norman: Eine flache Türplatte bietet Drücken (Affordance), das Schild 'Drücken' oder ein Griff ist der Signifier. Im UI z.B. Schatten/Unterstreichung als Signifier für Klickbarkeit.",
    "example": "Blau unterstrichener Text signalisiert einen klickbaren Link."
  },
  {
    "id": "gl-mci-ext-6",
    "subjectId": "mci",
    "term": "Heuristische Evaluation",
    "aliases": ["Nielsen", "10 Heuristiken", "Experteninspektion"],
    "category": "Evaluation",
    "short": "Inspektionsmethode, bei der 3–5 Experten ein UI unabhängig anhand von 10 Usability-Heuristiken prüfen.",
    "detail": "Nielsens Heuristiken umfassen u.a. Sichtbarkeit des Systemstatus, Konsistenz, Fehlervermeidung, Wiedererkennen statt Erinnern, Hilfe & Dokumentation.",
    "example": "Günstiger und schneller als ein vollständiger Nutzertest im Labor."
  },
  {
    "id": "gl-mci-ext-7",
    "subjectId": "mci",
    "term": "WCAG POUR",
    "aliases": ["Barrierefreiheit", "Accessibility", "BITV", "Kontrast"],
    "category": "Barrierefreiheit",
    "short": "Die 4 Grundprinzipien der Web-Barrierefreiheit: Perceivable, Operable, Understandable, Robust.",
    "detail": "Wahrnehmbar (Alt-Texte, Kontrast ≥ 4,5:1), Bedienbar (Tastaturfokus, keine Zeitfallen), Verständlich (klare Sprache, Fehlermeldungen), Robust (sauberes HTML für Screenreader).",
    "example": "Level AA ist Standard für öffentliche Stellen (BITV 2.0)."
  },
  {
    "id": "gl-mci-ext-8",
    "subjectId": "mci",
    "term": "Persona / Empathy Map",
    "aliases": ["Nutzungskontext", "User Research", "Szenario"],
    "category": "HCD-Prozess",
    "short": "Persona ist ein fiktiver, datenbasierter Archetyp der Zielgruppe; Empathy Map erfasst Denken, Fühlen, Sagen, Tun.",
    "detail": "Hilft Entwicklerteams im Human-Centered Design, Empathie für reale Nutzerbedürfnisse und Schmerzpunkte zu entwickeln, statt für sich selbst zu designen.",
    "example": "'Anna, 24, Erstsemester-Studentin, nutzt Lern-App mobil in der Bahn'."
  },
  {
    "id": "gl-soop-exp-1",
    "subjectId": "soop-java",
    "term": "char vs. String",
    "aliases": ["Zeichentyp", "Zeichenkette", "Primitive vs. Objekt"],
    "category": "Datentypen",
    "short": "char ist ein primitiver 16-Bit-Unicode-Typ ('A'); String ist eine unveränderliche (immutable) Objektklasse (\"A\").",
    "detail": "char belegt 2 Bytes und wird mit einfachen Anführungszeichen notiert; Vergleiche erfolgen mit ==. String ist eine Referenzklasse mit doppelten Anführungszeichen; inhaltliche Vergleiche erfordern .equals(), da == nur Referenzen prüft.",
    "example": "char c = 'x'; String s = \"x\"; // s.equals(\"x\") ist true"
  },
  {
    "id": "gl-soop-exp-2",
    "subjectId": "soop-java",
    "term": "StringBuilder",
    "aliases": ["Mutable String", "append", "Konkatenation"],
    "category": "Zeichenketten",
    "short": "Veränderliche Zeichenketten-Klasse für effiziente String-Manipulation in Schleifen.",
    "detail": "Da String-Objekte immutable sind, erzeugt + in Schleifen jedes Mal neue Objekte (O(n²)). StringBuilder modifiziert ein internes char-Array in-place (O(n)) und liefert am Ende per .toString() einen String.",
    "example": "StringBuilder sb = new StringBuilder(); for(int i=0;i<5;i++) sb.append(i);"
  },
  {
    "id": "gl-soop-exp-3",
    "subjectId": "soop-java",
    "term": "Modulo & Ganzzahldivision",
    "aliases": ["%", "/", "Restoperator", "Integer Division"],
    "category": "Operatoren",
    "short": "Ganzzahldivision (/) schneidet Nachkommastellen ab; Modulo (%) liefert den Divisionsrest.",
    "detail": "Bei zwei int-Operanden führt / in Java eine Ganzzahldivision durch (7 / 2 == 3). Für Gleitkommaergebnisse muss mindestens ein Operand double/float sein. Modulo (%) ist zentral für Teilbarkeit, Zyklen und Ziffernextraktion.",
    "example": "17 / 5 == 3; 17 % 5 == 2; n % 10 liefert die letzte Ziffer."
  },
  {
    "id": "gl-soop-exp-4",
    "subjectId": "soop-java",
    "term": "Trailing Spaces & Zeilenumbruch (\\n)",
    "aliases": ["Whitespace", "trim", "println", "Ausgabeformatierung"],
    "category": "Ein-/Ausgabe",
    "short": "Überflüssige Leerzeichen am Zeilenende (Trailing Spaces) und fehlende/falsche \\n führen in automatischen Tests (JACK) oft zu Punktabzug.",
    "detail": "Viele Testsysteme vergleichen Konsolenausgaben zeichenweise. System.out.println() hängt automatisch einen Zeilenumbruch an, System.out.print() nicht. Bei Listenausgaben sollte kein Leerzeichen nach dem letzten Element stehen.",
    "example": "if (i > 0) System.out.print(\" \"); System.out.print(arr[i]);"
  },
  {
    "id": "gl-soop-exp-5",
    "subjectId": "soop-java",
    "term": "Methodenüberladung (Overloading)",
    "aliases": ["Overloading", "Signatur", "Parameterliste"],
    "category": "Methoden",
    "short": "Mehrere Methoden desselben Namens in einer Klasse mit unterschiedlicher Parameterliste (Anzahl oder Typen).",
    "detail": "Der Compiler wählt anhand der Argumente beim Aufruf die passende Methode (statische Bindung). Der Rückgabetyp allein reicht zur Unterscheidung nicht aus.",
    "example": "int add(int a, int b) und double add(double a, double b)."
  },
  {
    "id": "gl-soop-exp-6",
    "subjectId": "soop-java",
    "term": "Rekursion & Basisfall",
    "aliases": ["Rekursiver Aufruf", "Abbruchbedingung", "StackOverflowError"],
    "category": "Algorithmen",
    "short": "Eine Methode ruft sich selbst auf, bis ein Basisfall (Abbruchbedingung) ohne weiteren Selbstaufruf erreicht wird.",
    "detail": "Jeder rekursive Aufruf legt einen neuen Call-Frame auf dem Stack ab. Fehlt der Basisfall oder nähert sich der Parameter ihm nicht an, entsteht ein StackOverflowError.",
    "example": "int fak(int n) { return (n <= 1) ? 1 : n * fak(n - 1); }"
  },
  {
    "id": "gl-soop-exp-7",
    "subjectId": "soop-java",
    "term": "Call-by-Value vs. Referenz",
    "aliases": ["Wertübergabe", "Referenzübergabe", "Objektreferenz"],
    "category": "Speichermodell",
    "short": "Java nutzt immer Call-by-Value: Bei Primitiven wird der Wert kopiert, bei Objekten der Wert der Referenz.",
    "detail": "Änderungen an einem primitiven Parameter bleiben lokal. Bei Objekten zeigt die kopierte Referenz auf dasselbe Heap-Objekt – dessen Attribute lassen sich ändern, ein Neuzuweisen des Parameters (p = new ...) wirkt jedoch nicht nach außen.",
    "example": "void f(int[] a) { a[0] = 99; } ändert das Original-Array; a = new int[2] nicht."
  },
  {
    "id": "gl-soop-exp-8",
    "subjectId": "soop-java",
    "term": "Konstruktor & this",
    "aliases": ["Initialisierung", "Standardkonstruktor", "this-Referenz"],
    "category": "OOP-Grundlagen",
    "short": "Spezielle Methode ohne Rückgabetyp zur Objektinitialisierung; this referenziert das aktuelle Objekt.",
    "detail": "this.feld unterscheidet Instanzvariablen von gleichnamigen Parametern. Mit this(...) kann ein Konstruktor einen anderen Konstruktor derselben Klasse aufrufen (muss die erste Anweisung sein).",
    "example": "public Punkt(int x) { this(x, 0); } // delegiert an Punkt(int, int)"
  },
  {
    "id": "gl-soop-exp-9",
    "subjectId": "soop-java",
    "term": "Vererbung (extends & super)",
    "aliases": ["Subklasse", "Superklasse", "Überschreiben"],
    "category": "OOP-Konzepte",
    "short": "Unterklassen erben Attribute und Methoden der Oberklasse via extends; super greift auf die Oberklasse zu.",
    "detail": "Java unterstützt nur Einfachvererbung bei Klassen. super(...) ruft den Konstruktor der Elternklasse auf; super.methode() ruft eine überschriebene Methode der Elternklasse auf.",
    "example": "class Hund extends Tier { Hund(String n) { super(n); } }"
  },
  {
    "id": "gl-soop-exp-10",
    "subjectId": "soop-java",
    "term": "Polymorphie & späte Bindung",
    "aliases": ["Dynamic Dispatch", "Override", "Statischer vs. dynamischer Typ"],
    "category": "OOP-Konzepte",
    "short": "Eine Variable vom Obertyp kann Objekte verschiedener Untertypen halten; zur Laufzeit entscheidet der dynamische Typ.",
    "detail": "Bei überschriebenen Methoden (@Override) wählt die JVM zur Laufzeit die Implementierung des tatsächlichen Objekts (späte/dynamische Bindung), nicht die des deklarierten Variablentyps.",
    "example": "Tier t = new Hund(); t.laut(); // ruft Hund.laut() auf"
  },
  {
    "id": "gl-soop-exp-11",
    "subjectId": "soop-java",
    "term": "Abstrakte Klasse vs. Interface",
    "aliases": ["abstract", "implements", "Mehrfachvererbung"],
    "category": "OOP-Konzepte",
    "short": "Abstrakte Klassen können Zustand und Teilimplementierungen halten; Interfaces definieren reine Verträge (mehrfach implementierbar).",
    "detail": "Eine Klasse kann nur eine (abstrakte) Klasse erweitern (extends), aber beliebig viele Interfaces implementieren (implements). Seit Java 8 dürfen Interfaces auch default- und static-Methoden enthalten.",
    "example": "interface Druckbar { void drucken(); } class Rechnung implements Druckbar { ... }"
  },
  {
    "id": "gl-soop-exp-12",
    "subjectId": "soop-java",
    "term": "Exceptions (try-catch-finally)",
    "aliases": ["Checked vs. Unchecked", "throw", "throws", "Fehlerbehandlung"],
    "category": "Fehlerbehandlung",
    "short": "Strukturierte Ausnahmebehandlung: try überwacht Code, catch fängt Fehler, finally läuft immer.",
    "detail": "Checked Exceptions (z.B. IOException) müssen abgefangen oder mit throws deklariert werden. Unchecked Exceptions (RuntimeException, z.B. NullPointerException) nicht. finally eignet sich zum Schließen von Ressourcen.",
    "example": "try { int x = 1/0; } catch (ArithmeticException e) { System.out.println(\"Fehler\"); }"
  },
  {
    "id": "gl-gdi-exp-1",
    "subjectId": "gdi",
    "term": "UPN (Umgekehrte Polnische Notation)",
    "aliases": ["Postfixnotation", "RPN", "Kellerautomat"],
    "category": "Rechnerarchitektur",
    "short": "Klammerfreie Postfix-Schreibweise für Ausdrücke, bei der Operatoren hinter ihren Operanden stehen.",
    "detail": "Auswertung erfolgt linear mit einem Stack: Operanden werden gepusht, Operatoren poppen die benötigten Operanden, rechnen und pushen das Ergebnis zurück. Ideal für Compiler und Stack-Maschinen.",
    "example": "(3 + 4) * 5 -> UPN: 3 4 + 5 * -> Ergebnis: 35."
  },
  {
    "id": "gl-gdi-exp-2",
    "subjectId": "gdi",
    "term": "8-Bit-Assembler & Überlauf",
    "aliases": ["Akkumulator", "Carry-Flag", "Overflow", "Maschinensprache"],
    "category": "Rechnerarchitektur",
    "short": "Hardwarenahe Programmierung mit Registern (z.B. ACC) und Statusflags wie Carry (C) und Overflow (V).",
    "detail": "Ein Überlauf (Overflow) tritt im Zweierkomplement auf, wenn das Ergebnis den darstellbaren Bereich [-128, 127] verlässt (z.B. 100 + 50 = -106). Das Carry-Flag zeigt einen Übertrag bei vorzeichenlosen Zahlen an.",
    "example": "LDA #100; ADD #50 -> Ergebnis im 8-Bit-Zweierkomplement fehlerhaft (V=1)."
  },
  {
    "id": "gl-gdi-exp-3",
    "subjectId": "gdi",
    "term": "Von-Neumann-Architektur",
    "aliases": ["Von-Neumann-Flaschenhals", "Fetch-Decode-Execute", "Steuerwerk"],
    "category": "Rechnerarchitektur",
    "short": "Rechnermodell mit gemeinsamem Speicher für Daten und Programme sowie Rechenwerk, Steuerwerk und I/O.",
    "detail": "Befehle werden zyklisch im Fetch-Decode-Execute-Zyklus abgearbeitet. Da Daten und Befehle denselben Bus nutzen, entsteht der Von-Neumann-Flaschenhals.",
    "example": "PC (Program Counter) zeigt auf den nächsten Befehl im Hauptspeicher."
  },
  {
    "id": "gl-gdi-exp-4",
    "subjectId": "gdi",
    "term": "Stack & Call-Frame",
    "aliases": ["Aufrufstapel", "Stackpointer", "LIFO"],
    "category": "Speicherorganisation",
    "short": "LIFO-Speicherbereich für Funktionsaufrufe, Rücksprungadressen, Parameter und lokale Variablen.",
    "detail": "Bei jedem Funktionsaufruf wird ein neuer Call-Frame (Aktivierungsdatensatz) auf den Stack gelegt; bei return wird er wieder freigegeben.",
    "example": "Tiefe Rekursion ohne Abbruch führt zum Stack Overflow."
  },
  {
    "id": "gl-gdi-exp-5",
    "subjectId": "gdi",
    "term": "Kontextfreie Grammatik (Typ 2)",
    "aliases": ["CFG", "Chomsky-Hierarchie", "Ableitungsbaum", "BNF"],
    "category": "Formale Sprachen",
    "short": "Grammatik mit Produktionsregeln der Form A -> α (links genau ein Nichtterminal).",
    "detail": "Typ-2-Sprachen werden von Kellerautomaten (PDA) akzeptiert und beschreiben die Syntax fast aller Programmiersprachen (z.B. geklammerte Ausdrücke, a^n b^n).",
    "example": "S -> aSb | ε erzeugt {a^n b^n | n ≥ 0}."
  },
  {
    "id": "gl-gdi-exp-6",
    "subjectId": "gdi",
    "term": "Pumping-Lemma",
    "aliases": ["Schleifensatz", "Nicht-Regularität"],
    "category": "Formale Sprachen",
    "short": "Notwendige Bedingung für reguläre (bzw. kontextfreie) Sprachen, um per Widerspruch Nicht-Regularität zu beweisen.",
    "detail": "Jedes hinreichend lange Wort z einer regulären Sprache lässt sich in uvw zerlegen (|uv| ≤ n, |v| ≥ 1), sodass uv^i w für alle i ≥ 0 ebenfalls in der Sprache liegt.",
    "example": "Beweis, dass L = {a^n b^n} nicht regulär ist, da Aufpumpen von v das Gleichgewicht zerstört."
  },
  {
    "id": "gl-gdi-exp-7",
    "subjectId": "gdi",
    "term": "Turing-Vollständigkeit & Halteproblem",
    "aliases": ["Turing-Maschine", "Unentscheidbarkeit", "Berechenbarkeit"],
    "category": "Berechenbarkeit",
    "short": "Ein System ist Turing-vollständig, wenn es jede berechenbare Funktion ausführen kann; das Halteproblem ist prinzipiell unentscheidbar.",
    "detail": "Es gibt keinen Algorithmus (Turing-Maschine), der für jedes beliebige Programm und jede Eingabe entscheiden kann, ob das Programm terminiert oder endlos läuft (Diagonalisierungsbeweis nach Turing).",
    "example": "Java, Python und C sind Turing-vollständig; reguläre Ausdrücke nicht."
  },
  {
    "id": "gl-gdi-exp-8",
    "subjectId": "gdi",
    "term": "BPE-Tokenisierung & Transformer",
    "aliases": ["Byte-Pair Encoding", "Self-Attention", "LLM"],
    "category": "KI & Sprachmodelle",
    "short": "BPE zerlegt Text in häufige Subword-Tokens; Transformer verarbeiten Token-Sequenzen parallel mittels Self-Attention.",
    "detail": "Byte-Pair Encoding verschmilzt iterativ die häufigsten Zeichenpaare zu neuen Tokens. Transformer nutzen Attention-Gewichte, um Kontextbeziehungen zwischen allen Tokens einer Sequenz gleichzeitig zu berechnen.",
    "example": "'Unabhängigkeit' -> ['Un', 'abhängig', 'keit']."
  },
  {
    "id": "gl-gdi-exp-9",
    "subjectId": "gdi",
    "term": "Ethernet-Frame & CSMA/CD",
    "aliases": ["MAC-Adresse", "Kollisionserkennung", "Layer 2"],
    "category": "Rechnernetze",
    "short": "Datenpaket auf Sicherungsschicht (Layer 2) mit 48-Bit-MAC-Adressen; CSMA/CD regelt den Medienzugriff.",
    "detail": "Carrier Sense Multiple Access with Collision Detection: Sender horcht auf Leitung, sendet bei freiem Medium und bricht bei Kollision mit zufälliger Wartezeit (Backoff) ab. In modernen geswitchten Netzen (Vollduplex) kaum noch nötig.",
    "example": "MAC-Adresse: 00:1A:2B:3C:4D:5E."
  },
  {
    "id": "gl-gdi-exp-10",
    "subjectId": "gdi",
    "term": "TCP-Handshake & UDP",
    "aliases": ["3-Wege-Handshake", "SYN-ACK", "Verbindungsorientiert vs. Verbindungslos"],
    "category": "Rechnernetze",
    "short": "TCP baut über SYN, SYN-ACK, ACK eine zuverlässige Verbindung auf; UDP sendet verbindungslos ohne Garantie.",
    "detail": "TCP garantiert Reihenfolge, Vollständigkeit und Flusskontrolle (z.B. HTTP, SSH). UDP hat minimalen Overhead und eignet sich für Echtzeitdaten wie Video-Streaming, VoIP oder DNS.",
    "example": "Client -> SYN -> Server -> SYN-ACK -> Client -> ACK."
  },
  {
    "id": "gl-mathe-exp-1",
    "subjectId": "mathe",
    "term": "Periodische Dezimalbrüche -> Bruch",
    "aliases": ["Rationale Zahlen", "Periode", "Zehnerpotenz-Trick"],
    "category": "Zahlentheorie",
    "short": "Umwandlung periodischer Dezimalzahlen in gekürzte Brüche durch Multiplikation mit 10^k und Subtraktion.",
    "detail": "Man setzt x gleich der Zahl, multipliziert mit 10^p (p = Periodenlänge) und subtrahiert x, sodass sich der periodische Teil wegkürzt.",
    "example": "x = 0,3636... -> 100x - x = 36 -> 99x = 36 -> x = 36/99 = 4/11."
  },
  {
    "id": "gl-mathe-exp-2",
    "subjectId": "mathe",
    "term": "Vollständige Induktion",
    "aliases": ["Induktionsanfang", "Induktionsschritt", "Induktionsvoraussetzung"],
    "category": "Beweistechnik",
    "short": "Beweisverfahren für Aussagen über alle natürlichen Zahlen n ≥ n0 in zwei Schritten: Induktionsanfang (IA) und Induktionsschritt (IS).",
    "detail": "Im IA zeigt man die Aussage für n0. Im IS nimmt man die Gültigkeit für ein beliebiges n an (IV) und folgert daraus die Gültigkeit für n + 1.",
    "example": "Gaußsche Summenformel: Σ_{i=1}^n i = n(n+1)/2."
  },
  {
    "id": "gl-mathe-exp-3",
    "subjectId": "mathe",
    "term": "Äquivalenzrelation (R, S, T)",
    "aliases": ["Reflexiv", "Symmetrisch", "Transitiv", "Äquivalenzklasse"],
    "category": "Relationen",
    "short": "Relation, die reflexiv, symmetrisch und transitiv ist; sie zerlegt eine Menge in disjunkte Äquivalenzklassen.",
    "detail": "Reflexiv: (a,a) ∈ R. Symmetrisch: (a,b) ∈ R => (b,a) ∈ R. Transitiv: (a,b),(b,c) ∈ R => (a,c) ∈ R.",
    "example": "Kongruenz modulo m: a ≡ b (mod m)."
  },
  {
    "id": "gl-mathe-exp-4",
    "subjectId": "mathe",
    "term": "Ordnungsrelation",
    "aliases": ["Halbordnung", "Totalordnung", "Antisymmetrisch", "Hasse-Diagramm"],
    "category": "Relationen",
    "short": "Relation, die reflexiv, antisymmetrisch und transitiv ist (Halbordnung).",
    "detail": "Antisymmetrisch: (a,b) ∈ R und (b,a) ∈ R => a = b. Gilt zusätzlich für alle a,b entweder (a,b) oder (b,a), heißt sie Totalordnung.",
    "example": "Teilbarkeit (|) auf ℕ ist eine Halbordnung; (≤) auf ℝ ist eine Totalordnung."
  },
  {
    "id": "gl-mathe-exp-5",
    "subjectId": "mathe",
    "term": "Injektiv / Surjektiv / Bijektiv",
    "aliases": ["Abbildungen", "Umkehrfunktion", "Eineindeutig"],
    "category": "Funktionen",
    "short": "Injektiv: höchstens ein Urbild; Surjektiv: mindestens ein Urbild; Bijektiv: genau ein Urbild (invertierbar).",
    "detail": "Eine Funktion f: A -> B ist bijektiv genau dann, wenn sie sowohl injektiv als auch surjektiv ist. Nur bijektive Funktionen besitzen eine Umkehrfunktion f^-1.",
    "example": "f: ℝ -> ℝ, f(x) = x³ ist bijektiv; f(x) = x² ist weder injektiv noch surjektiv."
  },
  {
    "id": "gl-mathe-exp-6",
    "subjectId": "mathe",
    "term": "Chinesischer Restsatz",
    "aliases": ["CRT", "Simultane Kongruenzen", "Teilerfremd"],
    "category": "Zahlentheorie",
    "short": "System simultaner Kongruenzen x ≡ a_i (mod m_i) hat für paarweise teilerfremde Moduli m_i eine eindeutige Lösung modulo M = Π m_i.",
    "detail": "Man bestimmt M_i = M / m_i und jeweils das modulare Inverse y_i = M_i^-1 mod m_i. Die Lösung ist x ≡ Σ a_i · M_i · y_i (mod M).",
    "example": "x ≡ 2 (mod 3), x ≡ 3 (mod 5) -> x ≡ 8 (mod 15)."
  },
  {
    "id": "gl-mathe-exp-7",
    "subjectId": "mathe",
    "term": "Erweiterter Euklidischer Algorithmus",
    "aliases": ["EEA", "ggT", "Modulares Inverses", "Linearkombination"],
    "category": "Zahlentheorie",
    "short": "Berechnet neben ggT(a, b) auch ganze Zahlen s, t mit ggT(a, b) = s·a + t·b.",
    "detail": "Ist ggT(a, m) = 1, liefert der EEA direkt das modulare Inverse a^-1 ≡ s (mod m), was für RSA-Schlüsselgenerierung und den Chinesischen Restsatz zentral ist.",
    "example": "ggT(17, 5) = 1 = (-2)·17 + 7·5."
  },
  {
    "id": "gl-mathe-exp-8",
    "subjectId": "mathe",
    "term": "Kleiner Satz von Fermat & Euler",
    "aliases": ["Euler-Phi", "Modulare Exponentiation", "Fermat"],
    "category": "Zahlentheorie",
    "short": "Für prime p und ggT(a, p)=1 gilt a^(p-1) ≡ 1 (mod p); verallgemeinert nach Euler: a^φ(n) ≡ 1 (mod n).",
    "detail": "Erlaubt die starke Reduktion großer Exponenten modulo p bzw. n. φ(n) zählt die zu n teilerfremden Zahlen in {1,...,n}.",
    "example": "2^100 mod 7: 2^6 ≡ 1 (mod 7) -> 2^(6·16+4) ≡ 2^4 = 16 ≡ 2 (mod 7)."
  },
  {
    "id": "gl-mathe-exp-9",
    "subjectId": "mathe",
    "term": "Binomialkoeffizient & Urnenmodell",
    "aliases": ["n über k", "Kombinatorik", "Permutation", "Kombination"],
    "category": "Kombinatorik",
    "short": "(n über k) = n! / (k!(n-k)!) zählt k-elementige Teilmengen ohne Zurücklegen und ohne Reihenfolge.",
    "detail": "Urnenmodell unterscheidet 4 Fälle (mit/ohne Zurücklegen, mit/ohne Reihenfolge): n^k, n!/(n-k)!, (n+k-1 über k), (n über k).",
    "example": "Lotto 6 aus 49: (49 über 6) = 13.983.816 Möglichkeiten."
  },
  {
    "id": "gl-mathe-exp-10",
    "subjectId": "mathe",
    "term": "Schubfachprinzip",
    "aliases": ["Pigeonhole Principle", "Dirichletsches Prinzip"],
    "category": "Kombinatorik",
    "short": "Verteilt man n+1 Objekte auf n Fächer, enthält mindestens ein Fach mindestens zwei Objekte.",
    "detail": "Verallgemeinert: Bei m Objekten in n Fächern enthält mindestens ein Fach ⌈m/n⌉ Objekte.",
    "example": "Unter 13 Personen haben mindestens 2 im selben Monat Geburtstag."
  },
  {
    "id": "gl-mathe-exp-11",
    "subjectId": "mathe",
    "term": "Euler- & Hamiltonkreis",
    "aliases": ["Graphentheorie", "Kantengrad", "Rundreise"],
    "category": "Graphentheorie",
    "short": "Eulerkreis besucht jede Kante genau einmal; Hamiltonkreis besucht jeden Knoten genau einmal.",
    "detail": "Ein zusammenhängender Graph hat genau dann einen Eulerkreis, wenn alle Knoten geraden Grad besitzen. Für Hamiltonkreise existiert kein einfaches notwendiges und hinreichendes Kriterium (NP-vollständig).",
    "example": "Haus vom Nikolaus hat einen Eulerweg (2 Knoten mit ungeradem Grad), aber keinen Eulerkreis."
  },
  {
    "id": "gl-mathe-exp-12",
    "subjectId": "mathe",
    "term": "Ableitungsregeln & Extremwerte",
    "aliases": ["Produktregel", "Kettenregel", "Quotientenregel", "Wendepunkt"],
    "category": "Analysis",
    "short": "Notwendige Bedingung für Extremstellen: f'(x) = 0; hinreichend: f''(x) < 0 (Maximum) bzw. f''(x) > 0 (Minimum).",
    "detail": "Wichtige Regeln: Produktregel (uv)' = u'v + uv', Kettenregel (f(g(x)))' = f'(g(x))·g'(x). Wendepunkte erfordern f''(x) = 0 und f'''(x) ≠ 0.",
    "example": "f(x) = x² - 4x -> f'(x) = 2x - 4 = 0 -> x = 2 (Minimum, da f''(2) = 2 > 0)."
  },
  {
    "id": "gl-bwl-exp-1",
    "subjectId": "bwl",
    "term": "Ökonomisches Prinzip",
    "aliases": ["Minimalprinzip", "Maximalprinzip", "Wirtschaftlichkeit"],
    "category": "Grundlagen",
    "short": "Rationales Handeln bei knappen Gütern als Maximalprinzip (fixer Input, max. Output) oder Minimalprinzip (fixer Output, min. Input).",
    "detail": "Ein 'Extremumprinzip' (max. Output bei min. Input) ist logisch unmöglich, da zwei Größen nicht gleichzeitig optimiert werden können.",
    "example": "Minimalprinzip: Mit möglichst wenig Benzin 500 km weit fahren."
  },
  {
    "id": "gl-bwl-exp-2",
    "subjectId": "bwl",
    "term": "Rechtsformen (GmbH, AG, OHG, KG)",
    "aliases": ["Personengesellschaft", "Kapitalgesellschaft", "Haftung"],
    "category": "Unternehmensführung",
    "short": "Personengesellschaften (OHG, KG) haften i.d.R. persönlich; Kapitalgesellschaften (GmbH, AG) haften auf das Gesellschaftsvermögen.",
    "detail": "GmbH: min. 25.000 € Stammkapital. AG: min. 50.000 € Grundkapital. KG: Komplementär (Vollhafter) + Kommanditist (Teilhafter bis Einlage).",
    "example": "GmbH & Co. KG kombiniert Haftungsbeschränkung der GmbH mit Steuervorteilen der KG."
  },
  {
    "id": "gl-bwl-exp-3",
    "subjectId": "bwl",
    "term": "Bilanz (Aktiva & Passiva)",
    "aliases": ["Bilanzsumme", "Eigenkapital", "Fremdkapital", "Mittelverwendung"],
    "category": "Rechnungswesen",
    "short": "Stichtagsbezogene Gegenüberstellung von Vermögen (Aktiva = Mittelverwendung) und Kapital (Passiva = Mittelherkunft).",
    "detail": "Es gilt stets Aktiva = Passiva. Aktiva gliedern sich in Anlage- und Umlaufvermögen; Passiva in Eigenkapital und Fremdkapital (Rückstellungen, Verbindlichkeiten).",
    "example": "Barkauf einer Maschine (Aktivtausch): Kasse sinkt, Sachanlagen steigen."
  },
  {
    "id": "gl-bwl-exp-4",
    "subjectId": "bwl",
    "term": "GuV (Gewinn- und Verlustrechnung)",
    "aliases": ["Erträge", "Aufwendungen", "Jahresüberschuss"],
    "category": "Rechnungswesen",
    "short": "Zeitraumbezogene Gegenüberstellung aller Erträge und Aufwendungen eines Geschäftsjahres zur Ermittlung des Erfolgs.",
    "detail": "Im Gegensatz zur Bilanz (Stichtag) betrachtet die GuV einen Zeitraum. Erträge > Aufwendungen ergibt einen Jahresüberschuss (Gewinn), umgekehrt einen Jahresfehlbetrag.",
    "example": "Umsatzerlöse - Materialaufwand - Personalaufwand - Abschreibungen = Betriebsergebnis (EBIT)."
  },
  {
    "id": "gl-bwl-exp-5",
    "subjectId": "bwl",
    "term": "Cashflow & Liquiditätsgrade",
    "aliases": ["Zahlungsfähigkeit", "Liquidität 1./2./3. Grades", "Innenfinanzierung"],
    "category": "Finanzierung",
    "short": "Cashflow misst den tatsächlichen Zahlungsmittelzufluss; Liquiditätsgrade prüfen die kurzfristige Zahlungsfähigkeit.",
    "detail": "Cashflow (indirekt) ≈ Jahresüberschuss + Abschreibungen + ΔRückstellungen. Liquidität 1. Grades = Flüssige Mittel / kurzfr. Verbindlichkeiten.",
    "example": "Abschreibungen mindern den Gewinn, sind aber nicht zahlungswirksam (erhöhen Cashflow relativ zum Gewinn)."
  },
  {
    "id": "gl-bwl-exp-6",
    "subjectId": "bwl",
    "term": "Deckungsbeitrag & Break-Even",
    "aliases": ["db", "DB", "Gewinnschwelle", "Fixkosten"],
    "category": "Kostenrechnung",
    "short": "Stückdeckungsbeitrag db = Preis - variable Stückkosten; Break-Even-Menge = Fixkosten / db.",
    "detail": "Der Deckungsbeitrag zeigt, wie viel ein Produkt zur Deckung der Fixkosten beiträgt. Ab der Break-Even-Menge wird Gewinn erzielt.",
    "example": "p=50 €, kv=30 €, Kf=10.000 € -> db=20 € -> Break-Even bei 500 Stück."
  },
  {
    "id": "gl-bwl-exp-7",
    "subjectId": "bwl",
    "term": "Kapitalwertmethode (NPV)",
    "aliases": ["Net Present Value", "Abzinsung", "Dynamische Investitionsrechnung"],
    "category": "Investition",
    "short": "Dynamisches Verfahren, das alle zukünftigen Ein- und Auszahlungen mit dem Kalkulationszinssatz i auf t=0 abzinst.",
    "detail": "NPV = -I_0 + Σ CF_t / (1+i)^t. Eine Investition ist vorteilhaft, wenn NPV ≥ 0 (sie verzinst sich mindestens zum Kalkulationszins).",
    "example": "I_0 = 1000, CF_1 = 1210, i = 10% -> NPV = -1000 + 1210/1,1 = +100 €."
  },
  {
    "id": "gl-bwl-exp-8",
    "subjectId": "bwl",
    "term": "Amortisationsrechnung",
    "aliases": ["Payback Period", "Kapitalrückflusszeit"],
    "category": "Investition",
    "short": "Ermittelt die Zeitdauer, bis die Anschaffungsauszahlung durch Rückflüsse (Gewinn + Abschreibungen) zurückgeflossen ist.",
    "detail": "Statische Amortisationszeit = Anschaffungskosten / durchschnittlicher jährlicher Rückfluss. Dient primär als Risikomaß (je kürzer, desto geringer das Risiko).",
    "example": "Anschaffung 100.000 €, Rückfluss 25.000 €/Jahr -> Amortisation nach 4 Jahren."
  },
  {
    "id": "gl-bwl-exp-9",
    "subjectId": "bwl",
    "term": "ABC- & XYZ-Analyse",
    "aliases": ["Materialwirtschaft", "Pareto", "Verbrauchsschwankung"],
    "category": "Materialwirtschaft",
    "short": "ABC klassifiziert Güter nach Wertanteil (A = hoher Wert, geringe Menge); XYZ nach Vorhersagegenauigkeit des Bedarfs.",
    "detail": "AX-Güter (hoher Wert, konstanter Bedarf) eignen sich für Just-in-Time-Beschaffung. CZ-Güter werden eher unregelmäßig oder auf Vorrat bestellt.",
    "example": "80% des Einkaufsvolumens entfallen oft auf nur 20% der Artikel (A-Teile)."
  },
  {
    "id": "gl-bwl-exp-10",
    "subjectId": "bwl",
    "term": "Porter's Five Forces",
    "aliases": ["Branchenstrukturanalyse", "Wettbewerbskräfte"],
    "category": "Strategie",
    "short": "Modell zur Bewertung der Branchenattraktivität anhand von 5 Wettbewerbskräften.",
    "detail": "1. Rivalität unter bestehenden Wettbewerbern, 2. Bedrohung durch neue Anbieter, 3. Ersatzprodukte (Substitute), 4. Verhandlungsmacht der Lieferanten, 5. Verhandlungsmacht der Kunden.",
    "example": "Hohe Eintrittsbarrieren senken die Bedrohung durch neue Anbieter."
  },
  {
    "id": "gl-bwl-exp-11",
    "subjectId": "bwl",
    "term": "Marketing-Mix (4P / 7P)",
    "aliases": ["Product", "Price", "Place", "Promotion"],
    "category": "Marketing",
    "short": "Operative Marketinginstrumente: Product, Price, Place, Promotion (bei Dienstleistungen + People, Process, Physical Evidence).",
    "detail": "Alle 4P müssen konsistent auf die Zielgruppe abgestimmt sein (z.B. Premium-Produkt mit hohem Preis und selektivem Vertrieb).",
    "example": "Rabattaktion fällt unter Price; Social-Media-Kampagne unter Promotion."
  },
  {
    "id": "gl-bwl-exp-12",
    "subjectId": "bwl",
    "term": "Ansoff- & BCG-Matrix",
    "aliases": ["Produkt-Markt-Matrix", "Portfolioanalyse", "Cash Cows", "Stars"],
    "category": "Strategie",
    "short": "Ansoff plant Wachstumsstrategien (Marktdurchdringung bis Diversifikation); BCG bewertet Geschäftsfelder nach Marktwachstum & Marktanteil.",
    "detail": "BCG-Quadranten: Question Marks (niedriger Anteil, hohes Wachstum), Stars (hoch/hoch), Cash Cows (hoch/niedrig), Poor Dogs (niedrig/niedrig).",
    "example": "Cash Cows finanzieren die Investitionen in Question Marks und Stars."
  },
  {
    "id": "gl-egov-exp-1",
    "subjectId": "egov",
    "term": "OZG",
    "aliases": ["Onlinezugangsgesetz", "OZG 2.0", "Verwaltungsportal"],
    "category": "Rechtsgrundlagen",
    "short": "Verpflichtet Bund, Länder und Kommunen, ihre Verwaltungsleistungen auch elektronisch über Verwaltungsportale anzubieten.",
    "detail": "Mit dem OZG-Änderungsgesetz (OZG 2.0) wurden u.a. das Once-Only-Prinzip, die BundID als zentrales Nutzerkonto und der Rechtsanspruch auf digitalen Zugang gestärkt.",
    "example": "Online-Beantragung von Wohngeld oder Elterngeld."
  },
  {
    "id": "gl-egov-exp-2",
    "subjectId": "egov",
    "term": "EGovG",
    "aliases": ["E-Government-Gesetz", "Elektronische Akte", "E-Akte"],
    "category": "Rechtsgrundlagen",
    "short": "Gesetz zur Förderung der elektronischen Verwaltung (Bund und entsprechende Landesgesetze).",
    "detail": "Regelt u.a. die Pflicht zur elektronischen Aktenführung (E-Akte), elektronische Bezahlmöglichkeiten (ePayment), De-Mail-Zugangseröffnung und Open-Data-Pflichten.",
    "example": "Behörden müssen einen elektronischen Zugang für Bürger eröffnen."
  },
  {
    "id": "gl-egov-exp-3",
    "subjectId": "egov",
    "term": "Reifegradmodelle",
    "aliases": ["Layne & Lee", "4-Stufen-Modell", "OZG-Reifegrad"],
    "category": "Grundlagen",
    "short": "Modelle zur Einordnung der Digitalisierungsstufe von Verwaltungsleistungen (Information -> Kommunikation -> Transaktion -> Integration).",
    "detail": "Im OZG-Kontext reichen Reifegrade von 0 (nicht online) über 1 (Info), 2 (Formular-Download), 3 (Online-Antrag) bis 4 (Ende-zu-Ende-digital ohne Medienbruch).",
    "example": "PDF zum Ausdrucken und Einsenden entspricht nur Reifegrad 2."
  },
  {
    "id": "gl-egov-exp-4",
    "subjectId": "egov",
    "term": "Once-Only-Prinzip",
    "aliases": ["Einmal-Prinzip", "Nachweisabruf"],
    "category": "Prinzipien",
    "short": "Bürger und Unternehmen müssen der Verwaltung Daten und Nachweise nur einmal mitteilen; Behörden tauschen sie (mit Einwilligung) untereinander aus.",
    "detail": "Reduziert Bürokratie und Medienbrüche. Technische Grundlage in Deutschland ist die Registermodernisierung über das NOOTS-Netz.",
    "example": "Abruf der Geburtsurkunde direkt vom Standesamt bei der Elterngeld-Beantragung."
  },
  {
    "id": "gl-egov-exp-5",
    "subjectId": "egov",
    "term": "Registermodernisierung (RegMoG)",
    "aliases": ["Steuer-ID", "Identifikationsnummer", "NOOTS"],
    "category": "Infrastruktur",
    "short": "Verknüpfung von ca. 50 Basisregistern über die Steuer-ID als einheitliches Ordnungsmerkmal zur Umsetzung von Once-Only.",
    "detail": "Statt Daten zentral zu speichern, werden Register föderiert über das National Once-Only Technical System (NOOTS) und ein Datenschutzcockpit verbunden.",
    "example": "Melderegister, Personenstandsregister und Führerscheinregister werden verknüpfbar."
  },
  {
    "id": "gl-egov-exp-6",
    "subjectId": "egov",
    "term": "BundID",
    "aliases": ["Nutzerkonto Bund", "Single Sign-On", "Postfach"],
    "category": "Infrastruktur",
    "short": "Zentrales Nutzerkonto für Bürgerinnen und Bürger zur Identifizierung bei Online-Verwaltungsleistungen in Deutschland.",
    "detail": "Unterstützt verschiedene Vertrauensniveaus (z.B. Basisregistrierung, ELSTER-Zertifikat, Online-Ausweis/eID) und bietet ein sicheres Postfach für Bescheide.",
    "example": "Anmeldung mit eID an der BundID für den BAföG-Antrag."
  },
  {
    "id": "gl-egov-exp-7",
    "subjectId": "egov",
    "term": "eID / Online-Ausweis",
    "aliases": ["nPA", "Personalausweis", "AusweisApp"],
    "category": "Identifizierung",
    "short": "Elektronischer Identitätsnachweis über den Chip des deutschen Personalausweises, eID-Karte oder elektronischen Aufenthaltstitel.",
    "detail": "Ermöglicht sichere Authentifizierung auf dem höchsten Vertrauensniveau ('hoch' nach eIDAS) mittels NFC-Smartphone/Kartenleser und 6-stelliger PIN.",
    "example": "Kfz-Zulassung online (i-Kfz) mit der AusweisApp."
  },
  {
    "id": "gl-egov-exp-8",
    "subjectId": "egov",
    "term": "eIDAS-Verordnung",
    "aliases": ["Vertrauensdienste", "EUDI-Wallet", "Vertrauensniveaus"],
    "category": "Rechtsgrundlagen",
    "short": "EU-Verordnung über elektronische Identifizierung und Vertrauensdienste für grenzüberschreitende digitale Transaktionen.",
    "detail": "Definiert drei Vertrauensniveaus (niedrig, substanziell, hoch) sowie elektronische Signaturen, Siegel und Zeitstempel. eIDAS 2.0 führt die EU Digital Identity Wallet ein.",
    "example": "Gegenseitige Anerkennung nationaler eIDs in allen EU-Mitgliedstaaten."
  },
  {
    "id": "gl-egov-exp-9",
    "subjectId": "egov",
    "term": "FIM",
    "aliases": ["Föderales Informationsmanagement", "Leistungen", "Datenfelder", "Prozesse"],
    "category": "Standardisierung",
    "short": "Standardisierter Baukasten für Verwaltungsleistungen in Deutschland mit den drei Bausteinen Leistungen, Datenfelder und Prozesse.",
    "detail": "FIM verhindert Doppelarbeit, indem rechtliche Vorgaben einmalig in verständliche Leistungsbeschreibungen (LeiKa), einheitliche Formular-Datenfelder und Referenzprozesse übersetzt werden.",
    "example": "Einheitlicher FIM-Stammdatensatz für die Gewerbeanmeldung."
  },
  {
    "id": "gl-egov-exp-10",
    "subjectId": "egov",
    "term": "XÖV-Standards",
    "aliases": ["XML", "XMeld", "XRechnung", "KoSIT"],
    "category": "Standardisierung",
    "short": "XML-basierte Datenaustauschstandards für die öffentliche Verwaltung (betreut durch die KoSIT).",
    "detail": "Sorgen für semantische und syntaktische Interoperabilität zwischen verschiedenen Fachverfahren und Behörden.",
    "example": "XMeld (Meldewesen), XRechnung (elektronische Rechnungsstellung), XAusländer."
  },
  {
    "id": "gl-egov-exp-11",
    "subjectId": "egov",
    "term": "EfA-Prinzip",
    "aliases": ["Einer für Alle", "Nachnutzung", "Marktplatz"],
    "category": "Umsetzungsstrategie",
    "short": "Umsetzungsprinzip des OZG: Ein Bundesland entwickelt einen Onlinedienst zentral und stellt ihn allen anderen Ländern/Kommunen zur Nachnutzung bereit.",
    "detail": "Vermeidet 16-fache Parallelentwicklung. Technische Umsetzung oft über zentrale Cloud-Plattformen und föderale FIT-Connect-Schnittstellen.",
    "example": "Hamburg entwickelt den EfA-Dienst 'Wohngeld', andere Länder binden ihn an."
  },
  {
    "id": "gl-egov-exp-12",
    "subjectId": "egov",
    "term": "Open Government & Open Data",
    "aliases": ["Transparenz", "Partizipation", "GovData", "Maschinenlesbarkeit"],
    "category": "Prinzipien",
    "short": "Offenes Regierungshandeln durch Transparenz, Bürgerbeteiligung und Bereitstellung maschinenlesbarer Verwaltungsdaten unter offenen Lizenzen.",
    "detail": "Open Data erfordert offene Formate (CSV, JSON statt PDF), freie Lizenzen (z.B. dl-de/by-2-0) und Auffindbarkeit über Portale wie GovData.de. Personenbezogene Daten sind ausgeschlossen.",
    "example": "Bereitstellung von Echtzeit-Fahrplandaten (GTFS) durch Verkehrsverbünde."
  },
  {
    "id": "gl-egov-exp-13",
    "subjectId": "egov",
    "term": "Medienbruch",
    "aliases": ["Ende-zu-Ende-Digitalisierung", "Prozesskette"],
    "category": "Prozessmanagement",
    "short": "Wechsel des Informationsmediums innerhalb eines Geschäftsprozesses (z.B. digitales Formular ausdrucken und scannen).",
    "detail": "Medienbrüche verursachen Fehler, Zeitverlust und manuelle Nacharbeit. Ziel der Ende-zu-Ende-Digitalisierung ist eine vollständig medienbruchfreie Verarbeitung.",
    "example": "Online-Antrag geht als PDF per E-Mail ein und muss von Sachbearbeitern abgetippt werden."
  },
  {
    "id": "gl-egov-exp-14",
    "subjectId": "egov",
    "term": "Schriftformerfordernis (§ 126a BGB)",
    "aliases": ["Schriftform", "Textform", "Elektronische Form"],
    "category": "Rechtsgrundlagen",
    "short": "Gesetzliche Pflicht zur eigenhändigen Unterschrift; kann nach § 126a BGB durch eine qualifizierte elektronische Signatur (QES) ersetzt werden.",
    "detail": "Viele ältere Gesetze verlangen Schriftform ('schriftlich'), was eine einfache E-Mail nicht erfüllt. Abhilfe schaffen QES-Ersatz oder der Abbau von Schriftformerfordernissen hin zur Textform.",
    "example": "Kündigung eines Arbeitsvertrags erfordert Schriftform; eine E-Mail reicht nicht."
  },
  {
    "id": "gl-egov-exp-15",
    "subjectId": "egov",
    "term": "De-Mail & QES",
    "aliases": ["Qualifizierte elektronische Signatur", "Schriftformersatz", "Vertrauensdienst"],
    "category": "Identifizierung",
    "short": "QES ist die rechtlich der handschriftlichen Unterschrift gleichgestellte Signatur; De-Mail war ein staatlich akkreditierter sicherer E-Mail-Dienst.",
    "detail": "QES erfordert ein qualifiziertes Zertifikat und eine sichere Signaturerstellungseinheit (z.B. Fernsignatur). De-Mail verliert zunehmend an Bedeutung zugunsten von BundID-Postfach und eIDAS.",
    "example": "Signieren eines Bauantrags per QES statt Ausdruck und Unterschrift."
  },
  {
    "id": "gl-egov-exp-16",
    "subjectId": "egov",
    "term": "DSGVO-Grundsätze",
    "aliases": ["Datenschutz", "Zweckbindung", "Datenminimierung", "Art. 5 DSGVO"],
    "category": "Datenschutz",
    "short": "Grundprinzipien der Datenverarbeitung nach Art. 5 DSGVO: Rechtmäßigkeit, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität.",
    "detail": "Im E-Government besonders relevant für Registerabfragen (Zweckbindung) und Privacy by Design / Default (datenschutzfreundliche Voreinstellungen).",
    "example": "Nur Daten abfragen, die für den konkreten Antrag wirklich erforderlich sind."
  },
  {
    "id": "gl-egov-exp-17",
    "subjectId": "egov",
    "term": "BITV 2.0",
    "aliases": ["Barrierefreie-Informationstechnik-Verordnung", "BGG", "Barrierefreiheit"],
    "category": "Barrierefreiheit",
    "short": "Verpflichtet öffentliche Stellen des Bundes zur barrierefreien Gestaltung von Websites, mobilen Apps und Dokumenten (orientiert an WCAG 2.1 AA).",
    "detail": "Umfasst u.a. Erklärung zur Barrierefreiheit, Feedback-Mechanismus und Erläuterungen in Deutscher Gebärdensprache sowie Leichter Sprache auf der Startseite.",
    "example": "PDF-Bescheide müssen getaggt und für Screenreader vorlesbar sein."
  },
  {
    "id": "gl-egov-exp-18",
    "subjectId": "egov",
    "term": "Smart City & GovTech",
    "aliases": ["Vernetzte Stadt", "IoT", "Verwaltungsinnovation"],
    "category": "Trends",
    "short": "Smart City nutzt digitale Technologien/IoT für nachhaltige Stadtentwicklung; GovTech bezeichnet innovative Startups/Technologien für den öffentlichen Sektor.",
    "detail": "Beispiele sind intelligente Straßenbeleuchtung, Umweltsensorik, digitale Bürgerbeteiligung und agile Softwareentwicklung in der Verwaltung.",
    "example": "LoRaWAN-Sensoren zur Messung der Bodenfeuchte in Stadtparks."
  },
  {
    "id": "gl-mci-exp-1",
    "subjectId": "mci",
    "term": "ISO 9241-11",
    "aliases": ["Usability", "Gebrauchstauglichkeit", "Effektivität", "Effizienz", "Zufriedenstellung"],
    "category": "Normen",
    "short": "Definiert Usability als Ausmaß, in dem ein System durch bestimmte Nutzer in einem bestimmten Nutzungskontext effektiv, effizient und zufriedenstellend genutzt werden kann.",
    "detail": "Drei Kernkriterien: Effektivität (Genauigkeit/Vollständigkeit der Zielerreichung), Effizienz (eingesetzter Aufwand im Verhältnis zum Ergebnis), Zufriedenstellung (subjektives Wohlbefinden).",
    "example": "Ticketkauf am Automaten: Ziel erreicht (effektiv), in 30 Sek. (effizient), ohne Frust (zufriedenstellend)."
  },
  {
    "id": "gl-mci-exp-2",
    "subjectId": "mci",
    "term": "ISO 9241-110",
    "aliases": ["Interaktionsprinzipien", "Dialogprinzipien"],
    "category": "Normen",
    "short": "7 Grundsätze der Dialoggestaltung: Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität, Lernförderlichkeit, Steuerbarkeit, Robustheit gegen Fehler, Nutzerbindung.",
    "detail": "Die Norm (2020 aktualisiert) bietet Kriterien für die Gestaltung und Evaluation interaktiver Systeme.",
    "example": "Strg+S zum Speichern entspricht der Erwartungskonformität."
  },
  {
    "id": "gl-mci-exp-3",
    "subjectId": "mci",
    "term": "ISO 9241-210 (HCD)",
    "aliases": ["Human-Centered Design", "Menschzentrierte Gestaltung", "Iterativer Prozess"],
    "category": "Normen",
    "short": "Beschreibt den iterativen Prozess der menschzentrierten Gestaltung in 4 Phasen.",
    "detail": "1. Nutzungskontext verstehen & festlegen, 2. Nutzungsanforderungen spezifizieren, 3. Gestaltungslösungen entwerfen, 4. Gestaltungslösungen evaluieren (iterativ bis Anforderungen erfüllt).",
    "example": "Nach dem Usability-Test eines Prototyps wird zurück zu Phase 2 oder 3 gesprungen."
  },
  {
    "id": "gl-mci-exp-4",
    "subjectId": "mci",
    "term": "10 Nielsen-Heuristiken",
    "aliases": ["Jakob Nielsen", "Usability-Heuristiken"],
    "category": "Design-Prinzipien",
    "short": "10 allgemeine Faustregeln für gutes UI-Design nach Jakob Nielsen (z.B. Sichtbarkeit des Systemstatus, Fehlervermeidung, Wiedererkennen statt Erinnern).",
    "detail": "Weitere Heuristiken: Übereinstimmung System/reale Welt, Nutzerkontrolle & Freiheit (Undo), Konsistenz & Standards, Flexibilität & Effizienz, ästhetisches/minimalistisches Design, Hilfe bei Fehlern, Hilfe & Dokumentation.",
    "example": "Ladebalken zeigt Systemstatus; Papierkorb/Undo ermöglicht Nutzerkontrolle."
  },
  {
    "id": "gl-mci-exp-5",
    "subjectId": "mci",
    "term": "WCAG 2.1 (POUR & Kontrast 4,5:1)",
    "aliases": ["Accessibility", "Konformitätsstufen A/AA/AAA", "Barrierefreiheit"],
    "category": "Barrierefreiheit",
    "short": "Internationale Richtlinien für barrierefreie Webinhalte auf Basis der 4 Prinzipien Perceivable, Operable, Understandable, Robust.",
    "detail": "Für Konformitätsstufe AA (Standard) muss normaler Text ein Kontrastverhältnis von mindestens 4,5:1 zum Hintergrund haben (großer Text ab 18pt/14pt fett: 3:1).",
    "example": "Hellgraue Schrift auf weißem Hintergrund verletzt das 4,5:1-Kriterium."
  },
  {
    "id": "gl-mci-exp-6",
    "subjectId": "mci",
    "term": "Thinking Aloud (CTA/RTA)",
    "aliases": ["Lautes Denken", "Concurrent Thinking Aloud", "Retrospective Thinking Aloud"],
    "category": "Evaluation",
    "short": "Usability-Testmethode, bei der Testpersonen während (CTA) oder nach (RTA) der Aufgabenbearbeitung ihre Gedanken laut aussprechen.",
    "detail": "Macht mentale Modelle und Verständnisprobleme direkt sichtbar. CTA kann Aufgabenzeiten verfälschen; RTA nutzt oft Video-/Eye-Tracking-Aufzeichnungen zur nachträglichen Kommentierung.",
    "example": "'Ich suche gerade den Weiter-Button, aber ich sehe nur Abbrechen...'"
  },
  {
    "id": "gl-mci-exp-7",
    "subjectId": "mci",
    "term": "SUS (System Usability Scale)",
    "aliases": ["Fragebogen", "Usability-Score"],
    "category": "Evaluation",
    "short": "Standardisierter, schneller 10-Item-Fragebogen zur Messung der wahrgenommenen Usability auf einer Skala von 0 bis 100.",
    "detail": "Abwechselnd positiv und negativ formulierte Aussagen (5er-Likert-Skala). Ein SUS-Score über 68 gilt als überdurchschnittlich, über 80 als sehr gut.",
    "example": "Wird direkt nach einem Usability-Test von den Teilnehmenden ausgefüllt."
  },
  {
    "id": "gl-mci-exp-8",
    "subjectId": "mci",
    "term": "UEQ",
    "aliases": ["User Experience Questionnaire", "Pragmatische Qualität", "Hedonische Qualität"],
    "category": "Evaluation",
    "short": "Fragebogen zur Messung der gesamten User Experience anhand von 6 Skalen (Attraktivität, Durchschaubarkeit, Effizienz, Steuerbarkeit, Stimulation, Originalität).",
    "detail": "Misst sowohl pragmatische Qualität (Usability/Aufgabenerledigung) als auch hedonische Qualität (Spaß, Innovation) mittels 26 semantischer Differentiale (z.B. langweilig - spannend).",
    "example": "Benchmark-Vergleich zeigt, ob das Produkt 'excellent' oder 'below average' ist."
  },
  {
    "id": "gl-mci-exp-9",
    "subjectId": "mci",
    "term": "Persona (Alan Cooper)",
    "aliases": ["Zielgruppe", "Nutzerarchetyp", "Goal-Directed Design"],
    "category": "HCD-Prozess",
    "short": "Fiktive, aber auf realen Nutzerdaten basierende Beschreibung einer typischen Zielperson mit Zielen, Fähigkeiten und Frustrationen.",
    "detail": "Verhindert das Design für den 'elastischen Nutzer' (der sich immer gerade so verhält, wie es dem Entwickler passt). Fokus liegt auf Primär-Personas.",
    "example": "'Max, 42, Außendienstler, nutzt App oft einhändig bei schlechtem Netz'."
  },
  {
    "id": "gl-mci-exp-10",
    "subjectId": "mci",
    "term": "Szenario & Storyboard",
    "aliases": ["Nutzungsszenario", "Kontextbeschreibung", "Comic-Skizze"],
    "category": "HCD-Prozess",
    "short": "Szenario beschreibt eine konkrete Nutzungssituation als Geschichte; Storyboard visualisiert diese Abfolge als gezeichnete Bildfolge.",
    "detail": "Hilft im frühen Designprozess, den Nutzungskontext, Auslöser und Interaktionsschritte ohne fertigen Code zu diskutieren.",
    "example": "4-Panel-Storyboard: Nutzer steht am Bahnhof -> Scannt QR-Code -> Sieht Gleis -> Steigt ein."
  },
  {
    "id": "gl-mci-exp-11",
    "subjectId": "mci",
    "term": "Lo-Fi vs. Hi-Fi Prototyp",
    "aliases": ["Paper Prototyping", "Wireframe", "Click-Dummy"],
    "category": "Prototyping",
    "short": "Lo-Fi (z.B. Papierskizzen) ist schnell, billig und ideal für frühes Feedback; Hi-Fi wirkt fast wie das fertige Produkt.",
    "detail": "Lo-Fi-Prototypen ermutigen Nutzer zu ehrlicher Kritik an der Struktur, während Hi-Fi-Prototypen oft zu Diskussionen über Farben oder Schriftarten führen.",
    "example": "Papier-Wireframes am Tag 1; interaktiver Figma-Prototyp in Woche 3."
  },
  {
    "id": "gl-mci-exp-12",
    "subjectId": "mci",
    "term": "Fitts's Law",
    "aliases": ["Zeigebewegung", "Zielgröße", "Klickzeit"],
    "category": "Gesetze & Modelle",
    "short": "Die Zeit zum Erreichen eines Ziels hängt vom Abstand D und der Zielgröße W ab: T = a + b · log2(2D/W).",
    "detail": "Je größer und näher ein Button, desto schneller und fehlerfreier ist er anklickbar. Bildschirmränder und -ecken haben effektiv unendliche Größe.",
    "example": "Wichtige Aktionsbuttons groß gestalten und nah am aktuellen Fokus platzieren."
  },
  {
    "id": "gl-mci-exp-13",
    "subjectId": "mci",
    "term": "Hick's Law",
    "aliases": ["Hick-Hyman-Gesetz", "Entscheidungszeit", "Auswahlmöglichkeiten"],
    "category": "Gesetze & Modelle",
    "short": "Die Entscheidungszeit steigt logarithmisch mit der Anzahl der verfügbaren Alternativen: T = b · log2(n + 1).",
    "detail": "Zu viele Menüpunkte oder Optionen überfordern Nutzer. Durch Gruppierung, Kategorisierung und schrittweise Offenlegung (Progressive Disclosure) sinkt die kognitive Last.",
    "example": "Ein 3-Schritte-Wizard statt eines Formulars mit 40 Feldern auf einmal."
  },
  {
    "id": "gl-mci-exp-14",
    "subjectId": "mci",
    "term": "Gestaltgesetze",
    "aliases": ["Nähe", "Ähnlichkeit", "Geschlossenheit", "Wahrnehmungspsychologie"],
    "category": "Wahrnehmung",
    "short": "Psychologische Prinzipien, nach denen Menschen visuelle Elemente automatisch zu Gruppen und Mustern organisieren.",
    "detail": "Wichtige Gesetze: Gesetz der Nähe (nahe Elemente gehören zusammen), Ähnlichkeit (gleiche Farbe/Form), Geschlossenheit (Rahmen/Container), Kontinuität und gemeinsame Region.",
    "example": "Formular-Label direkt über dem zugehörigen Eingabefeld (Gesetz der Nähe)."
  },
  {
    "id": "gl-mci-exp-15",
    "subjectId": "mci",
    "term": "Mental Model & Affordance",
    "aliases": ["Mentales Modell", "Systemimage", "Don Norman"],
    "category": "Design-Prinzipien",
    "short": "Mentales Modell ist die innere Vorstellung des Nutzers, wie ein System funktioniert; Affordance bezeichnet die wahrnehmbare Handlungsmöglichkeit.",
    "detail": "Gutes Design stimmt das Systemimage (UI) mit dem mentalen Modell der Nutzer überein, sodass keine Handbücher nötig sind.",
    "example": "Ein Papierkorb-Icon nutzt das mentale Modell eines physischen Mülleimers."
  },
  {
    "id": "gl-mci-exp-16",
    "subjectId": "mci",
    "term": "Gulf of Execution & Evaluation",
    "aliases": ["Ausführungskluft", "Bewertungskluft", "Don Norman"],
    "category": "Design-Prinzipien",
    "short": "Ausführungskluft: Wie schwer ist es herauszufinden, wie man ein Ziel umsetzt? Bewertungskluft: Wie schwer ist es zu erkennen, was passiert ist?",
    "detail": "Beide Klüfte sollten durch klare Signifier (Ausführung) und unmittelbares, verständliches Feedback (Evaluation) minimiert werden.",
    "example": "Fehlender Ladeindikator nach Klick auf 'Bestellen' vergrößert die Bewertungskluft."
  },
  {
    "id": "gl-mci-exp-17",
    "subjectId": "mci",
    "term": "Affinity Diagram & Empathy Map",
    "aliases": ["Kartenabfrage", "Synthese", "User Research"],
    "category": "HCD-Prozess",
    "short": "Affinity Diagram clustert qualitative Beobachtungen thematisch; Empathy Map strukturiert Nutzerperspektiven (Sagt, Denkt, Tut, Fühlt).",
    "detail": "Beide Methoden dienen in der Analysephase dazu, große Mengen unstrukturierter Interview- und Beobachtungsdaten für das Team greifbar zu machen.",
    "example": "Post-its aus 8 Nutzerinterviews werden an einer Wand zu 5 Schmerzpunkt-Clustern sortiert."
  },
  {
    "id": "gl-mci-exp-18",
    "subjectId": "mci",
    "term": "A/B-Testing & Heuristische Evaluation",
    "aliases": ["Split-Testing", "Quantitative vs. Qualitative Evaluation"],
    "category": "Evaluation",
    "short": "A/B-Testing vergleicht zwei Live-Varianten quantitativ an echten Nutzern; Heuristische Evaluation prüft ein UI qualitativ durch Experten.",
    "detail": "A/B-Tests zeigen WAS besser funktioniert (z.B. höhere Conversion-Rate), aber nicht WARUM. Heuristische Evaluation findet viele Usability-Mängel günstig vor dem Launch.",
    "example": "50% der Besucher sehen einen grünen Button (A), 50% einen blauen (B)."
  },
  {
    "id": "gl-gdi-ext-11",
    "subjectId": "gdi",
    "term": "Hexspeak & Magic Numbers",
    "aliases": ["0xCAFEBABE", "0xDEAD", "0xBEEF"],
    "category": "Zahlensysteme",
    "short": "Lesbare Wörter aus Hexadezimalziffern (A–F, 0, 1) zur Kennzeichnung von Dateiformaten oder Speicherbereichen.",
    "detail": "Hexspeak nutzt die Ziffern 0–9 und A–F als Buchstaben (z.B. 0xC0DE, 0xF00D, 0xDEAD, 0xBEEF). Bekannte Magic Number: 0xCAFEBABE am Anfang jeder Java-.class-Datei.",
    "example": "0x10000 - 0x4111 = 0xBEEF."
  },
  {
    "id": "gl-gdi-ext-12",
    "subjectId": "gdi",
    "term": "RAMDAC & Farbpalette",
    "aliases": ["Indexed Color", "Raster-Interrupt", "Temporal Dithering"],
    "category": "Computergrafik",
    "short": "Hardware-Einheit (RAM + Digital-Analog-Wandler), die Paletten-Indizes aus dem Video-RAM in RGB-Signale übersetzt.",
    "detail": "Bei indizierten Farben speichert jedes Pixel nur einen kleinen Index (z.B. 4 Bit für 16 Farben), während die Palette volle Farbwerte hält. Mehr Farben sind per Raster-Interrupt (zeilenweiser Palettenwechsel) oder Temporal Dithering möglich.",
    "example": "256×192 Pixel @ 4 Bit (24.576 B) + 16×12-Bit-Palette (24 B) = 24.600 Bytes."
  },
  {
    "id": "gl-gdi-ext-13",
    "subjectId": "gdi",
    "term": "Entropie (/dev/zero vs. /dev/urandom)",
    "aliases": ["Shannon-Entropie", "Komprimierbarkeit"],
    "category": "Kompression",
    "short": "Maß für den Informationsgehalt bzw. die Zufälligkeit einer Datenquelle; bestimmt die Grenze verlustfreier Kompression.",
    "detail": "Gleichförmige Daten (/dev/zero) haben minimale Entropie und lassen sich extrem stark komprimieren. Echte Zufallsdaten (/dev/urandom) haben maximale Entropie — gzip vergrößert sie durch Header/Footer sogar.",
    "example": "head -c 10000 /dev/urandom | gzip | wc -c liefert > 10.000 Bytes."
  }
];
