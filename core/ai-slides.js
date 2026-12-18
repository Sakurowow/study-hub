/* =========================================================================
   CORE/AI-SLIDES.JS — INTERAKTIVE 16:9 KI-ERKLÄRFOLIEN FÜR ALLE VORLESUNGEN
   Generiert aus jeder Vorlesung ein visuell hochwertiges Foliendeck
   mit 3 Designer-Themes (Midnight, Aurora, Editorial), Vollbild & Tastatur.
   ========================================================================= */

(function (global) {
  'use strict';

  const OPEN_KEY = 'study_hub_ai_slides_open';
  const THEME_KEY = 'study_hub_ai_slides_theme';

  const THEMES = {
    midnight: {
      name: 'Midnight',
      stage: 'background: linear-gradient(135deg, #0d101b 0%, #15192b 100%); color: #e6e9f2;',
      card: 'background: rgba(255,255,255,0.04); border: 1px solid rgba(148,163,184,0.18);',
      accent: '#38bdf8',
      muted: '#94a3b8',
    },
    aurora: {
      name: 'Aurora',
      stage: 'background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #0f293a 100%); color: #f1f5f9;',
      card: 'background: rgba(255,255,255,0.06); border: 1px solid rgba(56,189,248,0.22);',
      accent: '#2dd4bf',
      muted: '#cbd5e1',
    },
    editorial: {
      name: 'Editorial',
      stage: 'background: linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%); color: #0f172a;',
      card: 'background: #ffffff; border: 1px solid #cbd5e1; box-shadow: 0 4px 16px rgba(15,23,42,0.06);',
      accent: '#2563eb',
      muted: '#475569',
    },
  };

  let isOpen = true;
  let themeKey = 'midnight';
  let slideIdx = 0;
  let slides = [];
  let containerEl = null;
  let fullscreen = false;

  function loadPrefs() {
    try {
      const o = localStorage.getItem(OPEN_KEY);
      if (o !== null) isOpen = o !== 'false';
      const t = localStorage.getItem(THEME_KEY);
      if (t && THEMES[t]) themeKey = t;
    } catch (_) {}
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function splitBullets(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const parts = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
    if (parts.length <= 1) return [clean];
    const out = [];
    for (let i = 0; i < parts.length && out.length < 3; i++) {
      out.push(parts[i]);
    }
    return out;
  }

  function buildDeck(lecture, subj) {
    if (!lecture) return [];
    const deck = [];
    const subjName = (subj && subj.name) || 'Studium';
    const secs = lecture.sections || [];

    // 1. Cover
    deck.push({
      type: 'cover',
      kicker: `${subjName} · ${lecture.number ? 'Vorlesung ' + lecture.number : 'Überblick'}`,
      title: lecture.title || 'Vorlesung',
      subtitle: lecture.subtitle || 'Kompakt & verständlich erklärt',
      pills: secs.slice(0, 5).map(s => s.heading),
    });

    // 2. Lernziele
    if (Array.isArray(lecture.learningGoals) && lecture.learningGoals.length) {
      deck.push({
        type: 'goals',
        kicker: 'Lernziele',
        title: 'Was du nach dieser Vorlesung kannst',
        items: lecture.learningGoals.slice(0, 6),
      });
    }

    // 3. Erklärfolien je Abschnitt
    secs.forEach((sec, idx) => {
      deck.push({
        type: 'section',
        kicker: `Konzept ${idx + 1} von ${secs.length}`,
        title: sec.heading,
        bullets: splitBullets(sec.body),
        formula: sec.formula || '',
        isJava: Boolean(subj && subj.mode === 'code-java'),
      });
    });

    // 4. Prüfungsfallen
    if (Array.isArray(lecture.examTraps) && lecture.examTraps.length) {
      deck.push({
        type: 'traps',
        kicker: 'Prüfungs-Radar',
        title: 'Typische Fallen & Klausur-Tipps',
        items: lecture.examTraps.slice(0, 4),
      });
    }

    // 5. Takeaway
    deck.push({
      type: 'takeaway',
      kicker: 'Zusammenfassung',
      title: 'Bereit zum Festigen?',
      summary: secs.slice(0, 3).map(s => s.heading),
      hideExercises: Boolean(subj && subj.hideExercises),
    });

    return deck;
  }

  function renderSlideBody(s, th) {
    if (s.type === 'cover') {
      return `
        <div class="h-full flex flex-col justify-center gap-4 p-6 sm:p-10">
          <span class="text-xs font-mono uppercase tracking-widest font-bold" style="color:${th.accent}">${esc(s.kicker)}</span>
          <h2 class="text-2xl sm:text-4xl font-extrabold leading-tight">${esc(s.title)}</h2>
          <p class="text-sm sm:text-base max-w-2xl" style="color:${th.muted}">${esc(s.subtitle)}</p>
          ${s.pills.length ? `<div class="flex flex-wrap gap-2 pt-2">${s.pills.map(p => `<span class="px-3 py-1 rounded-full text-xs font-semibold" style="${th.card}">${esc(p)}</span>`).join('')}</div>` : ''}
        </div>`;
    }
    if (s.type === 'goals') {
      return `
        <div class="h-full flex flex-col justify-center gap-4 p-6 sm:p-8">
          <div>
            <span class="text-xs font-mono uppercase tracking-widest font-bold" style="color:${th.accent}">${esc(s.kicker)}</span>
            <h3 class="text-xl sm:text-2xl font-extrabold mt-1">${esc(s.title)}</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${s.items.map((g, i) => `
              <div class="rounded-xl p-3.5 flex items-start gap-3" style="${th.card}">
                <span class="font-mono text-xs font-extrabold px-2 py-0.5 rounded" style="background:${th.accent}22; color:${th.accent}">0${i + 1}</span>
                <span class="text-xs sm:text-sm leading-relaxed">${esc(g)}</span>
              </div>`).join('')}
          </div>
        </div>`;
    }
    if (s.type === 'section') {
      const hasFormula = Boolean(s.formula);
      return `
        <div class="h-full flex flex-col justify-center gap-4 p-6 sm:p-8">
          <div>
            <span class="text-xs font-mono uppercase tracking-widest font-bold" style="color:${th.accent}">${esc(s.kicker)}</span>
            <h3 class="text-xl sm:text-2xl font-extrabold mt-1">${esc(s.title)}</h3>
          </div>
          <div class="grid grid-cols-1 ${hasFormula ? 'lg:grid-cols-12' : ''} gap-4 items-start">
            <div class="${hasFormula ? 'lg:col-span-6' : ''} space-y-2.5">
              ${s.bullets.map(b => `
                <div class="rounded-xl p-3 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5" style="${th.card}">
                  <span style="color:${th.accent}" class="font-bold mt-0.5">▸</span>
                  <span>${esc(b)}</span>
                </div>`).join('')}
            </div>
            ${hasFormula ? `
              <div class="lg:col-span-6 rounded-xl p-3.5 font-mono text-xs overflow-x-auto" style="background:#0b0e17; color:#e2e8f0; border:1px solid rgba(56,189,248,0.28);">
                <div class="text-[10px] uppercase tracking-wider mb-1.5" style="color:${th.accent}">Beispiel / Formel</div>
                <pre class="whitespace-pre-wrap leading-relaxed">${esc(s.formula)}</pre>
              </div>` : ''}
          </div>
        </div>`;
    }
    if (s.type === 'traps') {
      return `
        <div class="h-full flex flex-col justify-center gap-4 p-6 sm:p-8">
          <div>
            <span class="text-xs font-mono uppercase tracking-widest font-bold text-ide-red">${esc(s.kicker)}</span>
            <h3 class="text-xl sm:text-2xl font-extrabold mt-1">${esc(s.title)}</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${s.items.map((t, i) => `
              <div class="rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed" style="background:rgba(248,113,113,0.10); border:1px solid rgba(248,113,113,0.35);">
                <div class="text-[11px] font-bold text-ide-red mb-1">⚠ Falle ${i + 1}</div>
                <div>${esc(t)}</div>
              </div>`).join('')}
          </div>
        </div>`;
    }
    return `
      <div class="h-full flex flex-col justify-center items-start gap-4 p-6 sm:p-10">
        <span class="text-xs font-mono uppercase tracking-widest font-bold" style="color:${th.accent}">${esc(s.kicker)}</span>
        <h3 class="text-2xl sm:text-3xl font-extrabold">${esc(s.title)}</h3>
        <div class="flex flex-wrap gap-2">
          ${(s.summary || []).map(x => `<span class="px-3 py-1 rounded-lg text-xs" style="${th.card}">✓ ${esc(x)}</span>`).join('')}
        </div>
        <div class="flex flex-wrap gap-2.5 pt-2">
          <button onclick="if(typeof switchMainView==='function')switchMainView('flashcards')" class="px-4 py-2 rounded-xl text-xs font-extrabold" style="background:${th.accent}; color:#0d0f17;">🗂️ Karteikarten üben</button>
          ${s.hideExercises
            ? `<button onclick="if(typeof switchMainView==='function')switchMainView('studio')" class="px-4 py-2 rounded-xl text-xs font-bold" style="${th.card}">🎨 Design Studio →</button>`
            : `<button onclick="if(typeof switchMainView==='function')switchMainView('exercises')" class="px-4 py-2 rounded-xl text-xs font-bold" style="${th.card}">🎯 Aufgaben lösen →</button>`}
        </div>
      </div>`;
  }

  let embeddedMode = false;

  function render() {
    if (!containerEl) return;
    const th = THEMES[themeKey] || THEMES.midnight;
    const cur = slides[slideIdx] || slides[0];
    const pct = slides.length ? Math.round(((slideIdx + 1) / slides.length) * 100) : 0;

    if (embeddedMode) {
      containerEl.innerHTML = `
        <div class="${fullscreen ? 'fixed inset-0 z-[70] bg-ide-bg p-4 flex flex-col gap-3' : ''}">
          <div class="px-4 py-2 border-b border-ide-border bg-ide-elevated/40 flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-mono text-ide-muted">Folie ${slideIdx + 1} / ${slides.length}</span>
            <div class="flex items-center gap-1.5 flex-wrap">
              <select onchange="AiSlides.setTheme(this.value)" class="bg-ide-bg border border-ide-border rounded-lg px-2 py-1 text-[11px] text-white">
                ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}" ${k === themeKey ? 'selected' : ''}>Theme: ${v.name}</option>`).join('')}
              </select>
              <button onclick="AiSlides.prev()" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-white">←</button>
              <button onclick="AiSlides.next()" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-white">→</button>
              <button onclick="AiSlides.toggleFullscreen()" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-white">${fullscreen ? '🗗' : '⛶'}</button>
            </div>
          </div>
          ${cur ? `
            <div class="p-3 sm:p-4 ${fullscreen ? 'flex-1 flex flex-col justify-center' : ''}">
              <div class="w-full aspect-[16/9] min-h-[280px] rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between" style="${th.stage}">
                <div class="flex-1 overflow-y-auto">${renderSlideBody(cur, th)}</div>
                <div class="h-1 w-full bg-black/25"><div class="h-full transition-all duration-300" style="width:${pct}%; background:${th.accent};"></div></div>
              </div>
              <div class="flex items-center justify-center gap-1.5 mt-2.5 flex-wrap">
                ${slides.map((_, i) => `<button onclick="AiSlides.go(${i})" class="h-2 rounded-full transition-all ${i === slideIdx ? 'w-6 bg-ide-blue' : 'w-2 bg-ide-border hover:bg-ide-muted'}"></button>`).join('')}
              </div>
            </div>` : ''}
        </div>`;
      return;
    }

    containerEl.innerHTML = `
      <div class="${fullscreen ? 'fixed inset-0 z-[70] bg-ide-bg p-4 flex flex-col gap-3' : 'rounded-2xl bg-ide-surface border border-ide-border overflow-hidden'}">
        <div class="px-4 py-2.5 border-b border-ide-border bg-ide-elevated/60 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <button onclick="AiSlides.toggleOpen()" class="px-3 py-1 rounded-lg text-xs font-bold border transition ${isOpen ? 'bg-ide-blue/15 text-ide-blue border-ide-blue/40' : 'bg-ide-bg text-ide-muted border-ide-border'}">
              ✨ KI-Erklärfolien: ${isOpen ? 'AN' : 'AUS'}
            </button>
            ${isOpen ? `<span class="text-[11px] font-mono text-ide-muted">Folie ${slideIdx + 1} / ${slides.length}</span>` : ''}
          </div>
          ${isOpen ? `
            <div class="flex items-center gap-1.5 flex-wrap">
              <select onchange="AiSlides.setTheme(this.value)" class="bg-ide-bg border border-ide-border rounded-lg px-2 py-1 text-[11px] text-white">
                ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}" ${k === themeKey ? 'selected' : ''}>Theme: ${v.name}</option>`).join('')}
              </select>
              <button onclick="AiSlides.prev()" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-white">←</button>
              <button onclick="AiSlides.next()" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-white">→</button>
              <button onclick="AiSlides.toggleFullscreen()" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-white">${fullscreen ? '🗗' : '⛶'}</button>
            </div>` : ''}
        </div>
        ${isOpen && cur ? `
          <div class="p-3 sm:p-4 ${fullscreen ? 'flex-1 flex flex-col justify-center' : ''}">
            <div class="w-full aspect-[16/9] min-h-[280px] rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between" style="${th.stage}">
              <div class="flex-1 overflow-y-auto">${renderSlideBody(cur, th)}</div>
              <div class="h-1 w-full bg-black/25"><div class="h-full transition-all duration-300" style="width:${pct}%; background:${th.accent};"></div></div>
            </div>
            <div class="flex items-center justify-center gap-1.5 mt-2.5 flex-wrap">
              ${slides.map((_, i) => `<button onclick="AiSlides.go(${i})" class="h-2 rounded-full transition-all ${i === slideIdx ? 'w-6 bg-ide-blue' : 'w-2 bg-ide-border hover:bg-ide-muted'}"></button>`).join('')}
            </div>
          </div>` : ''}
      </div>`;
  }

  function renderInto(el, lecture, subj) {
    loadPrefs();
    embeddedMode = false;
    containerEl = el;
    slides = buildDeck(lecture, subj);
    slideIdx = 0;
    render();
  }

  function renderEmbedded(el, lecture, subj) {
    loadPrefs();
    embeddedMode = true;
    containerEl = el;
    slides = buildDeck(lecture, subj);
    slideIdx = 0;
    render();
  }

  global.AiSlides = {
    renderInto,
    renderEmbedded,
    toggleOpen() { isOpen = !isOpen; try { localStorage.setItem(OPEN_KEY, String(isOpen)); } catch (_) {} render(); },
    setTheme(k) { if (THEMES[k]) { themeKey = k; try { localStorage.setItem(THEME_KEY, k); } catch (_) {} render(); } },
    prev() { if (slideIdx > 0) { slideIdx--; render(); } },
    next() { if (slideIdx < slides.length - 1) { slideIdx++; render(); } },
    go(i) { if (i >= 0 && i < slides.length) { slideIdx = i; render(); } },
    toggleFullscreen() { fullscreen = !fullscreen; render(); },
  };
})(window);
