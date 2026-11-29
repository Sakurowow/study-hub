const SubjectRegistry = (function () {
  const subjects = new Map();
  let activeId = null;
  function register(cfg) { subjects.set(cfg.id, cfg); if (!activeId) activeId = cfg.id; }
  function getAll() { return Array.from(subjects.values()); }
  function getActive() { return subjects.get(activeId) || null; }
  function setActive(id) { if (subjects.has(id)) { activeId = id; return true; } return false; }
  return { register, getAll, getActive, setActive };
})();
