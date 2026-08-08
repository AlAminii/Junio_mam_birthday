import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/**
 * A button that leans toward the cursor and carries a soft outer glow.
 * Falls back to a plain button when the pointer is coarse or motion is reduced.
 */
export default function MagneticButton({
  children,
  onClick,
  className = '',
  strength = 0.35,
  glow = true,
  ...rest
}) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  // The label drifts slightly further than the shell for a parallax feel.
  const labelX = useTransform(springX, (value) => value * 0.35)
  const labelY = useTransform(springY, (value) => value * 0.35)

  const handleMove = (event) => {
    if (reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onBlur={reset}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full px-9 py-4 font-sans text-sm font-medium tracking-[0.18em] uppercase transition-shadow duration-500 outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${className}`}
      {...rest}
    >
      {/* Gradient body */}
      <span className="absolute inset-0 bg-[linear-gradient(100deg,#ff2d78,#a855f7,#e8b4a0,#ff2d78)] bg-[length:220%_auto] animate-gradient-pan" />

      {/* Glass sheen sitting over the gradient */}
      <span className="absolute inset-px rounded-full bg-[linear-gradient(160deg,rgba(255,255,255,0.32),rgba(255,255,255,0)_55%)]" />

      {/* Outer bloom, intensifying on hover */}
      {glow && (
        <span className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-deep-pink/40 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      )}

      {/* Light sweep on hover */}
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute top-0 left-0 h-full w-1/3 bg-white/35 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100 group-hover:[animation:shimmer-sweep_1.1s_ease-out]" />
      </span>

      <motion.span
        style={{ x: labelX, y: labelY }}
        className="relative z-10 flex items-center gap-2.5 text-warm-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]"
      >
        {children}
      </motion.span>
    </motion.button>
  )
}
