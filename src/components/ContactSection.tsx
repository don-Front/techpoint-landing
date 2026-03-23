import { type FormEvent, type MouseEvent, useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

const mapEmbed =
  'https://yandex.ru/map-widget/v1/?ll=37.617635%2C55.755814&z=16&pt=37.617635%2C55.755814%2Cpm2rdm'

type Ripple = { x: number; y: number; id: number }

function RippleSubmitButton({ disabled }: { disabled: boolean }) {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const onClick = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const id = Date.now()
    setRipples((r) => [...r, { x: e.clientX - rect.left, y: e.clientY - rect.top, id }])
    window.setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 700)
  }, [])

  return (
    <button
      type="submit"
      disabled={disabled}
      onClick={onClick}
      className="relative mt-2 w-full overflow-hidden rounded-2xl bg-accent py-3.5 text-sm font-semibold text-midnight transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple-ring"
          style={{
            left: r.x,
            top: r.y,
            width: 24,
            height: 24,
            marginLeft: -12,
            marginTop: -12,
          }}
        />
      ))}
      <span className="relative z-[1] inline-flex items-center justify-center gap-2">
        <Send className="size-4" aria-hidden />
        Отправить
      </span>
    </button>
  )
}

export function ContactSection() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="kontakty" className="relative scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-deep to-midnight" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Контакты</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Приезжайте или напишите — ответим по делу
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-muted md:text-lg">
            Демо-форма для портфолио: данные никуда не уходят, только локальное сообщение об успехе.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease }}
            className="space-y-6 rounded-3xl border border-white/10 bg-slate-card/80 p-8 backdrop-blur-sm"
          >
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <MapPin className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted">Адрес</h3>
                <p className="mt-1 font-medium text-white">Москва, ул. Тверская, 7</p>
                <p className="mt-1 text-sm text-slate-muted">вход со стороны двора, павильон TechPoint</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Phone className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted">Телефон</h3>
                <a href="tel:+74951209090" className="mt-1 block text-lg font-semibold text-accent hover:underline">
                  +7 (495) 120-90-90
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Mail className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted">Email</h3>
                <a
                  href="mailto:hello@techpoint.demo"
                  className="mt-1 block font-medium text-white hover:text-accent"
                >
                  hello@techpoint.demo
                </a>
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-8 border-t border-white/10 pt-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold text-slate-muted">Имя</span>
                  <input
                    name="name"
                    required
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm text-white outline-none transition focus:border-accent/40 focus:ring-2 focus:ring-accent/20"
                    placeholder="Как к вам обращаться"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold text-slate-muted">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm text-white outline-none focus:border-accent/40 focus:ring-2 focus:ring-accent/20"
                    placeholder="you@mail.ru"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold text-slate-muted">Сообщение</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm text-white outline-none focus:border-accent/40 focus:ring-2 focus:ring-accent/20"
                    placeholder="Модель, вопрос по доставке или гарантии"
                  />
                </label>
              </div>
              <RippleSubmitButton disabled={sent} />
              <AnimatePresence mode="wait">
                {sent && (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease }}
                    className="mt-4 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-frost"
                    role="status"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                    <div>
                      <p className="font-semibold text-white">Сообщение отправлено</p>
                      <p className="mt-1 text-slate-muted">
                        Это демо: данные не уходят на сервер и остаются только в вашем браузере.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.08, ease }}
            whileHover={{
              scale: 1.015,
              boxShadow: '0 0 0 2px rgba(56,189,248,0.45), 0 24px 60px rgba(0,0,0,0.35)',
            }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-slate-card shadow-xl transition-[box-shadow] duration-300"
          >
            <div className="aspect-[4/3] w-full min-h-[280px] lg:aspect-auto lg:min-h-[420px]">
              <iframe
                title="Карта: TechPoint, Москва"
                src={mapEmbed}
                width="100%"
                height="100%"
                className="size-full min-h-[280px] border-0 grayscale-[15%] contrast-[1.05] transition duration-300 hover:grayscale-0 lg:min-h-[420px]"
                loading="lazy"
              />
            </div>
            <p className="border-t border-white/10 px-4 py-3 text-center text-xs text-slate-muted">
              Яндекс.Карты · наведите на блок — лёгкая подсветка рамки
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
