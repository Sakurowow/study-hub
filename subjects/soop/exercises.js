/* =========================================================================
   SUBJECTS/SOOP/EXERCISES.JS — 220 ÜBUNGSAUFGABEN (INKL. MULTI-VALUE SCANNER)
   ========================================================================= */

const EXERCISE_SECTIONS = [
  { id: 'all', label: 'Alle (220)', icon: '📚' },
  { id: 'testat1', label: 'Testat 1 (46)', icon: '1️⃣' },
  { id: 'testat2', label: 'Testat 2 (42)', icon: '2️⃣' },
  { id: 'testat3', label: 'Testat 3 (40)', icon: '3️⃣' },
  { id: 'testat4', label: 'Testat 4 (40)', icon: '4️⃣' },
  { id: 'klausur', label: 'Klausur (52)', icon: '🎓' },
];

function toJavaLiteral(val) {
  if (Array.isArray(val)) {
    if (val.length > 0 && Array.isArray(val[0])) {
      if (val[0].length > 0 && Array.isArray(val[0][0])) {
        const inner3d = val.map(mat => '{' + mat.map(row => '{' + row.map(toJavaLiteral).join(', ') + '}').join(', ') + '}').join(', ');
        return `new int[][][]{${inner3d}}`;
      }
      const inner = val.map(row => '{' + row.map(toJavaLiteral).join(', ') + '}').join(', ');
      const elemType = typeof val[0][0] === 'string' ? (val[0][0].length === 1 ? 'char' : 'String')
        : (typeof val[0][0] === 'number' && !Number.isInteger(val[0][0]) ? 'double' : 'int');
      return `new ${elemType}[][]{${inner}}`;
    }
    const elemType = val.length === 0 ? 'int'
      : (typeof val[0] === 'string' ? 'String' : (typeof val[0] === 'number' && !Number.isInteger(val[0]) ? 'double' : 'int'));
    return `new ${elemType}[]{${val.map(toJavaLiteral).join(', ')}}`;
  }
  if (typeof val === 'string') {
    const esc = val.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return val.length === 1 && !/^\s$/.test(val) ? `'${val.replace(/'/g, "\\'")}'` : `"${esc}"`;
  }
  return String(val);
}

function buildDemoMainBody(methodName, retType, tests) {
  const sampleTests = (tests || []).filter(t => t.visible).slice(0, 2);
  if (sampleTests.length === 0) return `        // Eigene Testaufrufe für ${methodName}(...)`;
  return sampleTests.map(t => {
    const argsStr = (t.args || []).map(toJavaLiteral).join(', ');
    if (retType === 'void') {
      return `        ${methodName}(${argsStr});`;
    }
    const call = `${methodName}(${argsStr})`;
    const exp = Array.isArray(t.expected) ? JSON.stringify(t.expected) : String(t.expected);
    if (retType.endsWith('[][]')) {
      return `        System.out.println(Arrays.deepToString(${call})); // Erwartet: ${exp}`;
    }
    if (retType.endsWith('[]')) {
      return `        System.out.println(Arrays.toString(${call})); // Erwartet: ${exp}`;
    }
    return `        System.out.println(${call}); // Erwartet: ${exp}`;
  }).join('\n');
}

function formatArgsToStdin(args) {
  if (!Array.isArray(args) || args.length === 0) return '';
  return args.map(a => {
    if (Array.isArray(a)) {
      if (a.length > 0 && Array.isArray(a[0])) {
        return a.map(row => row.join(' ')).join('\n');
      }
      return a.join(' ');
    }
    return String(a);
  }).filter(s => s.length > 0).join('\n');
}

function mkEx(section, idx, diff, className, methodName, retType, sig, title, desc, hint, body, tests, opts = {}) {
  const defaultRet = retType === 'void' ? ''
    : retType === 'boolean' ? '\n        return false;'
    : retType === 'String' ? '\n        return "";'
    : retType.endsWith('[]') ? '\n        return null;'
    : retType === 'double' ? '\n        return 0.0;'
    : '\n        return 0;';

  const needsArraysImport = retType.endsWith('[]') || (opts.imports && opts.imports.includes('Arrays'));
  const imports = opts.imports ? opts.imports + '\n' : (needsArraysImport ? 'import java.util.Arrays;\n' : '');
  const helper = opts.helper ? opts.helper + '\n\n' : '';
  const mainBodyTpl = opts.mainTpl || `        // Teste ${methodName}(...) hier`;
  const mainBodySol = opts.mainSol || buildDemoMainBody(methodName, retType, tests);

  const rawTemplate = opts.template || `${imports}public class ${className} {\n\n    ${sig} {\n        // Dein Code hier${defaultRet}\n    }\n\n    public static void main(String[] args) {\n${mainBodyTpl}\n    }\n}`;
  const rawSolution = opts.solution || `${imports}public class ${className} {\n\n${helper}    ${sig} {\n${body}\n    }\n\n    public static void main(String[] args) {\n${mainBodySol}\n    }\n}`;

  const fmt = (typeof JavaFormatter !== 'undefined') ? JavaFormatter.format : (s => s);
  const template = fmt(rawTemplate);
  const solution = fmt(rawSolution);
  const resolvedStdin = opts.exampleStdin || (opts.mainTests && opts.mainTests[0] ? opts.mainTests[0].stdin : '') || formatArgsToStdin(tests && tests[0] ? tests[0].args : null);

  const resolvedHints = Array.isArray(opts.hints) && opts.hints.length > 0
    ? opts.hints
    : [hint, `Achte auf die exakte Signatur (${sig}) und alle Randfälle.`];
  const diffLevel = diff === 'Leicht' ? 1 : (diff === 'Schwer' ? 3 : 2);
  const exType = opts.type || (opts.mode === 'main' || opts.mode === 'harness' ? 'code' : 'code');
  const sourceRef = opts.sourceRef || (
    section === 'testat1' ? 'Skript Kap. 02–03 · Übung 02–03' :
    section === 'testat2' ? 'Skript Kap. 04–05 · Übung 04–05' :
    section === 'testat3' ? 'Skript Kap. 06–07 · Übung 06–08' :
    section === 'testat4' ? 'Skript Kap. 08 · Übung 09' :
    'Probeklausur / Altklausur SOOP'
  );
  const examRelevance = opts.examRelevance || (section === 'klausur' || diff === 'Schwer' ? 'high' : (diff === 'Mittel' ? 'medium' : 'low'));
  const workedSolution = opts.workedSolution || `1. Signatur & Datentypen prüfen: ${sig}\n2. Kernlogik implementieren:\n${body ? body.trim() : '// Siehe Musterlösung'}\n3. Randfälle (0, negative Werte, leere Arrays/Strings) testen.`;
  const commonMistakes = Array.isArray(opts.commonMistakes) && opts.commonMistakes.length > 0
    ? opts.commonMistakes
    : [
        retType === 'double' ? 'Ganzzahldivision (int / int) statt Gleitkommadivision (double).' : 'Rückgabetyp oder Methodenname weicht von der Vorgabe ab.',
        'Randfälle (leeres Array, null, Grenzwerte <= vs. <) nicht abgedeckt.'
      ];

  return {
    id: `ex-${section}-${idx}`,
    section,
    difficulty: diff,
    difficultyLevel: diffLevel,
    sourceRef,
    examRelevance,
    type: exType,
    className,
    methodName,
    returnType: retType,
    signature: sig,
    title,
    description: desc,
    mainRequirement: opts.mainReq || `Implementiere ${methodName}(...) exakt nach Signatur. Du kannst deine Methode in main() testen.`,
    hint: resolvedHints[0],
    hints: resolvedHints,
    workedSolution,
    commonMistakes,
    exampleStdin: resolvedStdin,
    template,
    solution,
    tests: tests || [],
    mainTests: opts.mainTests || [],
    mode: opts.mode || (opts.harnessTests ? 'harness' : 'method'),
    harnessTests: opts.harnessTests || null,
    providedCode: opts.providedCode || '',
    forbidArrayList: Boolean(opts.forbidArrayList),
    singleScanner: Boolean(opts.singleScanner),
  };
}

