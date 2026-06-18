import { useState } from 'react';
import { motion } from 'framer-motion';

import { POLES, JOBS, JOB_EDGES } from './data/jobsData';
import { InteractiveMap } from './components/InteractiveMap';
import { SidebarDetail } from './components/SidebarDetail';
import { FilterPanel } from './components/FilterPanel';
import type { JobWithPole } from './types';

// Enrichissement statique : on joint chaque Job avec son Pole une seule fois
const JOBS_WITH_POLE: JobWithPole[] = JOBS.map((job) => {
  const pole = POLES.find((p) => p.id === job.poleId);
  if (!pole) throw new Error(`Pôle introuvable pour le métier "${job.title}"`);
  return { ...job, pole };
});

export default function App() {
  const [selectedJob, setSelectedJob] = useState<JobWithPole | null>(null);
  const [activePoleFilter, setActivePoleFilter] = useState<string | null>(null);

  const connectionCount = JOB_EDGES.length;

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex-shrink-0 flex items-center justify-between px-5 py-3"
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backgroundColor: 'rgba(2,6,23,0.85)',
          backdropFilter: 'blur(14px)',
          zIndex: 10,
        }}
      >
        {/* Logo + Titre */}
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 flex-shrink-0 rounded-lg"
            style={{
              background:
                'conic-gradient(from 135deg, #38bdf8 0%, #ec4899 25%, #4ade80 50%, #fb923c 75%, #38bdf8 100%)',
            }}
          />
          <div>
            <h1 className="text-sm font-bold text-slate-100 leading-none tracking-tight">
              GameCraft Map
            </h1>
            <p className="text-xs text-slate-600 mt-0.5 leading-none">
              Écosystème des métiers du Jeu Vidéo
            </p>
          </div>
        </div>

        {/* Statistiques */}
        <div className="hidden sm:flex items-center gap-4 text-xs text-slate-500">
          {[
            { color: '#38bdf8', count: JOBS.length,    label: 'métiers' },
            { color: '#4ade80', count: connectionCount, label: 'connexions' },
            { color: '#fb923c', count: POLES.length,   label: 'pôles' },
          ].map(({ color, count, label }, i) => (
            <div key={label} className="flex items-center gap-4">
              {i > 0 && <div className="w-px h-3 bg-slate-800" />}
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                <span>
                  <strong className="text-slate-300 font-semibold">{count}</strong> {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.header>

      {/* ── Toolbar filtres ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.12 }}
        className="flex-shrink-0 flex items-center gap-3 px-5 py-2.5"
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.04)',
          backgroundColor: 'rgba(2,6,23,0.55)',
        }}
      >
        <span className="hidden sm:block text-xs text-slate-600 font-semibold flex-shrink-0">
          Filtrer :
        </span>
        <FilterPanel
          poles={POLES}
          activePoleFilter={activePoleFilter}
          onFilterChange={setActivePoleFilter}
        />
        {activePoleFilter && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setActivePoleFilter(null)}
            className="ml-auto hidden md:flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-200 transition-colors flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            Réinitialiser
          </motion.button>
        )}
      </motion.div>

      {/* ── Carte principale ────────────────────────────────────────────── */}
      <main className="flex-1 relative overflow-hidden">
        <InteractiveMap
          jobs={JOBS_WITH_POLE}
          edges={JOB_EDGES}
          poles={POLES}
          activePoleFilter={activePoleFilter}
          onJobSelect={setSelectedJob}
        />

        {/* Légende flottante (au-dessus de la MiniMap) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="absolute bottom-28 left-4 z-10 space-y-1.5"
        >
          <p className="text-xs text-slate-700 font-semibold mb-2 uppercase tracking-wider">
            Pôles
          </p>
          {POLES.map((pole) => (
            <button
              key={pole.id}
              onClick={() => setActivePoleFilter(activePoleFilter === pole.id ? null : pole.id)}
              className="flex items-center gap-2 transition-opacity w-full text-left"
              style={{ opacity: activePoleFilter && activePoleFilter !== pole.id ? 0.3 : 1 }}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: pole.color }}
              />
              <span
                className="text-xs transition-colors"
                style={{ color: activePoleFilter === pole.id ? pole.color : '#475569' }}
              >
                {pole.name}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Hint interaction */}
        {!selectedJob && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-slate-700 pointer-events-none select-none whitespace-nowrap"
          >
            Survolez un nœud pour révéler ses connexions · Cliquez pour les détails
          </motion.p>
        )}
      </main>

      {/* ── Panneau latéral ─────────────────────────────────────────────── */}
      <SidebarDetail job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
}
  