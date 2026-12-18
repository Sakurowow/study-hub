/* =========================================================================
   CORE/APP.JS — UNIFIED MULTI-SUBJECT STUDY & CODE TRAINER (v5)
   Unterstützt: SOOP (Java IDE + JACK + Debugger + Linter + Autocomplete + .java Export)
   sowie GdI (EVA Exam), Grundlagen der Mathematik & BWL (MC & Freitext-Aufgaben)
   ========================================================================= */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function copyTextToClipboard(text, label = 'Kopiert!') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(label, 'success')).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); showToast(label, 'success'); }
  catch (e) { showToast('Kopieren fehlgeschlagen', 'error'); }
  document.body.removeChild(ta);
}

function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  const styles = {
    success: 'bg-ide-surface border-ide-green/60 text-ide-green',
    error: 'bg-ide-surface border-ide-red/60 text-ide-red',
    warn: 'bg-ide-surface border-ide-yellow/60 text-ide-yellow',
    info: 'bg-ide-surface border-ide-blue/60 text-ide-blue',
  };
  el.className = `pointer-events-auto px-4 py-2.5 rounded-xl border text-xs font-semibold shadow-xl transition-all duration-300 ${styles[type] || styles.info}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0'; el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 300);
  }, 2600);
}

function formatJavaForDisplay(code) {
  if (!code) return '';
  try {
    if (typeof JavaFormatter !== 'undefined' && typeof JavaFormatter.format === 'function') {
      const formatted = JavaFormatter.format(code);
      if (formatted && formatted.trim()) return formatted;
    }
  } catch (e) {}
  return String(code).trim();
}

function renderFormattedCodeBlock(code, isJava) {
  const clean = isJava ? formatJavaForDisplay(code) : String(code || '').trim();
  const lines = clean.split('\n');
  const gutter = lines.map((_, idx) => `<div class="select-none text-right pr-3 text-ide-muted/45">${idx + 1}</div>`).join('');
  const body = isJava ? highlightJava(clean) : escapeHtml(clean);
  return `
    <div class="rounded-xl bg-[#090612] border border-ide-border/90 overflow-hidden mt-auto">
      <div class="px-3 py-1.5 border-b border-ide-border/70 bg-ide-elevated/50 flex items-center justify-between text-[10px] font-mono text-ide-muted">
        <div class="flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-ide-red/70"></span>
          <span class="w-2 h-2 rounded-full bg-ide-yellow/70"></span>
          <span class="w-2 h-2 rounded-full bg-ide-green/70"></span>
          <span class="ml-1.5 uppercase tracking-wider text-ide-blue/80 font-semibold">${isJava ? 'Java' : 'Übersicht'}</span>
        </div>
        <span>${lines.length} ${lines.length === 1 ? 'Zeile' : 'Zeilen'}</span>
      </div>
      <div class="p-3.5 overflow-x-auto flex font-mono text-xs leading-6">
        <div class="border-r border-ide-border/50 mr-3 shrink-0">${gutter}</div>
        <pre class="whitespace-pre text-ide-text m-0">${body}</pre>
      </div>
    </div>`;
}

function highlightJava(code) {
  const tokens = [];
  let i = 0;
  const keywords = new Set([
    'public', 'private', 'protected', 'static', 'class', 'extends', 'void', 'return',
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'new', 'import',
    'final', 'true', 'false', 'null', 'break', 'continue', 'this', 'super', 'throw', 'instanceof'
  ]);
  const types = new Set([
    'int', 'long', 'double', 'float', 'boolean', 'char', 'String', 'Scanner',
    'System', 'Character', 'Math', 'Integer', 'Double', 'Arrays', 'ArrayList', 'StringBuilder'
  ]);
  while (i < code.length) {
    if (code[i] === '/' && code[i + 1] === '/') {
      let end = code.indexOf('\n', i); if (end === -1) end = code.length;
      tokens.push(`<span class="tok-com">${escapeHtml(code.slice(i, end))}</span>`); i = end; continue;
    }
    if (code[i] === '/' && code[i + 1] === '*') {
      let end = code.indexOf('*/', i + 2); end = end === -1 ? code.length : end + 2;
      tokens.push(`<span class="tok-com">${escapeHtml(code.slice(i, end))}</span>`); i = end; continue;
    }
    if (code[i] === '"' || code[i] === "'") {
      const q = code[i]; let j = i + 1;
      while (j < code.length && code[j] !== q) { if (code[j] === '\\') j++; j++; }
      j = Math.min(j + 1, code.length);
      tokens.push(`<span class="tok-str">${escapeHtml(code.slice(i, j))}</span>`); i = j; continue;
    }
    if (/[0-9]/.test(code[i]) && (i === 0 || !/[a-zA-Z0-9_]/.test(code[i - 1]))) {
      let j = i; while (j < code.length && /[0-9.]/.test(code[j])) j++;
      tokens.push(`<span class="tok-num">${escapeHtml(code.slice(i, j))}</span>`); i = j; continue;
    }
    if (/[a-zA-Z_]/.test(code[i])) {
      let j = i; while (j < code.length && /[a-zA-Z0-9_]/.test(code[j])) j++;
      const w = code.slice(i, j);
      if (keywords.has(w)) tokens.push(`<span class="tok-kw">${escapeHtml(w)}</span>`);
      else if (types.has(w)) tokens.push(`<span class="tok-type">${escapeHtml(w)}</span>`);
      else if (code[j] === '(') tokens.push(`<span class="tok-fn">${escapeHtml(w)}</span>`);
      else tokens.push(escapeHtml(w));
      i = j; continue;
    }
    tokens.push(escapeHtml(code[i])); i++;
  }
  return tokens.join('');
}

/* =========================================================================
   STATE & STORAGE
   ========================================================================= */
const STORAGE_KEY = 'study_code_trainer_v5';
const PROPOSALS_KEY = 'study_code_trainer_snippet_proposals_v1';
const LAST_VISITED_KEY = 'study_hub_last_visited';

const state = {
  mainView: 'home',
  returnView: 'exercises',
  globalSubjectFilter: 'all', // 'all' | subjectId
  toolsTab: 'sync',
  workspaceMode: 'single',   // 'single' | 'timed'
  timedKind: 'exam',         // 'exam' | 'klausur'
  activeTimedItem: null,
  activeTimedTaskIdx: 0,
  timedSubmitted: false,
  timedStatuses: {},

  singleList: [],
  singleIdx: 0,
  singleCategoryLabel: '',

  exSection: 'all',
  exDiff: 'Alle',
  exTag: 'Alle',
  activeLectureId: null,
  activeExamGroup: null,
  klausurLevel: 'all',
  activeSheetId: null,
  activeProjectId: null,

  userCode: {},
  quizAnswers: {},           // { key: { selectedIdx: number|null, text: string } }
  solvedTaskKeys: {},

  timerTotalSeconds: 25 * 60,
  timerSeconds: 25 * 60,
  timerElapsedSeconds: 0,
  timerUnlimited: false,
  timerRunning: false,
  timerInterval: null,

  examScores: {},
  klausurScores: {},
  solvedIds: {},
  expandedSubjects: new Set(),
};

let snippetProposals = [];
let currentDiagnostics = [];
let linterTimer = null;
let activeBottomTab = 'terminal';

function activeSubject() { return SubjectRegistry.getActive(); }

function safeSubjList(subj, fnName, ...args) {
  return subj && typeof subj[fnName] === 'function' ? (subj[fnName](...args) || []) : [];
}

function uiIcon(name, cls = 'w-[18px] h-[18px] shrink-0') {
  if (typeof window !== 'undefined' && window.UiIcons && typeof window.UiIcons.svg === 'function') {
    return window.UiIcons.svg(name, cls);
  }
  return '';
}

const RESUMABLE_VIEWS = new Set(['learn', 'lectures', 'cheatsheet', 'glossary', 'pinnwand', 'studio', 'exercises', 'sheets', 'projects', 'exams', 'klausuren']);

function saveLastVisited(subjectId, view) {
  if (!subjectId || !RESUMABLE_VIEWS.has(view)) return;
  try {
    localStorage.setItem(LAST_VISITED_KEY, JSON.stringify({ subjectId, view, ts: Date.now() }));
  } catch (e) {}
}

function getLastVisited() {
  try {
    const raw = JSON.parse(localStorage.getItem(LAST_VISITED_KEY) || 'null');
    if (raw && raw.subjectId && RESUMABLE_VIEWS.has(raw.view) && SubjectRegistry.getById(raw.subjectId)) {
      return raw;
    }
  } catch (e) {}
  const fallbackSubj = activeSubject() || SubjectRegistry.getAll()[0];
  return { subjectId: fallbackSubj ? fallbackSubj.id : 'soop-java', view: 'lectures' };
}

function loadStorage() {
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile && ProfileEngine.getActiveProfile()) {
    const data = ProfileEngine.getProfileData();
    state.examScores = (data && data.examScores) ? { ...data.examScores } : {};
    state.klausurScores = (data && data.klausurScores) ? { ...data.klausurScores } : {};
    state.solvedIds = (data && data.solvedIds) ? { ...data.solvedIds } : {};
  } else {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      state.examScores = raw.examScores || {};
      state.klausurScores = raw.klausurScores || {};
      state.solvedIds = raw.solvedIds || {};
    } catch (e) {}
  }
  try {
    snippetProposals = JSON.parse(localStorage.getItem(PROPOSALS_KEY) || '[]');
  } catch (e) { snippetProposals = []; }
}

function persistStorage() {
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile && ProfileEngine.getActiveProfile()) {
    ProfileEngine.saveProfileData({
      examScores: state.examScores,
      klausurScores: state.klausurScores,
      solvedIds: state.solvedIds,
    });
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      examScores: state.examScores,
      klausurScores: state.klausurScores,
      solvedIds: state.solvedIds,
    }));
  } catch (e) {}
  updateGlobalBadges();
}

function saveSnippetProposals() {
  try { localStorage.setItem(PROPOSALS_KEY, JSON.stringify(snippetProposals)); } catch (e) {}
  updateProposalBadge();
}

function updateProposalBadge() {
  const b = document.getElementById('nav-proposals-badge');
  if (!b) return;
  b.textContent = String(snippetProposals.length);
  b.classList.toggle('hidden', snippetProposals.length === 0);
}

function updateGlobalBadges() {
  const subj = activeSubject();
  if (!subj) return;
  const exs = safeSubjList(subj, 'getExercises');
  const solvedEx = exs.filter(e => state.solvedIds[e.id]).length;
  const exBadge = document.getElementById('nav-exercises-badge');
  if (exBadge) exBadge.textContent = `${solvedEx}/${exs.length}`;

  const kls = safeSubjList(subj, 'getKlausuren');
  const passedKl = kls.filter(k => (state.klausurScores[k.id]?.bestScore ?? -1) >= 50).length;
  const klEl = document.getElementById('klausur-passed-count');
  if (klEl) klEl.textContent = `${passedKl} / ${kls.length}`;
}

/* =========================================================================
   SUBJECT SWITCHING, COLLAPSIBLE SIDEBAR ACCORDION & BREADCRUMB NAVIGATION
   ========================================================================= */
const OVERVIEW_VIEWS = new Set(['home', 'flashcards', 'calendar', 'stats', 'evaexam', 'community']);

function getSubjectMenuItems(subj) {
  if (!subj) return [];
  const items = [
    { view: 'learn', label: 'Lernbereich' },
    { view: 'lectures', label: 'Vorlesungen & Folien' },
    { view: 'cheatsheet', label: 'Spickzettel' },
  ];

  if (!subj.hideExercises && subj.id !== 'mci') {
    items.push({ view: 'exercises', label: 'Aufgaben' });
    if (safeSubjList(subj, 'getSheets').length > 0) {
      items.push({ view: 'sheets', label: 'Übungsblätter' });
    }
    if (safeSubjList(subj, 'getProjects').length > 0) {
      items.push({ view: 'projects', label: subj.navLabels?.projects || 'Schwerpunkte' });
    }
    if (subj.id === 'gdi') {
      items.push({ view: 'evaexam', label: 'EvaExam (Alle Tests & Klausuren)' });
    } else {
      if (subj.id === 'egov') {
        items.push({ view: 'evaexam', label: 'EvaExam-Testat (50 SC + 3 Offene)' });
      }
      if (safeSubjList(subj, 'getExamGroups').length > 0) {
        items.push({ view: 'exams', label: subj.navLabels?.exams || 'Kurz-Tests' });
      }
      if (safeSubjList(subj, 'getKlausuren').length > 0) {
        items.push({ view: 'klausuren', label: 'Probeklausuren' });
      }
    }
  }

  if (subj.id === 'mathe' || subj.id === 'mci' || subj.hasPinnwand) {
    items.push({ view: 'pinnwand', label: 'Projektarbeit (Pinnwand)' });
  }
  if (subj.id === 'mci') {
    items.push({ view: 'studio', label: 'Design Studio (FigCraft)' });
  }

  items.push({ view: 'glossary', label: 'Glossar' });
  return items;
}

function renderSidebarAccordion() {
  const container = document.getElementById('sidebar-subjects-accordion');
  if (!container) return;

  const allSubjects = SubjectRegistry.getAll();
  const curSubj = activeSubject();
  if (!(state.expandedSubjects instanceof Set)) {
    state.expandedSubjects = new Set();
  }
  const navHighlightView = state.mainView === 'workspace' ? state.returnView : state.mainView;
  const isSubjectView = !OVERVIEW_VIEWS.has(navHighlightView);

  container.innerHTML = allSubjects.map(subj => {
    const isExpanded = state.expandedSubjects.has(subj.id);
    const isCurrentSubj = Boolean(curSubj && curSubj.id === subj.id);
    const isSubjActive = isCurrentSubj && isSubjectView;
    const menuItems = isExpanded ? getSubjectMenuItems(subj) : [];
    const label = subj.shortName || subj.name || subj.id;

    const submenuHtml = isExpanded ? `
      <div class="border-l border-ide-border ml-3 pl-2.5 space-y-0.5 mt-1 mb-1.5">
        ${menuItems.map(item => {
          const isItemActive = isSubjActive && navHighlightView === item.view;
          return `
            <button type="button" onclick="openSubjectView('${subj.id}', '${item.view}')"
              class="w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center gap-2 ${
                isItemActive
                  ? 'bg-ide-blue/15 text-white border border-ide-blue/35 font-semibold'
                  : 'text-ide-muted hover:text-white hover:bg-ide-elevated/70 border border-transparent font-medium'
              }">
              <span class="w-1.5 h-1.5 rounded-full shrink-0 ${isItemActive ? 'bg-ide-blue' : 'bg-ide-muted/40'}"></span>
              <span class="truncate">${escapeHtml(item.label)}</span>
            </button>`;
        }).join('')}
      </div>` : '';

    return `
      <div>
        <button type="button" onclick="toggleSidebarSubject('${subj.id}')" aria-expanded="${isExpanded ? 'true' : 'false'}"
          class="w-full px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between gap-2 ${
            isSubjActive
              ? 'bg-ide-elevated/80 text-white font-semibold border border-ide-border'
              : 'text-ide-muted hover:text-white hover:bg-ide-elevated/60 font-medium border border-transparent'
          }">
          <span class="truncate">${escapeHtml(label)}</span>
          <span class="text-[11px] opacity-75 shrink-0 font-mono" aria-hidden="true">${isExpanded ? '▾' : '▸'}</span>
        </button>
        ${submenuHtml}
      </div>`;
  }).join('');
}

function toggleSidebarSubject(id) {
  if (!id) return;
  if (!(state.expandedSubjects instanceof Set)) {
    state.expandedSubjects = new Set();
  }
  if (state.expandedSubjects.has(id)) {
    state.expandedSubjects.delete(id);
  } else {
    state.expandedSubjects.add(id);
  }
  renderSidebarAccordion();
}

function openSubjectView(subjId, view = 'lectures') {
  const targetSubj = SubjectRegistry.getById(subjId);
  if (!targetSubj) return;

  if (!(state.expandedSubjects instanceof Set)) {
    state.expandedSubjects = new Set();
  }
  state.expandedSubjects.add(subjId);
  state.globalSubjectFilter = subjId;

  const isSwitching = activeSubject()?.id !== subjId;
  if (isSwitching) {
    saveCurrentEditorCode();
    stopTimer();
    if (typeof JavaDebugger !== 'undefined' && JavaDebugger.stop) JavaDebugger.stop();
    SubjectRegistry.setActive(subjId);
    const subj = activeSubject();
    if (subj) {
      if (typeof PodcastPlayer !== 'undefined' && PodcastPlayer.stop) PodcastPlayer.stop();
      state.exSection = 'all';
      state.exDiff = 'Alle';
      state.exTag = 'Alle';
      state.csCategory = 'all';
      state.csSearch = '';
      state.activeLectureId = null;
      state.klausurLevel = 'all';
      const groups = safeSubjList(subj, 'getExamGroups');
      state.activeExamGroup = groups.length ? groups[0].id : null;
      const sheets = safeSubjList(subj, 'getSheets');
      state.activeSheetId = sheets.length ? sheets[0].id : null;
      const projects = safeSubjList(subj, 'getProjects');
      state.activeProjectId = projects.length ? projects[0].id : null;

      const glossScope = document.getElementById('gloss-scope-select');
      if (glossScope) glossScope.value = 'current';

      renderSubjectSwitcher();
      applySubjectLabels();
      updateGlobalBadges();
    }
  } else {
    applySubjectLabels();
  }

  switchMainView(view || 'lectures');
}

function renderBreadcrumbBar() {
  const bar = document.getElementById('workspace-breadcrumb-bar');
  if (!bar) return;

  const view = state.mainView;
  if (OVERVIEW_VIEWS.has(view) || view === 'workspace') {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }

  const curSubj = activeSubject();
  if (!curSubj) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }

  const allSubjects = SubjectRegistry.getAll();
  const menuItems = getSubjectMenuItems(curSubj);
  const selectCls = 'bg-ide-surface border border-ide-border hover:border-ide-blue/50 rounded-lg px-2.5 py-1 text-xs font-medium text-ide-text focus:outline-none focus:border-ide-blue cursor-pointer transition max-w-[210px] truncate';

  const subjectOpts = allSubjects.map(s => {
    const label = s.shortName || s.name || s.id;
    return `<option value="${s.id}" ${s.id === curSubj.id ? 'selected' : ''}>${escapeHtml(label)}</option>`;
  }).join('');

  const viewOpts = menuItems.map(item =>
    `<option value="${item.view}" ${item.view === view ? 'selected' : ''}>${escapeHtml(item.label)}</option>`
  ).join('');

  bar.classList.remove('hidden');
  bar.innerHTML = `
    <button type="button" onclick="switchMainView('home')"
      class="px-2 py-1 rounded-lg text-ide-muted hover:text-white hover:bg-ide-elevated transition font-medium">
      Start
    </button>
    <span class="text-ide-muted/50 select-none" aria-hidden="true">/</span>
    <select aria-label="Fach wechseln" onchange="openSubjectView(this.value, state.mainView)" class="${selectCls}">
      ${subjectOpts}
    </select>
    <span class="text-ide-muted/50 select-none" aria-hidden="true">/</span>
    <select aria-label="Bereich wechseln" onchange="switchMainView(this.value)" class="${selectCls}">
      ${viewOpts}
    </select>
  `;
}

function renderSubjectSwitcher() {
  const sel = document.getElementById('subject-switcher');
  if (!sel) return;
  const all = SubjectRegistry.getAll();
  const cur = activeSubject();
  sel.innerHTML = all.map(s => {
    const label = s.name || s.shortName || s.id;
    return `<option value="${s.id}" ${cur && s.id === cur.id ? 'selected' : ''}>${escapeHtml(label)}</option>`;
  }).join('');
}

function renderGlobalSubjectBar() {
  const bar = document.getElementById('global-subject-bar');
  if (!bar) return;
  const isWorkspace = state.mainView === 'workspace';
  bar.classList.toggle('hidden', isWorkspace);
  if (isWorkspace) return;

  const allSubjects = SubjectRegistry.getAll();
  const items = [
    { id: 'all', label: 'Alle Fächer' },
    ...allSubjects.map(s => ({ id: s.id, label: s.shortName || s.name || s.id })),
  ];
  const activeFilter = state.globalSubjectFilter || 'all';

  bar.innerHTML = items.map(item => {
    const isActive = activeFilter === item.id;
    return `
      <button type="button" onclick="selectGlobalSubject('${item.id}')"
        class="px-3.5 py-1.5 rounded-full text-xs border transition whitespace-nowrap shrink-0 ${
          isActive
            ? 'bg-ide-blue text-white border-ide-blue font-semibold shadow-sm'
            : 'bg-ide-surface text-ide-muted hover:text-white hover:bg-ide-elevated border-ide-border font-medium'
        }">
        ${escapeHtml(item.label)}
      </button>`;
  }).join('');
}

function syncSoopPyramidVisibility() {
  const pyrTools = document.getElementById('soop-pyramid-tools');
  if (!pyrTools) return;
  const subj = activeSubject();
  const show = Boolean(subj && subj.id === 'soop-java');
  pyrTools.classList.toggle('hidden', !show);
}

function selectGlobalSubject(id) {
  const target = id || 'all';
  if (target === 'all') {
    state.globalSubjectFilter = 'all';
    syncSoopPyramidVisibility();
    const glossScope = document.getElementById('gloss-scope-select');
    if (glossScope) glossScope.value = 'all';
    renderGlobalSubjectBar();
    renderSectionSubtabs();
    renderSidebarAccordion();
    renderBreadcrumbBar();
    if (state.mainView === 'home') renderHomeView();
    if (state.mainView === 'glossary') renderGlossaryView();
    return;
  }
  state.globalSubjectFilter = target;
  onSubjectChange(target);
}

function applySubjectLabels() {
  const subj = activeSubject();
  if (!subj) return;
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  setTxt('nav-exams-label', subj.navLabels?.exams || 'Kurz-Tests');
  setTxt('nav-sheets-label', subj.navLabels?.sheets || 'Übungsblätter');
  setTxt('nav-projects-label', subj.navLabels?.projects || 'Schwerpunkte');
  document.getElementById('nav-info')?.classList.toggle('hidden', subj.mode !== 'code-java');

  const allowExercises = !subj.hideExercises && subj.id !== 'mci';
  const hasExams = allowExercises && safeSubjList(subj, 'getExamGroups').length > 0;
  const hasKlausuren = allowExercises && safeSubjList(subj, 'getKlausuren').length > 0;
  document.getElementById('nav-exams')?.classList.toggle('hidden', !hasExams);
  document.getElementById('nav-klausuren')?.classList.toggle('hidden', !hasKlausuren);
  document.querySelectorAll('#view-cheatsheet button[onclick*="exams"]').forEach(b => b.classList.toggle('hidden', !hasExams));
  document.querySelectorAll('#view-cheatsheet button[onclick*="klausuren"]').forEach(b => b.classList.toggle('hidden', !hasKlausuren));

  const vls = (window.LECTURES_BY_SUBJECT && window.LECTURES_BY_SUBJECT[subj.id]) || [];
  setTxt('nav-lectures-badge', String(vls.length));

  const glossAllOpt = document.getElementById('gloss-scope-all-opt');
  if (glossAllOpt) {
    const cnt = SubjectRegistry.getAll().length;
    glossAllOpt.textContent = `Alle ${cnt} Fächer`;
  }

  setTxt('cs-hero-title', subj.hero?.cheatsheetTitle || '');
  setTxt('cs-hero-sub', subj.hero?.cheatsheetSub || '');
  setTxt('ex-hero-title', subj.hero?.exercisesTitle || '');
  setTxt('ex-hero-sub', subj.hero?.exercisesSub || '');
  setTxt('exams-hero-title', subj.hero?.examsTitle || '');
  setTxt('exams-hero-sub', subj.hero?.examsSub || '');
  setTxt('kl-hero-title', subj.hero?.klausurenTitle || '');
  setTxt('kl-hero-sub', subj.hero?.klausurenSub || '');
  setTxt('sheets-hero-title', subj.hero?.sheetsTitle || '');
  setTxt('sheets-hero-sub', subj.hero?.sheetsSub || '');
  setTxt('projects-hero-title', subj.hero?.projectsTitle || '');
  setTxt('projects-hero-sub', subj.hero?.projectsSub || '');

  syncSoopPyramidVisibility();
  setTxt('sidebar-subject-pill', subj.name || '');
}

function onSubjectChange(id) {
  saveCurrentEditorCode();
  stopTimer();
  if (typeof JavaDebugger !== 'undefined' && JavaDebugger.stop) JavaDebugger.stop();
  SubjectRegistry.setActive(id);
  state.globalSubjectFilter = id;
  if (!(state.expandedSubjects instanceof Set)) {
    state.expandedSubjects = new Set();
  }
  state.expandedSubjects.add(id);
  const subj = activeSubject();
  if (!subj) return;
  if (typeof PodcastPlayer !== 'undefined' && PodcastPlayer.stop) PodcastPlayer.stop();

  state.exSection = 'all';
  state.exDiff = 'Alle';
  state.exTag = 'Alle';
  state.csCategory = 'all';
  state.csSearch = '';
  state.activeLectureId = null;
  state.klausurLevel = 'all';
  const groups = safeSubjList(subj, 'getExamGroups');
  state.activeExamGroup = groups.length ? groups[0].id : null;
  const sheets = safeSubjList(subj, 'getSheets');
  state.activeSheetId = sheets.length ? sheets[0].id : null;
  const projects = safeSubjList(subj, 'getProjects');
  state.activeProjectId = projects.length ? projects[0].id : null;

  const glossScope = document.getElementById('gloss-scope-select');
  if (glossScope) glossScope.value = 'current';

  renderSubjectSwitcher();
  applySubjectLabels();
  renderCheatsheetCards();
  updateGlobalBadges();
  renderGlobalSubjectBar();

  const nextView = state.mainView === 'workspace'
    ? 'lectures'
    : (state.mainView === 'info' && subj.mode !== 'code-java' ? 'lectures' : state.mainView);
  switchMainView(nextView);
  if (typeof SmartAssistant !== 'undefined') SmartAssistant.syncSubject();
  showToast(`Fach gewechselt: ${subj.shortName || subj.name}`, 'info');
}

function getSidebarSectionForView(view) {
  if (view === 'home' || view === 'stats' || view === 'community') return 'home';
  if (['learn', 'lectures', 'cheatsheet', 'glossary', 'pinnwand', 'studio'].includes(view)) return 'verstehen';
  if (['exercises', 'sheets', 'flashcards', 'projects'].includes(view)) return 'ueben';
  if (['exams', 'klausuren'].includes(view)) return 'pruefen';
  if (view === 'calendar') return 'calendar';
  return 'home';
}

function renderSectionSubtabs() {
  const container = document.getElementById('section-subtabs');
  if (!container) return;

  const view = state.mainView;
  if (['home', 'calendar', 'stats', 'workspace', 'learn', 'community'].includes(view)) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  const subj = activeSubject();
  const section = getSidebarSectionForView(view);
  const allowExercises = subj && !subj.hideExercises && subj.id !== 'mci';
  let tabs = [];

  if (section === 'verstehen') {
    tabs = [
      { id: 'lectures', label: 'Vorlesungen & Podcasts' },
      { id: 'cheatsheet', label: 'Spickzettel' },
      { id: 'glossary', label: 'Glossar' },
    ];
    if (subj && (subj.id === 'mathe' || subj.id === 'mci' || subj.hasPinnwand)) {
      tabs.push({ id: 'pinnwand', label: 'Projektarbeit' });
    }
    if (subj && subj.id === 'mci') {
      tabs.push({ id: 'studio', label: 'Design Studio' });
    }
  } else if (section === 'ueben') {
    if (allowExercises) {
      tabs.push({ id: 'exercises', label: 'Aufgaben' });
      if (safeSubjList(subj, 'getSheets').length > 0) tabs.push({ id: 'sheets', label: 'Übungsblätter' });
    }
    tabs.push({ id: 'flashcards', label: 'Karteikarten-Mix' });
    if (allowExercises && safeSubjList(subj, 'getProjects').length > 0) {
      tabs.push({ id: 'projects', label: subj.navLabels?.projects || 'Schwerpunkte' });
    }
  } else if (section === 'pruefen' && allowExercises) {
    const hasExams = safeSubjList(subj, 'getExamGroups').length > 0;
    const hasKlausuren = safeSubjList(subj, 'getKlausuren').length > 0;
    if (hasExams) tabs.push({ id: 'exams', label: subj.navLabels?.exams || 'Kurz-Tests' });
    if (hasKlausuren) tabs.push({ id: 'klausuren', label: 'Probeklausuren' });
  }

  if (!tabs.length) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  container.classList.remove('hidden');
  container.innerHTML = tabs.map(t => {
    const isActive = t.id === view;
    return `
      <button type="button" onclick="switchMainView('${t.id}')"
        class="px-3.5 py-2 text-xs transition border-b-2 whitespace-nowrap shrink-0 ${
          isActive
            ? 'border-ide-blue text-white font-semibold'
            : 'border-transparent text-ide-muted hover:text-white hover:border-white/20 font-medium'
        }">
        ${escapeHtml(t.label)}
      </button>`;
  }).join('');
}

function openToolsModal(tab = 'sync') {
  closeMobileDrawer();
  const modal = document.getElementById('tools-modal');
  if (!modal) {
    switchMainView(tab === 'info' ? 'info' : 'sync');
    return;
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  switchToolsTab(tab || 'sync');
}

function closeToolsModal() {
  const modal = document.getElementById('tools-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function switchToolsTab(tab) {
  const activeTab = tab === 'info' ? 'info' : 'sync';
  state.toolsTab = activeTab;
  const syncEl = document.getElementById('view-sync');
  const infoEl = document.getElementById('view-info');
  if (syncEl) syncEl.classList.toggle('hidden', activeTab !== 'sync');
  if (infoEl) infoEl.classList.toggle('hidden', activeTab !== 'info');

  const activeCls = 'px-3.5 py-2 rounded-xl text-xs font-semibold transition bg-ide-blue/15 text-white border border-ide-blue/40';
  const idleCls = 'px-3.5 py-2 rounded-xl text-xs font-medium transition text-ide-muted hover:text-white hover:bg-ide-elevated border border-transparent';

  ['sync', 'info'].forEach(t => {
    const byId = document.getElementById(`tools-tab-${t}`);
    if (byId) byId.className = t === activeTab ? activeCls : idleCls;
    document.querySelectorAll(`#tools-modal [data-tools-tab="${t}"]`).forEach(btn => {
      btn.className = t === activeTab ? activeCls : idleCls;
    });
  });

  if (activeTab === 'sync' && typeof ContentSync !== 'undefined' && ContentSync.renderSyncView) {
    ContentSync.renderSyncView();
  }
  if (activeTab === 'info') {
    renderInfoView();
  }
}

