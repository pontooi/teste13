import { ExecutionResult } from '../../types';

type SqlValue = string | number | boolean | null;
type SqlRow = Record<string, SqlValue>;

interface SqlTable {
  columns: string[];
  rows: SqlRow[];
}

function createInitialDatabase(): Record<string, SqlTable> {
  return {
    alunos: {
      columns: ['id', 'nome', 'email', 'cidade', 'idade', 'nota_media'],
      rows: [
        { id: 1, nome: 'Ana Souza', email: 'ana@dualdev.com', cidade: 'São Paulo', idade: 22, nota_media: 9.2 },
        { id: 2, nome: 'Bruno Lima', email: 'bruno@dualdev.com', cidade: 'Rio de Janeiro', idade: 25, nota_media: 8.4 },
        { id: 3, nome: 'Carla Dias', email: 'carla@dualdev.com', cidade: 'Belo Horizonte', idade: 19, nota_media: 9.7 },
        { id: 4, nome: 'Diego Costa', email: 'diego@dualdev.com', cidade: 'São Paulo', idade: 28, nota_media: 7.5 },
        { id: 5, nome: 'Elena Rocha', email: 'elena@dualdev.com', cidade: 'Curitiba', idade: 21, nota_media: 8.9 },
      ],
    },
    cursos: {
      columns: ['id', 'titulo', 'categoria', 'carga_horaria', 'preco'],
      rows: [
        { id: 101, titulo: 'SQL Completo', categoria: 'Dados', carga_horaria: 40, preco: 120 },
        { id: 102, titulo: 'React Moderno', categoria: 'Front-end', carga_horaria: 50, preco: 180 },
        { id: 103, titulo: 'Node.js APIs', categoria: 'Back-end', carga_horaria: 45, preco: 160 },
        { id: 104, titulo: 'Python Automação', categoria: 'Dados', carga_horaria: 35, preco: 110 },
      ],
    },
    matriculas: {
      columns: ['id', 'aluno_id', 'curso_id', 'status', 'progresso'],
      rows: [
        { id: 1, aluno_id: 1, curso_id: 101, status: 'concluido', progresso: 100 },
        { id: 2, aluno_id: 1, curso_id: 102, status: 'ativo', progresso: 75 },
        { id: 3, aluno_id: 2, curso_id: 103, status: 'ativo', progresso: 60 },
        { id: 4, aluno_id: 3, curso_id: 101, status: 'concluido', progresso: 100 },
        { id: 5, aluno_id: 3, curso_id: 103, status: 'ativo', progresso: 85 },
        { id: 6, aluno_id: 4, curso_id: 104, status: 'ativo', progresso: 40 },
      ],
    },
    produtos: {
      columns: ['id', 'nome', 'categoria', 'preco', 'estoque'],
      rows: [
        { id: 1, nome: 'Teclado Mecânico', categoria: 'Periféricos', preco: 350, estoque: 14 },
        { id: 2, nome: 'Mouse Sem Fio', categoria: 'Periféricos', preco: 140, estoque: 32 },
        { id: 3, nome: 'Monitor 27"', categoria: 'Monitores', preco: 1290, estoque: 6 },
        { id: 4, nome: 'Webcam HD', categoria: 'Acessórios', preco: 220, estoque: 0 },
        { id: 5, nome: 'Headset USB', categoria: 'Acessórios', preco: 280, estoque: 18 },
      ],
    },
  };
}

function stripSqlComments(sql: string): string {
  return sql
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .split('\n')
    .map((line) => {
      let inSingle = false;
      let inDouble = false;
      for (let i = 0; i < line.length - 1; i++) {
        const ch = line[i];
        if (ch === "'" && !inDouble) inSingle = !inSingle;
        else if (ch === '"' && !inSingle) inDouble = !inDouble;
        else if (!inSingle && !inDouble && ch === '-' && line[i + 1] === '-') {
          return line.slice(0, i);
        }
      }
      return line;
    })
    .join('\n');
}

