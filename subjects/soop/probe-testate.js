/* =========================================================================
   SUBJECTS/SOOP/PROBE-TESTATE.JS — 4 TESTATE x 10 PROBE-TESTATE (40 TOTAL)
   Erweitert um Miniprojekt-inspirierte Praxisaufgaben für maximale Vielfalt.
   ========================================================================= */

const TESTAT_GROUPS = [
  { id: 'testat1', number: 1, title: 'Testat 1', subtitle: 'Scanner, Formeln, Kalender & if/else', icon: '1️⃣' },
  { id: 'testat2', number: 2, title: 'Testat 2', subtitle: 'Pyramiden, Ziffern, Zeitformat & Palindrom', icon: '2️⃣' },
  { id: 'testat3', number: 3, title: 'Testat 3', subtitle: '1D/2D-Arrays, Matrizen & Rekursion', icon: '3️⃣' },
  { id: 'testat4', number: 4, title: 'Testat 4', subtitle: 'OOP, Vererbung, Objekt-Arrays & Warenkorb', icon: '4️⃣' },
];

const EXTRA_TESTAT_TASKS = {
  testat1: [
    {
      id: 'pt-extra-t1-tarif',
      section: 'testat1',
      className: 'Tarifrechner',
      mode: 'main',
      returnType: 'double',
      singleScanner: true,
      title: 'Staffelpreis & Versandkosten',
      description: 'Lies einen Bestellwert (double) ein. Ab 50.00 € versandkostenfrei (0.00 €), sonst 4.95 € Versand. Ab 100.00 € gibt es zusätzlich 10 % Rabatt auf den Bestellwert. Gib den Endbetrag auf 2 Nachkommastellen gerundet aus.',
      signature: 'public static void main(String[] args)',
      mainReq: 'Nur 1 Scanner; Ausgabe mit printf("%.2f", summe) oder println.',
      hint: 'if (wert >= 100) wert *= 0.9; else if (wert < 50) wert += 4.95;',
      template: 'import java.util.Scanner;\n\npublic class Tarifrechner {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double wert = sc.nextDouble();\n        // TODO: Rabatt & Versand berechnen\n        sc.close();\n    }\n}',
      solution: 'import java.util.Scanner;\n\npublic class Tarifrechner {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double wert = sc.nextDouble();\n        if (wert >= 100.0) {\n            wert = wert * 0.9;\n        } else if (wert < 50.0) {\n            wert = wert + 4.95;\n        }\n        System.out.printf("%.2f%n", wert);\n        sc.close();\n    }\n}',
      mainTests: [
        { stdin: '30', expected: '34.95' },
        { stdin: '60', expected: '60.00' },
        { stdin: '120', expected: '108.00' },
      ],
    },
    {
      id: 'pt-extra-t1-schaltjahr',
      section: 'testat1',
      className: 'Monatstage',
      mode: 'main',
      returnType: 'int',
      singleScanner: true,
      title: 'Schaltjahr & Tage im Monat',
      description: 'Lies Monat (1–12) und Jahr ein. Gib die Anzahl der Tage dieses Monats aus (Februar: 29 im Schaltjahr, sonst 28). Schaltjahr: durch 4 teilbar, aber nicht durch 100, außer durch 400.',
      signature: 'public static void main(String[] args)',
      mainReq: 'switch/if-else + Schaltjahrregel sauber kombinieren.',
      hint: 'boolean schalt = (jahr % 4 == 0 && jahr % 100 != 0) || (jahr % 400 == 0);',
      template: 'import java.util.Scanner;\n\npublic class Monatstage {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int monat = sc.nextInt();\n        int jahr = sc.nextInt();\n        // TODO\n        sc.close();\n    }\n}',
      solution: 'import java.util.Scanner;\n\npublic class Monatstage {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int monat = sc.nextInt();\n        int jahr = sc.nextInt();\n        boolean schalt = (jahr % 4 == 0 && jahr % 100 != 0) || (jahr % 400 == 0);\n        int tage;\n        if (monat == 2) tage = schalt ? 29 : 28;\n        else if (monat == 4 || monat == 6 || monat == 9 || monat == 11) tage = 30;\n        else tage = 31;\n        System.out.println(tage);\n        sc.close();\n    }\n}',
      mainTests: [
        { stdin: '2\n2024', expected: '29' },
        { stdin: '2\n2023', expected: '28' },
        { stdin: '4\n2026', expected: '30' },
      ],
    },
  ],
  testat2: [
    {
      id: 'pt-extra-t2-zeit',
      section: 'testat2',
      className: 'Zeitformat',
      methodName: 'convertSeconds',
      returnType: 'String',
      title: 'Sekunden → HH:MM:SS (Miniprojekt-Stil)',
      description: 'Schreibe eine Methode convertSeconds(int sec), die eine Sekundenzahl in das Format "HH:MM:SS" mit führenden Nullen umwandelt (z. B. 3661 → "01:01:01").',
      signature: 'public static String convertSeconds(int sec)',
      mainReq: 'Division & Modulo mit String.format("%02d:%02d:%02d", h, m, s).',
      hint: 'h = sec / 3600; m = (sec % 3600) / 60; s = sec % 60;',
      template: 'public class Zeitformat {\n    public static String convertSeconds(int sec) {\n        // TODO\n        return "";\n    }\n}',
      solution: 'public class Zeitformat {\n    public static String convertSeconds(int sec) {\n        int h = sec / 3600;\n        int m = (sec % 3600) / 60;\n        int s = sec % 60;\n        return String.format("%02d:%02d:%02d", h, m, s);\n    }\n}',
      tests: [
        { args: [3661], expected: '01:01:01', visible: true },
        { args: [59], expected: '00:00:59', visible: true },
        { args: [7325], expected: '02:02:05', visible: false },
      ],
    },
    {
      id: 'pt-extra-t2-schachbrett',
      section: 'testat2',
      className: 'Schachbrett',
      mode: 'main',
      returnType: 'void',
      singleScanner: true,
      title: 'Schachbrett-Muster (# und _)',
      description: 'Lies eine Größe n (int) ein und gib ein n×n-Schachbrettmuster aus "#" und "_" aus, beginnend oben links mit "#".',
      signature: 'public static void main(String[] args)',
      mainReq: 'Verschachtelte for-Schleifen; (i + j) % 2 == 0 ergibt "#".',
      hint: 'System.out.print((i + j) % 2 == 0 ? "#" : "_");',
      template: 'import java.util.Scanner;\n\npublic class Schachbrett {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // TODO\n        sc.close();\n    }\n}',
      solution: 'import java.util.Scanner;\n\npublic class Schachbrett {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                System.out.print((i + j) % 2 == 0 ? "#" : "_");\n            }\n            System.out.println();\n        }\n        sc.close();\n    }\n}',
      mainTests: [
        { stdin: '3', expected: '#_#\n_#_\n#_#' },
        { stdin: '2', expected: '#_\n_#' },
      ],
    },
    {
      id: 'pt-extra-t2-quadrate',
      section: 'testat2',
      className: 'QuadratSumme',
      methodName: 'summeQuadrate',
      returnType: 'int',
      title: 'Summe der ersten n Quadratzahlen (Echtes Testat 2)',
      description: 'Schreibe summeQuadrate(int n), die 1^2 + 2^2 + ... + n^2 berechnet und zurückgibt. Für n <= 0 soll 0 zurückgegeben werden.',
      signature: 'public static int summeQuadrate(int n)',
      mainReq: 'for-Schleife von 1 bis n, i * i aufsummieren und per return zurückgeben.',
      hint: 'int sum = 0; for (int i = 1; i <= n; i++) sum += i * i; return sum;',
      template: 'public class QuadratSumme {\n    public static int summeQuadrate(int n) {\n        // TODO\n        return 0;\n    }\n}',
      solution: 'public class QuadratSumme {\n    public static int summeQuadrate(int n) {\n        int sum = 0;\n        for (int i = 1; i <= n; i++) sum += i * i;\n        return sum;\n    }\n}',
      tests: [
        { args: [3], expected: 14, visible: true },
        { args: [5], expected: 55, visible: true },
        { args: [0], expected: 0, visible: false },
      ],
    },
    {
      id: 'pt-extra-t2-pyramide-str',
      section: 'testat2',
      className: 'PyramideString',
      methodName: 'umgedrehteHohlePyramide',
      returnType: 'String',
      title: 'Umgedrehte hohle Pyramide als String (Echtes Testat 2)',
      description: 'Schreibe umgedrehteHohlePyramide(int h), die eine umgedrehte, hohle Stern-Pyramide der Höhe h als String (mit \\n) zurückgibt (nur oberste Zeile voll, darunter nur Ränder mit *).',
      signature: 'public static String umgedrehteHohlePyramide(int h)',
      mainReq: 'Nicht ausgeben (kein println), sondern als String zusammenbauen und returnen!',
      hint: 'Erste Zeile: 2*h - 1 Sterne; danach außen Leerzeichen, am Rand * und innen Leerzeichen.',
      template: 'public class PyramideString {\n    public static String umgedrehteHohlePyramide(int h) {\n        String res = "";\n        // TODO\n        return res;\n    }\n}',
      solution: 'public class PyramideString {\n    public static String umgedrehteHohlePyramide(int h) {\n        String res = "";\n        for (int i = h; i >= 1; i--) {\n            for (int s = 0; s < h - i; s++) res += " ";\n            int width = 2 * i - 1;\n            for (int j = 0; j < width; j++) {\n                if (i == h || j == 0 || j == width - 1) res += "*";\n                else res += " ";\n            }\n            if (i > 1) res += "\\n";\n        }\n        return res;\n    }\n}',
      tests: [
        { args: [3], expected: '*****\n * *\n  *', visible: true },
        { args: [2], expected: '***\n *', visible: true },
      ],
    },
    {
      id: 'pt-extra-t2-vierte-potenz',
      section: 'testat2',
      className: 'ViertePotenzSumme',
      methodName: 'summeViertePotenzen',
      returnType: 'int',
      title: 'Summe der 4. Potenzen bis n (Testat 2 B)',
      description: 'Schreibe summeViertePotenzen(int n), die 1^4 + 2^4 + ... + n^4 berechnet und zurückgibt. Für n <= 0 soll 0 zurückgegeben werden.',
      signature: 'public static int summeViertePotenzen(int n)',
      mainReq: 'Schleife von 1 bis n, i*i*i*i aufsummieren und per return zurückgeben.',
      hint: 'int sum = 0; for (int i = 1; i <= n; i++) sum += i * i * i * i; return sum;',
      template: 'public class ViertePotenzSumme {\n    public static int summeViertePotenzen(int n) {\n        // TODO\n        return 0;\n    }\n}',
      solution: 'public class ViertePotenzSumme {\n    public static int summeViertePotenzen(int n) {\n        int sum = 0;\n        for (int i = 1; i <= n; i++) sum += i * i * i * i;\n        return sum;\n    }\n}',
      tests: [
        { args: [2], expected: 17, visible: true },
        { args: [3], expected: 98, visible: true },
        { args: [0], expected: 0, visible: false },
      ],
    },
    {
      id: 'pt-extra-t2-rechts-hohl',
      section: 'testat2',
      className: 'RechtsPyramideHohl',
      methodName: 'rechtsbuendigeHohlePyramide',
      returnType: 'String',
      title: 'Rechtsbündige hohle Pyramide als String (Testat 2 B)',
      description: 'Schreibe rechtsbuendigeHohlePyramide(int h), die eine rechtsbündige, hohle Stern-Pyramide der Höhe h als String (mit \\n) zurückgibt.',
      signature: 'public static String rechtsbuendigeHohlePyramide(int h)',
      mainReq: 'Als String mit \\n zurückgeben (kein println). Nur Ränder & letzte Zeile voll mit *.',
      hint: 'Pro Zeile i (1..h): h - i Leerzeichen, dann i Zeichen (Stern am Rand j == 0 || j == i - 1 || i == h).',
      template: 'public class RechtsPyramideHohl {\n    public static String rechtsbuendigeHohlePyramide(int h) {\n        String res = "";\n        // TODO\n        return res;\n    }\n}',
      solution: 'public class RechtsPyramideHohl {\n    public static String rechtsbuendigeHohlePyramide(int h) {\n        String res = "";\n        for (int i = 1; i <= h; i++) {\n            for (int s = 0; s < h - i; s++) res += " ";\n            for (int j = 0; j < i; j++) {\n                if (i == h || j == 0 || j == i - 1) res += "*";\n                else res += " ";\n            }\n            if (i < h) res += "\\n";\n        }\n        return res;\n    }\n}',
      tests: [
        { args: [4], expected: '   *\n  **\n * *\n****', visible: true },
        { args: [3], expected: '  *\n **\n***', visible: true },
      ],
    },
    {
      id: 'pt-extra-t2-letzte-stelle',
      section: 'testat2',
      className: 'LetzteStelle',
      methodName: 'letzteStelleBuchstabe',
      returnType: 'int',
      title: 'Letzte Stelle eines Buchstabens im Text (Testat 2 B)',
      description: 'Schreibe letzteStelleBuchstabe(String text, char c), die den letzten Index (0-basiert) von c in text zurückgibt, oder -1 falls c nicht vorkommt.',
      signature: 'public static int letzteStelleBuchstabe(String text, char c)',
      mainReq: 'Rückwärts suchen (oder Index merken) und per return zurückgeben.',
      hint: 'for (int i = text.length() - 1; i >= 0; i--) if (text.charAt(i) == c) return i; return -1;',
      template: 'public class LetzteStelle {\n    public static int letzteStelleBuchstabe(String text, char c) {\n        // TODO\n        return -1;\n    }\n}',
      solution: 'public class LetzteStelle {\n    public static int letzteStelleBuchstabe(String text, char c) {\n        for (int i = text.length() - 1; i >= 0; i--) {\n            if (text.charAt(i) == c) return i;\n        }\n        return -1;\n    }\n}',
      tests: [
        { args: ['Banane', 'a'], expected: 3, visible: true },
        { args: ['Java', 'z'], expected: -1, visible: true },
      ],
    },
  ],
  testat3: [
    {
      id: 'pt-extra-t3-rand',
      section: 'testat3',
      className: 'MatrixRand',
      methodName: 'summeRand',
      returnType: 'int',
      title: '2D-Matrix: Summe der Randelemente',
      description: 'Schreibe summeRand(int[][] m), die die Summe aller Elemente auf dem äußeren Rand einer rechteckigen 2D-Matrix berechnet (erste/letzte Zeile und erste/letzte Spalte, Ecken nicht doppelt).',
      signature: 'public static int summeRand(int[][] m)',
      mainReq: 'Bedingung: i == 0 || i == m.length - 1 || j == 0 || j == m[i].length - 1.',
      hint: 'Einfach über alle (i, j) iterieren und mit || prüfen, ob das Feld am Rand liegt.',
      template: 'public class MatrixRand {\n    public static int summeRand(int[][] m) {\n        // TODO\n        return 0;\n    }\n}',
      solution: 'public class MatrixRand {\n    public static int summeRand(int[][] m) {\n        int sum = 0;\n        for (int i = 0; i < m.length; i++) {\n            for (int j = 0; j < m[i].length; j++) {\n                if (i == 0 || i == m.length - 1 || j == 0 || j == m[i].length - 1) {\n                    sum += m[i][j];\n                }\n            }\n        }\n        return sum;\n    }\n}',
      tests: [
        { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: 40, visible: true },
        { args: [[[1, 1], [1, 1]]], expected: 4, visible: true },
      ],
    },
    {
      id: 'pt-extra-t3-wortfilter',
      section: 'testat3',
      className: 'WortFilter',
      methodName: 'countStartsWith',
      returnType: 'int',
      title: 'String-Array: Wörter mit Anfangsbuchstaben zählen',
      description: 'Schreibe countStartsWith(String[] arr, char c), die zählt, wie viele nicht-leere Wörter in arr mit dem Buchstaben c (Groß-/Kleinschreibung egal) beginnen.',
      signature: 'public static int countStartsWith(String[] arr, char c)',
      mainReq: 'Null- und Leerstring-Check nicht vergessen!',
      hint: 'Character.toLowerCase(s.charAt(0)) == Character.toLowerCase(c)',
      template: 'public class WortFilter {\n    public static int countStartsWith(String[] arr, char c) {\n        // TODO\n        return 0;\n    }\n}',
      solution: 'public class WortFilter {\n    public static int countStartsWith(String[] arr, char c) {\n        int cnt = 0;\n        char target = Character.toLowerCase(c);\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] != null && arr[i].length() > 0 && Character.toLowerCase(arr[i].charAt(0)) == target) {\n                cnt++;\n            }\n        }\n        return cnt;\n    }\n}',
      tests: [
        { args: [['Java', 'JS'], 'x'], expected: 0, visible: false },
      ],
    },
    {
      id: 'pt-extra-t3-spalte',
      section: 'testat3',
      className: 'SpaltenSumme',
      methodName: 'spaltenSumme',
      returnType: 'int',
      title: '2D-Matrix: Summe einer Spalte (JACK-2-Stil)',
      description: 'Schreibe spaltenSumme(int[][] m, int col), die die Summe der Spalte col berechnet. Bei ungültigem Spaltenindex oder leerem Array 0 zurückgeben.',
      signature: 'public static int spaltenSumme(int[][] m, int col)',
      mainReq: 'Bounds-Check: col >= 0 && col < m[i].length vor dem Zugriff prüfen.',
      hint: 'int sum = 0; for (int i = 0; i < m.length; i++) if (col >= 0 && col < m[i].length) sum += m[i][col]; return sum;',
      template: 'public class SpaltenSumme {\n    public static int spaltenSumme(int[][] m, int col) {\n        // TODO\n        return 0;\n    }\n}',
      solution: 'public class SpaltenSumme {\n    public static int spaltenSumme(int[][] m, int col) {\n        int sum = 0;\n        for (int i = 0; i < m.length; i++) {\n            if (col >= 0 && col < m[i].length) sum += m[i][col];\n        }\n        return sum;\n    }\n}',
      tests: [
        { args: [[[1, 2, 3], [4, 5, 6]], 1], expected: 7, visible: true },
        { args: [[[1, 2], [3, 4]], 5], expected: 0, visible: false },
      ],
    },
    {
      id: 'pt-extra-t3-potenz',
      section: 'testat3',
      className: 'PotenzRek',
      methodName: 'potenzRek',
      returnType: 'int',
      title: 'Rekursion: basis hoch exp (JACK-2-Stil)',
      description: 'Berechne basis^exp rekursiv (exp >= 0). Basisfall: exp == 0 ergibt 1.',
      signature: 'public static int potenzRek(int basis, int exp)',
      mainReq: 'Keine Schleife verwenden — reine Rekursion mit return.',
      hint: 'if (exp == 0) return 1; return basis * potenzRek(basis, exp - 1);',
      template: 'public class PotenzRek {\n    public static int potenzRek(int basis, int exp) {\n        // TODO\n        return 1;\n    }\n}',
      solution: 'public class PotenzRek {\n    public static int potenzRek(int basis, int exp) {\n        if (exp <= 0) return 1;\n        return basis * potenzRek(basis, exp - 1);\n    }\n}',
      tests: [
        { args: [2, 5], expected: 32, visible: true },
        { args: [7, 0], expected: 1, visible: true },
      ],
    },
    {
      id: 'pt-extra-t3-letzte-pos',
      section: 'testat3',
      className: 'LetztePosition',
      methodName: 'letztePosition',
      returnType: 'int',
      title: '1D-Array: Letzte Position von x (A/B-Spiegel)',
      description: 'Schreibe letztePosition(int[] arr, int x), die den letzten Index von x in arr zurückgibt, oder -1 falls x nicht vorkommt.',
      signature: 'public static int letztePosition(int[] arr, int x)',
      mainReq: 'Rückwärts durch arr laufen und ersten Treffer zurückgeben.',
      hint: 'for (int i = arr.length - 1; i >= 0; i--) if (arr[i] == x) return i; return -1;',
      template: 'public class LetztePosition {\n    public static int letztePosition(int[] arr, int x) {\n        // TODO\n        return -1;\n    }\n}',
      solution: 'public class LetztePosition {\n    public static int letztePosition(int[] arr, int x) {\n        for (int i = arr.length - 1; i >= 0; i--) {\n            if (arr[i] == x) return i;\n        }\n        return -1;\n    }\n}',
      tests: [
        { args: [[3, 7, 2, 7, 9], 7], expected: 3, visible: true },
        { args: [[1, 2, 3], 5], expected: -1, visible: false },
      ],
    },
    {
      id: 'pt-extra-t3-absteigend',
      section: 'testat3',
      className: 'SortiertAbsteigend',
      methodName: 'istAbsteigend',
      returnType: 'boolean',
      title: '1D-Array: Absteigend sortiert prüfen (A/B-Spiegel)',
      description: 'Schreibe istAbsteigend(int[] arr), die true zurückgibt, wenn arr absteigend (arr[i] >= arr[i+1]) sortiert ist.',
      signature: 'public static boolean istAbsteigend(int[] arr)',
      mainReq: 'Schleife bis arr.length - 1; bei arr[i] < arr[i + 1] sofort false.',
      hint: 'for (int i = 0; i < arr.length - 1; i++) if (arr[i] < arr[i + 1]) return false; return true;',
      template: 'public class SortiertAbsteigend {\n    public static boolean istAbsteigend(int[] arr) {\n        // TODO\n        return true;\n    }\n}',
      solution: 'public class SortiertAbsteigend {\n    public static boolean istAbsteigend(int[] arr) {\n        for (int i = 0; i < arr.length - 1; i++) {\n            if (arr[i] < arr[i + 1]) return false;\n        }\n        return true;\n    }\n}',
      tests: [
        { args: [[9, 5, 5, 1]], expected: true, visible: true },
        { args: [[9, 2, 4]], expected: false, visible: true },
      ],
    },
  ],
  testat4: [
    {
      id: 'pt-extra-t4-medium',
      section: 'testat4',
      className: 'Medium',
      mode: 'harness',
      title: 'OOP: Medium & Buch (Vererbung & super)',
      description: 'Erstelle eine Klasse Medium(String titel, int jahr) mit getInfo() → "titel (jahr)". Erstelle eine Unterklasse Buch extends Medium mit zusätzlichem Feld autor und überschriebenem getInfo() → "titel (jahr) - autor".',
      signature: 'class Medium { ... } class Buch extends Medium { ... }',
      mainReq: 'Konstruktor von Buch muss super(titel, jahr) aufrufen.',
      hint: 'In Buch: public String getInfo() { return super.getInfo() + " - " + autor; }',
      template: 'class Medium {\n    private String titel;\n    private int jahr;\n    public Medium(String titel, int jahr) {\n        this.titel = titel;\n        this.jahr = jahr;\n    }\n    public String getInfo() {\n        return titel + " (" + jahr + ")";\n    }\n}\n\nclass Buch extends Medium {\n    private String autor;\n    public Buch(String titel, int jahr, String autor) {\n        super(titel, jahr);\n        this.autor = autor;\n    }\n    // TODO: getInfo überschreiben\n}',
      solution: 'class Medium {\n    private String titel;\n    private int jahr;\n    public Medium(String titel, int jahr) {\n        this.titel = titel;\n        this.jahr = jahr;\n    }\n    public String getInfo() {\n        return titel + " (" + jahr + ")";\n    }\n}\n\nclass Buch extends Medium {\n    private String autor;\n    public Buch(String titel, int jahr, String autor) {\n        super(titel, jahr);\n        this.autor = autor;\n    }\n    public String getInfo() {\n        return super.getInfo() + " - " + autor;\n    }\n}',
      harnessTests: [
        { name: 'Medium.getInfo()', fn: (ctx) => new ctx.Medium('Skript', 2026).getInfo() === 'Skript (2026)' },
        { name: 'Buch.getInfo() mit super()', fn: (ctx) => new ctx.Buch('Java', 2025, 'Müller').getInfo() === 'Java (2025) - Müller' },
      ],
    },
    {
      id: 'pt-extra-t4-warenkorb',
      section: 'testat4',
      className: 'Warenkorb',
      mode: 'harness',
      forbidArrayList: true,
      title: 'OOP: Warenkorb mit echtem Array (kein ArrayList!)',
      description: 'Schreibe eine Klasse Warenkorb(int kapazitaet) mit einem double[]-Array, Methode addPreis(double p) (fügt hinzu, falls Platz ist) und gesamt() (liefert die Summe aller hinzugefügten Preise).',
      signature: 'class Warenkorb { double[] preise; int count; ... }',
      mainReq: 'Echtes Array verwenden (ArrayList verboten!).',
      hint: 'if (count < preise.length) { preise[count++] = p; }',
      template: 'class Warenkorb {\n    private double[] preise;\n    private int count = 0;\n    public Warenkorb(int kapazitaet) {\n        this.preise = new double[kapazitaet];\n    }\n    public void addPreis(double p) {\n        // TODO\n    }\n    public double gesamt() {\n        // TODO\n        return 0.0;\n    }\n}',
      solution: 'class Warenkorb {\n    private double[] preise;\n    private int count = 0;\n    public Warenkorb(int kapazitaet) {\n        this.preise = new double[kapazitaet];\n    }\n    public void addPreis(double p) {\n        if (count < preise.length) preise[count++] = p;\n    }\n    public double gesamt() {\n        double sum = 0.0;\n        for (int i = 0; i < count; i++) sum += preise[i];\n        return sum;\n    }\n}',
      harnessTests: [
        { name: 'Warenkorb addPreis & gesamt', fn: (ctx) => { const w = new ctx.Warenkorb(2); w.addPreis(10.5); w.addPreis(4.5); w.addPreis(99.0); return Math.abs(w.gesamt() - 15.0) < 1e-6; } },
      ],
    },
    {
      id: 'pt-extra-t4-konto',
      section: 'testat4',
      className: 'Konto',
      mode: 'harness',
      title: 'OOP: Konto & Sparkonto (JACK-2-Klassiker)',
      description: 'Klasse Konto(double stand) mit einzahlen(double b) und getStand(). Unterklasse Sparkonto extends Konto mit zinssatz (z.B. 0.05) und zinsenGutschreiben() (erhöht stand um stand * zinssatz).',
      signature: 'class Konto { ... } class Sparkonto extends Konto { ... }',
      mainReq: 'super(stand) im Sparkonto-Konstruktor nutzen; Werte per return liefern.',
      hint: 'In Sparkonto: public void zinsenGutschreiben() { einzahlen(getStand() * zinssatz); }',
      template: 'class Konto {\n    private double stand;\n    public Konto(double stand) { this.stand = stand; }\n    public void einzahlen(double b) { if (b > 0) stand += b; }\n    public double getStand() { return stand; }\n}\n\nclass Sparkonto extends Konto {\n    private double zinssatz;\n    public Sparkonto(double stand, double zinssatz) {\n        super(stand);\n        this.zinssatz = zinssatz;\n    }\n    public void zinsenGutschreiben() {\n        // TODO\n    }\n}',
      solution: 'class Konto {\n    private double stand;\n    public Konto(double stand) { this.stand = stand; }\n    public void einzahlen(double b) { if (b > 0) stand += b; }\n    public double getStand() { return stand; }\n}\n\nclass Sparkonto extends Konto {\n    private double zinssatz;\n    public Sparkonto(double stand, double zinssatz) {\n        super(stand);\n        this.zinssatz = zinssatz;\n    }\n    public void zinsenGutschreiben() {\n        einzahlen(getStand() * zinssatz);\n    }\n}',
      harnessTests: [
        { name: 'Sparkonto Zinsen', fn: (ctx) => { const s = new ctx.Sparkonto(100.0, 0.05); s.zinsenGutschreiben(); return Math.abs(s.getStand() - 105.0) < 1e-6; } },
      ],
    },
  ],
};

