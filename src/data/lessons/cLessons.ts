import { Lesson } from '../../types';

export const cLessons: Lesson[] = [
  {
    id: 'c-1',
    title: '1. Olá, Linguagem C & printf',
    trackId: 'c',
    category: 'Fundamentos',
    description: 'Entenda a estrutura mínima de um programa C com #include <stdio.h> e int main().',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 6,
    theory: `### A Base da Computação Moderna

#### Habilidades
- Compreender a função da diretiva \`#include <stdio.h>\` e do ponto de entrada \`int main()\`.
- Exibir textos no console usando \`printf()\`.

Criada por Dennis Ritchie em 1972, a linguagem **C** é compilada diretamente para código de máquina nativo, oferecendo controle direto do hardware e altíssimo desempenho.

\`\`\`c
#include <stdio.h>

int main() {
    printf("Olá, DualDev!\\n");
    return 0;
}
\`\`\`

#### Boas Práticas & Resumo
- Todo comando em C termina com ponto e vírgula (\`;\`).
- O \`return 0;\` no final de \`main()\` informa ao sistema operacional que o programa encerrou sem erros.`,
    initialCode: `#include <stdio.h>

int main() {
    // Use printf para exibir a mensagem pedida
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("Bem-vindo a C!\\n");
    return 0;
}`,
    instructions: 'Escreva um comando printf dentro de main() que imprima exatamente: Bem-vindo a C!',
    hints: ['Use printf("Bem-vindo a C!\\n"); dentro da função main.', 'Não esqueça do ponto e vírgula ao final da linha.'],
    testCases: [
      { id: 'c1-1', description: 'Deve usar printf', validator: (code) => ({ passed: /printf\s*\(/.test(code), message: 'Use a função printf().' }) },
      { id: 'c1-2', description: 'Deve exibir "Bem-vindo a C!"', expectedOutputSnippet: 'Bem-vindo a C!' },
    ],
  },
  {
    id: 'c-2',
    title: '2. Variáveis Inteiras e Especificador %d',
    trackId: 'c',
    category: 'Variáveis & Tipos',
    description: 'Declare variáveis do tipo int e imprima seus valores com %d.',
    difficulty: 'Iniciante',
    xp: 20,
    estimatedMinutes: 6,
    theory: `### Variáveis Tipadas na Memória

#### Habilidades
- Declarar variáveis inteiras com \`int\`.
- Formatar valores inteiros dentro de \`printf\` usando o especificador \`%d\`.

Diferente de linguagens dinâmicas, em C cada variável reserva um tamanho fixo na memória desde a compilação.

\`\`\`c
int ano = 2026;
int turmas = 8;
printf("Ano: %d | Turmas: %d\\n", ano, turmas);
\`\`\`

#### Boas Práticas & Resumo
- Use nomes claros e em minúsculo/camelCase para variáveis (ex: \`idadeAluno\`).
- Cada \`%d\` na string de formato corresponde, em ordem, a uma variável passada após a vírgula.`,
    initialCode: `#include <stdio.h>

int main() {
    int idade = 21;
    // Imprima: Idade: 21
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int idade = 21;
    printf("Idade: %d\\n", idade);
    return 0;
}`,
    instructions: 'Imprima "Idade: 21" utilizando printf e o marcador %d com a variável idade.',
    hints: ['Passe "Idade: %d\\n" como primeiro argumento e idade como segundo.'],
    testCases: [
      { id: 'c2-1', description: 'Deve usar o especificador %d', validator: (code) => ({ passed: code.includes('%d'), message: 'Utilize %d na formatação.' }) },
      { id: 'c2-2', description: 'Deve imprimir "Idade: 21"', expectedOutputSnippet: 'Idade: 21' },
    ],
  },
  {
    id: 'c-3',
    title: '3. Ponto Flutuante: float, double e %.2f',
    trackId: 'c',
    category: 'Variáveis & Tipos',
    description: 'Trabalhe com números decimais de precisão simples e dupla.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Números Reais em C

#### Habilidades
- Diferenciar \`float\` (precisão simples) e \`double\` (precisão dupla).
- Controlar casas decimais com \`%.2f\`.

\`\`\`c
double preco = 49.90;
printf("Total: R$ %.2f\\n", preco);
\`\`\`

#### Boas Práticas & Resumo
- Prefira \`double\` em cálculos científicos e financeiros para evitar erros de arredondamento.`,
    initialCode: `#include <stdio.h>

int main() {
    double nota1 = 8.5;
    double nota2 = 9.0;
    // Calcule a media e imprima com %.2f: Media: 8.75
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    double nota1 = 8.5;
    double nota2 = 9.0;
    double media = (nota1 + nota2) / 2.0;
    printf("Media: %.2f\\n", media);
    return 0;
}`,
    instructions: 'Calcule a média de nota1 e nota2 e imprima "Media: 8.75" usando %.2f.',
    hints: ['Use (nota1 + nota2) / 2.0 para calcular a média.', 'Formate com printf("Media: %.2f\\n", media);'],
    testCases: [
      { id: 'c3-1', description: 'Deve formatar com %.2f', validator: (code) => ({ passed: code.includes('%.2f'), message: 'Use %.2f no printf.' }) },
      { id: 'c3-2', description: 'Saída esperada: Media: 8.75', expectedOutputSnippet: 'Media: 8.75' },
    ],
  },
  {
    id: 'c-4',
    title: '4. Caracteres (char) e Strings (char[])',
    trackId: 'c',
    category: 'Variáveis & Tipos',
    description: 'Entenda a diferença entre aspas simples para char e vetores de char para textos.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Como C Armazena Textos

#### Habilidades
- Declarar um único caractere com \`char\` e aspas simples (\`'A'\`).
- Declarar uma string como vetor de caracteres \`char nome[]\` e imprimir com \`%s\`.

Em C não existe um tipo primitivo \`string\`: textos são vetores de \`char\` terminados pelo caractere nulo \`\\0\`.

\`\`\`c
char nivel = 'A';
char curso[] = "DualDev";
printf("%s - Nivel %c\\n", curso, nivel);
\`\`\``,
    initialCode: `#include <stdio.h>

int main() {
    char conceito = 'S';
    char linguagem[] = "Linguagem C";
    // Imprima: Linguagem C - Conceito S
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    char conceito = 'S';
    char linguagem[] = "Linguagem C";
    printf("%s - Conceito %c\\n", linguagem, conceito);
    return 0;
}`,
    instructions: 'Use %s e %c no printf para exibir: Linguagem C - Conceito S',
    hints: ['Primeiro passe linguagem (%s) e depois conceito (%c).'],
    testCases: [
      { id: 'c4-1', description: 'Deve usar %s e %c', validator: (code) => ({ passed: code.includes('%s') && code.includes('%c'), message: 'Use %s e %c no printf.' }) },
      { id: 'c4-2', description: 'Saída deve conter "Linguagem C - Conceito S"', expectedOutputSnippet: 'Linguagem C - Conceito S' },
    ],
  },
  {
    id: 'c-5',
    title: '5. Constantes com #define e const',
    trackId: 'c',
    category: 'Variáveis & Tipos',
    description: 'Proteja valores imutáveis usando #define e a palavra-chave const.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Valores Fixos no Programa

#### Habilidades
- Definir constantes simbólicas com \`#define\` (pré-processador).
- Declarar constantes tipadas com \`const\`.

\`\`\`c
#define PI 3.14
const int DIAS_SEMANA = 7;
printf("PI = %.2f\\n", PI);
\`\`\`

#### Boas Práticas & Resumo
- Por convenção das apostilas de programação, constantes usam letras MAIÚSCULAS com sublinhado.`,
    initialCode: `#include <stdio.h>
#define TAXA 0.10

int main() {
    const double valor = 200.0;
    // Calcule o desconto (valor * TAXA) e imprima: Desconto: 20.00
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>
#define TAXA 0.10

int main() {
    const double valor = 200.0;
    double desconto = valor * TAXA;
    printf("Desconto: %.2f\\n", desconto);
    return 0;
}`,
    instructions: 'Calcule desconto = valor * TAXA e imprima "Desconto: 20.00".',
    hints: ['Declare double desconto = valor * TAXA; e imprima com %.2f.'],
    testCases: [
      { id: 'c5-1', description: 'Deve imprimir Desconto: 20.00', expectedOutputSnippet: 'Desconto: 20.00' },
    ],
  },
  {
    id: 'c-6',
    title: '6. Operadores Aritméticos e Resto (%)',
    trackId: 'c',
    category: 'Operadores',
    description: 'Aplique +, -, *, / e o operador módulo % em problemas numéricos.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Cálculos e Módulo

#### Habilidades
- Utilizar operadores aritméticos fundamentais.
- Extrair o resto de uma divisão inteira com \`%\`.

\`\`\`c
int segundos = 135;
int min = segundos / 60;
int resto = segundos % 60;
\`\`\`

Note que o operador \`%\` funciona apenas com tipos inteiros em C.`,
    initialCode: `#include <stdio.h>

int main() {
    int totalMinutos = 145;
    // Calcule horas inteiras (145 / 60) e minutos restantes (145 % 60)
    // Imprima no formato: 2h 25min
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int totalMinutos = 145;
    int horas = (int)(totalMinutos / 60);
    int mins = totalMinutos % 60;
    printf("%dh %dmin\\n", horas, mins);
    return 0;
}`,
    instructions: 'Converta 145 minutos para horas e minutos restantes, imprimindo: 2h 25min',
    hints: ['Use / 60 com (int) ou divisão inteira e % 60 para o resto.'],
    testCases: [
      { id: 'c6-1', description: 'Deve usar operador %', validator: (code) => ({ passed: code.includes('% 60') || code.includes('%60'), message: 'Use o operador % para obter o resto.' }) },
      { id: 'c6-2', description: 'Saída esperada: 2h 25min', expectedOutputSnippet: '2h 25min' },
    ],
  },
  {
    id: 'c-7',
    title: '7. Precedência de Operadores',
    trackId: 'c',
    category: 'Operadores',
    description: 'Domine a ordem de avaliação de expressões matemáticas com parênteses.',
    difficulty: 'Iniciante',
    xp: 25,
    estimatedMinutes: 7,
    theory: `### Ordem de Execução nas Expressões

#### Habilidades
- Aplicar a tabela de precedência: \`()\` primeiro, depois \`* / %\`, depois \`+ -\`.

Na matemática e na programação, \`10 + 5 * 2\` vale \`20\`, enquanto \`(10 + 5) * 2\` vale \`30\`. Use parênteses para explicitar médias ponderadas e fórmulas.`,
    initialCode: `#include <stdio.h>

int main() {
    double p1 = 7.0, p2 = 9.0, p3 = 8.0;
    // Calcule a media ponderada com pesos 2, 3 e 5 (soma dos pesos = 10)
    // Imprima: Ponderada: 8.10
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    double p1 = 7.0, p2 = 9.0, p3 = 8.0;
    double media = (p1 * 2 + p2 * 3 + p3 * 5) / 10.0;
    printf("Ponderada: %.2f\\n", media);
    return 0;
}`,
    instructions: 'Use parênteses corretamente para calcular a média ponderada e imprimir: Ponderada: 8.10',
    hints: ['(p1 * 2 + p2 * 3 + p3 * 5) / 10.0'],
    testCases: [
      { id: 'c7-1', description: 'Saída esperada: Ponderada: 8.10', expectedOutputSnippet: 'Ponderada: 8.10' },
    ],
  },
  {
    id: 'c-8',
    title: '8. Exercício Aplicado: Conversor de Temperatura',
    trackId: 'c',
    category: 'Prática Guiada',
    description: 'Transforme graus Celsius para Fahrenheit e Kelvin usando fórmulas clássicas.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Aplicação Prática das Fórmulas

#### Habilidades
- Traduzir fórmulas matemáticas para C mantendo precisão decimal.

Fórmulas clássicas:
- \`F = C * 1.8 + 32\`
- \`K = C + 273.15\``,
    initialCode: `#include <stdio.h>

int main() {
    double celsius = 25.0;
    // Calcule fahrenheit e kelvin e imprima: F: 77.0 | K: 298.15
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    double celsius = 25.0;
    double fahrenheit = celsius * 1.8 + 32.0;
    double kelvin = celsius + 273.15;
    printf("F: %.1f | K: %.2f\\n", fahrenheit, kelvin);
    return 0;
}`,
    instructions: 'Converta 25.0°C para Fahrenheit (%.1f) e Kelvin (%.2f) imprimindo: F: 77.0 | K: 298.15',
    hints: ['Use %.1f para fahrenheit e %.2f para kelvin.'],
    testCases: [
      { id: 'c8-1', description: 'Deve exibir F: 77.0 | K: 298.15', expectedOutputSnippet: 'F: 77.0 | K: 298.15' },
    ],
  },
  {
    id: 'c-9',
    title: '9. Exercício Aplicado: Cálculo de IMC',
    trackId: 'c',
    category: 'Prática Guiada',
    description: 'Calcule o Índice de Massa Corporal utilizando peso, altura e math.h.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Biblioteca <math.h> e IMC

#### Habilidades
- Utilizar funções matemáticas como \`pow(base, exp)\` ou multiplicação direta.

O IMC é dado por \`peso / (altura * altura)\`.`,
    initialCode: `#include <stdio.h>
#include <math.h>

int main() {
    double peso = 72.0;
    double altura = 1.75;
    // Calcule o IMC e imprima com %.2f: IMC: 23.51
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>
#include <math.h>

int main() {
    double peso = 72.0;
    double altura = 1.75;
    double imc = peso / pow(altura, 2);
    printf("IMC: %.2f\\n", imc);
    return 0;
}`,
    instructions: 'Calcule o IMC de peso 72.0 e altura 1.75 e imprima: IMC: 23.51',
    hints: ['double imc = peso / (altura * altura); ou pow(altura, 2).'],
    testCases: [
      { id: 'c9-1', description: 'Saída esperada: IMC: 23.51', expectedOutputSnippet: 'IMC: 23.51' },
    ],
  },
  {
    id: 'c-10',
    title: '10. Estrutura Condicional if / else',
    trackId: 'c',
    category: 'Controle de Fluxo',
    description: 'Tome decisões no código comparando valores com operadores relacionais.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Fluxo Condicional em C

#### Habilidades
- Escrever blocos \`if\` e \`else\` com operadores \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\`.

\`\`\`c
if (nota >= 7.0) {
    printf("Aprovado\\n");
} else {
    printf("Recuperacao\\n");
}
\`\`\``,
    initialCode: `#include <stdio.h>

int main() {
    int numero = 42;
    // Verifique se numero % 2 == 0 para imprimir "Par" ou "Impar"
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int numero = 42;
    if (numero % 2 == 0) {
        printf("Par\\n");
    } else {
        printf("Impar\\n");
    }
    return 0;
}`,
    instructions: 'Verifique se numero (42) é par ou ímpar usando if/else e imprima "Par".',
    hints: ['Teste a condição (numero % 2 == 0).'],
    testCases: [
      { id: 'c10-1', description: 'Deve usar if e else', validator: (code) => ({ passed: /\bif\b/.test(code) && /\belse\b/.test(code), message: 'Use estrutura if / else.' }) },
      { id: 'c10-2', description: 'Deve imprimir Par', expectedOutputSnippet: 'Par' },
    ],
  },
  {
    id: 'c-11',
    title: '11. Condicionais Encadeadas (else if) e Lógicos',
    trackId: 'c',
    category: 'Controle de Fluxo',
    description: 'Combine condições com && (E), || (OU) e ! (NÃO) em faixas de classificação.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 9,
    theory: `### Operadores Lógicos e Faixas

#### Habilidades
- Encadear múltiplos testes com \`else if\`.
- Validar intervalos com \`&&\` (E lógico) e \`||\` (OU lógico).

Cuidado: em C, nunca escreva \`18 <= idade <= 65\`. Escreva \`idade >= 18 && idade <= 65\`.`,
    initialCode: `#include <stdio.h>

int main() {
    double imc = 23.5;
    // < 18.5: "Abaixo do peso"
    // >= 18.5 && < 25.0: "Peso normal"
    // >= 25.0: "Sobrepeso"
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    double imc = 23.5;
    if (imc < 18.5) {
        printf("Abaixo do peso\\n");
    } else if (imc >= 18.5 && imc < 25.0) {
        printf("Peso normal\\n");
    } else {
        printf("Sobrepeso\\n");
    }
    return 0;
}`,
    instructions: 'Classifique o IMC 23.5 utilizando if / else if / else e imprima "Peso normal".',
    hints: ['Use (imc >= 18.5 && imc < 25.0) no bloco else if.'],
    testCases: [
      { id: 'c11-1', description: 'Deve usar else if', validator: (code) => ({ passed: /else\s+if/.test(code), message: 'Utilize else if.' }) },
      { id: 'c11-2', description: 'Deve imprimir Peso normal', expectedOutputSnippet: 'Peso normal' },
    ],
  },
  {
    id: 'c-12',
    title: '12. Operador Ternário e Incremento (++/--)',
    trackId: 'c',
    category: 'Operadores',
    description: 'Escreva decisões curtas com ?: e atualize contadores rapidamente.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Atalhos Idiomáticos da Linguagem C

#### Habilidades
- Utilizar o operador ternário \`condicao ? valorSeTrue : valorSeFalse\`.
- Aplicar \`++\` e \`+=\` para incrementar contadores.`,
    initialCode: `#include <stdio.h>

int main() {
    int pontos = 85;
    // Use o operador ternario para definir char* status = ... ou imprimir diretamente
    // Se pontos >= 70 -> "Aprovado", senao -> "Reprovado"
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int pontos = 85;
    printf("%s\\n", pontos >= 70 ? "Aprovado" : "Reprovado");
    return 0;
}`,
    instructions: 'Use o operador ternário ? : para imprimir "Aprovado" quando pontos >= 70.',
    hints: ['printf("%s\\n", pontos >= 70 ? "Aprovado" : "Reprovado");'],
    testCases: [
      { id: 'c12-1', description: 'Deve usar operador ternário', validator: (code) => ({ passed: code.includes('?') && code.includes(':'), message: 'Use o operador ternário ? :' }) },
      { id: 'c12-2', description: 'Deve exibir Aprovado', expectedOutputSnippet: 'Aprovado' },
    ],
  },
  {
    id: 'c-13',
    title: '13. Seleção Múltipla com switch / case',
    trackId: 'c',
    category: 'Controle de Fluxo',
    description: 'Implemente menus limpos com switch, case, break e default.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 9,
    theory: `### Menus Organizados com switch-case

#### Habilidades
- Substituir longos \`else if\` de igualdade por \`switch\`.
- Evitar "fall-through" usando \`break;\` ao final de cada \`case\`.

\`\`\`c
switch (opcao) {
    case 1:
        printf("Consultar saldo\\n");
        break;
    default:
        printf("Opcao invalida\\n");
}
\`\`\``,
    initialCode: `#include <stdio.h>

int main() {
    int opcao = 2;
    // 1 -> "Deposito", 2 -> "Saque", 3 -> "Extrato", default -> "Invalida"
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int opcao = 2;
    switch (opcao) {
        case 1:
            printf("Deposito\\n");
            break;
        case 2:
            printf("Saque\\n");
            break;
        case 3:
            printf("Extrato\\n");
            break;
        default:
            printf("Invalida\\n");
    }
    return 0;
}`,
    instructions: 'Crie um switch para opcao = 2 imprimindo "Saque" e incluindo break e default.',
    hints: ['Inclua case 1, case 2, case 3 e default com break.'],
    testCases: [
      { id: 'c13-1', description: 'Deve usar switch e break', validator: (code) => ({ passed: /\bswitch\b/.test(code) && /\bbreak\b/.test(code), message: 'Use switch/case com break.' }) },
      { id: 'c13-2', description: 'Deve imprimir Saque', expectedOutputSnippet: 'Saque' },
    ],
  },
  {
    id: 'c-14',
    title: '14. Folha de Pagamento (Desafios da Apostila)',
    trackId: 'c',
    category: 'Prática Guiada',
    description: 'Calcule salário líquido com faixas progressivas de desconto.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 10,
    theory: `### Regra de Negócio em Folha de Pagamento

#### Habilidades
- Aplicar descontos condicionais sobre um salário bruto:
  - Até R$ 2000: 5% de desconto
  - Acima de R$ 2000 até R$ 4000: 10%
  - Acima de R$ 4000: 15%`,
    initialCode: `#include <stdio.h>

int main() {
    double bruto = 3000.0;
    // Calcule o salario liquido e imprima: Liquido: 2700.00
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    double bruto = 3000.0;
    double taxa = 0.05;
    if (bruto > 4000.0) {
        taxa = 0.15;
    } else if (bruto > 2000.0) {
        taxa = 0.10;
    }
    double liquido = bruto * (1.0 - taxa);
    printf("Liquido: %.2f\\n", liquido);
    return 0;
}`,
    instructions: 'Calcule o salário líquido para bruto = 3000.0 (10% de desconto) imprimindo: Liquido: 2700.00',
    hints: ['3000 cai na faixa > 2000 e <= 4000, logo taxa = 0.10.'],
    testCases: [
      { id: 'c14-1', description: 'Deve imprimir Liquido: 2700.00', expectedOutputSnippet: 'Liquido: 2700.00' },
    ],
  },
  {
    id: 'c-15',
    title: '15. Laço de Repetição for',
    trackId: 'c',
    category: 'Laços de Repetição',
    description: 'Execute contagens controladas usando inicialização, condição e passo.',
    difficulty: 'Iniciante',
    xp: 30,
    estimatedMinutes: 8,
    theory: `### Repetição Contada com for

#### Habilidades
- Estruturar um laço \`for (inicio; condicao; incremento)\`.

\`\`\`c
for (int i = 1; i <= 5; i++) {
    printf("%d ", i);
}
\`\`\``,
    initialCode: `#include <stdio.h>

int main() {
    // Imprima os numeros pares de 2 a 10 usando for, um por linha
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    for (int i = 2; i <= 10; i += 2) {
        printf("%d\\n", i);
    }
    return 0;
}`,
    instructions: 'Use um laço for para imprimir os números pares de 2 até 10 (um por linha).',
    hints: ['Use for (int i = 2; i <= 10; i += 2).'],
    testCases: [
      { id: 'c15-1', description: 'Deve usar laço for', validator: (code) => ({ passed: /\bfor\s*\(/.test(code), message: 'Utilize um laço for.' }) },
      { id: 'c15-2', description: 'Deve imprimir 2, 4, 6, 8, 10', validator: (_c, out) => ({ passed: out.includes('2') && out.includes('6') && out.includes('10'), message: 'Imprima os pares de 2 a 10.' }) },
    ],
  },
  {
    id: 'c-16',
    title: '16. Tabuada e Acumuladores com for',
    trackId: 'c',
    category: 'Laços de Repetição',
    description: 'Gere a tabuada do 7 e compreenda variáveis acumuladoras.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Tabuada Clássica

#### Habilidades
- Combinar contador de laço e multiplicação formatada com \`printf\`.`,
    initialCode: `#include <stdio.h>

int main() {
    int n = 7;
    // Imprima de 7 x 1 = 7 ate 7 x 5 = 35
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n = 7;
    for (int i = 1; i <= 5; i++) {
        printf("%d x %d = %d\\n", n, i, n * i);
    }
    return 0;
}`,
    instructions: 'Imprima os 5 primeiros termos da tabuada de 7 no formato: 7 x 1 = 7 até 7 x 5 = 35.',
    hints: ['printf("%d x %d = %d\\n", n, i, n * i);'],
    testCases: [
      { id: 'c16-1', description: 'Deve conter 7 x 1 = 7', expectedOutputSnippet: '7 x 1 = 7' },
      { id: 'c16-2', description: 'Deve conter 7 x 5 = 35', expectedOutputSnippet: '7 x 5 = 35' },
    ],
  },
  {
    id: 'c-17',
    title: '17. Laço while (Pré-Teste)',
    trackId: 'c',
    category: 'Laços de Repetição',
    description: 'Repita blocos enquanto uma condição permanecer verdadeira.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Quando Não Sabemos o Número Exato de Passos

#### Habilidades
- Utilizar \`while (condicao)\` evitando laços infinitos.

O \`while\` testa a condição **antes** de entrar no bloco.`,
    initialCode: `#include <stdio.h>

int main() {
    int energia = 100;
    int passos = 0;
    // Enquanto energia > 0, subtraia 25 e some 1 em passos.
    // Ao final, imprima: Passos: 4
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int energia = 100;
    int passos = 0;
    while (energia > 0) {
        energia -= 25;
        passos++;
    }
    printf("Passos: %d\\n", passos);
    return 0;
}`,
    instructions: 'Use while para descontar 25 de energia até zerar e imprima: Passos: 4',
    hints: ['while (energia > 0) { energia -= 25; passos++; }'],
    testCases: [
      { id: 'c17-1', description: 'Deve usar while', validator: (code) => ({ passed: /\bwhile\s*\(/.test(code), message: 'Utilize while.' }) },
      { id: 'c17-2', description: 'Deve imprimir Passos: 4', expectedOutputSnippet: 'Passos: 4' },
    ],
  },
  {
    id: 'c-18',
    title: '18. Laço do-while (Pós-Teste)',
    trackId: 'c',
    category: 'Laços de Repetição',
    description: 'Garanta que um bloco seja executado pelo menos uma vez.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 8,
    theory: `### Execução Garantida ao Menos Uma Vez

#### Habilidades
- Aplicar \`do { ... } while (condicao);\` em rotinas de validação e contagem.

Não esqueça o ponto e vírgula após \`while (...);\`.`,
    initialCode: `#include <stdio.h>

int main() {
    int tentativas = 0;
    // Use do-while incrementando tentativas ate tentativas == 3
    // Imprima: Tentativas: 3
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int tentativas = 0;
    do {
        tentativas++;
    } while (tentativas < 3);
    printf("Tentativas: %d\\n", tentativas);
    return 0;
}`,
    instructions: 'Implemente um laço do-while que conte até 3 e imprima: Tentativas: 3',
    hints: ['do { tentativas++; } while (tentativas < 3);'],
    testCases: [
      { id: 'c18-1', description: 'Deve usar do-while', validator: (code) => ({ passed: /\bdo\s*\{/.test(code) && /\bwhile\b/.test(code), message: 'Utilize do { ... } while (...);' }) },
      { id: 'c18-2', description: 'Deve imprimir Tentativas: 3', expectedOutputSnippet: 'Tentativas: 3' },
    ],
  },
  {
    id: 'c-19',
    title: '19. Controle Fino com break e continue',
    trackId: 'c',
    category: 'Laços de Repetição',
    description: 'Pule iterações com continue e interrompa laços com break.',
    difficulty: 'Iniciante',
    xp: 35,
    estimatedMinutes: 9,
    theory: `### Interrompendo ou Pulando Ciclos

#### Habilidades
- Usar \`continue\` para pular para a próxima iteração.
- Usar \`break\` para sair imediatamente do laço.`,
    initialCode: `#include <stdio.h>

int main() {
    int soma = 0;
    // Percorra i de 1 a 10. Pule o 5 com continue e pare com break se i > 7.
    // Some os i validos e imprima: Soma: 23
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int soma = 0;
    for (int i = 1; i <= 10; i++) {
        if (i == 5) continue;
        if (i > 7) break;
        soma += i;
    }
    printf("Soma: %d\\n", soma);
    return 0;
}`,
    instructions: 'Some os valores de 1 a 7 pulando o 5 (1+2+3+4+6+7 = 23) usando continue e break.',
    hints: ['if (i == 5) continue; e if (i > 7) break;'],
    testCases: [
      { id: 'c19-1', description: 'Deve usar continue e break', validator: (code) => ({ passed: /\bcontinue\b/.test(code) && /\bbreak\b/.test(code), message: 'Use continue e break.' }) },
      { id: 'c19-2', description: 'Deve imprimir Soma: 23', expectedOutputSnippet: 'Soma: 23' },
    ],
  },
  {
    id: 'c-20',
    title: '20. Simulador de Caixa Eletrônico (Notas)',
    trackId: 'c',
    category: 'Prática Guiada',
    description: 'Decomponha um valor em cédulas de R$ 100, R$ 50 e R$ 10 usando lógica inteira.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Problema Clássico de Decomposição Monetária

#### Habilidades
- Combinar divisões inteiras e operador resto \`%\` para calcular a menor quantidade de cédulas.`,
    initialCode: `#include <stdio.h>

int main() {
    int saque = 280;
    // Calcule quantas notas de 100, 50 e 10 sao necessarias
    // Imprima: 100:2 | 50:1 | 10:3
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int saque = 280;
    int n100 = (int)(saque / 100);
    saque %= 100;
    int n50 = (int)(saque / 50);
    saque %= 50;
    int n10 = (int)(saque / 10);
    printf("100:%d | 50:%d | 10:%d\\n", n100, n50, n10);
    return 0;
}`,
    instructions: 'Decomponha R$ 280 em notas de 100, 50 e 10 e imprima: 100:2 | 50:1 | 10:3',
    hints: ['Divida por 100 e pegue o resto com %= 100; repita para 50 e 10.'],
    testCases: [
      { id: 'c20-1', description: 'Deve exibir 100:2 | 50:1 | 10:3', expectedOutputSnippet: '100:2 | 50:1 | 10:3' },
    ],
  },
  {
    id: 'c-21',
    title: '21. Vetores (Arrays) 1D e Índices',
    trackId: 'c',
    category: 'Vetores & Matrizes',
    description: 'Armazene sequências homogêneas de dados em memória contígua.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Vetores na Linguagem C

#### Habilidades
- Declarar e inicializar um vetor \`int notas[4] = { ... };\`.
- Percorrer índices de \`0\` até \`n - 1\`.

\`\`\`c
int nums[] = {10, 20, 30};
int tam = sizeof(nums) / sizeof(nums[0]);
\`\`\``,
    initialCode: `#include <stdio.h>

int main() {
    int vendas[4] = {15, 25, 10, 30};
    // Some todos os elementos do vetor e imprima: Total: 80
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int vendas[4] = {15, 25, 10, 30};
    int total = 0;
    for (int i = 0; i < 4; i++) {
        total += vendas[i];
    }
    printf("Total: %d\\n", total);
    return 0;
}`,
    instructions: 'Percorra o vetor vendas com for e imprima: Total: 80',
    hints: ['for (int i = 0; i < 4; i++) total += vendas[i];'],
    testCases: [
      { id: 'c21-1', description: 'Deve imprimir Total: 80', expectedOutputSnippet: 'Total: 80' },
    ],
  },
  {
    id: 'c-22',
    title: '22. Maior e Menor Elemento de um Vetor',
    trackId: 'c',
    category: 'Vetores & Matrizes',
    description: 'Encontre extremos dentro de uma lista numérica.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Busca Linear por Extremos

#### Habilidades
- Inicializar \`maior\` e \`menor\` com o primeiro elemento \`vetor[0]\` — nunca com \`0\`, para suportar números negativos!`,
    initialCode: `#include <stdio.h>

int main() {
    int temps[5] = {18, 31, 12, 27, 22};
    // Encontre maior e menor e imprima: Menor: 12 | Maior: 31
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int temps[5] = {18, 31, 12, 27, 22};
    int menor = temps[0];
    int maior = temps[0];
    for (int i = 1; i < 5; i++) {
        if (temps[i] < menor) menor = temps[i];
        if (temps[i] > maior) maior = temps[i];
    }
    printf("Menor: %d | Maior: %d\\n", menor, maior);
    return 0;
}`,
    instructions: 'Encontre o menor e o maior valor em temps e imprima: Menor: 12 | Maior: 31',
    hints: ['Comece menor = temps[0] e maior = temps[0] e compare no loop.'],
    testCases: [
      { id: 'c22-1', description: 'Saída esperada: Menor: 12 | Maior: 31', expectedOutputSnippet: 'Menor: 12 | Maior: 31' },
    ],
  },
  {
    id: 'c-23',
    title: '23. Contagem Condicional em Vetores',
    trackId: 'c',
    category: 'Vetores & Matrizes',
    description: 'Conte quantos alunos atingiram a média mínima em um vetor de notas.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Filtrando Dados em Vetores

#### Habilidades
- Combinar laço \`for\` sobre vetor com contador condicional \`if\`.`,
    initialCode: `#include <stdio.h>

int main() {
    double notas[6] = {5.5, 7.0, 8.2, 6.4, 9.0, 7.5};
    // Conte quantas notas sao >= 7.0 e imprima: Aprovados: 4
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    double notas[6] = {5.5, 7.0, 8.2, 6.4, 9.0, 7.5};
    int aprovados = 0;
    for (int i = 0; i < 6; i++) {
        if (notas[i] >= 7.0) {
            aprovados++;
        }
    }
    printf("Aprovados: %d\\n", aprovados);
    return 0;
}`,
    instructions: 'Conte as notas >= 7.0 e imprima: Aprovados: 4',
    hints: ['Incremente aprovados++ quando notas[i] >= 7.0.'],
    testCases: [
      { id: 'c23-1', description: 'Deve imprimir Aprovados: 4', expectedOutputSnippet: 'Aprovados: 4' },
    ],
  },
  {
    id: 'c-24',
    title: '24. Matrizes 2D (Linhas e Colunas)',
    trackId: 'c',
    category: 'Vetores & Matrizes',
    description: 'Manipule tabelas bidimensionais com laços aninhados.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Matrizes em C

#### Habilidades
- Declarar matrizes \`int mat[linhas][colunas]\`.
- Percorrer com dois laços \`for\` aninhados (\`i\` para linhas, \`j\` para colunas).`,
    initialCode: `#include <stdio.h>

int main() {
    int mat[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    // Some todos os 6 elementos da matriz e imprima: Soma Matriz: 21
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int mat[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    int soma = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            soma += mat[i][j];
        }
    }
    printf("Soma Matriz: %d\\n", soma);
    return 0;
}`,
    instructions: 'Percorra a matriz 2x3 e imprima a soma total: Soma Matriz: 21',
    hints: ['Use i de 0 a 1 e j de 0 a 2 somando mat[i][j].'],
    testCases: [
      { id: 'c24-1', description: 'Deve imprimir Soma Matriz: 21', expectedOutputSnippet: 'Soma Matriz: 21' },
    ],
  },
  {
    id: 'c-25',
    title: '25. Diagonal Principal de Matriz Quadrada',
    trackId: 'c',
    category: 'Vetores & Matrizes',
    description: 'Extraia e some os elementos onde linha == coluna.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Propriedade da Diagonal Principal

#### Habilidades
- Identificar que na diagonal principal o índice da linha é igual ao da coluna (\`mat[i][i]\`).`,
    initialCode: `#include <stdio.h>

int main() {
    int m[3][3] = {
        {10, 2, 3},
        {4, 20, 6},
        {7, 8, 30}
    };
    // Calcule a soma da diagonal principal (10 + 20 + 30) e imprima: Diagonal: 60
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int m[3][3] = {
        {10, 2, 3},
        {4, 20, 6},
        {7, 8, 30}
    };
    int soma = 0;
    for (int i = 0; i < 3; i++) {
        soma += m[i][i];
    }
    printf("Diagonal: %d\\n", soma);
    return 0;
}`,
    instructions: 'Some a diagonal principal da matriz 3x3 e imprima: Diagonal: 60',
    hints: ['Basta um único for somando m[i][i].'],
    testCases: [
      { id: 'c25-1', description: 'Deve imprimir Diagonal: 60', expectedOutputSnippet: 'Diagonal: 60' },
    ],
  },
  {
    id: 'c-26',
    title: '26. Strings em C e Biblioteca <string.h>',
    trackId: 'c',
    category: 'Strings',
    description: 'Use strlen() e strcmp() para medir e comparar cadeias de caracteres.',
    difficulty: 'Intermediário',
    xp: 40,
    estimatedMinutes: 9,
    theory: `### Manipulação Segura de Strings em C

#### Habilidades
- Usar \`strlen(str)\` para obter o comprimento.
- Usar \`strcmp(a, b) == 0\` para comparar igualdade (em C não se usa \`==\` para strings!).`,
    initialCode: `#include <stdio.h>
#include <string.h>

int main() {
    char senha[] = "dualdev";
    char tentativa[] = "dualdev";
    // Verifique com strcmp se sao iguais e imprima tamanho e resultado:
    // Tamanho: 7 | Acesso Liberado
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>
#include <string.h>

int main() {
    char senha[] = "dualdev";
    char tentativa[] = "dualdev";
    int tam = (int)strlen(senha);
    if (strcmp(senha, tentativa) == 0) {
        printf("Tamanho: %d | Acesso Liberado\\n", tam);
    }
    return 0;
}`,
    instructions: 'Use strlen e strcmp para validar tentativa == senha e imprimir: Tamanho: 7 | Acesso Liberado',
    hints: ['strcmp(senha, tentativa) == 0 indica strings idênticas.'],
    testCases: [
      { id: 'c26-1', description: 'Deve usar strcmp e strlen', validator: (code) => ({ passed: code.includes('strcmp') && code.includes('strlen'), message: 'Use strlen e strcmp.' }) },
      { id: 'c26-2', description: 'Deve imprimir Tamanho: 7 | Acesso Liberado', expectedOutputSnippet: 'Tamanho: 7 | Acesso Liberado' },
    ],
  },
  {
    id: 'c-27',
    title: '27. Ordenação Clássica: Bubble Sort',
    trackId: 'c',
    category: 'Algoritmos',
    description: 'Ordene um vetor em ordem crescente usando trocas adjacentes.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 12,
    theory: `### Algoritmo da Bolha (Apostila de Fundamentos)

#### Habilidades
- Implementar dois laços aninhados comparando \`v[j] > v[j + 1]\`.
- Realizar troca (swap) usando variável auxiliar \`temp\`.`,
    initialCode: `#include <stdio.h>

int main() {
    int v[5] = {40, 10, 50, 20, 30};
    // Ordene em ordem crescente usando Bubble Sort e imprima o vetor separado por espacos
    // Saida esperada: 10 20 30 40 50
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int v[5] = {40, 10, 50, 20, 30};
    int n = 5;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (v[j] > v[j + 1]) {
                int temp = v[j];
                v[j] = v[j + 1];
                v[j + 1] = temp;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        printf("%d ", v[i]);
    }
    printf("\\n");
    return 0;
}`,
    instructions: 'Ordene o vetor {40, 10, 50, 20, 30} com Bubble Sort e imprima: 10 20 30 40 50',
    hints: ['Compare v[j] > v[j + 1] e troque usando int temp = v[j].'],
    testCases: [
      { id: 'c27-1', description: 'Saída ordenada: 10 20 30 40 50', expectedOutputSnippet: '10 20 30 40 50' },
    ],
  },
  {
    id: 'c-28',
    title: '28. Funções Modulares (void e com Retorno)',
    trackId: 'c',
    category: 'Modularização',
    description: 'Divida seu código em funções reutilizáveis com parâmetros tipados.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Procedimentos e Funções

#### Habilidades
- Criar funções com retorno (\`int\`, \`double\`) e procedimentos (\`void\`).
- Invocar funções a partir de \`main()\`.

Na modularização, cada função deve ter uma responsabilidade única e bem definida.`,
    initialCode: `#include <stdio.h>

// Crie a funcao int quadrado(int n) antes do main

int main() {
    printf("Resultado: %d\\n", quadrado(6));
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int quadrado(int n) {
    return n * n;
}

int main() {
    printf("Resultado: %d\\n", quadrado(6));
    return 0;
}`,
    instructions: 'Implemente a função int quadrado(int n) retornando n * n para imprimir: Resultado: 36',
    hints: ['int quadrado(int n) { return n * n; }'],
    testCases: [
      { id: 'c28-1', description: 'Deve definir função quadrado', validator: (code) => ({ passed: /int\s+quadrado\s*\(/.test(code), message: 'Defina int quadrado(int n).' }) },
      { id: 'c28-2', description: 'Deve imprimir Resultado: 36', expectedOutputSnippet: 'Resultado: 36' },
    ],
  },
  {
    id: 'c-29',
    title: '29. Passagem por Valor vs Escopo de Variáveis',
    trackId: 'c',
    category: 'Modularização',
    description: 'Entenda por que alterar um parâmetro comum não altera a variável original.',
    difficulty: 'Intermediário',
    xp: 45,
    estimatedMinutes: 10,
    theory: `### Cópia Local na Pilha de Execução

#### Habilidades
- Compreender que parâmetros normais em C recebem apenas uma **cópia** do valor original.`,
    initialCode: `#include <stdio.h>

void tentarAlterar(int x) {
    x = 99;
}

int main() {
    int original = 10;
    tentarAlterar(original);
    // Imprima: Original: 10
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

void tentarAlterar(int x) {
    x = 99;
}

int main() {
    int original = 10;
    tentarAlterar(original);
    printf("Original: %d\\n", original);
    return 0;
}`,
    instructions: 'Observe que tentarAlterar recebe apenas uma cópia. Imprima o valor de original: Original: 10',
    hints: ['printf("Original: %d\\n", original);'],
    testCases: [
      { id: 'c29-1', description: 'Deve imprimir Original: 10', expectedOutputSnippet: 'Original: 10' },
    ],
  },
  {
    id: 'c-30',
    title: '30. Recursividade: Fatorial',
    trackId: 'c',
    category: 'Modularização',
    description: 'Resolva problemas decompondo-os em subproblemas menores com caso-base.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 11,
    theory: `### Funções que Chamam a Si Mesmas

#### Habilidades
- Definir o **caso-base** (\`n <= 1\`) para evitar estouro de pilha.
- Escrever o passo recursivo \`n * fatorial(n - 1)\`.`,
    initialCode: `#include <stdio.h>

int fatorial(int n) {
    // Implemente o caso base e a chamada recursiva
    return 1;
}

int main() {
    printf("5! = %d\\n", fatorial(5));
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int fatorial(int n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}

int main() {
    printf("5! = %d\\n", fatorial(5));
    return 0;
}`,
    instructions: 'Complete a função recursiva fatorial(int n) para imprimir: 5! = 120',
    hints: ['if (n <= 1) return 1; return n * fatorial(n - 1);'],
    testCases: [
      { id: 'c30-1', description: 'Deve chamar fatorial recursivamente', validator: (code) => ({ passed: (code.match(/fatorial\s*\(/g) || []).length >= 3, message: 'Implemente chamada recursiva dentro de fatorial().' }) },
      { id: 'c30-2', description: 'Deve imprimir 5! = 120', expectedOutputSnippet: '5! = 120' },
    ],
  },
  {
    id: 'c-31',
    title: '31. Recursividade: Sequência de Fibonacci',
    trackId: 'c',
    category: 'Algoritmos',
    description: 'Calcule o enésimo termo de Fibonacci com recursão.',
    difficulty: 'Intermediário',
    xp: 50,
    estimatedMinutes: 11,
    theory: `### Fibonacci Recursivo

#### Habilidades
- Implementar múltiplos casos-base (\`n == 0\` e \`n == 1\`).`,
    initialCode: `#include <stdio.h>

int fib(int n) {
    // fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2)
    return 0;
}

int main() {
    printf("Fib(7) = %d\\n", fib(7));
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int fib(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    printf("Fib(7) = %d\\n", fib(7));
    return 0;
}`,
    instructions: 'Complete fib(n) para calcular e imprimir: Fib(7) = 13',
    hints: ['if (n <= 1) return n; return fib(n - 1) + fib(n - 2);'],
    testCases: [
      { id: 'c31-1', description: 'Deve imprimir Fib(7) = 13', expectedOutputSnippet: 'Fib(7) = 13' },
    ],
  },
  {
    id: 'c-32',
    title: '32. Introdução a Ponteiros (& e *)',
    trackId: 'c',
    category: 'Ponteiros & Memória',
    description: 'Armazene endereços de memória e altere variáveis indiretamente via ponteiro.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 12,
    theory: `### O Grande Diferencial da Linguagem C

#### Habilidades
- Obter o endereço de uma variável com \`&\` (\`&x\`).
- Declarar um ponteiro com \`*\` (\`int *p = &x;\`) e desreferenciar com \`*p\`.

\`\`\`c
int x = 10;
int *p = &x;
*p = 25; // altera x diretamente na memória!
\`\`\``,
    initialCode: `#include <stdio.h>

int main() {
    int x = 10;
    // Crie um ponteiro int *p apontando para &x
    // Altere o valor via *p para 50 e imprima: x = 50
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int x = 10;
    int *p = &x;
    *p = 50;
    printf("x = %d\\n", x);
    return 0;
}`,
    instructions: 'Crie um ponteiro int *p = &x, atribua *p = 50 e imprima o valor atualizado de x: x = 50',
    hints: ['int *p = &x; seguido de *p = 50;'],
    testCases: [
      { id: 'c32-1', description: 'Deve declarar ponteiro e usar &x', validator: (code) => ({ passed: /\*\s*p/.test(code) && code.includes('&x'), message: 'Use int *p = &x e *p = 50;' }) },
      { id: 'c32-2', description: 'Deve imprimir x = 50', expectedOutputSnippet: 'x = 50' },
    ],
  },
  {
    id: 'c-33',
    title: '33. Passagem por Referência com Ponteiros',
    trackId: 'c',
    category: 'Ponteiros & Memória',
    description: 'Modifique variáveis de fora da função passando seus endereços.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Alterando Variáveis Originais em C

#### Habilidades
- Receber ponteiros como parâmetros (\`void dobrar(int *n)\`).
- Enviar o endereço da variável na chamada (\`dobrar(&valor)\`).`,
    initialCode: `#include <stdio.h>

void dobrar(int *n) {
    // Dobre o valor apontado por n usando *n
}

int main() {
    int saldo = 150;
    dobrar(&saldo);
    printf("Saldo: %d\\n", saldo);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

void dobrar(int *n) {
    *n = *n * 2;
}

int main() {
    int saldo = 150;
    dobrar(&saldo);
    printf("Saldo: %d\\n", saldo);
    return 0;
}`,
    instructions: 'Implemente dobrar(int *n) multiplicando *n por 2 para imprimir: Saldo: 300',
    hints: ['*n = *n * 2;'],
    testCases: [
      { id: 'c33-1', description: 'Deve desreferenciar *n', validator: (code) => ({ passed: /\*\s*n/.test(code), message: 'Altere *n dentro de dobrar.' }) },
      { id: 'c33-2', description: 'Deve imprimir Saldo: 300', expectedOutputSnippet: 'Saldo: 300' },
    ],
  },
  {
    id: 'c-34',
    title: '34. Função Swap (Troca de Valores com Ponteiros)',
    trackId: 'c',
    category: 'Ponteiros & Memória',
    description: 'Troque o conteúdo de duas variáveis usando dois ponteiros.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Swap Real na Memória

#### Habilidades
- Implementar \`void trocar(int *a, int *b)\` com variável temporária \`temp\`.`,
    initialCode: `#include <stdio.h>

void trocar(int *a, int *b) {
    // Troque os valores apontados por a e b
}

int main() {
    int x = 10, y = 20;
    trocar(&x, &y);
    printf("x=%d y=%d\\n", x, y);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

void trocar(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 20;
    trocar(&x, &y);
    printf("x=%d y=%d\\n", x, y);
    return 0;
}`,
    instructions: 'Implemente a troca entre *a e *b para imprimir: x=20 y=10',
    hints: ['int temp = *a; *a = *b; *b = temp;'],
    testCases: [
      { id: 'c34-1', description: 'Deve imprimir x=20 y=10', expectedOutputSnippet: 'x=20 y=10' },
    ],
  },
  {
    id: 'c-35',
    title: '35. Registros com struct',
    trackId: 'c',
    category: 'Estruturas (struct)',
    description: 'Agrupe dados de tipos diferentes em uma única estrutura composta.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Agrupando Dados Relacionados

#### Habilidades
- Definir uma \`struct\` com campos heterogêneos.
- Acessar campos com o operador ponto (\`aluno.nome\`).

Em C, \`struct\` é o passo anterior às classes do C++: ela agrupa **dados**, mas ainda não possui métodos internos.`,
    initialCode: `#include <stdio.h>

struct Produto {
    char nome[40];
    double preco;
    int estoque;
};

int main() {
    struct Produto p1 = {"Teclado", 199.90, 5};
    // Imprima: Teclado | R$ 199.90
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

struct Produto {
    char nome[40];
    double preco;
    int estoque;
};

int main() {
    struct Produto p1 = {"Teclado", 199.90, 5};
    printf("%s | R$ %.2f\\n", p1.nome, p1.preco);
    return 0;
}`,
    instructions: 'Acesse os campos de p1 e imprima: Teclado | R$ 199.90',
    hints: ['printf("%s | R$ %.2f\\n", p1.nome, p1.preco);'],
    testCases: [
      { id: 'c35-1', description: 'Deve imprimir Teclado | R$ 199.90', expectedOutputSnippet: 'Teclado | R$ 199.90' },
    ],
  },
  {
    id: 'c-36',
    title: '36. Apelidando Tipos com typedef struct',
    trackId: 'c',
    category: 'Estruturas (struct)',
    description: 'Simplifique declarações de registros usando typedef.',
    difficulty: 'Avançado',
    xp: 55,
    estimatedMinutes: 11,
    theory: `### Código Mais Limpo com typedef

#### Habilidades
- Criar um novo nome de tipo com \`typedef struct { ... } NomeTipo;\` dispensando repetir \`struct\`.`,
    initialCode: `#include <stdio.h>

typedef struct {
    char nome[40];
    double n1;
    double n2;
} Aluno;

int main() {
    Aluno a = {"Marina", 8.0, 9.0};
    // Calcule a media do aluno e imprima: Marina: 8.50
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

typedef struct {
    char nome[40];
    double n1;
    double n2;
} Aluno;

int main() {
    Aluno a = {"Marina", 8.0, 9.0};
    double media = (a.n1 + a.n2) / 2.0;
    printf("%s: %.2f\\n", a.nome, media);
    return 0;
}`,
    instructions: 'Calcule a média de Marina a partir dos campos de a e imprima: Marina: 8.50',
    hints: ['double media = (a.n1 + a.n2) / 2.0;'],
    testCases: [
      { id: 'c36-1', description: 'Deve imprimir Marina: 8.50', expectedOutputSnippet: 'Marina: 8.50' },
    ],
  },
  {
    id: 'c-37',
    title: '37. Vetor de Structs (Cadastro em Memória)',
    trackId: 'c',
    category: 'Estruturas (struct)',
    description: 'Armazene e percorra múltiplos registros estruturados em um array.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Lista de Registros

#### Habilidades
- Combinar \`typedef struct\` com vetores para gerenciar coleções de entidades.`,
    initialCode: `#include <stdio.h>

typedef struct {
    char nome[30];
    int idade;
} Pessoa;

int main() {
    Pessoa grupo[3] = {
        {"Ana", 20},
        {"Bruno", 25},
        {"Carla", 22}
    };
    // Some as idades do grupo e imprima: Soma Idades: 67
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

typedef struct {
    char nome[30];
    int idade;
} Pessoa;

int main() {
    Pessoa grupo[3] = {
        {"Ana", 20},
        {"Bruno", 25},
        {"Carla", 22}
    };
    int soma = 0;
    for (int i = 0; i < 3; i++) {
        soma += grupo[i].idade;
    }
    printf("Soma Idades: %d\\n", soma);
    return 0;
}`,
    instructions: 'Percorra o vetor grupo e some todas as idades imprimindo: Soma Idades: 67',
    hints: ['Use grupo[i].idade dentro do laço for.'],
    testCases: [
      { id: 'c37-1', description: 'Deve imprimir Soma Idades: 67', expectedOutputSnippet: 'Soma Idades: 67' },
    ],
  },
  {
    id: 'c-38',
    title: '38. Busca Linear em Vetor',
    trackId: 'c',
    category: 'Algoritmos',
    description: 'Implemente uma função que retorna o índice de um elemento ou -1.',
    difficulty: 'Avançado',
    xp: 60,
    estimatedMinutes: 12,
    theory: `### Encontrando Elementos em Arrays

#### Habilidades
- Retornar o índice encontrado imediatamente (\`return i;\`) ou \`-1\` caso não exista.`,
    initialCode: `#include <stdio.h>

int buscar(int v[], int n, int alvo) {
    // Retorne o indice onde v[i] == alvo, ou -1 se nao achar
    return -1;
}

int main() {
    int codigos[5] = {101, 204, 309, 412, 550};
    printf("Indice: %d\\n", buscar(codigos, 5, 309));
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int buscar(int v[], int n, int alvo) {
    for (int i = 0; i < n; i++) {
        if (v[i] == alvo) return i;
    }
    return -1;
}

int main() {
    int codigos[5] = {101, 204, 309, 412, 550};
    printf("Indice: %d\\n", buscar(codigos, 5, 309));
    return 0;
}`,
    instructions: 'Implemente a busca linear em buscar() para imprimir: Indice: 2',
    hints: ['Percorra i de 0 até n - 1 comparando v[i] == alvo.'],
    testCases: [
      { id: 'c38-1', description: 'Deve imprimir Indice: 2', expectedOutputSnippet: 'Indice: 2' },
    ],
  },
  {
    id: 'c-39',
    title: '39. Verificação de Número Primo',
    trackId: 'c',
    category: 'Algoritmos',
    description: 'Construa uma função booleana em estilo C (retornando 1 ou 0) para primos.',
    difficulty: 'Avançado',
    xp: 65,
    estimatedMinutes: 13,
    theory: `### Lógica Booleana Clássica em C

#### Habilidades
- Em C tradicional, \`1\` representa verdadeiro e \`0\` representa falso.
- Testar divisores de \`2\` até \`n - 1\` (ou \`sqrt(n)\`).`,
    initialCode: `#include <stdio.h>

int ehPrimo(int n) {
    if (n < 2) return 0;
    // Teste divisores de 2 ate n - 1
    return 1;
}

int main() {
    printf("17 primo? %d | 18 primo? %d\\n", ehPrimo(17), ehPrimo(18));
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int ehPrimo(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main() {
    printf("17 primo? %d | 18 primo? %d\\n", ehPrimo(17), ehPrimo(18));
    return 0;
}`,
    instructions: 'Complete ehPrimo(int n) para imprimir: 17 primo? 1 | 18 primo? 0',
    hints: ['Se n % i == 0, retorne 0. Ao final do laço, retorne 1.'],
    testCases: [
      { id: 'c39-1', description: 'Saída esperada: 17 primo? 1 | 18 primo? 0', expectedOutputSnippet: '17 primo? 1 | 18 primo? 0' },
    ],
  },
  {
    id: 'c-40',
    title: '40. Projeto Final C: Relatório de Inventário',
    trackId: 'c',
    category: 'Projeto Final',
    description: 'Integre typedef struct, funções, laços e cálculos financeiros em C.',
    difficulty: 'Avançado',
    xp: 70,
    estimatedMinutes: 15,
    theory: `### Consolidação da Trilha C

#### Habilidades
- Unir \`typedef struct\`, vetores de registros e função dedicada para totalizar um estoque.`,
    initialCode: `#include <stdio.h>

typedef struct {
    char nome[30];
    double preco;
    int qtd;
} Item;

double calcularTotal(Item itens[], int n) {
    // Retorne a soma de (preco * qtd) de todos os itens
    return 0.0;
}

int main() {
    Item carrinho[3] = {
        {"Mouse", 80.0, 2},
        {"Cabo", 25.0, 4},
        {"Hub", 140.0, 1}
    };
    printf("Total Estoque: R$ %.2f\\n", calcularTotal(carrinho, 3));
    return 0;
}`,
    solutionCode: `#include <stdio.h>

typedef struct {
    char nome[30];
    double preco;
    int qtd;
} Item;

double calcularTotal(Item itens[], int n) {
    double total = 0.0;
    for (int i = 0; i < n; i++) {
        total += itens[i].preco * itens[i].qtd;
    }
    return total;
}

int main() {
    Item carrinho[3] = {
        {"Mouse", 80.0, 2},
        {"Cabo", 25.0, 4},
        {"Hub", 140.0, 1}
    };
    printf("Total Estoque: R$ %.2f\\n", calcularTotal(carrinho, 3));
    return 0;
}`,
    instructions: 'Complete calcularTotal() somando preco * qtd de cada item para imprimir: Total Estoque: R$ 400.00',
    hints: ['total += itens[i].preco * itens[i].qtd;'],
    testCases: [
      { id: 'c40-1', description: 'Deve imprimir Total Estoque: R$ 400.00', expectedOutputSnippet: 'Total Estoque: R$ 400.00' },
    ],
  },
];
