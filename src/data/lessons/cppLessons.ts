import { Lesson } from '../../types';

export const cppLessons: Lesson[] = [
  {
    id: 'cpp-1',
    title: '1. Olá, C++ & std::cout',
    trackId: 'cpp',
    category: 'Fundamentos',
    description: 'Conheça o fluxo de saída std::cout, endl e o namespace std.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 6,
    theory: `### C com Superpoderes

#### Habilidades
- Utilizar \`#include <iostream>\` e \`using namespace std;\`.
- Enviar texto para o console com o operador de inserção \`<<\` em \`cout\`.

Criada por Bjarne Stroustrup, **C++** mantém o desempenho nativo do C, mas substitui o \`printf\` por streams tipadas (\`cout\`) e adiciona Orientação a Objetos e Programação Genérica (STL).

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Olá, DualDev!" << endl;
    return 0;
}
\`\`\`

#### Boas Práticas & Resumo
- \`endl\` insere uma quebra de linha e descarrega o buffer de saída.`,
    initialCode: `#include <iostream>
using namespace std;

int main() {
    // Use cout para imprimir: Bem-vindo a C++!
    
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Bem-vindo a C++!" << endl;
    return 0;
}`,
    instructions: 'Use cout << ... << endl; para exibir: Bem-vindo a C++!',
    hints: ['cout << "Bem-vindo a C++!" << endl;'],
    testCases: [
      { id: 'cpp1-1', description: 'Deve usar cout', validator: (code) => ({ passed: /\bcout\s*<</.test(code), message: 'Utilize cout <<.' }) },
      { id: 'cpp1-2', description: 'Deve imprimir Bem-vindo a C++!', expectedOutputSnippet: 'Bem-vindo a C++!' },
    ],
  },
  {
    id: 'cpp-2',
    title: '2. Variáveis, bool e auto',
    trackId: 'cpp',
    category: 'Variáveis & Tipos',
    description: 'Explore tipos nativos de C++, booleanos reais e inferência com auto.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 6,
    theory: `### Tipagem Moderna em C++

#### Habilidades
- Usar \`bool\` (\`true\`/\`false\`) nativo, inexistente no C clássico.
- Utilizar \`auto\` para o compilador inferir o tipo a partir do valor inicial.

\`\`\`cpp
auto versao = 20;
bool ativo = true;
cout << boolalpha << ativo << endl;
\`\`\``,
    initialCode: `#include <iostream>
using namespace std;

int main() {
    auto ano = 2026;
    bool online = true;
    // Imprima usando boolalpha: Ano: 2026 | Online: true
    
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    auto ano = 2026;
    bool online = true;
    cout << boolalpha << "Ano: " << ano << " | Online: " << online << endl;
    return 0;
}`,
    instructions: 'Use cout com boolalpha para imprimir: Ano: 2026 | Online: true',
    hints: ['Inclua boolalpha antes de enviar online ao cout.'],
    testCases: [
      { id: 'cpp2-1', description: 'Deve imprimir Ano: 2026 | Online: true', expectedOutputSnippet: 'Ano: 2026 | Online: true' },
    ],
  },
  {
    id: 'cpp-3',
    title: '3. std::string (Adeus char[] manual!)',
    trackId: 'cpp',
    category: 'Strings',
    description: 'Manipule textos dinamicamente com std::string e seus métodos.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Strings Seguras com std::string

#### Habilidades
- Concatenar strings diretamente com \`+\`.
- Consultar o tamanho com \`.length()\` ou \`.size()\`.

Diferente de \`char nome[50]\` em C, \`std::string\` gerencia o tamanho automaticamente na memória.`,
    initialCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string nome = "DualDev";
    string trilha = "C++";
    // Concatene e imprima: DualDev - C++ (3)
    // onde 3 e trilha.length()
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string nome = "DualDev";
    string trilha = "C++";
    cout << nome << " - " << trilha << " (" << trilha.length() << ")" << endl;
    return 0;
}`,
    instructions: 'Exiba nome, trilha e trilha.length() no formato: DualDev - C++ (3)',
    hints: ['Use trilha.length() dentro do encadeamento do cout.'],
    testCases: [
      { id: 'cpp3-1', description: 'Deve imprimir DualDev - C++ (3)', expectedOutputSnippet: 'DualDev - C++ (3)' },
    ],
  },
  {
    id: 'cpp-4',
    title: '4. Precisão Decimal com fixed e setprecision',
    trackId: 'cpp',
    category: 'Variáveis & Tipos',
    description: 'Formate números decimais em std::cout usando <iomanip>.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Formatando Valores em Streams

#### Habilidades
- Aplicar \`fixed << setprecision(2)\` para fixar duas casas decimais em \`cout\`.`,
    initialCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double peso = 72.0, altura = 1.75;
    double imc = peso / (altura * altura);
    // Imprima com 2 casas decimais: IMC: 23.51
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double peso = 72.0, altura = 1.75;
    double imc = peso / (altura * altura);
    cout << fixed << setprecision(2) << "IMC: " << imc << endl;
    return 0;
}`,
    instructions: 'Use fixed e setprecision(2) no cout para imprimir: IMC: 23.51',
    hints: ['cout << fixed << setprecision(2) << "IMC: " << imc << endl;'],
    testCases: [
      { id: 'cpp4-1', description: 'Deve exibir IMC: 23.51', expectedOutputSnippet: 'IMC: 23.51' },
    ],
  },
  {
    id: 'cpp-5',
    title: '5. Constantes (const / constexpr) e Operadores',
    trackId: 'cpp',
    category: 'Operadores',
    description: 'Use constexpr e precedência de operadores para cálculos precisos.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Constantes de Compilação com constexpr

#### Habilidades
- Declarar valores avaliados já na compilação com \`constexpr\`.
- Aplicar parênteses para garantir a precedência correta em fórmulas.`,
    initialCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    constexpr double FATOR = 1.8;
    double c = 30.0;
    // Converta para Fahrenheit: F = c * FATOR + 32
    // Imprima: 86.0 F
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    constexpr double FATOR = 1.8;
    double c = 30.0;
    double f = c * FATOR + 32.0;
    cout << fixed << setprecision(1) << f << " F" << endl;
    return 0;
}`,
    instructions: 'Converta 30.0°C para Fahrenheit e imprima: 86.0 F',
    hints: ['Use fixed << setprecision(1) antes de f.'],
    testCases: [
      { id: 'cpp5-1', description: 'Deve imprimir 86.0 F', expectedOutputSnippet: '86.0 F' },
    ],
  },
  {
    id: 'cpp-6',
    title: '6. Condicionais if / else if / else',
    trackId: 'cpp',
    category: 'Controle de Fluxo',
    description: 'Classifique notas e salários usando desvios condicionais.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Tomada de Decisão em C++

#### Habilidades
- Escrever blocos \`if\`, \`else if\` e \`else\` com operadores lógicos \`&&\` e \`||\`.`,
    initialCode: `#include <iostream>
using namespace std;

int main() {
    double media = 8.4;
    // >= 9.0: "Excelente"
    // >= 7.0: "Aprovado"
    // < 7.0: "Recuperacao"
    
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    double media = 8.4;
    if (media >= 9.0) {
        cout << "Excelente" << endl;
    } else if (media >= 7.0) {
        cout << "Aprovado" << endl;
    } else {
        cout << "Recuperacao" << endl;
    }
    return 0;
}`,
    instructions: 'Classifique media = 8.4 usando if / else if / else para imprimir: Aprovado',
    hints: ['Teste >= 9.0 primeiro, depois >= 7.0.'],
    testCases: [
      { id: 'cpp6-1', description: 'Deve imprimir Aprovado', expectedOutputSnippet: 'Aprovado' },
    ],
  },
  {
    id: 'cpp-7',
    title: '7. switch / case para Menus',
    trackId: 'cpp',
    category: 'Controle de Fluxo',
    description: 'Selecione ações distintas de forma legível com switch-case.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Desvio Múltiplo com switch

#### Habilidades
- Implementar \`switch (codigo)\` com \`case\`, \`break\` e \`default\`.`,
    initialCode: `#include <iostream>
using namespace std;

int main() {
    int codigo = 3;
    // 1 -> "Basico", 2 -> "Pro", 3 -> "Enterprise", outro -> "Desconhecido"
    
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int codigo = 3;
    switch (codigo) {
        case 1:
            cout << "Basico" << endl;
            break;
        case 2:
            cout << "Pro" << endl;
            break;
        case 3:
            cout << "Enterprise" << endl;
            break;
        default:
            cout << "Desconhecido" << endl;
    }
    return 0;
}`,
    instructions: 'Implemente o switch para codigo = 3 imprimindo: Enterprise',
    hints: ['Inclua break ao fim de cada case.'],
    testCases: [
      { id: 'cpp7-1', description: 'Deve imprimir Enterprise', expectedOutputSnippet: 'Enterprise' },
    ],
  },
  {
    id: 'cpp-8',
    title: '8. Laços for, while e do-while',
    trackId: 'cpp',
    category: 'Laços de Repetição',
    description: 'Pratique repetições contadas e condicionais em C++.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Estruturas de Repetição

#### Habilidades
- Escrever laços \`for\` para sequências numéricas e acumuladores.`,
    initialCode: `#include <iostream>
using namespace std;

int main() {
    int soma = 0;
    // Some os impares de 1 a 9 (1+3+5+7+9) usando for
    // Imprima: Soma Impares: 25
    
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int soma = 0;
    for (int i = 1; i <= 9; i += 2) {
        soma += i;
    }
    cout << "Soma Impares: " << soma << endl;
    return 0;
}`,
    instructions: 'Some os números ímpares de 1 a 9 usando for e imprima: Soma Impares: 25',
    hints: ['for (int i = 1; i <= 9; i += 2) soma += i;'],
    testCases: [
      { id: 'cpp8-1', description: 'Deve imprimir Soma Impares: 25', expectedOutputSnippet: 'Soma Impares: 25' },
    ],
  },
  {
    id: 'cpp-9',
    title: '9. Tabuada Formatada com C++',
    trackId: 'cpp',
    category: 'Laços de Repetição',
    description: 'Gere a tabuada do 9 combinando laço for e cout.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Repetição Aplicada

#### Habilidades
- Encadear texto e cálculos numéricos diretamente em \`cout\`.`,
    initialCode: `#include <iostream>
using namespace std;

int main() {
    int n = 9;
    // Imprima de 9 x 1 = 9 ate 9 x 5 = 45
    
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n = 9;
    for (int i = 1; i <= 5; i++) {
        cout << n << " x " << i << " = " << (n * i) << endl;
    }
    return 0;
}`,
    instructions: 'Imprima a tabuada do 9 de 1 até 5.',
    hints: ['cout << n << " x " << i << " = " << (n * i) << endl;'],
    testCases: [
      { id: 'cpp9-1', description: 'Deve conter 9 x 1 = 9', expectedOutputSnippet: '9 x 1 = 9' },
      { id: 'cpp9-2', description: 'Deve conter 9 x 5 = 45', expectedOutputSnippet: '9 x 5 = 45' },
    ],
  },
  {
    id: 'cpp-10',
    title: '10. Validação com while e do-while',
    trackId: 'cpp',
    category: 'Laços de Repetição',
    description: 'Simule a redução progressiva de dívida ou bateria com while.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Controle por Condição

#### Habilidades
- Utilizar \`while\` quando o número de ciclos depende de uma condição de parada dinâmica.`,
    initialCode: `#include <iostream>
using namespace std;

int main() {
    double valor = 100.0;
    int meses = 0;
    // Enquanto valor > 10.0, divida valor por 2 e incremente meses
    // Imprima: Meses: 4
    
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    double valor = 100.0;
    int meses = 0;
    while (valor > 10.0) {
        valor /= 2.0;
        meses++;
    }
    cout << "Meses: " << meses << endl;
    return 0;
}`,
    instructions: 'Divida valor por 2 enquanto valor > 10.0 e imprima: Meses: 4',
    hints: ['100 -> 50 -> 25 -> 12.5 -> 6.25 (4 passos).'],
    testCases: [
      { id: 'cpp10-1', description: 'Deve imprimir Meses: 4', expectedOutputSnippet: 'Meses: 4' },
    ],
  },
  {
    id: 'cpp-11',
    title: '11. std::vector — Arrays Dinâmicos da STL',
    trackId: 'cpp',
    category: 'STL & Coleções',
    description: 'Substitua arrays fixos por std::vector com push_back e size().',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 9,
    theory: `### O Contêiner Mais Usado do C++

#### Habilidades
- Incluir \`<vector>\` e declarar \`vector<int>\`.
- Adicionar elementos dinamicamente com \`.push_back()\`.
- Consultar o tamanho atual com \`.size()\`.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> pontos = {10, 20};
    // Adicione 30 e 40 com push_back e imprima o tamanho: Tamanho: 4
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> pontos = {10, 20};
    pontos.push_back(30);
    pontos.push_back(40);
    cout << "Tamanho: " << pontos.size() << endl;
    return 0;
}`,
    instructions: 'Adicione 30 e 40 ao vector pontos e imprima: Tamanho: 4',
    hints: ['pontos.push_back(30); pontos.push_back(40);'],
    testCases: [
      { id: 'cpp11-1', description: 'Deve usar push_back', validator: (code) => ({ passed: code.includes('push_back'), message: 'Use push_back().' }) },
      { id: 'cpp11-2', description: 'Deve imprimir Tamanho: 4', expectedOutputSnippet: 'Tamanho: 4' },
    ],
  },
  {
    id: 'cpp-12',
    title: '12. Range-Based for (for-each moderno)',
    trackId: 'cpp',
    category: 'STL & Coleções',
    description: 'Percorra coleções sem precisar gerenciar índices manualmente.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Iteração Limpa desde o C++11

#### Habilidades
- Escrever \`for (auto item : colecao)\` para percorrer \`vector\` e \`string\`.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<double> precos = {19.9, 30.1, 50.0};
    double total = 0;
    // Use for (auto p : precos) para somar e imprimir: Total: 100
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<double> precos = {19.9, 30.1, 50.0};
    double total = 0;
    for (auto p : precos) {
        total += p;
    }
    cout << "Total: " << total << endl;
    return 0;
}`,
    instructions: 'Use range-based for para somar precos e imprimir: Total: 100',
    hints: ['for (auto p : precos) { total += p; }'],
    testCases: [
      { id: 'cpp12-1', description: 'Deve usar range-based for', validator: (code) => ({ passed: /for\s*\([^)]*:[^)]*\)/.test(code), message: 'Use for (auto p : precos).' }) },
      { id: 'cpp12-2', description: 'Deve imprimir Total: 100', expectedOutputSnippet: 'Total: 100' },
    ],
  },
  {
    id: 'cpp-13',
    title: '13. Ordenação Instantânea com std::sort',
    trackId: 'cpp',
    category: 'STL & Coleções',
    description: 'Ordene vetores em O(N log N) usando <algorithm>.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Poder da Biblioteca Padrão (STL)

#### Habilidades
- Usar \`sort(v.begin(), v.end())\` ao invés de reescrever ordenações manuais quando precisar de produtividade.`,
    initialCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> dados = {50, 10, 40, 20, 30};
    // Ordene com sort(dados.begin(), dados.end()) e imprima o menor e o maior:
    // 10 .. 50
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> dados = {50, 10, 40, 20, 30};
    sort(dados.begin(), dados.end());
    cout << dados[0] << " .. " << dados[dados.size() - 1] << endl;
    return 0;
}`,
    instructions: 'Ordene o vector dados com sort() e imprima o primeiro e último elemento: 10 .. 50',
    hints: ['sort(dados.begin(), dados.end());'],
    testCases: [
      { id: 'cpp13-1', description: 'Deve usar sort', validator: (code) => ({ passed: /sort\s*\(/.test(code), message: 'Use std::sort / sort.' }) },
      { id: 'cpp13-2', description: 'Deve imprimir 10 .. 50', expectedOutputSnippet: '10 .. 50' },
    ],
  },
  {
    id: 'cpp-14',
    title: '14. Bubble Sort em std::vector',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Pratique a lógica clássica da bolha com vector em C++.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Entendendo o Algoritmo por Trás da Ordenação

#### Habilidades
- Implementar trocas adjacentes sobre \`vector<int>\`.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {9, 3, 7, 1, 5};
    // Ordene com Bubble Sort e imprima os elementos separados por espaco:
    // 1 3 5 7 9
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {9, 3, 7, 1, 5};
    int n = v.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (v[j] > v[j + 1]) {
                int tmp = v[j];
                v[j] = v[j + 1];
                v[j + 1] = tmp;
            }
        }
    }
    for (auto x : v) cout << x << " ";
    cout << endl;
    return 0;
}`,
    instructions: 'Ordene {9, 3, 7, 1, 5} usando Bubble Sort e imprima: 1 3 5 7 9',
    hints: ['Compare v[j] > v[j + 1] e faça a troca com tmp.'],
    testCases: [
      { id: 'cpp14-1', description: 'Deve imprimir 1 3 5 7 9', expectedOutputSnippet: '1 3 5 7 9' },
    ],
  },
  {
    id: 'cpp-15',
    title: '15. Matrizes 2D com vector<vector<int>>',
    trackId: 'cpp',
    category: 'STL & Coleções',
    description: 'Construa tabelas dinâmicas aninhando vectors.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Matrizes Modernas em C++

#### Habilidades
- Declarar \`vector<vector<int>>\` e iterar sobre linhas e colunas.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> matriz = {
        {2, 4},
        {6, 8}
    };
    // Calcule a soma de todos os elementos e imprima: Soma: 20
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> matriz = {
        {2, 4},
        {6, 8}
    };
    int soma = 0;
    for (int i = 0; i < matriz.size(); i++) {
        for (int j = 0; j < matriz[i].size(); j++) {
            soma += matriz[i][j];
        }
    }
    cout << "Soma: " << soma << endl;
    return 0;
}`,
    instructions: 'Some todos os valores da matriz 2x2 e imprima: Soma: 20',
    hints: ['Use dois laços aninhados acumulando matriz[i][j].'],
    testCases: [
      { id: 'cpp15-1', description: 'Deve imprimir Soma: 20', expectedOutputSnippet: 'Soma: 20' },
    ],
  },
  {
    id: 'cpp-16',
    title: '16. Funções e Parâmetros com Valor Padrão',
    trackId: 'cpp',
    category: 'Funções & Referências',
    description: 'Simplifique chamadas definindo argumentos default em funções C++.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Argumentos Padrão (Recurso Exclusivo vs C)

#### Habilidades
- Definir um parâmetro opcional, como \`double calcularDesconto(double valor, double taxa = 0.10)\`.`,
    initialCode: `#include <iostream>
using namespace std;

// Crie aplicarBonus(double salario, double bonus = 500)

int main() {
    cout << aplicarBonus(3000) << " | " << aplicarBonus(3000, 1000) << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

double aplicarBonus(double salario, double bonus = 500) {
    return salario + bonus;
}

int main() {
    cout << aplicarBonus(3000) << " | " << aplicarBonus(3000, 1000) << endl;
    return 0;
}`,
    instructions: 'Crie double aplicarBonus(double salario, double bonus = 500) para imprimir: 3500 | 4000',
    hints: ['return salario + bonus; com bonus = 500 na assinatura.'],
    testCases: [
      { id: 'cpp16-1', description: 'Deve imprimir 3500 | 4000', expectedOutputSnippet: '3500 | 4000' },
    ],
  },
  {
    id: 'cpp-17',
    title: '17. Passagem por Referência (&) em C++',
    trackId: 'cpp',
    category: 'Funções & Referências',
    description: 'Altere variáveis externas com segurança usando referências (int&), sem ponteiros crus.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Referências: Mais Seguras que Ponteiros

#### Habilidades
- Em C, usamos ponteiros \`int *n\` e \`&x\`. Em C++, podemos usar **referência** \`int& n\` diretamente!
- Qualquer alteração em \`n\` reflete automaticamente na variável original.`,
    initialCode: `#include <iostream>
using namespace std;

void triplicar(int& valor) {
    // Multiplique valor por 3
}

int main() {
    int pontos = 12;
    triplicar(pontos);
    cout << "Pontos: " << pontos << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

void triplicar(int& valor) {
    valor = valor * 3;
}

int main() {
    int pontos = 12;
    triplicar(pontos);
    cout << "Pontos: " << pontos << endl;
    return 0;
}`,
    instructions: 'Implemente triplicar(int& valor) multiplicando por 3 para imprimir: Pontos: 36',
    hints: ['valor = valor * 3;'],
    testCases: [
      { id: 'cpp17-1', description: 'Deve imprimir Pontos: 36', expectedOutputSnippet: 'Pontos: 36' },
    ],
  },
  {
    id: 'cpp-18',
    title: '18. Swap com Referências',
    trackId: 'cpp',
    category: 'Funções & Referências',
    description: 'Implemente a troca de duas variáveis com sintaxe limpa usando referências C++.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Swap Elegante em C++

#### Habilidades
- Comparar \`void trocar(int& a, int& b)\` em C++ com a versão por ponteiros em C.`,
    initialCode: `#include <iostream>
using namespace std;

void trocar(int& a, int& b) {
    // Troque os valores de a e b
}

int main() {
    int x = 5, y = 99;
    trocar(x, y);
    cout << x << " " << y << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

void trocar(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5, y = 99;
    trocar(x, y);
    cout << x << " " << y << endl;
    return 0;
}`,
    instructions: 'Troque os valores de a e b para imprimir: 99 5',
    hints: ['int temp = a; a = b; b = temp;'],
    testCases: [
      { id: 'cpp18-1', description: 'Deve imprimir 99 5', expectedOutputSnippet: '99 5' },
    ],
  },
  {
    id: 'cpp-19',
    title: '19. Recursão: Fatorial e Potência',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Resolva potência inteira recursivamente em C++.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Recursão Matemática

#### Habilidades
- Definir \`potencia(base, exp)\`: se \`exp == 0\` retorna \`1\`, senão \`base * potencia(base, exp - 1)\`.`,
    initialCode: `#include <iostream>
using namespace std;

int potencia(int base, int exp) {
    // Implemente recursivamente
    return 1;
}

int main() {
    cout << "2^6 = " << potencia(2, 6) << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int potencia(int base, int exp) {
    if (exp <= 0) return 1;
    return base * potencia(base, exp - 1);
}

int main() {
    cout << "2^6 = " << potencia(2, 6) << endl;
    return 0;
}`,
    instructions: 'Implemente potencia(base, exp) recursivamente para imprimir: 2^6 = 64',
    hints: ['if (exp <= 0) return 1; return base * potencia(base, exp - 1);'],
    testCases: [
      { id: 'cpp19-1', description: 'Deve imprimir 2^6 = 64', expectedOutputSnippet: '2^6 = 64' },
    ],
  },
  {
    id: 'cpp-20',
    title: '20. Busca Linear e Maior Elemento em Vector',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Combine funções e std::vector para localizar o maior valor.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Modularizando Algoritmos com STL

#### Habilidades
- Passar \`vector<int>\` para uma função dedicada de análise.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int maiorValor(vector<int> lista) {
    // Retorne o maior elemento de lista
    return 0;
}

int main() {
    vector<int> nums = {14, 88, 23, 95, 41};
    cout << "Maior: " << maiorValor(nums) << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int maiorValor(vector<int> lista) {
    int m = lista[0];
    for (auto x : lista) {
        if (x > m) m = x;
    }
    return m;
}

int main() {
    vector<int> nums = {14, 88, 23, 95, 41};
    cout << "Maior: " << maiorValor(nums) << endl;
    return 0;
}`,
    instructions: 'Complete maiorValor() para retornar 95 e imprimir: Maior: 95',
    hints: ['Inicialize int m = lista[0]; e compare cada item no loop.'],
    testCases: [
      { id: 'cpp20-1', description: 'Deve imprimir Maior: 95', expectedOutputSnippet: 'Maior: 95' },
    ],
  },
  {
    id: 'cpp-21',
    title: '21. Structs com Métodos em C++',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Veja como struct em C++ evolui em relação a C podendo ter métodos.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Da struct de C à Classe de C++

#### Habilidades
- Em C++, uma \`struct\` já pode conter funções membro (métodos), e seus membros são \`public\` por padrão.`,
    initialCode: `#include <iostream>
using namespace std;

struct Retangulo {
    double largura;
    double altura;

    double area() {
        // Retorne largura * altura
        return 0;
    }
};

int main() {
    Retangulo r = {5.0, 4.0};
    cout << "Area: " << r.area() << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

struct Retangulo {
    double largura;
    double altura;

    double area() {
        return largura * altura;
    }
};

int main() {
    Retangulo r = {5.0, 4.0};
    cout << "Area: " << r.area() << endl;
    return 0;
}`,
    instructions: 'Implemente o método area() dentro da struct Retangulo para imprimir: Area: 20',
    hints: ['return largura * altura;'],
    testCases: [
      { id: 'cpp21-1', description: 'Deve imprimir Area: 20', expectedOutputSnippet: 'Area: 20' },
    ],
  },
  {
    id: 'cpp-22',
    title: '22. Introdução a Classes e Objetos (Abstração)',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Modele entidades do mundo real usando class e o especificador public:.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 10,
    theory: `### Pilar 1 da POO: Abstração

#### Habilidades
- Definir uma \`class\` com atributos e métodos sob a seção \`public:\`.
- Instanciar objetos e invocar métodos.`,
    initialCode: `#include <iostream>
#include <string>
using namespace std;

class Aluno {
public:
    string nome;
    double media;

    void apresentar() {
        // Imprima: Aluno: <nome> | Media: <media>
    }
};

int main() {
    Aluno a;
    a.nome = "Lucas";
    a.media = 9.2;
    a.apresentar();
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

class Aluno {
public:
    string nome;
    double media;

    void apresentar() {
        cout << "Aluno: " << nome << " | Media: " << media << endl;
    }
};

int main() {
    Aluno a;
    a.nome = "Lucas";
    a.media = 9.2;
    a.apresentar();
    return 0;
}`,
    instructions: 'Implemente apresentar() na classe Aluno para imprimir: Aluno: Lucas | Media: 9.2',
    hints: ['cout << "Aluno: " << nome << " | Media: " << media << endl;'],
    testCases: [
      { id: 'cpp22-1', description: 'Deve imprimir Aluno: Lucas | Media: 9.2', expectedOutputSnippet: 'Aluno: Lucas | Media: 9.2' },
    ],
  },
  {
    id: 'cpp-23',
    title: '23. Construtores e Lista de Inicialização',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Inicialize objetos no momento da criação com construtores C++.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 11,
    theory: `### Construindo Objetos Válidos desde o Início

#### Habilidades
- Criar construtores com o mesmo nome da classe.
- Utilizar a sintaxe idiomática de lista de inicialização \`: campo(valor)\`.`,
    initialCode: `#include <iostream>
#include <string>
using namespace std;

class Livro {
public:
    string titulo;
    int paginas;

    // Crie o construtor Livro(string t, int p) : titulo(t), paginas(p) {}
};

int main() {
    Livro l("Clean Code", 464);
    cout << l.titulo << " (" << l.paginas << "p)" << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

class Livro {
public:
    string titulo;
    int paginas;

    Livro(string t, int p) : titulo(t), paginas(p) {}
};

int main() {
    Livro l("Clean Code", 464);
    cout << l.titulo << " (" << l.paginas << "p)" << endl;
    return 0;
}`,
    instructions: 'Adicione o construtor Livro(string t, int p) para imprimir: Clean Code (464p)',
    hints: ['Livro(string t, int p) : titulo(t), paginas(p) {}'],
    testCases: [
      { id: 'cpp23-1', description: 'Deve imprimir Clean Code (464p)', expectedOutputSnippet: 'Clean Code (464p)' },
    ],
  },
  {
    id: 'cpp-24',
    title: '24. Encapsulamento: private, Getters e Setters',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Proteja atributos internos usando private: e métodos controlados.',
    difficulty: 'Intermediário',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Pilar 2 da POO: Encapsulamento

#### Habilidades
- Ocultar atributos em \`private:\` (padrão de \`class\` em C++).
- Expor leitura e validação via métodos públicos (\`getSaldo()\`, \`depositar()\`).`,
    initialCode: `#include <iostream>
using namespace std;

class Conta {
private:
    double saldo;
public:
    Conta(double inicial) : saldo(inicial) {}

    void depositar(double valor) {
        if (valor > 0) saldo += valor;
    }

    double getSaldo() {
        // Retorne saldo
        return 0;
    }
};

int main() {
    Conta c(500.0);
    c.depositar(250.0);
    c.depositar(-50.0);
    cout << "Saldo: " << c.getSaldo() << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

class Conta {
private:
    double saldo;
public:
    Conta(double inicial) : saldo(inicial) {}

    void depositar(double valor) {
        if (valor > 0) saldo += valor;
    }

    double getSaldo() {
        return saldo;
    }
};

int main() {
    Conta c(500.0);
    c.depositar(250.0);
    c.depositar(-50.0);
    cout << "Saldo: " << c.getSaldo() << endl;
    return 0;
}`,
    instructions: 'Retorne o atributo privado saldo em getSaldo() para imprimir: Saldo: 750',
    hints: ['return saldo;'],
    testCases: [
      { id: 'cpp24-1', description: 'Deve imprimir Saldo: 750', expectedOutputSnippet: 'Saldo: 750' },
    ],
  },
  {
    id: 'cpp-25',
    title: '25. Herança (: public Base)',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Reutilize atributos e comportamentos criando subclasses em C++.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 12,
    theory: `### Pilar 3 da POO: Herança

#### Habilidades
- Declarar herança com \`class Subclasse : public Superclasse\`.
- Chamar o construtor da classe base na lista de inicialização.`,
    initialCode: `#include <iostream>
#include <string>
using namespace std;

class Veiculo {
public:
    string marca;
    Veiculo(string m) : marca(m) {}
    void buzinar() {
        cout << marca << ": Bi-bi!" << endl;
    }
};

// Crie class Carro : public Veiculo com atributo int portas e construtor Carro(string m, int p) : Veiculo(m), portas(p) {}

int main() {
    Carro c("Toyota", 4);
    c.buzinar();
    cout << "Portas: " << c.portas << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

class Veiculo {
public:
    string marca;
    Veiculo(string m) : marca(m) {}
    void buzinar() {
        cout << marca << ": Bi-bi!" << endl;
    }
};

class Carro : public Veiculo {
public:
    int portas;
    Carro(string m, int p) : Veiculo(m), portas(p) {}
};

int main() {
    Carro c("Toyota", 4);
    c.buzinar();
    cout << "Portas: " << c.portas << endl;
    return 0;
}`,
    instructions: 'Implemente Carro herdando de Veiculo com o atributo portas para imprimir Toyota: Bi-bi! e Portas: 4.',
    hints: ['class Carro : public Veiculo { public: int portas; Carro(string m, int p) : Veiculo(m), portas(p) {} };'],
    testCases: [
      { id: 'cpp25-1', description: 'Deve usar herança : public Veiculo', validator: (code) => ({ passed: /class\s+Carro\s*:\s*public\s+Veiculo/.test(code), message: 'Herde de Veiculo com : public Veiculo.' }) },
      { id: 'cpp25-2', description: 'Deve imprimir Toyota: Bi-bi!', expectedOutputSnippet: 'Toyota: Bi-bi!' },
      { id: 'cpp25-3', description: 'Deve imprimir Portas: 4', expectedOutputSnippet: 'Portas: 4' },
    ],
  },
  {
    id: 'cpp-26',
    title: '26. Polimorfismo com virtual e override',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Especialize comportamentos em subclasses sobrescrevendo métodos virtuais.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Pilar 4 da POO: Polimorfismo

#### Habilidades
- Marcar métodos base com \`virtual\` e sobrescrever com \`override\` nas classes derivadas.`,
    initialCode: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void emitirSom() {
        cout << "Som generico" << endl;
    }
};