function switchMainView(view) {
  // Route sync/info into the Tools Modal when present
  if ((view === 'sync' || view === 'info') && document.getElementById('tools-modal')) {
    openToolsModal(view);
    return;
  }

  let curSubj = activeSubject();
  if (view === 'studio' && (!curSubj || curSubj.id !== 'mci')) {
    const mciSubj = SubjectRegistry.getById('mci');
    if (mciSubj) {
      SubjectRegistry.setActive('mci');
      state.globalSubjectFilter = 'mci';
      if (!(state.expandedSubjects instanceof Set)) state.expandedSubjects = new Set();
      state.expandedSubjects.add('mci');
      curSubj = activeSubject();
      renderSubjectSwitcher();
      applySubjectLabels();
      updateGlobalBadges();
    }
  } else if (view === 'pinnwand') {
    const curHasPinnwand = Boolean(curSubj && (curSubj.id === 'mathe' || curSubj.id === 'mci' || curSubj.hasPinnwand));
    if (!curHasPinnwand) {
      const matheSubj = SubjectRegistry.getById('mathe');
      if (matheSubj) {
        SubjectRegistry.setActive('mathe');
        state.globalSubjectFilter = 'mathe';
        if (!(state.expandedSubjects instanceof Set)) state.expandedSubjects = new Set();
        state.expandedSubjects.add('mathe');
        curSubj = activeSubject();
        renderSubjectSwitcher();
        applySubjectLabels();
        updateGlobalBadges();
      }
    }
  }

  if (curSubj) {
    const allowExercises = !curSubj.hideExercises && curSubj.id !== 'mci';
    const hasPinnwand = curSubj.id === 'mathe' || curSubj.id === 'mci' || Boolean(curSubj.hasPinnwand);
    const hasExams = allowExercises && safeSubjList(curSubj, 'getExamGroups').length > 0;
    const hasKlausuren = allowExercises && safeSubjList(curSubj, 'getKlausuren').length > 0;
    const hasSheets = allowExercises && safeSubjList(curSubj, 'getSheets').length > 0;
    const hasProjects = allowExercises && safeSubjList(curSubj, 'getProjects').length > 0;

    if (!allowExercises && ['exercises', 'sheets', 'exams', 'klausuren', 'projects'].includes(view)) {
      view = hasPinnwand ? 'pinnwand' : 'lectures';
    } else {
      if (view === 'exams' && !hasExams) {
        view = hasKlausuren ? 'klausuren' : 'exercises';
      }
      if (view === 'klausuren' && !hasKlausuren) {
        view = hasExams ? 'exams' : 'exercises';
      }
      if (view === 'sheets' && !hasSheets) {
        view = 'exercises';
      }
      if (view === 'projects' && !hasProjects) {
        view = 'exercises';
      }
    }
  }
  if (state.mainView === 'workspace' && view !== 'workspace') {
    saveCurrentEditorCode();
    stopTimer();
  }
  state.mainView = view;

  if (curSubj && RESUMABLE_VIEWS.has(view)) {
    saveLastVisited(curSubj.id, view);
    if (!(state.expandedSubjects instanceof Set)) state.expandedSubjects = new Set();
    state.expandedSubjects.add(curSubj.id);
  }

  if (view !== 'lectures' && typeof PodcastPlayer !== 'undefined' && PodcastPlayer.stop) PodcastPlayer.stop();
  closeMobileDrawer();

  const isHome = view === 'home';
  const isWorkspace = view === 'workspace';

  // Keep sidebar visible on desktop for all non-workspace views; collapse cleanly in workspace
  const sidebarEl = document.getElementById('app-sidebar');
  if (sidebarEl) {
    sidebarEl.classList.toggle('hidden', isWorkspace);
    sidebarEl.classList.toggle('xl:flex', !isWorkspace);
    sidebarEl.classList.toggle('xl:hidden', isWorkspace);
  }

  const drawerBtn = document.getElementById('btn-drawer-toggle');
  if (drawerBtn) {
    drawerBtn.classList.toggle('hidden', isWorkspace);
    drawerBtn.classList.toggle('flex', !isWorkspace);
  }
  const subjWrap = document.getElementById('header-subject-wrap');
  if (subjWrap) {
    const hasBreadcrumb = Boolean(document.getElementById('workspace-breadcrumb-bar'));
    const hideSubjWrap = hasBreadcrumb || isHome || isWorkspace;
    subjWrap.classList.toggle('hidden', hideSubjWrap);
    subjWrap.classList.toggle('flex', !hideSubjWrap);
  }
  const explainBtn = document.getElementById('btn-explain-mode');
  if (explainBtn) {
    explainBtn.classList.toggle('hidden', isHome);
    explainBtn.classList.toggle('flex', !isHome);
  }
  document.getElementById('global-back-bar')?.classList.add('hidden');

  ['home', 'learn', 'cheatsheet', 'lectures', 'flashcards', 'glossary', 'exercises', 'exams', 'klausuren', 'sheets', 'projects', 'pinnwand', 'studio', 'calendar', 'stats', 'workspace', 'evaexam', 'community'].forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.toggle('hidden', v !== view);
  });

  const navHighlightView = isWorkspace ? state.returnView : view;
  const activeSection = getSidebarSectionForView(navHighlightView);
  const activeCls = 'w-full px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2.5 shrink-0 bg-ide-blue/15 text-white border border-ide-blue/40';
  const idleCls = 'w-full px-3 py-2 rounded-xl text-xs font-medium transition flex items-center gap-2.5 shrink-0 text-ide-muted hover:text-white hover:bg-ide-elevated border border-transparent';

  // Top overview buttons in collapsible sidebar
  ['home', 'learn', 'flashcards', 'calendar', 'stats', 'evaexam', 'pinnwand', 'studio', 'community'].forEach(v => {
    const btn = document.getElementById(`nav-${v}`);
    if (btn) btn.className = navHighlightView === v ? activeCls : idleCls;
  });

  // Legacy section nav buttons (if present)
  ['verstehen', 'ueben', 'pruefen'].forEach(sec => {
    const btn = document.getElementById(`nav-${sec}`);
    if (btn) btn.className = activeSection === sec ? activeCls : idleCls;
  });

  // Mobile bottom nav highlight (supports both new 4-item and legacy IDs)
  const mobileMap = [
    ['mnav-home', navHighlightView === 'home'],
    ['mnav-verstehen', activeSection === 'verstehen'],
    ['mnav-ueben', activeSection === 'ueben'],
    ['mnav-pruefen', activeSection === 'pruefen'],
    ['mnav-calendar', navHighlightView === 'calendar'],
    ['mnav-stats', navHighlightView === 'stats'],
    ['mnav-lectures', navHighlightView === 'lectures'],
    ['mnav-exercises', navHighlightView === 'exercises'],
    ['mnav-flashcards', navHighlightView === 'flashcards'],
    ['mnav-klausuren', navHighlightView === 'klausuren'],
  ];
  mobileMap.forEach(([id, isAct]) => {
    const mb = document.getElementById(id);
    if (mb) mb.className = isAct
      ? 'flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-ide-blue'
      : 'flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-ide-muted';
  });

  syncSoopPyramidVisibility();
  renderSidebarAccordion();
  renderBreadcrumbBar();
  renderGlobalSubjectBar();
  renderSectionSubtabs();

  if (view === 'home') renderHomeView();
  if (view === 'learn' && typeof DeepLearningEngine !== 'undefined' && typeof DeepLearningEngine.render === 'function') {
    DeepLearningEngine.render(null, curSubj ? curSubj.id : null);
  }
  if (view === 'cheatsheet') renderCheatsheetCards();
  if (view === 'lectures') renderLecturesView();
  if (view === 'flashcards' && typeof FlashcardsHub !== 'undefined') FlashcardsHub.render();
  if (view === 'glossary') renderGlossaryView();
  if (view === 'exercises') renderExercisesView();
  if (view === 'exams') renderExamsView();
  if (view === 'klausuren') renderKlausurenView();
  if (view === 'sheets') renderSheetsView();
  if (view === 'projects') renderProjectsView();
  if (view === 'pinnwand' && typeof MathePinnwand !== 'undefined') MathePinnwand.render('mathe-pinnwand-root', curSubj ? curSubj.id : 'mathe');
  if (view === 'studio' && typeof MciFigmaStudio !== 'undefined') MciFigmaStudio.render('mci-studio-root');
  if (view === 'evaexam' && typeof EvaExamPage !== 'undefined') {
    const selectedId = typeof EvaExamPage.getSelectedExamId === 'function' ? String(EvaExamPage.getSelectedExamId()) : '';
    if (curSubj && curSubj.id === 'egov' && !selectedId.startsWith('egov-')) {
      EvaExamPage.selectExam('egov-testat-original');
    } else if (curSubj && curSubj.id === 'gdi' && selectedId.startsWith('egov-')) {
      EvaExamPage.selectExam('original-ws26');
    }
    EvaExamPage.render('evaexam-root');
  }
  if (view === 'community' && typeof SocialHub !== 'undefined' && typeof SocialHub.renderCommunityView === 'function') {
    SocialHub.renderCommunityView();
  }
  if (view === 'workspace' && typeof JavaConsole !== 'undefined') JavaConsole.mount('panel-terminal');
  if (view === 'calendar' && typeof CalendarStats !== 'undefined') CalendarStats.renderCalendarView('calendar-root');
  if (view === 'stats' && typeof CalendarStats !== 'undefined') CalendarStats.renderStatsView('stats-root');
  if (view === 'sync' && typeof ContentSync !== 'undefined') ContentSync.renderSyncView();
  if (view === 'info') renderInfoView();

  if (typeof SocialHub !== 'undefined') {
    if (typeof SocialHub.setActiveActivity === 'function') {
      SocialHub.setActiveActivity(curSubj ? curSubj.id : '', view);
    } else if (typeof SocialHub.sendHeartbeat === 'function') {
      SocialHub.sendHeartbeat(true);
    }
  }
}

/* =========================================================================
   PYRAMID CONFIGURATORS & CHEATSHEET CARDS
   ========================================================================= */
const pyrConfig = { height: 5, align: 'center', style: 'hollow', dir: 'normal' };
let currentPyrJavaCode = '';
let activeComplexIdx = 0;
let complexPyrHeight = 5;

function setPyrConfig(key, value) { pyrConfig[key] = value; renderPyramidConfigurator(); }

function generatePyramidAscii(cfg) {
  const h = cfg.height, lines = [];
  const start = cfg.dir === 'normal' ? 1 : h, end = cfg.dir === 'normal' ? h : 1, step = cfg.dir === 'normal' ? 1 : -1;
  for (let i = start; cfg.dir === 'normal' ? i <= end : i >= end; i += step) {
    let line = (cfg.align === 'right' || cfg.align === 'center') ? ' '.repeat(h - i) : '';
    const maxStars = cfg.align === 'center' ? 2 * i - 1 : i;
    for (let j = 1; j <= maxStars; j++) line += (cfg.style === 'filled' || j === 1 || j === maxStars || i === h) ? '*' : ' ';
    lines.push(line);
  }
  return lines.join('\n');
}

function generatePyramidJava(cfg) {
  const outer = cfg.dir === 'normal' ? 'for (int i = 1; i <= hoehe; i++) {' : 'for (int i = hoehe; i >= 1; i--) {';
  const spaces = (cfg.align === 'right' || cfg.align === 'center') ? `        for (int leer = 1; leer <= hoehe - i; leer++) System.out.print(" ");\n` : '';
  const maxExpr = cfg.align === 'center' ? '2 * i - 1' : 'i';
  const inner = cfg.style === 'filled'
    ? `        for (int j = 1; j <= ${maxExpr}; j++) System.out.print("*");`
    : `        for (int j = 1; j <= ${maxExpr}; j++) {\n            if (j == 1 || j == ${maxExpr} || i == hoehe) System.out.print("*");\n            else System.out.print(" ");\n        }`;
  return `public static void pyramide(int hoehe) {\n    ${outer}\n${spaces}${inner}\n        System.out.println();\n    }\n}`;
}

function renderPyramidConfigurator() {
  [['pyr-height-group', String(pyrConfig.height)], ['pyr-align-group', pyrConfig.align], ['pyr-style-group', pyrConfig.style], ['pyr-dir-group', pyrConfig.dir]]
    .forEach(([gid, val]) => {
      document.querySelectorAll(`#${gid} .pyr-btn`).forEach(btn => {
        const active = btn.dataset.val === val;
        btn.className = active
          ? 'pyr-btn flex-1 py-1 rounded-lg text-xs font-semibold border transition bg-ide-blue/20 text-ide-blue border-ide-blue/60'
          : 'pyr-btn flex-1 py-1 rounded-lg text-xs font-semibold border transition bg-ide-surface text-ide-muted border-ide-border hover:text-white';
      });
    });
  currentPyrJavaCode = formatJavaForDisplay(generatePyramidJava(pyrConfig));
  document.getElementById('pyr-ascii-output').textContent = generatePyramidAscii(pyrConfig);
  document.getElementById('pyr-java-code').innerHTML = highlightJava(currentPyrJavaCode);
  const labels = { left: 'Links', right: 'Rechts', center: 'Zentriert', filled: 'Befüllt', hollow: 'Hohl', normal: 'Normal', inverted: 'Verkehrt' };
  document.getElementById('pyr-summary-badge').textContent = `h=${pyrConfig.height} · ${labels[pyrConfig.align]} · ${labels[pyrConfig.style]} · ${labels[pyrConfig.dir]}`;
}

function copyPyramidCode() { copyTextToClipboard(currentPyrJavaCode, 'Pyramiden-Code kopiert!'); }
function selectComplexPyramid(idx) { activeComplexIdx = idx; renderComplexPyramids(); }
function setComplexPyrHeight(val) {
  complexPyrHeight = Math.max(3, Math.min(14, parseInt(val, 10) || 5));
  document.getElementById('complex-pyr-height-val').textContent = complexPyrHeight;
  renderComplexPyramids();
}

function renderComplexPyramids() {
  document.getElementById('complex-pyr-tabs').innerHTML = COMPLEX_PYRAMIDS.map((item, idx) => `
    <button onclick="selectComplexPyramid(${idx})" class="px-3 py-1 rounded-lg text-xs font-semibold border transition ${
      idx === activeComplexIdx ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'bg-ide-surface text-ide-muted border-ide-border hover:text-white'
    }">${escapeHtml(item.label)}</button>
  `).join('');
  const cur = COMPLEX_PYRAMIDS[activeComplexIdx];
  document.getElementById('complex-pyr-formula').innerHTML = cur.formulaHtml;
  document.getElementById('complex-pyr-ascii').textContent = cur.generate(complexPyrHeight);
  document.getElementById('complex-pyr-code').innerHTML = highlightJava(formatJavaForDisplay(cur.code));
}

function copyComplexPyramidCode() { copyTextToClipboard(formatJavaForDisplay(COMPLEX_PYRAMIDS[activeComplexIdx].code), 'Code kopiert!'); }

function setCheatsheetCategory(cat) { state.csCategory = cat; renderCheatsheetCards(); }
function setCheatsheetSearch(q) { state.csSearch = q; renderCheatsheetCards(); }

