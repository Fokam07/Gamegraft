import { motion } from 'framer-motion';
import type { Pole } from '../types';

interface FilterPanelProps {
  poles: Pole[];
  activePoleFilter: string | null;
  onFilterChange: (poleId: string | null) => void;
}

export function FilterPanel({ poles, activePoleFilter, onFilterChange }: FilterPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="flex items-center gap-2 flex-wrap"
    >
      {/* Bouton "Tous" */}
      <button
        onClick={() => onFilterChange(null)}
        className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200"
        style={{
          backgroundColor: activePoleFilter === null ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
          border: `1px solid ${activePoleFilter === null ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.07)'}`,
          color: activePoleFilter === null ? '#e2e8f0' : '#475569',
        }}
      >
        <span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{
            background: 'conic-gradient(#38bdf8 0deg 90deg, #ec4899 90deg 180deg, #4ade80 180deg 270deg, #fb923c 270deg 360deg)',
          }}
        />
        Tous
      </button>

      {/* Boutons par pôle */}
      {poles.map((pole) => {
        const isActive = activePoleFilter === pole.id;
        return (
          <button
            key={pole.id}
            onClick={() => onFilterChange(isActive ? null : pole.id)}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200"
            style={{
              backgroundColor: isActive ? `${pole.color}1a` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${isActive ? `${pole.color}45` : 'rgba(255,255,255,0.07)'}`,
              color: isActive ? pole.color : '#475569',
              boxShadow: isActive ? `0 0 12px ${pole.color}28` : 'none',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-opacity"
              style={{ backgroundColor: pole.color, opacity: isActive ? 1 : 0.45 }}
            />
            {pole.name}
          </button>
        );
      })}
    </motion.div>
  );
}
