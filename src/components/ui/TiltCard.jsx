import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { HiOutlineArrowsPointingOut } from 'react-icons/hi2'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const MAX_TILT = 13

/**
 * A glass photo card that tilts toward the pointer in 3D, with a light
 * reflection that tracks the cursor and a gradient border that animates in.
 *
 * `failed` is owned by the Gallery so the modal can render the same fallback.
 */
export default function TiltCard({ photo, index, onOpen, failed, onError }) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)

  const springConfig = { stiffness: 200, damping: 20, mass: 0.5 }
  const smoothRotateX = useSpring(rotateX, springConfig)
  const smoothRotateY = useSpring(rotateY, springConfig)
  const smoothGlareX = useSpring(glareX, springConfig)
  const smoothGlareY = useSpring(glareY, springConfig)

  // Reflection follows the pointer across the surface.
  const glare = useMotionTemplate`radial-gradient(circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255,255,255,0.42), rgba(255,255,255,0.06) 42%, transparent 68%)`

  const handleMove = (event) => {
    if (reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    rotateY.set((px - 0.5) * MAX_TILT * 2)
    rotateX.set(-(py - 0.5) * MAX_TILT * 2)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
    glareX.set(50)
    glareY.set(50)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="group relative"
    >
      <motion.button
        ref={ref}
        type="button"
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onBlur={reset}
        onClick={() => onOpen(index)}
        aria-label={`Open ${photo.title} full screen`}
        style={{ rotateX: smoothRotateX, rotateY: smoothRotateY }}
        className="preserve-3d relative block w-full cursor-pointer overflow-hidden rounded-[1.75rem] outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
      >
        {/* Animated gradient rim — sits behind the media, which insets by 1px
            so only the edge of the gradient shows through. */}
        <span className="pointer-events-none absolute inset-0 z-0 rounded-[1.75rem]">
          <span className="absolute inset-0 rounded-[1.75rem] bg-[linear-gradient(130deg,rgba(255,255,255,0.28),transparent_38%,transparent_62%,rgba(255,45,120,0.35))] transition-opacity duration-500 group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-[1.75rem] bg-[linear-gradient(130deg,#e8b4a0,#ff2d78,#a855f7,#c9b6ff)] bg-[length:220%_auto] opacity-0 transition-opacity duration-500 group-hover:animate-gradient-pan group-hover:opacity-100" />
        </span>

        {/* Media */}
        <span className="glass relative z-10 m-px block aspect-4/5 overflow-hidden rounded-[1.7rem] bg-ink">
          {failed ? (
            // Graceful stand-in until real photos are dropped into /public/images
            <span
              className="absolute inset-0 block"
              style={{
                backgroundImage: `linear-gradient(150deg, ${photo.from}, ${photo.to})`,
              }}
            >
              {/* Sits in the upper 3/5 so it never collides with the caption. */}
              <span className="absolute inset-x-0 top-0 flex h-3/5 flex-col items-center justify-center gap-3 px-5 text-center">
                <span className="text-5xl drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
                  {photo.emoji}
                </span>
                <span className="font-sans text-[0.55rem] tracking-[0.26em] text-warm-white/50 uppercase">
                  {photo.src.replace('/', '')}
                </span>
              </span>
            </span>
          ) : (
            <img
              src={photo.src}
              alt={photo.title}
              loading="lazy"
              onError={onError}
              className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09]"
            />
          )}

          {/* Cursor-tracked reflection */}
          {!reducedMotion && (
            <motion.span
              style={{ backgroundImage: glare }}
              className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-400 group-hover:opacity-100"
            />
          )}

          {/* Caption scrim */}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(to_top,rgba(7,7,15,0.92),transparent)]" />
        </span>

        {/* Caption + expand affordance, lifted off the surface in 3D */}
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-5"
          style={{ transform: 'translateZ(48px)' }}
        >
          <span className="text-left">
            <span className="block font-script text-2xl text-rose-gold-lift md:text-[1.75rem]">
              {photo.title}
            </span>
            <span className="mt-0.5 block font-serif text-sm text-warm-white/60 italic">
              {photo.caption}
            </span>
          </span>
          <span className="glass grid size-9 shrink-0 translate-y-2 place-items-center rounded-full text-sm text-warm-white/85 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <HiOutlineArrowsPointingOut />
          </span>
        </span>
      </motion.button>

      {/* Bloom under the card on hover */}
      <span className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-deep-pink/22 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  )
}
