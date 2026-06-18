import { AnimatePresence, motion } from 'framer-motion';
import type { GeoHub } from '../data/geoJobsData';
import { HUB_TYPE_LABELS } from '../data/geoJobsData';

interface HubSidebarProps {
  hub: GeoHub | null;
  onClose: () => void;
}

// ── Animations ────────────────────────────────────────────────────────────────

const panelVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 320, damping: 28 },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.22, ease: 'easeIn' as const },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 + i * 0.055, duration: 0.26, ease: 'easeOut' as const },
  }),
};

// ── Sous-composants ───────────────────────────────────────────────────────────

function HardSkillBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium"
      style={{
        backgroundColor: `${color}14`,
        border: `1px solid ${color}30`,
        color,
      }}
    >
      {label}
    </span>
  );
}

function SoftSkillBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium bg-slate-800/60 border border-slate-700/50 text-slate-400">
      {label}
    </span>
  );
}

// ── Composant principal ───────────────────────────────────────────────────────

export function HubSidebar({ hub, onClose }: HubSidebarProps) {
  return (
    <AnimatePresence mode="wait">
      {hub && (
        <>
          {/* Backdrop semi-transparent */}
          <motion.div
            key="hub-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-20"
            style={{ background: 'rgba(0,0,0,0.30)' }}
            onClick={onClose}
          />

          {/* Panneau latéral */}
          <motion.aside
            key={hub.id}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 bottom-0 z-30 flex flex-col w-full max-w-sm"
            style={{
              backgroundColor: 'rgba(5, 9, 20, 0.98)',
              borderLeft: '1px solid rgba(255,255,255,0.07)',
              backdropFilter: 'blur(28px)',
            }}
          >
            {/* ── En-tête ────────────────────────────────────────────────── */}
            <div
              className="flex-shrink-0 flex items-start justify-between gap-3 px-6 py-5"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xl leading-none">{hub.flag}</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest truncate">
                    {hub.country} · {hub.region}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-slate-50 leading-tight tracking-tight">
                  {hub.city}
                </h2>
                <p className="text-xs font-semibold mt-1.5 tracking-wide" style={{ color: hub.accentColor }}>
                  {hub.specialty}
                </p>
              </div>

              <button
                onClick={onClose}
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-200 hover:bg-slate-800/70 transition-colors mt-0.5"
                aria-label="Fermer le panneau"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* ── Contenu défilable ──────────────────────────────────────── */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

              {/* Badge type de hub */}
              <motion.div custom={0} variants={itemVariants} initial="hidden" animate="visible">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide"
                  style={{
                    backgroundColor: `${hub.accentColor}16`,
                    color: hub.accentColor,
                    border: `1px solid ${hub.accentColor}2e`,
                  }}
                >
                  {HUB_TYPE_LABELS[hub.hubType]}
                </span>
              </motion.div>

              {/* Studios majeurs */}
              <motion.div custom={1} variants={itemVariants} initial="hidden" animate="visible">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2.5">
                  Studios Majeurs
                </h3>
                <div className="flex flex-wrap gap-2">
                  {hub.majorStudios.map((studio) => (
                    <span
                      key={studio}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800/60 border border-slate-700/50 text-slate-300"
                    >
                      {studio}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Séparateur */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }} />

              {/* Métier vedette */}
              <motion.div custom={2} variants={itemVariants} initial="hidden" animate="visible">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
                  Métier Vedette
                </p>
                <h3 className="text-xl font-bold leading-tight" style={{ color: hub.accentColor }}>
                  {hub.job.title}
                </h3>
                <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
                  {hub.job.description}
                </p>
              </motion.div>

              {/* Carte Salaire */}
              <motion.div custom={3} variants={itemVariants} initial="hidden" animate="visible">
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: `linear-gradient(135deg, ${hub.accentColor}13 0%, ${hub.accentColor}06 100%)`,
                    border: `1px solid ${hub.accentColor}22`,
                  }}
                >
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2.5">
                    Salaire moyen de départ
                  </p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span
                      className="text-4xl font-black font-mono tracking-tight leading-none tabular-nums"
                      style={{ color: hub.accentColor }}
                    >
                      {hub.job.salary.toLocaleString(hub.job.salaryLocale)}
                    </span>
                    <span className="text-xl font-bold text-slate-400">
                      {hub.job.currencySymbol}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {hub.job.currency} · Brut annuel
                  </p>
                </div>
              </motion.div>

              {/* Hard Skills */}
              <motion.div custom={4} variants={itemVariants} initial="hidden" animate="visible">
                <div className="flex items-center gap-2 mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={hub.accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                    <path d="M7 7h.01" />
                  </svg>
                  <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: hub.accentColor }}>
                    Hard Skills
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hub.job.hardSkills.map((skill) => (
                    <HardSkillBadge key={skill} label={skill} color={hub.accentColor} />
                  ))}
                </div>
              </motion.div>

              {/* Soft Skills */}
              <motion.div custom={5} variants={itemVariants} initial="hidden" animate="visible">
                <div className="flex items-center gap-2 mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                    Soft Skills
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hub.job.softSkills.map((skill) => (
                    <SoftSkillBadge key={skill} label={skill} />
                  ))}
                </div>
              </motion.div>

            </div>

            {/* ── Pied de page ───────────────────────────────────────────── */}
            <div
              className="flex-shrink-0 px-6 py-3"
              style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              <p className="text-center text-xs text-slate-700">
                Cliquez en dehors · Touche Échap pour fermer
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
