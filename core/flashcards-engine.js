/* =========================================================================
   CORE/FLASHCARDS-ENGINE.JS — CROSS-SUBJECT KARTEIKARTEN-HUB (ALLE FÄCHER)
   - SM-2 Spaced Repetition synced via ProfileEngine / Firebase
   - Sammelt Karten dynamisch über SubjectRegistry + Fallback-Globals + Sync + Custom
   - Kombiniert frei beliebige Fächer & Themen in einem Lerndurchgang
   - practiceTopics / openForTopic für 1-Klick-Sprung aus Berichten & Themen
   - Eigene Karteikarten erstellen & lokal speichern (v8-Fortschritt nahtlos migriert)
   ========================================================================= */
const FlashcardsHub = (function () {
  const PROGRESS_KEY = 'study_hub_fc_progress_v8';
  const CUSTOM_KEY = 'study_hub_fc_custom_v8';
  const STACK_KEY = 'study_hub_fc_stack_v1';
  const DAY_MS = 24 * 60 * 60 * 1000;

  let customCards = [];
  let progress = {}; // { cardId: { repetitions, interval, easeFactor, nextReviewAt, known, seen } }
  const activeTopics = new Set(); // Opt-in SM-2 stack: "subjectId::topic"
  let newPerDay = 20; // 10 | 20 | 30 | 0 (0 = Alle)
  let newSeenToday = { date: '', count: 0 };
  let stackManagerOpen = null; // null = auto (open if activeTopics.size === 0)

  // Selection & filter state: Set of "subjectId::topic"
  const selectedTopics = new Set();
  let diffFilter = 'Alle';
  let statusFilter = 'all'; // 'all' | 'due' | 'todo' | 'known'
  let sessionMode = 'sm2'; // 'sm2' (Fällige zuerst) | 'shuffle' (Alle mischen)
  let searchQuery = '';
  let sessionDeck = [];
  let sessionIdx = 0;
  let isFlipped = false;
  let inSession = false;
  let sessionCompleted = false;
  let sessionStats = { totalRated: 0, correctCount: 0, wrongCards: [], xpEarned: 0, streak: 0, bestStreak: 0 };

  function resetSessionStats() {
    sessionStats = { totalRated: 0, correctCount: 0, wrongCards: [], xpEarned: 0, streak: 0, bestStreak: 0 };
  }

  function formatCardContent(text) {
    const raw = String(text ?? '');
    const placeholders = [];
    const withPlaceholders = raw
      .replace(/\\\(([\s\S]*?)\\\)|\$([^\n$]+?)\$/g, (match, parenExpr, dollarExpr) => {
        const expr = (parenExpr !== undefined ? parenExpr : dollarExpr).trim();
        const idx = placeholders.length;
        if (typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function') {
          try {
            placeholders.push(window.katex.renderToString(expr, { throwOnError: false, displayMode: false }));
          } catch {
            placeholders.push(escapeHtml(match));
          }
        } else {
          placeholders.push(escapeHtml(match));
        }
        return `@@KATEX_${idx}@@`;
      });
    const annotated = typeof GlossaryEngine !== 'undefined' && typeof GlossaryEngine.annotateText === 'function'
      ? GlossaryEngine.annotateText(withPlaceholders)
      : escapeHtml(withPlaceholders);
    return annotated.replace(/@@KATEX_(\d+)@@/g, (_, i) => placeholders[Number(i)] || '');
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function createDefaultEntry() {
    return {
      repetitions: 0,
      interval: 0,
      easeFactor: 2.5,
      nextReviewAt: 0,
      known: false,
      seen: 0,
    };
  }

  function normalizeEntry(raw) {
    if (!raw) return createDefaultEntry();
    if (raw === 'known') {
      return { repetitions: 1, interval: 1, easeFactor: 2.5, nextReviewAt: 0, known: true, seen: 1 };
    }
    if (raw === 'again') {
      return { repetitions: 0, interval: 0, easeFactor: 2.5, nextReviewAt: 0, known: false, seen: 1 };
    }
    if (typeof raw === 'object') {
      const legacyKnownOnly = raw.known === true && raw.repetitions === undefined && raw.interval === undefined;
      if (legacyKnownOnly) {
        return {
          repetitions: 1,
          interval: 1,
          easeFactor: Number.isFinite(raw.easeFactor) ? raw.easeFactor : 2.5,
          nextReviewAt: Number.isFinite(raw.nextReviewAt) ? raw.nextReviewAt : 0,
          known: true,
          seen: Number.isFinite(raw.seen) ? raw.seen : 1,
        };
      }
      const rep = Number.isFinite(raw.repetitions) ? raw.repetitions : (raw.known ? 1 : 0);
      const iv = Number.isFinite(raw.interval) ? raw.interval : (raw.known ? 1 : 0);
      const ef = Number.isFinite(raw.easeFactor) ? Math.max(1.3, raw.easeFactor) : 2.5;
      const next = Number.isFinite(raw.nextReviewAt) ? raw.nextReviewAt : 0;
      const known = typeof raw.known === 'boolean' ? raw.known : rep >= 1;
      const seen = Number.isFinite(raw.seen) ? raw.seen : (rep > 0 ? rep : 0);
      return { repetitions: rep, interval: iv, easeFactor: ef, nextReviewAt: next, known, seen };
    }
    return createDefaultEntry();
  }

  function migrateProgressMap(map) {
    const out = {};
    if (!map || typeof map !== 'object') return out;
    for (const [id, val] of Object.entries(map)) {
      out[id] = normalizeEntry(val);
    }
    return out;
  }

  function getEntry(cardId) {
    return normalizeEntry(progress[cardId]);
  }

  function isCardDue(cardId, now = Date.now()) {
    const entry = getEntry(cardId);
    return !entry.nextReviewAt || entry.nextReviewAt <= now;
  }

  function isCardKnown(cardId) {
    return Boolean(getEntry(cardId).known);
  }

  function sm2Schedule(entry, quality) {
    const e = normalizeEntry(entry);
    const rep = e.repetitions || 0;
    const prevInterval = e.interval || 0;
    const ef = e.easeFactor || 2.5;
    const now = Date.now();
    const seen = (e.seen || 0) + 1;

    if (quality === 1) {
      return {
        repetitions: 0,
        interval: 1,
        easeFactor: round2(Math.max(1.3, ef - 0.2)),
        nextReviewAt: now + DAY_MS,
        known: false,
        seen,
      };
    }

    if (quality === 3) {
      const nextRep = Math.max(1, rep);
      const nextInterval = rep <= 1 ? 1 : Math.max(1, Math.round(prevInterval * 0.8));
      return {
        repetitions: nextRep,
        interval: nextInterval,
        easeFactor: round2(Math.max(1.3, ef - 0.14)),
        nextReviewAt: now + nextInterval * DAY_MS,
        known: false,
        seen,
      };
    }

    if (quality === 5) {
      const nextInterval = rep === 0
        ? 2
        : (rep === 1 ? 8 : Math.max(1, Math.round(prevInterval * ef * 1.25)));
      return {
        repetitions: rep + 1,
        interval: nextInterval,
        easeFactor: round2(ef + 0.1),
        nextReviewAt: now + nextInterval * DAY_MS,
        known: true,
        seen,
      };
    }

    // Default / Quality 4 (Gut): Standard SM-2
    const nextInterval = rep === 0
      ? 1
      : (rep === 1 ? 6 : Math.max(1, Math.round(prevInterval * ef)));
    return {
      repetitions: rep + 1,
      interval: nextInterval,
      easeFactor: round2(ef),
      nextReviewAt: now + nextInterval * DAY_MS,
      known: true,
      seen,
    };
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function load() {
    activeTopics.clear();
    newPerDay = 20;
    newSeenToday = { date: todayKey(), count: 0 };
    if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile && ProfileEngine.getActiveProfile()) {
      const data = ProfileEngine.getProfileData();
      const rawProgress = (data && data.fcProgress && typeof data.fcProgress === 'object') ? data.fcProgress : {};
      progress = migrateProgressMap(rawProgress);
      customCards = (data && Array.isArray(data.fcCustom)) ? [...data.fcCustom] : [];
      if (data && Array.isArray(data.activeFlashcardTopics)) {
        data.activeFlashcardTopics.forEach(k => activeTopics.add(k));
      }
      if (data && typeof data.fcNewPerDay === 'number') newPerDay = data.fcNewPerDay;
      if (data && data.fcNewSeenToday && data.fcNewSeenToday.date === todayKey()) {
        newSeenToday = { date: todayKey(), count: Number(data.fcNewSeenToday.count) || 0 };
      }
      return;
    }
    try {
      progress = migrateProgressMap(JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'));
    } catch (e) {
      progress = {};
    }
    try {
      customCards = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]');
    } catch (e) {
      customCards = [];
    }
    try {
      const st = JSON.parse(localStorage.getItem(STACK_KEY) || '{}');
      if (Array.isArray(st.activeFlashcardTopics)) st.activeFlashcardTopics.forEach(k => activeTopics.add(k));
      if (typeof st.fcNewPerDay === 'number') newPerDay = st.fcNewPerDay;
      if (st.fcNewSeenToday && st.fcNewSeenToday.date === todayKey()) newSeenToday = st.fcNewSeenToday;
    } catch (e) {}
  }

  function saveStackPrefs() {
    const payload = {
      activeFlashcardTopics: Array.from(activeTopics),
      fcNewPerDay: newPerDay,
      fcNewSeenToday: newSeenToday,
    };
    if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile && ProfileEngine.getActiveProfile()) {
      ProfileEngine.saveProfileData(payload);
    }
    try { localStorage.setItem(STACK_KEY, JSON.stringify(payload)); } catch (e) {}
  }

  function saveProgress() {
    if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile && ProfileEngine.getActiveProfile()) {
      ProfileEngine.saveProfileData({ fcProgress: progress });
    }
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (e) {}
  }

  function saveCustom() {
    if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile && ProfileEngine.getActiveProfile()) {
      ProfileEngine.saveProfileData({ fcCustom: customCards });
    }
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(customCards)); } catch (e) {}
  }

  function reloadFromProfile() {
    inSession = false;
    load();
    render();
  }

  function getAllCards() {
    const registryCards = (typeof SubjectRegistry !== 'undefined')
      ? SubjectRegistry.getAll().flatMap(s => (typeof s.getFlashcards === 'function' ? (s.getFlashcards() || []) : []))
      : [];

    const fallbackGlobals = [
      ...(typeof SOOP_FLASHCARDS !== 'undefined' ? SOOP_FLASHCARDS : []),
      ...(typeof GDI_FLASHCARDS !== 'undefined' ? GDI_FLASHCARDS : []),
      ...(typeof MATHE_FLASHCARDS !== 'undefined' ? MATHE_FLASHCARDS : []),
      ...(typeof BWL_FLASHCARDS !== 'undefined' ? BWL_FLASHCARDS : []),
      ...(typeof EGOV_FLASHCARDS !== 'undefined' ? EGOV_FLASHCARDS : []),
      ...(typeof MCI_FLASHCARDS !== 'undefined' ? MCI_FLASHCARDS : []),
    ];

    const extra = typeof ContentSync !== 'undefined' ? ContentSync.getExtraFlashcards() : [];
    const combined = [...registryCards, ...fallbackGlobals, ...extra, ...customCards];

    // Deduplicate by card id while preserving order
    const seen = new Set();
    const out = [];
    for (const c of combined) {
      if (!c || !c.id) continue;
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      if (!c.subjectName && typeof SubjectRegistry !== 'undefined') {
        c.subjectName = SubjectRegistry.getName(c.subjectId);
      }
      out.push(c);
    }
    return out;
  }

  function hasActiveStack() {
    return activeTopics.size > 0;
  }

  function getDueSummary(subjectId = 'all') {
    const now = Date.now();
    if (activeTopics.size === 0) {
      return { hasActiveStack: false, activeTopicCount: 0, dueReviews: 0, newAvailable: 0, dueTotal: 0 };
    }
    const cards = getAllCards();
    let dueReviews = 0;
    let newPool = 0;
    for (const c of cards) {
      if (subjectId && subjectId !== 'all' && c.subjectId !== subjectId) continue;
      if (!activeTopics.has(`${c.subjectId}::${c.topic}`)) continue;
      const e = getEntry(c.id);
      if (e.repetitions === 0 && e.seen === 0) {
        newPool++;
      } else if (!e.nextReviewAt || e.nextReviewAt <= now) {
        dueReviews++;
      }
    }
    const seenCount = newSeenToday.date === todayKey() ? newSeenToday.count : 0;
    const remLimit = newPerDay === 0 ? newPool : Math.max(0, newPerDay - seenCount);
    const newAvailable = Math.min(newPool, remLimit);
    return {
      hasActiveStack: true,
      activeTopicCount: activeTopics.size,
      dueReviews,
      newAvailable,
      dueTotal: dueReviews + newAvailable,
    };
  }

  function getDueCount(subjectId = 'all') {
    return getDueSummary(subjectId).dueTotal;
  }

  function getGroupedTopics() {
    const groups = new Map();
    if (typeof SubjectRegistry !== 'undefined') {
      SubjectRegistry.getAll().forEach(s => {
        groups.set(s.id, { subjectId: s.id, subjectName: s.name, icon: s.icon || '📘', topics: new Map() });
      });
    }
    getAllCards().forEach(c => {
      if (!groups.has(c.subjectId)) {
        const icon = typeof SubjectRegistry !== 'undefined' ? SubjectRegistry.getIcon(c.subjectId) : '📘';
        groups.set(c.subjectId, {
          subjectId: c.subjectId,
          subjectName: c.subjectName || (typeof SubjectRegistry !== 'undefined' ? SubjectRegistry.getName(c.subjectId) : c.subjectId),
          icon,
          topics: new Map(),
        });
      }
      const g = groups.get(c.subjectId);
      const topic = c.topic || 'Allgemein';
      g.topics.set(topic, (g.topics.get(topic) || 0) + 1);
    });
    return Array.from(groups.values()).filter(g => g.topics.size > 0);
  }

  function matchesQuery(card, qNorm) {
    if (!qNorm) return true;
    const haystack = normTopic(`${card.topic || ''} ${card.front || ''} ${card.back || ''} ${card.subjectName || ''}`);
    if (haystack.includes(qNorm)) return true;
    const words = qNorm.split(' ').filter(w => w.length >= 3);
    if (!words.length) return false;
    return words.every(w => haystack.includes(w));
  }

  function getMatchingCards() {
    const now = Date.now();
    const qNorm = normTopic(searchQuery);
    return getAllCards().filter(c => {
      const key = `${c.subjectId}::${c.topic || 'Allgemein'}`;
      if (selectedTopics.size > 0 && !selectedTopics.has(key)) return false;
      if (diffFilter !== 'Alle' && c.difficulty !== diffFilter) return false;
      if (qNorm && !matchesQuery(c, qNorm)) return false;
      if (statusFilter === 'due' && !isCardDue(c.id, now)) return false;
      if (statusFilter === 'todo' && isCardKnown(c.id)) return false;
      if (statusFilter === 'known' && !isCardKnown(c.id)) return false;
      return true;
    });
  }

  function populateNewCardSubjectSelect() {
    const sel = document.getElementById('fc-new-subject');
    if (!sel || typeof SubjectRegistry === 'undefined') return;
    const all = SubjectRegistry.getAll();
    if (!all.length) return;
    const prev = sel.value;
    const activeId = SubjectRegistry.getActive()?.id;
    sel.innerHTML = all.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml((s.icon ? s.icon + ' ' : '') + s.name)}</option>`).join('');
    if (prev && all.some(s => s.id === prev)) sel.value = prev;
    else if (activeId && all.some(s => s.id === activeId)) sel.value = activeId;
  }

  function toggleTopic(subjectId, topic) {
    const key = `${subjectId}::${topic}`;
    if (selectedTopics.has(key)) selectedTopics.delete(key);
    else selectedTopics.add(key);
    render();
  }

  function selectSubjectAll(subjectId) {
    const all = getAllCards().filter(c => c.subjectId === subjectId);
    const keys = Array.from(new Set(all.map(c => `${c.subjectId}::${c.topic || 'Allgemein'}`)));
    const allSelected = keys.length > 0 && keys.every(k => selectedTopics.has(k));
    keys.forEach(k => allSelected ? selectedTopics.delete(k) : selectedTopics.add(k));
    render();
  }

  function clearSelection() {
    selectedTopics.clear();
    searchQuery = '';
    diffFilter = 'Alle';
    statusFilter = 'all';
    render();
  }

  function setDiff(d) { diffFilter = d; render(); }
  function setStatusFilter(st) { statusFilter = st; render(); }
  function setSessionMode(mode) {
    sessionMode = mode === 'shuffle' ? 'shuffle' : 'sm2';
    render();
  }
  function setSearchQuery(q) {
    searchQuery = String(q || '');
    render();
  }

  function normTopic(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function openForTopic(subjectId, topicQuery) {
    inSession = false;
    selectedTopics.clear();
    diffFilter = 'Alle';
    statusFilter = 'all';
    searchQuery = String(topicQuery || '').trim();

    if (subjectId && subjectId !== 'all') {
      const subjCards = getAllCards().filter(c => c.subjectId === subjectId);
      const topics = Array.from(new Set(subjCards.map(c => c.topic || 'Allgemein')));
      topics.forEach(t => selectedTopics.add(`${subjectId}::${t}`));
    }

    if (typeof switchMainView === 'function') {
      switchMainView('flashcards');
    } else {
      render();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function practiceTopics(subjectId, topics) {
    inSession = false;
    selectedTopics.clear();
    diffFilter = 'Alle';
    statusFilter = 'all';
    searchQuery = '';

    const subjCards = getAllCards().filter(c => !subjectId || c.subjectId === subjectId);
    const availableTopics = Array.from(new Set(subjCards.map(c => c.topic || 'Allgemein')));
    const wanted = (Array.isArray(topics) ? topics : []).map(normTopic).filter(Boolean);

    let matched = [];
    if (wanted.length > 0) {
      matched = availableTopics.filter(t => {
        const nt = normTopic(t);
        const tWords = nt.split(' ').filter(w => w.length >= 3);
        return wanted.some(w => {
          if (nt.includes(w) || w.includes(nt)) return true;
          const wWords = w.split(' ').filter(x => x.length >= 3);
          return wWords.some(ww => tWords.some(tw => tw.includes(ww) || ww.includes(tw)));
        });
      });
    }

    const finalTopics = matched.length > 0 ? matched : availableTopics;
    const sid = subjectId || (subjCards[0]?.subjectId);
    finalTopics.forEach(t => {
      if (sid) selectedTopics.add(`${sid}::${t}`);
    });

    if (typeof switchMainView === 'function') {
      switchMainView('flashcards');
    } else {
      render();
    }

    const matchCount = getMatchingCards().length;
    if (typeof showToast === 'function') {
      const label = matched.length > 0
        ? `🗂️ ${matched.length} schwache Themen (${matchCount} Karten) vorausgewählt — klicke „Mix starten“!`
        : `🗂️ Alle Themen für ${typeof SubjectRegistry !== 'undefined' ? SubjectRegistry.getShortName(sid) : sid} (${matchCount} Karten) ausgewählt!`;
      showToast(label, 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getSubjectExamTs(subjectId) {
    if (typeof SubjectRegistry !== 'undefined' && typeof SubjectRegistry.get === 'function') {
      const subj = SubjectRegistry.get(subjectId);
      if (subj && subj.examDate) {
        const ts = Date.parse(subj.examDate);
        if (Number.isFinite(ts)) return ts;
      }
    }
    return Number.MAX_SAFE_INTEGER;
  }

  function startSession(shuffle = true) {
    let cards = [...getMatchingCards()];

    if (sessionMode === 'sm2' && selectedTopics.size === 0) {
      if (activeTopics.size === 0) {
        showToast('Noch kein Lernstapel gewählt — aktiviere oben Themen oder nutze Alle.', 'warn');
        return;
      }
      cards = cards.filter(c => activeTopics.has(`${c.subjectId}::${c.topic}`));
      const now = Date.now();
      const overdue = [];
      const unseen = [];
      for (const c of cards) {
        const entry = getEntry(c.id);
        if (entry.repetitions === 0 && entry.seen === 0) unseen.push(c);
        else if (!entry.nextReviewAt || entry.nextReviewAt <= now) overdue.push(c);
      }
      overdue.sort((a, b) => getEntry(a.id).nextReviewAt - getEntry(b.id).nextReviewAt);
      if (shuffle) shuffleArray(unseen);
      const seenCount = newSeenToday.date === todayKey() ? newSeenToday.count : 0;
      const limit = newPerDay === 0 ? unseen.length : Math.max(0, newPerDay - seenCount);
      sessionDeck = [...overdue, ...unseen.slice(0, limit)];
      if (sessionDeck.length === 0) {
        showToast('Alle fälligen Karten für heute erledigt!', 'success');
        return;
      }
    } else if (sessionMode === 'weak') {
      cards = cards.filter(c => {
        const e = getEntry(c.id);
        return e.seen > 0 && (!e.known || e.easeFactor < 2.2);
      });
      if (cards.length === 0) {
        showToast('Keine Schwachstellen gefunden — stark!', 'success');
        return;
      }
      cards.sort((a, b) => {
        const ea = getEntry(a.id);
        const eb = getEntry(b.id);
        if (ea.easeFactor !== eb.easeFactor) return ea.easeFactor - eb.easeFactor;
        return ea.repetitions - eb.repetitions;
      });
      sessionDeck = cards;
    } else if (sessionMode === 'exam') {
      if (cards.length === 0) {
        showToast('Keine Karten für diese Auswahl gefunden.', 'warn');
        return;
      }
      const now = Date.now();
      cards.sort((a, b) => {
        const ta = getSubjectExamTs(a.subjectId);
        const tb = getSubjectExamTs(b.subjectId);
        if (ta !== tb) return ta - tb;
        const da = isCardDue(a.id, now) ? 0 : 1;
        const db = isCardDue(b.id, now) ? 0 : 1;
        return da - db;
      });
      sessionDeck = cards;
    } else {
      if (cards.length === 0) {
        showToast('Keine Karten für diese Auswahl gefunden.', 'warn');
        return;
      }
      sessionDeck = shuffle ? shuffleArray(cards) : cards;
    }

    sessionIdx = 0;
    isFlipped = false;
    sessionCompleted = false;
    resetSessionStats();
    inSession = true;
    render();
  }

  function retryWrongCards() {
    if (!sessionStats.wrongCards.length) return;
    sessionDeck = shuffleArray([...sessionStats.wrongCards]);
    sessionIdx = 0;
    isFlipped = false;
    sessionCompleted = false;
    resetSessionStats();
    inSession = true;
    render();
  }

  function exitSession() {
    inSession = false;
    sessionCompleted = false;
    render();
  }

  function flip() {
    if (!inSession) return;
    isFlipped = !isFlipped;
    renderSessionCard();
  }

  function rate(qualityOrLegacy) {
    if (!inSession || !sessionDeck[sessionIdx]) return;
    let quality = qualityOrLegacy;
    if (qualityOrLegacy === 'again') quality = 1;
    else if (qualityOrLegacy === 'known') quality = 4;
    quality = Number(quality);
    if (![1, 3, 4, 5].includes(quality)) quality = 4;

    const card = sessionDeck[sessionIdx];
    const prevEntry = getEntry(card.id);
    if (prevEntry.repetitions === 0 && prevEntry.seen === 0) {
      if (newSeenToday.date !== todayKey()) newSeenToday = { date: todayKey(), count: 0 };
      newSeenToday.count++;
      saveStackPrefs();
    }
    progress[card.id] = sm2Schedule(progress[card.id], quality);
    saveProgress();

    sessionStats.totalRated++;
    if (quality >= 4) {
      sessionStats.correctCount++;
      sessionStats.streak++;
      if (sessionStats.streak > sessionStats.bestStreak) sessionStats.bestStreak = sessionStats.streak;
      sessionStats.xpEarned += quality === 5 ? 15 : 10;
    } else if (quality === 3) {
      sessionStats.streak = 0;
      sessionStats.xpEarned += 5;
    } else {
      sessionStats.streak = 0;
      sessionStats.xpEarned += 2;
      if (!sessionStats.wrongCards.some(c => c.id === card.id)) {
        sessionStats.wrongCards.push(card);
      }
      // Re-queue card at the end of the current session
      sessionDeck.push(card);
    }

    if (sessionIdx < sessionDeck.length - 1) {
      sessionIdx++;
      isFlipped = false;
      renderSessionCard();
    } else {
      showToast('🎉 Lerndurchgang abgeschlossen!', 'success');
      sessionCompleted = true;
      renderSessionSummary();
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
    const subjectName = typeof SubjectRegistry !== 'undefined' ? SubjectRegistry.getName(subjectId) : subjectId;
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
      subjectName,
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
    const diffBadge = {
      Leicht: 'bg-ide-green/15 text-ide-green border-ide-green/30',
      Mittel: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30',
      Schwer: 'bg-ide-red/15 text-ide-red border-ide-red/30',
    };

    const entry = getEntry(card.id);
    const prevUnsicher = sm2Schedule(entry, 3).interval;
    const prevGut = sm2Schedule(entry, 4).interval;
    const prevSicher = sm2Schedule(entry, 5).interval;
    const sm2Meta = entry.seen > 0
      ? `SM-2 · Intervall ${entry.interval}d · EF ${entry.easeFactor.toFixed(2)}`
      : 'SM-2 · Neue Karte';

    const kbdCls = 'px-1.5 py-0.5 rounded bg-ide-bg/80 border border-ide-border text-[10px] font-mono text-ide-muted';
    const ratingHtml = isFlipped ? `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
        <button onclick="FlashcardsHub.rate(1)" class="px-3 py-2.5 rounded-xl bg-ide-red/15 hover:bg-ide-red/25 text-ide-red border border-ide-red/40 text-xs font-bold transition flex flex-col items-center gap-1">
          <span class="flex items-center gap-1.5"><span>Nochmal</span><kbd class="${kbdCls}">1</kbd></span>
          <span class="text-[10px] font-mono opacity-80">Session</span>
        </button>
        <button onclick="FlashcardsHub.rate(3)" class="px-3 py-2.5 rounded-xl bg-ide-yellow/15 hover:bg-ide-yellow/25 text-ide-yellow border border-ide-yellow/40 text-xs font-bold transition flex flex-col items-center gap-1">
          <span class="flex items-center gap-1.5"><span>Schwer</span><kbd class="${kbdCls}">2</kbd></span>
          <span class="text-[10px] font-mono opacity-80">${prevUnsicher}d</span>
        </button>
        <button onclick="FlashcardsHub.rate(4)" class="px-3 py-2.5 rounded-xl bg-ide-blue/15 hover:bg-ide-blue/25 text-ide-blue border border-ide-blue/40 text-xs font-bold transition flex flex-col items-center gap-1">
          <span class="flex items-center gap-1.5"><span>Gut</span><kbd class="${kbdCls}">3</kbd></span>
          <span class="text-[10px] font-mono opacity-80">${prevGut}d</span>
        </button>
        <button onclick="FlashcardsHub.rate(5)" class="px-3 py-2.5 rounded-xl bg-ide-green/20 hover:bg-ide-green/30 text-ide-green border border-ide-green/40 text-xs font-bold transition flex flex-col items-center gap-1">
          <span class="flex items-center gap-1.5"><span>Einfach</span><kbd class="${kbdCls}">4</kbd></span>
          <span class="text-[10px] font-mono opacity-80">${prevSicher}d</span>
        </button>
      </div>
    ` : `
      <div class="flex justify-center w-full">
        <button onclick="FlashcardsHub.flip()" class="px-6 py-2.5 rounded-xl bg-ide-blue hover:bg-ide-purple text-white text-xs font-bold transition shadow-lg flex items-center gap-2">
          <span>🔄 Antwort anzeigen</span>
          <kbd class="px-1.5 py-0.5 rounded bg-black/25 border border-white/20 text-[10px] font-mono">Space</kbd>
        </button>
      </div>
    `;

    document.getElementById('fc-session-panel').innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button onclick="FlashcardsHub.exitSession()" class="px-3 py-1.5 rounded-xl bg-ide-hover hover:bg-ide-border text-xs font-semibold border border-ide-border transition">← Themenauswahl</button>
        <div class="flex items-center gap-3 text-xs font-mono text-ide-muted">
          <span class="hidden sm:inline text-[11px]">${sm2Meta}</span>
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
            <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-ide-elevated border border-ide-border text-ide-blue">${escapeHtml(card.subjectName || card.subjectId)}</span>
            <span class="text-xs text-ide-muted">${escapeHtml(card.topic || 'Allgemein')}</span>
          </div>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold border ${diffBadge[card.difficulty] || diffBadge.Mittel}">${escapeHtml(card.difficulty || 'Mittel')}</span>
        </div>

        <div class="my-6 text-center space-y-4">
          <div class="text-[11px] uppercase tracking-widest font-semibold ${isFlipped ? 'text-ide-green' : 'text-ide-blue'}">
            ${isFlipped ? 'Antwort / Erklärung' : 'Frage (Klicken oder Leertaste zum Umdrehen)'}
          </div>
          <div class="text-base sm:text-xl font-semibold text-white leading-relaxed max-w-2xl mx-auto">
            ${formatCardContent(isFlipped ? card.back : card.front)}
          </div>
        </div>

        <div class="text-center text-[11px] text-ide-muted">
          ${isFlipped ? 'Bewerte dein Wissen unten (Tasten 1–4)' : 'Tipp: Halte Strg gedrückt, um Fachbegriffe direkt zu erklären'}
        </div>
      </div>

      <div class="space-y-3">
        ${ratingHtml}
        <div class="flex items-center justify-between gap-2 pt-1">
          <button onclick="FlashcardsHub.step(-1)" class="px-3.5 py-2 rounded-xl bg-ide-surface hover:bg-ide-hover border border-ide-border text-xs font-semibold transition">← Zurück</button>
          <button onclick="FlashcardsHub.flip()" class="px-4 py-2 rounded-xl bg-ide-blue/15 hover:bg-ide-blue/25 text-ide-blue border border-ide-blue/40 text-xs font-bold transition">🔄 Umdrehen</button>
          <button onclick="FlashcardsHub.step(1)" class="px-3.5 py-2 rounded-xl bg-ide-surface hover:bg-ide-hover border border-ide-border text-xs font-semibold transition">Weiter →</button>
        </div>
      </div>
    `;
  }

  function renderSessionSummary() {
    const sessEl = document.getElementById('fc-session-panel');
    if (!sessEl) return;
    const total = sessionStats.totalRated || 1;
    const accuracy = Math.round((sessionStats.correctCount / total) * 100);
    const wrongCount = sessionStats.wrongCards.length;
    const accColor = accuracy >= 80 ? 'text-ide-green' : accuracy >= 50 ? 'text-ide-yellow' : 'text-ide-red';

    sessEl.innerHTML = `
      <div class="rounded-3xl bg-ide-surface border border-ide-border p-8 sm:p-10 max-w-xl mx-auto text-center space-y-6 shadow-2xl">
        <div class="space-y-1">
          <div class="text-xs uppercase tracking-widest font-bold text-ide-blue">Lerndurchgang abgeschlossen</div>
          <h3 class="text-2xl font-extrabold text-white">Stark durchgezogen! 🎉</h3>
        </div>

        <div class="grid grid-cols-3 gap-3">
          <div class="rounded-2xl bg-ide-bg border border-ide-border p-4">
            <div class="text-2xl font-extrabold font-mono ${accColor}">${accuracy}%</div>
            <div class="text-[11px] text-ide-muted mt-1">Genauigkeit</div>
          </div>
          <div class="rounded-2xl bg-ide-bg border border-ide-border p-4">
            <div class="text-2xl font-extrabold font-mono text-ide-purple">+${sessionStats.xpEarned}</div>
            <div class="text-[11px] text-ide-muted mt-1">Session XP</div>
          </div>
          <div class="rounded-2xl bg-ide-bg border border-ide-border p-4">
            <div class="text-2xl font-extrabold font-mono text-ide-yellow">${sessionStats.bestStreak}🔥</div>
            <div class="text-[11px] text-ide-muted mt-1">Beste Serie</div>
          </div>
        </div>

        <div class="text-xs text-ide-muted">
          ${sessionStats.correctCount} von ${sessionStats.totalRated} Bewertungen mit <strong class="text-white">Gut</strong> oder <strong class="text-white">Einfach</strong>.
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          ${wrongCount > 0 ? `
            <button onclick="FlashcardsHub.retryWrongCards()" class="px-5 py-2.5 rounded-xl bg-ide-red/20 hover:bg-ide-red/30 text-ide-red border border-ide-red/40 text-xs font-bold transition">
              🔁 Falsch beantwortete sofort wiederholen (${wrongCount})
            </button>
          ` : ''}
          <button onclick="FlashcardsHub.exitSession()" class="px-5 py-2.5 rounded-xl bg-ide-blue hover:bg-ide-purple text-white text-xs font-bold transition shadow-lg">
            Zurück zur Übersicht
          </button>
        </div>
      </div>
    `;
  }

  function ensureSm2Bar(setupEl) {
    let bar = document.getElementById('fc-sm2-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'fc-sm2-bar';
      bar.className = 'rounded-2xl bg-ide-surface border border-ide-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
      if (setupEl.children.length > 1) {
        setupEl.insertBefore(bar, setupEl.children[1]);
      } else {
        setupEl.appendChild(bar);
      }
    }
    return bar;
  }

  function toggleActiveTopic(subjectId, topic) {
    const key = `${subjectId}::${topic}`;
    if (activeTopics.has(key)) activeTopics.delete(key);
    else activeTopics.add(key);
    saveStackPrefs();
    render();
  }

  function toggleActiveSubject(subjectId) {
    const groups = getGroupedTopics();
    const grp = groups.find(g => g.subjectId === subjectId);
    if (!grp) return;
    const keys = Array.from(grp.topics.keys()).map(t => `${subjectId}::${t}`);
    const allIn = keys.length > 0 && keys.every(k => activeTopics.has(k));
    keys.forEach(k => (allIn ? activeTopics.delete(k) : activeTopics.add(k)));
    saveStackPrefs();
    render();
  }

  function setNewPerDay(n) {
    newPerDay = Number(n) || 0;
    saveStackPrefs();
    render();
  }

  function toggleStackManager() {
    stackManagerOpen = !(stackManagerOpen === null ? activeTopics.size === 0 : stackManagerOpen);
    render();
  }

  function render() {
    const setupEl = document.getElementById('fc-setup-panel');
    const sessEl = document.getElementById('fc-session-panel');
    if (!setupEl || !sessEl) return;

    populateNewCardSubjectSelect();

    const heroSub = document.getElementById('fc-hero-sub');
    if (heroSub && typeof SubjectRegistry !== 'undefined') {
      const names = SubjectRegistry.getAll().map(s => s.shortName || s.name);
      if (names.length) {
        const listStr = names.length > 1 ? `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}` : names[0];
        heroSub.textContent = `Kombiniere beliebig Themen aus ${listStr} in einem Durchgang.`;
      }
    }

    setupEl.classList.toggle('hidden', inSession);
    sessEl.classList.toggle('hidden', !inSession);

    if (inSession) {
      if (sessionCompleted) renderSessionSummary();
      else renderSessionCard();
      return;
    }

    const allCards = getAllCards();
    const knownTotal = allCards.filter(c => isCardKnown(c.id)).length;
    const dueSum = getDueSummary('all');
    const dueTotal = dueSum.dueTotal;
    const matching = getMatchingCards();
    const groups = getGroupedTopics();
    const isStackOpen = stackManagerOpen === null ? activeTopics.size === 0 : stackManagerOpen;

    const statsEl = document.getElementById('fc-global-stats');
    if (statsEl) statsEl.textContent = `${knownTotal} / ${allCards.length} gewusst`;

    const matchEl = document.getElementById('fc-match-count');
    if (matchEl) matchEl.textContent = `${matching.length} Karten im Mix`;

    const activeEl = document.activeElement;
    const wasSearchFocused = activeEl && activeEl.id === 'fc-search-input';
    const selStart = wasSearchFocused ? activeEl.selectionStart : null;
    const selEnd = wasSearchFocused ? activeEl.selectionEnd : null;

    const sm2Bar = ensureSm2Bar(setupEl);
    sm2Bar.innerHTML = `
      <div class="w-full space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            ${dueSum.hasActiveStack
              ? `<div class="px-3.5 py-2 rounded-xl bg-ide-blue/15 border border-ide-blue/40 text-ide-blue text-xs sm:text-sm font-bold flex items-center gap-2">
                  <span>Heute fällig: <strong class="font-mono text-white">${dueTotal}</strong> Karten</span>
                  <span class="text-[11px] font-normal text-ide-muted">(${dueSum.dueReviews} Wiederh. · ${dueSum.newAvailable} Neue)</span>
                </div>`
              : `<div class="px-3.5 py-2 rounded-xl bg-ide-bg border border-ide-border text-ide-muted text-xs">
                  Noch kein Stapel gewählt — wähle Themen für SM-2 oder nutze Freies Üben.
                </div>`
            }
            <div class="flex flex-wrap items-center gap-1.5 bg-ide-bg p-1 rounded-xl border border-ide-border">
              <button onclick="FlashcardsHub.setSessionMode('sm2')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                sessionMode === 'sm2' ? 'bg-ide-blue text-white shadow' : 'text-ide-muted hover:text-white'
              }">Fällig (SM-2)</button>
              <button onclick="FlashcardsHub.setSessionMode('weak')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                sessionMode === 'weak' ? 'bg-ide-red text-white shadow' : 'text-ide-muted hover:text-white'
              }">Schwachstellen</button>
              <button onclick="FlashcardsHub.setSessionMode('all')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                sessionMode === 'all' || sessionMode === 'shuffle' ? 'bg-ide-purple text-white shadow' : 'text-ide-muted hover:text-white'
              }">Alle</button>
              <button onclick="FlashcardsHub.setSessionMode('exam')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                sessionMode === 'exam' ? 'bg-ide-yellow text-black shadow' : 'text-ide-muted hover:text-white'
              }">Klausur-Fokus (nächste Prüfung zuerst)</button>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <label class="text-[11px] text-ide-muted flex items-center gap-1.5">
              <span>Neue/Tag:</span>
              <select onchange="FlashcardsHub.setNewPerDay(this.value)" class="bg-ide-bg border border-ide-border rounded-lg px-2 py-1 text-xs text-white">
                ${[10, 20, 30, 0].map(v => `<option value="${v}" ${newPerDay === v ? 'selected' : ''}>${v === 0 ? 'Alle' : v}</option>`).join('')}
              </select>
            </label>
            <button onclick="FlashcardsHub.toggleStackManager()" class="px-3 py-1.5 rounded-xl bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white transition">
              Mein Lernstapel (${activeTopics.size}) ${isStackOpen ? '▴' : '▾'}
            </button>
          </div>
        </div>

        ${isStackOpen ? `
          <div class="rounded-xl bg-ide-bg/80 border border-ide-border p-3.5 space-y-2.5">
            <div class="text-xs font-bold text-white">Mein Lernstapel verwalten <span class="text-[11px] font-normal text-ide-muted">(Opt-in für SM-2 · Fortschritt bleibt beim Abwählen erhalten)</span></div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${groups.map(g => {
                const topicEntries = Array.from(g.topics.entries());
                const activeCount = topicEntries.filter(([t]) => activeTopics.has(`${g.subjectId}::${t}`)).length;
                const allIn = topicEntries.length > 0 && activeCount === topicEntries.length;
                return `
                  <details class="rounded-xl bg-ide-surface border border-ide-border p-2.5 text-xs">
                    <summary class="cursor-pointer flex items-center justify-between gap-2 font-semibold text-white">
                      <label class="flex items-center gap-2 cursor-pointer" onclick="event.stopPropagation()">
                        <input type="checkbox" ${allIn ? 'checked' : ''} onchange="FlashcardsHub.toggleActiveSubject('${g.subjectId}')" class="accent-[#FF4FA0]" />
                        <span>${escapeHtml(g.subjectName)}</span>
                      </label>
                      <span class="text-[11px] font-mono text-ide-muted">${activeCount}/${topicEntries.length}</span>
                    </summary>
                    <div class="mt-2 pt-2 border-t border-ide-border/60 space-y-1 max-h-40 overflow-y-auto">
                      ${topicEntries.map(([topic, cnt]) => {
                        const checked = activeTopics.has(`${g.subjectId}::${topic}`);
                        return `
                          <label class="flex items-center justify-between gap-2 px-1.5 py-1 rounded hover:bg-ide-bg cursor-pointer">
                            <span class="flex items-center gap-2 min-w-0">
                              <input type="checkbox" ${checked ? 'checked' : ''} onchange="FlashcardsHub.toggleActiveTopic('${g.subjectId}', '${topic.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}')" class="accent-[#19C3C0]" />
                              <span class="truncate text-ide-text">${escapeHtml(topic)}</span>
                            </span>
                            <span class="text-[10px] font-mono text-ide-muted shrink-0">(${cnt})</span>
                          </label>`;
                      }).join('')}
                    </div>
                  </details>`;
              }).join('')}
            </div>
          </div>` : ''}

        <div class="flex items-center gap-2 w-full sm:w-auto">
          <input id="fc-search-input" type="search" value="${escapeHtml(searchQuery)}"
            oninput="FlashcardsHub.setSearchQuery(this.value)"
            placeholder="Thema oder Begriff filtern..."
            class="w-full sm:w-56 bg-ide-bg border border-ide-border rounded-xl px-3 py-1.5 text-xs text-white placeholder-ide-muted focus:outline-none focus:border-ide-blue" />
          ${searchQuery ? `<button onclick="FlashcardsHub.setSearchQuery('')" class="px-2 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-muted hover:text-white">✕</button>` : ''}
        </div>
      </div>
    `;

    if (wasSearchFocused) {
      const nextInput = document.getElementById('fc-search-input');
      if (nextInput) {
        nextInput.focus();
        if (selStart !== null && selEnd !== null) {
          nextInput.setSelectionRange(selStart, selEnd);
        }
      }
    }

    document.getElementById('fc-diff-filters').innerHTML = ['Alle', 'Leicht', 'Mittel', 'Schwer'].map(d => `
      <button onclick="FlashcardsHub.setDiff('${d}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
        diffFilter === d ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
      }">${d}</button>`).join('');

    document.getElementById('fc-status-filters').innerHTML = [
      ['all', 'Alle'], ['due', 'Fällig'], ['todo', 'Noch offen'], ['known', 'Gewusst']
    ].map(([id, lbl]) => `
      <button onclick="FlashcardsHub.setStatusFilter('${id}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
        statusFilter === id ? 'bg-ide-purple/20 text-ide-purple border-ide-purple/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
      }">${lbl}</button>`).join('');

    document.getElementById('fc-topic-builder').innerHTML = groups.map(g => {
      const topicEntries = Array.from(g.topics.entries());
      const selCount = topicEntries.filter(([t]) => selectedTopics.has(`${g.subjectId}::${t}`)).length;
      const subjDue = getDueCount(g.subjectId);
      return `
        <div class="rounded-2xl bg-ide-surface border border-ide-border p-4 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-sm font-bold text-white flex items-center gap-1.5">
              <span>${g.icon}</span>
              <span>${escapeHtml(g.subjectName)}</span>
              ${subjDue > 0 ? `<span class="ml-1 px-1.5 py-0.5 rounded-md bg-ide-blue/15 text-ide-blue text-[10px] font-mono">${subjDue} fällig</span>` : ''}
            </h4>
            <button onclick="FlashcardsHub.selectSubjectAll('${g.subjectId}')" class="text-[11px] font-semibold text-ide-blue hover:underline">
              ${selCount === topicEntries.length ? 'Alle abwählen' : 'Alle wählen'}
            </button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${topicEntries.map(([topic, count]) => {
              const active = selectedTopics.has(`${g.subjectId}::${topic}`);
              return `
                <button onclick="FlashcardsHub.toggleTopic('${g.subjectId}', '${topic.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}')"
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
    populateNewCardSubjectSelect();
    window.addEventListener('keydown', (e) => {
      if (!inSession || sessionCompleted || document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA' || document.activeElement?.tagName === 'SELECT') return;
      if (e.code === 'Space') { e.preventDefault(); flip(); }
      else if (isFlipped && e.key === '1') { e.preventDefault(); rate(1); }
      else if (isFlipped && e.key === '2') { e.preventDefault(); rate(3); }
      else if (isFlipped && e.key === '3') { e.preventDefault(); rate(4); }
      else if (isFlipped && e.key === '4') { e.preventDefault(); rate(5); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  return {
    init,
    reloadFromProfile,
    render,
    getAllCards,
    getDueCount,
    getDueSummary,
    hasActiveStack,
    toggleActiveTopic,
    toggleActiveSubject,
    setNewPerDay,
    toggleStackManager,
    sm2Schedule,
    setSessionMode,
    setSearchQuery,
    toggleTopic,
    selectSubjectAll,
    clearSelection,
    practiceTopics,
    openForTopic,
    setDiff,
    setStatusFilter,
    startSession,
    retryWrongCards,
    exitSession,
    flip,
    rate,
    step,
    createCustomCard,
  };
})();
if (typeof window !== 'undefined') window.FlashcardsHub = FlashcardsHub;