function renderCheatsheetCards() {
  const subj = activeSubject();
  if (!subj) return;
  const allCards = (typeof CheatsheetEnhancer !== 'undefined')
    ? CheatsheetEnhancer.getCardsForSubject(subj)
    : safeSubjList(subj, 'getCheatsheetCards');
  const badgeStyles = {
    purple: 'bg-ide-purple/15 text-ide-purple border-ide-purple/30',
    blue: 'bg-ide-blue/15 text-ide-blue border-ide-blue/30',
    green: 'bg-ide-green/15 text-ide-green border-ide-green/30',
    yellow: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30',
    red: 'bg-ide-red/15 text-ide-red border-ide-red/30',
  };

  const curCat = state.csCategory || 'all';
  const curSearch = (state.csSearch || '').trim().toLowerCase();
  const cats = (typeof CheatsheetEnhancer !== 'undefined') ? CheatsheetEnhancer.getCategories(allCards) : [];

  const ctrlEl = document.getElementById('cheatsheet-controls');
  if (ctrlEl) {
    ctrlEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1.5">
          <button onclick="setCheatsheetCategory('all')" class="px-3 py-1 rounded-xl text-xs font-bold border transition ${
            curCat === 'all' ? 'bg-ide-blue text-[#0b0816] border-ide-blue' : 'bg-ide-surface text-ide-muted hover:text-white border-ide-border'
          }">Alle (${allCards.length})</button>
          ${cats.map(c => `
            <button onclick="setCheatsheetCategory('${escapeHtml(c.name)}')" class="px-3 py-1 rounded-xl text-xs font-semibold border transition ${
              curCat === c.name ? 'bg-ide-purple text-[#0b0816] border-ide-purple font-bold' : 'bg-ide-surface text-ide-muted hover:text-white border-ide-border'
            }">${escapeHtml(c.name)} (${c.count})</button>`).join('')}
        </div>
        <input type="text" value="${escapeHtml(state.csSearch || '')}" oninput="setCheatsheetSearch(this.value)" placeholder="🔍 Spickzettel durchsuchen..."
          class="w-full sm:w-60 bg-ide-surface border border-ide-border rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-ide-blue" />
      </div>`;
  }

  const filtered = allCards.map((c, idx) => ({ ...c, _idx: idx })).filter(c => {
    const okCat = curCat === 'all' || c.category === curCat;
    const okQ = !curSearch || `${c.title} ${c.badge} ${c.category} ${c.code}`.toLowerCase().includes(curSearch);
    return okCat && okQ;
  });

  const renderCard = (card) => `
    <article class="${card.fullWidth ? 'lg:col-span-2' : ''} rounded-2xl bg-ide-surface border border-ide-border overflow-hidden flex flex-col">
      <div class="px-5 py-3 border-b border-ide-border bg-ide-elevated/50 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold border shrink-0 ${badgeStyles[card.badgeColor] || badgeStyles.blue}">${card.badge}</span>
          <h3 class="text-sm font-bold text-white truncate">${escapeHtml(card.title)}</h3>
        </div>
        <button onclick="copyCheatsheetCard(${card._idx})" class="px-2.5 py-1 rounded-lg bg-ide-hover hover:bg-ide-border text-[11px] font-semibold border border-ide-border transition shrink-0">📋</button>
      </div>
      <div class="p-4 flex-1 flex flex-col">
        ${card.htmlBefore || ''}
        ${renderFormattedCodeBlock(card.code, subj.mode === 'code-java')}
      </div>
    </article>`;

  const box = document.getElementById('cheatsheet-cards');
  if (!filtered.length) {
    box.innerHTML = `<div class="rounded-2xl bg-ide-surface border border-ide-border p-6 text-center text-xs text-ide-muted">Keine passenden Spickzettel-Karten gefunden.</div>`;
    return;
  }

  if (curCat === 'all' && cats.length > 1) {
    const grouped = new Map();
    filtered.forEach(c => {
      if (!grouped.has(c.category)) grouped.set(c.category, []);
      grouped.get(c.category).push(c);
    });
    box.innerHTML = Array.from(grouped.entries()).map(([catName, items]) => `
      <div class="space-y-3">
        <div class="flex items-center gap-2 px-1">
          <h3 class="text-sm font-extrabold text-ide-blue tracking-tight">${escapeHtml(catName)}</h3>
          <span class="text-[11px] font-mono text-ide-muted">(${items.length})</span>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">${items.map(renderCard).join('')}</div>
      </div>`).join('');
  } else {
    box.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">${filtered.map(renderCard).join('')}</div>`;
  }
}

function copyCheatsheetCard(idx) {
  const subj = activeSubject();
  if (!subj) return;
  const cards = (typeof CheatsheetEnhancer !== 'undefined')
    ? CheatsheetEnhancer.getCardsForSubject(subj)
    : safeSubjList(subj, 'getCheatsheetCards');
  if (cards[idx]) copyTextToClipboard(subj.mode === 'code-java' ? formatJavaForDisplay(cards[idx].code) : cards[idx].code, 'Kopiert!');
}

/* =========================================================================
   VIEW 2: ÜBUNGEN
   ========================================================================= */
function setExerciseSection(secId) { state.exSection = secId; state.exTag = 'Alle'; renderExercisesView(); }
function setExerciseDiffFilter(diff) { state.exDiff = diff; renderExercisesView(); }
function setExerciseTagFilter(tag) { state.exTag = state.exTag === tag ? 'Alle' : tag; renderExercisesView(); }

function openExercisesForTopic(subjectId, query = '') {
  const cur = activeSubject();
  if (subjectId && (!cur || cur.id !== subjectId) && SubjectRegistry.getById(subjectId)) {
    onSubjectChange(subjectId);
  }
  state.exSection = 'all';
  state.exDiff = 'Alle';
  state.exTag = 'Alle';
  state.exSearch = query || '';
  const searchEl = document.getElementById('ex-search-input') || document.getElementById('ex-search');
  if (searchEl) searchEl.value = state.exSearch;
  switchMainView('exercises');
}

function renderExercisesView() {
  const subj = activeSubject();
  if (!subj) return;
  const allEx = safeSubjList(subj, 'getExercises');
  const sections = safeSubjList(subj, 'getExerciseSections');

  document.getElementById('ex-section-tabs').innerHTML = sections.map(sec => {
    const pool = sec.id === 'all' ? allEx : allEx.filter(e => e.section === sec.id);
    const solved = pool.filter(e => state.solvedIds[e.id]).length;
    const active = state.exSection === sec.id;
    return `
      <button onclick="setExerciseSection('${sec.id}')"
        class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
          active ? 'bg-ide-purple/25 text-white border-ide-purple' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
        }">
        <span>${sec.icon}</span><span>${sec.label}</span>
        <span class="font-mono text-[10px] ${solved === pool.length && pool.length ? 'text-ide-green' : 'text-ide-muted'}">${solved}/${pool.length}</span>
      </button>`;
  }).join('');

  document.getElementById('ex-diff-filters').innerHTML = ['Alle', 'Leicht', 'Mittel', 'Schwer'].map(d => `
    <button onclick="setExerciseDiffFilter('${d}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
      state.exDiff === d ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
    }">${d}</button>
  `).join('');

  // Collect top tags from current section pool
  const sectionPool = state.exSection === 'all' ? allEx : allEx.filter(e => e.section === state.exSection);
  const tagCounts = new Map();
  sectionPool.forEach(e => (e.tags || []).forEach(t => tagCounts.set(t, (tagCounts.get(t) || 0) + 1)));
  const topTags = Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 14);
  const tagContainer = document.getElementById('ex-tag-filters');
  if (tagContainer) {
    tagContainer.innerHTML = `<span class="text-[11px] text-ide-muted self-center mr-1">Tags:</span>` +
      `<button onclick="setExerciseTagFilter('Alle')" class="px-2 py-0.5 rounded-lg text-[11px] border transition ${state.exTag === 'Alle' ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60 font-semibold' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'}">Alle</button>` +
      topTags.map(([t, cnt]) => `
        <button onclick="setExerciseTagFilter('${t.replace(/'/g, "\\'")}')" class="px-2 py-0.5 rounded-lg text-[11px] border transition ${
          state.exTag === t ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60 font-semibold' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
        }">#${escapeHtml(t)} <span class="opacity-60 font-mono text-[10px]">${cnt}</span></button>`).join('');
  }

  const searchEl = document.getElementById('ex-search-input') || document.getElementById('ex-search');
  const q = (searchEl ? searchEl.value : (state.exSearch || '')).trim().toLowerCase();
  const filtered = allEx.filter(e =>
    (state.exSection === 'all' || e.section === state.exSection) &&
    (state.exDiff === 'Alle' || e.difficulty === state.exDiff) &&
    (state.exTag === 'Alle' || (e.tags || []).includes(state.exTag)) &&
    (!q || e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || (e.tags || []).some(t => t.toLowerCase().includes(q)))
  );

  const solvedInFilter = filtered.filter(e => state.solvedIds[e.id]).length;
  document.getElementById('ex-progress-text').textContent = `${solvedInFilter} / ${filtered.length}`;
  document.getElementById('ex-progress-bar').style.width = filtered.length ? `${Math.round((solvedInFilter / filtered.length) * 100)}%` : '0%';

  const diffBadge = {
    Leicht: 'bg-ide-green/15 text-ide-green border-ide-green/30',
    Mittel: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30',
    Schwer: 'bg-ide-red/15 text-ide-red border-ide-red/30',
  };

  state._lastFilteredExercises = filtered;
  const grid = document.getElementById('exercises-grid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-10 text-sm text-ide-muted">Keine Aufgaben für diese Filter gefunden.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((ex, idx) => {
    const solved = Boolean(state.solvedIds[ex.id]);
    const tagsHtml = (ex.tags || []).slice(0, 3).map(t => `<span class="px-1.5 py-0.5 rounded bg-ide-bg border border-ide-border text-[10px] text-ide-muted">#${escapeHtml(t)}</span>`).join('');
    return `
      <div class="rounded-2xl bg-ide-surface border ${solved ? 'border-ide-green/50' : 'border-ide-border hover:border-ide-purple/60'} transition p-4 flex flex-col justify-between gap-3">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${diffBadge[ex.difficulty] || diffBadge.Mittel}">${ex.difficulty}</span>
            ${solved ? '<span class="text-[11px] font-mono font-bold text-ide-green">✓ Gelöst</span>' : `<span class="text-[10px] font-mono text-ide-muted">${escapeHtml(ex.section || '')}</span>`}
          </div>
          <h3 class="text-sm font-bold text-white leading-snug">${escapeHtml(ex.title)}</h3>
          <p class="text-xs text-ide-muted line-clamp-2 leading-relaxed">${escapeHtml(ex.description)}</p>
          ${tagsHtml ? `<div class="flex flex-wrap gap-1 pt-0.5">${tagsHtml}</div>` : ''}
        </div>
        <div class="pt-2.5 border-t border-ide-border flex items-center justify-between gap-2">
          <code class="text-[11px] font-mono text-ide-blue truncate">${escapeHtml(ex.methodName || (ex.qType === 'mc' ? 'Multiple-Choice' : (ex.qType === 'text' ? 'Freitext' : ex.className)))}</code>
          <button onclick="openExerciseFromFiltered(${idx})" class="shrink-0 px-3 py-1 rounded-lg bg-ide-purple/20 hover:bg-ide-purple text-ide-purple hover:text-ide-bg border border-ide-purple/40 text-xs font-bold transition">${solved ? 'Nochmal' : 'Starten →'}</button>
        </div>
      </div>`;
  }).join('');
}

function openExerciseFromFiltered(idx) {
  openSingleTaskWorkspace('exercises', state._lastFilteredExercises, idx, `${activeSubject().name} · Übung`);
}

/* =========================================================================
   VIEW 3: PROBE-TESTATE / CHECKS
   ========================================================================= */
function getConfiguredMinutes(kind, defaultMin) {
  const key = kind === 'exam' ? 'testatMinutes' : 'klausurMinutes';
  const fb = kind === 'exam' ? 25 : (defaultMin || 60);
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getSetting) {
    const val = ProfileEngine.getSetting(key, fb);
    if (typeof val === 'number' && !isNaN(val)) return val;
  }
  return fb;
}

function setConfiguredMinutes(kind, minutes) {
  const key = kind === 'exam' ? 'testatMinutes' : 'klausurMinutes';
  let val = parseInt(minutes, 10);
  if (isNaN(val) || val < 0) val = kind === 'exam' ? 25 : 60;
  if (val > 180) val = 180;
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.setSetting) {
    ProfileEngine.setSetting(key, val);
  }
  if (kind === 'exam') renderExamsView();
  else renderKlausurenView();
  showToast(val === 0 ? '⏱ Zeitlimit: ∞ Ohne Limit (Stoppuhr)' : `⏱ Zeitlimit auf ${val} Min gesetzt`, 'info');
}

function renderTimerConfigBar(kind) {
  const containerId = kind === 'exam' ? 'exams-timer-config' : 'klausuren-timer-config';
  const el = document.getElementById(containerId);
  if (!el) return;
  const current = getConfiguredMinutes(kind, kind === 'exam' ? 25 : 60);
  const presets = kind === 'exam'
    ? [[15, '15 Min'], [20, '20 Min'], [25, '25 Min (Standard)'], [30, '30 Min'], [45, '45 Min'], [0, '∞ Ohne Limit']]
    : [[30, '30 Min'], [45, '45 Min'], [60, '60 Min (Standard)'], [90, '90 Min'], [120, '120 Min'], [0, '∞ Ohne Limit']];

  el.innerHTML = `
    <div class="flex items-center gap-2 text-xs">
      <span class="text-ide-blue font-bold">⏱ Zeitlimit einstellen:</span>
      <span class="text-ide-muted hidden sm:inline">${current === 0 ? 'Entspannte Stoppuhr (∞)' : `${current} Minuten`}</span>
    </div>
    <div class="flex flex-wrap items-center gap-1.5">
      ${presets.map(([val, lbl]) => `
        <button type="button" onclick="setConfiguredMinutes('${kind}', ${val})"
          class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
            current === val
              ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/60 font-bold'
              : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'
          }">${lbl}</button>`).join('')}
      <div class="flex items-center gap-1 ml-1">
        <input type="number" min="1" max="180" value="${current > 0 ? current : ''}" placeholder="Min"
          onchange="if(this.value) setConfiguredMinutes('${kind}', this.value)"
          class="w-16 bg-ide-bg border border-ide-border rounded-lg px-2 py-1 text-xs font-mono text-white text-center focus:outline-none focus:border-ide-blue" />
        <span class="text-[11px] text-ide-muted">Min</span>
      </div>
    </div>
  `;
}

function selectExamGroup(gid) { state.activeExamGroup = gid; renderExamsView(); }

function renderExamsView() {
  renderTimerConfigBar('exam');
  const subj = activeSubject();
  const groups = safeSubjList(subj, 'getExamGroups');
  if (!state.activeExamGroup || !groups.some(g => g.id === state.activeExamGroup)) {
    state.activeExamGroup = groups[0]?.id || null;
  }

  document.getElementById('exam-group-selector').innerHTML = groups.map(g => {
    const exams = safeSubjList(subj, 'getExamsByGroup', g.id);
    const passed = exams.filter(e => (state.examScores[e.id]?.bestScore ?? -1) >= 50).length;
    const active = state.activeExamGroup === g.id;
    return `
      <button onclick="selectExamGroup('${g.id}')" class="rounded-2xl p-4 text-left border transition flex flex-col justify-between gap-1.5 ${
        active ? 'bg-ide-elevated border-ide-blue' : 'bg-ide-surface border-ide-border hover:border-ide-blue/40'
      }">
        <div class="flex items-center justify-between gap-2 w-full">
          <span class="text-sm font-bold text-white">${g.icon} ${escapeHtml(g.title)}</span>
          <span class="px-2 py-0.5 rounded text-[11px] font-mono font-bold border ${passed === exams.length ? 'bg-ide-green/15 text-ide-green border-ide-green/30' : 'bg-ide-bg text-ide-blue border-ide-border'}">${passed}/${exams.length}</span>
        </div>
        <span class="text-[11px] text-ide-muted">${escapeHtml(g.subtitle)}</span>
      </button>`;
  }).join('');

  const exams = state.activeExamGroup ? safeSubjList(subj, 'getExamsByGroup', state.activeExamGroup) : [];
  const diffBadges = { green: 'bg-ide-green/15 text-ide-green border-ide-green/30', yellow: 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30', red: 'bg-ide-red/15 text-ide-red border-ide-red/30' };

  document.getElementById('exam-list-grid').innerHTML = exams.map((exam, idx) => {
    const saved = state.examScores[exam.id];
    const hist = typeof AssessmentEngine !== 'undefined' ? AssessmentEngine.getStats(exam.id) : null;
    const best = hist && typeof hist.bestScore === 'number' ? hist.bestScore : (saved && typeof saved.bestScore === 'number' ? saved.bestScore : null);
    const hasScore = best !== null;
    const passed = hasScore && best >= 50;
    const grade = hasScore && typeof AssessmentEngine !== 'undefined' ? AssessmentEngine.scoreToGermanGrade(best).grade : '';
    const attemptsStr = hist && hist.attempts ? ` · ${hist.attempts}×` : '';
    return `
      <div class="rounded-2xl bg-ide-surface border ${passed ? 'border-ide-green/40' : 'border-ide-border hover:border-ide-blue/60'} transition p-5 flex flex-col justify-between gap-4">
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2 py-0.5 rounded text-xs font-bold border ${diffBadges[exam.diffColor] || diffBadges.yellow}">#${exam.number} · ${exam.difficulty}</span>
            ${hasScore ? `<span class="font-mono text-xs font-bold ${passed ? 'text-ide-green' : 'text-ide-red'}">Best: ${best}/100${grade ? ' (' + grade + ')' : ''}${attemptsStr}</span>` : '<span class="text-[11px] font-mono text-ide-muted">Offen</span>'}
          </div>
          <h3 class="text-base font-bold text-white">${escapeHtml(exam.title)}</h3>
          <p class="text-xs text-ide-muted leading-relaxed">${escapeHtml(exam.description)}</p>
        </div>
        <div class="pt-3 border-t border-ide-border flex items-center justify-between">
          <span class="text-xs font-mono text-ide-muted">⏱ ${exam.timeMinutes}:00 Min</span>
          <button onclick="startProbeExam(${idx})" class="px-4 py-1.5 rounded-xl bg-ide-blue hover:bg-blue-400 text-ide-bg text-xs font-bold transition">${hasScore ? 'Erneut →' : 'Starten →'}</button>
        </div>
      </div>`;
  }).join('');
}

function startProbeExam(idx) {
  const exam = safeSubjList(activeSubject(), 'getExamsByGroup', state.activeExamGroup)[idx];
  if (exam) startTimedAssessment('exam', exam);
}

/* =========================================================================
   VIEW 4: PROBEKLAUSUREN
   ========================================================================= */
function setKlausurLevelFilter(lvl) { state.klausurLevel = lvl; renderKlausurenView(); }

function renderKlausurenView() {
  renderTimerConfigBar('klausur');
  updateGlobalBadges();
  const kls = safeSubjList(activeSubject(), 'getKlausuren');
  const levels = Array.from(new Set(kls.map(k => k.level))).sort((a, b) => a - b);

  document.getElementById('klausur-level-filters').innerHTML = [
    `<button onclick="setKlausurLevelFilter('all')" class="px-3 py-1 rounded-lg text-xs font-semibold border transition ${state.klausurLevel === 'all' ? 'bg-ide-orange/20 text-ide-orange border-ide-orange/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'}">Alle (${kls.length})</button>`,
    ...levels.map(l => `<button onclick="setKlausurLevelFilter(${l})" class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${state.klausurLevel === l ? 'bg-ide-orange/20 text-ide-orange border-ide-orange/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'}">Stufe ${l}</button>`)
  ].join('');

  const list = state.klausurLevel === 'all' ? kls : kls.filter(k => k.level === state.klausurLevel);
  document.getElementById('klausuren-grid').innerHTML = list.map(kl => {
    const saved = state.klausurScores[kl.id];
    const hist = typeof AssessmentEngine !== 'undefined' ? AssessmentEngine.getStats(kl.id) : null;
    const best = hist && typeof hist.bestScore === 'number' ? hist.bestScore : (saved && typeof saved.bestScore === 'number' ? saved.bestScore : null);
    const hasScore = best !== null;
    const passed = hasScore && best >= 50;
    const grade = hasScore && typeof AssessmentEngine !== 'undefined' ? AssessmentEngine.scoreToGermanGrade(best).grade : '';
    const attemptsStr = hist && hist.attempts ? ` · ${hist.attempts}×` : '';
    return `
      <div class="rounded-2xl bg-ide-surface border ${passed ? 'border-ide-green/40' : 'border-ide-border hover:border-ide-orange/60'} transition p-5 flex flex-col justify-between gap-4">
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2 py-0.5 rounded text-xs font-bold border bg-ide-orange/15 text-ide-orange border-ide-orange/30">Stufe ${kl.level}/10 · ${kl.tag}</span>
            ${hasScore ? `<span class="font-mono text-xs font-bold ${passed ? 'text-ide-green' : 'text-ide-red'}">Best: ${best}/100${grade ? ' (' + grade + ')' : ''}${attemptsStr}</span>` : '<span class="text-[11px] font-mono text-ide-muted">Offen</span>'}
          </div>
          <h3 class="text-base font-bold text-white">${escapeHtml(kl.title)}</h3>
          <p class="text-xs text-ide-muted leading-relaxed">${escapeHtml(kl.description)}</p>
        </div>
        <div class="pt-3 border-t border-ide-border flex items-center justify-between">
          <span class="text-xs font-mono text-ide-muted">⏱ ${kl.timeMinutes}:00 Min</span>
          <button onclick="startProbeklausurById('${kl.id}')" class="px-4 py-1.5 rounded-xl bg-ide-orange hover:bg-orange-400 text-ide-bg text-xs font-bold transition">${hasScore ? 'Erneut →' : 'Starten →'}</button>
        </div>
      </div>`;
  }).join('');
}

function startProbeklausurById(id) {
  const kl = safeSubjList(activeSubject(), 'getKlausuren').find(k => k.id === id);
  if (kl) startTimedAssessment('klausur', kl);
}

/* =========================================================================
   VIEW 5: ÜBUNGSBLÄTTER & VIEW 6: PROJEKTE
   ========================================================================= */
function selectSheet(id) { state.activeSheetId = id; renderSheetsView(); }

function renderSheetsView() {
  const sheets = safeSubjList(activeSubject(), 'getSheets');
  if (!sheets.length) {
    const tabsEl = document.getElementById('sheet-tabs');
    if (tabsEl) tabsEl.innerHTML = '';
    const sDrop = document.getElementById('sheet-dropdown');
    if (sDrop) sDrop.innerHTML = '';
    const hdrEl = document.getElementById('sheet-header');
    if (hdrEl) hdrEl.innerHTML = '<h3 class="text-base font-bold text-white">Keine Übungsblätter</h3><p class="text-xs text-ide-muted mt-1">Für dieses Fach sind aktuell keine Übungsblätter hinterlegt.</p>';
    const gridEl = document.getElementById('sheet-tasks-grid');
    if (gridEl) gridEl.innerHTML = '';
    return;
  }
  if (!state.activeSheetId || !sheets.some(s => s.id === state.activeSheetId)) state.activeSheetId = sheets[0]?.id;

  document.getElementById('sheet-tabs').innerHTML = sheets.map(s => {
    const solved = s.tasks.filter(t => state.solvedIds[t.id]).length;
    const active = state.activeSheetId === s.id;
    return `
      <button onclick="selectSheet('${s.id}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
        active ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/60' : 'bg-ide-surface text-ide-muted border-ide-border hover:text-white'
      }"><span>${escapeHtml(s.tabLabel)}</span><span class="font-mono text-[10px] ${solved === s.tasks.length ? 'text-ide-green' : 'text-ide-muted'}">${solved}/${s.tasks.length}</span></button>`;
  }).join('');

  const sDrop = document.getElementById('sheet-dropdown');
  if (sDrop) sDrop.innerHTML = sheets.map(s => `<option value="${s.id}" ${s.id === state.activeSheetId ? 'selected' : ''}>${escapeHtml(s.title)}</option>`).join('');
  const cur = sheets.find(s => s.id === state.activeSheetId) || sheets[0];
  document.getElementById('sheet-header').innerHTML = `<div class="flex flex-wrap items-center justify-between gap-3"><div><h3 class="text-base font-bold text-white">${escapeHtml(cur.title)}</h3><p class="text-xs text-ide-muted mt-1">${escapeHtml(cur.summary)}</p></div>${cur.pdfUrl ? `<a href="${encodeURI(cur.pdfUrl)}" target="_blank" rel="noopener" class="shrink-0 px-3 py-1.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-ide-blue transition">📄 Original-PDF öffnen ↗</a>` : ''}</div>`;

  document.getElementById('sheet-tasks-grid').innerHTML = cur.tasks.map((t, idx) => `
    <div class="rounded-2xl bg-ide-surface border ${state.solvedIds[t.id] ? 'border-ide-green/50' : 'border-ide-border hover:border-ide-blue/60'} p-4 flex flex-col justify-between gap-3">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <code class="text-xs font-mono text-ide-cyan">${escapeHtml(t.className || 'Aufgabe')}</code>
          ${state.solvedIds[t.id] ? '<span class="text-xs font-mono font-bold text-ide-green">✓ Gelöst</span>' : ''}
        </div>
        <h4 class="text-sm font-bold text-white">${escapeHtml(t.title)}</h4>
        <p class="text-xs text-ide-muted line-clamp-3">${escapeHtml(t.description)}</p>
      </div>
      <div class="pt-2.5 border-t border-ide-border flex justify-end">
        <button onclick="openSheetTask(${idx})" class="px-3.5 py-1.5 rounded-xl bg-ide-blue hover:bg-blue-400 text-ide-bg text-xs font-bold transition">Üben &amp; Musterlösung →</button>
      </div>
    </div>`).join('');
}

