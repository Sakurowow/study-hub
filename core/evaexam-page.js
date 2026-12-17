/* =========================================================================
   EVAEXAM-PAGE.JS — Authentic Single-Page EvaExam Mirror (Zero-Dependency IIFE)
   Consolidates Original EvaExam-Sammlung (gdi-176..208), all 12 GDI_KLAUSUREN,
   all 16 GDI_EXAMS, and all filterable EvaExam questions onto #evaexam-root.
   ========================================================================= */
(function () {
  'use strict';

  const state = {
    rootId: 'evaexam-root',
    selectedExamId: 'original-ws26',
    paperMode: true, // true = Original-Papier-Modus (Hell), false = Hub-Theme
    categoryFilter: 'all',
    answers: {}, // { [qId]: value }
    evaluated: false,
    results: {}, // { [qId]: { passed, earned, max, feedback } }
    onlyWrongMode: false,
    wrongIds: new Set(),
    flaggedIds: new Set(),
    timedUebungMode: false,
    timerSeconds: 45 * 60,
    timerRunning: false,
    timerInterval: null,
    randomMixCache: null,
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatQuestionText(raw) {
    const text = String(raw == null ? '' : raw);
    if (!text) return '';
    // Split on fenced code blocks ```...```
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map(part => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const inner = part.slice(3, -3).replace(/^[a-zA-Z0-9_-]+\r?\n/, '');
        return `<pre class="mt-1.5 mb-1.5 p-2.5 rounded-lg font-mono text-xs leading-relaxed overflow-x-auto bg-slate-900 text-slate-100 border border-slate-700">${esc(inner.trim())}</pre>`;
      }
      // Escape HTML, then format inline `code`, binary/hex literals, and assembler lines
      let html = esc(part);
      html = html.replace(/`([^`]+)`/g, '<code class="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-900">$1</code>');
      // Highlight binary (0b... or 8+ bit groups) and hex (0x...) literals
      html = html.replace(/\b(0b[01_]{4,}|0x[0-9A-Fa-f_]{2,}|[01]{4}(?:\s[01]{4})+)\b/g,
        '<code class="font-mono text-xs px-1 py-0.5 rounded bg-slate-200/70 text-slate-900">$1</code>');
      // Format standalone assembler instruction lines
      html = html.replace(/^(\s*(?:MOV|ADD|SUB|MUL|DIV|CMP|JMP|JE|JNE|JG|JL|CALL|RET|PUSH|POP|LOAD|STORE|LDA|STA|HLT|NOP|AND|OR|XOR|NOT|SHL|SHR)\b[^\n]*)$/gm,
        '<code class="block font-mono text-xs px-2 py-0.5 my-0.5 rounded bg-slate-200/70 text-slate-900">$1</code>');
      return html.replace(/\n/g, '<br>');
    }).join('');
  }

  function normText(s) {
    return String(s == null ? '' : s)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  function getAllGdiQuestions() {
    const list = [];
    if (typeof GDI_EXERCISES !== 'undefined' && Array.isArray(GDI_EXERCISES)) {
      list.push(...GDI_EXERCISES);
    }
    if (typeof GDI_QUESTIONS !== 'undefined' && Array.isArray(GDI_QUESTIONS)) {
      const seen = new Set(list.map(q => q && q.id));
      GDI_QUESTIONS.forEach(q => {
        if (q && !seen.has(q.id)) list.push(q);
      });
    }
    return list.filter(Boolean);
  }

  function getOriginalEvaQuestions() {
    const all = getAllGdiQuestions();
    const orig = [];
    for (let n = 176; n <= 208; n++) {
      const id = `gdi-${n}`;
      const found = all.find(q => q.id === id);
      if (found) orig.push(found);
    }
    for (let n = 226; n <= 232; n++) {
      const id = `gdi-${n}`;
      const found = all.find(q => q.id === id);
      if (found) orig.push(found);
    }
    return orig;
  }

  function getAllEgovQuestions() {
    if (typeof EGOV_EXERCISES === 'undefined' || !Array.isArray(EGOV_EXERCISES)) return [];
    return EGOV_EXERCISES.filter(Boolean).map(q => Object.assign({}, q, {
      points: q.qType === 'mc' ? 2 : 0,
    }));
  }

  function getEgovOpenQuestions(count) {
    const open = getAllEgovQuestions().filter(q => q.qType !== 'mc');
    return open.slice(0, count || 3).map(q => Object.assign({}, q, {
      id: `egov-open-${q.id}`,
      category: 'Offene Fragen (3 Fragen laut Sitzung 11)',
      difficulty: 'Offene Frage (Freitext)',
      points: 0,
    }));
  }

  function getEgovTestatOriginalTasks() {
    const hub = window.LEARNING_HUB_DATA && window.LEARNING_HUB_DATA.egov;
    const bank = hub && hub.specialTools && hub.specialTools['egov-testat-sim'] && Array.isArray(hub.specialTools['egov-testat-sim'].questionBank)
      ? hub.specialTools['egov-testat-sim'].questionBank
      : [];
    let scTasks = [];
    if (bank.length > 0) {
      scTasks = bank.slice(0, 50).map(q => ({
        id: `egov-eva-${q.id}`,
        category: q.topic || 'E-Government',
        difficulty: 'Single-Choice (2 Pkt.)',
        qType: 'mc',
        description: q.q,
        options: Array.isArray(q.options) ? q.options : [],
        correctIndex: q.correct,
        points: 2,
        solution: (Array.isArray(q.options) && q.options[q.correct]) ? q.options[q.correct] : '',
      }));
    } else {
      scTasks = getAllEgovQuestions().filter(q => q.qType === 'mc').slice(0, 50);
    }
    return scTasks.concat(getEgovOpenQuestions(3));
  }

  function shuffleCopy(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getEgovTestatRandomTasks() {
    if (Array.isArray(state.randomMixCache) && state.randomMixCache.length > 0) {
      return state.randomMixCache;
    }
    const all = getAllEgovQuestions();
    const sc = shuffleCopy(all.filter(q => q.qType === 'mc')).slice(0, 50);
    const open = shuffleCopy(all.filter(q => q.qType !== 'mc')).slice(0, 3).map(q => Object.assign({}, q, {
      id: `egov-rand-open-${q.id}`,
      category: 'Offene Fragen (3 Fragen laut Sitzung 11)',
      difficulty: 'Offene Frage (Freitext)',
      points: 0,
    }));
    state.randomMixCache = sc.concat(open);
    return state.randomMixCache;
  }

  function getExamCatalog() {
    const catalog = [
      {
        id: 'original-ws26',
        subjectId: 'gdi',
        group: '9011 GdI (Original EvaExam)',
        label: 'Original EvaExam-Sammlung (WS 2026/27) — alle 5 Termine (40 Fragen)',
        timeMinutes: 45,
        subtitle: 'Alle Originalaufgaben aus den fünf EvaExam-Übungen (inkl. 5. Termin Kompression & Grafik)',
        getTasks: () => getOriginalEvaQuestions(),
      },
      {
        id: 'evaexam-5-kompression',
        subjectId: 'gdi',
        group: '9011 GdI (Original EvaExam)',
        label: '5. EvaExam-Termin: Kompression & Grafik (1.1–1.7)',
        timeMinutes: 15,
        subtitle: 'Authentischer 15-Minuten-Test: Verlustfreie Kompression, RGB, RLE, Entropie, LZW & SVG',
        getTasks: () => getAllGdiQuestions().filter(q => /^gdi-22[6-9]$|^gdi-23[0-2]$/.test(q.id)),
      },
      {
        id: 'all-filterable',
        subjectId: 'gdi',
        group: '9011 GdI (Alle Fragen)',
        label: 'Alle EvaExam-Fragen (Filterbar nach Kategorie)',
        timeMinutes: 60,
        subtitle: 'Kompletter GdI-Fragenpool im EvaExam-Layout, filterbar nach Themengebiet',
        getTasks: () => getAllGdiQuestions(),
      },
      {
        id: 'egov-testat-original',
        subjectId: 'egov',
        isEgovTestat: true,
        group: '9014 E-Government (EvaExam-Testat)',
        label: '9014 E-Gov Testat (03.02.2027) — 50 SC + 3 Offene Fragen (60 Min)',
        timeMinutes: 60,
        subtitle: 'Original-Format lt. Sitzung 11: PC Pool 2–4 (02 01 520/530/535) · Keine Hilfsmittel · Immer nur 1 SC-Antwort richtig · Bestanden ab 50/100 Pkt. · Perso + Studiausweis!',
        getTasks: () => getEgovTestatOriginalTasks(),
      },
      {
        id: 'egov-testat-random',
        subjectId: 'egov',
        isEgovTestat: true,
        group: '9014 E-Government (EvaExam-Testat)',
        label: '9014 E-Gov Probetestat (Zufalls-Mix: 50 SC + 3 Offene, 60 Min)',
        timeMinutes: 60,
        subtitle: 'Zufällig gemischtes Probetestat aus dem 200-Fragen-Pool (50 Single-Choice à 2 Pkt. + 3 Offene Fragen)',
        getTasks: () => getEgovTestatRandomTasks(),
      },
      {
        id: 'egov-all-filterable',
        subjectId: 'egov',
        group: '9014 E-Government (EvaExam-Testat)',
        label: '9014 E-Gov: Alle 200 Fragen (Filterbar nach Kategorie)',
        timeMinutes: 60,
        subtitle: 'Kompletter E-Government-Fragenpool im EvaExam-Layout, filterbar nach Themengebiet',
        getTasks: () => getAllEgovQuestions(),
      },
    ];

    if (typeof GDI_KLAUSUREN !== 'undefined' && Array.isArray(GDI_KLAUSUREN)) {
      GDI_KLAUSUREN.forEach(k => {
        if (!k) return;
        catalog.push({
          id: `klausur:${k.id}`,
          subjectId: 'gdi',
          group: '9011 GdI — EVA-Klausuren (60 Min)',
          label: `${k.tag || k.id}: ${k.title}`,
          timeMinutes: k.timeMinutes || 60,
          subtitle: k.description || '',
          getTasks: () => (Array.isArray(k.tasks) ? k.tasks.filter(Boolean) : []),
        });
      });
    }

    if (typeof GDI_EXAMS !== 'undefined' && Array.isArray(GDI_EXAMS)) {
      GDI_EXAMS.forEach(e => {
        if (!e) return;
        catalog.push({
          id: `exam:${e.id}`,
          subjectId: 'gdi',
          group: '9011 GdI — EVA-Checks (25 Min)',
          label: `${e.title} (${e.difficulty || 'Check'})`,
          timeMinutes: e.timeMinutes || 25,
          subtitle: e.description || '',
          getTasks: () => (Array.isArray(e.tasks) ? e.tasks.filter(Boolean) : []),
        });
      });
    }

    return catalog;
  }

  function getActiveExam() {
    const catalog = getExamCatalog();
    return catalog.find(c => c.id === state.selectedExamId) || catalog[0];
  }

  function getActiveTasks() {
    const exam = getActiveExam();
    let tasks = exam.getTasks();
    if ((exam.id === 'all-filterable' || exam.id === 'egov-all-filterable') && state.categoryFilter !== 'all') {
      tasks = tasks.filter(t => (t.category || t.topic || 'Sonstiges') === state.categoryFilter);
    }
    if (state.onlyWrongMode && state.wrongIds.size > 0) {
      tasks = tasks.filter(t => state.wrongIds.has(t.id));
    }
    return tasks;
  }

  function groupTasksIntoSections(tasks) {
    const map = new Map();
    tasks.forEach(t => {
      const cat = t.category || t.topic || 'Allgemein';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(t);
    });
    const sections = [];
    let idx = 1;
    map.forEach((items, title) => {
      sections.push({ number: idx++, title, items });
    });
    return sections;
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.timerRunning = false;
  }

  function toggleTimer() {
    if (state.timerRunning) {
      stopTimer();
      render(state.rootId);
      return;
    }
    state.timerRunning = true;
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds > 0) {
        state.timerSeconds -= 1;
        const el = document.getElementById('eva-timer-display');
        if (el) {
          el.textContent = formatTimer(state.timerSeconds);
          if (state.timedUebungMode && state.timerSeconds <= 120) {
            el.classList.add('text-rose-300');
          }
        }
      } else {
        stopTimer();
        if (state.timedUebungMode && !state.evaluated) {
          evaluateAll();
        } else {
          render(state.rootId);
        }
      }
    }, 1000);
    render(state.rootId);
  }

  function resetTimer() {
    stopTimer();
    const exam = getActiveExam();
    const timedSec = exam.isEgovTestat ? 60 * 60 : 15 * 60;
    state.timerSeconds = state.timedUebungMode ? timedSec : (exam.timeMinutes || 45) * 60;
    render(state.rootId);
  }

  function startTimedUebung() {
    state.timedUebungMode = !state.timedUebungMode;
    stopTimer();
    if (state.timedUebungMode) {
      const exam = getActiveExam();
      state.evaluated = false;
      state.results = {};
      state.timerSeconds = exam.isEgovTestat ? 60 * 60 : 15 * 60;
      render(state.rootId);
      toggleTimer();
    } else {
      resetTimer();
    }
  }

  function toggleFlag(qId) {
    if (state.flaggedIds.has(qId)) state.flaggedIds.delete(qId);
    else state.flaggedIds.add(qId);
    render(state.rootId);
  }

  function jumpToQuestion(qId) {
    const el = document.getElementById(`eva-q-${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ring-2', 'ring-amber-400');
      setTimeout(() => el.classList.remove('ring-2', 'ring-amber-400'), 1400);
    }
  }

  function isAnswered(q) {
    const val = state.answers[q.id];
    const qt = q.qType || 'text';
    if (qt === 'mc' || qt === 'hotspot') return val !== undefined && val !== null && val !== '';
    if (qt === 'checkbox') return Array.isArray(val) && val.length > 0;
    if (qt === 'kprim' || qt === 'matrix') {
      const len = Array.isArray(q.options) ? q.options.length : 0;
      return val && typeof val === 'object' && Object.keys(val).length >= len && len > 0;
    }
    if (qt === 'blanks') {
      return val && typeof val === 'object' && Object.values(val).some(v => String(v || '').trim().length > 0);
    }
    return String(val || '').trim().length > 0;
  }

  function gradeQuestion(q) {
    const qt = q.qType || 'text';
    const ans = state.answers[q.id];
    const max = Number(q.points || 1);

    if (qt === 'mc' || qt === 'hotspot') {
      const expectedIdx = q.correctIndex !== undefined ? Number(q.correctIndex) : (Array.isArray(q.correctIndices) && q.correctIndices.length ? Number(q.correctIndices[0]) : -1);
      const passed = Number(ans) === expectedIdx;
      return { passed, earned: passed ? max : 0, max };
    }

    if (qt === 'checkbox') {
      const expected = Array.isArray(q.correctIndices) ? q.correctIndices.map(Number).sort((a, b) => a - b) : [];
      const actual = Array.isArray(ans) ? ans.map(Number).sort((a, b) => a - b) : [];
      const passed = expected.length === actual.length && expected.every((v, i) => v === actual[i]);
      return { passed, earned: passed ? max : 0, max };
    }

    if (qt === 'kprim' || qt === 'matrix') {
      const opts = Array.isArray(q.statements) ? q.statements : (Array.isArray(q.rows) ? q.rows : (Array.isArray(q.options) ? q.options : []));
      const expected = Array.isArray(q.correctValues) ? q.correctValues : (Array.isArray(q.correctIndices) ? q.correctIndices : []);
      if (opts.length === 0) return { passed: false, earned: 0, max };
      let correctCount = 0;
      opts.forEach((opt, idx) => {
        const exp = expected[idx] !== undefined ? expected[idx] : (opt && typeof opt === 'object' ? opt.correct : undefined);
        const act = ans && ans[idx];
        if (act !== undefined && exp !== undefined && String(act) === String(exp)) correctCount += 1;
      });
      const passed = correctCount === opts.length;
      const earned = Math.round((correctCount / opts.length) * max * 10) / 10;
      return { passed, earned, max };
    }

    if (qt === 'blanks') {
      const blanks = Array.isArray(q.blanks) ? q.blanks : [];
      if (blanks.length === 0) return { passed: false, earned: 0, max };
      let ok = 0;
      blanks.forEach((b, idx) => {
        const userVal = normText(ans && ans[idx]);
        const accepted = Array.isArray(b.accepted) ? b.accepted : [b.answer || b];
        if (accepted.some(a => normText(a) === userVal)) ok += 1;
      });
      const passed = ok === blanks.length;
      const earned = Math.round((ok / blanks.length) * max * 10) / 10;
      return { passed, earned, max };
    }

    // Default: text
    const isOpenCheck = q.points === 0;
    const userStr = normText(ans);
    if (!userStr) return { passed: false, earned: 0, max: isOpenCheck ? 0 : max, isOpenCheck };
    const keywords = Array.isArray(q.acceptedKeywords) ? q.acceptedKeywords : (Array.isArray(q.keywords) ? q.keywords : []);
    const sol = normText(q.sampleAnswer || q.solution || q.answer || '');
    let passed = false;
    if (keywords.length > 0) {
      passed = keywords.some(kw => userStr.includes(normText(kw)));
    } else if (sol) {
      passed = userStr === sol || sol.includes(userStr);
    }
    if (isOpenCheck) {
      return { passed, earned: 0, max: 0, isOpenCheck: true };
    }
    return { passed, earned: passed ? max : 0, max };
  }

  function evaluateAll() {
    stopTimer();
    const exam = getActiveExam();
    const tasks = getActiveTasks();
    const results = {};
    const wrongIds = new Set();

    tasks.forEach(q => {
      const res = gradeQuestion(q);
      results[q.id] = res;
      if (!res.passed) wrongIds.add(q.id);

      if (typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent) {
        try {
          ProfileEngine.recordEvent('solve', {
            subjectId: exam.subjectId || 'gdi',
            kind: q.qType || 'text',
            passed: res.passed,
          });
        } catch (_) { /* ignore */ }
      }
    });

    state.results = results;
    state.wrongIds = wrongIds;
    state.evaluated = true;
    render(state.rootId);
  }

  function restartExam(onlyWrong) {
    state.evaluated = false;
    state.results = {};
    state.onlyWrongMode = Boolean(onlyWrong);
    if (!onlyWrong) {
      state.answers = {};
      state.wrongIds = new Set();
      state.flaggedIds = new Set();
      state.randomMixCache = null;
    } else {
      state.wrongIds.forEach(id => { delete state.answers[id]; });
    }
    resetTimer();
  }

  function renderQuestionInput(q, isPaper) {
    const qt = q.qType || 'text';
    const ans = state.answers[q.id];
    const disabled = state.evaluated ? 'disabled' : '';
    const borderCls = isPaper ? 'border-slate-300 bg-white text-slate-900' : 'border-ide-border bg-ide-bg text-ide-text';

    if (qt === 'mc' || qt === 'hotspot') {
      const opts = Array.isArray(q.options) ? q.options : [];
      return `
        <div class="space-y-1.5">
          ${opts.map((opt, idx) => {
            const checked = Number(ans) === idx ? 'checked' : '';
            return `
              <label class="flex items-start gap-2.5 p-2 rounded border ${isPaper ? 'border-slate-200 hover:bg-teal-50/60' : 'border-ide-border/70 hover:bg-ide-elevated/60'} cursor-pointer text-sm">
                <input type="radio" name="eva-q-${esc(q.id)}" value="${idx}" ${checked} ${disabled}
                  onchange="EvaExamPage.setAnswer('${esc(q.id)}', ${idx})"
                  class="mt-0.5 accent-[#0e5c5f]" />
                <span>${esc(opt)}</span>
              </label>`;
          }).join('')}
        </div>`;
    }

    if (qt === 'checkbox') {
      const opts = Array.isArray(q.options) ? q.options : [];
      const arr = Array.isArray(ans) ? ans.map(Number) : [];
      return `
        <div class="space-y-1.5">
          ${opts.map((opt, idx) => {
            const checked = arr.includes(idx) ? 'checked' : '';
            return `
              <label class="flex items-start gap-2.5 p-2 rounded border ${isPaper ? 'border-slate-200 hover:bg-teal-50/60' : 'border-ide-border/70 hover:bg-ide-elevated/60'} cursor-pointer text-sm">
                <input type="checkbox" value="${idx}" ${checked} ${disabled}
                  onchange="EvaExamPage.toggleCheckbox('${esc(q.id)}', ${idx}, this.checked)"
                  class="mt-0.5 accent-[#0e5c5f]" />
                <span>${esc(opt)}</span>
              </label>`;
          }).join('')}
        </div>`;
    }

    if (qt === 'kprim' || qt === 'matrix') {
      const opts = Array.isArray(q.statements) ? q.statements : (Array.isArray(q.rows) ? q.rows : (Array.isArray(q.options) ? q.options : []));
      const cur = (ans && typeof ans === 'object') ? ans : {};
      const posLabel = qt === 'kprim' ? '+' : 'Trifft zu';
      const negLabel = qt === 'kprim' ? '−' : 'Trifft nicht zu';
      return `
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="${isPaper ? 'bg-slate-100 text-slate-700' : 'bg-ide-elevated text-ide-muted'} text-xs">
              <th class="text-left p-2 border ${isPaper ? 'border-slate-300' : 'border-ide-border'}">Aussage</th>
              <th class="w-20 text-center p-2 border ${isPaper ? 'border-slate-300' : 'border-ide-border'}">[${posLabel}]</th>
              <th class="w-20 text-center p-2 border ${isPaper ? 'border-slate-300' : 'border-ide-border'}">[${negLabel}]</th>
            </tr>
          </thead>
          <tbody>
            ${opts.map((opt, idx) => {
              const v = cur[idx];
              const optLabel = (opt && typeof opt === 'object') ? (opt.text || opt.label || opt.statement || '') : opt;
              return `
                <tr>
                  <td class="p-2 border ${isPaper ? 'border-slate-300' : 'border-ide-border'}">${esc(optLabel)}</td>
                  <td class="text-center p-2 border ${isPaper ? 'border-slate-300' : 'border-ide-border'}">
                    <input type="radio" name="eva-kp-${esc(q.id)}-${idx}" ${v === true || v === 'true' || v === '+' ? 'checked' : ''} ${disabled}
                      onchange="EvaExamPage.setMapAnswer('${esc(q.id)}', ${idx}, true)" class="accent-[#0e5c5f]" />
                  </td>
                  <td class="text-center p-2 border ${isPaper ? 'border-slate-300' : 'border-ide-border'}">
                    <input type="radio" name="eva-kp-${esc(q.id)}-${idx}" ${v === false || v === 'false' || v === '-' ? 'checked' : ''} ${disabled}
                      onchange="EvaExamPage.setMapAnswer('${esc(q.id)}', ${idx}, false)" class="accent-[#0e5c5f]" />
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>`;
    }

    if (qt === 'blanks') {
      const blanks = Array.isArray(q.blanks) ? q.blanks : [];
      const cur = (ans && typeof ans === 'object') ? ans : {};
      return `
        <div class="space-y-2">
          ${blanks.map((b, idx) => `
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono opacity-70 w-16">Lücke ${idx + 1}:</span>
              <input type="text" value="${esc(cur[idx] || '')}" ${disabled}
                oninput="EvaExamPage.setMapAnswer('${esc(q.id)}', ${idx}, this.value)"
                placeholder="${esc(b.placeholder || 'Antwort...')}"
                class="flex-1 px-3 py-1.5 rounded border text-sm ${borderCls}" />
            </div>`).join('')}
        </div>`;
    }

    // Default: text
    return `
      <textarea rows="2" ${disabled}
        oninput="EvaExamPage.setAnswer('${esc(q.id)}', this.value)"
        placeholder="Deine Antwort eingeben..."
        class="w-full px-3 py-2 rounded border text-sm ${borderCls}">${esc(ans || '')}</textarea>`;
  }

  function render(rootId) {
    if (rootId) state.rootId = rootId;
    const root = document.getElementById(state.rootId);
    if (!root) return;

    const catalog = getExamCatalog();
    const exam = getActiveExam();
    const tasks = getActiveTasks();
    const sections = groupTasksIntoSections(tasks);
    const isPaper = state.paperMode;

    const answeredCount = tasks.filter(isAnswered).length;
    const totalCount = tasks.length;

    let earnedSum = 0;
    let maxSum = 0;
    if (state.evaluated) {
      tasks.forEach(q => {
        const r = state.results[q.id];
        if (r) {
          earnedSum += r.earned;
          maxSum += r.max;
        }
      });
    }
    const pct = maxSum > 0 ? Math.round((earnedSum / maxSum) * 100) : 0;
    const sonderpunkte = pct >= 80 ? '1,0' : (pct >= 40 ? '0,5' : '0');

    const sheetBg = isPaper ? 'bg-[#f8fafc] text-slate-900 border-slate-300' : 'bg-ide-panel text-ide-text border-ide-border';
    const rowBg = isPaper ? 'bg-white border-slate-200' : 'bg-ide-bg/70 border-ide-border';

    const catSource = exam.id === 'egov-all-filterable' ? getAllEgovQuestions() : getAllGdiQuestions();
    const allCategories = Array.from(new Set(catSource.map(q => q.category || q.topic || 'Sonstiges'))).sort();

    const groupedCatalog = [];
    const groupMap = new Map();
    catalog.forEach(c => {
      const grp = c.group || 'Weitere';
      if (!groupMap.has(grp)) {
        const arr = [];
        groupMap.set(grp, arr);
        groupedCatalog.push({ group: grp, items: arr });
      }
      groupMap.get(grp).push(c);
    });

    root.innerHTML = `
      <div class="rounded-xl overflow-hidden border ${sheetBg} shadow-sm">
        <!-- Deep-Teal EvaExam Top Bar -->
        <div style="background-color:#0e5c5f;" class="text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="px-2 py-0.5 rounded bg-white/15 text-xs font-bold tracking-wider uppercase">EvaExam</span>
            <select aria-label="EvaExam auswählen" onchange="EvaExamPage.selectExam(this.value)"
              class="bg-white/10 border border-white/25 text-white text-xs sm:text-sm rounded-lg px-2.5 py-1.5 max-w-md focus:outline-none">
              ${groupedCatalog.map(g => `<optgroup label="${esc(g.group)}" class="text-slate-900 font-bold">${g.items.map(c => `<option value="${esc(c.id)}" class="text-slate-900 font-normal" ${c.id === exam.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}</optgroup>`).join('')}
            </select>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span id="eva-answered-counter" class="px-2.5 py-1 rounded bg-white/15 font-mono">${answeredCount} / ${totalCount} beantwortet</span>
            <div class="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1">
              <span id="eva-timer-display" class="font-mono font-bold ${state.timedUebungMode && state.timerSeconds <= 120 ? 'text-rose-300' : ''}">${formatTimer(state.timerSeconds)}</span>
              <button type="button" onclick="EvaExamPage.toggleTimer()" class="px-1.5 py-0.5 rounded bg-white/15 hover:bg-white/25">${state.timerRunning ? 'Pause' : 'Start'}</button>
              <button type="button" onclick="EvaExamPage.resetTimer()" class="px-1.5 py-0.5 rounded bg-white/15 hover:bg-white/25">Reset</button>
            </div>
            <button type="button" onclick="EvaExamPage.startTimedUebung()"
              class="px-2.5 py-1 rounded-lg font-medium ${state.timedUebungMode ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-white/15 hover:bg-white/25'}">
              ${exam.isEgovTestat
                ? (state.timedUebungMode ? '⏱ 60-Min Testat aktiv' : '⏱ 60-Min Testat')
                : (state.timedUebungMode ? '⏱ 15-Min Übung aktiv' : '⏱ 15-Min Übung')}
            </button>
            <button type="button" onclick="EvaExamPage.togglePaperMode()"
              class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 font-medium">
              ${isPaper ? 'Hub-Theme' : 'Original-Papier-Modus (Hell)'}
            </button>
          </div>
        </div>

        ${(exam.id === 'all-filterable' || exam.id === 'egov-all-filterable') ? `
          <div class="px-4 py-2.5 border-b ${isPaper ? 'bg-slate-100 border-slate-300' : 'bg-ide-elevated border-ide-border'} flex items-center gap-2 text-xs">
            <span class="font-semibold">Kategorie-Filter:</span>
            <select onchange="EvaExamPage.setCategory(this.value)" class="px-2 py-1 rounded border ${isPaper ? 'bg-white border-slate-300 text-slate-900' : 'bg-ide-bg border-ide-border text-ide-text'}">
              <option value="all" ${state.categoryFilter === 'all' ? 'selected' : ''}>Alle Kategorien</option>
              ${allCategories.map(cat => `<option value="${esc(cat)}" ${state.categoryFilter === cat ? 'selected' : ''}>${esc(cat)}</option>`).join('')}
            </select>
          </div>
        ` : ''}

        ${tasks.length > 0 ? `
          <div class="px-4 py-2 border-b ${isPaper ? 'bg-slate-50 border-slate-200' : 'bg-ide-bg/50 border-ide-border'} flex flex-wrap items-center gap-1.5 text-xs">
            <span class="font-semibold opacity-75 mr-1">Navigator${state.flaggedIds.size > 0 ? ` (⚑ ${state.flaggedIds.size})` : ''}:</span>
            ${sections.map(sec => sec.items.map((q, qIdx) => {
              const numLabel = `${sec.number}.${qIdx + 1}`;
              const answered = isAnswered(q);
              const flagged = state.flaggedIds.has(q.id);
              const res = state.results[q.id];
              let pillCls = isPaper ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100' : 'bg-ide-panel border-ide-border text-ide-text hover:bg-ide-elevated';
              if (state.evaluated && res) {
                pillCls = res.passed ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-rose-600 border-rose-600 text-white';
              } else if (flagged) {
                pillCls = 'bg-amber-500/20 border-amber-500 text-amber-600 font-bold';
              } else if (answered) {
                pillCls = 'bg-[#0e5c5f] border-[#0e5c5f] text-white';
              }
              return `<button id="eva-nav-${esc(q.id)}" type="button" onclick="EvaExamPage.jumpToQuestion('${esc(q.id)}')" class="px-2 py-0.5 rounded border font-mono text-[11px] transition ${pillCls}" title="${flagged ? 'Zur Überprüfung markiert' : (answered ? 'Beantwortet' : 'Offen')}">${numLabel}${flagged ? ' ⚑' : ''}</button>`;
            }).join('')).join('')}
          </div>
        ` : ''}

        <!-- Exam Sheet Body -->
        <div class="p-4 sm:p-6 space-y-6">
          <div class="border-b pb-3 ${isPaper ? 'border-slate-300' : 'border-ide-border'}">
            <h2 class="text-lg font-bold">${esc(exam.label)}</h2>
            ${exam.subtitle ? `<p class="text-xs opacity-75 mt-0.5">${esc(exam.subtitle)}</p>` : ''}
          </div>

          ${sections.length === 0 ? `
            <div class="p-8 text-center text-sm opacity-70">Keine Fragen für diese Auswahl gefunden.</div>
          ` : sections.map(sec => `
            <div class="space-y-3">
              <div style="background-color:#0e5c5f;" class="text-white px-3.5 py-2 rounded font-semibold text-sm">
                ${sec.number}. ${esc(sec.title)}
              </div>
              <div class="space-y-3">
                ${sec.items.map((q, qIdx) => {
                  const numLabel = `${sec.number}.${qIdx + 1}`;
                  const res = state.results[q.id];
                  const statusBorder = state.evaluated && res
                    ? (res.passed ? 'border-emerald-500 ring-1 ring-emerald-500/30' : 'border-rose-500 ring-1 ring-rose-500/30')
                    : '';
                  const flagged = state.flaggedIds.has(q.id);
                  return `
                    <div id="eva-q-${esc(q.id)}" class="rounded-lg border p-3.5 transition ${rowBg} ${statusBorder}">
                      <div class="flex flex-col md:flex-row gap-4">
                        <div class="md:w-[38%] shrink-0 text-sm">
                          <div class="flex items-center justify-between gap-2 mb-1">
                            <div class="font-semibold text-[#0e5c5f] ${isPaper ? '' : 'text-teal-300'}">${numLabel} <span class="text-xs font-normal opacity-70">(${esc(q.difficulty || 'EvaExam')})</span></div>
                            <button type="button" onclick="EvaExamPage.toggleFlag('${esc(q.id)}')"
                              class="px-2 py-0.5 rounded text-[11px] border transition ${flagged ? 'bg-amber-500/20 border-amber-500 text-amber-600 font-semibold' : (isPaper ? 'border-slate-300 text-slate-500 hover:bg-slate-100' : 'border-ide-border text-ide-muted hover:bg-ide-elevated')}">
                              ${flagged ? '⚑ Markiert' : '⚑ Markieren'}
                            </button>
                          </div>
                          <div class="leading-relaxed">${formatQuestionText(q.description || q.prompt || q.question || '')}</div>
                        </div>
                        <div class="md:w-[62%] min-w-0">
                          ${renderQuestionInput(q, isPaper)}
                        </div>
                      </div>
                      ${state.evaluated && res ? `
                        <div class="mt-3 pt-2.5 border-t ${isPaper ? 'border-slate-200' : 'border-ide-border'} text-xs space-y-1">
                          <div class="font-bold ${res.passed ? 'text-emerald-600' : 'text-rose-600'}">
                            ${res.passed ? '✓ Richtig' : '✗ Nicht vollständig richtig'} (${res.earned} / ${res.max} Pkt)
                          </div>
                          ${(q.solution || q.sampleAnswer) ? `<div><span class="font-semibold">${q.points === 0 ? 'Musterlösung:' : 'Lösung:'}</span> ${esc(q.solution || q.sampleAnswer)}</div>` : ''}
                          ${q.explanation ? `<div class="opacity-85"><span class="font-semibold">Erklärung:</span> ${esc(q.explanation)}</div>` : ''}
                        </div>
                      ` : ''}
                    </div>`;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Bottom Evaluation Bar -->
        <div class="px-4 py-3.5 border-t ${isPaper ? 'bg-slate-100 border-slate-300' : 'bg-ide-elevated border-ide-border'} flex flex-wrap items-center justify-between gap-3">
          ${state.evaluated ? `
            <div class="flex flex-wrap items-center gap-4 text-sm">
              <span class="font-bold">Ergebnis: ${Math.round(earnedSum * 10) / 10} / ${maxSum} Punkte (${pct}%)</span>
              ${exam.subjectId === 'egov'
                ? `<span class="px-2.5 py-0.5 rounded ${pct >= 50 ? 'bg-emerald-600' : 'bg-rose-600'} text-white text-xs font-semibold">${pct >= 50 ? 'BESTANDEN (BE)' : 'NICHT BESTANDEN (NB)'}</span>
                   <span class="text-xs opacity-75">(Bestanden ab 50/100 Pkt. · unbenotet, beliebig oft wiederholbar)</span>`
                : `<span class="px-2.5 py-0.5 rounded bg-[#0e5c5f] text-white text-xs font-semibold">HSRW Sonderpunkte: ${sonderpunkte}</span>
                   <span class="text-xs opacity-75">(≥40%: 0,5 Pkt · ≥80%: 1,0 Pkt)</span>`}
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="EvaExamPage.restart(false)" class="px-3 py-1.5 rounded-lg text-xs font-semibold border ${isPaper ? 'bg-white border-slate-300 hover:bg-slate-50' : 'bg-ide-bg border-ide-border hover:bg-ide-panel'}">Neu starten</button>
              ${state.wrongIds.size > 0 ? `<button type="button" onclick="EvaExamPage.restart(true)" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700">Nur falsche wiederholen (${state.wrongIds.size})</button>` : ''}
            </div>
          ` : `
            <div class="text-xs opacity-75">Alle Aufgaben können direkt auf diesem Bogen ausgefüllt und gemeinsam ausgewertet werden.</div>
            <button type="button" onclick="EvaExamPage.evaluate()" style="background-color:#0e5c5f;"
              class="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white hover:opacity-90 transition">
              EvaExam abgeben &amp; auswerten
            </button>
          `}
        </div>
      </div>
    `;
  }

  function syncLiveProgress(qId) {
    const tasks = getActiveTasks();
    const counterEl = document.getElementById('eva-answered-counter');
    if (counterEl) {
      const answeredCount = tasks.filter(isAnswered).length;
      counterEl.textContent = `${answeredCount} / ${tasks.length} beantwortet`;
    }
    if (qId && !state.evaluated && !state.flaggedIds.has(qId)) {
      const q = tasks.find(t => t.id === qId);
      const pill = document.getElementById(`eva-nav-${qId}`);
      if (q && pill) {
        const answered = isAnswered(q);
        const isPaper = state.paperMode;
        pill.className = `px-2 py-0.5 rounded border font-mono text-[11px] transition ${answered ? 'bg-[#0e5c5f] border-[#0e5c5f] text-white' : (isPaper ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100' : 'bg-ide-panel border-ide-border text-ide-text hover:bg-ide-elevated')}`;
        pill.title = answered ? 'Beantwortet' : 'Offen';
      }
    }
  }

  window.EvaExamPage = {
    render,
    selectExam(id) {
      state.selectedExamId = id;
      state.categoryFilter = 'all';
      state.evaluated = false;
      state.results = {};
      state.onlyWrongMode = false;
      state.wrongIds = new Set();
      state.flaggedIds = new Set();
      state.randomMixCache = null;
      resetTimer();
    },
    openExam(id) {
      this.selectExam(id || 'egov-testat-original');
      if (typeof window.switchMainView === 'function') {
        window.switchMainView('evaexam');
      }
      render(state.rootId);
    },
    getSelectedExamId() {
      return state.selectedExamId;
    },
    togglePaperMode() {
      state.paperMode = !state.paperMode;
      render(state.rootId);
    },
    setCategory(cat) {
      state.categoryFilter = cat;
      render(state.rootId);
    },
    setAnswer(qId, val) {
      state.answers[qId] = val;
      syncLiveProgress(qId);
    },
    toggleCheckbox(qId, idx, checked) {
      const cur = Array.isArray(state.answers[qId]) ? [...state.answers[qId]] : [];
      if (checked && !cur.includes(idx)) cur.push(idx);
      if (!checked) {
        const pos = cur.indexOf(idx);
        if (pos >= 0) cur.splice(pos, 1);
      }
      state.answers[qId] = cur;
      syncLiveProgress(qId);
    },
    setMapAnswer(qId, idx, val) {
      if (!state.answers[qId] || typeof state.answers[qId] !== 'object') {
        state.answers[qId] = {};
      }
      state.answers[qId][idx] = val;
      syncLiveProgress(qId);
    },
    toggleTimer,
    resetTimer,
    startTimedUebung,
    toggleFlag,
    jumpToQuestion,
    evaluate: evaluateAll,
    restart: restartExam,
  };
})();
