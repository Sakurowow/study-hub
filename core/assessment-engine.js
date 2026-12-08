/* =========================================================================
   CORE/ASSESSMENT-ENGINE.JS — TESTAT-, KLAUSUR- & FREITEXT-BEWERTUNG
   - Deterministisches MC-Optionen-Shuffling pro Durchlauf (A/B/C/D fair verteilt)
   - Intelligente Freitext-Auswertung (acceptedKeywords + Schlüsselbegriffe/Zahlen)
   - Auswertungsbericht (#jack-modal) mit Note (1,0–5,0), Themen-Stärken/Schwächen,
     Karteikarten-Übungsbutton, kollabierbaren Musterlösungen & Editor-Sprung
   - Persistente Versuchshistorie in localStorage inkl. v5/v8-Migration
   ========================================================================= */
const AssessmentEngine = (function () {
  const HISTORY_KEY = 'study_hub_assessment_v10';
  const LEGACY_V5_KEY = 'study_code_trainer_v5';
  const LEGACY_FC_KEY = 'study_hub_fc_progress_v8';

  const STOPWORDS = new Set([
    'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einer', 'einem', 'einen', 'eines',
    'und', 'oder', 'aber', 'doch', 'denn', 'weil', 'dass', 'wenn', 'falls', 'obwohl', 'sowie',
    'mit', 'von', 'vom', 'für', 'fuer', 'bei', 'beim', 'aus', 'auf', 'über', 'ueber', 'unter',
    'vor', 'nach', 'durch', 'gegen', 'ohne', 'zwischen', 'zum', 'zur', 'ins', 'ans', 'als', 'wie',
    'ist', 'sind', 'war', 'waren', 'wird', 'werden', 'wurde', 'hat', 'haben', 'kann', 'können',
    'koennen', 'muss', 'müssen', 'muessen', 'soll', 'sollen', 'darf', 'man', 'sich', 'nicht',
    'kein', 'keine', 'nur', 'auch', 'noch', 'sehr', 'mehr', 'alle', 'immer', 'bzw', 'ggf', 'usw',
    'etc', 'pro', 'je', 'da', 'so', 'es', 'er', 'sie', 'wir', 'ihr', 'hier', 'dort', 'dann',
    'the', 'and', 'for', 'with', 'from', 'that', 'this', 'are', 'was', 'were', 'not', 'can',
    'stück', 'stueck', 'euro', 'jahr', 'jahre', 'jahres', 'stunde', 'stunden', 'gewinn', 'antwort'
  ]);

  const META_TAGS = new Set([
    'Multiple-Choice', 'multiple-choice', 'Freitext', 'freitext', 'MC', 'Theorie', 'Praxis'
  ]);

  let attemptHistory = {}; // { [itemId]: { attempts, bestScore, lastScore, history: [...] } }
  let activeAttemptSeed = 'session-' + Date.now();
  let lastReport = null;

  /* -----------------------------------------------------------------------
     SEEDED PRNG & DETERMINISTIC MC SHUFFLING
     ----------------------------------------------------------------------- */
  function fnv1aHash(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function newAttemptSeed(tag) {
    const rnd = Math.floor(Math.random() * 1e9);
    activeAttemptSeed = `${tag || 'attempt'}-${Date.now()}-${rnd}`;
    return activeAttemptSeed;
  }

  function getShuffledOptions(task, key) {
    const rawOpts = Array.isArray(task?.options) ? task.options : [];
    const origCorrect = Array.isArray(task?.correctIndices) ? task.correctIndices : [];
    const indices = rawOpts.map((_, i) => i);

    if (indices.length > 1) {
      const seedStr = `${activeAttemptSeed}::${key || ''}::${task?.id || ''}`;
      const rng = mulberry32(fnv1aHash(seedStr));
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
    }

    const items = indices.map((origIdx, displayIdx) => ({
      text: rawOpts[origIdx],
      origIdx,
      displayIdx,
      letter: String.fromCharCode(65 + displayIdx),
    }));

    const correctDisplayIndices = items
      .filter(it => origCorrect.includes(it.origIdx))
      .map(it => it.displayIdx);

    return {
      items,
      correctDisplayIndices,
      correctOrigIndices: origCorrect,
      displayToOrig: (dIdx) => (items[dIdx] ? items[dIdx].origIdx : null),
      origToDisplay: (oIdx) => {
        const found = items.find(it => it.origIdx === oIdx);
        return found ? found.displayIdx : null;
      },
    };
  }

  /* -----------------------------------------------------------------------
     SMART FREE-TEXT EVALUATION
     ----------------------------------------------------------------------- */
  function normalizeForCompare(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2')     // German thousands separator 1.000 -> 1000
      .replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2')     // second pass for millions
      .replace(/(\d),(\d)/g, '$1.$2')              // German decimal comma 1,25 -> 1.25
      .replace(/[„“"‚‘'´`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function compactStr(str) {
    return normalizeForCompare(str).replace(/[^a-z0-9.=<>+\-*/^%]/g, '');
  }

  function extractNumbers(normStr) {
    const matches = normStr.match(/(?:0x[0-9a-f]+|-?\d+(?:\.\d+)?)/gi) || [];
    return Array.from(new Set(matches.map(m => {
      if (/^0x/i.test(m)) return m.toLowerCase();
      const num = parseFloat(m);
      return isNaN(num) ? m : String(num);
    })));
  }

  function extractKeywordsFromSample(sampleAnswer) {
    const norm = normalizeForCompare(sampleAnswer);
    const words = norm.match(/[a-z0-9_]+/g) || [];
    const kw = [];
    const seen = new Set();
    words.forEach(w => {
      if (w.length < 3) return;
      if (/^\d+$/.test(w)) return;
      if (STOPWORDS.has(w)) return;
      if (!seen.has(w)) {
        seen.add(w);
        kw.push(w);
      }
    });
    return kw.slice(0, 12);
  }

  function isGibberishText(raw) {
    const trimmed = String(raw || '').trim();
    if (trimmed.length < 1) return true;
    const alnum = trimmed.replace(/[^a-zA-Z0-9äöüÄÖÜß]/g, '');
    if (alnum.length < 1) return true;
    // Pure single repeated character like "aaaa" or "????" (length >= 4)
    if (alnum.length >= 4 && /^(.)\1+$/i.test(alnum)) return true;
    // Common keyboard smash patterns if short and no spaces
    if (/^(asdf|qwer|yxcv|zxcv|jkl|test|bla+|idk|keine ahnung|weiss nicht|weiß nicht|\?+)$/i.test(trimmed)) return true;
    return false;
  }

  function matchSingleKeyword(userNorm, userCompact, userNums, kwEntry) {
    const alternatives = Array.isArray(kwEntry)
      ? kwEntry
      : String(kwEntry).split('|').map(s => s.trim()).filter(Boolean);

    for (const alt of alternatives) {
      const n = normalizeForCompare(alt);
      if (!n) continue;
      if (userNorm.includes(n)) return true;
      const c = compactStr(alt);
      if (c.length >= 2 && userCompact.includes(c)) return true;
      // Numeric tolerance match (e.g., 4218.75 vs 4219 or 1.25 vs 1.250)
      if (/^-?\d+(?:\.\d+)?$/.test(n)) {
        const target = parseFloat(n);
        if (userNums.some(un => {
          const v = parseFloat(un);
          if (isNaN(v)) return false;
          return Math.abs(v - target) <= Math.max(0.02, Math.abs(target) * 0.005);
        })) return true;
      }
      // Stem prefix match for German words >= 6 chars (e.g., "wirtschaftlich" vs "wirtschaftlichkeit")
      if (n.length >= 6 && /^[a-z]+$/.test(n)) {
        const stem = n.slice(0, Math.max(5, n.length - 3));
        if (userNorm.includes(stem)) return true;
      }
    }
    return false;
  }

  function evaluateFreeText(task, rawUserText) {
    const userText = String(rawUserText || '').trim();
    const sample = String(task?.sampleAnswer || '');

    if (!userText) {
      return {
        passed: false, points: 0, scoreRatio: 0, tier: 'empty',
        matchedKeywords: [], missingKeywords: [],
        reason: 'Keine Antwort eingegeben.'
      };
    }

    if (isGibberishText(userText)) {
      return {
        passed: false, points: 0, scoreRatio: 0, tier: 'gibberish',
        matchedKeywords: [], missingKeywords: [],
        reason: 'Eingabe wurde nicht als gültige fachliche Antwort erkannt.'
      };
    }

    const userNorm = normalizeForCompare(userText);
    const userCompact = compactStr(userText);
    const userNums = extractNumbers(userNorm);

    const sampleNorm = normalizeForCompare(sample);
    const sampleSegments = sample.split('|').map(s => s.trim()).filter(Boolean);
    const primaryCompact = compactStr(sampleSegments[0] || sample);
    const sampleNums = extractNumbers(sampleNorm);

    // 1) Direct exact or clean full match
    if (primaryCompact.length >= 2 && (userCompact === primaryCompact || (primaryCompact.length >= 4 && userCompact.includes(primaryCompact)))) {
      return {
        passed: true, points: 25, scoreRatio: 1, tier: 'exact',
        matchedKeywords: [sampleSegments[0] || sample], missingKeywords: [],
        reason: 'Exakte Übereinstimmung mit der Musterlösung!'
      };
    }

    // Check if user matched ALL segments separated by |
    if (sampleSegments.length > 1) {
      const segHits = sampleSegments.filter(seg => {
        const sc = compactStr(seg);
        return sc.length >= 2 && userCompact.includes(sc);
      });
      if (segHits.length === sampleSegments.length) {
        return {
          passed: true, points: 25, scoreRatio: 1, tier: 'exact',
          matchedKeywords: segHits, missingKeywords: [],
          reason: 'Alle Teilantworten korrekt getroffen!'
        };
      }
    }

    // 2) Keyword & numeric criteria scoring
    const explicitKws = Array.isArray(task?.acceptedKeywords) && task.acceptedKeywords.length > 0
      ? task.acceptedKeywords
      : null;

    let criteria = [];
    if (explicitKws) {
      criteria = explicitKws.map(k => ({ label: Array.isArray(k) ? k[0] : String(k).split('|')[0], matcher: k, weight: 2 }));
      // Also include critical numbers from sampleAnswer not already covered
      sampleNums.forEach(num => {
        if (!explicitKws.some(k => normalizeForCompare(Array.isArray(k) ? k.join(' ') : k).includes(num))) {
          criteria.push({ label: num, matcher: num, weight: 1.5 });
        }
      });
    } else {
      sampleNums.forEach(num => criteria.push({ label: num, matcher: num, weight: 2 }));
      extractKeywordsFromSample(sample).forEach(w => criteria.push({ label: w, matcher: w, weight: 1 }));
    }

    if (criteria.length === 0) {
      // Fallback: character overlap with sampleAnswer
      const ok = userCompact.length >= 2 && sampleNorm.includes(userNorm);
      return {
        passed: ok, points: ok ? 25 : 0, scoreRatio: ok ? 1 : 0, tier: ok ? 'exact' : 'none',
        matchedKeywords: ok ? [userText] : [], missingKeywords: [],
        reason: ok ? 'Antwort stimmt überein.' : 'Keine Übereinstimmung mit der Musterlösung.'
      };
    }

    let earnedW = 0;
    let totalW = 0;
    const matchedKeywords = [];
    const missingKeywords = [];

    criteria.forEach(c => {
      totalW += c.weight;
      if (matchSingleKeyword(userNorm, userCompact, userNums, c.matcher)) {
        earnedW += c.weight;
        matchedKeywords.push(c.label);
      } else {
        missingKeywords.push(c.label);
      }
    });

    const ratio = totalW > 0 ? earnedW / totalW : 0;

    // Special case: if answer is primarily a single number (e.g. "40 %", "1.000 Stück", "4 Jahre") and that number matched
    const numericOnlySuccess = sampleNums.length > 0 && sampleNums.every(n => matchSingleKeyword(userNorm, userCompact, userNums, n));
    if (numericOnlySuccess && (!explicitKws || ratio >= 0.45)) {
      return {
        passed: true, points: 25, scoreRatio: 1, tier: 'full',
        matchedKeywords, missingKeywords: [],
        reason: 'Alle gesuchten Zahlenwerte korrekt bestimmt!'
      };
    }

    // Special case: short single-word unrelated input with 0 matches -> 0 pts
    if (matchedKeywords.length === 0) {
      return {
        passed: false, points: 0, scoreRatio: 0, tier: 'none',
        matchedKeywords: [], missingKeywords: missingKeywords.slice(0, 6),
        reason: 'Keine Schlüsselbegriffe oder Werte der Musterlösung erkannt.'
      };
    }

    // Proportional partial credit (10–20/25) or full (25/25)
    let points = 0;
    let passed = false;
    let tier = 'partial';
    let reason = '';

    if (ratio >= 0.72 || (explicitKws && matchedKeywords.length >= Math.min(explicitKws.length, Math.ceil(explicitKws.length * 0.75)))) {
      points = 25;
      passed = true;
      tier = 'full';
      reason = 'Vollständiger Treffer — zentrale Begriffe/Werte richtig genannt!';
    } else if (ratio >= 0.50) {
      points = 20;
      passed = true;
      tier = 'good';
      reason = 'Gute Antwort (Teilpunkte 20/25) — prüfe noch fehlende Details in der Musterlösung.';
    } else if (ratio >= 0.30) {
      points = 15;
      passed = false;
      tier = 'partial';
      reason = 'Teilweise richtig (15/25) — einige wichtige Aspekte fehlen noch.';
    } else {
      points = 10;
      passed = false;
      tier = 'partial';
      reason = 'Ansatz erkannt (10/25) — ergänze die fehlenden Kernpunkte.';
    }

    return {
      passed,
      points,
      scoreRatio: ratio,
      tier,
      matchedKeywords,
      missingKeywords: missingKeywords.slice(0, 6),
      reason,
    };
  }

  /* -----------------------------------------------------------------------
     UNIFIED THEORY TASK EVALUATION (MC + FREE-TEXT)
     ----------------------------------------------------------------------- */
  function evaluateTheoryTask(task, key, ansObj, opts = {}) {
    if (typeof SubjectCheckers !== 'undefined' && typeof SubjectCheckers.evaluate === 'function') {
      const subjId = typeof activeSubject === 'function' ? (activeSubject()?.id || '') : '';
      return SubjectCheckers.evaluate(subjId, task, key, ansObj, opts);
    }

    const ans = ansObj || { selectedIdx: null, text: '' };
    const allowSelfOverride = Boolean(opts.allowSelfOverride);

    if (task.qType === 'mc') {
      const shuf = getShuffledOptions(task, key);
      const selectedOrig = ans.selectedIdx;
      const ok = selectedOrig !== null && selectedOrig !== undefined && shuf.correctOrigIndices.includes(selectedOrig);

      const correctItems = shuf.items.filter(it => shuf.correctOrigIndices.includes(it.origIdx));
      const correctDisplayStr = correctItems.length
        ? correctItems.map(it => `${it.letter}) ${it.text}`).join(' / ')
        : (task.sampleAnswer || '');

      const chosenItem = shuf.items.find(it => it.origIdx === selectedOrig);
      const chosenStr = chosenItem ? `${chosenItem.letter}) ${chosenItem.text}` : 'Keine Auswahl';

      const feedback = ok
        ? `<div class="text-ide-green font-bold">✓ Richtig! (25/25 Punkte)</div>
           <div class="text-[11px] text-ide-muted mt-1">Deine Wahl: <span class="text-ide-green font-semibold">${escapeHtml(chosenStr)}</span></div>
           <div class="text-ide-text mt-1.5">${escapeHtml(task.explanation || '')}</div>`
        : `<div class="text-ide-red font-bold">✗ ${selectedOrig === null || selectedOrig === undefined ? 'Nicht beantwortet' : 'Noch nicht richtig'} (0/25 Punkte)</div>
           <div class="text-[11px] text-ide-muted mt-1">Deine Wahl: <span class="text-ide-red">${escapeHtml(chosenStr)}</span></div>
           <div class="text-[11px] text-ide-muted mt-0.5">Korrekt: <span class="text-ide-green font-semibold">${escapeHtml(correctDisplayStr)}</span></div>
           <div class="text-ide-text mt-1.5">${escapeHtml(task.explanation || '')}</div>`;

      return {
        passed: ok,
        points: ok ? 25 : 0,
        status: ok ? 'passed' : 'wrong',
        feedback,
      };
    }

    // Free-text task
    const ev = evaluateFreeText(task, ans.text || '');
    const headerCls = ev.points === 25 ? 'text-ide-green' : (ev.points >= 15 ? 'text-ide-blue' : (ev.points > 0 ? 'text-ide-yellow' : 'text-ide-red'));
    const icon = ev.points === 25 ? '✓' : (ev.points > 0 ? '◐' : '✗');

    const chipsHtml = (ev.matchedKeywords.length || ev.missingKeywords.length)
      ? `<div class="flex flex-wrap gap-1.5 mt-2">
           ${ev.matchedKeywords.map(k => `<span class="px-2 py-0.5 rounded-md bg-ide-green/15 border border-ide-green/35 text-[10px] font-mono text-ide-green">✓ ${escapeHtml(k)}</span>`).join('')}
           ${ev.missingKeywords.map(k => `<span class="px-2 py-0.5 rounded-md bg-ide-yellow/10 border border-ide-yellow/35 text-[10px] font-mono text-ide-yellow">○ ${escapeHtml(k)}</span>`).join('')}
         </div>`
      : '';

    const selfOverrideHtml = allowSelfOverride
      ? `<div class="mt-3 pt-2.5 border-t border-ide-border/70 flex flex-wrap items-center justify-between gap-2">
           <span class="text-[11px] text-ide-muted">Selbstbewertung (falls anders formuliert):</span>
           <div class="flex gap-1.5">
             <button onclick="selfGradeSingleTask(true)" class="px-2.5 py-1 rounded-lg bg-ide-green/15 hover:bg-ide-green/25 border border-ide-green/40 text-ide-green text-[11px] font-bold transition">✅ Richtig</button>
             <button onclick="selfGradeSingleTask(false)" class="px-2.5 py-1 rounded-lg bg-ide-red/15 hover:bg-ide-red/25 border border-ide-red/40 text-ide-red text-[11px] font-bold transition">🔁 Nochmal üben</button>
           </div>
         </div>`
      : '';

    const feedback = `
      <div class="${headerCls} font-bold">${icon} ${escapeHtml(ev.reason)} (${ev.points}/25 Pkt)</div>
      ${chipsHtml}
      <div class="mt-2 p-3 rounded-lg bg-ide-surface border border-ide-border">
        <div class="text-[10px] uppercase tracking-wider text-ide-muted mb-1">Musterlösung</div>
        <div class="font-mono text-ide-green whitespace-pre-wrap">${escapeHtml(task.sampleAnswer || '—')}</div>
      </div>
      ${task.explanation ? `<div class="text-ide-text mt-1.5">${escapeHtml(task.explanation)}</div>` : ''}
      ${selfOverrideHtml}
    `;

    return {
      passed: ev.passed,
      points: ev.points,
      status: ev.points === 25 ? 'passed' : (ev.points > 0 ? 'partial' : 'wrong'),
      feedback,
    };
  }

  /* -----------------------------------------------------------------------
     GERMAN GRADE SCALE & ATTEMPT HISTORY (WITH LEGACY MIGRATION)
     ----------------------------------------------------------------------- */
  function scoreToGermanGrade(score) {
    const s = Number(score) || 0;
    if (s >= 95) return { grade: '1,0', label: 'Sehr gut', passed: true };
    if (s >= 90) return { grade: '1,3', label: 'Sehr gut', passed: true };
    if (s >= 85) return { grade: '1,7', label: 'Gut', passed: true };
    if (s >= 80) return { grade: '2,0', label: 'Gut', passed: true };
    if (s >= 75) return { grade: '2,3', label: 'Gut', passed: true };
    if (s >= 70) return { grade: '2,7', label: 'Befriedigend', passed: true };
    if (s >= 65) return { grade: '3,0', label: 'Befriedigend', passed: true };
    if (s >= 60) return { grade: '3,3', label: 'Befriedigend', passed: true };
    if (s >= 55) return { grade: '3,7', label: 'Ausreichend', passed: true };
    if (s >= 50) return { grade: '4,0', label: 'Ausreichend', passed: true };
    return { grade: '5,0', label: 'Nicht bestanden', passed: false };
  }

  function loadHistory() {
    try {
      attemptHistory = JSON.parse(localStorage.getItem(HISTORY_KEY) || '{}');
    } catch (e) {
      attemptHistory = {};
    }

    // Seamless migration from study_code_trainer_v5 if entries not yet present
    let migrated = false;
    try {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_V5_KEY) || '{}');
      const mergeMap = (obj) => {
        if (!obj || typeof obj !== 'object') return;
        Object.entries(obj).forEach(([id, rec]) => {
          if (!rec || typeof rec.bestScore !== 'number') return;
          if (!attemptHistory[id]) {
            const g = scoreToGermanGrade(rec.bestScore);
            attemptHistory[id] = {
              attempts: 1,
              bestScore: rec.bestScore,
              lastScore: typeof rec.lastScore === 'number' ? rec.lastScore : rec.bestScore,
              history: [{
                score: rec.bestScore,
                grade: g.grade,
                passed: g.passed,
                date: rec.date || new Date().toISOString(),
                migrated: true,
              }],
            };
            migrated = true;
          }
        });
      };
      mergeMap(legacy.examScores);
      mergeMap(legacy.klausurScores);
      // Touch-verify flashcard v8 progress key exists intact (non-destructive)
      void localStorage.getItem(LEGACY_FC_KEY);
    } catch (e) {}

    if (migrated) saveHistory();
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(attemptHistory));
    } catch (e) {}
  }

  function recordAttempt(entry) {
    const id = entry.itemId;
    const prev = attemptHistory[id];
    const prevBest = prev && typeof prev.bestScore === 'number' ? prev.bestScore : null;
    const prevAttempts = prev && typeof prev.attempts === 'number' ? prev.attempts : 0;
    const attemptNumber = prevAttempts + 1;
    const bestScore = prevBest !== null ? Math.max(prevBest, entry.score) : entry.score;
    const delta = prevBest !== null ? entry.score - prevBest : 0;
    const isNewBest = prevBest !== null && entry.score > prevBest;
    const gradeInfo = scoreToGermanGrade(entry.score);

    const hist = prev && Array.isArray(prev.history) ? [...prev.history] : [];
    hist.unshift({
      attempt: attemptNumber,
      score: entry.score,
      grade: gradeInfo.grade,
      passed: gradeInfo.passed,
      usedSec: entry.usedSec,
      totalSec: entry.totalSec,
      date: new Date().toISOString(),
      weakTopics: entry.weakTopics || [],
    });

    attemptHistory[id] = {
      attempts: attemptNumber,
      bestScore,
      lastScore: entry.score,
      bestGrade: scoreToGermanGrade(bestScore).grade,
      history: hist.slice(0, 20),
    };
    saveHistory();

    return {
      attemptNumber,
      prevBest,
      bestScore,
      delta,
      isNewBest,
      gradeInfo,
    };
  }

  function getStats(itemId) {
    return attemptHistory[itemId] || null;
  }

  function resetHistory() {
    attemptHistory = {};
    lastReport = null;
    saveHistory();
  }

  /* -----------------------------------------------------------------------
     TOPIC BREAKDOWN & RICH EVALUATION REPORT MODAL (#jack-modal)
     ----------------------------------------------------------------------- */
  function computeTopicBreakdown(results) {
    const map = new Map();
    results.forEach(r => {
      const task = r.task || {};
      let tags = (Array.isArray(task.tags) ? task.tags : []).filter(t => t && !META_TAGS.has(t));
      if (!tags.length) {
        const fb = task.category || task.section || 'Allgemein';
        tags = [fb];
      }
      tags.forEach(t => {
        const cur = map.get(t) || { topic: t, earned: 0, max: 0, count: 0 };
        cur.earned += r.points;
        cur.max += 25;
        cur.count += 1;
        map.set(t, cur);
      });
    });

    return Array.from(map.values())
      .map(x => ({ ...x, pct: x.max > 0 ? Math.round((x.earned / x.max) * 100) : 0 }))
      .sort((a, b) => a.pct - b.pct || a.topic.localeCompare(b.topic));
  }

  function fmtMinSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function buildSolutionBlock(task) {
    if (task.kind === 'theory') {
      return `
        <div class="space-y-1.5 text-xs">
          <div><span class="text-[10px] uppercase tracking-wider text-ide-muted block mb-0.5">Musterlösung</span>
          <div class="p-2.5 rounded-lg bg-ide-surface border border-ide-border font-mono text-ide-green whitespace-pre-wrap">${escapeHtml(task.sampleAnswer || '—')}</div></div>
          ${task.explanation ? `<div class="text-ide-text/90 leading-relaxed"><strong class="text-ide-blue">Erklärung:</strong> ${escapeHtml(task.explanation)}</div>` : ''}
        </div>`;
    }
    const formatted = typeof JavaFormatter !== 'undefined' ? JavaFormatter.format(task.solution || '') : (task.solution || '');
    const highlighted = typeof highlightJava === 'function' ? highlightJava(formatted) : escapeHtml(formatted);
    return `<pre class="p-3 rounded-lg bg-ide-surface border border-ide-border font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre text-ide-text">${highlighted}</pre>`;
  }

  function renderReportModal(report) {
    lastReport = report;
    const {
      item, subjectId, totalScore, usedSec, totalSec, isAutoTimeout,
      results, attemptMeta, topics
    } = report;

    const gradeInfo = attemptMeta.gradeInfo || scoreToGermanGrade(totalScore);
    const passed = gradeInfo.passed;

    const scoreNumEl = document.getElementById('jack-score-num');
    const scoreCircleEl = document.getElementById('jack-score-circle');
    const statusBadgeEl = document.getElementById('jack-status-badge');
    const summaryTextEl = document.getElementById('jack-summary-text');
    const timeUsedEl = document.getElementById('jack-time-used');
    const bodyEl = document.getElementById('jack-results-body');

    if (scoreNumEl) scoreNumEl.textContent = String(totalScore);
    if (scoreCircleEl) {
      scoreCircleEl.className = `w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center shrink-0 ${
        passed ? 'border-ide-green bg-ide-green/15 text-ide-green' : 'border-ide-red bg-ide-red/15 text-ide-red'
      }`;
    }

    if (statusBadgeEl) {
      statusBadgeEl.className = `inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-bold mb-1 ${
        passed ? 'bg-ide-green/20 text-ide-green' : 'bg-ide-red/20 text-ide-red'
      }`;
      statusBadgeEl.innerHTML = `${passed ? '✅ Bestanden' : '❌ Nicht bestanden (< 50 Pkt)'} · <span class="font-mono">Note ${gradeInfo.grade} (${gradeInfo.label})</span>`;
    }

    if (summaryTextEl) {
      summaryTextEl.textContent = `${item.title}${isAutoTimeout ? ' (Zeit abgelaufen)' : ''}`;
    }

    const deltaStr = attemptMeta.prevBest === null
      ? 'Erster Versuch'
      : (attemptMeta.isNewBest
        ? `+${attemptMeta.delta} Pkt neuer Rekord!`
        : (attemptMeta.delta === 0 ? 'Bestwert eingestellt' : `${attemptMeta.delta} Pkt vs. Best`));

    if (timeUsedEl) {
      timeUsedEl.textContent = `⏱ ${fmtMinSec(usedSec)} / ${fmtMinSec(totalSec)} Min · Versuch #${attemptMeta.attemptNumber} · Best: ${attemptMeta.bestScore}/100 (${deltaStr})`;
    }

    const weakTopics = topics.filter(t => t.pct < 80).map(t => t.topic);
    const practiceTargetTopics = weakTopics.length ? weakTopics : topics.map(t => t.topic);

    const topicsHtml = topics.length ? `
      <div class="rounded-2xl bg-ide-bg border border-ide-border p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 class="text-xs sm:text-sm font-bold text-white">📊 Themen-Auswertung (Stärken &amp; Schwächen)</h4>
            <p class="text-[11px] text-ide-muted">${weakTopics.length ? `${weakTopics.length} Thema/Themen unter 80 % erkannt` : 'Stark! Alle geprüften Themen ≥ 80 %'}</p>
          </div>
          <button onclick="AssessmentEngine.practiceWeakTopics()"
            class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#ff5e9c] to-[#ff9e64] hover:opacity-95 text-[#0b0816] text-xs font-extrabold transition shadow shadow-pink-500/20">
            🗂️ Schwache Themen als Karteikarten üben
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${topics.map(t => {
            const barCls = t.pct >= 80 ? 'bg-ide-green' : (t.pct >= 50 ? 'bg-ide-yellow' : 'bg-ide-red');
            const txtCls = t.pct >= 80 ? 'text-ide-green' : (t.pct >= 50 ? 'text-ide-yellow' : 'text-ide-red');
            return `
              <div class="p-2.5 rounded-xl bg-ide-surface border border-ide-border space-y-1.5">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="font-semibold text-white truncate">#${escapeHtml(t.topic)}</span>
                  <span class="font-mono font-bold ${txtCls} shrink-0">${t.pct}% (${t.earned}/${t.max})</span>
                </div>
                <div class="h-1.5 rounded-full bg-ide-bg overflow-hidden">
                  <div class="h-full ${barCls} transition-all" style="width:${t.pct}%"></div>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>` : '';

    const tasksHtml = results.map(r => {
      const stBadge = r.points === 25
        ? '<span class="px-2 py-0.5 rounded bg-ide-green/15 text-ide-green border border-ide-green/30 text-[10px] font-bold">✓ Korrekt</span>'
        : (r.points > 0
          ? '<span class="px-2 py-0.5 rounded bg-ide-yellow/15 text-ide-yellow border border-ide-yellow/30 text-[10px] font-bold">◐ Teilweise</span>'
          : '<span class="px-2 py-0.5 rounded bg-ide-red/15 text-ide-red border border-ide-red/30 text-[10px] font-bold">✗ Falsch</span>');

      const jumpLabel = r.task.kind === 'theory' ? 'Aufgabe ansehen →' : 'Im Editor ansehen →';

      return `
        <div class="rounded-2xl bg-ide-bg border border-ide-border overflow-hidden">
          <div class="px-4 py-3 bg-ide-elevated/70 border-b border-ide-border flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              ${stBadge}
              <span class="font-bold text-xs sm:text-sm text-white truncate">Aufgabe ${r.idx + 1}: ${escapeHtml(r.task.title)}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="font-mono text-xs font-bold ${r.points >= 20 ? 'text-ide-green' : (r.points > 0 ? 'text-ide-yellow' : 'text-ide-red')}">${r.points} / 25 Pkt</span>
              <button onclick="AssessmentEngine.jumpToTask(${r.idx})"
                class="px-2.5 py-1 rounded-lg bg-ide-blue/15 hover:bg-ide-blue/25 border border-ide-blue/40 text-ide-blue text-[11px] font-bold transition">
                ${jumpLabel}
              </button>
            </div>
          </div>
          <div class="p-3.5 text-xs space-y-3">
            <div class="${r.task.kind === 'theory' ? '' : 'font-mono'}">${r.html}</div>
            <details class="rounded-xl bg-ide-surface/60 border border-ide-border/80">
              <summary class="cursor-pointer select-none px-3 py-2 text-[11px] font-bold text-ide-purple hover:text-white transition">
                ✨ Musterlösung &amp; Erklärung ein-/ausklappen
              </summary>
              <div class="px-3 pb-3 pt-1 border-t border-ide-border/60">
                ${buildSolutionBlock(r.task)}
              </div>
            </details>
          </div>
        </div>`;
    }).join('');

    if (bodyEl) {
      bodyEl.innerHTML = topicsHtml + `<div class="space-y-3">${tasksHtml}</div>`;
    }

    lastReport.practiceTargetTopics = practiceTargetTopics;
    lastReport.subjectId = subjectId;

    const modal = document.getElementById('jack-modal');
    if (modal) modal.classList.remove('hidden');
  }

  function reopenLastReport() {
    if (!lastReport) {
      if (typeof showToast === 'function') showToast('Noch keine Auswertung vorhanden.', 'info');
      return;
    }
    const modal = document.getElementById('jack-modal');
    if (modal) modal.classList.remove('hidden');
  }

  function jumpToTask(idx) {
    if (typeof closeJackModal === 'function') closeJackModal();
    if (typeof selectTimedTask === 'function') selectTimedTask(idx);
  }

  function practiceWeakTopics() {
    if (!lastReport) return;
    if (typeof closeJackModal === 'function') closeJackModal();
    if (typeof stopTimer === 'function') stopTimer();
    if (typeof JavaDebugger !== 'undefined') JavaDebugger.stop();
    if (typeof FlashcardsHub !== 'undefined' && typeof FlashcardsHub.practiceTopics === 'function') {
      FlashcardsHub.practiceTopics(lastReport.subjectId, lastReport.practiceTargetTopics || []);
    } else if (typeof switchMainView === 'function') {
      switchMainView('flashcards');
    }
  }

  function clearLastReport() {
    lastReport = null;
  }

  function init() {
    loadHistory();
  }

  function reloadFromProfile(profile) {
    if (!profile || !profile.data) {
      loadHistory();
      return;
    }
    const next = {};
    const mergeScores = (obj) => {
      if (!obj || typeof obj !== 'object') return;
      Object.entries(obj).forEach(([id, rec]) => {
        if (!rec || typeof rec.bestScore !== 'number') return;
        const g = scoreToGermanGrade(rec.bestScore);
        next[id] = {
          attempts: rec.attempts || 1,
          bestScore: rec.bestScore,
          lastScore: typeof rec.lastScore === 'number' ? rec.lastScore : rec.bestScore,
          bestGrade: g.grade,
          history: Array.isArray(rec.history) ? rec.history : [{
            score: rec.bestScore,
            grade: g.grade,
            passed: g.passed,
            date: rec.date || new Date().toISOString(),
          }],
        };
      });
    };
    mergeScores(profile.data.examScores);
    mergeScores(profile.data.klausurScores);
    attemptHistory = next;
    lastReport = null;
  }

  return {
    init,
    reloadFromProfile,
    newAttemptSeed,
    getShuffledOptions,
    evaluateFreeText,
    evaluateTheoryTask,
    scoreToGermanGrade,
    recordAttempt,
    getStats,
    resetHistory,
    computeTopicBreakdown,
    renderReportModal,
    reopenLastReport,
    clearLastReport,
    jumpToTask,
    practiceWeakTopics,
  };
})();
if (typeof window !== 'undefined') window.AssessmentEngine = AssessmentEngine;
