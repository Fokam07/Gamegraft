import { AnimatePresence, motion } from 'framer-motion';
import type { JobWithPole } from '../types';

interface SidebarDetailProps {
  job: JobWithPole | null;
  onClose: () => void;
}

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

function SkillBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium leading-none"
      style={{
        backgroundColor: `${color}15`,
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
    <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium leading-none bg-slate-800/70 border border-slate-700/60 text-slate-400">
      {label}
    </span>
  );
}

export function SidebarDetail({ job, onClose }: SidebarDetailProps) {
  return (
    <AnimatePresence mode="wait">
      {job && (
        <>
          {/* Backdrop cliquable */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
          />

          {/* Panneau */}
          <motion.aside
            key={job.id}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 bottom-0 z-30 flex flex-col w-full max-w-sm"
            style={{
              backgroundColor: 'rgba(7, 11, 22, 0.98)',
              borderLeft: '1px solid rgba(255,255,255,0.07)',
              backdropFilter: 'blur(24px)',
            }}
          >
            {/* â”€â”€ Header â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
            <div
              className="flex-shrink-0 flex items-start justify-between gap-3 px-6 py-5"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: job.pole.color }}
                  />
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: job.pole.color }}
                  >
                    {job.pole.name}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-50 leading-tight">{job.title}</h2>
              </div>

              <button
                onClick={onClose}
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-200 hover:bg-slate-800/70 transition-colors"
                aria-label="Fermer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* â”€â”€ Contenu scrollable â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

              {/* Salaire */}
              <div
                className="rounded-xl p-5"
                style={{
                  background: `linear-gradient(135deg, ${job.pole.color}12 0%, ${job.pole.color}06 100%)`,
                  border: `1px solid ${job.pole.color}22`,
                }}
              >
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
                  Salaire moyen de dÃ©part
                </p>
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-5xl font-bold font-mono tracking-tight leading-none"
                    style={{ color: job.pole.color }}
                  >
                    {job.averageSalary.toLocaleString('fr-FR')}
                  </span>
                  <span className="text-xl font-semibold text-slate-400">â‚¬</span>
                  <span className="text-sm text-slate-500 self-end pb-0.5">/ an brut</span>
                </div>
                <p className="text-xs text-slate-600 mt-1.5">
                  â‰ˆ {Math.round(job.averageSalary / 12).toLocaleString('fr-FR')} â‚¬ / mois brut
                </p>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2.5">
                  Mission
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{job.shortDescription}</p>
              </div>

              {/* Hard Skills */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={job.pole.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/>
                    <path d="M7 7h.01"/>
                  </svg>
                  <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: job.pole.color }}>
                    Hard Skills
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.hardSkills.map((s) => (
                    <SkillBadge key={s} label={s} color={job.pole.color} />
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                    Soft Skills
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.softSkills.map((s) => (
                    <SoftSkillBadge key={s} label={s} />
                  ))}
                </div>
              </div>
            </div>

            {/* â”€â”€ Footer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
            <div
              className="flex-shrink-0 px-6 py-3"
              style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              <p className="text-center text-xs text-slate-700">
                Cliquez Ã  l'extÃ©rieur pour fermer
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
