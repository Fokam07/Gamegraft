import { motion } from 'framer-motion';
import type { GeoHub } from '../data/geoJobsData';
import { HUB_TYPE_LABELS, HUB_TYPE_COLORS, toUSD } from '../data/geoJobsData';

interface StatsOverlayProps {
  hubs: GeoHub[];
  selectedHub: GeoHub | null;
}

export function StatsOverlay({ hubs, selectedHub }: StatsOverlayProps) {
  const topSalaryHub = hubs.reduce((max, h) => (toUSD(h) > toUSD(max) ? h : max));
  const totalStudios = hubs.reduce((sum, h) => sum + h.majorStudios.length, 0);

  return (
    <motion.div
      className="absolute top-4 left-4 z-10"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      style={{ maxWidth: '210px' }}
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          backgroundColor: 'rgba(5,9,20,0.92)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Titre */}
        <div
          className="px-4 py-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Panorama Mondial
          </p>
        </div>

        {/* Statistiques */}
        <div
          className="px-4 py-3 space-y-2.5"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <StatRow label="Hubs actifs" value={String(hubs.length)} color="#e2e8f0" />
          <StatRow
            label="Studios référencés"
            value={String(totalStudios)}
            color="#94a3b8"
          />
          <StatRow
            label="Top salaire"
            value={topSalaryHub.city}
            color={topSalaryHub.accentColor}
          />
        </div>

        {/* Légende par type */}
        <div className="px-4 py-3 space-y-2">
          {hubs.map((hub) => {
            const isActive = selectedHub?.id === hub.id;
            return (
              <div
                key={hub.id}
                className="flex items-center gap-2 transition-opacity"
                style={{ opacity: selectedHub && !isActive ? 0.4 : 1 }}
              >
                <span
                  className="flex-shrink-0 w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: hub.accentColor,
                    boxShadow: `0 0 5px ${hub.accentColor}`,
                  }}
                />
                <span className="text-xs text-slate-400 truncate flex-1">{hub.city}</span>
                <span
                  className="text-xs font-semibold flex-shrink-0"
                  style={{ color: HUB_TYPE_COLORS[hub.hubType] }}
                >
                  {HUB_TYPE_LABELS[hub.hubType]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function StatRow({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-xs font-bold truncate" style={{ color }}>
        {value}
      </span>
    </div>
  );
}
