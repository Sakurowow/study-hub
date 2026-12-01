/**
 * Study Hub — Profile Engine (core/profile-engine.js)
 * Multi-profile localStorage manager with salted 4-digit PIN protection,
 * legacy migration, stats tracking, JSON export/import, and Tailwind dark-theme modals.
 * Zero-dependency, GitHub-Pages-safe IIFE module.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'study_hub_profiles_v10';
  var LEGACY_KEYS = {
    trainer: 'study_code_trainer_v5',
    assessment: 'study_hub_assessment_v10',
    fcProgress: 'study_hub_fc_progress_v8',
    fcCustom: 'study_hub_fc_custom_v8'
  };

  var AVATARS = ['🎓', '💻', '🚀', '🦊', '⚡', '🦉', '🧠', '🎯'];
  var COLORS = [
    { name: 'Blau', value: '#3b82f6' },
    { name: 'Violett', value: '#a855f7' },
    { name: 'Smaragd', value: '#10b981' },
    { name: 'Amber', value: '#f59e0b' },
    { name: 'Rose', value: '#f43f5e' },
    { name: 'Cyan', value: '#06b6d4' }
  ];

  var state = {
    activeProfileId: null,
    lockedProfileId: null,
    profiles: []
  };

  var onActivatedCallback = null;
  var headerBadgeElId = null;

  // PIN Pad modal state
  var pinModalState = {
    open: false,
    title: '',
    subtitle: '',
    digits: '',
    allowCancel: true,
    onSubmit: null,
    onCancel: null
  };

  // Profile Manager modal state
  var profileModalTab = 'list'; // 'list' | 'create' | 'settings'

  function escHtml(str) {
    if (typeof global.escapeHtml === 'function') return global.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeJsonParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function generateId() {
    return 'prof_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function generateSalt() {
    var arr = [];
    for (var i = 0; i < 16; i++) {
      arr.push(Math.floor(Math.random() * 16).toString(16));
    }
    return arr.join('');
  }

  function hashPin(pin, salt) {
    var input = String(salt || '') + ':' + String(pin || '') + ':study_hub_v10';
    var h1 = 0x811c9dc5;
    var h2 = 0x9e3779b9;
    for (var r = 0; r < 64; r++) {
      for (var i = 0; i < input.length; i++) {
        var c = input.charCodeAt(i);
        h1 ^= c + r;
        h1 = Math.imul(h1, 0x01000193);
        h2 ^= (c << (r % 5)) + h1;
        h2 = Math.imul(h2, 0x85ebca6b);
      }
    }
    return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
  }

  function isValidPin(pin) {
    return /^\d{4}$/.test(String(pin || ''));
  }

  function defaultStats() {
    return {
      totalStudySeconds: 0,
      activeDays: [],
      solvedByHour: {},
      javaCharsTyped: 0,
      semicolonsTyped: 0,
      codeRuns: 0,
      lecturesOpened: [],
      mcCorrect: 0,
      mcWrong: 0,
      textChecked: 0,
      javaPassed: 0
    };
  }

  function defaultData() {
    return {
      solvedIds: {},
      examScores: {},
      klausurScores: {},
      fcProgress: {},
      fcCustom: [],
      calendarEvents: [],
      stats: defaultStats()
    };
  }

  function normalizeProfile(p) {
    var baseData = defaultData();
    var d = p && p.data ? p.data : {};
    var s = d.stats || {};
    return {
      id: p.id || generateId(),
      name: String(p.name || 'Profil').slice(0, 40),
      avatar: p.avatar || '🎓',
      color: p.color || '#3b82f6',
      pinHash: p.pinHash || null,
      pinSalt: p.pinSalt || null,
      createdAt: p.createdAt || new Date().toISOString(),
      settings: {
        testatMinutes: (p.settings && Number(p.settings.testatMinutes)) || 25,
        klausurMinutes: (p.settings && Number(p.settings.klausurMinutes)) || 60
      },
      data: {
        solvedIds: d.solvedIds && typeof d.solvedIds === 'object' ? d.solvedIds : baseData.solvedIds,
        examScores: d.examScores && typeof d.examScores === 'object' ? d.examScores : baseData.examScores,
        klausurScores: d.klausurScores && typeof d.klausurScores === 'object' ? d.klausurScores : baseData.klausurScores,
        fcProgress: d.fcProgress && typeof d.fcProgress === 'object' ? d.fcProgress : baseData.fcProgress,
        fcCustom: Array.isArray(d.fcCustom) ? d.fcCustom : baseData.fcCustom,
        calendarEvents: Array.isArray(d.calendarEvents) ? d.calendarEvents : baseData.calendarEvents,
        stats: {
          totalStudySeconds: Number(s.totalStudySeconds) || 0,
          activeDays: Array.isArray(s.activeDays) ? s.activeDays : [],
          solvedByHour: s.solvedByHour && typeof s.solvedByHour === 'object' ? s.solvedByHour : {},
          javaCharsTyped: Number(s.javaCharsTyped) || 0,
          semicolonsTyped: Number(s.semicolonsTyped) || 0,
          codeRuns: Number(s.codeRuns) || 0,
          lecturesOpened: Array.isArray(s.lecturesOpened) ? s.lecturesOpened : [],
          mcCorrect: Number(s.mcCorrect) || 0,
          mcWrong: Number(s.mcWrong) || 0,
          textChecked: Number(s.textChecked) || 0,
          javaPassed: Number(s.javaPassed) || 0
        }
      }
    };
  }

  function renderAvatar(av, sizeCls) {
    if (typeof global.StudyAvatars !== 'undefined' && global.StudyAvatars.render) {
      return global.StudyAvatars.render(av, sizeCls || 'w-9 h-9');
    }
    return '<span class="inline-flex items-center justify-center ' + (sizeCls || 'w-9 h-9') + ' rounded-xl bg-ide-elevated border border-ide-border text-lg">' + escHtml(av || '🎓') + '</span>';
  }

  function getAvatarChoices() {
    if (typeof global.StudyAvatars !== 'undefined' && global.StudyAvatars.list) {
      return global.StudyAvatars.list();
    }
    return AVATARS.map(function (a) { return { id: a, name: a }; });
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (typeof global.CloudSync !== 'undefined' && global.CloudSync.isConfigured()) {
        var act = getActiveProfile();
        if (act) global.CloudSync.pushProfile(act);
      }
    } catch (e) {
      // Ignore quota errors
    }
  }

  function migrateLegacyData() {
    var data = defaultData();
    try {
      var trainerRaw = safeJsonParse(localStorage.getItem(LEGACY_KEYS.trainer), null);
      if (trainerRaw && typeof trainerRaw === 'object') {
        if (trainerRaw.solvedIds && typeof trainerRaw.solvedIds === 'object') {
          data.solvedIds = trainerRaw.solvedIds;
        } else if (Array.isArray(trainerRaw)) {
          trainerRaw.forEach(function (id) { data.solvedIds[id] = true; });
        } else {
          data.solvedIds = trainerRaw;
        }
      }

      var assessRaw = safeJsonParse(localStorage.getItem(LEGACY_KEYS.assessment), null);
      if (assessRaw && typeof assessRaw === 'object') {
        if (assessRaw.examScores) data.examScores = assessRaw.examScores;
        if (assessRaw.klausurScores) data.klausurScores = assessRaw.klausurScores;
      }

      var fcProgRaw = safeJsonParse(localStorage.getItem(LEGACY_KEYS.fcProgress), null);
      if (fcProgRaw && typeof fcProgRaw === 'object') {
        data.fcProgress = fcProgRaw;
      }

      var fcCustRaw = safeJsonParse(localStorage.getItem(LEGACY_KEYS.fcCustom), null);
      if (Array.isArray(fcCustRaw)) {
        data.fcCustom = fcCustRaw;
      }
    } catch (e) {
      // Ignore migration errors
    }
    return data;
  }

  function loadState() {
    var raw = safeJsonParse(localStorage.getItem(STORAGE_KEY), null);
    if (raw && Array.isArray(raw.profiles) && raw.profiles.length > 0) {
      state.profiles = raw.profiles.map(normalizeProfile);
      state.activeProfileId = raw.activeProfileId || state.profiles[0].id;
      state.lockedProfileId = raw.lockedProfileId || null;
      if (!state.profiles.some(function (p) { return p.id === state.activeProfileId; })) {
        state.activeProfileId = state.profiles[0].id;
      }
    } else {
      var migrated = migrateLegacyData();
      var defaultProf = normalizeProfile({
        id: generateId(),
        name: 'Mein Profil',
        avatar: '🎓',
        color: '#3b82f6',
        pinHash: null,
        pinSalt: null,
        createdAt: new Date().toISOString(),
        data: migrated
      });
      state.profiles = [defaultProf];
      state.activeProfileId = defaultProf.id;
      state.lockedProfileId = null;
      saveState();
    }
  }

  function findProfile(id) {
    for (var i = 0; i < state.profiles.length; i++) {
      if (state.profiles[i].id === id) return state.profiles[i];
    }
    return null;
  }

  function getActiveProfile() {
    return findProfile(state.activeProfileId) || state.profiles[0];
  }

  function getAllProfiles() {
    return state.profiles.map(function (p) {
      return {
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        color: p.color,
        hasPin: Boolean(p.pinHash),
        createdAt: p.createdAt,
        settings: Object.assign({}, p.settings),
        solvedCount: Object.keys(p.data.solvedIds || {}).length
      };
    });
  }

  function getProfileData() {
    var p = getActiveProfile();
    return p ? p.data : defaultData();
  }

  function saveProfileData(patch) {
    var p = getActiveProfile();
    if (!p || !patch || typeof patch !== 'object') return;
    Object.keys(patch).forEach(function (k) {
      if (k === 'stats' && patch.stats && typeof patch.stats === 'object') {
        p.data.stats = Object.assign({}, p.data.stats, patch.stats);
      } else {
        p.data[k] = patch[k];
      }
    });
    saveState();
  }

  function getSetting(key, fallback) {
    var p = getActiveProfile();
    if (!p || !p.settings) return fallback;
    return p.settings[key] !== undefined ? p.settings[key] : fallback;
  }

  function setSetting(key, val) {
    var p = getActiveProfile();
    if (!p) return;
    if (!p.settings) p.settings = {};
    p.settings[key] = val;
    saveState();
  }

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function recordEvent(type, payload) {
    var p = getActiveProfile();
    if (!p) return;
    var stats = p.data.stats;
    var pl = payload || {};

    if (type === 'study_tick') {
      var secs = Number(pl.seconds) || 1;
      stats.totalStudySeconds += secs;
      var today = todayStr();
      if (stats.activeDays.indexOf(today) === -1) {
        stats.activeDays.push(today);
      }
    } else if (type === 'solve') {
      var hr = String(new Date().getHours());
      stats.solvedByHour[hr] = (stats.solvedByHour[hr] || 0) + 1;
      if (pl.kind === 'mc') {
        if (pl.passed) stats.mcCorrect += 1;
        else stats.mcWrong += 1;
      } else if (pl.kind === 'text') {
        stats.textChecked += 1;
      } else if (pl.kind === 'java') {
        if (pl.passed) stats.javaPassed += 1;
      }
    } else if (type === 'java_input') {
      stats.javaCharsTyped += Math.max(0, Number(pl.charsDelta) || 0);
      stats.semicolonsTyped += Math.max(0, Number(pl.semicolonsDelta) || 0);
    } else if (type === 'code_run') {
      stats.codeRuns += 1;
    } else if (type === 'lecture_open') {
      if (pl.lectureId && stats.lecturesOpened.indexOf(pl.lectureId) === -1) {
        stats.lecturesOpened.push(pl.lectureId);
      }
    }
    saveState();
  }

  function computeProfileXp(profile) {
    var d = (profile && profile.data) || {};
    var solved = Object.keys(d.solvedIds || {}).length;
    var fcProgress = d.fcProgress || {};
    var knownCards = Object.keys(fcProgress).filter(function (k) {
      var v = fcProgress[k];
      return v === 'known' || (v && typeof v === 'object' && (v.known || v.box >= 2));
    }).length;
    var passedExams = 0;
    [d.examScores || {}, d.klausurScores || {}].forEach(function (map) {
      Object.keys(map).forEach(function (k) {
        var v = map[k];
        if (!v || typeof v !== 'object') return;
        var grade = v.bestGrade !== undefined ? v.bestGrade : v.grade;
        var score = v.bestScore !== undefined ? v.bestScore : (v.pct !== undefined ? v.pct : v.score);
        if (v.passed || (typeof grade === 'number' && grade <= 4.0) || (typeof score === 'number' && score >= 50)) {
          passedExams++;
        }
      });
    });
    var studyMins = Math.round(((d.stats && d.stats.totalStudySeconds) || 0) / 60);
    return solved * 20 + knownCards * 10 + passedExams * 40 + Math.floor(studyMins / 5) * 5;
  }

  function computeBadgeLevel(profile) {
    var xp = computeProfileXp(profile);
    var level = Math.floor(xp / 200) + 1;
    return 'Level ' + level;
  }

  function getInitials(name) {
    var parts = String(name || 'P').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'P';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function isProfilePicked() {
    try {
      return sessionStorage.getItem('study_hub_profile_picked') === '1';
    } catch (e) {
      return false;
    }
  }

  function markProfilePicked() {
    try {
      sessionStorage.setItem('study_hub_profile_picked', '1');
    } catch (e) {}
  }

  function renderProfileGraphic(profile, sizeCls, textCls) {
    var av = profile && profile.avatar ? String(profile.avatar).trim() : '';
    var col = (profile && profile.color) || '#3b82f6';
    if (av && typeof global.StudyAvatars !== 'undefined' && global.StudyAvatars.render) {
      return global.StudyAvatars.render(av, sizeCls || 'w-10 h-10');
    }
    if (av) {
      return '<span class="inline-flex items-center justify-center ' + (sizeCls || 'w-10 h-10') + ' rounded-full border ' + (textCls || 'text-lg') + ' shrink-0" style="background:' + escHtml(col) + '1f; border-color:' + escHtml(col) + '55;">' + escHtml(av) + '</span>';
    }
    return '<span class="inline-flex items-center justify-center ' + (sizeCls || 'w-10 h-10') + ' rounded-full border font-bold text-white ' + (textCls || 'text-sm') + ' shrink-0" style="background:' + escHtml(col) + '2e; border-color:' + escHtml(col) + '66;">' + escHtml(getInitials(profile && profile.name)) + '</span>';
  }

  function ensureModalContainers() {
    if (!document.getElementById('pe-profile-modal-root')) {
      var div1 = document.createElement('div');
      div1.id = 'pe-profile-modal-root';
      document.body.appendChild(div1);
    }
    if (!document.getElementById('pe-pin-modal-root')) {
      var div2 = document.createElement('div');
      div2.id = 'pe-pin-modal-root';
      document.body.appendChild(div2);
    }
    if (!document.getElementById('pe-style-tag')) {
      var style = document.createElement('style');
      style.id = 'pe-style-tag';
      style.textContent = '@keyframes peShake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}.pe-shake{animation:peShake 0.35s ease-in-out;}';
      document.head.appendChild(style);
    }
  }

  // --- PIN PAD MODAL ---
  function openPinModal(opts) {
    pinModalState = {
      open: true,
      title: opts.title || 'PIN eingeben',
      subtitle: opts.subtitle || 'Bitte 4-stellige PIN eingeben',
      digits: '',
      allowCancel: opts.allowCancel !== false,
      onSubmit: opts.onSubmit || function () {},
      onCancel: opts.onCancel || function () {}
    };
    renderPinModal();
  }

  function closePinModal() {
    pinModalState.open = false;
    var root = document.getElementById('pe-pin-modal-root');
    if (root) root.innerHTML = '';
  }

  function triggerPinShake() {
    var box = document.getElementById('pe-pin-box');
    if (box) {
      box.classList.remove('pe-shake');
      void box.offsetWidth;
      box.classList.add('pe-shake');
    }
    pinModalState.digits = '';
    renderPinDots();
  }

  function handlePinDigit(d) {
    if (!pinModalState.open) return;
    if (pinModalState.digits.length >= 4) return;
    pinModalState.digits += String(d);
    renderPinDots();
    if (pinModalState.digits.length === 4) {
      var entered = pinModalState.digits;
      setTimeout(function () {
        if (pinModalState.onSubmit) {
          var ok = pinModalState.onSubmit(entered);
          if (ok === false) {
            triggerPinShake();
          } else {
            closePinModal();
          }
        }
      }, 100);
    }
  }

  function handlePinBackspace() {
    if (!pinModalState.open) return;
    pinModalState.digits = pinModalState.digits.slice(0, -1);
    renderPinDots();
  }

  function renderPinDots() {
    var dotsEl = document.getElementById('pe-pin-dots');
    if (!dotsEl) return;
    var html = '';
    for (var i = 0; i < 4; i++) {
      var filled = i < pinModalState.digits.length;
      html += '<div class="w-4 h-4 rounded-full border-2 transition-all ' +
        (filled ? 'bg-ide-blue border-ide-blue scale-110' : 'border-ide-border bg-transparent') +
        '"></div>';
    }
    dotsEl.innerHTML = html;
  }

  function renderPinModal() {
    ensureModalContainers();
    var root = document.getElementById('pe-pin-modal-root');
    if (!root || !pinModalState.open) return;

    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
    var keypadHtml = keys.map(function (k) {
      if (k === '') return '<div></div>';
      if (k === '⌫') {
        return '<button type="button" data-pe-pin-back="1" class="h-12 rounded-xl bg-ide-bg/60 hover:bg-ide-border text-ide-text font-semibold text-lg transition flex items-center justify-center">⌫</button>';
      }
      return '<button type="button" data-pe-pin-digit="' + k + '" class="h-12 rounded-xl bg-ide-bg hover:bg-ide-blue/20 border border-ide-border text-ide-text font-semibold text-lg transition flex items-center justify-center">' + k + '</button>';
    }).join('');

    root.innerHTML =
      '<div class="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">' +
        '<div id="pe-pin-box" class="w-full max-w-xs bg-[#0b0816] border border-ide-border rounded-2xl p-6 shadow-2xl text-center">' +
          '<div class="text-2xl mb-2">🔒</div>' +
          '<h3 class="text-lg font-bold text-ide-text">' + escHtml(pinModalState.title) + '</h3>' +
          '<p class="text-xs text-ide-muted mt-1 mb-5">' + escHtml(pinModalState.subtitle) + '</p>' +
          '<div id="pe-pin-dots" class="flex justify-center gap-4 mb-6"></div>' +
          '<div class="grid grid-cols-3 gap-2.5 mb-4">' + keypadHtml + '</div>' +
          (pinModalState.allowCancel
            ? '<button type="button" id="pe-pin-cancel" class="text-xs text-ide-muted hover:text-ide-text underline mt-1">Abbrechen</button>'
            : '<div class="text-[11px] text-ide-muted">Profil gesperrt — PIN erforderlich</div>') +
        '</div>' +
      '</div>';

    renderPinDots();

    root.querySelectorAll('[data-pe-pin-digit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handlePinDigit(btn.getAttribute('data-pe-pin-digit'));
      });
    });
    var backBtn = root.querySelector('[data-pe-pin-back]');
    if (backBtn) backBtn.addEventListener('click', handlePinBackspace);
    var cancelBtn = document.getElementById('pe-pin-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        var cb = pinModalState.onCancel;
        closePinModal();
        if (cb) cb();
      });
    }
  }

  document.addEventListener('keydown', function (e) {
    if (!pinModalState.open) return;
    if (/^\d$/.test(e.key)) {
      e.preventDefault();
      handlePinDigit(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handlePinBackspace();
    } else if (e.key === 'Escape' && pinModalState.allowCancel) {
      e.preventDefault();
      var cb = pinModalState.onCancel;
      closePinModal();
      if (cb) cb();
    }
  });

  // --- PROFILE SWITCHING & LOCKING ---
  function activateProfile(profileId) {
    state.activeProfileId = profileId;
    state.lockedProfileId = null;
    saveState();
    renderHeaderBadge(headerBadgeElId);
    if (typeof onActivatedCallback === 'function') {
      onActivatedCallback(getActiveProfile());
    }
  }

  function finishProfileSelection(profileId, fromGate) {
    markProfilePicked();
    activateProfile(profileId);
    closeProfileModal();
    if (fromGate && typeof global.switchMainView === 'function') {
      global.switchMainView('home');
    }
  }

  function requestSwitchProfile(profileId, opts) {
    var target = findProfile(profileId);
    if (!target) return;
    var fromGate = Boolean(opts && opts.fromGate);
    if (!target.pinHash) {
      finishProfileSelection(target.id, fromGate);
      return;
    }
    openPinModal({
      title: (target.avatar ? target.avatar + ' ' : '') + target.name,
      subtitle: '4-stellige PIN zum Entsperren eingeben',
      allowCancel: true,
      onSubmit: function (pin) {
        if (hashPin(pin, target.pinSalt) === target.pinHash) {
          finishProfileSelection(target.id, fromGate);
          return true;
        }
        return false;
      }
    });
  }

  function lockCurrentProfile() {
    var p = getActiveProfile();
    if (!p) return;
    if (!p.pinHash) {
      openProfileModal('settings');
      return;
    }
    state.lockedProfileId = p.id;
    saveState();
    closeProfileModal();
    promptLockedProfile(p);
  }

  function promptLockedProfile(p) {
    openPinModal({
      title: p.avatar + ' ' + p.name + ' (Gesperrt)',
      subtitle: '4-stellige PIN eingeben, um fortzufahren',
      allowCancel: false,
      onSubmit: function (pin) {
        if (hashPin(pin, p.pinSalt) === p.pinHash) {
          activateProfile(p.id);
          return true;
        }
        return false;
      }
    });
  }

  // --- PROFILE MANAGEMENT MODAL ---
  function openProfileModal(tab) {
    profileModalTab = tab || 'list';
    renderProfileModal();
  }

  function closeProfileModal() {
    var root = document.getElementById('pe-profile-modal-root');
    if (root) root.innerHTML = '';
  }

  function renderProfileModal() {
    ensureModalContainers();
    var root = document.getElementById('pe-profile-modal-root');
    if (!root) return;

    var active = getActiveProfile();

    var tabsHtml =
      '<div class="flex flex-wrap gap-1.5 border-b border-ide-border pb-3 mb-4">' +
        '<button type="button" data-pe-tab="list" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ' + (profileModalTab === 'list' ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-bg text-ide-muted hover:text-ide-text') + '">👥 Profile (' + state.profiles.length + ')</button>' +
        '<button type="button" data-pe-tab="create" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ' + (profileModalTab === 'create' ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-bg text-ide-muted hover:text-ide-text') + '">➕ Neu</button>' +
        '<button type="button" data-pe-tab="settings" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ' + (profileModalTab === 'settings' ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-bg text-ide-muted hover:text-ide-text') + '">⚙️ Profilbild &amp; PIN</button>' +
        '<button type="button" data-pe-tab="cloud" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ' + (profileModalTab === 'cloud' ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-bg text-ide-muted hover:text-ide-text') + '">☁️ Cloud-Login</button>' +
      '</div>';

    var bodyHtml = '';

    if (profileModalTab === 'list') {
      bodyHtml = '<div class="space-y-2.5 max-h-80 overflow-y-auto pr-1">' +
        state.profiles.map(function (p) {
          var isAct = p.id === active.id;
          var badge = computeBadgeLevel(p);
          return '<div data-pe-switch="' + escHtml(p.id) + '" class="flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ' +
            (isAct ? 'border-ide-blue bg-ide-blue/10' : 'border-ide-border bg-ide-bg/50 hover:bg-ide-bg') + '">' +
            '<div class="flex items-center gap-3">' +
              renderAvatar(p.avatar, 'w-10 h-10') +
              '<div>' +
                '<div class="font-semibold text-sm text-ide-text flex items-center gap-1.5">' +
                  escHtml(p.name) +
                  (p.pinHash ? '<span title="PIN-geschützt">🔒</span>' : '') +
                  (isAct ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-ide-blue/20 text-ide-blue font-bold">AKTIV</span>' : '') +
                '</div>' +
                '<div class="text-xs text-ide-muted">' + escHtml(badge) + ' • ' + Object.keys(p.data.solvedIds || {}).length + ' gelöst</div>' +
              '</div>' +
            '</div>' +
            (isAct ? '<span class="text-xs text-ide-green font-semibold">✓</span>' : '<span class="text-xs text-ide-muted">Wechseln →</span>') +
          '</div>';
        }).join('') +
      '</div>';
    } else if (profileModalTab === 'create') {
      bodyHtml =
        '<form id="pe-create-form" class="space-y-3">' +
          '<div>' +
            '<label class="block text-xs text-ide-muted mb-1">Lustiges Profilbild wechseln</label>' +
            '<div class="grid grid-cols-8 gap-1.5">' +
              getAvatarChoices().map(function (av) {
                var sel = active.avatar === av.id;
                return '<button type="button" data-pe-edit-av="' + escHtml(av.id) + '" title="' + escHtml(av.name) + '" class="p-1 rounded-lg border flex items-center justify-center transition ' + (sel ? 'border-ide-blue bg-ide-blue/20' : 'border-ide-border bg-ide-bg hover:border-ide-muted') + '">' + renderAvatar(av.id, 'w-8 h-8') + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div>' +
            '<label class="block text-xs text-ide-muted mb-1">Profilname</label>' +
            '<input id="pe-new-name" type="text" required maxlength="40" placeholder="z.B. Max Mustermann" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text focus:outline-none focus:border-ide-blue" />' +
          '</div>' +
          '<div>' +
            '<label class="block text-xs text-ide-muted mb-1">Profilbild wählen</label>' +
            '<div class="grid grid-cols-8 gap-1.5" id="pe-avatar-picker">' +
              getAvatarChoices().map(function (av, idx) {
                return '<button type="button" data-pe-av="' + escHtml(av.id) + '" title="' + escHtml(av.name) + '" class="p-1 rounded-lg border flex items-center justify-center transition ' + (idx === 0 ? 'border-ide-blue bg-ide-blue/20' : 'border-ide-border bg-ide-bg hover:border-ide-muted') + '">' + renderAvatar(av.id, 'w-8 h-8') + '</button>';
              }).join('') +
            '</div>' +
            '<input type="hidden" id="pe-new-avatar" value="' + escHtml(getAvatarChoices()[0].id) + '" />' +
          '</div>' +
          '<div>' +
            '<label class="block text-xs text-ide-muted mb-1">Akzentfarbe</label>' +
            '<div class="flex flex-wrap gap-2" id="pe-color-picker">' +
              COLORS.map(function (c, idx) {
                return '<button type="button" data-pe-col="' + c.value + '" class="w-7 h-7 rounded-full border-2 transition ' + (idx === 0 ? 'border-white scale-110' : 'border-transparent') + '" style="background:' + c.value + '" title="' + c.name + '"></button>';
              }).join('') +
            '</div>' +
            '<input type="hidden" id="pe-new-color" value="' + COLORS[0].value + '" />' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-3">' +
            '<div>' +
              '<label class="block text-xs text-ide-muted mb-1">4-stellige PIN *</label>' +
              '<input id="pe-new-pin" type="password" inputmode="numeric" maxlength="4" pattern="\\d{4}" required placeholder="••••" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text tracking-widest focus:outline-none focus:border-ide-blue" />' +
            '</div>' +
            '<div>' +
              '<label class="block text-xs text-ide-muted mb-1">PIN bestätigen *</label>' +
              '<input id="pe-new-pin2" type="password" inputmode="numeric" maxlength="4" pattern="\\d{4}" required placeholder="••••" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text tracking-widest focus:outline-none focus:border-ide-blue" />' +
            '</div>' +
          '</div>' +
          '<div id="pe-create-err" class="text-xs text-ide-red hidden"></div>' +
          '<button type="submit" class="w-full py-2.5 rounded-xl bg-ide-blue hover:bg-blue-600 text-white font-semibold text-sm transition">Profil erstellen & aktivieren</button>' +
        '</form>';
    } else if (profileModalTab === 'settings') {
      root.querySelectorAll('[data-pe-edit-av]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          active.avatar = btn.getAttribute('data-pe-edit-av');
          saveState();
          renderHeaderBadge(headerBadgeElId);
          renderProfileModal();
        });
      });
      bodyHtml =
        '<div class="space-y-4 max-h-80 overflow-y-auto pr-1">' +
          '<div class="p-3 rounded-xl bg-ide-bg/50 border border-ide-border space-y-2">' +
            '<div class="text-xs font-semibold text-ide-text">Profil bearbeiten</div>' +
            '<div class="flex gap-2">' +
              '<input id="pe-edit-name" type="text" maxlength="40" value="' + escHtml(active.name) + '" class="flex-1 px-3 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
              '<button type="button" id="pe-save-name" class="px-3 py-1.5 rounded-lg bg-ide-blue text-white text-xs font-semibold">Speichern</button>' +
            '</div>' +
          '</div>' +
          '<div class="p-3 rounded-xl bg-ide-bg/50 border border-ide-border space-y-2">' +
            '<div class="text-xs font-semibold text-ide-text">' + (active.pinHash ? '4-stellige PIN ändern' : '4-stellige PIN festlegen') + '</div>' +
            (active.pinHash ? '<input id="pe-old-pin" type="password" inputmode="numeric" maxlength="4" placeholder="Alte PIN" class="w-full px-3 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' : '') +
            '<div class="flex gap-2">' +
              '<input id="pe-set-pin" type="password" inputmode="numeric" maxlength="4" placeholder="Neue 4-stellige PIN" class="flex-1 px-3 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
              '<button type="button" id="pe-save-pin" class="px-3 py-1.5 rounded-lg bg-ide-purple text-white text-xs font-semibold">PIN setzen</button>' +
            '</div>' +
            '<div id="pe-pin-msg" class="text-xs hidden"></div>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button type="button" id="pe-lock-now" class="flex-1 py-2 px-3 rounded-xl bg-ide-bg hover:bg-ide-border border border-ide-border text-xs font-semibold text-ide-text">🔒 Jetzt sperren</button>' +
            '<button type="button" id="pe-export-btn" class="flex-1 py-2 px-3 rounded-xl bg-ide-bg hover:bg-ide-border border border-ide-border text-xs font-semibold text-ide-text">📤 JSON Export</button>' +
            '<label class="flex-1 py-2 px-3 rounded-xl bg-ide-bg hover:bg-ide-border border border-ide-border text-xs font-semibold text-ide-text text-center cursor-pointer">📥 JSON Import<input id="pe-import-file" type="file" accept="application/json" class="hidden" /></label>' +
          '</div>' +
          (state.profiles.length > 1
            ? '<button type="button" id="pe-delete-prof" class="w-full py-2 rounded-xl bg-ide-red/10 hover:bg-ide-red/20 border border-ide-red/40 text-ide-red text-xs font-semibold">🗑️ Aktives Profil löschen</button>'
            : '') +
        '</div>';
    } else if (profileModalTab === 'cloud') {
      var cloudUrl = (typeof global.CloudSync !== 'undefined') ? global.CloudSync.getEndpoint() : '';
      var cloudStatus = (typeof global.CloudSync !== 'undefined') ? global.CloudSync.getStatus() : { msg: 'Nicht verfügbar' };
      bodyHtml =
        '<div class="space-y-4">' +
          '<div class="p-3 rounded-xl bg-ide-bg border border-ide-border space-y-2.5">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-xs font-bold text-white">Auf diesem Gerät einloggen</span>' +
              '<span class="text-[11px] font-mono text-ide-cyan">' + escHtml(cloudStatus.msg) + '</span>' +
            '</div>' +
            '<form id="pe-cloud-login-form" class="space-y-2">' +
              '<input id="pe-cloud-name" type="text" required placeholder="Profilname (wie auf dem anderen Gerät)" class="w-full px-3 py-2 rounded-lg bg-ide-surface border border-ide-border text-xs text-ide-text focus:outline-none focus:border-ide-blue" />' +
              '<div class="flex gap-2">' +
                '<input id="pe-cloud-pin" type="password" inputmode="numeric" maxlength="4" placeholder="4-stellige PIN" class="flex-1 px-3 py-2 rounded-lg bg-ide-surface border border-ide-border text-xs text-ide-text font-mono focus:outline-none focus:border-ide-blue" />' +
                '<button type="submit" class="px-4 py-2 rounded-lg bg-ide-blue text-[#0d0f17] text-xs font-extrabold">Einloggen</button>' +
              '</div>' +
            '</form>' +
            '<div id="pe-cloud-msg" class="text-xs hidden"></div>' +
          '</div>' +
          '<div class="flex items-center justify-between gap-2">' +
            '<button type="button" id="pe-cloud-push" class="px-3 py-2 rounded-lg bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white">☁️ Aktives Profil hochladen</button>' +
          '</div>' +
          '<details class="p-3 rounded-xl bg-ide-bg border border-ide-border text-xs">' +
            '<summary class="cursor-pointer font-semibold text-ide-muted hover:text-white">Server-URL konfigurieren (Firebase / Worker)</summary>' +
            '<div class="mt-2.5 space-y-2">' +
              '<input id="pe-cloud-url" type="url" value="' + escHtml(cloudUrl) + '" placeholder="https://dein-projekt.europe-west1.firebasedatabase.app" class="w-full px-3 py-2 rounded-lg bg-ide-surface border border-ide-border text-xs text-white font-mono" />' +
              '<button type="button" id="pe-cloud-save-url" class="px-3 py-1.5 rounded-lg bg-ide-green text-[#0d0f17] text-xs font-bold">Server-URL speichern</button>' +
            '</div>' +
          '</details>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">' +
        '<div class="w-full max-w-md bg-[#0b0816] border border-ide-border rounded-2xl p-5 shadow-2xl">' +
          '<div class="flex items-center justify-between mb-3">' +
            '<h2 class="text-base font-bold text-ide-text">👤 Profil-Manager</h2>' +
            '<button type="button" id="pe-modal-close" class="text-ide-muted hover:text-ide-text text-lg leading-none">✕</button>' +
          '</div>' +
          tabsHtml +
          bodyHtml +
        '</div>' +
      '</div>';

    document.getElementById('pe-modal-close').addEventListener('click', closeProfileModal);
    root.querySelectorAll('[data-pe-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        profileModalTab = btn.getAttribute('data-pe-tab');
        renderProfileModal();
      });
    });

    if (profileModalTab === 'list') {
      root.querySelectorAll('[data-pe-switch]').forEach(function (el) {
        el.addEventListener('click', function () {
          var id = el.getAttribute('data-pe-switch');
          if (id === active.id) {
            closeProfileModal();
          } else {
            requestSwitchProfile(id);
          }
        });
      });
    } else if (profileModalTab === 'create') {
      root.querySelectorAll('[data-pe-av]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.getElementById('pe-new-avatar').value = btn.getAttribute('data-pe-av');
          root.querySelectorAll('[data-pe-av]').forEach(function (b) {
            b.className = 'w-9 h-9 rounded-lg border text-lg flex items-center justify-center transition border-ide-border bg-ide-bg';
          });
          btn.className = 'w-9 h-9 rounded-lg border text-lg flex items-center justify-center transition border-ide-blue bg-ide-blue/20';
        });
      });
      root.querySelectorAll('[data-pe-col]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.getElementById('pe-new-color').value = btn.getAttribute('data-pe-col');
          root.querySelectorAll('[data-pe-col]').forEach(function (b) {
            b.className = 'w-7 h-7 rounded-full border-2 transition border-transparent';
          });
          btn.className = 'w-7 h-7 rounded-full border-2 transition border-white scale-110';
        });
      });
      document.getElementById('pe-create-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('pe-new-name').value.trim();
        var avatar = document.getElementById('pe-new-avatar').value;
        var color = document.getElementById('pe-new-color').value;
        var pin1 = document.getElementById('pe-new-pin').value.trim();
        var pin2 = document.getElementById('pe-new-pin2').value.trim();
        var errEl = document.getElementById('pe-create-err');
        if (!name) {
          errEl.textContent = 'Bitte einen Namen eingeben.';
          errEl.classList.remove('hidden');
          return;
        }
        if (!isValidPin(pin1)) {
          errEl.textContent = 'Die PIN muss genau 4 Ziffern enthalten.';
          errEl.classList.remove('hidden');
          return;
        }
        if (pin1 !== pin2) {
          errEl.textContent = 'Die PINs stimmen nicht überein.';
          errEl.classList.remove('hidden');
          return;
        }
        var salt = generateSalt();
        var newProf = normalizeProfile({
          id: generateId(),
          name: name,
          avatar: avatar,
          color: color,
          pinSalt: salt,
          pinHash: hashPin(pin1, salt),
          createdAt: new Date().toISOString()
        });
        state.profiles.push(newProf);
        finishProfileSelection(newProf.id, true);
      });
    } else if (profileModalTab === 'settings') {
      root.querySelectorAll('[data-pe-edit-av]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          active.avatar = btn.getAttribute('data-pe-edit-av');
          saveState();
          renderHeaderBadge(headerBadgeElId);
          renderProfileModal();
        });
      });
      document.getElementById('pe-save-name').addEventListener('click', function () {
        var val = document.getElementById('pe-edit-name').value.trim();
        if (val) {
          active.name = val.slice(0, 40);
          saveState();
          renderHeaderBadge(headerBadgeElId);
          renderProfileModal();
        }
      });
      document.getElementById('pe-save-pin').addEventListener('click', function () {
        var oldEl = document.getElementById('pe-old-pin');
        var newPin = document.getElementById('pe-set-pin').value.trim();
        var msgEl = document.getElementById('pe-pin-msg');
        msgEl.classList.remove('hidden', 'text-ide-red', 'text-ide-green');
        if (active.pinHash) {
          var oldPin = oldEl ? oldEl.value.trim() : '';
          if (hashPin(oldPin, active.pinSalt) !== active.pinHash) {
            msgEl.textContent = 'Alte PIN ist falsch.';
            msgEl.classList.add('text-ide-red');
            return;
          }
        }
        if (!isValidPin(newPin)) {
          msgEl.textContent = 'Neue PIN muss genau 4 Ziffern haben.';
          msgEl.classList.add('text-ide-red');
          return;
        }
        var salt = generateSalt();
        active.pinSalt = salt;
        active.pinHash = hashPin(newPin, salt);
        saveState();
        msgEl.textContent = 'PIN erfolgreich gespeichert!';
        msgEl.classList.add('text-ide-green');
      });
      document.getElementById('pe-lock-now').addEventListener('click', lockCurrentProfile);
      document.getElementById('pe-export-btn').addEventListener('click', function () {
        var exportObj = Object.assign({}, active);
        delete exportObj.pinHash;
        delete exportObj.pinSalt;
        var blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'study-hub-profile-' + active.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.json';
        a.click();
        URL.revokeObjectURL(url);
      });
      document.getElementById('pe-import-file').addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          var parsed = safeJsonParse(reader.result, null);
          if (!parsed || !parsed.name || !parsed.data) return;
          var imported = normalizeProfile(parsed);
          imported.id = generateId();
          imported.pinHash = null;
          imported.pinSalt = null;
          state.profiles.push(imported);
          activateProfile(imported.id);
          closeProfileModal();
        };
        reader.readAsText(file);
      });
      var delBtn = document.getElementById('pe-delete-prof');
      if (delBtn) {
        delBtn.addEventListener('click', function () {
          if (state.profiles.length <= 1) return;
          var doDelete = function () {
            state.profiles = state.profiles.filter(function (p) { return p.id !== active.id; });
            activateProfile(state.profiles[0].id);
            renderProfileModal();
          };
          if (active.pinHash) {
            openPinModal({
              title: 'Profil löschen bestätigen',
              subtitle: 'PIN eingeben, um "' + active.name + '" zu löschen',
              allowCancel: true,
              onSubmit: function (pin) {
                if (hashPin(pin, active.pinSalt) === active.pinHash) {
                  doDelete();
                  return true;
                }
                return false;
              }
            });
          } else {
            doDelete();
          }
        });
      }
    } else if (profileModalTab === 'cloud') {
      var msgEl = document.getElementById('pe-cloud-msg');
      var showCloudMsg = function (txt, ok) {
        if (!msgEl) return;
        msgEl.textContent = txt;
        msgEl.className = 'text-xs ' + (ok ? 'text-ide-green' : 'text-ide-red');
      };
      var loginForm = document.getElementById('pe-cloud-login-form');
      if (loginForm) {
        loginForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          var name = document.getElementById('pe-cloud-name').value.trim();
          var pin = document.getElementById('pe-cloud-pin').value.trim();
          if (!name || typeof global.CloudSync === 'undefined') return;
          showCloudMsg('Suche Profil auf Server...', true);
          var res = await global.CloudSync.fetchProfile(name);
          if (!res.ok) { showCloudMsg(res.error || 'Fehler beim Laden', false); return; }
          var remote = res.profile;
          if (remote.pinHash && hashPin(pin, remote.pinSalt) !== remote.pinHash) {
            showCloudMsg('PIN stimmt nicht mit dem Server-Profil überein.', false);
            return;
          }
          var norm = normalizeProfile(remote);
          var idx = state.profiles.findIndex(function (p) { return p.name.toLowerCase() === norm.name.toLowerCase(); });
          if (idx >= 0) state.profiles[idx] = norm;
          else state.profiles.push(norm);
          finishProfileSelection(norm.id, true);
        });
      }
      var pushBtn = document.getElementById('pe-cloud-push');
      if (pushBtn) {
        pushBtn.addEventListener('click', async function () {
          if (typeof global.CloudSync === 'undefined') return;
          var r = await global.CloudSync.pushProfileNow(active);
          showCloudMsg(r.ok ? 'Profil erfolgreich hochgeladen!' : (r.error || 'Kein Server konfiguriert.'), r.ok);
        });
      }
      var saveUrlBtn = document.getElementById('pe-cloud-save-url');
      if (saveUrlBtn) {
        saveUrlBtn.addEventListener('click', function () {
          var url = document.getElementById('pe-cloud-url').value.trim();
          if (typeof global.CloudSync !== 'undefined') {
            global.CloudSync.setEndpoint(url);
            renderProfileModal();
          }
        });
      }
    }
  }

  function renderHeaderBadge(elId) {
    if (!elId) return;
    headerBadgeElId = elId;
    var el = document.getElementById(elId);
    if (!el) return;
    var p = getActiveProfile();
    if (!p) return;
    var levelLabel = computeBadgeLevel(p);
    el.innerHTML =
      '<button type="button" id="pe-header-btn" class="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-[#161920] hover:bg-[#1e2330] border border-white/10 hover:border-ide-blue/50 text-xs font-medium text-ide-text transition shadow-sm">' +
        renderProfileGraphic(p, 'w-6 h-6', 'text-xs') +
        '<span class="hidden sm:inline max-w-[110px] truncate font-semibold text-white">' + escHtml(p.name) + '</span>' +
        '<span class="px-1.5 py-0.5 rounded-full bg-ide-blue/15 border border-ide-blue/30 text-[10px] font-semibold text-ide-blue leading-none">' + escHtml(levelLabel) + '</span>' +
      '</button>';
    var btn = document.getElementById('pe-header-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        openProfileModal('list');
      });
    }
  }

  // --- NETFLIX-STYLE STARTUP PROFILE GATE ---
  var gateSessionToken = 0;

  function mergeCloudProfiles(remoteList) {
    if (!Array.isArray(remoteList) || remoteList.length === 0) return false;
    var changed = false;
    remoteList.forEach(function (remote) {
      if (!remote || !remote.name) return;
      var norm = normalizeProfile(remote);
      var key = norm.name.trim().toLowerCase();
      var exists = state.profiles.some(function (lp) {
        return lp.id === norm.id || lp.name.trim().toLowerCase() === key;
      });
      if (!exists) {
        state.profiles.push(norm);
        changed = true;
      }
    });
    if (changed) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }
    return changed;
  }

  function renderProfileGateDom(cloudLoading) {
    ensureModalContainers();
    var root = document.getElementById('pe-profile-modal-root');
    if (!root) return;

    var cardsHtml = state.profiles.map(function (p) {
      var levelLabel = computeBadgeLevel(p);
      return (
        '<button type="button" data-pe-gate="' + escHtml(p.id) + '" ' +
          'class="group relative flex flex-col items-center justify-between gap-3 p-5 rounded-2xl bg-[#161920] hover:bg-[#1c202a] border border-white/10 hover:border-ide-blue/70 transition-all duration-150 hover:-translate-y-1 w-40 sm:w-44 min-h-[192px] shadow-lg text-center">' +
          (p.pinHash
            ? '<span class="absolute top-3 right-3 text-xs text-ide-muted group-hover:text-ide-text" title="PIN-geschützt">🔒</span>'
            : '') +
          '<div class="mt-2 transition-transform duration-150 group-hover:scale-105">' +
            renderProfileGraphic(p, 'w-16 h-16', 'text-2xl') +
          '</div>' +
          '<div class="w-full space-y-1.5">' +
            '<div class="font-semibold text-sm text-white group-hover:text-ide-blue truncate">' + escHtml(p.name) + '</div>' +
            '<div class="inline-flex items-center px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-ide-muted">' + escHtml(levelLabel) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    root.innerHTML =
      '<div id="pe-profile-gate" class="fixed inset-0 z-[85] bg-[#0b0d12]/95 backdrop-blur-md flex flex-col items-center justify-center p-6 overflow-y-auto">' +
        '<div class="max-w-4xl w-full text-center space-y-8">' +
          '<div class="space-y-2">' +
            '<div class="text-xs font-semibold uppercase tracking-widest text-ide-muted">Study Hub</div>' +
            '<h1 class="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">Wer lernt gerade?</h1>' +
            '<p class="text-xs sm:text-sm text-ide-muted">' +
              (cloudLoading ? 'Lade Profile …' : 'Wähle dein Profil aus, um deinen Lernstand zu laden.') +
            '</p>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-4">' +
            cardsHtml +
            '<button type="button" id="pe-gate-add" ' +
              'class="group flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-[#161920]/70 hover:bg-[#1c202a] border border-dashed border-white/15 hover:border-ide-blue/60 transition-all duration-150 hover:-translate-y-1 w-40 sm:w-44 min-h-[192px]">' +
              '<div class="w-14 h-14 rounded-full bg-white/5 group-hover:bg-ide-blue/15 border border-white/10 flex items-center justify-center text-2xl text-ide-muted group-hover:text-ide-blue transition">+</div>' +
              '<span class="font-semibold text-sm text-ide-muted group-hover:text-white">+ Neues Profil</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    root.querySelectorAll('[data-pe-gate]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        requestSwitchProfile(btn.getAttribute('data-pe-gate'), { fromGate: true });
      });
    });
    var addBtn = document.getElementById('pe-gate-add');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        openProfileModal('create');
      });
    }
  }

  function openProfileGate() {
    var token = ++gateSessionToken;
    var hasCloud = typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.listProfiles === 'function' && global.CloudSync.isConfigured();
    renderProfileGateDom(hasCloud);
    if (hasCloud) {
      global.CloudSync.listProfiles().then(function (remoteProfiles) {
        if (token !== gateSessionToken) return;
        if (!document.getElementById('pe-profile-gate')) return;
        mergeCloudProfiles(remoteProfiles);
        renderProfileGateDom(false);
      }).catch(function () {
        if (token !== gateSessionToken) return;
        if (document.getElementById('pe-profile-gate')) renderProfileGateDom(false);
      });
    }
  }

  function openProfileSelectorScreen() {
    openProfileGate();
  }

  function init(onProfileActivated) {
    onActivatedCallback = onProfileActivated || null;
    loadState();
    ensureModalContainers();
    if (!isProfilePicked()) {
      openProfileGate();
    } else {
      var active = getActiveProfile();
      if (state.lockedProfileId && active && active.id === state.lockedProfileId && active.pinHash) {
        promptLockedProfile(active);
      } else if (active) {
        renderHeaderBadge(headerBadgeElId);
        if (typeof onActivatedCallback === 'function') {
          onActivatedCallback(active);
        }
      }
    }
  }

  global.ProfileEngine = {
    init: init,
    getActiveProfile: getActiveProfile,
    getAllProfiles: getAllProfiles,
    getProfileData: getProfileData,
    saveProfileData: saveProfileData,
    getSetting: getSetting,
    setSetting: setSetting,
    recordEvent: recordEvent,
    computeBadgeLevel: computeBadgeLevel,
    openProfileModal: openProfileModal,
    openProfileGate: openProfileGate,
    openProfileSelectorScreen: openProfileSelectorScreen,
    closeProfileModal: closeProfileModal,
    lockCurrentProfile: lockCurrentProfile,
    renderHeaderBadge: renderHeaderBadge
  };
})(window);
