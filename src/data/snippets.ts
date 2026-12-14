import { TrackId } from '../types';

export interface CodeSnippet {
  id: string;
  prefix: string;
  label: string;
  description: string;
  body: string;
  trackId: TrackId;
}

export const SNIPPETS: CodeSnippet[] = [
  // --- JAVA SNIPPETS ---
  {
    id: 'java-sout',
    prefix: 'sout',
    label: 'sout',
    description: 'System.out.println("");',
    body: 'System.out.println("");',
    trackId: 'java',
  },
  {
    id: 'java-sysout',
    prefix: 'sysout',
    label: 'sysout',
    description: 'System.out.println("");',
    body: 'System.out.println("");',
    trackId: 'java',
  },
  {
    id: 'java-main',
    prefix: 'main',
    label: 'main',
    description: 'public static void main(String[] args) { ... }',
    body: `public static void main(String[] args) {
    
}`,
    trackId: 'java',
  },
  {
    id: 'java-psvm',
    prefix: 'psvm',
    label: 'psvm',
    description: 'public static void main(String[] args) { ... }',
    body: `public static void main(String[] args) {
    
}`,
    trackId: 'java',
  },
  {
    id: 'java-class',
    prefix: 'class',
    label: 'class',
    description: 'public class Main { ... }',
    body: `public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
    }
}`,
    trackId: 'java',
  },
  {
    id: 'java-fori',
    prefix: 'fori',
    label: 'fori',
    description: 'for (int i = 0; i < n; i++) { ... }',
    body: `for (int i = 0; i < 5; i++) {
    System.out.println("Índice: " + i);
}`,
    trackId: 'java',
  },
  {
    id: 'java-fore',
    prefix: 'fore',
    label: 'fore',
    description: 'for (String item : lista) { ... }',
    body: `for (String item : itens) {
    System.out.println(item);
}`,
    trackId: 'java',
  },
  {
    id: 'java-ife',
    prefix: 'ife',
    label: 'ife',
    description: 'if (condicao) { ... } else { ... }',
    body: `if (condicao) {
    
} else {
    
}`,
    trackId: 'java',
  },
  {
    id: 'java-func',
    prefix: 'func',
    label: 'func',
    description: 'public static void meuMetodo() { ... }',
    body: `public static void meuMetodo() {
    
}`,
    trackId: 'java',
  },

  // --- PYTHON SNIPPETS ---
  {
    id: 'py-print',
    prefix: 'print',
    label: 'print',
    description: 'print("")',
    body: 'print("")',
    trackId: 'python',
  },
  {
    id: 'py-pr',
    prefix: 'pr',
    label: 'pr',
    description: 'print("")',
    body: 'print("")',
    trackId: 'python',
  },
  {
    id: 'py-def',
    prefix: 'def',
    label: 'def',
    description: 'def minha_funcao(arg): return ...',
    body: `def minha_funcao(parametro):
    return parametro`,
    trackId: 'python',
  },
  {
    id: 'py-forin',
    prefix: 'forin',
    label: 'forin',
    description: 'for item in lista: print(item)',
    body: `for item in lista:
    print(item)`,
    trackId: 'python',
  },
  {
    id: 'py-forr',
    prefix: 'forr',
    label: 'forr',
    description: 'for i in range(5): ...',
    body: `for i in range(5):
    print("Contagem:", i)`,
    trackId: 'python',
  },
  {
    id: 'py-ife',
    prefix: 'ife',
    label: 'ife',
    description: 'if condicao: ... else: ...',
    body: `if condicao:
    pass
else:
    pass`,
    trackId: 'python',
  },
  {
    id: 'py-main',
    prefix: 'main',
    label: 'main',
    description: 'if __name__ == "__main__":',
    body: `if __name__ == "__main__":
    print("Executando script...")`,
    trackId: 'python',
  },

  // --- JAVASCRIPT SNIPPETS ---
  {
    id: 'js-clg',
    prefix: 'clg',
    label: 'clg',
    description: 'console.log();',
    body: 'console.log();',
    trackId: 'javascript',
  },
  {
    id: 'js-log',
    prefix: 'log',
    label: 'log',
    description: 'console.log();',
    body: 'console.log();',
    trackId: 'javascript',
  },
  {
    id: 'js-afn',
    prefix: 'afn',
    label: 'afn',
    description: 'const minhaFuncao = () => { ... };',
    body: `const minhaFuncao = () => {
  
};`,
    trackId: 'javascript',
  },
  {
    id: 'js-arrow',
    prefix: 'arrow',
    label: 'arrow',
    description: 'const minhaFuncao = (param) => param * 2;',
    body: `const dobrar = (numero) => numero * 2;`,
    trackId: 'javascript',
  },
  {
    id: 'js-fn',
    prefix: 'fn',
    label: 'fn',
    description: 'function nomeFuncao() { ... }',
    body: `function minhaFuncao() {
  
}`,
    trackId: 'javascript',
  },
  {
    id: 'js-forof',
    prefix: 'forof',
    label: 'forof',
    description: 'for (const item of lista) { ... }',
    body: `for (const item of lista) {
  console.log(item);
}`,
    trackId: 'javascript',
  },
  {
    id: 'js-map',
    prefix: 'map',
    label: 'map',
    description: 'const novos = lista.map(item => ...);',
    body: `const transformados = lista.map(item => item * 2);`,
    trackId: 'javascript',
  },
  {
    id: 'js-filter',
    prefix: 'filter',
    label: 'filter',
    description: 'const filtrados = lista.filter(item => ...);',
    body: `const filtrados = lista.filter(item => item > 0);`,
    trackId: 'javascript',
  },
  {
    id: 'js-ife',
    prefix: 'ife',
    label: 'ife',
    description: 'if (condicao) { ... } else { ... }',
    body: `if (condicao) {
  
} else {
  
}`,
    trackId: 'javascript',
  },

  // --- HTML5 SNIPPETS ---
  {
    id: 'html-doc',
    prefix: 'html5',
    label: 'html5',
    description: '<!DOCTYPE html> com estrutura básica',
    body: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Meu Projeto</title>
</head>
<body>
  <header>
    <h1>Título da Página</h1>
  </header>
</body>
</html>`,
    trackId: 'html',
  },
  {
    id: 'html-form',
    prefix: 'form',
    label: 'form',
    description: '<form> com labels, inputs e botão',
    body: `<form>
  <label for="nome">Nome:</label>
  <input type="text" id="nome" required />
  <button type="submit">Enviar</button>
</form>`,
    trackId: 'html',
  },
  {
    id: 'html-nav',
    prefix: 'nav',
    label: 'nav',
    description: '<nav> com lista de links',
    body: `<nav>
  <ul>
    <li><a href="#inicio">Início</a></li>
    <li><a href="#sobre">Sobre</a></li>
  </ul>
</nav>`,
    trackId: 'html',
  },
  {
    id: 'html-table',
    prefix: 'table',
    label: 'table',
    description: '<table> com thead e tbody',
    body: `<table>
  <thead>
    <tr>
      <th>Item</th>
      <th>Valor</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Produto</td>
      <td>R$ 100</td>
    </tr>
  </tbody>
</table>`,
    trackId: 'html',
  },

  // --- CSS3 SNIPPETS ---
  {
    id: 'css-flex',
    prefix: 'flex',
    label: 'flex',
    description: 'display: flex com alinhamento central',
    body: `display: flex;
align-items: center;
justify-content: center;
gap: 16px;`,
    trackId: 'css',
  },
  {
    id: 'css-grid',
    prefix: 'grid',
    label: 'grid',
    description: 'display: grid com repeat(3, 1fr)',
    body: `display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 20px;`,
    trackId: 'css',
  },
  {
    id: 'css-card',
    prefix: 'card',
    label: 'card',
    description: 'Estilo de card moderno com borda e sombra',
    body: `background-color: #120c22;
border: 1px solid #7e22ce;
border-radius: 12px;
padding: 20px;
box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);`,
    trackId: 'css',
  },
  {
    id: 'css-hover',
    prefix: 'hover',
    label: 'hover',
    description: 'Transição suave com elevação em :hover',
    body: `transition: transform 0.2s ease, box-shadow 0.2s ease;
&:hover {
  transform: translateY(-2px);
}`,
    trackId: 'css',
  },

  // --- C SNIPPETS ---
  {
    id: 'c-main',
    prefix: 'main',
    label: 'main',
    description: 'Estrutura padrão C com #include <stdio.h> e int main()',
    body: `#include <stdio.h>

int main() {
    printf("Olá, DualDev!\\n");
    return 0;
}`,
    trackId: 'c',
  },
  {
    id: 'c-printf',
    prefix: 'printf',
    label: 'printf',
    description: 'printf com marcador de formato e quebra de linha',
    body: 'printf("%d\\n", valor);',
    trackId: 'c',
  },
  {
    id: 'c-fori',
    prefix: 'fori',
    label: 'fori',
    description: 'Laço for clássico em C',
    body: `for (int i = 0; i < 5; i++) {
    printf("%d\\n", i);
}`,
    trackId: 'c',
  },
  {
    id: 'c-ife',
    prefix: 'ife',
    label: 'ife',
    description: 'Bloco condicional if / else',
    body: `if (condicao) {
    
} else {
    
}`,
    trackId: 'c',
  },
  {
    id: 'c-struct',
    prefix: 'struct',
    label: 'struct',
    description: 'Definição de registro struct em C',
    body: `struct Aluno {
    char nome[50];
    int idade;
    double nota;
};`,
    trackId: 'c',
  },

  // --- C++ SNIPPETS ---
  {
    id: 'cpp-main',
    prefix: 'main',
    label: 'main',
    description: 'Estrutura padrão C++ com <iostream> e std::cout',
    body: `#include <iostream>
using namespace std;

int main() {
    cout << "Olá, DualDev!" << endl;
    return 0;
}`,
    trackId: 'cpp',
  },
  {
    id: 'cpp-cout',
    prefix: 'cout',
    label: 'cout',
    description: 'Saída formatada com std::cout e endl',
    body: 'cout << "Valor: " << valor << endl;',
    trackId: 'cpp',
  },
  {
    id: 'cpp-vec',
    prefix: 'vec',
    label: 'vector',
    description: 'Declaração de std::vector dinâmico',
    body: `vector<int> numeros = {10, 20, 30};
numeros.push_back(40);`,
    trackId: 'cpp',
  },
  {
    id: 'cpp-forr',
    prefix: 'forr',
    label: 'forr',
    description: 'Range-based for moderno em C++',
    body: `for (auto item : numeros) {
    cout << item << endl;
}`,
    trackId: 'cpp',
  },
  {
    id: 'cpp-class',
    prefix: 'class',
    label: 'class',
    description: 'Classe C++ com encapsulamento private/public',
    body: `class Produto {
private:
    string nome;
    double preco;
public:
    Produto(string n, double p) : nome(n), preco(p) {}
    void exibir() {
        cout << nome << " - R$ " << preco << endl;
    }
};`,
    trackId: 'cpp',
  },

  // --- C# SNIPPETS ---
  {
    id: 'cs-cw',
    prefix: 'cw',
    label: 'cw',
    description: 'Console.WriteLine($"...");',
    body: 'Console.WriteLine($"Olá, {nome}!");',
    trackId: 'csharp',
  },
  {
    id: 'cs-main',
    prefix: 'main',
    label: 'main',
    description: 'Estrutura padrão C# com class Program e Main',
    body: `using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Olá, DualDev!");
    }
}`,
    trackId: 'csharp',
  },
  {
    id: 'cs-prop',
    prefix: 'prop',
    label: 'prop',
    description: 'Auto-propriedade C# { get; set; }',
    body: 'public string Nome { get; set; }',
    trackId: 'csharp',
  },
  {
    id: 'cs-list',
    prefix: 'list',
    label: 'list',
    description: 'Coleção genérica List<T> em C#',
    body: `List<string> itens = new List<string> { "C#", ".NET" };
