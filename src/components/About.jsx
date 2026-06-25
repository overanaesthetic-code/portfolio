import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="px-6 py-24 border-t border-white/10">
      <div className="max-w-4xl mx-auto grid md:grid-cols-[200px_1fr] gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="h-48 w-48 mx-auto md:mx-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/30 text-sm"
        >
          Ваше фото
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-3xl font-semibold text-white tracking-tight">
            Обо мне и моём подходе
          </h2>
          <div className="mt-6 space-y-4 text-white/70 leading-relaxed">
            <p>
              Я работаю на стыке дизайна и педагогики: больше десяти лет
              проектирую цифровые продукты и параллельно выстраиваю
              образовательные программы как методист. Этот опыт научил меня
              одной вещи — красивый интерфейс без понятной структуры смыслов
              не решает задачу ни в продажах, ни в обучении.
            </p>
            <p>
              Тренды в дизайне меняются быстрее, чем успевают окупиться. Поэтому
              в каждом проекте я начинаю не с визуала, а с вопроса: какой
              результат должен получить человек на другой стороне экрана —
              клиент, студент или инвестор. Уже под этот результат
              выстраивается структура, текст и только потом — форма.
            </p>
            <p>
              3D-печать в этом ряду — продолжение той же идеи: способ
              материализовать идею максимально быстро и проверить её в
              реальном мире, а не только на экране.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