function openSheetTask(idx) {
  const cur = safeSubjList(activeSubject(), 'getSheets').find(s => s.id === state.activeSheetId);
  if (cur) openSingleTaskWorkspace('sheets', cur.tasks, idx, cur.title);
}

function selectProject(id) { state.activeProjectId = id; renderProjectsView(); }

function renderProjectsView() {
  const projects = safeSubjList(activeSubject(), 'getProjects');
  if (!projects.length) {
    const tabsEl = document.getElementById('project-tabs');
    if (tabsEl) tabsEl.innerHTML = '';
    const pDrop = document.getElementById('project-dropdown');
    if (pDrop) pDrop.innerHTML = '';
    const bannerEl = document.getElementById('project-banner');
    if (bannerEl) bannerEl.innerHTML = '<h3 class="text-base font-bold text-white">Keine Schwerpunkte</h3><p class="text-xs text-ide-muted mt-1">Für dieses Fach sind aktuell keine Schwerpunkte hinterlegt.</p>';
    const gridEl = document.getElementById('project-tasks-grid');
    if (gridEl) gridEl.innerHTML = '';
    return;
  }
  if (!state.activeProjectId || !projects.some(p => p.id === state.activeProjectId)) state.activeProjectId = projects[0]?.id;

  document.getElementById('project-tabs').innerHTML = projects.map(p => {
    const solved = p.tasks.filter(t => state.solvedIds[t.id]).length;
    const active = state.activeProjectId === p.id;
    return `
      <button onclick="selectProject('${p.id}')" class="rounded-2xl p-4 text-left border transition flex flex-col justify-between gap-1 ${
        active ? 'bg-ide-elevated border-ide-cyan' : 'bg-ide-surface border-ide-border hover:border-ide-cyan/40'
      }">
        <div class="flex items-center justify-between w-full">
          <span class="text-sm font-bold text-white">${escapeHtml(p.title)}</span>
          <span class="text-[11px] font-mono ${solved === p.tasks.length ? 'text-ide-green' : 'text-ide-cyan'}">${solved}/${p.tasks.length}</span>
        </div>
        <span class="text-[11px] text-ide-muted">${escapeHtml(p.subtitle)}</span>
      </button>`;
  }).join('');

  const pDrop = document.getElementById('project-dropdown');
  if (pDrop) pDrop.innerHTML = projects.map(p => `<option value="${p.id}" ${p.id === state.activeProjectId ? 'selected' : ''}>${escapeHtml(p.title)}</option>`).join('');
  const cur = projects.find(p => p.id === state.activeProjectId) || projects[0];
  document.getElementById('project-banner').innerHTML = cur.bannerHtml;
  document.getElementById('project-tasks-grid').innerHTML = cur.tasks.map((t, idx) => `
    <div class="rounded-2xl bg-ide-surface border ${state.solvedIds[t.id] ? 'border-ide-green/50' : 'border-ide-border hover:border-ide-cyan/60'} p-4 flex flex-col justify-between gap-3">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <code class="text-xs font-mono text-ide-cyan">${escapeHtml(t.className || 'Aufgabe')}</code>
          ${state.solvedIds[t.id] ? '<span class="text-xs font-mono font-bold text-ide-green">✓ Gelöst</span>' : ''}
        </div>
        <h4 class="text-sm font-bold text-white">${escapeHtml(t.title)}</h4>
        <p class="text-xs text-ide-muted line-clamp-3">${escapeHtml(t.description)}</p>
      </div>
      <div class="pt-2.5 border-t border-ide-border flex justify-end">
        <button onclick="openProjectTask(${idx})" class="px-3.5 py-1.5 rounded-xl bg-ide-cyan hover:bg-cyan-400 text-ide-bg text-xs font-bold transition">Öffnen →</button>
      </div>
    </div>`).join('');
}

function openProjectTask(idx) {
  const cur = safeSubjList(activeSubject(), 'getProjects').find(p => p.id === state.activeProjectId);
  if (cur) openSingleTaskWorkspace('projects', cur.tasks, idx, cur.title);
}

/* =========================================================================
   WORKSPACE (DUAL: JAVA CODE IDE + THEORY/EVA-EXAM QUIZ)
   ========================================================================= */
function getCurrentTaskAndKey() {
  if (state.workspaceMode === 'timed') {
    const task = state.activeTimedItem.tasks[state.activeTimedTaskIdx];
    return { task, key: `timed-${state.activeTimedItem.id}-${state.activeTimedTaskIdx}` };
  }
  const task = state.singleList[state.singleIdx];
  return { task, key: `single-${task.id}` };
}

function openSingleTaskWorkspace(returnView, list, index, categoryLabel) {
  stopTimer();
  state.workspaceMode = 'single';
  state.returnView = returnView;
  state.singleList = list;
  state.singleIdx = index;
  state.singleCategoryLabel = categoryLabel;

  document.getElementById('ws-timed-controls').classList.add('hidden');
  document.getElementById('ws-single-controls').classList.remove('hidden');
  document.getElementById('ws-task-tabs').classList.add('hidden');
  document.getElementById('btn-show-report')?.classList.add('hidden');
  document.getElementById('ws-all-touched-banner')?.classList.add('hidden');

  switchMainView('workspace');
  loadCurrentTaskIntoWorkspace();
  clearTerminal();
}

function startTimedAssessment(kind, item) {
  state.workspaceMode = 'timed';
  state.timedKind = kind;
  state.returnView = kind === 'exam' ? 'exams' : 'klausuren';
  state.activeTimedItem = item;
  state.activeTimedTaskIdx = 0;
  state.timedSubmitted = false;
  state.timedStatuses = {};

  if (typeof AssessmentEngine !== 'undefined') {
    AssessmentEngine.newAttemptSeed(item.id);
    AssessmentEngine.clearLastReport();
  }

  item.tasks.forEach((t, i) => {
    const key = `timed-${item.id}-${i}`;
    if (t.kind === 'theory') state.quizAnswers[key] = { selectedIdx: null, text: '' };
    else state.userCode[key] = JavaFormatter.format(t.template || '');
    state.timedStatuses[i] = 'open';
    state.solvedTaskKeys[key] = false;
  });

  stopTimer();
  const configuredMin = getConfiguredMinutes(kind, kind === 'exam' ? (item.timeMinutes || 25) : (item.timeMinutes || 60));
  state.timerUnlimited = configuredMin === 0;
  state.timerTotalSeconds = state.timerUnlimited ? 0 : configuredMin * 60;
  state.timerSeconds = state.timerTotalSeconds;
  state.timerElapsedSeconds = 0;
  state.timerRunning = true;
  updateTimerUI();
  state.timerInterval = setInterval(tickTimer, 1000);

  document.getElementById('ws-timed-controls').classList.remove('hidden');
  document.getElementById('ws-single-controls').classList.add('hidden');
  document.getElementById('ws-task-tabs').classList.remove('hidden');
  document.getElementById('btn-show-report')?.classList.add('hidden');
  document.getElementById('ws-all-touched-banner')?.classList.add('hidden');
  document.getElementById('ws-submit-btn-label').textContent = kind === 'exam' ? 'Abgeben & Auswerten' : 'Klausur abgeben';

  switchMainView('workspace');
  renderTimedTaskTabs();
  loadCurrentTaskIntoWorkspace();
  clearTerminal();
}

function navigateSingleTask(delta) {
  if (state.workspaceMode !== 'single' || !state.singleList.length) return;
  saveCurrentEditorCode();
  state.singleIdx = (state.singleIdx + delta + state.singleList.length) % state.singleList.length;
  loadCurrentTaskIntoWorkspace();
  clearTerminal();
}

function performExitWorkspace() {
  saveCurrentEditorCode();
  stopTimer();
  JavaDebugger.stop();
  document.getElementById('btn-show-report')?.classList.add('hidden');
  document.getElementById('ws-all-touched-banner')?.classList.add('hidden');
  switchMainView(state.returnView);
}

function exitWorkspace(force = false) {
  if (!force && state.mainView === 'workspace' && state.workspaceMode === 'timed' && !state.timedSubmitted) {
    document.getElementById('confirm-title').textContent = 'Laufenden Durchlauf verlassen?';
    document.getElementById('confirm-msg').textContent = 'Die Zeit läuft noch und dein Versuch wurde noch nicht abgegeben. Möchtest du wirklich abbrechen und zur Übersicht zurückkehren?';
    const okBtn = document.getElementById('confirm-ok-btn');
    okBtn.textContent = 'Ja, verlassen';
    okBtn.onclick = () => {
      closeConfirmModal();
      performExitWorkspace();
    };
    document.getElementById('confirm-modal').classList.remove('hidden');
    return;
  }
  performExitWorkspace();
}

function updateAllTouchedBanner() {
  const banner = document.getElementById('ws-all-touched-banner');
  if (!banner) return;
  if (state.workspaceMode !== 'timed' || state.timedSubmitted || !state.activeTimedItem) {
    banner.classList.add('hidden');
    return;
  }
  const tasks = state.activeTimedItem.tasks || [];
  const allTouched = tasks.length > 0 && tasks.every((_, idx) => state.timedStatuses[idx] && state.timedStatuses[idx] !== 'open');
  banner.classList.toggle('hidden', !allTouched);
}

function renderTimedTaskTabs() {
  const tasks = state.activeTimedItem.tasks;
  const stMap = {
    open: { text: 'Offen', cls: 'bg-ide-hover text-ide-muted' },
    ran: { text: 'Bearbeitet', cls: 'bg-ide-blue/15 text-ide-blue' },
    passed: { text: 'Korrekt', cls: 'bg-ide-green/15 text-ide-green' },
    partial: { text: 'Teilweise', cls: 'bg-ide-yellow/15 text-ide-yellow' },
    error: { text: 'Prüfen', cls: 'bg-ide-red/15 text-ide-red' },
  };
  document.getElementById('ws-task-tabs').innerHTML = tasks.map((t, idx) => {
    const active = idx === state.activeTimedTaskIdx;
    const st = stMap[state.timedStatuses[idx] || 'open'] || stMap.open;
    return `
      <button onclick="selectTimedTask(${idx})" class="px-3 py-2 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
        active ? 'bg-ide-elevated border-ide-blue text-white' : 'bg-ide-surface border-ide-border text-ide-muted hover:text-white'
      }">
        <span class="text-xs font-bold truncate">Aufgabe ${idx + 1}</span>
        <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${st.cls}">${st.text}</span>
      </button>`;
  }).join('');
  updateAllTouchedBanner();
}

function selectTimedTask(idx) {
  saveCurrentEditorCode();
  state.activeTimedTaskIdx = idx;
  renderTimedTaskTabs();
  loadCurrentTaskIntoWorkspace();
}

function saveCurrentEditorCode() {
  if (state.mainView !== 'workspace') return;
  const { task, key } = getCurrentTaskAndKey();
  if (!task) return;
  if (task.kind === 'theory') {
    const cur = state.quizAnswers[key] || { selectedIdx: null, text: '' };
    const ta = document.getElementById('quiz-text-input');
    if (ta) cur.text = ta.value;
    state.quizAnswers[key] = cur;
  } else {
    state.userCode[key] = document.getElementById('code-editor').value;
  }
}

function updateExportButtonVisibility() {
  const { task, key } = getCurrentTaskAndKey();
  if (!task || task.kind === 'theory') return;
  const isSolved = Boolean(state.solvedTaskKeys[key]) || (state.workspaceMode === 'single' && Boolean(state.solvedIds[task.id]));
  document.getElementById('btn-export-java').classList.toggle('hidden', !isSolved);
}

function loadCurrentTaskIntoWorkspace() {
  setWorkspaceMobilePane('prompt');
  const { task, key } = getCurrentTaskAndKey();
  const isTheory = task.kind === 'theory';

  document.getElementById('ws-code-panel').classList.toggle('hidden', isTheory);
  document.getElementById('ws-quiz-panel').classList.toggle('hidden', !isTheory);
  document.getElementById('btn-load-sol').classList.toggle('hidden', isTheory);

  if (state.workspaceMode === 'timed') {
    const it = state.activeTimedItem;
    document.getElementById('ws-mode-title').textContent = it.title;
    document.getElementById('ws-mode-badge').className = 'px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 bg-ide-orange/15 text-ide-orange border border-ide-orange/30';
    document.getElementById('ws-mode-badge').textContent = state.timedKind === 'exam' ? (it.difficulty || 'Check') : `Stufe ${it.level}/10`;
    document.getElementById('ws-mode-subtitle').textContent = `${it.tasks.length} Aufgaben · 100 Punkte`;
    document.getElementById('ws-task-label').textContent = `Aufgabe ${state.activeTimedTaskIdx + 1} / ${it.tasks.length}`;
  } else {
    document.getElementById('ws-mode-title').textContent = `${state.singleCategoryLabel} (${state.singleIdx + 1}/${state.singleList.length})`;
    document.getElementById('ws-mode-badge').className = 'px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 bg-ide-purple/15 text-ide-purple border border-ide-purple/30';
    document.getElementById('ws-mode-badge').textContent = task.difficulty || 'Praxis';
    document.getElementById('ws-mode-subtitle').textContent = isTheory ? 'EVA-Exam / Theorie-Modus' : 'Java IDE · JACK-Simulator';
    document.getElementById('ws-task-label').textContent = isTheory ? (task.category || 'Theorie') : `${task.className}.java`;
  }

  document.getElementById('ws-task-title').textContent = task.title;
  document.getElementById('ws-task-desc').innerHTML = GlossaryEngine.annotateText(task.description);
  document.getElementById('ws-task-sig').innerHTML = isTheory ? escapeHtml(task.signature || '') : highlightJava(task.signature || `class ${task.className}`);
  document.getElementById('ws-task-main-req').textContent = task.mainRequirement || '';

  const hintEl = document.getElementById('ws-task-hint');
  hintEl.textContent = task.hint || 'Keine zusätzlichen Hinweise.';
  hintEl.classList.add('hidden');
  document.getElementById('ws-hint-arrow').textContent = '▾';

  // Examples (Java only)
  const exWrap = document.getElementById('ws-examples-wrap');
  const exContainer = document.getElementById('ws-task-examples');
  const visibleTests = (task.tests || []).filter(t => t.visible);
  if (!isTheory && visibleTests.length > 0) {
    exWrap.classList.remove('hidden');
    exContainer.innerHTML = visibleTests.map(t => {
      const argStr = formatArgs(t.args);
      if (task.returnType === 'void') {
        return `<div class="rounded-xl bg-ide-bg border border-ide-border p-3 font-mono text-xs"><div class="text-ide-muted mb-1">${task.methodName}(<span class="text-ide-blue">${escapeHtml(argStr)}</span>)</div><pre class="text-ide-green leading-snug overflow-x-auto whitespace-pre">${escapeHtml(t.expected)}</pre></div>`;
      }
      return `<div class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 font-mono text-xs flex justify-between gap-2"><span>${task.methodName}(<span class="text-ide-blue">${escapeHtml(argStr)}</span>)</span><span class="text-ide-green font-bold">→ ${escapeHtml(formatVal(t.expected))}</span></div>`;
    }).join('');
  } else if (!isTheory && task.harnessTests && task.harnessTests.length > 0) {
    exWrap.classList.remove('hidden');
    exContainer.innerHTML = task.harnessTests.slice(0, 3).map(h => `<div class="rounded-xl bg-ide-bg border border-ide-border px-3 py-2 font-mono text-xs text-ide-cyan">✓ ${escapeHtml(h.name)}</div>`).join('');
  } else if (!isTheory && task.mainTests && task.mainTests.length > 0) {
    exWrap.classList.remove('hidden');
    exContainer.innerHTML = task.mainTests.slice(0, 2).map(m => `<div class="rounded-xl bg-ide-bg border border-ide-border p-3 font-mono text-xs"><div class="text-ide-muted mb-1">Input: <span class="text-ide-cyan">${escapeHtml(m.stdin.replace(/\n/g, ' ↵ ') || '(leer)')}</span></div><pre class="text-ide-green whitespace-pre overflow-x-auto">${escapeHtml(m.expected)}</pre></div>`).join('');
  } else {
    exWrap.classList.add('hidden');
  }

  // Solution box
  const showSol = state.workspaceMode === 'single' || state.timedSubmitted;
  const solBox = document.getElementById('ws-solution-actions');
  const solPre = document.getElementById('ws-inline-solution');
  solPre.classList.add('hidden');
  state.activeSolutionIdx = 0;
  if (isTheory) {
    document.getElementById('ws-solution-tabs')?.classList.add('hidden');
    solPre.innerHTML = escapeHtml(`Lösung: ${task.sampleAnswer}\n\nErklärung: ${task.explanation}`);
  } else {
    renderSolutionTabsAndCode(task);
  }
  solBox.classList.toggle('hidden', !showSol);

  if (isTheory) {
    renderTheoryQuizPanel(task, key);
  } else {
    document.getElementById('ws-filename').textContent = `${task.className}.java`;
    const editor = document.getElementById('code-editor');
    const initVal = state.userCode[key] ?? JavaFormatter.format(task.template || '');
    if (typeof EditorBridge !== 'undefined') {
      EditorBridge.init();
      EditorBridge.setValue(initVal);
      requestAnimationFrame(() => { EditorBridge.refresh(); updateLineNumbers(); });
    } else {
      editor.value = initVal;
      editor.scrollTop = 0;
      requestAnimationFrame(() => updateLineNumbers());
    }
    JavaDebugger.stop();
    renderDebuggerPanel();
    switchBottomTab('terminal');
    updateEditorVisuals();
    const stdinEl = document.getElementById('stdin-input');
    if (stdinEl) stdinEl.value = getResolvedExampleStdin(task);
    updateStdinMetaBadge();
    renderStdinPresets(task);
    updateExportButtonVisibility();
  }

  const wsNotesEl = document.getElementById('ws-group-notes');
  if (wsNotesEl) {
    const showNotes = state.workspaceMode === 'single';
    wsNotesEl.classList.toggle('hidden', !showNotes);
    if (showNotes && typeof GroupNotes !== 'undefined' && typeof GroupNotes.renderInto === 'function') {
      GroupNotes.renderInto(wsNotesEl, 'task_' + task.id, task.title);
    } else if (!showNotes) {
      wsNotesEl.innerHTML = '';
    }
  }
}

function renderTheoryQuizPanel(task, key) {
  const ans = state.quizAnswers[key] || { selectedIdx: null, text: '' };
  const optsBox = document.getElementById('quiz-options-box');
  const textBox = document.getElementById('quiz-text-box');
  const fbBox = document.getElementById('quiz-feedback-box');
  fbBox.classList.add('hidden');

  if (typeof SubjectWorkspaces !== 'undefined') {
    optsBox.classList.remove('hidden');
    textBox.classList.add('hidden');
    SubjectWorkspaces.render(activeSubject()?.id, task, key, ans, {
      container: optsBox,
      onAnswerChange: (patch) => {
        state.quizAnswers[key] = { ...(state.quizAnswers[key] || {}), ...patch };
        if (state.workspaceMode === 'timed' && !state.timedSubmitted) {
          state.timedStatuses[state.activeTimedTaskIdx] = 'ran';
          renderTimedTaskTabs();
        }
      },
      onSelectOption: (origIdx) => selectQuizOption(origIdx),
    });
  } else if (task.qType === 'mc') {
    optsBox.classList.remove('hidden');
    textBox.classList.add('hidden');
    const shuf = typeof AssessmentEngine !== 'undefined'
      ? AssessmentEngine.getShuffledOptions(task, key)
      : { items: (task.options || []).map((t, i) => ({ text: t, origIdx: i, displayIdx: i, letter: String.fromCharCode(65 + i) })) };

    optsBox.innerHTML = `<div class="text-xs font-semibold text-ide-cyan mb-2">Wähle die zutreffende Antwort (Antworten gemischt):</div>` +
      shuf.items.map(it => {
        const selected = ans.selectedIdx === it.origIdx;
        return `
          <button onclick="selectQuizOption(${it.origIdx})"
            class="w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition flex items-start gap-3 ${
              selected ? 'bg-ide-blue/15 border-ide-blue text-white font-medium' : 'bg-ide-bg border-ide-border text-ide-text hover:bg-ide-hover'
            }">
            <span class="w-5 h-5 rounded-full border flex items-center justify-center text-[11px] font-mono shrink-0 mt-0.5 ${
              selected ? 'bg-ide-blue border-ide-blue text-ide-bg font-bold' : 'border-ide-muted text-ide-muted'
            }">${it.letter}</span>
            <span>${escapeHtml(it.text)}</span>
          </button>`;
      }).join('');
  } else {
    optsBox.classList.add('hidden');
    textBox.classList.remove('hidden');
    document.getElementById('quiz-text-input').value = ans.text || '';
  }

  if (state.workspaceMode === 'timed' && state.timedSubmitted) {
    const ev = evaluateTheoryTask(task, key, { allowSelfOverride: false });
    fbBox.innerHTML = ev.feedback;
    fbBox.classList.remove('hidden');
  }
}

function selectQuizOption(origIdx) {
  const { task, key } = getCurrentTaskAndKey();
  state.quizAnswers[key] = { ...(state.quizAnswers[key] || {}), selectedIdx: origIdx };
  if (state.workspaceMode === 'timed' && !state.timedSubmitted) {
    state.timedStatuses[state.activeTimedTaskIdx] = 'ran';
    renderTimedTaskTabs();
  }
  renderTheoryQuizPanel(task, key);
}

function evaluateTheoryTask(task, key, opts = {}) {
  const ans = state.quizAnswers[key] || { selectedIdx: null, text: '' };
  if (typeof AssessmentEngine !== 'undefined') {
    return AssessmentEngine.evaluateTheoryTask(task, key, ans, opts);
  }
  const ok = task.qType === 'mc'
    ? (ans.selectedIdx !== null && (task.correctIndices || []).includes(ans.selectedIdx))
    : ((ans.text || '').trim().length >= 2);
  return { passed: ok, points: ok ? 25 : 0, feedback: escapeHtml(task.explanation || '') };
}

function selfGradeSingleTask(isCorrect) {
  const { task } = getCurrentTaskAndKey();
  if (!task) return;
  if (isCorrect) {
    state.solvedIds[task.id] = true;
    persistStorage();
    showToast('✅ Selbstbewertung: Aufgabe als richtig markiert!', 'success');
  } else {
    delete state.solvedIds[task.id];
    persistStorage();
    showToast('🔁 Selbstbewertung: Aufgabe zum Wiederholen vorgemerkt.', 'info');
  }
}

function checkCurrentSingleTask() {
  saveCurrentEditorCode();
  const { task, key } = getCurrentTaskAndKey();
  if (task.kind === 'theory') {
    const ev = evaluateTheoryTask(task, key, { allowSelfOverride: state.workspaceMode === 'single' });
    const fb = document.getElementById('quiz-feedback-box');
    fb.innerHTML = ev.feedback;
    fb.classList.remove('hidden');
    if (typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent) {
      ProfileEngine.recordEvent('solve', { subjectId: activeSubject()?.id, kind: task.qType || 'text', passed: ev.passed });
    }
    if (ev.passed) {
      state.solvedIds[task.id] = true;
      persistStorage();
      showToast(`✓ Aufgabe als gelöst markiert! (${ev.points}/25 Pkt)`, 'success');
    } else if (ev.points > 0) {
      showToast(`◐ Teilpunkte (${ev.points}/25 Pkt) — prüfe die Musterlösung oder nutze Selbstbewertung.`, 'warn');
    } else {
      showToast('✗ Noch nicht richtig — schau dir die Musterlösung & Erklärung an.', 'error');
    }
    return;
  }
  checkCurrentSingleTaskJack(false);
}

