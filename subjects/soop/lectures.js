/* =========================================================================
   SUBJECTS/SOOP/LECTURES.JS — 8 STRUKTURIERTE VORLESUNGEN (SOOP / JAVA)
   Grounded in skript.wiki (Kap. 01–08), Testat 1–4, Probeklausur & Altklausuren
   ========================================================================= */

(function () {
  const SOOP_EXTRA_PDFS = [
    { label: 'Aufgaben & Lösungen', url: 'slides/soop/soop-aufgaben-loesungen.pdf' },
    { label: 'Probeklausur', url: 'slides/soop/soop-probeklausur.pdf' },
    { label: 'Altklausur', url: 'slides/soop/soop-klausur.pdf' }
  ];

  const SOOP_LECTURES = [
    {
      id: 'soop-vl-01',
      number: 1,
      title: 'VL 01: Einführung & Datentypen',
      subtitle: 'SOOP · Skript Kap. 01–02 · Algorithmen, Grundstruktur & Typen',
      durationMin: 7,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        'Algorithmen, Programme, Trace-Tabellen und die Grundstruktur einer Java-Klasse sicher verstehen',
        'Alle 8 primitiven Datentypen (byte, short, int, long, float, double, char, boolean) samt Wertebereichen unterscheiden',
        'Deklaration, Zuweisung, Initialisierung sowie String als Referenztyp korrekt anwenden',
        'Dateinamen-Konvention (Klassenname.java, UTF-8) und System.out.print vs. println beherrschen'
      ],
      sections: [
        {
          heading: 'Algorithmen, Trace & Java-Grundstruktur',
          body: 'Ein Algorithmus ist eine endliche Folge von Einzelanweisungen; ein Programm ist ein auf dem Computer ausführbarer Algorithmus. Mithilfe einer Trace-Tabelle (z.B. für die Collatz-Funktion) lässt sich jeder Variablenzustand Schritt für Schritt protokollieren. Jedes ausführbare Java-Programm besteht aus mindestens einer Klasse mit public static void main(String[] args). Der Dateiname muss exakt dem Namen der public-Klasse entsprechen (z.B. HelloWorld.java, UTF-8), und jede Anweisung endet mit einem Semikolon.',
          formula: 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello World"); // mit Zeilenumbruch\n        System.out.print("Ohne Umbruch");\n    }\n}'
        },
        {
          heading: 'Variablen & die 8 primitiven Datentypen',
          body: 'Variablen speichern Werte eines festen Datentyps und folgen der lowerCamelCase-Konvention. Java unterscheidet 8 primitive Datentypen: Ganzzahlen byte (8 Bit, -128..127), short (16 Bit), int (32 Bit, ca. ±2,1 Mrd.) und long (64 Bit, Suffix L); Gleitkommazahlen float (32 Bit, Suffix f) und double (64 Bit, Standard — Dezimalpunkt im Code!); Zeichen char (16-Bit-Unicode/ASCII, z.B. \'a\' == 97) und Wahrheitswerte boolean (nur true oder false). Für Geldbeträge nutzt man wegen Gleitkomma-Rundungsfehlern besser Ganzzahlen (Cent-Beträge).',
          formula: 'int antwort = 42;\nlong gross = 3000000000L;\ndouble pi = 3.14159;\nchar zeichen = \'a\'; // (int) zeichen == 97\nboolean volljaehrig = (antwort >= 18);'
        },
        {
          heading: 'Zeichenketten (String) & Verkettungs-Vorrang',
          body: 'String ist kein primitiver Typ, sondern eine Klasse (Referenztyp), lässt sich aber direkt über Literale ("Hallo") initialisieren. Ausdrücke mit dem Operator + werden strikt von links nach rechts ausgewertet: Sobald ein String beteiligt ist, wirkt + als Textverkettung statt als Addition. Mit runden Klammern erzwingt man die arithmetische Auswertung.',
          formula: 'String s1 = "java" + 4 + 2;    // "java42"\nString s2 = "java" + (4 + 2);  // "java6"\nString s3 = 4 + 2 + "java";    // "6java"'
        }
      ],
      examTraps: [
        'Dateiname und public-Klassenname müssen exakt übereinstimmen (Groß-/Kleinschreibung beachten: Aufgabe01.java!).',
        'String ist KEIN primitiver Datentyp — bei Vergleichen niemals == verwenden, sondern .equals()!',
        'Im Quellcode ist das Dezimaltrennzeichen immer der Punkt (3.14), niemals das Komma (3,14).'
      ],
      podcastScript: 'Willkommen zum Audio-Briefing für VL 01: Einführung und Datentypen in SOOP. Ein Algorithmus ist eine endliche Folge von Einzelanweisungen, und ein Programm macht diesen Algorithmus für den Computer ausführbar. Mit einer Trace-Tabelle wie bei der Collatz-Funktion verfolgst du jede Variablenänderung Schritt für Schritt. Jedes Java-Programm startet in public static void main(String[] args) innerhalb einer Klasse, deren Name exakt mit dem Dateinamen auf Punkt Java übereinstimmen muss. Java besitzt acht primitive Datentypen: byte, short, int und long für Ganzzahlen, float und double für Gleitkommazahlen, char für einzelne Zeichen sowie boolean für true und false. Merke dir für die Praxis: Nutze standardmäßig int und double, und vergiss bei großen long-Literalen das L sowie bei float das f nicht. String ist dagegen eine Klasse und kein primitiver Typ. Achte bei der Verkettung mit Plus auf die Auswertung von links nach rechts: "java" plus 4 plus 2 ergibt "java42", während 4 plus 2 plus "java" zu "6java" wird. Typische Klausurfalle: Dateiname und Klassenname müssen exakt passen, und im Java-Code steht immer ein Dezimalpunkt statt eines Kommas.'
    },
    {
      id: 'soop-vl-02',
      number: 2,
      title: 'VL 02: Operatoren & Scanner',
      subtitle: 'SOOP · Skript Kap. 02–03 · Arithmetik, Casting & JACK-Scanner',
      durationMin: 7,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        'Arithmetische Operatoren (+, -, *, /, %), Ganzzahldivision und explizites Casting (Typecast) sicher beherrschen',
        'Eingaben mit java.util.Scanner (nextInt, nextDouble, next, nextLine, next().charAt(0)) fehlerfrei umsetzen',
        'Die wichtigsten JACK-Regeln (genau EIN Scanner(System.in)) und die nextInt/nextLine-Pufferfalle vermeiden'
      ],
      sections: [
        {
          heading: 'Arithmetik, Ganzzahldivision & Modulo',
          body: 'Der gefährlichste Anfängerfehler in Java ist die Ganzzahldivision: Wenn beide Operanden int sind, schneidet Java die Nachkommastellen ab (5 / 2 ergibt 2; 4 / 3 ergibt 1!). Für echte Gleitkommadivision muss mindestens ein Operand double sein (5.0 / 2 oder (double) a / b). Der Modulo-Operator % liefert den Divisionsrest und ist zentral für Teilbarkeit (n % 2 == 0), Zyklisierung ((tag - 1) % 365) und Ziffernextraktion (n % 10).',
          formula: 'int ganz = 5 / 2;              // 2\ndouble exakt = 5.0 / 2;        // 2.5\ndouble volumen = (4.0 / 3.0) * Math.PI * r * r * r;\nint letzteZiffer = n % 10;\nint ohneLetzte = n / 10;'
        },
        {
          heading: 'Explizite Typumwandlung (Typecast)',
          body: 'Eine Zuweisung von double an int verbietet der Compiler wegen drohendem Informationsverlust. Mit einem expliziten Typecast (int) d werden Nachkommastellen bewusst abgeschnitten (kein kaufmännisches Runden!). Umgekehrt erweitert Java int implizit zu double. Auch zwischen char und int lässt sich casten: (int) \'a\' ergibt 97, (char) 65 ergibt \'A\'.',
          formula: 'double d = 5.9;\nint x = (int) d;         // x == 5 (abgeschnitten!)\ndouble q = (double) 7 / 2; // 3.5\nint ziffer = \'7\' - \'0\';   // 7'
        },
        {
          heading: 'Eingaben mit Scanner (Multi-Input & Pufferfalle)',
          body: 'Für Tastatureingaben importiert man java.util.Scanner und erzeugt in main() genau EIN Objekt Scanner sc = new Scanner(System.in). Mehrere Werte (z.B. Rechteck a & b oder BMI Gewicht & Größe) werden nacheinander über denselben Scanner eingelesen (nextInt, nextDouble, next, nextLine). Weil Scanner kein nextChar() besitzt, liest man Zeichen über sc.next().charAt(0). Nach nextInt() oder nextDouble() bleibt der Zeilenumbruch im Puffer — vor einem anschließenden nextLine() muss daher zwingend ein leeres sc.nextLine() den Puffer leeren!',
          formula: 'import java.util.Scanner;\nScanner sc = new Scanner(System.in);\nint alter = sc.nextInt();\nsc.nextLine(); // Zeilenumbruch aus Puffer entfernen!\nString name = sc.nextLine();\nchar buchstabe = sc.next().charAt(0);\nsc.close();'
        }
      ],
      examTraps: [
        'Niemals zwei Scanner(System.in) anlegen — im automatischen Testsystem JACK führt das sofort zu NoSuchElementException!',
        'Nach sc.nextInt() / sc.nextDouble() vor sc.nextLine() immer ein extra sc.nextLine() zur Pufferleerung einfügen.',
        'Bei Formeln wie Celsius->Fahrenheit (c * 9.0 / 5.0 + 32.0) oder Kugelvolumen (4.0 / 3.0) niemals int/int schreiben!'
      ],
      podcastScript: 'Willkommen zu VL 02: Operatoren, Casting und Scanner. Beginnen wir mit der wohl häufigsten Java-Falle überhaupt: der Ganzzahldivision. Teilst du zwei int-Werte wie 5 durch 2 oder 4 durch 3, schneidet Java die Nachkommastellen gnadenlos ab. Schreib also bei Formeln wie Celsius in Fahrenheit immer 9.0 durch 5.0 oder caste mindestens einen Operanden mit double in Klammern. Ein expliziter Typecast von double nach int schneidet ebenfalls einfach ab und rundet nicht kaufmännisch. Der Modulo-Operator Prozent liefert den Divisionsrest und hilft dir bei Teilbarkeitsprüfungen oder beim Zerlegen von Ziffern mit n Modulo 10. Für Eingaben nutzt du java.util.Scanner. Die goldene JACK-Regel für Testat 1 lautet: Lege immer genau einen einzigen Scanner auf System.in in main an und lies alle Eingaben der Reihe nach über dieses eine Objekt ein. Brauchst du ein einzelnes Zeichen, nutze sc.next().charAt(0). Und wenn auf nextInt oder nextDouble ein nextLine folgt, schiebe unbedingt ein leeres sc.nextLine dazwischen, um das verbliebene Enter-Zeichen aus dem Puffer zu räumen.'
    },
    {
      id: 'soop-vl-03',
      number: 3,
      title: 'VL 03: Verzweigungen if/else & switch',
      subtitle: 'SOOP · Skript Kap. 03 · Logik, Vergleichsoperatoren & Fallunterscheidung',
      durationMin: 6,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        'Vergleichsoperatoren (==, !=, <, <=, >, >=) und logische Operatoren (&&, ||, !) mit Short-Circuit-Verhalten anwenden',
        'Mehrstufige if / else if / else-Ketten für Intervalle, Tarife, Noten und Grenzwerte sauber strukturieren',
        'switch / case mit break, gewolltem Fall-Through und default sicher einsetzen'
      ],
      sections: [
        {
          heading: 'Vergleichs- & Logische Operatoren',
          body: 'Vergleichsoperatoren liefern stets einen boolean. Mit && (logisches UND), || (logisches ODER) und ! (NICHT) kombiniert man Bedingungen. Java wertet && und || mit Kurzschlussauswertung (Short-Circuit) aus: Ist bei a && b bereits a false, wird b gar nicht mehr ausgewertet — ideal als Schutz vor Division durch 0 oder NullPointerException. Bei Strings prüft == nur die Speicheradresse; inhaltliche Gleichheit prüft man immer mit s1.equals(s2) oder s1.equalsIgnoreCase(s2).',
          formula: 'if (b != 0 && a % b == 0) { ... } // sicher dank Short-Circuit\nboolean schaltjahr = (j % 4 == 0 && j % 100 != 0) || (j % 400 == 0);\nif (ort.equals("Kamp-Lintfort")) { ... }'
        },
        {
          heading: 'if / else if / else & Intervall-Logik',
          body: 'In Testat 1 und in Klausur Aufgabe 1 (z.B. Klausurnoten, Wetter-Kategorie, BMI, LKW-Maut, Dreieckstyp) sind gestaffelte Fallunterscheidungen Standard. Prüfe ungültige Werte immer zuerst (Guard Clause) und arbeite die Intervalle streng monoton von unten nach oben ab. Geschweifte Klammern {} sollten auch bei einzeiligen Blöcken gesetzt werden, um schwer auffindbare Wartungsfehler zu vermeiden.',
          formula: 'if (p < 0 || p > 100) return -1;\nelse if (p < 50) return 5;\nelse if (p < 55) return 4;\nelse if (p < 70) return 3;\nelse if (p < 85) return 2;\nelse return 1;'
        },
        {
          heading: 'switch / case & Fall-Through',
          body: 'switch vergleicht einen Ausdruck (Ganzzahl, char oder String) direkt mit konstanten case-Sprungmarken. Achtung: Ein case ist kein Block — ohne break läuft die Ausführung in alle folgenden cases weiter (Fall-Through)! Das Weglassen von break ist nur dann sinnvoll, wenn mehrere Fälle dieselbe Aktion teilen (z.B. Monate mit 30 Tagen). Der default-Zweig fängt alle übrigen Werte ab.',
          formula: 'switch (monat) {\n    case 2: return 28;\n    case 4: case 6: case 9: case 11: return 30;\n    case 1: case 3: case 5: case 7: case 8: case 10: case 12: return 31;\n    default: return -1;\n}'
        }
      ],
      examTraps: [
        'Fehlendes break in switch/case führt zum ungewollten Fall-Through in den nächsten Zweig!',
        'Immer exakt auf < vs. <= an Intervallgrenzen achten (z.B. BMI < 18.5 vs. <= 18.5 oder Maut < 7.5t).',
        'Bei Dreieckstyp zuerst a <= 0 || b <= 0 || c <= 0 und die Dreiecksungleichung (a + b <= c etc.) prüfen!'
      ],
      podcastScript: 'Willkommen zu VL 03: Verzweigungen mit if, else und switch. Bedingungen liefern in Java immer einen Wahrheitswert vom Typ boolean. Dank Short-Circuit-Auswertung bei doppeltem Und und doppeltem Oder bricht Java die Prüfung sofort ab, sobald das Ergebnis feststeht. So schützt du dich etwa mit b ungleich 0 und a Modulo b gleich 0 vor einer Division durch Null. Bei Strings gilt eisern: niemals doppeltes Gleichheitszeichen verwenden, sondern immer Punkt equals. In Klausur Aufgabe 1 und in Testat 1 begegnen dir fast immer gestaffelte Intervallprüfungen wie BMI, Klausurnoten, Wetterstatus oder LKW-Maut. Prüfe dort ungültige Randfälle immer ganz am Anfang und arbeite die Grenzen dann sauber der Reihe nach ab. Bei switch und case ist jedes case lediglich eine Sprungmarke. Vergisst du das break, rutscht das Programm in die nächsten Fälle hinein. Genau dieses Fall-Through kannst du aber gezielt nutzen, wenn mehrere Werte wie die Monate April, Juni, September und November dasselbe Ergebnis liefern sollen.'
    },
    {
      id: 'soop-vl-04',
      number: 4,
      title: 'VL 04: Schleifen & Pyramiden',
      subtitle: 'SOOP · Skript Kap. 04 · while, do-while, for & Testat-2-Muster',
      durationMin: 8,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        'while (kopfgesteuert), do-while (fußgesteuert), for (Zählschleife) und for-each gezielt auswählen',
        'Abbruchmuster (Sentinel-Wert wie 0, Eingabevalidierung, Akkumulator-Pattern) sauber programmieren',
        'Verschachtelte Schleifen für alle Pyramiden-Varianten (links, rechts, zentriert, hohl, umgedreht, Zahlen-Pyramiden) herleiten'
      ],
      sections: [
        {
          heading: 'while, do-while, for & Enhanced-for',
          body: 'Java bietet drei klassische Schleifentypen plus for-each: Die kopfgesteuerte while-Schleife prüft vor dem Eintritt (0 oder mehr Durchläufe — ideal für unbekannte Eingabelängen bis Abbruchwert 0 oder den Euklidischen ggT). Die fußgesteuerte do-while-Schleife läuft mindestens einmal (ideal für Eingabevalidierung mit umgekehrter Bedingung: wiederholen solange Eingabe ungültig). Die for-Schleife bündelt Initialisierung, Bedingung und Schrittweite für feste Zählbereiche. break und continue sollten im Sinne guter Lesbarkeit vermieden werden.',
          formula: '// Sentinel-Pattern (bis 0 einlesen):\nint sum = 0, z = sc.nextInt();\nwhile (z != 0) { sum += z; z = sc.nextInt(); }\n\n// Validierung mit do-while:\nint monat;\ndo { monat = sc.nextInt(); } while (monat < 1 || monat > 12);'
        },
        {
          heading: 'Verschachtelte Schleifen & Pyramiden-Baukasten',
          body: 'Pyramiden sind der Klassiker in Testat 2. Die äußere Schleife steuert die Zeile i (von 1 bis h, oder umgedreht von h bis 1). In jeder Zeile drucken innere Schleifen zuerst die führenden Leerzeichen (meist h - i) und danach die Symbole (i Stück bei links-/rechtsbündig, 2 * i - 1 bei zentriert). Am Zeilenende steht genau ein System.out.println(). Bei hohlen Pyramiden druckt man \'*\' nur am linken Rand (j == 1), am rechten Rand (j == 2 * i - 1) oder in der Bodenzeile (i == h).',
          formula: '// Zentrierte hohle Pyramide:\nfor (int i = 1; i <= h; i++) {\n    for (int l = 1; l <= h - i; l++) System.out.print(" ");\n    for (int j = 1; j <= 2 * i - 1; j++) {\n        System.out.print((j == 1 || j == 2 * i - 1 || i == h) ? "*" : " ");\n    }\n    System.out.println();\n}'
        },
        {
          heading: 'Ziffern-Schleifen & Miniprojekt-2-Pyramide',
          body: 'Mit while (n > 0) zerlegt man Ganzzahlen ziffernweise über n % 10 (letzte Ziffer) und n /= 10 (abschneiden). Bei der Miniprojekt-2-Zahlenpyramide bestimmt man zuerst die maximale Zahl über die Gauß-Formel p = h * (h + 1) / 2, um zu unterscheiden, ob zweistellige Blöcke (p <= 99, Breite 4, Einrückung (h - i) * 2) oder dreistellige Blöcke (p >= 100, Breite 6, Einrückung (h - i) * 3) gedruckt werden.',
          formula: '// Erste Ziffer per Schleife:\nwhile (n >= 10) { n /= 10; }\n// Gauß-Summe für MP2-Pyramide:\nint p = h * (h + 1) / 2;'
        }
      ],
      examTraps: [
        'Keine überflüssigen Leerzeichen rechts am Zeilenende einer Pyramide ausgeben (JACK vergleicht exakt!).',
        'Bei do { ... } while (Bedingung); das Semikolon am Ende nicht vergessen und die Abbruchbedingung negiert denken!',
        'Produkte (z.B. Fakultät) immer mit 1 initialisieren, Summen mit 0; Schleifenvariable in while unbedingt verändern (sonst Endlosschleife).'
      ],
      podcastScript: 'Willkommen zu VL 04: Schleifen und Pyramiden. Du brauchst drei Schleifentypen aus dem Effeff: while als kopfgesteuerte Schleife, wenn du die Anzahl der Durchläufe vorher nicht kennst, zum Beispiel beim Aufsummieren bis zur Null oder beim Euklidischen ggT. do-while als fußgesteuerte Schleife läuft garantiert mindestens einmal und eignet sich perfekt zur Eingabeprüfung, wobei du die Bedingung für ungültige Eingaben formulierst. Und die for-Schleife ist deine erste Wahl für klare Zählbereiche. Für Testat 2 ist das Pyramiden-Prinzip entscheidend: Die äußere Schleife zählt die Zeilen i von 1 bis h oder rückwärts von h bis 1. Innen kommt erst eine Schleife für h minus i Leerzeichen, dann eine für die Sterne — i Sterne bei bündigen, 2 mal i minus 1 bei zentrierten Pyramiden — und am Ende genau ein println. Bei hohlen Figuren druckst du Sterne nur am Rand j gleich 1, am rechten Rand oder in der letzten Zeile i gleich h. Achte unbedingt darauf, rechts hinter den Sternen keine zusätzlichen Leerzeichen auszugeben.'
    },
    {
      id: 'soop-vl-05',
      number: 5,
      title: 'VL 05: Methoden & Strings',
      subtitle: 'SOOP · Skript Kap. 05 · Signatur, Call-by-Value, Zeichenanalyse & Palindrome',
      durationMin: 7,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        'Methodenkopf, Signatur (Name + Parameterliste ohne Rückgabetyp), Ausgabe vs. Rückgabe (return) sauber trennen',
        'Lokalen Scope, formale vs. konkrete Parameter und Call-by-Value bei primitiven Typen erklären',
        'String- und Character-Methoden (length(), charAt, substring, toLowerCase, split, Character.isLetter) für Zähl- & Palindromaufgaben anwenden'
      ],
      sections: [
        {
          heading: 'Aufbau, Signatur & Ausgabe vs. Rückgabe',
          body: 'Methoden kapseln wiederkehrende Algorithmen als Black Box (externe Sicht) mit klarer Schnittstelle. Die Signatur besteht ausschließlich aus dem Methodennamen und den Parametertypen — der Rückgabetyp gehört NICHT zur Signatur! Entscheidend für Klausur & JACK: Ausgabe (System.out.println für Benutzer) ist etwas völlig anderes als Rückgabe (return an den Aufrufer). Sobald das Ergebnis feststeht, darf man die Methode mit einem vorzeitigen return (Methodenausbruch) verlassen.',
          formula: 'public static boolean enthaeltDrei(int n) {\n    while (n > 0) {\n        if (n % 10 == 3) return true; // Methodenausbruch\n        n = n / 10;\n    }\n    return false;\n}'
        },
        {
          heading: 'Lokaler Scope & Call-by-Value',
          body: 'Variablen gelten nur innerhalb ihres umschließenden Blocks {}. Beim Aufruf einer Methode mit primitiven Parametern (int, double, boolean, char) wird eine Kopie des Wertes übergeben (Call-by-Value). Änderungen am Parameter innerhalb der Methode haben keinerlei Auswirkung auf die ursprüngliche Variable beim Aufrufer. Bei Referenztypen (Arrays, Objekte) wird hingegen die Referenz kopiert — Änderungen am Objektinhalt wirken nach außen!',
          formula: 'public static void verdopple(int x) { x = x * 2; } // ändert Original NICHT\n// In main(): int a = 5; verdopple(a); -> a bleibt 5!'
        },
        {
          heading: 'Strings, Character-Hilfsmethoden & Palindrome',
          body: 'Strings sind unveränderlich (immutable) und besitzen 0-basierte Zeichenindizes von 0 bis s.length() - 1. Für Testat 2 & Klausur-Aufgaben (Zeichenzaehler, splitPaare, Palindrom, Anagramm) sind s.charAt(i), s.substring(start, end), s.toLowerCase(), s.replace(" ", ""), s.split(" ") sowie Character.isLetter(c), Character.toLowerCase(c) und Character.isUpperCase(c) unverzichtbar.',
          formula: '// Palindrom bereinigt (nur Buchstaben, IgnoreCase):\nString c = "", r = "";\nfor (int i = 0; i < t.length(); i++) {\n    if (Character.isLetter(t.charAt(i))) c += Character.toLowerCase(t.charAt(i));\n}\nfor (int i = c.length() - 1; i >= 0; i--) r += c.charAt(i);\nreturn c.equals(r);'
        }
      ],
      examTraps: [
        'In Klausur-Methoden mit Rückgabetyp (z.B. int, String, int[]) niemals nur System.out.println(...) schreiben, sondern per return zurückgeben!',
        'Methodensignaturen aus der Aufgabenstellung niemals verändern (Name, Parametertypen, Rückgabetyp exakt einhalten).',
        'String-Länge hat Klammern: s.length() — Array-Länge hat KEINE Klammern: a.length!'
      ],
      podcastScript: 'Willkommen zu VL 05: Methoden und Strings. Eine Methode besteht aus Methodenkopf und Methodenrumpf. Merke dir für Theoriefragen ganz genau: Die Signatur besteht nur aus dem Methodennamen und der Parameterliste — der Rückgabetyp gehört nicht dazu. Trenne außerdem strikt zwischen Ausgabe mit System.out.println und Rückgabe mit return: In Klausuren und JACK-Methodentests wird fast immer der Rückgabewert geprüft, nicht die Konsolenausgabe. Bei primitiven Datentypen gilt Call-by-Value: Die Methode arbeitet nur auf einer Kopie des Wertes, das Original beim Aufrufer bleibt unverändert. Bei Strings sind Zeichen nullbasiert von 0 bis s.length() minus 1 indiziert. Für Zeichenzähler, Wörterzählen und Palindrome brauchst du charAt, substring, toLowerCase, split und die Hilfsklasse Character mit isLetter und isUpperCase. Und denk daran: s.length() hat runde Klammern, a.length bei Arrays nicht.'
    },
    {
      id: 'soop-vl-06',
      number: 6,
      title: 'VL 06: 1D- & 2D-Arrays',
      subtitle: 'SOOP · Skript Kap. 06 · Speicherreferenzen, java.util.Arrays & Matrizen',
      durationMin: 8,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        '1D-Arrays deklarieren, durchlaufen, suchen (erstePosition), filtern (deleteElements) und mit Arrays.copyOf echt kopieren',
        'Referenzsemantik (Aliasing, Call-by-Reference-Effekt) sicher beherrschen und Originalarrays unverändert lassen',
        '2D-Arrays als Arrays von Arrays (m.length, m[i].length) für Zeilensummen, Diagonalen, Transponieren & Schneckenhaus einsetzen'
      ],
      sections: [
        {
          heading: '1D-Arrays, Indizes & Referenzsemantik',
          body: 'Ein Array fasst Elemente desselben Typs mit fester Länge zusammen. Indizes laufen von 0 bis a.length - 1; Zugriffe außerhalb lösen eine ArrayIndexOutOfBoundsException aus. Da Arrays Referenztypen sind, kopiert int[] b = a nur die Speicheradresse (Aliasing)! Auch bei der Übergabe an Methoden wird die Referenz übergeben, sodass Änderungen an a[i] das Original verändern. Wenn die Aufgabe „Original unverändert lassen“ fordert (z.B. Probeklausur deleteElements), muss ein neues Array angelegt werden.',
          formula: 'int[] kopie = Arrays.copyOf(a, a.length);\nint[] teil = Arrays.copyOfRange(a, 2, 5); // Index 2..4 (5 exklusiv!)\nSystem.out.println(Arrays.toString(kopie));\nboolean gleich = Arrays.equals(a, kopie);'
        },
        {
          heading: 'Testat-3- & Klausur-Patterns auf 1D-Arrays',
          body: 'Im echten Testat 3 und in Altklausuren tauchen immer wieder vier Kernmuster auf: (1) Vektoren addieren (c[i] = a[i] + b[i]), (2) Erste Position suchen (bei erstem Treffer sofort return i, nach der Schleife return -1), (3) Sortiertheit prüfen (Schleife nur bis a.length - 1 wegen a[i + 1]!) sowie (4) Filtern ohne ArrayList (erst passende Elemente zählen, dann Ergebnis-Array exakt anlegen — oder tmp-Array + Arrays.copyOf(tmp, k)). Bei Min/Max immer mit a[0] oder Integer.MIN_VALUE starten, niemals mit 0!',
          formula: '// Testat 3: Aufsteigend sortiert?\nfor (int i = 0; i < a.length - 1; i++) {\n    if (a[i] > a[i + 1]) return false;\n}\nreturn true;'
        },
        {
          heading: '2D-Arrays (Matrizen & unregelmäßige Arrays)',
          body: 'Ein 2D-Array int[][] m ist ein Array von Zeilen-Arrays: m.length liefert die Zeilenzahl, m[i].length die Länge der i-ten Zeile (wichtig auch für unregelmäßige Arrays wie das Pyramiden-Array aus Klausur 2025!). Klassiker sind findeReiheMitMaxSumme (Testat 3), Hauptdiagonale m[i][i], Nebendiagonale m[i][n - 1 - i], Spaltensumme, Transponierung t[j][i] = m[i][j], Max-Position {r, c} (Klausur 2025) und das spiralförmige Schneckenhaus (Klausur 2024 Bonus).',
          formula: '// Testat 3: Zeile mit maximaler Summe zurückgeben\nint max = Integer.MIN_VALUE;\nint[] best = null;\nfor (int i = 0; i < m.length; i++) {\n    int sum = 0;\n    for (int j = 0; j < m[i].length; j++) sum += m[i][j];\n    if (sum > max) { max = sum; best = m[i]; }\n}\nreturn best;'
        }
      ],
      examTraps: [
        'Bei Nachbarvergleichen a[i] vs. a[i+1] (z.B. istAufsteigend, Bergsteigen) läuft die Schleife zwingend bis i < a.length - 1!',
        'Maximum-Suche niemals mit max = 0 initialisieren — bei rein negativen Werten liefert 0 das falsche Ergebnis! Immer a[0] oder Integer.MIN_VALUE nutzen.',
        'Arrays.copyOfRange(a, from, to): der Endindex to ist EXKLUSIV! Und für echte Array-Aufgaben in JACK ist ArrayList verboten.'
      ],
      podcastScript: 'Willkommen zu VL 06: Eindimensionale und zweidimensionale Arrays. Ein Array hat eine feste Länge, die du ohne Klammern über a.length abfragst, mit Indizes von 0 bis a.length minus 1. Arrays sind Referenztypen: Schreibst du int[] b gleich a, zeigen beide auf denselben Speicher. Echte Kopien erzeugst du mit einer Schleife oder Arrays.copyOf. Für Testat 3 solltest du vier Muster blind beherrschen: Vektoren elementweise addieren, die erste Position mit sofortigem return i und minus 1 am Ende finden, aufsteigende Sortierung mit Schleifengrenze bis a.length minus 1 prüfen und in einer 2D-Matrix die Zeile mit der größten Summe zurückgeben. Bei 2D-Arrays gilt: m.length ist die Anzahl der Zeilen, m[i].length die Länge der jeweiligen Zeile — das funktioniert auch bei dreieckigen Pyramiden-Arrays aus der Klausur 2025. Starte jede Maximumsuche mit a[0] oder Integer.MIN_VALUE, niemals mit 0, sonst scheiterst du an negativen Zahlen.'
    },
    {
      id: 'soop-vl-07',
      number: 7,
      title: 'VL 07: Rekursion',
      subtitle: 'SOOP · Skript Kap. 07 · Basisfall, Call-Stack, Endrekursion & Array-Rekursion',
      durationMin: 6,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        'Jede rekursive Methode aus Abbruchbedingung (Basisfall) und Rekursionsschritt (Problemverkleinerung) aufbauen',
        'Die Arbeitsweise des Call-Stacks (Rückweg-Berechnung vs. StackOverflowError bei fehlendem Basisfall) erklären',
        'Klassische Rekursionen (Fakultät, Fibonacci, ggT, Quersumme, String-Reverse, Palindrom, Türme von Hanoi) und Array-Rekursion (Wrapper vs. copyOfRange) implementieren'
      ],
      sections: [
        {
          heading: 'Prinzip, Abbruchbedingung & Call-Stack',
          body: 'Rekursion führt ein Problem auf eine kleinere Instanz desselben Problems plus eine einfache Operation zurück. Vor jedem rekursiven Aufruf muss die Abbruchbedingung (Basisfall) stehen — fehlt sie oder wird sie nie erreicht, wächst der Call-Stack bis zum StackOverflowError (im Unterschied zur Endlosschleife terminiert eine Endlosrekursion mit Absturz!). Bei Fakultät n * fakultaet(n - 1) werden die Zwischenwerte auf dem Stack gesichert und erst auf dem Rückweg multipliziert; beim Turbo-Euklid ggT(y, x % y) liegt dagegen Endrekursion vor.',
          formula: 'public static long fakultaet(int n) {\n    if (n <= 1) return 1;          // Basisfall\n    return n * fakultaet(n - 1);   // Rekursionsschritt\n}\npublic static int ggt(int x, int y) {\n    if (y == 0) return x;\n    return ggt(y, x % y);          // Endrekursion\n}'
        },
        {
          heading: 'Ziffern-, String- & Baum-Rekursionen',
          body: 'Auf Zahlen verkleinert man das Problem per Ganzzahldivision durch 10 (quersummeRek(n / 10) + n % 10). Auf Strings verkleinert man mit substring(1) (String-Reverse) oder substring(1, s.length() - 1) (Palindrom). Bei doppelter Rekursion (Fibonacci fib(n-1) + fib(n-2), Türme von Hanoi) verzweigt sich der Aufrufbaum exponentiell — iterativ oder mit Memoisierung ist deutlich effizienter, aber die rekursive Definition ist extrem kompakt.',
          formula: 'public static String reverseRek(String s) {\n    if (s.length() <= 1) return s;\n    return reverseRek(s.substring(1)) + s.charAt(0);\n}\npublic static int quersummeRek(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + quersummeRek(n / 10);\n}'
        },
        {
          heading: 'Rekursion auf Arrays (Wrapper vs. Kopie)',
          body: 'Für Rekursion auf Arrays gibt es laut Skript zwei Strategien: (1) Eine Hilfsmethode mit zusätzlichem Positions-Index pos (z.B. summeRek(int[] a, int pos)), versteckt hinter einer öffentlichen Wrapper-Methode summe(int[] a) -> effizient, da keine Kopien entstehen. (2) Übergabe einer verkleinerten Kopie per Arrays.copyOfRange(a, 1, a.length) -> kein Wrapper nötig, aber teure Kopieroperationen bei jedem Schritt.',
          formula: '// Mit Wrapper (speicherschonend):\npublic static int summe(int[] a) { return summeRek(a, 0); }\nprivate static int summeRek(int[] a, int pos) {\n    if (pos >= a.length) return 0;\n    return a[pos] + summeRek(a, pos + 1);\n}'
        }
      ],
      examTraps: [
        'Basisfall IMMER vor dem rekursiven Aufruf prüfen und auch Randwerte wie n == 0 oder leeren String "" abdecken!',
        'Rekursion hat bei Fakultät/Summe dieselbe Laufzeit O(n) wie eine Schleife, aber höheren Speicherbedarf O(n) auf dem Call-Stack.',
        'Bei istPalindromRek(s) ist der Basisfall s.length() <= 1 (deckt gerade UND ungerade Wortlängen ab!).'
      ],
      podcastScript: 'Willkommen zu VL 07: Rekursion. Rekursion bedeutet, dass eine Methode sich selbst mit einem kleineren Teilproblem aufruft. Zwei Bestandteile sind Pflicht: erstens die Abbruchbedingung als Basisfall ganz oben, und zweitens der Rekursionsschritt, der sicher auf diesen Basisfall zuläuft. Fehlt die Abbruchbedingung, läuft der Call-Stack voll und Java wirft einen StackOverflowError. Im Vergleich zu einer Schleife braucht die rekursive Lösung zusätzlichen Speicher auf dem Stack, weil jeder offene Methodenaufruf seine lokalen Variablen sichert, bis das Ergebnis auf dem Rückweg zusammengesetzt wird. Wichtige Prüfungsbeispiele sind Fakultät, Fibonacci, der endrekursive Euklidische ggT, Quersumme über n Modulo 10 plus Rekursion auf n durch 10, sowie String-Umkehrung und Palindrom mit substring. Bei Rekursion auf Arrays kennst du zwei Wege: Entweder elegant und schnell über eine Wrapper-Methode mit Index-Parameter, oder über Arrays.copyOfRange, was zwar kürzer aussieht, aber bei jedem Aufruf ein neues Array kopiert.'
    },
    {
      id: 'soop-vl-08',
      number: 8,
      title: 'VL 08: Objektorientierung, Vererbung, Polymorphie & UML',
      subtitle: 'SOOP · Skript Kap. 08 · Testat 4 & Klausur-Aufgabe 4 (Bank / Figuren)',
      durationMin: 9,
      slidesPdf: 'slides/soop/soop-theorie.pdf',
      extraPdfs: SOOP_EXTRA_PDFS,
      learningGoals: [
        'Klassen, Objekte, Kapselung (private, Getter/Setter), Konstruktoren (Default, überladen, Copy, this(...)) & static beherrschen',
        'Vererbung (extends, super(...), Konstruktor-Aufrufreihenfolge) und Zuweisungskompatibilität (Widening, Narrowing, instanceof) anwenden',
        'Überschreiben & Polymorphie (späte/dynamische Bindung) vom Verdecken von Attributen unterscheiden',
        'Objekt-Arrays ohne ArrayList (Bank/Konto, Figuren/Rechteck/Kreis/Quadrat) sowie UML-Klassendiagramme exakt in Java umsetzen'
      ],
      sections: [
        {
          heading: 'Klassen, Kapselung, Konstruktoren & static',
          body: 'Eine Klasse ist die Schablone, ein mit new erzeugtes Objekt ist die konkrete Instanz mit eigenem Zustand (Attribute) und Verhalten (Methoden). Dank Kapselung sind Attribute private und werden kontrolliert über Konstruktoren und Getter/Setter angesprochen. Sobald ein eigener parametrisierter Konstruktor existiert, erzeugt Java KEINEN parameterlosen Default-Konstruktor mehr! Konstruktoren können mit this(...) an einen anderen Konstruktor derselben Klasse delegieren. static-Attribute (Klassenvariablen wie Konto.nextNumber) teilen sich alle Objekte einer Klasse.',
          formula: 'public class Konto {\n    private int nummer;\n    private double guthaben, dispo;\n    private static int nextNumber = 1;\n    public Konto() { this(0.0, 0.0); }\n    public Konto(double guthaben, double dispo) {\n        this.guthaben = guthaben; this.dispo = dispo;\n        this.nummer = Konto.nextNumber++;\n    }\n}'
        },
        {
          heading: 'Vererbung, super(...) & Konstruktor-Reihenfolge',
          body: 'Mit extends erweitert eine Unterklasse ihre Oberklasse (z.B. Guthabenkonto extends Konto oder Quadrat extends Rechteck). Bei new laufen Konstruktoren streng von oben nach unten ab: (1) Oberklassen-Konstruktor bis Object, (2) Attribute in Deklarationsreihenfolge, (3) eigener Konstruktorrumpf. super(...) bzw. this(...) muss immer die erste Anweisung im Konstruktor sein — beide schließen sich gegenseitig aus. Attribute in Unterklassen verdecken gleichnamige Oberklassen-Attribute; Methoden mit gleichem Kopf überschreiben sie.',
          formula: 'public class Guthabenkonto extends Konto {\n    public Guthabenkonto() { super(0.0, 0.0); }\n    public Guthabenkonto(double guthaben) { super(guthaben, 0.0); }\n}'
        },
        {
          heading: 'Polymorphie, Widening/Narrowing & UML',
          body: 'Eine Variable vom Oberklassentyp darf auf jedes Objekt einer Unterklasse zeigen (Widening, z.B. Figur f = new Kreis(2);). Umgekehrt erfordert Narrowing einen expliziten Cast nach vorherigem instanceof-Check. Bei einem Methodenaufruf wie liste[i].flaeche() entscheidet zur Laufzeit der tatsächliche Objekttyp (späte/dynamische Bindung = Polymorphie). Im UML-Klassendiagramm bedeuten - private, + public, # protected, unterstrichen static, ein leerer geschlossener Pfeil Vererbung (ist-ein) und eine Assoziation/Raute Komposition (hat-ein, z.B. Bank hat Konto[]).',
          formula: '// Polymorphie-Klassiker (Klausur 2024 & 2025):\npublic double gesamtFlaeche() {\n    double sum = 0.0;\n    for (int i = 0; i < this.liste.length; i++) {\n        if (this.liste[i] != null) sum += this.liste[i].flaeche();\n    }\n    return sum;\n}'
        }
      ],
      examTraps: [
        'Sobald du einen eigenen Konstruktor schreibst, entfällt der automatische Default-Konstruktor — definiere ihn bei Bedarf explizit!',
        'In Klausuren wie Bank/Konto sind echte Arrays (Konto[] + Arrays.copyOf) statt ArrayList Pflicht, und Methoden geben per return zurück (kein println!).',
        'Bei null-Einträgen in Objekt-Arrays (z.B. Figur[] liste) immer vorher if (liste[i] != null) prüfen (NullPointerException-Schutz!).',
        'this(...) und super(...) müssen an erster Stelle im Konstruktor stehen und dürfen nicht gleichzeitig im selben Konstruktor vorkommen.'
      ],
      podcastScript: 'Willkommen zur wichtigsten Klausur-Vorlesung, VL 08: Objektorientierung, Vererbung, Polymorphie und UML. Klassen sind Baupläne für Objekte und kapseln private Attribute zusammen mit öffentlichen Methoden. Vergiss nie: Sobald du einen eigenen Konstruktor mit Parametern anlegst, erzeugt Java keinen parameterlosen Default-Konstruktor mehr. Mit static teilst du ein Attribut über alle Instanzen einer Klasse, wie die automatische Kontonummer in der Probeklausur. Bei Vererbung mit extends gilt eine feste Konstruktor-Reihenfolge: Zuerst der Oberklassen-Konstruktor bis hinauf zu Object, dann die Attribute, dann der eigene Rumpf. Ein Aufruf von super oder this muss immer die allererste Zeile im Konstruktor sein. Das Herzstück von Klausur Aufgabe 4 ist Polymorphie: Ein Array vom Typ Figur enthält gemischt Rechtecke, Quadrate und Kreise — das nennt man Widening. Beim Aufruf liste[i].flaeche() wählt Java dank später Bindung automatisch die passende überschriebene Methode des echten Objekts. Prüfungs-Tipp: Prüfe Objekt-Arrays auf null, verwende echte Arrays mit Arrays.copyOf statt ArrayList und lies im UML die Sichtbarkeiten Minus für private, Plus für public und Raute für protected exakt ab.'
    }
  ];

  if (typeof window !== 'undefined') {
    window.LECTURES_BY_SUBJECT = window.LECTURES_BY_SUBJECT || (typeof LECTURES_BY_SUBJECT !== 'undefined' ? LECTURES_BY_SUBJECT : {});
    window.LECTURES_BY_SUBJECT['soop-java'] = SOOP_LECTURES;
  }
  if (typeof LECTURES_BY_SUBJECT !== 'undefined') {
    LECTURES_BY_SUBJECT['soop-java'] = SOOP_LECTURES;
  }
})();
