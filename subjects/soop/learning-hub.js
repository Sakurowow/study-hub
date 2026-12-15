/* =========================================================================
   SUBJECTS/SOOP/LEARNING-HUB.JS — DEEP LEARNING HUB FÜR 9012 SOOP (JAVA)
   ========================================================================= */

window.LEARNING_HUB_DATA = window.LEARNING_HUB_DATA || {};

window.LEARNING_HUB_DATA['soop-java'] = {
  subjectId: 'soop-java',
  courseCode: '9012',
  title: 'Strukturierte und Objektorientierte Programmierung (Java)',
  examInfo: {
    date: '2027-02-04',
    durationMinutes: 90,
    format: 'Geteilte Prüfung: Testat (90122, Semesterverlauf/JACK/Praktikum) + Präsenzklausur am Computer im PC-Pool (90121)',
    permittedMaterials: 'Klausur: 1 Seite A4, beidseitig handschriftlich beschrieben (+ eingeschränkte DuckDuckGo-StackOverflow-Seitenleiste ohne Wechsel auf StackOverflow). Testat: nur Offline-Java-API & „Java ist auch eine Insel“ (kein Zettel).',
    simulatorConfig: {
      enabled: true,
      durationMinutes: 90,
      questionCount: 4,
      passScorePercent: 50,
      mode: 'probeklausur',
      aidsBanner: '90 Min · 1 Seite A4 (beidseitig handschriftlich) · Kein ArrayList in Array-Aufgaben! Rückgabe per return, nicht System.out.println.',
    },
  },
  sourcesUsed: [
    '9012_Strukturierte_und_Objektorientierte_Programmierung/kursinfos.md',
    'skript/01-Einfuehrung.md bis 10-Generics.md (18 Markdown-Dateien)',
    'uebungen/uebung01.md bis uebung09.md',
    'loesungen/loesung01-master bis loesung06-master',
    'praktikum/praktikum-i.md (Git) & praktikum-ii.md (Adventure-Game 3D-Array)',
    'praktikum/vs-code-debugger-main/ (Aufgabe-1-Notenrechner, Aufgabe-2-Fehlersuche, Spickzettel)',
    'vorlesung_quellcode/java-quellcode-soop-vorlesung-master/ (OOP, Reise, Exception, Generics, Schleifen, Arrays)',
    'probeklausur/probeklausur-main/ (Klausurnoten, ArrayDelete, Zeichenzaehler, Bank, Konto, Guthabenkonto)',
  ],
  missingSources: [
    'skript/09-Ausnahmebehandlung.md (im GitLab-Wiki "tbd" — vollständig durch vl12-exceptions.pdf & Buch.java/UngueltigesJahrException.java abgedeckt)',
    'skript/10-Generics.md (im GitLab-Wiki "tbd" — durch vorlesung_quellcode/vl/generics/ & vl/collections/ abgedeckt)',
    'loesungen/loesung07-master bis loesung09-master (nicht im lokalen Archiv — Musterlösungen direkt im Hub ergänzt)',
  ],
  specialTools: ['stack-heap-tracer', 'bug-hunt', 'a4-cheatsheet-builder'],
  specialToolConfigs: {
    'stack-heap-tracer': {
      title: 'Stack & Heap Tracer (Referenzen, Polymorphie & Rekursion)',
      presets: [
        {
          id: 'trace-bank-konto',
          label: 'Bank & Guthabenkonto (Heap-Referenzen)',
          code: 'Konto k1 = new Konto(2000, 500);\nKonto k2 = new Guthabenkonto(100);\nBank b = new Bank(new Konto[]{k1, k2});\nb.ueberweisen(1, 2, 350);',
          frames: [
            { step: 1, stack: ['main: k1 -> @0x10'], heap: ['@0x10 Konto { nr:1, guthaben:2000, dispo:500 }'], note: 'Objekt auf dem Heap erzeugt; k1 speichert Referenz.' },
            { step: 2, stack: ['main: k1 -> @0x10', 'main: k2 -> @0x20'], heap: ['@0x10 Konto { nr:1, guthaben:2000, dispo:500 }', '@0x20 Guthabenkonto { nr:2, guthaben:100, dispo:0 }'], note: 'Polymorphie: statischer Typ Konto, dynamischer Typ Guthabenkonto.' },
            { step: 3, stack: ['main: b -> @0x30'], heap: ['@0x30 Bank { konten: [@0x10, @0x20] }'], note: 'Array speichert Referenzen auf dieselben Konto-Objekte!' },
            { step: 4, stack: ['ueberweisen(1, 2, 350)'], heap: ['@0x10 guthaben: 1650', '@0x20 guthaben: 450'], note: 'Änderungen über getKonto() wirken direkt auf dem Heap.' },
          ],
        },
        {
          id: 'trace-fakultaet',
          label: 'Rekursion: fakultaet(4) Call-Stack',
          code: 'long res = fakultaet(4);',
          frames: [
            { step: 1, stack: ['fakultaet(4) wartet auf fakultaet(3)'], heap: [], note: 'Erster Stack-Frame.' },
            { step: 2, stack: ['fakultaet(4)', 'fakultaet(3)', 'fakultaet(2)', 'fakultaet(1) -> return 1'], heap: [], note: 'Basisfall n <= 1 erreicht — Stack baut sich ab!' },
            { step: 3, stack: ['fakultaet(4) -> 4 * 6 = 24'], heap: [], note: 'Rückgabe 24 an main().' },
          ],
        },
      ],
    },
    'bug-hunt': {
      title: 'Bug-Hunt (Debugger-Patterns aus dem Praktikum)',
      challenges: [
        {
          id: 'bug-notenrechner',
          title: 'Notenrechner: Integer-Division (Praktikum Debugger A1)',
          buggyCode: 'static double durchschnitt(int summe, int anzahl) {\n    double schnitt = summe / anzahl;\n    return schnitt;\n}',
          expectedBehavior: 'durchschnitt(10, 4) soll 2.5 liefern (nicht 2.0).',
          fixHint: 'Mindestens ein Operand muss double sein: (double) summe / anzahl.',
          fixedCode: 'static double durchschnitt(int summe, int anzahl) {\n    return (double) summe / anzahl;\n}',
        },
        {
          id: 'bug-fehlersuche',
          title: 'Fehlersuche: Off-by-one & falscher Vergleich (Praktikum Debugger A2)',
          buggyCode: 'for (int i = 1; i < bis; i++) { if (i % 2 == 0) summe += i; }\n// und in maximum():\nint max = 0;\nif (werte[i] < max) max = werte[i];',
          expectedBehavior: 'summeGerade(10) = 30; maximum({4, 9, 2, 7}) = 9.',
          fixHint: '1) i <= bis statt i < bis; 2) max = werte[0] und werte[i] > max.',
          fixedCode: 'for (int i = 1; i <= bis; i++) { if (i % 2 == 0) summe += i; }\nint max = werte[0];\nif (werte[i] > max) max = werte[i];',
        },
        {
          id: 'bug-scanner-puffer',
          title: 'Scanner: nextInt() gefolgt von nextLine()',
          buggyCode: 'int alter = sc.nextInt();\nString name = sc.nextLine();',
          expectedBehavior: 'name enthält die nächste Eingabezeile, nicht einen leeren String "".',
          fixHint: 'nextInt() lässt das Zeilenende \\n im Puffer! Nach nextInt() einmal sc.nextLine(); einschieben.',
          fixedCode: 'int alter = sc.nextInt();\nsc.nextLine();\nString name = sc.nextLine();',
        },
      ],
    },
    'a4-cheatsheet-builder': {
      title: '1-Seiten-A4-Spickzettel-Builder (Klausur 90121)',
      rules: 'In der Klausur ist genau 1 Seite A4 (beidseitig handschriftlich beschrieben) erlaubt. Wähle die wichtigsten Bausteine für deine Vorder- und Rückseite.',
    },
  },
  chapters: [
    {
      id: 'ch-01-einfuehrung',
      order: 1,
      title: '1. Einführung, Algorithmen & Java-Grundlagen',
      subtitle: 'JDK 8, Compile/Run-Zyklus, Algorithmen & Collatz-Folge',
      estimatedMinutes: 25,
      examRelevance: 'low',
      sourceBadges: ['Skript 01-Einfuehrung.md', 'Arbeitsumgebung.md', 'Collatz.java', 'Übung 01'],
      concepts: [
        {
          id: 'c-algo',
          title: 'Algorithmus & Java-8-Plattform',
          intuition: 'Ein Algorithmus ist eine endliche Folge eindeutiger Einzelanweisungen (wie ein Rezept), die in Java über javac zu Bytecode kompiliert und auf der JVM ausgeführt wird.',
          formal: 'Eingabe -> endliche, determinierte Verarbeitung -> Ausgabe. In 9012 gilt Java 8 (JDK 1.8).',
          example: 'public class Hallo {\n    public static void main(String[] args) {\n        System.out.println("Hallo Welt");\n    }\n}',
          examTrap: 'Dateiname muss exakt dem Namen der public class entsprechen (Groß-/Kleinschreibung!).',
        },
      ],
      workedExamples: [
        {
          id: 'we-collatz',
          title: 'Collatz-Algorithmus (Skript 01 / Collatz.java)',
          problem: 'Starte bei n > 0: Ist n gerade, halbiere (n / 2); ist n ungerade, berechne 3 * n + 1, bis n == 1.',
          steps: [
            { label: '1. Schleifenbedingung', content: 'while (n != 1) — solange Zielwert 1 nicht erreicht ist.' },
            { label: '2. Verzweigung', content: 'if (n % 2 == 0) n = n / 2; else n = 3 * n + 1;' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-01',
          prompt: 'Erkläre den Unterschied zwischen JDK, JRE/JVM und dem Compiler javac.',
          rubric: ['javac übersetzt .java in .class-Bytecode', 'JVM führt Bytecode plattformunabhängig aus', 'JDK enthält Compiler + JRE'],
          modelAnswer: 'javac kompiliert Java-Quelltext (.java) in plattformunabhängigen Bytecode (.class). Die JVM (Teil der JRE) führt diesen Bytecode aus; das JDK liefert zusätzlich Compiler und Entwicklerwerkzeuge.',
        },
      ],
      practiceFilterTags: ['Testat 1'],
      linkedExerciseIds: ['ex-testat1-1', 'ex-klausur-46'],
    },
    {
      id: 'ch-02-variablen-datentypen',
      order: 2,
      title: '2. Anweisungen, Variablen, Datentypen & Scanner',
      subtitle: 'Primitive Typen, Ganzzahldivision, Casting & Scanner-Puffer',
      estimatedMinutes: 45,
      examRelevance: 'high',
      sourceBadges: ['Skript 02-Anweisungen-Variable-und-Datentypen.md', 'FloatFehler.java', 'Übung 02'],
      concepts: [
        {
          id: 'c-primitives',
          title: 'Primitive Datentypen & Ganzzahldivision',
          intuition: 'int schneidet Nachkommastellen gnadenlos ab! 9 / 5 ist in Java 1, nicht 1.8.',
          formal: 'Ganzzahlen: byte, short, int, long. Gleitkomma: float, double. Zeichen: char (\'a\'). Logik: boolean.',
          example: 'double c = 20.0;\ndouble f = c * 9.0 / 5.0 + 32.0; // NICHT 9 / 5!',
          examTrap: '(double) (summe / anzahl) castet zu spät! Richtig: (double) summe / anzahl.',
        },
        {
          id: 'c-scanner',
          title: 'Scanner(System.in) & Puffer-Falle',
          intuition: 'In Testaten/JACK darf pro Programm nur EIN Scanner(System.in) erzeugt werden; nach nextInt() bleibt \\n im Puffer.',
          formal: 'Scanner sc = new Scanner(System.in); sc.nextInt(); sc.nextLine(); // Puffer leeren!',
          example: 'int alter = sc.nextInt();\nsc.nextLine(); // Zeilenumbruch konsumieren\nString name = sc.nextLine();',
          examTrap: 'Zwei Scanner auf System.in schließen sich gegenseitig den Stream -> NoSuchElementException in JACK!',
        },
      ],
      workedExamples: [
        {
          id: 'we-runden',
          title: 'Kaufmännisches Runden & Float-Genauigkeit',
          problem: 'Warum liefert 0.1 + 0.2 in IEEE-754 nicht exakt 0.3? (FloatFehler.java)',
          steps: [
            { label: '1. Ursache', content: 'Binäre Gleitkommazahlen können 0.1 nicht exakt darstellen.' },
            { label: '2. Lösung', content: 'Vergleiche mit Toleranz Math.abs(a - b) < 1e-6 oder rechne in Cent (long).' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-02',
          prompt: 'Warum liefert (double)(7 / 2) den Wert 3.0 statt 3.5, und wie behebt man das?',
          rubric: ['7 / 2 wird zuerst als int-Division zu 3 ausgewertet', 'Cast auf double kommt danach zu spät', 'Lösung: (double) 7 / 2 oder 7.0 / 2'],
          modelAnswer: 'In (double)(7 / 2) wird zuerst die innere int-Division 7 / 2 = 3 ausgeführt und erst danach auf 3.0 gecastet. Mit (double) 7 / 2 wird 7 vor der Division zu double konvertiert, sodass 3.5 entsteht.',
        },
      ],
      practiceFilterTags: ['Testat 1', 'Scanner', 'Mathe & Zahlen'],
      linkedExerciseIds: ['ex-testat1-3', 'ex-testat1-41', 'ex-testat1-45', 'ex-klausur-50'],
    },
    {
      id: 'ch-03-bedingte-ausfuehrung',
      order: 3,
      title: '3. Bedingte Ausführung & Operatoren',
      subtitle: 'if / else if / else, switch-case, Kurzschluss-Operatoren',
      estimatedMinutes: 40,
      examRelevance: 'high',
      sourceBadges: ['Skript 03-Bedingte-Ausfuehrung-und-Operatoren.md', 'Übung 03', 'Klausurnoten.java'],
      concepts: [
        {
          id: 'c-if-switch',
          title: 'if/else-Kaskaden & switch-case (Fall-Through)',
          intuition: 'Bei Intervallen (Noten, Maut, Wetter) von klein nach groß (oder umgekehrt) lückenlos prüfen; bei switch nie break; vergessen.',
          formal: '&& (UND), || (ODER), ! (NICHT) mit Short-Circuit-Auswertung: bei a != null && a.length > 0 wird rechts bei null nicht ausgewertet.',
          example: 'if (p < 0 || p > 100) return -1;\nif (p < 50) return 5;\nif (p < 55) return 4;',
          examTrap: 'Strings niemals mit == vergleichen, sondern immer mit a.equals(b) oder a.equalsIgnoreCase(b)!',
        },
      ],
      workedExamples: [
        {
          id: 'we-klausurnoten',
          title: 'Probeklausur A1: Klausurnoten',
          problem: 'Intervalle [0..49]->5, [50..54]->4, [55..69]->3, [70..84]->2, [85..100]->1, außerhalb -> -1.',
          steps: [
            { label: '1. Ungültige Werte zuerst', content: 'if (p < 0 || p > 100) return -1;' },
            { label: '2. Gestaffelte Grenzen', content: 'Durch frühes return braucht man kein &&: if (p < 50) return 5; if (p < 55) return 4; ...' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-03',
          prompt: 'Warum sollte man Strings in Java mit .equals() statt == vergleichen?',
          rubric: ['== vergleicht Objekt-Referenzen (Speicheradressen)', '.equals() vergleicht den Zeicheninhalt'],
          modelAnswer: 'String ist ein Referenztyp. == prüft, ob zwei Variablen auf dasselbe Objekt im Speicher zeigen, während .equals() die tatsächliche Zeichenfolge vergleicht.',
        },
      ],
      practiceFilterTags: ['if/else', 'switch'],
      linkedExerciseIds: ['ex-testat1-20', 'ex-testat1-21', 'ex-klausur-1', 'ex-klausur-2', 'ex-klausur-3'],
    },
    {
      id: 'ch-04-schleifen',
      order: 4,
      title: '4. Schleifen & Muster/Pyramiden',
      subtitle: 'for, while, do-while, verschachtelte Schleifen & Ziffernzerlegung',
      estimatedMinutes: 50,
      examRelevance: 'high',
      sourceBadges: ['Skript 04-Schleifen.md', 'Übung 04', 'Summierer.java', 'Miniprojekt 2'],
      concepts: [
        {
          id: 'c-loops',
          title: 'Schleifentypen & Off-by-one-Grenzen',
          intuition: 'for für bekannte Anzahl, while für kopfgesteuerte Abbruchbedingungen (z. B. bis 0), do-while wenn der Körper mindestens 1× laufen muss.',
          formal: 'for (init; bedingung; update) { ... } — Vorsicht bei < vs. <=!',
          example: '// Zentrierte Pyramide der Hoehe h:\nfor (int i = 1; i <= h; i++) {\n    for (int l = 1; l <= h - i; l++) System.out.print(" ");\n    for (int j = 1; j <= 2 * i - 1; j++) System.out.print("*");\n    System.out.println();\n}',
          examTrap: 'Ziffernzerlegung mit % 10 und / 10: while (n > 0) { sum += n % 10; n /= 10; } (für n == 0 Sonderfall beachten!).',
        },
      ],
      workedExamples: [
        {
          id: 'we-pyramide',
          title: 'Zentrierte hohle Pyramide',
          problem: 'Gib nur linken Rand (j == 1), rechten Rand (j == 2 * i - 1) und Boden (i == h) als "*" aus.',
          steps: [
            { label: '1. Einrückung', content: 'h - i Leerzeichen pro Zeile i (1..h).' },
            { label: '2. Randbedingung', content: 'System.out.print((j == 1 || j == 2 * i - 1 || i == h) ? "*" : " ");' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-04',
          prompt: 'Wann nutzt man while und wann for? Wie vermeidet man Off-by-one-Fehler?',
          rubric: ['for bei Zähl-/Index-Schleifen, while bei zustandsabhängiger Bedingung', 'Grenzen mit kleinem Beispiel (h=1, h=2) von Hand tracen'],
          modelAnswer: 'for eignet sich bei klarer Laufvariable (z. B. Array-Indizes 0..length-1), while bei Abbruchbedingungen wie "bis 0 eingegeben". Off-by-one vermeidet man durch Probe mit n=1 und n=2.',
        },
      ],
      practiceFilterTags: ['Schleifen', 'Pyramiden'],
      linkedExerciseIds: ['ex-testat2-4', 'ex-testat2-5', 'ex-testat2-10', 'ex-testat2-14', 'ex-klausur-51'],
    },
    {
      id: 'ch-05-methoden',
      order: 5,
      title: '5. Methoden, Parameter & Strings',
      subtitle: 'Signatur, return vs. println, Call-by-Value & String-API',
      estimatedMinutes: 45,
      examRelevance: 'high',
      sourceBadges: ['Skript 05-Methoden.md', 'Übung 05', 'Zeichenzaehler.java'],
      concepts: [
        {
          id: 'c-methods',
          title: 'Methodenkopf, return & Call-by-Value',
          intuition: 'In der Klausur werden Methoden automatisch getestet: Ergebnisse IMMER per return zurückgeben, niemals nur mit System.out.println() ausgeben!',
          formal: 'Sichtbarkeit [static] Rückgabetyp name(Parameterliste). Primitive Parameter werden als Kopie (Call-by-Value) übergeben.',
          example: 'public static int zaehleZeichen(String s, char c) {\n    int count = 0;\n    for (int i = 0; i < s.length(); i++) {\n        if (s.charAt(i) == c) count++;\n    }\n    return count;\n}',
          examTrap: 's.length() ist eine Methode (mit Klammern!), arr.length ist ein Attribut (ohne Klammern!).',
        },
      ],
      workedExamples: [
        {
          id: 'we-palindrom',
          title: 'Palindrom-Prüfung (bereinigt)',
          problem: 'Prüfe ob "Trug Tim eine so helle Hose nie mit Gurt?" ein Palindrom ist.',
          steps: [
            { label: '1. Bereinigen', content: 'Nur Character.isLetter(ch) übernehmen und Character.toLowerCase(ch) anwenden.' },
            { label: '2. Umdrehen & Vergleichen', content: 'Rückwärts-String bauen und mit .equals() vergleichen.' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-05',
          prompt: 'Was ist der Unterschied zwischen void + System.out.println und einem Rückgabetyp + return?',
          rubric: ['void gibt keinen Wert an den Aufrufer zurück', 'return liefert das Ergebnis weiterverarbeitbar an Tests/Aufrufer'],
          modelAnswer: 'void-Methoden schreiben nur auf die Konsole (Side-Effect), der Aufrufer kann das Ergebnis nicht weiterverwenden. Mit return gibt die Methode einen typisierten Wert zurück, den JUnit-/JACK-Tests direkt prüfen können.',
        },
      ],
      practiceFilterTags: ['Methoden', 'Strings', 'Palindrom'],
      linkedExerciseIds: ['ex-testat2-21', 'ex-testat2-28', 'ex-testat2-38', 'ex-klausur-5'],
    },
    {
      id: 'ch-06-arrays',
      order: 6,
      title: '6. 1D- & 2D-Arrays (ohne ArrayList!)',
      subtitle: 'Nullbasierte Indizes, Kopieren/Filtern, Matrizen & Spiral-Traversal',
      estimatedMinutes: 60,
      examRelevance: 'high',
      sourceBadges: ['Skript 06-Arrays.md', 'Übung 06 & 07', 'ArrayDelete.java', 'Klausur 2024/2025'],
      concepts: [
        {
          id: 'c-arrays-1d',
          title: '1D-Arrays & Zwei-Pass-Filterung (kein ArrayList!)',
          intuition: 'Arrays haben feste Länge! Zum Filtern/Löschen erst zählen, dann neues Array passender Größe anlegen — Original-Array niemals zerstören.',
          formal: 'int[] r = new int[count]; — Indizes laufen von 0 bis a.length - 1.',
          example: 'int c = 0;\nfor (int x : a) if (x != wert) c++;\nint[] r = new int[c]; int k = 0;\nfor (int x : a) if (x != wert) r[k++] = x;',
          examTrap: 'ArrayIndexOutOfBoundsException durch i <= a.length statt i < a.length, oder ArrayList in Klausur genutzt (verboten!).',
        },
        {
          id: 'c-arrays-2d',
          title: '2D-Arrays: Zeilen vs. Spalten',
          intuition: 'm.length ist die Anzahl Zeilen, m[i].length die Anzahl Spalten in Zeile i (wichtig bei nicht-rechteckigen Arrays wie Pyramiden!).',
          formal: 'for (int i = 0; i < m.length; i++) for (int j = 0; j < m[i].length; j++) ... m[i][j]',
          example: '// Hauptdiagonale: m[i][i], Nebendiagonale: m[i][m.length - 1 - i]',
          examTrap: 'Bei Spaltensummen nicht m.length und m[0].length verwechseln!',
        },
      ],
      workedExamples: [
        {
          id: 'we-arraydelete',
          title: 'Probeklausur A2: ArrayDelete.deleteElements',
          problem: 'Entferne alle Vorkommen von wert aus int[] a, ohne a zu verändern.',
          steps: [
            { label: '1. Zählen', content: 'Zähle Elemente != wert -> int c.' },
            { label: '2. Kopieren', content: 'Erzeuge new int[c] und übertrage alle Elemente != wert.' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-06',
          prompt: 'Wie entfernst du ein Element aus einem int[] in Java ohne ArrayList, und warum darf das Original-Array meist nicht verändert werden?',
          rubric: ['Zwei-Pass-Verfahren: erst zählen, dann neues Array anlegen', 'Arrays sind unveränderlich in ihrer Länge', 'Tests prüfen oft auf Seiteneffektfreiheit'],
          modelAnswer: 'Da Java-Arrays eine feste Länge besitzen, zählt man zuerst die verbleibenden Elemente, legt ein neues Array dieser Länge an und kopiert die gewünschten Elemente hinein. So bleibt das Original-Array unverändert.',
        },
      ],
      practiceFilterTags: ['Arrays', '2D-Arrays'],
      linkedExerciseIds: ['ex-testat3-14', 'ex-testat3-18', 'ex-klausur-4', 'ex-klausur-6', 'ex-klausur-9', 'ex-klausur-10'],
    },
    {
      id: 'ch-07-rekursion',
      order: 7,
      title: '7. Rekursion & Call-Stack',
      subtitle: 'Basisfall, Rekursionsschritt, Fibonacci-Laufzeit & Quersumme',
      estimatedMinutes: 45,
      examRelevance: 'high',
      sourceBadges: ['Skript 07-Rekursion.md', 'Übung 08', 'Rekursion.java'],
      concepts: [
        {
          id: 'c-recursion',
          title: 'Anatomie einer rekursiven Methode',
          intuition: 'Jede Rekursion braucht (1) einen Basisfall (Abbruchbedingung) und (2) einen Rekursionsschritt, der das Problem echt verkleinert.',
          formal: 'f(n): if (basisfall) return basiswert; return kombiniere(n, f(verkleinert(n)));',
          example: 'public static int quersummeRek(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + quersummeRek(n / 10);\n}',
          examTrap: 'Fehlender oder unerreichbarer Basisfall führt zum StackOverflowError! Doppelte Rekursion wie fib(n-1)+fib(n-2) hat exponentielle Laufzeit O(2^n).',
        },
      ],
      workedExamples: [
        {
          id: 'we-reverse-rek',
          title: 'Übung 08 A6: String rekursiv umdrehen',
          problem: 'reverse("abcd") -> "dcba"',
          steps: [
            { label: '1. Basisfall', content: 'if (s.length() <= 1) return s;' },
            { label: '2. Schritt', content: 'return reverse(s.substring(1)) + s.charAt(0);' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-07',
          prompt: 'Warum ist die naive rekursive Fibonacci-Implementierung für n=40 so langsam, und wie viele Aufrufe entstehen ungefähr?',
          rubric: ['Exponentielles Wachstum O(2^n)', 'Gleiche Teilprobleme wie fib(3), fib(4) werden millionenfach neu berechnet', 'Iterativ läuft in O(n)'],
          modelAnswer: 'fib(n) verzweigt in zwei rekursive Aufrufe fib(n-1) und fib(n-2), wodurch sich Teilbäume massiv wiederholen (~331 Mio. Aufrufe bei n=40), während eine Schleife nur 40 Schritte braucht.',
        },
      ],
      practiceFilterTags: ['Rekursion'],
      linkedExerciseIds: ['ex-testat3-35', 'ex-testat3-36', 'ex-testat3-37', 'ex-klausur-44', 'ex-klausur-45', 'ex-klausur-46'],
    },
    {
      id: 'ch-08-oop',
      order: 8,
      title: '8. Objektorientierte Programmierung, Vererbung & Polymorphie',
      subtitle: 'Kapselung, this/super, Überschreiben vs. Überladen, späte Bindung, abstrakte Klassen & Interfaces',
      estimatedMinutes: 75,
      examRelevance: 'high',
      sourceBadges: ['Skript 08-OOP.md', 'Übung 09', 'Bank.java / Konto.java / Guthabenkonto.java', 'Reise.java', 'vl11-abstrakte_klassen_interfaces.pdf'],
      concepts: [
        {
          id: 'c-encapsulation',
          title: 'Kapselung, Konstruktoren, this & static',
          intuition: 'Attribute private, Zugriff über Getter/Setter. static gehört zur Klasse (z. B. Konto.nextNumber), nicht zu einem einzelnen Objekt.',
          formal: 'this referenziert das aktuelle Objekt; this(...) ruft einen anderen Konstruktor derselben Klasse auf.',
          example: 'public Konto() { this(0.0, 0.0); }',
          examTrap: 'In Konstruktoren this.x = x; nicht vergessen, sonst bleibt das Attribut 0/null!',
        },
        {
          id: 'c-polymorphism',
          title: 'Vererbung, Überschreiben & Späte Bindung (Dynamic Dispatch)',
          intuition: 'Bei Konto k = new Guthabenkonto(100); entscheidet zur Laufzeit der dynamische Typ (Guthabenkonto), welche überschriebene Methode aufgerufen wird.',
          formal: 'extends erbt Attribute/Methoden; super(...) muss als erste Anweisung im Unterklassen-Konstruktor stehen. Überschreiben = gleiche Signatur; Überladen = gleiche Methode, andere Parameter.',
          example: 'for (Figur f : liste) {\n    if (f != null) sum += f.flaeche(); // späte Bindung!\n}',
          examTrap: 'Methoden in Unterklassen mit geänderten Parametern sind Überladen, NICHT Überschreiben! Abstrakte Klassen können nicht mit new instanziiert werden.',
        },
      ],
      workedExamples: [
        {
          id: 'we-bank',
          title: 'Probeklausur A4: Bank & Guthabenkonto',
          problem: 'Verwalte Konto[] in Bank und leite Guthabenkonto mit Dispo 0 ab.',
          steps: [
            { label: '1. Vererbung', content: 'class Guthabenkonto extends Konto { public Guthabenkonto(double g) { super(g, 0.0); } }' },
            { label: '2. Null-Check', content: 'In ueberweisen(s, e, betrag) immer s != null && e != null prüfen.' },
            { label: '3. Rückgabe-Array', content: 'In risikoKonten() Konto[] passgenau zuschneiden (Arrays.copyOf), keine ArrayList!' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-08',
          prompt: 'Erkläre den Unterschied zwischen statischem Typ, dynamischem Typ und später Bindung in Java.',
          rubric: ['Statischer Typ = Deklaration (links vom =)', 'Dynamischer Typ = erzeugtes Objekt (rechts vom new)', 'Späte Bindung wählt Methode des dynamischen Typs zur Laufzeit'],
          modelAnswer: 'Bei Reise r = new Bahnreise(...) ist Reise der statische Typ (bestimmt, welche Methoden der Compiler kennt) und Bahnreise der dynamische Typ. Durch späte Bindung wird bei r.preis() zur Laufzeit die Implementierung von Bahnreise ausgeführt.',
        },
      ],
      practiceFilterTags: ['OOP', 'Vererbung', 'Polymorphie', 'Späte Bindung'],
      linkedExerciseIds: ['ex-testat4-5', 'ex-testat4-6', 'ex-testat4-8', 'ex-klausur-41', 'ex-klausur-42', 'ex-klausur-43'],
    },
    {
      id: 'ch-09-exceptions',
      order: 9,
      title: '9. Ausnahmebehandlung & Generics-Überblick',
      subtitle: 'try-catch-finally, throw vs. throws, Checked vs. Unchecked, GenericBox<T>',
      estimatedMinutes: 40,
      examRelevance: 'high',
      sourceBadges: ['vl12-exceptions.pdf', 'Buch.java & UngueltigesJahrException.java', 'GenericBox.java', 'Skript 09 & 10'],
      concepts: [
        {
          id: 'c-exceptions',
          title: 'Exceptions: try-catch, throw & Checked vs. Unchecked',
          intuition: 'Statt magischer Fehlercodes (-1 oder false wie in Buch.java v1) trennt Java Fehlerbehandlung sauber per Exception.',
          formal: 'Unchecked (RuntimeException, z. B. IllegalArgumentException, NullPointerException) vs. Checked (Exception, muss gefangen oder mit throws deklariert werden).',
          example: 'if (jahr <= 1452) {\n    throw new IllegalArgumentException("Ungueltiges Jahr");\n}',
          examTrap: 'Reihenfolge der catch-Blöcke: immer spezifischere Exception VOR allgemeiner Exception fangen!',
        },
      ],
      workedExamples: [
        {
          id: 'we-exception-parse',
          title: 'Sicheres Parsen mit try-catch',
          problem: 'Integer.parseInt(s) wirft NumberFormatException bei ungültigem Text.',
          steps: [
            { label: '1. try-Block', content: 'return Integer.parseInt(s);' },
            { label: '2. catch-Block', content: 'catch (NumberFormatException e) { return fallback; }' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-09',
          prompt: 'Worin liegt der Unterschied zwischen throw und throws, und zwischen Checked und Unchecked Exceptions?',
          rubric: ['throw wirft konkret eine Exception-Instanz', 'throws deklariert in der Methodensignatur, dass eine Checked Exception weitergeleitet wird', 'RuntimeException = unchecked, Exception = checked'],
          modelAnswer: 'throw wirft im Code ein Exception-Objekt; throws steht im Methodenkopf und verpflichtet den Aufrufer bei Checked Exceptions (wie UngueltigesJahrException extends Exception) zum try-catch oder Weiterleiten. Unchecked Exceptions (RuntimeException) müssen nicht deklariert werden.',
        },
      ],
      practiceFilterTags: ['Exceptions'],
      linkedExerciseIds: ['ex-klausur-47', 'ex-klausur-48', 'ex-klausur-49'],
    },
    {
      id: 'ch-10-praktikum-klausur',
      order: 10,
      title: '10. Praktikum (Git, Debugger, Adventure-Game) & Klausur-Strategie',
      subtitle: 'VS Code Debugger, 3D-Spielfeld gameAFS & 90-Minuten-Probeklausur',
      estimatedMinutes: 50,
      examRelevance: 'high',
      sourceBadges: ['praktikum-i.md', 'praktikum-ii.md', 'vs-code-debugger-main/', 'probeklausur-main/'],
      concepts: [
        {
          id: 'c-debugger',
          title: 'VS Code Debugger statt System.out.println',
          intuition: 'Breakpoints setzen, mit F10 (Step Over) zeilenweise laufen, mit F11 (Step Into) in Methoden springen und im Variables/Watch-Panel Typen & Werte prüfen.',
          formal: 'Bedingte Breakpoints (z. B. i == 8) sparen Zeit in langen Schleifen.',
          example: '// Typischer Bug aus Aufgabe-1-Notenrechner:\ndouble schnitt = (double) summe / anzahl;',
          examTrap: 'F10 überspringt Methodenaufrufe; wenn der Bug in einer Hilfsmethode steckt, unbedingt F11 (Step Into) nutzen!',
        },
        {
          id: 'c-adventure',
          title: 'Adventure-Game 3D-Array (Praktikum II)',
          intuition: 'gameboard[von][nach] ist ein int[] der Symbole auf dem Übergang. Die letzte Zeile gameboard[n] enthält nur Zustands-Marker ({1}=Start, {2}=Ende, {0}=Normal)!',
          formal: 'Ein Spielfeld mit n Zuständen hat n + 1 Zeilen und n Spalten. Folien zählen Zustände ab 1, Java ab 0.',
          example: 'for (int von = 0; von < gameboard.length - 1; von++) { ... } // Letzte Zeile ausschließen!',
          examTrap: 'Off-by-one zwischen Folien-Zustand (1..n) und Array-Index (0..n-1) sowie versehentliches Mitlesen der letzten Marker-Zeile!',
        },
      ],
      workedExamples: [
        {
          id: 'we-klausur-check',
          title: '90-Minuten-Klausur-Checkliste (PC-Pool)',
          problem: 'Wie teile ich 90 Minuten optimal auf 4 Aufgaben auf?',
          steps: [
            { label: 'Min 0–15', content: 'Aufgabe 1 (if/else, Verzweigung) lösen & in main() testen.' },
            { label: 'Min 15–40', content: 'Aufgabe 2 & 3 (Arrays/Strings/Rekursion — kein ArrayList!, return statt println!).' },
            { label: 'Min 40–80', content: 'Aufgabe 4 (OOP-Klassenverbund wie Bank/Konto, Konstruktoren, Vererbung, null-Checks).' },
            { label: 'Min 80–90', content: 'Signaturen exakt prüfen, Randfälle (0, leer, null) testen, kompilierbar abgeben!' },
          ],
        },
      ],
      feynmanChecks: [
        {
          id: 'fc-10',
          prompt: 'Warum hat das 3D-Array gameAFS bei n Zuständen genau n + 1 Zeilen, und was steht in der letzten Zeile?',
          rubric: ['Zeilen 0..n-1 sind die n Zustände/Übergänge', 'Zeile n enthält für jeden Zustand {1}=Start, {2}=Endzustand oder {0}=normal'],
          modelAnswer: 'Die ersten n Zeilen bilden die n×n-Adjazenzmatrix der Übergangssymbole. Die zusätzliche Zeile n speichert pro Zustand ein 1-elementiges Array als Marker für Start ({1}), Ende ({2}) oder normal ({0}).',
        },
      ],
      practiceFilterTags: ['Debugger', 'Adventure-Game', 'Klausur'],
      linkedExerciseIds: ['ex-klausur-50', 'ex-klausur-51', 'ex-klausur-52', 'ex-klausur-1', 'ex-klausur-4'],
    },
  ],
  cheatsheetBlocks: [
    {
      id: 'cs-primitives',
      category: 'Grundlagen',
      title: 'Division, Casting & String-Vergleich',
      priority: 1,
      content: '(double) a / b statt (double)(a / b)! Strings immer mit a.equals(b) oder a.equalsIgnoreCase(b) vergleichen, NIE mit ==. s.length() mit Klammern, arr.length ohne Klammern.',
    },
    {
      id: 'cs-scanner',
      category: 'Ein-/Ausgabe',
      title: 'Scanner-Puffer-Regel',
      priority: 1,
      content: 'Nur EIN Scanner(System.in). Nach sc.nextInt() / sc.nextDouble() immer sc.nextLine(); zum Leeren des \\n einfügen, bevor ein echter Text per sc.nextLine() gelesen wird.',
    },
    {
      id: 'cs-arrays',
      category: 'Arrays',
      title: 'Array-Filter ohne ArrayList',
      priority: 1,
      content: '1. Zählen: int c = 0; for (int x : a) if (bed) c++;\n2. Anlegen & füllen: int[] r = new int[c]; int k = 0; for (int x : a) if (bed) r[k++] = x;\nOder tmp-Array + Arrays.copyOf(tmp, k).',
    },
    {
      id: 'cs-2d',
      category: '2D-Arrays',
      title: '2D-Matrix-Schablone',
      priority: 2,
      content: 'Zeilen: m.length | Spalten in Zeile i: m[i].length\nHauptdiagonale: m[i][i] | Nebendiagonale: m[i][m.length - 1 - i]\nAdventure-Game (n Zustände): n+1 Zeilen -> Übergänge nur bis m.length - 1!',
    },
    {
      id: 'cs-rekursion',
      category: 'Rekursion',
      title: 'Rekursions-Check',
      priority: 1,
      content: 'Immer 1) Basisfall (if (n <= ...) return ...;) und 2) Fortschritt (Problem echt verkleinern: n-1, n/10, s.substring(1)).',
    },
    {
      id: 'cs-oop',
      category: 'OOP & Vererbung',
      title: 'this, super & Späte Bindung',
      priority: 1,
      content: 'super(...) als 1. Zeile im Unterklassen-Konstruktor. Überschreiben = gleiche Signatur; bei Ober x = new Unter(); entscheidet der dynamische Typ (Unter) zur Laufzeit. In Objekt-Arrays immer != null prüfen!',
    },
    {
      id: 'cs-exceptions',
      category: 'Exceptions',
      title: 'try-catch & throw',
      priority: 2,
      content: 'throw new IllegalArgumentException("Msg");\ntry { ... } catch (NumberFormatException e) { ... }\nSpezifische Exceptions immer vor Exception fangen!',
    },
    {
      id: 'cs-debugger',
      category: 'Debugger',
      title: 'VS Code Debugger Shortcuts',
      priority: 3,
      content: 'F5: Continue | F10: Step Over | F11: Step Into | Shift+F11: Step Out | Bedingter Breakpoint (Rechtsklick -> Edit Breakpoint).',
    },
  ],
};
