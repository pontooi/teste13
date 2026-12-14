import { Lesson } from '../../types';

export const sqlLessons: Lesson[] = [
  {
    id: 'sql-1',
    title: '1. Consultando Tudo com SELECT *',
    trackId: 'sql',
    category: 'Fundamentos',
    description: 'Liste todos os registros da tabela alunos usando SELECT * FROM.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 5,
    theory: `### O Comando Principal do SQL

#### Habilidades
- Consultar todas as colunas e linhas de uma tabela com \`SELECT * FROM\`.
- Conhecer as tabelas pré-carregadas: \`alunos\`, \`cursos\`, \`matriculas\` e \`produtos\`.

Em bancos relacionais, **SELECT** busca informações armazenadas sem alterar os dados originais.

\`\`\`sql
SELECT * FROM cursos;
\`\`\`

#### Boas Práticas & Resumo
- Termine instruções SQL com ponto e vírgula (\`;\`).
- Use \`SHOW TABLES;\` a qualquer momento para listar as tabelas disponíveis no banco.`,
    initialCode: `-- Consulte todos os dados da tabela alunos\n`,
    solutionCode: `SELECT * FROM alunos;`,
    instructions: 'Escreva uma consulta SQL que retorne todas as colunas e linhas da tabela alunos.',
    hints: ['Use SELECT * FROM alunos;'],
    testCases: [
      { id: 'sql1-1', description: 'Deve usar SELECT * FROM alunos', validator: (c) => ({ passed: /select\s+\*\s+from\s+alunos/i.test(c), message: 'Use SELECT * FROM alunos;' }) },
      { id: 'sql1-2', description: 'Deve retornar Ana Souza e Bruno Lima', expectedOutputSnippet: 'Ana Souza' },
    ],
  },
  {
    id: 'sql-2',
    title: '2. Colunas Específicas & Apelidos (AS)',
    trackId: 'sql',
    category: 'Fundamentos',
    description: 'Selecione apenas nome e cidade dos alunos renomeando as colunas com AS.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 5,
    theory: `### Projetando Apenas o Necessário

#### Habilidades
- Selecionar colunas específicas separadas por vírgula.
- Criar apelidos legíveis na saída usando \`AS\`.

\`\`\`sql
SELECT titulo AS curso, preco AS valor FROM cursos;
\`\`\``,
    initialCode: `-- Selecione nome e nota_media (com apelido nota) da tabela alunos\n`,
    solutionCode: `SELECT nome, nota_media AS nota FROM alunos;`,
    instructions: 'Selecione as colunas nome e nota_media (renomeando nota_media AS nota) da tabela alunos.',
    hints: ['Use SELECT nome, nota_media AS nota FROM alunos;'],
    testCases: [
      { id: 'sql2-1', description: 'Deve renomear com AS nota', validator: (c) => ({ passed: /nota_media\s+as\s+nota/i.test(c), message: 'Use nota_media AS nota.' }) },
      { id: 'sql2-2', description: 'Deve exibir Carla Dias', expectedOutputSnippet: 'Carla Dias' },
    ],
  },
  {
    id: 'sql-3',
    title: '3. Filtrando Registros com WHERE',
    trackId: 'sql',
    category: 'Filtros',
    description: 'Use a cláusula WHERE para buscar alunos com nota maior ou igual a 9.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Filtrando Linhas com Precisão

#### Habilidades
- Aplicar condições numéricas e textuais com \`WHERE\`.
- Comparar valores usando \`=\`, \`!=\`, \`>\`, \`>=\`, \`<\`, \`<=\`.

\`\`\`sql
SELECT nome, preco FROM produtos WHERE preco > 300;
\`\`\``,
    initialCode: `-- Liste nome e nota_media dos alunos com nota_media >= 9\n`,
    solutionCode: `SELECT nome, nota_media FROM alunos WHERE nota_media >= 9;`,
    instructions: 'Selecione nome e nota_media da tabela alunos onde nota_media >= 9.',
    hints: ['Use WHERE nota_media >= 9 ao final da consulta.'],
    testCases: [
      { id: 'sql3-1', description: 'Deve usar WHERE nota_media >= 9', validator: (c) => ({ passed: /where\s+nota_media\s*>=\s*9/i.test(c), message: 'Use WHERE nota_media >= 9.' }) },
      { id: 'sql3-2', description: 'Deve retornar Carla Dias', expectedOutputSnippet: 'Carla Dias' },
    ],
  },
  {
    id: 'sql-4',
    title: '4. Operadores Lógicos AND e OR',
    trackId: 'sql',
    category: 'Filtros',
    description: 'Combine múltiplas condições na cláusula WHERE com AND e OR.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Combinando Regras

- \`AND\` exige que **todas** as condições sejam verdadeiras.
- \`OR\` retorna a linha se **pelo menos uma** condição for verdadeira.

\`\`\`sql
SELECT nome, cidade FROM alunos WHERE cidade = 'São Paulo' AND idade < 25;
\`\`\``,
    initialCode: `-- Liste nome e preco dos produtos com categoria = 'Periféricos' AND preco < 200\n`,
    solutionCode: `SELECT nome, preco FROM produtos WHERE categoria = 'Periféricos' AND preco < 200;`,
    instructions: "Selecione nome e preco da tabela produtos onde categoria = 'Periféricos' AND preco < 200.",
    hints: ["Lembre das aspas simples em 'Periféricos'."],
    testCases: [
      { id: 'sql4-1', description: 'Deve usar AND na condição', validator: (c) => ({ passed: /\band\b/i.test(c), message: 'Combine os filtros com AND.' }) },
      { id: 'sql4-2', description: 'Deve retornar Mouse Sem Fio', expectedOutputSnippet: 'Mouse Sem Fio' },
    ],
  },
  {
    id: 'sql-5',
    title: '5. Buscas por Padrão com LIKE',
    trackId: 'sql',
    category: 'Filtros',
    description: 'Encontre textos parciais usando o operador LIKE e o curinga %.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Pesquisando Trechos de Texto

Com \`LIKE\`, o símbolo \`%\` representa qualquer sequência de caracteres:
- \`'Ana%'\` começa com Ana
- \`'%Souza'\` termina com Souza
- \`'%a%'\` contém a letra a`,
    initialCode: `-- Liste o nome dos alunos cujo nome termina com 'Silva' ou 'Souza'\nSELECT nome FROM alunos WHERE nome LIKE '%Souza';\n`,
    solutionCode: `SELECT nome FROM alunos WHERE nome LIKE '%a';`,
    instructions: "Selecione nome e email dos alunos onde nome LIKE '%Rocha' (ou qualquer busca usando LIKE '%Rocha').",
    hints: ["Use SELECT nome, email FROM alunos WHERE nome LIKE '%Rocha';"],
    testCases: [
      { id: 'sql5-1', description: 'Deve usar LIKE', validator: (c) => ({ passed: /\blike\b/i.test(c), message: 'Use o operador LIKE.' }) },
      { id: 'sql5-2', description: 'Deve encontrar Elena Rocha', expectedOutputSnippet: 'Elena Rocha' },
    ],
  },
  {
    id: 'sql-6',
    title: '6. Conjuntos e Faixas: IN e BETWEEN',
    trackId: 'sql',
    category: 'Filtros',
    description: 'Simplifique filtros de listas de valores com IN e faixas com BETWEEN.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Filtros Mais Limpos

\`\`\`sql
SELECT nome, cidade FROM alunos WHERE cidade IN ('São Paulo', 'Curitiba');
SELECT nome, idade FROM alunos WHERE idade BETWEEN 20 AND 25;
\`\`\``,
    initialCode: `-- Busque nome e preco dos produtos com preco BETWEEN 200 AND 400\n`,
    solutionCode: `SELECT nome, preco FROM produtos WHERE preco BETWEEN 200 AND 400;`,
    instructions: 'Selecione nome e preco da tabela produtos onde preco BETWEEN 200 AND 400.',
    hints: ['Use WHERE preco BETWEEN 200 AND 400;'],
    testCases: [
      { id: 'sql6-1', description: 'Deve usar BETWEEN', validator: (c) => ({ passed: /\bbetween\b/i.test(c), message: 'Use BETWEEN 200 AND 400.' }) },
      { id: 'sql6-2', description: 'Deve retornar Teclado Mecânico', expectedOutputSnippet: 'Teclado Mecânico' },
    ],
  },
  {
    id: 'sql-7',
    title: '7. Ordenando com ORDER BY',
    trackId: 'sql',
    category: 'Ordenação',
    description: 'Ordene resultados em ordem crescente (ASC) ou decrescente (DESC).',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Classificação de Resultados

Use \`ORDER BY coluna DESC\` para exibir do maior para o menor, ou \`ASC\` (padrão) do menor para o maior.

\`\`\`sql
SELECT nome, nota_media FROM alunos ORDER BY nota_media DESC;
\`\`\``,
    initialCode: `-- Liste titulo e preco da tabela cursos ordenados do maior preco para o menor\n`,
    solutionCode: `SELECT titulo, preco FROM cursos ORDER BY preco DESC;`,
    instructions: 'Selecione titulo e preco de cursos ordenando por preco DESC.',
    hints: ['Adicione ORDER BY preco DESC ao final.'],
    testCases: [
      { id: 'sql7-1', description: 'Deve usar ORDER BY preco DESC', validator: (c) => ({ passed: /order\s+by\s+preco\s+desc/i.test(c), message: 'Use ORDER BY preco DESC.' }) },
      { id: 'sql7-2', description: 'Deve listar React Moderno', expectedOutputSnippet: 'React Moderno' },
    ],
  },
  {
    id: 'sql-8',
    title: '8. DISTINCT e Paginação com LIMIT',
    trackId: 'sql',
    category: 'Ordenação',
    description: 'Remova duplicatas com DISTINCT e restrinja a quantidade de linhas com LIMIT.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Evitando Repetições e Limitando Saída

- \`SELECT DISTINCT cidade FROM alunos;\` remove cidades repetidas.
- \`LIMIT 2\` devolve apenas os 2 primeiros registros.`,
    initialCode: `-- Liste os 2 produtos mais caros (nome, preco) usando ORDER BY e LIMIT 2\n`,
    solutionCode: `SELECT nome, preco FROM produtos ORDER BY preco DESC LIMIT 2;`,
    instructions: 'Selecione nome e preco de produtos ordenados por preco DESC com LIMIT 2.',
    hints: ['Combine ORDER BY preco DESC LIMIT 2;'],
    testCases: [
      { id: 'sql8-1', description: 'Deve usar LIMIT 2', validator: (c) => ({ passed: /limit\s+2/i.test(c), message: 'Use LIMIT 2.' }) },
      { id: 'sql8-2', description: 'Deve retornar (2 linhas)', expectedOutputSnippet: '(2 linhas)' },
    ],
  },
  {
    id: 'sql-9',
    title: '9. Agregações: COUNT, SUM e AVG',
    trackId: 'sql',
    category: 'Agregação',
    description: 'Calcule totais, contagens e médias diretamente no banco de dados.',
    difficulty: 'Intermediário',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Resumos Estatísticos

Funções de agregação resumem várias linhas em um único valor:
- \`COUNT(*)\` conta registros
- \`SUM(coluna)\` soma valores numéricos
- \`AVG(coluna)\` calcula a média aritmética

\`\`\`sql
SELECT COUNT(*) AS total_alunos, AVG(nota_media) AS media_geral FROM alunos;
\`\`\``,
    initialCode: `-- Calcule COUNT(*) AS total e SUM(estoque) AS itens_estoque da tabela produtos\n`,
    solutionCode: `SELECT COUNT(*) AS total, SUM(estoque) AS itens_estoque FROM produtos;`,
    instructions: 'Calcule COUNT(*) AS total e SUM(estoque) AS itens_estoque na tabela produtos.',
    hints: ['Use SELECT COUNT(*) AS total, SUM(estoque) AS itens_estoque FROM produtos;'],
    testCases: [
      { id: 'sql9-1', description: 'Deve usar COUNT e SUM', validator: (c) => ({ passed: /count\(/i.test(c) && /sum\(/i.test(c), message: 'Use COUNT(*) e SUM(estoque).' }) },
      { id: 'sql9-2', description: 'Deve calcular soma 70', expectedOutputSnippet: '70' },
    ],
  },
  {
    id: 'sql-10',
    title: '10. Mínimo e Máximo com MIN e MAX',
    trackId: 'sql',
    category: 'Agregação',
    description: 'Descubra o menor e o maior valor numérico de uma coluna.',
    difficulty: 'Intermediário',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Encontrando Extremos

\`\`\`sql
SELECT MIN(preco) AS menor_preco, MAX(preco) AS maior_preco FROM cursos;
\`\`\``,
    initialCode: `-- Retorne MIN(nota_media) AS menor_nota e MAX(nota_media) AS maior_nota de alunos\n`,
    solutionCode: `SELECT MIN(nota_media) AS menor_nota, MAX(nota_media) AS maior_nota FROM alunos;`,
    instructions: 'Selecione MIN(nota_media) AS menor_nota e MAX(nota_media) AS maior_nota da tabela alunos.',
    hints: ['Use MIN(nota_media) e MAX(nota_media).'],
    testCases: [
      { id: 'sql10-1', description: 'Deve usar MIN e MAX', validator: (c) => ({ passed: /min\(/i.test(c) && /max\(/i.test(c), message: 'Use MIN() e MAX().' }) },
      { id: 'sql10-2', description: 'Deve exibir 9.7', expectedOutputSnippet: '9.7' },
    ],
  },
  {
    id: 'sql-11',
    title: '11. Agrupando Dados com GROUP BY',
    trackId: 'sql',
    category: 'Agregação',
    description: 'Agrupe linhas por categoria para calcular totais por grupo.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Relatórios por Categoria

\`GROUP BY\` divide os registros em grupos antes de aplicar \`COUNT\`, \`SUM\` ou \`AVG\`.

\`\`\`sql
SELECT cidade, COUNT(*) AS qtd FROM alunos GROUP BY cidade;
\`\`\``,
    initialCode: `-- Conte quantos produtos existem em cada categoria\n`,
    solutionCode: `SELECT categoria, COUNT(*) AS quantidade FROM produtos GROUP BY categoria;`,
    instructions: 'Agrupe produtos por categoria mostrando categoria e COUNT(*) AS quantidade.',
    hints: ['Use SELECT categoria, COUNT(*) AS quantidade FROM produtos GROUP BY categoria;'],
    testCases: [
      { id: 'sql11-1', description: 'Deve usar GROUP BY categoria', validator: (c) => ({ passed: /group\s+by\s+categoria/i.test(c), message: 'Agrupe usando GROUP BY categoria.' }) },
      { id: 'sql11-2', description: 'Deve exibir Periféricos', expectedOutputSnippet: 'Periféricos' },
    ],
  },
  {
    id: 'sql-12',
    title: '12. Filtrando Grupos com HAVING',
    trackId: 'sql',
    category: 'Agregação',
    description: 'Use HAVING para filtrar grupos criados pelo GROUP BY.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Diferença entre WHERE e HAVING

- \`WHERE\` filtra **linhas individuais** antes de agrupar.
- \`HAVING\` filtra **grupos** depois que as agregações foram calculadas.

\`\`\`sql
SELECT cidade, COUNT(*) AS total FROM alunos GROUP BY cidade HAVING COUNT(*) > 1;
\`\`\``,
    initialCode: `-- Mostre apenas categorias de produtos onde COUNT(*) >= 2\n`,
    solutionCode: `SELECT categoria, COUNT(*) AS total FROM produtos GROUP BY categoria HAVING COUNT(*) >= 2;`,
    instructions: 'Agrupe produtos por categoria e filtre com HAVING COUNT(*) >= 2.',
    hints: ['Adicione HAVING COUNT(*) >= 2 após GROUP BY categoria.'],
    testCases: [
      { id: 'sql12-1', description: 'Deve usar HAVING', validator: (c) => ({ passed: /\bhaving\b/i.test(c), message: 'Use a cláusula HAVING.' }) },
      { id: 'sql12-2', description: 'Deve retornar 2 grupos', expectedOutputSnippet: '(2 linhas)' },
    ],
  },
  {
    id: 'sql-13',
    title: '13. Relacionamentos com INNER JOIN',
    trackId: 'sql',
    category: 'Relacionamentos & JOIN',
    description: 'Cruze dados entre alunos e matriculas usando chave estrangeira.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Conectando Tabelas Relacionais

Em vez de duplicar o nome do aluno em toda matrícula, guardamos \`aluno_id\` e unimos com \`INNER JOIN\`:

\`\`\`sql
SELECT a.nome, m.status, m.progresso
FROM matriculas m
INNER JOIN alunos a ON m.aluno_id = a.id;
\`\`\``,
    initialCode: `-- Una matriculas com cursos exibindo titulo, status e progresso\n`,
    solutionCode: `SELECT c.titulo, m.status, m.progresso FROM matriculas m INNER JOIN cursos c ON m.curso_id = c.id;`,
    instructions: 'Faça um INNER JOIN entre matriculas (m) e cursos (c) onde m.curso_id = c.id exibindo c.titulo, m.status e m.progresso.',
    hints: ['Use FROM matriculas m INNER JOIN cursos c ON m.curso_id = c.id;'],
    testCases: [
      { id: 'sql13-1', description: 'Deve usar INNER JOIN', validator: (c) => ({ passed: /inner\s+join/i.test(c), message: 'Use INNER JOIN.' }) },
      { id: 'sql13-2', description: 'Deve exibir SQL Completo', expectedOutputSnippet: 'SQL Completo' },
    ],
  },
  {
    id: 'sql-14',
    title: '14. Preservando Sem Correspondência (LEFT JOIN)',
    trackId: 'sql',
    category: 'Relacionamentos & JOIN',
    description: 'Liste todos os alunos, mesmo quem ainda não possui matrícula.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### LEFT JOIN na Prática

Enquanto \`INNER JOIN\` descarta quem não tem correspondência (ex: Elena Rocha sem matrícula), o \`LEFT JOIN\` mantém todas as linhas da tabela da esquerda!

\`\`\`sql
SELECT a.nome, m.status
FROM alunos a
LEFT JOIN matriculas m ON a.id = m.aluno_id;
\`\`\``,
    initialCode: `-- Liste todos os alunos (a.nome) e m.status usando LEFT JOIN\n`,
    solutionCode: `SELECT a.nome, m.status FROM alunos a LEFT JOIN matriculas m ON a.id = m.aluno_id;`,
    instructions: 'Use LEFT JOIN de alunos (a) para matriculas (m) exibindo a.nome e m.status.',
    hints: ['Use FROM alunos a LEFT JOIN matriculas m ON a.id = m.aluno_id;'],
    testCases: [
      { id: 'sql14-1', description: 'Deve usar LEFT JOIN', validator: (c) => ({ passed: /left\s+join/i.test(c), message: 'Use LEFT JOIN.' }) },
      { id: 'sql14-2', description: 'Deve preservar Elena Rocha com NULL', expectedOutputSnippet: 'Elena Rocha' },
    ],
  },
  {
    id: 'sql-15',
    title: '15. Inserindo Registros (INSERT INTO)',
    trackId: 'sql',
    category: 'Manipulação (DML)',
    description: 'Adicione um novo registro na tabela e confira o resultado com SELECT.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Gravando Novos Dados

\`\`\`sql
INSERT INTO cursos (id, titulo, categoria, carga_horaria, preco)
VALUES (105, 'Git & GitHub', 'DevOps', 20, 90);
SELECT * FROM cursos;
\`\`\``,
    initialCode: `-- Insira um novo curso na tabela cursos e depois faça SELECT * FROM cursos;\n`,
    solutionCode: `INSERT INTO cursos (id, titulo, categoria, carga_horaria, preco) VALUES (105, 'Docker Prático', 'DevOps', 25, 140);\nSELECT * FROM cursos;`,
    instructions: 'Insira um novo curso (ex: id 105) na tabela cursos e execute SELECT * FROM cursos; logo após.',
    hints: ['Separe os dois comandos com ponto e vírgula (;).'],
    testCases: [
      { id: 'sql15-1', description: 'Deve usar INSERT INTO cursos', validator: (c) => ({ passed: /insert\s+into\s+cursos/i.test(c), message: 'Use INSERT INTO cursos ... VALUES ...' }) },
      { id: 'sql15-2', description: 'Deve confirmar 5 linhas na tabela cursos', expectedOutputSnippet: '(5 linhas)' },
    ],
  },
  {
    id: 'sql-16',
    title: '16. Atualizando Dados com UPDATE',
    trackId: 'sql',
    category: 'Manipulação (DML)',
    description: 'Altere o estoque de um produto específico usando UPDATE e WHERE.',
    difficulty: 'Intermediário',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Regra de Ouro do UPDATE

**Sempre** inclua \`WHERE\` ao usar \`UPDATE\` para não alterar todas as linhas da tabela por acidente!

\`\`\`sql
UPDATE produtos SET estoque = 10 WHERE id = 4;
SELECT nome, estoque FROM produtos WHERE id = 4;
\`\`\``,
    initialCode: `-- Atualize estoque = 15 do produto com id = 4 (Webcam HD) e consulte-o\n`,
    solutionCode: `UPDATE produtos SET estoque = 15 WHERE id = 4;\nSELECT nome, estoque FROM produtos WHERE id = 4;`,
    instructions: 'Atualize estoque = 15 na tabela produtos WHERE id = 4 e exiba nome e estoque desse produto.',
    hints: ['Use UPDATE produtos SET estoque = 15 WHERE id = 4;'],
    testCases: [
      { id: 'sql16-1', description: 'Deve usar UPDATE produtos SET ... WHERE', validator: (c) => ({ passed: /update\s+produtos\s+set/i.test(c) && /where/i.test(c), message: 'Use UPDATE produtos SET ... WHERE ...' }) },
      { id: 'sql16-2', description: 'Deve exibir Webcam HD com novo estoque 15', expectedOutputSnippet: '15' },
    ],
  },
  {
    id: 'sql-17',
    title: '17. Removendo Linhas com DELETE',
    trackId: 'sql',
    category: 'Manipulação (DML)',
    description: 'Exclua registros específicos com segurança usando DELETE FROM ... WHERE.',
    difficulty: 'Intermediário',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Exclusão Segura

Assim como no UPDATE, o \`DELETE\` sem \`WHERE\` apaga a tabela inteira.

\`\`\`sql
DELETE FROM produtos WHERE estoque = 0;
SELECT * FROM produtos;
\`\`\``,
    initialCode: `-- Remova o produto sem estoque (estoque = 0) e liste os restantes\n`,
    solutionCode: `DELETE FROM produtos WHERE estoque = 0;\nSELECT * FROM produtos;`,
    instructions: 'Execute DELETE FROM produtos WHERE estoque = 0; e em seguida SELECT * FROM produtos;.',
    hints: ['Não esqueça do ponto e vírgula separando DELETE e SELECT.'],
    testCases: [
      { id: 'sql17-1', description: 'Deve usar DELETE FROM produtos WHERE', validator: (c) => ({ passed: /delete\s+from\s+produtos\s+where/i.test(c), message: 'Use DELETE FROM produtos WHERE ...' }) },
      { id: 'sql17-2', description: 'Deve restar 4 linhas', expectedOutputSnippet: '(4 linhas)' },
    ],
  },
  {
    id: 'sql-18',
    title: '18. Criando Tabelas (CREATE TABLE)',
    trackId: 'sql',
    category: 'Estrutura (DDL)',
    description: 'Defina uma nova tabela com colunas tipadas, insira um item e consulte.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Definição de Dados (DDL)

\`\`\`sql
CREATE TABLE tarefas (
  id INT PRIMARY KEY,
  titulo VARCHAR(100),
  concluida BOOLEAN
);
\`\`\``,
    initialCode: `-- Crie a tabela tarefas (id INT, titulo VARCHAR(100)), insira 1 linha e selecione tudo\n`,
    solutionCode: `CREATE TABLE tarefas (id INT, titulo VARCHAR(100));\nINSERT INTO tarefas (id, titulo) VALUES (1, 'Estudar SQL');\nSELECT * FROM tarefas;`,
    instructions: 'Crie uma tabela chamada tarefas com colunas id e titulo, insira 1 registro e consulte com SELECT * FROM tarefas;.',
    hints: ['Encadeie CREATE TABLE tarefas (...); INSERT INTO tarefas ...; SELECT * FROM tarefas;'],
    testCases: [
      { id: 'sql18-1', description: 'Deve usar CREATE TABLE tarefas', validator: (c) => ({ passed: /create\s+table\s+tarefas/i.test(c), message: 'Use CREATE TABLE tarefas (...).' }) },
      { id: 'sql18-2', description: 'Deve exibir tabela criada e consulta', expectedOutputSnippet: 'tarefas' },
    ],
  },
  {
    id: 'sql-19',
    title: '19. Alterando Tabelas (ALTER TABLE)',
    trackId: 'sql',
    category: 'Estrutura (DDL)',
    description: 'Adicione uma nova coluna em uma tabela existente usando ALTER TABLE ADD.',
    difficulty: 'Avançado',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Evoluindo o Esquema sem Perder Dados

\`\`\`sql
ALTER TABLE alunos ADD COLUMN ativo BOOLEAN;
DESCRIBE alunos;
\`\`\``,
    initialCode: `-- Adicione a coluna ativo na tabela alunos e rode DESCRIBE alunos;\n`,
    solutionCode: `ALTER TABLE alunos ADD COLUMN ativo BOOLEAN;\nDESCRIBE alunos;`,
    instructions: 'Adicione a coluna ativo em alunos usando ALTER TABLE alunos ADD COLUMN ativo BOOLEAN; e execute DESCRIBE alunos;.',
    hints: ['Use ALTER TABLE alunos ADD COLUMN ativo BOOLEAN;'],
    testCases: [
      { id: 'sql19-1', description: 'Deve usar ALTER TABLE alunos ADD', validator: (c) => ({ passed: /alter\s+table\s+alunos\s+add/i.test(c), message: 'Use ALTER TABLE alunos ADD ...' }) },
      { id: 'sql19-2', description: 'Deve listar a coluna ativo', expectedOutputSnippet: 'ativo' },
    ],
  },
  {
    id: 'sql-20',
    title: '20. Desafio Final: Relatório Completo com Múltiplos JOINs',
    trackId: 'sql',
    category: 'Projeto SQL',
    description: 'Cruze alunos, matriculas e cursos filtrando matrículas concluídas.',
    difficulty: 'Avançado',
    xp: 50,
    estimatedMinutes: 12,
    theory: `### Cruzando 3 Tabelas de Verdade

Você pode encadear múltiplos \`INNER JOIN\` para montar relatórios gerenciais completos!

\`\`\`sql
SELECT a.nome, c.titulo, m.progresso
FROM matriculas m
INNER JOIN alunos a ON m.aluno_id = a.id
INNER JOIN cursos c ON m.curso_id = c.id
WHERE m.status = 'concluido';
\`\`\``,
    initialCode: `-- Monte o relatório exibindo a.nome, c.titulo e m.progresso para matrículas com status = 'concluido'\n`,
    solutionCode: `SELECT a.nome, c.titulo, m.progresso FROM matriculas m INNER JOIN alunos a ON m.aluno_id = a.id INNER JOIN cursos c ON m.curso_id = c.id WHERE m.status = 'concluido' ORDER BY a.nome ASC;`,
    instructions: "Una matriculas (m), alunos (a) e cursos (c) exibindo a.nome, c.titulo e m.progresso apenas onde m.status = 'concluido'.",
    hints: ['Encadeie dois INNER JOIN partindo de matriculas m e filtre com WHERE m.status = \'concluido\'.'],
    testCases: [
      { id: 'sql20-1', description: 'Deve unir 3 tabelas com dois JOINs', validator: (c) => ({ passed: (c.match(/join/gi) || []).length >= 2, message: 'Use dois INNER JOINs para unir alunos e cursos.' }) },
      { id: 'sql20-2', description: 'Deve retornar os concluintes Ana Souza e Carla Dias', expectedOutputSnippet: 'Carla Dias' },
    ],
  },
];
