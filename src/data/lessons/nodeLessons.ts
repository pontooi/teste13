import { Lesson } from '../../types';

export const nodeLessons: Lesson[] = [
  {
    id: 'node-1',
    title: '1. Primeiro Script & Ambiente Node.js',
    trackId: 'nodejs',
    category: 'Fundamentos Node',
    description: 'Explore as variáveis globais do runtime Node.js como process.version e __dirname.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 5,
    theory: `### JavaScript Fora do Navegador

#### Habilidades
- Executar JavaScript no servidor com **Node.js**.
- Inspecionar informações do processo através do objeto global \`process\`.

\`\`\`js
console.log('Versão Node:', process.version);
console.log('Diretório atual:', process.cwd());
\`\`\``,
    initialCode: `// Exiba a versão do Node (process.version) e a plataforma (process.platform)\nconsole.log('Versão:', process.version);\n`,
    solutionCode: `console.log('Versão:', process.version);\nconsole.log('Plataforma:', process.platform);`,
    instructions: 'Imprima no console process.version e process.platform.',
    hints: ['Adicione console.log("Plataforma:", process.platform);'],
    testCases: [
      { id: 'n1-1', description: 'Deve acessar process.version e process.platform', validator: (c) => ({ passed: /process\.version/.test(c) && /process\.platform/.test(c), message: 'Use process.version e process.platform.' }) },
      { id: 'n1-2', description: 'Deve imprimir v22', expectedOutputSnippet: 'v22' },
    ],
  },
  {
    id: 'node-2',
    title: '2. Argumentos & Variáveis de Ambiente',
    trackId: 'nodejs',
    category: 'Fundamentos Node',
    description: 'Leia configurações seguras da aplicação a partir de process.env.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 5,
    theory: `### Configurações com process.env

Em servidores Back-end, nunca deixamos senhas ou portas fixas no código. Usamos **variáveis de ambiente** (\`process.env.PORT\`, \`process.env.NODE_ENV\`).`,
    initialCode: `const porta = process.env.PORT || 8080;\nconst ambiente = process.env.NODE_ENV;\n// Imprima porta e ambiente usando template string\n`,
    solutionCode: `const porta = process.env.PORT || 8080;\nconst ambiente = process.env.NODE_ENV;\nconsole.log(\`Servidor [\${ambiente}] na porta \${porta}\`);`,
    instructions: 'Imprima uma mensagem mostrando process.env.NODE_ENV e process.env.PORT.',
    hints: ['Use console.log(`Servidor [${ambiente}] na porta ${porta}`);'],
    testCases: [
      { id: 'n2-1', description: 'Deve ler process.env.PORT', validator: (c) => ({ passed: /process\.env\.PORT/.test(c), message: 'Acesse process.env.PORT.' }) },
      { id: 'n2-2', description: 'Deve exibir porta 3000', expectedOutputSnippet: '3000' },
    ],
  },
  {
    id: 'node-3',
    title: '3. Módulos Nativos & require("os")',
    trackId: 'nodejs',
    category: 'Módulos Nativos',
    description: 'Importe o módulo nativo os para inspecionar hardware e sistema operacional.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### CommonJS e Módulos Nativos

O Node.js já vem com dezenas de bibliotecas nativas (\`os\`, \`path\`, \`fs\`, \`http\`, \`crypto\`). Importamos com \`require('nome')\`:

\`\`\`js
const os = require('os');
console.log('Arquitetura:', os.arch());
console.log('CPUs:', os.cpus().length);
\`\`\``,
    initialCode: `const os = require('os');\n// Exiba os.arch() e a quantidade de núcleos com os.cpus().length\n`,
    solutionCode: `const os = require('os');\nconsole.log('Arquitetura:', os.arch());\nconsole.log('Núcleos:', os.cpus().length);`,
    instructions: "Importe 'os' e exiba os.arch() e os.cpus().length no console.",
    hints: ["Use console.log('Núcleos:', os.cpus().length);"],
    testCases: [
      { id: 'n3-1', description: 'Deve importar os com require', validator: (c) => ({ passed: /require\s*\(\s*['"](?:node:)?os['"]\s*\)/.test(c), message: "Importe com require('os')." }) },
      { id: 'n3-2', description: 'Deve exibir x64', expectedOutputSnippet: 'x64' },
    ],
  },
  {
    id: 'node-4',
    title: '4. Caminhos Multiplataforma com path',
    trackId: 'nodejs',
    category: 'Módulos Nativos',
    description: 'Monte caminhos de arquivos com path.join, basename e extname.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Manipulando Caminhos com path

Concatenar barras manualmente pode quebrar entre Windows e Linux. O módulo \`path\` resolve isso:

\`\`\`js
const path = require('path');
const rota = path.join('src', 'controllers', 'userController.js');
console.log(path.basename(rota)); // userController.js
console.log(path.extname(rota));  // .js
\`\`\``,
    initialCode: `const path = require('path');\n// Monte o caminho com path.join(__dirname, 'dados', 'relatorio.json') e exiba extname\n`,
    solutionCode: `const path = require('path');\nconst destino = path.join(__dirname, 'dados', 'relatorio.json');\nconsole.log('Destino:', destino);\nconsole.log('Extensão:', path.extname(destino));`,
    instructions: "Use path.join(__dirname, 'dados', 'relatorio.json') e exiba o caminho e path.extname(destino).",
    hints: ["Chame path.join e path.extname(destino)."],
    testCases: [
      { id: 'n4-1', description: 'Deve usar path.join e path.extname', validator: (c) => ({ passed: /path\.join/.test(c) && /path\.extname/.test(c), message: 'Use path.join e path.extname.' }) },
      { id: 'n4-2', description: 'Deve imprimir .json', expectedOutputSnippet: '.json' },
    ],
  },
  {
    id: 'node-5',
    title: '5. Lendo Arquivos com fs.readFileSync',
    trackId: 'nodejs',
    category: 'Sistema de Arquivos',
    description: 'Leia o conteúdo de dados.txt e package.json no sistema de arquivos virtual.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Módulo fs (File System)

No ambiente sandbox do DualDev já existem os arquivos \`dados.txt\`, \`package.json\` e \`usuarios.json\`.

\`\`\`js
const fs = require('fs');
const conteudo = fs.readFileSync('dados.txt', 'utf8');
console.log(conteudo);
\`\`\``,
    initialCode: `const fs = require('fs');\n// Leia e imprima o conteúdo de 'dados.txt'\n`,
    solutionCode: `const fs = require('fs');\nconst texto = fs.readFileSync('dados.txt', 'utf8');\nconsole.log(texto);`,
    instructions: "Use fs.readFileSync('dados.txt', 'utf8') e imprima o texto lido.",
    hints: ["const texto = fs.readFileSync('dados.txt', 'utf8');"],
    testCases: [
      { id: 'n5-1', description: 'Deve usar fs.readFileSync', validator: (c) => ({ passed: /readFileSync/.test(c), message: 'Use fs.readFileSync.' }) },
      { id: 'n5-2', description: 'Deve exibir conteúdo de dados.txt', expectedOutputSnippet: 'Bem-vindo ao Node.js' },
    ],
  },
  {
    id: 'node-6',
    title: '6. Gravando e Listando Arquivos com fs',
    trackId: 'nodejs',
    category: 'Sistema de Arquivos',
    description: 'Crie um novo arquivo com writeFileSync e liste arquivos da pasta com readdirSync.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Escrevendo Arquivos no Servidor

\`\`\`js
fs.writeFileSync('log.txt', 'Sistema iniciado');
console.log(fs.readdirSync('.'));
\`\`\``,
    initialCode: `const fs = require('fs');\n// Crie 'notas.txt' com writeFileSync, leia de volta e imprima readdirSync\n`,
    solutionCode: `const fs = require('fs');\nfs.writeFileSync('notas.txt', 'Aula de Node concluída');\nconsole.log('Lido:', fs.readFileSync('notas.txt', 'utf8'));\nconsole.log('Arquivos:', fs.readdirSync('.').join(', '));`,
    instructions: "Grave 'notas.txt' usando fs.writeFileSync e depois exiba seu conteúdo e a lista de arquivos com fs.readdirSync('.').",
    hints: ["Chame fs.writeFileSync('notas.txt', '...') e fs.readdirSync('.')."],
    testCases: [
      { id: 'n6-1', description: 'Deve usar writeFileSync e readdirSync', validator: (c) => ({ passed: /writeFileSync/.test(c) && /readdirSync/.test(c), message: 'Use writeFileSync e readdirSync.' }) },
      { id: 'n6-2', description: 'Deve confirmar notas.txt listado', expectedOutputSnippet: 'notas.txt' },
    ],
  },
  {
    id: 'node-7',
    title: '7. Parse & Stringify de Arquivos JSON',
    trackId: 'nodejs',
    category: 'Sistema de Arquivos',
    description: 'Leia usuarios.json, converta para array JS e adicione um novo usuário.',
    difficulty: 'Intermediário',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Trabalhando com JSON no Back-end

\`\`\`js
const bruto = fs.readFileSync('usuarios.json', 'utf8');
const usuarios = JSON.parse(bruto);
\`\`\``,
    initialCode: `const fs = require('fs');\n// Leia 'usuarios.json', faça JSON.parse e adicione { id: 3, nome: 'Rafael', cargo: 'DevOps' }\n`,
    solutionCode: `const fs = require('fs');\nconst lista = JSON.parse(fs.readFileSync('usuarios.json', 'utf8'));\nlista.push({ id: 3, nome: 'Rafael', cargo: 'DevOps' });\nfs.writeFileSync('usuarios.json', JSON.stringify(lista, null, 2));\nconsole.log('Total usuários:', lista.length);\nconsole.log('Novo:', lista[2].nome);`,
    instructions: "Leia 'usuarios.json' com JSON.parse, adicione Rafael ao array, salve com JSON.stringify e imprima o total.",
    hints: ['Use JSON.parse(...) para transformar em array e JSON.stringify(lista, null, 2) para salvar.'],
    testCases: [
      { id: 'n7-1', description: 'Deve usar JSON.parse e JSON.stringify', validator: (c) => ({ passed: /JSON\.parse/.test(c) && /JSON\.stringify/.test(c), message: 'Use JSON.parse e JSON.stringify.' }) },
      { id: 'n7-2', description: 'Deve exibir Rafael', expectedOutputSnippet: 'Rafael' },
    ],
  },
  {
    id: 'node-8',
    title: '8. Assincronismo com fs/promises e async/await',
    trackId: 'nodejs',
    category: 'Assincronismo',
    description: 'Evite travar o Event Loop usando leitura assíncrona com fs/promises.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### I/O Não-Bloqueante

Em produção, preferimos \`fs/promises\` com \`async/await\` para que o servidor continue atendendo outros usuários enquanto lê o disco:

\`\`\`js
const fsp = require('fs/promises');
const pkg = JSON.parse(await fsp.readFile('package.json', 'utf8'));
\`\`\``,
    initialCode: `const fsp = require('fs/promises');\n// Leia 'package.json' de forma assíncrona com await fsp.readFile e exiba name e version\n`,
    solutionCode: `const fsp = require('fs/promises');\nconst conteudo = await fsp.readFile('package.json', 'utf8');\nconst pkg = JSON.parse(conteudo);\nconsole.log(\`Pacote: \${pkg.name}@\${pkg.version}\`);`,
    instructions: "Use require('fs/promises') e await fsp.readFile('package.json', 'utf8') para exibir nome e versão do projeto.",
    hints: ["Faça const conteudo = await fsp.readFile('package.json', 'utf8');"],
    testCases: [
      { id: 'n8-1', description: 'Deve usar fs/promises e await', validator: (c) => ({ passed: /fs\/promises/.test(c) && /\bawait\b/.test(c), message: "Importe 'fs/promises' e use await." }) },
      { id: 'n8-2', description: 'Deve exibir dualdev-node-app', expectedOutputSnippet: 'dualdev-node-app' },
    ],
  },
  {
    id: 'node-9',
    title: '9. Event Loop e Timers Assíncronos',
    trackId: 'nodejs',
    category: 'Assincronismo',
    description: 'Entenda a ordem de execução síncrona vs callbacks agendados com setTimeout e Promises.',
    difficulty: 'Intermediário',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Ordem do Event Loop

1. Código síncrono (Call Stack) roda primeiro.
2. Microtasks (\`Promise.then\`) rodam logo em seguida.
3. Macrotasks (\`setTimeout\`) executam na fila seguinte.`,
    initialCode: `console.log('1. Início síncrono');\nsetTimeout(() => {\n  console.log('3. Timer finalizado');\n}, 20);\nPromise.resolve().then(() => console.log('2. Microtask Promise'));\n`,
    solutionCode: `console.log('1. Início síncrono');\nsetTimeout(() => {\n  console.log('3. Timer finalizado');\n}, 20);\nPromise.resolve().then(() => console.log('2. Microtask Promise'));`,
    instructions: 'Execute o script e observe a ordem exata 1 -> 2 -> 3 gerada pelo Event Loop.',
    hints: ['Basta executar para confirmar a ordem das filas no Event Loop.'],
    testCases: [
      { id: 'n9-1', description: 'Deve usar Promise e setTimeout', validator: (c) => ({ passed: /setTimeout/.test(c) && /Promise/.test(c), message: 'Compare setTimeout e Promise.' }) },
      { id: 'n9-2', description: 'Deve imprimir 1, 2 e 3 na ordem correta', expectedOutputSnippet: '3. Timer finalizado' },
    ],
  },
  {
    id: 'node-10',
    title: '10. Arquitetura Orientada a Eventos (EventEmitter)',
    trackId: 'nodejs',
    category: 'Eventos & Streams',
    description: 'Emita e escute eventos personalizados usando EventEmitter.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Padrão Observer no Node.js

Quase tudo no Node (HTTP, Streams, Sockets) herda de \`EventEmitter\`:

\`\`\`js
const { EventEmitter } = require('events');
const bus = new EventEmitter();
bus.on('pedidoCriado', (id) => console.log('E-mail enviado para pedido', id));
bus.emit('pedidoCriado', 101);
\`\`\``,
    initialCode: `const { EventEmitter } = require('events');\nconst emitter = new EventEmitter();\n// Registre um listener 'pagamento' com emitter.on e dispare emitter.emit('pagamento', 199.90)\n`,
    solutionCode: `const { EventEmitter } = require('events');\nconst emitter = new EventEmitter();\nemitter.on('pagamento', (valor) => {\n  console.log(\`Pagamento confirmado: R$ \${valor.toFixed(2)}\`);\n});\nemitter.emit('pagamento', 199.9);`,
    instructions: "Crie um listener para o evento 'pagamento' com emitter.on e dispare com emitter.emit('pagamento', 199.9).",
    hints: ["Use emitter.on('pagamento', (valor) => ...) e emitter.emit('pagamento', 199.9)."],
    testCases: [
      { id: 'n10-1', description: 'Deve usar EventEmitter, .on e .emit', validator: (c) => ({ passed: /EventEmitter/.test(c) && /\.on\(/.test(c) && /\.emit\(/.test(c), message: 'Use EventEmitter com .on() e .emit().' }) },
      { id: 'n10-2', description: 'Deve confirmar R$ 199.90', expectedOutputSnippet: '199.90' },
    ],
  },
  {
    id: 'node-11',
    title: '11. Buffers e Codificação (Base64 / Hex)',
    trackId: 'nodejs',
    category: 'Eventos & Streams',
    description: 'Converta textos para bytes binários com Buffer e codifique em Base64 e Hex.',
    difficulty: 'Intermediário',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Dados Binários com Buffer

\`\`\`js
const buf = Buffer.from('DualDev API');
console.log(buf.toString('base64'));
console.log(buf.toString('hex'));
\`\`\``,
    initialCode: `const texto = 'NodeJS-2026';\n// Crie um Buffer.from(texto) e exiba em base64 e hex\n`,
    solutionCode: `const texto = 'NodeJS-2026';\nconst buf = Buffer.from(texto);\nconsole.log('Base64:', buf.toString('base64'));\nconsole.log('Hex:', buf.toString('hex'));`,
    instructions: "Converta 'NodeJS-2026' para Buffer e imprima buf.toString('base64') e buf.toString('hex').",
    hints: ["Use const buf = Buffer.from(texto);"],
    testCases: [
      { id: 'n11-1', description: 'Deve usar Buffer.from', validator: (c) => ({ passed: /Buffer\.from/.test(c), message: 'Use Buffer.from().' }) },
      { id: 'n11-2', description: 'Deve gerar Tm9kZUpTLTIwMjY=', expectedOutputSnippet: 'Tm9kZUpTLTIwMjY=' },
    ],
  },
  {
    id: 'node-12',
    title: '12. Segurança & Hashes com crypto',
    trackId: 'nodejs',
    category: 'Segurança & Web',
    description: 'Gere UUIDs únicos e hashes SHA-256 usando o módulo nativo crypto.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Criptografia Nativa sem Dependências

\`\`\`js
const crypto = require('crypto');
const id = crypto.randomUUID();
const hash = crypto.createHash('sha256').update('segredo').digest('hex');
\`\`\``,
    initialCode: `const crypto = require('crypto');\n// Gere um randomUUID() e um hash sha256 da string 'dualdev-token'\n`,
    solutionCode: `const crypto = require('crypto');\nconst id = crypto.randomUUID();\nconst hash = crypto.createHash('sha256').update('dualdev-token').digest('hex');\nconsole.log('UUID:', id);\nconsole.log('Hash:', hash);`,
    instructions: "Use crypto.randomUUID() e crypto.createHash('sha256').update('dualdev-token').digest('hex').",
    hints: ['Chame crypto.randomUUID() e crypto.createHash("sha256")...'],
    testCases: [
      { id: 'n12-1', description: 'Deve usar randomUUID e createHash', validator: (c) => ({ passed: /randomUUID/.test(c) && /createHash/.test(c), message: 'Use randomUUID e createHash.' }) },
      { id: 'n12-2', description: 'Deve exibir UUID e Hash', expectedOutputSnippet: 'Hash:' },
    ],
  },
  {
    id: 'node-13',
    title: '13. Parse de URLs & Query Strings',
    trackId: 'nodejs',
    category: 'Segurança & Web',
    description: 'Extraia pathname e parâmetros de busca usando a classe nativa URL.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### WHATWG URL API

\`\`\`js
const u = new URL('https://api.dualdev.com/cursos?nivel=avancado&pagina=2');
console.log(u.pathname);                  // /cursos
console.log(u.searchParams.get('nivel')); // avancado
\`\`\``,
    initialCode: `const { URL } = require('url');\nconst link = new URL('http://localhost:3000/produtos?categoria=teclados&ordem=preco');\n// Exiba link.pathname e o parâmetro categoria\n`,
    solutionCode: `const { URL } = require('url');\nconst link = new URL('http://localhost:3000/produtos?categoria=teclados&ordem=preco');\nconsole.log('Rota:', link.pathname);\nconsole.log('Categoria:', link.searchParams.get('categoria'));`,
    instructions: "Extraia link.pathname e link.searchParams.get('categoria') imprimindo ambos no console.",
    hints: ["Use link.searchParams.get('categoria')."],
    testCases: [
      { id: 'n13-1', description: 'Deve usar searchParams.get', validator: (c) => ({ passed: /searchParams\.get/.test(c), message: 'Use link.searchParams.get(...).' }) },
      { id: 'n13-2', description: 'Deve imprimir teclados', expectedOutputSnippet: 'teclados' },
    ],
  },
  {
    id: 'node-14',
    title: '14. Primeiro Servidor HTTP Nativo',
    trackId: 'nodejs',
    category: 'Servidores & APIs',
    description: 'Crie um servidor web com http.createServer respondendo às requisições.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### O Módulo http do Node.js

Ao executar \`http.createServer(...).listen(3000)\` no DualDev, nosso simulador dispara automaticamente requisições \`GET /\` e \`GET /api/status\` para validar suas rotas!

\`\`\`js
const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Olá do Servidor Node!');
});
server.listen(3000, () => console.log('Servidor online na porta 3000'));
\`\`\``,
    initialCode: `const http = require('http');\n// Crie o servidor respondendo 'API Node Online' com status 200 e escute na porta 3000\n`,
    solutionCode: `const http = require('http');\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });\n  res.end('API Node Online');\n});\nserver.listen(3000, () => console.log('Servidor escutando em http://localhost:3000'));`,
    instructions: "Crie um servidor HTTP com http.createServer que responda 'API Node Online' e chame server.listen(3000, ...).",
    hints: ["Use res.writeHead(200, ...) e res.end('API Node Online')."],
    testCases: [
      { id: 'n14-1', description: 'Deve usar http.createServer e listen', validator: (c) => ({ passed: /createServer/.test(c) && /\.listen\(/.test(c), message: 'Use http.createServer e server.listen().' }) },
      { id: 'n14-2', description: 'Deve responder GET / com API Node Online', expectedOutputSnippet: 'API Node Online' },
    ],
  },
  {
    id: 'node-15',
    title: '15. Roteamento de Endpoints e JSON',
    trackId: 'nodejs',
    category: 'Servidores & APIs',
    description: 'Trate rotas diferentes (/ e /api/status) retornando status HTTP e JSON.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Roteamento Manual por req.url

\`\`\`js
if (req.url === '/api/status') {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  return res.end(JSON.stringify({ ok: true }));
}
\`\`\``,
    initialCode: `const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/api/status') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    return res.end(JSON.stringify({ status: 'ok', versao: '1.0' }));\n  }\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Página Inicial');\n});\n\nserver.listen(3000);\n`,
    solutionCode: `const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/api/status') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    return res.end(JSON.stringify({ status: 'ok', versao: '1.0' }));\n  }\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Página Inicial');\n});\n\nserver.listen(3000);`,
    instructions: 'Valide o roteamento entre "/" e "/api/status" verificando o JSON devolvido no terminal.',
    hints: ['Verifique req.url === "/api/status" e retorne JSON.stringify(...).'],
    testCases: [
      { id: 'n15-1', description: 'Deve tratar a rota /api/status', validator: (c) => ({ passed: /\/api\/status/.test(c), message: 'Verifique req.url === "/api/status".' }) },
      { id: 'n15-2', description: 'Deve responder JSON na rota /api/status', expectedOutputSnippet: '[HTTP GET /api/status -> 200] {"status":"ok"' },
    ],
  },
  {
    id: 'node-16',
    title: '16. Simulando Padrão Express (Rotas & Middleware)',
    trackId: 'nodejs',
    category: 'Arquitetura Back-end',
    description: 'Construa um mini-roteador estilo Express com middlewares encadeados.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Como Frameworks como o Express Funcionam

Um framework web organiza **middlewares** \`(req, res, next)\` antes de chegar no handler final da rota!`,
    initialCode: `function criarApp() {\n  const rotas = {};\n  return {\n    get(caminho, handler) { rotas[caminho] = handler; },\n    simular(caminho) {\n      const fn = rotas[caminho];\n      if (!fn) return console.log(404, 'Rota não encontrada');\n      fn({ url: caminho }, { json: (d) => console.log('200 JSON:', JSON.stringify(d)) });\n    },\n  };\n}\n\nconst app = criarApp();\napp.get('/health', (_req, res) => res.json({ saudavel: true }));\napp.simular('/health');\n`,
    solutionCode: `function criarApp() {\n  const rotas = {};\n  return {\n    get(caminho, handler) { rotas[caminho] = handler; },\n    simular(caminho) {\n      const fn = rotas[caminho];\n      if (!fn) return console.log(404, 'Rota não encontrada');\n      fn({ url: caminho }, { json: (d) => console.log('200 JSON:', JSON.stringify(d)) });\n    },\n  };\n}\n\nconst app = criarApp();\napp.get('/health', (_req, res) => res.json({ saudavel: true }));\napp.simular('/health');\napp.simular('/inexistente');`,
    instructions: "Registre a rota '/health' no mini-roteador app e teste também uma rota inexistente.",
    hints: ["Chame app.simular('/inexistente') após app.simular('/health')."],
    testCases: [
      { id: 'n16-1', description: 'Deve registrar rota /health com app.get', validator: (c) => ({ passed: /app\.get\s*\(\s*['"]\/health['"]/.test(c), message: "Registre '/health' com app.get." }) },
      { id: 'n16-2', description: 'Deve retornar 200 JSON e 404', expectedOutputSnippet: '200 JSON: {"saudavel":true}' },
    ],
  },
  {
    id: 'node-17',
    title: '17. Tratamento de Erros & try/catch Assíncrono',
    trackId: 'nodejs',
    category: 'Arquitetura Back-end',
    description: 'Capture erros ENOENT ao ler arquivos inexistentes sem derrubar o processo Node.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Resiliência em Servidores

Se um erro assíncrono não for tratado com \`try / catch\`, toda a aplicação Node.js pode encerrar!`,
    initialCode: `const fsp = require('fs/promises');\n\ntry {\n  await fsp.readFile('nao-existe.txt', 'utf8');\n} catch (erro) {\n  console.log('Erro capturado com segurança:', erro.message);\n}\n`,
    solutionCode: `const fsp = require('fs/promises');\n\ntry {\n  await fsp.readFile('nao-existe.txt', 'utf8');\n} catch (erro) {\n  console.log('Erro capturado com segurança:', erro.message);\n}`,
    instructions: 'Capture o erro ENOENT com try/catch e registre uma mensagem segura no console.',
    hints: ['Mantenha o bloco try/catch envolvendo await fsp.readFile(...).'],
    testCases: [
      { id: 'n17-1', description: 'Deve usar try/catch', validator: (c) => ({ passed: /\btry\b/.test(c) && /\bcatch\b/.test(c), message: 'Envolva a leitura em try/catch.' }) },
      { id: 'n17-2', description: 'Deve capturar ENOENT com segurança', expectedOutputSnippet: 'Erro capturado com segurança: ENOENT' },
    ],
  },
  {
    id: 'node-18',
    title: '18. Validação de Payload & DTOs',
    trackId: 'nodejs',
    category: 'Arquitetura Back-end',
    description: 'Valide dados recebidos em requisições POST antes de persistir no banco.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Nunca Confie nos Dados do Cliente

Valide tipos, campos obrigatórios e formatos no Back-end antes de salvar ou executar queries SQL.`,
    initialCode: `function validarUsuario(body) {\n  const erros = [];\n  if (!body.nome || body.nome.length < 3) erros.push('Nome inválido');\n  if (!body.email || !body.email.includes('@')) erros.push('E-mail inválido');\n  return { valido: erros.length === 0, erros };\n}\n\nconsole.log('Teste 1:', validarUsuario({ nome: 'Bianca', email: 'bianca@dev.br' }));\nconsole.log('Teste 2:', validarUsuario({ nome: 'Al', email: 'invalido' }));\n`,
    solutionCode: `function validarUsuario(body) {\n  const erros = [];\n  if (!body.nome || body.nome.length < 3) erros.push('Nome inválido');\n  if (!body.email || !body.email.includes('@')) erros.push('E-mail inválido');\n  return { valido: erros.length === 0, erros };\n}\n\nconsole.log('Teste 1:', validarUsuario({ nome: 'Bianca', email: 'bianca@dev.br' }));\nconsole.log('Teste 2:', validarUsuario({ nome: 'Al', email: 'invalido' }));`,
    instructions: 'Execute e verifique a função validarUsuario distinguindo payload válido e inválido.',
    hints: ['Garanta validação de nome e e-mail em validarUsuario.'],
    testCases: [
      { id: 'n18-1', description: 'Deve definir validarUsuario', validator: (c) => ({ passed: /function\s+validarUsuario/.test(c), message: 'Mantenha validarUsuario.' }) },
      { id: 'n18-2', description: 'Deve aprovar Bianca e reprovar Al', expectedOutputSnippet: '"valido": true' },
    ],
  },
  {
    id: 'node-19',
    title: '19. Padrão Repository com Persistência JSON',
    trackId: 'nodejs',
    category: 'Arquitetura Back-end',
    description: 'Encapsule operações CRUD em um repositório assíncrono usando fs/promises.',
    difficulty: 'Avançado',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Separação de Responsabilidades

A camada **Repository** isola como os dados são lidos/salvos (arquivo JSON ou SQL) do restante das regras de negócio.`,
    initialCode: `const fsp = require('fs/promises');\n\nconst UsuarioRepo = {\n  async listar() {\n    return JSON.parse(await fsp.readFile('usuarios.json', 'utf8'));\n  },\n  async criar(novo) {\n    const atual = await this.listar();\n    const registro = { id: atual.length + 1, ...novo };\n    atual.push(registro);\n    await fsp.writeFile('usuarios.json', JSON.stringify(atual, null, 2));\n    return registro;\n  },\n};\n\nconst criado = await UsuarioRepo.criar({ nome: 'Clara', cargo: 'Tech Lead' });\nconsole.log('Criado:', criado);\nconsole.log('Lista atualizada:', (await UsuarioRepo.listar()).length);\n`,
    solutionCode: `const fsp = require('fs/promises');\n\nconst UsuarioRepo = {\n  async listar() {\n    return JSON.parse(await fsp.readFile('usuarios.json', 'utf8'));\n  },\n  async criar(novo) {\n    const atual = await this.listar();\n    const registro = { id: atual.length + 1, ...novo };\n    atual.push(registro);\n    await fsp.writeFile('usuarios.json', JSON.stringify(atual, null, 2));\n    return registro;\n  },\n};\n\nconst criado = await UsuarioRepo.criar({ nome: 'Clara', cargo: 'Tech Lead' });\nconsole.log('Criado:', criado);\nconsole.log('Lista atualizada:', (await UsuarioRepo.listar()).length);`,
    instructions: 'Execute o repositório assíncrono criando o registro de Clara e listando o novo total.',
    hints: ['Use await UsuarioRepo.criar(...) e await UsuarioRepo.listar().'],
    testCases: [
      { id: 'n19-1', description: 'Deve implementar métodos async listar e criar', validator: (c) => ({ passed: /async\s+listar/.test(c) && /async\s+criar/.test(c), message: 'Implemente async listar e async criar.' }) },
      { id: 'n19-2', description: 'Deve criar Clara com id 3', expectedOutputSnippet: 'Clara' },
    ],
  },
  {
    id: 'node-20',
    title: '20. Desafio Final: API HTTP + Arquivo + Cripto',
    trackId: 'nodejs',
    category: 'Projeto Node.js',
    description: 'Integre servidor HTTP, leitura de usuarios.json e token crypto em uma API completa.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 12,
    theory: `### API Back-end Completa

Neste projeto final você combina:
- Leitura assíncrona com \`fs/promises\`
- Geração de ID/token único com \`crypto.randomUUID()\`
- Servidor HTTP servindo JSON na rota \`/api/status\` e resumo na raiz \`/\``,
    initialCode: `const http = require('http');\nconst fsp = require('fs/promises');\nconst crypto = require('crypto');\n\nconst usuarios = JSON.parse(await fsp.readFile('usuarios.json', 'utf8'));\nconst bootId = crypto.randomUUID();\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/api/status') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    return res.end(JSON.stringify({ online: true, bootId, totalUsuarios: usuarios.length }));\n  }\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ app: process.env.APP_NAME, usuarios }));\n});\n\nserver.listen(Number(process.env.PORT || 3000), () => {\n  console.log('API DualDev iniciada com', usuarios.length, 'usuários');\n});\n`,
    solutionCode: `const http = require('http');\nconst fsp = require('fs/promises');\nconst crypto = require('crypto');\n\nconst usuarios = JSON.parse(await fsp.readFile('usuarios.json', 'utf8'));\nconst bootId = crypto.randomUUID();\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/api/status') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    return res.end(JSON.stringify({ online: true, bootId, totalUsuarios: usuarios.length }));\n  }\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ app: process.env.APP_NAME, usuarios }));\n});\n\nserver.listen(Number(process.env.PORT || 3000), () => {\n  console.log('API DualDev iniciada com', usuarios.length, 'usuários');\n});`,
    instructions: 'Execute a API integrando fs/promises, crypto.randomUUID(), process.env e http.createServer.',
    hints: ['Verifique se http, fs/promises e crypto estão sendo usados antes de server.listen.'],
    testCases: [
      { id: 'n20-1', description: 'Deve integrar http, fs/promises e crypto', validator: (c) => ({ passed: /createServer/.test(c) && /fs\/promises/.test(c) && /randomUUID/.test(c), message: 'Integre http, fs/promises e crypto.' }) },
      { id: 'n20-2', description: 'Deve responder /api/status com totalUsuarios:2', expectedOutputSnippet: '"totalUsuarios":2' },
    ],
  },
];