function renameClassInCode(code, oldName, newName) {
  if (!code || !oldName || !newName || oldName === newName) return code;
  const escaped = oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return code.replace(new RegExp(`(\\b(?:public\\s+)?class\\s+)${escaped}\\b`, 'g'), `$1${newName}`);
}

function buildProbeTestateByGroup() {
  const byGroup = { testat1: [], testat2: [], testat3: [], testat4: [] };

  const difficultyPattern = [
    { num: 1, difficulty: 'Leicht', diffColor: 'green', label: 'Grundlagen-Check A' },
    { num: 2, difficulty: 'Leicht', diffColor: 'green', label: 'Grundlagen-Check B' },
    { num: 3, difficulty: 'Mittel', diffColor: 'yellow', label: 'Praxis-Mix A' },
    { num: 4, difficulty: 'Mittel', diffColor: 'yellow', label: 'Praxis-Mix B' },
    { num: 5, difficulty: 'Mittel', diffColor: 'yellow', label: 'Miniprojekt-Stil A' },
    { num: 6, difficulty: 'Mittel', diffColor: 'yellow', label: 'Miniprojekt-Stil B' },
    { num: 7, difficulty: 'Schwer', diffColor: 'red', label: 'Härtetest A' },
    { num: 8, difficulty: 'Schwer', diffColor: 'red', label: 'Härtetest B' },
    { num: 9, difficulty: 'Schwer', diffColor: 'red', label: 'Prüfungs-Drill' },
    { num: 10, difficulty: 'Schwer', diffColor: 'red', label: 'Endboss-Simulation' },
  ];

  const mpByTestat = { testat1: 'mp1', testat2: 'mp2', testat3: 'mp3', testat4: 'mp4' };

  function getPool(section) {
    const base = EXERCISES.filter(e => e.section === section);
    const extras = EXTRA_TESTAT_TASKS[section] || [];
    let mpTasks = [];
    if (typeof MINIPROJEKTE !== 'undefined' && Array.isArray(MINIPROJEKTE)) {
      const mp = MINIPROJEKTE.find(m => m.id === mpByTestat[section]);
      if (mp && Array.isArray(mp.tasks)) mpTasks = mp.tasks;
    }
    return [...base, ...extras, ...mpTasks];
  }

  function pick4(section, indices, examNum) {
    const pool = getPool(section);
    return indices.map((idx, pos) => {
      const src = pool[idx % pool.length];
      if (src.mode === 'harness') {
        return { ...src, id: `${section}-pt${examNum}-${idx}-${pos}` };
      }
      const newClassName = `Aufgabe0${pos + 1}`;
      return {
        ...src,
        id: `${section}-pt${examNum}-${idx}-${pos}`,
        className: newClassName,
        template: renameClassInCode(src.template, src.className, newClassName),
        solution: renameClassInCode(src.solution, src.className, newClassName),
      };
    });
  }

  const t1Sets = [
    [40, 42, 46, 41], [43, 3, 47, 44], [40, 6, 48, 45], [42, 7, 49, 41], [43, 46, 50, 45],
    [40, 47, 44, 51], [45, 31, 46, 33], [41, 32, 47, 36], [44, 49, 35, 38], [45, 50, 51, 39],
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat1.push({
      id: `t1-exam-${p.num}`, groupId: 'testat1', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 25,
      description: `Testat-1-Simulation #${p.num} (${p.difficulty}): Scanner, Formeln, Kalender/Tarif & if/else (inkl. Miniprojekt-Praxis).`,
      tasks: pick4('testat1', t1Sets[i], p.num),
    });
  });

  byGroup.testat2.push({
    id: 't2-exam-orig-a',
    groupId: 'testat2',
    number: 0,
    title: 'Original Gruppe A (WS 26/27)',
    difficulty: 'Original',
    diffColor: 'red',
    timeMinutes: 25,
    description: 'Echtes Testat 2 — Gruppe A (WS 26/27): Quadratsumme, Erste+Letzte Ziffer (5→10!), Invertiertes hohles Dreieck (return String), Buchstaben-Zähler.',
    tasks: [
      {
        id: 't2-orig-a-1',
        section: 'testat2',
        className: 'Aufgabe01',
        methodName: 'berechneSumme',
        returnType: 'int',
        title: 'Aufgabe 1: Quadratsumme (berechneSumme)',
        description: 'Implementiere berechneSumme(int n), die die Summe der Quadrate 1² + 2² + ... + n² (inklusive n) berechnet und per return zurückgibt. Für n <= 0 soll 0 zurückgegeben werden.',
        signature: 'public static int berechneSumme(int n)',
        mainReq: 'Schleife von 1 bis <= n; i * i aufsummieren; return (kein println!).',
        hint: 'int sum = 0; for (int i = 1; i <= n; i++) sum += i * i; return sum;',
        template: 'public class Aufgabe01 {\n    public static int berechneSumme(int n) {\n        // TODO\n        return 0;\n    }\n}',
        solution: 'public class Aufgabe01 {\n    public static int berechneSumme(int n) {\n        int sum = 0;\n        for (int i = 1; i <= n; i++) {\n            sum += i * i;\n        }\n        return sum;\n    }\n}',
        tests: [
          { args: [5], expected: 55, visible: true },
          { args: [74], expected: 137825, visible: true },
          { args: [38], expected: 19019, visible: true },
          { args: [0], expected: 0, visible: false },
          { args: [1], expected: 1, visible: false },
        ],
      },
      {
        id: 't2-orig-a-2',
        section: 'testat2',
        className: 'Aufgabe02',
        methodName: 'summeErsteLetzte',
        returnType: 'int',
        title: 'Aufgabe 2: Erste & letzte Ziffer (5 → 10 Falle!)',
        description: 'Implementiere summeErsteLetzte(int n), die die Summe der ersten und letzten Ziffer von n zurückgibt. ACHTUNG Wording-Falle: Bei einer einstelligen Zahl (z. B. 5) ist die erste UND letzte Ziffer 5 → 5 + 5 = 10! Für n <= 0 soll 0 zurückgegeben werden.',
        signature: 'public static int summeErsteLetzte(int n)',
        mainReq: 'letzte = n % 10; while (erste >= 10) erste /= 10; return erste + letzte;',
        hint: 'if (n <= 0) return 0; int letzte = n % 10; int erste = n; while (erste >= 10) erste /= 10; return erste + letzte;',
        template: 'public class Aufgabe02 {\n    public static int summeErsteLetzte(int n) {\n        // TODO\n        return 0;\n    }\n}',
        solution: 'public class Aufgabe02 {\n    public static int summeErsteLetzte(int n) {\n        if (n <= 0) return 0;\n        int letzte = n % 10;\n        int erste = n;\n        while (erste >= 10) {\n            erste /= 10;\n        }\n        return erste + letzte;\n    }\n}',
        tests: [
          { args: [5839], expected: 14, visible: true },
          { args: [5], expected: 10, visible: true },
          { args: [392], expected: 5, visible: true },
          { args: [0], expected: 0, visible: false },
        ],
      },
      {
        id: 't2-orig-a-3',
        section: 'testat2',
        className: 'Aufgabe03',
        methodName: 'dreieck',
        returnType: 'String',
        title: 'Aufgabe 3: Invertiertes hohles Dreieck (return String)',
        description: 'Implementiere dreieck(int hoehe), die ein invertiertes, zentriertes, hohles Sternen-Dreieck als String zurückgibt. Sichtbare Leerzeichen (␣) für hoehe = 3:\n*****\n␣*␣*\n␣␣*\nWICHTIG: KEINE Leerzeichen rechts nach dem letzten Stern und KEIN abschließendes \\n nach der letzten Zeile!',
        signature: 'public static String dreieck(int hoehe)',
        mainReq: 'StringBuilder nutzen; i von 0 bis hoehe-1; nur zwischen Zeilen \\n anhängen (if (i < hoehe - 1) sb.append("\\n")).',
        hint: 'Zeile 0: 2*hoehe-1 Sterne. Letzte Zeile (i == hoehe-1): (hoehe-1) Spaces + "*". Mitte: i Spaces + "*" + (2*(hoehe-i)-3) Spaces + "*".',
        template: 'public class Aufgabe03 {\n    public static String dreieck(int hoehe) {\n        // TODO\n        return "";\n    }\n}',
        solution: 'public class Aufgabe03 {\n    public static String dreieck(int hoehe) {\n        if (hoehe <= 0) return "";\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < hoehe; i++) {\n            for (int s = 0; s < i; s++) sb.append(" ");\n            if (i == 0) {\n                for (int k = 0; k < 2 * hoehe - 1; k++) sb.append("*");\n            } else if (i == hoehe - 1) {\n                sb.append("*");\n            } else {\n                sb.append("*");\n                for (int m = 0; m < 2 * (hoehe - i) - 3; m++) sb.append(" ");\n                sb.append("*");\n            }\n            if (i < hoehe - 1) sb.append("\\n");\n        }\n        return sb.toString();\n    }\n}',
        tests: [
          { args: [3], expected: '*****\n * *\n  *', visible: true },
          { args: [6], expected: '***********\n *       *\n  *     *\n   *   *\n    * *\n     *', visible: false },
          { args: [9], expected: '*****************\n *             *\n  *           *\n   *         *\n    *       *\n     *     *\n      *   *\n       * *\n        *', visible: false },
        ],
      },
      {
        id: 't2-orig-a-4',
        section: 'testat2',
        className: 'Aufgabe04',
        methodName: 'wieOftBuchstabe',
        returnType: 'int',
        title: 'Aufgabe 4: Buchstaben zählen (char ==)',
        description: 'Implementiere wieOftBuchstabe(String text, char buchstabe), die zählt, wie oft buchstabe in text vorkommt. Achte auf char (Vergleich mit ==, nicht .equals()) sowie text.length() und i < text.length().',
        signature: 'public static int wieOftBuchstabe(String text, char buchstabe)',
        mainReq: 'for (int i = 0; i < text.length(); i++) if (text.charAt(i) == buchstabe) count++;',
        hint: 'char wird mit == verglichen, String-Länge ist text.length() (mit Klammern!).',
        template: 'public class Aufgabe04 {\n    public static int wieOftBuchstabe(String text, char buchstabe) {\n        // TODO\n        return 0;\n    }\n}',
        solution: 'public class Aufgabe04 {\n    public static int wieOftBuchstabe(String text, char buchstabe) {\n        if (text == null) return 0;\n        int count = 0;\n        for (int i = 0; i < text.length(); i++) {\n            if (text.charAt(i) == buchstabe) {\n                count++;\n            }\n        }\n        return count;\n    }\n}',
        tests: [
          { args: ['hallo', 'a'], expected: 1, visible: true },
          { args: ['sonne', 'b'], expected: 0, visible: true },
          { args: ['keks', 'k'], expected: 2, visible: true },
          { args: ['', 'x'], expected: 0, visible: false },
        ],
      },
    ],
  });

  const t2Sets = [
    [0, 10, 40, 30], [1, 11, 41, 31], [2, 12, 42, 32], [3, 13, 43, 33], [4, 40, 24, 44],
    [5, 41, 25, 45], [6, 16, 42, 36], [7, 17, 43, 37], [8, 44, 28, 38], [9, 45, 29, 39],
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat2.push({
      id: `t2-exam-${p.num}`, groupId: 'testat2', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 25,
      description: `Testat-2-Simulation #${p.num} (${p.difficulty}): Pyramide/Muster · Ziffern · Zeitformat · Palindrom.`,
      tasks: pick4('testat2', t2Sets[i], p.num),
    });
  });

  const t3Sets = [
    [0, 4, 40, 30], [1, 5, 41, 31], [2, 6, 42, 32], [3, 7, 43, 33], [8, 40, 24, 44],
    [9, 41, 25, 45], [14, 42, 26, 36], [15, 43, 27, 37], [18, 44, 28, 38], [19, 45, 29, 39],
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat3.push({
      id: `t3-exam-${p.num}`, groupId: 'testat3', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 25,
      description: `Testat-3-Simulation #${p.num} (${p.difficulty}): 1D-Arrays, 2D-Matrizen, Wort-Filter & Rekursion.`,
      tasks: pick4('testat3', t3Sets[i], p.num),
    });
  });

  const t4Sets = [
    [0, 1, 36, 3], [0, 2, 37, 11], [1, 3, 38, 13], [4, 5, 36, 14], [4, 6, 37, 16],
    [5, 7, 38, 18], [5, 36, 8, 9], [6, 37, 9, 24], [7, 38, 28, 32], [7, 36, 37, 35],
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat4.push({
      id: `t4-exam-${p.num}`, groupId: 'testat4', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 25,
      description: `Testat-4-Simulation #${p.num} (${p.difficulty}): Klassen, Vererbung, super() & Objekt-Arrays (inkl. Miniprojekt-Stil).`,
      tasks: pick4('testat4', t4Sets[i], p.num),
    });
  });

  return byGroup;
}

const PROBE_TESTATE = buildProbeTestateByGroup();
