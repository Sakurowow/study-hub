/* =========================================================================
   SUBJECTS/SOOP/CHEATSHEET.JS — PYRAMIDEN & KOMPLETT-LERNZETTEL (SEM. 1)
   ========================================================================= */

const COMPLEX_PYRAMIDS = [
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
    id: 'cs-t2',
    badge: 'Testat 2',
    badgeColor: 'blue',
    title: 'Methoden, Ziffern, Buchstaben & Palindrome',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3"><code class="font-mono text-ide-blue">'5' - '0' == 5</code> · <code class="font-mono text-ide-green">char</code> mit <code class="font-mono">==</code> vergleichen, <code class="font-mono text-ide-green">String</code> immer mit <code class="font-mono">.equals()</code> / <code class="font-mono">.equalsIgnoreCase()</code>.</p>`,
    code: `public static int addiereErsteUndLetzte(int n) {
    String s = "" + Math.abs(n);
    return (s.charAt(0) - '0') + (s.charAt(s.length() - 1) - '0');
}

public static boolean istPalindrom(String text) {
    text = text.replace(" ", "");
    String rev = "";
    for (int i = text.length() - 1; i >= 0; i--) rev += text.charAt(i);
    return text.equalsIgnoreCase(rev);
}`
  },
  {
    id: 'cs-t3',
    badge: 'Testat 3',
    badgeColor: 'purple',
    title: '1D- & 2D-Arrays + Rekursion',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3">Typische Testat-3-Aufgaben: Vektor-Addition, erste Position suchen (-1 falls nicht da), Zeile mit Max-Summe im 2D-Array, aufsteigend sortiert prüfen &amp; Rekursion mit Abbruchbedingung.</p>`,
    code: `public static int[] findeReiheMitMaxSumme(int[][] a) {
    int maxSumme = Integer.MIN_VALUE;
    int[] best = null;
    for (int i = 0; i < a.length; i++) {
        int summe = 0;
        for (int j = 0; j < a[i].length; j++) summe += a[i][j];
        if (summe > maxSumme) {
            maxSumme = summe;
            best = a[i];
        }
    }
    return best;
}

public static int quersummeRek(int n) {
    if (n == 0) return 0;
    return (n % 10) + quersummeRek(n / 10);
}`
  },
  {
    id: 'cs-t4',
    badge: 'Testat 4 & Klausur',
    badgeColor: 'yellow',
    title: 'OOP, Vererbung, super() & Objekt-Arrays',
    htmlBefore: `<p class="text-xs text-ide-muted mb-3">In Miniprojekt 4 &amp; Klausuren oft gefordert: <strong>echte Arrays statt ArrayList</strong> vergrößern (<code class="font-mono text-ide-cyan">Arrays.copyOf</code> oder manuelles Kopieren) und Vererbung mit <code class="font-mono text-ide-green">extends</code> + <code class="font-mono text-ide-green">super(...)</code>.</p>`,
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
        <div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-green block mb-1">5. Return vs. Print</strong>In Bank-/Rechnungs-Methoden Werte per <code class="font-mono">return</code> zurückgeben, nicht nur ausgeben.</div>
      </div>`,
    code: `public double berechneMwst() {
    double satz = (this.mwstsatz > 1.0) ? (this.mwstsatz / 100.0) : this.mwstsatz;
    double mwst = this.preis - (this.preis / (1.0 + satz));
    return Math.round(mwst * 100.0) / 100.0;
}`
  }
];
