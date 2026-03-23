import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Package, Users } from 'lucide-react'
import { useCountUp } from '../hooks/useCountUp'

const ease = [0.22, 1, 0.36, 1] as const

const brands = [
  { name: 'SAMSUNG', tone: 'text-slate-muted' },
  { name: 'Xiaomi', tone: 'text-white/90' },
  { name: 'Apple', tone: 'text-frost' },
  { name: 'SONY', tone: 'text-slate-muted' },
] as const

function yearWord(n: number) {
  if (n === 1) return 'год'
  if (n >= 2 && n <= 4) return 'года'
  return 'лет'
}

function StatCard({
  icon: Icon,
  endValue,
  suffix,
  label,
  hint,
  duration,
  inView,
  delay,
  yearMode,
}: {
  icon: typeof Users
  endValue: number
  suffix: string
  label: string
  hint: string
  duration: number
  inView: boolean
  delay: number
  yearMode?: boolean
}) {
  const n = useCountUp(endValue, duration, inView)
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5, ease }}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 20px 50px rgba(56,189,248,0.12)',
        borderColor: 'rgba(56,189,248,0.35)',
      }}
      className="rounded-3xl border border-white/10 bg-slate-card/80 p-8 text-center backdrop-blur-sm"
    >
      <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
        <Icon className="size-6" strokeWidth={1.5} />
      </div>
      <p className="font-display text-3xl font-extrabold tabular-nums text-white md:text-4xl">
        {yearMode ? (
          <>
            {n} {yearWord(n)}
          </>
        ) : (
          <>
            {n}
            {suffix}
          </>
        )}
      </p>
      <p className="mt-2 text-sm font-semibold text-frost">{label}</p>
      <p className="mt-1 text-xs text-slate-muted">{hint}</p>
    </motion.div>
  )
}

export function SocialProofSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="relative border-t border-white/10 bg-slate-deep px-4 py-16 md:px-8 md:py-20"
      aria-label="Социальное доказательство"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease }}
          className="text-center text-xs font-bold uppercase tracking-[0.2em] text-accent"
        >
          В цифрах и брендах
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.05, duration: 0.45, ease }}
          className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-muted"
        >
          Названия Samsung, Xiaomi, Apple и Sony ниже — демонстрационные текстовые маркеры для
          портфолио; проект не связан с правообладателями товарных знаков и не является их
          официальным представителем.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.12, duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 md:gap-10"
        >
          {brands.map((b, i) => (
            <motion.span
              key={b.name}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.18 + i * 0.07, duration: 0.45, ease }}
              whileHover={{ scale: 1.06, color: '#38bdf8' }}
              className={`font-display text-lg font-bold tracking-[0.2em] md:text-xl ${b.tone}`}
            >
              {b.name}
            </motion.span>
          ))}
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <StatCard
            icon={Users}
            endValue={500}
            suffix="+"
            label="довольных клиентов"
            hint="повторные покупки и рекомендации"
            duration={1600}
            inView={inView}
            delay={0.2}
          />
          <StatCard
            icon={Package}
            endValue={2500}
            suffix="+"
            label="проданных товаров"
            hint="смартфоны, аудио, умный дом"
            duration={2000}
            inView={inView}
            delay={0.28}
          />
          <StatCard
            icon={Award}
            endValue={4}
            suffix=""
            label="с 2020 года"
            hint="стабильная команда и сервис"
            duration={1200}
            inView={inView}
            delay={0.36}
            yearMode
          />
        </div>
      </div>
    </section>
  )
}
