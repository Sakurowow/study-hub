/* Detailed Lecture Summaries & TTS Audio-Briefing Scripts for all 4 Subjects */
const LECTURES_BY_SUBJECT = {
  "gdi": [
    {
      "id": "gdi-vl-01",
      "number": 1,
      "title": "VL 01: Einführung, Bits, Bytes, Stellenwertsysteme & Datenmengen",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_01.pdf",
      "durationMin": 6,
      "learningGoals": [
        "Begriff Informatik, Algorithmus, Datum vs. Information sauber abgrenzen",
        "SI-Präfixe (10^3: kB, MB, GB, TB) sicher von IEC-Binärpräfixen (2^10: KiB, MiB, GiB, TiB) unterscheiden",
        "Zwischen Binär (2), Oktal (8), Dezimal (10) und Hexadezimal (16) fehlerfrei umrechnen"
      ],
      "sections": [
        {
          "heading": "Informatik, Algorithmus & Information",
          "body": "Informatik ist die Wissenschaft der systematischen und automatischen Verarbeitung symbolisch repräsentierter Information. Ein Algorithmus ist eine exakte Handlungsvorschrift zur Lösung eines Problems (Abstraktion eines Programms; benannt nach al-Chwarazmi). Wichtig für Greveler-Fangfragen: Datum ist nicht gleich Information — dasselbe Bitmuster kann je nach Kontext völlig unterschiedliche Informationen repräsentieren."
        },
        {
          "heading": "Bits, Bytes & Präfixe (SI vs. IEC)",
          "body": "Ein Bit (Binary Digit) kann 2 Zustände (0/1) annehmen; b Bits repräsentieren 2^b Zustände. Ein Byte besteht aus 8 Bits und hat exakt 256 Zustände (Werte 0 bis 255 — häufige Fangfrage!). Um n verschiedene Zustände zu codieren, braucht man mindestens log2(n) Bits. Bei Datenmengen gelten nach SI-Norm 10er-Potenzen (1 kB = 1.000 B, 1 TB = 10^12 B), nach IEC-Norm 2er-Potenzen (1 KiB = 1.024 B, 1 MiB = 2^20 B, 1 GiB = 2^30 B, 1 TiB = 2^40 B). Deshalb hat eine 2-TB-SSD rund 9,09 % weniger Platz als 2 TiB."
        },
        {
          "heading": "Stellenwertsysteme & Umrechnungsverfahren",
          "body": "In der Informatik sind Basis 2 (Dual), Basis 8 (Oktal, Ziffern 0–7) und Basis 16 (Hexadezimal, Ziffern 0–9, A–F) zentral. Zwischen Binär und Hex (4er-Gruppen / Nibbles) bzw. Oktal (3er-Gruppen) rechnet man von rechts nach links direkt ziffernweise um. Aus dem Dezimalsystem in eine Zielbasis B nutzt man die wiederholte Division mit Rest bis Quotient 0; die Reste werden von unten nach oben (rechts nach links) gelesen.",
          "formula": "1000_10 = 16·62 + 8 -> 62 = 16·3 + 14(E) -> 3 = 16·0 + 3  =>  0x3E8\n0x21A0 = 0010 0001 1010 0000_2 = 020640_8"
        }
      ],
      "examTraps": [
        "1 Byte hat 256 Zustände (0..255), NICHT 255!",
        "1000_2 (= 8) ist kleiner als 10_16 (= 16) — immer zuerst auf die tiefgestellte Basis achten!",
        "1024 GiB = 1 TiB (IEC), aber 1000 GB = 1 TB (SI)."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 01: Einführung, Bits, Bytes, Stellenwertsysteme & Datenmengen. Deine wichtigsten Lernziele sind: Begriff Informatik, Algorithmus, Datum vs. Information sauber abgrenzen; SI-Präfixe (10^3: kB, MB, GB, TB) sicher von IEC-Binärpräfixen (2^10: KiB, MiB, GiB, TiB) unterscheiden; Zwischen Binär (2), Oktal (8), Dezimal (10) und Hexadezimal (16) fehlerfrei umrechnen. Thema: Informatik, Algorithmus & Information. Informatik ist die Wissenschaft der systematischen und automatischen Verarbeitung symbolisch repräsentierter Information. Ein Algorithmus ist eine exakte Handlungsvorschrift zur Lösung eines Problems (Abstraktion eines Programms; benannt nach al-Chwarazmi). Wichtig für Greveler-Fangfragen: Datum ist nicht gleich Information — dasselbe Bitmuster kann je nach Kontext völlig unterschiedliche Informationen repräsentieren. Thema: Bits, Bytes & Präfixe (SI vs. IEC). Ein Bit (Binary Digit) kann 2 Zustände (0/1) annehmen; b Bits repräsentieren 2^b Zustände. Ein Byte besteht aus 8 Bits und hat exakt 256 Zustände (Werte 0 bis 255 — häufige Fangfrage!). Um n verschiedene Zustände zu codieren, braucht man mindestens log2(n) Bits. Bei Datenmengen gelten nach SI-Norm 10er-Potenzen (1 kB = 1.000 B, 1 TB = 10^12 B), nach IEC-Norm 2er-Potenzen (1 KiB = 1.024 B, 1 MiB = 2^20 B, 1 GiB = 2^30 B, 1 TiB = 2^40 B). Deshalb hat eine 2-TB-SSD rund 9,09 % weniger Platz als 2 TiB. Thema: Stellenwertsysteme & Umrechnungsverfahren. In der Informatik sind Basis 2 (Dual), Basis 8 (Oktal, Ziffern 0–7) und Basis 16 (Hexadezimal, Ziffern 0–9, A–F) zentral. Zwischen Binär und Hex (4er-Gruppen / Nibbles) bzw. Oktal (3er-Gruppen) rechnet man von rechts nach links direkt ziffernweise um. Aus dem Dezimalsystem in eine Zielbasis B nutzt man die wiederholte Division mit Rest bis Quotient 0; die Reste werden von unten nach oben (rechts nach links) gelesen. Achtung, typische Prüfungsfallen: 1 Byte hat 256 Zustände (0..255), NICHT 255! 1000_2 (= 8) ist kleiner als 10_16 (= 16) — immer zuerst auf die tiefgestellte Basis achten! 1024 GiB = 1 TiB (IEC), aber 1000 GB = 1 TB (SI)."
    },
    {
      "id": "gdi-vl-02",
      "number": 2,
      "title": "VL 02: Zweierkomplement, IEEE-754, ASCII, Unicode & Dateien",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_02.pdf",
      "durationMin": 8,
      "learningGoals": [
        "Negative ganze Zahlen im Zweierkomplement codieren, decodieren und addieren",
        "32-Bit-IEEE-754-Gleitkommazahlen (Vorzeichen, Bias 127, normalisierte Mantisse) exakt bestimmen",
        "UTF-8-Bytefolgen (1–4 Bytes) und UTF-16 aus Unicode-Codepoints herleiten"
      ],
      "sections": [
        {
          "heading": "Zweierkomplement",
          "body": "Das Zweierkomplement löst die Probleme der Vorzeichendarstellung (doppelte Null, Fallunterscheidungen beim Addieren). Bei b Bits reicht der Wertebereich von -2^(b-1) bis 2^(b-1)-1 (bei 8 Bit: -128 bis +127; bei 32 Bit: ca. ±2,1 Mrd.). Nicht-negative Zahlen beginnen mit 0 und bleiben unverändert. Negative Zahlen beginnen mit 1 und werden durch „Betrag binär -> invertieren -> +1“ gebildet. Bei Additionen wird das Überlaufbit aus der höchsten Stelle ignoriert. Merke: 1111 1111 ist in jeder Bitbreite -1.",
          "formula": "-6 im 8-Bit-2K: 0000 0110 -> invert: 1111 1001 -> +1: 1111 1010\nSchnelltrick: 1000 0001 = -128 + 1 = -127"
        },
        {
          "heading": "IEEE-754 Gleitkommazahlen",
          "body": "Reelle Zahlen werden zur Basis 2 normiert als (±1,m_1 m_2...)_2 · 2^e. IEEE-754 Single (32 Bit) nutzt 1 Bit Vorzeichen (V: 0=+, 1=-), 8 Bit Exponent (E = e + Bias 127, KEIN Zweierkomplement!) und 23 Bit Mantisse (M, ohne die führende 1 vor dem Komma = Hidden Bit). Double (64 Bit) nutzt 1 / 11 (Bias 1023) / 52 Bits. Dezimalbrüche wie 0,1 sind im Dualsystem periodisch und können nicht exakt gespeichert werden; 0,5 (= 0,1_2) hingegen schon.",
          "formula": "2,25 = 10,01_2 = 1,001_2 · 2^1  =>  V=0, E=1+127=128 (10000000), M=001000...0"
        },
        {
          "heading": "ASCII, Unicode, UTF-8 / UTF-16 & Dateien",
          "body": "ASCII ist ein 7-Bit-Code (128 Zeichen: '0'=48/0x30, 'A'=65/0x41, 'a'=97/0x61). ISO 8859-1 (Latin-1) erweitert auf 8 Bit mit Umlauten. Unicode vergibt jedem abstrakten Zeichen weltweit einen eindeutigen Code Point (z.B. € = U+20AC), definiert aber keine Glyphen (Schriftarten). In UTF-8 sind ASCII-Zeichen 1 Byte (0xxxxxxx), 2 Bytes starten mit 110xxxxx 10xxxxxx, 3 Bytes mit 1110xxxx 10xxxxxx 10xxxxxx, 4 Bytes mit 11110xxx... Folgebytes starten immer mit 10.",
          "formula": "€ (U+20AC = 0010 0000 1010 1100_2) -> UTF-8: 11100010 10000010 10101100 = E2 82 AC"
        }
      ],
      "examTraps": [
        "Bei IEEE-754 Single wird der Exponent mit Bias 127 addiert — KEIN Zweierkomplement!",
        "Die führende 1 vor dem Komma (1,xxx) wird in der Mantisse NICHT mitgespeichert.",
        "UTF-8 für 'è' (U+00E8) braucht 2 Bytes (C3 A8), weil 0xE8 = 232 > 127 ist!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 02: Zweierkomplement, IEEE-754, ASCII, Unicode & Dateien. Deine wichtigsten Lernziele sind: Negative ganze Zahlen im Zweierkomplement codieren, decodieren und addieren; 32-Bit-IEEE-754-Gleitkommazahlen (Vorzeichen, Bias 127, normalisierte Mantisse) exakt bestimmen; UTF-8-Bytefolgen (1–4 Bytes) und UTF-16 aus Unicode-Codepoints herleiten. Thema: Zweierkomplement. Das Zweierkomplement löst die Probleme der Vorzeichendarstellung (doppelte Null, Fallunterscheidungen beim Addieren). Bei b Bits reicht der Wertebereich von -2^(b-1) bis 2^(b-1)-1 (bei 8 Bit: -128 bis +127; bei 32 Bit: ca. ±2,1 Mrd.). Nicht-negative Zahlen beginnen mit 0 und bleiben unverändert. Negative Zahlen beginnen mit 1 und werden durch „Betrag binär -> invertieren -> +1“ gebildet. Bei Additionen wird das Überlaufbit aus der höchsten Stelle ignoriert. Merke: 1111 1111 ist in jeder Bitbreite -1. Thema: IEEE-754 Gleitkommazahlen. Reelle Zahlen werden zur Basis 2 normiert als (±1,m_1 m_2...)_2 · 2^e. IEEE-754 Single (32 Bit) nutzt 1 Bit Vorzeichen (V: 0=+, 1=-), 8 Bit Exponent (E = e + Bias 127, KEIN Zweierkomplement!) und 23 Bit Mantisse (M, ohne die führende 1 vor dem Komma = Hidden Bit). Double (64 Bit) nutzt 1 / 11 (Bias 1023) / 52 Bits. Dezimalbrüche wie 0,1 sind im Dualsystem periodisch und können nicht exakt gespeichert werden; 0,5 (= 0,1_2) hingegen schon. Thema: ASCII, Unicode, UTF-8 / UTF-16 & Dateien. ASCII ist ein 7-Bit-Code (128 Zeichen: '0'=48/0x30, 'A'=65/0x41, 'a'=97/0x61). ISO 8859-1 (Latin-1) erweitert auf 8 Bit mit Umlauten. Unicode vergibt jedem abstrakten Zeichen weltweit einen eindeutigen Code Point (z.B. € = U+20AC), definiert aber keine Glyphen (Schriftarten). In UTF-8 sind ASCII-Zeichen 1 Byte (0xxxxxxx), 2 Bytes starten mit 110xxxxx 10xxxxxx, 3 Bytes mit 1110xxxx 10xxxxxx 10xxxxxx, 4 Bytes mit 11110xxx... Folgebytes starten immer mit 10. Achtung, typische Prüfungsfallen: Bei IEEE-754 Single wird der Exponent mit Bias 127 addiert — KEIN Zweierkomplement! Die führende 1 vor dem Komma (1,xxx) wird in der Mantisse NICHT mitgespeichert. UTF-8 für 'è' (U+00E8) braucht 2 Bytes (C3 A8), weil 0xE8 = 232 > 127 ist!"
    },
    {
      "id": "gdi-vl-03",
      "number": 3,
      "title": "VL 03: Formale Sprachen & Endliche Automaten (DEA / NEA)",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_03.pdf",
      "durationMin": 6,
      "learningGoals": [
        "Alphabet Σ, Wörter Σ*, Konkatenation, leeres Wort ε, Sprachen und A* / A+ sicher definieren",
        "DEA als 5-Tupel (S, Σ, δ, s0, F) und akzeptierte Sprache L(A) bestimmen",
        "Unterschied & Äquivalenz von DEA und NEA verstehen"
      ],
      "sections": [
        {
          "heading": "Mengen, Alphabete & Formale Sprachen",
          "body": "Ein Alphabet Σ ist eine nichtleere, endliche Menge von Zeichen. Σ* enthält alle endlichen Wörter über Σ inklusive des leeren Wortes ε (|ε| = 0). Eine formale Sprache L ist jede Teilmenge von Σ*. Für Sprachen A und B gilt A* = Vereinigung aller A^n für n >= 0 (mit ε), während A+ erst bei n >= 1 beginnt. Wichtig: ∅ (leere Sprache, 0 Wörter) ≠ {ε} (Sprache mit 1 Wort)."
        },
        {
          "heading": "Deterministischer & Nichtdeterministischer Endlicher Automat",
          "body": "Ein DEA ist ein 5-Tupel M = (S, Σ, δ, s0, F) mit total definierter Überführungsfunktion δ: S × Σ -> S. Ein Wort w wird akzeptiert, wenn δ*(s0, w) ∈ F gilt. Fehlende gültige Pfade landen im DEA in einem „toten Zustand“ (Fangzustand). Ein NEA bildet hingegen auf Mengen von Zuständen ab (δ: S × Σ -> P(S)) und akzeptiert w, sobald mindestens ein Pfad in F endet. DEA und NEA sind gleichmächtig — beide erkennen exakt die regulären Sprachen.",
          "formula": "L(DEA) = { w ∈ Σ* : δ*(s0, w) ∈ F }   |   L(NEA) = { w ∈ Σ* : δ*(S0, w) ∩ F ≠ ∅ }"
        }
      ],
      "examTraps": [
        "Prüfe immer, ob das leere Wort ε akzeptiert wird (ist der Startzustand s0 in F?).",
        "Im DEA muss von JEDEM Zustand für JEDES Zeichen aus Σ genau ein Pfeil ausgehen (sonst fehlt der tote Zustand)."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 03: Formale Sprachen & Endliche Automaten (DEA / NEA). Deine wichtigsten Lernziele sind: Alphabet Σ, Wörter Σ*, Konkatenation, leeres Wort ε, Sprachen und A* / A+ sicher definieren; DEA als 5-Tupel (S, Σ, δ, s0, F) und akzeptierte Sprache L(A) bestimmen; Unterschied & Äquivalenz von DEA und NEA verstehen. Thema: Mengen, Alphabete & Formale Sprachen. Ein Alphabet Σ ist eine nichtleere, endliche Menge von Zeichen. Σ* enthält alle endlichen Wörter über Σ inklusive des leeren Wortes ε (|ε| = 0). Eine formale Sprache L ist jede Teilmenge von Σ*. Für Sprachen A und B gilt A* = Vereinigung aller A^n für n >= 0 (mit ε), während A+ erst bei n >= 1 beginnt. Wichtig: ∅ (leere Sprache, 0 Wörter) ≠ {ε} (Sprache mit 1 Wort). Thema: Deterministischer & Nichtdeterministischer Endlicher Automat. Ein DEA ist ein 5-Tupel M = (S, Σ, δ, s0, F) mit total definierter Überführungsfunktion δ: S × Σ -> S. Ein Wort w wird akzeptiert, wenn δ*(s0, w) ∈ F gilt. Fehlende gültige Pfade landen im DEA in einem „toten Zustand“ (Fangzustand). Ein NEA bildet hingegen auf Mengen von Zuständen ab (δ: S × Σ -> P(S)) und akzeptiert w, sobald mindestens ein Pfad in F endet. DEA und NEA sind gleichmächtig — beide erkennen exakt die regulären Sprachen. Achtung, typische Prüfungsfallen: Prüfe immer, ob das leere Wort ε akzeptiert wird (ist der Startzustand s0 in F?). Im DEA muss von JEDEM Zustand für JEDES Zeichen aus Σ genau ein Pfeil ausgehen (sonst fehlt der tote Zustand)."
    },
    {
      "id": "gdi-vl-04",
      "number": 4,
      "title": "VL 04: Reguläre Ausdrücke (Kleene vs. Praxis-Regex)",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_04.pdf",
      "durationMin": 6,
      "learningGoals": [
        "Strenge Kleene-Reguläre Ausdrücke konstruieren und deren Sprache L(γ) bestimmen",
        "Kleene-Ausdrücke von technischen Regex (grep, Java, JS) abgrenzen",
        "Äquivalenz zwischen NEA/DEA und regulären Ausdrücken anwenden"
      ],
      "sections": [
        {
          "heading": "Kleenesche Reguläre Ausdrücke",
          "body": "Nach Stephen Cole Kleene dürfen reguläre Ausdrücke über Σ ausschließlich enthalten: ∅, ε, einzelne Zeichen aus Σ, Konkatenation (αβ), Alternative (α|β) und den Kleene-Stern (α)*. Abkürzungen wie +, ?, [0-9] oder {3} gehören NICHT zur strengen Kleene-Syntax! „Mindestens ein a“ schreibt man daher als aa*. Eine Sprache heißt regulär genau dann, wenn es einen passenden Kleene-Ausdruck oder endlichen Automaten gibt.",
          "formula": "Ungerade Bitstrings: (0|1)*1\nPrüfungsnoten: ((1|2|3),(0|3|7)|(4|5),0)\nMind. ein Kleinbuchstabe: (a|b|...|z)(a|b|...|z)*"
        },
        {
          "heading": "Technische Reguläre Ausdrücke (Praxis)",
          "body": "In Programmiersprachen und Tools (grep, Java, JS) kommen Komfort-Metazeichen hinzu: . (beliebiges Zeichen), [A-Z] (Zeichenklasse), [^...] (Negation), ^ / $ (Zeilenanfang/-ende), + (mind. 1×), ? (optional), {m,n} (Wiederholungen) und \\ (Maskierung). Durch Rückwärtsreferenzen können technische Regex sogar nicht-reguläre Sprachen matchen."
        }
      ],
      "examTraps": [
        "In Grevelers Klausur steht oft explizit „regulärer Ausdruck (Kleene)“ und „keine Obermenge“ — dann KEIN [0-9] und KEIN + benutzen!",
        "Durch 8 teilbare Binärzahlen (> 0, ohne führende Null): 1(0|1)*000."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 04: Reguläre Ausdrücke (Kleene vs. Praxis-Regex). Deine wichtigsten Lernziele sind: Strenge Kleene-Reguläre Ausdrücke konstruieren und deren Sprache L(γ) bestimmen; Kleene-Ausdrücke von technischen Regex (grep, Java, JS) abgrenzen; Äquivalenz zwischen NEA/DEA und regulären Ausdrücken anwenden. Thema: Kleenesche Reguläre Ausdrücke. Nach Stephen Cole Kleene dürfen reguläre Ausdrücke über Σ ausschließlich enthalten: ∅, ε, einzelne Zeichen aus Σ, Konkatenation (αβ), Alternative (α|β) und den Kleene-Stern (α)*. Abkürzungen wie +, ?, [0-9] oder {3} gehören NICHT zur strengen Kleene-Syntax! „Mindestens ein a“ schreibt man daher als aa*. Eine Sprache heißt regulär genau dann, wenn es einen passenden Kleene-Ausdruck oder endlichen Automaten gibt. Thema: Technische Reguläre Ausdrücke (Praxis). In Programmiersprachen und Tools (grep, Java, JS) kommen Komfort-Metazeichen hinzu: . (beliebiges Zeichen), [A-Z] (Zeichenklasse), [^...] (Negation), ^ / $ (Zeilenanfang/-ende), + (mind. 1×), ? (optional), {m,n} (Wiederholungen) und \\ (Maskierung). Durch Rückwärtsreferenzen können technische Regex sogar nicht-reguläre Sprachen matchen. Achtung, typische Prüfungsfallen: In Grevelers Klausur steht oft explizit „regulärer Ausdruck (Kleene)“ und „keine Obermenge“ — dann KEIN [0-9] und KEIN + benutzen! Durch 8 teilbare Binärzahlen (> 0, ohne führende Null): 1(0|1)*000."
    },
    {
      "id": "gdi-vl-05",
      "number": 5,
      "title": "VL 05: Grammatiken, Chomsky-Hierarchie & BNF",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_05.pdf",
      "durationMin": 6,
      "learningGoals": [
        "Grammatik als 4-Tupel G = (V, Σ, P, S) definieren und Ableitungen u =>* v durchführen",
        "Chomsky-Typen 0, 1, 2 (kontextfrei) und 3 (regulär) sicher unterscheiden",
        "Sprachen durch Grammatiken erzeugen und gegebene Grammatiken intensional beschreiben"
      ],
      "sections": [
        {
          "heading": "Formale Grammatiken & Ableitungen",
          "body": "Eine Grammatik G = (V, Σ, P, S) besteht aus Variablen V (Nichtterminale), Terminalen Σ (disjunkt zu V), Produktionsregeln P und Startvariable S ∈ V. Ein Ableitungsschritt u => v ersetzt ein Vorkommen der linken Regelseite durch die rechte. Die erzeugte Sprache L(G) umfasst alle reinen Terminalwörter w ∈ Σ*, die aus S ableitbar sind (S =>* w).",
          "formula": "L = {a^i b^i : i >= 1}: S -> ab | aSb\nGenau ein 'a' über {a,b}: S -> BaB, B -> bB | ε"
        },
        {
          "heading": "Chomsky-Hierarchie & Backus-Naur-Form (BNF/EBNF)",
          "body": "Typ 3 (regulär): erzeugt nur reguläre Sprachen (rechts nur ε, Terminale oder Terminale + max. eine Variable). Typ 2 (kontextfrei): links steht genau EINE Variable (z.B. S -> aSb) — Standard für Programmiersprachen-Syntax. Typ 1/0 erlauben Kontext links vom Pfeil. Die Backus-Naur-Form (BNF) und EBNF notieren kontextfreie Grammatiken besonders lesbar."
        }
      ],
      "examTraps": [
        "Bei Ableitungen von Klammerausdrücken (Folie 8) zuerst die Klammerregel E -> (E) anwenden, bevor der Ausdruck innen ersetzt wird!",
        "Achte darauf, ob i >= 0 (ℕ) oder i >= 1 (ℕ+) gefordert ist — das entscheidet über ε-Regeln!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 05: Grammatiken, Chomsky-Hierarchie & BNF. Deine wichtigsten Lernziele sind: Grammatik als 4-Tupel G = (V, Σ, P, S) definieren und Ableitungen u =>* v durchführen; Chomsky-Typen 0, 1, 2 (kontextfrei) und 3 (regulär) sicher unterscheiden; Sprachen durch Grammatiken erzeugen und gegebene Grammatiken intensional beschreiben. Thema: Formale Grammatiken & Ableitungen. Eine Grammatik G = (V, Σ, P, S) besteht aus Variablen V (Nichtterminale), Terminalen Σ (disjunkt zu V), Produktionsregeln P und Startvariable S ∈ V. Ein Ableitungsschritt u => v ersetzt ein Vorkommen der linken Regelseite durch die rechte. Die erzeugte Sprache L(G) umfasst alle reinen Terminalwörter w ∈ Σ*, die aus S ableitbar sind (S =>* w). Thema: Chomsky-Hierarchie & Backus-Naur-Form (BNF/EBNF). Typ 3 (regulär): erzeugt nur reguläre Sprachen (rechts nur ε, Terminale oder Terminale + max. eine Variable). Typ 2 (kontextfrei): links steht genau EINE Variable (z.B. S -> aSb) — Standard für Programmiersprachen-Syntax. Typ 1/0 erlauben Kontext links vom Pfeil. Die Backus-Naur-Form (BNF) und EBNF notieren kontextfreie Grammatiken besonders lesbar. Achtung, typische Prüfungsfallen: Bei Ableitungen von Klammerausdrücken (Folie 8) zuerst die Klammerregel E -> (E) anwenden, bevor der Ausdruck innen ersetzt wird! Achte darauf, ob i >= 0 (ℕ) oder i >= 1 (ℕ+) gefordert ist — das entscheidet über ε-Regeln!"
    },
    {
      "id": "gdi-vl-06",
      "number": 6,
      "title": "VL 06: Turingmaschinen, Berechenbarkeit & Halteproblem",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_06.pdf",
      "durationMin": 7,
      "learningGoals": [
        "Turingmaschine als 7-Tupel und 5-Tupel-Befehle (s, a, s', b, m) lesen und entwerfen",
        "Akzeptierende vs. rechnende Turingmaschinen (n+1, n mod 4, 2n, aa->cc) konstruieren",
        "Church-Turing-These, Entscheidbarkeit und Unentscheidbarkeit des Halteproblems erklären"
      ],
      "sections": [
        {
          "heading": "Aufbau & Arbeitsweise der Turingmaschine",
          "body": "Alan Turing entwarf 1936 das grundlegende Rechnermodell: ein unendlich langes Band mit Blank-Symbolen (#) und ein Lese-/Schreibkopf. Formal ist M = (S, Σ, Γ, δ, s0, #, F) ein 7-Tupel. Eine Anweisung (s, a, s', b, m) liest in Zustand s das Zeichen a, geht nach s', schreibt b und bewegt den Kopf nach links (L), rechts (R) oder bleibt stehen (-). Konfigurationen beschreiben Momentaufnahmen als α s β ∈ Γ* S Γ*."
        },
        {
          "heading": "Church-Turing-These & Halteproblem",
          "body": "Die Church-Turing-These besagt, dass die Klasse der Turing-berechenbaren Funktionen mit der Klasse der intuitiv berechenbaren Funktionen (Algorithmen) übereinstimmt — sie ist nicht formal beweisbar. Eine Sprache ist entscheidbar, wenn eine TM immer hält und 0 oder 1 liefert; semi-entscheidbar, wenn sie bei w ∉ L endlos laufen darf. Das Halteproblem H = {w#w' : M_w hält auf w'} ist mittels Diagonalisierung/Widerspruch beweisbar NICHT entscheidbar.",
          "formula": "n + 1 (binär): nach rechts zum # -> 1× L -> 0 zu 1 (STOP), 1 zu 0 (weiter L), # zu 1 (STOP)"
        }
      ],
      "examTraps": [
        "Fehlende Übergänge in einer TM-Tabelle bedeuten: Wort wird NICHT akzeptiert (Anhalten ohne Endzustand).",
        "Merke die Tupel-Größen: Grammatik = 4-Tupel, DEA/NEA = 5-Tupel, Turingmaschine = 7-Tupel!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 06: Turingmaschinen, Berechenbarkeit & Halteproblem. Deine wichtigsten Lernziele sind: Turingmaschine als 7-Tupel und 5-Tupel-Befehle (s, a, s', b, m) lesen und entwerfen; Akzeptierende vs. rechnende Turingmaschinen (n+1, n mod 4, 2n, aa->cc) konstruieren; Church-Turing-These, Entscheidbarkeit und Unentscheidbarkeit des Halteproblems erklären. Thema: Aufbau & Arbeitsweise der Turingmaschine. Alan Turing entwarf 1936 das grundlegende Rechnermodell: ein unendlich langes Band mit Blank-Symbolen (#) und ein Lese-/Schreibkopf. Formal ist M = (S, Σ, Γ, δ, s0, #, F) ein 7-Tupel. Eine Anweisung (s, a, s', b, m) liest in Zustand s das Zeichen a, geht nach s', schreibt b und bewegt den Kopf nach links (L), rechts (R) oder bleibt stehen (-). Konfigurationen beschreiben Momentaufnahmen als α s β ∈ Γ* S Γ*. Thema: Church-Turing-These & Halteproblem. Die Church-Turing-These besagt, dass die Klasse der Turing-berechenbaren Funktionen mit der Klasse der intuitiv berechenbaren Funktionen (Algorithmen) übereinstimmt — sie ist nicht formal beweisbar. Eine Sprache ist entscheidbar, wenn eine TM immer hält und 0 oder 1 liefert; semi-entscheidbar, wenn sie bei w ∉ L endlos laufen darf. Das Halteproblem H = {w#w' : M_w hält auf w'} ist mittels Diagonalisierung/Widerspruch beweisbar NICHT entscheidbar. Achtung, typische Prüfungsfallen: Fehlende Übergänge in einer TM-Tabelle bedeuten: Wort wird NICHT akzeptiert (Anhalten ohne Endzustand). Merke die Tupel-Größen: Grammatik = 4-Tupel, DEA/NEA = 5-Tupel, Turingmaschine = 7-Tupel!"
    },
    {
      "id": "gdi-vl-07",
      "number": 7,
      "title": "VL 07: Hardware, CPU, Maschinensprache & 8-Bit-Assembler",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_07.pdf",
      "durationMin": 7,
      "learningGoals": [
        "Von-Neumann- vs. Harvard-Architektur, Speicherarten (RAM/ROM/Flash) & Fetch-Decode-Execute erklären",
        "8-Bit-Übungsassembler (MOV, ADD, SUB, MUL, DIV, AND/OR/XOR, SHL/SHR, CMP, Sprünge) lesen & schreiben",
        "Display-Ausgabe ab RAM-Adresse 232 und Stack-Befehle (PUSH, POP, CALL, RET) anwenden"
      ],
      "sections": [
        {
          "heading": "Von-Neumann-Architektur & Speicher",
          "body": "Die Von-Neumann-Architektur besteht aus Rechenwerk (ALU), Steuerwerk, gemeinsamem Speicher für Befehle und Daten, I/O und Bussen (Adress-, Daten-, Steuerbus). Harvard trennt Befehls- und Datenspeicher. Der Prozessor arbeitet zyklisch: Fetch (Befehl an Adresse IP holen), Decode (decodieren), Execute (ausführen). RAM ist flüchtiger Arbeitsspeicher; ROM/PROM/EPROM/EEPROM und Flash (SSD) sind nichtflüchtig."
        },
        {
          "heading": "8-Bit-Übungsassembler (Schweighauser)",
          "body": "Register A, B, C, D (8 Bit unsigned), Instruction Pointer IP, Stackpointer SP, Flags Z (Zero) und C (Carry). Wichtig: Ziel steht immer links (MOV A, [100] liest RAM[100] in A). MUL/DIV operieren stets implizit auf A. CMP setzt Flags für bedingte Sprünge (JE, JNE, JNZ, JC, JBE); JMP springt unbedingt. Das virtuelle 24-Zeichen-Display liegt im RAM ab Adresse 232 (ASCII).",
          "formula": "MOV A, 0 | MOV B, 100 | MOV C, 109\nloop: ADD A, [B] | INC B | CMP B, C | JNE loop  ; summiert RAM[100..108]"
        }
      ],
      "examTraps": [
        "MOV A, 100 (Konstante 100) vs. MOV A, [100] (Inhalt der Speicherzelle 100)!",
        "ASCII-Ziffern im Display: immer ADD A, '0' (bzw. +48) vor MOV [D], A!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 07: Hardware, CPU, Maschinensprache & 8-Bit-Assembler. Deine wichtigsten Lernziele sind: Von-Neumann- vs. Harvard-Architektur, Speicherarten (RAM/ROM/Flash) & Fetch-Decode-Execute erklären; 8-Bit-Übungsassembler (MOV, ADD, SUB, MUL, DIV, AND/OR/XOR, SHL/SHR, CMP, Sprünge) lesen & schreiben; Display-Ausgabe ab RAM-Adresse 232 und Stack-Befehle (PUSH, POP, CALL, RET) anwenden. Thema: Von-Neumann-Architektur & Speicher. Die Von-Neumann-Architektur besteht aus Rechenwerk (ALU), Steuerwerk, gemeinsamem Speicher für Befehle und Daten, I/O und Bussen (Adress-, Daten-, Steuerbus). Harvard trennt Befehls- und Datenspeicher. Der Prozessor arbeitet zyklisch: Fetch (Befehl an Adresse IP holen), Decode (decodieren), Execute (ausführen). RAM ist flüchtiger Arbeitsspeicher; ROM/PROM/EPROM/EEPROM und Flash (SSD) sind nichtflüchtig. Thema: 8-Bit-Übungsassembler (Schweighauser). Register A, B, C, D (8 Bit unsigned), Instruction Pointer IP, Stackpointer SP, Flags Z (Zero) und C (Carry). Wichtig: Ziel steht immer links (MOV A, [100] liest RAM[100] in A). MUL/DIV operieren stets implizit auf A. CMP setzt Flags für bedingte Sprünge (JE, JNE, JNZ, JC, JBE); JMP springt unbedingt. Das virtuelle 24-Zeichen-Display liegt im RAM ab Adresse 232 (ASCII). Achtung, typische Prüfungsfallen: MOV A, 100 (Konstante 100) vs. MOV A, [100] (Inhalt der Speicherzelle 100)! ASCII-Ziffern im Display: immer ADD A, '0' (bzw. +48) vor MOV [D], A!"
    },
    {
      "id": "gdi-vl-08",
      "number": 8,
      "title": "VL 08: UPN, Stack, Queue & Rekursion in Assembler",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_08.pdf",
      "durationMin": 6,
      "learningGoals": [
        "Stack (LIFO) und Queue (FIFO) inklusive Operationen sicher anwenden",
        "Umgekehrte Polnische Notation (UPN) per Stack auswerten",
        "Unterprogramme (CALL/RET) und rekursive Funktionen (Fibonacci) auf dem Stack nachvollziehen"
      ],
      "sections": [
        {
          "heading": "Stack (LIFO) & Queue (FIFO)",
          "body": "Ein Stack arbeitet nach Last-In-First-Out (PUSH, POP, Peek, IsEmpty). Im Übungsassembler wächst der Stack abwärts: PUSH schreibt an [SP] und dekrementiert SP; POP liest und inkrementiert SP (die Daten bleiben im RAM stehen, bis sie überschrieben werden!). Eine Queue arbeitet nach First-In-First-Out (Enqueue, Dequeue)."
        },
        {
          "heading": "Umgekehrte Polnische Notation (UPN) & Rekursion",
          "body": "UPN (Postfix-Notation nach Jan Łukasiewicz) kommt komplett ohne Klammern aus: Zahlen werden auf den Stack gepusht; ein Operator holt die obersten beiden Operanden (POP, POP), rechnet und pusht das Ergebnis. Bei rekursiven Unterprogrammen (wie Fibonacci in Assembler) sichert CALL den IP auf dem Stack — daher muss das Unterprogramm die Rücksprungadresse per POP C retten, das Argument lesen und C vor RET wieder auf den Stack pushen.",
          "formula": "Infix: (3 + 4) * 2  <=>  UPN: 3 4 + 2 *  (= 14)\nStack -> Queue -> Stack: Reihenfolge im Stack ist danach UMGEKEHRT!"
        }
      ],
      "examTraps": [
        "EVA-Fangfrage: Nach POP sind die Bytes im RAM noch vorhanden (nur SP wurde erhöht)!",
        "Bei UPN-Subtraktion/Division auf die Operandenreihenfolge achten: 10 3 - bedeutet 10 - 3 = 7!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 08: UPN, Stack, Queue & Rekursion in Assembler. Deine wichtigsten Lernziele sind: Stack (LIFO) und Queue (FIFO) inklusive Operationen sicher anwenden; Umgekehrte Polnische Notation (UPN) per Stack auswerten; Unterprogramme (CALL/RET) und rekursive Funktionen (Fibonacci) auf dem Stack nachvollziehen. Thema: Stack (LIFO) & Queue (FIFO). Ein Stack arbeitet nach Last-In-First-Out (PUSH, POP, Peek, IsEmpty). Im Übungsassembler wächst der Stack abwärts: PUSH schreibt an [SP] und dekrementiert SP; POP liest und inkrementiert SP (die Daten bleiben im RAM stehen, bis sie überschrieben werden!). Eine Queue arbeitet nach First-In-First-Out (Enqueue, Dequeue). Thema: Umgekehrte Polnische Notation (UPN) & Rekursion. UPN (Postfix-Notation nach Jan Łukasiewicz) kommt komplett ohne Klammern aus: Zahlen werden auf den Stack gepusht; ein Operator holt die obersten beiden Operanden (POP, POP), rechnet und pusht das Ergebnis. Bei rekursiven Unterprogrammen (wie Fibonacci in Assembler) sichert CALL den IP auf dem Stack — daher muss das Unterprogramm die Rücksprungadresse per POP C retten, das Argument lesen und C vor RET wieder auf den Stack pushen. Achtung, typische Prüfungsfallen: EVA-Fangfrage: Nach POP sind die Bytes im RAM noch vorhanden (nur SP wurde erhöht)! Bei UPN-Subtraktion/Division auf die Operandenreihenfolge achten: 10 3 - bedeutet 10 - 3 = 7!"
    },
    {
      "id": "gdi-vl-09",
      "number": 9,
      "title": "VL 09: Codierung & Kompression (RLE, Präfixcodes, LZW)",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_09.pdf",
      "durationMin": 7,
      "learningGoals": [
        "Lauflängenkodierung (RLE) mit und ohne Markerbyte sowie 0=256-Regel anwenden",
        "Präfixfreie Codes und Entropie-Codierung erklären",
        "LZW-Komprimierung (Wörterbuch, 12-Bit-Kürzel, One-Pass) schrittweise nachvollziehen"
      ],
      "sections": [
        {
          "heading": "Codierung & Lauflängenkodierung (RLE)",
          "body": "Eine Codierung c: Σ+ -> Π+ ist eine injektive (verlustfreie) Abbildung. RLE speichert Wiederholungen als Paar (Anzahl, Wert); die ungenutzte Anzahl 00 kann als 256 interpretiert werden. Bei vielen Einzelwerten hilft ein Markerbyte (z.B. ff): nur Wiederholungen werden als ff <Anzahl> <Wert> gespeichert, Einzelwerte stehen direkt, und das Markerbyte selbst wird als ff ff verdoppelt.",
          "formula": "Ohne Marker: f0 f0 f0 f1 -> 03 f0 01 f1\nMit Marker ff: 03 03 03 03 03 ff 01 -> ff 05 03 ff ff 01"
        },
        {
          "heading": "Präfixfreie Codes, Entropie & LZW",
          "body": "Längenvariable Codes vermeiden Mehrdeutigkeiten durch Präfixfreiheit (kein Codewort ist Anfang eines anderen). Entropie-Codierung ordnet häufigen Symbolen kurze Bitmuster zu (Häufigkeitstabelle muss mitgespeichert werden). LZW (Lempel-Ziv-Welch) ist ein wörterbuchbasiertes One-Pass-Verfahren (8-Bit-Input -> 12-Bit-Ausgabecodes, max. 4096 Einträge), bei dem der Dekodierer das Wörterbuch exakt rekonstruieren kann."
        }
      ],
      "examTraps": [
        "Bei RLE mit Markerbyte niemals das Verdoppeln eines echten Markerbytes (ff -> ff ff) vergessen!",
        "1000 Nullbytes ohne Markerbyte = 4 Paare à 2 Bytes = 8 Bytes (egal ob max. 255 oder 0=256)."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 09: Codierung & Kompression (RLE, Präfixcodes, LZW). Deine wichtigsten Lernziele sind: Lauflängenkodierung (RLE) mit und ohne Markerbyte sowie 0=256-Regel anwenden; Präfixfreie Codes und Entropie-Codierung erklären; LZW-Komprimierung (Wörterbuch, 12-Bit-Kürzel, One-Pass) schrittweise nachvollziehen. Thema: Codierung & Lauflängenkodierung (RLE). Eine Codierung c: Σ+ -> Π+ ist eine injektive (verlustfreie) Abbildung. RLE speichert Wiederholungen als Paar (Anzahl, Wert); die ungenutzte Anzahl 00 kann als 256 interpretiert werden. Bei vielen Einzelwerten hilft ein Markerbyte (z.B. ff): nur Wiederholungen werden als ff <Anzahl> <Wert> gespeichert, Einzelwerte stehen direkt, und das Markerbyte selbst wird als ff ff verdoppelt. Thema: Präfixfreie Codes, Entropie & LZW. Längenvariable Codes vermeiden Mehrdeutigkeiten durch Präfixfreiheit (kein Codewort ist Anfang eines anderen). Entropie-Codierung ordnet häufigen Symbolen kurze Bitmuster zu (Häufigkeitstabelle muss mitgespeichert werden). LZW (Lempel-Ziv-Welch) ist ein wörterbuchbasiertes One-Pass-Verfahren (8-Bit-Input -> 12-Bit-Ausgabecodes, max. 4096 Einträge), bei dem der Dekodierer das Wörterbuch exakt rekonstruieren kann. Achtung, typische Prüfungsfallen: Bei RLE mit Markerbyte niemals das Verdoppeln eines echten Markerbytes (ff -> ff ff) vergessen! 1000 Nullbytes ohne Markerbyte = 4 Paare à 2 Bytes = 8 Bytes (egal ob max. 255 oder 0=256)."
    },
    {
      "id": "gdi-vl-10",
      "number": 10,
      "title": "VL 10: Computergrafik, Farbräume & Grafikformate (GIF, PNG, JPEG, SVG)",
      "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_10.pdf",
      "durationMin": 6,
      "learningGoals": [
        "Rastergrafik vs. Vektorgrafik (SVG/XML/Bézier) vergleichen",
        "Speicherbedarf unkomprimierter Bilder (24-Bit & 32-Bit TrueColor) in Bytes, KiB, MiB berechnen",
        "RGB-Hexwerte zuordnen und GIF, PNG, JPEG und SVG sicher unterscheiden"
      ],
      "sections": [
        {
          "heading": "Rastergrafik, Pixel & TrueColor (RGB)",
          "body": "Ein Pixel ist die kleinste Einheit einer Rastergrafik. Bei additiver RGB-Farbmischung ergeben je 8 Bit für Rot, Grün und Blau 24-Bit TrueColor (3 Bytes/Pixel, 16,7 Mio. Farben). Mit 8 Bit Alphakanal (Transparenz) sind es 32 Bit (4 Bytes/Pixel). Wichtige RGB-Farben: #FFFF00 = Gelb, #FF00FF = Magenta, #00FFFF = Cyan, #999999 = Grau.",
          "formula": "Speicher = Breite · Höhe · (Farbtiefe / 8)\nHDTV 32-Bit: 1920 · 1080 · 4 = 8.294.400 B = 8.100 KiB ≈ 7,91 MiB"
        },
        {
          "heading": "Dateiformate: GIF, PNG, JPEG & SVG",
          "body": "GIF: max. 256 Palettenfarben (1–8 Bit), LZW-verlustfrei, unterstützt Animationen. PNG: verlustfrei (Deflate), echter Alpha-Kanal, bis 48-Bit Echtfarben, keine Animationen. JPEG: verlustbehaftet (Diskrete Kosinustransformation -> Blockartefakte bei starker Kompression). SVG: XML-basierte 2D-Vektorgrafik mit Primitiven (rect, circle, line, path/Bézierkurven), verlustfrei skalierbar."
        }
      ],
      "examTraps": [
        "24-Bit TrueColor = 3 Bytes/Pixel, 32-Bit TrueColor = 4 Bytes/Pixel — Aufgabenstellung genau lesen!",
        "Immer prüfen, ob das Ergebnis in kB/MB (÷ 1000) oder KiB/MiB (÷ 1024) verlangt ist!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 10: Computergrafik, Farbräume & Grafikformate (GIF, PNG, JPEG, SVG). Deine wichtigsten Lernziele sind: Rastergrafik vs. Vektorgrafik (SVG/XML/Bézier) vergleichen; Speicherbedarf unkomprimierter Bilder (24-Bit & 32-Bit TrueColor) in Bytes, KiB, MiB berechnen; RGB-Hexwerte zuordnen und GIF, PNG, JPEG und SVG sicher unterscheiden. Thema: Rastergrafik, Pixel & TrueColor (RGB). Ein Pixel ist die kleinste Einheit einer Rastergrafik. Bei additiver RGB-Farbmischung ergeben je 8 Bit für Rot, Grün und Blau 24-Bit TrueColor (3 Bytes/Pixel, 16,7 Mio. Farben). Mit 8 Bit Alphakanal (Transparenz) sind es 32 Bit (4 Bytes/Pixel). Wichtige RGB-Farben: #FFFF00 = Gelb, #FF00FF = Magenta, #00FFFF = Cyan, #999999 = Grau. Thema: Dateiformate: GIF, PNG, JPEG & SVG. GIF: max. 256 Palettenfarben (1–8 Bit), LZW-verlustfrei, unterstützt Animationen. PNG: verlustfrei (Deflate), echter Alpha-Kanal, bis 48-Bit Echtfarben, keine Animationen. JPEG: verlustbehaftet (Diskrete Kosinustransformation -> Blockartefakte bei starker Kompression). SVG: XML-basierte 2D-Vektorgrafik mit Primitiven (rect, circle, line, path/Bézierkurven), verlustfrei skalierbar. Achtung, typische Prüfungsfallen: 24-Bit TrueColor = 3 Bytes/Pixel, 32-Bit TrueColor = 4 Bytes/Pixel — Aufgabenstellung genau lesen! Immer prüfen, ob das Ergebnis in kB/MB (÷ 1000) oder KiB/MiB (÷ 1024) verlangt ist!"
    }
  ],
  "soop-java": [
    {
      "id": "soop-vl-01",
      "number": 1,
      "title": "VL 01: Java-Grundlagen, Datentypen, Operatoren & Scanner",
      "subtitle": "SOOP · 1. Semester (Testat 1 Basis)",
      "durationMin": 5,
      "learningGoals": [
        "Primitive Typen (int, double, boolean, char, long) und String sicher verwenden",
        "Ganzzahldivision (int/int) vermeiden und Casting korrekt einsetzen",
        "Konsoleneingaben mit genau EINEM Scanner(System.in) nach JACK-Regeln umsetzen"
      ],
      "sections": [
        {
          "heading": "Aufbau, Typen & Operatoren",
          "body": "Jedes Java-Programm liegt in einer Klasse, deren Name exakt dem Dateinamen (.java, UTF-8!) entspricht. Java unterscheidet 8 primitive Typen von Referenztypen (String, Arrays, Objekte). Klassische Falle: 5 / 2 liefert 2 (int-Division); für 2.5 braucht mindestens ein Operand double (5.0 / 2). Mit % (Modulo) prüft man Teilbarkeit (n % 2 == 0) oder extrahiert Ziffern (n % 10)."
        },
        {
          "heading": "Verzweigungen & Scanner",
          "body": "Mit if / else if / else und switch steuert man den Programmfluss. Short-Circuit-Logik bei && verhindert Fehler wie Division durch 0 (if (y != 0 && x % y == 0)). In main() darf immer nur EIN Scanner(System.in) angelegt und am Ende per sc.close() geschlossen werden."
        }
      ],
      "examTraps": [
        "Nie zwei Scanner(System.in) anlegen -> NoSuchElementException in JACK!",
        "Nach sc.nextInt() vor sc.nextLine() immer ein leeres sc.nextLine() einfügen."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 01: Java-Grundlagen, Datentypen, Operatoren & Scanner. Deine wichtigsten Lernziele sind: Primitive Typen (int, double, boolean, char, long) und String sicher verwenden; Ganzzahldivision (int/int) vermeiden und Casting korrekt einsetzen; Konsoleneingaben mit genau EINEM Scanner(System.in) nach JACK-Regeln umsetzen. Thema: Aufbau, Typen & Operatoren. Jedes Java-Programm liegt in einer Klasse, deren Name exakt dem Dateinamen (.java, UTF-8!) entspricht. Java unterscheidet 8 primitive Typen von Referenztypen (String, Arrays, Objekte). Klassische Falle: 5 / 2 liefert 2 (int-Division); für 2.5 braucht mindestens ein Operand double (5.0 / 2). Mit % (Modulo) prüft man Teilbarkeit (n % 2 == 0) oder extrahiert Ziffern (n % 10). Thema: Verzweigungen & Scanner. Mit if / else if / else und switch steuert man den Programmfluss. Short-Circuit-Logik bei && verhindert Fehler wie Division durch 0 (if (y != 0 && x % y == 0)). In main() darf immer nur EIN Scanner(System.in) angelegt und am Ende per sc.close() geschlossen werden. Achtung, typische Prüfungsfallen: Nie zwei Scanner(System.in) anlegen -> NoSuchElementException in JACK! Nach sc.nextInt() vor sc.nextLine() immer ein leeres sc.nextLine() einfügen."
    },
    {
      "id": "soop-vl-02",
      "number": 2,
      "title": "VL 02: Schleifen, Pyramiden-Muster & Methoden",
      "subtitle": "SOOP · 1. Semester (Testat 2 Basis)",
      "durationMin": 6,
      "learningGoals": [
        "for, while und do-while sicher auswählen und Off-by-One-Fehler vermeiden",
        "Verschachtelte Schleifen für Pyramiden (links, rechts, zentriert, hohl, verkehrt) herleiten",
        "Statische Methoden sauber mit Parametern, return und Call-by-Value entwerfen"
      ],
      "sections": [
        {
          "heading": "Schleifen & Pyramiden-Formeln",
          "body": "Äußere Schleife zählt Zeilen (i = 1..h oder rückwärts h..1), innere Schleifen drucken Leerzeichen (h - i) und Sterne (i bzw. 2*i - 1 bei zentriert). Bei hohlen Pyramiden druckt man '*' nur am Rand (j == 1 || j == maxSterne || i == h)."
        },
        {
          "heading": "Methoden, Strings & Palindrome",
          "body": "Methoden trennen Berechnung (return) von Ein-/Ausgabe (main). Primitive werden per Call-by-Value kopiert. Strings sind immutable: immer s1.equals(s2) statt == nutzen! Zeichen liest man mit s.charAt(i) und normalisiert mit Character.toLowerCase(c)."
        }
      ],
      "examTraps": [
        "Strings niemals mit == vergleichen -> immer .equals() oder .equalsIgnoreCase()!",
        "Keine überflüssigen Leerzeichen rechts am Zeilenende von Pyramiden ausgeben."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 02: Schleifen, Pyramiden-Muster & Methoden. Deine wichtigsten Lernziele sind: for, while und do-while sicher auswählen und Off-by-One-Fehler vermeiden; Verschachtelte Schleifen für Pyramiden (links, rechts, zentriert, hohl, verkehrt) herleiten; Statische Methoden sauber mit Parametern, return und Call-by-Value entwerfen. Thema: Schleifen & Pyramiden-Formeln. Äußere Schleife zählt Zeilen (i = 1..h oder rückwärts h..1), innere Schleifen drucken Leerzeichen (h - i) und Sterne (i bzw. 2*i - 1 bei zentriert). Bei hohlen Pyramiden druckt man '*' nur am Rand (j == 1 || j == maxSterne || i == h). Thema: Methoden, Strings & Palindrome. Methoden trennen Berechnung (return) von Ein-/Ausgabe (main). Primitive werden per Call-by-Value kopiert. Strings sind immutable: immer s1.equals(s2) statt == nutzen! Zeichen liest man mit s.charAt(i) und normalisiert mit Character.toLowerCase(c). Achtung, typische Prüfungsfallen: Strings niemals mit == vergleichen -> immer .equals() oder .equalsIgnoreCase()! Keine überflüssigen Leerzeichen rechts am Zeilenende von Pyramiden ausgeben."
    },
    {
      "id": "soop-vl-03",
      "number": 3,
      "title": "VL 03: 1D- & 2D-Arrays sowie Rekursion",
      "subtitle": "SOOP · 1. Semester (Testat 3 Basis)",
      "durationMin": 6,
      "learningGoals": [
        "1D-Arrays kopieren, filtern, vergrößern (Arrays.copyOf) und vergleichen (Arrays.equals)",
        "2D-Matrizen durchlaufen (m.length & m[i].length), Diagonalen & Transponierung programmieren",
        "Rekursive Methoden mit sauberem Basisfall und Problemverkleinerung schreiben"
      ],
      "sections": [
        {
          "heading": "1D- und 2D-Arrays",
          "body": "Arrays haben feste Länge (a.length ohne Klammern!). Direkte Zuweisung int[] b = a erzeugt nur einen Alias auf dasselbe Array; echte Kopien entstehen mit Arrays.copyOf. Bei 2D-Arrays läuft die innere Schleife bis m[i].length, damit auch unregelmäßige Arrays funktionieren. Hauptdiagonale: m[i][i], Nebendiagonale: m[i][n - 1 - i], Transponierung: t[j][i] = m[i][j]."
        },
        {
          "heading": "Rekursion & Call-Stack",
          "body": "Jede rekursive Methode braucht einen Basisfall (sonst StackOverflowError) und einen Schritt Richtung Basisfall. Klassiker: Fakultät, Fibonacci, Quersumme (n % 10 + quersumme(n / 10)), String-Reverse (reverse(s.substring(1)) + s.charAt(0)) und Euklidischer ggT."
        }
      ],
      "examTraps": [
        "Array-Länge ist a.length (ohne ()), String-Länge ist s.length() (mit ())!",
        "Maximum-Suche im Array immer mit max = a[0] starten, NICHT mit 0 (sonst Fehler bei negativen Zahlen)."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 03: 1D- & 2D-Arrays sowie Rekursion. Deine wichtigsten Lernziele sind: 1D-Arrays kopieren, filtern, vergrößern (Arrays.copyOf) und vergleichen (Arrays.equals); 2D-Matrizen durchlaufen (m.length & m[i].length), Diagonalen & Transponierung programmieren; Rekursive Methoden mit sauberem Basisfall und Problemverkleinerung schreiben. Thema: 1D- und 2D-Arrays. Arrays haben feste Länge (a.length ohne Klammern!). Direkte Zuweisung int[] b = a erzeugt nur einen Alias auf dasselbe Array; echte Kopien entstehen mit Arrays.copyOf. Bei 2D-Arrays läuft die innere Schleife bis m[i].length, damit auch unregelmäßige Arrays funktionieren. Hauptdiagonale: m[i][i], Nebendiagonale: m[i][n - 1 - i], Transponierung: t[j][i] = m[i][j]. Thema: Rekursion & Call-Stack. Jede rekursive Methode braucht einen Basisfall (sonst StackOverflowError) und einen Schritt Richtung Basisfall. Klassiker: Fakultät, Fibonacci, Quersumme (n % 10 + quersumme(n / 10)), String-Reverse (reverse(s.substring(1)) + s.charAt(0)) und Euklidischer ggT. Achtung, typische Prüfungsfallen: Array-Länge ist a.length (ohne ()), String-Länge ist s.length() (mit ())! Maximum-Suche im Array immer mit max = a[0] starten, NICHT mit 0 (sonst Fehler bei negativen Zahlen)."
    },
    {
      "id": "soop-vl-04",
      "number": 4,
      "title": "VL 04: Objektorientierung (Klassen, Vererbung, Polymorphie & UML)",
      "subtitle": "SOOP · 1. Semester (Testat 4 & Klausur-Kern)",
      "durationMin": 7,
      "learningGoals": [
        "Klassen mit gekapselten Attributen, Konstruktoren, this, static und toString() modellieren",
        "Vererbung (extends, super, @Override) und Polymorphie (dynamische Bindung) sicher anwenden",
        "Komposition („hat-ein“) von Vererbung („ist-ein“) trennen und UML-Diagramme exakt umsetzen"
      ],
      "sections": [
        {
          "heading": "Klassen, Konstruktoren & Kapselung",
          "body": "Attribute werden private deklariert und über Konstruktoren, Getter/Setter und Fachmethoden verwaltet. Sobald ein eigener Konstruktor existiert, erzeugt Java keinen parameterlosen Default-Konstruktor mehr! static-Attribute (z.B. Konto.nextNumber) gehören zur Klasse statt zu einzelnen Instanzen."
        },
        {
          "heading": "Vererbung, Polymorphie & Objekt-Arrays",
          "body": "Unterklassen erben mit extends und rufen mit super(...) als erster Zeile den Oberklassen-Konstruktor auf. Dank Polymorphie kann ein Koerper[] oder eine ArrayList<Koerper> gemischt Kugeln und Würfel enthalten — zur Laufzeit wird automatisch die jeweils überschriebene Methode aufgerufen (dynamische Bindung)."
        }
      ],
      "examTraps": [
        "In Klausuren wie Bank/Konto sind oft echte Arrays (Konto[]) vorgeschrieben — keine ArrayList!",
        "4.0 / 3.0 * Math.PI * r * r * r in Kugel.volumen() — niemals 4 / 3!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 04: Objektorientierung (Klassen, Vererbung, Polymorphie & UML). Deine wichtigsten Lernziele sind: Klassen mit gekapselten Attributen, Konstruktoren, this, static und toString() modellieren; Vererbung (extends, super, @Override) und Polymorphie (dynamische Bindung) sicher anwenden; Komposition („hat-ein“) von Vererbung („ist-ein“) trennen und UML-Diagramme exakt umsetzen. Thema: Klassen, Konstruktoren & Kapselung. Attribute werden private deklariert und über Konstruktoren, Getter/Setter und Fachmethoden verwaltet. Sobald ein eigener Konstruktor existiert, erzeugt Java keinen parameterlosen Default-Konstruktor mehr! static-Attribute (z.B. Konto.nextNumber) gehören zur Klasse statt zu einzelnen Instanzen. Thema: Vererbung, Polymorphie & Objekt-Arrays. Unterklassen erben mit extends und rufen mit super(...) als erster Zeile den Oberklassen-Konstruktor auf. Dank Polymorphie kann ein Koerper[] oder eine ArrayList<Koerper> gemischt Kugeln und Würfel enthalten — zur Laufzeit wird automatisch die jeweils überschriebene Methode aufgerufen (dynamische Bindung). Achtung, typische Prüfungsfallen: In Klausuren wie Bank/Konto sind oft echte Arrays (Konto[]) vorgeschrieben — keine ArrayList! 4.0 / 3.0 * Math.PI * r * r * r in Kugel.volumen() — niemals 4 / 3!"
    }
  ],
  "mathe": [
    {
      "id": "mathe-vl-01",
      "number": 1,
      "title": "VL 01: Aussagenlogik, Schaltalgebra & Mengenlehre",
      "subtitle": "Prof. Dr. Frank Zimmer · Diskrete Mathematik",
      "durationMin": 6,
      "learningGoals": [
        "Wahrheitstabellen für ¬, ∧, ∨, ->, <-> aufstellen und De Morgan / Kontraposition anwenden",
        "Mengenoperationen (∩, ∪, \\, Komplement), Potenzmenge P(M) und kartesisches Produkt M × N berechnen",
        "Äquivalenzrelationen (reflexiv, symmetrisch, transitiv) prüfen"
      ],
      "sections": [
        {
          "heading": "Aussagenlogik",
          "body": "Eine Aussage hat eindeutig den Wert wahr (1) oder falsch (0). Die Implikation A -> B ist äquivalent zu ¬A ∨ B und schlägt nur bei (1 -> 0) fehl. Ihre Kontraposition ¬B -> ¬A ist stets äquivalent. Mit De Morgan zieht man Negationen in Klammern: ¬(A ∧ B) ≡ ¬A ∨ ¬B."
        },
        {
          "heading": "Mengenlehre & Relationen",
          "body": "Wichtige Mächtigkeiten: |P(M)| = 2^|M| und |M × N| = |M| · |N|. Achtung: {} ≠ {0}. Eine Relation R ist eine Äquivalenzrelation, wenn sie reflexiv, symmetrisch und transitiv ist."
        }
      ],
      "examTraps": [
        "Bei Negation von Ungleichungen: ¬(x > 3) ist x ≤ 3 (nicht x < 3)!",
        "Umkehrung (B -> A) ist NICHT äquivalent zu A -> B — nur die Kontraposition (¬B -> ¬A)!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 01: Aussagenlogik, Schaltalgebra & Mengenlehre. Deine wichtigsten Lernziele sind: Wahrheitstabellen für ¬, ∧, ∨, ->, <-> aufstellen und De Morgan / Kontraposition anwenden; Mengenoperationen (∩, ∪, \\, Komplement), Potenzmenge P(M) und kartesisches Produkt M × N berechnen; Äquivalenzrelationen (reflexiv, symmetrisch, transitiv) prüfen. Thema: Aussagenlogik. Eine Aussage hat eindeutig den Wert wahr (1) oder falsch (0). Die Implikation A -> B ist äquivalent zu ¬A ∨ B und schlägt nur bei (1 -> 0) fehl. Ihre Kontraposition ¬B -> ¬A ist stets äquivalent. Mit De Morgan zieht man Negationen in Klammern: ¬(A ∧ B) ≡ ¬A ∨ ¬B. Thema: Mengenlehre & Relationen. Wichtige Mächtigkeiten: |P(M)| = 2^|M| und |M × N| = |M| · |N|. Achtung: {} ≠ {0}. Eine Relation R ist eine Äquivalenzrelation, wenn sie reflexiv, symmetrisch und transitiv ist. Achtung, typische Prüfungsfallen: Bei Negation von Ungleichungen: ¬(x > 3) ist x ≤ 3 (nicht x < 3)! Umkehrung (B -> A) ist NICHT äquivalent zu A -> B — nur die Kontraposition (¬B -> ¬A)!"
    },
    {
      "id": "mathe-vl-02",
      "number": 2,
      "title": "VL 02: Zahlentheorie, Lineare Algebra & Matrizen",
      "subtitle": "Prof. Dr. Frank Zimmer · Algebra & Vektoren",
      "durationMin": 6,
      "learningGoals": [
        "Euklidischen Algorithmus (ggT), kgV und Modulo-Kongruenzen berechnen",
        "Skalarprodukt, Vektornorm, Orthogonalität, Matrixprodukt und 2×2-Determinanten bestimmen"
      ],
      "sections": [
        {
          "heading": "Zahlentheorie & Algebra",
          "body": "Der Euklidische Algorithmus berechnet ggT(a, b) durch wiederholte Division mit Rest. Daraus folgt kgV(a, b) = |a·b| / ggT(a, b). Zwei Zahlen sind kongruent modulo m, wenn m ihre Differenz teilt. Gruppen erfüllen Abgeschlossenheit, Assoziativität, neutrales und inverses Element (abelsch = zusätzlich kommutativ)."
        },
        {
          "heading": "Vektoren & Matrizen",
          "body": "Zwei Vektoren ≠ 0 sind orthogonal, wenn ihr Skalarprodukt u · v = 0 ist. Ein Matrixprodukt (m×n)·(n×k) ergibt eine (m×k)-Matrix (nicht kommutativ!). Eine quadratische Matrix ist invertierbar genau dann, wenn det(A) ≠ 0."
        }
      ],
      "examTraps": [
        "1 ist KEINE Primzahl!",
        "Bei Matrixmultiplikation immer erst Dimensionen (Innenzahlen müssen gleich sein) prüfen."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 02: Zahlentheorie, Lineare Algebra & Matrizen. Deine wichtigsten Lernziele sind: Euklidischen Algorithmus (ggT), kgV und Modulo-Kongruenzen berechnen; Skalarprodukt, Vektornorm, Orthogonalität, Matrixprodukt und 2×2-Determinanten bestimmen. Thema: Zahlentheorie & Algebra. Der Euklidische Algorithmus berechnet ggT(a, b) durch wiederholte Division mit Rest. Daraus folgt kgV(a, b) = |a·b| / ggT(a, b). Zwei Zahlen sind kongruent modulo m, wenn m ihre Differenz teilt. Gruppen erfüllen Abgeschlossenheit, Assoziativität, neutrales und inverses Element (abelsch = zusätzlich kommutativ). Thema: Vektoren & Matrizen. Zwei Vektoren ≠ 0 sind orthogonal, wenn ihr Skalarprodukt u · v = 0 ist. Ein Matrixprodukt (m×n)·(n×k) ergibt eine (m×k)-Matrix (nicht kommutativ!). Eine quadratische Matrix ist invertierbar genau dann, wenn det(A) ≠ 0. Achtung, typische Prüfungsfallen: 1 ist KEINE Primzahl! Bei Matrixmultiplikation immer erst Dimensionen (Innenzahlen müssen gleich sein) prüfen."
    },
    {
      "id": "mathe-vl-03",
      "number": 3,
      "title": "VL 03: Analysis, Folgen, Kombinatorik & Graphen",
      "subtitle": "Prof. Dr. Frank Zimmer · Analysis & Diskrete Strukturen",
      "durationMin": 7,
      "learningGoals": [
        "Ableitungsregeln (Potenz, Produkt, Quotient, Kette), Tangenten und bestimmte Integrale berechnen",
        "Grenzwerte rationaler Folgen, geometrische Reihen und periodische Dezimalbrüche bestimmen",
        "Kombinatorik-Formeln, O-Notation und Adjazenzmatrix-Potenzen A^k anwenden"
      ],
      "sections": [
        {
          "heading": "Analysis, Folgen & Reihen",
          "body": "Neben den Ableitungsregeln ist die Tangentengleichung t(x) = f'(x0)·(x - x0) + f(x0) zentral. Bei rationalen Folgen gleichen Grades liefert das Verhältnis der Leitkoeffizienten den Grenzwert; e^n wächst schneller als jedes Polynom (Polynom / e^n -> 0). Die geometrische Reihe konvergiert für |q| < 1 gegen 1 / (1 - q)."
        },
        {
          "heading": "Kombinatorik, O-Notation & Graphen",
          "body": "Unterscheide mit/ohne Zurücklegen und mit/ohne Reihenfolge (n^k, n!, n!/(n-k)!, Binomialkoeffizient). In der Informatik gilt O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n). In der Graphentheorie hat jeder Baum mit n Knoten genau n - 1 Kanten, und (A^k)_{ij} zählt die Wege der Länge k von i nach j."
        }
      ],
      "examTraps": [
        "Harmonische Reihe Σ 1/n divergiert, obwohl 1/n gegen 0 geht!",
        "Bei der Kettenregel die innere Ableitung g'(x) nicht vergessen!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 03: Analysis, Folgen, Kombinatorik & Graphen. Deine wichtigsten Lernziele sind: Ableitungsregeln (Potenz, Produkt, Quotient, Kette), Tangenten und bestimmte Integrale berechnen; Grenzwerte rationaler Folgen, geometrische Reihen und periodische Dezimalbrüche bestimmen; Kombinatorik-Formeln, O-Notation und Adjazenzmatrix-Potenzen A^k anwenden. Thema: Analysis, Folgen & Reihen. Neben den Ableitungsregeln ist die Tangentengleichung t(x) = f'(x0)·(x - x0) + f(x0) zentral. Bei rationalen Folgen gleichen Grades liefert das Verhältnis der Leitkoeffizienten den Grenzwert; e^n wächst schneller als jedes Polynom (Polynom / e^n -> 0). Die geometrische Reihe konvergiert für |q| < 1 gegen 1 / (1 - q). Thema: Kombinatorik, O-Notation & Graphen. Unterscheide mit/ohne Zurücklegen und mit/ohne Reihenfolge (n^k, n!, n!/(n-k)!, Binomialkoeffizient). In der Informatik gilt O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n). In der Graphentheorie hat jeder Baum mit n Knoten genau n - 1 Kanten, und (A^k)_{ij} zählt die Wege der Länge k von i nach j. Achtung, typische Prüfungsfallen: Harmonische Reihe Σ 1/n divergiert, obwohl 1/n gegen 0 geht! Bei der Kettenregel die innere Ableitung g'(x) nicht vergessen!"
    }
  ],
  "bwl": [
    {
      "id": "bwl-vl-01",
      "number": 1,
      "title": "VL 01: Grundlagen, Ökonomisches Prinzip, Rechtsformen & Organisation",
      "subtitle": "BWL · 1. Semester (Mag. Christoph Borbe)",
      "durationMin": 6,
      "learningGoals": [
        "Minimal-/Maximalprinzip, Wirtschaftlichkeit, Produktivität und Rentabilität abgrenzen",
        "Personengesellschaften (GbR, OHG, KG) von Kapitalgesellschaften (GmbH, UG, AG) unterscheiden",
        "Aufbau- vs. Ablauforganisation, Einliniensystem, Stab-Linie und Matrixorganisation vergleichen"
      ],
      "sections": [
        {
          "heading": "Ökonomisches Prinzip & Kennzahlen",
          "body": "Das Minimalprinzip minimiert den Input bei festem Ziel, das Maximalprinzip maximiert den Output bei festem Input. Produktivität misst Mengen (Output/Input), Wirtschaftlichkeit bewertet in Geld (Ertrag/Aufwand > 1), Rentabilität setzt Gewinn ins Verhältnis zum eingesetzten Kapital."
        },
        {
          "heading": "Rechtsformen & Organisation",
          "body": "GmbH (25.000 € Stammkapital), UG (ab 1 €, 25 % Rücklagenpflicht) und AG (50.000 €, Vorstand/Aufsichtsrat/Hauptversammlung) beschränken die Haftung. In der KG haftet der Komplementär unbeschränkt, der Kommanditist nur mit seiner Einlage. Die Aufbauorganisation regelt Stellen/Hierarchien, die Ablauforganisation die Prozesse."
        }
      ],
      "examTraps": [
        "Produktivität (Mengen) niemals mit Wirtschaftlichkeit (Euro) verwechseln!",
        "Merkhilfe KG: Komplementär = komplett (Vollhafter)."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 01: Grundlagen, Ökonomisches Prinzip, Rechtsformen & Organisation. Deine wichtigsten Lernziele sind: Minimal-/Maximalprinzip, Wirtschaftlichkeit, Produktivität und Rentabilität abgrenzen; Personengesellschaften (GbR, OHG, KG) von Kapitalgesellschaften (GmbH, UG, AG) unterscheiden; Aufbau- vs. Ablauforganisation, Einliniensystem, Stab-Linie und Matrixorganisation vergleichen. Thema: Ökonomisches Prinzip & Kennzahlen. Das Minimalprinzip minimiert den Input bei festem Ziel, das Maximalprinzip maximiert den Output bei festem Input. Produktivität misst Mengen (Output/Input), Wirtschaftlichkeit bewertet in Geld (Ertrag/Aufwand > 1), Rentabilität setzt Gewinn ins Verhältnis zum eingesetzten Kapital. Thema: Rechtsformen & Organisation. GmbH (25.000 € Stammkapital), UG (ab 1 €, 25 % Rücklagenpflicht) und AG (50.000 €, Vorstand/Aufsichtsrat/Hauptversammlung) beschränken die Haftung. In der KG haftet der Komplementär unbeschränkt, der Kommanditist nur mit seiner Einlage. Die Aufbauorganisation regelt Stellen/Hierarchien, die Ablauforganisation die Prozesse. Achtung, typische Prüfungsfallen: Produktivität (Mengen) niemals mit Wirtschaftlichkeit (Euro) verwechseln! Merkhilfe KG: Komplementär = komplett (Vollhafter)."
    },
    {
      "id": "bwl-vl-02",
      "number": 2,
      "title": "VL 02: Produktion, Break-Even & Kosten- und Leistungsrechnung (KLR)",
      "subtitle": "BWL · Produktion & Internes Rechnungswesen",
      "durationMin": 7,
      "learningGoals": [
        "Break-Even-Menge, Break-Even-Umsatz, Deckungsbeitrag und Zweipunktmethode sicher berechnen",
        "Betriebsbuchhaltung (KLR) von Finanzbuchhaltung (Bilanz/GuV) abgrenzen",
        "Einzel-/Gemeinkosten, Fixkostendegression und kurz-/langfristige Preisuntergrenze anwenden"
      ],
      "sections": [
        {
          "heading": "Kostenfunktionen & Break-Even-Analyse",
          "body": "K(x) = Kf + kv·x. Der Stückdeckungsbeitrag db = p - kv zeigt, wie viel jedes verkaufte Stück zur Fixkostendeckung beiträgt. Am Break-Even gilt x_BE = Kf / db und U_BE = x_BE · p. Sind nur zwei Monate gegeben (Unternehmen X), liefert die Zweipunktmethode kv = ΔGK / Δx und Kf = GK - kv·x."
        },
        {
          "heading": "KLR (Internes Rechnungswesen)",
          "body": "Die KLR ist freiwillig, nicht veröffentlichungspflichtig und dient der internen Kalkulation und Steuerung. Sie läuft in 3 Stufen ab: Kostenarten (Welche?), Kostenstellen (Wo? via BAB) und Kostenträger (Wofür?). Die kurzfristige Preisuntergrenze entspricht kv, die langfristige den vollen Stückkosten."
        }
      ],
      "examTraps": [
        "KaLi-AG-Falle: Genau lesen, ob „40 % variable Kosten“ sich auf die GESAMTKOSTEN (900.000 €) oder den Umsatz beziehen!",
        "Break-Even-Stückzahlen im Zweifel auf ganze Stücke aufrunden, um wirklich in der Gewinnzone zu sein."
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 02: Produktion, Break-Even & Kosten- und Leistungsrechnung (KLR). Deine wichtigsten Lernziele sind: Break-Even-Menge, Break-Even-Umsatz, Deckungsbeitrag und Zweipunktmethode sicher berechnen; Betriebsbuchhaltung (KLR) von Finanzbuchhaltung (Bilanz/GuV) abgrenzen; Einzel-/Gemeinkosten, Fixkostendegression und kurz-/langfristige Preisuntergrenze anwenden. Thema: Kostenfunktionen & Break-Even-Analyse. K(x) = Kf + kv·x. Der Stückdeckungsbeitrag db = p - kv zeigt, wie viel jedes verkaufte Stück zur Fixkostendeckung beiträgt. Am Break-Even gilt x_BE = Kf / db und U_BE = x_BE · p. Sind nur zwei Monate gegeben (Unternehmen X), liefert die Zweipunktmethode kv = ΔGK / Δx und Kf = GK - kv·x. Thema: KLR (Internes Rechnungswesen). Die KLR ist freiwillig, nicht veröffentlichungspflichtig und dient der internen Kalkulation und Steuerung. Sie läuft in 3 Stufen ab: Kostenarten (Welche?), Kostenstellen (Wo? via BAB) und Kostenträger (Wofür?). Die kurzfristige Preisuntergrenze entspricht kv, die langfristige den vollen Stückkosten. Achtung, typische Prüfungsfallen: KaLi-AG-Falle: Genau lesen, ob „40 % variable Kosten“ sich auf die GESAMTKOSTEN (900.000 €) oder den Umsatz beziehen! Break-Even-Stückzahlen im Zweifel auf ganze Stücke aufrunden, um wirklich in der Gewinnzone zu sein."
    },
    {
      "id": "bwl-vl-03",
      "number": 3,
      "title": "VL 03: Bilanz, Finanzierung, Investition, Marketing & Controlling",
      "subtitle": "BWL · Externes ReWe, Finanzen & Strategie",
      "durationMin": 6,
      "learningGoals": [
        "Bilanzstruktur (Aktiva = Passiva), die 4 Bilanzänderungen und Goldene Bilanzregel anwenden",
        "EK-Quote, EK-Rentabilität, ROI und Amortisationsdauer berechnen",
        "4Ps, BCG-Matrix, SWOT-Analyse und operatives vs. strategisches Controlling einordnen"
      ],
      "sections": [
        {
          "heading": "Bilanz & Finanzierung",
          "body": "Aktiva zeigen die Mittelverwendung (Vermögen), Passiva die Mittelherkunft (EK + FK); beide Seiten sind stets gleich groß. Wichtige Kennzahlen: EK-Quote = EK / GK, ROI = Gewinn / GK (= Umsatzrendite · Kapitalumschlag), Amortisationsdauer = Anschaffung / jährlicher Rückfluss. Die Goldene Bilanzregel verlangt fristenkongruente Finanzierung."
        },
        {
          "heading": "Marketing & Controlling",
          "body": "Der Marketing-Mix umfasst die 4Ps (Product, Price, Place, Promotion). Die SWOT-Analyse trennt interne Stärken/Schwächen von externen Chancen/Risiken. In der BCG-Matrix liefern Cash Cows (hoher Marktanteil, geringes Wachstum) die Liquidität für Stars und Question Marks."
        }
      ],
      "examTraps": [
        "Bilanz = Stichtagsrechnung, GuV = Zeitraumrechnung!",
        "Bei der EK-Quote immer erst Gesamtkapital = EK + FK bilden!"
      ],
      "podcastScript": "Willkommen zum Audio-Briefing für VL 03: Bilanz, Finanzierung, Investition, Marketing & Controlling. Deine wichtigsten Lernziele sind: Bilanzstruktur (Aktiva = Passiva), die 4 Bilanzänderungen und Goldene Bilanzregel anwenden; EK-Quote, EK-Rentabilität, ROI und Amortisationsdauer berechnen; 4Ps, BCG-Matrix, SWOT-Analyse und operatives vs. strategisches Controlling einordnen. Thema: Bilanz & Finanzierung. Aktiva zeigen die Mittelverwendung (Vermögen), Passiva die Mittelherkunft (EK + FK); beide Seiten sind stets gleich groß. Wichtige Kennzahlen: EK-Quote = EK / GK, ROI = Gewinn / GK (= Umsatzrendite · Kapitalumschlag), Amortisationsdauer = Anschaffung / jährlicher Rückfluss. Die Goldene Bilanzregel verlangt fristenkongruente Finanzierung. Thema: Marketing & Controlling. Der Marketing-Mix umfasst die 4Ps (Product, Price, Place, Promotion). Die SWOT-Analyse trennt interne Stärken/Schwächen von externen Chancen/Risiken. In der BCG-Matrix liefern Cash Cows (hoher Marktanteil, geringes Wachstum) die Liquidität für Stars und Question Marks. Achtung, typische Prüfungsfallen: Bilanz = Stichtagsrechnung, GuV = Zeitraumrechnung! Bei der EK-Quote immer erst Gesamtkapital = EK + FK bilden!"
    }
  ]
};
