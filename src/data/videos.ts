import { TrackId, TrackVideoInfo, VideoResource } from '../types';

const PL_JAVA = 'PLHz_AreHm4dkI2ZdjTwZA4mPMxWTfNSpR';
const PL_PY1 = 'PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6';
const PL_PY2 = 'PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye';
const PL_PY3 = 'PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH';
const PL_JS = 'PLHz_AreHm4dlsK3Nr9GVvXCbpQyHQl1o1';
const PL_HTML1 = 'PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n';
const PL_HTML2 = 'PL6Jz-JGehwchZlCN-tl8QtWrFPvJSQVv5';
const PL_HTML3 = 'PLHz_AreHm4dmcAviDwiGgHbeEJToxbOpZ';
const PL_HTML4 = 'PLW2I4Qj5IcjU';
const PL_HTML5 = 'PLZcTjnKVgu-Y';
const PL_ALGO = 'PLHz_AreHm4dmSj0MHol_aoNYCSGFqvfXV';
const PL_CPP = 'PLx4x_zx8csUjczg1qPHavU1vw1IkBcm40';
const PL_SQL = 'PLHz_AreHm4dkBs-795Dsgvau_ekxg8g1r';
const PL_REACT = 'PLnDvRpP8BneyVA0SZ2okm-QBojomniQVO';
const PL_NODE = 'PLJ_KhUnlXUPtbtLwaxxUxHqvcNQndmI4B';

export const TRACK_VIDEO_PLAYLISTS: Record<TrackId, TrackVideoInfo> = {
  java: {
    title: 'Curso de Java Completo — Curso em Vídeo',
    channel: 'Curso em Vídeo (Gustavo Guanabara)',
    description:
      'Acompanhe a trilha oficial de Java do Curso em Vídeo em português, desde os primeiros comandos até métodos, vetores e orientação a objetos.',
    introVideoId: 'sTX0UEplF54',
    playlistId: PL_JAVA,
    isCursoEmVideo: true,
  },
  python: {
    title: 'Curso de Python 3 (Mundos 1, 2 e 3) — Curso em Vídeo',
    channel: 'Curso em Vídeo (Gustavo Guanabara)',
    description:
      'Formação completa em Python 3 com Gustavo Guanabara: fundamentos, condicionais, laços, listas, tuplas, dicionários e funções.',
    introVideoId: 'S9uPNppGsGo',
    playlistId: PL_PY1,
    isCursoEmVideo: true,
  },
  javascript: {
    title: 'Curso Grátis de JavaScript Moderno — Curso em Vídeo',
    channel: 'Curso em Vídeo (Gustavo Guanabara)',
    description:
      'Aprenda JavaScript e ECMAScript com o Curso em Vídeo, complementado por aulas práticas de ES6+ (Arrow Functions, Map, Filter e Reduce).',
    introVideoId: 'Ptbk2af68e8',
    playlistId: PL_JS,
    isCursoEmVideo: true,
  },
  c: {
    title: 'Linguagem C & Algoritmos Estruturados',
    channel: 'Pietro Martins · Programação Descomplicada · Curso em Vídeo',
    description:
      'Como o Curso em Vídeo não possui curso exclusivo de C, reunimos as melhores aulas em português de Linguagem C junto à base de Algoritmos do Guanabara.',
    introVideoId: '2w8GYzBjNj8',
    playlistId: PL_ALGO,
    isCursoEmVideo: false,
  },
  cpp: {
    title: 'Curso Completo de C++ (Fundamentos à POO)',
    channel: 'CFBCursos (Prof. Bruno Campos)',
    description:
      'Playlist completa em português cobrindo std::cout, STL (std::vector, algorithm), referências, ponteiros e os 4 pilares da POO em C++.',
    introVideoId: 'nUQKr-ey86Y',
    playlistId: PL_CPP,
    isCursoEmVideo: false,
  },
  csharp: {
    title: 'Curso Completo de C# e .NET',
    channel: 'CFBCursos · Dev Will · BitByStep Português',
    description:
      'Videoaulas selecionadas em português para dominar C# moderno: variáveis, coleções List<T>, POO, propriedades, interfaces, exceções e LINQ.',
    introVideoId: 'dVzJ3bx68FA',
    isCursoEmVideo: false,
  },
  html: {
    title: 'Curso de HTML5 e CSS3 (Módulos 1 a 4) — Curso em Vídeo',
    channel: 'Curso em Vídeo (Gustavo Guanabara)',
    description:
      'Curso atualizado de HTML5 semântico do Curso em Vídeo: títulos, listas, links, imagens, tabelas, formulários e multimídia.',
    introVideoId: 'Ejkb_YpuHWs',
    playlistId: PL_HTML1,
    isCursoEmVideo: true,
  },
  css: {
    title: 'Curso de CSS3, Flexbox & Grid (Módulos 2 e 5) — Curso em Vídeo',
    channel: 'Curso em Vídeo (Gustavo Guanabara)',
    description:
      'Domine cores, tipografia, Box Model, sombras, Flexbox e CSS Grid Layout com as aulas oficiais do Curso em Vídeo.',
    introVideoId: 'vPNIAJ9B4hg',
    playlistId: PL_HTML2,
    isCursoEmVideo: true,
  },
  sql: {
    title: 'Curso de Banco de Dados MySQL — Curso em Vídeo',
    channel: 'Curso em Vídeo (Gustavo Guanabara)',
    description:
      'Aprenda SQL na prática em português: SELECT, WHERE, LIKE, agregações, GROUP BY, INNER/LEFT JOIN, INSERT, UPDATE, DELETE, CREATE e ALTER TABLE.',
    introVideoId: 'Ofktsne-utM',
    playlistId: PL_SQL,
    isCursoEmVideo: true,
  },
  react: {
    title: 'Curso de React Completo — Hora de Codar',
    channel: 'Matheus Battisti (Hora de Codar)',
    description:
      'Construa interfaces reativas com JSX, componentes, props, children, renderização condicional, listas, useState, useEffect, formulários e State Lift.',
    introVideoId: 'FXqX7oof0I4',
    playlistId: PL_REACT,
    isCursoEmVideo: false,
  },
  nodejs: {
    title: 'Curso de Node.js para Back-end — Guia do Programador',
    channel: 'Victor Lima (Guia do Programador) · CFBCursos',
    description:
      'Domine JavaScript no servidor: process, módulos nativos (os, path, fs, crypto, events), async/await, servidores HTTP e rotas JSON.',
    introVideoId: 'LLqq6FemMNQ',
    playlistId: PL_NODE,
    isCursoEmVideo: false,
  },
  github: {
    title: 'Curso de Git e GitHub Completo — Curso em Vídeo',
    channel: 'Curso em Vídeo (Gustavo Guanabara) · Exemplos Práticos',
    description:
      'Aprenda versionamento, repositórios, branches, Pull Requests, Issues, Markdown, GitHub Actions (CI/CD), GitHub Pages e segurança em português.',
    introVideoId: 'xEKo29OWILE',
    playlistId: 'PLHz_AreHm4dm7ZULPAmadvNhH6vk9oNZA',
    isCursoEmVideo: true,
  },
};

