import React, { useMemo, useState } from 'react';
import { useDualDev } from '../context/DualDevContext';
import { tracks } from '../data/tracks';
import { allLessons, getLessonsByTrack } from '../data/lessons';
import { GITHUB_LAB_MISSIONS, GITHUB_MODULES, GITHUB_SCENARIOS } from '../data/githubCourse';
import { LanguageIcon } from './LanguageIcon';
import { CFamilyGuideModal, CFamilyIntroBanner } from './CFamilyGuideModal';
import { TrackVideoBanner } from './VideoPlayerCard';
import { TrackId } from '../types';
import {
  Play,
  Code2,
  Trophy,
  CheckCircle2,
  Circle,
  BookOpen,
  LayoutGrid,
  Youtube,
  ArrowRight,
  GitBranch,
} from 'lucide-react';

const ROADMAP_ORDER: { trackId: TrackId; step: string; stageTitle: string; roleNote: string }[] = [
  { trackId: 'html', step: '01', stageTitle: 'Estrutura Web (HTML5)', roleNote: 'Semântica, formulários, tabelas e acessibilidade' },
  { trackId: 'css', step: '02', stageTitle: 'Design & Layout (CSS3)', roleNote: 'Box Model, Flexbox, CSS Grid e responsividade' },
  { trackId: 'javascript', step: '03', stageTitle: 'Interatividade (JavaScript)', roleNote: 'ES6+, funções, arrays funcionais e objetos' },
  { trackId: 'react', step: '04', stageTitle: 'Front-end Reativo (React)', roleNote: 'JSX, componentes, props, useState, useEffect e UI ao vivo' },
  { trackId: 'nodejs', step: '05', stageTitle: 'Back-end & APIs (Node.js)', roleNote: 'Módulos nativos (fs, path, crypto), EventEmitter e HTTP' },
  { trackId: 'sql', step: '06', stageTitle: 'Banco de Dados (SQL)', roleNote: 'SELECT, filtros, GROUP BY, JOINs, DML e DDL relacional' },
  { trackId: 'python', step: '07', stageTitle: 'Dados & Scripts (Python)', roleNote: 'Automação, listas, dicionários e lógica limpa' },
  { trackId: 'java', step: '08', stageTitle: 'Back-end Sólido (Java)', roleNote: 'Tipagem forte, métodos, matrizes e POO' },
  { trackId: 'c', step: '09', stageTitle: 'Base de Hardware (C)', roleNote: 'Ponteiros (&/*), structs e algoritmos clássicos' },
  { trackId: 'cpp', step: '10', stageTitle: 'Performance & STL (C++)', roleNote: 'std::vector, referências e POO nativa' },
  { trackId: 'csharp', step: '11', stageTitle: 'Plataforma .NET (C#)', roleNote: 'Propriedades, interfaces, exceções e LINQ' },
  { trackId: 'github', step: '12', stageTitle: 'Versionamento & Cloud (Git & GitHub)', roleNote: 'Commits, Branches, Pull Requests, Actions e Pages' },
];

