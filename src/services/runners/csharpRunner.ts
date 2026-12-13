import { ExecutionResult } from '../../types';

/**
 * Client-Side C# (.NET) Execution Simulator and Transpiler for DualDev.
 * Supports:
 * - using System; / using System.Collections.Generic; / using System.Linq;
 * - namespace unwrapping, class Program { static void Main(...) }, AND top-level statements
 * - Console.WriteLine(...) & Console.Write(...)
 * - String interpolation $"..." including format specifiers like {valor:F2}
 * - Types: string, int, double, float, decimal, bool, char, var, const
 * - Arrays (int[] a = {1,2}; new int[5]) & 2D arrays (int[,] m = {{1,2},{3,4}})
 * - List<T> (.Add, .Count, .Remove, .Contains, .Clear) & foreach (var x in list)
 * - Basic LINQ: .Where(...), .Select(...), .Sum(), .Average(), .OrderBy(...), .FirstOrDefault(), .ToList()
 * - Classes, auto-properties { get; set; }, constructors (: base(...)), inheritance, virtual/override, interfaces
 * - try { ... } catch (Exception ex) { ... }
 * - Math.Pow, Math.Sqrt, Math.Abs, Math.Round, Math.Max, Math.Min, int.Parse, double.Parse
 */
export async function runCSharpCode(rawCode: string): Promise<ExecutionResult> {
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
    const transpiledJs = transpileCSharpToJs(rawCode);

    const formatCsValue = (val: any): string => {
      if (val === null || val === undefined) return '';
      if (typeof val === 'boolean') return val ? 'True' : 'False';
      return String(val);
    };

    const Console = {
      WriteLine: (...args: any[]) => {
        if (args.length === 0) {
          output.push('\n');
          return;
        }
        output.push(args.map(formatCsValue).join(' ') + '\n');
      },
      Write: (...args: any[]) => {
        const text = args.map(formatCsValue).join('');
        output.push(text);
      },
    };

    class CSharpList<T = any> extends Array<T> {
      constructor(...items: T[]) {
        super(...items);
        Object.setPrototypeOf(this, CSharpList.prototype);
      }
      get Count(): number {
        return this.length;
      }
      Add(item: T): void {
        this.push(item);
      }
      Remove(item: T): boolean {
        const idx = this.indexOf(item);
        if (idx >= 0) {
          this.splice(idx, 1);
          return true;
        }
        return false;
      }
      RemoveAt(idx: number): void {
        if (idx >= 0 && idx < this.length) this.splice(idx, 1);
      }
      Contains(item: T): boolean {
        return this.includes(item);
      }
      Clear(): void {
        this.length = 0;
      }
      Where(fn: (item: T) => boolean): CSharpList<T> {
        return CSharpList.from(Array.prototype.filter.call(this, fn)) as CSharpList<T>;
      }
      Select<U>(fn: (item: T) => U): CSharpList<U> {
        return CSharpList.from(Array.prototype.map.call(this, fn)) as CSharpList<U>;
      }
      OrderBy(fn: (item: T) => any): CSharpList<T> {
        const copy = CSharpList.from(this) as CSharpList<T>;
        copy.sort((a, b) => (fn(a) > fn(b) ? 1 : fn(a) < fn(b) ? -1 : 0));
        return copy;
      }
      OrderByDescending(fn: (item: T) => any): CSharpList<T> {
        const copy = CSharpList.from(this) as CSharpList<T>;
        copy.sort((a, b) => (fn(a) < fn(b) ? 1 : fn(a) > fn(b) ? -1 : 0));
        return copy;
      }
      Sum(fn?: (item: T) => number): number {
        return Array.from(this).reduce<number>(
          (acc, item) => acc + Number(fn ? fn(item) : item),
          0
        );
      }
      Average(fn?: (item: T) => number): number {
        if (this.length === 0) return 0;
        return this.Sum(fn) / this.length;
      }
      FirstOrDefault(fn?: (item: T) => boolean): T | null {
        if (!fn) return this.length > 0 ? this[0] : null;
        return Array.prototype.find.call(this, fn) ?? null;
      }
      Any(fn?: (item: T) => boolean): boolean {
        return fn ? Array.prototype.some.call(this, fn) : this.length > 0;
      }
      ToList(): CSharpList<T> {
        return CSharpList.from(this) as CSharpList<T>;
      }
    }

    const __csArr = (items: any[]) => new CSharpList(...items);

    const __int = {
      Parse: (s: any) => parseInt(String(s), 10),
      TryParse: (s: any) => !Number.isNaN(parseInt(String(s), 10)),
    };

    const __double = {
      Parse: (s: any) => parseFloat(String(s)),
    };

    const __string = {
      IsNullOrEmpty: (s: any) => s === null || s === undefined || String(s).length === 0,
      IsNullOrWhiteSpace: (s: any) => s === null || s === undefined || String(s).trim().length === 0,
      Join: (sep: string, arr: any[]) => (Array.isArray(arr) ? arr.join(sep) : ''),
    };

    const __Math = {
      Pow: Math.pow,
      Sqrt: Math.sqrt,
      Abs: Math.abs,
      Round: (n: number, d = 0) => Number(n.toFixed(d)),
      Max: Math.max,
      Min: Math.min,
      Ceiling: Math.ceil,
      Floor: Math.floor,
      trunc: Math.trunc,
      PI: Math.PI,
    };

    const __csFmt = (v: any) => (typeof v === 'boolean' ? (v ? 'True' : 'False') : v);

    const runnerFunction = new Function(
      'Console',
      'CSharpList',
      '__csArr',
      '__csFmt',
      '__int',
      '__double',
      '__string',
      'Math',
      `
      "use strict";
      const Exception = Error;
      ${transpiledJs}
      `
    );

    runnerFunction(Console, CSharpList, __csArr, __csFmt, __int, __double, __string, __Math);

    const executionTimeMs = Math.round(performance.now() - startTime);
    return {
      stdout: output.join(''),
      executionTimeMs: Math.max(1, executionTimeMs),
    };
  } catch (err: any) {
    const executionTimeMs = Math.round(performance.now() - startTime);
    let errorMessage = err?.message || String(err);

    if (errorMessage.includes('Unexpected identifier') || errorMessage.includes('Unexpected token')) {
      errorMessage = 'Erro de Sintaxe C#: Verifique ponto e vírgula (;), chaves { }, tipos ou interpolação $"".';
    } else if (errorMessage.includes('is not defined')) {
      const match = errorMessage.match(/(\w+) is not defined/);
      const varName = match ? match[1] : '';
      errorMessage = `Símbolo não encontrado em C#: '${varName}' não existe no escopo atual.`;
    }

    return {
      stdout: output.join(''),
      stderr: errorMessage,
      error: errorMessage,
      executionTimeMs: Math.max(1, executionTimeMs),
    };
  }
}

