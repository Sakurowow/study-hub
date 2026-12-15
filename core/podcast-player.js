/* =========================================================================
   CORE/PODCAST-PLAYER.JS — ECHTER PODCAST AUDIO-PLAYER (MP3/M4A/WAV)
   - Spielt echte Podcast-Episoden aus audio/<vorlesungs-id>.mp3 ab
   - Erlaubt direktes Laden einer lokalen Podcast-Audiodatei (z.B. aus NotebookLM)
   - Scrubber, ±15s Skip, 1.0x–1.75x Speed & Podcast-Skript-Export
   ========================================================================= */
const PodcastPlayer = (function () {
  const KNOWN_LOCAL_MP3S = new Set(['gdi-vl-01', 'gdi-vl-02', 'gdi-vl-03', 'gdi-vl-04', 'gdi-vl-05']);
  let audioEl = null;
  let currentLecture = null;
  let customBlobUrls = {}; // { lectureId: objectUrl }
  let playbackRate = 1.0;

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function ensureAudio() {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = 'metadata';
      audioEl.addEventListener('timeupdate', syncProgressUI);
      audioEl.addEventListener('loadedmetadata', () => {
        syncProgressUI();
        setStatus('Bereit zum Abspielen');
      });
      audioEl.addEventListener('play', syncPlayButton);
      audioEl.addEventListener('pause', syncPlayButton);
      audioEl.addEventListener('ended', () => {
        syncPlayButton();
        setStatus('Episode beendet');
      });
      audioEl.addEventListener('error', () => {
        setStatus('Noch keine MP3 unter audio/' + (currentLecture ? currentLecture.id : '') + '.mp3 — lade eine lokale Podcast-Datei oder exportiere das Skript.');
        syncPlayButton();
      });
    }
    return audioEl;
  }

  function setStatus(msg) {
    const el = document.getElementById('pod-status');
    if (el) el.textContent = msg;
  }

  function syncPlayButton() {
    const btn = document.getElementById('pod-play-btn');
    if (!btn || !audioEl) return;
    btn.innerHTML = audioEl.paused ? '<span>▶</span><span>Abspielen</span>' : '<span>⏸</span><span>Pause</span>';
  }

  function syncProgressUI() {
    const bar = document.getElementById('pod-seek');
    const cur = document.getElementById('pod-cur-time');
    const dur = document.getElementById('pod-dur-time');
    if (!audioEl) return;
    if (cur) cur.textContent = fmtTime(audioEl.currentTime);
    if (dur) dur.textContent = fmtTime(audioEl.duration);
    if (bar && isFinite(audioEl.duration) && audioEl.duration > 0) {
      bar.value = String((audioEl.currentTime / audioEl.duration) * 100);
    }
  }

  function bindLecture(lecture) {
    stop();
    currentLecture = lecture;
    const a = ensureAudio();
    const src = customBlobUrls[lecture.id] || lecture.audioUrl || (KNOWN_LOCAL_MP3S.has(lecture.id) ? `audio/${lecture.id}.mp3` : '');
    if (src) {
      a.src = src;
      a.playbackRate = playbackRate;
      syncPlayButton();
    } else {
      a.removeAttribute('src');
      syncPlayButton();
      setStatus('Kein lokales MP3-Audio hinterlegt — nutze Browser-TTS oder lade eine lokale Datei.');
    }
  }

  function togglePlay() {
    if (!currentLecture) return;
    const a = ensureAudio();
    if (!a.getAttribute('src')) {
      showToast('Kein lokales MP3-Audio hinterlegt — nutze Browser-TTS oder lade eine lokale Datei.', 'warn');
      return;
    }
    if (a.paused) {
      a.play().catch(() => {
        showToast('Lege eine MP3 unter audio/' + currentLecture.id + '.mp3 ab oder lade sie per Button.', 'warn');
      });
    } else {
      a.pause();
    }
  }

  function skip(deltaSec) {
    if (!audioEl || !isFinite(audioEl.duration)) return;
    audioEl.currentTime = Math.max(0, Math.min(audioEl.duration, audioEl.currentTime + deltaSec));
    syncProgressUI();
  }

  function seekPercent(pct) {
    if (!audioEl || !isFinite(audioEl.duration)) return;
    audioEl.currentTime = (parseFloat(pct) / 100) * audioEl.duration;
    syncProgressUI();
  }

  function cycleRate() {
    const rates = [1.0, 1.25, 1.5, 1.75];
    const nextIdx = (rates.indexOf(playbackRate) + 1) % rates.length;
    playbackRate = rates[nextIdx];
    if (audioEl) audioEl.playbackRate = playbackRate;
    const btn = document.getElementById('pod-rate-btn');
    if (btn) btn.textContent = `${playbackRate}×`;
  }

  function loadLocalAudioFile(file) {
    if (!file || !currentLecture) return;
    const url = URL.createObjectURL(file);
    customBlobUrls[currentLecture.id] = url;
    const a = ensureAudio();
    a.src = url;
    a.playbackRate = playbackRate;
    a.play().catch(() => {});
    setStatus(`Geladen: ${file.name}`);
    showToast(`🎧 Podcast geladen: ${file.name}`, 'success');
  }

  function stop() {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    syncPlayButton();
  }

  function copyPodcastPrompt(lecture) {
    if (!lecture) return;
    const prompt = `Erstelle mir zu folgender Vorlesungs-Zusammenfassung ein natürliches, lockeres 2-Personen-Podcast-Skript auf Deutsch (ca. 4–5 Minuten), das alle Prüfungsfallen abdeckt:\n\n${lecture.title}\n${lecture.podcastScript}`;
    copyTextToClipboard(prompt, '🎙️ Podcast-Prompt kopiert!');
  }

  function downloadScript(lecture) {
    if (!lecture) return;
    const content = `${lecture.title}\n${lecture.subtitle}\n${'='.repeat(60)}\n\n${lecture.podcastScript}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lecture.id}-podcast-skript.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('🎙️ Skript heruntergeladen!', 'success');
  }

  return {
    bindLecture, togglePlay, skip, seekPercent, cycleRate,
    loadLocalAudioFile, stop, copyPodcastPrompt, downloadScript
  };
})();
