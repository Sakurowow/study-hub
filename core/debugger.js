/* =========================================================================
   CORE/DEBUGGER.JS — ÜBERARBEITETER STEP-BY-STEP JAVA-DEBUGGER (v11)
   - Sauberes Blockkommentar- & Brace-Tracking
   - Probes auf eigener Zeile (wird nie von // Kommentaren verschluckt)
   - Zeigt die aktuelle Code-Zeile + geänderte Variablen farblich hervorgehoben
   - Sichere Variablen-Erfassung ohne Abstürze bei uninitialisierten Variablen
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

  function collectCandidateVars(code) {
    const vars = new Set();
    const exclude = new Set([
      'args', 'System', 'Math', 'Arrays', 'String', 'Integer', 'Double', 'Character',
      'Scanner', 'ArrayList', 'StringBuilder', 'true', 'false', 'null', 'this', 'super',
      'return', 'new', 'else', 'case', 'throw', 'package', 'import', 'extends', 'class',
      'public', 'private', 'protected', 'static', 'final', 'void', 'main'
    ]);

    const methRe = /\(([^)]*)\)\s*\{/g;
    let m;
    while ((m = methRe.exec(code)) !== null) {
      m[1].split(',').forEach(part => {
        const pm = part.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]+>)?(?:\[\])*\s+([a-zA-Z_][A-Za-z0-9_]*)$/);
        if (pm && !exclude.has(pm[2]) && pm[1] !== 'Scanner') vars.add(pm[2]);
      });
    }

    const declRe = /\b(?:int|long|short|byte|double|float|boolean|char|String|ArrayList|StringBuilder)(?:<[^>]+>)?(?:\s*\[\s*\])*\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(?=[=;,):])/g;
    while ((m = declRe.exec(code)) !== null) {
      if (!exclude.has(m[1])) vars.add(m[1]);
    }
    return Array.from(vars).slice(0, 24);
  }

  function makeProbe(lineNo, varNames) {
    const checks = varNames
      .map(v => `try{if(typeof ${v}!=="undefined")__dbgV("${v}",${v});}catch(__e){}`)
      .join('');
    return `__dbgBegin(${lineNo});${checks}__dbgEnd();`;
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

  function instrumentJava(code) {
    const varNames = collectCandidateVars(code);
    const lines = code.split('\n');
    const out = [];
    const commentState = { inBlockComment: false };
    let braceDepth = 0;
    let prevControlNoBrace = false;

    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      const raw = lines[i];
      const cleaned = stripStringsAndComments(raw, commentState).trim();

      const opens = (cleaned.match(/\{/g) || []).length;
      const closes = (cleaned.match(/\}/g) || []).length;

      const isExecutable = braceDepth >= 2
        && cleaned.length > 0
        && !cleaned.startsWith('@')
        && !cleaned.startsWith('case ')
        && !cleaned.startsWith('default:')
        && cleaned !== '{'
        && cleaned !== '}'
        && !prevControlNoBrace;

      if (isExecutable) {
        if (/^(?:return|break|continue|throw)\b/.test(cleaned)) {
          out.push(makeProbe(lineNo, varNames) + '\n' + raw);
        } else if (/^(?:for|while|if|else\s+if|else|do)\b.*\{\s*$/.test(cleaned)) {
          out.push(raw + '\n' + makeProbe(lineNo, varNames));
        } else if (cleaned.endsWith(';') && !/^(?:for|while|if|switch|try|catch|do)\b/.test(cleaned)) {
          out.push(raw + '\n' + makeProbe(lineNo, varNames));
        } else {
          out.push(raw);
        }
      } else {
        out.push(raw);
      }

      braceDepth = Math.max(0, braceDepth + opens - closes);
      prevControlNoBrace = /^(?:if|else\s+if|else|for|while)\b/.test(cleaned)
        && !cleaned.endsWith('{')
        && !cleaned.endsWith(';');
    }

    return out.join('\n');
  }

  function start(javaCode, stdin, options = {}) {
    stop();
    sourceLines = javaCode.split('\n');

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
      const bpIdx = breakpoints.size > 0 ? trace.findIndex(f => breakpoints.has(f.line)) : -1;
      stepIndex = bpIdx !== -1 ? bpIdx : 0;
      return { ok: true, totalSteps: trace.length, step: getCurrentStep(), stepIndex };
    } catch (runErr) {
      return { ok: false, error: 'Laufzeitfehler beim Debuggen: ' + runErr.message };
    }
  }

  function stepOver() {
    if (!active) return null;
    if (stepIndex < trace.length - 1) {
      stepIndex++;
      return { done: false, step: getCurrentStep(), stepIndex, totalSteps: trace.length };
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
    return { active, stepIndex, totalSteps: trace.length, step: getCurrentStep(), prev: getPreviousStep() };
  }

  return {
    toggleBreakpoint, clearBreakpoints, getBreakpoints,
    isActive, start, stepOver, stepBack, continueRun, stop, getStatus
  };
})();
