/* =========================================================================
   CORE/MCI-FIGMA-STUDIO.JS — DUAL-MODE MCI UI/UX DESIGN STUDIO
   - Tab 1: FigCraft Live (https://figcraft.net) + Desktop-App & .fig Info
   - Tab 2: Offline MCI Wireframe & Prototyp-Studio (100% lokal, Multi-Screen,
            Zoom, 8px Snap/Grid, 30-Step Undo/Redo, 8 Resize Handles, Layers,
            14 Components, 4 MCI Templates, Full Inspector, Gemini Bridge)
   ========================================================================= */
(function () {
  const STORAGE_KEY = 'studyhub_mci_studio_v1';
  const FIREBASE_BASE = 'https://study-hub-e29a5-default-rtdb.europe-west1.firebasedatabase.app/hub/studios';
  const COLLAB_COLORS = ['#22d3ee', '#f472b6', '#a78bfa', '#34d399', '#fbbf24', '#fb7185', '#38bdf8'];
  const PRESENCE_INTERVAL_MS = 15000;
  const PRESENCE_TTL_MS = 45000;
  const PUSH_DEBOUNCE_MS = 250;
  const POLL_FALLBACK_MS = 2500;

  const DEVICES = {
    iphone: { label: 'iPhone', w: 390, h: 844 },
    tablet: { label: 'Tablet', w: 768, h: 1024 },
    desktop: { label: 'Desktop', w: 1200, h: 720 }
  };

  let activeTab = 'figcraft'; // 'figcraft' | 'offline'
  let playMode = false;
  let selectedId = null;
  let dragState = null;
  let zoom = 1; // 0.5 to 1.5
  let snapToGrid = true;
  let showGrid = true;
  let showFlows = false;
  let clipboardEl = null;
  let hostContainerId = null;
  let figcraftFullscreen = false;

  // Real-Time Collaboration state
  const myClientId = `cli-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const myColor = COLLAB_COLORS[Math.floor(Math.random() * COLLAB_COLORS.length)];
  let currentRoom = null;
  let collabStatus = 'idle'; // 'idle' | 'connecting' | 'live' | 'polling' | 'error'
  let onlineUsers = [];
  let lastRemoteTs = 0;
  let pendingRemoteState = null;
  let pushTimer = null;
  let eventSource = null;
  let pollTimer = null;
  let presenceTimer = null;

  const MAX_HISTORY = 30;
  let undoStack = [];
  let redoStack = [];

  function defaultElementProps(overrides = {}) {
    return {
      id: uid('el'),
      type: 'card',
      x: 32,
      y: 48,
      w: 240,
      h: 120,
      text: 'Element',
      fill: '#1e293b',
      color: '#f8fafc',
      borderColor: '',
      borderWidth: 0,
      radius: 12,
      fontSize: 13,
      bold: true,
      textAlign: 'center',
      opacity: 100,
      shadow: false,
      hidden: false,
      locked: false,
      targetScreen: '',
      ...overrides
    };
  }

  function defaultProject() {
    return {
      device: 'iphone',
      activeScreenIdx: 0,
      screens: [
        {
          id: 'scr-1',
          name: 'Screen 1 (Start)',
          elements: [
            defaultElementProps({ id: 'el-1', type: 'card', x: 24, y: 40, w: 342, h: 180, text: 'MCI Prototyp', fill: '#1e293b', color: '#f8fafc', radius: 16, shadow: true }),
            defaultElementProps({ id: 'el-2', type: 'text', x: 40, y: 245, w: 310, h: 44, text: 'Willkommen im Wireframe-Studio', fill: 'transparent', color: '#e2e8f0', radius: 0, fontSize: 16 }),
            defaultElementProps({ id: 'el-3', type: 'input', x: 40, y: 310, w: 310, h: 46, text: 'E-Mail-Adresse eingeben...', fill: '#0f172a', color: '#94a3b8', borderColor: '#475569', borderWidth: 1, radius: 10, bold: false, textAlign: 'left' }),
            defaultElementProps({ id: 'el-4', type: 'button', x: 40, y: 380, w: 310, h: 48, text: 'Weiter →', fill: '#22d3ee', color: '#0f172a', radius: 12, targetScreen: 'scr-2' })
          ]
        },
        {
          id: 'scr-2',
          name: 'Screen 2 (Detail)',
          elements: [
            defaultElementProps({ id: 'el-5', type: 'card', x: 24, y: 40, w: 342, h: 260, text: 'Detailansicht', fill: '#1e293b', color: '#f8fafc', radius: 16 }),
            defaultElementProps({ id: 'el-6', type: 'button', x: 40, y: 330, w: 160, h: 44, text: '← Zurück', fill: '#334155', color: '#f8fafc', radius: 10, targetScreen: 'scr-1' })
          ]
        }
      ]
    };
  }

  function loadProject() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.screens) && parsed.screens.length > 0) return parsed;
      }
    } catch (_) {}
    return defaultProject();
  }

  let project = loadProject();

  function saveProject(opts = {}) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (_) {}
    if (!opts.skipRemote && currentRoom) {
      scheduleRemotePush();
    }
  }

  /* ================= REAL-TIME COLLABORATION (FIREBASE RTDB) ================= */
  function getUserName() {
    try {
      const pe = typeof ProfileEngine !== 'undefined' ? ProfileEngine : window.ProfileEngine;
      const name = pe?.getActiveProfile?.()?.name;
      if (name && String(name).trim()) return String(name).trim();
    } catch (_) {}
    return 'Gast';
  }

  function sanitizeRoomCode(code) {
    return String(code || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24);
  }

  function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    return `MCI-${suffix}`;
  }

  function roomUrl(room, path) {
    return `${FIREBASE_BASE}/${encodeURIComponent(room)}/${path}`;
  }

  function toArray(val) {
    if (Array.isArray(val)) return val.filter(Boolean);
    if (val && typeof val === 'object') {
      return Object.keys(val)
        .sort((a, b) => Number(a) - Number(b))
        .map(k => val[k])
        .filter(Boolean);
    }
    return [];
  }

  function normalizeProject(raw, preserveActiveIdx = false) {
    if (!raw || typeof raw !== 'object') return null;
    const rawScreens = toArray(raw.screens);
    if (!rawScreens.length) return null;
    const screens = rawScreens.map((s, idx) => ({
      id: s.id || uid('scr'),
      name: s.name || `Screen ${idx + 1}`,
      elements: toArray(s.elements).map(el => defaultElementProps(el))
    }));
    const desiredIdx = preserveActiveIdx ? project.activeScreenIdx : (Number(raw.activeScreenIdx) || 0);
    return {
      device: DEVICES[raw.device] ? raw.device : 'iphone',
      activeScreenIdx: Math.min(Math.max(0, desiredIdx), screens.length - 1),
      screens
    };
  }

  function scheduleRemotePush() {
    if (!currentRoom) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushTimer = null;
      pushRoomState();
    }, PUSH_DEBOUNCE_MS);
  }

  async function pushRoomState(roomOverride = null) {
    const room = roomOverride || currentRoom;
    if (!room) return;
    const now = Date.now();
    lastRemoteTs = Math.max(lastRemoteTs, now);
    const payload = {
      project,
      updatedBy: getUserName(),
      clientId: myClientId,
      updatedAt: now
    };
    try {
      await fetch(roomUrl(room, 'state.json'), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (_) {
      // Keep local work intact if temporarily offline
    }
  }

  function applyRemoteState(data, preserveActiveIdx = true) {
    if (!data || typeof data !== 'object') return false;
    if (data.clientId === myClientId) return false;
    const ts = Number(data.updatedAt) || 0;
    if (ts && ts <= lastRemoteTs) return false;
    if (dragState) {
      pendingRemoteState = data;
      return false;
    }
    const normalized = normalizeProject(data.project, preserveActiveIdx);
    if (!normalized) return false;
    if (ts) lastRemoteTs = ts;
    project = normalized;
    if (selectedId && !findElement(selectedId)) {
      selectedId = null;
    }
    saveProject({ skipRemote: true });
    renderStudio();
    return true;
  }

  async function fetchRoomState(room, preserveActiveIdx = true) {
    if (!room || room !== currentRoom) return null;
    try {
      const res = await fetch(roomUrl(room, 'state.json'), { cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      if (room !== currentRoom) return null;
      if (data && typeof data === 'object') {
        applyRemoteState(data, preserveActiveIdx);
        return data;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  function stopSyncConnections() {
    if (pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    if (eventSource) {
      try { eventSource.close(); } catch (_) {}
      eventSource = null;
    }
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
    if (presenceTimer) {
      clearInterval(presenceTimer);
      presenceTimer = null;
    }
  }

  function startPollingFallback(room) {
    if (!room || room !== currentRoom) return;
    if (eventSource) {
      try { eventSource.close(); } catch (_) {}
      eventSource = null;
    }
    if (pollTimer) clearInterval(pollTimer);
    collabStatus = 'polling';
    updateCollabBarDom();
    pollTimer = setInterval(() => {
      if (currentRoom !== room) {
        clearInterval(pollTimer);
        pollTimer = null;
        return;
      }
      fetchRoomState(room, true);
    }, POLL_FALLBACK_MS);
  }

  function startRoomSubscription(room) {
    if (!room || room !== currentRoom) return;
    if (eventSource) {
      try { eventSource.close(); } catch (_) {}
      eventSource = null;
    }
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }

    if (typeof EventSource === 'undefined') {
      startPollingFallback(room);
      return;
    }

    collabStatus = 'connecting';
    updateCollabBarDom();

    try {
      const es = new EventSource(roomUrl(room, 'state.json'));
      eventSource = es;

      es.addEventListener('open', () => {
        if (eventSource !== es || currentRoom !== room) return;
        collabStatus = 'live';
        updateCollabBarDom();
      });

      es.addEventListener('put', (e) => {
        if (eventSource !== es || currentRoom !== room) return;
        if (collabStatus !== 'live') {
          collabStatus = 'live';
          updateCollabBarDom();
        }
        try {
          const msg = JSON.parse(e.data);
          if (msg && msg.path === '/' && msg.data) {
            applyRemoteState(msg.data, true);
          } else if (msg && msg.path && msg.path !== '/') {
            fetchRoomState(room, true);
          }
        } catch (_) {}
      });

      es.addEventListener('patch', () => {
        if (eventSource !== es || currentRoom !== room) return;
        fetchRoomState(room, true);
      });

      es.addEventListener('cancel', () => {
        if (eventSource !== es || currentRoom !== room) return;
        startPollingFallback(room);
      });

      es.addEventListener('auth_revoked', () => {
        if (eventSource !== es || currentRoom !== room) return;
        startPollingFallback(room);
      });

      es.onerror = () => {
        if (eventSource !== es || currentRoom !== room) return;
        startPollingFallback(room);
      };
    } catch (_) {
      startPollingFallback(room);
    }
  }

  async function sendPresence(room) {
    if (!room || room !== currentRoom) return;
    try {
      await fetch(roomUrl(room, `presence/${encodeURIComponent(myClientId)}.json`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: getUserName(),
          color: myColor,
          ts: Date.now()
        })
      });
    } catch (_) {}
  }

  async function fetchPresence(room) {
    if (!room || room !== currentRoom) return;
    try {
      const res = await fetch(roomUrl(room, 'presence.json'), { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (room !== currentRoom) return;
      const now = Date.now();
      const users = [];
      if (data && typeof data === 'object') {
        Object.entries(data).forEach(([id, entry]) => {
          if (!entry || typeof entry !== 'object') return;
          const ts = Number(entry.ts) || 0;
          if (now - ts < PRESENCE_TTL_MS) {
            users.push({
              id,
              name: String(entry.name || 'Gast'),
              color: entry.color || '#22d3ee',
              ts,
              isSelf: id === myClientId
            });
          }
        });
      }
      if (!users.some(u => u.id === myClientId)) {
        users.unshift({ id: myClientId, name: getUserName(), color: myColor, ts: now, isSelf: true });
      }
      onlineUsers = users;
      updateCollabBarDom();
    } catch (_) {}
  }

  function removePresence(room, useKeepalive = false) {
    if (!room) return;
    try {
      fetch(roomUrl(room, `presence/${encodeURIComponent(myClientId)}.json`), {
        method: 'DELETE',
        keepalive: useKeepalive
      }).catch(() => {});
    } catch (_) {}
  }

  function startPresence(room) {
    if (presenceTimer) {
      clearInterval(presenceTimer);
      presenceTimer = null;
    }
    const tick = () => {
      if (currentRoom !== room) return;
      sendPresence(room).then(() => fetchPresence(room));
    };
    tick();
    presenceTimer = setInterval(tick, PRESENCE_INTERVAL_MS);
  }

  function buildShareUrl(code) {
    const base = `${location.origin}${location.pathname}`;
    return `${base}?view=studio&subject=mci&room=${encodeURIComponent(code)}`;
  }

  function copyShareLink() {
    if (!currentRoom) return;
    const url = buildShareUrl(currentRoom);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        toast(`Raum-Link kopiert (${currentRoom})`, 'success');
      }).catch(() => fallbackCopyText(url));
    } else {
      fallbackCopyText(url);
    }
  }

  function fallbackCopyText(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast(`Raum-Link kopiert (${currentRoom})`, 'success');
    } catch (_) {
      toast(`Link: ${text}`);
    }
  }

  async function createRoom() {
    if (currentRoom) leaveRoom({ silent: true });
    const code = generateRoomCode();
    currentRoom = code;
    lastRemoteTs = 0;
    pendingRemoteState = null;
    collabStatus = 'connecting';
    onlineUsers = [{ id: myClientId, name: getUserName(), color: myColor, ts: Date.now(), isSelf: true }];
    activeTab = 'offline';
    renderStudio();
    await pushRoomState(code);
    if (currentRoom !== code) return null;
    startRoomSubscription(code);
    startPresence(code);
    toast(`Live-Raum erstellt: ${code}`, 'success');
    return code;
  }

  async function joinRoom(roomCode) {
    const code = sanitizeRoomCode(roomCode);
    if (!code) {
      toast('Bitte einen gültigen Raum-Code eingeben.', 'warning');
      return false;
    }
    if (currentRoom === code) {
      if (activeTab !== 'offline') {
        activeTab = 'offline';
        renderStudio();
      }
      return true;
    }
    if (currentRoom) leaveRoom({ silent: true });

    currentRoom = code;
    lastRemoteTs = 0;
    pendingRemoteState = null;
    collabStatus = 'connecting';
    onlineUsers = [{ id: myClientId, name: getUserName(), color: myColor, ts: Date.now(), isSelf: true }];
    activeTab = 'offline';
    renderStudio();

    const existing = await fetchRoomState(code, false);
    if (currentRoom !== code) return false;
    if (!existing) {
      await pushRoomState(code);
    }
    if (currentRoom !== code) return false;
    startRoomSubscription(code);
    startPresence(code);
    toast(`Live-Raum beigetreten: ${code}`, 'success');
    return true;
  }

  function leaveRoom(opts = {}) {
    if (!currentRoom) return;
    const oldRoom = currentRoom;
    stopSyncConnections();
    removePresence(oldRoom, false);
    currentRoom = null;
    collabStatus = 'idle';
    onlineUsers = [];
    pendingRemoteState = null;
    lastRemoteTs = 0;
    if (!opts.silent) {
      renderStudio();
      toast(`Live-Raum ${oldRoom} verlassen (lokales Projekt behalten).`);
    }
  }

  function renderPresenceHtml() {
    const count = Math.max(1, onlineUsers.length);
    const dot = collabStatus === 'polling' ? '🟡' : '🟢';
    const visibleUsers = onlineUsers.slice(0, 5);
    const extra = onlineUsers.length - visibleUsers.length;
    return `
      <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 shrink-0" title="Status: ${collabStatus}">
        ${dot} Live · ${count} online
      </span>
      <div class="flex items-center gap-1 flex-wrap">
        ${visibleUsers.map(u => `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-ide-bg border border-ide-border text-ide-text" title="${esc(u.name)}${u.isSelf ? ' (Du)' : ''}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${esc(u.color || '#22d3ee')};"></span>
            ${esc(u.name)}${u.isSelf ? ' <span class="text-ide-muted">(Du)</span>' : ''}
          </span>
        `).join('')}
        ${extra > 0 ? `<span class="text-[10px] text-ide-muted">+${extra}</span>` : ''}
      </div>
    `;
  }

  function updateCollabBarDom() {
    const root = document.getElementById(hostContainerId);
    if (!root) return;
    const presenceEl = root.querySelector('#mci-collab-presence');
    if (presenceEl && currentRoom) {
      presenceEl.innerHTML = renderPresenceHtml();
    }
  }

  window.addEventListener('pagehide', () => {
    if (currentRoom) removePresence(currentRoom, true);
  });

  document.addEventListener('fullscreenchange', () => {
    const root = document.getElementById(hostContainerId);
    const wrap = root && root.querySelector('#mci-figcraft-wrap');
    const isFs = Boolean(document.fullscreenElement && wrap && document.fullscreenElement === wrap);
    if (figcraftFullscreen !== isFs) {
      figcraftFullscreen = isFs;
      const btn = root && root.querySelector('#mci-figcraft-fullscreen');
      if (btn) btn.textContent = figcraftFullscreen ? '✕ Vollbild beenden' : '⛶ Vollbild';
    }
  });

  function pushHistory() {
    undoStack.push(JSON.stringify(project));
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack = [];
  }

  function undo() {
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(project));
    project = JSON.parse(undoStack.pop());
    selectedId = null;
    saveProject();
    renderStudio();
  }

  function redo() {
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(project));
    project = JSON.parse(redoStack.pop());
    selectedId = null;
    saveProject();
    renderStudio();
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function currentScreen() {
    return project.screens[project.activeScreenIdx] || project.screens[0];
  }

  function findElement(id) {
    return (currentScreen().elements || []).find(e => e.id === id) || null;
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function toast(msg, type = 'info') {
    if (typeof showToast === 'function') showToast(msg, type);
  }

  function snap(val) {
    return snapToGrid ? Math.round(val / 8) * 8 : Math.round(val);
  }

  const COMPONENT_DEFAULTS = {
    card: { w: 240, h: 140, text: 'Frame / Card', fill: '#1e293b', color: '#f8fafc', radius: 14, shadow: true },
    button: { w: 180, h: 44, text: 'Button', fill: '#22d3ee', color: '#0f172a', radius: 10 },
    text: { w: 220, h: 36, text: 'Überschrift / Text', fill: 'transparent', color: '#f1f5f9', radius: 0, fontSize: 16 },
    input: { w: 240, h: 42, text: 'Eingabefeld...', fill: '#0f172a', color: '#94a3b8', borderColor: '#475569', borderWidth: 1, radius: 8, bold: false, textAlign: 'left' },
    image: { w: 200, h: 130, text: '🖼️ Bild-Platzhalter', fill: '#1e293b', color: '#94a3b8', borderColor: '#334155', borderWidth: 1, radius: 10 },
    circle: { w: 64, h: 64, text: '★', fill: '#38bdf8', color: '#0f172a', radius: 999, fontSize: 20 },
    navbar: { w: 390, h: 56, text: '←   Titel   ☰', fill: '#0f172a', color: '#f8fafc', borderColor: '#1e293b', borderWidth: 1, radius: 0, fontSize: 15 },
    tabbar: { w: 390, h: 64, text: '🏠 Home   🔍 Suche   ⚙ Profil', fill: '#0f172a', color: '#94a3b8', borderColor: '#1e293b', borderWidth: 1, radius: 0, fontSize: 12 },
    searchbar: { w: 320, h: 40, text: '🔍 Suchen...', fill: '#1e293b', color: '#94a3b8', borderColor: '#334155', borderWidth: 1, radius: 20, bold: false, textAlign: 'left' },
    toggle: { w: 52, h: 28, text: '●', fill: '#22d3ee', color: '#0f172a', radius: 999, textAlign: 'right', fontSize: 16 },
    badge: { w: 96, h: 26, text: 'Badge', fill: '#38bdf8', color: '#0f172a', radius: 999, fontSize: 11 },
    checkbox: { w: 180, h: 28, text: '☑ Option aktiviert', fill: 'transparent', color: '#e2e8f0', radius: 4, bold: false, textAlign: 'left' },
    divider: { w: 320, h: 2, text: '', fill: '#334155', color: '#334155', radius: 0 },
    hotspot: { w: 140, h: 48, text: 'Hotspot →', fill: 'rgba(34,211,238,0.18)', color: '#22d3ee', borderColor: '#22d3ee', borderWidth: 1, radius: 8 }
  };

  function addElement(type, customProps = {}) {
    pushHistory();
    const scr = currentScreen();
    const d = COMPONENT_DEFAULTS[type] || COMPONENT_DEFAULTS.card;
    const offset = (scr.elements.length % 5) * 16;
    const el = defaultElementProps({
      type,
      x: snap(type === 'navbar' || type === 'tabbar' ? 0 : 32 + offset),
      y: snap(type === 'navbar' ? 0 : type === 'tabbar' ? (DEVICES[project.device]?.h || 844) - 64 : 48 + offset),
      ...d,
      targetScreen: type === 'hotspot' && project.screens[1] ? project.screens[1].id : '',
      ...customProps
    });
    scr.elements.push(el);
    selectedId = el.id;
    saveProject();
    renderStudio();
    return el;
  }

  function applyTemplate(templateName) {
    pushHistory();
    const scr = currentScreen();
    const key = String(templateName || '').toLowerCase();
    let els = [];
    if (key.includes('login')) {
      scr.name = 'Login-Screen';
      els = [
        defaultElementProps({ type: 'navbar', x: 0, y: 0, w: 390, h: 56, text: 'StudyHub · Login', fill: '#0f172a', color: '#f8fafc', radius: 0 }),
        defaultElementProps({ type: 'circle', x: 160, y: 96, w: 72, h: 72, text: '🔐', fill: '#22d3ee', color: '#0f172a', radius: 999, fontSize: 28 }),
        defaultElementProps({ type: 'text', x: 40, y: 184, w: 310, h: 36, text: 'Willkommen zurück!', fill: 'transparent', color: '#f8fafc', fontSize: 20 }),
        defaultElementProps({ type: 'input', x: 40, y: 248, w: 310, h: 46, text: 'E-Mail-Adresse', fill: '#0f172a', color: '#94a3b8', borderColor: '#475569', borderWidth: 1, radius: 10, bold: false, textAlign: 'left' }),
        defaultElementProps({ type: 'input', x: 40, y: 312, w: 310, h: 46, text: 'Passwort ••••••••', fill: '#0f172a', color: '#94a3b8', borderColor: '#475569', borderWidth: 1, radius: 10, bold: false, textAlign: 'left' }),
        defaultElementProps({ type: 'checkbox', x: 40, y: 376, w: 200, h: 28, text: '☑ Angemeldet bleiben', fill: 'transparent', color: '#cbd5e1', bold: false, textAlign: 'left' }),
        defaultElementProps({ type: 'button', x: 40, y: 424, w: 310, h: 48, text: 'Anmelden →', fill: '#22d3ee', color: '#0f172a', radius: 12, shadow: true })
      ];
    } else if (key.includes('dashboard')) {
      scr.name = 'Dashboard';
      els = [
        defaultElementProps({ type: 'navbar', x: 0, y: 0, w: 390, h: 56, text: '📊 Dashboard   🔔', fill: '#0f172a', color: '#f8fafc', radius: 0 }),
        defaultElementProps({ type: 'searchbar', x: 24, y: 72, w: 342, h: 40, text: '🔍 Module & Tasks suchen...', fill: '#1e293b', color: '#94a3b8', borderColor: '#334155', borderWidth: 1, radius: 20, bold: false, textAlign: 'left' }),
        defaultElementProps({ type: 'card', x: 24, y: 128, w: 164, h: 112, text: 'Fortschritt\n78%', fill: '#1e293b', color: '#22d3ee', radius: 16, shadow: true }),
        defaultElementProps({ type: 'card', x: 202, y: 128, w: 164, h: 112, text: 'Offene Tasks\n4', fill: '#1e293b', color: '#f472b6', radius: 16, shadow: true }),
        defaultElementProps({ type: 'card', x: 24, y: 256, w: 342, h: 160, text: 'Aktive Sprint-Ziele', fill: '#1e293b', color: '#f8fafc', radius: 16 }),
        defaultElementProps({ type: 'tabbar', x: 0, y: 780, w: 390, h: 64, text: '🏠 Home   📊 Stats   ⚙ Settings', fill: '#0f172a', color: '#94a3b8', radius: 0 })
      ];
    } else if (key.includes('kali')) {
      scr.name = 'KaLi-App Liste';
      els = [
        defaultElementProps({ type: 'navbar', x: 0, y: 0, w: 390, h: 56, text: '🥗 KaLi-App · Vorrat', fill: '#0f172a', color: '#f8fafc', radius: 0 }),
        defaultElementProps({ type: 'searchbar', x: 24, y: 72, w: 342, h: 40, text: '🔍 Lebensmittel filtern...', fill: '#1e293b', color: '#94a3b8', borderColor: '#334155', borderWidth: 1, radius: 20, bold: false, textAlign: 'left' }),
        defaultElementProps({ type: 'badge', x: 24, y: 128, w: 104, h: 28, text: 'Kühlschrank', fill: '#22d3ee', color: '#0f172a', radius: 999, fontSize: 11 }),
        defaultElementProps({ type: 'badge', x: 136, y: 128, w: 104, h: 28, text: 'Vorrat', fill: '#334155', color: '#e2e8f0', radius: 999, fontSize: 11 }),
        defaultElementProps({ type: 'card', x: 24, y: 172, w: 342, h: 72, text: '🥛 Hafermilch · 2x · Noch 4 Tage', fill: '#1e293b', color: '#f8fafc', radius: 12, textAlign: 'left' }),
        defaultElementProps({ type: 'card', x: 24, y: 256, w: 342, h: 72, text: '🥑 Avocado · 3x · Heute verbrauchen', fill: '#1e293b', color: '#fbbf24', radius: 12, textAlign: 'left' }),
        defaultElementProps({ type: 'button', x: 288, y: 700, w: 72, h: 56, text: '+ Neu', fill: '#22d3ee', color: '#0f172a', radius: 999, shadow: true }),
        defaultElementProps({ type: 'tabbar', x: 0, y: 780, w: 390, h: 64, text: '🥗 Vorrat   🛒 Einkauf   📷 Scan', fill: '#0f172a', color: '#94a3b8', radius: 0 })
      ];
    } else {
      scr.name = 'WGFlow Putzplan';
      els = [
        defaultElementProps({ type: 'navbar', x: 0, y: 0, w: 390, h: 56, text: '🧹 WGFlow · Putzplan', fill: '#0f172a', color: '#f8fafc', radius: 0 }),
        defaultElementProps({ type: 'card', x: 24, y: 72, w: 342, h: 88, text: 'Diese Woche dran: Küche & Bad', fill: '#1e293b', color: '#22d3ee', radius: 16, shadow: true }),
        defaultElementProps({ type: 'checkbox', x: 32, y: 184, w: 320, h: 36, text: '☑ Müll rausbringen (Alex)', fill: 'transparent', color: '#94a3b8', bold: false, textAlign: 'left', fontSize: 14 }),
        defaultElementProps({ type: 'checkbox', x: 32, y: 228, w: 320, h: 36, text: '☐ Spülmaschine ausräumen (Sam)', fill: 'transparent', color: '#f8fafc', bold: true, textAlign: 'left', fontSize: 14 }),
        defaultElementProps({ type: 'divider', x: 24, y: 280, w: 342, h: 2, text: '', fill: '#334155', color: '#334155', radius: 0 }),
        defaultElementProps({ type: 'button', x: 24, y: 304, w: 342, h: 48, text: '✓ Aufgabe als erledigt markieren', fill: '#10b981', color: '#0f172a', radius: 12 }),
        defaultElementProps({ type: 'tabbar', x: 0, y: 780, w: 390, h: 64, text: '🧹 Putzplan   💸 Kasse   💬 WG', fill: '#0f172a', color: '#94a3b8', radius: 0 })
      ];
    }
    scr.elements = els;
    selectedId = null;
    saveProject();
    renderStudio();
  }

  function sanitizeFilename(name, fallback = 'export') {
    const clean = String(name || fallback).replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
    return clean || fallback;
  }

  function downloadBlob(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderElementSvg(el) {
    const fill = el.fill === 'transparent' ? 'none' : (el.fill || '#1e293b');
    const stroke = el.borderWidth > 0 && el.borderColor ? el.borderColor : (el.type === 'hotspot' ? '#22d3ee' : 'none');
    const strokeW = el.borderWidth > 0 ? el.borderWidth : (el.type === 'hotspot' ? 1 : 0);
    const dash = el.type === 'hotspot' ? ' stroke-dasharray="6 4"' : '';
    const opacity = (el.opacity ?? 100) / 100;
    const filterAttr = el.shadow ? ' filter="url(#mci-shadow)"' : '';
    const layerName = `${el.type || 'layer'} - ${String(el.text || el.id).replace(/\s+/g, ' ').slice(0, 28)}`;

    let shapeSvg = '';
    if (el.type === 'circle') {
      const cx = el.x + el.w / 2;
      const cy = el.y + el.h / 2;
      if (el.w === el.h) {
        shapeSvg = `<circle cx="${cx}" cy="${cy}" r="${el.w / 2}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${strokeW}"${dash} />`;
      } else {
        shapeSvg = `<ellipse cx="${cx}" cy="${cy}" rx="${el.w / 2}" ry="${el.h / 2}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${strokeW}"${dash} />`;
      }
    } else {
      shapeSvg = `<rect x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}" rx="${el.radius || 0}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${strokeW}"${dash} />`;
    }

    const align = el.textAlign || 'center';
    const textAnchor = align === 'left' ? 'start' : align === 'right' ? 'end' : 'middle';
    const tx = align === 'left' ? el.x + 8 : align === 'right' ? el.x + el.w - 8 : el.x + el.w / 2;
    const fontSize = el.fontSize || 13;
    const lineHeight = Math.round(fontSize * 1.3);
    const lines = String(el.text || '').split('\n');
    const startY = el.y + el.h / 2 - ((lines.length - 1) * lineHeight) / 2 + fontSize * 0.35;
    const tspans = lines.map((line, i) => `<tspan x="${tx}" dy="${i === 0 ? 0 : lineHeight}">${esc(line)}</tspan>`).join('');

    return `
      <g id="${esc(el.id)}" data-name="${esc(layerName)}" opacity="${opacity}"${filterAttr}>
        ${shapeSvg}
        <text x="${tx}" y="${startY}" fill="${esc(el.color || '#f8fafc')}" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="${el.bold === false ? '400' : '600'}" text-anchor="${textAnchor}">${tspans}</text>
      </g>`;
  }

  function buildSvgString(scr = currentScreen()) {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const items = scr.elements.filter(el => !el.hidden).map(renderElementSvg).join('');
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${dev.w}" height="${dev.h}" viewBox="0 0 ${dev.w} ${dev.h}">
  <defs>
    <filter id="mci-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000000" flood-opacity="0.45" />
    </filter>
    <clipPath id="mci-artboard-clip">
      <rect width="${dev.w}" height="${dev.h}" rx="20" />
    </clipPath>
  </defs>
  <g id="${esc(scr.id)}" data-name="${esc(scr.name)}" clip-path="url(#mci-artboard-clip)">
    <rect width="${dev.w}" height="${dev.h}" fill="#0b101b" rx="20" />
    ${items}
  </g>
</svg>`;
  }

  function exportSvg() {
    const fname = `${sanitizeFilename(currentScreen().name, 'screen')}.svg`;
    downloadBlob(fname, buildSvgString(), 'image/svg+xml;charset=utf-8');
    toast(`SVG exportiert: ${fname}`);
  }

  function exportAllSvg() {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const gap = 40;
    const topPad = 36;
    const totalW = project.screens.length * dev.w + Math.max(0, project.screens.length - 1) * gap;
    const totalH = dev.h + topPad;
    const clips = project.screens.map((_, i) => `
    <clipPath id="mci-clip-${i}">
      <rect width="${dev.w}" height="${dev.h}" rx="20" />
    </clipPath>`).join('');
    const artboards = project.screens.map((s, i) => {
      const ox = i * (dev.w + gap);
      const items = s.elements.filter(el => !el.hidden).map(renderElementSvg).join('');
      return `
  <g id="${esc(s.id)}" data-name="${esc(s.name)}" transform="translate(${ox}, ${topPad})">
    <text x="4" y="-12" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="14" font-weight="600">${esc(s.name)}</text>
    <g clip-path="url(#mci-clip-${i})">
      <rect width="${dev.w}" height="${dev.h}" fill="#0b101b" rx="20" />
      ${items}
    </g>
  </g>`;
    }).join('');
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">
  <defs>
    <filter id="mci-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000000" flood-opacity="0.45" />
    </filter>${clips}
  </defs>
  ${artboards}
</svg>`;
    downloadBlob('mci-alle-screens.svg', svg, 'image/svg+xml;charset=utf-8');
    toast(`Alle ${project.screens.length} Screens als SVG exportiert!`);
  }

  function drawScreenToCanvas2D(ctx, dev, scr) {
    ctx.fillStyle = '#0b101b';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, dev.w, dev.h, 20);
    else ctx.rect(0, 0, dev.w, dev.h);
    ctx.fill();

    scr.elements.filter(el => !el.hidden).forEach(el => {
      ctx.save();
      ctx.globalAlpha = (el.opacity ?? 100) / 100;
      if (el.shadow) {
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 8;
      }
      ctx.beginPath();
      if (el.type === 'circle') {
        ctx.ellipse(el.x + el.w / 2, el.y + el.h / 2, el.w / 2, el.h / 2, 0, 0, Math.PI * 2);
      } else if (ctx.roundRect) {
        ctx.roundRect(el.x, el.y, el.w, el.h, el.radius || 0);
      } else {
        ctx.rect(el.x, el.y, el.w, el.h);
      }
      if (el.fill && el.fill !== 'transparent') {
        ctx.fillStyle = el.fill;
        ctx.fill();
      }
      ctx.shadowColor = 'transparent';
      if ((el.borderWidth > 0 && el.borderColor) || el.type === 'hotspot') {
        ctx.strokeStyle = el.borderColor || '#22d3ee';
        ctx.lineWidth = el.borderWidth || 1;
        if (el.type === 'hotspot') ctx.setLineDash([6, 4]);
        ctx.stroke();
      }
      ctx.fillStyle = el.color || '#f8fafc';
      const fs = el.fontSize || 13;
      ctx.font = `${el.bold === false ? '400' : '600'} ${fs}px system-ui, sans-serif`;
      const align = el.textAlign || 'center';
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      const tx = align === 'left' ? el.x + 8 : align === 'right' ? el.x + el.w - 8 : el.x + el.w / 2;
      const lines = String(el.text || '').split('\n');
      const lh = fs * 1.3;
      const sy = el.y + el.h / 2 - ((lines.length - 1) * lh) / 2;
      lines.forEach((line, i) => ctx.fillText(line, tx, sy + i * lh));
      ctx.restore();
    });
  }

  function exportPng() {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const scr = currentScreen();
    const dpr = 2;
    const fname = `${sanitizeFilename(scr.name, 'screen')}.png`;
    const svg = buildSvgString(scr);
    const img = new Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const finalizeCanvas = (canvas) => {
      canvas.toBlob(pngBlob => {
        if (!pngBlob) {
          toast('PNG-Export fehlgeschlagen.');
          return;
        }
        const pUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = pUrl;
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(pUrl), 1000);
        toast(`PNG (2x Retina) exportiert: ${fname}`);
      }, 'image/png');
    };

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = dev.w * dpr;
      canvas.height = dev.h * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.drawImage(img, 0, 0, dev.w, dev.h);
      URL.revokeObjectURL(url);
      finalizeCanvas(canvas);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement('canvas');
      canvas.width = dev.w * dpr;
      canvas.height = dev.h * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      drawScreenToCanvas2D(ctx, dev, scr);
      finalizeCanvas(canvas);
    };

    img.src = url;
  }

  function exportHtml() {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const switcher = project.screens.map((s, idx) =>
      `<button type="button" class="nav-btn${idx === project.activeScreenIdx ? ' active' : ''}" data-scr-btn="${esc(s.id)}" onclick="showScreenById('${esc(s.id)}')">${esc(s.name)}</button>`
    ).join('');

    const frames = project.screens.map((s, idx) => {
      const items = s.elements.filter(el => !el.hidden).map(el => {
        const justify = el.textAlign === 'left' ? 'flex-start' : el.textAlign === 'right' ? 'flex-end' : 'center';
        const linkAttr = el.targetScreen ? ` onclick="showScreenById('${esc(el.targetScreen)}')" data-link="1" title="→ ${esc(project.screens.find(x => x.id === el.targetScreen)?.name || '')}"` : '';
        return `
      <div${linkAttr} style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px;background:${esc(el.fill)};color:${esc(el.color)};border-radius:${el.radius}px;opacity:${(el.opacity ?? 100) / 100};display:flex;align-items:center;justify-content:${justify};font-family:system-ui,-apple-system,sans-serif;font-size:${el.fontSize || 13}px;font-weight:${el.bold === false ? '400' : '600'};padding:4px 8px;text-align:${el.textAlign || 'center'};white-space:pre-wrap;box-sizing:border-box;${el.borderWidth ? `border:${el.borderWidth}px solid ${esc(el.borderColor || '#475569')};` : ''}${el.shadow ? 'box-shadow:0 10px 25px rgba(0,0,0,0.45);' : ''}${el.targetScreen ? 'cursor:pointer;' : ''}">${esc(el.text)}</div>`;
      }).join('');
      return `
    <div id="scr-${esc(s.id)}" class="screen-frame" style="display:${idx === project.activeScreenIdx ? 'block' : 'none'};position:relative;width:${dev.w}px;height:${dev.h}px;background:#0b101b;border-radius:20px;overflow:hidden;border:1px solid #1e293b;box-shadow:0 24px 60px rgba(0,0,0,0.6);">${items}
    </div>`;
    }).join('');

    const html = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(currentScreen().name)} — Interaktiver Prototyp</title>
  <style>
    body { margin:0; min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:flex-start; gap:16px; padding:20px; background:#090d16; color:#e2e8f0; font-family:system-ui,-apple-system,sans-serif; box-sizing:border-box; }
    .topbar { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; padding:8px 12px; background:#0f172a; border:1px solid #1e293b; border-radius:12px; }
    .nav-btn { background:transparent; color:#94a3b8; border:1px solid #334155; border-radius:8px; padding:6px 12px; font-size:12px; font-weight:600; cursor:pointer; }
    .nav-btn.active { background:rgba(34,211,238,0.15); color:#22d3ee; border-color:rgba(34,211,238,0.6); }
    [data-link="1"]:hover { outline:2px solid rgba(34,211,238,0.7); outline-offset:1px; }
  </style>
</head>
<body>
  <div class="topbar">${switcher}</div>
  ${frames}
  <script>
    function showScreenById(id) {
      document.querySelectorAll('.screen-frame').forEach(f => f.style.display = 'none');
      var target = document.getElementById('scr-' + id);
      if (target) target.style.display = 'block';
      document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-scr-btn') === id);
      });
    }
  </script>
</body>
</html>`;
    const fname = `${sanitizeFilename(currentScreen().name, 'prototyp')}_prototyp.html`;
    downloadBlob(fname, html, 'text/html;charset=utf-8');
    toast(`Interaktiver HTML-Prototyp exportiert (${project.screens.length} Screens)`);
  }

  function exportJson() {
    const payload = {
      format: 'studyhub-mci-studio',
      version: 2,
      exportedAt: new Date().toISOString(),
      device: project.device,
      activeScreenIdx: project.activeScreenIdx,
      screens: project.screens
    };
    downloadBlob('mci-wireframe-projekt.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    toast('Design-Paket (v2 JSON) exportiert!');
  }

  function exportCssTokens() {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const colors = new Set();
    const radii = new Set();
    const fonts = new Set();
    project.screens.forEach(s => s.elements.forEach(el => {
      if (el.fill && el.fill !== 'transparent') colors.add(el.fill);
      if (el.color) colors.add(el.color);
      if (el.borderColor) colors.add(el.borderColor);
      if (typeof el.radius === 'number') radii.add(el.radius);
      if (el.fontSize) fonts.add(el.fontSize);
    }));
    const lines = [
      '/* StudyHub MCI Studio — Design Tokens */',
      ':root {',
      `  --mci-canvas-bg: #0b101b;`,
      `  --mci-device-w: ${dev.w}px;`,
      `  --mci-device-h: ${dev.h}px;`,
      ...[...colors].map((c, i) => `  --mci-color-${i + 1}: ${c};`),
      ...[...radii].sort((a, b) => a - b).map(r => `  --mci-radius-${r}: ${r}px;`),
      ...[...fonts].sort((a, b) => a - b).map(f => `  --mci-font-${f}: ${f}px;`),
      '}'
    ].join('\n');
    downloadBlob('mci-design-tokens.css', lines, 'text/css;charset=utf-8');
    toast('CSS Design Tokens exportiert!');
  }

  function parseHexColor(hex) {
    if (!hex || typeof hex !== 'string') return null;
    const clean = hex.trim().replace('#', '');
    if (clean.length === 3) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16)
      ];
    }
    if (clean.length === 6 && /^[0-9a-fA-F]{6}$/.test(clean)) {
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16)
      ];
    }
    return null;
  }

  function getContrastRatio(fgHex, bgHex) {
    const fg = parseHexColor(fgHex);
    const bg = parseHexColor(bgHex === 'transparent' || !bgHex ? '#0b101b' : bgHex) || [11, 16, 27];
    if (!fg) return null;
    const lum = ([r, g, b]) => {
      const [rs, gs, bs] = [r, g, b].map(v => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };
    const l1 = lum(fg);
    const l2 = lum(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function renderResizeHandles(el) {
    const handles = [
      ['nw', '-4px', '-4px', 'auto', 'auto', 'nwse-resize'],
      ['n', 'calc(50% - 4px)', '-4px', 'auto', 'auto', 'ns-resize'],
      ['ne', 'auto', '-4px', '-4px', 'auto', 'nesw-resize'],
      ['e', 'auto', 'calc(50% - 4px)', '-4px', 'auto', 'ew-resize'],
      ['se', 'auto', 'auto', '-4px', '-4px', 'nwse-resize'],
      ['s', 'calc(50% - 4px)', 'auto', 'auto', '-4px', 'ns-resize'],
      ['sw', '-4px', 'auto', 'auto', '-4px', 'nesw-resize'],
      ['w', '-4px', 'calc(50% - 4px)', 'auto', 'auto', 'ew-resize']
    ];
    return handles.map(([dir, left, top, right, bottom, cursor]) =>
      `<span data-mci-resize="${el.id}" data-dir="${dir}" style="position:absolute;left:${left};top:${top};right:${right};bottom:${bottom};width:8px;height:8px;background:#22d3ee;border:1px solid #0f172a;border-radius:2px;cursor:${cursor};z-index:10;"></span>`
    ).join('');
  }

  function renderStudio() {
    const root = document.getElementById(hostContainerId);
    if (!root) return;

    const dev = DEVICES[project.device] || DEVICES.iphone;
    const scr = currentScreen();
    const sel = findElement(selectedId);
    const gridBg = showGrid && !playMode
      ? 'background-image: radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px); background-size: 8px 8px;'
      : '';

    root.innerHTML = `
      <div class="rounded-2xl border overflow-hidden flex flex-col" style="background: var(--bg-surface, #0f172a); border-color: var(--border, rgba(148,163,184,0.2)); min-height: 760px;">
        <!-- Top Mode Tabs & Live-Raum / Teilen Bar -->
        <div class="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2" style="border-color: var(--border, rgba(148,163,184,0.2));">
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" data-mci-tab="figcraft" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${activeTab === 'figcraft' ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'}">
              🎨 FigCraft Live (figcraft.net)
            </button>
            <button type="button" data-mci-tab="offline" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${activeTab === 'offline' ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'}">
              📐 Offline MCI Wireframe &amp; Prototyp-Studio
            </button>
          </div>
          <!-- Live-Raum / Teilen Bar -->
          <div id="mci-collab-bar" class="flex items-center gap-2 flex-wrap">
            ${currentRoom ? `
              <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-ide-cyan/15 text-ide-cyan border border-ide-cyan/50" title="Aktiver Live-Raum">
                Raum: ${esc(currentRoom)}
              </span>
              <button type="button" id="mci-collab-copy" class="px-2.5 py-1 rounded-lg text-xs font-semibold border border-ide-border bg-ide-bg text-ide-text hover:text-white hover:border-ide-cyan/50 transition">
                📋 Link kopieren
              </button>
              <div id="mci-collab-presence" class="flex items-center gap-1.5 flex-wrap">
                ${renderPresenceHtml()}
              </div>
              <button type="button" id="mci-collab-leave" class="px-2.5 py-1 rounded-lg text-xs font-semibold border border-red-500/40 bg-red-500/10 text-red-300 hover:bg-red-500/20 transition">
                Raum verlassen
              </button>
            ` : `
              <button type="button" id="mci-collab-create" class="px-3 py-1.5 rounded-xl text-xs font-bold border border-ide-cyan/50 bg-ide-cyan/15 text-ide-cyan hover:bg-ide-cyan/25 transition">
                🔗 Live-Raum erstellen
              </button>
              <div class="flex items-center gap-1">
                <input id="mci-collab-join-input" type="text" maxlength="24" placeholder="Raum-Code (z.B. MCI-4K9P)" class="px-2.5 py-1 rounded-lg text-xs font-mono uppercase bg-ide-bg border border-ide-border text-ide-text placeholder:text-ide-muted focus:outline-none focus:border-ide-cyan/60 w-44" />
                <button type="button" id="mci-collab-join-btn" class="px-2.5 py-1 rounded-lg text-xs font-semibold border border-ide-border bg-ide-bg text-ide-text hover:text-white hover:border-ide-cyan/50 transition">
                  Beitreten
                </button>
              </div>
            `}
          </div>
        </div>

        ${activeTab === 'figcraft' ? `
          <!-- TAB 1: FIGCRAFT LIVE -->
          <div id="mci-figcraft-wrap" class="flex flex-col flex-1 ${figcraftFullscreen ? 'fixed inset-0 z-50 bg-slate-950' : ''}">
            <div class="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 bg-ide-bg/50" style="border-color: var(--border, rgba(148,163,184,0.2));">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">● Upstream Live · storytold/figcraft</span>
                <button type="button" id="mci-figcraft-reload" class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-ide-border bg-ide-bg text-ide-text hover:text-white hover:border-ide-cyan/50 transition">↻ Neu laden</button>
                <button type="button" id="mci-figcraft-fullscreen" class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-ide-border bg-ide-bg text-ide-text hover:text-white hover:border-ide-cyan/50 transition">${figcraftFullscreen ? '✕ Vollbild beenden' : '⛶ Vollbild'}</button>
                <a href="https://figcraft.net" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-ide-cyan text-slate-950 hover:opacity-90 transition">In neuem Tab öffnen (figcraft.net) ↗</a>
                <a href="https://github.com/storytold/figcraft/releases" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-ide-border text-ide-text hover:text-white transition">Desktop-App (.exe) &amp; .fig Export (GitHub Releases) ↗</a>
              </div>
            </div>
            <div class="px-4 py-2 text-xs bg-cyan-500/10 border-b text-cyan-200 flex flex-wrap items-center justify-between gap-2" style="border-color: var(--border, rgba(148,163,184,0.2));">
              <span><strong>Info:</strong> FigCraft unterstützt <code>.figcraft</code> + <code>.fig</code> Import/Export und basiert auf ArtCrafts reinem Rust-WASM-Build. Falls die Einbettung im Browser blockiert ist (z.B. X-Frame-Options / Tracking-Schutz), öffne <a href="https://figcraft.net" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ide-cyan">figcraft.net im neuen Tab ↗</a> oder nutze das <strong>Offline MCI Wireframe &amp; Prototyp-Studio</strong> (inkl. Live-Raum Zusammenarbeit).</span>
            </div>
            <iframe id="mci-figcraft-iframe" src="https://figcraft.net" title="FigCraft Live" class="w-full flex-1 border-0 bg-slate-950" style="min-height: ${figcraftFullscreen ? 'calc(100vh - 96px)' : '620px'};" allow="clipboard-read; clipboard-write; fullscreen" allowfullscreen></iframe>
          </div>
        ` : `
          <!-- TAB 2: OFFLINE STUDIO -->
          <div class="flex flex-col flex-1">
            <!-- Toolbar -->
            <div class="px-3 py-2 border-b flex flex-wrap items-center justify-between gap-2 bg-ide-bg/50" style="border-color: var(--border, rgba(148,163,184,0.2));">
              <div class="flex flex-wrap items-center gap-1.5">
                ${Object.entries(DEVICES).map(([k, d]) => `
                  <button type="button" data-mci-device="${k}" class="px-2 py-1 rounded-lg text-[11px] font-semibold border ${project.device === k ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'border-ide-border text-ide-muted hover:text-white'}">${d.label}</button>
                `).join('')}
                <span class="mx-0.5 text-ide-border">|</span>
                <button type="button" id="mci-undo" title="Rückgängig (Ctrl+Z)" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white ${!undoStack.length ? 'opacity-40' : ''}">↶</button>
                <button type="button" id="mci-redo" title="Wiederholen (Ctrl+Y)" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white ${!redoStack.length ? 'opacity-40' : ''}">↷</button>
                <button type="button" id="mci-zoom-out" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">−</button>
                <span class="text-[11px] font-mono text-ide-muted px-1">${Math.round(zoom * 100)}%</span>
                <button type="button" id="mci-zoom-in" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">+</button>
                <button type="button" id="mci-snap-toggle" class="px-2 py-1 rounded-lg text-[11px] border ${snapToGrid ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'border-ide-border text-ide-muted'}">🧲 8px</button>
                <button type="button" id="mci-grid-toggle" class="px-2 py-1 rounded-lg text-[11px] border ${showGrid ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'border-ide-border text-ide-muted'}">⊞ Grid</button>
                <button type="button" id="mci-flows-toggle" class="px-2 py-1 rounded-lg text-[11px] border ${showFlows ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'border-ide-border text-ide-muted'}" title="Prototyp-Flows anzeigen">🔀 Flows</button>
                <button type="button" id="mci-play-toggle" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border ${playMode ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60' : 'border-ide-border text-ide-text hover:text-white'}">
                  ${playMode ? '⏹ Bearbeiten' : '▶ Vorschau'}
                </button>
                <button type="button" id="mci-gemini-btn" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border border-fuchsia-500/50 bg-fuchsia-500/15 text-fuchsia-300 hover:bg-fuchsia-500/25 transition">✨ Gemini</button>
              </div>
              <div class="flex flex-wrap items-center gap-1">
                <button type="button" id="mci-exp-svg" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">SVG</button>
                <button type="button" id="mci-exp-all-svg" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white" title="Alle Screens als Multi-Artboard SVG">Alle Screens (.svg)</button>
                <button type="button" id="mci-exp-png" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">PNG</button>
                <button type="button" id="mci-exp-html" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">HTML</button>
                <button type="button" id="mci-exp-json" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">JSON</button>
                <button type="button" id="mci-exp-css" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">CSS Tokens</button>
                <label class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white cursor-pointer">
                  Import<input id="mci-imp-json" type="file" accept=".json,.svg,application/json,image/svg+xml" class="hidden" />
                </label>
              </div>
            </div>

            <!-- Screens & Templates Bar -->
            <div class="px-3 py-1.5 border-b flex flex-wrap items-center justify-between gap-2" style="border-color: var(--border, rgba(148,163,184,0.2));">
              <div class="flex items-center gap-1.5 overflow-x-auto">
                ${project.screens.map((s, idx) => `
                  <button type="button" data-mci-screen="${idx}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border shrink-0 ${idx === project.activeScreenIdx ? 'bg-ide-cyan/15 text-ide-cyan border-ide-cyan/50' : 'border-ide-border text-ide-muted hover:text-white'}">${esc(s.name)}</button>
                `).join('')}
                <button type="button" id="mci-add-screen" class="px-2.5 py-1 rounded-lg text-[11px] border border-dashed border-ide-border text-ide-muted hover:text-white shrink-0">+ Screen</button>
              </div>
              <div class="flex items-center gap-1 flex-wrap">
                <span class="text-[10px] uppercase tracking-wider text-ide-muted mr-1">Templates:</span>
                ${['Login-Screen', 'Dashboard', 'KaLi-App Liste', 'WGFlow Putzplan'].map(tpl => `
                  <button type="button" data-mci-tpl="${tpl}" class="px-2 py-0.5 rounded-md text-[10px] border border-ide-border text-ide-muted hover:text-white hover:border-ide-cyan/50 transition">${tpl}</button>
                `).join('')}
              </div>
            </div>

            <!-- Main Workspace: Left Palette & Layers + Center Canvas + Right Inspector -->
            <div class="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
              <!-- Left Sidebar: Components + Layers -->
              <div class="lg:col-span-3 p-2.5 border-b lg:border-b-0 lg:border-r flex flex-col gap-3 overflow-y-auto max-h-[720px]" style="border-color: var(--border, rgba(148,163,184,0.2));">
                <div>
                  <div class="text-[11px] font-bold uppercase tracking-wider text-ide-muted mb-1.5">Komponenten</div>
                  <div class="grid grid-cols-2 gap-1">
                    ${[
                      ['card', '▭ Card'],
                      ['button', '🔘 Button'],
                      ['text', 'T Text'],
                      ['input', '⌨ Input'],
                      ['image', '🖼 Bild'],
                      ['circle', '◯ Icon'],
                      ['navbar', '▬ Navbar'],
                      ['tabbar', '▁ Tab Bar'],
                      ['searchbar', '🔍 Suche'],
                      ['toggle', '🎚 Toggle'],
                      ['badge', '🏷 Badge'],
                      ['checkbox', '☑ Check'],
                      ['divider', '― Divider'],
                      ['hotspot', '🔗 Hotspot']
                    ].map(([t, lbl]) => `
                      <button type="button" data-mci-add="${t}" class="text-left px-2 py-1 rounded-lg text-[11px] border border-ide-border hover:border-ide-cyan/60 text-ide-text transition truncate">${lbl}</button>
                    `).join('')}
                  </div>
                </div>

                <div class="border-t pt-2.5 flex-1" style="border-color: var(--border, rgba(148,163,184,0.2));">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-ide-muted mb-1.5">Ebenen (${scr.elements.length})</div>
                  <div class="space-y-1">
                    ${[...scr.elements].reverse().map(el => `
                      <div data-layer-sel="${el.id}" class="flex items-center justify-between gap-1 px-2 py-1 rounded-lg text-[11px] border cursor-pointer ${el.id === selectedId ? 'bg-ide-cyan/15 border-ide-cyan/50 text-ide-cyan' : 'border-ide-border/60 text-ide-text hover:border-ide-border'}">
                        <span class="truncate flex-1">${esc(el.text || el.type)}</span>
                        <button type="button" data-layer-eye="${el.id}" title="Sichtbarkeit" class="px-1 opacity-75 hover:opacity-100">${el.hidden ? '🙈' : '👁'}</button>
                        <button type="button" data-layer-lock="${el.id}" title="Sperren" class="px-1 opacity-75 hover:opacity-100">${el.locked ? '🔒' : '🔓'}</button>
                        <button type="button" data-layer-up="${el.id}" title="Nach oben" class="px-1 opacity-75 hover:opacity-100">↑</button>
                        <button type="button" data-layer-down="${el.id}" title="Nach unten" class="px-1 opacity-75 hover:opacity-100">↓</button>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>

              <!-- Center Canvas -->
              <div class="lg:col-span-6 p-4 overflow-auto flex items-start justify-center bg-slate-950/70">
                <div style="transform: scale(${zoom}); transform-origin: top center; transition: transform 0.1s ease;">
                  <div id="mci-canvas" class="relative shrink-0 shadow-2xl border border-slate-700 overflow-hidden select-none" style="width:${dev.w}px; height:${dev.h}px; background-color:#0b101b; border-radius:20px; ${gridBg}">
                    ${scr.elements.filter(el => !el.hidden).map(el => {
                      const isSel = !playMode && el.id === selectedId;
                      const bWidth = el.borderWidth || (el.type === 'hotspot' && !playMode ? 1 : 0);
                      const bColor = el.borderColor || (el.type === 'hotspot' ? '#22d3ee' : '#475569');
                      const bStyle = el.type === 'hotspot' && !playMode ? 'dashed' : 'solid';
                      const borderCss = isSel
                        ? '2px solid #22d3ee'
                        : (bWidth > 0 ? `${bWidth}px ${bStyle} ${bColor}` : 'none');
                      const justify = el.textAlign === 'left' ? 'flex-start' : el.textAlign === 'right' ? 'flex-end' : 'center';
                      return `
                        <div data-mci-el="${el.id}" style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px;background:${esc(el.fill)};color:${esc(el.color)};border-radius:${el.radius}px;border:${borderCss};opacity:${(el.opacity ?? 100) / 100};box-shadow:${el.shadow ? '0 10px 25px rgba(0,0,0,0.45)' : 'none'};display:flex;align-items:center;justify-content:${justify};font-size:${el.fontSize || 13}px;font-weight:${el.bold === false ? '400' : '600'};cursor:${playMode ? (el.targetScreen ? 'pointer' : 'default') : (el.locked ? 'not-allowed' : 'move')};padding:4px 8px;text-align:${el.textAlign || 'center'};box-sizing:border-box;white-space:pre-wrap;">
                          ${esc(el.text)}
                          ${isSel && !el.locked ? renderResizeHandles(el) : ''}
                        </div>
                      `;
                    }).join('')}
                    ${showFlows && !playMode ? `
                      <svg width="${dev.w}" height="${dev.h}" style="position:absolute;inset:0;pointer-events:none;z-index:20;">
                        <defs>
                          <marker id="mci-flow-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                            <path d="M0,1 L7,4 L0,7 Z" fill="#22d3ee" />
                          </marker>
                        </defs>
                        ${scr.elements.filter(el => !el.hidden && el.targetScreen).map(el => {
                          const targetScr = project.screens.find(s => s.id === el.targetScreen);
                          const label = targetScr ? targetScr.name : el.targetScreen;
                          const sx = el.x + el.w;
                          const sy = el.y + el.h / 2;
                          const ex = Math.min(dev.w - 12, sx + 44);
                          const ey = Math.max(16, sy - 18);
                          return `
                            <path d="M${sx},${sy} C${sx + 24},${sy} ${ex - 20},${ey} ${ex},${ey}" fill="none" stroke="#22d3ee" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#mci-flow-arrow)" />
                            <rect x="${Math.max(4, Math.min(dev.w - 110, el.x + 4))}" y="${Math.max(4, el.y - 20)}" width="106" height="16" rx="4" fill="#0f172a" stroke="#22d3ee" stroke-width="1" />
                            <text x="${Math.max(8, Math.min(dev.w - 106, el.x + 8))}" y="${Math.max(15, el.y - 9)}" fill="#22d3ee" font-family="system-ui,sans-serif" font-size="10" font-weight="600">→ ${esc(label.slice(0, 14))}</text>
                          `;
                        }).join('')}
                      </svg>
                    ` : ''}
                  </div>
                </div>
              </div>

              <!-- Right Inspector -->
              <div class="lg:col-span-3 p-3 border-t lg:border-t-0 lg:border-l space-y-2 text-xs overflow-y-auto max-h-[720px]" style="border-color: var(--border, rgba(148,163,184,0.2));">
                <div class="text-[11px] font-bold uppercase tracking-wider text-ide-muted">Inspector</div>
                ${sel ? (() => {
                  const ratio = getContrastRatio(sel.color, sel.fill);
                  const ratioStr = ratio ? ratio.toFixed(1) : '—';
                  const wcagBadge = !ratio ? '—' : ratio >= 7 ? `${ratioStr}:1 · AAA ✅` : ratio >= 4.5 ? `${ratioStr}:1 · AA ✅` : ratio >= 3 ? `${ratioStr}:1 · AA+ ⚠️` : `${ratioStr}:1 · Fail ❌`;
                  const wcagCls = !ratio ? 'text-ide-muted' : ratio >= 4.5 ? 'text-emerald-300' : ratio >= 3 ? 'text-amber-300' : 'text-red-400';
                  const swatches = ['#0f172a', '#1e293b', '#334155', '#22d3ee', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#f8fafc', 'transparent'];
                  return `
                  <div class="flex flex-wrap gap-1 pb-1 border-b border-ide-border/50" title="Ausrichtung & Ebenen">
                    <button type="button" data-mci-align="left" title="Links ausrichten" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">⇤</button>
                    <button type="button" data-mci-align="centerH" title="Horizontal zentrieren" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">↔</button>
                    <button type="button" data-mci-align="right" title="Rechts ausrichten" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">⇥</button>
                    <button type="button" data-mci-align="top" title="Oben ausrichten" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">⤒</button>
                    <button type="button" data-mci-align="centerV" title="Vertikal zentrieren" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">↕</button>
                    <button type="button" data-mci-align="bottom" title="Unten ausrichten" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">⤓</button>
                    <button type="button" data-mci-order="forward" title="Ebene nach vorn" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">▲</button>
                    <button type="button" data-mci-order="backward" title="Ebene nach hinten" class="px-1.5 py-0.5 rounded border border-ide-border hover:text-white">▼</button>
                  </div>
                  <div class="grid grid-cols-2 gap-1.5">
                    <label class="block">X <input data-insp="x" type="number" value="${sel.x}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                    <label class="block">Y <input data-insp="y" type="number" value="${sel.y}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                    <label class="block">W <input data-insp="w" type="number" value="${sel.w}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                    <label class="block">H <input data-insp="h" type="number" value="${sel.h}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  </div>
                  <label class="block">Text <input data-insp="text" type="text" value="${esc(sel.text)}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  <div class="grid grid-cols-2 gap-1.5">
                    <label class="block">Fill <input data-insp="fill" type="text" value="${esc(sel.fill)}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border font-mono" /></label>
                    <label class="block">Textfarbe <input data-insp="color" type="text" value="${esc(sel.color)}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border font-mono" /></label>
                  </div>
                  <div class="flex flex-wrap items-center gap-1">
                    ${swatches.map(sw => `<button type="button" data-mci-swatch="${sw}" title="Fill: ${sw}" class="w-4 h-4 rounded border border-slate-500/60" style="background:${sw === 'transparent' ? 'repeating-conic-gradient(#334155 0% 25%, #0f172a 0% 50%) 50%/8px 8px' : sw};"></button>`).join('')}
                    <span class="ml-auto text-[10px] font-mono ${wcagCls}" title="WCAG 2.1 Kontrast">${wcagBadge}</span>
                  </div>
                  <div class="grid grid-cols-2 gap-1.5">
                    <label class="block">Border Farbe <input data-insp="borderColor" type="text" value="${esc(sel.borderColor || '')}" placeholder="#475569" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border font-mono" /></label>
                    <label class="block">Border (px) <input data-insp="borderWidth" type="number" min="0" max="20" value="${sel.borderWidth || 0}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  </div>
                  <div class="grid grid-cols-2 gap-1.5">
                    <label class="block">Radius (px) <input data-insp="radius" type="number" min="0" value="${sel.radius}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                    <label class="block">Font (px) <input data-insp="fontSize" type="number" min="8" max="72" value="${sel.fontSize || 13}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  </div>
                  <div class="grid grid-cols-2 gap-1.5">
                    <label class="block">Ausrichtung
                      <select data-insp="textAlign" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border">
                        <option value="left" ${sel.textAlign === 'left' ? 'selected' : ''}>Links</option>
                        <option value="center" ${!sel.textAlign || sel.textAlign === 'center' ? 'selected' : ''}>Zentriert</option>
                        <option value="right" ${sel.textAlign === 'right' ? 'selected' : ''}>Rechts</option>
                      </select>
                    </label>
                    <label class="block">Deckkraft (%) <input data-insp="opacity" type="number" min="0" max="100" value="${sel.opacity ?? 100}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  </div>
                  <div class="flex items-center gap-3 pt-1">
                    <label class="flex items-center gap-1.5 cursor-pointer"><input data-insp-chk="bold" type="checkbox" ${sel.bold !== false ? 'checked' : ''} /> Fett</label>
                    <label class="flex items-center gap-1.5 cursor-pointer"><input data-insp-chk="shadow" type="checkbox" ${sel.shadow ? 'checked' : ''} /> Schatten</label>
                  </div>
                  <label class="block">Ziel-Screen (Prototyp)
                    <select data-insp="targetScreen" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border">
                      <option value="">— Kein Link —</option>
                      ${project.screens.map(s => `<option value="${s.id}" ${sel.targetScreen === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                    </select>
                  </label>
                  <div class="grid grid-cols-2 gap-1.5 pt-1">
                    <button type="button" id="mci-el-dup" class="px-2 py-1 rounded border border-ide-border hover:text-white">Duplizieren</button>
                    <button type="button" id="mci-el-del" class="px-2 py-1 rounded border border-red-500/40 text-red-300 hover:bg-red-500/15">Löschen</button>
                  </div>
                `; })() : `<div class="text-ide-muted text-xs">Wähle ein Element auf dem Canvas oder in der Ebenen-Liste aus.</div>`}
              </div>
            </div>
          </div>
        `}
      </div>
    `;

    bindEvents(root);
  }

  function bindEvents(root) {
    root.querySelectorAll('[data-mci-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.mciTab;
        if (activeTab !== 'figcraft' && figcraftFullscreen) {
          figcraftFullscreen = false;
          if (document.fullscreenElement) {
            document.exitFullscreen?.().catch(() => {});
          }
        }
        renderStudio();
      });
    });

    // Live-Raum / Teilen Bar events
    root.querySelector('#mci-collab-create')?.addEventListener('click', () => {
      createRoom();
    });
    const joinInput = root.querySelector('#mci-collab-join-input');
    const doJoin = () => {
      if (!joinInput) return;
      joinRoom(joinInput.value);
    };
    root.querySelector('#mci-collab-join-btn')?.addEventListener('click', doJoin);
    joinInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doJoin();
      }
    });
    root.querySelector('#mci-collab-copy')?.addEventListener('click', copyShareLink);
    root.querySelector('#mci-collab-leave')?.addEventListener('click', () => leaveRoom());

    // Tab 1: FigCraft Live controls
    if (activeTab === 'figcraft') {
      root.querySelector('#mci-figcraft-reload')?.addEventListener('click', () => {
        const iframe = root.querySelector('#mci-figcraft-iframe');
        if (iframe) {
          iframe.src = 'https://figcraft.net';
          toast('FigCraft wird neu geladen…');
        }
      });
      root.querySelector('#mci-figcraft-fullscreen')?.addEventListener('click', () => {
        const wrap = root.querySelector('#mci-figcraft-wrap');
        if (!wrap) return;
        if (document.fullscreenElement === wrap) {
          document.exitFullscreen?.().catch(() => {
            figcraftFullscreen = false;
            renderStudio();
          });
        } else if (!figcraftFullscreen && wrap.requestFullscreen) {
          wrap.requestFullscreen().then(() => {
            figcraftFullscreen = true;
            const btn = root.querySelector('#mci-figcraft-fullscreen');
            if (btn) btn.textContent = '✕ Vollbild beenden';
          }).catch(() => {
            figcraftFullscreen = true;
            renderStudio();
          });
        } else {
          figcraftFullscreen = !figcraftFullscreen;
          renderStudio();
        }
      });
      return;
    }

    if (activeTab !== 'offline') return;

    root.querySelectorAll('[data-mci-device]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushHistory();
        project.device = btn.dataset.mciDevice;
        saveProject();
        renderStudio();
      });
    });

    root.querySelector('#mci-undo')?.addEventListener('click', undo);
    root.querySelector('#mci-redo')?.addEventListener('click', redo);
    root.querySelector('#mci-zoom-out')?.addEventListener('click', () => {
      zoom = Math.max(0.5, Math.round((zoom - 0.1) * 10) / 10);
      renderStudio();
    });
    root.querySelector('#mci-zoom-in')?.addEventListener('click', () => {
      zoom = Math.min(1.5, Math.round((zoom + 0.1) * 10) / 10);
      renderStudio();
    });
    root.querySelector('#mci-snap-toggle')?.addEventListener('click', () => {
      snapToGrid = !snapToGrid;
      renderStudio();
    });
    root.querySelector('#mci-grid-toggle')?.addEventListener('click', () => {
      showGrid = !showGrid;
      renderStudio();
    });
    root.querySelector('#mci-play-toggle')?.addEventListener('click', () => {
      playMode = !playMode;
      if (playMode) selectedId = null;
      renderStudio();
    });
    root.querySelector('#mci-gemini-btn')?.addEventListener('click', () => {
      window.GeminiBridge?.open('studio');
    });

    root.querySelectorAll('[data-mci-screen]').forEach(btn => {
      btn.addEventListener('click', () => {
        project.activeScreenIdx = Number(btn.dataset.mciScreen) || 0;
        selectedId = null;
        saveProject();
        renderStudio();
      });
    });

    root.querySelector('#mci-add-screen')?.addEventListener('click', () => {
      pushHistory();
      const idx = project.screens.length + 1;
      project.screens.push({ id: uid('scr'), name: `Screen ${idx}`, elements: [] });
      project.activeScreenIdx = project.screens.length - 1;
      selectedId = null;
      saveProject();
      renderStudio();
    });

    root.querySelectorAll('[data-mci-tpl]').forEach(btn => {
      btn.addEventListener('click', () => applyTemplate(btn.dataset.mciTpl));
    });

    root.querySelectorAll('[data-mci-add]').forEach(btn => {
      btn.addEventListener('click', () => addElement(btn.dataset.mciAdd));
    });

    // Layers panel
    root.querySelectorAll('[data-layer-sel]').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        selectedId = row.dataset.layerSel;
        renderStudio();
      });
    });
    root.querySelectorAll('[data-layer-eye]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = findElement(btn.dataset.layerEye);
        if (!el) return;
        pushHistory();
        el.hidden = !el.hidden;
        saveProject();
        renderStudio();
      });
    });
    root.querySelectorAll('[data-layer-lock]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = findElement(btn.dataset.layerLock);
        if (!el) return;
        pushHistory();
        el.locked = !el.locked;
        saveProject();
        renderStudio();
      });
    });
    root.querySelectorAll('[data-layer-up]').forEach(btn => {
      btn.addEventListener('click', () => {
        const els = currentScreen().elements;
        const idx = els.findIndex(e => e.id === btn.dataset.layerUp);
        if (idx >= 0 && idx < els.length - 1) {
          pushHistory();
          [els[idx], els[idx + 1]] = [els[idx + 1], els[idx]];
          saveProject();
          renderStudio();
        }
      });
    });
    root.querySelectorAll('[data-layer-down]').forEach(btn => {
      btn.addEventListener('click', () => {
        const els = currentScreen().elements;
        const idx = els.findIndex(e => e.id === btn.dataset.layerDown);
        if (idx > 0) {
          pushHistory();
          [els[idx], els[idx - 1]] = [els[idx - 1], els[idx]];
          saveProject();
          renderStudio();
        }
      });
    });

    root.querySelector('#mci-flows-toggle')?.addEventListener('click', () => {
      showFlows = !showFlows;
      renderStudio();
    });
    root.querySelector('#mci-exp-svg')?.addEventListener('click', exportSvg);
    root.querySelector('#mci-exp-all-svg')?.addEventListener('click', exportAllSvg);
    root.querySelector('#mci-exp-png')?.addEventListener('click', exportPng);
    root.querySelector('#mci-exp-html')?.addEventListener('click', exportHtml);
    root.querySelector('#mci-exp-json')?.addEventListener('click', exportJson);
    root.querySelector('#mci-exp-css')?.addEventListener('click', exportCssTokens);

    root.querySelectorAll('[data-mci-align]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = findElement(selectedId);
        if (!el || el.locked) return;
        const dev = DEVICES[project.device] || DEVICES.iphone;
        pushHistory();
        const mode = btn.dataset.mciAlign;
        if (mode === 'left') el.x = 0;
        if (mode === 'centerH') el.x = Math.round((dev.w - el.w) / 2);
        if (mode === 'right') el.x = Math.max(0, dev.w - el.w);
        if (mode === 'top') el.y = 0;
        if (mode === 'centerV') el.y = Math.round((dev.h - el.h) / 2);
        if (mode === 'bottom') el.y = Math.max(0, dev.h - el.h);
        saveProject();
        renderStudio();
      });
    });

    root.querySelectorAll('[data-mci-order]').forEach(btn => {
      btn.addEventListener('click', () => {
        const els = currentScreen().elements;
        const idx = els.findIndex(e => e.id === selectedId);
        if (idx < 0) return;
        const dir = btn.dataset.mciOrder;
        if (dir === 'forward' && idx < els.length - 1) {
          pushHistory();
          [els[idx], els[idx + 1]] = [els[idx + 1], els[idx]];
        } else if (dir === 'backward' && idx > 0) {
          pushHistory();
          [els[idx], els[idx - 1]] = [els[idx - 1], els[idx]];
        } else {
          return;
        }
        saveProject();
        renderStudio();
      });
    });

    root.querySelectorAll('[data-mci-swatch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = findElement(selectedId);
        if (!el || el.locked) return;
        pushHistory();
        el.fill = btn.dataset.mciSwatch;
        saveProject();
        renderStudio();
      });
    });

    root.querySelector('#mci-imp-json')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const raw = String(reader.result || '');
        if (file.name.toLowerCase().endsWith('.svg') || raw.trim().startsWith('<')) {
          try {
            const doc = new DOMParser().parseFromString(raw, 'image/svg+xml');
            if (doc.querySelector('parsererror')) {
              toast('Ungültige SVG-Datei.');
              return;
            }
            const imported = [];
            doc.querySelectorAll('rect').forEach((r, i) => {
              const w = parseFloat(r.getAttribute('width') || '0');
              const h = parseFloat(r.getAttribute('height') || '0');
              if (w <= 0 || h <= 0) return;
              imported.push(defaultElementProps({
                id: uid('svg'),
                type: 'card',
                x: Math.round(parseFloat(r.getAttribute('x') || '0')),
                y: Math.round(parseFloat(r.getAttribute('y') || '0')),
                w: Math.round(w),
                h: Math.round(h),
                radius: Math.round(parseFloat(r.getAttribute('rx') || '8')),
                fill: r.getAttribute('fill') === 'none' ? 'transparent' : (r.getAttribute('fill') || '#1e293b'),
                text: `Rect ${i + 1}`
              }));
            });
            doc.querySelectorAll('text').forEach((t) => {
              const txt = (t.textContent || '').trim();
              if (!txt) return;
              imported.push(defaultElementProps({
                id: uid('svg'),
                type: 'text',
                x: Math.round(parseFloat(t.getAttribute('x') || '24')),
                y: Math.round(parseFloat(t.getAttribute('y') || '24')),
                w: 220,
                h: 32,
                fill: 'transparent',
                color: t.getAttribute('fill') || '#f8fafc',
                fontSize: Math.round(parseFloat(t.getAttribute('font-size') || '14')),
                text: txt
              }));
            });
            if (!imported.length) {
              toast('Keine <rect>- oder <text>-Elemente in SVG gefunden.');
              return;
            }
            pushHistory();
            const scr = { id: uid('scr'), name: sanitizeFilename(file.name.replace(/\.svg$/i, ''), 'SVG Import'), elements: imported };
            project.screens.push(scr);
            project.activeScreenIdx = project.screens.length - 1;
            selectedId = null;
            saveProject();
            renderStudio();
            toast(`SVG importiert: ${imported.length} Elemente`);
          } catch (err) {
            toast('SVG-Import fehlgeschlagen.');
          }
          return;
        }

        try {
          const parsed = JSON.parse(raw);
          if (!parsed || !Array.isArray(parsed.screens) || parsed.screens.length === 0) {
            toast('Ungültiges Projekt-Format: "screens" fehlt.');
            return;
          }
          const normalizedScreens = parsed.screens.map((s, idx) => ({
            id: s.id || uid('scr'),
            name: s.name || `Screen ${idx + 1}`,
            elements: Array.isArray(s.elements) ? s.elements.map(el => defaultElementProps(el)) : []
          }));
          pushHistory();
          project = {
            device: DEVICES[parsed.device] ? parsed.device : 'iphone',
            activeScreenIdx: Math.min(Math.max(0, parsed.activeScreenIdx || 0), normalizedScreens.length - 1),
            screens: normalizedScreens
          };
          selectedId = null;
          saveProject();
          renderStudio();
          toast(`Projekt importiert (${parsed.version === 2 ? 'v2' : 'v1'}, ${normalizedScreens.length} Screens)`);
        } catch (err) {
          toast('Ungültige JSON-Datei.');
        }
      };
      reader.readAsText(file);
    });

    // Canvas interaction
    const canvas = root.querySelector('#mci-canvas');
    if (canvas) {
      canvas.addEventListener('mousedown', (e) => {
        const resizeHandle = e.target.closest('[data-mci-resize]');
        if (resizeHandle && !playMode) {
          e.stopPropagation();
          const el = findElement(resizeHandle.dataset.mciResize);
          if (!el || el.locked) return;
          pushHistory();
          dragState = {
            mode: 'resize',
            dir: resizeHandle.dataset.dir || 'se',
            el,
            startX: e.clientX,
            startY: e.clientY,
            origX: el.x,
            origY: el.y,
            origW: el.w,
            origH: el.h,
            moved: false
          };
          return;
        }
        const elNode = e.target.closest('[data-mci-el]');
        if (!elNode) {
          if (!playMode && selectedId) {
            selectedId = null;
            renderStudio();
          }
          return;
        }
        const el = findElement(elNode.dataset.mciEl);
        if (!el) return;

        if (playMode) {
          if (el.targetScreen) {
            const targetIdx = project.screens.findIndex(s => s.id === el.targetScreen);
            if (targetIdx >= 0) {
              project.activeScreenIdx = targetIdx;
              renderStudio();
            }
          }
          return;
        }

        selectedId = el.id;
        if (!el.locked) {
          pushHistory();
          dragState = { mode: 'move', el, startX: e.clientX, startY: e.clientY, origX: el.x, origY: el.y, moved: false };
        }
        renderStudio();
      });
    }

    // Inspector inputs
    root.querySelectorAll('[data-insp]').forEach(inp => {
      inp.addEventListener('input', () => {
        const el = findElement(selectedId);
        if (!el) return;
        const key = inp.dataset.insp;
        const selStart = typeof inp.selectionStart === 'number' ? inp.selectionStart : null;
        const selEnd = typeof inp.selectionEnd === 'number' ? inp.selectionEnd : null;
        el[key] = ['x', 'y', 'w', 'h', 'radius', 'borderWidth', 'fontSize', 'opacity'].includes(key)
          ? Number(inp.value) || 0
          : inp.value;
        saveProject();
        renderStudio();
        const nextRoot = document.getElementById(hostContainerId);
        const nextInp = nextRoot && nextRoot.querySelector(`[data-insp="${key}"]`);
        if (nextInp) {
          nextInp.focus();
          if (selStart !== null && typeof nextInp.setSelectionRange === 'function') {
            try { nextInp.setSelectionRange(selStart, selEnd ?? selStart); } catch (_) {}
          }
        }
      });
    });

    root.querySelectorAll('[data-insp-chk]').forEach(chk => {
      chk.addEventListener('change', () => {
        const el = findElement(selectedId);
        if (!el) return;
        pushHistory();
        el[chk.dataset.inspChk] = chk.checked;
        saveProject();
        renderStudio();
      });
    });

    root.querySelector('#mci-el-del')?.addEventListener('click', () => {
      if (!selectedId) return;
      pushHistory();
      const scr = currentScreen();
      scr.elements = scr.elements.filter(e => e.id !== selectedId);
      selectedId = null;
      saveProject();
      renderStudio();
    });

    root.querySelector('#mci-el-dup')?.addEventListener('click', () => {
      const el = findElement(selectedId);
      if (!el) return;
      pushHistory();
      const copy = { ...el, id: uid('el'), x: el.x + 16, y: el.y + 16 };
      currentScreen().elements.push(copy);
      selectedId = copy.id;
      saveProject();
      renderStudio();
    });
  }

  window.addEventListener('mousemove', (e) => {
    if (!dragState) return;
    const dx = (e.clientX - dragState.startX) / zoom;
    const dy = (e.clientY - dragState.startY) / zoom;
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) dragState.moved = true;
    const el = dragState.el;
    if (dragState.mode === 'move') {
      el.x = Math.max(0, snap(dragState.origX + dx));
      el.y = Math.max(0, snap(dragState.origY + dy));
    } else if (dragState.mode === 'resize') {
      const dir = dragState.dir;
      let newX = dragState.origX;
      let newY = dragState.origY;
      let newW = dragState.origW;
      let newH = dragState.origH;
      if (dir.includes('e')) newW = Math.max(16, snap(dragState.origW + dx));
      if (dir.includes('s')) newH = Math.max(4, snap(dragState.origH + dy));
      if (dir.includes('w')) {
        const d = snap(dx);
        newW = Math.max(16, dragState.origW - d);
        newX = dragState.origX + (dragState.origW - newW);
      }
      if (dir.includes('n')) {
        const d = snap(dy);
        newH = Math.max(4, dragState.origH - d);
        newY = dragState.origY + (dragState.origH - newH);
      }
      el.x = Math.max(0, newX);
      el.y = Math.max(0, newY);
      el.w = newW;
      el.h = newH;
    }
    const node = document.querySelector(`[data-mci-el="${el.id}"]`);
    if (node) {
      node.style.left = `${el.x}px`;
      node.style.top = `${el.y}px`;
      node.style.width = `${el.w}px`;
      node.style.height = `${el.h}px`;
    }
  });

  window.addEventListener('mouseup', () => {
    if (dragState) {
      const didMove = dragState.moved;
      dragState = null;
      if (didMove) {
        saveProject();
      } else if (undoStack.length) {
        undoStack.pop();
      }
      if (pendingRemoteState) {
        const queued = pendingRemoteState;
        pendingRemoteState = null;
        if (!applyRemoteState(queued, true)) {
          renderStudio();
        }
      } else {
        renderStudio();
      }
    }
  });

  window.addEventListener('keydown', (e) => {
    if (activeTab !== 'offline' || playMode) return;
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
    const root = document.getElementById(hostContainerId);
    if (!root || root.offsetParent === null) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && selectedId) {
      const el = findElement(selectedId);
      if (el) {
        clipboardEl = { ...el };
        toast('Element kopiert');
      }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && clipboardEl) {
      e.preventDefault();
      pushHistory();
      const copy = { ...clipboardEl, id: uid('el'), x: clipboardEl.x + 16, y: clipboardEl.y + 16 };
      currentScreen().elements.push(copy);
      selectedId = copy.id;
      saveProject();
      renderStudio();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      redo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd' && selectedId) {
      e.preventDefault();
      const el = findElement(selectedId);
      if (el) {
        pushHistory();
        const copy = { ...el, id: uid('el'), x: el.x + 16, y: el.y + 16 };
        currentScreen().elements.push(copy);
        selectedId = copy.id;
        saveProject();
        renderStudio();
      }
      return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
      e.preventDefault();
      pushHistory();
      const scr = currentScreen();
      scr.elements = scr.elements.filter(el => el.id !== selectedId);
      selectedId = null;
      saveProject();
      renderStudio();
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) && selectedId) {
      const el = findElement(selectedId);
      if (!el || el.locked) return;
      e.preventDefault();
      const step = e.shiftKey ? 8 : 1;
      if (e.key === 'ArrowUp') el.y = Math.max(0, el.y - step);
      if (e.key === 'ArrowDown') el.y += step;
      if (e.key === 'ArrowLeft') el.x = Math.max(0, el.x - step);
      if (e.key === 'ArrowRight') el.x += step;
      saveProject();
      renderStudio();
    }
  });

  function getStudioContext() {
    const scr = currentScreen();
    return {
      device: project.device,
      activeScreenIdx: project.activeScreenIdx,
      activeScreen: { id: scr.id, name: scr.name, elementCount: scr.elements.length },
      screens: project.screens.map(s => ({ id: s.id, name: s.name, elementCount: s.elements.length })),
      elements: scr.elements
    };
  }

  function applyAiActions(actions) {
    if (!Array.isArray(actions)) return { applied: 0 };
    pushHistory();
    let applied = 0;
    for (const act of actions) {
      if (!act || !act.type) continue;
      if (act.type === 'addScreen') {
        const scr = { id: uid('scr'), name: act.name || `Screen ${project.screens.length + 1}`, elements: [] };
        project.screens.push(scr);
        project.activeScreenIdx = project.screens.length - 1;
        applied++;
      } else if (act.type === 'addElement') {
        const scr = currentScreen();
        const d = COMPONENT_DEFAULTS[act.elementType || 'card'] || COMPONENT_DEFAULTS.card;
        scr.elements.push(defaultElementProps({ ...d, type: act.elementType || 'card', ...(act.props || {}) }));
        applied++;
      } else if (act.type === 'updateElement') {
        const scr = currentScreen();
        const el = scr.elements.find(e => e.id === act.id) || scr.elements[scr.elements.length - 1];
        if (el && act.props) {
          Object.assign(el, act.props);
          applied++;
        }
      } else if (act.type === 'deleteElement') {
        const scr = currentScreen();
        scr.elements = scr.elements.filter(e => e.id !== act.id);
        if (selectedId === act.id) selectedId = null;
        applied++;
      } else if (act.type === 'applyTemplate') {
        applyTemplate(act.template || 'Dashboard');
        applied++;
      } else if (act.type === 'applyTheme') {
        const accent = act.accent || '#ec4899';
        const secondary = act.secondary || '#22d3ee';
        currentScreen().elements.forEach(el => {
          if (el.type === 'button' || el.type === 'badge' || el.type === 'toggle') el.fill = accent;
          if (el.type === 'hotspot') { el.color = secondary; el.borderColor = secondary; }
        });
        applied++;
      }
    }
    saveProject();
    renderStudio();
    return { applied };
  }

  function render(containerId) {
    hostContainerId = containerId;
    renderStudio();
  }

  window.MciFigmaStudio = {
    render,
    getStudioContext,
    applyAiActions,
    createRoom,
    joinRoom,
    leaveRoom
  };
})();
