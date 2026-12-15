/* =========================================================================
   SUBJECTS/SOOP/PROBEKLAUSUREN.JS — 20 PROBEKLAUSUREN (SCHWIERIGKEIT 1 - 10)
   ========================================================================= */

const KONTO_PROVIDED_CODE = `
class Konto {
    private int nummer;
    private double guthaben;
    private double dispo;
    private static int nextNumber = 1;
    public Konto() { this(0.0, 0.0); }
    public Konto(double guthaben, double dispo) {
        this.guthaben = guthaben;
        this.dispo = dispo;
        this.nummer = Konto.nextNumber;
        Konto.nextNumber++;
    }
    public static void resetCounter() { Konto.nextNumber = 1; }
    public int getNummer() { return this.nummer; }
    public double getGuthaben() { return this.guthaben; }
    public double getDispo() { return this.dispo; }
    public double zubuchen(double betrag) { this.guthaben += betrag; return this.guthaben; }
    public double abbuchen(double betrag) {
        if (this.guthaben + this.dispo >= betrag) this.guthaben -= betrag;
        return this.guthaben;
    }
    public String toString() {
        return String.format("[%2d]: %10.2f (%4.0f)%n", this.nummer, this.guthaben, this.dispo);
    }
}
`;

const ZEICHENZAEHLER_ORIGINAL = {
  id: 'klausur-zeichenzaehler-original',
  className: 'Zeichenzaehler',
  methodName: 'zaehleZeichen',
  returnType: 'int',
  mode: 'method',
  difficulty: 'Leicht',
  difficultyLevel: 1,
  type: 'code',
  sourceRef: 'Probeklausur (Richter) · Aufgabe 3 (Zeichenzaehler.java)',
  examRelevance: 'high',
  signature: 'public static int zaehleZeichen(String s, char c)',
  title: 'Aufgabe 3 (Original-Probeklausur): Zeichenzaehler',
  description: 'Vervollständige in der Klasse Zeichenzaehler die Methode zaehleZeichen(String s, char c). Sie gibt zurück, wie häufig das Zeichen c exakt in s vorkommt.',
  mainRequirement: 'Nutze main() zum Testen ("Hallo Welt", \'l\' -> 3; "Heute scheint die Sonne", \'s\' -> 1).',
  hint: 'Schleife i = 0..s.length()-1 und if (s.charAt(i) == c) count++;.',
  hints: [
    'Initialisiere int count = 0; vor der Schleife.',
    'Durchlaufe s mit for (int i = 0; i < s.length(); i++) und vergleiche s.charAt(i) == c.',
    'Exakter Vergleich (Case-Sensitive): Groß- und Kleinbuchstaben nicht zusammenzählen.'
  ],
  workedSolution: '1. Zähler int count = 0 anlegen.\n2. Mit for (int i = 0; i < s.length(); i++) jedes Zeichen prüfen.\n3. Bei s.charAt(i) == c den Zähler erhöhen.\n4. count zurückgeben.',
  commonMistakes: [
    's.length() als Attribut s.length ohne Klammern geschrieben.',
    'Case-Insensitive verglichen (toLowerCase), obwohl exakt verlangt ist.',
    'Ergebnis per System.out.println ausgegeben statt per return zurückgeliefert.'
  ],
  tags: ['Klausur', 'Strings', 'Schleifen', 'Methoden'],
  exampleStdin: 'Hallo Welt\nl',
  template: `public class Zeichenzaehler {\n    public static int zaehleZeichen(String s, char c) {\n        // Lösung hier\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(zaehleZeichen("Hallo Welt", 'l'));\n        System.out.println(zaehleZeichen("Heute scheint die Sonne", 's'));\n    }\n}`,
  solution: `public class Zeichenzaehler {\n    public static int zaehleZeichen(String s, char c) {\n        int count = 0;\n        for (int i = 0; i < s.length(); i++) {\n            if (s.charAt(i) == c) count++;\n        }\n        return count;\n    }\n    public static void main(String[] args) {\n        System.out.println(zaehleZeichen("Hallo Welt", 'l'));\n        System.out.println(zaehleZeichen("Heute scheint die Sonne", 's'));\n    }\n}`,
  tests: [
    { args: ['Hallo Welt', 'l'], expected: 3, visible: true },
    { args: ['Heute scheint die Sonne', 's'], expected: 1, visible: true },
    { args: ['Java', 'x'], expected: 0, visible: false },
  ],
  mainTests: []
};

