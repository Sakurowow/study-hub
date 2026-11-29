/* =========================================================================
   CORE/FLASHCARDS-ENGINE.JS — CROSS-SUBJECT KARTEIKARTEN-HUB
   - Kombiniert frei beliebige Fächer & Themen in einem Lerndurchgang
     (z.B. Mathe: Logik & Mengen + BWL: Bilanz + GdI: IEEE-754)
   - Eigene Karteikarten erstellen & lokal speichern
   - Lernstatus (Gewusst / Nochmal), Mischen & Tastatursteuerung
   ========================================================================= */
const FlashcardsHub = (function () {
  const PROGRESS_KEY = 'study_hub_fc_progress_v8';
  const CUSTOM_KEY = 'study_hub_fc_custom_v8';

  let customCards = [];
  let progress = {}; // { cardId: 'known' | 'again' }

  // Selection state: Set of "subjectId::topic"
  const selectedTopics = new Set();
  let diffFilter = 'Alle';
  let statusFilter = 'all'; // 'all' | 'todo' | 'known'
  let sessionDeck = [];
  let sessionIdx = 0;
  let isFlipped = false;
  let inSession = false;

  function load() {
    try { progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch (e) { progress = {}; }
    try { customCards = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]'); } catch (e) { customCards = []; }
  }

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (e) {}
  }

  function saveCustom() {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(customCards)); } catch (e) {}
  }

  function getAllCards() {
    return [
      ...(typeof SOOP_FLASHCARDS !== 'undefined' ? SOOP_FLASHCARDS : []),
      ...(typeof GDI_FLASHCARDS !== 'undefined' ? GDI_FLASHCARDS : []),
      ...(typeof MATHE_FLASHCARDS !== 'undefined' ? MATHE_FLASHCARDS : []),
      ...(typeof BWL_FLASHCARDS !== 'undefined' ? BWL_FLASHCARDS : []),
      ...(typeof ContentSync !== 'undefined' ? ContentSync.getExtraFlashcards() : []),
      ...customCards,
    ];
  }

  function getGroupedTopics() {
    const groups = new Map();
    getAllCards().forEach(c => {
      if (!groups.has(c.subjectId)) {
        groups.set(c.subjectId, { subjectId: c.subjectId, subjectName: c.subjectName, topics: new Map() });
      }
      const g = groups.get(c.subjectId);
      g.topics.set(c.topic, (g.topics.get(c.topic) || 0) + 1);
    });
    return Array.from(groups.values());
  }

  function getMatchingCards() {
    return getAllCards().filter(c => {
      const key = `${c.subjectId}::${c.topic}`;
      if (selectedTopics.size > 0 && !selectedTopics.has(key)) return false;
      if (diffFilter !== 'Alle' && c.difficulty !== diffFilter) return false;
      const st = progress[c.id];
      if (statusFilter === 'todo' && st === 'known') return false;
      if (statusFilter === 'known' && st !== 'known') return false;
      return true;
    });
  }

  function toggleTopic(subjectId, topic) {
    const key = `${subjectId}::${topic}`;
    if (selectedTopics.has(key)) selectedTopics.delete(key);
    else selectedTopics.add(key);
    render();
  }

  function selectSubjectAll(subjectId) {
    const all = getAllCards().filter(c => c.subjectId === subjectId);
    const keys = Array.from(new Set(all.map(c => `${c.subjectId}::${c.topic}`)));
    const allSelected = keys.every(k => selectedTopics.has(k));
    keys.forEach(k => allSelected ? selectedTopics.delete(k) : selectedTopics.add(k));
    render();
  }

  function clearSelection() {
    selectedTopics.clear();
    render();
  }

  function setDiff(d) { diffFilter = d; render(); }
  function setStatusFilter(st) { statusFilter = st; render(); }

  function startSession(shuffle = true) {
    const cards = [...getMatchingCards()];
    if (cards.length === 0) {
      showToast('Keine Karten für diese Auswahl gefunden.', 'warn');
      return;
    }
    if (shuffle) {
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
    }
    sessionDeck = cards;
    sessionIdx = 0;
    isFlipped = false;
    inSession = true;
    render();
  }

  function exitSession() {
    inSession = false;
    render();
  }

  function flip() {
    if (!inSession) return;
    isFlipped = !isFlipped;
    renderSessionCard();
  }

  function rate(result) {
    if (!inSession || !sessionDeck[sessionIdx]) return;
    const card = sessionDeck[sessionIdx];
    progress[card.id] = result;
    saveProgress();
    if (result === 'again' && sessionDeck.length > 1) {
      // Re-insert later in current session for immediate practice
      const reinsertAt = Math.min(sessionDeck.length, sessionIdx + 4);
      sessionDeck.splice(reinsertAt, 0, card);
    }
    if (sessionIdx < sessionDeck.length - 1) {
      sessionIdx++;
      isFlipped = false;
      renderSessionCard();
    } else {
      showToast('🎉 Lerndurchgang abgeschlossen!', 'success');
      inSession = false;
      render();
    }
  }

  function step(delta) {
    if (!inSession || !sessionDeck.length) return;
    sessionIdx = (sessionIdx + delta + sessionDeck.length) % sessionDeck.length;
    isFlipped = false;
    renderSessionCard();
  }

  function createCustomCard() {
    const subjectId = document.getElementById('fc-new-subject').value;
    const subjNames = { 'soop-java': 'SOOP (Java)', gdi: 'Grundlagen der Informatik', mathe: 'Grundlagen der Mathematik', bwl: 'Betriebswirtschaftslehre' };
    const topic = document.getElementById('fc-new-topic').value.trim() || 'Eigene Karten';
    const difficulty = document.getElementById('fc-new-diff').value;
    const front = document.getElementById('fc-new-front').value.trim();
    const back = document.getElementById('fc-new-back').value.trim();
    if (!front || !back) {
      showToast('Bitte Vorder- und Rückseite ausfüllen.', 'error');
      return;
    }
    customCards.unshift({
      id: 'fc-custom-' + Date.now(),
      subjectId,
      subjectName: subjNames[subjectId] || subjectId,
      topic,
      difficulty,
      front,
      back,
      isCustom: true,
    });
    saveCustom();
    document.getElementById('fc-new-front').value = '';
    document.getElementById('fc-new-back').value = '';
    document.getElementById('fc-create-modal').classList.add('hidden');
    selectedTopics.add(`${subjectId}::${topic}`);
    render();
    showToast('✅ Eigene Karteikarte gespeichert!', 'success');
  }

  function renderSessionCard() {
    const card = sessionDeck[sessionIdx];
    if (!card) return;
    const pct = Math.round(((sessionIdx + 1) / sessionDeck.length) * 100);
    const diffBadge = { Leicht: 'bg-ide-green/15 text-ide-green border-ide-green/30', Mittel: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30', Schwer: 'bg-ide-red/15 text-ide-red border-ide-red/30' };

    document.getElementById('fc-session-panel').innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button onclick="FlashcardsHub.exitSession()" class="px-3 py-1.5 rounded-xl bg-ide-hover hover:bg-ide-border text-xs font-semibold border border-ide-border transition">← Themenauswahl</button>
        <div class="flex items-center gap-3 text-xs font-mono text-ide-muted">
          <span>Karte <strong class="text-white">${sessionIdx + 1}</strong> / ${sessionDeck.length}</span>
          <div class="w-32 h-2 rounded-full bg-ide-bg border border-ide-border overflow-hidden">
            <div class="h-full bg-ide-blue transition-all" style="width:${pct}%"></div>
          </div>
        </div>
      </div>

      <div onclick="FlashcardsHub.flip()"
        class="cursor-pointer select-none rounded-3xl bg-ide-surface border ${isFlipped ? 'border-ide-green/60' : 'border-ide-blue/50'} p-8 sm:p-12 min-h-[290px] flex flex-col justify-between shadow-2xl transition hover:border-ide-blue">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-ide-elevated border border-ide-border text-ide-blue">${escapeHtml(card.subjectName)}</span>
            <span class="text-xs text-ide-muted">${escapeHtml(card.topic)}</span>
          </div>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold border ${diffBadge[card.difficulty] || diffBadge.Mittel}">${card.difficulty}</span>
        </div>

        <div class="my-6 text-center space-y-4">
          <div class="text-[11px] uppercase tracking-widest font-semibold ${isFlipped ? 'text-ide-green' : 'text-ide-blue'}">
            ${isFlipped ? 'Antwort / Erklärung' : 'Frage (Klicken oder Leertaste zum Umdrehen)'}
          </div>
          <div class="text-base sm:text-xl font-semibold text-white leading-relaxed max-w-2xl mx-auto">
            ${GlossaryEngine.annotateText(isFlipped ? card.back : card.front)}
          </div>
        </div>

        <div class="text-center text-[11px] text-ide-muted">
          ${isFlipped ? 'Bewerte dein Wissen unten (Taste 1 = Nochmal · Taste 2 = Gewusst)' : 'Tipp: Halte Strg gedrückt, um Fachbegriffe direkt zu erklären'}
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex gap-2">
          <button onclick="FlashcardsHub.step(-1)" class="px-3.5 py-2 rounded-xl bg-ide-surface hover:bg-ide-hover border border-ide-border text-xs font-semibold transition">← Zurück</button>
          <button onclick="FlashcardsHub.flip()" class="px-4 py-2 rounded-xl bg-ide-blue/20 hover:bg-ide-blue/30 text-ide-blue border border-ide-blue/40 text-xs font-bold transition">🔄 Umdrehen</button>
          <button onclick="FlashcardsHub.step(1)" class="px-3.5 py-2 rounded-xl bg-ide-surface hover:bg-ide-hover border border-ide-border text-xs font-semibold transition">Weiter →</button>
        </div>
        <div class="flex gap-2">
          <button onclick="FlashcardsHub.rate('again')" class="px-4 py-2 rounded-xl bg-ide-red/15 hover:bg-ide-red/25 text-ide-red border border-ide-red/40 text-xs font-bold transition">🔁 Nochmal (1)</button>
          <button onclick="FlashcardsHub.rate('known')" class="px-4 py-2 rounded-xl bg-ide-green hover:bg-green-400 text-ide-bg text-xs font-bold transition">✅ Gewusst (2)</button>
        </div>
      </div>
    `;
  }

  function render() {
    const setupEl = document.getElementById('fc-setup-panel');
    const sessEl = document.getElementById('fc-session-panel');
    if (!setupEl || !sessEl) return;

    setupEl.classList.toggle('hidden', inSession);
    sessEl.classList.toggle('hidden', !inSession);

    if (inSession) {
      renderSessionCard();
      return;
    }

    const allCards = getAllCards();
    const knownTotal = allCards.filter(c => progress[c.id] === 'known').length;
    const matching = getMatchingCards();

    const statsEl = document.getElementById('fc-global-stats');
    if (statsEl) statsEl.textContent = `${knownTotal} / ${allCards.length} gewusst`;

    const matchEl = document.getElementById('fc-match-count');
    if (matchEl) matchEl.textContent = `${matching.length} Karten im Mix`;

    // Diff & Status filters
    document.getElementById('fc-diff-filters').innerHTML = ['Alle', 'Leicht', 'Mittel', 'Schwer'].map(d => `
      <button onclick="FlashcardsHub.setDiff('${d}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
        diffFilter === d ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
      }">${d}</button>`).join('');

    document.getElementById('fc-status-filters').innerHTML = [
      ['all', 'Alle'], ['todo', 'Noch offen'], ['known', 'Gewusst']
    ].map(([id, lbl]) => `
      <button onclick="FlashcardsHub.setStatusFilter('${id}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
        statusFilter === id ? 'bg-ide-purple/20 text-ide-purple border-ide-purple/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
      }">${lbl}</button>`).join('');

    // Cross-subject topic matrix
    const groups = getGroupedTopics();
    document.getElementById('fc-topic-builder').innerHTML = groups.map(g => {
      const topicEntries = Array.from(g.topics.entries());
      const selCount = topicEntries.filter(([t]) => selectedTopics.has(`${g.subjectId}::${t}`)).length;
      return `
        <div class="rounded-2xl bg-ide-surface border border-ide-border p-4 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-sm font-bold text-white">${escapeHtml(g.subjectName)}</h4>
            <button onclick="FlashcardsHub.selectSubjectAll('${g.subjectId}')" class="text-[11px] font-semibold text-ide-blue hover:underline">
              ${selCount === topicEntries.length ? 'Alle abwählen' : 'Alle wählen'}
            </button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${topicEntries.map(([topic, count]) => {
              const active = selectedTopics.has(`${g.subjectId}::${topic}`);
              return `
                <button onclick="FlashcardsHub.toggleTopic('${g.subjectId}', '${topic.replace(/'/g, "\\'")}')"
                  class="px-2.5 py-1.5 rounded-xl text-xs border transition flex items-center gap-1.5 ${
                    active ? 'bg-ide-blue/20 text-white border-ide-blue font-semibold' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
                  }">
                  <span>${active ? '✓' : '+'}</span>
                  <span>${escapeHtml(topic)}</span>
                  <span class="font-mono text-[10px] opacity-75">${count}</span>
                </button>`;
            }).join('')}
          </div>
        </div>`;
    }).join('');
  }

  function init() {
    load();
    window.addEventListener('keydown', (e) => {
      if (!inSession || document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') { e.preventDefault(); flip(); }
      else if (e.key === '1') { e.preventDefault(); rate('again'); }
      else if (e.key === '2') { e.preventDefault(); rate('known'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  return {
    init, render, toggleTopic, selectSubjectAll, clearSelection,
    setDiff, setStatusFilter, startSession, exitSession, flip, rate, step, createCustomCard
  };
})();
