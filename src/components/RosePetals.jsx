import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const PETAL_TINTS = [
  ['#ff2d78', '#a8134a'],
  ['#ff7eb3', '#d94a80'],
  ['#e8b4a0', '#c07f68'],
  ['#c9b6ff', '#8c6fd6'],
]

const random = (min, max) => Math.random() * (max - min) + min

/** A single petal shape — asymmetric so rotation reads as tumbling. */
function Petal({ tint, size }) {
  const [light, dark] = tint
  const id = `petal-${light.slice(1)}-${dark.slice(1)}`

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id={id} x1="4" y1="2" x2="20" y2="22">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5c5.6 3 9 7.2 9 11.4 0 5-4 9.6-9 9.6s-9-4.6-9-9.6C3 8.7 6.4 4.5 12 1.5Z"
        fill={`url(#${id})`}
        opacity="0.85"
      />
      <path
        d="M12 3.5c0 6 -1.4 12 -2.6 17.2"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Petals falling across the viewport, each tumbling on its own axis.
 * Only mounted for the finale, so the count can be generous.
 */
export default function RosePetals({ count = 26, active = true }) {
  const reducedMotion = usePrefersReducedMotion()

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: random(-4, 100),
        size: random(12, 30),
        duration: random(9, 19),
        delay: random(0, 12),
        sway: random(60, 190) * (Math.random() > 0.5 ? 1 : -1),
        spin: random(180, 720) * (Math.random() > 0.5 ? 1 : -1),
        tint: PETAL_TINTS[index % PETAL_TINTS.length],
      })),
    [count],
  )

  if (reducedMotion || !active) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {petals.map((petal) => (
        <motion.span
          key={petal.id}
          className="absolute top-0 will-change-transform"
          style={{ left: `${petal.left}%` }}
          initial={{ y: '-12vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '112vh',
            x: [0, petal.sway, petal.sway * 0.3, petal.sway * 0.9],
            rotate: petal.spin,
            opacity: [0, 0.95, 0.95, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Petal tint={petal.tint} size={petal.size} />
        </motion.span>
      ))}
    </div>
  )
}
