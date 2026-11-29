/* Verified 66 Flashcards for Grundlagen der Mathematik */
const MATHE_FLASHCARDS = [
  {
    "id": "fc-mathe-001",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Was ist eine Aussage in der Aussagenlogik?",
    "back": "Ein Satz, dem eindeutig genau ein Wahrheitswert (wahr = 1 oder falsch = 0) zugeordnet werden kann.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-002",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Wann ist die Konjunktion A ∧ B wahr?",
    "back": "Nur wenn sowohl A als auch B wahr sind.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-003",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Wann ist die Disjunktion A ∨ B falsch?",
    "back": "Nur wenn sowohl A als auch B falsch sind.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-004",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Wann ist die Implikation A -> B falsch?",
    "back": "Nur wenn A wahr (1) und B falsch (0) ist!",
    "isCustom": false
  },
  {
    "id": "fc-mathe-005",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Mittel",
    "front": "Wozu ist die Implikation A -> B logisch äquivalent?",
    "back": "Zu ¬A ∨ B sowie zur Kontraposition ¬B -> ¬A.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-006",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Wann ist die Äquivalenz A <-> B wahr?",
    "back": "Wenn A und B denselben Wahrheitswert haben (beide wahr oder beide falsch).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-007",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Mittel",
    "front": "Wie lauten die beiden Regeln von De Morgan?",
    "back": "¬(A ∧ B) ≡ ¬A ∨ ¬B und ¬(A ∨ B) ≡ ¬A ∧ ¬B.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-008",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Was ist eine Tautologie bzw. eine Kontradiktion?",
    "back": "Tautologie: unter jeder Belegung wahr (z.B. A ∨ ¬A). Kontradiktion: immer falsch (z.B. A ∧ ¬A).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-009",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Was bedeuten die Quantoren ∀ und ∃?",
    "back": "∀ = Allquantor („für alle“); ∃ = Existenzquantor („es gibt mindestens ein“).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-010",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Mittel",
    "front": "Wie negiert man ∀x P(x) und ∃x P(x)?",
    "back": "¬(∀x P(x)) ≡ ∃x ¬P(x); ¬(∃x P(x)) ≡ ∀x ¬P(x).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-011",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen {} und {0}?",
    "back": "{} ist die leere Menge (0 Elemente); {0} enthält 1 Element (die Zahl 0).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-012",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Leicht",
    "front": "Wie sind A ∩ B, A ∪ B und A \\ B definiert?",
    "back": "Schnitt (in beiden), Vereinigung (in mind. einer), Differenz (in A, aber nicht in B).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-013",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Mittel",
    "front": "Wie viele Elemente hat die Potenzmenge P(M) einer endlichen Menge M?",
    "back": "|P(M)| = 2^|M| (alle Teilmengen von M inkl. ∅ und M).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-014",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Mittel",
    "front": "Wie viele Elemente hat das kartesische Produkt M × N?",
    "back": "|M × N| = |M| · |N| (Menge aller geordneten Paare (m, n)).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-015",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Mittel",
    "front": "Welche 3 Eigenschaften definiert eine Äquivalenzrelation?",
    "back": "Reflexiv (aRa), symmetrisch (aRb => bRa) und transitiv (aRb ∧ bRc => aRc).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-016",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Logik & Mengenlehre",
    "difficulty": "Mittel",
    "front": "Was unterscheidet eine Halbordnung von einer Äquivalenzrelation?",
    "back": "Statt Symmetrie gilt Antisymmetrie (aRb ∧ bRa => a = b).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-017",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Leicht",
    "front": "Welche Zahlenmengen bezeichnen ℕ, ℤ, ℚ, ℝ und ℂ?",
    "back": "Natürliche, Ganze, Rationale, Reelle und Komplexe Zahlen.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-018",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Leicht",
    "front": "Wie funktioniert der Euklidische Algorithmus für ggT(a, b)?",
    "back": "Wiederholt ggT(a, b) = ggT(b, a mod b), bis b == 0 -> Ergebnis ist a.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-019",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Leicht",
    "front": "Wie hängen ggT(a, b) und kgV(a, b) zusammen?",
    "back": "kgV(a, b) = |a · b| / ggT(a, b).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-020",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Mittel",
    "front": "Wann gilt a ≡ b (mod m)?",
    "back": "Genau dann, wenn m die Differenz (a - b) ohne Rest teilt (gleicher Rest bei Division durch m).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-021",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Mittel",
    "front": "Wann ist eine Zahl p > 1 eine Primzahl?",
    "back": "Wenn sie genau zwei positive Teiler hat: 1 und sich selbst (1 ist KEINE Primzahl!).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-022",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Mittel",
    "front": "Welche 4 Axiome gelten für eine Gruppe (G, *)?",
    "back": "Abgeschlossenheit, Assoziativität, neutrales Element e, inverses Element zu jedem g ∈ G.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-023",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Mittel",
    "front": "Was unterscheidet eine abelsche Gruppe von einer allgemeinen Gruppe?",
    "back": "Zusätzlich gilt das Kommutativgesetz (a * b = b * a).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-024",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen injektiv, surjektiv und bijektiv?",
    "back": "Injektiv: höchstens 1 Urbild pro Zielwert. Surjektiv: jedes Element der Zielmenge wird getroffen. Bijektiv: beides (umkehrbar).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-025",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Mittel",
    "front": "Wie wandelt man eine periodische Dezimalzahl wie 0,121212... in einen Bruch um?",
    "back": "x = 0,1212... -> 100x = 12,1212... -> 99x = 12 -> x = 12/99 = 4/33.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-026",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Schwer",
    "front": "Was besagt der Chinesische Restsatz?",
    "back": "Ein System simultaner Kongruenzen x ≡ a_i (mod m_i) mit paarweise teilerfremden m_i hat eine eindeutige Lösung modulo M = Π m_i.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-027",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Leicht",
    "front": "Was ist eine Prüfziffer (z.B. ISBN/IBAN)?",
    "back": "Eine mittels Modulo-Rechnung bestimmte Ziffer zur Erkennung von Tippfehlern und Zahlendrehern.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-028",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Zahlen, Algebra & Funktionen",
    "difficulty": "Mittel",
    "front": "Was ist das multiplikative Inverse von 3 modulo 7?",
    "back": "5, denn 3 · 5 = 15 ≡ 1 (mod 7).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-029",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Leicht",
    "front": "Wie berechnet man das Skalarprodukt u · v zweier Vektoren?",
    "back": "Komponentenweise multiplizieren und aufsummieren: u_1 v_1 + u_2 v_2 + ... + u_n v_n.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-030",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Leicht",
    "front": "Wann sind zwei Vektoren u, v ≠ 0 orthogonal?",
    "back": "Genau dann, wenn ihr Skalarprodukt u · v = 0 ist.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-031",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Leicht",
    "front": "Wie berechnet man die euklidische Norm (Länge) ||v|| eines Vektors?",
    "back": "sqrt(v_1^2 + v_2^2 + ... + v_n^2).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-032",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Mittel",
    "front": "Wie normiert man einen Vektor v ≠ 0 auf die Länge 1 (Einheitsvektor)?",
    "back": "v_0 = v / ||v||.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-033",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Mittel",
    "front": "Wann ist das Matrixprodukt A · B definiert und welche Größe hat das Ergebnis?",
    "back": "Wenn Spaltenzahl(A) == Zeilenzahl(B): (m×n) · (n×k) = (m×k).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-034",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Leicht",
    "front": "Ist die Matrixmultiplikation kommutativ (gilt A·B = B·A)?",
    "back": "Im Allgemeinen NEIN!",
    "isCustom": false
  },
  {
    "id": "fc-mathe-035",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Leicht",
    "front": "Wie lautet die 2×2-Determinante von [[a, b], [c, d]]?",
    "back": "a·d - b·c.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-036",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Mittel",
    "front": "Wann ist eine quadratische Matrix A invertierbar (regulär)?",
    "back": "Genau dann, wenn det(A) ≠ 0 ist.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-037",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Mittel",
    "front": "Was ist die Einheitsmatrix E (bzw. I)?",
    "back": "Quadratische Matrix mit Einsen auf der Hauptdiagonale und Nullen sonst (A · E = E · A = A).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-038",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Mittel",
    "front": "Was bedeutet Transponieren A^T einer Matrix?",
    "back": "Zeilen und Spalten vertauschen: (A^T)_{ij} = A_{ji}.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-039",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Mittel",
    "front": "Wann sind Vektoren linear unabhängig?",
    "back": "Wenn die Gleichung c_1 v_1 + ... + c_k v_k = 0 nur die triviale Lösung c_1 = ... = c_k = 0 hat.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-040",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Lineare Algebra (Vektoren & Matrizen)",
    "difficulty": "Mittel",
    "front": "Wie löst man lineare Gleichungssysteme Ax = b systematisch?",
    "back": "Mit dem Gauß-Eliminationsverfahren (Zeilenstufenform durch elementare Zeilenumformungen).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-041",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Leicht",
    "front": "Wie lautet die Potenzregel beim Ableiten von x^n?",
    "back": "(x^n)' = n · x^(n-1).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-042",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Leicht",
    "front": "Wie lautet die Produktregel (u · v)'?",
    "back": "u' · v + u · v'.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-043",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Wie lautet die Quotientenregel (u / v)'?",
    "back": "(u' · v - u · v') / v^2.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-044",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Wie lautet die Kettenregel für f(g(x))?",
    "back": "f'(g(x)) · g'(x) („äußere mal innere Ableitung“).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-045",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Leicht",
    "front": "Was ist die Ableitung von e^x und ln(x)?",
    "back": "(e^x)' = e^x; (ln x)' = 1 / x.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-046",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Leicht",
    "front": "Was ist die Ableitung von sin(x) und cos(x)?",
    "back": "(sin x)' = cos(x); (cos x)' = -sin(x).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-047",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Wie lautet die Gleichung der Tangente an f(x) an der Stelle x_0?",
    "back": "t(x) = f'(x_0) · (x - x_0) + f(x_0).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-048",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Welche Bedingungen gelten für ein lokales Minimum/Maximum in x_0?",
    "back": "Notwendig: f'(x_0) = 0. Hinreichend: f''(x_0) > 0 (Minimum), f''(x_0) < 0 (Maximum).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-049",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Leicht",
    "front": "Wie lautet der Hauptsatz der Differential- und Integralrechnung?",
    "back": "∫_a^b f(x) dx = F(b) - F(a), wobei F'(x) = f(x).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-050",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Leicht",
    "front": "Was ist die Stammfunktion von x^n (n ≠ -1) und von 1/x?",
    "back": "x^(n+1)/(n+1) + C bzw. ln|x| + C.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-051",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Wie bestimmt man lim_{n->∞} eines Bruchs zweier Polynome gleichen Grades?",
    "back": "Verhältnis der Leitkoeffizienten (z.B. (3n^3 + ...)/(7n^3 + ...) -> 3/7).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-052",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Was gilt für lim_{n->∞} (n^k / e^n) für jedes feste k?",
    "back": "Immer 0 — e^n wächst schneller als jedes Polynom!",
    "isCustom": false
  },
  {
    "id": "fc-mathe-053",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Wann konvergiert die geometrische Reihe Σ_{k=0}^∞ q^k und gegen welchen Wert?",
    "back": "Für |q| < 1 konvergiert sie gegen 1 / (1 - q).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-054",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Analysis, Folgen & Reihen",
    "difficulty": "Mittel",
    "front": "Konvergiert die harmonische Reihe Σ_{n=1}^∞ (1/n)?",
    "back": "Nein — sie divergiert (wächst über alle Grenzen), obwohl 1/n -> 0!",
    "isCustom": false
  },
  {
    "id": "fc-mathe-055",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Leicht",
    "front": "Wie viele Möglichkeiten gibt es bei k Ziehungen aus n Objekten MIT Zurücklegen & MIT Reihenfolge?",
    "back": "n^k (z.B. 4-stellige PIN: 10^4 = 10.000).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-056",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Leicht",
    "front": "Wie viele Möglichkeiten gibt es für Permutationen von n verschiedenen Objekten?",
    "back": "n! = 1 · 2 · ... · n.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-057",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Mittel",
    "front": "Wie lautet die Formel für Variation ohne Zurücklegen (mit Reihenfolge)?",
    "back": "n! / (n - k)!.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-058",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Mittel",
    "front": "Wie lautet die Formel für Kombination ohne Zurücklegen & ohne Reihenfolge?",
    "back": "Binomialkoeffizient (n über k) = n! / (k! · (n - k)!).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-059",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Leicht",
    "front": "Wofür gilt die Produktregel in der Kombinatorik?",
    "back": "Wenn unabhängige Schritte nacheinander gewählt werden (z.B. 5 Wege × 3 Wege = 15 Routen).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-060",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Mittel",
    "front": "Wie lautet die Standard-Reihenfolge der O-Notation (schnell nach langsam)?",
    "back": "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-061",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Leicht",
    "front": "Warum lässt man bei der O-Notation konstante Faktoren (wie 5n -> O(n)) weg?",
    "back": "O-Notation beschreibt das asymptotische Wachstumsverhalten für große n.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-062",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Leicht",
    "front": "Was ist ein Graph G = (V, E)?",
    "back": "Eine Knotenmenge V (Vertices) und eine Kantenmenge E (Edges).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-063",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Mittel",
    "front": "Was ist ein Baum in der Graphentheorie?",
    "back": "Ein zusammenhängender, kreisfreier Graph (mit n Knoten und genau n - 1 Kanten).",
    "isCustom": false
  },
  {
    "id": "fc-mathe-064",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Mittel",
    "front": "Was ist eine Adjazenzmatrix A eines Graphen?",
    "back": "n×n-Matrix mit A_{ij} = 1, wenn eine Kante von i nach j existiert, sonst 0.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-065",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Schwer",
    "front": "Was gibt der Eintrag (A^k)_{ij} der k-ten Potenz der Adjazenzmatrix an?",
    "back": "Die genaue Anzahl der Wege (Pfade) der Länge k von Knoten i nach Knoten j.",
    "isCustom": false
  },
  {
    "id": "fc-mathe-066",
    "subjectId": "mathe",
    "subjectName": "Grundlagen der Mathematik",
    "topic": "Kombinatorik, O-Notation & Graphen",
    "difficulty": "Leicht",
    "front": "Wozu dient der Dijkstra-Algorithmus?",
    "back": "Findet kürzeste Wege von einem Startknoten in Graphen mit nicht-negativen Kantengewichten.",
    "isCustom": false
  }
];
