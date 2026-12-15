/* =========================================================================
   CORE/JAVA-CONSOLE.JS — INTELLIGENTE INTERAKTIVE JAVA-KONSOLE & REPL
   Persistent Terminal-Log, Run-Metriken, REPL (java> ...), Verlauf (↑/↓),
   Tab-Autocomplete, Smart Commands (:inspect, :methods, :vars, :bench),
   und deutsche Fehlerdiagnose.
   ========================================================================= */

(function (global) {
  'use strict';

  const state = {
    mountId: null,
    logs: [],
    history: [],
    histIdx: -1,
    vars: {},        // { name: { type, expr } }
    autoClear: false,
    lastStdout: '',
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatVisibleWhitespace(str) {
    return String(str ?? '')
      .replace(/\r\n/g, '\n')
      .replace(/ /g, '␣')
      .replace(/\n/g, '↵\n');
  }

  function renderWhitespaceDiff(expected, actual) {
    const expVis = esc(formatVisibleWhitespace(expected));
    const actVis = esc(formatVisibleWhitespace(actual));
    return `
      <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
        <div class="p-2 rounded-lg bg-ide-surface border border-ide-green/35">
          <div class="text-[10px] font-sans font-bold text-ide-green mb-1">Erwartet (␣ = Leerzeichen, ↵ = Zeilenumbruch)</div>
          <pre class="whitespace-pre overflow-x-auto text-ide-text">${expVis}</pre>
        </div>
        <div class="p-2 rounded-lg bg-ide-surface border border-ide-red/35">
          <div class="text-[10px] font-sans font-bold text-ide-red mb-1">Deine Ausgabe</div>
          <pre class="whitespace-pre overflow-x-auto text-ide-text">${actVis}</pre>
        </div>
      </div>`;
  }

  function updatePreflightBadge() {
    const badge = document.getElementById('jc-jack2-badge');
    if (!badge) return;
    const { task, code } = getEditorContext();
    let errors = 0;
    let warnings = 0;
    if (typeof Jack2Pipeline !== 'undefined' && typeof Jack2Pipeline.runPhase1 === 'function') {
      const p1 = Jack2Pipeline.runPhase1(task, code);
      errors += (p1.errors || []).length;
      warnings += (p1.warnings || []).length;
      if (typeof Jack2Pipeline.runPhase4 === 'function') {
        const p4 = Jack2Pipeline.runPhase4(code);
        warnings += (p4.advisories || []).length;
      }
    } else if (typeof JavaLinter !== 'undefined' && typeof JavaLinter.analyze === 'function') {
      const diags = JavaLinter.analyze(code, task) || [];
      errors = diags.filter(d => d.severity === 'error').length;
      warnings = diags.filter(d => d.severity === 'warning').length;
    }

    if (errors > 0) {
      badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-ide-red/15 text-ide-red border border-ide-red/40 shrink-0';
      badge.textContent = `JACK2: ✕ ${errors} Blocker`;
    } else if (warnings > 0) {
      badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-ide-yellow/15 text-ide-yellow border border-ide-yellow/40 shrink-0';
      badge.textContent = `JACK2: ⚠ ${warnings} Hinweise`;
    } else {
      badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-ide-green/15 text-ide-green border border-ide-green/40 shrink-0';
      badge.textContent = 'JACK2: ✓ Bereit';
    }
  }

  function getEditorContext() {
    if (typeof getCurrentTaskAndKey === 'function') {
      const { task, key } = getCurrentTaskAndKey();
      const code = (typeof window.state !== 'undefined' && window.state.userCode && window.state.userCode[key])
        ? window.state.userCode[key]
        : (document.getElementById('code-editor')?.value || '');
      const stdin = document.getElementById('stdin-input')?.value || '';
      return { task: task || {}, code, stdin };
    }
    return {
      task: {},
      code: document.getElementById('code-editor')?.value || '',
      stdin: document.getElementById('stdin-input')?.value || '',
    };
  }

  function appendLog(html, rawText = '') {
    state.logs.push({ html, rawText, ts: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) });
    if (state.logs.length > 120) state.logs.shift();
    renderLogs();
    updatePreflightBadge();
  }

  function renderLogs() {
    const box = document.getElementById('jc-log-box');
    if (!box) return;
    if (!state.logs.length) {
      box.innerHTML = `<div class="text-ide-muted/80 text-[11px]">Bereit. Nutze <span class="text-ide-blue font-bold">▶ Run</span> oder tippe unten einen Java-Ausdruck bzw. <code class="text-ide-cyan">:help</code> ein.</div>`;
      return;
    }
    box.innerHTML = state.logs.map(l => `
      <div class="border-b border-ide-border/40 pb-2 mb-2 last:border-0 last:pb-0 last:mb-0">
        ${l.html}
      </div>`).join('');
    box.scrollTop = box.scrollHeight;
  }

  function mount(targetId) {
    state.mountId = targetId || state.mountId || 'panel-terminal';
    const el = document.getElementById(state.mountId);
    if (!el) return;
    if (el.dataset.jcMounted === '1' && document.getElementById('jc-log-box')) {
      renderLogs();
      return;
    }
    el.dataset.jcMounted = '1';
    el.innerHTML = `
      <div class="flex flex-col min-h-[420px] h-[495px]">
        <!-- Scrollable Log -->
        <div id="jc-log-box" class="flex-1 overflow-y-auto p-3.5 space-y-2 font-mono text-xs leading-relaxed bg-ide-bg"></div>

        <!-- Clean REPL Input -->
        <div class="px-3 py-2 border-t border-ide-border bg-ide-surface/90 flex items-center gap-2 shrink-0">
          <span id="jc-jack2-badge" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-ide-green/15 text-ide-green border border-ide-green/40 shrink-0" title="JACK 2 Phase 1–4 Pre-Flight">JACK2: ✓ Bereit</span>
          <span class="font-mono text-xs font-bold text-ide-cyan shrink-0">java&gt;</span>
          <input id="jc-repl-input" type="text" spellcheck="false" autocomplete="off"
            placeholder="Java-Ausdruck, Methode oder :help (↑/↓ Verlauf · Tab Autocomplete)"
            class="flex-1 min-w-0 bg-transparent text-xs font-mono text-white placeholder:text-ide-muted/50 focus:outline-none" />
          <select onchange="if(this.value){JavaConsole.execInput(this.value);this.value='';}"
            class="bg-ide-bg border border-ide-border rounded-lg px-2 py-1 text-[11px] font-sans text-ide-muted hover:text-white cursor-pointer focus:outline-none">
            <option value="">Befehle ▾</option>
            <option value=":run">▶ :run</option>
            <option value=":methods">🧩 :methods</option>
            <option value=":vars">📦 :vars</option>
            <option value=":inspect">🔍 :inspect</option>
            <option value=":reset">↺ :reset</option>
            <option value=":help">📘 :help</option>
          </select>
          <button onclick="JavaConsole.submitRepl()" class="px-2.5 py-1 rounded-lg bg-ide-cyan/20 hover:bg-ide-cyan/30 text-ide-cyan text-[11px] font-bold border border-ide-cyan/40 shrink-0">↵</button>
        </div>
      </div>
    `;

    const inp = document.getElementById('jc-repl-input');
    if (inp) {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitRepl();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (state.history.length && state.histIdx < state.history.length - 1) {
            state.histIdx++;
            inp.value = state.history[state.history.length - 1 - state.histIdx];
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (state.histIdx > 0) {
            state.histIdx--;
            inp.value = state.history[state.history.length - 1 - state.histIdx];
          } else {
            state.histIdx = -1;
            inp.value = '';
          }
        } else if (e.key === 'Tab') {
          e.preventDefault();
          autocompleteRepl(inp);
        }
      });
    }
    renderLogs();
    updatePreflightBadge();
  }

  function autocompleteRepl(inp) {
    const val = inp.value;
    const candidates = [
      ':help', ':run', ':test', ':vars', ':methods', ':inspect', ':bench ', ':reset', ':clear',
      'System.out.println(', 'Arrays.toString(', 'Math.pow(', 'Math.sqrt(', 'Math.abs(',
      ...Object.keys(state.vars),
      ...extractMethods(getEditorContext().code).map(m => m.name + '('),
    ];
    const match = candidates.find(c => c.startsWith(val) && c !== val);
    if (match) inp.value = match;
  }

  function diagnoseError(errMsg, code = '') {
    const msg = String(errMsg || '');
    const tips = [];
    if (/semicolon|';'|expected/i.test(msg)) tips.push('Prüfe, ob am Ende einer Anweisung ein `;` fehlt.');
    if (/brace|'\}'|bracket|'\)'|unclosed/i.test(msg)) tips.push('Klammern `{}` oder `()` sind nicht ausgeglichen.');
    if (/String.*==|==.*String/i.test(code)) tips.push('Strings in Java immer mit `.equals(...)` vergleichen, nicht mit `==`!');
    if (/if\s*\([^=]*=[^=]/.test(code)) tips.push('In `if (...)` wurde `=` (Zuweisung) statt `==` (Vergleich) verwendet.');
    if (/ArrayIndexOutOfBounds|Index .* out of bounds/i.test(msg)) tips.push('Array-Index liegt außerhalb `0 .. arr.length - 1`. Prüfe `<` vs `<=` in der Schleife.');
    if (/NullPointerException/i.test(msg)) tips.push('Zugriff auf `null` — wurde das Objekt/Array mit `new ...` initialisiert?');
    if (/StackOverflowError|Maximum call stack/i.test(msg)) tips.push('Endlosrekursion! Prüfe den Basisfall (`if (n <= 0) return ...;`).');
    if (/return/i.test(msg) && !/void/.test(code)) tips.push('Eine Methode mit Rückgabetyp braucht auf jedem Pfad ein `return ...;`.');
    return tips.length ? `<div class="mt-1.5 p-2 rounded-lg bg-ide-yellow/10 border border-ide-yellow/35 text-ide-yellow text-[11px]">💡 <strong>Diagnose:</strong> ${tips.join(' ')}</div>` : '';
  }

  function runMain(task, code, stdin) {
    mount();
    if (state.autoClear) state.logs = [];
    const t0 = performance.now();
    let program;
    try {
      program = compileJavaProgram(code, { methodName: task.methodName, providedCode: task.providedCode });
    } catch (err) {
      appendLog(`
        <div class="text-ide-red font-bold">❌ Kompilierungsfehler</div>
        <div class="text-ide-red/90 mt-1">${esc(err.message)}</div>
        ${diagnoseError(err.message, code)}
      `);
      return;
    }

    if (!program.hasMain) {
      appendLog(`<div class="text-ide-yellow font-bold">ℹ Keine <code>main()</code>-Methode vorhanden.</div><div class="text-ide-muted text-[11px]">Nutze <span class="text-ide-purple font-bold">⚡ Tests</span>, <span class="text-ide-green font-bold">✅ Prüfen</span> oder rufe Methoden direkt in <code>java&gt;</code> auf.</div>`);
      return;
    }

    try {
      const { stdout, scannerCount } = program.runMain(stdin);
      const dt = (performance.now() - t0).toFixed(1);
      const out = stdout || '(keine Ausgabe)';
      state.lastStdout = stdout || '';
      const lines = stdout ? stdout.split('\n').length : 0;
      const warn = (task.singleScanner && scannerCount > 1)
        ? `<div class="mt-1.5 p-1.5 rounded bg-ide-red/15 text-ide-red text-[11px]">⚠ ${scannerCount} Scanner angelegt — JACK erlaubt nur 1!</div>` : '';

      appendLog(`
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span class="text-ide-blue font-bold">▶ ${esc(task.className || 'Main')}.main()</span>
          <span class="text-[10px] text-ide-muted">${dt} ms · ${lines} Zeilen · Scanner: ${scannerCount} · <span class="text-ide-green font-bold">✓ Exit 0</span></span>
        </div>
        <pre class="p-2.5 rounded-lg bg-ide-surface border border-ide-border text-ide-text whitespace-pre overflow-x-auto">${esc(out)}</pre>
        ${warn}
      `, out);
    } catch (err) {
      appendLog(`
        <div class="text-ide-red font-bold">❌ Laufzeitfehler</div>
        <div class="text-ide-red/90 mt-1">${esc(err.message)}</div>
        ${diagnoseError(err.message, code)}
      `);
    }
  }

  function extractMethods(code) {
    const res = [];
    const re = /(?:public|private|protected)?\s*(static\s+)?([\w<>\[\]]+)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{/g;
    let m;
    while ((m = re.exec(code)) !== null) {
      if (['if', 'for', 'while', 'switch', 'catch'].includes(m[3])) continue;
      res.push({ isStatic: Boolean(m[1]), ret: m[2], name: m[3], params: m[4].trim() });
    }
    return res;
  }

  function inspectCode(code) {
    const classes = [...code.matchAll(/\bclass\s+([A-Za-z_]\w*)/g)].map(m => m[1]);
    const methods = extractMethods(code);
    const loops = (code.match(/\b(for|while)\s*\(/g) || []).length;
    const scanners = (code.match(/new\s+Scanner\s*\(/g) || []).length;
    const hasArrayList = /\bArrayList\b/.test(code);
    const recursive = methods.some(m => {
      const bodyMatch = code.match(new RegExp(`\\b${m.name}\\s*\\([^)]*\\)\\s*\\{([\\s\\S]*?)\\n\\s*\\}`));
      return bodyMatch && new RegExp(`\\b${m.name}\\s*\\(`).test(bodyMatch[1]);
    });
    const oHint = loops >= 2 ? 'O(n²) oder höher (verschachtelte/mehrere Schleifen)' : loops === 1 ? 'O(n) (lineare Schleife)' : recursive ? 'Rekursiv (O-Notation abhängig von Verzweigung)' : 'O(1)';

    appendLog(`
      <div class="text-ide-yellow font-bold mb-1">🔍 Code-Inspektion (:inspect)</div>
      <div class="grid grid-cols-2 gap-1.5 text-[11px] bg-ide-surface p-2.5 rounded-lg border border-ide-border">
        <div><span class="text-ide-muted">Klassen:</span> <span class="text-white">${esc(classes.join(', ') || '—')}</span></div>
        <div><span class="text-ide-muted">Methoden:</span> <span class="text-ide-cyan">${methods.length}</span></div>
        <div><span class="text-ide-muted">Schleifen:</span> <span class="text-white">${loops}</span></div>
        <div><span class="text-ide-muted">Komplexität:</span> <span class="text-ide-green">${oHint}</span></div>
        <div><span class="text-ide-muted">Scanner:</span> <span class="${scanners > 1 ? 'text-ide-red font-bold' : 'text-white'}">${scanners}</span></div>
        <div><span class="text-ide-muted">ArrayList:</span> <span class="${hasArrayList ? 'text-ide-yellow' : 'text-white'}">${hasArrayList ? 'Ja' : 'Nein'}</span></div>
      </div>
    `);
  }

  function buildVarDecls() {
    return Object.entries(state.vars).map(([k, v]) => `${v.type} ${k} = ${v.expr};`).join('\n');
  }

  function buildReplWrapper(userCode, bodyCode) {
    const cleanUser = (userCode || '')
      .replace(/\bpublic\s+class\b/g, 'class')
      .replace(/\bmain\s*\(/g, '__user_main(');
    return `public class __ReplRunner {\n  public static void main(String[] args) {\n    ${buildVarDecls()}\n    ${bodyCode}\n  }\n}\n${cleanUser}`;
  }

  function qualifyEditorMethods(expr, code) {
    const clsMatch = (code || '').match(/\bclass\s+([A-Za-z_]\w*)/);
    if (!clsMatch) return expr;
    const clsName = clsMatch[1];
    const methods = extractMethods(code).filter(m => m.isStatic && m.name !== 'main');
    let out = expr;
    methods.forEach(m => {
      const re = new RegExp(`(?<!\\.)\\b${m.name}\\s*\\(`, 'g');
      out = out.replace(re, `${clsName}.${m.name}(`);
    });
    return out;
  }

  function evalJavaExpr(rawInput) {
    const { task, code } = getEditorContext();
    const input = rawInput.trim().replace(/;+$/, '');

    // Variable declaration: int x = 5; / String s = "hi";
    const declMatch = input.match(/^(int|double|float|long|boolean|char|String|int\[\]|double\[\]|String\[\])\s+([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (declMatch) {
      const [, type, name, rawExpr] = declMatch;
      const expr = qualifyEditorMethods(rawExpr, code);
      const body = `${type} ${name} = ${expr};\nSystem.out.println(${type.endsWith('[]') ? `Arrays.toString(${name})` : name});`;
      try {
        const prog = compileJavaProgram(buildReplWrapper(code, body), { providedCode: task.providedCode });
        const { stdout } = prog.runMain('');
        state.vars[name] = { type, expr };
        appendLog(`<div class="text-ide-cyan">java&gt; ${esc(rawInput)}</div><div class="text-ide-green text-[11px]">✓ <code>${esc(type)} ${esc(name)}</code> ⇒ <span class="font-bold">${esc((stdout || '').trim())}</span></div>`);
      } catch (e) {
        appendLog(`<div class="text-ide-cyan">java&gt; ${esc(rawInput)}</div><div class="text-ide-red">${esc(e.message)}</div>${diagnoseError(e.message, rawInput)}`);
      }
      return;
    }

    const qInput = qualifyEditorMethods(input, code);
    const isStatement = /^(System\.out\.|for\s*\(|while\s*\(|if\s*\(|[a-zA-Z_]\w*\s*=[^=])/.test(qInput);
    const body = isStatement
      ? `${qInput};`
      : `System.out.println(${qInput});`;

    try {
      const t0 = performance.now();
      const prog = compileJavaProgram(buildReplWrapper(code, body), { providedCode: task.providedCode });
      const { stdout } = prog.runMain('');
      const dt = (performance.now() - t0).toFixed(1);
      const res = (stdout || '').trim();
      state.lastStdout = res;
      appendLog(`
        <div class="flex justify-between text-[11px]"><span class="text-ide-cyan">java&gt; ${esc(rawInput)}</span><span class="text-ide-muted">${dt} ms</span></div>
        <div class="text-ide-green font-bold mt-0.5">⇒ ${esc(res || '(ok)')}</div>
      `, res);
    } catch (e) {
      appendLog(`<div class="text-ide-cyan">java&gt; ${esc(rawInput)}</div><div class="text-ide-red">${esc(e.message)}</div>${diagnoseError(e.message, rawInput)}`);
    }
  }

  function execInput(raw) {
    mount();
    const cmd = raw.trim();
    if (!cmd) return;

    if (cmd === ':clear') { state.logs = []; renderLogs(); return; }
    if (cmd === ':reset') { state.vars = {}; appendLog(`<div class="text-ide-yellow">↺ REPL-Variablen zurückgesetzt.</div>`); return; }
    if (cmd === ':help') {
      appendLog(`
        <div class="text-ide-blue font-bold mb-1">📘 Java Console &amp; REPL Befehle</div>
        <div class="text-[11px] text-ide-muted space-y-0.5">
          <div><code class="text-ide-cyan">:run [stdin]</code> — Editor-<code>main()</code> ausführen</div>
          <div><code class="text-ide-cyan">:test</code> — Sichtbare Beispiel-Tests starten</div>
          <div><code class="text-ide-cyan">:methods</code> — Methoden im Editor auflisten (klickbar)</div>
          <div><code class="text-ide-cyan">:vars</code> — Gespeicherte REPL-Variablen anzeigen</div>
          <div><code class="text-ide-cyan">:inspect</code> — Klassen, Schleifen, Komplexität &amp; Scanner prüfen</div>
          <div><code class="text-ide-cyan">:bench &lt;expr&gt; [N]</code> — Ausdruck N-mal (Standard 100) messen</div>
          <div><code class="text-ide-cyan">:reset</code> / <code class="text-ide-cyan">:clear</code> — Variablen / Konsole leeren</div>
        </div>
      `);
      return;
    }

    const { task, code, stdin } = getEditorContext();
    if (cmd.startsWith(':run')) {
      const argStdin = cmd.slice(4).trim();
      runMain(task, code, argStdin || stdin);
      return;
    }
    if (cmd === ':test') {
      if (typeof runVisibleMethodTests === 'function') runVisibleMethodTests();
      return;
    }
    if (cmd === ':inspect' || cmd === ':ast') {
      inspectCode(code);
      return;
    }
    if (cmd === ':vars') {
      const entries = Object.entries(state.vars);
      appendLog(entries.length
        ? `<div class="text-ide-cyan font-bold mb-1">📦 REPL-Variablen</div>` + entries.map(([k, v]) => `<div class="text-[11px]"><code>${esc(v.type)} ${esc(k)}</code> = <span class="text-ide-yellow">${esc(v.expr)}</span></div>`).join('')
        : `<div class="text-ide-muted text-[11px]">Keine REPL-Variablen gespeichert. Beispiel: <code>int x = 42;</code></div>`);
      return;
    }
    if (cmd === ':methods') {
      const ms = extractMethods(code);
      appendLog(ms.length
        ? `<div class="text-ide-purple font-bold mb-1">🧩 Methoden im Editor</div><div class="flex flex-wrap gap-1.5">${ms.map(m =>
            `<button onclick="JavaConsole.prefill('${esc(m.name)}(')" class="px-2 py-0.5 rounded bg-ide-surface border border-ide-border hover:border-ide-cyan text-[11px] text-ide-text">${esc(m.ret)} <span class="text-ide-cyan font-bold">${esc(m.name)}</span>(${esc(m.params)})</button>`
          ).join('')}</div>`
        : `<div class="text-ide-muted text-[11px]">Keine Methoden im Editor gefunden.</div>`);
      return;
    }
    if (cmd.startsWith(':bench ')) {
      const parts = cmd.slice(7).trim().split(/\s+/);
      const n = /^\d+$/.test(parts[parts.length - 1]) ? Math.min(2000, parseInt(parts.pop(), 10)) : 100;
      const expr = parts.join(' ');
      const wrapper = `${code || ''}\npublic class __BenchRunner { public static void main(String[] a){ ${buildVarDecls()} for(int i=0;i<${n};i++){ Object _r = ${expr}; } } }`;
      try {
        const prog = compileJavaProgram(wrapper, { providedCode: task.providedCode });
        const t0 = performance.now();
        prog.runMain('');
        const dt = performance.now() - t0;
        appendLog(`<div class="text-ide-green font-bold">⏱ Benchmark (${n}×): ${dt.toFixed(2)} ms gesamt · ${(dt / n).toFixed(3)} ms/Aufruf</div>`);
      } catch (e) {
        appendLog(`<div class="text-ide-red">Benchmark-Fehler: ${esc(e.message)}</div>`);
      }
      return;
    }

    evalJavaExpr(cmd);
  }

  function submitRepl() {
    const inp = document.getElementById('jc-repl-input');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    state.history.push(val);
    if (state.history.length > 50) state.history.shift();
    state.histIdx = -1;
    inp.value = '';
    execInput(val);
  }

  function renderInspectPanel(targetId = 'panel-inspect') {
    const el = document.getElementById(targetId);
    if (!el) return;
    const { code } = getEditorContext();
    const classes = [...code.matchAll(/\bclass\s+([A-Za-z_]\w*)/g)].map(m => m[1]);
    const methods = extractMethods(code);
    const loops = (code.match(/\b(for|while)\s*\(/g) || []).length;
    const scanners = (code.match(/new\s+Scanner\s*\(/g) || []).length;
    const hasArrayList = /\bArrayList\b/.test(code);
    const oHint = loops >= 2 ? 'O(n²)+' : loops === 1 ? 'O(n)' : 'O(1)';
    const varEntries = Object.entries(state.vars);

    el.innerHTML = `
      <div class="space-y-3">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div class="rounded-xl bg-ide-surface border border-ide-border p-2.5">
            <div class="text-[10px] text-ide-muted uppercase">Klassen</div>
            <div class="text-xs font-bold text-white mt-0.5 truncate">${esc(classes.join(', ') || '—')}</div>
          </div>
          <div class="rounded-xl bg-ide-surface border border-ide-border p-2.5">
            <div class="text-[10px] text-ide-muted uppercase">Methoden</div>
            <div class="text-xs font-bold text-ide-cyan mt-0.5">${methods.length}</div>
          </div>
          <div class="rounded-xl bg-ide-surface border border-ide-border p-2.5">
            <div class="text-[10px] text-ide-muted uppercase">Komplexität</div>
            <div class="text-xs font-bold text-ide-green mt-0.5">${oHint} (${loops} Schleifen)</div>
          </div>
          <div class="rounded-xl bg-ide-surface border border-ide-border p-2.5">
            <div class="text-[10px] text-ide-muted uppercase">Scanner / List</div>
            <div class="text-xs font-bold ${scanners > 1 ? 'text-ide-red' : 'text-white'} mt-0.5">${scanners}× Scanner · ${hasArrayList ? 'ArrayList' : 'Arrays'}</div>
          </div>
        </div>

        <div class="rounded-xl bg-ide-surface border border-ide-border p-3 space-y-2">
          <div class="text-[11px] font-bold text-ide-purple">🧩 Gefundene Methoden</div>
          ${methods.length ? `<div class="flex flex-wrap gap-1.5">${methods.map(m => `
            <button onclick="if(typeof switchBottomTab==='function')switchBottomTab('terminal');JavaConsole.prefill('${esc(m.name)}(')"
              class="px-2.5 py-1 rounded-lg bg-ide-bg border border-ide-border hover:border-ide-cyan text-[11px] text-ide-text transition">
              ${esc(m.ret)} <span class="text-ide-cyan font-bold">${esc(m.name)}</span>(${esc(m.params)}) ▶
            </button>`).join('')}</div>`
            : `<div class="text-[11px] text-ide-muted">Keine Methoden im Editor gefunden.</div>`}
        </div>

        ${varEntries.length ? `
          <div class="rounded-xl bg-ide-surface border border-ide-border p-3 space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-bold text-ide-cyan">📦 Aktive REPL-Variablen</span>
              <button onclick="JavaConsole.execInput(':reset');JavaConsole.renderInspectPanel();" class="text-[10px] text-ide-muted hover:text-white">↺ Reset</button>
            </div>
            <div class="flex flex-wrap gap-2">${varEntries.map(([k, v]) => `<span class="px-2 py-0.5 rounded bg-ide-bg border border-ide-border text-[11px]"><code>${esc(v.type)} ${esc(k)}</code> = <span class="text-ide-yellow">${esc(v.expr)}</span></span>`).join('')}</div>
          </div>` : ''}
      </div>
    `;
  }

  global.JavaConsole = {
    mount,
    runMain,
    execInput,
    submitRepl,
    diagnoseError,
    renderInspectPanel,
    formatVisibleWhitespace,
    renderWhitespaceDiff,
    updatePreflightBadge,
    appendHtml(html, rawText = '') {
      mount();
      if (state.autoClear) state.logs = [];
      appendLog(html, rawText);
    },
    clear() { mount(); state.logs = []; renderLogs(); },
    toggleAutoClear(v) { state.autoClear = Boolean(v); },
    prefill(txt) {
      const inp = document.getElementById('jc-repl-input');
      if (inp) { inp.value = txt; inp.focus(); }
    },
    copyLastOutput() {
      if (!state.lastStdout) return;
      navigator.clipboard?.writeText(state.lastStdout);
      if (typeof showToast === 'function') showToast('Konsolen-Ausgabe kopiert', 'success');
    },
  };
})(window);
