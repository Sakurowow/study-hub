/* =========================================================================
   CORE/AVATARS.JS — 16 LUSTIGE INLINE-SVG PROFILBILDER
   ========================================================================= */

(function (global) {
  'use strict';

  const AVATARS = [
    { id: 'svg:owl',       name: 'Koffein-Eule',       bg: '#1e1b4b', emoji: '🦉', face: '#a78bfa', detail: '<circle cx="14" cy="18" r="4" fill="#fff"/><circle cx="26" cy="18" r="4" fill="#fff"/><circle cx="14" cy="18" r="2" fill="#0f172a"/><circle cx="26" cy="18" r="2" fill="#0f172a"/><polygon points="20,21 17,25 23,25" fill="#fbbf24"/>' },
    { id: 'svg:cat',       name: 'NullPointer-Katze',  bg: '#31102f', emoji: '🐱', face: '#f472b6', detail: '<polygon points="9,14 13,6 18,13" fill="#f472b6"/><polygon points="31,14 27,6 22,13" fill="#f472b6"/><circle cx="15" cy="19" r="2" fill="#0f172a"/><circle cx="25" cy="19" r="2" fill="#0f172a"/><path d="M17 24 Q20 27 23 24" stroke="#0f172a" stroke-width="2" fill="none"/>' },
    { id: 'svg:coder',     name: '3-Uhr-Coder',        bg: '#0f172a', emoji: '💻', face: '#38bdf8', detail: '<rect x="10" y="15" width="9" height="6" rx="2" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><rect x="21" y="15" width="9" height="6" rx="2" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><line x1="19" y1="18" x2="21" y2="18" stroke="#fff" stroke-width="1.5"/><path d="M16 26 Q20 24 24 26" stroke="#0f172a" stroke-width="2" fill="none"/>' },
    { id: 'svg:frog',      name: 'Java-Frosch',        bg: '#064e3b', emoji: '🐸', face: '#34d399', detail: '<circle cx="13" cy="13" r="4" fill="#34d399"/><circle cx="27" cy="13" r="4" fill="#34d399"/><circle cx="13" cy="13" r="2" fill="#0f172a"/><circle cx="27" cy="13" r="2" fill="#0f172a"/><path d="M13 24 Q20 29 27 24" stroke="#064e3b" stroke-width="2.2" fill="none"/>' },
    { id: 'svg:wizard',    name: 'Mathe-Zauberer',     bg: '#1e1b4b', emoji: '🧙', face: '#818cf8', detail: '<polygon points="20,4 11,15 29,15" fill="#fbbf24"/><circle cx="16" cy="20" r="1.8" fill="#0f172a"/><circle cx="24" cy="20" r="1.8" fill="#0f172a"/><text x="16" y="29" font-size="8" fill="#fff" font-weight="bold">π</text>' },
    { id: 'svg:duck',      name: 'Debugger-Ente',      bg: '#422006', emoji: '🦆', face: '#fbbf24', detail: '<circle cx="15" cy="17" r="2" fill="#0f172a"/><circle cx="25" cy="17" r="2" fill="#0f172a"/><ellipse cx="20" cy="23" rx="6" ry="3" fill="#fb923c"/>' },
    { id: 'svg:ninja',     name: 'Klausur-Ninja',      bg: '#111827', emoji: '🥷', face: '#334155', detail: '<rect x="9" y="15" width="22" height="7" rx="3" fill="#f8fafc"/><circle cx="15" cy="18.5" r="2" fill="#0f172a"/><circle cx="25" cy="18.5" r="2" fill="#0f172a"/><rect x="8" y="11" width="24" height="3" fill="#f87171"/>' },
    { id: 'svg:shark',     name: 'BWL-Hai',            bg: '#0c4a6e', emoji: '🦈', face: '#38bdf8', detail: '<polygon points="20,4 16,12 24,12" fill="#0284c7"/><circle cx="15" cy="18" r="2" fill="#0f172a"/><circle cx="25" cy="18" r="2" fill="#0f172a"/><path d="M14 25 L17 23 L20 25 L23 23 L26 25" stroke="#fff" stroke-width="1.8" fill="none"/>' },
    { id: 'svg:coffeebot', name: 'Kaffee-Bot',         bg: '#27272a', emoji: '🤖', face: '#94a3b8', detail: '<rect x="11" y="14" width="18" height="12" rx="3" fill="#1e293b"/><circle cx="16" cy="19" r="2" fill="#2dd4bf"/><circle cx="24" cy="19" r="2" fill="#2dd4bf"/><rect x="15" y="23" width="10" height="2" fill="#fbbf24"/>' },
    { id: 'svg:sloth',     name: 'Chill-Faultier',     bg: '#292524', emoji: '🦥', face: '#d6d3d1', detail: '<ellipse cx="14" cy="19" rx="4" ry="3" fill="#78716c"/><ellipse cx="26" cy="19" rx="4" ry="3" fill="#78716c"/><circle cx="14" cy="19" r="1.5" fill="#0f172a"/><circle cx="26" cy="19" r="1.5" fill="#0f172a"/><path d="M17 25 Q20 27 23 25" stroke="#57534e" stroke-width="2" fill="none"/>' },
    { id: 'svg:bug',       name: 'Bug-Fänger',         bg: '#3b0764', emoji: '🐞', face: '#f87171', detail: '<circle cx="15" cy="17" r="2" fill="#0f172a"/><circle cx="25" cy="17" r="2" fill="#0f172a"/><circle cx="14" cy="24" r="2" fill="#0f172a"/><circle cx="26" cy="24" r="2" fill="#0f172a"/><line x1="20" y1="12" x2="20" y2="29" stroke="#0f172a" stroke-width="2"/>' },
    { id: 'svg:ghost',     name: 'Pixel-Geist',        bg: '#1e293b', emoji: '👻', face: '#e2e8f0', detail: '<circle cx="15" cy="18" r="2.5" fill="#0f172a"/><circle cx="25" cy="18" r="2.5" fill="#0f172a"/><ellipse cx="20" cy="24" rx="2.5" ry="3" fill="#0f172a"/>' },
    { id: 'svg:fox',       name: 'Nerd-Fuchs',         bg: '#431407', emoji: '🦊', face: '#fb923c', detail: '<polygon points="9,14 13,6 18,13" fill="#ea580c"/><polygon points="31,14 27,6 22,13" fill="#ea580c"/><circle cx="15" cy="19" r="2" fill="#0f172a"/><circle cx="25" cy="19" r="2" fill="#0f172a"/><circle cx="20" cy="24" r="2" fill="#0f172a"/>' },
    { id: 'svg:astro',     name: 'Semester-Astronaut', bg: '#0f172a', emoji: '🧑‍🚀', face: '#f8fafc', detail: '<rect x="11" y="13" width="18" height="12" rx="5" fill="#38bdf8" opacity="0.85"/><circle cx="16" cy="19" r="1.8" fill="#0f172a"/><circle cx="24" cy="19" r="1.8" fill="#0f172a"/>' },
    { id: 'svg:buro',      name: 'Bürokrat-Bot',       bg: '#172554', emoji: '🏛️', face: '#60a5fa', detail: '<rect x="12" y="15" width="16" height="10" rx="2" fill="#1e3a8a"/><circle cx="16" cy="20" r="2" fill="#fff"/><circle cx="24" cy="20" r="2" fill="#fff"/><rect x="16" y="7" width="8" height="4" fill="#fbbf24"/>' },
    { id: 'svg:pingu',     name: 'Root-Pinguin',       bg: '#09090b', emoji: '🐧', face: '#18181b', detail: '<ellipse cx="20" cy="23" rx="7" ry="7" fill="#fff"/><circle cx="16" cy="16" r="2" fill="#fff"/><circle cx="24" cy="16" r="2" fill="#fff"/><circle cx="16" cy="16" r="1" fill="#000"/><circle cx="24" cy="16" r="1" fill="#000"/><polygon points="20,18 17,21 23,21" fill="#fb923c"/>' },
  ];

  function getById(id) {
    return AVATARS.find(a => a.id === id) || null;
  }

  function render(avatarIdOrEmoji, sizeCls = 'w-9 h-9') {
    const item = getById(avatarIdOrEmoji);
    if (!item) {
      return `<span class="inline-flex items-center justify-center ${sizeCls} rounded-xl bg-ide-elevated border border-ide-border text-lg leading-none select-none">${String(avatarIdOrEmoji || '🎓')}</span>`;
    }
    return `<svg viewBox="0 0 40 40" class="${sizeCls} rounded-xl shrink-0 select-none" aria-label="${item.name}">
      <rect width="40" height="40" rx="10" fill="${item.bg}"/>
      <circle cx="20" cy="20" r="11" fill="${item.face}"/>
      ${item.detail}
    </svg>`;
  }

  global.StudyAvatars = {
    list: () => AVATARS.slice(),
    getById,
    render,
  };
})(window);
