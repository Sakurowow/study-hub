/* =========================================================================
   CORE/MATHE-PINNWAND.JS — INTERAKTIVE PROJEKTARBEIT-PINNWAND (MATHE)
   Freie Themenwahl, frei verschiebbare Karten, Verbindungen (SVG),
   Dateianhänge (bis 2 MB), Checklisten, Zoom/Pan, Vorlagen & JSON-Export.
   ========================================================================= */

(function (global) {
  'use strict';

  const CATEGORIES = {
    note:     { label: 'Notiz',       icon: '📝', color: '#2de2e6', bg: 'rgba(45, 226, 230, 0.10)',  border: 'rgba(45, 226, 230, 0.45)' },
    source:   { label: 'Quelle',      icon: '📚', color: '#ffd166', bg: 'rgba(255, 209, 102, 0.10)', border: 'rgba(255, 209, 102, 0.45)' },
    formula:  { label: 'Formel',      icon: '∑',  color: '#ff5e9c', bg: 'rgba(255, 94, 156, 0.10)',  border: 'rgba(255, 94, 156, 0.45)' },
    file:     { label: 'Unterlage',   icon: '📎', color: '#00f5d4', bg: 'rgba(0, 245, 212, 0.10)',   border: 'rgba(0, 245, 212, 0.45)' },
    task:     { label: 'Meilenstein', icon: '✅', color: '#38ef7d', bg: 'rgba(56, 239, 125, 0.10)',  border: 'rgba(56, 239, 125, 0.45)' },
    question: { label: 'Frage',       icon: '❓', color: '#ff9e64', bg: 'rgba(255, 158, 100, 0.10)', border: 'rgba(255, 158, 100, 0.45)' },
  };

  const TEMPLATES = {
    empty: {
      name: 'Freie Wahl (Leer)',
      topic: 'Eigenes Mathe-Projekt frei definieren',
      cards: [
        { id: 'c1', x: 100, y: 90, cat: 'note', title: 'Projektidee & Ziel', text: 'Hier Thema, Fragestellung und Abgabetermin festhalten.\nDoppelklick auf das Board erstellt neue Karten!', tags: ['Start'], checklist: [] },
      ],
      links: [],
    },
    rsa: {
      name: 'RSA & Kryptographie',
      topic: 'Asymmetrische Verschlüsselung mit Primzahlen & Modulo-Arithmetik',
      cards: [
        { id: 'c1', x: 60,  y: 70,  cat: 'note',     title: '1. Projektziel: RSA verstehen', text: 'Schlüsselerzeugung, Ver- und Entschlüsselung an einem konkreten Beispiel zeigen.', tags: ['Ziel', 'Krypto'], checklist: [] },
        { id: 'c2', x: 360, y: 60,  cat: 'formula',  title: 'Euler-Phi & Modul', text: 'n = p · q\nφ(n) = (p - 1)(q - 1)\ne · d ≡ 1 (mod φ(n))', tags: ['Modulo', 'Zahlentheorie'], checklist: [] },
        { id: 'c3', x: 670, y: 70,  cat: 'formula',  title: 'Ver- & Entschlüsselung', text: 'c ≡ m^e (mod n)\nm ≡ c^d (mod n)\nSchnelle modulare Exponentiation (Square & Multiply)', tags: ['Algorithmus'], checklist: [] },
        { id: 'c4', x: 200, y: 310, cat: 'source',   title: 'Vorlesung Modulo & Gruppen', text: 'Prof. Zimmer — Skript Teil Algebra, Euklidischer Algorithmus & Inverses.', tags: ['Skript'], checklist: [] },
        { id: 'c5', x: 520, y: 310, cat: 'task',     title: 'Meilensteine Ausarbeitung', text: '', tags: ['Plan'], checklist: [
          { text: 'Zwei Primzahlen p, q wählen', done: true },
          { text: 'Inverses d mit erw. Euklid berechnen', done: false },
          { text: 'Vortrag / Handout finalisieren', done: false },
        ] },
      ],
      links: [
        { id: 'l1', from: 'c1', to: 'c2', label: 'benötigt' },
        { id: 'l2', from: 'c2', to: 'c3', label: 'liefert (e, d, n)' },
        { id: 'l3', from: 'c4', to: 'c2', label: 'erklärt Inverses' },
        { id: 'l4', from: 'c3', to: 'c5', label: 'prüfen in' },
      ],
    },
    graphs: {
      name: 'Graphentheorie & Dijkstra',
      topic: 'Kürzeste Wege, Adjazenzmatrizen & Anwendung auf Routenplanung',
      cards: [
        { id: 'c1', x: 80,  y: 80,  cat: 'note',     title: 'Fragestellung', text: 'Wie findet Dijkstra den kürzesten Pfad in gewichteten Graphen ohne negative Kanten?', tags: ['Graphen'], checklist: [] },
        { id: 'c2', x: 380, y: 70,  cat: 'formula',  title: 'Adjazenzmatrix A^k', text: 'Eintrag (i, j) in A^k zählt die Wege der Länge k von Knoten i nach j.', tags: ['Matrix'], checklist: [] },
        { id: 'c3', x: 680, y: 90,  cat: 'question', title: 'Offene Frage: Negative Kanten?', text: 'Warum versagt Dijkstra bei negativen Kantengewichten? (Vergleich Bellman-Ford)', tags: ['Vergleich'], checklist: [] },
        { id: 'c4', x: 380, y: 310, cat: 'task',     title: 'Beispielgraph durchrechnen', text: '', tags: ['Praxis'], checklist: [
          { text: '6-Knoten-Graph modellieren', done: true },
          { text: 'Distanz-Tabelle Schritt für Schritt', done: false },
        ] },
      ],
      links: [
        { id: 'l1', from: 'c1', to: 'c2', label: 'Grundlage' },
        { id: 'l2', from: 'c1', to: 'c3', label: 'Grenzen' },
        { id: 'l3', from: 'c1', to: 'c4', label: 'Beispiel' },
      ],
    },
    kombi: {
      name: 'Kombinatorik & Spieltheorie',
      topic: 'Zählprinzipien, Binomialkoeffizienten & Wahrscheinlichkeiten',
      cards: [
        { id: 'c1', x: 80,  y: 80,  cat: 'formula',  title: '4 Fälle der Kombinatorik', text: 'Mit/ohne Zurücklegen × mit/ohne Reihenfolge:\nn^k, n!/(n-k)!, (n+k-1 über k), (n über k)', tags: ['Formelsammlung'], checklist: [] },
        { id: 'c2', x: 400, y: 80,  cat: 'note',     title: 'Anwendungsbeispiel', text: 'Passwort-Komplexität oder Lotto / Kartenspiel analysieren.', tags: ['Praxis'], checklist: [] },
        { id: 'c3', x: 240, y: 300, cat: 'source',   title: 'Übungsblatt Kombinatorik', text: 'Aufgaben zu Urnenmodellen & Schubfachprinzip.', tags: ['Übung'], checklist: [] },
      ],
      links: [
        { id: 'l1', from: 'c1', to: 'c2', label: 'angewendet auf' },
        { id: 'l2', from: 'c3', to: 'c1', label: 'vertieft' },
      ],
    },
    markov: {
      name: 'Markov-Ketten & Matrizen',
      topic: 'Übergangsmatrizen, stationäre Verteilungen & Eigenvektoren',
      cards: [
        { id: 'c1', x: 70,  y: 80,  cat: 'formula',  title: 'Übergangsmatrix P', text: 'Zeilen-/Spaltensumme = 1\nv_{n+1} = P · v_n\nStationär: P · v = v', tags: ['LinAlg'], checklist: [] },
        { id: 'c2', x: 390, y: 80,  cat: 'note',     title: 'Praxisbeispiel: PageRank / Wetter', text: 'Zustandsübergänge als gerichteter Graph + Matrix darstellen.', tags: ['Modell'], checklist: [] },
        { id: 'c3', x: 230, y: 300, cat: 'task',     title: 'Checkliste', text: '', tags: ['Todo'], checklist: [
          { text: 'Übergangsgraph zeichnen', done: false },
          { text: 'P^2 und Fixvektor berechnen', done: false },
        ] },
      ],
      links: [
        { id: 'l1', from: 'c1', to: 'c2', label: 'modelliert' },
        { id: 'l2', from: 'c2', to: 'c3', label: 'Aufgaben' },
      ],
    },
  };

  const MCI_TEMPLATES = {
    empty: {
      name: 'Freie Wahl (Leer)',
      topic: 'Eigenes MCI- / UX-Projekt frei definieren',
      cards: [
        { id: 'c1', x: 100, y: 90, cat: 'note', title: 'Projektidee & Nutzungskontext', text: 'Hier UX-Fragestellung, Zielgruppe (Personas) und Projektziele festhalten.\nDoppelklick auf das Board erstellt neue Karten!', tags: ['Start', 'UX'], checklist: [] },
      ],
      links: [],
    },
    usability: {
      name: 'Usability-Evaluation & Thinking Aloud',
      topic: 'Nutzerstudie nach ISO 9241-11, Thinking Aloud (5 TN), SUS & UEQ',
      cards: [
        { id: 'c1', x: 60,  y: 70,  cat: 'note',     title: '1. Evaluationsziel & Kontext', text: 'System, Zielgruppe und typische Nutzungsszenarien nach ISO 9241-11 (Effektivität, Effizienz, Zufriedenheit) festlegen.', tags: ['ISO 9241-11', 'Research'], checklist: [] },
        { id: 'c2', x: 360, y: 60,  cat: 'question', title: 'Thinking-Aloud-Leitfaden', text: '3–5 realistische Aufgaben ohne Suggestivhinweise formulieren.\nModerator-Regel: „Shut up and let them do the talking“ (CTA/RTA).', tags: ['Thinking Aloud', '5 TN'], checklist: [] },
        { id: 'c3', x: 670, y: 70,  cat: 'formula',  title: 'SUS & UEQ Auswertung', text: 'SUS-Score = (Σ(Pos−1) + Σ(5−Neg)) × 2,5\nBenchmark: Ø ≈ 68 Punkte\nUEQ: 6 Skalen (Attraktivität, Durchschaubarkeit, Effizienz, Steuerbarkeit, Stimulation, Originalität)', tags: ['Metriken', 'SUS'], checklist: [] },
        { id: 'c4', x: 200, y: 310, cat: 'source',   title: 'Vorlesung & Übungen (Prof. Essig)', text: 'Üb 3–8: Affinity/Empathy Map, Fragebogen-Pretest (1–2 P.) & Usability-Testing (5 TN ≈ 85 % Probleme).', tags: ['Skript'], checklist: [] },
        { id: 'c5', x: 520, y: 310, cat: 'task',     title: 'Meilensteine Evaluation', text: '', tags: ['Plan'], checklist: [
          { text: 'Aufgaben-Leitfaden & Einverständnis erstellen', done: true },
          { text: 'Pretest mit 1–2 Personen durchführen', done: false },
          { text: '5 Thinking-Aloud-Sessions & SUS auswerten', done: false },
          { text: 'Projektbericht (8–12 Seiten) finalisieren', done: false },
        ] },
      ],
      links: [
        { id: 'l1', from: 'c1', to: 'c2', label: 'definiert Aufgaben' },
        { id: 'l2', from: 'c2', to: 'c3', label: 'liefert Messdaten' },
        { id: 'l3', from: 'c4', to: 'c2', label: 'Methodik' },
        { id: 'l4', from: 'c3', to: 'c5', label: 'Ergebnisse für' },
      ],
    },
    prototyping: {
      name: 'Prototyping & WCAG-Audit',
      topic: 'Lo-Fi/Hi-Fi-Prototyp (Canva/Marvel/Figma), Nielsen-Heuristiken & WCAG 2.1 AA',
      cards: [
        { id: 'c1', x: 60,  y: 70,  cat: 'note',     title: '1. Personas & Storyboard', text: 'Primär- & Sekundär-Persona (Alan Cooper) sowie Nutzungsszenario (Kontext → Handlung → Konsequenz inkl. Fehlerfälle).', tags: ['Personas', 'Storyboard'], checklist: [] },
        { id: 'c2', x: 360, y: 60,  cat: 'file',     title: 'Lo-Fi → Hi-Fi Prototyp', text: 'Wireframes / Canva (390×844 px) → Marvel Hotspots („Hide hotspot hints“ aktivieren!) oder Figma Click-Dummy.', tags: ['Prototyping', 'Marvel'], checklist: [] },
        { id: 'c3', x: 670, y: 70,  cat: 'formula',  title: 'WCAG 2.1 (POUR) & Heuristiken', text: 'POUR: Wahrnehmbar · Bedienbar · Verständlich · Robust\nAA-Kontrast: Text ≥ 4,5:1 | Groß ≥ 3:1\nRedundante Kodierung: Farbe + Icon + Text (8 % Männer farbfehlsichtig)', tags: ['WCAG', 'ISO 9241-110'], checklist: [] },
        { id: 'c4', x: 200, y: 310, cat: 'question', title: 'Heuristische Prüfung (Nielsen)', text: 'Systemstatus sichtbar? Nutzerkontrolle/Undo? Konsistenz? Wiedererkennen statt Erinnern? Fehlervermeidung?', tags: ['Nielsen', 'Audit'], checklist: [] },
        { id: 'c5', x: 520, y: 310, cat: 'task',     title: 'Checkliste Prototyp & Audit', text: '', tags: ['Todo'], checklist: [
          { text: 'Screens & Klickpfade im Prototyp verknüpfen', done: false },
          { text: 'Kontrast- & Tastatur-Check (WCAG AA)', done: false },
          { text: 'Redesign-Iteration dokumentieren', done: false },
        ] },
      ],
      links: [
        { id: 'l1', from: 'c1', to: 'c2', label: 'leitet Flows ab' },
        { id: 'l2', from: 'c2', to: 'c3', label: 'prüfen gegen' },
        { id: 'l3', from: 'c4', to: 'c2', label: 'deckt Mängel auf' },
        { id: 'l4', from: 'c3', to: 'c5', label: 'Maßnahmen' },
      ],
    },
  };

  const SUBJECT_CONFIGS = {
    mathe: {
      templates: TEMPLATES,
      defaultTemplate: 'rsa',
      defaultBoardTitle: 'Meine Mathe-Projektarbeit',
      newBoardPrompt: 'Neues Mathe-Projekt',
      exportSlug: 'mathe-pinnwand',
    },
    mci: {
      templates: MCI_TEMPLATES,
      defaultTemplate: 'usability',
      defaultBoardTitle: 'Meine MCI-Projektarbeit',
      newBoardPrompt: 'Neues MCI-Projekt',
      exportSlug: 'mci-pinnwand',
    },
  };

  const state = {
    rootId: null,
    subjectId: 'mathe',
    loadedKey: null,
    boards: [],
    activeBoardId: null,
    connectMode: false,
    connectFromId: null,
    search: '',
    filterCat: 'all',
    fullscreen: false,
    dragging: null,
    panning: null,
    editingCardId: null,
    pendingPos: null,
  };

  function getSubjectConfig() {
    return SUBJECT_CONFIGS[state.subjectId] || SUBJECT_CONFIGS.mathe;
  }

  function getTemplates() {
    return getSubjectConfig().templates;
  }

  function getProfileId() {
    try {
      if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile) {
        const p = ProfileEngine.getActiveProfile();
        if (p && p.id) return p.id;
      }
    } catch (_) {}
    return 'default';
  }

  function storageKey() {
    const sid = state.subjectId || 'mathe';
    if (sid === 'mathe') return `studyhub_mathe_pinnwand_${getProfileId()}`;
    return `studyhub_${sid}_pinnwand_${getProfileId()}`;
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg, type = 'info') {
    if (typeof showToast === 'function') showToast(msg, type);
  }

  function loadData() {
    const key = storageKey();
    state.loadedKey = key;
    state.connectMode = false;
    state.connectFromId = null;
    state.dragging = null;
    state.panning = null;
    state.editingCardId = null;
    state.pendingPos = null;
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.boards) && parsed.boards.length) {
          state.boards = parsed.boards;
          state.activeBoardId = parsed.activeBoardId || parsed.boards[0].id;
          return;
        }
      }
    } catch (_) {}
    const cfg = getSubjectConfig();
    const initial = createBoardFromTemplate(cfg.defaultTemplate, cfg.defaultBoardTitle);
    state.boards = [initial];
    state.activeBoardId = initial.id;
    saveData();
  }

  function saveData() {
    try {
      localStorage.setItem(storageKey(), JSON.stringify({
        boards: state.boards,
        activeBoardId: state.activeBoardId,
      }));
    } catch (e) {
      toast('Speicherlimit im Browser erreicht (evtl. große Datei entfernen).', 'error');
    }
  }

  function activeBoard() {
    let b = state.boards.find(x => x.id === state.activeBoardId);
    if (!b && state.boards.length) {
      b = state.boards[0];
      state.activeBoardId = b.id;
    }
    if (b) {
      b.zoom = b.zoom || 1;
      b.panX = b.panX || 0;
      b.panY = b.panY || 0;
      b.cards = b.cards || [];
      b.links = b.links || [];
    }
    return b;
  }

  function createBoardFromTemplate(tplKey, customTitle) {
    const templates = getTemplates();
    const tpl = templates[tplKey] || templates.empty;
    const idMap = {};
    const cards = tpl.cards.map(c => {
      const nid = uid('c');
      idMap[c.id] = nid;
      return {
        id: nid,
        x: c.x,
        y: c.y,
        cat: c.cat || 'note',
        title: c.title,
        text: c.text || '',
        tags: [...(c.tags || [])],
        url: c.url || '',
        file: c.file || null,
        checklist: (c.checklist || []).map(i => ({ text: i.text, done: Boolean(i.done) })),
      };
    });
    const links = tpl.links.map(l => ({
      id: uid('l'),
      from: idMap[l.from],
      to: idMap[l.to],
      label: l.label || '',
    })).filter(l => l.from && l.to);

    return {
      id: uid('board'),
      title: customTitle || tpl.name,
      topic: tpl.topic || '',
      zoom: 1,
      panX: 0,
      panY: 0,
      cards,
      links,
    };
  }

  function render(rootId, subjectId) {
    if (rootId) state.rootId = rootId;
    if (subjectId !== undefined) {
      state.subjectId = subjectId || 'mathe';
    } else if (rootId) {
      state.subjectId = 'mathe';
    }
    const root = document.getElementById(state.rootId);
    if (!root) return;
    if (!state.boards.length || state.loadedKey !== storageKey()) loadData();

    const templates = getTemplates();
    const board = activeBoard();
    const catPills = Object.entries(CATEGORIES).map(([k, v]) => {
      const active = state.filterCat === k;
      return `<button onclick="MathePinnwand.setFilter('${k}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
        active ? 'text-[#0b0816] font-extrabold' : 'bg-ide-bg/80 text-ide-muted hover:text-white border-ide-border'
      }" style="${active ? `background:${v.color};border-color:${v.color}` : ''}">${v.icon} ${v.label}</button>`;
    }).join('');

    root.innerHTML = `
      <div class="${state.fullscreen ? 'fixed inset-0 z-50 bg-ide-bg p-3 sm:p-5 flex flex-col gap-3' : 'space-y-4'}">
        <!-- Header & Board Switcher -->
        <div class="sunset-card rounded-2xl p-4 sm:p-5 space-y-3 shrink-0">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 flex-wrap min-w-0">
              <span class="text-xl">📌</span>
              <input id="mp-board-title" type="text" value="${esc(board.title)}"
                onchange="MathePinnwand.updateBoardMeta('title', this.value)"
                class="bg-transparent border-b border-transparent hover:border-ide-border focus:border-ide-blue focus:outline-none text-lg sm:text-xl font-extrabold text-white px-1 py-0.5 min-w-[200px]" />
              <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-ide-blue/15 text-ide-blue border border-ide-blue/30">
                ${board.cards.length} Karten · ${board.links.length} Verbindungen
              </span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <select onchange="MathePinnwand.switchBoard(this.value)" class="bg-ide-bg border border-ide-border rounded-xl px-2.5 py-1.5 text-xs text-white">
                ${state.boards.map(b => `<option value="${b.id}" ${b.id === board.id ? 'selected' : ''}>${esc(b.title)}</option>`).join('')}
              </select>
              <button onclick="MathePinnwand.newBoard()" class="px-2.5 py-1.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white">+ Neues Board</button>
              ${state.boards.length > 1 ? `<button onclick="MathePinnwand.deleteBoard()" class="px-2.5 py-1.5 rounded-xl bg-ide-red/15 hover:bg-ide-red/25 border border-ide-red/35 text-xs font-semibold text-ide-red" title="Board löschen">🗑</button>` : ''}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input type="text" value="${esc(board.topic)}" placeholder="Thema / Leitfrage deiner Projektarbeit..."
              onchange="MathePinnwand.updateBoardMeta('topic', this.value)"
              class="flex-1 min-w-[220px] bg-ide-bg/80 border border-ide-border rounded-xl px-3 py-1.5 text-xs text-ide-text focus:outline-none focus:border-ide-blue" />
            <select id="mp-tpl-select" onchange="if(this.value){MathePinnwand.applyTemplate(this.value);this.value='';}" class="bg-ide-bg border border-ide-purple/40 rounded-xl px-2.5 py-1.5 text-xs text-ide-purple font-semibold">
              <option value="">✨ Vorlage laden...</option>
              ${Object.entries(templates).map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('')}
            </select>
          </div>
        </div>

        <!-- Toolbar -->
        <div class="rounded-2xl bg-ide-surface border border-ide-border p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <button onclick="MathePinnwand.openCardModal()" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#2de2e6] to-[#00f5d4] text-[#0b0816] text-xs font-extrabold transition">+ Karte</button>
            <button onclick="MathePinnwand.toggleConnectMode()" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              state.connectMode ? 'bg-ide-purple text-[#0b0816] border-ide-purple animate-pulse' : 'bg-ide-elevated hover:bg-ide-hover text-ide-purple border-ide-purple/40'
            }">🔗 ${state.connectMode ? (state.connectFromId ? 'Zielkarte wählen...' : 'Startkarte wählen...') : 'Verbinden'}</button>
            <button onclick="MathePinnwand.autoLayout()" class="px-2.5 py-1.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white">⊞ Ordnen</button>
            <button onclick="MathePinnwand.centerView()" class="px-2.5 py-1.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white">⌖ Zentrieren</button>
          </div>

          <div class="flex items-center gap-1.5 flex-wrap">
            <input type="text" value="${esc(state.search)}" oninput="MathePinnwand.setSearch(this.value)" placeholder="🔍 Suchen..."
              class="w-36 sm:w-44 bg-ide-bg border border-ide-border rounded-xl px-2.5 py-1 text-xs text-white focus:outline-none focus:border-ide-blue" />
            <div class="flex items-center gap-1 bg-ide-bg border border-ide-border rounded-xl px-1.5 py-1 text-xs font-mono">
              <button onclick="MathePinnwand.zoomBy(-0.1)" class="px-1.5 hover:text-ide-blue">−</button>
              <span id="mp-zoom-label" class="w-10 text-center text-[11px]">${Math.round(board.zoom * 100)}%</span>
              <button onclick="MathePinnwand.zoomBy(0.1)" class="px-1.5 hover:text-ide-blue">+</button>
            </div>
            <button onclick="MathePinnwand.exportJson()" class="px-2.5 py-1.5 rounded-xl bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-ide-blue font-semibold">💾 Export</button>
            <label class="px-2.5 py-1.5 rounded-xl bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-ide-muted hover:text-white font-semibold cursor-pointer">
              📂 Import
              <input type="file" accept=".json" onchange="MathePinnwand.importJson(this.files[0])" class="hidden" />
            </label>
            <button onclick="MathePinnwand.toggleFullscreen()" class="px-2.5 py-1.5 rounded-xl bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs text-white font-semibold">${state.fullscreen ? '🗗' : '⛶'}</button>
          </div>
        </div>

        <!-- Category Filter Pills -->
        <div class="flex items-center gap-1.5 flex-wrap shrink-0">
          <button onclick="MathePinnwand.setFilter('all')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
            state.filterCat === 'all' ? 'bg-ide-blue text-[#0b0816] border-ide-blue font-extrabold' : 'bg-ide-bg/80 text-ide-muted hover:text-white border-ide-border'
          }">Alle</button>
          ${catPills}
          <span class="ml-auto text-[11px] text-ide-muted hidden sm:inline">Tipp: Doppelklick auf freie Fläche = neue Karte · Hintergrund ziehen = verschieben</span>
        </div>

        <!-- Interactive Board Canvas -->
        <div id="mp-canvas"
          class="relative w-full ${state.fullscreen ? 'flex-1' : 'h-[620px]'} rounded-2xl border border-ide-border overflow-hidden select-none cursor-grab active:cursor-grabbing"
          style="background-color:#0b0816; background-image: radial-gradient(rgba(159, 148, 189, 0.22) 1px, transparent 1px); background-size: 22px 22px;">
          <div id="mp-stage" class="absolute inset-0 origin-top-left" style="transform: translate(${board.panX}px, ${board.panY}px) scale(${board.zoom}); width: 3200px; height: 2200px;">
            <svg id="mp-svg" class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 3200 2200">
              <defs>
                <marker id="mp-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#2de2e6" />
                </marker>
              </defs>
              <g id="mp-links-layer" class="pointer-events-auto"></g>
            </svg>
            <div id="mp-cards-layer" class="absolute inset-0"></div>
          </div>
        </div>
      </div>

      <!-- Card Editor Modal -->
      <div id="mp-modal" onclick="if(event.target===this) MathePinnwand.closeCardModal();" class="hidden fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-ide-surface border border-ide-blue/50 rounded-2xl max-w-lg w-full p-5 shadow-2xl space-y-3.5 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between">
            <h3 id="mp-modal-title" class="text-base font-bold text-white">Karte bearbeiten</h3>
            <button onclick="MathePinnwand.closeCardModal()" class="w-8 h-8 rounded-lg bg-ide-hover text-ide-muted hover:text-white">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2.5 text-xs">
            <div>
              <label class="block text-ide-muted mb-1">Kategorie</label>
              <select id="mp-f-cat" class="w-full bg-ide-bg border border-ide-border rounded-xl px-3 py-2 text-white">
                ${Object.entries(CATEGORIES).map(([k, v]) => `<option value="${k}">${v.icon} ${v.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-ide-muted mb-1">Tags (kommagetrennt)</label>
              <input id="mp-f-tags" type="text" placeholder="z.B. Beweis, Kapitel 2" class="w-full bg-ide-bg border border-ide-border rounded-xl px-3 py-2 text-white" />
            </div>
          </div>
          <div class="text-xs">
            <label class="block text-ide-muted mb-1">Titel</label>
            <input id="mp-f-title" type="text" placeholder="Titel der Karte..." class="w-full bg-ide-bg border border-ide-border rounded-xl px-3 py-2 text-white font-semibold" />
          </div>
          <div class="text-xs">
            <label class="block text-ide-muted mb-1">Inhalt / Notiz / Formel</label>
            <textarea id="mp-f-text" rows="4" placeholder="Text, Rechenweg, Formel oder Zusammenfassung..." class="w-full bg-ide-bg border border-ide-border rounded-xl p-3 text-white font-mono text-xs"></textarea>
          </div>
          <div class="text-xs">
            <label class="block text-ide-muted mb-1">Checkliste (eine Zeile pro Punkt, optional)</label>
            <textarea id="mp-f-check" rows="2" placeholder="Aufgabe 1&#10;Aufgabe 2" class="w-full bg-ide-bg border border-ide-border rounded-xl p-2.5 text-white text-xs"></textarea>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div>
              <label class="block text-ide-muted mb-1">Link / URL (optional)</label>
              <input id="mp-f-url" type="url" placeholder="https://..." class="w-full bg-ide-bg border border-ide-border rounded-xl px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-ide-muted mb-1">Datei anhängen (max. 2 MB)</label>
              <input id="mp-f-file" type="file" class="w-full text-[11px] text-ide-muted file:mr-2 file:py-1.5 file:px-2.5 file:rounded-lg file:border-0 file:bg-ide-elevated file:text-white" />
              <div id="mp-f-file-info" class="text-[10px] text-ide-cyan mt-1"></div>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button onclick="MathePinnwand.closeCardModal()" class="px-4 py-2 rounded-xl bg-ide-hover text-xs font-semibold text-white border border-ide-border">Abbrechen</button>
            <button onclick="MathePinnwand.saveCardModal()" class="px-4 py-2 rounded-xl bg-ide-blue text-[#0b0816] text-xs font-extrabold">Speichern</button>
          </div>
        </div>
      </div>
    `;

    bindCanvasEvents();
    renderBoardContents();
  }

  function renderBoardContents() {
    const board = activeBoard();
    const cardsLayer = document.getElementById('mp-cards-layer');
    if (!cardsLayer || !board) return;

    const q = state.search.trim().toLowerCase();
    cardsLayer.innerHTML = board.cards.map(c => {
      const cat = CATEGORIES[c.cat] || CATEGORIES.note;
      const matchCat = state.filterCat === 'all' || c.cat === state.filterCat;
      const matchSearch = !q || [c.title, c.text, ...(c.tags || [])].join(' ').toLowerCase().includes(q);
      const dimmed = !(matchCat && matchSearch);
      const isConnectSrc = state.connectMode && state.connectFromId === c.id;

      const checklistHtml = (c.checklist && c.checklist.length)
        ? `<div class="mt-2 space-y-1 border-t border-white/10 pt-2">${c.checklist.map((item, idx) => `
            <label class="flex items-start gap-1.5 text-[11px] cursor-pointer" onpointerdown="event.stopPropagation()">
              <input type="checkbox" ${item.done ? 'checked' : ''} onchange="MathePinnwand.toggleCheck('${c.id}', ${idx})" class="mt-0.5 accent-[#38ef7d]" />
              <span class="${item.done ? 'line-through text-ide-muted' : 'text-ide-text'}">${esc(item.text)}</span>
            </label>`).join('')}</div>`
        : '';

      const fileHtml = c.file
        ? `<div class="mt-2 p-2 rounded-lg bg-black/30 border border-white/10 text-[11px]" onpointerdown="event.stopPropagation()">
            ${c.file.type && c.file.type.startsWith('image/') ? `<img src="${c.file.dataUrl}" alt="${esc(c.file.name)}" class="max-h-28 rounded mb-1.5 object-contain" />` : ''}
            <a href="${c.file.dataUrl}" download="${esc(c.file.name)}" class="text-ide-cyan hover:underline font-mono break-all">📎 ${esc(c.file.name)}</a>
          </div>`
        : '';

      const urlHtml = c.url
        ? `<a href="${esc(c.url)}" target="_blank" rel="noopener" onpointerdown="event.stopPropagation()" class="mt-1.5 inline-block text-[11px] text-ide-blue hover:underline break-all">🔗 Link öffnen</a>`
        : '';

      const tagsHtml = (c.tags && c.tags.length)
        ? `<div class="flex flex-wrap gap-1 mt-2">${c.tags.map(t => `<span class="px-1.5 py-0.5 rounded bg-black/35 text-[10px] font-mono text-ide-muted">#${esc(t)}</span>`).join('')}</div>`
        : '';

      return `
        <div data-card-id="${c.id}"
          class="mp-card absolute w-[250px] rounded-2xl p-3.5 shadow-xl backdrop-blur-sm transition-opacity ${dimmed ? 'opacity-25' : 'opacity-100'} ${isConnectSrc ? 'ring-2 ring-ide-purple' : ''}"
          style="left:${c.x}px; top:${c.y}px; background:${cat.bg}; border:1.5px solid ${isConnectSrc ? '#ff5e9c' : cat.border}; cursor:${state.connectMode ? 'crosshair' : 'grab'};">
          <div class="flex items-center justify-between gap-1.5 mb-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/35" style="color:${cat.color}">${cat.icon} ${cat.label}</span>
            <div class="flex items-center gap-1" onpointerdown="event.stopPropagation()">
              <button onclick="MathePinnwand.startConnectFrom('${c.id}')" title="Verbinden" class="w-6 h-6 rounded-lg hover:bg-white/10 text-xs">🔗</button>
              <button onclick="MathePinnwand.openCardModal('${c.id}')" title="Bearbeiten" class="w-6 h-6 rounded-lg hover:bg-white/10 text-xs">✏️</button>
              <button onclick="MathePinnwand.deleteCard('${c.id}')" title="Löschen" class="w-6 h-6 rounded-lg hover:bg-ide-red/20 text-xs text-ide-red">✕</button>
            </div>
          </div>
          <h4 class="text-xs font-bold text-white leading-snug">${esc(c.title)}</h4>
          ${c.text ? `<p class="text-[11px] text-ide-text/90 mt-1.5 whitespace-pre-wrap leading-relaxed break-words">${esc(c.text)}</p>` : ''}
          ${checklistHtml}
          ${urlHtml}
          ${fileHtml}
          ${tagsHtml}
        </div>`;
    }).join('');

    renderLinks();
  }

  function renderLinks() {
    const board = activeBoard();
    const layer = document.getElementById('mp-links-layer');
    if (!layer || !board) return;

    const cardMap = new Map(board.cards.map(c => [c.id, c]));
    layer.innerHTML = board.links.map(l => {
      const a = cardMap.get(l.from);
      const b = cardMap.get(l.to);
      if (!a || !b) return '';
      const x1 = a.x + 125, y1 = a.y + 60;
      const x2 = b.x + 125, y2 = b.y + 60;
      const dx = Math.abs(x2 - x1) * 0.45 + 30;
      const d = `M ${x1} ${y1} C ${x1 + (x2 >= x1 ? dx : -dx)} ${y1}, ${x2 - (x2 >= x1 ? dx : -dx)} ${y2}, ${x2} ${y2}`;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;

      return `
        <g class="cursor-pointer group" onclick="MathePinnwand.editLink('${l.id}')">
          <path d="${d}" fill="none" stroke="transparent" stroke-width="14" />
          <path d="${d}" fill="none" stroke="#2de2e6" stroke-width="2" stroke-opacity="0.75" marker-end="url(#mp-arrow)" />
          ${l.label ? `
            <rect x="${mx - l.label.length * 3.6 - 8}" y="${my - 10}" width="${l.label.length * 7.2 + 16}" height="20" rx="6" fill="#140f26" stroke="#2de2e6" stroke-opacity="0.5" />
            <text x="${mx}" y="${my + 4}" text-anchor="middle" fill="#f3effd" font-size="11" font-family="Inter, sans-serif">${esc(l.label)}</text>
          ` : `
            <circle cx="${mx}" cy="${my}" r="5" fill="#140f26" stroke="#2de2e6" stroke-width="1.5" />
          `}
        </g>`;
    }).join('');
  }

  function bindCanvasEvents() {
    const canvas = document.getElementById('mp-canvas');
    if (!canvas) return;

    canvas.onpointerdown = (e) => {
      const cardEl = e.target.closest('.mp-card');
      const board = activeBoard();
      if (!board) return;

      if (cardEl) {
        const cid = cardEl.dataset.cardId;
        if (state.connectMode) {
          handleConnectClick(cid);
          return;
        }
        const card = board.cards.find(c => c.id === cid);
        if (!card) return;
        state.dragging = { id: cid, startX: e.clientX, startY: e.clientY, origX: card.x, origY: card.y };
        cardEl.setPointerCapture(e.pointerId);
      } else {
        state.panning = { startX: e.clientX, startY: e.clientY, origPanX: board.panX, origPanY: board.panY };
        canvas.setPointerCapture(e.pointerId);
      }
    };

    canvas.onpointermove = (e) => {
      const board = activeBoard();
      if (!board) return;
      if (state.dragging) {
        const dx = (e.clientX - state.dragging.startX) / board.zoom;
        const dy = (e.clientY - state.dragging.startY) / board.zoom;
        const card = board.cards.find(c => c.id === state.dragging.id);
        if (card) {
          card.x = Math.max(0, Math.round(state.dragging.origX + dx));
          card.y = Math.max(0, Math.round(state.dragging.origY + dy));
          const el = document.querySelector(`.mp-card[data-card-id="${card.id}"]`);
          if (el) { el.style.left = card.x + 'px'; el.style.top = card.y + 'px'; }
          renderLinks();
        }
      } else if (state.panning) {
        board.panX = Math.round(state.panning.origPanX + (e.clientX - state.panning.startX));
        board.panY = Math.round(state.panning.origPanY + (e.clientY - state.panning.startY));
        const stage = document.getElementById('mp-stage');
        if (stage) stage.style.transform = `translate(${board.panX}px, ${board.panY}px) scale(${board.zoom})`;
      }
    };

    canvas.onpointerup = () => {
      if (state.dragging || state.panning) {
        state.dragging = null;
        state.panning = null;
        saveData();
      }
    };

    canvas.ondblclick = (e) => {
      if (e.target.closest('.mp-card')) return;
      const rect = canvas.getBoundingClientRect();
      const board = activeBoard();
      const x = Math.max(20, Math.round((e.clientX - rect.left - board.panX) / board.zoom - 125));
      const y = Math.max(20, Math.round((e.clientY - rect.top - board.panY) / board.zoom - 40));
      state.pendingPos = { x, y };
      openCardModal(null);
    };
  }

  function handleConnectClick(cid) {
    const board = activeBoard();
    if (!state.connectFromId) {
      state.connectFromId = cid;
      renderBoardContents();
      return;
    }
    if (state.connectFromId === cid) {
      state.connectFromId = null;
      state.connectMode = false;
      render();
      return;
    }
    const label = prompt('Bezeichnung der Verbindung (optional, z.B. "beweist", "basiert auf"):', '');
    if (label !== null) {
      board.links.push({ id: uid('l'), from: state.connectFromId, to: cid, label: label.trim() });
      saveData();
    }
    state.connectFromId = null;
    state.connectMode = false;
    render();
  }

  function openCardModal(cardId) {
    const board = activeBoard();
    state.editingCardId = cardId || null;
    const card = cardId ? board.cards.find(c => c.id === cardId) : null;
    const modal = document.getElementById('mp-modal');
    if (!modal) return;
    document.getElementById('mp-modal-title').textContent = card ? 'Karte bearbeiten' : 'Neue Karte erstellen';
    document.getElementById('mp-f-cat').value = card ? card.cat : 'note';
    document.getElementById('mp-f-tags').value = card ? (card.tags || []).join(', ') : '';
    document.getElementById('mp-f-title').value = card ? card.title : '';
    document.getElementById('mp-f-text').value = card ? card.text : '';
    document.getElementById('mp-f-check').value = card && card.checklist ? card.checklist.map(i => i.text).join('\n') : '';
    document.getElementById('mp-f-url').value = card ? (card.url || '') : '';
    document.getElementById('mp-f-file').value = '';
    document.getElementById('mp-f-file-info').textContent = card && card.file ? `Aktuell: ${card.file.name}` : '';
    modal.classList.remove('hidden');
  }

  function closeCardModal() {
    document.getElementById('mp-modal')?.classList.add('hidden');
    state.editingCardId = null;
    state.pendingPos = null;
  }

  function saveCardModal() {
    const board = activeBoard();
    const title = document.getElementById('mp-f-title').value.trim() || 'Ohne Titel';
    const cat = document.getElementById('mp-f-cat').value;
    const text = document.getElementById('mp-f-text').value;
    const tags = document.getElementById('mp-f-tags').value.split(',').map(s => s.trim()).filter(Boolean);
    const url = document.getElementById('mp-f-url').value.trim();
    const checkLines = document.getElementById('mp-f-check').value.split('\n').map(s => s.trim()).filter(Boolean);
    const fileInput = document.getElementById('mp-f-file');
    const file = fileInput.files && fileInput.files[0];

    const finish = (fileObj) => {
      if (state.editingCardId) {
        const card = board.cards.find(c => c.id === state.editingCardId);
        if (card) {
          const oldMap = new Map((card.checklist || []).map(i => [i.text, i.done]));
          card.cat = cat; card.title = title; card.text = text; card.tags = tags; card.url = url;
          card.checklist = checkLines.map(t => ({ text: t, done: Boolean(oldMap.get(t)) }));
          if (fileObj) card.file = fileObj;
        }
      } else {
        const pos = state.pendingPos || { x: 80 + (board.cards.length % 4) * 270, y: 80 + Math.floor(board.cards.length / 4) * 190 };
        board.cards.push({
          id: uid('c'), x: pos.x, y: pos.y, cat, title, text, tags, url,
          file: fileObj || null,
          checklist: checkLines.map(t => ({ text: t, done: false })),
        });
      }
      saveData();
      closeCardModal();
      render();
    };

    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast('Datei ist größer als 2 MB (Browser-Limit). Bitte kleinere Datei oder URL nutzen.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => finish({ name: file.name, type: file.type, dataUrl: reader.result });
      reader.readAsDataURL(file);
    } else {
      finish(null);
    }
  }

  global.MathePinnwand = {
    render,
    switchBoard(id) { state.activeBoardId = id; saveData(); render(); },
    newBoard() {
      const name = prompt('Name des neuen Projekt-Boards:', getSubjectConfig().newBoardPrompt);
      if (!name) return;
      const b = createBoardFromTemplate('empty', name.trim());
      state.boards.push(b);
      state.activeBoardId = b.id;
      saveData();
      render();
    },
    deleteBoard() {
      if (state.boards.length <= 1) return;
      if (!confirm('Dieses Board wirklich löschen?')) return;
      state.boards = state.boards.filter(b => b.id !== state.activeBoardId);
      state.activeBoardId = state.boards[0].id;
      saveData();
      render();
    },
    updateBoardMeta(field, val) {
      const b = activeBoard();
      if (b) { b[field] = val.trim(); saveData(); }
    },
    applyTemplate(tplKey) {
      if (!confirm('Aktuelles Board durch diese Vorlage ersetzen?')) return;
      const cur = activeBoard();
      const fresh = createBoardFromTemplate(tplKey, cur.title);
      fresh.id = cur.id;
      const idx = state.boards.findIndex(b => b.id === cur.id);
      state.boards[idx] = fresh;
      saveData();
      render();
    },
    openCardModal,
    closeCardModal,
    saveCardModal,
    deleteCard(id) {
      const b = activeBoard();
      b.cards = b.cards.filter(c => c.id !== id);
      b.links = b.links.filter(l => l.from !== id && l.to !== id);
      saveData();
      render();
    },
    toggleCheck(cardId, idx) {
      const b = activeBoard();
      const c = b.cards.find(x => x.id === cardId);
      if (c && c.checklist && c.checklist[idx]) {
        c.checklist[idx].done = !c.checklist[idx].done;
        saveData();
      }
    },
    toggleConnectMode() {
      state.connectMode = !state.connectMode;
      state.connectFromId = null;
      render();
    },
    startConnectFrom(id) {
      state.connectMode = true;
      state.connectFromId = id;
      render();
    },
    editLink(linkId) {
      const b = activeBoard();
      const l = b.links.find(x => x.id === linkId);
      if (!l) return;
      const next = prompt('Verbindungs-Label bearbeiten (leer lassen = ohne Text, "DEL" = löschen):', l.label || '');
      if (next === null) return;
      if (next.trim().toUpperCase() === 'DEL') {
        b.links = b.links.filter(x => x.id !== linkId);
      } else {
        l.label = next.trim();
      }
      saveData();
      render();
    },
    autoLayout() {
      const b = activeBoard();
      b.cards.forEach((c, i) => {
        c.x = 60 + (i % 3) * 290;
        c.y = 60 + Math.floor(i / 3) * 230;
      });
      b.panX = 0; b.panY = 0; b.zoom = 1;
      saveData();
      render();
    },
    centerView() {
      const b = activeBoard();
      b.panX = 0; b.panY = 0; b.zoom = 1;
      saveData();
      render();
    },
    zoomBy(delta) {
      const b = activeBoard();
      b.zoom = Math.min(1.5, Math.max(0.5, Math.round((b.zoom + delta) * 10) / 10));
      saveData();
      const stage = document.getElementById('mp-stage');
      if (stage) stage.style.transform = `translate(${b.panX}px, ${b.panY}px) scale(${b.zoom})`;
      const lbl = document.getElementById('mp-zoom-label');
      if (lbl) lbl.textContent = `${Math.round(b.zoom * 100)}%`;
    },
    setSearch(val) { state.search = val; renderBoardContents(); },
    setFilter(cat) { state.filterCat = cat; render(); },
    toggleFullscreen() { state.fullscreen = !state.fullscreen; render(); },
    exportJson() {
      const b = activeBoard();
      const blob = new Blob([JSON.stringify(b, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${(b.title || getSubjectConfig().exportSlug).toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
      a.click();
    },
    importJson(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.cards)) throw new Error('Ungültiges Format');
          parsed.id = uid('board');
          state.boards.push(parsed);
          state.activeBoardId = parsed.id;
          saveData();
          render();
          toast('Pinnwand-Board importiert!', 'success');
        } catch (e) {
          toast('Import fehlgeschlagen: ' + e.message, 'error');
        }
      };
      reader.readAsText(file);
    },
  };
})(window);
