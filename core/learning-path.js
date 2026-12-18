/* =========================================================================
   CORE/LEARNING-PATH.JS — 3-SCHRITT KAPITEL-LERNPFAD
   Berechnet pro (subjectId, lecture) den 3-Schritt-Fortschritt:
     1. Vorlesung     (profile.data.stats.lecturesOpened)
     2. Karteikarten  (mind. 1 passende Karte in fcProgress geuebt)
     3. Aufgaben      (mind. 1 passende Aufgabe in solvedIds geloest)
   Exports:
     - LearningPath.getChapterProgress(subjectId, lecture)
     - LearningPath.renderPillsHtml(subjectId, lecture)
     - LearningPath.renderNextStepWidget(subjectId)
   ========================================================================= */

(function (global) {
  'use strict';

  const STOPWORDS = new Set([
    'und', 'oder', 'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einer', 'einem', 'einen',
    'fuer', 'für', 'von', 'vom', 'mit', 'aus', 'bei', 'zum', 'zur', 'ueber', 'über', 'auf', 'im', 'in',
    'am', 'an', 'als', 'bis', 'nach', 'vor', 'wie', 'was', 'ist', 'sind', 'teil', 'kap', 'kapitel',
    'skript', 'vorlesung', 'einfuehrung', 'einführung', 'grundlagen', 'ueberblick', 'überblick',
    'allgemein', 'praxis', 'theorie', 'wiederholung', 'zusammenfassung', 'soop', 'gdi', 'mathe',
    'bwl', 'egov', 'mci', 'java',
  ]);

  function escHtml(str) {
    if (typeof global.escapeHtml === 'function') return global.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escJsAttr(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, '&quot;')
      .replace(/\n/g, ' ');
  }

  function cleanLectureTitle(title) {
    return String(title || '').replace(/^VL\s*\d+\s*[:–—-]\s*/i, '').trim();
  }

  function tokenize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9äöüß]+/gi, ' ')
      .split(/\s+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 3 && !STOPWORDS.has(t));
  }

  function extractLectureKeywords(lecture) {
    if (!lecture) return [];
    const seen = new Set();
    const out = [];
    const addTokens = (str) => {
      for (const t of tokenize(str)) {
        if (!seen.has(t)) {
          seen.add(t);
          out.push(t);
        }
      }
    };
    addTokens(cleanLectureTitle(lecture.title));
    addTokens(lecture.subtitle || '');
    if (Array.isArray(lecture.sections)) {
      lecture.sections.slice(0, 4).forEach((s) => addTokens(s && s.heading ? s.heading : ''));
    }
    if (!out.length) {
      // Fallback: keep raw words from title if all were stopwords
      const raw = cleanLectureTitle(lecture.title)
        .toLowerCase()
        .replace(/[^a-z0-9äöüß]+/gi, ' ')
        .split(/\s+/)
        .filter((t) => t.length >= 3);
      raw.forEach((t) => { if (!seen.has(t)) { seen.add(t); out.push(t); } });
    }
    return out;
  }

  function getPrimaryKeyword(lecture) {
    const clean = cleanLectureTitle(lecture && lecture.title);
    const titleTokens = tokenize(clean);
    if (titleTokens.length > 0) {
      // Preserve original casing from title if possible
      const first = titleTokens[0];
      const match = clean.match(new RegExp(first.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
      return match ? match[0] : first;
    }
    return clean.split(/[&,–—-]/)[0].trim() || clean;
  }

  function getProfileSnapshot() {
    let lecturesOpened = [];
    let fcProgress = {};
    let solvedIds = {};

    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.getActiveProfile === 'function') {
      const prof = global.ProfileEngine.getActiveProfile();
      if (prof && prof.data) {
        const d = prof.data;
        lecturesOpened = (d.stats && Array.isArray(d.stats.lecturesOpened)) ? d.stats.lecturesOpened : [];
        fcProgress = (d.fcProgress && typeof d.fcProgress === 'object') ? d.fcProgress : {};
        solvedIds = (d.solvedIds && typeof d.solvedIds === 'object') ? d.solvedIds : {};
        return { lecturesOpened, fcProgress, solvedIds };
      }
    }

    try {
      const rawFc = JSON.parse(localStorage.getItem('study_hub_fc_progress_v8') || '{}');
      if (rawFc && typeof rawFc === 'object') fcProgress = rawFc;
    } catch (_) {}
    try {
      const rawTr = JSON.parse(localStorage.getItem('study_code_trainer_v5') || '{}');
      if (rawTr && rawTr.solvedIds && typeof rawTr.solvedIds === 'object') solvedIds = rawTr.solvedIds;
    } catch (_) {}

    return { lecturesOpened, fcProgress, solvedIds };
  }

  function isCardReviewed(entry) {
    if (!entry) return false;
    if (typeof entry === 'string') return entry === 'known' || entry === 'again';
    if (typeof entry === 'object') {
      return Boolean(
        (typeof entry.reps === 'number' && entry.reps > 0) ||
        entry.lastReviewAt ||
        entry.nextReviewAt ||
        entry.known ||
        entry.status ||
        (typeof entry.interval === 'number' && entry.interval > 0)
      );
    }
    return Boolean(entry);
  }

  function getSubjectFlashcards(subjectId) {
    if (typeof global.SubjectRegistry !== 'undefined' && typeof global.SubjectRegistry.getById === 'function') {
      const subj = global.SubjectRegistry.getById(subjectId);
      if (subj && typeof subj.getFlashcards === 'function') {
        const cards = subj.getFlashcards() || [];
        if (cards.length) return cards;
      }
    }
    if (typeof global.FlashcardsHub !== 'undefined' && typeof global.FlashcardsHub.getAllCards === 'function') {
      return (global.FlashcardsHub.getAllCards() || []).filter((c) => c && c.subjectId === subjectId);
    }
    return [];
  }

  function getSubjectExercises(subjectId) {
    if (typeof global.SubjectRegistry !== 'undefined' && typeof global.SubjectRegistry.getById === 'function') {
      const subj = global.SubjectRegistry.getById(subjectId);
      if (subj && typeof subj.getExercises === 'function') {
        return subj.getExercises() || [];
      }
    }
    return [];
  }

  function matchesKeywords(haystack, keywords) {
    if (!haystack || !keywords.length) return false;
    const lower = String(haystack).toLowerCase();
    for (const kw of keywords) {
      if (lower.includes(kw)) return true;
    }
    return false;
  }

  function getChapterProgress(subjectId, lecture) {
    if (!subjectId || !lecture) {
      return {
        lectureDone: false,
        cardsDone: false,
        exercisesDone: false,
        doneCount: 0,
        totalSteps: 3,
        keyword: '',
        fcKeyword: '',
        exKeyword: '',
        nextStep: 'lecture',
      };
    }

    const snap = getProfileSnapshot();
    const keywords = extractLectureKeywords(lecture);
    const primaryKw = getPrimaryKeyword(lecture);

    // Step 1: Vorlesung opened
    const lecId = String(lecture.id || '');
    const lectureDone = snap.lecturesOpened.includes(lecId) || snap.lecturesOpened.includes('lec_' + lecId);

    // Step 2: Karteikarten reviewed
    const allCards = getSubjectFlashcards(subjectId);
    let matchedCards = allCards.filter((c) => matchesKeywords(c.topic || '', keywords));
    if (!matchedCards.length) {
      matchedCards = allCards.filter((c) => matchesKeywords(`${c.topic || ''} ${c.front || ''}`, keywords));
    }
    const cardsDone = matchedCards.some((c) => isCardReviewed(snap.fcProgress[c.id]));
    const fcKeyword = matchedCards.length && matchedCards[0].topic ? matchedCards[0].topic : primaryKw;

    // Step 3: Aufgaben solved
    const allEx = getSubjectExercises(subjectId);
    const matchedEx = allEx.filter((ex) => {
      const tags = Array.isArray(ex.tags) ? ex.tags.join(' ') : '';
      return matchesKeywords(`${ex.title || ''} ${ex.category || ''} ${ex.section || ''} ${tags} ${ex.description || ''}`, keywords);
    });
    const exercisesDone = matchedEx.some((ex) => Boolean(snap.solvedIds[ex.id]));
    const exKeyword = primaryKw;

    const doneCount = (lectureDone ? 1 : 0) + (cardsDone ? 1 : 0) + (exercisesDone ? 1 : 0);
    const nextStep = !lectureDone ? 'lecture' : (!cardsDone ? 'flashcards' : (!exercisesDone ? 'exercises' : 'done'));

    return {
      lectureDone,
      cardsDone,
      exercisesDone,
      doneCount,
      totalSteps: 3,
      keyword: primaryKw,
      fcKeyword,
      exKeyword,
      nextStep,
    };
  }

  function _openLecture(subjectId, lectureId) {
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.recordEvent === 'function' && lectureId) {
      global.ProfileEngine.recordEvent('lecture_open', { lectureId });
    }
    if (typeof global.enterSubject === 'function') {
      global.enterSubject(subjectId, 'lectures');
    } else if (typeof global.switchMainView === 'function') {
      global.switchMainView('lectures');
    }
    if (lectureId && typeof global.selectLecture === 'function') {
      global.selectLecture(lectureId);
    }
  }

  function _openFlashcards(subjectId, keyword) {
    if (typeof global.FlashcardsHub !== 'undefined' && typeof global.FlashcardsHub.openForTopic === 'function') {
      global.FlashcardsHub.openForTopic(subjectId, keyword || '');
      return;
    }
    if (typeof global.switchMainView === 'function') {
      global.switchMainView('flashcards');
    }
  }

  function _openExercises(subjectId, keyword) {
    if (typeof global.openExercisesForTopic === 'function') {
      global.openExercisesForTopic(subjectId, keyword || '');
      return;
    }
    if (typeof global.enterSubject === 'function') {
      global.enterSubject(subjectId, 'exercises');
    } else if (typeof global.switchMainView === 'function') {
      global.switchMainView('exercises');
    }
  }

  function getSubject(subjectId) {
    if (typeof global.SubjectRegistry !== 'undefined' && typeof global.SubjectRegistry.getById === 'function') {
      return global.SubjectRegistry.getById(subjectId) || null;
    }
    return null;
  }

  function _openView(subjectId, viewName) {
    if (typeof global.enterSubject === 'function') {
      global.enterSubject(subjectId, viewName);
    } else if (typeof global.switchMainView === 'function') {
      global.switchMainView(viewName);
    }
  }

  function renderPillsHtml(subjectId, lecture) {
    if (!subjectId || !lecture) return '';
    const prog = getChapterProgress(subjectId, lecture);
    const subj = getSubject(subjectId);
    const hideExercises = Boolean(subj && subj.hideExercises);
    const sid = escJsAttr(subjectId);
    const lid = escJsAttr(lecture.id || '');
    const fcKw = escJsAttr(prog.fcKeyword);
    const exKw = escJsAttr(prog.exKeyword);

    const pillCls = (done) => done
      ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-ide-green/15 text-ide-green border border-ide-green/30 hover:bg-ide-green/20 transition cursor-pointer'
      : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-ide-bg text-ide-muted border border-ide-border hover:border-ide-blue/50 hover:text-white transition cursor-pointer';

    const steps = [
      {
        label: 'Vorlesung',
        done: prog.lectureDone,
        onclick: `LearningPath._openLecture('${sid}', '${lid}')`,
        title: prog.lectureDone ? 'Vorlesung bereits geöffnet' : 'Vorlesung öffnen',
      },
      {
        label: 'Karteikarten',
        done: prog.cardsDone,
        onclick: `LearningPath._openFlashcards('${sid}', '${fcKw}')`,
        title: prog.cardsDone ? 'Passende Karteikarten geübt' : `Karteikarten zu „${prog.fcKeyword}“ üben`,
      },
      hideExercises
        ? {
            label: 'Design Studio',
            done: prog.exercisesDone,
            onclick: `LearningPath._openView('${sid}', 'studio')`,
            title: 'Design Studio öffnen',
          }
        : {
            label: 'Aufgaben',
            done: prog.exercisesDone,
            onclick: `LearningPath._openExercises('${sid}', '${exKw}')`,
            title: prog.exercisesDone ? 'Passende Aufgabe gelöst' : `Aufgaben zu „${prog.exKeyword}“ öffnen`,
          },
    ];

    return `
      <div class="flex flex-wrap items-center gap-1.5" aria-label="Kapitel-Lernpfad (${prog.doneCount} von 3 Schritten erledigt)">
        ${steps.map((s, idx) => `
          <button type="button" onclick="${s.onclick}" title="${escHtml(s.title)}" class="${pillCls(s.done)}">
            <span class="font-mono text-[10px]">${s.done ? '✓' : '○'}</span>
            <span>${s.label}</span>
          </button>${idx < steps.length - 1 ? '<span class="text-[10px] text-ide-muted/50 select-none">→</span>' : ''}
        `).join('')}
      </div>`;
  }

  function resolveSubjectForWidget(subjectId) {
    const bySubj = global.LECTURES_BY_SUBJECT || {};
    if (subjectId && Array.isArray(bySubj[subjectId]) && bySubj[subjectId].length) {
      return subjectId;
    }
    if (typeof global.SubjectRegistry !== 'undefined') {
      const act = global.SubjectRegistry.getActive && global.SubjectRegistry.getActive();
      if (act && Array.isArray(bySubj[act.id]) && bySubj[act.id].length) return act.id;
      const all = (global.SubjectRegistry.getAll && global.SubjectRegistry.getAll()) || [];
      for (const s of all) {
        if (s && Array.isArray(bySubj[s.id]) && bySubj[s.id].length) return s.id;
      }
    }
    const keys = Object.keys(bySubj);
    return keys.find((k) => Array.isArray(bySubj[k]) && bySubj[k].length) || '';
  }

  function renderNextStepWidget(subjectId) {
    const sid = resolveSubjectForWidget(subjectId);
    if (!sid) return '';
    const lectures = (global.LECTURES_BY_SUBJECT && global.LECTURES_BY_SUBJECT[sid]) || [];
    if (!lectures.length) return '';

    const subjName = (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.getShortName)
      ? global.SubjectRegistry.getShortName(sid)
      : sid.toUpperCase();

    let completedChapters = 0;
    let targetLecture = null;
    let targetProg = null;

    for (const vl of lectures) {
      const p = getChapterProgress(sid, vl);
      if (p.doneCount === 3) {
        completedChapters += 1;
      } else if (!targetLecture) {
        targetLecture = vl;
        targetProg = p;
      }
    }

    if (!targetLecture) {
      const last = lectures[lectures.length - 1];
      return `
        <div class="rounded-xl bg-ide-bg/60 border border-ide-green/30 p-3 flex flex-wrap items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ide-green font-semibold">Lernpfad · ${escHtml(subjName)}</div>
            <div class="text-xs font-semibold text-white mt-0.5">Alle ${lectures.length} Kapitel abgeschlossen ✓</div>
          </div>
          <button type="button" onclick="LearningPath._openLecture('${escJsAttr(sid)}', '${escJsAttr(last.id)}')"
            class="px-2.5 py-1.5 rounded-lg bg-ide-surface hover:bg-ide-elevated border border-ide-border text-[11px] font-medium text-ide-text transition">
            Wiederholen →
          </button>
        </div>`;
    }

    const subj = getSubject(sid);
    const hideExercises = Boolean(subj && subj.hideExercises);
    const escSid = escJsAttr(sid);
    const nextAction = targetProg.nextStep === 'lecture'
      ? { label: 'Vorlesung öffnen', onclick: `LearningPath._openLecture('${escSid}', '${escJsAttr(targetLecture.id)}')` }
      : targetProg.nextStep === 'flashcards'
        ? { label: 'Karteikarten üben', onclick: `LearningPath._openFlashcards('${escSid}', '${escJsAttr(targetProg.fcKeyword)}')` }
        : hideExercises
          ? { label: 'Design Studio', onclick: `LearningPath._openView('${escSid}', 'studio')` }
          : { label: 'Aufgaben lösen', onclick: `LearningPath._openExercises('${escSid}', '${escJsAttr(targetProg.exKeyword)}')` };

    const shortTitle = cleanLectureTitle(targetLecture.title);
    const vlPrefix = targetLecture.number != null ? `VL ${String(targetLecture.number).padStart(2, '0')} · ` : '';

    return `
      <div class="rounded-xl bg-ide-bg/60 border border-ide-border p-3 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-[10px] font-mono uppercase tracking-wider text-ide-muted">Nächster Schritt · ${escHtml(subjName)} (${completedChapters}/${lectures.length} Kapitel)</div>
            <div class="text-xs font-semibold text-white truncate mt-0.5">${escHtml(vlPrefix + shortTitle)}</div>
          </div>
          <button type="button" onclick="${nextAction.onclick}"
            class="px-2.5 py-1.5 rounded-lg bg-ide-blue/15 hover:bg-ide-blue/25 border border-ide-blue/30 text-[11px] font-semibold text-ide-blue transition shrink-0">
            ${nextAction.label} →
          </button>
        </div>
        ${renderPillsHtml(sid, targetLecture)}
      </div>`;
  }

  const LearningPath = {
    getChapterProgress,
    renderPillsHtml,
    renderNextStepWidget,
    _openLecture,
    _openFlashcards,
    _openExercises,
    _openView,
  };

  global.LearningPath = LearningPath;
})(typeof window !== 'undefined' ? window : globalThis);