function buildAll200Exercises() {
  const list = [];

  const t1Formulas = [
    ['Leicht', 'rechteckUmfang', 'int', 'public static int rechteckUmfang(int a, int b)', 'Rechteck-Umfang berechnen', 'Berechne den Umfang 2 * (a + b) eines Rechtecks.', 'return 2 * (a + b);', [[4,5,18],[12,5,34],[1,1,4]]],
    ['Leicht', 'rechteckFlaeche', 'int', 'public static int rechteckFlaeche(int a, int b)', 'Rechteck-Fläche berechnen', 'Berechne die Fläche a * b eines Rechtecks.', 'return a * b;', [[4,5,20],[12,5,60],[7,3,21]]],
    ['Leicht', 'celsiusZuFahrenheit', 'double', 'public static double celsiusZuFahrenheit(double c)', 'Celsius in Fahrenheit', 'Rechne Celsius in Fahrenheit um: c * 9.0 / 5.0 + 32.0.', 'return c * 9.0 / 5.0 + 32.0;', [[0,32],[100,212],[20,68]]],
    ['Leicht', 'fahrenheitZuCelsius', 'double', 'public static double fahrenheitZuCelsius(double f)', 'Fahrenheit in Celsius', 'Rechne Fahrenheit in Celsius um: (f - 32.0) * 5.0 / 9.0.', 'return (f - 32.0) * 5.0 / 9.0;', [[32,0],[212,100],[68,20]]],
    ['Leicht', 'kreisUmfang', 'double', 'public static double kreisUmfang(double r)', 'Kreisumfang berechnen', 'Berechne 2 * Math.PI * r.', 'return 2.0 * Math.PI * r;', [[1, 6.283185],[5, 31.415926]]],
    ['Leicht', 'kreisFlaeche', 'double', 'public static double kreisFlaeche(double r)', 'Kreisfläche berechnen', 'Berechne Math.PI * r * r.', 'return Math.PI * r * r;', [[1, 3.1415926],[2, 12.56637]]],
    ['Leicht', 'kugelVolumen', 'double', 'public static double kugelVolumen(double r)', 'Kugelvolumen (MP1)', 'Berechne (4.0 / 3.0) * 3.14159 * r * r * r.', 'return (4.0 / 3.0) * 3.14159 * r * r * r;', [[1, 4.188786],[4.3, 333.03786]]],
    ['Leicht', 'dreieckFlaeche', 'double', 'public static double dreieckFlaeche(double g, double h)', 'Dreiecksfläche berechnen', 'Berechne 0.5 * g * h.', 'return 0.5 * g * h;', [[10,4,20],[7,3,10.5]]],
    ['Leicht', 'kmhZuMs', 'double', 'public static double kmhZuMs(double kmh)', 'km/h in m/s umrechnen', 'Teile km/h durch 3.6.', 'return kmh / 3.6;', [[36,10],[72,20],[18,5]]],
    ['Leicht', 'kraftBerechnen', 'double', 'public static double kraftBerechnen(double m, double a)', 'Physik: Kraft F = m * a', 'Berechne die Kraft aus Masse m und Beschleunigung a.', 'return m * a;', [[200,4,800],[10,9.81,98.1]]],
    ['Leicht', 'leistungBerechnen', 'double', 'public static double leistungBerechnen(double u, double i)', 'Physik: Leistung P = U * I', 'Berechne die elektrische Leistung aus Spannung U und Stromstärke I.', 'return u * i;', [[230,4,920],[12,2.5,30]]],
    ['Leicht', 'widerstandBerechnen', 'double', 'public static double widerstandBerechnen(double u, double i)', 'Physik: Widerstand R = U / I', 'Berechne R = U / I; falls i == 0 gib -1.0 zurück.', 'if (i == 0) return -1.0;\n        return u / i;', [[230,4,57.5],[10,0,-1.0]]],
    ['Leicht', 'sekundenAusStunden', 'int', 'public static int sekundenAusStunden(int h, int m, int s)', 'Zeit in Gesamtsekunden', 'Wandle Stunden, Minuten und Sekunden in Gesamtsekunden um.', 'return h * 3600 + m * 60 + s;', [[1,1,1,3661],[0,5,30,330]]],
    ['Leicht', 'bruttoAusNetto', 'double', 'public static double bruttoAusNetto(double netto, double satz)', 'Bruttopreis berechnen', 'Berechne netto * (1.0 + satz / 100.0).', 'return netto * (1.0 + satz / 100.0);', [[100,19,119],[50,7,53.5]]],
    ['Leicht', 'istGerade', 'boolean', 'public static boolean istGerade(int n)', 'Gerade Zahl prüfen', 'Gib true zurück wenn n durch 2 teilbar ist.', 'return n % 2 == 0;', [[4,true],[7,false],[0,true]]],
    ['Leicht', 'istDurchDreiTeilbar', 'boolean', 'public static boolean istDurchDreiTeilbar(int n)', 'Durch 3 teilbar', 'Gib true zurück wenn n durch 3 teilbar ist.', 'return n % 3 == 0;', [[12,true],[14,false],[0,true]]],
    ['Leicht', 'istTeilbar', 'boolean', 'public static boolean istTeilbar(int a, int b)', 'Teilbarkeit a durch b', 'Prüfe ob a ohne Rest durch b teilbar ist (bei b == 0 false).', 'if (b == 0) return false;\n        return a % b == 0;', [[42,21,true],[12,5,false],[10,0,false]]],
    ['Leicht', 'maxZwei', 'int', 'public static int maxZwei(int a, int b)', 'Maximum zweier Zahlen', 'Gib die größere der beiden Zahlen zurück.', 'return a > b ? a : b;', [[12,47,47],[-5,-2,-2],[4,4,4]]],
    ['Mittel', 'maxDrei', 'int', 'public static int maxDrei(int a, int b, int c)', 'Maximum dreier Zahlen', 'Gib die größte von drei Ganzzahlen zurück.', 'int m = a > b ? a : b;\n        return m > c ? m : c;', [[1,9,3,9],[-5,-2,-8,-2],[4,4,4,4]]],
    ['Mittel', 'bmiKategorie', 'String', 'public static String bmiKategorie(double gewicht, double groesse)', 'BMI berechnen & einstufen (Testat 1)', 'Berechne BMI = gewicht / (groesse * groesse): < 18.5 "Untergewicht", < 25.0 "Normalgewicht", sonst "Uebergewicht".', 'double bmi = gewicht / (groesse * groesse);\n        if (bmi < 18.5) return "Untergewicht";\n        if (bmi < 25.0) return "Normalgewicht";\n        return "Uebergewicht";', [[50,1.80,'Untergewicht'],[75,1.80,'Normalgewicht'],[75,2.0,'Normalgewicht'],[100,1.75,'Uebergewicht']]],
    ['Mittel', 'istSchaltjahr', 'boolean', 'public static boolean istSchaltjahr(int jahr)', 'Schaltjahr prüfen', 'Ein Jahr ist Schaltjahr wenn durch 4 teilbar, außer durch 100, es sei denn durch 400.', 'return (jahr % 4 == 0 && jahr % 100 != 0) || (jahr % 400 == 0);', [[2024,true],[1900,false],[2000,true],[2025,false]]],
    ['Mittel', 'imIntervall', 'boolean', 'public static boolean imIntervall(int a, int b, int x)', 'Geschlossenes Intervall (unsortiert)', 'Prüfe ob x im geschlossenen Intervall zwischen a und b liegt (auch wenn a > b).', 'int lo = Math.min(a, b), hi = Math.max(a, b);\n        return x >= lo && x <= hi;', [[17,-4,0,true],[31,40,26,false],[5,5,5,true]]],
    ['Mittel', 'wetterText', 'String', 'public static String wetterText(int temp)', 'Wetter-Kategorie (Klausur 2025)', '<=0 "frostig", 1..15 "kuehl", 16..25 "angenehm", >25 "heiss".', 'if (temp <= 0) return "frostig";\n        if (temp <= 15) return "kuehl";\n        if (temp <= 25) return "angenehm";\n        return "heiss";', [[-2,'frostig'],[10,'kuehl'],[22,'angenehm'],[31,'heiss']]],
    ['Mittel', 'klausurNote', 'int', 'public static int klausurNote(int p)', 'Klausurnote berechnen (Probeklausur)', '[0..49]->5, [50..54]->4, [55..69]->3, [70..84]->2, [85..100]->1, außerhalb -1.', 'if (p < 0 || p > 100) return -1;\n        if (p < 50) return 5;\n        if (p < 55) return 4;\n        if (p < 70) return 3;\n        if (p < 85) return 2;\n        return 1;', [[72,2],[107,-1],[49,5],[85,1],[50,4]]],
    ['Mittel', 'rabattPreis', 'double', 'public static double rabattPreis(double preis)', 'Staffelrabatt berechnen', 'Ab 100€ -> 10% Rabatt, ab 50€ -> 5% Rabatt, darunter kein Rabatt.', 'if (preis >= 100) return preis * 0.90;\n        if (preis >= 50) return preis * 0.95;\n        return preis;', [[120,108],[60,57],[40,40]]],
    ['Mittel', 'dreiecksTyp', 'String', 'public static String dreiecksTyp(int a, int b, int c)', 'Dreieckstyp bestimmen', 'Ungültig (a+b<=c etc.) -> "ungueltig", alle gleich -> "gleichseitig", 2 gleich -> "gleichschenklig", sonst "unregelmaessig".', 'if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a) return "ungueltig";\n        if (a == b && b == c) return "gleichseitig";\n        if (a == b || b == c || a == c) return "gleichschenklig";\n        return "unregelmaessig";', [[3,3,3,'gleichseitig'],[3,3,4,'gleichschenklig'],[3,4,5,'unregelmaessig'],[1,2,10,'ungueltig']]],
    ['Mittel', 'parkgebuehr', 'double', 'public static double parkgebuehr(int stunden)', 'Parkgebühr mit Tagesmaximum', 'Erste Stunde 2.0€, jede weitere 1.5€, Tagesmaximum 12.0€, bei <= 0 Stunden 0.0€.', 'if (stunden <= 0) return 0.0;\n        double p = 2.0 + (stunden - 1) * 1.5;\n        return p > 12.0 ? 12.0 : p;', [[1,2.0],[3,5.0],[10,12.0],[0,0.0]]],
    ['Mittel', 'wochentagName', 'String', 'public static String wochentagName(int nr)', 'Wochentag per switch (1..7)', '1->"Montag" .. 7->"Sonntag", sonst "Ungueltig".', 'switch (nr) {\n            case 1: return "Montag"; case 2: return "Dienstag"; case 3: return "Mittwoch";\n            case 4: return "Donnerstag"; case 5: return "Freitag"; case 6: return "Samstag";\n            case 7: return "Sonntag"; default: return "Ungueltig";\n        }', [[1,'Montag'],[7,'Sonntag'],[9,'Ungueltig']]],
    ['Mittel', 'monatsTage', 'int', 'public static int monatsTage(int monat)', 'Tage im Monat (kein Schaltjahr)', 'Gib die Anzahl Tage für Monat 1..12 zurück (Februar = 28), sonst -1.', 'switch (monat) {\n            case 2: return 28;\n            case 4: case 6: case 9: case 11: return 30;\n            case 1: case 3: case 5: case 7: case 8: case 10: case 12: return 31;\n            default: return -1;\n        }', [[2,28],[4,30],[12,31],[13,-1]]],
    ['Mittel', 'diskriminanteAnzahl', 'int', 'public static int diskriminanteAnzahl(double a, double b, double c)', 'Anzahl reeller Nullstellen', 'Berechne d = b*b - 4*a*c: d > 0 -> 2, d == 0 -> 1, d < 0 -> 0.', 'double d = b * b - 4 * a * c;\n        if (d > 0) return 2;\n        if (d == 0) return 1;\n        return 0;', [[1,3,1,2],[1,2,1,1],[1,2,3,0]]],
    ['Mittel', 'plzLandkreisWesel', 'String', 'public static String plzLandkreisWesel(String ort)', 'PLZ Landkreis Wesel (MP1)', 'Gib PLZ für Kamp-Lintfort (47475), Moers (47441), Wesel (46483), Xanten (46509) zurück, sonst "Unbekannt".', 'if (ort.equals("Kamp-Lintfort")) return "47475";\n        if (ort.equals("Moers")) return "47441";\n        if (ort.equals("Wesel")) return "46483";\n        if (ort.equals("Xanten")) return "46509";\n        return "Unbekannt";', [['Kamp-Lintfort','47475'],['Moers','47441'],['Buxtehude','Unbekannt']]],
    ['Schwer', 'berechneMaut', 'double', 'public static double berechneMaut(double km, double gewicht, int achsen)', 'LKW-Maut berechnen (Klausur 2024)', 'Unter 7.5t immer 0.0. Sonst Grundgebühr 0.02€/km + Aufschlag: 7.5-12t: 0.08, 12-18t: 0.11, >18t & <=3 Achsen: 0.15, >18t & >3 Achsen: 0.20.', 'if (gewicht < 7.5) return 0.0;\n        double satz = 0.02;\n        if (gewicht <= 12.0) satz += 0.08;\n        else if (gewicht <= 18.0) satz += 0.11;\n        else if (achsen <= 3) satz += 0.15;\n        else satz += 0.20;\n        return Math.round(km * satz * 100.0) / 100.0;', [[100,5.0,2,0.0],[100,10.0,2,10.0],[100,15.0,3,13.0],[100,20.0,3,17.0],[100,25.0,5,22.0]]],
    ['Schwer', 'sortiereDrei', 'String', 'public static String sortiereDrei(int a, int b, int c)', '3 Zahlen sortiert als String (Ü03)', 'Sortiere a, b, c aufsteigend nur mit if/Tausch und gib "x y z" zurück.', 'int t;\n        if (a > b) { t = a; a = b; b = t; }\n        if (b > c) { t = b; b = c; c = t; }\n        if (a > b) { t = a; a = b; b = t; }\n        return a + " " + b + " " + c;', [[-7,22,0,'-7 0 22'],[5,1,3,'1 3 5'],[2,2,1,'1 2 2']]],
    ['Schwer', 'rundeKaufmaennisch', 'double', 'public static double rundeKaufmaennisch(double x)', 'Kaufmännisch runden auf 2 Stellen', 'Runde x ohne Math.round auf 2 Nachkommastellen.', 'boolean neg = x < 0;\n        double a = neg ? -x : x;\n        int g = (int)(a * 1000);\n        if (g % 10 >= 5) g += 10;\n        double r = (double)(g / 10) / 100.0;\n        return neg ? -r : r;', [[3.642,3.64],[17.00732,17.01],[-1.236,-1.24]]],
    ['Schwer', 'tagZuDatum', 'String', 'public static String tagZuDatum(int tag)', 'Tag im Jahr -> Datum (MP1)', 'Wandle eine Tagesnummer (auch > 365) in "<Tag>. <Monat>" um (Feb=28).', 'int t = ((tag - 1) % 365) + 1;\n        int[] tage = {31,28,31,30,31,30,31,31,30,31,30,31};\n        String[] m = {"Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"};\n        int i = 0;\n        while (t > tage[i]) { t -= tage[i]; i++; }\n        return t + ". " + m[i];', [[289,'16. Oktober'],[814,'25. März'],[365,'31. Dezember']]],
    ['Schwer', 'stromTarif', 'double', 'public static double stromTarif(int kwh)', 'Gestaffelter Stromtarif', 'Bis 1000 kWh: 0.30€/kWh, darüber bis 3000 kWh: 0.25€/kWh, jede weitere kWh: 0.20€.', 'double k = 0.0;\n        if (kwh <= 1000) k = kwh * 0.30;\n        else if (kwh <= 3000) k = 1000 * 0.30 + (kwh - 1000) * 0.25;\n        else k = 1000 * 0.30 + 2000 * 0.25 + (kwh - 3000) * 0.20;\n        return Math.round(k * 100.0) / 100.0;', [[500,150.0],[1500,425.0],[4000,1000.0]]],
    ['Schwer', 'quadrant', 'int', 'public static int quadrant(double x, double y)', 'Quadrant im Koordinatensystem', 'x>0,y>0 -> 1; x<0,y>0 -> 2; x<0,y<0 -> 3; x>0,y<0 -> 4; auf Achse -> 0.', 'if (x > 0 && y > 0) return 1;\n        if (x < 0 && y > 0) return 2;\n        if (x < 0 && y < 0) return 3;\n        if (x > 0 && y < 0) return 4;\n        return 0;', [[2,3,1],[-1,4,2],[-2,-2,3],[5,-1,4],[0,5,0]]],
    ['Schwer', 'steuerBetrag', 'double', 'public static double steuerBetrag(double einkommen)', 'Progressive Einkommensteuer', 'Bis 10000€: 0%, 10000-30000€: 20% auf Teil darüber, >30000€: 35% auf Teil über 30000.', 'if (einkommen <= 10000) return 0.0;\n        if (einkommen <= 30000) return (einkommen - 10000) * 0.20;\n        return 20000 * 0.20 + (einkommen - 30000) * 0.35;', [[8000,0],[20000,2000],[40000,7500]]],
    ['Schwer', 'portoBerechnen', 'double', 'public static double portoBerechnen(int gramm, boolean einschreiben)', 'Briefporto mit Einschreiben', '<=20g: 0.85€, <=50g: 1.00€, <=500g: 1.60€, sonst 2.75€. Einschreiben +2.35€.', 'double p = (gramm <= 20) ? 0.85 : (gramm <= 50 ? 1.00 : (gramm <= 500 ? 1.60 : 2.75));\n        return Math.round((p + (einschreiben ? 2.35 : 0.0)) * 100.0) / 100.0;', [[15,false,0.85],[40,true,3.35],[600,false,2.75]]],
    ['Schwer', 'zinseszins', 'double', 'public static double zinseszins(double k0, double z, int t)', 'Endkapital mit Zinseszins (Ü07)', 'Berechne k0 * Math.pow(1.0 + z / 100.0, t) gerundet auf 2 Stellen.', 'double e = k0 * Math.pow(1.0 + z / 100.0, t);\n        return Math.round(e * 100.0) / 100.0;', [[1000,9,1,1090.0],[1000,9,2,1188.1]]],
  ];
  t1Formulas.forEach((f, i) => {
    const tests = f[7].map((row, ti) => ({ args: row.slice(0, -1), expected: row[row.length - 1], visible: ti < 2 }));
    list.push(mkEx('testat1', i + 1, f[0], `Testat1Aufg${i + 1}`, f[1], f[2], f[3], f[4], f[5], 'Achte auf Datentypen (double vs. int) und exakte Grenzwerte.', `        ${f[6]}`, tests));
  });

  const t1ScannerTasks = [
    {
      diff: 'Leicht', cls: 'Testat1Scanner1', ret: 'void',
      title: 'Scanner: Rechteck Umfang & Fläche (Testat 1)',
      desc: 'Lies zwei Ganzzahlen a und b mit EINEM Scanner(System.in) ein. Gib zuerst den Umfang 2 * (a + b) und in der nächsten Zeile die Fläche a * b aus.',
      mainReq: 'Nutze genau EINEN Scanner(System.in) in main(). Zeile 1: Umfang, Zeile 2: Fläche.',
      hint: 'int a = sc.nextInt(); int b = sc.nextInt(); danach zwei System.out.println(...) Aufrufe.',
      tpl: `import java.util.Scanner;\n\npublic class Testat1Scanner1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Lies a und b ein und gib Umfang sowie Flaeche aus\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat1Scanner1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println(2 * (a + b));\n        System.out.println(a * b);\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: '4\n5', expected: '18\n20' },
        { stdin: '12\n5', expected: '34\n60' },
        { stdin: '7\n3', expected: '20\n21' },
      ],
    },
    {
      diff: 'Mittel', cls: 'Testat1Scanner2', ret: 'String',
      title: 'Scanner: BMI berechnen & einstufen (Testat 1)',
      desc: 'Lies Gewicht (kg) und Größe (m) als double mit EINEM Scanner ein. Berechne bmi = gewicht / (groesse * groesse) und gib "Untergewicht" (< 18.5), "Normalgewicht" (< 25.0) oder "Uebergewicht" aus.',
      mainReq: 'Genau EIN Scanner(System.in) mit zwei sc.nextDouble()-Aufrufen und sauberer if/else-Verzweigung.',
      hint: 'double gewicht = sc.nextDouble(); double groesse = sc.nextDouble(); — erst < 18.5, dann else if < 25.0 prüfen.',
      tpl: `import java.util.Scanner;\n\npublic class Testat1Scanner2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Gewicht und Groesse einlesen, BMI berechnen & einstufen\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat1Scanner2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double gewicht = sc.nextDouble();\n        double groesse = sc.nextDouble();\n        double bmi = gewicht / (groesse * groesse);\n        if (bmi < 18.5) {\n            System.out.println("Untergewicht");\n        } else if (bmi < 25.0) {\n            System.out.println("Normalgewicht");\n        } else {\n            System.out.println("Uebergewicht");\n        }\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: '50\n1.8', expected: 'Untergewicht' },
        { stdin: '75\n1.8', expected: 'Normalgewicht' },
        { stdin: '75\n2.0', expected: 'Normalgewicht' },
        { stdin: '100\n1.75', expected: 'Uebergewicht' },
      ],
    },
    {
      diff: 'Leicht', cls: 'Testat1Scanner3', ret: 'double',
      title: 'Scanner: Celsius in Fahrenheit (Testat 1)',
      desc: 'Lies eine Temperatur in Celsius als double mit Scanner ein und gib den Wert in Fahrenheit aus: f = c * 9.0 / 5.0 + 32.0.',
      mainReq: 'Nutze sc.nextDouble() und achte auf Gleitkommadivision (9.0 / 5.0 statt 9 / 5!).',
      hint: '9 / 5 wäre in Java 1 (int-Division)! Immer 9.0 / 5.0 schreiben.',
      tpl: `import java.util.Scanner;\n\npublic class Testat1Scanner3 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Celsius einlesen und in Fahrenheit umrechnen\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat1Scanner3 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double c = sc.nextDouble();\n        double f = c * 9.0 / 5.0 + 32.0;\n        System.out.println(f);\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: '20', expected: '68.0' },
        { stdin: '0', expected: '32.0' },
        { stdin: '100', expected: '212.0' },
        { stdin: '37.5', expected: '99.5' },
      ],
    },
    {
      diff: 'Leicht', cls: 'Testat1Scanner4', ret: 'int',
      title: 'Scanner: Größere aus 2 Zahlen (Testat 1)',
      desc: 'Lies zwei Ganzzahlen a und b über einen Scanner ein und gib die größere der beiden Zahlen auf der Konsole aus.',
      mainReq: 'Lies beide Werte mit demselben Scanner ein und gib genau das Maximum aus.',
      hint: 'Vergleiche mit if (a > b) System.out.println(a); else System.out.println(b);.',
      tpl: `import java.util.Scanner;\n\npublic class Testat1Scanner4 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Zwei int-Werte einlesen und groesseren ausgeben\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat1Scanner4 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        if (a > b) {\n            System.out.println(a);\n        } else {\n            System.out.println(b);\n        }\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: '12\n47', expected: '47' },
        { stdin: '-5\n-2', expected: '-2' },
        { stdin: '9\n9', expected: '9' },
      ],
    },
    {
      diff: 'Mittel', cls: 'Testat1Scanner5', ret: 'String',
      title: 'Scanner: Name + Alter (nextInt + nextLine Puffer)',
      desc: 'Lies zuerst das Alter (int) per sc.nextInt() und danach den vollständigen Namen (inkl. Leerzeichen) per sc.nextLine() ein. Gib exakt "<Name> ist <Alter> Jahre alt." aus.',
      mainReq: 'WICHTIGE SCANNER-FALLE: Nach sc.nextInt() bleibt das Zeilenende im Puffer — leere es mit einem extra sc.nextLine()!',
      hint: 'int alter = sc.nextInt(); sc.nextLine(); String name = sc.nextLine();',
      tpl: `import java.util.Scanner;\n\npublic class Testat1Scanner5 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Alter (nextInt) und vollstaendigen Namen (nextLine) einlesen\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat1Scanner5 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int alter = sc.nextInt();\n        sc.nextLine();\n        String name = sc.nextLine();\n        System.out.println(name + " ist " + alter + " Jahre alt.");\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: '21\nAnna Maria', expected: 'Anna Maria ist 21 Jahre alt.' },
        { stdin: '19\nMax Mustermann', expected: 'Max Mustermann ist 19 Jahre alt.' },
        { stdin: '30\nLisa', expected: 'Lisa ist 30 Jahre alt.' },
      ],
    },
    {
      diff: 'Mittel', cls: 'Testat1Scanner6', ret: 'String',
      title: 'Scanner: Dreieckstyp aus 3 Seitenlängen (Testat 1)',
      desc: 'Lies 3 Ganzzahlen a, b, c mit EINEM Scanner ein. Gib "ungueltig" aus (falls eine Seite <= 0 oder Dreiecksungleichung verletzt), sonst "gleichseitig", "gleichschenklig" oder "unregelmaessig".',
      mainReq: 'Prüfe zuerst auf Ungültigkeit (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a).',
      hint: 'Erst ungültig, dann alle 3 gleich (gleichseitig), dann 2 gleich (gleichschenklig), sonst unregelmaessig.',
      tpl: `import java.util.Scanner;\n\npublic class Testat1Scanner6 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Drei Seitenlaengen a, b, c einlesen und Dreieckstyp ausgeben\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat1Scanner6 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int c = sc.nextInt();\n        if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a) {\n            System.out.println("ungueltig");\n        } else if (a == b && b == c) {\n            System.out.println("gleichseitig");\n        } else if (a == b || b == c || a == c) {\n            System.out.println("gleichschenklig");\n        } else {\n            System.out.println("unregelmaessig");\n        }\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: '3\n3\n3', expected: 'gleichseitig' },
        { stdin: '3\n3\n4', expected: 'gleichschenklig' },
        { stdin: '3\n4\n5', expected: 'unregelmaessig' },
        { stdin: '1\n2\n10', expected: 'ungueltig' },
      ],
    },
  ];
  t1ScannerTasks.forEach((s, idx) => {
    list.push(mkEx('testat1', t1Formulas.length + idx + 1, s.diff, s.cls, 'main', s.ret, 'public static void main(String[] args)', s.title, s.desc, s.hint, '', [], {
      mode: 'main', singleScanner: true, mainReq: s.mainReq, template: s.tpl, solution: s.sol, mainTests: s.mainTests
    }));
  });

  const t2Tasks = [
    ['Leicht', 'pyramideLinks', 'void', 'public static void pyramideLinks(int h)', 'Linksbündige Pyramide', 'Gib eine linksbündige, befüllte Stern-Pyramide aus.', 'for (int i = 1; i <= h; i++) { for (int j = 1; j <= i; j++) System.out.print("*"); System.out.println(); }', [[3,'*\n**\n***'],[4,'*\n**\n***\n****']]],
    ['Leicht', 'pyramideLinksUmgedreht', 'void', 'public static void pyramideLinksUmgedreht(int h)', 'Linksbündig (verkehrt herum)', 'Gib eine linksbündige Pyramide auf dem Kopf aus.', 'for (int i = h; i >= 1; i--) { for (int j = 1; j <= i; j++) System.out.print("*"); System.out.println(); }', [[3,'***\n**\n*'],[4,'****\n***\n**\n*']]],
    ['Leicht', 'pyramideRechts', 'void', 'public static void pyramideRechts(int h)', 'Rechtsbündige Pyramide', 'Gib eine rechtsbündige Stern-Pyramide aus.', 'for (int i = 1; i <= h; i++) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= i; j++) System.out.print("*"); System.out.println(); }', [[3,'  *\n **\n***'],[4,'   *\n  **\n ***\n****']]],
    ['Leicht', 'pyramideZentriert', 'void', 'public static void pyramideZentriert(int h)', 'Zentrierte Pyramide', 'Gib eine symmetrische, befüllte Pyramide aus.', 'for (int i = 1; i <= h; i++) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= 2 * i - 1; j++) System.out.print("*"); System.out.println(); }', [[3,'  *\n ***\n*****'],[4,'   *\n  ***\n *****\n*******']]],
    ['Mittel', 'pyramideZentriertHohl', 'void', 'public static void pyramideZentriertHohl(int h)', 'Zentrierte hohle Pyramide', 'Nur linker Rand, rechter Rand und Boden bestehen aus Sternen.', 'for (int i = 1; i <= h; i++) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= 2 * i - 1; j++) System.out.print((j == 1 || j == 2 * i - 1 || i == h) ? "*" : " "); System.out.println(); }', [[4,'   *\n  * *\n *   *\n*******'],[3,'  *\n * *\n*****']]],
    ['Mittel', 'pyramideRechtsUmgedreht', 'void', 'public static void pyramideRechtsUmgedreht(int h)', 'Rechtsbündig (verkehrt herum)', 'Oben h Sterne, unten 1 Stern ganz rechts.', 'for (int i = h; i >= 1; i--) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= i; j++) System.out.print("*"); System.out.println(); }', [[4,'****\n ***\n  **\n   *'],[3,'***\n **\n  *']]],
    ['Mittel', 'pyramideWechselnd', 'void', 'public static void pyramideWechselnd(int h)', 'Wechsel-Pyramide (*+*)', 'Zentrierte Pyramide mit abwechselnd * und +.', 'for (int i = 1; i <= h; i++) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= 2 * i - 1; j++) System.out.print(j % 2 == 1 ? "*" : "+"); System.out.println(); }', [[3,'  *\n *+*\n*+*+*'],[4,'   *\n  *+*\n *+*+*\n*+*+*+*']]],
    ['Schwer', 'zahlenPalindromPyramide', 'void', 'public static void zahlenPalindromPyramide(int h)', 'Zahlen-Palindrom-Pyramide', 'Zeile 1: 1, Zeile 2: 121, Zeile 3: 12321 ...', 'for (int i = 1; i <= h; i++) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= i; j++) System.out.print(j); for (int j = i - 1; j >= 1; j--) System.out.print(j); System.out.println(); }', [[3,'  1\n 121\n12321'],[4,'   1\n  121\n 12321\n1234321']]],
    ['Schwer', 'rauteHohl', 'void', 'public static void rauteHohl(int h)', 'Hohle Raute (Diamant)', 'Symmetrische hohle Raute mit oberer Höhe h.', 'for (int i = 1; i <= h; i++) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= 2 * i - 1; j++) System.out.print((j == 1 || j == 2 * i - 1) ? "*" : " "); System.out.println(); }\n        for (int i = h - 1; i >= 1; i--) { for (int l = 1; l <= h - i; l++) System.out.print(" "); for (int j = 1; j <= 2 * i - 1; j++) System.out.print((j == 1 || j == 2 * i - 1) ? "*" : " "); System.out.println(); }', [[3,'  *\n * *\n*   *\n * *\n  *'],[2,' *\n* *\n *']]],
    ['Schwer', 'miniprojektPyramide', 'void', 'public static void miniprojektPyramide(int a)', 'Miniprojekt-2-Pyramide (++1* / +++1**)', 'Komplexe dynamische Zahlenpyramide aus Miniprojekt 2 (p <= 99 vs. p >= 100).', 'int p = a * (a + 1) / 2; int n = 0;\n        if (p <= 99) { for (int i = 1; i <= a; i++) { for (int y = 0; y < (a - i) * 2; y++) System.out.print(" "); for (int j = 0; j < i; j++) { n++; System.out.print(n <= 9 ? "++" + n + "*" : "+" + n + "*"); } System.out.println(); } }\n        else { for (int i = 1; i <= a; i++) { for (int y = 0; y < (a - i) * 3; y++) System.out.print(" "); for (int j = 0; j < i; j++) { n++; System.out.print(n <= 9 ? "+++" + n + "**" : (n <= 99 ? "++" + n + "**" : "++" + n + "*")); } System.out.println(); } }', [[3, COMPLEX_PYRAMIDS[0].generate(3)],[5, COMPLEX_PYRAMIDS[0].generate(5)]]],
    ['Leicht', 'addiereErsteUndLetzte', 'int', 'public static int addiereErsteUndLetzte(int n)', '1. & letzte Ziffer addieren', 'Addiere die erste und letzte Ziffer einer positiven Zahl n.', 'String s = "" + n; return (s.charAt(0) - \'0\') + (s.charAt(s.length() - 1) - \'0\');', [[72451,8],[5,10],[13,4]]],
    ['Leicht', 'ersteZiffer', 'int', 'public static int ersteZiffer(int n)', 'Erste Ziffer bestimmen', 'Gib die erste Ziffer einer positiven Zahl zurück.', 'while (n >= 10) { n = n / 10; } return n;', [[72451,7],[5,5],[901,9]]],
    ['Leicht', 'anzahlZiffern', 'int', 'public static int anzahlZiffern(int n)', 'Ziffernanzahl bestimmen', 'Anzahl der Ziffern von n (ohne Minuszeichen).', 'return ("" + Math.abs(n)).length();', [[12345,5],[-42,2],[0,1]]],
    ['Leicht', 'quersumme', 'int', 'public static int quersumme(int n)', 'Quersumme berechnen', 'Summe aller Ziffern von n.', 'String s = "" + Math.abs(n); int sum = 0; for (int i = 0; i < s.length(); i++) sum += s.charAt(i) - \'0\'; return sum;', [[1234,10],[909,18],[5,5]]],
    ['Mittel', 'produktErsteUndLetzte', 'int', 'public static int produktErsteUndLetzte(int n)', 'Produkt 1. & letzte Ziffer', 'Multipliziere erste und letzte Ziffer.', 'String s = "" + n; return (s.charAt(0) - \'0\') * (s.charAt(s.length() - 1) - \'0\');', [[345,15],[7,49],[100,0]]],
    ['Mittel', 'mittlereZiffernSumme', 'int', 'public static int mittlereZiffernSumme(int n)', 'Summe mittlerer Ziffern (MP2)', 'Summe ohne erste und letzte Ziffer.', 'String s = "" + n; int sum = 0; for (int i = 1; i < s.length() - 1; i++) sum += s.charAt(i) - \'0\'; return sum;', [[72451,11],[13,0],[3689,14]]],
    ['Mittel', 'maxZiffer', 'int', 'public static int maxZiffer(int n)', 'Größte Ziffer finden', 'Gib die größte einzelne Ziffer von n zurück.', 'String s = "" + Math.abs(n); int m = 0; for (int i = 0; i < s.length(); i++) m = Math.max(m, s.charAt(i) - \'0\'); return m;', [[4927,9],[5083,8],[0,0]]],
    ['Mittel', 'zaehleGeradeZiffern', 'int', 'public static int zaehleGeradeZiffern(int n)', 'Gerade Ziffern zählen', 'Anzahl gerader Ziffern in n.', 'String s = "" + Math.abs(n); int c = 0; for (int i = 0; i < s.length(); i++) if ((s.charAt(i) - \'0\') % 2 == 0) c++; return c;', [[24681,4],[1357,0],[204,3]]],
    ['Schwer', 'differenzErsteUndLetzte', 'int', 'public static int differenzErsteUndLetzte(int n)', 'Betragsdifferenz (inkl. negativ)', '|erste - letzte| für beliebige int n.', 'String s = "" + Math.abs(n); return Math.abs((s.charAt(0) - \'0\') - (s.charAt(s.length() - 1) - \'0\'));', [[-823,5],[19,8],[-5,0]]],
    ['Schwer', 'ersteUndLetzteGeradeSumme', 'int', 'public static int ersteUndLetzteGeradeSumme(int n)', 'Summe nur wenn beide gerade', 'Addiere 1. & letzte Ziffer nur wenn beide gerade, sonst -1.', 'String s = "" + Math.abs(n); int a = s.charAt(0) - \'0\', b = s.charAt(s.length() - 1) - \'0\'; return (a % 2 == 0 && b % 2 == 0) ? a + b : -1;', [[248,10],[348,-1],[6,12]]],
    ['Leicht', 'zaehleBuchstabe', 'int', 'public static int zaehleBuchstabe(String s, char b)', 'Buchstabe exakt zählen', 'Zähle b exakt (Case-Sensitive) in s.', 'int c = 0; for (int i = 0; i < s.length(); i++) if (s.charAt(i) == b) c++; return c;', [['Hallo Welt','l',3],['Anna','a',1],['Java','z',0]]],
    ['Leicht', 'zaehleBuchstabeIgnoreCase', 'int', 'public static int zaehleBuchstabeIgnoreCase(String s, char b)', 'Buchstabe zählen (IgnoreCase)', 'Zähle b unabhängig von Groß-/Kleinschreibung.', 's = s.toLowerCase(); b = Character.toLowerCase(b); int c = 0; for (int i = 0; i < s.length(); i++) if (s.charAt(i) == b) c++; return c;', [['Anna mag Ananas','a',6],['EEEeee','E',6]]],
    ['Leicht', 'zaehleLeerzeichen', 'int', 'public static int zaehleLeerzeichen(String s)', 'Leerzeichen zählen', 'Zähle alle Leerzeichen im Satz.', 'int c = 0; for (int i = 0; i < s.length(); i++) if (s.charAt(i) == \' \') c++; return c;', [['Hallo Welt',1],['a b c d',3],['Java',0]]],
    ['Leicht', 'zaehleGrossbuchstaben', 'int', 'public static int zaehleGrossbuchstaben(String s)', 'Großbuchstaben zählen', 'Zähle alle Großbuchstaben in s.', 'int c = 0; for (int i = 0; i < s.length(); i++) if (Character.isUpperCase(s.charAt(i))) c++; return c;', [['Hallo Welt',2],['JAVA',4],['abc',0]]],
    ['Mittel', 'zaehleVokale', 'int', 'public static int zaehleVokale(String s)', 'Vokale zählen', 'Zähle a, e, i, o, u (IgnoreCase).', 's = s.toLowerCase(); int c = 0; for (int i = 0; i < s.length(); i++) { char x = s.charAt(i); if (x==\'a\'||x==\'e\'||x==\'i\'||x==\'o\'||x==\'u\') c++; } return c;', [['Hallo Welt',3],['Java Programmierung',7],['xyz',0]]],
    ['Mittel', 'zaehleKonsonanten', 'int', 'public static int zaehleKonsonanten(String s)', 'Konsonanten zählen', 'Alle Buchstaben außer Vokale (ohne Leer-/Satzzeichen).', 's = s.toLowerCase(); int c = 0; for (int i = 0; i < s.length(); i++) { char x = s.charAt(i); if (Character.isLetter(x) && x!=\'a\' && x!=\'e\' && x!=\'i\' && x!=\'o\' && x!=\'u\') c++; } return c;', [['Hallo Welt',6],['Java!',2],['AEIOU',0]]],
    ['Mittel', 'zaehleWoerter', 'int', 'public static int zaehleWoerter(String s)', 'Wörter zählen (inkl. Mehrfach-Spaces)', 'Zähle alle nicht-leeren Wörter getrennt durch Leerzeichen.', 'String[] w = s.split(" "); int c = 0; for (int i = 0; i < w.length; i++) if (w[i].length() > 0) c++; return c;', [['Hallo liebe Welt',3],['  Java   ist   toll  ',3],['',0]]],
    ['Mittel', 'ersetzeBuchstabe', 'String', 'public static String ersetzeBuchstabe(String s, char alt, char neu)', 'Zeichen ersetzen', 'Ersetze jedes alt durch neu.', 'String r = ""; for (int i = 0; i < s.length(); i++) r += (s.charAt(i) == alt ? neu : s.charAt(i)); return r;', [['Banane','a','o','Bonone'],['aaa','a','b','bbb']]],
    ['Schwer', 'zaehleWoerterMitAnfang', 'int', 'public static int zaehleWoerterMitAnfang(String s, char a)', 'Wörter mit Anfangsbuchstabe', 'Zähle Wörter, die mit a beginnen (IgnoreCase).', 'char z = Character.toLowerCase(a); String[] w = s.split(" "); int c = 0; for (int i = 0; i < w.length; i++) if (w[i].length() > 0 && Character.toLowerCase(w[i].charAt(0)) == z) c++; return c;', [['Anna arbeitet am Abend','a',4],['  Brot  Butter ','b',2]]],
    ['Schwer', 'haeufigsterBuchstabeAnzahl', 'int', 'public static int haeufigsterBuchstabeAnzahl(String s, char b1, char b2)', 'Häufigeren von 2 Buchstaben', 'Gib die größere Anzahl von b1 und b2 (IgnoreCase) zurück.', 's = s.toLowerCase(); char c1 = Character.toLowerCase(b1), c2 = Character.toLowerCase(b2); int k1 = 0, k2 = 0; for (int i = 0; i < s.length(); i++) { if (s.charAt(i) == c1) k1++; if (s.charAt(i) == c2) k2++; } return Math.max(k1, k2);', [['Programmieren','r','e',3],['Mississippi','s','i',4]]],
    ['Leicht', 'dreheUm', 'String', 'public static String dreheUm(String w)', 'String umdrehen', 'Gib w rückwärts zurück.', 'String r = ""; for (int i = w.length() - 1; i >= 0; i--) r += w.charAt(i); return r;', [['Java','avaJ'],['Anna','annA']]],
    ['Leicht', 'istPalindromExakt', 'boolean', 'public static boolean istPalindromExakt(String w)', 'Palindrom (exakt)', 'Prüfe ob w exakt ein Palindrom ist.', 'String r = ""; for (int i = w.length() - 1; i >= 0; i--) r += w.charAt(i); return w.equals(r);', [['anna',true],['Anna',false]]],
    ['Leicht', 'istPalindromIgnoreCase', 'boolean', 'public static boolean istPalindromIgnoreCase(String w)', 'Palindrom (IgnoreCase)', 'Prüfe ob w ohne Groß-/Kleinschreibung ein Palindrom ist.', 'String r = ""; for (int i = w.length() - 1; i >= 0; i--) r += w.charAt(i); return w.equalsIgnoreCase(r);', [['Anna',true],['Lagerregal',true],['Java',false]]],
    ['Mittel', 'istZahlPalindrom', 'boolean', 'public static boolean istZahlPalindrom(int n)', 'Zahlen-Palindrom', 'Prüfe ob Zahl n ein Palindrom ist.', 'String s = "" + n, r = ""; for (int i = s.length() - 1; i >= 0; i--) r += s.charAt(i); return s.equals(r);', [[12321,true],[1234,false],[7,true]]],
    ['Mittel', 'istSatzPalindrom', 'boolean', 'public static boolean istSatzPalindrom(String s)', 'Satz-Palindrom (ohne Spaces)', 'Ignoriere Leerzeichen & Groß-/Kleinschreibung.', 's = s.replace(" ", ""); String r = ""; for (int i = s.length() - 1; i >= 0; i--) r += s.charAt(i); return s.equalsIgnoreCase(r);', [['Nie solo sein',true],['Hallo Welt',false]]],
    ['Mittel', 'spiegleZuPalindrom', 'String', 'public static String spiegleZuPalindrom(String w)', 'Zum Palindrom spiegeln', 'Hänge w rückwärts an w an.', 'String r = ""; for (int i = w.length() - 1; i >= 0; i--) r += w.charAt(i); return w + r;', [['Java','JavaavaJ'],['ab','abba']]],
    ['Mittel', 'istSpiegelPaar', 'boolean', 'public static boolean istSpiegelPaar(String a, String b)', 'Spiegel-Wortpaar (Regal/Lager)', 'Ist a rückwärts gleich b (IgnoreCase)?', 'String r = ""; for (int i = a.length() - 1; i >= 0; i--) r += a.charAt(i); return r.equalsIgnoreCase(b);', [['Regal','Lager',true],['Java','C',false]]],
    ['Schwer', 'istPalindromBereinigt', 'boolean', 'public static boolean istPalindromBereinigt(String t)', 'Palindrom ohne Satzzeichen', 'Ignoriere alle Nicht-Buchstaben & Groß-/Kleinschreibung.', 'String c = ""; for (int i = 0; i < t.length(); i++) if (Character.isLetter(t.charAt(i))) c += Character.toLowerCase(t.charAt(i)); String r = ""; for (int i = c.length() - 1; i >= 0; i--) r += c.charAt(i); return c.equals(r);', [['Trug Tim eine so helle Hose nie mit Gurt?',true],['Kein Palindrom.',false]]],
    ['Schwer', 'zaehlePalindromWoerter', 'int', 'public static int zaehlePalindromWoerter(String s)', 'Palindrom-Wörter im Satz zählen', 'Zähle alle nicht-leeren Palindrom-Wörter.', 'String[] w = s.split(" "); int c = 0; for (int i = 0; i < w.length; i++) { String x = w[i]; if (x.length() == 0) continue; String r = ""; for (int j = x.length() - 1; j >= 0; j--) r += x.charAt(j); if (x.equalsIgnoreCase(r)) c++; } return c;', [['Anna und Otto im Lagerregal',3],['Hallo Welt',0]]],
    ['Schwer', 'laengstesPalindromWort', 'String', 'public static String laengstesPalindromWort(String s)', 'Längstes Palindrom-Wort', 'Finde das längste Palindrom-Wort im Satz.', 'String[] w = s.split(" "); String best = ""; for (int i = 0; i < w.length; i++) { String x = w[i]; if (x.length() == 0) continue; String r = ""; for (int j = x.length() - 1; j >= 0; j--) r += x.charAt(j); if (x.equalsIgnoreCase(r) && x.length() > best.length()) best = x; } return best;', [['Otto sieht das Lagerregal','Lagerregal'],['Hallo Java','']]],
  ];
  t2Tasks.forEach((f, i) => {
    const tests = f[7].map((row, ti) => ({ args: row.slice(0, -1), expected: row[row.length - 1], visible: ti < 2 }));
    list.push(mkEx('testat2', i + 1, f[0], `Testat2Aufg${i + 1}`, f[1], f[2], f[3], f[4], f[5], 'Nutze saubere Schleifengrenzen und String-/char-Hilfsmethoden.', `        ${f[6]}`, tests));
  });

  const t2ScannerTasks = [
    {
      diff: 'Mittel', cls: 'Testat2Scanner1', ret: 'int',
      title: 'Scanner: Buchstabe in Satz zählen (Testat 2)',
      desc: 'Lies mit EINEM Scanner zuerst eine komplette Textzeile (sc.nextLine()) und danach ein einzelnes Zeichen (sc.next().charAt(0)) ein. Gib aus, wie oft das Zeichen (unabhängig von Groß-/Kleinschreibung) im Satz vorkommt.',
      mainReq: 'Genau EIN Scanner(System.in); nutze toLowerCase() und charAt(i) in einer Schleife.',
      hint: 'String satz = sc.nextLine().toLowerCase(); char b = Character.toLowerCase(sc.next().charAt(0));',
      tpl: `import java.util.Scanner;\n\npublic class Testat2Scanner1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Satz und gesuchten Buchstaben einlesen, Vorkommen zaehlen\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat2Scanner1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String satz = sc.nextLine().toLowerCase();\n        char gesucht = Character.toLowerCase(sc.next().charAt(0));\n        int count = 0;\n        for (int i = 0; i < satz.length(); i++) {\n            if (satz.charAt(i) == gesucht) {\n                count++;\n            }\n        }\n        System.out.println(count);\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: 'Hallo liebe Welt\nl', expected: '4' },
        { stdin: 'Anna mag Ananas\na', expected: '6' },
        { stdin: 'Java Programmierung\nz', expected: '0' },
      ],
    },
    {
      diff: 'Leicht', cls: 'Testat2Scanner2', ret: 'int',
      title: 'Scanner: Zahlenreihe summieren bis 0 (Testat 2)',
      desc: 'Lies beliebig viele Ganzzahlen mit EINEM Scanner in einer while-Schleife ein, bis der Wert 0 eingegeben wird (Abbruchwert). Gib die Summe aller zuvor eingegebenen Zahlen aus (Skript-Klassiker).',
      mainReq: 'Lies die erste Zahl vor der while-Schleife ein und die nächste jeweils am Ende des Schleifenkörpers.',
      hint: 'int zahl = sc.nextInt(); while (zahl != 0) { summe += zahl; zahl = sc.nextInt(); }',
      tpl: `import java.util.Scanner;\n\npublic class Testat2Scanner2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Zahlen bis zur 0 einlesen und aufsummieren\n        sc.close();\n    }\n}`,
      sol: `import java.util.Scanner;\n\npublic class Testat2Scanner2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int summe = 0;\n        int zahl = sc.nextInt();\n        while (zahl != 0) {\n            summe += zahl;\n            zahl = sc.nextInt();\n        }\n        System.out.println(summe);\n        sc.close();\n    }\n}`,
      mainTests: [
        { stdin: '5\n10\n3\n0', expected: '18' },
        { stdin: '-2\n7\n5\n0', expected: '10' },
        { stdin: '0', expected: '0' },
      ],
    },
  ];
  t2ScannerTasks.forEach((s, idx) => {
    list.push(mkEx('testat2', t2Tasks.length + idx + 1, s.diff, s.cls, 'main', s.ret, 'public static void main(String[] args)', s.title, s.desc, s.hint, '', [], {
      mode: 'main', singleScanner: true, mainReq: s.mainReq, template: s.tpl, solution: s.sol, mainTests: s.mainTests
    }));
  });

  const t3Tasks = [
    ['Leicht', 'arraySumme', 'int', 'public static int arraySumme(int[] a)', 'Summe aller Array-Elemente', 'Addiere alle Werte in a.', 'int s = 0; for (int i = 0; i < a.length; i++) s += a[i]; return s;', [[[1,2,3,4],10],[[],0],[[-2,5],3]]],
    ['Leicht', 'arrayMax', 'int', 'public static int arrayMax(int[] a)', 'Maximum im Array finden', 'Gib das größte Element aus dem nicht-leeren Array a zurück.', 'int m = a[0]; for (int i = 1; i < a.length; i++) if (a[i] > m) m = a[i]; return m;', [[[3,9,2,7],9],[[-5,-2,-9],-2]]],
    ['Leicht', 'arrayMin', 'int', 'public static int arrayMin(int[] a)', 'Minimum im Array finden', 'Gib das kleinste Element aus dem nicht-leeren Array a zurück.', 'int m = a[0]; for (int i = 1; i < a.length; i++) if (a[i] < m) m = a[i]; return m;', [[[3,9,2,7],2],[[-5,-2,-9],-9]]],
    ['Leicht', 'istVorhanden', 'boolean', 'public static boolean istVorhanden(int[] a, int z)', 'Prüfen ob Zahl im Array (Testat 3)', 'Gib true zurück wenn z in a vorkommt.', 'for (int i = 0; i < a.length; i++) if (a[i] == z) return true; return false;', [[[1,5,8],5,true],[[1,5,8],3,false]]],
    ['Leicht', 'erstePosition', 'int', 'public static int erstePosition(int[] a, int z)', 'Erste Position im Array (Testat 3)', 'Gib den ersten Index von z zurück, oder -1 wenn nicht vorhanden.', 'for (int i = 0; i < a.length; i++) if (a[i] == z) return i; return -1;', [[[4,7,2,7,9],7,1],[[1,2,3],9,-1]]],
    ['Leicht', 'letztePosition', 'int', 'public static int letztePosition(int[] a, int z)', 'Letzte Position im Array', 'Gib den letzten Index von z zurück, oder -1.', 'for (int i = a.length - 1; i >= 0; i--) if (a[i] == z) return i; return -1;', [[[4,7,2,7,9],7,3],[[1,2,3],9,-1]]],
    ['Leicht', 'zaehleImArray', 'int', 'public static int zaehleImArray(int[] a, int z)', 'Häufigkeit im int[] zählen', 'Zähle, wie oft z in a vorkommt.', 'int c = 0; for (int i = 0; i < a.length; i++) if (a[i] == z) c++; return c;', [[[1,2,2,3,2],2,3],[[1,2],5,0]]],
    ['Leicht', 'addiereVektoren', 'int[]', 'public static int[] addiereVektoren(int[] a, int[] b)', 'Zwei Vektoren addieren (Testat 3)', 'Gib ein neues Array c mit c[i] = a[i] + b[i] zurück.', 'int[] c = new int[a.length]; for (int i = 0; i < a.length; i++) c[i] = a[i] + b[i]; return c;', [[[1,2,3],[4,5,6],[5,7,9]],[[0,-1],[2,1],[2,0]]]],
    ['Leicht', 'doppelt', 'int[]', 'public static int[] doppelt(int[] a)', 'Array-Werte verdoppeln (Ü06)', 'Gib ein neues Array mit den doppelten Werten zurück.', 'int[] c = new int[a.length]; for (int i = 0; i < a.length; i++) c[i] = a[i] * 2; return c;', [[[2,4,-3],[4,8,-6]],[[0,5],[0,10]]]],
    ['Leicht', 'istAufsteigend', 'boolean', 'public static boolean istAufsteigend(int[] a)', 'Aufsteigend sortiert? (Testat 3)', 'Gib true zurück wenn a[i] <= a[i+1] für alle i gilt.', 'for (int i = 0; i < a.length - 1; i++) if (a[i] > a[i + 1]) return false; return true;', [[[1,2,2,5],true],[[1,4,3],false],[[7],true]]],
    ['Mittel', 'istAbsteigend', 'boolean', 'public static boolean istAbsteigend(int[] a)', 'Absteigend sortiert?', 'Gib true zurück wenn a[i] >= a[i+1] für alle i gilt.', 'for (int i = 0; i < a.length - 1; i++) if (a[i] < a[i + 1]) return false; return true;', [[[9,5,5,1],true],[[5,2,3],false]]],
    ['Mittel', 'skalarprodukt', 'int', 'public static int skalarprodukt(int[] a, int[] b)', 'Skalarprodukt zweier Vektoren', 'Berechne Summe(a[i] * b[i]).', 'int s = 0; for (int i = 0; i < a.length; i++) s += a[i] * b[i]; return s;', [[[1,2,3],[4,5,6],32],[[2,0],[5,9],10]]],
    ['Mittel', 'arrayUmdrehen', 'int[]', 'public static int[] arrayUmdrehen(int[] a)', 'Array umkehren (Kopie)', 'Gib ein neues Array mit umgekehrter Reihenfolge zurück.', 'int[] r = new int[a.length]; for (int i = 0; i < a.length; i++) r[i] = a[a.length - 1 - i]; return r;', [[[1,2,3,4],[4,3,2,1]],[[5],[5]]]],
    ['Mittel', 'deleteElements', 'int[]', 'public static int[] deleteElements(int[] a, int wert)', 'Elemente löschen (Probeklausur)', 'Kopie ohne wert, Original unverändert!', 'int c = 0; for (int i = 0; i < a.length; i++) if (a[i] != wert) c++; int[] r = new int[c]; int k = 0; for (int i = 0; i < a.length; i++) if (a[i] != wert) r[k++] = a[i]; return r;', [[[4,-3,17,6,-3,9],-3,[4,17,6,9]],[[1,1,1],1,[]]]],
    ['Mittel', 'viererfolge', 'boolean', 'public static boolean viererfolge(int[] a)', 'Viererfolge erkennen (Ü06)', 'Mindestens 4 gleiche Elemente direkt hintereinander.', 'int z = 1; for (int i = 1; i < a.length; i++) { if (a[i] == a[i-1]) { z++; if (z == 4) return true; } else z = 1; } return false;', [[[2,3,3,3,3,9],true],[[1,2,2,2,3],false]]],
    ['Mittel', 'filtereGerade', 'int[]', 'public static int[] filtereGerade(int[] a)', 'Nur gerade Zahlen filtern', 'Gib ein neues Array mit allen geraden Zahlen aus a zurück.', 'int c = 0; for (int i = 0; i < a.length; i++) if (a[i] % 2 == 0) c++; int[] r = new int[c]; int k = 0; for (int i = 0; i < a.length; i++) if (a[i] % 2 == 0) r[k++] = a[i]; return r;', [[[1,2,3,4,6],[2,4,6]],[[1,3,5],[]]]],
    ['Mittel', 'quadrateFiltern', 'int[]', 'public static int[] quadrateFiltern(int[] a)', 'Quadratzahlen filtern (Ü06)', 'Filtere alle Quadratzahlen (>=0) aus a heraus.', 'int[] tmp = new int[a.length]; int k = 0; for (int i = 0; i < a.length; i++) { if (a[i] >= 0) { int w = (int) Math.sqrt(a[i]); if (w * w == a[i]) tmp[k++] = a[i]; } } return Arrays.copyOf(tmp, k);', [[[5,1,25,6,9],[1,25,9]],[[2,3,7],[]]]],
    ['Mittel', 'filtereMehrfache', 'int[]', 'public static int[] filtereMehrfache(int[] a)', 'Duplikate entfernen (Ü07)', 'Behalte jedes Element nur beim ersten Auftreten.', 'int[] tmp = new int[a.length]; int k = 0; for (int i = 0; i < a.length; i++) { boolean da = false; for (int j = 0; j < k; j++) if (tmp[j] == a[i]) da = true; if (!da) tmp[k++] = a[i]; } return Arrays.copyOf(tmp, k);', [[[3,19,44,19,3,5],[3,19,44,5]],[[2,2,2],[2]]]],
    ['Mittel', 'zweitGroesste', 'int', 'public static int zweitGroesste(int[] a)', 'Zweitgrößte Zahl finden', 'Finde das zweitgrößte Element (bei mind. 2 verschiedenen Zahlen).', 'int max1 = Integer.MIN_VALUE, max2 = Integer.MIN_VALUE; for (int i = 0; i < a.length; i++) { if (a[i] > max1) { max2 = max1; max1 = a[i]; } else if (a[i] > max2 && a[i] < max1) { max2 = a[i]; } } return max2;', [[[10,5,20,8],10],[[1,9,9,3],3]]],
    ['Mittel', 'rotiereRechts', 'int[]', 'public static int[] rotiereRechts(int[] a)', 'Array um 1 nach rechts rotieren', 'Letztes Element wandert nach Index 0.', 'if (a.length <= 1) return a; int[] r = new int[a.length]; r[0] = a[a.length - 1]; for (int i = 1; i < a.length; i++) r[i] = a[i - 1]; return r;', [[[1,2,3,4],[4,1,2,3]],[[9],[9]]]],
    ['Mittel', 'matrixSumme', 'int', 'public static int matrixSumme(int[][] m)', '2D-Array: Gesamtsumme', 'Summiere alle Elemente einer 2D-Matrix.', 'int s = 0; for (int i = 0; i < m.length; i++) for (int j = 0; j < m[i].length; j++) s += m[i][j]; return s;', [[[[1,2],[3,4]],10],[[[5,-2],[1,6]],10]]],
    ['Mittel', 'findeReiheMitMaxSumme', 'int[]', 'public static int[] findeReiheMitMaxSumme(int[][] m)', '2D-Array: Zeile mit Max-Summe (Testat 3)', 'Gib die Zeile (int[]) mit der größten Zeilensumme zurück.', 'int max = Integer.MIN_VALUE; int[] best = null; for (int i = 0; i < m.length; i++) { int s = 0; for (int j = 0; j < m[i].length; j++) s += m[i][j]; if (s > max) { max = s; best = m[i]; } } return best;', [[[[1,2],[9,1],[3,4]],[9,1]],[[[5,5],[1,2]],[5,5]]]],
    ['Mittel', 'maxZeilenIndex', 'int', 'public static int maxZeilenIndex(int[][] m)', '2D-Array: Index der Max-Zeile', 'Gib den Index der Zeile mit der größten Summe zurück.', 'int max = Integer.MIN_VALUE, idx = 0; for (int i = 0; i < m.length; i++) { int s = 0; for (int j = 0; j < m[i].length; j++) s += m[i][j]; if (s > max) { max = s; idx = i; } } return idx;', [[[[1,2],[9,1],[3,4]],1],[[[8,2],[1,2]],0]]],
    ['Mittel', 'hauptDiagonaleSumme', 'int', 'public static int hauptDiagonaleSumme(int[][] m)', '2D-Array: Hauptdiagonale', 'Summe aller m[i][i] einer quadratischen Matrix.', 'int s = 0; for (int i = 0; i < m.length; i++) s += m[i][i]; return s;', [[[[1,2,3],[4,5,6],[7,8,9]],15],[[[2,0],[0,8]],10]]],
    ['Mittel', 'beideDiagonalen', 'double', 'public static double beideDiagonalen(double[][] m)', '2D-Array: Beide Diagonalen (MP3)', 'Summe aus Haupt- und Nebendiagonale.', 'double s = 0; for (int i = 0; i < m.length; i++) s += m[i][i] + m[i][m.length - 1 - i]; return s;', [[[[1,2,3],[4,5,6],[7,8,9]],30.0],[[[1,2],[3,4]],10.0]]],
    ['Schwer', 'spaltenSummeMax', 'int', 'public static int spaltenSummeMax(int[][] m)', '2D-Array: Größte Spaltensumme', 'Berechne für jede Spalte j die Summe und gib die größte zurück.', 'int max = Integer.MIN_VALUE; for (int j = 0; j < m[0].length; j++) { int s = 0; for (int i = 0; i < m.length; i++) s += m[i][j]; if (s > max) max = s; } return max;', [[[[1,9,2],[3,4,5]],13],[[[5,1],[2,1]],7]]],
    ['Schwer', 'istSymmetrisch', 'boolean', 'public static boolean istSymmetrisch(int[][] m)', '2D-Array: Symmetrische Matrix?', 'Prüfe ob m[i][j] == m[j][i] für alle i, j.', 'for (int i = 0; i < m.length; i++) for (int j = 0; j < m[i].length; j++) if (m[i][j] != m[j][i]) return false; return true;', [[[[1,2,3],[2,5,6],[3,6,9]],true],[[[1,2],[3,4]],false]]],
    ['Schwer', 'transponiere', 'int[][]', 'public static int[][] transponiere(int[][] m)', '2D-Array: Matrix transponieren', 'Vertausche Zeilen und Spalten (r×c -> c×r).', 'int r = m.length, c = m[0].length; int[][] t = new int[c][r]; for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) t[j][i] = m[i][j]; return t;', [[[[1,2,3],[4,5,6]],[[1,4],[2,5],[3,6]]]]],
    ['Schwer', 'maxPosition2D', 'int[]', 'public static int[] maxPosition2D(int[][] m)', '2D-Array: Position des Maximums (K2025)', 'Gib {zeile, spalte} des größten Wertes in m zurück.', 'int max = m[0][0], r = 0, c = 0; for (int i = 0; i < m.length; i++) for (int j = 0; j < m[i].length; j++) if (m[i][j] > max) { max = m[i][j]; r = i; c = j; } return new int[]{r, c};', [[[[1,10,-1],[100,2,3]],[1,0]],[[[5,2],[1,9]],[1,1]]]],
    ['Schwer', 'randSumme2D', 'int', 'public static int randSumme2D(int[][] m)', '2D-Array: Summe des äußeren Randes', 'Addiere alle Elemente am Rand der Matrix.', 'int s = 0; for (int i = 0; i < m.length; i++) for (int j = 0; j < m[i].length; j++) if (i==0 || i==m.length-1 || j==0 || j==m[i].length-1) s += m[i][j]; return s;', [[[[1,2,3],[4,9,6],[7,8,9]],40],[[[1,1],[1,1]],4]]],
    ['Leicht', 'fakultaet', 'long', 'public static long fakultaet(int n)', 'Rekursion: Fakultät n!', 'Berechne n! rekursiv (0! = 1).', 'if (n <= 1) return 1; return n * fakultaet(n - 1);', [[0,1],[5,120],[6,720]]],
    ['Leicht', 'gaussRek', 'int', 'public static int gaussRek(int n)', 'Rekursion: Summe 1..n', 'Berechne 1 + 2 + ... + n rekursiv.', 'if (n <= 0) return 0; return n + gaussRek(n - 1);', [[5,15],[10,55],[0,0]]],
    ['Leicht', 'potenzRek', 'long', 'public static long potenzRek(int basis, int exp)', 'Rekursion: Potenz a^b', 'Berechne basis^exp rekursiv (exp >= 0).', 'if (exp == 0) return 1; return basis * potenzRek(basis, exp - 1);', [[2,5,32],[3,0,1],[5,3,125]]],
    ['Mittel', 'fibonacciRek', 'long', 'public static long fibonacciRek(int n)', 'Rekursion: Fibonacci (Ü08)', 'fib(1)=1, fib(2)=1, fib(n)=fib(n-1)+fib(n-2).', 'if (n <= 2) return 1; return fibonacciRek(n - 1) + fibonacciRek(n - 2);', [[1,1],[6,8],[10,55]]],
    ['Mittel', 'quersummeRek', 'int', 'public static int quersummeRek(int n)', 'Rekursion: Quersumme (Ü08)', 'Berechne die Quersumme von n rekursiv.', 'if (n == 0) return 0; return (n % 10) + quersummeRek(n / 10);', [[234,9],[9012,12],[0,0]]],
    ['Mittel', 'reverseRek', 'String', 'public static String reverseRek(String s)', 'Rekursion: String umdrehen (Ü08)', 'Drehe s rekursiv mit substring(1) um.', 'if (s.length() <= 1) return s; return reverseRek(s.substring(1)) + s.charAt(0);', [['abcd','dcba'],['Java','avaJ']]],
    ['Mittel', 'ggtRek', 'int', 'public static int ggtRek(int a, int b)', 'Rekursion: Euklidischer ggT', 'Berechne ggT(a, b) rekursiv: b == 0 ? a : ggtRek(b, a % b).', 'if (b == 0) return Math.abs(a); return ggtRek(b, a % b);', [[48,18,6],[17,5,1],[12,12,12]]],
    ['Schwer', 'istPalindromRek', 'boolean', 'public static boolean istPalindromRek(String s)', 'Rekursion: Palindrom-Prüfung', 'Prüfe rekursiv ob erstes == letztes Zeichen und Mitte Palindrom ist.', 'if (s.length() <= 1) return true; if (Character.toLowerCase(s.charAt(0)) != Character.toLowerCase(s.charAt(s.length() - 1))) return false; return istPalindromRek(s.substring(1, s.length() - 1));', [['Anna',true],['Java',false],['Lagerregal',true]]],
    ['Schwer', 'ziffernAnzahlRek', 'int', 'public static int ziffernAnzahlRek(int n)', 'Rekursion: Ziffern zählen', 'Zähle die Stellen einer positiven Zahl n rekursiv.', 'if (n < 10) return 1; return 1 + ziffernAnzahlRek(n / 10);', [[12345,5],[7,1],[100,3]]],
    ['Schwer', 'rekQuadrat', 'int', 'public static int rekQuadrat(int n)', 'Rekursion: f(n) = f(n-1) + 2n - 1 (Ü08)', 'Implementiere f(1)=1, f(n)=f(n-1)+2*n-1 rekursiv (= n^2).', 'if (n <= 1) return 1; return rekQuadrat(n - 1) + 2 * n - 1;', [[1,1],[5,25],[8,64]]],
  ];
  t3Tasks.forEach((f, i) => {
    const tests = f[7].map((row, ti) => ({ args: row.slice(0, -1), expected: row[row.length - 1], visible: ti < 2 }));
    list.push(mkEx('testat3', i + 1, f[0], `Testat3Aufg${i + 1}`, f[1], f[2], f[3], f[4], f[5], 'Achte auf Array-Grenzen (length - 1) bzw. rekursive Abbruchbedingung.', `        ${f[6]}`, tests, { imports: 'import java.util.Arrays;' }));
  });

  const t4Templates = [
    { diff: 'Leicht', cls: 'Zaehler', title: 'Klasse Zaehler (inkrement/reset)', desc: 'Attribut private int wert, Zaehler(), erhoehe(), reset(), getWert().',
      tpl: `public class Zaehler {\n    private int wert = 0;\n    public void erhoehe() {}\n    public void reset() {}\n    public int getWert() { return 0; }\n}`,
      sol: `public class Zaehler {\n    private int wert = 0;\n    public void erhoehe() { this.wert++; }\n    public void reset() { this.wert = 0; }\n    public int getWert() { return this.wert; }\n}`,
      ht: [{ name: '2x erhoehe() -> 2, reset() -> 0', fn: c => { const z = new c.Zaehler(); z.erhoehe(); z.erhoehe(); const a = z.getWert(); z.reset(); return a === 2 && z.getWert() === 0; } }]
    },
    { diff: 'Leicht', cls: 'Rechteck', title: 'Klasse Rechteck (Fläche & Umfang)', desc: 'Konstruktor Rechteck(double a, double b), flaeche(), umfang().',
      tpl: `public class Rechteck {\n    private double a, b;\n    public Rechteck(double a, double b) { this.a = a; this.b = b; }\n    public double flaeche() { return 0; }\n    public double umfang() { return 0; }\n}`,
      sol: `public class Rechteck {\n    private double a, b;\n    public Rechteck(double a, double b) { this.a = a; this.b = b; }\n    public double flaeche() { return this.a * this.b; }\n    public double umfang() { return 2 * (this.a + this.b); }\n}`,
      ht: [{ name: 'Rechteck(3,4): Fläche 12, Umfang 14', fn: c => { const r = new c.Rechteck(3, 4); return r.flaeche() === 12 && r.umfang() === 14; } }]
    },
    { diff: 'Leicht', cls: 'Kreis', title: 'Klasse Kreis (Radius, Fläche, Durchmesser)', desc: 'Kreis(double r), getDurchmesser(), flaeche().',
      tpl: `public class Kreis {\n    private double r;\n    public Kreis(double r) { this.r = r; }\n    public double getDurchmesser() { return 0; }\n    public double flaeche() { return 0; }\n}`,
      sol: `public class Kreis {\n    private double r;\n    public Kreis(double r) { this.r = r; }\n    public double getDurchmesser() { return 2 * this.r; }\n    public double flaeche() { return Math.PI * this.r * this.r; }\n}`,
      ht: [{ name: 'Kreis(2): Durchmesser 4, Fläche ~12.566', fn: c => { const k = new c.Kreis(2); return k.getDurchmesser() === 4 && Math.abs(k.flaeche() - 4 * Math.PI) < 0.01; } }]
    },
    { diff: 'Leicht', cls: 'Punkt2D', title: 'Klasse Punkt2D (bewege & abstand)', desc: 'Punkt2D(double x, double y), bewege(dx, dy), abstand(Punkt2D p).',
      tpl: `public class Punkt2D {\n    public double x, y;\n    public Punkt2D(double x, double y) { this.x = x; this.y = y; }\n    public void bewege(double dx, double dy) {}\n    public double abstand(Punkt2D p) { return 0; }\n}`,
      sol: `public class Punkt2D {\n    public double x, y;\n    public Punkt2D(double x, double y) { this.x = x; this.y = y; }\n    public void bewege(double dx, double dy) { this.x += dx; this.y += dy; }\n    public double abstand(Punkt2D p) { return Math.sqrt((p.x - this.x)*(p.x - this.x) + (p.y - this.y)*(p.y - this.y)); }\n}`,
      ht: [{ name: '(0,0) -> (3,4) Abstand 5.0', fn: c => Math.abs(new c.Punkt2D(0,0).abstand(new c.Punkt2D(3,4)) - 5.0) < 0.001 }]
    },
    { diff: 'Mittel', cls: 'Parkhaus', title: 'Klasse Parkhaus (Klausur 2024)', desc: 'Parkhaus(int kapazitaet), boolean einfahren(), boolean ausfahren(), int freiePlaetze().',
      tpl: `public class Parkhaus {\n    private int kapazitaet, belegt = 0;\n    public Parkhaus(int kapazitaet) { this.kapazitaet = kapazitaet; }\n    public boolean einfahren() { return false; }\n    public boolean ausfahren() { return false; }\n    public int freiePlaetze() { return 0; }\n}`,
      sol: `public class Parkhaus {\n    private int kapazitaet, belegt = 0;\n    public Parkhaus(int kapazitaet) { this.kapazitaet = kapazitaet; }\n    public boolean einfahren() { if (this.belegt < this.kapazitaet) { this.belegt++; return true; } return false; }\n    public boolean ausfahren() { if (this.belegt > 0) { this.belegt--; return true; } return false; }\n    public int freiePlaetze() { return this.kapazitaet - this.belegt; }\n}`,
      ht: [{ name: 'Kapazität 2: 2x einfahren ok, 3. false, 1x ausfahren -> 1 frei', fn: c => { const p = new c.Parkhaus(2); return p.einfahren() && p.einfahren() && !p.einfahren() && p.freiePlaetze() === 0 && p.ausfahren() && p.freiePlaetze() === 1; } }]
    },
    { diff: 'Mittel', cls: 'Guthabenkonto', title: 'Vererbung: Guthabenkonto extends Konto', desc: 'Leite Guthabenkonto von Konto ab, sodass der Dispo immer 0.0 ist.',
      provided: `class Konto { private double guthaben; private double dispo; public Konto(double g, double d) { guthaben = g; dispo = d; } public double getGuthaben() { return guthaben; } public double getDispo() { return dispo; } public double abbuchen(double b) { if (guthaben + dispo >= b) guthaben -= b; return guthaben; } }`,
      tpl: `public class Guthabenkonto extends Konto {\n    public Guthabenkonto(double guthaben) {\n        super(0, 0);\n    }\n}`,
      sol: `public class Guthabenkonto extends Konto {\n    public Guthabenkonto() { super(0.0, 0.0); }\n    public Guthabenkonto(double guthaben) { super(guthaben, 0.0); }\n}`,
      ht: [{ name: 'Dispo == 0 und kein Überziehen möglich', fn: c => { const g = new c.Guthabenkonto(100); g.abbuchen(150); return (g instanceof c.Konto) && g.getDispo() === 0 && g.getGuthaben() === 100; } }]
    },
    { diff: 'Mittel', cls: 'Quadrat', title: 'Vererbung: Quadrat extends Rechteck', desc: 'Leite Quadrat(double a) von Rechteck ab (ruft super(a, a) auf).',
      provided: `class Rechteck { protected double a, b; public Rechteck(double a, double b) { this.a = a; this.b = b; } public double flaeche() { return a * b; } }`,
      tpl: `public class Quadrat extends Rechteck {\n    public Quadrat(double a) { super(0, 0); }\n}`,
      sol: `public class Quadrat extends Rechteck {\n    public Quadrat(double a) { super(a, a); }\n}`,
      ht: [{ name: 'Quadrat(5) ist Rechteck & hat Fläche 25', fn: c => { const q = new c.Quadrat(5); return (q instanceof c.Rechteck) && q.flaeche() === 25; } }]
    },
    { diff: 'Schwer', cls: 'Figuren', title: 'Polymorphie: Figuren-Gesamtfläche (K2024/2025)', desc: 'Klasse Figuren(Figur[] liste) mit double gesamtFlaeche().',
      provided: `class Figur { public double flaeche() { return 0; } }\nclass Rechteck extends Figur { double a,b; public Rechteck(double a, double b){this.a=a;this.b=b;} public double flaeche(){return a*b;} }\nclass Kreis extends Figur { double r; public Kreis(double r){this.r=r;} public double flaeche(){return Math.PI*r*r;} }`,
      tpl: `public class Figuren {\n    private Figur[] liste;\n    public Figuren(Figur[] liste) { this.liste = liste; }\n    public double gesamtFlaeche() { return 0.0; }\n}`,
      sol: `public class Figuren {\n    private Figur[] liste;\n    public Figuren(Figur[] liste) { this.liste = liste; }\n    public double gesamtFlaeche() {\n        double sum = 0.0;\n        for (int i = 0; i < this.liste.length; i++) if (this.liste[i] != null) sum += this.liste[i].flaeche();\n        return sum;\n    }\n}`,
      ht: [{ name: 'Rechteck(3,4) + Kreis(1) = 12 + PI', fn: c => Math.abs(new c.Figuren([new c.Rechteck(3,4), new c.Kreis(1)]).gesamtFlaeche() - (12 + Math.PI)) < 0.01 }]
    },
    { diff: 'Schwer', cls: 'Warenkorb', title: 'Objekt-Array: Warenkorb ohne ArrayList', desc: 'Füge Preise über addPreis(double p) in ein wachsendes double[] ein und berechne summe().',
      forbidArrayList: true,
      tpl: `public class Warenkorb {\n    private double[] preise = new double[0];\n    public void addPreis(double p) {}\n    public double summe() { return 0.0; }\n    public int anzahl() { return this.preise.length; }\n}`,
      sol: `public class Warenkorb {\n    private double[] preise = new double[0];\n    public void addPreis(double p) {\n        double[] neu = new double[this.preise.length + 1];\n        for (int i = 0; i < this.preise.length; i++) neu[i] = this.preise[i];\n        neu[this.preise.length] = p;\n        this.preise = neu;\n    }\n    public double summe() { double s = 0; for (int i = 0; i < this.preise.length; i++) s += this.preise[i]; return s; }\n    public int anzahl() { return this.preise.length; }\n}`,
      ht: [{ name: '3 Preise addiert -> Anzahl 3, Summe 12.5', fn: c => { const w = new c.Warenkorb(); w.addPreis(2.5); w.addPreis(4.0); w.addPreis(6.0); return w.anzahl() === 3 && Math.abs(w.summe() - 12.5) < 0.001; } }]
    },
    { diff: 'Schwer', cls: 'Mitarbeiter', title: 'Vererbung: Mitarbeiter & Manager (+Bonus)', desc: 'Mitarbeiter(String name, double gehalt) + Manager extends Mitarbeiter mit bonus -> getJahresGehalt() = 12 * gehalt + bonus.',
      tpl: `public class Mitarbeiter {\n    protected String name; protected double gehalt;\n    public Mitarbeiter(String n, double g) { this.name = n; this.gehalt = g; }\n    public double getJahresGehalt() { return 12 * this.gehalt; }\n}\nclass Manager extends Mitarbeiter {\n    private double bonus;\n    public Manager(String n, double g, double b) { super(n, g); this.bonus = b; }\n    public double getJahresGehalt() { return 0; }\n}`,
      sol: `public class Mitarbeiter {\n    protected String name; protected double gehalt;\n    public Mitarbeiter(String n, double g) { this.name = n; this.gehalt = g; }\n    public double getJahresGehalt() { return 12 * this.gehalt; }\n}\nclass Manager extends Mitarbeiter {\n    private double bonus;\n    public Manager(String n, double g, double b) { super(n, g); this.bonus = b; }\n    public double getJahresGehalt() { return super.getJahresGehalt() + this.bonus; }\n}`,
      ht: [{ name: 'Manager(3000, 4000) -> 40000', fn: c => new c.Manager('Max', 3000, 4000).getJahresGehalt() === 40000 }]
    },
  ];

  for (let i = 0; i < 40; i++) {
    if (i < t4Templates.length) {
      const t = t4Templates[i];
      list.push(mkEx('testat4', i + 1, t.diff, t.cls, t.cls, 'void', `class ${t.cls}`, t.title, t.desc, 'Achte auf this.-Zuweisungen, super(...) und Rückgabetypen.', '', [], {
        mode: 'harness', template: t.tpl, solution: t.sol, harnessTests: t.ht, providedCode: t.provided || '', forbidArrayList: t.forbidArrayList
      }));
    } else {
      const idx = i - t4Templates.length;
      const cap = 5 + (idx % 10) * 5;
      const diff = idx < 10 ? 'Leicht' : idx < 22 ? 'Mittel' : 'Schwer';
      const clsName = `Speicher${idx + 1}`;
      const step = (idx % 4) + 1;
      list.push(mkEx('testat4', i + 1, diff, clsName, clsName, 'void', `class ${clsName} (kapazitaet=${cap}, schritt=${step})`,
        `OOP-Modell #${idx + 1}: ${clsName} (Kapazität ${cap})`,
        `Implementiere die Klasse ${clsName} mit privatem Attribut wert (Start 0) und kapazitaet (Konstruktor-Parameter). addiere(int x) erhöht wert (höchstens bis kapazitaet) und gibt true zurück, wenn voll. getWert() liefert wert, getFrei() liefert kapazitaet - wert.`,
        'Prüfe if (this.wert + x > this.kapazitaet) this.wert = this.kapazitaet; else this.wert += x;',
        '', [], {
          mode: 'harness',
          template: `public class ${clsName} {\n    private int kapazitaet;\n    private int wert = 0;\n    public ${clsName}(int kapazitaet) { this.kapazitaet = kapazitaet; }\n    public boolean addiere(int x) { return false; }\n    public int getWert() { return 0; }\n    public int getFrei() { return 0; }\n}`,
          solution: `public class ${clsName} {\n    private int kapazitaet;\n    private int wert = 0;\n    public ${clsName}(int kapazitaet) { this.kapazitaet = kapazitaet; }\n    public boolean addiere(int x) {\n        this.wert = Math.min(this.kapazitaet, this.wert + x);\n        return this.wert == this.kapazitaet;\n    }\n    public int getWert() { return this.wert; }\n    public int getFrei() { return this.kapazitaet - this.wert; }\n}`,
          harnessTests: [
            { name: `Kapazität ${cap}: +${step} -> wert=${step}, frei=${cap - step}`, fn: c => { const o = new c[clsName](cap); const full = o.addiere(step); return !full && o.getWert() === step && o.getFrei() === cap - step; } },
            { name: `Überfüllen kappt bei ${cap} und liefert true`, fn: c => { const o = new c[clsName](cap); return o.addiere(cap + 10) === true && o.getWert() === cap && o.getFrei() === 0; } },
          ]
        }));
    }
  }

  const klausurCore = [
    ['Leicht', 'berechneNote', 'int', 'public static int berechneNote(int p)', 'Probeklausur A1: Klausurnoten', '0-49->5, 50-54->4, 55-69->3, 70-84->2, 85-100->1, sonst -1.', 'if (p < 0 || p > 100) return -1; if (p < 50) return 5; if (p < 55) return 4; if (p < 70) return 3; if (p < 85) return 2; return 1;', [[72,2],[107,-1],[50,4],[85,1]]],
    ['Leicht', 'wetterStatus', 'String', 'public static String wetterStatus(int t)', 'Klausur 2025 A1: Wetter-Klassifikation', '<=0 "frostig", <=12 "kalt", <=22 "mild", >22 "warm".', 'if (t <= 0) return "frostig"; if (t <= 12) return "kalt"; if (t <= 22) return "mild"; return "warm";', [[-3,'frostig'],[8,'kalt'],[20,'mild'],[28,'warm']]],
    ['Mittel', 'berechneMaut', 'double', 'public static double berechneMaut(double km, double t, int achsen)', 'Klausur 2024 A1: LKW-Maut', '<7.5t: 0€; sonst 0.02 + (<=12t: 0.08 | <=18t: 0.11 | >18t & <=3A: 0.15 | >18t & >3A: 0.20) pro km.', 'if (t < 7.5) return 0.0; double s = 0.02 + (t <= 12 ? 0.08 : (t <= 18 ? 0.11 : (achsen <= 3 ? 0.15 : 0.20))); return Math.round(km * s * 100.0) / 100.0;', [[100,6,2,0],[100,10,2,10],[100,20,4,22]]],
    ['Mittel', 'deleteElements', 'int[]', 'public static int[] deleteElements(int[] a, int wert)', 'Probeklausur A2: ArrayDelete', 'Kopie ohne wert, Original bleibt unverändert.', 'int c = 0; for (int i = 0; i < a.length; i++) if (a[i] != wert) c++; int[] r = new int[c]; int k = 0; for (int i = 0; i < a.length; i++) if (a[i] != wert) r[k++] = a[i]; return r;', [[[4,-3,17,6,0,-3,4,9],-3,[4,17,6,0,4,9]],[[2,2],2,[]]]],
    ['Mittel', 'splitPaare', 'String[]', 'public static String[] splitPaare(String s)', 'Klausur 2025 A2: String in 2er-Paare', 'Teile "abcdef" in ["ab", "cd", "ef"] (ungerade Länge: letztes Einzelzeichen).', 'int n = (s.length() + 1) / 2; String[] r = new String[n]; for (int i = 0; i < n; i++) { int start = i * 2; r[i] = s.substring(start, Math.min(start + 2, s.length())); } return r;', [['abcdef',['ab','cd','ef']],['abcde',['ab','cd','e']]]],
    ['Mittel', 'gesamtAnstieg', 'int', 'public static int gesamtAnstieg(int[] h)', 'Klausur 2024 A2a: Bergsteigen Gesamtanstieg', 'Summiere alle positiven Höhenänderungen im Profil {100,150,170,200,180,220} -> 140.', 'int s = 0; for (int i = 1; i < h.length; i++) if (h[i] > h[i-1]) s += h[i] - h[i-1]; return s;', [[[100,150,170,200,180,220],140],[[200,150,100],0]]],
    ['Mittel', 'anzahlBergspitzen', 'int', 'public static int anzahlBergspitzen(int[] h)', 'Klausur 2024 A2b: Bergspitzen zählen', 'Zähle innere Punkte, die strikt höher als linker UND rechter Nachbar sind.', 'int c = 0; for (int i = 1; i < h.length - 1; i++) if (h[i] > h[i-1] && h[i] > h[i+1]) c++; return c;', [[[100,150,170,200,180,220],1],[[1,5,2,6,1],2]]],
    ['Mittel', 'steilsterAnstieg', 'int', 'public static int steilsterAnstieg(int[] h)', 'Klausur 2024 A2c: Steilster Anstieg', 'Gib den größten einzelnen Anstieg (h[i] - h[i-1]) zurück (mindestens 0).', 'int max = 0; for (int i = 1; i < h.length; i++) if (h[i] - h[i-1] > max) max = h[i] - h[i-1]; return max;', [[[100,150,170,200,180,220],50],[[10,5,2],0]]],
    ['Schwer', 'schneckenhaus', 'int[]', 'public static int[] schneckenhaus(int[][] m)', 'Klausur 2024 A5 (Bonus): 2D-Schneckenhaus -> 1D', 'Lies eine 2D-Matrix spiralförmig im Uhrzeigersinn in ein 1D-Array ein.', 'int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1; int[] res = new int[m.length * m[0].length]; int k = 0; while (top <= bottom && left <= right) { for (int j = left; j <= right; j++) res[k++] = m[top][j]; top++; for (int i = top; i <= bottom; i++) res[k++] = m[i][right]; right--; if (top <= bottom) { for (int j = right; j >= left; j--) res[k++] = m[bottom][j]; bottom--; } if (left <= right) { for (int i = bottom; i >= top; i--) res[k++] = m[i][left]; left++; } } return res;', [[[[1,2,3],[4,5,6],[7,8,9]],[1,2,3,6,9,8,7,4,5]],[[[1,2],[3,4]],[1,2,4,3]]]],
    ['Schwer', 'pyramidenPfadMax', 'int', 'public static int pyramidenPfadMax(int[][] p)', 'Klausur 2025 A5 (Bonus): Greedy Pyramiden-Pfad', 'Starte oben bei p[0][0] und gehe in jeder Zeile zum größeren der beiden Kinder p[r+1][c] oder p[r+1][c+1]. Gib die Pfadsumme zurück.', 'int sum = p[0][0], c = 0; for (int r = 0; r < p.length - 1; r++) { if (p[r+1][c+1] > p[r+1][c]) c = c + 1; sum += p[r+1][c]; } return sum;', [[[[2],[1,4],[9,1,2],[3,5,4,1]],12],[[[5],[2,3],[1,9,4]],17]]],
  ];

  for (let i = 0; i < 40; i++) {
    if (i < klausurCore.length) {
      const f = klausurCore[i];
      const tests = f[7].map((row, ti) => ({ args: row.slice(0, -1), expected: row[row.length - 1], visible: ti < 2 }));
      list.push(mkEx('klausur', i + 1, f[0], `KlausurAufg${i + 1}`, f[1], f[2], f[3], f[4], f[5], 'Achte genau auf Randfälle (leere Arrays, Gleichstand, Grenzen).', `        ${f[6]}`, tests, { imports: 'import java.util.Arrays;' }));
    } else {
      const k = i - klausurCore.length;
      const mod = (k % 5) + 2;
      const diff = k < 10 ? 'Leicht' : k < 20 ? 'Mittel' : 'Schwer';
      if (k % 3 === 0) {
        const thresh = 10 + k * 2;
        list.push(mkEx('klausur', i + 1, diff, `KlausurAufg${i + 1}`, 'filtereGroesserAls', 'int[]',
          'public static int[] filtereGroesserAls(int[] a, int grenze)',
          `Klausur-Drill #${k + 1}: Filtern > Grenze (${thresh})`,
          'Gib ein neues Array mit allen Elementen aus a zurück, die strikt größer als grenze sind (Original unverändert).',
          'Erst zählen, dann neues Array anlegen und kopieren.',
          '        int c = 0; for (int i = 0; i < a.length; i++) if (a[i] > grenze) c++;\n        int[] r = new int[c]; int p = 0;\n        for (int i = 0; i < a.length; i++) if (a[i] > grenze) r[p++] = a[i];\n        return r;',
          [{ args: [[5, thresh, thresh + 3, thresh + 8, 2], thresh], expected: [thresh + 3, thresh + 8], visible: true }, { args: [[1, 2], thresh], expected: [], visible: true }],
          { imports: 'import java.util.Arrays;' }
        ));
      } else if (k % 3 === 1) {
        list.push(mkEx('klausur', i + 1, diff, `KlausurAufg${i + 1}`, 'summeTeilbarDurch', 'int',
          'public static int summeTeilbarDurch(int[][] m, int teiler)',
          `Klausur-Drill #${k + 1}: 2D-Matrix Summe teilbar durch ${mod}`,
          'Summiere alle Elemente in der 2D-Matrix m, die ohne Rest durch teiler teilbar sind.',
          'Zwei verschachtelte Schleifen über m[i][j] und Prüfung m[i][j] % teiler == 0.',
          '        int s = 0;\n        for (int i = 0; i < m.length; i++) for (int j = 0; j < m[i].length; j++) if (m[i][j] % teiler == 0) s += m[i][j];\n        return s;',
          [{ args: [[[mod, 1, mod * 2], [mod * 3, mod + 1, 0]], mod], expected: mod * 6, visible: true }, { args: [[[1, 1], [1, 1]], mod], expected: 0, visible: true }]
        ));
      } else {
        list.push(mkEx('klausur', i + 1, diff, `KlausurAufg${i + 1}`, 'istAnagramm', 'boolean',
          'public static boolean istAnagramm(String a, String b)',
          `Klausur-Drill #${k + 1}: Anagramm-Prüfung (Strings & Arrays)`,
          'Prüfe ob zwei Wörter (IgnoreCase, ohne Leerzeichen) exakt die gleichen Buchstaben in beliebiger Reihenfolge enthalten.',
          'Bereinige beide Strings, vergleiche Längen und sortiere char-Arrays.',
          '        a = a.replace(" ", "").toLowerCase(); b = b.replace(" ", "").toLowerCase();\n        if (a.length() != b.length()) return false;\n        char[] ca = a.toCharArray(), cb = b.toCharArray();\n        Arrays.sort(ca); Arrays.sort(cb);\n        return Arrays.equals(ca, cb);',
          [{ args: ['Regal', 'Lager'], expected: true, visible: true }, { args: ['Java', 'Jave'], expected: false, visible: true }],
          { imports: 'import java.util.Arrays;' }
        ));
      }
    }
  }

  const extraExamTasks = [
    {
      diff: 'Schwer', cls: 'ReiseVerwaltung', method: 'gesamtPreis', ret: 'double', sig: 'class ReiseVerwaltung (Reise, Bahnreise, Flugreise)',
      title: 'Polymorphie & späte Bindung: Reise-Hierarchie (VL OOP)',
      desc: 'Gegeben ist Reise(double grundpreis) mit preis() -> grundpreis. Leite Bahnreise (20% Rabatt: 0.8 * grundpreis) und Flugreise (mit zuschlag -> grundpreis + zuschlag) ab. Implementiere in ReiseVerwaltung die Methode gesamtPreis(Reise[] reisen), die polymorph alle Preise summiert.',
      provided: `class Reise {\n    protected double grundpreis;\n    public Reise(double grundpreis) { this.grundpreis = grundpreis; }\n    public double preis() { return this.grundpreis; }\n}`,
      tpl: `public class ReiseVerwaltung {\n    public static double gesamtPreis(Reise[] reisen) {\n        return 0.0;\n    }\n}\n\nclass Bahnreise extends Reise {\n    public Bahnreise(double grundpreis) { super(grundpreis); }\n    public double preis() { return 0.0; }\n}\n\nclass Flugreise extends Reise {\n    private double zuschlag;\n    public Flugreise(double grundpreis, double zuschlag) { super(grundpreis); this.zuschlag = zuschlag; }\n    public double preis() { return 0.0; }\n}`,
      sol: `public class ReiseVerwaltung {\n    public static double gesamtPreis(Reise[] reisen) {\n        double sum = 0.0;\n        for (int i = 0; i < reisen.length; i++) {\n            if (reisen[i] != null) sum += reisen[i].preis();\n        }\n        return sum;\n    }\n}\n\nclass Bahnreise extends Reise {\n    public Bahnreise(double grundpreis) { super(grundpreis); }\n    public double preis() { return this.grundpreis * 0.8; }\n}\n\nclass Flugreise extends Reise {\n    private double zuschlag;\n    public Flugreise(double grundpreis, double zuschlag) { super(grundpreis); this.zuschlag = zuschlag; }\n    public double preis() { return this.grundpreis + this.zuschlag; }\n}`,
      ht: [
        { name: 'Bahnreise(100) + Flugreise(200, 50) + Reise(40) = 370.0', fn: c => Math.abs(c.ReiseVerwaltung.gesamtPreis([new c.Bahnreise(100), new c.Flugreise(200, 50), new c.Reise(40)]) - 370.0) < 0.01 },
        { name: 'null-Einträge im Array werden sicher übersprungen', fn: c => Math.abs(c.ReiseVerwaltung.gesamtPreis([new c.Bahnreise(50), null]) - 40.0) < 0.01 }
      ],
      sourceRef: 'VL OOP · java-quellcode-soop-vorlesung/vl/oop/reise/Reise.java',
      hints: ['Rufe super(grundpreis) im Konstruktor der Unterklassen auf.', 'Durch späte Bindung ruft reisen[i].preis() automatisch die überschriebene Methode des dynamischen Typs auf.', 'Prüfe reisen[i] != null vor dem Methodenaufruf.'],
      commonMistakes: ['instanceof-Kaskaden statt Polymorphie (späte Bindung) verwenden.', 'NullPointerException bei null-Elementen im Reise[]-Array.'],
      tags: ['Klausur', 'OOP', 'Vererbung', 'Polymorphie', 'Späte Bindung']
    },
    {
      diff: 'Schwer', cls: 'KoerperRechner', method: 'gesamtVolumen', ret: 'double', sig: 'class KoerperRechner (Koerper, Kugel, Wuerfel)',
      title: 'OOP & Vererbung: Körper, Kugel & Würfel (Übung 09)',
      desc: 'Gegeben ist die Basisklasse Koerper mit double volumen() { return 0.0; }. Implementiere Kugel(double radius) mit V = (4.0 / 3.0) * Math.PI * r^3, Wuerfel(double laenge) mit V = laenge^3 sowie KoerperRechner.gesamtVolumen(Koerper[] arr).',
      provided: `class Koerper {\n    public double volumen() { return 0.0; }\n}`,
      tpl: `public class KoerperRechner {\n    public static double gesamtVolumen(Koerper[] arr) {\n        return 0.0;\n    }\n}\n\nclass Kugel extends Koerper {\n    private double radius;\n    public Kugel(double radius) { this.radius = radius; }\n    public double volumen() { return 0.0; }\n}\n\nclass Wuerfel extends Koerper {\n    private double laenge;\n    public Wuerfel(double laenge) { this.laenge = laenge; }\n    public double volumen() { return 0.0; }\n}`,
      sol: `public class KoerperRechner {\n    public static double gesamtVolumen(Koerper[] arr) {\n        double sum = 0.0;\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] != null) sum += arr[i].volumen();\n        }\n        return sum;\n    }\n}\n\nclass Kugel extends Koerper {\n    private double radius;\n    public Kugel(double radius) { this.radius = radius; }\n    public double volumen() { return (4.0 / 3.0) * Math.PI * this.radius * this.radius * this.radius; }\n}\n\nclass Wuerfel extends Koerper {\n    private double laenge;\n    public Wuerfel(double laenge) { this.laenge = laenge; }\n    public double volumen() { return this.laenge * this.laenge * this.laenge; }\n}`,
      ht: [
        { name: 'Wuerfel(2) + Kugel(1) = 8 + (4/3)*PI', fn: c => Math.abs(c.KoerperRechner.gesamtVolumen([new c.Wuerfel(2), new c.Kugel(1)]) - (8 + (4.0 / 3.0) * Math.PI)) < 0.01 },
        { name: 'Beide erben von Koerper', fn: c => (new c.Kugel(1) instanceof c.Koerper) && (new c.Wuerfel(2) instanceof c.Koerper) }
      ],
      sourceRef: 'Übung 09 · Aufgaben 3–5 (Koerper, Kugel, Wuerfel)',
      hints: ['Achte bei der Kugel auf 4.0 / 3.0 statt 4 / 3 (Integer-Division ergäbe 1!).', 'Nutze arr[i].volumen() für späte Bindung.'],
      commonMistakes: ['4 / 3 * Math.PI ergibt 1 * Math.PI statt 4.18879!', 'Kugel oder Wuerfel vergessen extends Koerper.'],
      tags: ['Klausur', 'OOP', 'Vererbung', 'Polymorphie', 'Späte Bindung']
    },
    {
      diff: 'Mittel', cls: 'Bruch', method: 'Bruch', ret: 'void', sig: 'class Bruch (addiere, kuerze, wert, toString)',
      title: 'OOP: Klasse Bruch mit ggT-Kürzung (Übung 09 A1)',
      desc: 'Implementiere die Klasse Bruch(int zaehler, int nenner) mit wert() (double), kuerze() (mittels privatem Euklidischem ggT), addiere(Bruch b) (verändert this und kürzt!) und toString() ("z / n").',
      tpl: `public class Bruch {\n    private int zaehler;\n    private int nenner;\n    public Bruch(int zaehler, int nenner) { this.zaehler = zaehler; this.nenner = nenner; }\n    public double wert() { return 0.0; }\n    public void kuerze() {}\n    public void addiere(Bruch b) {}\n    public String toString() { return this.zaehler + " / " + this.nenner; }\n}`,
      sol: `public class Bruch {\n    private int zaehler;\n    private int nenner;\n    public Bruch(int zaehler, int nenner) { this.zaehler = zaehler; this.nenner = nenner; }\n    public double wert() { return (double) this.zaehler / this.nenner; }\n    private int ggt(int a, int b) {\n        a = Math.abs(a); b = Math.abs(b);\n        while (b != 0) { int t = a % b; a = b; b = t; }\n        return a == 0 ? 1 : a;\n    }\n    public void kuerze() {\n        int g = ggt(this.zaehler, this.nenner);\n        this.zaehler /= g;\n        this.nenner /= g;\n    }\n    public void addiere(Bruch b) {\n        this.zaehler = this.zaehler * b.nenner + b.zaehler * this.nenner;\n        this.nenner = this.nenner * b.nenner;\n        kuerze();\n    }\n    public String toString() { return this.zaehler + " / " + this.nenner; }\n}`,
      ht: [
        { name: '1/3 + 1/6 = 1/2 (gekürzt!)', fn: c => { const a = new c.Bruch(1, 3); a.addiere(new c.Bruch(1, 6)); return a.toString() === '1 / 2' && Math.abs(a.wert() - 0.5) < 0.001; } },
        { name: '2/4 gekürzt -> 1 / 2', fn: c => { const b = new c.Bruch(2, 4); b.kuerze(); return b.toString() === '1 / 2'; } }
      ],
      sourceRef: 'Übung 09 · Aufgabe 1 (Bruch)',
      hints: ['In wert() unbedingt (double) this.zaehler / this.nenner casten.', 'Addition: z = z1*n2 + z2*n1, n = n1*n2, danach kuerze() aufrufen.'],
      commonMistakes: ['Ganzzahldivision in wert() liefert 0.0 für 1/2.', 'kuerze() nach addiere() vergessen.'],
      tags: ['Klausur', 'OOP', 'Methoden', 'Mathe & Zahlen']
    },
    {
      diff: 'Leicht', cls: 'KlausurAufg44', method: 'harmonischeReihe', ret: 'double', sig: 'public static double harmonischeReihe(int n)',
      title: 'Rekursion: Harmonische Reihe 1 + 1/2 + ... + 1/n (Ü08 A2)',
      desc: 'Berechne rekursiv m(n) = 1 + 1/2 + 1/3 + ... + 1/n für n >= 1 (für n <= 0 gib 0.0 zurück). Runde das Ergebnis nicht, aber achte auf Gleitkommadivision 1.0 / n!',
      body: 'if (n <= 0) return 0.0;\n        if (n == 1) return 1.0;\n        return harmonischeReihe(n - 1) + 1.0 / n;',
      tests: [[1, 1.0], [2, 1.5], [4, 2.0833333]],
      sourceRef: 'Übung 08 · Aufgabe 2 (Rekursive Reihe)',
      hints: ['Basisfall: n == 1 liefert 1.0.', 'Rekursionsschritt: harmonischeReihe(n - 1) + 1.0 / n.'],
      commonMistakes: ['1 / n statt 1.0 / n ergibt 0 durch Integer-Division!', 'Basisfall n <= 0 fehlt -> StackOverflowError.'],
      tags: ['Klausur', 'Rekursion', 'Mathe & Zahlen']
    },
    {
      diff: 'Mittel', cls: 'KlausurAufg45', method: 'reiheBruch', ret: 'double', sig: 'public static double reiheBruch(int i)',
      title: 'Rekursion: Reihe 1/2 + 2/3 + ... + i/(i+1) (Ü08 A3)',
      desc: 'Berechne rekursiv m(i) = 1/2 + 2/3 + ... + i/(i+1) für i >= 1 (für i <= 0 gib 0.0 zurück).',
      body: 'if (i <= 0) return 0.0;\n        return reiheBruch(i - 1) + (double) i / (i + 1);',
      tests: [[1, 0.5], [2, 1.1666666], [3, 1.9166666]],
      sourceRef: 'Übung 08 · Aufgabe 3 (Rekursive Reihe)',
      hints: ['Basisfall: i <= 0 liefert 0.0.', 'Rekursionsschritt: reiheBruch(i - 1) + (double) i / (i + 1).'],
      commonMistakes: ['i / (i + 1) ohne (double)-Cast ergibt immer 0!'],
      tags: ['Klausur', 'Rekursion', 'Mathe & Zahlen']
    },
    {
      diff: 'Mittel', cls: 'KlausurAufg46', method: 'collatzSchritte', ret: 'int', sig: 'public static int collatzSchritte(int n)',
      title: 'Rekursion: Collatz-Schritte bis 1 (Skript 01 & 07)',
      desc: 'Berechne rekursiv die Anzahl Schritte der Collatz-Folge bis n == 1: Ist n gerade, halbiere (n / 2); ist n ungerade, berechne 3 * n + 1. Für n <= 1 gib 0 zurück.',
      body: 'if (n <= 1) return 0;\n        if (n % 2 == 0) return 1 + collatzSchritte(n / 2);\n        return 1 + collatzSchritte(3 * n + 1);',
      tests: [[1, 0], [6, 8], [27, 111]],
      sourceRef: 'Skript Kap. 01 (Collatz.java) · Kap. 07 Rekursion',
      hints: ['Basisfall: n <= 1 -> 0 Schritte.', 'Sonst 1 + collatzSchritte(naechstesN).'],
      commonMistakes: ['+ 1 im rekursiven Rückgabewert vergessen.', 'Endlosschleife bei n <= 0 nicht abgefangen.'],
      tags: ['Klausur', 'Rekursion', 'Mathe & Zahlen']
    },
    {
      diff: 'Mittel', cls: 'Buch', method: 'Buch', ret: 'void', sig: 'class Buch (setJahr mit IllegalArgumentException)',
      title: 'Exceptions: Buch-Validierung mit throw (VL Exceptions)',
      desc: 'In Anlehnung an Buch.java aus der Vorlesung: Implementiere setJahr(int jahr). Wenn jahr <= 1452 (vor dem Buchdruck), wirf eine IllegalArgumentException("Ungueltiges Jahr"); sonst speichere this.jahr = jahr. getJahr() liefert jahr.',
      tpl: `public class Buch {\n    private int jahr;\n    public void setJahr(int jahr) {\n        // Bei jahr <= 1452 IllegalArgumentException werfen\n    }\n    public int getJahr() { return this.jahr; }\n}`,
      sol: `public class Buch {\n    private int jahr;\n    public void setJahr(int jahr) {\n        if (jahr <= 1452) {\n            throw new IllegalArgumentException("Ungueltiges Jahr: " + jahr);\n        }\n        this.jahr = jahr;\n    }\n    public int getJahr() { return this.jahr; }\n}`,
      ht: [
        { name: 'setJahr(2024) setzt jahr auf 2024', fn: c => { const b = new c.Buch(); b.setJahr(2024); return b.getJahr() === 2024; } },
        { name: 'setJahr(1400) wirft IllegalArgumentException', fn: c => { const b = new c.Buch(); try { b.setJahr(1400); return false; } catch (e) { return e.name === 'IllegalArgumentException' || String(e).includes('Ungueltiges'); } } }
      ],
      sourceRef: 'VL 12 · vl/exception/Buch.java & UngueltigesJahrException.java',
      hints: ['Nutze throw new IllegalArgumentException("..."); für ungültige Eingaben.', 'Vergleiche mit <= 1452 (1452 selbst ist auch ungültig).'],
      commonMistakes: ['Exception nur erzeugt (new ...) statt mit throw geworfen.', 'boolean zurückgegeben statt Exception geworfen.'],
      tags: ['Klausur', 'OOP', 'Exceptions']
    },
    {
      diff: 'Leicht', cls: 'KlausurAufg48', method: 'parseOderDefault', ret: 'int', sig: 'public static int parseOderDefault(String s, int fallback)',
      title: 'Exceptions: Sicheres Integer.parseInt mit try-catch',
      desc: 'Wandle den String s mittels Integer.parseInt(s) in ein int um. Tritt beim Parsen eine Exception auf (z. B. NumberFormatException bei "abc" oder null), fange sie mit try-catch ab und gib fallback zurück.',
      body: 'try {\n            return Integer.parseInt(s);\n        } catch (Exception e) {\n            return fallback;\n        }',
      tests: [['42', -1, 42], ['abc', -1, -1], ['-7', 0, -7]],
      sourceRef: 'VL 12 · vl12-exceptions.pdf (try-catch)',
      hints: ['Packe Integer.parseInt(s) in einen try-Block.', 'Gib im catch-Block fallback zurück.'],
      commonMistakes: ['Exception nicht abgefangen -> Programmabsturz bei "abc".'],
      tags: ['Klausur', 'Exceptions', 'Strings']
    },
    {
      diff: 'Mittel', cls: 'KlausurAufg49', method: 'teileSicher', ret: 'double', sig: 'public static double teileSicher(int a, int b)',
      title: 'Exceptions: Sichere Division (throw IllegalArgumentException)',
      desc: 'Berechne den exakten Quotienten (double) a / b. Falls b == 0 ist, wirf eine IllegalArgumentException("Division durch 0").',
      body: 'if (b == 0) {\n            throw new IllegalArgumentException("Division durch 0");\n        }\n        return (double) a / b;',
      tests: [[10, 4, 2.5], [9, 3, 3.0]],
      sourceRef: 'VL 12 · vl12-exceptions.pdf (throw)',
      hints: ['Prüfe if (b == 0) vor der Division.', 'Caste (double) a / b für exakte Nachkommastellen.'],
      commonMistakes: ['a / b ohne (double)-Cast liefert Ganzzahlergebnis.', 'Bei b == 0 wird Infinity statt Exception geliefert.'],
      tags: ['Klausur', 'Exceptions', 'Mathe & Zahlen']
    },
    {
      diff: 'Leicht', cls: 'KlausurAufg50', method: 'notenDurchschnittFix', ret: 'double', sig: 'public static double notenDurchschnittFix(int[] noten)',
      title: 'Debugger-Fix: Notenrechner Integer-Division (Praktikum)',
      desc: 'Aus Praktikum Debugger Aufgabe 1: Der fehlerhafte Code berechnete double schnitt = summe / anzahl; und lieferte bei {1, 2, 3, 4} fälschlich 2.0 statt 2.5. Implementiere die korrigierte Berechnung für beliebige int[] noten (bei leerem Array 0.0).',
      body: 'if (noten == null || noten.length == 0) return 0.0;\n        int summe = 0;\n        for (int i = 0; i < noten.length; i++) summe += noten[i];\n        return (double) summe / noten.length;',
      tests: [[[1, 2, 3, 4], 2.5], [[1, 2, 2], 1.6666666], [[], 0.0]],
      sourceRef: 'Praktikum Debugger · Aufgabe-1-Notenrechner.md',
      hints: ['Zuerst int summe aufsummieren.', 'Erst beim Teilen (double) summe / noten.length casten — nicht (double)(summe / noten.length)!'],
      commonMistakes: ['(double)(summe / anzahl) castet zu spät, nachdem Nachkommastellen schon abgeschnitten wurden!'],
      tags: ['Klausur', 'Debugger', 'Arrays', 'Mathe & Zahlen']
    },
    {
      diff: 'Mittel', cls: 'KlausurAufg51', method: 'summeGeradeBisInkl', ret: 'int', sig: 'public static int summeGeradeBisInkl(int bis)',
      title: 'Debugger-Fix: Off-by-one Schleifengrenze (Praktikum)',
      desc: 'Aus Praktikum Debugger Aufgabe 2: summeGerade(10) lieferte 20 statt 30, weil die Schleife i < bis statt i <= bis prüfte. Implementiere die korrigierte Summe aller geraden Zahlen von 1 bis einschließlich bis.',
      body: 'int summe = 0;\n        for (int i = 1; i <= bis; i++) {\n            if (i % 2 == 0) summe += i;\n        }\n        return summe;',
      tests: [[10, 30], [4, 6], [1, 0]],
      sourceRef: 'Praktikum Debugger · Aufgabe-2-Fehlersuche.md',
      hints: ['Nutze i <= bis statt i < bis, damit bis selbst mitgeprüft wird.', 'Prüfe i % 2 == 0.'],
      commonMistakes: ['Off-by-one-Fehler: i < bis vergisst die obere Grenze 10.'],
      tags: ['Klausur', 'Debugger', 'Schleifen']
    },
    {
      diff: 'Schwer', cls: 'KlausurAufg52', method: 'zaehleSymbolUebergaenge', ret: 'int', sig: 'public static int zaehleSymbolUebergaenge(int[][][] gameboard, int symbol)',
      title: 'Praktikum II (Adventure-Game): 3D-Array Übergänge zählen',
      desc: 'Im Adventure-Game (Praktikum II) hat gameboard n+1 Zeilen und n Spalten. Die Zeilen 0..n-1 enthalten Übergänge gameboard[von][nach] als int[] von Symbol-Indizes (0=Alien..6=Kristall). Zeile n (letzte Zeile) kodiert Start/Endzustände und darf NICHT als Übergang gezählt werden! Zähle, wie oft symbol auf allen Übergängen vorkommt.',
      body: 'int count = 0;\n        for (int von = 0; von < gameboard.length - 1; von++) {\n            for (int nach = 0; nach < gameboard[von].length; nach++) {\n                for (int k = 0; k < gameboard[von][nach].length; k++) {\n                    if (gameboard[von][nach][k] == symbol) count++;\n                }\n            }\n        }\n        return count;',
      tests: [
        [[[[], [0], []], [[], [], [2, 0]], [[1], [], []], [[1], [0], [2]]], 0, 2],
        [[[[], [0], []], [[], [], [2]], [[1], [], []], [[1], [0], [2]]], 2, 1]
      ],
      sourceRef: 'Praktikum II · Adventure-Game (gameAFS_praII 3D-Array)',
      hints: ['Die letzte Zeile gameboard[gameboard.length - 1] enthält Zustands-Marker ({1}=Start, {2}=Ende) — Schleife nur bis gameboard.length - 1!', 'Drei verschachtelte Schleifen: von, nach, k.'],
      commonMistakes: ['Letzte Zeile versehentlich mitgezählt -> Start/End-Marker {1}/{0}/{2} verfälschen das Ergebnis!', 'Zustand 1..n (Folien) mit Index 0..n-1 verwechselt.'],
      tags: ['Klausur', 'Adventure-Game', '2D-Arrays', 'Arrays', 'Schleifen']
    }
  ];

  extraExamTasks.forEach((t, idx) => {
    const exNum = 41 + idx;
    if (t.ht) {
      list.push(mkEx('klausur', exNum, t.diff, t.cls, t.method, t.ret, t.sig, t.title, t.desc, t.hints[0], '', [], {
        mode: 'harness', template: t.tpl, solution: t.sol, harnessTests: t.ht, providedCode: t.provided || '',
        sourceRef: t.sourceRef, examRelevance: 'high', hints: t.hints, commonMistakes: t.commonMistakes, tags: t.tags
      }));
    } else {
      const tests = t.tests.map((row, ti) => ({ args: row.slice(0, -1), expected: row[row.length - 1], visible: ti < 2 }));
      list.push(mkEx('klausur', exNum, t.diff, t.cls, t.method, t.ret, t.sig, t.title, t.desc, t.hints[0], `        ${t.body}`, tests, {
        imports: 'import java.util.Arrays;',
        sourceRef: t.sourceRef, examRelevance: 'high', hints: t.hints, commonMistakes: t.commonMistakes, tags: t.tags
      }));
    }
  });

  return list;
}

