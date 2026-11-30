/* =========================================================================
   SUBJECTS/MATHE/LECTURES.JS — ALLE 12 VORLESUNGEN (PROF. DR. FRANK ZIMMER)
   Diskrete Mathematik, Logik & Grundlagen der Mathematik (HSRW)
   ========================================================================= */
window.LECTURES_BY_SUBJECT = window.LECTURES_BY_SUBJECT || {};

LECTURES_BY_SUBJECT['mathe'] = [
  {
    id: 'mathe-vl-01',
    number: 1,
    title: 'VL 01: Elementare Logik (Aussagen, Verknüpfungen, Quantoren & Kontraposition)',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 1 — Logik und Mengen',
    durationMin: 8,
    slidesPdf: 'slides/mathe/mathe-vl-01.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Entscheidbare Aussagen (wahr/falsch) sicher von Fragen, Imperativen und Aussageformen abgrenzen',
      'Alle logischen Verknüpfungen (¬, ∧, ∨, ⊕, ->, <->) inklusive Wahrheitstabellen beherrschen',
      'All- und Existenzquantoren (∀, ∃) sowie zusammengesetzte Aussagen fehlerfrei verneinen',
      'Implikation (a => b), hinreichende/notwendige Bedingungen und Kontraposition (¬b => ¬a) sicher anwenden'
    ],
    sections: [
      {
        heading: 'Aussagen, Aussageformen & berühmte Mathematiker',
        body: 'Eine Aussage (engl. proposition) ist ein sprachliches Konstrukt, über das eindeutig entschieden werden kann, ob es wahr (1/w/true) oder falsch (0/f/false) ist — niemals beides zugleich. Beispiele: „Düsseldorf ist Landeshauptstadt von NRW“ (wahr), „7 < 5“ (falsch), „x² + 1 = 0 mit x = i“ (wahr). Fragen („Wieviele Einwohner hat Kamp-Lintfort?“) und Grüße („Schönen guten Morgen“) sind keine Aussagen. Durch Variablen entstehen Aussageformen wie a(x): x > 5 (Prädikatenlogik), die erst durch Einsetzen konkreter Werte oder durch Quantoren zu Aussagen werden. Im Einstieg nennt Prof. Zimmer zentrale Persönlichkeiten: Gödel (Unvollständigkeitssätze), Hilbert, Gauß, Euler (Königsberger Brücken), John von Neumann, Euklid, Cantor (Mengenlehre), Faltings & Scholze (Fieldsmedaille) sowie Ramanujan & Hardy.'
      },
      {
        heading: 'Grundverknüpfungen, Verneinung & Quantoren',
        body: 'Die Negation ¬a (bzw. ā) kehrt den Wahrheitswert um. Achtung bei Alltagsformulierungen: Die Verneinung von „Das Glas ist voll“ ist „Das Glas ist nicht voll“ — NICHT „Das Glas ist leer“! Die Konjunktion a ∧ b ist nur für (1,1) wahr, die Disjunktion a ∨ b ist nur für (0,0) falsch, und das exklusive Oder (XOR) a ⊕ b ist genau dann wahr, wenn genau eine der beiden Aussagen wahr ist (wichtig für Verschlüsselung: (a ⊕ b) ⊕ b = a). Bei Verboten wie „Autofahren unter Alkohol- und Medikamenteneinfluss ist verboten“ meint die Logik eigentlich ein ODER. Für Quantoren gilt die zentrale Negationsregel: ¬(∀x: a(x)) ≡ ∃x: ¬a(x) und ¬(∃x: a(x)) ≡ ∀x: ¬a(x).',
        formula: '¬(x > 5)  ≡  (x ≤ 5)\n¬(∀x: a(x))  ≡  ∃x: ¬a(x)   |   ¬(∃x: a(x))  ≡  ∀x: ¬a(x)\n(a ⊕ b) ⊕ b = a   (XOR-Verschlüsselung)'
      },
      {
        heading: 'Subjunktion, Bijunktion, Implikation & Kontraposition',
        body: 'Die Subjunktion a -> b („wenn a, dann b“) ist ausschließlich im Fall a = 1 und b = 0 falsch (aus Falschem folgt Beliebiges!). Ist a -> b wahr, schreibt man die Implikation a => b: a ist hinreichend für b, und b ist notwendig für a. Die Bijunktion a <-> b („genau dann, wenn“) ist wahr, wenn a und b denselben Wahrheitswert besitzen, und entspricht (a -> b) ∧ (b -> a). Über die Wahrheitstabelle zeigt man das Schlüsselgesetz der Kontraposition: (a -> b) ≡ (¬b -> ¬a), während die Umkehrung (b -> a) NICHT äquivalent ist! Beispiel: „Die Sonne scheint => Es ist hell draußen“ ist äquivalent zu „Wenn es draußen dunkel ist => scheint nicht die Sonne“.',
        formula: 'a -> b  ≡  ¬a ∨ b  ≡  ¬b -> ¬a   (Kontraposition)\n¬(a -> b)  ≡  a ∧ ¬b\nVorrang: ¬ bindet stärker als ∧, ∨ stärker als ->, <->'
      }
    ],
    examTraps: [
      '„Das Glas ist leer“ ist NICHT die Negation von „Das Glas ist voll“ — richtig ist „Das Glas ist nicht voll“.',
      'Die Verneinung von „In der Toskana scheint an jedem Tag die Sonne“ lautet „Es gibt einen Tag, an dem nicht die Sonne scheint“ (NICHT „an keinem Tag“)!',
      'Aus „Temperatur < 0°C => Straße glatt“ folgt per Kontraposition „Straße nicht glatt => Temperatur ≥ 0°C“, aber NICHT „Temperatur ≥ 0°C => Straße nicht glatt“!',
      'Bei der Negation von Ungleichungen kippt > zu ≤ und < zu ≥.'
    ],
    podcastScript: 'Willkommen zum Audio-Briefing für Vorlesung 1: Elementare Logik nach Prof. Frank Zimmer. Eine mathematische Aussage besitzt eindeutig einen Wahrheitswert, wahr oder falsch. Fragen, Befehle oder offene Aussageformen wie x größer 5 ohne Belegung sind keine Aussagen. Bei der Negation steckt schon die erste Klausurfalle: Die Verneinung von „Das Glas ist voll“ ist „Das Glas ist nicht voll“ und nicht „Das Glas ist leer“. Genauso wird der Allquantor bei der Negation zum Existenzquantor mit verneintem Prädikat: „Nicht alle Studierenden nehmen teil“ bedeutet „Es gibt mindestens einen, der nicht teilnimmt“. Bei den Junktoren gilt: Konjunktion UND ist nur bei zweimal wahr richtig, Disjunktion ODER schließt das gemeinsame Auftreten ein, während XOR genau eine wahre Aussage verlangt. Besonders prüfungsrelevant ist die Subjunktion a Pfeil b: Sie ist nur falsch, wenn a wahr und b falsch ist. Ihre Kontraposition nicht b Pfeil nicht a ist stets logisch äquivalent — die Umkehrung b Pfeil a dagegen nicht! Merke dir außerdem die Verneinung der Implikation: nicht (a Pfeil b) ist äquivalent zu a und nicht b.'
  },
  {
    id: 'mathe-vl-02',
    number: 2,
    title: 'VL 02: Elementare Mengenlehre (Definition, Teilmengen, Potenzmenge, Schnitt & Vereinigung)',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 2 — Logik und Mengen',
    durationMin: 7,
    slidesPdf: 'slides/mathe/mathe-vl-02.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Den Mengenbegriff nach Georg Cantor sowie aufzählende und beschreibende Mengendarstellung sicher anwenden',
      'Leere Menge, Teilmenge (⊆), echte Teilmenge (⊂) und Mächtigkeit/Kardinalität (|M|) unterscheiden',
      'Potenzmengen P(M) vollständig aufstellen und deren Kardinalität |P(M)| = 2^|M| begründen',
      'Schnittmenge (∩) und Vereinigungsmenge (∪) formal und im Venn-Diagramm bestimmen'
    ],
    sections: [
      {
        heading: 'Vorrangregeln, Äquivalenz & Mengenbegriff (Cantor)',
        body: 'Zu Beginn wiederholt VL 2 die Äquivalenz a <=> b (wenn a <-> b wahr ist) und die Bindungsprioritäten: Negation ¬ bindet am stärksten, dann ∧ und ∨, und am schwächsten -> und <->. Danach folgt Georg Cantors berühmte Mengendefinition: „Eine Menge ist eine Zusammenfassung von bestimmten und wohlunterschiedenen Objekten unserer Anschauung oder unseres Denkens zu einem Ganzen.“ In Mengen spielen Reihenfolge und Mehrfachnennungen keine Rolle: {a, b, d, z} = {z, a, d, b}. Mengen werden aufzählend ({-5, 5}) oder beschreibend notiert: Z_gerade = {x ∈ Z | x mod 2 = 0}. Die leere Menge {} = ∅ enthält 0 Elemente (z.B. {x ∈ R | x² = -25} = ∅; in C hingegen {5i, -5i}).'
      },
      {
        heading: 'Teilmengen, Zahlenkette & Potenzmenge P(M)',
        body: 'A heißt Teilmenge von M (A ⊆ M), wenn x ∈ A => x ∈ M gilt. A ist echte Teilmenge (A ⊂ M), wenn zusätzlich mindestens ein Element in M liegt, das nicht in A ist. Die leere Menge ist Teilmenge jeder Menge (∅ ⊆ M). Für die Zahlenmengen gilt die echte Teilmengenkette N ⊂ Z ⊂ Q ⊂ R ⊂ C. Die Potenzmenge P(M) ist die Menge ALLER Teilmengen von M — inklusive ∅ und M selbst! Die Anzahl der Elemente (Mächtigkeit/Kardinalität) beträgt stets |P(M)| = 2^|M|. Beispiel: Für M = {2, 3} hat P(M) = {∅, {2}, {3}, {2, 3}} genau 2² = 4 Elemente; für A = {m, n, k} hat P(A) genau 2³ = 8 Elemente.',
        formula: 'A ⊆ M  <=>  (∀x: x ∈ A => x ∈ M)\n|P(M)| = 2^|M|   (inkl. ∅ und M!)\nN ⊂ Z ⊂ Q ⊂ R ⊂ C'
      },
      {
        heading: 'Durchschnitt (∩) & Vereinigung (∪) im Venn-Diagramm',
        body: 'Der Durchschnitt (Schnittmenge) M ∩ N = {x | x ∈ M ∧ x ∈ N} fasst alle Elemente zusammen, die in beiden Mengen enthalten sind (logisches UND). Die Vereinigungsmenge M ∪ N = {x | x ∈ M ∨ x ∈ N} enthält alle Elemente, die in mindestens einer der beiden Mengen vorkommen (logisches ODER). Beispiel mit M = {1,2,3,4}, N = {2,4,5}, A = {1,3,4}: M ∩ N = {2,4}, M ∩ N ∩ A = {4}, M ∪ N ∪ A = {1,2,3,4,5}.',
        formula: 'M ∩ N = { x | x ∈ M ∧ x ∈ N }\nM ∪ N = { x | x ∈ M ∨ x ∈ N }'
      }
    ],
    examTraps: [
      '{} ≠ {0}: Die leere Menge hat Kardinalität 0, während {0} ein Element (die Zahl 0) enthält!',
      'Bei P(M) vergessen viele ∅ oder die Menge M selbst — prüfe am Ende immer, ob genau 2^|M| Teilmengen aufgelistet sind!',
      'Elementbeziehung ∈ vs. Teilmengenbeziehung ⊆ nicht verwechseln: a ∈ {a, b} und {a} ⊆ {a, b}, aber {a} ∉ {a, b}!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 2: Elementare Mengenlehre. Nach Georg Cantor ist eine Menge eine Zusammenfassung bestimmter, wohlunterschiedener Objekte zu einem Ganzen. Deshalb sind Reihenfolge und Wiederholungen in einer Menge egal. Achte streng auf den Unterschied zwischen der leeren Menge und der Menge mit der Null: Die leere Menge hat null Elemente, die Menge mit Null hat ein Element. Besonders wichtig ist die Potenzmenge P von M, also die Menge aller Teilmengen von M. Sie enthält immer die leere Menge und M selbst und besitzt exakt 2 hoch Betrag von M Elemente. Bei den Operationen korrespondiert der Schnitt M geschnitten N direkt mit dem logischen UND, und die Vereinigung M vereinigt N mit dem logischen ODER. Vergiss außerdem nicht die echte Teilmengenkette der Zahlenmengen: N in Z in Q in R in C.'
  },
  {
    id: 'mathe-vl-03',
    number: 3,
    title: 'VL 03: Mengendifferenz, Kartesisches Produkt & Elementare Schaltalgebra (DNF/KNF)',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 3 — Mengen und Schaltalgebra',
    durationMin: 9,
    slidesPdf: 'slides/mathe/mathe-vl-03.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Differenzmenge M \\ N, Komplementärmenge, Rechengesetze und De-Morgan-Regeln für Mengen anwenden',
      'Geordnete Tupel, kartesisches Produkt M × N und Abbildungen (inkl. Logikfunktionen B^n -> B) definieren',
      'Gesetze der Schaltalgebra (inkl. Absorption & De Morgan) zum Vereinfachen von Ausdrücken nutzen',
      'Disjunktive Normalform (DNF aus Mintermen) und Konjunktive Normalform (KNF aus Maxtermen) aufstellen und Schaltungen (Halb-/Volladdierer) entwerfen'
    ],
    sections: [
      {
        heading: 'Differenz, Komplement, Mengenregeln & Kartesisches Produkt',
        body: 'Die Differenz M \\ N = {x | x ∈ M ∧ x ∉ N} („M ohne N“) entfernt alle Elemente aus M, die auch in N liegen. Ist N ⊂ M, heißt M \\ N das Komplement N̄^M. Für Mengen gelten Kommutativ-, Assoziativ-, Distributiv- und De-Morgan-Gesetze: ¬(M ∩ N) = M̄ ∪ N̄ und ¬(M ∪ N) = M̄ ∩ N̄. Bei Tupeln (m, n) ist im Gegensatz zu Mengen die Reihenfolge entscheidend: (5, 3) ≠ (3, 5) (Kino: Reihe 5 Platz 3 ≠ Reihe 3 Platz 5!). Das kartesische Produkt M × N = {(m, n) | m ∈ M ∧ n ∈ N} ist daher NICHT kommutativ (M × N ≠ N × M) und hat |M| · |N| Elemente. Eine Abbildung f: D -> M ordnet jedem x ∈ D genau ein f(x) ∈ M zu; eine Logikfunktion in n Variablen ist h: B^n -> B mit B = {0, 1}.',
        formula: 'M \\ N = {x | x ∈ M ∧ x ∉ N}   |   ¬(M ∩ N) = M̄ ∪ N̄\nM × N = {(m, n) | m ∈ M ∧ n ∈ N}   |   |M × N| = |M| · |N|'
      },
      {
        heading: 'Gesetze der Schaltalgebra & 16 binäre Logikfunktionen',
        body: 'In der Schaltalgebra steht · für Konjunktion (UND) und + für Disjunktion (ODER), wobei Punkt-vor-Strich gilt! Achtung: 1 + 1 = 1! Grundidentitäten: a·0=0, a·1=a, a·a=a, a·ā=0 sowie a+1=1, a+0=a, a+a=a, a+ā=1. Wichtig sind die 4 Absorptionsgesetze: a·(a+b)=a, a+(a·b)=a, a+ā·b=a+b und a·(ā+b)=a·b sowie De Morgan: ¬(a·b)=ā+b̄ und ¬(a+b)=ā·b̄. Für 2 binäre Variablen gibt es genau 2^(2²) = 16 binäre Logikfunktionen h0..h15, darunter NOR (h1 = ¬(a+b)), NAND (h7 = ¬(a·b)), UND (h8 = a·b), Subjunktion (h11 = a->b) und ODER (h14 = a+b).',
        formula: 'Absorption: a + a·b = a  |  a + ā·b = a + b  |  a·(ā + b) = a·b\nDe Morgan:  ¬(a · b) = ā + b̄   |   ¬(a + b) = ā · b̄\nAnzahl n-stelliger Logikfunktionen: 2^(2^n)  (für n=2: 16)'
      },
      {
        heading: 'Minterme (DNF), Maxterme (KNF) & Halbaddierer-Schaltung',
        body: 'Die 4 Minterme (Vollkonjunktionen) sind m0 = ā·b̄, m1 = ā·b, m2 = a·b̄, m3 = a·b. Satz I (DNF): Jede Logikfunktion lässt sich als Summe (Disjunktion) jener Minterme schreiben, bei denen h(a,b) = 1 ist. Die 4 Maxterme (Volldisjunktionen) sind M0 = a+b, M1 = a+b̄, M2 = ā+b, M3 = ā+b̄. Satz II (KNF): Jede Logikfunktion lässt sich als Produkt (Konjunktion) jener Maxterme schreiben, bei denen h(a,b) = 0 ist. Praxisbeispiel aus VL 3: Der Halbaddierer für zwei 1-Bit-Dualzahlen a + b = 2¹·f_over + h_sum liefert per DNF sofort h_sum(a,b) = ā·b + a·b̄ = a ⊕ b (XOR) und den Übertrag f_over(a,b) = a·b (AND).',
        formula: 'DNF: h(a,b) = Σ h(i,j)·m_k(a,b)   (1-Zeilen ablesen!)\nKNF: h(a,b) = Π (h(i,j) + M_k(a,b)) (0-Zeilen negiert ablesen!)\nHalbaddierer: h_sum = ā·b + a·b̄ = a ⊕ b   |   f_over = a · b'
      }
    ],
    examTraps: [
      'Bei der KNF werden die Variablen genau umgekehrt zu den 0-Zeilen notiert: Bei (a=1, b=0) mit h=0 ist der Maxterm (ā + b), NICHT (a + b̄)!',
      '{a, b} ≠ (a, b): Mengen sind ungeordnet, Tupel sind geordnet — und (a, b, a) ≠ (a, b)!',
      'In der Schaltalgebra gilt 1 + 1 = 1 (ODER), nicht 2 — und Punkt (·) bindet stärker als Strich (+)!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 3: Mengendifferenz, kartesisches Produkt und Schaltalgebra. Bei Mengen bedeutet M ohne N alle Elemente in M, die nicht in N liegen. Wichtig bei Tupeln: Im Gegensatz zu Mengen zählt die Reihenfolge — Reihe 5 Platz 3 ist im Kino etwas anderes als Reihe 3 Platz 5. Deshalb ist das kartesische Produkt M kreuz N im Allgemeinen nicht kommutativ. In der Schaltalgebra schreiben wir UND als Malpunkt und ODER als Plus — mit Punkt vor Strich und eins plus eins gleich eins. Besonders elegant sind die Normalformen: Für die disjunktive Normalform, kurz DNF, sammelst du alle Eins-Zeilen der Wahrheitstabelle als Minterme und verknüpfst sie mit Plus. Für die konjunktive Normalform, kurz KNF, nimmst du alle Null-Zeilen als Maxterme mit invertierten Literalen und multiplizierst sie. Damit leitet Prof. Zimmer direkt den Halbaddierer her: Summe gleich a quer mal b plus a mal b quer, also XOR, und Übertrag gleich a mal b.'
  },
  {
    id: 'mathe-vl-04',
    number: 4,
    title: 'VL 04: Zahlenmengen (ℕ bis ℂ), Widerspruchsbeweis √2 & Eulersche Formel',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 4 — Zahlen und Zahlensysteme',
    durationMin: 8,
    slidesPdf: 'slides/mathe/mathe-vl-04.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Die schrittweise Zahlbereichserweiterung N ⊂ Z ⊂ Q ⊂ R ⊂ C anhand unlösbarer Gleichungen motivieren',
      'Euklids Widerspruchsbeweis für die Irrationalität von √2 vollständig nachvollziehen',
      'Komplexe Zahlen z = x + iy in der Gaußschen Zahlenebene darstellen und Grundrechenarten (+, -, ·, /, Betrag, Konjugation) sicher ausführen',
      'Die Eulersche Formel e^{ix} = cos(x) + i·sin(x) und die Eulersche Identität e^{iπ} + 1 = 0 anwenden'
    ],
    sections: [
      {
        heading: 'Von ℕ über ℤ und ℚ nach ℝ (inkl. Widerspruchsbeweis √2)',
        body: 'Natürliche Zahlen N = {1, 2, 3, ...} (mit Null: N0 = N ∪ {0}) dienen als Kardinalzahlen (Zählen) und Ordinalzahlen (Ordnen); mengentheoretisch konstruiert als 0 = ∅, 1 = {∅}, 2 = {∅, {∅}}. Weil x + 10 = 3 in N nicht lösbar ist, erweitert man auf die ganzen Zahlen Z. Weil 2x = 1 in Z nicht lösbar ist, folgen die rationalen Zahlen Q = {p/q | p, q ∈ Z, q ≠ 0}. Doch schon die Diagonale √2 des Einheitsquadrats liegt nicht in Q! Euklids Widerspruchsbeweis: Angenommen √2 = p/q (vollständig gekürzt) => p² = 2q² => p² gerade => p = 2p̂ gerade => 4p̂² = 2q² => q² = 2p̂² => q ebenfalls gerade. Widerspruch zur teilerfremden Annahme! Zusammen mit den irrationalen Zahlen R \\ Q (√2, π, e) entstehen die reellen Zahlen R als vollständiger Zahlenstrahl.'
      },
      {
        heading: 'Komplexe Zahlen ℂ & Gaußsche Zahlenebene',
        body: 'Da für alle reellen Zahlen x² ≥ 0 gilt, hat x² + 1 = 0 keine Lösung in R. Man führt die imaginäre Einheit i mit i² = -1 ein und definiert C = {z = x + iy | x, y ∈ R} mit Realteil Re(z) = x und Imaginärteil Im(z) = y. Geometrisch entspricht z einem Punkt in der Gaußschen Zahlenebene (Reelle Achse x, Imaginäre Achse y). Die konjugiert komplexe Zahl ist z̄ = z* = x - iy (Spiegelung an der reellen Achse), der Absolutbetrag |z| = √(z · z̄) = √(x² + y²). Zur Division z1 / z2 erweitert man stets mit dem konjugiert Komplexen des Nenners z̄2, damit der Nenner reell wird (x2² + y2²).',
        formula: 'z1 · z2 = (x1x2 - y1y2) + i(x1y2 + x2y1)\nz̄ = x - iy   |   |z| = √(x² + y²)   |   1/z = (x - iy) / (x² + y²)\nRe(z) = (z + z̄) / 2   |   Im(z) = (z - z̄) / (2i)'
      },
      {
        heading: 'Eulersche Formel, Eulersche Identität & Logarithmen/Ungleichungen',
        body: 'Die berühmte Eulersche Formel verbindet Exponentialfunktion und Trigonometrie: e^{ix} = cos(x) + i·sin(x) (zentral für Signalverarbeitung, Elektrotechnik, Schwingungen & Wellen). Setzt man x = π, folgt wegen cos(π) = -1 und sin(π) = 0 die „schönste Formel der Mathematik“: e^{iπ} + 1 = 0 (verbindet e, i, π, 1, 0). Fun-Fact aus Übung 4: i = e^{iπ/2}, woraus sogar i^i = e^{-π/2} ∈ R folgt! Ergänzend aus Übung 4: Bei Ungleichungen dreht sich das Zeichen bei Multiplikation mit negativen Zahlen (Fallunterscheidung bei Betrags- und Bruchungleichungen wie |x-3|<2 oder (2+x)/(1-2x)<5!), und Logarithmen lassen sich per Basiswechsel log_a(x) = ln(x)/ln(a) umrechnen.',
        formula: 'e^{ix} = cos(x) + i·sin(x)   =>   e^{iπ} + 1 = 0\nlog_a(x) = log_b(x) / log_b(a) = ln(x) / ln(a)'
      }
    ],
    examTraps: [
      'Der Imaginärteil von z = 2 + 3i ist 3 (reelle Zahl!), NICHT 3i!',
      'Bei (a + bi)(c + di) nicht vergessen: i² = -1 dreht das Vorzeichen des b·d-Terms um!',
      'Bei Bruchungleichungen wie (2+x)/(1-2x) < 5 niemals einfach mit (1-2x) multiplizieren — Fallunterscheidung (1-2x > 0 vs. 1-2x < 0) ist Pflicht!',
      '√(x + y) ≠ √x + √y — Summen dürfen nicht unter einer Wurzel aufgespalten werden!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 4: Zahlenmengen und komplexe Zahlen. Jede Erweiterung unserer Zahlenmengen löst neue Gleichungen: Ganze Zahlen lösen x plus 10 gleich 3, rationale Zahlen lösen 2x gleich 1, reelle Zahlen schließen Lücken wie Wurzel 2, und komplexe Zahlen lösen x Quadrat plus 1 gleich 0. Beherrsche Euklids Widerspruchsbeweis für Wurzel 2 aus dem Effeff: Annahme gekürzter Bruch p durch q führt dazu, dass sowohl p als auch q gerade sind — Widerspruch! Bei komplexen Zahlen z gleich x plus i y liegt der Trick der Division immer im Erweitern mit der konjugiert komplexen Zahl x minus i y, sodass der Nenner reell als x Quadrat plus y Quadrat herauskommt. Merke dir unbedingt die Eulersche Formel e hoch i x gleich cos x plus i sin x, aus der für x gleich Pi die schönste Formel der Mathematik folgt: e hoch i Pi plus 1 gleich 0.'
  },
  {
    id: 'mathe-vl-05',
    number: 5,
    title: 'VL 05: Summen, Vollständige Induktion, Zahlensysteme & Maschinenzahlen',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 5 — Induktion & Maschinengenauigkeit',
    durationMin: 9,
    slidesPdf: 'slides/mathe/mathe-vl-05.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Summen- (Σ) und Produktzeichen (Π) inkl. Doppelsummen (entspricht verschachtelten for-Schleifen) sicher auswerten',
      'Beweise mittels Vollständiger Induktion (Verankerung + Induktionsschritt n -> n+1) für Summenformeln und Teilbarkeit durchführen',
      'Zahlen inklusive Nachkommastellen zwischen Dezimal-, Dual-, Oktal- und Hexadezimalsystem umrechnen (inkl. UNIX-Rechte)',
      'Normalisierte Gleitkommadarstellung, absoluten/relativen Fehler, Auslöschung und Maschinengenauigkeit μ = (1/2)·b^{1-p} berechnen'
    ],
    sections: [
      {
        heading: 'Summen, Produkte & Vollständige Induktion',
        body: 'Das Summenzeichen Σ_{i=1}^n x_i entspricht einer for-Schleife mit Akkumulator, eine Doppelsumme Σ_i Σ_j x_{ij} zwei geschachtelten Schleifen (vertauschbar bei endlichen Grenzen). Rechenregeln: Konstante Faktoren c dürfen vorgezogen werden, Summen termweise aufgespalten werden. Die Gaußsche Summenformel Σ_{i=1}^n i = n(n+1)/2 (für n=100: 5050) beweist man per vollständiger Induktion: (1) Induktionsverankerung für kleinstes n0 (z.B. n0 = 1) explizit prüfen; (2) Induktionsschritt n ~> n+1: unter Verwendung der Induktionsannahme (für n) zeigen, dass die Aussage auch für n+1 gilt. Weitere Klassiker aus VL 5 & Zusatzblättern: Summe der ungeraden Zahlen Σ(2i-1) = n², Kubikzahlen Σ i³ = n²(n+1)²/4 sowie Teilbarkeiten 3|(n³+2n), 7|(2^{3n}-1) und 3|(2^n + (-1)^{n+1}).',
        formula: 'Σ_{i=1}^n i = n(n+1)/2   |   Σ_{i=1}^n (2i-1) = n²   |   Σ_{i=1}^n i³ = n²(n+1)²/4\nInduktion: 1. Verankerung (n0)  ->  2. Schritt (n ~> n+1 mit Annahme)'
      },
      {
        heading: 'Stellenwertsysteme (Dual, Oktal, Hex) & Nachkommastellen',
        body: 'Allgemein gilt im Stellenwertsystem zur Basis b: Σ_{i=-k}^n a_i · b^i mit Ziffern a_i ∈ {0, ..., b-1}. Ganze Dezimalzahlen wandelt man durch wiederholte Division durch b (Reste von unten nach oben lesen). Beispiel: (189)_10 = (10111101)_2. Nachkommastellen wandelt man durch wiederholte Multiplikation mit b (Überläufe vor dem Komma von oben nach unten lesen!): (0,1)_10 ergibt im Dualsystem die unendliche periodische Darstellung (0,000110011...)_2 = (0,0 0011-Periode)_2! Hexadezimalziffern (Basis 16, 0..9, A..F) entsprechen exakt 4 Dualbits (z.B. (EB8)_16 = (1110 1011 1000)_2 = 3768_10), Oktalziffern (Basis 8) exakt 3 Dualbits — klassisch genutzt für UNIX-Dateirechte (rwx für Besitzer, Gruppe, Andere, z.B. 755_8 = 111 101 101_2).',
        formula: '(189,1)_10 = (10111101,0 0011-Periode)_2\n(EB8)_16 = 14·256 + 11·16 + 8 = (3768)_10\nUNIX: (765)_8 = (111 110 101)_2  (rwx rw- r-x)'
      },
      {
        heading: 'Maschinenzahlen, Rundungsfehler & Maschinengenauigkeit',
        body: 'Maschinenzahlen sind die exakt im Computer darstellbaren Zahlen. In der normalisierten Gleitkommadarstellung y = M · b^E mit p Mantissenstellen gilt b^{-1} ≤ |M| < 1 (erste Nachkommastelle m1 ≠ 0, z.B. 3,75 = 0,375 · 10¹). Beim Runden auf ỹ entstehen der absolute Fehler |ỹ - y| und der relative Fehler |(ỹ - y)/y|. Letzterer ist beschränkt durch die Maschinengenauigkeit μ = ε = (1/2)·b^{1-p} — das ist zugleich die kleinste positive Zahl, für die im Rechner noch 1 + ε ≠ 1 gilt! Bei ungünstiger Reihenfolge droht katastrophale Auslöschung: (0,001 + 120) - 120 liefert bei 5-stelliger Dezimalmantisse 0 statt 0,001 — ein relativer Fehler von 100 %!',
        formula: 'Normalisiert: y = M · b^E mit b^{-1} ≤ |M| < 1\nRelativer Fehler: |(ỹ - y) / y| ≤ μ = (1/2) · b^{1-p}\nBsp. Dezimal p=5: μ = 0,5 · 10^{-4} = 0,00005 (0,005%)'
      }
    ],
    examTraps: [
      'Bei der Summe Σ_{k=0}^5 π gibt es SECHS Summanden (k=0,1,2,3,4,5), also 6π — nicht 5π!',
      'Bei der Induktion im Schritt n -> n+1 muss die Induktionsannahme explizit an der richtigen Stelle eingesetzt werden!',
      '0,1 im Dezimalsystem ist im Dualsystem periodisch (0,0 0011-Periode)_2 — deshalb entstehen in Floating-Point-Rechnungen Rundungsfehler!',
      'Bei der Umwandlung von Vorkommastellen liest man Reste rückwärts (unten nach oben), bei Nachkommastellen Überläufe vorwärts (oben nach unten)!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 5: Summen, vollständige Induktion, Zahlensysteme und Maschinenzahlen. Die vollständige Induktion ist das Standard-Beweisverfahren für Aussagen über alle natürlichen Zahlen: Zuerst beweist du die Induktionsverankerung für das kleinste n, meistens n gleich 1. Danach setzt du im Induktionsschritt voraus, dass die Formel für n gilt, und leitest daraus ihre Gültigkeit für n plus 1 ab — ganz klassisch bei der Gaußschen Summenformel n mal n plus 1 halbe oder der Summe der ersten n ungeraden Zahlen gleich n Quadrat. Bei Zahlensystemen achte auf die Richtung: Vorkommastellen per fortlaufender Division und Reste von unten nach oben lesen; Nachkommastellen per Multiplikation mit der Basis und Überläufe von oben nach unten. So wird 0,1 dezimal zu einer periodischen Dualzahl. Schließlich zu Maschinenzahlen: In normalisierter Gleitkommadarstellung ist der relative Rundungsfehler durch die Maschinengenauigkeit mü gleich ein Halb mal Basis hoch eins minus p beschränkt — doch bei Addition sehr verschieden großer Zahlen wie 0,001 plus 120 minus 120 droht trotzdem 100 Prozent Fehler durch Auslöschung!'
  },
  {
    id: 'mathe-vl-06',
    number: 6,
    title: 'VL 06: Algebraische Strukturen I — Teilbarkeit, Primzahlen, Modulo & Prüfziffern',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 6 — Algebraische Strukturen',
    durationMin: 8,
    slidesPdf: 'slides/mathe/mathe-vl-06.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Teilbarkeit (c|a), Primfaktorzerlegung und Teilerfremdheit (ggT = 1) präzise anwenden',
      'Kongruenzen a ≡ b (mod m) prüfen und mit Restklassen Z/mZ sowie primen Restklassen Z*/mZ rechnen',
      'Prüfziffernverfahren (ISBN-10, EAN-13, PZN) berechnen und mathematisch auf Einzel- und Vertauschungsfehler bewerten',
      'Die Eulersche φ-Funktion, den Satz von Euler und den kleinen Satz von Fermat anwenden'
    ],
    sections: [
      {
        heading: 'Teilbarkeit, Primzahlen, Teilerfremdheit & Modulo',
        body: 'Eine ganze Zahl a heißt teilbar durch c ∈ N (Notation c|a), wenn es ein m ∈ Z gibt mit a = m·c. Eine Primzahl ist eine natürliche Zahl > 1, die nur durch 1 und sich selbst teilbar ist (2, 3, 5, 7, 11, 13, ... — 1 ist KEINE Primzahl!). Jede natürliche Zahl > 1 lässt sich bis auf die Reihenfolge eindeutig in Primfaktoren zerlegen. Zwei Zahlen heißen teilerfremd, wenn ihr einziger gemeinsamer Teiler 1 ist (z.B. 10 = 2·5 und 21 = 3·7). Bei Division mit Rest gilt a = p·m + r mit 0 ≤ r < m (r = a mod m, p = a div m). Zwei Zahlen a, b sind kongruent modulo m (a ≡ b (mod m)), wenn m | (a - b). Wichtig bei negativen Zahlen: -61 mod 5 = 4 (denn -61 = -13·5 + 4)! Kongruenzen sind verträglich mit Addition und Multiplikation.',
        formula: 'a ≡ b (mod m)  <=>  m | (a - b)\n(a1 + a2) mod m = ((a1 mod m) + (a2 mod m)) mod m\n-61 ≡ 4 (mod 5), da -61 - 4 = -65 = -13 · 5'
      },
      {
        heading: 'Restklassen ℤ/mℤ, Prime Restklassen ℤ*/mℤ & Satz von Euler',
        body: 'Alle Zahlen mit demselben Rest r bei Division durch m bilden die Restklasse [r]. Die Menge aller Restklassen modulo m ist Z/mZ = {0, 1, ..., m-1}. Wählt man daraus nur die zu m teilerfremden Elemente aus, erhält man die prime Restklassengruppe Z*/mZ = {b ∈ Z/mZ | ggT(b, m) = 1}. Beispiele: Z*/4Z = {1, 3}, Z*/6Z = {1, 5}, Z*/10Z = {1, 3, 7, 9}. Ist m = p eine Primzahl, so gilt Z*/pZ = {1, ..., p-1}. Die Mächtigkeit |Z*/mZ| = φ(m) ist die Eulersche φ-Funktion (für Primzahl p gilt φ(p) = p - 1). Der Satz von Euler (Basis für RSA) lautet: n^{φ(m)} ≡ 1 (mod m) für ggT(n, m) = 1. Für Primzahl p ergibt sich sofort der kleine Satz von Fermat: n^{p-1} ≡ 1 (mod p) bzw. (n^p - n) mod p = 0.',
        formula: 'Z*/mZ = { b ∈ Z/mZ | ggT(b, m) = 1 }   |   |Z*/mZ| = φ(m)\nEuler:  n^{φ(m)} ≡ 1 (mod m)   (für ggT(n,m)=1)\nFermat (p prim):  n^{p-1} ≡ 1 (mod p)  bzw.  n^p ≡ n (mod p)'
      },
      {
        heading: 'Hashfunktionen & Prüfziffern (ISBN-10, EAN-13, PZN)',
        body: 'Modulo-Rechnung steckt in Hashfunktionen (z.B. h(Name) = Σ c_i mod 9) und Prüfziffern der Form Σ g_i·A_i + y ≡ 0 (mod m). Bewertungssatz aus VL 6: (1) Einzelfehler an Stelle j werden genau dann sicher erkannt, wenn das Gewicht g_j ∈ Z*/mZ liegt (also ggT(g_j, m) = 1). (2) Vertauschungsfehler an den Stellen j und l werden genau dann sicher erkannt, wenn die Gewichtsdifferenz (g_j - g_l) ∈ Z*/mZ liegt! Bei der ISBN-10 (Modul m = 11, prim, Gewichte 10..2) liegen ALLE Gewichte und ALLE Differenzen in Z*/11Z = {1..10} -> alle Einzel- UND Vertauschungsfehler werden erkannt! Bei der EAN-13 (Modul m = 10, Gewichte abwechselnd 1 und 3) liegen 1 und 3 in Z*/10Z = {1,3,7,9} -> alle Einzelfehler erkannt; aber |3 - 1| = 2 ∉ Z*/10Z -> NICHT alle Vertauschungsfehler werden erkannt (z.B. wenn |A_j - A_{j+1}| = 5)!',
        formula: 'ISBN-10: 10A + 9B + 8C + 7D + 6E + 5F + 4G + 3H + 2I + y ≡ 0 (mod 11)\nEAN-13:  A + 3B + C + 3D + ... + 3L + y ≡ 0 (mod 10)\nPZN-7:   2A + 3B + 4C + 5D + 6E + 7F - y ≡ 0 (mod 11)'
      }
    ],
    examTraps: [
      'Achtung bei negativen Zahlen modulo m: Der Rest liegt immer in {0, ..., m-1}! Also -61 mod 5 = 4 (NICHT -1)!',
      '1 ist KEINE Primzahl — die kleinste Primzahl ist 2!',
      'Bei EAN-13 (mod 10) werden zwar ALLE Einzelfehler erkannt (da 1, 3 ∈ Z*/10Z), aber NICHT alle Vertauschungsfehler (da 3 - 1 = 2 ∉ Z*/10Z)!',
      'Bei der PZN steht in der Prüfbedingung MINUS y (- y ≡ 0 mod 11), bei ISBN und EAN PLUS y (+ y ≡ 0)!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 6: Teilbarkeit, Modulo und Prüfziffern. Zwei Zahlen a und b sind kongruent modulo m, wenn ihre Differenz durch m teilbar ist. Achte bei negativen Zahlen darauf, dass der kanonische Rest immer positiv zwischen 0 und m minus 1 liegt — minus 61 mod 5 ist also 4, nicht minus 1! Ein absoluter Prüfungsfavorit bei Prof. Zimmer sind die primen Restklassen Z Stern durch m Z — alle Reste, die zu m teilerfremd sind. Ihre Anzahl ist die Eulersche Phi-Funktion. Damit bewertest du jedes Prüfziffernverfahren in Sekunden: Einzelfehler an Position j werden genau dann immer erkannt, wenn das Gewicht g_j teilerfremd zum Modul ist. Vertauschungsfehler genau dann, wenn die Differenz zweier Gewichte teilerfremd zum Modul ist. Bei der ISBN-10 mit Primzahlmodul 11 klappt beides zu 100 Prozent; bei der EAN-13 mit Modul 10 ist die Differenz 3 minus 1 gleich 2 nicht teilerfremd zu 10, sodass Zahlendreher mit Differenz 5 unerkannt bleiben!'
  },
  {
    id: 'mathe-vl-07',
    number: 7,
    title: 'VL 07: Gruppen, Ringe, Körper (Galois-Felder), Euklid, Chinesischer Restsatz & Relationen',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 7 — Algebraische Strukturen & Relationen',
    durationMin: 10,
    slidesPdf: 'slides/mathe/mathe-vl-07.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Gruppen, abelsche Gruppen, Ringe (kommutative Ringe mit 1), Körper und endliche Galois-Felder GF(p) exakt definieren und an Beispielen prüfen',
      'Den Euklidischen Algorithmus zur rekursiven Berechnung von ggT(a, b) sicher anwenden',
      'Systeme simultaner Kongruenzen mit dem Chinesischen Restsatz (Kochrezept) lösen',
      'Binäre Relationen, Umkehrrelation, Verkettung sowie Äquivalenz- und Ordnungsrelationen unterscheiden'
    ],
    sections: [
      {
        heading: 'Gruppen, Ringe, Körper & Galois-Felder',
        body: 'Eine Gruppe (G, ∘) ist eine nichtleere Menge mit innerer Verknüpfung ∘: G×G -> G, für die (1) Assoziativität, (2) neutrales Element e und (3) zu jedem a ein Inverses a^{-1} gelten. Kommt (4) Kommutativität hinzu, heißt sie abelsche Gruppe. Beispiele: (Z, +), (Q, +), (Q\\{0}, ·), (Z/mZ, +) sind abelsche Gruppen; (Z\\{0}, ·) ist KEINE Gruppe (z.B. hat 2 kein ganzzahliges Inverses!). Nicht-abelsches Beispiel aus der Vorlesung: Die Symmetriegruppe des gleichseitigen Dreiecks (6 Elemente: id, d120, d240, sA, sB, sC). Ein Ring (R, +, ·) hat eine abelsche Gruppe (R, +), eine assoziative Multiplikation und Distributivgesetze; mit Kommutativität von · und neutraler 1 heißt er kommutativer Ring mit Eins (z.B. Z, Z/mZ, Polynomring K[x]). Ein Körper (K, +, ·) verlangt ZUSÄTZLICH, dass (K\\{0}, ·) eine abelsche Gruppe ist (jedes Element ≠ 0 besitzt ein multiplikatives Inverses!). Endliche Körper heißen Galois-Felder: (Z/mZ, +, ·) ist genau dann ein Körper GF(m), wenn m eine Primzahl ist (z.B. GF(2) = ({0,1}, +, ·)).',
        formula: 'Gruppe: Abgeschlossen, Assoziativ, Neutral e, Inverses a^{-1}\nRing: (R,+) abelsche Gruppe, · assoziativ, Distributivgesetz\nKörper: (K,+) abelsche Gruppe, (K\\{0},·) abelsche Gruppe, Distributiv\nZ/mZ ist genau dann ein Körper (Galois-Feld), wenn m prim ist!'
      },
      {
        heading: 'Euklidischer Algorithmus & Chinesischer Restsatz (CRS)',
        body: 'Der Euklidische Algorithmus berechnet ggT(a, b) durch wiederholte Division mit Rest r_{i+1} = r_{i-1} mod r_i wegen ggT(r_{i-1}, r_i) = ggT(r_i, r_{i+1}), bis der Rest 0 entsteht — der letzte Rest ≠ 0 ist der ggT (Beispiel VL 7: 89 = 4·18+17, 18 = 1·17+1, 17 = 17·1+0 => ggT(89,18) = 1). Der Chinesische Restsatz löst simultane Kongruenzen x ≡ p_i (mod m_i) eindeutig in Z/mZ mit m = Π m_i, WENN alle Module m_i paarweise teilerfremd sind! Kochrezept (Gummibärchen-Beispiel: x ≡ 1 mod 3, x ≡ 2 mod 7, x ≡ 5 mod 11): (1) m = 3·7·11 = 231 und M_i = m / m_i (77, 33, 21); (2) multiplikative Inverse M_i^{-1} mod m_i bestimmen (2, 3, 10); (3) x = (Σ p_i · M_i · M_i^{-1}) mod m = (1·77·2 + 2·33·3 + 5·21·10) mod 231 = 1402 mod 231 = 16.',
        formula: 'ggT(a, b) = ggT(b, a mod b)   |   kgV(a, b) = |a·b| / ggT(a, b)\nCRS: x ≡ Σ (p_i · M_i · M_i^{-1}) (mod m),  M_i = m / m_i'
      },
      {
        heading: 'Relationen: Umkehrrelation, Verkettung, Äquivalenz & Ordnung',
        body: 'Eine binäre Relation R ⊆ M × N (allgemein n-stellig R ⊆ M1×...×Mn — mathematische Basis relationaler Datenbanktabellen!) beschreibt Beziehungen als Paare. Umkehrrelation: R^{-1} = {(n, m) | (m, n) ∈ R}. Verkettung (Join): R1 ∘ R2 = {(m1, m3) | ∃m2: (m1,m2)∈R1 ∧ (m2,m3)∈R2} (z.B. Stadt->Kreis verkettet mit Kreis->Landrat ergibt Stadt->Landrat). Eigenschaften einer Relation R auf M: reflexiv ((m,m)∈R), symmetrisch (mRn => nRm), antisymmetrisch (mRn ∧ nRm => m=n), asymmetrisch (mRn => ¬(nRm)), transitiv (mRn ∧ nRl => mRl). Eine Äquivalenzrelation ist reflexiv, symmetrisch und transitiv und zerlegt M in disjunkte Äquivalenzklassen [m0]. Eine Ordnungsrelation ist reflexiv, antisymmetrisch und transitiv (z.B. ≤ oder ≥ auf N).',
        formula: 'Äquivalenzrelation = reflexiv + symmetrisch + transitiv\nOrdnungsrelation   = reflexiv + antisymmetrisch + transitiv'
      }
    ],
    examTraps: [
      'Worin liegt der Unterschied zwischen kommutativem Ring mit 1 (wie Z) und Körper (wie Q)? Im Körper hat JEDES Element ≠ 0 ein multiplikatives Inverses!',
      'Z/4Z oder Z/6Z sind KEINE Körper (2 hat mod 4 und mod 6 kein Inverses), weil 4 und 6 keine Primzahlen sind!',
      'Der Chinesische Restsatz garantiert nur bei PAARWEISE TEILERFREMDEN Modulen eine eindeutige Lösung in Z/mZ!',
      'Asymmetrisch vs. Antisymmetrisch: Bei Antisymmetrie sind (m,m)-Schleifen erlaubt (≤ ist antisymmetrisch); bei Asymmetrie sind (m,m) verboten (< ist asymmetrisch)!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 7: Algebraische Strukturen und Relationen. Merke dir die Hierarchie: Eine Gruppe braucht Abgeschlossenheit, Assoziativität, neutrales Element und Inverse — mit Kommutativität ist sie abelsch. Ein Ring besitzt Addition als abelsche Gruppe plus assoziative Multiplikation und Distributivgesetz. Ein Körper legt die Messlatte noch höher: Jedes Element außer Null braucht zusätzlich ein multiplikatives Inverses! Genau deshalb ist Z nur ein kommutativer Ring mit Eins, während Z modulo p genau dann ein endlicher Körper — ein Galois-Feld — ist, wenn p eine Primzahl ist. Beim Chinesischen Restsatz prüfst du zuerst, ob alle Module paarweise teilerfremd sind, berechnest die Teilprodukte M_i, ihre modularen Inversen und summierst p_i mal M_i mal Inverses modulo Gesamtprodukt. Im zweiten Teil merkst du dir das entscheidende Paar: Äquivalenzrelation gleich reflexiv, symmetrisch, transitiv; Ordnungsrelation gleich reflexiv, antisymmetrisch, transitiv!'
  },
  {
    id: 'mathe-vl-08',
    number: 8,
    title: 'VL 08: Relationales Datenmodell (SQL), Funktionen & Differentialrechnung',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 8 — Relationen und Funktionen',
    durationMin: 9,
    slidesPdf: 'slides/mathe/mathe-vl-08.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'ER-Diagramme (1:n) als mathematische Relationen (Tabellen) modellieren und SELECT, PROJ sowie Verkettung (INNER JOIN) in SQL formulieren',
      'Definitionsmenge, Wertemenge, Bildmenge, Graph sowie Injektivität, Surjektivität, Bijektivität und Umkehrfunktionen prüfen',
      'Elementare Funktionstypen (linear/affin, Polynome, rational, Exponential, trigonometrisch) und Symmetrien erkennen',
      'Ableitungen über Differentialquotient, Produkt-, Quotienten- und Kettenregel bilden und Extrema/Sattelpunkte klassifizieren'
    ],
    sections: [
      {
        heading: 'Relationales Datenmodell: ER-Diagramm, SELECT, PROJ & JOIN',
        body: 'In VL 8 überträgt Prof. Zimmer Relationen direkt in die Informatik: Eine 1:n-Beziehung (AccountManager betreut Kunde) wird zu Tabellen R_AccMgr ⊆ N × CHAR(30) × CHAR(30) und R_Customer ⊆ N × CHAR(30) × CHAR(30) × N. Drei Grundoperationen der relationalen Algebra: (1) Selektion SELECT_Bedingung(R) wählt Zeilen aus (SQL: WHERE); (2) Verkettung R_Customer[PersonalNr, PersonalNr]R_AccMgr verbindet Tabellen über gemeinsame Schlüssel (SQL: INNER JOIN ... ON); (3) Projektion PROJ_Spalten(...) wählt Spalten aus (SQL: SELECT spalte1, spalte2).'
      },
      {
        heading: 'Funktionen: Injektiv, Surjektiv, Bijektiv & Umkehrfunktion',
        body: 'Eine Abbildung (Funktion) f: D -> M ordnet jedem x ∈ D genau ein f(x) ∈ M zu. D ist Definitionsbereich, M Wertebereich, f(D) = {f(x) | x ∈ D} Bildmenge, G = {(x, f(x))} Funktionsgraph und f^{-1}({y}) Urbildmenge. Eigenschaften (abhängig von D UND M!): Surjektiv: jedes y ∈ M wird von mind. einem Pfeil getroffen (f(D) = M). Injektiv: verschiedene x haben verschiedene Bilder (f(x) = f(x\') => x = x\', höchstens ein Pfeil pro Zielwert). Bijektiv (1:1-Abbildung): injektiv UND surjektiv — genau dann existiert eine Umkehrfunktion f^{-1} (graphisch: Spiegelung an der Winkelhalbierenden y = x). Beispiel: f(x) = 5x ist auf R -> R bijektiv, auf N -> N aber nur injektiv (nicht surjektiv, da 1 kein Bild hat)!',
        formula: 'Injektiv:  f(x) = f(x\') => x = x\'\nSurjektiv: f(D) = M   (∀y ∈ M ∃x ∈ D: f(x) = y)\nBijektiv:  injektiv ∧ surjektiv  <=>  Umkehrfunktion f^{-1} existiert'
      },
      {
        heading: 'Reelle Funktionen, Ableitungsregeln, Extrema & Symmetrie',
        body: 'Streng genommen ist f(x) = mx + b eine affine Funktion (linear nur für b = 0). Wichtige Ableitungen: (x^n)\' = n·x^{n-1}, (1/x)\' = -1/x², (√x)\' = 1/(2√x), (ln x)\' = 1/x, (e^x)\' = e^x, (a^x)\' = a^x·ln(a) („schmutziger Trick“: a^x = e^{x ln a}), (sin x)\' = cos x, (cos x)\' = -sin x, (tan x)\' = 1/cos²x = 1 + tan²x. Regeln: Produktregel (gh)\' = g\'h + gh\', Quotientenregel (g/h)\' = (g\'h - gh\')/h², Kettenregel (g(h(x)))\' = g\'(h(x))·h\'(x) (z.B. Sigmoid-Funktion: σ\'(x) = σ(x)(1 - σ(x))). Extrema: f\'(x0)=0 & f\'\'(x0)<0 => Maximum; f\'\'(x0)>0 => Minimum; f\'=f\'\'=0 & f\'\'\'≠0 => Sattelpunkt. Symmetrie: f(-x)=f(x) achsensymmetrisch (y-Achse), f(-x)=-f(x) punktsymmetrisch (Ursprung).',
        formula: 'f\'(x) = lim_{h->0} (f(x+h) - f(x)) / h\n(g·h)\' = g\'h + gh\'  |  (g/h)\' = (g\'h - gh\') / h²  |  (g(h))\' = g\'(h)·h\'\nSteigungswinkel: tan(α) = f\'(x)  (100% Steigung <=> 45°!)'
      }
    ],
    examTraps: [
      'Injektivität/Surjektivität hängen IMMER von Definitions- und Zielmenge ab! f(x) = x^4 ist auf R -> R≥0 surjektiv aber nicht injektiv, auf N -> N dagegen injektiv aber nicht surjektiv!',
      'f(x) = mx + b heißt streng genommen AFFINE Funktion (nur für b = 0 wirklich linear)!',
      '100 % Steigung auf einem Verkehrsschild entspricht tan(α) = 1 => α = 45° (NICHT 90°!), 12 % entspricht arctan(0,12) ≈ 6,84°!',
      'Bei der Quotientenregel das MINUS im Zähler beachten: (g\'h - gh\') / h² — Reihenfolge nicht vertauschen!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 8: Relationen in Datenbanken, Funktionen und Ableitungen. Datenbanktabellen sind mathematisch gesehen nichts anderes als Teilmengen kartesischer Produkte. SQL übersetzt dabei drei Grundoperationen: WHERE entspricht der Selektion, INNER JOIN der Verkettung und SELECT der Projektion. Bei Funktionen musst du die Begriffe injektiv, surjektiv und bijektiv bombenfest unterscheiden — und immer genau auf Definitions- und Zielmenge schauen! Die Funktion 5x ist von R nach R bijektiv, aber von N nach N nur injektiv, weil Zahlen wie 1 oder 2 nie getroffen werden. Im Analysis-Teil sind Produkt-, Quotienten- und Kettenregel deine wichtigsten Werkzeuge — denk besonders an die Ableitung von a hoch x gleich a hoch x mal ln a und an das Verkehrsschild-Beispiel aus der Übung: 100 Prozent Steigung sind 45 Grad, nicht 90 Grad!'
  },
  {
    id: 'mathe-vl-09',
    number: 9,
    title: 'VL 09: Folgen, ε-Konvergenz, Reihen, Periodenbrüche & Konvergenzkriterien',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 9 — Folgen und Reihen und ihre Anwendungen',
    durationMin: 10,
    slidesPdf: 'slides/mathe/mathe-vl-09.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Explizite und rekursive Bildungsgesetze (arithmetisch, geometrisch, Fibonacci, linearer Kongruenzgenerator) aufstellen',
      'Monotonie, Beschränktheit und die formale ε-Konvergenzdefinition („ε-Schlauch“) sicher beherrschen',
      'Grenzwerte von Folgen und geometrischen Reihen (s_n und s = a1/(1-q)) berechnen sowie periodische Dezimalzahlen als Bruch schreiben',
      'Harmonische Reihe, Basler Problem (π²/6), absolute Konvergenz, Majoranten- und Quotientenkriterium anwenden'
    ],
    sections: [
      {
        heading: 'Folgen, Monotonie, Beschränktheit & ε-Konvergenz (Klausur-Favorit!)',
        body: 'Eine Folge a: N -> R (oder C) ordnet jeder natürlichen Zahl ein Folgenglied a_n zu. Beispiele: a_n = 2n-1, alternierend (-1)^n, rekursiv Fibonacci (a1=1, a2=1, a_n = a_{n-1} + a_{n-2}). Eine Folge heißt monoton steigend (a_n ≤ a_{n+1}), streng monoton steigend (a_n < a_{n+1}), beschränkt (S_u ≤ a_n ≤ S_o). Die absolut klausurrelevante Definition der Konvergenz (der „ε-Schlauch“): Eine Folge a_n konvergiert gegen α ∈ R, wenn es zu jedem noch so kleinen ε > 0 einen Index n0 ∈ N gibt, sodass alle Folgenglieder mit n > n0 im Intervall (α-ε, α+ε) liegen: ∀ε > 0 ∃n0 ∈ N ∀n > n0: |a_n - α| < ε. Jede konvergente Folge hat einen eindeutigen Grenzwert und ist beschränkt; nicht konvergente Folgen heißen divergent. Grenzwertrechenregeln gelten für Summen, Differenzen, Produkte, Quotienten (β ≠ 0) und Skalarfaktoren.',
        formula: 'Konvergenz (ε-Schlauch):  ∀ε > 0  ∃n0 ∈ N  ∀n > n0 :  |a_n - α| < ε\nArithmetische Folge:  a_n = a1 + (n-1)·d   (a_n - a_{n-1} = d)\nGeometrische Folge:   a_n = a1 · q^{n-1}   (a_n / a_{n-1} = q)'
      },
      {
        heading: 'Unendliche Reihen, Geometrische Reihe & Periodische Dezimalzahlen',
        body: 'Eine Reihe Σ_{k=1}^∞ a_k ist die Folge ihrer Partialsummen s_n = Σ_{k=1}^n a_k. Konvergiert s_n -> s, ist s der Reihenwert. Für die geometrische Reihe gilt (Beweis durch s_n - q·s_n — kam schon in Klausuren vor!): s_n = a1 · (1 - q^n)/(1 - q) für q ≠ 1. Für |q| < 1 folgt lim s_n = a1 / (1 - q)! Klassische Werte: Σ_{n=0}^∞ (1/2)^n = 2, Σ_{n=0}^∞ (1/3)^n = 3/2, Σ_{n=0}^∞ 1/n! = e. Dagegen DIVERGIERT die harmonische Reihe Σ 1/n, während das Basler Problem Σ_{n=1}^∞ 1/n² = π²/6 konvergiert (Eulers Beweis über Taylor-Reihe und Nullstellenprodukt von sin(x)/x im Zusatzmaterial!). Anwendung: Jede periodische Dezimalzahl ist eine geometrische Reihe! Beispiel VL 9: 4,7 12-Periode = 4,7 + 0,012 · Σ (1/100)^k = 4,7 + 12/990 = 311/66; und 0,9-Periode = 1.',
        formula: 'Geometrische Partialsumme:  s_n = a1 · (1 - q^n) / (1 - q)   (q ≠ 1)\nGeometrische Reihe (|q|<1): Σ_{k=0}^∞ a1·q^k = a1 / (1 - q)\nArithmetische Partialsumme: s_n = (n/2) · (a1 + a_n)\nBasler Problem: Σ_{n=1}^∞ (1/n²) = π²/6   |   Σ_{n=0}^∞ (1/n!) = e'
      },
      {
        heading: 'Konvergenzkriterien für Reihen',
        body: 'Um ohne explizite Formel zu prüfen, ob eine Reihe konvergiert, nutzt man Konvergenzkriterien: (1) Absolute Konvergenz: Konvergiert Σ |a_i|, dann konvergiert auch Σ a_i selbst. (2) Majorantenkriterium: Gibt es eine konvergente Reihe Σ A_i mit |a_i| ≤ A_i ab einem i0, konvergiert auch Σ a_i. (3) Quotientenkriterium: Gilt lim_{i->∞} |a_{i+1} / a_i| = q < 1, dann konvergiert Σ a_i (für q > 1 divergiert sie; bei q = 1 keine Aussage!). Weitere genannte Kriterien: Wurzel-, Leibniz- und Integralkriterium. Praxisbezug: Zins- und Rentenrechnung!',
        formula: 'Quotientenkriterium:  lim_{i->∞} |a_{i+1} / a_i| = q < 1  =>  konvergent\nMajorante: |a_i| ≤ A_i  ∧  Σ A_i konv.  =>  Σ a_i konv.'
      }
    ],
    examTraps: [
      'In nahezu JEDER Klausur kommt die formale ε-Konvergenzdefinition oder eine geometrische Reihe / periodische Dezimalzahl vor!',
      'Notwendige Bedingung a_n -> 0 reicht NICHT für Reihenkonvergenz: Bei der harmonischen Reihe gilt 1/n -> 0, aber Σ 1/n divergiert!',
      'Achte beim Startindex der geometrischen Reihe! Σ_{n=0}^∞ q^n = 1/(1-q), aber Σ_{n=1}^∞ q^n = q/(1-q) (erster Term a1 = q)!',
      'Beim Quotientenkriterium liefert q = 1 KEINE Aussage (sowohl Σ 1/n als auch Σ 1/n² haben q = 1)!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 9: Folgen und Reihen — laut Vorlesungsnotizen ein absoluter Klausur-Dauerbrenner! Lern die formale Konvergenzdefinition mit dem Epsilon-Schlauch wortwörtlich auswendig: Für jedes Epsilon größer 0 existiert ein n Null in N, sodass für alle n größer n Null der Betrag von a_n minus Alpha kleiner Epsilon ist. Zweiter Pflichtbaustein ist die geometrische Reihe: Merk dir unbedingt die Herleitung der Partialsumme s_n minus q mal s_n gleich a1 mal 1 minus q hoch n — die kam schon exakt so in einer Klausur dran! Für Betrag von q kleiner 1 konvergiert die Reihe gegen a1 durch 1 minus q. Damit wandelst du jede periodische Dezimalzahl wie 4,7 Periode 12 sicher in einen exakten Bruch um. Und vergiss nicht den Klassiker: Die harmonische Reihe Summe 1 durch n divergiert, während das Basler Problem Summe 1 durch n Quadrat gegen Pi Quadrat Sechstel konvergiert!'
  },
  {
    id: 'mathe-vl-10',
    number: 10,
    title: 'VL 10: Kombinatorik — Summen-/Produktregel, Permutationen, Kombinationen & Binomischer Lehrsatz',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 10 — Kombinatorik',
    durationMin: 8,
    slidesPdf: 'slides/mathe/mathe-vl-10.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Summenregel (disjunkte Mengen), Inklusions-Exklusions-Prinzip (nicht-disjunkte Mengen) und Produktregel sicher unterscheiden',
      'Alle vier Fälle des kombinatorischen Urnenmodells (mit/ohne Reihenfolge, mit/ohne Zurücklegen) fehlerfrei zuordnen',
      'Binomialkoeffizienten (n über k) berechnen und Identitäten wie das Pascalsche Dreieck nachweisen',
      'Den Binomischen Lehrsatz (a + b)^n = Σ (n über k) a^{n-k} b^k anwenden'
    ],
    sections: [
      {
        heading: 'Summenregel, Inklusion-Exklusion & Produktregel',
        body: 'Die Kombinatorik zählt Anordnungs- und Auswahlmöglichkeiten und bildet das Fundament der Wahrscheinlichkeitsrechnung (Lotto 6 aus 49, Zauberwürfel, Passworträume, Geburtstagsparadoxon). Summenregel (disjunkte Mengen M_i ∩ M_j = ∅): |M1 ∪ ... ∪ Mp| = Σ |M_i| (z.B. 50 WI + 75 MB = 125 Studierende). Sind Mengen NICHT disjunkt, gilt das Inklusions-Exklusions-Prinzip: |M1 ∪ M2| = |M1| + |M2| - |M1 ∩ M2| (für 3 Mengen: + Einzelmengen - paarweise Schnitte + Dreifachschnitt!). Damit entlarvt man in Übung 6 eine unseriöse Studie: 55% + 83% - 35% = 103% > 100%! Produktregel (mehrstufiger Entscheidungsprozess): |M1 × ... × Mp| = Π |M_i| (z.B. 5-stellige Hex-Zahlen: 16^5 = 1.048.576; 5 Wege × 3 Wege = 15 Routen).',
        formula: 'Summenregel (disjunkt):  |M1 ∪ M2| = |M1| + |M2|\nInklusion-Exklusion:     |M1 ∪ M2| = |M1| + |M2| - |M1 ∩ M2|\nProduktregel:            |M1 × ... × Mp| = n1 · n2 · ... · np'
      },
      {
        heading: 'Die 4-Felder-Tabelle: Permutationen & Kombinationen',
        body: 'Entscheidend sind zwei Fragen: (1) Spielt die Reihenfolge eine Rolle? (2) Dürfen Elemente mehrfach gewählt werden (mit Zurücklegen)? Ohne Zurücklegen, MIT Reihenfolge (k-Permutation / Variation): P(n, k) = n! / (n - k)! (z.B. 3 Ämter aus 8 Personen: 8·7·6 = 336; Sonderfall k = n: Permutation P(n,n) = n!). Mit Zurücklegen, MIT Reihenfolge: n^k (z.B. 5 Kleinbuchstaben-Passwort: 26^5). Ohne Zurücklegen, OHNE Reihenfolge (Kombination / k-elementige Teilmengen): Binomialkoeffizient C(n, k) = (n über k) = n! / (k!·(n-k)!) (z.B. 2er-Team aus 4 Personen: 6; Stichprobe 8 aus 15 Bildschirmen). Mit Zurücklegen, OHNE Reihenfolge: ((n + k - 1) über k).',
        formula: 'Ohne Z., MIT R. (k-Perm.):   P(n,k) = n! / (n - k)!   (n! für k=n)\nMit Z.,  MIT R.:             n^k\nOhne Z., OHNE R. (Komb.):    (n über k) = n! / (k! · (n - k)!)\nMit Z.,  OHNE R.:            (n + k - 1 über k)'
      },
      {
        heading: 'Binomialkoeffizienten & Binomischer Lehrsatz',
        body: 'Binomialkoeffizienten erfüllen die Symmetrie (n über k) = (n über n-k) sowie die Pascalsche Additionsregel (n über k) + (n über k-1) = (n+1 über k). Der Binomische Lehrsatz entwickelt beliebige Potenzen: (a + b)^n = Σ_{k=0}^n (n über k) a^{n-k} b^k. Setzt man a = b = 1, folgt sofort die Anzahl aller Teilmengen einer n-elementigen Menge: Σ_{k=0}^n (n über k) = (1 + 1)^n = 2^n! Beispiel aus VL 10: (5x + 2y)^3 = 125x³ + 150x²y + 60xy² + 8y³.',
        formula: '(a + b)^n = Σ_{k=0}^n (n über k) · a^{n-k} · b^k\n(n über k) + (n über k-1) = (n+1 über k)   |   Σ_{k=0}^n (n über k) = 2^n'
      }
    ],
    examTraps: [
      'Unterscheide sauber: „Moderator und Protokollführer aus 10 Personen“ hat unterschiedliche Rollen -> MIT Reihenfolge (10·9 = 90), NICHT (10 über 2) = 45!',
      'Bei „4 Großbuchstaben + genau 1 Ziffer“ an beliebiger Stelle nicht vergessen, die 5 möglichen Positionen der Ziffer mitzumultiplizieren: 5 · 10 · 26^4!',
      'Stichproben-Typ „genau 3 defekte von 4 bei Stichprobe 8 aus 15“: (4 über 3) · (11 über 5) — die gesunden Geräte aus den restlichen 11 wählen!',
      'Bei nicht-disjunkten Mengen niemals einfach addieren — immer den Schnitt abziehen (Inklusion-Exklusion)!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 10: Kombinatorik. Dein Erfolgsrezept für jede Zählaufgabe sind genau zwei Fragen: Erstens, spielt die Reihenfolge eine Rolle? Zweitens, ist Zurücklegen erlaubt? Mit diesen beiden Fragen landest du sofort im richtigen Feld der Vier-Felder-Tabelle: Mit Reihenfolge und mit Zurücklegen ist n hoch k. Mit Reihenfolge ohne Zurücklegen ist die k-Permutation n Fakultät durch n minus k Fakultät — und für alle n Objekte einfach n Fakultät. Ohne Reihenfolge und ohne Zurücklegen gilt der Binomialkoeffizient n über k, also wie viele k-elementige Teilmengen es gibt. Und ohne Reihenfolge mit Zurücklegen gilt n plus k minus 1 über k. Vergiss außerdem nicht das Inklusions-Exklusions-Prinzip für überlappende Mengen sowie den Binomischen Lehrsatz, der nebenbei elegant beweist, warum die Potenzmenge genau 2 hoch n Elemente hat!'
  },
  {
    id: 'mathe-vl-11',
    number: 11,
    title: 'VL 11: Rekursionen, O-Notation (Landau) & Laufzeitanalyse von Algorithmen',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 11 — Rekursionen und Algorithmen',
    durationMin: 10,
    slidesPdf: 'slides/mathe/mathe-vl-11.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Rekursionen k-ter Ordnung, autonome Rekursionen (Iterationen wie Heron) und lineare (in-)homogene Rekursionen 1. Ordnung lösen',
      'Die formale Landau-Definition τ_n ∈ O(θ_n) sowie die Hierarchie der Wachstumsklassen sicher anwenden',
      'Laufzeiten konkreter Algorithmen (Lineare vs. Binäre Suche, iterative Fakultät, Mergesort, Selection Sort, Türme von Hanoi) mathematisch herleiten',
      'Praktische Auswirkungen polynomialer vs. exponentieller Komplexität quantitativ bewerten'
    ],
    sections: [
      {
        heading: 'Rekursionen, Iteration (Heron) & Lineare Rekursion 1. Ordnung',
        body: 'Bei einer Rekursion k-ter Ordnung hängt a_n von n und k Vorgängern ab: a_n = f(n, a_{n-1}, ..., a_{n-k}); mit k Anfangsbedingungen ist die Lösung eindeutig. Hängt a_n nicht explizit von n ab, heißt sie autonom; eine autonome Rekursion 1. Ordnung a_n = f(a_{n-1}) heißt Iteration (z.B. linearer Kongruenzgenerator oder das Heron-Verfahren a_n = 1/2·(a_{n-1} + x/a_{n-1}), das gegen √x konvergiert!). Eine lineare Rekursion 1. Ordnung mit konstanten Koeffizienten a_n = γ·a_{n-1} + δ (homogen für δ = 0 -> Lösung a_n = γ^n·a0, z.B. Zinseszins 1,04^n·2500) besitzt für γ ≠ 1 die exakte geschlossene Lösung a_n = a0·γ^n + δ·(1 - γ^n)/(1 - γ) (und a0 + n·δ für γ = 1). Beispiel VL 11: a_n = 6a_{n-1} - 10 => a_n = 6^n(a0 - 2) + 2; für a0 = 2 bleibt die Folge konstant 2 (Fixpunkt/Gleichgewicht wie bei nachhaltiger Forstwirtschaft oder Kreditraten)!',
        formula: 'a_n = γ·a_{n-1} + δ  =>  a_n = a0·γ^n + δ·(1 - γ^n)/(1 - γ)  (γ ≠ 1)\nHomogen (δ = 0): a_n = a0 · γ^n   |   Heron: a_n = ½(a_{n-1} + x/a_{n-1}) -> √x'
      },
      {
        heading: 'Landau-/O-Notation & Wachstums-Hierarchie',
        body: 'Motivation: Lineare Suche in 40.000 Einträgen braucht bis zu 40.000 Vergleiche, binäre Suche nur ⌈log2(40.000)⌉ = 16 Vergleiche! Bei 10^7 Datensätzen sind das 11,6 Tage vs. 24 Sekunden. Formale Definition: τ_n ∈ O(θ_n) („τ_n wächst höchstens so schnell wie θ_n“), falls ∃λ ∈ R, n0 ∈ N ∀n ≥ n0: |τ_n| ≤ λ·|θ_n| — hinreichend ist, dass |τ_n / θ_n| konvergiert (oder beschränkt bleibt). Ein Polynom vom Grad q liegt in O(n^q). Hierarchie aus VL 11: O(1) ⊂ O(ln n) ⊂ O(n^p) (p>0) ⊂ O(a^n) (a>1) ⊂ O(n!) ⊂ O(n^n). Wichtig: O(1) bedeutet „durch eine Konstante beschränkt“ (z.B. auch 3·cos(2n) ∈ O(1) und n^{-10} ∈ O(1)!).',
        formula: 'τ_n ∈ O(θ_n)  <=>  ∃λ ∈ R, n0 ∈ N ∀n ≥ n0 : |τ_n| ≤ λ·|θ_n|\n1 ∈ O(ln n) ⊂ O(√n) ⊂ O(n) ⊂ O(n log n) ⊂ O(n²) ⊂ O(2^n) ⊂ O(3^n) ⊂ O(n!) ⊂ O(n^n)'
      },
      {
        heading: 'Laufzeitanalyse: Fakultät, Mergesort, Selection Sort & Türme von Hanoi',
        body: 'VL 11 & Probeklausur rechnen vier Paradebeispiele explizit durch: (1) Iterative Fakultät: Schleife läuft (m-1)-mal => t_fac(m) = (m-1)β + α ∈ O(m) (linear). (2) Mergesort (Teile & Herrsche, John von Neumann): t(m) = 2·t(m/2) + βm mit t(1)=α => Einsetzen von m = 2^p liefert t(m) = mα + m(log2 m)β ∈ O(m log m)! (3) Selection Sort (Probeklausur Aufgabe 1!): t(m) = αm + β + t(m-1) mit t(1)=γ => Aufrollen über Gauß-Summe Σ_{i=2}^m i = m(m+1)/2 - 1 liefert (α/2)m² + ... ∈ O(m²)! (4) Türme von Hanoi: t(m) = 2·t(m-1) + α mit t(0)=0 => Σ_{i=0}^{m-1} 2^i · α = (2^m - 1)α ∈ O(2^m) — bei 50 Scheiben und 1 Sekunde pro Schritt rund 35,7 Millionen Jahre!',
        formula: 'Mergesort:     t(m) = 2t(m/2) + βm  =>  O(m log m)\nSelectionSort: t(m) = t(m-1) + αm + β  =>  O(m²)\nHanoi:         t(m) = 2t(m-1) + α  =>  (2^m - 1)α ∈ O(2^m)'
      }
    ],
    examTraps: [
      'Achtung: τ_n ∈ O(θ_n) ist eine OBERSCHRANKE („höchstens so schnell“)! Daher sind 10^n ∈ O(12^n), 10√n ∈ O(n) und n^{-10} ∈ O(1) alle WAHR!',
      'Bei ln(n^10) Logarithmusgesetz anwenden: ln(n^10) = 10·ln(n) ∈ O(ln n) — NICHT O(n^10)!',
      'Selection Sort aus der Probeklausur unbedingt einmal selbst aufrollen können: t(m) = αm + β + t(m-1) führt über die Gauß-Summe auf O(m²)!',
      'Bei Schraubfix GmbH (12 % mehr Schrauben bei 1000 Stück): Bei O(n³) reicht Faktor 1,12³ ≈ 1,405 (~40,5 % schneller), bei O(3^n) braucht man 3^{120} ≈ 1,8·10^{57}-mal schneller!'
    ],
    podcastScript: 'Willkommen zu Vorlesung 11: Rekursionen, O-Notation und Laufzeitanalyse — direkt mit der originalen Aufgabe 1 aus Prof. Zimmers Probeklausur! Bei einer linearen Rekursion erster Ordnung a_n gleich Gamma mal a_{n-1} plus Delta kannst du sofort die geschlossene Formel nutzen und auch Gleichgewichtspunkte berechnen. Bei der O-Notation denk immer daran, dass Groß-O eine obere Schranke ist: 10 mal Wurzel n liegt in O von n, und 3 cos von 2n liegt in O von 1, weil der Betrag beschränkt bleibt. Für die Klausur solltest du die vier Standard-Herleitungen im Schlaf können: Iterative Fakultät ist O von m, Mergesort mit Teilen und Verschmelzen liefert O von m log m, Selection Sort rollt über die Gauß-Summe zu O von m Quadrat auf, und die Türme von Hanoi explodieren mit 2 hoch m minus 1 in O von 2 hoch m!'
  },
  {
    id: 'mathe-vl-12',
    number: 12,
    title: 'VL 12: Einführung in die Graphentheorie (Handschlaglemma, Adjazenzmatrix, Euler & Hamilton)',
    subtitle: 'Prof. Dr. Frank Zimmer · Vorlesung 12 — Einführung in die Graphentheorie',
    durationMin: 9,
    slidesPdf: 'slides/mathe/mathe-vl-12.pdf',
    extraPdfs: [{ label: 'Gesamtskript (Zimmer)', url: 'slides/mathe/mathe-skript.pdf' }],
    learningGoals: [
      'Grundbegriffe (Knoten, Kanten, Schlingen, Mehrfachkanten, schlichter Graph, Adjazenz, Inzidenz, Knotengrad) sicher verwenden',
      'Das Handschlaglemma Σ deg(u) = 2|E| anwenden und beweisen, warum die Anzahl ungerader Knoten stets gerade ist',
      'Graph-Isomorphie prüfen sowie Adjazenzmatrizen A_G und ihre Potenzen A_G^k (Anzahl Wege der Länge k) interpretieren',
      'Euler-Zug / Euler-Weg (Königsberger Brücken, Haus vom Nikolaus, Fleury/Hierholzer) von Hamilton-Kreisen und Bäumen abgrenzen'
    ],
    sections: [
      {
        heading: 'Grundbegriffe, Handschlaglemma & Graph-Isomorphie',
        body: 'Ein Graph G = (V, E) besteht aus Knoten V (Vertices) und Kanten E (Edges) — Anwendungen reichen von Navigationsgeräten, U-Bahn-Netzen und Internet-Routern bis zu ER-Diagrammen, EPKs und Molekülen. Eine Schlinge verbindet einen Knoten mit sich selbst ({u,u}); parallele Kanten verbinden dasselbe Knotenpaar mehrfach. Graphen ohne Schlingen und Mehrfachkanten heißen schlicht. Zwei durch eine Kante verbundene Knoten sind adjazent; Kanten mit gemeinsamem Knoten sowie Knoten und ihre Kante sind inzident. Der Grad deg(u) zählt die inzidenten Kanten (Schlingen zählen doppelt!). Handschlaglemma: Σ_{u ∈ V} deg(u) = 2·|E| — jede Kante trägt 2 zur Gradsumme bei. Folgerung (Übung 8): Die Anzahl der Knoten mit ungeradem Grad ist in JEDEM Graphen gerade! Zwei Graphen G und G* sind isomorph, wenn eine Bijektion φ: V -> V* alle Nachbarschaften erhält.',
        formula: 'Handschlaglemma:  Σ_{u ∈ V} deg(u) = 2 · |E|\nIsomorphie: {u, v} ∈ E  <=>  {φ(u), φ(v)} ∈ E*'
      },
      {
        heading: 'Adjazenzmatrix A_G & Wege der Länge k (A_G^k)',
        body: 'Nummeriert man die Knoten V = {1, ..., n}, speichert die Adjazenzmatrix A_G = (a_{ij}) die Anzahl der Kanten zwischen Knoten i und j. Bei ungerichteten Graphen ist A_G stets symmetrisch (a_{ij} = a_{ji}); die Zeilensumme ergibt (bei schlichten Graphen) den Knotengrad deg(i), die Hauptdiagonale zeigt Schlingen an. Absoluter Klausurklassiker (Übung 8 & Probeklausur): Die Einträge (A_G^k)_{ij} der k-ten Matrixpotenz geben exakt die ANZAHL DER KANTENZÜGE (Wege) DER LÄNGE k von Knoten i nach Knoten j an! Insbesondere liefert (A_G²)_{ii} auf der Diagonale die Anzahl der Rückwege der Länge 2 (= Knotengrad bei schlichten Graphen).',
        formula: 'A_G = (a_{ij}) symmetrisch für ungerichtete Graphen\n(A_G^k)_{ij} = Anzahl der Wege (Kantenzüge) der Länge k von i nach j'
      },
      {
        heading: 'Euler-Zug vs. Hamilton-Kreis, Königsberger Brücken & Zusammenhang',
        body: 'Prof. Zimmer stellt zwei Perspektiven gegenüber: (1) Kanten-Fokus („Schneepflugfahrer“): Ein Kantenzug durchläuft benachbarte Knoten. Ein geschlossener Kantenzug, der JEDE KANTE genau einmal nutzt, heißt Euler-Zug (Euler-Kreis; Knoten dürfen mehrfach besucht werden!). Satz von Euler: Ein zusammenhängender Graph hat genau dann einen Euler-Kreis, wenn ALLE Knoten geraden Grad haben (Algorithmen: Fleury O(|E|²), Hierholzer linear O(|E|)). Gibt es genau 2 ungerade Knoten, existiert ein offener Euler-Weg (z.B. das Haus vom Nikolaus mit zwei Knoten vom Grad 3!). Im Königsberger Brückenproblem (1736, Leonhard Euler) haben alle 4 Landmassen ungerade Grade (3, 3, 3, 5) -> weder Euler-Kreis noch Euler-Weg möglich! (2) Knoten-Fokus („Postbote“): Ein Weg besucht jeden Knoten höchstens einmal; ein geschlossener Weg heißt Kreis. Ein Hamilton-Kreis besucht JEDEN KNOTEN genau einmal — dafür ist kein effizienter (polynomialer) Algorithmus bekannt (exponentieller Aufwand!). Zusammenhang prüft man effizient mit Breitensuche (BFS); ein zusammenhängender kreisfreier Graph ist ein Baum (n Knoten, n-1 Kanten).',
        formula: 'Euler-Kreis:  zusammenhängend ∧ alle deg(u) gerade\nEuler-Weg:    zusammenhängend ∧ genau 2 Knoten mit ungeradem Grad\nKönigsberg:   Knotengrade (3, 3, 3, 5) -> 4 ungerade -> unmöglich!'
      }
    ],
    examTraps: [
      'Verwechsle niemals Euler-Zug (jede KANTE genau 1×, Knoten beliebig oft -> einfach über gerade Grade prüfbar!) und Hamilton-Kreis (jeder KNOTEN genau 1× -> NP-schwer / exponentiell)!',
      'Das Haus vom Nikolaus hat einen offenen Euler-WEG (2 Knoten mit Grad 3), aber KEINEN geschlossenen Euler-KREIS!',
      '(A_G^k)_{ij} zählt alle Kantenzüge der Länge k (inkl. Hin- und Zurücklaufen über dieselbe Kante), NICHT die kürzeste Distanz!',
      'Eine Schlinge {u, u} trägt 2 zum Knotengrad deg(u) bei — sonst stimmt das Handschlaglemma nicht!'
    ],
    podcastScript: 'Willkommen zur zwölften und letzten Vorlesung: Einführung in die Graphentheorie! Ein Graph G gleich V, E besteht aus Knoten und Kanten. Schlicht heißt er, wenn es weder Schlingen noch Mehrfachkanten gibt. Das Handschlaglemma sagt: Die Summe aller Knotengrade ist immer doppelt so groß wie die Kantenanzahl — woraus sofort folgt, dass es immer eine gerade Anzahl ungerader Knoten gibt. Für die Klausur unverzichtbar ist die Adjazenzmatrix A: Erhebst du sie in die k-te Potenz, verrät dir jeder Eintrag i, j die genaue Anzahl der Wege der Länge k von Knoten i nach Knoten j! Zu guter Letzt merk dir das Schneepflug-gegen-Postbote-Bild aus Prof. Zimmers Folien: Der Schneepflugfahrer sucht einen Euler-Zug über jede Kante genau einmal — der existiert als Kreis genau dann, wenn alle Knoten geraden Grad haben, weshalb das Königsberger Brückenproblem mit Graden 3, 3, 3 und 5 unlösbar ist. Der Postbote sucht dagegen einen Hamilton-Kreis über jeden Knoten genau einmal — ein Problem mit exponentiellem Aufwand!'
  }
];
