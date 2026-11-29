/* =========================================================================
   SUBJECTS/SOOP/PROBE-TESTATE.JS — 4 TESTATE x 10 PROBE-TESTATE (40 TOTAL)
   ========================================================================= */

const TESTAT_GROUPS = [
  { id: 'testat1', number: 1, title: 'Testat 1', subtitle: 'Scanner, Formeln & if/else', icon: '1️⃣' },
  { id: 'testat2', number: 2, title: 'Testat 2', subtitle: 'Pyramiden, Ziffern, Buchstaben & Palindrom', icon: '2️⃣' },
  { id: 'testat3', number: 3, title: 'Testat 3', subtitle: '1D/2D-Arrays & Rekursion', icon: '3️⃣' },
  { id: 'testat4', number: 4, title: 'Testat 4', subtitle: 'OOP, Vererbung & Objekt-Arrays', icon: '4️⃣' },
];

function buildProbeTestateByGroup() {
  const byGroup = { testat1: [], testat2: [], testat3: [], testat4: [] };

  const difficultyPattern = [
    { num: 1, difficulty: 'Leicht', diffColor: 'green', label: 'Grundlagen-Check A' },
    { num: 2, difficulty: 'Leicht', diffColor: 'green', label: 'Grundlagen-Check B' },
    { num: 3, difficulty: 'Mittel', diffColor: 'yellow', label: 'Standard-Simulation A' },
    { num: 4, difficulty: 'Mittel', diffColor: 'yellow', label: 'Standard-Simulation B' },
    { num: 5, difficulty: 'Mittel', diffColor: 'yellow', label: 'Standard-Simulation C' },
    { num: 6, difficulty: 'Mittel', diffColor: 'yellow', label: 'Standard-Simulation D' },
    { num: 7, difficulty: 'Schwer', diffColor: 'red', label: 'Härtetest A' },
    { num: 8, difficulty: 'Schwer', diffColor: 'red', label: 'Härtetest B' },
    { num: 9, difficulty: 'Schwer', diffColor: 'red', label: 'Prüfungs-Drill' },
    { num: 10, difficulty: 'Schwer', diffColor: 'red', label: 'Endboss-Simulation' },
  ];

  function pick4(section, indices, examNum) {
    const pool = EXERCISES.filter(e => e.section === section);
    return indices.map((idx, pos) => {
      const src = pool[idx % pool.length];
      return {
        ...src,
        id: `${section}-pt${examNum}-${idx}-${pos}`,
        className: src.mode === 'harness' ? src.className : `Aufgabe0${pos + 1}`
      };
    });
  }

  const t1Sets = [
    [0, 2, 14, 19], [1, 3, 15, 18], [4, 6, 20, 22], [5, 7, 21, 24], [8, 10, 23, 26],
    [9, 11, 25, 28], [29, 31, 32, 33], [30, 32, 34, 36], [31, 33, 35, 38], [34, 35, 37, 39]
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat1.push({
      id: `t1-exam-${p.num}`, groupId: 'testat1', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 20,
      description: `Testat-1-Simulation #${p.num} (${p.difficulty}): 4 Aufgaben zu Formeln, Umrechnungen & if/else.`,
      tasks: pick4('testat1', t1Sets[i], p.num),
    });
  });

  const t2Sets = [
    [0, 10, 20, 30], [1, 11, 21, 31], [2, 12, 22, 32], [3, 13, 23, 33], [4, 14, 24, 34],
    [5, 15, 25, 35], [6, 16, 26, 36], [7, 17, 27, 37], [8, 18, 28, 38], [9, 19, 29, 39]
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat2.push({
      id: `t2-exam-${p.num}`, groupId: 'testat2', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 20,
      description: `Testat-2-Simulation #${p.num} (${p.difficulty}): Pyramide · Ziffern · Buchstaben · Palindrom.`,
      tasks: pick4('testat2', t2Sets[i], p.num),
    });
  });

  const t3Sets = [
    [0, 4, 20, 30], [1, 5, 21, 31], [2, 6, 22, 32], [3, 7, 23, 33], [8, 12, 24, 34],
    [9, 13, 25, 35], [14, 16, 26, 36], [15, 17, 27, 37], [18, 24, 28, 38], [19, 26, 29, 39]
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat3.push({
      id: `t3-exam-${p.num}`, groupId: 'testat3', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 20,
      description: `Testat-3-Simulation #${p.num} (${p.difficulty}): 1D-Arrays, 2D-Matrizen & Rekursion.`,
      tasks: pick4('testat3', t3Sets[i], p.num),
    });
  });

  const t4Sets = [
    [0, 1, 2, 3], [0, 2, 10, 11], [1, 3, 12, 13], [4, 5, 6, 14], [4, 6, 15, 16],
    [5, 7, 17, 18], [5, 7, 8, 9], [6, 8, 9, 24], [7, 8, 28, 32], [7, 8, 9, 35]
  ];
  difficultyPattern.forEach((p, i) => {
    byGroup.testat4.push({
      id: `t4-exam-${p.num}`, groupId: 'testat4', number: p.num, title: p.label,
      difficulty: p.difficulty, diffColor: p.diffColor, timeMinutes: 20,
      description: `Testat-4-Simulation #${p.num} (${p.difficulty}): Klassen, Konstruktoren, Vererbung & Objekt-Arrays.`,
      tasks: pick4('testat4', t4Sets[i], p.num),
    });
  });

  return byGroup;
}

const PROBE_TESTATE = buildProbeTestateByGroup();