export const HomeRoadmapView: React.FC = () => {
  const {
    setActiveTab,
    currentTrackId,
    setCurrentTrackId,
    setCurrentLessonId,
    completedLessonIds,
    completedGithubStepIds,
    userXp,
    userAccess,
    setVisualMode,
  } = useDualDev();

  const [isCFamilyGuideOpen, setIsCFamilyGuideOpen] = useState(false);

  const currentTrack = tracks.find((t) => t.id === currentTrackId) || tracks[0];
  const activeTrackLessons = useMemo(() => getLessonsByTrack(currentTrackId), [currentTrackId]);
  const isCFamilyActive = currentTrackId === 'c' || currentTrackId === 'cpp' || currentTrackId === 'csharp';

  const githubTotalCount = GITHUB_MODULES.length + GITHUB_LAB_MISSIONS.length + GITHUB_SCENARIOS.length;
  const totalLessonsCount = (allLessons.length || 220) + githubTotalCount;
  const totalCompletedCount = completedLessonIds.length + completedGithubStepIds.length;
  const overallPercent = Math.round((totalCompletedCount / totalLessonsCount) * 100);

  // Agrupa lições da trilha ativa por categoria para o diagrama estilo roadmap.sh
  const groupedCategories = useMemo(() => {
    if (currentTrackId === 'github') {
      return [
        {
          category: '1. Simulador Interativo de Fluxo (Terminal & Grafo)',
          items: GITHUB_LAB_MISSIONS.map((m) => ({
            id: m.id,
            title: `${m.stepNumber}. ${m.title}`,
            xp: m.xp,
            hasVideo: false,
            done: completedGithubStepIds.includes(m.id),
          })),
        },
        {
          category: '2. Guia Completo & Videoaulas (Tudo sobre o GitHub)',
          items: GITHUB_MODULES.map((m) => ({
            id: m.id,
            title: `${m.order}. ${m.title}`,
            xp: m.xp,
            hasVideo: true,
            done: completedGithubStepIds.includes(m.id),
          })),
        },
        {
          category: '3. Desafios de Cenário Real (Decisão Rápida)',
          items: GITHUB_SCENARIOS.map((s, idx) => ({
            id: s.id,
            title: `Cenário 0${idx + 1} · ${s.question}`,
            xp: s.xp,
            hasVideo: false,
            done: completedGithubStepIds.includes(s.id),
          })),
        },
      ];
    }

    const groups: {
      category: string;
      items: { id: string; title: string; xp: number; hasVideo: boolean; done: boolean }[];
    }[] = [];
    const map = new Map<
      string,
      { id: string; title: string; xp: number; hasVideo: boolean; done: boolean }[]
    >();
    for (const lesson of activeTrackLessons) {
      if (!map.has(lesson.category)) {
        const arr: { id: string; title: string; xp: number; hasVideo: boolean; done: boolean }[] = [];
        map.set(lesson.category, arr);
        groups.push({ category: lesson.category, items: arr });
      }
      map.get(lesson.category)!.push({
        id: lesson.id,
        title: lesson.title,
        xp: lesson.xp,
        hasVideo: Boolean(lesson.video),
        done: completedLessonIds.includes(lesson.id),
      });
    }
    return groups;
  }, [activeTrackLessons, currentTrackId, completedLessonIds, completedGithubStepIds]);

  const handleSelectTrack = (trackId: TrackId) => {
    setCurrentTrackId(trackId);
    const ls = getLessonsByTrack(trackId);
    if (ls.length > 0) setCurrentLessonId(ls[0].id);
  };

  const handleEnterAcademia = (trackId?: TrackId, lessonId?: string) => {
    const targetTrack = trackId || currentTrackId;
    if (trackId && trackId !== currentTrackId) {
      setCurrentTrackId(trackId);
    }
    if (lessonId) {
      setCurrentLessonId(lessonId);
    } else {
      const ls = getLessonsByTrack(targetTrack);
      if (ls.length > 0) setCurrentLessonId(ls[0].id);
    }
    setActiveTab('academia');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Cabeçalho Minimalista Estilo Roadmap */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <GitBranch className="h-3.5 w-3.5 text-[#ffbe82]" />
            <span className="font-semibold text-[#9FD6F2]">Modo Roadmap</span>
            <span aria-hidden="true">·</span>
            <span>
              {userAccess ? `${userAccess.name.split(' ')[0]} · ` : ''}
              {totalCompletedCount}/{totalLessonsCount} lições ({overallPercent}%) · {userXp} XP
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Mapa de Estudos <span className="text-[#ffbe82]">Full-Stack & Sistemas</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Navegue pelas trilhas em um mapa visual simples e direto, mantendo todas as aulas, vídeos, exercícios e ferramentas da plataforma.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleEnterAcademia()}
            className="aero-btn-primary px-4 py-2 text-xs cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 mr-1.5 fill-slate-950" />
            <span>Academia {currentTrack.name}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('playground')}
            className="aero-btn-glass px-3.5 py-2 text-xs cursor-pointer"
          >
            <Code2 className="h-3.5 w-3.5 mr-1.5 text-[#9FD6F2]" />
            <span>Playground</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('conquistas')}
            className="aero-btn-glass px-3.5 py-2 text-xs cursor-pointer"
          >
            <Trophy className="h-3.5 w-3.5 mr-1.5 text-[#ffbe82]" />
            <span>Conquistas</span>
          </button>

          <button
            type="button"
            onClick={() => setVisualMode('classic')}
            title="Alternar para o Visual Clássico"
            className="aero-btn-glass px-3.5 py-2 text-xs text-slate-200 hover:border-[#6fb7db] cursor-pointer"
          >
            <LayoutGrid className="h-3.5 w-3.5 mr-1.5 text-[#9FD6F2]" />
            <span>Visual Clássico</span>
          </button>
        </div>
      </div>

      {/* Comparativo Família C quando ativa */}
      {isCFamilyActive && (
        <CFamilyIntroBanner
          activeTrackId={currentTrackId as 'c' | 'cpp' | 'csharp'}
          onSelectTrack={handleSelectTrack}
          onOpenFullGuide={() => setIsCFamilyGuideOpen(true)}
        />
      )}

      {/* Roadmap Linear com Conectores estilo roadmap.sh/full-stack */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Rota Geral das {ROADMAP_ORDER.length} Trilhas</h2>
            <p className="text-xs text-slate-400">
              Clique em qualquer trilha conectada para abrir seus módulos e atividades abaixo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCFamilyGuideOpen(true)}
            className="aero-btn-glass px-3 py-1.5 text-xs text-[#9FD6F2] cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 mr-1.5 text-[#ffbe82]" />
            <span>Diferença: C vs C++ vs C#</span>
          </button>
        </div>

        {/* Árvore Vertical com Espinha Dorsal e Ramos Pontilhados */}
        <div className="relative py-2">
          {/* Espinha central vertical (desktop) */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#ffbe82]/70 via-[#6fb7db]/60 to-violet-500/60"
            aria-hidden="true"
          />

          <div className="space-y-4">
            {ROADMAP_ORDER.map((node, index) => {
              const track = tracks.find((t) => t.id === node.trackId);
              if (!track) return null;
              const ls = getLessonsByTrack(track.id);
              const totalCount = track.id === 'github' ? githubTotalCount : ls.length;
              const done =
                track.id === 'github'
                  ? completedGithubStepIds.length
                  : ls.filter((l) => completedLessonIds.includes(l.id)).length;
              const isSelected = track.id === currentTrackId;
              const isLeft = index % 2 === 0;
              const isDoneAll = totalCount > 0 && done >= totalCount;

              return (
                <div key={track.id} className="relative flex flex-col md:flex-row items-center">
                  {/* Nó indicador na linha central */}
                  <div
                    className={`hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 h-7 w-7 rounded-full items-center justify-center text-[11px] font-mono font-bold border transition-colors ${
                      isDoneAll
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : isSelected
                        ? 'bg-[#ffbe82] text-slate-950 border-amber-200'
                        : 'bg-[#0e1626] text-slate-300 border-slate-700'
                    }`}
                  >
                    {node.step}
                  </div>

                  {/* Conector pontilhado horizontal entre espinha e card */}
                  <div
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[calc(50%-18.5rem)] max-w-[44px] border-t-2 border-dashed ${
                      isSelected ? 'border-[#ffbe82]' : 'border-slate-700'
                    } ${isLeft ? 'right-1/2 mr-3.5' : 'left-1/2 ml-3.5'}`}
                    aria-hidden="true"
                  />

                  <div
                    className={`w-full md:w-[calc(50%-3.5rem)] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div
                      onClick={() => handleSelectTrack(track.id)}
                      className={`rounded-xl border p-4 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#ffbe82] bg-[#131f36]'
                          : 'border-slate-800 bg-[#0f172a] hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <LanguageIcon trackId={track.id} className="w-4 h-4 shrink-0" />
                          <span className="text-sm font-bold text-white truncate">{node.stageTitle}</span>
                        </div>
                        <span
                          className={`text-[11px] font-mono font-semibold shrink-0 ${
                            isDoneAll ? 'text-[#86efac]' : isSelected ? 'text-[#ffbe82]' : 'text-[#9FD6F2]'
                          }`}
                        >
                          {done}/{totalCount}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 mb-3">{node.roleNote}</p>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                        <span className="text-slate-400 font-mono">{track.totalXp} XP</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEnterAcademia(track.id);
                          }}
                          className="inline-flex items-center gap-1 font-medium text-[#9FD6F2] hover:underline cursor-pointer"
                        >
                          <span>Praticar</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Playlist em Vídeo da Trilha Selecionada */}
      <TrackVideoBanner
        track={currentTrack}
        onEnterAcademia={() => handleEnterAcademia(currentTrackId)}
      />

      {/* Árvore Detalhada de Módulos e Atividades da Trilha Ativa (Estilo roadmap.sh) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <LanguageIcon trackId={currentTrack.id} className="w-5 h-5" />
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Roadmap Detalhado · {currentTrack.name}
              </h2>
              <p className="text-xs text-slate-400">
                {currentTrackId === 'github' ? githubTotalCount : activeTrackLessons.length} atividades organizadas em ramos de aprendizado. Clique em qualquer tópico para praticar.
              </p>
            </div>
          </div>
        </div>

        <div className="relative pl-5 sm:pl-7 space-y-6">
          {/* Linha vertical contínua conectando categorias */}
          <div
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-slate-800"
            aria-hidden="true"
          />

          {groupedCategories.map((group) => {
            const catDone = group.items.filter((item) => item.done).length;
            return (
              <div key={group.category} className="relative">
                {/* Nó da categoria */}
                <div
                  className="absolute -left-5 sm:-left-6 top-1.5 h-3 w-3 rounded-full bg-[#6fb7db] border-2 border-[#0b101b]"
                  aria-hidden="true"
                />

                <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{group.category}</h3>
                    <span className="text-xs font-mono text-slate-400">
                      {catDone}/{group.items.length} concluídas
                    </span>
                  </div>

                  {/* Ramos pontilhados com as atividades */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                    {group.items.map((item) => {
                      const isDone = item.done;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            handleEnterAcademia(
                              currentTrackId,
                              currentTrackId === 'github' ? undefined : item.id
                            )
                          }
                          className={`group flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                            isDone
                              ? 'border-emerald-800/70 bg-emerald-950/25 text-emerald-100 hover:border-emerald-600'
                              : 'border-slate-800 bg-[#0b1322] text-slate-200 hover:border-[#6fb7db] hover:bg-[#121d33]'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {isDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#86efac] shrink-0" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 text-slate-600 group-hover:text-[#9FD6F2] shrink-0" />
                            )}
                            <span className="truncate font-medium">{item.title}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0 text-[10px] font-mono text-slate-400">
                            {item.hasVideo && <Youtube className="h-3 w-3 text-[#ffbe82]" />}
                            <span>+{item.xp}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CFamilyGuideModal
        isOpen={isCFamilyGuideOpen}
        onClose={() => setIsCFamilyGuideOpen(false)}
        activeTrackId={currentTrackId}
        onSelectTrack={handleSelectTrack}
      />
    </div>
  );
};