function transpileCSharpToJs(raw: string): string {
  // 1. Mask strings (including $"...") and comments
  const literals: Array<{ type: 'normal' | 'interpolated'; raw: string }> = [];
  let code = maskCSharpStringsAndComments(raw, literals);

  // 2. Strip `using ...;` directives
  code = code.replace(/^\s*using\s+[A-Za-z0-9_.]+\s*;\s*$/gm, '');

  // 3. Unwrap `namespace X { ... }` (block-scoped or file-scoped `namespace X;`)
  code = code.replace(/^\s*namespace\s+[A-Za-z0-9_.]+\s*;\s*$/gm, '');
  code = unwrapNamespace(code);

  // 4. Strip interfaces cleanly (`interface IFoo { ... }` -> empty comment)
  code = stripInterfaces(code);

  // 5. Transform `catch (Exception ex)` / `catch (Exception)` / `catch` in ONE pass
  code = code.replace(
    /\bcatch\s*\(\s*[A-Za-z_]\w*(?:\s+([A-Za-z_]\w*))?\s*\)/g,
    (_, varName) => `catch (${varName || '__err'})`
  );

  // 6. Map `int.Parse`, `double.Parse`, `string.IsNullOrEmpty`, `string.Join`
  code = code.replace(/\bint\.Parse\b/g, '__int.Parse');
  code = code.replace(/\bdouble\.Parse\b/g, '__double.Parse');
  code = code.replace(/\bstring\.(IsNullOrEmpty|IsNullOrWhiteSpace|Join)\b/g, '__string.$1');

  // 7. String & Array common C# methods -> JS equivalents
  code = code.replace(/\.ToUpper\(\s*\)/g, '.toUpperCase()');
  code = code.replace(/\.ToLower\(\s*\)/g, '.toLowerCase()');
  code = code.replace(/\.Trim\(\s*\)/g, '.trim()');
  code = code.replace(/\.Replace\(/g, '.replaceAll(');
  code = code.replace(/\.Substring\(/g, '.substring(');
  code = code.replace(/\.StartsWith\(/g, '.startsWith(');
  code = code.replace(/\.EndsWith\(/g, '.endsWith(');
  code = code.replace(/\.IndexOf\(/g, '.indexOf(');
  code = code.replace(/\.Split\(/g, '.split(');
  code = code.replace(/\.Length\b/g, '.length');
  code = code.replace(/\.Message\b/g, '.message');

  // 8. Transform `foreach (var x in list)` / `foreach (int x in nums)`
  code = code.replace(
    /\bforeach\s*\(\s*(?:var|int|double|float|decimal|string|bool|char|[A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s+in\s+([^)]+)\)/g,
    'for (const $1 of $2)'
  );

  // 9. Transform classes & methods & auto-properties
  const mainInfo: {
    mainClass: string | null;
    classNames: string[];
    staticMethodsByClass: Array<{ clsName: string; methods: string[] }>;
    instanceFieldsByClass: Array<{
      clsName: string;
      fieldNames: string[];
      methodParams: Record<string, string[]>;
    }>;
  } = { mainClass: null, classNames: [], staticMethodsByClass: [], instanceFieldsByClass: [] };
  code = transformCSharpClasses(code, mainInfo);

  // 10. Transform C# numeric/decimal suffixes (`10.5f` -> `10.5`, `10.5m` -> `10.5`)
  code = code.replace(/\b(\d+(?:\.\d+)?)[fFmMdD]\b/g, '$1');

  // 11. Transform `List<T>` declarations and any `new List<T> { ... }` / `new List<T>()`
  code = code.replace(
    /\b(?:List\s*<[^>]+>|var)\s+([A-Za-z_]\w*)\s*=\s*new\s+(?:List\s*<[^>]+>)?\s*\(\s*\)\s*\{([\s\S]*?)\}\s*;/g,
    'let $1 = new CSharpList($2);'
  );
  code = code.replace(
    /\b(?:List\s*<[^>]+>|var)\s+([A-Za-z_]\w*)\s*=\s*new\s+(?:List\s*<[^>]+>)?\s*\{([\s\S]*?)\}\s*;/g,
    'let $1 = new CSharpList($2);'
  );
  code = code.replace(
    /\b(?:List\s*<[^>]+>|var)\s+([A-Za-z_]\w*)\s*=\s*new\s+(?:List\s*<[^>]+>\s*)?\(\s*\)\s*;/g,
    'let $1 = new CSharpList();'
  );
  // Generic `new List<T> { ... }` or `new List<T>()` anywhere (e.g. inside constructors: `Itens = new List<ItemPedido>();`)
  code = code.replace(/\bnew\s+List\s*<[^>]+>\s*\(\s*\)\s*\{([\s\S]*?)\}/g, 'new CSharpList($1)');
  code = code.replace(/\bnew\s+List\s*<[^>]+>\s*\{([\s\S]*?)\}/g, 'new CSharpList($1)');
  code = code.replace(/\bnew\s+List\s*<[^>]+>\s*\(\s*\)/g, 'new CSharpList()');

  // 12. Transform arrays (2D `int[,]` and 1D `int[]`) wrapped in `__csArr` so LINQ & .Count work seamlessly too!
  // 2D `int[,] mat = { {1, 2}, {3, 4} };`
  code = code.replace(
    /\b[A-Za-z_]\w*\s*\[\s*,\s*\]\s*([A-Za-z_]\w*)\s*=\s*(?:new\s+[A-Za-z_]\w*\s*\[\s*,\s*\]\s*)?\{([\s\S]*?)\}\s*;/g,
    (_, varName, body) => {
      const rows = splitTopLevelArgs(body).map((r) => `[${stripOuterBraces(r)}]`);
      return `let ${varName} = [${rows.join(', ')}];`;
    }
  );
  // Access `mat[i, j]` -> `mat[i][j]`
  code = code.replace(/([A-Za-z_]\w*)\s*\[\s*([^,\]]+)\s*,\s*([^\]]+)\s*\]/g, '$1[$2][$3]');
  // `mat.GetLength(0)` -> `mat.length`, `mat.GetLength(1)` -> `mat[0].length`
  code = code.replace(/([A-Za-z_]\w*)\.GetLength\(\s*0\s*\)/g, '$1.length');
  code = code.replace(/([A-Za-z_]\w*)\.GetLength\(\s*1\s*\)/g, '$1[0].length');

  // 1D arrays: `int[] nums = { 1, 2, 3 };` or `string[] nomes = new string[] { "A", "B" };`
  code = code.replace(
    /\b(?:int|double|float|decimal|string|bool|char|var|[A-Za-z_]\w*)\s*\[\s*\]\s*([A-Za-z_]\w*)\s*=\s*(?:new\s+[A-Za-z_]\w*\s*\[\s*\d*\s*\]\s*)?\{([\s\S]*?)\}\s*;/g,
    'let $1 = __csArr([$2]);'
  );
  // `int[] nums = new int[5];`
  code = code.replace(
    /\b[A-Za-z_]\w*\s*\[\s*\]\s*([A-Za-z_]\w*)\s*=\s*new\s+[A-Za-z_]\w*\s*\[([^\]]+)\]\s*;/g,
    'let $1 = __csArr(new Array($2).fill(0));'
  );

  // 13. Transform C# lambda `(x => x > 5)` works natively in JS! Ensure `(int x)` or `(string s)` typed lambdas strip types if used:
  code = code.replace(
    /\(\s*(?:int|double|float|string|bool|var)\s+([A-Za-z_]\w*)\s*\)\s*=>/g,
    '($1) =>'
  );

  // 14. Casts: `(int)expr` -> `Math.trunc(expr)`, `(double)expr` -> `Number(expr)`
  code = code.replace(/\(\s*(?:int|long)\s*\)\s*(\([^)]+\)|[A-Za-z_]\w*(?:\([^)]*\))?|\d+(?:\.\d+)?)/g, 'Math.trunc($1)');
  code = code.replace(/\(\s*(?:double|float|decimal)\s*\)\s*(\([^)]+\)|[A-Za-z_]\w*(?:\([^)]*\))?|\d+)/g, 'Number($1)');

  // 15. Top-level or local methods (outside classes if top-level statements declare helper functions like `int Somar(int a, int b) { ... }`)
  const CS_TYPES = '(?:static\\s+)?(?:int|double|float|decimal|bool|char|string|void|var|long|object)';
  code = code.replace(
    new RegExp(`^[ \\t]*${CS_TYPES}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, 'gm'),
    (_, fnName, params) => `function ${fnName}(${cleanCsParams(params)}) {`
  );

  // 16. `for (int i = 0; ...)` -> `for (let i = 0; ...)`
  code = code.replace(/\bfor\s*\(\s*(?:int|long|double|float|var)\s+/g, 'for (let ');

  // 17. Constants & scalar variable declarations (including custom class types!)
  code = code.replace(
    /\bconst\s+(?:int|double|float|decimal|bool|char|string|long)\s+([A-Za-z_]\w*\s*=)/g,
    'const $1'
  );
  const customTypeAlt = mainInfo.classNames.length > 0 ? '|' + mainInfo.classNames.join('|') : '';
  code = code.replace(
    new RegExp(`\\b(?:int|double|float|decimal|bool|char|string|var|long|object${customTypeAlt})\\s+([A-Za-z_]\\w*\\s*(?:=|;|,))`, 'g'),
    'let $1'
  );

  // 18. Restore normal & interpolated strings
  code = restoreCSharpStrings(code, literals);

  // 18b. Qualify bare calls to static helper methods (including inside interpolated strings!)
  for (const { clsName, methods } of mainInfo.staticMethodsByClass) {
    for (const smName of methods) {
      code = code.replace(
        new RegExp(`(?<!static\\s+|function\\s+|\\.)\\b${smName}\\s*\\(`, 'g'),
        `${clsName}.${smName}(`
      );
    }
  }

  // 18c. Qualify instance fields inside restored __csFmt(...) interpolated expressions
  for (const { clsName, fieldNames, methodParams } of mainInfo.instanceFieldsByClass) {
    if (fieldNames.length > 0) {
      code = qualifyInterpolatedFieldsInClass(code, clsName, fieldNames, methodParams);
    }
  }

  // 19. Auto-invoke Main method if a class contains static Main
  if (mainInfo.mainClass) {
    code += `\n${mainInfo.mainClass}.Main([]);\n`;
  }

  return code;
}

function unwrapNamespace(code: string): string {
  const m = code.match(/\bnamespace\s+[A-Za-z0-9_.]+\s*\{([\s\S]*)\}\s*$/);
  if (m) {
    return m[1];
  }
  return code;
}

function stripInterfaces(code: string): string {
  let out = '';
  let i = 0;
  while (i < code.length) {
    const rest = code.slice(i);
    const m = rest.match(/\b(?:public\s+|internal\s+)?interface\s+[A-Za-z_]\w*(?:\s*:\s*[^{]+)?\s*\{/);
    if (!m || m.index === undefined) {
      out += rest;
      break;
    }
    out += code.slice(i, i + m.index);
    let cursor = i + m.index + m[0].length;
    let depth = 1;
    while (cursor < code.length && depth > 0) {
      if (code[cursor] === '{') depth++;
      else if (code[cursor] === '}') depth--;
      cursor++;
    }
    i = cursor;
  }
  return out;
}

function transformCSharpClasses(
  code: string,
  mainInfo: {
    mainClass: string | null;
    classNames: string[];
    staticMethodsByClass: Array<{ clsName: string; methods: string[] }>;
    instanceFieldsByClass: Array<{
      clsName: string;
      fieldNames: string[];
      methodParams: Record<string, string[]>;
    }>;
  }
): string {
  let out = '';
  let idx = 0;

  while (idx < code.length) {
    const rest = code.slice(idx);
    const m = rest.match(
      /\b(?:public\s+|private\s+|internal\s+|abstract\s+|sealed\s+|static\s+)*class\s+([A-Za-z_]\w*)(?:\s*:\s*([^{]+))?\s*\{/
    );
    if (!m || m.index === undefined) {
      out += rest;
      break;
    }

    out += code.slice(idx, idx + m.index);
    const clsName = m[1];
    mainInfo.classNames.push(clsName);

    const bases = (m[2] || '')
      .split(',')
      .map((b) => b.trim())
      .filter((b) => b && !/^I[A-Z]/.test(b));
    const baseClass = bases[0];

    const bodyStart = idx + m.index + m[0].length;
    let depth = 1;
    let cursor = bodyStart;
    while (cursor < code.length && depth > 0) {
      if (code[cursor] === '{') depth++;
      else if (code[cursor] === '}') depth--;
      cursor++;
    }

    const rawBody = code.slice(bodyStart, cursor - 1);
    const { body: transformedBody, hasMain, staticMethodNames, fieldNames, methodParams } =
      transformCSharpClassBody(rawBody, clsName, baseClass);
    if (hasMain) mainInfo.mainClass = clsName;
    if (staticMethodNames.length > 0) {
      mainInfo.staticMethodsByClass.push({ clsName, methods: staticMethodNames });
    }
    if (fieldNames.length > 0) {
      mainInfo.instanceFieldsByClass.push({ clsName, fieldNames, methodParams });
    }
    const extendsClause = baseClass ? ` extends ${baseClass}` : '';
    out += `class ${clsName}${extendsClause} {\n${transformedBody}\n}`;

    idx = cursor;
  }

  return out;
}

function transformCSharpClassBody(
  body: string,
  clsName: string,
  baseClass?: string
): {
  body: string;
  hasMain: boolean;
  staticMethodNames: string[];
  fieldNames: string[];
  methodParams: Record<string, string[]>;
} {
  const fields: Array<{ name: string; defaultVal: string }> = [];
  const rawMethods: string[] = [];
  let depth = 0;
  let buffer = '';

  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '{') {
      depth++;
      buffer += ch;
    } else if (ch === '}') {
      depth--;
      buffer += ch;
      if (depth === 0) {
        const trimmedMember = buffer.trim();
        const autoPropMatch = trimmedMember.match(
          /^(?:(?:public|private|protected|internal|virtual|override|readonly|new)\s+)*([A-Za-z_]\w*(?:<[^>]+>)?)\s+([A-Za-z_]\w*)\s*\{\s*get\s*;\s*(?:(?:private|protected)\s+)?set\s*;\s*\}$/
        );
        if (autoPropMatch) {
          const pType = autoPropMatch[1];
          const pName = autoPropMatch[2];
          fields.push({
            name: pName,
            defaultVal: pType === 'string' ? '""' : pType === 'bool' ? 'false' : 'undefined',
          });
        } else {
          rawMethods.push(trimmedMember);
        }
        buffer = '';
      }
    } else if (ch === ';' && depth === 0) {
      const stmt = buffer.trim();
      buffer = '';
      if (!stmt) continue;

      const cleanStmt = stmt.replace(
        /^(?:(?:public|private|protected|internal|virtual|override|readonly|new)\s+)+/,
        ''
      );
      const fieldMatch = cleanStmt.match(
        /^(?:static\s+)?(?:const\s+)?(?:int|double|float|decimal|bool|char|string|long|List<[^>]+>|[A-Za-z_]\w*)\s+([A-Za-z_]\w*)(?:\s*=\s*([\s\S]+))?$/
      );
      if (fieldMatch) {
        const fname = fieldMatch[1];
        const defVal = fieldMatch[2]
          ? fieldMatch[2].trim()
          : /\bstring\b/.test(cleanStmt)
            ? '""'
            : /\bbool\b/.test(cleanStmt)
              ? 'false'
              : '0';
        fields.push({ name: fname, defaultVal: defVal });
      }
    } else {
      buffer += ch;
    }
  }

  const fieldNames = fields.map((f) => f.name);
  const staticMethodNames: string[] = [];
  const methodParams: Record<string, string[]> = {};
  let hasMain = false;
  let hasCtor = false;

  for (const mSrc of rawMethods) {
    const headerOnly = mSrc.slice(0, mSrc.indexOf('{'));
    const cleanHeader = headerOnly.replace(
      /\b(?:public|private|protected|internal|virtual|override|readonly|new)\s+/g,
      ''
    );
    const sm = cleanHeader.match(/\bstatic\s+(?:[A-Za-z_]\w*(?:<[^>]+>)?(?:\[\])?\s+)([A-Za-z_]\w*)\s*\(/);
    if (sm) {
      if (sm[1] === 'Main') hasMain = true;
      else staticMethodNames.push(sm[1]);
    }
  }

  const transformedMethods: string[] = [];
  for (const mSrc of rawMethods) {
    const t = transformCSharpMethod(mSrc, clsName, baseClass, fields, fieldNames, staticMethodNames, methodParams);
    if (t.startsWith('constructor(')) hasCtor = true;
    transformedMethods.push(t);
  }

  if (fields.length > 0 && !hasCtor) {
    const superLine = baseClass ? 'super();\n' : '';
    const initLines = fields
      .filter((f) => f.defaultVal !== 'undefined')
      .map((f) => `this.${f.name} = ${f.defaultVal};`)
      .join('\n');
    transformedMethods.unshift(`constructor() {\n${superLine}${initLines}\n}`);
  }

  return { body: transformedMethods.join('\n'), hasMain, staticMethodNames, fieldNames, methodParams };
}

function transformCSharpMethod(
  methodSrc: string,
  clsName: string,
  baseClass: string | undefined,
  fields: Array<{ name: string; defaultVal: string }>,
  fieldNames: string[],
  staticMethodNames: string[],
  methodParams: Record<string, string[]>
): string {
  const braceIdx = methodSrc.indexOf('{');
  const rawHeader = methodSrc.slice(0, braceIdx);
  const rawBody = methodSrc.slice(braceIdx + 1, methodSrc.lastIndexOf('}'));

  const cleanHeader = rawHeader.replace(
    /\b(?:public|private|protected|internal|virtual|override|readonly|new)\s+/g,
    ''
  );

  // Check constructor
  const ctorRe = new RegExp(`^\\s*${clsName}\\s*\\(([^)]*)\\)\\s*(?::\\s*base\\s*\\(([^)]*)\\))?\\s*$`);
  const ctorMatch = cleanHeader.match(ctorRe);
  if (ctorMatch) {
    const params = cleanCsParams(ctorMatch[1]);
    const paramList = params.split(',').map((p) => p.trim().split('=')[0].trim()).filter(Boolean);
    methodParams['constructor'] = paramList;
    const paramNames = new Set(paramList);
    const baseArgs = ctorMatch[2];
    const superLine = baseArgs !== undefined ? `super(${baseArgs});\n` : baseClass ? 'super();\n' : '';
    const body = prefixCSharpBodyFields(rawBody.replace(/\bbase\./g, 'super.'), paramNames, fieldNames);
    const defaultInits = fields
      .filter((f) => f.defaultVal !== 'undefined')
      .map((f) => `if (this.${f.name} === undefined) this.${f.name} = ${f.defaultVal};`)
      .join('\n');
    return `constructor(${params}) {\n${superLine}${body}\n${defaultInits}\n}`;
  }

  // Regular method
  const methodRe = /^\s*(static\s+)?(?:[A-Za-z_]\w*(?:<[^>]+>)?(?:\[\])?\s+)([A-Za-z_]\w*)\s*\(([^)]*)\)\s*$/;
  const mm = cleanHeader.match(methodRe);
  if (mm) {
    const isStatic = Boolean(mm[1]);
    const mName = mm[2];
    const params = cleanCsParams(mm[3]);
    const paramList = params.split(',').map((p) => p.trim().split('=')[0].trim()).filter(Boolean);
    if (!isStatic) methodParams[mName] = paramList;
    const paramNames = new Set(paramList);
    let body = rawBody.replace(/\bbase\./g, 'super.');
    if (isStatic) {
      for (const smName of staticMethodNames) {
        body = body.replace(new RegExp(`(?<!\\.)\\b${smName}\\s*\\(`, 'g'), `${clsName}.${smName}(`);
      }
    } else {
      body = prefixCSharpBodyFields(body, paramNames, fieldNames);
    }
    return `${isStatic ? 'static ' : ''}${mName}(${params}) {\n${body}\n}`;
  }

  return methodSrc;
}

function qualifyInterpolatedFieldsInClass(
  code: string,
  clsName: string,
  fieldNames: string[],
  methodParams: Record<string, string[]>
): string {
  const clsRe = new RegExp(`\\bclass\\s+${clsName}(?:\\s+extends\\s+[A-Za-z_]\\w*)?\\s*\\{`);
  const m = clsRe.exec(code);
  if (!m) return code;

  const bodyStart = m.index + m[0].length;
  let depth = 1;
  let cursor = bodyStart;
  while (cursor < code.length && depth > 0) {
    if (code[cursor] === '{') depth++;
    else if (code[cursor] === '}') depth--;
    cursor++;
  }

  let clsBody = code.slice(bodyStart, cursor - 1);
  // Process each non-static method inside clsBody
  for (const [mName, pList] of Object.entries(methodParams)) {
    const pSet = new Set(pList);
    const mRe = new RegExp(`(?<!static\\s+)\\b${mName}\\s*\\([^)]*\\)\\s*\\{`);
    const mm = mRe.exec(clsBody);
    if (!mm) continue;
    const mStart = mm.index + mm[0].length;
    let mDepth = 1;
    let mCursor = mStart;
    while (mCursor < clsBody.length && mDepth > 0) {
      if (clsBody[mCursor] === '{') mDepth++;
      else if (clsBody[mCursor] === '}') mDepth--;
      mCursor++;
    }
    let mBody = clsBody.slice(mStart, mCursor - 1);
    mBody = mBody.replace(/__csFmt\(([^()]+(?:\([^()]*\)[^()]*)*)\)/g, (_, inner) => {
      let updatedInner = inner;
      for (const f of fieldNames) {
        if (pSet.has(f)) continue;
        updatedInner = updatedInner.replace(new RegExp(`(?<!\\.)\\b${f}\\b`, 'g'), `this.${f}`);
      }
      return `__csFmt(${updatedInner})`;
    });
    clsBody = clsBody.slice(0, mStart) + mBody + clsBody.slice(mCursor - 1);
  }

  return code.slice(0, bodyStart) + clsBody + code.slice(cursor - 1);
}

function prefixCSharpBodyFields(body: string, paramNames: Set<string>, fieldNames: string[]): string {
  let updated = body;
  for (const f of fieldNames) {
    if (paramNames.has(f)) continue;
    updated = updated.replace(new RegExp(`(?<!\\.)\\b${f}\\b(?!\\s*:)`, 'g'), `this.${f}`);
  }
  return updated;
}

function cleanCsParams(params: string): string {
  const t = params.trim();
  if (!t) return '';
  return t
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

function maskCSharpStringsAndComments(
  src: string,
  literals: Array<{ type: 'normal' | 'interpolated'; raw: string }>
): string {
  let out = '';
  let i = 0;
  while (i < src.length) {
    if (src[i] === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i++;
      continue;
    }
    if (src[i] === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) {
        if (src[i] === '\n') out += '\n';
        i++;
      }
      i += 2;
      continue;
    }
    // Interpolated string $"..."
    if (src[i] === '$' && src[i + 1] === '"') {
      let j = i + 2;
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
      literals.push({ type: 'interpolated', raw: src.slice(i + 2, j - 1) });
      out += `__CSSTR_${idx}__`;
      i = j;
      continue;
    }
    // Normal string "..."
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
      literals.push({ type: 'normal', raw: src.slice(i, j) });
      out += `__CSSTR_${idx}__`;
      i = j;
      continue;
    }
    // Char literal '...'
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
      literals.push({ type: 'normal', raw: src.slice(i, j) });
      out += `__CSSTR_${idx}__`;
      i = j;
      continue;
    }
    out += src[i];
    i++;
  }
  return out;
}

function restoreCSharpStrings(
  code: string,
  literals: Array<{ type: 'normal' | 'interpolated'; raw: string }>
): string {
  return code.replace(/__CSSTR_(\d+)__/g, (_, idxStr) => {
    const item = literals[parseInt(idxStr, 10)];
    if (!item) return '""';
    if (item.type === 'normal') return item.raw;
    // Convert interpolated string content: handle `{{`/`}}` escapes, `{expr:F2}`, and `{expr}`
    let content = item.raw.replace(/`/g, '\\`');
    content = content.replace(/\{\{/g, '__LBRACE__').replace(/\}\}/g, '__RBRACE__');
    content = content.replace(/\{([^}]+)\}/g, (__, inner) => {
      const colonIdx = inner.lastIndexOf(':');
      if (colonIdx > 0) {
        const expr = inner.slice(0, colonIdx).trim();
        const fmt = inner.slice(colonIdx + 1).trim();
        const fMatch = fmt.match(/^[FfNn](\d+)$/);
        if (fMatch) {
          return `\${Number(${expr}).toFixed(${fMatch[1]})}`;
        }
        const cMatch = fmt.match(/^[Cc](\d*)$/);
        if (cMatch) {
          const dec = cMatch[1] || '2';
          return `\${"R$ " + Number(${expr}).toFixed(${dec})}`;
        }
      }
      const cleanedExpr = inner
        .replace(/\.Length\b/g, '.length')
        .replace(/\.Message\b/g, '.message')
        .replace(/\.ToUpper\(\s*\)/g, '.toUpperCase()')
        .replace(/\.ToLower\(\s*\)/g, '.toLowerCase()');
      return `\${__csFmt(${cleanedExpr})}`;
    });
    content = content.replace(/__LBRACE__/g, '{').replace(/__RBRACE__/g, '}');
    return `\`${content}\``;
  });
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

function stripOuterBraces(text: string): string {
  const t = text.trim();
  if (t.startsWith('{') && t.endsWith('}')) {
    return t.slice(1, -1).trim();
  }
  return t;
}
