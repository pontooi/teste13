import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  Terminal,
  RotateCcw,
  FolderGit2,
  Cloud,
  Play,
  Rocket,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { GITHUB_LAB_MISSIONS } from '../data/githubCourse';
import { useDualDev } from '../context/DualDevContext';

interface SimCommit {
  id: string;
  hash: string;
  message: string;
  branch: 'main' | 'feat/login';
  pushed: boolean;
  isMerge?: boolean;
}

interface SimState {
  initialized: boolean;
  remoteConnected: boolean;
  currentBranch: 'main' | 'feat/login';
  branches: ('main' | 'feat/login')[];
  workingFiles: { name: string; status: 'untracked' | 'modified' | 'clean' }[];
  stagedFiles: string[];
  commits: SimCommit[];
  remoteCommits: string[];
  remoteBranches: ('main' | 'feat/login')[];
  prStatus: 'none' | 'open' | 'merged';
  issues: { id: number; title: string; status: 'open' | 'closed' }[];
  actionsStatus: 'idle' | 'passed';
  pagesPublished: boolean;
  releaseTag: string | null;
}

interface LogEntry {
  id: number;
  command?: string;
  output: string;
  explain?: string;
  kind: 'info' | 'success' | 'error';
}

const INITIAL_STATE: SimState = {
  initialized: false,
  remoteConnected: false,
  currentBranch: 'main',
  branches: ['main'],
  workingFiles: [
    { name: 'index.html', status: 'untracked' },
    { name: 'app.ts', status: 'untracked' },
    { name: 'README.md', status: 'untracked' },
  ],
  stagedFiles: [],
  commits: [],
  remoteCommits: [],
  remoteBranches: [],
  prStatus: 'none',
  issues: [],
  actionsStatus: 'idle',
  pagesPublished: false,
  releaseTag: null,
};

function makeShortHash(index: number): string {
  const seeds = ['a1b2c3d', 'e4f5a6b', '7c8d9e0', '1f2a3b4', '9d8e7c6', '5b4a3c2'];
  return seeds[index % seeds.length];
}

