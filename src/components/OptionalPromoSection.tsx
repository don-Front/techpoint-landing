import { motion } from 'framer-motion'
import { Gift, Sparkles } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

export function OptionalPromoSection() {
  return (
    <section
      id="promo"
      className="relative scroll-mt-24 px-4 py-16 md:px-8 md:py-20"
      aria-label="Акция"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-slate-deep to-midnight" />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
        aria-hidden
      />

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease }}
        whileHover={{
          boxShadow: '0 0 80px rgba(56,189,248,0.15)',
        }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-accent/25 bg-gradient-to-br from-slate-card via-slate-deep to-midnight p-10 shadow-[0_24px_80px_rgba(0,0,0,0.35)] md:p-14"
      >
        <div
          className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 left-10 size-48 rounded-full bg-accent/10 blur-2xl"
          aria-hidden
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.45, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent"
            >
              <Sparkles className="size-3.5" />
              Только для новых клиентов
            </motion.div>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-[2.75rem]">
              Скидка{' '}
              <span className="bg-gradient-to-r from-accent to-sky-200 bg-clip-text text-transparent">
                10%
              </span>{' '}
              на первую покупку
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-slate-muted md:text-lg">
              Оформите заказ через сайт или в шоуруме и назовите код{' '}
              <span className="font-mono font-semibold text-accent">TECH10</span> — мы применим скидку к
              сумме чека. Не суммируется с другими промо; действует на товары без спеццен.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-muted">
              <li className="flex items-center gap-2">
                <Gift className="size-4 shrink-0 text-accent" />
                Подарочная упаковка по запросу
              </li>
              <li className="flex items-center gap-2">
                <Gift className="size-4 shrink-0 text-accent" />
                Консультация по настройке — в подарок
              </li>
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5, ease }}
            className="flex flex-col items-start gap-4 rounded-3xl border border-white/10 bg-midnight/50 p-8 backdrop-blur-sm lg:items-stretch"
          >
            <p className="text-sm font-medium text-frost">Готовы забрать выгоду?</p>
            <motion.a
              href="#katalog"
              className="promo-cta-pulse inline-flex w-full items-center justify-center rounded-2xl bg-accent py-4 text-center text-sm font-bold text-midnight transition hover:brightness-110"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Перейти в каталог
            </motion.a>
            <motion.a
              href="#kontakty"
              whileHover={{ scale: 1.02, borderColor: 'rgba(56,189,248,0.45)' }}
              className="w-full rounded-2xl border border-white/15 py-3.5 text-center text-sm font-semibold text-white"
            >
              Получить консультацию
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
