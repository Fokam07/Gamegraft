"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var poleTech, poleArt, poleDesign, poleProd, gameplayProgrammer, graphicsProgrammer, conceptArtist, environmentArtist, gameDesigner, soundDesigner, producer, dataAnalyst;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('🌱 Démarrage du seeding de GameCraft Map...');
                    // Nettoyage des données existantes (ordre important à cause des FK)
                    return [4 /*yield*/, prisma.jobRelation.deleteMany()];
                case 1:
                    // Nettoyage des données existantes (ordre important à cause des FK)
                    _a.sent();
                    return [4 /*yield*/, prisma.job.deleteMany()];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, prisma.pole.deleteMany()];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, prisma.pole.create({
                            data: {
                                name: 'Tech & Dev',
                                color: '#38bdf8',
                                description: 'Développeurs et ingénieurs qui donnent vie au jeu via le code.',
                            },
                        })];
                case 4:
                    poleTech = _a.sent();
                    return [4 /*yield*/, prisma.pole.create({
                            data: {
                                name: 'Art & Visuel',
                                color: '#ec4899',
                                description: 'Artistes qui créent l\'identité visuelle et les mondes du jeu.',
                            },
                        })];
                case 5:
                    poleArt = _a.sent();
                    return [4 /*yield*/, prisma.pole.create({
                            data: {
                                name: 'Design & Son',
                                color: '#4ade80',
                                description: 'Concepteurs de l\'expérience joueur et de l\'univers sonore.',
                            },
                        })];
                case 6:
                    poleDesign = _a.sent();
                    return [4 /*yield*/, prisma.pole.create({
                            data: {
                                name: 'Production & Management',
                                color: '#fb923c',
                                description: 'Pilotes du projet qui alignent équipes, budget et calendrier.',
                            },
                        })];
                case 7:
                    poleProd = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: 'Gameplay Programmer',
                                description: 'Code les actions du joueur, l\'intelligence artificielle et les règles physiques du jeu.',
                                salary: 38000,
                                hardSkills: ['C++', 'Unreal Engine', 'Mathématiques 3D'],
                                softSkills: ['Logique', 'Résolution de problèmes', 'Esprit d\'équipe'],
                                poleId: poleTech.id,
                            },
                        })];
                case 8:
                    gameplayProgrammer = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: 'Graphics Programmer',
                                description: 'Optimise le moteur graphique, gère le rendu de la lumière, des ombres et des textures.',
                                salary: 45000,
                                hardSkills: ['HLSL/GLSL', 'DirectX/Vulkan', 'C++'],
                                softSkills: ['Rigueur', 'Abstraction mathématique'],
                                poleId: poleTech.id,
                            },
                        })];
                case 9:
                    graphicsProgrammer = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: 'Concept Artist',
                                description: 'Donne vie aux premières idées visuelles du jeu (personnages, environnements, ambiances).',
                                salary: 32000,
                                hardSkills: ['Photoshop', 'Digital Painting', 'Anatomie'],
                                softSkills: ['Créativité', 'Écoute', 'Rapidité d\'exécution'],
                                poleId: poleArt.id,
                            },
                        })];
                case 10:
                    conceptArtist = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: '3D Environment Artist',
                                description: 'Modélise et texture les décors et les mondes en trois dimensions à partir des concepts.',
                                salary: 34000,
                                hardSkills: ['Blender/Maya', 'Substance Painter', 'ZBrush'],
                                softSkills: ['Sens du détail', 'Patience', 'Sens des volumes'],
                                poleId: poleArt.id,
                            },
                        })];
                case 11:
                    environmentArtist = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: 'Game Designer',
                                description: 'Conçoit les mécaniques de jeu, l\'équilibrage, le rythme et l\'expérience globale du joueur.',
                                salary: 35000,
                                hardSkills: ['Scripting (Blueprints/C#)', 'Level Design', 'Excel/Notion'],
                                softSkills: ['Empathie joueur', 'Communication', 'Esprit d\'analyse'],
                                poleId: poleDesign.id,
                            },
                        })];
                case 12:
                    gameDesigner = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: 'Sound Designer',
                                description: 'Crée l\'univers sonore, les bruitages des monstres, les armes et intègre les sons dans le moteur.',
                                salary: 33000,
                                hardSkills: ['Pro Tools/Reaper', 'Wwise', 'Intégration Audio'],
                                softSkills: ['Sensibilité artistique', 'Attention aux détails'],
                                poleId: poleDesign.id,
                            },
                        })];
                case 13:
                    soundDesigner = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: 'Producer',
                                description: 'Le chef d\'orchestre du projet. Gère le budget, le planning, les ressources et l\'organisation des équipes.',
                                salary: 42000,
                                hardSkills: ['Méthodes Agiles (Scrum)', 'Jira', 'Gestion de budget'],
                                softSkills: ['Leadership', 'Gestion du stress', 'Organisation diplomatique'],
                                poleId: poleProd.id,
                            },
                        })];
                case 14:
                    producer = _a.sent();
                    return [4 /*yield*/, prisma.job.create({
                            data: {
                                title: 'Data Analyst',
                                description: 'Analyse le comportement des joueurs en jeu pour aider les designers à améliorer l\'expérience et la rétention.',
                                salary: 40000,
                                hardSkills: ['SQL', 'Python', 'Tableau/PowerBI'],
                                softSkills: ['Rigueur scientifique', 'Esprit de synthèse'],
                                poleId: poleProd.id,
                            },
                        })];
                case 15:
                    dataAnalyst = _a.sent();
                    // ─── CRÉATION DES RELATIONS ────────────────────────────────────────────────
                    return [4 /*yield*/, prisma.jobRelation.createMany({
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
                        })];
                case 16:
                    // ─── CRÉATION DES RELATIONS ────────────────────────────────────────────────
                    _a.sent();
                    console.log('✅ Seeding terminé avec succès !');
                    console.log("   \u2022 ".concat(4, " p\u00F4les cr\u00E9\u00E9s"));
                    console.log("   \u2022 ".concat(8, " m\u00E9tiers cr\u00E9\u00E9s"));
                    console.log("   \u2022 ".concat(5, " relations cr\u00E9\u00E9es"));
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error('❌ Erreur pendant le seeding:', e);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
