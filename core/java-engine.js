/* =========================================================================
   CORE/JAVA-ENGINE.JS — SEMESTER 1 & 2 JACK-KOMPATIBLE JAVA-ENGINE
   Unterstützt: Methoden, Scanner, 1D/2D-Arrays, Arrays.*, ArrayList<T>,
   Rekursion, switch/case, do-while, String.format/printf, Exceptions,
   und volles OOP (mehrere Klassen, extends, Konstruktor-Überladung,
   this(...)/super(...), private/protected/static Felder, toString).
   ========================================================================= */

(function installJavaStringHelpers() {
  const define = (name, fn) => {
    if (!String.prototype[name]) {
      Object.defineProperty(String.prototype, name, {
        value: fn,
        writable: true,
        configurable: true,
        enumerable: false,
      });
    }
  };
  define('equals', function (other) {
    return other !== null && other !== undefined && String(this) === String(other);
  });
  define('equalsIgnoreCase', function (other) {
    return other !== null && other !== undefined && String(this).toLowerCase() === String(other).toLowerCase();
  });
  define('contains', function (sub) {
    return String(this).includes(String(sub));
  });
  define('isEmpty', function () {
    return String(this).length === 0;
  });
  define('isBlank', function () {
    return String(this).trim().length === 0;
  });
  define('strip', function () {
    return String(this).trim();
  });
  define('compareTo', function (other) {
    const a = String(this), b = String(other);
    return a < b ? -1 : a > b ? 1 : 0;
  });
  define('toCharArray', function () {
    return String(this).split('');
  });
  define('__jreplace', function (target, replacement) {
    return String(this).split(String(target)).join(String(replacement));
  });
})();

function javaFormatString(fmt, args) {
  let i = 0;
  return String(fmt).replace(/%(-?\d*\.?\d*)([dsfbn%])/g, (match, spec, type) => {
    if (type === '%') return '%';
    if (type === 'n') return '\n';
    const val = args[i++];
    if (type === 'b') return String(Boolean(val));
    if (type === 'f') {
      const m = spec.match(/^(-?)(\d*)(?:\.(\d+))?$/);
      const left = m && m[1] === '-';
      const width = m && m[2] ? parseInt(m[2], 10) : 0;
      const prec = m && m[3] !== undefined ? parseInt(m[3], 10) : 6;
      let s = Number(val).toFixed(prec);
      if (width > s.length) s = left ? s.padEnd(width, ' ') : s.padStart(width, ' ');
      return s;
    }
    if (type === 'd') {
      const m = spec.match(/^(-?)(0?)(\d*)$/);
      const left = m && m[1] === '-';
      const zeroPad = m && m[2] === '0';
      const width = m && m[3] ? parseInt(m[3], 10) : 0;
      let s = String(Math.trunc(Number(val)));
      if (width > s.length) {
        if (left) s = s.padEnd(width, ' ');
        else s = s.padStart(width, zeroPad ? '0' : ' ');
      }
      return s;
    }
    const m = spec.match(/^(-?)(\d*)$/);
    const left = m && m[1] === '-';
    const width = m && m[2] ? parseInt(m[2], 10) : 0;
    let s = String(val);
    if (width > s.length) s = left ? s.padEnd(width, ' ') : s.padStart(width, ' ');
    return s;
  });
}

function tokenizeJava(src) {
  const tokens = [];
  let i = 0;
  const len = src.length;
  const multiOps = ['>>>', '===', '!==', '++', '--', '<=', '>=', '==', '!=', '&&', '||', '+=', '-=', '*=', '/=', '%=', '<<', '>>'];

  while (i < len) {
    const ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === '/' && src[i + 1] === '/') {
      while (i < len && src[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < len && !(src[i] === '*' && src[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    if (ch === '@') {
      i++;
      while (i < len && /[a-zA-Z0-9_]/.test(src[i])) i++;
      continue;
    }
    if (ch === '"') {
      let j = i + 1;
      while (j < len && src[j] !== '"') {
        if (src[j] === '\\') j++;
        j++;
      }
      tokens.push({ type: 'string', val: src.slice(i, j + 1) });
      i = j + 1;
      continue;
    }
    if (ch === "'") {
      let j = i + 1;
      while (j < len && src[j] !== "'") {
        if (src[j] === '\\') j++;
        j++;
      }
      tokens.push({ type: 'char', val: src.slice(i, j + 1) });
      i = j + 1;
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1]))) {
      let j = i;
      while (j < len && /[0-9.]/.test(src[j])) j++;
      const numStr = src.slice(i, j);
      if (j < len && /[lLfFdD]/.test(src[j])) j++;
      tokens.push({ type: 'number', val: numStr });
      i = j;
      continue;
    }
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i;
      while (j < len && /[a-zA-Z0-9_$]/.test(src[j])) j++;
      tokens.push({ type: 'ident', val: src.slice(i, j) });
      i = j;
      continue;
    }
    let matched = null;
    for (const op of multiOps) {
      if (src.startsWith(op, i)) { matched = op; break; }
    }
    if (matched) {
      tokens.push({ type: 'op', val: matched });
      i += matched.length;
      continue;
    }
    tokens.push({ type: 'punct', val: ch });
    i++;
  }
  return tokens;
}

const JAVA_PRIMITIVE_AND_STD_TYPES = new Set([
  'int', 'long', 'short', 'byte', 'double', 'float', 'boolean', 'char',
  'String', 'void', 'Scanner', 'StringBuilder', 'ArrayList', 'Object', 'Integer', 'Double', 'Locale'
]);
const FLOAT_TYPE_NAMES = new Set(['double', 'float', 'Double']);
const JAVA_MODIFIERS = new Set(['public', 'private', 'protected', 'static', 'final', 'synchronized', 'abstract']);
const DIV_STOP_KEYWORDS = new Set([
  'return', 'throw', 'case', 'else', 'do', 'in', 'of', 'new', 'typeof', 'void', 'let', 'const', 'var'
]);

function skipGenericArgs(tokens, idx) {
  if (tokens[idx]?.val !== '<') return idx;
  let d = 1;
  let j = idx + 1;
  while (j < tokens.length && d > 0) {
    if (tokens[j].val === '<') d++;
    else if (tokens[j].val === '>') d--;
    j++;
  }
  return j;
}

function skipArrayBrackets(tokens, idx) {
  let j = idx;
  while (j + 1 < tokens.length && tokens[j].val === '[' && tokens[j + 1].val === ']') j += 2;
  return j;
}

function findMatchingBrace(tokens, openIdx) {
  let depth = 0;
  for (let k = openIdx; k < tokens.length; k++) {
    if (tokens[k].val === '{') depth++;
    else if (tokens[k].val === '}') {
      depth--;
      if (depth === 0) return k;
    }
  }
  return tokens.length - 1;
}

