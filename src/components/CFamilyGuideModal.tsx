import React from 'react';
import { X, Cpu, Layers, Sparkles, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';
import { TrackId } from '../types';
import { LanguageIcon } from './LanguageIcon';

export const C_FAMILY_GUIDE_STORAGE_KEY = 'dualdev_c_family_guide_seen_v1';

interface CFamilyGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTrackId?: TrackId;
  onSelectTrack?: (trackId: 'c' | 'cpp' | 'csharp') => void;
}

interface LanguageComparison {
  id: 'c' | 'cpp' | 'csharp';
  name: string;
  year: string;
  creator: string;
  paradigm: string;
  memory: string;
  execution: string;
  outputCmd: string;
  fileExt: string;
  bestFor: string;
  badgeClass: string;
  summary: string;
  sampleCode: string;
}

export const C_FAMILY_LANGUAGES: LanguageComparison[] = [
  {
    id: 'c',
    name: 'C',
    year: '1972',
    creator: 'Dennis Ritchie (Bell Labs)',
    paradigm: 'Procedural / Estruturado',
    memory: 'Manual (ponteiros, malloc / free)',
    execution: 'Compilada direto para código de máquina nativo',
    outputCmd: 'printf("Olá, DualDev!\\n");',
    fileExt: 'main.c',
    bestFor: 'Sistemas operacionais, firmwares, drivers e embarcados',
    badgeClass: 'bg-sky-500/15 text-[#9FD6F2] border-sky-500/30',
    summary:
      'A base histórica das linguagens modernas. Ensina como o computador realmente funciona por baixo dos panos: tipos primitivos, ponteiros, endereços de memória e eficiência máxima.',
    sampleCode: `#include <stdio.h>\n\nint main() {\n    printf("Olá de C!\\n");\n    return 0;\n}`,
  },
  {
    id: 'cpp',
    name: 'C++',
    year: '1985',
    creator: 'Bjarne Stroustrup',
    paradigm: 'Multiparadigma (Procedural + POO + Genérico)',
    memory: 'Manual ou RAII (smart pointers, destrutores)',
    execution: 'Compilada para código nativo (zero-overhead)',
    outputCmd: 'std::cout << "Olá, DualDev!" << std::endl;',
    fileExt: 'main.cpp',
    bestFor: 'Motores de jogos (Unreal), navegadores, bancos de dados e tempo real',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    summary:
      'Nasceu como "C com Classes". Mantém o desempenho nativo de C, mas adiciona Orientação a Objetos, sobrecarga, referências e a poderosa biblioteca padrão STL (vector, string, sort).',
    sampleCode: `#include <iostream>\n\nint main() {\n    std::cout << "Olá de C++!" << std::endl;\n    return 0;\n}`,
  },
  {
    id: 'csharp',
    name: 'C#',
    year: '2000',
    creator: 'Anders Hejlsberg (Microsoft)',
    paradigm: 'Orientada a Objetos Moderna + Funcional (LINQ)',
    memory: 'Gerenciada (Garbage Collector automático no .NET)',
    execution: 'Compilada para IL e executada pela CLR (.NET)',
    outputCmd: 'Console.WriteLine("Olá, DualDev!");',
    fileExt: 'Program.cs',
    bestFor: 'APIs corporativas (ASP.NET), jogos na Unity, desktop e mobile',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    summary:
      'Inspirada na sintaxe da família C e na segurança do Java. Você não precisa gerenciar ponteiros manualmente: o .NET cuida da memória enquanto você usa propriedades, List<T> e LINQ.',
    sampleCode: `using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Olá de C#!");\n    }\n}`,
  },
];