const BANK_TASK_ORIGINAL = {
  id: 'klausur-bank-original',
  className: 'Bank',
  mode: 'harness',
  difficulty: 'Schwer',
  difficultyLevel: 3,
  type: 'code',
  sourceRef: 'Probeklausur (Richter) · Aufgabe 4 (Bank.java & Guthabenkonto.java)',
  examRelevance: 'high',
  forbidArrayList: true,
  providedCode: KONTO_PROVIDED_CODE,
  signature: 'class Bank (toString, getKonto, ueberweisen, bilanzsumme, abrechnen, risikoKonten) + class Guthabenkonto extends Konto',
  title: 'Aufgabe 4 (Original-Probeklausur): Bank & Guthabenkonto',
  description: 'Die Klasse Konto ist bereits bereitgestellt (getNummer, getGuthaben, getDispo, zubuchen, abbuchen, toString).\nImplementiere in Bank:\na) toString(): alle Konten untereinander\nb) getKonto(int nummer): Konto-Objekt oder null\nc) ueberweisen(int sender, int empfaenger, double betrag): boolean\nd) bilanzsumme(): Summe aller Guthaben\ne) abrechnen(): +2% bei positivem, -10% bei negativem Guthaben\nf) risikoKonten(): Konto[] mit negativem Guthaben & mehr als halbem Dispo ausgeschöpft\ng) Guthabenkonto extends Konto (Dispo immer 0).',
  mainRequirement: 'ACHTUNG wie in der Klausur: Methoden geben Ergebnisse per return zurück (nichts ausgeben!). Keine ArrayList nutzen!',
  hint: 'Für ueberweisen: prüfe ob sender != null, empfaenger != null und sender.getGuthaben() + sender.getDispo() >= betrag. Für risikoKonten: g < 0 && (-g) > k.getDispo() / 2.0.',
  hints: [
    'In ueberweisen(sender, empfaenger, betrag) zuerst getKonto() für beide Nummern aufrufen und auf != null prüfen.',
    'In abrechnen() bei negativem Guthaben g < 0 den Zinsbetrag (-g) * 0.10 abbuchen.',
    'In risikoKonten() zuerst zählen oder ein temporäres Konto[] anlegen und mit Arrays.copyOf(tmp, c) exakt zuschneiden (keine ArrayList!).'
  ],
  workedSolution: '1. getKonto sucht linear über this.konten und liefert null falls nicht gefunden.\n2. ueberweisen prüft s != null && e != null && betrag >= 0 && s.getGuthaben() + s.getDispo() >= betrag.\n3. abrechnen verzweigt nach g > 0 (+2% zubuchen) vs. g < 0 (10% von -g abbuchen).\n4. risikoKonten filtert g < 0 && (-g) > dispo / 2.0 in ein passgenaues Konto[].\n5. Guthabenkonto ruft super(guthaben, 0.0) auf.',
  commonMistakes: [
    'ArrayList verwendet (in SOOP-Klausur ausdrücklich verboten!).',
    'NullPointerException in ueberweisen wenn getKonto(...) null liefert.',
    'Vorzeichenfehler in risikoKonten: g < 0, daher ist -g der ausgeschöpfte Betrag.',
    'super(guthaben, 0.0) in Guthabenkonto vergessen.'
  ],
  tags: ['Klausur', 'OOP', 'Vererbung', 'Arrays'],
  exampleStdin: '',
  template: `import java.util.Arrays;\n\npublic class Bank {\n    Konto[] konten;\n    public Bank() { this.konten = new Konto[0]; }\n    public Bank(Konto[] konten) { this.konten = konten; }\n\n    public String toString() { return ""; }\n    public Konto getKonto(int nummer) { return null; }\n    public boolean ueberweisen(int sender, int empfaenger, double betrag) { return false; }\n    public double bilanzsumme() { return 0.0; }\n    public void abrechnen() {}\n    public Konto[] risikoKonten() { return new Konto[0]; }\n}\n\nclass Guthabenkonto extends Konto {\n    public Guthabenkonto() { super(0.0, 0.0); }\n    public Guthabenkonto(double guthaben) { super(guthaben, 0.0); }\n}`,
  solution: `import java.util.Arrays;\n\npublic class Bank {\n    Konto[] konten;\n    public Bank() { this.konten = new Konto[0]; }\n    public Bank(Konto[] konten) { this.konten = konten; }\n\n    public String toString() {\n        String s = "";\n        for (int i = 0; i < this.konten.length; i++) s += this.konten[i].toString();\n        return s;\n    }\n    public Konto getKonto(int nummer) {\n        for (int i = 0; i < this.konten.length; i++) {\n            if (this.konten[i].getNummer() == nummer) return this.konten[i];\n        }\n        return null;\n    }\n    public boolean ueberweisen(int sender, int empfaenger, double betrag) {\n        Konto s = getKonto(sender);\n        Konto e = getKonto(empfaenger);\n        if (s == null || e == null || betrag < 0) return false;\n        if (s.getGuthaben() + s.getDispo() >= betrag) {\n            s.abbuchen(betrag);\n            e.zubuchen(betrag);\n            return true;\n        }\n        return false;\n    }\n    public double bilanzsumme() {\n        double sum = 0.0;\n        for (int i = 0; i < this.konten.length; i++) sum += this.konten[i].getGuthaben();\n        return sum;\n    }\n    public void abrechnen() {\n        for (int i = 0; i < this.konten.length; i++) {\n            double g = this.konten[i].getGuthaben();\n            if (g > 0) this.konten[i].zubuchen(g * 0.02);\n            else if (g < 0) this.konten[i].abbuchen((-g) * 0.10);\n        }\n    }\n    public Konto[] risikoKonten() {\n        Konto[] tmp = new Konto[this.konten.length];\n        int c = 0;\n        for (int i = 0; i < this.konten.length; i++) {\n            double g = this.konten[i].getGuthaben();\n            if (g < 0 && (-g) > this.konten[i].getDispo() / 2.0) tmp[c++] = this.konten[i];\n        }\n        return Arrays.copyOf(tmp, c);\n    }\n}\n\nclass Guthabenkonto extends Konto {\n    public Guthabenkonto() { super(0.0, 0.0); }\n    public Guthabenkonto(double guthaben) { super(guthaben, 0.0); }\n}`,
  harnessTests: [
    { name: 'getKonto(3) findet Konto 3, getKonto(999) == null', fn: c => {
      c.Konto.resetCounter();
      const b = new c.Bank([new c.Konto(), new c.Konto(2000,500), new c.Konto(100,0)]);
      return b.getKonto(3) !== null && b.getKonto(3).getGuthaben() === 100 && b.getKonto(999) === null;
    } },
    { name: 'ueberweisen(4, 2, 350) erfolgreich & bilanzsumme() == 2900', fn: c => {
      c.Konto.resetCounter();
      const b = new c.Bank([new c.Konto(), new c.Konto(2000,500), new c.Konto(100,0), new c.Konto(-200,1000), new c.Konto(1000,500)]);
      const ok = b.ueberweisen(4, 2, 350);
      return ok && Math.abs(b.getKonto(2).getGuthaben() - 2350) < 0.01 && Math.abs(b.getKonto(4).getGuthaben() - (-550)) < 0.01 && Math.abs(b.bilanzsumme() - 2900) < 0.01;
    } },
    { name: 'abrechnen() + risikoKonten() erkennt Konto 4 (-605 bei Dispo 1000)', fn: c => {
      c.Konto.resetCounter();
      const b = new c.Bank([new c.Konto(), new c.Konto(2350,500), new c.Konto(1300,0), new c.Konto(-550,1000), new c.Konto(1000,500)]);
      b.abrechnen();
      const rk = b.risikoKonten();
      return Math.abs(b.bilanzsumme() - 4138) < 0.1 && rk.length === 1 && rk[0].getNummer() === 4;
    } },
    { name: 'Guthabenkonto erbt von Konto mit Dispo 0', fn: c => {
      const g = new c.Guthabenkonto(50);
      return (g instanceof c.Konto) && g.getDispo() === 0 && g.getGuthaben() === 50;
    } },
  ]
};

