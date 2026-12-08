/* ==========================================================================
   STUDY HUB – SUBJECT WORKSPACES (Subject-specific interactive UIs)
   Zero-dependency IIFE exposing window.SubjectWorkspaces
   ========================================================================== */
(function () {
  'use strict';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function syncLegacyInput(textVal) {
    const legacy = document.getElementById('quiz-text-input');
    if (legacy && legacy.value !== (textVal ?? '')) {
      legacy.value = textVal ?? '';
    }
  }

  function insertAtCursor(el, snippet) {
    if (!el) return;
    const start = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
    const end = typeof el.selectionEnd === 'number' ? el.selectionEnd : el.value.length;
    const before = el.value.slice(0, start);
    const after = el.value.slice(end);
    el.value = before + snippet + after;
    const pos = start + snippet.length;
    if (typeof el.setSelectionRange === 'function') {
      el.focus();
      el.setSelectionRange(pos, pos);
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function getShuffled(task, key) {
    if (typeof AssessmentEngine !== 'undefined' && typeof AssessmentEngine.getShuffledOptions === 'function') {
      return AssessmentEngine.getShuffledOptions(task, key);
    }
    const opts = Array.isArray(task?.options) ? task.options : [];
    return {
      items: opts.map((text, idx) => ({
        text,
        origIdx: idx,
        displayIdx: idx,
        letter: String.fromCharCode(65 + idx),
      })),
      correctOrigIndices: Array.isArray(task?.correctIndices) ? task.correctIndices : [],
    };
  }

  function safeEvalMathExpr(raw) {
    const cleaned = String(raw || '').replace(/,/g, '.').replace(/\s+/g, '');
    if (!cleaned) return { ok: false, error: 'Ausdruck eingeben' };
    if (!/^[0-9+\-*/().]+$/.test(cleaned)) {
      return { ok: false, error: 'Nur + - * / ( ) . , erlaubt' };
    }
    try {
      const fn = new Function(`"use strict"; return (${cleaned});`);
      const val = fn();
      if (typeof val !== 'number' || !Number.isFinite(val)) {
        return { ok: false, error: 'Ungültiges Ergebnis' };
      }
      const rounded = Math.round(val * 10000) / 10000;
      return { ok: true, value: String(rounded).replace('.', ',') };
    } catch (_) {
      return { ok: false, error: 'Syntaxfehler' };
    }
  }

  function renderMcCards(task, key, ans, onChange, theme = 'default') {
    const shuf = getShuffled(task, key);
    const selectedOrig = ans?.selectedIdx;
    const isGdi = theme === 'gdi';
    const allShort = shuf.items.every(it => String(it.text || '').length <= 28);
    const gridCls = isGdi && allShort ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2';

    const itemsHtml = shuf.items.map(it => {
      const checked = selectedOrig === it.origIdx;
      const borderCls = checked
        ? (isGdi ? 'border-cyan-400/70 bg-cyan-500/10' : 'border-ide-blue bg-ide-blue/10')
        : 'border-ide-border bg-ide-surface hover:border-ide-blue/45';
      const circleCls = checked
        ? (isGdi ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300' : 'border-ide-blue bg-ide-blue/20 text-ide-blue')
        : 'border-ide-muted/50 text-ide-muted';

      return `
        <button type="button" data-ws-mc="${it.origIdx}"
          class="w-full text-left px-3.5 py-2.5 rounded-xl border ${borderCls} transition flex items-center gap-3 cursor-pointer">
          <span class="w-5 h-5 rounded-full border-2 ${circleCls} flex items-center justify-center text-[11px] font-bold shrink-0">
            ${checked ? '●' : (isGdi ? '' : it.letter)}
          </span>
          <span class="text-sm text-ide-text leading-snug">
            ${isGdi ? `<span class="text-xs font-mono text-ide-muted mr-1.5">${it.letter})</span>` : ''}${esc(it.text)}
          </span>
        </button>`;
    }).join('');

    return {
      html: `<div class="${gridCls}">${itemsHtml}</div>`,
      bind(root) {
        root.querySelectorAll('[data-ws-mc]').forEach(btn => {
          btn.addEventListener('click', () => {
            const origIdx = Number(btn.getAttribute('data-ws-mc'));
            onChange({ selectedIdx: origIdx });
          });
        });
      },
    };
  }

  /* -----------------------------------------------------------------------
     1. GdI – EvaExam-Stil UI
     ----------------------------------------------------------------------- */
  function renderGdi(task, key, ans, onChange) {
    const qType = task.qType || 'text';
    const banner = `
      <div class="rounded-t-xl px-3.5 py-2 bg-gradient-to-r from-teal-900/80 via-cyan-900/70 to-slate-900/80 border border-cyan-500/30 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span class="text-xs font-bold tracking-wide text-cyan-100">1. Aufgaben · EvaExam-Ansicht</span>
        </div>
        <span class="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/30 text-[10px] font-mono text-cyan-200 uppercase">${esc(qType)}</span>
      </div>`;

    if (qType === 'mc') {
      const mc = renderMcCards(task, key, ans, onChange, 'gdi');
      return {
        html: `<div class="rounded-xl border border-cyan-500/25 bg-ide-panel/60 overflow-hidden">${banner}<div class="p-3.5">${mc.html}</div></div>`,
        bind: mc.bind,
      };
    }

    if (qType === 'kprim') {
      const stmts = Array.isArray(task.statements) ? task.statements : [];
      const cur = (ans && ans.kprim) ? ans.kprim : {};
      const rowsHtml = stmts.map((st, idx) => {
        const val = cur[idx] || '';
        return `
          <tr class="border-b border-ide-border/60 last:border-b-0">
            <td class="py-2.5 pr-3 text-sm text-ide-text">${esc(st.text)}</td>
            <td class="py-2.5 px-2 text-center">
              <button type="button" data-kprim-idx="${idx}" data-kprim-val="+"
                class="w-9 h-7 rounded-lg border text-xs font-mono font-bold transition ${val === '+' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-ide-surface border-ide-border text-ide-muted hover:border-cyan-400/50'}">[+]</button>
            </td>
            <td class="py-2.5 pl-2 text-center">
              <button type="button" data-kprim-idx="${idx}" data-kprim-val="-"
                class="w-9 h-7 rounded-lg border text-xs font-mono font-bold transition ${val === '-' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-ide-surface border-ide-border text-ide-muted hover:border-cyan-400/50'}">[-]</button>
            </td>
          </tr>`;
      }).join('');

      return {
        html: `
          <div class="rounded-xl border border-cyan-500/25 bg-ide-panel/60 overflow-hidden">
            ${banner}
            <div class="p-3.5 overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-ide-border text-[11px] uppercase tracking-wider text-ide-muted">
                    <th class="pb-2 font-semibold">Aussage</th>
                    <th class="pb-2 px-2 text-center w-14">Trifft zu</th>
                    <th class="pb-2 pl-2 text-center w-14">Trifft nicht zu</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          </div>`,
        bind(root) {
          const kprimState = Object.assign({}, ans?.kprim || {});
          root.querySelectorAll('[data-kprim-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
              const idx = btn.getAttribute('data-kprim-idx');
              const val = btn.getAttribute('data-kprim-val');
              kprimState[idx] = val;
              root.querySelectorAll(`[data-kprim-idx="${idx}"]`).forEach(b => {
                const active = b.getAttribute('data-kprim-val') === val;
                b.className = `w-9 h-7 rounded-lg border text-xs font-mono font-bold transition ${active ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-ide-surface border-ide-border text-ide-muted hover:border-cyan-400/50'}`;
              });
              const next = Object.assign({}, kprimState);
              const summary = Object.entries(next).map(([k, v]) => `${Number(k) + 1}:${v}`).join(' ');
              syncLegacyInput(summary);
              onChange({ kprim: next, text: summary });
            });
          });
        },
      };
    }

    if (qType === 'matrix') {
      const rows = Array.isArray(task.rows) ? task.rows : [];
      const cols = Array.isArray(task.cols) ? task.cols : [];
      const cur = (ans && ans.matrix) ? ans.matrix : {};

      const headCols = cols.map(c => `<th class="pb-2 px-2 text-center font-mono text-xs text-cyan-200">${esc(c)}</th>`).join('');
      const bodyRows = rows.map((r, rIdx) => {
        const chosen = cur[rIdx];
        const cells = cols.map((_, cIdx) => {
          const active = chosen === cIdx;
          return `
            <td class="py-2 px-2 text-center">
              <button type="button" data-matrix-row="${rIdx}" data-matrix-col="${cIdx}"
                class="w-6 h-6 rounded-full border-2 inline-flex items-center justify-center text-[10px] transition ${active ? 'border-cyan-400 bg-cyan-400/25 text-cyan-200' : 'border-ide-muted/50 hover:border-cyan-400/60'}">
                ${active ? '●' : ''}
              </button>
            </td>`;
        }).join('');
        return `<tr class="border-b border-ide-border/60 last:border-b-0"><td class="py-2 pr-3 text-sm font-mono text-ide-text">${esc(r)}</td>${cells}</tr>`;
      }).join('');

      return {
        html: `
          <div class="rounded-xl border border-cyan-500/25 bg-ide-panel/60 overflow-hidden">
            ${banner}
            <div class="p-3.5 overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-ide-border text-[11px] text-ide-muted">
                    <th class="pb-2 pr-3 font-semibold">Ausdruck / Element</th>
                    ${headCols}
                  </tr>
                </thead>
                <tbody>${bodyRows}</tbody>
              </table>
            </div>
          </div>`,
        bind(root) {
          const matrixState = Object.assign({}, ans?.matrix || {});
          root.querySelectorAll('[data-matrix-row]').forEach(btn => {
            btn.addEventListener('click', () => {
              const rIdx = Number(btn.getAttribute('data-matrix-row'));
              const cIdx = Number(btn.getAttribute('data-matrix-col'));
              matrixState[rIdx] = cIdx;
              root.querySelectorAll(`[data-matrix-row="${rIdx}"]`).forEach(b => {
                const active = Number(b.getAttribute('data-matrix-col')) === cIdx;
                b.className = `w-6 h-6 rounded-full border mx-auto flex items-center justify-center transition ${active ? 'bg-cyan-500/25 border-cyan-400' : 'bg-ide-surface border-ide-border hover:border-cyan-400/50'}`;
                b.innerHTML = active ? '<span class="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>' : '';
              });
              const next = Object.assign({}, matrixState);
              const summary = Object.entries(next).map(([r, c]) => `${rows[r] || r}=${cols[c] || c}`).join('; ');
              syncLegacyInput(summary);
              onChange({ matrix: next, text: summary });
            });
          });
        },
      };
    }

    if (qType === 'blanks') {
      const blanks = Array.isArray(task.blanks) ? task.blanks : [];
      const cur = (ans && ans.blanks) ? ans.blanks : {};
      const itemsHtml = blanks.map((b, idx) => `
        <div class="flex items-center gap-2.5">
          <label class="text-xs font-mono text-cyan-200 min-w-[70px]">${esc(b.label || `Lücke ${idx + 1}`)}</label>
          <input type="text" data-blank-idx="${idx}" value="${esc(cur[idx] || '')}"
            placeholder="Eingabe..."
            class="flex-1 px-3 py-1.5 rounded-lg bg-ide-surface border border-cyan-500/35 focus:border-cyan-400 outline-none text-sm font-mono text-ide-text" />
        </div>`).join('');

      return {
        html: `
          <div class="rounded-xl border border-cyan-500/25 bg-ide-panel/60 overflow-hidden">
            ${banner}
            <div class="p-3.5 space-y-2.5">${itemsHtml}</div>
          </div>`,
        bind(root) {
          root.querySelectorAll('[data-blank-idx]').forEach(inp => {
            inp.addEventListener('input', () => {
              const next = Object.assign({}, ans?.blanks || {});
              root.querySelectorAll('[data-blank-idx]').forEach(el => {
                next[el.getAttribute('data-blank-idx')] = el.value;
              });
              const summary = blanks.map((b, i) => `${b.label || i + 1}:${next[i] || ''}`).join(' | ');
              syncLegacyInput(summary);
              onChange({ blanks: next, text: summary });
            });
          });
        },
      };
    }

    // Default GdI text
    const isShort = String(task.sampleAnswer || '').length <= 50;
    const chips = ['_2', '_16', '0x', 'KiB', 'kB', 'ε'];
    const chipsHtml = chips.map(c => `
      <button type="button" data-gdi-chip="${esc(c)}"
        class="px-2 py-0.5 rounded-md bg-ide-surface hover:bg-cyan-500/15 border border-ide-border hover:border-cyan-400/50 text-[11px] font-mono text-cyan-200 transition">${esc(c)}</button>`).join('');

    const inputHtml = isShort
      ? `<input id="ws-gdi-text" type="text" value="${esc(ans?.text || '')}" placeholder="Kurze Antwort im EvaExam-Feld..."
           class="w-full px-3.5 py-2 rounded-lg bg-ide-surface border border-cyan-500/35 focus:border-cyan-400 outline-none text-sm font-mono text-ide-text" />`
      : `<textarea id="ws-gdi-text" rows="4" placeholder="Ausführliche Antwort..."
           class="w-full px-3.5 py-2.5 rounded-lg bg-ide-surface border border-cyan-500/35 focus:border-cyan-400 outline-none text-sm font-mono text-ide-text resize-y">${esc(ans?.text || '')}</textarea>`;

    return {
      html: `
        <div class="rounded-xl border border-cyan-500/25 bg-ide-panel/60 overflow-hidden">
          ${banner}
          <div class="p-3.5 space-y-2.5">
            <div class="flex flex-wrap items-center gap-1.5">${chipsHtml}</div>
            ${inputHtml}
          </div>
        </div>`,
      bind(root) {
        const field = root.querySelector('#ws-gdi-text');
        if (field) {
          field.addEventListener('input', () => {
            syncLegacyInput(field.value);
            onChange({ text: field.value });
          });
        }
        root.querySelectorAll('[data-gdi-chip]').forEach(btn => {
          btn.addEventListener('click', () => {
            insertAtCursor(field, btn.getAttribute('data-gdi-chip'));
          });
        });
      },
    };
  }

  /* -----------------------------------------------------------------------
     2. Mathe – Symbol-Leiste + Endergebnis + Rechenweg
     ----------------------------------------------------------------------- */
  function renderMathe(task, key, ans, onChange) {
    if (task.qType === 'mc') {
      return renderMcCards(task, key, ans, onChange, 'default');
    }

    const symbols = ['√', 'π', '∞', '≠', '≤', '≥', '∈', '∉', '⊆', '∪', '∩', '∅', '∧', '∨', '¬', '→', '∀', '∃', '∑', '∫', '²', '³', '^{-1}', '·', 'mod', 'ℝ', 'ℕ', 'ℤ', 'ℚ'];
    const barHtml = symbols.map(s => `
      <button type="button" data-mathe-sym="${esc(s)}"
        class="px-2 py-1 rounded-md bg-ide-surface hover:bg-ide-blue/15 border border-ide-border hover:border-ide-blue/50 text-xs font-mono text-ide-text transition">${esc(s)}</button>`).join('');

    const resultVal = ans?.result !== undefined ? ans.result : (ans?.text || '');
    const stepsVal = ans?.steps || '';

    return {
      html: `
        <div class="space-y-3">
          <div class="p-2.5 rounded-xl bg-ide-panel border border-ide-border">
            <div class="text-[10px] uppercase tracking-wider text-ide-muted mb-1.5">Mathe-Symbol-Leiste</div>
            <div class="flex flex-wrap gap-1">${barHtml}</div>
          </div>
          <div>
            <label for="ws-mathe-result" class="block text-xs font-semibold text-ide-blue mb-1">Endergebnis</label>
            <input id="ws-mathe-result" type="text" value="${esc(resultVal)}" placeholder="z.B. 281/90 oder {b, c}"
              class="w-full px-3.5 py-2 rounded-xl bg-ide-surface border border-ide-border focus:border-ide-blue outline-none text-sm font-mono text-ide-text" />
          </div>
          <div>
            <label for="ws-mathe-steps" class="block text-xs font-semibold text-ide-muted mb-1">Rechenweg / Beweisskizze (optional)</label>
            <textarea id="ws-mathe-steps" rows="3" placeholder="Zwischenschritte oder Beweisidee..."
              class="w-full px-3.5 py-2 rounded-xl bg-ide-surface border border-ide-border focus:border-ide-blue outline-none text-sm font-mono text-ide-text resize-y">${esc(stepsVal)}</textarea>
          </div>
        </div>`,
      bind(root) {
        const resEl = root.querySelector('#ws-mathe-result');
        const stepsEl = root.querySelector('#ws-mathe-steps');
        let lastFocused = resEl;
        [resEl, stepsEl].forEach(el => {
          if (!el) return;
          el.addEventListener('focus', () => { lastFocused = el; });
          el.addEventListener('input', () => {
            const r = resEl ? resEl.value : '';
            const st = stepsEl ? stepsEl.value : '';
            const combined = st.trim() ? `${r}\n${st}` : r;
            syncLegacyInput(combined);
            onChange({ result: r, steps: st, text: combined });
          });
        });
        root.querySelectorAll('[data-mathe-sym]').forEach(btn => {
          btn.addEventListener('click', () => {
            insertAtCursor(lastFocused || resEl, btn.getAttribute('data-mathe-sym'));
          });
        });
      },
    };
  }

  /* -----------------------------------------------------------------------
     3. BWL – Rechner & Buchungshilfe vs. WordCraft-Editor
     ----------------------------------------------------------------------- */
  function isBwlCalcTask(task) {
    const hay = `${task.title || ''} ${task.prompt || ''} ${task.sampleAnswer || ''}`.toLowerCase();
    return /berechn|buchung|soll|haben|€|eur|%|bilanz|gewinn|verlust|rendite|kosten|deckungsbeitrag|abschreibung|zins/.test(hay);
  }

  function renderBwl(task, key, ans, onChange) {
    if (task.qType === 'mc') {
      return renderMcCards(task, key, ans, onChange, 'default');
    }

    if (isBwlCalcTask(task)) {
      const chips = ['Soll an Haben', '€', '%', 'Stück'];
      const chipsHtml = chips.map(c => `
        <button type="button" data-bwl-chip="${esc(c)}"
          class="px-2.5 py-1 rounded-md bg-ide-surface hover:bg-ide-blue/15 border border-ide-border text-xs font-mono text-ide-text transition">${esc(c)}</button>`).join('');

      return {
        html: `
          <div class="space-y-3">
            <div class="p-3 rounded-xl bg-ide-panel border border-ide-border space-y-2">
              <div class="text-[11px] font-semibold text-ide-blue">BWL-Rechner &amp; Buchungshilfe</div>
              <div class="flex flex-wrap items-center gap-2">
                <input id="ws-bwl-expr" type="text" placeholder="z.B. (1200 * 1,19) - 200"
                  class="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg bg-ide-surface border border-ide-border text-xs font-mono text-ide-text outline-none focus:border-ide-blue" />
                <span id="ws-bwl-calc-out" class="text-xs font-mono text-ide-green min-w-[70px]">= —</span>
                <button type="button" id="ws-bwl-apply"
                  class="px-2.5 py-1.5 rounded-lg bg-ide-blue/15 hover:bg-ide-blue/25 border border-ide-blue/40 text-xs font-semibold text-ide-blue transition">Übernehmen</button>
              </div>
              <div class="flex flex-wrap gap-1.5 pt-1">${chipsHtml}</div>
            </div>
            <textarea id="ws-bwl-text" rows="4" placeholder="Ergebnis oder Buchungssatz..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-ide-surface border border-ide-border focus:border-ide-blue outline-none text-sm text-ide-text resize-y">${esc(ans?.text || '')}</textarea>
          </div>`,
        bind(root) {
          const exprEl = root.querySelector('#ws-bwl-expr');
          const outEl = root.querySelector('#ws-bwl-calc-out');
          const applyBtn = root.querySelector('#ws-bwl-apply');
          const textEl = root.querySelector('#ws-bwl-text');
          let lastCalc = '';

          if (exprEl && outEl) {
            exprEl.addEventListener('input', () => {
              const res = safeEvalMathExpr(exprEl.value);
              lastCalc = res.ok ? res.value : '';
              outEl.textContent = res.ok ? `= ${res.value}` : res.error;
              outEl.className = `text-xs font-mono min-w-[70px] ${res.ok ? 'text-ide-green' : 'text-ide-muted'}`;
            });
          }
          if (applyBtn && textEl) {
            applyBtn.addEventListener('click', () => {
              if (lastCalc) insertAtCursor(textEl, lastCalc);
            });
          }
          if (textEl) {
            textEl.addEventListener('input', () => {
              syncLegacyInput(textEl.value);
              onChange({ text: textEl.value });
            });
          }
          root.querySelectorAll('[data-bwl-chip]').forEach(btn => {
            btn.addEventListener('click', () => {
              insertAtCursor(textEl, btn.getAttribute('data-bwl-chip'));
            });
          });
        },
      };
    }

    return renderWordCraftEditor(task, ans, onChange, {
      title: 'BWL-Texteditor',
      templates: [
        { label: 'Definition → Beispiel → Fazit', text: 'Definition:\n\nBeispiel:\n\nFazit:\n' },
        { label: 'Pro / Contra', text: 'Pro:\n• \n\nContra:\n• \n' },
        { label: 'Aufzählung •', text: '• ' },
      ],
      chips: [],
    });
  }

  /* -----------------------------------------------------------------------
     4. E-Gov – Rechts- & Verwaltungs-Texteditor
     ----------------------------------------------------------------------- */
  function renderEgov(task, key, ans, onChange) {
    if (task.qType === 'mc') {
      return renderMcCards(task, key, ans, onChange, 'default');
    }
    return renderWordCraftEditor(task, ans, onChange, {
      title: 'Rechts- & Verwaltungs-Texteditor',
      templates: [
        { label: 'Rechtsgrundlage → Subsumtion → Ergebnis', text: 'Rechtsgrundlage:\n\nSubsumtion:\n\nErgebnis:\n' },
        { label: 'Pro / Contra', text: 'Pro:\n• \n\nContra:\n• \n' },
        { label: 'Stichpunkte •', text: '• ' },
      ],
      chips: ['§', 'Art.', 'OZG', 'EGovG', 'DSGVO', 'FIM'],
    });
  }

  function renderWordCraftEditor(task, ans, onChange, cfg) {
    const val = ans?.text || '';
    const words = val.trim() ? val.trim().split(/\s+/).length : 0;
    const tplHtml = (cfg.templates || []).map((t, i) => `
      <button type="button" data-wc-tpl="${i}"
        class="px-2.5 py-1 rounded-lg bg-ide-surface hover:bg-ide-blue/15 border border-ide-border text-[11px] text-ide-text transition">${esc(t.label)}</button>`).join('');
    const chipsHtml = (cfg.chips || []).map(c => `
      <button type="button" data-wc-chip="${esc(c)}"
        class="px-2 py-0.5 rounded-md bg-ide-surface hover:bg-ide-blue/15 border border-ide-border text-[11px] font-mono text-ide-blue transition">${esc(c)}</button>`).join('');

    return {
      html: `
        <div class="rounded-xl border border-ide-border bg-ide-panel/70 p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-semibold text-ide-blue">${esc(cfg.title)}</span>
            <span id="ws-wc-counter" class="text-[11px] text-ide-muted">${words} Wörter · ${val.length} Zeichen</span>
          </div>
          ${tplHtml ? `<div class="flex flex-wrap gap-1.5">${tplHtml}</div>` : ''}
          ${chipsHtml ? `<div class="flex flex-wrap gap-1.5">${chipsHtml}</div>` : ''}
          <textarea id="ws-wc-text" rows="5" placeholder="Strukturierte Antwort verfassen..."
            class="w-full px-3.5 py-2.5 rounded-xl bg-ide-surface border border-ide-border focus:border-ide-blue outline-none text-sm font-sans leading-relaxed text-ide-text resize-y">${esc(val)}</textarea>
        </div>`,
      bind(root) {
        const ta = root.querySelector('#ws-wc-text');
        const counter = root.querySelector('#ws-wc-counter');
        if (ta) {
          ta.addEventListener('input', () => {
            const v = ta.value;
            const w = v.trim() ? v.trim().split(/\s+/).length : 0;
            if (counter) counter.textContent = `${w} Wörter · ${v.length} Zeichen`;
            syncLegacyInput(v);
            onChange({ text: v });
          });
        }
        root.querySelectorAll('[data-wc-tpl]').forEach(btn => {
          btn.addEventListener('click', () => {
            const tpl = cfg.templates[Number(btn.getAttribute('data-wc-tpl'))];
            if (tpl && ta) insertAtCursor(ta, tpl.text);
          });
        });
        root.querySelectorAll('[data-wc-chip]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (ta) insertAtCursor(ta, btn.getAttribute('data-wc-chip'));
          });
        });
      },
    };
  }

  function renderFallback(task, key, ans, onChange) {
    if (task.qType === 'mc') {
      return renderMcCards(task, key, ans, onChange, 'default');
    }
    return renderWordCraftEditor(task, ans, onChange, {
      title: 'Strukturierte Antwort',
      templates: [],
      chips: [],
    });
  }

  function render(subjectId, task, key, ans, callbacks = {}) {
    const onChange = typeof callbacks.onAnswerChange === 'function' ? callbacks.onAnswerChange : () => {};
    let view;
    if (subjectId === 'gdi') view = renderGdi(task, key, ans, onChange);
    else if (subjectId === 'mathe') view = renderMathe(task, key, ans, onChange);
    else if (subjectId === 'bwl') view = renderBwl(task, key, ans, onChange);
    else if (subjectId === 'egov') view = renderEgov(task, key, ans, onChange);
    else view = renderFallback(task, key, ans, onChange);

    const mount = callbacks.container || document.getElementById('subject-workspace-root');
    if (mount) {
      mount.innerHTML = view.html;
      view.bind(mount);
    }
    return view;
  }

  function getLiveAnswer(subjectId, task, key) {
    const legacy = document.getElementById('quiz-text-input');
    if (subjectId === 'mathe' && task?.qType !== 'mc') {
      const r = document.getElementById('ws-mathe-result')?.value || '';
      const st = document.getElementById('ws-mathe-steps')?.value || '';
      const combined = st.trim() ? `${r}\n${st}` : r;
      return { result: r, steps: st, text: combined };
    }
    const gdiText = document.getElementById('ws-gdi-text')?.value;
    if (gdiText !== undefined) return { text: gdiText };
    const bwlText = document.getElementById('ws-bwl-text')?.value;
    if (bwlText !== undefined) return { text: bwlText };
    const wcText = document.getElementById('ws-wc-text')?.value;
    if (wcText !== undefined) return { text: wcText };
    return { text: legacy ? legacy.value : '' };
  }

  window.SubjectWorkspaces = {
    render,
    getLiveAnswer,
  };
})();
