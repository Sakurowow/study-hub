/* =========================================================================
   CORE/SUBJECT-REGISTRY.JS — DYNAMISCHE FÄCHER-VERWALTUNG (ALLE FÄCHER)
   ========================================================================= */
const SubjectRegistry = (function () {
  const subjects = new Map();
  let activeId = null;

  function register(cfg) {
    if (!cfg || !cfg.id) return;
    subjects.set(cfg.id, cfg);
    if (!activeId) activeId = cfg.id;
  }

  function getAll() {
    return Array.from(subjects.values());
  }

  function getById(id) {
    return subjects.get(id) || null;
  }

  function getActive() {
    return subjects.get(activeId) || getAll()[0] || null;
  }

  function setActive(id) {
    if (subjects.has(id)) {
      activeId = id;
      return true;
    }
    return false;
  }

  function getName(id) {
    const s = subjects.get(id);
    return s ? s.name : (id || '');
  }

  function getShortName(id) {
    const s = subjects.get(id);
    return s ? (s.shortName || s.name) : (id || '');
  }

  function getIcon(id) {
    const s = subjects.get(id);
    return s && s.icon ? s.icon : '📘';
  }

  return {
    register,
    getAll,
    getById,
    getActive,
    setActive,
    getName,
    getShortName,
    getIcon,
  };
})();
if (typeof window !== 'undefined') window.SubjectRegistry = SubjectRegistry;
