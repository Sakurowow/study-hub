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
    const searchInput = document.getElementById('gloss-search');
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
