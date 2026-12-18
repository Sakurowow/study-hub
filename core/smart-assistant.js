/* =========================================================================
   CORE/SMART-ASSISTANT.JS — LOKALER FACH-ASSISTENT (ZERO-API)
   - Floating '?' Button unten rechts (bottom-20 md:bottom-6 right-5 z-50)
   - Kompaktes Chat-Popup direkt darüber, schließbar via '×' oder Esc
   - Passt sich automatisch an das aktive Fach (SubjectRegistry / activeSubject) an
   - Durchsucht GLOSSARY_TERMS, Cheatsheet-Cards, Exercises & Lectures (Lernziele/Fallen)
   ========================================================================= */
(function () {
  let isOpen = false;
  let initialized = false;
  let rootEl = null;
  let popupEl = null;
  let messagesEl = null;
  let inputEl = null;
  let subtitleEl = null;
  let chipsEl = null;
  let autocompleteEl = null;
  let geminiPillEl = null;

  const QUESTION_PATTERNS = {
    'formel': ['formel', 'berechnung', 'gleichung', 'rechnung'],
    'beispiel': ['beispiel', 'bsp', 'konkret', 'code'],
    'erkläre': ['definition', 'bedeutung', 'kurz', 'überblick'],
    'was bedeutet': ['definition', 'bedeutung', 'kurz'],
    'wie rechnet man': ['berechnung', 'formel', 'beispiel', 'schritt'],
    'warum': ['grund', 'zweck', 'vorteil', 'sinn']
  };

  const STOP_WORDS = new Set([
    'was', 'ist', 'sind', 'der', 'die', 'das', 'ein', 'eine', 'einen', 'einem', 'einer',
    'und', 'oder', 'wie', 'man', 'warum', 'wieso', 'weshalb', 'bedeutet', 'erkläre',
    'erklaere', 'gib', 'mir', 'kurzes', 'beispiel', 'formel', 'rechnet', 'funktioniert',
    'unterschied', 'zwischen', 'bei', 'von', 'für', 'fuer', 'mit', 'auf', 'in', 'im', 'zu'
  ]);

  const SYNONYMS = {
    '2k': ['zweierkomplement', 'komplement', 'negativ'],
    'zweierkomplement': ['2k', 'komplement'],
    'bep': ['break-even', 'breakeven', 'gewinnschwelle'],
    'break-even': ['bep', 'gewinnschwelle'],
    'breakeven': ['break-even', 'bep', 'gewinnschwelle'],
    'ozg': ['onlinezugangsgesetz', 'verwaltungsleistung'],
    'onlinezugangsgesetz': ['ozg'],
    'fitt': ['fitts', 'fittssches'],
    'fitts': ['fitt', 'fittssches', 'gesetz'],
    'mod': ['modulo', 'rest', 'restklasse'],
    'modulo': ['mod', 'rest', 'restklasse'],
    'rekursiv': ['rekursion', 'basisfall'],
    'rekursion': ['rekursiv', 'basisfall'],
    'dnf': ['schaltalgebra', 'disjunktiv', 'normalform'],
    'knf': ['schaltalgebra', 'konjunktiv', 'normalform'],
    'schaltalgebra': ['dnf', 'knf', 'boolesch'],
    'scanner': ['nextline', 'nextint', 'eingabe'],
    'nextline': ['scanner', 'zeilenumbruch'],
    'ieee': ['gleitkomma', '754', 'mantisse', 'exponent'],
    'gleitkomma': ['ieee', '754'],
    'usability': ['9241', 'gebrauchstauglichkeit', 'iso'],
    '9241': ['usability', 'iso', 'dialogprinzipien'],
    'oop': ['polymorphie', 'vererbung', 'interface', 'konstruktor'],
    'roi': ['rentabilität', 'eigenkapitalrentabilität', 'gewinn'],
    'db': ['deckungsbeitrag', 'fixkosten'],
    'va': ['verwaltungsakt', 'vwvfg', '35']
  };

  const SUBJECT_CHIPS = {
    'soop-java': [
      'Was ist der Unterschied zwischen == und .equals()?',
      'Wie funktioniert Scanner nextLine()?',
      'Was bedeutet Rekursion & Basisfall?'
    ],
    'gdi': [
      'Wie funktioniert das Zweierkomplement (2K)?',
      'Wie rechnet man IEEE 754 Gleitkomma?',
      'Was ist DNF und KNF in der Schaltalgebra?'
    ],
    'mathe': [
      'Wie funktioniert Modulo (mod)?',
      'Was ist vollständige Induktion?',
      'Wie löst man lineare Gleichungssysteme?'
    ],
    'bwl': [
      'Wie berechnet man den Break-Even-Point (BEP)?',
      'Was ist der Unterschied zwischen Fixkosten und variablen Kosten?',
      'Was bedeutet Deckungsbeitrag?'
    ],
    'egov': [
      'Was regelt das OZG (Onlinezugangsgesetz)?',
      'Was sind die Ebenen von E-Government (G2C, G2B, G2G)?',
      'Was bedeutet Once-Only-Prinzip?'
    ],
    'mci': [
      'Was besagt Fitts’s Law?',
      'Welche Dialogprinzipien hat ISO 9241-110?',
      'Was ist der Unterschied zwischen Usability und UX?'
    ]
  };

  const DEFAULT_CHIPS = [
    'Erkläre den wichtigsten Begriff',
    'Welche Klausurfalle sollte ich kennen?',
    'Gib mir ein kurzes Beispiel'
  ];

  function getActiveSubj() {
    if (typeof activeSubject === 'function') {
      const s = activeSubject();
      if (s) return s;
    }
    if (typeof SubjectRegistry !== 'undefined' && typeof SubjectRegistry.getActive === 'function') {
      return SubjectRegistry.getActive();
    }
    return null;
  }

  function esc(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str || '');
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    const alen = a.length, blen = b.length;
    if (alen === 0) return blen;
    if (blen === 0) return alen;
    if (Math.abs(alen - blen) > 2) return 3;
    let prev = Array.from({ length: blen + 1 }, (_, i) => i);
    for (let i = 1; i <= alen; i++) {
      const curr = [i];
      for (let j = 1; j <= blen; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      prev = curr;
    }
    return prev[blen];
  }

  function tokenize(text) {
    const lower = String(text || '').toLowerCase();
    const raw = lower
      .replace(/[?!.,;:()[\]{}"'„“‚‘/\\]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length >= 2 && !STOP_WORDS.has(t));

    const expanded = new Set(raw);
    Object.keys(QUESTION_PATTERNS).forEach(pat => {
      if (lower.includes(pat)) {
        QUESTION_PATTERNS[pat].forEach(w => expanded.add(w));
      }
    });

    raw.forEach(tok => {
      if (SYNONYMS[tok]) {
        SYNONYMS[tok].forEach(syn => expanded.add(syn));
      }
      Object.keys(SYNONYMS).forEach(k => {
        if (tok.length >= 3 && (k.startsWith(tok) || tok.startsWith(k))) {
          expanded.add(k);
          SYNONYMS[k].forEach(s => expanded.add(s));
        }
      });
    });
    return Array.from(expanded);
  }

  function scoreText(text, tokens, originalQuery) {
    if (!text) return 0;
    const lower = String(text).toLowerCase();
    let score = 0;
    if (originalQuery && lower.includes(originalQuery)) score += 12;
    const words = lower.replace(/[?!.,;:()[\]{}"'„“‚‘/\\]/g, ' ').split(/\s+/).filter(w => w.length >= 3);
    tokens.forEach(tok => {
      if (lower.includes(tok)) {
        score += tok.length >= 5 ? 4 : 2.5;
      } else if (tok.length >= 5) {
        const maxDist = tok.length >= 8 ? 2 : 1;
        for (let i = 0; i < words.length; i++) {
          const dist = levenshtein(tok, words[i]);
          if (dist <= maxDist) {
            score += dist === 1 ? 3.2 : 2.0;
            break;
          }
        }
      }
    });
    return score;
  }

  function detectComparison(qClean) {
    const m1 = qClean.match(/unterschied\s+zwischen\s+(.+?)\s+und\s+(.+?)[\s?!.]*$/i);
    if (m1) return [m1[1].trim(), m1[2].trim()];
    const m2 = qClean.match(/^(.+?)\s+(?:vs\.?|versus)\s+(.+?)[\s?!.]*$/i);
    if (m2) return [m2[1].trim(), m2[2].trim()];
    return null;
  }

  function searchAll(query) {
    const qClean = String(query || '').trim().toLowerCase();
    if (!qClean) return null;
    const tokens = tokenize(qClean);
    const subj = getActiveSubj();
    const subjId = subj ? subj.id : null;

    const candidates = [];

    // 1. GLOSSARY_TERMS (weighted heavily for active subject)
    if (typeof GLOSSARY_TERMS !== 'undefined' && Array.isArray(GLOSSARY_TERMS)) {
      GLOSSARY_TERMS.forEach(entry => {
        let s = 0;
        s += scoreText(entry.term, tokens, qClean) * 3.0;
        s += scoreText((entry.aliases || []).join(' '), tokens, qClean) * 2.5;
        s += scoreText(entry.short, tokens, qClean) * 1.5;
        s += scoreText(entry.detail, tokens, qClean) * 1.0;
        if (s > 0) {
          if (subjId && entry.subjectId === subjId) s *= 1.85;
          candidates.push({
            type: 'glossary',
            score: s,
            title: entry.term,
            body: entry.detail || entry.short,
            snippet: entry.example || '',
            glossaryEntries: [entry]
          });
        }
      });
    }

    // 2. Active subject's getCheatsheetCards()
    if (subj && typeof subj.getCheatsheetCards === 'function') {
      (subj.getCheatsheetCards() || []).forEach(card => {
        const text = `${card.title || ''} ${card.subtitle || ''} ${card.body || card.content || ''} ${(card.items || []).map(i => (typeof i === 'string' ? i : `${i.label || ''} ${i.desc || i.text || ''}`)).join(' ')}`;
        const s = scoreText(text, tokens, qClean) * 1.3;
        if (s > 0) {
          candidates.push({
            type: 'cheatsheet',
            score: s,
            title: card.title || 'Spickzettel',
            body: card.body || card.content || card.subtitle || '',
            snippet: Array.isArray(card.items) ? card.items.slice(0, 3).map(i => (typeof i === 'string' ? i : `${i.label || ''}: ${i.desc || i.text || ''}`)).join(' · ') : ''
          });
        }
      });
    }

    // 3. Active subject's getExercises()
    if (subj && typeof subj.getExercises === 'function') {
      (subj.getExercises() || []).forEach(ex => {
        const text = `${ex.title || ''} ${ex.question || ex.prompt || ''} ${ex.explanation || ex.solution || ''}`;
        const s = scoreText(text, tokens, qClean) * 1.1;
        if (s > 0) {
          candidates.push({
            type: 'exercise',
            score: s,
            title: ex.title || 'Übungsaufgabe',
            body: ex.explanation || ex.question || ex.prompt || '',
            snippet: ex.code || ex.formula || ''
          });
        }
      });
    }

    // 4. Active subject's getLectures() (learningGoals & examTraps)
    if (subj && typeof subj.getLectures === 'function') {
      (subj.getLectures() || []).forEach(lec => {
        const goals = (lec.learningGoals || []).join(' ');
        const traps = (lec.examTraps || []).join(' ');
        const text = `${lec.title || ''} ${goals} ${traps}`;
        const s = scoreText(text, tokens, qClean) * 1.25;
        if (s > 0) {
          const trapText = (lec.examTraps && lec.examTraps.length) ? `Klausurfalle: ${lec.examTraps[0]}` : '';
          const goalText = (lec.learningGoals && lec.learningGoals.length) ? lec.learningGoals[0] : '';
          candidates.push({
            type: 'lecture',
            score: s,
            title: lec.title || 'Vorlesung',
            body: trapText || goalText || lec.summary || '',
            snippet: trapText && goalText ? `Lernziel: ${goalText}` : ''
          });
        }
      });
    }

    candidates.sort((a, b) => b.score - a.score);
    if (candidates.length === 0) return null;

    const top = candidates[0];

    // Collect up to 2 related glossary terms for clickable links
    const glossLinks = [];
    const seenIds = new Set();
    candidates.forEach(c => {
      if (c.type === 'glossary' && c.glossaryEntries) {
        c.glossaryEntries.forEach(g => {
          if (!seenIds.has(g.id) && glossLinks.length < 2) {
            seenIds.add(g.id);
            glossLinks.push(g);
          }
        });
      }
    });

    // Limit body to ~2-4 concise sentences
    const rawBody = String(top.body || '').replace(/\s+/g, ' ').trim();
    const sentences = rawBody.match(/[^.!?]+[.!?]+/g) || [rawBody];
    const conciseBody = sentences.slice(0, 3).join(' ').trim();

    return {
      title: top.title,
      body: conciseBody || rawBody,
      snippet: top.snippet ? String(top.snippet).trim() : '',
      glossaryLinks: glossLinks
    };
  }

  function appendMessage(role, htmlContent) {
    if (!messagesEl) return;
    const wrap = document.createElement('div');
    wrap.className = role === 'user'
      ? 'flex justify-end'
      : 'flex justify-start';

    const bubble = document.createElement('div');
    bubble.className = role === 'user'
      ? 'max-w-[85%] rounded-2xl rounded-br-sm px-3 py-2 text-xs leading-relaxed text-white'
      : 'max-w-[92%] rounded-2xl rounded-bl-sm px-3 py-2.5 text-xs leading-relaxed border';

    if (role === 'user') {
      bubble.style.background = 'var(--accent, #22d3ee)';
      bubble.style.color = '#0b101b';
      bubble.style.fontWeight = '600';
    } else {
      bubble.style.background = 'var(--bg-surface, #131a29)';
      bubble.style.borderColor = 'var(--border, rgba(148,163,184,0.2))';
      bubble.style.color = 'var(--text-primary, #e2e8f0)';
    }

    bubble.innerHTML = htmlContent;
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function ask(query) {
    const q = String(query || '').trim();
    if (!q) return;
    if (!isOpen) open();

    appendMessage('user', esc(q));
    if (inputEl) inputEl.value = '';
    hideAutocomplete();

    const comp = detectComparison(q.toLowerCase());
    if (comp) {
      const left = searchAll(comp[0]);
      const right = searchAll(comp[1]);
      if (left && right && left.title !== right.title) {
        const links = [...(left.glossaryLinks || []).slice(0, 1), ...(right.glossaryLinks || []).slice(0, 1)];
        const glossHtml = links.length
          ? `<div class="mt-2 flex flex-wrap gap-1.5">${links.map(g =>
              `<button type="button" data-sa-gloss="${esc(g.id)}" class="px-2 py-1 rounded-lg text-[11px] font-semibold border transition hover:opacity-90" style="border-color: var(--accent, #22d3ee); color: var(--accent, #22d3ee); background: rgba(34,211,238,0.08);">📖 Glossar: ${esc(g.term)} →</button>`
            ).join('')}</div>`
          : '';
        appendMessage('assistant', `
          <div class="font-bold mb-1.5" style="color: var(--accent, #22d3ee)">⚖️ Vergleich: ${esc(left.title)} vs. ${esc(right.title)}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div class="p-2 rounded-xl border" style="background: rgba(15,23,42,0.45); border-color: var(--border, rgba(148,163,184,0.2));">
              <div class="font-semibold mb-0.5" style="color: var(--accent, #22d3ee)">${esc(left.title)}</div>
              <div class="text-[11px] opacity-90">${esc(left.body)}</div>
            </div>
            <div class="p-2 rounded-xl border" style="background: rgba(15,23,42,0.45); border-color: var(--border, rgba(148,163,184,0.2));">
              <div class="font-semibold mb-0.5" style="color: var(--accent, #22d3ee)">${esc(right.title)}</div>
              <div class="text-[11px] opacity-90">${esc(right.body)}</div>
            </div>
          </div>
          ${glossHtml}
        `);
        return;
      }
    }

    const res = searchAll(q);
    if (!res) {
      appendMessage('assistant', `
        <div class="font-semibold mb-1" style="color: var(--accent, #22d3ee)">Kein direkter Treffer</div>
        <div>Dazu habe ich im aktuellen Fach nichts Passendes gefunden. Versuch es mit einem kürzeren Stichwort (z. B. <em>2K</em>, <em>BEP</em>, <em>OZG</em>, <em>Fitts</em>, <em>Modulo</em>).</div>
      `);
      return;
    }

    const snippetHtml = res.snippet
      ? `<pre class="mt-2 p-2 rounded-lg text-[11px] font-mono overflow-x-auto border" style="background: rgba(15,23,42,0.55); border-color: var(--border, rgba(148,163,184,0.2)); white-space: pre-wrap;">${esc(res.snippet)}</pre>`
      : '';

    const glossHtml = res.glossaryLinks && res.glossaryLinks.length
      ? `<div class="mt-2 flex flex-wrap gap-1.5">${res.glossaryLinks.map(g =>
          `<button type="button" data-sa-gloss="${esc(g.id)}" class="px-2 py-1 rounded-lg text-[11px] font-semibold border transition hover:opacity-90" style="border-color: var(--accent, #22d3ee); color: var(--accent, #22d3ee); background: rgba(34,211,238,0.08);">📖 Glossar: ${esc(g.term)} →</button>`
        ).join('')}</div>`
      : '';

    appendMessage('assistant', `
      <div class="font-bold mb-1" style="color: var(--accent, #22d3ee)">${esc(res.title)}</div>
      <div>${esc(res.body)}</div>
      ${snippetHtml}
      ${glossHtml}
    `);
  }

  function syncSubject() {
    const subj = getActiveSubj();
    const label = subj ? (subj.shortTitle || subj.title || subj.id) : 'Study Hub';
    const subjId = subj ? subj.id : null;

    if (subtitleEl) {
      subtitleEl.textContent = `${label} · Einfache bis mittlere Fragen`;
    }
    if (chipsEl) {
      const chips = (subjId && SUBJECT_CHIPS[subjId]) ? SUBJECT_CHIPS[subjId] : DEFAULT_CHIPS;
      chipsEl.innerHTML = chips.map(q =>
        `<button type="button" data-sa-chip="${esc(q)}" class="text-left px-2.5 py-1 rounded-full text-[11px] border transition hover:opacity-90 truncate max-w-full" style="background: var(--bg-surface, #131a29); border-color: var(--border, rgba(148,163,184,0.25)); color: var(--text-primary, #cbd5e1);">${esc(q)}</button>`
      ).join('');
    }
    if (geminiPillEl) {
      const hash = (window.location.hash || '').toLowerCase();
      const view = (typeof state !== 'undefined' && state && typeof state.mainView === 'string'
        ? state.mainView
        : (typeof currentView === 'string' ? currentView : (window.activeView || ''))).toLowerCase();
      const pinnwandVisible = !!(document.getElementById('view-pinnwand') && !document.getElementById('view-pinnwand').classList.contains('hidden'));
      const studioVisible = !!(document.getElementById('view-studio') && !document.getElementById('view-studio').classList.contains('hidden'));
      const showGemini = pinnwandVisible || studioVisible ||
        hash.includes('pinnwand') || hash.includes('mci') || hash.includes('studio') ||
        view === 'pinnwand' || view === 'studio' ||
        view.includes('pinnwand') || view.includes('mci-studio') || view.includes('design-studio') ||
        !!document.querySelector('[data-view="pinnwand"].active, [data-view="mci-studio"].active');
      geminiPillEl.classList.toggle('hidden', !showGemini);
    }
  }

  function hideAutocomplete() {
    if (autocompleteEl) {
      autocompleteEl.innerHTML = '';
      autocompleteEl.classList.add('hidden');
    }
  }

  function updateAutocomplete(val) {
    if (!autocompleteEl) return;
    const q = String(val || '').trim().toLowerCase();
    if (q.length < 2 || typeof GLOSSARY_TERMS === 'undefined' || !Array.isArray(GLOSSARY_TERMS)) {
      hideAutocomplete();
      return;
    }
    const subj = getActiveSubj();
    const subjId = subj ? subj.id : null;
    const tokens = tokenize(q);
    const matches = GLOSSARY_TERMS
      .map(entry => {
        let s = scoreText(entry.term, tokens, q) * 3 + scoreText((entry.aliases || []).join(' '), tokens, q) * 2;
        if (subjId && entry.subjectId === subjId && s > 0) s *= 1.5;
        return { entry, s };
      })
      .filter(m => m.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 4);

    if (!matches.length) {
      hideAutocomplete();
      return;
    }
    autocompleteEl.innerHTML = matches.map(m =>
      `<button type="button" data-sa-ac="${esc(m.entry.term)}" class="px-2 py-1 rounded-full text-[11px] border transition hover:opacity-90 truncate max-w-full" style="background: rgba(34,211,238,0.08); border-color: var(--accent, #22d3ee); color: var(--accent, #22d3ee);">${esc(m.entry.term)}</button>`
    ).join('');
    autocompleteEl.classList.remove('hidden');
  }

  function open() {
    if (!initialized) init();
    isOpen = true;
    if (popupEl) popupEl.classList.remove('hidden');
    syncSubject();
    setTimeout(() => { if (inputEl) inputEl.focus(); }, 30);
  }

  function close() {
    isOpen = false;
    if (popupEl) popupEl.classList.add('hidden');
  }

  function toggle() {
    if (isOpen) close();
    else open();
  }

  function init() {
    if (initialized) {
      syncSubject();
      return;
    }
    initialized = true;

    rootEl = document.createElement('div');
    rootEl.id = 'smart-assistant-root';
    rootEl.className = 'fixed bottom-20 md:bottom-6 right-5 z-50 flex flex-col items-end gap-2.5';

    rootEl.innerHTML = `
      <div id="sa-popup" class="hidden w-[340px] sm:w-[390px] max-h-[520px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden" style="background: var(--bg-surface, #0f172a); border-color: var(--border, rgba(148,163,184,0.25));">
        <div class="px-3.5 py-2.5 border-b flex items-center justify-between gap-2" style="border-color: var(--border, rgba(148,163,184,0.2));">
          <div class="min-w-0">
            <div class="text-xs font-bold flex items-center gap-1.5" style="color: var(--accent, #22d3ee);">
              <span>💡</span><span>Smart-Assistent</span>
            </div>
            <div id="sa-subtitle" class="text-[11px] opacity-75 truncate" style="color: var(--text-muted, #94a3b8);">Study Hub · Einfache bis mittlere Fragen</div>
          </div>
          <button id="sa-close" type="button" aria-label="Schließen" class="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold opacity-75 hover:opacity-100 transition" style="color: var(--text-muted, #94a3b8);">×</button>
        </div>

        <div id="sa-messages" class="flex-1 overflow-y-auto p-3 space-y-2.5 min-h-[180px] max-h-[300px]">
          <div class="text-xs opacity-80 leading-relaxed" style="color: var(--text-muted, #94a3b8);">
            Stell mir eine kurze Frage zum aktuellen Fach oder klicke auf einen Vorschlag:
          </div>
        </div>

        <div id="sa-chips" class="px-3 pb-2 flex flex-wrap gap-1.5"></div>

        <div id="sa-gemini-wrap" class="hidden px-3 pb-2">
          <button id="sa-gemini-pill" type="button" class="px-2.5 py-1 rounded-full text-[11px] font-semibold border transition hover:opacity-90" style="background: rgba(168,85,247,0.12); border-color: rgba(168,85,247,0.45); color: #d8b4fe;">✨ Gemini-Plugin öffnen</button>
        </div>

        <div id="sa-autocomplete" class="hidden px-3 pb-1.5 flex flex-wrap gap-1.5"></div>

        <form id="sa-form" class="p-2.5 border-t flex items-center gap-2" style="border-color: var(--border, rgba(148,163,184,0.2));">
          <input id="sa-input" type="text" placeholder="Frage eingeben (z. B. 2K, BEP, OZG)..." class="flex-1 px-3 py-1.5 rounded-xl text-xs border outline-none" style="background: rgba(15,23,42,0.55); border-color: var(--border, rgba(148,163,184,0.25)); color: var(--text-primary, #f1f5f9);" />
          <button type="submit" class="px-3 py-1.5 rounded-xl text-xs font-bold transition hover:opacity-90 shrink-0" style="background: var(--accent, #22d3ee); color: #0b101b;">Fragen</button>
        </form>
      </div>

      <button id="sa-fab" type="button" title="Smart-Assistent (?)" aria-label="Smart-Assistent öffnen" class="w-12 h-12 rounded-full border shadow-xl flex items-center justify-center text-lg font-extrabold transition transform hover:scale-105" style="background: var(--bg-surface, #0f172a); border-color: var(--accent, #22d3ee); color: var(--accent, #22d3ee);">?</button>
    `;

    document.body.appendChild(rootEl);

    popupEl = document.getElementById('sa-popup');
    messagesEl = document.getElementById('sa-messages');
    inputEl = document.getElementById('sa-input');
    subtitleEl = document.getElementById('sa-subtitle');
    chipsEl = document.getElementById('sa-chips');
    autocompleteEl = document.getElementById('sa-autocomplete');
    geminiPillEl = document.getElementById('sa-gemini-wrap');

    document.getElementById('sa-fab').addEventListener('click', toggle);
    document.getElementById('sa-close').addEventListener('click', close);

    if (inputEl) {
      inputEl.addEventListener('input', (e) => updateAutocomplete(e.target.value));
    }

    const geminiBtn = document.getElementById('sa-gemini-pill');
    if (geminiBtn) {
      geminiBtn.addEventListener('click', () => {
        const pinnwandEl = document.getElementById('view-pinnwand');
        const hash = (window.location.hash || '').toLowerCase();
        const view = (typeof state !== 'undefined' && state && typeof state.mainView === 'string'
          ? state.mainView
          : (typeof currentView === 'string' ? currentView : (window.activeView || ''))).toLowerCase();
        const target = ((pinnwandEl && !pinnwandEl.classList.contains('hidden')) || view === 'pinnwand' || hash.includes('pinnwand'))
          ? 'pinnwand'
          : 'studio';
        if (window.GeminiBridge && typeof window.GeminiBridge.open === 'function') {
          window.GeminiBridge.open(target);
        }
      });
    }

    document.getElementById('sa-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (inputEl && inputEl.value.trim()) ask(inputEl.value);
    });

    rootEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-sa-chip]');
      if (chip) {
        ask(chip.dataset.saChip);
        return;
      }
      const acBtn = e.target.closest('[data-sa-ac]');
      if (acBtn) {
        ask(acBtn.dataset.saAc);
        return;
      }
      const glossBtn = e.target.closest('[data-sa-gloss]');
      if (glossBtn) {
        const id = glossBtn.dataset.saGloss;
        if (typeof GlossaryEngine !== 'undefined' && typeof GlossaryEngine.jumpToTerm === 'function') {
          close();
          GlossaryEngine.jumpToTerm(id);
        }
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) close();
    });

    syncSubject();
  }

  window.SmartAssistant = { init, toggle, open, close, ask, syncSubject };
})();
