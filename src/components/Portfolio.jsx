import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { categories, projects } from '../data/projects'
import ProjectModal from './ProjectModal'

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  return (
    <section id="portfolio" className="px-6 py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-semibold text-white tracking-tight">Портфолио</h2>
          <p className="mt-4 text-white/60">
            Избранные кейсы по направлениям. Нажмите на проект, чтобы увидеть подробности.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === c.key
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.button
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelected(project)}
                className="group text-left rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-violet-500/40 transition-colors"
              >
                <div
                  className="h-44 w-full bg-cover bg-center bg-white/5 flex items-center justify-center text-white/20 text-sm"
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  Изображение проекта
                </div>
                <div className="p-6">
                  <span className="inline-flex items-center rounded-full bg-violet-600/15 px-3 py-1 text-xs font-medium text-violet-400">
                    {project.categoryLabel}
                  </span>
                  <h3 className="mt-3 font-medium text-white leading-snug group-hover:text-violet-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed">{project.summary}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
