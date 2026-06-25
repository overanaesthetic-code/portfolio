import { useState } from 'react'

export default function Contacts() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: подключить отправку формы (например, на email-сервис или backend)
    setSent(true)
  }

  return (
    <footer id="contacts" className="px-6 py-24 border-t border-white/10">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-semibold text-white tracking-tight">
            Свяжитесь со мной
          </h2>
          <p className="mt-4 text-white/60 max-w-sm">
            Расскажите о задаче — отвечу в течение 24 часов и предложу формат
            работы.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-white/70">
            <a href="mailto:hello@example.com" className="hover:text-white transition-colors">
              ✉️ hello@example.com
            </a>
            <a
              href="https://t.me/yourusername"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              💬 Telegram
            </a>
            <a
              href="https://www.behance.net/yourusername"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              🎨 Behance
            </a>
            <a
              href="https://dribbble.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              🏀 Dribbble
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ваше имя"
            required
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-violet-500 transition-colors"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Ваш email"
            required
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-violet-500 transition-colors"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Расскажите о задаче"
            rows={4}
            required
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-violet-500 transition-colors resize-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-medium text-white hover:bg-violet-500 transition-colors"
          >
            Отправить
          </button>
          {sent && (
            <p className="text-sm text-violet-400">
              Спасибо! Сообщение зафиксировано (подключите backend для реальной отправки).
            </p>
          )}
        </form>
      </div>

      <p className="mt-20 text-center text-xs text-white/30">
        © {new Date().getFullYear()} Имя Фамилия. Все права защищены.
      </p>
    </footer>
  )
}
