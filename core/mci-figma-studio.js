/* =========================================================================
   CORE/MCI-FIGMA-STUDIO.JS — DUAL-MODE MCI UI/UX DESIGN STUDIO
   - Tab 1: FigCraft Live (https://figcraft.net) + Desktop-App & .fig Info
   - Tab 2: Offline MCI Wireframe & Prototyp-Studio (100% lokal, Multi-Screen,
            Zoom, 8px Snap/Grid, 30-Step Undo/Redo, 8 Resize Handles, Layers,
            14 Components, 4 MCI Templates, Full Inspector, Gemini Bridge)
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
  let zoom = 1; // 0.5 to 1.5
  let snapToGrid = true;
  let showGrid = true;
  let hostContainerId = null;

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

  function saveProject() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (_) {}
  }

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
    const rects = scr.elements.filter(el => !el.hidden).map(el => {
      const fill = el.fill === 'transparent' ? 'none' : el.fill;
      const stroke = el.borderWidth > 0 && el.borderColor ? el.borderColor : (el.type === 'hotspot' ? '#22d3ee' : 'none');
      const dash = el.type === 'hotspot' ? ' stroke-dasharray="6 4"' : '';
      const opacity = (el.opacity ?? 100) / 100;
      return `
        <g opacity="${opacity}">
          <rect x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}" rx="${el.radius}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${el.borderWidth || 1}"${dash} />
          <text x="${el.x + el.w / 2}" y="${el.y + el.h / 2 + 5}" fill="${esc(el.color)}" font-family="system-ui, sans-serif" font-size="${el.fontSize || 14}" font-weight="${el.bold === false ? '400' : '600'}" text-anchor="middle">${esc(el.text)}</text>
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
    const items = scr.elements.filter(el => !el.hidden).map(el => `
    <div style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px;background:${esc(el.fill)};color:${esc(el.color)};border-radius:${el.radius}px;opacity:${(el.opacity ?? 100) / 100};display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;font-size:${el.fontSize || 14}px;font-weight:${el.bold === false ? '400' : '600'};box-sizing:border-box;${el.borderWidth ? `border:${el.borderWidth}px solid ${esc(el.borderColor || '#475569')};` : ''}${el.shadow ? 'box-shadow:0 10px 25px rgba(0,0,0,0.45);' : ''}">${esc(el.text)}</div>`).join('');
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
                <button type="button" id="mci-play-toggle" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border ${playMode ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60' : 'border-ide-border text-ide-text hover:text-white'}">
                  ${playMode ? '⏹ Bearbeiten' : '▶ Vorschau'}
                </button>
                <button type="button" id="mci-gemini-btn" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border border-fuchsia-500/50 bg-fuchsia-500/15 text-fuchsia-300 hover:bg-fuchsia-500/25 transition">✨ Gemini</button>
              </div>
              <div class="flex flex-wrap items-center gap-1">
                <button type="button" id="mci-exp-svg" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">SVG</button>
                <button type="button" id="mci-exp-png" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">PNG</button>
                <button type="button" id="mci-exp-html" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">HTML</button>
                <button type="button" id="mci-exp-json" class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white">JSON</button>
                <label class="px-2 py-1 rounded-lg text-[11px] border border-ide-border text-ide-text hover:text-white cursor-pointer">
                  Import<input id="mci-imp-json" type="file" accept=".json,application/json" class="hidden" />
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
                  </div>
                </div>
              </div>

              <!-- Right Inspector -->
              <div class="lg:col-span-3 p-3 border-t lg:border-t-0 lg:border-l space-y-2 text-xs overflow-y-auto max-h-[720px]" style="border-color: var(--border, rgba(148,163,184,0.2));">
                <div class="text-[11px] font-bold uppercase tracking-wider text-ide-muted">Inspector</div>
                ${sel ? `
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
                ` : `<div class="text-ide-muted text-xs">Wähle ein Element auf dem Canvas oder in der Ebenen-Liste aus.</div>`}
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

    root.querySelector('#mci-exp-svg')?.addEventListener('click', exportSvg);
    root.querySelector('#mci-exp-png')?.addEventListener('click', exportPng);
    root.querySelector('#mci-exp-html')?.addEventListener('click', exportHtml);
    root.querySelector('#mci-exp-json')?.addEventListener('click', exportJson);

    root.querySelector('#mci-imp-json')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && Array.isArray(parsed.screens) && parsed.screens.length > 0) {
            pushHistory();
            project = parsed;
            selectedId = null;
            saveProject();
            renderStudio();
          }
        } catch (_) {}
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
            origH: el.h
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
          dragState = { mode: 'move', el, startX: e.clientX, startY: e.clientY, origX: el.x, origY: el.y };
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
        el[key] = ['x', 'y', 'w', 'h', 'radius', 'borderWidth', 'fontSize', 'opacity'].includes(key)
          ? Number(inp.value) || 0
          : inp.value;
        saveProject();
        renderStudio();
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
      dragState = null;
      saveProject();
      renderStudio();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (activeTab !== 'offline' || playMode) return;
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    const root = document.getElementById(hostContainerId);
    if (!root || root.offsetParent === null) return;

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
    applyAiActions
  };
})();
