import { motion } from 'framer-motion'
import { fadeUp, inViewOnce, stagger } from '../../lib/motion'

/**
 * The shared section header: a small eyebrow, a gradient display title, and a
 * hairline divider with a centred diamond.
 */
export default function SectionTitle({ eyebrow, title, subtitle, className = '' }) {
  return (
    <motion.header
      variants={stagger(0.14)}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      className={`relative z-10 mx-auto mb-14 max-w-3xl text-center md:mb-20 ${className}`}
    >
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          className="mb-4 font-sans text-[0.65rem] font-medium tracking-[0.42em] text-rose-gold/80 uppercase md:text-xs"
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        variants={fadeUp}
        className="text-romance animate-gradient-pan font-display text-[2rem] leading-[1.15] font-semibold tracking-tight sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>

      <motion.div
        variants={fadeUp}
        className="mt-7 flex items-center justify-center gap-3"
        aria-hidden="true"
      >
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-deep-pink/60 md:w-24" />
        <span className="size-1.5 rotate-45 bg-rose-gold shadow-[0_0_14px_rgba(232,180,160,0.9)]" />
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-soft-purple/60 md:w-24" />
      </motion.div>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-7 max-w-xl font-serif text-lg leading-relaxed text-warm-white/65 italic md:text-xl"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  )
}
