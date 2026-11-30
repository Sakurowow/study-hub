/* =========================================================================
   CORE/CONTENT-SYNC.JS — LIVE-UPDATES, TEILEN & NEUE VORLESUNGEN EINPFLEGEN
   - Generiert einen fertigen 1-Klick-Prompt für neue Gemini-Chats ("Aktualisiere die Seite")
   - Importiert content-update.json (neue Vorlesungen, Karten, Glossar) direkt in den Hub
   - Exportiert aktualisierte JSON/JS-Dateien für GitHub/GitLab Pages (1 Link für alle)
   ========================================================================= */
const ContentSync = (function () {
  const EXTRA_STORAGE_KEY = 'study_hub_extra_content_v9';
  let extraContent = { lectures: [], flashcards: [], glossary: [] };

  function loadAndMerge() {
    try {
      const saved = JSON.parse(localStorage.getItem(EXTRA_STORAGE_KEY) || '{}');
      extraContent = {
        lectures: Array.isArray(saved.lectures) ? saved.lectures : [],
        flashcards: Array.isArray(saved.flashcards) ? saved.flashcards : [],
        glossary: Array.isArray(saved.glossary) ? saved.glossary : [],
      };
    } catch (e) {
      extraContent = { lectures: [], flashcards: [], glossary: [] };
    }
    applyExtraToRuntime();
  }

  function save() {
    try { localStorage.setItem(EXTRA_STORAGE_KEY, JSON.stringify(extraContent)); } catch (e) {}
  }

  function applyExtraToRuntime() {
    window.LECTURES_BY_SUBJECT = window.LECTURES_BY_SUBJECT || {};
    extraContent.lectures.forEach(vl => {
      const sid = vl.subjectId || (typeof activeSubject === 'function' && activeSubject()?.id) || 'gdi';
      if (!window.LECTURES_BY_SUBJECT[sid]) window.LECTURES_BY_SUBJECT[sid] = [];
      if (!window.LECTURES_BY_SUBJECT[sid].some(x => x.id === vl.id)) {
        window.LECTURES_BY_SUBJECT[sid].push(vl);
      }
    });
    if (typeof GLOSSARY_TERMS !== 'undefined') {
      extraContent.glossary.forEach(g => {
        if (!GLOSSARY_TERMS.some(x => x.id === g.id)) {
          GLOSSARY_TERMS.push(g);
        }
      });
    }
  }

  function getExtraFlashcards() {
    return extraContent.flashcards || [];
  }

  function populateSubjectSelect() {
    const sel = document.getElementById('sync-subject');
    if (!sel || typeof SubjectRegistry === 'undefined') return;
    const all = SubjectRegistry.getAll();
    if (!all.length) return;
    const prev = sel.value;
    const activeId = SubjectRegistry.getActive()?.id;
    sel.innerHTML = all.map(s => {
      const label = `${s.icon ? s.icon + ' ' : ''}${s.name}`;
      return `<option value="${escapeHtml(s.id)}">${escapeHtml(label)}</option>`;
    }).join('');
    if (prev && all.some(s => s.id === prev)) sel.value = prev;
    else if (activeId && all.some(s => s.id === activeId)) sel.value = activeId;
  }

  function buildChatUpdatePrompt() {
    const sel = document.getElementById('sync-subject');
    if (sel && sel.options.length === 0) populateSubjectSelect();
    const subj = sel?.value || SubjectRegistry.getActive()?.id || 'gdi';
    const subjLabel = typeof SubjectRegistry !== 'undefined' ? SubjectRegistry.getName(subj) : subj;
    const title = document.getElementById('sync-title')?.value.trim() || 'Neue Vorlesung / Übung';
    const includePodcast = document.getElementById('sync-podcast')?.checked;

    const prompt = [
      `Aktualisiere meinen Study Hub für das Fach "${subjLabel}" mit der angehängten PDF ("${title}").`,
      `Bitte liefere mir ein fertiges JSON-Update im Study-Hub-Format (für den 1-Klick-Import unter "Update & Teilen"), das enthält:`,
      `1) Eine ausführliche, prüfungsreife Vorlesungs-Zusammenfassung (Lernziele, Kernabschnitte mit Formeln, typische Prüfungsfallen) als Objekt unter "lectures" (subjectId: "${subj}", slidesPdf: "slides/${subj}/...").`,
      `2) 10–15 neue prüfungsrelevante Karteikarten unter "flashcards" (subjectId: "${subj}", subjectName: "${subjLabel}").`,
      `3) Neue wichtige Fachbegriffe für den Erklärmodus unter "glossary" (subjectId: "${subj}").`,
      includePodcast ? `4) Ein fertiges, lockeres Podcast-Skript im Feld "podcastScript" (und optional Audio-Export als audio/${subj}-vl-neu.mp3).` : '',
      `JSON-Struktur: { "lectures": [...], "flashcards": [...], "glossary": [...] }`
    ].filter(Boolean).join('\n');

    const out = document.getElementById('sync-prompt-output');
    if (out) out.value = prompt;
    return prompt;
  }

  function copyChatPrompt() {
    const p = buildChatUpdatePrompt();
    copyTextToClipboard(p, '📋 Update-Prompt für neuen Chat kopiert!');
  }

  function importJsonString(rawText) {
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (e) {
      showToast('❌ Ungültiges JSON-Format: ' + e.message, 'error');
      return;
    }

    let addedL = 0, addedF = 0, addedG = 0;
    const curSubj = typeof activeSubject === 'function' ? activeSubject() : null;
    if (Array.isArray(parsed.lectures)) {
      parsed.lectures.forEach(vl => {
        if (!vl.id) vl.id = 'vl-custom-' + Date.now() + '-' + addedL;
        if (!vl.subjectId) vl.subjectId = curSubj ? curSubj.id : 'gdi';
        if (!extraContent.lectures.some(x => x.id === vl.id)) {
          extraContent.lectures.push(vl);
          addedL++;
        }
      });
    }
    if (Array.isArray(parsed.flashcards)) {
      parsed.flashcards.forEach(fc => {
        if (!fc.id) fc.id = 'fc-imp-' + Date.now() + '-' + addedF;
        if (!fc.subjectId) fc.subjectId = curSubj ? curSubj.id : 'gdi';
        if (!fc.subjectName && typeof SubjectRegistry !== 'undefined') {
          fc.subjectName = SubjectRegistry.getName(fc.subjectId);
        }
        if (!extraContent.flashcards.some(x => x.id === fc.id)) {
          extraContent.flashcards.push(fc);
          addedF++;
        }
      });
    }
    if (Array.isArray(parsed.glossary)) {
      parsed.glossary.forEach(gl => {
        if (!gl.id) gl.id = 'gl-imp-' + Date.now() + '-' + addedG;
        if (!gl.subjectId) gl.subjectId = curSubj ? curSubj.id : 'gdi';
        if (!extraContent.glossary.some(x => x.id === gl.id)) {
          extraContent.glossary.push(gl);
          addedG++;
        }
      });
    }

    save();
    applyExtraToRuntime();
    if (typeof GlossaryEngine !== 'undefined') GlossaryEngine.rebuildIndex();
    if (typeof applySubjectLabels === 'function') applySubjectLabels();
    renderSyncView();
    showToast(`✅ Importiert: ${addedL} Vorlesung(en), ${addedF} Karten, ${addedG} Glossar-Begriffe!`, 'success');
  }

  function importFromTextarea() {
    const val = document.getElementById('sync-json-input')?.value.trim();
    if (!val) { showToast('Bitte zuerst JSON einfügen.', 'warn'); return; }
    importJsonString(val);
    const ta = document.getElementById('sync-json-input');
    if (ta) ta.value = '';
  }

  function importFromFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => importJsonString(String(reader.result || ''));
    reader.readAsText(file, 'utf-8');
  }

  function exportAllUpdatesJson() {
    const blob = new Blob([JSON.stringify(extraContent, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'study-hub-updates.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('💾 study-hub-updates.json exportiert!', 'success');
  }

  function clearImportedUpdates() {
    extraContent = { lectures: [], flashcards: [], glossary: [] };
    save();
    showToast('Lokale Importe geleert — Seite neu laden für Standardstand.', 'info');
    renderSyncView();
  }

  function renderSyncView() {
    populateSubjectSelect();
    buildChatUpdatePrompt();
    const st = document.getElementById('sync-stats');
    if (st) {
      st.textContent = `${extraContent.lectures.length} Vorlesungen · ${extraContent.flashcards.length} Karten · ${extraContent.glossary.length} Glossar-Begriffe lokal importiert`;
    }
  }

  return {
    loadAndMerge,
    getExtraFlashcards,
    populateSubjectSelect,
    buildChatUpdatePrompt,
    copyChatPrompt,
    importFromTextarea,
    importFromFile,
    exportAllUpdatesJson,
    clearImportedUpdates,
    renderSyncView,
  };
})();