/* -------------------------------------------------------------------------
   SCANNER MULTI-VALUE STDIN HELPERS & PRESETS
   ------------------------------------------------------------------------- */
function formatArgValueForStdin(v) {
  if (Array.isArray(v)) {
    if (v.length > 0 && Array.isArray(v[0])) {
      return v.map(row => (Array.isArray(row) ? row.join(' ') : String(row))).join('\n');
    }
    return v.join(' ');
  }
  return v === null || v === undefined ? '' : String(v);
}

function getResolvedExampleStdin(task) {
  if (!task) return '';
  if (typeof task.exampleStdin === 'string' && task.exampleStdin.trim() !== '') {
    return task.exampleStdin;
  }
  if (Array.isArray(task.mainTests) && task.mainTests.length > 0) {
    const first = task.mainTests.find(m => m && typeof m.stdin === 'string' && m.stdin.trim() !== '');
    if (first) return first.stdin;
  }
  if (Array.isArray(task.tests) && task.tests.length > 0) {
    const firstTest = task.tests.find(t => t && t.visible && Array.isArray(t.args) && t.args.length > 0)
      || task.tests.find(t => t && Array.isArray(t.args) && t.args.length > 0);
    if (firstTest) {
      return firstTest.args.map(formatArgValueForStdin).join('\n');
    }
  }
  return '';
}

function getStdinPresets(task) {
  if (!task) return [];
  const presets = [];
  const seen = new Set();
  const pushPreset = (label, stdin) => {
    const val = String(stdin ?? '');
    if (!val.trim() || seen.has(val)) return;
    seen.add(val);
    presets.push({ label, stdin: val });
  };

  if (Array.isArray(task.mainTests) && task.mainTests.length > 0) {
    task.mainTests.slice(0, 4).forEach((m, idx) => {
      if (m && typeof m.stdin === 'string') {
        const preview = m.stdin.trim().replace(/\s+/g, ' ');
        const short = preview.length > 14 ? preview.slice(0, 14) + '…' : preview;
        pushPreset(`Test ${idx + 1}: ${short}`, m.stdin);
      }
    });
  } else if (Array.isArray(task.tests) && task.tests.length > 0) {
    const vis = task.tests.filter(t => t && t.visible && Array.isArray(t.args) && t.args.length > 0);
    const pool = vis.length ? vis : task.tests.filter(t => t && Array.isArray(t.args) && t.args.length > 0);
    pool.slice(0, 3).forEach((t, idx) => {
      const formatted = t.args.map(formatArgValueForStdin).join('\n');
      const preview = formatted.trim().replace(/\s+/g, ' ');
      const short = preview.length > 14 ? preview.slice(0, 14) + '…' : preview;
      pushPreset(`Fall ${idx + 1}: ${short}`, formatted);
    });
  }
  if (typeof task.exampleStdin === 'string' && task.exampleStdin.trim() !== '') {
    if (presets.length === 0) pushPreset('Beispiel', task.exampleStdin);
  }
  return presets;
}

let currentStdinPresets = [];

function renderStdinPresets(task) {
  const box = document.getElementById('stdin-presets');
  if (!box) return;
  currentStdinPresets = getStdinPresets(task);
  if (currentStdinPresets.length < 2) {
    box.innerHTML = '';
    return;
  }
  box.innerHTML = currentStdinPresets.map((p, idx) => `
    <button type="button" onclick="applyStdinPreset(${idx})" title="Eingabe einfügen: ${escapeHtml(p.stdin.replace(/\n/g, ' ↵ '))}"
      class="px-2 py-0.5 rounded-md bg-ide-bg hover:bg-ide-hover border border-ide-border text-[10px] font-mono text-ide-cyan transition">
      ${escapeHtml(p.label)}
    </button>`).join('');
}

function applyStdinPreset(idx) {
  const p = currentStdinPresets[idx];
  const el = document.getElementById('stdin-input');
  if (!p || !el) return;
  el.value = p.stdin;
  updateStdinMetaBadge();
  flashStdinInput();
  const count = p.stdin.trim() ? p.stdin.trim().split(/\s+/).length : 0;
  showToast(`✅ Eingabe „${p.label}“ eingefügt (${count} ${count === 1 ? 'Wert' : 'Werte'})`, 'success');
}

function updateStdinMetaBadge() {
  const el = document.getElementById('stdin-input');
  const badge = document.getElementById('stdin-meta-badge');
  if (!el || !badge) return;
  const raw = el.value || '';
  const trimmed = raw.trim();
  if (!trimmed) {
    badge.textContent = '0 Zeilen · 0 Werte';
    badge.className = 'px-2 py-0.5 rounded-md bg-ide-bg border border-ide-border text-[10px] font-mono text-ide-muted';
    return;
  }
  const lines = raw.split(/\r?\n/).filter(l => l.trim().length > 0).length;
  const values = trimmed.split(/\s+/).length;
  badge.textContent = `${lines} ${lines === 1 ? 'Zeile' : 'Zeilen'} · ${values} ${values === 1 ? 'Wert' : 'Werte'}`;
  badge.className = 'px-2 py-0.5 rounded-md bg-ide-blue/10 border border-ide-blue/35 text-[10px] font-mono text-ide-blue font-semibold';
}

function flashStdinInput() {
  const el = document.getElementById('stdin-input');
  if (!el) return;
  el.classList.remove('stdin-flash');
  void el.offsetWidth;
  el.classList.add('stdin-flash');
  setTimeout(() => el.classList.remove('stdin-flash'), 650);
}

function generateRandomStdinLike(baseStdin) {
  const words = ['Hallo', 'Java', 'Study', 'Test', 'Informatik', 'Code', 'Alpha', 'Beta'];
  const tokens = String(baseStdin || '').split(/\r?\n/).map(line => {
    const t = line.trim();
    if (!t) return '';
    return t.split(/\s+/).map(tok => {
      if (/^-?\d+$/.test(tok)) {
        const n = parseInt(tok, 10);
        const min = n < 0 ? -20 : (n === 0 ? 0 : 1);
        const max = Math.max(12, Math.abs(n) * 2 + 5);
        return String(Math.floor(Math.random() * (max - min + 1)) + min);
      }
      if (/^-?\d+\.\d+$/.test(tok)) {
        return (Math.random() * 20 + 0.5).toFixed(2);
      }
      return words[Math.floor(Math.random() * words.length)];
    }).join(' ');
  }).filter(Boolean);
  return tokens.join('\n');
}

function fillExampleStdin() {
  const { task } = getCurrentTaskAndKey();
  const el = document.getElementById('stdin-input');
  if (!el) return;
  const presets = getStdinPresets(task).map(p => p.stdin).filter(Boolean);
  const base = presets[0] || getResolvedExampleStdin(task);
  if (!base || !base.trim()) {
    showToast('ℹ Diese Aufgabe benötigt keine Scanner-Eingabe (nutze ⚡ Tests)', 'info');
    return;
  }
  const pool = [...presets];
  for (let i = 0; i < 3; i++) {
    const rnd = generateRandomStdinLike(base);
    if (rnd && !pool.includes(rnd)) pool.push(rnd);
  }
  const cur = el.value.trim();
  const candidates = pool.filter(v => v.trim() !== cur);
  const chosen = (candidates.length ? candidates : pool)[Math.floor(Math.random() * (candidates.length ? candidates : pool).length)];
  el.value = chosen;
  updateStdinMetaBadge();
  flashStdinInput();
  const tokens = chosen.trim() ? chosen.trim().split(/\s+/).length : 0;
  showToast(`🎲 Zufalls-Beispiel eingefügt (${tokens} ${tokens === 1 ? 'Wert' : 'Werte'})`, 'success');
}

function formatArgs(args) {
  return args.map(a => Array.isArray(a) ? JSON.stringify(a) : (typeof a === 'string' ? (a.length === 1 && !/^\s$/.test(a) ? `'${a}'` : `"${a}"`) : String(a))).join(', ');
}
function formatVal(v) { return Array.isArray(v) ? JSON.stringify(v) : (typeof v === 'string' ? `"${v}"` : (v === undefined ? 'void' : String(v))); }
function toggleHint() { const el = document.getElementById('ws-task-hint'); document.getElementById('ws-hint-arrow').textContent = el.classList.toggle('hidden') ? '▾' : '▴'; }
function toggleInlineSolution() { document.getElementById('ws-inline-solution').classList.toggle('hidden'); }

function toggleWorkspacePromptBody() {
  const body = document.getElementById('ws-prompt-body');
  const lbl = document.getElementById('ws-prompt-toggle-label');
  if (!body) return;
  const hidden = body.classList.toggle('hidden');
  if (lbl) lbl.textContent = hidden ? '▸ Aufklappen' : '▾ Einklappen';
}

(function initWorkspaceSplitResizer() {
  const SPLIT_KEY = 'study_hub_ws_split_pct';
  const applyPct = (pct) => {
    const pane = document.getElementById('ws-editor-pane');
    if (!pane) return;
    if (window.innerWidth >= 1024) pane.style.flexBasis = `${pct}%`;
    else pane.style.flexBasis = '';
  };
  let saved = 56;
  try {
    const raw = parseFloat(localStorage.getItem(SPLIT_KEY));
    if (!Number.isNaN(raw) && raw >= 28 && raw <= 74) saved = raw;
  } catch (_) {}
  applyPct(saved);

  const divider = document.getElementById('ws-split-divider');
  const container = document.getElementById('ws-code-panel');
  if (!divider || !container) return;

  let dragging = false;
  divider.addEventListener('pointerdown', (e) => {
    if (window.innerWidth < 1024) return;
    dragging = true;
    divider.setPointerCapture(e.pointerId);
    document.body.style.userSelect = 'none';
  });
  divider.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width) return;
    const pct = Math.min(74, Math.max(28, ((e.clientX - rect.left) / rect.width) * 100));
    saved = Math.round(pct * 10) / 10;
    applyPct(saved);
    if (typeof EditorBridge !== 'undefined' && EditorBridge.refresh) EditorBridge.refresh();
  });
  divider.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    document.body.style.userSelect = '';
    try { localStorage.setItem(SPLIT_KEY, String(saved)); } catch (_) {}
  });
  divider.addEventListener('dblclick', () => {
    saved = 50;
    applyPct(saved);
    try { localStorage.setItem(SPLIT_KEY, '50'); } catch (_) {}
    if (typeof EditorBridge !== 'undefined' && EditorBridge.refresh) EditorBridge.refresh();
  });
  window.addEventListener('resize', () => applyPct(saved));
})();

function renderSolutionTabsAndCode(task) {
  const tabsEl = document.getElementById('ws-solution-tabs');
  const solPre = document.getElementById('ws-inline-solution');
  const list = (typeof AltSolutions !== 'undefined')
    ? AltSolutions.getSolutionsForTask(task)
    : [{ label: 'Standard', code: task.solution || '' }];
  const idx = Math.min(state.activeSolutionIdx || 0, Math.max(0, list.length - 1));
  state.activeSolutionIdx = idx;
  if (tabsEl) {
    if (list.length > 1) {
      tabsEl.classList.remove('hidden');
      tabsEl.innerHTML = list.map((s, i) => `
        <button type="button" onclick="selectSolutionVariant(${i})" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
          i === idx ? 'bg-ide-purple text-[#0d0f17] border-ide-purple font-bold' : 'bg-ide-bg text-ide-muted hover:text-white border-ide-border'
        }">${escapeHtml(s.label)}</button>`).join('') +
        `<span class="ml-auto text-[10px] text-ide-muted self-center">Alle korrekten Wege werden akzeptiert</span>`;
    } else {
      tabsEl.classList.add('hidden');
    }
  }
  if (solPre && list[idx]) {
    solPre.innerHTML = highlightJava(JavaFormatter.format(list[idx].code || ''));
  }
}

function selectSolutionVariant(idx) {
  state.activeSolutionIdx = idx;
  const { task } = getCurrentTaskAndKey();
  if (task) renderSolutionTabsAndCode(task);
}

function loadCurrentSolutionIntoEditor() {
  const { task } = getCurrentTaskAndKey();
  if (task.kind === 'theory') return;
  const list = (typeof AltSolutions !== 'undefined')
    ? AltSolutions.getSolutionsForTask(task)
    : [{ code: task.solution || '' }];
  const chosen = list[state.activeSolutionIdx || 0] || list[0];
  const val = JavaFormatter.format((chosen && chosen.code) || task.solution || '');
  if (typeof EditorBridge !== 'undefined' && EditorBridge.isActive()) EditorBridge.setValue(val);
  else document.getElementById('code-editor').value = val;
  saveCurrentEditorCode();
  updateEditorVisuals();
  showToast('Musterlösung geladen!', 'info');
}

function resetCurrentTaskCode() {
  const { task } = getCurrentTaskAndKey();
  const val = JavaFormatter.format(task.template || '');
  if (typeof EditorBridge !== 'undefined' && EditorBridge.isActive()) EditorBridge.setValue(val);
  else document.getElementById('code-editor').value = val;
  saveCurrentEditorCode();
  updateEditorVisuals();
  showToast('Vorlage wiederhergestellt', 'info');
}

function formatEditorCode() {
  const cur = (typeof EditorBridge !== 'undefined' && EditorBridge.isActive())
    ? EditorBridge.getValue()
    : document.getElementById('code-editor').value;
  const formatted = JavaFormatter.format(cur);
  if (formatted && formatted !== cur) {
    if (typeof EditorBridge !== 'undefined' && EditorBridge.isActive()) EditorBridge.setValue(formatted);
    else document.getElementById('code-editor').value = formatted;
    saveCurrentEditorCode(); updateEditorVisuals();
    showToast('Code formatiert', 'success');
  }
}

function clearTerminal() {
  if (typeof JavaConsole !== 'undefined') { JavaConsole.clear(); return; }
  const el = document.getElementById('panel-terminal');
  if (el) el.innerHTML = `<span class="text-ide-muted">Bereit. Nutze <span class="text-ide-blue font-semibold">▶ Run</span>, <span class="text-ide-orange font-semibold">🐞 Debug</span> oder <span class="text-ide-purple font-semibold">⚡ Tests</span>.</span>`;
}

/* =========================================================================
   TIMER
   ========================================================================= */
function tickTimer() {
  if (!state.timerRunning) return;
  if (state.timerUnlimited) {
    state.timerElapsedSeconds++;
    updateTimerUI();
    return;
  }
  state.timerSeconds--;
  updateTimerUI();
  if (state.timerSeconds <= 0) {
    stopTimer();
    showToast('⏱ Zeit abgelaufen — automatische Auswertung!', 'warn');
    submitTimedAssessment(true);
  }
}
function stopTimer() { state.timerRunning = false; if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; } }
function toggleTimer() {
  if (!state.timerUnlimited && state.timerSeconds <= 0) return;
  state.timerRunning = !state.timerRunning;
  if (state.timerRunning && !state.timerInterval) state.timerInterval = setInterval(tickTimer, 1000);
  updateTimerUI();
}
function updateTimerUI() {
  const el = document.getElementById('timer-display'), box = document.getElementById('timer-box'), btn = document.getElementById('timer-toggle-btn');
  if (state.timerUnlimited) {
    const m = Math.floor(state.timerElapsedSeconds / 60), s = state.timerElapsedSeconds % 60;
    el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} ∞`;
    el.className = 'text-sm font-bold text-ide-cyan';
  } else {
    const m = Math.floor(Math.max(0, state.timerSeconds) / 60), s = Math.max(0, state.timerSeconds) % 60;
    el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    el.className = state.timerSeconds < 60 ? 'text-sm font-bold text-ide-red animate-pulse' : (state.timerSeconds < 300 ? 'text-sm font-bold text-ide-yellow' : 'text-sm font-bold text-ide-text');
  }
  btn.textContent = state.timerRunning ? 'Pause' : 'Start';
  box.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl bg-ide-bg border border-ide-border font-mono';
}

/* =========================================================================
   JAVA EXECUTION, JACK EVALUATION & TIMED SUBMISSION
   ========================================================================= */
function runMainInteractive() {
  saveCurrentEditorCode();
  switchBottomTab('terminal');
  const { task, key } = getCurrentTaskAndKey();
  const code = state.userCode[key] || '';
  const stdin = document.getElementById('stdin-input').value;
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent) {
    ProfileEngine.recordEvent('code_run');
  }
  if (typeof JavaConsole !== 'undefined') {
    JavaConsole.runMain(task, code, stdin);
    return;
  }
  const term = document.getElementById('panel-terminal');

  let program;
  try { program = compileJavaProgram(code, { methodName: task.methodName, providedCode: task.providedCode }); }
  catch (err) { term.innerHTML = `<div class="text-ide-red font-bold">❌ Kompilierungsfehler:</div><div class="text-ide-red/90 mt-1">${escapeHtml(err.message)}</div>`; return; }

  if (!program.hasMain) {
    term.innerHTML = `<div class="text-ide-yellow font-bold">ℹ Keine main()-Methode vorhanden.</div><div class="text-ide-muted mt-1">Nutze <span class="text-ide-purple font-bold">⚡ Tests</span> oder <span class="text-ide-green font-bold">✅ Prüfen</span> für OOP-Klassen.</div>`;
    return;
  }

  try {
    if (typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent) {
      ProfileEngine.recordEvent('code_run');
    }
    const { stdout, scannerCount } = program.runMain(stdin);
    const warn = (task.singleScanner && scannerCount > 1) ? `<div class="mt-2 p-2 rounded bg-ide-red/15 text-ide-red">⚠ ${scannerCount} Scanner angelegt — JACK erlaubt nur 1!</div>` : '';
    term.innerHTML = `<div class="text-ide-blue font-bold mb-1.5">▶ ${escapeHtml(task.className)}.main()</div><pre class="p-3 rounded-lg bg-ide-surface border border-ide-border text-ide-text whitespace-pre overflow-x-auto">${escapeHtml(stdout || '(keine Ausgabe)')}</pre>${warn}`;
  } catch (err) {
    term.innerHTML = `<div class="text-ide-red font-bold">❌ Laufzeitfehler:</div><div class="text-ide-red/90 mt-1">${escapeHtml(err.message)}</div>`;
  }
}

function evaluateTaskFull(task, code, opts = {}) {
  if (typeof Jack2Pipeline !== 'undefined') return Jack2Pipeline.evaluate(task, code, opts);
  if (typeof Jack2Pipeline !== 'undefined') return Jack2Pipeline.evaluate(task, code, opts);
  const t0 = performance.now();
  const visibleOnly = Boolean(opts.visibleOnly);
  const res = { compileError: null, warnings: [], details: [], passedCount: 0, totalCount: 0, totalPoints: 0, visibleOnly, hiddenCount: 0, elapsedMs: 0 };
  let program;
  try { program = compileJavaProgram(code, { methodName: task.methodName, providedCode: task.providedCode }); }
  catch (err) { res.compileError = err.message; res.elapsedMs = Math.round(performance.now() - t0); return res; }

  if (task.forbidArrayList && program.usesArrayList) res.warnings.push('JACK-Verstoß: ArrayList verwendet, obwohl echte Arrays gefordert sind (-10 Pkt).');

  const allHarness = task.harnessTests || [];
  const runHarnessList = visibleOnly && allHarness.length > 2 ? allHarness.slice(0, 2) : allHarness;
  res.hiddenCount += Math.max(0, allHarness.length - runHarnessList.length);

  if (runHarnessList.length) {
    runHarnessList.forEach((ht, idx) => {
      res.totalCount++;
      try {
        const ok = Boolean(program.runHarness(ht.fn));
        if (ok) res.passedCount++;
        res.details.push({ kind: 'OOP/Test', index: idx + 1, label: ht.name, passed: ok, expected: 'true', actual: String(ok) });
      } catch (e) {
        res.details.push({ kind: 'OOP/Test', index: idx + 1, label: ht.name, passed: false, expected: 'ok', actual: e.message });
      }
    });
  }

  const allMethodTests = task.tests || [];
  let runMethodTests = allMethodTests;
  if (visibleOnly && allMethodTests.length) {
    const vis = allMethodTests.filter(t => t.visible);
    runMethodTests = vis.length ? vis : allMethodTests.slice(0, 2);
  }
  res.hiddenCount += Math.max(0, allMethodTests.length - runMethodTests.length);

  if (runMethodTests.length) {
    runMethodTests.forEach((t, idx) => {
      res.totalCount++;
      if (!program.hasTarget) { res.details.push({ kind: t.visible ? 'Sichtbar' : 'Versteckt', index: idx + 1, label: task.methodName, passed: false, expected: formatVal(t.expected), actual: 'Methode fehlt' }); return; }
      try {
        const { result, stdout } = program.runMethod(t.args);
        const passed = task.returnType === 'void' ? normalizeMultiline(stdout) === normalizeMultiline(t.expected) : deepValuesEqual(result, t.expected);
        if (passed) res.passedCount++;
        res.details.push({
          kind: t.visible ? 'Sichtbar' : 'Versteckt', index: idx + 1, label: `${task.methodName}(${formatArgs(t.args)})`,
          passed, expected: task.returnType === 'void' ? normalizeMultiline(t.expected) : formatVal(t.expected),
          actual: task.returnType === 'void' ? normalizeMultiline(stdout) : formatVal(result), multiline: task.returnType === 'void'
        });
      } catch (e) {
        res.details.push({ kind: t.visible ? 'Sichtbar' : 'Versteckt', index: idx + 1, label: `${task.methodName}(${formatArgs(t.args)})`, passed: false, expected: formatVal(t.expected), actual: e.message });
      }
    });
  }

  const allMainTests = task.mainTests || [];
  const runMainTests = visibleOnly && allMainTests.length > 2 ? allMainTests.slice(0, 2) : allMainTests;
  res.hiddenCount += Math.max(0, allMainTests.length - runMainTests.length);

  if (runMainTests.length) {
    runMainTests.forEach((mt, idx) => {
      res.totalCount++;
      if (!program.hasMain) { res.details.push({ kind: 'main()', index: idx + 1, label: 'main', passed: false, expected: mt.expected, actual: 'main() fehlt' }); return; }
      try {
        const { stdout, scannerCount } = program.runMain(mt.stdin);
        if (task.singleScanner && scannerCount > 1) res.warnings.push(`JACK-Fehler: ${scannerCount} Scanner-Instanzen angelegt.`);
        const m = matchMainOutput(stdout, mt.expected, task.returnType);
        if (m.passed) res.passedCount++;
        res.details.push({ kind: 'main()', index: idx + 1, label: `Input: ${mt.stdin.replace(/\n/g, ' ↵ ') || '(leer)'}`, passed: m.passed, expected: m.expected, actual: m.actual, multiline: String(mt.expected).includes('\n') });
      } catch (e) {
        res.details.push({ kind: 'main()', index: idx + 1, label: 'main', passed: false, expected: mt.expected, actual: e.message });
      }
    });
  }

  if (res.totalCount > 0) res.totalPoints = Math.round((res.passedCount / res.totalCount) * 25);
  if (task.forbidArrayList && program.usesArrayList) res.totalPoints = Math.max(0, res.totalPoints - 10);
  if (task.singleScanner && res.warnings.some(w => w.includes('Scanner-Instanzen'))) res.totalPoints = Math.max(0, res.totalPoints - 10);
  res.elapsedMs = Math.max(1, Math.round(performance.now() - t0));
  return res;
}

function renderEvalHtml(ev) {
  if (ev && ev.jack2 && typeof Jack2Pipeline !== 'undefined') return Jack2Pipeline.renderPipelineHtml(ev);
  const failedCount = Math.max(0, ev.totalCount - ev.passedCount);
  const allOk = !ev.compileError && failedCount === 0 && ev.totalCount > 0;
  const borderCls = allOk ? 'border-ide-green/40' : 'border-ide-red/40';
  const phaseIcons = { pass: '✓', fail: '✗', skip: '⏭', warn: '⚠' };
  const phaseColors = {
    pass: 'text-ide-green border-ide-green/35 bg-ide-green/10',
    fail: 'text-ide-red border-ide-red/35 bg-ide-red/10',
    skip: 'text-ide-muted border-ide-border bg-ide-surface',
    warn: 'text-ide-yellow border-ide-yellow/35 bg-ide-yellow/10'
  };
  const phaseBar = Array.isArray(ev.phases) && ev.phases.length ? `
    <div class="px-3 py-2 border-b border-ide-border bg-ide-surface/80 flex flex-wrap items-center gap-2 text-[11px] font-mono">
      ${ev.phases.map(p => {
        const st = p.status || (p.passed ? 'pass' : 'fail');
        const icon = phaseIcons[st] || (p.passed ? '✓' : '✗');
        const cls = phaseColors[st] || phaseColors.skip;
        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded border ${cls}" title="${escapeHtml(p.message || '')}"><span>${icon}</span><span>${escapeHtml(p.label || p.name || '')}</span></span>`;
      }).join('')}
    </div>` : '';
  const blockBar = Array.isArray(ev.blocks) && ev.blocks.length ? `
    <div class="px-3 py-1.5 border-b border-ide-border bg-ide-elevated/40 flex flex-wrap items-center gap-3 text-[11px] font-mono">
      <span class="text-ide-muted">All-or-Nothing:</span>
      ${ev.blocks.map(b => {
        const ok = Boolean(b.passed);
        const cls = ok ? 'text-ide-green' : 'text-ide-red';
        return `<span class="${cls}">${ok ? '✓' : '✗'} ${escapeHtml(b.label || b.name || '')} (${b.weight ?? 0}%)</span>`;
      }).join('')}
    </div>` : '';
  const metricBar = `
    <div class="px-3 py-2 border-b border-ide-border bg-ide-elevated/60 flex flex-wrap items-center gap-4 text-[11px] font-mono">
      <span class="text-ide-muted">Time: <strong class="text-white">${ev.elapsedMs || 1}ms</strong></span>
      <span class="text-ide-muted">Passed: <strong class="text-ide-green">${ev.passedCount}</strong></span>
      <span class="text-ide-muted">Failed: <strong class="${failedCount ? 'text-ide-red' : 'text-ide-muted'}">${failedCount}</strong></span>
      <span class="text-ide-muted">Exit Code: <strong class="${allOk ? 'text-ide-green' : 'text-ide-red'}">${allOk ? 0 : 1}</strong></span>
    </div>`;

  if (ev.compileError) {
    return `<div class="rounded-xl border border-ide-red/40 bg-ide-bg overflow-hidden">${phaseBar}${blockBar}${metricBar}<div class="p-3 text-ide-red text-xs font-mono">STDERR: ${escapeHtml(ev.compileError)}</div></div>`;
  }
  const warns = ev.warnings.map(w => `<div class="m-2 p-2 rounded bg-ide-yellow/10 border border-ide-yellow/35 text-ide-yellow text-xs">⚠ ${escapeHtml(w)}</div>`).join('');
  const rows = ev.details.map(d => `
    <div class="px-3 py-2 border-b border-ide-border/50 last:border-0 text-xs font-mono">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="${d.passed ? 'text-ide-green' : 'text-ide-red'} font-bold shrink-0">${d.passed ? '✓' : '✗'} #${d.index}</span>
          <span class="text-[10px] px-1.5 py-0.2 rounded bg-ide-surface border border-ide-border text-ide-muted shrink-0">${escapeHtml(d.kind)}</span>
          <span class="text-ide-text truncate">${escapeHtml(d.label)}</span>
        </div>
        <span class="${d.passed ? 'text-ide-green' : 'text-ide-red'} text-[11px] font-bold">${d.passed ? 'PASS' : 'FAIL'}</span>
      </div>
      ${!d.passed ? `<div class="mt-1.5 pl-5 text-[11px] text-ide-muted">expected:<span class="text-ide-green">[${escapeHtml(d.expected)}]</span> but was:<span class="text-ide-red">[${escapeHtml(d.actual)}]</span></div>` : ''}
      ${d.stdout ? `<details class="mt-1.5 pl-5 text-[11px] text-ide-muted"><summary class="cursor-pointer hover:text-white">Log</summary><pre class="mt-1 p-2 rounded bg-ide-surface border border-ide-border text-ide-text whitespace-pre-wrap">${escapeHtml(d.stdout)}</pre></details>` : ''}
    </div>`).join('');
  return `<div class="rounded-xl border ${borderCls} bg-ide-bg overflow-hidden">${phaseBar}${blockBar}${metricBar}${warns}${rows}</div>`;
}

function runVisibleMethodTests() { checkCurrentSingleTaskJack(true); }

function checkCurrentSingleTaskJack(isQuickRun = false) {
  saveCurrentEditorCode();
  switchBottomTab('terminal');
  const { task, key } = getCurrentTaskAndKey();
  const ev = evaluateTaskFull(task, state.userCode[key] || '', { visibleOnly: isQuickRun });
  const perfect = ev.totalPoints === 25 && ev.totalCount > 0;

  if (!isQuickRun) {
    if (typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent) {
      ProfileEngine.recordEvent('solve', { subjectId: activeSubject()?.id, kind: 'java', passed: perfect });
    }
    if (perfect) {
      state.solvedTaskKeys[key] = true;
      if (state.workspaceMode === 'single') { state.solvedIds[task.id] = true; persistStorage(); }
      else { state.timedStatuses[state.activeTimedTaskIdx] = 'passed'; renderTimedTaskTabs(); }
      updateExportButtonVisibility();
      showToast('🎉 25/25 Punkte! Lösung kann jetzt als .java gespeichert werden.', 'success');
    } else if (state.workspaceMode === 'timed') {
      state.timedStatuses[state.activeTimedTaskIdx] = ev.compileError ? 'error' : 'ran';
      renderTimedTaskTabs();
    }
  } else {
    if (state.workspaceMode === 'timed') {
      state.timedStatuses[state.activeTimedTaskIdx] = ev.compileError ? 'error' : (perfect && ev.hiddenCount === 0 ? 'passed' : 'ran');
      renderTimedTaskTabs();
    } else if (perfect && ev.hiddenCount === 0) {
      state.solvedTaskKeys[key] = true;
      state.solvedIds[task.id] = true;
      persistStorage();
      updateExportButtonVisibility();
      showToast('🎉 Alle sichtbaren Tests bestanden (25/25)!', 'success');
    } else if (perfect) {
      showToast(`⚡ ${ev.passedCount}/${ev.totalCount} sichtbare Tests bestanden — nutze ✅ Prüfen für alle ${ev.totalCount + ev.hiddenCount} Tests.`, 'info');
    }
  }

  const headerTitle = isQuickRun
    ? `⚡ Schnelltest (sichtbare Beispiele) · ${escapeHtml(task.title)}`
    : `🏛️ Vollprüfung (alle Tests) · ${escapeHtml(task.title)}`;
  const badgeText = isQuickRun
    ? `${ev.passedCount} / ${ev.totalCount} sichtbar`
    : `${ev.totalPoints} / 25 Pkt`;
  const hiddenNote = isQuickRun && ev.hiddenCount > 0
    ? `<div class="mt-2.5 px-3 py-2 rounded-lg bg-ide-blue/10 border border-ide-blue/30 text-[11px] text-ide-blue">ℹ ${ev.hiddenCount} weitere versteckte Tests werden bei <strong class="text-white">✅ Prüfen</strong> bzw. <strong class="text-white">Abgeben &amp; Auswerten</strong> ausgeführt.</div>`
    : '';

  const resultHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-ide-border">
      <span class="font-bold text-white">${headerTitle}</span>
      <span class="px-2 py-0.5 rounded font-bold border ${perfect ? 'bg-ide-green/15 text-ide-green border-ide-green/30' : 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30'}">${badgeText}</span>
    </div>
    ${renderEvalHtml(ev)}
    ${hiddenNote}`;
  if (typeof JavaConsole !== 'undefined' && JavaConsole.appendHtml) {
    JavaConsole.appendHtml(resultHtml);
  } else {
    document.getElementById('panel-terminal').innerHTML = resultHtml;
  }
}

