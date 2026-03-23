import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cpu, Menu, ShoppingBag, ShoppingCart, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

const nav = [
  { label: 'Главная', href: '#glavnaya' },
  { label: 'Каталог', href: '#katalog' },
  { label: 'Акция', href: '#promo' },
  { label: 'О нас', href: '#o-nas' },
  { label: 'Отзывы', href: '#otzyvy' },
  { label: 'Контакты', href: '#kontakty' },
] as const

function CartAnchor() {
  const { count } = useCart()

  return (
    <motion.a
      id="cart-fab-anchor"
      href="#katalog"
      title="Корзина (демо)"
      className="relative hidden size-11 items-center justify-center rounded-xl border border-white/10 text-slate-muted transition hover:border-accent/40 hover:text-accent lg:inline-flex"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      <ShoppingCart className="size-5" strokeWidth={2} aria-hidden />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-midnight shadow-md"
          >
            {count > 9 ? '9+' : count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-deep/90 px-3 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:gap-4 md:px-6">
        <motion.a
          href="#glavnaya"
          className="group flex min-w-0 items-center gap-2 font-display text-base font-bold tracking-tight text-white sm:text-lg md:text-xl"
          onClick={close}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/30 transition group-hover:bg-accent/25">
            <Cpu className="size-4" strokeWidth={2} aria-hidden />
          </span>
          <span className="truncate">TechPoint</span>
        </motion.a>

        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Основная навигация">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-muted transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <CartAnchor />
          <motion.a
            href="#katalog"
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-midnight shadow-[0_0_24px_var(--color-accent-glow)] sm:px-5 lg:inline-flex"
            whileHover={{ scale: 1.05, boxShadow: '0 0 36px rgba(56,189,248,0.55)' }}
            whileTap={{ scale: 0.97 }}
          >
            <ShoppingBag className="size-4" aria-hidden />
            <span className="hidden sm:inline">Купить сейчас</span>
            <span className="sm:hidden">Купить</span>
            <span
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition group-hover:opacity-100"
              aria-hidden
            />
          </motion.a>
          <button
            type="button"
            className="inline-flex rounded-xl border border-white/10 p-2 text-frost lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav-tp"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-tp"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-slate-deep/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Мобильное меню">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-slate-muted transition hover:bg-white/5 hover:text-white"
                  onClick={close}
                >
                  {item.label}
                </a>
              ))}
              <motion.a
                href="#katalog"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-accent py-3 text-center text-sm font-semibold text-midnight"
                onClick={close}
                whileTap={{ scale: 0.98 }}
              >
                <ShoppingBag className="size-4" />
                Купить сейчас
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
