import { motion } from 'framer-motion';

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = 'Chargement de la carte...' }: LoadingScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-950 gap-5">
      {/* Logo animé */}
      <div className="relative w-12 h-12">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: ['#38bdf8', '#ec4899', '#4ade80', '#fb923c'][i] }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: [0.6, 1.4, 0.6], opacity: [0, 0.8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
        <div className="absolute inset-2 rounded-full bg-slate-800 border border-slate-700" />
      </div>

      <p className="text-sm text-slate-500 font-medium">{message}</p>
    </div>
  );
}

interface ErrorScreenProps {
  message: string;
  onRetry: () => void;
}

export function ErrorScreen({ message, onRetry }: ErrorScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-950 gap-4">
      <div className="w-12 h-12 rounded-full bg-red-950 border border-red-800 flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f87171"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      </div>
      <div className="text-center max-w-sm">
        <p className="text-slate-200 font-semibold mb-1">Impossible de charger les données</p>
        <p className="text-sm text-slate-500">{message}</p>
      </div>
      <button
        onClick={onRetry}
        className="mt-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition-colors"
      >
        Réessayer
      </button>
    </div>
  );
}
