/* =========================================================================
   CORE/CLOUD-SYNC.JS — FIREBASE RTDB REST + SSE + BROADCAST + WEB CRYPTO
   Verifizierte Live-Instanz unter /profiles/<key>.json (200 OK).
   ========================================================================= */

(function (global) {
  'use strict';

  const CLOUD_URL_KEY = 'study_hub_cloud_url_v1';
  const CLOUD_DEFAULT_URL = 'https://study-hub-e29a5-default-rtdb.europe-west1.firebasedatabase.app';
  const BROADCAST_NAME = 'study_hub_rt_v2';
  const DEBOUNCE_MS = 800;
  const POLL_INTERVAL_MS = 8000;

  let pushTimer = null;
  let lastStatus = {
    state: typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'ready',
    msg: typeof navigator !== 'undefined' && navigator.onLine === false ? 'Offline (Lokal)' : 'Bereit',
    updatedAt: null,
  };
  const statusListeners = new Set();

  // Real-time subscriptions: nodeKey -> { callbacks: Set<fn>, es, pollTimer, reconnectTimer, data, sseActive, pollInFlight }
  const subscriptions = new Map();
  const dmKeyCache = new Map();
  const groupWrapKeyCache = new Map();

  let bc = null;
  try {
    if (typeof global.BroadcastChannel === 'function') {
      bc = new global.BroadcastChannel(BROADCAST_NAME);
      bc.onmessage = function (ev) {
        const msg = ev && ev.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'node_update' && msg.nodeKey) {
          refreshSubscriptionNow(msg.nodeKey);
        } else if (msg.type === 'status_update' && msg.status) {
          lastStatus = msg.status;
          notifyStatusListeners();
        }
      };
    }
  } catch (_) {
    bc = null;
  }

  function notifyStatusListeners() {
    statusListeners.forEach((cb) => {
      try { cb(lastStatus); } catch (_) {}
    });
    updateStatusPillElements();
  }

  function setStatus(state, msg, broadcastChange) {
    lastStatus = {
      state,
      msg,
      updatedAt: new Date().toISOString(),
    };
    notifyStatusListeners();
    if (broadcastChange && bc) {
      try { bc.postMessage({ type: 'status_update', status: lastStatus }); } catch (_) {}
    }
  }

  function getStatus() {
    return Object.assign({}, lastStatus);
  }

  function onStatusChange(cb) {
    if (typeof cb !== 'function') return function () {};
    statusListeners.add(cb);
    try { cb(lastStatus); } catch (_) {}
    return function () { statusListeners.delete(cb); };
  }

  function statusPillMarkup(st) {
    const s = st || lastStatus;
    let dotCls = 'bg-ide-cyan';
    let borderCls = 'border-ide-border text-ide-muted';
    if (s.state === 'synced') {
      dotCls = 'bg-ide-green';
      borderCls = 'border-ide-green/30 text-ide-green';
    } else if (s.state === 'syncing') {
      dotCls = 'bg-ide-yellow animate-pulse';
      borderCls = 'border-ide-yellow/35 text-ide-yellow';
    } else if (s.state === 'error') {
      dotCls = 'bg-ide-red';
      borderCls = 'border-ide-red/35 text-ide-red';
    } else if (s.state === 'offline' || s.state === 'idle') {
      dotCls = 'bg-ide-muted';
      borderCls = 'border-ide-border text-ide-muted';
    }
    const safeMsg = String(s.msg || 'Bereit')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return (
      '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ide-bg/80 border text-[11px] font-medium ' + borderCls + '" title="Live Cloud-Sync Status">' +
        '<span class="w-2 h-2 rounded-full shrink-0 ' + dotCls + '"></span>' +
        '<span class="truncate max-w-[140px]">' + safeMsg + '</span>' +
      '</span>'
    );
  }

  function updateStatusPillElements() {
    if (typeof document === 'undefined') return;
    const html = statusPillMarkup(lastStatus);
    const byId = document.getElementById('cloud-sync-pill');
    if (byId) byId.innerHTML = html;
    document.querySelectorAll('[data-cloud-sync-pill]').forEach((el) => {
      if (el !== byId) el.innerHTML = html;
    });
  }

  function renderStatusPill(targetElOrId) {
    if (typeof document === 'undefined') return;
    const el = typeof targetElOrId === 'string'
      ? document.getElementById(targetElOrId)
      : (targetElOrId || document.getElementById('cloud-sync-pill'));
    if (!el) return;
    el.setAttribute('data-cloud-sync-pill', '1');
    el.innerHTML = statusPillMarkup(lastStatus);
  }

  function getEndpoint() {
    try {
      const saved = localStorage.getItem(CLOUD_URL_KEY);
      const url = (saved !== null ? saved : CLOUD_DEFAULT_URL).trim();
      return url.replace(/\/+$/, '');
    } catch (_) {
      return CLOUD_DEFAULT_URL;
    }
  }

  function setEndpoint(url) {
    try {
      const clean = String(url || '').trim().replace(/\/+$/, '');
      if (clean) localStorage.setItem(CLOUD_URL_KEY, clean);
      else localStorage.removeItem(CLOUD_URL_KEY);
      setStatus(clean ? 'ready' : 'idle', clean ? 'Verbunden' : 'Nur lokal', false);
    } catch (_) {}
  }

  function isConfigured() {
    return getEndpoint().length > 0;
  }

  function safeFirebaseKey(raw) {
    return String(raw || '')
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'default';
  }

  function isSharedHubKey(rawKey) {
    return safeFirebaseKey(rawKey).startsWith('hub_');
  }

  function readLocalNodeCache(key) {
    try {
      const raw = localStorage.getItem('study_hub_node_v2_' + key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }

  function writeLocalNodeCache(key, value) {
    try {
      if (value === null || value === undefined) localStorage.removeItem('study_hub_node_v2_' + key);
      else localStorage.setItem('study_hub_node_v2_' + key, JSON.stringify(value));
    } catch (_) {}
  }

  function sanitizeFirebaseKeys(obj) {
    if (!obj || typeof obj !== 'object') return obj;
    if (Array.isArray(obj)) return obj.map(sanitizeFirebaseKeys);
    const out = {};
    Object.keys(obj).forEach((k) => {
      const cleanK = String(k || '').replace(/[$#\[\]\/.]/g, '_') || '_';
      out[cleanK] = sanitizeFirebaseKeys(obj[k]);
    });
    return out;
  }

  function wrapNodePayload(rawKey, value) {
    const key = safeFirebaseKey(rawKey);
    const cleanVal = sanitizeFirebaseKeys(value);
    if (!isSharedHubKey(key)) return cleanVal;
    const nowIso = new Date().toISOString();
    return {
      id: key,
      name: key,
      avatar: '',
      color: '#6366f1',
      pinSalt: null,
      pinHash: null,
      createdAt: nowIso,
      updatedAt: nowIso,
      data: (cleanVal && typeof cleanVal === 'object') ? cleanVal : {},
    };
  }

  function unwrapNodePayload(rawKey, raw) {
    const key = safeFirebaseKey(rawKey);
    if (!isSharedHubKey(key)) return raw;
    if (raw && typeof raw === 'object' && raw.data && typeof raw.data === 'object' && (raw.name === key || raw.id === key)) {
      return raw.data;
    }
    return raw;
  }

  function userKeyFromName(name) {
    const clean = String(name || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'default';
    return clean.startsWith('__hub_') ? 'u_' + clean : clean;
  }

  function directoryKey() { return '__hub_directory__'; }
  function presenceKey() { return '__hub_presence__'; }
  function boardKey() { return '__hub_board__'; }
  function groupsKey() { return '__hub_groups__'; }
  function dmThreadId(keyA, keyB) {
    const a = safeFirebaseKey(String(keyA || '').toLowerCase());
    const b = safeFirebaseKey(String(keyB || '').toLowerCase());
    return [a, b].sort().join('__');
  }
  function dmKey(keyA, keyB) {
    return '__hub_dm_' + dmThreadId(keyA, keyB) + '__';
  }
  function dmInboxKey(userKey) {
    return '__hub_dm_inbox_' + safeFirebaseKey(String(userKey || '').toLowerCase()) + '__';
  }
  function noteKey(itemId) {
    return '__hub_note_' + safeFirebaseKey(itemId) + '__';
  }

  function buildNodeUrl(nodeKey) {
    const base = getEndpoint();
    if (!base) return '';
    return base + '/profiles/' + encodeURIComponent(safeFirebaseKey(nodeKey)) + '.json';
  }

  function buildUrl(nameOrKey) {
    return buildNodeUrl(userKeyFromName(nameOrKey));
  }

  function broadcastUpdate(nodeKey) {
    if (!bc) return;
    try {
      bc.postMessage({ type: 'node_update', nodeKey: safeFirebaseKey(nodeKey), ts: Date.now() });
    } catch (_) {}
  }

  async function getNode(nodeKey) {
    const key = safeFirebaseKey(nodeKey);
    if (!isConfigured()) return readLocalNodeCache(key);
    const url = buildNodeUrl(nodeKey);
    try {
      const res = await fetch(url, { method: 'GET' });
      if (!res.ok) return readLocalNodeCache(key);
      const raw = await res.json();
      const unwrapped = unwrapNodePayload(key, raw);
      if (unwrapped !== null && unwrapped !== undefined) writeLocalNodeCache(key, unwrapped);
      return unwrapped !== null && unwrapped !== undefined ? unwrapped : readLocalNodeCache(key);
    } catch (_) {
      return readLocalNodeCache(key);
    }
  }

  async function putNode(nodeKey, value) {
    const key = safeFirebaseKey(nodeKey);
    writeLocalNodeCache(key, value);
    updateLocalSubCache(key, value);
    broadcastUpdate(nodeKey);
    if (!isConfigured()) return { ok: false, reason: 'not_configured', data: value };
    const url = buildNodeUrl(nodeKey);
    const payload = wrapNodePayload(key, value);
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        setStatus('offline', 'Lokal gespeichert (Cloud ' + res.status + ')', false);
        return { ok: false, status: res.status, data: value };
      }
      const out = unwrapNodePayload(key, await res.json());
      writeLocalNodeCache(key, out);
      updateLocalSubCache(key, out);
      return { ok: true, data: out };
    } catch (e) {
      setStatus('offline', 'Offline (Lokal)', false);
      return { ok: false, error: e.message, data: value };
    }
  }

  async function patchNode(nodeKey, patchObj) {
    if (!isConfigured()) return { ok: false, reason: 'not_configured' };
    const existing = await getNode(nodeKey).catch(() => null);
    const base = (existing && typeof existing === 'object' && !Array.isArray(existing)) ? existing : {};
    const merged = setAtSegments(base, [], patchObj || {}, true);
    return putNode(nodeKey, merged);
  }

  async function deleteNode(nodeKey) {
    if (!isConfigured()) return { ok: false, reason: 'not_configured' };
    const url = buildNodeUrl(nodeKey);
    const res = await fetch(url, { method: 'DELETE' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    updateLocalSubCache(safeFirebaseKey(nodeKey), null);
    broadcastUpdate(nodeKey);
    return { ok: true };
  }

  function sendBeaconPatch(nodeKey, patchObj) {
    if (!isConfigured()) return false;
    const key = safeFirebaseKey(nodeKey);
    const cached = (subscriptions.get(key) && subscriptions.get(key).data);
    const base = (cached && typeof cached === 'object' && !Array.isArray(cached)) ? cached : {};
    const merged = Object.assign({}, base, patchObj || {});
    writeLocalNodeCache(key, merged);
    const payload = wrapNodePayload(key, merged);
    const url = buildNodeUrl(nodeKey);
    try {
      fetch(url, {
        method: 'PUT',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {});
      return true;
    } catch (_) {
      return false;
    }
  }

  // --- RTDB DELTA MERGE & SUBSCRIPTIONS (SSE + 8s POLLING + BROADCAST) ---
  function cloneJson(val) {
    if (val === null || val === undefined) return val;
    try { return JSON.parse(JSON.stringify(val)); } catch (_) { return val; }
  }

  function setAtSegments(root, segments, value, isPatch) {
    if (segments.length === 0) {
      if (isPatch && value && typeof value === 'object' && !Array.isArray(value)) {
        let base = (root && typeof root === 'object' && !Array.isArray(root)) ? cloneJson(root) : {};
        Object.keys(value).forEach((k) => {
          if (k.indexOf('/') !== -1) {
            base = setAtSegments(base, k.split('/').filter(Boolean), value[k], false);
          } else if (value[k] === null) {
            delete base[k];
          } else {
            base[k] = value[k];
          }
        });
        return base;
      }
      return value;
    }
    const base = (root && typeof root === 'object' && !Array.isArray(root)) ? cloneJson(root) : {};
    let cur = base;
    for (let i = 0; i < segments.length - 1; i++) {
      const seg = segments[i];
      if (!cur[seg] || typeof cur[seg] !== 'object' || Array.isArray(cur[seg])) {
        cur[seg] = {};
      }
      cur = cur[seg];
    }
    const last = segments[segments.length - 1];
    if (isPatch && value && typeof value === 'object' && !Array.isArray(value)) {
      if (!cur[last] || typeof cur[last] !== 'object' || Array.isArray(cur[last])) {
        cur[last] = {};
      }
      Object.keys(value).forEach((k) => {
        if (k.indexOf('/') !== -1) {
          cur[last] = setAtSegments(cur[last], k.split('/').filter(Boolean), value[k], false);
        } else if (value[k] === null) {
          delete cur[last][k];
        } else {
          cur[last][k] = value[k];
        }
      });
    } else if (value === null) {
      delete cur[last];
    } else {
      cur[last] = value;
    }
    return base;
  }

  function applyRtdbEvent(entry, eventType, rawData) {
    let parsed;
    try {
      parsed = JSON.parse(rawData);
    } catch (_) {
      return;
    }
    if (!parsed || typeof parsed !== 'object') return;
    let segments = String(parsed.path || '/').split('/').filter(Boolean);
    if (isSharedHubKey(entry.key) && segments[0] === 'data') {
      segments = segments.slice(1);
    }
    const rawUpdated = setAtSegments(entry.data, segments, parsed.data, eventType === 'patch');
    entry.data = unwrapNodePayload(entry.key, rawUpdated);
    emitSubCallbacks(entry);
  }

  function emitSubCallbacks(entry) {
    const snap = cloneJson(unwrapNodePayload(entry.key, entry.data));
    entry.callbacks.forEach((cb) => {
      try { cb(snap); } catch (_) {}
    });
  }

  function updateLocalSubCache(key, data) {
    const entry = subscriptions.get(key);
    if (!entry) return;
    entry.data = cloneJson(unwrapNodePayload(key, data));
    emitSubCallbacks(entry);
  }

  async function pollNodeOnce(key) {
    const entry = subscriptions.get(key);
    if (!entry || entry.pollInFlight || !isConfigured()) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    entry.pollInFlight = true;
    try {
      const fresh = await getNode(key);
      const prevJson = JSON.stringify(entry.data === undefined ? null : entry.data);
      const nextJson = JSON.stringify(fresh === undefined ? null : fresh);
      if (prevJson !== nextJson || !entry.hasEmitted) {
        entry.hasEmitted = true;
        entry.data = fresh;
        emitSubCallbacks(entry);
      }
    } catch (_) {
      // Keep cached data on transient network errors
    } finally {
      entry.pollInFlight = false;
    }
  }

  function refreshSubscriptionNow(nodeKey) {
    const key = safeFirebaseKey(nodeKey);
    if (subscriptions.has(key)) {
      pollNodeOnce(key);
    }
  }

  function startSseForEntry(key, entry) {
    if (typeof global.EventSource !== 'function' || !isConfigured()) {
      ensurePollingFallback(key, entry);
      return;
    }
    if (entry.es) {
      try { entry.es.close(); } catch (_) {}
      entry.es = null;
    }
    try {
      const es = new global.EventSource(buildNodeUrl(key));
      entry.es = es;
      es.onopen = function () {
        entry.sseActive = true;
      };
      es.addEventListener('put', function (ev) {
        entry.sseActive = true;
        entry.hasEmitted = true;
        applyRtdbEvent(entry, 'put', ev.data);
      });
      es.addEventListener('patch', function (ev) {
        entry.sseActive = true;
        entry.hasEmitted = true;
        applyRtdbEvent(entry, 'patch', ev.data);
      });
      es.onerror = function () {
        entry.sseActive = false;
        try { es.close(); } catch (_) {}
        if (entry.es === es) entry.es = null;
        ensurePollingFallback(key, entry);
        if (!entry.reconnectTimer && entry.callbacks.size > 0) {
          entry.reconnectTimer = setTimeout(() => {
            entry.reconnectTimer = null;
            if (entry.callbacks.size > 0 && (typeof document === 'undefined' || !document.hidden)) {
              startSseForEntry(key, entry);
            }
          }, 30000);
        }
      };
      // Safety net: if SSE does not emit initial put within 2.5s, poll once and enable polling fallback
      setTimeout(() => {
        if (!entry.hasEmitted && entry.callbacks.size > 0) {
          pollNodeOnce(key);
          if (!entry.sseActive) ensurePollingFallback(key, entry);
        }
      }, 2500);
    } catch (_) {
      ensurePollingFallback(key, entry);
    }
  }

  function ensurePollingFallback(key, entry) {
    if (entry.pollTimer) return;
    pollNodeOnce(key);
    entry.pollTimer = setInterval(() => {
      if (entry.callbacks.size === 0) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      if (entry.sseActive) return;
      pollNodeOnce(key);
    }, POLL_INTERVAL_MS);
  }

  function subscribe(nodeKey, callback, opts) {
    const key = safeFirebaseKey(nodeKey);
    if (typeof callback !== 'function') return function () {};
    let entry = subscriptions.get(key);
    if (!entry) {
      entry = {
        key: key,
        callbacks: new Set(),
        es: null,
        pollTimer: null,
        reconnectTimer: null,
        data: undefined,
        sseActive: false,
        hasEmitted: false,
        pollInFlight: false,
      };
      subscriptions.set(key, entry);
      if (!opts || opts.sse !== false) {
        startSseForEntry(key, entry);
      } else {
        ensurePollingFallback(key, entry);
      }
    }
    entry.callbacks.add(callback);
    if (entry.data !== undefined) {
      try { callback(cloneJson(entry.data)); } catch (_) {}
    } else if (!entry.pollInFlight) {
      pollNodeOnce(key);
    }

    return function unsubscribe() {
      const cur = subscriptions.get(key);
      if (!cur) return;
      cur.callbacks.delete(callback);
      if (cur.callbacks.size === 0) {
        if (cur.es) { try { cur.es.close(); } catch (_) {} }
        if (cur.pollTimer) clearInterval(cur.pollTimer);
        if (cur.reconnectTimer) clearTimeout(cur.reconnectTimer);
        subscriptions.delete(key);
      }
    };
  }

  // --- PROFILE & DIRECTORY SYNC ---
  function computeLevelAndStreak(profile) {
    const d = (profile && profile.data) || {};
    const solved = Object.keys(d.solvedIds || {}).length;
    const fcProgress = d.fcProgress || {};
    const knownCards = Object.keys(fcProgress).filter((k) => {
      const v = fcProgress[k];
      return v === 'known' || (v && typeof v === 'object' && (v.known || v.box >= 2));
    }).length;
    let passedExams = 0;
    [d.examScores || {}, d.klausurScores || {}].forEach((map) => {
      Object.keys(map).forEach((k) => {
        const v = map[k];
        if (!v || typeof v !== 'object') return;
        const grade = v.bestGrade !== undefined ? v.bestGrade : v.grade;
        const score = v.bestScore !== undefined ? v.bestScore : (v.pct !== undefined ? v.pct : v.score);
        if (v.passed || (typeof grade === 'number' && grade <= 4.0) || (typeof score === 'number' && score >= 50)) {
          passedExams++;
        }
      });
    });
    const stats = d.stats || {};
    const studyMins = Math.round((Number(stats.totalStudySeconds) || 0) / 60);
    const xp = solved * 20 + knownCards * 10 + passedExams * 40 + Math.floor(studyMins / 5) * 5;
    const level = Math.floor(xp / 200) + 1;

    const activeDays = Array.isArray(stats.activeDays) ? stats.activeDays : [];
    const daySet = new Set(activeDays);
    let streak = 0;
    const cur = new Date();
    for (let i = 0; i < 365; i++) {
      const iso = cur.getFullYear() + '-' + String(cur.getMonth() + 1).padStart(2, '0') + '-' + String(cur.getDate()).padStart(2, '0');
      if (daySet.has(iso)) streak++;
      else if (i > 0) break;
      cur.setDate(cur.getDate() - 1);
    }
    return { level, streak, xp };
  }

  function buildDirectoryEntry(profile, uKey) {
    const meta = computeLevelAndStreak(profile);
    return {
      id: profile.id,
      userKey: uKey,
      name: String(profile.name || '').slice(0, 40),
      matrikelnummer: String(profile.matrikelnummer || '').trim(),
      avatar: profile.avatar || '',
      color: profile.color || '#3b82f6',
      level: meta.level,
      streak: meta.streak,
      statusText: String(profile.statusText || '').slice(0, 100),
      updatedAt: new Date().toISOString(),
    };
  }

  async function upsertDirectoryEntry(profile) {
    if (!isConfigured() || !profile || !profile.name) return { ok: false };
    const uKey = safeFirebaseKey(profile.userKey || userKeyFromName(profile.name));
    const entry = buildDirectoryEntry(profile, uKey);
    try {
      await patchNode(directoryKey(), { [uKey]: entry });
      return { ok: true, entry };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  async function fetchDirectory() {
    if (!isConfigured()) return [];
    try {
      const raw = await getNode(directoryKey());
      if (!raw || typeof raw !== 'object') return [];
      return Object.keys(raw)
        .map((k) => {
          const item = raw[k];
          if (!item || typeof item !== 'object' || !item.name) return null;
          return {
            id: item.id || ('cloud_' + k),
            userKey: item.userKey || k,
            name: String(item.name).slice(0, 40),
            matrikelnummer: String(item.matrikelnummer || ''),
            avatar: item.avatar || '',
            color: item.color || '#3b82f6',
            level: Number(item.level) || 1,
            streak: Number(item.streak) || 0,
            statusText: String(item.statusText || ''),
            updatedAt: item.updatedAt || '',
          };
        })
        .filter(Boolean);
    } catch (_) {
      return [];
    }
  }

  async function pushProfileNow(profile) {
    if (!isConfigured() || !profile || !profile.name) return { ok: false, reason: 'not_configured' };
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setStatus('offline', 'Offline (Lokal)', false);
      return { ok: false, reason: 'offline' };
    }
    const uKey = safeFirebaseKey(profile.userKey || userKeyFromName(profile.name));
    setStatus('syncing', 'Synchronisiere...', false);
    try {
      const nowIso = new Date().toISOString();
      const payload = {
        id: profile.id,
        userKey: uKey,
        name: profile.name,
        matrikelnummer: profile.matrikelnummer || '',
        avatar: profile.avatar,
        color: profile.color,
        statusText: profile.statusText || '',
        pinAlgo: profile.pinAlgo || null,
        pinSalt: profile.pinSalt || null,
        pinHash: profile.pinHash || null,
        settings: profile.settings || {},
        createdAt: profile.createdAt || nowIso,
        updatedAt: nowIso,
        data: profile.data || {},
      };
      await putNode(uKey, payload);
      await upsertDirectoryEntry(Object.assign({}, profile, { userKey: uKey }));
      const timeStr = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
      setStatus('synced', 'Sync ✓ ' + timeStr, true);
      return { ok: true, userKey: uKey };
    } catch (e) {
      setStatus('error', 'Sync-Fehler: ' + e.message, false);
      return { ok: false, error: e.message };
    }
  }

  function pushProfile(profile) {
    if (!isConfigured() || !profile) return;
    clearTimeout(pushTimer);
    setStatus('syncing', 'Änderung vorgemerkt...', false);
    pushTimer = setTimeout(() => {
      pushProfileNow(profile);
    }, DEBOUNCE_MS);
  }

  async function fetchProfileByKey(userKey) {
    if (!isConfigured()) return { ok: false, error: 'Kein Cloud-Server konfiguriert.' };
    try {
      const data = await getNode(safeFirebaseKey(userKey));
      if (!data || !data.name) return { ok: false, error: 'Profil auf dem Server nicht gefunden.' };
      return { ok: true, profile: Object.assign({}, data, { userKey: data.userKey || safeFirebaseKey(userKey) }) };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  async function fetchProfile(nameOrKey) {
    if (!isConfigured()) return { ok: false, error: 'Kein Cloud-Server konfiguriert.' };
    const clean = String(nameOrKey || '').trim();
    if (!clean) return { ok: false, error: 'Kein Profilname angegeben.' };

    // 1. Try directory lookup first (supports Name, Matrikelnummer, or userKey)
    try {
      const dir = await fetchDirectory();
      const lower = clean.toLowerCase();
      const hit = dir.find((d) =>
        d.userKey.toLowerCase() === lower ||
        (d.matrikelnummer && d.matrikelnummer === clean) ||
        d.name.trim().toLowerCase() === lower
      );
      if (hit) {
        return await fetchProfileByKey(hit.userKey);
      }
    } catch (_) {}

    // 2. Fallback to direct legacy key lookup /profiles/<userKeyFromName>.json
    return await fetchProfileByKey(userKeyFromName(clean));
  }

  async function listProfiles() {
    // Uses /profiles/__hub_directory__.json (200 OK) instead of blocked /profiles.json (401)!
    return await fetchDirectory();
  }

  // --- WEB CRYPTO API HELPERS ---
  function getSubtle() {
    if (typeof global.crypto !== 'undefined' && global.crypto.subtle) return global.crypto.subtle;
    return null;
  }

  function utf8Encode(str) {
    return new TextEncoder().encode(String(str || ''));
  }

  function utf8Decode(buf) {
    return new TextDecoder().decode(buf);
  }

  function bytesToHex(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i++) {
      out += bytes[i].toString(16).padStart(2, '0');
    }
    return out;
  }

  function bytesToBase64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(String(b64 || ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function generateSaltHex(byteLen) {
    const len = Number(byteLen) || 16;
    const buf = new Uint8Array(len);
    if (typeof global.crypto !== 'undefined' && global.crypto.getRandomValues) {
      global.crypto.getRandomValues(buf);
    } else {
      for (let i = 0; i < len; i++) buf[i] = Math.floor(Math.random() * 256);
    }
    return bytesToHex(buf);
  }

  // Minimal pure-JS SHA-256 fallback ONLY if crypto.subtle is unavailable in an insecure origin
  function sha256FallbackHex(str) {
    const bytes = utf8Encode(str);
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const l = bytes.length;
    const bitLen = l * 8;
    const paddedLen = Math.ceil((l + 9) / 64) * 64;
    const msg = new Uint8Array(paddedLen);
    msg.set(bytes);
    msg[l] = 0x80;
    const dv = new DataView(msg.buffer);
    dv.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(paddedLen - 4, bitLen >>> 0, false);
    const W = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(offset + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
  }

  async function sha256PinHash(pin, salt) {
    const input = String(salt || '') + ':' + String(pin || '') + ':study_hub_v2';
    const subtle = getSubtle();
    if (!subtle) return sha256FallbackHex(input);
    const digest = await subtle.digest('SHA-256', utf8Encode(input));
    return bytesToHex(new Uint8Array(digest));
  }

  async function deriveAesKeyPbkdf2(secretText, saltText, usages) {
    const subtle = getSubtle();
    if (!subtle) throw new Error('Web Crypto API nicht verfügbar.');
    const baseKey = await subtle.importKey('raw', utf8Encode(secretText), 'PBKDF2', false, ['deriveKey']);
    return await subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: utf8Encode(saltText),
        iterations: 50000,
        hash: 'SHA-256',
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      usages || ['encrypt', 'decrypt']
    );
  }

  async function deriveDmKey(keyA, keyB, context) {
    const tid = dmThreadId(keyA, keyB);
    const cacheKey = tid + ':' + String(context || '');
    if (dmKeyCache.has(cacheKey)) return dmKeyCache.get(cacheKey);
    const secret = 'study_hub_v2:dm:' + tid + ':' + String(context || 'rtdb_e2e');
    const salt = 'study_hub_v2_dm_salt_' + tid;
    const key = await deriveAesKeyPbkdf2(secret, salt, ['encrypt', 'decrypt']);
    dmKeyCache.set(cacheKey, key);
    return key;
  }

  async function deriveGroupWrapKey(groupId) {
    const gid = safeFirebaseKey(groupId);
    if (groupWrapKeyCache.has(gid)) return groupWrapKeyCache.get(gid);
    const key = await deriveAesKeyPbkdf2('study_hub_v2:group_wrap:' + gid, 'study_hub_v2_grp_salt_' + gid, ['encrypt', 'decrypt']);
    groupWrapKeyCache.set(gid, key);
    return key;
  }

  async function generateGroupKey() {
    const subtle = getSubtle();
    if (!subtle) throw new Error('Web Crypto API nicht verfügbar.');
    return await subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  }

  async function exportAesKeyBase64(cryptoKey) {
    const subtle = getSubtle();
    const raw = await subtle.exportKey('raw', cryptoKey);
    return bytesToBase64(new Uint8Array(raw));
  }

  async function importAesKeyBase64(b64) {
    const subtle = getSubtle();
    const bytes = base64ToBytes(b64);
    return await subtle.importKey('raw', bytes, { name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  }

  async function wrapGroupKey(groupKey, groupId) {
    const b64 = await exportAesKeyBase64(groupKey);
    const wrapKey = await deriveGroupWrapKey(groupId);
    return await encryptAesGcm(wrapKey, b64);
  }

  async function unwrapGroupKey(wrappedObj, groupId) {
    const wrapKey = await deriveGroupWrapKey(groupId);
    const b64 = await decryptAesGcm(wrapKey, wrappedObj);
    return await importAesKeyBase64(b64);
  }

  async function encryptAesGcm(cryptoKey, plaintext) {
    const subtle = getSubtle();
    if (!subtle) throw new Error('Web Crypto API nicht verfügbar.');
    const iv = new Uint8Array(12); // 96-bit random IV per message
    global.crypto.getRandomValues(iv);
    const ctBuf = await subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, utf8Encode(String(plaintext || '')));
    return {
      iv: bytesToBase64(iv),
      ct: bytesToBase64(new Uint8Array(ctBuf)),
      alg: 'AES-256-GCM',
    };
  }

  async function decryptAesGcm(cryptoKey, payload) {
    const subtle = getSubtle();
    if (!subtle) throw new Error('Web Crypto API nicht verfügbar.');
    if (!payload || !payload.iv || !payload.ct) throw new Error('Ungültiges Chiffrat.');
    const iv = base64ToBytes(payload.iv);
    const ct = base64ToBytes(payload.ct);
    const ptBuf = await subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, ct);
    return utf8Decode(ptBuf);
  }

  // Network & visibility lifecycle
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('online', () => {
      setStatus('ready', 'Verbunden', false);
      subscriptions.forEach((_, key) => refreshSubscriptionNow(key));
    });
    global.addEventListener('offline', () => {
      setStatus('offline', 'Offline (Lokal)', false);
    });
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        subscriptions.forEach((entry, key) => {
          if (!entry.sseActive) pollNodeOnce(key);
        });
      }
    });
  }

  global.CloudSync = {
    getEndpoint,
    setEndpoint,
    isConfigured,
    safeFirebaseKey,
    userKeyFromName,
    directoryKey,
    presenceKey,
    boardKey,
    groupsKey,
    dmThreadId,
    dmKey,
    dmInboxKey,
    noteKey,
    getNode,
    putNode,
    patchNode,
    deleteNode,
    sendBeaconPatch,
    deleteProfileCompletely: async function deleteProfileCompletely(userKey) {
      const safeKey = safeFirebaseKey(userKey);
      if (!safeKey) return { ok: false, reason: 'invalid_key' };
      const inboxKey = dmInboxKey(safeKey);
      writeLocalNodeCache(safeKey, null);
      writeLocalNodeCache(inboxKey, null);
      if (!isConfigured()) return { ok: true, offline: true };
      await Promise.all([
        deleteNode(safeKey).catch(() => {}),
        deleteNode(inboxKey).catch(() => {}),
        patchNode(directoryKey(), { [safeKey]: null }).catch(() => {}),
        patchNode(presenceKey(), { [safeKey]: null }).catch(() => {}),
      ]);
      return { ok: true };
    },
    subscribe,
    broadcastUpdate,
    pushProfile,
    pushProfileNow,
    fetchProfile,
    fetchProfileByKey,
    fetchDirectory,
    upsertDirectoryEntry,
    listProfiles,
    getStatus,
    onStatusChange,
    renderStatusPill,
    sha256PinHash,
    generateSaltHex,
    deriveDmKey,
    generateGroupKey,
    wrapGroupKey,
    unwrapGroupKey,
    encryptAesGcm,
    decryptAesGcm,
  };
})(window);
