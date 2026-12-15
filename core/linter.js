/* =========================================================================
   CORE/LINTER.JS — LIVE JAVA-DIAGNOSTIK (ROTE FEHLER & GELBE WARNUNGEN)
   Prüft live während der Eingabe wie VS Code / Eclipse:
   - Rot (Error): Fehlende/nicht passende Klammern, offene Strings/Chars,
     fehlende Semikolons, Zuweisung '=' in if-Bedingung, JACK-2-Blocker
     (package-Deklaration, Java->8-Features, System.exit).
   - Gelb (Warning): String-Vergleich mit ==/!=, doppelter Scanner,
     offener Scanner, ArrayList-Verbot, Integer-Division in double,
     leere if/for-Zeile mit Semikolon, Umlaute (Encoding-Risiko).
   ========================================================================= */

const JavaLinter = (function () {
  function stripLineCommentAndStrings(line) {
    let out = '';
    let inStr = false, inChar = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (!inStr && !inChar && c === '/' && line[i + 1] === '/') break;
      if (!inChar && c === '"' && line[i - 1] !== '\\') { inStr = !inStr; out += '"'; continue; }
      if (!inStr && c === "'" && line[i - 1] !== '\\') { inChar = !inChar; out += "'"; continue; }
      out += (inStr || inChar) ? ' ' : c;
    }
    return { clean: out, unclosedStr: inStr, unclosedChar: inChar };
  }

  function analyze(code, task = null) {
    const diagnostics = [];
    const lines = code.split('\n');
    const stack = [];
    const openToClose = { '(': ')', '{': '}', '[': ']' };
    const closeToOpen = { ')': '(', '}': '{', ']': '[' };

    let inBlockComment = false;
    let scannerCreations = 0;
    let hasScannerClose = /\.close\s*\(\s*\)/.test(code);
    const stringVars = new Set();
    const charVars = new Set();

    // Pre-scan String and char variable/parameter names
    const strDeclRe = /\bString\s+([a-zA-Z_][A-Za-z0-9_]*)\b/g;
    let sm;
    while ((sm = strDeclRe.exec(code)) !== null) stringVars.add(sm[1]);

    const charDeclRe = /\bchar\s+([a-zA-Z_][A-Za-z0-9_]*)\b/g;
    let cm;
    while ((cm = charDeclRe.exec(code)) !== null) charVars.add(cm[1]);

    let pendingScannerNewline = false;
    let inNonVoidMethod = false;
    let methodBraceDepth = 0;

    for (let idx = 0; idx < lines.length; idx++) {
      const lineNo = idx + 1;
      const rawLine = lines[idx];
      let line = rawLine;

      // 0. Umlauts / ß encoding risk on JACK 2 (Windows Cp1252 vs. Linux UTF-8) (YELLOW)
      if (/[äöüÄÖÜß]/.test(rawLine)) {
        diagnostics.push({
          line: lineNo,
          severity: 'warning',
          message: 'JACK-2-Encoding-Risiko: Umlaute (ä, ö, ü, ß) im Code/Kommentar vermeiden (Windows Cp1252 vs. Linux UTF-8) — besser ae/oe/ue/ss nutzen.',
        });
      }

      // Handle /* ... */ block comments
      if (inBlockComment) {
        const endIdx = line.indexOf('*/');
        if (endIdx === -1) continue;
        line = line.slice(endIdx + 2);
        inBlockComment = false;
      }
      while (line.includes('/*')) {
        const start = line.indexOf('/*');
        const end = line.indexOf('*/', start + 2);
        if (end === -1) {
          line = line.slice(0, start);
          inBlockComment = true;
          break;
        }
        line = line.slice(0, start) + ' ' + line.slice(end + 2);
      }

      const { clean, unclosedStr, unclosedChar } = stripLineCommentAndStrings(line);
      const trimmed = clean.trim();

      // 1. Unclosed String / Char (RED)
      if (unclosedStr) {
        diagnostics.push({ line: lineNo, severity: 'error', message: 'Nicht geschlossenes String-Literal (").' });
      }
      if (unclosedChar) {
        diagnostics.push({ line: lineNo, severity: 'error', message: "Nicht geschlossenes Zeichen-Literal (')." });
      }

      // 2. Bracket matching (RED)
      for (let cIdx = 0; cIdx < clean.length; cIdx++) {
        const ch = clean[cIdx];
        if (openToClose[ch]) {
          stack.push({ ch, line: lineNo });
        } else if (closeToOpen[ch]) {
          if (stack.length === 0) {
            diagnostics.push({ line: lineNo, severity: 'error', message: `Unerwartete schließende Klammer '${ch}' ohne öffnende '${closeToOpen[ch]}'.` });
          } else {
            const top = stack[stack.length - 1];
            if (top.ch === closeToOpen[ch]) {
              stack.pop();
            } else {
              diagnostics.push({ line: lineNo, severity: 'error', message: `Klammer-Konflikt: Erwartet '${openToClose[top.ch]}' (geöffnet in Zeile ${top.line}), gefunden '${ch}'.` });
              stack.pop();
            }
          }
        }
      }

      if (!trimmed) continue;

      // 3. Missing semicolon heuristic (RED)
      const isControlHeader = /^(?:if|else\s+if|for|while|switch|try|catch|finally|do|else)\b/.test(trimmed);
      const isDeclHeader = /^(?:public|private|protected|class|abstract|@)/.test(trimmed) && !trimmed.includes('=') && !trimmed.startsWith('return');
      const endsOk = /[;{},:(\\]$/.test(trimmed) || /(\|\||&&|\+|-|\*|\/|\?)$/.test(trimmed);
      const nextTrimmed = (lines[idx + 1] || '').trim();
      const nextStartsBrace = nextTrimmed.startsWith('{') || nextTrimmed.startsWith('.') || nextTrimmed.startsWith('+') || nextTrimmed.startsWith('?') || nextTrimmed.startsWith(':');
      if (!endsOk && !isControlHeader && !isDeclHeader && !nextStartsBrace && !unclosedStr && !unclosedChar) {
        // Check obvious statement lines (assignments, returns, calls, imports, break, continue, var decls)
        if (/^(return|import|package|break|continue|throw|System\.|int |double |boolean |char |long |String |Scanner |[\w.]+\s*\(|[\w.\[\]]+\s*[+\-*/]?=)/.test(trimmed)) {
          diagnostics.push({ line: lineNo, severity: 'error', message: 'Fehlendes Semikolon (;) am Zeilenende vermutet.' });
        }
      }

      // 4. Accidental assignment `=` in if/while condition (RED)
      const condMatch = clean.match(/\b(?:if|while)\s*\(([^)]+)\)/);
      if (condMatch) {
        const cond = condMatch[1];
        if (/(?<![=!<>])=(?!=)/.test(cond)) {
          diagnostics.push({ line: lineNo, severity: 'error', message: "Zuweisung '=' statt Vergleich '==' in Bedingung!" });
        }
      }

      // 5. Empty statement after if/for/while: `if (...);` (YELLOW)
      if (/^\s*(?:if|for|while)\s*\([^)]*\)\s*;\s*$/.test(clean)) {
        diagnostics.push({ line: lineNo, severity: 'warning', message: 'Leere Anweisung durch Semikolon direkt hinter if/for/while — wahrscheinlich unbeabsichtigt!' });
      }

      // 6. String comparison with == or != (YELLOW)
      if (/"[^"]*"\s*(==|!=)/.test(rawLine) || /(==|!=)\s*"[^"]*"/.test(rawLine)) {
        diagnostics.push({ line: lineNo, severity: 'warning', message: 'Strings in Java nicht mit == / != vergleichen — nutze .equals(...) oder .equalsIgnoreCase(...)!' });
      } else {
        for (const sv of stringVars) {
          const re = new RegExp(`\\b${sv}\\b\\s*(==|!=)\\s*(?!null\\b)`);
          if (re.test(clean)) {
            diagnostics.push({ line: lineNo, severity: 'warning', message: `String-Variable '${sv}' wird mit == / != verglichen — nutze ${sv}.equals(...)!` });
            break;
          }
        }
      }

      // 7. Integer division trap in double context (YELLOW)
      if (/\bdouble\b[^=]*=\s*[^;]*\b\d+\s*\/\s*\d+\b/.test(clean) && !/\d+\.\d+/.test(clean.split('=')[1] || '')) {
        diagnostics.push({ line: lineNo, severity: 'warning', message: 'Ganzzahl-Division im double-Kontext (z.B. 4 / 3 ergibt 1)! Nutze 4.0 / 3.0.' });
      }

      // 8. Scanner checks (YELLOW)
      if (/new\s+Scanner\s*\(\s*System\.in\s*\)/.test(clean)) {
        scannerCreations++;
        if (scannerCreations > 1) {
          diagnostics.push({ line: lineNo, severity: 'warning', message: 'Zweiter Scanner(System.in) erkannt! JACK akzeptiert nur einen einzigen Scanner.' });
        } else if (!hasScannerClose) {
          diagnostics.push({ line: lineNo, severity: 'warning', message: 'Scanner wird nie geschlossen — füge am Ende von main() ein .close() hinzu.' });
        }
      }

      // 9. ArrayList forbidden by task (YELLOW)
      if (task && task.forbidArrayList && /\bArrayList\b/.test(clean)) {
        diagnostics.push({ line: lineNo, severity: 'warning', message: 'JACK-Hinweis: In dieser Aufgabe sind echte Arrays gefordert — keine ArrayList!' });
      }

      // 10. JACK 2: No package declaration allowed (RED)
      if (/^package\s+[a-zA-Z_]/.test(trimmed)) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: 'JACK 2 erwartet keine package-Deklaration — Zeile entfernen!',
        });
      }

      // 11. JACK 2: Java > 8 features (JACK-2-Server nutzt Java 8) (RED)
      if (/\bvar\s+[a-zA-Z_]\w*\s*=/.test(clean)) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: "Java-10+-Feature 'var' erkannt — JACK-2-Server nutzt Java 8! Expliziten Typ angeben.",
        });
      }
      if (/\b(?:List|Set|Map)\.of\s*\(/.test(clean)) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: "Java-9+-Feature 'List/Set/Map.of(...)' erkannt — JACK-2-Server nutzt Java 8! Nutze Arrays.asList(...) oder new ArrayList/HashMap.",
        });
      }
      if (clean.includes('"""')) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: 'Java-15+-Textblock (""") erkannt — JACK-2-Server nutzt Java 8! Normale Strings mit + und \\n verwenden.',
        });
      }
      if (/\brecord\s+[a-zA-Z_]\w*\s*\(/.test(clean)) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: "Java-16+-Feature 'record' erkannt — JACK-2-Server nutzt Java 8! Normale class verwenden.",
        });
      }
      if (/\b(?:case\s+[^:]+|default)\s*->/.test(clean)) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: "Java-14+-Switch-Pfeil ('case ... ->') erkannt — JACK-2-Server nutzt Java 8! Klassisches 'case ...: ... break;' verwenden.",
        });
      }

      // 12. JACK 2: System.exit() forbidden (RED)
      if (/\bSystem\.exit\s*\(/.test(clean)) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: 'System.exit(...) ist auf dem JACK-2-Server verboten (bricht Test-Runner ab) — stattdessen return nutzen.',
        });
      }

      // 13. Scanner.nextChar() does not exist in Java (RED)
      if (/\.nextChar\s*\(/.test(clean)) {
        diagnostics.push({
          line: lineNo,
          severity: 'error',
          message: 'Scanner hat in Java kein nextChar() — zuerst als String einlesen und dann .charAt(0) nutzen (sc.next().charAt(0)).',
        });
      }

      // 14. Scanner nextInt()/nextDouble() -> nextLine() buffer trap (YELLOW)
      if (/\.(?:nextInt|nextDouble|nextFloat|nextLong|nextShort|nextByte|next)\s*\(/.test(clean)) {
        pendingScannerNewline = true;
      } else if (/\.nextLine\s*\(/.test(clean)) {
        if (pendingScannerNewline) {
          // If it's a standalone `sc.nextLine();` (buffer flush), clear the flag; if assigned/used, warn
          if (/^\s*[a-zA-Z_]\w*\s*\.nextLine\s*\(\s*\)\s*;?\s*$/.test(clean)) {
            pendingScannerNewline = false;
          } else {
            diagnostics.push({
              line: lineNo,
              severity: 'warning',
              message: 'Scanner-Buffer-Falle: Nach nextInt()/nextDouble() bleibt ein \\n im Puffer — vor nextLine() einmal sc.nextLine(); zum Leeren aufrufen!',
            });
            pendingScannerNewline = false;
          }
        }
      }

      // 15. char.equals(...) instead of == (RED)
      for (const cv of charVars) {
        const eqRe = new RegExp(`\\b${cv}\\s*\\.\\s*equals(?:IgnoreCase)?\\s*\\(`);
        if (eqRe.test(clean)) {
          diagnostics.push({
            line: lineNo,
            severity: 'error',
            message: `Primitive char-Variable '${cv}' mit == vergleichen, nicht mit .equals(...)!`,
          });
        }
      }

      // 16. System.out.print* inside pure return (non-void) methods (YELLOW)
      const methodHdr = clean.match(/\b(?:public|private|protected)?\s*(?:static\s+)?(?!void\b|class\b|return\b|new\b)([a-zA-Z_][\w<>\[\]]*)\s+([a-zA-Z_]\w*)\s*\([^)]*\)\s*\{?/);
      if (methodHdr && !['if', 'for', 'while', 'switch', 'catch'].includes(methodHdr[2])) {
        inNonVoidMethod = true;
        methodBraceDepth = 0;
      }
      if (inNonVoidMethod) {
        for (let k = 0; k < clean.length; k++) {
          if (clean[k] === '{') methodBraceDepth++;
          else if (clean[k] === '}') {
            methodBraceDepth--;
            if (methodBraceDepth <= 0) {
              inNonVoidMethod = false;
              methodBraceDepth = 0;
              break;
            }
          }
        }
        if (/\bSystem\.out\.print(?:ln|f)?\s*\(/.test(clean)) {
          diagnostics.push({
            line: lineNo,
            severity: 'warning',
            message: 'JACK-2-Rückgabe-Falle: Methode hat einen Rückgabetyp (kein void) — System.out.print*() in reinen return-Methoden vermeiden!',
          });
        }
      }
    }

    // Remaining unclosed brackets (RED)
    stack.forEach(item => {
      diagnostics.push({
        line: item.line,
        severity: 'error',
        message: `Geöffnete Klammer '${item.ch}' wird nirgends mit '${openToClose[item.ch]}' geschlossen.`,
      });
    });

    // Deduplicate identical messages on same line
    const seen = new Set();
    return diagnostics.filter(d => {
      const k = `${d.line}:${d.severity}:${d.message}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    }).sort((a, b) => a.line - b.line);
  }

  return { analyze };
})();