export const GitHubWorkflowLab: React.FC = () => {
  const { completedGithubStepIds, completeGithubStep } = useDualDev();
  const [activeMissionIdx, setActiveMissionIdx] = useState(0);
  const [sim, setSim] = useState<SimState>(INITIAL_STATE);
  const [stepHistory, setStepHistory] = useState<Record<string, string[]>>({});
  const [inputCmd, setInputCmd] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      kind: 'info',
      output: 'Simulador Git & GitHub pronto. Digite um comando abaixo ou clique nos botões da missão.',
      explain: 'Dica: comece pela Missão 01 executando "git init" para iniciar o controle de versão.',
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const mission = GITHUB_LAB_MISSIONS[activeMissionIdx];
  const currentStepsDone = stepHistory[mission.id] || [];
  const isMissionDone = completedGithubStepIds.includes(mission.id);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [logs]);

  const recordStepForMission = (stepKey: string) => {
    setStepHistory((prev) => {
      const existing = prev[mission.id] || [];
      if (existing.includes(stepKey)) return prev;
      const updated = [...existing, stepKey];
      const allMet = mission.requiredSteps.every((req) => updated.includes(req));
      if (allMet) {
        completeGithubStep(mission.id, mission.xp);
      }
      return { ...prev, [mission.id]: updated };
    });
  };

  const appendLog = (entry: Omit<LogEntry, 'id'>) => {
    setLogs((prev) => [...prev.slice(-24), { ...entry, id: Date.now() + Math.random() }]);
  };

  const handleReset = () => {
    setSim(INITIAL_STATE);
    setStepHistory({});
    setActiveMissionIdx(0);
    setLogs([
      {
        id: Date.now(),
        kind: 'info',
        output: 'Ambiente reiniciado para o estado inicial sem repositório Git.',
        explain: 'Você pode refazer as missões do zero quantas vezes quiser.',
      },
    ]);
  };

  const runCommand = (rawInput: string) => {
    const cmd = rawInput.trim();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev].slice(0, 20));
    setHistoryCursor(-1);
    setInputCmd('');

    const lower = cmd.toLowerCase();

    if (lower === 'clear' || lower === 'cls') {
      setLogs([]);
      return;
    }

    if (lower === 'help') {
      appendLog({
        command: cmd,
        kind: 'info',
        output:
          'Comandos aceitos: git init | git status | git add . | git commit -m "msg" | git remote add origin <url> | git push | git checkout -b feat/login | edit login.ts | gh pr create | gh pr merge | git checkout main | git pull | git log --oneline | gh issue create | gh workflow run | gh pages deploy | git tag -a v1.0.0',
      });
      return;
    }

    // 1. git init
    if (lower === 'git init') {
      if (sim.initialized) {
        appendLog({
          command: cmd,
          kind: 'info',
          output: 'Repositório Git já inicializado nesta pasta (.git ativo).',
        });
        recordStepForMission('git init');
        return;
      }
      setSim((prev) => ({ ...prev, initialized: true }));
      recordStepForMission('git init');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'Initialized empty Git repository in /dualdev-app/.git/',
        explain: 'A pasta oculta .git foi criada. Agora o Git acompanha todas as mudanças deste projeto.',
      });
      return;
    }

    // Require git init for git commands
    if (lower.startsWith('git ') && !sim.initialized) {
      appendLog({
        command: cmd,
        kind: 'error',
        output: 'fatal: not a git repository (or any of the parent directories): .git',
        explain: 'Execute "git init" primeiro para transformar a pasta em um repositório Git.',
      });
      return;
    }

    // 2. git status
    if (lower === 'git status') {
      const untracked = sim.workingFiles.filter((f) => f.status !== 'clean').map((f) => f.name);
      const stagedCount = sim.stagedFiles.length;
      appendLog({
        command: cmd,
        kind: 'info',
        output: `On branch ${sim.currentBranch} | Staged: ${stagedCount} arquivo(s) | Pendentes: ${
          untracked.length > 0 ? untracked.join(', ') : 'nenhum (working tree clean)'
        }`,
        explain: 'git status mostra exatamente o que está preparado para commit e o que ainda precisa de git add.',
      });
      return;
    }

    // 3. edit file (simulated code change)
    if (lower.startsWith('edit')) {
      setSim((prev) => {
        const exists = prev.workingFiles.some((f) => f.name === 'login.ts');
        const nextFiles = exists
          ? prev.workingFiles.map((f) => (f.name === 'login.ts' ? { ...f, status: 'modified' as const } : f))
          : [...prev.workingFiles, { name: 'login.ts', status: 'modified' as const }];
        return { ...prev, workingFiles: nextFiles };
      });
      recordStepForMission('edit');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'Arquivo login.ts alterado na Pasta Local (status: modified).',
        explain: 'Alterações locais aparecem primeiro na Working Tree antes de passarem pelo git add.',
      });
      return;
    }

    // 4. git add
    if (lower.startsWith('git add')) {
      const pending = sim.workingFiles.filter((f) => f.status !== 'clean').map((f) => f.name);
      if (pending.length === 0 && sim.stagedFiles.length === 0) {
        appendLog({
          command: cmd,
          kind: 'info',
          output: 'Nenhuma alteração pendente na Pasta Local para adicionar ao Stage.',
        });
        recordStepForMission('git add .');
        return;
      }
      setSim((prev) => ({
        ...prev,
        stagedFiles: Array.from(new Set([...prev.stagedFiles, ...pending])),
        workingFiles: prev.workingFiles.map((f) => ({ ...f, status: 'clean' })),
      }));
      recordStepForMission('git add .');
      appendLog({
        command: cmd,
        kind: 'success',
        output: `${pending.length} arquivo(s) movido(s) para a Staging Area (${pending.join(', ')}).`,
        explain: 'A Staging Area é a caixa de preparação onde você escolhe exatamente o que entrará no próximo commit.',
      });
      return;
    }

    // 5. git commit
    if (lower.startsWith('git commit')) {
      if (sim.stagedFiles.length === 0) {
        appendLog({
          command: cmd,
          kind: 'error',
          output: 'nothing to commit (use "git add ." para preparar arquivos modificados antes do commit)',
          explain: 'Sempre rode "git add ." antes de "git commit" quando houver arquivos novos ou editados.',
        });
        return;
      }
      const matchMsg = cmd.match(/-m\s+["']([^"']+)["']/);
      const message = matchMsg ? matchMsg[1] : 'chore: salva alterações do projeto';
      const newCommit: SimCommit = {
        id: `c-${Date.now()}`,
        hash: makeShortHash(sim.commits.length),
        message,
        branch: sim.currentBranch,
        pushed: false,
      };
      setSim((prev) => ({
        ...prev,
        stagedFiles: [],
        commits: [...prev.commits, newCommit],
      }));
      recordStepForMission('git commit');
      appendLog({
        command: cmd,
        kind: 'success',
        output: `[${sim.currentBranch} ${newCommit.hash}] ${message}`,
        explain: `Snapshot ${newCommit.hash} salvo permanentemente no histórico local da branch ${sim.currentBranch}.`,
      });
      return;
    }

    // 6. git remote add origin
    if (lower.startsWith('git remote add')) {
      setSim((prev) => ({ ...prev, remoteConnected: true }));
      recordStepForMission('git remote add');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'Remoto "origin" conectado a https://github.com/dev/dualdev-app.git',
        explain: 'Agora seu Git local sabe para qual repositório na nuvem do GitHub deve enviar o código.',
      });
      return;
    }

    // 7. git checkout -b / git switch -c
    if (lower.startsWith('git checkout -b') || lower.startsWith('git switch -c')) {
      setSim((prev) => ({
        ...prev,
        currentBranch: 'feat/login',
        branches: prev.branches.includes('feat/login') ? prev.branches : [...prev.branches, 'feat/login'],
      }));
      recordStepForMission('git checkout -b');
      appendLog({
        command: cmd,
        kind: 'success',
        output: "Switched to a new branch 'feat/login'",
        explain: 'Você saiu da main para uma linha paralela isolada. Suas mudanças aqui não afetam a main.',
      });
      return;
    }

    // 8. git checkout main / git switch main
    if (lower === 'git checkout main' || lower === 'git switch main') {
      setSim((prev) => ({ ...prev, currentBranch: 'main' }));
      recordStepForMission('git checkout main');
      appendLog({
        command: cmd,
        kind: 'success',
        output: "Switched to branch 'main'",
        explain: 'O ponteiro HEAD voltou para a branch principal main.',
      });
      return;
    }

    // 9. git push
    if (lower.startsWith('git push')) {
      if (!sim.remoteConnected) {
        appendLog({
          command: cmd,
          kind: 'error',
          output: 'fatal: No configured push destination. Execute "git remote add origin ..." antes.',
          explain: 'Conecte o repositório remoto (Missão 02) antes de enviar commits.',
        });
        return;
      }

      if (lower.includes('feat/login') || sim.currentBranch === 'feat/login') {
        const branchCommits = sim.commits.filter((c) => c.branch === 'feat/login').map((c) => c.hash);
        setSim((prev) => ({
          ...prev,
          commits: prev.commits.map((c) => (c.branch === 'feat/login' ? { ...c, pushed: true } : c)),
          remoteCommits: Array.from(new Set([...prev.remoteCommits, ...branchCommits])),
          remoteBranches: Array.from(new Set([...prev.remoteBranches, 'main', 'feat/login'])),
        }));
        recordStepForMission('git push origin feat/login');
        recordStepForMission('git push');
        appendLog({
          command: cmd,
          kind: 'success',
          output: 'To https://github.com/dev/dualdev-app.git -> * [new branch] feat/login -> feat/login',
          explain: 'Branch feat/login enviada para o GitHub! Agora já é possível abrir um Pull Request.',
        });
        return;
      }

      const mainCommits = sim.commits.filter((c) => c.branch === 'main').map((c) => c.hash);
      setSim((prev) => ({
        ...prev,
        commits: prev.commits.map((c) => (c.branch === 'main' ? { ...c, pushed: true } : c)),
        remoteCommits: Array.from(new Set([...prev.remoteCommits, ...mainCommits])),
        remoteBranches: Array.from(new Set([...prev.remoteBranches, 'main'])),
      }));
      recordStepForMission('git push');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'To https://github.com/dev/dualdev-app.git -> main -> main (sincronizado)',
        explain: 'Seus commits locais agora estão salvos com segurança na nuvem do GitHub.',
      });
      return;
    }

    // 10. gh pr create
    if (lower.startsWith('gh pr create')) {
      if (!sim.remoteBranches.includes('feat/login')) {
        appendLog({
          command: cmd,
          kind: 'error',
          output: 'Envie a branch feat/login com "git push origin feat/login" antes de abrir o Pull Request.',
        });
        return;
      }
      setSim((prev) => ({ ...prev, prStatus: 'open' }));
      recordStepForMission('gh pr create');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'Pull Request #1 aberto: "feat/login -> main" (aguardando revisão e merge).',
        explain: 'No GitHub, o PR mostra todas as diferenças de código linha por linha para o time revisar.',
      });
      return;
    }

    // 11. gh pr merge or git merge
    if (lower.startsWith('gh pr merge') || lower.startsWith('git merge')) {
      if (sim.prStatus === 'none' && lower.startsWith('gh pr merge')) {
        appendLog({
          command: cmd,
          kind: 'error',
          output: 'Nenhum Pull Request aberto. Execute "gh pr create" primeiro.',
        });
        return;
      }
      const mergeHash = makeShortHash(sim.commits.length + 1);
      setSim((prev) => ({
        ...prev,
        prStatus: 'merged',
        remoteCommits: Array.from(new Set([...prev.remoteCommits, mergeHash])),
      }));
      recordStepForMission('gh pr merge');
      appendLog({
        command: cmd,
        kind: 'success',
        output: `Pull Request #1 aprovado e mesclado na branch main (${mergeHash}).`,
        explain: 'As alterações da feat/login entraram oficialmente na main lá no GitHub!',
      });
      return;
    }

    // 12. git pull
    if (lower.startsWith('git pull')) {
      setSim((prev) => {
        const hasMergeAlready = prev.commits.some((c) => c.isMerge);
        const nextCommits = hasMergeAlready
          ? prev.commits
          : [
              ...prev.commits,
              {
                id: `merge-${Date.now()}`,
                hash: makeShortHash(prev.commits.length + 1),
                message: 'Merge PR #1 (feat/login -> main)',
                branch: 'main' as const,
                pushed: true,
                isMerge: true,
              },
            ];
        return { ...prev, commits: nextCommits };
      });
      recordStepForMission('git pull');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'Updating local main..Fast-forward | Histórico local sincronizado com origin/main.',
        explain: 'git pull puxou os commits mesclados do GitHub diretamente para o seu computador.',
      });
      return;
    }

    // 13. git log
    if (lower.startsWith('git log')) {
      if (sim.commits.length === 0) {
        appendLog({ command: cmd, kind: 'info', output: 'Ainda não existem commits registrados.' });
        return;
      }
      const lines = [...sim.commits]
        .reverse()
        .map((c) => `${c.hash} (${c.branch}) ${c.message}`)
        .join(' | ');
      appendLog({ command: cmd, kind: 'info', output: lines });
      return;
    }

    // 14. gh issue create
    if (lower.startsWith('gh issue create')) {
      setSim((prev) => ({
        ...prev,
        issues:
          prev.issues.length > 0
            ? prev.issues
            : [{ id: 1, title: 'Adicionar testes de login', status: 'open' }],
      }));
      recordStepForMission('gh issue create');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'Issue #1 criada no GitHub: "Adicionar testes de login" [label: enhancement].',
        explain: 'Issues documentam tarefas, bugs e ideias para toda a equipe acompanhar.',
      });
      return;
    }

    // 15. gh workflow run
    if (lower.startsWith('gh workflow run')) {
      setSim((prev) => ({ ...prev, actionsStatus: 'passed' }));
      recordStepForMission('gh workflow run');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'GitHub Actions (ci.yml): Checkout ✓ -> npm lint ✓ -> Testes ✓ -> Build ✓ (Passou em 14s).',
        explain: 'Sempre que há push ou PR, o GitHub Actions valida automaticamente seu código em nuvem.',
      });
      return;
    }

    // 16. gh pages deploy
    if (lower.startsWith('gh pages deploy')) {
      setSim((prev) => ({ ...prev, pagesPublished: true }));
      recordStepForMission('gh pages deploy');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'GitHub Pages publicado: https://dev.github.io/dualdev-app (HTTPS ativo).',
        explain: 'Seu site front-end agora está online de graça direto do repositório GitHub.',
      });
      return;
    }

    // 17. git tag
    if (lower.startsWith('git tag')) {
      setSim((prev) => ({ ...prev, releaseTag: 'v1.0.0' }));
      recordStepForMission('git tag v1.0.0');
      appendLog({
        command: cmd,
        kind: 'success',
        output: 'Tag v1.0.0 criada e Release publicada na aba Releases do GitHub!',
        explain: 'Tags e Releases marcam versões estáveis do projeto com changelog e pacotes para download.',
      });
      return;
    }

    appendLog({
      command: cmd,
      kind: 'error',
      output: `Comando "${cmd}" não reconhecido no simulador. Digite "help" ou clique nos botões rápidos da missão.`,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(inputCmd);
    } else if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(cmdHistory.length - 1, historyCursor + 1);
      setHistoryCursor(nextIdx);
      setInputCmd(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInputCmd('');
      } else {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setInputCmd(cmdHistory[nextIdx]);
      }
    }
  };

  const completedLabCount = useMemo(
    () => GITHUB_LAB_MISSIONS.filter((m) => completedGithubStepIds.includes(m.id)).length,
    [completedGithubStepIds]
  );

  // Build SVG commit coordinates for local repository graph
  const mainCommits = sim.commits.filter((c) => c.branch === 'main');
  const featCommits = sim.commits.filter((c) => c.branch === 'feat/login');

  return (
    <div className="space-y-5">
      {/* Barra de Progresso das Missões do Laboratório */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">
            Laboratório Interativo: Simulador de Fluxo Git & GitHub
          </h2>
          <p className="text-xs text-slate-400">
            Execute comandos reais ou use os atalhos guiados e observe como arquivos, branches e o GitHub reagem ao vivo.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono tabular-nums text-slate-300">
            {completedLabCount}/{GITHUB_LAB_MISSIONS.length} missões concluídas
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-700 bg-[#131d2e] text-xs font-medium text-slate-200 hover:border-[#ffbe82] cursor-pointer transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#ffbe82]" />
            <span>Reiniciar Fluxo</span>
          </button>
        </div>
      </div>

      {/* Seletor Horizontal das 7 Missões Progressivas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {GITHUB_LAB_MISSIONS.map((m, idx) => {
          const done = completedGithubStepIds.includes(m.id);
          const isActive = idx === activeMissionIdx;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveMissionIdx(idx)}
              className={`flex flex-col items-start gap-1 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#ffbe82] bg-[#17233a]'
                  : done
                  ? 'border-emerald-800/70 bg-emerald-950/20 hover:border-emerald-600'
                  : 'border-slate-800 bg-[#0f172a] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between w-full text-[11px] font-mono tabular-nums">
                <span className={isActive ? 'text-[#ffbe82] font-bold' : 'text-slate-400'}>
                  {m.stepNumber}
                </span>
                {done ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#86efac]" />
                ) : (
                  <span className="text-slate-500">+{m.xp}</span>
                )}
              </div>
              <span className="text-xs font-semibold text-white line-clamp-1 w-full">
                {m.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Layout Duas Zonas: Palco Visual (Esquerda/Topo) + Console da Missão (Direita) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* ZONA 1: Palco Visual de 4 Estágios + Grafo SVG */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Estágio 1: Working Tree */}
            <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <FolderGit2 className="h-4 w-4 text-[#ffbe82]" />
                  <span>1. Pasta Local (Working Tree)</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {sim.initialized ? '.git ativo' : 'sem .git'}
                </span>
              </div>

              <div className="space-y-1.5">
                {sim.workingFiles.map((f) => (
                  <div
                    key={f.name}
                    className="flex items-center justify-between rounded-md bg-[#0b1322] border border-slate-800/80 px-2.5 py-1.5 text-xs"
                  >
                    <span className="font-mono text-slate-200">{f.name}</span>
                    <span
                      className={`text-[11px] font-medium ${
                        f.status === 'clean'
                          ? 'text-[#86efac]'
                          : f.status === 'modified'
                          ? 'text-[#ffbe82]'
                          : 'text-slate-400'
                      }`}
                    >
                      {f.status === 'clean'
                        ? 'Rastreado'
                        : f.status === 'modified'
                        ? 'Modificado'
                        : 'Não rastreado'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Estágio 2: Staging Area */}
            <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <Layers className="h-4 w-4 text-[#9FD6F2]" />
                  <span>2. Staging Area (git add)</span>
                </div>
                <span className="text-[11px] font-mono tabular-nums text-slate-400">
                  {sim.stagedFiles.length} pronto(s)
                </span>
              </div>

              {sim.stagedFiles.length === 0 ? (
                <div className="rounded-md border border-dashed border-slate-800 bg-[#0b1322]/60 p-4 text-center text-xs text-slate-500">
                  Área de preparação vazia. Use <span className="font-mono text-slate-300">git add .</span> quando houver modificações.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {sim.stagedFiles.map((file) => (
                    <div
                      key={file}
                      className="flex items-center justify-between rounded-md bg-[#112136] border border-[#6fb7db]/30 px-2.5 py-1.5 text-xs"
                    >
                      <span className="font-mono text-white">{file}</span>
                      <span className="text-[11px] text-[#9FD6F2] font-medium">Pronto p/ commit</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Estágio 3: Grafo SVG de Commits & Branches Locais */}
          <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <GitBranch className="h-4 w-4 text-[#9FD6F2]" />
                <span>3. Repositório Local · Linha do Tempo & Branches</span>
              </div>
              <div className="text-xs font-mono text-[#ffbe82]">
                HEAD -&gt; {sim.currentBranch}
              </div>
            </div>

            {sim.commits.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-800 bg-[#0b1322]/70 py-6 text-center text-xs text-slate-500">
                Nenhum commit gravado ainda. Execute <span className="font-mono text-slate-300">git commit</span> para criar o primeiro nó do grafo.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-lg bg-[#0b1322] border border-slate-800 p-3">
                <svg
                  viewBox={`0 0 ${Math.max(460, 110 + (mainCommits.length + featCommits.length) * 84)} 135`}
                  className="w-full min-w-[440px] h-36"
                  role="img"
                  aria-label="Grafo visual de commits e branches Git"
                >
                  {/* Trilho main */}
                  <line x1="24" y1="42" x2="96%" y2="42" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" />
                  <text x="12" y="24" fill="#9FD6F2" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    main
                  </text>

                  {/* Trilho feat/login se existir */}
                  {sim.branches.includes('feat/login') && (
                    <>
                      <line x1="90" y1="98" x2="96%" y2="98" stroke="#312e81" strokeWidth="2" strokeDasharray="4 4" />
                      <text x="12" y="102" fill="#ffbe82" fontSize="11" fontFamily="monospace" fontWeight="bold">
                        feat/login
                      </text>
                    </>
                  )}

                  {/* Conexões entre commits da main */}
                  {mainCommits.map((_, i) => {
                    if (i === 0) return null;
                    const x1 = 76 + (i - 1) * 95;
                    const x2 = 76 + i * 95;
                    return <line key={`m-line-${i}`} x1={x1} y1="42" x2={x2} y2="42" stroke="#6fb7db" strokeWidth="2.5" />;
                  })}

                  {/* Desvio da branch feat/login a partir do último commit main pré-feature */}
                  {sim.branches.includes('feat/login') && mainCommits.length > 0 && (
                    <path
                      d={`M ${76 + Math.max(0, mainCommits.length - (sim.commits.some((c) => c.isMerge) ? 2 : 1)) * 95} 42 C ${
                        105 + Math.max(0, mainCommits.length - (sim.commits.some((c) => c.isMerge) ? 2 : 1)) * 95
                      } 42, 110 98, ${138} 98`}
                      fill="none"
                      stroke="#ffbe82"
                      strokeWidth="2"
                    />
                  )}

                  {/* Nós da branch feat/login */}
                  {featCommits.map((c, idx) => {
                    const cx = 152 + idx * 95;
                    return (
                      <g key={c.id}>
                        {idx > 0 && (
                          <line x1={152 + (idx - 1) * 95} y1="98" x2={cx} y2="98" stroke="#ffbe82" strokeWidth="2.5" />
                        )}
                        <circle cx={cx} cy={98} r="10" fill="#1e293b" stroke="#ffbe82" strokeWidth="2.5" />
                        <text x={cx} y={124} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                          {c.hash}
                        </text>
                      </g>
                    );
                  })}

                  {/* Seta de Merge quando PR foi mesclado */}
                  {sim.prStatus === 'merged' && featCommits.length > 0 && mainCommits.length > 0 && (
                    <path
                      d={`M ${152 + (featCommits.length - 1) * 95} 98 C ${195 + (featCommits.length - 1) * 95} 98, ${
                        76 + (mainCommits.length - 1) * 95 - 24
                      } 42, ${76 + (mainCommits.length - 1) * 95} 42`}
                      fill="none"
                      stroke="#86efac"
                      strokeWidth="2"
                    />
                  )}

                  {/* Nós da branch main */}
                  {mainCommits.map((c, idx) => {
                    const cx = 76 + idx * 95;
                    return (
                      <g key={c.id}>
                        <circle
                          cx={cx}
                          cy={42}
                          r="10"
                          fill={c.isMerge ? '#064e3b' : '#0f172a'}
                          stroke={c.isMerge ? '#86efac' : '#9FD6F2'}
                          strokeWidth="2.5"
                        />
                        <text x={cx} y={66} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                          {c.hash}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="flex flex-wrap gap-3 mt-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                  {sim.commits.slice(-3).map((c) => (
                    <div key={c.id} className="inline-flex items-center gap-1.5">
                      <GitCommitHorizontal className="h-3.5 w-3.5 text-[#9FD6F2]" />
                      <span className="font-mono text-slate-300">{c.hash}</span>
                      <span className="truncate max-w-[180px]">{c.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Estágio 4: Painel do Repositório Remoto no GitHub */}
          <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Cloud className="h-4 w-4 text-[#ffbe82]" />
                <span>4. GitHub na Nuvem (Remoto)</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {sim.remoteConnected ? 'github.com/dev/dualdev-app' : 'Não conectado'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-lg border border-slate-800 bg-[#0b1322] p-2.5 space-y-1">
                <div className="text-[11px] text-slate-400">Commits na nuvem</div>
                <div className="font-mono font-bold tabular-nums text-white">
                  {sim.remoteCommits.length} commit(s)
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0b1322] p-2.5 space-y-1">
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <GitPullRequest className="h-3 w-3 text-[#9FD6F2]" />
                  <span>Pull Request</span>
                </div>
                <div className="font-semibold text-white">
                  {sim.prStatus === 'none'
                    ? 'Nenhum aberto'
                    : sim.prStatus === 'open'
                    ? 'PR #1 Aberto'
                    : 'PR #1 Mesclado'}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0b1322] p-2.5 space-y-1">
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3 text-[#ffbe82]" />
                  <span>Issues</span>
                </div>
                <div className="font-mono font-semibold tabular-nums text-white">
                  {sim.issues.length} aberta(s)
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0b1322] p-2.5 space-y-1">
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-[#86efac]" />
                  <span>GitHub Actions</span>
                </div>
                <div className={sim.actionsStatus === 'passed' ? 'font-semibold text-[#86efac]' : 'text-slate-400'}>
                  {sim.actionsStatus === 'passed' ? 'CI Passou (14s)' : 'Aguardando trigger'}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0b1322] p-2.5 space-y-1">
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Rocket className="h-3 w-3 text-[#9FD6F2]" />
                  <span>GitHub Pages</span>
                </div>
                <div className={sim.pagesPublished ? 'font-semibold text-[#9FD6F2]' : 'text-slate-400'}>
                  {sim.pagesPublished ? 'Site Online (HTTPS)' : 'Não publicado'}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0b1322] p-2.5 space-y-1">
                <div className="text-[11px] text-slate-400">Releases & Tags</div>
                <div className="font-mono font-semibold text-white">
                  {sim.releaseTag || 'Sem tag'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ZONA 2: Deck da Missão + Terminal Simulado */}
        <div className="lg:col-span-5 space-y-4">
          {/* Card da Missão Ativa */}
          <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-4 space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-mono text-[#ffbe82]">
                  Missão {mission.stepNumber} · +{mission.xp} XP
                </div>
                <h3 className="text-base font-bold text-white mt-0.5">{mission.title}</h3>
              </div>
              {isMissionDone && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#86efac]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Concluída</span>
                </span>
              )}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{mission.goal}</p>
            <p className="text-xs text-slate-400 leading-relaxed bg-[#0b1322] border border-slate-800 rounded-lg p-2.5">
              {mission.explanation}
            </p>

            {/* Checklist de Passos da Missão */}
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-300">Etapas desta missão:</div>
              {mission.requiredSteps.map((step) => {
                const done = currentStepsDone.includes(step) || isMissionDone;
                return (
                  <div key={step} className="flex items-center gap-2 text-xs">
                    {done ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#86efac] shrink-0" />
                    ) : (
                      <Circle className="h-3.5 w-3.5 text-slate-600 shrink-0" />
                    )}
                    <span className={done ? 'text-emerald-200 line-through font-mono' : 'text-slate-300 font-mono'}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Botões Rápidos de Comando */}
            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-slate-300">Clique para executar ou digite no terminal:</div>
              <div className="flex flex-wrap gap-2">
                {mission.quickCommands.map((qc) => (
                  <button
                    key={qc.cmd}
                    type="button"
                    onClick={() => runCommand(qc.cmd)}
                    title={qc.hint}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#131d2e] hover:border-[#6fb7db] px-2.5 py-1.5 text-xs font-mono text-[#9FD6F2] transition-colors cursor-pointer"
                  >
                    <Play className="h-3 w-3 text-[#ffbe82]" />
                    <span>{qc.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {isMissionDone && activeMissionIdx < GITHUB_LAB_MISSIONS.length - 1 && (
              <button
                type="button"
                onClick={() => setActiveMissionIdx((i) => Math.min(GITHUB_LAB_MISSIONS.length - 1, i + 1))}
                className="w-full aero-btn-primary py-2 text-xs cursor-pointer"
              >
                <span>Avançar para Missão {GITHUB_LAB_MISSIONS[activeMissionIdx + 1].stepNumber}</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </button>
            )}
          </div>

          {/* Terminal Interativo Simulado */}
          <div className="rounded-xl border border-slate-800 bg-[#070b14] overflow-hidden">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-800 bg-[#0e1626]">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-[#ffbe82]" />
                <span>Terminal Git Simulado</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">branch: {sim.currentBranch}</span>
            </div>

            <div className="h-56 overflow-y-auto p-3 space-y-2.5 font-mono text-xs">
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.command && (
                    <div className="text-slate-200">
                      <span className="text-[#ffbe82] mr-1.5">$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  <div
                    className={
                      entry.kind === 'error'
                        ? 'text-rose-300'
                        : entry.kind === 'success'
                        ? 'text-[#86efac]'
                        : 'text-[#9FD6F2]'
                    }
                  >
                    {entry.output}
                  </div>
                  {entry.explain && (
                    <div className="font-sans text-[11px] text-slate-400 leading-relaxed">
                      {entry.explain}
                    </div>
                  )}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            <div className="flex items-center gap-2 border-t border-slate-800 bg-[#0b1322] px-3 py-2">
              <span className="font-mono text-xs text-[#ffbe82] shrink-0">$</span>
              <input
                type="text"
                value={inputCmd}
                onChange={(e) => setInputCmd(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Digite um comando (ex: git init ou help)...'
                aria-label="Campo de comando Git simulado"
                className="w-full bg-transparent text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => runCommand(inputCmd)}
                className="px-2.5 py-1 rounded bg-[#1a2942] hover:bg-[#233657] text-xs font-medium text-[#9FD6F2] shrink-0 cursor-pointer transition-colors"
              >
                Rodar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