function splitStatements(sql: string): string[] {
  const statements: string[] = [];
  let current = '';
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      current += ch;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      current += ch;
    } else if (ch === ';' && !inSingle && !inDouble) {
      const trimmed = current.trim();
      if (trimmed) statements.push(trimmed);
      current = '';
    } else {
      current += ch;
    }
  }
  const tail = current.trim();
  if (tail) statements.push(tail);
  return statements;
}

function splitTopLevelCommas(str: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === ',' && depth === 0) {
        parts.push(cur.trim());
        cur = '';
        continue;
      }
    }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseLiteral(raw: string): SqlValue {
  const trimmed = raw.trim();
  if (/^null$/i.test(trimmed)) return null;
  if (/^true$/i.test(trimmed)) return true;
  if (/^false$/i.test(trimmed)) return false;
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return Number(trimmed);
  }
  return trimmed;
}

function resolveField(row: SqlRow, fieldExpr: string): SqlValue {
  const key = fieldExpr.trim();
  if (key in row) return row[key];
  const lower = key.toLowerCase();
  for (const k of Object.keys(row)) {
    if (k.toLowerCase() === lower) return row[k];
  }
  const withoutTable = key.includes('.') ? key.split('.').pop()!.trim() : key;
  for (const k of Object.keys(row)) {
    if (k === withoutTable || k.toLowerCase() === withoutTable.toLowerCase()) return row[k];
  }
  return undefined as unknown as SqlValue;
}

function evaluateValueOrExpr(row: SqlRow, expr: string): SqlValue {
  const trimmed = expr.trim();
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    /^-?\d+(\.\d+)?$/.test(trimmed) ||
    /^(null|true|false)$/i.test(trimmed)
  ) {
    return parseLiteral(trimmed);
  }
  const upperMatch = trimmed.match(/^(UPPER|LOWER)\s*\((.+)\)$/i);
  if (upperMatch) {
    const fn = upperMatch[1].toUpperCase();
    const val = evaluateValueOrExpr(row, upperMatch[2]);
    const s = val == null ? '' : String(val);
    return fn === 'UPPER' ? s.toUpperCase() : s.toLowerCase();
  }
  const arithMatch = trimmed.match(/^(.+?)\s*([+\-*/])\s*(.+)$/);
  if (arithMatch) {
    const left = Number(evaluateValueOrExpr(row, arithMatch[1]));
    const right = Number(evaluateValueOrExpr(row, arithMatch[3]));
    if (!Number.isNaN(left) && !Number.isNaN(right)) {
      if (arithMatch[2] === '+') return left + right;
      if (arithMatch[2] === '-') return left - right;
      if (arithMatch[2] === '*') return left * right;
      if (arithMatch[2] === '/') return right === 0 ? null : Number((left / right).toFixed(2));
    }
  }
  const fieldVal = resolveField(row, trimmed);
  return fieldVal === undefined ? null : fieldVal;
}

