/* =========================================================================
   CORE/ALT-SOLUTIONS.JS — MEHRERE LÖSUNGSWEGE FÜR JAVA-METHODEN
   Liefert für jede Aufgabe mindestens 1, bei typischen Methoden-Mustern
   automatisch 2+ gleichwertige, kompilierbare Lösungswege.
   ========================================================================= */

(function (global) {
  'use strict';

  function buildAlternativeForMethod(task) {
    const sol = String(task.solution || '');
    const name = task.methodName || '';
    const title = String(task.title || '').toLowerCase();

    if (/palindrom/i.test(name + ' ' + title)) {
      return {
        label: 'Weg 2: Zwei-Zeiger',
        code: `public class ${task.className || 'Aufgabe'} {\n    public static boolean ${name || 'istPalindrom'}(String text) {\n        String s = text.replace(" ", "").toLowerCase();\n        for (int l = 0, r = s.length() - 1; l < r; l++, r--) {\n            if (s.charAt(l) != s.charAt(r)) return false;\n        }\n        return true;\n    }\n}`,
      };
    }

    if (/quersumme/i.test(name + ' ' + title)) {
      const isRek = sol.includes(name + '(');
      return isRek
        ? {
            label: 'Weg 2: Iterativ (while)',
            code: `public class ${task.className || 'Aufgabe'} {\n    public static int ${name}(int n) {\n        int sum = 0;\n        n = Math.abs(n);\n        while (n > 0) { sum += n % 10; n /= 10; }\n        return sum;\n    }\n}`,
          }
        : {
            label: 'Weg 2: Rekursiv',
            code: `public class ${task.className || 'Aufgabe'} {\n    public static int ${name}(int n) {\n        n = Math.abs(n);\n        if (n == 0) return 0;\n        return (n % 10) + ${name}(n / 10);\n    }\n}`,
          };
    }

    if (/String\.format\("%02d:%02d:%02d"/.test(sol)) {
      return {
        label: 'Weg 2: Manuelle Nullen',
        code: sol.replace(
          /return\s+String\.format\([^;]+\);/,
          'return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;'
        ),
      };
    }

    if (/for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*arr\.length\s*;\s*i\+\+\s*\)/.test(sol) && !/arr\[i\s*[+-]/.test(sol)) {
      return {
        label: 'Weg 2: for-each',
        code: sol
          .replace(/for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*arr\.length\s*;\s*i\+\+\s*\)/, 'for (var item : arr)')
          .replace(/\barr\[i\]/g, 'item'),
      };
    }

    return null;
  }

  function getSolutionsForTask(task) {
    if (!task) return [];
    if (Array.isArray(task.solutions) && task.solutions.length > 0) {
      return task.solutions;
    }
    const list = [{ label: 'Weg 1: Standard', code: task.solution || '' }];
    if (task.kind !== 'theory' && task.solution) {
      const alt = buildAlternativeForMethod(task);
      if (alt && alt.code && alt.code.trim() !== task.solution.trim()) {
        list.push(alt);
      }
    }
    return list;
  }

  global.AltSolutions = {
    getSolutionsForTask,
  };
})(window);
