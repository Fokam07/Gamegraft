// ─── Types ───────────────────────────────────────────────────────────────────

export interface GeoJob {
  title: string;
  description: string;
  salary: number;
  currency: string;
  currencySymbol: string;
  salaryLocale: string;
  hardSkills: string[];
  softSkills: string[];
}

export type HubType = 'tech' | 'art' | 'design' | 'production';

export interface GeoHub {
  id: string;
  city: string;
  country: string;
  flag: string;
  region: string;
  coordinates: [number, number]; // [longitude, latitude] — format react-simple-maps
  specialty: string;
  majorStudios: string[];
  accentColor: string;
  hubType: HubType;
  job: GeoJob;
}

// ─── Données ─────────────────────────────────────────────────────────────────

export const HUBS: GeoHub[] = [
  {
    id: 'montreal',
    city: 'Montréal',
    country: 'Canada',
    flag: '🇨🇦',
    region: 'Amérique du Nord',
    coordinates: [-73.56, 45.5],
    specialty: 'Studios AAA – Blockbusters',
    majorStudios: ['Ubisoft Montréal', 'EA Sports', 'Warner Bros. Games'],
    accentColor: '#fb923c',
    hubType: 'art',
    job: {
      title: '3D Environment Artist',
      description:
        'Modélisation et texturing des environnements 3D immersifs pour les titres AAA. Collaboration avec les équipes Level Design pour garantir cohérence et qualité artistique.',
      salary: 65_000,
      currency: 'CAD',
      currencySymbol: 'CA$',
      salaryLocale: 'fr-CA',
      hardSkills: ['Maya', 'ZBrush', 'Unreal Engine 5', 'Substance Painter', 'Houdini'],
      softSkills: ['Travail en équipe', 'Gestion du stress', 'Itération rapide'],
    },
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japon',
    flag: '🇯🇵',
    region: 'Asie-Pacifique',
    coordinates: [139.69, 35.67],
    specialty: 'Consoles & Éditeurs Historiques',
    majorStudios: ['Nintendo', 'Sony Interactive', 'Capcom', 'Square Enix'],
    accentColor: '#a78bfa',
    hubType: 'design',
    job: {
      title: 'Game Designer',
      description:
        "Conception des systèmes de jeu, du level design et de l'équilibrage pour des titres console emblématiques. Garant de l'expérience et du plaisir de jeu.",
      salary: 6_000_000,
      currency: 'JPY',
      currencySymbol: '¥',
      salaryLocale: 'ja-JP',
      hardSkills: ['Level Design', 'Équilibrage', 'Scripting Lua', 'Rédaction GDD', 'Prototyping'],
      softSkills: ['Rigueur', 'Vision artistique', 'Sens du détail'],
    },
  },
  {
    id: 'san-francisco',
    city: 'San Francisco',
    country: 'États-Unis',
    flag: '🇺🇸',
    region: 'Amérique du Nord',
    coordinates: [-122.41, 37.77],
    specialty: 'Tech, Mobile & Moteurs de Jeu',
    majorStudios: ['Unity Technologies', 'Zynga', 'Electronic Arts'],
    accentColor: '#38bdf8',
    hubType: 'tech',
    job: {
      title: 'Graphics Programmer',
      description:
        'Développement des pipelines de rendu temps réel et optimisation GPU pour les moteurs de jeux modernes. R&D sur les nouvelles techniques de rendu photoréaliste.',
      salary: 130_000,
      currency: 'USD',
      currencySymbol: '$',
      salaryLocale: 'en-US',
      hardSkills: ['C++', 'Vulkan', 'DirectX 12', 'HLSL', 'GLSL', 'Metal'],
      softSkills: ['Mathématiques appliquées', 'Optimisation bas-niveau', 'R&D autonome'],
    },
  },
  {
    id: 'paris',
    city: 'Paris',
    country: 'France',
    flag: '🇫🇷',
    region: 'Europe',
    coordinates: [2.35, 48.85],
    specialty: 'Jeux Indépendants & AA Premium',
    majorStudios: ["Don't Nod", 'Focus Entertainment', 'Amplitude Studios', 'Ubisoft Paris'],
    accentColor: '#4ade80',
    hubType: 'production',
    job: {
      title: 'Gameplay Programmer',
      description:
        "Implémentation des mécaniques de gameplay, systèmes d'IA et architecture logicielle pour les titres AA français. Moteur de l'expérience interactive.",
      salary: 42_000,
      currency: 'EUR',
      currencySymbol: '€',
      salaryLocale: 'fr-FR',
      hardSkills: ['C#', 'Unity', 'Intelligence Artificielle', 'Architecture logicielle', 'Git'],
      softSkills: ['Autonomie', 'Logique pure', 'Résolution de problèmes'],
    },
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export const HUB_TYPE_LABELS: Record<HubType, string> = {
  tech: 'Tech & Moteur',
  art: 'Art & Visuel',
  design: 'Game Design',
  production: 'Production & AA',
};

export const HUB_TYPE_COLORS: Record<HubType, string> = {
  tech: '#38bdf8',
  art: '#fb923c',
  design: '#a78bfa',
  production: '#4ade80',
};

/** Convertit un salaire dans sa valeur approximative en USD pour comparaison */
export function toUSD(hub: GeoHub): number {
  switch (hub.job.currency) {
    case 'USD': return hub.job.salary;
    case 'EUR': return hub.job.salary * 1.08;
    case 'CAD': return hub.job.salary * 0.73;
    case 'JPY': return hub.job.salary / 150;
    default:    return hub.job.salary;
  }
}
