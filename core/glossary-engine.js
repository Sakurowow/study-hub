/* =========================================================================
   CORE/GLOSSARY-ENGINE.JS — FACH-GLOSSAR + INTERAKTIVER ERKLÄRMODUS
   - Aktiv per Toggle-Button ODER beim Gedrückthalten der Strg-Taste (Ctrl)
   - Hover auf markierten Begriff -> Kurz-Erklärung direkt im Text (Tooltip)
   - Klick auf markierten Begriff -> Ausführliche Erklärung & Beispiel (Modal)
   ========================================================================= */
const GlossaryEngine = (function () {
  let toggleActive = false;
  let ctrlHeld = false;
  let tooltipEl = null;

  // Build lookup map of term + aliases sorted longest-first
  const termLookup = new Map();
  let matchRegex = null;

  function buildIndex() {
    const allPatterns = [];
    (GLOSSARY_TERMS || []).forEach(entry => {
      const variants = [entry.term, ...(entry.aliases || [])];
      variants.forEach(v => {
        const clean = v.trim();
        if (clean.length < 2) return;
        termLookup.set(clean.toLowerCase(), entry);
        allPatterns.push(clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      });
    });
    allPatterns.sort((a, b) => b.length - a.length);
    if (allPatterns.length > 0) {
      matchRegex = new RegExp(`(?<![A-Za-zÄÖÜäöüß0-9_])(${allPatterns.join('|')})(?![A-Za-zÄÖÜäöüß0-9_])`, 'gi');
    }
  }

  function isExplainActive() {
    return toggleActive || ctrlHeld;
  }

  function syncBodyClass() {
    const on = isExplainActive();
    document.body.classList.toggle('explain-mode-on', on);
    const btn = document.getElementById('btn-explain-mode');
    if (btn) {
      btn.className = on
        ? 'px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60 shadow shadow-cyan-500/15 shrink-0'
        : 'px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 bg-ide-bg text-ide-muted border-ide-border hover:text-white shrink-0';
      btn.innerHTML = on ? '<span>✨</span><span class="hidden md:inline">Erklärmodus AN</span>' : '<span>💡</span><span class="hidden md:inline">Erklärmodus (Strg)</span>';
    }
    if (!on) hideTooltip();
  }

  function toggleExplainMode() {
    toggleActive = !toggleActive;
    syncBodyClass();
    showToast(toggleActive ? '✨ Erklärmodus AN — Hover für Kurzinfo, Klick für Details' : 'Erklärmodus AUS (Strg halten geht weiterhin!)', 'info');
  }

  // Safely annotate plain text with clickable/hoverable glossary spans
  function annotateText(plainText) {
    const escaped = escapeHtml(plainText || '');
    if (!matchRegex) return escaped;
    return escaped.replace(matchRegex, (match) => {
      const entry = termLookup.get(match.toLowerCase());
      if (!entry) return match;
      return `<span class="gloss-term" data-gloss-id="${entry.id}">${match}</span>`;
    });
  }

  function findById(id) {
    return (GLOSSARY_TERMS || []).find(g => g.id === id) || null;
  }

  function showTooltip(target, entry) {
    if (!tooltipEl) return;
    tooltipEl.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-1">
        <span class="font-bold text-ide-cyan text-xs">${escapeHtml(entry.term)}</span>
        <span class="text-[10px] text-ide-muted">${escapeHtml(entry.category)}</span>
      </div>
      <div class="text-xs text-ide-text leading-relaxed">${escapeHtml(entry.short)}</div>
      <div class="text-[10px] text-ide-blue mt-1.5">Klicken für ausführliche Erklärung &amp; Beispiel →</div>
    `;
    tooltipEl.classList.remove('hidden');
    const rect = target.getBoundingClientRect();
    const tw = Math.min(320, window.innerWidth - 24);
    const left = Math.min(Math.max(12, rect.left), window.innerWidth - tw - 12);
    const top = rect.bottom + 8 + 110 > window.innerHeight ? Math.max(12, rect.top - 115) : rect.bottom + 8;
    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top = `${top}px`;
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.classList.add('hidden');
  }

  let activeLetter = '';
  let activeSubjectFilter = 'current'; // 'current' | 'all' | <subjectId>

  function fuzzyScore(query, entry) {
    if (!query) return 1;
    const q = query.toLowerCase();
    const term = (entry.term || '').toLowerCase();
    const aliases = (entry.aliases || []).map(a => a.toLowerCase());
    const extra = `${entry.category || ''} ${entry.short || ''} ${entry.detail || ''}`.toLowerCase();

    if (term === q || aliases.includes(q)) return 100;
    if (term.startsWith(q) || aliases.some(a => a.startsWith(q))) return 85;
    if (term.includes(q) || aliases.some(a => a.includes(q))) return 70;
    if (extra.includes(q)) return 50;

    // Subsequence fuzzy match on term & aliases
    const subseq = (target) => {
      let qi = 0;
      let consec = 0;
      let bestConsec = 0;
      for (let i = 0; i < target.length && qi < q.length; i++) {
        if (target[i] === q[qi]) {
          qi++;
          consec++;
          if (consec > bestConsec) bestConsec = consec;
        } else {
          consec = 0;
        }
      }
      return qi === q.length ? 20 + bestConsec * 3 : 0;
    };

    let best = subseq(term);
    for (const a of aliases) {
      const s = subseq(a);
      if (s > best) best = s;
    }
    return best;
  }

  function ensureGlossaryControls() {
    const grid = document.getElementById('glossary-grid');
    if (!grid || !grid.parentElement) return;

    if (!document.getElementById('gloss-subject-pills')) {
      const bar = document.createElement('div');
      bar.id = 'gloss-controls-bar';
      bar.className = 'space-y-2.5';
      bar.innerHTML = `
        <div id="gloss-subject-pills" class="flex flex-wrap items-center gap-1.5"></div>
        <div id="gloss-az-strip" class="flex flex-wrap items-center gap-1"></div>
      `;
      grid.parentElement.insertBefore(bar, grid);
    }
  }

  function renderSubjectPills() {
    const wrap = document.getElementById('gloss-subject-pills');
    if (!wrap) return;
    const curId = typeof activeSubject === 'function' ? activeSubject().id : '';
    const subjIds = Array.from(new Set((GLOSSARY_TERMS || []).map(g => g.subjectId).filter(Boolean)));
    const pill = (id, label, active) => `
      <button type="button" data-gloss-subj="${escapeHtml(id)}"
        class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
          active
            ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60'
            : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
        }">${escapeHtml(label)}</button>`;

    const parts = [
      pill('all', 'Alle Fächer', activeSubjectFilter === 'all'),
    ];
    subjIds.forEach(sid => {
      const name = typeof SubjectRegistry !== 'undefined' && SubjectRegistry.getShortName
        ? SubjectRegistry.getShortName(sid)
        : sid;
      const isAct = activeSubjectFilter === sid || (activeSubjectFilter === 'current' && sid === curId);
      parts.push(pill(sid, name, isAct));
    });
    wrap.innerHTML = parts.join('');
    wrap.querySelectorAll('[data-gloss-subj]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSubjectFilter = btn.dataset.glossSubj;
        const sel = document.getElementById('gloss-scope-select');
        if (sel) sel.value = activeSubjectFilter === 'all' ? 'all' : 'current';
        if (typeof window.renderGlossaryView === 'function') window.renderGlossaryView();
      });
    });
  }

  function renderAzStrip(availableLetters) {
    const wrap = document.getElementById('gloss-az-strip');
    if (!wrap) return;
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const allBtn = `<button type="button" data-gloss-az=""
      class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold border transition ${
        !activeLetter
          ? 'bg-ide-purple/25 text-ide-purple border-ide-purple/60'
          : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
      }">Alle</button>`;
    const letterBtns = letters.map(ch => {
      const has = availableLetters.has(ch);
      const isAct = activeLetter === ch;
      return `<button type="button" data-gloss-az="${ch}" ${has ? '' : 'disabled'}
        class="w-6 h-6 rounded text-[11px] font-mono font-semibold border transition flex items-center justify-center ${
          isAct
            ? 'bg-ide-cyan/25 text-ide-cyan border-ide-cyan/60'
            : has
              ? 'bg-ide-bg text-ide-text border-ide-border hover:border-ide-cyan/50 hover:text-white'
              : 'bg-ide-bg/40 text-ide-muted/30 border-ide-border/40 cursor-not-allowed'
        }">${ch}</button>`;
    }).join('');
    wrap.innerHTML = allBtn + letterBtns;
    wrap.querySelectorAll('[data-gloss-az]').forEach(btn => {
      btn.addEventListener('click', () => {
        const l = btn.dataset.glossAz;
        activeLetter = activeLetter === l ? '' : l;
        if (typeof window.renderGlossaryView === 'function') window.renderGlossaryView();
      });
    });
  }

  function enhancedRenderGlossaryView() {
    ensureGlossaryControls();
    const curId = typeof activeSubject === 'function' ? activeSubject().id : '';
    const scopeSel = document.getElementById('gloss-scope-select');
    if (scopeSel && activeSubjectFilter === 'current' && scopeSel.value === 'all') {
      activeSubjectFilter = 'all';
    }

    const q = (document.getElementById('gloss-search-input')?.value || document.getElementById('gloss-search')?.value || '').trim();

    const scoped = (GLOSSARY_TERMS || []).filter(g => {
      if (activeSubjectFilter === 'all') return true;
      const targetSubj = activeSubjectFilter === 'current' ? curId : activeSubjectFilter;
      return g.subjectId === targetSubj;
    });

    const availableLetters = new Set(
      scoped.map(g => (g.term || '').trim().charAt(0).toUpperCase()).filter(c => /[A-Z]/.test(c))
    );
    if (activeLetter && !availableLetters.has(activeLetter)) activeLetter = '';

    renderSubjectPills();
    renderAzStrip(availableLetters);

    let items = scoped
      .map(g => ({ entry: g, score: fuzzyScore(q, g) }))
      .filter(x => x.score > 0);

    if (activeLetter) {
      items = items.filter(x => (x.entry.term || '').trim().charAt(0).toUpperCase() === activeLetter);
    }

    items.sort((a, b) => b.score - a.score || a.entry.term.localeCompare(b.entry.term, 'de'));

    const grid = document.getElementById('glossary-grid');
    if (!grid) return;
    if (!items.length) {
      grid.innerHTML = '<div class="col-span-full text-center py-10 text-sm text-ide-muted">Keine passenden Glossar-Einträge gefunden.</div>';
      return;
    }

    grid.innerHTML = items.map(({ entry: g }) => `
      <div data-gloss-card="${g.id}" onclick="GlossaryEngine.openDetailModal('${g.id}')" class="cursor-pointer rounded-2xl bg-ide-surface border border-ide-border hover:border-ide-cyan/60 transition p-4 flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-ide-cyan/15 text-ide-cyan border border-ide-cyan/30">${escapeHtml(g.category)}</span>
            <span class="text-[10px] font-mono text-ide-muted">${escapeHtml(typeof SubjectRegistry !== 'undefined' ? SubjectRegistry.getShortName(g.subjectId) : g.subjectId)}</span>
          </div>
          <h3 class="text-base font-bold text-white">${escapeHtml(g.term)}</h3>
          <p class="text-xs text-ide-muted leading-relaxed">${escapeHtml(g.short)}</p>
        </div>
        <div class="pt-2 border-t border-ide-border flex items-center justify-between text-[11px]">
          <span class="text-ide-muted truncate">${(g.aliases || []).slice(0, 3).map(escapeHtml).join(' · ')}</span>
          <span class="text-ide-cyan font-semibold shrink-0">Details →</span>
        </div>
      </div>`).join('');
  }

  function openDetailModal(id) {
    const entry = findById(id);
    if (!entry) return;
    hideTooltip();
    const subjNames = { 'soop-java': 'SOOP (Java)', gdi: 'Grundlagen der Informatik', mathe: 'Mathematik', bwl: 'BWL', egov: 'E-Government', mci: 'MCI & Usability' };
    document.getElementById('gloss-modal-term').textContent = entry.term;
    document.getElementById('gloss-modal-meta').textContent = `${subjNames[entry.subjectId] || entry.subjectId} · ${entry.category}`;
    document.getElementById('gloss-modal-short').textContent = entry.short;
    document.getElementById('gloss-modal-detail').textContent = entry.detail;
    document.getElementById('gloss-modal-example').textContent = entry.example || '—';
    const aliasesEl = document.getElementById('gloss-modal-aliases');
    aliasesEl.innerHTML = (entry.aliases || []).map(a => `<span class="px-2 py-0.5 rounded bg-ide-bg border border-ide-border text-[11px] font-mono text-ide-muted">${escapeHtml(a)}</span>`).join('');

    let learnBtn = document.getElementById('gloss-modal-learn-btn');
    if (!learnBtn && aliasesEl && aliasesEl.parentElement) {
      learnBtn = document.createElement('button');
      learnBtn.id = 'gloss-modal-learn-btn';
      learnBtn.type = 'button';
      learnBtn.className = 'text-xs font-semibold text-ide-cyan hover:underline';
      learnBtn.textContent = 'Im Lernbereich vertiefen →';
      aliasesEl.parentElement.appendChild(learnBtn);
    }
    if (learnBtn) {
      learnBtn.onclick = () => {
        closeDetailModal();
        if (entry.subjectId && typeof switchSubject === 'function') {
          switchSubject(entry.subjectId);
        }
        if (typeof switchMainView === 'function') {
          switchMainView('lectures');
        }
      };
    }

    document.getElementById('glossary-modal').classList.remove('hidden');
  }

  function jumpToTerm(id) {
    const entry = findById(id);
    if (!entry) return;
    if (typeof switchMainView === 'function') {
      switchMainView('glossary');
    } else if (typeof state !== 'undefined') {
      state.mainView = 'glossary';
    }
    const searchInput = document.getElementById('gloss-search-input') || document.getElementById('gloss-search');
    if (searchInput && searchInput.value) {
      searchInput.value = '';
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    setTimeout(() => {
      const card = document.querySelector(`[data-gloss-card="${id}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('ring-2', 'ring-ide-cyan');
        setTimeout(() => card.classList.remove('ring-2', 'ring-ide-cyan'), 1600);
      }
      openDetailModal(id);
    }, 60);
  }

  function closeDetailModal() {
    document.getElementById('glossary-modal').classList.add('hidden');
  }

  function init() {
    buildIndex();
    tooltipEl = document.getElementById('glossary-tooltip');
    if (typeof window !== 'undefined') {
      window.renderGlossaryView = enhancedRenderGlossaryView;
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Control' && !ctrlHeld) {
        ctrlHeld = true;
        syncBodyClass();
      }
      if (e.key === 'Escape') closeDetailModal();
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'Control' && ctrlHeld) {
        ctrlHeld = false;
        syncBodyClass();
      }
    });
    window.addEventListener('blur', () => {
      if (ctrlHeld) { ctrlHeld = false; syncBodyClass(); }
    });

    document.addEventListener('mouseover', (e) => {
      if (!isExplainActive()) return;
      const el = e.target.closest('.gloss-term');
      if (el) {
        const entry = findById(el.dataset.glossId);
        if (entry) showTooltip(el, entry);
      }
    });
    document.addEventListener('mouseout', (e) => {
      const el = e.target.closest('.gloss-term');
      if (el) hideTooltip();
    });
    document.addEventListener('click', (e) => {
      const el = e.target.closest('.gloss-term');
      if (el && isExplainActive()) {
        e.preventDefault();
        e.stopPropagation();
        openDetailModal(el.dataset.glossId);
      }
    });
  }

  return { init, rebuildIndex: buildIndex, toggleExplainMode, annotateText, openDetailModal, closeDetailModal, jumpToTerm, isExplainActive };
})();
