import { motion } from 'framer-motion'
import { Headphones, ShieldCheck, Truck, Zap } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

const perks = [
  {
    title: 'Быстрая доставка',
    body: 'Курьер по Москве в день заказа или на следующий — без «ожидайте неделю». МО — по согласованию.',
    icon: Truck,
  },
  {
    title: 'Гарантия качества',
    body: 'Проверка комплектации перед отправкой, серийники в базе. Обмен по браку — без бюрократии.',
    icon: ShieldCheck,
  },
  {
    title: 'Поддержка клиентов',
    body: 'Живой человек в чате и по телефону. Поможем с переносом данных, настройкой роутера, чем угодно.',
    icon: Headphones,
  },
  {
    title: 'Прозрачные условия',
    body: 'Никаких скрытых платежей: доставка, гарантия и рассрочка — прописаны до оплаты.',
    icon: Zap,
  },
] as const

export function WhyUsSection() {
  return (
    <section
      id="o-nas"
      className="relative scroll-mt-24 border-t border-white/10 bg-slate-deep px-4 py-20 md:px-8 md:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Почему мы</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Спокойный сервис вместо «успей купить»
          </h2>
          <p className="mt-4 text-slate-muted md:text-lg">
            Мы не гонимся за самой низкой строкой в прайсе — зато берём на себя сопровождение после
            покупки. Так удобнее и вам, и нам.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {perks.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: 0.08 * i, duration: 0.5, ease }}
                whileHover={{ y: -4, borderColor: 'rgba(56,189,248,0.3)' }}
                className="flex gap-5 rounded-3xl border border-white/10 bg-slate-card/90 p-6 backdrop-blur-sm md:p-7"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Icon className="size-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">{p.body}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
