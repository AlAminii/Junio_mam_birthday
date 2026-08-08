import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const random = (min, max) => Math.random() * (max - min) + min

/** Four-point star — reads as a sparkle far better than a circle. */
function Star({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 0.8c.9 6.1 4.3 9.5 10.4 10.4v1.6C16.3 13.7 12.9 17.1 12 23.2h-1.6C9.5 17.1 6.1 13.7 0 12.8v-1.6C6.1 10.3 9.5 6.9 10.4.8Z"
        fill={color}
      />
    </svg>
  )
}

const COLORS = ['#fff6f0', '#e8b4a0', '#ffb3d1', '#c9b6ff']

/**
 * Twinkling sparkles scattered over a section. Absolute by default so it can
 * be dropped inside any `relative` container.
 */
export default function Sparkles({ count = 18, className = '' }) {
  const reducedMotion = usePrefersReducedMotion()

  const sparkles = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        top: random(2, 96),
        left: random(2, 96),
        size: random(7, 20),
        delay: random(0, 5),
        duration: random(2.2, 4.6),
        color: COLORS[index % COLORS.length],
      })),
    [count],
  )

  if (reducedMotion) return null

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {sparkles.map((sparkle) => (
        <motion.span
          key={sparkle.id}
          className="absolute"
          style={{ top: `${sparkle.top}%`, left: `${sparkle.left}%` }}
          initial={{ opacity: 0, scale: 0.2, rotate: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0.2, 1, 0.2], rotate: [0, 90, 180] }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
            repeatDelay: random(0.6, 2.4),
            ease: 'easeInOut',
          }}
        >
          <Star size={sparkle.size} color={sparkle.color} />
        </motion.span>
      ))}
    </div>
  )
}
