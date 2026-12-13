import { VideoResource } from '../types';

export const GITHUB_PLAYLIST_ID = 'PLHz_AreHm4dm7ZULPAmadvNhH6vk9oNZA';

export interface GitHubModule {
  id: string;
  order: string;
  title: string;
  category: string;
  summary: string;
  xp: number;
  whatItDoes: string[];
  realExampleTitle: string;
  realExampleLanguage: string;
  realExampleCode: string;
  keyCommands: { cmd: string; meaning: string }[];
  video: VideoResource;
  extraVideo?: VideoResource;
}

export interface GitHubLabMission {
  id: string;
  stepNumber: string;
  title: string;
  goal: string;
  xp: number;
  explanation: string;
  requiredSteps: string[];
  quickCommands: { label: string; cmd: string; hint: string }[];
}

export interface GitHubScenarioChallenge {
  id: string;
  situation: string;
  question: string;
  xp: number;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export const GITHUB_MODULES: GitHubModule[] = [
  {
    id: 'gh-mod-1-git-vs-github',
    order: '01',
    title: 'Git vs GitHub e Controle de Versão',
    category: 'Fundamentos',
    summary: 'Entenda a diferença entre o motor Git no seu PC e a plataforma GitHub na nuvem.',
    xp: 25,
    whatItDoes: [
      'Git é o sistema de controle de versão instalado no computador: ele registra cada alteração do código em uma linha do tempo (commits) sem depender da internet.',
      'GitHub é a plataforma na nuvem que hospeda repositórios Git e adiciona colaboração em equipe, revisão de código, automações e portfólio público.',
      'Acaba com pastas como "projeto_final_v2_agora_vai.zip", permitindo voltar para qualquer versão anterior em segundos.',
    ],
    realExampleTitle: 'Configuração inicial e primeiro snapshot local',
    realExampleLanguage: 'bash',
    realExampleCode: `# 1. Identifique seu nome e e-mail (fica registrado nos commits)
git config --global user.name "Seu Nome"
git config --global user.email "seuemail@exemplo.com"

# 2. Inicie o rastreamento Git dentro da pasta do projeto
git init

# 3. Veja o estado atual dos arquivos
git status`,
    keyCommands: [
      { cmd: 'git init', meaning: 'Transforma uma pasta comum em um repositório Git versionado' },
      { cmd: 'git status', meaning: 'Mostra arquivos modificados, novos ou prontos para commit' },
      { cmd: 'git log --oneline', meaning: 'Exibe o histórico resumido de todas as versões salvas' },
    ],
    video: {
      videoId: 'xEKo29OWILE',
      title: 'O que é Git? O que é versionamento? - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
    extraVideo: {
      videoId: 'hcZ0qtwvN1w',
      title: 'O que é GitHub? Pra que ele serve? - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
  },
  {
    id: 'gh-mod-2-repos-readme-gitignore',
    order: '02',
    title: 'Repositórios, README.md, .gitignore e Clonagem',
    category: 'Estrutura do Projeto',
    summary: 'Como criar, documentar, proteger segredos e baixar projetos reais.',
    xp: 25,
    whatItDoes: [
      'Um Repositório (repo) guarda todos os arquivos, histórico completo, documentação e configurações de um projeto.',
      'O arquivo README.md (escrito em Markdown) funciona como a vitrine oficial do seu projeto: explica o que ele faz, como instalar e traz exemplos.',
      'O arquivo .gitignore impede que senhas (.env), pastas pesadas (node_modules/) ou arquivos compilados sejam enviados ao GitHub.',
    ],
    realExampleTitle: 'Exemplo real de .gitignore e README.md profissional',
    realExampleLanguage: 'markdown',
    realExampleCode: `# --- Arquivo: .gitignore ---
node_modules/
.env
dist/
*.log

# --- Arquivo: README.md ---
# Sistema Financeiro DualDev
Aplicação web para controle de receitas e despesas.

## Como executar
\`\`\`bash
npm install
npm run dev
\`\`\`

## Tecnologias
- TypeScript · React · Tailwind CSS`,
    keyCommands: [
      { cmd: 'git clone <url>', meaning: 'Baixa um repositório do GitHub com todo o histórico' },
      { cmd: 'git add .', meaning: 'Move arquivos alterados para a Staging Area (prontos para salvar)' },
      { cmd: 'git commit -m "mensagem"', meaning: 'Grava um ponto permanente na linha do tempo local' },
      { cmd: 'git push -u origin main', meaning: 'Envia seus commits locais para a nuvem do GitHub' },
    ],
    video: {
      videoId: '5BYm7UdCrX0',
      title: 'Criando o primeiro Repositório - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
    extraVideo: {
      videoId: 'LntSB-gl-ZI',
      title: 'Guia da Linguagem Markdown - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
  },
  {
    id: 'gh-mod-3-branches-merge',
    order: '03',
    title: 'Branches, Merge e Trabalho em Paralelo',
    category: 'Fluxo de Trabalho',
    summary: 'Desenvolva recursos novos sem quebrar a versão principal em produção.',
    xp: 25,
    whatItDoes: [
      'A branch main representa a versão estável do projeto. Ao criar uma nova branch (ex: feat/login), você trabalha em uma cópia isolada.',
      'Várias pessoas podem criar funcionalidades diferentes ao mesmo tempo em suas próprias branches sem interferir umas nas outras.',
      'Quando o recurso está testado, fazemos o Merge para unir a branch de trabalho de volta na main.',
    ],
    realExampleTitle: 'Fluxo seguro com Branch separada',
    realExampleLanguage: 'bash',
    realExampleCode: `# Cria e entra em uma nova branch de funcionalidade
git checkout -b feat/tela-login

# Faz alterações, prepara e salva na nova branch
git add .
git commit -m "feat: adiciona validação de login"

# Volta para a branch principal e une as alterações
git checkout main
git merge feat/tela-login`,
    keyCommands: [
      { cmd: 'git branch', meaning: 'Lista todas as branches locais e destaca a atual' },
      { cmd: 'git checkout -b nome', meaning: 'Cria uma branch nova e muda para ela imediatamente' },
      { cmd: 'git merge nome', meaning: 'Une os commits de outra branch na branch atual' },
    ],
    video: {
      videoId: 'xAOBQtSVI_k',
      title: 'Git Branches de forma fácil e com exemplo - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
    extraVideo: {
      videoId: 'OlArEishhQg',
      title: 'Clonando um Repositório - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
  },
  {
    id: 'gh-mod-4-pull-requests',
    order: '04',
    title: 'Pull Requests (PR), Code Review e Forks',
    category: 'Colaboração',
    summary: 'Como times revisam código antes de aprovar mudanças e como contribuir em Open Source.',
    xp: 30,
    whatItDoes: [
      'Pull Request (PR) é um pedido formal no GitHub para mesclar uma branch na main. Ele exibe linha por linha tudo o que foi adicionado ou removido.',
      'Colegas podem comentar em linhas específicas (Code Review), pedir ajustes e só aprovar depois que os testes automáticos passarem.',
      'Fork cria uma cópia independente do repositório de outra pessoa na sua conta, permitindo alterar e propor melhorias via PR sem precisar de permissão de escrita direta.',
    ],
    realExampleTitle: 'Checklist padrão de um Pull Request profissional',
    realExampleLanguage: 'markdown',
    realExampleCode: `## O que este Pull Request faz?
Implementa filtro por categoria na lista de aulas e corrige responsividade mobile.

## Como testar
1. Acesse a aba Academia
2. Selecione uma linguagem no filtro superior
3. Verifique que os cards atualizam sem recarregar a página

## Checklist
- [x] Código testado localmente
- [x] Sem segredos ou console.log esquecidos
- [x] Closes #14`,
    keyCommands: [
      { cmd: 'git push origin feat/x', meaning: 'Envia sua branch para o GitHub e libera o botão de abrir PR' },
      { cmd: 'git pull origin main', meaning: 'Baixa e integra atualizações que outros membros subiram' },
      { cmd: 'Closes #14', meaning: 'Texto no PR que fecha automaticamente a Issue #14 ao fazer merge' },
    ],
    video: {
      videoId: 'y_koBLR8vfw',
      title: '32. O que são Pull Requests, famoso PR - Git e Github na Vida Real',
      channel: 'Willian Justen',
    },
    extraVideo: {
      videoId: 'DBiBWZ0dOww',
      title: 'Como fazer um Fork e contribuir em um projeto no GitHub',
      channel: 'Sandro Ramos',
    },
  },
  {
    id: 'gh-mod-5-issues-projects',
    order: '05',
    title: 'Issues, Labels, Milestones e GitHub Projects',
    category: 'Gestão Ágil',
    summary: 'Organize bugs, ideias de funcionalidades e quadros Kanban dentro do próprio repositório.',
    xp: 25,
    whatItDoes: [
      'Issues funcionam como chamados/tarefas vinculadas ao código: servem para reportar bugs, planejar melhorias e discutir decisões técnicas.',
      'Labels (etiquetas como bug, enhancement, good first issue) e Assignees indicam prioridade e quem é o responsável.',
      'GitHub Projects transforma suas Issues em um quadro Kanban (A Fazer, Em Andamento, Concluído) ou cronograma sincronizado com PRs.',
    ],
    realExampleTitle: 'Exemplo de Issue bem estruturada para reportar bug',
    realExampleLanguage: 'markdown',
    realExampleCode: `### Descrição do Bug
Ao clicar em "Executar" sem código no editor Python, a tela exibe erro genérico.

### Passos para reproduzir
1. Abrir Playground -> selecionar Python
2. Apagar todo o código
3. Clicar em Executar

### Comportamento esperado
Exibir aviso amigável: "Escreva ao menos uma linha antes de executar."

Labels: bug · good first issue · prioridade-media`,
    keyCommands: [
      { cmd: '#12', meaning: 'Menciona e cria link direto para a Issue #12 em commits ou comentários' },
      { cmd: 'Fixes #12', meaning: 'Vincula o commit/PR para fechar a Issue #12 automaticamente no merge' },
    ],
    video: {
      videoId: 'mUZOySyVcuQ',
      title: 'Você sabe usar Issues? - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
  },
  {
    id: 'gh-mod-6-github-actions',
    order: '06',
    title: 'GitHub Actions: Automação e CI/CD',
    category: 'Automação',
    summary: 'Rode testes, linters, builds e deploys automaticamente a cada push ou Pull Request.',
    xp: 35,
    whatItDoes: [
      'GitHub Actions executa fluxos automatizados (Workflows) sempre que ocorre um evento no repositório, como push na main ou abertura de um Pull Request.',
      'Integração Contínua (CI): instala dependências, roda TypeScript/lint e executa testes automatizados para barrar código quebrado.',
      'Entrega Contínua (CD): após tudo passar, publica o site ou envia a nova versão para produção automaticamente.',
    ],
    realExampleTitle: 'Arquivo real .github/workflows/ci.yml',
    realExampleLanguage: 'yaml',
    realExampleCode: `name: CI Build e Testes

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  verificar:
    runs-on: ubuntu-latest
    steps:
      - name: Baixar código do repositório
        uses: actions/checkout@v4

      - name: Configurar Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Instalar, checar tipos e gerar build
        run: |
          npm ci
          npm run lint
          npm run build`,
    keyCommands: [
      { cmd: '.github/workflows/*.yml', meaning: 'Pasta onde o GitHub procura automações automaticamente' },
      { cmd: 'on: [push, pull_request]', meaning: 'Gatilhos que disparam o robô de CI/CD' },
      { cmd: 'runs-on: ubuntu-latest', meaning: 'Máquina virtual gratuita fornecida pelo GitHub para rodar os passos' },
    ],
    video: {
      videoId: 'IKjcdYQvcDo',
      title: 'O que é CI e CD? Como usar GitHub Actions?',
      channel: 'Mario Souto - Dev Soutinho',
    },
    extraVideo: {
      videoId: 'df_WMXk7JxE',
      title: 'TUTORIAL PIPELINE DE CI/CD com GITHUB ACTIONS | Automatize seus deploys',
      channel: 'Fernanda Kipper',
    },
  },
  {
    id: 'gh-mod-7-pages-releases',
    order: '07',
    title: 'GitHub Pages, Releases e Portfólio Público',
    category: 'Publicação',
    summary: 'Hospede sites estáticos gratuitamente e publique versões empacotadas para download.',
    xp: 25,
    whatItDoes: [
      'GitHub Pages publica seu site HTML/CSS/JS (ou build React/Vite) gratuitamente em um endereço https://usuario.github.io/projeto com HTTPS ativo.',
      'Releases & Tags (ex: v1.0.0) permitem empacotar marcos oficiais do software com notas de lançamento (changelog) e binários para download.',
      'Seu perfil no GitHub funciona como currículo técnico vivo: gráfico de contribuições, repositórios fixados e README de perfil.',
    ],
    realExampleTitle: 'Criando uma tag de versão e publicando uma Release',
    realExampleLanguage: 'bash',
    realExampleCode: `# Cria uma tag anotada marcando a versão oficial v1.0.0
git tag -a v1.0.0 -m "Primeira versão estável em produção"

# Envia a tag para o GitHub (na aba Releases você gera as notas)
git push origin v1.0.0`,
    keyCommands: [
      { cmd: 'Settings -> Pages', meaning: 'Ativa hospedagem gratuita a partir da branch main ou GitHub Actions' },
      { cmd: 'git tag -a v1.0.0', meaning: 'Marca um commit específico como versão oficial' },
    ],
    video: {
      videoId: '2Y0HXnYpn9E',
      title: 'Hospedagem Grátis no GitHub Pages - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
  },
  {
    id: 'gh-mod-8-security-ecosystem',
    order: '08',
    title: 'Segurança, Dependabot, Codespaces e Gists',
    category: 'Ecossistema & Segurança',
    summary: 'Proteja credenciais, atualize bibliotecas vulneráveis e programe direto no navegador.',
    xp: 30,
    whatItDoes: [
      'Secret Scanning & 2FA: o GitHub alerta ou bloqueia pushes se detectar chaves de API vazadas e exige autenticação em dois fatores para proteger sua conta.',
      'Dependabot analisa o package.json/pom.xml e abre Pull Requests automáticos quando descobre vulnerabilidades em bibliotecas.',
      'GitHub Codespaces abre um VS Code completo na nuvem dentro do navegador, enquanto Gists permitem compartilhar trechos isolados de código em segundos.',
    ],
    realExampleTitle: 'Regra de Ouro de Segurança com Variáveis de Ambiente',
    realExampleLanguage: 'bash',
    realExampleCode: `# NUNCA suba chaves reais! Crie um modelo seguro:
# Arquivo: .env.example (vai para o GitHub)
DATABASE_URL=postgres://usuario:senha@localhost:5432/app
API_KEY=coloque_sua_chave_aqui

# Arquivo: .env (listado no .gitignore — fica só no seu PC ou em GitHub Secrets)`,
    keyCommands: [
      { cmd: 'Settings -> Secrets -> Actions', meaning: 'Armazena senhas criptografadas para workflows de CI/CD' },
      { cmd: 'Dependabot Alerts', meaning: 'Avisa e corrige dependências desatualizadas automaticamente' },
      { cmd: 'gist.github.com', meaning: 'Compartilhamento rápido de snippets versionados' },
    ],
    video: {
      videoId: 'bsI6P_IM_hg',
      title: 'Seu GitHub muito mais seguro - Curso de Git e GitHub',
      channel: 'Curso em Vídeo (Gustavo Guanabara)',
      playlistId: GITHUB_PLAYLIST_ID,
    },
    extraVideo: {
      videoId: '9ZkNcA79K_Q',
      title: 'O que é e Como Funciona o GitHub Actions? (Entenda CI/CD na Prática)',
      channel: 'Relton Lima',
    },
  },
];

export const GITHUB_LAB_MISSIONS: GitHubLabMission[] = [
  {
    id: 'lab-1-init-commit',
    stepNumber: '01',
    title: 'Primeiro Commit do Zero',
    goal: 'Inicialize o repositório, prepare os arquivos e salve o primeiro snapshot local.',
    xp: 30,
    explanation: 'Todo projeto começa com git init. Depois preparamos os arquivos com git add . e gravamos na linha do tempo com git commit.',
    requiredSteps: ['git init', 'git add .', 'git commit'],
    quickCommands: [
      { label: 'git init', cmd: 'git init', hint: 'Cria a estrutura .git na pasta do projeto' },
      { label: 'git status', cmd: 'git status', hint: 'Verifica quais arquivos ainda não foram rastreados' },
      { label: 'git add .', cmd: 'git add .', hint: 'Move todos os arquivos para a Staging Area' },
      { label: 'git commit -m "chore: inicio do projeto"', cmd: 'git commit -m "chore: inicio do projeto"', hint: 'Grava o primeiro commit na branch main' },
    ],
  },
  {
    id: 'lab-2-remote-push',
    stepNumber: '02',
    title: 'Conectar e Enviar ao GitHub',
    goal: 'Conecte sua pasta local a um repositório remoto (origin) e envie seus commits com push.',
    xp: 30,
    explanation: 'Até agora tudo existia só no seu PC. Com git remote add origin e git push, seu código sobe para a nuvem do GitHub.',
    requiredSteps: ['git remote add', 'git push'],
    quickCommands: [
      { label: 'git remote add origin', cmd: 'git remote add origin https://github.com/dev/dualdev-app.git', hint: 'Aponta o repositório local para o GitHub' },
      { label: 'git push -u origin main', cmd: 'git push -u origin main', hint: 'Envia a branch main para o servidor remoto' },
    ],
  },
  {
    id: 'lab-3-branch-work',
    stepNumber: '03',
    title: 'Criar Branch e Desenvolver Isolado',
    goal: 'Crie a branch feat/login, simule uma edição de código e faça um commit sem tocar na main.',
    xp: 35,
    explanation: 'Em equipes reais nunca desenvolvemos direto na main. Criamos uma branch paralela para testar sem riscos.',
    requiredSteps: ['git checkout -b', 'edit', 'git add .', 'git commit'],
    quickCommands: [
      { label: 'git checkout -b feat/login', cmd: 'git checkout -b feat/login', hint: 'Cria e entra na branch feat/login' },
      { label: 'Simular edição (login.ts)', cmd: 'edit login.ts', hint: 'Modifica o arquivo login.ts na pasta local' },
      { label: 'git add .', cmd: 'git add .', hint: 'Prepara login.ts para commit' },
      { label: 'git commit -m "feat: tela de login"', cmd: 'git commit -m "feat: tela de login"', hint: 'Salva o commit exclusivamente na branch feat/login' },
    ],
  },
  {
    id: 'lab-4-pull-request',
    stepNumber: '04',
    title: 'Publicar Branch e Aprovar Pull Request',
    goal: 'Envie a branch feat/login para o GitHub, abra um Pull Request e finalize o Merge para main.',
    xp: 40,
    explanation: 'O Pull Request permite revisar alterações antes de unir na branch principal. Acompanhe o grafo de branches se fechando!',
    requiredSteps: ['git push origin feat/login', 'gh pr create', 'gh pr merge'],
    quickCommands: [
      { label: 'git push origin feat/login', cmd: 'git push origin feat/login', hint: 'Publica a branch de funcionalidade no GitHub' },
      { label: 'Abrir Pull Request', cmd: 'gh pr create', hint: 'Cria o PR #1 propondo mesclar feat/login em main' },
      { label: 'Aprovar e Fazer Merge', cmd: 'gh pr merge', hint: 'Conclui a revisão e mescla o PR #1 na branch main' },
    ],
  },
  {
    id: 'lab-5-sync-pull',
    stepNumber: '05',
    title: 'Sincronizar Local com git pull',
    goal: 'Volte para a branch main local e baixe o commit mesclado no GitHub com git pull.',
    xp: 25,
    explanation: 'Como o Pull Request foi mesclado lá no GitHub, seu PC local precisa baixar essa atualização usando git pull.',
    requiredSteps: ['git checkout main', 'git pull'],
    quickCommands: [
      { label: 'git checkout main', cmd: 'git checkout main', hint: 'Retorna para a branch principal no seu computador' },
      { label: 'git pull origin main', cmd: 'git pull origin main', hint: 'Sincroniza o histórico do GitHub com sua pasta local' },
      { label: 'git log --oneline', cmd: 'git log --oneline', hint: 'Confere todos os commits sincronizados' },
    ],
  },
  {
    id: 'lab-6-issue-actions',
    stepNumber: '06',
    title: 'Issue + Automação GitHub Actions',
    goal: 'Registre uma Issue no repositório e dispare o workflow de CI para validar testes e build.',
    xp: 35,
    explanation: 'O GitHub gerencia tarefas (Issues) e automatiza qualidade (Actions) sem você precisar testar tudo na mão.',
    requiredSteps: ['gh issue create', 'gh workflow run'],
    quickCommands: [
      { label: 'Criar Issue #1', cmd: 'gh issue create "Adicionar testes de login"', hint: 'Abre uma tarefa oficial no painel de Issues' },
      { label: 'Rodar GitHub Actions (CI)', cmd: 'gh workflow run ci.yml', hint: 'Executa npm lint + testes + build na nuvem' },
    ],
  },
  {
    id: 'lab-7-pages-release',
    stepNumber: '07',
    title: 'GitHub Pages & Release v1.0.0',
    goal: 'Ative a hospedagem gratuita no GitHub Pages e publique a primeira Release oficial.',
    xp: 40,
    explanation: 'Com poucos cliques e tags Git, seu projeto ganha um site público HTTPS e um pacote oficial de lançamento!',
    requiredSteps: ['gh pages deploy', 'git tag v1.0.0'],
    quickCommands: [
      { label: 'Publicar GitHub Pages', cmd: 'gh pages deploy', hint: 'Coloca o site no ar em https://dev.github.io/dualdev-app' },
      { label: 'git tag -a v1.0.0 & Release', cmd: 'git tag -a v1.0.0 -m "Release v1.0.0"', hint: 'Publica a versão oficial v1.0.0 no GitHub' },
    ],
  },
];

export const GITHUB_SCENARIOS: GitHubScenarioChallenge[] = [
  {
    id: 'scen-1',
    situation: 'Você baixou um projeto Node.js e a pasta node_modules tem 250 MB. Também existe um arquivo .env com sua senha de banco de dados.',
    question: 'O que você deve configurar antes de dar git add . e git push?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'Criar um arquivo .gitignore listando node_modules/ e .env',
        isCorrect: true,
        feedback: 'Perfeito! O .gitignore bloqueia arquivos pesados e segredos sensíveis para que nunca sejam versionados nem expostos no GitHub.',
      },
      {
        id: 'b',
        label: 'Compactar node_modules em um arquivo .zip e subir para economizar espaço',
        isCorrect: false,
        feedback: 'Não! Dependências podem ser reinstaladas com npm install usando o package.json; nunca versionamos a pasta node_modules nem arquivos .env.',
      },
      {
        id: 'c',
        label: 'Subir o .env normalmente e deletar depois com outro commit',
        isCorrect: false,
        feedback: 'Cuidado! Mesmo deletando em um commit seguinte, a senha continua visível para sempre no histórico antigo do Git.',
      },
    ],
  },
  {
    id: 'scen-2',
    situation: 'Você está em um projeto de 4 pessoas e precisa criar um sistema de pagamento sem atrapalhar o código estável que já funciona.',
    question: 'Qual é a prática recomendada no Git & GitHub?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'Trabalhar direto na branch main e avisar no chat para ninguém mexer',
        isCorrect: false,
        feedback: 'Arriscado: qualquer bug parcial quebra a main de toda a equipe.',
      },
      {
        id: 'b',
        label: 'Criar uma nova branch (ex: feat/pagamentos) e depois abrir um Pull Request',
        isCorrect: true,
        feedback: 'Exato! Branches isolam o desenvolvimento e o Pull Request garante revisão da equipe antes de unir com a main.',
      },
      {
        id: 'c',
        label: 'Criar um segundo repositório separado do zero só para o pagamento',
        isCorrect: false,
        feedback: 'Desnecessário: branches existem justamente para evoluir o mesmo projeto em linhas paralelas.',
      },
    ],
  },
  {
    id: 'scen-3',
    situation: 'Você encontrou um erro de digitação na documentação de uma biblioteca famosa Open Source e quer enviar a correção.',
    question: 'Como você contribui sem ter permissão de escrita no repositório oficial?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'Fazer um Fork para sua conta, editar em uma branch e abrir um Pull Request para o projeto original',
        isCorrect: true,
        feedback: 'Isso mesmo! O fluxo Fork + Branch + Pull Request é a base de toda colaboração Open Source no GitHub.',
      },
      {
        id: 'b',
        label: 'Executar git push --force direto na URL do repositório oficial',
        isCorrect: false,
        feedback: 'O GitHub bloqueia pushes diretos de quem não é mantenedor do repositório.',
      },
      {
        id: 'c',
        label: 'Baixar o ZIP, corrigir no PC e mandar por e-mail',
        isCorrect: false,
        feedback: 'Mantenedores usam Pull Requests para revisar o diff e mesclar com 1 clique mantendo seus créditos de autoria.',
      },
    ],
  },
  {
    id: 'scen-4',
    situation: 'Seu time quer que todo Pull Request passe automaticamente por verificação de tipos TypeScript e testes antes de poder ser mesclado.',
    question: 'Qual recurso nativo do GitHub resolve isso?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'GitHub Pages',
        isCorrect: false,
        feedback: 'GitHub Pages serve para hospedar sites estáticos, não para rodar pipelines de testes.',
      },
      {
        id: 'b',
        label: 'GitHub Gists',
        isCorrect: false,
        feedback: 'Gists servem para compartilhar pequenos trechos de código avulsos.',
      },
      {
        id: 'c',
        label: 'GitHub Actions (CI) com arquivo .github/workflows/ci.yml',
        isCorrect: true,
        feedback: 'Correto! O GitHub Actions roda testes, lint e build em nuvem a cada push ou PR e exibe o selo verde de aprovação.',
      },
    ],
  },
  {
    id: 'scen-5',
    situation: 'Você terminou um portfólio em HTML, CSS e JavaScript e quer gerar um link público HTTPS gratuito para colocar no currículo.',
    question: 'Qual funcionalidade do GitHub faz essa hospedagem gratuita?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'GitHub Issues',
        isCorrect: false,
        feedback: 'Issues servem para registrar tarefas, bugs e discussões.',
      },
      {
        id: 'b',
        label: 'GitHub Pages',
        isCorrect: true,
        feedback: 'Exato! O GitHub Pages publica projetos front-end gratuitamente direto da sua branch ou workflow.',
      },
      {
        id: 'c',
        label: 'git stash',
        isCorrect: false,
        feedback: 'git stash apenas guarda modificações locais temporariamente sem fazer commit.',
      },
    ],
  },
  {
    id: 'scen-6',
    situation: 'Um colega aprovou e mesclou um Pull Request na branch main lá no GitHub, mas o código novo ainda não aparece na sua pasta local.',
    question: 'Qual comando traz as atualizações remotas para sua máquina?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'git pull',
        isCorrect: true,
        feedback: 'Perfeito! git pull baixa (fetch) e aplica (merge) os novos commits do GitHub na sua branch local.',
      },
      {
        id: 'b',
        label: 'git init',
        isCorrect: false,
        feedback: 'git init apenas cria um repositório local vazio; para atualizar use git pull.',
      },
      {
        id: 'c',
        label: 'git push',
        isCorrect: false,
        feedback: 'git push faz o caminho inverso: envia do seu computador para o GitHub.',
      },
    ],
  },
  {
    id: 'scen-7',
    situation: 'O time encontrou 3 bugs após o lançamento e quer controlar quem vai resolver cada um, em qual prazo e ligar cada correção ao PR correspondente.',
    question: 'O que combina melhor para gerenciar essas tarefas dentro do GitHub?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'Issues com Labels/Assignees + GitHub Projects (Kanban) + palavra-chave "Fixes #numero" no PR',
        isCorrect: true,
        feedback: 'Excelente! Tudo fica rastreável e o Pull Request fecha a Issue automaticamente quando entra na main.',
      },
      {
        id: 'b',
        label: 'Anotar os bugs dentro do arquivo README.md',
        isCorrect: false,
        feedback: 'O README é a documentação pública do projeto, não um rastreador de tarefas.',
      },
      {
        id: 'c',
        label: 'Criar uma nova branch chamada bugs-lista sem commits',
        isCorrect: false,
        feedback: 'Branches guardam código, enquanto Issues e Projects gerenciam tarefas e status.',
      },
    ],
  },
  {
    id: 'scen-8',
    situation: 'Você quer saber o que mudou em um pacote antigo no seu package.json e receber alertas caso alguma biblioteca tenha falha de segurança conhecida.',
    question: 'Qual ferramenta integrada do GitHub monitora e sugere atualizações automáticas?',
    xp: 20,
    options: [
      {
        id: 'a',
        label: 'GitHub Dependabot',
        isCorrect: true,
        feedback: 'Correto! O Dependabot monitora vulnerabilidades nas dependências e abre Pull Requests prontos com a versão segura.',
      },
      {
        id: 'b',
        label: 'git reset --hard',
        isCorrect: false,
        feedback: 'git reset --hard descarta alterações locais; quem cuida de segurança de dependências é o Dependabot.',
      },
      {
        id: 'c',
        label: 'GitHub Releases',
        isCorrect: false,
        feedback: 'Releases servem para publicar versões prontas do seu projeto, não para auditar pacotes.',
      },
    ],
  },
];
