import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WorldMap } from './components/WorldMap';
import { HubSidebar } from './components/HubSidebar';
import { StatsOverlay } from './components/StatsOverlay';
import { HUBS } from './data/geoJobsData';
import type { GeoHub } from './data/geoJobsData';

export default function GeoApp() {
  const [selectedHub, setSelectedHub] = useState<GeoHub | null>(null);

  // Touche Échap pour fermer le panneau
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedHub(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const totalStudios = HUBS.reduce((sum, h) => sum + h.majorStudios.length, 0);
  const totalSkills = HUBS.reduce((sum, h) => sum + h.job.hardSkills.length, 0);

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-white overflow-hidden">

      {/* ── En-tête ──────────────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex-shrink-0 flex items-center justify-between gap-4 px-5 py-3 z-10"
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backgroundColor: 'rgba(2,5,18,0.94)',
          backdropFilter: 'blur(16px)',
        }}
      >
        {/* Logo & titre */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 flex-shrink-0 rounded-xl flex items-center justify-center text-lg"
            style={{
              background: 'linear-gradient(135deg, #0f1f3d, #1a3361)',
              border: '1px solid rgba(56,189,248,0.25)',
              boxShadow: '0 0 16px rgba(56,189,248,0.10)',
            }}
          >
            🌍
          </div>
          <div>
            <h1 className="text-sm font-black text-slate-100 leading-none tracking-tight">
              GeoCraft Gaming
            </h1>
            <p className="text-xs text-slate-600 mt-0.5 leading-none">
              Carte mondiale des métiers du Jeu Vidéo
            </p>
          </div>
        </div>

        {/* Indicateurs stats */}
        <div className="hidden sm:flex items-center divide-x divide-slate-800/80">
          {[
            { value: HUBS.length, label: 'hubs', color: '#38bdf8' },
            { value: totalStudios, label: 'studios', color: '#4ade80' },
            { value: totalSkills, label: 'compétences', color: '#fb923c' },
          ].map(({ value, label, color }) => (
            <div key={label} className="flex items-center gap-2 px-4">
              <span
                className="text-base font-black tabular-nums"
                style={{ color }}
              >
                {value}
              </span>
              <span className="text-xs text-slate-600">{label}</span>
            </div>
          ))}
        </div>

        {/* Indication d'interaction */}
        <p className="hidden lg:block text-xs text-slate-700 italic">
          Cliquez sur un hub neon pour explorer les métiers
        </p>
      </motion.header>

      {/* ── Zone carte ───────────────────────────────────────────────────────── */}
      <main className="flex-1 relative overflow-hidden">
        <WorldMap
          hubs={HUBS}
          selectedHub={selectedHub}
          onHubSelect={setSelectedHub}
        />

        <StatsOverlay hubs={HUBS} selectedHub={selectedHub} />

        {/* Hint flottant (disparaît dès qu'un hub est sélectionné) */}
        {!selectedHub && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.8 }}
            className="absolute bottom-14 left-1/2 -translate-x-1/2 pointer-events-none z-10"
          >
            <p
              className="text-xs text-slate-700 whitespace-nowrap px-4 py-1.5 rounded-full"
              style={{
                background: 'rgba(5,9,20,0.60)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              🖱 Molette pour zoomer · Glissez pour naviguer · Cliquez un marqueur pour les détails
            </p>
          </motion.div>
        )}
      </main>

      {/* ── Panneau Hub ──────────────────────────────────────────────────────── */}
      <HubSidebar hub={selectedHub} onClose={() => setSelectedHub(null)} />
    </div>
  );
}
