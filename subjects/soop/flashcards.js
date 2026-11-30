/* Verified 240 Flashcards for SOOP (Java) */
const SOOP_FLASHCARDS = [
  {
    "id": "fc-soop-java-001",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Welche 8 primitiven Datentypen gibt es in Java?",
    "back": "byte, short, int, long, float, double, char, boolean.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-002",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie viele Bits belegt ein int in Java und was ist sein Wertebereich?",
    "back": "32 Bit im Zweierkomplement: -2.147.483.648 bis +2.147.483.647 (-2^31 bis 2^31 - 1).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-003",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie viele Bits belegt ein double in Java?",
    "back": "64 Bit (IEEE-754 Double Precision).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-004",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie viele Bits belegt ein long in Java und welches Suffix brauchen große Literale?",
    "back": "64 Bit; Literale außerhalb von int brauchen ein L am Ende (z.B. 3000000000L).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-005",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie viele Bits belegt ein byte in Java?",
    "back": "8 Bit vorzeichenbehaftet: -128 bis +127.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-006",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie viele Bits belegt ein short in Java?",
    "back": "16 Bit vorzeichenbehaftet: -32.768 bis +32.767.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-007",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie viele Bits belegt ein float und welches Suffix braucht ein float-Literal?",
    "back": "32 Bit IEEE-754; Literale brauchen f/F (z.B. 3.14f), sonst gelten sie als double.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-008",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen char und String?",
    "back": "char ist ein primitiver Typ für genau ein 16-Bit-Unicode-Zeichen ('A'); String ist eine Klasse (Referenztyp) für Zeichenketten (\"Hallo\").",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-009",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Welche Werte kann boolean annehmen?",
    "back": "Nur true oder false (nicht 0 oder 1 wie in C!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-010",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Ist String ein primitiver Datentyp?",
    "back": "Nein! String ist ein Referenztyp (Klasse java.lang.String).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-011",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Was bedeutet public static void main(String[] args)?",
    "back": "Der Einstiegspunkt jedes ausführbaren Java-Programms.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-012",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie muss eine Datei heißen, die public class Aufgabe01 enthält?",
    "back": "Exakt Aufgabe01.java (Groß-/Kleinschreibung beachten!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-013",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Warum ist UTF-8 beim Speichern von Java-Dateien für JACK wichtig?",
    "back": "Damit Umlaute (ä, ö, ü, ß) exakt so ausgegeben werden, wie JACK sie erwartet.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-014",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was passiert beim Kompilieren mit javac?",
    "back": "Quellcode (.java) wird in plattformunabhängigen Java-Bytecode (.class) übersetzt.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-015",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Wozu dient die JVM (Java Virtual Machine)?",
    "back": "Sie führt den kompilierten Bytecode (.class) auf dem jeweiligen Betriebssystem aus.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-016",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was ist ein Syntaxfehler (Compilerfehler)?",
    "back": "Ein Verstoß gegen die Java-Grammatik (z.B. fehlendes Semikolon, falscher Typ) — javac bricht ab.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-017",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was ist ein Laufzeitfehler (Runtime Exception)?",
    "back": "Ein Fehler erst während der Ausführung, z.B. Division durch 0 (ArithmeticException) oder ungültiger Array-Index.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-018",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was ist ein logischer Fehler?",
    "back": "Das Programm kompiliert und läuft ohne Absturz, liefert aber falsche Ergebnisse (z.B. < statt <=).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-019",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie deklariert man eine Konstante in Java?",
    "back": "Mit final (in Klassen meist public static final double MWST = 0.19;).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-020",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was ist der Standardwert eines int-Attributs in einer Klasse (ohne Zuweisung)?",
    "back": "0 (bei double: 0.0, bei boolean: false, bei Referenzen/Strings: null).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-021",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Haben lokale Variablen in Methoden einen automatischen Standardwert?",
    "back": "Nein! Lokale Variablen müssen vor der ersten lesenden Verwendung initialisiert werden, sonst Compilerfehler.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-022",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen System.out.print() und System.out.println()?",
    "back": "println() hängt nach der Ausgabe einen Zeilenumbruch an, print() bleibt in derselben Zeile.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-023",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Wie formatiert man eine double-Zahl mit System.out.printf auf 2 Nachkommastellen?",
    "back": "System.out.printf(\"%.2f%n\", wert); (bzw. String.format(\"%.2f\", wert)).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-024",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Schwer",
    "front": "Was passiert bei int x = Integer.MAX_VALUE; x++; in Java?",
    "back": "Ganzzahl-Überlauf (Overflow) ohne Exception: x springt auf Integer.MIN_VALUE (-2147483648).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-025",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was bedeutet der Escape-Ausdruck \\n, \\t und \\\" in einem String?",
    "back": "\\n = Zeilenumbruch, \\t = Tabulator, \\\" = doppeltes Anführungszeichen im String.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-026",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Wie schreibt man einzeilige und mehrzeilige Kommentare in Java?",
    "back": "Einzeilig mit // ..., mehrzeilig mit /* ... */, Javadoc mit /** ... */.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-027",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Was bedeutet camelCase vs. PascalCase in Java?",
    "back": "PascalCase für Klassen (MeinKonto), camelCase für Variablen & Methoden (berechneSumme), UPPER_SNAKE_CASE für Konstanten.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-028",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen Stack-Speicher und Heap-Speicher in Java?",
    "back": "Stack speichert Methodenaufrufe & lokale Primitive/Referenzen; Heap speichert alle mit new erzeugten Objekte und Arrays.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-029",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Mittel",
    "front": "Was macht der Garbage Collector in Java?",
    "back": "Er gibt nicht mehr referenzierte Objekte im Heap automatisch wieder frei.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-030",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Grundlagen & Datentypen",
    "difficulty": "Leicht",
    "front": "Welche Dateiendung hat kompilierter Java-Bytecode?",
    "back": ".class",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-031",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Was ergibt 7 / 2 in Java?",
    "back": "3 (Ganzzahldivision, Nachkommateil wird abgeschnitten!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-032",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Was ergibt 7.0 / 2 oder (double) 7 / 2 in Java?",
    "back": "3.5 (Gleitkommadivision).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-033",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was ergibt double x = 7 / 2;?",
    "back": "3.0! Denn 7 / 2 wird zuerst als int (= 3) berechnet und erst dann zu 3.0 konvertiert.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-034",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Was berechnet der Modulo-Operator %?",
    "back": "Den ganzzahligen Divisionsrest, z.B. 17 % 5 == 2.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-035",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Woran erkennt man mit %, ob eine int-Zahl n gerade ist?",
    "back": "n % 2 == 0.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-036",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Woran erkennt man mit %, ob eine int-Zahl n ungerade ist (auch für negative Zahlen)?",
    "back": "n % 2 != 0 (besser als n % 2 == 1, weil (-3) % 2 == -1 ist!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-037",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Wie erhält man die letzte Ziffer einer positiven int-Zahl n?",
    "back": "n % 10.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-038",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Wie schneidet man die letzte Ziffer einer positiven int-Zahl n ab?",
    "back": "n / 10.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-039",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen = und ==?",
    "back": "= ist eine Zuweisung, == ist ein Vergleich auf Gleichheit.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-040",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Was bedeutet != in Java?",
    "back": "Ungleich (true, wenn beide Seiten verschieden sind).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-041",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Was bedeuten &&, || und !?",
    "back": "&& = logisches UND, || = logisches ODER, ! = logisches NICHT.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-042",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was ist Kurzschluss-Auswertung (Short-Circuit) bei && und ||?",
    "back": "Bei (a && b) wird b nicht ausgewertet, wenn a false ist; bei (a || b) wird b nicht ausgewertet, wenn a true ist.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-043",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Warum verhindert if (y != 0 && x % y == 0) eine ArithmeticException?",
    "back": "Wegen Short-Circuit wird x % y nicht ausgeführt, falls y == 0 ist.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-044",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen ++i (Präfix) und i++ (Postfix)?",
    "back": "++i erhöht zuerst und gibt den neuen Wert zurück; i++ gibt erst den alten Wert zurück und erhöht dann.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-045",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Was bewirkt x += 5;?",
    "back": "Kurzform für x = x + 5;.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-046",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was passiert beim expliziten Cast int n = (int) 3.99;?",
    "back": "Nachkommastellen werden abgeschnitten (nicht gerundet!) -> n == 3.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-047",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was ist implizites Widening (erweiternde Typumwandlung)?",
    "back": "Automatische verlustfreie Umwandlung in einen größeren Typ, z.B. int -> long -> double.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-048",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Wofür steht der ternäre Operator bedingung ? wert1 : wert2?",
    "back": "Kurzform für if/else als Ausdruck: liefert wert1 wenn true, sonst wert2.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-049",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Welche Auswirkung hat ein fehlendes break; in einem switch-case?",
    "back": "Fall-through: Die folgenden case-Blöcke werden ebenfalls ausgeführt, bis ein break oder } kommt.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-050",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Leicht",
    "front": "Wofür steht default: in einer switch-Anweisung?",
    "back": "Auffangzweig, wenn kein case-Wert gepasst hat.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-051",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Welche Datentypen sind in switch(...) erlaubt?",
    "back": "byte, short, int, char, String, enum (NICHT double, float, long, boolean!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-052",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was passiert bei if (x > 0); { System.out.println(x); }?",
    "back": "Das Semikolon beendet das if als leere Anweisung — println wird IMMER ausgeführt!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-053",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Schwer",
    "front": "Wie prüft man exklusives ODER (entweder A oder B, aber nicht beide) in Java?",
    "back": "(A || B) && !(A && B) oder einfach A != B (bzw. A ^ B).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-054",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Wie lautet die Operator-Priorität von !, &&, ||?",
    "back": "! bindet am stärksten, dann &&, dann ||.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-055",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Wie rundet man eine positive double-Zahl x ohne Math.round auf int?",
    "back": "(int) (x + 0.5).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-056",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Schwer",
    "front": "Warum sollte man zwei double-Werte nicht direkt mit a == b vergleichen?",
    "back": "Wegen binärer Rundungsfehler (z.B. 0.1 + 0.2 != 0.3). Besser: Math.abs(a - b) < 1e-6.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-057",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was ergibt \"Ergebnis: \" + 3 + 4 in Java?",
    "back": "\"Ergebnis: 34\" (links-nach-rechts String-Konkatenation!). Mit Klammern: \"Ergebnis: \" + (3 + 4) -> \"Ergebnis: 7\".",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-058",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen & und && bei booleans?",
    "back": "&& nutzt Kurzschluss-Auswertung, & wertet immer beide Seiten aus.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-059",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Operatoren, Casting & if/else",
    "difficulty": "Mittel",
    "front": "Wie prüft man, ob x im geschlossenen Intervall [a, b] liegt, wenn a > b sein kann?",
    "back": "x >= Math.min(a, b) && x <= Math.max(a, b).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-060",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Leicht",
    "front": "Aus welchen 3 Teilen besteht der Kopf einer for-Schleife?",
    "back": "for (Initialisierung; Laufbedingung; Schrittweite/Update).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-061",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Leicht",
    "front": "Wann nutzt man typischerweise for statt while?",
    "back": "for wenn die Anzahl der Durchläufe bekannt/zählbar ist; while wenn eine Bedingung das Ende bestimmt.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-062",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Leicht",
    "front": "Was unterscheidet while von do-while?",
    "back": "while ist kopfgesteuert (0 oder mehr Durchläufe); do-while ist fußgesteuert (mindestens 1 Durchlauf!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-063",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Leicht",
    "front": "Was bewirkt break; in einer Schleife?",
    "back": "Bricht die unmittelbar umschließende Schleife sofort komplett ab.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-064",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Leicht",
    "front": "Was bewirkt continue; in einer Schleife?",
    "back": "Überspringt den Rest des aktuellen Durchlaufs und springt direkt zum nächsten Schleifendurchlauf.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-065",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie oft läuft for (int i = 0; i < n; i++)?",
    "back": "Genau n-mal (für i = 0, 1, ..., n - 1).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-066",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie oft läuft for (int i = 1; i <= n; i++)?",
    "back": "Genau n-mal (für i = 1, 2, ..., n).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-067",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Was ist ein Off-by-One-Fehler?",
    "back": "Eine Schleife läuft genau 1-mal zu oft oder zu wenig (z.B. <= statt < bei Array-Indizes).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-068",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Was passiert bei for (int i = 10; i > 0; i++)?",
    "back": "Endlosschleife (bis zum int-Überlauf), weil i sich von der Abbruchbedingung wegbewegt.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-069",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Leicht",
    "front": "Welche Rolle haben äußere und innere Schleife bei Pyramiden/Rechtecken?",
    "back": "Äußere Schleife = Zeilen (i); innere Schleife(n) = Leerzeichen & Sterne pro Zeile (j).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-070",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Leicht",
    "front": "Wie viele Sterne stehen in Zeile i (1..h) einer linksbündigen befüllten Pyramide?",
    "back": "Genau i Sterne.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-071",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie viele führende Leerzeichen stehen in Zeile i (1..h) einer rechtsbündigen Pyramide?",
    "back": "Genau h - i Leerzeichen.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-072",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie viele Sterne stehen in Zeile i (1..h) einer zentrierten Pyramide?",
    "back": "Genau 2 * i - 1 Sterne (nach h - i führenden Leerzeichen).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-073",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wann wird in einer hohlen Pyramide ein Stern statt Leerzeichen gedruckt?",
    "back": "Am linken Rand (j == 1), am rechten Rand (j == maxSterne) oder in der Basiszeile (i == h).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-074",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie dreht man eine normale Pyramide (1..h) auf den Kopf (verkehrt herum)?",
    "back": "Man lässt die äußere Schleife rückwärts laufen: for (int i = h; i >= 1; i--).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-075",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wann druckt man in einem hohlen Rechteck (Zeile i=0..h-1, Spalte j=0..b-1) ein '*'?",
    "back": "Wenn i == 0 || i == h - 1 || j == 0 || j == b - 1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-076",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Schwer",
    "front": "Wie viele Sterne hat eine Raute mit halber Höhe h in der breitesten Mittelzeile?",
    "back": "2 * h - 1 Sterne (oberer Teil i=1..h, unterer Teil i=h-1..1).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-077",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Schwer",
    "front": "Welche Formel gibt bei einer Schachbrett-Matrix (i, j) abwechselnde Felder an?",
    "back": "(i + j) % 2 == 0.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-078",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Was macht man bei der Summierung 1/2 + 1/4 + ... + 1/(2i), um Fehler zu vermeiden?",
    "back": "1.0 / (2 * i) statt 1 / (2 * i) verwenden, damit keine 0 durch int-Division entsteht.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-079",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie wechselt man in der Leibniz-Reihe in jedem Schleifendurchlauf das Vorzeichen?",
    "back": "double vz = 1.0; ... vz = -vz; (oder vz *= -1;).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-080",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie extrahiert man alle Ziffern einer Zahl n per while-Schleife?",
    "back": "while (n != 0) { int z = n % 10; ... n /= 10; }.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-081",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Schwer",
    "front": "Wie dreht man eine positive int-Zahl n mathematisch (ohne String) um?",
    "back": "int erg = 0; while (n != 0) { erg = erg * 10 + n % 10; n /= 10; }.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-082",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wann terminiert der Collatz-Algorithmus laut Übung 01?",
    "back": "Die Schleife läuft while (x != 1) (gerade: x /= 2, ungerade: x = 3 * x + 1).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-083",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Bis zu welcher Grenze reicht die Teilersuche beim Primzahltest?",
    "back": "Bis Math.sqrt(x) (bzw. i * i <= x), denn ein größerer Teiler hätte stets einen kleineren Partner.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-084",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Was ist die Enhanced-For-Schleife (for-each) in Java?",
    "back": "for (Typ elem : arrayOderListe) { ... } — iteriert lesend über alle Elemente ohne Index.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-085",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Schwer",
    "front": "Wann kann man die for-each-Schleife NICHT sinnvoll nutzen?",
    "back": "Wenn man den Index i braucht, Array-Elemente neu zuweisen will oder rückwärts iteriert.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-086",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Mittel",
    "front": "Wie sieht eine klassische Endlosschleife mit gezieltem break aus?",
    "back": "while (true) { ... if (abbruch) break; }.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-087",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden",
    "difficulty": "Schwer",
    "front": "Wie vermeidet man überflüssige Leerzeichen am Zeilenende bei zentrierten Pyramiden?",
    "back": "Nur die führenden (h - i) Leerzeichen und die (2*i - 1) Zeichen drucken — keine Leerzeichen rechts dahinter!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-088",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Was ist eine Methodensignatur im Java-Kontext?",
    "back": "Methodenname + Parameterliste (Anzahl, Typen und Reihenfolge der Parameter).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-089",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Was bedeutet der Rückgabetyp void bei einer Methode?",
    "back": "Die Methode liefert keinen Wert zurück (ein return; ohne Wert ist zum vorzeitigen Beenden erlaubt).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-090",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Muss eine Methode mit Rückgabetyp int auf jedem Pfad ein return mit int-Wert enthalten?",
    "back": "Ja! Fehlt ein return in einem Zweig, meldet der Compiler 'missing return statement'.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-091",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Was bedeutet static vor einer Methode?",
    "back": "Klassenmethode: kann direkt ohne Objekt über Klassenname.methode(...) aufgerufen werden.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-092",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Warum kann man aus main() (static) nicht direkt eine nicht-statische Methode aufrufen?",
    "back": "Weil in einem static-Kontext kein this-Objekt existiert; man bräuchte zuerst eine Instanz (new ...).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-093",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen Parameter und Argument?",
    "back": "Parameter stehen in der Methodendeklaration; Argumente sind die konkreten Werte beim Aufruf.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-094",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was bedeutet Call-by-Value bei primitiven Typen in Java?",
    "back": "Es wird eine Kopie des Werts übergeben — Änderungen am Parameter wirken sich außen nicht aus.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-095",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was passiert bei Call-by-Value mit Arrays oder Objekten?",
    "back": "Die Referenz (Adresse) wird kopiert — Änderungen am Inhalt (z.B. a[0] = 5) sind außen sichtbar!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-096",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was ist Methoden-Überladung (Overloading)?",
    "back": "Mehrere Methoden mit demselben Namen in derselben Klasse, aber unterschiedlicher Parameterliste.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-097",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Reicht ein unterschiedlicher Rückgabetyp allein zum Überladen einer Methode?",
    "back": "Nein! Die Parameterliste (Anzahl oder Typen) muss sich unterscheiden.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-098",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Was ist der Gültigkeitsbereich (Scope) einer lokalen Variable?",
    "back": "Ab ihrer Deklaration bis zum Ende des umschließenden { ... }-Blocks.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-099",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Darf eine Schleifenvariable int i nach Ende der for-Schleife weiterverwendet werden?",
    "back": "Nein, wenn sie im for-Kopf deklariert wurde (for (int i = 0; ...)) — sie existiert nur in der Schleife.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-100",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was bedeutet Shadowing (Verdeckung) einer Instanzvariable?",
    "back": "Ein Parameter oder eine lokale Variable heißt genauso wie ein Attribut; mit this.attribut greift man auf das Attribut zu.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-101",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Wie trennt man Logik und Ausgabe bei Testat-Methoden sauber?",
    "back": "Berechnungsmethoden geben das Ergebnis per return zurück; main() kümmert sich um Ein- und Ausgabe.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-102",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was passiert mit Code, der direkt nach einem return steht?",
    "back": "Compilerfehler: 'unreachable statement' (unerreichbarer Code).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-103",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Wie ruft man eine statische Hilfsmethode innerhalb derselben Klasse auf?",
    "back": "Einfach über ihren Namen, z.B. istPalindrom(wort).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-104",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Wie ruft man eine statische Methode einer anderen Klasse auf?",
    "back": "Über Klassenname.methodenName(...), z.B. Math.sqrt(9) oder Arrays.toString(a).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-105",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Welche wichtigen Methoden bietet die Klasse Math?",
    "back": "Math.abs, Math.max, Math.min, Math.sqrt, Math.pow, Math.round, Math.floor, Math.ceil, Math.PI.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-106",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Welchen Rückgabetyp hat Math.pow(2, 3)?",
    "back": "Immer double (8.0), auch wenn beide Argumente int sind!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-107",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Welchen Rückgabetyp hat Math.round(double d)?",
    "back": "long (bei float -> int).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-108",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Schwer",
    "front": "Was versteht man unter Seiteneffekten (Side Effects) einer Methode?",
    "back": "Wenn eine Methode neben dem Rückgabewert äußeren Zustand ändert (z.B. ein übergebenes Array modifiziert oder auf die Konsole druckt).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-109",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Warum sind Hilfsmethoden (Zerlegung in Teilprobleme) sinnvoll?",
    "back": "Bessere Lesbarkeit, Wiederverwendbarkeit, einfacheres Testen und weniger Code-Duplikate.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-110",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen Überladen (Overloading) und Überschreiben (Overriding)?",
    "back": "Overloading: gleicher Name, andere Parameter (selbe Klasse). Overriding: exakt gleiche Signatur in Unterklasse.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-111",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was bewirkt die Annotation @Override?",
    "back": "Der Compiler prüft, ob tatsächlich eine Methode der Oberklasse mit exakt dieser Signatur überschrieben wird.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-112",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Leicht",
    "front": "Darf eine Methode mehrere Werte direkt über return zurückgeben?",
    "back": "Nein — für mehrere Werte gibt man ein Array (z.B. double[] nullstellen) oder ein eigenes Objekt zurück.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-113",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Was liefert Math.random()?",
    "back": "Eine Pseudozufallszahl vom Typ double im halboffenen Intervall [0.0, 1.0).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-114",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Scope",
    "difficulty": "Mittel",
    "front": "Wie erzeugt man mit Math.random() eine zufällige ganze Zahl von 1 bis 6 (Würfel)?",
    "back": "(int)(Math.random() * 6) + 1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-115",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Wie ermittelt man die Länge eines Strings s?",
    "back": "s.length() — mit runden Klammern (Methode!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-116",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Wie greift man auf das Zeichen an Index i eines Strings s zu?",
    "back": "s.charAt(i) (Index beginnt bei 0, letztes Zeichen ist s.charAt(s.length() - 1)).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-117",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Warum darf man Strings in Java NICHT mit == vergleichen?",
    "back": "== vergleicht nur die Speicherreferenzen! Für den Textinhalt immer s1.equals(s2) nutzen.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-118",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Wie vergleicht man zwei Strings unabhängig von Groß-/Kleinschreibung?",
    "back": "s1.equalsIgnoreCase(s2).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-119",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Was bedeutet es, dass Strings in Java immutable (unveränderlich) sind?",
    "back": "Ein String-Objekt kann nach Erzeugung nicht geändert werden; Methoden wie toLowerCase() geben einen neuen String zurück.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-120",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Was liefert \"Hallo\".substring(1, 4)?",
    "back": "\"all\" (Startindex 1 inklusive, Endindex 4 exklusive!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-121",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Was liefert \"Hallo\".substring(2)?",
    "back": "\"llo\" (ab Index 2 bis zum Ende).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-122",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Wie wandelt man einen String komplett in Klein- bzw. Großbuchstaben um?",
    "back": "s.toLowerCase() bzw. s.toUpperCase().",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-123",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Was bewirkt s.trim()?",
    "back": "Entfernt führende und abschließende Leerzeichen/Zeilenumbrüche.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-124",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie teilt man einen Satz in einzelne Wörter (String[]) auf?",
    "back": "s.trim().split(\"\\\\s+\") bzw. einfach s.split(\" \").",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-125",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie wandelt man ein einzelnes char c in einen Kleinbuchstaben um?",
    "back": "Character.toLowerCase(c).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-126",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie prüft man, ob ein char c ein Buchstabe oder eine Ziffer ist?",
    "back": "Character.isLetter(c), Character.isDigit(c) bzw. Character.isLetterOrDigit(c).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-127",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie prüft man manuell über ASCII-Werte, ob char c ein Kleinbuchstabe 'a'..'z' ist?",
    "back": "c >= 'a' && c <= 'z'.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-128",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Welchen Zahlenwert hat '0' in ASCII/Unicode und wie macht man aus '7' die int-Zahl 7?",
    "back": "'0' = 48; int ziffer = c - '0'; (z.B. '7' - '0' == 7).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-129",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Welcher Abstand liegt in ASCII zwischen 'A' (65) und 'a' (97)?",
    "back": "Genau 32 ('a' - 'A' == 32).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-130",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Welcher Import ist für Scanner erforderlich?",
    "back": "import java.util.Scanner;",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-131",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Wie erstellt man einen Scanner für Tastatur-/Konsoleneingaben?",
    "back": "Scanner sc = new Scanner(System.in);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-132",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen sc.next() und sc.nextLine()?",
    "back": "sc.next() liest nur bis zum nächsten Leerzeichen/Umbruch; sc.nextLine() liest die komplette Zeile.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-133",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Schwer",
    "front": "Welche Falle lauert bei sc.nextInt() direkt gefolgt von sc.nextLine()?",
    "back": "nextInt() lässt das Zeilenende (\\n) im Puffer zurück — das nächste nextLine() liest nur einen leeren String! Fix: dazwischen einmal sc.nextLine() aufrufen.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-134",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Wie liest man eine Ganzzahl bzw. Gleitkommazahl mit Scanner ein?",
    "back": "sc.nextInt() bzw. sc.nextDouble().",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-135",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Warum sollte man am Ende von main() sc.close() aufrufen?",
    "back": "Um die Ressource sauber freizugeben (und VS Code / Linter-Warnungen zu vermeiden).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-136",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie wandelt man einen String \"42\" in ein int um?",
    "back": "Integer.parseInt(\"42\").",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-137",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie wandelt man eine Zahl x in einen String um?",
    "back": "String.valueOf(x) oder Integer.toString(x) (oder \"\" + x).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-138",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Was liefert \"abc\".indexOf('x') wenn das Zeichen nicht vorkommt?",
    "back": "-1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-139",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie prüft man mit zwei Zeigern (l, r), ob ein String s ein Palindrom ist?",
    "back": "l = 0, r = s.length() - 1; solange l < r prüfen ob s.charAt(l) == s.charAt(r), dann l++, r--.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-140",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wie erzeugt man aus einem String ein char-Array?",
    "back": "char[] zeichen = s.toCharArray();",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-141",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Mittel",
    "front": "Wozu dient StringBuilder gegenüber String-Verkettung mit + in großen Schleifen?",
    "back": "StringBuilder ist veränderlich (mutable) und vermeidet das Erzeugen tausender temporärer String-Objekte (O(n) statt O(n²)).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-142",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Strings, char & Scanner",
    "difficulty": "Leicht",
    "front": "Was prüft s.isEmpty()?",
    "back": "Gibt true zurück, wenn s.length() == 0 ist (Achtung: bei s == null entsteht NullPointerException!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-143",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Leicht",
    "front": "Wie deklariert und erzeugt man ein int-Array der Länge 5?",
    "back": "int[] a = new int[5]; (alle Einträge starten mit 0).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-144",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Leicht",
    "front": "Wie initialisiert man ein int-Array direkt mit Werten?",
    "back": "int[] a = {1, 2, 3, 4}; (oder new int[]{1, 2, 3, 4}).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-145",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Leicht",
    "front": "Wie ermittelt man die Länge eines Arrays a?",
    "back": "a.length — OHNE runde Klammern (Attribut, keine Methode!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-146",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Leicht",
    "front": "Welchen Index haben das erste und letzte Element eines Arrays a?",
    "back": "Erstes: a[0]; letztes: a[a.length - 1].",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-147",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Leicht",
    "front": "Welche Exception entsteht beim Zugriff auf a[a.length] oder a[-1]?",
    "back": "ArrayIndexOutOfBoundsException.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-148",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Kann man die Größe eines einmal erzeugten Java-Arrays direkt ändern?",
    "back": "Nein! Arrays haben feste Länge. Zum Vergrößern erzeugt man ein neues Array (z.B. Arrays.copyOf(a, neu)).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-149",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Was druckt System.out.println(a) bei einem int[] a?",
    "back": "Keine Werte, sondern Typ + Hashcode (z.B. [I@1b6d3586). Für Werte: Arrays.toString(a)!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-150",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie gibt man ein 2D-Array m lesbar aus?",
    "back": "Arrays.deepToString(m) oder mit verschachtelten for-Schleifen.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-151",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Was passiert bei int[] b = a; b[0] = 99;?",
    "back": "Alias-Effekt! a und b zeigen auf dasselbe Array — a[0] ist jetzt ebenfalls 99!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-152",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie erstellt man eine echte Kopie eines 1D-Arrays a?",
    "back": "Arrays.copyOf(a, a.length) oder per for-Schleife in ein new int[a.length].",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-153",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie vergleicht man zwei 1D-Arrays a und b inhaltlich?",
    "back": "Arrays.equals(a, b) (NICHT a == b, das prüft nur die Referenz!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-154",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie sortiert man ein 1D-Array a aufsteigend?",
    "back": "Arrays.sort(a); (verändert a in-place).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-155",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Was liefert m.length und m[i].length bei einem 2D-Array int[][] m?",
    "back": "m.length = Anzahl Zeilen; m[i].length = Anzahl Spalten in Zeile i.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-156",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Warum sollte die innere 2D-Schleife bis m[i].length statt m[0].length laufen?",
    "back": "Weil Java auch unregelmäßige (jagged/dreieckige) 2D-Arrays mit verschieden langen Zeilen unterstützt!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-157",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie greift man auf die Hauptdiagonale einer quadratischen Matrix m (n×n) zu?",
    "back": "m[i][i] für i = 0 .. n - 1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-158",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Schwer",
    "front": "Wie greift man auf die Nebendiagonale einer quadratischen Matrix m (n×n) zu?",
    "back": "m[i][n - 1 - i] für i = 0 .. n - 1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-159",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Schwer",
    "front": "Wie transponiert man eine Matrix m (z×s) in eine neue Matrix t?",
    "back": "t = new int[s][z]; t[j][i] = m[i][j].",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-160",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Schwer",
    "front": "Wann ist eine quadratische Matrix m symmetrisch?",
    "back": "Wenn für alle i, j gilt: m[i][j] == m[j][i].",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-161",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie findet man das Maximum eines int-Arrays korrekt (auch bei nur negativen Werten)?",
    "back": "int max = a[0]; (NICHT 0!) und ab i = 1 vergleichen: if (a[i] > max) max = a[i];.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-162",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie fügt man ein Element an ein Objekt-Array konten[] ohne ArrayList an?",
    "back": "konten = Arrays.copyOf(konten, konten.length + 1); konten[konten.length - 1] = neu;.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-163",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Schwer",
    "front": "Wie entfernt man Element an Index idx aus einem Array ohne ArrayList?",
    "back": "Neues Array der Länge n - 1 anlegen, alle Elemente außer idx hineinkopieren.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-164",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie filtert man Elemente aus einem Array in ein Ergebnis-Array unbekannter Größe?",
    "back": "Entweder erst zählen -> Zielarray anlegen -> füllen, ODER in tmp[a.length] sammeln + Arrays.copyOf(tmp, count).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-165",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie erkennt man eine Viererfolge gleicher Werte im Array?",
    "back": "Zähler z = 1; wenn a[i] == a[i-1] -> z++, falls z == 4 return true; sonst z = 1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-166",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Schwer",
    "front": "Wie funktioniert das Entfernen von Duplikaten unter Beibehaltung der Reihenfolge?",
    "back": "Für jedes a[i] prüfen, ob es bereits in tmp[0..z-1] vorkommt; falls nicht, tmp[z++] = a[i].",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-167",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Was enthält ein neu erzeugtes String[] s = new String[3];?",
    "back": "Dreimal null (nicht leere Strings \"\").",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-168",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Schwer",
    "front": "Wann wirft ein Objekt-Array eine NullPointerException?",
    "back": "Wenn man auf einem noch leeren Slot (null) eine Methode aufruft, z.B. konten[0].getGuthaben().",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-169",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie tauscht man zwei Elemente a[i] und a[j] im Array?",
    "back": "int tmp = a[i]; a[i] = a[j]; a[j] = tmp;.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-170",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays",
    "difficulty": "Mittel",
    "front": "Wie prüft man sicher, ob ein Array null oder leer ist?",
    "back": "if (a == null || a.length == 0) ... (erst null prüfen wegen Short-Circuit!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-171",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Leicht",
    "front": "Was ist eine rekursive Methode?",
    "back": "Eine Methode, die sich direkt (oder indirekt über eine andere Methode) selbst aufruft.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-172",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Leicht",
    "front": "Welche zwei Bestandteile braucht jede sinnvolle rekursive Methode?",
    "back": "1) Mindestens einen Basisfall (Abbruchbedingung) und 2) einen rekursiven Schritt, der das Problem verkleinert.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-173",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Leicht",
    "front": "Was passiert, wenn die Abbruchbedingung fehlt oder nie erreicht wird?",
    "back": "Endlosrekursion -> StackOverflowError!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-174",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Leicht",
    "front": "Wie lautet die rekursive Definition der Fakultät n!?",
    "back": "n <= 1 -> 1; sonst n * fak(n - 1).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-175",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Leicht",
    "front": "Wie lautet die rekursive Definition von Fibonacci (fib(1)=1, fib(2)=1)?",
    "back": "if (n <= 2) return 1; return fib(n - 1) + fib(n - 2);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-176",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Warum ist naive rekursive Fibonacci-Berechnung für große n extrem langsam?",
    "back": "Exponentielle Laufzeit O(2^n), weil dieselben Teilprobleme tausendfach neu berechnet werden.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-177",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie berechnet man die Quersumme von n >= 0 rekursiv?",
    "back": "if (n == 0) return 0; return (n % 10) + quersumme(n / 10);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-178",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie dreht man einen String s rekursiv um?",
    "back": "if (s.length() <= 1) return s; return reverse(s.substring(1)) + s.charAt(0);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-179",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie prüft man ein Palindrom rekursiv?",
    "back": "s.length() <= 1 -> true; wenn s.charAt(0) != s.charAt(len-1) -> false; sonst istPalindrom(s.substring(1, len-1)).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-180",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie berechnet man a^b (b >= 0) rekursiv?",
    "back": "if (b == 0) return 1; return a * pow(a, b - 1);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-181",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie lautet der Euklidische Algorithmus ggT(a, b) rekursiv?",
    "back": "if (b == 0) return a; return ggT(b, a % b);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-182",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie summiert man ein Array a ab Index i rekursiv?",
    "back": "if (i == a.length) return 0; return a[i] + sum(a, i + 1);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-183",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie berechnet man die harmonische Reihe 1 + 1/2 + ... + 1/i rekursiv?",
    "back": "if (i == 1) return 1.0; return m(i - 1) + 1.0 / i;",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-184",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie zählt man Vorkommen eines Zeichens c in s rekursiv?",
    "back": "if (s.isEmpty()) return 0; return (s.charAt(0) == c ? 1 : 0) + count(s.substring(1), c);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-185",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Schwer",
    "front": "Wo werden lokale Variablen und Rücksprungadressen rekursiver Aufrufe gespeichert?",
    "back": "Als Stack-Frames auf dem Call-Stack (LIFO-Prinzip).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-186",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Lässt sich jede rekursive Funktion auch iterativ (mit Schleife/Stack) umsetzen?",
    "back": "Ja! Iteration spart oft Speicher auf dem Call-Stack, Rekursion ist bei Bäumen/Divide-and-Conquer oft eleganter.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-187",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Schwer",
    "front": "Was ist der Unterschied zwischen linearer Rekursion und Baumrekursion?",
    "back": "Linear: max. 1 rekursiver Aufruf pro Schritt (z.B. Fakultät). Baumrekursion: >= 2 Aufrufe (z.B. Fibonacci).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-188",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Schwer",
    "front": "Was ist Endrekursion (Tail Recursion)?",
    "back": "Der rekursive Aufruf ist die allerletzte Aktion vor return (keine Nachberechnung nötig).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-189",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Wie berechnet man f(n) = n^2 rekursiv ohne Multiplikation (Übung 08)?",
    "back": "f(1) = 1; f(n) = f(n - 1) + 2 * n - 1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-190",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Was passiert bei fak(-5), wenn der Basisfall nur if (n == 0) lautet?",
    "back": "StackOverflowError, weil -5 -> -6 -> -7 ... nie 0 erreicht! Besser: n <= 1.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-191",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Schwer",
    "front": "Wie findet man das Maximum eines Arrays rekursiv ab Index i?",
    "back": "if (i == a.length - 1) return a[i]; return Math.max(a[i], maxRek(a, i + 1));",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-192",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Warum braucht man bei Rekursion oft eine Hilfsmethode mit zusätzlichem Index-Parameter?",
    "back": "Um den Startindex (z.B. i = 0 oder links/rechts) sauber nach außen zu verbergen.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-193",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Was berechnet die Reihe m2(i) = 1/2 + 2/3 + ... + i/(i+1) rekursiv?",
    "back": "if (i == 1) return 0.5; return m2(i - 1) + (double) i / (i + 1);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-194",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Schwer",
    "front": "Was ist indirekte (wechselseitige) Rekursion?",
    "back": "Methode A ruft Methode B auf und Methode B ruft wieder Methode A auf (z.B. istGerade / istUngerade).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-195",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen Klasse und Objekt?",
    "back": "Die Klasse ist der Bauplan; das Objekt (Instanz) ist das konkrete Exemplar im Speicher (mit new erzeugt).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-196",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Leicht",
    "front": "Was ist ein Konstruktor?",
    "back": "Eine spezielle Methode mit exakt demselben Namen wie die Klasse und OHNE Rückgabetyp — initialisiert neue Objekte.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-197",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wann erzeugt Java automatisch einen Standardkonstruktor (Default Constructor)?",
    "back": "Nur solange KEIN eigener Konstruktor in der Klasse definiert wurde!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-198",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Leicht",
    "front": "Wofür steht das Schlüsselwort this?",
    "back": "Referenz auf das aktuelle Objekt (z.B. this.guthaben = guthaben; oder Konstruktor-Verkettung this(0, 0);).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-199",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was bedeutet Datenkapselung (Encapsulation)?",
    "back": "Attribute werden private gemacht und nur kontrolliert über Getter/Setter bzw. Fachmethoden verändert.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-200",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Leicht",
    "front": "Was bedeuten private, protected und public?",
    "back": "private = nur eigene Klasse; protected = Paket + Unterklassen; public = überall sichtbar.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-201",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wofür nutzt man static-Attribute in einer OOP-Klasse (z.B. Konto.nextNumber)?",
    "back": "Für klassenweite gemeinsame Daten (z.B. fortlaufende ID-Vergabe für alle Instanzen).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-202",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Leicht",
    "front": "Wie leitet man in Java eine Unterklasse von einer Oberklasse ab?",
    "back": "Mit dem Schlüsselwort extends, z.B. public class Kugel extends Koerper.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-203",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Unterstützt Java Mehrfachvererbung bei Klassen?",
    "back": "Nein — jede Klasse hat genau eine direkte Oberklasse (extends). Mehrfach-Implementierung geht nur über Interfaces.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-204",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wofür steht super(...) im Konstruktor einer Unterklasse?",
    "back": "Ruft den Konstruktor der direkten Oberklasse auf — muss die allererste Anweisung im Konstruktor sein!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-205",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wofür steht super.methode()?",
    "back": "Ruft die ursprüngliche Implementierung der Oberklasse auf, selbst wenn die Unterklasse sie überschrieben hat.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-206",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was ist Polymorphie (Vielgestaltigkeit)?",
    "back": "Eine Variable vom Oberklassentyp (z.B. Koerper k) kann Objekte verschiedener Unterklassen (Kugel, Wuerfel) aufnehmen und ruft per dynamischer Bindung die richtige Methode auf.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-207",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Schwer",
    "front": "Was unterscheidet statischen und dynamischen Typ bei Koerper k = new Kugel(2);?",
    "back": "Statischer Typ = Koerper (Compiler prüft zulässige Methoden); dynamischer Typ = Kugel (Laufzeit wählt die Methode).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-208",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was bewirkt die Methode public String toString()?",
    "back": "Definiert die lesbare Textdarstellung eines Objekts (wird bei System.out.println(obj) automatisch aufgerufen).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-209",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Welche oberste Klasse erbt jede Java-Klasse implizit?",
    "back": "java.lang.Object (bringt u.a. toString() und equals() mit).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-210",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was bedeutet Komposition („hat-ein“) im Gegensatz zu Vererbung („ist-ein“)?",
    "back": "Komposition: Klasse enthält andere Objekte als Attribute (Bank hat Konten[], Kante hat 2 Punkte). Vererbung: Unterklasse ist Spezialisierung (Kugel ist ein Koerper).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-211",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wie liest man +, -, # und Unterstreichung im UML-Klassendiagramm?",
    "back": "+ = public, - = private, # = protected, unterstrichen = static.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-212",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen ArrayList<T> und einem normalen Array T[]?",
    "back": "ArrayList wächst dynamisch (add, get, size, remove), speichert aber nur Referenztypen (Integer statt int). Arrays sind fest groß, speichern auch Primitive.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-213",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Leicht",
    "front": "Welche Methoden hat ArrayList<T> statt .length und [i]?",
    "back": ".size(), .get(i), .set(i, x), .add(x), .remove(i).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-214",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wie prüft man mit instanceof den Laufzeittyp eines Objekts?",
    "back": "if (k instanceof Kugel) { ... }",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-215",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Welche JACK-Regel gilt bei mehreren Eingaben über System.in?",
    "back": "IMMER genau EINEN Scanner(System.in) in main() anlegen und wiederverwenden!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-216",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Welche JACK-Falle gibt es bei Array-Aufgaben (z.B. Bank / Miniprojekt 3 & 4)?",
    "back": "Wenn echte Arrays (Konto[]) gefordert sind, darf KEINE ArrayList verwendet werden (Arrays.copyOf nutzen!).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-217",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Warum sollte man in Guthabenkonto (dispo = 0) nicht einfach dispo public machen?",
    "back": "Kapselung: Guthabenkonto ruft super(guthaben, 0.0) auf und verhindert Dispo durch passende Konstruktoren/Überschreibung.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-218",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Schwer",
    "front": "Warum darf eine Klasse Konto mit eigenem Konstruktor Konto(double g, double d) nicht ohne Weiteres per new Konto() aufgerufen werden?",
    "back": "Weil der Default-Konstruktor entfällt, sobald ein eigener Konstruktor existiert — man muss Konto() explizit definieren!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-219",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was passiert bei (4 / 3) * Math.PI * r * r * r in Kugel.volumen()?",
    "back": "Bug! 4 / 3 ist 1 (int-Division). Korrekt ist (4.0 / 3.0) * Math.PI * r * r * r.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-220",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wie prüft man in Bank.abbuchen(nummer, betrag), ob ein Konto existiert?",
    "back": "Durchsuchen des Arrays konten[] nach k.getNummer() == nummer; falls nicht gefunden, unverändert lassen bzw. false/0 zurückgeben.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-221",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Leicht",
    "front": "Woran erkennt man im VS-Code-Editor sofort einen Syntaxfehler vs. eine Warnung?",
    "back": "Rot = Syntaxfehler (z.B. fehlende Klammer/;), Gelb = Warnung (z.B. String == oder offener Scanner).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-222",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was ist ein Getter und was ist ein Setter?",
    "back": "Getter (getX()) liest ein privates Attribut; Setter (setX(v)) ändert es kontrolliert (oft mit Validierung).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-223",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Wozu dient das Schlüsselwort abstract bei Klassen oder Methoden?",
    "back": "Eine abstrakte Klasse kann nicht direkt mit new instanziiert werden; abstrakte Methoden zwingen Unterklassen zur Implementierung.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-224",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was ist Autoboxing in Java?",
    "back": "Automatische Umwandlung zwischen primitivem Typ (int) und Wrapper-Klasse (Integer), z.B. bei ArrayList<Integer>.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-225",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Scanner & Eingaben (Testat 1)",
    "difficulty": "Leicht",
    "front": "Wie trennt Scanner.nextInt() bzw. nextDouble() mehrere Eingabewerte voneinander?",
    "back": "Durch beliebigen Whitespace (Leerzeichen, Tab oder Zeilenumbruch \\n). Mehrere Werte werden einfach nacheinander mit demselben Scanner-Objekt eingelesen.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-226",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Scanner & Eingaben (Testat 1)",
    "difficulty": "Mittel",
    "front": "Warum liest sc.nextLine() direkt nach sc.nextInt() oft einen leeren String ein und wie behebt man das?",
    "back": "nextInt() lässt den abschließenden Zeilenumbruch (\\n) im Puffer zurück; das nächste nextLine() liest nur dieses \\n. Lösung: ein leeres sc.nextLine() zur Pufferleerung dazwischensetzen!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-227",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Scanner & Eingaben (Testat 1)",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen sc.next() und sc.nextLine()?",
    "back": "sc.next() liest nur bis zum nächsten Whitespace (ein einzelnes Wort/Token); sc.nextLine() liest die gesamte restliche Zeile inklusive Leerzeichen bis zum Zeilenumbruch.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-228",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Scanner & Eingaben (Testat 1)",
    "difficulty": "Leicht",
    "front": "Wie liest man in Java ein einzelnes char über Scanner ein (da es kein nextChar() gibt)?",
    "back": "char c = sc.next().charAt(0);",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-229",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Scanner & Eingaben (Testat 1)",
    "difficulty": "Mittel",
    "front": "Wann wirft Scanner eine NoSuchElementException und wann eine InputMismatchException?",
    "back": "NoSuchElementException: Es sind keine weiteren Eingaben im Stream vorhanden (oder 2 Scanner auf System.in). InputMismatchException: Eingabe passt nicht zum Typ (z.B. \"abc\" bei nextInt()).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-230",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Scanner & Eingaben (Testat 1)",
    "difficulty": "Mittel",
    "front": "Warum kann sc.nextDouble() auf einem deutschen System bei \"1.8\" fehlschlagen und wie macht man es einheitlich?",
    "back": "Weil das deutsche Locale das Komma (1,8) erwartet. Mit sc.useLocale(Locale.US) akzeptiert Scanner immer den Punkt (1.8) wie im Java-Quellcode.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-231",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Testat 1 & Formeln",
    "difficulty": "Leicht",
    "front": "Was sind die klassischen 4 Aufgaben aus dem echten Testat 1?",
    "back": "1) Textzeilen exakt mit println ausgeben, 2) Rechteck-Umfang/Fläche mit 2 Scanner-Inputs, 3) Celsius->Fahrenheit (c * 9.0 / 5.0 + 32.0) mit Scanner, 4) BMI mit 2 double-Inputs & if/else-Einstufung.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-232",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Schleifen & Pyramiden (Testat 2)",
    "difficulty": "Mittel",
    "front": "Wie lautet der Kern-Trick bei der Miniprojekt-2-Zahlenpyramide (++1* / +++1**)?",
    "back": "Zuerst die maximale Zahl p = h * (h + 1) / 2 (Gauß-Summe) berechnen: Bei p <= 99 Blockbreite 4 und Einrückung (h - i) * 2; bei p >= 100 Blockbreite 6 und Einrückung (h - i) * 3.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-233",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays (Testat 3)",
    "difficulty": "Mittel",
    "front": "Welche 4 Aufgabentypen kamen konkret im echten Testat 3 dran?",
    "back": "1) Vektoren addieren (c[i] = a[i] + b[i]), 2) Erste Position einer Zahl im Array (-1 falls nicht vorhanden), 3) 2D-Array: Zeile mit größter Summe zurückgeben (findeReiheMitMaxSumme), 4) Prüfen ob Array aufsteigend sortiert ist.",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-234",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays (Testat 3)",
    "difficulty": "Mittel",
    "front": "Warum darf man maxSumme in findeReiheMitMaxSumme(int[][] m) NICHT mit 0 initialisieren?",
    "back": "Weil alle Zeilensummen negativ sein können! Korrekt ist int maxSumme = Integer.MIN_VALUE; (oder die Summe von Zeile 0).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-235",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "1D- & 2D-Arrays (Testat 3)",
    "difficulty": "Leicht",
    "front": "Bis zu welcher Grenze muss die for-Schleife bei istAufsteigend(int[] a) laufen und warum?",
    "back": "Bis i < a.length - 1, weil im Rumpf a[i] > a[i + 1] geprüft wird — bei i == a.length - 1 gäbe a[i + 1] eine ArrayIndexOutOfBoundsException!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-236",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Methoden & Speicher",
    "difficulty": "Mittel",
    "front": "Warum ist der Rückgabetyp NICHT Teil der Methodensignatur in Java?",
    "back": "Die Signatur besteht nur aus Methodenname + Parameterliste. Zwei Methoden mit gleichem Namen und gleichen Parametern, aber anderem Rückgabetyp, sind beim Aufruf nicht eindeutig unterscheidbar (Compilerfehler).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-237",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "Rekursion",
    "difficulty": "Mittel",
    "front": "Welche zwei Ansätze gibt es für Rekursion auf Arrays und was ist ihr Vor-/Nachteil?",
    "back": "1) Wrapper-Methode mit zusätzlichem Index-Parameter pos (speicherschonend, keine Kopien). 2) Verkleinerte Kopie mit Arrays.copyOfRange(a, 1, a.length) (kein Wrapper nötig, aber teure Kopien).",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-238",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen Widening und Narrowing bei Vererbung?",
    "back": "Widening (Upcast, implizit): Unterklassen-Objekt in Oberklassen-Variable (Reise r = new Bahnreise()). Narrowing (Downcast, explizit): zurück auf Unterklasse per Cast (Bahnreise) r — vorher mit instanceof absichern!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-239",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Schwer",
    "front": "In welcher Reihenfolge laufen Konstruktoren beim Erzeugen eines Unterklassen-Objekts mit new ab?",
    "back": "1) Konstruktor der Oberklasse(n) rekursiv bis Object, 2) Initialisierung der Attribute in Deklarationsreihenfolge, 3) Rumpf des eigenen Konstruktors. this(...) und super(...) schließen sich aus!",
    "isCustom": false
  },
  {
    "id": "fc-soop-java-240",
    "subjectId": "soop-java",
    "subjectName": "SOOP (Java)",
    "topic": "OOP, Vererbung, Polymorphie & JACK",
    "difficulty": "Schwer",
    "front": "Was ist der Unterschied zwischen Verdecken und Überschreiben in einer Unterklasse?",
    "back": "Attribute mit gleichem Namen werden verdeckt (Zugriff richtet sich nach dem deklarierten Variablentyp). Methoden mit identischem Kopf werden überschrieben (späte/dynamische Bindung ruft stets die speziellste Version auf).",
    "isCustom": false
  }
];
