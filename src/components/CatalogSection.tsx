import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { IMAGES } from '../data/media'
import { useCart } from '../context/CartContext'
import { MotionSafeImage } from './SafeImage'

const ease = [0.22, 1, 0.36, 1] as const

const products = [
  {
    name: 'Смартфон Nova 14 Pro',
    price: '54 990 ₽',
    desc: 'AMOLED 120 Гц, ночная съёмка без шума, батарея на полтора дня реального использования.',
    img: IMAGES.catalog.phone,
  },
  {
    name: 'Наушники Pulse ANC',
    price: '12 490 ₽',
    desc: 'Шумоподавление для метро и офиса, прозрачный режим, кейс на 28 часов прослушивания.',
    img: IMAGES.catalog.headphones,
  },
  {
    name: 'Умные часы Orbit 5',
    price: '18 200 ₽',
    desc: 'Пульс, сон, GPS без телефона. Экран читается на солнце — удобно в пробежках.',
    img: IMAGES.catalog.watch,
  },
  {
    name: 'Планшет Slate 11"',
    price: '36 500 ₽',
    desc: 'Для заметок стилусом и сериалов в дороге. Стерео по бокам, металлический корпус.',
    img: IMAGES.catalog.tablet,
  },
  {
    name: 'Колонка Beam Mini',
    price: '7 890 ₽',
    desc: 'Компактная, но с басом: пикник, кухня, велопрогулка. Защита от брызг.',
    img: IMAGES.catalog.speaker,
  },
  {
    name: 'Станция зарядки Trio',
    price: '4 290 ₽',
    desc: 'Телефон, часы, наушники — один кабель на столе. Ночной режим без ярких индикаторов.',
    img: IMAGES.catalog.charger,
  },
  {
    name: 'Робот-пылесос Lumen S7',
    price: '42 000 ₽',
    desc: 'Лидары + карта комнат. Тихий ночной режим, база самоочистки — меньше возни.',
    img: IMAGES.catalog.vacuum,
  },
  {
    name: 'Монитор Edge 27" QHD',
    price: '29 990 ₽',
    desc: 'IPS, 100% sRGB, матовое покрытие. Удобные крепления VESA — для работы и игр.',
    img: IMAGES.catalog.monitor,
  },
] as const

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 * i, duration: 0.45, ease },
  }),
}

function AddButton({ productName }: { productName: string }) {
  const { addFromButton } = useCart()
  const [pulse, setPulse] = useState(false)

  return (
    <motion.button
      type="button"
      aria-label={`В корзину: ${productName}`}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        setPulse(true)
        window.setTimeout(() => setPulse(false), 450)
        addFromButton(e.currentTarget)
      }}
      animate={pulse ? { scale: [1, 1.12, 1] } : {}}
      transition={{ duration: 0.4, ease }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent ring-1 ring-accent/20 transition hover:bg-accent/25 hover:ring-accent/50"
    >
      <motion.span
        animate={pulse ? { rotate: [0, -14, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <ShoppingCart className="size-3.5" />
      </motion.span>
      В корзину
    </motion.button>
  )
}

export function CatalogSection() {
  return (
    <section id="katalog" className="relative scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-slate-deep/50 to-midnight" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Каталог</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Подобрали витрину без лишнего шума
          </h2>
          <p className="mt-4 text-slate-muted md:text-lg">
            Цены ориентировочные для лендинга-портфолио. Нажмите «В корзину» — сработает демо-анимация
            добавления в угол экрана.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 24px 60px rgba(56,189,248,0.22), 0 0 0 1px rgba(56,189,248,0.4)',
              }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-card ring-0 transition-[box-shadow] duration-300 hover:ring-2 hover:ring-accent/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-deep">
                <MotionSafeImage
                  src={p.img}
                  alt={p.name}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
                <div className="catalog-shine" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-white">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-muted">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-lg font-bold text-accent">{p.price}</span>
                  <AddButton productName={p.name} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
