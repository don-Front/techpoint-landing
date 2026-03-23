import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'

export type FlyParticle = {
  id: number
  sx: number
  sy: number
  tx: number
  ty: number
}

type CartContextValue = {
  count: number
  addFromButton: (buttonEl: HTMLElement) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart вне CartProvider')
  return ctx
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0)
  const [flies, setFlies] = useState<FlyParticle[]>([])

  const addFromButton = useCallback((buttonEl: HTMLElement) => {
    const rect = buttonEl.getBoundingClientRect()
    const anchor = document.getElementById('cart-fab-anchor')
    const tr = anchor?.getBoundingClientRect()
    const tx = tr ? tr.left + tr.width / 2 : Math.min(window.innerWidth - 32, window.innerWidth * 0.92)
    const ty = tr ? tr.top + tr.height / 2 : 28

    const id = performance.now()
    const sx = rect.left + rect.width / 2
    const sy = rect.top + rect.height / 2

    setFlies((f) => [...f, { id, sx, sy, tx, ty }])
  }, [])

  const onFlyComplete = useCallback((id: number) => {
    setFlies((f) => f.filter((x) => x.id !== id))
    setCount((c) => c + 1)
  }, [])

  return (
    <CartContext.Provider value={{ count, addFromButton }}>
      {children}
      <AnimatePresence>
        {flies.map((f) => (
          <motion.div
            key={f.id}
            initial={{
              left: f.sx - 20,
              top: f.sy - 20,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              left: f.tx - 20,
              top: f.ty - 20,
              scale: 0.45,
              opacity: 0.9,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => onFlyComplete(f.id)}
            className="pointer-events-none fixed z-[60] flex size-10 items-center justify-center rounded-full bg-accent text-midnight shadow-lg shadow-accent/40"
          >
            <ShoppingCart className="size-4" strokeWidth={2.5} aria-hidden />
          </motion.div>
        ))}
      </AnimatePresence>
    </CartContext.Provider>
  )
}