function parseJavaClasses(tokens) {
  const classes = [];
  let i = 0;
  while (i < tokens.length) {
    if (tokens[i].type === 'ident' && (tokens[i].val === 'import' || tokens[i].val === 'package')) {
      while (i < tokens.length && tokens[i].val !== ';') i++;
      i++;
      continue;
    }
    let start = i;
    while (i < tokens.length && tokens[i].type === 'ident' && JAVA_MODIFIERS.has(tokens[i].val)) i++;
    if (i < tokens.length && tokens[i].type === 'ident' && tokens[i].val === 'class') {
      i++;
      const name = tokens[i]?.val || 'Main';
      i++;
      let superClass = null;
      if (tokens[i]?.val === 'extends') {
        i++;
        superClass = tokens[i]?.val || null;
        i++;
      }
      while (i < tokens.length && tokens[i].val !== '{') i++;
      if (i < tokens.length && tokens[i].val === '{') {
        const end = findMatchingBrace(tokens, i);
        classes.push({ name, superClass, bodyTokens: tokens.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    i = start + 1;
  }
  return classes;
}

function parseClassMembers(cls, allTypeNames) {
  const body = cls.bodyTokens;
  const fields = [];
  const constructors = [];
  const methods = [];

  let i = 0;
  const n = body.length;

  while (i < n) {
    let start = i;
    const mods = [];
    while (i < n && body[i].type === 'ident' && JAVA_MODIFIERS.has(body[i].val)) {
      mods.push(body[i].val);
      i++;
    }
    const isStatic = mods.includes('static');
    if (i >= n) break;

    if (body[i].type === 'ident' && body[i].val === cls.name && body[i + 1]?.val === '(') {
      i += 2;
      const params = parseParamNames(body, i);
      i = params.nextIdx;
      if (body[i]?.val === '{') {
        const bEnd = findMatchingBrace(body, i);
        constructors.push({ params: params.names, floatParams: params.floatNames, body: body.slice(i + 1, bEnd) });
        i = bEnd + 1;
        continue;
      }
    }

    if (body[i].type === 'ident' && allTypeNames.has(body[i].val)) {
      const typeName = body[i].val;
      let j = i + 1;
      j = skipGenericArgs(body, j);
      const dimStart = j;
      j = skipArrayBrackets(body, j);
      const isArray = j > dimStart;

      if (j + 1 < n && body[j].type === 'ident' && body[j + 1].val === '(') {
        const name = body[j].val;
        const params = parseParamNames(body, j + 2);
        let k = params.nextIdx;
        if (body[k]?.val === ';') {
          methods.push({ name, retType: typeName, isStatic, params: params.names, floatParams: params.floatNames, body: [] });
          i = k + 1;
          continue;
        }
        if (body[k]?.val === '{') {
          const bEnd = findMatchingBrace(body, k);
          methods.push({ name, retType: typeName, isStatic, params: params.names, floatParams: params.floatNames, body: body.slice(k + 1, bEnd) });
          i = bEnd + 1;
          continue;
        }
      }

      if (j < n && body[j].type === 'ident') {
        let semi = j;
        let braceDepth = 0;
        while (semi < n && !(body[semi].val === ';' && braceDepth === 0)) {
          if (body[semi].val === '{') braceDepth++;
          else if (body[semi].val === '}') braceDepth--;
          semi++;
        }
        const declTokens = body.slice(j, semi);
        let cur = [], d = 0;
        const parts = [];
        for (const dt of declTokens) {
          if (dt.val === '(' || dt.val === '{' || dt.val === '[') d++;
          else if (dt.val === ')' || dt.val === '}' || dt.val === ']') d--;
          if (dt.val === ',' && d === 0) { parts.push(cur); cur = []; }
          else cur.push(dt);
        }
        if (cur.length) parts.push(cur);

        for (const p of parts) {
          if (!p.length) continue;
          const fname = p[0].val;
          const eqIdx = p.findIndex(t => t.val === '=');
          const initTokens = eqIdx !== -1 ? p.slice(eqIdx + 1) : null;
          fields.push({ name: fname, typeName, isArray, isStatic, initTokens });
        }
        i = semi + 1;
        continue;
      }
    }

    i = start + 1;
  }

  return { name: cls.name, superClass: cls.superClass, fields, constructors, methods };
}

function parseParamNames(tokens, openParenNextIdx) {
  let i = openParenNextIdx;
  let depth = 1;
  const pTokens = [];
  while (i < tokens.length && depth > 0) {
    if (tokens[i].val === '(') depth++;
    else if (tokens[i].val === ')') depth--;
    if (depth > 0) pTokens.push(tokens[i]);
    i++;
  }
  const names = [];
  const floatNames = [];
  let chunk = [], gDepth = 0;
  const pushChunk = (c) => {
    if (!c.length) return;
    const pname = c[c.length - 1].val;
    names.push(pname);
    if (FLOAT_TYPE_NAMES.has(c[0].val) && !c.some(t => t.val === '[')) {
      floatNames.push(pname);
    }
  };
  for (const pt of pTokens) {
    if (pt.val === '<') gDepth++;
    else if (pt.val === '>') gDepth--;
    if (pt.val === ',' && gDepth === 0) {
      pushChunk(chunk);
      chunk = [];
    } else {
      chunk.push(pt);
    }
  }
  pushChunk(chunk);
  return { names, floatNames, nextIdx: i };
}

function defaultJavaValue(typeName, isArray) {
  if (isArray) return 'null';
  if (typeName === 'int' || typeName === 'long' || typeName === 'short' || typeName === 'byte' || typeName === 'double' || typeName === 'float') return '0';
  if (typeName === 'boolean') return 'false';
  if (typeName === 'char') return "''";
  return 'null';
}

function isFloatExprTokens(toks, floatVars) {
  return toks.some(t =>
    (t.type === 'number' && t.val.includes('.')) ||
    (t.type === 'ident' && (
      (floatVars && floatVars.has(t.val)) ||
      t.val === '__toDouble' ||
      t.val === 'Math' ||
      t.val === 'Double' ||
      t.val === 'nextDouble' ||
      t.val === 'nextFloat'
    ))
  );
}

function rewriteDivisionTokens(toks, floatVars = new Set()) {
  let arr = [...toks];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].val === '-' && i > 0 && i + 1 < arr.length && (arr[i - 1].type === 'char' || arr[i + 1].type === 'char')) {
      const lhs = arr[i - 1].val;
      const rhs = arr[i + 1].val;
      arr.splice(i - 1, 3, { type: 'raw', val: `__sub(${lhs}, ${rhs})` });
      i = Math.max(0, i - 1);
      continue;
    }
    if (arr[i].val === '/=') {
      let l = i - 1;
      while (l >= 0 && ![';', '{', '}', ',', '('].includes(arr[l].val)) l--;
      const lhs = arr.slice(l + 1, i);
      let r = i + 1, depth = 0;
      while (r < arr.length) {
        if (arr[r].val === '(' || arr[r].val === '[') depth++;
        else if (arr[r].val === ')' || arr[r].val === ']') {
          if (depth === 0) break;
          depth--;
        } else if (depth === 0 && [';', ','].includes(arr[r].val)) break;
        r++;
      }
      const rhs = arr.slice(i + 1, r);
      if (isFloatExprTokens(lhs, floatVars) || isFloatExprTokens(rhs, floatVars)) continue;
      const rep = [
        ...lhs, { type: 'punct', val: '=' }, { type: 'ident', val: '__div' }, { type: 'punct', val: '(' },
        ...lhs, { type: 'punct', val: ',' }, { type: 'punct', val: '(' }, ...rhs, { type: 'punct', val: ')' }, { type: 'punct', val: ')' }
      ];
      arr.splice(l + 1, r - (l + 1), ...rep);
      i = l + rep.length;
    }
  }

  let idx = 0;
  while (idx < arr.length) {
    if (arr[idx].val === '/') {
      let l = idx - 1, expectOperand = true;
      while (l >= 0) {
        const cur = arr[l];
        if (expectOperand) {
          if (cur.val === ')' || cur.val === ']') {
            const close = cur.val, open = close === ')' ? '(' : '[';
            let d = 1; l--;
            while (l >= 0 && d > 0) {
              if (arr[l].val === close) d++;
              else if (arr[l].val === open) d--;
              l--;
            }
            if (l >= 0 && arr[l].type === 'ident' && !DIV_STOP_KEYWORDS.has(arr[l].val)) l--;
            expectOperand = false;
            continue;
          }
          if ((cur.type === 'ident' && !DIV_STOP_KEYWORDS.has(cur.val)) || cur.type === 'number' || cur.type === 'char' || cur.type === 'string') {
            l--; expectOperand = false; continue;
          }
          break;
        } else {
          if (cur.val === '.' || cur.val === '*' || cur.val === '%') {
            l--; expectOperand = true; continue;
          }
          break;
        }
      }
      const leftStart = l + 1;

      let r = idx + 1;
      while (r < arr.length && (arr[r].val === '-' || arr[r].val === '+' || arr[r].val === '!')) r++;
      while (r < arr.length) {
        if (arr[r].val === '(' || arr[r].val === '[') {
          const open = arr[r].val, close = open === '(' ? ')' : ']';
          let d = 1; r++;
          while (r < arr.length && d > 0) {
            if (arr[r].val === open) d++;
            else if (arr[r].val === close) d--;
            r++;
          }
          continue;
        }
        if ((arr[r].type === 'ident' && !DIV_STOP_KEYWORDS.has(arr[r].val)) || arr[r].type === 'number' || arr[r].type === 'char' || arr[r].type === 'string' || arr[r].val === '.') {
          r++; continue;
        }
        break;
      }
      const rightEnd = r;
      const leftExpr = arr.slice(leftStart, idx);
      const rightExpr = arr.slice(idx + 1, rightEnd);
      if (leftExpr.length > 0 && rightExpr.length > 0) {
        const hasFloat = isFloatExprTokens(leftExpr, floatVars) || isFloatExprTokens(rightExpr, floatVars);
        if (!hasFloat) {
          const wrapped = [
            { type: 'ident', val: '__div' }, { type: 'punct', val: '(' },
            ...leftExpr, { type: 'punct', val: ',' }, ...rightExpr, { type: 'punct', val: ')' }
          ];
          arr.splice(leftStart, rightEnd - leftStart, ...wrapped);
          idx = leftStart + wrapped.length;
          continue;
        }
      }
    }
    idx++;
  }
  return arr;
}

function transpileBodyTokens(bodyTokens, ctx) {
  const allTypes = ctx.allTypes;
  const out = [];
  let i = 0;
  const n = bodyTokens.length;

  const locals = new Set(ctx.params || []);
  const floatVars = new Set(ctx.floatVars || []);
  if (ctx.floatParams) ctx.floatParams.forEach(p => floatVars.add(p));

  function transpileSub(slice, extra = {}) {
    return transpileBodyTokens(slice, { ...ctx, isSub: true, floatVars, ...extra });
  }

  while (i < n) {
    const t = bodyTokens[i];

    if (t.type === 'ident' && t.val === 'for' && bodyTokens[i + 1]?.val === '(') {
      let pEnd = i + 2, depth = 1, colonIdx = -1;
      const semiIdxs = [];
      while (pEnd < n && depth > 0) {
        if (bodyTokens[pEnd].val === '(') depth++;
        else if (bodyTokens[pEnd].val === ')') depth--;
        else if (depth === 1 && bodyTokens[pEnd].val === ':') colonIdx = pEnd;
        else if (depth === 1 && bodyTokens[pEnd].val === ';') semiIdxs.push(pEnd);
        if (depth > 0) pEnd++;
      }

      if (colonIdx !== -1) {
        const varName = bodyTokens[colonIdx - 1].val;
        locals.add(varName);
        const iterJs = transpileSub(bodyTokens.slice(colonIdx + 1, pEnd));
        out.push({ type: 'raw', val: `for (let ${varName} of ${iterJs})` });
        i = pEnd + 1;
        if (bodyTokens[i]?.val === '{') {
          out.push({ type: 'raw', val: '{ __guard();' });
          i++;
        }
        continue;
      }

      if (semiIdxs.length === 2) {
        const initSlice = bodyTokens.slice(i + 2, semiIdxs[0]);
        if (initSlice.length >= 2 && allTypes.has(initSlice[0].val)) locals.add(initSlice[1].val);
        const initJs = transpileSub(initSlice);
        const condSlice = bodyTokens.slice(semiIdxs[0] + 1, semiIdxs[1]);
        const condJs = condSlice.length ? `__guard() && (${transpileSub(condSlice)})` : '__guard()';
        const stepJs = transpileSub(bodyTokens.slice(semiIdxs[1] + 1, pEnd));
        out.push({ type: 'raw', val: `for (${initJs}; ${condJs}; ${stepJs})` });
        i = pEnd + 1;
        continue;
      }
    }

    if (t.type === 'ident' && t.val === 'while' && bodyTokens[i + 1]?.val === '(') {
      let pEnd = i + 2, depth = 1;
      while (pEnd < n && depth > 0) {
        if (bodyTokens[pEnd].val === '(') depth++;
        else if (bodyTokens[pEnd].val === ')') depth--;
        if (depth > 0) pEnd++;
      }
      const condJs = transpileSub(bodyTokens.slice(i + 2, pEnd));
      out.push({ type: 'raw', val: `while (__guard() && (${condJs}))` });
      i = pEnd + 1;
      continue;
    }

    if (t.type === 'ident' && t.val === 'final') { i++; continue; }

    if (t.val === '(' && i + 2 < n && allTypes.has(bodyTokens[i + 1].val) && bodyTokens[i + 2].val === ')') {
      const castType = bodyTokens[i + 1].val;
      if (castType === 'int' || castType === 'long') out.push({ type: 'ident', val: '__toInt' });
      else if (castType === 'char') out.push({ type: 'ident', val: '__toChar' });
      else if (castType === 'double' || castType === 'float') out.push({ type: 'ident', val: '__toDouble' });
      i += 3;
      if ((castType === 'int' || castType === 'long' || castType === 'char' || castType === 'double' || castType === 'float') && bodyTokens[i]?.val !== '(') {
        out.push({ type: 'punct', val: '(' });
        if (i < n) out.push(bodyTokens[i++]);
        while (i < n && (bodyTokens[i].val === '.' || bodyTokens[i].val === '(' || bodyTokens[i].val === '[')) {
          if (bodyTokens[i].val === '(' || bodyTokens[i].val === '[') {
            const open = bodyTokens[i].val, close = open === '(' ? ')' : ']';
            let d = 1; out.push(bodyTokens[i++]);
            while (i < n && d > 0) {
              if (bodyTokens[i].val === open) d++;
              else if (bodyTokens[i].val === close) d--;
              out.push(bodyTokens[i++]);
            }
          } else {
            out.push(bodyTokens[i++]);
            if (i < n) out.push(bodyTokens[i++]);
          }
        }
        out.push({ type: 'punct', val: ')' });
      }
      continue;
    }

    if (t.type === 'ident' && t.val === 'new' && i + 1 < n && allTypes.has(bodyTokens[i + 1].val)) {
      const targetType = bodyTokens[i + 1].val;
      let j = i + 2;
      if (bodyTokens[j]?.val === '<') {
        j = skipGenericArgs(bodyTokens, j);
        out.push({ type: 'ident', val: 'new' }, { type: 'ident', val: targetType });
        i = j;
        continue;
      }
      if (bodyTokens[j]?.val === '[') {
        const defVal = defaultJavaValue(targetType, false);
        const dims = [];
        while (j < n && bodyTokens[j].val === '[') {
          let bEnd = j + 1, d = 1;
          while (bEnd < n && d > 0) {
            if (bodyTokens[bEnd].val === '[') d++;
            else if (bodyTokens[bEnd].val === ']') d--;
            if (d > 0) bEnd++;
          }
          dims.push(transpileSub(bodyTokens.slice(j + 1, bEnd)));
          j = bEnd + 1;
        }
        if (dims.length >= 1 && dims.every(d => d.trim() === '') && bodyTokens[j]?.val === '{') {
          const bEnd = findMatchingBrace(bodyTokens, j);
          const innerJs = transpileSub(bodyTokens.slice(j + 1, bEnd), { inArrayInit: true });
          out.push({ type: 'raw', val: `[${innerJs}]` });
          i = bEnd + 1;
          continue;
        }
        if (dims.length === 1) {
          out.push({ type: 'raw', val: `new Array(${dims[0]}).fill(${defVal})` });
        } else if (dims.length === 2) {
          if (dims[1].trim() === '') {
            out.push({ type: 'raw', val: `new Array(${dims[0]}).fill(null)` });
          } else {
            out.push({ type: 'raw', val: `Array.from({ length: ${dims[0]} }, () => new Array(${dims[1]}).fill(${defVal}))` });
          }
        }
        i = j;
        continue;
      }
    }

    if (t.type === 'ident' && allTypes.has(t.val)) {
      const prevVal = out.length ? out[out.length - 1].val : null;
      if (prevVal !== 'new' && prevVal !== '.' && prevVal !== 'instanceof') {
        let j = i + 1;
        j = skipGenericArgs(bodyTokens, j);
        const dimStart = j;
        j = skipArrayBrackets(bodyTokens, j);
        const isArrType = j > dimStart;
        if (j < n && bodyTokens[j].type === 'ident' && bodyTokens[j].val !== 'valueOf' && bodyTokens[j].val !== 'class') {
          let afterIdx = skipArrayBrackets(bodyTokens, j + 1);
          const isCArr = afterIdx > j + 1;
          const after = bodyTokens[afterIdx]?.val;
          if (after === '=' || after === ';' || after === ',' || after === ':') {
            locals.add(bodyTokens[j].val);
            if (FLOAT_TYPE_NAMES.has(t.val) && !isArrType && !isCArr) {
              floatVars.add(bodyTokens[j].val);
              // Track comma-separated declarations on same line (e.g. double a = 1, b = 2;)
              let scan = afterIdx;
              let sDepth = 0;
              while (scan < n && !(bodyTokens[scan].val === ';' && sDepth === 0)) {
                if (bodyTokens[scan].val === '(' || bodyTokens[scan].val === '{' || bodyTokens[scan].val === '[') sDepth++;
                else if (bodyTokens[scan].val === ')' || bodyTokens[scan].val === '}' || bodyTokens[scan].val === ']') sDepth--;
                else if (sDepth === 0 && bodyTokens[scan].val === ',' && bodyTokens[scan + 1]?.type === 'ident') {
                  floatVars.add(bodyTokens[scan + 1].val);
                  locals.add(bodyTokens[scan + 1].val);
                }
                scan++;
              }
            }
            out.push({ type: 'ident', val: 'let' });
            if (isCArr) {
              out.push(bodyTokens[j]);
              i = afterIdx;
            } else {
              i = j;
            }
            continue;
          }
        }
      }
    }

    if (t.val === '{') {
      const prevVal = out.length ? out[out.length - 1].val : '';
      if ((ctx.inArrayInit && (prevVal === '' || prevVal === ',' || prevVal === '[')) || prevVal === '=' || prevVal === ',' || prevVal === '[' || prevVal === 'return') {
        const bEnd = findMatchingBrace(bodyTokens, i);
        const innerJs = transpileSub(bodyTokens.slice(i + 1, bEnd), { inArrayInit: true });
        out.push({ type: 'raw', val: `[${innerJs}]` });
        i = bEnd + 1;
        continue;
      }
    }

    if (t.val === '.' && bodyTokens[i + 1]?.val === 'length' && bodyTokens[i + 2]?.val === '(' && bodyTokens[i + 3]?.val === ')') {
      out.push({ type: 'punct', val: '.' }, { type: 'ident', val: 'length' });
      i += 4;
      continue;
    }

    if (t.val === '.' && bodyTokens[i + 1]?.val === 'replace' && bodyTokens[i + 2]?.val === '(') {
      out.push({ type: 'punct', val: '.' }, { type: 'ident', val: '__jreplace' }, { type: 'punct', val: '(' });
      i += 3;
      continue;
    }

    if (t.val === 'String' && bodyTokens[i + 1]?.val === '.' && bodyTokens[i + 2]?.val === 'valueOf' && bodyTokens[i + 3]?.val === '(') {
      out.push({ type: 'ident', val: 'String' }, { type: 'punct', val: '(' });
      i += 4;
      continue;
    }

    if (t.val === 'String' && bodyTokens[i + 1]?.val === '.' && bodyTokens[i + 2]?.val === 'format' && bodyTokens[i + 3]?.val === '(') {
      out.push({ type: 'ident', val: '__javaFormat' }, { type: 'punct', val: '(' });
      i += 4;
      continue;
    }

    if (t.val === 'Boolean' && bodyTokens[i + 1]?.val === '.' && bodyTokens[i + 2]?.val === 'parseBoolean' && bodyTokens[i + 3]?.val === '(') {
      out.push({ type: 'ident', val: '__parseBoolean' }, { type: 'punct', val: '(' });
      i += 4;
      continue;
    }

    if (t.val === 'this' && bodyTokens[i + 1]?.val === '.' && bodyTokens[i + 2]?.val === 'getClass') {
      out.push({ type: 'raw', val: 'this.constructor.name' });
      i += 7;
      while (i < n && bodyTokens[i].val !== ')') i++;
      i++;
      continue;
    }

    if (t.type === 'ident' && ctx.className) {
      const prevVal = out.length ? out[out.length - 1].val : null;
      const nextVal = bodyTokens[i + 1]?.val;
      if (prevVal !== '.' && prevVal !== 'new' && prevVal !== 'let' && !locals.has(t.val)) {
        if (nextVal === '(') {
          if (ctx.staticMethods.has(t.val)) {
            out.push({ type: 'ident', val: ctx.className }, { type: 'punct', val: '.' }, t);
            i++;
            continue;
          }
          if (!ctx.isStatic && ctx.instanceMethods.has(t.val)) {
            out.push({ type: 'ident', val: 'this' }, { type: 'punct', val: '.' }, t);
            i++;
            continue;
          }
        } else {
          if (ctx.staticFields.has(t.val)) {
            out.push({ type: 'ident', val: ctx.className }, { type: 'punct', val: '.' }, t);
            i++;
            continue;
          }
          if (!ctx.isStatic && ctx.instanceFields.has(t.val)) {
            out.push({ type: 'ident', val: 'this' }, { type: 'punct', val: '.' }, t);
            i++;
            continue;
          }
        }
      }
    }

    out.push(t);
    i++;
  }

  return tokensToJsString(rewriteDivisionTokens(out, floatVars));
}

function tokensToJsString(toks) {
  let s = '';
  for (let i = 0; i < toks.length; i++) {
    const cur = toks[i];
    const prev = i > 0 ? toks[i - 1] : null;
    if (prev && needsSpace(prev, cur)) s += ' ';
    s += cur.val;
  }
  return s;
}

function needsSpace(a, b) {
  if (a.type === 'raw' || b.type === 'raw') return true;
  const wordLike = (t) => t.type === 'ident' || t.type === 'number';
  if (wordLike(a) && wordLike(b)) return true;
  if (a.val === 'return' && b.val !== ';') return true;
  if (a.val === 'new' || a.val === 'throw' || a.val === 'case') return true;
  if (b.val === 'instanceof' || a.val === 'instanceof') return true;
  if ((a.val === '+' && b.val === '+') || (a.val === '-' && b.val === '-')) return true;
  return false;
}

function sortClassesByInheritance(parsedClasses) {
  const byName = new Map(parsedClasses.map(c => [c.name, c]));
  const visited = new Set();
  const result = [];
  function visit(c) {
    if (visited.has(c.name)) return;
    visited.add(c.name);
    if (c.superClass && byName.has(c.superClass)) visit(byName.get(c.superClass));
    result.push(c);
  }
  parsedClasses.forEach(visit);
  return result;
}

function emitJsClass(cls, allClassesMap, allTypeNames) {
  const instanceFields = new Set();
  const staticFields = new Set();
  const instanceMethods = new Set();
  const staticMethods = new Set();

  let cur = cls;
  while (cur) {
    cur.fields.forEach(f => (f.isStatic ? staticFields : instanceFields).add(f.name));
    cur.methods.forEach(m => (m.isStatic ? staticMethods : instanceMethods).add(m.name));
    cur = cur.superClass ? allClassesMap.get(cur.superClass) : null;
  }

  const baseCtx = { allTypes: allTypeNames, className: cls.name, instanceFields, staticFields, instanceMethods, staticMethods, floatVars: new Set(cls.fields.filter(f => FLOAT_TYPE_NAMES.has(f.typeName) && !f.isArray).map(f => f.name)) };

  const instanceFieldInitLines = cls.fields
    .filter(f => !f.isStatic)
    .map(f => {
      const initJs = f.initTokens
        ? transpileBodyTokens(f.initTokens, { ...baseCtx, isStatic: false, params: [] })
        : defaultJavaValue(f.typeName, f.isArray);
      return `this.${f.name} = ${initJs};`;
    })
    .join('\n    ');

  let ctorCode = '';
  if (cls.constructors.length === 0) {
    ctorCode = `  constructor() {\n    ${cls.superClass ? 'super();' : ''}\n    ${instanceFieldInitLines}\n  }`;
  } else {
    const hasThisDelegation = cls.constructors.some(c => c.body[0]?.val === 'this' && c.body[1]?.val === '(');
    if (hasThisDelegation) {
      const initBranches = cls.constructors.map(c => {
        const bodyToks = [...c.body];
        let restStart = 0;
        let delegateArgs = null;
        if (bodyToks[0]?.val === 'this' && bodyToks[1]?.val === '(') {
          let pEnd = 2, d = 1;
          while (pEnd < bodyToks.length && d > 0) {
            if (bodyToks[pEnd].val === '(') d++;
            else if (bodyToks[pEnd].val === ')') d--;
            if (d > 0) pEnd++;
          }
          delegateArgs = transpileBodyTokens(bodyToks.slice(2, pEnd), { ...baseCtx, isStatic: false, params: c.params, floatParams: c.floatParams });
          restStart = pEnd + 2;
        } else if (bodyToks[0]?.val === 'super' && bodyToks[1]?.val === '(') {
          let pEnd = 2, d = 1;
          while (pEnd < bodyToks.length && d > 0) {
            if (bodyToks[pEnd].val === '(') d++;
            else if (bodyToks[pEnd].val === ')') d--;
            if (d > 0) pEnd++;
          }
          restStart = pEnd + 2;
        }
        const restJs = transpileBodyTokens(bodyToks.slice(restStart), { ...baseCtx, isStatic: false, params: c.params, floatParams: c.floatParams });
        const paramAssign = c.params.map((p, idx) => `let ${p} = __args[${idx}];`).join(' ');
        if (delegateArgs !== null) {
          return `    if (__args.length === ${c.params.length}) { ${paramAssign} this.__init_${cls.name}(${delegateArgs}); ${restJs} return; }`;
        }
        return `    if (__args.length === ${c.params.length}) { ${paramAssign} ${restJs} return; }`;
      }).join('\n');

      ctorCode = `  constructor(...__args) {\n    ${cls.superClass ? 'super();' : ''}\n    ${instanceFieldInitLines}\n    this.__init_${cls.name}(...__args);\n  }\n  __init_${cls.name}(...__args) {\n${initBranches}\n  }`;
    } else {
      const branches = cls.constructors.map(c => {
        const bodyToks = [...c.body];
        let superCallJs = cls.superClass ? 'super();' : '';
        if (bodyToks[0]?.val === 'super' && bodyToks[1]?.val === '(') {
          let pEnd = 2, d = 1;
          while (pEnd < bodyToks.length && d > 0) {
            if (bodyToks[pEnd].val === '(') d++;
            else if (bodyToks[pEnd].val === ')') d--;
            if (d > 0) pEnd++;
          }
          const argJs = transpileBodyTokens(bodyToks.slice(2, pEnd), { ...baseCtx, isStatic: false, params: c.params, floatParams: c.floatParams });
          superCallJs = `super(${argJs});`;
          bodyToks.splice(0, pEnd + 2);
        }
        const restJs = transpileBodyTokens(bodyToks, { ...baseCtx, isStatic: false, params: c.params, floatParams: c.floatParams });
        const paramAssign = c.params.map((p, idx) => `let ${p} = __args[${idx}];`).join(' ');
        return `    if (__args.length === ${c.params.length}) {\n      ${paramAssign}\n      ${superCallJs}\n      ${instanceFieldInitLines}\n      ${restJs}\n      return;\n    }`;
      });
      ctorCode = `  constructor(...__args) {\n${branches.join('\n')}\n    ${cls.superClass ? 'super();' : ''}\n    ${instanceFieldInitLines}\n  }`;
    }
  }

  const methodGroups = new Map();
  cls.methods.forEach(m => {
    const k = `${m.isStatic ? 'S:' : 'I:'}${m.name}`;
    if (!methodGroups.has(k)) methodGroups.set(k, []);
    methodGroups.get(k).push(m);
  });

  const methodsCode = Array.from(methodGroups.values()).map(group => {
    const first = group[0];
    const prefix = first.isStatic ? 'static ' : '';
    if (group.length === 1) {
      const jsBody = transpileBodyTokens(first.body, { ...baseCtx, isStatic: first.isStatic, params: first.params, floatParams: first.floatParams });
      return `  ${prefix}${first.name}(${first.params.join(', ')}) {\n    ${jsBody}\n  }`;
    }
    const branches = group.map(m => {
      const jsBody = transpileBodyTokens(m.body, { ...baseCtx, isStatic: m.isStatic, params: m.params, floatParams: m.floatParams });
      const assign = m.params.map((p, idx) => `let ${p} = __args[${idx}];`).join(' ');
      return `    if (__args.length === ${m.params.length}) { ${assign}\n      ${jsBody}\n    }`;
    }).join('\n');
    return `  ${prefix}${first.name}(...__args) {\n${branches}\n  }`;
  }).join('\n');

  const staticFieldsCode = cls.fields
    .filter(f => f.isStatic)
    .map(f => {
      const initJs = f.initTokens
        ? transpileBodyTokens(f.initTokens, { ...baseCtx, isStatic: true, params: [] })
        : defaultJavaValue(f.typeName, f.isArray);
      return `${cls.name}.${f.name} = ${initJs};`;
    })
    .join('\n');

  const ext = cls.superClass ? ` extends ${cls.superClass}` : '';
  return `class ${cls.name}${ext} {\n${ctorCode}\n${methodsCode}\n}\n${staticFieldsCode}`;
}

function compileJavaProgram(javaSource, options = {}) {
  const combinedSource = (options.providedCode ? options.providedCode + '\n\n' : '') + javaSource;
  const tokens = tokenizeJava(combinedSource);
  const rawClasses = parseJavaClasses(tokens);

  if (rawClasses.length === 0) {
    throw new Error('Keine gültige Java-Klasse gefunden. Achte auf "public class ... { ... }".');
  }

  const allTypeNames = new Set(JAVA_PRIMITIVE_AND_STD_TYPES);
  rawClasses.forEach(c => allTypeNames.add(c.name));

  const parsedClasses = rawClasses.map(c => parseClassMembers(c, allTypeNames));
  const sortedClasses = sortClassesByInheritance(parsedClasses);
  const allClassesMap = new Map(sortedClasses.map(c => [c.name, c]));

  const primaryClass = parsedClasses[parsedClasses.length - 1];
  const targetMethodName = options.methodName || null;

  let targetOwnerClass = null;
  let mainOwnerClass = null;
  let callsTargetMethod = false;

  for (const c of parsedClasses) {
    if (targetMethodName && c.methods.some(m => m.name === targetMethodName)) {
      targetOwnerClass = c;
    }
    const mm = c.methods.find(m => m.name === 'main');
    if (mm) {
      mainOwnerClass = c;
      if (targetMethodName) {
        for (let i = 0; i < mm.body.length - 1; i++) {
          if (mm.body[i].type === 'ident' && mm.body[i].val === targetMethodName && mm.body[i + 1].val === '(') {
            callsTargetMethod = true;
            break;
          }
        }
      }
    }
  }

  const userTokens = tokenizeJava(javaSource);
  const usesArrayList = userTokens.some(t => t.type === 'ident' && t.val === 'ArrayList');

  const jsClassesCode = sortedClasses.map(c => emitJsClass(c, allClassesMap, allTypeNames)).join('\n\n');
  const exportMap = sortedClasses.map(c => `${c.name}`).join(', ');

  const wrapperCode = `
    "use strict";
    let __stdout = "";
    let __stdinStr = "";
    let __scannerCount = 0;
    let __loopCount = 0;
    const __MAX_LOOPS = 150000;

    let __debugTrace = [];
    let __curDebugFrame = null;
    const __MAX_DEBUG_STEPS = 2500;
    function __dbgClone(v) {
      if (v === null || v === undefined) return v;
      if (typeof v === "number" || typeof v === "boolean" || typeof v === "string") return v;
      if (Array.isArray(v)) {
        try { return JSON.parse(JSON.stringify(v)); } catch (e) { return "[Array]"; }
      }
      if (typeof v === "object") {
        if (v._arr && Array.isArray(v._arr)) return "ArrayList" + JSON.stringify(v._arr);
        if (typeof v.toString === "function" && v.toString !== Object.prototype.toString) return String(v.toString());
        return v.constructor ? v.constructor.name : "[Object]";
      }
      return String(v);
    }
    function __dbgBegin(line) {
      if (__debugTrace.length >= __MAX_DEBUG_STEPS) { __curDebugFrame = null; return; }
      __curDebugFrame = { line: line, vars: {}, stdout: __stdout };
    }
    function __dbgV(name, val) {
      if (!__curDebugFrame) return;
      if (typeof val === "function") return;
      __curDebugFrame.vars[name] = __dbgClone(val);
    }
    function __dbgEnd() {
      if (!__curDebugFrame) return;
      __curDebugFrame.stdout = __stdout;
      __debugTrace.push(__curDebugFrame);
      __curDebugFrame = null;
    }


    function __guard() {
      if (++__loopCount > __MAX_LOOPS) {
        throw new Error("Endlosschleife erkannt (> 150.000 Durchläufe). Prüfe deine Schleifenbedingung!");
      }
      return true;
    }
    function __div(a, b) {
      if (b === 0) throw new Error("ArithmeticException: Division durch 0!");
      if (Number.isInteger(a) && Number.isInteger(b)) return Math.trunc(a / b);
      return a / b;
    }
    function __sub(a, b) {
      if (typeof a === "string" && a.length === 1 && typeof b === "string" && b.length === 1) {
        return a.charCodeAt(0) - b.charCodeAt(0);
      }
      return a - b;
    }
    function __toInt(v) {
      if (typeof v === "string" && v.length === 1) return v.charCodeAt(0);
      return Math.trunc(Number(v));
    }
    function __toDouble(v) {
      if (typeof v === "string" && v.length === 1) return v.charCodeAt(0);
      return Number(v);
    }
    function __toChar(v) {
      if (typeof v === "number") return String.fromCharCode(v);
      return String(v).charAt(0);
    }
    function __parseBoolean(v) {
      return String(v).trim().toLowerCase() === "true";
    }
    function __javaFormat(fmt, ...args) { return javaFormatString(fmt, args); }

    class IllegalArgumentException extends Error { constructor(msg) { super(msg); this.name = "IllegalArgumentException"; } }
    class RuntimeException extends Error { constructor(msg) { super(msg); this.name = "RuntimeException"; } }

    const Locale = { US: "en-US", GERMANY: "de-DE", ENGLISH: "en" };

    class Scanner {
      constructor(source) {
        if (source === System.in) __scannerCount++;
        const raw = (source === System.in) ? __stdinStr : String(source ?? "");
        this.buf = raw.replace(/\\r\\n/g, "\\n").replace(/\\r/g, "\\n");
        this.pos = 0;
        this.readCount = 0;
        this._delimRe = /\\s/;
      }
      useLocale() { return this; }
      useDelimiter(pat) {
        if (typeof pat === "string" && pat.length > 0) {
          this._delimRe = new RegExp(pat);
        }
        return this;
      }
      _isDelim(ch) { return this._delimRe.test(ch); }
      _skipDelims() { while (this.pos < this.buf.length && this._isDelim(this.buf[this.pos])) this.pos++; }
      _peekToken() {
        let p = this.pos;
        while (p < this.buf.length && this._isDelim(this.buf[p])) p++;
        if (p >= this.buf.length) return null;
        let q = p;
        while (q < this.buf.length && !this._isDelim(this.buf[q])) q++;
        return this.buf.slice(p, q);
      }
      hasNext() { return this._peekToken() !== null; }
      hasNextInt() { const t = this._peekToken(); return t !== null && /^-?\\d+$/.test(t); }
      hasNextLong() { return this.hasNextInt(); }
      hasNextDouble() { const t = this._peekToken(); return t !== null && !isNaN(Number(t.replace(",", "."))); }
      hasNextBoolean() { const t = this._peekToken(); return t !== null && /^(true|false)$/i.test(t); }
      hasNextLine() { return this.pos < this.buf.length; }
      next() {
        this._skipDelims();
        if (this.pos >= this.buf.length) {
          throw new Error("NoSuchElementException: Eingabe #" + (this.readCount + 1) + " fehlt! Gib mehrere Werte im System.in-Feld untereinander (Enter) oder mit Leerzeichen getrennt ein, oder klicke auf 'Beispiel einfügen'.");
        }
        const start = this.pos;
        while (this.pos < this.buf.length && !this._isDelim(this.buf[this.pos])) this.pos++;
        this.readCount++;
        return this.buf.slice(start, this.pos);
      }
      nextInt() {
        const tok = this.next();
        if (!/^-?\\d+$/.test(tok)) throw new Error("InputMismatchException (Eingabe #" + this.readCount + "): '" + tok + "' ist kein gültiger int.");
        return parseInt(tok, 10);
      }
      nextLong() { return this.nextInt(); }
      nextShort() { return this.nextInt(); }
      nextByte() { return this.nextInt(); }
      nextDouble() {
        const tok = this.next().replace(",", ".");
        const val = Number(tok);
        if (isNaN(val)) throw new Error("InputMismatchException (Eingabe #" + this.readCount + "): '" + tok + "' ist kein gültiger double.");
        return val;
      }
      nextFloat() { return this.nextDouble(); }
      nextBoolean() {
        const tok = this.next().toLowerCase();
        if (tok !== "true" && tok !== "false") throw new Error("InputMismatchException (Eingabe #" + this.readCount + "): '" + tok + "' ist kein gültiger boolean.");
        return tok === "true";
      }
      nextChar() {
        throw new Error("Compilerfehler: Scanner hat keine Methode nextChar()! Nutze stattdessen: String s = sc.next(); char c = s.charAt(0);");
      }
      nextLine() {
        if (this.pos >= this.buf.length) {
          throw new Error("NoSuchElementException: Keine weitere Zeile (Eingabe #" + (this.readCount + 1) + ") für Scanner.nextLine() vorhanden!");
        }
        const nl = this.buf.indexOf("\\n", this.pos);
        let line;
        if (nl === -1) { line = this.buf.slice(this.pos); this.pos = this.buf.length; }
        else { line = this.buf.slice(this.pos, nl); this.pos = nl + 1; }
        this.readCount++;
        return line;
      }
      close() {}
    }

    class ArrayList {
      constructor() { this._arr = []; }
      add(v) { this._arr.push(v); return true; }
      get(i) { return this._arr[i]; }
      set(i, v) { const old = this._arr[i]; this._arr[i] = v; return old; }
      size() { return this._arr.length; }
      remove(i) { return this._arr.splice(i, 1)[0]; }
      contains(v) { return this._arr.includes(v); }
      isEmpty() { return this._arr.length === 0; }
      clear() { this._arr = []; }
      toString() { return "[" + this._arr.map(x => String(x)).join(", ") + "]"; }
      [Symbol.iterator]() { return this._arr[Symbol.iterator](); }
    }

    class StringBuilder {
      constructor(init) { this._s = init !== undefined ? String(init) : ""; }
      append(v) { this._s += String(v); return this; }
      reverse() { this._s = this._s.split("").reverse().join(""); return this; }
      toString() { return this._s; }
      get length() { return this._s.length; }
    }

    const Arrays = {
      toString: (a) => a === null ? "null" : "[" + a.map(x => String(x)).join(", ") + "]",
      deepToString: (a) => JSON.stringify(a),
      copyOf: (a, newLen) => {
        const res = new Array(newLen).fill(null);
        for (let i = 0; i < Math.min(a.length, newLen); i++) res[i] = a[i];
        return res;
      },
      copyOfRange: (a, from, to) => a.slice(from, to),
      equals: (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]),
      deepEquals: (a, b) => JSON.stringify(a) === JSON.stringify(b),
      sort: (a) => a.sort((x, y) => (typeof x === "number" && typeof y === "number") ? x - y : String(x).localeCompare(String(y))),
      fill: (a, v) => a.fill(v),
    };

    const System = {
      in: { __isSystemIn: true },
      currentTimeMillis: () => Date.now(),
      out: {
        print: function(v) { if (arguments.length > 0) __stdout += String(v); },
        println: function(v) { __stdout += (arguments.length === 0 ? "\\n" : String(v) + "\\n"); },
        printf: function(fmt, ...args) { __stdout += javaFormatString(fmt, args); }
      }
    };

    const Character = {
      toLowerCase: (c) => String(c).toLowerCase(),
      toUpperCase: (c) => String(c).toUpperCase(),
      isLetter: (c) => /^[a-zA-ZäöüÄÖÜß]$/.test(String(c)),
      isDigit: (c) => /^[0-9]$/.test(String(c)),
      isLetterOrDigit: (c) => /^[a-zA-Z0-9äöüÄÖÜß]$/.test(String(c)),
      isWhitespace: (c) => /^\\s$/.test(String(c)),
      isUpperCase: (c) => /^[A-ZÄÖÜ]$/.test(String(c)),
      isLowerCase: (c) => /^[a-zäöüß]$/.test(String(c))
    };

    const Integer = {
      parseInt: (s) => {
        const val = parseInt(String(s).trim(), 10);
        if (isNaN(val)) throw new Error("NumberFormatException: " + s);
        return val;
      },
      valueOf: (s) => Integer.parseInt(s),
      toString: (n) => String(n),
      toBinaryString: (n) => (n >>> 0).toString(2),
      MAX_VALUE: 2147483647,
      MIN_VALUE: -2147483648
    };

    const Double = {
      parseDouble: (s) => {
        const val = Number(String(s).trim().replace(",", "."));
        if (isNaN(val)) throw new Error("NumberFormatException: " + s);
        return val;
      },
      valueOf: (s) => Double.parseDouble(s),
      MAX_VALUE: Number.MAX_VALUE,
      MIN_VALUE: Number.MIN_VALUE
    };

    ${jsClassesCode}

    const __classes = { ${exportMap} };

    return {
      classes: __classes,
      runMethod: ${targetOwnerClass ? `function(__args) {
        __stdout = ""; __stdinStr = ""; __loopCount = 0; __scannerCount = 0;
        const cloned = __args.map(a => Array.isArray(a) ? JSON.parse(JSON.stringify(a)) : a);
        const __result = ${targetOwnerClass.name}.${targetMethodName}.apply(${targetOwnerClass.name}, cloned);
        return { result: __result, stdout: __stdout };
      }` : 'null'},
      runMain: ${mainOwnerClass ? `function(__stdin) {
        __stdout = ""; __stdinStr = String(__stdin ?? ""); __loopCount = 0; __scannerCount = 0; __debugTrace = []; __curDebugFrame = null;
        ${mainOwnerClass.name}.main([]);
        return { stdout: __stdout, scannerCount: __scannerCount, trace: __debugTrace };
      }` : 'null'},
      runHarness: function(fn) {
        __stdout = ""; __stdinStr = ""; __loopCount = 0; __scannerCount = 0;
        return fn(__classes, () => __stdout);
      }
    };
  `;

  let factory;
  try {
    factory = new Function('javaFormatString', wrapperCode);
  } catch (syntaxErr) {
    throw new Error(`Kompilierungsfehler (Syntax): ${syntaxErr.message}`);
  }
  const compiled = factory(javaFormatString);
  return {
    primaryClassName: primaryClass.name,
    classes: compiled.classes,
    hasTarget: Boolean(targetOwnerClass),
    hasMain: Boolean(mainOwnerClass),
    callsTargetMethod,
    usesArrayList,
    runMethod: compiled.runMethod,
    runMain: compiled.runMain,
    runHarness: compiled.runHarness,
  };
}

function normalizeMultiline(str) {
  let clean = String(str).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  while (clean.endsWith('\n')) clean = clean.slice(0, -1);
  return clean.split('\n').map(line => line.replace(/[ \t]+$/, '')).join('\n');
}

function deepValuesEqual(actual, expected) {
  if (typeof actual === 'number' && typeof expected === 'number') {
    if (Number.isNaN(actual) && Number.isNaN(expected)) return true;
    return Math.abs(actual - expected) < 1e-4;
  }
  if (Array.isArray(actual) && Array.isArray(expected)) {
    if (actual.length !== expected.length) return false;
    for (let i = 0; i < actual.length; i++) {
      if (!deepValuesEqual(actual[i], expected[i])) return false;
    }
    return true;
  }
  return actual === expected;
}

function matchMainOutput(actualRaw, expectedRaw, returnType) {
  if (returnType === 'void' || String(expectedRaw).includes('\n')) {
    const normActual = normalizeMultiline(actualRaw);
    const normExpected = normalizeMultiline(expectedRaw);
    if (normActual === normExpected) return { passed: true, actual: normActual, expected: normExpected };

    const expLines = normExpected.split('\n');
    const actLines = normActual.split('\n');
    if (actLines.length > expLines.length) {
      const tail = actLines.slice(actLines.length - expLines.length).join('\n');
      if (tail === normExpected) return { passed: true, actual: normActual, expected: normExpected };
    }
    if (actLines.length === expLines.length && actLines[0].includes(':') && !expLines[0].includes(':')) {
      const strippedFirst = actLines[0].replace(/^[^*+\d]*:\s?/, '');
      if ([strippedFirst, ...actLines.slice(1)].join('\n') === normExpected) {
        return { passed: true, actual: normActual, expected: normExpected };
      }
    }
    return { passed: false, actual: normActual, expected: normExpected };
  }

  const normExpected = String(expectedRaw).trim();
  const normActual = String(actualRaw).replace(/\r\n/g, '\n').trim();
  if (normActual === normExpected) return { passed: true, actual: normActual, expected: normExpected };

  const lines = normActual.split('\n').map(l => l.trim()).filter(Boolean);
  const last = lines[lines.length - 1] || '';
  if (last === normExpected) return { passed: true, actual: normActual, expected: normExpected };
  if (last.includes(':')) {
    const after = last.slice(last.lastIndexOf(':') + 1).trim();
    if (after === normExpected) return { passed: true, actual: normActual, expected: normExpected };
  }
  if (normActual.includes(normExpected)) {
    return { passed: true, actual: normActual, expected: normExpected };
  }
  if (/^-?\d+(\.\d+)?$/.test(normExpected)) {
    const nums = last.match(/-?\d+(?:\.\d+)?/g);
    if (nums && nums.length > 0) {
      const lastNum = parseFloat(nums[nums.length - 1]);
      if (Math.abs(lastNum - parseFloat(normExpected)) < 1e-3) {
        return { passed: true, actual: normActual, expected: normExpected };
      }
    }
  }
  return { passed: false, actual: normActual, expected: normExpected };
}