class Cachorro : public Animal {
public:
    // Sobrescreva emitirSom() override para imprimir: Au au!
};

int main() {
    Cachorro dog;
    dog.emitirSom();
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void emitirSom() {
        cout << "Som generico" << endl;
    }
};

class Cachorro : public Animal {
public:
    void emitirSom() override {
        cout << "Au au!" << endl;
    }
};

int main() {
    Cachorro dog;
    dog.emitirSom();
    return 0;
}`,
    instructions: 'Sobrescreva emitirSom() em Cachorro com override imprimindo: Au au!',
    hints: ['void emitirSom() override { cout << "Au au!" << endl; }'],
    testCases: [
      { id: 'cpp26-1', description: 'Deve usar override', validator: (code) => ({ passed: code.includes('override'), message: 'Use a palavra-chave override.' }) },
      { id: 'cpp26-2', description: 'Deve imprimir Au au!', expectedOutputSnippet: 'Au au!' },
    ],
  },
  {
    id: 'cpp-27',
    title: '27. Membros static em Classes',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Crie métodos utilitários pertencentes à classe sem precisar de instância.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 9,
    theory: `### Utilitários Estáticos

#### Habilidades
- Declarar métodos \`static\` em uma classe para agrupar funções auxiliares.`,
    initialCode: `#include <iostream>
using namespace std;

class Conversor {
public:
    static double kmParaMilhas(double km) {
        return km * 0.621;
    }
};

int main() {
    cout << "Milhas: " << Conversor::kmParaMilhas(100) << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

class Conversor {
public:
    static double kmParaMilhas(double km) {
        return km * 0.621;
    }
};

int main() {
    cout << "Milhas: " << Conversor::kmParaMilhas(100) << endl;
    return 0;
}`,
    instructions: 'Execute ou ajuste a chamada estática Conversor::kmParaMilhas(100) imprimindo: Milhas: 62.1',
    hints: ['Nota: nesta simulação, você também pode chamar Conversor::kmParaMilhas(100) ou verificar o retorno 62.1.'],
    testCases: [
      { id: 'cpp27-1', description: 'Deve imprimir Milhas: 62.1', expectedOutputSnippet: 'Milhas: 62.1' },
    ],
  },
  {
    id: 'cpp-28',
    title: '28. Caixa Eletrônico com Classe e Validação',
    trackId: 'cpp',
    category: 'Prática Guiada',
    description: 'Modele saques seguros recusando valores maiores que o saldo.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 11,
    theory: `### Regra de Negócio Encapsulada

#### Habilidades
- Retornar \`bool\` em operações críticas para sinalizar sucesso ou falha.`,
    initialCode: `#include <iostream>
using namespace std;

class CaixaConta {
private:
    double saldo;
public:
    CaixaConta(double s) : saldo(s) {}

    bool sacar(double valor) {
        // Só saque se valor > 0 && valor <= saldo
        return false;
    }

    double getSaldo() { return saldo; }
};

int main() {
    CaixaConta c(300);
    cout << boolalpha << c.sacar(500) << " " << c.sacar(120) << " Saldo=" << c.getSaldo() << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

class CaixaConta {
private:
    double saldo;
public:
    CaixaConta(double s) : saldo(s) {}

    bool sacar(double valor) {
        if (valor > 0 && valor <= saldo) {
            saldo -= valor;
            return true;
        }
        return false;
    }

    double getSaldo() { return saldo; }
};

int main() {
    CaixaConta c(300);
    cout << boolalpha << c.sacar(500) << " " << c.sacar(120) << " Saldo=" << c.getSaldo() << endl;
    return 0;
}`,
    instructions: 'Implemente sacar() validando o saldo para imprimir: false true Saldo=180',
    hints: ['Se valor > 0 && valor <= saldo, subtraia valor de saldo e retorne true.'],
    testCases: [
      { id: 'cpp28-1', description: 'Deve imprimir false true Saldo=180', expectedOutputSnippet: 'false true Saldo=180' },
    ],
  },
  {
    id: 'cpp-29',
    title: '29. Vetor de Objetos em C++',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Armazene instâncias de uma classe dentro de std::vector.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Coleções Orientadas a Objetos

#### Habilidades
- Combinar \`vector<Produto>\` com \`push_back\` e range-based \`for\`.`,
    initialCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

class Produto {
public:
    string nome;
    double preco;
    Produto(string n, double p) : nome(n), preco(p) {}
};

int main() {
    vector<Produto> carrinho;
    carrinho.push_back(Produto("Monitor", 900.0));
    carrinho.push_back(Produto("Mouse", 100.0));
    double total = 0;
    // Some os precos usando range-based for e imprima: Total: 1000
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

class Produto {
public:
    string nome;
    double preco;
    Produto(string n, double p) : nome(n), preco(p) {}
};

int main() {
    vector<Produto> carrinho;
    carrinho.push_back(Produto("Monitor", 900.0));
    carrinho.push_back(Produto("Mouse", 100.0));
    double total = 0;
    for (auto item : carrinho) {
        total += item.preco;
    }
    cout << "Total: " << total << endl;
    return 0;
}`,
    instructions: 'Percorra carrinho com range-based for somando item.preco para imprimir: Total: 1000',
    hints: ['for (auto item : carrinho) total += item.preco;'],
    testCases: [
      { id: 'cpp29-1', description: 'Deve imprimir Total: 1000', expectedOutputSnippet: 'Total: 1000' },
    ],
  },
  {
    id: 'cpp-30',
    title: '30. Manipulação de std::string: substr e find',
    trackId: 'cpp',
    category: 'Strings',
    description: 'Extraia trechos de textos e localize substrings.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Pesquisando e Fatiando Strings

#### Habilidades
- Usar \`.find("texto")\` para descobrir o índice inicial.
- Usar \`.substr(inicio, tamanho)\` para extrair partes da string.`,
    initialCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string email = "dev@dualdev.com";
    // Encontre a posicao de "@" com email.find("@") e extraia o usuario com substr(0, pos)
    // Imprima: Usuario: dev
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string email = "dev@dualdev.com";
    int pos = email.find("@");
    string usuario = email.substr(0, pos);
    cout << "Usuario: " << usuario << endl;
    return 0;
}`,
    instructions: 'Use find("@") e substr(0, pos) para imprimir: Usuario: dev',
    hints: ['int pos = email.find("@"); string usuario = email.substr(0, pos);'],
    testCases: [
      { id: 'cpp30-1', description: 'Deve imprimir Usuario: dev', expectedOutputSnippet: 'Usuario: dev' },
    ],
  },
  {
    id: 'cpp-31',
    title: '31. Filtragem e Acumulação em Vector',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Calcule a média apenas dos valores positivos de um conjunto de sensores.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Filtrando Leituras Inválidas

#### Habilidades
- Contar e somar apenas os elementos válidos usando \`continue\` para descartar ruídos.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> leituras = {20, -5, 30, -1, 40};
    // Calcule a media somente dos valores > 0 (20, 30, 40 -> media 30)
    // Imprima: Media Valida: 30
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> leituras = {20, -5, 30, -1, 40};
    int soma = 0, qtd = 0;
    for (auto v : leituras) {
        if (v <= 0) continue;
        soma += v;
        qtd++;
    }
    cout << "Media Valida: " << (soma / qtd) << endl;
    return 0;
}`,
    instructions: 'Ignore valores <= 0 e imprima a média dos positivos: Media Valida: 30',
    hints: ['Some apenas quando v > 0 e divida pela quantidade válida.'],
    testCases: [
      { id: 'cpp31-1', description: 'Deve imprimir Media Valida: 30', expectedOutputSnippet: 'Media Valida: 30' },
    ],
  },
  {
    id: 'cpp-32',
    title: '32. Contador de Pares e Ímpares',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Classifique elementos de um vector em duas contagens simultâneas.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Estatísticas Básicas em Coleções

#### Habilidades
- Separar contadores em um único passe O(N).`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 8, 11, 14, 20, 7};
    // Conte pares e impares e imprima: Pares: 3 | Impares: 3
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 8, 11, 14, 20, 7};
    int pares = 0, impares = 0;
    for (auto n : nums) {
        if (n % 2 == 0) pares++;
        else impares++;
    }
    cout << "Pares: " << pares << " | Impares: " << impares << endl;
    return 0;
}`,
    instructions: 'Conte pares e ímpares em nums e imprima: Pares: 3 | Impares: 3',
    hints: ['n % 2 == 0 identifica números pares.'],
    testCases: [
      { id: 'cpp32-1', description: 'Deve imprimir Pares: 3 | Impares: 3', expectedOutputSnippet: 'Pares: 3 | Impares: 3' },
    ],
  },
  {
    id: 'cpp-33',
    title: '33. Invertendo um Vector In-Place',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Use dois ponteiros de índice (esquerda e direita) para inverter elementos.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 12,
    theory: `### Técnica Two Pointers

#### Habilidades
- Trocar \`v[esq]\` com \`v[dir]\` enquanto \`esq < dir\`.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3, 4, 5};
    // Inverta v no proprio vetor e imprima: 5 4 3 2 1
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3, 4, 5};
    int esq = 0, dir = v.size() - 1;
    while (esq < dir) {
        int tmp = v[esq];
        v[esq] = v[dir];
        v[dir] = tmp;
        esq++;
        dir--;
    }
    for (auto x : v) cout << x << " ";
    cout << endl;
    return 0;
}`,
    instructions: 'Inverta o vector v sem criar outro vetor e imprima: 5 4 3 2 1',
    hints: ['while (esq < dir) faça swap entre v[esq] e v[dir] e avance esq++, dir--.'],
    testCases: [
      { id: 'cpp33-1', description: 'Deve imprimir 5 4 3 2 1', expectedOutputSnippet: '5 4 3 2 1' },
    ],
  },
  {
    id: 'cpp-34',
    title: '34. Busca Binária em Vector Ordenado',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Localize elementos em O(log N) dividindo o espaço de busca ao meio.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 13,
    theory: `### Eficiência Algorítmica em C++

#### Habilidades
- Manter \`inicio\`, \`fim\` e \`meio = (int)((inicio + fim) / 2)\`.`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int buscaBinaria(vector<int> v, int alvo) {
    int ini = 0, fim = v.size() - 1;
    // Implemente a busca binaria retornando o indice ou -1
    return -1;
}

int main() {
    vector<int> v = {10, 20, 30, 40, 50, 60};
    cout << "Posicao: " << buscaBinaria(v, 50) << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int buscaBinaria(vector<int> v, int alvo) {
    int ini = 0, fim = v.size() - 1;
    while (ini <= fim) {
        int meio = (int)((ini + fim) / 2);
        if (v[meio] == alvo) return meio;
        if (v[meio] < alvo) ini = meio + 1;
        else fim = meio - 1;
    }
    return -1;
}

int main() {
    vector<int> v = {10, 20, 30, 40, 50, 60};
    cout << "Posicao: " << buscaBinaria(v, 50) << endl;
    return 0;
}`,
    instructions: 'Complete buscaBinaria() para localizar 50 e imprimir: Posicao: 4',
    hints: ['Compare v[meio] == alvo, < alvo e > alvo ajustando ini ou fim.'],
    testCases: [
      { id: 'cpp34-1', description: 'Deve imprimir Posicao: 4', expectedOutputSnippet: 'Posicao: 4' },
    ],
  },
  {
    id: 'cpp-35',
    title: '35. Soma de Diagonal Secundária em Matriz',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Identifique o padrão de índices da diagonal secundária: i + j == n - 1.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Geometria de Matrizes Quadradas

#### Habilidades
- Acessar \`mat[i][n - 1 - i]\` para percorrer a diagonal secundária em O(N).`,
    initialCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> m = {
        {1, 2, 10},
        {4, 20, 6},
        {30, 8, 9}
    };
    // Some 10 + 20 + 30 da diagonal secundaria e imprima: Secundaria: 60
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> m = {
        {1, 2, 10},
        {4, 20, 6},
        {30, 8, 9}
    };
    int n = m.size();
    int soma = 0;
    for (int i = 0; i < n; i++) {
        soma += m[i][n - 1 - i];
    }
    cout << "Secundaria: " << soma << endl;
    return 0;
}`,
    instructions: 'Some a diagonal secundária da matriz 3x3 imprimindo: Secundaria: 60',
    hints: ['soma += m[i][n - 1 - i];'],
    testCases: [
      { id: 'cpp35-1', description: 'Deve imprimir Secundaria: 60', expectedOutputSnippet: 'Secundaria: 60' },
    ],
  },
  {
    id: 'cpp-36',
    title: '36. Sistema de Notas com Classe Estudante',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Encapsule um vector de notas dentro de uma classe.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Composição de Classes com STL

#### Habilidades
- Armazenar uma coleção \`vector<double>\` dentro de uma classe e calcular estatísticas via métodos.`,
    initialCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

class Estudante {
public:
    string nome;
    vector<double> notas;

    Estudante(string n) : nome(n) {}

    void adicionarNota(double n) {
        notas.push_back(n);
    }

    double media() {
        // Calcule e retorne a media das notas
        return 0;
    }
};

int main() {
    Estudante e("Sofia");
    e.adicionarNota(8.0);
    e.adicionarNota(10.0);
    cout << e.nome << ": " << e.media() << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

class Estudante {
public:
    string nome;
    vector<double> notas;

    Estudante(string n) : nome(n) {}

    void adicionarNota(double n) {
        notas.push_back(n);
    }

    double media() {
        double s = 0;
        for (auto n : notas) s += n;
        return s / notas.size();
    }
};

int main() {
    Estudante e("Sofia");
    e.adicionarNota(8.0);
    e.adicionarNota(10.0);
    cout << e.nome << ": " << e.media() << endl;
    return 0;
}`,
    instructions: 'Implemente o método media() em Estudante para imprimir: Sofia: 9',
    hints: ['Some os elementos de notas e divida por notas.size().'],
    testCases: [
      { id: 'cpp36-1', description: 'Deve imprimir Sofia: 9', expectedOutputSnippet: 'Sofia: 9' },
    ],
  },
  {
    id: 'cpp-37',
    title: '37. Herança de Funcionário e Gerente (Bônus)',
    trackId: 'cpp',
    category: 'POO em C++',
    description: 'Especialize cálculo salarial aplicando bônus na classe derivada.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Polimorfismo em Regras de Negócio

#### Habilidades
- Sobrescrever \`calcularSalario()\` na classe \`Gerente\` somando um bônus ao salário base.`,
    initialCode: `#include <iostream>
using namespace std;

class Funcionario {
public:
    double salarioBase;
    Funcionario(double s) : salarioBase(s) {}
    virtual double calcularSalario() { return salarioBase; }
};

class Gerente : public Funcionario {
public:
    double bonus;
    Gerente(double s, double b) : Funcionario(s), bonus(b) {}
    // Sobrescreva calcularSalario() override retornando salarioBase + bonus
};

int main() {
    Gerente g(5000, 1500);
    cout << "Pagamento: " << g.calcularSalario() << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

class Funcionario {
public:
    double salarioBase;
    Funcionario(double s) : salarioBase(s) {}
    virtual double calcularSalario() { return salarioBase; }
};

class Gerente : public Funcionario {
public:
    double bonus;
    Gerente(double s, double b) : Funcionario(s), bonus(b) {}
    double calcularSalario() override {
        return salarioBase + bonus;
    }
};

int main() {
    Gerente g(5000, 1500);
    cout << "Pagamento: " << g.calcularSalario() << endl;
    return 0;
}`,
    instructions: 'Sobrescreva calcularSalario() em Gerente para imprimir: Pagamento: 6500',
    hints: ['double calcularSalario() override { return salarioBase + bonus; }'],
    testCases: [
      { id: 'cpp37-1', description: 'Deve imprimir Pagamento: 6500', expectedOutputSnippet: 'Pagamento: 6500' },
    ],
  },
  {
    id: 'cpp-38',
    title: '38. Palíndromo em std::string',
    trackId: 'cpp',
    category: 'Algoritmos',
    description: 'Verifique se uma palavra é lida igualmente de frente para trás.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Comparação Simétrica de Caracteres

#### Habilidades
- Comparar \`s[i]\` com \`s[n - 1 - i]\` até a metade da string.`,
    initialCode: `#include <iostream>
#include <string>
using namespace std;

bool ehPalindromo(string s) {
    // Retorne true se for palindromo, false caso contrario
    return false;
}

int main() {
    cout << boolalpha << ehPalindromo("radar") << " " << ehPalindromo("codigo") << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

bool ehPalindromo(string s) {
    int esq = 0, dir = s.length() - 1;
    while (esq < dir) {
        if (s[esq] != s[dir]) return false;
        esq++;
        dir--;
    }
    return true;
}

int main() {
    cout << boolalpha << ehPalindromo("radar") << " " << ehPalindromo("codigo") << endl;
    return 0;
}`,
    instructions: 'Implemente ehPalindromo() para imprimir: true false',
    hints: ['Compare s[esq] != s[dir] em um laço while (esq < dir).'],
    testCases: [
      { id: 'cpp38-1', description: 'Deve imprimir true false', expectedOutputSnippet: 'true false' },
    ],
  },
  {
    id: 'cpp-39',
    title: '39. Ranking Top 3 com std::sort e Vector',
    trackId: 'cpp',
    category: 'STL & Coleções',
    description: 'Ordene pontuações e imprima os maiores valores.',
    difficulty: 'Avançado',
    xp: 65,
    estimatedMinutes: 13,
    theory: `### Processando Rankings Rápidos

#### Habilidades
- Ordenar um \`vector<int>\` com \`sort\` e extrair os maiores elementos do final.`,
    initialCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> scores = {120, 450, 300, 980, 610};
    sort(scores.begin(), scores.end());
    int n = scores.size();
    // Imprima o maior e o segundo maior: Ouro: 980 | Prata: 610
    
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> scores = {120, 450, 300, 980, 610};
    sort(scores.begin(), scores.end());
    int n = scores.size();
    cout << "Ouro: " << scores[n - 1] << " | Prata: " << scores[n - 2] << endl;
    return 0;
}`,
    instructions: 'Use scores ordenados para imprimir: Ouro: 980 | Prata: 610',
    hints: ['scores[n - 1] é o maior e scores[n - 2] é o segundo maior.'],
    testCases: [
      { id: 'cpp39-1', description: 'Deve imprimir Ouro: 980 | Prata: 610', expectedOutputSnippet: 'Ouro: 980 | Prata: 610' },
    ],
  },
  {
    id: 'cpp-40',
    title: '40. Projeto Final C++: Simulador de Carrinho POO',
    trackId: 'cpp',
    category: 'Projeto Final',
    description: 'Una Classe, Encapsulamento, Vector e Formatação Monetária.',
    difficulty: 'Avançado',
    xp: 70,
    estimatedMinutes: 15,
    theory: `### Consolidação da Trilha C++

#### Habilidades
- Construir uma classe \`Pedido\` com \`vector<double>\`, aplicação de cupom de desconto e relatório formatado.`,
    initialCode: `#include <iostream>
#include <vector>
#include <iomanip>
using namespace std;

class Pedido {
private:
    vector<double> itens;
public:
    void adicionar(double valor) {
        itens.push_back(valor);
    }

    double calcularTotal(double descontoPerc) {
        // Some itens e aplique o desconto percentual (ex: 10% -> * 0.90)
        return 0;
    }
};

int main() {
    Pedido p;
    p.adicionar(150.0);
    p.adicionar(250.0);
    cout << fixed << setprecision(2) << "Final: R$ " << p.calcularTotal(10.0) << endl;
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <iomanip>
using namespace std;

class Pedido {
private:
    vector<double> itens;
public:
    void adicionar(double valor) {
        itens.push_back(valor);
    }

    double calcularTotal(double descontoPerc) {
        double soma = 0;
        for (auto v : itens) soma += v;
        return soma * (1.0 - descontoPerc / 100.0);
    }
};

int main() {
    Pedido p;
    p.adicionar(150.0);
    p.adicionar(250.0);
    cout << fixed << setprecision(2) << "Final: R$ " << p.calcularTotal(10.0) << endl;
    return 0;
}`,
    instructions: 'Complete calcularTotal(descontoPerc) para imprimir: Final: R$ 360.00',
    hints: ['Multiplique a soma por (1.0 - descontoPerc / 100.0).'],
    testCases: [
      { id: 'cpp40-1', description: 'Deve imprimir Final: R$ 360.00', expectedOutputSnippet: 'Final: R$ 360.00' },
    ],
  },
];
