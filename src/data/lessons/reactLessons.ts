import { Lesson } from '../../types';

export const reactLessons: Lesson[] = [
  {
    id: 'react-1',
    title: '1. Primeiro Componente & JSX',
    trackId: 'react',
    category: 'Fundamentos JSX',
    description: 'Crie seu primeiro componente funcional App retornando JSX válido.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 5,
    theory: `### Componentes Funcionais no React

#### Habilidades
- Declarar um componente funcional com letra maiúscula (\`function App()\`).
- Retornar marcação **JSX** (JavaScript + XML).

No React moderno, toda interface é construída combinando **componentes** reutilizáveis que retornam JSX:

\`\`\`jsx
export default function App() {
  return (
    <main>
      <h1>Olá, React!</h1>
      <p>Interface declarativa e reativa.</p>
    </main>
  );
}
\`\`\``,
    initialCode: `export default function App() {\n  return (\n    <div>\n      {/* Exiba um h1 com o texto Bem-vindo ao React */}\n      <h1>...</h1>\n    </div>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  return (\n    <div>\n      <h1>Bem-vindo ao React</h1>\n      <p>Primeiro componente funcionando!</p>\n    </div>\n  );\n}`,
    instructions: 'No componente App, retorne um elemento <h1> contendo o texto exato "Bem-vindo ao React".',
    hints: ['Substitua "..." dentro de <h1> por Bem-vindo ao React.'],
    testCases: [
      { id: 'r1-1', description: 'Deve definir o componente App', validator: (c) => ({ passed: /function\s+App|const\s+App/.test(c), message: 'Defina o componente App.' }) },
      { id: 'r1-2', description: 'Deve renderizar "Bem-vindo ao React"', expectedOutputSnippet: 'Bem-vindo ao React' },
    ],
  },
  {
    id: 'react-2',
    title: '2. Expressões Dinâmicas com Chaves {}',
    trackId: 'react',
    category: 'Fundamentos JSX',
    description: 'Interpole variáveis e expressões JavaScript diretamente dentro do JSX.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 5,
    theory: `### Interpolando Dados no JSX

Dentro do JSX, qualquer código entre \`{ }\` é avaliado como expressão JavaScript:

\`\`\`jsx
const usuario = 'Marina';
return <h2>Olá, {usuario.toUpperCase()}!</h2>;
\`\`\``,
    initialCode: `export default function App() {\n  const curso = 'React 19';\n  const modulos = 20;\n\n  return (\n    <section>\n      {/* Mostre curso e modulos usando chaves {} */}\n      <h2>Curso</h2>\n    </section>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  const curso = 'React 19';\n  const modulos = 20;\n\n  return (\n    <section>\n      <h2>{curso} - {modulos} módulos</h2>\n    </section>\n  );\n}`,
    instructions: 'Exiba os valores das variáveis curso e modulos dentro do JSX usando chaves { }.',
    hints: ['Use <h2>{curso} - {modulos} módulos</h2>'],
    testCases: [
      { id: 'r2-1', description: 'Deve interpolar {curso} e {modulos}', validator: (c) => ({ passed: /\{curso\}/.test(c) && /\{modulos\}/.test(c), message: 'Use {curso} e {modulos} no JSX.' }) },
      { id: 'r2-2', description: 'Deve renderizar React 19 e 20', expectedOutputSnippet: 'React 19' },
    ],
  },
  {
    id: 'react-3',
    title: '3. React Fragments (<>...</>)',
    trackId: 'react',
    category: 'Fundamentos JSX',
    description: 'Agrupe múltiplos elementos irmãos sem poluir o DOM com divs extras.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 5,
    theory: `### Agrupando Sem Wrapper Extra

Um componente React precisa retornar **um único elemento raiz**. Use **Fragment** (\`<> ... </>\`) para evitar \`<div>\` desnecessárias:

\`\`\`jsx
return (
  <>
    <h1>Título</h1>
    <p>Subtítulo direto no DOM</p>
  </>
);
\`\`\``,
    initialCode: `export default function App() {\n  return (\n    <>\n      {/* Retorne um h1 e um p dentro do Fragment */}\n    </>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  return (\n    <>\n      <h1>DualDev UI</h1>\n      <p>Renderizado sem div wrapper</p>\n    </>\n  );\n}`,
    instructions: 'Mantenha o Fragment <>...</> retornando um <h1> com "DualDev UI" e um <p> descritivo.',
    hints: ['Adicione <h1>DualDev UI</h1> e <p>...</p> dentro de <> ... </>.'],
    testCases: [
      { id: 'r3-1', description: 'Deve usar Fragment (<> ou Fragment)', validator: (c) => ({ passed: /<>|Fragment/.test(c), message: 'Use <> ... </> para agrupar os elementos.' }) },
      { id: 'r3-2', description: 'Deve renderizar DualDev UI', expectedOutputSnippet: 'DualDev UI' },
    ],
  },
  {
    id: 'react-4',
    title: '4. Composição de Componentes',
    trackId: 'react',
    category: 'Componentes & Props',
    description: 'Divida a interface em componentes menores e componha-os dentro de App.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Pensando em Componentes

Você pode criar quantos componentes precisar no mesmo módulo e combiná-los como peças de Lego:

\`\`\`jsx
function Cabecalho() {
  return <header><h1>Sistema</h1></header>;
}

export default function App() {
  return <Cabecalho />;
}
\`\`\``,
    initialCode: `function CartaoBoasVindas() {\n  return <div><h3>Componente Reutilizável</h3></div>;\n}\n\nexport default function App() {\n  return (\n    <main>\n      {/* Renderize CartaoBoasVindas duas vezes */}\n    </main>\n  );\n}\n`,
    solutionCode: `function CartaoBoasVindas() {\n  return <div><h3>Componente Reutilizável</h3></div>;\n}\n\nexport default function App() {\n  return (\n    <main>\n      <CartaoBoasVindas />\n      <CartaoBoasVindas />\n    </main>\n  );\n}`,
    instructions: 'Renderize o componente <CartaoBoasVindas /> duas vezes dentro de <main> no App.',
    hints: ['Escreva <CartaoBoasVindas /> duas vezes dentro de <main>.'],
    testCases: [
      { id: 'r4-1', description: 'Deve instanciar <CartaoBoasVindas /> 2 vezes', validator: (c) => ({ passed: (c.match(/<CartaoBoasVindas/g) || []).length >= 2, message: 'Renderize <CartaoBoasVindas /> duas vezes.' }) },
      { id: 'r4-2', description: 'Deve exibir Componente Reutilizável', expectedOutputSnippet: 'Componente Reutilizável' },
    ],
  },
  {
    id: 'react-5',
    title: '5. Passando Dados com Props',
    trackId: 'react',
    category: 'Componentes & Props',
    description: 'Configure componentes dinâmicos recebendo props por desestruturação.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Props: Os Parâmetros dos Componentes

\`\`\`jsx
function Saudacao({ nome, cargo }) {
  return <p>{nome} atua como {cargo}</p>;
}
\`\`\``,
    initialCode: `function Perfil({ nome, trilha }) {\n  return (\n    <div>\n      <strong>{nome}</strong> — <span>{trilha}</span>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div>\n      {/* Passe nome="Lucas" e trilha="React" para Perfil */}\n    </div>\n  );\n}\n`,
    solutionCode: `function Perfil({ nome, trilha }) {\n  return (\n    <div>\n      <strong>{nome}</strong> — <span>{trilha}</span>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div>\n      <Perfil nome="Lucas" trilha="React" />\n      <Perfil nome="Ana" trilha="Full-Stack" />\n    </div>\n  );\n}`,
    instructions: 'Renderize <Perfil nome="Lucas" trilha="React" /> dentro de App.',
    hints: ['Passe as props nome e trilha entre aspas: <Perfil nome="Lucas" trilha="React" />.'],
    testCases: [
      { id: 'r5-1', description: 'Deve renderizar componente Perfil com props', validator: (c) => ({ passed: /<Perfil\s+[^>]*nome=/.test(c), message: 'Passe a prop nome para <Perfil />.' }) },
      { id: 'r5-2', description: 'Deve renderizar Lucas', expectedOutputSnippet: 'Lucas' },
    ],
  },
  {
    id: 'react-6',
    title: '6. Props Padrão & Children',
    trackId: 'react',
    category: 'Componentes & Props',
    description: 'Use a prop especial children para criar containers genéricos como Cards.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Envolvendo Conteúdo com children

Tudo o que você coloca entre \`<Card> ... </Card>\` chega automaticamente na prop \`children\`:

\`\`\`jsx
function Card({ titulo = 'Painel', children }) {
  return (
    <div style={{ border: '1px solid #334155', padding: 12 }}>
      <h3>{titulo}</h3>
      {children}
    </div>
  );
}
\`\`\``,
    initialCode: `function Caixa({ titulo = 'Aviso', children }) {\n  return (\n    <div style={{ padding: 12, border: '1px solid #38bdf8', borderRadius: 8 }}>\n      <h4>{titulo}</h4>\n      {children}\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <Caixa titulo="Status do Build">\n      {/* Coloque um parágrafo com o texto Compilado com sucesso */}\n    </Caixa>\n  );\n}\n`,
    solutionCode: `function Caixa({ titulo = 'Aviso', children }) {\n  return (\n    <div style={{ padding: 12, border: '1px solid #38bdf8', borderRadius: 8 }}>\n      <h4>{titulo}</h4>\n      {children}\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <Caixa titulo="Status do Build">\n      <p>Compilado com sucesso</p>\n    </Caixa>\n  );\n}`,
    instructions: 'Dentro de <Caixa titulo="Status do Build">, passe um <p>Compilado com sucesso</p> via children.',
    hints: ['Insira <p>Compilado com sucesso</p> entre <Caixa ...> e </Caixa>.'],
    testCases: [
      { id: 'r6-1', description: 'Deve renderizar children dentro de Caixa', expectedOutputSnippet: 'Compilado com sucesso' },
      { id: 'r6-2', description: 'Deve exibir o título Status do Build', expectedOutputSnippet: 'Status do Build' },
    ],
  },
  {
    id: 'react-7',
    title: '7. Estilização Inline e className',
    trackId: 'react',
    category: 'Estilização',
    description: 'Aplique objetos de estilo camelCase e className corretamente no JSX.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Estilo no React

Em JSX, usamos \`className\` (em vez de \`class\`) e o atributo \`style\` recebe um objeto JavaScript com propriedades em **camelCase**:

\`\`\`jsx
<button style={{ backgroundColor: '#ffbe82', color: '#0f172a', padding: '8px 16px' }}>
  Salvar
</button>
\`\`\``,
    initialCode: `export default function App() {\n  const estiloBotao = {\n    backgroundColor: '#38bdf8',\n    color: '#09101a',\n    padding: '10px 18px',\n    borderRadius: '8px',\n    fontWeight: 'bold',\n    border: 'none',\n  };\n\n  return (\n    <div className="painel">\n      <button style={estiloBotao}>Ação Principal</button>\n    </div>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  const estiloBotao = {\n    backgroundColor: '#38bdf8',\n    color: '#09101a',\n    padding: '10px 18px',\n    borderRadius: '8px',\n    fontWeight: 'bold',\n    border: 'none',\n  };\n\n  return (\n    <div className="painel">\n      <button style={estiloBotao}>Botão Estilizado</button>\n    </div>\n  );\n}`,
    instructions: 'Mantenha o objeto estiloBotao no atributo style e altere o texto do botão para "Botão Estilizado".',
    hints: ['Altere o texto dentro de <button style={estiloBotao}>...</button>.'],
    testCases: [
      { id: 'r7-1', description: 'Deve usar className e style={...}', validator: (c) => ({ passed: /className=/.test(c) && /style=\{/.test(c), message: 'Use className e style={estiloBotao}.' }) },
      { id: 'r7-2', description: 'Deve renderizar Botão Estilizado', expectedOutputSnippet: 'Botão Estilizado' },
    ],
  },
  {
    id: 'react-8',
    title: '8. Renderização Condicional',
    trackId: 'react',
    category: 'Fluxo & Listas',
    description: 'Exiba elementos condicionalmente com operador && e ternário (? :).',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Mostrando ou Ocultando UI

- Ternário para dois caminhos: \`{online ? 'Conectado' : 'Offline'}\`
- Curto-circuito \`&&\` para exibir apenas quando verdadeiro: \`{admin && <span>Admin</span>}\``,
    initialCode: `export default function App() {\n  const logado = true;\n  const planoPro = true;\n\n  return (\n    <div>\n      <h2>{logado ? 'Área do Aluno' : 'Faça Login'}</h2>\n      {/* Exiba <p>Acesso Premium Liberado</p> somente se planoPro for true */}\n    </div>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  const logado = true;\n  const planoPro = true;\n\n  return (\n    <div>\n      <h2>{logado ? 'Área do Aluno' : 'Faça Login'}</h2>\n      {planoPro && <p>Acesso Premium Liberado</p>}\n    </div>\n  );\n}`,
    instructions: 'Use renderização condicional com && para exibir <p>Acesso Premium Liberado</p> quando planoPro for verdadeiro.',
    hints: ['Escreva {planoPro && <p>Acesso Premium Liberado</p>}.'],
    testCases: [
      { id: 'r8-1', description: 'Deve usar && ou ternário para planoPro', validator: (c) => ({ passed: /planoPro\s*&&|planoPro\s*\?/.test(c), message: 'Verifique planoPro usando && ou ? :' }) },
      { id: 'r8-2', description: 'Deve renderizar Acesso Premium Liberado', expectedOutputSnippet: 'Acesso Premium Liberado' },
    ],
  },
  {
    id: 'react-9',
    title: '9. Listas com .map() e key',
    trackId: 'react',
    category: 'Fluxo & Listas',
    description: 'Transforme arrays de objetos em elementos JSX usando map() e key única.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Listas Dinâmicas em React

Sempre informe uma propriedade \`key\` estável e única (como \`item.id\`) no elemento mais externo retornado pelo \`.map()\`:

\`\`\`jsx
{tecnologias.map((t) => (
  <li key={t.id}>{t.nome}</li>
))}
\`\`\``,
    initialCode: `export default function App() {\n  const modulos = [\n    { id: 1, nome: 'JSX' },\n    { id: 2, nome: 'Props' },\n    { id: 3, nome: 'Hooks' },\n  ];\n\n  return (\n    <ul>\n      {/* Mapeie modulos em <li> com key={m.id} */}\n    </ul>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  const modulos = [\n    { id: 1, nome: 'JSX' },\n    { id: 2, nome: 'Props' },\n    { id: 3, nome: 'Hooks' },\n  ];\n\n  return (\n    <ul>\n      {modulos.map((m) => (\n        <li key={m.id}>{m.nome}</li>\n      ))}\n    </ul>\n  );\n}`,
    instructions: 'Renderize todos os itens de modulos dentro de <ul> usando .map() e definindo key={m.id}.',
    hints: ['Use {modulos.map((m) => <li key={m.id}>{m.nome}</li>)}.'],
    testCases: [
      { id: 'r9-1', description: 'Deve usar .map() e key=', validator: (c) => ({ passed: /\.map\(/.test(c) && /key=/.test(c), message: 'Use .map() com prop key.' }) },
      { id: 'r9-2', description: 'Deve renderizar Hooks', expectedOutputSnippet: 'Hooks' },
    ],
  },
  {
    id: 'react-10',
    title: '10. Filtrando Listas Antes de Renderizar',
    trackId: 'react',
    category: 'Fluxo & Listas',
    description: 'Combine filter() e map() para mostrar apenas tarefas pendentes.',
    difficulty: 'Intermediário',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### Pipeline Funcional no JSX

\`\`\`jsx
const ativas = tarefas.filter((t) => !t.concluida);
\`\`\``,
    initialCode: `export default function App() {\n  const tarefas = [\n    { id: 1, titulo: 'Estudar JSX', feita: true },\n    { id: 2, titulo: 'Criar Contador', feita: false },\n    { id: 3, titulo: 'Dominar Hooks', feita: false },\n  ];\n\n  return (\n    <ul>\n      {/* Filtre apenas as tarefas com !t.feita e mapeie para <li> */}\n    </ul>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  const tarefas = [\n    { id: 1, titulo: 'Estudar JSX', feita: true },\n    { id: 2, titulo: 'Criar Contador', feita: false },\n    { id: 3, titulo: 'Dominar Hooks', feita: false },\n  ];\n\n  const pendentes = tarefas.filter((t) => !t.feita);\n\n  return (\n    <ul>\n      {pendentes.map((t) => (\n        <li key={t.id}>{t.titulo}</li>\n      ))}\n    </ul>\n  );\n}`,
    instructions: 'Filtre apenas as tarefas com feita === false e exiba seus títulos em uma <ul>.',
    hints: ['Use tarefas.filter((t) => !t.feita).map(...)'],
    testCases: [
      { id: 'r10-1', description: 'Deve usar .filter()', validator: (c) => ({ passed: /\.filter\(/.test(c), message: 'Use .filter() para selecionar pendentes.' }) },
      { id: 'r10-2', description: 'Não deve renderizar Estudar JSX e deve renderizar Criar Contador', validator: (_c, out) => ({ passed: !out.includes('Estudar JSX') && out.includes('Criar Contador'), message: 'Filtre apenas tarefas não feitas.' }) },
    ],
  },
  {
    id: 'react-11',
    title: '11. Eventos no React (onClick)',
    trackId: 'react',
    category: 'Eventos & Estado',
    description: 'Conecte manipuladores de clique com onClick em botões interativos.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 6,
    theory: `### Manipulando Eventos

Passe a **referência da função** ou uma arrow function para \`onClick\` (nunca chame a função diretamente na renderização!):

\`\`\`jsx
function handleClick() {
  console.log('Botão clicado!');
}
return <button onClick={handleClick}>Clique aqui</button>;
\`\`\``,
    initialCode: `export default function App() {\n  function dispararAlerta() {\n    console.log('Evento disparado com sucesso!');\n  }\n\n  return (\n    <div>\n      {/* Adicione onClick={dispararAlerta} no botão */}\n      <button>Executar Ação</button>\n    </div>\n  );\n}\n`,
    solutionCode: `export default function App() {\n  function dispararAlerta() {\n    console.log('Evento disparado com sucesso!');\n  }\n\n  return (\n    <div>\n      <button onClick={dispararAlerta}>Executar Ação</button>\n    </div>\n  );\n}`,
    instructions: 'Conecte a função dispararAlerta ao evento onClick do botão e teste na Visualização Web.',
    hints: ['Escreva <button onClick={dispararAlerta}>Executar Ação</button>.'],
    testCases: [
      { id: 'r11-1', description: 'Deve conectar onClick={dispararAlerta}', validator: (c) => ({ passed: /onClick=\{dispararAlerta\}/.test(c), message: 'Adicione onClick={dispararAlerta} no botão.' }) },
      { id: 'r11-2', description: 'Deve renderizar o botão Executar Ação', expectedOutputSnippet: 'Executar Ação' },
    ],
  },
  {
    id: 'react-12',
    title: '12. Estado Reativo com useState',
    trackId: 'react',
    category: 'Eventos & Estado',
    description: 'Crie um contador interativo usando o hook useState.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### O Hook useState

\`useState(valorInicial)\` devolve um par \`[estado, setEstado]\`. Ao chamar \`setEstado\`, o React re-renderiza o componente com o novo valor!

\`\`\`jsx
const [cliques, setCliques] = useState(0);
return <button onClick={() => setCliques(cliques + 1)}>Cliques: {cliques}</button>;
\`\`\``,
    initialCode: `import { useState } from 'react';\n\nexport default function App() {\n  // Crie o estado contagem iniciado em 0 usando useState(0)\n\n  return (\n    <div style={{ padding: 12 }}>\n      <h3>Contador: 0</h3>\n      <button>Incrementar +1</button>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useState } from 'react';\n\nexport default function App() {\n  const [contagem, setContagem] = useState(0);\n\n  return (\n    <div style={{ padding: 12 }}>\n      <h3>Contador: {contagem}</h3>\n      <button onClick={() => setContagem((c) => c + 1)}>Incrementar +1</button>\n    </div>\n  );\n}`,
    instructions: 'Use useState(0) para controlar contagem e atualize o estado ao clicar no botão Incrementar +1.',
    hints: ['Declare const [contagem, setContagem] = useState(0); e exiba {contagem}.'],
    testCases: [
      { id: 'r12-1', description: 'Deve usar useState(0)', validator: (c) => ({ passed: /useState\s*\(\s*0\s*\)/.test(c) && /onClick/.test(c), message: 'Use useState(0) e onClick.' }) },
      { id: 'r12-2', description: 'Deve renderizar Contador: 0', expectedOutputSnippet: 'Contador: 0' },
    ],
  },
  {
    id: 'react-13',
    title: '13. Inputs Controlados (onChange)',
    trackId: 'react',
    category: 'Formulários & Estado',
    description: 'Sincronize um campo <input> com estado React em tempo real.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Controlled Components

Em um input controlado, o \`value\` vem do estado e \`onChange\` atualiza esse estado a cada tecla:

\`\`\`jsx
const [texto, setTexto] = useState('');
<input value={texto} onChange={(e) => setTexto(e.target.value)} />
\`\`\``,
    initialCode: `import { useState } from 'react';\n\nexport default function App() {\n  const [nome, setNome] = useState('Visitante');\n\n  return (\n    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>\n      {/* Conecte value={nome} e onChange={(e) => setNome(e.target.value)} */}\n      <input type="text" />\n      <p>Olá, {nome}!</p>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useState } from 'react';\n\nexport default function App() {\n  const [nome, setNome] = useState('Visitante');\n\n  return (\n    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>\n      <input\n        type="text"\n        value={nome}\n        onChange={(e) => setNome(e.target.value)}\n      />\n      <p>Olá, {nome}!</p>\n    </div>\n  );\n}`,
    instructions: 'Transforme o <input> em um componente controlado conectando value={nome} e onChange.',
    hints: ['Adicione value={nome} e onChange={(e) => setNome(e.target.value)} no <input>.'],
    testCases: [
      { id: 'r13-1', description: 'Deve definir value e onChange no input', validator: (c) => ({ passed: /value=\{nome\}/.test(c) && /onChange=/.test(c), message: 'Conecte value={nome} e onChange.' }) },
      { id: 'r13-2', description: 'Deve exibir Olá, Visitante!', expectedOutputSnippet: 'Olá, Visitante!' },
    ],
  },
  {
    id: 'react-14',
    title: '14. Submissão de Formulário (onSubmit)',
    trackId: 'react',
    category: 'Formulários & Estado',
    description: 'Intercepte o envio de um formulário com e.preventDefault() e adicione itens em lista.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Imutabilidade em Arrays no Estado

Nunca use \`array.push()\` direto no estado! Crie um novo array com spread operator:

\`\`\`jsx
setLista([...lista, novoItem]);
\`\`\``,
    initialCode: `import { useState } from 'react';\n\nexport default function App() {\n  const [tarefa, setTarefa] = useState('');\n  const [lista, setLista] = useState(['Aprender React']);\n\n  function adicionar(e) {\n    e.preventDefault();\n    if (!tarefa.trim()) return;\n    setLista([...lista, tarefa]);\n    setTarefa('');\n  }\n\n  return (\n    <div>\n      <form onSubmit={adicionar}>\n        <input value={tarefa} onChange={(e) => setTarefa(e.target.value)} placeholder="Nova tarefa" />\n        <button type="submit">Adicionar</button>\n      </form>\n      <ul>\n        {lista.map((item, i) => <li key={i}>{item}</li>)}\n      </ul>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useState } from 'react';\n\nexport default function App() {\n  const [tarefa, setTarefa] = useState('');\n  const [lista, setLista] = useState(['Aprender React', 'Criar Formulário']);\n\n  function adicionar(e) {\n    e.preventDefault();\n    if (!tarefa.trim()) return;\n    setLista([...lista, tarefa]);\n    setTarefa('');\n  }\n\n  return (\n    <div>\n      <form onSubmit={adicionar}>\n        <input value={tarefa} onChange={(e) => setTarefa(e.target.value)} placeholder="Nova tarefa" />\n        <button type="submit">Adicionar</button>\n      </form>\n      <ul>\n        {lista.map((item, i) => <li key={i}>{item}</li>)}\n      </ul>\n    </div>\n  );\n}`,
    instructions: 'Mantenha o formulário com onSubmit={adicionar}, e.preventDefault() e inicie a lista com "Aprender React" e "Criar Formulário".',
    hints: ['Garanta o uso de e.preventDefault() e adicione "Criar Formulário" no useState inicial.'],
    testCases: [
      { id: 'r14-1', description: 'Deve usar onSubmit e preventDefault()', validator: (c) => ({ passed: /onSubmit=/.test(c) && /preventDefault\(\)/.test(c), message: 'Use onSubmit e e.preventDefault().' }) },
      { id: 'r14-2', description: 'Deve renderizar Criar Formulário', expectedOutputSnippet: 'Criar Formulário' },
    ],
  },
  {
    id: 'react-15',
    title: '15. Elevação de Estado (State Lift)',
    trackId: 'react',
    category: 'Arquitetura & Hooks',
    description: 'Compartilhe estado entre componentes irmãos elevando-o para o componente pai.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### State Lift (Elevando o Estado)

Quando dois componentes precisam ler ou alterar o mesmo dado, o estado fica no **pai comum**, que passa o valor e a função \`onChange\` via props.`,
    initialCode: `import { useState } from 'react';\n\nfunction BotoesFiltro({ ativo, onSelecionar }) {\n  return (\n    <div style={{ display: 'flex', gap: 8 }}>\n      <button onClick={() => onSelecionar('Todos')}>Todos ({ativo === 'Todos' ? '✓' : ' '})</button>\n      <button onClick={() => onSelecionar('Concluídos')}>Concluídos</button>\n    </div>\n  );\n}\n\nfunction ResumoFiltro({ ativo }) {\n  return <p>Filtro atual: <strong>{ativo}</strong></p>;\n}\n\nexport default function App() {\n  const [filtro, setFiltro] = useState('Todos');\n\n  return (\n    <div>\n      <BotoesFiltro ativo={filtro} onSelecionar={setFiltro} />\n      <ResumoFiltro ativo={filtro} />\n    </div>\n  );\n}\n`,
    solutionCode: `import { useState } from 'react';\n\nfunction BotoesFiltro({ ativo, onSelecionar }) {\n  return (\n    <div style={{ display: 'flex', gap: 8 }}>\n      <button onClick={() => onSelecionar('Todos')}>Todos ({ativo === 'Todos' ? '✓' : ' '})</button>\n      <button onClick={() => onSelecionar('Concluídos')}>Concluídos</button>\n    </div>\n  );\n}\n\nfunction ResumoFiltro({ ativo }) {\n  return <p>Filtro atual: <strong>{ativo}</strong></p>;\n}\n\nexport default function App() {\n  const [filtro, setFiltro] = useState('Todos');\n\n  return (\n    <div>\n      <BotoesFiltro ativo={filtro} onSelecionar={setFiltro} />\n      <ResumoFiltro ativo={filtro} />\n    </div>\n  );\n}`,
    instructions: 'Teste o State Lift compartilhando [filtro, setFiltro] entre BotoesFiltro e ResumoFiltro e clique na Visualização Web.',
    hints: ['Execute para validar como o componente pai sincroniza os dois filhos.'],
    testCases: [
      { id: 'r15-1', description: 'Deve passar props de estado para os dois componentes filhos', validator: (c) => ({ passed: /<BotoesFiltro/.test(c) && /<ResumoFiltro/.test(c), message: 'Renderize BotoesFiltro e ResumoFiltro.' }) },
      { id: 'r15-2', description: 'Deve exibir Filtro atual: Todos', expectedOutputSnippet: 'Filtro atual: Todos' },
    ],
  },
  {
    id: 'react-16',
    title: '16. Efeitos Colaterais com useEffect',
    trackId: 'react',
    category: 'Arquitetura & Hooks',
    description: 'Sincronize efeitos após a renderização declarando array de dependências.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Hook useEffect

\`useEffect(callback, [dependencias])\` executa após o React atualizar a tela:
- \`[]\` executa apenas na montagem inicial.
- \`[contador]\` executa sempre que \`contador\` mudar.`,
    initialCode: `import { useState, useEffect } from 'react';\n\nexport default function App() {\n  const [nivel, setNivel] = useState(1);\n\n  useEffect(() => {\n    console.log('Nível sincronizado:', nivel);\n  }, [nivel]);\n\n  return (\n    <div>\n      <p>Nível atual: {nivel}</p>\n      <button onClick={() => setNivel((n) => n + 1)}>Subir Nível</button>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useState, useEffect } from 'react';\n\nexport default function App() {\n  const [nivel, setNivel] = useState(1);\n\n  useEffect(() => {\n    console.log('Nível sincronizado:', nivel);\n  }, [nivel]);\n\n  return (\n    <div>\n      <p>Nível atual: {nivel}</p>\n      <button onClick={() => setNivel((n) => n + 1)}>Subir Nível</button>\n    </div>\n  );\n}`,
    instructions: 'Observe e valide o uso do hook useEffect com array de dependências [nivel].',
    hints: ['Garanta que useEffect receba [nivel] como segundo argumento.'],
    testCases: [
      { id: 'r16-1', description: 'Deve declarar useEffect com dependência [nivel]', validator: (c) => ({ passed: /useEffect\s*\(/.test(c) && /\[\s*nivel\s*\]/.test(c), message: 'Use useEffect(..., [nivel]).' }) },
      { id: 'r16-2', description: 'Deve exibir Nível atual: 1', expectedOutputSnippet: 'Nível atual: 1' },
    ],
  },
  {
    id: 'react-17',
    title: '17. Otimização com useMemo',
    trackId: 'react',
    category: 'Arquitetura & Hooks',
    description: 'Memorize cálculos derivados pesados para evitar recomputações desnecessárias.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Hook useMemo

\`\`\`jsx
const total = useMemo(() => itens.reduce((acc, i) => acc + i.preco, 0), [itens]);
\`\`\``,
    initialCode: `import { useState, useMemo } from 'react';\n\nexport default function App() {\n  const [desconto, setDesconto] = useState(10);\n  const precos = [100, 200, 300];\n\n  const totalComDesconto = useMemo(() => {\n    const bruto = precos.reduce((acc, p) => acc + p, 0);\n    return bruto * (1 - desconto / 100);\n  }, [desconto]);\n\n  return (\n    <div>\n      <p>Total: R$ {totalComDesconto}</p>\n      <button onClick={() => setDesconto(20)}>Aplicar 20%</button>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useState, useMemo } from 'react';\n\nexport default function App() {\n  const [desconto, setDesconto] = useState(10);\n  const precos = [100, 200, 300];\n\n  const totalComDesconto = useMemo(() => {\n    const bruto = precos.reduce((acc, p) => acc + p, 0);\n    return bruto * (1 - desconto / 100);\n  }, [desconto]);\n\n  return (\n    <div>\n      <p>Total: R$ {totalComDesconto}</p>\n      <button onClick={() => setDesconto(20)}>Aplicar 20%</button>\n    </div>\n  );\n}`,
    instructions: 'Use useMemo para calcular totalComDesconto (600 com 10% = 540).',
    hints: ['Verifique se useMemo depende de [desconto].'],
    testCases: [
      { id: 'r17-1', description: 'Deve usar useMemo', validator: (c) => ({ passed: /useMemo\s*\(/.test(c), message: 'Utilize o hook useMemo.' }) },
      { id: 'r17-2', description: 'Deve exibir Total: R$ 540', expectedOutputSnippet: '540' },
    ],
  },
  {
    id: 'react-18',
    title: '18. Referências DOM com useRef',
    trackId: 'react',
    category: 'Arquitetura & Hooks',
    description: 'Acesse elementos DOM diretamente usando o hook useRef.',
    difficulty: 'Intermediário',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Hook useRef

\`useRef\` cria uma caixa mutável \`{ current: ... }\` que persiste entre renderizações sem causar re-render, ideal para focar inputs (\`inputRef.current.focus()\`).`,
    initialCode: `import { useRef } from 'react';\n\nexport default function App() {\n  const inputRef = useRef(null);\n\n  function focarCampo() {\n    if (inputRef.current) inputRef.current.focus();\n  }\n\n  return (\n    <div style={{ display: 'flex', gap: 8 }}>\n      <input ref={inputRef} placeholder="Digite seu código" />\n      <button onClick={focarCampo}>Focar Campo</button>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useRef } from 'react';\n\nexport default function App() {\n  const inputRef = useRef(null);\n\n  function focarCampo() {\n    if (inputRef.current) inputRef.current.focus();\n  }\n\n  return (\n    <div style={{ display: 'flex', gap: 8 }}>\n      <input ref={inputRef} placeholder="Digite seu código" />\n      <button onClick={focarCampo}>Focar Campo</button>\n    </div>\n  );\n}`,
    instructions: 'Conecte inputRef ao <input> usando ref={inputRef} e foque ao clicar no botão.',
    hints: ['Garanta que o <input> possua ref={inputRef}.'],
    testCases: [
      { id: 'r18-1', description: 'Deve usar useRef e ref={inputRef}', validator: (c) => ({ passed: /useRef\s*\(/.test(c) && /ref=\{inputRef\}/.test(c), message: 'Use useRef e ref={inputRef}.' }) },
      { id: 'r18-2', description: 'Deve exibir o botão Focar Campo', expectedOutputSnippet: 'Focar Campo' },
    ],
  },
  {
    id: 'react-19',
    title: '19. Estado Complexo com useReducer',
    trackId: 'react',
    category: 'Arquitetura & Hooks',
    description: 'Gerencie ações explícitas de carrinho usando o padrão reducer.',
    difficulty: 'Avançado',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Hook useReducer

Quando múltiplas transições de estado seguem regras bem definidas (\`INCREMENTAR\`, \`ZERAR\`), \`useReducer(reducer, estadoInicial)\` centraliza toda a lógica.`,
    initialCode: `import { useReducer } from 'react';\n\nfunction carrinhoReducer(state, action) {\n  if (action.type === 'ADD') return { qtd: state.qtd + 1 };\n  if (action.type === 'RESET') return { qtd: 0 };\n  return state;\n}\n\nexport default function App() {\n  const [state, dispatch] = useReducer(carrinhoReducer, { qtd: 2 });\n\n  return (\n    <div>\n      <p>Itens no carrinho: {state.qtd}</p>\n      <button onClick={() => dispatch({ type: 'ADD' })}>+1 Item</button>\n      <button onClick={() => dispatch({ type: 'RESET' })}>Esvaziar</button>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useReducer } from 'react';\n\nfunction carrinhoReducer(state, action) {\n  if (action.type === 'ADD') return { qtd: state.qtd + 1 };\n  if (action.type === 'RESET') return { qtd: 0 };\n  return state;\n}\n\nexport default function App() {\n  const [state, dispatch] = useReducer(carrinhoReducer, { qtd: 2 });\n\n  return (\n    <div>\n      <p>Itens no carrinho: {state.qtd}</p>\n      <button onClick={() => dispatch({ type: 'ADD' })}>+1 Item</button>\n      <button onClick={() => dispatch({ type: 'RESET' })}>Esvaziar</button>\n    </div>\n  );\n}`,
    instructions: 'Utilize useReducer com carrinhoReducer iniciando com { qtd: 2 } e botões de dispatch.',
    hints: ['Mantenha useReducer(carrinhoReducer, { qtd: 2 }).'],
    testCases: [
      { id: 'r19-1', description: 'Deve usar useReducer e dispatch', validator: (c) => ({ passed: /useReducer\s*\(/.test(c) && /dispatch\s*\(/.test(c), message: 'Use useReducer e dispatch.' }) },
      { id: 'r19-2', description: 'Deve renderizar Itens no carrinho: 2', expectedOutputSnippet: 'Itens no carrinho: 2' },
    ],
  },
  {
    id: 'react-20',
    title: '20. Desafio Final: Dashboard Interativo de Tarefas',
    trackId: 'react',
    category: 'Projeto React',
    description: 'Integre componentes, props, lista dinâmica, filtro e contagem em tempo real.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 12,
    theory: `### Reunindo Tudo em Um Mini-App

Neste desafio final você combina:
1. Estado de tarefas e filtro (\`useState\`)
2. Cálculo de progresso (\`useMemo\`)
3. Subcomponente \`<ItemTarefa />\` com props
4. Alternância interativa de conclusão na Visualização Web`,
    initialCode: `import { useState, useMemo } from 'react';\n\nfunction ItemTarefa({ item, onToggle }) {\n  return (\n    <li\n      onClick={() => onToggle(item.id)}\n      style={{ cursor: 'pointer', textDecoration: item.feita ? 'line-through' : 'none', padding: '4px 0' }}\n    >\n      {item.feita ? '✅' : '⬜'} {item.titulo}\n    </li>\n  );\n}\n\nexport default function App() {\n  const [itens, setItens] = useState([\n    { id: 1, titulo: 'Modelar Banco SQL', feita: true },\n    { id: 2, titulo: 'Construir API Node.js', feita: true },\n    { id: 3, titulo: 'Integrar Front-end React', feita: false },\n  ]);\n\n  const concluidas = useMemo(() => itens.filter((i) => i.feita).length, [itens]);\n\n  function alternar(id) {\n    setItens((prev) => prev.map((i) => (i.id === id ? { ...i, feita: !i.feita } : i)));\n  }\n\n  return (\n    <div style={{ fontFamily: 'sans-serif', padding: 12 }}>\n      <h3>Painel Full-Stack ({concluidas}/{itens.length} concluídas)</h3>\n      <ul style={{ listStyle: 'none', padding: 0 }}>\n        {itens.map((item) => (\n          <ItemTarefa key={item.id} item={item} onToggle={alternar} />\n        ))}\n      </ul>\n    </div>\n  );\n}\n`,
    solutionCode: `import { useState, useMemo } from 'react';\n\nfunction ItemTarefa({ item, onToggle }) {\n  return (\n    <li\n      onClick={() => onToggle(item.id)}\n      style={{ cursor: 'pointer', textDecoration: item.feita ? 'line-through' : 'none', padding: '4px 0' }}\n    >\n      {item.feita ? '✅' : '⬜'} {item.titulo}\n    </li>\n  );\n}\n\nexport default function App() {\n  const [itens, setItens] = useState([\n    { id: 1, titulo: 'Modelar Banco SQL', feita: true },\n    { id: 2, titulo: 'Construir API Node.js', feita: true },\n    { id: 3, titulo: 'Integrar Front-end React', feita: false },\n  ]);\n\n  const concluidas = useMemo(() => itens.filter((i) => i.feita).length, [itens]);\n\n  function alternar(id) {\n    setItens((prev) => prev.map((i) => (i.id === id ? { ...i, feita: !i.feita } : i)));\n  }\n\n  return (\n    <div style={{ fontFamily: 'sans-serif', padding: 12 }}>\n      <h3>Painel Full-Stack ({concluidas}/{itens.length} concluídas)</h3>\n      <ul style={{ listStyle: 'none', padding: 0 }}>\n        {itens.map((item) => (\n          <ItemTarefa key={item.id} item={item} onToggle={alternar} />\n        ))}\n      </ul>\n    </div>\n  );\n}`,
    instructions: 'Execute e teste o Painel Full-Stack interativo clicando nos itens na Visualização Web.',
    hints: ['Verifique se ItemTarefa, useState, useMemo e .map() estão presentes.'],
    testCases: [
      { id: 'r20-1', description: 'Deve usar ItemTarefa, useState e useMemo', validator: (c) => ({ passed: /<ItemTarefa/.test(c) && /useState/.test(c) && /useMemo/.test(c), message: 'Combine ItemTarefa, useState e useMemo.' }) },
      { id: 'r20-2', description: 'Deve renderizar Painel Full-Stack (2/3 concluídas)', expectedOutputSnippet: '2/3 concluídas' },
    ],
  },
];
