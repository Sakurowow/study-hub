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
  }
];