function submitTimedAssessment(isAutoTimeout) {
  saveCurrentEditorCode();
  stopTimer();
  state.timedSubmitted = true;

  const item = state.activeTimedItem;
  const results = [];
  let rawSum = 0;

  item.tasks.forEach((task, idx) => {
    const key = `timed-${item.id}-${idx}`;
    if (task.kind === 'theory') {
      const ev = evaluateTheoryTask(task, key, { allowSelfOverride: false });
      rawSum += ev.points;
      state.timedStatuses[idx] = ev.points === 25 ? 'passed' : (ev.points > 0 ? 'partial' : 'error');
      results.push({ task, idx, points: ev.points, html: ev.feedback });
    } else {
      const ev = evaluateTaskFull(task, state.userCode[key] || '', { visibleOnly: false });
      rawSum += ev.totalPoints;
      state.timedStatuses[idx] = ev.totalPoints === 25 ? 'passed' : (ev.totalPoints > 0 ? 'partial' : 'error');
      if (ev.totalPoints === 25) state.solvedTaskKeys[key] = true;
      results.push({ task, idx, points: ev.totalPoints, html: renderEvalHtml(ev) });
    }
  });

  const maxRaw = item.tasks.length * 25;
  const totalScore = maxRaw > 0 ? Math.round((rawSum / maxRaw) * 100) : 0;
  const usedSec = state.timerUnlimited ? state.timerElapsedSeconds : Math.max(0, state.timerTotalSeconds - state.timerSeconds);
  const totalSec = state.timerUnlimited ? state.timerElapsedSeconds : state.timerTotalSeconds;
  const subjId = activeSubject().id;

  const topics = typeof AssessmentEngine !== 'undefined'
    ? AssessmentEngine.computeTopicBreakdown(results)
    : [];
  const weakTopics = topics.filter(t => t.pct < 80).map(t => t.topic);

  const attemptMeta = typeof AssessmentEngine !== 'undefined'
    ? AssessmentEngine.recordAttempt({
        kind: state.timedKind,
        itemId: item.id,
        subjectId: subjId,
        title: item.title,
        score: totalScore,
        usedSec,
        totalSec,
        weakTopics,
      })
    : { attemptNumber: 1, prevBest: null, bestScore: totalScore, delta: 0, isNewBest: false, gradeInfo: { grade: totalScore >= 50 ? '4,0' : '5,0', label: '', passed: totalScore >= 50 } };

  const store = state.timedKind === 'exam' ? state.examScores : state.klausurScores;
  store[item.id] = { bestScore: attemptMeta.bestScore, lastScore: totalScore, date: new Date().toISOString() };
  persistStorage();

  document.getElementById('btn-show-report')?.classList.remove('hidden');
  document.getElementById('ws-all-touched-banner')?.classList.add('hidden');
  document.getElementById('ws-submit-btn-label').textContent = 'Erneut auswerten';

  renderTimedTaskTabs();
  loadCurrentTaskIntoWorkspace();

  if (typeof AssessmentEngine !== 'undefined') {
    AssessmentEngine.renderReportModal({
      item,
      subjectId: subjId,
      totalScore,
      usedSec,
      totalSec,
      isAutoTimeout,
      results,
      attemptMeta,
      topics,
    });
  }
}

function closeJackModal() { document.getElementById('jack-modal').classList.add('hidden'); }

/* =========================================================================
   .JAVA EXPORT & CONFIRM RESET
   ========================================================================= */
