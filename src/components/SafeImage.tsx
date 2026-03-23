import {
  forwardRef,
  useCallback,
  useEffect,
  useState,
  type ImgHTMLAttributes,
} from 'react'
import { motion } from 'framer-motion'
import { PLACEHOLDER_SRC } from '../data/media'

/** Если и локальный файл недоступен — нейтральная заглушка без сети */
const INLINE_FALLBACK =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a222d"/><stop offset="100%" style="stop-color:#0a0e14"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><g fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.35"><rect x="280" y="200" width="240" height="200" rx="12"/><path d="M320 380 L400 280 L480 380"/></g><text x="400" y="440" text-anchor="middle" fill="#8b9bb0" font-family="system-ui,sans-serif" font-size="14">TechPoint</text></svg>`,
  )

export type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  /** Для декоративных картинок передайте пустую строку — станет пустой alt */
  alt: string
}

/**
 * Изображение с fallback на локальный /placeholder.png при ошибке загрузки.
 * Не зацикливается, если и заглушка недоступна.
 */
export const SafeImage = forwardRef<HTMLImageElement, SafeImageProps>(
  function SafeImage({ src, alt, className, onError, loading, decoding, ...rest }, ref) {
    const [imgSrc, setImgSrc] = useState(src)
    const [fallbackStep, setFallbackStep] = useState<0 | 1 | 2>(0)

    useEffect(() => {
      setImgSrc(src)
      setFallbackStep(0)
    }, [src])

    const handleError = useCallback(
      (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        if (fallbackStep === 0) {
          setFallbackStep(1)
          setImgSrc(PLACEHOLDER_SRC)
          return
        }
        if (fallbackStep === 1) {
          setFallbackStep(2)
          setImgSrc(INLINE_FALLBACK)
          return
        }
        onError?.(e)
      },
      [fallbackStep, onError],
    )

    return (
      <img
        ref={ref}
        src={imgSrc}
        alt={alt}
        className={className}
        loading={loading ?? 'lazy'}
        decoding={decoding ?? 'async'}
        onError={handleError}
        {...rest}
      />
    )
  },
)

/** Для анимаций Framer Motion (hover, float и т.д.) */
export const MotionSafeImage = motion.create(SafeImage)
