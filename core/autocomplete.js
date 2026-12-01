/* =========================================================================
   CORE/AUTOCOMPLETE.JS — ADAPTIVES VS CODE JAVA INTELLISENSE (v11)
   - Dynamische Schleifenvariablen (i -> j -> k -> m -> n) bei Verschachtelung
   - Kein doppeltes Leerzeichen / kein doppeltes Semikolon beim Einfügen
   - Live-Analyse des eigenen Codes (Variablen, Parameter, Methoden, Klassen)
   ========================================================================= */

const JavaAutocomplete = (function () {
  const CUSTOM_SNIPPETS_KEY = 'study_code_trainer_custom_snippets_v1';

  const BUILTIN_SNIPPETS = [
    { id: 'bi-sysout', trigger: 'sysout', label: 'sysout', kind: 'Snippet', detail: 'System.out.println()', insert: 'System.out.println($0);' },
    { id: 'bi-sout', trigger: 'sout', label: 'sout', kind: 'Snippet', detail: 'System.out.println()', insert: 'System.out.println($0);' },
    { id: 'bi-soutv', trigger: 'soutv', label: 'soutv', kind: 'Snippet', detail: 'Variable ausgeben', insert: 'System.out.println("$0 = " + );' },
    { id: 'bi-syserr', trigger: 'syserr', label: 'syserr', kind: 'Snippet', detail: 'System.err.println()', insert: 'System.err.println($0);' },
    { id: 'bi-souf', trigger: 'souf', label: 'souf', kind: 'Snippet', detail: 'System.out.printf()', insert: 'System.out.printf("$0%n");' },
    { id: 'bi-sc', trigger: 'sc', label: 'sc', kind: 'Snippet', detail: 'Scanner sc = new Scanner(System.in)', insert: 'Scanner sc = new Scanner(System.in);\n$0' },
    { id: 'bi-main', trigger: 'main', label: 'main', kind: 'Snippet', detail: 'public static void main', insert: 'public static void main(String[] args) {\n    $0\n}' },
    { id: 'bi-psvm', trigger: 'psvm', label: 'psvm', kind: 'Snippet', detail: 'public static void main', insert: 'public static void main(String[] args) {\n    $0\n}' },
    { id: 'bi-method', trigger: 'method', label: 'method', kind: 'Snippet', detail: 'public static Methode', insert: 'public static $0 () {\n    \n}' },
    { id: 'bi-tostring', trigger: 'tostring', label: 'tostring', kind: 'Snippet', detail: '@Override toString()', insert: '@Override\npublic String toString() {\n    return $0;\n}' },
    { id: 'bi-fori', trigger: 'fori', label: 'fori', kind: 'Snippet', detail: 'for (int i/j/k = 0; ...)', dynamicFor: true, insert: 'for (int $VAR = 0; $VAR < $0; $VAR++) {\n    \n}' },
    { id: 'bi-for', trigger: 'for', label: 'for (Index-Schleife)', kind: 'Snippet', detail: 'for (int i/j/k = 0; ...)', dynamicFor: true, insert: 'for (int $VAR = 0; $VAR < $0; $VAR++) {\n    \n}' },
    { id: 'bi-forr', trigger: 'forr', label: 'forr', kind: 'Snippet', detail: 'Rückwärts-Schleife (i--)', insert: 'for (int i = $0 - 1; i >= 0; i--) {\n    \n}' },
    { id: 'bi-for2d', trigger: 'for2d', label: 'for2d', kind: 'Snippet', detail: '2D-Matrix Doppelschleife', insert: 'for (int i = 0; i < $0.length; i++) {\n    for (int j = 0; j < $0[i].length; j++) {\n        \n    }\n}' },
    { id: 'bi-foreach', trigger: 'foreach', label: 'foreach', kind: 'Snippet', detail: 'for (Typ x : sammlung)', insert: 'for ($0 : ) {\n    \n}' },
    { id: 'bi-while', trigger: 'while', label: 'while', kind: 'Snippet', detail: 'while (...) { }', insert: 'while ($0) {\n    \n}' },
    { id: 'bi-dowhile', trigger: 'dowhile', label: 'dowhile', kind: 'Snippet', detail: 'do { } while (...);', insert: 'do {\n    $0\n} while ();' },
    { id: 'bi-if', trigger: 'if', label: 'if', kind: 'Snippet', detail: 'if (...) { }', insert: 'if ($0) {\n    \n}' },
    { id: 'bi-ifelse', trigger: 'ifelse', label: 'ifelse', kind: 'Snippet', detail: 'if (...) { } else { }', insert: 'if ($0) {\n    \n} else {\n    \n}' },
    { id: 'bi-ifnull', trigger: 'ifnull', label: 'ifnull', kind: 'Snippet', detail: 'if (... == null) { }', insert: 'if ($0 == null) {\n    \n}' },
    { id: 'bi-ifnotnull', trigger: 'ifnotnull', label: 'ifnotnull', kind: 'Snippet', detail: 'if (... != null) { }', insert: 'if ($0 != null) {\n    \n}' },
    { id: 'bi-tern', trigger: 'tern', label: 'tern', kind: 'Snippet', detail: 'Ternärer Operator (? :)', insert: '($0) ?  : ' },
    { id: 'bi-switch', trigger: 'switch', label: 'switch', kind: 'Snippet', detail: 'switch (...) { case ... }', insert: 'switch ($0) {\n    case 0:\n        break;\n    default:\n        break;\n}' },
    { id: 'bi-trycatch', trigger: 'trycatch', label: 'trycatch', kind: 'Snippet', detail: 'try { } catch (Exception e) { }', insert: 'try {\n    $0\n} catch (Exception e) {\n    \n}' },
  ];

  // Ohne erzwungene Leerzeichen bei Typen/Klassen (verhindert "int []" oder doppelte Spaces)
  const KEYWORDS_AND_TYPES = [
    { trigger: 'int', label: 'int', kind: 'Typ', detail: '32-Bit Ganzzahl', insert: 'int$0' },
    { trigger: 'double', label: 'double', kind: 'Typ', detail: '64-Bit Gleitkommazahl', insert: 'double$0' },
    { trigger: 'boolean', label: 'boolean', kind: 'Typ', detail: 'true / false', insert: 'boolean$0' },
    { trigger: 'char', label: 'char', kind: 'Typ', detail: 'Einzelnes Zeichen', insert: 'char$0' },
    { trigger: 'long', label: 'long', kind: 'Typ', detail: '64-Bit Ganzzahl', insert: 'long$0' },
    { trigger: 'float', label: 'float', kind: 'Typ', detail: '32-Bit Gleitkommazahl', insert: 'float$0' },
    { trigger: 'byte', label: 'byte', kind: 'Typ', detail: '8-Bit Ganzzahl', insert: 'byte$0' },
    { trigger: 'short', label: 'short', kind: 'Typ', detail: '16-Bit Ganzzahl', insert: 'short$0' },
    { trigger: 'void', label: 'void', kind: 'Keyword', detail: 'Kein Rückgabewert', insert: 'void$0' },
    { trigger: 'String', label: 'String', kind: 'Klasse', detail: 'java.lang.String', insert: 'String$0' },
    { trigger: 'Scanner', label: 'Scanner', kind: 'Klasse', detail: 'java.util.Scanner', insert: 'Scanner$0' },
    { trigger: 'System', label: 'System', kind: 'Klasse', detail: 'java.lang.System', insert: 'System.$0' },
    { trigger: 'Math', label: 'Math', kind: 'Klasse', detail: 'java.lang.Math', insert: 'Math.$0' },
    { trigger: 'Arrays', label: 'Arrays', kind: 'Klasse', detail: 'java.util.Arrays', insert: 'Arrays.$0' },
    { trigger: 'ArrayList', label: 'ArrayList', kind: 'Klasse', detail: 'java.util.ArrayList', insert: 'ArrayList<$0>' },
    { trigger: 'Character', label: 'Character', kind: 'Klasse', detail: 'java.lang.Character', insert: 'Character.$0' },
    { trigger: 'Integer', label: 'Integer', kind: 'Klasse', detail: 'java.lang.Integer', insert: 'Integer.$0' },
    { trigger: 'Double', label: 'Double', kind: 'Klasse', detail: 'java.lang.Double', insert: 'Double.$0' },
    { trigger: 'StringBuilder', label: 'StringBuilder', kind: 'Klasse', detail: 'java.lang.StringBuilder', insert: 'StringBuilder$0' },
    { trigger: 'IllegalArgumentException', label: 'IllegalArgumentException', kind: 'Klasse', detail: 'java.lang.IllegalArgumentException', insert: 'IllegalArgumentException("$0")' },
    { trigger: 'public', label: 'public', kind: 'Keyword', detail: 'Sichtbarkeit: öffentlich', insert: 'public $0', trimSpaceIfNext: true },
    { trigger: 'private', label: 'private', kind: 'Keyword', detail: 'Sichtbarkeit: privat', insert: 'private $0', trimSpaceIfNext: true },
    { trigger: 'protected', label: 'protected', kind: 'Keyword', detail: 'Sichtbarkeit: Unterklassen', insert: 'protected $0', trimSpaceIfNext: true },
    { trigger: 'static', label: 'static', kind: 'Keyword', detail: 'Klassenmethode/-attribut', insert: 'static $0', trimSpaceIfNext: true },
    { trigger: 'final', label: 'final', kind: 'Keyword', detail: 'Konstante / nicht änderbar', insert: 'final $0', trimSpaceIfNext: true },
    { trigger: 'class', label: 'class', kind: 'Keyword', detail: 'Klassendeklaration', insert: 'class $0', trimSpaceIfNext: true },
    { trigger: 'extends', label: 'extends', kind: 'Keyword', detail: 'Vererbung (Oberklasse)', insert: 'extends $0', trimSpaceIfNext: true },
    { trigger: 'return', label: 'return', kind: 'Keyword', detail: 'Rückgabewert liefern', insert: 'return $0;' },
    { trigger: 'new', label: 'new', kind: 'Keyword', detail: 'Objekt / Array erzeugen', insert: 'new $0', trimSpaceIfNext: true },
    { trigger: 'import', label: 'import', kind: 'Keyword', detail: 'Paket importieren', insert: 'import java.util.$0;' },
    { trigger: 'else', label: 'else', kind: 'Keyword', detail: 'Sonst-Zweig', insert: 'else {\n    $0\n}' },
    { trigger: 'else if', label: 'else if', kind: 'Keyword', detail: 'Weitere Bedingung', insert: 'else if ($0) {\n    \n}' },
    { trigger: 'true', label: 'true', kind: 'Keyword', detail: 'Wahrheitswert wahr', insert: 'true$0' },
    { trigger: 'false', label: 'false', kind: 'Keyword', detail: 'Wahrheitswert falsch', insert: 'false$0' },
    { trigger: 'null', label: 'null', kind: 'Keyword', detail: 'Null-Referenz', insert: 'null$0' },
    { trigger: 'this', label: 'this', kind: 'Keyword', detail: 'Aktuelle Instanz', insert: 'this.$0' },
    { trigger: 'super', label: 'super', kind: 'Keyword', detail: 'Oberklasse', insert: 'super($0);' },
    { trigger: 'break', label: 'break', kind: 'Keyword', detail: 'Schleife / switch verlassen', insert: 'break;$0' },
    { trigger: 'continue', label: 'continue', kind: 'Keyword', detail: 'Nächster Durchlauf', insert: 'continue;$0' },
    { trigger: 'throw', label: 'throw', kind: 'Keyword', detail: 'Exception werfen', insert: 'throw new $0', trimSpaceIfNext: true },
    { trigger: 'instanceof', label: 'instanceof', kind: 'Keyword', detail: 'Typprüfung', insert: 'instanceof $0', trimSpaceIfNext: true },
  ];

  const TYPE_MEMBERS = {
    System: [
      { label: 'out', kind: 'Feld', detail: 'PrintStream', insert: 'out.$0' },
      { label: 'err', kind: 'Feld', detail: 'PrintStream (Fehler)', insert: 'err.$0' },
      { label: 'in', kind: 'Feld', detail: 'InputStream (Konsole)', insert: 'in$0' },
      { label: 'currentTimeMillis()', kind: 'Methode', detail: 'long — Zeit in ms', insert: 'currentTimeMillis()$0' },
    ],
    out: [
      { label: 'println()', kind: 'Methode', detail: 'void — mit Zeilenumbruch', insert: 'println($0);' },
      { label: 'print()', kind: 'Methode', detail: 'void — ohne Zeilenumbruch', insert: 'print($0);' },
      { label: 'printf()', kind: 'Methode', detail: 'void — formatiert', insert: 'printf("$0%n");' },
    ],
    err: [
      { label: 'println()', kind: 'Methode', detail: 'Fehlerausgabe', insert: 'println($0);' },
    ],
    Math: [
      { label: 'abs(x)', kind: 'Methode', detail: 'Betrag', insert: 'abs($0)' },
      { label: 'max(a, b)', kind: 'Methode', detail: 'Maximum', insert: 'max($0, )' },
      { label: 'min(a, b)', kind: 'Methode', detail: 'Minimum', insert: 'min($0, )' },
      { label: 'sqrt(x)', kind: 'Methode', detail: 'Quadratwurzel', insert: 'sqrt($0)' },
      { label: 'pow(a, b)', kind: 'Methode', detail: 'Potenz a^b', insert: 'pow($0, )' },
      { label: 'round(x)', kind: 'Methode', detail: 'Runden (long)', insert: 'round($0)' },
      { label: 'floor(x)', kind: 'Methode', detail: 'Abrunden', insert: 'floor($0)' },
      { label: 'ceil(x)', kind: 'Methode', detail: 'Aufrunden', insert: 'ceil($0)' },
      { label: 'random()', kind: 'Methode', detail: 'double [0.0, 1.0)', insert: 'random()$0' },
      { label: 'PI', kind: 'Konstante', detail: '3.141592653589793', insert: 'PI$0' },
    ],
    Arrays: [
      { label: 'toString(a)', kind: 'Methode', detail: 'String — Array-Ausgabe', insert: 'toString($0)' },
      { label: 'copyOf(a, newLen)', kind: 'Methode', detail: 'Kopie mit neuer Länge', insert: 'copyOf($0, )' },
      { label: 'equals(a, b)', kind: 'Methode', detail: 'boolean — Inhaltsvergleich', insert: 'equals($0, )' },
      { label: 'sort(a)', kind: 'Methode', detail: 'void — aufsteigend sortieren', insert: 'sort($0);' },
      { label: 'fill(a, val)', kind: 'Methode', detail: 'void — füllen', insert: 'fill($0, );' },
    ],
    Character: [
      { label: 'toLowerCase(c)', kind: 'Methode', detail: 'char — Kleinbuchstabe', insert: 'toLowerCase($0)' },
      { label: 'toUpperCase(c)', kind: 'Methode', detail: 'char — Großbuchstabe', insert: 'toUpperCase($0)' },
      { label: 'isLetter(c)', kind: 'Methode', detail: 'boolean', insert: 'isLetter($0)' },
      { label: 'isDigit(c)', kind: 'Methode', detail: 'boolean', insert: 'isDigit($0)' },
      { label: 'isLetterOrDigit(c)', kind: 'Methode', detail: 'boolean', insert: 'isLetterOrDigit($0)' },
      { label: 'isUpperCase(c)', kind: 'Methode', detail: 'boolean', insert: 'isUpperCase($0)' },
      { label: 'isLowerCase(c)', kind: 'Methode', detail: 'boolean', insert: 'isLowerCase($0)' },
      { label: 'isWhitespace(c)', kind: 'Methode', detail: 'boolean', insert: 'isWhitespace($0)' },
    ],
    Integer: [
      { label: 'parseInt(s)', kind: 'Methode', detail: 'int — String parsen', insert: 'parseInt($0)' },
      { label: 'toString(i)', kind: 'Methode', detail: 'String', insert: 'toString($0)' },
      { label: 'toBinaryString(i)', kind: 'Methode', detail: 'Binärdarstellung', insert: 'toBinaryString($0)' },
      { label: 'MAX_VALUE', kind: 'Konstante', detail: '2147483647', insert: 'MAX_VALUE$0' },
      { label: 'MIN_VALUE', kind: 'Konstante', detail: '-2147483648', insert: 'MIN_VALUE$0' },
    ],
    Double: [
      { label: 'parseDouble(s)', kind: 'Methode', detail: 'double — String parsen', insert: 'parseDouble($0)' },
      { label: 'MAX_VALUE', kind: 'Konstante', detail: 'Größter double', insert: 'MAX_VALUE$0' },
    ],
    String: [
      { label: 'length()', kind: 'Methode', detail: 'int — Zeichenanzahl', insert: 'length()$0' },
      { label: 'charAt(index)', kind: 'Methode', detail: 'char — Zeichen an Index', insert: 'charAt($0)' },
      { label: 'equals(other)', kind: 'Methode', detail: 'boolean — exakter Vergleich', insert: 'equals($0)' },
      { label: 'equalsIgnoreCase(other)', kind: 'Methode', detail: 'boolean — ohne Groß/Klein', insert: 'equalsIgnoreCase($0)' },
      { label: 'toLowerCase()', kind: 'Methode', detail: 'String — klein', insert: 'toLowerCase()$0' },
      { label: 'toUpperCase()', kind: 'Methode', detail: 'String — groß', insert: 'toUpperCase()$0' },
      { label: 'substring(start, end)', kind: 'Methode', detail: 'String — Teilstring', insert: 'substring($0)' },
      { label: 'split(regex)', kind: 'Methode', detail: 'String[] — aufteilen', insert: 'split("$0")' },
      { label: 'replace(alt, neu)', kind: 'Methode', detail: 'String — ersetzen', insert: 'replace($0, )' },
      { label: 'trim()', kind: 'Methode', detail: 'String — Rand-Spaces weg', insert: 'trim()$0' },
      { label: 'contains(s)', kind: 'Methode', detail: 'boolean', insert: 'contains($0)' },
      { label: 'isEmpty()', kind: 'Methode', detail: 'boolean', insert: 'isEmpty()$0' },
      { label: 'toCharArray()', kind: 'Methode', detail: 'char[]', insert: 'toCharArray()$0' },
      { label: 'format(fmt, ...)', kind: 'Methode', detail: 'static String', insert: 'format("$0", )' },
      { label: 'valueOf(x)', kind: 'Methode', detail: 'static String', insert: 'valueOf($0)' },
    ],
    Scanner: [
      { label: 'nextInt()', kind: 'Methode', detail: 'int einlesen', insert: 'nextInt()$0' },
      { label: 'nextDouble()', kind: 'Methode', detail: 'double einlesen', insert: 'nextDouble()$0' },
      { label: 'nextLong()', kind: 'Methode', detail: 'long einlesen', insert: 'nextLong()$0' },
      { label: 'nextBoolean()', kind: 'Methode', detail: 'boolean einlesen', insert: 'nextBoolean()$0' },
      { label: 'nextLine()', kind: 'Methode', detail: 'String (ganze Zeile)', insert: 'nextLine()$0' },
      { label: 'next()', kind: 'Methode', detail: 'String (ein Wort)', insert: 'next()$0' },
      { label: 'hasNext()', kind: 'Methode', detail: 'boolean', insert: 'hasNext()$0' },
      { label: 'hasNextInt()', kind: 'Methode', detail: 'boolean — int verfügbar', insert: 'hasNextInt()$0' },
      { label: 'hasNextDouble()', kind: 'Methode', detail: 'boolean — double verfügbar', insert: 'hasNextDouble()$0' },
      { label: 'hasNextLine()', kind: 'Methode', detail: 'boolean', insert: 'hasNextLine()$0' },
      { label: 'close()', kind: 'Methode', detail: 'Scanner schließen', insert: 'close();$0' },
    ],
    ArrayList: [
      { label: 'add(element)', kind: 'Methode', detail: 'boolean — anhängen', insert: 'add($0);' },
      { label: 'add(index, el)', kind: 'Methode', detail: 'void — an Index einfügen', insert: 'add($0, );' },
      { label: 'get(index)', kind: 'Methode', detail: 'T — lesen', insert: 'get($0)' },
      { label: 'set(index, el)', kind: 'Methode', detail: 'T — ersetzen', insert: 'set($0, );' },
      { label: 'size()', kind: 'Methode', detail: 'int — Anzahl', insert: 'size()$0' },
      { label: 'remove(index)', kind: 'Methode', detail: 'T — entfernen', insert: 'remove($0);' },
      { label: 'contains(el)', kind: 'Methode', detail: 'boolean', insert: 'contains($0)' },
      { label: 'indexOf(el)', kind: 'Methode', detail: 'int — erster Index', insert: 'indexOf($0)' },
      { label: 'lastIndexOf(el)', kind: 'Methode', detail: 'int — letzter Index', insert: 'lastIndexOf($0)' },
      { label: 'isEmpty()', kind: 'Methode', detail: 'boolean', insert: 'isEmpty()$0' },
      { label: 'clear()', kind: 'Methode', detail: 'void — leeren', insert: 'clear();$0' },
      { label: 'toArray()', kind: 'Methode', detail: 'Object[] — als Array', insert: 'toArray()$0' },
    ],
    StringBuilder: [
      { label: 'append(x)', kind: 'Methode', detail: 'StringBuilder', insert: 'append($0)' },
      { label: 'insert(offset, x)', kind: 'Methode', detail: 'StringBuilder — einfügen', insert: 'insert($0, )' },
      { label: 'delete(start, end)', kind: 'Methode', detail: 'StringBuilder — Bereich löschen', insert: 'delete($0, )' },
      { label: 'deleteCharAt(index)', kind: 'Methode', detail: 'StringBuilder — Zeichen löschen', insert: 'deleteCharAt($0)' },
      { label: 'charAt(index)', kind: 'Methode', detail: 'char — Zeichen an Index', insert: 'charAt($0)' },
      { label: 'setCharAt(index, ch)', kind: 'Methode', detail: 'void — Zeichen setzen', insert: 'setCharAt($0, );' },
      { label: 'replace(start, end, str)', kind: 'Methode', detail: 'StringBuilder — ersetzen', insert: 'replace($0, , "")' },
      { label: 'substring(start, end)', kind: 'Methode', detail: 'String — Teilstring', insert: 'substring($0)' },
      { label: 'indexOf(str)', kind: 'Methode', detail: 'int — Position suchen', insert: 'indexOf($0)' },
      { label: 'reverse()', kind: 'Methode', detail: 'StringBuilder', insert: 'reverse()$0' },
      { label: 'toString()', kind: 'Methode', detail: 'String', insert: 'toString()$0' },
      { label: 'length()', kind: 'Methode', detail: 'int', insert: 'length()$0' },
    ],
    _array: [
      { label: 'length', kind: 'Feld', detail: 'int — Array-Länge', insert: 'length$0' },
    ],
  };

  let customSnippets = [];
  let editorEl = null;
  let popupEl = null;
  let listEl = null;
  let items = [];
  let activeIndex = 0;
  let replaceRange = { start: 0, end: 0 };

  function loadCustomSnippets() {
    try { customSnippets = JSON.parse(localStorage.getItem(CUSTOM_SNIPPETS_KEY) || '[]'); }
    catch (e) { customSnippets = []; }
  }

  function saveCustomSnippets() {
    try { localStorage.setItem(CUSTOM_SNIPPETS_KEY, JSON.stringify(customSnippets)); } catch (e) {}
  }

  function getBuiltInSnippets() { return [...BUILTIN_SNIPPETS]; }
  function getCustomSnippets() { return [...customSnippets]; }

  function addCustomSnippet(snip) {
    customSnippets.push({
      id: 'cust-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      trigger: snip.trigger.trim(),
      label: snip.trigger.trim(),
      kind: 'Custom',
      detail: snip.detail.trim() || 'Eigenes Snippet',
      insert: snip.insert,
    });
    saveCustomSnippets();
  }

  function removeCustomSnippet(id) {
    customSnippets = customSnippets.filter(s => s.id !== id);
    saveCustomSnippets();
  }

  // Ermittelt die nächste freie Laufvariable (i -> j -> k -> m -> n -> x -> y) im aktuellen Block-Scope
  function pickNextLoopVar(codeBeforeCursor) {
    const scopes = [new Set()];
    let i = 0;
    const len = codeBeforeCursor.length;
    let pendingForVar = null;

    while (i < len) {
      const ch = codeBeforeCursor[i];
      if (ch === '/' && codeBeforeCursor[i + 1] === '/') {
        while (i < len && codeBeforeCursor[i] !== '\n') i++;
        continue;
      }
      if (ch === '/' && codeBeforeCursor[i + 1] === '*') {
        i += 2;
        while (i < len && !(codeBeforeCursor[i] === '*' && codeBeforeCursor[i + 1] === '/')) i++;
        i += 2;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const q = ch; i++;
        while (i < len && codeBeforeCursor[i] !== q) { if (codeBeforeCursor[i] === '\\') i++; i++; }
        i++; continue;
      }

      if (ch === '{') {
        const newScope = new Set();
        if (pendingForVar) {
          newScope.add(pendingForVar);
          pendingForVar = null;
        }
        scopes.push(newScope);
        i++; continue;
      }
      if (ch === '}') {
        if (scopes.length > 1) scopes.pop();
        pendingForVar = null;
        i++; continue;
      }

      if (codeBeforeCursor.startsWith('for', i) && (i === 0 || !/[a-zA-Z0-9_]/.test(codeBeforeCursor[i - 1]))) {
        const rest = codeBeforeCursor.slice(i);
        const fm = rest.match(/^for\s*\(\s*(?:int|long|short|byte|char)\s+([a-zA-Z_][a-zA-Z0-9_]*)\b/);
        if (fm) {
          pendingForVar = fm[1];
          i += fm[0].length;
          continue;
        }
      }

      if (/[a-zA-Z_]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_]/.test(codeBeforeCursor[i - 1]))) {
        const rest = codeBeforeCursor.slice(i);
        const vm = rest.match(/^(?:int|long|short|byte|double|float|char)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(?=[=;,])/);
        if (vm) {
          scopes[scopes.length - 1].add(vm[1]);
          i += vm[0].length;
          continue;
        }
      }
      i++;
    }

    const usedInCurrentScope = new Set();
    scopes.forEach(s => s.forEach(v => usedInCurrentScope.add(v)));
    if (pendingForVar) usedInCurrentScope.add(pendingForVar);

    const candidates = ['i', 'j', 'k', 'm', 'n', 'x', 'y'];
    for (const c of candidates) {
      if (!usedInCurrentScope.has(c)) return c;
    }
    return 'idx';
  }

  function analyzeCodeContext(code) {
    const vars = new Map();
    const methods = new Map();
    const classes = new Map();

    const clsRe = /\bclass\s+([A-Za-z_][A-Za-z0-9_]*)/g;
    let m;
    while ((m = clsRe.exec(code)) !== null) classes.set(m[1], { fields: [], methods: [] });

    const methRe = /\b(?:public|private|protected)?\s*(?:static\s+)?([A-Za-z_][A-Za-z0-9_<>\[\]]*)\s+([a-zA-Z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*\{/g;
    const skipNames = new Set(['if', 'for', 'while', 'switch', 'catch', 'synchronized']);
    while ((m = methRe.exec(code)) !== null) {
      const retType = m[1], name = m[2], paramStr = m[3].trim();
      if (skipNames.has(name) || skipNames.has(retType)) continue;
      if (!classes.has(name)) methods.set(name, { retType, params: paramStr });
      if (paramStr) {
        paramStr.split(',').forEach(part => {
          const pm = part.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]+>)?(\[\])*\s+([a-zA-Z_][A-Za-z0-9_]*)$/);
          if (pm) vars.set(pm[3], { type: pm[1], isArray: Boolean(pm[2]) });
        });
      }
    }

    const varRe = /\b([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]+>)?(\s*\[\s*\])*\s+([a-zA-Z_][A-Za-z0-9_]*)\s*(?=[=;,):])/g;
    const notTypes = new Set(['return', 'new', 'else', 'case', 'throw', 'package', 'import', 'extends', 'class', 'public', 'private', 'protected', 'static', 'final']);
    while ((m = varRe.exec(code)) !== null) {
      const type = m[1], isArray = Boolean(m[2] && m[2].includes('[')), name = m[3];
      if (!notTypes.has(type) && !notTypes.has(name)) vars.set(name, { type, isArray });
    }
    return { vars, methods, classes };
  }

  function isOpen() { return popupEl && !popupEl.classList.contains('hidden'); }
  function close() { if (popupEl) popupEl.classList.add('hidden'); items = []; activeIndex = 0; }

  function getCaretIndent(text, pos) {
    const lineStart = text.lastIndexOf('\n', pos - 1) + 1;
    const m = text.slice(lineStart, pos).match(/^(\s*)/);
    return m ? m[1] : '';
  }

  function positionPopup() {
    const textBefore = editorEl.value.slice(0, editorEl.selectionStart);
    const lines = textBefore.split('\n');
    const row = lines.length - 1;
    const col = lines[lines.length - 1].length;
    const top = Math.min(Math.max(14 + (row + 1) * 24 - editorEl.scrollTop, 32), 210);
    const left = Math.min(Math.max(58 + col * 7.8 - editorEl.scrollLeft, 56), Math.max(56, editorEl.clientWidth - 300));
    popupEl.style.top = `${top}px`;
    popupEl.style.left = `${left}px`;
  }

  function renderList() {
    const kindColors = {
      Snippet: 'bg-ide-purple/20 text-ide-purple',
      Custom: 'bg-ide-green/20 text-ide-green',
      Variable: 'bg-ide-cyan/20 text-ide-cyan',
      Methode: 'bg-ide-blue/20 text-ide-blue',
      Typ: 'bg-ide-orange/20 text-ide-orange',
      Klasse: 'bg-ide-blue/20 text-ide-blue',
      Keyword: 'bg-ide-red/20 text-ide-red',
      Konstante: 'bg-ide-yellow/20 text-ide-yellow',
      Feld: 'bg-ide-yellow/20 text-ide-yellow',
    };

    listEl.innerHTML = items.map((item, idx) => `
      <div data-idx="${idx}" onmousedown="event.preventDefault(); JavaAutocomplete.accept(${idx});"
        class="px-2.5 py-1.5 cursor-pointer flex items-center justify-between gap-2 hover:bg-ide-hover ${idx === activeIndex ? 'ac-item-active' : ''}">
        <div class="flex items-center gap-2 min-w-0">
          <span class="px-1.5 py-0.5 rounded text-[9px] font-sans font-bold shrink-0 ${kindColors[item.kind] || 'bg-ide-hover text-ide-muted'}">${item.kind}</span>
          <span class="text-white font-semibold truncate">${escapeHtml(item.label)}</span>
        </div>
        <span class="text-[10px] text-ide-muted truncate max-w-[140px]">${escapeHtml(item.detail || '')}</span>
      </div>
    `).join('');

    const activeEl = listEl.querySelector(`[data-idx="${activeIndex}"]`);
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
  }

  function update(forceShow = false) {
    if (!editorEl) return;
    const pos = editorEl.selectionStart;
    if (pos !== editorEl.selectionEnd) { close(); return; }

    const fullCode = editorEl.value;
    const before = fullCode.slice(0, pos);
    const ctx = analyzeCodeContext(fullCode);

    // 1. Punkt-Vervollständigung
    const dotMatch = before.match(/([a-zA-Z_][a-zA-Z0-9_]*)\.([a-zA-Z0-9_]*)$/);
    if (dotMatch) {
      const obj = dotMatch[1];
      const prefix = dotMatch[2].toLowerCase();
      let pool = [];

      if (TYPE_MEMBERS[obj]) pool = TYPE_MEMBERS[obj];
      else if (obj === 'this') {
        ctx.vars.forEach((info, vname) => pool.push({ label: vname, kind: 'Feld', detail: info.type + (info.isArray ? '[]' : ''), insert: `${vname}$0` }));
        ctx.methods.forEach((info, mname) => {
          if (mname !== 'main') pool.push({ label: `${mname}(...)`, kind: 'Methode', detail: info.retType, insert: `${mname}($0)` });
        });
      } else if (ctx.vars.has(obj)) {
        const info = ctx.vars.get(obj);
        if (info.isArray) pool = TYPE_MEMBERS._array;
        else if (TYPE_MEMBERS[info.type]) pool = TYPE_MEMBERS[info.type];
        else if (ctx.classes.has(info.type)) {
          ctx.methods.forEach((minfo, mname) => {
            if (mname !== 'main') pool.push({ label: `${mname}(...)`, kind: 'Methode', detail: minfo.retType, insert: `${mname}($0)` });
          });
        }
      } else if (ctx.classes.has(obj)) {
        ctx.methods.forEach((minfo, mname) => {
          if (mname !== 'main') pool.push({ label: `${mname}(...)`, kind: 'Methode', detail: minfo.retType, insert: `${mname}($0)` });
        });
      }

      if (pool.length === 0) pool = TYPE_MEMBERS.String;

      const matches = pool.filter(m => m.label.toLowerCase().startsWith(prefix));
      if (matches.length > 0) {
        items = matches.slice(0, 12);
        activeIndex = 0;
        replaceRange = { start: pos - dotMatch[2].length, end: pos };
        positionPopup();
        renderList();
        popupEl.classList.remove('hidden');
        return;
      }
      close();
      return;
    }

    // 2. Allgemeine Vervollständigung
    const wordMatch = before.match(/([a-zA-Z_][a-zA-Z0-9_]*)$/);
    const prefix = wordMatch ? wordMatch[1] : '';
    if (!forceShow && prefix.length < 2) { close(); return; }

    const low = prefix.toLowerCase();
    const candidates = [];
    const seen = new Set();
    const nextLoopVar = pickNextLoopVar(before);

    const pushUnique = (item) => {
      const key = `${item.kind}:${item.label}`;
      if (!seen.has(key)) { seen.add(key); candidates.push(item); }
    };

    ctx.vars.forEach((info, vname) => {
      if (vname.toLowerCase().startsWith(low) && vname !== prefix) {
        pushUnique({ trigger: vname, label: vname, kind: 'Variable', detail: info.type + (info.isArray ? '[]' : ''), insert: `${vname}$0` });
      }
    });

    ctx.methods.forEach((info, mname) => {
      if (mname !== 'main' && mname.toLowerCase().startsWith(low)) {
        pushUnique({ trigger: mname, label: `${mname}(${info.params ? '...' : ''})`, kind: 'Methode', detail: info.retType, insert: info.params ? `${mname}($0)` : `${mname}()$0` });
      }
    });

    ctx.classes.forEach((_, cname) => {
      if (cname.toLowerCase().startsWith(low) && cname !== prefix) {
        pushUnique({ trigger: cname, label: cname, kind: 'Klasse', detail: 'Eigene Klasse', insert: `${cname}$0` });
      }
    });

    [...customSnippets, ...BUILTIN_SNIPPETS].forEach(s => {
      if (s.trigger.toLowerCase().startsWith(low) || s.label.toLowerCase().startsWith(low)) {
        if (s.dynamicFor) {
          pushUnique({
            ...s,
            detail: `for (int ${nextLoopVar} = 0; ${nextLoopVar} < ...; ${nextLoopVar}++)`,
            insert: s.insert.replace(/\$VAR/g, nextLoopVar),
          });
        } else {
          pushUnique(s);
        }
      }
    });

    KEYWORDS_AND_TYPES.forEach(k => {
      if (k.trigger.toLowerCase().startsWith(low) && (forceShow || k.trigger !== prefix)) {
        pushUnique(k);
      }
    });

    if (candidates.length === 0) { close(); return; }

    items = candidates.slice(0, 12);
    activeIndex = 0;
    replaceRange = { start: pos - prefix.length, end: pos };
    positionPopup();
    renderList();
    popupEl.classList.remove('hidden');
  }

  function accept(idx = activeIndex) {
    if (!items[idx] || !editorEl) return;
    const item = items[idx];
    const val = editorEl.value;
    const indent = getCaretIndent(val, replaceRange.start);
    const nextChar = val[replaceRange.end] || '';

    let rawInsert = item.insert;

    // Keine doppelten Leerzeichen, wenn rechts schon ein Space/Delimiter steht
    if (item.trimSpaceIfNext && /[\s;),.\[\]]/.test(nextChar)) {
      rawInsert = rawInsert.replace(/ \$0$/, '$0');
    }

    // Kein doppeltes Semikolon, wenn rechts schon ein ";" steht
    if (nextChar === ';' && rawInsert.endsWith(';')) {
      rawInsert = rawInsert.slice(0, -1);
    }

    const indentedInsert = rawInsert.replace(/\n/g, '\n' + indent);
    const cursorMarker = indentedInsert.indexOf('$0');
    const cleanText = indentedInsert.replace(/\$0/g, '');

    editorEl.value = val.slice(0, replaceRange.start) + cleanText + val.slice(replaceRange.end);
    const newCursor = cursorMarker !== -1 ? replaceRange.start + cursorMarker : replaceRange.start + cleanText.length;
    editorEl.selectionStart = editorEl.selectionEnd = newCursor;
    editorEl.focus();
    close();
    editorEl.dispatchEvent(new Event('input'));
  }

  function handleKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
      e.preventDefault();
      update(true);
      return true;
    }
    if (!isOpen()) return false;
    if (e.key === 'ArrowDown') { e.preventDefault(); activeIndex = (activeIndex + 1) % items.length; renderList(); return true; }
    if (e.key === 'ArrowUp') { e.preventDefault(); activeIndex = (activeIndex - 1 + items.length) % items.length; renderList(); return true; }
    if (e.key === 'Tab' || e.key === 'Enter') { e.preventDefault(); accept(activeIndex); return true; }
    if (e.key === 'Escape') { e.preventDefault(); close(); return true; }
    return false;
  }

  function init(editor, popup, list) {
    loadCustomSnippets();
    editorEl = editor; popupEl = popup; listEl = list;
    editorEl.addEventListener('input', () => update(false));
    editorEl.addEventListener('click', () => close());
    editorEl.addEventListener('blur', () => setTimeout(close, 150));
  }

  return {
    init, handleKeyDown, accept, close, isOpen,
    getBuiltInSnippets, getCustomSnippets, addCustomSnippet, removeCustomSnippet,
  };
})();
