import { motion } from 'framer-motion'

const items = [
  {
    title: 'Веб-дизайн и презентации',
    description:
      'Сайты, лендинги и слайды, которые решают конкретные бизнес-задачи: повышают конверсию, упрощают продажи и доносят сложные идеи понятным языком.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="4" width="18" height="14" rx="2" strokeWidth="1.5" />
        <path d="M3 9h18M8 18v2M16 18v2" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Образовательный контент и метод-дизайн',
    description:
      'Структурирую учебные программы и материалы так, чтобы каждый студент мог дойти до результата — через понятную логику, а не интуицию автора.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 4l9 4-9 4-9-4 9-4z" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M5 11v5c0 1.5 3 3 7 3s7-1.5 7-3v-5" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: '3D-печать на заказ',
    description:
      'Материализую идеи в физические объекты: прототипы, макеты и функциональные изделия — от моделирования до готовой печати.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function Focus() {
  return (
    <section id="work" className="px-6 py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-semibold text-white tracking-tight">
            Мои направления и сила
          </h2>
          <p className="mt-4 text-white/60">
            Три области, в которых проектирование смысла важнее формы.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-violet-500/40 transition-colors"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/15 text-violet-400">
                {item.icon}
              </div>
              <h3 className="mt-6 text-lg font-medium text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-white/60 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
