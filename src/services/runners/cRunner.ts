import { ExecutionResult } from '../../types';

/**
 * Client-Side C Execution Simulator and Transpiler for DualDev.
 * Supports:
 * - #include stripping & #define constants
 * - int main() / void main() entry point
 * - printf / puts / putchar with format specifiers (%d, %i, %ld, %f, %.Nf, %lf, %c, %s, %p, %%)
 * - Primitive types (int, float, double, char, long, short, unsigned, const, size_t)
 * - 1D and 2D arrays, char strings, sizeof(arr)/sizeof(arr[0])
 * - struct and typedef struct declarations & field access
 * - Functions (typed & void), recursion, and basic pointers (&var, *ptr, swap/pass-by-ref)
 * - Control flow (if/else/switch) and loops (for, while, do-while, break/continue)
 * - Math & string helpers (sqrt, pow, abs, fabs, ceil, floor, strlen, strcmp, strcpy, strcat)
 */
export async function runCCode(rawCode: string): Promise<ExecutionResult> {
  const startTime = performance.now();
  const output: string[] = [];

  if (!rawCode || rawCode.trim().length === 0) {
    return {
      stdout: '',
      stderr: 'Aviso: Nenhum código fornecido para execução.',
      executionTimeMs: 0,
    };
  }

  try {
    const transpiledJs = transpileCToJs(rawCode);

    const __printf = (formatStr: string, ...args: any[]) => {
      let argIdx = 0;
      const fmt = String(formatStr);
      let result = '';
      for (let i = 0; i < fmt.length; i++) {
        if (fmt[i] === '%' && i + 1 < fmt.length) {
          if (fmt[i + 1] === '%') {
            result += '%';
            i++;
            continue;
          }
          const slice = fmt.slice(i);
          const match = slice.match(/^%([+\-#0 ]*)(\d*)(?:\.(\d+))?(hh|h|ll|l|z)?([diuoxXfFeEgGaAcspn])/);
          if (match) {
            const precision = match[3] !== undefined ? parseInt(match[3], 10) : undefined;
            const spec = match[5];
            const val = argIdx < args.length ? args[argIdx++] : '';

            if (spec === 'd' || spec === 'i' || spec === 'u') {
              result += String(Math.trunc(Number(val) || 0));
            } else if (spec === 'f' || spec === 'F' || spec === 'e' || spec === 'E' || spec === 'g' || spec === 'G') {
              const num = Number(val);
              if (Number.isNaN(num)) {
                result += '0.000000';
              } else if (precision !== undefined) {
                result += num.toFixed(precision);
              } else {
                result += num.toFixed(6);
              }
            } else if (spec === 'c') {
              result += typeof val === 'number' ? String.fromCharCode(val) : String(val).charAt(0);
            } else if (spec === 's') {
              result += String(val);
            } else if (spec === 'p') {
              result += val && val.__addr ? val.__addr : '0x7ffe0040';
            } else if (spec === 'x' || spec === 'X') {
              const hex = Math.trunc(Number(val) || 0).toString(16);
              result += spec === 'X' ? hex.toUpperCase() : hex;
            } else {
              result += String(val);
            }
            i += match[0].length - 1;
            continue;
          }
        }
        result += fmt[i];
      }
      output.push(result);
    };

    const __puts = (str: any) => {
      output.push(String(str) + '\n');
    };

    const __putchar = (ch: any) => {
      output.push(typeof ch === 'number' ? String.fromCharCode(ch) : String(ch).charAt(0));
    };

    let addrCounter = 0x7ffe1000;
    const __ref = (getter: () => any, setter: (v: any) => void) => {
      const addr = '0x' + (addrCounter += 4).toString(16);
      return {
        __isRef: true,
        __addr: addr,
        get _v() {
          return getter();
        },
        set _v(val: any) {
          setter(val);
        },
        toString() {
          return addr;
        },
      };
    };

    const __strlen = (s: any) => String(s ?? '').length;
    const __strcmp = (a: any, b: any) => {
      const sa = String(a ?? '');
      const sb = String(b ?? '');
      if (sa === sb) return 0;
      return sa < sb ? -1 : 1;
    };

    const runnerFunction = new Function(
      '__printf',
      '__puts',
      '__putchar',
      '__ref',
      '__strlen',
      '__strcmp',
      'Math',
      `
      "use strict";
      const sqrt = Math.sqrt;
      const pow = Math.pow;
      const abs = Math.abs;
      const fabs = Math.abs;
      const ceil = Math.ceil;
      const floor = Math.floor;
      const round = Math.round;
      const fmax = Math.max;
      const fmin = Math.min;
      const strlen = __strlen;
      const strcmp = __strcmp;
      ${transpiledJs}
      `
    );

    runnerFunction(__printf, __puts, __putchar, __ref, __strlen, __strcmp, Math);

    const executionTimeMs = Math.round(performance.now() - startTime);
    return {
      stdout: output.join(''),
      executionTimeMs: Math.max(1, executionTimeMs),
    };
  } catch (err: any) {
    const executionTimeMs = Math.round(performance.now() - startTime);
    let errorMessage = err?.message || String(err);

    if (errorMessage.includes('Unexpected identifier') || errorMessage.includes('Unexpected token')) {
      errorMessage = 'Erro de Sintaxe C: Verifique ponto e vírgula (;), chaves { }, tipos e declarações.';
    } else if (errorMessage.includes('is not defined')) {
      const match = errorMessage.match(/(\w+) is not defined/);
      const varName = match ? match[1] : '';
      errorMessage = `Símbolo não encontrado em C: '${varName}' não foi declarado ou incluído.`;
    }

    return {
      stdout: output.join(''),
      stderr: errorMessage,
      error: errorMessage,
      executionTimeMs: Math.max(1, executionTimeMs),
    };
  }
}

function transpileCToJs(raw: string): string {
  // 1. Strip block & line comments outside strings, and mask string/char literals
  const literals: string[] = [];
  let code = maskCommentsAndStrings(raw, literals);

  // 2. Process #define constants and strip #include / other preprocessor lines
  const defines: Array<{ name: string; value: string }> = [];
  const lines = code.split('\n');
  const keptLines: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    const defMatch = trimmed.match(/^#define\s+([A-Za-z_]\w*)\s+(.+)$/);
    if (defMatch) {
      defines.push({ name: defMatch[1], value: defMatch[2].trim() });
      continue;
    }
    if (trimmed.startsWith('#')) {
      continue;
    }
    keptLines.push(line);
  }
  code = keptLines.join('\n');

  for (const def of defines) {
    const re = new RegExp(`\\b${def.name}\\b`, 'g');
    code = code.replace(re, def.value);
  }

  // 3. Collect struct definitions (`typedef struct { ... } Name;` and `struct Name { ... };`)
  const structSchemas: Record<string, Array<{ name: string; defaultVal: string }>> = {};

  code = code.replace(
    /typedef\s+struct\s*(?:[A-Za-z_]\w*)?\s*\{([\s\S]*?)\}\s*([A-Za-z_]\w*)\s*;/g,
    (_, body, structName) => {
      structSchemas[structName] = parseStructFields(body);
      return buildStructFactory(structName, structSchemas[structName]);
    }
  );

  code = code.replace(
    /struct\s+([A-Za-z_]\w*)\s*\{([\s\S]*?)\}\s*;/g,
    (_, structName, body) => {
      structSchemas[structName] = parseStructFields(body);
      return buildStructFactory(structName, structSchemas[structName]);
    }
  );

  // 4. Collect pointer variable names (from declarations like `int *p`, `double *ptr`, etc.)
  const pointerNames = new Set<string>();
  const ptrDeclRegex =
    /\b(?:const\s+)?(?:unsigned\s+|signed\s+|short\s+|long\s+)*(?:int|float|double|char|void|size_t)\s*\*+\s*([A-Za-z_]\w*)/g;
  let pm: RegExpExecArray | null;
  while ((pm = ptrDeclRegex.exec(code)) !== null) {
    pointerNames.add(pm[1]);
  }
  // Also catch multiple pointers on one line like `int *a, *b`
  const extraPtrRegex = /,\s*\*+\s*([A-Za-z_]\w*)/g;
  while ((pm = extraPtrRegex.exec(code)) !== null) {
    pointerNames.add(pm[1]);
  }

  // 5. Rewrite struct variable declarations
  for (const structName of Object.keys(structSchemas)) {
    // Array of structs: struct Aluno turma[3] = { ... };
    const arrInitRe = new RegExp(
      `(?:struct\\s+)?\\b${structName}\\s+([A-Za-z_]\\w*)\\s*\\[[^\\]]*\\]\\s*=\\s*\\{([\\s\\S]*?)\\}\\s*;`,
      'g'
    );
    code = code.replace(arrInitRe, (_, varName, items) => {
      return `let ${varName} = [${splitTopLevelBraces(items)
        .map((item) => `__make_${structName}(${stripOuterBraces(item)})`)
        .join(', ')}];`;
    });

    const arrEmptyRe = new RegExp(
      `(?:struct\\s+)?\\b${structName}\\s+([A-Za-z_]\\w*)\\s*\\[([^\\]]+)\\]\\s*;`,
      'g'
    );
    code = code.replace(arrEmptyRe, (_, varName, size) => {
      return `let ${varName} = Array.from({ length: ${size} }, () => __make_${structName}());`;
    });

    // Struct with initializer: struct Aluno a1 = {"Ana", 20, 9.5};
    const initRe = new RegExp(
      `(?:struct\\s+)?\\b${structName}\\s+([A-Za-z_]\\w*)\\s*=\\s*\\{([\\s\\S]*?)\\}\\s*;`,
      'g'
    );
    code = code.replace(initRe, (_, varName, args) => {
      return `let ${varName} = __make_${structName}(${args});`;
    });

    // Struct without initializer: struct Aluno a1;
    const uninitRe = new RegExp(
      `(?:struct\\s+)?\\b${structName}\\s+([A-Za-z_]\\w*)\\s*;`,
      'g'
    );
    code = code.replace(uninitRe, (_, varName) => {
      return `let ${varName} = __make_${structName}();`;
    });

    // Struct function parameter: (struct Aluno a)
    const paramRe = new RegExp(`(?:struct\\s+)?\\b${structName}\\s+([A-Za-z_]\\w*)`, 'g');
    code = code.replace(paramRe, '$1');
  }

  // 6. Rewrite sizeof(arr) / sizeof(arr[0]) -> arr.length
  code = code.replace(
    /sizeof\s*\(\s*([A-Za-z_]\w*)\s*\)\s*\/\s*sizeof\s*\(\s*\1\s*\[\s*0\s*\]\s*\)/g,
    '$1.length'
  );

  // 7. Rewrite strcpy(dest, src) & strcat(dest, src)
  code = code.replace(/\bstrcpy\s*\(\s*([A-Za-z_]\w*)\s*,\s*([^)]+)\)/g, '($1 = String($2))');
  code = code.replace(/\bstrcat\s*\(\s*([A-Za-z_]\w*)\s*,\s*([^)]+)\)/g, '($1 = String($1) + String($2))');

  // 8. Rewrite printf, puts, putchar
  code = code.replace(/\bprintf\s*\(/g, '__printf(');
  code = code.replace(/\bputs\s*\(/g, '__puts(');
  code = code.replace(/\bputchar\s*\(/g, '__putchar(');

  // 9. Rewrite C casts: (int)(expr) or (int)var, (double), (float), (long)
  code = code.replace(/\(\s*(?:int|long|short|unsigned)\s*\)\s*(\([^)]+\)|[A-Za-z_]\w*(?:\([^)]*\))?|\d+(?:\.\d+)?)/g, 'Math.trunc($1)');
  code = code.replace(/\(\s*(?:double|float)\s*\)\s*(\([^)]+\)|[A-Za-z_]\w*(?:\([^)]*\))?|\d+)/g, 'Number($1)');

  // 10. Rewrite function declarations: `int soma(int a, int b) {` or `void mostrar(void) {`
  const C_TYPES = '(?:const\\s+)?(?:unsigned\\s+|signed\\s+|short\\s+|long\\s+)*(?:int|float|double|char|void|size_t|long\\s+long)';

  // Remove standalone function forward declarations like `int soma(int a, int b);`
  code = code.replace(
    new RegExp(`^[ \\t]*${C_TYPES}\\s*\\*?\\s*[A-Za-z_]\\w*\\s*\\([^;{}]*\\)\\s*;`, 'gm'),
    ''
  );

  // Function definitions
  code = code.replace(
    new RegExp(`\\b${C_TYPES}\\s*\\*?\\s*([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
    (_, fnName, params) => {
      const cleanParams = cleanCParams(params);
      return `function ${fnName}(${cleanParams}) {`;
    }
  );

  // 11. Rewrite char arrays (strings) BEFORE numeric arrays
  // char nome[] = "DualDev"; or char nome[50] = "DualDev";
  code = code.replace(
    /\b(?:const\s+)?char\s+([A-Za-z_]\w*)\s*\[\s*\d*\s*\]\s*=\s*(__STR_\d+__)\s*;/g,
    'let $1 = $2;'
  );
  // char nome[50];
  code = code.replace(
    /\bchar\s+([A-Za-z_]\w*)\s*\[\s*\d+\s*\]\s*;/g,
    'let $1 = "";'
  );

  // 12. Rewrite 2D arrays
  // int mat[2][3] = {{1, 2, 3}, {4, 5, 6}};
  code = code.replace(
    new RegExp(`\\b${C_TYPES}\\s+([A-Za-z_]\\w*)\\s*\\[[^\\]]*\\]\\s*\\[[^\\]]*\\]\\s*=\\s*\\{([\\s\\S]*?)\\}\\s*;`, 'g'),
    (_, varName, body) => {
      const rows = splitTopLevelBraces(body).map((r) => `[${stripOuterBraces(r)}]`);
      return `let ${varName} = [${rows.join(', ')}];`;
    }
  );
  // int mat[2][3];
  code = code.replace(
    new RegExp(`\\b${C_TYPES}\\s+([A-Za-z_]\\w*)\\s*\\[([^\\]]+)\\]\\s*\\[([^\\]]+)\\]\\s*;`, 'g'),
    (_, varName, rows, cols) => {
      return `let ${varName} = Array.from({ length: ${rows} }, () => new Array(${cols}).fill(0));`;
    }
  );

  // 13. Rewrite 1D arrays
  // int nums[] = {1, 2, 3}; or int nums[5] = {1, 2};
  code = code.replace(
    new RegExp(`\\b${C_TYPES}\\s+([A-Za-z_]\\w*)\\s*\\[\\s*(\\d*)\\s*\\]\\s*=\\s*\\{([\\s\\S]*?)\\}\\s*;`, 'g'),
    (_, varName, sizeStr, items) => {
      const trimmed = items.trim();
      if (sizeStr && trimmed === '0') {
        return `let ${varName} = new Array(${sizeStr}).fill(0);`;
      }
      return `let ${varName} = [${trimmed}];`;
    }
  );
  // int nums[5];
  code = code.replace(
    new RegExp(`\\b${C_TYPES}\\s+([A-Za-z_]\\w*)\\s*\\[([^\\]]+)\\]\\s*;`, 'g'),
    (_, varName, size) => `let ${varName} = new Array(${size}).fill(0);`
  );

  // 14. Rewrite scalar and pointer variable declarations
  // Handle `const TYPE name = val;`
  code = code.replace(
    /\bconst\s+(?:unsigned\s+|signed\s+|short\s+|long\s+)*(?:int|float|double|char|size_t)\s+([A-Za-z_]\w*\s*=)/g,
    'const $1'
  );

  // Handle `for (int i = 0; ...)` -> `for (let i = 0; ...)`
  code = code.replace(
    new RegExp(`\\bfor\\s*\\(\\s*${C_TYPES}\\s+`, 'g'),
    'for (let '
  );

  // Handle general variable declarations: `int x = 10, *p = &x;` or `int temp = *a;`
  code = code.replace(
    new RegExp(`\\b${C_TYPES}\\s+([^;{}]+;)`, 'g'),
    (_, rest) => {
      const parts = splitTopLevelCommas(rest.slice(0, -1));
      const cleanedParts = parts.map((p) => p.replace(/^\s*\*+\s*([A-Za-z_]\w*)/, '$1'));
      return `let ${cleanedParts.join(', ')};`;
    }
  );

  // 15. Handle `&var` address-of operator (when not bitwise `a & b` or `&&`)
  code = code.replace(/(^|[=(,\s!?:])&\s*([A-Za-z_]\w*)/g, (_, prefix, varName) => {
    return `${prefix}__ref(() => ${varName}, (__val) => { ${varName} = __val; })`;
  });

  // 16. Handle pointer dereference `*ptr` for known pointer variables
  if (pointerNames.size > 0) {
    const ptrAlt = Array.from(pointerNames).join('|');
    const derefRegex = new RegExp(
      `(^|[=(,+\\-*/%<>!&|?:\\s\\n])\\*\\s*(${ptrAlt})\\b`,
      'g'
    );
    code = code.replace(derefRegex, '$1$2._v');
  }

  // 17. Restore string/char literals and add main() auto-invocation
  code = restoreStrings(code, literals);

  if (/\bfunction\s+main\s*\(/.test(code)) {
    code += '\nmain();\n';
  }

  return code;
}

function cleanCParams(params: string): string {
  const trimmed = params.trim();
  if (!trimmed || trimmed === 'void') return '';
  return trimmed
    .split(',')
    .map((p) => {
      let clean = p.trim();
      // Remove array brackets like `int arr[]` or `char s[]`
      clean = clean.replace(/\[\s*\d*\s*\]/g, '');
      // Extract last identifier
      const match = clean.match(/([A-Za-z_]\w*)\s*$/);
      return match ? match[1] : clean;
    })
    .filter(Boolean)
    .join(', ');
}

function parseStructFields(body: string): Array<{ name: string; defaultVal: string }> {
  const fields: Array<{ name: string; defaultVal: string }> = [];
  const statements = body.split(';');
  for (const stmt of statements) {
    const t = stmt.trim();
    if (!t) continue;
    const isCharArr = /\bchar\b/.test(t) && /\[/.test(t);
    const cleaned = t.replace(/\[[^\]]*\]/g, '').replace(/\*+/g, ' ');
    const parts = cleaned.split(',');
    for (let i = 0; i < parts.length; i++) {
      const m = parts[i].trim().match(/([A-Za-z_]\w*)$/);
      if (m) {
        fields.push({ name: m[1], defaultVal: isCharArr ? '""' : '0' });
      }
    }
  }
  return fields;
}

function buildStructFactory(name: string, fields: Array<{ name: string; defaultVal: string }>): string {
  const entries = fields
    .map((f, idx) => `${f.name}: arguments.length > ${idx} ? arguments[${idx}] : ${f.defaultVal}`)
    .join(', ');
  return `function __make_${name}() { return { ${entries} }; }`;
}

function splitTopLevelCommas(text: string): string[] {
  const items: string[] = [];
  let parenDepth = 0;
  let braceDepth = 0;
  let current = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth--;
    else if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth--;
    if (ch === ',' && parenDepth === 0 && braceDepth === 0) {
      items.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) items.push(current.trim());
  return items;
}

function splitTopLevelBraces(text: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let current = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    if (ch === ',' && depth === 0) {
      if (current.trim()) items.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) items.push(current.trim());
  return items;
}

function stripOuterBraces(text: string): string {
  const t = text.trim();
  if (t.startsWith('{') && t.endsWith('}')) {
    return t.slice(1, -1).trim();
  }
  return t;
}

export function maskCommentsAndStrings(src: string, literals: string[]): string {
  let out = '';
  let i = 0;
  while (i < src.length) {
    // Line comment
    if (src[i] === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i++;
      continue;
    }
    // Block comment
    if (src[i] === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) {
        if (src[i] === '\n') out += '\n';
        i++;
      }
      i += 2;
      continue;
    }
    // Double-quoted string
    if (src[i] === '"') {
      let j = i + 1;
      while (j < src.length) {
        if (src[j] === '\\') {
          j += 2;
          continue;
        }
        if (src[j] === '"') {
          j++;
          break;
        }
        j++;
      }
      const idx = literals.length;
      literals.push(src.slice(i, j));
      out += `__STR_${idx}__`;
      i = j;
      continue;
    }
    // Single-quoted char literal
    if (src[i] === "'") {
      let j = i + 1;
      while (j < src.length) {
        if (src[j] === '\\') {
          j += 2;
          continue;
        }
        if (src[j] === "'") {
          j++;
          break;
        }
        j++;
      }
      const idx = literals.length;
      literals.push(src.slice(i, j));
      out += `__STR_${idx}__`;
      i = j;
      continue;
    }
    out += src[i];
    i++;
  }
  return out;
}

export function restoreStrings(code: string, literals: string[]): string {
  return code.replace(/__STR_(\d+)__/g, (_, idxStr) => {
    const idx = parseInt(idxStr, 10);
    return literals[idx] ?? '""';
  });
}
