import { Track } from '../types';
import { javaLessons } from './lessons/javaLessons';
import { pythonLessons } from './lessons/pythonLessons';
import { jsLessons } from './lessons/jsLessons';
import { cLessons } from './lessons/cLessons';
import { cppLessons } from './lessons/cppLessons';
import { csharpLessons } from './lessons/csharpLessons';
import { htmlLessons, cssLessons } from './lessons/htmlCssLessons';
import { TRACK_VIDEO_PLAYLISTS } from './videos';
import { GITHUB_LAB_MISSIONS, GITHUB_MODULES, GITHUB_SCENARIOS } from './githubCourse';

const githubTotalLessons = GITHUB_MODULES.length + GITHUB_LAB_MISSIONS.length + GITHUB_SCENARIOS.length;
const githubTotalXp =
  GITHUB_MODULES.reduce((acc, m) => acc + m.xp, 0) +
  GITHUB_LAB_MISSIONS.reduce((acc, m) => acc + m.xp, 0) +
  GITHUB_SCENARIOS.reduce((acc, s) => acc + s.xp, 0);

const baseTracks: Track[] = [
  {
    id: 'java',
    name: 'Java',
    tagline: 'Linguagem robusta, orientada a objetos e corporativa',
    description: 'Aprenda Java moderno do zero: método main, criação de métodos com parâmetros tipados, manipulação de arrays e strings, orientação a objetos e boas práticas.',
    iconName: 'Coffee',
    badgeColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    accentColor: 'from-orange-500 to-amber-600',
    totalLessons: javaLessons.length,
    totalXp: javaLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'python',
    name: 'Python',
    tagline: 'Sintaxe limpa, análise de dados e automação',
    description: 'Domine a linguagem mais requisitada para automação de tarefas, processamento de dados e scripts rápidos com sintaxe elegante e intuitiva.',
    iconName: 'FileCode2',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    accentColor: 'from-blue-500 to-cyan-600',
    totalLessons: pythonLessons.length,
    totalXp: pythonLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    tagline: 'A linguagem onipresente da Web e Full-Stack',
    description: 'Aprenda JS moderno (ES6+), manipulação de dados assíncrona, closures, funções de ordem superior e integração web.',
    iconName: 'Code',
    badgeColor: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    accentColor: 'from-yellow-500 to-amber-500',
    totalLessons: jsLessons.length,
    totalXp: jsLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'c',
    name: 'C',
    tagline: 'Procedural, ponteiros e base direta do hardware',
    description: 'Domine a linguagem fundamental da computação: printf, vetores, matrizes, ponteiros (& e *), structs e algoritmos clássicos compilados.',
    iconName: 'Cpu',
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    accentColor: 'from-sky-500 to-indigo-600',
    totalLessons: cLessons.length,
    totalXp: cLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'cpp',
    name: 'C++',
    tagline: 'Performance nativa, STL (vector) e Orientação a Objetos',
    description: 'Evolua além do C com std::cout, std::string, std::vector, referências (&), classes, herança, polimorfismo e algoritmos de alto desempenho.',
    iconName: 'Layers',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    accentColor: 'from-indigo-500 to-blue-600',
    totalLessons: cppLessons.length,
    totalXp: cppLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'csharp',
    name: 'C#',
    tagline: 'Produtividade moderna .NET, Propriedades e LINQ',
    description: 'Construa aplicações com Console.WriteLine, interpolação $"", List<T>, propriedades { get; set; }, interfaces, POO e consultas LINQ.',
    iconName: 'Sparkles',
    badgeColor: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    accentColor: 'from-violet-500 to-purple-600',
    totalLessons: csharpLessons.length,
    totalXp: csharpLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'html',
    name: 'HTML5',
    tagline: 'Estruturação semântica e acessibilidade web',
    description: 'A fundação da web: aprenda a estruturar sites e aplicações com boas práticas de semântica e SEO.',
    iconName: 'Globe',
    badgeColor: 'bg-red-500/10 text-red-400 border-red-500/20',
    accentColor: 'from-red-500 to-orange-500',
    totalLessons: htmlLessons.length,
    totalXp: htmlLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'css',
    name: 'CSS3',
    tagline: 'Design de interfaces modernas e responsivas',
    description: 'Dê vida às suas páginas com Flexbox, Grid, cores modernas e transições fluidas.',
    iconName: 'Palette',
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    accentColor: 'from-sky-500 to-blue-600',
    totalLessons: cssLessons.length,
    totalXp: cssLessons.reduce((acc, curr) => acc + curr.xp, 0),
  },
  {
    id: 'github',
    name: 'Git & GitHub',
    tagline: 'Versionamento, Branches, Pull Requests, Actions e Pages',
    description:
      'Aprenda Git & GitHub com método prático diferente: simulador visual de fluxo e terminal ao vivo, 8 módulos completos com vídeos e desafios de cenário.',
    iconName: 'GitBranch',
    badgeColor: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    accentColor: 'from-amber-400 to-sky-500',
    totalLessons: githubTotalLessons,
    totalXp: githubTotalXp,
  },
];

export const tracks: Track[] = baseTracks.map((track) => ({
  ...track,
  videoPlaylist: TRACK_VIDEO_PLAYLISTS[track.id],
}));
