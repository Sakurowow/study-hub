/* =========================================================================
   CORE/DEBUGGER.JS — INTERAKTIVER STEP-BY-STEP JAVA-DEBUGGER (VS CODE STYLE)
   - Breakpoints per Klick auf Zeilennummern
   - Instrumentiert Java-Code sicher (TDZ-frei via try/catch)
   - Live-Inspektor für lokale Variablen, Arrays & Konsolenausgabe
   - Steuerung: Weiter (Continue), Step Over, Step Back, Stopp
   ========================================================================= */

const JavaDebugger = (function () {
  const breakpoints = new Set(); // 1-based line numbers
  let active = false;
  let trace = [];
  let stepIndex = -1;
  let errorMsg = null;

  function toggleBreakpoint(lineNo) {
    if (breakpoints.has(lineNo)) breakpoints.delete(lineNo);
    else breakpoints.add(lineNo);
    return breakpoints.has(lineNo);
  }

  function clearBreakpoints() {
    breakpoints.clear();
  }

  function getBreakpoints() {
    return breakpoints;
  }

  function isActive() {
    return active;
  }

  function getCurrentStep() {
    if (!active || stepIndex < 0 || stepIndex >= trace.length) return null;
    return trace[stepIndex];
  }

  function getPreviousStep() {
    if (!active || stepIndex <= 0) return null;
    return trace[stepIndex - 1];
  }

  // Extract variable names declared anywhere in the user code (excluding Scanner/keywords)
  function collectCandidateVars(code) {
    const vars = new Set();
    const exclude = new Set([
      'args', 'System', 'Math', 'Arrays', 'String', 'Integer', 'Double', 'Character',
      'Scanner', 'ArrayList', 'StringBuilder', 'true', 'false', 'null', 'this', 'super',
      'return', 'new', 'else', 'case', 'throw', 'package', 'import', 'extends', 'class',
      'public', 'private', 'protected', 'static', 'final', 'void'
    ]);

    // Parameters inside (...)
    const methRe = /\(([^)]*)\)\s*\{/g;
    let m;
    while ((m = methRe.exec(code)) !== null) {
      m[1].split(',').forEach(part => {
        const pm = part.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]+>)?(?:\[\])*\s+([a-zA-Z_][A-Za-z0-9_]*)$/);
        if (pm && !exclude.has(pm[2]) && pm[1] !== 'Scanner') vars.add(pm[2]);
      });
    }

    // Local declarations & fields
    const declRe = /\b([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]+>)?(?:\s*\[\s*\])*\s+([a-zA-Z_][A-Za-z0-9_]*)\s*(?=[=;,):])/g;
    while ((m = declRe.exec(code)) !== null) {
      if (!exclude.has(m[1]) && !exclude.has(m[2]) && m[1] !== 'Scanner') {
        vars.add(m[2]);
      }
    }
    return Array.from(vars).slice(0, 24);
  }

  function makeProbe(lineNo, varNames) {
    const checks = varNames.map(v => `try{__dbgV("${v}",${v});}catch(__e){}`).join('');
    return `__dbgBegin(${lineNo});${checks}__dbgEnd();`;
  }

  // Instrument user Java code line-by-line without altering line semantics
  function instrumentJava(code) {
    const varNames = collectCandidateVars(code);
    const lines = code.split('\n');
    const out = [];
    let braceDepth = 0; // >= 2 means inside a method body (class = 1, method = 2+)
    let prevControlNoBrace = false;

    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      const raw = lines[i];
      const trimmed = raw.trim();

      // Count braces on this line (ignoring strings/comments crudely)
      const noStr = trimmed.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*/g, '');
      const opens = (noStr.match(/\{/g) || []).length;
      const closes = (noStr.match(/\}/g) || []).length;

      const isExecutableInsideMethod = braceDepth >= 2 && trimmed.length > 0
        && !trimmed.startsWith('//')
        && !trimmed.startsWith('/*')
        && !trimmed.startsWith('*')
        && !trimmed.startsWith('@')
        && !trimmed.startsWith('case ')
        && !trimmed.startsWith('default:')
        && trimmed !== '{'
        && trimmed !== '}'
        && !prevControlNoBrace;

      if (isExecutableInsideMethod) {
        if (/^(?:return|break|continue|throw)\b/.test(trimmed)) {
          out.push(makeProbe(lineNo, varNames) + ' ' + raw);
        } else if (/^(?:for|while|if|else\s+if)\b.*\{\s*$/.test(noStr)) {
          out.push(raw + ' ' + makeProbe(lineNo, varNames));
        } else if (noStr.endsWith(';') && !/^(?:for|while|if|switch|try|catch|do)\b/.test(trimmed)) {
          out.push(raw + ' ' + makeProbe(lineNo, varNames));
        } else {
          out.push(raw);
        }
      } else {
        out.push(raw);
      }

      braceDepth = Math.max(0, braceDepth + opens - closes);
      prevControlNoBrace = /^(?:if|else\s+if|else|for|while)\b/.test(noStr) && !noStr.endsWith('{') && !noStr.endsWith(';');
    }

    return out.join('\n');
  }

  function start(javaCode, stdin, options = {}) {
    stop();
    errorMsg = null;

    let instrumented;
    try {
      instrumented = instrumentJava(javaCode);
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
      return { ok: false, error: 'Der Debugger benötigt eine main(String[] args)-Methode als Einstiegspunkt.' };
    }

    try {
      const res = program.runMain(stdin);
      trace = res.trace || [];
      if (trace.length === 0) {
        return { ok: false, error: 'Keine ausführbaren Schritte in main() aufgezeichnet.' };
      }
      active = true;
      // Jump to first breakpoint if any exists in trace, otherwise step 0
      const bpIdx = breakpoints.size > 0 ? trace.findIndex(f => breakpoints.has(f.line)) : -1;
      stepIndex = bpIdx !== -1 ? bpIdx : 0;
      return { ok: true, totalSteps: trace.length, step: trace[stepIndex], stepIndex };
    } catch (runErr) {
      return { ok: false, error: 'Laufzeitfehler beim Debuggen: ' + runErr.message };
    }
  }

  function stepOver() {
    if (!active) return null;
    if (stepIndex < trace.length - 1) {
      stepIndex++;
      return { done: false, step: trace[stepIndex], stepIndex, totalSteps: trace.length };
    }
    return { done: true, step: trace[stepIndex], stepIndex, totalSteps: trace.length };
  }

  function stepBack() {
    if (!active) return null;
    if (stepIndex > 0) stepIndex--;
    return { done: false, step: trace[stepIndex], stepIndex, totalSteps: trace.length };
  }

  function continueRun() {
    if (!active) return null;
    for (let i = stepIndex + 1; i < trace.length; i++) {
      if (breakpoints.has(trace[i].line)) {
        stepIndex = i;
        return { done: false, hitBreakpoint: true, step: trace[stepIndex], stepIndex, totalSteps: trace.length };
      }
    }
    stepIndex = trace.length - 1;
    return { done: true, hitBreakpoint: false, step: trace[stepIndex], stepIndex, totalSteps: trace.length };
  }

  function stop() {
    active = false;
    trace = [];
    stepIndex = -1;
  }

  function getStatus() {
    return { active, stepIndex, totalSteps: trace.length, step: getCurrentStep(), prev: getPreviousStep() };
  }

  return {
    toggleBreakpoint, clearBreakpoints, getBreakpoints,
    isActive, start, stepOver, stepBack, continueRun, stop, getStatus
  };
})();
