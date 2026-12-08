/* ==========================================================================
   STUDY HUB – SUBJECT CHECKERS (Subject-specific evaluation & feedback)
   Zero-dependency IIFE exposing window.SubjectCheckers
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

  function selfOverrideBlock(allowSelfOverride) {
    if (!allowSelfOverride) return '';
    return `
      <div class="mt-3 pt-2.5 border-t border-ide-border/70 flex flex-wrap items-center justify-between gap-2">
        <span class="text-[11px] text-ide-muted">Selbstbewertung (falls anders formuliert):</span>
        <div class="flex gap-1.5">
          <button onclick="selfGradeSingleTask(true)" class="px-2.5 py-1 rounded-lg bg-ide-green/15 hover:bg-ide-green/25 border border-ide-green/40 text-ide-green text-[11px] font-bold transition">✅ Richtig</button>
          <button onclick="selfGradeSingleTask(false)" class="px-2.5 py-1 rounded-lg bg-ide-red/15 hover:bg-ide-red/25 border border-ide-red/40 text-ide-red text-[11px] font-bold transition">🔁 Nochmal üben</button>
        </div>
      </div>`;
  }

  function wrapFeedback(points, reason, task, extraHtml, allowSelfOverride) {
    const headerCls = points === 25 ? 'text-ide-green' : (points >= 15 ? 'text-ide-blue' : (points > 0 ? 'text-ide-yellow' : 'text-ide-red'));
    const icon = points === 25 ? '✓' : (points > 0 ? '◐' : '✗');
    return {
      passed: points >= 15,
      points,
      status: points === 25 ? 'passed' : (points > 0 ? 'partial' : 'wrong'),
      feedback: `
        <div class="${headerCls} font-bold">${icon} ${esc(reason)} (${points}/25 Pkt)</div>
        ${extraHtml || ''}
        <div class="mt-2 p-3 rounded-lg bg-ide-surface border border-ide-border">
          <div class="text-[10px] uppercase tracking-wider text-ide-muted mb-1">Musterlösung</div>
          <div class="font-mono text-ide-green whitespace-pre-wrap">${esc(task.sampleAnswer || '—')}</div>
        </div>
        ${task.explanation ? `<div class="text-ide-text mt-1.5">${esc(task.explanation)}</div>` : ''}
        ${selfOverrideBlock(allowSelfOverride)}
      `,
    };
  }

  function evalMcStandard(task, key, ansObj) {
    const shuf = (typeof AssessmentEngine !== 'undefined' && AssessmentEngine.getShuffledOptions)
      ? AssessmentEngine.getShuffledOptions(task, key)
      : { items: [], correctOrigIndices: Array.isArray(task.correctIndices) ? task.correctIndices : [] };
    const selectedOrig = ansObj?.selectedIdx;
    const ok = selectedOrig !== null && selectedOrig !== undefined && shuf.correctOrigIndices.includes(selectedOrig);
    const correctItems = shuf.items.filter(it => shuf.correctOrigIndices.includes(it.origIdx));
    const correctDisplayStr = correctItems.length
      ? correctItems.map(it => `${it.letter}) ${it.text}`).join(' / ')
      : (task.sampleAnswer || '');
    const chosenItem = shuf.items.find(it => it.origIdx === selectedOrig);
    const chosenStr = chosenItem ? `${chosenItem.letter}) ${chosenItem.text}` : 'Keine Auswahl';

    const feedback = ok
      ? `<div class="text-ide-green font-bold">✓ Richtig! (25/25 Punkte)</div>
         <div class="text-[11px] text-ide-muted mt-1">Deine Wahl: <span class="text-ide-green font-semibold">${esc(chosenStr)}</span></div>
         <div class="text-ide-text mt-1.5">${esc(task.explanation || '')}</div>`
      : `<div class="text-ide-red font-bold">✗ ${selectedOrig === null || selectedOrig === undefined ? 'Nicht beantwortet' : 'Noch nicht richtig'} (0/25 Punkte)</div>
         <div class="text-[11px] text-ide-muted mt-1">Deine Wahl: <span class="text-ide-red">${esc(chosenStr)}</span></div>
         <div class="text-[11px] text-ide-muted mt-0.5">Korrekt: <span class="text-ide-green font-semibold">${esc(correctDisplayStr)}</span></div>
         <div class="text-ide-text mt-1.5">${esc(task.explanation || '')}</div>`;

    return {
      passed: ok,
      points: ok ? 25 : 0,
      status: ok ? 'passed' : 'wrong',
      feedback,
    };
  }

  /* -----------------------------------------------------------------------
     1. GdI Checker (Kprim, Matrix, Blanks, Text with GdI normalization)
     ----------------------------------------------------------------------- */
  function normalizeGdiToken(s) {
    return String(s || '')
      .trim()
      .toLowerCase()
      .replace(/^0x([0-9a-f]+)$/i, '$1')
      .replace(/([0-9a-f]+)_16$/i, '$1')
      .replace(/^0b([01]+)$/i, '$1')
      .replace(/([01]+)_2$/i, '$1')
      .replace(/([01]+)\s*b$/i, '$1')
      .replace(/\s+/g, '');
  }

  function evaluateGdi(task, key, ans, allowSelfOverride) {
    if (task.qType === 'mc') return evalMcStandard(task, key, ans);

    if (task.qType === 'kprim') {
      const stmts = Array.isArray(task.statements) ? task.statements : [];
      const userMap = ans?.kprim || {};
      let correctCount = 0;
      const rowsHtml = stmts.map((st, i) => {
        const u = userMap[i] || '—';
        const ok = u === st.correct;
        if (ok) correctCount++;
        return `<div class="text-xs font-mono ${ok ? 'text-ide-green' : 'text-ide-red'}">${ok ? '✓' : '✗'} ${i + 1}. Deine Wahl: [${esc(u)}] · Korrekt: [${esc(st.correct)}]</div>`;
      }).join('');
      const pts = stmts.length ? Math.round((correctCount / stmts.length) * 25) : 0;
      return wrapFeedback(pts, `${correctCount}/${stmts.length} Aussagen richtig`, task, `<div class="mt-2 space-y-1">${rowsHtml}</div>`, allowSelfOverride);
    }

    if (task.qType === 'matrix') {
      const rows = Array.isArray(task.rows) ? task.rows : [];
      const cols = Array.isArray(task.cols) ? task.cols : [];
      const expected = Array.isArray(task.correctCols) ? task.correctCols : [];
      const userMap = ans?.matrix || {};
      let correctCount = 0;
      const rowsHtml = rows.map((r, i) => {
        const uCol = userMap[i];
        const ok = uCol === expected[i];
        if (ok) correctCount++;
        return `<div class="text-xs font-mono ${ok ? 'text-ide-green' : 'text-ide-red'}">${ok ? '✓' : '✗'} ${esc(r)} → ${esc(uCol !== undefined ? cols[uCol] : '—')} (Korrekt: ${esc(cols[expected[i]] || '')})</div>`;
      }).join('');
      const pts = rows.length ? Math.round((correctCount / rows.length) * 25) : 0;
      return wrapFeedback(pts, `${correctCount}/${rows.length} Zuordnungen richtig`, task, `<div class="mt-2 space-y-1">${rowsHtml}</div>`, allowSelfOverride);
    }

    if (task.qType === 'blanks') {
      const blanks = Array.isArray(task.blanks) ? task.blanks : [];
      const userMap = ans?.blanks || {};
      let correctCount = 0;
      const rowsHtml = blanks.map((b, i) => {
        const u = String(userMap[i] || '').trim();
        const exp = String(b.answer || '').trim();
        const ok = u.toLowerCase().replace(/\s+/g, '') === exp.toLowerCase().replace(/\s+/g, '');
        if (ok) correctCount++;
        return `<div class="text-xs font-mono ${ok ? 'text-ide-green' : 'text-ide-red'}">${ok ? '✓' : '✗'} ${esc(b.label || `Lücke ${i + 1}`)}: "${esc(u || '—')}" (Korrekt: "${esc(exp)}")</div>`;
      }).join('');
      const pts = blanks.length ? Math.round((correctCount / blanks.length) * 25) : 0;
      return wrapFeedback(pts, `${correctCount}/${blanks.length} Lücken richtig`, task, `<div class="mt-2 space-y-1">${rowsHtml}</div>`, allowSelfOverride);
    }

    if (task.qType === 'checkbox') {
      const options = Array.isArray(task.options) ? task.options : [];
      const correctSet = new Set((Array.isArray(task.correctIndices) ? task.correctIndices : []).map(Number));
      const userSet = new Set((Array.isArray(ans?.checkedIndices) ? ans.checkedIndices : []).map(Number));
      const exactMatch = correctSet.size === userSet.size && [...correctSet].every(i => userSet.has(i));
      let tp = 0;
      let fp = 0;
      const rowsHtml = options.map((opt, idx) => {
        const shouldBe = correctSet.has(idx);
        const was = userSet.has(idx);
        const ok = shouldBe === was;
        if (shouldBe && was) tp++;
        if (!shouldBe && was) fp++;
        return `<div class="text-xs font-mono ${ok ? 'text-ide-green' : 'text-ide-red'}">${ok ? '✓' : '✗'} [${was ? 'x' : ' '}] ${esc(opt)} ${!ok ? `(Soll: ${shouldBe ? 'ausgewählt' : 'nicht ausgewählt'})` : ''}</div>`;
      }).join('');
      let pts = 0;
      if (exactMatch) {
        pts = 25;
      } else if (correctSet.size > 0) {
        const rawScore = (tp - fp * 0.5) / correctSet.size;
        pts = Math.max(0, Math.min(25, Math.round(rawScore * 25)));
      }
      const summaryLabel = exactMatch ? 'Alle Aussagen exakt richtig' : `${tp}/${correctSet.size} Treffer, ${fp} Fehlauswahl(en)`;
      return wrapFeedback(pts, summaryLabel, task, `<div class="mt-2 space-y-1">${rowsHtml}</div>`, allowSelfOverride);
    }

    if (task.qType === 'assembler_hotspot') {
      const targets = Array.isArray(task.targets) ? task.targets : [];
      const userMap = ans?.hotspots || {};
      let correctCount = 0;
      const rowsHtml = targets.map(t => {
        const u = userMap[t.id] || '';
        const ok = u === t.correctZone;
        if (ok) correctCount++;
        return `<div class="text-xs font-mono ${ok ? 'text-ide-green' : 'text-ide-red'}">${ok ? '✓' : '✗'} ${esc(t.label)}: ${esc(u || '—')} (Musterlösung: ${esc(t.correctZone)})</div>`;
      }).join('');
      const pts = targets.length ? Math.round((correctCount / targets.length) * 25) : 0;
      return wrapFeedback(pts, `${correctCount}/${targets.length} Hotspots richtig`, task, `<div class="mt-2 space-y-1">${rowsHtml}</div>`, allowSelfOverride);
    }

    // GdI text with hex/binary & SI vs IEC check
    const raw = String(ans?.text || '').trim();
    const sample = String(task.sampleAnswer || '').trim();
    let siWarning = '';
    if ((/\bkib\b|\bmib\b|\bgib\b/i.test(sample) && /\bkb\b|\bmb\b|\bgb\b/i.test(raw)) ||
        (/\bkb\b|\bmb\b|\bgb\b/i.test(sample) && /\bkib\b|\bmib\b|\bgib\b/i.test(raw))) {
      siWarning = `<div class="mt-2 p-2 rounded-lg bg-ide-yellow/10 border border-ide-yellow/35 text-xs text-ide-yellow">⚠ Hinweis: SI-Präfix (kB = 1000) vs. IEC-Präfix (KiB = 1024) beachten!</div>`;
    }

    if (raw && sample && normalizeGdiToken(raw) === normalizeGdiToken(sample)) {
      return wrapFeedback(25, 'Exakt richtig (GdI-Format erkannt)', task, siWarning, allowSelfOverride);
    }
    return fallbackFreeText(task, raw, allowSelfOverride, siWarning);
  }

  /* -----------------------------------------------------------------------
     2. Mathe Checker (Fractions vs Decimals, Sets, Logic Symbols)
     ----------------------------------------------------------------------- */
  function parseFractionOrNum(s) {
    const clean = String(s || '').trim().replace(/,/g, '.');
    const frac = clean.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
    if (frac) {
      const den = Number(frac[2]);
      return den !== 0 ? Number(frac[1]) / den : NaN;
    }
    const num = Number(clean);
    return Number.isFinite(num) ? num : NaN;
  }

  function normalizeLogic(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/¬|!|~/g, '!')
      .replace(/∧|&&/g, '&')
      .replace(/∨|\|\|/g, '|')
      .replace(/→|->/g, '->')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/\s+/g, '');
  }

  function normalizeSet(s) {
    const m = String(s || '').trim().match(/^\{(.*)\}$/);
    if (!m) return null;
    return m[1].split(',').map(x => x.trim().toLowerCase()).filter(Boolean).sort().join(',');
  }

  function evaluateMathe(task, key, ans, allowSelfOverride) {
    if (task.qType === 'mc') return evalMcStandard(task, key, ans);
    const resultStr = String(ans?.result !== undefined ? ans.result : (ans?.text || '')).trim();
    const sample = String(task.sampleAnswer || '').trim();

    if (resultStr && sample) {
      const uNum = parseFractionOrNum(resultStr);
      const sNum = parseFractionOrNum(sample);
      if (Number.isFinite(uNum) && Number.isFinite(sNum) && Math.abs(uNum - sNum) <= 0.002) {
        return wrapFeedback(25, 'Numerisch / als Bruch exakt richtig', task, '', allowSelfOverride);
      }
      const uSet = normalizeSet(resultStr);
      const sSet = normalizeSet(sample);
      if (uSet !== null && sSet !== null && uSet === sSet) {
        return wrapFeedback(25, 'Mengen-Antwort richtig (Reihenfolge unabhängig)', task, '', allowSelfOverride);
      }
      if (normalizeLogic(resultStr) === normalizeLogic(sample)) {
        return wrapFeedback(25, 'Logischer / symbolischer Ausdruck richtig', task, '', allowSelfOverride);
      }
    }
    return fallbackFreeText(task, ans?.text || resultStr, allowSelfOverride, '');
  }

  /* -----------------------------------------------------------------------
     3. BWL Checker (€, %, German decimals, 1% numeric tolerance)
     ----------------------------------------------------------------------- */
  function parseBwlNum(s) {
    const clean = String(s || '')
      .replace(/€|eur|%|stück/gi, '')
      .replace(/\.(?=\d{3}(\D|$))/g, '')
      .replace(/,/g, '.')
      .trim();
    const m = clean.match(/-?\d+(\.\d+)?/);
    return m ? Number(m[0]) : NaN;
  }

  function evaluateBwl(task, key, ans, allowSelfOverride) {
    if (task.qType === 'mc') return evalMcStandard(task, key, ans);
    const raw = String(ans?.text || '').trim();
    const sample = String(task.sampleAnswer || '').trim();
    const uNum = parseBwlNum(raw);
    const sNum = parseBwlNum(sample);
    if (raw && Number.isFinite(uNum) && Number.isFinite(sNum) && sNum !== 0) {
      if (Math.abs(uNum - sNum) / Math.abs(sNum) <= 0.01) {
        return wrapFeedback(25, 'Ergebnis innerhalb 1% Toleranz richtig', task, '', allowSelfOverride);
      }
    }
    return fallbackFreeText(task, raw, allowSelfOverride, '');
  }

  /* -----------------------------------------------------------------------
     4. E-Gov Checker (Legal terms & concept coverage)
     ----------------------------------------------------------------------- */
  function evaluateEgov(task, key, ans, allowSelfOverride) {
    if (task.qType === 'mc') return evalMcStandard(task, key, ans);
    return fallbackFreeText(task, String(ans?.text || ''), allowSelfOverride, '');
  }

  function fallbackFreeText(task, rawText, allowSelfOverride, extraPrefixHtml) {
    if (typeof AssessmentEngine !== 'undefined' && typeof AssessmentEngine.evaluateFreeText === 'function') {
      const ev = AssessmentEngine.evaluateFreeText(task, rawText || '');
      const chipsHtml = (ev.matchedKeywords.length || ev.missingKeywords.length)
        ? `<div class="flex flex-wrap gap-1.5 mt-2">
             ${ev.matchedKeywords.map(k => `<span class="px-2 py-0.5 rounded-md bg-ide-green/15 border border-ide-green/35 text-[10px] font-mono text-ide-green">✓ ${esc(k)}</span>`).join('')}
             ${ev.missingKeywords.map(k => `<span class="px-2 py-0.5 rounded-md bg-ide-yellow/10 border border-ide-yellow/35 text-[10px] font-mono text-ide-yellow">○ ${esc(k)}</span>`).join('')}
           </div>`
        : '';
      return wrapFeedback(ev.points, ev.reason, task, `${extraPrefixHtml || ''}${chipsHtml}`, allowSelfOverride);
    }
    return wrapFeedback(0, 'Keine automatische Auswertung verfügbar', task, extraPrefixHtml, allowSelfOverride);
  }

  function evaluate(subjectId, task, key, ansObj, opts = {}) {
    const ans = ansObj || { selectedIdx: null, text: '' };
    const allowSelfOverride = Boolean(opts.allowSelfOverride);
    if (subjectId === 'gdi') return evaluateGdi(task, key, ans, allowSelfOverride);
    if (subjectId === 'mathe') return evaluateMathe(task, key, ans, allowSelfOverride);
    if (subjectId === 'bwl') return evaluateBwl(task, key, ans, allowSelfOverride);
    if (subjectId === 'egov') return evaluateEgov(task, key, ans, allowSelfOverride);
    if (task.qType === 'mc') return evalMcStandard(task, key, ans);
    return fallbackFreeText(task, ans.text || '', allowSelfOverride, '');
  }

  window.SubjectCheckers = {
    evaluate,
  };
})();
