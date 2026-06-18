export interface Pole {
  id: string;
  name: string;
  color: string;
  description: string;
}

export interface Job {
  id: string;
  poleId: string;
  title: string;
  shortDescription: string;
  averageSalary: number;
  hardSkills: string[];
  softSkills: string[];
}

/** Job enrichi avec la référence complète au pôle — utilisé par les composants UI */
export interface JobWithPole extends Job {
  pole: Pole;
}

/** Connexion entre deux métiers (format local, indépendant de React Flow) */
export interface LocalEdge {
  id: string;
  source: string;
  target: string;
  label: string;
}
