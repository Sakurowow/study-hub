/* =========================================================================
   SUBJECTS/MATHE/FLASHCARDS.JS — 200 KARTEIKARTEN (GRUNDLAGEN DER MATHEMATIK)
   Alle 12 Vorlesungen Prof. Dr. Frank Zimmer + Exkurs Analysis & Lin. Algebra
   ========================================================================= */
const MATHE_FLASHCARDS = [
  /* ===================== 1. LOGIK & SCHALTALGEBRA (001–025) ===================== */
  {
    id: 'fc-mathe-001', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Was ist eine Aussage (engl. proposition) in der Aussagenlogik?',
    back: 'Ein sprachliches Konstrukt, über das eindeutig entschieden werden kann, ob es wahr (1) oder falsch (0) ist — niemals beides gleichzeitig.',
    isCustom: false
  },
  {
    id: 'fc-mathe-002', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Warum ist „x > 5“ (ohne Belegung) keine Aussage, sondern eine Aussageform?',
    back: 'Weil der Ausdruck eine freie Variable x enthält und erst durch Einsetzen eines Wertes (z.B. x = 3 -> falsch) oder durch einen Quantor einen eindeutigen Wahrheitswert erhält.',
    isCustom: false
  },
  {
    id: 'fc-mathe-003', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Wie lautet die korrekte Verneinung von „Das Glas ist voll“ (VL 1)?',
    back: '„Das Glas ist nicht voll“ (bzw. „Es trifft nicht zu, dass das Glas voll ist“). NICHT „Das Glas ist leer“, da das Glas auch halb voll sein könnte!',
    isCustom: false
  },
  {
    id: 'fc-mathe-004', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Wann ist die Konjunktion (a ∧ b), die Disjunktion (a ∨ b) und das XOR (a ⊕ b) wahr?',
    back: 'a ∧ b: nur bei (1,1). a ∨ b: wenn mind. eine Aussage wahr ist. a ⊕ b (XOR): wenn genau eine von beiden wahr ist (nicht beide gleichzeitig).',
    isCustom: false
  },
  {
    id: 'fc-mathe-005', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Wann ist die Subjunktion a -> b („Wenn a, dann b“) falsch?',
    back: 'Ausschließlich dann, wenn a wahr (1) und b falsch (0) ist! Aus einer falschen Voraussetzung folgt logisch alles (ex falso quodlibet).',
    isCustom: false
  },
  {
    id: 'fc-mathe-006', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wozu ist die Subjunktion a -> b logisch äquivalent (Disjunktion & Kontraposition)?',
    back: 'Zu ¬a ∨ b sowie zur Kontraposition ¬b -> ¬a. Dagegen ist die Umkehrung b -> a NICHT äquivalent!',
    isCustom: false
  },
  {
    id: 'fc-mathe-007', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wie lautet die Negation einer Subjunktion ¬(a -> b) (Übung 1, Aufgabe 9)?',
    back: '¬(a -> b) ≡ a ∧ ¬b (denn a -> b ist genau dann falsch, wenn a wahr und b falsch ist).',
    isCustom: false
  },
  {
    id: 'fc-mathe-008', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Was bedeutet bei einer Implikation a => b „hinreichend“ und „notwendig“?',
    back: 'a ist hinreichend für b („a reicht aus, um b zu garantieren“), und b ist notwendig für a („ohne b kann a nicht gelten“).',
    isCustom: false
  },
  {
    id: 'fc-mathe-009', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Wann ist die Bijunktion a <-> b („genau dann, wenn“) wahr?',
    back: 'Wenn a und b denselben Wahrheitswert haben (beide 1 oder beide 0). Es gilt (a <-> b) ≡ (a -> b) ∧ (b -> a).',
    isCustom: false
  },
  {
    id: 'fc-mathe-010', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Welche Vorrangregeln (Bindungsprioritäten) gelten in der Aussagenlogik (VL 2)?',
    back: 'Höchste Priorität hat die Negation (¬), danach binden ∧ und ∨ stärker als -> und <->. Klammern legen explizite Prioritäten fest.',
    isCustom: false
  },
  {
    id: 'fc-mathe-011', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wie lauten die beiden Regeln von De Morgan in Aussagenlogik und Schaltalgebra?',
    back: '¬(a ∧ b) ≡ ¬a ∨ ¬b  und  ¬(a ∨ b) ≡ ¬a ∧ ¬b. In Schaltalgebra: ¬(a·b) = ā + b̄  und  ¬(a + b) = ā · b̄.',
    isCustom: false
  },
  {
    id: 'fc-mathe-012', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Was ist eine Tautologie und was eine Kontradiktion?',
    back: 'Tautologie: eine Formel, die unter jeder möglichen Belegung wahr ist (z.B. a -> (b ∨ ¬b)). Kontradiktion: unter jeder Belegung falsch (z.B. a ∧ ¬a).',
    isCustom: false
  },
  {
    id: 'fc-mathe-013', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wie negiert man All- und Existenzquantoren (∀x: a(x) und ∃x: a(x))?',
    back: '¬(∀x: a(x)) ≡ ∃x: ¬a(x)  und  ¬(∃x: a(x)) ≡ ∀x: ¬a(x). Bei der Negation kippt jeder Quantor und die Negation wandert nach innen.',
    isCustom: false
  },
  {
    id: 'fc-mathe-014', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wie lautet die Verneinung von „In der Toskana scheint an jedem Tag die Sonne“ (Üb 1)?',
    back: '„Es gibt (mindestens) einen Tag, an dem in der Toskana nicht die Sonne scheint“ (bzw. „nicht an jedem Tag“ — NICHT „an keinem Tag“!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-015', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Wie lautet die Negation der Aussageform a(x): x > 5?',
    back: '¬a(x): x ≤ 5. Allgemein drehen sich > zu ≤, < zu ≥, = zu ≠.',
    isCustom: false
  },
  {
    id: 'fc-mathe-016', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Warum eignet sich XOR (⊕) zur symmetrischen Verschlüsselung (Üb 1, Aufgabe 15)?',
    back: 'Weil (a ⊕ b) ⊕ b = a gilt! Man verschlüsselt Klartext a mit Schlüssel b per XOR und entschlüsselt mit demselben Schlüssel b erneut per XOR.',
    isCustom: false
  },
  {
    id: 'fc-mathe-017', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Leicht',
    front: 'Welche Symbole verwendet die Schaltalgebra für UND, ODER und NICHT — und was ergibt 1 + 1?',
    back: 'UND = · (Multiplikation), ODER = + (Addition, Punkt-vor-Strich!), NICHT = Überstrich (ā). In der Schaltalgebra gilt 1 + 1 = 1!',
    isCustom: false
  },
  {
    id: 'fc-mathe-018', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Nenne die 4 Absorptionsgesetze der Schaltalgebra (VL 3)!',
    back: '1) a·(a + b) = a;  2) a + (a·b) = a;  3) a + ā·b = a + b;  4) a·(ā + b) = a·b.',
    isCustom: false
  },
  {
    id: 'fc-mathe-019', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wie viele verschiedene n-stellige Logikfunktionen h: {0,1}^n -> {0,1} gibt es (und speziell für n = 2)?',
    back: 'Es gibt 2^(2^n) Logikfunktionen. Für n = 2 binäre Variablen sind es 2^4 = 16 Funktionen (h0 bis h15, u.a. NOR, NAND, AND, OR, XOR, Subjunktion).',
    isCustom: false
  },
  {
    id: 'fc-mathe-020', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Was sind die 4 Minterme (Vollkonjunktionen) für zwei Variablen a und b?',
    back: 'm0 = ā·b̄ (für 0,0), m1 = ā·b (für 0,1), m2 = a·b̄ (für 1,0), m3 = a·b (für 1,1). Jeder Minterm ist genau in einer Tabellenzeile 1.',
    isCustom: false
  },
  {
    id: 'fc-mathe-021', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Was sind die 4 Maxterme (Volldisjunktionen) für zwei Variablen a und b?',
    back: 'M0 = a + b (0 bei 0,0), M1 = a + b̄ (0 bei 0,1), M2 = ā + b (0 bei 1,0), M3 = ā + b̄ (0 bei 1,1). Jeder Maxterm ist in genau einer Zeile 0.',
    isCustom: false
  },
  {
    id: 'fc-mathe-022', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wie bildet man die Disjunktive Normalform (DNF) aus einer Wahrheitstabelle?',
    back: 'Als Summe (ODER) aller Minterme derjenigen Zeilen, in denen die Funktion den Wert 1 annimmt: h(a,b) = Σ h(i,j) · m_k(a,b).',
    isCustom: false
  },
  {
    id: 'fc-mathe-023', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Schwer',
    front: 'Wie bildet man die Konjunktive Normalform (KNF) aus einer Wahrheitstabelle?',
    back: 'Als Produkt (UND) aller Maxterme derjenigen Zeilen, in denen die Funktion den Wert 0 annimmt: h(a,b) = Π (h(i,j) + M_k(a,b)).',
    isCustom: false
  },
  {
    id: 'fc-mathe-024', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Mittel',
    front: 'Wie lauten Summe h_sum(a,b) und Übertrag f_over(a,b) eines Halbaddierers (VL 3)?',
    back: 'h_sum(a, b) = ā·b + a·b̄ = a ⊕ b (XOR)  und  f_over(a, b) = a · b (AND).',
    isCustom: false
  },
  {
    id: 'fc-mathe-025', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Logik & Schaltalgebra', difficulty: 'Schwer',
    front: 'Wie lautet die vereinfachte Schaltfunktion für die Java if-else-Anweisung if(x, a, b) (Üb 1)?',
    back: 'if(x, a, b) = x·a + x̄·b (wenn Bedingung x = 1 gilt a, sonst bei x = 0 gilt b).',
    isCustom: false
  },

  /* ===================== 2. MENGEN, RELATIONEN & FUNKTIONEN (026–050) ===================== */
  {
    id: 'fc-mathe-026', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Wie definiert Georg Cantor eine Menge (VL 2)?',
    back: '„Eine Menge ist eine Zusammenfassung von bestimmten und wohlunterschiedenen Objekten unserer Anschauung oder unseres Denkens zu einem Ganzen.“',
    isCustom: false
  },
  {
    id: 'fc-mathe-027', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Was ist der Unterschied zwischen {} (∅) und {0}?',
    back: '{} ist die leere Menge mit 0 Elementen (|∅| = 0). {0} ist eine einelementige Menge, die die Zahl 0 enthält (|{0}| = 1). Daher gilt {} ≠ {0}!',
    isCustom: false
  },
  {
    id: 'fc-mathe-028', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Was unterscheidet Teilmenge (A ⊆ M) von echter Teilmenge (A ⊂ M)?',
    back: 'Bei A ⊆ M ist jedes Element aus A auch in M (A = M erlaubt). Bei A ⊂ M gibt es zusätzlich mindestens ein Element in M, das nicht in A liegt.',
    isCustom: false
  },
  {
    id: 'fc-mathe-029', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Was ist die Potenzmenge P(M) und wie groß ist ihre Mächtigkeit |P(M)|?',
    back: 'Die Menge aller Teilmengen von M (inklusive ∅ und M selbst). Für endliches M gilt stets |P(M)| = 2^|M|.',
    isCustom: false
  },
  {
    id: 'fc-mathe-030', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Wie sind Schnitt M ∩ N, Vereinigung M ∪ N, Differenz M \\ N und Komplement N̄ definiert?',
    back: 'M ∩ N = {x | x∈M ∧ x∈N}; M ∪ N = {x | x∈M ∨ x∈N}; M \\ N = {x | x∈M ∧ x∉N}; Komplement N̄^M = M \\ N für N ⊂ M.',
    isCustom: false
  },
  {
    id: 'fc-mathe-031', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Wie lauten die De-Morgan-Regeln für Mengen?',
    back: '¬(M ∩ N) = M̄ ∪ N̄  und  ¬(M ∪ N) = M̄ ∩ N̄.',
    isCustom: false
  },
  {
    id: 'fc-mathe-032', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Was ist der Unterschied zwischen einer Menge {a, b} und einem Tupel (a, b)?',
    back: 'In einer Menge ist die Reihenfolge egal ({a, b} = {b, a}) und Doppelungen zählen nicht. Bei einem Tupel (geordnetes Paar) ist die Reihenfolge entscheidend: (a, b) ≠ (b, a) und (a, b, a) ≠ (a, b).',
    isCustom: false
  },
  {
    id: 'fc-mathe-033', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Wie ist das kartesische Produkt M × N definiert, und gilt M × N = N × M?',
    back: 'M × N = {(m, n) | m ∈ M ∧ n ∈ N} mit |M × N| = |M| · |N|. Es ist im Allgemeinen NICHT kommutativ (für M ≠ N gilt M × N ≠ N × M).',
    isCustom: false
  },
  {
    id: 'fc-mathe-034', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Welche der Zahlenmengen ℕ, ℤ, ℚ, ℝ und ℝ \\ ℚ sind abzählbar (Übung 1)?',
    back: 'ℕ, ℤ und ℚ sind abzählbar unendlich. ℝ und die irrationalen Zahlen ℝ \\ ℚ (sowie jedes reelle Intervall [e, π]) sind überabzählbar!',
    isCustom: false
  },
  {
    id: 'fc-mathe-035', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Wie ist eine binäre bzw. n-stellige Relation mathematisch definiert (VL 7)?',
    back: 'Binäre Relation: Teilmenge R ⊆ M × N. n-stellige Relation: Teilmenge R ⊆ M1 × M2 × ... × Mn (mathematische Grundlage von Datenbanktabellen).',
    isCustom: false
  },
  {
    id: 'fc-mathe-036', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Wie sind Umkehrrelation R^{-1} und Verkettung R1 ∘ R2 definiert (VL 7)?',
    back: 'R^{-1} = {(n, m) | (m, n) ∈ R}. R1 ∘ R2 = {(m1, m3) | ∃m2 ∈ M2 mit (m1, m2) ∈ R1 ∧ (m2, m3) ∈ R2}.',
    isCustom: false
  },
  {
    id: 'fc-mathe-037', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Definiere Reflexivität, Symmetrie und Transitivität einer Relation R auf M!',
    back: 'Reflexiv: ∀m: (m,m)∈R. Symmetrisch: (m,n)∈R => (n,m)∈R. Transitiv: (m,n)∈R ∧ (n,l)∈R => (m,l)∈R.',
    isCustom: false
  },
  {
    id: 'fc-mathe-038', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Was ist der Unterschied zwischen antisymmetrisch und asymmetrisch?',
    back: 'Antisymmetrisch: (m,n)∈R ∧ (n,m)∈R => m = n (Schleifen (m,m) erlaubt, z.B. ≤). Asymmetrisch: (m,n)∈R => (n,m)∉R (Schleifen verboten, z.B. <).',
    isCustom: false
  },
  {
    id: 'fc-mathe-039', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Welche 3 Eigenschaften definieren eine Äquivalenzrelation, und was ist eine Äquivalenzklasse?',
    back: 'Reflexiv, symmetrisch und transitiv. Die Äquivalenzklasse [m0] = {m ∈ M | (m, m0) ∈ R} fasst alle zu m0 äquivalenten Elemente zusammen (disjunkte Partition von M).',
    isCustom: false
  },
  {
    id: 'fc-mathe-040', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Welche 3 Eigenschaften definieren eine Ordnungsrelation (Halbordnung)?',
    back: 'Reflexiv, antisymmetrisch und transitiv (z.B. ≤ oder ≥ auf ℕ, Teilmengenbeziehung ⊆, lexikographische Ordnung auf Strings).',
    isCustom: false
  },
  {
    id: 'fc-mathe-041', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Warum ist „m arbeitet im gleichen Projekt wie n“ keine Äquivalenzrelation (Üb 4)?',
    back: 'Die Transitivität kann verletzt sein (Mitarbeiter können in mehreren Projekten sein: A mit B in P1, B mit C in P2, aber A nicht mit C) — und Mitarbeiter ohne Projekt verletzen die Reflexivität!',
    isCustom: false
  },
  {
    id: 'fc-mathe-042', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Welche Äquivalenzklassen erzeugt |m| = |n| auf ℤ (Übung 4, Aufgabe 3)?',
    back: '[0] = {0} (1 Element) und für jedes k ∈ ℕ die zweielementigen Klassen [k] = {-k, k}, z.B. [1] = {-1, 1}, [2] = {-2, 2}.',
    isCustom: false
  },
  {
    id: 'fc-mathe-043', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Wie entsprechen SELECT, PROJ und Verkettung der relationalen Algebra dem SQL-Standard (VL 8)?',
    back: 'SELECT_Bedingung (Zeilenauswahl) <-> SQL WHERE; PROJ_Spalten (Spaltenauswahl) <-> SQL SELECT spalte1, spalte2; Verkettung R1[Key,Key]R2 <-> SQL INNER JOIN ... ON.',
    isCustom: false
  },
  {
    id: 'fc-mathe-044', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Was ist eine Abbildung (Funktion) f: D -> M?',
    back: 'Eine Vorschrift, die jedem Element x aus dem Definitionsbereich D GENAU EIN Element f(x) aus dem Wertebereich M zuordnet.',
    isCustom: false
  },
  {
    id: 'fc-mathe-045', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Unterscheide Wertebereich M, Bildmenge f(D) und Urbildmenge f^{-1}({y}) (VL 8)!',
    back: 'Wertebereich M: gesamte Zielmenge. Bildmenge f(D) = {f(x) | x ∈ D} ⊆ M: alle tatsächlich getroffenen Werte. Urbildmenge f^{-1}({y}) = {x ∈ D | f(x) = y}.',
    isCustom: false
  },
  {
    id: 'fc-mathe-046', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Wann heißt eine Funktion f: D -> M injektiv, surjektiv bzw. bijektiv?',
    back: 'Injektiv: f(x) = f(x\') => x = x\' (höchstens 1 Pfeil pro Zielwert). Surjektiv: f(D) = M (jedes y ∈ M wird getroffen). Bijektiv: injektiv UND surjektiv (1:1-Abbildung).',
    isCustom: false
  },
  {
    id: 'fc-mathe-047', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Ist f(x) = x^4 auf ℝ -> ℝ≥0 bzw. auf ℕ -> ℕ injektiv, surjektiv oder bijektiv (Üb 4)?',
    back: 'Auf ℝ -> ℝ≥0: surjektiv, aber NICHT injektiv (f(-2)=f(2)=16). Auf ℕ -> ℕ: injektiv, aber NICHT surjektiv (z.B. wird 2 nicht getroffen).',
    isCustom: false
  },
  {
    id: 'fc-mathe-048', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Mittel',
    front: 'Wann existiert eine Umkehrfunktion f^{-1}, und was bedeutet sie graphisch?',
    back: 'Genau dann, wenn f bijektiv ist (z.B. f(x)=√x auf ℝ≥0 -> ℝ≥0 hat f^{-1}(x)=x²). Graphisch entsteht f^{-1} durch Spiegelung an der Winkelhalbierenden y = x.',
    isCustom: false
  },
  {
    id: 'fc-mathe-049', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Warum nennt man f(x) = mx + b streng genommen „affin“ statt „linear“ (VL 8)?',
    back: 'Eine echte lineare Funktion erfüllt f(0) = 0 (also b = 0, Ursprungsgerade). Mit Verschiebung b ≠ 0 spricht man mathematisch korrekt von einer affinen Funktion.',
    isCustom: false
  },
  {
    id: 'fc-mathe-050', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Mengen, Relationen & Funktionen', difficulty: 'Leicht',
    front: 'Wann ist ein Funktionsgraph achsensymmetrisch zur y-Achse bzw. punktsymmetrisch zum Ursprung?',
    back: 'Achsensymmetrisch (gerade Funktion): f(-x) = f(x) für alle x. Punktsymmetrisch (ungerade Funktion): f(-x) = -f(x) für alle x.',
    isCustom: false
  },

  /* ===================== 3. ZAHLEN, SUMMEN & INDUKTION (051–075) ===================== */
  {
    id: 'fc-mathe-051', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Welche Zahlenmengen bezeichnen ℕ, ℕ0, ℤ, ℚ, ℝ und ℂ — und wie stehen sie zueinander?',
    back: 'ℕ={1,2,3,...}, ℕ0=ℕ∪{0}, ℤ (ganze), ℚ (rationale/Brüche), ℝ (reelle), ℂ (komplexe Zahlen). Es gilt ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ.',
    isCustom: false
  },
  {
    id: 'fc-mathe-052', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Was ist der Unterschied zwischen Kardinalzahlen und Ordinalzahlen (VL 4)?',
    back: 'Kardinalzahlen geben die Anzahl von Objekten an (Zählen: eins, zwei, drei); Ordinalzahlen geben die Rangfolge an (Ordnen: erster, zweiter, dritter).',
    isCustom: false
  },
  {
    id: 'fc-mathe-053', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Skizziere Euklids Widerspruchsbeweis dafür, dass √2 irrational ist (VL 4)!',
    back: 'Annahme √2 = p/q vollständig gekürzt => p² = 2q² => p² und p gerade (p = 2p̂) => 4p̂² = 2q² => q² = 2p̂² => q auch gerade. Widerspruch zur gekürzten Darstellung!',
    isCustom: false
  },
  {
    id: 'fc-mathe-054', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Wie sind komplexe Zahlen z ∈ ℂ, Realteil, Imaginärteil und imaginäre Einheit i definiert?',
    back: 'z = x + iy mit x, y ∈ ℝ und i² = -1. x = Re(z) ist der Realteil, y = Im(z) der Imaginärteil (beide sind reelle Zahlen!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-055', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Wie berechnet man Produkt, konjugiert komplexe Zahl z̄, Betrag |z| und Kehrwert 1/z in ℂ?',
    back: '(x1+iy1)(x2+iy2) = (x1x2-y1y2) + i(x1y2+x2y1); z̄ = x - iy; |z| = √(x²+y²); 1/z = (x - iy)/(x² + y²).',
    isCustom: false
  },
  {
    id: 'fc-mathe-056', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Wie lauten die Eulersche Formel und die „schönste Formel der Mathematik“ (VL 4)?',
    back: 'Eulersche Formel: e^{ix} = cos(x) + i·sin(x). Mit x = π entsteht die Eulersche Identität: e^{iπ} + 1 = 0.',
    isCustom: false
  },
  {
    id: 'fc-mathe-057', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Schwer',
    front: 'Welchen reellen Wert hat i^i (Übung 4)?',
    back: 'Da i = cos(π/2) + i·sin(π/2) = e^{iπ/2}, gilt i^i = (e^{iπ/2})^i = e^{i²·π/2} = e^{-π/2} ≈ 0,2079 ∈ ℝ!',
    isCustom: false
  },
  {
    id: 'fc-mathe-058', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Was passiert mit einer Ungleichung a < b, wenn man mit einer negativen Zahl c < 0 multipliziert?',
    back: 'Das Ungleichheitszeichen kehrt sich um: a·c > b·c! Deshalb ist bei Bruchungleichungen (z.B. (2+x)/(1-2x) < 5) zwingend eine Fallunterscheidung für das Vorzeichen des Nenners nötig.',
    isCustom: false
  },
  {
    id: 'fc-mathe-059', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Wie lautet die Basiswechselformel für Logarithmen log_a(x) und die 3 Spezialnamen?',
    back: 'log_a(x) = ln(x) / ln(a) = log10(x) / log10(a). Spezialnamen: Basis 10 = dekadisch (lg/log), Basis e = natürlich (ln), Basis 2 = dual (ld/log2).',
    isCustom: false
  },
  {
    id: 'fc-mathe-060', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Welche 3 Grundrechenregeln gelten für das Summenzeichen Σ (VL 5)?',
    back: '1) Σ(x_i + y_i) = Σ x_i + Σ y_i;  2) Σ(c·x_i) = c · Σ x_i;  3) Doppelsummen mit festen Grenzen sind vertauschbar: Σ_i Σ_j x_{ij} = Σ_j Σ_i x_{ij}.',
    isCustom: false
  },
  {
    id: 'fc-mathe-061', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Wie lautet die Gaußsche Summenformel für Σ_{i=1}^n i (und der Wert für n = 100)?',
    back: 'Σ_{i=1}^n i = n · (n + 1) / 2. Für n = 100 ergibt sich 100 · 101 / 2 = 5050.',
    isCustom: false
  },
  {
    id: 'fc-mathe-062', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Was ergibt die Summe der ersten n ungeraden Zahlen Σ_{i=1}^n (2i - 1)?',
    back: 'Exakt n²! (z.B. 1 + 3 + 5 + 7 = 16 = 4²).',
    isCustom: false
  },
  {
    id: 'fc-mathe-063', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Wie lautet die Summenformel der Kubikzahlen Σ_{i=1}^n i³ (Zusatzblatt VL 5)?',
    back: 'Σ_{i=1}^n i³ = n² · (n + 1)² / 4 = (n(n+1)/2)² (das Quadrat der Gauß-Summe!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-064', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Aus welchen zwei zwingenden Schritten besteht jeder Beweis durch Vollständige Induktion?',
    back: '1) Induktionsverankerung (Anfang): Nachweis der Formel für das kleinste n0 (meist n0 = 1). 2) Induktionsschritt (n ~> n+1): Zeigen, dass die Gültigkeit für n (Induktionsannahme) die Gültigkeit für n+1 impliziert.',
    isCustom: false
  },
  {
    id: 'fc-mathe-065', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Wie beweist man 3 | (n³ + 2n) im Induktionsschritt n ~> n+1 (Induktion Beispiel I)?',
    back: '(n+1)³ + 2(n+1) = (n³ + 3n² + 3n + 1) + (2n + 2) = (n³ + 2n) + 3(n² + n + 1). Beide Summanden sind durch 3 teilbar (erster per IA, zweiter offensichtlich).',
    isCustom: false
  },
  {
    id: 'fc-mathe-066', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Schwer',
    front: 'Wie beweist man 7 | (2^{3n} - 1) im Induktionsschritt n ~> n+1 (Induktion Beispiel I)?',
    back: '2^{3(n+1)} - 1 = 8·2^{3n} - 1 = 8·(2^{3n} - 1) + 7. Nach Induktionsannahme teilt 7 den Term (2^{3n} - 1), und 7 teilt 7 -> Summe durch 7 teilbar!',
    isCustom: false
  },
  {
    id: 'fc-mathe-067', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Warum gilt die Quersummenregel für 3: 3 | a => 3 | q(a) (Induktion Beispiel II)?',
    back: 'Weil 10^i - 1 = 99...9 immer durch 3 (sogar durch 9) teilbar ist! Damit gilt a - q(a) = Σ a_i(10^i - 1), also a ≡ q(a) (mod 3).',
    isCustom: false
  },
  {
    id: 'fc-mathe-068', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Wie wandelt man Vorkomma- und Nachkommastellen einer Dezimalzahl ins Dualsystem um (VL 5)?',
    back: 'Vorkommastellen: wiederholte Division durch 2, Reste von UNTEN nach OBEN lesen. Nachkommastellen: wiederholte Multiplikation mit 2, Überläufe (0/1) von OBEN nach UNTEN lesen!',
    isCustom: false
  },
  {
    id: 'fc-mathe-069', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Warum kann (0,1)_10 im Computer (Dualsystem) nicht exakt gespeichert werden?',
    back: 'Weil (0,1)_10 im Dualsystem unendlich periodisch ist: (0,000110011...)_2 = (0,0 0011-Periode)_2 — die endliche Mantisse muss also runden!',
    isCustom: false
  },
  {
    id: 'fc-mathe-070', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Wie rechnet man schnell zwischen Dual-, Oktal- und Hexadezimalsystem um?',
    back: 'Jede Oktalziffer (Basis 8) entspricht exakt 3 Dualbits; jede Hexadezimalziffer (Basis 16, 0–9, A–F) exakt 4 Dualbits (z.B. EB8_16 = 1110 1011 1000_2).',
    isCustom: false
  },
  {
    id: 'fc-mathe-071', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Leicht',
    front: 'Wie funktionieren UNIX-Dateirechte oktal (z.B. 755_8 oder 644_8, Übung 2)?',
    back: '3 Oktalziffern = 9 Bits für Besitzer / Gruppe / Andere, je r=4, w=2, x=1. 755_8 = 111 101 101_2 (Besitzer rwx, andere r-x); 644_8 = 110 100 100_2 (Besitzer rw-, andere r--).',
    isCustom: false
  },
  {
    id: 'fc-mathe-072', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Wie lautet die normalisierte Gleitkommadarstellung einer Maschinenzahl (Üb 5)?',
    back: 'y = M · b^E mit b^{-1} ≤ |M| < 1 (erste Mantissenstelle m1 ≠ 0, z.B. 3,75 = 0,375 · 10¹ bei Basis 10).',
    isCustom: false
  },
  {
    id: 'fc-mathe-073', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Wie sind absoluter und relativer Rundungsfehler definiert?',
    back: 'Absoluter Fehler: |ỹ - y|. Relativer Fehler: |(ỹ - y) / y| = |(M̃ - M) / M| (oft in Prozent angegeben).',
    isCustom: false
  },
  {
    id: 'fc-mathe-074', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Mittel',
    front: 'Wie ist die Maschinengenauigkeit μ (bzw. ε) definiert und welche Formel gilt (Üb 5)?',
    back: 'μ = (1/2) · b^{1-p} (bei Basis b und p Mantissenstellen). Sie ist die obere Schranke des relativen Rundungsfehlers und kleinste positive Zahl mit 1 + ε ≠ 1 im Rechner.',
    isCustom: false
  },
  {
    id: 'fc-mathe-075', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Zahlen, Summen & Induktion', difficulty: 'Schwer',
    front: 'Warum ergibt (0,001 + 120) - 120 bei 5-stelliger Dezimalmantisse 0 statt 0,001 (Üb 5)?',
    back: 'Bei der Addition werden Exponenten angeglichen (0,12·10³ + 0,000001·10³ -> gerundet auf 5 Stellen zu 0,12000·10³ = 120). Nach -120 bleibt 0: 100 % relativer Fehler durch Auslöschung!',
    isCustom: false
  },

  /* ===================== 4. TEILBARKEIT, MODULO & PRÜFZIFFERN (076–100) ===================== */
  {
    id: 'fc-mathe-076', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Was bedeutet die Notation c | a („c teilt a“, VL 6)?',
    back: 'Für a ∈ ℤ und c ∈ ℕ existiert ein m ∈ ℤ mit a = m · c (Teiler c sind laut VL 6 positiv/natürlich; z.B. 6 | 18 und 6 | -18).',
    isCustom: false
  },
  {
    id: 'fc-mathe-077', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Wann ist eine Zahl p eine Primzahl — und warum ist 1 keine Primzahl?',
    back: 'Eine Primzahl ist eine natürliche Zahl > 1, die nur durch 1 und sich selbst teilbar ist (2, 3, 5, 7, 11, ...). 1 ist ausgeschlossen, damit die Primfaktorzerlegung eindeutig bleibt!',
    isCustom: false
  },
  {
    id: 'fc-mathe-078', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Wann heißen zwei natürliche Zahlen teilerfremd?',
    back: 'Wenn sie außer der 1 keinen gemeinsamen Teiler (keine gemeinsamen Primfaktoren) besitzen, d.h. ggT(a, b) = 1 (z.B. 10 = 2·5 und 21 = 3·7).',
    isCustom: false
  },
  {
    id: 'fc-mathe-079', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Wie funktioniert der Euklidische Algorithmus zur Berechnung von ggT(a, b)?',
    back: 'Wiederholt Division mit Rest bilden wegen ggT(a, b) = ggT(b, a mod b), bis der Rest 0 ist. Der letzte Rest ≠ 0 ist der ggT.',
    isCustom: false
  },
  {
    id: 'fc-mathe-080', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Wie berechnet man das kleinste gemeinsame Vielfache kgV(a, b) aus ggT(a, b)?',
    back: 'kgV(a, b) = |a · b| / ggT(a, b) (z.B. kgV(48, 18) = (48 · 18) / 6 = 144).',
    isCustom: false
  },
  {
    id: 'fc-mathe-081', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Wie sind a div m und a mod m bei der Division mit Rest definiert?',
    back: 'a = p · m + r mit eindeutigem p ∈ ℤ und Rest 0 ≤ r < m. Dann ist p = a div m und r = a mod m.',
    isCustom: false
  },
  {
    id: 'fc-mathe-082', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wann sind zwei ganze Zahlen a und b kongruent modulo m (a ≡ b (mod m))?',
    back: 'Wenn sie bei Division durch m denselben Rest lassen, äquivalent dazu: m teilt (a - b), d.h. a - b = n · m für ein n ∈ ℤ.',
    isCustom: false
  },
  {
    id: 'fc-mathe-083', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Was ergibt -61 (mod 5) (Übung 3 / Übung 6)?',
    back: '4! Denn -61 = (-13)·5 + 4 (der Rest muss immer im Bereich 0 ≤ r < 5 liegen; -61 - 4 = -65 ist durch 5 teilbar).',
    isCustom: false
  },
  {
    id: 'fc-mathe-084', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Welche Rechenregeln gelten für Kongruenzen bei Addition und Multiplikation?',
    back: 'Aus a1 ≡ b1 (mod m) und a2 ≡ b2 (mod m) folgt: a1 + a2 ≡ b1 + b2 (mod m) und a1 · a2 ≡ b1 · b2 (mod m). Man darf vor dem Rechnen reduzieren!',
    isCustom: false
  },
  {
    id: 'fc-mathe-085', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Was ist die Restklassenmenge ℤ/mℤ (bzw. ℤ_m)?',
    back: 'Die Menge der m verschiedenen Restklassen {[0], [1], ..., [m-1]} modulo m (kurz {0, 1, ..., m-1}).',
    isCustom: false
  },
  {
    id: 'fc-mathe-086', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wie ist die prime Restklassenmenge ℤ*/mℤ definiert — und wie lautet ℤ*/10ℤ?',
    back: 'ℤ*/mℤ = {b ∈ ℤ/mℤ | ggT(b, m) = 1}. Für m = 10 gilt ℤ*/10ℤ = {1, 3, 7, 9} (4 Elemente).',
    isCustom: false
  },
  {
    id: 'fc-mathe-087', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wie lautet ℤ*/pℤ und die Eulersche φ-Funktion φ(p), wenn p eine Primzahl ist?',
    back: 'ℤ*/pℤ = ℤ/pℤ \\ {0} = {1, 2, ..., p-1}, also φ(p) = |ℤ*/pℤ| = p - 1.',
    isCustom: false
  },
  {
    id: 'fc-mathe-088', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Was gibt die Eulersche φ-Funktion φ(m) an (Beispiele φ(4), φ(6), φ(11))?',
    back: 'φ(m) = |ℤ*/mℤ| ist die Anzahl der zu m teilerfremden Zahlen in {1, ..., m}. φ(4)=2 ({1,3}), φ(6)=2 ({1,5}), φ(11)=10.',
    isCustom: false
  },
  {
    id: 'fc-mathe-089', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Schwer',
    front: 'Wie lautet der Satz von Euler (Grundlage von RSA, Übung 3 Aufgabe 10)?',
    back: 'Für teilerfremde Zahlen n und m (ggT(n, m) = 1) gilt: n^{φ(m)} mod m = 1 (also n^{φ(m)} ≡ 1 (mod m)).',
    isCustom: false
  },
  {
    id: 'fc-mathe-090', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Schwer',
    front: 'Wie leitet man aus dem Satz von Euler den kleinen Satz von Fermat her?',
    back: 'Für eine Primzahl p ist φ(p) = p - 1, also n^{p-1} ≡ 1 (mod p). Multiplikation mit n liefert n^p ≡ n (mod p) bzw. (n^p - n) mod p = 0!',
    isCustom: false
  },
  {
    id: 'fc-mathe-091', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Leicht',
    front: 'Wozu dienen Hashfunktionen wie h(n) = (Σ c_i) mod 9 (VL 6 / Üb 3)?',
    back: 'Sie bilden beliebig lange Daten (z.B. Namen/Strings) deterministisch auf einen festen, kleinen Wertebereich (hier 0..8) ab — z.B. für schnelle Suche in Hashtabellen oder Prüfsummen.',
    isCustom: false
  },
  {
    id: 'fc-mathe-092', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wie lautet die Prüfziffernbedingung der 10-stelligen ISBN (VL 6)?',
    back: '10A + 9B + 8C + 7D + 6E + 5F + 4G + 3H + 2I + y ≡ 0 (mod 11). Für y = 10 wird das Zeichen X verwendet.',
    isCustom: false
  },
  {
    id: 'fc-mathe-093', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wie lautet die Prüfziffernbedingung der 13-stelligen EAN (Übung 3)?',
    back: 'A + 3B + C + 3D + E + 3F + G + 3H + I + 3J + K + 3L + y ≡ 0 (mod 10) (abwechselnd Gewichte 1 und 3).',
    isCustom: false
  },
  {
    id: 'fc-mathe-094', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wie lautet die Prüfziffernbedingung der 7-stelligen PZN (Pharmazentralnummer, Üb 3)?',
    back: '2A + 3B + 4C + 5D + 6E + 7F - y ≡ 0 (mod 11), also y = (2A + 3B + 4C + 5D + 6E + 7F) mod 11 (mit 0 ≤ y ≤ 9).',
    isCustom: false
  },
  {
    id: 'fc-mathe-095', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wann erkennt eine gewichtete Prüfziffer Σ g_i·A_i + y ≡ 0 (mod m) alle Einzelfehler an Stelle j?',
    back: 'Genau dann, wenn das Gewicht g_j in ℤ*/mℤ liegt, also ggT(g_j, m) = 1 (teilerfremd zum Modul m)!',
    isCustom: false
  },
  {
    id: 'fc-mathe-096', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Schwer',
    front: 'Wann erkennt eine gewichtete Prüfziffer alle Vertauschungsfehler an Stellen j und l?',
    back: 'Genau dann, wenn die Gewichtsdifferenz (g_j - g_l) (mod m) in ℤ*/mℤ liegt, also ggT(|g_j - g_l|, m) = 1!',
    isCustom: false
  },
  {
    id: 'fc-mathe-097', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Werden bei der ISBN-10 alle Einzel- und Vertauschungsfehler erkannt? Begründe!',
    back: 'JA! Modul m = 11 ist prim, also ℤ*/11ℤ = {1..10}. Alle Gewichte 2..10 UND alle Differenzen g_j - g_l (≠ 0) liegen in ℤ*/11ℤ.',
    isCustom: false
  },
  {
    id: 'fc-mathe-098', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Werden bei der EAN-13 alle Einzel- und Vertauschungsfehler erkannt? Begründe!',
    back: 'Einzelfehler: JA (Gewichte 1, 3 ∈ ℤ*/10ℤ = {1,3,7,9}). Vertauschungsfehler: NEIN, denn die Differenz |3 - 1| = 2 liegt NICHT in ℤ*/10ℤ (Vertauschen von z.B. 2 und 7 bleibt unerkannt!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-099', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Was ist das multiplikative Inverse von a modulo m — und wann existiert es?',
    back: 'Ein b ∈ ℤ/mℤ mit a · b ≡ 1 (mod m). Es existiert genau dann, wenn a ∈ ℤ*/mℤ, also ggT(a, m) = 1 (z.B. 3^{-1} ≡ 5 mod 7, da 3·5 = 15 ≡ 1).',
    isCustom: false
  },
  {
    id: 'fc-mathe-100', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Teilbarkeit, Modulo & Prüfziffern', difficulty: 'Mittel',
    front: 'Wie funktioniert die Polynomdivision (z.B. (x³+2x²-7x+1) : (x²-2), Übung 3)?',
    back: 'Analog zur schriftlichen Division: Leitmonom durch Leitmonom teilen, Divisor damit multiplizieren, abziehen und wiederholen, bis Grad(Rest) < Grad(Divisor). Hier: (x + 2) Rest (-5x + 5).',
    isCustom: false
  },

  /* ===================== 5. GRUPPEN, RINGE, KÖRPER & CRS (101–125) ===================== */
  {
    id: 'fc-mathe-101', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Leicht',
    front: 'Welche 4 Eigenschaften (inkl. Abgeschlossenheit) definieren eine Gruppe (G, ∘)?',
    back: '1) Abgeschlossenheit (∘: G×G -> G), 2) Assoziativität (a∘b)∘c = a∘(b∘c), 3) Neutrales Element e (a∘e = e∘a = a), 4) Zu jedem a ein Inverses a^{-1} mit a∘a^{-1} = e.',
    isCustom: false
  },
  {
    id: 'fc-mathe-102', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Leicht',
    front: 'Wann heißt eine Gruppe (G, ∘) abelsche (kommutative) Gruppe?',
    back: 'Wenn zusätzlich das Kommutativgesetz gilt: ∀a, b ∈ G: a ∘ b = b ∘ a (z.B. (ℤ, +), (ℚ\\{0}, ·), (ℤ/mℤ, +)).',
    isCustom: false
  },
  {
    id: 'fc-mathe-103', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Warum ist (ℤ \\ {0}, ·) KEINE Gruppe (VL 7)?',
    back: 'Weil fast kein Element ein multiplikatives Inverses in ℤ besitzt (z.B. ist das Inverse von 2 die Zahl 1/2 ∉ ℤ). Erst (ℚ \\ {0}, ·) ist eine Gruppe!',
    isCustom: false
  },
  {
    id: 'fc-mathe-104', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Warum ist (ℕ, +) keine Gruppe?',
    back: 'Es fehlen sowohl das neutrale Element 0 (falls ℕ = {1,2,...}) als auch die additiven Inversen (negative Zahlen liegen nicht in ℕ).',
    isCustom: false
  },
  {
    id: 'fc-mathe-105', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Nenne ein Beispiel für eine NICHT-abelsche Gruppe aus den Vorlesungsnotizen!',
    back: 'Die Symmetriegruppe des gleichseitigen Dreiecks (Diedergruppe D3 mit 6 Elementen: id, d120°, d240°, sA, sB, sC; Hintereinanderausführung ist nicht kommutativ) — oder invertierbare n×n-Matrizen!',
    isCustom: false
  },
  {
    id: 'fc-mathe-106', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Welche 3 Axiome definieren einen Ring (R, +, ·) (VL 7)?',
    back: '1) (R, +) ist eine abelsche Gruppe mit neutralem Element 0;  2) Multiplikation · ist assoziativ;  3) Distributivgesetze a·(b+c) = a·b + a·c (und rechts).',
    isCustom: false
  },
  {
    id: 'fc-mathe-107', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Wann heißt ein Ring ein „kommutativer Ring mit Eins“ — und nenne 3 Beispiele aus VL 7!',
    back: 'Wenn · zusätzlich kommutativ ist und ein neutrales Element 1 besitzt. Beispiele: (ℤ, +, ·), (ℤ/mℤ, +, ·) und der Polynomring (K[x], +, ·).',
    isCustom: false
  },
  {
    id: 'fc-mathe-108', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Welche 3 Axiome definieren einen Körper (K, +, ·) (VL 7)?',
    back: '1) (K, +) ist eine abelsche Gruppe (neutrales Element 0);  2) (K \\ {0}, ·) ist eine abelsche Gruppe (neutrales Element 1);  3) Distributivgesetz.',
    isCustom: false
  },
  {
    id: 'fc-mathe-109', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Worin liegt genau der Unterschied zwischen einem kommutativen Ring mit 1 und einem Körper (VL 7)?',
    back: 'In einem Körper besitzt JEDES Element a ≠ 0 ein multiplikatives Inverses a^{-1} ∈ K. Im Ring (wie ℤ) muss das nicht gelten!',
    isCustom: false
  },
  {
    id: 'fc-mathe-110', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Was sind endliche Körper (Galois-Felder), und wann ist (ℤ/mℤ, +, ·) ein Körper?',
    back: 'Körper mit nur endlich vielen Elementen (benannt nach Évariste Galois, zentral in der Kryptographie). (ℤ/mℤ, +, ·) ist genau dann ein Körper GF(m), wenn m eine Primzahl ist!',
    isCustom: false
  },
  {
    id: 'fc-mathe-111', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Leicht',
    front: 'Wie sehen Addition und Multiplikation im kleinsten Galois-Feld GF(2) = ({0,1}, +, ·) aus?',
    back: 'Addition mod 2 (= XOR): 0+0=0, 0+1=1, 1+0=1, 1+1=0. Multiplikation mod 2 (= AND): 1·1=1, sonst 0.',
    isCustom: false
  },
  {
    id: 'fc-mathe-112', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Warum ist (ℤ/6ℤ, +, ·) zwar ein kommutativer Ring mit 1, aber KEIN Körper?',
    back: 'Weil 6 keine Primzahl ist: Die Elemente 2, 3, 4 sind Nullteiler (z.B. 2·3 ≡ 0 mod 6) und besitzen kein multiplikatives Inverses mod 6.',
    isCustom: false
  },
  {
    id: 'fc-mathe-113', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Leicht',
    front: 'Welche Standard-Zahlenmengen bilden einen Körper und welche nicht?',
    back: 'Körper: (ℚ, +, ·), (ℝ, +, ·), (ℂ, +, ·) sowie GF(p) für p prim. KEIN Körper: (ℤ, +, ·) und (ℕ, +, ·) sowie Quaternionen (nicht kommutativ).',
    isCustom: false
  },
  {
    id: 'fc-mathe-114', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Leicht',
    front: 'Was ist der Polynomring K[x] (VL 7)?',
    back: 'Die Menge aller Polynome p(x) = a_n x^n + ... + a_1 x + a_0 mit Koeffizienten a_i ∈ K bildet zusammen mit + und · einen kommutativen Ring mit Eins (kein Körper, da z.B. x kein Polynom-Inverses hat).',
    isCustom: false
  },
  {
    id: 'fc-mathe-115', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Was besagt der Chinesische Restsatz (CRS, VL 7)?',
    back: 'Sind die Module m1, ..., mn paarweise teilerfremd, so besitzt das simultane Kongruenzsystem x ≡ p_i (mod m_i) eine EINDEUTIGE Lösung x ∈ ℤ/mℤ mit m = m1 · m2 · ... · mn.',
    isCustom: false
  },
  {
    id: 'fc-mathe-116', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Welche Voraussetzung muss für den Chinesischen Restsatz zwingend erfüllt sein?',
    back: 'Alle Module m_1, ..., m_n müssen PAARWEISE TEILERFREMD sein (ggT(m_i, m_j) = 1 für alle i ≠ j). Sonst gibt es keine oder mehrere Lösungen in ℤ/mℤ!',
    isCustom: false
  },
  {
    id: 'fc-mathe-117', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Schwer',
    front: 'Nenne die 3 Schritte des „Kochrezepts“ für den Chinesischen Restsatz (VL 7)!',
    back: '1) Gesamtmodul m = Π m_i und Teilprodukte M_i = m / m_i berechnen. 2) Modulare Inverse M_i^{-1} mit M_i · M_i^{-1} ≡ 1 (mod m_i) finden. 3) x = (Σ p_i · M_i · M_i^{-1}) mod m.',
    isCustom: false
  },
  {
    id: 'fc-mathe-118', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Was ist die Lösung des Gummibärchen-Problems (x≡1 mod 3, x≡2 mod 7, x≡5 mod 11, VL 7)?',
    back: 'x = 16 (eindeutig modulo m = 3·7·11 = 231; Probe: 16 mod 3 = 1, 16 mod 7 = 2, 16 mod 11 = 5).',
    isCustom: false
  },
  {
    id: 'fc-mathe-119', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Leicht',
    front: 'Wo wird der Chinesische Restsatz in der Informatik praktisch eingesetzt?',
    back: 'Zum schnellen Rechnen mit sehr großen Zahlen durch Zerlegung in kleine Reste — insbesondere bei der RSA-Verschlüsselung und Computeralgebra.',
    isCustom: false
  },
  {
    id: 'fc-mathe-120', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Berechne das Ergebnis des Euklidischen Algorithmus für ggT(89, 18) (VL 7)!',
    back: '89 = 4·18 + 17; 18 = 1·17 + 1; 17 = 17·1 + 0 => ggT(89, 18) = 1 (89 und 18 sind teilerfremd!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-121', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Wie löst man die lineare Kongruenz 5x ≡ 1 (mod 7)?',
    back: 'Gesucht ist das Inverse von 5 mod 7: 5 · 3 = 15 = 2·7 + 1 ≡ 1 (mod 7) => x ≡ 3 (mod 7).',
    isCustom: false
  },
  {
    id: 'fc-mathe-122', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Was bedeutet „Nullteiler“ in einem Ring (z.B. ℤ/4ℤ)?',
    back: 'Zwei Elemente a ≠ 0 und b ≠ 0, deren Produkt a · b = 0 ergibt (in ℤ/4ℤ: 2 · 2 = 4 ≡ 0). Körper sind immer nullteilerfrei!',
    isCustom: false
  },
  {
    id: 'fc-mathe-123', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Leicht',
    front: 'Welches ist das neutrale Element in (ℤ/mℤ, +) bzw. in (ℤ*/pℤ, ·)?',
    back: 'Bezüglich Addition die Restklasse [0]; bezüglich Multiplikation die Restklasse [1].',
    isCustom: false
  },
  {
    id: 'fc-mathe-124', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Mittel',
    front: 'Was ist das additive Inverse von [4] in (ℤ/7ℤ, +)?',
    back: '[3], denn 4 + 3 = 7 ≡ 0 (mod 7). Allgemein ist -[a] = [m - a] in ℤ/mℤ.',
    isCustom: false
  },
  {
    id: 'fc-mathe-125', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Gruppen, Ringe, Körper & CRS', difficulty: 'Schwer',
    front: 'Warum bilden die Quaternionen laut Prof. Zimmer (VL 7) keinen „vollständigen“ Körper?',
    back: 'Weil ihre Multiplikation nicht kommutativ ist (i·j = k, aber j·i = -k). Sie bilden einen Schiefkörper (zentral für 3D-Drehungen in der Computergrafik).',
    isCustom: false
  },

  /* ===================== 6. FOLGEN, REIHEN & KOMBINATORIK (126–150) ===================== */
  {
    id: 'fc-mathe-126', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Wie ist eine reelle Zahlenfolge formal definiert (VL 9)?',
    back: 'Als Abbildung a: ℕ -> ℝ mit n ↦ a(n) = a_n (man schreibt (a_n)).',
    isCustom: false
  },
  {
    id: 'fc-mathe-127', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie lautet die exakte ε-Definition für Konvergenz einer Folge a_n -> α (Klausur-Favorit!)?',
    back: '∀ε > 0  ∃n0 ∈ ℕ  ∀n > n0 : |a_n - α| < ε („Für jeden noch so dünnen ε-Schlauch um α liegen ab einem Index n0 alle Folgenglieder darin“).',
    isCustom: false
  },
  {
    id: 'fc-mathe-128', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Gilt „Jede konvergente Folge ist beschränkt“ — und gilt auch die Umkehrung?',
    back: 'Ja, jede konvergente Folge ist beschränkt und ihr Grenzwert ist eindeutig! Die Umkehrung gilt NICHT: a_n = (-1)^n ist beschränkt, aber divergent.',
    isCustom: false
  },
  {
    id: 'fc-mathe-129', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Wie unterscheiden sich arithmetische und geometrische Folgen?',
    back: 'Arithmetisch: konstante Differenz a_n - a_{n-1} = d, Formel a_n = a1 + (n-1)d. Geometrisch: konstanter Quotient a_n / a_{n-1} = q, Formel a_n = a1 · q^{n-1}.',
    isCustom: false
  },
  {
    id: 'fc-mathe-130', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie bestimmt man lim_{n->∞} eines Bruchs zweier Polynome vom Grad p (Zähler) und q (Nenner)?',
    back: 'p < q => 0;  p = q => Verhältnis der Leitkoeffizienten α_p / β_q;  p > q => ±∞ (divergent).',
    isCustom: false
  },
  {
    id: 'fc-mathe-131', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Was gilt für lim_{n->∞} (n^k / e^n) für jedes feste k ∈ ℕ?',
    back: 'Immer 0! Die Exponentialfunktion e^n wächst asymptotisch schneller als jedes Polynom n^k.',
    isCustom: false
  },
  {
    id: 'fc-mathe-132', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Was ist eine unendliche Reihe Σ_{k=1}^∞ a_k formal (VL 9)?',
    back: 'Die Folge (s_n) ihrer Partialsummen s_n = Σ_{k=1}^n a_k (und zugleich deren Grenzwert s = lim_{n->∞} s_n, falls er existiert).',
    isCustom: false
  },
  {
    id: 'fc-mathe-133', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie lautet die Partialsumme s_n einer geometrischen Reihe — und wie beweist man sie?',
    back: 's_n = a1 · (1 - q^n)/(1 - q) für q ≠ 1. Beweis: q·s_n von s_n subtrahieren -> (1 - q)·s_n = a1 - a1·q^n -> durch (1 - q) teilen!',
    isCustom: false
  },
  {
    id: 'fc-mathe-134', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wann konvergiert die unendliche geometrische Reihe Σ_{k=0}^∞ a1 · q^k und wogegen?',
    back: 'Genau für |q| < 1 konvergiert sie gegen a1 / (1 - q). Beispiele: Σ (1/2)^n = 2; Σ (1/3)^n = 3/2.',
    isCustom: false
  },
  {
    id: 'fc-mathe-135', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie lautet die Partialsumme s_n einer arithmetischen Reihe (Übung 5, Aufgabe 8)?',
    back: 's_n = (n / 2) · (a1 + a_n) = n·a1 + (n(n-1)/2)·d (z.B. Hörsaal-Stühle in Üb 5).',
    isCustom: false
  },
  {
    id: 'fc-mathe-136', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie wandelt man eine periodische Dezimalzahl (z.B. 4,7 12-Periode) über die geometrische Reihe in einen Bruch um?',
    back: 'Abtrennen: 4,7 + 0,012 · Σ_{k=0}^∞ (1/100)^k = 4,7 + 0,012 · (100/99) = 4,7 + 12/990 = 311/66.',
    isCustom: false
  },
  {
    id: 'fc-mathe-137', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Konvergiert die harmonische Reihe Σ_{n=1}^∞ (1/n) — und wogegen konvergiert Σ_{n=1}^∞ (1/n²)?',
    back: 'Die harmonische Reihe Σ 1/n DIVERGIERT (trotz 1/n -> 0)! Dagegen konvergiert das Basler Problem Σ 1/n² gegen π² / 6 (Euler)!',
    isCustom: false
  },
  {
    id: 'fc-mathe-138', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Gegen welchen berühmten Grenzwert konvergiert Σ_{n=0}^∞ (1 / n!) (Übung 5)?',
    back: 'Gegen die Eulersche Zahl e ≈ 2,718281828...!',
    isCustom: false
  },
  {
    id: 'fc-mathe-139', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Was besagen absolute Konvergenz, Majorantenkriterium und Quotientenkriterium (VL 9)?',
    back: 'Abs. Konv.: Σ|a_i| konv. => Σ a_i konv. Majorante: |a_i| ≤ A_i und Σ A_i konv. => Σ a_i konv. Quotient: lim |a_{i+1}/a_i| = q < 1 => konvergent (q > 1 divergent, q = 1 unentschieden).',
    isCustom: false
  },
  {
    id: 'fc-mathe-140', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Wie ist die Fibonacci-Folge rekursiv definiert?',
    back: 'a1 = 1, a2 = 1 (bzw. a0 = 0, a1 = 1) und a_n = a_{n-1} + a_{n-2} für n ≥ 3: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ...',
    isCustom: false
  },
  {
    id: 'fc-mathe-141', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Wofür dient die lineare Kongruenzmethode a_n = (γ·a_{n-1} + δ) mod m (Übung 5)?',
    back: 'Zur Erzeugung von Pseudozufallszahlen (z.B. mit Systemzeit als Startwert a0). Für lange Perioden wählt man großen Modul m und gut abgestimmte Parameter γ, δ.',
    isCustom: false
  },
  {
    id: 'fc-mathe-142', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Unterscheide Summenregel, Inklusions-Exklusions-Prinzip und Produktregel (VL 10)!',
    back: 'Summenregel (disjunkt): |M1∪M2|=|M1|+|M2|. Inklusion-Exklusion (überlappend): |M1∪M2|=|M1|+|M2|-|M1∩M2|. Produktregel (mehrstufig): n1 · n2 · ... · np.',
    isCustom: false
  },
  {
    id: 'fc-mathe-143', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie lautet das Inklusions-Exklusions-Prinzip für DREI Mengen M1, M2, M3 (Übung 6)?',
    back: '|M1∪M2∪M3| = |M1| + |M2| + |M3| - |M1∩M2| - |M1∩M3| - |M2∩M3| + |M1∩M2∩M3|.',
    isCustom: false
  },
  {
    id: 'fc-mathe-144', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Formel für k Ziehungen aus n: MIT Zurücklegen & MIT Reihenfolge?',
    back: 'n^k (z.B. 5-stellige Hexadezimalzahlen: 16^5 = 1.048.576; 8 Bits: 2^8 = 256).',
    isCustom: false
  },
  {
    id: 'fc-mathe-145', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Leicht',
    front: 'Formel für k-Permutationen (OHNE Zurücklegen & MIT Reihenfolge) sowie Permutationen (k = n)?',
    back: 'P(n, k) = n! / (n - k)! (z.B. 3 Ämter aus 8 Personen: 8·7·6 = 336). Für k = n: P(n, n) = n!.',
    isCustom: false
  },
  {
    id: 'fc-mathe-146', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Formel für Kombinationen OHNE Zurücklegen & OHNE Reihenfolge (Binomialkoeffizient)?',
    back: '(n über k) = C(n, k) = n! / (k! · (n - k)!) — entspricht der Anzahl k-elementiger Teilmengen einer n-elementigen Menge.',
    isCustom: false
  },
  {
    id: 'fc-mathe-147', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Schwer',
    front: 'Formel für Kombinationen MIT Zurücklegen & OHNE Reihenfolge (VL 10 Tabelle)?',
    back: '((n + k - 1) über k) = (n + k - 1)! / (k! · (n - 1)!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-148', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie lautet die Pascalsche Additionsregel für Binomialkoeffizienten (Üb 6)?',
    back: '(n über k) + (n über k - 1) = (n + 1 über k) (Grundlage des Pascalschen Dreiecks und des Induktionsbeweises für den Binomischen Lehrsatz).',
    isCustom: false
  },
  {
    id: 'fc-mathe-149', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Wie lautet der Binomische Lehrsatz — und was folgt für a = b = 1?',
    back: '(a + b)^n = Σ_{k=0}^n (n über k) · a^{n-k} · b^k. Für a = b = 1 ergibt sich Σ_{k=0}^n (n über k) = 2^n (= |P(M)|)!',
    isCustom: false
  },
  {
    id: 'fc-mathe-150', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Folgen, Reihen & Kombinatorik', difficulty: 'Mittel',
    front: 'Warum war die Umfrage „55% DSLR, 83% Kompaktkamera, 35% beides“ (Üb 6) unseriös?',
    back: 'Nach Inklusion-Exklusion hätten |M1 ∪ M2| = 55% + 83% - 35% = 103% der Kunden mind. eine Kamera — mehr als 100 % ist unmöglich!',
    isCustom: false
  },

  /* ===================== 7. REKURSIONEN, O-NOTATION & GRAPHEN (151–175) ===================== */
  {
    id: 'fc-mathe-151', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Was ist eine Rekursion k-ter Ordnung, eine autonome Rekursion und eine Iteration (VL 11)?',
    back: 'k-ter Ordnung: a_n = f(n, a_{n-1},...,a_{n-k}) (eindeutig durch k Startwerte). Autonom: hängt nicht explizit von n ab. Iteration: autonome Rekursion 1. Ordnung a_n = f(a_{n-1}).',
    isCustom: false
  },
  {
    id: 'fc-mathe-152', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Gegen welchen Grenzwert konvergiert die Heronsche Folge a_n = ½(a_{n-1} + x/a_{n-1}) (Üb 7)?',
    back: 'Gegen √x (für jedes x > 0 und Startwert a0 > 0; Fixpunktgleichung a = ½(a + x/a) => a² = x => a = √x)!',
    isCustom: false
  },
  {
    id: 'fc-mathe-153', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Wie lautet die allgemeine Lösung der linearen Rekursion 1. Ordnung a_n = γ·a_{n-1} + δ (VL 11)?',
    back: 'Für γ = 1: a_n = a0 + n·δ.  Für γ ≠ 1: a_n = a0·γ^n + δ·(1 - γ^n)/(1 - γ). (Homogen δ=0: a_n = a0·γ^n.)',
    isCustom: false
  },
  {
    id: 'fc-mathe-154', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Wie lautet die formale Definition der O-Notation (Landau-Notation) τ_n ∈ O(θ_n) (VL 11)?',
    back: '∃λ ∈ ℝ, n0 ∈ ℕ ∀n ≥ n0 : |τ_n| ≤ λ · |θ_n| (bzw. hinreichend: |τ_n / θ_n| konvergiert). Bedeutet: τ_n wächst höchstens so schnell wie θ_n.',
    isCustom: false
  },
  {
    id: 'fc-mathe-155', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Wie lautet die Wachstumshierarchie der O-Notation aus VL 11 (schnell nach langsam)?',
    back: 'O(1) ⊂ O(ln n) ⊂ O(√n) ⊂ O(n) ⊂ O(n log n) ⊂ O(n²) ⊂ O(n³) ⊂ O(2^n) ⊂ O(3^n) ⊂ O(n!) ⊂ O(n^n).',
    isCustom: false
  },
  {
    id: 'fc-mathe-156', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Was bedeutet τ_n ∈ O(1) (Übung 7, Aufgabe 4)?',
    back: 'Dass |τ_n| ab einem n0 durch eine Konstante λ nach oben beschränkt ist (z.B. Konstanten, 3·cos(2n), n^{-10} oder (3n³+5)/(n³+√n-2)).',
    isCustom: false
  },
  {
    id: 'fc-mathe-157', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Wie vergleichen sich Lineare Suche und Binäre Suche im Worst Case (VL 11)?',
    back: 'Lineare Suche: O(n) (bei 40.000 Einträgen bis zu 40.000 Vergleiche). Binäre Suche (sortiert): O(log2 n) (maximal ⌈log2(40.000)⌉ = 16 Vergleiche!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-158', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Wie lautet die Laufzeitrekursion und Komplexität von Mergesort (VL 11)?',
    back: 't(m) = 2·t(m/2) + βm mit t(1) = α. Für m = 2^p ergibt sich t(m) = mα + m(log2 m)β ∈ O(m log m) (Teile-und-Herrsche, John von Neumann).',
    isCustom: false
  },
  {
    id: 'fc-mathe-159', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Wie lautet die Laufzeitrekursion und Komplexität von Selection Sort (Probeklausur Aufg. 1)?',
    back: 't(m) = αm + β + t(m-1) mit t(1) = γ. Aufrollen mit der Gauß-Summe liefert (α/2)m² + ... ∈ O(m²).',
    isCustom: false
  },
  {
    id: 'fc-mathe-160', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Wie lautet die Laufzeitrekursion und geschlossene Formel für die Türme von Hanoi (VL 11)?',
    back: 't(m) = 2·t(m-1) + α mit t(0) = 0 => t(m) = (2^m - 1)·α ∈ O(2^m) (exponentiell; bei 50 Scheiben à 1 s über 35,7 Millionen Jahre!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-161', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Was ist ein Graph G = (V, E) und wann heißt er „schlicht“ (VL 12)?',
    back: 'Knotenmenge V (Vertices) und Kantenmenge E (Edges). Ein Graph heißt schlicht, wenn er weder Schlingen ({u, u}) noch parallele Mehrfachkanten enthält.',
    isCustom: false
  },
  {
    id: 'fc-mathe-162', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Was bedeuten „adjazent“, „inzident“ und der Knotengrad deg(u) in einem Graphen?',
    back: 'Adjazent: zwei Knoten, die durch eine Kante verbunden sind. Inzident: Kante und Endknoten (oder zwei Kanten mit gemeinsamem Knoten). deg(u): Anzahl inzidenter Kanten (Schlinge zählt doppelt!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-163', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Wie lautet das Handschlaglemma (VL 12) und was folgt für Knoten ungeraden Grades?',
    back: 'Σ_{u ∈ V} deg(u) = 2 · |E|. Da die Gesamtsumme gerade ist, muss die Anzahl der Knoten mit ungeradem Grad in JEDEM Graphen gerade sein!',
    isCustom: false
  },
  {
    id: 'fc-mathe-164', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Wann heißen zwei Graphen G(V, E) und G*(V*, E*) isomorph (VL 12)?',
    back: 'Wenn es eine Bijektion φ: V -> V* gibt, sodass {u, v} ∈ E <=> {φ(u), φ(v)} ∈ E* (strukturgleiche Graphen bis auf Umbenennung/Umzeichnung).',
    isCustom: false
  },
  {
    id: 'fc-mathe-165', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Wie ist die Adjazenzmatrix A_G eines Graphen definiert, und welche Symmetrie gilt?',
    back: 'n×n-Matrix mit a_{ij} = Anzahl der Kanten zwischen Knoten i und j. Bei ungerichteten Graphen ist A_G stets symmetrisch (a_{ij} = a_{ji}).',
    isCustom: false
  },
  {
    id: 'fc-mathe-166', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Was geben die Einträge (A_G^k)_{ij} der k-ten Potenz der Adjazenzmatrix an (Klausurklassiker!)?',
    back: 'Die genaue ANZAHL DER WEGE (Kantenzüge) der Länge k von Knoten i nach Knoten j (inkl. möglicher Wiederholungen von Knoten/Kanten).',
    isCustom: false
  },
  {
    id: 'fc-mathe-167', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Unterscheide Kantenzug, Weg und Kreis in der Graphentheorie (VL 12)!',
    back: 'Kantenzug: Folge inzidenter Kanten (Knoten dürfen sich wiederholen). Weg: Kantenzug mit paarweise verschiedenen Knoten. Kreis: geschlossener Weg.',
    isCustom: false
  },
  {
    id: 'fc-mathe-168', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Was ist ein Euler-Zug (Euler-Kreis) vs. ein offener Euler-Weg („Schneepflugfahrer“)?',
    back: 'Euler-Zug: geschlossener Kantenzug, der JEDE KANTE genau 1× nutzt (genau dann möglich, wenn zusammenhängend & alle Knoten geraden Grad haben). Offener Euler-Weg: genau 2 ungerade Knoten!',
    isCustom: false
  },
  {
    id: 'fc-mathe-169', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Warum hat das Königsberger Brückenproblem (1736, Euler) keine Lösung (Üb 8)?',
    back: 'Die 4 Stadtteile entsprechen 4 Knoten mit den Graden 3, 3, 3 und 5. Da alle 4 Knoten ungeraden Grad haben, existiert weder ein Euler-Kreis (0 ungerade) noch ein Euler-Weg (2 ungerade)!',
    isCustom: false
  },
  {
    id: 'fc-mathe-170', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Hat das „Haus vom Nikolaus“ einen Euler-Kreis oder nur einen offenen Euler-Weg?',
    back: 'Nur einen offenen Euler-WEG (die beiden unteren Eckknoten haben Grad 3, die übrigen 3 Knoten Grad 2 bzw. 4). Start- und Endknoten sind die beiden ungeraden Knoten!',
    isCustom: false
  },
  {
    id: 'fc-mathe-171', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Welche beiden Algorithmen konstruieren einen Euler-Zug und wie sind ihre Laufzeiten (VL 12)?',
    back: 'Algorithmus von Fleury in O(|E|²) und effizienter der Algorithmus von Hierholzer in linearer Laufzeit O(|E|).',
    isCustom: false
  },
  {
    id: 'fc-mathe-172', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Mittel',
    front: 'Was ist ein Hamilton-Kreis („Postbote“), und wie schwer ist sein Auffinden?',
    back: 'Ein Kreis, der JEDEN KNOTEN genau einmal besucht. Im Gegensatz zum Euler-Kreis ist kein effizienter polynomialer Algorithmus bekannt (exponentieller Aufwand!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-173', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Wann ist ein Graph zusammenhängend, und womit prüft man dies (VL 12)?',
    back: 'Wenn zwischen je zwei Knoten u, v ∈ V ein Weg existiert. Prüfen lässt sich dies effizient mit Breitensuche (Breadth-First Search, BFS).',
    isCustom: false
  },
  {
    id: 'fc-mathe-174', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Was ist ein Baum in der Graphentheorie und wie viele Kanten hat er?',
    back: 'Ein zusammenhängender, kreisfreier Graph. Ein Baum mit n Knoten besitzt immer exakt n - 1 Kanten.',
    isCustom: false
  },
  {
    id: 'fc-mathe-175', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Rekursionen, O-Notation & Graphen', difficulty: 'Leicht',
    front: 'Wofür dient der Dijkstra-Algorithmus in gewichteten Graphen?',
    back: 'Zur Berechnung kürzester Wege von einem Startknoten zu allen anderen Knoten bei nicht-negativen Kantengewichten.',
    isCustom: false
  },

  /* ===================== 8. ANALYSIS & LINEARE ALGEBRA (176–200) ===================== */
  {
    id: 'fc-mathe-176', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Wie ist die Ableitung f\'(x) über den Differentialquotienten definiert (VL 8)?',
    back: 'f\'(x) = lim_{h->0} (f(x + h) - f(x)) / h = df(x)/dx — sie gibt die lokale Steigung bzw. momentane Änderungsrate an.',
    isCustom: false
  },
  {
    id: 'fc-mathe-177', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Nenne die Ableitungen von x^n, 1/x, √x, ln(x), e^x, a^x, sin(x), cos(x) und tan(x)!',
    back: 'n·x^{n-1}; -1/x²; 1/(2√x); 1/x; e^x; a^x·ln(a); cos(x); -sin(x); 1/cos²(x) = 1 + tan²(x).',
    isCustom: false
  },
  {
    id: 'fc-mathe-178', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Wie lauten Produkt-, Quotienten- und Kettenregel beim Ableiten?',
    back: 'Produkt: (gh)\' = g\'h + gh\'. Quotient: (g/h)\' = (g\'h - gh\') / h². Kette: (g(h(x)))\' = g\'(h(x)) · h\'(x) („äußere mal innere“).',
    isCustom: false
  },
  {
    id: 'fc-mathe-179', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie lautet die Ableitung der Sigmoid-Funktion σ(x) = 1 / (1 + e^{-x}) (Notizen VL 9)?',
    back: 'σ\'(x) = σ(x) · (1 - σ(x)) (zentrale Eigenschaft in neuronalen Netzen / Backpropagation!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-180', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie hängen Steigung f\'(x0), Steigungswinkel α und Tangentengleichung t(x) zusammen?',
    back: 'tan(α) = f\'(x0) (z.B. 100% Steigung <=> tan(α)=1 <=> α=45°). Tangente: t(x) = f\'(x0)·(x - x0) + f(x0).',
    isCustom: false
  },
  {
    id: 'fc-mathe-181', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie unterscheidet man Maximum, Minimum und Sattelpunkt anhand der Ableitungen (VL 8)?',
    back: 'Notwendig: f\'(x0) = 0. Hinreichend: f\'\'(x0) < 0 => Maximum; f\'\'(x0) > 0 => Minimum; f\'\'(x0) = 0 ∧ f\'\'\'(x0) ≠ 0 => Sattelpunkt.',
    isCustom: false
  },
  {
    id: 'fc-mathe-182', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wann darf man die Regel von L’Hospital anwenden (Zusatzmaterial & Notizen)?',
    back: 'Bei unbestimmten Ausdrücken „0/0“ oder „∞/∞“: lim f(x)/g(x) = lim f\'(x)/g\'(x). Beispiele: lim_{x->0} sin(x)/x = 1; lim_{x->1} (1-x^m)/(1-x^n) = m/n.',
    isCustom: false
  },
  {
    id: 'fc-mathe-183', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Wie lautet der Hauptsatz der Differential- und Integralrechnung?',
    back: '∫_a^b f(x) dx = [F(x)]_a^b = F(b) - F(a), wobei F eine Stammfunktion von f ist (F\'(x) = f(x)).',
    isCustom: false
  },
  {
    id: 'fc-mathe-184', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Nenne die Stammfunktionen von x^n (n≠-1), 1/(ax+b), ln(x), e^{ax} und a^x (Formelsammlung)!',
    back: 'x^{n+1}/(n+1); (1/a)·ln|ax+b|; x·ln(x) - x; (1/a)·e^{ax}; (1/ln a)·a^x (jeweils + C).',
    isCustom: false
  },
  {
    id: 'fc-mathe-185', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie funktioniert die Integration durch Substitution (z.B. ∫ x·cos(x²) dx, Notizen)?',
    back: 'Setze z = g(x) (hier z = x²), berechne dz/dx = g\'(x) => dx = dz/g\'(x) und passe die Grenzen z(a), z(b) an! Hier: ∫_0^{π/2} ½ cos(z) dz = ½.',
    isCustom: false
  },
  {
    id: 'fc-mathe-186', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie lautet die Formel der Partiellen Integration (hergeleitet aus der Produktregel)?',
    back: '∫ u\'(x)·v(x) dx = u(x)·v(x) - ∫ u(x)·v\'(x) dx (Beispiel Notizen: ∫_0^1 x·e^x dx = [x·e^x]_0^1 - ∫_0^1 e^x dx = e - (e - 1) = 1).',
    isCustom: false
  },
  {
    id: 'fc-mathe-187', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Schwer',
    front: 'Ist die Fläche unter f(x) = 1/x² auf [1, ∞) bzw. auf (0, 1] endlich oder unendlich (Üb 9)?',
    back: 'Auf [1, ∞): ∫_1^∞ x^{-2} dx = [-1/x]_1^∞ = 0 - (-1) = 1 (ENDLICH!). Auf (0, 1]: lim_{a->0+} [-1/x]_a^1 = ∞ (UNENDLICH!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-188', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie lautet die Kraft F auf eine Staumauer der Breite b und Tiefe h bei Druck p(z) = p0 + ρgz (Üb 9)?',
    back: 'F = ∫_0^h (p0 + ρgz)·b dz = b · (p0·h + ½·ρ·g·h²).',
    isCustom: false
  },
  {
    id: 'fc-mathe-189', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Warum ist f(x) = |x| an der Stelle x = 0 nicht differenzierbar (Notizen VL 9)?',
    back: 'Weil der Graph bei x = 0 einen Knick hat: linksseitige Ableitung (-1) ≠ rechtsseitige Ableitung (+1).',
    isCustom: false
  },
  {
    id: 'fc-mathe-190', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Wie berechnet man das Skalarprodukt u · v zweier Vektoren — und wann sind sie orthogonal?',
    back: 'u · v = u1v1 + u2v2 + ... + unvn (Ergebnis ist ein Skalar!). Zwei Vektoren u, v ≠ 0 sind genau dann orthogonal (90°), wenn u · v = 0.',
    isCustom: false
  },
  {
    id: 'fc-mathe-191', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Wie berechnet man die euklidische Norm ||v|| und den normierten Einheitsvektor v0?',
    back: '||v|| = √(v1² + v2² + ... + vn²); Einheitsvektor (Länge 1): v0 = v / ||v||.',
    isCustom: false
  },
  {
    id: 'fc-mathe-192', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie bestimmt man den Winkel φ zwischen zwei Vektoren u, v ≠ 0?',
    back: 'cos(φ) = (u · v) / (||u|| · ||v||).',
    isCustom: false
  },
  {
    id: 'fc-mathe-193', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wann ist das Matrixprodukt A · B definiert, welche Größe hat es, und gilt A·B = B·A?',
    back: 'Definiert genau wenn Spaltenzahl(A) = Zeilenzahl(B): (m×n) · (n×k) = (m×k). Matrixmultiplikation ist im Allgemeinen NICHT kommutativ!',
    isCustom: false
  },
  {
    id: 'fc-mathe-194', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Wie berechnet man die 2×2-Determinante von [[a, b], [c, d]] und wann ist eine Matrix invertierbar?',
    back: 'det(A) = a·d - b·c (Hauptdiagonale minus Nebendiagonale). Eine quadratische Matrix ist genau dann invertierbar (regulär), wenn det(A) ≠ 0.',
    isCustom: false
  },
  {
    id: 'fc-mathe-195', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie lautet die Formel für die Inverse einer invertierbaren 2×2-Matrix A = [[a, b], [c, d]]?',
    back: 'A^{-1} = (1 / (ad - bc)) · [[d, -b], [-c, a]] (Hauptdiagonale tauschen, Nebendiagonale negieren, durch det teilen).',
    isCustom: false
  },
  {
    id: 'fc-mathe-196', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Leicht',
    front: 'Was sind Einheitsmatrix E (bzw. I) und transponierte Matrix A^T?',
    back: 'Einheitsmatrix E: 1 auf der Hauptdiagonale, 0 sonst (A·E = E·A = A). Transponierte A^T: Zeilen und Spalten vertauschen ((A^T)_{ij} = A_{ji}); symmetrisch heißt A^T = A.',
    isCustom: false
  },
  {
    id: 'fc-mathe-197', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wann sind Vektoren v1, ..., vk linear unabhängig?',
    back: 'Wenn die Linearkombination c1·v1 + ... + ck·vk = 0 ausschließlich die triviale Lösung c1 = ... = ck = 0 besitzt.',
    isCustom: false
  },
  {
    id: 'fc-mathe-198', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Wie löst man lineare Gleichungssysteme Ax = b systematisch?',
    back: 'Mit dem Gauß-Eliminationsverfahren: elementare Zeilenumformungen (Tauschen, Skalieren, Addieren von Vielfachen) bis zur Zeilenstufenform, dann Rückwärtseinsetzen.',
    isCustom: false
  },
  {
    id: 'fc-mathe-199', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Mittel',
    front: 'Was besagt die Regel von Sarrus für 3×3-Determinanten?',
    back: 'Erste zwei Spalten rechts anfügen: Summe der 3 Produkte entlang der Hauptdiagonalen minus Summe der 3 Produkte entlang der Nebendiagonalen (gilt NUR für 3×3!).',
    isCustom: false
  },
  {
    id: 'fc-mathe-200', subjectId: 'mathe', subjectName: 'Grundlagen der Mathematik',
    topic: 'Analysis & Lineare Algebra', difficulty: 'Schwer',
    front: 'Wie hängen Rang einer Matrix, Determinante und eindeutige Lösbarkeit von Ax = b (n×n) zusammen?',
    back: 'Ax = b hat für jedes b genau eine Lösung <=> det(A) ≠ 0 <=> A ist invertierbar <=> rang(A) = n <=> Spalten von A sind linear unabhängig.',
    isCustom: false
  }
];