itens.Add("LINQ");`,
    trackId: 'csharp',
  },
  {
    id: 'cs-foreach',
    prefix: 'foreach',
    label: 'foreach',
    description: 'Laço foreach em C#',
    body: `foreach (var item in itens) {
    Console.WriteLine(item);
}`,
    trackId: 'csharp',
  },
  {
    id: 'cs-class',
    prefix: 'class',
    label: 'class',
    description: 'Classe C# com propriedade e construtor',
    body: `class Conta {
    public string Titular { get; set; }
    public double Saldo { get; private set; }

    public Conta(string titular, double saldoInicial) {
        Titular = titular;
        Saldo = saldoInicial;
    }
}`,
    trackId: 'csharp',
  },

  // --- SQL SNIPPETS ---
  {
    id: 'sql-sel',
    prefix: 'sel',
    label: 'SELECT * FROM',
    description: 'Consulta completa em uma tabela SQL',
    body: 'SELECT * FROM alunos;',
    trackId: 'sql',
  },
  {
    id: 'sql-where',
    prefix: 'wh',
    label: 'SELECT WHERE',
    description: 'Consulta filtrada com WHERE e ORDER BY',
    body: `SELECT nome, nota_media
FROM alunos
WHERE nota_media >= 8.0
ORDER BY nota_media DESC;`,
    trackId: 'sql',
  },
  {
    id: 'sql-join',
    prefix: 'join',
    label: 'INNER JOIN',
    description: 'União entre tabelas relacionadas',
    body: `SELECT a.nome, c.titulo, m.progresso