function renameClassInCode(code, oldName, newName) {
  if (!code || !oldName || !newName || oldName === newName) return code;
  const escaped = oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return code.replace(new RegExp(`(\\b(?:public\\s+)?class\\s+)${escaped}\\b`, 'g'), `$1${newName}`);
}

function build20Probeklausuren() {
  const t1 = EXERCISES.filter(e => e.section === 'testat1');
  const t2 = EXERCISES.filter(e => e.section === 'testat2');
  const t3 = EXERCISES.filter(e => e.section === 'testat3');
  const t4 = EXERCISES.filter(e => e.section === 'testat4');
  const kl = EXERCISES.filter(e => e.section === 'klausur');

  const pick = (arr, idx, num) => {
    const src = arr[idx % arr.length];
    if (src.mode === 'harness') return { ...src };
    const newClassName = `Aufgabe0${num}`;
    return {
      ...src,
      className: newClassName,
      template: renameClassInCode(src.template, src.className, newClassName),
      solution: renameClassInCode(src.solution, src.className, newClassName),
    };
  };

  const specs = [
    { lvl: 1, tag: '1A', title: 'Einstiegs-Klausur A (Grundlagen)', desc: 'Sanfter Einstieg: Notentabelle, Array-Summe, Buchstaben zählen & Zaehler-OOP.', tasks: [pick(kl,0,1), pick(t3,0,2), pick(t2,20,3), pick(t4,0,4)] },
    { lvl: 1, tag: '1B', title: 'Einstiegs-Klausur B (Basis-Mix)', desc: 'Wetter-Status, Vektor-Addition, String umdrehen & Rechteck-OOP.', tasks: [pick(kl,1,1), pick(t3,7,2), pick(t2,30,3), pick(t4,1,4)] },
    { lvl: 2, tag: '2A', title: 'Kompakt-Klausur A', desc: 'BMI-Kategorie, Erste Position im Array, Vokale zählen & Kreis-OOP.', tasks: [pick(t1,19,1), pick(t3,4,2), pick(t2,24,3), pick(t4,2,4)] },
    { lvl: 2, tag: '2B', title: 'Kompakt-Klausur B', desc: 'Schaltjahr, Aufsteigend prüfen, Ziffern addieren & Punkt2D-OOP.', tasks: [pick(t1,20,1), pick(t3,9,2), pick(t2,10,3), pick(t4,3,4)] },
    { lvl: 3, tag: '3A', title: 'Standard-Klausur A', desc: 'Parkgebühr, Werte verdoppeln, Satz-Palindrom & Parkhaus-OOP.', tasks: [pick(t1,26,1), pick(t3,8,2), pick(t2,34,3), pick(t4,4,4)] },
    { lvl: 3, tag: '3B', title: 'Standard-Klausur B', desc: 'Rabattpreis, Array umdrehen, Wörter zählen & Quadrat-Vererbung.', tasks: [pick(t1,24,1), pick(t3,12,2), pick(t2,26,3), pick(t4,6,4)] },
    { lvl: 4, tag: '4A', title: 'Original-Probeklausur (Prof. Richter)', desc: 'Exakter Nachbau der offiziellen Probeklausur: Klausurnoten, ArrayDelete, Zeichenzaehler & Bank/Guthabenkonto!', tasks: [pick(kl,0,1), pick(kl,3,2), ZEICHENZAEHLER_ORIGINAL, BANK_TASK_ORIGINAL] },
    { lvl: 4, tag: '4B', title: 'Original-Probeklausur (Variante)', desc: 'Gleiche Struktur mit Wetter-Status, Gerade filtern, IgnoreCase-Zähler & Bank/Guthabenkonto.', tasks: [pick(kl,1,1), pick(t3,15,2), pick(t2,21,3), BANK_TASK_ORIGINAL] },
    { lvl: 5, tag: '5A', title: 'SOOP Klausur 2024 (Nachbau)', desc: 'Maut berechnen, Bergsteigen (Gesamtanstieg), Parkhaus & Figuren-Vererbung.', tasks: [pick(kl,2,1), pick(kl,5,2), pick(t4,4,3), pick(t4,7,4)] },
    { lvl: 5, tag: '5B', title: 'SOOP Klausur 2025 (Nachbau)', desc: 'Wetter-Klassifikation, Split-Paare, 2D-Max-Position & Figuren-Vererbung.', tasks: [pick(kl,1,1), pick(kl,4,2), pick(t3,28,3), pick(t4,7,4)] },
    { lvl: 6, tag: '6A', title: 'Fortgeschritten A (2D & OOP)', desc: 'LKW-Maut, Bergspitzen zählen, 2D-Zeile mit Max-Summe & Warenkorb (Array).', tasks: [pick(kl,2,1), pick(kl,6,2), pick(t3,21,3), pick(t4,8,4)] },
    { lvl: 6, tag: '6B', title: 'Fortgeschritten B (Rekursion & OOP)', desc: 'Stromtarif, Viererfolge, Quersumme rekursiv & Manager-Vererbung.', tasks: [pick(t1,35,1), pick(t3,14,2), pick(t3,34,3), pick(t4,9,4)] },
    { lvl: 7, tag: '7A', title: 'Prüfungs-Härtetest A', desc: 'Dreieckstyp, Duplikate entfernen, Beide Diagonalen & Bank/Guthabenkonto.', tasks: [pick(t1,25,1), pick(t3,17,2), pick(t3,24,3), BANK_TASK_ORIGINAL] },
    { lvl: 7, tag: '7B', title: 'Prüfungs-Härtetest B', desc: 'Tag->Datum, Quadratzahlen filtern, Spaltensumme Max & Figuren-Polymorphie.', tasks: [pick(t1,34,1), pick(t3,16,2), pick(t3,25,3), pick(t4,7,4)] },
    { lvl: 8, tag: '8A', title: '1,0-Kandidat A (mit Bonus-2D)', desc: 'Steuerbetrag, Steilster Anstieg, Matrix transponieren & Schneckenhaus (Bonus!).', tasks: [pick(t1,37,1), pick(kl,7,2), pick(t3,27,3), pick(kl,8,4)] },
    { lvl: 8, tag: '8B', title: '1,0-Kandidat B (mit Pyramiden-Pfad)', desc: 'Porto, Zweitgrößte Zahl, Symmetrische Matrix & Pyramiden-Pfad-Max (K2025 Bonus!).', tasks: [pick(t1,38,1), pick(t3,18,2), pick(t3,26,3), pick(kl,9,4)] },
    { lvl: 9, tag: '9A', title: 'Master-Klausur A (Vollprogramm)', desc: 'Maut, Bereinigtes Palindrom, Schneckenhaus 2D->1D & Bank/Guthabenkonto.', tasks: [pick(kl,2,1), pick(t2,37,2), pick(kl,8,3), BANK_TASK_ORIGINAL] },
    { lvl: 9, tag: '9B', title: 'Master-Klausur B (Komplex-Mix)', desc: 'Miniprojekt-2-Pyramide, Anagramm, Pyramiden-Pfad & Warenkorb ohne ArrayList.', tasks: [pick(t2,9,1), pick(kl,12,2), pick(kl,9,3), pick(t4,8,4)] },
    { lvl: 10, tag: '10A', title: 'Endboss-Klausur A (Level 10)', desc: 'Alle Klausur-Endgegner vereint: Schneckenhaus, Pyramiden-Pfad, Palindrom rekursiv & Bank/Guthabenkonto.', tasks: [pick(kl,8,1), pick(kl,9,2), pick(t3,37,3), BANK_TASK_ORIGINAL] },
    { lvl: 10, tag: '10B', title: 'Endboss-Klausur B (Level 10)', desc: 'Maut, Längstes Palindrom-Wort, Matrix-Randsumme & Bank + Figuren-Knowhow.', tasks: [pick(kl,2,1), pick(t2,39,2), pick(t3,29,3), BANK_TASK_ORIGINAL] },
  ];

  return specs.map((s, idx) => ({
    id: `klausur-${s.tag.toLowerCase()}`,
    index: idx + 1,
    level: s.lvl,
    tag: s.tag,
    title: s.title,
    description: s.desc,
    timeMinutes: 90,
    examRelevance: 'high',
    aidsBanner: '90 Min · 1 Seite A4 (beidseitig handschriftlich) · Kein ArrayList in Array-Aufgaben!',
    tasks: s.tasks,
  }));
}


