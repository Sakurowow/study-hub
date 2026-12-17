/* =========================================================================
   CORE/DEEP-LEARNING-ENGINE.JS — DEEP-LEARNING HUB ENGINE (Study Hub v2)
   Exposes window.DeepLearningEngine
   5 Modes per Subject:
     1. Verstehen & Lernpfad (Concepts, Worked Examples, Feynman + SM-2)
     2. Gezielt üben (Filter by weakness/relevance/difficulty/tag + IDE link)
     3. Prüfungs-Simulator (Live timer, course rules, E-Gov 50-SC 60m, analysis)
     4. Spaced-Repetition-Queue (SM-2 due queue persisted in ProfileEngine)
     5. Spickzettel & Fach-Trainer (All subject specialTools + A4 Print)
   ========================================================================= */
(function (global) {
  'use strict';

  var DAY_MS = 24 * 60 * 60 * 1000;
  var FALLBACK_STORAGE_PREFIX = 'study_hub_learnhub_v2_';

  var STATUS_ORDER = ['offen', 'gelesen', 'verstanden', 'klausurready'];
  var STATUS_META = {
    offen: { label: 'Offen', badge: 'bg-ide-bg text-ide-muted border-ide-border', dot: 'bg-ide-muted/50' },
    gelesen: { label: 'Gelesen', badge: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/35', dot: 'bg-ide-yellow' },
    verstanden: { label: 'Verstanden', badge: 'bg-ide-cyan/15 text-ide-cyan border-ide-cyan/35', dot: 'bg-ide-cyan' },
    klausurready: { label: 'Klausurready', badge: 'bg-ide-green/15 text-ide-green border-ide-green/35', dot: 'bg-ide-green' }
  };

  var RELEVANCE_META = {
    high: { label: 'Klausur-Kern', cls: 'bg-ide-red/15 text-ide-red border-ide-red/35' },
    medium: { label: 'Relevant', cls: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/35' },
    low: { label: 'Basis', cls: 'bg-ide-blue/15 text-ide-blue border-ide-blue/35' }
  };

  var ui = {
    container: null,
    subjectId: null,
    mode: 'learn', // 'learn' | 'practice' | 'simulator' | 'srs' | 'tools'
    activeChapterId: null,
    showSourcesDrawer: false,
    // Mode 1 ephemeral UI state
    revealedExamples: {},
    exampleStepIdx: {},
    revealedFeynman: {},
    feynmanDrafts: {},
    // Mode 2 filter state
    practiceFilter: {
      weakness: 'all', // 'all' | 'weak' | 'unsolved' | 'solved'
      relevance: 'all',
      difficulty: 'all',
      tag: 'all',
      query: ''
    },
    inlineTask: null, // { subjectId, task, answer, evaluated }
    // Mode 3 simulator state
    sim: {
      running: false,
      finished: false,
      presetType: 'official', // 'official' | 'sprint'
      config: null,
      questions: [],
      answers: {}, // { idx: { selectedIndices: [], kprim: {}, text: '' } }
      flagged: {},
      currentIdx: 0,
      remainingSec: 0,
      totalSec: 0,
      timerHandle: null,
      report: null,
      showReview: false
    },
    // Mode 4 SRS state
    srs: {
      scope: 'subject', // 'subject' | 'all'
      flipped: false,
      activeKey: null
    },
    // Mode 5 Tools state
    tools: {
      activeToolId: null,
      // GdI
      convValue: '42',
      convBase: 10,
      ieeeFloat: '2.25',
      prefixVal: '1',
      prefixUnit: 'TiB',
      kvVars: 3,
      kvCells: [0, 1, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // SOOP
      tracerPresetIdx: 0,
      tracerStepIdx: 0,
      bugCodeMap: {},
      bugHintOpen: {},
      bugFixOpen: {},
      // E-Gov
      egovMatrixIdx: 0,
      egovMatrixQuiz: false,
      egovFlowIdx: 0,
      egovFlowStep: 0,
      // BWL
      bwlCalcIdx: 0,
      bwlInputs: {},
      bwlFormulaBlind: false,
      // Mathe
      proofPuzzleIdx: 0,
      proofSelections: {},
      truthExpr: '!a || b',
      truthVars: 2,
      dijkstraGraphIdx: 0,
      dijkstraStepIdx: 0,
      // A4 print preview
      a4ShowPrintOnly: false,
      a4Filter: 'all'
    }
  };

  var katexLoadStarted = false;
  var lastProfileSig = null;

  /* -----------------------------------------------------------------------
     UTILITIES & ESCAPING
     ----------------------------------------------------------------------- */
  function escHtml(str) {
    if (typeof global.escapeHtml === 'function') return global.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cloneObj(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (_) { return {}; }
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function formatDurationMMSS(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function daysUntil(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}/.test(String(dateStr))) return null;
    var m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    var target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target.getTime() - today.getTime()) / DAY_MS);
  }

  function toast(msg, type) {
    if (typeof global.showToast === 'function') {
      global.showToast(msg, type || 'info');
    }
  }

  /* -----------------------------------------------------------------------
     KATEX / LATEX RENDERING WITH CLEAN UNICODE FALLBACK
     ----------------------------------------------------------------------- */
  function ensureKatex() {
    if (typeof global.katex !== 'undefined' && typeof global.katex.renderToString === 'function') return;
    if (katexLoadStarted || typeof document === 'undefined' || !document.head) return;
    katexLoadStarted = true;
    try {
      if (!document.querySelector('link[href*="katex"]')) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css';
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      }
      if (!document.querySelector('script[src*="katex"]')) {
        var scr = document.createElement('script');
        scr.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js';
        scr.crossOrigin = 'anonymous';
        scr.onload = function () {
          if (ui.container && document.contains(ui.container)) renderCurrent();
        };
        document.head.appendChild(scr);
      }
    } catch (_) {
      // Offline mode: fallback renderer handles display cleanly
    }
  }

  function formatLatexFallback(expr) {
    var s = String(expr || '');
    var replacements = [
      [/\\text\{([^}]*)\}/g, '$1'],
      [/\\texttt\{([^}]*)\}/g, '$1'],
      [/\\mathcal\{([^}]*)\}/g, '$1'],
      [/\\mathbb\{N\}/g, 'ℕ'], [/\\mathbb\{Z\}/g, 'ℤ'], [/\\mathbb\{Q\}/g, 'ℚ'],
      [/\\mathbb\{R\}/g, 'ℝ'], [/\\mathbb\{C\}/g, 'ℂ'],
      [/\\overline\{([^}]*)\}/g, '$1\u0304'],
      [/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1) / ($2)'],
      [/\\sqrt\{([^}]*)\}/g, '√($1)'],
      [/\\sum_\{([^}]*)\}\^\{([^}]*)\}/g, '∑($1..$2)'],
      [/\\sum/g, '∑'], [/\\int/g, '∫'], [/\\infty/g, '∞'],
      [/\\implies/g, '⇒'], [/\\Rightarrow/g, '⇒'], [/\\iff/g, '⇔'],
      [/\\to/g, '→'], [/\\rightarrow/g, '→'], [/\\equiv/g, '≡'],
      [/\\land/g, '∧'], [/\\lor/g, '∨'], [/\\neg/g, '¬'],
      [/\\forall/g, '∀'], [/\\exists/g, '∃'], [/\\notin/g, '∉'],
      [/\\in/g, '∈'], [/\\subset/g, '⊂'], [/\\setminus/g, ' \\ '],
      [/\\mid/g, '|'], [/\\le/g, '≤'], [/\\ge/g, '≥'], [/\\neq/g, '≠'],
      [/\\cdot/g, '·'], [/\\times/g, '×'], [/\\pi/g, 'π'], [/\\theta/g, 'θ'],
      [/\\varepsilon/g, 'ε'], [/\\mu/g, 'μ'], [/\\phi/g, 'φ'], [/\\alpha/g, 'α'],
      [/\\pmod\{([^}]*)\}/g, '(mod $1)'], [/\\;/g, ' '], [/\\,/g, ' '], [/\\quad/g, '  '],
      [/\\\{/g, '{'], [/\\\}/g, '}'], [/\\%/g, '%']
    ];
    for (var i = 0; i < replacements.length; i++) {
      s = s.replace(replacements[i][0], replacements[i][1]);
    }
    s = s.replace(/\{([^}]*)\}/g, '$1');
    return '<span class="font-mono text-xs sm:text-sm text-ide-cyan tracking-wide">' + escHtml(s) + '</span>';
  }

  function renderLatex(expr, displayMode) {
    if (!expr) return '';
    ensureKatex();
    if (typeof global.katex !== 'undefined' && typeof global.katex.renderToString === 'function') {
      try {
        return global.katex.renderToString(String(expr), {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false
        });
      } catch (_) {}
    }
    return formatLatexFallback(expr);
  }

  /* -----------------------------------------------------------------------
     PROFILE PERSISTENCE (ProfileEngine.saveProfileData({ learnHub }))
     ----------------------------------------------------------------------- */
  function defaultLearnHubData() {
    return {
      chapterStatus: {},
      readConcepts: {},
      completedExamples: {},
      srsItems: {},
      feynmanRatings: {},
      weakTasks: {},
      a4Selected: {},
      simHistory: [],
      heuristicChecks: {},
      projectChecks: {}
    };
  }

  function normalizeLearnHubData(raw) {
    var base = defaultLearnHubData();
    if (!raw || typeof raw !== 'object') return base;
    return {
      chapterStatus: raw.chapterStatus && typeof raw.chapterStatus === 'object' ? raw.chapterStatus : {},
      readConcepts: raw.readConcepts && typeof raw.readConcepts === 'object' ? raw.readConcepts : {},
      completedExamples: raw.completedExamples && typeof raw.completedExamples === 'object' ? raw.completedExamples : {},
      srsItems: raw.srsItems && typeof raw.srsItems === 'object' ? raw.srsItems : {},
      feynmanRatings: raw.feynmanRatings && typeof raw.feynmanRatings === 'object' ? raw.feynmanRatings : {},
      weakTasks: raw.weakTasks && typeof raw.weakTasks === 'object' ? raw.weakTasks : {},
      a4Selected: raw.a4Selected && typeof raw.a4Selected === 'object' ? raw.a4Selected : {},
      simHistory: Array.isArray(raw.simHistory) ? raw.simHistory : [],
      heuristicChecks: raw.heuristicChecks && typeof raw.heuristicChecks === 'object' ? raw.heuristicChecks : {},
      projectChecks: raw.projectChecks && typeof raw.projectChecks === 'object' ? raw.projectChecks : {}
    };
  }

  function getActiveProfileId() {
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.getActiveProfile === 'function') {
      var p = global.ProfileEngine.getActiveProfile();
      if (p && p.id) return p.id;
    }
    return 'guest';
  }

  function loadLearnHubData() {
    var pid = getActiveProfileId();
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.getProfileData === 'function') {
      var pData = global.ProfileEngine.getProfileData();
      if (pData && pData.learnHub && typeof pData.learnHub === 'object') {
        lastProfileSig = pid;
        return normalizeLearnHubData(pData.learnHub);
      }
    }
    try {
      var raw = localStorage.getItem(FALLBACK_STORAGE_PREFIX + pid);
      if (raw) return normalizeLearnHubData(JSON.parse(raw));
    } catch (_) {}
    lastProfileSig = pid;
    return defaultLearnHubData();
  }

  function saveLearnHubData(lhData) {
    var normalized = normalizeLearnHubData(lhData);
    var pid = getActiveProfileId();
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.saveProfileData === 'function') {
      try {
        global.ProfileEngine.saveProfileData({ learnHub: normalized });
      } catch (_) {}
    }
    try {
      localStorage.setItem(FALLBACK_STORAGE_PREFIX + pid, JSON.stringify(normalized));
    } catch (_) {}
    return normalized;
  }

  function getSolvedIdsMap() {
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.getProfileData === 'function') {
      var pData = global.ProfileEngine.getProfileData();
      if (pData && pData.solvedIds && typeof pData.solvedIds === 'object') return pData.solvedIds;
    }
    return {};
  }

  function markExerciseSolvedInProfile(exId) {
    if (!exId) return;
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.getProfileData === 'function' && typeof global.ProfileEngine.saveProfileData === 'function') {
      var pData = global.ProfileEngine.getProfileData() || {};
      var solved = Object.assign({}, pData.solvedIds || {});
      solved[exId] = true;
      global.ProfileEngine.saveProfileData({ solvedIds: solved });
    }
  }

  /* -----------------------------------------------------------------------
     SM-2 SPACED REPETITION ENGINE (3-LEVEL SELF RATING)
     quality: 1 (Unsicher), 2 (Teilweise), 3 (Sicher)
     ----------------------------------------------------------------------- */
  function sm2Schedule(existing, quality, meta) {
    var now = Date.now();
    var item = existing ? cloneObj(existing) : {
      key: meta.key,
      subjectId: meta.subjectId,
      kind: meta.kind,
      refId: meta.refId,
      title: meta.title,
      subtitle: meta.subtitle || '',
      chapterId: meta.chapterId || '',
      repetitions: 0,
      interval: 0,
      easeFactor: 2.5,
      nextReviewAt: now,
      lastRating: quality,
      lastReviewAt: now
    };
    var ef = Number(item.easeFactor) || 2.5;
    var reps = Number(item.repetitions) || 0;
    var prevIv = Number(item.interval) || 0;
    var nextIv = 1;

    if (quality <= 1) {
      reps = 0;
      nextIv = 1;
      ef = round2(Math.max(1.3, ef - 0.25));
    } else if (quality === 2) {
      reps = Math.max(1, reps);
      nextIv = prevIv <= 1 ? 2 : Math.max(2, Math.round(prevIv * 1.2));
      ef = round2(Math.max(1.3, ef - 0.08));
    } else {
      reps = reps + 1;
      if (reps === 1) nextIv = 1;
      else if (reps === 2) nextIv = 4;
      else nextIv = Math.max(4, Math.round(prevIv * ef));
      ef = round2(Math.min(3.0, ef + 0.1));
    }

    item.repetitions = reps;
    item.interval = nextIv;
    item.easeFactor = ef;
    item.lastRating = quality;
    item.lastReviewAt = now;
    item.nextReviewAt = now + nextIv * DAY_MS;
    if (meta && meta.title) item.title = meta.title;
    if (meta && meta.subtitle) item.subtitle = meta.subtitle;
    return item;
  }

  function previewNextIntervals(existing) {
    return {
      1: sm2Schedule(existing, 1, existing || {}).interval,
      2: sm2Schedule(existing, 2, existing || {}).interval,
      3: sm2Schedule(existing, 3, existing || {}).interval
    };
  }

  function getAllDueItems(filterSubjectId) {
    var lh = loadLearnHubData();
    var now = Date.now();
    var items = Object.keys(lh.srsItems).map(function (k) { return lh.srsItems[k]; })
      .filter(function (it) {
        if (!it || !it.key) return false;
        if (filterSubjectId && it.subjectId !== filterSubjectId) return false;
        return !it.nextReviewAt || it.nextReviewAt <= now;
      });
    items.sort(function (a, b) {
      return (a.nextReviewAt || 0) - (b.nextReviewAt || 0);
    });
    return items;
  }

  function getAllSrsItems(filterSubjectId) {
    var lh = loadLearnHubData();
    var items = Object.keys(lh.srsItems).map(function (k) { return lh.srsItems[k]; })
      .filter(function (it) {
        if (!it || !it.key) return false;
        if (filterSubjectId && it.subjectId !== filterSubjectId) return false;
        return true;
      });
    items.sort(function (a, b) {
      return (a.nextReviewAt || 0) - (b.nextReviewAt || 0);
    });
    return items;
  }

  /* -----------------------------------------------------------------------
     SUBJECT DATA HELPERS & MASTERY COMPUTATION
     ----------------------------------------------------------------------- */
  function getHubRegistry() {
    return (global.LEARNING_HUB_DATA && typeof global.LEARNING_HUB_DATA === 'object')
      ? global.LEARNING_HUB_DATA
      : {};
  }

  function getAvailableSubjectIds() {
    var reg = getHubRegistry();
    var preferred = ['gdi', 'soop-java', 'mci', 'egov', 'bwl', 'mathe'];
    var ids = preferred.filter(function (id) { return Boolean(reg[id]); });
    Object.keys(reg).forEach(function (id) {
      if (ids.indexOf(id) === -1) ids.push(id);
    });
    return ids;
  }

  function resolveSubjectId(preferredId) {
    var reg = getHubRegistry();
    if (preferredId && reg[preferredId]) return preferredId;
    if (ui.subjectId && reg[ui.subjectId]) return ui.subjectId;
    if (typeof global.SubjectRegistry !== 'undefined' && typeof global.SubjectRegistry.getActive === 'function') {
      var act = global.SubjectRegistry.getActive();
      if (act && reg[act.id]) return act.id;
    }
    return getAvailableSubjectIds()[0] || 'gdi';
  }

  function getSubjectMeta(subjectId) {
    var hub = getHubRegistry()[subjectId] || null;
    var regSubj = (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.getById)
      ? global.SubjectRegistry.getById(subjectId)
      : null;
    return {
      id: subjectId,
      name: (regSubj && regSubj.name) || (hub && hub.title) || subjectId,
      shortName: (regSubj && regSubj.shortName) || (hub && hub.courseCode) || subjectId,
      icon: (regSubj && regSubj.icon) || '📘',
      courseCode: (hub && hub.courseCode) || '',
      hub: hub,
      reg: regSubj
    };
  }

  function getSubjectExercises(subjectId) {
    if (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.getById) {
      var s = global.SubjectRegistry.getById(subjectId);
      if (s && typeof s.getExercises === 'function') {
        return s.getExercises() || [];
      }
    }
    return [];
  }

  function computeEffectiveChapterStatus(subjectId, ch, lh, solvedIds) {
    var manual = lh.chapterStatus && lh.chapterStatus[ch.id];
    var concepts = Array.isArray(ch.concepts) ? ch.concepts : [];
    var feynman = Array.isArray(ch.feynmanChecks) ? ch.feynmanChecks : [];
    var linked = Array.isArray(ch.linkedExerciseIds) ? ch.linkedExerciseIds : [];

    var readCount = concepts.filter(function (c) { return Boolean(lh.readConcepts[c.id]); }).length;
    var feynmanOk = feynman.filter(function (f) { return lh.feynmanRatings[f.id] && lh.feynmanRatings[f.id].rating >= 2; }).length;
    var feynmanGreat = feynman.filter(function (f) { return lh.feynmanRatings[f.id] && lh.feynmanRatings[f.id].rating >= 3; }).length;
    var solvedLinked = linked.filter(function (id) { return Boolean(solvedIds[id]); }).length;

    var autoStatus = 'offen';
    if (readCount > 0 || feynmanOk > 0) autoStatus = 'gelesen';
    if ((concepts.length === 0 || readCount >= concepts.length) && (feynman.length === 0 || feynmanOk >= feynman.length)) {
      autoStatus = 'verstanden';
    }
    if (autoStatus === 'verstanden' && (feynman.length === 0 || feynmanGreat >= feynman.length) && (linked.length === 0 || solvedLinked >= Math.min(2, linked.length))) {
      autoStatus = 'klausurready';
    }

    if (manual && STATUS_ORDER.indexOf(manual) !== -1) {
      return STATUS_ORDER.indexOf(manual) >= STATUS_ORDER.indexOf(autoStatus) ? manual : autoStatus;
    }
    return autoStatus;
  }

  function getSubjectMastery(subjectId) {
    var hub = getHubRegistry()[subjectId];
    var lh = loadLearnHubData();
    var solvedIds = getSolvedIdsMap();
    if (!hub || !Array.isArray(hub.chapters)) {
      return {
        subjectId: subjectId,
        totalChapters: 0,
        counts: { offen: 0, gelesen: 0, verstanden: 0, klausurready: 0 },
        percent: 0,
        dueCount: 0,
        weakCount: 0,
        chapters: [],
        nextStep: null
      };
    }

    var counts = { offen: 0, gelesen: 0, verstanden: 0, klausurready: 0 };
    var weightSum = 0;
    var chapterDetails = hub.chapters.map(function (ch) {
      var st = computeEffectiveChapterStatus(subjectId, ch, lh, solvedIds);
      counts[st] = (counts[st] || 0) + 1;
      var w = st === 'klausurready' ? 1 : st === 'verstanden' ? 0.72 : st === 'gelesen' ? 0.35 : 0;
      weightSum += w;
      return { chapter: ch, status: st };
    });

    var total = hub.chapters.length;
    var percent = total > 0 ? Math.round((weightSum / total) * 100) : 0;
    var dueItems = getAllDueItems(subjectId);
    var weakItems = Object.keys(lh.weakTasks).filter(function (k) {
      return lh.weakTasks[k] && lh.weakTasks[k].subjectId === subjectId;
    });

    // Compute "Nächster 15-Minuten-Schritt"
    var nextStep = null;
    if (dueItems.length > 0) {
      nextStep = {
        kind: 'srs',
        mode: 'srs',
        title: dueItems.length + ' fällige Wiederholung' + (dueItems.length === 1 ? '' : 'en') + ' im SM-2 Queue',
        subtitle: 'Aktive Abrufübung stärkt dein Langzeitgedächtnis in ~10 Min.',
        cta: 'Queue abarbeiten →',
        minutes: 10
      };
    } else if (weakItems.length > 0) {
      nextStep = {
        kind: 'weak',
        mode: 'practice',
        title: weakItems.length + ' markierte Schwachstelle' + (weakItems.length === 1 ? '' : 'n') + ' gezielt üben',
        subtitle: 'Aufgaben aus Simulator oder Training direkt wiederholen.',
        cta: 'Gezielt üben →',
        minutes: 15
      };
    } else {
      var candidates = chapterDetails.filter(function (d) { return d.status !== 'klausurready'; });
      candidates.sort(function (a, b) {
        var relScore = function (r) { return r === 'high' ? 0 : r === 'medium' ? 1 : 2; };
        var dRel = relScore(a.chapter.examRelevance) - relScore(b.chapter.examRelevance);
        if (dRel !== 0) return dRel;
        return (a.chapter.order || 0) - (b.chapter.order || 0);
      });
      if (candidates.length > 0) {
        var pick = candidates[0];
        var actionVerb = pick.status === 'offen'
          ? 'Konzepte & Beispiel verstehen'
          : pick.status === 'gelesen'
            ? 'Feynman-Check ablegen'
            : 'Verknüpfte Aufgaben lösen';
        nextStep = {
          kind: 'chapter',
          mode: pick.status === 'verstanden' ? 'practice' : 'learn',
          chapterId: pick.chapter.id,
          title: 'Kap. ' + (pick.chapter.order || '') + ': ' + pick.chapter.title,
          subtitle: actionVerb + ' · ca. ' + Math.min(20, pick.chapter.estimatedMinutes || 15) + ' Min.',
          cta: 'Jetzt starten →',
          minutes: 15
        };
      } else {
        nextStep = {
          kind: 'simulator',
          mode: 'simulator',
          title: 'Alle Kapitel klausurready — Generalprobe starten!',
          subtitle: (hub.examInfo && hub.examInfo.simulatorConfig && hub.examInfo.simulatorConfig.aidsBanner) || 'Prüfung unter Echtzeitbedingungen testen.',
          cta: 'Simulator öffnen →',
          minutes: 15
        };
      }
    }

    return {
      subjectId: subjectId,
      totalChapters: total,
      counts: counts,
      percent: percent,
      dueCount: dueItems.length,
      weakCount: weakItems.length,
      chapters: chapterDetails,
      nextStep: nextStep
    };
  }

  /* -----------------------------------------------------------------------
     DASHBOARD WIDGET: DeepLearningEngine.renderDashboardNextStepHtml(subjectId)
     ----------------------------------------------------------------------- */
  function renderDashboardNextStepHtml(subjectId) {
    var reg = getHubRegistry();
    var allIds = getAvailableSubjectIds();
    if (!allIds.length) return '';

    var targetId = (subjectId && reg[subjectId]) ? subjectId : resolveSubjectId(subjectId);
    var meta = getSubjectMeta(targetId);
    var mastery = getSubjectMastery(targetId);
    var totalDueAll = getAllDueItems(null).length;
    var days = meta.hub && meta.hub.examInfo ? daysUntil(meta.hub.examInfo.date) : null;
    var ns = mastery.nextStep;

    var miniBars = allIds.map(function (id) {
      var m = getSubjectMeta(id);
      var st = getSubjectMastery(id);
      var active = id === targetId;
      return (
        '<button type="button" ' +
          'onclick="window.DeepLearningEngine && DeepLearningEngine.openFromDashboard(\'' + escHtml(id) + '\', \'learn\')" ' +
          'class="text-left p-2.5 rounded-xl border transition ' +
            (active ? 'bg-ide-blue/10 border-ide-blue/45' : 'bg-ide-bg/50 border-ide-border hover:border-ide-blue/35') + '">' +
          '<div class="flex items-center justify-between gap-1.5 text-xs font-semibold text-white">' +
            '<span class="truncate">' + escHtml(m.icon + ' ' + m.shortName) + '</span>' +
            '<span class="font-mono text-[11px] text-ide-cyan shrink-0">' + st.percent + '%</span>' +
          '</div>' +
          '<div class="mt-1.5 h-1.5 rounded-full bg-ide-surface overflow-hidden">' +
            '<div class="h-full rounded-full bg-ide-cyan transition-all duration-300" style="width:' + st.percent + '%"></div>' +
          '</div>' +
          '<div class="mt-1 text-[10px] text-ide-muted truncate">' +
            st.counts.klausurready + '/' + st.totalChapters + ' ready' +
            (st.dueCount > 0 ? ' · ' + st.dueCount + ' fällig' : '') +
          '</div>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
          '<div class="space-y-1">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-blue/15 text-ide-blue border border-ide-blue/30">Deep-Learning Hub</span>' +
              (days !== null && days >= 0
                ? '<span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-ide-orange/15 text-ide-orange border border-ide-orange/30">' + escHtml(meta.shortName) + ' Prüfung in ' + days + 'd</span>'
                : '') +
              (totalDueAll > 0
                ? '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-purple/15 text-ide-purple border border-ide-purple/30">' + totalDueAll + ' SM-2 fällig</span>'
                : '') +
            '</div>' +
            '<h2 class="font-display text-base sm:text-lg font-bold text-white">Nächster 15-Minuten-Schritt · ' + escHtml(meta.icon + ' ' + meta.name) + '</h2>' +
          '</div>' +
          '<button type="button" ' +
            'onclick="window.DeepLearningEngine && DeepLearningEngine.openFromDashboard(\'' + escHtml(targetId) + '\', \'learn\')" ' +
            'class="btn-cta px-4 py-2 text-xs font-bold shrink-0 self-start sm:self-auto">Lernhub öffnen →</button>' +
        '</div>' +

        (ns ? (
          '<div class="p-4 rounded-xl bg-ide-bg/70 border border-ide-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            '<div class="space-y-1 min-w-0">' +
              '<div class="text-xs font-semibold text-ide-cyan">Empfohlen (~' + (ns.minutes || 15) + ' Min.)</div>' +
              '<div class="text-sm font-bold text-white truncate">' + escHtml(ns.title) + '</div>' +
              '<div class="text-xs text-ide-muted">' + escHtml(ns.subtitle) + '</div>' +
            '</div>' +
            '<button type="button" ' +
              'onclick="window.DeepLearningEngine && DeepLearningEngine.openFromDashboard(\'' + escHtml(targetId) + '\', \'' + escHtml(ns.mode) + '\', \'' + escHtml(ns.chapterId || '') + '\')" ' +
              'class="px-3.5 py-2 rounded-xl bg-ide-blue/20 hover:bg-ide-blue/30 text-ide-blue border border-ide-blue/40 text-xs font-bold shrink-0 transition">' +
              escHtml(ns.cta) +
            '</button>' +
          '</div>'
        ) : '') +

        '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">' +
          miniBars +
        '</div>' +
      '</div>'
    );
  }

  function openFromDashboard(subjectId, mode, chapterId) {
    ui.subjectId = resolveSubjectId(subjectId);
    if (mode) ui.mode = mode;
    if (chapterId) ui.activeChapterId = chapterId;

    if (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.setActive) {
      global.SubjectRegistry.setActive(ui.subjectId);
    }
    if (typeof global.switchMainView === 'function') {
      // Only use switchMainView if #view-learn exists in DOM
      if (document.getElementById('view-learn')) {
        global.switchMainView('learn');
      }
    }
    render(null, ui.subjectId, { mode: ui.mode, chapterId: ui.activeChapterId });
  }

  /* -----------------------------------------------------------------------
     DEEP-LINK INTO EXISTING EXERCISE / JAVA IDE WORKSPACE
     ----------------------------------------------------------------------- */
  function openExerciseInWorkspace(subjectId, exerciseId, filterList) {
    var list = Array.isArray(filterList) && filterList.length ? filterList : getSubjectExercises(subjectId);
    var idx = list.findIndex(function (e) { return e && e.id === exerciseId; });
    if (idx === -1) {
      var allEx = getSubjectExercises(subjectId);
      idx = allEx.findIndex(function (e) { return e && e.id === exerciseId; });
      if (idx !== -1) list = allEx;
    }
    if (idx === -1 || !list.length) {
      toast('Aufgabe wurde nicht im Aufgabenpool gefunden.', 'warn');
      return;
    }
    var task = list[idx];

    if (typeof global.openSingleTaskWorkspace === 'function') {
      try {
        if (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.getActive && global.SubjectRegistry.setActive) {
          var cur = global.SubjectRegistry.getActive();
          if (!cur || cur.id !== subjectId) {
            global.SubjectRegistry.setActive(subjectId);
            if (typeof global.applySubjectLabels === 'function') global.applySubjectLabels();
            if (typeof global.renderSubjectSwitcher === 'function') global.renderSubjectSwitcher();
          }
        }
        var meta = getSubjectMeta(subjectId);
        global.openSingleTaskWorkspace('learn', list, idx, meta.shortName + ' · Deep-Learning');
        return;
      } catch (_) {}
    }

    // Fallback: Inline quick-solve inside DeepLearningEngine if app workspace isn't mounted
    ui.inlineTask = {
      subjectId: subjectId,
      task: task,
      selectedIndices: [],
      text: '',
      evaluated: null
    };
    renderCurrent();
  }

  /* -----------------------------------------------------------------------
     MODE 1: VERSTEHEN / LERNPFAD
     ----------------------------------------------------------------------- */
  function renderLearnMode(hub, lh, solvedIds) {
    var chapters = Array.isArray(hub.chapters) ? hub.chapters : [];
    if (!chapters.length) {
      return '<div class="sunset-card p-6 text-sm text-ide-muted">Für dieses Fach sind noch keine Kapitel hinterlegt.</div>';
    }

    var activeCh = chapters.find(function (c) { return c.id === ui.activeChapterId; }) || chapters[0];
    ui.activeChapterId = activeCh.id;
    var chStatus = computeEffectiveChapterStatus(hub.subjectId, activeCh, lh, solvedIds);

    var chapterPills = chapters.map(function (ch) {
      var st = computeEffectiveChapterStatus(hub.subjectId, ch, lh, solvedIds);
      var stMeta = STATUS_META[st] || STATUS_META.offen;
      var isAct = ch.id === activeCh.id;
      return (
        '<button type="button" data-dle-action="select-chapter" data-chapter-id="' + escHtml(ch.id) + '" ' +
          'class="w-full text-left p-3 rounded-xl border transition flex items-start justify-between gap-2 ' +
            (isAct ? 'bg-ide-blue/15 border-ide-blue/60 text-white' : 'bg-ide-bg/50 border-ide-border hover:border-ide-blue/40 text-ide-text') + '">' +
          '<div class="min-w-0">' +
            '<div class="flex items-center gap-1.5 text-[11px] text-ide-muted">' +
              '<span class="w-2 h-2 rounded-full ' + stMeta.dot + ' shrink-0"></span>' +
              '<span>Kap. ' + (ch.order || '') + ' · ' + (ch.estimatedMinutes || 25) + ' Min.</span>' +
            '</div>' +
            '<div class="text-xs font-semibold mt-0.5 leading-snug">' + escHtml(ch.title) + '</div>' +
          '</div>' +
          '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold border shrink-0 ' + stMeta.badge + '">' + escHtml(stMeta.label) + '</span>' +
        '</button>'
      );
    }).join('');

    var sourceBadgesHtml = (activeCh.sourceBadges || []).map(function (b) {
      return '<span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-ide-elevated border border-ide-border text-ide-cyan">📄 ' + escHtml(b) + '</span>';
    }).join('');

    var relMeta = RELEVANCE_META[activeCh.examRelevance] || RELEVANCE_META.medium;

    var statusButtonsHtml = STATUS_ORDER.map(function (stKey) {
      var m = STATUS_META[stKey];
      var active = chStatus === stKey;
      return (
        '<button type="button" data-dle-action="set-chapter-status" data-chapter-id="' + escHtml(activeCh.id) + '" data-status="' + stKey + '" ' +
          'class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ' +
            (active ? m.badge : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white') + '">' +
          escHtml(m.label) +
        '</button>'
      );
    }).join('');

    // Concepts
    var conceptsHtml = (activeCh.concepts || []).map(function (c, idx) {
      var isRead = Boolean(lh.readConcepts[c.id]);
      var srsKey = 'concept:' + hub.subjectId + ':' + c.id;
      var inSrs = Boolean(lh.srsItems[srsKey]);
      var exLooksCode = String(c.example || '').indexOf('\n') !== -1 || /;\s*$/.test(String(c.example || ''));
      return (
        '<article class="concept-card p-4 sm:p-5 space-y-3">' +
          '<div class="flex flex-wrap items-start justify-between gap-2">' +
            '<div>' +
              '<div class="text-[11px] font-mono text-ide-muted">Konzept ' + (idx + 1) + '</div>' +
              '<h3 class="text-base font-bold text-white">' + escHtml(c.title) + '</h3>' +
            '</div>' +
            '<div class="flex items-center gap-1.5">' +
              '<button type="button" data-dle-action="toggle-concept-read" data-concept-id="' + escHtml(c.id) + '" data-chapter-id="' + escHtml(activeCh.id) + '" ' +
                'class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ' +
                  (isRead ? 'bg-ide-green/15 text-ide-green border-ide-green/40' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white') + '">' +
                (isRead ? '✓ Gelesen' : 'Als gelesen markieren') +
              '</button>' +
              '<button type="button" data-dle-action="toggle-srs-concept" data-concept-id="' + escHtml(c.id) + '" data-chapter-id="' + escHtml(activeCh.id) + '" ' +
                'class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ' +
                  (inSrs ? 'bg-ide-purple/15 text-ide-purple border-ide-purple/40' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white') + '">' +
                (inSrs ? '🔁 In SM-2' : '+ SM-2') +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="intuition-box p-3 space-y-1">' +
            '<div class="text-[11px] font-bold uppercase tracking-wider text-ide-blue">💡 Intuition</div>' +
            '<p class="text-sm text-ide-text leading-relaxed learning-prose">' + escHtml(c.intuition) + '</p>' +
          '</div>' +

          '<div class="formal-box p-3 space-y-2">' +
            '<div class="text-[11px] font-bold uppercase tracking-wider text-ide-cyan">📐 Formal</div>' +
            '<p class="text-xs sm:text-sm text-ide-text leading-relaxed learning-prose">' + escHtml(c.formal) + '</p>' +
            (c.latex ? '<div class="pt-1 overflow-x-auto">' + renderLatex(c.latex, true) + '</div>' : '') +
          '</div>' +

          (c.example ? (
            '<div class="p-3 rounded-xl bg-ide-bg/70 border border-ide-border space-y-1">' +
              '<div class="text-[11px] font-bold uppercase tracking-wider text-ide-green">🔍 Beispiel</div>' +
              (exLooksCode
                ? '<pre class="font-mono text-xs text-ide-text overflow-x-auto whitespace-pre-wrap leading-relaxed">' + escHtml(c.example) + '</pre>'
                : '<p class="text-xs sm:text-sm text-ide-text leading-relaxed learning-prose">' + escHtml(c.example) + '</p>') +
            '</div>'
          ) : '') +

          (c.examTrap ? (
            '<div class="exam-trap-box p-3 space-y-1">' +
              '<div class="text-[11px] font-bold uppercase tracking-wider text-ide-red">⚠️ Klausurfalle</div>' +
              '<p class="text-xs sm:text-sm text-ide-text leading-relaxed learning-prose">' + escHtml(c.examTrap) + '</p>' +
            '</div>'
          ) : '') +
        '</article>'
      );
    }).join('');

    // Worked Examples
    var workedHtml = (activeCh.workedExamples || []).map(function (we) {
      var steps = Array.isArray(we.steps) ? we.steps : [];
      var open = Boolean(ui.revealedExamples[we.id]);
      var visibleSteps = ui.exampleStepIdx[we.id] != null ? ui.exampleStepIdx[we.id] : 1;
      var done = Boolean(lh.completedExamples[we.id]);
      return (
        '<div class="worked-example-card p-4 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div>' +
              '<div class="text-[11px] font-mono text-ide-cyan">Schritt-für-Schritt Worked Example</div>' +
              '<h4 class="text-sm font-bold text-white">' + escHtml(we.title) + '</h4>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              (done ? '<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-ide-green/15 text-ide-green border border-ide-green/35">✓ Durchgerechnet</span>' : '') +
              '<button type="button" data-dle-action="toggle-example" data-we-id="' + escHtml(we.id) + '" ' +
                'class="px-3 py-1.5 rounded-lg text-xs font-bold bg-ide-elevated hover:bg-ide-hover border border-ide-border text-white transition">' +
                (open ? 'Einklappen ▴' : 'Lösungsweg öffnen ▾') +
              '</button>' +
            '</div>' +
          '</div>' +
          '<p class="text-xs sm:text-sm text-ide-muted leading-relaxed">' + escHtml(we.problem) + '</p>' +
          (open ? (
            '<div class="space-y-2 pt-2 border-t border-ide-border">' +
              (steps.length > 0 ? (
                '<div class="space-y-1">' +
                  '<div class="flex items-center justify-between text-[11px] font-mono text-ide-muted">' +
                    '<span>Fortschritt</span>' +
                    '<span class="text-ide-cyan font-bold">' + Math.min(visibleSteps, steps.length) + ' / ' + steps.length + ' Schritte</span>' +
                  '</div>' +
                  '<div class="h-1.5 rounded-full bg-ide-bg overflow-hidden">' +
                    '<div class="h-full rounded-full bg-ide-cyan transition-all" style="width:' + Math.round((Math.min(visibleSteps, steps.length) / steps.length) * 100) + '%"></div>' +
                  '</div>' +
                '</div>'
              ) : '') +
              steps.slice(0, visibleSteps).map(function (st, i) {
                return (
                  '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border space-y-1">' +
                    '<div class="text-xs font-bold text-ide-cyan">' + escHtml(st.label || ('Schritt ' + (i + 1))) + '</div>' +
                    '<div class="text-xs sm:text-sm text-ide-text whitespace-pre-wrap leading-relaxed">' + escHtml(st.content) + '</div>' +
                  '</div>'
                );
              }).join('') +
              '<div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
                '<div class="flex items-center gap-2">' +
                  (visibleSteps < steps.length
                    ? '<button type="button" data-dle-action="next-example-step" data-we-id="' + escHtml(we.id) + '" data-total="' + steps.length + '" class="btn-cta px-3 py-1.5 text-xs font-bold">Nächster Schritt (' + visibleSteps + '/' + steps.length + ') →</button>'
                    : '') +
                  (visibleSteps < steps.length
                    ? '<button type="button" data-dle-action="all-example-steps" data-we-id="' + escHtml(we.id) + '" data-total="' + steps.length + '" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-ide-bg border border-ide-border text-ide-muted hover:text-white">Alle Schritte zeigen</button>'
                    : (steps.length > 1
                      ? '<button type="button" data-dle-action="hide-example-steps" data-we-id="' + escHtml(we.id) + '" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-ide-bg border border-ide-border text-ide-muted hover:text-white">Alle Schritte verbergen</button>'
                      : '')) +
                '</div>' +
                '<button type="button" data-dle-action="toggle-example-done" data-we-id="' + escHtml(we.id) + '" ' +
                  'class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ' +
                    (done ? 'bg-ide-green/15 text-ide-green border-ide-green/35' : 'bg-ide-bg text-ide-text border-ide-border hover:border-ide-green/50') + '">' +
                  (done ? '✓ Verstanden' : 'Als verstanden abhaken') +
                '</button>' +
              '</div>' +
            '</div>'
          ) : '') +
        '</div>'
      );
    }).join('');

    // Feynman Checks
    var feynmanHtml = (activeCh.feynmanChecks || []).map(function (fc) {
      var saved = lh.feynmanRatings[fc.id] || null;
      var draft = ui.feynmanDrafts[fc.id] !== undefined ? ui.feynmanDrafts[fc.id] : (saved && saved.note ? saved.note : '');
      var revealed = Boolean(ui.revealedFeynman[fc.id]) || Boolean(saved);
      var srsKey = 'feynman:' + hub.subjectId + ':' + fc.id;
      var srsEntry = lh.srsItems[srsKey];
      var ivs = previewNextIntervals(srsEntry);

      var ratingBtns = [
        { q: 1, label: '1 · Unsicher', sub: ivs[1] + 'd', cls: 'bg-ide-red/15 text-ide-red border-ide-red/40 hover:bg-ide-red/25' },
        { q: 2, label: '2 · Teilweise', sub: ivs[2] + 'd', cls: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/40 hover:bg-ide-yellow/25' },
        { q: 3, label: '3 · Sicher erklärt', sub: ivs[3] + 'd', cls: 'bg-ide-green/15 text-ide-green border-ide-green/40 hover:bg-ide-green/25' }
      ].map(function (b) {
        var active = saved && saved.rating === b.q;
        return (
          '<button type="button" data-dle-action="rate-feynman" data-fc-id="' + escHtml(fc.id) + '" data-chapter-id="' + escHtml(activeCh.id) + '" data-quality="' + b.q + '" ' +
            'class="px-3 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-2 ' + b.cls + (active ? ' ring-2 ring-white/40' : '') + '">' +
            '<span>' + escHtml(b.label) + '</span>' +
            '<span class="font-mono text-[10px] opacity-80">(' + escHtml(b.sub) + ')</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="feynman-check p-4 sm:p-5 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-purple/15 text-ide-purple border border-ide-purple/35">🧠 Active Recall · Feynman-Check</span>' +
            (saved ? '<span class="text-[11px] font-mono text-ide-muted">Letzte Bewertung: ' + saved.rating + '/3</span>' : '') +
          '</div>' +
          '<p class="text-sm font-semibold text-white leading-relaxed">' + escHtml(fc.prompt) + '</p>' +
          '<textarea data-dle-input="feynman-draft" data-fc-id="' + escHtml(fc.id) + '" rows="3" ' +
            'placeholder="Formuliere deine Erklärung in eigenen Worten (für maximalen Lerneffekt)…"' +
            'class="w-full rounded-xl bg-ide-bg border border-ide-border p-3 text-xs sm:text-sm text-ide-text focus:outline-none focus:border-ide-blue">' + escHtml(draft) + '</textarea>' +
          (!revealed
            ? '<button type="button" data-dle-action="reveal-feynman" data-fc-id="' + escHtml(fc.id) + '" class="btn-cta px-4 py-2 text-xs font-bold">Musterlösung & Checkliste aufdecken</button>'
            : (
              '<div class="space-y-3 pt-2 border-t border-ide-border">' +
                (Array.isArray(fc.rubric) && fc.rubric.length ? (
                  '<div class="space-y-1">' +
                    '<div class="text-[11px] font-bold text-ide-muted uppercase">Prüfungskriterien:</div>' +
                    '<ul class="space-y-1 text-xs text-ide-text">' +
                      fc.rubric.map(function (r) { return '<li>• ' + escHtml(r) + '</li>'; }).join('') +
                    '</ul>' +
                  '</div>'
                ) : '') +
                '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-green/30 space-y-1">' +
                  '<div class="text-[11px] font-bold text-ide-green uppercase">Musterantwort</div>' +
                  '<p class="text-xs sm:text-sm text-ide-text leading-relaxed">' + escHtml(fc.modelAnswer) + '</p>' +
                '</div>' +
                '<div class="space-y-1.5">' +
                  '<div class="text-[11px] text-ide-muted">Wie sicher sitzt das? (Aktualisiert Mastery & SM-2-Planer)</div>' +
                  '<div class="flex flex-wrap gap-2">' + ratingBtns + '</div>' +
                '</div>' +
              '</div>'
            )) +
        '</div>'
      );
    }).join('');

    // Linked exercises quick bar
    var linkedIds = Array.isArray(activeCh.linkedExerciseIds) ? activeCh.linkedExerciseIds : [];
    var allEx = getSubjectExercises(hub.subjectId);
    var linkedTasks = linkedIds.map(function (id) {
      return allEx.find(function (e) { return e && e.id === id; });
    }).filter(Boolean);

    var linkedHtml = linkedTasks.length ? (
      '<div class="sunset-card p-4 space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<h4 class="text-sm font-bold text-white">🎯 Passende Aufgaben zu diesem Kapitel (' + linkedTasks.length + ')</h4>' +
          '<button type="button" data-dle-action="practice-chapter" data-chapter-id="' + escHtml(activeCh.id) + '" ' +
            'class="px-3 py-1.5 rounded-lg text-xs font-bold bg-ide-blue/20 text-ide-blue border border-ide-blue/40 hover:bg-ide-blue/30 transition">Alle im Übungs-Filter öffnen →</button>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
          linkedTasks.slice(0, 6).map(function (ex) {
            var isSolved = Boolean(solvedIds[ex.id]);
            return (
              '<button type="button" data-dle-action="open-exercise" data-ex-id="' + escHtml(ex.id) + '" ' +
                'class="text-left p-3 rounded-xl bg-ide-bg/60 hover:bg-ide-elevated border ' + (isSolved ? 'border-ide-green/40' : 'border-ide-border hover:border-ide-blue/40') + ' transition flex items-center justify-between gap-2">' +
                '<div class="min-w-0">' +
                  '<div class="text-xs font-semibold text-white truncate">' + escHtml(ex.title) + '</div>' +
                  '<div class="text-[10px] text-ide-muted truncate">' + escHtml(ex.sourceRef || ex.difficulty || '') + '</div>' +
                '</div>' +
                '<span class="text-xs font-bold shrink-0 ' + (isSolved ? 'text-ide-green' : 'text-ide-blue') + '">' + (isSolved ? '✓' : '→') + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    ) : '';

    return (
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
        '<aside class="lg:col-span-4 space-y-2.5">' +
          '<div class="sunset-card p-3.5 space-y-2">' +
            '<div class="flex items-center justify-between text-xs font-bold text-white px-1">' +
              '<span>Kapitel-Lernpfad (' + chapters.length + ')</span>' +
              '<button type="button" data-dle-action="toggle-sources" class="text-[11px] font-normal text-ide-cyan hover:underline">' +
                (ui.showSourcesDrawer ? 'Quellen ausblenden' : 'Quellen & Lücken') +
              '</button>' +
            '</div>' +
            (ui.showSourcesDrawer ? renderSourcesBox(hub) : '') +
            '<div class="space-y-1.5">' + chapterPills + '</div>' +
          '</div>' +
        '</aside>' +

        '<div class="lg:col-span-8 space-y-4 min-w-0">' +
          '<div class="sunset-card p-5 space-y-3">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold border ' + relMeta.cls + '">' + escHtml(relMeta.label) + '</span>' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-ide-bg border border-ide-border text-ide-muted">⏱ ~' + (activeCh.estimatedMinutes || 25) + ' Min.</span>' +
              sourceBadgesHtml +
            '</div>' +
            '<div>' +
              '<h2 class="font-display text-xl font-bold text-white">' + escHtml(activeCh.title) + '</h2>' +
              '<p class="text-xs sm:text-sm text-ide-muted mt-0.5">' + escHtml(activeCh.subtitle || '') + '</p>' +
            '</div>' +
            '<div class="pt-2 border-t border-ide-border flex flex-wrap items-center justify-between gap-2">' +
              '<span class="text-[11px] text-ide-muted">Kapitelstatus:</span>' +
              '<div class="flex flex-wrap gap-1.5">' + statusButtonsHtml + '</div>' +
            '</div>' +
          '</div>' +

          (conceptsHtml ? '<div class="space-y-3">' + conceptsHtml + '</div>' : '') +
          (workedHtml ? '<div class="space-y-3">' + workedHtml + '</div>' : '') +
          (feynmanHtml ? '<div class="space-y-3">' + feynmanHtml + '</div>' : '') +
          linkedHtml +
        '</div>' +
      '</div>'
    );
  }

  function renderSourcesBox(hub) {
    var used = Array.isArray(hub.sourcesUsed) ? hub.sourcesUsed : [];
    var missing = Array.isArray(hub.missingSources) ? hub.missingSources : [];
    return (
      '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border space-y-2 text-[11px]">' +
        '<div class="font-bold text-ide-green">Verwendete Quellen (' + used.length + '):</div>' +
        '<ul class="space-y-0.5 text-ide-muted max-h-32 overflow-y-auto">' +
          used.map(function (s) { return '<li>• ' + escHtml(s) + '</li>'; }).join('') +
        '</ul>' +
        (missing.length ? (
          '<div class="font-bold text-ide-yellow pt-1">Bekannte Lücken (' + missing.length + '):</div>' +
          '<ul class="space-y-0.5 text-ide-muted">' +
            missing.map(function (m) { return '<li>⚠ ' + escHtml(m) + '</li>'; }).join('') +
          '</ul>'
        ) : '') +
      '</div>'
    );
  }

  /* -----------------------------------------------------------------------
     MODE 2: GEZIELT ÜBEN
     ----------------------------------------------------------------------- */
  function normalizeDifficulty(d) {
    var s = String(d || '').toLowerCase();
    if (s === 'leicht' || s === 'easy' || s === '1') return 'easy';
    if (s === 'schwer' || s === 'hard' || s === '3') return 'hard';
    return 'medium';
  }

  function renderPracticeMode(hub, lh, solvedIds) {
    var allEx = getSubjectExercises(hub.subjectId);
    var pf = ui.practiceFilter;

    // Collect tags
    var tagSet = {};
    (hub.chapters || []).forEach(function (ch) {
      (ch.practiceFilterTags || []).forEach(function (t) { tagSet[t] = true; });
    });
    allEx.forEach(function (ex) {
      (ex.tags || []).forEach(function (t) { tagSet[t] = true; });
    });
    var allTags = Object.keys(tagSet).sort();

    var filtered = allEx.filter(function (ex) {
      if (!ex) return false;
      var isSolved = Boolean(solvedIds[ex.id]);
      var isWeak = Boolean(lh.weakTasks[ex.id]);
      if (pf.weakness === 'weak' && !isWeak) return false;
      if (pf.weakness === 'unsolved' && isSolved) return false;
      if (pf.weakness === 'solved' && !isSolved) return false;
      if (pf.relevance !== 'all' && (ex.examRelevance || 'medium') !== pf.relevance) return false;
      if (pf.difficulty !== 'all' && normalizeDifficulty(ex.difficulty || ex.difficultyLevel) !== pf.difficulty) return false;
      if (pf.tag !== 'all') {
        var tags = ex.tags || [];
        var cat = String(ex.category || '');
        var sec = String(ex.section || '');
        var matchTag = tags.indexOf(pf.tag) !== -1 || cat.toLowerCase().indexOf(pf.tag.toLowerCase()) !== -1 || sec.toLowerCase().indexOf(pf.tag.toLowerCase()) !== -1;
        if (!matchTag) return false;
      }
      if (pf.query) {
        var q = pf.query.toLowerCase();
        var hay = (String(ex.title || '') + ' ' + String(ex.description || '') + ' ' + String(ex.sourceRef || '') + ' ' + (ex.tags || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    ui._lastPracticeList = filtered;

    var weakTotal = allEx.filter(function (e) { return Boolean(lh.weakTasks[e.id]); }).length;
    var solvedTotal = allEx.filter(function (e) { return Boolean(solvedIds[e.id]); }).length;

    var cardsHtml = filtered.slice(0, 60).map(function (ex) {
      var isSolved = Boolean(solvedIds[ex.id]);
      var isWeak = Boolean(lh.weakTasks[ex.id]);
      var rel = RELEVANCE_META[ex.examRelevance] || RELEVANCE_META.medium;
      var diffNorm = normalizeDifficulty(ex.difficulty || ex.difficultyLevel);
      var diffLabel = diffNorm === 'easy' ? 'Leicht' : diffNorm === 'hard' ? 'Schwer' : 'Mittel';
      var diffCls = diffNorm === 'easy'
        ? 'bg-ide-green/15 text-ide-green border-ide-green/30'
        : diffNorm === 'hard'
          ? 'bg-ide-red/15 text-ide-red border-ide-red/30'
          : 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30';

      return (
        '<div class="sunset-card p-4 flex flex-col justify-between gap-3 ' + (isWeak ? 'border-ide-red/45' : isSolved ? 'border-ide-green/40' : '') + '">' +
          '<div class="space-y-2">' +
            '<div class="flex flex-wrap items-center justify-between gap-1.5">' +
              '<div class="flex flex-wrap items-center gap-1.5">' +
                '<span class="px-2 py-0.5 rounded text-[10px] font-bold border ' + diffCls + '">' + diffLabel + '</span>' +
                '<span class="px-2 py-0.5 rounded text-[10px] font-bold border ' + rel.cls + '">' + escHtml(rel.label) + '</span>' +
                (isWeak ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-ide-red/20 text-ide-red border border-ide-red/40">⚠ Schwäche</span>' : '') +
              '</div>' +
              (isSolved ? '<span class="text-[11px] font-mono font-bold text-ide-green">✓ Gelöst</span>' : '') +
            '</div>' +
            '<h4 class="text-sm font-bold text-white leading-snug">' + escHtml(ex.title) + '</h4>' +
            '<p class="text-xs text-ide-muted line-clamp-2 leading-relaxed">' + escHtml(ex.description) + '</p>' +
            (ex.sourceRef ? '<div class="text-[10px] font-mono text-ide-cyan">📄 ' + escHtml(ex.sourceRef) + '</div>' : '') +
            (Array.isArray(ex.tags) && ex.tags.length ? (
              '<div class="flex flex-wrap gap-1">' +
                ex.tags.slice(0, 4).map(function (t) {
                  return '<span class="px-1.5 py-0.5 rounded bg-ide-bg border border-ide-border text-[10px] text-ide-muted">#' + escHtml(t) + '</span>';
                }).join('') +
              '</div>'
            ) : '') +
          '</div>' +
          '<div class="pt-2.5 border-t border-ide-border flex items-center justify-between gap-2">' +
            '<button type="button" data-dle-action="toggle-weak-task" data-ex-id="' + escHtml(ex.id) + '" ' +
              'class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ' +
                (isWeak ? 'bg-ide-red/15 text-ide-red border-ide-red/35' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white') + '">' +
              (isWeak ? 'Schwäche lösen' : '+ Schwäche') +
            '</button>' +
            '<button type="button" data-dle-action="open-exercise" data-ex-id="' + escHtml(ex.id) + '" ' +
              'class="btn-cta px-3 py-1.5 text-xs font-bold">' +
              (hub.subjectId === 'soop-java' && ex.kind !== 'theory' ? 'In Java-IDE öffnen →' : 'Aufgabe starten →') +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div>' +
              '<h2 class="font-display text-lg font-bold text-white">Gezielt üben (' + filtered.length + ' von ' + allEx.length + ' Aufgaben)</h2>' +
              '<p class="text-xs text-ide-muted">Gelöst: ' + solvedTotal + '/' + allEx.length + ' · Markierte Schwächen: ' + weakTotal + '</p>' +
            '</div>' +
            '<button type="button" data-dle-action="reset-practice-filters" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-ide-bg border border-ide-border text-ide-muted hover:text-white">Filter zurücksetzen</button>' +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">' +
            '<select data-dle-filter="weakness" class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 text-xs text-ide-text">' +
              '<option value="all"' + (pf.weakness === 'all' ? ' selected' : '') + '>Status: Alle</option>' +
              '<option value="weak"' + (pf.weakness === 'weak' ? ' selected' : '') + '>Nur Schwächen (' + weakTotal + ')</option>' +
              '<option value="unsolved"' + (pf.weakness === 'unsolved' ? ' selected' : '') + '>Noch ungelöst</option>' +
              '<option value="solved"' + (pf.weakness === 'solved' ? ' selected' : '') + '>Bereits gelöst</option>' +
            '</select>' +
            '<select data-dle-filter="relevance" class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 text-xs text-ide-text">' +
              '<option value="all"' + (pf.relevance === 'all' ? ' selected' : '') + '>Relevanz: Alle</option>' +
              '<option value="high"' + (pf.relevance === 'high' ? ' selected' : '') + '>Klausur-Kern (High)</option>' +
              '<option value="medium"' + (pf.relevance === 'medium' ? ' selected' : '') + '>Relevant (Medium)</option>' +
              '<option value="low"' + (pf.relevance === 'low' ? ' selected' : '') + '>Basis (Low)</option>' +
            '</select>' +
            '<select data-dle-filter="difficulty" class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 text-xs text-ide-text">' +
              '<option value="all"' + (pf.difficulty === 'all' ? ' selected' : '') + '>Schwierigkeit: Alle</option>' +
              '<option value="easy"' + (pf.difficulty === 'easy' ? ' selected' : '') + '>Leicht</option>' +
              '<option value="medium"' + (pf.difficulty === 'medium' ? ' selected' : '') + '>Mittel</option>' +
              '<option value="hard"' + (pf.difficulty === 'hard' ? ' selected' : '') + '>Schwer</option>' +
            '</select>' +
            '<select data-dle-filter="tag" class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 text-xs text-ide-text">' +
              '<option value="all"' + (pf.tag === 'all' ? ' selected' : '') + '>Thema / Tag: Alle</option>' +
              allTags.map(function (t) {
                return '<option value="' + escHtml(t) + '"' + (pf.tag === t ? ' selected' : '') + '>#' + escHtml(t) + '</option>';
              }).join('') +
            '</select>' +
            '<input type="search" data-dle-filter="query" value="' + escHtml(pf.query) + '" placeholder="Suche Titel, Tag, Quelle…" ' +
              'class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 text-xs text-ide-text placeholder:text-ide-muted" />' +
          '</div>' +
        '</div>' +

        (ui.inlineTask ? renderInlineTaskBox(ui.inlineTask) : '') +

        (filtered.length
          ? '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' + cardsHtml + '</div>' +
            (filtered.length > 60 ? '<div class="text-center text-xs text-ide-muted py-2">Zeige die ersten 60 von ' + filtered.length + ' Treffern — verfeinere die Filter für gezieltere Auswahl.</div>' : '')
          : '<div class="sunset-card p-8 text-center text-sm text-ide-muted">Keine Aufgaben für diese Filter gefunden.</div>') +
      '</div>'
    );
  }

  function renderInlineTaskBox(inlineObj) {
    var t = inlineObj.task;
    var opts = Array.isArray(t.options) ? t.options : [];
    var isMc = opts.length > 0;
    return (
      '<div class="sunset-card p-5 space-y-3 border-ide-blue/50">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<div class="text-sm font-bold text-white">' + escHtml(t.title) + '</div>' +
          '<button type="button" data-dle-action="close-inline-task" class="px-2.5 py-1 rounded-lg text-xs bg-ide-bg border border-ide-border text-ide-muted hover:text-white">Schließen ✕</button>' +
        '</div>' +
        '<p class="text-xs sm:text-sm text-ide-text whitespace-pre-wrap">' + escHtml(t.description) + '</p>' +
        (isMc
          ? '<div class="space-y-1.5">' + opts.map(function (o, i) {
              var sel = inlineObj.selectedIndices.indexOf(i) !== -1;
              return (
                '<button type="button" data-dle-action="inline-toggle-opt" data-opt-idx="' + i + '" ' +
                  'class="w-full text-left px-3 py-2 rounded-xl border text-xs transition ' +
                    (sel ? 'bg-ide-blue/20 border-ide-blue text-white' : 'bg-ide-bg border-ide-border text-ide-text hover:border-ide-blue/40') + '">' +
                  '<span class="font-mono mr-2">' + String.fromCharCode(65 + i) + ')</span>' + escHtml(o) +
                '</button>'
              );
            }).join('') + '</div>'
          : '<textarea data-dle-input="inline-text" rows="3" placeholder="Antwort eingeben…" class="w-full rounded-xl bg-ide-bg border border-ide-border p-3 text-xs text-ide-text">' + escHtml(inlineObj.text || '') + '</textarea>') +
        '<div class="flex items-center gap-2">' +
          '<button type="button" data-dle-action="inline-check" class="btn-cta px-4 py-2 text-xs font-bold">Antwort prüfen</button>' +
        '</div>' +
        (inlineObj.evaluated ? (
          '<div class="p-3 rounded-xl border ' + (inlineObj.evaluated.passed ? 'bg-ide-green/10 border-ide-green/40 text-ide-green' : 'bg-ide-red/10 border-ide-red/40 text-ide-red') + ' text-xs space-y-1">' +
            '<div class="font-bold">' + (inlineObj.evaluated.passed ? '✓ Richtig!' : '✗ Noch nicht ganz richtig') + '</div>' +
            (t.workedSolution || t.explanation ? '<div class="text-ide-text whitespace-pre-wrap">' + escHtml(t.workedSolution || t.explanation) + '</div>' : '') +
          '</div>'
        ) : '') +
      '</div>'
    );
  }

  /* -----------------------------------------------------------------------
     MODE 3: PRÜFUNGS-SIMULATOR
     ----------------------------------------------------------------------- */
  function stopSimulatorTimer() {
    if (ui.sim.timerHandle) {
      clearInterval(ui.sim.timerHandle);
      ui.sim.timerHandle = null;
    }
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildSimulatorQuestions(hub, count, mode) {
    var allEx = getSubjectExercises(hub.subjectId);
    var pool = [];

    // E-Gov official 50-SC bank first!
    if (hub.subjectId === 'egov' && hub.specialTools && hub.specialTools['egov-testat-sim'] && Array.isArray(hub.specialTools['egov-testat-sim'].questionBank)) {
      var bank = hub.specialTools['egov-testat-sim'].questionBank.map(function (q) {
        return {
          id: q.id,
          title: q.q,
          description: q.q,
          category: q.topic || 'E-Gov',
          qType: 'mc',
          kind: 'theory',
          options: q.options,
          correctIndices: [q.correct],
          singleChoice: true,
          points: 2,
          workedSolution: 'Richtige Antwort: ' + (q.options && q.options[q.correct] ? q.options[q.correct] : ''),
          tags: [q.topic || 'E-Gov']
        };
      });
      pool = pool.concat(bank);
    }

    // Add subject exercises
    var normalizedEx = allEx.map(function (ex) {
      var qType = ex.qType || (Array.isArray(ex.options) && ex.options.length ? 'mc' : (ex.kind === 'theory' ? 'text' : 'code'));
      return {
        id: ex.id,
        title: ex.title,
        description: ex.description || ex.title,
        category: ex.category || ex.section || (ex.tags && ex.tags[0]) || 'Allgemein',
        qType: qType,
        kind: ex.kind || (qType === 'code' ? 'java' : 'theory'),
        options: Array.isArray(ex.options) ? ex.options : null,
        correctIndices: Array.isArray(ex.correctIndices) ? ex.correctIndices : [],
        statements: Array.isArray(ex.statements) ? ex.statements : null,
        singleChoice: mode === 'strict-sc' || (Array.isArray(ex.correctIndices) && ex.correctIndices.length === 1),
        sampleAnswer: ex.sampleAnswer || '',
        acceptedKeywords: ex.acceptedKeywords || [],
        workedSolution: ex.workedSolution || ex.explanation || '',
        commonMistakes: ex.commonMistakes || [],
        hints: ex.hints || (ex.hint ? [ex.hint] : []),
        template: ex.template || '',
        points: mode === 'strict-sc' ? 2 : 10,
        examRelevance: ex.examRelevance || 'medium',
        sourceRef: ex.sourceRef || ''
      };
    });

    if (mode === 'strict-sc') {
      // Strictly prefer single-choice questions
      var scEx = normalizedEx.filter(function (q) { return q.options && q.options.length >= 2 && q.correctIndices.length === 1; });
      // Deduplicate by id
      var seen = {};
      var combined = [];
      pool.concat(scEx).forEach(function (q) {
        if (!seen[q.id]) { seen[q.id] = true; combined.push(q); }
      });
      return shuffleArray(combined).slice(0, count);
    }

    // Prioritize high-examRelevance tasks while keeping variety
    var highPool = shuffleArray(normalizedEx.filter(function (q) { return q.examRelevance === 'high'; }));
    var otherPool = shuffleArray(normalizedEx.filter(function (q) { return q.examRelevance !== 'high'; }));
    return highPool.concat(otherPool).slice(0, Math.min(count, normalizedEx.length));
  }

  function startSimulator(hub, presetType) {
    stopSimulatorTimer();
    var simCfg = (hub.examInfo && hub.examInfo.simulatorConfig) || { durationMinutes: 60, questionCount: 20, passScorePercent: 50, mode: 'exam' };
    var durationMin = presetType === 'sprint' ? 15 : (simCfg.durationMinutes || 60);
    var qCount = presetType === 'sprint' ? 10 : (simCfg.questionCount || 20);
    var mode = simCfg.mode || 'exam';

    var questions = buildSimulatorQuestions(hub, qCount, mode);
    if (!questions.length) {
      toast('Keine Simulator-Fragen für dieses Fach gefunden.', 'warn');
      return;
    }

    ui.sim = {
      running: true,
      finished: false,
      presetType: presetType,
      config: {
        durationMinutes: durationMin,
        questionCount: questions.length,
        passScorePercent: simCfg.passScorePercent || 50,
        mode: mode,
        aidsBanner: simCfg.aidsBanner || (hub.examInfo && hub.examInfo.permittedMaterials) || ''
      },
      questions: questions,
      answers: {},
      flagged: {},
      currentIdx: 0,
      remainingSec: durationMin * 60,
      totalSec: durationMin * 60,
      timerHandle: null,
      report: null,
      showReview: false
    };

    ui.sim.timerHandle = setInterval(function () {
      if (!ui.sim.running || ui.sim.finished) {
        stopSimulatorTimer();
        return;
      }
      ui.sim.remainingSec = Math.max(0, ui.sim.remainingSec - 1);
      var el = document.getElementById('dle-sim-timer');
      if (el) {
        el.textContent = formatDurationMMSS(ui.sim.remainingSec);
        if (ui.sim.remainingSec <= 300) el.classList.add('text-ide-red');
      }
      if (ui.sim.remainingSec <= 0) {
        finishSimulator(hub);
      }
    }, 1000);

    renderCurrent();
  }

  function evaluateSimulatorQuestion(q, ans) {
    ans = ans || {};
    if (q.qType === 'kprim' && Array.isArray(q.statements)) {
      var kprim = ans.kprim || {};
      var hits = 0;
      q.statements.forEach(function (st, i) {
        var expected = st.correct ? '+' : '-';
        if (kprim[i] === expected) hits++;
      });
      var ratio = q.statements.length ? hits / q.statements.length : 0;
      return {
        ratio: ratio,
        passed: ratio >= 0.75,
        feedback: hits + '/' + q.statements.length + ' Aussagen korrekt'
      };
    }
    if (Array.isArray(q.options) && q.options.length) {
      var sel = Array.isArray(ans.selectedIndices) ? ans.selectedIndices : [];
      var corr = Array.isArray(q.correctIndices) ? q.correctIndices : [];
      if (!sel.length) return { ratio: 0, passed: false, feedback: 'Keine Option gewählt' };
      var exact = sel.length === corr.length && corr.every(function (c) { return sel.indexOf(c) !== -1; });
      if (exact) return { ratio: 1, passed: true, feedback: 'Korrekt' };
      if (corr.length > 1) {
        var rightPicks = sel.filter(function (s) { return corr.indexOf(s) !== -1; }).length;
        var wrongPicks = sel.filter(function (s) { return corr.indexOf(s) === -1; }).length;
        var partial = Math.max(0, (rightPicks - wrongPicks) / corr.length);
        return { ratio: partial, passed: partial >= 0.5, feedback: rightPicks + '/' + corr.length + ' richtige Optionen' };
      }
      return { ratio: 0, passed: false, feedback: 'Falsch gewählt' };
    }
    // Text / Calc / Proof / Code
    var userText = String(ans.text || '').trim();
    if (!userText) return { ratio: 0, passed: false, feedback: 'Keine Antwort eingegeben' };
    if (typeof global.AssessmentEngine !== 'undefined' && typeof global.AssessmentEngine.evaluateFreeText === 'function') {
      var res = global.AssessmentEngine.evaluateFreeText(q, userText);
      var r = typeof res.score === 'number' ? res.score / 100 : (res.passed ? 1 : 0);
      return { ratio: r, passed: Boolean(res.passed), feedback: res.feedback || '' };
    }
    var norm = userText.toLowerCase();
    var kw = Array.isArray(q.acceptedKeywords) ? q.acceptedKeywords : [];
    if (kw.length) {
      var matched = kw.filter(function (k) { return norm.indexOf(String(k).toLowerCase()) !== -1; }).length;
      var ratioKw = matched / kw.length;
      return { ratio: ratioKw, passed: ratioKw >= 0.5, feedback: matched + '/' + kw.length + ' Schlüsselbegriffe' };
    }
    return { ratio: userText.length >= 15 ? 0.7 : 0.3, passed: userText.length >= 15, feedback: 'Selbstkontrolle anhand Musterlösung empfohlen' };
  }

  function scoreToGrade(pct) {
    if (typeof global.AssessmentEngine !== 'undefined' && typeof global.AssessmentEngine.scoreToGermanGrade === 'function') {
      return global.AssessmentEngine.scoreToGermanGrade(pct);
    }
    if (pct >= 95) return { grade: '1,0', label: 'Sehr gut', passed: true };
    if (pct >= 90) return { grade: '1,3', label: 'Sehr gut', passed: true };
    if (pct >= 85) return { grade: '1,7', label: 'Gut', passed: true };
    if (pct >= 80) return { grade: '2,0', label: 'Gut', passed: true };
    if (pct >= 75) return { grade: '2,3', label: 'Gut', passed: true };
    if (pct >= 70) return { grade: '2,7', label: 'Befriedigend', passed: true };
    if (pct >= 65) return { grade: '3,0', label: 'Befriedigend', passed: true };
    if (pct >= 60) return { grade: '3,3', label: 'Befriedigend', passed: true };
    if (pct >= 55) return { grade: '3,7', label: 'Ausreichend', passed: true };
    if (pct >= 50) return { grade: '4,0', label: 'Ausreichend', passed: true };
    return { grade: '5,0', label: 'Nicht bestanden', passed: false };
  }

  function finishSimulator(hub) {
    stopSimulatorTimer();
    ui.sim.running = false;
    ui.sim.finished = true;

    var lh = loadLearnHubData();
    var totalPts = 0;
    var earnedPts = 0;
    var topicStats = {};
    var items = [];
    var weakTopics = [];

    ui.sim.questions.forEach(function (q, i) {
      var pts = q.points || 10;
      totalPts += pts;
      var ev = evaluateSimulatorQuestion(q, ui.sim.answers[i]);
      var got = round2(pts * ev.ratio);
      earnedPts += got;
      var cat = q.category || 'Allgemein';
      if (!topicStats[cat]) topicStats[cat] = { topic: cat, total: 0, earned: 0, wrongCount: 0 };
      topicStats[cat].total += pts;
      topicStats[cat].earned += got;

      if (!ev.passed) {
        topicStats[cat].wrongCount++;
        // Auto-flag weak tasks & enqueue into SM-2!
        if (q.id) {
          lh.weakTasks[q.id] = {
            subjectId: hub.subjectId,
            exId: q.id,
            title: q.title,
            topic: cat,
            score: Math.round(ev.ratio * 100),
            updatedAt: Date.now()
          };
          var srsKey = 'task:' + hub.subjectId + ':' + q.id;
          lh.srsItems[srsKey] = sm2Schedule(lh.srsItems[srsKey], 1, {
            key: srsKey,
            subjectId: hub.subjectId,
            kind: 'task',
            refId: q.id,
            title: q.title,
            subtitle: 'Aus Prüfungs-Simulator (' + cat + ')'
          });
        }
      } else {
        markExerciseSolvedInProfile(q.id);
      }
      items.push({ q: q, ans: ui.sim.answers[i], ev: ev, got: got, max: pts });
    });

    var pct = totalPts > 0 ? Math.round((earnedPts / totalPts) * 100) : 0;
    var gradeInfo = scoreToGrade(pct);
    var passPct = (ui.sim.config && ui.sim.config.passScorePercent) || 50;
    var passed = pct >= passPct;

    var breakdown = Object.keys(topicStats).map(function (k) {
      var st = topicStats[k];
      var tPct = st.total > 0 ? Math.round((st.earned / st.total) * 100) : 0;
      if (tPct < 60) weakTopics.push(k);
      return { topic: k, percent: tPct, wrongCount: st.wrongCount };
    }).sort(function (a, b) { return a.percent - b.percent; });

    lh.simHistory.unshift({
      subjectId: hub.subjectId,
      date: new Date().toISOString(),
      scorePercent: pct,
      points: round2(earnedPts),
      maxPoints: totalPts,
      passed: passed,
      weakTopics: weakTopics
    });
    lh.simHistory = lh.simHistory.slice(0, 30);
    saveLearnHubData(lh);

    ui.sim.report = {
      pct: pct,
      earnedPts: round2(earnedPts),
      totalPts: totalPts,
      grade: gradeInfo.grade,
      label: gradeInfo.label,
      passed: passed,
      elapsedSec: (ui.sim.totalSec || 0) - (ui.sim.remainingSec || 0),
      breakdown: breakdown,
      weakTopics: weakTopics,
      items: items
    };
    renderCurrent();
  }

  function renderSimulatorMode(hub, lh) {
    var examInfo = hub.examInfo || {};
    var simCfg = examInfo.simulatorConfig || {};
    var days = daysUntil(examInfo.date);

    var bannerHtml = (
      '<div class="sunset-card p-4 sm:p-5 space-y-2 border-ide-orange/35">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2">' +
            '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-orange/15 text-ide-orange border border-ide-orange/35">Prüfungsregeln & Hilfsmittel</span>' +
            (examInfo.date ? '<span class="text-xs font-mono text-ide-muted">Termin: ' + escHtml(examInfo.date) + (days !== null && days >= 0 ? ' (in ' + days + ' Tagen)' : '') + '</span>' : '') +
          '</div>' +
          '<span class="text-xs font-mono text-ide-cyan">' + (examInfo.durationMinutes || simCfg.durationMinutes || 60) + ' Min.</span>' +
        '</div>' +
        '<div class="text-xs sm:text-sm font-semibold text-white">' + escHtml(examInfo.format || hub.title) + '</div>' +
        '<div class="text-xs text-ide-yellow">📋 ' + escHtml(simCfg.aidsBanner || examInfo.permittedMaterials || 'Keine Angabe') + '</div>' +
        (hub.subjectId === 'egov'
          ? '<div class="pt-1"><button type="button" onclick="if(window.EvaExamPage)EvaExamPage.openExam(\'egov-testat-original\')" class="btn-cta px-4 py-2 text-xs font-bold">Im originalen EvaExam-Bogen öffnen (50 SC + 3 Offene) →</button></div>'
          : '') +
      '</div>'
    );

    if (ui.sim.running && ui.sim.questions.length) {
      var idx = ui.sim.currentIdx;
      var q = ui.sim.questions[idx];
      var ans = ui.sim.answers[idx] || {};
      var answeredCount = ui.sim.questions.filter(function (_, i) {
        var a = ui.sim.answers[i];
        return a && ((a.selectedIndices && a.selectedIndices.length) || (a.kprim && Object.keys(a.kprim).length) || (a.text && a.text.trim()));
      }).length;

      var navPills = ui.sim.questions.map(function (_, i) {
        var a = ui.sim.answers[i];
        var hasAns = a && ((a.selectedIndices && a.selectedIndices.length) || (a.kprim && Object.keys(a.kprim).length) || (a.text && a.text.trim()));
        var isCur = i === idx;
        var isFlag = Boolean(ui.sim.flagged[i]);
        return (
          '<button type="button" data-dle-action="sim-goto" data-idx="' + i + '" title="Frage ' + (i + 1) + (isFlag ? ' (Markiert)' : '') + '" ' +
            'class="px-2 min-w-[2rem] h-8 rounded-lg text-xs font-mono font-bold border transition ' +
              (isCur ? 'bg-ide-blue text-white border-ide-blue' : isFlag ? 'bg-ide-orange/20 text-ide-orange border-ide-orange/50' : hasAns ? 'bg-ide-green/15 text-ide-green border-ide-green/40' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' +
            (i + 1) + (isFlag ? '⚑' : '') +
          '</button>'
        );
      }).join('');

      var bodyInputHtml = '';
      if (q.qType === 'kprim' && Array.isArray(q.statements)) {
        var kp = ans.kprim || {};
        bodyInputHtml = '<div class="space-y-2">' + q.statements.map(function (st, sIdx) {
          var v = kp[sIdx] || '';
          return (
            '<div class="p-3 rounded-xl bg-ide-bg/70 border border-ide-border flex items-center justify-between gap-3">' +
              '<div class="text-xs sm:text-sm text-ide-text">' + escHtml(st.text) + '</div>' +
              '<div class="flex items-center gap-1.5 shrink-0">' +
                '<button type="button" data-dle-action="sim-kprim" data-sidx="' + sIdx + '" data-val="+" class="w-9 h-8 rounded-lg border font-mono text-xs font-bold ' + (v === '+' ? 'bg-ide-cyan/25 border-ide-cyan text-ide-cyan' : 'bg-ide-surface border-ide-border text-ide-muted') + '">[+]</button>' +
                '<button type="button" data-dle-action="sim-kprim" data-sidx="' + sIdx + '" data-val="-" class="w-9 h-8 rounded-lg border font-mono text-xs font-bold ' + (v === '-' ? 'bg-ide-cyan/25 border-ide-cyan text-ide-cyan' : 'bg-ide-surface border-ide-border text-ide-muted') + '">[-]</button>' +
              '</div>' +
            '</div>'
          );
        }).join('') + '</div>';
      } else if (Array.isArray(q.options) && q.options.length) {
        var sel = Array.isArray(ans.selectedIndices) ? ans.selectedIndices : [];
        bodyInputHtml = (
          '<div class="text-[11px] text-ide-muted mb-2">' + (q.singleChoice ? 'Single-Choice (1 Antwort wählen)' : 'Multiple-Choice (eine oder mehrere Antworten)') + '</div>' +
          '<div class="space-y-2">' + q.options.map(function (opt, oIdx) {
            var checked = sel.indexOf(oIdx) !== -1;
            return (
              '<button type="button" data-dle-action="sim-toggle-opt" data-opt-idx="' + oIdx + '" ' +
                'class="w-full text-left px-4 py-3 rounded-xl border transition flex items-center gap-3 ' +
                  (checked ? 'bg-ide-blue/15 border-ide-blue text-white' : 'bg-ide-bg/60 border-ide-border text-ide-text hover:border-ide-blue/40') + '">' +
                '<span class="w-6 h-6 rounded-full border flex items-center justify-center text-xs font-mono font-bold shrink-0 ' + (checked ? 'border-ide-blue bg-ide-blue/25 text-ide-blue' : 'border-ide-border text-ide-muted') + '">' +
                  String.fromCharCode(65 + oIdx) +
                '</span>' +
                '<span class="text-xs sm:text-sm leading-snug">' + escHtml(opt) + '</span>' +
              '</button>'
            );
          }).join('') + '</div>'
        );
      } else {
        bodyInputHtml = (
          '<textarea data-dle-input="sim-text" rows="6" placeholder="Deine Lösung / Rechenweg / Code-Entwurf…"' +
            'class="w-full rounded-xl bg-ide-bg border border-ide-border p-3 font-mono text-xs sm:text-sm text-ide-text focus:outline-none focus:border-ide-blue">' +
            escHtml(ans.text || (q.kind === 'java' ? q.template : '') || '') +
          '</textarea>'
        );
      }

      return (
        '<div class="space-y-4">' +
          bannerHtml +
          '<div class="sunset-card p-4 flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3">' +
              '<div id="dle-sim-timer" class="px-3 py-1.5 rounded-xl bg-ide-bg border border-ide-border font-mono text-base font-bold ' + (ui.sim.remainingSec <= 300 ? 'text-ide-red' : 'text-ide-cyan') + '">' +
                formatDurationMMSS(ui.sim.remainingSec) +
              '</div>' +
              '<div class="text-xs text-ide-muted">Frage <strong class="text-white">' + (idx + 1) + '</strong> / ' + ui.sim.questions.length + ' · Beantwortet: ' + answeredCount + '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-dle-action="sim-flag" class="px-3 py-1.5 rounded-lg text-xs font-semibold border ' + (ui.sim.flagged[idx] ? 'bg-ide-orange/20 text-ide-orange border-ide-orange/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">⚑ Markieren</button>' +
              '<button type="button" data-dle-action="sim-abort" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-ide-bg border border-ide-border text-ide-muted hover:text-ide-red">Abbrechen</button>' +
              '<button type="button" data-dle-action="sim-finish" class="btn-cta px-4 py-1.5 text-xs font-bold">Abgeben & Auswerten</button>' +
            '</div>' +
          '</div>' +

          '<div class="sunset-card p-3 flex flex-wrap gap-1.5">' + navPills + '</div>' +

          '<div class="sunset-card p-5 space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-elevated border border-ide-border text-ide-cyan">' + escHtml(q.category) + '</span>' +
              '<span class="text-xs font-mono text-ide-muted">' + (q.points || 10) + ' Punkte</span>' +
            '</div>' +
            '<h3 class="text-base font-bold text-white leading-snug">' + escHtml(q.title) + '</h3>' +
            (q.description && q.description !== q.title ? '<p class="text-xs sm:text-sm text-ide-muted whitespace-pre-wrap leading-relaxed">' + escHtml(q.description) + '</p>' : '') +
            bodyInputHtml +
            '<div class="pt-3 border-t border-ide-border flex items-center justify-between gap-2">' +
              '<button type="button" data-dle-action="sim-prev" ' + (idx === 0 ? 'disabled ' : '') + 'class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-ide-bg border border-ide-border text-ide-text disabled:opacity-40">← Vorherige</button>' +
              '<button type="button" data-dle-action="sim-next" class="btn-cta px-4 py-2 text-xs font-bold">' + (idx + 1 >= ui.sim.questions.length ? 'Jetzt auswerten →' : 'Nächste Frage →') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    if (ui.sim.finished && ui.sim.report) {
      var rep = ui.sim.report;
      return (
        '<div class="space-y-4">' +
          bannerHtml +
          '<div class="sunset-card p-5 space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-3">' +
              '<div>' +
                '<div class="text-xs font-mono text-ide-muted">Sofort-Auswertung · Dauer ' + formatDurationMMSS(rep.elapsedSec) + '</div>' +
                '<h2 class="font-display text-2xl font-bold text-white">' + rep.pct + '% (' + rep.earnedPts + ' / ' + rep.totalPts + ' Pkt.) · Note ' + escHtml(rep.grade) + '</h2>' +
                '<div class="text-xs mt-1 ' + (rep.passed ? 'text-ide-green' : 'text-ide-red') + '">' + (rep.passed ? '✓ Bestanden (' + escHtml(rep.label) + ')' : '✗ Unter Bestehensgrenze — Schwächen wurden automatisch in SM-2 & Gezielt üben vorgemerkt') + '</div>' +
              '</div>' +
              '<div class="flex flex-wrap gap-2">' +
                '<button type="button" data-dle-action="sim-toggle-review" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-ide-bg border border-ide-border text-white hover:border-ide-blue/50">' +
                  (ui.sim.showReview ? 'Lösungen ausblenden' : 'Alle Lösungen prüfen') +
                '</button>' +
                (rep.weakTopics.length ? '<button type="button" data-dle-action="sim-practice-weak" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-ide-red/15 text-ide-red border border-ide-red/40">Schwächen jetzt üben →</button>' : '') +
                '<button type="button" data-dle-action="sim-start" data-preset="official" class="btn-cta px-4 py-2 text-xs font-bold">Neuer Durchlauf</button>' +
              '</div>' +
            '</div>' +

            '<div class="space-y-2 pt-3 border-t border-ide-border">' +
              '<div class="text-xs font-bold text-white">Themen-Stärken & Schwächen-Analyse</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                rep.breakdown.map(function (b) {
                  var barCls = b.percent >= 75 ? 'bg-ide-green' : b.percent >= 50 ? 'bg-ide-yellow' : 'bg-ide-red';
                  return (
                    '<div class="p-3 rounded-xl bg-ide-bg/70 border border-ide-border space-y-1.5">' +
                      '<div class="flex items-center justify-between text-xs">' +
                        '<span class="font-semibold text-white truncate">' + escHtml(b.topic) + '</span>' +
                        '<span class="font-mono font-bold text-ide-text">' + b.percent + '%</span>' +
                      '</div>' +
                      '<div class="h-1.5 rounded-full bg-ide-surface overflow-hidden"><div class="h-full rounded-full ' + barCls + '" style="width:' + b.percent + '%"></div></div>' +
                      (b.percent < 75
                        ? '<button type="button" data-dle-action="sim-open-topic-learn" data-topic="' + escHtml(b.topic) + '" class="mt-1 text-[11px] font-semibold text-ide-cyan hover:underline">Schwachstelle im Lernpfad öffnen →</button>'
                        : '') +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +

          (ui.sim.showReview ? (
            '<div class="space-y-3">' +
              rep.items.map(function (it, i) {
                return (
                  '<div class="sunset-card p-4 space-y-2 border ' + (it.ev.passed ? 'border-ide-green/35' : 'border-ide-red/40') + '">' +
                    '<div class="flex items-center justify-between gap-2 text-xs">' +
                      '<span class="font-bold ' + (it.ev.passed ? 'text-ide-green' : 'text-ide-red') + '">' + (it.ev.passed ? '✓' : '✗') + ' Frage ' + (i + 1) + ' · ' + escHtml(it.q.category) + '</span>' +
                      '<span class="font-mono text-ide-muted">' + it.got + '/' + it.max + ' Pkt. · ' + escHtml(it.ev.feedback) + '</span>' +
                    '</div>' +
                    '<div class="text-sm font-semibold text-white">' + escHtml(it.q.title) + '</div>' +
                    (it.q.workedSolution ? '<div class="p-3 rounded-xl bg-ide-bg/70 border border-ide-border text-xs text-ide-text whitespace-pre-wrap">' + escHtml(it.q.workedSolution) + '</div>' : '') +
                  '</div>'
                );
              }).join('') +
            '</div>'
          ) : '') +
        '</div>'
      );
    }

    // Lobby / Start Screen
    var hist = (lh.simHistory || []).filter(function (h) { return h && h.subjectId === hub.subjectId; }).slice(0, 5);
    return (
      '<div class="space-y-4">' +
        bannerHtml +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          '<div class="sunset-card p-5 flex flex-col justify-between gap-4">' +
            '<div class="space-y-2">' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-blue/15 text-ide-blue border border-ide-blue/35">Original-Modus</span>' +
              '<h3 class="font-display text-lg font-bold text-white">' +
                (hub.subjectId === 'egov' ? 'E-Testat-Simulator (50 SC · 60 Min)' : 'Prüfungs-Simulator (' + (simCfg.questionCount || 20) + ' Aufgaben · ' + (simCfg.durationMinutes || 60) + ' Min)') +
              '</h3>' +
              '<p class="text-xs text-ide-muted leading-relaxed">' +
                'Simuliert die echte Prüfung mit Live-Countdown, Bewertung und automatischer Themen-Schwächenanalyse.' +
              '</p>' +
            '</div>' +
            '<button type="button" data-dle-action="sim-start" data-preset="official" class="btn-cta w-full py-2.5 text-xs font-bold">Prüfungs-Simulator starten →</button>' +
          '</div>' +

          '<div class="sunset-card p-5 flex flex-col justify-between gap-4">' +
            '<div class="space-y-2">' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-cyan/15 text-ide-cyan border border-ide-cyan/35">Kurz-Check</span>' +
              '<h3 class="font-display text-lg font-bold text-white">15-Minuten-Sprint (10 Aufgaben)</h3>' +
              '<p class="text-xs text-ide-muted leading-relaxed">' +
                'Kompakter Themen-Mix mit hohem Klausurfokus für zwischendurch. Schwächen wandern direkt in deine SM-2-Queue.' +
              '</p>' +
            '</div>' +
            '<button type="button" data-dle-action="sim-start" data-preset="sprint" class="w-full py-2.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-white text-xs font-bold transition">15-Min-Sprint starten →</button>' +
          '</div>' +
        '</div>' +

        (hist.length ? (
          '<div class="sunset-card p-4 space-y-2">' +
            '<div class="text-xs font-bold text-white">Letzte Simulator-Durchläufe</div>' +
            '<div class="space-y-1.5">' +
              hist.map(function (h) {
                return (
                  '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border flex items-center justify-between text-xs">' +
                    '<span class="text-ide-muted font-mono">' + escHtml(String(h.date || '').slice(0, 10)) + '</span>' +
                    '<span class="font-bold ' + (h.passed ? 'text-ide-green' : 'text-ide-red') + '">' + h.scorePercent + '% (' + h.points + '/' + h.maxPoints + ' Pkt.)</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        ) : '') +
      '</div>'
    );
  }

  /* -----------------------------------------------------------------------
     MODE 4: SPACED-REPETITION-QUEUE (SM-2)
     ----------------------------------------------------------------------- */
  function findConceptOrFeynman(subjectId, kind, refId) {
    var hub = getHubRegistry()[subjectId];
    if (!hub || !Array.isArray(hub.chapters)) return null;
    for (var i = 0; i < hub.chapters.length; i++) {
      var ch = hub.chapters[i];
      if (kind === 'concept' && Array.isArray(ch.concepts)) {
        var c = ch.concepts.find(function (x) { return x.id === refId; });
        if (c) return { chapter: ch, item: c };
      }
      if (kind === 'feynman' && Array.isArray(ch.feynmanChecks)) {
        var f = ch.feynmanChecks.find(function (x) { return x.id === refId; });
        if (f) return { chapter: ch, item: f };
      }
    }
    return null;
  }

  function renderSrsMode(hub) {
    var scopeId = ui.srs.scope === 'all' ? null : hub.subjectId;
    var due = getAllDueItems(scopeId);
    var allItems = getAllSrsItems(scopeId);
    var mastered = allItems.filter(function (i) { return (i.interval || 0) >= 7; }).length;

    var current = due.find(function (d) { return d.key === ui.srs.activeKey; }) || due[0] || null;
    if (current) ui.srs.activeKey = current.key;

    var frontHtml = '';
    var backHtml = '';
    if (current) {
      if (current.kind === 'concept') {
        var foundC = findConceptOrFeynman(current.subjectId, 'concept', current.refId);
        frontHtml = '<div class="text-base font-bold text-white">' + escHtml(current.title) + '</div>' +
          '<p class="text-xs text-ide-muted">Erkläre Intuition, formale Definition und typische Klausurfalle aus dem Gedächtnis.</p>';
        if (foundC) {
          backHtml =
            '<div class="space-y-2 text-xs">' +
              '<div class="intuition-box p-3"><strong class="text-ide-blue">Intuition:</strong> ' + escHtml(foundC.item.intuition) + '</div>' +
              '<div class="formal-box p-3"><strong class="text-ide-cyan">Formal:</strong> ' + escHtml(foundC.item.formal) +
                (foundC.item.latex ? '<div class="mt-2">' + renderLatex(foundC.item.latex, true) + '</div>' : '') +
              '</div>' +
              (foundC.item.examTrap ? '<div class="exam-trap-box p-3"><strong class="text-ide-red">Klausurfalle:</strong> ' + escHtml(foundC.item.examTrap) + '</div>' : '') +
            '</div>';
        }
      } else if (current.kind === 'feynman') {
        var foundF = findConceptOrFeynman(current.subjectId, 'feynman', current.refId);
        frontHtml = '<div class="text-sm font-bold text-white">' + escHtml(foundF ? foundF.item.prompt : current.title) + '</div>';
        backHtml = foundF
          ? '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-green/35 text-xs space-y-1">' +
              '<div class="font-bold text-ide-green">Musterantwort</div>' +
              '<p class="text-ide-text leading-relaxed">' + escHtml(foundF.item.modelAnswer) + '</p>' +
            '</div>'
          : '<div class="text-xs text-ide-muted">' + escHtml(current.subtitle) + '</div>';
      } else {
        var ex = getSubjectExercises(current.subjectId).find(function (e) { return e.id === current.refId; });
        frontHtml = '<div class="text-base font-bold text-white">' + escHtml(current.title) + '</div>' +
          (ex ? '<p class="text-xs text-ide-muted whitespace-pre-wrap">' + escHtml(ex.description) + '</p>' : '');
        backHtml = ex
          ? '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border text-xs space-y-2">' +
              '<div class="text-ide-text whitespace-pre-wrap">' + escHtml(ex.workedSolution || ex.explanation || ex.sampleAnswer || 'In Workspace öffnen für vollständige Prüfung.') + '</div>' +
              '<button type="button" data-dle-action="open-exercise" data-ex-id="' + escHtml(ex.id) + '" class="px-3 py-1 rounded-lg bg-ide-blue/20 text-ide-blue border border-ide-blue/40 text-xs font-bold">Im Workspace lösen →</button>' +
            '</div>'
          : '<div class="text-xs text-ide-muted">' + escHtml(current.subtitle) + '</div>';
      }
    }

    var ivs = current ? previewNextIntervals(current) : { 1: 1, 2: 2, 3: 4 };

    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4 flex flex-wrap items-center justify-between gap-3">' +
          '<div class="flex flex-wrap items-center gap-3">' +
            '<div>' +
              '<h2 class="font-display text-lg font-bold text-white">Spaced-Repetition-Queue (SM-2)</h2>' +
              '<p class="text-xs text-ide-muted">Heute fällig: <strong class="text-ide-cyan">' + due.length + '</strong> · Gesamt: ' + allItems.length + ' · Gemeistert (≥7d): ' + mastered + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<button type="button" data-dle-action="srs-scope" data-scope="subject" class="px-3 py-1.5 rounded-lg text-xs font-semibold border ' + (ui.srs.scope === 'subject' ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">Nur ' + escHtml(hub.courseCode || hub.subjectId) + '</button>' +
            '<button type="button" data-dle-action="srs-scope" data-scope="all" class="px-3 py-1.5 rounded-lg text-xs font-semibold border ' + (ui.srs.scope === 'all' ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">Alle Fächer</button>' +
            '<button type="button" data-dle-action="srs-seed-subject" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-ide-purple/15 text-ide-purple border border-ide-purple/40 hover:bg-ide-purple/25">+ Kapitel-Checks laden</button>' +
          '</div>' +
        '</div>' +

        (current ? (
          '<div class="sunset-card p-5 space-y-4">' +
            '<div class="flex items-center justify-between gap-2 text-xs">' +
              '<span class="px-2 py-0.5 rounded-md font-bold bg-ide-purple/15 text-ide-purple border border-ide-purple/35">' +
                (current.kind === 'feynman' ? '🧠 Feynman-Check' : current.kind === 'task' ? '⚠ Schwache Aufgabe' : '📘 Konzept') +
              '</span>' +
              '<span class="font-mono text-ide-muted">Intervall: ' + (current.interval || 0) + 'd · EF: ' + (current.easeFactor || 2.5) + '</span>' +
            '</div>' +
            frontHtml +
            (!ui.srs.flipped
              ? '<button type="button" data-dle-action="srs-flip" class="btn-cta px-4 py-2 text-xs font-bold">Lösung / Deep-Dive aufdecken</button>'
              : (
                '<div class="space-y-3 pt-3 border-t border-ide-border">' +
                  backHtml +
                  '<div class="flex flex-wrap gap-2 pt-2">' +
                    '<button type="button" data-dle-action="srs-rate" data-quality="1" class="px-3.5 py-2 rounded-xl border text-xs font-bold bg-ide-red/15 text-ide-red border-ide-red/40">1 · Nochmal (' + ivs[1] + 'd)</button>' +
                    '<button type="button" data-dle-action="srs-rate" data-quality="2" class="px-3.5 py-2 rounded-xl border text-xs font-bold bg-ide-yellow/15 text-ide-yellow border-ide-yellow/40">2 · Mittel (' + ivs[2] + 'd)</button>' +
                    '<button type="button" data-dle-action="srs-rate" data-quality="3" class="px-3.5 py-2 rounded-xl border text-xs font-bold bg-ide-green/15 text-ide-green border-ide-green/40">3 · Sicher (' + ivs[3] + 'd)</button>' +
                  '</div>' +
                '</div>'
              )) +
          '</div>'
        ) : (
          '<div class="sunset-card p-6 text-center space-y-2">' +
            '<div class="text-sm font-bold text-ide-green">✓ Alles für heute erledigt!</div>' +
            '<p class="text-xs text-ide-muted">Klicke auf „+ Kapitel-Checks laden“ oder markiere im Lernpfad Konzepte & Feynman-Checks für deine SM-2-Queue.</p>' +
          '</div>'
        )) +

        (allItems.length ? (
          '<div class="sunset-card p-4 space-y-2">' +
            '<div class="text-xs font-bold text-white">Queue-Übersicht (' + allItems.length + ')</div>' +
            '<div class="space-y-1.5 max-h-64 overflow-y-auto">' +
              allItems.map(function (it) {
                var isDue = !it.nextReviewAt || it.nextReviewAt <= Date.now();
                return (
                  '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border flex items-center justify-between gap-2 text-xs">' +
                    '<div class="min-w-0">' +
                      '<div class="font-semibold text-white truncate">' + escHtml(it.title) + '</div>' +
                      '<div class="text-[10px] text-ide-muted">' + escHtml(it.subjectId) + ' · Intervall ' + (it.interval || 0) + 'd</div>' +
                    '</div>' +
                    '<div class="flex items-center gap-2 shrink-0">' +
                      '<span class="px-2 py-0.5 rounded text-[10px] font-bold ' + (isDue ? 'bg-ide-cyan/15 text-ide-cyan' : 'bg-ide-surface text-ide-muted') + '">' +
                        (isDue ? 'Fällig' : new Date(it.nextReviewAt).toLocaleDateString('de-DE')) +
                      '</span>' +
                      '<button type="button" data-dle-action="srs-remove" data-key="' + escHtml(it.key) + '" class="text-ide-muted hover:text-ide-red text-xs">✕</button>' +
                    '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        ) : '') +
      '</div>'
    );
  }

  /* -----------------------------------------------------------------------
     MODE 5: SPICKZETTEL & FACH-TRAINER (ALL SUBJECT SPECIALTOOLS + A4 PRINT)
     ----------------------------------------------------------------------- */
  function normalizeToolsList(hub) {
    var list = [];
    var raw = hub.specialTools;
    var cfgs = hub.specialToolConfigs || {};

    if (Array.isArray(raw)) {
      raw.forEach(function (entry) {
        if (typeof entry === 'string') {
          list.push({ id: entry, type: entry, data: cfgs[entry] || {} });
        } else if (entry && typeof entry === 'object') {
          var id = entry.id || entry.type;
          list.push({ id: id, type: entry.type || id, data: entry });
        }
      });
    } else if (raw && typeof raw === 'object') {
      Object.keys(raw).forEach(function (key) {
        var entry = raw[key];
        list.push({ id: (entry && entry.id) || key, type: (entry && entry.type) || key, data: entry || {} });
      });
    }

    // Ensure A4 Spickzettel / Print view is always available
    if (!list.some(function (t) { return t.type === 'a4-cheatsheet-builder'; })) {
      list.push({ id: 'a4-cheatsheet-builder', type: 'a4-cheatsheet-builder', data: { title: 'Spickzettel & A4-Druckansicht' } });
    }
    return list;
  }

  function renderToolsMode(hub, lh) {
    var tools = normalizeToolsList(hub);
    var activeTool = tools.find(function (t) { return t.id === ui.tools.activeToolId || t.type === ui.tools.activeToolId; }) || tools[0];
    if (activeTool) ui.tools.activeToolId = activeTool.id;

    var tabBtns = tools.map(function (t) {
      var label = (t.data && t.data.title) || t.id;
      var active = activeTool && t.id === activeTool.id;
      return (
        '<button type="button" data-dle-action="select-tool" data-tool-id="' + escHtml(t.id) + '" ' +
          'class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ' +
            (active ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/50' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white') + '">' +
          escHtml(label) +
        '</button>'
      );
    }).join('');

    var body = activeTool ? renderSpecialTool(hub, activeTool, lh) : '';

    return (
      '<div class="space-y-4">' +
        '<div class="learn-tabs no-print">' + tabBtns + '</div>' +
        body +
      '</div>'
    );
  }

  function renderSpecialTool(hub, tool, lh) {
    switch (tool.type) {
      case 'a4-cheatsheet-builder':
        return renderA4CheatsheetBuilder(hub, tool.data, lh);
      case 'number-converter':
        return renderGdiNumberConverter();
      case 'kv-logic-helper':
        return renderGdiKvHelper();
      case 'stack-heap-tracer':
        return renderSoopTracer(tool.data);
      case 'bug-hunt':
        return renderSoopBugHunt(hub, tool.data);
      case 'heuristic-checker':
        return renderMciHeuristicChecker(tool.data, lh);
      case 'gestalt-gallery':
        return renderMciGestaltGallery(tool.data);
      case 'method-compass':
        return renderMciMethodCompass(tool.data);
      case 'project-guide':
        return renderMciProjectGuide(tool.data, lh);
      case 'comparison-matrix':
        return renderEgovComparisonMatrix(tool.data);
      case 'process-flow':
        return renderEgovProcessFlow(tool.data);
      case 'egov-testat-sim':
        return renderEgovTestatSimCard(hub, tool.data);
      case 'calc-walkthrough':
        return renderBwlCalcWalkthrough(tool.data);
      case 'formula-sheet':
        return renderBwlFormulaSheet(hub, tool.data, lh);
      case 'proof-builder':
        return renderMatheProofBuilder(tool.data);
      case 'truth-table-tool':
        return renderMatheTruthTable(tool.data);
      case 'dijkstra-stepper':
        return renderMatheDijkstraStepper(tool.data);
      default:
        return '<div class="sunset-card p-5 text-xs text-ide-muted">Tool-Typ "' + escHtml(tool.type) + '" geladen.</div>';
    }
  }

  /* --- A4 Spickzettel & Print Builder --- */
  function renderA4CheatsheetBuilder(hub, cfg, lh) {
    var blocks = Array.isArray(hub.cheatsheetBlocks) ? hub.cheatsheetBlocks.slice() : [];
    var prioRank = function (p) {
      if (p === 1 || p === 'high') return 1;
      if (p === 2 || p === 'medium') return 2;
      return 3;
    };
    blocks.sort(function (a, b) { return prioRank(a.priority) - prioRank(b.priority); });

    var savedSel = (lh.a4Selected && Array.isArray(lh.a4Selected[hub.subjectId]))
      ? lh.a4Selected[hub.subjectId]
      : blocks.slice(0, 8).map(function (b) { return b.id; });

    var selectedBlocks = blocks.filter(function (b) { return savedSel.indexOf(b.id) !== -1; });
    var a4Filter = ui.tools.a4Filter || 'all';
    var filteredBlocks = blocks.filter(function (b) {
      if (a4Filter === 'must') return b.priority === 1 || b.priority === 'high';
      if (a4Filter === 'formula') {
        return ((b.category || '') + ' ' + (b.title || '')).toLowerCase().indexOf('formel') !== -1 || (b.content || '').indexOf('=') !== -1;
      }
      if (a4Filter === 'trap') {
        var txt = ((b.category || '') + ' ' + (b.title || '')).toLowerCase();
        return txt.indexOf('falle') !== -1 || txt.indexOf('warn') !== -1 || txt.indexOf('fehler') !== -1;
      }
      return true;
    });

    var totalChars = selectedBlocks.reduce(function (sum, b) {
      return sum + String(b.title || '').length + String(b.content || '').length + 40;
    }, 0);
    var SIDE_CAP = 2600;
    var frontPct = Math.min(100, Math.round((totalChars / SIDE_CAP) * 100));
    var backPct = totalChars > SIDE_CAP ? Math.min(100, Math.round(((totalChars - SIDE_CAP) / SIDE_CAP) * 100)) : 0;
    var densityCls = function (pct) { return pct >= 95 ? 'bg-ide-red' : pct >= 75 ? 'bg-ide-yellow' : 'bg-ide-green'; };

    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4 space-y-3 no-print">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div>' +
              '<h3 class="font-display text-base font-bold text-white">' + escHtml((cfg && cfg.title) || 'Spickzettel & A4-Druckansicht') + '</h3>' +
              '<p class="text-xs text-ide-muted">' + escHtml((cfg && cfg.rules) || (hub.examInfo && hub.examInfo.permittedMaterials) || 'Wähle die wichtigsten Bausteine für deinen A4-Lernzettel.') + '</p>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<span class="px-2.5 py-1 rounded-lg text-xs font-mono bg-ide-bg border border-ide-border text-ide-cyan">' + selectedBlocks.length + '/' + blocks.length + ' aktiv</span>' +
              '<button type="button" data-dle-action="print-a4" class="btn-cta px-4 py-2 text-xs font-bold">🖨️ A4 Drucken / PDF</button>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">' +
            '<div class="space-y-1">' +
              '<div class="flex items-center justify-between text-[11px] font-mono text-ide-muted"><span>A4 Vorderseite</span><span class="text-white font-bold">' + frontPct + '%</span></div>' +
              '<div class="h-1.5 rounded-full bg-ide-bg overflow-hidden"><div class="h-full rounded-full ' + densityCls(frontPct) + ' transition-all" style="width:' + frontPct + '%"></div></div>' +
            '</div>' +
            '<div class="space-y-1">' +
              '<div class="flex items-center justify-between text-[11px] font-mono text-ide-muted"><span>A4 Rückseite</span><span class="text-white font-bold">' + backPct + '%</span></div>' +
              '<div class="h-1.5 rounded-full bg-ide-bg overflow-hidden"><div class="h-full rounded-full ' + densityCls(backPct) + ' transition-all" style="width:' + backPct + '%"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-1.5">' +
            [
              { id: 'all', label: 'Alle' },
              { id: 'must', label: 'Must-Have' },
              { id: 'formula', label: 'Formeln' },
              { id: 'trap', label: 'Klausurfallen' }
            ].map(function (f) {
              var active = a4Filter === f.id;
              return (
                '<button type="button" data-dle-action="a4-filter" data-filter="' + f.id + '" ' +
                  'class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ' +
                    (active ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/50' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white') + '">' +
                  f.label +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="flex flex-wrap gap-1.5 pt-1">' +
            filteredBlocks.map(function (b) {
              var on = savedSel.indexOf(b.id) !== -1;
              return (
                '<button type="button" data-dle-action="toggle-a4-block" data-block-id="' + escHtml(b.id) + '" ' +
                  'class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ' +
                    (on ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/50' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' +
                  (on ? '✓ ' : '+ ') + escHtml(b.title) +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>' +

        '<div id="a4-print-area" class="a4-cheatsheet cheatsheet-grid grid grid-cols-1 md:grid-cols-2 gap-3">' +
          selectedBlocks.map(function (b) {
            return (
              '<div class="sunset-card a4-block cheatsheet-block p-4 space-y-1.5">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<span class="text-[10px] font-bold uppercase tracking-wider text-ide-cyan">' + escHtml(b.category || 'Kern') + '</span>' +
                  '<span class="text-[10px] font-mono text-ide-muted no-print">Prio ' + escHtml(String(b.priority || 1)) + '</span>' +
                '</div>' +
                '<h4 class="text-sm font-bold text-white">' + escHtml(b.title) + '</h4>' +
                '<pre class="text-xs text-ide-text whitespace-pre-wrap font-sans leading-relaxed ' + (cfg && cfg.blindMode ? 'blur-[4px] hover:blur-none transition cursor-pointer' : '') + '">' + escHtml(b.content) + '</pre>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  /* --- GdI Tool 1: Number Converter, Zweierkomplement, IEEE-754 & Präfixe --- */
  function renderGdiNumberConverter() {
    var base = Number(ui.tools.convBase) || 10;
    var rawVal = String(ui.tools.convValue || '0').trim();
    var parsed = parseInt(rawVal, base);
    var valid = !isNaN(parsed);
    var decStr = valid ? String(parsed) : 'Ungültig';
    var binStr = valid ? (parsed < 0 ? '-' + Math.abs(parsed).toString(2) : parsed.toString(2)) : '–';
    var octStr = valid ? (parsed < 0 ? '-' + Math.abs(parsed).toString(8) : parsed.toString(8)) : '–';
    var hexStr = valid ? (parsed < 0 ? '-' + Math.abs(parsed).toString(16).toUpperCase() : parsed.toString(16).toUpperCase()) : '–';

    // 8-Bit Zweierkomplement
    var tc8 = 'Außerhalb [-128, 127] (Overflow!)';
    var tcStep = '';
    if (valid && parsed >= -128 && parsed <= 127) {
      var u8 = parsed < 0 ? (256 + parsed) : parsed;
      tc8 = u8.toString(2).padStart(8, '0').replace(/(.{4})/g, '$1 ').trim();
      if (parsed < 0) {
        var pos = Math.abs(parsed).toString(2).padStart(8, '0');
        var inv = pos.split('').map(function (b) { return b === '0' ? '1' : '0'; }).join('');
        tcStep = '+' + Math.abs(parsed) + ' = ' + pos + ' → invert: ' + inv + ' → +1 = ' + tc8;
      } else {
        tcStep = 'Positiv (MSB = 0): direkt binär auf 8 Bit auffüllen.';
      }
    }

    // IEEE-754 32-Bit Single Precision
    var fNum = parseFloat(String(ui.tools.ieeeFloat || '0').replace(',', '.'));
    var ieeeHtml = '<span class="text-ide-red">Ungültige Zahl</span>';
    if (!isNaN(fNum) && isFinite(fNum)) {
      var buf = new ArrayBuffer(4);
      var view = new DataView(buf);
      view.setFloat32(0, fNum, false);
      var bits = '';
      var hexBytes = [];
      for (var bi = 0; bi < 4; bi++) {
        var byte = view.getUint8(bi);
        bits += byte.toString(2).padStart(8, '0');
        hexBytes.push(byte.toString(16).toUpperCase().padStart(2, '0'));
      }
      var sBit = bits.slice(0, 1);
      var eBits = bits.slice(1, 9);
      var mBits = bits.slice(9);
      var expVal = parseInt(eBits, 2) - 127;
      ieeeHtml =
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">' +
          '<div class="p-2.5 rounded-lg bg-ide-bg border border-ide-red/40"><div class="text-[10px] text-ide-muted">Vorzeichen (1 Bit)</div><div class="text-ide-red font-bold">' + sBit + ' (' + (sBit === '0' ? '+' : '-') + ')</div></div>' +
          '<div class="p-2.5 rounded-lg bg-ide-bg border border-ide-cyan/40"><div class="text-[10px] text-ide-muted">Exponent (8 Bit, Bias 127)</div><div class="text-ide-cyan font-bold">' + eBits + ' (e = ' + expVal + ')</div></div>' +
          '<div class="p-2.5 rounded-lg bg-ide-bg border border-ide-green/40"><div class="text-[10px] text-ide-muted">Mantisse (23 Bit)</div><div class="text-ide-green font-bold break-all">' + mBits + '</div></div>' +
        '</div>' +
        '<div class="text-xs font-mono text-ide-muted">Hex (Big-Endian): <strong class="text-white">0x' + hexBytes.join(' ') + '</strong></div>';
    }

    // Präfix-Rechner
    var pVal = parseFloat(String(ui.tools.prefixVal || '1').replace(',', '.')) || 0;
    var pUnit = ui.tools.prefixUnit || 'TiB';
    var bytesMap = { TB: 1e12, TiB: Math.pow(2, 40), GB: 1e9, GiB: Math.pow(2, 30) };
    var totalBytes = pVal * (bytesMap[pUnit] || Math.pow(2, 40));
    var sec100Mbit = (totalBytes * 8) / 1e8;

    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-5 space-y-4">' +
          '<h3 class="font-display text-base font-bold text-white">Zahlensystem-, Zweierkomplement- & IEEE-754-Rechner</h3>' +
          '<div class="flex flex-wrap gap-2.5">' +
            '<input type="text" data-dle-tool-input="convValue" value="' + escHtml(ui.tools.convValue) + '" class="flex-1 min-w-[160px] rounded-xl bg-ide-bg border border-ide-border px-3 py-2 font-mono text-sm text-white" placeholder="Zahl eingeben (z. B. -6 oder 3E8)" />' +
            '<select data-dle-tool-input="convBase" class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 text-xs text-white">' +
              '<option value="10"' + (base === 10 ? ' selected' : '') + '>Basis 10 (Dezimal)</option>' +
              '<option value="2"' + (base === 2 ? ' selected' : '') + '>Basis 2 (Binär)</option>' +
              '<option value="8"' + (base === 8 ? ' selected' : '') + '>Basis 8 (Oktal)</option>' +
              '<option value="16"' + (base === 16 ? ' selected' : '') + '>Basis 16 (Hex)</option>' +
            '</select>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">' +
            '<div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><div class="text-[10px] text-ide-muted">Dezimal (10)</div><div class="text-sm font-bold text-white mt-0.5">' + escHtml(decStr) + '</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><div class="text-[10px] text-ide-muted">Binär (2)</div><div class="text-sm font-bold text-ide-cyan mt-0.5 break-all">' + escHtml(binStr) + '</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><div class="text-[10px] text-ide-muted">Oktal (8)</div><div class="text-sm font-bold text-ide-blue mt-0.5">' + escHtml(octStr) + '</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg border border-ide-border"><div class="text-[10px] text-ide-muted">Hex (16)</div><div class="text-sm font-bold text-ide-purple mt-0.5">' + escHtml(hexStr) + '</div></div>' +
          '</div>' +
          '<div class="p-3.5 rounded-xl bg-ide-bg/80 border border-ide-border space-y-1">' +
            '<div class="text-xs font-bold text-ide-yellow">8-Bit Zweierkomplement [-128 .. +127]: <span class="font-mono text-white">' + escHtml(tc8) + '</span></div>' +
            (tcStep ? '<div class="text-[11px] font-mono text-ide-muted">' + escHtml(tcStep) + '</div>' : '') +
          '</div>' +
        '</div>' +

        '<div class="sunset-card p-5 space-y-3">' +
          '<h4 class="text-sm font-bold text-white">IEEE-754 Single Precision (32 Bit) Inspektor</h4>' +
          '<input type="text" data-dle-tool-input="ieeeFloat" value="' + escHtml(ui.tools.ieeeFloat) + '" class="w-full sm:w-64 rounded-xl bg-ide-bg border border-ide-border px-3 py-2 font-mono text-sm text-white" placeholder="z. B. 2.25 oder -0.1" />' +
          ieeeHtml +
        '</div>' +

        '<div class="sunset-card p-5 space-y-3">' +
          '<h4 class="text-sm font-bold text-white">SI (1000) vs. Binärpräfix (1024) & Übertragungszeit</h4>' +
          '<div class="flex flex-wrap gap-2 items-center">' +
            '<input type="number" step="any" data-dle-tool-input="prefixVal" value="' + escHtml(ui.tools.prefixVal) + '" class="w-28 rounded-xl bg-ide-bg border border-ide-border px-3 py-2 font-mono text-xs text-white" />' +
            '<select data-dle-tool-input="prefixUnit" class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 text-xs text-white">' +
              ['TiB', 'TB', 'GiB', 'GB'].map(function (u) {
                return '<option value="' + u + '"' + (pUnit === u ? ' selected' : '') + '>' + u + '</option>';
              }).join('') +
            '</select>' +
            '<span class="text-xs font-mono text-ide-muted">= ' + (totalBytes / 1e12).toFixed(4) + ' TB · ' + (totalBytes / Math.pow(2, 40)).toFixed(4) + ' TiB · bei 100 Mbit/s: <strong class="text-ide-cyan">' + Math.round(sec100Mbit) + ' s (~' + (sec100Mbit / 3600).toFixed(2) + ' h)</strong></span>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* --- GdI Tool 2: KV-Diagramm & Logik-Helfer (Quine-McCluskey up to 4 vars) --- */
  function minimizeKvMinterms(numVars, cells) {
    var total = 1 << numVars;
    var ones = [];
    var dcs = [];
    for (var m = 0; m < total; m++) {
      if (cells[m] === 1) ones.push(m);
      else if (cells[m] === 2) dcs.push(m);
    }
    if (!ones.length) return '0 (Konstant Falsch)';
    if (ones.length + dcs.length === total) return '1 (Tautologie)';

    var varNames = ['a', 'b', 'c', 'd'].slice(0, numVars);
    var fmtTerm = function (val, mask) {
      var parts = [];
      for (var bit = numVars - 1; bit >= 0; bit--) {
        if ((mask >> bit) & 1) continue;
        var name = varNames[numVars - 1 - bit];
        parts.push(((val >> bit) & 1) ? name : '¬' + name);
      }
      return parts.length ? parts.join('·') : '1';
    };

    // Generate all valid implicants covering only ones+dcs
    var allowed = {};
    ones.forEach(function (x) { allowed[x] = true; });
    dcs.forEach(function (x) { allowed[x] = true; });

    var implicants = [];
    for (var mask = 0; mask < total; mask++) {
      for (var val = 0; val < total; val++) {
        if ((val & mask) !== 0) continue;
        var ok = true;
        var coversOne = false;
        var covered = [];
        for (var x = 0; x < total; x++) {
          if ((x & ~mask) === val) {
            if (!allowed[x]) { ok = false; break; }
            if (cells[x] === 1) { coversOne = true; covered.push(x); }
          }
        }
        if (ok && coversOne) {
          implicants.push({ val: val, mask: mask, covered: covered, size: covered.length, lits: numVars - popcount(mask) });
        }
      }
    }

    // Remove dominated smaller implicants (keep prime implicants)
    var primes = implicants.filter(function (imp) {
      return !implicants.some(function (other) {
        if (other === imp) return false;
        return (other.mask & imp.mask) === imp.mask && (other.val & ~other.mask) === (imp.val & ~other.mask) && other.lits < imp.lits;
      });
    });

    // Greedy cover prioritizing essential primes & largest coverage
    var uncovered = {};
    ones.forEach(function (x) { uncovered[x] = true; });
    var chosen = [];
    while (Object.keys(uncovered).length > 0 && primes.length > 0) {
      primes.sort(function (a, b) {
        var ac = a.covered.filter(function (x) { return uncovered[x]; }).length;
        var bc = b.covered.filter(function (x) { return uncovered[x]; }).length;
        if (bc !== ac) return bc - ac;
        return a.lits - b.lits;
      });
      var best = primes[0];
      var gain = best.covered.filter(function (x) { return uncovered[x]; }).length;
      if (!gain) break;
      chosen.push(best);
      best.covered.forEach(function (x) { delete uncovered[x]; });
    }

    return chosen.map(function (c) { return fmtTerm(c.val, c.mask); }).join('  ∨  ');
  }

  function popcount(n) {
    var c = 0;
    while (n) { c += n & 1; n >>= 1; }
    return c;
  }

  function renderGdiKvHelper() {
    var n = Number(ui.tools.kvVars) || 3;
    var cells = ui.tools.kvCells;
    var gray2 = ['00', '01', '11', '10'];
    var colCodes = n === 2 ? ['0', '1'] : gray2;
    var rowCodes = n <= 3 ? ['0', '1'] : gray2;
    var colLabel = n === 2 ? 'b' : (n === 3 ? 'bc' : 'cd');
    var rowLabel = n <= 3 ? 'a' : 'ab';

    var headerRow = '<tr><th class="p-2 text-[11px] font-mono text-ide-muted border border-ide-border">' + rowLabel + ' \\ ' + colLabel + '</th>' +
      colCodes.map(function (c) { return '<th class="p-2 text-xs font-mono text-ide-cyan border border-ide-border">' + c + '</th>'; }).join('') +
      '</tr>';

    var bodyRows = rowCodes.map(function (r) {
      var tds = colCodes.map(function (c) {
        var idx = parseInt(r + c, 2);
        var val = cells[idx] || 0;
        var disp = val === 2 ? 'X' : String(val);
        var cls = val === 1
          ? 'bg-ide-green/20 text-ide-green border-ide-green/50'
          : val === 2
            ? 'bg-ide-yellow/20 text-ide-yellow border-ide-yellow/50'
            : 'bg-ide-bg text-ide-muted border-ide-border';
        return (
          '<td class="p-1 border border-ide-border text-center">' +
            '<button type="button" data-dle-action="kv-toggle" data-kv-idx="' + idx + '" ' +
              'class="w-12 h-10 rounded-lg border font-mono text-sm font-bold transition ' + cls + '">' +
              disp +
              '<span class="block text-[9px] opacity-60 font-normal">m' + idx + '</span>' +
            '</button>' +
          '</td>'
        );
      }).join('');
      return '<tr><th class="p-2 text-xs font-mono text-ide-blue border border-ide-border">' + r + '</th>' + tds + '</tr>';
    }).join('');

    var minExpr = minimizeKvMinterms(n, cells);
    var varNames = ['a', 'b', 'c', 'd'].slice(0, n);
    var total = 1 << n;
    var minterms = [];
    var maxterms = [];
    for (var m = 0; m < total; m++) {
      var bits = m.toString(2).padStart(n, '0');
      if (cells[m] === 1) {
        minterms.push(bits.split('').map(function (b, i) { return b === '1' ? varNames[i] : '¬' + varNames[i]; }).join('·'));
      } else if (cells[m] === 0) {
        maxterms.push('(' + bits.split('').map(function (b, i) { return b === '1' ? '¬' + varNames[i] : varNames[i]; }).join(' ∨ ') + ')');
      }
    }

    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div>' +
            '<h3 class="font-display text-base font-bold text-white">Interaktives KV-Diagramm & DNF/KNF-Helfer</h3>' +
            '<p class="text-xs text-ide-muted">Klicke Zellen an (0 → 1 → X Don’t Care) — Gray-Code-Reihenfolge 00, 01, 11, 10.</p>' +
          '</div>' +
          '<div class="flex items-center gap-1.5">' +
            [2, 3, 4].map(function (v) {
              return '<button type="button" data-dle-action="kv-vars" data-vars="' + v + '" class="px-3 py-1.5 rounded-lg text-xs font-bold border ' + (n === v ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/50' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + v + ' Var.</button>';
            }).join('') +
            '<button type="button" data-dle-action="kv-reset" class="px-2.5 py-1.5 rounded-lg text-xs bg-ide-bg border border-ide-border text-ide-muted hover:text-white">Reset</button>' +
          '</div>' +
        '</div>' +

        '<div class="overflow-x-auto"><table class="border-collapse mx-auto">' + headerRow + bodyRows + '</table></div>' +

        '<div class="space-y-2 pt-2 border-t border-ide-border text-xs">' +
          '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-green/35"><strong class="text-ide-green">Minimierte DNF:</strong> <span class="font-mono text-white">' + escHtml(minExpr) + '</span></div>' +
          '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border"><strong class="text-ide-cyan">Kanonische DNF (Minterme):</strong> <span class="font-mono text-ide-text">' + escHtml(minterms.length ? minterms.join(' ∨ ') : '0') + '</span></div>' +
          '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border"><strong class="text-ide-purple">Kanonische KNF (Maxterme):</strong> <span class="font-mono text-ide-text">' + escHtml(maxterms.length ? maxterms.join(' ∧ ') : '1') + '</span></div>' +
        '</div>' +
      '</div>'
    );
  }

  /* --- SOOP Tool 1: Stack & Heap Tracer --- */
  function renderSoopTracer(cfg) {
    var presets = Array.isArray(cfg && cfg.presets) ? cfg.presets : [];
    if (!presets.length) return '<div class="sunset-card p-5 text-xs text-ide-muted">Keine Tracer-Presets definiert.</div>';
    var pIdx = Math.min(ui.tools.tracerPresetIdx || 0, presets.length - 1);
    var preset = presets[pIdx];
    var frames = Array.isArray(preset.frames) ? preset.frames : [];
    var fIdx = Math.min(ui.tools.tracerStepIdx || 0, Math.max(0, frames.length - 1));
    var frame = frames[fIdx] || { step: 1, stack: [], heap: [], note: '' };

    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<h3 class="font-display text-base font-bold text-white">' + escHtml((cfg && cfg.title) || 'Stack & Heap Tracer') + '</h3>' +
          '<div class="flex flex-wrap gap-1.5">' +
            presets.map(function (p, i) {
              return '<button type="button" data-dle-action="tracer-preset" data-idx="' + i + '" class="px-3 py-1 rounded-lg text-xs font-semibold border ' + (i === pIdx ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + escHtml(p.label) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<pre class="p-3.5 rounded-xl bg-ide-bg border border-ide-border font-mono text-xs text-ide-cyan overflow-x-auto">' + escHtml(preset.code) + '</pre>' +

        '<div class="flex items-center justify-between gap-2">' +
          '<span class="text-xs font-mono text-ide-muted">Schritt ' + (fIdx + 1) + ' / ' + frames.length + '</span>' +
          '<div class="flex items-center gap-2">' +
            '<button type="button" data-dle-action="tracer-step" data-delta="-1" ' + (fIdx === 0 ? 'disabled ' : '') + 'class="px-3 py-1.5 rounded-lg text-xs bg-ide-bg border border-ide-border text-white disabled:opacity-40">← Zurück</button>' +
            '<button type="button" data-dle-action="tracer-step" data-delta="1" ' + (fIdx + 1 >= frames.length ? 'disabled ' : '') + 'class="btn-cta px-3.5 py-1.5 text-xs font-bold disabled:opacity-40">Schritt weiter →</button>' +
          '</div>' +
        '</div>' +

        '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
          '<div class="p-3.5 rounded-xl bg-ide-bg/80 border border-ide-blue/35 space-y-2">' +
            '<div class="text-xs font-bold uppercase text-ide-blue">Stack (Call-Frames & lokale Referenzen)</div>' +
            (frame.stack && frame.stack.length
              ? frame.stack.map(function (s) { return '<div class="px-2.5 py-1.5 rounded-lg bg-ide-surface border border-ide-border font-mono text-xs text-white">' + escHtml(s) + '</div>'; }).join('')
              : '<div class="text-xs text-ide-muted">(leer)</div>') +
          '</div>' +
          '<div class="p-3.5 rounded-xl bg-ide-bg/80 border border-ide-green/35 space-y-2">' +
            '<div class="text-xs font-bold uppercase text-ide-green">Heap (Objekte & Arrays)</div>' +
            (frame.heap && frame.heap.length
              ? frame.heap.map(function (h) { return '<div class="px-2.5 py-1.5 rounded-lg bg-ide-surface border border-ide-border font-mono text-xs text-ide-green">' + escHtml(h) + '</div>'; }).join('')
              : '<div class="text-xs text-ide-muted">(keine Objekte auf dem Heap)</div>') +
          '</div>' +
        '</div>' +

        '<div class="p-3 rounded-xl bg-ide-elevated border border-ide-border text-xs text-ide-text">💡 ' + escHtml(frame.note) + '</div>' +
      '</div>'
    );
  }

  /* --- SOOP Tool 2: Bug-Hunt with Java IDE link --- */
  function renderSoopBugHunt(hub, cfg) {
    var challenges = Array.isArray(cfg && cfg.challenges) ? cfg.challenges : [];
    var allSoopEx = getSubjectExercises('soop-java');
    var matchingIdeEx = allSoopEx.find(function (e) { return e.id === 'ex-klausur-50'; }) || allSoopEx.find(function (e) { return e.kind !== 'theory'; });

    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4 flex flex-wrap items-center justify-between gap-2">' +
          '<div>' +
            '<h3 class="font-display text-base font-bold text-white">' + escHtml((cfg && cfg.title) || 'Bug-Hunt (Debugger-Patterns)') + '</h3>' +
            '<p class="text-xs text-ide-muted">Finde den Bug direkt im Code, vergleiche mit der Lösung oder öffne die Debugger-Aufgabe in der Java-IDE.</p>' +
          '</div>' +
          (matchingIdeEx ? '<button type="button" data-dle-action="open-exercise" data-ex-id="' + escHtml(matchingIdeEx.id) + '" class="btn-cta px-3.5 py-2 text-xs font-bold">In Java-IDE öffnen →</button>' : '') +
        '</div>' +

        challenges.map(function (ch) {
          var codeVal = ui.tools.bugCodeMap[ch.id] !== undefined ? ui.tools.bugCodeMap[ch.id] : ch.buggyCode;
          var showHint = Boolean(ui.tools.bugHintOpen[ch.id]);
          var showFix = Boolean(ui.tools.bugFixOpen[ch.id]);
          return (
            '<div class="sunset-card p-4 space-y-3">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<h4 class="text-sm font-bold text-white">' + escHtml(ch.title) + '</h4>' +
                '<span class="text-[11px] font-mono text-ide-cyan">Ziel: ' + escHtml(ch.expectedBehavior) + '</span>' +
              '</div>' +
              '<textarea data-dle-input="bug-code" data-bug-id="' + escHtml(ch.id) + '" rows="4" class="w-full rounded-xl bg-ide-bg border border-ide-border p-3 font-mono text-xs text-white">' + escHtml(codeVal) + '</textarea>' +
              '<div class="flex flex-wrap gap-2">' +
                '<button type="button" data-dle-action="bug-toggle-hint" data-bug-id="' + escHtml(ch.id) + '" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-ide-bg border border-ide-border text-ide-yellow">💡 Hinweis</button>' +
                '<button type="button" data-dle-action="bug-toggle-fix" data-bug-id="' + escHtml(ch.id) + '" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-ide-bg border border-ide-border text-ide-green">✓ Musterfix</button>' +
              '</div>' +
              (showHint ? '<div class="p-2.5 rounded-xl bg-ide-yellow/10 border border-ide-yellow/35 text-xs text-ide-text">' + escHtml(ch.fixHint) + '</div>' : '') +
              (showFix ? '<pre class="p-3 rounded-xl bg-ide-bg border border-ide-green/40 font-mono text-xs text-ide-green overflow-x-auto">' + escHtml(ch.fixedCode) + '</pre>' : '') +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  /* --- MCI Tools --- */
  function renderMciHeuristicChecker(cfg, lh) {
    var nielsen = Array.isArray(cfg.nielsenHeuristics) ? cfg.nielsenHeuristics : [];
    var iso = Array.isArray(cfg.iso9241110Principles) ? cfg.iso9241110Principles : [];
    var all = nielsen.concat(iso);
    var checked = lh.heuristicChecks || {};
    var doneCount = all.filter(function (x) { return Boolean(checked[x.id]); }).length;

    var renderGroup = function (title, items) {
      return (
        '<div class="sunset-card p-4 space-y-2.5">' +
          '<h4 class="text-sm font-bold text-white">' + escHtml(title) + '</h4>' +
          items.map(function (it) {
            var on = Boolean(checked[it.id]);
            return (
              '<button type="button" data-dle-action="toggle-heuristic" data-item-id="' + escHtml(it.id) + '" ' +
                'class="w-full text-left p-3 rounded-xl border transition flex items-start gap-3 ' +
                  (on ? 'bg-ide-green/10 border-ide-green/40' : 'bg-ide-bg/60 border-ide-border hover:border-ide-blue/40') + '">' +
                '<span class="w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ' +
                  (on ? 'bg-ide-green text-black border-ide-green' : 'border-ide-border text-ide-muted') + '">' + (on ? '✓' : '') + '</span>' +
                '<div><div class="text-xs font-bold text-white">' + escHtml(it.name) + '</div><div class="text-xs text-ide-muted mt-0.5">' + escHtml(it.check) + '</div></div>' +
              '</button>'
            );
          }).join('') +
        '</div>'
      );
    };

    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4 flex flex-wrap items-center justify-between gap-2">' +
          '<div><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
          '<span class="px-3 py-1 rounded-xl bg-ide-bg border border-ide-border font-mono text-xs text-ide-cyan">' + doneCount + ' / ' + all.length + ' geprüft</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">' +
          renderGroup('10 Heuristiken nach Jakob Nielsen', nielsen) +
          renderGroup('7 Dialogprinzipien (DIN EN ISO 9241-110)', iso) +
        '</div>' +
      '</div>'
    );
  }

  function renderMciGestaltGallery(cfg) {
    var laws = Array.isArray(cfg.laws) ? cfg.laws : [];
    var demoFor = function (id) {
      if (id === 'g1') return '<div class="flex items-center gap-4"><div class="flex gap-1"><span class="w-3 h-3 rounded-full bg-ide-cyan"></span><span class="w-3 h-3 rounded-full bg-ide-cyan"></span></div><div class="flex gap-1"><span class="w-3 h-3 rounded-full bg-ide-cyan"></span><span class="w-3 h-3 rounded-full bg-ide-cyan"></span></div></div>';
      if (id === 'g2') return '<div class="flex gap-2"><span class="w-3.5 h-3.5 rounded-full bg-ide-blue"></span><span class="w-3.5 h-3.5 rounded-sm bg-ide-orange"></span><span class="w-3.5 h-3.5 rounded-full bg-ide-blue"></span><span class="w-3.5 h-3.5 rounded-sm bg-ide-orange"></span></div>';
      if (id === 'g3') return '<div class="w-16 h-8 border-2 border-dashed border-ide-cyan rounded-lg"></div>';
      if (id === 'g4') return '<div class="flex items-center gap-1"><span class="w-4 h-0.5 bg-ide-green"></span><span class="w-2 h-2 rounded-full bg-ide-green"></span><span class="w-6 h-0.5 bg-ide-green"></span><span class="w-2 h-2 rounded-full bg-ide-green"></span></div>';
      if (id === 'g5') return '<div class="w-16 h-9 bg-ide-bg border border-ide-border rounded flex items-center justify-center"><span class="px-2 py-0.5 rounded bg-ide-blue text-[9px] text-white font-bold shadow">Modal</span></div>';
      return '<div class="flex gap-1.5 text-xs font-mono text-ide-cyan"><span>→●</span><span>→●</span><span>→●</span></div>';
    };
    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4"><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">' +
          laws.map(function (law) {
            return (
              '<div class="sunset-card p-4 space-y-2.5">' +
                '<div class="h-14 rounded-xl bg-ide-bg/80 border border-ide-border flex items-center justify-center">' + demoFor(law.id) + '</div>' +
                '<h4 class="text-sm font-bold text-white">' + escHtml(law.name) + '</h4>' +
                '<p class="text-xs text-ide-text">' + escHtml(law.rule) + '</p>' +
                '<div class="p-2 rounded-lg bg-ide-elevated text-[11px] text-ide-cyan">UI-Praxis: ' + escHtml(law.uiExample) + '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderMciMethodCompass(cfg) {
    var phases = Array.isArray(cfg.phases) ? cfg.phases : [];
    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4"><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' +
          phases.map(function (ph) {
            return (
              '<div class="sunset-card p-4 space-y-2">' +
                '<h4 class="text-sm font-bold text-ide-cyan">' + escHtml(ph.phase) + '</h4>' +
                '<ul class="space-y-1.5 text-xs text-ide-text">' +
                  (ph.methods || []).map(function (m) {
                    return '<li class="p-2 rounded-lg bg-ide-bg/60 border border-ide-border">• ' + escHtml(m) + '</li>';
                  }).join('') +
                '</ul>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderMciProjectGuide(cfg, lh) {
    var milestones = Array.isArray(cfg.milestones) ? cfg.milestones : [];
    var checklist = Array.isArray(cfg.checklist) ? cfg.checklist : [];
    var checks = lh.projectChecks || {};
    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4 flex flex-wrap items-center justify-between gap-2">' +
          '<div><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
          '<span class="px-2.5 py-1 rounded-lg text-xs font-mono bg-ide-orange/15 text-ide-orange border border-ide-orange/35">Abgabe: ' + escHtml(cfg.examDate || '') + '</span>' +
        '</div>' +
        '<div class="sunset-card p-4 space-y-2">' +
          '<h4 class="text-sm font-bold text-white">Projekt-Meilensteine</h4>' +
          milestones.map(function (m) {
            return '<div class="p-3 rounded-xl bg-ide-bg/60 border border-ide-border text-xs"><strong class="text-ide-cyan">' + escHtml(m.step) + ':</strong> <span class="text-ide-text">' + escHtml(m.deliverable) + '</span></div>';
          }).join('') +
        '</div>' +
        '<div class="sunset-card p-4 space-y-2">' +
          '<h4 class="text-sm font-bold text-white">Qualitäts-Checkliste vor Präsentation</h4>' +
          checklist.map(function (item, idx) {
            var on = Boolean(checks[idx]);
            return (
              '<button type="button" data-dle-action="toggle-project-check" data-idx="' + idx + '" class="w-full text-left p-3 rounded-xl border text-xs flex items-center gap-3 ' + (on ? 'bg-ide-green/10 border-ide-green/40 text-ide-green' : 'bg-ide-bg/60 border-ide-border text-ide-text') + '">' +
                '<span>' + (on ? '☑' : '☐') + '</span><span>' + escHtml(item) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  /* --- E-Gov Tools --- */
  function renderEgovComparisonMatrix(cfg) {
    var mats = Array.isArray(cfg.matrices) ? cfg.matrices : [];
    var idx = Math.min(ui.tools.egovMatrixIdx || 0, Math.max(0, mats.length - 1));
    var mat = mats[idx];
    if (!mat) return '';
    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3>' +
          '<div class="flex flex-wrap gap-1.5">' +
            mats.map(function (m, i) {
              return '<button type="button" data-dle-action="egov-matrix" data-idx="' + i + '" class="px-3 py-1 rounded-lg text-xs font-semibold border ' + (i === idx ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + escHtml(m.title) + '</button>';
            }).join('') +
            '<button type="button" data-dle-action="egov-matrix-quiz" class="px-3 py-1 rounded-lg text-xs font-bold border ' + (ui.tools.egovMatrixQuiz ? 'bg-ide-purple/20 text-ide-purple border-ide-purple/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + (ui.tools.egovMatrixQuiz ? 'Werte einblenden' : 'Selbsttest-Modus') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="overflow-x-auto">' +
          '<table class="w-full border-collapse text-xs">' +
            '<thead><tr>' + (mat.columns || []).map(function (c) { return '<th class="p-3 text-left bg-ide-elevated border border-ide-border text-ide-cyan font-bold">' + escHtml(c) + '</th>'; }).join('') + '</tr></thead>' +
            '<tbody>' + (mat.rows || []).map(function (row) {
              return '<tr>' + row.map(function (cell, ci) {
                var hidden = ui.tools.egovMatrixQuiz && ci > 0;
                return '<td class="p-3 border border-ide-border ' + (ci === 0 ? 'font-bold text-white bg-ide-bg/50' : 'text-ide-text') + '">' + (hidden ? '<span class="blur-[4px] hover:blur-none transition cursor-pointer">' + escHtml(cell) + '</span>' : escHtml(cell)) + '</td>';
              }).join('') + '</tr>';
            }).join('') + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>'
    );
  }

  function renderEgovProcessFlow(cfg) {
    var flows = Array.isArray(cfg.flows) ? cfg.flows : [];
    var fIdx = Math.min(ui.tools.egovFlowIdx || 0, Math.max(0, flows.length - 1));
    var flow = flows[fIdx];
    if (!flow) return '';
    var steps = Array.isArray(flow.steps) ? flow.steps : [];
    var curStep = Math.min(ui.tools.egovFlowStep || 0, Math.max(0, steps.length - 1));
    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3>' +
          '<div class="flex flex-wrap gap-1.5">' +
            flows.map(function (f, i) {
              return '<button type="button" data-dle-action="egov-flow" data-idx="' + i + '" class="px-3 py-1 rounded-lg text-xs font-semibold border ' + (i === fIdx ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + escHtml(f.title) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="space-y-2">' +
          steps.map(function (s, i) {
            var active = i === curStep;
            var past = i < curStep;
            return (
              '<button type="button" data-dle-action="egov-flow-step" data-step="' + i + '" ' +
                'class="w-full text-left p-3 rounded-xl border transition flex items-center gap-3 ' +
                  (active ? 'bg-ide-cyan/15 border-ide-cyan text-white' : past ? 'bg-ide-green/10 border-ide-green/35 text-ide-text' : 'bg-ide-bg/50 border-ide-border text-ide-muted') + '">' +
                '<span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ' + (active ? 'bg-ide-cyan text-black' : past ? 'bg-ide-green text-black' : 'bg-ide-surface text-ide-muted') + '">' + (i + 1) + '</span>' +
                '<span class="text-xs sm:text-sm">' + escHtml(s) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderEgovTestatSimCard(hub, cfg) {
    var c = (cfg && cfg.config) || {};
    var qCount = Array.isArray(cfg && cfg.questionBank) ? cfg.questionBank.length : 50;
    return (
      '<div class="sunset-card p-5 space-y-3 border-ide-orange/40">' +
        '<h3 class="font-display text-lg font-bold text-white">' + escHtml((cfg && cfg.title) || 'E-Testat-Simulator') + '</h3>' +
        '<p class="text-xs sm:text-sm text-ide-muted">Originalsimulation: ' + (c.questionCount || 50) + ' Single-Choice-Fragen + ' + (c.openQuestionsCount || 3) + ' Offene Fragen in ' + (c.durationMinutes || 60) + ' Minuten (' + escHtml(c.rooms || 'PC Pool 2–4: 02 01 520/530/535') + ') · ' + (c.pointsPerQuestion || 2) + ' Punkte pro SC-Frage · Bestanden ab ' + (c.passPoints || 50) + ' Punkten (' + qCount + ' SC-Fragen im Pool).</p>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<button type="button" onclick="if(window.EvaExamPage)EvaExamPage.openExam(\'egov-testat-original\')" class="btn-cta px-5 py-2.5 text-xs font-bold">Im EvaExam-Bogen starten (50 SC + 3 Offene) →</button>' +
          '<button type="button" data-dle-action="launch-sim-mode" class="px-4 py-2.5 rounded-lg border border-ide-border bg-ide-surface hover:bg-ide-elevated text-xs font-semibold text-ide-text">Kompakt-Simulator</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* --- BWL Tools --- */
  function computeBwlCalculator(calcId, vals) {
    var n = function (k, fb) {
      var v = parseFloat(String(vals[k] !== undefined ? vals[k] : fb).replace(',', '.'));
      return isNaN(v) ? 0 : v;
    };
    if (calcId === 'calc-bep') {
      var p = n('p', 50), kv = n('kv', 30), kf = n('kf', 40000), x = n('x', 2500);
      var db = p - kv;
      var bep = db > 0 ? kf / db : Infinity;
      var DB = db * x;
      var G = DB - kf;
      return [
        'db = ' + p + ' − ' + kv + ' = ' + round2(db) + ' €/Stk',
        'x_BEP = ' + kf + ' / ' + round2(db) + ' = ' + (isFinite(bep) ? round2(bep) + ' Stk' : '∞ (kein positiver db)'),
        'DB = ' + round2(db) + ' × ' + x + ' = ' + round2(DB) + ' €',
        'Gewinn G(x) = ' + round2(DB) + ' − ' + kf + ' = ' + round2(G) + ' €'
      ];
    }
    if (calcId === 'calc-kennzahlen') {
      var out = n('output', 1200), inp = n('input', 24), ert = n('ertrag', 180000), auf = n('aufwand', 150000), ek = n('ek', 300000);
      var prod = inp > 0 ? out / inp : 0;
      var wirt = auf > 0 ? ert / auf : 0;
      var gew = ert - auf;
      var rEk = ek > 0 ? (gew / ek) * 100 : 0;
      return [
        'Produktivität = ' + round2(prod) + ' Stk/Std',
        'Wirtschaftlichkeit = ' + round2(wirt) + (wirt > 1 ? ' (> 1, wirtschaftlich)' : ' (≤ 1)'),
        'Gewinn = ' + round2(gew) + ' €',
        'EK-Rentabilität = ' + round2(rEk) + ' %'
      ];
    }
    if (calcId === 'calc-abc') {
      var rows = [
        { name: 'Pos 1', val: n('m1', 100) * n('p1', 50) },
        { name: 'Pos 2', val: n('m2', 500) * n('p2', 8) },
        { name: 'Pos 3', val: n('m3', 1000) * n('p3', 1) }
      ].sort(function (a, b) { return b.val - a.val; });
      var sum = rows.reduce(function (acc, r) { return acc + r.val; }, 0) || 1;
      var cum = 0;
      return rows.map(function (r) {
        var share = (r.val / sum) * 100;
        cum += share;
        var cls = cum <= 81 ? 'A' : cum <= 96 ? 'B' : 'C';
        return r.name + ': Wert = ' + round2(r.val) + ' € · Anteil = ' + round2(share) + '% · Kumuliert = ' + round2(cum) + '% → Klasse ' + cls;
      });
    }
    if (calcId === 'calc-andler') {
      var M = n('M', 10000), KB = n('KB', 50), pA = n('p', 10), zl = n('zl', 0.2);
      var num = 2 * M * KB, den = pA * zl;
      var xOpt = den > 0 ? Math.sqrt(num / den) : 0;
      var freq = xOpt > 0 ? M / xOpt : 0;
      return [
        'Zähler = 2 × ' + M + ' × ' + KB + ' = ' + round2(num),
        'Nenner = ' + pA + ' × ' + zl + ' = ' + round2(den),
        'x_opt = √(' + round2(num) + ' / ' + round2(den) + ') = ' + round2(xOpt) + ' Stk',
        'Optimale Bestellhäufigkeit = ' + round2(freq) + ' Bestellungen/Jahr'
      ];
    }
    if (calcId === 'calc-bilanz') {
      var av = n('av', 300000), uv = n('uv', 200000), ekB = n('ek', 250000), ertB = n('ertrag', 420000), aufB = n('aufwand', 375000);
      var bs = av + uv, fk = bs - ekB, ekQ = bs > 0 ? (ekB / bs) * 100 : 0, ju = ertB - aufB;
      return [
        'Bilanzsumme = ' + round2(bs) + ' €',
        'Fremdkapital = ' + round2(fk) + ' €',
        'EK-Quote = ' + round2(ekQ) + ' %',
        'Jahresüberschuss = ' + round2(ju) + ' €'
      ];
    }
    if (calcId === 'calc-npv') {
      var i0 = n('i0', 20000), cf1 = n('cf1', 12000), cf2 = n('cf2', 12000), ir = n('i', 0.08);
      var bw1 = cf1 / (1 + ir), bw2 = cf2 / Math.pow(1 + ir, 2), npv = -i0 + bw1 + bw2;
      return [
        'BW₁ = ' + round2(bw1) + ' €',
        'BW₂ = ' + round2(bw2) + ' €',
        'NPV = −' + i0 + ' + ' + round2(bw1) + ' + ' + round2(bw2) + ' = ' + round2(npv) + ' €',
        'Entscheidung: ' + (npv >= 0 ? 'Vorteilhaft (NPV ≥ 0)' : 'Nicht vorteilhaft (NPV < 0)')
      ];
    }
    return [];
  }

  function renderBwlCalcWalkthrough(cfg) {
    var calcs = Array.isArray(cfg.calculators) ? cfg.calculators : [];
    var idx = Math.min(ui.tools.bwlCalcIdx || 0, Math.max(0, calcs.length - 1));
    var calc = calcs[idx];
    if (!calc) return '';
    var savedVals = ui.tools.bwlInputs[calc.id] || {};
    var results = computeBwlCalculator(calc.id, savedVals);

    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
        '</div>' +
        '<div class="flex flex-wrap gap-1.5">' +
          calcs.map(function (c, i) {
            return '<button type="button" data-dle-action="bwl-calc" data-idx="' + i + '" class="px-3 py-1.5 rounded-lg text-xs font-semibold border ' + (i === idx ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + escHtml(c.title) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' +
          (calc.fields || []).map(function (f) {
            var val = savedVals[f.key] !== undefined ? savedVals[f.key] : f.defaultValue;
            return (
              '<label class="block space-y-1 text-xs">' +
                '<span class="text-ide-muted">' + escHtml(f.label) + '</span>' +
                '<input type="number" step="any" data-dle-input="bwl-field" data-calc-id="' + escHtml(calc.id) + '" data-field-key="' + escHtml(f.key) + '" value="' + escHtml(String(val)) + '" ' +
                  'class="w-full rounded-xl bg-ide-bg border border-ide-border px-3 py-2 font-mono text-white" />' +
              '</label>'
            );
          }).join('') +
        '</div>' +
        '<div class="space-y-2 pt-2 border-t border-ide-border">' +
          results.map(function (line, i) {
            var formulaHint = calc.steps && calc.steps[i] ? calc.steps[i] : '';
            return (
              '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">' +
                '<span class="text-ide-muted font-mono">' + escHtml(formulaHint) + '</span>' +
                '<span class="font-mono font-bold text-ide-cyan">' + escHtml(line) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderBwlFormulaSheet(hub, cfg, lh) {
    var ec = cfg.examCheck || {};
    var a4Html = renderA4CheatsheetBuilder(hub, { title: cfg.title, rules: cfg.description, blindMode: ui.tools.bwlFormulaBlind }, lh);
    return (
      '<div class="space-y-4">' +
        '<div class="sunset-card p-4 space-y-2 border-ide-red/40 no-print">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3>' +
            '<button type="button" data-dle-action="bwl-toggle-blind" class="px-3 py-1 rounded-lg text-xs font-bold border ' + (ui.tools.bwlFormulaBlind ? 'bg-ide-purple/20 text-ide-purple border-ide-purple/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + (ui.tools.bwlFormulaBlind ? 'Formeln zeigen' : 'Abdeck-Modus (Auswendiglernen)') + '</button>' +
          '</div>' +
          '<p class="text-xs text-ide-yellow">' + escHtml(cfg.description) + '</p>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">' +
            '<div class="p-2.5 rounded-xl bg-ide-green/10 border border-ide-green/35 text-ide-green">✓ Erlaubt: ' + escHtml((ec.permitted || []).join(', ')) + '</div>' +
            '<div class="p-2.5 rounded-xl bg-ide-red/10 border border-ide-red/35 text-ide-red">✗ Nicht erlaubt: ' + escHtml((ec.notPermitted || []).join(', ')) + '</div>' +
          '</div>' +
        '</div>' +
        a4Html +
      '</div>'
    );
  }

  /* --- Mathe Tools --- */
  function renderMatheProofBuilder(cfg) {
    var puzzles = Array.isArray(cfg.puzzles) ? cfg.puzzles : [];
    var idx = Math.min(ui.tools.proofPuzzleIdx || 0, Math.max(0, puzzles.length - 1));
    var p = puzzles[idx];
    if (!p) return '';
    var sel = ui.tools.proofSelections[p.id] || {};
    var allRight = (p.steps || []).every(function (st, si) { return sel[si] === st.correctIndex; });

    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
          (allRight ? '<span class="px-3 py-1 rounded-full text-xs font-bold bg-ide-green/20 text-ide-green border border-ide-green/40">✓ Beweis vollständig!</span>' : '') +
        '</div>' +
        '<div class="flex flex-wrap gap-1.5">' +
          puzzles.map(function (pz, i) {
            return '<button type="button" data-dle-action="proof-select" data-idx="' + i + '" class="px-3 py-1.5 rounded-lg text-xs font-semibold border ' + (i === idx ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + escHtml(pz.title) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="p-4 rounded-xl bg-ide-bg/80 border border-ide-border space-y-2">' +
          '<div class="text-sm font-bold text-white">' + escHtml(p.statement) + '</div>' +
          (p.latex ? '<div>' + renderLatex(p.latex, true) + '</div>' : '') +
        '</div>' +
        '<div class="space-y-3">' +
          (p.steps || []).map(function (st, si) {
            var chosen = sel[si];
            return (
              '<div class="p-3.5 rounded-xl bg-ide-bg/60 border border-ide-border space-y-2">' +
                '<div class="text-xs font-bold text-ide-cyan">' + escHtml(st.label) + '</div>' +
                '<div class="text-xs sm:text-sm text-ide-text">' + escHtml(st.prompt) + '</div>' +
                '<div class="flex flex-wrap gap-2">' +
                  (st.options || []).map(function (opt, oi) {
                    var isPicked = chosen === oi;
                    var isOk = isPicked && oi === st.correctIndex;
                    var isBad = isPicked && oi !== st.correctIndex;
                    return (
                      '<button type="button" data-dle-action="proof-pick" data-puzzle-id="' + escHtml(p.id) + '" data-step-idx="' + si + '" data-opt-idx="' + oi + '" ' +
                        'class="px-3 py-1.5 rounded-lg border text-xs font-mono transition ' +
                          (isOk ? 'bg-ide-green/20 text-ide-green border-ide-green/50 font-bold' : isBad ? 'bg-ide-red/20 text-ide-red border-ide-red/50' : 'bg-ide-surface text-ide-text border-ide-border hover:border-ide-blue/50') + '">' +
                        escHtml(opt) +
                      '</button>'
                    );
                  }).join('') +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function evalBooleanExpr(expr, env) {
    // Safe recursive-descent boolean parser (no eval!)
    var s = String(expr || '')
      .replace(/<=>|<->/g, '=')
      .replace(/=>|->/g, '>')
      .replace(/&&|∧/g, '&')
      .replace(/\|\||∨/g, '|')
      .replace(/¬|~/g, '!')
      .replace(/⊕/g, '^')
      .replace(/\s+/g, '');
    var pos = 0;

    function peek() { return s[pos]; }
    function parseEquiv() {
      var left = parseImpl();
      while (peek() === '=') {
        pos++;
        var right = parseImpl();
        left = (left === right);
      }
      return left;
    }
    function parseImpl() {
      var left = parseOr();
      while (peek() === '>') {
        pos++;
        var right = parseImpl();
        left = (!left || right);
      }
      return left;
    }
    function parseOr() {
      var left = parseXor();
      while (peek() === '|' || peek() === '+') {
        pos++;
        var right = parseXor();
        left = (left || right);
      }
      return left;
    }
    function parseXor() {
      var left = parseAnd();
      while (peek() === '^') {
        pos++;
        var right = parseAnd();
        left = (left !== right);
      }
      return left;
    }
    function parseAnd() {
      var left = parseNot();
      while (peek() === '&' || peek() === '*') {
        pos++;
        var right = parseNot();
        left = (left && right);
      }
      return left;
    }
    function parseNot() {
      if (peek() === '!') { pos++; return !parseNot(); }
      if (peek() === '(') {
        pos++;
        var v = parseEquiv();
        if (peek() === ')') pos++;
        return v;
      }
      var ch = (s[pos] || '').toLowerCase();
      if (ch === 'a' || ch === 'b' || ch === 'c') { pos++; return Boolean(env[ch]); }
      if (ch === '1') { pos++; return true; }
      if (ch === '0') { pos++; return false; }
      throw new Error('Unerwartetes Zeichen: ' + (s[pos] || 'EOF'));
    }

    var res = parseEquiv();
    if (pos < s.length) throw new Error('Syntaxfehler ab: ' + s.slice(pos));
    return res;
  }

  function renderMatheTruthTable(cfg) {
    var presets = Array.isArray(cfg.presets) ? cfg.presets : [];
    var expr = ui.tools.truthExpr || '!a || b';
    var hasC = /\bc\b/i.test(expr) || Number(ui.tools.truthVars) === 3;
    var vars = hasC ? ['a', 'b', 'c'] : ['a', 'b'];
    var total = 1 << vars.length;
    var rows = [];
    var parseErr = null;
    var minterms = [];
    var maxterms = [];

    for (var m = 0; m < total; m++) {
      var env = {};
      vars.forEach(function (v, idx) {
        env[v] = Boolean((m >> (vars.length - 1 - idx)) & 1);
      });
      try {
        var out = evalBooleanExpr(expr, env);
        rows.push({ env: env, out: out ? 1 : 0 });
        if (out) {
          minterms.push(vars.map(function (v) { return env[v] ? v : '¬' + v; }).join('·'));
        } else {
          maxterms.push('(' + vars.map(function (v) { return env[v] ? '¬' + v : v; }).join(' ∨ ') + ')');
        }
      } catch (e) {
        parseErr = e.message;
        break;
      }
    }

    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
        '<div class="flex flex-wrap gap-1.5">' +
          presets.map(function (pr) {
            return '<button type="button" data-dle-action="truth-preset" data-expr="' + escHtml(pr.expr) + '" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-ide-bg border border-ide-border text-ide-cyan hover:border-ide-cyan/50">' + escHtml(pr.label) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="flex flex-wrap gap-2 items-center">' +
          '<input type="text" data-dle-tool-input="truthExpr" value="' + escHtml(expr) + '" placeholder="z. B. (!a || b) && c" class="flex-1 min-w-[200px] rounded-xl bg-ide-bg border border-ide-border px-3 py-2 font-mono text-xs text-white" />' +
          '<button type="button" data-dle-action="truth-vars" data-vars="2" class="px-3 py-2 rounded-lg text-xs border ' + (!hasC ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/50' : 'bg-ide-bg text-ide-muted border-ide-border') + '">2 Var (a,b)</button>' +
          '<button type="button" data-dle-action="truth-vars" data-vars="3" class="px-3 py-2 rounded-lg text-xs border ' + (hasC ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/50' : 'bg-ide-bg text-ide-muted border-ide-border') + '">3 Var (a,b,c)</button>' +
        '</div>' +
        (parseErr
          ? '<div class="p-3 rounded-xl bg-ide-red/15 border border-ide-red/40 text-xs text-ide-red">' + escHtml(parseErr) + ' (Erlaubt: a, b, c, !, &&, ||, ^, ->, <->)</div>'
          : '<div class="overflow-x-auto"><table class="w-full max-w-md border-collapse font-mono text-xs">' +
              '<thead><tr>' + vars.map(function (v) { return '<th class="p-2 border border-ide-border bg-ide-elevated text-ide-blue">' + v + '</th>'; }).join('') + '<th class="p-2 border border-ide-border bg-ide-elevated text-ide-cyan">f</th></tr></thead>' +
              '<tbody>' + rows.map(function (r) {
                return '<tr>' + vars.map(function (v) { return '<td class="p-2 text-center border border-ide-border text-ide-text">' + (r.env[v] ? '1' : '0') + '</td>'; }).join('') +
                  '<td class="p-2 text-center border border-ide-border font-bold ' + (r.out ? 'text-ide-green bg-ide-green/10' : 'text-ide-muted') + '">' + r.out + '</td></tr>';
              }).join('') + '</tbody>' +
            '</table></div>' +
            '<div class="space-y-1.5 text-xs">' +
              '<div class="p-2.5 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-green">DNF:</strong> <span class="font-mono text-white">' + escHtml(minterms.length ? minterms.join(' ∨ ') : '0') + '</span></div>' +
              '<div class="p-2.5 rounded-xl bg-ide-bg border border-ide-border"><strong class="text-ide-purple">KNF:</strong> <span class="font-mono text-white">' + escHtml(maxterms.length ? maxterms.join(' ∧ ') : '1') + '</span></div>' +
            '</div>') +
      '</div>'
    );
  }

  function computeDijkstraTrace(graph) {
    var nodes = graph.nodes || [];
    var edges = graph.edges || [];
    var dist = {};
    var prev = {};
    var visited = {};
    nodes.forEach(function (n) { dist[n] = n === graph.startNode ? 0 : Infinity; prev[n] = null; });
    var steps = [{
      title: 'Start: d[' + graph.startNode + '] = 0, alle anderen ∞',
      activeNode: null,
      dist: cloneObj(dist),
      prev: cloneObj(prev),
      visited: cloneObj(visited)
    }];

    for (var iter = 0; iter < nodes.length; iter++) {
      var u = null;
      nodes.forEach(function (n) {
        if (!visited[n] && (u === null || dist[n] < dist[u])) u = n;
      });
      if (u === null || !isFinite(dist[u])) break;
      visited[u] = true;
      var relaxed = [];
      edges.forEach(function (e) {
        if (e.from === u && !visited[e.to]) {
          var cand = dist[u] + e.weight;
          if (cand < dist[e.to]) {
            dist[e.to] = cand;
            prev[e.to] = u;
            relaxed.push(e.to + '=' + cand);
          }
        }
      });
      steps.push({
        title: 'Wähle ' + u + ' (d=' + dist[u] + ')' + (relaxed.length ? ' · Relaxiere: ' + relaxed.join(', ') : ' · keine Verbesserung'),
        activeNode: u,
        dist: cloneObj(dist),
        prev: cloneObj(prev),
        visited: cloneObj(visited)
      });
    }
    return steps;
  }

  function renderMatheDijkstraStepper(cfg) {
    var graphs = Array.isArray(cfg.graphs) ? cfg.graphs : [];
    var gIdx = Math.min(ui.tools.dijkstraGraphIdx || 0, Math.max(0, graphs.length - 1));
    var graph = graphs[gIdx];
    if (!graph) return '';
    var steps = computeDijkstraTrace(graph);
    var sIdx = Math.min(ui.tools.dijkstraStepIdx || 0, Math.max(0, steps.length - 1));
    var st = steps[sIdx];

    // Simple SVG graph layout in circle
    var nCnt = graph.nodes.length;
    var coords = {};
    graph.nodes.forEach(function (node, i) {
      var angle = (2 * Math.PI * i) / nCnt - Math.PI / 2;
      coords[node] = { x: Math.round(160 + 105 * Math.cos(angle)), y: Math.round(115 + 80 * Math.sin(angle)) };
    });

    var svgEdges = (graph.edges || []).map(function (e) {
      var p1 = coords[e.from], p2 = coords[e.to];
      if (!p1 || !p2) return '';
      var mx = Math.round((p1.x + p2.x) / 2);
      var my = Math.round((p1.y + p2.y) / 2);
      var isTree = st.prev[e.to] === e.from;
      return '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p2.x + '" y2="' + p2.y + '" stroke="' + (isTree ? '#22c55e' : 'rgba(148,163,184,0.35)') + '" stroke-width="' + (isTree ? '3' : '1.5') + '" />' +
        '<text x="' + mx + '" y="' + (my - 4) + '" fill="#94a3b8" font-size="11" font-family="monospace" text-anchor="middle">' + e.weight + '</text>';
    }).join('');

    var svgNodes = graph.nodes.map(function (node) {
      var p = coords[node];
      var isAct = st.activeNode === node;
      var isVis = Boolean(st.visited[node]);
      var fill = isAct ? '#3b82f6' : isVis ? '#16a34a' : '#1e222b';
      var dVal = isFinite(st.dist[node]) ? String(st.dist[node]) : '∞';
      return '<circle cx="' + p.x + '" cy="' + p.y + '" r="18" fill="' + fill + '" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" />' +
        '<text x="' + p.x + '" y="' + (p.y + 4) + '" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle">' + escHtml(node) + '</text>' +
        '<text x="' + p.x + '" y="' + (p.y + 30) + '" fill="#38bdf8" font-size="10" font-family="monospace" text-anchor="middle">d=' + dVal + '</text>';
    }).join('');

    return (
      '<div class="sunset-card p-5 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div><h3 class="font-display text-base font-bold text-white">' + escHtml(cfg.title) + '</h3><p class="text-xs text-ide-muted">' + escHtml(cfg.description) + '</p></div>' +
          '<div class="flex gap-1.5">' +
            graphs.map(function (g, i) {
              return '<button type="button" data-dle-action="dijkstra-graph" data-idx="' + i + '" class="px-3 py-1 rounded-lg text-xs font-semibold border ' + (i === gIdx ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/45' : 'bg-ide-bg text-ide-muted border-ide-border') + '">' + escHtml(g.title) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">' +
          '<div class="p-2 rounded-xl bg-ide-bg border border-ide-border flex justify-center">' +
            '<svg viewBox="0 0 320 235" class="w-full max-w-[320px] h-auto">' + svgEdges + svgNodes + '</svg>' +
          '</div>' +
          '<div class="space-y-3">' +
            '<div class="p-3 rounded-xl bg-ide-elevated border border-ide-border text-xs font-semibold text-white">' + escHtml(st.title) + '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-dle-action="dijkstra-step" data-delta="-1" ' + (sIdx === 0 ? 'disabled ' : '') + 'class="px-3 py-1.5 rounded-lg text-xs bg-ide-bg border border-ide-border text-white disabled:opacity-40">← Zurück</button>' +
              '<button type="button" data-dle-action="dijkstra-step" data-delta="1" ' + (sIdx + 1 >= steps.length ? 'disabled ' : '') + 'class="btn-cta px-3.5 py-1.5 text-xs font-bold disabled:opacity-40">Schritt ' + (sIdx + 1) + '/' + steps.length + ' →</button>' +
            '</div>' +
            '<table class="w-full border-collapse font-mono text-xs">' +
              '<thead><tr><th class="p-2 border border-ide-border text-left">Knoten</th><th class="p-2 border border-ide-border">Distanz</th><th class="p-2 border border-ide-border">Vorgänger</th><th class="p-2 border border-ide-border">Fertig</th></tr></thead>' +
              '<tbody>' + graph.nodes.map(function (n) {
                return '<tr><td class="p-2 border border-ide-border font-bold text-white">' + escHtml(n) + '</td>' +
                  '<td class="p-2 border border-ide-border text-center text-ide-cyan">' + (isFinite(st.dist[n]) ? st.dist[n] : '∞') + '</td>' +
                  '<td class="p-2 border border-ide-border text-center text-ide-muted">' + escHtml(st.prev[n] || '–') + '</td>' +
                  '<td class="p-2 border border-ide-border text-center">' + (st.visited[n] ? '✓' : '·') + '</td></tr>';
              }).join('') + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* -----------------------------------------------------------------------
     MAIN VIEW SHELL RENDERING
     ----------------------------------------------------------------------- */
  function renderCurrent() {
    if (!ui.container) return;
    var subjectId = resolveSubjectId(ui.subjectId);
    ui.subjectId = subjectId;
    var hub = getHubRegistry()[subjectId];
    if (!hub) {
      ui.container.innerHTML = '<div class="sunset-card p-6 text-sm text-ide-muted">Lernmodul "' + escHtml(subjectId) + '" ist noch nicht registriert.</div>';
      return;
    }

    var lh = loadLearnHubData();
    var solvedIds = getSolvedIdsMap();
    var mastery = getSubjectMastery(subjectId);
    var meta = getSubjectMeta(subjectId);
    var ns = mastery.nextStep;
    var days = hub.examInfo ? daysUntil(hub.examInfo.date) : null;

    var subjBtns = getAvailableSubjectIds().map(function (id) {
      var m = getSubjectMeta(id);
      var act = id === subjectId;
      return (
        '<button type="button" data-dle-action="switch-subject" data-subject-id="' + escHtml(id) + '" ' +
          'class="px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 shrink-0 ' +
            (act ? 'bg-ide-blue/20 text-white border-ide-blue' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white') + '">' +
          '<span>' + escHtml(m.icon) + '</span><span>' + escHtml(m.shortName) + '</span>' +
        '</button>'
      );
    }).join('');

    var modes = [
      { id: 'learn', label: '📖 Verstehen & Lernpfad' },
      { id: 'practice', label: '🎯 Gezielt üben' },
      { id: 'simulator', label: '⏱️ Prüfungs-Simulator' },
      { id: 'srs', label: '🔁 Spaced-Repetition' + (mastery.dueCount > 0 ? ' (' + mastery.dueCount + ')' : '') },
      { id: 'tools', label: '🧰 Spickzettel & Fach-Trainer' }
    ];

    var modeTabsHtml = modes.map(function (m) {
      var act = ui.mode === m.id;
      return (
        '<button type="button" data-dle-action="switch-mode" data-mode="' + m.id + '" ' +
          'class="px-4 py-2 rounded-xl text-xs font-bold border transition ' +
            (act ? 'btn-cta border-transparent' : 'bg-ide-surface text-ide-muted border-ide-border hover:text-white') + '">' +
          escHtml(m.label) +
        '</button>'
      );
    }).join('');

    var modeBody = '';
    if (ui.mode === 'learn') modeBody = renderLearnMode(hub, lh, solvedIds);
    else if (ui.mode === 'practice') modeBody = renderPracticeMode(hub, lh, solvedIds);
    else if (ui.mode === 'simulator') modeBody = renderSimulatorMode(hub, lh);
    else if (ui.mode === 'srs') modeBody = renderSrsMode(hub);
    else modeBody = renderToolsMode(hub, lh);

    var totalCh = Math.max(1, mastery.totalChapters);
    var pReady = Math.round((mastery.counts.klausurready / totalCh) * 100);
    var pVerst = Math.round((mastery.counts.verstanden / totalCh) * 100);
    var pGel = Math.round((mastery.counts.gelesen / totalCh) * 100);

    ui.container.innerHTML =
      '<div class="space-y-5">' +
        '<div class="sunset-card p-5 space-y-4 no-print">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div class="space-y-1">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-ide-blue/15 text-ide-blue border border-ide-blue/30">Modul ' + escHtml(hub.courseCode || '') + '</span>' +
                (days !== null && days >= 0
                  ? '<span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-ide-orange/15 text-ide-orange border border-ide-orange/30">Prüfung in ' + days + ' Tagen (' + escHtml(hub.examInfo.date) + ')</span>'
                  : '') +
              '</div>' +
              '<h1 class="font-display text-xl sm:text-2xl font-bold text-white">' + escHtml(meta.icon + ' ' + hub.title) + '</h1>' +
            '</div>' +
            '<div class="flex flex-wrap gap-1.5">' + subjBtns + '</div>' +
          '</div>' +

          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-3 border-t border-ide-border">' +
            '<div class="lg:col-span-6 p-3.5 rounded-xl bg-ide-bg/70 border border-ide-border space-y-2">' +
              '<div class="flex items-center justify-between text-xs">' +
                '<span class="font-bold text-white">Mastery-Fortschritt</span>' +
                '<span class="font-mono font-bold text-ide-cyan">' + mastery.percent + '%</span>' +
              '</div>' +
              '<div class="h-2 rounded-full bg-ide-surface overflow-hidden flex">' +
                '<div class="h-full bg-ide-green" style="width:' + pReady + '%"></div>' +
                '<div class="h-full bg-ide-cyan" style="width:' + pVerst + '%"></div>' +
                '<div class="h-full bg-ide-yellow" style="width:' + pGel + '%"></div>' +
              '</div>' +
              '<div class="flex flex-wrap gap-3 text-[11px] text-ide-muted">' +
                '<span>🟢 Klausurready: ' + mastery.counts.klausurready + '</span>' +
                '<span>🔵 Verstanden: ' + mastery.counts.verstanden + '</span>' +
                '<span>🟡 Gelesen: ' + mastery.counts.gelesen + '</span>' +
                '<span>⚪ Offen: ' + mastery.counts.offen + '</span>' +
              '</div>' +
            '</div>' +

            (ns ? (
              '<div class="lg:col-span-6 p-3.5 rounded-xl bg-ide-bg/70 border border-ide-blue/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">' +
                '<div class="min-w-0">' +
                  '<div class="text-[11px] font-bold text-ide-cyan">⚡ Nächster 15-Minuten-Schritt</div>' +
                  '<div class="text-xs sm:text-sm font-bold text-white truncate">' + escHtml(ns.title) + '</div>' +
                  '<div class="text-[11px] text-ide-muted truncate">' + escHtml(ns.subtitle) + '</div>' +
                '</div>' +
                '<button type="button" data-dle-action="follow-next-step" data-mode="' + escHtml(ns.mode) + '" data-chapter-id="' + escHtml(ns.chapterId || '') + '" ' +
                  'class="btn-cta px-3.5 py-2 text-xs font-bold shrink-0">' + escHtml(ns.cta) + '</button>' +
              '</div>'
            ) : '') +
          '</div>' +
        '</div>' +

        '<div class="learn-tabs no-print">' + modeTabsHtml + '</div>' +
        modeBody +
      '</div>';

    bindContainerEvents(ui.container);
  }

  /* -----------------------------------------------------------------------
     DELEGATED EVENT HANDLERS
     ----------------------------------------------------------------------- */
  function bindContainerEvents(root) {
    if (!root || root._dleBound) return;
    root._dleBound = true;

    root.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-dle-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-dle-action');
      var hub = getHubRegistry()[ui.subjectId];
      if (!hub) return;
      var lh = loadLearnHubData();

      if (action === 'switch-subject') {
        stopSimulatorTimer();
        ui.sim.running = false;
        ui.sim.finished = false;
        ui.subjectId = btn.getAttribute('data-subject-id');
        ui.activeChapterId = null;
        ui.tools.activeToolId = null;
        if (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.setActive) {
          global.SubjectRegistry.setActive(ui.subjectId);
        }
        if (typeof global.selectSubject === 'function') {
          global.selectSubject(ui.subjectId);
        }
        var bcSelect = document.querySelector('#workspace-breadcrumb-bar select');
        if (bcSelect && bcSelect.value !== ui.subjectId) {
          bcSelect.value = ui.subjectId;
        }
        renderCurrent();
        return;
      }

      if (action === 'switch-mode') {
        ui.mode = btn.getAttribute('data-mode');
        renderCurrent();
        return;
      }

      if (action === 'follow-next-step') {
        var m = btn.getAttribute('data-mode');
        var chId = btn.getAttribute('data-chapter-id');
        if (m) ui.mode = m;
        if (chId) ui.activeChapterId = chId;
        renderCurrent();
        return;
      }

      if (action === 'select-chapter') {
        ui.activeChapterId = btn.getAttribute('data-chapter-id');
        renderCurrent();
        return;
      }

      if (action === 'toggle-sources') {
        ui.showSourcesDrawer = !ui.showSourcesDrawer;
        renderCurrent();
        return;
      }

      if (action === 'set-chapter-status') {
        var cid = btn.getAttribute('data-chapter-id');
        var st = btn.getAttribute('data-status');
        lh.chapterStatus[cid] = st;
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'toggle-concept-read') {
        var conId = btn.getAttribute('data-concept-id');
        var chapId = btn.getAttribute('data-chapter-id');
        if (lh.readConcepts[conId]) delete lh.readConcepts[conId];
        else {
          lh.readConcepts[conId] = Date.now();
          if (!lh.chapterStatus[chapId] || lh.chapterStatus[chapId] === 'offen') {
            lh.chapterStatus[chapId] = 'gelesen';
          }
        }
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'toggle-srs-concept') {
        var cId = btn.getAttribute('data-concept-id');
        var chpId = btn.getAttribute('data-chapter-id');
        var key = 'concept:' + hub.subjectId + ':' + cId;
        if (lh.srsItems[key]) {
          delete lh.srsItems[key];
          toast('Aus SM-2-Queue entfernt', 'info');
        } else {
          var found = findConceptOrFeynman(hub.subjectId, 'concept', cId);
          lh.srsItems[key] = sm2Schedule(null, 2, {
            key: key,
            subjectId: hub.subjectId,
            kind: 'concept',
            refId: cId,
            chapterId: chpId,
            title: found ? found.item.title : cId,
            subtitle: found ? found.chapter.title : ''
          });
          lh.srsItems[key].nextReviewAt = Date.now(); // due immediately for review
          toast('Zur SM-2-Queue hinzugefügt', 'success');
        }
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'toggle-example') {
        var weId = btn.getAttribute('data-we-id');
        ui.revealedExamples[weId] = !ui.revealedExamples[weId];
        renderCurrent();
        return;
      }

      if (action === 'next-example-step') {
        var wId = btn.getAttribute('data-we-id');
        var tot = Number(btn.getAttribute('data-total')) || 1;
        var cur = ui.exampleStepIdx[wId] != null ? ui.exampleStepIdx[wId] : 1;
        ui.exampleStepIdx[wId] = Math.min(tot, cur + 1);
        renderCurrent();
        return;
      }

      if (action === 'all-example-steps') {
        var wIdAll = btn.getAttribute('data-we-id');
        ui.exampleStepIdx[wIdAll] = Number(btn.getAttribute('data-total')) || 99;
        renderCurrent();
        return;
      }

      if (action === 'hide-example-steps') {
        var wIdHide = btn.getAttribute('data-we-id');
        ui.exampleStepIdx[wIdHide] = 1;
        renderCurrent();
        return;
      }

      if (action === 'toggle-example-done') {
        var wedId = btn.getAttribute('data-we-id');
        lh.completedExamples[wedId] = !lh.completedExamples[wedId];
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'reveal-feynman') {
        ui.revealedFeynman[btn.getAttribute('data-fc-id')] = true;
        renderCurrent();
        return;
      }

      if (action === 'rate-feynman') {
        var fcId = btn.getAttribute('data-fc-id');
        var chIdF = btn.getAttribute('data-chapter-id');
        var q = Number(btn.getAttribute('data-quality')) || 2;
        var note = ui.feynmanDrafts[fcId] !== undefined ? ui.feynmanDrafts[fcId] : ((lh.feynmanRatings[fcId] && lh.feynmanRatings[fcId].note) || '');
        lh.feynmanRatings[fcId] = { rating: q, note: note, updatedAt: Date.now() };
        var foundF = findConceptOrFeynman(hub.subjectId, 'feynman', fcId);
        var sKey = 'feynman:' + hub.subjectId + ':' + fcId;
        lh.srsItems[sKey] = sm2Schedule(lh.srsItems[sKey], q, {
          key: sKey,
          subjectId: hub.subjectId,
          kind: 'feynman',
          refId: fcId,
          chapterId: chIdF,
          title: foundF ? foundF.item.prompt : fcId,
          subtitle: foundF ? foundF.chapter.title : ''
        });
        saveLearnHubData(lh);
        toast('Feynman-Check bewertet (' + q + '/3) · SM-2 aktualisiert', 'success');
        renderCurrent();
        return;
      }

      if (action === 'practice-chapter') {
        var chObj = (hub.chapters || []).find(function (c) { return c.id === btn.getAttribute('data-chapter-id'); });
        ui.mode = 'practice';
        ui.practiceFilter = {
          weakness: 'all',
          relevance: 'all',
          difficulty: 'all',
          tag: (chObj && chObj.practiceFilterTags && chObj.practiceFilterTags[0]) || 'all',
          query: ''
        };
        renderCurrent();
        return;
      }

      if (action === 'open-exercise') {
        openExerciseInWorkspace(hub.subjectId, btn.getAttribute('data-ex-id'), ui._lastPracticeList);
        return;
      }

      if (action === 'toggle-weak-task') {
        var exId = btn.getAttribute('data-ex-id');
        if (lh.weakTasks[exId]) {
          delete lh.weakTasks[exId];
        } else {
          var exObj = getSubjectExercises(hub.subjectId).find(function (x) { return x.id === exId; });
          lh.weakTasks[exId] = {
            subjectId: hub.subjectId,
            exId: exId,
            title: exObj ? exObj.title : exId,
            topic: exObj ? (exObj.category || '') : '',
            score: 0,
            updatedAt: Date.now()
          };
        }
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'reset-practice-filters') {
        ui.practiceFilter = { weakness: 'all', relevance: 'all', difficulty: 'all', tag: 'all', query: '' };
        renderCurrent();
        return;
      }

      if (action === 'close-inline-task') {
        ui.inlineTask = null;
        renderCurrent();
        return;
      }

      if (action === 'inline-toggle-opt' && ui.inlineTask) {
        var oi = Number(btn.getAttribute('data-opt-idx'));
        var selArr = ui.inlineTask.selectedIndices;
        var pos = selArr.indexOf(oi);
        if (pos === -1) selArr.push(oi);
        else selArr.splice(pos, 1);
        renderCurrent();
        return;
      }

      if (action === 'inline-check' && ui.inlineTask) {
        var resInl = evaluateSimulatorQuestion(ui.inlineTask.task, {
          selectedIndices: ui.inlineTask.selectedIndices,
          text: ui.inlineTask.text
        });
        ui.inlineTask.evaluated = resInl;
        if (resInl.passed) markExerciseSolvedInProfile(ui.inlineTask.task.id);
        renderCurrent();
        return;
      }

      // Simulator Actions
      if (action === 'sim-start') {
        startSimulator(hub, btn.getAttribute('data-preset') || 'official');
        return;
      }

      if (action === 'launch-sim-mode') {
        ui.mode = 'simulator';
        startSimulator(hub, 'official');
        return;
      }

      if (action === 'sim-goto') {
        ui.sim.currentIdx = Number(btn.getAttribute('data-idx')) || 0;
        renderCurrent();
        return;
      }

      if (action === 'sim-prev') {
        ui.sim.currentIdx = Math.max(0, ui.sim.currentIdx - 1);
        renderCurrent();
        return;
      }

      if (action === 'sim-next') {
        if (ui.sim.currentIdx + 1 >= ui.sim.questions.length) {
          finishSimulator(hub);
        } else {
          ui.sim.currentIdx++;
          renderCurrent();
        }
        return;
      }

      if (action === 'sim-flag') {
        ui.sim.flagged[ui.sim.currentIdx] = !ui.sim.flagged[ui.sim.currentIdx];
        renderCurrent();
        return;
      }

      if (action === 'sim-abort') {
        stopSimulatorTimer();
        ui.sim.running = false;
        ui.sim.finished = false;
        renderCurrent();
        return;
      }

      if (action === 'sim-finish') {
        finishSimulator(hub);
        return;
      }

      if (action === 'sim-toggle-review') {
        ui.sim.showReview = !ui.sim.showReview;
        renderCurrent();
        return;
      }

      if (action === 'sim-practice-weak') {
        ui.mode = 'practice';
        ui.practiceFilter.weakness = 'weak';
        renderCurrent();
        return;
      }

      if (action === 'sim-toggle-opt') {
        var oIdx = Number(btn.getAttribute('data-opt-idx'));
        var curQ = ui.sim.questions[ui.sim.currentIdx];
        var aObj = ui.sim.answers[ui.sim.currentIdx] || { selectedIndices: [] };
        var arr = Array.isArray(aObj.selectedIndices) ? aObj.selectedIndices.slice() : [];
        if (curQ && curQ.singleChoice) {
          arr = [oIdx];
        } else {
          var pIdx = arr.indexOf(oIdx);
          if (pIdx === -1) arr.push(oIdx);
          else arr.splice(pIdx, 1);
        }
        aObj.selectedIndices = arr;
        ui.sim.answers[ui.sim.currentIdx] = aObj;
        renderCurrent();
        return;
      }

      if (action === 'sim-kprim') {
        var sIdx = Number(btn.getAttribute('data-sidx'));
        var val = btn.getAttribute('data-val');
        var aKp = ui.sim.answers[ui.sim.currentIdx] || { kprim: {} };
        aKp.kprim = aKp.kprim || {};
        aKp.kprim[sIdx] = val;
        ui.sim.answers[ui.sim.currentIdx] = aKp;
        renderCurrent();
        return;
      }

      // SRS Actions
      if (action === 'srs-scope') {
        ui.srs.scope = btn.getAttribute('data-scope');
        ui.srs.flipped = false;
        ui.srs.activeKey = null;
        renderCurrent();
        return;
      }

      if (action === 'srs-seed-subject') {
        var added = 0;
        (hub.chapters || []).forEach(function (ch) {
          (ch.feynmanChecks || []).forEach(function (fc) {
            var k = 'feynman:' + hub.subjectId + ':' + fc.id;
            if (!lh.srsItems[k]) {
              lh.srsItems[k] = sm2Schedule(null, 1, {
                key: k,
                subjectId: hub.subjectId,
                kind: 'feynman',
                refId: fc.id,
                chapterId: ch.id,
                title: fc.prompt,
                subtitle: ch.title
              });
              lh.srsItems[k].nextReviewAt = Date.now();
              added++;
            }
          });
        });
        saveLearnHubData(lh);
        toast(added > 0 ? added + ' Feynman-Checks in SM-2 aufgenommen' : 'Alle Feynman-Checks sind bereits in SM-2', 'info');
        renderCurrent();
        return;
      }

      if (action === 'srs-flip') {
        ui.srs.flipped = true;
        renderCurrent();
        return;
      }

      if (action === 'srs-rate') {
        var rQ = Number(btn.getAttribute('data-quality')) || 2;
        var activeIt = lh.srsItems[ui.srs.activeKey];
        if (activeIt) {
          lh.srsItems[ui.srs.activeKey] = sm2Schedule(activeIt, rQ, activeIt);
          saveLearnHubData(lh);
          toast('Wiederholung geplant in ' + lh.srsItems[ui.srs.activeKey].interval + ' Tag(en)', 'success');
        }
        ui.srs.flipped = false;
        ui.srs.activeKey = null;
        renderCurrent();
        return;
      }

      if (action === 'srs-remove') {
        delete lh.srsItems[btn.getAttribute('data-key')];
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      // Mode 5 Tool Actions
      if (action === 'select-tool') {
        ui.tools.activeToolId = btn.getAttribute('data-tool-id');
        renderCurrent();
        return;
      }

      if (action === 'toggle-a4-block') {
        var bid = btn.getAttribute('data-block-id');
        var blocks = Array.isArray(hub.cheatsheetBlocks) ? hub.cheatsheetBlocks : [];
        var curSel = Array.isArray(lh.a4Selected[hub.subjectId])
          ? lh.a4Selected[hub.subjectId].slice()
          : blocks.slice(0, 8).map(function (b) { return b.id; });
        var bPos = curSel.indexOf(bid);
        if (bPos === -1) curSel.push(bid);
        else curSel.splice(bPos, 1);
        lh.a4Selected[hub.subjectId] = curSel;
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'print-a4') {
        if (typeof global.print === 'function') global.print();
        return;
      }

      if (action === 'a4-filter') {
        ui.tools.a4Filter = btn.getAttribute('data-filter') || 'all';
        renderCurrent();
        return;
      }

      if (action === 'sim-open-topic-learn') {
        var topic = (btn.getAttribute('data-topic') || '').toLowerCase();
        var chapters = Array.isArray(hub.chapters) ? hub.chapters : [];
        var matchCh = chapters.find(function (ch) {
          return (ch.title || '').toLowerCase().indexOf(topic) !== -1 ||
            topic.indexOf((ch.title || '').toLowerCase()) !== -1 ||
            (Array.isArray(ch.tags) && ch.tags.some(function (t) { return String(t).toLowerCase() === topic; }));
        }) || chapters[0];
        if (matchCh) ui.activeChapterId = matchCh.id;
        ui.mode = 'learn';
        renderCurrent();
        return;
      }

      if (action === 'kv-toggle') {
        var kIdx = Number(btn.getAttribute('data-kv-idx'));
        ui.tools.kvCells[kIdx] = ((ui.tools.kvCells[kIdx] || 0) + 1) % 3;
        renderCurrent();
        return;
      }

      if (action === 'kv-vars') {
        ui.tools.kvVars = Number(btn.getAttribute('data-vars')) || 3;
        renderCurrent();
        return;
      }

      if (action === 'kv-reset') {
        ui.tools.kvCells = new Array(16).fill(0);
        renderCurrent();
        return;
      }

      if (action === 'tracer-preset') {
        ui.tools.tracerPresetIdx = Number(btn.getAttribute('data-idx')) || 0;
        ui.tools.tracerStepIdx = 0;
        renderCurrent();
        return;
      }

      if (action === 'tracer-step') {
        ui.tools.tracerStepIdx = Math.max(0, (ui.tools.tracerStepIdx || 0) + Number(btn.getAttribute('data-delta')));
        renderCurrent();
        return;
      }

      if (action === 'bug-toggle-hint') {
        var bIdH = btn.getAttribute('data-bug-id');
        ui.tools.bugHintOpen[bIdH] = !ui.tools.bugHintOpen[bIdH];
        renderCurrent();
        return;
      }

      if (action === 'bug-toggle-fix') {
        var bIdF = btn.getAttribute('data-bug-id');
        ui.tools.bugFixOpen[bIdF] = !ui.tools.bugFixOpen[bIdF];
        renderCurrent();
        return;
      }

      if (action === 'toggle-heuristic') {
        var hId = btn.getAttribute('data-item-id');
        lh.heuristicChecks[hId] = !lh.heuristicChecks[hId];
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'toggle-project-check') {
        var pI = btn.getAttribute('data-idx');
        lh.projectChecks[pI] = !lh.projectChecks[pI];
        saveLearnHubData(lh);
        renderCurrent();
        return;
      }

      if (action === 'egov-matrix') {
        ui.tools.egovMatrixIdx = Number(btn.getAttribute('data-idx')) || 0;
        renderCurrent();
        return;
      }

      if (action === 'egov-matrix-quiz') {
        ui.tools.egovMatrixQuiz = !ui.tools.egovMatrixQuiz;
        renderCurrent();
        return;
      }

      if (action === 'egov-flow') {
        ui.tools.egovFlowIdx = Number(btn.getAttribute('data-idx')) || 0;
        ui.tools.egovFlowStep = 0;
        renderCurrent();
        return;
      }

      if (action === 'egov-flow-step') {
        ui.tools.egovFlowStep = Number(btn.getAttribute('data-step')) || 0;
        renderCurrent();
        return;
      }

      if (action === 'bwl-calc') {
        ui.tools.bwlCalcIdx = Number(btn.getAttribute('data-idx')) || 0;
        renderCurrent();
        return;
      }

      if (action === 'bwl-toggle-blind') {
        ui.tools.bwlFormulaBlind = !ui.tools.bwlFormulaBlind;
        renderCurrent();
        return;
      }

      if (action === 'proof-select') {
        ui.tools.proofPuzzleIdx = Number(btn.getAttribute('data-idx')) || 0;
        renderCurrent();
        return;
      }

      if (action === 'proof-pick') {
        var pId = btn.getAttribute('data-puzzle-id');
        var stIdx = Number(btn.getAttribute('data-step-idx'));
        var optIdx = Number(btn.getAttribute('data-opt-idx'));
        ui.tools.proofSelections[pId] = ui.tools.proofSelections[pId] || {};
        ui.tools.proofSelections[pId][stIdx] = optIdx;
        renderCurrent();
        return;
      }

      if (action === 'truth-preset') {
        ui.tools.truthExpr = btn.getAttribute('data-expr');
        renderCurrent();
        return;
      }

      if (action === 'truth-vars') {
        ui.tools.truthVars = Number(btn.getAttribute('data-vars')) || 2;
        renderCurrent();
        return;
      }

      if (action === 'dijkstra-graph') {
        ui.tools.dijkstraGraphIdx = Number(btn.getAttribute('data-idx')) || 0;
        ui.tools.dijkstraStepIdx = 0;
        renderCurrent();
        return;
      }

      if (action === 'dijkstra-step') {
        ui.tools.dijkstraStepIdx = Math.max(0, (ui.tools.dijkstraStepIdx || 0) + Number(btn.getAttribute('data-delta')));
        renderCurrent();
      }
    });

    root.addEventListener('change', function (e) {
      var filterEl = e.target.closest('[data-dle-filter]');
      if (filterEl) {
        var fKey = filterEl.getAttribute('data-dle-filter');
        ui.practiceFilter[fKey] = filterEl.value;
        renderCurrent();
        return;
      }
      var toolSel = e.target.closest('select[data-dle-tool-input]');
      if (toolSel) {
        ui.tools[toolSel.getAttribute('data-dle-tool-input')] = toolSel.value;
        renderCurrent();
      }
    });

    root.addEventListener('input', function (e) {
      var target = e.target;
      if (target.matches('[data-dle-input="feynman-draft"]')) {
        ui.feynmanDrafts[target.getAttribute('data-fc-id')] = target.value;
        return;
      }
      if (target.matches('[data-dle-input="sim-text"]')) {
        var aObj = ui.sim.answers[ui.sim.currentIdx] || {};
        aObj.text = target.value;
        ui.sim.answers[ui.sim.currentIdx] = aObj;
        return;
      }
      if (target.matches('[data-dle-input="inline-text"]') && ui.inlineTask) {
        ui.inlineTask.text = target.value;
        return;
      }
      if (target.matches('[data-dle-input="bug-code"]')) {
        ui.tools.bugCodeMap[target.getAttribute('data-bug-id')] = target.value;
        return;
      }
      if (target.matches('[data-dle-input="bwl-field"]')) {
        var cId = target.getAttribute('data-calc-id');
        var fKey = target.getAttribute('data-field-key');
        ui.tools.bwlInputs[cId] = ui.tools.bwlInputs[cId] || {};
        ui.tools.bwlInputs[cId][fKey] = target.value;
        // Re-render without losing focus by preserving input selection
        var selStart = target.selectionStart;
        renderCurrent();
        var nextInp = root.querySelector('[data-dle-input="bwl-field"][data-calc-id="' + cId + '"][data-field-key="' + fKey + '"]');
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(selStart, selStart); } catch (_) {}
        }
        return;
      }
      if (target.matches('[data-dle-tool-input]')) {
        var tKey = target.getAttribute('data-dle-tool-input');
        ui.tools[tKey] = target.value;
        var pos = target.selectionStart;
        renderCurrent();
        var reInp = root.querySelector('[data-dle-tool-input="' + tKey + '"]');
        if (reInp) {
          reInp.focus();
          try { reInp.setSelectionRange(pos, pos); } catch (_) {}
        }
        return;
      }
      if (target.matches('input[data-dle-filter="query"]')) {
        ui.practiceFilter.query = target.value;
        var qPos = target.selectionStart;
        renderCurrent();
        var qInp = root.querySelector('input[data-dle-filter="query"]');
        if (qInp) {
          qInp.focus();
          try { qInp.setSelectionRange(qPos, qPos); } catch (_) {}
        }
      }
    });

    if (typeof document !== 'undefined' && !global.__dleKeydownBound) {
      global.__dleKeydownBound = true;
      document.addEventListener('keydown', function (e) {
        if (!ui.container || ui.container.offsetParent === null) return;
        var tgt = e.target;
        if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.tagName === 'SELECT' || tgt.isContentEditable)) {
          return;
        }
        var hub = getHubRegistry()[ui.subjectId];
        if (!hub) return;

        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          var dir = e.key === 'ArrowLeft' ? -1 : 1;
          if (ui.mode === 'simulator' && ui.sim.running && ui.sim.questions.length) {
            var nextQ = ui.sim.currentIdx + dir;
            if (nextQ >= 0 && nextQ < ui.sim.questions.length) {
              e.preventDefault();
              ui.sim.currentIdx = nextQ;
              renderCurrent();
            }
          } else if (ui.mode === 'learn' && Array.isArray(hub.chapters) && hub.chapters.length > 1) {
            var chIdx = hub.chapters.findIndex(function (c) { return c.id === ui.activeChapterId; });
            if (chIdx === -1) chIdx = 0;
            var nextCh = chIdx + dir;
            if (nextCh >= 0 && nextCh < hub.chapters.length) {
              e.preventDefault();
              ui.activeChapterId = hub.chapters[nextCh].id;
              renderCurrent();
            }
          }
          return;
        }

        if (e.key === ' ' && ui.mode === 'learn') {
          var activeCh = (hub.chapters || []).find(function (c) { return c.id === ui.activeChapterId; }) || (hub.chapters || [])[0];
          if (activeCh && Array.isArray(activeCh.workedExamples)) {
            var openWe = activeCh.workedExamples.find(function (we) {
              var steps = Array.isArray(we.steps) ? we.steps : [];
              var vis = ui.exampleStepIdx[we.id] != null ? ui.exampleStepIdx[we.id] : 1;
              return ui.revealedExamples[we.id] && vis < steps.length;
            });
            if (openWe) {
              e.preventDefault();
              var curStep = ui.exampleStepIdx[openWe.id] != null ? ui.exampleStepIdx[openWe.id] : 1;
              ui.exampleStepIdx[openWe.id] = Math.min(openWe.steps.length, curStep + 1);
              renderCurrent();
            }
          }
          return;
        }

        if ((e.key === '1' || e.key === '2' || e.key === '3') && ui.mode === 'learn') {
          var ch = (hub.chapters || []).find(function (c) { return c.id === ui.activeChapterId; }) || (hub.chapters || [])[0];
          if (ch && Array.isArray(ch.feynmanChecks) && ch.feynmanChecks.length) {
            var targetFc = ch.feynmanChecks.find(function (fc) { return ui.revealedFeynman[fc.id]; }) || ch.feynmanChecks[0];
            if (targetFc) {
              e.preventDefault();
              var qVal = Number(e.key);
              var rateBtn = ui.container.querySelector('[data-dle-action="rate-feynman"][data-fc-id="' + targetFc.id + '"][data-quality="' + qVal + '"]');
              if (rateBtn) rateBtn.click();
            }
          }
        }
      });
    }
  }

  /* -----------------------------------------------------------------------
     PUBLIC ENTRY POINTS
     ----------------------------------------------------------------------- */
  function resolveMountContainer(target) {
    if (target && target.nodeType === 1) return target;
    if (typeof document === 'undefined') return null;
    return (
      document.getElementById('learn-hub-root') ||
      document.getElementById('view-learn') ||
      ui.container
    );
  }

  function render(targetOrSubjectId, subjectIdOrOpts, maybeOpts) {
    var container = null;
    var subjectId = null;
    var opts = {};

    if (targetOrSubjectId && targetOrSubjectId.nodeType === 1) {
      container = targetOrSubjectId;
      if (typeof subjectIdOrOpts === 'string') {
        subjectId = subjectIdOrOpts;
        opts = maybeOpts || {};
      } else if (subjectIdOrOpts && typeof subjectIdOrOpts === 'object') {
        opts = subjectIdOrOpts;
      }
    } else if (typeof targetOrSubjectId === 'string') {
      subjectId = targetOrSubjectId;
      opts = (subjectIdOrOpts && typeof subjectIdOrOpts === 'object') ? subjectIdOrOpts : {};
      container = resolveMountContainer(null);
    } else if (targetOrSubjectId == null && typeof subjectIdOrOpts === 'string') {
      subjectId = subjectIdOrOpts;
      opts = (maybeOpts && typeof maybeOpts === 'object') ? maybeOpts : {};
      container = resolveMountContainer(null);
    } else {
      opts = (targetOrSubjectId && typeof targetOrSubjectId === 'object')
        ? targetOrSubjectId
        : ((maybeOpts && typeof maybeOpts === 'object') ? maybeOpts : {});
      if (typeof subjectIdOrOpts === 'string') subjectId = subjectIdOrOpts;
      container = resolveMountContainer(null);
    }

    if (container) {
      if (ui.container !== container) {
        ui.container = container;
      }
    }
    ui.subjectId = resolveSubjectId(subjectId || opts.subjectId);
    if (opts.mode) ui.mode = opts.mode;
    if (opts.chapterId) ui.activeChapterId = opts.chapterId;
    if (opts.toolId) ui.tools.activeToolId = opts.toolId;

    var curPid = getActiveProfileId();
    if (lastProfileSig !== curPid) {
      ui.sim.running = false;
      ui.sim.finished = false;
      stopSimulatorTimer();
    }

    renderCurrent();
  }

  function recordWeakTask(subjectId, exId, scorePercent, title, topic) {
    var lh = loadLearnHubData();
    lh.weakTasks[exId] = {
      subjectId: subjectId,
      exId: exId,
      title: title || exId,
      topic: topic || '',
      score: Number(scorePercent) || 0,
      updatedAt: Date.now()
    };
    var sKey = 'task:' + subjectId + ':' + exId;
    lh.srsItems[sKey] = sm2Schedule(lh.srsItems[sKey], 1, {
      key: sKey,
      subjectId: subjectId,
      kind: 'task',
      refId: exId,
      title: title || exId,
      subtitle: topic || ''
    });
    saveLearnHubData(lh);
  }

  global.DeepLearningEngine = {
    render: render,
    renderSubjectView: function (subjectId, opts) { return render(null, subjectId, opts); },
    setMode: function (mode) { ui.mode = mode || 'learn'; renderCurrent(); },
    openMode: function (subjectId, mode, extra) {
      return render(null, subjectId, Object.assign({ mode: mode || 'learn' }, extra || {}));
    },
    openChapter: function (subjectId, chapterId) {
      return render(null, subjectId, { mode: 'learn', chapterId: chapterId });
    },
    openTool: function (subjectId, toolId) {
      return render(null, subjectId, { mode: 'tools', toolId: toolId });
    },
    openSimulator: function (subjectId) {
      return render(null, subjectId, { mode: 'simulator' });
    },
    openFromDashboard: openFromDashboard,
    renderDashboardNextStepHtml: renderDashboardNextStepHtml,
    getSubjectMastery: getSubjectMastery,
    getAllDueItems: getAllDueItems,
    recordWeakTask: recordWeakTask,
    reloadFromProfile: function () {
      ui.sim.running = false;
      ui.sim.finished = false;
      stopSimulatorTimer();
      renderCurrent();
    }
  };
})(window);
