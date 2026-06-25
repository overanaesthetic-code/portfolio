import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 px-6 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(108,92,231,0.35), transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-tight"
        >
          Проектирую сайты, презентации и обучение
          <span className="text-violet-400"> через смыслы</span>, а не шаблоны
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-lg text-white/60 max-w-2xl mx-auto"
        >
          Я совмещаю веб-дизайн, педагогическую методологию и 3D-печать —
          чтобы превращать сложные идеи в понятные продукты, которые ведут
          пользователя или студента к результату.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center rounded-full bg-violet-600 px-6 py-3 text-sm font-medium text-white hover:bg-violet-500 transition-colors"
          >
            Смотреть работы
          </a>
          <a
            href="#contacts"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/80 hover:bg-white/10 transition-colors"
          >
            Связаться
          </a>
        </motion.div>
      </div>
    </section>
  )
}
