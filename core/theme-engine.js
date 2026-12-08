/**
 * Study Hub — Theme Engine & Studio (core/theme-engine.js)
 * Manages 8 themes (including Custom Color Studio) via `data-theme` on <html>.
 * Persists per-profile in localStorage and ProfileEngine.data.{theme, customTheme}.
 */
(function (global) {
  'use strict';

  var DEFAULT_THEME = 'miami';
  var THEME_STORAGE_PREFIX = 'study_hub_theme_';
  var CUSTOM_STORAGE_PREFIX = 'study_hub_custom_theme_';

  var DEFAULT_CUSTOM = {
    bgMain: '#0f1115',
    bgSurface: '#161920',
    bgElevated: '#1e222b',
    textPrimary: '#f3f4f6',
    textSecondary: '#9ca3af',
    accent: '#6366f1',
    accentSecondary: '#22d3ee',
    accentTertiary: '#a855f7',
    borderRadius: 'default',
    ambientGlow: 'subtle'
  };

  var THEMES = [
    {
      id: 'miami',
      name: 'Miami',
      subtitle: 'Horizont-Glow, Neon-Pink & Ozean-Türkis',
      dot: 'linear-gradient(135deg, #FF7A59 0%, #FF4FA0 55%, #8A4FFF 100%)',
      radius: '12px',
      palette: {
        bgMain: '#0b0816',
        bgSurface: '#130e24',
        bgElevated: '#1d1536',
        textPrimary: '#f8f5ff',
        textSecondary: '#b7acd4',
        accent: '#ff4fa0',
        accentSecondary: '#2ee6d6',
        accentTertiary: '#ff7a59'
      }
    },
    {
      id: 'standard',
      name: 'Standard',
      subtitle: 'Ruhiges, neutrales Dark-Theme',
      dot: '#6366f1',
      radius: '12px',
      palette: {
        bgMain: '#0f1115',
        bgSurface: '#161920',
        bgElevated: '#1e222b',
        textPrimary: '#f3f4f6',
        textSecondary: '#9ca3af',
        accent: '#6366f1',
        accentSecondary: '#22d3ee',
        accentTertiary: '#a855f7'
      }
    },
    {
      id: 'custom',
      name: 'Custom',
      subtitle: 'Eigene Farbpalette & Stil',
      dot: 'conic-gradient(from 90deg, #ff4fa0, #f59e0b, #22d3ee, #8b5cf6, #ff4fa0)',
      radius: '12px',
      palette: null
    },
    {
      id: 'wilderness',
      name: 'Wilderness',
      subtitle: 'Smaragd-Aurora, Gold-Rahmen & Serif',
      dot: 'linear-gradient(135deg, #c89b3c 0%, #5b7c5a 100%)',
      radius: '8px',
      palette: {
        bgMain: '#0d120f',
        bgSurface: '#141c17',
        bgElevated: '#1c2720',
        textPrimary: '#f1ede2',
        textSecondary: '#a3ad9e',
        accent: '#c89b3c',
        accentSecondary: '#6fa376',
        accentTertiary: '#9d6b43'
      }
    },
    {
      id: 'metropolis',
      name: 'Metropolis',
      subtitle: 'Abgeschrägte HUD-Kanten & Signal-Gelb',
      dot: 'linear-gradient(135deg, #facc15 0%, #ef4444 100%)',
      radius: '3px',
      palette: {
        bgMain: '#0a0b0e',
        bgSurface: '#12141a',
        bgElevated: '#1a1d26',
        textPrimary: '#f8fafc',
        textSecondary: '#94a3b8',
        accent: '#facc15',
        accentSecondary: '#38bdf8',
        accentTertiary: '#ef4444'
      }
    },
    {
      id: 'ashen',
      name: 'Ashen Gold',
      subtitle: 'Kathedral-Vignette, Gold-Bevel & Glut',
      dot: 'linear-gradient(135deg, #d4af37 0%, #78716c 100%)',
      radius: '10px',
      palette: {
        bgMain: '#11100f',
        bgSurface: '#191715',
        bgElevated: '#24211e',
        textPrimary: '#f5f2eb',
        textSecondary: '#a8a29e',
        accent: '#d4af37',
        accentSecondary: '#e07a5f',
        accentTertiary: '#8c7a6b'
      }
    },
    {
      id: 'lab',
      name: 'Lab',
      subtitle: 'Testkammer-Matrix, Blau & Orange',
      dot: 'linear-gradient(135deg, #0ea5e9 0%, #f97316 100%)',
      radius: '6px',
      palette: {
        bgMain: '#09111a',
        bgSurface: '#0f1b28',
        bgElevated: '#162638',
        textPrimary: '#e2f1ff',
        textSecondary: '#8fb0cc',
        accent: '#0ea5e9',
        accentSecondary: '#f97316',
        accentTertiary: '#38bdf8'
      }
    },
    {
      id: 'terminal',
      name: 'Retro Terminal',
      subtitle: 'CRT-Scanlines, Phosphor & Amber',
      dot: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
      radius: '4px',
      palette: {
        bgMain: '#050b07',
        bgSurface: '#09140d',
        bgElevated: '#0f2015',
        textPrimary: '#d1fae5',
        textSecondary: '#6ee7b7',
        accent: '#22c55e',
        accentSecondary: '#86efac',
        accentTertiary: '#10b981'
      }
    }
  ];

  var THEME_MAP = {};
  for (var i = 0; i < THEMES.length; i++) {
    THEME_MAP[THEMES[i].id] = THEMES[i];
  }

  var CUSTOM_VAR_NAMES = [
    '--bg-main',
    '--bg-surface',
    '--bg-elevated',
    '--bg-hover',
    '--text-primary',
    '--text-secondary',
    '--text-muted',
    '--accent',
    '--accent-secondary',
    '--accent-tertiary',
    '--border',
    '--hover-border',
    '--cta-gradient',
    '--cta-text',
    '--card-radius',
    '--btn-radius',
    '--ide-bg-rgb',
    '--ide-surface-rgb',
    '--ide-elevated-rgb',
    '--ide-hover-rgb',
    '--ide-text-rgb',
    '--ide-muted-rgb',
    '--ide-accent-rgb',
    '--ide-accent2-rgb',
    '--ide-accent3-rgb',
    '--scrollbar-thumb',
    '--scrollbar-thumb-hover'
  ];

  var lastNonCustomTheme = DEFAULT_THEME;
  var persistTimer = null;

  function isValidTheme(theme) {
    return Boolean(theme && THEME_MAP[theme]);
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

  function normalizeHex(hex, fallback) {
    if (typeof hex !== 'string') return fallback;
    var clean = hex.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(clean)) {
      return (
        '#' +
        clean[1] + clean[1] +
        clean[2] + clean[2] +
        clean[3] + clean[3]
      ).toLowerCase();
    }
    return fallback;
  }

  function hexToRgb(hex) {
    var norm = normalizeHex(hex, '#000000');
    return {
      r: parseInt(norm.slice(1, 3), 16),
      g: parseInt(norm.slice(3, 5), 16),
      b: parseInt(norm.slice(5, 7), 16)
    };
  }

  function hexToRgbTriple(hex) {
    var rgb = hexToRgb(hex);
    return rgb.r + ' ' + rgb.g + ' ' + rgb.b;
  }

  function mixHex(hexA, hexB, weight) {
    var w = typeof weight === 'number' ? Math.max(0, Math.min(1, weight)) : 0.5;
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    var r = Math.round(a.r * (1 - w) + b.r * w);
    var g = Math.round(a.g * (1 - w) + b.g * w);
    var bl = Math.round(a.b * (1 - w) + b.b * w);
    return (
      '#' +
      ('0' + r.toString(16)).slice(-2) +
      ('0' + g.toString(16)).slice(-2) +
      ('0' + bl.toString(16)).slice(-2)
    );
  }

  function linearizeChannel(c) {
    var s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  }

  function getContrastText(hex) {
    var rgb = hexToRgb(hex);
    var lum =
      0.2126 * linearizeChannel(rgb.r) +
      0.7152 * linearizeChannel(rgb.g) +
      0.0722 * linearizeChannel(rgb.b);
    return lum > 0.38 ? '#0b0d12' : '#ffffff';
  }

  function sanitizeCustomConfig(raw) {
    var src = (raw && typeof raw === 'object') ? raw : {};
    var radius = src.borderRadius;
    if (radius !== 'sharp' && radius !== 'default' && radius !== 'round') {
      radius = DEFAULT_CUSTOM.borderRadius;
    }
    var glow = src.ambientGlow;
    if (glow !== 'off' && glow !== 'subtle' && glow !== 'vivid') {
      glow = DEFAULT_CUSTOM.ambientGlow;
    }
    return {
      bgMain: normalizeHex(src.bgMain, DEFAULT_CUSTOM.bgMain),
      bgSurface: normalizeHex(src.bgSurface, DEFAULT_CUSTOM.bgSurface),
      bgElevated: normalizeHex(src.bgElevated, DEFAULT_CUSTOM.bgElevated),
      textPrimary: normalizeHex(src.textPrimary, DEFAULT_CUSTOM.textPrimary),
      textSecondary: normalizeHex(src.textSecondary, DEFAULT_CUSTOM.textSecondary),
      accent: normalizeHex(src.accent, DEFAULT_CUSTOM.accent),
      accentSecondary: normalizeHex(src.accentSecondary, DEFAULT_CUSTOM.accentSecondary),
      accentTertiary: normalizeHex(src.accentTertiary, DEFAULT_CUSTOM.accentTertiary),
      borderRadius: radius,
      ambientGlow: glow
    };
  }

  function getCustomConfig() {
    var profile = getActiveProfile();
    var profileId = getProfileId(profile);

    var stored = readStorage(CUSTOM_STORAGE_PREFIX + profileId);
    if (stored) {
      try {
        return sanitizeCustomConfig(JSON.parse(stored));
      } catch (e) {}
    }

    var profileCustom = profile && profile.data && profile.data.customTheme;
    if (profileCustom && typeof profileCustom === 'object') {
      return sanitizeCustomConfig(profileCustom);
    }

    if (profileId !== 'default') {
      var fallback = readStorage(CUSTOM_STORAGE_PREFIX + 'default');
      if (fallback) {
        try {
          return sanitizeCustomConfig(JSON.parse(fallback));
        } catch (e) {}
      }
    }

    return sanitizeCustomConfig(DEFAULT_CUSTOM);
  }

  function applyCustomVars(cfg) {
    if (typeof document === 'undefined' || !document.documentElement) return;
    var c = sanitizeCustomConfig(cfg);
    var root = document.documentElement;
    var s = root.style;

    var bgHover = mixHex(c.bgElevated, c.textPrimary, 0.08);
    var textMuted = mixHex(c.textSecondary, c.bgMain, 0.25);
    var border = mixHex(c.bgElevated, c.textPrimary, 0.14);
    var hoverBorder = mixHex(c.accent, c.textPrimary, 0.25);

    var cardRadius = c.borderRadius === 'sharp' ? '4px' : (c.borderRadius === 'round' ? '20px' : '14px');
    var btnRadius = c.borderRadius === 'sharp' ? '3px' : (c.borderRadius === 'round' ? '9999px' : '10px');

    s.setProperty('--bg-main', c.bgMain);
    s.setProperty('--bg-surface', c.bgSurface);
    s.setProperty('--bg-elevated', c.bgElevated);
    s.setProperty('--bg-hover', bgHover);
    s.setProperty('--text-primary', c.textPrimary);
    s.setProperty('--text-secondary', c.textSecondary);
    s.setProperty('--text-muted', textMuted);
    s.setProperty('--accent', c.accent);
    s.setProperty('--accent-secondary', c.accentSecondary);
    s.setProperty('--accent-tertiary', c.accentTertiary);
    s.setProperty('--border', border);
    s.setProperty('--hover-border', hoverBorder);
    s.setProperty('--cta-gradient', 'linear-gradient(135deg, ' + c.accent + ' 0%, ' + c.accentTertiary + ' 100%)');
    s.setProperty('--cta-text', getContrastText(c.accent));
    s.setProperty('--card-radius', cardRadius);
    s.setProperty('--btn-radius', btnRadius);

    s.setProperty('--ide-bg-rgb', hexToRgbTriple(c.bgMain));
    s.setProperty('--ide-surface-rgb', hexToRgbTriple(c.bgSurface));
    s.setProperty('--ide-elevated-rgb', hexToRgbTriple(c.bgElevated));
    s.setProperty('--ide-hover-rgb', hexToRgbTriple(bgHover));
    s.setProperty('--ide-text-rgb', hexToRgbTriple(c.textPrimary));
    s.setProperty('--ide-muted-rgb', hexToRgbTriple(c.textSecondary));
    s.setProperty('--ide-accent-rgb', hexToRgbTriple(c.accent));
    s.setProperty('--ide-accent2-rgb', hexToRgbTriple(c.accentSecondary));
    s.setProperty('--ide-accent3-rgb', hexToRgbTriple(c.accentTertiary));

    s.setProperty('--scrollbar-thumb', mixHex(c.bgElevated, c.accent, 0.35));
    s.setProperty('--scrollbar-thumb-hover', c.accent);

    root.setAttribute('data-custom-glow', c.ambientGlow);
  }

  function clearCustomVars() {
    if (typeof document === 'undefined' || !document.documentElement) return;
    var root = document.documentElement;
    var s = root.style;
    for (var idx = 0; idx < CUSTOM_VAR_NAMES.length; idx++) {
      s.removeProperty(CUSTOM_VAR_NAMES[idx]);
    }
    root.removeAttribute('data-custom-glow');
  }

  function updateToggleButton(theme) {
    var btn = typeof document !== 'undefined' ? document.getElementById('btn-theme-toggle') : null;
    if (!btn) return;
    var meta = THEME_MAP[theme] || THEME_MAP[DEFAULT_THEME];
    var labelEl = btn.querySelector('[data-theme-label]');
    var dotEl = btn.querySelector('[data-theme-dot]');

    if (labelEl) {
      labelEl.textContent = meta.name;
    } else {
      btn.textContent = meta.name;
    }

    if (dotEl) {
      if (theme === 'custom') {
        var cfg = getCustomConfig();
        dotEl.style.background = 'linear-gradient(135deg, ' + cfg.accent + ' 0%, ' + cfg.accentSecondary + ' 100%)';
      } else {
        dotEl.style.background = meta.dot;
      }
    }

    btn.setAttribute('title', 'Theme: ' + meta.name + ' — Klicken für Theme Studio');
  }

  function get() {
    var profile = getActiveProfile();
    var profileId = getProfileId(profile);

    var stored = readStorage(THEME_STORAGE_PREFIX + profileId);
    if (isValidTheme(stored)) return stored;

    var profileTheme = profile && profile.data && profile.data.theme;
    if (isValidTheme(profileTheme)) return profileTheme;

    if (profileId !== 'default') {
      var fallback = readStorage(THEME_STORAGE_PREFIX + 'default');
      if (isValidTheme(fallback)) return fallback;
    }

    return DEFAULT_THEME;
  }

  function applyTheme(theme) {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('data-theme', theme);
    }
    if (theme === 'custom') {
      applyCustomVars(getCustomConfig());
    } else {
      lastNonCustomTheme = theme;
      clearCustomVars();
    }
    updateToggleButton(theme);
  }

  function persistToProfile(payload) {
    var profile = getActiveProfile();
    if (!profile) return;
    try {
      if (global.ProfileEngine) {
        if (typeof global.ProfileEngine.saveProfileData === 'function') {
          global.ProfileEngine.saveProfileData(payload);
          return;
        }
        if (typeof global.ProfileEngine.updateActiveData === 'function') {
          global.ProfileEngine.updateActiveData(payload);
          return;
        }
      }
      if (profile.data && typeof profile.data === 'object') {
        if (payload.theme !== undefined) profile.data.theme = payload.theme;
        if (payload.customTheme !== undefined) profile.data.customTheme = payload.customTheme;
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
    writeStorage(THEME_STORAGE_PREFIX + profileId, theme);
    if (profileId === 'default') {
      writeStorage(THEME_STORAGE_PREFIX + 'default', theme);
    }

    if (!opts.skipProfileSave) {
      persistToProfile({ theme: theme });
    }

    refreshModalState();

    try {
      if (typeof CustomEvent === 'function') {
        global.dispatchEvent(new CustomEvent('studyhub:themechange', { detail: { theme: theme } }));
      }
    } catch (e) {}

    return theme;
  }

  function persistCustomConfig(cfg) {
    var profile = getActiveProfile();
    var profileId = getProfileId(profile);
    var json = JSON.stringify(cfg);
    writeStorage(CUSTOM_STORAGE_PREFIX + profileId, json);
    if (profileId === 'default') {
      writeStorage(CUSTOM_STORAGE_PREFIX + 'default', json);
    }
    persistToProfile({ theme: get(), customTheme: cfg });
  }

  function setCustomConfig(patch, options) {
    var opts = options || {};
    var current = getCustomConfig();
    var merged = {};
    var key;
    for (key in current) {
      if (Object.prototype.hasOwnProperty.call(current, key)) {
        merged[key] = current[key];
      }
    }
    if (patch && typeof patch === 'object') {
      for (key in patch) {
        if (Object.prototype.hasOwnProperty.call(patch, key)) {
          merged[key] = patch[key];
        }
      }
    }
    var next = sanitizeCustomConfig(merged);

    if (get() === 'custom') {
      applyCustomVars(next);
      updateToggleButton('custom');
    }

    if (opts.debounce) {
      if (persistTimer) clearTimeout(persistTimer);
      persistTimer = setTimeout(function () {
        persistCustomConfig(next);
      }, 250);
    } else {
      if (persistTimer) {
        clearTimeout(persistTimer);
        persistTimer = null;
      }
      persistCustomConfig(next);
    }

    return next;
  }

  function syncFromProfile() {
    var profile = getActiveProfile();
    var profileId = getProfileId(profile);
    var profileTheme = profile && profile.data && profile.data.theme;
    var storedTheme = readStorage(THEME_STORAGE_PREFIX + profileId);

    var resolvedTheme = isValidTheme(profileTheme)
      ? profileTheme
      : (isValidTheme(storedTheme) ? storedTheme : DEFAULT_THEME);

    var profileCustom = profile && profile.data && profile.data.customTheme;
    if (profileCustom && typeof profileCustom === 'object') {
      var cleanCustom = sanitizeCustomConfig(profileCustom);
      writeStorage(CUSTOM_STORAGE_PREFIX + profileId, JSON.stringify(cleanCustom));
    }

    applyTheme(resolvedTheme);
    writeStorage(THEME_STORAGE_PREFIX + profileId, resolvedTheme);
    refreshModalState();
    return resolvedTheme;
  }

  // --- Theme Studio Modal ---

  var COLOR_FIELDS = [
    { key: 'bgMain', label: 'Hintergrund' },
    { key: 'bgSurface', label: 'Flächen' },
    { key: 'bgElevated', label: 'Karten' },
    { key: 'accent', label: 'Akzent 1' },
    { key: 'accentSecondary', label: 'Akzent 2' },
    { key: 'accentTertiary', label: 'Akzent 3' },
    { key: 'textPrimary', label: 'Text' },
    { key: 'textSecondary', label: 'Sekundärtext' }
  ];

  function buildPresetCardHtml(t, activeId) {
    var isActive = t.id === activeId;
    var pal = t.palette || getCustomConfig();
    var r = t.radius || '10px';
    var frameExtra = '';
    var headerExtra = 'border-color:' + mixHex(pal.bgElevated, pal.textPrimary, 0.12) + ';';
    var cardExtra = '';
    if (t.id === 'metropolis') {
      frameExtra = 'clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px));';
      cardExtra = 'border-left:2px solid ' + pal.accent + ';';
    } else if (t.id === 'wilderness') {
      cardExtra = 'box-shadow:inset 0 0 0 1px rgba(216,179,82,0.35);';
    } else if (t.id === 'ashen') {
      cardExtra = 'border:1px solid rgba(200,162,88,0.32);box-shadow:inset 0 1px 0 rgba(237,230,217,0.12);';
    } else if (t.id === 'lab') {
      headerExtra = 'border-bottom:1.5px solid transparent;border-image:linear-gradient(90deg,' + pal.accent + ',' + pal.accentSecondary + ') 1;';
      cardExtra = 'border-left:2px solid ' + pal.accent + ';';
    } else if (t.id === 'miami') {
      headerExtra = 'border-bottom:1.5px solid transparent;border-image:linear-gradient(90deg,' + pal.accent + ',' + pal.accentSecondary + ') 1;';
    } else if (t.id === 'terminal') {
      frameExtra = 'background-image:repeating-linear-gradient(to bottom,rgba(52,211,153,0.08) 0px,rgba(52,211,153,0.08) 1px,transparent 1px,transparent 3px);';
      cardExtra = 'border:1px solid rgba(52,211,153,0.32);';
    }
    return (
      '<button type="button" data-theme-card="' + t.id + '" ' +
      'class="group relative text-left p-2.5 rounded-xl border transition flex flex-col gap-2 ' +
      (isActive
        ? 'border-ide-accent bg-ide-elevated ring-2 ring-ide-accent/40'
        : 'border-ide-border bg-ide-surface hover:bg-ide-elevated hover:border-ide-accent/50') +
      '">' +
      // Miniature UI Mockup
      '<div class="w-full h-16 overflow-hidden border flex flex-col" style="background:' + pal.bgMain + ';border-color:' + mixHex(pal.bgElevated, pal.textPrimary, 0.16) + ';border-radius:' + r + ';' + frameExtra + '">' +
        '<div class="h-3.5 px-1.5 flex items-center justify-between border-b" style="background:' + pal.bgSurface + ';' + headerExtra + '">' +
          '<div class="flex items-center gap-1">' +
            '<span class="w-1.5 h-1.5 rounded-full" style="background:' + pal.accent + ';"></span>' +
            '<span class="w-6 h-1 rounded-full" style="background:' + pal.textSecondary + ';opacity:0.6;"></span>' +
          '</div>' +
          '<span class="px-1.5 py-0.5 text-[7px] font-bold leading-none" style="background:' + pal.accent + ';color:' + getContrastText(pal.accent) + ';border-radius:9999px;">CTA</span>' +
        '</div>' +
        '<div class="flex-1 flex gap-1 p-1">' +
          '<div class="w-4 h-full rounded-sm" style="background:' + pal.bgSurface + ';"></div>' +
          '<div class="flex-1 grid grid-cols-2 gap-1">' +
            '<div class="rounded-sm p-1 flex flex-col justify-between" style="background:' + pal.bgElevated + ';border-radius:calc(' + r + ' * 0.5);' + cardExtra + '">' +
              '<span class="w-4 h-1 rounded-full" style="background:' + pal.textPrimary + ';opacity:0.85;"></span>' +
              '<span class="w-5 h-1 rounded-full" style="background:' + pal.accentSecondary + ';"></span>' +
            '</div>' +
            '<div class="rounded-sm p-1 flex flex-col justify-between" style="background:' + pal.bgElevated + ';border-radius:calc(' + r + ' * 0.5);' + cardExtra + '">' +
              '<span class="w-3 h-1 rounded-full" style="background:' + pal.textPrimary + ';opacity:0.85;"></span>' +
              '<span class="w-5 h-1 rounded-full" style="background:' + pal.accentTertiary + ';"></span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      // Title & Subtitle
      '<div class="flex items-start justify-between gap-1.5">' +
        '<div class="min-w-0">' +
          '<div class="text-xs font-semibold text-ide-text truncate">' + t.name + '</div>' +
          '<div class="text-[11px] text-ide-muted leading-tight line-clamp-2">' + t.subtitle + '</div>' +
        '</div>' +
        '<span data-theme-check class="' + (isActive ? 'flex' : 'hidden') + ' w-4 h-4 rounded-full bg-ide-accent text-white items-center justify-center shrink-0 text-[10px] font-bold">✓</span>' +
      '</div>' +
      '</button>'
    );
  }

  function ensureModal() {
    if (typeof document === 'undefined') return null;
    var existing = document.getElementById('theme-studio-modal');
    if (existing) return existing;

    var modal = document.createElement('div');
    modal.id = 'theme-studio-modal';
    modal.className = 'hidden fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-sm';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'theme-studio-title');

    var activeId = get();
    var cardsHtml = '';
    for (var k = 0; k < THEMES.length; k++) {
      cardsHtml += buildPresetCardHtml(THEMES[k], activeId);
    }

    var colorInputsHtml = '';
    for (var c = 0; c < COLOR_FIELDS.length; c++) {
      var f = COLOR_FIELDS[c];
      colorInputsHtml +=
        '<label class="flex items-center justify-between gap-2 p-2 rounded-lg bg-ide-surface border border-ide-border cursor-pointer hover:border-ide-accent/50 transition">' +
          '<span class="text-xs text-ide-text font-medium truncate">' + f.label + '</span>' +
          '<span class="flex items-center gap-1.5 shrink-0">' +
            '<span data-color-hex="' + f.key + '" class="text-[11px] font-mono text-ide-muted uppercase"></span>' +
            '<input type="color" data-color-input="' + f.key + '" class="w-6 h-6 rounded border-0 bg-transparent cursor-pointer p-0" />' +
          '</span>' +
        '</label>';
    }

    modal.innerHTML =
      '<div class="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-ide-bg border border-ide-border shadow-2xl overflow-hidden">' +
        // Header
        '<div class="px-4 sm:px-5 py-3.5 border-b border-ide-border bg-ide-surface flex items-center justify-between gap-3 shrink-0">' +
          '<div>' +
            '<h2 id="theme-studio-title" class="text-sm sm:text-base font-bold text-ide-text">Theme &amp; Farbstudio</h2>' +
            '<p class="text-xs text-ide-muted">Wähle ein Preset oder gestalte deine eigene Farbpalette.</p>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
            '<button type="button" id="btn-open-custom-studio" class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-ide-elevated hover:bg-ide-hover text-ide-text border border-ide-border transition">Farben anpassen</button>' +
            '<button type="button" id="btn-close-theme-studio" aria-label="Schließen" class="w-8 h-8 rounded-lg flex items-center justify-center text-ide-muted hover:text-ide-text hover:bg-ide-elevated transition text-lg leading-none">&times;</button>' +
          '</div>' +
        '</div>' +
        // Scrollable Body
        '<div class="p-4 sm:p-5 overflow-y-auto space-y-5">' +
          '<div id="theme-preset-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' +
            cardsHtml +
          '</div>' +
          // Custom Color Studio
          '<div id="custom-theme-studio" class="' + (activeId === 'custom' ? '' : 'hidden ') + 'p-3.5 sm:p-4 rounded-xl bg-ide-elevated/60 border border-ide-border space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div>' +
                '<h3 class="text-xs sm:text-sm font-bold text-ide-text">Custom-Farbstudio</h3>' +
                '<p class="text-[11px] text-ide-muted">Live-Vorschau — Änderungen werden automatisch gespeichert.</p>' +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" id="btn-custom-copy-preset" class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-ide-surface hover:bg-ide-hover text-ide-text border border-ide-border transition">Preset kopieren</button>' +
                '<button type="button" id="btn-custom-reset" class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-ide-surface hover:bg-ide-hover text-ide-muted hover:text-ide-text border border-ide-border transition">Zurücksetzen</button>' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">' +
              colorInputsHtml +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">' +
              '<div class="space-y-1.5">' +
                '<div class="text-xs font-medium text-ide-text">Ecken-Stil</div>' +
                '<div class="grid grid-cols-3 gap-1.5" data-style-group="borderRadius">' +
                  '<button type="button" data-style-val="sharp" class="px-2 py-1.5 rounded-lg text-xs font-medium border border-ide-border bg-ide-surface text-ide-text transition">Kantig</button>' +
                  '<button type="button" data-style-val="default" class="px-2 py-1.5 rounded-lg text-xs font-medium border border-ide-border bg-ide-surface text-ide-text transition">Standard</button>' +
                  '<button type="button" data-style-val="round" class="px-2 py-1.5 rounded-lg text-xs font-medium border border-ide-border bg-ide-surface text-ide-text transition">Rund</button>' +
                '</div>' +
              '</div>' +
              '<div class="space-y-1.5">' +
                '<div class="text-xs font-medium text-ide-text">Ambient-Glow</div>' +
                '<div class="grid grid-cols-3 gap-1.5" data-style-group="ambientGlow">' +
                  '<button type="button" data-style-val="off" class="px-2 py-1.5 rounded-lg text-xs font-medium border border-ide-border bg-ide-surface text-ide-text transition">Aus</button>' +
                  '<button type="button" data-style-val="subtle" class="px-2 py-1.5 rounded-lg text-xs font-medium border border-ide-border bg-ide-surface text-ide-text transition">Dezent</button>' +
                  '<button type="button" data-style-val="vivid" class="px-2 py-1.5 rounded-lg text-xs font-medium border border-ide-border bg-ide-surface text-ide-text transition">Intensiv</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    bindModalEvents(modal);
    return modal;
  }

  function bindModalEvents(modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closePicker();
    });

    var closeBtn = modal.querySelector('#btn-close-theme-studio');
    if (closeBtn) closeBtn.addEventListener('click', closePicker);

    var openCustomBtn = modal.querySelector('#btn-open-custom-studio');
    if (openCustomBtn) {
      openCustomBtn.addEventListener('click', function () {
        set('custom');
        var studio = modal.querySelector('#custom-theme-studio');
        if (studio && typeof studio.scrollIntoView === 'function') {
          studio.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    var cards = modal.querySelectorAll('[data-theme-card]');
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener('click', function () {
        var id = this.getAttribute('data-theme-card');
        if (id) set(id);
      });
    }

    var colorInputs = modal.querySelectorAll('[data-color-input]');
    for (var j = 0; j < colorInputs.length; j++) {
      colorInputs[j].addEventListener('input', function () {
        var key = this.getAttribute('data-color-input');
        var val = this.value;
        var hexLabel = modal.querySelector('[data-color-hex="' + key + '"]');
        if (hexLabel) hexLabel.textContent = val;
        var patch = {};
        patch[key] = val;
        if (get() !== 'custom') set('custom');
        setCustomConfig(patch, { debounce: true });
      });
    }

    var styleButtons = modal.querySelectorAll('[data-style-group] [data-style-val]');
    for (var s = 0; s < styleButtons.length; s++) {
      styleButtons[s].addEventListener('click', function () {
        var group = this.parentNode.getAttribute('data-style-group');
        var val = this.getAttribute('data-style-val');
        var patch = {};
        patch[group] = val;
        if (get() !== 'custom') set('custom');
        setCustomConfig(patch);
        refreshModalState();
      });
    }

    var copyBtn = modal.querySelector('#btn-custom-copy-preset');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var sourceTheme = THEME_MAP[lastNonCustomTheme] || THEME_MAP[DEFAULT_THEME];
        if (sourceTheme && sourceTheme.palette) {
          setCustomConfig(sourceTheme.palette);
          if (get() !== 'custom') set('custom');
          refreshModalState();
        }
      });
    }

    var resetBtn = modal.querySelector('#btn-custom-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        setCustomConfig(DEFAULT_CUSTOM);
        if (get() !== 'custom') set('custom');
        refreshModalState();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closePicker();
      }
    });
  }

  function refreshModalState() {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('theme-studio-modal');
    if (!modal) return;

    var activeId = get();
    var cards = modal.querySelectorAll('[data-theme-card]');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var id = card.getAttribute('data-theme-card');
      var isActive = id === activeId;
      var check = card.querySelector('[data-theme-check]');
      if (isActive) {
        card.className = card.className
          .replace('border-ide-border bg-ide-surface hover:bg-ide-elevated hover:border-ide-accent/50', '')
          .trim() + ' border-ide-accent bg-ide-elevated ring-2 ring-ide-accent/40';
        if (check) {
          check.classList.remove('hidden');
          check.classList.add('flex');
        }
      } else {
        card.className = card.className
          .replace('border-ide-accent bg-ide-elevated ring-2 ring-ide-accent/40', '')
          .trim() + ' border-ide-border bg-ide-surface hover:bg-ide-elevated hover:border-ide-accent/50';
        if (check) {
          check.classList.add('hidden');
          check.classList.remove('flex');
        }
      }
    }

    var studio = modal.querySelector('#custom-theme-studio');
    if (studio) {
      if (activeId === 'custom') studio.classList.remove('hidden');
      else studio.classList.add('hidden');
    }

    var cfg = getCustomConfig();
    for (var c = 0; c < COLOR_FIELDS.length; c++) {
      var key = COLOR_FIELDS[c].key;
      var input = modal.querySelector('[data-color-input="' + key + '"]');
      var hexEl = modal.querySelector('[data-color-hex="' + key + '"]');
      if (input) input.value = cfg[key];
      if (hexEl) hexEl.textContent = cfg[key];
    }

    var groups = ['borderRadius', 'ambientGlow'];
    for (var g = 0; g < groups.length; g++) {
      var grpName = groups[g];
      var btns = modal.querySelectorAll('[data-style-group="' + grpName + '"] [data-style-val]');
      for (var b = 0; b < btns.length; b++) {
        var btn = btns[b];
        var active = btn.getAttribute('data-style-val') === cfg[grpName];
        if (active) {
          btn.classList.add('border-ide-accent', 'bg-ide-accent/20', 'text-ide-accent');
          btn.classList.remove('border-ide-border', 'bg-ide-surface');
        } else {
          btn.classList.remove('border-ide-accent', 'bg-ide-accent/20', 'text-ide-accent');
          btn.classList.add('border-ide-border', 'bg-ide-surface');
        }
      }
    }
  }

  function openPicker() {
    var modal = ensureModal();
    if (!modal) return;
    refreshModalState();
    modal.classList.remove('hidden');
  }

  function closePicker() {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('theme-studio-modal');
    if (modal) modal.classList.add('hidden');
  }

  function toggle() {
    openPicker();
    return get();
  }

  function getThemes() {
    return THEMES.slice();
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
    DEFAULT_CUSTOM: DEFAULT_CUSTOM,
    get: get,
    set: set,
    toggle: toggle,
    openPicker: openPicker,
    closePicker: closePicker,
    getThemes: getThemes,
    getCustomConfig: getCustomConfig,
    setCustomConfig: setCustomConfig,
    applyCustomVars: applyCustomVars,
    clearCustomVars: clearCustomVars,
    hexToRgbTriple: hexToRgbTriple,
    mixHex: mixHex,
    getContrastText: getContrastText,
    init: init,
    syncFromProfile: syncFromProfile
  };

  init();
})(window);
