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
  }
];
