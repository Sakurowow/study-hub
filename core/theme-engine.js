/**
 * Study Hub — Theme Engine (core/theme-engine.js)
 * Manages Miami Sunset (default) & Standard Dark themes via `data-theme` on <html>.
 * Persists per-profile in localStorage and ProfileEngine.data.theme.
 */
(function (global) {
  'use strict';

  var VALID_THEMES = { miami: true, standard: true };
  var DEFAULT_THEME = 'miami';
  var STORAGE_PREFIX = 'study_hub_theme_';

  function isValidTheme(theme) {
    return Boolean(theme && VALID_THEMES[theme]);
  }

  function getActiveProfile() {
    try {
      if (global.ProfileEngine && typeof global.ProfileEngine.getActiveProfile === 'function') {
        return global.ProfileEngine.getActiveProfile() || null;
      }
    } catch (e) {}
    return null;
  }

  function getProfileId(profile) {
    return (profile && profile.id) ? String(profile.id) : 'default';
  }

  function readStorage(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(key) : null;
    } catch (e) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      if (global.localStorage) global.localStorage.setItem(key, value);
    } catch (e) {}
  }

  function updateToggleButton(theme) {
    var btn = typeof document !== 'undefined' ? document.getElementById('btn-theme-toggle') : null;
    if (!btn) return;
    var isMiami = theme === 'miami';
    var labelEl = btn.querySelector('[data-theme-label]');
    var dotEl = btn.querySelector('[data-theme-dot]');
    if (labelEl) {
      labelEl.textContent = isMiami ? 'Miami' : 'Standard';
    } else {
      btn.textContent = isMiami ? 'Miami' : 'Standard';
    }
    if (dotEl) {
      dotEl.style.background = isMiami
        ? 'linear-gradient(135deg, #FF7A59 0%, #FF4FA0 55%, #8A4FFF 100%)'
        : '#6366f1';
    }
    btn.setAttribute('aria-pressed', isMiami ? 'true' : 'false');
    btn.setAttribute(
      'title',
      isMiami
        ? 'Theme: Miami Sunset (Klick für Standard Dark)'
        : 'Theme: Standard Dark (Klick für Miami Sunset)'
    );
  }

  function get() {
    var profile = getActiveProfile();
    var profileId = getProfileId(profile);

    var stored = readStorage(STORAGE_PREFIX + profileId);
    if (isValidTheme(stored)) return stored;

    var profileTheme = profile && profile.data && profile.data.theme;
    if (isValidTheme(profileTheme)) return profileTheme;

    if (profileId !== 'default') {
      var fallback = readStorage(STORAGE_PREFIX + 'default');
      if (isValidTheme(fallback)) return fallback;
    }

    return DEFAULT_THEME;
  }

  function applyTheme(theme) {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('data-theme', theme);
    }
    updateToggleButton(theme);
  }

  function persistToProfile(theme) {
    var profile = getActiveProfile();
    if (!profile) return;
    try {
      if (global.ProfileEngine) {
        if (typeof global.ProfileEngine.saveProfileData === 'function') {
          global.ProfileEngine.saveProfileData({ theme: theme });
          return;
        }
        if (typeof global.ProfileEngine.updateActiveData === 'function') {
          global.ProfileEngine.updateActiveData({ theme: theme });
          return;
        }
      }
      if (profile.data && typeof profile.data === 'object') {
        profile.data.theme = theme;
        if (global.ProfileEngine && typeof global.ProfileEngine.saveState === 'function') {
          global.ProfileEngine.saveState();
        }
      }
    } catch (e) {}
  }

  function set(theme, options) {
    if (!isValidTheme(theme)) return get();
    var opts = options || {};
    var profile = getActiveProfile();
    var profileId = getProfileId(profile);

    applyTheme(theme);
    writeStorage(STORAGE_PREFIX + profileId, theme);
    if (profileId === 'default') {
      writeStorage(STORAGE_PREFIX + 'default', theme);
    }

    if (!opts.skipProfileSave) {
      persistToProfile(theme);
    }

    try {
      if (typeof CustomEvent === 'function') {
        global.dispatchEvent(new CustomEvent('studyhub:themechange', { detail: { theme: theme } }));
      }
    } catch (e) {}

    return theme;
  }

  function toggle() {
    var current = get();
    return set(current === 'miami' ? 'standard' : 'miami');
  }

  function syncFromProfile() {
    var profile = getActiveProfile();
    var profileId = getProfileId(profile);
    var profileTheme = profile && profile.data && profile.data.theme;
    var stored = readStorage(STORAGE_PREFIX + profileId);

    var resolved = isValidTheme(profileTheme)
      ? profileTheme
      : (isValidTheme(stored) ? stored : DEFAULT_THEME);

    applyTheme(resolved);
    writeStorage(STORAGE_PREFIX + profileId, resolved);
    return resolved;
  }

  function init() {
    var theme = get();
    applyTheme(theme);
    if (typeof document !== 'undefined' && document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        updateToggleButton(get());
      }, { once: true });
    }
    return theme;
  }

  global.ThemeEngine = {
    get: get,
    set: set,
    toggle: toggle,
    init: init,
    syncFromProfile: syncFromProfile
  };

  init();
})(window);
