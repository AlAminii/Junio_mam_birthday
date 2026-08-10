import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import FloatingHearts from './FloatingHearts'
import RosePetals from './RosePetals'
import Sparkles from './Sparkles'
import { useMusic } from '../context/MusicContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { launchFireworks, sideCannons } from '../lib/celebrate'

const FIREWORKS_MS = 11000

/** A two-tier cake with one lit candle — decorative bookend for the finale. */
function MiniCake({ side }) {
  return (
    <motion.span
      animate={{ y: [0, -6, 0] }}
      transition={{
        duration: 3.6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: side === 'right' ? 0.9 : 0,
      }}
      className="flex flex-col items-center"
      aria-hidden="true"
    >
      <span className="mb-0.5 size-1.5 rounded-full bg-[radial-gradient(circle,#fff6d8,#ffb545_55%,transparent)] shadow-[0_0_10px_3px_rgba(255,170,60,0.7)]" />
      <span className="h-2 w-px bg-[#f6d5c6]" />
      <span className="h-4 w-7 rounded-t-sm bg-[linear-gradient(180deg,#fff6f0,#c2557f)] sm:h-5 sm:w-8" />
      <span className="h-4 w-10 rounded-b-sm bg-[linear-gradient(180deg,#a855f7,#8b1046)] sm:h-5 sm:w-12" />
    </motion.span>
  )
}

export default function GrandFinale() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const [started, setStarted] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const { swellVolume } = useMusic()

  useEffect(() => {
    if (!inView) return
    setStarted(true)
    // The music lifts as the sky does.
    swellVolume()

    if (reducedMotion) return
    const stopFireworks = launchFireworks(FIREWORKS_MS)
    const stopCannons = sideCannons(4000)

    return () => {
      stopFireworks()
      stopCannons()
    }
  }, [inView, reducedMotion, swellVolume])

  return (
    <section
      id="finale"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-28"
    >
      {/* Layered celebration effects, mounted only once the section is reached */}
      {started && !reducedMotion && (
        <>
          <RosePetals count={30} />
          <div className="pointer-events-none absolute inset-0 z-0">
            <FloatingHearts count={18} absolute />
            <Sparkles count={26} />
          </div>
        </>
      )}

      {/* Warm bloom that swells behind the text */}
      <motion.span
        initial={{ opacity: 0, scale: 0.7 }}
        animate={started ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2.4, ease: 'easeOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 size-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,45,120,0.22),rgba(168,85,247,0.12)_45%,transparent_68%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-30 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-[0.62rem] tracking-[0.44em] text-rose-gold/80 uppercase sm:text-xs"
        >
          And one last thing
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 46, scale: 0.9, filter: 'blur(14px)' }}
          animate={started ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-romance animate-gradient-pan mt-8 font-display text-[2.6rem] leading-[1.08] font-bold tracking-tight drop-shadow-[0_0_60px_rgba(255,45,120,0.45)] sm:text-7xl md:text-[5.5rem]"
        >
        A Beautiful Chapter, Once Ours
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={started ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.5, type: 'spring', stiffness: 150, damping: 12 }}
          className="mt-7 flex items-center justify-center gap-6"
        >
          {/* A small lit cake flanking the heart, echoing the wish section. */}
          <MiniCake side="left" />
          <motion.span
            animate={{ scale: [1, 1.16, 1] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
            className="grid place-items-center"
            aria-hidden="true"
          >
            <FaHeart className="text-5xl text-deep-pink drop-shadow-[0_0_38px_rgba(255,45,120,0.95)] sm:text-6xl" />
          </motion.span>
          <MiniCake side="right" />
        </motion.div>

        <AnimatePresence>
          {started && (
            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 2, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-12 max-w-xl font-serif text-lg leading-relaxed text-warm-white/60 italic sm:text-xl"
            >
           Some stories don't last forever, but that doesn't make them any less beautiful. Thank you for being a part of mine.
            </motion.p>
          )}
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 2.6 }}
          className="mt-10 font-serif text-2xl tracking-wide text-rose-gold-lift sm:text-3xl"
        >
          জুনিয়র ম্যাম।
        </motion.p>
      </div>
    </section>
  )
}
