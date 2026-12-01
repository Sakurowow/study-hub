/* =========================================================================
   CORE/EDITOR-BRIDGE.JS — CODEMIRROR 5 BRIDGE MIT FALLBACK AUF TEXTAREA
   Echte Zeilennummern, Java-Syntax-Highlighting, Klammer-Matching,
   aktive Zeile, Breakpoints & Debug-Zeilenmarkierung.
   ========================================================================= */

(function (global) {
  'use strict';

  let cm = null;
  let textarea = null;
  let suppressSync = false;
  let activeDbgLine = -1;

  function init() {
    if (cm || typeof CodeMirror === 'undefined') return false;
    textarea = document.getElementById('code-editor');
    if (!textarea) return false;

    const customGutter = document.getElementById('editor-line-numbers');
    if (customGutter) customGutter.classList.add('hidden');

    cm = CodeMirror.fromTextArea(textarea, {
      mode: 'text/x-java',
      lineNumbers: true,
      styleActiveLine: true,
      matchBrackets: true,
      autoCloseBrackets: true,
      indentUnit: 4,
      tabSize: 4,
      indentWithTabs: false,
      gutters: ['cm-breakpoints', 'CodeMirror-linenumbers'],
      extraKeys: {
        'Ctrl-Space': () => { if (typeof openAutocomplete === 'function') openAutocomplete(); },
        'Shift-Alt-F': () => { if (typeof formatEditorCode === 'function') formatEditorCode(); },
        'Ctrl-Enter': () => { if (typeof runMainInteractive === 'function') runMainInteractive(); },
      },
    });

    cm.on('change', () => {
      if (suppressSync) return;
      textarea.value = cm.getValue();
      if (typeof saveCurrentEditorCode === 'function') saveCurrentEditorCode();
      if (typeof updateEditorVisuals === 'function') updateEditorVisuals();
      if (typeof updateCursorStatus === 'function') updateCursorStatus();
    });

    cm.on('cursorActivity', () => {
      if (typeof updateCursorStatus === 'function') updateCursorStatus();
    });

    cm.on('gutterClick', (_inst, line) => {
      if (typeof toggleEditorBreakpoint === 'function') toggleEditorBreakpoint(line + 1);
    });

    return true;
  }

  function isActive() {
    return Boolean(cm);
  }

  function setValue(code) {
    const val = String(code ?? '');
    if (textarea) textarea.value = val;
    if (cm) {
      suppressSync = true;
      cm.setValue(val);
      suppressSync = false;
    }
  }

  function getValue() {
    if (cm) return cm.getValue();
    return textarea ? textarea.value : '';
  }

  function jumpToLine(lineNo) {
    if (!cm) return;
    const ln = Math.max(0, (lineNo || 1) - 1);
    cm.focus();
    cm.setCursor({ line: ln, ch: 0 });
    cm.scrollIntoView({ line: ln, ch: 0 }, 120);
  }

  function refreshGutter(bps, dbgLine, diagnostics) {
    if (!cm) return;
    cm.clearGutter('cm-breakpoints');

    if (activeDbgLine > 0) {
      cm.removeLineClass(activeDbgLine - 1, 'background', 'cm-active-dbg-line');
      activeDbgLine = -1;
    }
    if (dbgLine > 0 && dbgLine <= cm.lineCount()) {
      cm.addLineClass(dbgLine - 1, 'background', 'cm-active-dbg-line');
      activeDbgLine = dbgLine;
    }

    const diagMap = new Map();
    (diagnostics || []).forEach(d => {
      const prev = diagMap.get(d.line);
      if (!prev || d.severity === 'error') diagMap.set(d.line, d.severity);
    });

    const total = cm.lineCount();
    for (let i = 1; i <= total; i++) {
      const hasBp = bps && bps.has(i);
      const sev = diagMap.get(i);
      const isDbg = i === dbgLine;
      if (hasBp || isDbg || sev) {
        const marker = document.createElement('div');
        marker.className = 'cm-bp-marker';
        marker.title = hasBp ? `Breakpoint in Zeile ${i}` : (sev ? `Zeile ${i}: ${sev}` : `Debug-Zeile ${i}`);
        marker.style.backgroundColor = hasBp ? '#f87171' : (isDbg ? '#fb923c' : (sev === 'error' ? '#f87171' : '#fbbf24'));
        cm.setGutterMarker(i - 1, 'cm-breakpoints', marker);
      }
    }
  }

  function refresh() {
    if (cm) cm.refresh();
  }

  function getCursorPos() {
    if (!cm) return null;
    const c = cm.getCursor();
    return { line: c.line + 1, col: c.ch + 1 };
  }

  global.EditorBridge = {
    init,
    isActive,
    setValue,
    getValue,
    jumpToLine,
    refreshGutter,
    refresh,
    getCursorPos,
  };
})(window);
