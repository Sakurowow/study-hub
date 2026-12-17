/**
 * Study Hub — Profile Engine (core/profile-engine.js)
 * Mandatory Auth Gate (Name + Matrikelnummer + SHA-256 4-digit PIN),
 * Firebase RTDB directory auto-loading (/profiles/__hub_directory__.json),
 * seamless legacy migration (16-hex -> SHA-256 + one-time Matrikelnummer prompt),
 * stats tracking, and settings-only JSON backup.
 * Zero-dependency, GitHub-Pages-safe IIFE module.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'study_hub_profiles_v10';
  var PICKED_SESSION_KEY = 'study_hub_profile_picked';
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

  var directoryCache = [];
  var directoryLoaded = false;
  var pendingLegacyData = null;

  var onActivatedCallback = null;
  var headerBadgeElId = null;

  // PIN Pad modal state
  var pinModalState = {
    open: false,
    title: '',
    subtitle: '',
    digits: '',
    busy: false,
    allowCancel: true,
    onSubmit: null,
    onCancel: null
  };

  // Profile Manager modal state
  var profileModalTab = 'list'; // 'list' | 'create' | 'settings'
  var authGateTab = 'login';    // 'login' | 'register'
  var gateSessionToken = 0;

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
    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.generateSaltHex === 'function') {
      return global.CloudSync.generateSaltHex(16);
    }
    var arr = [];
    for (var i = 0; i < 32; i++) {
      arr.push(Math.floor(Math.random() * 16).toString(16));
    }
    return arr.join('');
  }

  // Legacy 16-hex FNV/Murmur hash (ONLY used to verify & migrate old profiles!)
  function legacyHashPin(pin, salt) {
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

  async function sha256HashPin(pin, salt) {
    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.sha256PinHash === 'function') {
      return await global.CloudSync.sha256PinHash(pin, salt);
    }
    var enc = new TextEncoder().encode(String(salt || '') + ':' + String(pin || '') + ':study_hub_v2');
    var digest = await global.crypto.subtle.digest('SHA-256', enc);
    var bytes = new Uint8Array(digest);
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
    return out;
  }

  function isValidPin(pin) {
    return /^\d{4}$/.test(String(pin || ''));
  }

  function isValidMatrikel(val) {
    return /^\d{4,12}$/.test(String(val || '').trim());
  }

  function deriveUserKey(name, explicitKey) {
    if (explicitKey) {
      return String(explicitKey).trim();
    }
    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.userKeyFromName === 'function') {
      return global.CloudSync.userKeyFromName(name);
    }
    return String(name || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'default';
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
      learnHub: {},
      stats: defaultStats()
    };
  }

  function normalizeProfile(p) {
    var baseData = defaultData();
    var d = p && p.data && typeof p.data === 'object' ? p.data : {};
    var s = d.stats || {};
    var cleanData = {};
    // Preserve any additional module keys (e.g., learnHub, notes, badges) without data loss
    Object.keys(d).forEach(function (k) {
      if (k !== 'stats') cleanData[k] = d[k];
    });
    cleanData.solvedIds = d.solvedIds && typeof d.solvedIds === 'object' ? d.solvedIds : baseData.solvedIds;
    cleanData.examScores = d.examScores && typeof d.examScores === 'object' ? d.examScores : baseData.examScores;
    cleanData.klausurScores = d.klausurScores && typeof d.klausurScores === 'object' ? d.klausurScores : baseData.klausurScores;
    cleanData.fcProgress = d.fcProgress && typeof d.fcProgress === 'object' ? d.fcProgress : baseData.fcProgress;
    cleanData.fcCustom = Array.isArray(d.fcCustom) ? d.fcCustom : baseData.fcCustom;
    cleanData.calendarEvents = Array.isArray(d.calendarEvents) ? d.calendarEvents : baseData.calendarEvents;
    cleanData.learnHub = d.learnHub && typeof d.learnHub === 'object' && !Array.isArray(d.learnHub) ? d.learnHub : baseData.learnHub;
    cleanData.stats = {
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
    };

    var name = String((p && p.name) || 'Profil').slice(0, 40);
    return {
      id: (p && p.id) || generateId(),
      userKey: deriveUserKey(name, p && p.userKey),
      name: name,
      matrikelnummer: String((p && p.matrikelnummer) || '').trim(),
      avatar: (p && p.avatar) || '🎓',
      color: (p && p.color) || '#3b82f6',
      statusText: String((p && p.statusText) || '').slice(0, 100),
      pinAlgo: (p && p.pinAlgo) || null,
      pinHash: (p && p.pinHash) || null,
      pinSalt: (p && p.pinSalt) || null,
      createdAt: (p && p.createdAt) || new Date().toISOString(),
      updatedAt: (p && p.updatedAt) || new Date().toISOString(),
      settings: Object.assign({}, (p && p.settings) || {}, {
        testatMinutes: (p && p.settings && Number(p.settings.testatMinutes)) || 25,
        klausurMinutes: (p && p.settings && Number(p.settings.klausurMinutes)) || 60
      }),
      data: cleanData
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

  function saveState(skipCloud) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!skipCloud && typeof global.CloudSync !== 'undefined' && global.CloudSync.isConfigured()) {
        var act = getActiveProfile();
        if (act && act.pinHash && act.matrikelnummer) {
          global.CloudSync.pushProfile(act);
        }
      }
    } catch (e) {
      // Ignore quota errors
    }
  }

  function hasMeaningfulData(d) {
    if (!d) return false;
    if (Object.keys(d.solvedIds || {}).length > 0) return true;
    if (Object.keys(d.examScores || {}).length > 0) return true;
    if (Object.keys(d.klausurScores || {}).length > 0) return true;
    if (Object.keys(d.fcProgress || {}).length > 0) return true;
    if (Array.isArray(d.fcCustom) && d.fcCustom.length > 0) return true;
    return false;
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

  function mergeDataObjects(target, source) {
    if (!source || typeof source !== 'object') return target;
    var out = Object.assign({}, target);
    out.solvedIds = Object.assign({}, source.solvedIds || {}, target.solvedIds || {});
    out.examScores = Object.assign({}, source.examScores || {}, target.examScores || {});
    out.klausurScores = Object.assign({}, source.klausurScores || {}, target.klausurScores || {});
    out.fcProgress = Object.assign({}, source.fcProgress || {}, target.fcProgress || {});
    if (Array.isArray(source.fcCustom) && (!Array.isArray(target.fcCustom) || target.fcCustom.length === 0)) {
      out.fcCustom = source.fcCustom.slice();
    }
    if (Array.isArray(source.calendarEvents) && (!Array.isArray(target.calendarEvents) || target.calendarEvents.length === 0)) {
      out.calendarEvents = source.calendarEvents.slice();
    }
    if (source.learnHub && typeof source.learnHub === 'object') {
      out.learnHub = Object.assign({}, source.learnHub, target.learnHub || {});
    }
    if ((target.stats && typeof target.stats === 'object') || (source.stats && typeof source.stats === 'object')) {
      var tStats = (target.stats && typeof target.stats === 'object') ? target.stats : {};
      var sStats = (source.stats && typeof source.stats === 'object') ? source.stats : {};
      var mergedStats = Object.assign({}, sStats, tStats);
      var numKeys = [
        'totalStudySeconds', 'javaCharsTyped', 'semicolonsTyped', 'codeRuns',
        'mcCorrect', 'mcWrong', 'textChecked', 'javaPassed'
      ];
      for (var i = 0; i < numKeys.length; i++) {
        var nk = numKeys[i];
        mergedStats[nk] = Math.max(Number(tStats[nk]) || 0, Number(sStats[nk]) || 0);
      }
      var arrKeys = ['activeDays', 'lecturesOpened'];
      for (var j = 0; j < arrKeys.length; j++) {
        var ak = arrKeys[j];
        var combined = [];
        var seen = Object.create(null);
        var a1 = Array.isArray(tStats[ak]) ? tStats[ak] : [];
        var a2 = Array.isArray(sStats[ak]) ? sStats[ak] : [];
        for (var x = 0; x < a1.length; x++) {
          var v1 = a1[x];
          if (!seen[v1]) { seen[v1] = true; combined.push(v1); }
        }
        for (var y = 0; y < a2.length; y++) {
          var v2 = a2[y];
          if (!seen[v2]) { seen[v2] = true; combined.push(v2); }
        }
        mergedStats[ak] = combined;
      }
      var tHours = (tStats.solvedByHour && typeof tStats.solvedByHour === 'object') ? tStats.solvedByHour : {};
      var sHours = (sStats.solvedByHour && typeof sStats.solvedByHour === 'object') ? sStats.solvedByHour : {};
      var mergedHours = Object.assign({}, sHours, tHours);
      var hourKeys = Object.keys(mergedHours);
      for (var h = 0; h < hourKeys.length; h++) {
        var hk = hourKeys[h];
        mergedHours[hk] = Math.max(Number(tHours[hk]) || 0, Number(sHours[hk]) || 0);
      }
      mergedStats.solvedByHour = mergedHours;
      out.stats = mergedStats;
    }
    return out;
  }

  function loadState() {
    var raw = safeJsonParse(localStorage.getItem(STORAGE_KEY), null);
    if (raw && Array.isArray(raw.profiles) && raw.profiles.length > 0) {
      state.profiles = raw.profiles.map(normalizeProfile);
      state.activeProfileId = raw.activeProfileId || null;
      state.lockedProfileId = raw.lockedProfileId || null;
      if (state.activeProfileId && !state.profiles.some(function (p) { return p.id === state.activeProfileId; })) {
        state.activeProfileId = null;
      }
    } else {
      // NO default/guest profile! Keep profiles empty until user registers or logs in.
      state.profiles = [];
      state.activeProfileId = null;
      state.lockedProfileId = null;
      var legacy = migrateLegacyData();
      if (hasMeaningfulData(legacy)) {
        pendingLegacyData = legacy;
      }
    }
  }

  function findProfile(id) {
    for (var i = 0; i < state.profiles.length; i++) {
      if (state.profiles[i].id === id) return state.profiles[i];
    }
    return null;
  }

  function findLocalByIdentifier(identifier) {
    var clean = String(identifier || '').trim();
    if (!clean) return null;
    var lower = clean.toLowerCase();
    return state.profiles.find(function (p) {
      return (p.matrikelnummer && p.matrikelnummer === clean) ||
        p.userKey.toLowerCase() === lower ||
        p.name.trim().toLowerCase() === lower ||
        p.id === clean;
    }) || null;
  }

  function getActiveProfile() {
    if (!state.activeProfileId) return null;
    return findProfile(state.activeProfileId);
  }

  function getActiveUserKey() {
    var p = getActiveProfile();
    return p ? (p.userKey || deriveUserKey(p.name)) : null;
  }

  function getAllProfiles() {
    return state.profiles.map(function (p) {
      return {
        id: p.id,
        userKey: p.userKey,
        name: p.name,
        matrikelnummer: p.matrikelnummer,
        avatar: p.avatar,
        color: p.color,
        hasPin: Boolean(p.pinHash),
        pinAlgo: p.pinAlgo || null,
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
    p.updatedAt = new Date().toISOString();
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
    p.updatedAt = new Date().toISOString();
    saveState();
  }

  function updateStatusText(text) {
    var p = getActiveProfile();
    if (!p) return;
    p.statusText = String(text || '').slice(0, 100);
    p.updatedAt = new Date().toISOString();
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
    p.updatedAt = new Date().toISOString();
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

  function computeStreak(profile) {
    var d = (profile && profile.data) || {};
    var activeDays = (d.stats && Array.isArray(d.stats.activeDays)) ? d.stats.activeDays : [];
    if (activeDays.length === 0) return 0;
    var set = {};
    activeDays.forEach(function (day) { set[day] = true; });
    var streak = 0;
    var cur = new Date();
    for (var i = 0; i < 365; i++) {
      var iso = cur.getFullYear() + '-' + String(cur.getMonth() + 1).padStart(2, '0') + '-' + String(cur.getDate()).padStart(2, '0');
      if (set[iso]) streak++;
      else if (i > 0) break;
      cur.setDate(cur.getDate() - 1);
    }
    return streak;
  }

  function getInitials(name) {
    var parts = String(name || 'P').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'P';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function isProfilePicked() {
    try {
      return sessionStorage.getItem(PICKED_SESSION_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function markProfilePicked() {
    try {
      sessionStorage.setItem(PICKED_SESSION_KEY, '1');
    } catch (e) {}
  }

  function clearProfilePicked() {
    try {
      sessionStorage.removeItem(PICKED_SESSION_KEY);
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

  // --- PIN VERIFICATION & LEGACY 16-HEX -> SHA-256 MIGRATION ---
  async function verifyAndUpgradePin(profile, enteredPin) {
    if (!profile || !profile.pinHash) return { ok: false, noPin: true };
    var pin = String(enteredPin || '').trim();
    if (!isValidPin(pin)) return { ok: false };

    if (profile.pinAlgo === 'sha256') {
      var h256 = await sha256HashPin(pin, profile.pinSalt);
      return { ok: h256 === profile.pinHash, migrated: false };
    }

    // Legacy 16-hex verification -> seamless SHA-256 upgrade!
    var legacyMatch = legacyHashPin(pin, profile.pinSalt) === profile.pinHash;
    if (!legacyMatch) return { ok: false };

    var newSalt = generateSalt();
    profile.pinSalt = newSalt;
    profile.pinHash = await sha256HashPin(pin, newSalt);
    profile.pinAlgo = 'sha256';
    profile.updatedAt = new Date().toISOString();
    return { ok: true, migrated: true };
  }

  // --- PIN PAD MODAL ---
  function openPinModal(opts) {
    pinModalState = {
      open: true,
      title: opts.title || 'PIN eingeben',
      subtitle: opts.subtitle || 'Bitte 4-stellige PIN eingeben',
      digits: '',
      busy: false,
      allowCancel: opts.allowCancel !== false,
      onSubmit: opts.onSubmit || function () { return true; },
      onCancel: opts.onCancel || function () {}
    };
    renderPinModal();
  }

  function closePinModal() {
    pinModalState.open = false;
    pinModalState.busy = false;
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
    pinModalState.busy = false;
    renderPinDots();
  }

  function submitPinDigits() {
    if (!pinModalState.open || pinModalState.busy || pinModalState.digits.length !== 4) return;
    var entered = pinModalState.digits;
    pinModalState.busy = true;
    setTimeout(async function () {
      try {
        var res = pinModalState.onSubmit ? await pinModalState.onSubmit(entered) : true;
        if (res === false) {
          triggerPinShake();
        } else {
          closePinModal();
        }
      } catch (err) {
        triggerPinShake();
      }
    }, 80);
  }

  function handlePinDigit(d) {
    if (!pinModalState.open || pinModalState.busy) return;
    if (pinModalState.digits.length >= 4) return;
    pinModalState.digits += String(d);
    renderPinDots();
    if (pinModalState.digits.length === 4) {
      submitPinDigits();
    }
  }

  function handlePinBackspace() {
    if (!pinModalState.open || pinModalState.busy) return;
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
      '<div class="fixed inset-0 z-[105] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">' +
        '<div id="pe-pin-box" class="w-full max-w-xs bg-ide-surface border border-ide-border rounded-2xl p-6 shadow-2xl text-center">' +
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
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submitPinDigits();
    } else if (e.key === 'Escape' && pinModalState.allowCancel) {
      e.preventDefault();
      var cb = pinModalState.onCancel;
      closePinModal();
      if (cb) cb();
    }
  });

  // --- PROFILE UPSERT, ACTIVATION & ONE-TIME LEGACY MIGRATION PROMPT ---
  function upsertLocalProfile(normProfile) {
    if (pendingLegacyData) {
      normProfile.data = mergeDataObjects(normProfile.data, pendingLegacyData);
      pendingLegacyData = null;
    }
    var idx = state.profiles.findIndex(function (p) {
      return p.id === normProfile.id || p.userKey === normProfile.userKey;
    });
    if (idx >= 0) {
      // Preserve newer/richer local data if same profile
      var existing = state.profiles[idx];
      var remTime = Date.parse(normProfile.updatedAt || 0) || 0;
      var locTime = Date.parse(existing.updatedAt || 0) || 0;
      if (locTime > remTime) {
        normProfile.data = mergeDataObjects(existing.data, normProfile.data);
      } else {
        normProfile.data = mergeDataObjects(normProfile.data, existing.data);
      }
      state.profiles[idx] = normProfile;
    } else {
      state.profiles.push(normProfile);
    }
    return normProfile;
  }

  function activateProfile(profileId, skipCloudPush) {
    state.activeProfileId = profileId;
    state.lockedProfileId = null;
    saveState(Boolean(skipCloudPush));
    renderHeaderBadge(headerBadgeElId);
    var act = getActiveProfile();
    if (act && typeof global.SocialHub !== 'undefined' && typeof global.SocialHub.onProfileActivated === 'function') {
      try { global.SocialHub.onProfileActivated(act); } catch (_) {}
    }
    if (typeof onActivatedCallback === 'function') {
      onActivatedCallback(act);
    }
  }

  function finishProfileSelection(profileId, fromGate, forceImmediateCloudPush) {
    markProfilePicked();
    activateProfile(profileId, true);
    closeProfileModal();
    var act = getActiveProfile();
    if (act && typeof global.CloudSync !== 'undefined' && global.CloudSync.isConfigured()) {
      if (forceImmediateCloudPush) {
        global.CloudSync.pushProfileNow(act);
      } else {
        global.CloudSync.upsertDirectoryEntry(act);
      }
    }
    if (fromGate && typeof global.switchMainView === 'function') {
      global.switchMainView('home');
    }
  }

  function promptLegacyCompletion(profile, opts) {
    ensureModalContainers();
    var root = document.getElementById('pe-pin-modal-root');
    if (!root) return;
    var needsName = !profile.name || profile.name === 'Mein Profil';
    var needsMatrikel = !isValidMatrikel(profile.matrikelnummer);
    var needsPin = !profile.pinHash;

    root.innerHTML =
      '<div class="fixed inset-0 z-[105] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">' +
        '<div class="w-full max-w-sm bg-ide-surface border border-ide-border rounded-2xl p-6 shadow-2xl space-y-4">' +
          '<div class="space-y-1">' +
            '<div class="text-[11px] font-bold uppercase tracking-wider text-ide-cyan">Profil-Upgrade (einmalig)</div>' +
            '<h3 class="text-lg font-bold text-ide-text">Profil vervollständigen</h3>' +
            '<p class="text-xs text-ide-muted">Dein bisheriger Lernstand bleibt zu 100 % erhalten. Bitte ergänze die fehlenden Pflichtangaben.</p>' +
          '</div>' +
          '<form id="pe-migrate-form" class="space-y-3">' +
            (needsName
              ? '<div><label class="block text-xs text-ide-muted mb-1">Name *</label><input id="pe-mig-name" type="text" required minlength="2" maxlength="40" value="' + escHtml(profile.name === 'Mein Profil' ? '' : profile.name) + '" placeholder="Name" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" /></div>'
              : '') +
            (needsMatrikel
              ? '<div><label class="block text-xs text-ide-muted mb-1">Matrikelnummer *</label><input id="pe-mig-matrikel" type="text" inputmode="numeric" required pattern="\\d{4,12}" placeholder="Matrikelnummer" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text font-mono" /></div>'
              : '') +
            (needsPin
              ? '<div class="grid grid-cols-2 gap-2.5">' +
                  '<div><label class="block text-xs text-ide-muted mb-1">4-stellige PIN *</label><input id="pe-mig-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" required placeholder="••••" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text tracking-widest" /></div>' +
                  '<div><label class="block text-xs text-ide-muted mb-1">Bestätigen *</label><input id="pe-mig-pin2" type="password" inputmode="numeric" autocomplete="off" maxlength="4" required placeholder="••••" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text tracking-widest" /></div>' +
                '</div>'
              : '') +
            '<div id="pe-mig-err" class="text-xs text-ide-red hidden"></div>' +
            '<div class="flex gap-2 pt-1">' +
              '<button type="button" id="pe-mig-cancel" class="px-3 py-2 rounded-xl bg-ide-bg border border-ide-border text-xs font-semibold text-ide-muted hover:text-ide-text">Abbrechen</button>' +
              '<button type="submit" class="flex-1 py-2 px-4 rounded-xl btn-cta text-xs font-bold">Speichern &amp; weiter</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</div>';

    document.getElementById('pe-mig-cancel').addEventListener('click', function () {
      root.innerHTML = '';
    });

    document.getElementById('pe-migrate-form').addEventListener('submit', async function (e) {
      e.preventDefault();
      var errEl = document.getElementById('pe-mig-err');
      errEl.classList.add('hidden');
      if (needsName) {
        var newName = document.getElementById('pe-mig-name').value.trim();
        if (newName.length < 2) {
          errEl.textContent = 'Bitte einen gültigen Namen eingeben.';
          errEl.classList.remove('hidden');
          return;
        }
        profile.name = newName.slice(0, 40);
        if (!profile.userKey || profile.userKey === 'mein_profil' || profile.userKey === 'default') {
          profile.userKey = deriveUserKey(profile.name);
        }
      }
      if (needsMatrikel) {
        var mat = document.getElementById('pe-mig-matrikel').value.trim();
        if (!isValidMatrikel(mat)) {
          errEl.textContent = 'Bitte eine gültige Matrikelnummer (4–12 Ziffern) eingeben.';
          errEl.classList.remove('hidden');
          return;
        }
        profile.matrikelnummer = mat;
      }
      if (needsPin) {
        var p1 = document.getElementById('pe-mig-pin').value.trim();
        var p2 = document.getElementById('pe-mig-pin2').value.trim();
        if (!isValidPin(p1) || p1 !== p2) {
          errEl.textContent = 'PINs müssen identisch und genau 4-stellig sein.';
          errEl.classList.remove('hidden');
          return;
        }
        var salt = generateSalt();
        profile.pinSalt = salt;
        profile.pinHash = await sha256HashPin(p1, salt);
        profile.pinAlgo = 'sha256';
      }
      profile.updatedAt = new Date().toISOString();
      var saved = upsertLocalProfile(profile);
      root.innerHTML = '';
      finishProfileSelection(saved.id, Boolean(opts && opts.fromGate), true);
    });
  }

  async function resolveAndLoginProfile(candidateOrKey, opts) {
    var fromGate = Boolean(opts && opts.fromGate);
    var target = null;
    if (typeof candidateOrKey === 'string') {
      target = findLocalByIdentifier(candidateOrKey);
    } else if (candidateOrKey && typeof candidateOrKey === 'object') {
      target = findLocalByIdentifier(candidateOrKey.userKey || candidateOrKey.id) || candidateOrKey;
    }

    var userKey = target ? (target.userKey || deriveUserKey(target.name)) : deriveUserKey(String(candidateOrKey || ''));
    // Always fetch latest remote profile if CloudSync is configured and candidate is from directory or remote
    if (typeof global.CloudSync !== 'undefined' && global.CloudSync.isConfigured()) {
      try {
        var res = await global.CloudSync.fetchProfileByKey(userKey);
        if (res && res.ok && res.profile) {
          var remNorm = normalizeProfile(res.profile);
          if (target && target.data) {
            var remTime = Date.parse(remNorm.updatedAt || 0) || 0;
            var locTime = Date.parse(target.updatedAt || 0) || 0;
            if (locTime > remTime) {
              remNorm.data = mergeDataObjects(target.data, remNorm.data);
            } else {
              remNorm.data = mergeDataObjects(remNorm.data, target.data);
            }
          }
          target = remNorm;
        }
      } catch (_) {}
    }

    if (!target) return;

    // Legacy PIN-less local profile -> prompt to set Name/Matrikel/PIN
    if (!target.pinHash) {
      promptLegacyCompletion(normalizeProfile(target), { fromGate: fromGate });
      return;
    }

    openPinModal({
      title: (target.avatar ? target.avatar + ' ' : '') + target.name,
      subtitle: target.matrikelnummer ? ('Matr.-Nr. ' + target.matrikelnummer + ' · 4-stellige PIN') : '4-stellige PIN eingeben',
      allowCancel: true,
      onSubmit: async function (pin) {
        var check = await verifyAndUpgradePin(target, pin);
        if (!check.ok) return false;
        var norm = normalizeProfile(target);
        if (!isValidMatrikel(norm.matrikelnummer) || norm.name === 'Mein Profil') {
          setTimeout(function () {
            promptLegacyCompletion(norm, { fromGate: fromGate });
          }, 50);
          return true;
        }
        var saved = upsertLocalProfile(norm);
        finishProfileSelection(saved.id, fromGate, Boolean(check.migrated));
        return true;
      }
    });
  }

  function requestSwitchProfile(profileId, opts) {
    var target = findProfile(profileId);
    if (target) {
      resolveAndLoginProfile(target, opts);
      return;
    }
    var dirHit = directoryCache.find(function (d) { return d.id === profileId || d.userKey === profileId; });
    if (dirHit) {
      resolveAndLoginProfile(dirHit, opts);
    }
  }

  function lockCurrentProfile() {
    var p = getActiveProfile();
    if (!p) {
      openProfileGate();
      return;
    }
    if (!p.pinHash) {
      openProfileModal('settings');
      return;
    }
    state.lockedProfileId = p.id;
    saveState(true);
    closeProfileModal();
    promptLockedProfile(p);
  }

  function promptLockedProfile(p) {
    openPinModal({
      title: p.name + ' (Gesperrt)',
      subtitle: '4-stellige PIN eingeben, um fortzufahren',
      allowCancel: false,
      onSubmit: async function (pin) {
        var check = await verifyAndUpgradePin(p, pin);
        if (!check.ok) return false;
        activateProfile(p.id, !check.migrated);
        if (check.migrated && typeof global.CloudSync !== 'undefined') {
          global.CloudSync.pushProfileNow(p);
        }
        return true;
      }
    });
  }

  function logout() {
    if (typeof global.SocialHub !== 'undefined' && typeof global.SocialHub.stopPresence === 'function') {
      try { global.SocialHub.stopPresence(); } catch (_) {}
    }
    state.activeProfileId = null;
    state.lockedProfileId = null;
    clearProfilePicked();
    saveState(true);
    closeProfileModal();
    renderHeaderBadge(headerBadgeElId);
    openProfileGate();
  }

  // --- REGISTRATION HELPER ---
  async function registerProfile(fields) {
    var name = String(fields.name || '').trim().slice(0, 40);
    var matrikel = String(fields.matrikelnummer || '').trim();
    var pin1 = String(fields.pin1 || '').trim();
    var pin2 = String(fields.pin2 || '').trim();
    var avatar = fields.avatar || getAvatarChoices()[0].id;
    var color = fields.color || COLORS[0].value;

    if (name.length < 2) return { ok: false, error: 'Bitte gib einen gültigen Namen ein (min. 2 Zeichen).' };
    if (!isValidMatrikel(matrikel)) return { ok: false, error: 'Bitte eine gültige Matrikelnummer eingeben (4–12 Ziffern).' };
    if (!isValidPin(pin1)) return { ok: false, error: 'Die PIN muss genau 4 Ziffern enthalten.' };
    if (pin1 !== pin2) return { ok: false, error: 'Die beiden PINs stimmen nicht überein.' };

    // Refresh directory to avoid duplicates
    if (typeof global.CloudSync !== 'undefined' && global.CloudSync.isConfigured()) {
      try { directoryCache = await global.CloudSync.fetchDirectory(); } catch (_) {}
    }

    var dupLocal = state.profiles.find(function (p) { return p.matrikelnummer === matrikel; });
    var dupRemote = directoryCache.find(function (d) { return d.matrikelnummer === matrikel; });
    if (dupLocal || dupRemote) {
      return { ok: false, error: 'Diese Matrikelnummer ist bereits registriert. Bitte melde dich unter „Anmelden“ an.' };
    }

    var baseKey = deriveUserKey(name);
    var chosenKey = baseKey;
    var keyTaken = state.profiles.some(function (p) { return p.userKey === chosenKey; }) ||
      directoryCache.some(function (d) { return d.userKey === chosenKey; });
    if (keyTaken) {
      chosenKey = baseKey + '_' + matrikel;
    }

    var salt = generateSalt();
    var hash = await sha256HashPin(pin1, salt);
    var newProf = normalizeProfile({
      id: generateId(),
      userKey: chosenKey,
      name: name,
      matrikelnummer: matrikel,
      avatar: avatar,
      color: color,
      pinAlgo: 'sha256',
      pinSalt: salt,
      pinHash: hash,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    var saved = upsertLocalProfile(newProf);
    return { ok: true, profile: saved };
  }

  // --- PROFILE MANAGEMENT MODAL (SETTINGS, SWITCH, REGISTER — NO MANUAL SYNC BUTTONS) ---
  function openProfileModal(tab) {
    if (!getActiveProfile()) {
      openProfileGate();
      return;
    }
    profileModalTab = (tab && tab !== 'cloud') ? tab : 'list';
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
    if (!active) {
      openProfileGate();
      return;
    }

    var mergedList = mergeDirectoryWithLocal();
    var tabsHtml =
      '<div class="flex flex-nowrap overflow-x-auto gap-1.5 border-b border-ide-border pb-3 mb-4">' +
        '<button type="button" data-pe-tab="list" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition shrink-0 ' + (profileModalTab === 'list' ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-bg text-ide-muted hover:text-ide-text') + '">👥 Profile (' + mergedList.length + ')</button>' +
        '<button type="button" data-pe-tab="create" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition shrink-0 ' + (profileModalTab === 'create' ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-bg text-ide-muted hover:text-ide-text') + '">➕ Neu</button>' +
        '<button type="button" data-pe-tab="settings" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition shrink-0 ' + (profileModalTab === 'settings' ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-bg text-ide-muted hover:text-ide-text') + '">⚙️ Profil &amp; Backup</button>' +
      '</div>';

    var bodyHtml = '';

    if (profileModalTab === 'list') {
      bodyHtml =
        '<div class="space-y-3">' +
          '<div class="space-y-2 max-h-72 overflow-y-auto pr-1">' +
            mergedList.map(function (item) {
              var isAct = item.userKey === active.userKey || item.id === active.id;
              return '<div data-pe-switch="' + escHtml(item.userKey || item.id) + '" class="flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer transition ' +
                (isAct ? 'border-ide-blue bg-ide-blue/10' : 'border-ide-border bg-ide-bg/50 hover:bg-ide-bg') + '">' +
                '<div class="flex items-center gap-3 min-w-0">' +
                  renderAvatar(item.avatar, 'w-10 h-10') +
                  '<div class="min-w-0">' +
                    '<div class="font-semibold text-sm text-ide-text flex items-center gap-1.5 truncate">' +
                      '<span class="truncate">' + escHtml(item.name) + '</span>' +
                      '<span title="PIN-geschützt" class="shrink-0">🔒</span>' +
                      (isAct ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-ide-blue/20 text-ide-blue font-bold shrink-0">AKTIV</span>' : '') +
                    '</div>' +
                    '<div class="text-xs text-ide-muted truncate">' +
                      'Level ' + escHtml(item.level || 1) +
                      (item.streak ? ' · 🔥 ' + item.streak + 'd' : '') +
                    '</div>' +
                  '</div>' +
                '</div>' +
                (isAct ? '<span class="text-xs text-ide-green font-semibold shrink-0">✓</span>' : '<span class="text-xs text-ide-muted shrink-0">Wechseln →</span>') +
              '</div>';
            }).join('') +
          '</div>' +
          '<button type="button" id="pe-logout-btn" class="w-full py-2 rounded-xl bg-ide-bg hover:bg-ide-elevated border border-ide-border text-xs font-semibold text-ide-muted hover:text-ide-text transition">🚪 Abmelden &amp; zum Login-Screen</button>' +
        '</div>';
    } else if (profileModalTab === 'create') {
      bodyHtml =
        '<form id="pe-create-form" class="space-y-3">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
            '<div>' +
              '<label class="block text-xs text-ide-muted mb-1">Name *</label>' +
              '<input id="pe-new-name" type="text" required minlength="2" maxlength="40" placeholder="Name" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text focus:outline-none focus:border-ide-blue" />' +
            '</div>' +
            '<div>' +
              '<label class="block text-xs text-ide-muted mb-1">Matrikelnummer *</label>' +
              '<input id="pe-new-matrikel" type="text" inputmode="numeric" required pattern="\\d{4,12}" placeholder="Matrikelnummer" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text font-mono focus:outline-none focus:border-ide-blue" />' +
            '</div>' +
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
              '<input id="pe-new-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" pattern="\\d{4}" required placeholder="••••" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text tracking-widest focus:outline-none focus:border-ide-blue" />' +
            '</div>' +
            '<div>' +
              '<label class="block text-xs text-ide-muted mb-1">PIN bestätigen *</label>' +
              '<input id="pe-new-pin2" type="password" inputmode="numeric" autocomplete="off" maxlength="4" pattern="\\d{4}" required placeholder="••••" class="w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text tracking-widest focus:outline-none focus:border-ide-blue" />' +
            '</div>' +
          '</div>' +
          '<div id="pe-create-err" class="text-xs text-ide-red hidden"></div>' +
          '<button type="submit" class="w-full py-2.5 rounded-xl btn-cta font-semibold text-sm transition">Registrieren &amp; aktivieren</button>' +
        '</form>';
    } else if (profileModalTab === 'settings') {
      bodyHtml =
        '<div class="space-y-4 max-h-80 overflow-y-auto pr-1">' +
          '<div>' +
            '<label class="block text-xs text-ide-muted mb-1.5">Profilbild wechseln</label>' +
            '<div class="grid grid-cols-8 gap-1.5">' +
              getAvatarChoices().map(function (av) {
                var sel = active.avatar === av.id;
                return '<button type="button" data-pe-edit-av="' + escHtml(av.id) + '" title="' + escHtml(av.name) + '" class="p-1 rounded-lg border flex items-center justify-center transition ' + (sel ? 'border-ide-blue bg-ide-blue/20' : 'border-ide-border bg-ide-bg hover:border-ide-muted') + '">' + renderAvatar(av.id, 'w-8 h-8') + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="p-3 rounded-xl bg-ide-bg/50 border border-ide-border space-y-2">' +
            '<div class="flex items-center justify-between text-xs">' +
              '<span class="font-semibold text-ide-text">Profil &amp; Status</span>' +
              '<span class="font-mono text-ide-muted">Matr. ' + escHtml(active.matrikelnummer || '—') + '</span>' +
            '</div>' +
            '<div class="flex gap-2">' +
              '<input id="pe-edit-name" type="text" maxlength="40" value="' + escHtml(active.name) + '" class="flex-1 px-3 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
              '<button type="button" id="pe-save-name" class="px-3 py-1.5 rounded-lg bg-ide-blue text-[#0d0f17] text-xs font-bold shrink-0">Speichern</button>' +
            '</div>' +
            '<div class="flex gap-2">' +
              '<input id="pe-edit-status" type="text" maxlength="100" value="' + escHtml(active.statusText || '') + '" placeholder="Status" class="flex-1 px-3 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-text" />' +
              '<button type="button" id="pe-save-status" class="px-3 py-1.5 rounded-lg bg-ide-elevated border border-ide-border text-ide-text text-xs font-semibold shrink-0">Status</button>' +
            '</div>' +
          '</div>' +
          '<div class="p-3 rounded-xl bg-ide-bg/50 border border-ide-border space-y-2">' +
            '<div class="text-xs font-semibold text-ide-text">' + (active.pinHash ? '4-stellige PIN ändern' : '4-stellige PIN festlegen') + '</div>' +
            (active.pinHash ? '<input id="pe-old-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="Alte PIN" class="w-full px-3 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' : '') +
            '<div class="flex gap-2">' +
              '<input id="pe-set-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="Neue PIN" class="flex-1 px-3 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
              '<button type="button" id="pe-save-pin" class="px-3 py-1.5 rounded-lg bg-ide-purple text-white text-xs font-semibold shrink-0">PIN setzen</button>' +
            '</div>' +
            '<div id="pe-pin-msg" class="text-xs hidden"></div>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button type="button" id="pe-lock-now" class="flex-1 py-2 px-3 rounded-xl bg-ide-bg hover:bg-ide-border border border-ide-border text-xs font-semibold text-ide-text">🔒 Jetzt sperren</button>' +
            '<button type="button" id="pe-logout-settings" class="flex-1 py-2 px-3 rounded-xl bg-ide-bg hover:bg-ide-border border border-ide-border text-xs font-semibold text-ide-text">🚪 Abmelden</button>' +
          '</div>' +
          '<details class="p-3 rounded-xl bg-ide-bg/50 border border-ide-border text-xs">' +
            '<summary class="cursor-pointer font-semibold text-ide-muted hover:text-ide-text">💾 Lokales JSON-Backup (Export / Import)</summary>' +
            '<div class="mt-2.5 flex flex-wrap gap-2">' +
              '<button type="button" id="pe-export-btn" class="flex-1 py-2 px-3 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-ide-text">📤 JSON Export</button>' +
              '<label class="flex-1 py-2 px-3 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-ide-text text-center cursor-pointer">📥 JSON Import<input id="pe-import-file" type="file" accept="application/json" class="hidden" /></label>' +
            '</div>' +
          '</details>' +
          (state.profiles.length > 1
            ? '<button type="button" id="pe-delete-prof" class="w-full py-2 rounded-xl bg-ide-red/10 hover:bg-ide-red/20 border border-ide-red/40 text-ide-red text-xs font-semibold">🗑️ Lokales Profil entfernen</button>'
            : '') +
          '<button type="button" id="pe-delete-prof-complete" class="w-full py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/60 text-red-400 text-xs font-bold">🗑️ Profil endgültig löschen (Lokal &amp; Cloud)</button>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">' +
        '<div class="w-full max-w-md bg-ide-surface border border-ide-border rounded-2xl p-5 shadow-2xl">' +
          '<div class="flex items-center justify-between gap-2 mb-3">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              '<h2 class="text-base font-bold text-ide-text truncate">👤 Profil-Manager</h2>' +
              '<div id="pe-sync-pill" class="shrink-0"></div>' +
            '</div>' +
            '<button type="button" id="pe-modal-close" class="text-ide-muted hover:text-ide-text text-lg leading-none shrink-0">✕</button>' +
          '</div>' +
          tabsHtml +
          bodyHtml +
        '</div>' +
      '</div>';

    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.renderStatusPill === 'function') {
      global.CloudSync.renderStatusPill('pe-sync-pill');
    }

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
          var key = el.getAttribute('data-pe-switch');
          if (key === active.userKey || key === active.id) {
            closeProfileModal();
          } else {
            requestSwitchProfile(key, { fromGate: false });
          }
        });
      });
      var outBtn = document.getElementById('pe-logout-btn');
      if (outBtn) outBtn.addEventListener('click', logout);
    } else if (profileModalTab === 'create') {
      root.querySelectorAll('[data-pe-av]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.getElementById('pe-new-avatar').value = btn.getAttribute('data-pe-av');
          root.querySelectorAll('[data-pe-av]').forEach(function (b) {
            b.className = 'p-1 rounded-lg border flex items-center justify-center transition border-ide-border bg-ide-bg hover:border-ide-muted';
          });
          btn.className = 'p-1 rounded-lg border flex items-center justify-center transition border-ide-blue bg-ide-blue/20';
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
      document.getElementById('pe-create-form').addEventListener('submit', async function (e) {
        e.preventDefault();
        var errEl = document.getElementById('pe-create-err');
        errEl.classList.add('hidden');
        var res = await registerProfile({
          name: document.getElementById('pe-new-name').value,
          matrikelnummer: document.getElementById('pe-new-matrikel').value,
          avatar: document.getElementById('pe-new-avatar').value,
          color: document.getElementById('pe-new-color').value,
          pin1: document.getElementById('pe-new-pin').value,
          pin2: document.getElementById('pe-new-pin2').value
        });
        if (!res.ok) {
          errEl.textContent = res.error;
          errEl.classList.remove('hidden');
          return;
        }
        finishProfileSelection(res.profile.id, true, true);
      });
    } else if (profileModalTab === 'settings') {
      root.querySelectorAll('[data-pe-edit-av]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          active.avatar = btn.getAttribute('data-pe-edit-av');
          active.updatedAt = new Date().toISOString();
          saveState();
          renderHeaderBadge(headerBadgeElId);
          renderProfileModal();
        });
      });
      document.getElementById('pe-save-name').addEventListener('click', function () {
        var val = document.getElementById('pe-edit-name').value.trim();
        if (val.length >= 2) {
          active.name = val.slice(0, 40);
          active.updatedAt = new Date().toISOString();
          saveState();
          renderHeaderBadge(headerBadgeElId);
          renderProfileModal();
        }
      });
      document.getElementById('pe-save-status').addEventListener('click', function () {
        updateStatusText(document.getElementById('pe-edit-status').value.trim());
        renderProfileModal();
      });
      document.getElementById('pe-save-pin').addEventListener('click', async function () {
        var oldEl = document.getElementById('pe-old-pin');
        var newPin = document.getElementById('pe-set-pin').value.trim();
        var msgEl = document.getElementById('pe-pin-msg');
        msgEl.classList.remove('hidden', 'text-ide-red', 'text-ide-green');
        if (active.pinHash) {
          var oldPin = oldEl ? oldEl.value.trim() : '';
          var check = await verifyAndUpgradePin(active, oldPin);
          if (!check.ok) {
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
        active.pinHash = await sha256HashPin(newPin, salt);
        active.pinAlgo = 'sha256';
        active.updatedAt = new Date().toISOString();
        saveState();
        msgEl.textContent = 'PIN (SHA-256) erfolgreich gespeichert!';
        msgEl.classList.add('text-ide-green');
      });
      document.getElementById('pe-lock-now').addEventListener('click', lockCurrentProfile);
      document.getElementById('pe-logout-settings').addEventListener('click', logout);
      var delCompleteBtn = document.getElementById('pe-delete-prof-complete');
      if (delCompleteBtn) {
        delCompleteBtn.addEventListener('click', async function () {
          var pin = window.prompt('Zur Bestätigung bitte deine 4-stellige PIN eingeben:');
          if (pin === null) return;
          if (active.pinHash) {
            var check = await verifyAndUpgradePin(active, String(pin).trim());
            if (!check.ok) {
              window.alert('Falsche PIN. Löschvorgang abgebrochen.');
              return;
            }
          }
          if (!window.confirm('Profil "' + active.name + '" wirklich ENDGÜLTIG lokal und aus der Cloud löschen? Dies kann nicht rückgängig gemacht werden.')) {
            return;
          }
          var uKey = active.userKey || active.id;
          if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.deleteProfileCompletely === 'function') {
            await global.CloudSync.deleteProfileCompletely(uKey);
          }
          state.profiles = state.profiles.filter(function (p) { return p.id !== active.id; });
          state.activeProfileId = null;
          saveState(true);
          if (typeof global.SocialHub !== 'undefined' && typeof global.SocialHub.stopPresence === 'function') {
            try { global.SocialHub.stopPresence(); } catch (_) {}
          }
          closeProfileModal();
          openProfileGate();
          if (typeof global.showToast === 'function') {
            global.showToast('Profil endgültig gelöscht.', 'success');
          }
        });
      }
      document.getElementById('pe-export-btn').addEventListener('click', function () {
        var exportObj = Object.assign({}, active);
        delete exportObj.pinHash;
        delete exportObj.pinSalt;
        delete exportObj.pinAlgo;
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
          imported.pinAlgo = null;
          promptLegacyCompletion(imported, { fromGate: false });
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
              title: 'Profil lokal entfernen',
              subtitle: 'PIN eingeben, um "' + active.name + '" lokal zu entfernen',
              allowCancel: true,
              onSubmit: async function (pin) {
                var check = await verifyAndUpgradePin(active, pin);
                if (!check.ok) return false;
                doDelete();
                return true;
              }
            });
          } else {
            doDelete();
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
    if (!p) {
      el.innerHTML =
        '<button type="button" id="pe-header-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-ide-text transition shadow-sm">' +
          '<span>🔑 Anmelden</span>' +
        '</button>';
      var loginBtn = document.getElementById('pe-header-btn');
      if (loginBtn) loginBtn.addEventListener('click', openProfileGate);
      return;
    }
    var levelLabel = computeBadgeLevel(p);
    el.innerHTML =
      '<div class="inline-flex items-center gap-1.5">' +
        '<span id="cloud-sync-pill" class="hidden md:inline-flex"></span>' +
        '<button type="button" id="pe-header-btn" class="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-ide-elevated hover:bg-ide-hover border border-ide-border hover:border-ide-blue/50 text-xs font-medium text-ide-text transition shadow-sm">' +
          renderProfileGraphic(p, 'w-6 h-6', 'text-xs') +
          '<span class="hidden sm:inline max-w-[110px] truncate font-semibold text-ide-text">' + escHtml(p.name) + '</span>' +
          '<span class="px-1.5 py-0.5 rounded-full bg-ide-blue/15 border border-ide-blue/30 text-[10px] font-semibold text-ide-blue leading-none">' + escHtml(levelLabel) + '</span>' +
        '</button>' +
      '</div>';
    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.renderStatusPill === 'function') {
      global.CloudSync.renderStatusPill('cloud-sync-pill');
    }
    var btn = document.getElementById('pe-header-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        openProfileModal('list');
      });
    }
  }

  // --- DIRECTORY MERGE & MANDATORY AUTH GATE (#auth-gate) ---
  function mergeDirectoryWithLocal() {
    var byKey = new Map();
    directoryCache.forEach(function (d) {
      if (!d || !d.name) return;
      var uKey = deriveUserKey(d.name, d.userKey);
      byKey.set(uKey, {
        id: d.id || ('dir_' + uKey),
        userKey: uKey,
        name: d.name,
        matrikelnummer: d.matrikelnummer || '',
        avatar: d.avatar || '',
        color: d.color || '#3b82f6',
        level: Number(d.level) || 1,
        streak: Number(d.streak) || 0,
        source: 'cloud'
      });
    });
    state.profiles.forEach(function (p) {
      var uKey = p.userKey || deriveUserKey(p.name);
      var xp = computeProfileXp(p);
      var lvl = Math.floor(xp / 200) + 1;
      var st = computeStreak(p);
      var existing = byKey.get(uKey);
      byKey.set(uKey, {
        id: p.id,
        userKey: uKey,
        name: p.name,
        matrikelnummer: p.matrikelnummer || (existing && existing.matrikelnummer) || '',
        avatar: p.avatar || (existing && existing.avatar) || '',
        color: p.color || (existing && existing.color) || '#3b82f6',
        level: Math.max(lvl, (existing && existing.level) || 1),
        streak: Math.max(st, (existing && existing.streak) || 0),
        source: existing ? 'both' : 'local'
      });
    });
    return Array.from(byKey.values());
  }

  function renderProfileGateDom(cloudLoading) {
    ensureModalContainers();
    var root = document.getElementById('pe-profile-modal-root');
    if (!root) return;

    var entries = mergeDirectoryWithLocal();
    if (!cloudLoading && entries.length === 0 && authGateTab !== 'register') {
      // Encourage registration if literally zero profiles exist anywhere
      authGateTab = 'register';
    }

    var directoryHtml = '';
    if (entries.length > 0) {
      directoryHtml =
        '<div class="space-y-2">' +
          '<div class="flex items-center justify-between text-[11px] text-ide-muted">' +
            '<span>Profil aus Verzeichnis wählen</span>' +
            (cloudLoading ? '<span class="text-ide-cyan">Lade Directory…</span>' : '<span>' + entries.length + ' gefunden</span>') +
          '</div>' +
          '<div class="grid grid-cols-2 gap-2 max-h-44 overflow-y-auto pr-1">' +
            entries.map(function (entry) {
              return (
                '<button type="button" data-ag-pick="' + escHtml(entry.userKey) + '" ' +
                  'class="flex items-center gap-2.5 p-2.5 rounded-xl bg-ide-bg/80 hover:bg-ide-elevated border border-ide-border hover:border-ide-blue/60 transition text-left min-w-0">' +
                  renderProfileGraphic(entry, 'w-9 h-9', 'text-sm') +
                  '<div class="min-w-0 flex-1">' +
                    '<div class="text-xs font-semibold text-ide-text truncate">' + escHtml(entry.name) + '</div>' +
                    '<div class="text-[10px] text-ide-muted truncate">' +
                      'Lv.' + escHtml(entry.level) +
                    '</div>' +
                  '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    } else if (cloudLoading) {
      directoryHtml = '<div class="text-xs text-ide-cyan text-center py-2">Verbinde mit Study Hub Directory…</div>';
    }

    var loginTabHtml =
      '<div class="space-y-4">' +
        directoryHtml +
        '<form id="ag-login-form" class="space-y-2.5 pt-2 border-t border-ide-border">' +
          '<div class="text-[11px] font-semibold text-ide-muted uppercase tracking-wider">Direkt-Login (Name oder Matrikelnummer)</div>' +
          '<input id="ag-login-ident" type="text" required placeholder="Name oder Matrikelnummer" class="w-full px-3 py-2 text-sm" />' +
          '<div class="flex gap-2 modal-input-row">' +
            '<input id="ag-login-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" required placeholder="PIN" class="flex-1 px-3 py-2 text-sm font-mono tracking-widest" />' +
            '<button type="submit" class="px-4 py-2 text-xs font-extrabold shrink-0">Einloggen</button>' +
          '</div>' +
          '<div id="ag-login-err" class="text-xs text-ide-red hidden"></div>' +
        '</form>' +
      '</div>';

    var registerTabHtml =
      '<form id="ag-reg-form" class="space-y-3">' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
          '<div>' +
            '<label class="block text-[11px] text-ide-muted mb-1">Name *</label>' +
            '<input id="ag-reg-name" type="text" required minlength="2" maxlength="40" placeholder="Name" class="w-full px-3 py-2 text-sm" />' +
          '</div>' +
          '<div>' +
            '<label class="block text-[11px] text-ide-muted mb-1">Matrikelnummer *</label>' +
            '<input id="ag-reg-matrikel" type="text" inputmode="numeric" required pattern="\\d{4,12}" placeholder="Matrikelnummer" class="w-full px-3 py-2 text-sm font-mono" />' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<label class="block text-[11px] text-ide-muted mb-1">Avatar</label>' +
          '<div class="grid grid-cols-8 gap-1.5">' +
            getAvatarChoices().map(function (av, idx) {
              return '<button type="button" data-ag-av="' + escHtml(av.id) + '" title="' + escHtml(av.name) + '" class="p-1 rounded-lg border flex items-center justify-center transition ' + (idx === 0 ? 'border-ide-blue bg-ide-blue/20' : 'border-ide-border bg-ide-bg') + '">' + renderAvatar(av.id, 'w-7 h-7') + '</button>';
            }).join('') +
          '</div>' +
          '<input type="hidden" id="ag-reg-avatar" value="' + escHtml(getAvatarChoices()[0].id) + '" />' +
        '</div>' +
        '<div>' +
          '<label class="block text-[11px] text-ide-muted mb-1">Akzentfarbe</label>' +
          '<div class="flex flex-wrap gap-2">' +
            COLORS.map(function (c, idx) {
              return '<button type="button" data-ag-col="' + c.value + '" class="w-6 h-6 rounded-full border-2 transition ' + (idx === 0 ? 'border-white scale-110' : 'border-transparent') + '" style="background:' + c.value + '" title="' + c.name + '"></button>';
            }).join('') +
          '</div>' +
          '<input type="hidden" id="ag-reg-color" value="' + COLORS[0].value + '" />' +
        '</div>' +
        '<div class="grid grid-cols-2 gap-2.5">' +
          '<div>' +
            '<label class="block text-[11px] text-ide-muted mb-1">4-stellige PIN *</label>' +
            '<input id="ag-reg-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" pattern="\\d{4}" required placeholder="••••" class="w-full px-3 py-2 text-sm tracking-widest font-mono" />' +
          '</div>' +
          '<div>' +
            '<label class="block text-[11px] text-ide-muted mb-1">PIN bestätigen *</label>' +
            '<input id="ag-reg-pin2" type="password" inputmode="numeric" autocomplete="off" maxlength="4" pattern="\\d{4}" required placeholder="••••" class="w-full px-3 py-2 text-sm tracking-widest font-mono" />' +
          '</div>' +
        '</div>' +
        '<div id="ag-reg-err" class="text-xs text-ide-red hidden"></div>' +
        '<button type="submit" class="w-full py-2.5 text-sm font-bold">Account erstellen &amp; starten</button>' +
      '</form>';

    root.innerHTML =
      '<div id="auth-gate" data-pe-gate-root="1">' +
        '<div class="auth-gate-card p-6 space-y-4">' +
          '<div class="text-center space-y-1">' +
            '<div class="text-[11px] font-bold uppercase tracking-widest text-ide-cyan">HSRW Study Hub</div>' +
            '<h1 class="font-display text-2xl font-bold text-ide-text tracking-tight">Willkommen zurück</h1>' +
            '<p class="text-xs text-ide-muted">Melde dich mit deinem Profil an oder registriere dich mit Matrikelnummer &amp; PIN.</p>' +
          '</div>' +
          '<div class="flex gap-1.5 p-1 rounded-xl bg-ide-bg border border-ide-border">' +
            '<button type="button" data-ag-tab="login" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition ' + (authGateTab === 'login' ? 'bg-ide-blue text-[#0d0f17]' : 'text-ide-muted hover:text-ide-text') + '">🔑 Anmelden</button>' +
            '<button type="button" data-ag-tab="register" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition ' + (authGateTab === 'register' ? 'bg-ide-blue text-[#0d0f17]' : 'text-ide-muted hover:text-ide-text') + '">✨ Registrieren</button>' +
          '</div>' +
          (authGateTab === 'login' ? loginTabHtml : registerTabHtml) +
        '</div>' +
      '</div>';

    root.querySelectorAll('[data-ag-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        authGateTab = btn.getAttribute('data-ag-tab');
        renderProfileGateDom(false);
      });
    });

    if (authGateTab === 'login') {
      root.querySelectorAll('[data-ag-pick]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          resolveAndLoginProfile(btn.getAttribute('data-ag-pick'), { fromGate: true });
        });
      });

      var loginForm = document.getElementById('ag-login-form');
      if (loginForm) {
        loginForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          var ident = document.getElementById('ag-login-ident').value.trim();
          var pin = document.getElementById('ag-login-pin').value.trim();
          var errEl = document.getElementById('ag-login-err');
          errEl.classList.add('hidden');
          if (!ident || !isValidPin(pin)) {
            errEl.textContent = 'Bitte Name/Matrikelnummer und eine 4-stellige PIN eingeben.';
            errEl.classList.remove('hidden');
            return;
          }

          var target = findLocalByIdentifier(ident);
          if (typeof global.CloudSync !== 'undefined' && global.CloudSync.isConfigured()) {
            var remoteRes = await global.CloudSync.fetchProfile(ident);
            if (remoteRes && remoteRes.ok && remoteRes.profile) {
              var remNorm = normalizeProfile(remoteRes.profile);
              if (target && target.data) {
                remNorm.data = mergeDataObjects(remNorm.data, target.data);
              }
              target = remNorm;
            }
          }

          if (!target) {
            errEl.textContent = 'Kein passendes Profil gefunden. Bitte registriere dich zuerst.';
            errEl.classList.remove('hidden');
            return;
          }

          if (!target.pinHash) {
            promptLegacyCompletion(normalizeProfile(target), { fromGate: true });
            return;
          }

          var check = await verifyAndUpgradePin(target, pin);
          if (!check.ok) {
            errEl.textContent = 'PIN stimmt nicht.';
            errEl.classList.remove('hidden');
            return;
          }

          var norm = normalizeProfile(target);
          if (!isValidMatrikel(norm.matrikelnummer) || norm.name === 'Mein Profil') {
            promptLegacyCompletion(norm, { fromGate: true });
            return;
          }
          var saved = upsertLocalProfile(norm);
          finishProfileSelection(saved.id, true, Boolean(check.migrated));
        });
      }
    } else {
      root.querySelectorAll('[data-ag-av]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.getElementById('ag-reg-avatar').value = btn.getAttribute('data-ag-av');
          root.querySelectorAll('[data-ag-av]').forEach(function (b) {
            b.className = 'p-1 rounded-lg border flex items-center justify-center transition border-ide-border bg-ide-bg';
          });
          btn.className = 'p-1 rounded-lg border flex items-center justify-center transition border-ide-blue bg-ide-blue/20';
        });
      });
      root.querySelectorAll('[data-ag-col]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.getElementById('ag-reg-color').value = btn.getAttribute('data-ag-col');
          root.querySelectorAll('[data-ag-col]').forEach(function (b) {
            b.className = 'w-6 h-6 rounded-full border-2 transition border-transparent';
          });
          btn.className = 'w-6 h-6 rounded-full border-2 transition border-white scale-110';
        });
      });
      var regForm = document.getElementById('ag-reg-form');
      if (regForm) {
        regForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          var errEl = document.getElementById('ag-reg-err');
          errEl.classList.add('hidden');
          var res = await registerProfile({
            name: document.getElementById('ag-reg-name').value,
            matrikelnummer: document.getElementById('ag-reg-matrikel').value,
            avatar: document.getElementById('ag-reg-avatar').value,
            color: document.getElementById('ag-reg-color').value,
            pin1: document.getElementById('ag-reg-pin').value,
            pin2: document.getElementById('ag-reg-pin2').value
          });
          if (!res.ok) {
            errEl.textContent = res.error;
            errEl.classList.remove('hidden');
            return;
          }
          finishProfileSelection(res.profile.id, true, true);
        });
      }
    }
  }

  function openProfileGate() {
    var token = ++gateSessionToken;
    var hasCloud = typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.fetchDirectory === 'function' && global.CloudSync.isConfigured();
    authGateTab = (state.profiles.length > 0 || directoryCache.length > 0 || hasCloud) ? 'login' : 'register';
    renderProfileGateDom(hasCloud && !directoryLoaded);
    if (hasCloud) {
      global.CloudSync.fetchDirectory().then(function (entries) {
        if (token !== gateSessionToken) return;
        directoryCache = Array.isArray(entries) ? entries : [];
        directoryLoaded = true;
        if (!document.getElementById('auth-gate')) return;
        if (state.profiles.length === 0 && directoryCache.length === 0) {
          authGateTab = 'register';
        }
        renderProfileGateDom(false);
      }).catch(function () {
        if (token !== gateSessionToken) return;
        directoryLoaded = true;
        if (document.getElementById('auth-gate')) renderProfileGateDom(false);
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

    // Background refresh directory cache
    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.fetchDirectory === 'function' && global.CloudSync.isConfigured()) {
      global.CloudSync.fetchDirectory().then(function (entries) {
        directoryCache = Array.isArray(entries) ? entries : [];
        directoryLoaded = true;
      }).catch(function () {});
    }

    var active = getActiveProfile();
    if (!isProfilePicked() || !active) {
      openProfileGate();
      renderHeaderBadge(headerBadgeElId);
      return;
    }

    if (state.lockedProfileId && active.id === state.lockedProfileId && active.pinHash) {
      promptLockedProfile(active);
      return;
    }

    // Enforce legacy upgrade if session was picked with an incomplete legacy profile
    if (!active.pinHash || !isValidMatrikel(active.matrikelnummer) || active.name === 'Mein Profil') {
      promptLegacyCompletion(active, { fromGate: false });
      return;
    }

    renderHeaderBadge(headerBadgeElId);
    if (typeof global.SocialHub !== 'undefined' && typeof global.SocialHub.onProfileActivated === 'function') {
      try { global.SocialHub.onProfileActivated(active); } catch (_) {}
    }
    if (typeof onActivatedCallback === 'function') {
      onActivatedCallback(active);
    }
  }

  global.ProfileEngine = {
    init: init,
    getActiveProfile: getActiveProfile,
    getActiveUserKey: getActiveUserKey,
    getAllProfiles: getAllProfiles,
    getDirectoryCache: function () { return directoryCache.slice(); },
    getProfileData: getProfileData,
    saveProfileData: saveProfileData,
    getSetting: getSetting,
    setSetting: setSetting,
    updateStatusText: updateStatusText,
    recordEvent: recordEvent,
    computeProfileXp: computeProfileXp,
    computeBadgeLevel: computeBadgeLevel,
    computeStreak: computeStreak,
    openProfileModal: openProfileModal,
    openProfileGate: openProfileGate,
    openProfileSelectorScreen: openProfileSelectorScreen,
    closeProfileModal: closeProfileModal,
    lockCurrentProfile: lockCurrentProfile,
    logout: logout,
    renderHeaderBadge: renderHeaderBadge
  };
})(window);
