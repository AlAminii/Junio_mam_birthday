import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { FaHeart } from 'react-icons/fa'
import { HiOutlineChevronDown } from 'react-icons/hi2'
import Balloons from './Balloons'
import Sparkles from './Sparkles'
import MagneticButton from './ui/MagneticButton'
import { SILK } from '../lib/motion'

const HEADING = 'Happy Birthday, Junior Mam'

/** Per-word entrance so the headline assembles rather than simply appearing. */
const wordVariants = {
  hidden: { opacity: 0, y: 46, rotateX: -60, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: { duration: 1, ease: SILK },
  },
}

export default function Hero({ onOpenHeart }) {
  const sectionRef = useRef(null)

  // Parallax: content drifts up and dissolves as the hero scrolls away.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '32%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden px-5 py-24 md:px-10"
    >
      <Balloons count={7} />
      <Sparkles count={22} />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center"
      >
        {/* Eyebrow chip */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease: SILK }}
          className="glass mb-9 flex items-center gap-2.5 rounded-full px-5 py-2"
        >
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[0.7rem] text-deep-pink"
          >
            <FaHeart />
          </motion.span>
          <span className="font-sans text-[0.6rem] font-medium tracking-[0.34em] text-warm-white/70 uppercase sm:text-[0.68rem]">
            A Surprise Made With Love
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="preserve-3d flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-display text-[2.6rem] leading-[1.08] font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-[5.4rem]">
          <motion.span
            initial={{ opacity: 0, scale: 0.3, rotate: -40 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.35, type: 'spring', stiffness: 140, damping: 12 }}
            className="inline-block text-deep-pink drop-shadow-[0_0_28px_rgba(255,45,120,0.75)]"
          >
            <motion.span
              animate={{ scale: [1, 1.16, 1, 1.1, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1.4,
              }}
              className="inline-block"
            >
              ❤️
            </motion.span>
          </motion.span>

          {HEADING.split(' ').map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              variants={wordVariants}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.45 + index * 0.13 }}
              className="text-romance animate-gradient-pan inline-block"
            >
              {word}
            </motion.span>
          ))}

          <motion.span
            initial={{ opacity: 0, scale: 0.3, rotate: 40 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 1.05, type: 'spring', stiffness: 140, damping: 12 }}
            className="inline-block text-deep-pink drop-shadow-[0_0_28px_rgba(255,45,120,0.75)]"
          >
            <motion.span
              animate={{ scale: [1, 1.16, 1, 1.1, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1.9,
              }}
              className="inline-block"
            >
              ❤️
            </motion.span>
          </motion.span>
        </h1>

        {/* Name plate */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 1, ease: SILK }}
          className="mt-7 font-script text-4xl text-rose-gold-lift text-glow-pink sm:text-5xl md:text-6xl"
        >
          Joyeata Chakraborty Nabonita
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 1, ease: SILK }}
          className="mx-auto mt-7 max-w-2xl font-serif text-xl leading-relaxed text-warm-white/75 italic sm:text-2xl md:text-[1.7rem]"
        >
        You were the most beautiful chapter of my life.
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 1.1, ease: SILK }}
          className="mt-10 flex items-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px w-20 bg-gradient-to-r from-transparent to-rose-gold/70 sm:w-28" />
          <FaHeart className="text-xs text-rose-gold" />
          <span className="h-px w-20 bg-gradient-to-l from-transparent to-rose-gold/70 sm:w-28" />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 1, ease: SILK }}
          className="mt-12"
        >
          <MagneticButton onClick={onOpenHeart} className="text-xs sm:text-sm">
            <FaHeart className="text-sm" />
            Open My Heart
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3, duration: 1 }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-sans text-[0.55rem] tracking-[0.35em] text-warm-white/45 uppercase">
            Scroll
          </span>
          <HiOutlineChevronDown className="text-lg text-rose-gold/70" />
        </motion.div>
      </motion.div>
    </section>
  )
}