function expandProbeklausurenTo40(base20) {
  const t1 = EXERCISES.filter(e => e.section === 'testat1');
  const t2 = EXERCISES.filter(e => e.section === 'testat2');
  const t3 = EXERCISES.filter(e => e.section === 'testat3');
  const t4 = EXERCISES.filter(e => e.section === 'testat4');
  const kl = EXERCISES.filter(e => e.section === 'klausur');
  const pick = (pool, idx, pos) => {
    const src = pool[idx % pool.length];
    if (src.mode === 'harness') {
      return { ...src, id: `kl40-${src.id}-${idx}-${pos}` };
    }
    const newClassName = `Aufgabe0${pos}`;
    return {
      ...src,
      id: `kl40-${src.id}-${idx}-${pos}`,
      className: newClassName,
      template: renameClassInCode(src.template, src.className, newClassName),
      solution: renameClassInCode(src.solution, src.className, newClassName),
    };
  };

  const extras = [
    { lvl: 1, tag: '1C', title: 'Einstiegsklausur C (Basis-Mix)', desc: 'Einfache Berechnungen, Schleifen-Einstieg, Ziffern & String-Basics.', tasks: [pick(t1, 1, 1), pick(t1, 5, 2), pick(t2, 1, 3), pick(t2, 21, 4)] },
    { lvl: 1, tag: '1D', title: 'Einstiegsklausur D (Scanner & Methoden)', desc: 'Methodenaufrufe, if/else, einfache Pyramide & Wortprüfung.', tasks: [pick(t1, 3, 1), pick(t1, 7, 2), pick(t2, 2, 3), pick(t2, 30, 4)] },
    { lvl: 2, tag: '2C', title: 'Grundlagenklausur C (Arrays Start)', desc: 'Verzweigungen, Zeichensuche, 1D-Array-Basis & einfache Klasse.', tasks: [pick(t1, 9, 1), pick(t2, 22, 2), pick(t3, 1, 3), pick(t4, 1, 4)] },
    { lvl: 2, tag: '2D', title: 'Grundlagenklausur D (Schleifen & OOP)', desc: 'Pyramide, Quersumme, Array-Mittelwert & Konstruktoren.', tasks: [pick(t2, 3, 1), pick(t2, 11, 2), pick(t3, 3, 3), pick(t4, 2, 4)] },
    { lvl: 3, tag: '3C', title: 'Aufbauklausur C (Strings & 1D)', desc: 'Fallunterscheidungen, Buchstabenanalyse, Array-Filter & OOP-Basis.', tasks: [pick(t1, 15, 1), pick(t2, 24, 2), pick(t3, 6, 3), pick(t4, 3, 4)] },
    { lvl: 3, tag: '3D', title: 'Aufbauklausur D (Rekursion Start)', desc: 'Ziffernlogik, Palindrom, erste Rekursion & einfache Objekt-Methoden.', tasks: [pick(t2, 13, 1), pick(t2, 32, 2), pick(t3, 30, 3), pick(t4, 4, 4)] },
    { lvl: 4, tag: '4C', title: 'Standardklausur C (Solides Niveau)', desc: 'Tarif-Logik, komplexe Pyramide, 2D-Basis & Klasse mit Array.', tasks: [pick(t1, 22, 1), pick(t2, 5, 2), pick(t3, 20, 3), pick(t4, 5, 4)] },
    { lvl: 4, tag: '4D', title: 'Standardklausur D (Zeichen & Matrizen)', desc: 'Zeichenzähler-Original, Palindrom-Variante, 2D-Summe & Vererbung.', tasks: [ZEICHENZAEHLER_ORIGINAL, pick(t2, 34, 2), pick(t3, 22, 3), pick(t4, 6, 4)] },
    { lvl: 5, tag: '5C', title: 'Klausur-Standard C (Prüfungsnah)', desc: 'Realistische 90-Minuten-Mischung aus Methoden, 1D/2D & OOP.', tasks: [pick(kl, 0, 1), pick(kl, 4, 2), pick(t3, 15, 3), pick(t4, 6, 4)] },
    { lvl: 5, tag: '5D', title: 'Klausur-Standard D (Richter-Stil)', desc: 'Zeichenzähler, Zahlenlogik, Rekursion & Objekt-Array.', tasks: [ZEICHENZAEHLER_ORIGINAL, pick(t2, 16, 2), pick(t3, 33, 3), pick(t4, 7, 4)] },
    { lvl: 6, tag: '6C', title: 'Fortgeschritten C (Arrays & Rekursion)', desc: 'Maut/Tarif, Primzahlen/Filter, 2D-Matrix & Polymorphie.', tasks: [pick(kl, 3, 1), pick(t3, 11, 2), pick(t3, 23, 3), pick(t4, 7, 4)] },
    { lvl: 6, tag: '6D', title: 'Fortgeschritten D (String & OOP)', desc: 'Palindrom-Profi, Array-Duplikate, rekursives Reverse & Warenkorb.', tasks: [pick(t2, 36, 1), pick(t3, 17, 2), pick(t3, 35, 3), pick(t4, 8, 4)] },
    { lvl: 7, tag: '7C', title: 'Prüfungs-Härtetest C', desc: 'Komplexe Fallunterscheidung, Bergspitzen, Diagonalen & Vererbung.', tasks: [pick(t1, 31, 1), pick(kl, 6, 2), pick(t3, 24, 3), pick(t4, 9, 4)] },
    { lvl: 7, tag: '7D', title: 'Prüfungs-Härtetest D (Bank-Fokus)', desc: 'Stromtarif, Viererfolge, Transponieren & Bank/Guthabenkonto.', tasks: [pick(t1, 35, 1), pick(t3, 14, 2), pick(t3, 27, 3), BANK_TASK_ORIGINAL] },
    { lvl: 8, tag: '8C', title: '1,0-Kandidat C (Algorithmen)', desc: 'Steuerlogik, Steilster Anstieg, Matrix-Symmetrie & Warenkorb.', tasks: [pick(t1, 37, 1), pick(kl, 7, 2), pick(t3, 26, 3), pick(t4, 8, 4)] },
    { lvl: 8, tag: '8D', title: '1,0-Kandidat D (2D & OOP-Tiefe)', desc: 'Porto, Zweitgrößte Zahl, Schneckenhaus & Manager-Vererbung.', tasks: [pick(t1, 38, 1), pick(t3, 18, 2), pick(kl, 8, 3), pick(t4, 9, 4)] },
    { lvl: 9, tag: '9C', title: 'Master-Klausur C (Bonus-Challenge)', desc: 'Komplex-Pyramide, Matrix-Randsumme, Pyramiden-Pfad & Bank.', tasks: [pick(t2, 9, 1), pick(t3, 29, 2), pick(kl, 9, 3), BANK_TASK_ORIGINAL] },
    { lvl: 9, tag: '9D', title: 'Master-Klausur D (Full-Stack SOOP)', desc: 'Maut, Anagramm, Schneckenhaus & Figuren-Polymorphie.', tasks: [pick(kl, 2, 1), pick(kl, 12, 2), pick(kl, 8, 3), pick(t4, 7, 4)] },
    { lvl: 10, tag: '10C', title: 'Endboss-Klausur C (Level 10)', desc: 'Längstes Palindrom, Steilster Anstieg, Schneckenhaus & Bank-Original.', tasks: [pick(t2, 39, 1), pick(kl, 7, 2), pick(kl, 8, 3), BANK_TASK_ORIGINAL] },
    { lvl: 10, tag: '10D', title: 'Endboss-Klausur D (Ultimate 10)', desc: 'Pyramiden-Pfad, Matrix-Transponierung, Rekursion-Profi & Warenkorb.', tasks: [pick(kl, 9, 1), pick(t3, 27, 2), pick(t3, 39, 3), pick(t4, 8, 4)] },
  ];

  const mapped = extras.map((s, idx) => ({
    id: `klausur-${s.tag.toLowerCase()}`,
    index: base20.length + idx + 1,
    level: s.lvl,
    tag: s.tag,
    title: s.title,
    description: s.desc,
    timeMinutes: 90,
    examRelevance: 'high',
    aidsBanner: '90 Min · 1 Seite A4 (beidseitig handschriftlich) · Kein ArrayList in Array-Aufgaben!',
    tasks: s.tasks,
  }));

  return [...base20, ...mapped].sort((a, b) => a.level - b.level || a.tag.localeCompare(b.tag));
}

const PROBEKLAUSUREN = expandProbeklausurenTo40(build20Probeklausuren());
