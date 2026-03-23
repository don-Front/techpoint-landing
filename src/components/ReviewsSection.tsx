import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { IMAGES } from '../data/media'
import { SafeImage } from './SafeImage'

const ease = [0.22, 1, 0.36, 1] as const

const reviews = [
  {
    name: 'Светлана Орлова',
    role: 'закупки, небольшая студия',
    text: 'Брали пять мониторов и док-станции. Привезли вовремя, всё включилось с первого раза — редкость после других магазинов.',
    rating: 5,
    photo: IMAGES.reviews.a,
  },
  {
    name: 'Артём Лебедев',
    role: 'геймер и фриланс',
    text: 'Наушники с ANC взял по совету менеджера — не навязывали дороже. Звук ровный, уши не устают за вечер.',
    rating: 5,
    photo: IMAGES.reviews.b,
  },
  {
    name: 'Ника Громова',
    role: 'мама двоих детей',
    text: 'Планшет для учёбы привезли, помогли настроить родительский контроль. Без снобизма, спокойно объяснили.',
    rating: 5,
    photo: IMAGES.reviews.c,
  },
  {
    name: 'Илья Костин',
    role: 'IT-инженер',
    text: 'Заказывал робот-пылесос — привезли, обновили прошивку на месте. Документы и гарантия без сюрпризов.',
    rating: 4,
    photo: IMAGES.reviews.d,
  },
] as const

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.06 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 36, x: 24 },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.5, ease },
  },
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Оценка ${count} из 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < count ? 'fill-accent text-accent' : 'fill-white/10 text-white/10'}`}
          strokeWidth={1.5}
          aria-hidden
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  return (
    <motion.section
      id="otzyvy"
      initial={{ opacity: 0, x: 48 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease }}
      className="relative scroll-mt-24 border-t border-white/10 bg-midnight px-4 py-20 md:px-8 md:py-28"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Отзывы</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Люди, которые уже проверили нас в бою
          </h2>
          <p className="mt-4 text-slate-muted md:text-lg">
            Фото со стока для портфолио; сами отзывы вымышленные, но написаны в тоне реальных диалогов
            с клиентами.
          </p>
        </motion.div>

        <motion.div
          className="mt-14 grid gap-6 md:grid-cols-2 [perspective:1200px]"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {reviews.map((r) => (
            <motion.blockquote
              key={r.name}
              variants={cardVariants}
              style={{ transformStyle: 'preserve-3d' }}
              whileHover={{
                scale: 1.02,
                rotateX: 2.5,
                rotateY: -4,
                borderColor: 'rgba(56,189,248,0.45)',
                boxShadow:
                  '0 28px 56px rgba(0,0,0,0.35), 0 0 0 1px rgba(56,189,248,0.25), 0 0 40px rgba(56,189,248,0.08)',
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="relative rounded-3xl border border-white/10 bg-slate-card/90 p-7 backdrop-blur-sm"
            >
              <Quote className="absolute right-6 top-6 size-10 text-accent/20" strokeWidth={1} aria-hidden />
              <div className="flex gap-4">
                <SafeImage
                  src={r.photo}
                  alt={`Фото: ${r.name}`}
                  width={56}
                  height={56}
                  sizes="56px"
                  className="size-14 shrink-0 rounded-2xl object-cover object-center ring-2 ring-accent/30"
                />
                <div className="min-w-0 flex-1">
                  <Stars count={r.rating} />
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-muted md:text-[0.9375rem]">
                    «{r.text}»
                  </p>
                </div>
              </div>
              <footer className="mt-6 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{r.name}</p>
                <p className="mt-1 text-xs text-slate-muted">{r.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