export const CFamilyGuideModal: React.FC<CFamilyGuideModalProps> = ({
  isOpen,
  onClose,
  activeTrackId,
  onSelectTrack,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="c-family-guide-title"
    >
      <div className="aero-card w-full max-w-5xl bg-[#0f172a] border border-slate-700/80 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-[#0e1626] px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-lg bg-[#6fb7db]/15 border border-[#6fb7db]/30 flex items-center justify-center text-[#9FD6F2] shrink-0">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 id="c-family-guide-title" className="text-base sm:text-lg font-bold text-white tracking-tight">
                Qual a diferença entre C, C++ e C#?
              </h2>
              <p className="text-xs text-slate-400">
                Elas compartilham chaves {'{ }'} e ponto e vírgula (;), mas resolvem problemas bem diferentes.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors shrink-0"
            aria-label="Fechar guia"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Corpo com rolagem */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Analogia rápida */}
          <div className="rounded-lg border border-slate-800 bg-[#0b1322] p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="flex items-start gap-2.5">
              <Cpu className="h-4 w-4 text-[#9FD6F2] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block">C — Controle Total do Hardware</span>
                <span className="text-slate-400 leading-relaxed">
                  Como dirigir um carro de câmbio manual sem eletrônica: leve, direto e rápido, mas você controla a memória.
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Layers className="h-4 w-4 text-indigo-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block">C++ — C com Superpoderes de POO</span>
                <span className="text-slate-400 leading-relaxed">
                  Mantém a velocidade extrema de C e adiciona Classes, Herança, Polimorfismo e coleções prontas da STL.
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-violet-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block">C# — Produtividade Moderna (.NET)</span>
                <span className="text-slate-400 leading-relaxed">
                  Linguagem moderna com Garbage Collector automático, tipagem forte, propriedades e foco em apps, APIs e Unity.
                </span>
              </div>
            </div>
          </div>

          {/* 3 Cards comparativos */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {C_FAMILY_LANGUAGES.map((lang) => {
              const isSelected = activeTrackId === lang.id;
              return (
                <div
                  key={lang.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                    isSelected
                      ? 'bg-[#132038] border-[#6fb7db]/70 shadow-[0_0_24px_rgba(111,183,219,0.12)]'
                      : 'bg-[#0b1220] border-slate-800'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <LanguageIcon trackId={lang.id} className="w-7 h-7" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-white">{lang.name}</h3>
                            <span className="text-[11px] font-mono text-slate-400">{lang.year}</span>
                          </div>
                          <p className="text-[11px] text-slate-400">{lang.creator}</p>
                        </div>
                      </div>
                      {isSelected && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#9FD6F2]/15 text-[#9FD6F2] border border-[#9FD6F2]/30">
                          Atual
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">{lang.summary}</p>

                    <div className="space-y-1.5 text-xs border-t border-slate-800/80 pt-3">
                      <div>
                        <span className="text-slate-500">Paradigma: </span>
                        <span className="text-slate-200 font-medium">{lang.paradigm}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Memória: </span>
                        <span className="text-slate-200">{lang.memory}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Execução: </span>
                        <span className="text-slate-200">{lang.execution}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Onde brilha: </span>
                        <span className="text-[#ffbe82] font-medium">{lang.bestFor}</span>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#070e17] border border-slate-800 p-2.5">
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mb-1.5">
                        <span>Exemplo mínimo</span>
                        <span>{lang.fileExt}</span>
                      </div>
                      <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
                        {lang.sampleCode}
                      </pre>
                    </div>
                  </div>

                  {onSelectTrack && (
                    <button
                      onClick={() => {
                        onSelectTrack(lang.id);
                        onClose();
                      }}
                      className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                        isSelected
                          ? 'aero-btn-primary'
                          : 'aero-btn-glass text-slate-200 hover:text-white'
                      }`}
                    >
                      <span>{isSelected ? `Continuar em ${lang.name}` : `Iniciar trilha ${lang.name}`}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tabela Resumo de Decisão */}
          <div className="rounded-lg border border-slate-800 bg-[#0b1220] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 bg-[#0e1626] flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Qual escolher para começar?</span>
              <span className="text-[11px] text-slate-400">Todas têm 40 aulas progressivas na DualDev</span>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#86efac] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Comece por C</strong> se quer entender algoritmos clássicos, ponteiros e a base de toda a computação.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#86efac] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Comece por C++</strong> se busca máxima performance com Orientação a Objetos, jogos e maratonas de programação.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#86efac] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Comece por C#</strong> se quer produtividade no mercado corporativo, APIs web ou desenvolvimento de jogos na Unity.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="border-t border-slate-800 bg-[#0e1626] px-5 py-3 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            Você pode reabrir este comparativo a qualquer momento na barra da Academia.
          </span>
          <button onClick={onClose} className="aero-btn-primary px-4 py-1.5 text-xs whitespace-nowrap shrink-0">
            Entendi, vamos praticar!
          </button>
        </div>
      </div>
    </div>
  );
};

interface CFamilyIntroBannerProps {
  activeTrackId: 'c' | 'cpp' | 'csharp';
  onSelectTrack: (trackId: 'c' | 'cpp' | 'csharp') => void;
  onOpenFullGuide: () => void;
}

export const CFamilyIntroBanner: React.FC<CFamilyIntroBannerProps> = ({
  activeTrackId,
  onSelectTrack,
  onOpenFullGuide,
}) => {
  return (
    <div className="aero-card p-5 bg-[#0f172a] border border-slate-800/90 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#ffbe82]" />
            <h3 className="text-sm font-bold text-white">
              Entenda antes de iniciar: C vs C++ vs C#
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Apesar dos nomes parecidos, cada uma pertence a uma geração e tem um modelo próprio de memória e programação.
          </p>
        </div>

        <button
          onClick={onOpenFullGuide}
          className="aero-btn-glass px-3.5 py-2 text-xs text-[#9FD6F2] whitespace-nowrap shrink-0"
        >
          Ver comparativo completo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {C_FAMILY_LANGUAGES.map((lang) => {
          const active = activeTrackId === lang.id;
          return (
            <button
              key={lang.id}
              onClick={() => onSelectTrack(lang.id)}
              className={`text-left rounded-lg border p-3.5 transition-all space-y-2 ${
                active
                  ? 'bg-[#14223a] border-[#6fb7db]/70'
                  : 'bg-[#0b1220] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <LanguageIcon trackId={lang.id} className="w-5 h-5" />
                  <span className="text-sm font-bold text-white">{lang.name}</span>
                  <span className="text-[11px] font-mono text-slate-500">({lang.year})</span>
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${lang.badgeClass}`}>
                  {lang.fileExt}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-slate-100">{lang.paradigm}:</strong> {lang.memory}.
              </p>
              <p className="text-[11px] text-slate-400">
                Saída: <code className="text-[#9FD6F2] font-mono">{lang.outputCmd}</code>
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
