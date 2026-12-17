/**
 * Study Hub — Calendar & Stats Engine (core/calendar-stats.js)
 * Renders Personal Exam/Testat Calendar and Detailed Personal Statistics & Fun Stats.
 * Zero-dependency, GitHub-Pages-safe IIFE module.
 */
(function (global) {
  'use strict';

  var rankSecretClicks = 0;
  var funStatsUnlocked = false;

  var EVENT_TYPES = {
    Testat: { color: 'bg-ide-yellow', text: 'text-ide-yellow', border: 'border-ide-yellow/40', badge: 'bg-ide-yellow/15 text-ide-yellow' },
    Klausur: { color: 'bg-ide-red', text: 'text-ide-red', border: 'border-ide-red/40', badge: 'bg-ide-red/15 text-ide-red' },
    Abgabe: { color: 'bg-ide-purple', text: 'text-ide-purple', border: 'border-ide-purple/40', badge: 'bg-ide-purple/15 text-ide-purple' },
    Lernblock: { color: 'bg-ide-blue', text: 'text-ide-blue', border: 'border-ide-blue/40', badge: 'bg-ide-blue/15 text-ide-blue' },
    Lernmeilenstein: { color: 'bg-ide-cyan', text: 'text-ide-cyan', border: 'border-ide-cyan/40', badge: 'bg-ide-cyan/15 text-ide-cyan' },
    EvaExam: { color: 'bg-cyan-400', text: 'text-cyan-400', border: 'border-cyan-400/40', badge: 'bg-cyan-400/15 text-cyan-400' }
  };

  var CODE_TO_SUBJECT = {
    '9011': 'gdi',
    '9012': 'soop-java',
    '9013': 'mci',
    '9014': 'egov',
    '9015': 'bwl',
    '9016': 'mathe',
    'gdi': 'gdi',
    'soop-java': 'soop-java',
    'mci': 'mci',
    'egov': 'egov',
    'bwl': 'bwl',
    'mathe': 'mathe',
    'pruefungsausschuss': 'pruefungsausschuss'
  };

  var SUBJECT_COLORS = {
    '9011': { label: '9011 GdI', dot: 'bg-ide-blue', text: 'text-ide-blue', border: 'border-ide-blue/40', badge: 'bg-ide-blue/15 text-ide-blue' },
    'gdi': { label: '9011 GdI', dot: 'bg-ide-blue', text: 'text-ide-blue', border: 'border-ide-blue/40', badge: 'bg-ide-blue/15 text-ide-blue' },
    '9012': { label: '9012 SOOP', dot: 'bg-ide-purple', text: 'text-ide-purple', border: 'border-ide-purple/40', badge: 'bg-ide-purple/15 text-ide-purple' },
    'soop-java': { label: '9012 SOOP', dot: 'bg-ide-purple', text: 'text-ide-purple', border: 'border-ide-purple/40', badge: 'bg-ide-purple/15 text-ide-purple' },
    '9013': { label: '9013 MCI', dot: 'bg-ide-cyan', text: 'text-ide-cyan', border: 'border-ide-cyan/40', badge: 'bg-ide-cyan/15 text-ide-cyan' },
    'mci': { label: '9013 MCI', dot: 'bg-ide-cyan', text: 'text-ide-cyan', border: 'border-ide-cyan/40', badge: 'bg-ide-cyan/15 text-ide-cyan' },
    '9014': { label: '9014 E-Gov', dot: 'bg-ide-green', text: 'text-ide-green', border: 'border-ide-green/40', badge: 'bg-ide-green/15 text-ide-green' },
    'egov': { label: '9014 E-Gov', dot: 'bg-ide-green', text: 'text-ide-green', border: 'border-ide-green/40', badge: 'bg-ide-green/15 text-ide-green' },
    '9015': { label: '9015 BWL', dot: 'bg-ide-yellow', text: 'text-ide-yellow', border: 'border-ide-yellow/40', badge: 'bg-ide-yellow/15 text-ide-yellow' },
    'bwl': { label: '9015 BWL', dot: 'bg-ide-yellow', text: 'text-ide-yellow', border: 'border-ide-yellow/40', badge: 'bg-ide-yellow/15 text-ide-yellow' },
    '9016': { label: '9016 Mathe', dot: 'bg-ide-red', text: 'text-ide-red', border: 'border-ide-red/40', badge: 'bg-ide-red/15 text-ide-red' },
    'mathe': { label: '9016 Mathe', dot: 'bg-ide-red', text: 'text-ide-red', border: 'border-ide-red/40', badge: 'bg-ide-red/15 text-ide-red' },
    'pruefungsausschuss': { label: 'Prüfungsausschuss', dot: 'bg-ide-orange', text: 'text-ide-orange', border: 'border-ide-orange/40', badge: 'bg-ide-orange/15 text-ide-orange' }
  };

  var WS2627_DATASET = {"deadlines":[{"id":"his-registration","subjectId":"all","title":"HIS-Prüfungsanmeldefrist","startDate":"2026-11-09","endDate":"2026-11-23","type":"registration","notes":"Verbindliche Anmeldung im HIS-Portal für alle Prüfungen (bei SOOP 90122 auch Bestandteil des Testats)."},{"id":"9011-evaexam-1","subjectId":"9011","title":"EvaExam-Online-Übung 1","date":"2026-10-19","time":"12:00","type":"exercise"},{"id":"9011-evaexam-2","subjectId":"9011","title":"EvaExam-Online-Übung 2","date":"2026-11-02","time":"12:00","type":"exercise"},{"id":"9011-evaexam-3","subjectId":"9011","title":"EvaExam-Online-Übung 3","date":"2026-11-23","time":"12:00","type":"exercise"},{"id":"9011-evaexam-4","subjectId":"9011","title":"EvaExam-Online-Übung 4","date":"2026-11-30","time":"12:00","type":"exercise"},{"id":"9011-evaexam-5","subjectId":"9011","title":"EvaExam-Online-Übung 5","date":"2026-12-14","time":"12:00","type":"exercise"},{"id":"9012-mp2","subjectId":"9012","title":"Abgabe Miniprojekt II (Jack)","date":"2026-11-27","time":"20:00","type":"project"},{"id":"9012-testat2","subjectId":"9012","title":"Testat II","date":"2026-12-01","type":"testat"},{"id":"9012-mp3","subjectId":"9012","title":"Abgabe Miniprojekt III (Jack)","date":"2026-12-18","time":"20:00","type":"project"},{"id":"9012-testat3","subjectId":"9012","title":"Testat III","date":"2027-01-05","type":"testat"},{"id":"9012-praktikum2","subjectId":"9012","title":"Abnahme Praktikumsaufgabe II","date":"2027-01-12","type":"exercise"},{"id":"9012-testat4","subjectId":"9012","title":"Testat IV","date":"2027-01-19","type":"testat"},{"id":"9012-mp4","subjectId":"9012","title":"Abgabe Miniprojekt IV (Jack)","date":"2027-01-22","time":"20:00","type":"project"},{"id":"9012-probeklausur-p3","subjectId":"9012","title":"VL Probeklausur \u0026 Abnahme Praktikumsaufgabe III","date":"2027-01-26","type":"exercise"},{"id":"9013-ex1","subjectId":"9013","title":"Übungsabgabe: Gute/Schlechte UX","date":"2026-10-15","type":"exercise"},{"id":"9013-ex3","subjectId":"9013","title":"Übung 3: Affinity Map","date":"2026-10-30","type":"exercise"},{"id":"9013-ex5","subjectId":"9013","title":"Übung 5: Acht Bilder KaLi-App","date":"2026-11-13","type":"exercise"},{"id":"9013-ex6","subjectId":"9013","title":"Klickbarer KaLi-Prototyp","date":"2026-11-20","type":"exercise"},{"id":"9013-ex7","subjectId":"9013","title":"Übung 7: Fragebogen","date":"2026-11-27","type":"exercise"},{"id":"9013-persona","subjectId":"9013","title":"Persona","date":"2026-12-04","type":"exercise"},{"id":"9013-storyboard","subjectId":"9013","title":"Storyboard","date":"2026-12-11","type":"exercise"},{"id":"9013-ex10","subjectId":"9013","title":"Übung 10: Papierprototyp","date":"2026-12-18","type":"exercise"},{"id":"9014-probetestat-xmas","subjectId":"9014","title":"Probetestat in der Weihnachtsvorlesung","date":"2026-12-17","type":"testat"},{"id":"9014-probetestat-moodle","subjectId":"9014","title":"Probetestat auf Moodle (14 Tage vor Prüfung)","date":"2027-01-20","type":"testat"},{"id":"9016-testat-reg","subjectId":"9016","title":"Testat 90162: Kurzvorstellung Projektidee \u0026 Abstract (Regulärer Termin)","date":"2026-12-07","type":"testat"},{"id":"9016-testat-nachhol","subjectId":"9016","title":"Testat 90162: Nachholtermin","date":"2026-12-14","time":"08:15-09:45","type":"testat"},{"id":"9016-proj-pres-1","subjectId":"9016","title":"Projekt-Abschlusspräsentation / Fachgespräche (Termin 1)","date":"2027-01-18","type":"project"},{"id":"9016-proj-pres-2","subjectId":"9016","title":"Projekt-Abschlusspräsentation / Fachgespräche (Termin 2)","date":"2027-01-25","type":"project"}],"examRules":{"source":"Infos_Pr_flinge_dt_Januar_26.pdf (Stand Januar 2026)","arrival":"Spätestens 15 Minuten vor dem geplanten Prüfungstermin erscheinen.","identification":"Amtlicher Lichtbildausweis im Original (Personalausweis, Reisepass, Identity Card oder Aufenthaltsgenehmigung) gut einsehbar auf den Tisch legen. Scans oder Fotos auf dem Handy reichen nicht aus.","belongingsAndDevices":["Taschen und Jacken im Gang oder vorne im Raum deponieren (nicht am Platz).","Mobile Endgeräte (Smartphones, Smartwatches, Brillen etc.) ausschalten; dürfen nicht am Platz oder am Körper verbleiben.","Ohrstöpsel und Kopfhörer sind nicht erlaubt.","Keine Bearbeitung mit Bleistift zulässig.","Nur zugelassene Hilfsmittel auf dem Tisch."],"duringExam":["Klausuren liegen zunächst umgekehrt auf den Tischen; Umdrehen vor Freigabe gilt als Täuschungsversuch.","Gespräche und Austausch jeder Art sind verboten.","Raum nur mit ausdrücklicher Erlaubnis der Aufsichtsperson verlassen."],"illness":["Bei Fernbleiben oder Abbruch: unverzüglich (noch am Tag der Prüfung) beim Prüfungsservice schriftlich, persönlich, per E-Mail oder telefonisch melden.","Original-Attest über Prüfungsunfähigkeit (keine Arbeitsunfähigkeitsbescheinigung!) zusammen mit Formular \u0027Nachweis einer krankheitsbedingten Prüfungsunfähigkeit\u0027 unverzüglich im Original beim Prüfungsservice einreichen oder in den Fristenbriefkasten an Gebäude 4 (Straßenseite) einwerfen."],"cheatingAttempt":"Mutmaßlicher Täuschungsversuch wird dokumentiert; Prüfling wird informiert und darf Klausur zu Ende schreiben (keine Diskussion während der Prüfung). Prüfungsausschuss entscheidet abschließend.","serviceHours":{"source":"Zeiten_6_.docx","note":"Zeiten_6_.docx enthält keinen extrahierbaren Text in word/document.xml (vermutlich eingebettetes Bild oder leeres Dokument)."}},"exams":[{"subjectId":"9016","courseCode":"EG 1.06","examNumber":"90161","title":"Grundlagen der Mathematik: Diskrete Mathematik und Analysis","date":"2027-02-01","time":null,"durationMinutes":60,"location":"On campus","format":"Geteilte Prüfung: Klausur (50%) + Projektarbeit inkl. Fachgespräch (50%); Testat 90162 vorab","permittedMaterials":"Taschenrechner","examiners":["Prof. Dr. Frank Zimmer (1. Prüfer)","Prof. Dr. Ido Iurgel (2. Prüfer)"],"notes":"Mathe 50/50 Klausur+Projekt: Zum Bestehen insgesamt 50% erforderlich, davon mindestens 10 Punkte in der Klausur. Testat 90162 (Kurzvorstellung Projektidee max. 3 Min. + Abstract) ist zwingende Klausurvoraussetzung."},{"subjectId":"9014","courseCode":"EG 1.04","examNumber":"90141","title":"Einführung E-Government","date":"2027-02-03","time":null,"durationMinutes":60,"location":"PC Pool 2 - 4 (02 01 520/530/535)","format":"Unbenotetes Testat (Eva-Exam-Klausur im PC-Pool, 50 Single-Choice-Fragen à 2 Pkt. + 3 Offene Fragen, immer nur 1 SC-Antwort richtig, bestanden ab 50/100 Pkt., beliebig oft wiederholbar)","permittedMaterials":"Keine","examiners":["Prof. Dr. Matthias Reintjes (1. Prüfer)","Christoph Borbe (2. Prüfer)"],"notes":"Personalausweis UND Studiausweis mitbringen! Taschen/Jacken im Gang oder vorne im Raum; Handys/Smartwatches/-glasses ausschalten und in die Tasche. Probetestat 14 Tage vor der Prüfung auf Moodle sowie in der Weihnachtsvorlesung (Sitzung 11)."},{"subjectId":"9012","courseCode":"EG 1.02","examNumber":"90121","title":"Strukturierte und Objektorientierte Programmierung (SOOP)","date":"2027-02-04","time":null,"durationMinutes":90,"location":"PC-Pool (am Computer)","format":"Geteilte Prüfung: Testat (90122) + Klausur in Präsenz (90121)","permittedMaterials":"1 Seite A4, beidseitig handschriftlich beschrieben (sowie eingeschränkte DuckDuckGo-StackOverflow-Seitenleiste ohne Wechsel auf StackOverflow)","examiners":["Prof. Dr. Thomas Richter (1. Prüfer)","Prof. Dr. Ulrich Greveler (2. Prüfer)"],"notes":"SOOP Testat+Klausur: Testat 90122 umfasst Vor-Ort-Testate, Miniprojekte via Jack, Praktikumsabnahmen sowie HIS-Anmeldung. Im Testat kein handschriftlicher Zettel erlaubt (nur Offline-Java-API \u0026 \u0027Java ist auch eine Insel\u0027). Bis zu 5 Sonderpunkte (5%) durch Präsentation eigener Übungslösungen."},{"subjectId":"9015","courseCode":"EG 1.05","examNumber":"90151","title":"Betriebswirtschaftslehre (BWL)","date":"2027-02-10","time":null,"durationMinutes":120,"location":"On campus","format":"Einzelprüfung, Klausur in Präsenz","permittedMaterials":"Taschenrechner, Lineal","examiners":["Christoph Borbe (1. Prüfer)","Prof. Dr. Oliver Kahl (2. Prüfer)"],"notes":"BWL 120 Min. laut offiziellem Prüfungsangebot (Stand 19.11.) vs. 90 Min. laut Moodle-Begrüßungstext — ggf. beim Dozenten verifizieren."},{"subjectId":"9011","courseCode":"EG 1.01","examNumber":"90111","title":"Grundlagen der Informatik","date":"2027-02-15","time":null,"durationMinutes":90,"location":"PC-Pool","format":"Einzelprüfung, Klausur in Präsenz","permittedMaterials":"1 Seite A4, beidseitig handschriftlich beschrieben","examiners":["Prof. Dr. Ulrich Greveler (1. Prüfer)","Prof. Dr. Thomas Richter (2. Prüfer)"],"notes":"Bis zu 10 Bonuspunkte im Semester (voraussichtlich 5% Sonderpunkte für die Klausur) über 5 EvaExam-Online-Übungen (bis zu 5 Pkt.) und Präsenz-Übungspräsentationen (bis zu 5 Pkt.)."},{"subjectId":"9013","courseCode":"EG 1.03","examNumber":"90131","title":"Mensch-Computer Interaktion und Usability Engineering","date":"2027-02-28","time":null,"durationMinutes":null,"location":"On campus","format":"Testat: Projektarbeit inklusive Präsentation","permittedMaterials":"Keine Angabe","examiners":["Prof. Dr. Kai Essig (1. Prüfer)","Prof. Dr. Ido Iurgel (2. Prüfer)"],"notes":"Laufende Übungsabgaben über Moodle (mod/assign) im Semesterverlauf."}],"semesterWeeks":{"semesterStart":"2026-09-01","semesterEnd":"2027-02-28","lecturePeriod":{"startDate":"2026-09-28","endDate":"2027-02-12"},"freshersWeek":{"kw":40,"startDate":"2026-09-28","endDate":"2026-10-02","note":"Freshers\u0027 Week und Vorlesungsfrei"},"lectureBlocks":[{"label":"Vorlesungsblock 1","startKW":41,"endKW":51,"startDate":"2026-10-05","endDate":"2026-12-18"},{"label":"Vorlesungsblock 2","startKW":1,"endKW":4,"startDate":"2027-01-04","endDate":"2027-01-29"}],"christmasBreak":{"startKW":52,"endKW":53,"startDate":"2026-12-21","endDate":"2027-01-01","note":"Vorlesungsfrei (Weihnachtspause)"},"rosenmontag":{"kw":6,"date":"2027-02-08","note":"Rosenmontag frei"},"fkuExamWeeks":[{"kw":5,"startDate":"2027-02-01","endDate":"2027-02-05","note":"Prüfungswoche und Vorlesungsfrei"},{"kw":6,"startDate":"2027-02-09","endDate":"2027-02-12","note":"Prüfungswoche und Vorlesungsfrei (08.02. Rosenmontag frei)"},{"kw":7,"startDate":"2027-02-15","endDate":"2027-02-15","note":"Prüfungswoche und Vorlesungsfrei (16.02.–19.02. Vorlesungsfrei)"}]}};

  var SEMESTER_DATES = [
    { id: 'eva_2026_10_19', title: 'EvaExam 1 (Prof. Greveler)', type: 'EvaExam', subjectId: 'gdi', date: '2026-10-19', time: '10:00', note: '1. Semester EvaExam (Übungstest, kein Testat)' },
    { id: 'eva_2026_11_02', title: 'EvaExam 2 (Prof. Greveler)', type: 'EvaExam', subjectId: 'gdi', date: '2026-11-02', time: '10:00', note: '1. Semester EvaExam (Übungstest, kein Testat)' },
    { id: 'eva_2026_11_23', title: 'EvaExam 3 (Prof. Greveler)', type: 'EvaExam', subjectId: 'gdi', date: '2026-11-23', time: '10:00', note: '1. Semester EvaExam (Übungstest, kein Testat)' },
    { id: 'eva_2026_11_30', title: 'EvaExam 4 (Prof. Greveler)', type: 'EvaExam', subjectId: 'gdi', date: '2026-11-30', time: '10:00', note: '1. Semester EvaExam (Übungstest, kein Testat)' },
    { id: 'eva_2026_12_14', title: 'EvaExam 5 (Prof. Greveler)', type: 'EvaExam', subjectId: 'gdi', date: '2026-12-14', time: '10:00', note: '1. Semester EvaExam (Übungstest, kein Testat)' },
    { id: 'soop_2026_12_01', title: 'SOOP Testat II', type: 'Testat', subjectId: 'soop-java', date: '2026-12-01', time: '', note: 'Im Praktikum · VL: Arrays & Diverses 2' },
    { id: 'soop_2026_12_08', title: 'Vorstellung: Miniprojekt III', type: 'Lernblock', subjectId: 'soop-java', date: '2026-12-08', time: '', note: 'VL: Rekursion · Übung: Arrays & Diverses 2' },
    { id: 'soop_2026_12_15', title: 'Vorstellung: Praktikumsaufgabe II', type: 'Lernblock', subjectId: 'soop-java', date: '2026-12-15', time: '', note: 'VL: Einführung OOP · Übung: Rekursion' },
    { id: 'soop_2026_12_18', title: 'Abgabe: Miniprojekt III', type: 'Abgabe', subjectId: 'soop-java', date: '2026-12-18', time: '20:00', note: 'Abgabefrist Freitag 20:00 Uhr' },
    { id: 'soop_2027_01_05', title: 'SOOP Testat III', type: 'Testat', subjectId: 'soop-java', date: '2027-01-05', time: '', note: 'Im Praktikum · VL: OOP, Polymorphie, späte Bindung' },
    { id: 'soop_2027_01_12', title: 'Abnahme Praktikumsaufgabe II & Vorstellung MP IV / Praktikum III', type: 'Abgabe', subjectId: 'soop-java', date: '2027-01-12', time: '', note: 'VL: OOP 3' },
    { id: 'soop_2027_01_19', title: 'SOOP Testat IV', type: 'Testat', subjectId: 'soop-java', date: '2027-01-19', time: '', note: 'Im Praktikum · VL: Exceptions' },
    { id: 'soop_2027_01_22', title: 'Abgabe: Miniprojekt IV', type: 'Abgabe', subjectId: 'soop-java', date: '2027-01-22', time: '20:00', note: 'Abgabefrist Freitag 20:00 Uhr' },
    { id: 'soop_2027_01_26', title: 'SOOP Probeklausur & Abnahme Praktikumsaufgabe III', type: 'Testat', subjectId: 'soop-java', date: '2027-01-26', time: '', note: 'VL: Probeklausur · Übung: Exceptions' },
    { id: 'exam_mathe_2027_02_01', title: 'Prüfung: 90161 Grundlagen der Mathematik', type: 'Klausur', subjectId: 'mathe', date: '2027-02-01', time: '', note: 'Prof. Dr. Frank Zimmer (WS 2026/27)' },
    { id: 'exam_egov_2027_02_03', title: 'Testat: 90141 Einführung E-Government', type: 'Testat', subjectId: 'egov', date: '2027-02-03', time: '', note: 'Prof. Dr. Matthias Reintjes (WS 2026/27)' },
    { id: 'soop_2027_02_04', title: 'Prüfung: 90121 SOOP', type: 'Klausur', subjectId: 'soop-java', date: '2027-02-04', time: '', note: 'Prof. Dr. Thomas Richter (WS 2026/27)' },
    { id: 'exam_bwl_2027_02_10', title: 'Prüfung: 90151 Betriebswirtschaftslehre', type: 'Klausur', subjectId: 'bwl', date: '2027-02-10', time: '', note: 'Christoph Borbe (WS 2026/27)' },
    { id: 'exam_gdi_2027_02_15', title: 'Prüfung: 90111 Grundlagen der Informatik', type: 'Klausur', subjectId: 'gdi', date: '2027-02-15', time: '', note: 'Prof. Dr.-Ing. Ulrich Greveler (WS 2026/27)' },
    { id: 'exam_mci_2027_02_28', title: 'Testat: 90131 MCI & Usability Engineering', type: 'Abgabe', subjectId: 'mci', date: '2027-02-28', time: '', note: 'Prof. Dr. Kai Essig (WS 2026/27)' }
  ];

  var MONTHS_DE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var DAYS_DE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  var calState = {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    view: 'month',
    weekAnchor: '',
    typeFilter: 'all',
    subjectFilter: 'all',
    editingEventId: null,
    formOpen: false,
    formDate: ''
  };

  var gradeState = {
    formOpen: false,
    editingId: null
  };

  function escHtml(str) {
    if (typeof global.escapeHtml === 'function') return global.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProfileDataSafe() {
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.getProfileData === 'function') {
      return global.ProfileEngine.getProfileData();
    }
    return {
      solvedIds: {}, examScores: {}, klausurScores: {}, fcProgress: {}, fcCustom: [], calendarEvents: [],
      stats: { totalStudySeconds: 0, activeDays: [], solvedByHour: {}, javaCharsTyped: 0, semicolonsTyped: 0, codeRuns: 0, lecturesOpened: [], mcCorrect: 0, mcWrong: 0, textChecked: 0, javaPassed: 0 }
    };
  }

  function saveProfileDataSafe(patch) {
    if (typeof global.ProfileEngine !== 'undefined' && typeof global.ProfileEngine.saveProfileData === 'function') {
      global.ProfileEngine.saveProfileData(patch);
    }
  }

  function getSubjectsSafe() {
    var reg = typeof SubjectRegistry !== 'undefined' ? SubjectRegistry : global.SubjectRegistry;
    if (reg && typeof reg.getAll === 'function') {
      return reg.getAll() || [];
    }
    return [];
  }

  function todayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function diffDaysFromToday(dateStr) {
    var now = new Date();
    var todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var parts = String(dateStr || '').split('-');
    if (parts.length !== 3) return 9999;
    var targetMidnight = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])).getTime();
    return Math.round((targetMidnight - todayMidnight) / 86400000);
  }

  function formatDaysBadge(days) {
    if (days === 0) return 'Heute!';
    if (days === 1) return 'Morgen!';
    if (days < 0) return 'Vor ' + Math.abs(days) + ' T.';
    return 'Noch ' + days + ' Tage!';
  }

  function normalizeEvaEvents(events) {
    if (!Array.isArray(events)) return [];
    var changed = false;
    var cleaned = events.map(function (ev) {
      if (!ev || typeof ev !== 'object') return ev;
      var idStr = String(ev.id || '');
      var titleStr = String(ev.title || '');
      if (idStr.indexOf('eva_2026_') === 0 || /EvaExam\s+Testat/i.test(titleStr)) {
        var nextTitle = titleStr.replace(/EvaExam\s+Testat/gi, 'EvaExam');
        if (nextTitle !== titleStr || ev.type !== 'EvaExam') {
          changed = true;
          return Object.assign({}, ev, { title: nextTitle, type: 'EvaExam' });
        }
      }
      return ev;
    });
    if (changed) {
      saveProfileDataSafe({ calendarEvents: cleaned });
    }
    return cleaned;
  }

  function getNextEventSummary() {
    var data = getProfileDataSafe();
    var events = normalizeEvaEvents(Array.isArray(data.calendarEvents) ? data.calendarEvents : []);
    var subjects = getSubjectsSafe();
    var future = events
      .map(function (ev) { return { ev: ev, days: diffDaysFromToday(ev.date) }; })
      .filter(function (x) { return x.days >= 0; })
      .sort(function (a, b) {
        if (a.days !== b.days) return a.days - b.days;
        return String(a.ev.time || '').localeCompare(String(b.ev.time || ''));
      });
    if (future.length === 0) return null;
    var first = future[0];
    return {
      label: first.ev.title + ' (' + formatDaysBadge(first.days) + ')',
      daysLeft: first.days,
      event: first.ev
    };
  }

  function shiftIsoDate(dateStr, deltaDays) {
    var parts = String(dateStr || '').split('-');
    if (parts.length !== 3) return dateStr;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + deltaDays);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function getSubjectColor(subjectId, type) {
    var key = String(subjectId || '');
    if (SUBJECT_COLORS[key]) return SUBJECT_COLORS[key];
    var mapped = CODE_TO_SUBJECT[key];
    if (mapped && SUBJECT_COLORS[mapped]) return SUBJECT_COLORS[mapped];
    var et = EVENT_TYPES[type] || EVENT_TYPES.Lernblock;
    return { label: type || 'Termin', dot: et.color, text: et.text, border: et.border, badge: et.badge };
  }

  function computeStudyMilestones() {
    var exams = (WS2627_DATASET && Array.isArray(WS2627_DATASET.exams)) ? WS2627_DATASET.exams : [];
    var phases = [
      { offset: -28, label: 'Lernstart (-28d)', note: 'Phase 1: Skript durcharbeiten, Konzepte verstehen & Lernplan starten.' },
      { offset: -14, label: 'Intensivphase (-14d)', note: 'Phase 2: Übungen, Altklausuren & Testat-Aufgaben gezielt trainieren.' },
      { offset: -3, label: 'Generalprobe (-3d)', note: 'Phase 3: Probeklausur unter Zeitdruck & A4-Spickzettel finalisieren.' }
    ];
    var milestones = [];
    exams.forEach(function (ex) {
      phases.forEach(function (ph) {
        milestones.push({
          id: 'ms_' + ex.subjectId + '_' + Math.abs(ph.offset) + 'd',
          title: ph.label + ': ' + ex.title,
          type: 'Lernmeilenstein',
          subjectId: CODE_TO_SUBJECT[ex.subjectId] || ex.subjectId,
          rawSubjectId: ex.subjectId,
          date: shiftIsoDate(ex.date, ph.offset),
          time: '',
          durationMinutes: null,
          location: 'Selbststudium',
          examiners: ex.examiners || [],
          permittedMaterials: ex.permittedMaterials || '',
          note: ph.note + ' (Prüfung am ' + ex.date + ')',
          isEmbedded: true,
          isMilestone: true
        });
      });
    });
    return milestones;
  }

  function getEmbeddedWs2627Events() {
    var list = [];
    var exams = (WS2627_DATASET && Array.isArray(WS2627_DATASET.exams)) ? WS2627_DATASET.exams : [];
    var deadlines = (WS2627_DATASET && Array.isArray(WS2627_DATASET.deadlines)) ? WS2627_DATASET.deadlines : [];

    exams.forEach(function (ex) {
      var mappedSubj = CODE_TO_SUBJECT[ex.subjectId] || ex.subjectId;
      var isTestat = /testat/i.test(ex.format || '');
      list.push({
        id: 'ws2627_exam_' + ex.examNumber,
        title: ex.examNumber + ' ' + ex.title,
        type: isTestat ? 'Testat' : 'Klausur',
        subjectId: mappedSubj,
        rawSubjectId: ex.subjectId,
        examNumber: ex.examNumber,
        courseCode: ex.courseCode,
        date: ex.date,
        time: ex.time || '',
        durationMinutes: ex.durationMinutes,
        location: ex.location || 'On campus',
        format: ex.format || '',
        permittedMaterials: ex.permittedMaterials || 'Keine Angabe',
        examiners: Array.isArray(ex.examiners) ? ex.examiners : [],
        note: ex.notes || '',
        isEmbedded: true,
        isExam: true
      });
    });

    deadlines.forEach(function (dl) {
      var mappedSubj = CODE_TO_SUBJECT[dl.subjectId] || dl.subjectId;
      var mappedType = dl.type === 'exam' ? 'Klausur' : (dl.type === 'testat' || dl.type === 'evaexam' ? 'Testat' : (dl.type === 'submission' ? 'Abgabe' : 'Lernblock'));
      list.push({
        id: 'ws2627_dl_' + dl.id,
        title: dl.title,
        type: dl.type === 'evaexam' ? 'EvaExam' : mappedType,
        subjectId: mappedSubj,
        rawSubjectId: dl.subjectId,
        date: dl.date || dl.endDate || dl.startDate,
        time: dl.time || '',
        durationMinutes: null,
        location: dl.location || '',
        examiners: [],
        permittedMaterials: '',
        note: dl.notes || '',
        isEmbedded: true
      });
    });

    computeStudyMilestones().forEach(function (ms) {
      list.push(ms);
    });

    return list;
  }

  function getAllCalendarEvents() {
    var data = getProfileDataSafe();
    var userEvents = normalizeEvaEvents(Array.isArray(data.calendarEvents) ? data.calendarEvents : []);
    var embedded = getEmbeddedWs2627Events();
    var seen = {};
    var merged = [];
    userEvents.forEach(function (ev) {
      if (ev && ev.id) seen[ev.id] = true;
      merged.push(ev);
    });
    embedded.forEach(function (ev) {
      if (!seen[ev.id]) {
        seen[ev.id] = true;
        merged.push(ev);
      }
    });
    return merged;
  }

  function navigateToSubjectLearn(subjectId) {
    var mapped = CODE_TO_SUBJECT[subjectId] || subjectId;
    if (!mapped || mapped === 'pruefungsausschuss') return;
    if (typeof global.openSubjectView === 'function') {
      var hasLearn = !!document.getElementById('view-learn');
      global.openSubjectView(mapped, hasLearn ? 'learn' : 'lectures');
    } else if (typeof global.showToast === 'function') {
      global.showToast('Fachansicht nicht verfügbar', 'info');
    }
  }

  function openEventDetailModal(ev, containerId) {
    if (!ev) return;
    var existing = document.getElementById('cs-event-detail-modal');
    if (existing) existing.remove();

    var sc = getSubjectColor(ev.rawSubjectId || ev.subjectId, ev.type);
    var days = diffDaysFromToday(ev.date);
    var rules = (WS2627_DATASET && WS2627_DATASET.examRules) ? WS2627_DATASET.examRules : null;
    var examinersHtml = (Array.isArray(ev.examiners) && ev.examiners.length > 0)
      ? ev.examiners.map(function (p) { return '<div>• ' + escHtml(p) + '</div>'; }).join('')
      : '<span class="text-ide-muted">—</span>';

    var rulesHtml = '';
    if (ev.isExam && rules) {
      rulesHtml =
        '<div class="mt-3 p-3 rounded-xl bg-ide-bg/70 border border-ide-border text-[11px] text-ide-muted space-y-1">' +
          '<div class="font-bold text-ide-text">📋 Prüfungsregeln (Prüfungsausschuss)</div>' +
          '<div>• <strong>Erscheinen:</strong> ' + escHtml(rules.arrival || '') + '</div>' +
          '<div>• <strong>Ausweis:</strong> ' + escHtml(rules.identification || '') + '</div>' +
          '<div>• <strong>Geräte:</strong> ' + (Array.isArray(rules.belongingsAndDevices) ? rules.belongingsAndDevices.map(function (x) { return escHtml(x); }).join(' · ') : escHtml(rules.belongingsAndDevices || '')) + '</div>' +
        '</div>';
    }

    var canLearn = ev.subjectId && ev.subjectId !== 'pruefungsausschuss';
    var modal = document.createElement('div');
    modal.id = 'cs-event-detail-modal';
    modal.className = 'fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4';
    modal.innerHTML =
      '<div class="sunset-card max-w-lg w-full p-5 shadow-2xl max-h-[90vh] overflow-y-auto">' +
        '<div class="flex items-start justify-between gap-3 mb-4">' +
          '<div class="min-w-0">' +
            '<div class="flex items-center gap-2 flex-wrap mb-1">' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold ' + sc.badge + '">' + escHtml(sc.label) + '</span>' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-bg border border-ide-border text-ide-text">' + escHtml(ev.type || 'Termin') + '</span>' +
              '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ide-blue/15 text-ide-blue">' + formatDaysBadge(days) + '</span>' +
            '</div>' +
            '<h3 class="text-lg font-bold text-ide-text leading-snug">' + escHtml(ev.title) + '</h3>' +
          '</div>' +
          '<button type="button" id="cs-modal-close" class="text-ide-muted hover:text-ide-text text-lg leading-none px-1">✕</button>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">' +
          '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border"><div class="text-ide-muted">Datum</div><div class="font-semibold text-ide-text mt-0.5">' + escHtml(ev.date) + '</div></div>' +
          '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border"><div class="text-ide-muted">Uhrzeit</div><div class="font-semibold text-ide-text mt-0.5">' + escHtml(ev.time || 'tba (siehe HIS/Moodle)') + '</div></div>' +
          '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border"><div class="text-ide-muted">Dauer</div><div class="font-semibold text-ide-text mt-0.5">' + (ev.durationMinutes ? escHtml(ev.durationMinutes + ' Min.') : 'Keine Angabe') + '</div></div>' +
          '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border"><div class="text-ide-muted">Raum / PC-Pool</div><div class="font-semibold text-ide-text mt-0.5">' + escHtml(ev.location || 'On campus / siehe Aushang') + '</div></div>' +
        '</div>' +
        '<div class="mt-3 space-y-2 text-xs">' +
          '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border"><div class="text-ide-muted mb-0.5">Prüfer</div><div class="text-ide-text font-medium">' + examinersHtml + '</div></div>' +
          '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border"><div class="text-ide-muted mb-0.5">Erlaubte Hilfsmittel</div><div class="text-ide-text font-medium">' + escHtml(ev.permittedMaterials || 'Keine Angabe') + '</div></div>' +
          (ev.note ? '<div class="p-2.5 rounded-xl bg-ide-bg/60 border border-ide-border"><div class="text-ide-muted mb-0.5">Hinweise</div><div class="text-ide-text">' + escHtml(ev.note) + '</div></div>' : '') +
        '</div>' +
        rulesHtml +
        '<div class="mt-5 flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex gap-2">' +
            (!ev.isEmbedded ? '<button type="button" id="cs-modal-edit" class="px-3 py-2 rounded-xl bg-ide-bg border border-ide-border text-xs font-semibold text-ide-text hover:bg-ide-hover">✏️ Bearbeiten</button>' : '') +
            (!ev.isEmbedded ? '<button type="button" id="cs-modal-del" class="px-3 py-2 rounded-xl bg-ide-red/15 border border-ide-red/40 text-xs font-semibold text-ide-red hover:bg-ide-red/25">🗑️ Löschen</button>' : '') +
          '</div>' +
          '<div class="flex gap-2 ml-auto">' +
            '<button type="button" id="cs-modal-close-btn" class="px-3 py-2 rounded-xl bg-ide-bg border border-ide-border text-xs font-semibold text-ide-muted hover:text-ide-text">Schließen</button>' +
            (canLearn ? '<button type="button" id="cs-modal-learn" class="btn-cta px-4 py-2 text-xs font-bold">Jetzt lernen →</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    var closeModal = function () { modal.remove(); };
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.getElementById('cs-modal-close').addEventListener('click', closeModal);
    document.getElementById('cs-modal-close-btn').addEventListener('click', closeModal);
    if (canLearn) {
      document.getElementById('cs-modal-learn').addEventListener('click', function () {
        closeModal();
        navigateToSubjectLearn(ev.subjectId);
      });
    }
    if (!ev.isEmbedded) {
      document.getElementById('cs-modal-edit').addEventListener('click', function () {
        closeModal();
        calState.editingEventId = ev.id;
        calState.formOpen = true;
        if (containerId) renderCalendarView(containerId);
      });
      document.getElementById('cs-modal-del').addEventListener('click', function () {
        closeModal();
        var data = getProfileDataSafe();
        var next = (Array.isArray(data.calendarEvents) ? data.calendarEvents : []).filter(function (item) { return item.id !== ev.id; });
        saveProfileDataSafe({ calendarEvents: next });
        if (containerId) renderCalendarView(containerId);
      });
    }
  }

  function formatIcsEscape(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');
  }

  function exportIcs() {
    var events = getAllCalendarEvents();
    var now = new Date();
    var stamp = now.getUTCFullYear() +
      String(now.getUTCMonth() + 1).padStart(2, '0') +
      String(now.getUTCDate()).padStart(2, '0') + 'T' +
      String(now.getUTCHours()).padStart(2, '0') +
      String(now.getUTCMinutes()).padStart(2, '0') +
      String(now.getUTCSeconds()).padStart(2, '0') + 'Z';

    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Study Hub//WS2026-27//DE',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    events.forEach(function (ev) {
      if (!ev || !ev.date) return;
      var dateCompact = String(ev.date).replace(/-/g, '');
      if (dateCompact.length !== 8) return;
      lines.push('BEGIN:VEVENT');
      lines.push('UID:' + formatIcsEscape((ev.id || 'ev') + '@studyhub.local'));
      lines.push('DTSTAMP:' + stamp);
      if (ev.time && /^\d{2}:\d{2}$/.test(ev.time)) {
        var timeCompact = ev.time.replace(':', '') + '00';
        lines.push('DTSTART:' + dateCompact + 'T' + timeCompact);
      } else {
        lines.push('DTSTART;VALUE=DATE:' + dateCompact);
      }
      lines.push('SUMMARY:' + formatIcsEscape(ev.title || 'Termin'));
      var descParts = [];
      if (ev.type) descParts.push('Typ: ' + ev.type);
      if (ev.permittedMaterials) descParts.push('Hilfsmittel: ' + ev.permittedMaterials);
      if (ev.note) descParts.push(ev.note);
      if (descParts.length > 0) {
        lines.push('DESCRIPTION:' + formatIcsEscape(descParts.join(' | ')));
      }
      if (ev.location) {
        lines.push('LOCATION:' + formatIcsEscape(ev.location));
      }
      lines.push('END:VEVENT');
    });

    lines.push('END:VCALENDAR');
    var icsContent = lines.join('\r\n');

    if (typeof document !== 'undefined' && typeof Blob !== 'undefined') {
      var blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'study-hub-ws2627.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      if (typeof global.showToast === 'function') {
        global.showToast('Kalender als .ics exportiert (' + events.length + ' Termine)', 'success');
      }
    }
    return icsContent;
  }

  function renderDashboardCountdownHtml() {
    var exams = getEmbeddedWs2627Events()
      .filter(function (ev) { return ev.isExam; })
      .map(function (ev) { return { ev: ev, days: diffDaysFromToday(ev.date) }; })
      .filter(function (x) { return x.days >= 0; })
      .sort(function (a, b) { return a.days - b.days; });

    if (exams.length === 0) {
      return '<div class="sunset-card p-4 text-xs text-ide-muted">Alle WS 2026/27 Prüfungen abgeschlossen.</div>';
    }

    return '<div class="sunset-card p-4">' +
      '<div class="flex items-center justify-between mb-3">' +
        '<h3 class="text-sm font-bold text-ide-text">⏳ Prüfungs-Countdown WS 26/27</h3>' +
        '<span class="text-[11px] text-ide-muted">' + exams.length + ' ausstehend</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">' +
        exams.slice(0, 3).map(function (item) {
          var sc = getSubjectColor(item.ev.rawSubjectId || item.ev.subjectId, item.ev.type);
          return '<div class="p-3 rounded-xl bg-ide-bg/60 border ' + sc.border + '">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold ' + sc.badge + '">' + escHtml(sc.label) + '</span>' +
              '<span class="text-xs font-bold text-ide-blue">' + formatDaysBadge(item.days) + '</span>' +
            '</div>' +
            '<div class="text-xs font-semibold text-ide-text mt-1.5 truncate">' + escHtml(item.ev.title) + '</div>' +
            '<div class="text-[11px] text-ide-muted mt-0.5">' + escHtml(item.ev.date) + (item.ev.location ? ' • ' + escHtml(item.ev.location) : '') + '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  // --- A) CALENDAR VIEW ---
  function renderCalendarView(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var data = getProfileDataSafe();
    var userEvents = normalizeEvaEvents(Array.isArray(data.calendarEvents) ? data.calendarEvents : []);
    var events = getAllCalendarEvents();
    var eventById = {};
    events.forEach(function (ev) { if (ev && ev.id) eventById[ev.id] = ev; });

    var filteredEvents = events.filter(function (ev) {
      if (calState.typeFilter === 'klausuren') {
        if (ev.type !== 'Klausur' && !ev.isExam) return false;
      } else if (calState.typeFilter === 'testate') {
        if (ev.type !== 'Testat' && ev.type !== 'Abgabe' && ev.type !== 'EvaExam') return false;
      } else if (calState.typeFilter === 'meilensteine') {
        if (ev.type !== 'Lernmeilenstein' && ev.type !== 'Lernblock') return false;
      }
      if (calState.subjectFilter !== 'all') {
        var mappedFilter = CODE_TO_SUBJECT[calState.subjectFilter] || calState.subjectFilter;
        if (ev.rawSubjectId !== calState.subjectFilter && ev.subjectId !== mappedFilter) return false;
      }
      return true;
    });

    var subjects = getSubjectsSafe();
    var subjectMap = {};
    subjects.forEach(function (s) { subjectMap[s.id] = s; });

    var y = calState.year;
    var m = calState.month;
    var firstDay = new Date(y, m, 1);
    var startOffset = (firstDay.getDay() + 6) % 7; // Mo=0 .. So=6
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var today = todayIso();

    var eventsByDate = {};
    filteredEvents.forEach(function (ev) {
      if (!eventsByDate[ev.date]) eventsByDate[ev.date] = [];
      eventsByDate[ev.date].push(ev);
    });

    var mainViewHtml = '';
    if (calState.view === 'month') {
      var gridCells = '';
      for (var i = 0; i < startOffset; i++) {
        gridCells += '<div class="min-h-[48px] sm:min-h-[76px] min-w-0 overflow-hidden rounded-xl bg-ide-bg/20 border border-ide-border/30"></div>';
      }
      for (var d = 1; d <= daysInMonth; d++) {
        var iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        var dayEvents = eventsByDate[iso] || [];
        var isToday = iso === today;
        gridCells +=
          '<div data-cs-day="' + iso + '" class="min-h-[48px] sm:min-h-[76px] min-w-0 overflow-hidden p-1 sm:p-1.5 rounded-xl border cursor-pointer transition flex flex-col justify-between ' +
            (isToday ? 'border-ide-blue bg-ide-blue/10' : 'border-ide-border bg-ide-bg/40 hover:bg-ide-bg/80') + '">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-xs font-semibold ' + (isToday ? 'text-ide-blue' : 'text-ide-text') + '">' + d + '</span>' +
              (dayEvents.length > 0 ? '<span class="text-[10px] text-ide-muted">' + dayEvents.length + '</span>' : '') +
            '</div>' +
            '<div class="sm:hidden flex flex-wrap gap-0.5 mt-1">' +
              dayEvents.slice(0, 4).map(function (ev) {
                var sc = getSubjectColor(ev.rawSubjectId || ev.subjectId, ev.type);
                return '<span data-cs-ev="' + escHtml(ev.id) + '" class="w-2 h-2 rounded-full ' + sc.dot + '"></span>';
              }).join('') +
            '</div>' +
            '<div class="hidden sm:block space-y-0.5 mt-1 overflow-hidden">' +
              dayEvents.slice(0, 2).map(function (ev) {
                var sc = getSubjectColor(ev.rawSubjectId || ev.subjectId, ev.type);
                return '<div data-cs-ev="' + escHtml(ev.id) + '" class="text-[10px] px-1 py-0.5 rounded truncate cursor-pointer hover:opacity-85 ' + sc.badge + '">' + escHtml(ev.title) + '</div>';
              }).join('') +
              (dayEvents.length > 2 ? '<div class="text-[9px] text-ide-muted">+' + (dayEvents.length - 2) + ' mehr</div>' : '') +
            '</div>' +
          '</div>';
      }
      mainViewHtml =
        '<div class="flex items-center justify-between mb-4">' +
          '<div class="flex items-center gap-2">' +
            '<button type="button" id="cs-prev-m" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-border text-sm text-ide-text">◀</button>' +
            '<span class="min-w-[110px] sm:min-w-[150px] text-sm sm:text-base font-bold text-ide-text text-center">' + MONTHS_DE[m] + ' ' + y + '</span>' +
            '<button type="button" id="cs-next-m" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-border text-sm text-ide-text">▶</button>' +
          '</div>' +
          '<button type="button" id="cs-today-btn" class="px-3 py-1 rounded-lg bg-ide-bg hover:bg-ide-border text-xs font-semibold text-ide-text">Heute</button>' +
        '</div>' +
        '<div class="grid grid-cols-7 gap-1.5 mb-1.5 text-center">' +
          DAYS_DE.map(function (dn) { return '<div class="text-[11px] font-semibold text-ide-muted py-1">' + dn + '</div>'; }).join('') +
        '</div>' +
        '<div class="grid grid-cols-7 gap-1.5">' + gridCells + '</div>';
    } else if (calState.view === 'week') {
      var anchorStr = calState.weekAnchor || today;
      var ap = anchorStr.split('-');
      var anchorDate = new Date(Number(ap[0]), Number(ap[1]) - 1, Number(ap[2]));
      var wd = (anchorDate.getDay() + 6) % 7;
      var monday = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate() - wd);
      var weekDays = [];
      for (var w = 0; w < 7; w++) {
        var cur = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + w);
        var wIso = cur.getFullYear() + '-' + String(cur.getMonth() + 1).padStart(2, '0') + '-' + String(cur.getDate()).padStart(2, '0');
        weekDays.push({ iso: wIso, label: DAYS_DE[w] + ' ' + cur.getDate() + '.' + (cur.getMonth() + 1) + '.' });
      }
      mainViewHtml =
        '<div class="flex items-center justify-between mb-4">' +
          '<div class="flex items-center gap-2">' +
            '<button type="button" id="cs-prev-w" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-border text-sm text-ide-text">◀</button>' +
            '<span class="text-sm font-bold text-ide-text">' + escHtml(weekDays[0].label) + ' – ' + escHtml(weekDays[6].label) + '</span>' +
            '<button type="button" id="cs-next-w" class="px-2.5 py-1 rounded-lg bg-ide-bg hover:bg-ide-border text-sm text-ide-text">▶</button>' +
          '</div>' +
          '<button type="button" id="cs-today-w" class="px-3 py-1 rounded-lg bg-ide-bg hover:bg-ide-border text-xs font-semibold text-ide-text">Heute</button>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-7 gap-2">' +
          weekDays.map(function (wdObj) {
            var wEvs = eventsByDate[wdObj.iso] || [];
            var isT = wdObj.iso === today;
            return '<div data-cs-day="' + wdObj.iso + '" class="p-2 rounded-xl border min-h-[140px] cursor-pointer ' + (isT ? 'border-ide-blue bg-ide-blue/10' : 'border-ide-border bg-ide-bg/40') + '">' +
              '<div class="text-xs font-bold mb-2 ' + (isT ? 'text-ide-blue' : 'text-ide-text') + '">' + escHtml(wdObj.label) + '</div>' +
              '<div class="space-y-1.5">' +
                (wEvs.length === 0 ? '<div class="text-[10px] text-ide-muted">—</div>' : wEvs.map(function (ev) {
                  var sc = getSubjectColor(ev.rawSubjectId || ev.subjectId, ev.type);
                  return '<div data-cs-ev="' + escHtml(ev.id) + '" class="p-1.5 rounded-lg border text-[11px] cursor-pointer hover:opacity-90 ' + sc.badge + ' ' + sc.border + '">' +
                    '<div class="font-semibold truncate">' + escHtml(ev.title) + '</div>' +
                    (ev.time ? '<div class="text-[10px] opacity-80">' + escHtml(ev.time) + '</div>' : '') +
                  '</div>';
                }).join('')) +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
    } else {
      var examEvents = filteredEvents
        .filter(function (ev) { return ev.isExam; })
        .map(function (ev) { return { ev: ev, days: diffDaysFromToday(ev.date) }; })
        .sort(function (a, b) { return a.days - b.days; });

      mainViewHtml =
        '<div class="space-y-3">' +
          examEvents.map(function (item) {
            var ev = item.ev;
            var sc = getSubjectColor(ev.rawSubjectId || ev.subjectId, ev.type);
            var pct = item.days <= 0 ? 100 : Math.max(5, Math.min(100, Math.round(((60 - Math.min(60, item.days)) / 60) * 100)));
            return '<div data-cs-ev="' + escHtml(ev.id) + '" class="p-3.5 rounded-xl bg-ide-bg/60 border ' + sc.border + ' cursor-pointer hover:bg-ide-bg transition">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div class="flex items-center gap-2">' +
                  '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold ' + sc.badge + '">' + escHtml(sc.label) + '</span>' +
                  '<span class="text-sm font-bold text-ide-text">' + escHtml(ev.title) + '</span>' +
                '</div>' +
                '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-ide-blue/15 text-ide-blue">' + formatDaysBadge(item.days) + '</span>' +
              '</div>' +
              '<div class="text-xs text-ide-muted mt-1.5 flex flex-wrap gap-x-3 gap-y-1">' +
                '<span>📅 ' + escHtml(ev.date) + '</span>' +
                '<span>⏱️ ' + (ev.durationMinutes ? ev.durationMinutes + ' Min.' : 'k.A.') + '</span>' +
                '<span>📍 ' + escHtml(ev.location || 'On campus') + '</span>' +
                '<span>🧰 ' + escHtml(ev.permittedMaterials || 'k.A.') + '</span>' +
              '</div>' +
              '<div class="mt-2.5 h-1.5 rounded-full bg-ide-bg overflow-hidden">' +
                '<div class="h-full ' + sc.dot + '" style="width:' + pct + '%"></div>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
    }

    var upcoming = filteredEvents
      .map(function (ev) { return { ev: ev, days: diffDaysFromToday(ev.date) }; })
      .filter(function (x) { return x.days >= 0; })
      .sort(function (a, b) { return a.days - b.days; });

    var upcomingHtml = upcoming.length === 0
      ? '<div class="text-xs text-ide-muted py-4 text-center">Keine anstehenden Termine.</div>'
      : upcoming.slice(0, 14).map(function (item) {
          var ev = item.ev;
          var sc = getSubjectColor(ev.rawSubjectId || ev.subjectId, ev.type);
          var subj = subjectMap[ev.subjectId];
          return '<div data-cs-ev="' + escHtml(ev.id) + '" class="p-3 rounded-xl bg-ide-bg/50 border ' + sc.border + ' flex items-start justify-between gap-2 cursor-pointer hover:bg-ide-bg/80 transition">' +
            '<div class="min-w-0">' +
              '<div class="flex items-center gap-1.5 flex-wrap">' +
                '<span class="text-[10px] px-1.5 py-0.5 rounded font-semibold ' + sc.badge + '">' + escHtml(sc.label) + '</span>' +
                '<span class="text-[10px] px-1.5 py-0.5 rounded bg-ide-blue/15 text-ide-blue font-bold">' + formatDaysBadge(item.days) + '</span>' +
              '</div>' +
              '<div class="text-sm font-semibold text-ide-text mt-1 truncate">' + escHtml(ev.title) + '</div>' +
              '<div class="text-[11px] text-ide-muted mt-0.5">' +
                escHtml(ev.date) + (ev.time ? ' • ' + escHtml(ev.time) : '') +
                (subj ? ' • ' + escHtml(subj.name || subj.id) : '') +
              '</div>' +
            '</div>' +
            (!ev.isEmbedded ? (
              '<div class="flex gap-1 shrink-0">' +
                '<button type="button" data-cs-edit="' + escHtml(ev.id) + '" class="p-1 rounded hover:bg-ide-bg text-xs text-ide-muted hover:text-ide-text" title="Bearbeiten">✏️</button>' +
                '<button type="button" data-cs-del="' + escHtml(ev.id) + '" class="p-1 rounded hover:bg-ide-red/20 text-xs text-ide-muted hover:text-ide-red" title="Löschen">🗑️</button>' +
              '</div>'
            ) : '') +
          '</div>';
        }).join('');

    var editingEv = calState.editingEventId ? userEvents.find(function (e) { return e.id === calState.editingEventId; }) : null;
    var formHtml = '';
    if (calState.formOpen) {
      var fTitle = editingEv ? editingEv.title : '';
      var fType = editingEv ? editingEv.type : 'Testat';
      var fSubj = editingEv ? editingEv.subjectId : (subjects[0] ? subjects[0].id : '');
      var fDate = editingEv ? editingEv.date : (calState.formDate || today);
      var fTime = editingEv ? (editingEv.time || '') : '10:00';
      var fNote = editingEv ? (editingEv.note || '') : '';

      formHtml =
        '<div class="mb-5 p-4 rounded-2xl bg-[#0b0816] border border-ide-blue/50 shadow-xl">' +
          '<div class="flex items-center justify-between mb-3">' +
            '<h3 class="text-sm font-bold text-ide-text">' + (editingEv ? '✏️ Termin bearbeiten' : '➕ Neuen Termin eintragen') + '</h3>' +
            '<button type="button" id="cs-form-close" class="text-ide-muted hover:text-ide-text text-sm">✕</button>' +
          '</div>' +
          '<form id="cs-event-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<input id="cs-ev-title" type="text" required value="' + escHtml(fTitle) + '" placeholder="Titel (z.B. GDI Testat 1)" class="sm:col-span-2 min-w-0 w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
            '<select id="cs-ev-type" class="min-w-0 w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text">' +
              Object.keys(EVENT_TYPES).map(function (t) {
                return '<option value="' + t + '"' + (fType === t ? ' selected' : '') + '>' + t + '</option>';
              }).join('') +
            '</select>' +
            '<select id="cs-ev-subj" class="min-w-0 w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text">' +
              '<option value="">Allgemein</option>' +
              subjects.map(function (s) {
                return '<option value="' + escHtml(s.id) + '"' + (fSubj === s.id ? ' selected' : '') + '>' + escHtml(s.name || s.id) + '</option>';
              }).join('') +
            '</select>' +
            '<input id="cs-ev-date" type="date" required value="' + escHtml(fDate) + '" class="min-w-0 w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
            '<input id="cs-ev-time" type="time" value="' + escHtml(fTime) + '" class="min-w-0 w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
            '<input id="cs-ev-note" type="text" value="' + escHtml(fNote) + '" placeholder="Raum / Notiz (optional)" class="sm:col-span-2 min-w-0 w-full px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-sm text-ide-text" />' +
            '<div class="sm:col-span-2 flex justify-end gap-2">' +
              '<button type="button" id="cs-form-cancel" class="px-4 py-2 rounded-xl bg-ide-bg text-xs font-semibold text-ide-muted hover:text-ide-text">Abbrechen</button>' +
              '<button type="submit" class="px-4 py-2 rounded-xl bg-ide-blue hover:bg-blue-600 text-xs font-semibold text-white">Speichern</button>' +
            '</div>' +
          '</form>' +
        '</div>';
    }

    var viewBtnCls = function (v) {
      return 'px-3 py-1.5 rounded-xl text-xs font-semibold transition ' +
        (calState.view === v ? 'bg-ide-blue text-white' : 'bg-ide-bg text-ide-muted hover:text-ide-text border border-ide-border');
    };

    var typePillCls = function (t) {
      return 'px-2.5 py-1 rounded-full text-[11px] font-semibold transition border ' +
        (calState.typeFilter === t ? 'bg-ide-blue text-white border-ide-blue' : 'bg-ide-bg text-ide-muted hover:text-ide-text border-ide-border');
    };
    var subjPillCls = function (code) {
      return 'px-2 py-1 rounded-full text-[11px] font-semibold transition border ' +
        (calState.subjectFilter === code ? 'bg-ide-purple text-white border-ide-purple' : 'bg-ide-bg text-ide-muted hover:text-ide-text border-ide-border');
    };

    var sw = WS2627_DATASET.semesterWeeks || {};
    var tlPhases = [
      { label: 'VL-Block 1', range: '05.10.–18.12.', start: (sw.lectureBlocks && sw.lectureBlocks[0] && sw.lectureBlocks[0].startDate) || '2026-10-05', end: (sw.lectureBlocks && sw.lectureBlocks[0] && sw.lectureBlocks[0].endDate) || '2026-12-18' },
      { label: 'Weihnachtspause', range: '21.12.–01.01.', start: (sw.christmasBreak && sw.christmasBreak.startDate) || '2026-12-21', end: (sw.christmasBreak && sw.christmasBreak.endDate) || '2027-01-01' },
      { label: 'VL-Block 2', range: '04.01.–29.01.', start: (sw.lectureBlocks && sw.lectureBlocks[1] && sw.lectureBlocks[1].startDate) || '2027-01-04', end: (sw.lectureBlocks && sw.lectureBlocks[1] && sw.lectureBlocks[1].endDate) || '2027-01-29' },
      { label: 'FKU-Prüfungswochen', range: '01.02.–15.02.', start: '2027-02-01', end: '2027-02-15' }
    ];
    var timelineHtml =
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-2 rounded-xl bg-ide-surface border border-ide-border">' +
        tlPhases.map(function (ph) {
          var isActive = today >= ph.start && today <= ph.end;
          var isPast = today > ph.end;
          return '<div class="px-2.5 py-1.5 rounded-lg border text-[11px] ' +
            (isActive ? 'bg-ide-blue/15 border-ide-blue text-ide-text font-semibold' : (isPast ? 'bg-ide-bg/40 border-ide-border/50 text-ide-muted opacity-70' : 'bg-ide-bg/60 border-ide-border text-ide-muted')) + '">' +
            '<div class="flex items-center justify-between gap-1 truncate">' +
              '<span class="truncate">' + escHtml(ph.label) + '</span>' +
              (isActive ? '<span class="w-1.5 h-1.5 rounded-full bg-ide-blue shrink-0"></span>' : '') +
            '</div>' +
            '<div class="text-[10px] opacity-80">' + escHtml(ph.range) + '</div>' +
          '</div>';
        }).join('') +
      '</div>';

    container.innerHTML =
      '<div class="space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-3">' +
          '<div>' +
            '<h2 class="text-xl font-bold text-ide-text">📅 Klausur- & Testat-Kalender (WS 2026/27)</h2>' +
            '<p class="text-xs text-ide-muted">6 Prüfungen, 28 Fristen & 18 Lernmeilensteine (-28d, -14d, -3d) integriert</p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button type="button" id="cs-export-ics" class="px-3 py-2 rounded-xl bg-ide-bg hover:bg-ide-hover border border-ide-border text-ide-text text-xs font-semibold transition">📤 .ics Export</button>' +
            '<button type="button" id="cs-add-btn" class="px-3 py-2 rounded-xl bg-ide-blue hover:bg-blue-600 text-white text-xs font-semibold transition">+ Termin eintragen</button>' +
          '</div>' +
        '</div>' +
        timelineHtml +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<button type="button" data-cs-view="month" class="' + viewBtnCls('month') + '">Monatsansicht</button>' +
          '<button type="button" data-cs-view="week" class="' + viewBtnCls('week') + '">Wochenansicht</button>' +
          '<button type="button" data-cs-view="countdown" class="' + viewBtnCls('countdown') + '">Prüfungs-Countdown</button>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-1.5">' +
          '<button type="button" data-cs-filter-type="all" class="' + typePillCls('all') + '">Alle</button>' +
          '<button type="button" data-cs-filter-type="klausuren" class="' + typePillCls('klausuren') + '">Klausuren</button>' +
          '<button type="button" data-cs-filter-type="testate" class="' + typePillCls('testate') + '">Testate/Abgaben</button>' +
          '<button type="button" data-cs-filter-type="meilensteine" class="' + typePillCls('meilensteine') + '">Meilensteine</button>' +
          '<span class="mx-1 text-ide-border">|</span>' +
          ['9011', '9012', '9013', '9014', '9015', '9016'].map(function (code) {
            return '<button type="button" data-cs-filter-subj="' + code + '" class="' + subjPillCls(code) + '">' + escHtml(SUBJECT_COLORS[code].label) + '</button>';
          }).join('') +
        '</div>' +
        formHtml +
        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-5">' +
          '<div class="lg:col-span-2 bg-ide-surface border border-ide-border rounded-2xl p-3 sm:p-4">' +
            mainViewHtml +
          '</div>' +
          '<div class="bg-ide-surface border border-ide-border rounded-2xl p-3 sm:p-4">' +
            '<h3 class="text-sm font-bold text-ide-text mb-3">⏳ Nächste Termine</h3>' +
            '<div class="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">' + upcomingHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelectorAll('[data-cs-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        calState.view = btn.getAttribute('data-cs-view');
        renderCalendarView(containerId);
      });
    });
    container.querySelectorAll('[data-cs-filter-type]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        calState.typeFilter = btn.getAttribute('data-cs-filter-type') || 'all';
        renderCalendarView(containerId);
      });
    });
    container.querySelectorAll('[data-cs-filter-subj]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-cs-filter-subj');
        calState.subjectFilter = (calState.subjectFilter === code) ? 'all' : code;
        renderCalendarView(containerId);
      });
    });

    if (document.getElementById('cs-prev-m')) {
      document.getElementById('cs-prev-m').addEventListener('click', function () {
        calState.month -= 1;
        if (calState.month < 0) { calState.month = 11; calState.year -= 1; }
        renderCalendarView(containerId);
      });
      document.getElementById('cs-next-m').addEventListener('click', function () {
        calState.month += 1;
        if (calState.month > 11) { calState.month = 0; calState.year += 1; }
        renderCalendarView(containerId);
      });
      document.getElementById('cs-today-btn').addEventListener('click', function () {
        var now = new Date();
        calState.year = now.getFullYear();
        calState.month = now.getMonth();
        renderCalendarView(containerId);
      });
    }

    if (document.getElementById('cs-prev-w')) {
      document.getElementById('cs-prev-w').addEventListener('click', function () {
        calState.weekAnchor = shiftIsoDate(calState.weekAnchor || today, -7);
        renderCalendarView(containerId);
      });
      document.getElementById('cs-next-w').addEventListener('click', function () {
        calState.weekAnchor = shiftIsoDate(calState.weekAnchor || today, 7);
        renderCalendarView(containerId);
      });
      document.getElementById('cs-today-w').addEventListener('click', function () {
        calState.weekAnchor = todayIso();
        renderCalendarView(containerId);
      });
    }

    document.getElementById('cs-export-ics').addEventListener('click', function () {
      exportIcs();
    });

    document.getElementById('cs-add-btn').addEventListener('click', function () {
      calState.editingEventId = null;
      calState.formDate = todayIso();
      calState.formOpen = true;
      renderCalendarView(containerId);
    });

    container.querySelectorAll('[data-cs-ev]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        var evId = el.getAttribute('data-cs-ev');
        if (eventById[evId]) openEventDetailModal(eventById[evId], containerId);
      });
    });

    container.querySelectorAll('[data-cs-day]').forEach(function (el) {
      el.addEventListener('click', function () {
        calState.editingEventId = null;
        calState.formDate = el.getAttribute('data-cs-day');
        calState.formOpen = true;
        renderCalendarView(containerId);
      });
    });

    container.querySelectorAll('[data-cs-edit]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        calState.editingEventId = btn.getAttribute('data-cs-edit');
        calState.formOpen = true;
        renderCalendarView(containerId);
      });
    });

    container.querySelectorAll('[data-cs-del]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-cs-del');
        var next = userEvents.filter(function (ev) { return ev.id !== id; });
        saveProfileDataSafe({ calendarEvents: next });
        renderCalendarView(containerId);
      });
    });

    if (calState.formOpen) {
      var closeFn = function () {
        calState.formOpen = false;
        calState.editingEventId = null;
        renderCalendarView(containerId);
      };
      document.getElementById('cs-form-close').addEventListener('click', closeFn);
      document.getElementById('cs-form-cancel').addEventListener('click', closeFn);
      document.getElementById('cs-event-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var title = document.getElementById('cs-ev-title').value.trim();
        if (!title) return;
        var evObj = {
          id: calState.editingEventId || ('ev_' + Date.now().toString(36)),
          title: title,
          type: document.getElementById('cs-ev-type').value,
          subjectId: document.getElementById('cs-ev-subj').value,
          date: document.getElementById('cs-ev-date').value,
          time: document.getElementById('cs-ev-time').value,
          note: document.getElementById('cs-ev-note').value.trim()
        };
        var updated;
        if (calState.editingEventId) {
          updated = userEvents.map(function (item) { return item.id === calState.editingEventId ? evObj : item; });
        } else {
          updated = userEvents.concat([evObj]);
        }
        saveProfileDataSafe({ calendarEvents: updated });
        calState.formOpen = false;
        calState.editingEventId = null;
        renderCalendarView(containerId);
      });
    }
  }

  // --- B) STATS VIEW ---
  function computeStreak(activeDays) {
    if (!Array.isArray(activeDays) || activeDays.length === 0) return 0;
    var set = {};
    activeDays.forEach(function (d) { set[d] = true; });
    var streak = 0;
    var d = new Date();
    for (var i = 0; i < 365; i++) {
      var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (set[iso]) {
        streak++;
      } else if (i > 0) {
        break;
      }
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function computeRank(xp) {
    var safeXp = Math.max(0, Math.floor(Number(xp) || 0));
    var level = Math.floor(safeXp / 200) + 1;
    var min = (level - 1) * 200;
    var next = level * 200;
    var pct = Math.min(100, Math.round(((safeXp - min) / 200) * 100));
    return { title: 'Level ' + level, level: level, xp: safeXp, next: next, pct: pct };
  }

  function getStatusBadge(pct) {
    var val = Number(pct) || 0;
    if (val >= 85) return 'Klausurbereit';
    if (val >= 60) return 'Vertieft';
    if (val >= 25) return 'Grundlagen';
    return 'Einstieg';
  }

  function getUpcomingEvents(limit) {
    var max = limit === undefined ? 3 : Math.max(0, Number(limit) || 0);
    var data = getProfileDataSafe();
    var events = normalizeEvaEvents(Array.isArray(data.calendarEvents) ? data.calendarEvents : []);
    var subjects = getSubjectsSafe();
    return events
      .map(function (ev) { return { ev: ev, days: diffDaysFromToday(ev.date) }; })
      .filter(function (x) { return x.days >= 0; })
      .sort(function (a, b) {
        if (a.days !== b.days) return a.days - b.days;
        return String(a.ev.time || '').localeCompare(String(b.ev.time || ''));
      })
      .slice(0, max)
      .map(function (x) {
        return Object.assign({}, x.ev, { daysLeft: x.days });
      });
  }

  function isCardKnownSafe(val) {
    return val === 'known' || (val && typeof val === 'object' && (val.known || val.box >= 2));
  }

  function collectExamEntries(data) {
    var all = [];
    [data.examScores || {}, data.klausurScores || {}].forEach(function (map) {
      Object.keys(map).forEach(function (k) {
        var v = map[k];
        if (!v || typeof v !== 'object') return;
        var grade = v.bestGrade !== undefined ? v.bestGrade : v.grade;
        var score = v.bestScore !== undefined ? v.bestScore : (v.pct !== undefined ? v.pct : v.score);
        if (typeof grade === 'number' || typeof score === 'number') {
          var passed = Boolean(v.passed || (typeof grade === 'number' && grade <= 4.0) || (typeof score === 'number' && score >= 50));
          all.push({ grade: grade, score: score, passed: passed });
        }
      });
    });
    return all;
  }

  function getCoreMetrics() {
    var data = getProfileDataSafe();
    var stats = data.stats || {};
    var solved = Object.keys(data.solvedIds || {}).length;
    var fcProgress = data.fcProgress || {};
    var fcKeys = Object.keys(fcProgress);
    var knownCards = fcKeys.filter(function (k) { return isCardKnownSafe(fcProgress[k]); }).length;
    var exams = collectExamEntries(data);
    var passedExams = exams.filter(function (e) { return e.passed; }).length;
    var studyMins = Math.round((stats.totalStudySeconds || 0) / 60);

    var xp = solved * 20 + knownCards * 10 + passedExams * 40 + Math.floor(studyMins / 5) * 5;
    var rank = computeRank(xp);
    var streak = computeStreak(stats.activeDays || []);

    var scoreVals = exams.filter(function (e) { return typeof e.score === 'number'; }).map(function (e) { return e.score; });
    var avgExamScore = scoreVals.length > 0
      ? Math.round(scoreVals.reduce(function (a, b) { return a + b; }, 0) / scoreVals.length)
      : null;

    var flashcardHitRate = fcKeys.length > 0 ? Math.round((knownCards / fcKeys.length) * 100) : 0;

    return {
      level: rank.level,
      xp: rank.xp,
      nextXp: rank.next,
      pct: rank.pct,
      streak: streak,
      avgExamScore: avgExamScore,
      flashcardHitRate: flashcardHitRate
    };
  }

  function renderActivityGridHtml(weeks) {
    var numWeeks = Math.max(1, Number(weeks) || 8);
    var totalDays = numWeeks * 7;
    var data = getProfileDataSafe();
    var activeDays = (data.stats && Array.isArray(data.stats.activeDays)) ? data.stats.activeDays : [];
    var activeSet = {};
    activeDays.forEach(function (d) { activeSet[d] = true; });
    var streak = computeStreak(activeDays);

    var cells = [];
    var now = new Date();
    var activeInWindow = 0;
    for (var i = totalDays - 1; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var isActive = Boolean(activeSet[iso]);
      if (isActive) activeInWindow++;
      var isToday = i === 0;
      cells.push(
        '<div title="' + escHtml(iso + (isActive ? ' · Aktiv' : ' · Inaktiv')) + '" ' +
          'class="w-3.5 h-3.5 rounded-[3px] transition ' +
          (isActive ? 'bg-emerald-500 border border-emerald-400/50' : 'bg-[#1e2330] border border-white/5') +
          (isToday ? ' ring-1 ring-ide-blue' : '') + '"></div>'
      );
    }

    return (
      '<div class="space-y-2.5">' +
        '<div class="flex items-center justify-between text-xs">' +
          '<span class="text-ide-muted font-medium">Aktivität (' + numWeeks + ' Wochen · ' + activeInWindow + ' Tage)</span>' +
          '<span class="font-semibold text-emerald-400">Streak: ' + streak + ' ' + (streak === 1 ? 'Tag' : 'Tage') + '</span>' +
        '</div>' +
        '<div class="grid grid-rows-7 grid-flow-col gap-1 w-max">' +
          cells.join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderStatsView(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var data = getProfileDataSafe();
    var stats = data.stats || {};
    var subjects = getSubjectsSafe();
    var solvedIds = data.solvedIds || {};
    var totalSolved = Object.keys(solvedIds).length;
    var fcProgress = data.fcProgress || {};
    var isCardKnown = isCardKnownSafe;
    var knownCards = Object.keys(fcProgress).filter(function (k) { return isCardKnown(fcProgress[k]); }).length;

    var studyMins = Math.round((stats.totalStudySeconds || 0) / 60);
    var studyHrs = (studyMins / 60).toFixed(1);
    var streak = computeStreak(stats.activeDays || []);

    // Exam / Klausur scores
    var allScores = collectExamEntries(data);
    var passedExams = allScores.filter(function (s) { return s.passed; }).length;
    var xp = totalSolved * 20 + knownCards * 10 + passedExams * 40 + Math.floor(studyMins / 5) * 5;
    var rank = computeRank(xp);
    var avgGrade = '–';
    var passRate = '–';
    var bestScore = '–';
    if (allScores.length > 0) {
      var grades = allScores.filter(function (s) { return typeof s.grade === 'number'; }).map(function (s) { return s.grade; });
      if (grades.length > 0) {
        avgGrade = (grades.reduce(function (a, b) { return a + b; }, 0) / grades.length).toFixed(1);
      }
      var passedCount = allScores.filter(function (s) { return s.passed || (typeof s.grade === 'number' && s.grade <= 4.0) || (typeof s.score === 'number' && s.score >= 50); }).length;
      passRate = Math.round((passedCount / allScores.length) * 100) + '%';
      var pcts = allScores.filter(function (s) { return typeof s.score === 'number'; }).map(function (s) { return s.score; });
      if (pcts.length > 0) bestScore = Math.max.apply(null, pcts) + '%';
    }

    // Accuracy
    var mcTotal = (stats.mcCorrect || 0) + (stats.mcWrong || 0);
    var mcAcc = mcTotal > 0 ? Math.round((stats.mcCorrect / mcTotal) * 100) + '%' : '–';

    // Fun stats
    var coffees = Math.max(0, Math.round(studyMins / 45 + (stats.codeRuns || 0) * 0.15));
    var byHour = stats.solvedByHour || {};
    var nightSolved = 0, morningSolved = 0, peakHour = null, peakVal = 0;
    Object.keys(byHour).forEach(function (hStr) {
      var h = Number(hStr);
      var v = byHour[hStr] || 0;
      if (h >= 22 || h < 5) nightSolved += v;
      if (h >= 5 && h < 10) morningSolved += v;
      if (v > peakVal) { peakVal = v; peakHour = h; }
    });
    var chronoLabel = nightSolved > morningSolved ? '🦉 Nachteule' : (morningSolved > nightSolved ? '🌅 Frühaufsteher' : '⚖️ Allrounder');
    var calories = ((stats.javaCharsTyped || 0) * 0.002).toFixed(1);
    var jackSurvival = (stats.codeRuns || 0) > 0 ? Math.min(100, Math.round(((stats.javaPassed || 0) / Math.max(1, stats.codeRuns)) * 100)) + '%' : '100%';
    var estGrade = totalSolved >= 40 ? '1,3' : totalSolved >= 25 ? '1,7' : totalSolved >= 12 ? '2,3' : totalSolved >= 5 ? '3,0' : '4,0';

    // Personal Grades ("Meine Noten")
    var gradesList = Array.isArray(data.grades) ? data.grades.slice() : [];
    gradesList.sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
    var subjMap = {};
    subjects.forEach(function (s) { subjMap[s.id] = s; });

    var numericGrades = gradesList
      .map(function (g) { return parseFloat(String(g.grade || '').replace(',', '.')); })
      .filter(function (n) { return !isNaN(n) && n >= 1.0 && n <= 5.0; });
    var personalAvg = numericGrades.length > 0
      ? (numericGrades.reduce(function (a, b) { return a + b; }, 0) / numericGrades.length).toFixed(2).replace('.', ',')
      : null;

    var editingGrade = gradeState.editingId ? gradesList.find(function (g) { return g.id === gradeState.editingId; }) : null;
    var gradeOptions = ['1.0', '1.3', '1.7', '2.0', '2.3', '2.7', '3.0', '3.3', '3.7', '4.0', '5.0', 'Bestanden', 'Nicht bestanden', 'Offen'];
    var gradeFormHtml = '';
    if (gradeState.formOpen) {
      var gSubj = editingGrade ? editingGrade.subjectId : (subjects[0] ? subjects[0].id : '');
      var gTitle = editingGrade ? editingGrade.title : '';
      var gVal = editingGrade ? editingGrade.grade : '1.7';
      var gDate = editingGrade ? (editingGrade.date || todayIso()) : todayIso();
      var gNote = editingGrade ? (editingGrade.note || '') : '';

      gradeFormHtml =
        '<form id="cs-grade-form" class="mb-4 p-3.5 rounded-xl bg-ide-bg/70 border border-ide-blue/40 grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
          '<select id="cs-gr-subj" class="px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-text">' +
            subjects.map(function (s) {
              return '<option value="' + escHtml(s.id) + '"' + (gSubj === s.id ? ' selected' : '') + '>' + escHtml(s.shortName || s.name || s.id) + '</option>';
            }).join('') +
            '<option value=""' + (gSubj === '' ? ' selected' : '') + '>Allgemein</option>' +
          '</select>' +
          '<input id="cs-gr-title" type="text" required value="' + escHtml(gTitle) + '" placeholder="Leistung (z.B. Testat II, Klausur)" class="px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-text" />' +
          '<select id="cs-gr-grade" class="px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-text">' +
            gradeOptions.map(function (opt) {
              return '<option value="' + opt + '"' + (String(gVal) === opt ? ' selected' : '') + '>' + opt.replace('.', ',') + '</option>';
            }).join('') +
          '</select>' +
          '<input id="cs-gr-date" type="date" value="' + escHtml(gDate) + '" class="px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-text" />' +
          '<input id="cs-gr-note" type="text" value="' + escHtml(gNote) + '" placeholder="Punkte / Notiz (optional, z.B. 18/20 Pkt.)" class="sm:col-span-2 px-3 py-2 rounded-lg bg-ide-bg border border-ide-border text-xs text-ide-text" />' +
          '<div class="sm:col-span-2 flex justify-end gap-2">' +
            '<button type="button" id="cs-grade-cancel" class="px-3 py-1.5 rounded-lg bg-ide-surface text-xs text-ide-muted hover:text-ide-text">Abbrechen</button>' +
            '<button type="submit" class="px-3 py-1.5 rounded-lg bg-ide-blue hover:bg-blue-600 text-xs font-semibold text-white">Speichern</button>' +
          '</div>' +
        '</form>';
    }

    var gradesRowsHtml = gradesList.length === 0
      ? '<div class="text-xs text-ide-muted py-3 text-center">Noch keine Noten eingetragen. Klicke auf "+ Note eintragen".</div>'
      : '<div class="space-y-2">' + gradesList.map(function (g) {
          var subj = subjMap[g.subjectId];
          var subjLabel = subj ? (subj.shortName || subj.name || subj.id) : 'Allgemein';
          var num = parseFloat(String(g.grade || '').replace(',', '.'));
          var badgeCls = 'bg-ide-bg text-ide-muted border-ide-border';
          if (g.grade === 'Bestanden' || (!isNaN(num) && num <= 2.3)) {
            badgeCls = 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
          } else if (!isNaN(num) && num <= 4.0) {
            badgeCls = 'bg-ide-yellow/15 text-ide-yellow border-ide-yellow/30';
          } else if (g.grade === 'Nicht bestanden' || (!isNaN(num) && num > 4.0)) {
            badgeCls = 'bg-ide-red/15 text-ide-red border-ide-red/30';
          }
          return '<div class="p-3 rounded-xl bg-ide-bg/50 border border-ide-border flex items-center justify-between gap-3">' +
            '<div class="min-w-0">' +
              '<div class="flex items-center gap-2 flex-wrap">' +
                '<span class="text-[10px] px-2 py-0.5 rounded-md bg-ide-surface border border-ide-border font-semibold text-ide-text">' + escHtml(subjLabel) + '</span>' +
                '<span class="text-xs font-semibold text-ide-text truncate">' + escHtml(g.title) + '</span>' +
              '</div>' +
              '<div class="text-[11px] text-ide-muted mt-0.5">' +
                escHtml(g.date || '') + (g.note ? ' • ' + escHtml(g.note) : '') +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2 shrink-0">' +
              '<span class="px-2.5 py-1 rounded-lg border text-xs font-bold ' + badgeCls + '">' + escHtml(String(g.grade || '').replace('.', ',')) + '</span>' +
              '<button type="button" data-cs-grade-edit="' + escHtml(g.id) + '" class="p-1 rounded hover:bg-ide-surface text-xs text-ide-muted hover:text-ide-text" title="Bearbeiten">✏️</button>' +
              '<button type="button" data-cs-grade-del="' + escHtml(g.id) + '" class="p-1 rounded hover:bg-ide-red/20 text-xs text-ide-muted hover:text-ide-red" title="Löschen">🗑️</button>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>';

    // Subject matrix
    var lhData = (data.learnHub && typeof data.learnHub === 'object') ? data.learnHub : {};
    var lhChapters = (lhData.chapterStatus && typeof lhData.chapterStatus === 'object') ? lhData.chapterStatus : {};
    var lhConcepts = (lhData.readConcepts && typeof lhData.readConcepts === 'object') ? lhData.readConcepts : {};
    var lhExamples = (lhData.completedExamples && typeof lhData.completedExamples === 'object') ? lhData.completedExamples : {};
    var examBySubj = {};
    (WS2627_DATASET.exams || []).forEach(function (ex) {
      var mapped = CODE_TO_SUBJECT[ex.subjectId] || ex.subjectId;
      examBySubj[mapped] = ex;
    });

    var subjectRows = subjects.map(function (s) {
      var exList = typeof s.getExercises === 'function' ? (s.getExercises() || []) : (Array.isArray(s.exercises) ? s.exercises : []);
      var fcList = typeof s.getFlashcards === 'function' ? (s.getFlashcards() || []) : (Array.isArray(s.flashcards) ? s.flashcards : []);
      var sSolved = exList.filter(function (ex) { return solvedIds[ex.id]; }).length;
      var sTotal = exList.length || 1;
      var sPct = Math.round((sSolved / sTotal) * 100);
      var fKnown = fcList.filter(function (fc) { return isCardKnown(fcProgress[fc.id]); }).length;
      var fTotal = fcList.length || 1;
      var fPct = Math.round((fKnown / fTotal) * 100);

      // LearnHub mastery (0-100%)
      var subjPrefix = s.id + ':';
      var chKeys = Object.keys(lhChapters).filter(function (k) { return k.indexOf(subjPrefix) === 0 || k.indexOf(s.id + '_') === 0 || k === s.id; });
      var chMastered = chKeys.filter(function (k) { return lhChapters[k] === 'mastered' || lhChapters[k] === 'done' || lhChapters[k] === true; }).length;
      var conceptCount = Object.keys(lhConcepts).filter(function (k) { return (k.indexOf(subjPrefix) === 0 || k.indexOf(s.id + '_') === 0) && lhConcepts[k]; }).length;
      var exampleCount = Object.keys(lhExamples).filter(function (k) { return (k.indexOf(subjPrefix) === 0 || k.indexOf(s.id + '_') === 0) && lhExamples[k]; }).length;
      var lhPct = chKeys.length > 0
        ? Math.min(100, Math.round((chMastered / chKeys.length) * 100))
        : Math.min(100, (conceptCount + exampleCount) * 10);

      var readiness = Math.max(0, Math.min(100, Math.round(sPct * 0.4 + lhPct * 0.35 + fPct * 0.25)));
      var readinessColor = readiness >= 75 ? 'text-ide-green bg-ide-green/15' : (readiness >= 40 ? 'text-ide-yellow bg-ide-yellow/15' : 'text-ide-red bg-ide-red/15');
      var examInfo = examBySubj[s.id];
      var daysLeft = examInfo ? diffDaysFromToday(examInfo.date) : null;
      var daysBadge = daysLeft !== null ? formatDaysBadge(daysLeft) : '';

      return '<div class="p-3 rounded-xl bg-ide-bg/60 border border-ide-border space-y-2">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 text-xs">' +
          '<span class="font-semibold text-ide-text">' + escHtml((s.icon ? s.icon + ' ' : '') + (s.shortName || s.name || s.id)) + '</span>' +
          '<div class="flex items-center gap-1.5">' +
            (daysBadge ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-ide-blue/15 text-ide-blue font-semibold">' + escHtml(daysBadge) + '</span>' : '') +
            '<span class="text-[10px] px-1.5 py-0.5 rounded font-bold ' + readinessColor + '">Readiness ' + readiness + '%</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center justify-between text-[11px] text-ide-muted">' +
          '<span>📝 Aufgaben</span>' +
          '<span>' + sSolved + '/' + exList.length + ' (' + sPct + '%)</span>' +
        '</div>' +
        '<div class="w-full h-1.5 rounded-full bg-ide-bg overflow-hidden">' +
          '<div class="h-full bg-ide-blue rounded-full transition-all" style="width:' + sPct + '%"></div>' +
        '</div>' +
        '<div class="flex items-center justify-between text-[11px] text-ide-muted">' +
          '<span>🧠 LearnHub</span>' +
          '<span>' + lhPct + '%</span>' +
        '</div>' +
        '<div class="w-full h-1.5 rounded-full bg-ide-bg overflow-hidden">' +
          '<div class="h-full bg-ide-cyan rounded-full transition-all" style="width:' + lhPct + '%"></div>' +
        '</div>' +
        '<div class="flex items-center justify-between text-[11px] text-ide-muted">' +
          '<span>🃏 Karten</span>' +
          '<span>' + fKnown + '/' + fcList.length + ' (' + fPct + '%)</span>' +
        '</div>' +
        '<div class="w-full h-1.5 rounded-full bg-ide-bg overflow-hidden">' +
          '<div class="h-full bg-ide-purple rounded-full transition-all" style="width:' + fPct + '%"></div>' +
        '</div>' +
        '<div class="pt-1 flex justify-end">' +
          '<button type="button" data-cs-learn-subj="' + escHtml(s.id) + '" class="px-2.5 py-1 rounded-lg bg-ide-blue/15 hover:bg-ide-blue/25 text-ide-blue text-[11px] font-semibold transition">Gezielt lernen →</button>' +
        '</div>' +
      '</div>';
    }).join('');

    // Achievements
    var badges = [
      { icon: '👣', name: 'Erster Schritt', desc: '1. Aufgabe gelöst', ok: totalSolved >= 1 },
      { icon: '🔟', name: '10 Aufgaben', desc: '10 Aufgaben gelöst', ok: totalSolved >= 10 },
      { icon: '🏅', name: '50 Aufgaben', desc: '50 Aufgaben gelöst', ok: totalSolved >= 50 },
      { icon: '🌟', name: '1,0-Streber', desc: 'Ø Note 1,0–1,3', ok: avgGrade !== '–' && Number(avgGrade) <= 1.3 },
      { icon: '🦉', name: 'Nachteule', desc: 'Nach 22 Uhr gelernt', ok: nightSolved > 0 },
      { icon: '🌅', name: 'Frühaufsteher', desc: 'Vor 8 Uhr gelernt', ok: (byHour['5'] || 0) + (byHour['6'] || 0) + (byHour['7'] || 0) > 0 },
      { icon: '🔥', name: '3-Tage-Streak', desc: '3 Tage am Stück aktiv', ok: streak >= 3 },
      { icon: '🧭', name: '6-Fächer-Allrounder', desc: 'In allen Fächern aktiv', ok: subjects.length > 0 && subjects.every(function (s) { var exList = typeof s.getExercises === 'function' ? (s.getExercises() || []) : (s.exercises || []); return exList.some(function (ex) { return solvedIds[ex.id]; }); }) },
      { icon: '🃏', name: 'Karten-Champion', desc: '20+ Lernkarten gewusst', ok: knownCards >= 20 },
      { icon: '☕', name: 'Kaffee-Junkie', desc: '5+ Tassen Kaffee', ok: coffees >= 5 },
      { icon: '💻', name: 'Java-Architekt', desc: '500+ Java-Zeichen', ok: (stats.javaCharsTyped || 0) >= 500 },
      { icon: '📅', name: 'Terminplaner', desc: 'Termin eingetragen', ok: (data.calendarEvents || []).length > 0 }
    ];

    container.innerHTML =
      '<div class="space-y-6">' +
        // Hero Rank Card
        '<div class="p-5 rounded-2xl bg-gradient-to-br from-ide-blue/20 via-ide-surface to-ide-purple/20 border border-ide-border shadow-lg">' +
          '<div class="flex flex-wrap items-center justify-between gap-4">' +
            '<div>' +
              '<div class="text-xs uppercase tracking-wider text-ide-blue font-bold">Lernstand</div>' +
              '<h2 id="cs-rank-trigger" class="text-2xl font-extrabold text-ide-text mt-0.5 cursor-pointer select-none">' + escHtml(rank.title) + '</h2>' +
              '<div class="text-xs text-ide-muted mt-1">' + rank.xp + ' XP • Nächstes Level bei ' + rank.next + ' XP</div>' +
            '</div>' +
            '<div class="flex gap-4 text-center">' +
              '<div class="px-3 py-2 rounded-xl bg-ide-bg/70 border border-ide-border">' +
                '<div class="text-lg font-bold text-ide-yellow">🔥 ' + streak + '</div>' +
                '<div class="text-[10px] text-ide-muted">Tage-Streak</div>' +
              '</div>' +
              '<div class="px-3 py-2 rounded-xl bg-ide-bg/70 border border-ide-border">' +
                '<div class="text-lg font-bold text-ide-green">⏱️ ' + studyHrs + 'h</div>' +
                '<div class="text-[10px] text-ide-muted">Lernzeit</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="w-full h-2.5 rounded-full bg-ide-bg mt-4 overflow-hidden">' +
            '<div class="h-full bg-gradient-to-r from-ide-blue to-ide-purple rounded-full transition-all" style="width:' + rank.pct + '%"></div>' +
          '</div>' +
        '</div>' +

        // Academic KPIs
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' +
          '<div class="p-3.5 rounded-xl bg-ide-surface border border-ide-border"><div class="text-xs text-ide-muted">Gelöste Aufgaben</div><div class="text-xl font-bold text-ide-text mt-1">' + totalSolved + '</div></div>' +
          '<div class="p-3.5 rounded-xl bg-ide-surface border border-ide-border"><div class="text-xs text-ide-muted">Gewusste Karten</div><div class="text-xl font-bold text-ide-text mt-1">' + knownCards + '</div></div>' +
          '<div class="p-3.5 rounded-xl bg-ide-surface border border-ide-border"><div class="text-xs text-ide-muted">Ø Note / Beste</div><div class="text-xl font-bold text-ide-text mt-1">' + avgGrade + ' <span class="text-xs text-ide-muted">/ ' + bestScore + '</span></div></div>' +
          '<div class="p-3.5 rounded-xl bg-ide-surface border border-ide-border"><div class="text-xs text-ide-muted">MC-Genauigkeit</div><div class="text-xl font-bold text-ide-text mt-1">' + mcAcc + ' <span class="text-xs text-ide-muted">(' + passRate + ' Best.)</span></div></div>' +
        '</div>' +

        // Personal Grades ("Meine Noten")
        '<div class="bg-ide-surface border border-ide-border rounded-2xl p-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
            '<div class="flex items-center gap-2.5">' +
              '<h3 class="text-sm font-bold text-ide-text">🎓 Meine Noten</h3>' +
              '<span class="text-[11px] px-2 py-0.5 rounded-full bg-ide-blue/15 text-ide-blue font-semibold">' +
                (personalAvg ? 'Ø Note: ' + personalAvg : 'Noch keine Noten') +
              '</span>' +
            '</div>' +
            '<button type="button" id="cs-grade-add-btn" class="px-3 py-1.5 rounded-xl bg-ide-blue hover:bg-blue-600 text-white text-xs font-semibold transition">+ Note eintragen</button>' +
          '</div>' +
          gradeFormHtml +
          gradesRowsHtml +
        '</div>' +

        // Subject Matrix
        '<div class="bg-ide-surface border border-ide-border rounded-2xl p-4">' +
          '<h3 class="text-sm font-bold text-ide-text mb-3">📚 Fortschritt nach Fach</h3>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + (subjectRows || '<div class="text-xs text-ide-muted">Keine Fächer geladen.</div>') + '</div>' +
        '</div>' +

        // Fun Stats Grid
        '<div id="cs-fun-stats-card" class="' + (funStatsUnlocked ? '' : 'hidden ') + 'bg-ide-surface border border-ide-border rounded-2xl p-4">' +
          '<h3 class="text-sm font-bold text-ide-text mb-3">🎉 Spaß-Werte & Fun Stats</h3>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' +
            '<div class="p-3 rounded-xl bg-ide-bg/40 border border-ide-border"><div class="text-xs text-ide-muted">☕ Geschätzter Kaffee-Bedarf</div><div class="text-lg font-bold text-ide-text mt-1">' + coffees + ' Tassen</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg/40 border border-ide-border"><div class="text-xs text-ide-muted">Chronotyp-Index</div><div class="text-lg font-bold text-ide-text mt-1">' + chronoLabel + (peakHour !== null ? ' (' + peakHour + ' Uhr)' : '') + '</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg/40 border border-ide-border"><div class="text-xs text-ide-muted">; Semikolons & Kalorien</div><div class="text-lg font-bold text-ide-text mt-1">' + (stats.semicolonsTyped || 0) + ' ; • ' + calories + ' kcal</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg/40 border border-ide-border"><div class="text-xs text-ide-muted">🤖 JACK-Überlebensrate</div><div class="text-lg font-bold text-ide-text mt-1">' + jackSurvival + '</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg/40 border border-ide-border"><div class="text-xs text-ide-muted">🔮 Schätz-Note heute</div><div class="text-lg font-bold text-ide-green mt-1">' + estGrade + '</div></div>' +
            '<div class="p-3 rounded-xl bg-ide-bg/40 border border-ide-border"><div class="text-xs text-ide-muted">⌨️ Java-Zeichen getippt</div><div class="text-lg font-bold text-ide-text mt-1">' + (stats.javaCharsTyped || 0) + '</div></div>' +
          '</div>' +
        '</div>' +

        // Achievements
        '<div class="bg-ide-surface border border-ide-border rounded-2xl p-4">' +
          '<h3 class="text-sm font-bold text-ide-text mb-3">🏆 Trophäen (' + badges.filter(function (b) { return b.ok; }).length + ' / ' + badges.length + ')</h3>' +
          '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">' +
            badges.map(function (b) {
              return '<div class="p-3 rounded-xl border transition ' + (b.ok ? 'bg-ide-blue/10 border-ide-blue/40' : 'bg-ide-bg/20 border-ide-border opacity-45 grayscale') + '">' +
                '<div class="text-2xl mb-1">' + b.icon + '</div>' +
                '<div class="text-xs font-bold text-ide-text">' + escHtml(b.name) + '</div>' +
                '<div class="text-[10px] text-ide-muted mt-0.5">' + escHtml(b.desc) + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';

    // Personal Grades events
    var gradeAddBtn = document.getElementById('cs-grade-add-btn');
    if (gradeAddBtn) {
      gradeAddBtn.addEventListener('click', function () {
        gradeState.editingId = null;
        gradeState.formOpen = !gradeState.formOpen;
        renderStatsView(containerId);
      });
    }
    var gradeCancelBtn = document.getElementById('cs-grade-cancel');
    if (gradeCancelBtn) {
      gradeCancelBtn.addEventListener('click', function () {
        gradeState.formOpen = false;
        gradeState.editingId = null;
        renderStatsView(containerId);
      });
    }
    var gradeForm = document.getElementById('cs-grade-form');
    if (gradeForm) {
      gradeForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var title = document.getElementById('cs-gr-title').value.trim();
        if (!title) return;
        var entry = {
          id: gradeState.editingId || ('gr_' + Date.now().toString(36)),
          subjectId: document.getElementById('cs-gr-subj').value,
          title: title,
          grade: document.getElementById('cs-gr-grade').value,
          date: document.getElementById('cs-gr-date').value,
          note: document.getElementById('cs-gr-note').value.trim()
        };
        var current = Array.isArray(data.grades) ? data.grades.slice() : [];
        var updated = gradeState.editingId
          ? current.map(function (item) { return item.id === gradeState.editingId ? entry : item; })
          : current.concat([entry]);
        saveProfileDataSafe({ grades: updated });
        gradeState.formOpen = false;
        gradeState.editingId = null;
        renderStatsView(containerId);
      });
    }
    container.querySelectorAll('[data-cs-grade-edit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        gradeState.editingId = btn.getAttribute('data-cs-grade-edit');
        gradeState.formOpen = true;
        renderStatsView(containerId);
      });
    });
    container.querySelectorAll('[data-cs-grade-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-cs-grade-del');
        var current = Array.isArray(data.grades) ? data.grades : [];
        saveProfileDataSafe({ grades: current.filter(function (g) { return g.id !== id; }) });
        renderStatsView(containerId);
      });
    });

    container.querySelectorAll('[data-cs-learn-subj]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sid = btn.getAttribute('data-cs-learn-subj');
        if (sid) openSubjectForEvent(sid);
      });
    });

    var rankEl = document.getElementById('cs-rank-trigger');
    if (rankEl) {
      rankEl.addEventListener('click', function () {
        if (funStatsUnlocked) return;
        rankSecretClicks++;
        if (rankSecretClicks >= 15) {
          funStatsUnlocked = true;
          var card = document.getElementById('cs-fun-stats-card');
          if (card) card.classList.remove('hidden');
          if (typeof global.showToast === 'function') {
            global.showToast('🎉 Secret freigeschaltet: Spaß-Stats!', 'success');
          }
        }
      });
    }
  }

  global.CalendarStats = {
    renderCalendarView: renderCalendarView,
    renderStatsView: renderStatsView,
    getNextEventSummary: getNextEventSummary,
    getCoreMetrics: getCoreMetrics,
    renderActivityGridHtml: renderActivityGridHtml,
    getUpcomingEvents: getUpcomingEvents,
    getStatusBadge: getStatusBadge,
    exportIcs: exportIcs,
    renderDashboardCountdownHtml: renderDashboardCountdownHtml
  };
})(window);