FROM matriculas m
INNER JOIN alunos a ON m.aluno_id = a.id
INNER JOIN cursos c ON m.curso_id = c.id;`,
    trackId: 'sql',
  },
  {
    id: 'sql-group',
    prefix: 'grp',
    label: 'GROUP BY',
    description: 'Agregação por categoria com COUNT e HAVING',
    body: `SELECT categoria, COUNT(*) AS total
FROM produtos
GROUP BY categoria
HAVING COUNT(*) >= 1;`,
    trackId: 'sql',
  },
  {
    id: 'sql-ins',
    prefix: 'ins',
    label: 'INSERT INTO',
    description: 'Inserir novo registro em tabela',
    body: `INSERT INTO produtos (id, nome, categoria, preco, estoque)
VALUES (6, 'Cabo HDMI', 'Acessórios', 45, 20);`,
    trackId: 'sql',
  },

  // --- REACT SNIPPETS ---
  {
    id: 'react-rfc',
    prefix: 'rfc',
    label: 'Componente App',
    description: 'Componente funcional React com export default',
    body: `export default function App() {
  return (
    <div>
      <h1>Olá, React!</h1>
    </div>
  );
}`,
    trackId: 'react',
  },
  {
    id: 'react-state',
    prefix: 'ust',
    label: 'useState Hook',
    description: 'Estado reativo com useState',
    body: 'const [valor, setValor] = useState(0);',
    trackId: 'react',
  },
  {
    id: 'react-effect',
    prefix: 'uef',
    label: 'useEffect Hook',
    description: 'Efeito colateral com array de dependências',
    body: `useEffect(() => {
  console.log('Efeito executado!');
}, []);`,
    trackId: 'react',
  },
  {
    id: 'react-map',
    prefix: 'rmap',
    label: 'Lista .map()',
    description: 'Renderização de lista com key única',
    body: `{itens.map((item) => (
  <li key={item.id}>{item.nome}</li>
))}`,
    trackId: 'react',
  },

  // --- NODE.JS SNIPPETS ---
  {
    id: 'node-fs',
    prefix: 'fsr',
    label: 'fs.readFileSync',
    description: 'Ler arquivo com módulo fs',
    body: `const fs = require('fs');
