/* =========================================================================
   CORE/FORMATTER.JS — VS CODE STYLE JAVA CODE FORMATTER (SHIFT+ALT+F)
   Formatiert beliebigen Java-Code sauber mit 4 Leerzeichen Einrückung,
   korrekten Zeilenumbrüchen, Operator-Abständen und Leerzeilen zwischen
   Methoden/Klassen (ohne Array-Initialisierer oder for-Köpfe zu zerstören).
   ========================================================================= */

const JavaFormatter = (function () {
  const MULTI_OPS = [
    '>>>=', '>>=', '<<=', '>>>', '++', '--', '<=', '>=', '==', '!=',
    '&&', '||', '+=', '-=', '*=', '/=', '%=', '<<', '>>'
  ];

  const CONTROL_KW = new Set(['if', 'for', 'while', 'switch', 'catch', 'else', 'return', 'new', 'throw', 'case']);
  const BIN_OPS = new Set(['=', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '&&', '||', '+', '-', '*', '/', '%', '?', '<<', '>>', '>>>']);

  function tokenize(code) {
    const toks = [];
    let i = 0;
    const n = code.length;

    while (i < n) {
      const c = code[i];
      if (c === ' ' || c === '\t' || c === '\r' || c === '\n') { i++; continue; }
      if (c === '/' && code[i + 1] === '/') {
        let j = code.indexOf('\n', i);
        if (j === -1) j = n;
        toks.push({ t: 'LCOM', v: code.slice(i, j).trim() });
        i = j;
        continue;
      }
      if (c === '/' && code[i + 1] === '*') {
        let j = code.indexOf('*/', i + 2);
        j = j === -1 ? n : j + 2;
        toks.push({ t: 'BCOM', v: code.slice(i, j) });
        i = j;
        continue;
      }
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < n && code[j] !== c) {
          if (code[j] === '\\') j++;
          j++;
        }
        j = Math.min(j + 1, n);
        toks.push({ t: 'STR', v: code.slice(i, j) });
        i = j;
        continue;
      }
      if (c === '@') {
        let j = i + 1;
        while (j < n && /[a-zA-Z0-9_]/.test(code[j])) j++;
        toks.push({ t: 'ANNO', v: code.slice(i, j) });
        i = j;
        continue;
      }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(code[i + 1] || ''))) {
        let j = i;
        while (j < n && /[0-9.]/.test(code[j])) j++;
        if (j < n && /[lLfFdD]/.test(code[j])) j++;
        toks.push({ t: 'NUM', v: code.slice(i, j) });
        i = j;
        continue;
      }
      if (/[a-zA-Z_$]/.test(c)) {
        let j = i;
        while (j < n && /[a-zA-Z0-9_$]/.test(code[j])) j++;
        toks.push({ t: 'ID', v: code.slice(i, j) });
        i = j;
        continue;
      }
      let matched = null;
      for (const op of MULTI_OPS) {
        if (code.startsWith(op, i)) { matched = op; break; }
      }
      if (matched) {
        toks.push({ t: 'OP', v: matched });
        i += matched.length;
      } else {
        toks.push({ t: 'P', v: c });
        i++;
      }
    }
    return toks;
  }

  function isGenericAngle(toks, idx) {
    const tv = toks[idx].v;
    const prev = toks[idx - 1];
    const next = toks[idx + 1];
    if (tv === '<') {
      // e.g., ArrayList<Koerper> or ArrayList<>
      return Boolean(prev && prev.t === 'ID' && /^[A-Z]/.test(prev.v) && next && (next.v === '>' || (next.t === 'ID' && /^[A-Z]/.test(next.v))));
    }
    if (tv === '>') {
      return Boolean(prev && (prev.v === '<' || (prev.t === 'ID' && /^[A-Z]/.test(prev.v))));
    }
    return false;
  }

  function format(code) {
    if (!code || !String(code).trim()) return '';
    const toks = tokenize(String(code));
    const m = toks.length;

    // Classify `{` and `}` as array initializer vs code block
    const braceIsArray = new Map();
    const braceStack = [];
    for (let i = 0; i < m; i++) {
      const v = toks[i].v;
      if (v === '{') {
        const pv = i > 0 ? toks[i - 1].v : '';
        const parentArr = braceStack.length > 0 && braceStack[braceStack.length - 1].isArr;
        const isArr = pv === '=' || pv === ',' || pv === '[' || pv === ']' || (pv === '{' && parentArr);
        braceIsArray.set(i, isArr);
        braceStack.push({ idx: i, isArr });
      } else if (v === '}') {
        if (braceStack.length) {
          const top = braceStack.pop();
          braceIsArray.set(i, top.isArr);
        }
      }
    }

    const lines = [];
    let cur = '';
    let indent = 0;
    let parenDepth = 0;
    let inForHeader = false;
    let forParenDepth = 0;
    const switchIndents = [];
    const controlIndents = [];

    function flush() {
      const s = cur.trim();
      if (s) lines.push('    '.repeat(Math.max(0, indent)) + s);
      cur = '';
    }

    function needsSpace(idx) {
      if (!cur || idx <= 0) return false;
      const a = toks[idx - 1];
      const b = toks[idx];
      const av = a.v, bv = b.v;

      if (av === '(' || av === '[' || av === '.' || av === '!') return false;
      if (bv === ')' || bv === ']' || bv === ';' || bv === ',' || bv === '.') return false;
      if (av === '{' && braceIsArray.get(idx - 1)) return false;
      if (bv === '}' && braceIsArray.get(idx)) return false;

      // Postfix / prefix ++ --
      if (av === '++' || av === '--' || bv === '++' || bv === '--') return false;

      // Unary minus (e.g. -1, -x, (-b))
      if (av === '-') {
        const prev2 = idx >= 2 ? toks[idx - 2].v : '';
        if (prev2 === '' || prev2 === '(' || prev2 === '[' || prev2 === ',' || prev2 === '?' || prev2 === ':' || prev2 === 'return' || prev2 === '{' || BIN_OPS.has(prev2)) {
          return false;
        }
      }

      // Method calls vs control keywords before '('
      if (bv === '(') {
        return CONTROL_KW.has(av) || BIN_OPS.has(av) || av === ',' || av === ':' || av === '<' || av === '>';
      }
      if (bv === '[') return false;

      // Generics vs comparison operators < and >
      if (bv === '<' || bv === '>') {
        return !isGenericAngle(toks, idx);
      }
      if (av === '<') {
        return !isGenericAngle(toks, idx - 1);
      }
      if (av === '>') {
        if (isGenericAngle(toks, idx - 1)) return b.t === 'ID';
        return true;
      }

      if (av === ',') return true;
      if (BIN_OPS.has(av) || BIN_OPS.has(bv)) return true;
      if (bv === ':' && av !== 'default') return true;
      if (av === ':') return true;
      if (bv === '{') return !(av === '{' && braceIsArray.get(idx - 1));

      if ((a.t === 'ID' || a.t === 'NUM' || a.t === 'STR') && (b.t === 'ID' || b.t === 'NUM' || b.t === 'STR')) return true;
      if ((av === ')' || av === ']') && (b.t === 'ID' || b.t === 'NUM' || b.t === 'STR')) return true;
      if (CONTROL_KW.has(av)) return true;
      return false;
    }

    let idx = 0;
    while (idx < m) {
      const tok = toks[idx];
      const tt = tok.t, tv = tok.v;
      const nv = idx + 1 < m ? toks[idx + 1].v : '';

      if (tt === 'LCOM') {
        if (cur.trim()) {
          cur += '  ' + tv;
          flush();
        } else if (tv.startsWith('// Erwartet:') && lines.length > 0 && lines[lines.length - 1].trim().endsWith(';')) {
          lines[lines.length - 1] += '  ' + tv;
        } else {
          lines.push('    '.repeat(Math.max(0, indent)) + tv);
        }
        idx++;
        continue;
      }

      if (tt === 'BCOM') {
        flush();
        tv.split('\n').forEach(bl => lines.push('    '.repeat(Math.max(0, indent)) + bl.trim()));
        idx++;
        continue;
      }

      if (tt === 'ANNO') {
        flush();
        lines.push('    '.repeat(Math.max(0, indent)) + tv);
        idx++;
        continue;
      }

      if (tv === 'for') {
        inForHeader = true;
        forParenDepth = parenDepth;
      }
      if (tv === '(') parenDepth++;
      else if (tv === ')') {
        parenDepth = Math.max(0, parenDepth - 1);
        if (inForHeader && parenDepth === forParenDepth) inForHeader = false;
      }

      if (tv === '{') {
        if (braceIsArray.get(idx)) {
          if (needsSpace(idx)) cur += ' ';
          cur += '{';
        } else {
          // Blank line before method/constructor if previous line was a field declaration
          if (indent === 1 && lines.length > 0 && lines[lines.length - 1].trim().endsWith(';')) {
            lines.push('');
          }
          cur = cur.trim() ? cur.trim() + ' {' : '{';
          flush();
          indent++;
          if (lines.length && /\bswitch\s*\(/.test(lines[lines.length - 1])) {
            switchIndents.push(indent);
          }
        }
        idx++;
        continue;
      }

      if (tv === '}') {
        if (braceIsArray.get(idx)) {
          cur += '}';
        } else {
          flush();
          if (switchIndents.length && indent === switchIndents[switchIndents.length - 1]) {
            switchIndents.pop();
          }
          indent = Math.max(0, indent - 1);
          const isDoWhile = nv === 'while' && lines.slice(-12).some(l => /\bdo\s*\{/.test(l));
          if (nv === 'else' || nv === 'catch' || nv === 'finally' || isDoWhile) {
            cur = '} ';
          } else if (nv === ';') {
            cur = '}';
          } else {
            lines.push('    '.repeat(Math.max(0, indent)) + '}');
            if ((indent === 1 || indent === 0) && idx + 1 < m && nv !== '}') {
              lines.push('');
            }
          }
          while (controlIndents.length) indent = Math.max(0, indent - controlIndents.pop());
        }
        idx++;
        continue;
      }

      if (tv === ';') {
        cur += ';';
        if (!inForHeader) {
          flush();
          while (controlIndents.length) indent = Math.max(0, indent - controlIndents.pop());
          if (lines.length && lines[lines.length - 1].trim().startsWith('import ') && nv !== 'import') {
            lines.push('');
          }
        } else {
          cur += ' ';
        }
        idx++;
        continue;
      }

      // case ...: / default: inside switch
      if (switchIndents.length && tv === ':' && parenDepth === 0 && /^(case\b|default\b)/.test(cur.trim())) {
        cur += ':';
        flush();
        idx++;
        continue;
      }

      // Braceless else
      if (tv === 'else' && nv !== 'if' && nv !== '{') {
        cur = cur.trim() ? cur.trim() + ' else' : 'else';
        flush();
        indent++;
        controlIndents.push(1);
        idx++;
        continue;
      }

      if (needsSpace(idx)) cur += ' ';
      cur += tv;

      // Braceless if / else if / for / while
      if (tv === ')' && parenDepth === 0 && !['{', ';', ')', '&&', '||', '.', '+', '-', '*', '/', '%', '==', '!=', '<', '>', '<=', '>=', '?', ':'].includes(nv)) {
        if (/^(?:\}\s*)?(?:else\s+)?(?:if|for|while)\s*\(/.test(cur.trim())) {
          flush();
          indent++;
          controlIndents.push(1);
        }
      }

      idx++;
    }

    flush();
    const cleaned = [];
    for (const l of lines) {
      if (l === '' && (cleaned.length === 0 || cleaned[cleaned.length - 1] === '')) continue;
      cleaned.push(l);
    }
    while (cleaned.length && cleaned[cleaned.length - 1] === '') cleaned.pop();
    return cleaned.join('\n');
  }

  return { format };
})();