const EXERCISES = buildAll200Exercises();


function computeSoopTags(ex) {
  const tags = new Set();
  const hay = `${ex.title || ''} ${ex.description || ''} ${ex.signature || ''} ${ex.solution || ''} ${ex.section || ''}`.toLowerCase();
  if (ex.section === 'testat1') tags.add('Testat 1');
  if (ex.section === 'testat2') tags.add('Testat 2');
  if (ex.section === 'testat3') tags.add('Testat 3');
  if (ex.section === 'testat4') tags.add('Testat 4');
  if (ex.section === 'klausur') tags.add('Klausur');

  if (ex.methodName || /public\s+static\s+\w/.test(ex.signature || '')) tags.add('Methoden');
  if (/\[\]\[\]/.test(hay) || /matrix|2d|diagonale|schnecke|spalte|zeile/.test(hay)) { tags.add('2D-Arrays'); tags.add('Arrays'); }
  else if (/\[\]/.test(hay) || /array/.test(hay)) tags.add('Arrays');
  if (/for\s*\(|while\s*\(|schleife|summe|reihe|prim|pyramide/.test(hay)) tags.add('Schleifen');
  if (/pyramide|dreieck|raute|sanduhr|stern/.test(hay)) tags.add('Pyramiden');
  if (/string|charat|satz|wort|buchstabe|vokal|anagramm/.test(hay)) tags.add('Strings');
  if (/palindrom/.test(hay)) { tags.add('Palindrom'); tags.add('Strings'); }
  if (/scanner|system\.in/.test(hay)) tags.add('Scanner');
  if (/if\s*\(|fallunterscheidung|intervall|rabatt|steuer|porto|maut|tarif/.test(hay)) tags.add('if/else');
  if (/switch\s*\(/.test(hay)) tags.add('switch');
  if (/rekursiv|rekursion|fibonacci|collatz|harmonisch/.test(hay)) tags.add('Rekursion');
  if (/exception|illegalargument|try|catch|throw/.test(hay)) tags.add('Exceptions');
  if (/debugger|notenrechner|off-by-one/.test(hay)) tags.add('Debugger');
  if (/adventure|gameboard|gameafs/.test(hay)) tags.add('Adventure-Game');
  if (ex.mode === 'harness' || /\bclass\b/.test(ex.signature || '') || /konto|bank|produkt|figur|mitarbeiter|manager|warenkorb|bruch|punkt|kugel|wuerfel|reise|buch/.test(hay)) tags.add('OOP');
  if (/extends|vererb|super\(/.test(hay)) { tags.add('Vererbung'); tags.add('OOP'); }
  if (/polymorph|koerper|figur|späte bindung|reise/.test(hay)) { tags.add('Polymorphie'); tags.add('OOP'); }
  if (/ziffer|quersumme|prim|teiler|faktor|prozent|zins|pi|math\.|berechne|abstand|flaeche|volumen/.test(hay)) tags.add('Mathe & Zahlen');
  if (ex.tags && Array.isArray(ex.tags)) ex.tags.forEach(t => tags.add(t));
  return Array.from(tags);
}

const SOOP_SOURCE_OVERRIDES = {
  'ex-testat1-1': { sourceRef: 'Übung 02 · Aufgabe 1 (Rechteck)', examRelevance: 'medium' },
  'ex-testat1-2': { sourceRef: 'Übung 02 · Aufgabe 1 (Rechteck)', examRelevance: 'medium' },
  'ex-testat1-7': { sourceRef: 'Miniprojekt 1 · Kugelvolumen', examRelevance: 'medium' },
  'ex-testat1-20': { sourceRef: 'Testat 1 (WS26/27) · BMI-Einstufung', examRelevance: 'high' },
  'ex-testat1-23': { sourceRef: 'SOOP Klausur 2025 · Aufgabe 1 (Wetter)', examRelevance: 'high' },
  'ex-testat1-24': { sourceRef: 'Probeklausur (Richter) · Aufgabe 1 (Klausurnoten)', examRelevance: 'high' },
  'ex-testat1-32': { sourceRef: 'SOOP Klausur 2024 · Aufgabe 1 (LKW-Maut)', examRelevance: 'high' },
  'ex-testat1-33': { sourceRef: 'Übung 03 · Sortieren ohne Array', examRelevance: 'medium' },
  'ex-testat2-10': { sourceRef: 'Miniprojekt 2 · Dynamische Zahlenpyramide', examRelevance: 'high' },
  'ex-testat2-16': { sourceRef: 'Miniprojekt 2 · Mittlere Ziffernsumme', examRelevance: 'medium' },
  'ex-testat3-14': { sourceRef: 'Probeklausur (Richter) · Aufgabe 2 (ArrayDelete)', examRelevance: 'high' },
  'ex-testat3-17': { sourceRef: 'Übung 06 · Quadratzahlen filtern', examRelevance: 'medium' },
  'ex-testat3-18': { sourceRef: 'Übung 07 · Aufgabe 3 (filtereMehrfache)', examRelevance: 'high' },
  'ex-testat3-29': { sourceRef: 'SOOP Klausur 2025 · 2D-Max-Position', examRelevance: 'high' },
  'ex-testat3-35': { sourceRef: 'Übung 08 · Aufgabe 4 (Fibonacci)', examRelevance: 'high' },
  'ex-testat3-36': { sourceRef: 'Übung 08 · Aufgabe 5 (Quersumme rekursiv)', examRelevance: 'high' },
  'ex-testat3-37': { sourceRef: 'Übung 08 · Aufgabe 6 (String reverse rekursiv)', examRelevance: 'high' },
  'ex-testat3-40': { sourceRef: 'Übung 08 · Aufgabe 1 (f(n) = f(n-1)+2n-1)', examRelevance: 'high' },
  'ex-testat4-5': { sourceRef: 'SOOP Klausur 2024 · Parkhaus OOP', examRelevance: 'high' },
  'ex-testat4-6': { sourceRef: 'Probeklausur (Richter) · Aufgabe 4g (Guthabenkonto)', examRelevance: 'high' },
  'ex-testat4-7': { sourceRef: 'Übung 09 · Quadrat extends Rechteck', examRelevance: 'high' },
  'ex-testat4-8': { sourceRef: 'SOOP Klausur 2024/2025 · Figuren Polymorphie', examRelevance: 'high' },
  'ex-klausur-1': { sourceRef: 'Probeklausur (Richter) · Aufgabe 1 (Klausurnoten)', examRelevance: 'high' },
  'ex-klausur-2': { sourceRef: 'SOOP Klausur 2025 · Aufgabe 1 (Wetter)', examRelevance: 'high' },
  'ex-klausur-3': { sourceRef: 'SOOP Klausur 2024 · Aufgabe 1 (LKW-Maut)', examRelevance: 'high' },
  'ex-klausur-4': { sourceRef: 'Probeklausur (Richter) · Aufgabe 2 (ArrayDelete)', examRelevance: 'high' },
  'ex-klausur-5': { sourceRef: 'SOOP Klausur 2025 · Aufgabe 2 (Split-Paare)', examRelevance: 'high' },
  'ex-klausur-6': { sourceRef: 'SOOP Klausur 2024 · Aufgabe 2a (Gesamtanstieg)', examRelevance: 'high' },
  'ex-klausur-7': { sourceRef: 'SOOP Klausur 2024 · Aufgabe 2b (Bergspitzen)', examRelevance: 'high' },
  'ex-klausur-8': { sourceRef: 'SOOP Klausur 2024 · Aufgabe 2c (Steilster Anstieg)', examRelevance: 'high' },
  'ex-klausur-9': { sourceRef: 'SOOP Klausur 2024 · Bonus (2D-Schneckenhaus)', examRelevance: 'high' },
  'ex-klausur-10': { sourceRef: 'SOOP Klausur 2025 · Bonus (Pyramiden-Pfad)', examRelevance: 'high' },
};

EXERCISES.forEach(ex => {
  const ov = SOOP_SOURCE_OVERRIDES[ex.id];
  if (ov) {
    if (ov.sourceRef) ex.sourceRef = ov.sourceRef;
    if (ov.examRelevance) ex.examRelevance = ov.examRelevance;
  }
  ex.tags = computeSoopTags(ex);
});
