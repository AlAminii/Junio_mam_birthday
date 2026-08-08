import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * A hairline reading-progress rail pinned to the top of the viewport.
 * Spring-smoothed so it glides instead of snapping with the scroll wheel.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[linear-gradient(90deg,#e8b4a0,#ff2d78,#a855f7,#c9b6ff)] shadow-[0_0_14px_rgba(255,45,120,0.65)]"
      aria-hidden="true"
    />
  )
}
