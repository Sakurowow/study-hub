/* =========================================================================
   SUBJECTS/SOOP/MINIPROJEKTE.JS — OFFIZIELLE MINIPROJEKTE 1 BIS 4
   ========================================================================= */

const MINIPROJEKTE = [
  {
    id: 'mp1',
    number: 1,
    title: 'Miniprojekt 1: Grundlagen & Scanner',
    subtitle: 'JAVA-ASCII, Kugelvolumen, Tag→Datum, PLZ Landkreis Wesel',
    jackWarning: '<strong>JACK-Verhalten in MP1:</strong> JACK leitet Test-Eingaben direkt in <code>System.in</code>. Verwende <strong>genau einen</strong> <code>Scanner</code> und achte auf <code>4.0 / 3.0</code> (nicht <code>4 / 3</code>!) sowie korrekte Modulorechnung bei Folgejahren (Tag &gt; 365).',
    tasks: [
      {
        id: 'mp1-1', className: 'Aufgabe01', mode: 'main', returnType: 'void',
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 1: JAVA-ASCII-Muster',
        description: 'Gib das 4-zeilige JAVA-ASCII-Muster exakt in der Konsole aus:\n    J    A   V     V  A\n    J   A A   V   V  A A\nJ   J  AAAAA   V V  AAAAA\n J J  A     A   V  A     A',
        mainRequirement: 'Gib die 4 Zeilen über System.out.println(...) exakt aus.',
        hint: 'Vier System.out.println()-Aufrufe mit exakt passenden Leerzeichen.',
        exampleStdin: '',
        template: `public class Aufgabe01 {\n    public static void main(String[] args) {\n        // Dein Code hier\n    }\n}`,
        solution: `public class Aufgabe01 {\n    public static void main(String[] args) {\n        System.out.println("    J    A   V     V  A");\n        System.out.println("    J   A A   V   V  A A");\n        System.out.println("J   J  AAAAA   V V  AAAAA");\n        System.out.println(" J J  A     A   V  A     A");\n    }\n}`,
        tests: [],
        mainTests: [{ stdin: '', expected: '    J    A   V     V  A\n    J   A A   V   V  A A\nJ   J  AAAAA   V V  AAAAA\n J J  A     A   V  A     A' }]
      },
      {
        id: 'mp1-2', className: 'Aufgabe02', mode: 'main', returnType: 'double', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 2: Volumen einer Kugel',
        description: 'Lies den Radius r (double) per Scanner ein und berechne das Volumen mit (4.0 / 3.0) * 3.14159 * r * r * r. Gib das Ergebnis auf der Konsole aus.',
        mainRequirement: 'Nutze genau einen Scanner (nextDouble()). Bei r = 4.3 muss 333.0378615066666 ausgegeben werden.',
        hint: 'Achte auf 4.0 / 3.0! Bei 4 / 3 rechnet Java ganzzahlig (= 1) und JACK gibt 0 Punkte.',
        exampleStdin: '4.3',
        template: `import java.util.Scanner;\n\npublic class Aufgabe02 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        // Radius einlesen & Volumen ausgeben\n        scanakin.close();\n    }\n}`,
        solution: `import java.util.Scanner;\n\npublic class Aufgabe02 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        double r = scanakin.nextDouble();\n        double v = (4.0 / 3.0) * 3.14159 * r * r * r;\n        System.out.println("Die Kugel hat ein Volumen von " + v + "cm^3");\n        scanakin.close();\n    }\n}`,
        tests: [],
        mainTests: [{ stdin: '4.3', expected: '333.03786' }, { stdin: '1.0', expected: '4.18878' }]
      },
      {
        id: 'mp1-3', className: 'Aufgabe03', mode: 'main', returnType: 'String', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 3: Tag des Jahres → Datum (inkl. Folgejahre)',
        description: 'Lies eine positive Tagesnummer (int) ein und gib das Datum aus (Februar = 28 Tage, keine Schaltjahre). Auch Tage > 365 (Folgejahre) müssen funktionieren! Beispiel: 289 -> "Datum: 16. Oktober", 814 -> "Datum: 25. März".',
        mainRequirement: 'Rechne den Tag zuerst auf 1..365 herunter: int t = ((tag - 1) % 365) + 1;',
        hint: 'Ziehe nacheinander die Monatslängen (31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31) ab, bis t <= monatsTage[m].',
        exampleStdin: '814',
        template: `import java.util.Scanner;\n\npublic class Aufgabe03 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        int tag = scanakin.nextInt();\n        // Datum berechnen & ausgeben\n        scanakin.close();\n    }\n}`,
        solution: `import java.util.Scanner;\n\npublic class Aufgabe03 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        int tag = scanakin.nextInt();\n        int t = ((tag - 1) % 365) + 1;\n        int[] tage = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};\n        String[] monate = {"Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"};\n        int m = 0;\n        while (t > tage[m]) { t -= tage[m]; m++; }\n        System.out.println("Datum: " + t + ". " + monate[m]);\n        scanakin.close();\n    }\n}`,
        tests: [],
        mainTests: [
          { stdin: '289', expected: '16. Oktober' },
          { stdin: '814', expected: '25. März' },
          { stdin: '365', expected: '31. Dezember' },
          { stdin: '366', expected: '1. Januar' },
        ]
      },
      {
        id: 'mp1-4', className: 'Aufgabe04', mode: 'main', returnType: 'String', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 4: Postleitzahl Landkreis Wesel',
        description: 'Lies einen Ortsnamen (String) per Scanner ein und gib die PLZ aus:\nAlpen: 46519, Dinslaken: 46535, Hamminkeln: 46499, Kamp-Lintfort: 47475, Moers: 47441, Neukirchen-Vluyn: 47506, Rheinberg: 47495, Wesel: 46483, Voerde: 46562, Xanten: 46509.\nFür andere Orte gib "<Ort> ist kein Ort in der Tabelle." aus.',
        mainRequirement: 'Vergleiche Strings immer mit .equals(...) oder switch (ort).',
        hint: 'Nutze switch(ort) oder if/else-if mit ort.equals("Kamp-Lintfort").',
        exampleStdin: 'Kamp-Lintfort',
        template: `import java.util.Scanner;\n\npublic class Aufgabe04 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        String ort = scanakin.nextLine();\n        // PLZ ausgeben\n        scanakin.close();\n    }\n}`,
        solution: `import java.util.Scanner;\n\npublic class Aufgabe04 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        String ort = scanakin.nextLine();\n        String plz = "";\n        if (ort.equals("Alpen")) plz = "46519";\n        else if (ort.equals("Dinslaken")) plz = "46535";\n        else if (ort.equals("Hamminkeln")) plz = "46499";\n        else if (ort.equals("Kamp-Lintfort")) plz = "47475";\n        else if (ort.equals("Moers")) plz = "47441";\n        else if (ort.equals("Neukirchen-Vluyn")) plz = "47506";\n        else if (ort.equals("Rheinberg")) plz = "47495";\n        else if (ort.equals("Wesel")) plz = "46483";\n        else if (ort.equals("Voerde")) plz = "46562";\n        else if (ort.equals("Xanten")) plz = "46509";\n        if (!plz.equals("")) System.out.println("Die Postleitzahl von " + ort + " lautet: " + plz);\n        else System.out.println(ort + " ist kein Ort in der Tabelle.");\n        scanakin.close();\n    }\n}`,
        tests: [],
        mainTests: [
          { stdin: 'Kamp-Lintfort', expected: '47475' },
          { stdin: 'Moers', expected: '47441' },
          { stdin: 'Buxtehude', expected: 'Buxtehude ist kein Ort in der Tabelle.' },
        ]
      }
    ]
  },
  {
    id: 'mp2',
    number: 2,
    title: 'Miniprojekt 2: Schleifen & Methoden',
    subtitle: 'Dynamische Zahlenpyramide, Ziffernsumme, Mensa, Millisekunden',
    jackWarning: '<strong>JACK-Verhalten in MP2:</strong> Aufgabe 1 wird über <code>System.in</code> getestet (inkl. Höhe 5 und Höhe 14 für den Wechsel von 2- auf 3-stellige Zahlen!). Aufgaben 2–4 ruft JACK direkt über ihre exakten Methodennamen auf.',
    tasks: [
      {
        id: 'mp2-1', className: 'Aufgabe01', mode: 'main', returnType: 'void', singleScanner: true,
        signature: 'public static void main(String[] args)',
        title: 'Aufgabe 1: Dynamische Zahlenpyramide (≤ 99 & ≥ 100)',
        description: 'Lies die Höhe a per Scanner ein und gib die fortlaufende Zahlenpyramide dynamisch aus (<=99: ++n* / +n* mit Einrückung (a-i)*2; >=100: +++n** / ++n** / ++n* mit Einrückung (a-i)*3).',
        mainRequirement: 'Lies a über Scanner.nextInt() ein und gib die Pyramide aus.',
        hint: 'Berechne zuerst p = a * (a + 1) / 2, um zu wissen ob p <= 99 oder p >= 100.',
        exampleStdin: '5',
        template: `import java.util.Scanner;\n\npublic class Aufgabe01 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        int a = scanakin.nextInt();\n        // Dein Code hier\n        scanakin.close();\n    }\n}`,
        solution: `import java.util.Scanner;\n\npublic class Aufgabe01 {\n    public static void main(String[] args) {\n        Scanner scanakin = new Scanner(System.in);\n        int a = scanakin.nextInt();\n        int p = a * (a + 1) / 2;\n        int n = 0;\n        if (p <= 99) {\n            for (int i = 1; i <= a; i++) {\n                for (int y = 0; y < (a - i) * 2; y++) System.out.print(" ");\n                for (int j = 0; j < i; j++) {\n                    n++;\n                    System.out.print(n <= 9 ? "++" + n + "*" : "+" + n + "*");\n                }\n                System.out.println();\n            }\n        } else {\n            for (int i = 1; i <= a; i++) {\n                for (int y = 0; y < (a - i) * 3; y++) System.out.print(" ");\n                for (int j = 0; j < i; j++) {\n                    n++;\n                    if (n <= 9) System.out.print("+++" + n + "**");\n                    else if (n <= 99) System.out.print("++" + n + "**");\n                    else System.out.print("++" + n + "*");\n                }\n                System.out.println();\n            }\n        }\n        scanakin.close();\n    }\n}`,
        tests: [],
        mainTests: [{ stdin: '5', expected: COMPLEX_PYRAMIDS[0].generate(5) }, { stdin: '14', expected: COMPLEX_PYRAMIDS[0].generate(14) }]
      },
      {
        id: 'mp2-2', className: 'Aufgabe02', methodName: 'summe', returnType: 'int',
        signature: 'public static int summe(int n)',
        title: 'Aufgabe 2: Summe aller mittleren Ziffern',
        description: 'Berechne die Summe aller Ziffern einer Zahl n ohne die erste und ohne die letzte Ziffer (72451 -> 11, 13 -> 0, 3689 -> 14).',
        mainRequirement: 'Lies n ein oder teste in main(), JACK prüft primär summe(int n).',
        hint: 'String s = "" + n; Schleife i = 1 bis i < s.length() - 1.',
        exampleStdin: '72451',
        template: `public class Aufgabe02 {\n    public static int summe(int n) {\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(summe(72451));\n    }\n}`,
        solution: `public class Aufgabe02 {\n    public static int summe(int n) {\n        String s = "" + n;\n        int erg = 0;\n        for (int i = 1; i < s.length() - 1; i++) erg += s.charAt(i) - '0';\n        return erg;\n    }\n    public static void main(String[] args) {\n        System.out.println(summe(72451));\n    }\n}`,
        tests: [
          { args: [72451], expected: 11, visible: true },
          { args: [13], expected: 0, visible: true },
          { args: [3689], expected: 14, visible: true },
          { args: [5], expected: 0, visible: false },
        ],
        mainTests: []
      },
      {
        id: 'mp2-3', className: 'Aufgabe03', mode: 'harness',
        signature: 'isValidTransaction(double, double) · recommendation(String) · price(String)',
        title: 'Aufgabe 3: Mensa-Methoden (3 Methoden)',
        description: 'Implementiere in Aufgabe03:\na) boolean isValidTransaction(double credit, double transaction)\nb) String recommendation(String type) -> Vegetarisch: Salatbar, Low Carb: Menü 2, Kleiner Hunger: Menü 1, Hunger: Grill\nc) double price(String menu) -> Salatbar: 2.5, Menü 1: 1.0, Menü 2: 1.2, Grill: 3.8',
        mainRequirement: 'Alle 3 statischen Methoden müssen in der Klasse Aufgabe03 exakt so heißen.',
        hint: 'Strings mit .equals(...) vergleichen! Bei unbekannter Eingabe "" bzw. 0.0 zurückgeben.',
        exampleStdin: '',
        template: `public class Aufgabe03 {\n    public static boolean isValidTransaction(double credit, double transaction) { return false; }\n    public static String recommendation(String type) { return ""; }\n    public static double price(String menu) { return 0.0; }\n    public static void main(String[] args) {\n        System.out.println(isValidTransaction(5.0, 2.5));\n        System.out.println(recommendation("Vegetarisch"));\n        System.out.println(price("Grill"));\n    }\n}`,
        solution: `public class Aufgabe03 {\n    public static boolean isValidTransaction(double credit, double transaction) { return credit >= transaction; }\n    public static String recommendation(String type) {\n        if (type.equals("Vegetarisch")) return "Salatbar";\n        if (type.equals("Low Carb")) return "Menü 2";\n        if (type.equals("Kleiner Hunger")) return "Menü 1";\n        if (type.equals("Hunger")) return "Grill";\n        return "";\n    }\n    public static double price(String menu) {\n        if (menu.equals("Salatbar")) return 2.5;\n        if (menu.equals("Menü 1")) return 1.0;\n        if (menu.equals("Menü 2")) return 1.2;\n        if (menu.equals("Grill")) return 3.8;\n        return 0.0;\n    }\n    public static void main(String[] args) {\n        System.out.println(isValidTransaction(5.0, 2.5));\n        System.out.println(recommendation("Vegetarisch"));\n        System.out.println(price("Grill"));\n    }\n}`,
        harnessTests: [
          { name: 'isValidTransaction(5.0, 2.5) == true', fn: (c) => c.Aufgabe03.isValidTransaction(5.0, 2.5) === true },
          { name: 'isValidTransaction(2.5, 2.5) == true (Randfall)', fn: (c) => c.Aufgabe03.isValidTransaction(2.5, 2.5) === true },
          { name: 'isValidTransaction(1.0, 3.8) == false', fn: (c) => c.Aufgabe03.isValidTransaction(1.0, 3.8) === false },
          { name: 'recommendation("Vegetarisch") == "Salatbar"', fn: (c) => c.Aufgabe03.recommendation('Vegetarisch') === 'Salatbar' },
          { name: 'recommendation("Low Carb") == "Menü 2"', fn: (c) => c.Aufgabe03.recommendation('Low Carb') === 'Menü 2' },
          { name: 'price("Grill") == 3.8 & price("Salatbar") == 2.5', fn: (c) => c.Aufgabe03.price('Grill') === 3.8 && c.Aufgabe03.price('Salatbar') === 2.5 },
        ]
      },
      {
        id: 'mp2-4', className: 'Aufgabe04', methodName: 'convertMillisec', returnType: 'String',
        signature: 'public static String convertMillisec(long ms)',
        title: 'Aufgabe 4: Millisekunden → HH:MM:SS',
        description: 'Wandle Millisekunden in das Format stunden:minuten:sekunden mit führenden Nullen um (5500 -> "00:00:05", 100000 -> "00:01:40", 123456789 -> "34:17:36").',
        mainRequirement: 'Wichtig: Stunden können > 24 sein (nicht % 24 rechnen!).',
        hint: 'sek = ms / 1000; h = sek / 3600; m = (sek % 3600) / 60; s = sek % 60; und < 10 mit "0" auffüllen.',
        exampleStdin: '',
        template: `public class Aufgabe04 {\n    public static String convertMillisec(long ms) { return ""; }\n    public static void main(String[] args) {\n        System.out.println(convertMillisec(5500));\n        System.out.println(convertMillisec(123456789));\n    }\n}`,
        solution: `public class Aufgabe04 {\n    public static String convertMillisec(long ms) {\n        long gesamt = ms / 1000;\n        long h = gesamt / 3600;\n        long m = (gesamt % 3600) / 60;\n        long s = gesamt % 60;\n        return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;\n    }\n    public static void main(String[] args) {\n        System.out.println(convertMillisec(5500));\n        System.out.println(convertMillisec(123456789));\n    }\n}`,
        tests: [
          { args: [5500], expected: '00:00:05', visible: true },
          { args: [100000], expected: '00:01:40', visible: true },
          { args: [123456789], expected: '34:17:36', visible: true },
          { args: [0], expected: '00:00:00', visible: false },
        ],
        mainTests: []
      }
    ]
  },
  {
    id: 'mp3',
    number: 3,
    title: 'Miniprojekt 3: 1D- & 2D-Arrays',
    subtitle: 'Diagonalensumme, Wortanzahl, Chiffrieren, Vier Gewinnt',
    jackWarning: '<strong>JACK-Verhalten in MP3:</strong> Bei <code>summeDiagonale</code> zählt das mittlere Feld einer ungeraden Matrix (z.B. 3×3) <strong>doppelt</strong> (30.0 bei 1..9!). Bei <code>wieOftWort</code> Groß-/Kleinschreibung ignorieren, bei <code>chiffrieren</code> beachten!',
    tasks: [
      {
        id: 'mp3-1', className: 'Aufgabe01', methodName: 'summeDiagonale', returnType: 'double',
        signature: 'public static double summeDiagonale(double[][] a)',
        title: 'Aufgabe 1: Summe beider Diagonalen',
        description: 'Berechne die Summe beider Diagonalen eines quadratischen double[][]-Arrays (bei {{1,2,3},{4,5,6},{7,8,9}} ergibt Hauptdiagonale 1+5+9=15 + Nebendiagonale 3+5+7=15 => 30.0).',
        mainRequirement: 'Achte auf die Indizes a[i][i] und a[i][a.length - 1 - i].',
        hint: 'Eine einzige Schleife von i = 0 bis a.length - 1: summe += a[i][i] + a[i][a.length - 1 - i];.',
        exampleStdin: '',
        template: `public class Aufgabe01 {\n    public static double summeDiagonale(double[][] a) { return 0.0; }\n    public static void main(String[] args) {\n        double[][] m = {{1.0,2.0,3.0},{4.0,5.0,6.0},{7.0,8.0,9.0}};\n        System.out.println(summeDiagonale(m));\n    }\n}`,
        solution: `public class Aufgabe01 {\n    public static double summeDiagonale(double[][] a) {\n        double summe = 0.0;\n        for (int i = 0; i < a.length; i++) summe += a[i][i] + a[i][a.length - 1 - i];\n        return summe;\n    }\n    public static void main(String[] args) {\n        double[][] m = {{1.0,2.0,3.0},{4.0,5.0,6.0},{7.0,8.0,9.0}};\n        System.out.println(summeDiagonale(m));\n    }\n}`,
        tests: [
          { args: [[[1,2,3],[4,5,6],[7,8,9]]], expected: 30.0, visible: true },
          { args: [[[1.13,2.26,3.83,4.94],[5.5,24.64,34.3,6.66],[12.21,24.84,34.37,52.25],[165.21,287.2,3.73,44.49]]], expected: 343.35, visible: true },
          { args: [[[5.0]]], expected: 10.0, visible: false },
        ],
        mainTests: []
      },
      {
        id: 'mp3-2', className: 'Aufgabe02', methodName: 'wieOftWort', returnType: 'int',
        signature: 'public static int wieOftWort(String s, String[] a)',
        title: 'Aufgabe 2: Häufigkeit eines Wortes im String[]',
        description: 'Gib zurück, wie oft der String s (ohne Berücksichtigung von Groß-/Kleinschreibung) im String-Array a vorkommt.',
        mainRequirement: 'Nutze equalsIgnoreCase() statt ==.',
        hint: 'Schleife über a und if (a[i].equalsIgnoreCase(s)) count++;.',
        exampleStdin: '',
        template: `public class Aufgabe02 {\n    public static int wieOftWort(String s, String[] a) { return 0; }\n    public static void main(String[] args) {\n        String[] a = {"Mensa", "mensa", "Informatik", "Keks"};\n        System.out.println(wieOftWort("Mensa", a));\n    }\n}`,
        solution: `public class Aufgabe02 {\n    public static int wieOftWort(String s, String[] a) {\n        int c = 0;\n        for (int i = 0; i < a.length; i++) if (a[i].equalsIgnoreCase(s)) c++;\n        return c;\n    }\n    public static void main(String[] args) {\n        String[] a = {"Mensa", "mensa", "Informatik", "Keks"};\n        System.out.println(wieOftWort("Mensa", a));\n    }\n}`,
        tests: [
          { args: ['Mensa', ['Mensa', 'mensa', 'Informatik', 'Keks', 'Informatik', 'Info']], expected: 2, visible: true },
          { args: ['keks', ['Mensa', 'mensa', 'Informatik', 'Keks', 'Informatik', 'Info']], expected: 1, visible: true },
          { args: ['Holz', ['Mensa', 'mensa']], expected: 0, visible: false },
        ],
        mainTests: []
      },
      {
        id: 'mp3-3', className: 'Aufgabe03', methodName: 'chiffrieren', returnType: 'String',
        signature: 'public static String chiffrieren(String m, char[][] k)',
        title: 'Aufgabe 3: Substitutions-Chiffre (char[][])',
        description: 'Ersetze jedes Zeichen c aus m mithilfe des 2D-Schlüssels k (k[0] = Eingabealphabet, k[1] = Ausgabealphabet). Groß-/Kleinschreibung wird beachtet.',
        mainRequirement: 'Zeichen, die nicht in k[0] stehen, bleiben unverändert.',
        hint: 'Vergleiche Character.toLowerCase(c) mit k[0][j]. Wenn gefunden: nimm k[1][j] und wandle es mit Character.toUpperCase um, falls Character.isUpperCase(c) war.',
        exampleStdin: '',
        template: `public class Aufgabe03 {\n    public static String chiffrieren(String m, char[][] k) { return ""; }\n    public static void main(String[] args) {\n        char[][] k = {{'a','e','h','l','o','t','w'},{'g','p','h','r','a','s','e'}};\n        System.out.println(chiffrieren("Hallo Welt!", k));\n    }\n}`,
        solution: `public class Aufgabe03 {\n    public static String chiffrieren(String m, char[][] k) {\n        String res = "";\n        for (int i = 0; i < m.length(); i++) {\n            char c = m.charAt(i);\n            char low = Character.toLowerCase(c);\n            char out = c;\n            for (int j = 0; j < k[0].length; j++) {\n                if (k[0][j] == low) {\n                    out = Character.isUpperCase(c) ? Character.toUpperCase(k[1][j]) : k[1][j];\n                    break;\n                }\n            }\n            res += out;\n        }\n        return res;\n    }\n    public static void main(String[] args) {\n        char[][] k = {{'a','e','h','l','o','t','w'},{'g','p','h','r','a','s','e'}};\n        System.out.println(chiffrieren("Hallo Welt!", k));\n    }\n}`,
        tests: [
          { args: ['Hallo Welt!', [['a','e','h','l','o','t','w'],['g','p','h','r','a','s','e']]], expected: 'Hgrra Eprs!', visible: true },
          { args: ['Ab!', [['a','b'],['x','y']]], expected: 'Xy!', visible: false },
        ],
        mainTests: []
      },
      {
        id: 'mp3-4', className: 'Aufgabe04', mode: 'harness',
        signature: 'erzeugeSpielfeld() · pruefeSieger(String[][])',
        title: 'Aufgabe 4: Vier Gewinnt (Spielfeld & Siegerprüfung)',
        description: 'Implementiere erzeugeSpielfeld() (6 Zeilen × 7 Spalten, gefüllt mit " ") sowie pruefeSieger(String[][] feld), die "Rot" zurückgibt wenn 4 "R" horizontal, vertikal oder diagonal in einer Reihe liegen, "Blau" bei 4 "B", und sonst "".',
        mainRequirement: 'Achte bei Diagonalen auf beide Richtungen und Array-Grenzen!',
        hint: 'Prüfe für jede nicht-leere Zelle (r, c) die 4 Richtungen: (0,1), (1,0), (1,1), (1,-1).',
        exampleStdin: '',
        template: `public class Aufgabe04 {\n    public static String[][] erzeugeSpielfeld() {\n        String[][] f = new String[6][7];\n        return f;\n    }\n    public static String pruefeSieger(String[][] f) { return ""; }\n    public static void main(String[] args) {\n        String[][] f = erzeugeSpielfeld();\n        f[5][0] = "R"; f[5][1] = "R"; f[5][2] = "R"; f[5][3] = "R";\n        System.out.println(pruefeSieger(f));\n    }\n}`,
        solution: `public class Aufgabe04 {\n    public static String[][] erzeugeSpielfeld() {\n        String[][] f = new String[6][7];\n        for (int r = 0; r < 6; r++) for (int c = 0; c < 7; c++) f[r][c] = " ";\n        return f;\n    }\n    public static String pruefeSieger(String[][] f) {\n        int[][] dirs = {{0,1},{1,0},{1,1},{1,-1}};\n        for (int r = 0; r < f.length; r++) {\n            for (int c = 0; c < f[r].length; c++) {\n                String s = f[r][c];\n                if (!s.equals("R") && !s.equals("B")) continue;\n                for (int d = 0; d < dirs.length; d++) {\n                    int dr = dirs[d][0], dc = dirs[d][1];\n                    boolean win = true;\n                    for (int k = 1; k < 4; k++) {\n                        int nr = r + k * dr, nc = c + k * dc;\n                        if (nr < 0 || nr >= f.length || nc < 0 || nc >= f[0].length || !f[nr][nc].equals(s)) { win = false; break; }\n                    }\n                    if (win) return s.equals("R") ? "Rot" : "Blau";\n                }\n            }\n        }\n        return "";\n    }\n    public static void main(String[] args) {\n        String[][] f = erzeugeSpielfeld();\n        f[5][0] = "R"; f[5][1] = "R"; f[5][2] = "R"; f[5][3] = "R";\n        System.out.println(pruefeSieger(f));\n    }\n}`,
        harnessTests: [
          { name: 'erzeugeSpielfeld() hat 6x7 mit " "', fn: (c) => { const f = c.Aufgabe04.erzeugeSpielfeld(); return f.length === 6 && f[0].length === 7 && f[3][4] === ' '; } },
          { name: 'Horizontaler Sieg Rot', fn: (c) => { const f = c.Aufgabe04.erzeugeSpielfeld(); f[5][1]='R'; f[5][2]='R'; f[5][3]='R'; f[5][4]='R'; return c.Aufgabe04.pruefeSieger(f) === 'Rot'; } },
          { name: 'Vertikaler Sieg Blau', fn: (c) => { const f = c.Aufgabe04.erzeugeSpielfeld(); f[2][0]='B'; f[3][0]='B'; f[4][0]='B'; f[5][0]='B'; return c.Aufgabe04.pruefeSieger(f) === 'Blau'; } },
          { name: 'Diagonaler Sieg Rot', fn: (c) => { const f = c.Aufgabe04.erzeugeSpielfeld(); f[2][1]='R'; f[3][2]='R'; f[4][3]='R'; f[5][4]='R'; return c.Aufgabe04.pruefeSieger(f) === 'Rot'; } },
          { name: 'Kein Sieger -> ""', fn: (c) => { const f = c.Aufgabe04.erzeugeSpielfeld(); f[5][0]='R'; f[5][1]='B'; return c.Aufgabe04.pruefeSieger(f) === ''; } },
        ]
      }
    ]
  },
  {
    id: 'mp4',
    number: 4,
    title: 'Miniprojekt 4: Mensa-OOP',
    subtitle: 'Artikel, Getraenk, Menu, Rechnung (Array!), Kasse',
    jackWarning: '<strong>JACK-Verhalten in MP4:</strong> 1) Alle Preise sind <strong>Bruttopreise</strong> (MwSt = <code>preis - preis / (1 + satz)</code>, auf 2 Nachkommastellen runden). 2) In <code>Rechnung</code> und <code>Kasse</code> sind <strong>keine ArrayLists erlaubt</strong> – JACK prüft statisch auf echte Arrays! Unser Simulator prüft das ebenfalls.',
    tasks: [
      {
        id: 'mp4-1', className: 'Artikel', mode: 'harness',
        signature: 'class Artikel · class Getraenk extends Artikel · class Menu extends Artikel',
        title: 'Aufgabe 1: Artikel, Getraenk & Menu (Vererbung)',
        description: 'Implementiere die Klassenhierarchie in einer Datei:\n• Artikel(String name, double preis, double mwstsatz) + parameterlos, Getter/Setter, berechneMwst() (Brutto-MwSt auf 2 Nachkommastellen gerundet), toString()\n• Getraenk extends Artikel (+ double pfand)\n• Menu extends Artikel (+ boolean vegetarisch, int kalorien, Getraenk getraenk, String beschreibung) + getEmpfehlung(): >750 "rot", 501..749 "gelb", <=500 "gruen".',
        mainRequirement: 'Du kannst alle 3 Klassen direkt untereinander im Editor schreiben (ohne public vor Getraenk/Menu).',
        hint: 'mwst = Math.round((preis - preis / (1.0 + mwstsatz)) * 100.0) / 100.0 (falls mwstsatz z.B. 0.19 ist).',
        exampleStdin: '',
        template: `public class Artikel {\n    protected String name;\n    protected double preis;\n    protected double mwstsatz;\n\n    public Artikel() {}\n    public Artikel(String name, double preis, double mwstsatz) {\n        this.name = name; this.preis = preis; this.mwstsatz = mwstsatz;\n    }\n    public String getName() { return name; }\n    public double getPreis() { return preis; }\n    public double getMwstsatz() { return mwstsatz; }\n    public double berechneMwst() { return 0.0; }\n    public String toString() { return ""; }\n}\n\nclass Getraenk extends Artikel {\n    private double pfand;\n    public Getraenk() { super(); }\n    public Getraenk(String name, double preis, double mwstsatz, double pfand) {\n        super(name, preis, mwstsatz);\n        this.pfand = pfand;\n    }\n    public double getPfand() { return pfand; }\n}\n\nclass Menu extends Artikel {\n    private boolean vegetarisch;\n    private int kalorien;\n    private Getraenk getraenk;\n    private String beschreibung;\n    public Menu(String name, double preis, double mwstsatz, boolean vegetarisch, int kalorien, Getraenk getraenk, String beschreibung) {\n        super(name, preis, mwstsatz);\n        this.vegetarisch = vegetarisch; this.kalorien = kalorien; this.getraenk = getraenk; this.beschreibung = beschreibung;\n    }\n    public String getEmpfehlung() { return ""; }\n}`,
        solution: `public class Artikel {\n    protected String name;\n    protected double preis;\n    protected double mwstsatz;\n\n    public Artikel() {}\n    public Artikel(String name, double preis, double mwstsatz) {\n        this.name = name; this.preis = preis; this.mwstsatz = mwstsatz;\n    }\n    public String getName() { return this.name; }\n    public void setName(String name) { this.name = name; }\n    public double getPreis() { return this.preis; }\n    public void setPreis(double preis) { this.preis = preis; }\n    public double getMwstsatz() { return this.mwstsatz; }\n    public void setMwstsatz(double mwstsatz) { this.mwstsatz = mwstsatz; }\n    public double berechneMwst() {\n        double satz = (this.mwstsatz > 1.0) ? (this.mwstsatz / 100.0) : this.mwstsatz;\n        double mwst = this.preis - (this.preis / (1.0 + satz));\n        return Math.round(mwst * 100.0) / 100.0;\n    }\n    public String toString() {\n        return this.name + " " + this.preis + " Euro (inkl. " + this.berechneMwst() + " Euro Mwst.)";\n    }\n}\n\nclass Getraenk extends Artikel {\n    private double pfand;\n    public Getraenk() { super(); }\n    public Getraenk(String name, double preis, double mwstsatz, double pfand) {\n        super(name, preis, mwstsatz);\n        this.pfand = pfand;\n    }\n    public double getPfand() { return this.pfand; }\n    public void setPfand(double pfand) { this.pfand = pfand; }\n    public String toString() {\n        return this.name + " " + this.preis + " Euro (inkl. " + this.pfand + " Pfand) (inkl. " + this.berechneMwst() + " Euro Mwst.)";\n    }\n}\n\nclass Menu extends Artikel {\n    private boolean vegetarisch;\n    private int kalorien;\n    private Getraenk getraenk;\n    private String beschreibung;\n    public Menu() { super(); }\n    public Menu(String name, double preis, double mwstsatz, boolean vegetarisch, int kalorien, Getraenk getraenk, String beschreibung) {\n        super(name, preis, mwstsatz);\n        this.vegetarisch = vegetarisch; this.kalorien = kalorien;\n        this.getraenk = getraenk; this.beschreibung = beschreibung;\n    }\n    public String getEmpfehlung() {\n        if (this.kalorien > 750) return "rot";\n        if (this.kalorien > 500) return "gelb";\n        return "gruen";\n    }\n    public String toString() {\n        return this.name + " " + this.beschreibung + (this.vegetarisch ? " (vegetarisch)" : "") + " (" + this.preis + " Euro)";\n    }\n}`,
        harnessTests: [
          { name: 'Artikel.berechneMwst() für 2.38€ @ 19% == 0.38', fn: (c) => Math.abs(new c.Artikel('Cola', 2.38, 0.19).berechneMwst() - 0.38) < 0.001 },
          { name: 'Getraenk erbt von Artikel & liefert Pfand', fn: (c) => { const g = new c.Getraenk('Wasser', 1.19, 0.19, 0.25); return (g instanceof c.Artikel) && g.getPfand() === 0.25 && g.toString().includes('Pfand'); } },
          { name: 'Menu.getEmpfehlung(): 450->gruen, 600->gelb, 800->rot', fn: (c) => {
            const m1 = new c.Menu('Salat', 3.5, 0.07, true, 450, null, 'Frisch');
            const m2 = new c.Menu('Pasta', 4.5, 0.07, true, 600, null, 'Tomate');
            const m3 = new c.Menu('Burger', 6.5, 0.07, false, 800, null, 'XXL');
            return m1.getEmpfehlung() === 'gruen' && m2.getEmpfehlung() === 'gelb' && m3.getEmpfehlung() === 'rot';
          } },
          { name: 'Menu.toString() enthält (vegetarisch) nur wenn true', fn: (c) => {
            const v = new c.Menu('Salat', 3.5, 0.07, true, 400, null, 'Bunt').toString();
            const f = new c.Menu('Schnitzel', 5.0, 0.07, false, 800, null, 'Pommes').toString();
            return v.includes('(vegetarisch)') && !f.includes('(vegetarisch)');
          } },
        ]
      },
      {
        id: 'mp4-2', className: 'Rechnung', mode: 'harness', forbidArrayList: true,
        providedCode: `class Artikel { protected String name; protected double preis; public Artikel(String n, double p) { this.name = n; this.preis = p; } public double getPreis() { return this.preis; } }`,
        signature: 'class Rechnung (Artikel[] artikel, neuerArtikel(Artikel), getBetrag())',
        title: 'Aufgabe 2: Rechnung (mit echtem Array – kein ArrayList!)',
        description: 'Implementiere die Klasse Rechnung mit privatem Attribut Artikel[] artikel, parameterlosem Konstruktor, Getter/Setter, void neuerArtikel(Artikel a) (vergrößert das Array um 1!) und double getBetrag(). (Die Klasse Artikel mit getPreis() ist bereits vorhanden.)',
        mainRequirement: 'JACK-Regel: Keine ArrayList verwenden! Echte Arrays mit neuer Länge anlegen und umkopieren.',
        hint: 'Initialisiere this.artikel = new Artikel[0]; im Konstruktor. Bei neuerArtikel: neues Array der Länge +1 erstellen, kopieren, neues Element ans Ende.',
        exampleStdin: '',
        template: `public class Rechnung {\n    private Artikel[] artikel;\n\n    public Rechnung() { this.artikel = new Artikel[0]; }\n    public Artikel[] getArtikel() { return this.artikel; }\n    public void setArtikel(Artikel[] artikel) { this.artikel = artikel; }\n    public void neuerArtikel(Artikel a) {}\n    public double getBetrag() { return 0.0; }\n}`,
        solution: `public class Rechnung {\n    private Artikel[] artikel;\n\n    public Rechnung() { this.artikel = new Artikel[0]; }\n    public Artikel[] getArtikel() { return this.artikel; }\n    public void setArtikel(Artikel[] artikel) { this.artikel = artikel; }\n    public void neuerArtikel(Artikel a) {\n        Artikel[] neu = new Artikel[this.artikel.length + 1];\n        for (int i = 0; i < this.artikel.length; i++) neu[i] = this.artikel[i];\n        neu[this.artikel.length] = a;\n        this.artikel = neu;\n    }\n    public double getBetrag() {\n        double summe = 0.0;\n        for (int i = 0; i < this.artikel.length; i++) summe += this.artikel[i].getPreis();\n        return summe;\n    }\n}`,
        harnessTests: [
          { name: 'Leere Rechnung hat Betrag 0.0', fn: (c) => new c.Rechnung().getBetrag() === 0.0 },
          { name: 'neuerArtikel fügt Artikel hinzu & getBetrag() summiert', fn: (c) => {
            const r = new c.Rechnung();
            r.neuerArtikel(new c.Artikel('Cola', 2.5));
            r.neuerArtikel(new c.Artikel('Menu', 4.2));
            return r.getArtikel().length === 2 && Math.abs(r.getBetrag() - 6.7) < 0.001;
          } },
        ]
      },
      {
        id: 'mp4-3', className: 'Kasse', mode: 'harness', forbidArrayList: true,
        providedCode: `class Artikel { protected String name; protected double preis; public Artikel(String n, double p) { this.name = n; this.preis = p; } public double getPreis() { return this.preis; } }\nclass Rechnung { private Artikel[] artikel = new Artikel[0]; public void neuerArtikel(Artikel a) { Artikel[] n = new Artikel[artikel.length + 1]; for (int i = 0; i < artikel.length; i++) n[i] = artikel[i]; n[artikel.length] = a; artikel = n; } public double getBetrag() { double s = 0; for (int i = 0; i < artikel.length; i++) s += artikel[i].getPreis(); return s; } }`,
        signature: 'class Kasse (neueRechnung, neuerArtikel, kassieren, bezahlen, getUmsatz)',
        title: 'Aufgabe 3: Kasse (Rechnungen, Wechselgeld & Umsatz)',
        description: 'Implementiere die Klasse Kasse mit Rechnung[] rechnungen, double barBestand, Konstruktoren Kasse() und Kasse(double startBestand), neueRechnung(), neuerArtikel(Artikel a), kassieren(), bezahlen(double gegeben) (gibt Wechselgeld zurück & erhöht barBestand um Rechnungsbetrag) und getUmsatz().',
        mainRequirement: 'Echte Arrays nutzen (kein ArrayList). Die aktuelle Rechnung ist jeweils rechnungen[rechnungen.length - 1].',
        hint: 'bezahlen(gegeben): double betrag = kassieren(); this.barBestand += betrag; return gegeben - betrag;',
        exampleStdin: '',
        template: `public class Kasse {\n    private Rechnung[] rechnungen;\n    private double barBestand;\n\n    public Kasse() { this.rechnungen = new Rechnung[0]; this.barBestand = 0.0; }\n    public Kasse(double barBestand) { this.rechnungen = new Rechnung[0]; this.barBestand = barBestand; }\n    public double getBarBestand() { return this.barBestand; }\n    public void neueRechnung() {}\n    public void neuerArtikel(Artikel a) {}\n    public double kassieren() { return 0.0; }\n    public double bezahlen(double gegeben) { return 0.0; }\n    public double getUmsatz() { return 0.0; }\n}`,
        solution: `public class Kasse {\n    private Rechnung[] rechnungen;\n    private double barBestand;\n\n    public Kasse() { this.rechnungen = new Rechnung[0]; this.barBestand = 0.0; }\n    public Kasse(double barBestand) { this.rechnungen = new Rechnung[0]; this.barBestand = barBestand; }\n    public double getBarBestand() { return this.barBestand; }\n    public void setBarBestand(double b) { this.barBestand = b; }\n    public Rechnung[] getRechnungen() { return this.rechnungen; }\n    public void neueRechnung() {\n        Rechnung[] neu = new Rechnung[this.rechnungen.length + 1];\n        for (int i = 0; i < this.rechnungen.length; i++) neu[i] = this.rechnungen[i];\n        neu[this.rechnungen.length] = new Rechnung();\n        this.rechnungen = neu;\n    }\n    public void neuerArtikel(Artikel a) {\n        if (this.rechnungen.length == 0) neueRechnung();\n        this.rechnungen[this.rechnungen.length - 1].neuerArtikel(a);\n    }\n    public double kassieren() {\n        if (this.rechnungen.length == 0) return 0.0;\n        return this.rechnungen[this.rechnungen.length - 1].getBetrag();\n    }\n    public double bezahlen(double gegeben) {\n        double betrag = kassieren();\n        this.barBestand += betrag;\n        return gegeben - betrag;\n    }\n    public double getUmsatz() {\n        double summe = 0.0;\n        for (int i = 0; i < this.rechnungen.length; i++) summe += this.rechnungen[i].getBetrag();\n        return summe;\n    }\n}`,
        harnessTests: [
          { name: 'Kasse(100.0) -> 2 Artikel (6.0€), bezahlen(10.0) -> 4.0€ Wechselgeld, Bestand 106.0€', fn: (c) => {
            const k = new c.Kasse(100.0);
            k.neueRechnung();
            k.neuerArtikel(new c.Artikel('Cola', 2.5));
            k.neuerArtikel(new c.Artikel('Menu', 3.5));
            const wg = k.bezahlen(10.0);
            return Math.abs(wg - 4.0) < 0.001 && Math.abs(k.getBarBestand() - 106.0) < 0.001;
          } },
          { name: 'getUmsatz() summiert über mehrere Rechnungen', fn: (c) => {
            const k = new c.Kasse(50.0);
            k.neueRechnung(); k.neuerArtikel(new c.Artikel('A', 3.0)); k.bezahlen(5.0);
            k.neueRechnung(); k.neuerArtikel(new c.Artikel('B', 4.5)); k.bezahlen(10.0);
            return Math.abs(k.getUmsatz() - 7.5) < 0.001;
          } },
        ]
      }
    ]
  }
];
