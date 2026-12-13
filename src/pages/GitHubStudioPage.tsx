import React, { useMemo, useState } from 'react';
import {
  GitBranch,
  Youtube,
  Terminal,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  ExternalLink,
  ListVideo,
  Copy,
  Check,
  Sparkles,
  Play,
  ArrowRight,
} from 'lucide-react';
import {
  GITHUB_LAB_MISSIONS,
  GITHUB_MODULES,
  GITHUB_PLAYLIST_ID,
  GITHUB_SCENARIOS,
} from '../data/githubCourse';
import { GitHubWorkflowLab } from '../components/GitHubWorkflowLab';
import { useDualDev } from '../context/DualDevContext';

type StudioView = 'lab' | 'modules' | 'scenarios';

export const GitHubStudioPage: React.FC = () => {
  const { completedGithubStepIds, completeGithubStep } = useDualDev();
  const [studioView, setStudioView] = useState<StudioView>('lab');
  const [activeModuleId, setActiveModuleId] = useState<string>(GITHUB_MODULES[0].id);
  const [videoVariant, setVideoVariant] = useState<'primary' | 'extra'>('primary');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const activeModule = useMemo(
    () => GITHUB_MODULES.find((m) => m.id === activeModuleId) || GITHUB_MODULES[0],
    [activeModuleId]
  );

  const totalItems = GITHUB_MODULES.length + GITHUB_LAB_MISSIONS.length + GITHUB_SCENARIOS.length;
  const completedCount = useMemo(() => {
    const allIds = new Set([
      ...GITHUB_MODULES.map((m) => m.id),
      ...GITHUB_LAB_MISSIONS.map((m) => m.id),
      ...GITHUB_SCENARIOS.map((s) => s.id),
    ]);
    return completedGithubStepIds.filter((id) => allIds.has(id)).length;
  }, [completedGithubStepIds]);

  const progressPct = Math.round((completedCount / totalItems) * 100);

  const handleSelectModule = (id: string) => {
    setActiveModuleId(id);
    setVideoVariant('primary');
  };

  const handleCopy = (key: string, text: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleAnswerScenario = (scenarioId: string, optionId: string, isCorrect: boolean, xp: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [scenarioId]: optionId }));
    if (isCorrect) {
      completeGithubStep(scenarioId, xp);
    }
  };

  const currentVideo =
    videoVariant === 'extra' && activeModule.extraVideo ? activeModule.extraVideo : activeModule.video;

  const videoEmbedUrl = currentVideo.playlistId
    ? `https://www.youtube-nocookie.com/embed/${currentVideo.videoId}?list=${currentVideo.playlistId}&rel=0`
    : `https://www.youtube-nocookie.com/embed/${currentVideo.videoId}?rel=0`;

  const videoWatchUrl = currentVideo.playlistId
    ? `https://www.youtube.com/watch?v=${currentVideo.videoId}&list=${currentVideo.playlistId}`
    : `https://www.youtube.com/watch?v=${currentVideo.videoId}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-7">
      {/* Cabeçalho da Aula Especial de Git & GitHub */}
      <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <GitBranch className="h-3.5 w-3.5 text-[#ffbe82]" />
              <span className="font-semibold text-[#9FD6F2]">Trilha Especial · Aprendizado Ativo</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {completedCount}/{totalItems} etapas ({progressPct}%)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Domine o <span className="text-[#ffbe82]">Git & GitHub</span> na Prática
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Como o GitHub funciona em fluxo de equipe, esta aula usa um método diferente: simule commits e Pull Requests ao vivo, assista videoaulas práticas em português e resolva cenários reais do dia a dia dev.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={`https://www.youtube.com/playlist?list=${GITHUB_PLAYLIST_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="aero-btn-glass px-3.5 py-2 text-xs text-[#9FD6F2]"
            >
              <ListVideo className="h-3.5 w-3.5 mr-1.5 text-[#ffbe82]" />
              <span>Playlist Curso em Vídeo</span>
              <ExternalLink className="h-3 w-3 ml-1.5" />
            </a>
          </div>
        </div>

        {/* Barra de progresso + Seletor dos 3 métodos de estudo */}
        <div className="space-y-4 pt-2 border-t border-slate-800/80">
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#ffbe82] to-[#9FD6F2] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStudioView('lab')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                studioView === 'lab'
                  ? 'bg-[#ffbe82] text-slate-950'
                  : 'bg-[#131d2e] text-slate-200 border border-slate-700/80 hover:border-[#6fb7db]'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>1. Simulador Interativo</span>
            </button>

            <button
              type="button"
              onClick={() => setStudioView('modules')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                studioView === 'modules'
                  ? 'bg-[#ffbe82] text-slate-950'
                  : 'bg-[#131d2e] text-slate-200 border border-slate-700/80 hover:border-[#6fb7db]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>2. Guia Completo & Videoaulas (8)</span>
            </button>

            <button
              type="button"
              onClick={() => setStudioView('scenarios')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                studioView === 'scenarios'
                  ? 'bg-[#ffbe82] text-slate-950'
                  : 'bg-[#131d2e] text-slate-200 border border-slate-700/80 hover:border-[#6fb7db]'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>3. Desafios de Cenário (8)</span>
            </button>
          </div>
        </div>
      </div>

      {/* MODO 1: Simulador Prático */}
      {studioView === 'lab' && <GitHubWorkflowLab />}

      {/* MODO 2: Guia Completo + Videoaulas com Exemplos */}
      {studioView === 'modules' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Índice lateral dos 8 módulos */}
          <aside className="lg:col-span-4 space-y-2">
            <div className="text-xs font-semibold text-slate-400 px-1 mb-2">
              Tudo o que o GitHub faz (8 módulos)
            </div>
            {GITHUB_MODULES.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              const isDone = completedGithubStepIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`w-full flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#ffbe82] bg-[#141f35]'
                      : 'border-slate-800 bg-[#0f172a] hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                      <span className={isSelected ? 'text-[#ffbe82] font-bold' : ''}>{mod.order}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#9FD6F2] truncate">{mod.category}</span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {mod.title}
                    </div>
                  </div>

                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 text-[#86efac] shrink-0 mt-0.5" />
                  ) : (
                    <span className="text-[11px] font-mono text-slate-400 shrink-0">+{mod.xp}</span>
                  )}
                </button>
              );
            })}
          </aside>

          {/* Conteúdo detalhado + Player em Vídeo + Exemplo real */}
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono text-[#ffbe82]">Módulo {activeModule.order}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#9FD6F2]">{activeModule.category}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white tracking-tight">{activeModule.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-300">{activeModule.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => completeGithubStep(activeModule.id, activeModule.xp)}
                  disabled={completedGithubStepIds.includes(activeModule.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                    completedGithubStepIds.includes(activeModule.id)
                      ? 'bg-emerald-950/50 border border-emerald-700/60 text-[#86efac] cursor-default'
                      : 'aero-btn-primary cursor-pointer'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {completedGithubStepIds.includes(activeModule.id)
                      ? 'Módulo Concluído'
                      : `Concluir Leitura (+${activeModule.xp} XP)`}
                  </span>
                </button>
              </div>

              {/* O que faz e para que serve */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-200">O que você pode fazer com isso</h3>
                <ul className="space-y-2">
                  {activeModule.whatItDoes.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="font-mono text-[#ffbe82] text-xs mt-0.5">{idx + 1}.</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Videoaula de Exemplo em Português */}
              <div className="rounded-xl border border-slate-800 bg-[#0b1322] overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Youtube className="h-3.5 w-3.5 text-[#ffbe82]" />
                      <span className="font-medium text-[#9FD6F2]">{currentVideo.channel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Vídeo de exemplo</span>
                    </div>
                    <p className="text-xs font-semibold text-white truncate">{currentVideo.title}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {activeModule.extraVideo && (
                      <div className="inline-flex rounded-md border border-slate-700 bg-[#131d2e] p-0.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setVideoVariant('primary')}
                          className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${
                            videoVariant === 'primary'
                              ? 'bg-[#ffbe82] text-slate-950 font-semibold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          Aula 1
                        </button>
                        <button
                          type="button"
                          onClick={() => setVideoVariant('extra')}
                          className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${
                            videoVariant === 'extra'
                              ? 'bg-[#ffbe82] text-slate-950 font-semibold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          Exemplo 2
                        </button>
                      </div>
                    )}

                    <a
                      href={videoWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-700 bg-[#131d2e] text-[11px] text-[#9FD6F2] hover:border-[#6fb7db]"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="relative w-full aspect-video bg-black">
                  <iframe
                    key={currentVideo.videoId}
                    src={videoEmbedUrl}
                    title={currentVideo.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Exemplo Prático Real (Código / YAML / Markdown) */}
              <div className="rounded-xl border border-slate-800 bg-[#070b14] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-[#0e1626]">
                  <div className="text-xs font-semibold text-white">
                    {activeModule.realExampleTitle}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeModule.id, activeModule.realExampleCode)}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#9FD6F2] hover:text-white cursor-pointer"
                  >
                    {copiedKey === activeModule.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#86efac]" />
                        <span className="text-[#86efac]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar exemplo</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                  {activeModule.realExampleCode}
                </pre>
              </div>

              {/* Comandos & Atalhos Chave */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-200">Comandos e recursos essenciais</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeModule.keyCommands.map((item) => (
                    <div
                      key={item.cmd}
                      className="rounded-lg border border-slate-800 bg-[#0b1322] p-3 space-y-1"
                    >
                      <div className="font-mono text-xs font-semibold text-[#ffbe82]">{item.cmd}</div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setStudioView('lab')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9FD6F2] hover:underline cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 text-[#ffbe82]" />
                  <span>Testar na prática no Simulador</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const idx = GITHUB_MODULES.findIndex((m) => m.id === activeModule.id);
                    const next = GITHUB_MODULES[(idx + 1) % GITHUB_MODULES.length];
                    handleSelectModule(next.id);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#ffbe82] cursor-pointer"
                >
                  <span>Próximo módulo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODO 3: Desafios de Cenário (Recordação Ativa) */}
      {studioView === 'scenarios' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Qual recurso do GitHub resolve o problema?
              </h2>
              <p className="text-xs text-slate-400">
                Método de decisão rápida: leia a situação real de trabalho e escolha a melhor prática para ganhar XP.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GITHUB_SCENARIOS.map((scen, idx) => {
              const pickedId = selectedAnswers[scen.id];
              const isSolved = completedGithubStepIds.includes(scen.id);
              const pickedOption = scen.options.find((o) => o.id === pickedId);

              return (
                <div
                  key={scen.id}
                  className="rounded-xl border border-slate-800 bg-[#0f172a] p-5 space-y-3.5 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#ffbe82]">
                        Cenário 0{idx + 1} · +{scen.xp} XP
                      </span>
                      {isSolved && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#86efac]">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Resolvido</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed bg-[#0b1322] border border-slate-800 rounded-lg p-3">
                      {scen.situation}
                    </p>

                    <h3 className="text-sm font-bold text-white">{scen.question}</h3>

                    <div className="space-y-2">
                      {scen.options.map((opt) => {
                        const isChosen = pickedId === opt.id;
                        let styleClass =
                          'border-slate-800 bg-[#0b1322] text-slate-200 hover:border-[#6fb7db]';
                        if (isChosen) {
                          styleClass = opt.isCorrect
                            ? 'border-emerald-600 bg-emerald-950/35 text-emerald-100'
                            : 'border-rose-700 bg-rose-950/35 text-rose-100';
                        } else if (isSolved && opt.isCorrect) {
                          styleClass = 'border-emerald-800/70 bg-emerald-950/20 text-emerald-200';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleAnswerScenario(scen.id, opt.id, opt.isCorrect, scen.xp)}
                            className={`w-full text-left rounded-lg border px-3 py-2.5 text-xs leading-relaxed transition-colors cursor-pointer ${styleClass}`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {pickedOption && (
                    <div
                      className={`rounded-lg border px-3 py-2.5 text-xs leading-relaxed ${
                        pickedOption.isCorrect
                          ? 'border-emerald-800/70 bg-emerald-950/25 text-emerald-200'
                          : 'border-rose-800/70 bg-rose-950/25 text-rose-200'
                      }`}
                    >
                      {pickedOption.feedback}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
