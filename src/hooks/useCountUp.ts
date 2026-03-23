import { useEffect, useState } from 'react'

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

/** Анимирует целое число от 0 до end за duration мс, когда enabled */
export function useCountUp(end: number, duration: number, enabled: boolean) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled || end <= 0) {
      if (enabled && end === 0) setValue(0)
      return
    }

    setValue(0)
    let raf = 0
    const t0 = performance.now()

    const tick = (now: number) => {
      const elapsed = now - t0
      const t = Math.min(elapsed / duration, 1)
      setValue(Math.round(easeOutCubic(t) * end))
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end, duration, enabled])

  return value
}