function splitLogical(cond: string, op: 'OR' | 'AND'): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  const regex = new RegExp(`^\\s+${op}\\s+`, 'i');

  for (let i = 0; i < cond.length; i++) {
    const ch = cond[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        const rest = cond.slice(i);
        const m = rest.match(regex);
        if (m) {
          parts.push(cur.trim());
          cur = '';
          i += m[0].length - 1;
          continue;
        }
      }
    }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function evaluateCondition(row: SqlRow, condition: string): boolean {
  let cond = condition.trim();
  if (!cond) return true;

  // Strip wrapping parens if balanced
  while (cond.startsWith('(') && cond.endsWith(')')) {
    let depth = 0;
    let balancedOuter = true;
    for (let i = 0; i < cond.length; i++) {
      if (cond[i] === '(') depth++;
      else if (cond[i] === ')') depth--;
      if (depth === 0 && i < cond.length - 1) {
        balancedOuter = false;
        break;
      }
    }
    if (balancedOuter) cond = cond.slice(1, -1).trim();
    else break;
  }

  const orParts = splitLogical(cond, 'OR');
  if (orParts.length > 1) {
    return orParts.some((p) => evaluateCondition(row, p));
  }

  const andParts = splitLogical(cond, 'AND');
  if (andParts.length > 1) {
    return andParts.every((p) => evaluateCondition(row, p));
  }

  if (/^NOT\s+/i.test(cond)) {
    return !evaluateCondition(row, cond.replace(/^NOT\s+/i, ''));
  }

  const isNullMatch = cond.match(/^(.+?)\s+IS\s+(NOT\s+)?NULL$/i);
  if (isNullMatch) {
    const val = evaluateValueOrExpr(row, isNullMatch[1]);
    return isNullMatch[2] ? val !== null && val !== undefined : val === null || val === undefined;
  }

  const betweenMatch = cond.match(/^(.+?)\s+BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
  if (betweenMatch) {
    const val = Number(evaluateValueOrExpr(row, betweenMatch[1]));
    const low = Number(evaluateValueOrExpr(row, betweenMatch[2]));
    const high = Number(evaluateValueOrExpr(row, betweenMatch[3]));
    return val >= low && val <= high;
  }

  const inMatch = cond.match(/^(.+?)\s+(NOT\s+)?IN\s*\((.+)\)$/i);
  if (inMatch) {
    const val = evaluateValueOrExpr(row, inMatch[1]);
    const list = splitTopLevelCommas(inMatch[3]).map(parseLiteral);
    const found = list.some((item) => item == val);
    return inMatch[2] ? !found : found;
  }

  const likeMatch = cond.match(/^(.+?)\s+(NOT\s+)?LIKE\s+(.+)$/i);
  if (likeMatch) {
    const left = String(evaluateValueOrExpr(row, likeMatch[1]) ?? '');
    const patternRaw = String(parseLiteral(likeMatch[3]) ?? '');
    const escaped = patternRaw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.');
    const re = new RegExp(`^${escaped}$`, 'i');
    const matched = re.test(left);
    return likeMatch[2] ? !matched : matched;
  }

  const cmpMatch = cond.match(/^(.+?)\s*(=|!=|<>|<=|>=|<|>)\s*(.+)$/);
  if (cmpMatch) {
    const left = evaluateValueOrExpr(row, cmpMatch[1]);
    const op = cmpMatch[2];
    const right = evaluateValueOrExpr(row, cmpMatch[3]);
    if (op === '=') return left == right;
    if (op === '!=' || op === '<>') return left != right;
    if (left == null || right == null) return false;
    if (op === '<') return left < right;
    if (op === '<=') return left <= right;
    if (op === '>') return left > right;
    if (op === '>=') return left >= right;
  }

  return true;
}

function computeAggregate(rows: SqlRow[], expr: string): SqlValue {
  const m = expr.trim().match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(.+?)\s*\)$/i);
  if (!m) return null;
  const fn = m[1].toUpperCase();
  const arg = m[2].trim();

  if (fn === 'COUNT') {
    if (arg === '*') return rows.length;
    return rows.filter((r) => evaluateValueOrExpr(r, arg) != null).length;
  }

  const nums = rows
    .map((r) => evaluateValueOrExpr(r, arg))
    .filter((v) => v != null && !Number.isNaN(Number(v)))
    .map(Number);

  if (nums.length === 0) return fn === 'SUM' ? 0 : null;
  if (fn === 'SUM') return Number(nums.reduce((a, b) => a + b, 0).toFixed(2));
  if (fn === 'AVG') return Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
  if (fn === 'MIN') return Math.min(...nums);
  if (fn === 'MAX') return Math.max(...nums);
  return null;
}

