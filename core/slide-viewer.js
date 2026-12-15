/* =========================================================================
   CORE/SLIDE-VIEWER.JS — POWERPOINT-STYLE EMBEDDED SLIDE VIEWER (PDF.JS)
   - Lädt Original-Vorlesungsfolien direkt über der Zusammenfassung
   - 1-Klick-Toggle "📽️ Original-Folien: AN / AUS" (localStorage persistiert)
   - Prev/Next, Klickzonen, Pfeiltasten, Folien-Sprung, Slider, Zoom, Vollbild
   - Extra-PDF-Pills, "↗ PDF öffnen", "📂 Lokale PDF" (FileReader -> ArrayBuffer)
   - Automatischer <iframe>-Fallback bei file:/// CORS oder Offline-CDN
   ========================================================================= */
const SlideViewer = (function () {
  const STORAGE_KEY = 'study_hub_slides_open';
  const PDFJS_WORKER_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  let isOpen = true;
  let currentLecture = null;
  let currentSubject = null;
  let currentContainer = null;
  let sources = [];          // [{ label, url, localData? }]
  let activeSourceIdx = 0;

  let pdfDoc = null;
  let currentPage = 1;
  let totalPages = 1;
  let zoomMode = 'fit';      // 'fit' | 'manual'
  let zoomScale = 1.0;
  let fallbackMode = false;
  let fallbackReason = '';
  let loadToken = 0;
  let activeRenderTask = null;
  let isStageHovered = false;
  let pseudoFullscreen = false;
  let listenersBound = false;
  let resizeTimer = null;

  // Cache locally picked PDFs per lecture id during session
  const localPdfCache = new Map(); // lectureId -> { label, data: Uint8Array }

  function loadPref() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      isOpen = v === null ? true : v !== 'false';
    } catch (e) {
      isOpen = true;
    }
  }

  function savePref() {
    try {
      localStorage.setItem(STORAGE_KEY, isOpen ? 'true' : 'false');
    } catch (e) {}
  }

  function configurePdfJs() {
    if (typeof window !== 'undefined' && window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
      if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_SRC;
      }
      return true;
    }
    return false;
  }

  function buildSources(lecture) {
    const list = [];
    if (lecture && lecture.slidesPdf) {
      list.push({ label: lecture.slidesLabel || 'Original-Folien', url: lecture.slidesPdf });
    }
    if (lecture && Array.isArray(lecture.extraPdfs)) {
      lecture.extraPdfs.forEach(ep => {
        if (ep && ep.url) {
          list.push({ label: ep.label || 'Zusatz-PDF', url: ep.url });
        }
      });
    }
    if (lecture && localPdfCache.has(lecture.id)) {
      const cached = localPdfCache.get(lecture.id);
      list.push({ label: `📂 ${cached.label}`, url: null, localData: cached.data, isLocal: true });
    }
    if (typeof AiSlides !== 'undefined') {
      list.push({ label: '✨ KI-Erklärfolien', isAiSlides: true });
    }
    return list;
  }

  function getActiveSource() {
    return sources[activeSourceIdx] || null;
  }

  function bindGlobalListeners() {
    if (listenersBound) return;
    listenersBound = true;

    window.addEventListener('keydown', (e) => {
      if (!isOpen || !currentContainer || !document.body.contains(currentContainer)) return;
      const lectureView = document.getElementById('view-lectures');
      if (lectureView && lectureView.classList.contains('hidden')) return;

      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const wrap = document.getElementById('sv-root');
      const isFocusedInside = wrap && document.activeElement && wrap.contains(document.activeElement);
      const inFs = Boolean(document.fullscreenElement) || pseudoFullscreen;
      if (!isFocusedInside && !isStageHovered && !inFs) return;

      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevPage();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        nextPage();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        zoomFit();
      } else if (e.key === 'Escape' && pseudoFullscreen) {
        e.preventDefault();
        toggleFullscreen();
      }
    });

    window.addEventListener('resize', () => {
      if (!isOpen || !pdfDoc || fallbackMode || zoomMode !== 'fit') return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => renderCurrentPage(), 120);
    });

    document.addEventListener('fullscreenchange', () => {
      updateFullscreenButton();
      if (pdfDoc && !fallbackMode) {
        setTimeout(() => renderCurrentPage(), 80);
      }
    });
  }

  function renderInto(containerEl, lecture, subj) {
    loadPref();
    bindGlobalListeners();
    currentContainer = containerEl;
    currentLecture = lecture || null;
    currentSubject = subj || null;
    sources = buildSources(lecture);
    activeSourceIdx = 0;
    currentPage = 1;
    totalPages = 1;
    zoomMode = 'fit';
    zoomScale = 1.0;
    pdfDoc = null;
    fallbackMode = false;
    fallbackReason = '';
    pseudoFullscreen = false;

    renderShell();
    if (isOpen && sources.length > 0) {
      loadActiveSource();
    }
  }

  function renderShell() {
    if (!currentContainer) return;
    const src = getActiveSource();
    const hasSources = sources.length > 0;
    const pdfHref = src && src.url ? escapeHtml(src.url) : '';

    const pillsHtml = sources.length > 1
      ? `<div class="flex flex-wrap items-center gap-1.5 px-4 py-2 border-b border-ide-border bg-ide-bg/60">
           <span class="text-[10px] font-bold uppercase tracking-wider text-ide-muted mr-1">Dokument:</span>
           ${sources.map((s, idx) => `
             <button onclick="SlideViewer.selectSource(${idx})"
               class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                 idx === activeSourceIdx
                   ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/60'
                   : 'bg-ide-surface text-ide-muted border-ide-border hover:text-white'
               }">${escapeHtml(s.label)}</button>`).join('')}
         </div>`
      : '';

    const toggleCls = isOpen
      ? 'bg-ide-blue/20 text-ide-blue border-ide-blue/60 shadow shadow-cyan-500/10'
      : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white';

    currentContainer.innerHTML = `
      <div id="sv-root" class="${pseudoFullscreen ? 'fixed inset-0 z-50 bg-ide-bg flex flex-col' : 'rounded-2xl bg-ide-surface border border-ide-border overflow-hidden'}">
        <!-- Header bar with prominent 1-click toggle -->
        <div class="px-4 py-3 bg-ide-elevated/75 border-b border-ide-border flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <button id="sv-toggle-btn" onclick="SlideViewer.toggleOpen()"
              class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition flex items-center gap-1.5 ${toggleCls}">
              <span>📽️ Folien:</span>
              <span class="font-mono">${isOpen ? 'AN' : 'AUS'}</span>
            </button>
            ${src ? `<span class="text-[11px] text-ide-muted truncate max-w-[220px] sm:max-w-[320px] font-mono">${escapeHtml(src.label)}</span>` : '<span class="text-[11px] text-ide-muted">Keine PDF hinterlegt</span>'}
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${pdfHref ? `<a id="sv-open-link" href="${pdfHref}" target="_blank" rel="noopener"
              class="px-2.5 py-1.5 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-[11px] font-semibold text-ide-blue transition">↗ PDF öffnen</a>` : ''}
            <label class="px-2.5 py-1.5 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-[11px] font-semibold text-ide-purple cursor-pointer transition">
              📂 Lokale PDF
              <input type="file" accept="application/pdf,.pdf" onchange="SlideViewer.loadLocalPdf(this.files[0])" class="hidden" />
            </label>
          </div>
        </div>

        ${isOpen ? `
          ${pillsHtml}
          <div id="sv-body" class="${pseudoFullscreen ? 'flex-1 flex flex-col min-h-0' : ''}">
            ${src && src.isAiSlides ? `<div id="sv-ai-stage"></div>` : (hasSources ? `
              <!-- PowerPoint-Style Controls -->
              <div class="px-3 sm:px-4 py-2 border-b border-ide-border bg-ide-elevated/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-1.5">
                  <button onclick="SlideViewer.prevPage()" title="Vorherige Folie (←)"
                    class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-white font-bold transition">◀</button>
                  <div class="flex items-center gap-1 px-2 py-1 rounded-lg bg-ide-bg border border-ide-border font-mono text-[11px]">
                    <span class="text-ide-muted">Folie</span>
                    <input id="sv-page-input" type="number" min="1" max="${totalPages}" value="${currentPage}"
                      onchange="SlideViewer.goToPage(this.value)"
                      onkeydown="if(event.key==='Enter'){this.blur(); SlideViewer.goToPage(this.value);}"
                      class="w-11 bg-ide-surface border border-ide-border rounded px-1 py-0.5 text-center text-white font-bold focus:outline-none focus:border-ide-blue" />
                    <span class="text-ide-muted">/ <span id="sv-page-total">${totalPages}</span></span>
                  </div>
                  <button onclick="SlideViewer.nextPage()" title="Nächste Folie (→)"
                    class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-white font-bold transition">▶</button>
                </div>

                <div class="flex items-center gap-2 flex-1 min-w-[120px] max-w-xs">
                  <input id="sv-slider" type="range" min="1" max="${Math.max(1, totalPages)}" value="${currentPage}"
                    oninput="SlideViewer.goToPage(this.value)"
                    class="w-full accent-[#2de2e6] cursor-pointer" />
                </div>

                <div class="flex items-center gap-1">
                  <button onclick="SlideViewer.zoomOut()" title="Verkleinern"
                    class="px-2 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-ide-text font-mono font-bold transition">−</button>
                  <button id="sv-zoom-fit-btn" onclick="SlideViewer.zoomFit()" title="An Fenster anpassen"
                    class="px-2 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-[11px] font-mono text-ide-blue font-semibold transition">Fit</button>
                  <button onclick="SlideViewer.zoomIn()" title="Vergrößern"
                    class="px-2 py-1 rounded-lg bg-ide-bg hover:bg-ide-hover border border-ide-border text-ide-text font-mono font-bold transition">+</button>
                  <button id="sv-fs-btn" onclick="SlideViewer.toggleFullscreen()" title="Vollbild"
                    class="ml-1 px-2.5 py-1 rounded-lg bg-ide-purple/20 hover:bg-ide-purple/30 border border-ide-purple/40 text-[11px] font-bold text-ide-purple transition">⛶ Vollbild</button>
                </div>
              </div>

              <!-- Slide Stage -->
              <div id="sv-stage" tabindex="0"
                onmouseenter="SlideViewer._setHover(true)" onmouseleave="SlideViewer._setHover(false)"
                class="relative bg-[#070510] ${pseudoFullscreen ? 'flex-1 overflow-auto' : 'min-h-[340px] max-h-[68vh] overflow-auto'} flex flex-col items-center justify-center p-2 sm:p-4 focus:outline-none select-none">
                <div id="sv-loading" class="flex flex-col items-center justify-center gap-2.5 py-16 text-xs text-ide-muted font-mono">
                  <span class="w-6 h-6 rounded-full border-2 border-ide-blue/30 border-t-ide-blue animate-spin"></span>
                  <span id="sv-loading-text">Lade Original-Folien...</span>
                </div>
                <div id="sv-canvas-wrap" class="hidden relative inline-flex items-center justify-center shadow-2xl rounded-lg overflow-hidden bg-white">
                  <canvas id="sv-canvas" class="block max-w-none"></canvas>
                  <!-- Left / Right Click Zones -->
                  <button type="button" onclick="SlideViewer.prevPage()" aria-label="Vorherige Folie"
                    class="group absolute inset-y-0 left-0 w-[30%] cursor-pointer flex items-center justify-start pl-3 bg-transparent hover:bg-gradient-to-r hover:from-black/25 hover:to-transparent transition">
                    <span class="opacity-0 group-hover:opacity-100 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center text-sm font-bold shadow transition">◀</span>
                  </button>
                  <button type="button" onclick="SlideViewer.nextPage()" aria-label="Nächste Folie"
                    class="group absolute inset-y-0 right-0 w-[30%] cursor-pointer flex items-center justify-end pr-3 bg-transparent hover:bg-gradient-to-l hover:from-black/25 hover:to-transparent transition">
                    <span class="opacity-0 group-hover:opacity-100 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center text-sm font-bold shadow transition">▶</span>
                  </button>
                </div>
                <div id="sv-fallback-wrap" class="hidden w-full space-y-2"></div>
              </div>
            ` : `
              <div class="p-6 text-center text-xs text-ide-muted space-y-2 bg-ide-bg/50">
                <div>Für diese Vorlesung ist noch keine PDF-Datei verknüpft.</div>
                <div>Klicke oben rechts auf <strong class="text-ide-purple">📂 Lokale PDF</strong>, um eigene Folien direkt hier einzubetten.</div>
              </div>
            `)}
          </div>
        ` : ''}
      </div>
    `;
    updateFullscreenButton();
    if (isOpen && src && src.isAiSlides && typeof AiSlides !== 'undefined') {
      AiSlides.renderEmbedded(document.getElementById('sv-ai-stage'), currentLecture, currentSubject);
    }
  }

  function updatePageControls() {
    const inp = document.getElementById('sv-page-input');
    const tot = document.getElementById('sv-page-total');
    const sld = document.getElementById('sv-slider');
    const fitBtn = document.getElementById('sv-zoom-fit-btn');
    if (inp) { inp.value = String(currentPage); inp.max = String(totalPages); }
    if (tot) tot.textContent = String(totalPages);
    if (sld) { sld.max = String(Math.max(1, totalPages)); sld.value = String(currentPage); }
    if (fitBtn) fitBtn.textContent = zoomMode === 'fit' ? 'Fit' : `${Math.round(zoomScale * 100)}%`;
  }

  function showFallback(src, reason) {
    fallbackMode = true;
    fallbackReason = reason || '';
    pdfDoc = null;
    const loading = document.getElementById('sv-loading');
    const cWrap = document.getElementById('sv-canvas-wrap');
    const fWrap = document.getElementById('sv-fallback-wrap');
    if (loading) loading.classList.add('hidden');
    if (cWrap) cWrap.classList.add('hidden');
    if (!fWrap) return;
    fWrap.classList.remove('hidden');

    if (src && src.url) {
      const iframeSrc = `${src.url}#page=${currentPage}`;
      fWrap.innerHTML = `
        <div class="px-3 py-2 rounded-lg bg-ide-yellow/10 border border-ide-yellow/30 text-[11px] text-ide-yellow flex flex-wrap items-center justify-between gap-2">
          <span>ℹ Browser-PDF-Fallback aktiv (${escapeHtml(fallbackReason || 'CORS/file:///')}) — für Folien-Klickzonen &amp; Slider nutze GitHub Pages oder „📂 Lokale PDF“.</span>
          <a href="${escapeHtml(src.url)}" target="_blank" rel="noopener"
            class="px-2.5 py-1 rounded-md bg-ide-blue/20 hover:bg-ide-blue/30 border border-ide-blue/50 text-ide-blue font-semibold shrink-0 transition">↗ PDF in neuem Tab öffnen</a>
        </div>
        <iframe id="sv-iframe" src="${escapeHtml(iframeSrc)}" class="w-full h-[500px] rounded-xl border border-ide-border bg-white" title="${escapeHtml(src.label)}"></iframe>
      `;
    } else {
      fWrap.innerHTML = `
        <div class="p-6 text-center text-xs text-ide-yellow">
          ⚠ PDF konnte nicht geladen werden (${escapeHtml(fallbackReason)}). Lade die Datei über „📂 Lokale PDF“.
        </div>`;
    }
    updatePageControls();
  }

  async function loadActiveSource() {
    const src = getActiveSource();
    if (!src || src.isAiSlides) return;
    const myToken = ++loadToken;
    fallbackMode = false;
    pdfDoc = null;

    const loading = document.getElementById('sv-loading');
    const loadingText = document.getElementById('sv-loading-text');
    const cWrap = document.getElementById('sv-canvas-wrap');
    const fWrap = document.getElementById('sv-fallback-wrap');
    if (loading) {
      if (loadingText) loadingText.textContent = 'Lade Original-Folien...';
      loading.classList.remove('hidden');
    }
    if (cWrap) cWrap.classList.add('hidden');
    if (fWrap) fWrap.classList.add('hidden');

    if (!configurePdfJs()) {
      showFallback(src, 'PDF.js CDN nicht erreichbar');
      return;
    }

    try {
      const params = src.localData
        ? { data: src.localData.slice(0) }
        : { url: src.url, withCredentials: false };

      const loadingTask = window.pdfjsLib.getDocument(params);
      const doc = await loadingTask.promise;
      if (myToken !== loadToken) return;

      pdfDoc = doc;
      totalPages = doc.numPages || 1;
      currentPage = Math.min(Math.max(1, currentPage), totalPages);
      updatePageControls();
      await renderCurrentPage(myToken);
    } catch (err) {
      if (myToken !== loadToken) return;
      const reason = (window.location && window.location.protocol === 'file:')
        ? 'lokal über file:/// blockiert CORS PDF.js'
        : (err && err.message ? err.message.slice(0, 70) : 'PDF-Fetch fehlgeschlagen');
      showFallback(src, reason);
    }
  }

  async function renderCurrentPage(expectedToken) {
    if (!pdfDoc || fallbackMode) return;
    const myToken = expectedToken || loadToken;
    const canvas = document.getElementById('sv-canvas');
    const stage = document.getElementById('sv-stage');
    const loading = document.getElementById('sv-loading');
    const cWrap = document.getElementById('sv-canvas-wrap');
    if (!canvas || !stage) return;

    if (activeRenderTask) {
      try { activeRenderTask.cancel(); } catch (e) {}
      activeRenderTask = null;
    }

    try {
      const page = await pdfDoc.getPage(currentPage);
      if (myToken !== loadToken) return;

      const baseViewport = page.getViewport({ scale: 1 });
      const stageWidth = Math.max(280, stage.clientWidth - 28);
      const inFs = Boolean(document.fullscreenElement) || pseudoFullscreen;
      const stageHeight = inFs ? Math.max(360, window.innerHeight - 120) : Math.max(360, Math.min(620, window.innerHeight * 0.62));

      let cssScale = zoomScale;
      if (zoomMode === 'fit') {
        const fitW = stageWidth / baseViewport.width;
        const fitH = stageHeight / baseViewport.height;
        cssScale = Math.max(0.35, Math.min(fitW, inFs ? fitH : fitW, 2.2));
        zoomScale = cssScale;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const renderViewport = page.getViewport({ scale: cssScale * dpr });
      const cssWidth = Math.floor(baseViewport.width * cssScale);
      const cssHeight = Math.floor(baseViewport.height * cssScale);

      canvas.width = Math.floor(renderViewport.width);
      canvas.height = Math.floor(renderViewport.height);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      const ctx = canvas.getContext('2d');
      const task = page.render({ canvasContext: ctx, viewport: renderViewport });
      activeRenderTask = task;
      await task.promise;
      if (myToken !== loadToken) return;
      activeRenderTask = null;

      if (loading) loading.classList.add('hidden');
      if (cWrap) cWrap.classList.remove('hidden');
      updatePageControls();
    } catch (err) {
      if (err && err.name === 'RenderingCancelledException') return;
      // Non-fatal render error
      if (loading) {
        loading.textContent = '⚠ Folie konnte nicht gerendert werden.';
        loading.classList.remove('hidden');
      }
    }
  }

  function toggleOpen() {
    isOpen = !isOpen;
    savePref();
    if (!isOpen && pseudoFullscreen) pseudoFullscreen = false;
    renderShell();
    if (isOpen && sources.length > 0) {
      loadActiveSource();
    }
  }

  function selectSource(idx) {
    if (idx < 0 || idx >= sources.length || idx === activeSourceIdx) return;
    activeSourceIdx = idx;
    currentPage = 1;
    totalPages = 1;
    zoomMode = 'fit';
    renderShell();
    if (isOpen) loadActiveSource();
  }

  function goToPage(num) {
    const n = parseInt(num, 10);
    if (isNaN(n)) return;
    if (fallbackMode) {
      currentPage = Math.max(1, n);
      const src = getActiveSource();
      const iframe = document.getElementById('sv-iframe');
      if (iframe && src && src.url) iframe.src = `${src.url}#page=${currentPage}`;
      updatePageControls();
      return;
    }
    const clamped = Math.min(Math.max(1, n), totalPages);
    if (clamped === currentPage && pdfDoc) {
      updatePageControls();
      return;
    }
    currentPage = clamped;
    updatePageControls();
    renderCurrentPage();
  }

  function prevPage() {
    if (currentPage > 1) goToPage(currentPage - 1);
  }

  function nextPage() {
    if (fallbackMode || currentPage < totalPages) goToPage(currentPage + 1);
  }

  function zoomIn() {
    if (fallbackMode || !pdfDoc) return;
    zoomMode = 'manual';
    zoomScale = Math.min(3.0, +(zoomScale + 0.2).toFixed(2));
    renderCurrentPage();
  }

  function zoomOut() {
    if (fallbackMode || !pdfDoc) return;
    zoomMode = 'manual';
    zoomScale = Math.max(0.4, +(zoomScale - 0.2).toFixed(2));
    renderCurrentPage();
  }

  function zoomFit() {
    if (fallbackMode || !pdfDoc) return;
    zoomMode = 'fit';
    renderCurrentPage();
  }

  function updateFullscreenButton() {
    const btn = document.getElementById('sv-fs-btn');
    if (!btn) return;
    const active = Boolean(document.fullscreenElement) || pseudoFullscreen;
    btn.textContent = active ? '✕ Vollbild beenden' : '⛶ Vollbild';
  }

  function toggleFullscreen() {
    const root = document.getElementById('sv-root');
    if (!root) return;

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    if (pseudoFullscreen) {
      pseudoFullscreen = false;
      renderShell();
      if (pdfDoc && !fallbackMode) renderCurrentPage();
      else if (fallbackMode) showFallback(getActiveSource(), fallbackReason);
      return;
    }

    if (root.requestFullscreen) {
      root.requestFullscreen().catch(() => {
        pseudoFullscreen = true;
        renderShell();
        if (pdfDoc && !fallbackMode) renderCurrentPage();
      });
    } else {
      pseudoFullscreen = true;
      renderShell();
      if (pdfDoc && !fallbackMode) renderCurrentPage();
    }
  }

  function loadLocalPdf(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const data = new Uint8Array(reader.result);
      if (currentLecture) {
        localPdfCache.set(currentLecture.id, { label: file.name, data });
      }
      // Remove previous local entry if present and append new one
      sources = sources.filter(s => !s.isLocal);
      sources.push({ label: `📂 ${file.name}`, url: null, localData: data, isLocal: true });
      activeSourceIdx = sources.length - 1;
      currentPage = 1;
      isOpen = true;
      savePref();
      renderShell();
      loadActiveSource();
      if (typeof showToast === 'function') showToast(`📽️ Lokale PDF geladen: ${file.name}`, 'success');
    };
    reader.readAsArrayBuffer(file);
  }

  function _setHover(val) {
    isStageHovered = Boolean(val);
  }

  return {
    renderInto,
    toggleOpen,
    selectSource,
    goToPage,
    prevPage,
    nextPage,
    zoomIn,
    zoomOut,
    zoomFit,
    toggleFullscreen,
    loadLocalPdf,
    _setHover,
  };
})();
if (typeof window !== 'undefined') window.SlideViewer = SlideViewer;
