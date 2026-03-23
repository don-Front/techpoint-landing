import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { IMAGES } from '../data/media'
import { MotionSafeImage, SafeImage } from './SafeImage'

const ease = [0.22, 1, 0.36, 1] as const

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 64])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sprX = useSpring(mx, { stiffness: 52, damping: 22 })
  const sprY = useSpring(my, { stiffness: 52, damping: 22 })

  const phoneParallaxX = useTransform(sprX, (v) => v * 0.55)
  const phoneParallaxY = useTransform(sprY, (v) => v * 0.45)
  const tabletParallaxX = useTransform(sprX, (v) => v * -0.4)
  const tabletParallaxY = useTransform(sprY, (v) => v * -0.35)

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const cx = e.clientX - r.left - r.width / 2
    const cy = e.clientY - r.top - r.height / 2
    mx.set(cx * 0.06)
    my.set(cy * 0.05)
  }

  function onMouseLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      ref={sectionRef}
      id="glavnaya"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative min-h-[100dvh] overflow-hidden px-4 pb-20 pt-28 md:px-8 md:pb-28 md:pt-32"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div style={{ y: bgParallaxY }} className="absolute inset-0 -top-[8%] h-[116%] w-full">
          <SafeImage
            src={IMAGES.heroBg}
            alt=""
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="size-full min-h-full object-cover object-center"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight/93 to-accent/10 md:via-midnight/88"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-midnight/75 to-transparent md:from-midnight/90"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,rgba(56,189,248,0.22),transparent_52%)]"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl min-h-[calc(100dvh-6rem)] gap-12 lg:min-h-[calc(100dvh-7rem)] lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent"
          >
            <Sparkles className="size-3.5" aria-hidden />
            Официальные поставки · Москва и МО
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Технологии, которые{' '}
            <span className="bg-gradient-to-r from-accent to-sky-200 bg-clip-text text-transparent">
              делают жизнь проще
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-muted md:text-lg"
          >
            TechPoint — не «рынок с витриной». Мы подбираем технику под задачу: от смартфона до умного
            дома, с понятной гарантией и человеком на линии, который отвечает быстрее, чем бот.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <motion.a
              href="#katalog"
              whileHover={{
                scale: 1.04,
                boxShadow: '0 0 40px rgba(56,189,248,0.45)',
              }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-midnight"
            >
              Смотреть каталог
              <ArrowRight className="size-4" />
            </motion.a>
            <motion.a
              href="#kontakty"
              whileHover={{
                scale: 1.03,
                borderColor: 'rgba(56,189,248,0.5)',
                backgroundColor: 'rgba(255,255,255,0.06)',
              }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm"
            >
              Задать вопрос
            </motion.a>
          </motion.div>
        </motion.div>

        <div className="relative hidden h-[min(520px,70vh)] lg:block" aria-hidden>
          <motion.div
            style={{ x: phoneParallaxX, y: phoneParallaxY }}
            initial={{ opacity: 0, y: 40, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 0.75, delay: 0.35, ease }}
            className="absolute right-8 top-6 w-[42%] overflow-hidden rounded-3xl border border-white/10 bg-slate-card shadow-2xl ring-1 ring-accent/25"
          >
            <MotionSafeImage
              src={IMAGES.heroPhone}
              alt=""
              sizes="(min-width: 1024px) 20vw, 0px"
              className="aspect-[9/19] w-full object-cover object-center"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
          <motion.div
            style={{ x: tabletParallaxX, y: tabletParallaxY }}
            initial={{ opacity: 0, y: 50, rotate: 8 }}
            animate={{ opacity: 1, y: 0, rotate: 8 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="absolute bottom-4 left-0 w-[58%] overflow-hidden rounded-3xl border border-white/10 bg-slate-card shadow-2xl ring-1 ring-white/10"
          >
            <MotionSafeImage
              src={IMAGES.heroTablet}
              alt=""
              sizes="(min-width: 1024px) 28vw, 0px"
              className="aspect-[4/3] w-full object-cover object-center"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
          </motion.div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.6, ease }}
            className="absolute left-1/3 top-1/2 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
          />
        </div>
      </div>
    </section>
  )
}
