import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const TINTS = [
  'text-deep-pink/45',
  'text-blush/45',
  'text-rose-gold/45',
  'text-soft-purple/40',
  'text-lavender/45',
]

const random = (min, max) => Math.random() * (max - min) + min

/**
 * Hearts drifting up the viewport. Rendered as a fixed layer behind content by
 * default; pass `absolute` to scope it to a section instead.
 */
export default function FloatingHearts({ count = 14, absolute = false, className = '' }) {
  const reducedMotion = usePrefersReducedMotion()

  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: random(2, 96),
        size: random(10, 26),
        duration: random(13, 26),
        delay: random(0, 18),
        drift: random(-70, 70),
        spin: random(-28, 28),
        tint: TINTS[index % TINTS.length],
      })),
    [count],
  )

  if (reducedMotion) return null

  return (
    <div
      className={`pointer-events-none overflow-hidden ${absolute ? 'absolute' : 'fixed'} inset-0 -z-[5] ${className}`}
      aria-hidden="true"
    >
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className={`absolute ${heart.tint}`}
          style={{ left: `${heart.left}%`, fontSize: heart.size }}
          initial={{ y: '108vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '-18vh',
            x: [0, heart.drift, 0],
            opacity: [0, 1, 1, 0],
            rotate: [0, heart.spin, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
            opacity: { duration: heart.duration, times: [0, 0.14, 0.8, 1], repeat: Infinity, delay: heart.delay },
          }}
        >
          <FaHeart className="drop-shadow-[0_0_10px_rgba(255,45,120,0.55)]" />
        </motion.span>
      ))}
    </div>
  )
}
