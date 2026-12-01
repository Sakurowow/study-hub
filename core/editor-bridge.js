/* =========================================================================
   CORE/EDITOR-BRIDGE.JS — CODEMIRROR 5 BRIDGE MIT VS CODE FEATURES
   Echte Zeilennummern, Java-Syntax-Highlighting, Klammer-Matching,
   aktive Zeile, Breakpoints, Debug-Zeilenmarkierung, natives IntelliSense
   & VS-Code-Shortcuts (Zeilen verschieben/duplizieren, Kommentar, F2, Ctrl+.).
   ========================================================================= */

(function (global) {
  'use strict';

  let cm = null;
  let textarea = null;
  let cmAdapter = null;
  let suppressSync = false;
  let activeDbgLine = -1;

  // Quick-Fix / Refactor Popup State
  let qfEl = null;
  let qfActions = [];
  let qfIndex = 0;

  const JAVA_KEYWORDS = new Set([
    'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char',
    'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum',
    'extends', 'final', 'finally', 'float', 'for', 'goto', 'if', 'implements',
    'import', 'instanceof', 'int', 'interface', 'long', 'native', 'new',
    'package', 'private', 'protected', 'public', 'return', 'short', 'static',
    'strictfp', 'super', 'switch', 'synchronized', 'this', 'throw', 'throws',
    'transient', 'try', 'void', 'volatile', 'while', 'true', 'false', 'null',
  ]);

  function notify(msg, type) {
    if (typeof global.showToast === 'function') global.showToast(msg, type || 'info');
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getPopupPosition(popupW, popupH) {
    if (!cm) return { top: 32, left: 56 };
    const coords = cm.cursorCoords(true, 'local');
    const scroll = cm.getScrollInfo();
    const wrapper = cm.getWrapperElement();
    const gutters = wrapper.querySelector('.CodeMirror-gutters');
    const gutterW = gutters ? gutters.offsetWidth : 0;
    const containerW = wrapper.clientWidth || 500;
    const containerH = wrapper.clientHeight || 360;

    let top = coords.bottom - scroll.top + 4;
    if (top + popupH > containerH - 6) {
      const above = coords.top - scroll.top - popupH - 4;
      top = above >= 4 ? above : Math.max(4, containerH - popupH - 6);
    }
    let left = coords.left - scroll.left + gutterW;
    left = Math.max(gutterW + 4, Math.min(left, Math.max(gutterW + 4, containerW - popupW - 8)));
    return { top: Math.round(top), left: Math.round(left) };
  }

  function positionAutocompletePopup() {
    const popupEl = document.getElementById('autocomplete-popup');
    if (!popupEl || popupEl.classList.contains('hidden')) return;
    const popupW = popupEl.offsetWidth || 300;
    const popupH = Math.min(popupEl.offsetHeight || 220, 240);
    const pos = getPopupPosition(popupW, popupH);
    popupEl.style.top = `${pos.top}px`;
    popupEl.style.left = `${pos.left}px`;
  }

  function createCmAdapter() {
    const listeners = {};
    let pendingSelStart = null;

    return {
      addEventListener(type, fn) {
        if (!listeners[type]) listeners[type] = [];
        listeners[type].push(fn);
      },
      dispatchEvent(ev) {
        const type = ev && ev.type;
        (listeners[type] || []).forEach(fn => fn(ev));
        if (type === 'input' && typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
          positionAutocompletePopup();
        }
      },
      get value() {
        return cm ? cm.getValue() : '';
      },
      set value(newVal) {
        if (!cm) return;
        const oldVal = cm.getValue();
        if (oldVal === newVal) return;
        let start = 0;
        const minLen = Math.min(oldVal.length, newVal.length);
        while (start < minLen && oldVal[start] === newVal[start]) start++;
        let oldEnd = oldVal.length;
        let newEnd = newVal.length;
        while (oldEnd > start && newEnd > start && oldVal[oldEnd - 1] === newVal[newEnd - 1]) {
          oldEnd--;
          newEnd--;
        }
        cm.replaceRange(
          newVal.slice(start, newEnd),
          cm.posFromIndex(start),
          cm.posFromIndex(oldEnd),
          '+autocomplete'
        );
      },
      get selectionStart() {
        return cm ? cm.indexFromPos(cm.getCursor('from')) : 0;
      },
      set selectionStart(idx) {
        if (!cm) return;
        pendingSelStart = idx;
        cm.setCursor(cm.posFromIndex(idx));
      },
      get selectionEnd() {
        return cm ? cm.indexFromPos(cm.getCursor('to')) : 0;
      },
      set selectionEnd(idx) {
        if (!cm) return;
        if (pendingSelStart !== null && pendingSelStart !== idx) {
          cm.setSelection(cm.posFromIndex(pendingSelStart), cm.posFromIndex(idx));
        } else {
          cm.setCursor(cm.posFromIndex(idx));
        }
        pendingSelStart = null;
      },
      get scrollTop() {
        return cm ? cm.getScrollInfo().top : 0;
      },
      get scrollLeft() {
        return cm ? cm.getScrollInfo().left : 0;
      },
      get clientWidth() {
        return cm ? cm.getWrapperElement().clientWidth : 500;
      },
      focus() {
        if (cm) cm.focus();
      },
    };
  }

  function openAutocomplete() {
    if (!cm || typeof JavaAutocomplete === 'undefined') return;
    closeQuickFixMenu();
    JavaAutocomplete.handleKeyDown({
      ctrlKey: true,
      metaKey: false,
      code: 'Space',
      key: ' ',
      preventDefault() {},
    });
    if (JavaAutocomplete.isOpen()) positionAutocompletePopup();
  }

  function getSelectedLineRange() {
    const from = cm.getCursor('from');
    const to = cm.getCursor('to');
    const startLine = from.line;
    const endLine = (to.line > from.line && to.ch === 0) ? to.line - 1 : to.line;
    return { from, to, startLine, endLine, hasSel: cm.somethingSelected() };
  }

  /* ==================== VS CODE EDITING SHORTCUTS ==================== */

  function moveLines(dir) {
    if (!cm) return;
    const { from, to, startLine, endLine, hasSel } = getSelectedLineRange();
    if (dir < 0 && startLine === 0) return;
    if (dir > 0 && endLine >= cm.lineCount() - 1) return;

    cm.operation(() => {
      const block = [];
      for (let i = startLine; i <= endLine; i++) block.push(cm.getLine(i));

      if (dir < 0) {
        const swapLine = cm.getLine(startLine - 1);
        const replaceFrom = { line: startLine - 1, ch: 0 };
        const replaceTo = { line: endLine, ch: cm.getLine(endLine).length };
        cm.replaceRange([...block, swapLine].join('\n'), replaceFrom, replaceTo, '+moveLines');
      } else {
        const swapLine = cm.getLine(endLine + 1);
        const replaceFrom = { line: startLine, ch: 0 };
        const replaceTo = { line: endLine + 1, ch: cm.getLine(endLine + 1).length };
        cm.replaceRange([swapLine, ...block].join('\n'), replaceFrom, replaceTo, '+moveLines');
      }

      if (hasSel) {
        cm.setSelection(
          { line: from.line + dir, ch: from.ch },
          { line: to.line + dir, ch: to.ch }
        );
      } else {
        cm.setCursor({ line: from.line + dir, ch: from.ch });
      }
    });
  }

  function duplicateLines() {
    if (!cm) return;
    const { from, to, startLine, endLine, hasSel } = getSelectedLineRange();
    const count = endLine - startLine + 1;

    cm.operation(() => {
      const block = [];
      for (let i = startLine; i <= endLine; i++) block.push(cm.getLine(i));
      const endPos = { line: endLine, ch: cm.getLine(endLine).length };
      cm.replaceRange('\n' + block.join('\n'), endPos, endPos, '+duplicateLines');

      if (hasSel) {
        cm.setSelection(
          { line: from.line + count, ch: from.ch },
          { line: to.line + count, ch: to.ch }
        );
      } else {
        cm.setCursor({ line: from.line + count, ch: from.ch });
      }
    });
  }

  function toggleLineComment() {
    if (!cm) return;
    const { startLine, endLine } = getSelectedLineRange();

    cm.operation(() => {
      let allCommented = true;
      let hasNonEmpty = false;
      let minIndent = Infinity;

      for (let i = startLine; i <= endLine; i++) {
        const text = cm.getLine(i);
        if (text.trim().length > 0) {
          hasNonEmpty = true;
          if (!/^\s*\/\//.test(text)) allCommented = false;
          const indent = text.match(/^(\s*)/)[1].length;
          if (indent < minIndent) minIndent = indent;
        }
      }

      if (!hasNonEmpty) {
        allCommented = /^\s*\/\//.test(cm.getLine(startLine));
        minIndent = cm.getLine(startLine).match(/^(\s*)/)[1].length;
      }

      for (let i = startLine; i <= endLine; i++) {
        const text = cm.getLine(i);
        if (hasNonEmpty && text.trim().length === 0) continue;

        if (allCommented) {
          const updated = text.replace(/^(\s*)\/\/ ?/, '$1');
          cm.replaceRange(updated, { line: i, ch: 0 }, { line: i, ch: text.length }, '+comment');
        } else {
          const col = Math.min(minIndent, text.length);
          cm.replaceRange('// ', { line: i, ch: col }, { line: i, ch: col }, '+comment');
        }
      }
    });
  }

  /* ==================== F2: RENAME SYMBOL ==================== */

  function getIdentifierAtCursor() {
    const cur = cm.getCursor();
    const line = cm.getLine(cur.line) || '';
    const isId = (ch) => /[A-Za-z0-9_$]/.test(ch);
    let start = cur.ch;
    let end = cur.ch;

    if (start > 0 && !isId(line[start] || '') && isId(line[start - 1])) {
      start--;
      end = start + 1;
    }
    while (start > 0 && isId(line[start - 1])) start--;
    while (end < line.length && isId(line[end])) end++;

    const word = line.slice(start, end);
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(word) || JAVA_KEYWORDS.has(word)) return null;
    return word;
  }

  function replaceIdentifierInJava(code, oldName, newName) {
    let out = '';
    let i = 0;
    let count = 0;
    const len = code.length;
    const isId = (ch) => /[A-Za-z0-9_$]/.test(ch);

    while (i < len) {
      const ch = code[i];
      if (ch === '/' && code[i + 1] === '/') {
        const start = i;
        while (i < len && code[i] !== '\n') i++;
        out += code.slice(start, i);
        continue;
      }
      if (ch === '/' && code[i + 1] === '*') {
        const start = i;
        i += 2;
        while (i < len && !(code[i] === '*' && code[i + 1] === '/')) i++;
        i = Math.min(len, i + 2);
        out += code.slice(start, i);
        continue;
      }
      if (ch === '"' || ch === "'") {
        const start = i;
        const q = ch;
        i++;
        while (i < len && code[i] !== q) {
          if (code[i] === '\\') i++;
          i++;
        }
        i = Math.min(len, i + 1);
        out += code.slice(start, i);
        continue;
      }
      if (isId(ch)) {
        const start = i;
        while (i < len && isId(code[i])) i++;
        const tok = code.slice(start, i);
        if (tok === oldName) {
          out += newName;
          count++;
        } else {
          out += tok;
        }
        continue;
      }
      out += ch;
      i++;
    }
    return { code: out, count };
  }

  function renameSymbol() {
    if (!cm) return;
    const symbol = getIdentifierAtCursor();
    if (!symbol) {
      notify('Cursor auf einen gültigen Bezeichner setzen (F2)', 'warning');
      return;
    }

    const input = global.prompt(`Symbol "${symbol}" umbenennen in:`, symbol);
    if (input === null) return;
    const nextName = input.trim();
    if (!nextName || nextName === symbol) return;
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(nextName) || JAVA_KEYWORDS.has(nextName)) {
      notify(`Ungültiger Java-Bezeichner: "${nextName}"`, 'error');
      return;
    }

    const cur = cm.getCursor();
    const scroll = cm.getScrollInfo();
    const { code, count } = replaceIdentifierInJava(cm.getValue(), symbol, nextName);
    if (count === 0) return;

    cm.operation(() => {
      const lastLine = cm.lineCount() - 1;
      cm.replaceRange(code, { line: 0, ch: 0 }, { line: lastLine, ch: cm.getLine(lastLine).length }, '+rename');
      cm.setCursor(cur);
      cm.scrollTo(scroll.left, scroll.top);
    });
    cm.focus();
    notify(`"${symbol}" → "${nextName}" (${count}× umbenannt)`, 'success');
  }

  /* ==================== CTRL+. QUICK-FIX / REFACTOR ==================== */

  function isQuickFixOpen() {
    return Boolean(qfEl && !qfEl.classList.contains('hidden'));
  }

  function closeQuickFixMenu() {
    if (qfEl) qfEl.classList.add('hidden');
    qfActions = [];
    qfIndex = 0;
  }

  function ensureQuickFixMenu() {
    if (qfEl) return qfEl;
    const parent = document.getElementById('autocomplete-popup')?.parentElement || cm.getWrapperElement().parentElement;
    if (!parent) return null;

    qfEl = document.createElement('div');
    qfEl.id = 'quickfix-popup';
    qfEl.className = 'hidden absolute z-40 w-72 sm:w-80 rounded-xl bg-ide-elevated border border-ide-yellow/50 shadow-2xl text-xs font-mono overflow-hidden';
    parent.appendChild(qfEl);
    return qfEl;
  }

  function detectStringVars(code) {
    const vars = new Set();
    const re = /\bString\s+([A-Za-z_$][A-Za-z0-9_$]*)\b/g;
    let m;
    while ((m = re.exec(code)) !== null) vars.add(m[1]);
    return vars;
  }

  function findStringEqualityFix(lineText, stringVars) {
    const patterns = [
      // var == "lit" or var != "lit"
      {
        re: /([A-Za-z_$][A-Za-z0-9_$.()]*)\s*(==|!=)\s*("(?:\\.|[^"\\])*")/,
        build: (m) => (m[2] === '!=' ? `!${m[1]}.equals(${m[3]})` : `${m[1]}.equals(${m[3]})`),
      },
      // "lit" == var or "lit" != var
      {
        re: /("(?:\\.|[^"\\])*")\s*(==|!=)\s*([A-Za-z_$][A-Za-z0-9_$.()]*)/,
        build: (m) => (m[2] === '!=' ? `!${m[1]}.equals(${m[3]})` : `${m[1]}.equals(${m[3]})`),
      },
    ];

    for (const p of patterns) {
      const m = lineText.match(p.re);
      if (m) return { match: m[0], replacement: p.build(m) };
    }

    // var1 == var2 where at least one is a declared String
    const varCmp = lineText.match(/\b([A-Za-z_$][A-Za-z0-9_$]*)\s*(==|!=)\s*([A-Za-z_$][A-Za-z0-9_$]*)\b/);
    if (varCmp && (stringVars.has(varCmp[1]) || stringVars.has(varCmp[3])) && varCmp[1] !== 'null' && varCmp[3] !== 'null') {
      const replacement = varCmp[2] === '!='
        ? `!${varCmp[1]}.equals(${varCmp[3]})`
        : `${varCmp[1]}.equals(${varCmp[3]})`;
      return { match: varCmp[0], replacement };
    }
    return null;
  }

  function needsSemicolon(lineText) {
    const codeOnly = lineText.replace(/\/\/.*$/, '').trim();
    if (!codeOnly) return false;
    if (/[;{},:(\\]$/.test(codeOnly)) return false;
    if (/^(@|\/\*|\*|\*\/)/.test(codeOnly)) return false;
    if (/^(if|else|for|while|switch|try|catch|finally|class|interface|enum|public|private|protected)\b/.test(codeOnly) && !/\b(return|throw|break|continue)\b/.test(codeOnly) && !codeOnly.includes('=')) {
      return false;
    }
    return true;
  }

  function buildQuickFixActions() {
    const actions = [];
    const cur = cm.getCursor();
    const lineNo = cur.line;
    const lineText = cm.getLine(lineNo) || '';
    const stringVars = detectStringVars(cm.getValue());

    // 1. String == / != -> .equals()
    const eqFix = findStringEqualityFix(lineText, stringVars);
    if (eqFix) {
      actions.push({
        icon: '💡',
        label: `String-Vergleich zu ${eqFix.replacement}`,
        run() {
          const updated = lineText.replace(eqFix.match, eqFix.replacement);
          cm.replaceRange(updated, { line: lineNo, ch: 0 }, { line: lineNo, ch: lineText.length }, '+quickfix');
          notify('String-Vergleich auf .equals() umgestellt', 'success');
        },
      });
    }

    // 2. Fehlende ; in aktueller Zeile ergänzen
    if (needsSemicolon(lineText)) {
      actions.push({
        icon: '🔧',
        label: 'Fehlendes Semikolon (;) ergänzen',
        run() {
          const commentIdx = lineText.indexOf('//');
          let updated;
          if (commentIdx !== -1) {
            const before = lineText.slice(0, commentIdx).replace(/\s+$/, '');
            const space = lineText.slice(before.length, commentIdx);
            updated = before + ';' + space + lineText.slice(commentIdx);
          } else {
            updated = lineText.replace(/\s+$/, '') + ';';
          }
          cm.replaceRange(updated, { line: lineNo, ch: 0 }, { line: lineNo, ch: lineText.length }, '+quickfix');
          notify('Semikolon ergänzt', 'success');
        },
      });
    }

    // 3. Auswahl / Zeile in try/catch einwickeln
    const { startLine, endLine, hasSel } = getSelectedLineRange();
    if (hasSel || lineText.trim().length > 0) {
      actions.push({
        icon: '🛡️',
        label: hasSel ? 'Auswahl in try/catch einwickeln' : 'Aktuelle Zeile in try/catch einwickeln',
        run() {
          const lines = [];
          for (let i = startLine; i <= endLine; i++) lines.push(cm.getLine(i));
          const baseIndent = (lines.find(l => l.trim().length > 0) || '').match(/^(\s*)/)[1];
          const inner = lines.map(l => (l.trim().length > 0 ? '    ' + l : l)).join('\n');
          const wrapped = `${baseIndent}try {\n${inner}\n${baseIndent}} catch (Exception e) {\n${baseIndent}    System.err.println(e.getMessage());\n${baseIndent}}`;
          cm.replaceRange(
            wrapped,
            { line: startLine, ch: 0 },
            { line: endLine, ch: cm.getLine(endLine).length },
            '+quickfix'
          );
          notify('In try/catch eingewickelt', 'success');
        },
      });
    }

    // 4. Symbol umbenennen (F2)
    const sym = getIdentifierAtCursor();
    if (sym) {
      actions.push({
        icon: '✏️',
        label: `Symbol "${sym}" umbenennen (F2)`,
        run: () => renameSymbol(),
      });
    }

    // 5. Code formatieren
    if (typeof global.formatEditorCode === 'function') {
      actions.push({
        icon: '✨',
        label: 'Code formatieren (Shift+Alt+F)',
        run: () => global.formatEditorCode(),
      });
    }

    return actions;
  }

  function renderQuickFixMenu() {
    if (!qfEl) return;
    qfEl.innerHTML = `
      <div class="px-2.5 py-1 border-b border-ide-border bg-ide-surface/90 text-[10px] text-ide-yellow flex justify-between">
        <span>💡 Quick-Fix &amp; Refactor</span><span>↑↓ · Enter</span>
      </div>
      <div class="divide-y divide-ide-border/40">
        ${qfActions.map((a, idx) => `
          <div data-qf-idx="${idx}" class="px-2.5 py-1.5 cursor-pointer flex items-center gap-2 hover:bg-ide-hover ${idx === qfIndex ? 'ac-item-active text-white' : 'text-ide-text'}">
            <span>${a.icon}</span>
            <span class="truncate">${escHtml(a.label)}</span>
          </div>
        `).join('')}
      </div>
    `;
    qfEl.querySelectorAll('[data-qf-idx]').forEach(el => {
      el.addEventListener('mousedown', (e) => {
        e.preventDefault();
        executeQuickFix(Number(el.getAttribute('data-qf-idx')));
      });
    });
  }

  function executeQuickFix(idx) {
    const action = qfActions[idx];
    closeQuickFixMenu();
    if (action && typeof action.run === 'function') action.run();
    if (cm) cm.focus();
  }

  function openQuickFix() {
    if (!cm) return;
    if (typeof JavaAutocomplete !== 'undefined') JavaAutocomplete.close();
    const el = ensureQuickFixMenu();
    if (!el) return;

    qfActions = buildQuickFixActions();
    if (qfActions.length === 0) {
      notify('Keine Quick-Fix-Aktionen verfügbar', 'info');
      return;
    }
    qfIndex = 0;
    renderQuickFixMenu();
    el.classList.remove('hidden');
    const pos = getPopupPosition(el.offsetWidth || 300, Math.min(el.offsetHeight || 180, 240));
    el.style.top = `${pos.top}px`;
    el.style.left = `${pos.left}px`;
  }

  /* ==================== CODEMIRROR INIT ==================== */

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
        'Ctrl-Space': () => openAutocomplete(),
        'Down': () => {
          if (isQuickFixOpen()) {
            qfIndex = (qfIndex + 1) % qfActions.length;
            renderQuickFixMenu();
            return;
          }
          if (typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
            JavaAutocomplete.handleKeyDown({ key: 'ArrowDown', preventDefault() {} });
            return;
          }
          return CodeMirror.Pass;
        },
        'Up': () => {
          if (isQuickFixOpen()) {
            qfIndex = (qfIndex - 1 + qfActions.length) % qfActions.length;
            renderQuickFixMenu();
            return;
          }
          if (typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
            JavaAutocomplete.handleKeyDown({ key: 'ArrowUp', preventDefault() {} });
            return;
          }
          return CodeMirror.Pass;
        },
        'Tab': () => {
          if (isQuickFixOpen()) {
            executeQuickFix(qfIndex);
            return;
          }
          if (typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
            JavaAutocomplete.handleKeyDown({ key: 'Tab', preventDefault() {} });
            return;
          }
          return CodeMirror.Pass;
        },
        'Enter': () => {
          if (isQuickFixOpen()) {
            executeQuickFix(qfIndex);
            return;
          }
          if (typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
            JavaAutocomplete.handleKeyDown({ key: 'Enter', preventDefault() {} });
            return;
          }
          return CodeMirror.Pass;
        },
        'Esc': () => {
          if (isQuickFixOpen()) {
            closeQuickFixMenu();
            return;
          }
          if (typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
            JavaAutocomplete.close();
            return;
          }
          return CodeMirror.Pass;
        },
        'Alt-Up': () => moveLines(-1),
        'Alt-Down': () => moveLines(1),
        'Shift-Alt-Down': () => duplicateLines(),
        'Shift-Alt-Up': () => duplicateLines(),
        'Ctrl-/': () => toggleLineComment(),
        'Cmd-/': () => toggleLineComment(),
        'F2': () => renameSymbol(),
        'Ctrl-.': () => openQuickFix(),
        'Cmd-.': () => openQuickFix(),
        'Shift-Alt-F': () => { if (typeof formatEditorCode === 'function') formatEditorCode(); },
        'Ctrl-Enter': () => { if (typeof runMainInteractive === 'function') runMainInteractive(); },
      },
    });

    // Wire JavaAutocomplete natively to CodeMirror via virtual adapter
    const popupEl = document.getElementById('autocomplete-popup');
    const listEl = document.getElementById('autocomplete-list');
    if (typeof JavaAutocomplete !== 'undefined' && popupEl && listEl) {
      cmAdapter = createCmAdapter();
      JavaAutocomplete.init(cmAdapter, popupEl, listEl);
    }

    cm.on('inputRead', (_inst, changeObj) => {
      if (!cmAdapter || !changeObj || changeObj.origin !== '+input') return;
      const inserted = (changeObj.text || []).join('');
      if (/[a-zA-Z0-9_.]/.test(inserted)) {
        closeQuickFixMenu();
        cmAdapter.dispatchEvent({ type: 'input' });
      } else if (typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
        JavaAutocomplete.close();
      }
    });

    cm.on('change', (_inst, changeObj) => {
      if (suppressSync) return;
      textarea.value = cm.getValue();
      if (typeof saveCurrentEditorCode === 'function') saveCurrentEditorCode();
      if (typeof updateEditorVisuals === 'function') updateEditorVisuals();
      if (typeof updateCursorStatus === 'function') updateCursorStatus();
      if (cmAdapter && changeObj && changeObj.origin === '+delete' && typeof JavaAutocomplete !== 'undefined' && JavaAutocomplete.isOpen()) {
        cmAdapter.dispatchEvent({ type: 'input' });
      }
    });

    cm.on('cursorActivity', () => {
      if (typeof updateCursorStatus === 'function') updateCursorStatus();
    });

    cm.on('mousedown', () => {
      if (typeof JavaAutocomplete !== 'undefined') JavaAutocomplete.close();
      closeQuickFixMenu();
    });

    cm.on('blur', () => {
      setTimeout(() => {
        if (typeof JavaAutocomplete !== 'undefined') JavaAutocomplete.close();
        closeQuickFixMenu();
      }, 150);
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
    openAutocomplete,
    openQuickFix,
    renameSymbol,
  };
})(window);
