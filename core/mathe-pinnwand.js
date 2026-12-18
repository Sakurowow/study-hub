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
        { id: 'c1', x: 2875, y: 1935, cat: 'note', title: 'Projektidee & Ziel', text: 'Hier Thema, Fragestellung und Abgabetermin festhalten.\nDoppelklick auf das Board erstellt neue Karten!', tags: ['Start'], checklist: [] },
      ],
      links: [],
    },
    rsa: {
      name: 'RSA & Kryptographie',
      topic: 'Asymmetrische Verschlüsselung mit Primzahlen & Modulo-Arithmetik',
      cards: [
        { id: 'c1', x: 2660, y: 1770, cat: 'note',     title: '1. Projektziel: RSA verstehen', text: 'Schlüsselerzeugung, Ver- und Entschlüsselung an einem konkreten Beispiel zeigen.', tags: ['Ziel', 'Krypto'], checklist: [] },
        { id: 'c2', x: 2960, y: 1760, cat: 'formula',  title: 'Euler-Phi & Modul', text: 'n = p · q\nφ(n) = (p - 1)(q - 1)\ne · d ≡ 1 (mod φ(n))', tags: ['Modulo', 'Zahlentheorie'], checklist: [] },
        { id: 'c3', x: 3270, y: 1770, cat: 'formula',  title: 'Ver- & Entschlüsselung', text: 'c ≡ m^e (mod n)\nm ≡ c^d (mod n)\nSchnelle modulare Exponentiation (Square & Multiply)', tags: ['Algorithmus'], checklist: [] },
        { id: 'c4', x: 2800, y: 2010, cat: 'source',   title: 'Vorlesung Modulo & Gruppen', text: 'Prof. Zimmer — Skript Teil Algebra, Euklidischer Algorithmus & Inverses.', tags: ['Skript'], checklist: [] },
        { id: 'c5', x: 3120, y: 2010, cat: 'task',     title: 'Meilensteine Ausarbeitung', text: '', tags: ['Plan'], checklist: [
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
        { id: 'c1', x: 2680, y: 1780, cat: 'note',     title: 'Fragestellung', text: 'Wie findet Dijkstra den kürzesten Pfad in gewichteten Graphen ohne negative Kanten?', tags: ['Graphen'], checklist: [] },
        { id: 'c2', x: 2980, y: 1770, cat: 'formula',  title: 'Adjazenzmatrix A^k', text: 'Eintrag (i, j) in A^k zählt die Wege der Länge k von Knoten i nach j.', tags: ['Matrix'], checklist: [] },
        { id: 'c3', x: 3280, y: 1790, cat: 'question', title: 'Offene Frage: Negative Kanten?', text: 'Warum versagt Dijkstra bei negativen Kantengewichten? (Vergleich Bellman-Ford)', tags: ['Vergleich'], checklist: [] },
        { id: 'c4', x: 2980, y: 2010, cat: 'task',     title: 'Beispielgraph durchrechnen', text: '', tags: ['Praxis'], checklist: [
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
        { id: 'c1', x: 2680, y: 1780, cat: 'formula',  title: '4 Fälle der Kombinatorik', text: 'Mit/ohne Zurücklegen × mit/ohne Reihenfolge:\nn^k, n!/(n-k)!, (n+k-1 über k), (n über k)', tags: ['Formelsammlung'], checklist: [] },
        { id: 'c2', x: 3000, y: 1780, cat: 'note',     title: 'Anwendungsbeispiel', text: 'Passwort-Komplexität oder Lotto / Kartenspiel analysieren.', tags: ['Praxis'], checklist: [] },
        { id: 'c3', x: 2840, y: 2000, cat: 'source',   title: 'Übungsblatt Kombinatorik', text: 'Aufgaben zu Urnenmodellen & Schubfachprinzip.', tags: ['Übung'], checklist: [] },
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
        { id: 'c1', x: 2670, y: 1780, cat: 'formula',  title: 'Übergangsmatrix P', text: 'Zeilen-/Spaltensumme = 1\nv_{n+1} = P · v_n\nStationär: P · v = v', tags: ['LinAlg'], checklist: [] },
        { id: 'c2', x: 2990, y: 1780, cat: 'note',     title: 'Praxisbeispiel: PageRank / Wetter', text: 'Zustandsübergänge als gerichteter Graph + Matrix darstellen.', tags: ['Modell'], checklist: [] },
        { id: 'c3', x: 2830, y: 2000, cat: 'task',     title: 'Checkliste', text: '', tags: ['Todo'], checklist: [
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
        { id: 'c1', x: 2875, y: 1935, cat: 'note', title: 'Projektidee & Nutzungskontext', text: 'Hier UX-Fragestellung, Zielgruppe (Personas) und Projektziele festhalten.\nDoppelklick auf das Board erstellt neue Karten!', tags: ['Start', 'UX'], checklist: [] },
      ],
      links: [],
    },
    usability: {
      name: 'Usability-Evaluation & Thinking Aloud',
      topic: 'Nutzerstudie nach ISO 9241-11, Thinking Aloud (5 TN), SUS & UEQ',
      cards: [
        { id: 'c1', x: 2660, y: 1770, cat: 'note',     title: '1. Evaluationsziel & Kontext', text: 'System, Zielgruppe und typische Nutzungsszenarien nach ISO 9241-11 (Effektivität, Effizienz, Zufriedenheit) festlegen.', tags: ['ISO 9241-11', 'Research'], checklist: [] },
        { id: 'c2', x: 2960, y: 1760, cat: 'question', title: 'Thinking-Aloud-Leitfaden', text: '3–5 realistische Aufgaben ohne Suggestivhinweise formulieren.\nModerator-Regel: „Shut up and let them do the talking“ (CTA/RTA).', tags: ['Thinking Aloud', '5 TN'], checklist: [] },
        { id: 'c3', x: 3270, y: 1770, cat: 'formula',  title: 'SUS & UEQ Auswertung', text: 'SUS-Score = (Σ(Pos−1) + Σ(5−Neg)) × 2,5\nBenchmark: Ø ≈ 68 Punkte\nUEQ: 6 Skalen (Attraktivität, Durchschaubarkeit, Effizienz, Steuerbarkeit, Stimulation, Originalität)', tags: ['Metriken', 'SUS'], checklist: [] },
        { id: 'c4', x: 2800, y: 2010, cat: 'source',   title: 'Vorlesung & Übungen (Prof. Essig)', text: 'Üb 3–8: Affinity/Empathy Map, Fragebogen-Pretest (1–2 P.) & Usability-Testing (5 TN ≈ 85 % Probleme).', tags: ['Skript'], checklist: [] },
        { id: 'c5', x: 3120, y: 2010, cat: 'task',     title: 'Meilensteine Evaluation', text: '', tags: ['Plan'], checklist: [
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
        { id: 'c1', x: 2660, y: 1770, cat: 'note',     title: '1. Personas & Storyboard', text: 'Primär- & Sekundär-Persona (Alan Cooper) sowie Nutzungsszenario (Kontext → Handlung → Konsequenz inkl. Fehlerfälle).', tags: ['Personas', 'Storyboard'], checklist: [] },
        { id: 'c2', x: 2960, y: 1760, cat: 'file',     title: 'Lo-Fi → Hi-Fi Prototyp', text: 'Wireframes / Canva (390×844 px) → Marvel Hotspots („Hide hotspot hints“ aktivieren!) oder Figma Click-Dummy.', tags: ['Prototyping', 'Marvel'], checklist: [] },
        { id: 'c3', x: 3270, y: 1770, cat: 'formula',  title: 'WCAG 2.1 (POUR) & Heuristiken', text: 'POUR: Wahrnehmbar · Bedienbar · Verständlich · Robust\nAA-Kontrast: Text ≥ 4,5:1 | Groß ≥ 3:1\nRedundante Kodierung: Farbe + Icon + Text (8 % Männer farbfehlsichtig)', tags: ['WCAG', 'ISO 9241-110'], checklist: [] },
        { id: 'c4', x: 2800, y: 2010, cat: 'question', title: 'Heuristische Prüfung (Nielsen)', text: 'Systemstatus sichtbar? Nutzerkontrolle/Undo? Konsistenz? Wiedererkennen statt Erinnern? Fehlervermeidung?', tags: ['Nielsen', 'Audit'], checklist: [] },
        { id: 'c5', x: 3120, y: 2010, cat: 'task',     title: 'Checkliste Prototyp & Audit', text: '', tags: ['Todo'], checklist: [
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

  const LINK_COLORS = ['#2de2e6', '#ff4fa0', '#a78bfa', '#38ef7d', '#ffd166', '#ff9e64', '#60a5fa', '#f43f5e'];
  const FIREBASE_PINNWAND_BASE = 'https://study-hub-e29a5-default-rtdb.europe-west1.firebasedatabase.app/hub/pinnwand';
  const ROOM_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const CLIENT_ID = `cli_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const CLIENT_COLOR = LINK_COLORS[Math.floor(Math.random() * LINK_COLORS.length)];
  const PRESENCE_TTL_MS = 45000;
  const PRESENCE_INTERVAL_MS = 15000;
  const PUSH_DEBOUNCE_MS = 250;
  const POLL_FALLBACK_MS = 2500;

  const collab = {
    roomCode: null,
    subject: null,
    board: null,
    peers: [],
    eventSource: null,
    sseHealthy: false,
    pollTimer: null,
    presenceTimer: null,
    pushTimer: null,
    lastAppliedTs: 0,
    pendingRemotePayload: null,
    syncStatus: '',
    joining: false,
  };

  const state = {
    rootId: null,
    subjectId: 'mathe',
    loadedKey: null,
    boards: [],
    activeBoardId: null,
    connectMode: false,
    connectFromId: null,
    linking: null,
    search: '',
    filterCat: 'all',
    fullscreen: false,
    dragging: null,
    panning: null,
    editingCardId: null,
    editingLinkId: null,
    pendingPos: null,
    katexPreview: false,
    undoStack: [],
  };

  const DISCRETE_SYMBOLS = ['∀', '∃', '∈', '∉', '⊆', '∪', '∩', '∧', '∨', '¬', '→', '↔', '≡', '∑', '∏', '∞', '≤', '≥', '≠'];

  function pushUndo() {
    const b = activeBoard();
    if (!b) return;
    state.undoStack.push({
      boardId: b.id,
      cards: JSON.parse(JSON.stringify(b.cards || [])),
      links: JSON.parse(JSON.stringify(b.links || [])),
    });
    if (state.undoStack.length > 20) state.undoStack.shift();
  }

  function undo() {
    const b = activeBoard();
    if (!b || !state.undoStack.length) return;
    const snap = state.undoStack.pop();
    if (snap && snap.boardId === b.id) {
      b.cards = snap.cards;
      b.links = snap.links;
      saveData();
      render();
    }
  }

  function clearBoard() {
    const b = activeBoard();
    if (!b || (!b.cards.length && !b.links.length)) return;
    if (!confirm('Alle Karten und Verbindungen auf diesem Board wirklich leeren? (Kann mit Undo rückgängig gemacht werden)')) return;
    pushUndo();
    b.cards = [];
    b.links = [];
    saveData();
    render();
  }

  function renderKatexString(text) {
    const lines = String(text || '').split('\n');
    return lines.map(line => {
      const trimmed = line.trim();
      if (!trimmed) return '<div class="h-2"></div>';
      if (global.katex && typeof global.katex.renderToString === 'function') {
        try {
          return `<div class="py-0.5 overflow-x-auto">${global.katex.renderToString(trimmed, { throwOnError: false, displayMode: false })}</div>`;
        } catch (_) { /* fallback below */ }
      }
      return `<div class="font-mono text-xs py-0.5">${esc(trimmed)}</div>`;
    }).join('');
  }

  function updateKatexPreview() {
    const box = document.getElementById('mp-f-katex-preview');
    const ta = document.getElementById('mp-f-text');
    if (!box || !ta) return;
    if (!state.katexPreview) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    box.innerHTML = ta.value.trim()
      ? renderKatexString(ta.value)
      : '<span class="text-ide-muted italic text-[11px]">Formel-Vorschau erscheint hier...</span>';
  }

  function toggleKatexPreview() {
    state.katexPreview = !state.katexPreview;
    const btn = document.getElementById('mp-f-katex-btn');
    if (btn) {
      btn.className = state.katexPreview
        ? 'px-2 py-0.5 rounded-lg text-[11px] font-bold bg-ide-purple text-[#0b0816]'
        : 'px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-ide-elevated text-ide-muted hover:text-white border border-ide-border';
    }
    updateKatexPreview();
  }

  function insertSymbol(sym) {
    const ta = document.getElementById('mp-f-text');
    if (!ta) return;
    const start = typeof ta.selectionStart === 'number' ? ta.selectionStart : ta.value.length;
    const end = typeof ta.selectionEnd === 'number' ? ta.selectionEnd : ta.value.length;
    ta.value = ta.value.slice(0, start) + sym + ta.value.slice(end);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = start + sym.length;
    updateKatexPreview();
  }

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
    state.linking = null;
    state.dragging = null;
    state.panning = null;
    state.editingCardId = null;
    state.editingLinkId = null;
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

  function saveData(shouldSync = true) {
    if (collab.roomCode && collab.board) {
      if (shouldSync) scheduleRoomPush();
      return;
    }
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
    if (collab.roomCode && collab.board) {
      const b = collab.board;
      b.zoom = b.zoom || 1;
      if (typeof b.panX !== 'number') b.panX = null;
      if (typeof b.panY !== 'number') b.panY = null;
      b.cards = b.cards || [];
      b.links = b.links || [];
      return b;
    }
    let b = state.boards.find(x => x.id === state.activeBoardId);
    if (!b && state.boards.length) {
      b = state.boards[0];
      state.activeBoardId = b.id;
    }
    if (b) {
      b.zoom = b.zoom || 1;
      if (typeof b.panX !== 'number') b.panX = null;
      if (typeof b.panY !== 'number') b.panY = null;
      b.cards = b.cards || [];
      b.links = b.links || [];
    }
    return b;
  }

  /* ── Real-Time Collaboration (Firebase RTDB) ─────────────────────────── */

  function getCollabUserName() {
    try {
      if (typeof ProfileEngine !== 'undefined' && ProfileEngine.getActiveProfile) {
        const p = ProfileEngine.getActiveProfile();
        if (p && p.name) return String(p.name).trim() || 'Gast';
      }
    } catch (_) {}
    return 'Gast';
  }

  function sanitizeRoomCode(raw) {
    return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 20);
  }

  function generateRoomCode(subjectId) {
    const prefix = subjectId === 'mci' ? 'MCI' : 'MAT';
    let suffix = '';
    for (let i = 0; i < 4; i++) {
      suffix += ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)];
    }
    return `${prefix}-${suffix}`;
  }

  function serializeBoardForSync(board) {
    if (!board) return null;
    return {
      id: board.id || uid('board'),
      title: String(board.title || ''),
      topic: String(board.topic || ''),
      cards: (board.cards || []).map(c => ({
        id: c.id || uid('c'),
        x: Math.round(Number(c.x) || 0),
        y: Math.round(Number(c.y) || 0),
        cat: CATEGORIES[c.cat] ? c.cat : 'note',
        title: String(c.title ?? ''),
        text: String(c.text ?? ''),
        tags: Array.isArray(c.tags) ? c.tags.map(String) : [],
        url: String(c.url || ''),
        file: c.file || null,
        checklist: Array.isArray(c.checklist)
          ? c.checklist.map(i => ({ text: String(i.text || ''), done: Boolean(i.done) }))
          : [],
      })),
      links: (board.links || []).map(l => ({
        id: l.id || uid('l'),
        from: l.from,
        to: l.to,
        label: String(l.label || ''),
        color: l.color || '#2de2e6',
        dashed: Boolean(l.dashed),
      })),
    };
  }

  function toArray(val) {
    if (Array.isArray(val)) return val;
    if (val && typeof val === 'object') return Object.values(val);
    return [];
  }

  function normalizeRemoteBoard(raw, prevBoard) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const cards = toArray(src.cards).filter(Boolean).map(c => ({
      id: c.id || uid('c'),
      x: typeof c.x === 'number' ? c.x : (Number(c.x) || 0),
      y: typeof c.y === 'number' ? c.y : (Number(c.y) || 0),
      cat: CATEGORIES[c.cat] ? c.cat : 'note',
      title: String(c.title ?? ''),
      text: String(c.text ?? ''),
      tags: toArray(c.tags).map(String),
      url: String(c.url || ''),
      file: c.file || null,
      checklist: toArray(c.checklist).filter(Boolean).map(i => ({
        text: String(i.text || ''),
        done: Boolean(i.done),
      })),
    }));
    const links = toArray(src.links).filter(Boolean).map(l => ({
      id: l.id || uid('l'),
      from: l.from,
      to: l.to,
      label: String(l.label || ''),
      color: l.color || '#2de2e6',
      dashed: Boolean(l.dashed),
    })).filter(l => l.from && l.to);

    return {
      id: src.id || (prevBoard && prevBoard.id) || uid('board'),
      title: String(src.title || 'Geteiltes Live-Board'),
      topic: String(src.topic || ''),
      zoom: prevBoard && typeof prevBoard.zoom === 'number' ? prevBoard.zoom : 1,
      panX: prevBoard && typeof prevBoard.panX === 'number' ? prevBoard.panX : null,
      panY: prevBoard && typeof prevBoard.panY === 'number' ? prevBoard.panY : null,
      viewVersion: prevBoard ? prevBoard.viewVersion : undefined,
      needsCenter: !prevBoard,
      cards,
      links,
    };
  }

  function setCollabStatus(text) {
    collab.syncStatus = text || '';
    const el = document.getElementById('mp-collab-sync-status');
    if (el) el.textContent = collab.syncStatus;
  }

  function getActivePeers() {
    const now = Date.now();
    const list = (collab.peers || []).filter(p => p && (now - Number(p.ts || 0) < PRESENCE_TTL_MS));
    if (!list.some(p => p.clientId === CLIENT_ID)) {
      list.unshift({ clientId: CLIENT_ID, name: getCollabUserName(), color: CLIENT_COLOR, ts: now });
    }
    return list;
  }

  function renderPresenceHtml() {
    const peers = getActivePeers();
    const count = peers.length;
    const namesTitle = peers.map(p => p.name).join(', ');
    const chips = peers.slice(0, 5).map(p =>
      `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-ide-bg/90 border border-ide-border text-[11px] text-white" title="${esc(p.name)}"><span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${esc(p.color || '#2de2e6')}"></span>${esc(p.name)}</span>`
    ).join('');
    const extra = peers.length > 5 ? `<span class="text-[11px] text-ide-muted">+${peers.length - 5}</span>` : '';
    return `
      <span class="px-2.5 py-1 rounded-xl bg-ide-bg border border-emerald-400/35 text-[11px] font-semibold text-emerald-300" title="${esc(namesTitle)}">
        🟢 Live · ${count} online
      </span>
      ${chips}${extra}
    `;
  }

  function updatePresenceDom() {
    const container = document.getElementById('mp-collab-presence');
    if (container && collab.roomCode) {
      container.innerHTML = renderPresenceHtml();
    }
  }

  function scheduleRoomPush() {
    if (!collab.roomCode || !collab.board) return;
    clearTimeout(collab.pushTimer);
    setCollabStatus('Synchronisiere...');
    collab.pushTimer = setTimeout(() => {
      pushRoomState();
    }, PUSH_DEBOUNCE_MS);
  }

  async function pushRoomState() {
    if (!collab.roomCode || !collab.board) return;
    const code = collab.roomCode;
    const now = Date.now();
    collab.lastAppliedTs = Math.max(collab.lastAppliedTs, now);
    const payload = {
      board: serializeBoardForSync(collab.board),
      subject: state.subjectId || 'mathe',
      updatedBy: getCollabUserName(),
      clientId: CLIENT_ID,
      updatedAt: now,
    };
    try {
      const res = await fetch(`${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/state.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (collab.roomCode === code) setCollabStatus('Gespeichert ✓');
    } catch (err) {
      if (collab.roomCode === code) setCollabStatus('Sync-Fehler');
    }
  }

  function applyRemoteStatePayload(payload, draggedCardOverride) {
    if (!collab.roomCode || !payload || typeof payload !== 'object' || !payload.board) return;
    if (payload.clientId && payload.clientId === CLIENT_ID) return;
    const ts = Number(payload.updatedAt) || 0;
    if (ts && collab.lastAppliedTs && ts <= collab.lastAppliedTs) return;

    if (!draggedCardOverride && (state.dragging || state.linking)) {
      collab.pendingRemotePayload = payload;
      return;
    }

    if (ts) collab.lastAppliedTs = ts;
    const nextBoard = normalizeRemoteBoard(payload.board, collab.board);
    if (draggedCardOverride) {
      const moved = nextBoard.cards.find(c => c.id === draggedCardOverride.id);
      if (moved) {
        moved.x = draggedCardOverride.x;
        moved.y = draggedCardOverride.y;
      }
    }
    collab.board = nextBoard;

    // Update header fields in-place without clobbering active typing or open modals
    const titleInput = document.getElementById('mp-board-title');
    if (titleInput && document.activeElement !== titleInput) titleInput.value = nextBoard.title;
    const topicInput = document.getElementById('mp-board-topic');
    if (topicInput && document.activeElement !== topicInput) topicInput.value = nextBoard.topic;
    const countsEl = document.getElementById('mp-board-counts');
    if (countsEl) countsEl.textContent = `${nextBoard.cards.length} Karten · ${nextBoard.links.length} Verbindungen`;

    if (payload.updatedBy) {
      setCollabStatus(`Update: ${payload.updatedBy}`);
    }
    renderBoardContents();
  }

  function flushPendingRemoteUpdate(draggedCardOverride) {
    if (!collab.pendingRemotePayload) return false;
    const pending = collab.pendingRemotePayload;
    collab.pendingRemotePayload = null;
    applyRemoteStatePayload(pending, draggedCardOverride);
    return true;
  }

  async function pollRoomStateOnce(code) {
    if (!collab.roomCode || collab.roomCode !== code) return;
    try {
      const res = await fetch(`${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/state.json`);
      if (!res.ok) return;
      const data = await res.json();
      if (data && collab.roomCode === code) {
        applyRemoteStatePayload(data);
      }
    } catch (_) {}
  }

  function ensurePollFallback(code) {
    if (collab.pollTimer) return;
    collab.pollTimer = setInterval(() => {
      if (collab.roomCode !== code) return;
      if (!collab.sseHealthy) {
        pollRoomStateOnce(code);
      }
    }, POLL_FALLBACK_MS);
  }

  function startRoomSubscription(code) {
    stopRoomSubscription();
    const url = `${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/state.json`;
    collab.sseHealthy = false;

    if (typeof EventSource !== 'undefined') {
      try {
        const es = new EventSource(url);
        collab.eventSource = es;

        es.onopen = () => {
          if (collab.roomCode !== code) return;
          collab.sseHealthy = true;
        };

        const handleSseMessage = (ev) => {
          if (collab.roomCode !== code || !ev || !ev.data) return;
          collab.sseHealthy = true;
          try {
            const msg = JSON.parse(ev.data);
            if (!msg) return;
            if (msg.path === '/' && msg.data && typeof msg.data === 'object') {
              applyRemoteStatePayload(msg.data);
            } else if (msg.path && msg.path !== '/') {
              // Sub-path patch: fetch clean full state once
              pollRoomStateOnce(code);
            }
          } catch (_) {}
        };

        es.addEventListener('put', handleSseMessage);
        es.addEventListener('patch', handleSseMessage);

        es.onerror = () => {
          if (collab.roomCode !== code) return;
          collab.sseHealthy = false;
          ensurePollFallback(code);
        };
      } catch (_) {
        collab.sseHealthy = false;
      }
    }

    ensurePollFallback(code);
  }

  function stopRoomSubscription() {
    if (collab.eventSource) {
      try { collab.eventSource.close(); } catch (_) {}
      collab.eventSource = null;
    }
    collab.sseHealthy = false;
    if (collab.pollTimer) {
      clearInterval(collab.pollTimer);
      collab.pollTimer = null;
    }
  }

  async function sendPresenceHeartbeat(code) {
    if (!code || collab.roomCode !== code) return;
    const entry = {
      name: getCollabUserName(),
      color: CLIENT_COLOR,
      ts: Date.now(),
    };
    try {
      await fetch(`${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/presence/${encodeURIComponent(CLIENT_ID)}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch (_) {}
    await fetchRoomPresence(code);
  }

  async function fetchRoomPresence(code) {
    if (!code || collab.roomCode !== code) return;
    try {
      const res = await fetch(`${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/presence.json`);
      if (!res.ok) return;
      const raw = await res.json();
      const now = Date.now();
      const peers = [];
      if (raw && typeof raw === 'object') {
        Object.entries(raw).forEach(([cid, val]) => {
          if (val && typeof val === 'object' && (now - Number(val.ts || 0) < PRESENCE_TTL_MS)) {
            peers.push({
              clientId: cid,
              name: String(val.name || 'Gast'),
              color: val.color || '#2de2e6',
              ts: Number(val.ts) || now,
            });
          }
        });
      }
      if (collab.roomCode === code) {
        collab.peers = peers;
        updatePresenceDom();
      }
    } catch (_) {}
  }

  function deletePresence(code) {
    if (!code) return;
    try {
      fetch(`${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/presence/${encodeURIComponent(CLIENT_ID)}.json`, {
        method: 'DELETE',
        keepalive: true,
      }).catch(() => {});
    } catch (_) {}
  }

  function startPresence(code) {
    stopPresence(null);
    sendPresenceHeartbeat(code);
    collab.presenceTimer = setInterval(() => {
      sendPresenceHeartbeat(code);
    }, PRESENCE_INTERVAL_MS);
  }

  function stopPresence(codeToDelete) {
    if (collab.presenceTimer) {
      clearInterval(collab.presenceTimer);
      collab.presenceTimer = null;
    }
    if (codeToDelete) deletePresence(codeToDelete);
  }

  async function shareCurrentBoard() {
    if (collab.joining) return;
    collab.joining = true;
    try {
      if (!state.rootId && document.getElementById('mathe-pinnwand-root')) {
        state.rootId = 'mathe-pinnwand-root';
      }
      if (!state.boards.length || state.loadedKey !== storageKey()) loadData();
      const current = activeBoard();
      if (!current) return;

      const code = generateRoomCode(state.subjectId);
      const snapshot = serializeBoardForSync(current);
      const now = Date.now();
      const payload = {
        board: snapshot,
        subject: state.subjectId || 'mathe',
        updatedBy: getCollabUserName(),
        clientId: CLIENT_ID,
        updatedAt: now,
      };

      const res = await fetch(`${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/state.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      collab.roomCode = code;
      collab.subject = state.subjectId || 'mathe';
      collab.board = normalizeRemoteBoard(snapshot, current);
      collab.lastAppliedTs = now;
      collab.pendingRemotePayload = null;
      collab.peers = [{ clientId: CLIENT_ID, name: getCollabUserName(), color: CLIENT_COLOR, ts: now }];
      collab.syncStatus = 'Live ✓';

      startRoomSubscription(code);
      startPresence(code);
      render();
      toast(`Live-Board erstellt: ${code}`, 'success');
    } catch (err) {
      toast('Live-Board konnte nicht erstellt werden. Bitte Verbindung prüfen.', 'error');
    } finally {
      collab.joining = false;
    }
  }

  async function joinRoom(roomCode, subjectId) {
    const code = sanitizeRoomCode(roomCode);
    if (!code) {
      toast('Bitte einen gültigen Raum-Code eingeben.', 'error');
      return false;
    }
    if (collab.joining) return false;
    collab.joining = true;
    try {
      if (subjectId) state.subjectId = subjectId;
      if (!state.rootId && document.getElementById('mathe-pinnwand-root')) {
        state.rootId = 'mathe-pinnwand-root';
      }

      if (collab.roomCode && collab.roomCode !== code) {
        leaveRoom({ silent: true, skipRender: true });
      }

      const res = await fetch(`${FIREBASE_PINNWAND_BASE}/${encodeURIComponent(code)}/state.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || typeof data !== 'object' || !data.board) {
        toast(`Live-Board "${code}" wurde nicht gefunden.`, 'error');
        return false;
      }

      if (!subjectId && data.subject && SUBJECT_CONFIGS[data.subject]) {
        state.subjectId = data.subject;
      }

      collab.roomCode = code;
      collab.subject = state.subjectId || 'mathe';
      collab.board = normalizeRemoteBoard(data.board, null);
      collab.lastAppliedTs = Number(data.updatedAt) || 0;
      collab.pendingRemotePayload = null;
      collab.peers = [{ clientId: CLIENT_ID, name: getCollabUserName(), color: CLIENT_COLOR, ts: Date.now() }];
      collab.syncStatus = 'Verbunden ✓';

      startRoomSubscription(code);
      startPresence(code);
      render();
      toast(`Live-Board ${code} beigetreten!`, 'success');
      return true;
    } catch (err) {
      toast('Beitritt zum Live-Board fehlgeschlagen. Bitte Verbindung prüfen.', 'error');
      return false;
    } finally {
      collab.joining = false;
    }
  }

  function joinRoomFromInput() {
    const input = document.getElementById('mp-room-input');
    const code = input ? input.value : '';
    joinRoom(code, state.subjectId);
  }

  function leaveRoom(opts = {}) {
    const prevCode = collab.roomCode;
    clearTimeout(collab.pushTimer);
    collab.pushTimer = null;
    stopRoomSubscription();
    stopPresence(prevCode);

    collab.roomCode = null;
    collab.subject = null;
    collab.board = null;
    collab.peers = [];
    collab.lastAppliedTs = 0;
    collab.pendingRemotePayload = null;
    collab.syncStatus = '';

    if (!opts.skipRender) {
      if (!state.boards.length || state.loadedKey !== storageKey()) loadData();
      render();
    }
    if (prevCode && !opts.silent) {
      toast(`Live-Board ${prevCode} verlassen — zurück zum lokalen Board.`, 'info');
    }
  }

  function copyRoomLink() {
    if (!collab.roomCode) return;
    const url = `${location.origin}${location.pathname}?view=pinnwand&subject=${encodeURIComponent(state.subjectId || 'mathe')}&room=${encodeURIComponent(collab.roomCode)}`;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(url)
        .then(() => toast(`Einladungslink kopiert (${collab.roomCode})!`, 'success'))
        .catch(() => fallbackCopyText(url));
    } else {
      fallbackCopyText(url);
    }
  }

  function fallbackCopyText(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast(`Einladungslink kopiert (${collab.roomCode})!`, 'success');
    } catch (_) {
      prompt('Einladungslink kopieren:', text);
    }
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', () => {
      if (collab.roomCode) {
        deletePresence(collab.roomCode);
      }
    });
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
      panX: null,
      panY: null,
      needsCenter: true,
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
    if (collab.roomCode && collab.subject && state.subjectId !== collab.subject) {
      leaveRoom({ silent: true, skipRender: true });
    }
    const root = document.getElementById(state.rootId);
    if (!root) return;
    if (!collab.roomCode && (!state.boards.length || state.loadedKey !== storageKey())) loadData();

    const templates = getTemplates();
    const board = activeBoard();
    const inRoom = Boolean(collab.roomCode && collab.board);
    const catPills = Object.entries(CATEGORIES).map(([k, v]) => {
      const active = state.filterCat === k;
      return `<button onclick="MathePinnwand.setFilter('${k}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
        active ? 'text-[#0b0816] font-extrabold' : 'bg-ide-bg/80 text-ide-muted hover:text-white border-ide-border'
      }" style="${active ? `background:${v.color};border-color:${v.color}` : ''}">${v.icon} ${v.label}</button>`;
    }).join('');

    const collabBarHtml = inRoom ? `
      <div class="w-full pt-2 mt-1 border-t border-ide-border/60 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-mono font-bold text-emerald-300">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            ${esc(collab.roomCode)}
          </span>
          <button onclick="MathePinnwand.copyRoomLink()" class="px-2.5 py-1.5 rounded-xl bg-ide-blue/15 hover:bg-ide-blue/25 border border-ide-blue/40 text-xs font-semibold text-ide-blue transition">
            📋 Link kopieren
          </button>
          <div id="mp-collab-presence" class="flex items-center gap-1.5 flex-wrap">
            ${renderPresenceHtml()}
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span id="mp-collab-sync-status" class="text-[11px] text-ide-muted font-mono hidden sm:inline">${esc(collab.syncStatus)}</span>
          <button onclick="MathePinnwand.leaveRoom()" class="px-3 py-1.5 rounded-xl bg-ide-red/15 hover:bg-ide-red/25 border border-ide-red/40 text-xs font-semibold text-ide-red transition">
            Verlassen
          </button>
        </div>
      </div>
    ` : `
      <div class="w-full pt-2 mt-1 border-t border-ide-border/60 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <button onclick="MathePinnwand.shareCurrentBoard()" class="px-3 py-1.5 rounded-xl bg-ide-blue/15 hover:bg-ide-blue/25 border border-ide-blue/40 text-xs font-bold text-ide-blue transition">
            🔗 Teilen (Live-Board)
          </button>
          <span class="text-[11px] text-ide-muted hidden md:inline">Gemeinsam in Echtzeit an dieser Pinnwand arbeiten</span>
        </div>
        <div class="flex items-center gap-1.5">
          <input id="mp-room-input" type="text" maxlength="20" placeholder="Raum-Code (z.B. ${state.subjectId === 'mci' ? 'MCI' : 'MAT'}-7X2Q)"
            onkeydown="if(event.key==='Enter'){event.preventDefault();MathePinnwand.joinRoomFromInput();}"
            class="w-40 sm:w-44 bg-ide-bg border border-ide-border rounded-xl px-2.5 py-1 text-xs font-mono uppercase text-white placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-ide-blue" />
          <button onclick="MathePinnwand.joinRoomFromInput()" class="px-3 py-1.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white transition">
            Beitreten
          </button>
        </div>
      </div>
    `;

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
              <span id="mp-board-counts" class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-ide-blue/15 text-ide-blue border border-ide-blue/30">
                ${board.cards.length} Karten · ${board.links.length} Verbindungen
              </span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${inRoom ? `
                <span class="px-2.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs font-semibold text-emerald-300">
                  🌐 Geteiltes Live-Board
                </span>
              ` : `
                <select onchange="MathePinnwand.switchBoard(this.value)" class="bg-ide-bg border border-ide-border rounded-xl px-2.5 py-1.5 text-xs text-white">
                  ${state.boards.map(b => `<option value="${b.id}" ${b.id === board.id ? 'selected' : ''}>${esc(b.title)}</option>`).join('')}
                </select>
                <button onclick="MathePinnwand.newBoard()" class="px-2.5 py-1.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white">+ Neues Board</button>
                ${state.boards.length > 1 ? `<button onclick="MathePinnwand.deleteBoard()" class="px-2.5 py-1.5 rounded-xl bg-ide-red/15 hover:bg-ide-red/25 border border-ide-red/35 text-xs font-semibold text-ide-red" title="Board löschen">🗑</button>` : ''}
              `}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input id="mp-board-topic" type="text" value="${esc(board.topic)}" placeholder="Thema / Leitfrage deiner Projektarbeit..."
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
            <button onclick="MathePinnwand.undo()" ${state.undoStack.length ? '' : 'disabled'} class="px-2.5 py-1.5 rounded-xl bg-ide-elevated hover:bg-ide-hover border border-ide-border text-xs font-semibold text-white disabled:opacity-40" title="Letzte Änderung rückgängig">↩ Undo</button>
            <button onclick="MathePinnwand.clearBoard()" class="px-2.5 py-1.5 rounded-xl bg-ide-red/15 hover:bg-ide-red/25 border border-ide-red/40 text-xs font-semibold text-ide-red" title="Board leeren">🗑 Leeren</button>
            <button onclick="window.GeminiBridge?.open('pinnwand')" class="px-2.5 py-1.5 rounded-xl bg-ide-purple/20 hover:bg-ide-purple/30 border border-ide-purple/45 text-xs font-bold text-ide-purple transition">✨ Gemini</button>
          </div>

          <div class="flex items-center gap-1.5 flex-wrap min-w-0 w-full sm:w-auto">
            <input type="text" value="${esc(state.search)}" oninput="MathePinnwand.setSearch(this.value)" placeholder="🔍 Suchen..."
              class="min-w-0 w-full sm:w-44 bg-ide-bg border border-ide-border rounded-xl px-2.5 py-1 text-xs text-white focus:outline-none focus:border-ide-blue" />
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

          ${collabBarHtml}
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
          class="relative w-full ${state.fullscreen ? 'flex-1' : 'h-[460px] sm:h-[620px]'} rounded-2xl border border-ide-border overflow-hidden select-none cursor-grab active:cursor-grabbing"
          style="touch-action: none; background-color:#0b0816; background-image: radial-gradient(rgba(159, 148, 189, 0.22) 1px, transparent 1px); background-size: ${22 * (board.zoom || 1)}px ${22 * (board.zoom || 1)}px; background-position: ${board.panX || 0}px ${board.panY || 0}px;">
          <div id="mp-stage" class="absolute left-0 top-0 origin-top-left overflow-visible" style="width: 0; height: 0; transform: translate(${board.panX || 0}px, ${board.panY || 0}px) scale(${board.zoom || 1});">
            <svg id="mp-svg" style="position:absolute; left:0; top:0; width:1px; height:1px; overflow:visible; pointer-events:none;">
              <defs id="mp-svg-defs">
                <marker id="mp-arrow-default" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#2de2e6" />
                </marker>
              </defs>
              <g id="mp-links-layer" class="pointer-events-auto"></g>
              <path id="mp-link-preview" d="" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-dasharray="6 4" class="hidden pointer-events-none" />
            </svg>
            <div id="mp-cards-layer" class="absolute inset-0 pointer-events-none"></div>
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
            <div class="flex items-center justify-between mb-1">
              <label class="text-ide-muted">Inhalt / Notiz / Formel</label>
              <button type="button" id="mp-f-katex-btn" onclick="MathePinnwand.toggleKatexPreview()"
                class="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-ide-elevated text-ide-muted hover:text-white border border-ide-border">
                ∑ KaTeX-Vorschau
              </button>
            </div>
            <div class="flex flex-wrap gap-1 mb-1.5">
              ${DISCRETE_SYMBOLS.map(s => `<button type="button" onclick="MathePinnwand.insertSymbol('${s}')" class="px-1.5 py-0.5 rounded bg-ide-bg hover:bg-ide-hover border border-ide-border text-xs font-mono text-white transition" title="Einfügen: ${s}">${s}</button>`).join('')}
            </div>
            <textarea id="mp-f-text" rows="4" oninput="MathePinnwand.updateKatexPreview()" placeholder="Text, Rechenweg, Formel oder Zusammenfassung..." class="w-full bg-ide-bg border border-ide-border rounded-xl p-3 text-white font-mono text-xs"></textarea>
            <div id="mp-f-katex-preview" class="hidden mt-1.5 p-2.5 rounded-xl bg-ide-bg/80 border border-ide-purple/40 text-white text-xs"></div>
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
      <!-- Link Editor Modal -->
      <div id="mp-link-modal" onclick="if(event.target===this) MathePinnwand.closeLinkModal();" class="hidden fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-ide-surface border border-ide-blue/50 rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-bold text-white">Verbindung bearbeiten</h3>
            <button onclick="MathePinnwand.closeLinkModal()" class="w-8 h-8 rounded-lg bg-ide-hover text-ide-muted hover:text-white">✕</button>
          </div>
          <div class="text-xs">
            <label class="block text-ide-muted mb-1">Beschriftung</label>
            <input id="mp-l-label" type="text" placeholder="z.B. beweist, basiert auf..." class="w-full bg-ide-bg border border-ide-border rounded-xl px-3 py-2 text-white font-semibold" />
          </div>
          <div class="text-xs">
            <label class="block text-ide-muted mb-1.5">Farbe</label>
            <div class="flex items-center gap-2 flex-wrap">
              ${LINK_COLORS.map(c => `<button type="button" data-link-swatch="${c}" onclick="MathePinnwand.selectLinkColor('${c}')" class="mp-link-swatch w-6 h-6 rounded-full border-2 border-transparent transition" style="background:${c}"></button>`).join('')}
              <input id="mp-l-color" type="color" value="#2de2e6" oninput="MathePinnwand.selectLinkColor(this.value)" class="w-7 h-7 rounded cursor-pointer bg-transparent border-0 p-0" title="Eigene Farbe" />
            </div>
          </div>
          <div class="text-xs">
            <label class="block text-ide-muted mb-1.5">Linienstil</label>
            <div class="flex items-center gap-2">
              <button type="button" id="mp-l-solid" onclick="MathePinnwand.selectLinkStyle(false)" class="flex-1 py-1.5 rounded-xl border text-xs font-semibold transition">Durchgezogen</button>
              <button type="button" id="mp-l-dashed" onclick="MathePinnwand.selectLinkStyle(true)" class="flex-1 py-1.5 rounded-xl border text-xs font-semibold transition">Gestrichelt</button>
            </div>
          </div>
          <div class="flex items-center justify-between pt-2">
            <button onclick="MathePinnwand.deleteLinkModal()" class="px-3.5 py-2 rounded-xl bg-ide-red/15 hover:bg-ide-red/25 border border-ide-red/35 text-xs font-bold text-ide-red">🗑 Löschen</button>
            <div class="flex items-center gap-2">
              <button onclick="MathePinnwand.closeLinkModal()" class="px-4 py-2 rounded-xl bg-ide-hover text-xs font-semibold text-white border border-ide-border">Abbrechen</button>
              <button onclick="MathePinnwand.saveLinkModal()" class="px-4 py-2 rounded-xl bg-ide-blue text-[#0b0816] text-xs font-extrabold">Speichern</button>
            </div>
          </div>
        </div>
      </div>
    `;

    if (board.panX == null || board.panY == null || board.needsCenter || board.viewVersion !== 2) {
      centerOnCards(board);
      board.viewVersion = 2;
      delete board.needsCenter;
      saveData(false);
    } else {
      applyStageTransform(board);
    }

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

      const portVis = state.connectMode ? 'opacity-100' : 'opacity-0 group-hover:opacity-100';
      return `
        <div data-card-id="${c.id}"
          class="mp-card pointer-events-auto group absolute w-[250px] rounded-2xl p-3.5 shadow-xl backdrop-blur-sm transition-opacity ${dimmed ? 'opacity-25' : 'opacity-100'} ${isConnectSrc ? 'ring-2 ring-ide-purple' : ''}"
          style="left:${c.x}px; top:${c.y}px; background:${cat.bg}; border:1.5px solid ${isConnectSrc ? '#ff5e9c' : cat.border}; cursor:${state.connectMode ? 'crosshair' : 'grab'};">
          <div data-port="top" data-card-id="${c.id}" title="Ziehen zum Verbinden" class="mp-port ${portVis} transition-opacity absolute left-1/2 -top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-ide-blue border-2 border-[#0b0816] cursor-crosshair z-10 hover:scale-125"></div>
          <div data-port="right" data-card-id="${c.id}" title="Ziehen zum Verbinden" class="mp-port ${portVis} transition-opacity absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-ide-blue border-2 border-[#0b0816] cursor-crosshair z-10 hover:scale-125"></div>
          <div data-port="bottom" data-card-id="${c.id}" title="Ziehen zum Verbinden" class="mp-port ${portVis} transition-opacity absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-ide-blue border-2 border-[#0b0816] cursor-crosshair z-10 hover:scale-125"></div>
          <div data-port="left" data-card-id="${c.id}" title="Ziehen zum Verbinden" class="mp-port ${portVis} transition-opacity absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-ide-blue border-2 border-[#0b0816] cursor-crosshair z-10 hover:scale-125"></div>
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

  function getCardMetrics(c) {
    const el = document.querySelector(`.mp-card[data-card-id="${c.id}"]`);
    const w = el ? (el.offsetWidth || 256) : 256;
    const h = el ? (el.offsetHeight || 130) : 130;
    return {
      cx: c.x + w / 2,
      cy: c.y + h / 2,
      w,
      h,
      ports: {
        top:    { x: c.x + w / 2, y: c.y,         nx: 0,  ny: -1 },
        right:  { x: c.x + w,     y: c.y + h / 2, nx: 1,  ny: 0 },
        bottom: { x: c.x + w / 2, y: c.y + h,     nx: 0,  ny: 1 },
        left:   { x: c.x,         y: c.y + h / 2, nx: -1, ny: 0 },
      },
    };
  }

  function colorMarkerId(color) {
    return 'mp-arrow-' + String(color || '#2de2e6').replace(/[^a-zA-Z0-9]/g, '');
  }

  function renderLinks() {
    const board = activeBoard();
    const layer = document.getElementById('mp-links-layer');
    const defs = document.getElementById('mp-svg-defs');
    if (!layer || !board) return;

    if (defs) {
      const colors = new Set(['#2de2e6']);
      board.links.forEach(l => colors.add(l.color || '#2de2e6'));
      defs.innerHTML = Array.from(colors).map(col => `
        <marker id="${colorMarkerId(col)}" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="${esc(col)}" />
        </marker>`).join('');
    }

    const cardMap = new Map(board.cards.map(c => [c.id, c]));
    const metricsMap = new Map();
    const metricsFor = (c) => {
      if (!metricsMap.has(c.id)) metricsMap.set(c.id, getCardMetrics(c));
      return metricsMap.get(c.id);
    };

    layer.innerHTML = board.links.map(l => {
      const a = cardMap.get(l.from);
      const b = cardMap.get(l.to);
      if (!a || !b) return '';
      const ma = metricsFor(a);
      const mb = metricsFor(b);
      const dx = mb.cx - ma.cx;
      const dy = mb.cy - ma.cy;
      let p1, p2;
      if (Math.abs(dx) >= Math.abs(dy)) {
        p1 = dx >= 0 ? ma.ports.right : ma.ports.left;
        p2 = dx >= 0 ? mb.ports.left : mb.ports.right;
      } else {
        p1 = dy >= 0 ? ma.ports.bottom : ma.ports.top;
        p2 = dy >= 0 ? mb.ports.top : mb.ports.bottom;
      }
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const offset = Math.max(40, Math.min(180, dist * 0.4));
      const cp1x = p1.x + p1.nx * offset;
      const cp1y = p1.y + p1.ny * offset;
      const cp2x = p2.x + p2.nx * offset;
      const cp2y = p2.y + p2.ny * offset;
      const d = `M ${p1.x} ${p1.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
      const mx = 0.125 * p1.x + 0.375 * cp1x + 0.375 * cp2x + 0.125 * p2.x;
      const my = 0.125 * p1.y + 0.375 * cp1y + 0.375 * cp2y + 0.125 * p2.y;
      const color = l.color || '#2de2e6';
      const dashAttr = l.dashed ? 'stroke-dasharray="7 5"' : '';

      return `
        <g class="mp-link-group cursor-pointer" data-link-id="${l.id}">
          <title>Doppelklick zum Bearbeiten (Text, Farbe, Stil)</title>
          <path d="${d}" fill="none" stroke="rgba(0,0,0,0)" stroke-width="24" style="pointer-events:stroke" />
          <path d="${d}" fill="none" stroke="${esc(color)}" stroke-width="2" stroke-opacity="0.85" ${dashAttr} marker-end="url(#${colorMarkerId(color)})" style="pointer-events:stroke" />
          ${l.label ? `
            <rect x="${mx - l.label.length * 3.6 - 8}" y="${my - 10}" width="${l.label.length * 7.2 + 16}" height="20" rx="6" fill="#140f26" stroke="${esc(color)}" stroke-opacity="0.6" style="pointer-events:all" />
            <text x="${mx}" y="${my + 4}" text-anchor="middle" fill="#f3effd" font-size="11" font-family="Inter, sans-serif" style="pointer-events:all">${esc(l.label)}</text>
          ` : `
            <circle cx="${mx}" cy="${my}" r="5" fill="#140f26" stroke="${esc(color)}" stroke-width="1.5" style="pointer-events:all" />
          `}
          <circle class="mp-reattach-handle cursor-grab" data-reattach-link="${l.id}" data-reattach-end="from" cx="${p1.x}" cy="${p1.y}" r="5.5" fill="#140f26" stroke="${esc(color)}" stroke-width="2" />
          <circle class="mp-reattach-handle cursor-grab" data-reattach-link="${l.id}" data-reattach-end="to" cx="${p2.x}" cy="${p2.y}" r="5.5" fill="#140f26" stroke="${esc(color)}" stroke-width="2" />
        </g>`;
    }).join('');
  }

  function clientToStage(canvas, board, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left - board.panX) / board.zoom,
      y: (clientY - rect.top - board.panY) / board.zoom,
    };
  }

  function updateLinkPreview(fromCard, fromPortName, toX, toY) {
    const preview = document.getElementById('mp-link-preview');
    if (!preview || !fromCard) return;
    const m = getCardMetrics(fromCard);
    const p1 = m.ports[fromPortName] || { x: m.cx, y: m.cy, nx: 0, ny: 0 };
    const dist = Math.hypot(toX - p1.x, toY - p1.y);
    const offset = Math.max(40, Math.min(180, dist * 0.4));
    const cp1x = p1.x + p1.nx * offset;
    const cp1y = p1.y + p1.ny * offset;
    preview.setAttribute('d', `M ${p1.x} ${p1.y} C ${cp1x} ${cp1y}, ${toX} ${toY}, ${toX} ${toY}`);
    preview.classList.remove('hidden');
  }

  function applyStageTransform(board) {
    if (!board) return;
    const stage = document.getElementById('mp-stage');
    if (stage) {
      stage.style.transform = `translate(${board.panX || 0}px, ${board.panY || 0}px) scale(${board.zoom || 1})`;
    }
    const canvas = document.getElementById('mp-canvas');
    if (canvas) {
      const z = board.zoom || 1;
      canvas.style.backgroundPosition = `${board.panX || 0}px ${board.panY || 0}px`;
      canvas.style.backgroundSize = `${22 * z}px ${22 * z}px`;
    }
  }

  function closestPortName(card, ptX, ptY) {
    if (!card) return 'right';
    const m = getCardMetrics(card);
    let best = 'right';
    let bestDist = Infinity;
    for (const name of ['top', 'right', 'bottom', 'left']) {
      const p = m.ports[name];
      const d = Math.hypot(ptX - p.x, ptY - p.y);
      if (d < bestDist) {
        bestDist = d;
        best = name;
      }
    }
    return best;
  }

  let lastLinkClickId = null;
  let lastLinkClickTime = 0;

  function bindCanvasEvents() {
    const canvas = document.getElementById('mp-canvas');
    if (!canvas) return;

    canvas.onpointerdown = (e) => {
      const board = activeBoard();
      if (!board) return;

      const portEl = e.target.closest('.mp-port');
      if (portEl) {
        e.stopPropagation();
        const cid = portEl.dataset.cardId;
        const port = portEl.dataset.port || 'right';
        const pt = clientToStage(canvas, board, e.clientX, e.clientY);
        state.linking = { mode: 'new', fromCardId: cid, fromPort: port, x: pt.x, y: pt.y };
        canvas.setPointerCapture(e.pointerId);
        updateLinkPreview(board.cards.find(c => c.id === cid), port, pt.x, pt.y);
        return;
      }

      const reattachEl = e.target.closest('.mp-reattach-handle');
      if (reattachEl) {
        e.stopPropagation();
        const linkId = reattachEl.dataset.reattachLink;
        const end = reattachEl.dataset.reattachEnd;
        const link = board.links.find(l => l.id === linkId);
        if (!link) return;
        const fixedCardId = end === 'from' ? link.to : link.from;
        const fixedCard = board.cards.find(c => c.id === fixedCardId);
        const pt = clientToStage(canvas, board, e.clientX, e.clientY);
        state.linking = { mode: 'reattach', linkId, end, fixedCardId, x: pt.x, y: pt.y };
        canvas.setPointerCapture(e.pointerId);
        updateLinkPreview(fixedCard, closestPortName(fixedCard, pt.x, pt.y), pt.x, pt.y);
        return;
      }

      const linkGroup = e.target.closest('[data-link-id]');
      if (linkGroup) {
        const linkId = linkGroup.getAttribute('data-link-id');
        const now = Date.now();
        if (lastLinkClickId === linkId && now - lastLinkClickTime < 400) {
          lastLinkClickId = null;
          lastLinkClickTime = 0;
          openLinkModal(linkId);
        } else {
          lastLinkClickId = linkId;
          lastLinkClickTime = now;
        }
        return;
      }

      const cardEl = e.target.closest('.mp-card');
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
      if (state.linking) {
        const pt = clientToStage(canvas, board, e.clientX, e.clientY);
        const anchorId = state.linking.mode === 'new' ? state.linking.fromCardId : state.linking.fixedCardId;
        const anchorCard = board.cards.find(c => c.id === anchorId);
        const portName = state.linking.mode === 'new' ? state.linking.fromPort : closestPortName(anchorCard, pt.x, pt.y);
        updateLinkPreview(anchorCard, portName, pt.x, pt.y);
      } else if (state.dragging) {
        const dx = (e.clientX - state.dragging.startX) / board.zoom;
        const dy = (e.clientY - state.dragging.startY) / board.zoom;
        const card = board.cards.find(c => c.id === state.dragging.id);
        if (card) {
          card.x = Math.round(state.dragging.origX + dx);
          card.y = Math.round(state.dragging.origY + dy);
          const el = document.querySelector(`.mp-card[data-card-id="${card.id}"]`);
          if (el) { el.style.left = card.x + 'px'; el.style.top = card.y + 'px'; }
          renderLinks();
        }
      } else if (state.panning) {
        board.panX = Math.round(state.panning.origPanX + (e.clientX - state.panning.startX));
        board.panY = Math.round(state.panning.origPanY + (e.clientY - state.panning.startY));
        applyStageTransform(board);
      }
    };

    canvas.onpointerup = (e) => {
      const board = activeBoard();
      if (state.linking && board) {
        const preview = document.getElementById('mp-link-preview');
        if (preview) preview.classList.add('hidden');
        const hitEl = document.elementFromPoint(e.clientX, e.clientY);
        const targetCardEl = hitEl ? hitEl.closest('.mp-card') : null;
        const targetId = targetCardEl ? targetCardEl.dataset.cardId : null;
        let linkMutated = false;
        if (state.linking.mode === 'new' && targetId && targetId !== state.linking.fromCardId) {
          board.links.push({ id: uid('l'), from: state.linking.fromCardId, to: targetId, label: '', color: '#2de2e6', dashed: false });
          linkMutated = true;
        } else if (state.linking.mode === 'reattach' && targetId && targetId !== state.linking.fixedCardId) {
          const link = board.links.find(l => l.id === state.linking.linkId);
          if (link) {
            link[state.linking.end] = targetId;
            linkMutated = true;
          }
        }
        state.linking = null;
        if (linkMutated) {
          collab.pendingRemotePayload = null;
          saveData(true);
          renderBoardContents();
        } else {
          flushPendingRemoteUpdate(null);
        }
      }
      if (state.dragging || state.panning) {
        const dragInfo = state.dragging;
        const wasPanning = Boolean(state.panning);
        state.dragging = null;
        state.panning = null;
        if (dragInfo && board) {
          const movedCard = board.cards.find(c => c.id === dragInfo.id);
          const didMove = Boolean(movedCard && (movedCard.x !== dragInfo.origX || movedCard.y !== dragInfo.origY));
          if (didMove) {
            flushPendingRemoteUpdate({ id: movedCard.id, x: movedCard.x, y: movedCard.y });
            saveData(true);
          } else {
            flushPendingRemoteUpdate(null);
          }
        } else if (wasPanning) {
          saveData(false);
        }
      }
    };

    canvas.onpointercancel = () => {
      if (state.linking) {
        const preview = document.getElementById('mp-link-preview');
        if (preview) preview.classList.add('hidden');
        state.linking = null;
      }
      state.dragging = null;
      state.panning = null;
      flushPendingRemoteUpdate(null);
    };

    canvas.ondblclick = (e) => {
      const linkGroup = e.target.closest('[data-link-id]');
      if (linkGroup) {
        e.stopPropagation();
        openLinkModal(linkGroup.getAttribute('data-link-id'));
        return;
      }
      if (e.target.closest('.mp-card') || e.target.closest('#mp-links-layer')) return;
      const board = activeBoard();
      const pt = clientToStage(canvas, board, e.clientX, e.clientY);
      const x = Math.round(pt.x - 125);
      const y = Math.round(pt.y - 40);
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
        let pos = state.pendingPos;
        if (!pos) {
          const canvas = document.getElementById('mp-canvas');
          const vw = canvas ? (canvas.clientWidth || 900) : 900;
          const vh = canvas ? (canvas.clientHeight || 620) : 620;
          const cx = (vw / 2 - (board.panX || 0)) / (board.zoom || 1) - 125;
          const cy = (vh / 2 - (board.panY || 0)) / (board.zoom || 1) - 65;
          const stagger = (board.cards.length % 5) * 24 - 48;
          pos = {
            x: Math.round(cx + stagger),
            y: Math.round(cy + stagger),
          };
        }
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

  function centerOnCards(board) {
    if (!board) return;
    const canvas = document.getElementById('mp-canvas');
    const vw = canvas ? (canvas.clientWidth || 900) : 900;
    const vh = canvas ? (canvas.clientHeight || 620) : 620;
    let cx = 0;
    let cy = 0;
    if (board.cards && board.cards.length) {
      let sx = 0, sy = 0;
      board.cards.forEach(c => {
        sx += c.x + 125;
        sy += c.y + 65;
      });
      cx = sx / board.cards.length;
      cy = sy / board.cards.length;
    }
    board.zoom = board.zoom || 1;
    board.panX = Math.round(vw / 2 - cx * board.zoom);
    board.panY = Math.round(vh / 2 - cy * board.zoom);
    applyStageTransform(board);
  }

  let linkModalColor = '#2de2e6';
  let linkModalDashed = false;

  function openLinkModal(linkId) {
    const b = activeBoard();
    const l = b && b.links.find(x => x.id === linkId);
    if (!l) return;
    state.editingLinkId = linkId;
    const modal = document.getElementById('mp-link-modal');
    if (!modal) return;
    document.getElementById('mp-l-label').value = l.label || '';
    selectLinkColor(l.color || '#2de2e6');
    selectLinkStyle(Boolean(l.dashed));
    modal.classList.remove('hidden');
  }

  function closeLinkModal() {
    document.getElementById('mp-link-modal')?.classList.add('hidden');
    state.editingLinkId = null;
  }

  function selectLinkColor(color) {
    linkModalColor = color || '#2de2e6';
    const picker = document.getElementById('mp-l-color');
    if (picker && /^#[0-9a-f]{6}$/i.test(linkModalColor)) picker.value = linkModalColor;
    document.querySelectorAll('.mp-link-swatch').forEach(btn => {
      const active = btn.dataset.linkSwatch.toLowerCase() === linkModalColor.toLowerCase();
      btn.classList.toggle('border-white', active);
      btn.classList.toggle('scale-110', active);
      btn.classList.toggle('border-transparent', !active);
    });
  }

  function selectLinkStyle(dashed) {
    linkModalDashed = Boolean(dashed);
    const solidBtn = document.getElementById('mp-l-solid');
    const dashedBtn = document.getElementById('mp-l-dashed');
    if (solidBtn && dashedBtn) {
      solidBtn.className = `flex-1 py-1.5 rounded-xl border text-xs font-semibold transition ${!linkModalDashed ? 'bg-ide-blue text-[#0b0816] border-ide-blue font-extrabold' : 'bg-ide-bg text-ide-muted border-ide-border'}`;
      dashedBtn.className = `flex-1 py-1.5 rounded-xl border text-xs font-semibold transition ${linkModalDashed ? 'bg-ide-blue text-[#0b0816] border-ide-blue font-extrabold' : 'bg-ide-bg text-ide-muted border-ide-border'}`;
    }
  }

  function saveLinkModal() {
    const b = activeBoard();
    const l = b && b.links.find(x => x.id === state.editingLinkId);
    if (!l) return;
    l.label = document.getElementById('mp-l-label').value.trim();
    l.color = linkModalColor;
    l.dashed = linkModalDashed;
    saveData();
    closeLinkModal();
    renderBoardContents();
  }

  function deleteLinkModal() {
    const b = activeBoard();
    if (!b || !state.editingLinkId) return;
    b.links = b.links.filter(x => x.id !== state.editingLinkId);
    saveData();
    closeLinkModal();
    render();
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
      pushUndo();
      const cur = activeBoard();
      const fresh = createBoardFromTemplate(tplKey, cur.title);
      fresh.id = cur.id;
      if (collab.roomCode && collab.board) {
        collab.board = fresh;
      } else {
        const idx = state.boards.findIndex(b => b.id === cur.id);
        state.boards[idx] = fresh;
      }
      saveData();
      render();
    },
    openCardModal,
    closeCardModal,
    saveCardModal,
    undo,
    clearBoard,
    toggleKatexPreview,
    insertSymbol,
    updateKatexPreview,
    deleteCard(id) {
      pushUndo();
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
        renderBoardContents();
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
    openLinkModal,
    closeLinkModal,
    selectLinkColor,
    selectLinkStyle,
    saveLinkModal,
    deleteLinkModal,
    editLink(linkId) {
      openLinkModal(linkId);
    },
    autoLayout() {
      const b = activeBoard();
      const cols = 3;
      const rows = Math.ceil(b.cards.length / cols) || 1;
      const startX = Math.round(-(Math.min(b.cards.length, cols) * 290) / 2);
      const startY = Math.round(-(rows * 230) / 2);
      b.cards.forEach((c, i) => {
        c.x = startX + (i % cols) * 290;
        c.y = startY + Math.floor(i / cols) * 230;
      });
      b.zoom = 1;
      centerOnCards(b);
      saveData();
      render();
    },
    centerView() {
      const b = activeBoard();
      b.zoom = 1;
      centerOnCards(b);
      saveData(false);
      render();
    },
    zoomBy(delta) {
      const b = activeBoard();
      const oldZoom = b.zoom || 1;
      const newZoom = Math.min(1.5, Math.max(0.5, Math.round((oldZoom + delta) * 10) / 10));
      if (newZoom !== oldZoom) {
        const canvas = document.getElementById('mp-canvas');
        const vw = canvas ? (canvas.clientWidth || 900) : 900;
        const vh = canvas ? (canvas.clientHeight || 620) : 620;
        const cx = (vw / 2 - (b.panX || 0)) / oldZoom;
        const cy = (vh / 2 - (b.panY || 0)) / oldZoom;
        b.zoom = newZoom;
        b.panX = Math.round(vw / 2 - cx * newZoom);
        b.panY = Math.round(vh / 2 - cy * newZoom);
      }
      saveData(false);
      applyStageTransform(b);
      const lbl = document.getElementById('mp-zoom-label');
      if (lbl) lbl.textContent = `${Math.round(b.zoom * 100)}%`;
    },
    setSearch(val) { state.search = val; renderBoardContents(); },
    setFilter(cat) { state.filterCat = cat; render(); },
    toggleFullscreen() { state.fullscreen = !state.fullscreen; render(); },
    shareCurrentBoard,
    joinRoom,
    joinRoomFromInput,
    leaveRoom,
    copyRoomLink,
    getRoomCode() { return collab.roomCode; },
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
          if (collab.roomCode && collab.board) {
            pushUndo();
            collab.board = normalizeRemoteBoard(parsed, collab.board);
            saveData(true);
            render();
            toast('JSON in Live-Board importiert!', 'success');
          } else {
            parsed.id = uid('board');
            state.boards.push(parsed);
            state.activeBoardId = parsed.id;
            saveData();
            render();
            toast('Pinnwand-Board importiert!', 'success');
          }
        } catch (e) {
          toast('Import fehlgeschlagen: ' + e.message, 'error');
        }
      };
      reader.readAsText(file);
    },
    getBoardContext() {
      const b = activeBoard();
      if (!b) return null;
      return {
        boardId: b.id,
        title: b.title,
        topic: b.topic,
        cards: b.cards.map(c => ({
          id: c.id,
          x: c.x,
          y: c.y,
          cat: c.cat,
          title: c.title,
          text: c.text,
          tags: c.tags || [],
          url: c.url || '',
          checklist: c.checklist || [],
          fileName: c.file ? c.file.name : null,
        })),
        links: b.links.map(l => ({
          id: l.id,
          from: l.from,
          to: l.to,
          label: l.label || '',
          color: l.color || '#2de2e6',
          dashed: Boolean(l.dashed),
        })),
      };
    },
    applyAiActions(actions) {
      const b = activeBoard();
      if (!b || !Array.isArray(actions)) return 0;
      let applied = 0;
      let shouldAutoLayout = false;
      actions.forEach(act => {
        if (!act || !act.type) return;
        if (act.type === 'addCard') {
          const stagger = (b.cards.length % 5) * 30 - 60;
          b.cards.push({
            id: act.id || uid('c'),
            x: typeof act.x === 'number' ? Math.round(act.x) : Math.round(-125 + stagger),
            y: typeof act.y === 'number' ? Math.round(act.y) : Math.round(-65 + stagger),
            cat: CATEGORIES[act.cat] ? act.cat : 'note',
            title: String(act.title || 'Neue Karte'),
            text: String(act.text || ''),
            tags: Array.isArray(act.tags) ? act.tags.map(String) : [],
            url: String(act.url || ''),
            file: null,
            checklist: Array.isArray(act.checklist)
              ? act.checklist.map(i => typeof i === 'string' ? { text: i, done: false } : { text: String(i.text || ''), done: Boolean(i.done) })
              : [],
          });
          applied++;
        } else if (act.type === 'updateCard' && act.id) {
          const c = b.cards.find(x => x.id === act.id);
          if (c) {
            if (act.title !== undefined) c.title = String(act.title);
            if (act.text !== undefined) c.text = String(act.text);
            if (act.cat !== undefined && CATEGORIES[act.cat]) c.cat = act.cat;
            if (Array.isArray(act.tags)) c.tags = act.tags.map(String);
            if (act.url !== undefined) c.url = String(act.url);
            if (typeof act.x === 'number') c.x = Math.round(act.x);
            if (typeof act.y === 'number') c.y = Math.round(act.y);
            if (Array.isArray(act.checklist)) {
              c.checklist = act.checklist.map(i => typeof i === 'string' ? { text: i, done: false } : { text: String(i.text || ''), done: Boolean(i.done) });
            }
            applied++;
          }
        } else if (act.type === 'deleteCard' && act.id) {
          b.cards = b.cards.filter(x => x.id !== act.id);
          b.links = b.links.filter(l => l.from !== act.id && l.to !== act.id);
          applied++;
        } else if (act.type === 'addLink' && act.from && act.to) {
          b.links.push({
            id: uid('l'),
            from: act.from,
            to: act.to,
            label: String(act.label || ''),
            color: act.color || '#2de2e6',
            dashed: Boolean(act.dashed),
          });
          applied++;
        } else if (act.type === 'updateLink' && act.id) {
          const l = b.links.find(x => x.id === act.id);
          if (l) {
            if (act.label !== undefined) l.label = String(act.label);
            if (act.color !== undefined) l.color = String(act.color);
            if (act.dashed !== undefined) l.dashed = Boolean(act.dashed);
            if (act.from !== undefined) l.from = act.from;
            if (act.to !== undefined) l.to = act.to;
            applied++;
          }
        } else if (act.type === 'autoLayout') {
          shouldAutoLayout = true;
          applied++;
        }
      });
      if (shouldAutoLayout) {
        this.autoLayout();
      } else if (applied > 0) {
        saveData();
        render();
      }
      return applied;
    },
  };
})(window);
