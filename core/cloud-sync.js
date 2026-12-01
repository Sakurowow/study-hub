/* =========================================================================
   CORE/CLOUD-SYNC.JS — SERVERSEITIGE PROFILSPEICHERUNG (REST / FIREBASE / WORKER)
   Ermöglicht geräteübergreifenden Login per Profilname + 4-stelliger PIN.
   ========================================================================= */

(function (global) {
  'use strict';

  const CLOUD_URL_KEY = 'study_hub_cloud_url_v1';
  const CLOUD_DEFAULT_URL = ''; // Optional fest eintragen, z.B. 'https://dein-projekt.europe-west1.firebasedatabase.app'

  let pushTimer = null;
  let lastStatus = { state: 'idle', msg: 'Lokal gespeichert' };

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
      lastStatus = clean ? { state: 'ready', msg: 'Cloud-Server verbunden' } : { state: 'idle', msg: 'Nur lokal' };
    } catch (_) {}
  }

  function isConfigured() {
    return getEndpoint().length > 0;
  }

  function userKeyFromName(name) {
    return String(name || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'default';
  }

  function buildUrl(name) {
    const base = getEndpoint();
    return `${base}/profiles/${encodeURIComponent(userKeyFromName(name))}.json`;
  }

  async function pushProfileNow(profile) {
    if (!isConfigured() || !profile || !profile.name) return { ok: false, reason: 'not_configured' };
    lastStatus = { state: 'syncing', msg: 'Synchronisiere...' };
    try {
      const payload = {
        id: profile.id,
        name: profile.name,
        avatar: profile.avatar,
        color: profile.color,
        pinSalt: profile.pinSalt || null,
        pinHash: profile.pinHash || null,
        createdAt: profile.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        data: profile.data || {},
      };
      const res = await fetch(buildUrl(profile.name), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      lastStatus = { state: 'synced', msg: `Cloud-Sync ✓ (${new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })})` };
      return { ok: true };
    } catch (e) {
      lastStatus = { state: 'error', msg: `Sync-Fehler: ${e.message}` };
      return { ok: false, error: e.message };
    }
  }

  function pushProfile(profile) {
    if (!isConfigured() || !profile) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushProfileNow(profile); }, 1200);
  }

  async function fetchProfile(name) {
    if (!isConfigured()) return { ok: false, error: 'Kein Cloud-Server konfiguriert.' };
    try {
      const res = await fetch(buildUrl(name), { method: 'GET' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !data.name) return { ok: false, error: 'Profil auf dem Server nicht gefunden.' };
      return { ok: true, profile: data };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  global.CloudSync = {
    getEndpoint,
    setEndpoint,
    isConfigured,
    pushProfile,
    pushProfileNow,
    fetchProfile,
    getStatus: () => lastStatus,
  };
})(window);
