import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'

const DURATION = 3000

/**
 * Holds the page for three seconds behind a rotating ring and a filling
 * progress hairline, then lifts away as a curtain.
 */
export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startedAt = performance.now()
    let frameId = 0

    const tick = (now) => {
      const value = Math.min((now - startedAt) / DURATION, 1)
      setProgress(value)
      if (value < 1) frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    const timeoutId = setTimeout(onDone, DURATION)

    return () => {
      cancelAnimationFrame(frameId)
      clearTimeout(timeoutId)
    }
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center overflow-hidden bg-ink px-6"
      exit={{ opacity: 0, filter: 'blur(14px)', scale: 1.04 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient wash so the loader isn't a flat black rectangle */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,45,120,0.16),transparent_58%)]" />
      <div className="absolute top-1/2 left-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-soft-purple/12 blur-[110px] animate-pulse-glow" />

      <div className="relative flex flex-col items-center">
        {/* Rotating rings around a beating heart */}
        <div className="relative mb-12 grid size-32 place-items-center md:size-40">
          <motion.span
            className="absolute inset-0 rounded-full border border-transparent [border-top-color:#ff2d78] [border-right-color:rgba(168,85,247,0.55)]"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute inset-3 rounded-full border border-transparent [border-bottom-color:#e8b4a0] [border-left-color:rgba(201,182,255,0.6)]"
            animate={{ rotate: -360 }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'linear' }}
          />
          <span className="absolute inset-6 rounded-full bg-deep-pink/18 blur-xl" />

          <motion.span
            animate={{ scale: [1, 1.22, 1, 1.14, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative text-4xl text-deep-pink drop-shadow-[0_0_22px_rgba(255,45,120,0.85)] md:text-5xl"
          >
            <FaHeart />
          </motion.span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg text-center font-serif text-xl leading-relaxed text-warm-white/85 italic md:text-2xl"
        >
          Creating something special for someone special...
        </motion.p>

        {/* Progress hairline */}
        <div className="relative mt-10 h-px w-56 overflow-hidden rounded-full bg-white/12 md:w-72">
          <motion.span
            className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#e8b4a0,#ff2d78,#a855f7)] shadow-[0_0_12px_rgba(255,45,120,0.8)]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-5 font-sans text-[0.6rem] tracking-[0.4em] text-rose-gold/60 uppercase"
        >
          {Math.round(progress * 100)}%
        </motion.p>
      </div>
    </motion.div>
  )
}