const conteudo = fs.readFileSync('dados.txt', 'utf8');
console.log(conteudo);`,
    trackId: 'nodejs',
  },
  {
    id: 'node-fsp',
    prefix: 'fsp',
    label: 'fs/promises async',
    description: 'Leitura assíncrona de JSON com await',
    body: `const fsp = require('fs/promises');
const dados = JSON.parse(await fsp.readFile('usuarios.json', 'utf8'));
console.log(dados);`,
    trackId: 'nodejs',
  },
  {
    id: 'node-http',
    prefix: 'srv',
    label: 'Servidor HTTP',
    description: 'Servidor Node.js com http.createServer',
    body: `const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, rota: req.url }));
});

server.listen(3000, () => console.log('Servidor online na porta 3000'));`,
    trackId: 'nodejs',
  },
  {
    id: 'node-evt',
    prefix: 'evt',
    label: 'EventEmitter',
    description: 'Emissor e listener de eventos Node.js',
    body: `const { EventEmitter } = require('events');
const bus = new EventEmitter();
bus.on('alerta', (msg) => console.log('Evento:', msg));
bus.emit('alerta', 'Sistema pronto!');`,
    trackId: 'nodejs',
  },
];

export function getSnippetsByTrack(trackId: TrackId): CodeSnippet[] {
  return SNIPPETS.filter((s) => s.trackId === trackId);
}
