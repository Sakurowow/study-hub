/* =========================================================================
   CORE/MCI-FIGMA-STUDIO.JS — DUAL-MODE MCI UI/UX DESIGN STUDIO
   - Tab 1: FigCraft Live (https://figcraft.net) + Desktop-App & .fig Info
   - Tab 2: Offline MCI Wireframe & Prototyp-Studio (100% lokal, Multi-Screen,
            Play-Modus, Inspector, SVG / PNG / HTML+CSS / JSON Export)
   ========================================================================= */
(function () {
  const STORAGE_KEY = 'studyhub_mci_studio_v1';

  const DEVICES = {
    iphone: { label: 'iPhone', w: 390, h: 844 },
    tablet: { label: 'Tablet', w: 768, h: 1024 },
    desktop: { label: 'Desktop', w: 1200, h: 720 }
  };

  let activeTab = 'figcraft'; // 'figcraft' | 'offline'
  let playMode = false;
  let selectedId = null;
  let dragState = null;

  function defaultProject() {
    return {
      device: 'iphone',
      activeScreenIdx: 0,
      screens: [
        {
          id: 'scr-1',
          name: 'Screen 1 (Start)',
          elements: [
            { id: 'el-1', type: 'card', x: 24, y: 40, w: 342, h: 180, text: 'MCI Prototyp', fill: '#1e293b', color: '#f8fafc', radius: 16, targetScreen: '' },
            { id: 'el-2', type: 'text', x: 40, y: 245, w: 310, h: 44, text: 'Willkommen im Wireframe-Studio', fill: 'transparent', color: '#e2e8f0', radius: 0, targetScreen: '' },
            { id: 'el-3', type: 'input', x: 40, y: 310, w: 310, h: 46, text: 'E-Mail-Adresse eingeben...', fill: '#0f172a', color: '#94a3b8', radius: 10, targetScreen: '' },
            { id: 'el-4', type: 'button', x: 40, y: 380, w: 310, h: 48, text: 'Weiter →', fill: '#22d3ee', color: '#0f172a', radius: 12, targetScreen: 'scr-2' }
          ]
        },
        {
          id: 'scr-2',
          name: 'Screen 2 (Detail)',
          elements: [
            { id: 'el-5', type: 'card', x: 24, y: 40, w: 342, h: 260, text: 'Detailansicht', fill: '#1e293b', color: '#f8fafc', radius: 16, targetScreen: '' },
            { id: 'el-6', type: 'button', x: 40, y: 330, w: 160, h: 44, text: '← Zurück', fill: '#334155', color: '#f8fafc', radius: 10, targetScreen: 'scr-1' }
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

  function saveProject() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (_) {}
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

  function addElement(type) {
    const scr = currentScreen();
    const defaults = {
      card: { w: 240, h: 140, text: 'Frame / Card', fill: '#1e293b', color: '#f8fafc', radius: 14 },
      button: { w: 180, h: 44, text: 'Button', fill: '#22d3ee', color: '#0f172a', radius: 10 },
      text: { w: 220, h: 36, text: 'Überschrift / Text', fill: 'transparent', color: '#f1f5f9', radius: 0 },
      input: { w: 240, h: 42, text: 'Eingabefeld...', fill: '#0f172a', color: '#94a3b8', radius: 8 },
      image: { w: 200, h: 130, text: '🖼️ Bild-Platzhalter', fill: '#1e293b', color: '#94a3b8', radius: 10 },
      circle: { w: 64, h: 64, text: '★', fill: '#38bdf8', color: '#0f172a', radius: 999 },
      hotspot: { w: 140, h: 48, text: 'Hotspot →', fill: 'rgba(34,211,238,0.18)', color: '#22d3ee', radius: 8 }
    };
    const d = defaults[type] || defaults.card;
    const el = {
      id: uid('el'),
      type,
      x: 36 + (scr.elements.length % 5) * 18,
      y: 48 + (scr.elements.length % 5) * 18,
      w: d.w,
      h: d.h,
      text: d.text,
      fill: d.fill,
      color: d.color,
      radius: d.radius,
      targetScreen: type === 'hotspot' && project.screens[1] ? project.screens[1].id : ''
    };
    scr.elements.push(el);
    selectedId = el.id;
    saveProject();
    renderStudio();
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

  function buildSvgString() {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const scr = currentScreen();
    const rects = scr.elements.map(el => {
      const fill = el.fill === 'transparent' ? 'none' : el.fill;
      const stroke = el.type === 'hotspot' ? '#22d3ee' : (el.type === 'input' ? '#475569' : 'none');
      const dash = el.type === 'hotspot' ? ' stroke-dasharray="6 4"' : '';
      return `
        <g>
          <rect x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}" rx="${el.radius}" fill="${esc(fill)}" stroke="${stroke}"${dash} />
          <text x="${el.x + el.w / 2}" y="${el.y + el.h / 2 + 5}" fill="${esc(el.color)}" font-family="system-ui, sans-serif" font-size="14" font-weight="600" text-anchor="middle">${esc(el.text)}</text>
        </g>`;
    }).join('');

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${dev.w}" height="${dev.h}" viewBox="0 0 ${dev.w} ${dev.h}">
  <rect width="${dev.w}" height="${dev.h}" fill="#0b101b" rx="20" />
  ${rects}
</svg>`;
  }

  function exportSvg() {
    downloadBlob(`${currentScreen().name.replace(/\s+/g, '_')}.svg`, buildSvgString(), 'image/svg+xml;charset=utf-8');
  }

  function exportPng() {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const svg = buildSvgString();
    const img = new Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = dev.w;
      canvas.height = dev.h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      canvas.toBlob(pngBlob => {
        if (!pngBlob) return;
        const pUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = pUrl;
        a.download = `${currentScreen().name.replace(/\s+/g, '_')}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(pUrl), 1000);
      }, 'image/png');
    };
    img.src = url;
  }

  function exportHtml() {
    const dev = DEVICES[project.device] || DEVICES.iphone;
    const scr = currentScreen();
    const items = scr.elements.map(el => `
    <div style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px;background:${esc(el.fill)};color:${esc(el.color)};border-radius:${el.radius}px;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;font-size:14px;font-weight:600;box-sizing:border-box;${el.type === 'input' ? 'border:1px solid #475569;' : ''}">${esc(el.text)}</div>`).join('');
    const html = `<!DOCTYPE html>
<html lang="de">
<head><meta charset="UTF-8"><title>${esc(scr.name)}</title></head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#090d16;">
  <div style="position:relative;width:${dev.w}px;height:${dev.h}px;background:#0b101b;border-radius:20px;overflow:hidden;border:1px solid #1e293b;">${items}
  </div>
</body>
</html>`;
    downloadBlob(`${scr.name.replace(/\s+/g, '_')}.html`, html, 'text/html;charset=utf-8');
  }

  function exportJson() {
    downloadBlob('mci-wireframe-projekt.json', JSON.stringify(project, null, 2), 'application/json;charset=utf-8');
  }

  let hostContainerId = null;

  function renderStudio() {
    const root = document.getElementById(hostContainerId);
    if (!root) return;

    const dev = DEVICES[project.device] || DEVICES.iphone;
    const scr = currentScreen();
    const sel = findElement(selectedId);

    root.innerHTML = `
      <div class="rounded-2xl border overflow-hidden flex flex-col" style="background: var(--bg-surface, #0f172a); border-color: var(--border, rgba(148,163,184,0.2)); min-height: 760px;">
        <!-- Top Mode Tabs -->
        <div class="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2" style="border-color: var(--border, rgba(148,163,184,0.2));">
          <div class="flex items-center gap-2">
            <button type="button" data-mci-tab="figcraft" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${activeTab === 'figcraft' ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'}">
              🎨 FigCraft Live (figcraft.net)
            </button>
            <button type="button" data-mci-tab="offline" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${activeTab === 'offline' ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'bg-ide-bg text-ide-muted border-ide-border hover:text-white'}">
              📐 Offline MCI Wireframe &amp; Prototyp-Studio
            </button>
          </div>
          <span class="text-[11px] text-ide-muted">MCI &amp; Usability · Interaktiver Design-Workspace</span>
        </div>

        ${activeTab === 'figcraft' ? `
          <!-- TAB 1: FIGCRAFT LIVE -->
          <div class="flex flex-col flex-1">
            <div class="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 bg-ide-bg/50" style="border-color: var(--border, rgba(148,163,184,0.2));">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">● Upstream Live · storytold/figcraft</span>
                <a href="https://figcraft.net" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-ide-cyan text-slate-950 hover:opacity-90 transition">In neuem Tab öffnen (figcraft.net) ↗</a>
                <a href="https://github.com/storytold/figcraft/releases" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-ide-border text-ide-text hover:text-white transition">Desktop-App (.exe) &amp; .fig Export (GitHub Releases) ↗</a>
              </div>
            </div>
            <div class="px-4 py-2 text-xs bg-cyan-500/10 border-b text-cyan-200" style="border-color: var(--border, rgba(148,163,184,0.2));">
              <strong>Info:</strong> FigCraft unterstützt <code>.figcraft</code> + <code>.fig</code> Import/Export und basiert auf ArtCrafts reinem Rust-WASM-Build. Falls die Einbettung im Browser blockiert ist, nutze den Button <em>„In neuem Tab öffnen“</em> oder wechsle zum <strong>Offline-Studio</strong>.
            </div>
            <iframe src="https://figcraft.net" title="FigCraft Live" class="w-full flex-1 border-0 bg-slate-950" style="min-height: 620px;" allow="clipboard-read; clipboard-write" allowfullscreen></iframe>
          </div>
        ` : `
          <!-- TAB 2: OFFLINE STUDIO -->
          <div class="flex flex-col flex-1">
            <!-- Toolbar -->
            <div class="px-3 py-2 border-b flex flex-wrap items-center justify-between gap-2 bg-ide-bg/50" style="border-color: var(--border, rgba(148,163,184,0.2));">
              <div class="flex flex-wrap items-center gap-1.5">
                ${Object.entries(DEVICES).map(([k, d]) => `
                  <button type="button" data-mci-device="${k}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${project.device === k ? 'bg-ide-cyan/20 text-ide-cyan border-ide-cyan/60' : 'border-ide-border text-ide-muted hover:text-white'}">${d.label} (${d.w}×${d.h})</button>
                `).join('')}
                <span class="mx-1 text-ide-border">|</span>
                <button type="button" id="mci-play-toggle" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border ${playMode ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60' : 'border-ide-border text-ide-text hover:text-white'}">
                  ${playMode ? '⏹ Bearbeiten' : '▶ Prototyp-Vorschau'}
                </button>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <button type="button" id="mci-exp-svg" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">SVG Export</button>
                <button type="button" id="mci-exp-png" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">PNG Export</button>
                <button type="button" id="mci-exp-html" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">HTML/CSS</button>
                <button type="button" id="mci-exp-json" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">JSON Export</button>
                <label class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white cursor-pointer">
                  JSON Import<input id="mci-imp-json" type="file" accept=".json,application/json" class="hidden" />
                </label>
              </div>
            </div>

            <!-- Screens Bar -->
            <div class="px-3 py-1.5 border-b flex items-center gap-1.5 overflow-x-auto" style="border-color: var(--border, rgba(148,163,184,0.2));">
              ${project.screens.map((s, idx) => `
                <button type="button" data-mci-screen="${idx}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border shrink-0 ${idx === project.activeScreenIdx ? 'bg-ide-cyan/15 text-ide-cyan border-ide-cyan/50' : 'border-ide-border text-ide-muted hover:text-white'}">${esc(s.name)}</button>
              `).join('')}
              <button type="button" id="mci-add-screen" class="px-2.5 py-1 rounded-lg text-[11px] border border-dashed border-ide-border text-ide-muted hover:text-white shrink-0">+ Screen</button>
            </div>

            <!-- Main Workspace: Left Palette + Center Canvas + Right Inspector -->
            <div class="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
              <!-- Left Element Palette -->
              <div class="lg:col-span-2 p-3 border-b lg:border-b-0 lg:border-r space-y-1.5" style="border-color: var(--border, rgba(148,163,184,0.2));">
                <div class="text-[11px] font-bold uppercase tracking-wider text-ide-muted mb-2">Elemente</div>
                ${[
                  ['card', '▭ Frame / Card'],
                  ['button', '🔘 Button'],
                  ['text', 'T Text'],
                  ['input', '⌨ Input-Feld'],
                  ['image', '🖼 Bild-Platzhalter'],
                  ['circle', '◯ Kreis / Icon'],
                  ['hotspot', '🔗 Hotspot (Link)']
                ].map(([t, lbl]) => `
                  <button type="button" data-mci-add="${t}" class="w-full text-left px-2.5 py-1.5 rounded-lg text-xs border border-ide-border hover:border-ide-cyan/60 text-ide-text transition">${lbl}</button>
                `).join('')}
              </div>

              <!-- Center Canvas -->
              <div class="lg:col-span-7 p-4 overflow-auto flex items-start justify-center bg-slate-950/70">
                <div id="mci-canvas" class="relative shrink-0 shadow-2xl border border-slate-700 overflow-hidden select-none" style="width:${dev.w}px; height:${dev.h}px; background:#0b101b; border-radius:20px;">
                  ${scr.elements.map(el => {
                    const isSel = !playMode && el.id === selectedId;
                    const borderStyle = isSel
                      ? '2px solid #22d3ee'
                      : (el.type === 'hotspot' ? (playMode ? 'none' : '1px dashed #22d3ee') : (el.type === 'input' ? '1px solid #475569' : 'none'));
                    return `
                      <div data-mci-el="${el.id}" style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px;background:${esc(el.fill)};color:${esc(el.color)};border-radius:${el.radius}px;border:${borderStyle};display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;cursor:${playMode ? (el.targetScreen ? 'pointer' : 'default') : 'move'};padding:4px 8px;text-align:center;box-sizing:border-box;">
                        ${esc(el.text)}
                        ${isSel ? `<span data-mci-resize="${el.id}" style="position:absolute;right:-4px;bottom:-4px;width:10px;height:10px;background:#22d3ee;border-radius:2px;cursor:nwse-resize;"></span>` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Right Inspector -->
              <div class="lg:col-span-3 p-3 border-t lg:border-t-0 lg:border-l space-y-2.5 text-xs" style="border-color: var(--border, rgba(148,163,184,0.2));">
                <div class="text-[11px] font-bold uppercase tracking-wider text-ide-muted">Inspector</div>
                ${sel ? `
                  <div class="grid grid-cols-2 gap-2">
                    <label class="block">X <input data-insp="x" type="number" value="${sel.x}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                    <label class="block">Y <input data-insp="y" type="number" value="${sel.y}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                    <label class="block">W <input data-insp="w" type="number" value="${sel.w}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                    <label class="block">H <input data-insp="h" type="number" value="${sel.h}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  </div>
                  <label class="block">Text <input data-insp="text" type="text" value="${esc(sel.text)}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  <div class="grid grid-cols-2 gap-2">
                    <label class="block">Fill <input data-insp="fill" type="text" value="${esc(sel.fill)}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border font-mono" /></label>
                    <label class="block">Textfarbe <input data-insp="color" type="text" value="${esc(sel.color)}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border font-mono" /></label>
                  </div>
                  <label class="block">Radius (px) <input data-insp="radius" type="number" value="${sel.radius}" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border" /></label>
                  <label class="block">Ziel-Screen (Hotspot/Button)
                    <select data-insp="targetScreen" class="w-full mt-0.5 px-2 py-1 rounded bg-ide-bg border border-ide-border">
                      <option value="">— Kein Link —</option>
                      ${project.screens.map(s => `<option value="${s.id}" ${sel.targetScreen === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                    </select>
                  </label>
                  <div class="grid grid-cols-2 gap-1.5 pt-1">
                    <button type="button" id="mci-el-up" class="px-2 py-1 rounded border border-ide-border hover:text-white">Ebene ↑</button>
                    <button type="button" id="mci-el-down" class="px-2 py-1 rounded border border-ide-border hover:text-white">Ebene ↓</button>
                    <button type="button" id="mci-el-dup" class="px-2 py-1 rounded border border-ide-border hover:text-white">Duplizieren</button>
                    <button type="button" id="mci-el-del" class="px-2 py-1 rounded border border-red-500/40 text-red-300 hover:bg-red-500/15">Löschen</button>
                  </div>
                ` : `<div class="text-ide-muted text-xs">Wähle ein Element auf dem Canvas aus, um es zu bearbeiten.</div>`}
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
        renderStudio();
      });
    });

    if (activeTab !== 'offline') return;

    root.querySelectorAll('[data-mci-device]').forEach(btn => {
      btn.addEventListener('click', () => {
        project.device = btn.dataset.mciDevice;
        saveProject();
        renderStudio();
      });
    });

    const playBtn = root.querySelector('#mci-play-toggle');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        playMode = !playMode;
        if (playMode) selectedId = null;
        renderStudio();
      });
    }

    root.querySelectorAll('[data-mci-screen]').forEach(btn => {
      btn.addEventListener('click', () => {
        project.activeScreenIdx = Number(btn.dataset.mciScreen) || 0;
        selectedId = null;
        saveProject();
        renderStudio();
      });
    });

    const addScrBtn = root.querySelector('#mci-add-screen');
    if (addScrBtn) {
      addScrBtn.addEventListener('click', () => {
        const idx = project.screens.length + 1;
        project.screens.push({ id: uid('scr'), name: `Screen ${idx}`, elements: [] });
        project.activeScreenIdx = project.screens.length - 1;
        selectedId = null;
        saveProject();
        renderStudio();
      });
    }

    root.querySelectorAll('[data-mci-add]').forEach(btn => {
      btn.addEventListener('click', () => addElement(btn.dataset.mciAdd));
    });

    const svgBtn = root.querySelector('#mci-exp-svg');
    if (svgBtn) svgBtn.addEventListener('click', exportSvg);
    const pngBtn = root.querySelector('#mci-exp-png');
    if (pngBtn) pngBtn.addEventListener('click', exportPng);
    const htmlBtn = root.querySelector('#mci-exp-html');
    if (htmlBtn) htmlBtn.addEventListener('click', exportHtml);
    const jsonBtn = root.querySelector('#mci-exp-json');
    if (jsonBtn) jsonBtn.addEventListener('click', exportJson);

    const impInput = root.querySelector('#mci-imp-json');
    if (impInput) {
      impInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (parsed && Array.isArray(parsed.screens) && parsed.screens.length > 0) {
              project = parsed;
              selectedId = null;
              saveProject();
              renderStudio();
            }
          } catch (_) {}
        };
        reader.readAsText(file);
      });
    }

    // Canvas interaction (Play mode hotspot navigation OR Edit mode drag/resize)
    const canvas = root.querySelector('#mci-canvas');
    if (canvas) {
      canvas.addEventListener('mousedown', (e) => {
        const resizeHandle = e.target.closest('[data-mci-resize]');
        if (resizeHandle && !playMode) {
          e.stopPropagation();
          const el = findElement(resizeHandle.dataset.mciResize);
          if (!el) return;
          dragState = { mode: 'resize', el, startX: e.clientX, startY: e.clientY, origW: el.w, origH: el.h };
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
        dragState = { mode: 'move', el, startX: e.clientX, startY: e.clientY, origX: el.x, origY: el.y };
        renderStudio();
      });
    }

    // Inspector inputs
    root.querySelectorAll('[data-insp]').forEach(inp => {
      inp.addEventListener('input', () => {
        const el = findElement(selectedId);
        if (!el) return;
        const key = inp.dataset.insp;
        el[key] = ['x', 'y', 'w', 'h', 'radius'].includes(key) ? Number(inp.value) || 0 : inp.value;
        saveProject();
        const node = root.querySelector(`[data-mci-el="${el.id}"]`);
        if (node) {
          node.style.left = `${el.x}px`;
          node.style.top = `${el.y}px`;
          node.style.width = `${el.w}px`;
          node.style.height = `${el.h}px`;
          node.style.background = el.fill;
          node.style.color = el.color;
          node.style.borderRadius = `${el.radius}px`;
          if (key === 'text') node.firstChild.textContent = el.text;
        }
      });
    });

    const delBtn = root.querySelector('#mci-el-del');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        const scr = currentScreen();
        scr.elements = scr.elements.filter(e => e.id !== selectedId);
        selectedId = null;
        saveProject();
        renderStudio();
      });
    }

    const dupBtn = root.querySelector('#mci-el-dup');
    if (dupBtn) {
      dupBtn.addEventListener('click', () => {
        const el = findElement(selectedId);
        if (!el) return;
        const copy = { ...el, id: uid('el'), x: el.x + 16, y: el.y + 16 };
        currentScreen().elements.push(copy);
        selectedId = copy.id;
        saveProject();
        renderStudio();
      });
    }

    const upBtn = root.querySelector('#mci-el-up');
    if (upBtn) {
      upBtn.addEventListener('click', () => {
        const els = currentScreen().elements;
        const idx = els.findIndex(e => e.id === selectedId);
        if (idx >= 0 && idx < els.length - 1) {
          [els[idx], els[idx + 1]] = [els[idx + 1], els[idx]];
          saveProject();
          renderStudio();
        }
      });
    }

    const downBtn = root.querySelector('#mci-el-down');
    if (downBtn) {
      downBtn.addEventListener('click', () => {
        const els = currentScreen().elements;
        const idx = els.findIndex(e => e.id === selectedId);
        if (idx > 0) {
          [els[idx], els[idx - 1]] = [els[idx - 1], els[idx]];
          saveProject();
          renderStudio();
        }
      });
    }
  }

  window.addEventListener('mousemove', (e) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (dragState.mode === 'move') {
      dragState.el.x = Math.max(0, Math.round(dragState.origX + dx));
      dragState.el.y = Math.max(0, Math.round(dragState.origY + dy));
    } else if (dragState.mode === 'resize') {
      dragState.el.w = Math.max(24, Math.round(dragState.origW + dx));
      dragState.el.h = Math.max(24, Math.round(dragState.origH + dy));
    }
    const node = document.querySelector(`[data-mci-el="${dragState.el.id}"]`);
    if (node) {
      node.style.left = `${dragState.el.x}px`;
      node.style.top = `${dragState.el.y}px`;
      node.style.width = `${dragState.el.w}px`;
      node.style.height = `${dragState.el.h}px`;
    }
  });

  window.addEventListener('mouseup', () => {
    if (dragState) {
      dragState = null;
      saveProject();
      renderStudio();
    }
  });

  function render(containerId) {
    hostContainerId = containerId;
    renderStudio();
  }

  window.MciFigmaStudio = { render };
})();
