import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionTitle from './ui/SectionTitle'
import { burstHearts, popConfetti } from '../lib/celebrate'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const CANDLE_COUNT = 5
const CANDLE_TINTS = ['#ff2d78', '#e8b4a0', '#c9b6ff', '#ff7eb3', '#a855f7']

/** One candle: waxy body, wick, and a flame that can be snuffed out. */
function Candle({ tint, lit, index, reducedMotion }) {
  return (
    <span className="relative flex flex-col items-center" aria-hidden="true">
      {/* Flame */}
      <AnimatePresence>
        {lit && (
          <motion.span
            initial={{ opacity: 0, scaleY: 0.3 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.2, y: -14 }}
            transition={{ duration: 0.35, delay: index * 0.09 }}
            className="relative mb-1 origin-bottom"
          >
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { scaleY: [1, 1.22, 0.94, 1.12, 1], x: [0, 1.1, -1.1, 0.6, 0] }
              }
              transition={{
                duration: 1.1 + index * 0.13,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="block size-2.5 origin-bottom rounded-full bg-[radial-gradient(circle_at_50%_70%,#fff6d8,#ffb545_45%,#ff6a1f_78%,transparent)] shadow-[0_0_16px_5px_rgba(255,170,60,0.65)]"
            />
            {/* Halo the flame throws onto the air around it */}
            <span className="absolute -inset-3 -z-10 rounded-full bg-[#ffae3c]/25 blur-md" />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Wick */}
      <span className="h-1.5 w-px bg-[#4a3428]" />

      {/* Body — candy stripes */}
      <span
        className="h-11 w-[0.42rem] rounded-t-sm rounded-b-[1px] sm:h-14 sm:w-2"
        style={{
          backgroundImage: `repeating-linear-gradient(135deg, ${tint} 0 4px, rgba(255,246,240,0.92) 4px 8px)`,
          boxShadow: `0 0 12px ${tint}55`,
        }}
      />
    </span>
  )
}

/**
 * A three-tier cake. Blowing out the candles is the interaction — it fires
 * the same celebration helpers the gift and finale use.
 */
export default function Cake() {
  const [lit, setLit] = useState(true)
  const reducedMotion = usePrefersReducedMotion()

  const blowOut = (event) => {
    if (!lit) return
    setLit(false)

    const rect = event.currentTarget.getBoundingClientRect()
    const origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height * 0.25) / window.innerHeight,
    }
    popConfetti(origin)
    burstHearts({ ...origin, count: 30, spread: 95 })
  }

  return (
    <section id="cake" className="relative px-6 py-24 md:py-32">
      <SectionTitle
        eyebrow="Make A Wish"
        title="Blow Out The Candles"
        subtitle="Close your eyes, wish for something impossible, then tap."
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <motion.button
          type="button"
          onClick={blowOut}
          aria-label={lit ? 'Blow out the candles' : 'The candles are out'}
          animate={lit && !reducedMotion ? { y: [0, -7, 0] } : { y: 0 }}
          transition={
            lit && !reducedMotion
              ? { duration: 5, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.4 }
          }
          whileHover={lit ? { scale: 1.03 } : undefined}
          className={`group relative flex w-full max-w-sm flex-col items-center rounded-3xl px-4 pt-6 pb-4 outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/70 ${
            lit ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {/* Warm light the candles cast over the whole cake */}
          <motion.span
            animate={{ opacity: lit ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,174,60,0.22),transparent_66%)] blur-2xl"
            aria-hidden="true"
          />

          {/* Candles */}
          <span className="relative z-20 flex items-end gap-3 sm:gap-4">
            {Array.from({ length: CANDLE_COUNT }, (_, index) => (
              <Candle
                key={index}
                index={index}
                tint={CANDLE_TINTS[index]}
                lit={lit}
                reducedMotion={reducedMotion}
              />
            ))}
          </span>

          {/* Tier 1 — top, smallest */}
          <span className="relative z-10 -mt-px w-[58%]" aria-hidden="true">
            <span className="block h-4 rounded-t-xl bg-[linear-gradient(180deg,#fff6f0,#f7dcd0)] shadow-[inset_0_-3px_6px_rgba(122,74,99,0.18)]" />
            {/* Frosting drips */}
            <span className="block h-3 bg-[radial-gradient(circle_at_10%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_30%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_50%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_70%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_90%_0,#fff6f0_46%,transparent_47%)] bg-[length:20%_100%] bg-repeat-x" />
            <span className="block h-9 bg-[linear-gradient(180deg,#c2557f,#8b1046)] sm:h-11" />
          </span>

          {/* Tier 2 — middle */}
          <span className="relative z-10 w-[80%]" aria-hidden="true">
            <span className="block h-3.5 bg-[radial-gradient(circle_at_8%_0,#f6d5c6_46%,transparent_47%),radial-gradient(circle_at_24%_0,#f6d5c6_46%,transparent_47%),radial-gradient(circle_at_40%_0,#f6d5c6_46%,transparent_47%),radial-gradient(circle_at_56%_0,#f6d5c6_46%,transparent_47%),radial-gradient(circle_at_72%_0,#f6d5c6_46%,transparent_47%),radial-gradient(circle_at_88%_0,#f6d5c6_46%,transparent_47%)] bg-[length:16%_100%] bg-repeat-x" />
            <span className="block h-11 bg-[linear-gradient(180deg,#a855f7,#5b2196)] sm:h-14" />
          </span>

          {/* Tier 3 — base, widest */}
          <span className="relative z-10 w-full" aria-hidden="true">
            <span className="block h-3.5 bg-[radial-gradient(circle_at_6%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_18%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_30%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_42%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_54%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_66%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_78%_0,#fff6f0_46%,transparent_47%),radial-gradient(circle_at_90%_0,#fff6f0_46%,transparent_47%)] bg-[length:12%_100%] bg-repeat-x" />
            <span className="block h-14 rounded-b-md bg-[linear-gradient(180deg,#e8809f,#a8134a)] sm:h-16" />
          </span>

          {/* Plate */}
          <span
            className="relative z-0 -mt-1 h-2.5 w-[112%] rounded-[50%] bg-[linear-gradient(180deg,rgba(255,246,240,0.5),rgba(255,246,240,0.12))] shadow-[0_18px_40px_-14px_rgba(255,45,120,0.7)]"
            aria-hidden="true"
          />

          {lit && (
            <span className="mt-6 font-sans text-[0.6rem] tracking-[0.3em] text-warm-white/45 uppercase">
              tap to blow them out
            </span>
          )}
        </motion.button>

        <AnimatePresence>
          {!lit && (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 text-center"
            >
              <p className="text-romance animate-gradient-pan font-script text-4xl leading-tight sm:text-5xl">
                Wish granted ❤️
              </p>
              <p className="mt-4 font-serif text-lg text-warm-white/60 italic sm:text-xl">
                Whatever you asked for — I hope it finds you this year.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
