const _soopExCount = (typeof EXERCISES !== 'undefined' && Array.isArray(EXERCISES)) ? EXERCISES.length : 208;
const _soopT1Count = (typeof EXERCISES !== 'undefined') ? EXERCISES.filter(e => e.section === 'testat1').length : 46;
const _soopT2Count = (typeof EXERCISES !== 'undefined') ? EXERCISES.filter(e => e.section === 'testat2').length : 42;
const _soopT3Count = (typeof EXERCISES !== 'undefined') ? EXERCISES.filter(e => e.section === 'testat3').length : 40;
const _soopT4Count = (typeof EXERCISES !== 'undefined') ? EXERCISES.filter(e => e.section === 'testat4').length : 40;
const _soopKlCount = (typeof EXERCISES !== 'undefined') ? EXERCISES.filter(e => e.section === 'klausur').length : 40;
const _soopExamCount = (typeof PROBE_TESTATE !== 'undefined') ? Object.values(PROBE_TESTATE).reduce((s, a) => s + a.length, 0) : 40;
const _soopKlausurCount = (typeof PROBEKLAUSUREN !== 'undefined') ? PROBEKLAUSUREN.length : 40;

SubjectRegistry.register({
  id: 'soop-java',
  name: 'SOOP (Java)',
  shortName: 'SOOP',
  icon: '☕',
  mode: 'code-java',
  hasPyramids: true,
  navLabels: { exams: 'Probe-Testate', sheets: 'SOOP Übung', projects: 'Miniprojekte' },
  hero: {
    cheatsheetTitle: 'SOOP — Lernzettel & Pyramiden',
    cheatsheetSub: 'Methoden, Scanner, 1D/2D-Arrays, Rekursion, OOP & JACK-Hinweise.',
    exercisesTitle: `SOOP — ${_soopExCount} Übungen`,
    exercisesSub: `Testat 1 (${_soopT1Count}), Testat 2 (${_soopT2Count}), Testat 3 (${_soopT3Count}), Testat 4 (${_soopT4Count}) & Klausur (${_soopKlCount}) inkl. Multi-Input-Scanner.`,
    examsTitle: 'SOOP — Probe-Testate (Testat 1–4)',
    examsSub: `Je 10 Durchläufe (2× Leicht, 4× Mittel, 4× Schwer · ${_soopExamCount} gesamt) · 25 Min · 0–100 Pkt.`,
    klausurenTitle: `SOOP — ${_soopKlausurCount} Probeklausuren (Stufe 1–10)`,
    klausurenSub: 'Je 4 Klausuren pro Stufe (A–D) (inkl. Probeklausur Richter, 2024 & 2025).',
    sheetsTitle: 'SOOP — Übungsblätter 01–11',
    sheetsSub: 'Vollständige Aufgaben & formatierte Musterlösungen.',
    projectsTitle: 'SOOP — Miniprojekte 1–4',
    projectsSub: 'JACK-Verhalten, Einzel-Scanner-Check & ArrayList-Verbot.',
  },
  getCheatsheetCards: () => CHEATSHEET_CARDS,
  getExercises: () => EXERCISES,
  getExerciseSections: () => EXERCISE_SECTIONS,
  getExamGroups: () => TESTAT_GROUPS,
  getExamsByGroup: (gid) => PROBE_TESTATE[gid] || [],
  getKlausuren: () => PROBEKLAUSUREN,
  getSheets: () => SOOP_UEBUNGEN.map(u => ({ id: u.id, tabLabel: `Üb ${String(u.number).padStart(2, '0')}`, title: u.title, summary: u.summary, tasks: u.tasks })),
  getProjects: () => MINIPROJEKTE.map(mp => ({ id: mp.id, title: `Miniprojekt ${mp.number}`, subtitle: mp.subtitle, bannerHtml: mp.jackWarning, tasks: mp.tasks })),
  getFlashcards: () => SOOP_FLASHCARDS,
});