function openJavaExportModal() {
  saveCurrentEditorCode();
  const { task, key } = getCurrentTaskAndKey();
  const code = state.userCode[key] || '';
  const m = code.match(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  const input = document.getElementById('export-class-name');
  input.value = m ? m[1] : task.className;
  document.getElementById('export-name-warning').classList.add('hidden');
  document.getElementById('java-export-modal').classList.remove('hidden');
  setTimeout(() => { input.focus(); input.select(); }, 40);
}
function closeJavaExportModal() { document.getElementById('java-export-modal').classList.add('hidden'); }
function confirmDownloadJavaFile() {
  const newName = document.getElementById('export-class-name').value.trim().replace(/\.java$/i, '');
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(newName)) { document.getElementById('export-name-warning').classList.remove('hidden'); return; }
  const { key } = getCurrentTaskAndKey();
  let code = state.userCode[key] || '';
  const clsMatch = code.match(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (clsMatch && clsMatch[1] !== newName) {
    code = code.replace(new RegExp(`\\bpublic\\s+class\\s+${clsMatch[1]}\\b`), `public class ${newName}`);
    code = code.replace(new RegExp(`\\b(public|private|protected)\\s+${clsMatch[1]}\\s*\\(`, 'g'), `$1 ${newName}(`);
  } else if (!clsMatch) {
    code = `public class ${newName} {\n${code}\n}\n`;
  }
  const blob = new Blob([code], { type: 'text/x-java-source;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `${newName}.java`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  closeJavaExportModal();
  showToast(`✅ ${newName}.java gespeichert!`, 'success');
}

function resetAllProgressModal() {
  document.getElementById('confirm-title').textContent = 'Gesamten Fortschritt zurücksetzen?';
  document.getElementById('confirm-msg').textContent = 'Alle gespeicherten Ergebnisse & Versuchshistorien aus allen Fächern werden gelöscht.';
  const okBtn = document.getElementById('confirm-ok-btn');
  okBtn.textContent = 'Zurücksetzen';
  okBtn.onclick = () => {
    state.examScores = {}; state.klausurScores = {}; state.solvedIds = {}; state.solvedTaskKeys = {};
    if (typeof AssessmentEngine !== 'undefined') AssessmentEngine.resetHistory();
    persistStorage(); renderExamsView(); closeConfirmModal();
    showToast('Fortschritt zurückgesetzt', 'info');
  };
  document.getElementById('confirm-modal').classList.remove('hidden');
}
function closeConfirmModal() { document.getElementById('confirm-modal').classList.add('hidden'); }

/* =========================================================================
   EDITOR, LINTER, DEBUGGER & SNIPPET REVIEW QUEUE
   ========================================================================= */
const codeEditorEl = document.getElementById('code-editor');
const lineNumbersEl = document.getElementById('editor-line-numbers');

function switchBottomTab(tab) {
  activeBottomTab = tab;
  ['terminal', 'inspect', 'problems', 'debugger'].forEach(t => {
    document.getElementById(`panel-${t}`)?.classList.toggle('hidden', t !== tab);
    const btn = document.getElementById(`btab-${t}`);
    if (btn) btn.className = t === tab
      ? 'px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition flex items-center gap-1.5 bg-ide-bg text-white border border-ide-border'
      : 'px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition flex items-center gap-1.5 text-ide-muted hover:text-white';
  });
  if (tab === 'inspect' && typeof JavaConsole !== 'undefined' && JavaConsole.renderInspectPanel) {
    JavaConsole.renderInspectPanel('panel-inspect');
  }
}

function updateCursorStatus() {
  const posEl = document.getElementById('editor-cursor-pos');
  if (!posEl) return;
  if (typeof EditorBridge !== 'undefined' && EditorBridge.isActive()) {
    const c = EditorBridge.getCursorPos();
    if (c) { posEl.textContent = `Zeile ${c.line}, Spalte ${c.col}`; return; }
  }
  if (!codeEditorEl) return;
  const pos = codeEditorEl.selectionStart || 0;
  const before = (codeEditorEl.value || '').slice(0, pos);
  const lines = before.split('\n');
  posEl.textContent = `Zeile ${lines.length}, Spalte ${lines[lines.length - 1].length + 1}`;
}

function updateLineNumbers() {
  const bps = (typeof JavaDebugger !== 'undefined' && JavaDebugger.getBreakpoints) ? JavaDebugger.getBreakpoints() : new Set();
  const dbgLine = (typeof JavaDebugger !== 'undefined' && JavaDebugger.getCurrentStep) ? (JavaDebugger.getCurrentStep()?.line || -1) : -1;
  if (typeof EditorBridge !== 'undefined' && EditorBridge.isActive()) {
    EditorBridge.refreshGutter(bps, dbgLine, currentDiagnostics || []);
    return;
  }
  if (!lineNumbersEl || !codeEditorEl) return;
  try {
    const linesCount = Math.max((codeEditorEl.value || '').split('\n').length, 16);
    const bps = (typeof JavaDebugger !== 'undefined' && JavaDebugger.getBreakpoints) ? JavaDebugger.getBreakpoints() : new Set();
    const dbgLine = (typeof JavaDebugger !== 'undefined' && JavaDebugger.getCurrentStep) ? (JavaDebugger.getCurrentStep()?.line || -1) : -1;
    const diagByLine = new Map();
    (currentDiagnostics || []).forEach(d => { const p = diagByLine.get(d.line); if (!p || d.severity === 'error') diagByLine.set(d.line, d.severity); });

    let html = '';
    for (let i = 1; i <= linesCount; i++) {
      const hasBp = bps.has(i), sev = diagByLine.get(i), isDbg = i === dbgLine;
      let rowCls = 'gutter-row';
      if (isDbg) rowCls += ' gutter-row-dbg';
      else if (sev === 'error') rowCls += ' gutter-row-err';
      else if (sev === 'warning') rowCls += ' gutter-row-warn';
      const dot = hasBp ? '<span class="bp-dot bg-ide-red"></span>'
        : (isDbg ? '<span class="bp-dot bg-ide-orange"></span>'
        : (sev === 'error' ? '<span class="bp-dot bg-ide-red/80"></span>'
        : (sev === 'warning' ? '<span class="bp-dot bg-ide-yellow/80"></span>' : '<span class="bp-dot"></span>')));
      html += `<div class="${rowCls}" onclick="toggleEditorBreakpoint(${i})">${dot}<span>${i}</span></div>`;
    }
    lineNumbersEl.innerHTML = html;
    lineNumbersEl.scrollTop = codeEditorEl.scrollTop;
  } catch (_) {}
}

function runLiveLinter() {
  const task = state.mainView === 'workspace' ? getCurrentTaskAndKey().task : null;
  if (task && task.kind === 'theory') return;
  currentDiagnostics = JavaLinter.analyze(codeEditorEl.value, task);
  const errs = currentDiagnostics.filter(d => d.severity === 'error').length;
  const warns = currentDiagnostics.filter(d => d.severity === 'warning').length;

  const eEl = document.getElementById('pill-err-count'), wEl = document.getElementById('pill-warn-count'), bEl = document.getElementById('btab-problems-badge');
  if (eEl) { eEl.textContent = `✗ ${errs}`; eEl.className = errs ? 'text-ide-red font-bold' : 'text-ide-muted'; }
  if (wEl) { wEl.textContent = `⚠ ${warns}`; wEl.className = warns ? 'text-ide-yellow font-bold' : 'text-ide-muted'; }
  if (bEl) bEl.textContent = String(errs + warns);

  const panel = document.getElementById('panel-problems');
  if (panel) {
    panel.innerHTML = currentDiagnostics.length === 0
      ? '<div class="text-ide-green">✓ Keine Fehler oder Warnungen gefunden.</div>'
      : '<div class="space-y-1.5">' + currentDiagnostics.map(d => `
          <div onclick="jumpToEditorLine(${d.line})" class="cursor-pointer px-2.5 py-1.5 rounded-lg border flex justify-between gap-2 ${
            d.severity === 'error' ? 'border-ide-red/35 bg-ide-red/10 text-ide-red' : 'border-ide-yellow/35 bg-ide-yellow/10 text-ide-yellow'
          }"><span><strong>${d.severity === 'error' ? '✗' : '⚠'}</strong> <span class="text-ide-text">${escapeHtml(d.message)}</span></span><span class="text-[11px] text-ide-muted shrink-0">Z. ${d.line}</span></div>`).join('') + '</div>';
  }
  updateLineNumbers();
}

function updateEditorVisuals() {
  updateLineNumbers();
  clearTimeout(linterTimer);
  linterTimer = setTimeout(runLiveLinter, 150);
}

function jumpToEditorLine(lineNo) {
  if (typeof EditorBridge !== 'undefined' && EditorBridge.isActive()) {
    EditorBridge.jumpToLine(lineNo);
    return;
  }
  const lines = codeEditorEl.value.split('\n');
  let offset = 0;
  for (let i = 0; i < Math.min(lineNo - 1, lines.length - 1); i++) offset += lines[i].length + 1;
  codeEditorEl.focus();
  codeEditorEl.selectionStart = codeEditorEl.selectionEnd = offset;
  codeEditorEl.scrollTop = Math.max(0, (lineNo - 4) * 24);
  lineNumbersEl.scrollTop = codeEditorEl.scrollTop;
}

function toggleEditorBreakpoint(lineNo) {
  const added = JavaDebugger.toggleBreakpoint(lineNo);
  updateLineNumbers();
  showToast(added ? `🔴 Breakpoint in Zeile ${lineNo}` : `Breakpoint in Zeile ${lineNo} entfernt`, 'info');
}

function startDebugger() {
  saveCurrentEditorCode();
  const { task, key } = getCurrentTaskAndKey();
  const res = JavaDebugger.start(state.userCode[key] || '', document.getElementById('stdin-input').value, { methodName: task.methodName, providedCode: task.providedCode, task });
  switchBottomTab('debugger');
  if (!res.ok) {
    document.getElementById('btab-debug-status').classList.add('hidden');
    document.getElementById('panel-debugger').innerHTML = `<div class="p-3 rounded bg-ide-red/10 text-ide-red">❌ ${escapeHtml(res.error)}</div>`;
    return;
  }
  document.getElementById('btab-debug-status').classList.remove('hidden');
  renderDebuggerPanel(); updateLineNumbers();
  if (res.step) jumpToEditorLine(res.step.line);
}

function debugStepOver() { const r = JavaDebugger.stepOver(); renderDebuggerPanel(r?.done); updateLineNumbers(); if (r?.step) jumpToEditorLine(r.step.line); }
function debugStepBack() { const r = JavaDebugger.stepBack(); renderDebuggerPanel(false); updateLineNumbers(); if (r?.step) jumpToEditorLine(r.step.line); }
function debugContinue() { const r = JavaDebugger.continueRun(); renderDebuggerPanel(r?.done); updateLineNumbers(); if (r?.step) jumpToEditorLine(r.step.line); }
function debugStop() { JavaDebugger.stop(); document.getElementById('btab-debug-status').classList.add('hidden'); renderDebuggerPanel(); updateLineNumbers(); }

function renderDebuggerPanel(finished = false) {
  const panel = document.getElementById('panel-debugger');
  const st = JavaDebugger.getStatus();
  if (!st.active || !st.step) {
    panel.innerHTML = '<div class="text-ide-muted">Klicke links auf eine Zeilennummer für Breakpoints und dann auf <span class="text-ide-orange font-bold">🐞 Debug</span>.</div>';
    return;
  }
  const entries = Object.entries(st.step.vars);
  const prevVars = (st.prev && st.prev.vars) ? st.prev.vars : {};
  const varsHtml = entries.length === 0 ? '<div class="text-ide-muted">Keine lokalen Variablen im Scope.</div>'
    : '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">' + entries.map(([k, v]) => {
        const valStr = Array.isArray(v) ? JSON.stringify(v) : String(v);
        const prevStr = prevVars[k] !== undefined ? (Array.isArray(prevVars[k]) ? JSON.stringify(prevVars[k]) : String(prevVars[k])) : null;
        const changed = prevStr !== null && prevStr !== valStr;
        return `
        <div class="px-2.5 py-1 rounded bg-ide-surface border ${changed ? 'border-ide-green/70 bg-ide-green/10' : 'border-ide-border'} flex justify-between gap-2">
          <span class="text-ide-cyan font-bold">${escapeHtml(k)}</span>
          <span class="${changed ? 'text-ide-green font-bold' : 'text-ide-text'} truncate">${escapeHtml(valStr)}${changed ? ' ●' : ''}</span>
        </div>`;
      }).join('') + '</div>';
  const allLines = (codeEditorEl?.value || '').split('\n');
  const ln = st.step.line;
  const ctxLines = [ln - 1, ln, ln + 1].filter(n => n >= 1 && n <= allLines.length).map(n => {
    const active = n === ln;
    return `<div class="px-2 py-0.5 flex gap-2 ${active ? 'bg-ide-orange/15 text-white font-bold' : 'text-ide-muted'}">
      <span class="w-6 text-right shrink-0 ${active ? 'text-ide-orange' : ''}">${active ? '▶' : ''}${n}</span>
      <span class="truncate">${escapeHtml(allLines[n - 1] || '')}</span>
    </div>`;
  }).join('');
  const codeLineHtml = ctxLines
    ? `<div class="rounded-lg bg-ide-surface border border-ide-border overflow-hidden text-xs font-mono">${ctxLines}</div>`
    : '';
  const bpChips = (st.breakpoints && st.breakpoints.length)
    ? `<div class="flex flex-wrap items-center gap-1.5 text-[10px] pt-1"><span class="text-ide-muted">Breakpoints:</span>${st.breakpoints.map(ln => `<button onclick="toggleEditorBreakpoint(${ln});renderDebuggerPanel();" class="px-1.5 py-0.5 rounded bg-ide-red/15 text-ide-red border border-ide-red/35 font-mono hover:bg-ide-red/25">🔴 Z.${ln} ✕</button>`).join('')}</div>`
    : '';
  panel.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-ide-border">
      <div class="flex gap-1.5">
        <button onclick="debugContinue()" class="px-2.5 py-1 rounded bg-ide-green/20 text-ide-green font-bold text-[11px]">▶ Weiter</button>
        <button onclick="debugStepOver()" class="px-2.5 py-1 rounded bg-ide-blue/20 text-ide-blue font-bold text-[11px]">↷ Step</button>
        <button onclick="debugStepBack()" class="px-2.5 py-1 rounded bg-ide-purple/20 text-ide-purple font-bold text-[11px]">↶ Zurück</button>
        <button onclick="debugStop()" class="px-2.5 py-1 rounded bg-ide-red/20 text-ide-red font-bold text-[11px]">⏹ Stopp</button>
      </div>
      <span class="text-[11px] text-ide-orange font-bold">Zeile ${st.step.line} · Schritt ${st.stepIndex + 1}/${st.totalSteps}${finished ? ' (Ende)' : ''}</span>
    </div>
    ${bpChips}
    ${codeLineHtml}
    <div class="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
      <div class="md:col-span-7">${varsHtml}</div>
      <div class="md:col-span-5"><pre class="p-2 rounded bg-ide-surface border border-ide-border text-ide-text whitespace-pre overflow-x-auto min-h-[50px]">${escapeHtml(st.step.stdout || '(keine Ausgabe)')}</pre></div>
    </div>`;
}

const AUTO_PAIRS = { '(': ')', '{': '}', '[': ']', '"': '"', "'": "'" };
const CLOSERS = new Set([')', '}', ']', '"', "'"]);

let _lastEditorLen = 0;
let _lastEditorSemis = 0;
codeEditorEl.addEventListener('input', () => {
  const val = codeEditorEl.value || '';
  const charsDelta = Math.max(0, val.length - _lastEditorLen);
  const semis = (val.match(/;/g) || []).length;
  const semicolonsDelta = Math.max(0, semis - _lastEditorSemis);
  _lastEditorLen = val.length;
  _lastEditorSemis = semis;
  if ((charsDelta > 0 || semicolonsDelta > 0) && typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent) {
    ProfileEngine.recordEvent('java_input', { charsDelta, semicolonsDelta });
  }
  saveCurrentEditorCode();
  updateEditorVisuals();
  if (state.workspaceMode === 'timed' && !state.timedSubmitted && state.timedStatuses[state.activeTimedTaskIdx] === 'open') {
    state.timedStatuses[state.activeTimedTaskIdx] = 'ran';
    renderTimedTaskTabs();
  }
});

const quizTextInputEl = document.getElementById('quiz-text-input');
if (quizTextInputEl) {
  quizTextInputEl.addEventListener('input', () => {
    saveCurrentEditorCode();
    if (state.workspaceMode === 'timed' && !state.timedSubmitted) {
      const hasVal = quizTextInputEl.value.trim().length >= 1;
      const nextSt = hasVal ? 'ran' : 'open';
      if (state.timedStatuses[state.activeTimedTaskIdx] !== nextSt) {
        state.timedStatuses[state.activeTimedTaskIdx] = nextSt;
        renderTimedTaskTabs();
      }
    }
  });
}
codeEditorEl.addEventListener('scroll', () => { lineNumbersEl.scrollTop = codeEditorEl.scrollTop; });
codeEditorEl.addEventListener('keyup', updateCursorStatus);
codeEditorEl.addEventListener('click', updateCursorStatus);
codeEditorEl.addEventListener('keydown', (e) => {
  if (JavaAutocomplete.handleKeyDown(e)) return;
  const start = codeEditorEl.selectionStart, end = codeEditorEl.selectionEnd, val = codeEditorEl.value;

  if (e.shiftKey && e.altKey && (e.key === 'F' || e.key === 'f')) { e.preventDefault(); formatEditorCode(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runMainInteractive(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key === '/') {
    e.preventDefault();
    const ls = val.lastIndexOf('\n', start - 1) + 1;
    let le = val.indexOf('\n', end); if (le === -1) le = val.length;
    const lines = val.slice(ls, le).split('\n');
    const allCom = lines.every(l => /^\s*\/\//.test(l) || !l.trim());
    const upd = lines.map(l => !l.trim() ? l : (allCom ? l.replace(/^(\s*)\/\/\s?/, '$1') : l.replace(/^(\s*)/, '$1// '))).join('\n');
    codeEditorEl.value = val.slice(0, ls) + upd + val.slice(le);
    codeEditorEl.selectionStart = ls; codeEditorEl.selectionEnd = ls + upd.length;
    saveCurrentEditorCode(); updateEditorVisuals(); return;
  }
  if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    e.preventDefault();
    const lines = val.split('\n'), cur = val.slice(0, start).split('\n').length - 1, tgt = e.key === 'ArrowUp' ? cur - 1 : cur + 1;
    if (tgt >= 0 && tgt < lines.length) {
      [lines[cur], lines[tgt]] = [lines[tgt], lines[cur]];
      codeEditorEl.value = lines.join('\n');
      let pos = 0; for (let i = 0; i < tgt; i++) pos += lines[i].length + 1;
      codeEditorEl.selectionStart = codeEditorEl.selectionEnd = pos;
      saveCurrentEditorCode(); updateEditorVisuals();
    }
    return;
  }
  if (e.key === 'Tab' && e.shiftKey) {
    e.preventDefault();
    const ls = val.lastIndexOf('\n', start - 1) + 1;
    const m = val.slice(ls).match(/^( {1,4}|\t)/);
    if (m) {
      codeEditorEl.value = val.slice(0, ls) + val.slice(ls + m[1].length);
      codeEditorEl.selectionStart = codeEditorEl.selectionEnd = Math.max(ls, start - m[1].length);
      saveCurrentEditorCode(); updateEditorVisuals();
    }
    return;
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    codeEditorEl.value = val.slice(0, start) + '    ' + val.slice(end);
    codeEditorEl.selectionStart = codeEditorEl.selectionEnd = start + 4;
    saveCurrentEditorCode(); updateEditorVisuals(); return;
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    const ls = val.lastIndexOf('\n', start - 1) + 1;
    const indent = (val.slice(ls, start).match(/^(\s*)/) || ['', ''])[1];
    if (val[start - 1] === '{' && val[end] === '}') {
      codeEditorEl.value = val.slice(0, start) + `\n${indent}    \n${indent}` + val.slice(end);
      codeEditorEl.selectionStart = codeEditorEl.selectionEnd = start + indent.length + 5;
    } else {
      const ins = `\n${indent}${val[start - 1] === '{' ? '    ' : ''}`;
      codeEditorEl.value = val.slice(0, start) + ins + val.slice(end);
      codeEditorEl.selectionStart = codeEditorEl.selectionEnd = start + ins.length;
    }
    saveCurrentEditorCode(); updateEditorVisuals(); return;
  }
  if (e.key === 'Backspace' && start === end && start > 0 && AUTO_PAIRS[val[start - 1]] === val[start]) {
    e.preventDefault();
    codeEditorEl.value = val.slice(0, start - 1) + val.slice(start + 1);
    codeEditorEl.selectionStart = codeEditorEl.selectionEnd = start - 1;
    saveCurrentEditorCode(); updateEditorVisuals(); return;
  }
  if (CLOSERS.has(e.key) && start === end && val[start] === e.key) {
    e.preventDefault(); codeEditorEl.selectionStart = codeEditorEl.selectionEnd = start + 1; return;
  }
  if (AUTO_PAIRS[e.key] && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if ((e.key === '"' || e.key === "'") && start > 0 && /[a-zA-Z0-9_]/.test(val[start - 1]) && start === end) return;
    e.preventDefault();
    const sel = val.slice(start, end);
    codeEditorEl.value = val.slice(0, start) + e.key + sel + AUTO_PAIRS[e.key] + val.slice(end);
    codeEditorEl.selectionStart = start + 1; codeEditorEl.selectionEnd = start + 1 + sel.length;
    saveCurrentEditorCode(); updateEditorVisuals();
  }
});

/* =========================================================================
   INFO & SNIPPET REVIEW QUEUE
   ========================================================================= */
function renderInfoView() {
  const builtIn = JavaAutocomplete.getBuiltInSnippets();
  const custom = JavaAutocomplete.getCustomSnippets();
  const card = (s, isCustom) => `
    <div class="rounded-xl bg-ide-bg border ${isCustom ? 'border-ide-green/40' : 'border-ide-border'} p-3 space-y-1.5">
      <div class="flex items-center justify-between">
        <code class="px-2 py-0.5 rounded bg-ide-purple/20 text-ide-purple font-mono text-xs font-bold">${escapeHtml(s.trigger)}</code>
        ${isCustom ? `<button onclick="deleteCustomSnippet('${s.id}')" class="text-[11px] text-ide-red hover:underline">Entfernen</button>` : '<span class="text-[10px] text-ide-muted">VS Code</span>'}
      </div>
      <div class="text-[11px] text-ide-muted">${escapeHtml(s.detail)}</div>
      <pre class="p-2 rounded bg-ide-surface border border-ide-border font-mono text-[11px] overflow-x-auto">${highlightJava(s.insert.replace('$0', '|'))}</pre>
    </div>`;
  document.getElementById('info-snippets-list').innerHTML = [...custom.map(s => card(s, true)), ...builtIn.map(s => card(s, false))].join('');

  document.getElementById('review-queue-count').textContent = `${snippetProposals.length} offen`;
  const qEl = document.getElementById('snippet-proposals-list');
  if (!snippetProposals.length) { qEl.innerHTML = '<div class="text-xs text-ide-muted py-6 text-center">Keine offenen Vorschläge.</div>'; return; }
  qEl.innerHTML = snippetProposals.map(p => `
    <div class="rounded-xl bg-ide-bg border border-ide-yellow/40 p-3.5 space-y-2">
      <div class="flex justify-between items-center"><code class="px-2 py-0.5 rounded bg-ide-yellow/20 text-ide-yellow font-mono text-xs font-bold">${escapeHtml(p.trigger)}</code><span class="text-[11px] text-ide-muted">${escapeHtml(p.detail)}</span></div>
      ${p.reason ? `<p class="text-[11px] text-ide-muted">${escapeHtml(p.reason)}</p>` : ''}
      <pre class="p-2 rounded bg-ide-surface border border-ide-border font-mono text-xs overflow-x-auto">${highlightJava(p.insert.replace('$0', '|'))}</pre>
      <div class="flex justify-end gap-2">
        <button onclick="rejectSnippetProposal('${p.id}')" class="px-3 py-1 rounded-lg bg-ide-red/15 text-ide-red text-xs font-bold">Ablehnen</button>
        <button onclick="approveSnippetProposal('${p.id}')" class="px-3 py-1 rounded-lg bg-ide-green text-ide-bg text-xs font-bold">Annehmen</button>
      </div>
    </div>`).join('');
}

function submitSnippetProposal() {
  const trigger = document.getElementById('prop-trigger').value.trim();
  const detail = document.getElementById('prop-detail').value.trim();
  const insert = document.getElementById('prop-code').value;
  const reason = document.getElementById('prop-reason').value.trim();
  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(trigger) || !insert.trim()) { showToast('Bitte gültiges Kürzel & Code eingeben.', 'error'); return; }
  snippetProposals.unshift({ id: 'prop-' + Date.now(), trigger, detail: detail || 'Eigenes Snippet', insert, reason });
  saveSnippetProposals();
  ['prop-trigger', 'prop-detail', 'prop-code', 'prop-reason'].forEach(id => document.getElementById(id).value = '');
  renderInfoView();
  showToast(`Vorschlag "${trigger}" eingereicht!`, 'info');
}
function approveSnippetProposal(id) {
  const p = snippetProposals.find(x => x.id === id); if (!p) return;
  JavaAutocomplete.addCustomSnippet(p);
  snippetProposals = snippetProposals.filter(x => x.id !== id);
  saveSnippetProposals(); renderInfoView();
  showToast(`✅ "${p.trigger}" aktiviert!`, 'success');
}
function rejectSnippetProposal(id) { snippetProposals = snippetProposals.filter(x => x.id !== id); saveSnippetProposals(); renderInfoView(); }
function deleteCustomSnippet(id) { JavaAutocomplete.removeCustomSnippet(id); renderInfoView(); }

/* =========================================================================
   BOOTSTRAP
   ========================================================================= */

/* =========================================================================
   RESPONSIVE DRAWER & MOBILE/SPLIT-SCREEN WORKSPACE PANE TOGGLE
   ========================================================================= */
function toggleMobileDrawer() {
  const sb = document.getElementById('app-sidebar');
  const bd = document.getElementById('drawer-backdrop');
  if (!sb || !bd) return;
  const open = sb.classList.contains('-translate-x-full');
  sb.classList.toggle('-translate-x-full', !open);
  bd.classList.toggle('hidden', !open);
}

function closeMobileDrawer() {
  const sb = document.getElementById('app-sidebar');
  const bd = document.getElementById('drawer-backdrop');
  if (sb) sb.classList.add('-translate-x-full');
  if (bd) bd.classList.add('hidden');
}

function setWorkspaceMobilePane(pane) {
  const pCol = document.getElementById('ws-prompt-col');
  const wCol = document.getElementById('ws-work-col');
  const bPrompt = document.getElementById('ws-pane-btn-prompt');
  const bWork = document.getElementById('ws-pane-btn-work');
  if (!pCol || !wCol) return;

  // Only hide on < lg (Tailwind lg:flex always overrides!)
  pCol.classList.toggle('hidden', pane !== 'prompt');
  pCol.classList.add('lg:flex');
  wCol.classList.toggle('hidden', pane !== 'work');
  wCol.classList.add('lg:flex');

  if (bPrompt && bWork) {
    bPrompt.className = pane === 'prompt'
      ? 'py-2 rounded-lg text-xs font-bold transition bg-ide-blue/20 text-ide-blue border border-ide-blue/50'
      : 'py-2 rounded-lg text-xs font-semibold transition text-ide-muted hover:text-white';
    bWork.className = pane === 'work'
      ? 'py-2 rounded-lg text-xs font-bold transition bg-ide-purple/20 text-ide-purple border border-ide-purple/50'
      : 'py-2 rounded-lg text-xs font-semibold transition text-ide-muted hover:text-white';
  }
}

/* =========================================================================
   VORLESUNGEN (DROPDOWN + ECHTER PODCAST-PLAYER)
   ========================================================================= */
function selectLecture(id) {
  PodcastPlayer.stop();
  state.activeLectureId = id;
  renderLecturesView();
}

function getActiveLecture() {
  const vls = (window.LECTURES_BY_SUBJECT && window.LECTURES_BY_SUBJECT[activeSubject().id]) || [];
  return vls.find(v => v.id === state.activeLectureId) || vls[0] || null;
}

function copyActivePodcastPrompt() {
  const vl = getActiveLecture();
  if (vl) PodcastPlayer.copyPodcastPrompt(vl);
}

function downloadActiveLectureScript() {
  const vl = getActiveLecture();
  if (vl) PodcastPlayer.downloadScript(vl);
}

function renderLecturesView() {
  const subj = activeSubject();
  const vls = (window.LECTURES_BY_SUBJECT && window.LECTURES_BY_SUBJECT[subj.id]) || [];
  document.getElementById('lec-hero-title').textContent = `${subj.name} — Vorlesungen, Folien & Podcasts`;

  const dropEl = document.getElementById('lecture-dropdown');
  if (!vls.length) {
    if (dropEl) dropEl.innerHTML = '<option>Keine Vorlesungen</option>';
    document.getElementById('lecture-list').innerHTML = '';
    document.getElementById('lecture-detail').innerHTML = '<div class="rounded-2xl bg-ide-surface border border-ide-border p-6 text-sm text-ide-muted">Noch keine Vorlesungen hinterlegt — füge sie einfach unter „Update &amp; Teilen“ hinzu.</div>';
    return;
  }

  if (!state.activeLectureId || !vls.some(v => v.id === state.activeLectureId)) {
    state.activeLectureId = vls[0].id;
  }
  const active = getActiveLecture();

  // Populate compact dropdown (< xl)
  if (dropEl) {
    dropEl.innerHTML = vls.map(vl => `<option value="${vl.id}" ${vl.id === active.id ? 'selected' : ''}>VL ${String(vl.number).padStart(2, '0')} — ${escapeHtml(vl.title.replace(/^VL \d+:\s*/, ''))}</option>`).join('');
  }

  // Populate wide desktop sidebar (>= xl)
  document.getElementById('lecture-list').innerHTML = vls.map(vl => {
    const isSel = vl.id === active.id;
    return `
      <button onclick="selectLecture('${vl.id}')" class="w-full text-left p-3.5 rounded-2xl border transition flex items-start justify-between gap-2 ${
        isSel ? 'bg-ide-elevated border-ide-blue text-white shadow' : 'bg-ide-surface border-ide-border text-ide-muted hover:text-white hover:border-ide-purple/40'
      }">
        <div class="min-w-0">
          <div class="text-[11px] font-mono ${isSel ? 'text-ide-blue font-bold' : 'text-ide-muted'} flex items-center gap-1.5">
            <span>Vorlesung ${String(vl.number).padStart(2, '0')}</span>
            ${vl.slidesPdf ? '<span title="Original-Folien verfügbar">📽️</span>' : ''}
          </div>
          <div class="text-xs sm:text-sm font-bold leading-snug mt-0.5">${escapeHtml(vl.title.replace(/^VL \d+:\s*/, ''))}</div>
        </div>
        <span class="text-[10px] font-mono text-ide-muted shrink-0">~${vl.durationMin || 6}m</span>
      </button>`;
  }).join('');

  document.getElementById('lecture-detail').innerHTML = `
    <!-- PowerPoint-Style Embedded Slide Viewer (Original-PDF + KI-Erklärfolien) -->
    <div id="lecture-slide-viewer"></div>

    <div class="rounded-2xl bg-ide-surface border border-ide-border overflow-hidden">
      <div class="p-5 border-b border-ide-border bg-ide-elevated/60 space-y-4">
        <div>
          <span class="text-[11px] font-mono text-ide-purple font-bold">${escapeHtml(active.subtitle || subj.name)}</span>
          <h3 class="text-lg sm:text-xl font-extrabold text-white mt-0.5">${escapeHtml(active.title)}</h3>
        </div>
        ${(typeof LearningPath !== 'undefined' && typeof LearningPath.renderPillsHtml === 'function') ? (LearningPath.renderPillsHtml(subj.id, active) || '') : ''}

        <!-- Real Podcast Audio Player -->
        <div class="rounded-2xl bg-ide-bg border border-ide-border p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <button id="pod-play-btn" onclick="PodcastPlayer.togglePlay()" class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#ff5e9c] to-[#ff9e64] text-[#0b0816] text-xs font-extrabold transition flex items-center gap-1.5">
                <span>▶</span><span>Abspielen</span>
              </button>
              <button onclick="PodcastPlayer.skip(-15)" class="px-2 py-1.5 rounded-lg bg-ide-surface hover:bg-ide-hover border border-ide-border text-[11px] font-mono text-ide-text">-15s</button>
              <button onclick="PodcastPlayer.skip(15)" class="px-2 py-1.5 rounded-lg bg-ide-surface hover:bg-ide-hover border border-ide-border text-[11px] font-mono text-ide-text">+15s</button>
              <button id="pod-rate-btn" onclick="PodcastPlayer.cycleRate()" class="px-2 py-1.5 rounded-lg bg-ide-surface hover:bg-ide-hover border border-ide-border text-[11px] font-mono text-ide-blue font-bold">1×</button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <label class="px-2.5 py-1.5 rounded-lg bg-ide-surface hover:bg-ide-hover border border-ide-border text-[11px] font-semibold text-ide-blue cursor-pointer transition">
                🎧 MP3 laden
                <input type="file" accept="audio/*" onchange="PodcastPlayer.loadLocalAudioFile(this.files[0])" class="hidden" />
              </label>
              <button onclick="copyActivePodcastPrompt()" class="px-2.5 py-1.5 rounded-lg bg-ide-surface hover:bg-ide-hover border border-ide-border text-[11px] text-ide-purple font-semibold transition">🎙️ Podcast-Prompt</button>
              <button onclick="downloadActiveLectureScript()" class="px-2.5 py-1.5 rounded-lg bg-ide-surface hover:bg-ide-hover border border-ide-border text-[11px] text-ide-muted hover:text-white transition">📄 Skript</button>
            </div>
          </div>

          <div class="flex items-center gap-2.5 text-[11px] font-mono text-ide-muted">
            <span id="pod-cur-time">00:00</span>
            <input id="pod-seek" type="range" min="0" max="100" value="0" step="0.5" oninput="PodcastPlayer.seekPercent(this.value)" class="flex-1 accent-[#ff5e9c] cursor-pointer" />
            <span id="pod-dur-time">00:00</span>
          </div>
          <div id="pod-status" class="text-[11px] text-ide-muted">Erwartet <code class="font-mono text-ide-blue">audio/${escapeHtml(active.id)}.mp3</code> — oder lade direkt eine eigene Podcast-MP3.</div>
        </div>
      </div>

      <div class="p-5 sm:p-6 space-y-5">
        <div class="rounded-xl bg-ide-blue/10 border border-ide-blue/30 p-4">
          <div class="text-xs font-bold text-ide-blue mb-2">🎯 Lernziele dieser Vorlesung</div>
          <ul class="space-y-1 text-xs sm:text-sm text-ide-text/90 list-disc pl-5">
            ${(active.learningGoals || []).map(g => `<li>${GlossaryEngine.annotateText(g)}</li>`).join('')}
          </ul>
        </div>

        ${(active.sections || []).map(sec => `
          <div class="space-y-2">
            <h4 class="text-sm sm:text-base font-bold text-white">${escapeHtml(sec.heading)}</h4>
            <p class="text-xs sm:text-sm text-ide-text/90 leading-relaxed">${GlossaryEngine.annotateText(sec.body)}</p>
            ${sec.formula ? (subj.mode === 'code-java' ? renderFormattedCodeBlock(sec.formula, true) : `<pre class="p-3.5 rounded-xl bg-ide-bg border border-ide-border font-mono text-xs text-ide-green overflow-x-auto whitespace-pre">${escapeHtml(sec.formula)}</pre>`) : ''}
          </div>
        `).join('')}

        ${(active.examTraps && active.examTraps.length) ? `
          <div class="rounded-xl bg-ide-red/10 border border-ide-red/30 p-4 space-y-1.5">
            <div class="text-xs font-bold text-ide-red">⚠ Typische Prüfungsfallen &amp; Klausur-Tipps</div>
            <ul class="space-y-1 text-xs text-ide-text/90 list-disc pl-5">
              ${active.examTraps.map(t => `<li>${GlossaryEngine.annotateText(t)}</li>`).join('')}
            </ul>
          </div>` : ''}
      </div>
    </div>
    <div id="lecture-group-notes"></div>`;

  if (typeof SlideViewer !== 'undefined') {
    SlideViewer.renderInto(document.getElementById('lecture-slide-viewer'), active, subj);
  }
  if (typeof GroupNotes !== 'undefined' && typeof GroupNotes.renderInto === 'function') {
    GroupNotes.renderInto(document.getElementById('lecture-group-notes'), 'lec_' + active.id, active.title);
  }
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent && active) {
    ProfileEngine.recordEvent('lecture_open', { lectureId: active.id });
  }
  PodcastPlayer.bindLecture(active);
}

function renderGlossaryView() {
  const scope = document.getElementById('gloss-scope-select')?.value || 'current';
  const q = (document.getElementById('gloss-search-input')?.value || '').trim().toLowerCase();
  const curId = activeSubject().id;

  const items = GLOSSARY_TERMS.filter(g => {
    if (scope === 'current' && g.subjectId !== curId) return false;
    if (!q) return true;
    const hay = `${g.term} ${(g.aliases || []).join(' ')} ${g.category} ${g.short} ${g.detail}`.toLowerCase();
    return hay.includes(q);
  });

  const grid = document.getElementById('glossary-grid');
  if (!items.length) {
    grid.innerHTML = '<div class="col-span-full text-center py-10 text-sm text-ide-muted">Keine passenden Glossar-Einträge gefunden.</div>';
    return;
  }

  grid.innerHTML = items.map(g => `
    <div data-gloss-card="${g.id}" onclick="GlossaryEngine.openDetailModal('${g.id}')" class="cursor-pointer rounded-2xl bg-ide-surface border border-ide-border hover:border-ide-cyan/60 transition p-4 flex flex-col justify-between gap-3">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-ide-cyan/15 text-ide-cyan border border-ide-cyan/30">${escapeHtml(g.category)}</span>
          <span class="text-[10px] font-mono text-ide-muted">${escapeHtml(SubjectRegistry.getShortName(g.subjectId))}</span>
        </div>
        <h3 class="text-base font-bold text-white">${escapeHtml(g.term)}</h3>
        <p class="text-xs text-ide-muted leading-relaxed">${escapeHtml(g.short)}</p>
      </div>
      <div class="pt-2 border-t border-ide-border flex items-center justify-between text-[11px]">
        <span class="text-ide-muted truncate">${(g.aliases || []).slice(0, 3).join(' · ')}</span>
        <span class="text-ide-cyan font-semibold shrink-0">Details →</span>
      </div>
    </div>`).join('');
}

function updateHeaderNextEvent() {
  const btn = document.getElementById('header-next-event');
  const txt = document.getElementById('header-next-event-text');
  if (!btn || !txt || typeof CalendarStats === 'undefined' || !CalendarStats.getNextEventSummary) return;
  const summary = CalendarStats.getNextEventSummary();
  if (summary && summary.label) {
    txt.textContent = summary.label;
  } else {
    txt.textContent = 'Kalender';
  }
}

function enterSubject(subjectId, targetView = 'lectures') {
  openSubjectView(subjectId, targetView);
}

function resumeLastVisited() {
  const last = getLastVisited();
  openSubjectView(last.subjectId, last.view || 'lectures');
}

function openDailyMixFromHome() {
  switchMainView('flashcards');
}

function startQuickTestFromHome() {
  let subj = activeSubject();
  const hasExams = s => s && !s.hideExercises && s.id !== 'mci' && safeSubjList(s, 'getExamGroups').length > 0;
  if (!hasExams(subj)) {
    subj = SubjectRegistry.getAll().find(hasExams) || subj;
  }
  if (!subj) return;
  openSubjectView(subj.id, 'exams');
}

function getFactualStatusBadge(pct) {
  if (typeof CalendarStats !== 'undefined' && typeof CalendarStats.getStatusBadge === 'function') {
    return CalendarStats.getStatusBadge(pct);
  }
  if (pct >= 85) return 'Klausurbereit';
  if (pct >= 60) return 'Vertieft';
  if (pct >= 25) return 'Grundlagen';
  return 'Einstieg';
}

function renderHomeView() {
  const root = document.getElementById('home-root');
  if (!root) return;
  const prof = typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile ? ProfileEngine.getActiveProfile() : null;
  const name = prof ? prof.name : 'Student';
  const allSubjects = SubjectRegistry.getAll();

  const metrics = (typeof CalendarStats !== 'undefined' && typeof CalendarStats.getCoreMetrics === 'function')
    ? CalendarStats.getCoreMetrics()
    : { level: 1, xp: 0, nextXp: 200, pct: 0, streak: 0, avgExamScore: null, flashcardHitRate: 0 };

  const last = getLastVisited();
  const lastSubj = SubjectRegistry.getById(last.subjectId) || activeSubject();
  const viewLabels = {
    learn: 'Lernbereich',
    lectures: 'Vorlesungen & Folien',
    cheatsheet: 'Spickzettel',
    glossary: 'Glossar',
    pinnwand: 'Projektarbeit (Pinnwand)',
    studio: 'Design Studio (FigCraft)',
    exercises: 'Aufgaben',
    sheets: 'Übungsblätter',
    projects: 'Schwerpunkte',
    exams: 'Kurz-Tests',
    klausuren: 'Probeklausuren',
  };
  const resumeMeta = `${lastSubj ? (lastSubj.shortName || lastSubj.name) : 'Modul'} · ${viewLabels[last.view] || 'Vorlesungen'}`;

  const activeSubjForTest = activeSubject();
  const hasExamsForTest = s => s && !s.hideExercises && s.id !== 'mci' && safeSubjList(s, 'getExamGroups').length > 0;
  const quickTestSubj = hasExamsForTest(activeSubjForTest)
    ? activeSubjForTest
    : (allSubjects.find(hasExamsForTest) || activeSubjForTest);
  const quickTestMeta = quickTestSubj ? `Kurz-Tests in ${quickTestSubj.shortName || quickTestSubj.name}` : 'Übungen & Tests';

  const statusTone = (badge) => {
    if (badge === 'Klausurbereit') return 'bg-ide-green/15 text-ide-green border-ide-green/30';
    if (badge === 'Vertieft' || badge === 'Projektarbeit') return 'bg-ide-blue/15 text-ide-blue border-ide-blue/30';
    if (badge === 'Grundlagen') return 'bg-white/5 text-ide-text border-white/10';
    return 'bg-ide-bg text-ide-muted border-ide-border';
  };

  const moduleRowsHtml = allSubjects.map(s => {
    const isProjectOnly = Boolean(s.hideExercises || s.id === 'mci');
    const exs = isProjectOnly ? [] : safeSubjList(s, 'getExercises');
    const solved = exs.filter(e => state.solvedIds[e.id]).length;
    const pct = exs.length ? Math.round((solved / exs.length) * 100) : 0;
    const badge = isProjectOnly ? 'Projektarbeit' : getFactualStatusBadge(pct);
    const isHighlighted = state.globalSubjectFilter === s.id;
    return `
      <button type="button" onclick="openSubjectView('${s.id}', 'lectures')"
        class="w-full text-left p-3 rounded-xl border transition group ${
          isHighlighted
            ? 'bg-ide-elevated border-ide-blue/40'
            : 'bg-ide-bg/50 hover:bg-ide-elevated border-ide-border hover:border-white/15'
        }">
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-xs font-semibold text-white group-hover:text-ide-blue transition truncate">${escapeHtml(s.shortName || s.name)}</span>
          <div class="flex items-center gap-2 shrink-0">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-medium border ${statusTone(badge)}">${escapeHtml(badge)}</span>
            <span class="text-[11px] font-mono text-ide-muted w-8 text-right">${isProjectOnly ? '–' : `${pct}%`}</span>
          </div>
        </div>
        <div class="h-1.5 rounded-full bg-ide-surface overflow-hidden">
          <div class="h-full rounded-full bg-ide-blue transition-all duration-300" style="width: ${pct}%"></div>
        </div>
      </button>`;
  }).join('');

  const activityGridHtml = (typeof CalendarStats !== 'undefined' && typeof CalendarStats.renderActivityGridHtml === 'function')
    ? CalendarStats.renderActivityGridHtml(8)
    : `<div class="text-xs text-ide-muted">Lern-Streak: ${metrics.streak} ${metrics.streak === 1 ? 'Tag' : 'Tage'}</div>`;

  const upcomingEvents = (typeof CalendarStats !== 'undefined' && typeof CalendarStats.getUpcomingEvents === 'function')
    ? (CalendarStats.getUpcomingEvents(3) || [])
    : [];

  const formatDaysLabel = (days) => {
    if (days === 0) return 'Heute';
    if (days === 1) return 'Morgen';
    return `in ${days} T.`;
  };

  const upcomingHtml = upcomingEvents.length
    ? upcomingEvents.map(ev => {
        const subjName = ev.subjectId ? SubjectRegistry.getShortName(ev.subjectId) : '';
        return `
          <div class="p-3 rounded-xl bg-ide-bg/50 border border-ide-border flex items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="text-xs font-semibold text-white truncate">${escapeHtml(ev.title || 'Termin')}</div>
              <div class="text-[11px] text-ide-muted mt-0.5 truncate">
                ${escapeHtml(ev.date || '')}${ev.time ? ' · ' + escapeHtml(ev.time) : ''}${subjName ? ' · ' + escapeHtml(subjName) : ''}
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-medium bg-ide-elevated border border-ide-border text-ide-text shrink-0">
              ${typeof ev.daysLeft === 'number' ? escapeHtml(formatDaysLabel(ev.daysLeft)) : escapeHtml(ev.type || '')}
            </span>
          </div>`;
      }).join('')
    : '<div class="py-6 text-center text-xs text-ide-muted">Keine anstehenden Termine eingetragen.</div>';

  const avgExamDisplay = (typeof metrics.avgExamScore === 'number') ? `${metrics.avgExamScore}%` : '–';
  const fcQuoteDisplay = (typeof metrics.flashcardHitRate === 'number') ? `${metrics.flashcardHitRate}%` : '–';
  const streakDisplay = `${metrics.streak || 0} ${(metrics.streak === 1) ? 'Tag' : 'Tage'}`;
  const hasStack = (typeof FlashcardsHub !== 'undefined' && typeof FlashcardsHub.hasActiveStack === 'function')
    ? FlashcardsHub.hasActiveStack()
    : false;
  const dueCount = (hasStack && typeof FlashcardsHub !== 'undefined' && typeof FlashcardsHub.getDueCount === 'function')
    ? FlashcardsHub.getDueCount(state.globalSubjectFilter || state.globalSubject || 'all')
    : 0;
  const tagesMixSub = !hasStack
    ? 'Noch kein Stapel gewählt — optional Themen aktivieren'
    : (dueCount > 0 ? `Heute fällig: ${dueCount} Karten` : 'Alles erledigt für heute');
  const nextStepHtml = (typeof LearningPath !== 'undefined' && typeof LearningPath.renderNextStepWidget === 'function')
    ? (LearningPath.renderNextStepWidget(activeSubject()?.id) || '')
    : '';
  const deepNextStepHtml = (typeof DeepLearningEngine !== 'undefined' && typeof DeepLearningEngine.renderDashboardNextStepHtml === 'function')
    ? (DeepLearningEngine.renderDashboardNextStepHtml(activeSubject()?.id) || '')
    : '';
  const countdownHtml = (typeof CalendarStats !== 'undefined' && typeof CalendarStats.renderDashboardCountdownHtml === 'function')
    ? (CalendarStats.renderDashboardCountdownHtml() || '')
    : '';

  root.innerHTML = `
    <div class="space-y-6">
      <!-- Greeting & Core Metrics -->
      <div class="rounded-2xl bg-ide-surface border border-ide-border p-5 sm:p-6 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <h1 class="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Hallo ${escapeHtml(name)}, womit möchtest du weitermachen?
            </h1>
            <p class="text-xs sm:text-sm text-ide-muted">
              1. Semester · ${allSubjects.length} Module im Überblick
            </p>
          </div>
          <button type="button" onclick="switchMainView('stats')"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-ide-bg hover:bg-ide-elevated border border-ide-border text-xs font-medium text-ide-muted hover:text-white transition shrink-0 self-start sm:self-auto">
            ${uiIcon('chart', 'w-4 h-4')}
            <span>Statistik</span>
          </button>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-ide-border">
          <div class="p-3 rounded-xl bg-ide-bg/60 border border-ide-border space-y-2">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-white">Level ${metrics.level || 1}</span>
              <span class="font-mono text-[11px] text-ide-muted">${metrics.xp || 0} / ${metrics.nextXp || 200} XP</span>
            </div>
            <div class="h-1.5 rounded-full bg-ide-surface overflow-hidden">
              <div class="h-full rounded-full bg-ide-blue transition-all duration-300" style="width: ${metrics.pct || 0}%"></div>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-ide-bg/60 border border-ide-border flex items-center justify-between gap-2">
            <div>
              <div class="text-[11px] text-ide-muted">Lern-Streak</div>
              <div class="text-sm font-semibold text-white mt-0.5">${escapeHtml(streakDisplay)}</div>
            </div>
            <span class="text-ide-muted">${uiIcon('flame', 'w-[18px] h-[18px]')}</span>
          </div>

          <div class="p-3 rounded-xl bg-ide-bg/60 border border-ide-border flex items-center justify-between gap-2">
            <div>
              <div class="text-[11px] text-ide-muted">Klausur-Ø</div>
              <div class="text-sm font-semibold text-white mt-0.5 font-mono">${escapeHtml(avgExamDisplay)}</div>
            </div>
            <span class="text-ide-muted">${uiIcon('clipboard', 'w-[18px] h-[18px]')}</span>
          </div>

          <div class="p-3 rounded-xl bg-ide-bg/60 border border-ide-border flex items-center justify-between gap-2">
            <div>
              <div class="text-[11px] text-ide-muted">Karteikarten-Quote</div>
              <div class="text-sm font-semibold text-white mt-0.5 font-mono">${escapeHtml(fcQuoteDisplay)}</div>
            </div>
            <span class="text-ide-muted">${uiIcon('layers', 'w-[18px] h-[18px]')}</span>
          </div>
        </div>
      </div>

      <!-- 3 Quick-Action Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button type="button" onclick="resumeLastVisited()"
          class="group text-left rounded-2xl bg-ide-surface hover:bg-ide-elevated border border-ide-border hover:border-ide-blue/50 p-5 sm:p-6 transition flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <div class="w-10 h-10 rounded-xl bg-ide-blue/15 text-ide-blue border border-ide-blue/25 flex items-center justify-center">
              ${uiIcon('play', 'w-5 h-5')}
            </div>
            <span class="text-ide-muted group-hover:text-white group-hover:translate-x-0.5 transition">${uiIcon('chevronRight', 'w-4 h-4')}</span>
          </div>
          <div>
            <div class="text-base font-bold text-white">Weiterlernen</div>
            <div class="text-xs text-ide-muted mt-1 truncate">${escapeHtml(resumeMeta)}</div>
          </div>
        </button>

        <button type="button" onclick="openDailyMixFromHome()"
          class="group text-left rounded-2xl bg-ide-surface hover:bg-ide-elevated border border-ide-border hover:border-ide-blue/50 p-5 sm:p-6 transition flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <div class="w-10 h-10 rounded-xl bg-ide-elevated text-ide-text border border-ide-border flex items-center justify-center">
              ${uiIcon('layers', 'w-5 h-5')}
            </div>
            <span class="text-ide-muted group-hover:text-white group-hover:translate-x-0.5 transition">${uiIcon('chevronRight', 'w-4 h-4')}</span>
          </div>
          <div>
            <div class="text-base font-bold text-white">Tages-Mix</div>
            <div class="text-xs text-ide-muted mt-1">${tagesMixSub}</div>
          </div>
        </button>

        <button type="button" onclick="startQuickTestFromHome()"
          class="group text-left rounded-2xl bg-ide-surface hover:bg-ide-elevated border border-ide-border hover:border-ide-blue/50 p-5 sm:p-6 transition flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <div class="w-10 h-10 rounded-xl bg-ide-elevated text-ide-text border border-ide-border flex items-center justify-center">
              ${uiIcon('zap', 'w-5 h-5')}
            </div>
            <span class="text-ide-muted group-hover:text-white group-hover:translate-x-0.5 transition">${uiIcon('chevronRight', 'w-4 h-4')}</span>
          </div>
          <div>
            <div class="text-base font-bold text-white">Schnell-Test</div>
            <div class="text-xs text-ide-muted mt-1 truncate">${escapeHtml(quickTestMeta)}</div>
          </div>
        </button>
      </div>
      ${deepNextStepHtml}
      ${countdownHtml}
      ${nextStepHtml}

      <!-- 3-Column Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <!-- a) Modul-Fortschritt -->
        <div class="rounded-2xl bg-ide-surface border border-ide-border p-5 sm:p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold text-white">Modul-Fortschritt</h2>
            <span class="text-[11px] text-ide-muted">${allSubjects.length} Fächer</span>
          </div>
          <div class="space-y-2.5">
            ${moduleRowsHtml}
          </div>
        </div>

        <!-- b) Aktivität -->
        <div class="rounded-2xl bg-ide-surface border border-ide-border p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-bold text-white">Aktivität</h2>
              <span class="text-xs font-medium text-ide-green">${escapeHtml(streakDisplay)}</span>
            </div>
            <div class="overflow-x-auto">
              ${activityGridHtml}
            </div>
          </div>
          <div class="pt-3 border-t border-ide-border flex items-center justify-between">
            <span class="text-[11px] text-ide-muted">Letzte 8 Wochen</span>
            <button type="button" onclick="switchMainView('stats')" class="text-xs font-medium text-ide-blue hover:underline inline-flex items-center gap-1">
              <span>Alle Statistiken</span>
              ${uiIcon('chevronRight', 'w-3.5 h-3.5')}
            </button>
          </div>
        </div>

        <!-- c) Anstehend -->
        <div class="rounded-2xl bg-ide-surface border border-ide-border p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-bold text-white">Anstehend</h2>
              <span class="text-ide-muted">${uiIcon('calendar', 'w-4 h-4')}</span>
            </div>
            <div class="space-y-2.5">
              ${upcomingHtml}
            </div>
          </div>
          <div class="pt-3 border-t border-ide-border flex items-center justify-end">
            <button type="button" onclick="switchMainView('calendar')" class="text-xs font-medium text-ide-blue hover:underline inline-flex items-center gap-1">
              <span>Kalender öffnen</span>
              ${uiIcon('chevronRight', 'w-3.5 h-3.5')}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  if (typeof SocialHub !== 'undefined' && typeof SocialHub.renderOnlineBar === 'function') {
    SocialHub.renderOnlineBar();
  }
  if (typeof CloudSync !== 'undefined' && typeof CloudSync.renderStatusPill === 'function') {
    CloudSync.renderStatusPill('cloud-sync-pill');
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('tools-modal');
    if (modal && !modal.classList.contains('hidden')) closeToolsModal();
  }
});

