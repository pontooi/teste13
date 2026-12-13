import { Lesson } from '../../types';

export const csharpLessons: Lesson[] = [
  {
    id: 'cs-1',
    title: '1. Olá, C# (.NET) & Console.WriteLine',
    trackId: 'csharp',
    category: 'Fundamentos',
    description: 'Escreva seu primeiro programa em C# na plataforma .NET.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 6,
    theory: `### Produtividade Moderna no Ecossistema .NET

#### Habilidades
- Entender a estrutura com \`using System;\`, \`class Program\` e \`static void Main()\`.
- Exibir mensagens no console com \`Console.WriteLine()\`.

Criada pela Microsoft em 2000, a linguagem **C#** herda as chaves \`{}\` e o ponto e vírgula \`;\` da família C, mas roda sobre a **CLR (.NET)** com gerenciamento automático de memória (*Garbage Collector*).

\`\`\`csharp
using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Olá, C#!");
    }
}
\`\`\``,
    initialCode: `using System;

class Program {
    static void Main(string[] args) {
        // Imprima: Bem-vindo ao C#!
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Bem-vindo ao C#!");
    }
}`,
    instructions: 'Use Console.WriteLine dentro de Main para exibir: Bem-vindo ao C#!',
    hints: ['Console.WriteLine("Bem-vindo ao C#!");'],
    testCases: [
      { id: 'cs1-1', description: 'Deve usar Console.WriteLine', validator: (code) => ({ passed: code.includes('Console.WriteLine'), message: 'Use Console.WriteLine().' }) },
      { id: 'cs1-2', description: 'Deve exibir Bem-vindo ao C#!', expectedOutputSnippet: 'Bem-vindo ao C#!' },
    ],
  },
  {
    id: 'cs-2',
    title: '2. Variáveis, var e Interpolação ($"")',
    trackId: 'csharp',
    category: 'Variáveis & Tipos',
    description: 'Combine tipos fortes (string, int, double, bool) com interpolação elegante.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 7,
    theory: `### Strings Interpoladas em C#

#### Habilidades
- Declarar variáveis com tipos explícitos ou inferência \`var\`.
- Embutir expressões diretamente no texto usando \`$"Texto {variavel}"\`.

\`\`\`csharp
string nome = "Ana";
var nivel = 5;
Console.WriteLine($"{nome} está no nível {nivel}");
\`\`\``,
    initialCode: `using System;

class Program {
    static void Main() {
        string linguagem = "C#";
        int versao = 12;
        // Use $"..." para imprimir: Aprendendo C# 12
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        string linguagem = "C#";
        int versao = 12;
        Console.WriteLine($"Aprendendo {linguagem} {versao}");
    }
}`,
    instructions: 'Use string interpolada $"..." para imprimir: Aprendendo C# 12',
    hints: ['Console.WriteLine($"Aprendendo {linguagem} {versao}");'],
    testCases: [
      { id: 'cs2-1', description: 'Deve usar interpolação $""', validator: (code) => ({ passed: code.includes('$"'), message: 'Utilize interpolação $"".' }) },
      { id: 'cs2-2', description: 'Deve exibir Aprendendo C# 12', expectedOutputSnippet: 'Aprendendo C# 12' },
    ],
  },
  {
    id: 'cs-3',
    title: '3. Formatação Numérica (:F2) e Tipos Decimais',
    trackId: 'csharp',
    category: 'Variáveis & Tipos',
    description: 'Formate valores monetários e médias com precisão usando :F2.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Especificadores de Formato na Interpolação

#### Habilidades
- Controlar casas decimais com \`{valor:F2}\` diretamente dentro de \`$"..."\`.
- Diferenciar \`double\` e \`decimal\` (muito usado em sistemas financeiros .NET).`,
    initialCode: `using System;

class Program {
    static void Main() {
        double peso = 72.0;
        double altura = 1.75;
        double imc = peso / (altura * altura);
        // Imprima com :F2 -> IMC: 23.51
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        double peso = 72.0;
        double altura = 1.75;
        double imc = peso / (altura * altura);
        Console.WriteLine($"IMC: {imc:F2}");
    }
}`,
    instructions: 'Formate o IMC com duas casas decimais usando :F2 para imprimir: IMC: 23.51',
    hints: ['Console.WriteLine($"IMC: {imc:F2}");'],
    testCases: [
      { id: 'cs3-1', description: 'Deve usar :F2', validator: (code) => ({ passed: code.includes(':F2'), message: 'Use :F2 na interpolação.' }) },
      { id: 'cs3-2', description: 'Deve exibir IMC: 23.51', expectedOutputSnippet: 'IMC: 23.51' },
    ],
  },
  {
    id: 'cs-4',
    title: '4. Métodos de string (.ToUpper, .Trim, .Length)',
    trackId: 'csharp',
    category: 'Strings',
    description: 'Limpe e transforme textos usando a API rica da classe string em C#.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### A Classe string no .NET

#### Habilidades
- Remover espaços extras com \`.Trim()\`.
- Padronizar maiúsculas com \`.ToUpper()\` e verificar tamanho com \`.Length\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        string bruto = "  dualdev  ";
        // Remova espaços, converta para maiúsculas e imprima: DUALDEV (7)
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        string bruto = "  dualdev  ";
        string limpo = bruto.Trim().ToUpper();
        Console.WriteLine($"{limpo} ({limpo.Length})");
    }
}`,
    instructions: 'Use Trim(), ToUpper() e Length para imprimir: DUALDEV (7)',
    hints: ['string limpo = bruto.Trim().ToUpper();'],
    testCases: [
      { id: 'cs4-1', description: 'Deve exibir DUALDEV (7)', expectedOutputSnippet: 'DUALDEV (7)' },
    ],
  },
  {
    id: 'cs-5',
    title: '5. Operadores e Precedência em C#',
    trackId: 'csharp',
    category: 'Operadores',
    description: 'Aplique parênteses e operador resto % em cálculos comerciais.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Expressões Matemáticas Seguras

#### Habilidades
- Controlar a ordem de avaliação com parênteses em médias e juros simples.`,
    initialCode: `using System;

class Program {
    static void Main() {
        double p1 = 6.0, p2 = 8.0, p3 = 10.0;
        // Calcule a media ponderada com pesos 1, 2 e 2 (soma = 5)
        // Imprima: Media: 8.40
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        double p1 = 6.0, p2 = 8.0, p3 = 10.0;
        double media = (p1 * 1 + p2 * 2 + p3 * 2) / 5.0;
        Console.WriteLine($"Media: {media:F2}");
    }
}`,
    instructions: 'Calcule a média ponderada e imprima: Media: 8.40',
    hints: ['(p1 * 1 + p2 * 2 + p3 * 2) / 5.0'],
    testCases: [
      { id: 'cs5-1', description: 'Deve imprimir Media: 8.40', expectedOutputSnippet: 'Media: 8.40' },
    ],
  },
  {
    id: 'cs-6',
    title: '6. Condicionais if / else if / else',
    trackId: 'csharp',
    category: 'Controle de Fluxo',
    description: 'Implemente regras de classificação com operadores relacionais e lógicos.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Decisão Lógica em C#

#### Habilidades
- Combinar expressões booleanas com \`&&\`, \`||\` e \`!\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        int idade = 20;
        bool temConvite = true;
        // Se idade >= 18 && temConvite -> "Entrada Liberada", senao "Entrada Negada"
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int idade = 20;
        bool temConvite = true;
        if (idade >= 18 && temConvite) {
            Console.WriteLine("Entrada Liberada");
        } else {
            Console.WriteLine("Entrada Negada");
        }
    }
}`,
    instructions: 'Valide idade >= 18 e temConvite para imprimir: Entrada Liberada',
    hints: ['if (idade >= 18 && temConvite) ...'],
    testCases: [
      { id: 'cs6-1', description: 'Deve imprimir Entrada Liberada', expectedOutputSnippet: 'Entrada Liberada' },
    ],
  },
  {
    id: 'cs-7',
    title: '7. switch / case com Strings em C#',
    trackId: 'csharp',
    category: 'Controle de Fluxo',
    description: 'Use switch diretamente com strings — um recurso muito prático do C#!',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### switch Poderoso em C#

#### Habilidades
- Diferente de C e C++ (que aceitam apenas inteiros/char no \`switch\`), C# permite usar \`string\` diretamente no \`switch\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        string plano = "pro";
        // "free" -> "R$ 0", "pro" -> "R$ 49", "team" -> "R$ 129", default -> "Invalido"
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        string plano = "pro";
        switch (plano) {
            case "free":
                Console.WriteLine("R$ 0");
                break;
            case "pro":
                Console.WriteLine("R$ 49");
                break;
            case "team":
                Console.WriteLine("R$ 129");
                break;
            default:
                Console.WriteLine("Invalido");
                break;
        }
    }
}`,
    instructions: 'Use switch com a string plano ("pro") para imprimir: R$ 49',
    hints: ['Inclua break ao final de cada case (incluindo default).'],
    testCases: [
      { id: 'cs7-1', description: 'Deve usar switch', validator: (code) => ({ passed: /\bswitch\s*\(/.test(code), message: 'Utilize switch.' }) },
      { id: 'cs7-2', description: 'Deve imprimir R$ 49', expectedOutputSnippet: 'R$ 49' },
    ],
  },
  {
    id: 'cs-8',
    title: '8. Folha de Pagamento em C#',
    trackId: 'csharp',
    category: 'Prática Guiada',
    description: 'Calcule descontos de salário com formatação monetária.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 9,
    theory: `### Aplicação Prática da Apostila

#### Habilidades
- Calcular desconto progressivo sobre salário bruto e formatar o líquido com \`:F2\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        double bruto = 4500.0;
        // Se bruto > 4000 -> desconto 15%, senao 10%
        // Imprima: Liquido: R$ 3825.00
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        double bruto = 4500.0;
        double desconto = bruto > 4000.0 ? 0.15 : 0.10;
        double liquido = bruto * (1.0 - desconto);
        Console.WriteLine($"Liquido: R$ {liquido:F2}");
    }
}`,
    instructions: 'Aplique 15% de desconto para bruto = 4500.0 e imprima: Liquido: R$ 3825.00',
    hints: ['4500 * 0.85 = 3825.00'],
    testCases: [
      { id: 'cs8-1', description: 'Deve imprimir Liquido: R$ 3825.00', expectedOutputSnippet: 'Liquido: R$ 3825.00' },
    ],
  },
  {
    id: 'cs-9',
    title: '9. Laço for e Tabuada em C#',
    trackId: 'csharp',
    category: 'Laços de Repetição',
    description: 'Gere a tabuada do 8 combinando for e string interpolada.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Repetição Contada com for

#### Habilidades
- Escrever laços \`for (int i = 1; i <= 5; i++)\` exibindo cálculos com \`$"..."\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        int n = 8;
        // Imprima de 8 x 1 = 8 ate 8 x 5 = 40
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int n = 8;
        for (int i = 1; i <= 5; i++) {
            Console.WriteLine($"{n} x {i} = {n * i}");
        }
    }
}`,
    instructions: 'Imprima a tabuada do 8 de 1 a 5 usando for e interpolação.',
    hints: ['Console.WriteLine($"{n} x {i} = {n * i}");'],
    testCases: [
      { id: 'cs9-1', description: 'Deve conter 8 x 1 = 8', expectedOutputSnippet: '8 x 1 = 8' },
      { id: 'cs9-2', description: 'Deve conter 8 x 5 = 40', expectedOutputSnippet: '8 x 5 = 40' },
    ],
  },
  {
    id: 'cs-10',
    title: '10. while, do-while, break e continue',
    trackId: 'csharp',
    category: 'Laços de Repetição',
    description: 'Controle fluxos de repetição com condições dinâmicas.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Controle de Ciclos em C#

#### Habilidades
- Usar \`while\` com \`continue\` para filtrar iterações indesejadas.`,
    initialCode: `using System;

class Program {
    static void Main() {
        int i = 0;
        int soma = 0;
        // Percorra i de 1 a 6 com while, pule o 3 com continue e some os demais
        // Imprima: Soma: 18
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int i = 0;
        int soma = 0;
        while (i < 6) {
            i++;
            if (i == 3) continue;
            soma += i;
        }
        Console.WriteLine($"Soma: {soma}");
    }
}`,
    instructions: 'Some de 1 a 6 pulando o 3 (1+2+4+5+6 = 18) e imprima: Soma: 18',
    hints: ['Incremente i antes do if (i == 3) continue; para evitar loop infinito!'],
    testCases: [
      { id: 'cs10-1', description: 'Deve imprimir Soma: 18', expectedOutputSnippet: 'Soma: 18' },
    ],
  },
  {
    id: 'cs-11',
    title: '11. Arrays e Laço foreach',
    trackId: 'csharp',
    category: 'Arrays & Coleções',
    description: 'Declare vetores tipados e itere com foreach.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Vetores e foreach no .NET

#### Habilidades
- Declarar arrays como \`int[] valores = { 10, 20, 30 };\`.
- Percorrer facilmente com \`foreach (var item in valores)\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        int[] pontos = { 15, 25, 40, 20 };
        int total = 0;
        // Use foreach para somar e imprimir: Total: 100
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int[] pontos = { 15, 25, 40, 20 };
        int total = 0;
        foreach (var p in pontos) {
            total += p;
        }
        Console.WriteLine($"Total: {total}");
    }
}`,
    instructions: 'Percorra pontos com foreach e imprima: Total: 100',
    hints: ['foreach (var p in pontos) total += p;'],
    testCases: [
      { id: 'cs11-1', description: 'Deve usar foreach', validator: (code) => ({ passed: /\bforeach\b/.test(code), message: 'Utilize foreach.' }) },
      { id: 'cs11-2', description: 'Deve imprimir Total: 100', expectedOutputSnippet: 'Total: 100' },
    ],
  },
  {
    id: 'cs-12',
    title: '12. Coleção Dinâmica List<T>',
    trackId: 'csharp',
    category: 'Arrays & Coleções',
    description: 'Adicione, remova e consulte elementos usando List<string>.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 9,
    theory: `### Listas Genéricas em C#

#### Habilidades
- Importar \`System.Collections.Generic\`.
- Usar \`.Add()\`, \`.Remove()\` e a propriedade \`.Count\`.`,
    initialCode: `using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        List<string> tarefas = new List<string> { "Estudar C#" };
        // Adicione "Praticar LINQ" e "Fazer Projeto"
        // Imprima: Qtd: 3
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        List<string> tarefas = new List<string> { "Estudar C#" };
        tarefas.Add("Praticar LINQ");
        tarefas.Add("Fazer Projeto");
        Console.WriteLine($"Qtd: {tarefas.Count}");
    }
}`,
    instructions: 'Adicione dois itens na List tarefas e imprima: Qtd: 3',
    hints: ['Use tarefas.Add(...) e tarefas.Count.'],
    testCases: [
      { id: 'cs12-1', description: 'Deve usar .Add', validator: (code) => ({ passed: code.includes('.Add('), message: 'Use o método .Add().' }) },
      { id: 'cs12-2', description: 'Deve imprimir Qtd: 3', expectedOutputSnippet: 'Qtd: 3' },
    ],
  },
  {
    id: 'cs-13',
    title: '13. Matrizes 2D (int[,]) em C#',
    trackId: 'csharp',
    category: 'Arrays & Coleções',
    description: 'Trabalhe com matrizes retangulares usando a sintaxe [linha, coluna].',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Matrizes Nativas com Vírgula

#### Habilidades
- Em C#, matrizes retangulares usam \`int[,] mat\` e acesso \`mat[i, j]\`, com \`GetLength(0)\` para linhas e \`GetLength(1)\` para colunas.`,
    initialCode: `using System;

class Program {
    static void Main() {
        int[,] mat = {
            { 5, 10 },
            { 15, 20 }
        };
        // Some todos os elementos e imprima: Soma: 50
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int[,] mat = {
            { 5, 10 },
            { 15, 20 }
        };
        int soma = 0;
        for (int i = 0; i < mat.GetLength(0); i++) {
            for (int j = 0; j < mat.GetLength(1); j++) {
                soma += mat[i, j];
            }
        }
        Console.WriteLine($"Soma: {soma}");
    }
}`,
    instructions: 'Percorra a matriz 2x2 usando GetLength(0) e GetLength(1) e imprima: Soma: 50',
    hints: ['soma += mat[i, j];'],
    testCases: [
      { id: 'cs13-1', description: 'Deve imprimir Soma: 50', expectedOutputSnippet: 'Soma: 50' },
    ],
  },
  {
    id: 'cs-14',
    title: '14. Bubble Sort em C#',
    trackId: 'csharp',
    category: 'Algoritmos',
    description: 'Ordene um array em C# usando trocas adjacentes.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Ordenação Clássica na Prática

#### Habilidades
- Consolidar o algoritmo Bubble Sort com arrays C# (\`v.Length\`).`,
    initialCode: `using System;

class Program {
    static void Main() {
        int[] v = { 30, 10, 40, 20 };
        // Ordene com Bubble Sort e imprima com string.Join(" ", v): 10 20 30 40
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int[] v = { 30, 10, 40, 20 };
        for (int i = 0; i < v.Length - 1; i++) {
            for (int j = 0; j < v.Length - 1 - i; j++) {
                if (v[j] > v[j + 1]) {
                    int tmp = v[j];
                    v[j] = v[j + 1];
                    v[j + 1] = tmp;
                }
            }
        }
        Console.WriteLine(string.Join(" ", v));
    }
}`,
    instructions: 'Ordene v com Bubble Sort e imprima: 10 20 30 40',
    hints: ['Use string.Join(" ", v) ao final para formatar o resultado.'],
    testCases: [
      { id: 'cs14-1', description: 'Deve imprimir 10 20 30 40', expectedOutputSnippet: '10 20 30 40' },
    ],
  },
  {
    id: 'cs-15',
    title: '15. Métodos Estáticos e Modularização',
    trackId: 'csharp',
    category: 'Modularização',
    description: 'Organize lógica reutilizável em métodos tipados dentro da classe.',
    difficulty: 'Iniciante',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Padrão PascalCase em Métodos C#

#### Habilidades
- Por convenção oficial da Microsoft, nomes de métodos em C# usam **PascalCase** (ex: \`CalcularMedia\`).`,
    initialCode: `using System;

class Program {
    static double CalcularMedia(double a, double b) {
        // Retorne a media
        return 0;
    }

    static void Main() {
        Console.WriteLine($"Media: {CalcularMedia(7.5, 9.5):F1}");
    }
}`,
    solutionCode: `using System;

class Program {
    static double CalcularMedia(double a, double b) {
        return (a + b) / 2.0;
    }

    static void Main() {
        Console.WriteLine($"Media: {CalcularMedia(7.5, 9.5):F1}");
    }
}`,
    instructions: 'Implemente CalcularMedia(a, b) para imprimir: Media: 8.5',
    hints: ['return (a + b) / 2.0;'],
    testCases: [
      { id: 'cs15-1', description: 'Deve imprimir Media: 8.5', expectedOutputSnippet: 'Media: 8.5' },
    ],
  },
  {
    id: 'cs-16',
    title: '16. Recursividade em C#: Fatorial',
    trackId: 'csharp',
    category: 'Algoritmos',
    description: 'Resolva o fatorial de forma recursiva com métodos estáticos.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Caso Base e Passo Recursivo

#### Habilidades
- Escrever \`Fatorial(int n)\` com condição de parada \`n <= 1\`.`,
    initialCode: `using System;

class Program {
    static int Fatorial(int n) {
        // Complete
        return 1;
    }

    static void Main() {
        Console.WriteLine($"6! = {Fatorial(6)}");
    }
}`,
    solutionCode: `using System;

class Program {
    static int Fatorial(int n) {
        if (n <= 1) return 1;
        return n * Fatorial(n - 1);
    }

    static void Main() {
        Console.WriteLine($"6! = {Fatorial(6)}");
    }
}`,
    instructions: 'Implemente Fatorial(6) para imprimir: 6! = 720',
    hints: ['if (n <= 1) return 1; return n * Fatorial(n - 1);'],
    testCases: [
      { id: 'cs16-1', description: 'Deve imprimir 6! = 720', expectedOutputSnippet: '6! = 720' },
    ],
  },
  {
    id: 'cs-17',
    title: '17. Classes e Objetos em C#',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Modele classes orientadas a objetos com construtores e métodos.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Programação Orientada a Objetos no .NET

#### Habilidades
- Criar uma classe com campos/propriedades e instanciá-la com \`new\`.`,
    initialCode: `using System;

class Cliente {
    public string Nome;
    public int Pontos;

    public void Exibir() {
        Console.WriteLine($"{Nome}: {Pontos} pts");
    }
}

class Program {
    static void Main() {
        // Instancie Cliente c = new Cliente(); defina Nome="Rafael", Pontos=120 e chame Exibir()
        
    }
}`,
    solutionCode: `using System;

class Cliente {
    public string Nome;
    public int Pontos;

    public void Exibir() {
        Console.WriteLine($"{Nome}: {Pontos} pts");
    }
}

class Program {
    static void Main() {
        Cliente c = new Cliente();
        c.Nome = "Rafael";
        c.Pontos = 120;
        c.Exibir();
    }
}`,
    instructions: 'Crie um Cliente com Nome = "Rafael" e Pontos = 120 e chame Exibir().',
    hints: ['Cliente c = new Cliente(); c.Nome = "Rafael"; c.Pontos = 120; c.Exibir();'],
    testCases: [
      { id: 'cs17-1', description: 'Deve imprimir Rafael: 120 pts', expectedOutputSnippet: 'Rafael: 120 pts' },
    ],
  },
  {
    id: 'cs-18',
    title: '18. Auto-Propriedades { get; set; }',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Substitua getters e setters verbosos por Properties nativas de C#.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 10,
    theory: `### O Recurso Mais Amado do C#

#### Habilidades
- Enquanto em Java e C++ escrevemos \`getNome()\` e \`setNome()\`, em C# usamos **Propriedades**: \`public string Nome { get; set; }\`.
- Use \`{ get; private set; }\` para permitir leitura pública e alteração apenas dentro da própria classe.`,
    initialCode: `using System;

class Produto {
    public string Nome { get; set; }
    public double Preco { get; private set; }

    public Produto(string nome, double preco) {
        Nome = nome;
        Preco = preco > 0 ? preco : 0;
    }
}

class Program {
    static void Main() {
        Produto p = new Produto("SSD 1TB", 399.90);
        // Imprima: SSD 1TB - R$ 399.90
        
    }
}`,
    solutionCode: `using System;

class Produto {
    public string Nome { get; set; }
    public double Preco { get; private set; }

    public Produto(string nome, double preco) {
        Nome = nome;
        Preco = preco > 0 ? preco : 0;
    }
}

class Program {
    static void Main() {
        Produto p = new Produto("SSD 1TB", 399.90);
        Console.WriteLine($"{p.Nome} - R$ {p.Preco:F2}");
    }
}`,
    instructions: 'Acesse as propriedades p.Nome e p.Preco e imprima: SSD 1TB - R$ 399.90',
    hints: ['Console.WriteLine($"{p.Nome} - R$ {p.Preco:F2}");'],
    testCases: [
      { id: 'cs18-1', description: 'Deve imprimir SSD 1TB - R$ 399.90', expectedOutputSnippet: 'SSD 1TB - R$ 399.90' },
    ],
  },
  {
    id: 'cs-19',
    title: '19. Encapsulamento: Conta Bancária Segura',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Proteja o saldo permitindo saques apenas com saldo suficiente.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 11,
    theory: `### Regras de Negócio no Objeto

#### Habilidades
- Impedir alteração externa direta com \`private set\`.
- Validar regras em \`Depositar\` e \`Sacar\`.`,
    initialCode: `using System;

class ContaBancaria {
    public string Titular { get; set; }
    public double Saldo { get; private set; }

    public ContaBancaria(string titular, double inicial) {
        Titular = titular;
        Saldo = inicial;
    }

    public bool Sacar(double valor) {
        // Implemente a validacao do saque
        return false;
    }
}

class Program {
    static void Main() {
        var conta = new ContaBancaria("Clara", 1000.0);
        bool ok1 = conta.Sacar(1500.0);
        bool ok2 = conta.Sacar(250.0);
        Console.WriteLine($"{ok1} {ok2} Saldo={conta.Saldo:F2}");
    }
}`,
    solutionCode: `using System;

class ContaBancaria {
    public string Titular { get; set; }
    public double Saldo { get; private set; }

    public ContaBancaria(string titular, double inicial) {
        Titular = titular;
        Saldo = inicial;
    }

    public bool Sacar(double valor) {
        if (valor > 0 && valor <= Saldo) {
            Saldo -= valor;
            return true;
        }
        return false;
    }
}

class Program {
    static void Main() {
        var conta = new ContaBancaria("Clara", 1000.0);
        bool ok1 = conta.Sacar(1500.0);
        bool ok2 = conta.Sacar(250.0);
        Console.WriteLine($"{ok1} {ok2} Saldo={conta.Saldo:F2}");
    }
}`,
    instructions: 'Implemente Sacar(valor) validando saldo para imprimir: False True Saldo=750.00',
    hints: ['Se valor > 0 && valor <= Saldo, subtraia valor de Saldo e retorne true.'],
    testCases: [
      { id: 'cs19-1', description: 'Deve imprimir False True Saldo=750.00', expectedOutputSnippet: 'False True Saldo=750.00' },
    ],
  },
  {
    id: 'cs-20',
    title: '20. Herança e Construtor : base(...)',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Crie hierarquias de classes com : e repasse parâmetros via base().',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Reaproveitamento com Herança em C#

#### Habilidades
- Herdar usando \`class Filho : Pai\`.
- Encaminhar parâmetros para o construtor da classe mãe usando \`: base(...)\`.`,
    initialCode: `using System;

class Pessoa {
    public string Nome { get; set; }
    public Pessoa(string nome) {
        Nome = nome;
    }
}

class Desenvolvedor : Pessoa {
    public string Linguagem { get; set; }
    // Crie o construtor Desenvolvedor(string nome, string lang) : base(nome)
}

class Program {
    static void Main() {
        var dev = new Desenvolvedor("Marcos", "C#");
        Console.WriteLine($"{dev.Nome} programa em {dev.Linguagem}");
    }
}`,
    solutionCode: `using System;

class Pessoa {
    public string Nome { get; set; }
    public Pessoa(string nome) {
        Nome = nome;
    }
}

class Desenvolvedor : Pessoa {
    public string Linguagem { get; set; }
    public Desenvolvedor(string nome, string lang) : base(nome) {
        Linguagem = lang;
    }
}

class Program {
    static void Main() {
        var dev = new Desenvolvedor("Marcos", "C#");
        Console.WriteLine($"{dev.Nome} programa em {dev.Linguagem}");
    }
}`,
    instructions: 'Crie o construtor de Desenvolvedor chamando : base(nome) para imprimir: Marcos programa em C#',
    hints: ['public Desenvolvedor(string nome, string lang) : base(nome) { Linguagem = lang; }'],
    testCases: [
      { id: 'cs20-1', description: 'Deve usar : base(nome)', validator: (code) => ({ passed: code.includes('base('), message: 'Use : base(nome) no construtor.' }) },
      { id: 'cs20-2', description: 'Deve imprimir Marcos programa em C#', expectedOutputSnippet: 'Marcos programa em C#' },
    ],
  },
  {
    id: 'cs-21',
    title: '21. Polimorfismo com virtual e override',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Especialize comportamentos em subclasses com segurança de compilação.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Sobrescrita Explícita em C#

#### Habilidades
- Em C#, um método só pode ser sobrescrito se estiver marcado como \`virtual\` na classe base e \`override\` na derivada.`,
    initialCode: `using System;

class Notificacao {
    public virtual void Enviar() {
        Console.WriteLine("Notificacao padrao");
    }
}

class EmailNotificacao : Notificacao {
    // Sobrescreva Enviar() com override imprimindo: Email enviado!
}

class Program {
    static void Main() {
        EmailNotificacao n = new EmailNotificacao();
        n.Enviar();
    }
}`,
    solutionCode: `using System;

class Notificacao {
    public virtual void Enviar() {
        Console.WriteLine("Notificacao padrao");
    }
}

class EmailNotificacao : Notificacao {
    public override void Enviar() {
        Console.WriteLine("Email enviado!");
    }
}

class Program {
    static void Main() {
        EmailNotificacao n = new EmailNotificacao();
        n.Enviar();
    }
}`,
    instructions: 'Implemente public override void Enviar() imprimindo: Email enviado!',
    hints: ['public override void Enviar() { Console.WriteLine("Email enviado!"); }'],
    testCases: [
      { id: 'cs21-1', description: 'Deve usar override', validator: (code) => ({ passed: code.includes('override'), message: 'Use override.' }) },
      { id: 'cs21-2', description: 'Deve imprimir Email enviado!', expectedOutputSnippet: 'Email enviado!' },
    ],
  },
  {
    id: 'cs-22',
    title: '22. Interfaces (Contratos em C#)',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Defina contratos desacoplados usando a convenção I-Nome.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Contratos de Arquitetura

#### Habilidades
- Definir \`interface IPagamento\` e implementá-la em uma classe concreta.`,
    initialCode: `using System;

interface IPagamento {
    void Pagar(double valor);
}

class PixPagamento : IPagamento {
    // Implemente Pagar(double valor) imprimindo: Pix de R$ {valor:F2}
}

class Program {
    static void Main() {
        PixPagamento pix = new PixPagamento();
        pix.Pagar(89.90);
    }
}`,
    solutionCode: `using System;

interface IPagamento {
    void Pagar(double valor);
}

class PixPagamento : IPagamento {
    public void Pagar(double valor) {
        Console.WriteLine($"Pix de R$ {valor:F2}");
    }
}

class Program {
    static void Main() {
        PixPagamento pix = new PixPagamento();
        pix.Pagar(89.90);
    }
}`,
    instructions: 'Implemente o método Pagar na classe PixPagamento imprimindo: Pix de R$ 89.90',
    hints: ['public void Pagar(double valor) { Console.WriteLine($"Pix de R$ {valor:F2}"); }'],
    testCases: [
      { id: 'cs22-1', description: 'Deve imprimir Pix de R$ 89.90', expectedOutputSnippet: 'Pix de R$ 89.90' },
    ],
  },
  {
    id: 'cs-23',
    title: '23. Introdução ao LINQ: Where e Count',
    trackId: 'csharp',
    category: 'LINQ & Funcional',
    description: 'Filtre coleções de forma declarativa usando expressões lambda.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 10,
    theory: `### Language Integrated Query (LINQ)

#### Habilidades
- Importar \`System.Linq\`.
- Filtrar coleções com \`.Where(x => condicao)\` sem precisar escrever laços manuais.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var notas = new List<double> { 5.0, 8.5, 9.0, 6.2, 7.8 };
        // Use .Where(n => n >= 7.0) e .Count para imprimir: Aprovados: 3
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var notas = new List<double> { 5.0, 8.5, 9.0, 6.2, 7.8 };
        var aprovados = notas.Where(n => n >= 7.0);
        Console.WriteLine($"Aprovados: {aprovados.Count}");
    }
}`,
    instructions: 'Filtre as notas >= 7.0 com LINQ .Where() e imprima: Aprovados: 3',
    hints: ['var aprovados = notas.Where(n => n >= 7.0);'],
    testCases: [
      { id: 'cs23-1', description: 'Deve usar .Where', validator: (code) => ({ passed: code.includes('.Where('), message: 'Use LINQ .Where().' }) },
      { id: 'cs23-2', description: 'Deve imprimir Aprovados: 3', expectedOutputSnippet: 'Aprovados: 3' },
    ],
  },
  {
    id: 'cs-24',
    title: '24. LINQ: Select, Sum e Average',
    trackId: 'csharp',
    category: 'LINQ & Funcional',
    description: 'Transforme e agregue dados em pipelines expressivos.',
    difficulty: 'Intermediário',
    xp: 55,
    estimatedMinutes: 10,
    theory: `### Transformação e Agregação

#### Habilidades
- Mapear valores com \`.Select(x => ...)\`.
- Somar com \`.Sum()\` e calcular média com \`.Average()\`.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var precos = new List<double> { 100.0, 200.0, 300.0 };
        // Aplique 10% de desconto com Select(p => p * 0.9) e some tudo com .Sum()
        // Imprima: Total Desconto: 540.00
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var precos = new List<double> { 100.0, 200.0, 300.0 };
        double total = precos.Select(p => p * 0.9).Sum();
        Console.WriteLine($"Total Desconto: {total:F2}");
    }
}`,
    instructions: 'Use Select e Sum para calcular o total com 10% de desconto: Total Desconto: 540.00',
    hints: ['precos.Select(p => p * 0.9).Sum()'],
    testCases: [
      { id: 'cs24-1', description: 'Deve usar .Select e .Sum', validator: (code) => ({ passed: code.includes('.Select(') && code.includes('.Sum('), message: 'Encadeie .Select() e .Sum().' }) },
      { id: 'cs24-2', description: 'Deve imprimir Total Desconto: 540.00', expectedOutputSnippet: 'Total Desconto: 540.00' },
    ],
  },
  {
    id: 'cs-25',
    title: '25. LINQ: OrderBy e FirstOrDefault',
    trackId: 'csharp',
    category: 'LINQ & Funcional',
    description: 'Ordene objetos complexos e recupere o primeiro item correspondente.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 11,
    theory: `### Consultas sobre Objetos

#### Habilidades
- Ordenar listas de objetos com \`.OrderBy(p => p.Preco)\` e \`.FirstOrDefault()\`.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Item {
    public string Nome { get; set; }
    public double Preco { get; set; }
    public Item(string n, double p) { Nome = n; Preco = p; }
}

class Program {
    static void Main() {
        var lista = new List<Item> {
            new Item("Teclado", 200),
            new Item("Cabo", 35),
            new Item("Mouse", 90)
        };
        // Encontre o item mais barato usando OrderBy(i => i.Preco).FirstOrDefault()
        // Imprima: Mais barato: Cabo
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Item {
    public string Nome { get; set; }
    public double Preco { get; set; }
    public Item(string n, double p) { Nome = n; Preco = p; }
}

class Program {
    static void Main() {
        var lista = new List<Item> {
            new Item("Teclado", 200),
            new Item("Cabo", 35),
            new Item("Mouse", 90)
        };
        var barato = lista.OrderBy(i => i.Preco).FirstOrDefault();
        Console.WriteLine($"Mais barato: {barato.Nome}");
    }
}`,
    instructions: 'Ordene por Preco usando OrderBy e pegue o primeiro com FirstOrDefault para imprimir: Mais barato: Cabo',
    hints: ['var barato = lista.OrderBy(i => i.Preco).FirstOrDefault();'],
    testCases: [
      { id: 'cs25-1', description: 'Deve imprimir Mais barato: Cabo', expectedOutputSnippet: 'Mais barato: Cabo' },
    ],
  },
  {
    id: 'cs-26',
    title: '26. Tratamento de Exceções (try / catch)',
    trackId: 'csharp',
    category: 'Robustez',
    description: 'Capture e trate erros em tempo de execução sem derrubar a aplicação.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Código Resiliente com try-catch

#### Habilidades
- Proteger trechos críticos com \`try { ... } catch (Exception ex) { ... }\`.
- Lançar erros de validação com \`throw new Exception("mensagem");\`.`,
    initialCode: `using System;

class Program {
    static void ValidarIdade(int idade) {
        if (idade < 0) throw new Exception("Idade invalida");
        Console.WriteLine("Idade OK");
    }

    static void Main() {
        // Chame ValidarIdade(-5) dentro de try/catch e imprima: Erro: {ex.Message}
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void ValidarIdade(int idade) {
        if (idade < 0) throw new Exception("Idade invalida");
        Console.WriteLine("Idade OK");
    }

    static void Main() {
        try {
            ValidarIdade(-5);
        } catch (Exception ex) {
            Console.WriteLine($"Erro: {ex.Message}");
        }
    }
}`,
    instructions: 'Capture a exceção de ValidarIdade(-5) em try/catch e imprima: Erro: Idade invalida',
    hints: ['catch (Exception ex) { Console.WriteLine($"Erro: {ex.Message}"); }'],
    testCases: [
      { id: 'cs26-1', description: 'Deve usar try/catch', validator: (code) => ({ passed: /\btry\b/.test(code) && /\bcatch\b/.test(code), message: 'Utilize bloco try / catch.' }) },
      { id: 'cs26-2', description: 'Deve imprimir Erro: Idade invalida', expectedOutputSnippet: 'Erro: Idade invalida' },
    ],
  },
  {
    id: 'cs-27',
    title: '27. Conversões int.Parse e string.IsNullOrEmpty',
    trackId: 'csharp',
    category: 'Robustez',
    description: 'Valide entradas textuais e converta números com segurança.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Validando Dados de Entrada

#### Habilidades
- Verificar strings vazias com \`string.IsNullOrEmpty(texto)\`.
- Converter texto numérico com \`int.Parse()\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        string entrada = "42";
        // Verifique se !string.IsNullOrEmpty(entrada), converta com int.Parse e some 8
        // Imprima: Resultado: 50
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        string entrada = "42";
        if (!string.IsNullOrEmpty(entrada)) {
            int numero = int.Parse(entrada);
            Console.WriteLine($"Resultado: {numero + 8}");
        }
    }
}`,
    instructions: 'Valide entrada com string.IsNullOrEmpty, converta com int.Parse e imprima: Resultado: 50',
    hints: ['int numero = int.Parse(entrada);'],
    testCases: [
      { id: 'cs27-1', description: 'Deve imprimir Resultado: 50', expectedOutputSnippet: 'Resultado: 50' },
    ],
  },
  {
    id: 'cs-28',
    title: '28. Caixa Eletrônico em C#',
    trackId: 'csharp',
    category: 'Prática Guiada',
    description: 'Calcule a decomposição de cédulas para um saque bancário.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Lógica de Cédulas no .NET

#### Habilidades
- Aplicar divisão inteira e resto \`%\` para notas de 100, 50 e 20.`,
    initialCode: `using System;

class Program {
    static void Main() {
        int valor = 370;
        // Decomponha em notas de 100, 50 e 20
        // Imprima: 100:3 | 50:1 | 20:1
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int valor = 370;
        int n100 = (int)(valor / 100);
        valor %= 100;
        int n50 = (int)(valor / 50);
        valor %= 50;
        int n20 = (int)(valor / 20);
        Console.WriteLine($"100:{n100} | 50:{n50} | 20:{n20}");
    }
}`,
    instructions: 'Decomponha R$ 370 em cédulas de 100, 50 e 20 imprimindo: 100:3 | 50:1 | 20:1',
    hints: ['370 = 3*100 + 1*50 + 1*20'],
    testCases: [
      { id: 'cs28-1', description: 'Deve imprimir 100:3 | 50:1 | 20:1', expectedOutputSnippet: '100:3 | 50:1 | 20:1' },
    ],
  },
  {
    id: 'cs-29',
    title: '29. Maior, Menor e Média com LINQ',
    trackId: 'csharp',
    category: 'LINQ & Funcional',
    description: 'Extraia estatísticas completas de uma lista numérica em poucas linhas.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 10,
    theory: `### Produtividade Analítica

#### Habilidades
- Combinar \`.OrderBy(x => x)\`, \`.FirstOrDefault()\` e \`.Average()\`.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var valores = new List<double> { 20, 10, 40, 30 };
        // Imprima Media: 25.00 usando valores.Average()
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var valores = new List<double> { 20, 10, 40, 30 };
        double media = valores.Average();
        Console.WriteLine($"Media: {media:F2}");
    }
}`,
    instructions: 'Calcule a média usando valores.Average() e imprima: Media: 25.00',
    hints: ['double media = valores.Average();'],
    testCases: [
      { id: 'cs29-1', description: 'Deve imprimir Media: 25.00', expectedOutputSnippet: 'Media: 25.00' },
    ],
  },
  {
    id: 'cs-30',
    title: '30. Top-Level Statements (C# Moderno)',
    trackId: 'csharp',
    category: 'Fundamentos',
    description: 'Escreva scripts diretos e limpos usando instruções de nível superior do C# 9+.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 7,
    theory: `### C# Moderno sem Boilerplate

#### Habilidades
- A partir do C# 9, você não precisa escrever \`class Program { static void Main() ... }\` para scripts simples — basta escrever as instruções diretamente no arquivo!`,
    initialCode: `using System;

// Escreva diretamente sem class Program:
// Declare string nome = "DualDev"; e imprima: Script moderno em DualDev!
`,
    solutionCode: `using System;

string nome = "DualDev";
Console.WriteLine($"Script moderno em {nome}!");`,
    instructions: 'Use instruções de nível superior (top-level statements) para imprimir: Script moderno em DualDev!',
    hints: ['Declare string nome = "DualDev"; e chame Console.WriteLine diretamente.'],
    testCases: [
      { id: 'cs30-1', description: 'Deve imprimir Script moderno em DualDev!', expectedOutputSnippet: 'Script moderno em DualDev!' },
    ],
  },
  {
    id: 'cs-31',
    title: '31. Busca Linear e Retorno Antecipado',
    trackId: 'csharp',
    category: 'Algoritmos',
    description: 'Localize códigos em coleções com métodos tipados.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Retorno Imediato (Early Return)

#### Habilidades
- Interromper uma busca retornando o índice assim que encontrar o elemento.`,
    initialCode: `using System;

class Program {
    static int Buscar(int[] codigos, int alvo) {
        // Retorne o indice do alvo ou -1
        return -1;
    }

    static void Main() {
        int[] ids = { 10, 25, 42, 77, 90 };
        Console.WriteLine($"Pos: {Buscar(ids, 77)}");
    }
}`,
    solutionCode: `using System;

class Program {
    static int Buscar(int[] codigos, int alvo) {
        for (int i = 0; i < codigos.Length; i++) {
            if (codigos[i] == alvo) return i;
        }
        return -1;
    }

    static void Main() {
        int[] ids = { 10, 25, 42, 77, 90 };
        Console.WriteLine($"Pos: {Buscar(ids, 77)}");
    }
}`,
    instructions: 'Complete Buscar() para encontrar 77 e imprimir: Pos: 3',
    hints: ['for (int i = 0; i < codigos.Length; i++) if (codigos[i] == alvo) return i;'],
    testCases: [
      { id: 'cs31-1', description: 'Deve imprimir Pos: 3', expectedOutputSnippet: 'Pos: 3' },
    ],
  },
  {
    id: 'cs-32',
    title: '32. Validação de Número Primo em C#',
    trackId: 'csharp',
    category: 'Algoritmos',
    description: 'Crie um método booleano para testar primalidade.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 10,
    theory: `### Métodos Booleanos Expressivos

#### Habilidades
- Nomear funções booleanas com prefixo claro (\`EhPrimo\`) retornando \`bool\`.`,
    initialCode: `using System;

class Program {
    static bool EhPrimo(int n) {
        if (n < 2) return false;
        // Teste divisores ate i * i <= n
        return true;
    }

    static void Main() {
        Console.WriteLine($"{EhPrimo(13)} | {EhPrimo(15)}");
    }
}`,
    solutionCode: `using System;

class Program {
    static bool EhPrimo(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    static void Main() {
        Console.WriteLine($"{EhPrimo(13)} | {EhPrimo(15)}");
    }
}`,
    instructions: 'Complete EhPrimo(n) para imprimir: True | False',
    hints: ['Se n % i == 0, retorne false.'],
    testCases: [
      { id: 'cs32-1', description: 'Deve imprimir True | False', expectedOutputSnippet: 'True | False' },
    ],
  },
  {
    id: 'cs-33',
    title: '33. Composição de Objetos: Pedido e Itens',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Relacione duas classes onde um Pedido possui uma List<ItemPedido>.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Modelagem UML na Prática (Apostila 06)

#### Habilidades
- Implementar associação **1 para N** usando \`List<ItemPedido>\` dentro de \`Pedido\`.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class ItemPedido {
    public string Produto { get; set; }
    public double Valor { get; set; }
    public ItemPedido(string p, double v) { Produto = p; Valor = v; }
}

class Pedido {
    public List<ItemPedido> Itens { get; set; }
    public Pedido() { Itens = new List<ItemPedido>(); }
    public double Total() {
        // Retorne a soma de Valor dos itens usando Sum(i => i.Valor)
        return 0;
    }
}

class Program {
    static void Main() {
        var ped = new Pedido();
        ped.Itens.Add(new ItemPedido("Curso C#", 199.0));
        ped.Itens.Add(new ItemPedido("Ebook POO", 51.0));
        Console.WriteLine($"Total Pedido: R$ {ped.Total():F2}");
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class ItemPedido {
    public string Produto { get; set; }
    public double Valor { get; set; }
    public ItemPedido(string p, double v) { Produto = p; Valor = v; }
}

class Pedido {
    public List<ItemPedido> Itens { get; set; }
    public Pedido() { Itens = new List<ItemPedido>(); }
    public double Total() {
        return Itens.Sum(i => i.Valor);
    }
}

class Program {
    static void Main() {
        var ped = new Pedido();
        ped.Itens.Add(new ItemPedido("Curso C#", 199.0));
        ped.Itens.Add(new ItemPedido("Ebook POO", 51.0));
        Console.WriteLine($"Total Pedido: R$ {ped.Total():F2}");
    }
}`,
    instructions: 'Complete o método Total() somando i.Valor para imprimir: Total Pedido: R$ 250.00',
    hints: ['return Itens.Sum(i => i.Valor);'],
    testCases: [
      { id: 'cs33-1', description: 'Deve imprimir Total Pedido: R$ 250.00', expectedOutputSnippet: 'Total Pedido: R$ 250.00' },
    ],
  },
  {
    id: 'cs-34',
    title: '34. Diagonal Principal em Matriz C#',
    trackId: 'csharp',
    category: 'Arrays & Coleções',
    description: 'Some a diagonal principal de uma matriz quadrada usando int[,].',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Índices Iguais na Matriz C#

#### Habilidades
- Percorrer \`mat[i, i]\` com \`mat.GetLength(0)\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        int[,] m = {
            { 10, 1, 2 },
            { 3, 20, 4 },
            { 5, 6, 30 }
        };
        // Calcule a soma da diagonal principal e imprima: Diagonal: 60
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        int[,] m = {
            { 10, 1, 2 },
            { 3, 20, 4 },
            { 5, 6, 30 }
        };
        int soma = 0;
        for (int i = 0; i < m.GetLength(0); i++) {
            soma += m[i, i];
        }
        Console.WriteLine($"Diagonal: {soma}");
    }
}`,
    instructions: 'Some m[i, i] na matriz 3x3 para imprimir: Diagonal: 60',
    hints: ['soma += m[i, i];'],
    testCases: [
      { id: 'cs34-1', description: 'Deve imprimir Diagonal: 60', expectedOutputSnippet: 'Diagonal: 60' },
    ],
  },
  {
    id: 'cs-35',
    title: '35. Fibonacci Recursivo em C#',
    trackId: 'csharp',
    category: 'Algoritmos',
    description: 'Calcule termos da sequência de Fibonacci com método estático.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 10,
    theory: `### Recursão Clássica no .NET

#### Habilidades
- Definir \`Fib(0) = 0\`, \`Fib(1) = 1\` e \`Fib(n) = Fib(n-1) + Fib(n-2)\`.`,
    initialCode: `using System;

class Program {
    static int Fib(int n) {
        // Complete
        return 0;
    }

    static void Main() {
        Console.WriteLine($"Fib(8) = {Fib(8)}");
    }
}`,
    solutionCode: `using System;

class Program {
    static int Fib(int n) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        return Fib(n - 1) + Fib(n - 2);
    }

    static void Main() {
        Console.WriteLine($"Fib(8) = {Fib(8)}");
    }
}`,
    instructions: 'Complete Fib(8) para imprimir: Fib(8) = 21',
    hints: ['if (n <= 1) return n; return Fib(n - 1) + Fib(n - 2);'],
    testCases: [
      { id: 'cs35-1', description: 'Deve imprimir Fib(8) = 21', expectedOutputSnippet: 'Fib(8) = 21' },
    ],
  },
  {
    id: 'cs-36',
    title: '36. Métodos de Matemática (.NET Math)',
    trackId: 'csharp',
    category: 'Fundamentos',
    description: 'Calcule hipotenusa e arredondamentos usando System.Math.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Biblioteca Matemática PascalCase

#### Habilidades
- Em C#, os métodos matemáticos usam maiúscula inicial: \`Math.Sqrt\`, \`Math.Pow\`, \`Math.Abs\`, \`Math.Round\`.`,
    initialCode: `using System;

class Program {
    static void Main() {
        double a = 3.0, b = 4.0;
        // Calcule a hipotenusa = Math.Sqrt(Math.Pow(a, 2) + Math.Pow(b, 2))
        // Imprima: Hipotenusa: 5.00
        
    }
}`,
    solutionCode: `using System;

class Program {
    static void Main() {
        double a = 3.0, b = 4.0;
        double h = Math.Sqrt(Math.Pow(a, 2) + Math.Pow(b, 2));
        Console.WriteLine($"Hipotenusa: {h:F2}");
    }
}`,
    instructions: 'Use Math.Sqrt e Math.Pow para calcular e imprimir: Hipotenusa: 5.00',
    hints: ['double h = Math.Sqrt(Math.Pow(a, 2) + Math.Pow(b, 2));'],
    testCases: [
      { id: 'cs36-1', description: 'Deve imprimir Hipotenusa: 5.00', expectedOutputSnippet: 'Hipotenusa: 5.00' },
    ],
  },
  {
    id: 'cs-37',
    title: '37. Filtragem de Catálogo com LINQ e Objetos',
    trackId: 'csharp',
    category: 'LINQ & Funcional',
    description: 'Filtre produtos em estoque e some seu valor total usando LINQ.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Consultas Empresariais em Memória

#### Habilidades
- Encadear \`.Where(p => p.EmEstoque)\` com \`.Sum(p => p.Preco)\`.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class ProdutoItem {
    public string Nome { get; set; }
    public double Preco { get; set; }
    public bool EmEstoque { get; set; }
    public ProdutoItem(string n, double p, bool e) { Nome = n; Preco = p; EmEstoque = e; }
}

class Program {
    static void Main() {
        var catalogo = new List<ProdutoItem> {
            new ProdutoItem("Notebook", 3500, true),
            new ProdutoItem("Webcam", 300, false),
            new ProdutoItem("Monitor", 1200, true)
        };
        // Calcule a soma dos produtos com EmEstoque == true
        // Imprima: Disponivel: R$ 4700.00
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class ProdutoItem {
    public string Nome { get; set; }
    public double Preco { get; set; }
    public bool EmEstoque { get; set; }
    public ProdutoItem(string n, double p, bool e) { Nome = n; Preco = p; EmEstoque = e; }
}

class Program {
    static void Main() {
        var catalogo = new List<ProdutoItem> {
            new ProdutoItem("Notebook", 3500, true),
            new ProdutoItem("Webcam", 300, false),
            new ProdutoItem("Monitor", 1200, true)
        };
        double soma = catalogo.Where(p => p.EmEstoque).Sum(p => p.Preco);
        Console.WriteLine($"Disponivel: R$ {soma:F2}");
    }
}`,
    instructions: 'Use Where e Sum para calcular o total disponível em estoque: Disponivel: R$ 4700.00',
    hints: ['catalogo.Where(p => p.EmEstoque).Sum(p => p.Preco)'],
    testCases: [
      { id: 'cs37-1', description: 'Deve imprimir Disponivel: R$ 4700.00', expectedOutputSnippet: 'Disponivel: R$ 4700.00' },
    ],
  },
  {
    id: 'cs-38',
    title: '38. Ordenação Decrescente com OrderByDescending',
    trackId: 'csharp',
    category: 'LINQ & Funcional',
    description: 'Construa rankings do maior para o menor usando LINQ.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Rankings Expressivos

#### Habilidades
- Utilizar \`.OrderByDescending(j => j.Pontos)\` para montar placares rapidamente.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Jogador {
    public string Nome { get; set; }
    public int Pontos { get; set; }
    public Jogador(string n, int p) { Nome = n; Pontos = p; }
}

class Program {
    static void Main() {
        var ranking = new List<Jogador> {
            new Jogador("Leo", 400),
            new Jogador("Bia", 950),
            new Jogador("Caio", 700)
        };
        // Ordene decrescente e pegue o lider com FirstOrDefault()
        // Imprima: Lider: Bia (950)
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Jogador {
    public string Nome { get; set; }
    public int Pontos { get; set; }
    public Jogador(string n, int p) { Nome = n; Pontos = p; }
}

class Program {
    static void Main() {
        var ranking = new List<Jogador> {
            new Jogador("Leo", 400),
            new Jogador("Bia", 950),
            new Jogador("Caio", 700)
        };
        var lider = ranking.OrderByDescending(j => j.Pontos).FirstOrDefault();
        Console.WriteLine($"Lider: {lider.Nome} ({lider.Pontos})");
    }
}`,
    instructions: 'Use OrderByDescending e FirstOrDefault para imprimir: Lider: Bia (950)',
    hints: ['ranking.OrderByDescending(j => j.Pontos).FirstOrDefault()'],
    testCases: [
      { id: 'cs38-1', description: 'Deve imprimir Lider: Bia (950)', expectedOutputSnippet: 'Lider: Bia (950)' },
    ],
  },
  {
    id: 'cs-39',
    title: '39. Polimorfismo em Lista Heterogênea',
    trackId: 'csharp',
    category: 'POO em C#',
    description: 'Armazene subclasses diferentes na mesma List<Forma> e calcule áreas.',
    difficulty: 'Avançado',
    xp: 65,
    estimatedMinutes: 13,
    theory: `### O Poder Real do Polimorfismo

#### Habilidades
- Percorrer uma coleção do tipo base invocando o método \`CalcularArea()\` específico de cada subclasse.`,
    initialCode: `using System;
using System.Collections.Generic;

class Forma {
    public virtual double CalcularArea() { return 0; }
}

class Quadrado : Forma {
    public double Lado { get; set; }
    public Quadrado(double l) { Lado = l; }
    public override double CalcularArea() { return Lado * Lado; }
}

class Retangulo : Forma {
    public double L { get; set; }
    public double A { get; set; }
    public Retangulo(double l, double a) { L = l; A = a; }
    public override double CalcularArea() { return L * A; }
}

class Program {
    static void Main() {
        var formas = new List<Forma> {
            new Quadrado(5),
            new Retangulo(4, 6)
        };
        // Some todas as areas e imprima: Area Total: 49
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Forma {
    public virtual double CalcularArea() { return 0; }
}

class Quadrado : Forma {
    public double Lado { get; set; }
    public Quadrado(double l) { Lado = l; }
    public override double CalcularArea() { return Lado * Lado; }
}

class Retangulo : Forma {
    public double L { get; set; }
    public double A { get; set; }
    public Retangulo(double l, double a) { L = l; A = a; }
    public override double CalcularArea() { return L * A; }
}

class Program {
    static void Main() {
        var formas = new List<Forma> {
            new Quadrado(5),
            new Retangulo(4, 6)
        };
        double total = 0;
        foreach (var f in formas) {
            total += f.CalcularArea();
        }
        Console.WriteLine($"Area Total: {total}");
    }
}`,
    instructions: 'Percorra formas somando f.CalcularArea() para imprimir: Area Total: 49',
    hints: ['foreach (var f in formas) total += f.CalcularArea();'],
    testCases: [
      { id: 'cs39-1', description: 'Deve imprimir Area Total: 49', expectedOutputSnippet: 'Area Total: 49' },
    ],
  },
  {
    id: 'cs-40',
    title: '40. Projeto Final C#: Mini-Sistema de RH',
    trackId: 'csharp',
    category: 'Projeto Final',
    description: 'Integre POO, Propriedades, Herança, LINQ e Try/Catch em C#.',
    difficulty: 'Avançado',
    xp: 70,
    estimatedMinutes: 15,
    theory: `### Consolidação da Trilha C#

#### Habilidades
- Integrar classes, propriedades \`{ get; set; }\`, \`List<T>\` e \`LINQ\` para gerar uma folha consolidada.`,
    initialCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Colaborador {
    public string Nome { get; set; }
    public double Salario { get; set; }
    public Colaborador(string n, double s) { Nome = n; Salario = s; }
}

class Program {
    static void Main() {
        var equipe = new List<Colaborador> {
            new Colaborador("Ana", 4000),
            new Colaborador("Bruno", 6000),
            new Colaborador("Carla", 5000)
        };
        // Calcule a folha total e a media salarial usando LINQ
        // Imprima: Folha: R$ 15000.00 | Media: R$ 5000.00
        
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Colaborador {
    public string Nome { get; set; }
    public double Salario { get; set; }
    public Colaborador(string n, double s) { Nome = n; Salario = s; }
}

class Program {
    static void Main() {
        var equipe = new List<Colaborador> {
            new Colaborador("Ana", 4000),
            new Colaborador("Bruno", 6000),
            new Colaborador("Carla", 5000)
        };
        double folha = equipe.Sum(c => c.Salario);
        double media = equipe.Average(c => c.Salario);
        Console.WriteLine($"Folha: R$ {folha:F2} | Media: R$ {media:F2}");
    }
}`,
    instructions: 'Calcule folha (Sum) e media (Average) com LINQ imprimindo: Folha: R$ 15000.00 | Media: R$ 5000.00',
    hints: ['equipe.Sum(c => c.Salario) e equipe.Average(c => c.Salario)'],
    testCases: [
      { id: 'cs40-1', description: 'Deve imprimir Folha: R$ 15000.00 | Media: R$ 5000.00', expectedOutputSnippet: 'Folha: R$ 15000.00 | Media: R$ 5000.00' },
    ],
  },
];
