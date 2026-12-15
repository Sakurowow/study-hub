/* =========================================================================
   CORE/SOCIAL-HUB.JS — LIVE PRESENCE, PROFILKARTEN & COMMUNITY VIEW
   - Live Presence: 30s Heartbeat, visibilitychange, pagehide Beacon, 90s Stale
   - Online-Bar (#online-bar) & Clickable User Profile Card Modal
   - Community View (#view-community):
     1) Schwarzes Brett (Kategorien, Pin, Replies, Reactions, Suche/Filter)
     2) Private Nachrichten (AES-256-GCM 1:1 DMs, Unread-Badges)
     3) Gruppen-Chats (Create/Join/Leave, Fach-Tag, AES-256-GCM)
     4) Kommiliton:innen Directory
   ========================================================================= */

(function (global) {
  'use strict';

  var HEARTBEAT_MS = 30000;
  var STALE_MS = 90000;
  var STALE_SWEEP_MS = 15000;

  var BOARD_CATEGORIES = ['Alle', 'Allgemein', 'Lerngruppe', 'Klausur-Tipps', 'Frage', 'Material'];
  var BOARD_REACTIONS = ['👍', '🔥', '💡', '❤️'];

  var presenceMap = {};      // userKey -> presence entry
  var directoryMap = {};     // userKey -> directory entry
  var boardMap = {};         // postId -> post
  var groupsMap = {};        // groupId -> group
  var dmInboxMap = {};       // threadId -> inbox meta
  var activeDmThreadData = null;

  var unsubPresence = null;
  var unsubDirectory = null;
  var unsubBoard = null;
  var unsubGroups = null;
  var unsubInbox = null;
  var unsubActiveDm = null;

  var heartbeatTimer = null;
  var staleSweepTimer = null;
  var lifecycleBound = false;
  var startedForUserKey = null;

  // Community UI state
  var activeCommTab = 'board'; // 'board' | 'dm' | 'groups' | 'directory'
  var boardCategoryFilter = 'Alle';
  var boardSearchQuery = '';
  var boardShowCreate = false;
  var editingPostId = null;
  var expandedReplies = {}; // postId -> boolean

  var activeDmPeerKey = null;
  var activeDmThreadKey = null;
  var dmDecryptedCache = new Map(); // msgId -> plaintext

  var activeGroupId = null;
  var groupKeyCache = new Map(); // groupId -> CryptoKey
  var groupDecryptedCache = new Map(); // msgId -> plaintext
  var groupShowCreate = false;

  var dirSearchQuery = '';
  var dirOnlineOnly = false;

  function escHtml(str) {
    if (typeof global.escapeHtml === 'function') return global.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasCloud() {
    return typeof global.CloudSync !== 'undefined' && global.CloudSync.isConfigured();
  }

  function getActiveUser() {
    if (typeof global.ProfileEngine === 'undefined' || !global.ProfileEngine.getActiveProfile) return null;
    return global.ProfileEngine.getActiveProfile();
  }

  function getMyKey() {
    var p = getActiveUser();
    if (!p) return null;
    if (p.userKey) return p.userKey;
    return hasCloud() ? global.CloudSync.userKeyFromName(p.name) : String(p.name || '').toLowerCase();
  }

  function getActiveSubjectInfo() {
    if (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.getActive) {
      var s = global.SubjectRegistry.getActive();
      if (s) return { id: s.id, shortName: s.shortName || s.name || s.id, name: s.name || s.id };
    }
    return { id: 'soop-java', shortName: 'SOOP', name: 'SOOP' };
  }

  function getSubjectDisplay(subjId) {
    if (!subjId) return 'Allgemein';
    if (typeof global.SubjectRegistry !== 'undefined') {
      var s = global.SubjectRegistry.getById ? global.SubjectRegistry.getById(subjId) : null;
      if (s) return s.shortName || s.name || subjId;
    }
    return String(subjId);
  }

  function getCurrentViewName() {
    try {
      var views = document.querySelectorAll('main > section[id^="view-"]:not(.hidden)');
      if (views && views.length > 0) {
        return views[0].id.replace(/^view-/, '');
      }
    } catch (_) {}
    return 'home';
  }

  function renderAvatar(av, sizeCls, color) {
    if (av && typeof global.StudyAvatars !== 'undefined' && global.StudyAvatars.render) {
      return global.StudyAvatars.render(av, sizeCls || 'w-8 h-8');
    }
    var col = color || '#3b82f6';
    return '<span class="inline-flex items-center justify-center ' + (sizeCls || 'w-8 h-8') + ' rounded-xl border text-sm font-bold shrink-0" style="background:' + escHtml(col) + '22; border-color:' + escHtml(col) + '55;">' + escHtml(av || '🎓') + '</span>';
  }

  function isEntryOnline(entry) {
    if (!entry || entry.online === false) return false;
    var last = Number(entry.lastSeen || 0);
    if (!last) return false;
    return (Date.now() - last) < STALE_MS;
  }

  function formatRelativeTime(ts) {
    var num = typeof ts === 'number' ? ts : Date.parse(ts || 0);
    if (!num || Number.isNaN(num)) return 'unbekannt';
    var diffSec = Math.max(0, Math.floor((Date.now() - num) / 1000));
    if (diffSec < 45) return 'gerade eben';
    if (diffSec < 3600) return 'vor ' + Math.floor(diffSec / 60) + ' Min.';
    if (diffSec < 86400) return 'vor ' + Math.floor(diffSec / 3600) + ' Std.';
    return new Date(num).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
  }

  function formatShortTime(ts) {
    var d = new Date(ts || Date.now());
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  }

  function buildMyPresencePayload(onlineFlag) {
    var p = getActiveUser();
    if (!p) return null;
    var uKey = getMyKey();
    var subj = getActiveSubjectInfo();
    var lvl = typeof global.ProfileEngine.computeBadgeLevel === 'function'
      ? Number(String(global.ProfileEngine.computeBadgeLevel(p)).replace(/\D+/g, '')) || 1
      : 1;
    var streak = typeof global.ProfileEngine.computeStreak === 'function'
      ? global.ProfileEngine.computeStreak(p)
      : 0;
    return {
      userKey: uKey,
      name: p.name,
      matrikelnummer: p.matrikelnummer || '',
      avatar: p.avatar || '',
      color: p.color || '#3b82f6',
      activeSubject: subj.id,
      activeView: getCurrentViewName(),
      level: lvl,
      streak: streak,
      lastSeen: Date.now(),
      online: onlineFlag !== false
    };
  }

  async function sendHeartbeat(onlineFlag) {
    var payload = buildMyPresencePayload(onlineFlag);
    if (!payload || !hasCloud()) return;
    presenceMap[payload.userKey] = payload;
    renderOnlineBar();
    try {
      await global.CloudSync.patchNode(global.CloudSync.presenceKey(), { [payload.userKey]: payload });
    } catch (_) {}
  }

  function sendOfflineBeacon() {
    var payload = buildMyPresencePayload(false);
    if (!payload || !hasCloud()) return;
    global.CloudSync.sendBeaconPatch(global.CloudSync.presenceKey(), { [payload.userKey]: payload });
  }

  function bindLifecycleListeners() {
    if (lifecycleBound) return;
    lifecycleBound = true;
    document.addEventListener('visibilitychange', function () {
      if (!getActiveUser()) return;
      if (!document.hidden) {
        sendHeartbeat(true);
      }
    });
    global.addEventListener('pagehide', sendOfflineBeacon);
    global.addEventListener('beforeunload', sendOfflineBeacon);
  }

  function getUnreadDmCount() {
    var total = 0;
    Object.keys(dmInboxMap || {}).forEach(function (k) {
      var item = dmInboxMap[k];
      if (item && Number(item.unreadCount) > 0) {
        total += Number(item.unreadCount);
      }
    });
    return total;
  }

  function updateCommunityBadges() {
    var unread = getUnreadDmCount();
    document.querySelectorAll('[data-sh-unread-badge]').forEach(function (el) {
      if (unread > 0) {
        el.textContent = unread > 99 ? '99+' : String(unread);
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
    var navBadge = document.getElementById('nav-community-badge');
    if (navBadge) {
      if (unread > 0) {
        navBadge.textContent = unread > 99 ? '99+' : String(unread);
        navBadge.classList.remove('hidden');
      } else {
        navBadge.classList.add('hidden');
      }
    }
  }

  function startSubscriptions() {
    if (!hasCloud()) return;
    var CS = global.CloudSync;
    var myKey = getMyKey();
    if (!myKey) return;

    if (!unsubPresence) {
      unsubPresence = CS.subscribe(CS.presenceKey(), function (data) {
        presenceMap = (data && typeof data === 'object') ? data : {};
        renderOnlineBar();
        refreshCommunityPartial('directory');
      });
    }
    if (!unsubDirectory) {
      unsubDirectory = CS.subscribe(CS.directoryKey(), function (data) {
        directoryMap = (data && typeof data === 'object') ? data : {};
        refreshCommunityPartial('directory');
        renderOnlineBar();
      });
    }
    if (!unsubInbox) {
      unsubInbox = CS.subscribe(CS.dmInboxKey(myKey), function (data) {
        dmInboxMap = (data && typeof data === 'object') ? data : {};
        updateCommunityBadges();
        renderOnlineBar();
        refreshCommunityPartial('dm-threads');
      });
    }
    if (!unsubBoard) {
      unsubBoard = CS.subscribe(CS.boardKey(), function (data) {
        boardMap = (data && typeof data === 'object') ? data : {};
        refreshCommunityPartial('board');
      });
    }
    if (!unsubGroups) {
      unsubGroups = CS.subscribe(CS.groupsKey(), function (data) {
        groupsMap = (data && typeof data === 'object') ? data : {};
        refreshCommunityPartial('groups');
      });
    }
  }

  function stopPresence() {
    if (startedForUserKey && hasCloud()) {
      sendOfflineBeacon();
    }
    startedForUserKey = null;
    if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
    if (staleSweepTimer) { clearInterval(staleSweepTimer); staleSweepTimer = null; }
    if (unsubPresence) { unsubPresence(); unsubPresence = null; }
    if (unsubDirectory) { unsubDirectory(); unsubDirectory = null; }
    if (unsubBoard) { unsubBoard(); unsubBoard = null; }
    if (unsubGroups) { unsubGroups(); unsubGroups = null; }
    if (unsubInbox) { unsubInbox(); unsubInbox = null; }
    if (unsubActiveDm) { unsubActiveDm(); unsubActiveDm = null; }
  }

  function startPresence() {
    var uKey = getMyKey();
    if (!uKey) return;
    if (startedForUserKey === uKey && heartbeatTimer) return;
    stopPresence();
    startedForUserKey = uKey;
    bindLifecycleListeners();
    startSubscriptions();
    sendHeartbeat(true);
    heartbeatTimer = setInterval(function () {
      if (!document.hidden && getActiveUser()) {
        sendHeartbeat(true);
      }
    }, HEARTBEAT_MS);
    staleSweepTimer = setInterval(function () {
      renderOnlineBar();
    }, STALE_SWEEP_MS);
  }

  function onProfileActivated(profile) {
    if (!profile) {
      stopPresence();
      return;
    }
    startPresence();
    renderOnlineBar();
  }

  // --- ONLINE BAR (#online-bar) ---
  function getOnlineUsersList() {
    var list = [];
    Object.keys(presenceMap || {}).forEach(function (k) {
      var entry = presenceMap[k];
      if (isEntryOnline(entry)) list.push(entry);
    });
    var myKey = getMyKey();
    list.sort(function (a, b) {
      if (a.userKey === myKey) return -1;
      if (b.userKey === myKey) return 1;
      return String(a.name || '').localeCompare(String(b.name || ''));
    });
    return list;
  }

  function renderOnlineBar(targetElOrId) {
    var el = typeof targetElOrId === 'string'
      ? document.getElementById(targetElOrId)
      : (targetElOrId || document.getElementById('online-bar'));
    if (!el) return;

    var user = getActiveUser();
    if (!user) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');

    var onlineUsers = getOnlineUsersList();
    var unread = getUnreadDmCount();
    var chipsHtml = onlineUsers.slice(0, 12).map(function (u) {
      var subjShort = getSubjectDisplay(u.activeSubject);
      return (
        '<button type="button" data-sh-user="' + escHtml(u.userKey) + '" class="online-chip cursor-pointer" title="' + escHtml(u.name + ' · ' + subjShort) + '">' +
          renderAvatar(u.avatar, 'w-5 h-5', u.color) +
          '<span class="font-medium truncate max-w-[96px]">' + escHtml(u.name) + '</span>' +
          '<span class="text-[10px] text-ide-muted hidden sm:inline">· ' + escHtml(subjShort) + '</span>' +
        '</button>'
      );
    }).join('');

    el.innerHTML =
      '<div class="flex items-center gap-1.5 shrink-0">' +
        '<span class="online-dot"></span>' +
        '<span class="text-xs font-semibold whitespace-nowrap">' + onlineUsers.length + ' online</span>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 flex-1 min-w-0 overflow-x-auto">' +
        chipsHtml +
      '</div>' +
      '<button type="button" id="sh-online-comm-btn" class="presence-pill shrink-0 cursor-pointer font-semibold">' +
        '<span>💬 Community</span>' +
        '<span data-sh-unread-badge class="' + (unread > 0 ? '' : 'hidden ') + 'px-1.5 py-0.5 rounded-full bg-ide-red text-white text-[10px] font-bold leading-none">' + unread + '</span>' +
      '</button>';

    el.querySelectorAll('[data-sh-user]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openUserProfile(btn.getAttribute('data-sh-user'));
      });
    });
    var commBtn = document.getElementById('sh-online-comm-btn');
    if (commBtn) {
      commBtn.addEventListener('click', function () {
        navigateToCommunity('board');
      });
    }
  }

  function navigateToCommunity(tab, peerKey) {
    if (tab) activeCommTab = tab;
    if (peerKey) activeDmPeerKey = peerKey;
    if (typeof global.switchMainView === 'function' && document.getElementById('view-community')) {
      global.switchMainView('community');
      renderCommunityView();
      if (peerKey && tab === 'dm') selectDmPeer(peerKey);
    } else {
      // Fallback modal if #view-community has not been mounted in DOM yet
      openCommunityFallbackModal();
      if (peerKey && tab === 'dm') selectDmPeer(peerKey);
    }
  }

  function openCommunityFallbackModal() {
    var root = ensureContainer('sh-community-modal-root');
    root.innerHTML =
      '<div class="fixed inset-0 z-[92] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">' +
        '<div class="w-full max-w-4xl max-h-[90dvh] bg-ide-surface border border-ide-border rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col overflow-hidden">' +
          '<div class="flex items-center justify-between mb-3 shrink-0">' +
            '<h2 class="text-base font-bold text-ide-text">💬 Community</h2>' +
            '<button type="button" id="sh-comm-modal-close" class="text-ide-muted hover:text-ide-text text-lg leading-none">✕</button>' +
          '</div>' +
          '<div id="sh-comm-fallback-body" class="flex-1 overflow-y-auto"></div>' +
        '</div>' +
      '</div>';
    document.getElementById('sh-comm-modal-close').addEventListener('click', function () {
      root.innerHTML = '';
    });
    renderCommunityView('sh-comm-fallback-body');
  }

  function ensureContainer(id) {
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      document.body.appendChild(el);
    }
    return el;
  }

  // --- CLICKABLE USER PROFILE CARD MODAL ---
  function resolveUserSummary(userKey) {
    var cleanKey = String(userKey || '').trim();
    var dir = directoryMap[cleanKey] || null;
    var pres = presenceMap[cleanKey] || null;
    var act = getActiveUser();
    var isSelf = act && getMyKey() === cleanKey;

    if (!dir && typeof global.ProfileEngine !== 'undefined' && global.ProfileEngine.getDirectoryCache) {
      var list = global.ProfileEngine.getDirectoryCache() || [];
      dir = list.find(function (d) { return d.userKey === cleanKey; }) || null;
    }

    var name = (pres && pres.name) || (dir && dir.name) || (isSelf && act.name) || cleanKey;
    var matrikel = (pres && pres.matrikelnummer) || (dir && dir.matrikelnummer) || (isSelf && act.matrikelnummer) || '';
    var avatar = (pres && pres.avatar) || (dir && dir.avatar) || (isSelf && act.avatar) || '';
    var color = (pres && pres.color) || (dir && dir.color) || (isSelf && act.color) || '#3b82f6';
    var level = (pres && pres.level) || (dir && dir.level) || (isSelf && Math.floor(global.ProfileEngine.computeProfileXp(act) / 200) + 1) || 1;
    var streak = (pres && pres.streak) || (dir && dir.streak) || (isSelf && global.ProfileEngine.computeStreak(act)) || 0;
    var activeSubject = (pres && pres.activeSubject) || (isSelf ? getActiveSubjectInfo().id : '');
    var statusText = (dir && dir.statusText) || (isSelf && act.statusText) || '';
    var online = isEntryOnline(pres);
    var lastSeen = pres && pres.lastSeen ? pres.lastSeen : (dir && dir.updatedAt ? Date.parse(dir.updatedAt) : null);

    return {
      userKey: cleanKey,
      name: name,
      matrikelnummer: matrikel,
      avatar: avatar,
      color: color,
      level: level,
      streak: streak,
      activeSubject: activeSubject,
      statusText: statusText,
      online: online,
      lastSeen: lastSeen,
      isSelf: Boolean(isSelf)
    };
  }

  async function openUserProfile(userKey) {
    if (!userKey) return;
    if (hasCloud() && !directoryMap[userKey]) {
      try {
        var dir = await global.CloudSync.getNode(global.CloudSync.directoryKey());
        if (dir && typeof dir === 'object') directoryMap = dir;
      } catch (_) {}
    }

    var u = resolveUserSummary(userKey);
    var root = ensureContainer('sh-profile-modal-root');

    var statusHtml = u.online
      ? '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ide-green/15 border border-ide-green/35 text-ide-green text-xs font-semibold"><span class="w-2 h-2 rounded-full bg-ide-green"></span>Online</span>'
      : '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ide-bg border border-ide-border text-ide-muted text-xs font-medium"><span class="w-2 h-2 rounded-full bg-ide-muted"></span>Offline' + (u.lastSeen ? ' · ' + escHtml(formatRelativeTime(u.lastSeen)) : '') + '</span>';

    root.innerHTML =
      '<div id="sh-user-card-backdrop" class="fixed inset-0 z-[96] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">' +
        '<div class="w-full max-w-sm bg-ide-surface border border-ide-border rounded-2xl p-6 shadow-2xl space-y-5">' +
          '<div class="flex items-start justify-between gap-3">' +
            '<div class="flex items-center gap-3.5 min-w-0">' +
              renderAvatar(u.avatar, 'w-14 h-14', u.color) +
              '<div class="min-w-0">' +
                '<h3 class="text-lg font-bold text-ide-text truncate">' + escHtml(u.name) + '</h3>' +
                '<div class="text-xs font-mono text-ide-muted">' +
                  (u.matrikelnummer ? 'Matr.-Nr. ' + escHtml(u.matrikelnummer) : '@' + escHtml(u.userKey)) +
                '</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" id="sh-user-card-close" class="text-ide-muted hover:text-ide-text text-lg leading-none shrink-0">✕</button>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            statusHtml +
            (u.activeSubject ? '<span class="px-2.5 py-0.5 rounded-full bg-ide-blue/15 border border-ide-blue/30 text-ide-blue text-xs font-semibold">📚 ' + escHtml(getSubjectDisplay(u.activeSubject)) + '</span>' : '') +
          '</div>' +
          (u.statusText ? '<div class="p-3 rounded-xl bg-ide-bg border border-ide-border text-xs text-ide-text italic">„' + escHtml(u.statusText) + '“</div>' : '') +
          '<div class="grid grid-cols-2 gap-2.5">' +
            '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border text-center">' +
              '<div class="text-base font-bold text-ide-cyan">Level ' + escHtml(u.level) + '</div>' +
              '<div class="text-[11px] text-ide-muted">Fortschritt</div>' +
            '</div>' +
            '<div class="p-3 rounded-xl bg-ide-bg/80 border border-ide-border text-center">' +
              '<div class="text-base font-bold text-ide-yellow">🔥 ' + escHtml(u.streak) + '</div>' +
              '<div class="text-[11px] text-ide-muted">Tage-Streak</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex gap-2">' +
            (u.isSelf
              ? '<button type="button" id="sh-edit-own-btn" class="flex-1 py-2.5 px-4 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-bold text-ide-text transition">⚙️ Eigenes Profil bearbeiten</button>'
              : '<button type="button" id="sh-send-dm-btn" class="flex-1 py-2.5 px-4 rounded-xl btn-cta text-xs font-bold transition">💬 Private Nachricht senden</button>') +
          '</div>' +
        '</div>' +
      '</div>';

    var closeModal = function () { root.innerHTML = ''; };
    document.getElementById('sh-user-card-close').addEventListener('click', closeModal);
    document.getElementById('sh-user-card-backdrop').addEventListener('click', function (ev) {
      if (ev.target && ev.target.id === 'sh-user-card-backdrop') closeModal();
    });
    var dmBtn = document.getElementById('sh-send-dm-btn');
    if (dmBtn) {
      dmBtn.addEventListener('click', function () {
        closeModal();
        navigateToCommunity('dm', u.userKey);
      });
    }
    var editBtn = document.getElementById('sh-edit-own-btn');
    if (editBtn) {
      editBtn.addEventListener('click', function () {
        closeModal();
        if (typeof global.ProfileEngine !== 'undefined' && global.ProfileEngine.openProfileModal) {
          global.ProfileEngine.openProfileModal('settings');
        }
      });
    }
  }

  // --- TAB 1: SCHWARZES BRETT (BOARD) ---
  function getSortedFilteredPosts() {
    var q = boardSearchQuery.trim().toLowerCase();
    var list = Object.keys(boardMap || {}).map(function (id) {
      var p = boardMap[id];
      if (!p || typeof p !== 'object' || !p.title) return null;
      return Object.assign({ id: id }, p);
    }).filter(Boolean);

    if (boardCategoryFilter !== 'Alle') {
      list = list.filter(function (p) { return p.category === boardCategoryFilter; });
    }
    if (q) {
      list = list.filter(function (p) {
        return String(p.title || '').toLowerCase().indexOf(q) !== -1 ||
          String(p.body || '').toLowerCase().indexOf(q) !== -1 ||
          String(p.authorName || '').toLowerCase().indexOf(q) !== -1;
      });
    }
    list.sort(function (a, b) {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
    return list;
  }

  var boardPendingImageData = '';

  function isSafeImageDataUrl(val) {
    return typeof val === 'string' && /^data:image\/[a-z0-9.+-]+;base64,/i.test(val);
  }

  function compressImageToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) {
        reject(new Error('Bitte eine Bilddatei auswählen.'));
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Bild konnte nicht gelesen werden.')); };
      reader.onload = function (ev) {
        var img = new Image();
        img.onerror = function () { reject(new Error('Ungültiges Bildformat.')); };
        img.onload = function () {
          var maxDim = 1280;
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          var dataUrl = canvas.toDataURL('image/jpeg', 0.78);
          var approxBytes = Math.round((dataUrl.length - (dataUrl.indexOf(',') + 1)) * 0.75);
          if (approxBytes > 450 * 1024) {
            reject(new Error('Bild ist nach Komprimierung größer als 450 KB.'));
            return;
          }
          resolve(dataUrl);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function openImageLightbox(src) {
    if (!isSafeImageDataUrl(src)) return;
    var existing = document.getElementById('sh-image-lightbox');
    if (existing) existing.remove();
    var overlay = document.createElement('div');
    overlay.id = 'sh-image-lightbox';
    overlay.className = 'fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4';
    overlay.innerHTML =
      '<button type="button" id="sh-lightbox-close" aria-label="Schließen" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-ide-surface/90 border border-ide-border text-ide-text text-lg font-bold flex items-center justify-center hover:bg-ide-elevated">×</button>' +
      '<img src="' + escHtml(src) + '" alt="Vollbild" class="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl" />';
    function close() {
      document.removeEventListener('keydown', onKey);
      overlay.remove();
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
    }
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.id === 'sh-lightbox-close') close();
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
  }

  async function createBoardPost(category, title, body, pinned, imageData) {
    var user = getActiveUser();
    if (!user || !hasCloud()) return;
    var postId = 'post_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var nowIso = new Date().toISOString();
    var payload = {
      id: postId,
      authorKey: getMyKey(),
      authorName: user.name,
      matrikelnummer: user.matrikelnummer || '',
      avatar: user.avatar || '',
      color: user.color || '#3b82f6',
      category: category || 'Allgemein',
      title: String(title || '').trim().slice(0, 120),
      body: String(body || '').trim().slice(0, 2000),
      pinned: Boolean(pinned),
      createdAt: nowIso,
      updatedAt: nowIso,
      reactions: {},
      replies: {}
    };
    if (isSafeImageDataUrl(imageData)) {
      payload.imageData = imageData;
    }
    boardMap[postId] = payload;
    refreshCommunityPartial('board');
    await global.CloudSync.patchNode(global.CloudSync.boardKey(), { [postId]: payload });
  }

  function formatDateSeparator(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var diffDays = Math.round((today.getTime() - target.getTime()) / 86400000);
    if (diffDays === 0) return 'Heute';
    if (diffDays === 1) return 'Gestern';
    var dd = String(d.getDate()).padStart(2, '0');
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    return dd + '.' + mm + '.' + d.getFullYear();
  }

  async function toggleBoardPin(postId) {
    var post = boardMap[postId];
    if (!post || !hasCloud()) return;
    var nextPinned = !post.pinned;
    post.pinned = nextPinned;
    refreshCommunityPartial('board');
    await global.CloudSync.patchNode(global.CloudSync.boardKey(), {
      [postId + '/pinned']: nextPinned,
      [postId + '/updatedAt']: new Date().toISOString()
    });
  }

  async function deleteBoardPost(postId) {
    var post = boardMap[postId];
    if (!post || post.authorKey !== getMyKey() || !hasCloud()) return;
    delete boardMap[postId];
    refreshCommunityPartial('board');
    await global.CloudSync.patchNode(global.CloudSync.boardKey(), { [postId]: null });
  }

  async function updateBoardPost(postId, newTitle, newBody) {
    var post = boardMap[postId];
    if (!post || post.authorKey !== getMyKey() || !hasCloud()) return;
    var title = String(newTitle || '').trim();
    var body = String(newBody || '').trim();
    if (!title || !body) return;
    var nowIso = new Date().toISOString();
    post.title = title;
    post.body = body;
    post.updatedAt = nowIso;
    editingPostId = null;
    refreshCommunityPartial('board');
    await global.CloudSync.patchNode(global.CloudSync.boardKey(), {
      [postId + '/title']: title,
      [postId + '/body']: body,
      [postId + '/updatedAt']: nowIso
    });
  }

  async function toggleBoardReaction(postId, emoji) {
    var post = boardMap[postId];
    var myKey = getMyKey();
    if (!post || !myKey || !hasCloud()) return;
    if (!post.reactions || typeof post.reactions !== 'object') post.reactions = {};
    var arr = Array.isArray(post.reactions[emoji]) ? post.reactions[emoji].slice() : [];
    var idx = arr.indexOf(myKey);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(myKey);
    post.reactions[emoji] = arr;
    refreshCommunityPartial('board');
    await global.CloudSync.patchNode(global.CloudSync.boardKey(), {
      [postId + '/reactions/' + emoji]: arr.length > 0 ? arr : null
    });
  }

  async function addBoardReply(postId, body) {
    var post = boardMap[postId];
    var user = getActiveUser();
    var clean = String(body || '').trim();
    if (!post || !user || !clean || !hasCloud()) return;
    var repId = 'rep_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
    var reply = {
      id: repId,
      authorKey: getMyKey(),
      authorName: user.name,
      matrikelnummer: user.matrikelnummer || '',
      body: clean.slice(0, 800),
      createdAt: new Date().toISOString()
    };
    if (!post.replies || typeof post.replies !== 'object') post.replies = {};
    post.replies[repId] = reply;
    expandedReplies[postId] = true;
    refreshCommunityPartial('board');
    await global.CloudSync.patchNode(global.CloudSync.boardKey(), {
      [postId + '/replies/' + repId]: reply,
      [postId + '/updatedAt']: new Date().toISOString()
    });
  }

  function renderBoardListHtml() {
    var posts = getSortedFilteredPosts();
    var myKey = getMyKey();
    if (posts.length === 0) {
      return '<div class="comm-card p-6 text-center text-xs text-ide-muted">Noch keine Beiträge in dieser Kategorie. Erstelle den ersten Beitrag!</div>';
    }
    return posts.map(function (p) {
      var isOwner = p.authorKey === myKey;
      var repliesObj = (p.replies && typeof p.replies === 'object') ? p.replies : {};
      var replies = Object.keys(repliesObj).map(function (rk) { return repliesObj[rk]; }).filter(Boolean);
      replies.sort(function (a, b) { return String(a.createdAt || '').localeCompare(String(b.createdAt || '')); });
      var isExpanded = Boolean(expandedReplies[p.id]);

      var reactionsHtml = BOARD_REACTIONS.map(function (em) {
        var users = (p.reactions && Array.isArray(p.reactions[em])) ? p.reactions[em] : [];
        var active = users.indexOf(myKey) !== -1;
        return '<button type="button" data-sh-react="' + escHtml(p.id) + '" data-sh-emoji="' + escHtml(em) + '" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] border transition ' +
          (active ? 'bg-ide-blue/20 border-ide-blue/50 text-ide-text font-semibold' : 'bg-ide-bg border-ide-border text-ide-muted hover:text-ide-text') + '">' +
          '<span>' + em + '</span>' +
          (users.length > 0 ? '<span class="font-mono">' + users.length + '</span>' : '') +
        '</button>';
      }).join('');

      var repliesHtml = isExpanded
        ? '<div class="mt-3 pt-3 border-t border-ide-border/70 space-y-2">' +
            (replies.length > 0
              ? replies.map(function (r) {
                  return '<div class="rounded-xl bg-ide-bg/80 border border-ide-border/70 px-3 py-2 text-xs space-y-1">' +
                    '<div class="flex items-center justify-between gap-2">' +
                      '<button type="button" data-sh-user="' + escHtml(r.authorKey) + '" class="font-semibold text-ide-text hover:text-ide-blue hover:underline text-left">' + escHtml(r.authorName) + '</button>' +
                      '<span class="text-[10px] text-ide-muted">' + escHtml(formatRelativeTime(r.createdAt)) + '</span>' +
                    '</div>' +
                    '<div class="text-ide-text/90 whitespace-pre-wrap break-words">' + escHtml(r.body) + '</div>' +
                  '</div>';
                }).join('')
              : '<div class="text-[11px] text-ide-muted">Noch keine Antworten.</div>') +
            '<form data-sh-reply-form="' + escHtml(p.id) + '" class="comm-composer pt-1">' +
              '<input type="text" required maxlength="800" placeholder="Antwort schreiben..." class="px-3 py-1.5 text-xs" />' +
              '<button type="submit" class="px-3 py-1.5 rounded-lg bg-ide-blue text-[#0d0f17] text-xs font-bold shrink-0">Antworten</button>' +
            '</form>' +
          '</div>'
        : '';

      return (
        '<article class="comm-card p-4 space-y-2.5">' +
          '<div class="flex items-start justify-between gap-2">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              '<button type="button" data-sh-user="' + escHtml(p.authorKey) + '" class="shrink-0">' + renderAvatar(p.avatar, 'w-9 h-9', p.color) + '</button>' +
              '<div class="min-w-0">' +
                '<div class="flex items-center gap-1.5 flex-wrap">' +
                  '<button type="button" data-sh-user="' + escHtml(p.authorKey) + '" class="text-xs font-bold text-ide-text hover:text-ide-blue hover:underline">' + escHtml(p.authorName) + '</button>' +
                  '<span class="text-[10px] text-ide-muted">· ' + escHtml(formatRelativeTime(p.createdAt)) + '</span>' +
                '</div>' +
                '<div class="flex items-center gap-1.5 mt-0.5 flex-wrap">' +
                  '<span class="px-2 py-0.5 rounded-md bg-ide-blue/15 border border-ide-blue/30 text-ide-blue text-[10px] font-semibold">' + escHtml(p.category) + '</span>' +
                  (p.pinned ? '<span class="px-2 py-0.5 rounded-md bg-ide-yellow/15 border border-ide-yellow/35 text-ide-yellow text-[10px] font-semibold">📌 Angepinnt</span>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-1 shrink-0">' +
              '<button type="button" data-sh-copy-post="' + escHtml(p.id) + '" title="Text kopieren" class="px-2 py-1 rounded-lg bg-ide-bg border border-ide-border text-[11px] text-ide-muted hover:text-ide-text">📋</button>' +
              (isOwner ? '<button type="button" data-sh-edit-post="' + escHtml(p.id) + '" title="Beitrag bearbeiten" class="px-2 py-1 rounded-lg bg-ide-bg border border-ide-border text-[11px] text-ide-muted hover:text-ide-blue">✎</button>' : '') +
              (isOwner ? '<button type="button" data-sh-pin="' + escHtml(p.id) + '" title="Anpinnen umschalten" class="px-2 py-1 rounded-lg bg-ide-bg border border-ide-border text-[11px] text-ide-muted hover:text-ide-yellow">📌</button>' : '') +
              (isOwner ? '<button type="button" data-sh-del-post="' + escHtml(p.id) + '" title="Beitrag löschen" class="px-2 py-1 rounded-lg bg-ide-bg border border-ide-border text-[11px] text-ide-muted hover:text-ide-red">✕</button>' : '') +
            '</div>' +
          '</div>' +
          (editingPostId === p.id
            ? '<form data-sh-edit-form="' + escHtml(p.id) + '" class="space-y-2 pt-1">' +
                '<input type="text" data-sh-edit-title="' + escHtml(p.id) + '" required maxlength="120" value="' + escHtml(p.title) + '" class="w-full px-3 py-1.5 rounded-xl bg-ide-bg border border-ide-border text-xs font-bold text-ide-text" />' +
                '<textarea data-sh-edit-body="' + escHtml(p.id) + '" rows="3" required maxlength="2000" class="w-full px-3 py-1.5 rounded-xl bg-ide-bg border border-ide-border text-xs text-ide-text">' + escHtml(p.body) + '</textarea>' +
                '<div class="flex items-center justify-end gap-2">' +
                  '<button type="button" data-sh-edit-cancel="' + escHtml(p.id) + '" class="px-3 py-1 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-muted hover:text-ide-text">Abbrechen</button>' +
                  '<button type="submit" class="px-3 py-1 rounded-lg btn-cta text-xs font-bold">Speichern</button>' +
                '</div>' +
              '</form>'
            : '<h4 class="text-sm font-bold text-ide-text">' + escHtml(p.title) + '</h4>' +
              '<p class="text-xs text-ide-text/90 leading-relaxed whitespace-pre-wrap break-words">' + escHtml(p.body) + '</p>') +
          (isSafeImageDataUrl(p.imageData)
            ? '<div class="pt-1"><img src="' + escHtml(p.imageData) + '" alt="Anhang" data-sh-lightbox="1" class="max-h-72 object-contain rounded-xl border border-ide-border cursor-zoom-in" /></div>'
            : '') +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
            '<div class="flex flex-wrap items-center gap-1.5">' + reactionsHtml + '</div>' +
            '<button type="button" data-sh-toggle-replies="' + escHtml(p.id) + '" class="text-[11px] font-semibold text-ide-muted hover:text-ide-text">' +
              '💬 ' + replies.length + (replies.length === 1 ? ' Antwort' : ' Antworten') + (isExpanded ? ' ▴' : ' ▾') +
            '</button>' +
          '</div>' +
          repliesHtml +
        '</article>'
      );
    }).join('');
  }

  function wireBoardListEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-sh-user]').forEach(function (el) {
      el.addEventListener('click', function () {
        openUserProfile(el.getAttribute('data-sh-user'));
      });
    });
    container.querySelectorAll('[data-sh-react]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleBoardReaction(btn.getAttribute('data-sh-react'), btn.getAttribute('data-sh-emoji'));
      });
    });
    container.querySelectorAll('[data-sh-copy-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-sh-copy-post');
        var post = boardMap[pid];
        if (!post) return;
        var text = (post.title ? post.title + '\n\n' : '') + (post.body || '');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            btn.textContent = '✓';
            setTimeout(function () { btn.textContent = '📋'; }, 1500);
          }).catch(function () {});
        }
      });
    });
    container.querySelectorAll('[data-sh-edit-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-sh-edit-post');
        editingPostId = editingPostId === pid ? null : pid;
        refreshCommunityPartial('board');
      });
    });
    container.querySelectorAll('[data-sh-edit-cancel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        editingPostId = null;
        refreshCommunityPartial('board');
      });
    });
    container.querySelectorAll('[data-sh-edit-form]').forEach(function (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        var pid = form.getAttribute('data-sh-edit-form');
        var tEl = form.querySelector('[data-sh-edit-title]');
        var bEl = form.querySelector('[data-sh-edit-body]');
        if (!tEl || !bEl) return;
        await updateBoardPost(pid, tEl.value, bEl.value);
      });
    });
    container.querySelectorAll('[data-sh-pin]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleBoardPin(btn.getAttribute('data-sh-pin'));
      });
    });
    container.querySelectorAll('[data-sh-del-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        deleteBoardPost(btn.getAttribute('data-sh-del-post'));
      });
    });
    container.querySelectorAll('img[data-sh-lightbox]').forEach(function (img) {
      img.addEventListener('click', function () {
        openImageLightbox(img.getAttribute('src'));
      });
    });
    container.querySelectorAll('[data-sh-toggle-replies]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-sh-toggle-replies');
        expandedReplies[pid] = !expandedReplies[pid];
        refreshCommunityPartial('board');
      });
    });
    container.querySelectorAll('[data-sh-reply-form]').forEach(function (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        var pid = form.getAttribute('data-sh-reply-form');
        var inp = form.querySelector('input');
        if (!inp || !inp.value.trim()) return;
        var val = inp.value;
        inp.value = '';
        await addBoardReply(pid, val);
      });
    });
  }

  // --- TAB 2: PRIVATE NACHRICHTEN (AES-256-GCM 1:1 DMs) ---
  async function selectDmPeer(peerKey) {
    if (!peerKey || !hasCloud()) return;
    var myKey = getMyKey();
    if (!myKey || peerKey === myKey) return;

    activeDmPeerKey = peerKey;
    var threadKey = global.CloudSync.dmKey(myKey, peerKey);
    var threadId = global.CloudSync.dmThreadId(myKey, peerKey);

    if (activeDmThreadKey !== threadKey) {
      if (unsubActiveDm) { unsubActiveDm(); unsubActiveDm = null; }
      activeDmThreadKey = threadKey;
      activeDmThreadData = null;
      unsubActiveDm = global.CloudSync.subscribe(threadKey, function (data) {
        activeDmThreadData = data;
        decryptAndPaintDmMessages();
      });
    }

    // Clear unread count in own inbox
    if (dmInboxMap[threadId] && dmInboxMap[threadId].unreadCount > 0) {
      dmInboxMap[threadId].unreadCount = 0;
      updateCommunityBadges();
      global.CloudSync.patchNode(global.CloudSync.dmInboxKey(myKey), {
        [threadId + '/unreadCount']: 0
      }).catch(function () {});
    }

    refreshCommunityPartial('dm-threads');
    decryptAndPaintDmMessages();
  }

  async function sendDmMessage(plaintext) {
    var clean = String(plaintext || '').trim();
    var user = getActiveUser();
    var myKey = getMyKey();
    if (!clean || !user || !myKey || !activeDmPeerKey || !hasCloud()) return;

    var CS = global.CloudSync;
    var threadId = CS.dmThreadId(myKey, activeDmPeerKey);
    var dmNodeKey = CS.dmKey(myKey, activeDmPeerKey);
    var participants = [CS.safeFirebaseKey(myKey), CS.safeFirebaseKey(activeDmPeerKey)].sort();
    var aesKey = await CS.deriveDmKey(myKey, activeDmPeerKey);
    var cipher = await CS.encryptAesGcm(aesKey, clean);
    var nowTs = Date.now();
    var msgId = 'dm_' + nowTs.toString(36) + '_' + Math.random().toString(36).slice(2, 6);

    var msgObj = {
      id: msgId,
      senderKey: myKey,
      senderName: user.name,
      ts: nowTs,
      iv: cipher.iv,
      ct: cipher.ct,
      alg: 'AES-256-GCM'
    };
    dmDecryptedCache.set(msgId, clean);

    await CS.patchNode(dmNodeKey, {
      threadId: threadId,
      participants: participants,
      updatedAt: nowTs,
      ['messages/' + msgId]: msgObj
    });

    var peer = resolveUserSummary(activeDmPeerKey);
    var myInboxEntry = {
      threadId: threadId,
      peerKey: activeDmPeerKey,
      peerName: peer.name,
      peerMatrikel: peer.matrikelnummer || '',
      lastTs: nowTs,
      lastSenderKey: myKey,
      unreadCount: 0
    };
    dmInboxMap[threadId] = myInboxEntry;
    await CS.patchNode(CS.dmInboxKey(myKey), { [threadId]: myInboxEntry });

    // Increment peer unread count safely
    var peerPrevUnread = 0;
    try {
      var peerInbox = await CS.getNode(CS.dmInboxKey(activeDmPeerKey));
      if (peerInbox && peerInbox[threadId]) {
        peerPrevUnread = Number(peerInbox[threadId].unreadCount) || 0;
      }
    } catch (_) {}
    await CS.patchNode(CS.dmInboxKey(activeDmPeerKey), {
      [threadId]: {
        threadId: threadId,
        peerKey: myKey,
        peerName: user.name,
        peerMatrikel: user.matrikelnummer || '',
        lastTs: nowTs,
        lastSenderKey: myKey,
        unreadCount: peerPrevUnread + 1
      }
    });
  }

  async function decryptAndPaintDmMessages() {
    var box = document.getElementById('sh-dm-messages');
    if (!box) return;
    if (!activeDmPeerKey) {
      box.innerHTML = '<div class="text-xs text-ide-muted text-center py-8">Wähle eine Unterhaltung links aus oder starte einen neuen verschlüsselten 1:1 Chat.</div>';
      return;
    }
    var myKey = getMyKey();
    var msgsObj = (activeDmThreadData && activeDmThreadData.messages) ? activeDmThreadData.messages : {};
    var msgs = Object.keys(msgsObj).map(function (id) { return msgsObj[id]; }).filter(Boolean);
    msgs.sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); });

    if (msgs.length === 0) {
      box.innerHTML = '<div class="text-xs text-ide-muted text-center py-8">🔒 Ende-zu-Ende-verschlüsselter Chat (AES-256-GCM). Schreibe die erste Nachricht!</div>';
      return;
    }

    var aesKey = await global.CloudSync.deriveDmKey(myKey, activeDmPeerKey);
    var htmlParts = [];
    var lastDateLabel = '';
    for (var i = 0; i < msgs.length; i++) {
      var m = msgs[i];
      var dateLabel = formatDateSeparator(m.ts);
      if (dateLabel && dateLabel !== lastDateLabel) {
        htmlParts.push('<div class="flex justify-center my-2"><span class="px-2.5 py-0.5 rounded-full bg-ide-bg border border-ide-border text-[10px] text-ide-muted font-medium">' + escHtml(dateLabel) + '</span></div>');
        lastDateLabel = dateLabel;
      }
      var text = dmDecryptedCache.get(m.id);
      if (text === undefined) {
        try {
          text = await global.CloudSync.decryptAesGcm(aesKey, m);
          dmDecryptedCache.set(m.id, text);
        } catch (_) {
          text = '[Entschlüsselung fehlgeschlagen]';
        }
      }
      var own = m.senderKey === myKey;
      htmlParts.push(
        '<div class="flex ' + (own ? 'justify-end' : 'justify-start') + '">' +
          '<div class="max-w-[82%] px-3 py-2 ' + (own ? 'comm-msg-own' : 'comm-msg-peer') + ' text-xs space-y-1">' +
            '<div class="flex items-center justify-between gap-3 text-[10px] text-ide-muted">' +
              '<span class="font-semibold">' + escHtml(own ? 'Du' : m.senderName) + '</span>' +
              '<span>' + escHtml(formatShortTime(m.ts)) + '</span>' +
            '</div>' +
            '<div class="text-ide-text whitespace-pre-wrap break-words">' + escHtml(text) + '</div>' +
          '</div>' +
        '</div>'
      );
    }
    box.innerHTML = htmlParts.join('');
    if (typeof box.scrollTo === 'function') {
      box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    } else {
      box.scrollTop = box.scrollHeight;
    }
  }

  function renderDmThreadsHtml() {
    var myKey = getMyKey();
    var threads = Object.keys(dmInboxMap || {}).map(function (k) { return dmInboxMap[k]; }).filter(Boolean);
    threads.sort(function (a, b) { return (Number(b.lastTs) || 0) - (Number(a.lastTs) || 0); });

    var knownPeers = new Set();
    var threadsHtml = threads.map(function (t) {
      knownPeers.add(t.peerKey);
      var peer = resolveUserSummary(t.peerKey);
      var active = activeDmPeerKey === t.peerKey;
      var unread = Number(t.unreadCount) || 0;
      return (
        '<button type="button" data-sh-dm-peer="' + escHtml(t.peerKey) + '" class="w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left transition ' +
          (active ? 'border-ide-blue bg-ide-blue/10' : 'border-ide-border bg-ide-bg/60 hover:bg-ide-elevated') + '">' +
          '<div class="flex items-center gap-2 min-w-0">' +
            renderAvatar(peer.avatar, 'w-8 h-8', peer.color) +
            '<div class="min-w-0">' +
              '<div class="text-xs font-semibold text-ide-text truncate flex items-center gap-1">' +
                (peer.online ? '<span class="w-1.5 h-1.5 rounded-full bg-ide-green shrink-0"></span>' : '') +
                '<span class="truncate">' + escHtml(peer.name) + '</span>' +
              '</div>' +
              '<div class="text-[10px] text-ide-muted">' + escHtml(formatRelativeTime(t.lastTs)) + '</div>' +
            '</div>' +
          '</div>' +
          (unread > 0 ? '<span class="px-1.5 py-0.5 rounded-full bg-ide-red text-white text-[10px] font-bold shrink-0">' + unread + '</span>' : '') +
        '</button>'
      );
    }).join('');

    var dirList = Object.keys(directoryMap || {}).filter(function (k) {
      return k !== myKey && !knownPeers.has(k);
    });
    var newSelectHtml = dirList.length > 0
      ? '<div class="pt-2 border-t border-ide-border space-y-1.5">' +
          '<div class="text-[10px] uppercase tracking-wider text-ide-muted font-semibold">Neuer Chat</div>' +
          '<select id="sh-dm-new-select" class="w-full px-2.5 py-1.5 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-text">' +
            '<option value="">Kommiliton:in wählen...</option>' +
            dirList.map(function (k) {
              var u = resolveUserSummary(k);
              return '<option value="' + escHtml(k) + '">' + escHtml(u.name) + '</option>';
            }).join('') +
          '</select>' +
        '</div>'
      : '';

    return (threadsHtml || '<div class="text-xs text-ide-muted py-2">Noch keine Direktnachrichten.</div>') + newSelectHtml;
  }

  function wireDmThreadsEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-sh-dm-peer]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectDmPeer(btn.getAttribute('data-sh-dm-peer'));
      });
    });
    var sel = document.getElementById('sh-dm-new-select');
    if (sel) {
      sel.addEventListener('change', function () {
        if (sel.value) selectDmPeer(sel.value);
      });
    }
  }

  // --- TAB 3: GRUPPEN-CHATS (AES-256-GCM) ---
  async function createGroupChat(name, subjectTag) {
    var user = getActiveUser();
    var myKey = getMyKey();
    var cleanName = String(name || '').trim().slice(0, 60);
    if (!cleanName || !user || !myKey || !hasCloud()) return;

    var CS = global.CloudSync;
    var groupId = 'grp_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var groupKey = await CS.generateGroupKey();
    var wrappedKey = await CS.wrapGroupKey(groupKey, groupId);
    groupKeyCache.set(groupId, groupKey);

    var grp = {
      id: groupId,
      name: cleanName,
      subjectTag: subjectTag || 'Allgemein',
      createdBy: myKey,
      createdAt: new Date().toISOString(),
      members: [myKey],
      wrappedKey: wrappedKey,
      messages: {}
    };
    groupsMap[groupId] = grp;
    activeGroupId = groupId;
    groupShowCreate = false;
    await CS.patchNode(CS.groupsKey(), { [groupId]: grp });
    refreshCommunityPartial('groups');
  }

  async function joinOrLeaveGroup(groupId, join) {
    var grp = groupsMap[groupId];
    var myKey = getMyKey();
    if (!grp || !myKey || !hasCloud()) return;
    var members = Array.isArray(grp.members) ? grp.members.slice() : [];
    if (join) {
      if (members.indexOf(myKey) === -1) members.push(myKey);
      activeGroupId = groupId;
    } else {
      members = members.filter(function (m) { return m !== myKey; });
      if (activeGroupId === groupId) activeGroupId = null;
    }
    grp.members = members;
    await global.CloudSync.patchNode(global.CloudSync.groupsKey(), { [groupId + '/members']: members });
    refreshCommunityPartial('groups');
  }

  async function getGroupAesKey(grp) {
    if (!grp || !grp.wrappedKey) return null;
    if (groupKeyCache.has(grp.id)) return groupKeyCache.get(grp.id);
    var key = await global.CloudSync.unwrapGroupKey(grp.wrappedKey, grp.id);
    groupKeyCache.set(grp.id, key);
    return key;
  }

  async function sendGroupMessage(groupId, plaintext) {
    var grp = groupsMap[groupId];
    var user = getActiveUser();
    var myKey = getMyKey();
    var clean = String(plaintext || '').trim();
    if (!grp || !user || !myKey || !clean || !hasCloud()) return;

    var aesKey = await getGroupAesKey(grp);
    if (!aesKey) return;
    var cipher = await global.CloudSync.encryptAesGcm(aesKey, clean);
    var nowTs = Date.now();
    var msgId = 'gm_' + nowTs.toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var msgObj = {
      id: msgId,
      senderKey: myKey,
      senderName: user.name,
      ts: nowTs,
      iv: cipher.iv,
      ct: cipher.ct,
      alg: 'AES-256-GCM'
    };
    groupDecryptedCache.set(msgId, clean);
    if (!grp.messages || typeof grp.messages !== 'object') grp.messages = {};
    grp.messages[msgId] = msgObj;
    await global.CloudSync.patchNode(global.CloudSync.groupsKey(), {
      [groupId + '/messages/' + msgId]: msgObj
    });
    paintGroupMessages();
  }

  async function paintGroupMessages() {
    var box = document.getElementById('sh-group-messages');
    if (!box) return;
    var grp = activeGroupId ? groupsMap[activeGroupId] : null;
    var myKey = getMyKey();
    if (!grp) {
      box.innerHTML = '<div class="text-xs text-ide-muted text-center py-8">Wähle eine Lerngruppe aus oder erstelle eine neue Gruppe.</div>';
      return;
    }
    var members = Array.isArray(grp.members) ? grp.members : [];
    if (members.indexOf(myKey) === -1) {
      box.innerHTML = '<div class="text-xs text-ide-muted text-center py-8">Tritt dieser Gruppe bei, um verschlüsselte Nachrichten zu lesen und zu schreiben.</div>';
      return;
    }
    var msgsObj = (grp.messages && typeof grp.messages === 'object') ? grp.messages : {};
    var msgs = Object.keys(msgsObj).map(function (id) { return msgsObj[id]; }).filter(Boolean);
    msgs.sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); });

    if (msgs.length === 0) {
      box.innerHTML = '<div class="text-xs text-ide-muted text-center py-8">🔒 Gruppen-Chat (AES-256-GCM). Noch keine Nachrichten.</div>';
      return;
    }

    var aesKey = await getGroupAesKey(grp);
    var htmlParts = [];
    var lastDateLabel = '';
    for (var i = 0; i < msgs.length; i++) {
      var m = msgs[i];
      var dateLabel = formatDateSeparator(m.ts);
      if (dateLabel && dateLabel !== lastDateLabel) {
        htmlParts.push('<div class="flex justify-center my-2"><span class="px-2.5 py-0.5 rounded-full bg-ide-bg border border-ide-border text-[10px] text-ide-muted font-medium">' + escHtml(dateLabel) + '</span></div>');
        lastDateLabel = dateLabel;
      }
      var text = groupDecryptedCache.get(m.id);
      if (text === undefined) {
        try {
          text = await global.CloudSync.decryptAesGcm(aesKey, m);
          groupDecryptedCache.set(m.id, text);
        } catch (_) {
          text = '[Entschlüsselung fehlgeschlagen]';
        }
      }
      var own = m.senderKey === myKey;
      htmlParts.push(
        '<div class="flex ' + (own ? 'justify-end' : 'justify-start') + '">' +
          '<div class="max-w-[82%] px-3 py-2 ' + (own ? 'comm-msg-own' : 'comm-msg-peer') + ' text-xs space-y-1">' +
            '<div class="flex items-center justify-between gap-3 text-[10px] text-ide-muted">' +
              '<button type="button" data-sh-user="' + escHtml(m.senderKey) + '" class="font-semibold hover:text-ide-blue hover:underline">' + escHtml(own ? 'Du' : m.senderName) + '</button>' +
              '<span>' + escHtml(formatShortTime(m.ts)) + '</span>' +
            '</div>' +
            '<div class="text-ide-text whitespace-pre-wrap break-words">' + escHtml(text) + '</div>' +
          '</div>' +
        '</div>'
      );
    }
    box.innerHTML = htmlParts.join('');
    box.querySelectorAll('[data-sh-user]').forEach(function (el) {
      el.addEventListener('click', function () {
        openUserProfile(el.getAttribute('data-sh-user'));
      });
    });
    if (typeof box.scrollTo === 'function') {
      box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    } else {
      box.scrollTop = box.scrollHeight;
    }
  }

  function renderGroupsListHtml() {
    var myKey = getMyKey();
    var list = Object.keys(groupsMap || {}).map(function (id) { return groupsMap[id]; }).filter(Boolean);
    list.sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); });
    if (list.length === 0) {
      return '<div class="text-xs text-ide-muted py-2">Noch keine Gruppen-Chats vorhanden.</div>';
    }
    return list.map(function (g) {
      var members = Array.isArray(g.members) ? g.members : [];
      var joined = members.indexOf(myKey) !== -1;
      var active = activeGroupId === g.id;
      return (
        '<div class="p-2.5 rounded-xl border transition space-y-2 ' + (active ? 'border-ide-blue bg-ide-blue/10' : 'border-ide-border bg-ide-bg/60') + '">' +
          '<button type="button" data-sh-grp-select="' + escHtml(g.id) + '" class="w-full text-left">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="text-xs font-bold text-ide-text truncate">' + escHtml(g.name) + '</span>' +
              '<span class="px-1.5 py-0.5 rounded bg-ide-elevated border border-ide-border text-[10px] text-ide-cyan shrink-0">' + escHtml(getSubjectDisplay(g.subjectTag)) + '</span>' +
            '</div>' +
            '<div class="text-[10px] text-ide-muted mt-0.5">' + members.length + ' Mitglieder · 🔒 AES-256</div>' +
          '</button>' +
          '<div class="flex justify-end">' +
            (joined
              ? '<button type="button" data-sh-grp-leave="' + escHtml(g.id) + '" class="px-2 py-0.5 rounded-lg bg-ide-bg border border-ide-border text-[10px] text-ide-muted hover:text-ide-red">Verlassen</button>'
              : '<button type="button" data-sh-grp-join="' + escHtml(g.id) + '" class="px-2.5 py-0.5 rounded-lg bg-ide-blue text-[#0d0f17] text-[10px] font-bold">Beitreten</button>') +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function wireGroupsListEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-sh-grp-select]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGroupId = btn.getAttribute('data-sh-grp-select');
        refreshCommunityPartial('groups');
      });
    });
    container.querySelectorAll('[data-sh-grp-join]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        joinOrLeaveGroup(btn.getAttribute('data-sh-grp-join'), true);
      });
    });
    container.querySelectorAll('[data-sh-grp-leave]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        joinOrLeaveGroup(btn.getAttribute('data-sh-grp-leave'), false);
      });
    });
  }

  // --- TAB 4: KOMMILITON:INNEN DIRECTORY ---
  function renderDirectoryListHtml() {
    var keys = new Set(Object.keys(directoryMap || {}).concat(Object.keys(presenceMap || {})));
    var users = [];
    keys.forEach(function (k) {
      if (!k) return;
      users.push(resolveUserSummary(k));
    });
    var q = dirSearchQuery.trim().toLowerCase();
    if (dirOnlineOnly) users = users.filter(function (u) { return u.online; });
    if (q) {
      users = users.filter(function (u) {
        return String(u.name || '').toLowerCase().indexOf(q) !== -1 ||
          String(u.matrikelnummer || '').toLowerCase().indexOf(q) !== -1;
      });
    }
    users.sort(function (a, b) {
      if (a.online !== b.online) return a.online ? -1 : 1;
      return String(a.name || '').localeCompare(String(b.name || ''));
    });

    if (users.length === 0) {
      return '<div class="comm-card p-6 text-center text-xs text-ide-muted col-span-full">Keine passenden Kommiliton:innen gefunden.</div>';
    }

    return users.map(function (u) {
      return (
        '<div class="comm-card p-4 flex flex-col justify-between gap-3">' +
          '<div class="flex items-start gap-3 min-w-0">' +
            '<button type="button" data-sh-user="' + escHtml(u.userKey) + '" class="shrink-0">' + renderAvatar(u.avatar, 'w-11 h-11', u.color) + '</button>' +
            '<div class="min-w-0 flex-1">' +
              '<div class="flex items-center gap-1.5">' +
                '<span class="w-2 h-2 rounded-full shrink-0 ' + (u.online ? 'bg-ide-green' : 'bg-ide-muted/50') + '"></span>' +
                '<button type="button" data-sh-user="' + escHtml(u.userKey) + '" class="text-sm font-bold text-ide-text hover:text-ide-blue truncate text-left">' + escHtml(u.name) + '</button>' +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-1.5 mt-1.5">' +
                '<span class="px-2 py-0.5 rounded-md bg-ide-bg border border-ide-border text-[10px] font-semibold text-ide-cyan">Lv. ' + escHtml(u.level) + '</span>' +
                '<span class="px-2 py-0.5 rounded-md bg-ide-bg border border-ide-border text-[10px] font-semibold text-ide-yellow">🔥 ' + escHtml(u.streak) + 'd</span>' +
                (u.activeSubject ? '<span class="px-2 py-0.5 rounded-md bg-ide-blue/15 text-ide-blue text-[10px] font-semibold">' + escHtml(getSubjectDisplay(u.activeSubject)) + '</span>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          (u.statusText ? '<div class="text-[11px] text-ide-muted italic truncate">„' + escHtml(u.statusText) + '“</div>' : '') +
          '<div class="flex gap-2 pt-1">' +
            '<button type="button" data-sh-user="' + escHtml(u.userKey) + '" class="flex-1 py-1.5 rounded-lg bg-ide-bg hover:bg-ide-elevated border border-ide-border text-xs font-semibold text-ide-text">Profil</button>' +
            (!u.isSelf ? '<button type="button" data-sh-open-dm="' + escHtml(u.userKey) + '" class="flex-1 py-1.5 rounded-lg bg-ide-blue/15 hover:bg-ide-blue/25 border border-ide-blue/35 text-xs font-semibold text-ide-blue">💬 DM</button>' : '') +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function wireDirectoryEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-sh-user]').forEach(function (el) {
      el.addEventListener('click', function () {
        openUserProfile(el.getAttribute('data-sh-user'));
      });
    });
    container.querySelectorAll('[data-sh-open-dm]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToCommunity('dm', btn.getAttribute('data-sh-open-dm'));
      });
    });
  }

  // --- PARTIAL REFRESHES (PRESERVING INPUT FOCUS) ---
  function refreshCommunityPartial(section) {
    if (section === 'board') {
      var listEl = document.getElementById('sh-board-list');
      if (listEl) {
        listEl.innerHTML = renderBoardListHtml();
        wireBoardListEvents(listEl);
      }
    } else if (section === 'dm-threads') {
      var thrEl = document.getElementById('sh-dm-threads');
      if (thrEl) {
        thrEl.innerHTML = renderDmThreadsHtml();
        wireDmThreadsEvents(thrEl);
      }
      var peerHead = document.getElementById('sh-dm-peer-header');
      if (peerHead) {
        if (activeDmPeerKey) {
          var peer = resolveUserSummary(activeDmPeerKey);
          peerHead.innerHTML =
            '<div class="flex items-center gap-2 min-w-0">' +
              renderAvatar(peer.avatar, 'w-7 h-7', peer.color) +
              '<button type="button" id="sh-dm-peer-profile-btn" class="text-xs font-bold text-ide-text hover:text-ide-blue truncate">' + escHtml(peer.name) + '</button>' +
              '<span class="w-2 h-2 rounded-full shrink-0 ' + (peer.online ? 'bg-ide-green' : 'bg-ide-muted/50') + '"></span>' +
            '</div>' +
            '<span class="px-2 py-0.5 rounded-full bg-ide-green/15 border border-ide-green/30 text-ide-green text-[10px] font-semibold shrink-0">🔒 AES-256-GCM</span>';
          var pBtn = document.getElementById('sh-dm-peer-profile-btn');
          if (pBtn) pBtn.addEventListener('click', function () { openUserProfile(activeDmPeerKey); });
        } else {
          peerHead.innerHTML = '<span class="text-xs font-semibold text-ide-muted">Keine Unterhaltung ausgewählt</span>';
        }
      }
    } else if (section === 'groups') {
      var grpListEl = document.getElementById('sh-groups-list');
      if (grpListEl) {
        grpListEl.innerHTML = renderGroupsListHtml();
        wireGroupsListEvents(grpListEl);
      }
      var grpHead = document.getElementById('sh-group-header');
      if (grpHead) {
        var grp = activeGroupId ? groupsMap[activeGroupId] : null;
        grpHead.innerHTML = grp
          ? '<div class="flex items-center gap-2 min-w-0"><span class="text-xs font-bold text-ide-text truncate">' + escHtml(grp.name) + '</span><span class="px-2 py-0.5 rounded bg-ide-elevated border border-ide-border text-[10px] text-ide-cyan">' + escHtml(getSubjectDisplay(grp.subjectTag)) + '</span></div><span class="px-2 py-0.5 rounded-full bg-ide-green/15 border border-ide-green/30 text-ide-green text-[10px] font-semibold shrink-0">🔒 AES-256-GCM</span>'
          : '<span class="text-xs font-semibold text-ide-muted">Keine Gruppe ausgewählt</span>';
      }
      paintGroupMessages();
    } else if (section === 'directory') {
      var dirEl = document.getElementById('sh-dir-list');
      if (dirEl) {
        dirEl.innerHTML = renderDirectoryListHtml();
        wireDirectoryEvents(dirEl);
      }
    }
  }

  // --- MAIN COMMUNITY VIEW RENDERER (#view-community) ---
  function renderCommunityView(targetElOrId) {
    var root = typeof targetElOrId === 'string'
      ? document.getElementById(targetElOrId)
      : (targetElOrId || document.getElementById('community-root') || document.getElementById('view-community'));
    if (!root) return;

    var user = getActiveUser();
    if (!user) {
      root.innerHTML = '<div class="comm-card p-6 text-center text-sm text-ide-muted">Bitte melde dich zuerst an, um die Community zu nutzen.</div>';
      return;
    }
    startPresence();

    var unread = getUnreadDmCount();
    var tabs = [
      { id: 'board', label: '📌 Schwarzes Brett' },
      { id: 'dm', label: '💬 Private Nachrichten', badge: unread },
      { id: 'groups', label: '👥 Gruppen-Chats' },
      { id: 'directory', label: '🎓 Kommiliton:innen' }
    ];

    var tabsHtml =
      '<div class="flex flex-nowrap overflow-x-auto gap-1.5 pb-2 border-b border-ide-border" role="tablist">' +
        tabs.map(function (t) {
          var act = activeCommTab === t.id;
          return '<button type="button" data-sh-tab="' + t.id + '" role="tab" class="px-3 py-2 rounded-xl text-xs font-semibold transition inline-flex items-center gap-1.5 shrink-0 ' +
            (act ? 'bg-ide-blue text-[#0d0f17] font-bold' : 'bg-ide-surface border border-ide-border text-ide-muted hover:text-ide-text') + '">' +
            '<span>' + t.label + '</span>' +
            (t.id === 'dm'
              ? '<span data-sh-unread-badge class="' + (t.badge > 0 ? '' : 'hidden ') + 'px-1.5 py-0.5 rounded-full bg-ide-red text-white text-[10px] font-bold leading-none">' + t.badge + '</span>'
              : '') +
          '</button>';
        }).join('') +
      '</div>';

    var bodyHtml = '';
    if (activeCommTab === 'board') {
      bodyHtml =
        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              BOARD_CATEGORIES.map(function (cat) {
                var act = boardCategoryFilter === cat;
                return '<button type="button" data-sh-board-cat="' + escHtml(cat) + '" class="px-2.5 py-1 rounded-full text-xs font-semibold border transition ' +
                  (act ? 'bg-ide-blue/20 border-ide-blue/50 text-ide-blue' : 'bg-ide-surface border-ide-border text-ide-muted hover:text-ide-text') + '">' + escHtml(cat) + '</button>';
              }).join('') +
            '</div>' +
            '<div class="flex items-center gap-2 flex-1 sm:flex-initial justify-end min-w-[200px]">' +
              '<input id="sh-board-search" type="search" value="' + escHtml(boardSearchQuery) + '" placeholder="Beiträge suchen..." class="flex-1 sm:w-48 px-3 py-1.5 rounded-xl bg-ide-surface border border-ide-border text-xs text-ide-text" />' +
              '<button type="button" id="sh-board-new-toggle" class="px-3 py-1.5 rounded-xl btn-cta text-xs font-bold shrink-0">' + (boardShowCreate ? '✕ Schließen' : '+ Beitrag') + '</button>' +
            '</div>' +
          '</div>' +
          (boardShowCreate
            ? '<form id="sh-board-create-form" class="comm-card p-4 space-y-3">' +
                '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">' +
                  '<select id="sh-post-cat" class="px-3 py-2 rounded-xl bg-ide-bg border border-ide-border text-xs text-ide-text">' +
                    BOARD_CATEGORIES.slice(1).map(function (c) { return '<option value="' + escHtml(c) + '">' + escHtml(c) + '</option>'; }).join('') +
                  '</select>' +
                  '<input id="sh-post-title" type="text" required maxlength="120" placeholder="Titel" class="sm:col-span-2 px-3 py-2 rounded-xl bg-ide-bg border border-ide-border text-xs text-ide-text" />' +
                '</div>' +
                '<textarea id="sh-post-body" rows="3" required maxlength="2000" placeholder="Beitrag" class="w-full px-3 py-2 rounded-xl bg-ide-bg border border-ide-border text-xs text-ide-text"></textarea>' +
                '<div id="sh-post-image-err" class="text-[11px] text-ide-red hidden"></div>' +
                '<div id="sh-post-image-preview-wrap" class="' + (isSafeImageDataUrl(boardPendingImageData) ? '' : 'hidden ') + 'relative inline-block">' +
                  '<img id="sh-post-image-preview" src="' + (isSafeImageDataUrl(boardPendingImageData) ? escHtml(boardPendingImageData) : '') + '" alt="Vorschau" class="max-h-24 rounded-lg border border-ide-border object-contain" />' +
                  '<button type="button" id="sh-post-image-remove" aria-label="Bild entfernen" class="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-ide-red text-white text-xs font-bold flex items-center justify-center shadow">×</button>' +
                '</div>' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<div class="flex items-center gap-3">' +
                    '<input id="sh-post-image-input" type="file" accept="image/*" class="hidden" />' +
                    '<button type="button" id="sh-post-image-btn" class="px-2.5 py-1.5 rounded-lg bg-ide-bg hover:bg-ide-elevated border border-ide-border text-xs text-ide-text">🖼️ Bild anhängen</button>' +
                    '<label class="inline-flex items-center gap-2 text-xs text-ide-muted cursor-pointer"><input id="sh-post-pin" type="checkbox" class="rounded" /> <span>📌 Anpinnen</span></label>' +
                  '</div>' +
                  '<button type="submit" class="px-4 py-2 rounded-xl btn-cta text-xs font-bold">Veröffentlichen</button>' +
                '</div>' +
              '</form>'
            : '') +
          '<div id="sh-board-list" class="space-y-3"></div>' +
        '</div>';
    } else if (activeCommTab === 'dm') {
      bodyHtml =
        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-4">' +
          '<div class="comm-panel p-3 space-y-2 lg:max-h-[540px] overflow-y-auto">' +
            '<div class="text-xs font-bold text-ide-text px-1">Unterhaltungen</div>' +
            '<div id="sh-dm-threads" class="space-y-1.5"></div>' +
          '</div>' +
          '<div class="lg:col-span-2 comm-panel p-3.5 flex flex-col h-[460px] lg:h-[540px]">' +
            '<div id="sh-dm-peer-header" class="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-ide-border shrink-0"></div>' +
            '<div id="sh-dm-messages" class="flex-1 overflow-y-auto space-y-2 pr-1"></div>' +
            '<form id="sh-dm-form" class="comm-composer pt-3 mt-2 border-t border-ide-border shrink-0">' +
              '<textarea id="sh-dm-input" rows="1" maxlength="1500" placeholder="Verschlüsselte Nachricht schreiben..." class="px-3 py-2 text-xs resize-none"></textarea>' +
              '<button type="submit" class="px-4 py-2 rounded-xl btn-cta text-xs font-bold shrink-0">Senden</button>' +
            '</form>' +
          '</div>' +
        '</div>';
    } else if (activeCommTab === 'groups') {
      var subjOpts = [{ id: 'Allgemein', name: 'Allgemein' }].concat(
        (typeof global.SubjectRegistry !== 'undefined' && global.SubjectRegistry.getAll) ? global.SubjectRegistry.getAll() : []
      );
      bodyHtml =
        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-4">' +
          '<div class="comm-panel p-3 space-y-3 lg:max-h-[540px] overflow-y-auto">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="text-xs font-bold text-ide-text">Lerngruppen</span>' +
              '<button type="button" id="sh-grp-create-toggle" class="px-2.5 py-1 rounded-lg btn-cta text-[11px] font-bold">' + (groupShowCreate ? '✕' : '+ Gruppe') + '</button>' +
            '</div>' +
            (groupShowCreate
              ? '<form id="sh-grp-create-form" class="space-y-2 p-2.5 rounded-xl bg-ide-bg border border-ide-border">' +
                  '<input id="sh-grp-name" type="text" required maxlength="60" placeholder="Gruppenname (z.B. SOOP Testat 3)" class="w-full px-2.5 py-1.5 rounded-lg bg-ide-surface border border-ide-border text-xs text-ide-text" />' +
                  '<select id="sh-grp-subject" class="w-full px-2.5 py-1.5 rounded-lg bg-ide-surface border border-ide-border text-xs text-ide-text">' +
                    subjOpts.map(function (s) { return '<option value="' + escHtml(s.id) + '">' + escHtml(s.shortName || s.name || s.id) + '</option>'; }).join('') +
                  '</select>' +
                  '<button type="submit" class="w-full py-1.5 rounded-lg btn-cta text-xs font-bold">Erstellen</button>' +
                '</form>'
              : '') +
            '<div id="sh-groups-list" class="space-y-2"></div>' +
          '</div>' +
          '<div class="lg:col-span-2 comm-panel p-3.5 flex flex-col h-[460px] lg:h-[540px]">' +
            '<div id="sh-group-header" class="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-ide-border shrink-0"></div>' +
            '<div id="sh-group-messages" class="flex-1 overflow-y-auto space-y-2 pr-1"></div>' +
            '<form id="sh-group-form" class="comm-composer pt-3 mt-2 border-t border-ide-border shrink-0">' +
              '<textarea id="sh-group-input" rows="1" maxlength="1500" placeholder="Nachricht in Gruppe senden (AES-256-GCM)..." class="px-3 py-2 text-xs resize-none"></textarea>' +
              '<button type="submit" class="px-4 py-2 rounded-xl btn-cta text-xs font-bold shrink-0">Senden</button>' +
            '</form>' +
          '</div>' +
        '</div>';
    } else {
      bodyHtml =
        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<input id="sh-dir-search" type="search" value="' + escHtml(dirSearchQuery) + '" placeholder="Suchen..." class="flex-1 sm:max-w-xs px-3 py-1.5 rounded-xl bg-ide-surface border border-ide-border text-xs text-ide-text" />' +
            '<label class="inline-flex items-center gap-2 text-xs text-ide-muted cursor-pointer px-3 py-1.5 rounded-xl bg-ide-surface border border-ide-border">' +
              '<input id="sh-dir-online-only" type="checkbox" ' + (dirOnlineOnly ? 'checked' : '') + ' />' +
              '<span>Nur Online anzeigen</span>' +
            '</label>' +
          '</div>' +
          '<div id="sh-dir-list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"></div>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div>' +
            '<h2 class="font-display text-xl font-bold text-ide-text">Community &amp; Lerngruppen</h2>' +
            '<p class="text-xs text-ide-muted">Schwarzes Brett, Ende-zu-Ende-verschlüsselte Chats &amp; Kommiliton:innen</p>' +
          '</div>' +
        '</div>' +
        tabsHtml +
        bodyHtml +
      '</div>';

    root.querySelectorAll('[data-sh-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCommTab = btn.getAttribute('data-sh-tab');
        renderCommunityView(root);
      });
    });

    if (activeCommTab === 'board') {
      refreshCommunityPartial('board');
      root.querySelectorAll('[data-sh-board-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          boardCategoryFilter = btn.getAttribute('data-sh-board-cat');
          renderCommunityView(root);
        });
      });
      var bSearch = document.getElementById('sh-board-search');
      if (bSearch) {
        bSearch.addEventListener('input', function () {
          boardSearchQuery = bSearch.value;
          refreshCommunityPartial('board');
        });
      }
      var newToggle = document.getElementById('sh-board-new-toggle');
      if (newToggle) {
        newToggle.addEventListener('click', function () {
          boardShowCreate = !boardShowCreate;
          if (!boardShowCreate) boardPendingImageData = '';
          renderCommunityView(root);
        });
      }
      var imgBtn = document.getElementById('sh-post-image-btn');
      var imgInput = document.getElementById('sh-post-image-input');
      var imgRemove = document.getElementById('sh-post-image-remove');
      var imgWrap = document.getElementById('sh-post-image-preview-wrap');
      var imgPreview = document.getElementById('sh-post-image-preview');
      var imgErr = document.getElementById('sh-post-image-err');
      var handleBoardImageFile = async function (file) {
        if (!file) return;
        if (imgErr) { imgErr.textContent = ''; imgErr.classList.add('hidden'); }
        try {
          var dataUrl = await compressImageToDataUrl(file);
          boardPendingImageData = dataUrl;
          if (imgPreview) imgPreview.src = dataUrl;
          if (imgWrap) imgWrap.classList.remove('hidden');
        } catch (err) {
          boardPendingImageData = '';
          if (imgWrap) imgWrap.classList.add('hidden');
          if (imgErr) {
            imgErr.textContent = (err && err.message) ? err.message : 'Bild konnte nicht verarbeitet werden.';
            imgErr.classList.remove('hidden');
          }
        }
      };
      if (imgBtn && imgInput) {
        imgBtn.addEventListener('click', function () {
          imgInput.click();
        });
        imgInput.addEventListener('change', async function () {
          var file = imgInput.files && imgInput.files[0];
          await handleBoardImageFile(file);
          imgInput.value = '';
        });
      }
      if (imgRemove) {
        imgRemove.addEventListener('click', function () {
          boardPendingImageData = '';
          if (imgPreview) imgPreview.src = '';
          if (imgWrap) imgWrap.classList.add('hidden');
          if (imgErr) { imgErr.textContent = ''; imgErr.classList.add('hidden'); }
        });
      }
      var bForm = document.getElementById('sh-board-create-form');
      if (bForm) {
        bForm.addEventListener('paste', async function (e) {
          var items = e.clipboardData && e.clipboardData.items;
          if (!items) return;
          for (var i = 0; i < items.length; i++) {
            if (items[i].type && items[i].type.indexOf('image/') === 0) {
              e.preventDefault();
              var file = items[i].getAsFile();
              await handleBoardImageFile(file);
              break;
            }
          }
        });
        bForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          var cat = document.getElementById('sh-post-cat').value;
          var title = document.getElementById('sh-post-title').value;
          var body = document.getElementById('sh-post-body').value;
          var pinned = document.getElementById('sh-post-pin').checked;
          if (!title.trim() || !body.trim()) return;
          var imgData = boardPendingImageData;
          boardPendingImageData = '';
          boardShowCreate = false;
          await createBoardPost(cat, title, body, pinned, imgData);
          renderCommunityView(root);
        });
      }
    } else if (activeCommTab === 'dm') {
      refreshCommunityPartial('dm-threads');
      decryptAndPaintDmMessages();
      var dmForm = document.getElementById('sh-dm-form');
      var dmInp = document.getElementById('sh-dm-input');
      if (dmInp && dmForm) {
        dmInp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (dmForm.requestSubmit) dmForm.requestSubmit();
            else dmForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
          }
        });
      }
      if (dmForm) {
        dmForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          var inp = document.getElementById('sh-dm-input');
          if (!inp || !inp.value.trim() || !activeDmPeerKey) return;
          var txt = inp.value;
          inp.value = '';
          await sendDmMessage(txt);
        });
      }
    } else if (activeCommTab === 'groups') {
      refreshCommunityPartial('groups');
      var gToggle = document.getElementById('sh-grp-create-toggle');
      if (gToggle) {
        gToggle.addEventListener('click', function () {
          groupShowCreate = !groupShowCreate;
          renderCommunityView(root);
        });
      }
      var gCreateForm = document.getElementById('sh-grp-create-form');
      if (gCreateForm) {
        gCreateForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          var name = document.getElementById('sh-grp-name').value;
          var subj = document.getElementById('sh-grp-subject').value;
          if (!name.trim()) return;
          await createGroupChat(name, subj);
          renderCommunityView(root);
        });
      }
      var gMsgForm = document.getElementById('sh-group-form');
      var gMsgInp = document.getElementById('sh-group-input');
      if (gMsgInp && gMsgForm) {
        gMsgInp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (gMsgForm.requestSubmit) gMsgForm.requestSubmit();
            else gMsgForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
          }
        });
      }
      if (gMsgForm) {
        gMsgForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          var inp = document.getElementById('sh-group-input');
          if (!inp || !inp.value.trim() || !activeGroupId) return;
          var txt = inp.value;
          inp.value = '';
          await sendGroupMessage(activeGroupId, txt);
        });
      }
    } else {
      refreshCommunityPartial('directory');
      var dSearch = document.getElementById('sh-dir-search');
      if (dSearch) {
        dSearch.addEventListener('input', function () {
          dirSearchQuery = dSearch.value;
          refreshCommunityPartial('directory');
        });
      }
      var dOnline = document.getElementById('sh-dir-online-only');
      if (dOnline) {
        dOnline.addEventListener('change', function () {
          dirOnlineOnly = dOnline.checked;
          refreshCommunityPartial('directory');
        });
      }
    }
  }

  function init() {
    if (getActiveUser()) {
      startPresence();
      renderOnlineBar();
    }
  }

  global.SocialHub = {
    init: init,
    onProfileActivated: onProfileActivated,
    startPresence: startPresence,
    stopPresence: stopPresence,
    sendHeartbeat: sendHeartbeat,
    renderOnlineBar: renderOnlineBar,
    openUserProfile: openUserProfile,
    renderCommunityView: renderCommunityView,
    openPrivateMessage: function (peerKey) { navigateToCommunity('dm', peerKey); },
    getUnreadDmCount: getUnreadDmCount,
    getOnlineUsers: getOnlineUsersList
  };
})(window);
