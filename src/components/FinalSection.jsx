import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import { useTypewriter } from '../hooks/useTypewriter'

const LINE_ONE = 'You are my favorite person.'
const LINE_TWO = 'Happy Birthday, My Junior Mam ❤️'
const PARAGRAPH =
  "I hope this year brings you endless happiness, beautiful memories, and every dream you've wished for. Thank you for making my life brighter every single day."

export default function FinalSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  // Each line waits for the one before it, so the section reads like it's
  // being written in real time.
  const first = useTypewriter(LINE_ONE, { start: inView, speed: 58, startDelay: 500 })
  const second = useTypewriter(LINE_TWO, { start: first.isDone, speed: 62, startDelay: 700 })
  const third = useTypewriter(PARAGRAPH, { start: second.isDone, speed: 24, startDelay: 800 })

  return (
    <section
      id="final"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-28"
    >
      {/* Moonlit pool behind the words */}
      <span
        className="pointer-events-none absolute top-1/2 left-1/2 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.16),transparent_65%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="min-h-[2.2rem] font-serif text-xl leading-relaxed text-warm-white/70 italic sm:text-2xl">
          {first.typed}
          {first.isTyping && (
            <span className="ml-1 inline-block h-5 w-px animate-pulse bg-warm-white/60 align-middle" />
          )}
        </p>

        <h2 className="text-romance animate-gradient-pan mt-8 min-h-[3.5rem] font-display text-[2.15rem] leading-[1.15] font-semibold tracking-tight sm:text-5xl md:text-6xl">
          {second.typed}
          {second.isTyping && (
            <span className="ml-1 inline-block h-9 w-0.5 animate-pulse bg-deep-pink align-middle" />
          )}
        </h2>

        {second.isDone && (
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex items-center justify-center gap-3"
            aria-hidden="true"
          >
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-deep-pink/60 sm:w-28" />
            <FaHeart className="text-sm text-rose-gold drop-shadow-[0_0_14px_rgba(232,180,160,0.9)]" />
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-soft-purple/60 sm:w-28" />
          </motion.div>
        )}

        <p className="mx-auto mt-9 max-w-2xl font-serif text-lg leading-[1.85] text-warm-white/65 sm:text-xl">
          {third.typed}
          {third.isTyping && (
            <span className="ml-0.5 inline-block h-5 w-px animate-pulse bg-warm-white/50 align-middle" />
          )}
        </p>

        {third.isDone && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 font-script text-4xl text-rose-gold-lift sm:text-5xl"
          >
            Joyeata Chakraborty Nabonita
          </motion.p>
        )}
      </div>
    </section>
  )
}