export const LESSON_VIDEOS: Record<string, VideoResource> = {
  // ================= JAVA (20) =================
  'java-intro': {
    videoId: 'sTX0UEplF54',
    title: 'Curso de Java #01 - História do Java',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-class-main': {
    videoId: 'ijXXaIYsVx4',
    title: 'Curso de Java #04 - Primeiro Programa em Java',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-variables': {
    videoId: 'JEAQeT7YGs4',
    title: 'Curso de Java #06 - Tipos Primitivos e Manipulação de Dados',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-operators': {
    videoId: 'W9V5wtOOZHs',
    title: 'Curso de Java #07 - Operadores Aritméticos e Classe Math',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-conditionals': {
    videoId: 'wW3eve4vTMc',
    title: 'Curso de Java #09 - Estruturas Condicionais (Parte 1)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-switch': {
    videoId: 'oNSrBld06qs',
    title: 'Curso de Java #10 - Estruturas Condicionais (Parte 2)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-loops-while': {
    videoId: '2fawKjR8d4c',
    title: 'Curso de Java #11 - Estruturas de Repetição (Parte 1 - while)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-loops-for': {
    videoId: 'XLqPZh6n8IA',
    title: 'Curso de Java #13 - Estruturas de Repetição (Parte 3 - for)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-methods-params': {
    videoId: 'EuxmbXZCFVQ',
    title: 'Curso de Java #15 - Métodos em Java',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-methods-return': {
    videoId: 'Fh5s0RUjhmQ',
    title: 'Exercícios de Java #15 - Métodos e Retorno de Valores',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-arrays': {
    videoId: 'KAS94-Lcboc',
    title: 'Curso de Java #14 - Vetores (Arrays)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-arrays-iteration': {
    videoId: '6YxJOIxJyKo',
    title: 'Exercícios de Java #14 - Iterando sobre Vetores',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-for-each': {
    videoId: 'KAS94-Lcboc',
    title: 'Curso de Java #14 - Vetores e For-Each em Java',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-strings-methods': {
    videoId: 'Dkw2e8j6nhY',
    title: 'Manipulando Strings em Java #19',
    channel: 'Tiago Aguiar',
  },
  'java-string-comparison': {
    videoId: 'xHgnlic7fj8',
    title: 'Curso de Java #08 - Operadores Lógicos, Relacionais e equals()',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-math': {
    videoId: 'dEuQBmHXRnY',
    title: 'Exercícios de Java #07 - Operadores e Classe Math',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-type-casting': {
    videoId: '7XPR-v1Fzjw',
    title: 'Exercícios de Java #06 - Conversão de Tipos e Primitivos',
    channel: 'Curso em Vídeo',
    playlistId: PL_JAVA,
  },
  'java-arrays-bidimensional': {
    videoId: 'hkE9WrjpAAk',
    title: 'Curso de Algoritmos #15 - Matrizes Bidimensionais',
    channel: 'Curso em Vídeo',
    playlistId: PL_ALGO,
  },
  'java-methods-overload': {
    videoId: '6i-_R5cAcEc',
    title: 'Curso POO Java #04b - Métodos Getter, Setter e Construtor',
    channel: 'Curso em Vídeo',
  },
  'java-desafio-final': {
    videoId: 'wNaoX6VOj54',
    title: 'Curso POO Java #02b - Criando Classes e Projetos na Prática',
    channel: 'Curso em Vídeo',
  },

  // ================= PYTHON (20) =================
  'py-intro': {
    videoId: '31llNGKWDdo',
    title: 'Curso Python #04 - Primeiros comandos em Python 3',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY1,
  },
  'py-vars-types': {
    videoId: 'hdDHg1p3YVc',
    title: 'Curso Python #06 - Tipos Primitivos e Saída de Dados',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY1,
  },
  'py-input-output': {
    videoId: 'FNqdV5Zb_5Q',
    title: 'Exercício Python #002 - Respondendo ao Usuário',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY1,
  },
  'py-operators': {
    videoId: 'Vw6gLypRKmY',
    title: 'Curso Python #07 - Operadores Aritméticos',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY1,
  },
  'py-conditionals': {
    videoId: 'K10u3XIf1-Q',
    title: 'Curso Python #10 - Condições (Parte 1)',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY1,
  },
  'py-logical-ops': {
    videoId: 'j9bYDjaAYzw',
    title: 'Curso Python #12 - Condições Aninhadas (if / elif / else)',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY2,
  },
  'py-loops-while': {
    videoId: 'LH6OIn2lBaI',
    title: 'Curso Python #14 - Estrutura de repetição while',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY2,
  },
  'py-loops-range': {
    videoId: 'cL4YDtFnCt4',
    title: 'Curso Python #13 - Estrutura de repetição for',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY2,
  },
  'py-lists': {
    videoId: 'N1hTsbW50eM',
    title: 'Curso Python #17 - Listas (Parte 1)',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },
  'py-lists-methods': {
    videoId: 'q8Z1cRdJnfk',
    title: 'Exercício Python #078 - Maior e Menor valores na Lista',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },
  'py-lists-slicing': {
    videoId: 'a7DH88vk2Sk',
    title: 'Curso Python #09 - Manipulando Texto e Fatiamento (Slicing)',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY1,
  },
  'py-functions': {
    videoId: 'ezfr9d7wd_k',
    title: 'Curso Python #20 - Funções (Parte 1)',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },
  'py-functions-return': {
    videoId: 'etjJ_4Eqrk8',
    title: 'Curso Python #21 - Funções (Parte 2 - Return)',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },
  'py-strings-methods': {
    videoId: 'EQQt-6QqXOs',
    title: 'Exercício Python #022 - Analisador de Textos',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY1,
  },
  'py-tuples': {
    videoId: '0LB3FSfjvao',
    title: 'Curso Python #16 - Tuplas Imutáveis',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },
  'py-dicts': {
    videoId: 'ZWj8o692qGY',
    title: 'Curso Python #19 - Dicionários',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },
  'py-dicts-methods': {
    videoId: 'HipQYUk4koA',
    title: 'Exercício Python #090 - Dicionário em Python na Prática',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },
  'py-list-comprehension': {
    videoId: 'M2zL6LnQwkw',
    title: 'O que é e como usar List Comprehension no Python',
    channel: 'Hashtag Programação',
  },
  'py-lambdas': {
    videoId: 'xmMXULd0dxc',
    title: 'Como Usar as Funções Lambda no Python',
    channel: 'Hashtag Programação',
  },
  'py-desafio-final': {
    videoId: 'Kbs97l38vVQ',
    title: 'Exercício Python #105 - Analisando e Gerando Dicionários',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY3,
  },

  // ================= JAVASCRIPT (20) =================
  'js-intro': {
    videoId: 'OmmJBfcMJA8',
    title: 'Curso JavaScript #04 - Criando o seu primeiro script',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-variables': {
    videoId: 'Vbabsye7mWo',
    title: 'Curso JavaScript #05 - Variáveis e Tipos Primitivos',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-template-literals': {
    videoId: 'OJgu_KCCUSY',
    title: 'Curso JavaScript #06 - Tratamento de Dados e Template Strings',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-operators': {
    videoId: 'hZG9ODUdxHo',
    title: 'Curso JavaScript #07 - Operadores (Parte 1)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-conditionals': {
    videoId: 'cOdG4eACN2A',
    title: 'Curso JavaScript #11 - Condições (Parte 1)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-ternary': {
    videoId: 'BP63NhITvao',
    title: 'Curso JavaScript #08 - Operadores (Parte 2 - Lógicos e Ternário)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-switch': {
    videoId: 'EEStcIe8rAM',
    title: 'Curso JavaScript #12 - Condições (Parte 2 - switch)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-loops-for': {
    videoId: 'eX-lkN_Zahc',
    title: 'Curso JavaScript #14 - Repetições (Parte 2 - for)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-loops-while': {
    videoId: '5rZqYPKIwkY',
    title: 'Curso JavaScript #13 - Repetições (Parte 1 - while)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-functions': {
    videoId: 'mc3TKp2XzhI',
    title: 'Curso JavaScript #16 - Funções',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-arrow-functions': {
    videoId: 'khlpCir4auw',
    title: 'Arrow Functions em JavaScript na Prática',
    channel: 'Hashtag Programação',
  },
  'js-arrays': {
    videoId: 'XdkW62tkAgU',
    title: 'Curso JavaScript #15 - Variáveis Compostas (Arrays)',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-array-push-pop': {
    videoId: 'XdkW62tkAgU',
    title: 'Curso JavaScript #15 - Arrays, Índices e Métodos',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-array-methods-map': {
    videoId: 'mgnSSwgTiFU',
    title: 'Curso de JavaScript #04 - Map, Filter & Reduce',
    channel: 'Felipe Rocha • Full Stack Club',
  },
  'js-array-methods-filter': {
    videoId: 'A8ATE1d_2xM',
    title: 'Array map, filter e reduce — Programação Funcional em JS',
    channel: 'Vinicius Dacal',
  },
  'js-array-methods-reduce': {
    videoId: 'Ar2cMgpjkLM',
    title: 'Aprenda Map, Reduce e Filter na Prática em JavaScript',
    channel: 'DevClub | Programação',
  },
  'js-objects': {
    videoId: 'roP93FA-NgU',
    title: 'Curso JavaScript #17 - Próximos Passos e Objetos',
    channel: 'Curso em Vídeo',
    playlistId: PL_JS,
  },
  'js-destructuring': {
    videoId: 'ruoHSuTKp-U',
    title: 'Desestruturação no JavaScript (Destructuring Assignment)',
    channel: 'Mayk Brito',
  },
  'js-spread-operator': {
    videoId: 'S1_THoiTBvU',
    title: 'Destructuring + Rest e Spread Operator em JavaScript',
    channel: 'Kevin Beltrão',
  },
  'js-desafio-final': {
    videoId: 'mgnSSwgTiFU',
    title: 'Pipeline de Dados com Map, Filter e Reduce em JavaScript',
    channel: 'Felipe Rocha • Full Stack Club',
  },

  // ================= C (40) =================
  'c-1': {
    videoId: 'eK9lfMmkDe0',
    title: 'Linguagem C - Aula 2.1 - Saída de dados com printf',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-2': {
    videoId: 'tfLC_huv-Ko',
    title: 'Linguagem C - Aula 3.1 - Variáveis e atribuição de dados',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-3': {
    videoId: 'jUmg_XgQ1Tc',
    title: 'C Basics #008 - Formatando números e mensagens com printf()',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-4': {
    videoId: '4x7Qht5Dmcw',
    title: 'Linguagem C - Aula 6.2 - Strings e texto (char[]) em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-5': {
    videoId: 'GdjGrVjRgTI',
    title: 'Linguagem C - Aula 06 - Constantes (#define e const)',
    channel: 'Programação Descomplicada',
  },
  'c-6': {
    videoId: 'kksV1wmnBe8',
    title: 'Linguagem C - Aula 3.2 - Cálculos e Operadores em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-7': {
    videoId: 'RDrfZ-7WE8c',
    title: 'Curso de Algoritmos #03 - Operadores e Precedência',
    channel: 'Curso em Vídeo',
    playlistId: PL_ALGO,
  },
  'c-8': {
    videoId: 'kksV1wmnBe8',
    title: 'Linguagem C - Aula 3.2 - Expressões e Conversões Numéricas',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-9': {
    videoId: 'v2nCgGSVCeE',
    title: 'Curso de Algoritmos #06 - Exercícios Práticos (IMC e Cálculos)',
    channel: 'Curso em Vídeo',
    playlistId: PL_ALGO,
  },
  'c-10': {
    videoId: 'MGUpDTEc3SM',
    title: 'Linguagem C - Aula 4.2 - Comandos IF e ELSE em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-11': {
    videoId: 'uGkX7tdqV8A',
    title: 'Linguagem C - Aula 4.1.1 - Operações lógicas (E, OU, NÃO)',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-12': {
    videoId: 'yIHieUJH2wI',
    title: 'Linguagem C - Exercício: Nota final e decisões condicionais',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-13': {
    videoId: 'xgwrJNZGo24',
    title: 'Linguagem C - Aula 4.3 - Comando SWITCH-CASE em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-14': {
    videoId: 'kvvqxAzxMxE',
    title: 'Linguagem C - Exercício: Cálculo Salarial e Folha',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-15': {
    videoId: 'F3Kn4iyrrEA',
    title: 'Linguagem C - Aula 5.3 - Laço contado for em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-16': {
    videoId: 'zlb1auuhnY8',
    title: 'Linguagem C - Exercício: Tabuadas com laços de repetição',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-17': {
    videoId: 'FhM-rXPALL8',
    title: 'Linguagem C - Aula 5.1 - Comando while em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-18': {
    videoId: 'GGHR93PKsXc',
    title: 'Linguagem C - Aula 5.2 - Comandos do & while em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-19': {
    videoId: 'pbcFe8t35w4',
    title: 'Reforço em Linguagem C - Controle de Repetições',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-20': {
    videoId: 'WJQz20i7CyI',
    title: 'Curso de Algoritmos #11 - Estruturas de Repetição Aplicadas',
    channel: 'Curso em Vídeo',
    playlistId: PL_ALGO,
  },
  'c-21': {
    videoId: '5fSf9xSJK7c',
    title: 'Linguagem C - Aula 6.1 - Vetores (Arrays) em Linguagem C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-22': {
    videoId: 'j9473xQ39vY',
    title: 'Curso de Algoritmos #14 - Vetores e Análise de Sequências',
    channel: 'Curso em Vídeo',
    playlistId: PL_ALGO,
  },
  'c-23': {
    videoId: 'KZboOwyfQYo',
    title: 'Linguagem C (Revisão) - Vetores, Matrizes e Registros',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-24': {
    videoId: '8d1bH8bkj5Q',
    title: 'Linguagem C - Aula 7 - Matrizes e Arrays Multidimensionais',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-25': {
    videoId: 'hkE9WrjpAAk',
    title: 'Curso de Algoritmos #15 - Matrizes e Diagonais',
    channel: 'Curso em Vídeo',
    playlistId: PL_ALGO,
  },
  'c-26': {
    videoId: '4x7Qht5Dmcw',
    title: 'Linguagem C - Aula 6.2 - Trabalhando com Strings em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-27': {
    videoId: 'xw9DxhxP5S4',
    title: 'Curso de Programação C - Algoritmo de Ordenação Bubble Sort',
    channel: 'Programe seu Futuro',
  },
  'c-28': {
    videoId: 'jd9PABbIvbA',
    title: 'Linguagem C - Aula 9.1 - Funções e Procedimentos em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-29': {
    videoId: 'KoNehy7rn8U',
    title: 'Curso de Algoritmos #12 - Procedimentos e Escopo',
    channel: 'Curso em Vídeo',
    playlistId: PL_ALGO,
  },
  'c-30': {
    videoId: '1kBiqUCN888',
    title: 'Programar em C - Funções Recursivas (Aula 35)',
    channel: 'De aluno para aluno',
  },
  'c-31': {
    videoId: '_CErwzBtipA',
    title: 'Linguagem C - Exercício: Sequência de Fibonacci',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-32': {
    videoId: 'SJzd9x2S2yg',
    title: 'Linguagem C | Aula 55 - Ponteiros: Conceitos (& e *)',
    channel: 'Programação Descomplicada',
  },
  'c-33': {
    videoId: '1Hgl4TU8CB0',
    title: 'Ponteiros em C: Entendendo Endereços e Referências',
    channel: 'WR Kits',
  },
  'c-34': {
    videoId: 'M4Xh70Fgnyg',
    title: 'Ponteiros na Linguagem C - Passagem por Referência e Troca',
    channel: 'Programe seu Futuro',
  },
  'c-35': {
    videoId: '-SgbvUL2UVc',
    title: 'Linguagem C - Aula 8 - Structs (Registros) em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-36': {
    videoId: 'OPa3tY4ne38',
    title: 'C Basics #004 - Vetores, Matrizes e Registros (typedef struct)',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-37': {
    videoId: '-SgbvUL2UVc',
    title: 'Linguagem C - Aula 8 - Cadastro com Vetor de Structs',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-38': {
    videoId: 'sCna7m3M4rw',
    title: 'Programe em C do Zero - Busca Sequencial (Linear) em Vetores',
    channel: 'DesCOMPlica, Oliba!',
  },
  'c-39': {
    videoId: 'c2S4G7SyU5w',
    title: 'Linguagem C - Exercício: Números Primos em C',
    channel: 'Pietro Martins De Oliveira',
  },
  'c-40': {
    videoId: 'T7DnjHiSdbE',
    title: 'Linguagem C - Estruturas, Ponteiros e Projetos Integrados',
    channel: 'Pietro Martins De Oliveira',
  },

  // ================= C++ (40) =================
  'cpp-1': {
    videoId: 'JIZOkmyPbOM',
    title: 'Curso de C++ #03 - Estrutura básica de um programa em C++',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-2': {
    videoId: 'hur9N6pHEbU',
    title: 'Curso de C++ #04 - Variáveis em C++',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-3': {
    videoId: 'OAN6M79EfBE',
    title: 'Curso de C++ #82 - Manipulação de Strings',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-4': {
    videoId: 'vNbWKn5maDU',
    title: 'Curso de C++ #101 - Biblioteca iomanip (fixed e setprecision)',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-5': {
    videoId: 'o44fNZn4zNw',
    title: 'Curso de C++ #05 - Constantes #Define e Declarações',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-6': {
    videoId: 'yjTxGPznb1w',
    title: 'Curso de C++ #09 - Comando de decisão IF ELSE',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-7': {
    videoId: 'PB6MrnJ3m34',
    title: 'Curso de C++ #13 - Comando Switch Case',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-8': {
    videoId: 'J0Gl-uhg6No',
    title: 'Curso de C++ #17 - Comando de loop FOR',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-9': {
    videoId: 'J0Gl-uhg6No',
    title: 'Curso de C++ #17 - Laço FOR e Tabuadas',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-10': {
    videoId: 'MZ50NMD16ek',
    title: 'Curso de C++ #16 - Comando de loop Do While e While',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-11': {
    videoId: 'Deoa8iXrBzI',
    title: 'Curso de C++ #42 - STL Vector (Arrays Dinâmicos)',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-12': {
    videoId: 'H72C4QbZ9JY',
    title: 'Curso de C++ #58 - FOR com base em intervalo (Range-Based)',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-13': {
    videoId: 'tOebd4A-uCU',
    title: 'Curso de C++ #95 - Biblioteca Algorithm (std::sort e STL)',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-14': {
    videoId: 'xw9DxhxP5S4',
    title: 'Algoritmo de Ordenação Bubble Sort na Prática',
    channel: 'Programe seu Futuro',
  },
  'cpp-15': {
    videoId: '_KRI19Acxww',
    title: 'Curso de C++ #19 - Array bidimensional / Matriz',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-16': {
    videoId: 'cIZLMjlgmbU',
    title: 'Curso de C++ #24 - Argumentos Padrão em Funções',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-17': {
    videoId: 'uB3Gm0QrgRw',
    title: 'Curso de C++ #22 - Funções e Parâmetros',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-18': {
    videoId: 'QrDY5OXfqkE',
    title: 'Curso de C++ #36 - Referências e Ponteiros',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-19': {
    videoId: 'KuipEEelnpU',
    title: 'Curso de C++ #25 - Funções recursivas (recursividade)',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-20': {
    videoId: 'JLDuxLRjBK4',
    title: 'Curso de C++ #18 - Percorrendo Arrays e Vetores',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-21': {
    videoId: 'cfxomq212GA',
    title: 'Curso de C++ #33 - Structs e Métodos',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-22': {
    videoId: 'vTBIjkr17ss',
    title: 'Curso de C++ #44 - POO: Classes, public, private, métodos',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-23': {
    videoId: 'Llb0OvfW7ws',
    title: 'Curso de C++ #45 - POO: Construtores em C++',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-24': {
    videoId: 'WbLgwnh95ks',
    title: 'Curso de C++ #46 - POO: Encapsulamento, Get e Set',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-25': {
    videoId: 'TLQzg0b-AY4',
    title: 'Curso de C++ #47 - POO: Herança em C++',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-26': {
    videoId: 'IjKWDR0MViA',
    title: 'Curso de C++ #67 - POO: Herança, Virtual e Override',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-27': {
    videoId: '12mlgqhI3p8',
    title: 'Curso de C++ #56 - Membros static e Armazenamento',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-28': {
    videoId: 'hYp2Ki1u3ms',
    title: 'Curso de C++ #65 - POO: Encapsulamento na Prática',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-29': {
    videoId: 'oqQRZ6moc2k',
    title: 'Curso de C++ #64 - POO: Classes em C++ Moderno',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-30': {
    videoId: 'gA4gR40mgxs',
    title: 'Curso de C++ #69 - Algoritmo FIND e Buscas',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-31': {
    videoId: 'nWge11j40NM',
    title: 'Curso de C++ #63 - Algoritmo FOR_EACH e Acumulação',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-32': {
    videoId: 'JLDuxLRjBK4',
    title: 'Curso de C++ #18 - Contagem e Análise em Vetores',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-33': {
    videoId: 'iGefBkjV3wA',
    title: 'Curso de C++ #97 - Biblioteca Algorithm (Parte 2)',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-34': {
    videoId: 'KUUXv6rBCrY',
    title: 'Algoritmos de Busca — Busca Linear e Busca Binária',
    channel: 'Giovanna Moeller',
  },
  'cpp-35': {
    videoId: '_KRI19Acxww',
    title: 'Curso de C++ #19 - Matrizes e Índices Bidimensionais',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-36': {
    videoId: 'wX2gozSqHfU',
    title: 'Curso de C++ #66 - POO: Métodos e Sobrecarga',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-37': {
    videoId: 'TLQzg0b-AY4',
    title: 'Curso de C++ #47 - Herança e Especialização de Classes',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-38': {
    videoId: '5VBWe6BXzRo',
    title: 'Exercício de Lógica — Detector de Palíndromos',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY2,
  },
  'cpp-39': {
    videoId: 'QqYs-XygSiQ',
    title: 'Curso de C++ #98 - Biblioteca Algorithm e Rankings',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },
  'cpp-40': {
    videoId: 'oqQRZ6moc2k',
    title: 'Curso de C++ #64 - Projeto Orientado a Objetos em C++ Moderno',
    channel: 'CFBCursos',
    playlistId: PL_CPP,
  },

  // ================= C# (40) =================
  'cs-1': {
    videoId: '2cGjyyw5ifQ',
    title: 'Primeiro programa no padrão C# .NET - Aula 02',
    channel: 'CFBCursos',
  },
  'cs-2': {
    videoId: 'cdty0aGGcOE',
    title: 'Interpolação de strings ($"") com C#',
    channel: 'TreinaWeb',
  },
  'cs-3': {
    videoId: '7NXfZO8mAaE',
    title: 'Curso C# Completo 2025 - Aula 10 - Criando Variáveis no C#',
    channel: 'Dev Will',
  },
  'cs-4': {
    videoId: '5djH_ev6gLI',
    title: 'Interpolação e Manipulação de Strings em C#',
    channel: 'Luis Felipe (LuisDev)',
  },
  'cs-5': {
    videoId: 'f8rDk6nJ9DE',
    title: 'Operadores e Operações - Curso C# Aula 05',
    channel: 'CFBCursos',
  },
  'cs-6': {
    videoId: 'Ojm98Gg1rVw',
    title: 'Condicional IF-ELSE - Curso Programação Completo C# Aula 13',
    channel: 'CFBCursos',
  },
  'cs-7': {
    videoId: 'uEs8WkR92pY',
    title: 'Curso de C# - Aula 08 - Estrutura Switch',
    channel: 'Portal Hugo Cursos',
  },
  'cs-8': {
    videoId: 'Ztf26D0GvE0',
    title: 'Curso C# - Operadores, Expressões e Cálculos Salariais',
    channel: 'Márcio Fessini',
  },
  'cs-9': {
    videoId: 'cG1VokOCoJA',
    title: 'Loop FOR / Estruturas de iteração - Curso C# Aula 19',
    channel: 'CFBCursos',
  },
  'cs-10': {
    videoId: 'cIIJ-Gb4k6o',
    title: 'Loop DO WHILE / Estruturas de iteração - Curso C# Aula 21',
    channel: 'CFBCursos',
  },
  'cs-11': {
    videoId: 'OmLL6Py_GHc',
    title: 'Curso de C# e .NET 8 | Foreach e Arrays | Aula #15',
    channel: 'Antônio Rocha',
  },
  'cs-12': {
    videoId: 'Ll9Tv4aDdNs',
    title: 'Curso de C# e .NET 8 | Coleção List<T> | Aula #17',
    channel: 'Antônio Rocha',
  },
  'cs-13': {
    videoId: '-w2-rlMcKhw',
    title: 'Matrizes / Vetores Bidimensionais - Curso C# Aula 18',
    channel: 'CFBCursos',
  },
  'cs-14': {
    videoId: 'qU8N_bmebQ4',
    title: 'Algoritmo de Ordenação Bubble Sort Passo a Passo',
    channel: 'Programação Descomplicada',
  },
  'cs-15': {
    videoId: 'k-U-JmNYhtc',
    title: 'Curso C# Completo 2025 - Aula 17 - Métodos ou Funções',
    channel: 'Dev Will',
  },
  'cs-16': {
    videoId: 'JvccuyalbIY',
    title: 'Recursividade em C# na Prática',
    channel: 'FDev',
  },
  'cs-17': {
    videoId: '8mYnRrUuLj4',
    title: 'Classes e Objetos - Curso Programação Completo C# Aula 28',
    channel: 'CFBCursos',
  },
  'cs-18': {
    videoId: 'rSq0rBLc9Yc',
    title: 'Fundamentos de C# — Aula 26: Propriedades ({ get; set; })',
    channel: 'BitByStep Português',
  },
  'cs-19': {
    videoId: 'qNt_Yd2dCCA',
    title: 'Orientação a Objetos com C# — Encapsulamento',
    channel: 'Ralf Lima',
  },
  'cs-20': {
    videoId: 'm1mxupLJrRY',
    title: 'Curso C# Completo 2025 - Aula 36 - Herança e : base()',
    channel: 'Dev Will',
  },
  'cs-21': {
    videoId: 'jXcsaLYv41g',
    title: 'Curso C# Completo 2025 - Aula 37 - Método Virtual e Override',
    channel: 'Dev Will',
  },
  'cs-22': {
    videoId: 'hFQbHt0nW5U',
    title: 'Fundamentos de C# — Aula 32: Interfaces',
    channel: 'BitByStep Português',
  },
  'cs-23': {
    videoId: 'w6nsJqgCmkA',
    title: 'Fundamentos de C# — Aula 38: Fundamentos de LINQ',
    channel: 'BitByStep Português',
  },
  'cs-24': {
    videoId: 'w6nsJqgCmkA',
    title: 'Fundamentos de C# — Consultas LINQ (Select, Sum, Average)',
    channel: 'BitByStep Português',
  },
  'cs-25': {
    videoId: 'UGdtVRkNf00',
    title: 'Programação com C# | LINQ na Prática',
    channel: 'Filipe Brito · BraboDev',
  },
  'cs-26': {
    videoId: 'tdWml8xZfU8',
    title: 'Tutorial de C# — Exceções, try/catch e TryParse',
    channel: 'Openvibes by Safeer',
  },
  'cs-27': {
    videoId: 'ucGefp2i4As',
    title: 'Conversões de tipos (Typecast & Parse) - Curso C# Aula 11',
    channel: 'CFBCursos',
  },
  'cs-28': {
    videoId: '_XGgwltYpYk',
    title: 'Lógica Aplicada — Simulador de Caixa Eletrônico',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY2,
  },
  'cs-29': {
    videoId: 'UGdtVRkNf00',
    title: 'Consultas e Agregações com LINQ em C#',
    channel: 'Filipe Brito · BraboDev',
  },
  'cs-30': {
    videoId: 'tzV3HzXytZM',
    title: 'POO com C# — Top-Level Statements (C# Moderno)',
    channel: 'POO com C# UTFPR',
  },
  'cs-31': {
    videoId: 'KUUXv6rBCrY',
    title: 'Algoritmo de Busca Linear e Retorno Antecipado',
    channel: 'Giovanna Moeller',
  },
  'cs-32': {
    videoId: 'Er5Hyd4LyVw',
    title: 'Lógica de Números Primos Passo a Passo',
    channel: 'Curso em Vídeo',
    playlistId: PL_PY2,
  },
  'cs-33': {
    videoId: 'JLp-Ta9DN3M',
    title: 'Composição ou Herança em C# | Curso de OO Aula 8',
    channel: 'Decoding',
  },
  'cs-34': {
    videoId: '-w2-rlMcKhw',
    title: 'Matrizes Bidimensionais em C# - Curso C# Aula 18',
    channel: 'CFBCursos',
  },
  'cs-35': {
    videoId: 'JvccuyalbIY',
    title: 'Recursividade e Sequências em C#',
    channel: 'FDev',
  },
  'cs-36': {
    videoId: 'f8rDk6nJ9DE',
    title: 'Operações Matemáticas e Funções em C#',
    channel: 'CFBCursos',
  },
  'cs-37': {
    videoId: 'd2Dace8TBgY',
    title: 'Curso C# Completo 2025 - Aula 20 - Lista Genérica e Objetos',
    channel: 'Dev Will',
  },
  'cs-38': {
    videoId: 'w6nsJqgCmkA',
    title: 'Ordenação e Filtros com LINQ em C#',
    channel: 'BitByStep Português',
  },
  'cs-39': {
    videoId: 'VxPjOpxXn2g',
    title: 'Herança, Interfaces e Polimorfismo em C# na Prática',
    channel: 'Devbras',
  },
  'cs-40': {
    videoId: '_hkHRny8BAc',
    title: 'Fundamentos de C# — Aula 43: Projeto Final Integrador',
    channel: 'BitByStep Português',
  },

  // ================= HTML5 (20) =================
  'html-intro': {
    videoId: 'E6CdIawPTh0',
    title: 'Seu primeiro código HTML5 — Módulo 1',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-headings': {
    videoId: 'aiOEBhozEOg',
    title: 'Hierarquia de Títulos (h1 a h6) — Módulo 1',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-paragraphs': {
    videoId: 'f6NTJdtEFOc',
    title: 'Parágrafos e Quebras de Linha — Módulo 1',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-lists-unordered': {
    videoId: 'JlE0pzESf5g',
    title: 'Listas Ordenadas (OL) e Não Ordenadas (UL)',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-lists-ordered': {
    videoId: 'Ez1kgIyoGuE',
    title: 'Listas Mistas e de Definição em HTML5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-links': {
    videoId: 'LeOVXQDsAIY',
    title: 'Links e Âncoras em HTML5 — Módulo 1',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-images': {
    videoId: 'CwOmEetWMnU',
    title: 'A tag img em HTML5 — Imagens e Acessibilidade',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-semantic-header-nav': {
    videoId: 'HaSgt1hK2Fs',
    title: 'Semântica na HTML5 é importante',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-semantic-main-footer': {
    videoId: 'JPMm-jyKOaM',
    title: 'Grouping Tags Semânticas em HTML5 (header, main, footer)',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'html-semantic-article-section': {
    videoId: 'JPMm-jyKOaM',
    title: 'Seções, Artigos e Grouping Tags em HTML5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'html-tables-basic': {
    videoId: 'lIiZu-94PBk',
    title: 'Sua primeira tabela em HTML — Módulo 3',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML3,
  },
  'html-tables-headers': {
    videoId: 'XmrNuqmmckM',
    title: 'Aprendendo a trabalhar com tabelas grandes (thead, tbody, th)',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML3,
  },
  'html-forms-inputs': {
    videoId: 'Wa1Ji2t2gmc',
    title: 'Como criar formulários com HTML5 — Módulo 4',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML4,
  },
  'html-forms-types': {
    videoId: 'SinNyasc-zU',
    title: 'Criando caixas de texto, senha e tipos de input — Módulo 4',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML4,
  },
  'html-forms-buttons': {
    videoId: 'rcaXavXsWGA',
    title: 'Métodos GET e POST e envio de formulários — Módulo 4',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML4,
  },
  'html-forms-select': {
    videoId: 'PFGmSEj2wIo',
    title: 'Select, datalist e textarea em HTML5 — Módulo 4',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML4,
  },
  'html-forms-textarea': {
    videoId: 'PFGmSEj2wIo',
    title: 'Campo Multilinha (textarea) e Select em HTML5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML4,
  },
  'html-media-audio': {
    videoId: '4OZYsFl-J9s',
    title: 'Colocando áudio no seu site com HTML5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-media-video': {
    videoId: 'TCeyIwFGkYo',
    title: 'Vídeos em hospedagem própria com a tag video',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'html-desafio-final': {
    videoId: 'cz7AoKGcwlY',
    title: 'Um projeto completo usando HTML5 e CSS3 — Módulo 3',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML3,
  },

  // ================= CSS3 (20) =================
  'css-intro': {
    videoId: '-i1JVMspDJQ',
    title: 'Estilos CSS Externos e Regras — Módulo 1',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML1,
  },
  'css-colors': {
    videoId: 'uKjKnztS3cY',
    title: 'Representando Cores com CSS3 — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-typography': {
    videoId: 'dMp1UFD8_lE',
    title: 'Famílias de fonte e Tipografia com CSS — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-text-align': {
    videoId: 'tJTtp4qyqdE',
    title: 'Alinhamento de textos com CSS — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-box-model-padding': {
    videoId: '3ZFYXkzXhqE',
    title: 'Modelo de Caixas: primeiros passos — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-box-model-margin': {
    videoId: 'rXF1okX0v9E',
    title: 'Modelo de Caixas na prática (parte 1) — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-box-model-border': {
    videoId: 'PGIrTzQqpqo',
    title: 'Caixas com vértices arredondados e bordas — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-width-height': {
    videoId: '-CPoDvZLQ6k',
    title: 'Modelo de Caixas na prática (parte 2) — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-box-sizing': {
    videoId: '-CPoDvZLQ6k',
    title: 'Dimensionamento de Caixas e Box-Sizing — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-backgrounds': {
    videoId: '_P-guJX-TtU',
    title: 'Como criar degradê (gradientes) com CSS — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-flexbox-container': {
    videoId: 'YeGn9nGies0',
    title: 'Primeiros passos com Flexbox CSS — Módulo 5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML5,
  },
  'css-flexbox-align': {
    videoId: 'KKdr1KZeFqk',
    title: 'Alinhamento nos eixos Flexbox (justify & align) — Módulo 5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML5,
  },
  'css-flexbox-direction': {
    videoId: 'qtGI16QcV1U',
    title: 'Direções e Eixos Flexbox CSS — Módulo 5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML5,
  },
  'css-flexbox-gap': {
    videoId: 'gfimpySRhUI',
    title: 'Centralização absoluta e espaçamento com Flexbox — Módulo 5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML5,
  },
  'css-grid-template': {
    videoId: 'p8q2_VIk-2Y',
    title: 'O que é CSS Grid Layout? — Módulo 5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML5,
  },
  'css-grid-gap': {
    videoId: '1FKUfMWBcLM',
    title: 'CSS Grid Layout na prática (parte 1) — Módulo 5',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML5,
  },
  'css-pseudo-classes': {
    videoId: 'WPtRX4n0UJs',
    title: 'Pseudo-classes (:hover) em CSS — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-transitions': {
    videoId: 'mNLDrNBp7DU',
    title: 'Aprenda a fazer animações com CSS (Transition e Transform)',
    channel: 'Larissa Kich',
  },
  'css-shadows': {
    videoId: 'JACiDRNWjjQ',
    title: 'Sombra nas Caixas (box-shadow) — Módulo 2',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML2,
  },
  'css-desafio-final': {
    videoId: '6PkfO7jrCLk',
    title: 'Crie seu portfólio do ZERO com HTML5 e CSS3 — Projeto Final',
    channel: 'Curso em Vídeo',
    playlistId: PL_HTML5,
  },

  // ================= SQL (20) =================
  'sql-1': {
    videoId: 'Ofktsne-utM',
    title: 'Curso MySQL #01 - O que é um Banco de Dados?',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-2': {
    videoId: 'GaOlyL3Uv9M',
    title: 'Curso MySQL #11 - Obtendo Dados das Tabelas (SELECT Parte 1)',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-3': {
    videoId: 'GaOlyL3Uv9M',
    title: 'Curso MySQL #11 - Filtros com WHERE no SELECT',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-4': {
    videoId: 'q4hPo83-Buo',
    title: 'Curso MySQL #12 - SELECT Parte 2 (Operadores Lógicos)',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-5': {
    videoId: 'q4hPo83-Buo',
    title: 'Curso MySQL #12 - Buscas por Padrão com LIKE e %',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-6': {
    videoId: 'q4hPo83-Buo',
    title: 'Curso MySQL #12 - Filtros IN e BETWEEN na Prática',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-7': {
    videoId: 'GaOlyL3Uv9M',
    title: 'Curso MySQL #11 - Ordenando Resultados com ORDER BY',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-8': {
    videoId: 'q4hPo83-Buo',
    title: 'Curso MySQL #12 - DISTINCT e Paginação de Consultas',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-9': {
    videoId: 'q4hPo83-Buo',
    title: 'Curso MySQL #12 - Funções de Agregação COUNT, SUM e AVG',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-10': {
    videoId: 'q4hPo83-Buo',
    title: 'Curso MySQL #12 - Encontrando Extremos com MIN e MAX',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-11': {
    videoId: 'ocyVJ9gRUaE',
    title: 'Curso MySQL #13 - SELECT Parte 3 (Agrupamento GROUP BY)',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-12': {
    videoId: 'ocyVJ9gRUaE',
    title: 'Curso MySQL #13 - Filtrando Grupos com HAVING',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-13': {
    videoId: 'paZNDJAPT4E',
    title: 'Curso MySQL #15 - Chaves Estrangeiras e JOIN',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-14': {
    videoId: 'paZNDJAPT4E',
    title: 'Curso MySQL #15 - INNER JOIN e LEFT JOIN Explicados',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-15': {
    videoId: 'NCG9niOlm40',
    title: 'Curso MySQL #05 - Inserindo Dados na Tabela (INSERT INTO)',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-16': {
    videoId: 'wXViczeTr6Q',
    title: 'Curso MySQL #07 - Manipulando Linhas (UPDATE, DELETE e TRUNCATE)',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-17': {
    videoId: 'wXViczeTr6Q',
    title: 'Curso MySQL #07 - Removendo Registros com DELETE',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-18': {
    videoId: 'm9YPlX0fcJk',
    title: 'Curso MySQL #03 - Criando o Primeiro Banco e Tabelas',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-19': {
    videoId: 'To9qUcEMuY0',
    title: 'Curso MySQL #06 - Alterando a Estrutura com ALTER TABLE',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },
  'sql-20': {
    videoId: 'jx2ne8iZMOA',
    title: 'Curso MySQL #16 - INNER JOIN com Várias Tabelas',
    channel: 'Curso em Vídeo',
    playlistId: PL_SQL,
  },

  // ================= REACT (20) =================
  'react-1': {
    videoId: 'FXqX7oof0I4',
    title: 'Curso React #01 - Introdução ao React',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-2': {
    videoId: '9iKNxnFJY_Q',
    title: 'Curso React #03 - Entendendo o JSX e Expressões',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-3': {
    videoId: '2cNLJlbudPU',
    title: 'Curso React #07 - React Fragments',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-4': {
    videoId: '-wrsG0IGc-M',
    title: 'Curso React #04 - Criando Componentes em React',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-5': {
    videoId: 'ZLtBdpwg8tI',
    title: 'Curso React #05 - Trabalhando com Props',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-6': {
    videoId: 'hcp1LqP2OCE',
    title: 'Curso React #08 - Avançando em Props e Children',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-7': {
    videoId: '20hlPRPVMoU',
    title: 'Curso React #06 - Inserindo CSS e Estilos no React',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-8': {
    videoId: '7ewepbLCvHc',
    title: 'Curso React #12 - Renderização Condicional',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-9': {
    videoId: 'yEhuRXccoGE',
    title: 'Curso React #13 - Renderização de Listas com map()',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-10': {
    videoId: 'yEhuRXccoGE',
    title: 'Curso React #13 - Listas Filtradas e Chaves Únicas',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-11': {
    videoId: 'uqmRi4JXk3s',
    title: 'Curso React #09 - Eventos (onClick, onChange, onSubmit)',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-12': {
    videoId: 'keEUn64Ceig',
    title: 'Curso React #10 - useState na Prática',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-13': {
    videoId: 'uqmRi4JXk3s',
    title: 'Curso React #09 - Inputs Controlados com onChange',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-14': {
    videoId: 'keEUn64Ceig',
    title: 'Curso React #10 - Formulários e Listas com useState',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-15': {
    videoId: '01Gj6i2wlS4',
    title: 'Curso React #14 - Elevação de Estado (State Lift)',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-16': {
    videoId: 'obUEByaiwtY',
    title: 'Curso React #11 - Passando Eventos e Efeitos entre Componentes',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-17': {
    videoId: 'hcp1LqP2OCE',
    title: 'Curso React #08 - Otimização e Padrões de Componentes',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-18': {
    videoId: 'obUEByaiwtY',
    title: 'Curso React #11 - Hooks e Referências no React',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-19': {
    videoId: '01Gj6i2wlS4',
    title: 'Curso React #14 - Gerenciamento de Estado Escalável',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },
  'react-20': {
    videoId: 'eJ8W3l371Jg',
    title: 'Curso React #15 - Estrutura de Aplicação e Rotas',
    channel: 'Matheus Battisti (Hora de Codar)',
    playlistId: PL_REACT,
  },

  // ================= NODE.JS (20) =================
  'node-1': {
    videoId: 'LLqq6FemMNQ',
    title: 'Curso de Node.js #01 - O que é Node.JS?',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-2': {
    videoId: '5fuoA7pGH_Y',
    title: 'Curso de Node.js #03 - Node na Prática',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-3': {
    videoId: 'bWSkUscBeZc',
    title: 'Curso de Node.js #04 - Módulos no Node.js',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-4': {
    videoId: 'bWSkUscBeZc',
    title: 'Curso de Node.js #04 - Módulos Nativos e Caminhos',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-5': {
    videoId: '5fuoA7pGH_Y',
    title: 'Curso de Node.js #03 - Scripts e Leitura de Dados',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-6': {
    videoId: 'UkwLcuzJRDQ',
    title: 'Curso de Node.js #10 - Arquivos e Respostas no Servidor',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-7': {
    videoId: 'MlhNP1UbCRA',
    title: 'Curso de Node.js #13 - Manipulando Dados Persistidos',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-8': {
    videoId: 'XN705pQeoyU',
    title: 'Curso de Node.js #01 - JavaScript Assíncrono no Servidor',
    channel: 'CFBCursos',
  },
  'node-9': {
    videoId: '5fuoA7pGH_Y',
    title: 'Curso de Node.js #03 - Event Loop e Execução Não-Bloqueante',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-10': {
    videoId: 'bWSkUscBeZc',
    title: 'Curso de Node.js #04 - Arquitetura Modular e Eventos',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-11': {
    videoId: '522HiDiAf0w',
    title: 'Curso de Node.js #02 - Ambiente, Binários e Runtime',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-12': {
    videoId: 'QnTCre0HHv8',
    title: 'Curso de Node.js #05 - Protocolo HTTP e Segurança',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-13': {
    videoId: 'G9b-Zi0rg3o',
    title: 'Curso de Node.js #08 - Parâmetros de URL e Query',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-14': {
    videoId: 'QnTCre0HHv8',
    title: 'Curso de Node.js #05 - Criando Servidor HTTP Nativo',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-15': {
    videoId: 'UMI7kFwmAHo',
    title: 'Curso de Node.js #07 - Rotas e Endpoints HTTP',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-16': {
    videoId: 'pohvlFd0byI',
    title: 'Curso de Node.js #06 - Introdução ao Express',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-17': {
    videoId: 'u3MrPxq_RyA',
    title: 'Curso de Node.js #09 - Fluxo de Desenvolvimento e Erros',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-18': {
    videoId: 'YfG6MgedXTc',
    title: 'Curso de Node.js #15 - Validação e Atualização de Dados',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-19': {
    videoId: 'IPbLptXXXc0',
    title: 'Curso de Node.js #12 - Persistência e Modelagem de Dados',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
  'node-20': {
    videoId: 'QA2pmm8FC60',
    title: 'Curso de Node.js #14 - CRUD Completo e API Back-end',
    channel: 'Victor Lima (Guia do Programador)',
    playlistId: PL_NODE,
  },
};
