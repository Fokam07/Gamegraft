import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Démarrage du seeding de GameCraft Map...');

  // Nettoyage des données existantes (ordre important à cause des FK)
  await prisma.jobRelation.deleteMany();
  await prisma.job.deleteMany();
  await prisma.pole.deleteMany();

  // ─── CRÉATION DES PÔLES ────────────────────────────────────────────────────

  const poleTech = await prisma.pole.create({
    data: {
      name: 'Tech & Dev',
      color: '#38bdf8',
      description: 'Développeurs et ingénieurs qui donnent vie au jeu via le code.',
    },
  });

  const poleArt = await prisma.pole.create({
    data: {
      name: 'Art & Visuel',
      color: '#ec4899',
      description: 'Artistes qui créent l\'identité visuelle et les mondes du jeu.',
    },
  });

  const poleDesign = await prisma.pole.create({
    data: {
      name: 'Design & Son',
      color: '#4ade80',
      description: 'Concepteurs de l\'expérience joueur et de l\'univers sonore.',
    },
  });

  const poleProd = await prisma.pole.create({
    data: {
      name: 'Production & Management',
      color: '#fb923c',
      description: 'Pilotes du projet qui alignent équipes, budget et calendrier.',
    },
  });

  // ─── CRÉATION DES MÉTIERS ──────────────────────────────────────────────────

  // PÔLE TECH & DEV
  const gameplayProgrammer = await prisma.job.create({
    data: {
      title: 'Gameplay Programmer',
      description:
        'Code les actions du joueur, l\'intelligence artificielle et les règles physiques du jeu.',
      salary: 38000,
      hardSkills: ['C++', 'Unreal Engine', 'Mathématiques 3D'],
      softSkills: ['Logique', 'Résolution de problèmes', 'Esprit d\'équipe'],
      poleId: poleTech.id,
    },
  });

  const graphicsProgrammer = await prisma.job.create({
    data: {
      title: 'Graphics Programmer',
      description:
        'Optimise le moteur graphique, gère le rendu de la lumière, des ombres et des textures.',
      salary: 45000,
      hardSkills: ['HLSL/GLSL', 'DirectX/Vulkan', 'C++'],
      softSkills: ['Rigueur', 'Abstraction mathématique'],
      poleId: poleTech.id,
    },
  });

  // PÔLE ART & VISUEL
  const conceptArtist = await prisma.job.create({
    data: {
      title: 'Concept Artist',
      description:
        'Donne vie aux premières idées visuelles du jeu (personnages, environnements, ambiances).',
      salary: 32000,
      hardSkills: ['Photoshop', 'Digital Painting', 'Anatomie'],
      softSkills: ['Créativité', 'Écoute', 'Rapidité d\'exécution'],
      poleId: poleArt.id,
    },
  });

  const environmentArtist = await prisma.job.create({
    data: {
      title: '3D Environment Artist',
      description:
        'Modélise et texture les décors et les mondes en trois dimensions à partir des concepts.',
      salary: 34000,
      hardSkills: ['Blender/Maya', 'Substance Painter', 'ZBrush'],
      softSkills: ['Sens du détail', 'Patience', 'Sens des volumes'],
      poleId: poleArt.id,
    },
  });

  // PÔLE DESIGN & SON
  const gameDesigner = await prisma.job.create({
    data: {
      title: 'Game Designer',
      description:
        'Conçoit les mécaniques de jeu, l\'équilibrage, le rythme et l\'expérience globale du joueur.',
      salary: 35000,
      hardSkills: ['Scripting (Blueprints/C#)', 'Level Design', 'Excel/Notion'],
      softSkills: ['Empathie joueur', 'Communication', 'Esprit d\'analyse'],
      poleId: poleDesign.id,
    },
  });

  const soundDesigner = await prisma.job.create({
    data: {
      title: 'Sound Designer',
      description:
        'Crée l\'univers sonore, les bruitages des monstres, les armes et intègre les sons dans le moteur.',
      salary: 33000,
      hardSkills: ['Pro Tools/Reaper', 'Wwise', 'Intégration Audio'],
      softSkills: ['Sensibilité artistique', 'Attention aux détails'],
      poleId: poleDesign.id,
    },
  });

  // PÔLE PRODUCTION & MANAGEMENT
  const producer = await prisma.job.create({
    data: {
      title: 'Producer',
      description:
        'Le chef d\'orchestre du projet. Gère le budget, le planning, les ressources et l\'organisation des équipes.',
      salary: 42000,
      hardSkills: ['Méthodes Agiles (Scrum)', 'Jira', 'Gestion de budget'],
      softSkills: ['Leadership', 'Gestion du stress', 'Organisation diplomatique'],
      poleId: poleProd.id,
    },
  });

  const dataAnalyst = await prisma.job.create({
    data: {
      title: 'Data Analyst',
      description:
        'Analyse le comportement des joueurs en jeu pour aider les designers à améliorer l\'expérience et la rétention.',
      salary: 40000,
      hardSkills: ['SQL', 'Python', 'Tableau/PowerBI'],
      softSkills: ['Rigueur scientifique', 'Esprit de synthèse'],
      poleId: poleProd.id,
    },
  });

  // ─── CRÉATION DES RELATIONS ────────────────────────────────────────────────

  await prisma.jobRelation.createMany({
    data: [
      {
        sourceJobId: gameDesigner.id,
        targetJobId: gameplayProgrammer.id,
        label: 'Traduction des mécaniques en code',
      },
      {
        sourceJobId: conceptArtist.id,
        targetJobId: environmentArtist.id,
        label: 'Passage de la 2D à la 3D',
      },
      {
        sourceJobId: gameDesigner.id,
        targetJobId: producer.id,
        label: 'Suivi de l\'avancement des fonctionnalités',
      },
      {
        sourceJobId: gameplayProgrammer.id,
        targetJobId: graphicsProgrammer.id,
        label: 'Optimisation du code et des visuels',
      },
      {
        sourceJobId: dataAnalyst.id,
        targetJobId: gameDesigner.id,
        label: 'Ajustement de la difficulté selon les retours stats',
      },
    ],
  });

  console.log('✅ Seeding terminé avec succès !');
  console.log(`   • ${4} pôles créés`);
  console.log(`   • ${8} métiers créés`);
  console.log(`   • ${5} relations créées`);
}

main()
  .catch((e) => {
    console.error('❌ Erreur pendant le seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
