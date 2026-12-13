import { ExecutionResult } from '../../types';
import { maskCommentsAndStrings, restoreStrings } from './cRunner';

/**
 * Client-Side C++ Execution Simulator and Transpiler for DualDev.
 * Supports:
 * - #include stripping & using namespace std;
 * - std::cout / cout << ... << std::endl, std::fixed, std::setprecision(n), std::boolalpha
 * - std::string / string (.length(), .size(), .empty(), .substr(), .find())
 * - std::vector<T> / vector<T> (.push_back(), .pop_back(), .size(), .empty(), initializer lists)
 * - 2D vectors vector<vector<int>>
 * - Range-based for loops: for (auto x : vec) / for (const auto& x : vec)
 * - std::sort(v.begin(), v.end()), std::max, std::min, std::abs, sqrt, pow
 * - References (int& ref), function overloading (basic), struct & class with constructors,
 *   public/private/protected sections, inheritance (: public Base), virtual/override
 * - int main() automatic invocation
 */
export async function runCppCode(rawCode: string): Promise<ExecutionResult> {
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
    const transpiledJs = transpileCppToJs(rawCode);

    const __endl = { __isEndl: true };
    const __fixed = { __isFixed: true };
    const __boolalpha = { __isBoolAlpha: true };
    const __setprecision = (n: number) => ({ __isPrecision: true, value: n });

    let useFixed = false;
    let precision: number | null = null;
    let useBoolAlpha = false;

    const __cout = (...parts: any[]) => {
      for (const item of parts) {
        if (item === __endl) {
          output.push('\n');
        } else if (item === __fixed) {
          useFixed = true;
        } else if (item === __boolalpha) {
          useBoolAlpha = true;
        } else if (item && typeof item === 'object' && item.__isPrecision) {
          precision = item.value;
        } else if (typeof item === 'boolean') {
          output.push(useBoolAlpha ? (item ? 'true' : 'false') : (item ? '1' : '0'));
        } else if (typeof item === 'number') {
          if (useFixed && precision !== null) {
            output.push(item.toFixed(precision));
          } else if (precision !== null && !Number.isInteger(item)) {
            output.push(Number(item.toPrecision(precision)).toString());
          } else {
            output.push(String(item));
          }
        } else {
          output.push(String(item));
        }
      }
    };

    const __cppSize = (v: any) => {
      if (typeof v === 'string' || Array.isArray(v)) return v.length;
      if (v && typeof v.size === 'function') return v.size();
      return 0;
    };

    const __cppEmpty = (v: any) => __cppSize(v) === 0;

    const __cppSort = (arr: any[]) => {
      if (Array.isArray(arr)) {
        arr.sort((a, b) => (a > b ? 1 : a < b ? -1 : 0));
      }
    };

    const __printf = (formatStr: string, ...args: any[]) => {
      let argIdx = 0;
      const formatted = String(formatStr).replace(/%(?:\.(\d+))?(?:ll|l)?([diufFeEgGcs])/g, (_, prec, spec) => {
        const val = argIdx < args.length ? args[argIdx++] : '';
        if (spec === 'f' || spec === 'F') {
          return Number(val).toFixed(prec !== undefined ? parseInt(prec, 10) : 6);
        }
        if (spec === 'd' || spec === 'i' || spec === 'u') {
          return String(Math.trunc(Number(val) || 0));
        }
        return String(val);
      });
      output.push(formatted);
    };

    const runnerFunction = new Function(
      '__cout',
      '__endl',
      '__fixed',
      '__boolalpha',
      '__setprecision',
      '__cppSize',
      '__cppEmpty',
      '__cppSort',
      '__printf',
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
      const max = Math.max;
      const min = Math.min;
      const std = {
        cout: null,
        endl: __endl,
        fixed: __fixed,
        boolalpha: __boolalpha,
        setprecision: __setprecision,
        max: Math.max,
        min: Math.min,
        abs: Math.abs,
        sqrt: Math.sqrt,
        pow: Math.pow,
      };
      const endl = __endl;
      const fixed = __fixed;
      const boolalpha = __boolalpha;
      const setprecision = __setprecision;
      ${transpiledJs}
      `
    );

    runnerFunction(
      __cout,
      __endl,
      __fixed,
      __boolalpha,
      __setprecision,
      __cppSize,
      __cppEmpty,
      __cppSort,
      __printf,
      Math
    );

    const executionTimeMs = Math.round(performance.now() - startTime);
    return {
      stdout: output.join(''),
      executionTimeMs: Math.max(1, executionTimeMs),
    };
  } catch (err: any) {
    const executionTimeMs = Math.round(performance.now() - startTime);
    let errorMessage = err?.message || String(err);

    if (errorMessage.includes('Unexpected identifier') || errorMessage.includes('Unexpected token')) {
      errorMessage = 'Erro de Sintaxe C++: Verifique ponto e vírgula (;), chaves { }, tipos ou operadores <<.';
    } else if (errorMessage.includes('is not defined')) {
      const match = errorMessage.match(/(\w+) is not defined/);
      const varName = match ? match[1] : '';
      errorMessage = `Símbolo não encontrado em C++: '${varName}' não foi declarado.`;
    }

    return {
      stdout: output.join(''),
      stderr: errorMessage,
      error: errorMessage,
      executionTimeMs: Math.max(1, executionTimeMs),
    };
  }
}

function transpileCppToJs(raw: string): string {
  const literals: string[] = [];
  let code = maskCommentsAndStrings(raw, literals);

  // 1. Strip #include and using namespace std; and #define constants
  const defines: Array<{ name: string; value: string }> = [];
  const lines = code.split('\n');
  const kept: string[] = [];
  for (const line of lines) {
    const t = line.trim();
    const defMatch = t.match(/^#define\s+([A-Za-z_]\w*)\s+(.+)$/);
    if (defMatch) {
      defines.push({ name: defMatch[1], value: defMatch[2].trim() });
      continue;
    }
    if (t.startsWith('#') || /^using\s+namespace\s+std\s*;/.test(t)) {
      continue;
    }
    kept.push(line);
  }
  code = kept.join('\n');
  for (const def of defines) {
    code = code.replace(new RegExp(`\\b${def.name}\\b`, 'g'), def.value);
  }

  // 2. Strip std:: prefix on common identifiers and convert ClassName::method -> ClassName.method
  code = code.replace(/\bstd::/g, '');
  code = code.replace(/\b([A-Za-z_]\w*)::([A-Za-z_]\w*)/g, '$1.$2');

  // 3. Collect class / struct names
  const classNames = new Set<string>();
  const classHeaderRe = /\b(?:class|struct)\s+([A-Za-z_]\w*)/g;
  let cm: RegExpExecArray | null;
  while ((cm = classHeaderRe.exec(code)) !== null) {
    classNames.add(cm[1]);
  }

  // 4. Transform classes & structs
  code = transformCppClasses(code);

  // 5. Transform `cout << a << b << endl;` statements
  code = transformCoutStatements(code);

  // 6. Transform `printf(...)`
  code = code.replace(/\bprintf\s*\(/g, '__printf(');

  // 7. Transform `sort(v.begin(), v.end())`
  code = code.replace(/\bsort\s*\(\s*([A-Za-z_]\w*)\.begin\(\)\s*,\s*\1\.end\(\)\s*\)/g, '__cppSort($1)');

  // 8. Transform `.push_back(...)` -> `.push(...)`, `.pop_back()` -> `.pop()`, `.find(...)` -> `.indexOf(...)`, `.size()` / `.length()` -> `__cppSize(...)`, `.empty()` -> `__cppEmpty(...)`
  code = code.replace(/\.push_back\s*\(/g, '.push(');
  code = code.replace(/\.pop_back\s*\(\s*\)/g, '.pop()');
  code = code.replace(/\.find\s*\(/g, '.indexOf(');
  code = code.replace(/([A-Za-z_]\w*(?:\[[^\]]+\]|\.[A-Za-z_]\w*)*)\.(?:size|length)\(\s*\)/g, '__cppSize($1)');
  code = code.replace(/([A-Za-z_]\w*(?:\[[^\]]+\]|\.[A-Za-z_]\w*)*)\.empty\(\s*\)/g, '__cppEmpty($1)');

  // 9. Transform C++ casts: static_cast<int>(x), (int)x, (double)x
  code = code.replace(/\bstatic_cast\s*<\s*(?:int|long)\s*>\s*\(([^)]+)\)/g, 'Math.trunc($1)');
  code = code.replace(/\bstatic_cast\s*<\s*(?:double|float)\s*>\s*\(([^)]+)\)/g, 'Number($1)');
  code = code.replace(/\(\s*(?:int|long)\s*\)\s*(\([^)]+\)|[A-Za-z_]\w*|\d+(?:\.\d+)?)/g, 'Math.trunc($1)');
  code = code.replace(/\(\s*(?:double|float)\s*\)\s*(\([^)]+\)|[A-Za-z_]\w*|\d+)/g, 'Number($1)');

  // 10. Range-based for: `for (auto x : vec)` or `for (const string& s : list)`
  code = code.replace(
    /\bfor\s*\(\s*(?:const\s+)?(?:auto|int|double|float|char|bool|long|string|[A-Za-z_]\w*)\s*[&*]?\s*([A-Za-z_]\w*)\s*:\s*([^)]+)\)/g,
    'for (const $1 of $2)'
  );

  // 11. Standard for-loop variable declaration: `for (int i = 0; ...)` or `for (size_t i = 0; ...)`
  code = code.replace(
    /\bfor\s*\(\s*(?:size_t|auto|int|long|unsigned|double|float|char)\s+/g,
    'for (let '
  );

  // 12. 2D and 1D `vector<...>` declarations
  // vector<vector<int>> mat = {{1,2},{3,4}};
  code = code.replace(
    /\b(?:const\s+)?vector\s*<\s*vector\s*<[^>]+>\s*>\s*([A-Za-z_]\w*)\s*=\s*\{([\s\S]*?)\}\s*;/g,
    (_, varName, body) => {
      const rows = splitTopLevelBraces(body).map((r) => `[${stripOuterBraces(r)}]`);
      return `let ${varName} = [${rows.join(', ')}];`;
    }
  );
  // vector<int> nums = {1, 2, 3};
  code = code.replace(
    /\b(?:const\s+)?vector\s*<[^>]+>\s*([A-Za-z_]\w*)\s*=\s*\{([\s\S]*?)\}\s*;/g,
    'let $1 = [$2];'
  );
  // vector<int> nums(5, 0);
  code = code.replace(
    /\bvector\s*<[^>]+>\s*([A-Za-z_]\w*)\s*\(\s*([^,)]+)\s*,\s*([^)]+)\s*\)\s*;/g,
    'let $1 = new Array($2).fill($3);'
  );
  // vector<int> nums(5);
  code = code.replace(
    /\bvector\s*<[^>]+>\s*([A-Za-z_]\w*)\s*\(\s*([^)]+)\s*\)\s*;/g,
    'let $1 = new Array($2).fill(0);'
  );
  // vector<int> nums;
  code = code.replace(
    /\bvector\s*<[^>]+>\s*([A-Za-z_]\w*)\s*;/g,
    'let $1 = [];'
  );

  // 13. Function declarations (with possible reference params — handle basic ref swap/mutation via wrapper if needed, or clean params)
  const CPP_TYPES =
    '(?:constexpr\\s+|const\\s+|inline\\s+|virtual\\s+)?(?:unsigned\\s+|signed\\s+|short\\s+|long\\s+)*(?:int|float|double|char|bool|void|string|auto|size_t|long\\s+long)\\s*[&*]?';

  // Forward declarations
  code = code.replace(
    new RegExp(`^[ \\t]*${CPP_TYPES}\\s+[A-Za-z_]\\w*\\s*\\([^;{}]*\\)\\s*;`, 'gm'),
    ''
  );

  // Reference parameter tracking in standalone functions like `void dobrar(int& n)`
  const refFunctions = new Map<string, number[]>();
  const refFnScan = new RegExp(`\\b${CPP_TYPES}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
  let rfm: RegExpExecArray | null;
  while ((rfm = refFnScan.exec(code)) !== null) {
    const fnName = rfm[1];
    const params = rfm[2].split(',').map((p) => p.trim()).filter(Boolean);
    const refIndices: number[] = [];
    params.forEach((p, idx) => {
      if (p.includes('&') && !/\bconst\b/.test(p)) {
        refIndices.push(idx);
      }
    });
    if (refIndices.length > 0) {
      refFunctions.set(fnName, refIndices);
    }
  }

  // Rewrite function headers (handling `int&` params carefully if non-const reference)
  code = transformCppFunctionHeaders(code, CPP_TYPES, refFunctions);

  // Rewrite call sites for non-const reference functions: `dobrar(x)` -> `dobrar({ get _v(){return x;}, set _v(v){x=v;} })`
  for (const [fnName, indices] of refFunctions.entries()) {
    const callRe = new RegExp(`\\b${fnName}\\s*\\(([^()]*)\\)`, 'g');
    code = code.replace(callRe, (full, argsStr, offset) => {
      // Skip function definition itself
      const before = code.slice(Math.max(0, offset - 15), offset);
      if (/\bfunction\s+$/.test(before)) return full;
      const args = argsStr.split(',').map((a: string) => a.trim());
      indices.forEach((idx) => {
        const arg = args[idx];
        if (arg && /^[A-Za-z_]\w*$/.test(arg)) {
          args[idx] = `{ get _v() { return ${arg}; }, set _v(v) { ${arg} = v; } }`;
        }
      });
      return `${fnName}(${args.join(', ')})`;
    });
  }

  // 14. Class / struct variable instantiation & temporary constructors:
  for (const cls of classNames) {
    code = code.replace(
      new RegExp(`\\b${cls}\\s+([A-Za-z_]\\w*)\\s*=\\s*${cls}\\s*\\(([^)]*)\\)\\s*;`, 'g'),
      `let $1 = new ${cls}($2);`
    );
    code = code.replace(
      new RegExp(`\\b${cls}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*;`, 'g'),
      `let $1 = new ${cls}($2);`
    );
    code = code.replace(
      new RegExp(`\\b${cls}\\s+([A-Za-z_]\\w*)\\s*;`, 'g'),
      `let $1 = new ${cls}();`
    );
    code = code.replace(
      new RegExp(`\\b${cls}\\s+([A-Za-z_]\\w*)\\s*=\\s*\\{([^}]*)\\}\\s*;`, 'g'),
      `let $1 = new ${cls}($2);`
    );
    // Temporary constructor expressions like `Produto("Monitor", 900.0)`
    code = code.replace(
      new RegExp(`(?<!\\bnew\\s+|\\bclass\\s+|\\.)\\b${cls}\\s*\\(`, 'g'),
      `new ${cls}(`
    );
  }

  // 15. C-style arrays in C++
  code = code.replace(
    /\b(?:const\s+)?(?:int|double|float|char|string|bool)\s+([A-Za-z_]\w*)\s*\[\s*\d*\s*\]\s*=\s*\{([\s\S]*?)\}\s*;/g,
    'let $1 = [$2];'
  );
  code = code.replace(
    /\b(?:int|double|float|bool)\s+([A-Za-z_]\w*)\s*\[([^\]]+)\]\s*;/g,
    'let $1 = new Array($2).fill(0);'
  );

  // 16. Const & auto & primitive scalar declarations
  code = code.replace(
    /\b(?:constexpr|const)\s+(?:unsigned\s+|signed\s+|short\s+|long\s+)*(?:int|float|double|char|bool|string|auto|size_t)\s+([A-Za-z_]\w*\s*=)/g,
    'const $1'
  );
  code = code.replace(
    /\b(?:unsigned\s+|signed\s+|short\s+|long\s+)*(?:int|float|double|char|bool|string|auto|size_t)\s+([A-Za-z_]\w*\s*(?:=|;|,))/g,
    'let $1'
  );

  // Restore strings
  code = restoreStrings(code, literals);

  if (/\bfunction\s+main\s*\(/.test(code)) {
    code += '\nmain();\n';
  }

  return code;
}

function transformCoutStatements(code: string): string {
  // Match `cout << ...;` (non-greedy up to semicolon)
  return code.replace(/\bcout\s*<<([\s\S]*?);/g, (_, chain) => {
    const parts = splitStreamChain(chain);
    return `__cout(${parts.join(', ')});`;
  });
}

function splitStreamChain(chain: string): string[] {
  const parts: string[] = [];
  let parenDepth = 0;
  let bracketDepth = 0;
  let current = '';
  for (let i = 0; i < chain.length; i++) {
    const ch = chain[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth--;
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth--;

    if (
      parenDepth === 0 &&
      bracketDepth === 0 &&
      ch === '<' &&
      chain[i + 1] === '<'
    ) {
      if (current.trim()) parts.push(current.trim());
      current = '';
      i++;
      continue;
    }
    current += ch;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function transformCppClasses(code: string): string {
  const resultParts: string[] = [];
  const classFieldsMap = new Map<string, string[]>();
  let idx = 0;

  while (idx < code.length) {
    const rest = code.slice(idx);
    const match = rest.match(/\b(class|struct)\s+([A-Za-z_]\w*)(?:\s*:\s*(?:public|private|protected)?\s*([A-Za-z_]\w*))?\s*\{/);
    if (!match || match.index === undefined) {
      resultParts.push(rest);
      break;
    }

    const matchStart = idx + match.index;
    resultParts.push(code.slice(idx, matchStart));

    const kind = match[1];
    const clsName = match[2];
    const baseName = match[3];
    const bodyStart = matchStart + match[0].length;

    // Find matching closing brace
    let depth = 1;
    let cursor = bodyStart;
    while (cursor < code.length && depth > 0) {
      if (code[cursor] === '{') depth++;
      else if (code[cursor] === '}') depth--;
      cursor++;
    }

    const rawBody = code.slice(bodyStart, cursor - 1);
    // Consume optional trailing `;`
    while (cursor < code.length && /\s/.test(code[cursor])) cursor++;
    if (code[cursor] === ';') cursor++;

    const inheritedFields = baseName ? classFieldsMap.get(baseName) || [] : [];
    const { output: transformedBody, ownFieldNames } = transformCppClassBody(
      rawBody,
      clsName,
      baseName,
      kind === 'struct',
      inheritedFields
    );
    classFieldsMap.set(clsName, Array.from(new Set([...inheritedFields, ...ownFieldNames])));

    const extendsClause = baseName ? ` extends ${baseName}` : '';
    resultParts.push(`class ${clsName}${extendsClause} {\n${transformedBody}\n}`);

    idx = cursor;
  }

  return resultParts.join('');
}

function transformCppClassBody(
  body: string,
  clsName: string,
  baseName?: string,
  isStruct?: boolean,
  inheritedFields: string[] = []
): { output: string; ownFieldNames: string[] } {
  const cleaned = body.replace(/\b(?:public|private|protected)\s*:/g, '');

  const fields: Array<{ name: string; defaultExpr: string }> = [];
  const rawMethods: string[] = [];
  let depth = 0;
  let buffer = '';

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === '{') {
      depth++;
      buffer += ch;
    } else if (ch === '}') {
      depth--;
      buffer += ch;
      if (depth === 0) {
        rawMethods.push(buffer);
        buffer = '';
      }
    } else if (ch === ';' && depth === 0) {
      const stmt = buffer.trim();
      buffer = '';
      if (stmt) {
        const fieldMatch = stmt.match(
          /^(?:const\s+)?(?:static\s+)?(?:[A-Za-z_]\w*(?:\s*<\s*[A-Za-z_]\w*(?:\s*<[^>]+>)?\s*>)?)\s+([A-Za-z_]\w*)(?:\s*=\s*([\s\S]+))?$/
        );
        if (fieldMatch) {
          const fname = fieldMatch[1];
          const defaultExpr = fieldMatch[2]
            ? fieldMatch[2].trim()
            : /\bvector\s*</.test(stmt)
              ? '[]'
              : /\bstring\b/.test(stmt)
                ? '""'
                : /\bbool\b/.test(stmt)
                  ? 'false'
                  : '0';
          fields.push({ name: fname, defaultExpr });
        }
      }
    } else {
      buffer += ch;
    }
  }

  const ownFieldNames = fields.map((f) => f.name);
  const allFieldNames = Array.from(new Set([...inheritedFields, ...ownFieldNames]));
  let hasExplicitConstructor = false;
  const transformedMethods: string[] = [];

  for (const mSrc of rawMethods) {
    const isCtor = new RegExp(`^\\s*${clsName}\\s*\\(`).test(mSrc);
    if (isCtor) hasExplicitConstructor = true;
    const tMethod = transformCppClassMethod(mSrc, clsName, baseName, fields, allFieldNames);
    transformedMethods.push(tMethod);
  }

  if (!hasExplicitConstructor) {
    const params = isStruct ? fields.map((f) => `${f.name} = ${f.defaultExpr}`).join(', ') : '';
    const superCall = baseName ? 'super();\n' : '';
    const assigns = isStruct
      ? fields.map((f) => `this.${f.name} = ${f.name};`).join('\n')
      : fields.map((f) => `this.${f.name} = ${f.defaultExpr};`).join('\n');
    transformedMethods.unshift(`constructor(${params}) {\n${superCall}${assigns}\n}`);
  }

  return { output: transformedMethods.join('\n'), ownFieldNames };
}

function transformCppClassMethod(
  methodSrc: string,
  clsName: string,
  baseName: string | undefined,
  fields: Array<{ name: string; defaultExpr: string }>,
  fieldNames: string[]
): string {
  const ctorRe = new RegExp(
    `^\\s*${clsName}\\s*\\(([^)]*)\\)\\s*(?::\\s*([^{]+))?\\{([\\s\\S]*)\\}\\s*$`
  );
  const ctorMatch = methodSrc.match(ctorRe);
  if (ctorMatch) {
    const rawParams = ctorMatch[1];
    const initList = ctorMatch[2] || '';
    const rawBody = ctorMatch[3];
    const cleanParams = cleanCppParams(rawParams);
    const paramNames = new Set(cleanParams.split(',').map((p) => p.trim().split('=')[0].trim()).filter(Boolean));

    let superCode = '';
    let initAssigns = '';
    if (initList.trim()) {
      const inits = splitTopLevelArgs(initList);
      for (const initItem of inits) {
        const im = initItem.trim().match(/^([A-Za-z_]\w*)\s*\(([^)]*)\)$/);
        if (im) {
          if (baseName && im[1] === baseName) {
            superCode = `super(${im[2]});\n`;
          } else {
            initAssigns += `this.${im[1]} = ${im[2]};\n`;
          }
        }
      }
    }
    if (baseName && !superCode) {
      superCode = `super();\n`;
    }

    const body = prefixMethodBodyFields(rawBody, paramNames, fieldNames);
    const fieldDefaults = fields
      .map((f) => `if (this.${f.name} === undefined) this.${f.name} = ${f.defaultExpr};`)
      .join('\n');

    return `constructor(${cleanParams}) {\n${superCode}${initAssigns}${body}\n${fieldDefaults}\n}`;
  }

  const methodRe =
    /^\s*(?:virtual\s+|static\s+|inline\s+)?(?:const\s+)?(?:[A-Za-z_]\w*(?:<[^>]+>)?\s*[&*]?\s+)([A-Za-z_]\w*)\s*\(([^)]*)\)\s*(?:const\s*)?(?:override\s*)?\{([\s\S]*)\}\s*$/;
  const mm = methodSrc.match(methodRe);
  if (mm) {
    const isStatic = /^\s*static\b/.test(methodSrc) ? 'static ' : '';
    const mName = mm[1];
    const cleanParams = cleanCppParams(mm[2]);
    const paramNames = new Set(cleanParams.split(',').map((p) => p.trim().split('=')[0].trim()).filter(Boolean));
    const body = isStatic ? mm[3] : prefixMethodBodyFields(mm[3], paramNames, fieldNames);
    return `${isStatic}${mName}(${cleanParams}) {\n${body}\n}`;
  }

  return methodSrc;
}

function prefixMethodBodyFields(body: string, paramNames: Set<string>, fieldNames: string[]): string {
  let updated = body;
  for (const f of fieldNames) {
    if (paramNames.has(f)) continue;
    updated = updated.replace(new RegExp(`(?<!\\.)\\b${f}\\b(?!\\s*:)`, 'g'), `this.${f}`);
  }
  return updated;
}

function transformCppFunctionHeaders(
  code: string,
  cppTypes: string,
  refFunctions: Map<string, number[]>
): string {
  const fnHeaderRe = new RegExp(`\\b${cppTypes}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
  const resultParts: string[] = [];
  let lastIndex = 0;
  let m: RegExpExecArray | null;

  while ((m = fnHeaderRe.exec(code)) !== null) {
    resultParts.push(code.slice(lastIndex, m.index));
    const fnName = m[1];
    const rawParams = m[2];
    const refIndices = refFunctions.get(fnName);

    const paramList = rawParams.split(',').map((p) => p.trim()).filter(Boolean);
    const cleanNames = paramList.map((p) => {
      const noDefault = p.split('=')[0].trim();
      const idMatch = noDefault.match(/([A-Za-z_]\w*)\s*$/);
      const pName = idMatch ? idMatch[1] : noDefault;
      const defaultPart = p.includes('=') ? ` = ${p.split('=')[1].trim()}` : '';
      return `${pName}${defaultPart}`;
    });

    if (!refIndices || refIndices.length === 0) {
      resultParts.push(`function ${fnName}(${cleanNames.join(', ')}) {`);
      lastIndex = m.index + m[0].length;
    } else {
      // Find matching closing brace of this function so we can rewrite ref params to `param._v`
      const bodyStart = m.index + m[0].length;
      let depth = 1;
      let cursor = bodyStart;
      while (cursor < code.length && depth > 0) {
        if (code[cursor] === '{') depth++;
        else if (code[cursor] === '}') depth--;
        cursor++;
      }
      let fnBody = code.slice(bodyStart, cursor - 1);
      for (const idx of refIndices) {
        const pName = cleanNames[idx]?.split('=')[0].trim();
        if (pName) {
          fnBody = fnBody.replace(new RegExp(`\\b${pName}\\b`, 'g'), `${pName}._v`);
        }
      }
      resultParts.push(`function ${fnName}(${cleanNames.join(', ')}) {${fnBody}}`);
      lastIndex = cursor;
      fnHeaderRe.lastIndex = cursor;
    }
  }

  resultParts.push(code.slice(lastIndex));
  return resultParts.join('');
}

function cleanCppParams(params: string): string {
  const trimmed = params.trim();
  if (!trimmed || trimmed === 'void') return '';
  return trimmed
    .split(',')
    .map((p) => {
      const item = p.trim();
      const eqIdx = item.indexOf('=');
      const left = eqIdx >= 0 ? item.slice(0, eqIdx).trim() : item;
      const right = eqIdx >= 0 ? ` = ${item.slice(eqIdx + 1).trim()}` : '';
      const idMatch = left.match(/([A-Za-z_]\w*)\s*$/);
      return (idMatch ? idMatch[1] : left) + right;
    })
    .filter(Boolean)
    .join(', ');
}

function splitTopLevelArgs(text: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let current = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(' || ch === '{') depth++;
    else if (ch === ')' || ch === '}') depth--;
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

function splitTopLevelBraces(text: string): string[] {
  return splitTopLevelArgs(text);
}

function stripOuterBraces(text: string): string {
  const t = text.trim();
  if (t.startsWith('{') && t.endsWith('}')) {
    return t.slice(1, -1).trim();
  }
  return t;
}
