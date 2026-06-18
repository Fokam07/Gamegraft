import type { Pole, Job, LocalEdge } from '../types';

// ─── PÔLES ────────────────────────────────────────────────────────────────────

export const POLES: Pole[] = [
  {
    id: 'tech-dev',
    name: 'Tech & Dev',
    color: '#38bdf8',
    description: 'Développeurs et ingénieurs qui donnent vie au jeu via le code.',
  },
  {
    id: 'art-visuel',
    name: 'Art & Visuel',
    color: '#ec4899',
    description: "Artistes qui créent l'identité visuelle et les mondes du jeu.",
  },
  {
    id: 'design-son',
    name: 'Design & Son',
    color: '#4ade80',
    description: "Concepteurs de l'expérience joueur et de l'univers sonore.",
  },
  {
    id: 'production-edition',
    name: 'Production & Édition',
    color: '#fb923c',
    description: 'Pilotes du projet qui alignent équipes, budget et calendrier.',
  },
];

// ─── MÉTIERS ──────────────────────────────────────────────────────────────────

export const JOBS: Job[] = [
  // ── Tech & Dev
  {
    id: 'gameplay-programmer',
    poleId: 'tech-dev',
    title: 'Gameplay Programmer',
    shortDescription:
      "Code les actions du joueur, l'intelligence artificielle des ennemis et les règles physiques du jeu. Traduit la vision du Game Designer en systèmes interactifs.",
    averageSalary: 38000,
    hardSkills: ['C++', 'Unreal Engine', 'Mathématiques 3D', 'Blueprints'],
    softSkills: ['Logique', 'Résolution de problèmes', "Esprit d'équipe"],
  },
  {
    id: 'graphics-programmer',
    poleId: 'tech-dev',
    title: 'Graphics Programmer',
    shortDescription:
      'Optimise le moteur graphique, gère le rendu de la lumière, des ombres et des textures. Travaille à la frontière entre le code et les arts visuels.',
    averageSalary: 45000,
    hardSkills: ['HLSL/GLSL', 'DirectX/Vulkan', 'C++', 'Optimisation GPU'],
    softSkills: ['Rigueur', 'Abstraction mathématique', 'Patience'],
  },

  // ── Art & Visuel
  {
    id: 'concept-artist',
    poleId: 'art-visuel',
    title: 'Concept Artist',
    shortDescription:
      'Donne vie aux premières idées visuelles du jeu (personnages, environnements, ambiances). Son travail est le point de départ de toute la production artistique.',
    averageSalary: 32000,
    hardSkills: ['Photoshop', 'Digital Painting', 'Anatomie', 'Perspective'],
    softSkills: ['Créativité', 'Écoute', "Rapidité d'exécution"],
  },
  {
    id: '3d-environment-artist',
    poleId: 'art-visuel',
    title: '3D Environment Artist',
    shortDescription:
      "Modélise et texture les décors et les mondes en trois dimensions à partir des concepts. Crée les assets qui composent l'environnement jouable.",
    averageSalary: 34000,
    hardSkills: ['Blender/Maya', 'Substance Painter', 'ZBrush', 'UV Mapping'],
    softSkills: ['Sens du détail', 'Patience', 'Sens des volumes'],
  },

  // ── Design & Son
  {
    id: 'game-designer',
    poleId: 'design-son',
    title: 'Game Designer',
    shortDescription:
      "Conçoit les mécaniques de jeu, l'équilibrage, le rythme et l'expérience globale du joueur. Il est le garant du fun et de la cohérence du game design.",
    averageSalary: 35000,
    hardSkills: ['Scripting (Blueprints/C#)', 'Level Design', 'Excel/Notion', 'Prototypage'],
    softSkills: ['Empathie joueur', 'Communication', "Esprit d'analyse"],
  },
  {
    id: 'sound-designer',
    poleId: 'design-son',
    title: 'Sound Designer',
    shortDescription:
      "Crée l'univers sonore du jeu : bruitages des armes, cris des monstres, ambiances des niveaux. Intègre les sons directement dans le moteur de jeu.",
    averageSalary: 33000,
    hardSkills: ['Pro Tools/Reaper', 'Wwise', 'Intégration Audio', 'Field Recording'],
    softSkills: ['Sensibilité artistique', 'Attention aux détails', 'Curiosité'],
  },

  // ── Production & Édition
  {
    id: 'producer',
    poleId: 'production-edition',
    title: 'Producer',
    shortDescription:
      "Chef d'orchestre du projet. Gère le budget, le planning, les ressources et l'organisation des équipes pour livrer le jeu dans les délais et la qualité prévus.",
    averageSalary: 42000,
    hardSkills: ['Méthodes Agiles (Scrum)', 'Jira', 'Gestion de budget', 'MS Project'],
    softSkills: ['Leadership', 'Gestion du stress', 'Organisation diplomatique'],
  },
  {
    id: 'data-analyst',
    poleId: 'production-edition',
    title: 'Data Analyst',
    shortDescription:
      "Analyse le comportement des joueurs en temps réel pour aider les équipes à améliorer l'expérience, la rétention et la monétisation du jeu.",
    averageSalary: 40000,
    hardSkills: ['SQL', 'Python', 'Tableau/PowerBI', 'A/B Testing'],
    softSkills: ['Rigueur scientifique', 'Esprit de synthèse', 'Curiosité'],
  },
];

// ─── CONNEXIONS ───────────────────────────────────────────────────────────────

export const JOB_EDGES: LocalEdge[] = [
  {
    id: 'edge-gamedesigner-gameplayprogrammer',
    source: 'game-designer',
    target: 'gameplay-programmer',
    label: 'Traduction des mécaniques en code',
  },
  {
    id: 'edge-conceptartist-3denvartist',
    source: 'concept-artist',
    target: '3d-environment-artist',
    label: 'Passage de la 2D à la 3D',
  },
  {
    id: 'edge-gamedesigner-producer',
    source: 'game-designer',
    target: 'producer',
    label: 'Suivi des fonctionnalités',
  },
  {
    id: 'edge-gameplayprogrammer-graphicsprogrammer',
    source: 'gameplay-programmer',
    target: 'graphics-programmer',
    label: 'Optimisation code & visuels',
  },
  {
    id: 'edge-dataanalyst-gamedesigner',
    source: 'data-analyst',
    target: 'game-designer',
    label: 'Ajustement par les stats joueurs',
  },
];
