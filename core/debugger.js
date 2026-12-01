/* =========================================================================
   CORE/DEBUGGER.JS — ÜBERARBEITETER STEP-BY-STEP JAVA-DEBUGGER (v12)
   - Valide Java-Probes über Scope-Stack (kein JS typeof/try-catch im Java-Code)
   - Sauberes Blockkommentar-, Brace- & Zeilen-Tracking
   - Automatischer main()-Fallback für reine Methoden-Aufgaben
   ========================================================================= */

const JavaDebugger = (function () {
  const breakpoints = new Set();
  let active = false;
  let trace = [];
  let sourceLines = [];
  let stepIndex = -1;

  function toggleBreakpoint(lineNo) {
    if (breakpoints.has(lineNo)) breakpoints.delete(lineNo);
    else breakpoints.add(lineNo);
    return breakpoints.has(lineNo);
  }

  function clearBreakpoints() { breakpoints.clear(); }
  function getBreakpoints() { return breakpoints; }
  function isActive() { return active; }

  function getCurrentStep() {
    if (!active || stepIndex < 0 || stepIndex >= trace.length) return null;
    const frame = trace[stepIndex];
    return {
      ...frame,
      codeLine: sourceLines[frame.line - 1] !== undefined ? sourceLines[frame.line - 1] : '',
    };
  }

  function getPreviousStep() {
    if (!active || stepIndex <= 0) return null;
    return trace[stepIndex - 1];
  }

  function stripStringsAndComments(line, stateObj) {
    let res = '';
    let i = 0;
    while (i < line.length) {
      if (stateObj.inBlockComment) {
        const end = line.indexOf('*/', i);
        if (end === -1) return res;
        stateObj.inBlockComment = false;
        i = end + 2;
        continue;
      }
      if (line[i] === '/' && line[i + 1] === '*') {
        stateObj.inBlockComment = true;
        i += 2;
        continue;
      }
      if (line[i] === '/' && line[i + 1] === '/') break;
      if (line[i] === '"' || line[i] === "'") {
        const q = line[i++];
        while (i < line.length && line[i] !== q) {
          if (line[i] === '\\') i++;
          i++;
        }
        i++;
        continue;
      }
      res += line[i++];
    }
    return res;
  }

  function makeProbe(lineNo, scopeStack) {
    const vars = [];
    const seen = new Set();
    for (const s of scopeStack) {
      for (const v of s) {
        if (!seen.has(v)) { seen.add(v); vars.push(v); }
      }
    }
    const calls = vars.slice(0, 20).map(v => `__dbgV("${v}", ${v});`).join('');
    return `__dbgBegin(${lineNo});${calls}__dbgEnd();`;
  }

  function extractMethodParams(cleaned) {
    const vars = [];
    const m = cleaned.match(/\(([^)]*)\)\s*\{?\s*$/);
    if (!m || !m[1].trim()) return vars;
    m[1].split(',').forEach(part => {
      const pm = part.trim().match(/^(?:final\s+)?[A-Za-z_][A-Za-z0-9_]*(?:<[^>]+>)?(?:\s*\[\s*\])*\s+([a-zA-Z_][a-zA-Z0-9_]*)$/);
      if (pm && pm[1] !== 'args') vars.push(pm[1]);
    });
    return vars;
  }

  function extractDeclaredVars(cleaned) {
    const vars = [];
    const declRe = /\b(?:int|long|short|byte|double|float|boolean|char|String|ArrayList|StringBuilder)(?:<[^>]+>)?(?:\s*\[\s*\])*\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(?=[=;,):])/g;
    let m;
    while ((m = declRe.exec(cleaned)) !== null) {
      if (!['args', 'Scanner'].includes(m[1])) vars.push(m[1]);
    }
    return vars;
  }

  function instrumentJava(code) {
    const lines = code.split('\n');
    const out = [];
    const commentState = { inBlockComment: false };
    const scopeStack = []; // one Set per { ... } block
    let pendingMethodParams = [];
    let pendingForVars = [];

    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      const raw = lines[i];
      const cleaned = stripStringsAndComments(raw, commentState).trim();

      const opens = (cleaned.match(/\{/g) || []).length;
      const closes = (cleaned.match(/\}/g) || []).length;

      // Detect method signature (with or without { on same line)
      if (scopeStack.length === 1 && /\)\s*\{?\s*$/.test(cleaned) && !/^(?:if|for|while|switch|catch)\b/.test(cleaned)) {
        pendingMethodParams = extractMethodParams(cleaned);
      }

      // Detect for-loop header vars
      if (/^for\s*\(/.test(cleaned)) {
        pendingForVars = extractDeclaredVars(cleaned);
      }

      const depthBefore = scopeStack.length;
      const isExecutable = depthBefore >= 2
        && cleaned.length > 0
        && !cleaned.startsWith('@')
        && !cleaned.startsWith('case ')
        && !cleaned.startsWith('default:')
        && cleaned !== '{'
        && cleaned !== '}';

      // Pop closing braces before evaluating post-line scope
      for (let c = 0; c < closes; c++) {
        if (scopeStack.length > 0) scopeStack.pop();
      }

      // Push opening braces
      for (let o = 0; o < opens; o++) {
        const blockScope = new Set();
        if (o === 0) {
          pendingMethodParams.forEach(v => blockScope.add(v));
          pendingForVars.forEach(v => blockScope.add(v));
          pendingMethodParams = [];
          pendingForVars = [];
        }
        scopeStack.push(blockScope);
      }

      if (isExecutable) {
        if (/^(?:return|break|continue|throw)\b/.test(cleaned)) {
          out.push(makeProbe(lineNo, scopeStack) + '\n' + raw);
        } else if (/^(?:for|while|if|else\s+if|else|do)\b.*\{\s*$/.test(cleaned)) {
          out.push(raw + '\n' + makeProbe(lineNo, scopeStack));
        } else if (cleaned.endsWith(';') && !/^(?:for|while|if|switch|try|catch|do)\b/.test(cleaned)) {
          // Add newly declared local vars AFTER this line executes
          const newVars = extractDeclaredVars(cleaned);
          if (scopeStack.length > 0) {
            const top = scopeStack[scopeStack.length - 1];
            newVars.forEach(v => top.add(v));
          }
          out.push(raw + '\n' + makeProbe(lineNo, scopeStack));
        } else {
          out.push(raw);
        }
      } else {
        out.push(raw);
      }
    }

    return out.join('\n');
  }

  function formatArgForJava(a) {
    if (Array.isArray(a)) {
      if (a.length > 0 && Array.isArray(a[0])) {
        return `new int[][]{${a.map(row => `{${row.join(',')}}`).join(',')}}`;
      }
      if (typeof a[0] === 'string') return `new String[]{${a.map(s => JSON.stringify(s)).join(',')}}`;
      if (typeof a[0] === 'number' && !Number.isInteger(a[0])) return `new double[]{${a.join(',')}}`;
      return `new int[]{${a.join(',')}}`;
    }
    if (typeof a === 'string') return a.length === 1 ? `'${a}'` : JSON.stringify(a);
    return String(a);
  }

  function buildFallbackMainCode(javaCode, options) {
    const task = options.task || {};
    const methodName = options.methodName || task.methodName;
    if (!methodName) return null;
    const tests = task.tests || [];
    const vis = tests.find(t => t && t.visible) || tests[0];
    if (!vis || !Array.isArray(vis.args)) return null;
    const argsStr = vis.args.map(formatArgForJava).join(', ');
    const call = task.returnType === 'void'
      ? `${methodName}(${argsStr});`
      : `System.out.println(${methodName}(${argsStr}));`;
    const idx = javaCode.lastIndexOf('}');
    if (idx === -1) return null;
    return javaCode.slice(0, idx) + `\n  public static void main(String[] args) {\n    ${call}\n  }\n}` + javaCode.slice(idx + 1);
  }

  function start(javaCode, stdin, options = {}) {
    stop();
    let codeToDebug = javaCode;
    sourceLines = codeToDebug.split('\n');

    let instrumented;
    try {
      instrumented = instrumentJava(codeToDebug);
    } catch (e) {
      return { ok: false, error: 'Debugger-Instrumentierung fehlgeschlagen: ' + e.message };
    }

    let program;
    try {
      program = compileJavaProgram(instrumented, options);
    } catch (err) {
      return { ok: false, error: err.message };
    }

    if (!program.hasMain) {
      const withMain = buildFallbackMainCode(codeToDebug, options);
      if (withMain) {
        try {
          sourceLines = withMain.split('\n');
          instrumented = instrumentJava(withMain);
          program = compileJavaProgram(instrumented, options);
        } catch (_) {}
      }
    }

    if (!program.hasMain) {
      return { ok: false, error: 'Der Debugger benötigt eine main(String[] args)-Methode als Einstiegspunkt.' };
    }

    try {
      const res = program.runMain(stdin);
      trace = res.trace || [];
      if (trace.length === 0) {
        return { ok: false, error: 'Keine ausführbaren Schritte in main() aufgezeichnet.' };
      }
      active = true;
      const bpIdx = breakpoints.size > 0 ? trace.findIndex(f => breakpoints.has(f.line)) : -1;
      stepIndex = bpIdx >= 0 ? bpIdx : 0;
      return { ok: true, step: getCurrentStep(), stepIndex, totalSteps: trace.length };
    } catch (err) {
      return { ok: false, error: 'Laufzeitfehler beim Debuggen: ' + err.message };
    }
  }

  function stepOver() {
    if (!active) return null;
    if (stepIndex < trace.length - 1) {
      stepIndex++;
      return { done: stepIndex === trace.length - 1, step: getCurrentStep(), stepIndex, totalSteps: trace.length };
    }
    return { done: true, step: getCurrentStep(), stepIndex, totalSteps: trace.length };
  }

  function stepBack() {
    if (!active) return null;
    if (stepIndex > 0) stepIndex--;
    return { done: false, step: getCurrentStep(), stepIndex, totalSteps: trace.length };
  }

  function continueRun() {
    if (!active) return null;
    for (let i = stepIndex + 1; i < trace.length; i++) {
      if (breakpoints.has(trace[i].line)) {
        stepIndex = i;
        return { done: false, hitBreakpoint: true, step: getCurrentStep(), stepIndex, totalSteps: trace.length };
      }
    }
    stepIndex = trace.length - 1;
    return { done: true, hitBreakpoint: false, step: getCurrentStep(), stepIndex, totalSteps: trace.length };
  }

  function stop() {
    active = false;
    trace = [];
    sourceLines = [];
    stepIndex = -1;
  }

  function getStatus() {
    return {
      active,
      stepIndex,
      totalSteps: trace.length,
      step: getCurrentStep(),
      prev: getPreviousStep(),
      breakpoints: Array.from(breakpoints).sort((a, b) => a - b),
    };
  }

  return { toggleBreakpoint, clearBreakpoints, getBreakpoints, isActive, getCurrentStep, start, stepOver, stepBack, continueRun, stop, getStatus };
})();