function formatTable(columns: string[], rows: SqlRow[]): string {
  if (columns.length === 0) return '(sem colunas)';
  const strRows = rows.map((r) =>
    columns.map((c) => {
      const v = r[c];
      return v === null || v === undefined ? 'NULL' : String(v);
    })
  );

  const widths = columns.map((col, idx) =>
    Math.max(col.length, ...strRows.map((sr) => sr[idx].length), 3)
  );

  const border = '+' + widths.map((w) => '-'.repeat(w + 2)).join('+') + '+';
  const header =
    '| ' + columns.map((c, idx) => c.padEnd(widths[idx])).join(' | ') + ' |';
  const body = strRows.map(
    (sr) => '| ' + sr.map((cell, idx) => cell.padEnd(widths[idx])).join(' | ') + ' |'
  );

  return [border, header, border, ...body, border, `(${rows.length} ${rows.length === 1 ? 'linha' : 'linhas'})`].join('\n');
}

function getTable(db: Record<string, SqlTable>, name: string): SqlTable {
  const clean = name.replace(/[`"]/g, '').trim();
  const foundKey = Object.keys(db).find((k) => k.toLowerCase() === clean.toLowerCase());
  if (!foundKey) {
    throw new Error(`Tabela "${clean}" não encontrada. Tabelas disponíveis: ${Object.keys(db).join(', ')}`);
  }
  return db[foundKey];
}

export async function runSqlCode(code: string): Promise<ExecutionResult> {
  const startTime = performance.now();
  const db = createInitialDatabase();
  const outputs: string[] = [];

  try {
    const cleaned = stripSqlComments(code);
    const statements = splitStatements(cleaned);

    if (statements.length === 0) {
      return {
        stdout: 'Nenhuma instrução SQL informada. Exemplo: SELECT * FROM alunos;',
        executionTimeMs: Math.round(performance.now() - startTime),
      };
    }

    for (const stmt of statements) {
      const normalized = stmt.replace(/\s+/g, ' ').trim();

      // SHOW TABLES
      if (/^SHOW\s+TABLES$/i.test(normalized)) {
        const rows = Object.keys(db).map((t) => ({ tabela: t, registros: db[t].rows.length }));
        outputs.push(formatTable(['tabela', 'registros'], rows));
        continue;
      }

      // DESCRIBE / DESC
      const descMatch = normalized.match(/^(?:DESCRIBE|DESC)\s+(\w+)$/i);
      if (descMatch) {
        const table = getTable(db, descMatch[1]);
        const rows = table.columns.map((c, idx) => ({ ordem: idx + 1, coluna: c }));
        outputs.push(formatTable(['ordem', 'coluna'], rows));
        continue;
      }

      // CREATE TABLE
      const createMatch = normalized.match(
        /^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(\w+)\s*\((.+)\)$/i
      );
      if (createMatch) {
        const tableName = createMatch[1].toLowerCase();
        const colsRaw = splitTopLevelCommas(createMatch[2]);
        const cols: string[] = [];
        for (const colDef of colsRaw) {
          if (/^(PRIMARY\s+KEY|FOREIGN\s+KEY|CONSTRAINT|UNIQUE|CHECK)\b/i.test(colDef)) continue;
          const colName = colDef.trim().split(/\s+/)[0].replace(/[`"]/g, '');
          if (colName) cols.push(colName);
        }
        db[tableName] = { columns: cols, rows: [] };
        outputs.push(`Tabela "${tableName}" criada com sucesso (${cols.join(', ')}).`);
        continue;
      }

      // DROP TABLE
      const dropMatch = normalized.match(/^DROP\s+TABLE\s+(?:IF\s+EXISTS\s+)?(\w+)$/i);
      if (dropMatch) {
        const name = dropMatch[1].toLowerCase();
        if (db[name]) {
          delete db[name];
          outputs.push(`Tabela "${name}" removida com sucesso.`);
        } else {
          outputs.push(`Tabela "${name}" não existia.`);
        }
        continue;
      }

      // ALTER TABLE ADD COLUMN
      const alterMatch = normalized.match(
        /^ALTER\s+TABLE\s+(\w+)\s+ADD\s+(?:COLUMN\s+)?(\w+)/i
      );
      if (alterMatch) {
        const table = getTable(db, alterMatch[1]);
        const newCol = alterMatch[2];
        if (!table.columns.includes(newCol)) {
          table.columns.push(newCol);
          table.rows = table.rows.map((r) => ({ ...r, [newCol]: null }));
        }
        outputs.push(`Coluna "${newCol}" adicionada à tabela "${alterMatch[1]}".`);
        continue;
      }

      // INSERT INTO
      const insertMatch = normalized.match(
        /^INSERT\s+INTO\s+(\w+)\s*(?:\(([^)]+)\))?\s*VALUES\s*(.+)$/i
      );
      if (insertMatch) {
        const table = getTable(db, insertMatch[1]);
        const targetCols = insertMatch[2]
          ? splitTopLevelCommas(insertMatch[2]).map((c) => c.replace(/[`"]/g, '').trim())
          : table.columns;
        const tuplesMatches = [...insertMatch[3].matchAll(/\(([^)]+)\)/g)];
        if (tuplesMatches.length === 0) {
          throw new Error('Sintaxe inválida em INSERT INTO ... VALUES (...)');
        }
        for (const tm of tuplesMatches) {
          const vals = splitTopLevelCommas(tm[1]).map(parseLiteral);
          const row: SqlRow = {};
          for (const col of table.columns) row[col] = null;
          targetCols.forEach((col, i) => {
            row[col] = vals[i] !== undefined ? vals[i] : null;
          });
          table.rows.push(row);
        }
        outputs.push(`${tuplesMatches.length} registro(s) inserido(s) em "${insertMatch[1]}".`);
        continue;
      }

      // UPDATE
      const updateMatch = normalized.match(
        /^UPDATE\s+(\w+)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/i
      );
      if (updateMatch) {
        const table = getTable(db, updateMatch[1]);
        const assignments = splitTopLevelCommas(updateMatch[2]).map((pair) => {
          const eq = pair.indexOf('=');
          if (eq < 0) throw new Error(`Atribuição inválida no UPDATE: ${pair}`);
          return {
            col: pair.slice(0, eq).trim(),
            expr: pair.slice(eq + 1).trim(),
          };
        });
        const whereClause = updateMatch[3] || '';
        let affected = 0;
        table.rows = table.rows.map((row) => {
          if (!whereClause || evaluateCondition(row, whereClause)) {
            affected++;
            const updated = { ...row };
            for (const a of assignments) {
              updated[a.col] = evaluateValueOrExpr(updated, a.expr);
            }
            return updated;
          }
          return row;
        });
        outputs.push(`${affected} registro(s) atualizado(s) em "${updateMatch[1]}".`);
        continue;
      }

      // DELETE
      const deleteMatch = normalized.match(/^DELETE\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+))?$/i);
      if (deleteMatch) {
        const table = getTable(db, deleteMatch[1]);
        const whereClause = deleteMatch[2] || '';
        const before = table.rows.length;
        table.rows = whereClause ? table.rows.filter((r) => !evaluateCondition(r, whereClause)) : [];
        const removed = before - table.rows.length;
        outputs.push(`${removed} registro(s) removido(s) de "${deleteMatch[1]}".`);
        continue;
      }

      // SELECT
      const selectMatch = normalized.match(
        /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+(.+)$/i
      );
      if (selectMatch) {
        const isDistinct = Boolean(selectMatch[1]);
        const selectExprRaw = selectMatch[2].trim();
        let rest = selectMatch[3].trim();

        const extractClause = (keywordRegex: RegExp, input: string): [string, string] => {
          const m = input.match(keywordRegex);
          if (!m || m.index === undefined) return [input, ''];
          return [input.slice(0, m.index).trim(), input.slice(m.index + m[0].length).trim()];
        };

        let limitStr = '';
        let orderStr = '';
        let havingStr = '';
        let groupStr = '';
        let whereStr = '';

        [rest, limitStr] = extractClause(/\s+LIMIT\s+/i, rest);
        [rest, orderStr] = extractClause(/\s+ORDER\s+BY\s+/i, rest);
        [rest, havingStr] = extractClause(/\s+HAVING\s+/i, rest);
        [rest, groupStr] = extractClause(/\s+GROUP\s+BY\s+/i, rest);
        [rest, whereStr] = extractClause(/\s+WHERE\s+/i, rest);

        // Parse FROM + optional JOINs
        const joinRegex = /\b(INNER\s+JOIN|LEFT\s+(?:OUTER\s+)?JOIN|JOIN)\b/gi;
        const joinParts = rest.split(joinRegex);
        const baseSpec = joinParts[0].trim().split(/\s+(?:AS\s+)?/i);
        const baseTableName = baseSpec[0];
        const baseAlias = baseSpec[1] || baseTableName;
        const baseTable = getTable(db, baseTableName);

        let workingRows: SqlRow[] = baseTable.rows.map((r) => {
          const prefixed: SqlRow = { ...r };
          for (const k of Object.keys(r)) {
            prefixed[`${baseAlias}.${k}`] = r[k];
            prefixed[`${baseTableName}.${k}`] = r[k];
          }
          return prefixed;
        });

        let availableCols = [...baseTable.columns];

        for (let j = 1; j < joinParts.length; j += 2) {
          const joinType = joinParts[j].toUpperCase();
          const joinClause = (joinParts[j + 1] || '').trim();
          const onMatch = joinClause.match(/^(\w+)(?:\s+(?:AS\s+)?(\w+))?\s+ON\s+(.+)$/i);
          if (!onMatch) throw new Error(`Sintaxe de JOIN inválida: ${joinClause}`);
          const rightTableName = onMatch[1];
          const rightAlias = onMatch[2] || rightTableName;
          const onCond = onMatch[3].trim();
          const rightTable = getTable(db, rightTableName);
          const isLeft = joinType.includes('LEFT');

          for (const col of rightTable.columns) {
            if (!availableCols.includes(col)) availableCols.push(col);
          }

          const nextRows: SqlRow[] = [];
          for (const leftRow of workingRows) {
            let matchedAny = false;
            for (const rightRow of rightTable.rows) {
              const merged: SqlRow = { ...leftRow };
              for (const k of Object.keys(rightRow)) {
                if (!(k in merged)) merged[k] = rightRow[k];
                merged[`${rightAlias}.${k}`] = rightRow[k];
                merged[`${rightTableName}.${k}`] = rightRow[k];
              }
              if (evaluateCondition(merged, onCond)) {
                matchedAny = true;
                nextRows.push(merged);
              }
            }
            if (!matchedAny && isLeft) {
              const padded: SqlRow = { ...leftRow };
              for (const k of rightTable.columns) {
                if (!(k in padded)) padded[k] = null;
                padded[`${rightAlias}.${k}`] = null;
              }
              nextRows.push(padded);
            }
          }
          workingRows = nextRows;
        }

        if (whereStr) {
          workingRows = workingRows.filter((r) => evaluateCondition(r, whereStr));
        }

        const selectItems = splitTopLevelCommas(selectExprRaw).map((raw) => {
          const asMatch = raw.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_"]+)$/i);
          if (asMatch) {
            return {
              expr: asMatch[1].trim(),
              label: asMatch[2].replace(/"/g, '').trim(),
            };
          }
          return { expr: raw.trim(), label: raw.trim() };
        });

        const hasAggregates = selectItems.some((item) =>
          /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(item.expr)
        );

        let resultCols: string[] = [];
        let resultRows: SqlRow[] = [];

        if (groupStr || hasAggregates) {
          const groupCols = groupStr ? splitTopLevelCommas(groupStr) : [];
          const buckets = new Map<string, SqlRow[]>();

          if (groupCols.length === 0) {
            buckets.set('__all__', workingRows);
          } else {
            for (const r of workingRows) {
              const key = JSON.stringify(groupCols.map((gc) => evaluateValueOrExpr(r, gc)));
              if (!buckets.has(key)) buckets.set(key, []);
              buckets.get(key)!.push(r);
            }
          }

          resultCols = selectItems.map((it) => it.label);
          for (const bucketRows of buckets.values()) {
            const sample = bucketRows[0] || {};
            const outRow: SqlRow = { ...sample };
            for (const it of selectItems) {
              if (/^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(it.expr)) {
                outRow[it.label] = computeAggregate(bucketRows, it.expr);
              } else {
                outRow[it.label] = evaluateValueOrExpr(sample, it.expr);
              }
            }
            if (havingStr) {
              // Allow HAVING on aggregate expressions or aliases
              const havingResolved = havingStr.replace(
                /(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*[^)]+\s*\)/gi,
                (aggExpr) => String(computeAggregate(bucketRows, aggExpr) ?? 'NULL')
              );
              if (!evaluateCondition(outRow, havingResolved)) continue;
            }
            const projected: SqlRow = {};
            for (const c of resultCols) projected[c] = outRow[c] ?? null;
            resultRows.push(projected);
          }
        } else {
          if (selectItems.length === 1 && selectItems[0].expr === '*') {
            resultCols = availableCols;
            resultRows = workingRows.map((r) => {
              const projected: SqlRow = {};
              for (const c of resultCols) projected[c] = r[c] ?? null;
              return projected;
            });
          } else {
            resultCols = selectItems.map((it) => it.label);
            resultRows = workingRows.map((r) => {
              const projected: SqlRow = {};
              for (const it of selectItems) {
                projected[it.label] = evaluateValueOrExpr(r, it.expr);
              }
              return projected;
            });
          }
        }

        if (isDistinct) {
          const seen = new Set<string>();
          resultRows = resultRows.filter((r) => {
            const sig = JSON.stringify(resultCols.map((c) => r[c]));
            if (seen.has(sig)) return false;
            seen.add(sig);
            return true;
          });
        }

        if (orderStr) {
          const orderSpecs = splitTopLevelCommas(orderStr).map((os) => {
            const parts = os.trim().split(/\s+/);
            return {
              col: parts[0],
              desc: parts[1]?.toUpperCase() === 'DESC',
            };
          });
          resultRows.sort((a, b) => {
            for (const spec of orderSpecs) {
              const av = resolveField(a, spec.col);
              const bv = resolveField(b, spec.col);
              if (av === bv) continue;
              if (av == null) return 1;
              if (bv == null) return -1;
              const cmp = av < bv ? -1 : 1;
              return spec.desc ? -cmp : cmp;
            }
            return 0;
          });
        }

        if (limitStr) {
          const limitNum = parseInt(limitStr.split(/\s+/)[0], 10);
          if (!Number.isNaN(limitNum) && limitNum >= 0) {
            resultRows = resultRows.slice(0, limitNum);
          }
        }

        outputs.push(formatTable(resultCols, resultRows));
        continue;
      }

      throw new Error(`Comando SQL não reconhecido: "${normalized}"`);
    }

    return {
      stdout: outputs.join('\n\n'),
      executionTimeMs: Math.round(performance.now() - startTime),
    };
  } catch (err: any) {
    return {
      stdout: outputs.join('\n\n'),
      stderr: `Erro SQL: ${err.message || String(err)}`,
      executionTimeMs: Math.round(performance.now() - startTime),
    };
  }
}
