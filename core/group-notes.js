/* =========================================================================
   CORE/GROUP-NOTES.JS — KOLLABORATIVE GRUPPEN-NOTIZEN & HINWEISE
   - Schlankes, standardmaessig eingeklapptes Widget pro Vorlesung / Aufgabe
   - Synchronisiert ueber Firebase RTDB (/profiles/__hub_note_<safeId>__.json)
     mit nahtlosem localStorage-Fallback (study_hub_group_notes_v1)
   - Klickbare Autoren-Namen oeffnen SocialHub.openUserProfile(authorKey)
   - Tags: Merkhilfe | Klausurfalle | Frage
   ========================================================================= */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'study_hub_group_notes_v1';
  const VALID_TAGS = ['Merkhilfe', 'Klausurfalle', 'Frage'];

  // In-memory cache & per-item UI state (collapsed by default!)
  const notesCache = new Map(); // itemId -> Note[]
  const expandedState = new Map(); // itemId -> boolean (default false)
  const syncMeta = new Map(); // itemId -> { loading: boolean, offline: boolean, error: string }
  const inflightFetches = new Map(); // itemId -> Promise

  function escHtml(str) {
    if (typeof global.escapeHtml === 'function') return global.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readLocalStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeLocalStore(mapObj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mapObj));
    } catch (_) {}
  }

  function getLocalNotes(itemId) {
    const store = readLocalStore();
    return normalizeNotesList(store[itemId]);
  }

  function saveLocalNotes(itemId, list) {
    const store = readLocalStore();
    store[itemId] = list;
    writeLocalStore(store);
  }

  function safeId(raw) {
    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.safeFirebaseKey === 'function') {
      return global.CloudSync.safeFirebaseKey(raw);
    }
    return String(raw || '')
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'default';
  }

  function safeUserKey(name) {
    if (typeof global.CloudSync !== 'undefined' && typeof global.CloudSync.userKeyFromName === 'function') {
      return global.CloudSync.userKeyFromName(name);
    }
    return String(name || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'default';
  }

  function normalizeNote(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const text = String(raw.text || '').trim();
    if (!text) return null;
    const tag = VALID_TAGS.includes(raw.tag) ? raw.tag : 'Merkhilfe';
    const author = String(raw.author || 'Anonym').slice(0, 40);
    return {
      id: String(raw.id || ('gn_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7))),
      author,
      authorId: raw.authorId ? String(raw.authorId) : '',
      authorKey: raw.authorKey ? String(raw.authorKey) : safeUserKey(author),
      matrikelnummer: raw.matrikelnummer ? String(raw.matrikelnummer) : '',
      text: text.slice(0, 1200),
      tag,
      createdAt: raw.createdAt || new Date().toISOString(),
    };
  }

  function normalizeNotesList(raw) {
    if (!raw) return [];
    const arr = Array.isArray(raw) ? raw : (typeof raw === 'object' ? Object.values(raw) : []);
    const seen = new Set();
    const out = [];
    for (const item of arr) {
      const n = normalizeNote(item);
      if (!n || seen.has(n.id)) continue;
      seen.add(n.id);
      out.push(n);
    }
    out.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return out;
  }

  function getEndpointUrl(itemId) {
    if (typeof global.CloudSync === 'undefined' || typeof global.CloudSync.getEndpoint !== 'function') {
      return '';
    }
    const base = String(global.CloudSync.getEndpoint() || '').trim().replace(/\/+$/, '');
    if (!base) return '';
    const nodeKey = typeof global.CloudSync.noteKey === 'function'
      ? global.CloudSync.noteKey(itemId)
      : ('__hub_note_' + safeId(itemId) + '__');
    return `${base}/profiles/${encodeURIComponent(nodeKey)}.json`;
  }

  function getActiveAuthor() {
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.getActiveProfile === 'function') {
      const p = global.ProfileEngine.getActiveProfile();
      if (p && p.name) {
        return {
          id: String(p.id || ''),
          userKey: String(p.userKey || safeUserKey(p.name)),
          name: String(p.name),
          matrikelnummer: String(p.matrikelnummer || '')
        };
      }
    }
    return { id: '', userKey: '', name: 'Nicht angemeldet', matrikelnummer: '' };
  }

  function canDeleteNote(note, active) {
    if (!note || !active) return false;
    if (note.authorKey && active.userKey && note.authorKey === active.userKey) return true;
    if (note.authorId && active.id && note.authorId === active.id) return true;
    if (note.author && active.name && note.author === active.name) return true;
    return false;
  }

  function formatTimestamp(iso) {
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return '';
      return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }) +
        ' · ' +
        d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  function tagBadgeClass(tag) {
    if (tag === 'Klausurfalle') return 'bg-ide-red/15 text-ide-red border-ide-red/30';
    if (tag === 'Frage') return 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30';
    return 'bg-ide-blue/15 text-ide-blue border-ide-blue/30';
  }

  function tagIcon(tag) {
    if (tag === 'Klausurfalle') return '⚠';
    if (tag === 'Frage') return '❓';
    return '💡';
  }

  async function fetchRemoteNotes(itemId) {
    const url = getEndpointUrl(itemId);
    if (!url) {
      syncMeta.set(itemId, { loading: false, offline: true, error: '' });
      return null;
    }
    if (inflightFetches.has(itemId)) return inflightFetches.get(itemId);

    syncMeta.set(itemId, { loading: true, offline: false, error: '' });
    const req = (async () => {
      try {
        const res = await fetch(url, { method: 'GET' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        syncMeta.set(itemId, { loading: false, offline: false, error: '' });
        if (data === null || data === undefined) {
          return null;
        }
        const remoteList = normalizeNotesList(data);
        notesCache.set(itemId, remoteList);
        saveLocalNotes(itemId, remoteList);
        return remoteList;
      } catch (e) {
        syncMeta.set(itemId, { loading: false, offline: true, error: e && e.message ? e.message : 'Offline' });
        return null;
      } finally {
        inflightFetches.delete(itemId);
      }
    })();

    inflightFetches.set(itemId, req);
    return req;
  }

  async function pushRemoteNotes(itemId, list) {
    const url = getEndpointUrl(itemId);
    if (!url) {
      syncMeta.set(itemId, { loading: false, offline: true, error: '' });
      return { ok: false, offline: true };
    }
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(list),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      syncMeta.set(itemId, { loading: false, offline: false, error: '' });
      return { ok: true };
    } catch (e) {
      syncMeta.set(itemId, { loading: false, offline: true, error: e && e.message ? e.message : 'Offline' });
      return { ok: false, offline: true };
    }
  }

  function getCachedOrLocal(itemId) {
    if (notesCache.has(itemId)) return notesCache.get(itemId);
    const local = getLocalNotes(itemId);
    notesCache.set(itemId, local);
    return local;
  }

  async function loadNotes(itemId) {
    const key = String(itemId || '').trim();
    if (!key) return [];
    const local = getCachedOrLocal(key);
    const remote = await fetchRemoteNotes(key);
    if (Array.isArray(remote)) return remote;
    return local;
  }

  async function addNote(itemId, text, tag) {
    const key = String(itemId || '').trim();
    const cleanText = String(text || '').trim();
    if (!key || !cleanText) return null;
    const author = getActiveAuthor();
    if (!author.userKey) return null;
    const note = normalizeNote({
      id: 'gn_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7),
      author: author.name,
      authorId: author.id,
      authorKey: author.userKey,
      matrikelnummer: author.matrikelnummer,
      text: cleanText,
      tag: VALID_TAGS.includes(tag) ? tag : 'Merkhilfe',
      createdAt: new Date().toISOString(),
    });
    if (!note) return null;
    const current = getCachedOrLocal(key).slice();
    current.unshift(note);
    notesCache.set(key, current);
    saveLocalNotes(key, current);
    await pushRemoteNotes(key, current);
    return note;
  }

  async function deleteNote(itemId, noteId) {
    const key = String(itemId || '').trim();
    if (!key || !noteId) return false;
    const active = getActiveAuthor();
    const current = getCachedOrLocal(key);
    const target = current.find((n) => n.id === noteId);
    if (!target || !canDeleteNote(target, active)) return false;
    const next = current.filter((n) => n.id !== noteId);
    notesCache.set(key, next);
    saveLocalNotes(key, next);
    await pushRemoteNotes(key, next);
    return true;
  }

  function buildWidgetHtml(itemId, label, notes, isOpen, meta) {
    const active = getActiveAuthor();
    const count = notes.length;
    const hasTrap = notes.some((n) => n.tag === 'Klausurfalle');

    const trapPill = hasTrap
      ? '<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-ide-red/15 text-ide-red border border-ide-red/30" title="Enthält Klausurfallen-Hinweis">⚠ Klausurfalle</span>'
      : '';

    const statusBadge = meta && meta.offline
      ? '<span class="text-[10px] font-mono text-ide-muted" title="Lokal gespeichert">Lokal</span>'
      : '';

    const notesListHtml = count === 0
      ? '<div class="text-xs text-ide-muted py-2">Noch keine Gruppen-Notizen. Teile eine Merkhilfe, Klausurfalle oder Frage mit der Lerngruppe.</div>'
      : notes.map((n) => {
          const deletable = canDeleteNote(n, active);
          return `
            <div class="rounded-xl bg-ide-bg/80 border border-ide-border/80 px-3 py-2.5 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
                  <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold border ${tagBadgeClass(n.tag)}">${tagIcon(n.tag)} ${escHtml(n.tag)}</span>
                  <button type="button" data-gn-author="${escHtml(n.authorKey || safeUserKey(n.author))}" class="text-[11px] font-semibold text-white hover:text-ide-blue hover:underline truncate text-left cursor-pointer" title="Profil öffnen">${escHtml(n.author)}</button>
                  <span class="text-[10px] font-mono text-ide-muted">${escHtml(formatTimestamp(n.createdAt))}</span>
                </div>
                ${deletable ? `<button type="button" data-gn-delete="${escHtml(n.id)}" class="text-[11px] text-ide-muted hover:text-ide-red transition px-1.5 py-0.5 rounded hover:bg-ide-red/10 shrink-0" title="Eigene Notiz löschen">✕</button>` : ''}
              </div>
              <p class="text-xs text-ide-text leading-relaxed whitespace-pre-wrap break-words">${escHtml(n.text)}</p>
            </div>`;
        }).join('');

    const bodyHtml = isOpen
      ? `
        <div class="border-t border-ide-border px-3.5 py-3 space-y-3 bg-ide-surface/40">
          ${label ? `<div class="text-[11px] text-ide-muted truncate">Kontext: <span class="text-ide-text font-medium">${escHtml(label)}</span></div>` : ''}
          <div class="space-y-2 max-h-72 overflow-y-auto pr-0.5">
            ${notesListHtml}
          </div>
          <form data-gn-form class="space-y-2 pt-2 border-t border-ide-border/60">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5" role="radiogroup" aria-label="Notiz-Kategorie">
                ${VALID_TAGS.map((t, i) => `
                  <label class="cursor-pointer">
                    <input type="radio" name="gn-tag" value="${t}" ${i === 0 ? 'checked' : ''} class="sr-only peer" />
                    <span class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border border-ide-border bg-ide-bg text-ide-muted peer-checked:${tagBadgeClass(t)} peer-checked:font-semibold hover:text-white transition">${tagIcon(t)} ${t}</span>
                  </label>`).join('')}
              </div>
              <span class="text-[10px] text-ide-muted">als <strong class="text-ide-text">${escHtml(active.name)}</strong></span>
            </div>
            <div class="flex items-end gap-2">
              <textarea data-gn-input rows="2" maxlength="1200" placeholder="Merkhilfe, Klausurfalle oder Frage hinzufügen..." class="flex-1 rounded-xl bg-ide-bg border border-ide-border focus:border-ide-blue focus:outline-none px-3 py-2 text-xs text-white placeholder:text-ide-muted resize-y min-h-[42px]"></textarea>
              <button type="submit" class="px-3 py-2 rounded-xl bg-ide-blue hover:bg-ide-blue/90 text-white text-xs font-semibold transition shrink-0">Speichern</button>
            </div>
          </form>
        </div>`
      : '';

    return `
      <div class="rounded-2xl bg-ide-surface border border-ide-border overflow-hidden mt-3">
        <button type="button" data-gn-toggle aria-expanded="${isOpen ? 'true' : 'false'}"
          class="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-ide-elevated/60 transition">
          <div class="flex items-center gap-2 min-w-0 flex-wrap">
            <span class="text-xs font-semibold text-white">💬 Gruppen-Notizen &amp; Hinweise</span>
            <span class="px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold ${count > 0 ? 'bg-ide-blue/15 text-ide-blue border border-ide-blue/30' : 'bg-ide-bg text-ide-muted border border-ide-border'}">${count}</span>
            ${trapPill}
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${statusBadge}
            <span class="text-[11px] text-ide-muted font-mono transition-transform ${isOpen ? 'rotate-180' : ''}">▾</span>
          </div>
        </button>
        ${bodyHtml}
      </div>`;
  }

  function paint(containerEl, itemId, label) {
    if (!containerEl || !containerEl.isConnected) return;
    if (containerEl.dataset.gnItemId !== itemId) return;

    const notes = getCachedOrLocal(itemId);
    const isOpen = Boolean(expandedState.get(itemId));
    const meta = syncMeta.get(itemId) || { loading: false, offline: false, error: '' };

    containerEl.innerHTML = buildWidgetHtml(itemId, label, notes, isOpen, meta);

    const toggleBtn = containerEl.querySelector('[data-gn-toggle]');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextOpen = !Boolean(expandedState.get(itemId));
        expandedState.set(itemId, nextOpen);
        paint(containerEl, itemId, label);
        if (nextOpen) {
          fetchRemoteNotes(itemId).then(() => paint(containerEl, itemId, label));
        }
      });
    }

    const form = containerEl.querySelector('[data-gn-form]');
    if (form) {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const input = form.querySelector('[data-gn-input]');
        const tagRadio = form.querySelector('input[name="gn-tag"]:checked');
        const text = input ? input.value.trim() : '';
        const tag = tagRadio ? tagRadio.value : 'Merkhilfe';
        if (!text) {
          if (input) input.focus();
          return;
        }
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        await addNote(itemId, text, tag);
        paint(containerEl, itemId, label);
      });

      // Highlight selected tag radio reliably across Tailwind JIT
      const radios = form.querySelectorAll('input[name="gn-tag"]');
      const syncTagStyles = () => {
        radios.forEach((r) => {
          const pill = r.nextElementSibling;
          if (!pill) return;
          if (r.checked) {
            pill.className = `inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${tagBadgeClass(r.value)}`;
          } else {
            pill.className = 'inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border border-ide-border bg-ide-bg text-ide-muted hover:text-white transition';
          }
        });
      };
      radios.forEach((r) => r.addEventListener('change', syncTagStyles));
      syncTagStyles();
    }

    containerEl.querySelectorAll('[data-gn-author]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const authorKey = btn.getAttribute('data-gn-author');
        if (authorKey && typeof global.SocialHub !== 'undefined' && typeof global.SocialHub.openUserProfile === 'function') {
          global.SocialHub.openUserProfile(authorKey);
        }
      });
    });

    containerEl.querySelectorAll('[data-gn-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const noteId = btn.getAttribute('data-gn-delete');
        if (!noteId) return;
        btn.disabled = true;
        await deleteNote(itemId, noteId);
        paint(containerEl, itemId, label);
      });
    });
  }

  function renderInto(containerEl, itemId, label) {
    if (!containerEl) return;
    const key = String(itemId || '').trim();
    if (!key) {
      containerEl.innerHTML = '';
      return;
    }

    containerEl.dataset.gnItemId = key;
    if (!expandedState.has(key)) {
      expandedState.set(key, false); // Collapsed by default!
    }

    // Immediate paint from cache / localStorage
    paint(containerEl, key, label || '');

    // Background refresh from Firebase RTDB
    fetchRemoteNotes(key).then((remote) => {
      if (remote !== null) {
        paint(containerEl, key, label || '');
      }
    });
  }

  const GroupNotes = {
    renderInto,
    loadNotes,
    addNote,
    deleteNote,
  };

  global.GroupNotes = GroupNotes;
})(typeof window !== 'undefined' ? window : globalThis);
