(function (global) {
  'use strict';

  const TIMEOUT_MS = 2000;
  const MAX_LINE_LENGTH = 120;

  function stripCommentsAndStrings(src) {
    return String(src || '')
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/\/\/[^\n]*/g, ' ')
      .replace(/"(?:\\.|[^"\\])*"/g, '""')
      .replace(/'(?:\\.|[^'\\])*'/g, "''");
  }

  function normMultiline(val) {
    if (typeof global.normalizeMultiline === 'function') {
      return global.normalizeMultiline(val);
    }
    return String(val == null ? '' : val).replace(/\r\n/g, '\n').trim();
  }

  function deepEq(a, b) {
    if (typeof global.deepValuesEqual === 'function') {
      return global.deepValuesEqual(a, b);
    }
    if (a === b) return true;
    if (a == null || b == null) return a === b;
    if (typeof a !== typeof b) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!deepEq(a[i], b[i])) return false;
      }
      return true;
    }
    if (typeof a === 'object') {
      const ka = Object.keys(a);
      const kb = Object.keys(b);
      if (ka.length !== kb.length) return false;
      return ka.every((k) => deepEq(a[k], b[k]));
    }
    return false;
  }

  function matchMain(actual, expected) {
    if (typeof global.matchMainOutput === 'function') {
      return global.matchMainOutput(actual, expected);
    }
    return normMultiline(actual) === normMultiline(expected);
  }

  function runPhase1(task, code) {
    const warnings = [];
    const errors = [];
    const raw = String(code || '');
    const clean = stripCommentsAndStrings(raw);

    if (/[äöüßÄÖÜ]/.test(raw)) {
      warnings.push('Umlaute (ä/ö/ü/ß) erkannt: Bei JACK 2 (Cp1252 vs. UTF-8) kann das zu Encoding-Fehlern führen.');
    }

    if (/^\s*package\s+[\w.]+\s*;/m.test(clean)) {
      errors.push('Unerwartete package-Deklaration gefunden (JACK 2 erwartet Standard-Package).');
    }

    if (task && task.className && task.mode !== 'harness') {
      const classRe = new RegExp('\\bclass\\s+' + task.className + '\\b');
      if (!classRe.test(clean)) {
        errors.push('Erwartete Klasse "' + task.className + '" nicht gefunden.');
      }
    }

    if (task && task.methodName) {
      const methodRe = new RegExp('\\b' + task.methodName + '\\s*\\(');
      if (!methodRe.test(clean)) {
        errors.push('Erwartete Methode "' + task.methodName + '(...)" nicht gefunden.');
      }
    }

    const blacklist = [
      { re: /\bvar\s+[a-zA-Z_$][\w$]*\s*=/, msg: 'Java-8-Falle: "var" (Java 10+) ist in JACK 2 nicht erlaubt.' },
      { re: /\b(?:List|Set|Map)\.of\s*\(/, msg: 'Java-8-Falle: List.of/Set.of/Map.of (Java 9+) ist nicht erlaubt.' },
      { re: /\b(?:case\b[^:;\n]*|default\s*)->/, msg: 'Java-8-Falle: Switch-Pfeile "->" (Java 14+) sind nicht erlaubt.' },
      { re: /\brecord\s+[A-Z][\w$]*\s*\(/, msg: 'Java-8-Falle: "record" (Java 16+) ist nicht erlaubt.' },
      { re: /\bSystem\s*\.\s*exit\s*\(/, msg: 'Verbotener Aufruf: System.exit(...) ist nicht erlaubt.' }
    ];

    for (let i = 0; i < blacklist.length; i++) {
      if (blacklist[i].re.test(clean)) {
        errors.push(blacklist[i].msg);
      }
    }

    if (/"""/.test(raw)) {
      errors.push('Java-8-Falle: Text-Blocks (""") (Java 15+) sind nicht erlaubt.');
    }

    if (task && task.forbidArrayList && /\bArrayList\b/.test(clean)) {
      errors.push('ArrayList ist für diese Aufgabe nicht erlaubt.');
    }

    if (task && task.singleScanner) {
      const matches = clean.match(/\bnew\s+Scanner\b/g);
      if (matches && matches.length > 1) {
        errors.push('Es darf maximal ein Scanner (new Scanner) verwendet werden.');
      }
    }

    if (/\.nextChar\s*\(/.test(clean)) {
      errors.push('Scanner hat in Java kein nextChar() — nutze sc.next().charAt(0).');
    }

    // char.equals(...) check
    const charVars = [];
    const charRe = /\bchar\s+([a-zA-Z_][A-Za-z0-9_]*)\b/g;
    let cm;
    while ((cm = charRe.exec(clean)) !== null) charVars.push(cm[1]);
    for (let i = 0; i < charVars.length; i++) {
      const eqRe = new RegExp('\\b' + charVars[i] + '\\s*\\.\\s*equals(?:IgnoreCase)?\\s*\\(');
      if (eqRe.test(clean)) {
        errors.push('Primitive char-Variable "' + charVars[i] + '" mit == vergleichen, nicht mit .equals(...).');
        break;
      }
    }

    // Scanner nextInt()/nextDouble() -> nextLine() buffer trap
    if (/\.(?:nextInt|nextDouble|nextFloat|nextLong|nextShort|nextByte|next)\s*\([\s\S]*?\.nextLine\s*\(/.test(clean)) {
      const hasFlush = /\.(?:nextInt|nextDouble|nextFloat|nextLong|nextShort|nextByte|next)\s*\([^)]*\)\s*;[\s\S]*?^\s*[a-zA-Z_]\w*\s*\.nextLine\s*\(\s*\)\s*;/m.test(clean);
      if (!hasFlush) {
        warnings.push('Scanner-Buffer-Falle: Nach nextInt()/nextDouble() vor nextLine() einmal sc.nextLine(); zum Leeren aufrufen.');
      }
    }

    // System.out.print* inside pure return methods
    if (task && task.returnType && task.returnType !== 'void' && /\bSystem\.out\.print(?:ln|f)?\s*\(/.test(clean)) {
      warnings.push('JACK-2-Rückgabe-Falle: Aufgabe erwartet "' + task.returnType + '" per return — System.out.print*() in reinen return-Methoden vermeiden.');
    }

    return { ok: errors.length === 0, errors, warnings };
  }

  function runPhase4(code) {
    const advisories = [];
    const raw = String(code || '');
    const lines = raw.split(/\r?\n/);

    let maxNesting = 0;
    let curNesting = 0;
    const longLines = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.length > MAX_LINE_LENGTH) {
        longLines.push(i + 1);
      }
      const stripped = stripCommentsAndStrings(line);
      for (let j = 0; j < stripped.length; j++) {
        if (stripped[j] === '{') {
          curNesting++;
          if (curNesting > maxNesting) maxNesting = curNesting;
        } else if (stripped[j] === '}') {
          curNesting = Math.max(0, curNesting - 1);
        }
      }
    }

    const clean = stripCommentsAndStrings(raw);
    const branchMatches = clean.match(/\b(if|else\s+if|for|while|case|catch)\b|\?\s*[^:]+:/g);
    const complexity = 1 + (branchMatches ? branchMatches.length : 0);

    if (maxNesting > 4) {
      advisories.push('Hohe Verschachtelungstiefe (' + maxNesting + ' Ebenen).');
    }
    if (complexity > 12) {
      advisories.push('Hohe zyklomatische Komplexität (~' + complexity + ').');
    }
    if (longLines.length > 0) {
      advisories.push('Zeilen > ' + MAX_LINE_LENGTH + ' Zeichen: Zeile ' + longLines.slice(0, 5).join(', ') + (longLines.length > 5 ? ' ...' : ''));
    }
    if (!/\/\*\*[\s\S]*?\*\//.test(raw) && !/\/\/[^\n]+/.test(raw)) {
      advisories.push('Keine Kommentare oder Javadoc gefunden.');
    }

    return {
      status: 'passed',
      advisories,
      metrics: { maxNesting, complexity, longLineCount: longLines.length }
    };
  }

  function classifyBlock(test, index, total) {
    if (test && test.block) return test.block;
    if (test && test.category) return test.category;
    const ratio = total > 0 ? index / total : 0;
    if (ratio < 0.5) return 'Standard';
    if (ratio < 0.8) return 'Grenzfälle';
    return 'Komplexe Fälle';
  }

  function evaluate(task, code, opts) {
    const options = opts || {};
    const visibleOnly = Boolean(options.visibleOnly);
    const t0 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();

    const p1 = runPhase1(task, code);
    const warnings = p1.warnings.slice();

    if (!p1.ok) {
      const errMsg = p1.errors.join(' ');
      return {
        phases: [
          { name: 'Vorverarbeitung & Signatur-Prüfung', status: 'failed', message: errMsg },
          { name: 'Kompilierung', status: 'skipped' },
          { name: 'Dynamische Ausführung', status: 'skipped' },
          { name: 'Stil & Metrik', status: 'skipped' }
        ],
        blocks: [],
        compileError: errMsg,
        warnings,
        details: [],
        passedCount: 0,
        totalCount: 0,
        totalPoints: 0,
        visibleOnly,
        hiddenCount: 0,
        elapsedMs: 0
      };
    }

    let compiled;
    try {
      if (typeof global.compileJavaProgram !== 'function') {
        throw new Error('compileJavaProgram ist nicht verfügbar.');
      }
      compiled = global.compileJavaProgram(code, {
        methodName: task && task.methodName,
        providedCode: task && task.providedCode
      });
    } catch (e) {
      compiled = { error: e && e.message ? e.message : String(e) };
    }

    if (!compiled || compiled.error) {
      const errMsg = (compiled && compiled.error) || 'Unbekannter Kompilierungsfehler.';
      return {
        phases: [
          { name: 'Vorverarbeitung & Signatur-Prüfung', status: 'passed' },
          { name: 'Kompilierung', status: 'failed', message: errMsg },
          { name: 'Dynamische Ausführung', status: 'skipped' },
          { name: 'Stil & Metrik', status: 'skipped' }
        ],
        blocks: [],
        compileError: errMsg,
        warnings,
        details: [],
        passedCount: 0,
        totalCount: 0,
        totalPoints: 0,
        visibleOnly,
        hiddenCount: 0,
        elapsedMs: 0
      };
    }

    const allTests = [];
    const pushTests = (arr, kind) => {
      if (!Array.isArray(arr)) return;
      for (let i = 0; i < arr.length; i++) {
        allTests.push({ kind, test: arr[i] });
      }
    };
    pushTests(task && task.harnessTests, 'harness');
    pushTests(task && task.tests, 'method');
    pushTests(task && task.mainTests, 'main');

    let hiddenCount = 0;
    const activeTests = [];
      for (let i = 0; i < allTests.length; i++) {
        const t = allTests[i].test;
        const isHidden = Boolean(t && (t.hidden || t.visible === false));
        if (isHidden) {
          hiddenCount++;
          if (visibleOnly) continue;
        }
        activeTests.push(allTests[i]);
      }

    const details = [];
    let passedCount = 0;

    for (let i = 0; i < activeTests.length; i++) {
      const item = activeTests[i];
      const t = item.test || {};
      let passed = false;
      let actual = '';
      let stdoutStr = '';
      let expectedStr = t.expectedStdout != null ? t.expectedStdout : t.expected;
      let label = t.name || ('Test ' + (i + 1));

      try {
        if (item.kind === 'main') {
          label = 'Input: ' + String(t.stdin || '').replace(/\n/g, ' ↵ ') || '(leer)';
          const runRes = compiled.runMain ? compiled.runMain(t.stdin || '') : { stdout: '' };
          const out = (runRes && typeof runRes === 'object') ? (runRes.stdout || '') : String(runRes || '');
          stdoutStr = out;
          if (typeof global.matchMainOutput === 'function') {
            const m = global.matchMainOutput(out, expectedStr, task && task.returnType);
            passed = m.passed;
            actual = m.actual;
            expectedStr = m.expected;
          } else {
            actual = out.trim();
            passed = matchMain(out, expectedStr);
          }
        } else if (item.kind === 'harness') {
          label = t.name || ('OOP-Test ' + (i + 1));
          const ok = Boolean(compiled.runHarness ? compiled.runHarness(t.fn || t) : false);
          passed = ok;
          actual = String(ok);
          expectedStr = 'true';
        } else {
          const argsText = (t.args || []).map(a => Array.isArray(a) ? JSON.stringify(a) : String(a)).join(', ');
          label = `${(task && task.methodName) || 'methode'}(${argsText})`;
          const mRes = compiled.runMethod ? compiled.runMethod(t.args || []) : { result: undefined, stdout: '' };
          stdoutStr = (mRes && mRes.stdout) || '';
          if (task && task.returnType === 'void') {
            actual = stdoutStr.trim();
            passed = matchMain(stdoutStr, expectedStr);
          } else {
            const res = mRes ? mRes.result : undefined;
            actual = Array.isArray(res) ? JSON.stringify(res) : String(res);
            passed = deepEq(res, expectedStr);
          }
        }
      } catch (e) {
        actual = e && e.message ? e.message : String(e);
        passed = false;
      }

      if (passed) passedCount++;
      details.push({
        index: i + 1,
        kind: item.kind === 'main' ? 'main()' : (item.kind === 'harness' ? 'OOP/Test' : (t.visible === false ? 'Versteckt' : 'Sichtbar')),
        label,
        block: classifyBlock(t, i, activeTests.length),
        passed,
        expected: Array.isArray(expectedStr) ? JSON.stringify(expectedStr) : String(expectedStr ?? ''),
        actual: String(actual ?? ''),
        stdout: stdoutStr
      });
    }

    const t1 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    const elapsedMs = Math.round(t1 - t0);
    const timedOut = elapsedMs > TIMEOUT_MS;
    if (timedOut) {
      warnings.push('Zeitüberschreitung: Ausführung dauerte ' + elapsedMs + ' ms (> ' + TIMEOUT_MS + ' ms).');
    }

    const blockDefs = [
      { name: 'Standard', weight: 50 },
      { name: 'Grenzfälle', weight: 30 },
      { name: 'Komplexe Fälle', weight: 20 }
    ];

    const blocks = blockDefs.map((def) => {
      const items = details.filter((d) => d.block === def.name);
      const passed = items.filter((d) => d.passed).length;
      const allPassed = items.length > 0 && passed === items.length;
      return {
        name: def.name,
        weight: def.weight,
        passedCount: passed,
        totalCount: items.length,
        allPassed
      };
    });

    const totalCount = details.length;
    let totalPoints = 0;
    if (totalCount > 0 && !timedOut) {
      if (visibleOnly) {
        const pct = (passedCount / totalCount) * 100;
        totalPoints = Math.round(pct * 0.25);
      } else {
        let pct = 0;
        let activeWeight = 0;
        for (let i = 0; i < blocks.length; i++) {
          if (blocks[i].totalCount > 0) {
            activeWeight += blocks[i].weight;
            if (blocks[i].allPassed) pct += blocks[i].weight;
          }
        }
        const normalizedPct = activeWeight > 0 ? (pct / activeWeight) * 100 : 0;
        totalPoints = Math.round(normalizedPct * 0.25);
      }
    }

    const p4 = runPhase4(code);
    for (let i = 0; i < p4.advisories.length; i++) {
      warnings.push(p4.advisories[i]);
    }

    return {
      phases: [
        { name: 'Vorverarbeitung & Signatur-Prüfung', status: 'pass' },
        { name: 'Kompilierung', status: 'pass' },
        {
          name: 'Dynamische Ausführung',
          status: timedOut ? 'fail' : (passedCount === totalCount ? 'pass' : 'warn'),
          message: timedOut ? 'Timeout (> ' + TIMEOUT_MS + ' ms)' : (passedCount + '/' + totalCount + ' Tests bestanden')
        },
        { name: 'Stil & Metrik', status: (p4.advisories && p4.advisories.length) ? 'warn' : 'pass', advisories: p4.advisories, metrics: p4.metrics }
      ],
      blocks,
      compileError: null,
      warnings,
      details,
      passedCount,
      totalCount,
      totalPoints,
      visibleOnly,
      hiddenCount,
      elapsedMs
    };
  }

  global.Jack2Pipeline = {
    evaluate,
    runPhase1,
    runPhase4
  };
})(typeof window !== 'undefined' ? window : globalThis);
