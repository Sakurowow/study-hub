/* =========================================================================
   CORE/GEMINI-BRIDGE.JS — GEMINI AI BRIDGE FÜR PINNWAND & MCI FIGMA STUDIO
   - Mode 1: Instant Smart Commands (0 API Key, deterministisches deutsches NLP)
   - Mode 2: Live Gemini API (BYOK, localStorage: study_hub_gemini_key)
   - Mode 3: Copy Prompt / Paste JSON (Gemini Web Bridge)
   ========================================================================= */
(function () {
  const KEY_STORAGE = 'study_hub_gemini_key';
  const MODAL_ID = 'studyhub-gemini-bridge-modal';

  let currentTarget = 'studio'; // 'studio' | 'pinnwand'
  let activeMode = 'smart'; // 'smart' | 'api' | 'web'

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getContext(target) {
    if (target === 'pinnwand') {
      return window.MathePinnwand?.getBoardContext?.() || { note: 'Pinnwand-Kontext nicht verfügbar' };
    }
    return window.MciFigmaStudio?.getStudioContext?.() || { note: 'Studio-Kontext nicht verfügbar' };
  }

  function applyActions(target, actions) {
    if (!Array.isArray(actions) || !actions.length) return { applied: 0 };
    if (target === 'pinnwand') {
      return window.MathePinnwand?.applyAiActions?.(actions) || { applied: 0 };
    }
    return window.MciFigmaStudio?.applyAiActions?.(actions) || { applied: 0 };
  }

  function parseSmartStudioCommand(prompt) {
    const p = prompt.toLowerCase();
    const actions = [];

    if (p.includes('login')) {
      actions.push({ type: 'applyTemplate', template: 'Login-Screen' });
    } else if (p.includes('dashboard')) {
      actions.push({ type: 'applyTemplate', template: 'Dashboard' });
    } else if (p.includes('kali')) {
      actions.push({ type: 'applyTemplate', template: 'KaLi-App Liste' });
    } else if (p.includes('wgflow') || p.includes('putzplan')) {
      actions.push({ type: 'applyTemplate', template: 'WGFlow Putzplan' });
    }

    if (p.includes('neuer screen') || p.includes('neuen screen') || p.includes('screen hinzufügen')) {
      const m = prompt.match(/screen\s+["']?([^"']+)["']?/i);
      actions.push({ type: 'addScreen', name: m ? m[1] : 'Neuer Screen' });
    }

    if (p.includes('navbar')) {
      actions.push({ type: 'addElement', elementType: 'navbar', props: { x: 0, y: 0 } });
    }
    if (p.includes('tabbar') || p.includes('tab bar')) {
      actions.push({ type: 'addElement', elementType: 'tabbar', props: { x: 0, y: 780 } });
    }
    if (p.includes('suchleiste') || p.includes('searchbar') || p.includes('suche')) {
      actions.push({ type: 'addElement', elementType: 'searchbar', props: { x: 24, y: 72 } });
    }

    const btnMatch = p.match(/(\d+)\s*buttons?/);
    if (btnMatch) {
      const count = Math.min(6, Math.max(1, Number(btnMatch[1])));
      for (let i = 0; i < count; i++) {
        actions.push({
          type: 'addElement',
          elementType: 'button',
          props: { x: 40, y: 140 + i * 64, w: 310, h: 46, text: `Button ${i + 1}` }
        });
      }
    } else if (p.includes('button') && !p.includes('akzentfarbe')) {
      actions.push({ type: 'addElement', elementType: 'button', props: { x: 40, y: 200, text: 'Aktion' } });
    }

    if (p.includes('akzentfarbe') || p.includes('farbe') || p.includes('pink') || p.includes('türkis')) {
      const accent = p.includes('pink') ? '#ec4899' : p.includes('grün') ? '#10b981' : '#22d3ee';
      const secondary = p.includes('türkis') ? '#22d3ee' : '#38bdf8';
      actions.push({ type: 'applyTheme', accent, secondary });
    }

    return actions;
  }

  function parseSmartPinnwandCommand(prompt) {
    const p = prompt.toLowerCase();
    const actions = [];

    if (p.includes('auto-layout') || p.includes('autolayout') || p.includes('ordnen')) {
      actions.push({ type: 'autoLayout' });
    }

    const milestoneMatch = p.match(/(\d+)\s*meilensteine?/);
    if (milestoneMatch) {
      const count = Math.min(8, Math.max(1, Number(milestoneMatch[1])));
      for (let i = 1; i <= count; i++) {
        actions.push({
          type: 'addCard',
          title: `Meilenstein ${i}`,
          x: 80 + (i - 1) * 260,
          y: 140,
          checklist: [`Aufgabe ${i}.1`, `Aufgabe ${i}.2`]
        });
      }
      return actions;
    }

    if (p.includes('verbinde')) {
      const m = prompt.match(/verbinde\s+(.+?)\s+mit\s+(.+)/i);
      if (m) {
        actions.push({ type: 'connectCards', fromTitle: m[1].trim(), toTitle: m[2].trim() });
      }
    }

    if (p.includes('erstelle karte') || p.includes('neue karte')) {
      const titleMatch = prompt.match(/karte\s+["']?([^"']+?)["']?(?:\s+mit\s+checkliste|\s*$)/i);
      const clMatch = prompt.match(/checkliste\s+(.+)/i);
      const checklist = clMatch
        ? clMatch[1].split(/[,;]/).map(s => s.trim()).filter(Boolean)
        : [];
      actions.push({
        type: 'addCard',
        title: titleMatch ? titleMatch[1].trim() : 'Neue Karte',
        checklist
      });
    }

    return actions;
  }

  async function runCommand(prompt, target = currentTarget) {
    const clean = String(prompt || '').trim();
    if (!clean) return { ok: false, message: 'Bitte gib einen Befehl ein.' };

    const actions = target === 'pinnwand'
      ? parseSmartPinnwandCommand(clean)
      : parseSmartStudioCommand(clean);

    if (!actions.length) {
      return {
        ok: false,
        message: 'Kein passender Smart-Befehl erkannt. Nutze z.B. „Baue Login-Screen“ oder wechsle zu Live API / Web Bridge.'
      };
    }

    const res = applyActions(target, actions);
    return { ok: true, message: `✅ ${res.applied || actions.length} Aktion(en) direkt ausgeführt.` };
  }

  async function runGeminiApi(prompt, target) {
    const apiKey = localStorage.getItem(KEY_STORAGE) || '';
    if (!apiKey) {
      return { ok: false, message: 'Bitte zuerst einen Gemini API-Key speichern (aistudio.google.com).' };
    }
    const ctx = getContext(target);
    const schemaHint = target === 'pinnwand'
      ? '{"actions":[{"type":"addCard","title":"...","checklist":["..."]},{"type":"connectCards","fromTitle":"...","toTitle":"..."},{"type":"autoLayout"}]}'
      : '{"actions":[{"type":"applyTemplate","template":"Login-Screen|Dashboard|KaLi-App Liste|WGFlow Putzplan"},{"type":"addScreen","name":"..."},{"type":"addElement","elementType":"card|button|text|input|navbar|tabbar|searchbar|badge|checkbox|toggle|divider|hotspot","props":{"x":40,"y":120,"w":240,"h":48,"text":"..."}},{"type":"applyTheme","accent":"#ec4899","secondary":"#22d3ee"}]}';

    const fullPrompt = `Du bist ein UI/UX & Lernboard-Assistent. Antworte NUR mit validem JSON im Format ${schemaHint}.\nAktueller Kontext: ${JSON.stringify(ctx)}\nAnweisung: ${prompt}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: fullPrompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });
    if (!resp.ok) {
      return { ok: false, message: `API-Fehler (${resp.status}). Prüfe deinen Key.` };
    }
    const data = await resp.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);
    const res = applyActions(target, parsed.actions || []);
    return { ok: true, message: `✨ Gemini API: ${res.applied || 0} Aktion(en) angewendet.` };
  }

  function buildWebPrompt(target, userGoal) {
    const ctx = getContext(target);
    const schema = target === 'pinnwand'
      ? '{"actions":[{"type":"addCard","title":"...","checklist":["..."]},{"type":"autoLayout"}]}'
      : '{"actions":[{"type":"applyTemplate","template":"Dashboard"},{"type":"addElement","elementType":"button","props":{"x":40,"y":200,"w":200,"h":44,"text":"OK"}}]}';
    return `Erzeuge für mein ${target === 'pinnwand' ? 'Pinnwand-Board' : 'MCI Wireframe-Studio'} ein JSON-Objekt mit "actions" nach diesem Schema:\n${schema}\n\nKontext:\n${JSON.stringify(ctx)}\n\nAufgabe:\n${userGoal || 'Optimiere das aktuelle Design.'}\n\nAntworte NUR mit dem JSON-Codeblock.`;
  }

  function close() {
    document.getElementById(MODAL_ID)?.remove();
  }

  function renderModal() {
    close();
    const savedKey = localStorage.getItem(KEY_STORAGE) || '';
    const examples = currentTarget === 'pinnwand'
      ? ['Erstelle Karte Klausur-Prep mit Checkliste Skript, Altklausuren', 'Erstelle 3 Meilensteine', 'Auto-Layout']
      : ['Baue Login-Screen', 'Füge Navbar und 2 Buttons hinzu', 'Ändere Akzentfarbe auf Pink/Türkis', 'Erstelle Dashboard'];

    const modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.className = 'fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4';
    modal.innerHTML = `
      <div class="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div class="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-lg">✨</span>
            <h3 class="font-bold text-sm">Gemini Bridge · ${currentTarget === 'pinnwand' ? 'Pinnwand' : 'MCI Figma Studio'}</h3>
          </div>
          <button type="button" id="gb-close" class="px-2.5 py-1 rounded-lg text-xs border border-slate-700 hover:bg-slate-800">✕</button>
        </div>

        <div class="px-5 pt-3 flex gap-2 border-b border-slate-800 pb-3">
          <button type="button" data-gb-mode="smart" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${activeMode === 'smart' ? 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/50' : 'border-slate-700 text-slate-400'}">⚡ Instant Smart (0 Key)</button>
          <button type="button" data-gb-mode="api" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${activeMode === 'api' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' : 'border-slate-700 text-slate-400'}">🔑 Live Gemini API</button>
          <button type="button" data-gb-mode="web" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${activeMode === 'web' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50' : 'border-slate-700 text-slate-400'}">📋 Web Bridge (JSON)</button>
        </div>

        <div class="p-5 space-y-3 overflow-y-auto text-xs">
          ${activeMode === 'smart' ? `
            <p class="text-slate-400">Sofortige lokale Ausführung ohne API-Key. Beispiele:</p>
            <div class="flex flex-wrap gap-1.5">
              ${examples.map(ex => `<button type="button" data-gb-ex="${esc(ex)}" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200">${esc(ex)}</button>`).join('')}
            </div>
            <textarea id="gb-prompt" rows="3" placeholder="Befehl eingeben..." class="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-fuchsia-500"></textarea>
            <button type="button" id="gb-run-smart" class="w-full py-2.5 rounded-xl font-bold bg-fuchsia-500 text-slate-950 hover:opacity-90">⚡ Befehl ausführen</button>
          ` : activeMode === 'api' ? `
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-semibold text-cyan-300">Gemini API-Key (BYOK · nur lokal gespeichert)</span>
                <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">Key holen ↗</a>
              </div>
              <div class="flex gap-2">
                <input id="gb-api-key" type="password" value="${esc(savedKey)}" placeholder="AIza..." class="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono" />
                <button type="button" id="gb-save-key" class="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700">Speichern</button>
              </div>
            </div>
            <textarea id="gb-prompt" rows="3" placeholder="Beschreibe, was Gemini 2.5 Flash bauen oder ändern soll..." class="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-slate-100"></textarea>
            <button type="button" id="gb-run-api" class="w-full py-2.5 rounded-xl font-bold bg-cyan-400 text-slate-950 hover:opacity-90">✨ Mit Gemini 2.5 Flash generieren</button>
          ` : `
            <p class="text-slate-400">1. Prompt mit aktuellem Kontext kopieren → 2. Auf <strong>gemini.google.com</strong> einfügen → 3. JSON-Antwort hier anwenden:</p>
            <input id="gb-web-goal" type="text" placeholder="Optionales Ziel (z.B. Baue ein modernes Dashboard)..." class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700" />
            <button type="button" id="gb-copy-prompt" class="w-full py-2 rounded-xl font-semibold border border-emerald-500/50 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25">📋 Prompt + Kontext kopieren</button>
            <textarea id="gb-json-paste" rows="5" placeholder='{"actions": [...]} hier einfügen...' class="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 font-mono text-slate-100"></textarea>
            <button type="button" id="gb-apply-json" class="w-full py-2.5 rounded-xl font-bold bg-emerald-400 text-slate-950 hover:opacity-90">✓ JSON-Aktionen anwenden</button>
          `}
          <div id="gb-status" class="text-xs text-slate-300 min-h-[18px]"></div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const setStatus = (msg) => {
      const el = modal.querySelector('#gb-status');
      if (el) el.textContent = msg;
    };

    modal.querySelector('#gb-close')?.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    modal.querySelectorAll('[data-gb-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeMode = btn.dataset.gbMode;
        renderModal();
      });
    });

    modal.querySelectorAll('[data-gb-ex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ta = modal.querySelector('#gb-prompt');
        if (ta) ta.value = btn.dataset.gbEx;
      });
    });

    modal.querySelector('#gb-run-smart')?.addEventListener('click', async () => {
      const prompt = modal.querySelector('#gb-prompt')?.value || '';
      const res = await runCommand(prompt, currentTarget);
      setStatus(res.message);
    });

    modal.querySelector('#gb-save-key')?.addEventListener('click', () => {
      const val = modal.querySelector('#gb-api-key')?.value?.trim() || '';
      localStorage.setItem(KEY_STORAGE, val);
      setStatus(val ? '✅ API-Key lokal gespeichert.' : 'API-Key entfernt.');
    });

    modal.querySelector('#gb-run-api')?.addEventListener('click', async () => {
      const prompt = modal.querySelector('#gb-prompt')?.value || '';
      setStatus('⏳ Sende Anfrage an Gemini 2.5 Flash...');
      try {
        const res = await runGeminiApi(prompt, currentTarget);
        setStatus(res.message);
      } catch (err) {
        setStatus(`Fehler: ${err?.message || err}`);
      }
    });

    modal.querySelector('#gb-copy-prompt')?.addEventListener('click', async () => {
      const goal = modal.querySelector('#gb-web-goal')?.value || '';
      const txt = buildWebPrompt(currentTarget, goal);
      try {
        await navigator.clipboard.writeText(txt);
        setStatus('📋 Prompt + Kontext in die Zwischenablage kopiert!');
      } catch (_) {
        setStatus('Kopieren fehlgeschlagen — bitte manuell kopieren.');
      }
    });

    modal.querySelector('#gb-apply-json')?.addEventListener('click', () => {
      try {
        const raw = modal.querySelector('#gb-json-paste')?.value || '';
        const cleaned = raw.replace(/```json|```/gi, '').trim();
        const parsed = JSON.parse(cleaned);
        const res = applyActions(currentTarget, parsed.actions || []);
        setStatus(`✅ ${res.applied || 0} Aktion(en) angewendet.`);
      } catch (err) {
        setStatus(`Ungültiges JSON: ${err?.message || err}`);
      }
    });
  }

  function open(target = 'studio') {
    currentTarget = target === 'pinnwand' ? 'pinnwand' : 'studio';
    renderModal();
  }

  window.GeminiBridge = { open, close, runCommand };
})();
