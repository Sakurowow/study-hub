/* =========================================================================
   SUBJECTS/SOOP/CHEATSHEET.JS — PYRAMIDEN & KOMPLETT-LERNZETTEL (SEM. 1)
   ========================================================================= */

const COMPLEX_PYRAMIDS = [
  {
    id: 't2-orig-inverted-hollow',
    label: 'Testat 2 Original: Invertiertes hohles Dreieck (return String)',
    badge: 'Testat 2 Original',
    formulaHtml: `
      <div class="space-y-1">
        <div class="font-bold text-white">Invertiertes, zentriertes, hohles Dreieck als <code class="font-mono text-ide-cyan">return String</code>!</div>
        <p class="text-ide-muted">Zeile <code class="font-mono">i = 0..hoehe-1</code>: <code class="font-mono text-ide-blue">i</code> Leerzeichen links, Zeile 0 hat <code class="font-mono text-ide-green">2*hoehe - 1</code> Sterne, letzte Zeile nur <code class="font-mono">*</code>, dazwischen <code class="font-mono">*</code> + <code class="font-mono">2*(hoehe - i) - 3</code> Leerzeichen + <code class="font-mono">*</code>. <strong>Kein</strong> Leerzeichen rechts und <strong>kein</strong> abschließendes <code class="font-mono">\\n</code>!</p>
      </div>`,
    generate: (h) => {
      const lines = [];
      for (let i = 0; i < h; i++) {
        let s = ' '.repeat(i);
        if (i === 0) {
          s += '*'.repeat(2 * h - 1);
        } else if (i === h - 1) {
          s += '*';
        } else {
          s += '*' + ' '.repeat(2 * (h - i) - 3) + '*';
        }
        lines.push(s);
      }
      return lines.join('\n');
    },
    code: `public static String dreieck(int hoehe) {
    if (hoehe <= 0) return "";
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < hoehe; i++) {
        for (int s = 0; s < i; s++) sb.append(" ");
        if (i == 0) {
            for (int k = 0; k < 2 * hoehe - 1; k++) sb.append("*");
        } else if (i == hoehe - 1) {
            sb.append("*");
        } else {
            sb.append("*");
            for (int m = 0; m < 2 * (hoehe - i) - 3; m++) sb.append(" ");
            sb.append("*");
        }
        if (i < hoehe - 1) sb.append("\\n");
    }
    return sb.toString();
}`
  },
  {
    id: 'mp2-padding',
    label: 'Miniprojekt 2 (++1* / +++1**)',
    badge: 'Miniprojekt 2',
    formulaHtml: `
      <div class="space-y-1.5">
        <div class="font-bold text-white">Geheimnis der Miniprojekt-2-Pyramide: Erst Gauß-Summe p berechnen!</div>
        <p>Die höchste Zahl ist <code class="font-mono text-ide-cyan">p = 1 + 2 + ... + hoehe</code> (= <code class="font-mono text-ide-blue">hoehe * (hoehe + 1) / 2</code>):</p>
        <ul class="list-disc pl-4 space-y-0.5 text-ide-muted">
          <li><strong class="text-white">Fall 1 (<code class="font-mono">p &lt;= 99</code>, Höhe ≤ 13):</strong> Blockbreite 4 (<code class="font-mono text-ide-green">++1*</code> bis 9, <code class="font-mono text-ide-green">+10*</code> ab 10), Einrückung <code class="font-mono text-ide-blue">(hoehe - i) * 2</code>.</li>
          <li><strong class="text-white">Fall 2 (<code class="font-mono">p &gt;= 100</code>, Höhe ≥ 14):</strong> Blockbreite 6 (<code class="font-mono text-ide-green">+++1**</code> bis 9, <code class="font-mono text-ide-green">++10**</code> bis 99, <code class="font-mono text-ide-green">++100*</code> ab 100), Einrückung <code class="font-mono text-ide-blue">(hoehe - i) * 3</code>.</li>
        </ul>
      </div>`,
    generate: (h) => {
      let p = 0;
      for (let i = 1; i <= h; i++) p += i;
      const lines = [];
      let n = 0;
      if (p <= 99) {
        for (let i = 1; i <= h; i++) {
          let line = ' '.repeat((h - i) * 2);
          for (let j = 1; j <= i; j++) {
            n++;
            line += n <= 9 ? `++${n}*` : `+${n}*`;
          }
          lines.push(line);
        }
      } else {
        for (let i = 1; i <= h; i++) {
          let line = ' '.repeat((h - i) * 3);
          for (let j = 1; j <= i; j++) {
            n++;
            if (n <= 9) line += `+++${n}**`;
            else if (n <= 99) line += `++${n}**`;
            else line += `++${n}*`;
          }
          lines.push(line);
        }
      }
      return lines.join('\n');
    },
    code: `public static void druckeZahlenPyramide(int a) {
    int p = a * (a + 1) / 2;
    int n = 0;
    if (p <= 99) {
        for (int i = 1; i <= a; i++) {
            for (int y = 0; y < (a - i) * 2; y++) System.out.print(" ");
            for (int j = 0; j < i; j++) {
                n++;
                if (n <= 9) System.out.print("++" + n + "*");
                else        System.out.print("+" + n + "*");
            }
            System.out.println();
        }
    } else {
        for (int i = 1; i <= a; i++) {
            for (int y = 0; y < (a - i) * 3; y++) System.out.print(" ");
            for (int j = 0; j < i; j++) {
                n++;
                if (n <= 9)       System.out.print("+++" + n + "**");
                else if (n <= 99) System.out.print("++" + n + "**");
                else              System.out.print("++" + n + "*");
            }
            System.out.println();
        }
    }
}`
  },
  {
    id: 'palindrom-num',
    label: 'Zahlen-Palindrom (12321)',
    badge: '3 Schleifen',
    formulaHtml: `<div><strong class="text-white">3 Schleifen pro Zeile:</strong> (1) <code class="font-mono text-ide-cyan">hoehe - i</code> Leerzeichen, (2) aufsteigend <code class="font-mono text-ide-green">1..i</code>, (3) absteigend <code class="font-mono text-ide-green">(i-1)..1</code>.</div>`,
    generate: (h) => {
      const cap = Math.min(h, 9);
      const lines = [];
      for (let i = 1; i <= cap; i++) {
        let s = ' '.repeat(cap - i);
        for (let j = 1; j <= i; j++) s += j;
        for (let j = i - 1; j >= 1; j--) s += j;
        lines.push(s);
      }
      return lines.join('\n');
    },
    code: `public static void zahlenPalindromPyramide(int hoehe) {
    for (int i = 1; i <= hoehe; i++) {
        for (int l = 1; l <= hoehe - i; l++) System.out.print(" ");
        for (int j = 1; j <= i; j++) System.out.print(j);
        for (int j = i - 1; j >= 1; j--) System.out.print(j);
        System.out.println();
    }
}`
  },
  {
    id: 'hollow-diamond',
    label: 'Hohle Raute',
    badge: '2 Hälften',
    formulaHtml: `<div><strong class="text-white">Obere Hälfte (1..hoehe) + untere Hälfte (hoehe-1..1):</strong> Randbedingung <code class="font-mono text-ide-green">j == 1 || j == 2 * i - 1</code>.</div>`,
    generate: (h) => {
      const lines = [];
      const row = (i) => {
        let s = ' '.repeat(h - i);
        for (let j = 1; j <= 2 * i - 1; j++) s += (j === 1 || j === 2 * i - 1) ? '*' : ' ';
        return s;
      };
      for (let i = 1; i <= h; i++) lines.push(row(i));
      for (let i = h - 1; i >= 1; i--) lines.push(row(i));
      return lines.join('\n');
    },
    code: `public static void rauteHohl(int hoehe) {
    for (int i = 1; i <= hoehe; i++) {
        for (int l = 1; l <= hoehe - i; l++) System.out.print(" ");
        for (int j = 1; j <= 2 * i - 1; j++) {
            System.out.print((j == 1 || j == 2 * i - 1) ? "*" : " ");
        }
        System.out.println();
    }
    for (int i = hoehe - 1; i >= 1; i--) {
        for (int l = 1; l <= hoehe - i; l++) System.out.print(" ");
        for (int j = 1; j <= 2 * i - 1; j++) {
            System.out.print((j == 1 || j == 2 * i - 1) ? "*" : " ");
        }
        System.out.println();
    }
}`
  },
  {
    id: 'hourglass',
    label: 'Sanduhr',
    badge: 'Verkehrt + Normal',
    formulaHtml: `<div><strong class="text-white">Oben abnehmend (<code class="font-mono">hoehe..1</code>), unten zunehmend ab <code class="font-mono">2..hoehe</code></strong> (Spitze nicht doppelt!).</div>`,
    generate: (h) => {
      const lines = [];
      for (let i = h; i >= 1; i--) lines.push(' '.repeat(h - i) + '*'.repeat(2 * i - 1));
      for (let i = 2; i <= h; i++) lines.push(' '.repeat(h - i) + '*'.repeat(2 * i - 1));
      return lines.join('\n');
    },
    code: `public static void sanduhr(int hoehe) {
    for (int i = hoehe; i >= 1; i--) {
        for (int l = 1; l <= hoehe - i; l++) System.out.print(" ");
        for (int j = 1; j <= 2 * i - 1; j++) System.out.print("*");
        System.out.println();
    }
    for (int i = 2; i <= hoehe; i++) {
        for (int l = 1; l <= hoehe - i; l++) System.out.print(" ");
        for (int j = 1; j <= 2 * i - 1; j++) System.out.print("*");
        System.out.println();
    }
}`
  },
  {
    id: 'alternating',
    label: 'Wechselmuster (*+*)',
    badge: 'Modulo % 2',
    formulaHtml: `<div><strong class="text-white">Wechselzeichen:</strong> <code class="font-mono text-ide-green">j % 2 == 1 ? "*" : "+"</code> (Schachbrett über Zeilen: <code class="font-mono text-ide-blue">(i + j) % 2 == 0</code>).</div>`,
    generate: (h) => {
      const lines = [];
      for (let i = 1; i <= h; i++) {
        let s = ' '.repeat(h - i);
        for (let j = 1; j <= 2 * i - 1; j++) s += (j % 2 === 1) ? '*' : '+';
        lines.push(s);
      }
      return lines.join('\n');
    },
    code: `public static void pyramideWechselnd(int hoehe) {
    for (int i = 1; i <= hoehe; i++) {
        for (int l = 1; l <= hoehe - i; l++) System.out.print(" ");
        for (int j = 1; j <= 2 * i - 1; j++) {
            System.out.print(j % 2 == 1 ? "*" : "+");
        }
        System.out.println();
    }
}`
  }
];

