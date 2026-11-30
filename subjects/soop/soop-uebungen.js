/* =========================================================================
   SUBJECTS/SOOP/SOOP-UEBUNGEN.JS — ALLE OFFIZIELLEN ÜBUNGEN 01 BIS 11 (HSRW)
   Vollständig überarbeitet auf Basis von Soop Aufgaben + Lösungen-komprimiert.pdf
   ========================================================================= */

const SOOP_UEBUNGEN = [
  {
    id: 'uebung-01', number: 1, title: 'Übung 01: Einführung / Collatz',
    summary: 'Eclipse/UTF-8-Setup & der Collatz-Algorithmus als Schrittzähler.',
    tasks: [
      {
        id: 'soop-u01-2', className: 'Collatz', methodName: 'collatzSchritte', returnType: 'int',
        signature: 'public static int collatzSchritte(int x)',
        title: 'Aufgabe 2: Collatz-Algorithmus (Schrittzähler z)',
        description: 'Solange x != 1: falls x gerade -> x = x / 2, sonst -> x = 3 * x + 1. Zähle jeden Schritt in z und gib z zurück.',
        mainRequirement: 'Teste z.B. für x = 1..25.',
        hint: 'int z = 0; while (x != 1) { x = (x % 2 == 0) ? x / 2 : 3 * x + 1; z++; } return z;',
        exampleStdin: '6',
        template: `public class Collatz {\n    public static int collatzSchritte(int x) {\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(collatzSchritte(6));\n    }\n}`,
        solution: `public class Collatz {\n    public static int collatzSchritte(int x) {\n        int z = 0;\n        while (x != 1) {\n            if (x % 2 == 0) {\n                x = x / 2;\n            } else {\n                x = 3 * x + 1;\n            }\n            z++;\n        }\n        return z;\n    }\n    public static void main(String[] args) {\n        System.out.println(collatzSchritte(6));\n        System.out.println(collatzSchritte(25));\n    }\n}`,
        tests: [{ args: [1], expected: 0, visible: true }, { args: [6], expected: 8, visible: true }, { args: [25], expected: 23, visible: false }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-02', number: 2, title: 'Übung 02: Zuweisungen, Berechnungen & if/else',
    summary: 'Aufgaben 1–7: Rechteck, durch 3 teilbar, Größere Zahl, Teilbarkeit, Intervall, Zahlwort (0..9999) & Physik.',
    tasks: [
      {
        id: 'soop-u02-1', className: 'RechteckAufgabe', mode: 'main', returnType: 'void', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 1: Rechteck (Umfang & Fläche)',
        description: 'Lies Länge und Breite (int) mit EINEM Scanner ein und gib R: <l> <b>, Umfang: <u> und Fläche: <f> aus.',
        mainRequirement: 'Nur EINEN Scanner verwenden! Eingabe 12 und 5 -> R: 12 5 / Umfang: 34 / Fläche: 60.',
        hint: 'umfang = 2 * laenge + 2 * breite; flaeche = laenge * breite;',
        exampleStdin: '12\n5',
        template: `import java.util.Scanner;\npublic class RechteckAufgabe {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int laenge = s.nextInt();\n        int breite = s.nextInt();\n        s.close();\n    }\n}`,
        solution: `import java.util.Scanner;\npublic class RechteckAufgabe {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int laenge = s.nextInt();\n        int breite = s.nextInt();\n        int umfang = 2 * laenge + 2 * breite;\n        int flaeche = laenge * breite;\n        System.out.println("R: " + laenge + " " + breite);\n        System.out.println("Umfang: " + umfang);\n        System.out.println("Fläche: " + flaeche);\n        s.close();\n    }\n}`,
        tests: [], mainTests: [{ stdin: '12\n5', expected: 'R: 12 5\nUmfang: 34\nFläche: 60' }]
      },
      {
        id: 'soop-u02-2', className: 'TeilbarDurchDrei', mode: 'main', returnType: 'String', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 2: Durch 3 teilbar',
        description: 'Lies eine Ganzzahl x ein und gib "<x> ist durch 3 teilbar" bzw. "<x> ist nicht durch 3 teilbar" aus.',
        mainRequirement: 'Prüfe x % 3 == 0.',
        hint: 'if (x % 3 == 0) ... else ...',
        exampleStdin: '12',
        template: `import java.util.Scanner;\npublic class TeilbarDurchDrei {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int x = s.nextInt();\n        s.close();\n    }\n}`,
        solution: `import java.util.Scanner;\npublic class TeilbarDurchDrei {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int x = s.nextInt();\n        if (x % 3 == 0) System.out.println(x + " ist durch 3 teilbar");\n        else System.out.println(x + " ist nicht durch 3 teilbar");\n        s.close();\n    }\n}`,
        tests: [], mainTests: [{ stdin: '12', expected: '12 ist durch 3 teilbar' }, { stdin: '14', expected: '14 ist nicht durch 3 teilbar' }]
      },
      {
        id: 'soop-u02-3', className: 'GroessereZahl', mode: 'main', returnType: 'String', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 3: Größere zweier Zahlen',
        description: 'Lies zwei ganze Zahlen x und y ein und gib "<max> ist größer als <min>" oder "Die Zahlen sind gleich groß." aus.',
        mainRequirement: 'Fange alle 3 Fälle (x > y, y > x, x == y) ab.',
        hint: 'if (x > y) ... else if (y > x) ... else ...',
        exampleStdin: '12\n47',
        template: `import java.util.Scanner;\npublic class GroessereZahl {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int x = s.nextInt();\n        int y = s.nextInt();\n        s.close();\n    }\n}`,
        solution: `import java.util.Scanner;\npublic class GroessereZahl {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int x = s.nextInt();\n        int y = s.nextInt();\n        if (x > y) System.out.println(x + " ist größer als " + y);\n        else if (y > x) System.out.println(y + " ist größer als " + x);\n        else System.out.println("Die Zahlen sind gleich groß.");\n        s.close();\n    }\n}`,
        tests: [], mainTests: [{ stdin: '12\n47', expected: '47 ist größer als 12' }, { stdin: '42\n42', expected: 'Die Zahlen sind gleich groß.' }]
      },
      {
        id: 'soop-u02-4', className: 'Teilbar', mode: 'main', returnType: 'String', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 4: Erste Zahl durch zweite teilbar',
        description: 'Lies x und y ein. Fange Division durch 0 ab und gib sonst "<x> ist durch <y> teilbar" bzw. "nicht durch" aus.',
        mainRequirement: 'y == 0 unbedingt vor x % y abfangen!',
        hint: 'if (y == 0) ... else if (x % y == 0) ...',
        exampleStdin: '42\n21',
        template: `import java.util.Scanner;\npublic class Teilbar {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int x = s.nextInt();\n        int y = s.nextInt();\n        s.close();\n    }\n}`,
        solution: `import java.util.Scanner;\npublic class Teilbar {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        int x = s.nextInt();\n        int y = s.nextInt();\n        if (y == 0) System.out.println("Division durch 0 nicht definiert");\n        else if (x % y == 0) System.out.println(x + " ist durch " + y + " teilbar");\n        else System.out.println(x + " ist nicht durch " + y + " teilbar");\n        s.close();\n    }\n}`,
        tests: [], mainTests: [{ stdin: '42\n21', expected: '42 ist durch 21 teilbar' }, { stdin: '12\n5', expected: '12 ist nicht durch 5 teilbar' }]
      },
      {
        id: 'soop-u02-5', className: 'ZahlImIntervall', methodName: 'imIntervall', returnType: 'boolean',
        signature: 'public static boolean imIntervall(int a, int b, int zahl)',
        title: 'Aufgabe 5: Geschlossenes Intervall (unsortierte Grenzen)',
        description: 'Prüfe, ob zahl im geschlossenen Intervall zwischen a und b liegt – auch wenn a > b eingegeben wurde.',
        mainRequirement: 'Grenzen erst mit min/max ordnen.',
        hint: 'return zahl >= Math.min(a, b) && zahl <= Math.max(a, b);',
        exampleStdin: '',
        template: `public class ZahlImIntervall {\n    public static boolean imIntervall(int a, int b, int zahl) { return false; }\n    public static void main(String[] args) { System.out.println(imIntervall(17, -4, 0)); }\n}`,
        solution: `public class ZahlImIntervall {\n    public static boolean imIntervall(int a, int b, int zahl) {\n        int lo = (a < b) ? a : b;\n        int hi = (a > b) ? a : b;\n        return zahl >= lo && zahl <= hi;\n    }\n    public static void main(String[] args) { System.out.println(imIntervall(17, -4, 0)); }\n}`,
        tests: [{ args: [31, 40, 26], expected: false, visible: true }, { args: [17, -4, 0], expected: true, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u02-6', className: 'Zahlwort', methodName: 'zahlwort', returnType: 'String',
        signature: 'public static String zahlwort(int n)',
        title: 'Aufgabe 6: Deutsches Zahlwort [0..9999]',
        description: 'Gib für eine Zahl n im Bereich 0..9999 das deutsche Zahlwort zurück (z.B. 1 -> "eins", 17 -> "siebzehn", 116 -> "einhundertsechzehn", 341 -> "dreihunderteinundvierzig", 1000 -> "eintausend").',
        mainRequirement: 'Zerlege in Tausender, Hunderter, Zehner und Einer.',
        hint: 'Achte auf Sonderfälle: 0="null", 11="elf", 12="zwölf", 16="sechzehn", 17="siebzehn", sowie "einund..." statt "einsund...".',
        exampleStdin: '',
        template: `public class Zahlwort {\n    public static String zahlwort(int n) { return ""; }\n    public static void main(String[] args) { System.out.println(zahlwort(341)); }\n}`,
        solution: `public class Zahlwort {\n    public static String zahlwort(int n) {\n        if (n == 0) return "null";\n        String[] e1 = {"", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"};\n        String[] z10 = {"", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"};\n        int t = n / 1000, h = (n / 100) % 10, r = n % 100;\n        String s = "";\n        if (t > 0) s += e1[t] + "tausend";\n        if (h > 0) s += e1[h] + "hundert";\n        if (r == 1) s += "eins";\n        else if (r > 1 && r < 10) s += e1[r];\n        else if (r == 10) s += "zehn";\n        else if (r == 11) s += "elf";\n        else if (r == 12) s += "zwölf";\n        else if (r == 16) s += "sechzehn";\n        else if (r == 17) s += "siebzehn";\n        else if (r >= 13 && r <= 19) s += e1[r % 10] + "zehn";\n        else if (r >= 20) {\n            int ei = r % 10, ze = r / 10;\n            s += (ei > 0 ? e1[ei] + "und" : "") + z10[ze];\n        }\n        return s;\n    }\n    public static void main(String[] args) { System.out.println(zahlwort(341)); }\n}`,
        tests: [
          { args: [1], expected: 'eins', visible: true },
          { args: [17], expected: 'siebzehn', visible: true },
          { args: [116], expected: 'einhundertsechzehn', visible: true },
          { args: [341], expected: 'dreihunderteinundvierzig', visible: false },
          { args: [1000], expected: 'eintausend', visible: false },
        ],
        mainTests: []
      },
      {
        id: 'soop-u02-7', className: 'PhysikalischeBerechnung', methodName: 'berechnePhysik', returnType: 'double',
        signature: 'public static double berechnePhysik(int op, double a, double b)',
        title: 'Aufgabe 7: Physikalische Berechnungen (switch 0..3)',
        description: 'op=0: v = s/t (bei t==0 -> -1), op=1: F = m*a, op=2: R = U/I (bei I==0 -> -1), op=3: P = U*I.',
        mainRequirement: 'Nutze switch (op) und fange Division durch 0 ab.',
        hint: 'switch (op) { case 0: return b == 0 ? -1 : a / b; ... }',
        exampleStdin: '',
        template: `public class PhysikalischeBerechnung {\n    public static double berechnePhysik(int op, double a, double b) { return 0.0; }\n    public static void main(String[] args) { System.out.println(berechnePhysik(2, 230, 4)); }\n}`,
        solution: `public class PhysikalischeBerechnung {\n    public static double berechnePhysik(int op, double a, double b) {\n        switch (op) {\n            case 0: return b == 0 ? -1.0 : a / b;\n            case 1: return a * b;\n            case 2: return b == 0 ? -1.0 : a / b;\n            case 3: return a * b;\n            default: return -1.0;\n        }\n    }\n    public static void main(String[] args) { System.out.println(berechnePhysik(2, 230, 4)); }\n}`,
        tests: [{ args: [1, 200, 4], expected: 800.0, visible: true }, { args: [2, 230, 4], expected: 57.5, visible: true }, { args: [0, 10, 0], expected: -1.0, visible: false }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-03', number: 3, title: 'Übung 03: Bedingte Ausführung & Datentypen',
    summary: 'Aufgaben 1–4: 3 Zahlen sortieren, letzte Ziffer als Wort, Quadratische Gleichung, kaufmännisches Runden.',
    tasks: [
      {
        id: 'soop-u03-1', className: 'ZahlenSortieren', methodName: 'sortiereDrei', returnType: 'String',
        signature: 'public static String sortiereDrei(int a, int b, int c)',
        title: 'Aufgabe 1: Drei Zahlen sortiert ausgeben',
        description: 'Sortiere drei Zahlen a, b, c nur mit if-Anweisungen aufsteigend und gib "x y z" zurück.',
        mainRequirement: 'Beispiel: (-7, 22, 0) -> "-7 0 22".',
        hint: 'Drei bedingte Vertauschungen: (a,b), (b,c), (a,b).',
        exampleStdin: '',
        template: `public class ZahlenSortieren {\n    public static String sortiereDrei(int a, int b, int c) { return ""; }\n    public static void main(String[] args) { System.out.println(sortiereDrei(-7, 22, 0)); }\n}`,
        solution: `public class ZahlenSortieren {\n    public static String sortiereDrei(int a, int b, int c) {\n        int t;\n        if (a > b) { t = a; a = b; b = t; }\n        if (b > c) { t = b; b = c; c = t; }\n        if (a > b) { t = a; a = b; b = t; }\n        return a + " " + b + " " + c;\n    }\n    public static void main(String[] args) { System.out.println(sortiereDrei(-7, 22, 0)); }\n}`,
        tests: [{ args: [-7, 22, 0], expected: '-7 0 22', visible: true }, { args: [5, 1, 3], expected: '1 3 5', visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u03-2', className: 'LetzteZiffer', methodName: 'letzteZifferWort', returnType: 'String',
        signature: 'public static String letzteZifferWort(int zahl)',
        title: 'Aufgabe 2: Letzte Ziffer als Zahlwort',
        description: 'Gib für eine Ganzzahl die letzte Ziffer als deutsches Wort zurück ("Null" .. "Neun").',
        mainRequirement: 'Nutze switch (Math.abs(zahl) % 10).',
        hint: 'case 0: return "Null"; ...',
        exampleStdin: '',
        template: `public class LetzteZiffer {\n    public static String letzteZifferWort(int zahl) { return ""; }\n    public static void main(String[] args) { System.out.println(letzteZifferWort(3642)); }\n}`,
        solution: `public class LetzteZiffer {\n    public static String letzteZifferWort(int zahl) {\n        switch (Math.abs(zahl) % 10) {\n            case 0: return "Null"; case 1: return "Eins"; case 2: return "Zwei";\n            case 3: return "Drei"; case 4: return "Vier"; case 5: return "Fünf";\n            case 6: return "Sechs"; case 7: return "Sieben"; case 8: return "Acht";\n            default: return "Neun";\n        }\n    }\n    public static void main(String[] args) { System.out.println(letzteZifferWort(3642)); }\n}`,
        tests: [{ args: [3642], expected: 'Zwei', visible: true }, { args: [170], expected: 'Null', visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u03-3', className: 'QuadratischeGleichung', methodName: 'anzahlNullstellen', returnType: 'int',
        signature: 'public static int anzahlNullstellen(double a, double b, double c)',
        title: 'Aufgabe 3: Diskriminante (Quadratische Gleichung)',
        description: 'Berechne d = b*b - 4*a*c und gib die Anzahl reeller Nullstellen (2, 1 oder 0) zurück.',
        mainRequirement: 'd > 0 -> 2, d == 0 -> 1, d < 0 -> 0.',
        hint: 'double d = b * b - 4 * a * c;',
        exampleStdin: '',
        template: `public class QuadratischeGleichung {\n    public static int anzahlNullstellen(double a, double b, double c) { return 0; }\n    public static void main(String[] args) { System.out.println(anzahlNullstellen(1, 3, 1)); }\n}`,
        solution: `public class QuadratischeGleichung {\n    public static int anzahlNullstellen(double a, double b, double c) {\n        double d = b * b - 4 * a * c;\n        if (d > 0) return 2;\n        if (d == 0) return 1;\n        return 0;\n    }\n    public static void main(String[] args) { System.out.println(anzahlNullstellen(1, 3, 1)); }\n}`,
        tests: [{ args: [1, 3, 1], expected: 2, visible: true }, { args: [1, 2, 1], expected: 1, visible: true }, { args: [1, 2, 3], expected: 0, visible: false }],
        mainTests: []
      },
      {
        id: 'soop-u03-4', className: 'Runden', methodName: 'rundeZweiStellen', returnType: 'double',
        signature: 'public static double rundeZweiStellen(double x)',
        title: 'Aufgabe 4: Kaufmännisch Runden auf 2 Stellen (ohne Math.round)',
        description: 'Runde x mathematisch auf 2 Nachkommastellen (3.642 -> 3.64, 17.00732 -> 17.01).',
        mainRequirement: 'Mit 1000 multiplizieren, auf int casten, % 10 >= 5 prüfen.',
        hint: 'int g = (int)(Math.abs(x) * 1000); if (g % 10 >= 5) g += 10; return (x < 0 ? -1.0 : 1.0) * (double)(g / 10) / 100.0;',
        exampleStdin: '',
        template: `public class Runden {\n    public static double rundeZweiStellen(double x) { return 0.0; }\n    public static void main(String[] args) { System.out.println(rundeZweiStellen(17.00732)); }\n}`,
        solution: `public class Runden {\n    public static double rundeZweiStellen(double x) {\n        boolean neg = x < 0;\n        double a = neg ? -x : x;\n        int g = (int)(a * 1000);\n        if (g % 10 >= 5) g += 10;\n        double r = (double)(g / 10) / 100.0;\n        return neg ? -r : r;\n    }\n    public static void main(String[] args) { System.out.println(rundeZweiStellen(17.00732)); }\n}`,
        tests: [{ args: [3.642], expected: 3.64, visible: true }, { args: [17.00732], expected: 17.01, visible: true }, { args: [-2.346], expected: -2.35, visible: false }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-04', number: 4, title: 'Übung 04: Schleifen',
    summary: 'Aufgaben 1–8: Summe 1..n, >100, Intervall, 3 XOR 4, Rechtecke (voll & hohl), 1/(2i)-Reihe & Leibniz-Pi.',
    tasks: [
      {
        id: 'soop-u04-1', className: 'Aufgabe1', methodName: 'summeBisN', returnType: 'int',
        signature: 'public static int summeBisN(int n)',
        title: 'Aufgabe 1: Summe 1 bis n',
        description: 'Berechne 1 + 2 + ... + n mittels Schleife (für n = 8 -> 36).',
        mainRequirement: 'Schleife von i = 1 bis n.',
        hint: 'int sum = 0; for (int i = 1; i <= n; i++) sum += i; return sum;',
        exampleStdin: '',
        template: `public class Aufgabe1 {\n    public static int summeBisN(int n) { return 0; }\n    public static void main(String[] args) { System.out.println(summeBisN(8)); }\n}`,
        solution: `public class Aufgabe1 {\n    public static int summeBisN(int n) {\n        int sum = 0;\n        for (int i = 1; i <= n; i++) sum += i;\n        return sum;\n    }\n    public static void main(String[] args) { System.out.println(summeBisN(8)); }\n}`,
        tests: [{ args: [8], expected: 36, visible: true }, { args: [10], expected: 55, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u04-4', className: 'Aufgabe4', methodName: 'teilbar3Oder4Exklusiv', returnType: 'String',
        signature: 'public static String teilbar3Oder4Exklusiv(int unten, int oben)',
        title: 'Aufgabe 4: Durch 3 ODER 4 teilbar (nicht beide!)',
        description: 'Gib alle Zahlen in [unten, oben] mit Leerzeichen getrennt zurück, die durch 3 oder 4, aber nicht durch beide teilbar sind.',
        mainRequirement: 'Ergebnis per .trim() bereinigen.',
        hint: '(i % 3 == 0) != (i % 4 == 0)',
        exampleStdin: '',
        template: `public class Aufgabe4 {\n    public static String teilbar3Oder4Exklusiv(int unten, int oben) { return ""; }\n    public static void main(String[] args) { System.out.println(teilbar3Oder4Exklusiv(15, 31)); }\n}`,
        solution: `public class Aufgabe4 {\n    public static String teilbar3Oder4Exklusiv(int unten, int oben) {\n        String s = "";\n        for (int i = unten; i <= oben; i++) {\n            boolean d3 = (i % 3 == 0), d4 = (i % 4 == 0);\n            if ((d3 || d4) && !(d3 && d4)) s += i + " ";\n        }\n        return s.trim();\n    }\n    public static void main(String[] args) { System.out.println(teilbar3Oder4Exklusiv(15, 31)); }\n}`,
        tests: [{ args: [15, 31], expected: '15 16 18 20 21 27 28 30', visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u04-5', className: 'Aufgabe5', methodName: 'rechteckVoll', returnType: 'void',
        signature: 'public static void rechteckVoll(int hoehe, int breite)',
        title: 'Aufgabe 5: Befülltes Rechteck',
        description: 'Gib ein befülltes Rechteck aus Sternen (*) mit Höhe und Breite aus.',
        mainRequirement: 'Äußere Schleife = hoehe, innere = breite.',
        hint: 'for i=0..hoehe-1 { for j=0..breite-1 print("*"); println(); }',
        exampleStdin: '',
        template: `public class Aufgabe5 {\n    public static void rechteckVoll(int hoehe, int breite) {}\n    public static void main(String[] args) { rechteckVoll(3, 4); }\n}`,
        solution: `public class Aufgabe5 {\n    public static void rechteckVoll(int hoehe, int breite) {\n        for (int i = 0; i < hoehe; i++) {\n            for (int j = 0; j < breite; j++) System.out.print("*");\n            System.out.println();\n        }\n    }\n    public static void main(String[] args) { rechteckVoll(3, 4); }\n}`,
        tests: [{ args: [3, 4], expected: '****\n****\n****', visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u04-6', className: 'Aufgabe6', methodName: 'rechteckHohl', returnType: 'void',
        signature: 'public static void rechteckHohl(int hoehe, int breite)',
        title: 'Aufgabe 6: Hohles Rechteck',
        description: 'Gib ein hohles Rechteck aus Sternen (*) aus.',
        mainRequirement: 'Sterne nur am Rand.',
        hint: 'i == 0 || i == hoehe - 1 || j == 0 || j == breite - 1',
        exampleStdin: '',
        template: `public class Aufgabe6 {\n    public static void rechteckHohl(int hoehe, int breite) {}\n    public static void main(String[] args) { rechteckHohl(4, 5); }\n}`,
        solution: `public class Aufgabe6 {\n    public static void rechteckHohl(int hoehe, int breite) {\n        for (int i = 0; i < hoehe; i++) {\n            for (int j = 0; j < breite; j++) {\n                System.out.print((i == 0 || i == hoehe - 1 || j == 0 || j == breite - 1) ? "*" : " ");\n            }\n            System.out.println();\n        }\n    }\n    public static void main(String[] args) { rechteckHohl(4, 5); }\n}`,
        tests: [{ args: [4, 5], expected: '*****\n*   *\n*   *\n*****', visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u04-7', className: 'Aufgabe7', methodName: 'reiheHalbe', returnType: 'double',
        signature: 'public static double reiheHalbe(int n)',
        title: 'Aufgabe 7: Reihe Summe(1 / (2*i)) für i = 1..n',
        description: 'Berechne 1/2 + 1/4 + ... + 1/(2n) als double (für n = 5 -> ~1.1416667).',
        mainRequirement: '1.0 / (2 * i) nutzen (Gleitkommadivision!).',
        hint: 'summe += 1.0 / (2 * i);',
        exampleStdin: '',
        template: `public class Aufgabe7 {\n    public static double reiheHalbe(int n) { return 0.0; }\n    public static void main(String[] args) { System.out.println(reiheHalbe(5)); }\n}`,
        solution: `public class Aufgabe7 {\n    public static double reiheHalbe(int n) {\n        double summe = 0.0;\n        for (int i = 1; i <= n; i++) summe += 1.0 / (2 * i);\n        return summe;\n    }\n    public static void main(String[] args) { System.out.println(reiheHalbe(5)); }\n}`,
        tests: [{ args: [5], expected: 1.1416666, visible: true }, { args: [1], expected: 0.5, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u04-8', className: 'Aufgabe8', methodName: 'leibnizPi', returnType: 'double',
        signature: 'public static double leibnizPi(double epsilon)',
        title: 'Aufgabe 8: Leibniz-Reihe für Pi bis Genauigkeit epsilon',
        description: 'Berechne Pi = 4 * (1 - 1/3 + 1/5 - 1/7 + ...) bis |pi - piAlt| <= epsilon.',
        mainRequirement: 'Bei epsilon = 0.001 sollte ~3.142 herauskommen.',
        hint: 'Vorzeichen in jedem Schritt mit -1.0 multiplizieren und Nenner um 2.0 erhöhen.',
        exampleStdin: '',
        template: `public class Aufgabe8 {\n    public static double leibnizPi(double epsilon) { return 0.0; }\n    public static void main(String[] args) { System.out.println(leibnizPi(0.001)); }\n}`,
        solution: `public class Aufgabe8 {\n    public static double leibnizPi(double epsilon) {\n        double piViertel = 0.0, piAlt = 0.0, pi = 1.0, n = 1.0, vz = 1.0;\n        while (Math.abs(pi - piAlt) > epsilon) {\n            piAlt = pi;\n            piViertel += vz / n;\n            vz = -vz;\n            pi = 4.0 * piViertel;\n            n += 2.0;\n        }\n        return pi;\n    }\n    public static void main(String[] args) { System.out.println(leibnizPi(0.001)); }\n}`,
        tests: [{ args: [0.001], expected: 3.1420924, visible: true }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-05', number: 5, title: 'Übung 05: Methoden',
    summary: 'Aufgaben 1–6: max, minmax, quersumme, gauss, zahlRueckwaerts & abstand.',
    tasks: [
      {
        id: 'soop-u05-2', className: 'MinMax', methodName: 'minmax', returnType: 'int',
        signature: 'public static int minmax(int a, int b, boolean max)',
        title: 'Aufgabe 1 & 2: max und minmax',
        description: 'Gib bei max == true die größere, bei false die kleinere Zahl zurück.',
        mainRequirement: 'Funktioniert auch mit negativen Zahlen.',
        hint: 'return max ? Math.max(a, b) : Math.min(a, b);',
        exampleStdin: '',
        template: `public class MinMax {\n    public static int minmax(int a, int b, boolean max) { return 0; }\n    public static void main(String[] args) { System.out.println(minmax(-14, -3, false)); }\n}`,
        solution: `public class MinMax {\n    public static int minmax(int a, int b, boolean max) {\n        if (max) return a > b ? a : b;\n        return a < b ? a : b;\n    }\n    public static void main(String[] args) { System.out.println(minmax(-14, -3, false)); }\n}`,
        tests: [{ args: [2, 5, true], expected: 5, visible: true }, { args: [-14, -3, false], expected: -14, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u05-3', className: 'Quersumme', methodName: 'quersumme', returnType: 'int',
        signature: 'public static int quersumme(int n)',
        title: 'Aufgabe 3: Quersumme (mathematisch)',
        description: 'Berechne die Quersumme von n (247 -> 13, 1000 -> 1).',
        mainRequirement: 'Mit % 10 und / 10 lösen.',
        hint: 'while (n != 0) { sum += n % 10; n /= 10; }',
        exampleStdin: '',
        template: `public class Quersumme {\n    public static int quersumme(int n) { return 0; }\n    public static void main(String[] args) { System.out.println(quersumme(247)); }\n}`,
        solution: `public class Quersumme {\n    public static int quersumme(int n) {\n        int sum = 0;\n        while (n != 0) { sum += n % 10; n = n / 10; }\n        return sum;\n    }\n    public static void main(String[] args) { System.out.println(quersumme(247)); }\n}`,
        tests: [{ args: [7], expected: 7, visible: true }, { args: [247], expected: 13, visible: true }, { args: [1000], expected: 1, visible: false }],
        mainTests: []
      },
      {
        id: 'soop-u05-4', className: 'Gauss', methodName: 'gauss', returnType: 'int',
        signature: 'public static int gauss(int n)',
        title: 'Aufgabe 4: Gaußsche Summenformel',
        description: 'Berechne 1 + 2 + ... + n ohne Schleife mittels n * (n + 1) / 2.',
        mainRequirement: 'Formel direkt zurückgeben.',
        hint: 'return n * (n + 1) / 2;',
        exampleStdin: '',
        template: `public class Gauss {\n    public static int gauss(int n) { return 0; }\n    public static void main(String[] args) { System.out.println(gauss(5)); }\n}`,
        solution: `public class Gauss {\n    public static int gauss(int n) { return n * (n + 1) / 2; }\n    public static void main(String[] args) { System.out.println(gauss(5)); }\n}`,
        tests: [{ args: [5], expected: 15, visible: true }, { args: [100], expected: 5050, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u05-5', className: 'ZahlRueckwaerts', methodName: 'zahlRueckwaerts', returnType: 'int',
        signature: 'public static int zahlRueckwaerts(int n)',
        title: 'Aufgabe 5: zahlRueckwaerts (Horner-Schema)',
        description: 'Drehe n ziffernweise um (23 -> 32, 483 -> 384, 1760 -> 671).',
        mainRequirement: 'Führende Nullen entfallen automatisch.',
        hint: 'while (n != 0) { erg = erg * 10 + n % 10; n /= 10; }',
        exampleStdin: '',
        template: `public class ZahlRueckwaerts {\n    public static int zahlRueckwaerts(int n) { return 0; }\n    public static void main(String[] args) { System.out.println(zahlRueckwaerts(1760)); }\n}`,
        solution: `public class ZahlRueckwaerts {\n    public static int zahlRueckwaerts(int n) {\n        int erg = 0;\n        while (n != 0) { erg = erg * 10 + n % 10; n = n / 10; }\n        return erg;\n    }\n    public static void main(String[] args) { System.out.println(zahlRueckwaerts(1760)); }\n}`,
        tests: [{ args: [23], expected: 32, visible: true }, { args: [483], expected: 384, visible: true }, { args: [1760], expected: 671, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u05-6', className: 'Abstand', methodName: 'abstand', returnType: 'double',
        signature: 'public static double abstand(double x1, double y1, double x2, double y2)',
        title: 'Aufgabe 6: Euklidischer Abstand',
        description: 'Berechne sqrt((x2 - x1)^2 + (y2 - y1)^2).',
        mainRequirement: 'Nutze Math.sqrt(...).',
        hint: 'return Math.sqrt((x2 - x1)*(x2 - x1) + (y2 - y1)*(y2 - y1));',
        exampleStdin: '',
        template: `public class Abstand {\n    public static double abstand(double x1, double y1, double x2, double y2) { return 0.0; }\n    public static void main(String[] args) { System.out.println(abstand(0.0, 0.0, 3.0, 4.0)); }\n}`,
        solution: `public class Abstand {\n    public static double abstand(double x1, double y1, double x2, double y2) {\n        return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));\n    }\n    public static void main(String[] args) { System.out.println(abstand(0.0, 0.0, 3.0, 4.0)); }\n}`,
        tests: [{ args: [0, 0, 3, 4], expected: 5.0, visible: true }, { args: [1, 1, 1, 1], expected: 0.0, visible: true }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-06', number: 6, title: 'Übung 06: Arrays & Primzahlen',
    summary: 'Aufgaben 1–8: nullstellen[], Viererfolge, doppelt, quadrate, istPrim & primfaktoren[].',
    tasks: [
      {
        id: 'soop-u06-2', className: 'Nullstellen', methodName: 'nullstellen', returnType: 'double[]',
        signature: 'public static double[] nullstellen(double a, double b, double c)',
        title: 'Aufgabe 2: Nullstellen als double[] (Länge 0, 1 oder 2)',
        description: 'Gib ein Array der Länge 0, 1 oder 2 mit den reellen Nullstellen von ax^2 + bx + c = 0 zurück.',
        mainRequirement: 'Bei d > 0 zuerst (-b + sqrt(d))/(2a), dann (-b - sqrt(d))/(2a).',
        hint: 'Prüfe Diskriminante d = b*b - 4*a*c.',
        exampleStdin: '',
        template: `import java.util.Arrays;\npublic class Nullstellen {\n    public static double[] nullstellen(double a, double b, double c) { return new double[0]; }\n    public static void main(String[] args) { System.out.println(Arrays.toString(nullstellen(1, 2, 1))); }\n}`,
        solution: `import java.util.Arrays;\npublic class Nullstellen {\n    public static double[] nullstellen(double a, double b, double c) {\n        double d = b * b - 4 * a * c;\n        if (d > 0) return new double[]{(-b + Math.sqrt(d)) / (2 * a), (-b - Math.sqrt(d)) / (2 * a)};\n        if (d == 0) return new double[]{-b / (2 * a)};\n        return new double[0];\n    }\n    public static void main(String[] args) { System.out.println(Arrays.toString(nullstellen(1, 2, 1))); }\n}`,
        tests: [{ args: [1, 2, 1], expected: [-1.0], visible: true }, { args: [1, 2, 3], expected: [], visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u06-4', className: 'Viererfolge', methodName: 'viererfolge', returnType: 'boolean',
        signature: 'public static boolean viererfolge(int[] zahlen)',
        title: 'Aufgabe 4: Viererfolge im Array',
        description: 'Gib true zurück, wenn mindestens vier gleiche Zahlen direkt hintereinander stehen.',
        mainRequirement: 'Zähler bei Unterschied auf 1 zurücksetzen.',
        hint: 'int z = 1; ... if (z == 4) return true;',
        exampleStdin: '',
        template: `public class Viererfolge {\n    public static boolean viererfolge(int[] zahlen) { return false; }\n    public static void main(String[] args) { System.out.println(viererfolge(new int[]{2,3,3,3,3,9})); }\n}`,
        solution: `public class Viererfolge {\n    public static boolean viererfolge(int[] zahlen) {\n        int z = 1;\n        for (int i = 1; i < zahlen.length; i++) {\n            if (zahlen[i] == zahlen[i - 1]) { z++; if (z == 4) return true; }\n            else z = 1;\n        }\n        return false;\n    }\n    public static void main(String[] args) { System.out.println(viererfolge(new int[]{2,3,3,3,3,9})); }\n}`,
        tests: [{ args: [[2,-1,7,3,3,3,3,9]], expected: true, visible: true }, { args: [[1,2,2,2,3]], expected: false, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u06-5', className: 'Verdoppeln', methodName: 'doppelt', returnType: 'int[]',
        signature: 'public static int[] doppelt(int[] a)',
        title: 'Aufgabe 5: Array-Werte verdoppeln',
        description: 'Gib ein neues Array mit den doppelten Werten von a zurück.',
        mainRequirement: '[2,4,7,-3,5] -> [4,8,14,-6,10].',
        hint: 'int[] r = new int[a.length]; r[i] = a[i] * 2;',
        exampleStdin: '',
        template: `import java.util.Arrays;\npublic class Verdoppeln {\n    public static int[] doppelt(int[] a) { return new int[0]; }\n    public static void main(String[] args) { System.out.println(Arrays.toString(doppelt(new int[]{2,4,7,-3,5}))); }\n}`,
        solution: `import java.util.Arrays;\npublic class Verdoppeln {\n    public static int[] doppelt(int[] a) {\n        int[] r = new int[a.length];\n        for (int i = 0; i < a.length; i++) r[i] = a[i] * 2;\n        return r;\n    }\n    public static void main(String[] args) { System.out.println(Arrays.toString(doppelt(new int[]{2,4,7,-3,5}))); }\n}`,
        tests: [{ args: [[2,4,7,-3,5]], expected: [4,8,14,-6,10], visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u06-6', className: 'QuadrateFinden', methodName: 'quadrate', returnType: 'int[]',
        signature: 'public static int[] quadrate(int[] a)',
        title: 'Aufgabe 6: Quadratzahlen aus Array filtern',
        description: 'Filtere nur die Zahlen aus a heraus, die bereits Quadratzahlen sind (z.B. 1, 25, 1849).',
        mainRequirement: 'Nicht quadrieren, sondern erkennen: int w = (int) Math.sqrt(x); w * w == x.',
        hint: 'In tmp sammeln und mit Arrays.copyOf(tmp, z) kürzen.',
        exampleStdin: '',
        template: `import java.util.Arrays;\npublic class QuadrateFinden {\n    public static int[] quadrate(int[] a) { return new int[0]; }\n    public static void main(String[] args) { System.out.println(Arrays.toString(quadrate(new int[]{5,1,1849,25,6}))); }\n}`,
        solution: `import java.util.Arrays;\npublic class QuadrateFinden {\n    public static int[] quadrate(int[] a) {\n        int[] tmp = new int[a.length]; int z = 0;\n        for (int i = 0; i < a.length; i++) {\n            if (a[i] >= 0) {\n                int w = (int) Math.sqrt(a[i]);\n                if (w * w == a[i]) tmp[z++] = a[i];\n            }\n        }\n        return Arrays.copyOf(tmp, z);\n    }\n    public static void main(String[] args) { System.out.println(Arrays.toString(quadrate(new int[]{5,1,1849,25,6}))); }\n}`,
        tests: [{ args: [[5,1,1849,25,6]], expected: [1,1849,25], visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u06-7', className: 'PrimzahlTest', methodName: 'istPrim', returnType: 'boolean',
        signature: 'public static boolean istPrim(long x)',
        title: 'Aufgabe 7: Primzahl-Test (bis sqrt(x))',
        description: 'Prüfe effizient, ob x eine Primzahl ist.',
        mainRequirement: 'x <= 2 -> x == 2.',
        hint: 'Schleife bis Math.sqrt(x).',
        exampleStdin: '',
        template: `public class PrimzahlTest {\n    public static boolean istPrim(long x) { return false; }\n    public static void main(String[] args) { System.out.println(istPrim(17)); }\n}`,
        solution: `public class PrimzahlTest {\n    public static boolean istPrim(long x) {\n        if (x <= 2) return x == 2;\n        for (long i = 2; i <= Math.sqrt(x); i++) if (x % i == 0) return false;\n        return true;\n    }\n    public static void main(String[] args) { System.out.println(istPrim(17)); }\n}`,
        tests: [{ args: [17], expected: true, visible: true }, { args: [1], expected: false, visible: true }, { args: [49], expected: false, visible: false }],
        mainTests: []
      },
      {
        id: 'soop-u06-8', className: 'Primfaktorzerlegung', methodName: 'primfaktoren', returnType: 'long[]',
        signature: 'public static long[] primfaktoren(long x)',
        title: 'Aufgabe 8: Primfaktorzerlegung',
        description: 'Gib ein Array mit allen Primfaktoren von x zurück (42 -> [2,3,7], 1400 -> [2,2,2,5,5,7]).',
        mainRequirement: 'Teile wiederholt durch den kleinsten Teiler ab 2.',
        hint: 'while (x % p == 0) { anhängen; x /= p; } sonst p++;',
        exampleStdin: '',
        template: `import java.util.Arrays;\npublic class Primfaktorzerlegung {\n    public static long[] primfaktoren(long x) { return new long[0]; }\n    public static void main(String[] args) { System.out.println(Arrays.toString(primfaktoren(42))); }\n}`,
        solution: `import java.util.Arrays;\npublic class Primfaktorzerlegung {\n    public static long[] primfaktoren(long x) {\n        long[] erg = new long[0];\n        long p = 2;\n        while (x > 1) {\n            if (x % p == 0) {\n                erg = Arrays.copyOf(erg, erg.length + 1);\n                erg[erg.length - 1] = p;\n                x = x / p;\n            } else {\n                p++;\n            }\n        }\n        return erg;\n    }\n    public static void main(String[] args) { System.out.println(Arrays.toString(primfaktoren(42))); }\n}`,
        tests: [{ args: [42], expected: [2,3,7], visible: true }, { args: [1400], expected: [2,2,2,5,5,7], visible: true }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-07', number: 7, title: 'Übung 07: Arrays, Palindrom, Noten & Endkapital',
    summary: 'Aufgaben 3, 4, 7: filtereMehrfache, istPalindrom(int) & endKapital.',
    tasks: [
      {
        id: 'soop-u07-3', className: 'LoescheMehrfache', methodName: 'filtereMehrfache', returnType: 'int[]',
        signature: 'public static int[] filtereMehrfache(int[] a)',
        title: 'Aufgabe 3: Mehrfache Einträge entfernen',
        description: 'Gib ein neues Array zurück, in dem jedes Element aus a nur einmal vorkommt.',
        mainRequirement: 'Reihenfolge des ersten Auftretens beibehalten.',
        hint: 'Prüfe für a[i], ob es bereits in tmp[0..z-1] steht.',
        exampleStdin: '',
        template: `import java.util.Arrays;\npublic class LoescheMehrfache {\n    public static int[] filtereMehrfache(int[] a) { return new int[0]; }\n    public static void main(String[] args) { System.out.println(Arrays.toString(filtereMehrfache(new int[]{3,19,44,19,3,5}))); }\n}`,
        solution: `import java.util.Arrays;\npublic class LoescheMehrfache {\n    public static int[] filtereMehrfache(int[] a) {\n        int[] tmp = new int[a.length]; int z = 0;\n        for (int i = 0; i < a.length; i++) {\n            boolean da = false;\n            for (int j = 0; j < z; j++) if (tmp[j] == a[i]) da = true;\n            if (!da) tmp[z++] = a[i];\n        }\n        return Arrays.copyOf(tmp, z);\n    }\n    public static void main(String[] args) { System.out.println(Arrays.toString(filtereMehrfache(new int[]{3,19,44,19,3,5}))); }\n}`,
        tests: [{ args: [[3,19,44,19,3,5]], expected: [3,19,44,5], visible: true }, { args: [[1,1,1]], expected: [1], visible: false }],
        mainTests: []
      },
      {
        id: 'soop-u07-4', className: 'PalindromTest', methodName: 'istPalindrom', returnType: 'boolean',
        signature: 'public static boolean istPalindrom(int n)',
        title: 'Aufgabe 4: Zahlen-Palindrom (mit zahlRueckwaerts)',
        description: 'Prüfe, ob die Zahl n vorwärts und rückwärts identisch ist (34743 -> true, 762 -> false).',
        mainRequirement: 'Nutze eine Hilfsmethode zahlRueckwaerts(n).',
        hint: 'return n == zahlRueckwaerts(n);',
        exampleStdin: '',
        template: `public class PalindromTest {\n    public static boolean istPalindrom(int n) { return false; }\n    public static void main(String[] args) { System.out.println(istPalindrom(34743)); }\n}`,
        solution: `public class PalindromTest {\n    public static int zahlRueckwaerts(int n) {\n        int e = 0;\n        while (n != 0) { e = e * 10 + n % 10; n = n / 10; }\n        return e;\n    }\n    public static boolean istPalindrom(int n) { return n == zahlRueckwaerts(n); }\n    public static void main(String[] args) { System.out.println(istPalindrom(34743)); }\n}`,
        tests: [{ args: [34743], expected: true, visible: true }, { args: [762], expected: false, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u07-7', className: 'Endkapital', methodName: 'endKapital', returnType: 'double',
        signature: 'public static double endKapital(double k0, double z, int t)',
        title: 'Aufgabe 7: Zinseszins Endkapital',
        description: 'Berechne k0 * (1 + z / 100)^t.',
        mainRequirement: 'Nutze Math.pow(...).',
        hint: 'return k0 * Math.pow(1.0 + z / 100.0, t);',
        exampleStdin: '',
        template: `public class Endkapital {\n    public static double endKapital(double k0, double z, int t) { return 0.0; }\n    public static void main(String[] args) { System.out.println(endKapital(1000, 9, 2)); }\n}`,
        solution: `public class Endkapital {\n    public static double endKapital(double k0, double z, int t) {\n        return k0 * Math.pow(1.0 + z / 100.0, t);\n    }\n    public static void main(String[] args) { System.out.println(endKapital(1000, 9, 2)); }\n}`,
        tests: [{ args: [1000, 9, 1], expected: 1090.0, visible: true }, { args: [1000, 9, 2], expected: 1188.1, visible: true }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-08', number: 8, title: 'Übung 08: Rekursion',
    summary: 'Aufgaben 1–6: f(n)=n^2, harmonische Reihe, i/(i+1)-Reihe, Fibonacci, Quersumme & reverse.',
    tasks: [
      {
        id: 'soop-u08-1', className: 'RekursiveFunktion', methodName: 'f', returnType: 'int',
        signature: 'public static int f(int n)',
        title: 'Aufgabe 1: Rekursive Quadratzahlen f(n) = f(n-1) + 2n - 1',
        description: 'Implementiere f(1) = 1 und f(n) = f(n-1) + 2*n - 1 rekursiv.',
        mainRequirement: 'f(5) == 25.',
        hint: 'if (n == 1) return 1; return f(n - 1) + 2 * n - 1;',
        exampleStdin: '',
        template: `public class RekursiveFunktion {\n    public static int f(int n) { return 0; }\n    public static void main(String[] args) { System.out.println(f(5)); }\n}`,
        solution: `public class RekursiveFunktion {\n    public static int f(int n) {\n        if (n <= 1) return 1;\n        return f(n - 1) + 2 * n - 1;\n    }\n    public static void main(String[] args) { System.out.println(f(5)); }\n}`,
        tests: [{ args: [1], expected: 1, visible: true }, { args: [5], expected: 25, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u08-2', className: 'RekursiveFolge1', methodName: 'm', returnType: 'double',
        signature: 'public static double m(int i)',
        title: 'Aufgabe 2: Harmonische Reihe rekursiv (1 + 1/2 + ... + 1/i)',
        description: 'Berechne m(i) = 1 + 1/2 + ... + 1/i rekursiv.',
        mainRequirement: '1.0 / i für Gleitkommadivision!',
        hint: 'if (i == 1) return 1.0; return m(i - 1) + 1.0 / i;',
        exampleStdin: '',
        template: `public class RekursiveFolge1 {\n    public static double m(int i) { return 0.0; }\n    public static void main(String[] args) { System.out.println(m(4)); }\n}`,
        solution: `public class RekursiveFolge1 {\n    public static double m(int i) {\n        if (i == 1) return 1.0;\n        return m(i - 1) + 1.0 / i;\n    }\n    public static void main(String[] args) { System.out.println(m(4)); }\n}`,
        tests: [{ args: [1], expected: 1.0, visible: true }, { args: [4], expected: 2.083333, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u08-4', className: 'Fibonacci', methodName: 'fibonacci', returnType: 'long',
        signature: 'public static long fibonacci(int n)',
        title: 'Aufgabe 4: Fibonacci rekursiv',
        description: 'Berechne die n-te Fibonacci-Zahl rekursiv (fib(1)=1, fib(2)=1).',
        mainRequirement: 'Abbruch bei n < 3 -> return 1.',
        hint: 'return fibonacci(n - 2) + fibonacci(n - 1);',
        exampleStdin: '',
        template: `public class Fibonacci {\n    public static long fibonacci(int n) { return 0; }\n    public static void main(String[] args) { System.out.println(fibonacci(10)); }\n}`,
        solution: `public class Fibonacci {\n    public static long fibonacci(int n) {\n        if (n < 3) return 1;\n        return fibonacci(n - 2) + fibonacci(n - 1);\n    }\n    public static void main(String[] args) { System.out.println(fibonacci(10)); }\n}`,
        tests: [{ args: [1], expected: 1, visible: true }, { args: [10], expected: 55, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u08-5', className: 'QuersummeRek', methodName: 'quersumme', returnType: 'int',
        signature: 'public static int quersumme(long n)',
        title: 'Aufgabe 5: Quersumme rekursiv',
        description: 'Berechne die Quersumme von n rekursiv (234 -> 9).',
        mainRequirement: 'n == 0 -> return 0.',
        hint: 'return (int)(quersumme(n / 10) + (n % 10));',
        exampleStdin: '',
        template: `public class QuersummeRek {\n    public static int quersumme(long n) { return 0; }\n    public static void main(String[] args) { System.out.println(quersumme(234)); }\n}`,
        solution: `public class QuersummeRek {\n    public static int quersumme(long n) {\n        if (n == 0) return 0;\n        return (int)(quersumme(n / 10) + (n % 10));\n    }\n    public static void main(String[] args) { System.out.println(quersumme(234)); }\n}`,
        tests: [{ args: [234], expected: 9, visible: true }, { args: [9012], expected: 12, visible: true }],
        mainTests: []
      },
      {
        id: 'soop-u08-6', className: 'ReverseString', methodName: 'reverse', returnType: 'String',
        signature: 'public static String reverse(String s)',
        title: 'Aufgabe 6: String rekursiv umdrehen',
        description: 'Drehe s rekursiv um ("abcd" -> "dcba").',
        mainRequirement: 's.length() <= 1 -> return s.',
        hint: 'return reverse(s.substring(1)) + s.charAt(0);',
        exampleStdin: '',
        template: `public class ReverseString {\n    public static String reverse(String s) { return ""; }\n    public static void main(String[] args) { System.out.println(reverse("abcd")); }\n}`,
        solution: `public class ReverseString {\n    public static String reverse(String s) {\n        if (s.length() <= 1) return s;\n        return reverse(s.substring(1)) + s.charAt(0);\n    }\n    public static void main(String[] args) { System.out.println(reverse("abcd")); }\n}`,
        tests: [{ args: ['abcd'], expected: 'dcba', visible: true }, { args: ['Java'], expected: 'avaJ', visible: true }],
        mainTests: []
      }
    ]
  },
  {
    id: 'uebung-09', number: 9, title: 'Übung 09: OOP 1 (Bruch, Punkt, Körper, Kugel, Würfel)',
    summary: 'Aufgaben 1–5: Bruch mit ggT, Punkt im R^3, Koerper, Kugel & Wuerfel mit Vererbung.',
    tasks: [
      {
        id: 'soop-u09-1', className: 'Bruch', mode: 'harness',
        signature: 'class Bruch (zaehler, nenner, addiere, kuerze, wert, toString)',
        title: 'Aufgabe 1: Klasse Bruch (inkl. Kürzen per ggT)',
        description: 'Implementiere Bruch(int z, int n), Bruch(int n) -> 1/n, toString(), wert(), kuerze(), addiere(Bruch b) und static Bruch addiere(Bruch a, Bruch b).',
        mainRequirement: 'Brüche nach Rechenoperationen automatisch kürzen.',
        hint: 'Euklidischer ggT: while (b != 0) { int t = b; b = a % b; a = t; }',
        exampleStdin: '',
        template: `public class Bruch {\n    private int zaehler, nenner;\n    public Bruch(int zaehler, int nenner) { this.zaehler = zaehler; this.nenner = nenner; this.kuerze(); }\n    public Bruch(int nenner) { this(1, nenner); }\n    public String toString() { return this.zaehler + "/" + this.nenner; }\n    public double wert() { return (double) this.zaehler / this.nenner; }\n    public void kuerze() {}\n    public void addiere(Bruch b) {}\n    public static Bruch addiere(Bruch a, Bruch b) { return new Bruch(0, 1); }\n}`,
        solution: `public class Bruch {\n    private int zaehler, nenner;\n    public Bruch(int zaehler, int nenner) { this.zaehler = zaehler; this.nenner = nenner; this.kuerze(); }\n    public Bruch(int nenner) { this(1, nenner); }\n    public String toString() { return this.zaehler + "/" + this.nenner; }\n    public double wert() { return (double) this.zaehler / this.nenner; }\n    private int ggT(int a, int b) { while (b != 0) { int t = b; b = a % b; a = t; } return a == 0 ? 1 : a; }\n    public void kuerze() { int g = Math.abs(ggT(this.zaehler, this.nenner)); this.zaehler /= g; this.nenner /= g; }\n    public void addiere(Bruch b) { Bruch c = Bruch.addiere(this, b); this.zaehler = c.zaehler; this.nenner = c.nenner; }\n    public static Bruch addiere(Bruch a, Bruch b) { return new Bruch(a.zaehler * b.nenner + b.zaehler * a.nenner, a.nenner * b.nenner); }\n}`,
        harnessTests: [
          { name: 'new Bruch(2, 4) -> "1/2"', fn: c => new c.Bruch(2, 4).toString() === '1/2' },
          { name: '1/3 + 1/4 == "7/12"', fn: c => c.Bruch.addiere(new c.Bruch(1, 3), new c.Bruch(1, 4)).toString() === '7/12' },
        ]
      },
      {
        id: 'soop-u09-2', className: 'Punkt', mode: 'harness',
        signature: 'class Punkt (x, y, z, bewege, abstand, toString)',
        title: 'Aufgabe 2: Klasse Punkt im R^3',
        description: 'Implementiere Punkt(double x, double y, double z), bewege(dx, dy, dz), abstand(Punkt p) und toString() im Format "(x, y, z)".',
        mainRequirement: 'Öffentliche Attribute x, y, z.',
        hint: 'Math.sqrt((p.x - x)^2 + (p.y - y)^2 + (p.z - z)^2)',
        exampleStdin: '',
        template: `public class Punkt {\n    public double x, y, z;\n    public Punkt(double x, double y, double z) { this.x = x; this.y = y; this.z = z; }\n    public void bewege(double dx, double dy, double dz) {}\n    public double abstand(Punkt p) { return 0.0; }\n    public String toString() { return ""; }\n}`,
        solution: `public class Punkt {\n    public double x, y, z;\n    public Punkt(double x, double y, double z) { this.x = x; this.y = y; this.z = z; }\n    public void bewege(double dx, double dy, double dz) { this.x += dx; this.y += dy; this.z += dz; }\n    public double abstand(Punkt p) {\n        return Math.sqrt((p.x - this.x) * (p.x - this.x) + (p.y - this.y) * (p.y - this.y) + (p.z - this.z) * (p.z - this.z));\n    }\n    public String toString() { return "(" + this.x + ", " + this.y + ", " + this.z + ")"; }\n}`,
        harnessTests: [
          { name: 'Abstand (0,0,0) zu (3,4,0) == 5.0', fn: c => Math.abs(new c.Punkt(0,0,0).abstand(new c.Punkt(3,4,0)) - 5.0) < 1e-4 },
          { name: 'bewege(1,2,3) -> "(1, 2, 3)"', fn: c => { const p = new c.Punkt(0,0,0); p.bewege(1,2,3); return p.toString() === '(1, 2, 3)'; } },
        ]
      }
    ]
  },
  {
    id: 'uebung-10', number: 10, title: 'Übung 10: OOP 2 (Polymorphie, MultiKoerper & ArrayList)',
    summary: 'Aufgaben 1–4: DEMO-Modus, MultiKoerper mit Array & ArrayList<Koerper>, Szene.',
    tasks: [
      {
        id: 'soop-u10-2', className: 'MultiKoerper', mode: 'harness',
        providedCode: `class Koerper { public double volumen() { return 0.0; } public double flaeche() { return 0.0; } }\nclass Wuerfel extends Koerper { private double l; public Wuerfel(double l) { this.l = l; } public double volumen() { return l * l * l; } public double flaeche() { return 6 * l * l; } }`,
        signature: 'class MultiKoerper extends Koerper (einfuegen, getAnzahlTeilKoerper, volumen, flaeche)',
        title: 'Aufgabe 2 & 3: MultiKoerper (Polymorphie mit ArrayList)',
        description: 'Implementiere MultiKoerper extends Koerper mit ArrayList<Koerper> komponenten, einfuegen(Koerper k), getAnzahlTeilKoerper(), volumen() und flaeche().',
        mainRequirement: 'Polymorphie: for (Koerper k : komponenten) summe += k.volumen();',
        hint: 'komponenten = new ArrayList<Koerper>();',
        exampleStdin: '',
        template: `import java.util.ArrayList;\npublic class MultiKoerper extends Koerper {\n    private ArrayList<Koerper> komponenten = new ArrayList<Koerper>();\n    public void einfuegen(Koerper k) {}\n    public int getAnzahlTeilKoerper() { return 0; }\n    public double volumen() { return 0.0; }\n    public double flaeche() { return 0.0; }\n}`,
        solution: `import java.util.ArrayList;\npublic class MultiKoerper extends Koerper {\n    private ArrayList<Koerper> komponenten = new ArrayList<Koerper>();\n    public void einfuegen(Koerper k) { this.komponenten.add(k); }\n    public int getAnzahlTeilKoerper() { return this.komponenten.size(); }\n    public double volumen() { double v = 0.0; for (Koerper k : this.komponenten) v += k.volumen(); return v; }\n    public double flaeche() { double f = 0.0; for (Koerper k : this.komponenten) f += k.flaeche(); return f; }\n}`,
        harnessTests: [
          { name: '2 Würfel (l=2 & l=3) -> Volumen 35, Fläche 78', fn: c => { const m = new c.MultiKoerper(); m.einfuegen(new c.Wuerfel(2)); m.einfuegen(new c.Wuerfel(3)); return m.getAnzahlTeilKoerper() === 2 && m.volumen() === 35 && m.flaeche() === 78; } },
        ]
      }
    ]
  },
  {
    id: 'uebung-11', number: 11, title: 'Übung 11: OOP 3 (3D-Engine: Kante & Vektoren)',
    summary: 'Aufgabe 1: Klasse Kante mit Anfangs-/Endpunkt, bewege, laenge & Richtungsvektor.',
    tasks: [
      {
        id: 'soop-u11-1', className: 'Kante', mode: 'harness',
        providedCode: `class Punkt { public double x, y, z; public Punkt(double x, double y, double z) { this.x = x; this.y = y; this.z = z; } public void bewege(double dx, double dy, double dz) { x += dx; y += dy; z += dz; } public double abstand(Punkt p) { return Math.sqrt((p.x-x)*(p.x-x)+(p.y-y)*(p.y-y)+(p.z-z)*(p.z-z)); } }`,
        signature: 'class Kante (Punkt anfang, Punkt ende, bewege, laenge, vektor)',
        title: 'Aufgabe 1: Klasse Kante im R^3',
        description: 'Implementiere Kante(Punkt a, Punkt e), bewege(dx, dy, dz), laenge() und vektor().',
        mainRequirement: 'Nutze Punkt.abstand(...) und Punkt.bewege(...).',
        hint: 'vektor() liefert new Punkt(ende.x - anfang.x, ...).',
        exampleStdin: '',
        template: `public class Kante {\n    private Punkt anfang, ende;\n    public Kante(Punkt anfang, Punkt ende) { this.anfang = anfang; this.ende = ende; }\n    public void bewege(double dx, double dy, double dz) {}\n    public double laenge() { return 0.0; }\n    public Punkt vektor() { return null; }\n}`,
        solution: `public class Kante {\n    private Punkt anfang, ende;\n    public Kante(Punkt anfang, Punkt ende) { this.anfang = anfang; this.ende = ende; }\n    public void bewege(double dx, double dy, double dz) { this.anfang.bewege(dx, dy, dz); this.ende.bewege(dx, dy, dz); }\n    public double laenge() { return this.anfang.abstand(this.ende); }\n    public Punkt vektor() { return new Punkt(this.ende.x - this.anfang.x, this.ende.y - this.anfang.y, this.ende.z - this.anfang.z); }\n}`,
        harnessTests: [
          { name: 'Kante (0,0,0)->(3,4,0) hat Länge 5.0 & Vektor (3,4,0)', fn: c => { const k = new c.Kante(new c.Punkt(0,0,0), new c.Punkt(3,4,0)); const v = k.vektor(); return Math.abs(k.laenge() - 5.0) < 1e-4 && v.x === 3 && v.y === 4 && v.z === 0; } },
        ]
      }
    ]
  }
];


/* =========================================================================
   VOLLSTÄNDIGE ERGÄNZUNG ALLER NICHT-CODE-AUFGABEN & FEHLENDEN TEILAUFGABEN
   ========================================================================= */
(function enrichSoopUebungen() {
  function byNum(n) { return SOOP_UEBUNGEN.find(u => u.number === n); }
  function mkGuide(id, title, desc, howTo, sampleAnswer, explanation, tags) {
    return {
      id, kind: 'theory', qType: 'text', className: 'Anleitung',
      category: 'Theorie / Praxis-Anleitung', difficulty: 'Leicht',
      title, description: desc,
      signature: 'Kein Code erforderlich — Praxis-/Verständnisaufgabe',
      mainRequirement: howTo,
      hint: howTo,
      options: [], correctIndices: [],
      sampleAnswer, explanation,
      tags: ['Theorie & Anleitung', ...(tags || [])],
    };
  }

  const u1 = byNum(1);
  if (u1) {
    u1.summary = 'Aufgaben 1–3: Entwicklungsumgebung & UTF-8-Setup (Anleitung), Collatz-Algorithmus & Fehleranalyse.';
    u1.tasks.unshift(mkGuide(
      'soop-u01-1',
      'Aufgabe 1: Entwicklungsumgebung (VS Code / Eclipse) & UTF-8 einrichten [Ohne Code]',
      'Richte dein Java-Projekt ein, stelle die Zeichenkodierung auf UTF-8 (wichtig für Umlaute in JACK!) und führe ein erstes HelloWorld-Programm über die Konsole aus.',
      'Was du machen musst: 1) JDK prüfen (java -version & javac -version im Terminal). 2) In VS Code „Extension Pack for Java“ installieren. 3) Unten rechts prüfen, dass die Datei als UTF-8 gespeichert ist. 4) Klasse anlegen, deren Name exakt dem Dateinamen entspricht.',
      'javac HelloWorld.java && java HelloWorld (Datei als UTF-8 gespeichert, Klassenname == Dateiname)',
      'In JACK und VS Code führen falsch kodierte Dateien (z.B. Windows-1252 statt UTF-8) zu kaputten Umlauten und Punktabzug. Deshalb immer UTF-8 prüfen!',
      ['Setup', 'UTF-8', 'Testat 1']
    ));
    u1.tasks.push(mkGuide(
      'soop-u01-3',
      'Aufgabe 3: Compilerfehler vs. Laufzeitfehler unterscheiden [Ohne Code]',
      'Erkläre den Unterschied zwischen einem Syntax-/Compilerfehler (javac) und einem Laufzeitfehler (Exception während java läuft) anhand konkreter Java-Beispiele.',
      'Nenne je ein typisches Beispiel (z.B. fehlendes Semikolon vs. Division durch 0 / ArrayIndexOutOfBoundsException) und erkläre, wann der Fehler auftritt.',
      'Compilerfehler: vor Ausführung durch javac erkannt (z.B. fehlendes ;, falscher Datentyp). Laufzeitfehler: tritt erst beim Ausführen auf (z.B. 5 / 0 -> ArithmeticException).',
      'JACK vergibt bei Compilerfehlern 0 Punkte für die gesamte Datei. Laufzeitfehler passieren oft bei Randfällen wie leerem Array oder Division durch 0.',
      ['Fehleranalyse', 'Testat 1']
    ));
  }

  const u2 = byNum(2);
  if (u2) {
    u2.tasks.push(mkGuide(
      'soop-u02-8',
      'Zusatz-Check: Ganzzahl-Division & Scanner-Regel in JACK [Ohne Code]',
      'Warum liefert double x = 5 / 2; in Java 2.0 statt 2.5, und warum darfst du in main() niemals zwei Scanner(System.in) anlegen?',
      'Erkläre das Verhalten von int/int vor der Zuweisung und wie man es korrigiert (5.0 / 2 oder (double) 5 / 2).',
      '5 / 2 wird zuerst als int-Division (Ergebnis 2) ausgewertet und erst danach in double 2.0 umgewandelt. Bei zwei Scannern leert der erste den Puffer von System.in -> NoSuchElementException in JACK.',
      'Eine der häufigsten Klausur- und Testatfallen im 1. Semester!',
      ['Datentypen', 'Scanner', 'Testat 1']
    ));
  }

  const u3 = byNum(3);
  if (u3) {
    u3.tasks.push(mkGuide(
      'soop-u03-5',
      'Theorie-Check: Operator-Präzedenz, Kurzschluss-Logik (&& / ||) & Casting [Ohne Code]',
      'Erkläre die Auswertungsreihenfolge von !, &&, || sowie die Kurzschluss-Auswertung (Short-Circuit) bei (y != 0 && x % y == 0).',
      'Zeige, warum die Reihenfolge der beiden Teilbedingungen bei && lebenswichtig ist, um eine Division durch 0 zu verhindern.',
      'Priorität: ! vor && vor ||. Bei (y != 0 && x % y == 0) wird x % y == 0 gar nicht erst ausgewertet, sobald y == 0 ist.',
      'Dieses Muster brauchst du in fast jedem Testat bei Grenzwert- und Array-Prüfungen.',
      ['if/else', 'Logik', 'Testat 1']
    ));
  }

  const u4 = byNum(4);
  if (u4) {
    u4.tasks.splice(1, 0,
      {
        id: 'soop-u04-2', className: 'Aufgabe2', methodName: 'schritteBisUeber100', returnType: 'int',
        signature: 'public static int schritteBisUeber100(int start)',
        title: 'Aufgabe 2: Aufsummieren bis Summe > 100 (while-Schleife)',
        description: 'Addiere ab start fortlaufend start, start+1, start+2, ... bis die Summe echt größer als 100 ist. Gib zurück, wie viele Zahlen addiert wurden.',
        mainRequirement: 'while (summe <= 100) { summe += aktuell; aktuell++; anzahl++; }',
        hint: 'Zähle anzahl bei jedem Durchlauf hoch.',
        exampleStdin: '',
        template: `public class Aufgabe2 {\n    public static int schritteBisUeber100(int start) { return 0; }\n    public static void main(String[] args) { System.out.println(schritteBisUeber100(1)); }\n}`,
        solution: `public class Aufgabe2 {\n    public static int schritteBisUeber100(int start) {\n        int summe = 0, anzahl = 0, aktuell = start;\n        while (summe <= 100) {\n            summe += aktuell;\n            aktuell++;\n            anzahl++;\n        }\n        return anzahl;\n    }\n    public static void main(String[] args) { System.out.println(schritteBisUeber100(1)); }\n}`,
        tests: [{ args: [1], expected: 14, visible: true }, { args: [50], expected: 2, visible: true }],
        mainTests: [],
        tags: ['Schleifen', 'Methoden']
      },
      {
        id: 'soop-u04-3', className: 'Aufgabe3', methodName: 'geradeImIntervall', returnType: 'String',
        signature: 'public static String geradeImIntervall(int a, int b)',
        title: 'Aufgabe 3: Gerade Zahlen im Intervall ausgeben',
        description: 'Gib alle geraden Zahlen im geschlossenen Intervall [min(a,b), max(a,b)] durch Leerzeichen getrennt zurück.',
        mainRequirement: 'Grenzen erst ordnen, Ergebnis mit .trim() abschließen.',
        hint: 'for (int i = lo; i <= hi; i++) if (i % 2 == 0) s += i + " ";',
        exampleStdin: '',
        template: `public class Aufgabe3 {\n    public static String geradeImIntervall(int a, int b) { return ""; }\n    public static void main(String[] args) { System.out.println(geradeImIntervall(10, 4)); }\n}`,
        solution: `public class Aufgabe3 {\n    public static String geradeImIntervall(int a, int b) {\n        int lo = Math.min(a, b), hi = Math.max(a, b);\n        String s = "";\n        for (int i = lo; i <= hi; i++) {\n            if (i % 2 == 0) s += i + " ";\n        }\n        return s.trim();\n    }\n    public static void main(String[] args) { System.out.println(geradeImIntervall(10, 4)); }\n}`,
        tests: [{ args: [4, 10], expected: '4 6 8 10', visible: true }, { args: [10, 4], expected: '4 6 8 10', visible: true }],
        mainTests: [],
        tags: ['Schleifen', 'Methoden']
      }
    );
  }

  const u5 = byNum(5);
  if (u5) {
    u5.tasks.unshift({
      id: 'soop-u05-1', className: 'MaxAufgabe', methodName: 'max', returnType: 'int',
      signature: 'public static int max(int a, int b)',
      title: 'Aufgabe 1: Maximum zweier Zahlen (max)',
      description: 'Schreibe eine statische Methode max(int a, int b), die den größeren der beiden Werte zurückgibt.',
      mainRequirement: 'Rückgabe per return!',
      hint: 'return (a > b) ? a : b;',
      exampleStdin: '',
      template: `public class MaxAufgabe {\n    public static int max(int a, int b) { return 0; }\n    public static void main(String[] args) { System.out.println(max(7, -2)); }\n}`,
      solution: `public class MaxAufgabe {\n    public static int max(int a, int b) {\n        return (a > b) ? a : b;\n    }\n    public static void main(String[] args) { System.out.println(max(7, -2)); }\n}`,
      tests: [{ args: [7, -2], expected: 7, visible: true }, { args: [-10, -3], expected: -3, visible: true }],
      mainTests: [],
      tags: ['Methoden', 'if/else']
    });
    u5.tasks.push(mkGuide(
      'soop-u05-7',
      'Theorie-Check: Call-by-Value vs. Rückgabewert & Überladung [Ohne Code]',
      'Warum ändert eine Methode void verdopple(int x) { x = x * 2; } die Variable in main() nicht, und was bedeutet Methoden-Überladung (Overloading)?',
      'Erkläre Call-by-Value bei primitiven Typen und Overloading.',
      'Java übergibt immer Call-by-Value: Bei int wird der Wert kopiert — Änderungen wirken nur lokal. Overloading = gleicher Methodenname mit anderer Parameterliste.',
      'Bei Arrays/Objekten wird die Referenz als Wert kopiert — Änderungen am Inhalt sind außen sichtbar!',
      ['Methoden', 'Testat 2']
    ));
  }

  const u6 = byNum(6);
  if (u6) {
    u6.tasks.unshift({
      id: 'soop-u06-1', className: 'ArrayMittelwert', methodName: 'mittelwert', returnType: 'double',
      signature: 'public static double mittelwert(int[] a)',
      title: 'Aufgabe 1: Array-Summe & arithmetisches Mittel',
      description: 'Berechne das arithmetische Mittel aller Elemente im Array a (bei leerem Array 0.0 zurückgeben).',
      mainRequirement: '(double) summe / a.length für korrekte Nachkommastellen!',
      hint: 'if (a.length == 0) return 0.0;',
      exampleStdin: '',
      template: `public class ArrayMittelwert {\n    public static double mittelwert(int[] a) { return 0.0; }\n    public static void main(String[] args) { System.out.println(mittelwert(new int[]{2, 4, 5, 9})); }\n}`,
      solution: `public class ArrayMittelwert {\n    public static double mittelwert(int[] a) {\n        if (a.length == 0) return 0.0;\n        int sum = 0;\n        for (int i = 0; i < a.length; i++) sum += a[i];\n        return (double) sum / a.length;\n    }\n    public static void main(String[] args) { System.out.println(mittelwert(new int[]{2, 4, 5, 9})); }\n}`,
      tests: [{ args: [[2, 4, 5, 9]], expected: 5.0, visible: true }, { args: [[1, 2]], expected: 1.5, visible: true }],
      mainTests: [],
      tags: ['Arrays', 'Methoden', 'Schleifen']
    });
    u6.tasks.splice(2, 0, {
      id: 'soop-u06-3', className: 'ArrayUmdrehen', methodName: 'umkehren', returnType: 'int[]',
      signature: 'public static int[] umkehren(int[] a)',
      title: 'Aufgabe 3: Array in umgekehrter Reihenfolge kopieren',
      description: 'Gib ein neues Array zurück, das alle Elemente von a in umgekehrter Reihenfolge enthält, ohne a zu verändern.',
      mainRequirement: 'erg[i] = a[a.length - 1 - i];',
      hint: 'Neues Array int[] erg = new int[a.length] anlegen.',
      exampleStdin: '',
      template: `import java.util.Arrays;\npublic class ArrayUmdrehen {\n    public static int[] umkehren(int[] a) { return new int[0]; }\n    public static void main(String[] args) { System.out.println(Arrays.toString(umkehren(new int[]{1, 2, 3, 4}))); }\n}`,
      solution: `import java.util.Arrays;\npublic class ArrayUmdrehen {\n    public static int[] umkehren(int[] a) {\n        int[] erg = new int[a.length];\n        for (int i = 0; i < a.length; i++) erg[i] = a[a.length - 1 - i];\n        return erg;\n    }\n    public static void main(String[] args) { System.out.println(Arrays.toString(umkehren(new int[]{1, 2, 3, 4}))); }\n}`,
      tests: [{ args: [[1, 2, 3, 4]], expected: [4, 3, 2, 1], visible: true }],
      mainTests: [],
      tags: ['Arrays', 'Methoden']
    });
  }

  const u7 = byNum(7);
  if (u7) {
    u7.summary = 'Aufgaben 1–7: Notenspiegel, Min-Index, Duplikate filtern, Zahlen-Palindrom, String-Vergleich, 2D-Matrix & Endkapital.';
    u7.tasks.unshift(
      {
        id: 'soop-u07-1', className: 'Notenspiegel', methodName: 'notenVerteilung', returnType: 'int[]',
        signature: 'public static int[] notenVerteilung(int[] noten)',
        title: 'Aufgabe 1: Notenspiegel (Häufigkeiten 1..5 zählen)',
        description: 'Zähle für die Noten 1 bis 5, wie oft jede Note im Array vorkommt. Gib ein int[5] zurück.',
        mainRequirement: 'Gültige Noten 1..5 per erg[n - 1]++ hochzählen.',
        hint: 'if (n >= 1 && n <= 5) erg[n - 1]++;',
        exampleStdin: '',
        template: `import java.util.Arrays;\npublic class Notenspiegel {\n    public static int[] notenVerteilung(int[] noten) { return new int[5]; }\n    public static void main(String[] args) { System.out.println(Arrays.toString(notenVerteilung(new int[]{1, 2, 2, 4, 1, 5}))); }\n}`,
        solution: `import java.util.Arrays;\npublic class Notenspiegel {\n    public static int[] notenVerteilung(int[] noten) {\n        int[] erg = new int[5];\n        for (int i = 0; i < noten.length; i++) {\n            if (noten[i] >= 1 && noten[i] <= 5) erg[noten[i] - 1]++;\n        }\n        return erg;\n    }\n    public static void main(String[] args) { System.out.println(Arrays.toString(notenVerteilung(new int[]{1, 2, 2, 4, 1, 5}))); }\n}`,
        tests: [{ args: [[1, 2, 2, 4, 1, 5]], expected: [2, 2, 0, 1, 1], visible: true }],
        mainTests: [],
        tags: ['Arrays', 'Methoden']
      },
      {
        id: 'soop-u07-2', className: 'MinIndex', methodName: 'minIndex', returnType: 'int',
        signature: 'public static int minIndex(int[] a)',
        title: 'Aufgabe 2: Index des kleinsten Elements finden',
        description: 'Gib den Index des kleinsten Werts in a zurück (bei leerem Array -1).',
        mainRequirement: 'Starte mit minIdx = 0 und vergleiche ab i = 1.',
        hint: 'if (a[i] < a[minIdx]) minIdx = i;',
        exampleStdin: '',
        template: `public class MinIndex {\n    public static int minIndex(int[] a) { return -1; }\n    public static void main(String[] args) { System.out.println(minIndex(new int[]{9, 4, -2, 7})); }\n}`,
        solution: `public class MinIndex {\n    public static int minIndex(int[] a) {\n        if (a.length == 0) return -1;\n        int minIdx = 0;\n        for (int i = 1; i < a.length; i++) {\n            if (a[i] < a[minIdx]) minIdx = i;\n        }\n        return minIdx;\n    }\n    public static void main(String[] args) { System.out.println(minIndex(new int[]{9, 4, -2, 7})); }\n}`,
        tests: [{ args: [[9, 4, -2, 7]], expected: 2, visible: true }, { args: [[]], expected: -1, visible: true }],
        mainTests: [],
        tags: ['Arrays', 'Methoden']
      }
    );
    u7.tasks.push(
      mkGuide(
        'soop-u07-5',
        'Aufgabe 5: String-Vergleich == vs. .equals() & Immutability [Ohne Code]',
        'Erkläre, warum s1 == s2 bei Strings in Java häufig false ergibt, obwohl derselbe Text drinsteht, und warum Strings unveränderlich (immutable) sind.',
        'Erkläre Referenzvergleich (==) vs. Inhaltsvergleich (.equals).',
        '== vergleicht Speicheradressen (Referenzen), .equals() vergleicht den Zeicheninhalt. Strings sind immutable — Methoden liefern immer einen neuen String.',
        'Einer der Klassiker im Testat 2 & in der SOOP-Klausur!',
        ['Strings', 'Testat 2']
      ),
      {
        id: 'soop-u07-6', className: 'MatrixSumme', methodName: 'matrixSumme', returnType: 'int',
        signature: 'public static int matrixSumme(int[][] m)',
        title: 'Aufgabe 6: Gesamtsumme eines 2D-Arrays',
        description: 'Berechne die Summe aller Einträge einer 2D-Matrix m (funktioniert auch bei unterschiedlich langen Zeilen).',
        mainRequirement: 'Innere Schleife bis m[i].length laufen lassen!',
        hint: 'for (int i = 0; i < m.length; i++) for (int j = 0; j < m[i].length; j++) sum += m[i][j];',
        exampleStdin: '',
        template: `public class MatrixSumme {\n    public static int matrixSumme(int[][] m) { return 0; }\n    public static void main(String[] args) { System.out.println(matrixSumme(new int[][]{{1, 2}, {3, 4}})); }\n}`,
        solution: `public class MatrixSumme {\n    public static int matrixSumme(int[][] m) {\n        int sum = 0;\n        for (int i = 0; i < m.length; i++) {\n            for (int j = 0; j < m[i].length; j++) sum += m[i][j];\n        }\n        return sum;\n    }\n    public static void main(String[] args) { System.out.println(matrixSumme(new int[][]{{1, 2}, {3, 4}})); }\n}`,
        tests: [{ args: [[[1, 2], [3, 4]]], expected: 10, visible: true }],
        mainTests: [],
        tags: ['2D-Arrays', 'Arrays', 'Methoden']
      }
    );
  }

  const u8 = byNum(8);
  if (u8) {
    u8.tasks.splice(2, 0, {
      id: 'soop-u08-3', className: 'RekursiveFolge2', methodName: 'm2', returnType: 'double',
      signature: 'public static double m2(int i)',
      title: 'Aufgabe 3: Reihe 1/2 + 2/3 + ... + i/(i+1) rekursiv',
      description: 'Berechne m2(i) = 1/2 + 2/3 + ... + i/(i+1) rekursiv für i >= 1.',
      mainRequirement: 'Basisfall i == 1 -> return 0.5; sonst m2(i - 1) + (double) i / (i + 1).',
      hint: '(double) i / (i + 1) verhindert Ganzzahldivision!',
      exampleStdin: '',
      template: `public class RekursiveFolge2 {\n    public static double m2(int i) { return 0.0; }\n    public static void main(String[] args) { System.out.println(m2(3)); }\n}`,
      solution: `public class RekursiveFolge2 {\n    public static double m2(int i) {\n        if (i == 1) return 0.5;\n        return m2(i - 1) + (double) i / (i + 1);\n    }\n    public static void main(String[] args) { System.out.println(m2(3)); }\n}`,
      tests: [{ args: [1], expected: 0.5, visible: true }, { args: [2], expected: 1.1666666, visible: true }],
      mainTests: [],
      tags: ['Rekursion', 'Methoden']
    });
    u8.tasks.push(mkGuide(
      'soop-u08-7',
      'Anleitung: Rekursion per Call-Stack von Hand tracen [Ohne Code]',
      'Wie verfolgt man eine rekursive Funktion (z.B. quersumme(234) oder reverse("abc")) auf dem Papier Schritt für Schritt?',
      '1) Abstieg bis Basisfall notieren. 2) Basisfall-Wert einsetzen. 3) Von unten nach oben auflösen.',
      'reverse("abc") -> reverse("bc") + \'a\' -> (reverse("c") + \'b\') + \'a\' -> "cba". Fehlt der Basisfall -> StackOverflowError!',
      'Hilft enorm in Testat 3 und in der Klausur beim Ablesen fremder rekursiver Methoden.',
      ['Rekursion', 'Testat 3']
    ));
  }

  const u9 = byNum(9);
  if (u9) {
    u9.tasks.push(
      {
        id: 'soop-u09-3', className: 'Kugel', mode: 'harness',
        providedCode: `class Koerper { public double volumen() { return 0.0; } public double flaeche() { return 0.0; } }`,
        signature: 'class Kugel extends Koerper (radius, volumen, flaeche)',
        title: 'Aufgabe 3 & 4: Oberklasse Koerper & Unterklasse Kugel',
        description: 'Implementiere Kugel extends Koerper mit Attribut radius, Konstruktor Kugel(double radius), volumen() = 4.0/3.0 * PI * r^3 und flaeche() = 4.0 * PI * r^2.',
        mainRequirement: 'Achtung: 4.0 / 3.0 schreiben, NICHT 4 / 3!',
        hint: 'Math.PI * radius * radius * radius',
        exampleStdin: '',
        template: `public class Kugel extends Koerper {\n    private double radius;\n    public Kugel(double radius) { this.radius = radius; }\n    public double volumen() { return 0.0; }\n    public double flaeche() { return 0.0; }\n}`,
        solution: `public class Kugel extends Koerper {\n    private double radius;\n    public Kugel(double radius) { this.radius = radius; }\n    public double volumen() { return (4.0 / 3.0) * Math.PI * radius * radius * radius; }\n    public double flaeche() { return 4.0 * Math.PI * radius * radius; }\n}`,
        harnessTests: [
          { name: 'Kugel(r=1): V ≈ 4.1888, A ≈ 12.5664', fn: c => { const k = new c.Kugel(1); return Math.abs(k.volumen() - (4/3)*Math.PI) < 1e-3 && Math.abs(k.flaeche() - 4*Math.PI) < 1e-3; } }
        ],
        tags: ['OOP', 'Vererbung']
      },
      {
        id: 'soop-u09-5', className: 'Wuerfel', mode: 'harness',
        providedCode: `class Koerper { public double volumen() { return 0.0; } public double flaeche() { return 0.0; } }`,
        signature: 'class Wuerfel extends Koerper (kante, volumen, flaeche)',
        title: 'Aufgabe 5: Klasse Wuerfel extends Koerper',
        description: 'Implementiere Wuerfel extends Koerper mit Kantenlänge kante, volumen() = kante^3 und flaeche() = 6 * kante^2.',
        mainRequirement: 'Überschreibt volumen() und flaeche() aus Koerper.',
        hint: 'return kante * kante * kante;',
        exampleStdin: '',
        template: `public class Wuerfel extends Koerper {\n    private double kante;\n    public Wuerfel(double kante) { this.kante = kante; }\n    public double volumen() { return 0.0; }\n    public double flaeche() { return 0.0; }\n}`,
        solution: `public class Wuerfel extends Koerper {\n    private double kante;\n    public Wuerfel(double kante) { this.kante = kante; }\n    public double volumen() { return kante * kante * kante; }\n    public double flaeche() { return 6.0 * kante * kante; }\n}`,
        harnessTests: [
          { name: 'Wuerfel(3): V=27, A=54', fn: c => { const w = new c.Wuerfel(3); return w.volumen() === 27 && w.flaeche() === 54; } }
        ],
        tags: ['OOP', 'Vererbung']
      },
      mkGuide(
        'soop-u09-6',
        'Anleitung: UML-Klassendiagramm richtig lesen & zeichnen [Ohne Code]',
        'Wie liest man in SOOP-Übungen und Klausuren ein UML-Klassendiagramm (Sichtbarkeiten +, -, #, Unterstreichung für static, Vererbungspfeil)?',
        '3 Kästchen pro Klasse: Klassenname, Attribute (+ public, - private, # protected, unterstrichen = static), Methoden. Leerer Pfeil = extends.',
        '+ = public, - = private, # = protected, unterstrichen = static, leerer Dreieckspfeil = extends.',
        'In Klausuren (z.B. Bank/Konto/Guthabenkonto) musst du exakt diese Signaturen aus dem UML übertragen.',
        ['OOP', 'Vererbung', 'UML', 'Testat 4']
      )
    );
  }

  const u10 = byNum(10);
  if (u10) {
    u10.tasks.unshift(mkGuide(
      'soop-u10-1',
      'Aufgabe 1: static-Attribute, Konstanten (public static final) & DEMO-Modus [Ohne Code]',
      'Wann verwendet man in Java static-Attribute (z.B. Konto.nextNumber oder DEMO-Schalter) statt normaler Instanzattribute?',
      'Unterscheide Instanzvariablen von Klassenvariablen (static).',
      'Instanzattribut: gehört zu einem einzelnen Objekt. static-Attribut: gehört zur gesamten Klasse (einmal vorhanden).',
      'Sehr häufige Klausurfrage bei Klassen mit automatischer Nummerierung wie Konto!',
      ['OOP', 'Testat 4']
    ));
    u10.tasks.push(mkGuide(
      'soop-u10-4',
      'Aufgabe 4: Dynamische Bindung & Polymorphie in Szene/MultiKoerper [Ohne Code]',
      'Warum funktioniert for (Koerper k : komponenten) { sum += k.volumen(); }, obwohl in der Liste gemischt Kugeln und Würfel liegen?',
      'Erkläre statischen Typ (Koerper) vs. dynamischen Typ (Kugel/Wuerfel).',
      'Statischer Typ = Koerper (Compiler erlaubt k.volumen()). Dynamischer Typ = tatsächliches Objekt zur Laufzeit -> ruft die passende überschriebene Methode auf.',
      'Kernkonzept von OOP im 1. Semester!',
      ['OOP', 'Polymorphie', 'Vererbung', 'Testat 4']
    ));
  }

  const u11 = byNum(11);
  if (u11) {
    u11.tasks.push(mkGuide(
      'soop-u11-2',
      'Aufgabe 2: Komposition (hat-ein) vs. Vererbung (ist-ein) in der 3D-Engine [Ohne Code]',
      'Warum erbt die Klasse Kante NICHT von Punkt, sondern besitzt zwei Attribute Punkt anfang und Punkt ende?',
      'Wende den „ist-ein“ vs. „hat-ein“-Test an.',
      'Eine Kante „ist kein“ Punkt, sondern sie „hat“ zwei Punkte (Komposition). Eine Kugel hingegen „ist ein“ Körper (Vererbung).',
      'Wichtig für sauberes OOP-Design in Testat 4 und Klausur.',
      ['OOP', 'Vererbung', 'Testat 4']
    ));
  }

  SOOP_UEBUNGEN.forEach(sheet => {
    sheet.tasks.forEach(t => { if (!t.tags) t.tags = computeSoopTags(t); });
  });
})();
