import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#15151b] shadow-2xl"
          >
            <div
              className="h-40 w-full bg-cover bg-center rounded-t-2xl bg-white/5"
              style={{ backgroundImage: `url(${project.image})` }}
            />

            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 6l12 12M18 6L6 18" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            <div className="p-8">
              <span className="inline-flex items-center rounded-full bg-violet-600/15 px-3 py-1 text-xs font-medium text-violet-400">
                {project.categoryLabel}
              </span>

              <h3 className="mt-4 text-2xl font-semibold text-white tracking-tight">
                {project.title}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
                    Задача
                  </h4>
                  <p className="mt-2 text-white/80 leading-relaxed">{project.task}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
                    Решение
                  </h4>
                  <p className="mt-2 text-white/80 leading-relaxed">{project.solution}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-violet-400">
                    Результат
                  </h4>
                  <p className="mt-2 text-white/90 leading-relaxed font-medium">{project.result}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
