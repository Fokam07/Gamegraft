# GameCraft Map

Carte interactive et nodale des métiers du secteur du Jeu Vidéo.

## Stack Technique

- **Backend:** NestJS + Prisma + PostgreSQL
- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + React Flow + Framer Motion

## Prérequis

- Node.js 20+
- PostgreSQL 15+
- pnpm (recommandé)

## Installation & Démarrage

### 1. Base de données

```bash
# Créer la base de données PostgreSQL
createdb gamecraft_map
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# Editer .env avec vos identifiants PostgreSQL
pnpm install
pnpm prisma migrate dev --name init
pnpm prisma db seed
pnpm start:dev
```

Le backend tourne sur http://localhost:3000

### 3. Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

Le frontend tourne sur http://localhost:5173

## API Endpoints

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/jobs | Liste complète des métiers avec pôles et relations |
| GET | /api/jobs/:id | Détail d'un métier spécifique |