let _appBooted = false;
let _deepLinkConsumed = false;

function handleDeepLinkFromUrl(consume = true) {
  if (_deepLinkConsumed) return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const view = (params.get('view') || '').trim().toLowerCase();
    const subject = (params.get('subject') || '').trim().toLowerCase();
    const room = (params.get('room') || '').trim();

    if (view === 'studio' || (!view && room && room.toUpperCase().startsWith('MCI-'))) {
      if (consume) _deepLinkConsumed = true;
      openSubjectView('mci', 'studio');
      if (room && window.MciFigmaStudio && typeof window.MciFigmaStudio.joinRoom === 'function') {
        window.MciFigmaStudio.joinRoom(room);
      }
      return true;
    }

    if (view === 'pinnwand') {
      if (consume) _deepLinkConsumed = true;
      const targetSubj = (subject && SubjectRegistry.getById(subject)) ? subject : 'mathe';
      openSubjectView(targetSubj, 'pinnwand');
      if (room && window.MathePinnwand && typeof window.MathePinnwand.joinRoom === 'function') {
        window.MathePinnwand.joinRoom(room, targetSubj);
      }
      return true;
    }
  } catch (e) {
    console.warn('Deep-link parse error:', e);
  }
  return false;
}

function onProfileActivated(profile) {
  loadStorage();
  if (typeof ThemeEngine !== 'undefined' && ThemeEngine.syncFromProfile) {
    ThemeEngine.syncFromProfile();
  }
  if (typeof AssessmentEngine !== 'undefined' && AssessmentEngine.reloadFromProfile) {
    AssessmentEngine.reloadFromProfile(profile);
  }
  if (typeof FlashcardsHub !== 'undefined' && FlashcardsHub.reloadFromProfile) {
    FlashcardsHub.reloadFromProfile();
  }
  if (typeof DeepLearningEngine !== 'undefined' && DeepLearningEngine.reloadFromProfile) {
    DeepLearningEngine.reloadFromProfile();
  }
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.renderHeaderBadge) {
    ProfileEngine.renderHeaderBadge('header-profile-btn');
  }
  if (typeof SocialHub !== 'undefined') {
    if (typeof SocialHub.onProfileActivated === 'function') SocialHub.onProfileActivated(profile);
    else if (typeof SocialHub.init === 'function') SocialHub.init();
  }
  if (typeof CloudSync !== 'undefined' && typeof CloudSync.renderStatusPill === 'function') {
    CloudSync.renderStatusPill('cloud-sync-pill');
  }
  updateHeaderNextEvent();
  updateGlobalBadges();
  if (_appBooted) {
    if (!handleDeepLinkFromUrl(true)) {
      switchMainView('home');
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  if (typeof ThemeEngine !== 'undefined' && ThemeEngine.init) {
    ThemeEngine.init();
  }
  if (typeof CloudSync !== 'undefined' && typeof CloudSync.renderStatusPill === 'function') {
    CloudSync.renderStatusPill('cloud-sync-pill');
  }
  if (typeof ProfileEngine !== 'undefined' && ProfileEngine.init) {
    ProfileEngine.init(onProfileActivated);
  } else {
    loadStorage();
  }
  if (typeof AssessmentEngine !== 'undefined') AssessmentEngine.init();
  ContentSync.loadAndMerge();
  GlossaryEngine.init();
  FlashcardsHub.init();
  updateProposalBadge();
  renderSubjectSwitcher();
  const initialSubj = activeSubject();
  if (initialSubj && state.expandedSubjects instanceof Set) {
    state.expandedSubjects.add(initialSubj.id);
  }
  applySubjectLabels();
  renderSidebarAccordion();
  renderPyramidConfigurator();
  renderComplexPyramids();
  renderCheatsheetCards();
  updateGlobalBadges();
  updateHeaderNextEvent();
  switchBottomTab('terminal');
  JavaAutocomplete.init(codeEditorEl, document.getElementById('autocomplete-popup'), document.getElementById('autocomplete-list'));
  if (typeof SmartAssistant !== 'undefined') SmartAssistant.init();
  _appBooted = true;
  const hasActiveProfile = typeof ProfileEngine === 'undefined' || !ProfileEngine.getActiveProfile || Boolean(ProfileEngine.getActiveProfile());
  if (!handleDeepLinkFromUrl(hasActiveProfile)) {
    switchMainView('home');
  }

  setInterval(() => {
    if (!document.hidden && typeof ProfileEngine !== 'undefined' && ProfileEngine.recordEvent) {
      ProfileEngine.recordEvent('study_tick', { seconds: 30 });
    }
  }, 30000);
});
