import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const random = (min, max) => Math.random() * (max - min) + min

const BALLOON_TINTS = [
  ['#ff5c9d', '#c2185b'],
  ['#c9b6ff', '#7c4dff'],
  ['#e8b4a0', '#b57a63'],
  ['#ff9ec4', '#e0407f'],
  ['#b39dff', '#6b3fd4'],
]

function Balloon({ size, tint }) {
  const [light, dark] = tint
  const id = `balloon-${light.slice(1)}`

  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 60 90" fill="none">
      <defs>
        <radialGradient id={id} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="32%" stopColor={light} />
          <stop offset="100%" stopColor={dark} />
        </radialGradient>
      </defs>

      {/* String */}
      <path
        d="M30 62c3 6-3 10 0 16s-3 8 0 12"
        stroke="rgba(255,246,240,0.4)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Knot */}
      <path d="M30 59.5l-3.2 5h6.4Z" fill={dark} />
      {/* Body */}
      <ellipse cx="30" cy="32" rx="24" ry="30" fill={`url(#${id})`} />
      {/* Specular highlight */}
      <ellipse cx="21" cy="20" rx="6.5" ry="9" fill="rgba(255,255,255,0.42)" />
    </svg>
  )
}

/**
 * Balloons rising through a section, each with its own sway and rock.
 */
export default function Balloons({ count = 7, className = '' }) {
  const reducedMotion = usePrefersReducedMotion()

  const balloons = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: random(1, 92),
        size: random(28, 58),
        duration: random(16, 30),
        delay: random(0, 14),
        sway: random(24, 90) * (Math.random() > 0.5 ? 1 : -1),
        rock: random(5, 13),
        tint: BALLOON_TINTS[index % BALLOON_TINTS.length],
      })),
    [count],
  )

  if (reducedMotion) return null

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {balloons.map((balloon) => (
        <motion.span
          key={balloon.id}
          className="absolute bottom-0 opacity-70 will-change-transform"
          style={{ left: `${balloon.left}%` }}
          initial={{ y: '25vh', opacity: 0 }}
          animate={{
            y: '-120vh',
            x: [0, balloon.sway, 0],
            rotate: [-balloon.rock, balloon.rock, -balloon.rock],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            duration: balloon.duration,
            delay: balloon.delay,
            repeat: Infinity,
            ease: 'linear',
            rotate: {
              duration: balloon.duration / 4,
              repeat: Infinity,
              repeatType: 'mirror',
              ease: 'easeInOut',
            },
          }}
        >
          <Balloon size={balloon.size} tint={balloon.tint} />
        </motion.span>
      ))}
    </div>
  )
}
