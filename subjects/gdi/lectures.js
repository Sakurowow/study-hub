/* Detailed Lecture Summaries, Slide Links & TTS Audio-Briefing Scripts for Grundlagen der Informatik (VL 01–14) */
window.LECTURES_BY_SUBJECT = window.LECTURES_BY_SUBJECT || {};
LECTURES_BY_SUBJECT['gdi'] = [
  {
    "id": "gdi-vl-01",
    "number": 1,
    "title": "VL 01: Einführung, Bits, Bytes, Stellenwertsysteme & Datenmengen",
    "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_01.pdf",
    "slidesPdf": "slides/gdi/gdi-01.pdf",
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
    "slidesPdf": "slides/gdi/gdi-02.pdf",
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
    "slidesPdf": "slides/gdi/gdi-03.pdf",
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
    "slidesPdf": "slides/gdi/gdi-04.pdf",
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
    "slidesPdf": "slides/gdi/gdi-05.pdf",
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
    "slidesPdf": "slides/gdi/gdi-06.pdf",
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
    "slidesPdf": "slides/gdi/gdi-07.pdf",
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
    "slidesPdf": "slides/gdi/gdi-08.pdf",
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
    "slidesPdf": "slides/gdi/gdi-09.pdf",
    "extraPdfs": [{ "label": "Übungsblatt 09 (PDF)", "url": "slides/gdi/gdi-ueb-09.pdf" }],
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
    "slidesPdf": "slides/gdi/gdi-10.pdf",
    "extraPdfs": [{ "label": "Übungsblatt 10 (PDF)", "url": "slides/gdi/gdi-ueb-10.pdf" }],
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
  },
  {
    "id": "gdi-vl-11",
    "number": 11,
    "title": "VL 11: Künstliche Intelligenz, Neuronale Netze & Large Language Models (LLMs)",
    "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_11.pdf",
    "slidesPdf": "slides/gdi/gdi-11.pdf",
    "durationMin": 8,
    "learningGoals": [
      "Taxonomie KI ⊇ ML ⊇ DL ⊇ LLM sowie Perceptron, Forward Pass, Loss Function und Backpropagation erklären",
      "Schwächen von RNNs (Bottleneck, fehlende Parallelisierung) gegen die Transformer-Architektur (2017, Attention) abgrenzen",
      "Die 4 LLM-Hauptfunktionen (Subword-Tokenization/BPE, Embeddings/Kosinus-Ähnlichkeit, 3D-Tensoren, Logits & Softmax) sowie SFT/RLHF sicher beschreiben"
    ],
    "sections": [
      {
        "heading": "Taxonomie, Perceptron & Training (Backpropagation)",
        "body": "Künstliche Intelligenz (KI) ist der Oberbegriff; Machine Learning (ML) lernt Muster aus Daten statt expliziter Regeln; Deep Learning (DL) nutzt tiefe neuronale Netze mit vielen Zwischenschichten (Hidden Layers); LLMs sind riesige DL-Modelle für Text (Hierarchie: KI ⊇ ML ⊇ DL). Das künstliche Neuron (Perceptron) summiert gewichtete Eingaben plus Bias b und aktiviert (z.B. 1 wenn Σ w_ij·x_i + b > 0, sonst 0). Das Training im Supervised Learning läuft iterativ in 3 Schritten: (1) Forward Pass (Vorhersage), (2) Loss Function (Vergleich mit Ground Truth / Fehlerberechnung) und (3) Backpropagation (Gewichtsanpassung zur Fehlerminimierung; Nobelpreis-Pionier Geoffrey Hinton 2024).",
        "formula": "KI ⊇ ML ⊇ DL ⊇ LLM\no_j = 1 wenn Σ_i (w_ij · x_i) + b > 0, sonst 0"
      },
      {
        "heading": "Von RNNs zum Transformer & die 4 LLM-Hauptfunktionen",
        "body": "Recurrent Neural Networks (RNNs) verarbeiten Text sequentiell Wort für Wort mit einem internen Hidden State. Sie leiden unter dem Informations-Flaschenhals (Bottleneck / Langzeit-Vergessen bei langen Sätzen) und fehlender Parallelisierung. Der Durchbruch 2017 war das Paper „Attention is All You Need“ (Google Brain): Transformer verarbeiten den gesamten Satz parallel auf GPUs (Encoder baut Repräsentation, Decoder generiert Token für Token). Kernkonzept eines LLM ist Probabilistik statt klassischer Datenbank: Next Token Prediction! Die 4 Hauptfunktionen sind: (1) Tokenisierung (Subword-Tokenization / BPE statt naiver Character- oder Word-Ansätze mit OOV-Problem; Faustregel: 1 Token ≈ 0,75 Wörter / 4 Zeichen), (2) Embedding (dichte Float-Vektoren statt orthogonalem One-Hot-Encoding; semantische Vektor-Arithmetik König − Mann + Frau ≈ Königin), (3) Prediction über 3D-Tensoren [Batch_Size, Sequence_Length, Embedding_Dimension] und Unembedding zu Logits sowie (4) Dekodierung per Softmax-Wahrscheinlichkeitsverteilung.",
        "formula": "Vektor_König − Vektor_Mann + Vektor_Frau ≈ Vektor_Königin\nSim(a, b) = cos(θ) = (a · b) / (||a|| · ||b||)\nLLM-Input-Tensor (3D): [Batch_Size, Sequence_Length, Embedding_Dimension]"
      },
      {
        "heading": "Vom Auto-Complete zum Dialog-Assistenten & Emergenz-Debatte",
        "body": "Ein rein vortrainiertes (Pre-trained) LLM ergänzt Text lediglich wie Auto-Complete. Zum hilfreichen Assistenten wird es erst durch Supervised Fine-Tuning (SFT: kuratierte Paare aus Instruktion & Antwort — „Benehmen lernen“) und RLHF (Reinforcement Learning from Human Feedback: menschliches Ranking von Antworten — „Nuancen lernen“) sowie eine Chat-Komponente mit System-Prompt und Verlauf. In der Diskussion um „Verstehen“ stehen sich Emergenz („Scale is all you need“ — ab Milliarden Parametern treten sprunghaft neue Fähigkeiten wie Programmieren/Logik auf) und die Kritik gegenüber, LLMs seien lediglich „stochastische Papageien“."
      }
    ],
    "examTraps": [
      "Ein LLM ist KEINE Datenbank mit Faktenwissen, sondern ein probabilistisches Modell zur Next Token Prediction — sein Output vor der Auswahl ist immer eine Softmax-Wahrscheinlichkeitsverteilung über das gesamte Vokabular!",
      "One-Hot-Vektoren stehen alle orthogonal (90°) zueinander und erlauben keine Ähnlichkeitsmessung — erst dichte Embeddings + Kosinus-Ähnlichkeit bilden semantische Nähe ab.",
      "Subword-Tokenization (BPE) löst das Out-of-Vocabulary-(OOV-)Problem von Wort-Wörterbüchern (z.B. bei Komposita oder Tippfehlern)."
    ],
    "podcastScript": "Willkommen zum Audio-Briefing für VL 11: Künstliche Intelligenz, Neuronale Netze und Large Language Models. Deine Lernziele: die Taxonomie KI, Machine Learning, Deep Learning und LLMs einordnen, Perceptron und Backpropagation verstehen, RNNs gegen Transformer abgrenzen sowie Tokenization, Embeddings, Tensoren, Softmax, SFT und RLHF beherrschen. Thema 1: Einordnung und Basis. Es gilt die Hierarchie KI enthält ML, ML enthält Deep Learning, und LLMs sind riesige Deep-Learning-Modelle für Text. Ein künstliches Neuron gewichtet Eingaben, addiert einen Bias und feuert ab einem Schwellwert. Trainiert wird iterativ über Forward Pass, Loss Function und Backpropagation. Thema 2: RNN vs. Transformer. RNNs lesen sequentiell Wort für Wort — sie sind langsam wegen fehlender Parallelisierung und vergessen Satzanfänge durch den Bottleneck im Context Vector. 2017 brachte das Paper Attention is All You Need den Transformer: massive Parallelisierung auf GPUs und Attention auf beliebige weit entfernte Wörter. Thema 3: Die 4 LLM-Hauptfunktionen. Erstens Tokenisierung mit Subword-Tokenization wie BPE, um das Out-of-Vocabulary-Problem zu lösen; ein Token entspricht etwa 0,75 Wörtern oder 4 Zeichen. Zweitens Embeddings: dichte Float-Vektoren statt orthogonalem One-Hot-Encoding, mit Vektor-Arithmetik wie König minus Mann plus Frau ergibt Königin; Ähnlichkeit misst die Kosinus-Ähnlichkeit über den Winkel. Drittens Prediction auf 3D-Tensoren aus Batch Size, Sequence Length und Embedding Dimension bis zum Unembedding in rohe Logits. Viertens Softmax zur Wahrscheinlichkeitsverteilung und Dekodierung. Vom reinen Auto-Complete wird ein LLM erst durch Supervised Fine-Tuning und RLHF zum Assistenten. Merke für die Klausur: Ein LLM ist keine Datenbank, sondern berechnet Wahrscheinlichkeiten für das nächste Token — und die Debatte zwischen Emergenz und stochastischen Papageien bleibt philosophisch offen."
  },
  {
    "id": "gdi-vl-12",
    "number": 12,
    "title": "VL 12: Computernetze — Begriffe, Übertragung & ISO-OSI-7-Schichtenmodell",
    "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_12.pdf",
    "slidesPdf": "slides/gdi/gdi-12.pdf",
    "durationMin": 8,
    "learningGoals": [
      "Historie (ARPANET 1969, TCP/IP 1983, WWW 1993) und Prinzip der Paketvermittlung (Packet Switching) erklären",
      "Latenz (ms, z.B. Satellit 240 ms) und Brutto-/Netto-Durchsatz (Bit/s stets mit 10er-Potenzen!) fehlerfrei berechnen",
      "Kabelmedien, Bit/s vs. Baud, Manchester-Codierung sowie alle 7 Schichten des ISO-OSI-Modells sicher zuordnen"
    ],
    "sections": [
      {
        "heading": "Geschichte, Paketvermittlung, Latenz & Durchsatz",
        "body": "Das ARPANET entstand 1969 zur Vernetzung von Hochschulen und Forschung (Gerücht Nuklearkrieg ist falsch, Robustheit war aber wichtig); 1983 erfolgte die Umstellung auf TCP/IP, 1993 entstand das WWW am CERN. Bei der Paketvermittlung (Packet Switching) werden Nachrichten in eigenständige Datenpakete zerlegt (Quell-Adresse, Ziel-Adresse, Länge, Paketnummer, Payload) und über Warteschlangen/Umleitungen übertragen. Latenz ist die Laufzeit vom Sender zum Empfänger (meist ms). Durchsatz ist Datenmenge pro Zeit: Netto = nur Nutzdaten, Brutto (Datenübertragungsrate) = inkl. Overhead. Wichtige Regel: Bei Durchsatz in kBit/s, MBit/s, GBit/s sind NIE Zweierpotenzen, sondern immer Zehnerpotenzen (10^3, 10^6, 10^9) gemeint!",
        "formula": "1 TiB über 100 Mbit/s: (2^40 · 8 Bit) / 10^8 Bit/s ≈ 87.961 s ≈ 24,4 h (netto ~94 Mbit/s ≈ 26 h)\nGeostationärer Satellit (36.000 km): (72.000 km) / (300.000 km/s) = 0,24 s = 240 ms"
      },
      {
        "heading": "Terminals, Kabel, serielle Kodierung & Netzklassen",
        "body": "Historische Terminals (z.B. VT100) kommunizierten seriell (bitweise hintereinander) und nutzten ANSI-Escape-Sequenzen (z.B. ESC[38;5;<n>m für Farbe oder Cursorsteuerung). Physikalische Medien: verdrillter Kupferdraht (>1 Mbit/s, Verdrillung verringert Störanfälligkeit), Kupferkoaxialkabel (bis 10 Gbit/s), Glasfaser/LWL (>40 Tbit/s). Achtung: Bit/s ≠ Baud (Symbolrate / Signaländerungen pro Sekunde). Zur Taktsynchronisation nutzt serielle Übertragung selbstsynchronisierende Codes wie Manchester-Codierung (Pegelsprung innerhalb jedes Bits; Präambel am Start). Modems (Modulator-Demodulator) wandeln digital ↔ analog (>50 kbit/s auf Telefonleitungen; ähnlich Fax seit 1979). Netzklassen: LAN / WLAN (lokal) vs. WAN / Mobilfunk GSM, UMTS, LTE, 5G."
      },
      {
        "heading": "Das ISO-OSI-7-Schichtenmodell",
        "body": "Entwickelt 1979, standardisiert 1983 (Open Systems Interconnection), um herstellerunabhängige Austauschbarkeit zu ermöglichen; Informationen werden nur zwischen benachbarten Schichten über Schnittstellen ausgetauscht. Transportorientierte Schichten (1–4): (1) Physical / Bitübertragung (Kabel, Modulation, Bits), (2) Data Link / Sicherung (Frames, Fehlererkennung/-korrektur, Flusskontrolle, MAC-Hardwareadresse), (3) Network / Vermittlung (Routing zwischen Netzen, IP-Adressierung), (4) Transport (zuverlässige Ende-zu-Ende-Übertragung, Segmentierung, parallele Prozesse). Anwendungsorientierte Schichten (5–7): (5) Session / Kommunikation (Verbindungsauf-/-abbau, Dialogsteuerung), (6) Presentation / Darstellung (Formate, Kompression, Verschlüsselung), (7) Application / Anwendung (Benutzer-/Programmschnittstelle).",
        "formula": "Merksatz 1 -> 7: Bitübertragung (1) – Sicherung (2, MAC) – Vermittlung (3, IP/Routing) – Transport (4, TCP/UDP) – Sitzung (5) – Darstellung (6) – Anwendung (7)"
      }
    ],
    "examTraps": [
      "Bei Datenübertragungsraten (kBit/s, MBit/s, GBit/s) gelten IMMER Zehnerpotenzen (100 Mbit/s = 10^8 Bit/s), NICHT 2er-Potenzen — und bei 1 TiB Byte -> Bit das „· 8“ nicht vergessen!",
      "Satelliten-Latenz: Hin- UND Rückweg rechnen (2 × 36.000 km = 72.000 km ÷ 300.000 km/s = 240 ms)!",
      "Schicht 2 (MAC-Hardwareadresse, Frames, WLAN/Ethernet) sauber von Schicht 3 (IP, Routing) unterscheiden!"
    ],
    "podcastScript": "Willkommen zum Audio-Briefing für VL 12: Computernetze — Begriffe und ISO-OSI-Modell. Deine Lernziele sind: Geschichte und Paketvermittlung, Latenz und Durchsatz richtig berechnen sowie das ISO-OSI-7-Schichtenmodell beherrschen. Das ARPANET startete 1969 für Forschung und Hochschulen, 1983 folgte TCP/IP und 1993 das WWW am CERN. Paketvermittlung teilt Nachrichten in Pakete mit Quell- und Zieladresse, Länge, Paketnummer und Payload. Bei Durchsatz-Aufgaben gilt eine eiserne Klausurregel: Bit pro Sekunde nutzt immer Zehnerpotenzen, nie Zweierpotenzen! Ein Tebibyte über 100 Megabit pro Sekunde dauert 2 hoch 40 mal 8 geteilt durch 10 hoch 8, also rund 24,4 Stunden brutto und etwa 26 Stunden netto bei 94 Megabit pro Sekunde. Bei der Latenz über einen geostationären Satelliten in 36.000 Kilometern Höhe musst du Hin- und Rückweg addieren: 72.000 Kilometer geteilt durch 300.000 Kilometer pro Sekunde ergibt mindestens 240 Millisekunden. Unterscheide außerdem Bit pro Sekunde von Baud als Symbolrate und merke dir selbstsynchronisierende Manchester-Codierung. Abschließend die 7 ISO-OSI-Schichten von unten nach oben: 1 Bitübertragung für Kabel und Signale, 2 Sicherung für Frames und MAC-Adressen, 3 Vermittlung für IP und Routing, 4 Transport für Ende-zu-Ende-Verbindungen, 5 Sitzung, 6 Darstellung für Kompression und Verschlüsselung, 7 Anwendung. Wichtigster Tipp von Prof. Greveler: Schicht 2 und Schicht 3 musst du blind auseinanderhalten können!"
  },
  {
    "id": "gdi-vl-13",
    "number": 13,
    "title": "VL 13: Computernetze (Layer 1–2): Ethernet, Token Ring, WLAN, Hub, Bridge & Switch",
    "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_13.pdf",
    "slidesPdf": "slides/gdi/gdi-13.pdf",
    "durationMin": 7,
    "learningGoals": [
      "Ethernet (IEEE 802.3), Frame-Aufbau (Präambel 55..D5, 48-Bit-MAC, Typfeld, PAD, CRC) und CSMA/CD vs. Vollduplex erklären",
      "Token Ring (IEEE 802.5) und WLAN (IEEE 802.11, Infrastruktur vs. Ad-hoc, CSMA/CA, Hidden Station/RTS-CTS, WPA3) vergleichen",
      "Hub (Layer 1), Bridge (Layer 2) und Switch (Layer 2: Cut-Through vs. Store-and-Forward) inklusive Kollisionsdomänen & Abhörbarkeit unterscheiden"
    ],
    "sections": [
      {
        "heading": "Ethernet (IEEE 802.3), Frame-Aufbau & Kollisionen",
        "body": "Ethernet entstand in den 1970ern bei Xerox PARC und ist in IEEE 802.3 standardisiert (OSI-Layer 1 und 2). Daten werden in Frames (64 bis 1518 Byte, mit optionalem 4-Byte-VLAN-Tag max. 1522 Byte) übertragen. Die Präambel besteht aus 7× 0x55 plus SFD 0xD5: Da Bytes seriell ab dem LSB übertragen werden, entsteht ...10101011 — so synchronisieren sich Empfänger auf ...1011, bevor die 48-Bit-Ziel-MAC folgt. Die ersten 24 Bit der MAC kodieren den Hersteller; FF-FF-FF-FF-FF-FF ist Broadcast. Das Typfeld nennt das Schicht-3-Protokoll (0x0800 = IPv4, 0x0806 = ARP); PAD füllt zu kurze Frames auf; CRC prüft Integrität. Gegen Kollisionen im Halbduplex-Bus nutzte Ethernet CSMA/CD (Collision Detection + zufällige Wartezeit); heute dominieren Vollduplex-Switche ohne Kollisionen.",
        "formula": "Ethernet-Präambel + SFD: 55 55 55 55 55 55 55 D5 -> seriell (LSB zuerst): ...10101011\nTypfeld: 0x0800 = IPv4 | 0x0806 = ARP | Broadcast-MAC: FF-FF-FF-FF-FF-FF"
      },
      {
        "heading": "Token Ring (IEEE 802.5) & WLAN (IEEE 802.11)",
        "body": "Token Ring (IEEE 802.5, Layer 1–2, 4/16 Mbit/s) arbeitet kollisionsfrei in Ring-Topologie mit einem kreisenden Token (Monitor-Teilnehmer entfernt endlose/doppelte Tokens). WLAN (IEEE 802.11-Familie, Layer 1–2, u.a. 802.11g 54 Mbit/s auf 2,4 GHz, 802.11n 600 Mbit/s, Wi-Fi 7 / 802.11be mit Multi-Link Operation) kennt Infrastruktur-Modus (über Access Point als Medienübergang) und Ad-hoc-Modus (direkt). Da im Funk Kollisionen beim Senden nicht erkennbar sind, nutzt WLAN CSMA/CA (Collision Avoidance: erst hören, dann sprechen). Gegen das Problem des versteckten Endgeräts (Hidden Station) hilft RTS/CTS (Request to Send / Clear to Send). Wegen leichter Abhörbarkeit ist Authentisierung & Verschlüsselung (WPA3) zwingend."
      },
      {
        "heading": "Hub (Layer 1), Bridge (Layer 2) & Switch (Layer 2)",
        "body": "Ein Hub (Layer 1, im Funk: Repeater) ist ein Signalregenerator ohne Intelligenz: physisch sternförmig, logisch aber weiterhin ein Halbduplex-Bus — Bandbreite und Kollisionsanfälligkeit verbessern sich NICHT, und mehrere Hubs erhöhen die Round-Trip-Delay-Time (RTDT). Eine Bridge (Layer 2) verbindet zwei Segmente anhand von MAC-Adressen, trennt Kollisionsdomänen und kann verschiedene Medien koppeln (z.B. Access Point, Laser-Bridge). Ein Switch (Layer 2) ist ein „intelligenter Hub“ mit Vollduplex: er lernt MAC-zu-Port-Zuordnungen und leitet Frames gezielt nur an den Zielport weiter (höherer Durchsatz pro Teilnehmer, keine Kollisionen). Betriebsarten: Cut-Through (schnell nach Lesen der Ziel-MAC) vs. Store-and-Forward (kompletten Frame einlesen, CRC prüfen, höhere Latenz). Fangfrage: Ein Switch besitzt NICHT pro Port eine eigene IP-Adresse!"
      }
    ],
    "examTraps": [
      "Ethernet nutzt CSMA/CD (Detection), WLAN nutzt CSMA/CA (Avoidance) + RTS/CTS gegen versteckte Endgeräte!",
      "Ersetzen eines Hubs durch einen Switch führt zu HÖHEREM Durchsatz pro Teilnehmer (und weniger Kollisionen), NICHT automatisch zu geringerer Latenz (Store-and-Forward verursacht Latenz)!",
      "In der Abhör-Übung mit 4 Halbduplex-Bus-Strängen an einem Switch können alle Geräte im Sender- UND im Empfänger-Strang mithören — die beiden anderen Stränge erhalten das Frame nicht."
    ],
    "podcastScript": "Willkommen zum Audio-Briefing für VL 13: Computernetze auf Layer 1 und 2 — Ethernet, Token Ring, WLAN, Hub, Bridge und Switch. Ethernet nach IEEE 802.3 arbeitet auf OSI-Schicht 1 und 2 mit Frames zwischen 64 und 1518 Byte. Die Präambel aus siebenmal 55 und dem SFD-Byte D5 wird bitweise vom LSB aufwärts übertragen, sodass am Ende die Bitfolge 10101011 steht — sobald ein Empfänger zwei Einsen hintereinander sieht, beginnt die 48-Bit-Ziel-MAC-Adresse. Merke außerdem: 0x0800 im Typfeld steht für IPv4, 0x0806 für ARP, und FF-FF-FF-FF-FF-FF ist Broadcast. Kollisionen erkannte altes Halbduplex-Ethernet per CSMA/CD; heute nutzen wir kollisionsfreies Vollduplex über Switche. Im WLAN nach IEEE 802.11 bis Wi-Fi 7 vermeidet man Kollisionen per CSMA/CA, löst das Problem versteckter Endgeräte mit RTS/CTS und schützt die Funkstrecke mit WPA3. Bei Koppelgeräten gilt: Ein Hub auf Layer 1 verstärkt nur Signale im Halbduplex-Bus ohne Kollisionsverbesserung. Eine Bridge auf Layer 2 trennt Kollisionsdomänen anhand von MAC-Adressen. Ein Switch auf Layer 2 leitet Frames im Vollduplex gezielt an den Zielport — entweder schnell per Cut-Through oder fehlergeprüft per Store-and-Forward. Typische Probeklausur-Falle: Ein Switch statt Hub erhöht den Durchsatz pro Teilnehmer, senkt aber nicht unbedingt die Latenz, und ein Switch hat pro Port weder eine eigene IP- noch eine eigene MAC-Adresse."
  },
  {
    "id": "gdi-vl-14",
    "number": 14,
    "title": "VL 14: Computernetze (Layer 3–7): IP, Routing, ARP, TCP, UDP & Internet-Protokolle",
    "subtitle": "Prof. Dr.-Ing. Ulrich Greveler · gdi_14.pdf",
    "slidesPdf": "slides/gdi/gdi-14.pdf",
    "durationMin": 9,
    "learningGoals": [
      "IPv4-Adressen, Netzmasken (AND / AND-NOT), CIDR-Notation, private Netze (RFC 1918) und IP-Fragmentierung (MTU, MF, FO) berechnen",
      "Einkapselung, Routing (Default-Gateway, Routing-Tabelle, TTL-Dekrement, MAC-Wechsel), ARP und DHCP (4 Schritte) erklären",
      "TCP (Layer 4, Ports, 4-Tupel, 3-Wege-Handshake, Sliding Window, NAT) gegen UDP, ICMP und Anwendungsprotokolle (DNS, FTP, SMTP/MIME/Base64, POP3/IMAP, HTTP) abgrenzen"
    ],
    "sections": [
      {
        "heading": "IPv4, Netzmasken, Fragmentierung, Routing & ARP (Layer 3)",
        "body": "IP (RFC 791, Jon Postel / Cerf & Kahn) ist mediumsunabhängig auf OSI-Layer 3. IPv4-Adressen sind 32 Bit (Dotted Decimal); Netzmasken trennen per bitweisem AND die Netzadresse und per AND-NOT den Host-Teil. Alle Hostbits 0 (Netzadresse) und alle 1 (Broadcast) sind reserviert — ein /27-Subnetz bietet daher 2^5 − 2 = 30 Hosts. IETF standardisiert RFCs, IANA vergibt IP-Adressen. Private Netze nach RFC 1918 (10.0.0.0/8, 192.168.0.0/16) werden nicht ins Internet geroutet. Ist ein IP-Paket größer als die MTU eines Netzes, wird es fragmentiert: Identification bleibt gleich, MF=1 (weitere Fragmente) bzw. MF=0 (letztes), Fragment Offset zählt in 8-Byte-Schritten (z.B. Byte 512 -> FO = 64). IP-Pakete werden im Ethernet-Payload eingekapselt. Router (Layer 3) haben pro Schnittstelle eine eigene IP- und MAC-Adresse; beim Weiterleiten ersetzen sie die MAC-Adresse und vermindern die TTL (Time To Live), während Ziel-IP und TCP-Port (ohne NAT) gleich bleiben! ARP (zwischen Layer 2 und 3) ermittelt per Broadcast („Who-has ...?“) die MAC-Adresse zu einer IP und speichert sie im ARP-Cache.",
        "formula": "Netzadresse = IP AND Netzmaske   |   Hosts im /n-Netz = 2^(32−n) − 2\nFragment Offset (FO) = Byte-Startposition / 8   |   10.0.0.0/24: 10.0.0.1 & 10.0.0.24 drin, 10.0.0.0 = Netzadresse"
      },
      {
        "heading": "DHCP, TCP, NAT, UDP & ICMP (Layer 4)",
        "body": "DHCP (RFC 2131) vergibt IP, Netzmaske, Default-Gateway und Lease-Dauer automatisch in 4 Schritten: (1) Discovery (Broadcast), (2) Offer, (3) Request, (4) Acknowledge. TCP (RFC 793, Layer 4) ist verbindungsorientiert und garantiert korrekte Reihenfolge und Verlustfreiheit via 3-Wege-Handshake (SYN -> SYN-ACK -> ACK), Sequenz-/Quittungsnummern, Retransmission bei Timeout und Flusskontrolle (Sliding Window). Eine TCP-Verbindung (Socket) ist eindeutig ein 4-Tupel: (Quell-IP, Quell-Port, Ziel-IP, Ziel-Port). Ports sind 16-Bit-Zahlen (0..65535; Low Ports < 1024 erfordern Systemprivilegien, High Ports ab 1024). NAT (Source-NAT ausgehend, Destination-NAT eingehend) übersetzt private LAN-IPs über Portnummern auf eine öffentliche IP. UDP (RFC 768, Layer 4) ist verbindungslos, unzuverlässig, ohne Flusskontrolle, aber verzögerungsarm (Frage-Antwort, Telefonie). ICMP (RFC 792) überträgt Diagnose-/Fehlermeldungen wie Ping (Echo Request/Reply), Traceroute, Destination Unreachable und Source Quench."
      },
      {
        "heading": "Anwendungsprotokolle: DNS, FTP, E-Mail (SMTP/MIME/POP3/IMAP) & HTTP",
        "body": "DNS (RFC 1034/1035, TCP/UDP, Schicht 7) löst Hostnamen/FQDNs baumartig über Top-Level-Domains (TLD, z.B. .de bei DENIC) meist rekursiv in IP-Adressen auf. FTP (RFC 959) nutzt TCP Port 21 (Steuerung) und eine zweite Verbindung Port 20 (Daten). SMTP (RFC 821/2821, TCP Port 25) versendet E-Mails interaktiv (HELO, MAIL FROM, RCPT TO, DATA, Antworten 220/250/354) — klassisch nur 7-Bit-ASCII! MIME (RFC 2045–2049) ergänzt Content-Typen sowie Kodierungen wie quoted-printable (z.B. ü = =FC) und Base64 (3×8 Bit -> 4×6 Bit für Binäranhänge). Zum Abruf dienen POP3 (RFC 1939, TCP Port 110 — abholen/löschen) und IMAP (RFC 3501, TCP Port 143 — zentral auf Server verwalten). HTTP (TCP Port 80) lädt Webseiten/HTML über URLs (z.B. GET welcome.html)."
      }
    ],
    "examTraps": [
      "Probeklausur-Klassiker: Wenn ein Router ein Paket weiterleitet, werden MAC-Adresse ersetzt und TTL vermindert — die IP-Adresse (ohne NAT) und der TCP-Port bleiben unverändert!",
      "Subnetz 10.0.0.0/24: 10.0.0.0 ist die reservierte Netzadresse (kein Host), 10.0.0.1 bis 10.0.0.254 sind gültige Host-IPs, 10.1.1.1 liegt außerhalb!",
      "Base64 wandelt 3×8 Bit (= 24 Bit) in 4×6 Bit (= 4 ASCII-Zeichen aus 64er-Alphabet) um -> +33 % Datengröße!"
    ],
    "podcastScript": "Willkommen zum Audio-Briefing für VL 14: Computernetze auf Layer 3 bis 7 — IP, Routing, ARP, TCP, UDP und Internet-Protokolle. Beginnen wir mit Layer 3: IPv4 nach RFC 791 nutzt 32-Bit-Adressen in Dotted Decimal Notation. Mit der Netzmaske liefert bitweises AND die Netzadresse und AND-NOT den Host-Teil. Alle Hostbits 0 und alle 1 sind reserviert, weshalb ein Slash-27-Subnetz genau 2 hoch 5 minus 2 gleich 30 Hosts fasst. Private Netze nach RFC 1918 sind 10.0.0.0 Slash 8 und 192.168.0.0 Slash 16. Bei der IP-Fragmentierung teilt man Nutzdaten passend zur MTU, setzt MF auf 1 bei weiteren Fragmenten und gibt den Fragment Offset in 8-Byte-Schritten an. Router besitzen pro Schnittstelle eine eigene IP- und MAC-Adresse; beim Weiterleiten ersetzen sie die MAC-Adresse und verringern die TTL, lassen aber Ziel-IP und TCP-Port unverändert. ARP ermittelt per Broadcast die MAC-Adresse zu einer IP und pflegt den ARP-Cache. Weiter zu Layer 4: DHCP konfiguriert Clients automatisch in 4 Schritten — Discovery, Offer, Request, Acknowledge. TCP nach RFC 793 ist verbindungsorientiert mit 3-Wege-Handshake SYN, SYN-ACK, ACK, 16-Bit-Ports bis 65535, 4-Tupel-Socket, Retransmission und Sliding-Window-Flusskontrolle. NAT bindet private Netze über eine öffentliche IP an. UDP nach RFC 768 ist schlank und verbindungslos ohne Bestätigung; ICMP liefert Ping und Traceroute. Auf der Anwendungsschicht schließlich: DNS übersetzt Namen in IPs, FTP trennt Port 21 und 20, SMTP sendet Mails auf Port 25 in 7-Bit-ASCII, MIME ergänzt Umlaute und Base64 mit 3 mal 8 Bit auf 4 mal 6 Bit, POP3 holt Mails auf Port 110 ab, IMAP verwaltet sie zentral auf Port 143, und HTTP lädt HTML auf Port 80."
  }
];