const CHEATSHEET_CARDS = [
  {
    id: 'cs-testat-wording',
    badge: 'Wording-Fallen',
    badgeColor: 'red',
    title: 'Testat-Wording & versteckte Kniffe (aus echtem Testat II)',
    htmlBefore: `<ul class="list-disc pl-4 space-y-1 text-xs text-ide-muted mb-3">
      <li><strong class="text-white"><code class="font-mono text-ide-cyan">return</code> vs. <code class="font-mono">System.out.println</code>:</strong> Bei Methoden mit Rückgabetyp (<code class="font-mono">int</code>, <code class="font-mono">String</code>) niemals direkt drucken — auch Muster wie <code class="font-mono">dreieck(int hoehe)</code> verlangen oft <code class="font-mono">return String</code> mit <code class="font-mono">\\n</code>!</li>
      <li><strong class="text-white">Sichtbare Leerzeichen (<code class="font-mono">␣</code>):</strong> Tabellen mit <code class="font-mono">␣</code> zeigen exakt, wo Leerzeichen stehen: links einrücken, <strong>KEINE</strong> Leerzeichen rechts nach dem letzten <code class="font-mono">*</code> und <strong>KEIN</strong> abschließendes <code class="font-mono">\\n</code> nach der letzten Zeile.</li>
      <li><strong class="text-white">Einstellige Zahl bei Erste+Letzte Ziffer:</strong> Bei <code class="font-mono">5</code> ist die erste UND letzte Ziffer <code class="font-mono">5</code> → <code class="font-mono">5 + 5 = 10</code> (nicht <code class="font-mono">5</code>!).</li>
      <li><strong class="text-white"><code class="font-mono">char</code> vs. <code class="font-mono">String</code> ("Buchstabe"):</strong> <code class="font-mono">char</code> immer mit <code class="font-mono">==</code> vergleichen (<code class="font-mono">text.charAt(i) == buchstabe</code>), nicht mit <code class="font-mono">.equals()</code>.</li>
      <li><strong class="text-white"><code class="font-mono">.length()</code> vs. <code class="font-mono">.length</code>:</strong> Bei <code class="font-mono">String</code> mit Klammern (<code class="font-mono">text.length()</code>) und Schleife <code class="font-mono">i &lt; text.length()</code>; bei Arrays ohne Klammern (<code class="font-mono">arr.length</code>).</li>
      <li><strong class="text-white">Inklusive Grenzen <code class="font-mono">1..n</code>:</strong> „erste n Zahlen“ bedeutet <code class="font-mono">i = 1; i &lt;= n</code> (inklusive <code class="font-mono">n</code>!).</li>
    </ul>`,
    code: `// 1. return String ohne trailing spaces / trailing \\n:
if (i < hoehe - 1) sb.append("\\n");

// 2. Erste + letzte Ziffer (5 -> 10):
int letzte = n % 10;
int erste = n;
while (erste >= 10) erste /= 10;
return erste + letzte;

// 3. char-Vergleich im String:
for (int i = 0; i < text.length(); i++) {
    if (text.charAt(i) == buchstabe) count++;
}`
  },
  {
    id: 'cs-t1',
    badge: 'Testat 1',
    badgeColor: 'green',
    title: 'Scanner, Formeln & if/else-Bereiche',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3">Wichtig für JACK: <strong>Immer nur EIN Scanner-Objekt</strong> in <code class="font-mono text-ide-cyan">main()</code> anlegen! Bei Ganzzahl-Division auf <code class="font-mono text-ide-yellow">4.0 / 3.0</code> achten (sonst ergibt <code class="font-mono">4 / 3 == 1</code>).</p>`,
    code: `import java.util.Scanner;

public class Testat1Muster {
    public static void main(String[] args) {
        Scanner scanakin = new Scanner(System.in);
        double gewicht = scanakin.nextDouble();
        double groesse = scanakin.nextDouble();
        double bmi = gewicht / (groesse * groesse);

        if (bmi < 18.5)      System.out.println("Untergewicht");
        else if (bmi < 25.0) System.out.println("Normalgewicht");
        else                 System.out.println("Uebergewicht");
        scanakin.close();
    }
}`
  },
  {
    id: 'cs-t1-char',
    badge: 'Testat 1 & 2 · Scanner',
    badgeColor: 'green',
    title: 'char mit Scanner einlesen & Buchstaben zählen',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3"><strong>Wichtig:</strong> <code class="font-mono text-ide-red">Scanner</code> hat <strong>kein</strong> <code class="font-mono">nextChar()</code>! Erst als <code class="font-mono text-ide-cyan">String</code> einlesen, dann mit <code class="font-mono text-ide-blue">.charAt(0)</code> den <code class="font-mono">char</code> herausholen.</p>`,
    code: `Scanner sc = new Scanner(System.in);
String wort = sc.next();            // oder sc.nextLine()
String buchstabeStr = sc.next();    // erst als String einlesen!
char ziel = buchstabeStr.charAt(0); // dann char herausziehen

int count = 0;
for (int i = 0; i < wort.length(); i++) {
    if (wort.charAt(i) == ziel) count++; // char mit == vergleichen!
}

// Achtung: Nach sc.nextInt() / sc.nextDouble() bleibt ein \\n im Puffer!
// Vor sc.nextLine() einmal sc.nextLine(); zum Leeren aufrufen.`
  },
  {
    id: 'cs-t2-ziffern',
    badge: 'Testat 2 · Ziffern',
    badgeColor: 'blue',
    title: 'Erste & letzte Ziffer addieren (2 Wege)',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3"><code class="font-mono text-ide-blue">'5' - '0' == 5</code> · Beide Wege liefern dasselbe Ergebnis.</p>`,
    code: `// === Weg 1: Über String & charAt ===
public static int addiereErsteUndLetzte(int n) {
    String s = "" + Math.abs(n);
    return (s.charAt(0) - '0') + (s.charAt(s.length() - 1) - '0');
}

// === Weg 2: Rein mathematisch mit % 10 und while ===
public static int addiereErsteUndLetzteMath(int n) {
    n = Math.abs(n);
    int letzte = n % 10;
    while (n >= 10) n /= 10;
    return n + letzte;
}`
  },
  {
    id: 'cs-t2-palindrom',
    badge: 'Testat 2 · Strings',
    badgeColor: 'blue',
    title: 'Palindrom prüfen (2 Wege)',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3"><code class="font-mono text-ide-green">char</code> mit <code class="font-mono">==</code> vergleichen, <code class="font-mono text-ide-green">String</code> immer mit <code class="font-mono">.equalsIgnoreCase()</code>.</p>`,
    code: `// === Weg 1: String rückwärts bauen ===
public static boolean istPalindrom(String text) {
    text = text.replace(" ", "");
    String rev = "";
    for (int i = text.length() - 1; i >= 0; i--) rev += text.charAt(i);
    return text.equalsIgnoreCase(rev);
}

// === Weg 2: Zwei-Zeiger (ohne neuen String) ===
public static boolean istPalindromZeiger(String text) {
    String s = text.replace(" ", "").toLowerCase();
    for (int l = 0, r = s.length() - 1; l < r; l++, r--) {
        if (s.charAt(l) != s.charAt(r)) return false;
    }
    return true;
}`
  },
  {
    id: 'cs-t3-2d',
    badge: 'Testat 3 · 2D-Arrays',
    badgeColor: 'purple',
    title: '2D-Array: Zeile mit Max-Summe (2 Wege)',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3">Zeilenweise summieren und das beste <code class="font-mono text-ide-cyan">int[]</code> merken.</p>`,
    code: `// === Weg 1: Klassische Index-Schleifen ===
public static int[] findeReiheMitMaxSumme(int[][] a) {
    int maxSumme = Integer.MIN_VALUE;
    int[] best = null;
    for (int i = 0; i < a.length; i++) {
        int summe = 0;
        for (int j = 0; j < a[i].length; j++) summe += a[i][j];
        if (summe > maxSumme) { maxSumme = summe; best = a[i]; }
    }
    return best;
}

// === Weg 2: Kompakte for-each-Schleifen ===
public static int[] findeReiheMitMaxSummeForEach(int[][] a) {
    int maxSumme = Integer.MIN_VALUE;
    int[] best = null;
    for (int[] zeile : a) {
        int summe = 0;
        for (int wert : zeile) summe += wert;
        if (summe > maxSumme) { maxSumme = summe; best = zeile; }
    }
    return best;
}`
  },
  {
    id: 'cs-t3-rek',
    badge: 'Testat 3 · Rekursion',
    badgeColor: 'purple',
    title: 'Quersumme: Rekursiv vs. Iterativ',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3">Bei Rekursion immer zuerst den <strong>Basisfall</strong> (<code class="font-mono">n == 0</code>) prüfen.</p>`,
    code: `// === Weg 1: Rekursiv ===
public static int quersummeRek(int n) {
    if (n == 0) return 0;
    return (n % 10) + quersummeRek(n / 10);
}

// === Weg 2: Iterativ mit while ===
public static int quersummeIter(int n) {
    int sum = 0;
    while (n > 0) { sum += n % 10; n /= 10; }
    return sum;
}`
  },
  {
    id: 'cs-t4-oop',
    badge: 'Testat 4 · Vererbung',
    badgeColor: 'yellow',
    title: 'OOP: Vererbung mit extends & super()',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3"><code class="font-mono text-ide-green">super(...)</code> muss immer die erste Anweisung im Konstruktor der Unterklasse sein.</p>`,
    code: `public class Artikel {
    protected String name;
    protected double preis;
    public Artikel(String name, double preis) {
        this.name = name;
        this.preis = preis;
    }
    public double getPreis() { return this.preis; }
}

class Getraenk extends Artikel {
    private double pfand;
    public Getraenk(String name, double preis, double pfand) {
        super(name, preis);
        this.pfand = pfand;
    }
}`
  },
  {
    id: 'cs-t4-array',
    badge: 'Testat 4 · Arrays',
    badgeColor: 'yellow',
    title: 'Objekt-Array vergrößern ohne ArrayList (2 Wege)',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3">Wenn <code class="font-mono">ArrayList</code> verboten ist (MP4 / Klausur).</p>`,
    code: `// === Weg 1: Manuelles Kopieren ===
Artikel[] neu = new Artikel[alt.length + 1];
for (int i = 0; i < alt.length; i++) neu[i] = alt[i];
neu[alt.length] = neuerArtikel;

// === Weg 2: Arrays.copyOf ===
Artikel[] neu2 = java.util.Arrays.copyOf(alt, alt.length + 1);
neu2[alt.length] = neuerArtikel;`
  },
  {
    id: 'cs-jack',
    badge: 'JACK-Checkliste',
    badgeColor: 'red',
    title: 'Die 5 häufigsten JACK-Punktabzüge vermeiden',
    fullWidth: true,
    htmlBefore: `
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
        <div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-red block mb-1">1. Zwei Scanner</strong>Nie zwei <code class="font-mono">new Scanner(System.in)</code> anlegen – JACK bricht sonst ab!</div>
        <div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-yellow block mb-1">2. Signaturen</strong>Methodennamen, Parameter &amp; Rückgabetyp niemals verändern.</div>
        <div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-blue block mb-1">3. Original-Array</strong>Bei Kopier-Aufgaben (<code class="font-mono">deleteElements</code>) Originalarray nicht verändern!</div>
        <div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-purple block mb-1">4. ArrayList-Verbot</strong>Wenn echte Arrays gefordert sind (MP4, Klausur), kein <code class="font-mono">ArrayList</code> nutzen.</div>
        <div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-green block mb-1">5. Return vs. Print</strong>In Methoden (auch bei Pyramiden als <code class="font-mono">String</code>!) Werte per <code class="font-mono">return</code> zurückgeben, nicht nur per <code class="font-mono">println</code> ausgeben.</div>
      </div>`,
    code: `public double berechneMwst() {
    double satz = (this.mwstsatz > 1.0) ? (this.mwstsatz / 100.0) : this.mwstsatz;
    double mwst = this.preis - (this.preis / (1.0 + satz));
    return Math.round(mwst * 100.0) / 100.0;
}`
  }
];
