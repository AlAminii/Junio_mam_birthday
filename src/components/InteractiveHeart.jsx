import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import SectionTitle from './ui/SectionTitle'
import { burstHearts } from '../lib/celebrate'

const REVEAL_AT = 7
const MAX_SCALE = 1.55

export default function InteractiveHeart() {
  const [clicks, setClicks] = useState(0)
  const [flyers, setFlyers] = useState([])
  const nextId = useRef(0)
  // Tracked outside state so bursts of taps in one frame all count.
  const tapCount = useRef(0)

  const revealed = clicks >= REVEAL_AT
  const scale = Math.min(1 + clicks * 0.075, MAX_SCALE)

  const handleClick = (event) => {
    tapCount.current += 1
    const count = tapCount.current
    setClicks(count)

    // Three little hearts drift off in slightly different directions.
    const born = Array.from({ length: 3 }, () => {
      nextId.current += 1
      return {
        id: nextId.current,
        x: (Math.random() - 0.5) * 190,
        rotate: (Math.random() - 0.5) * 70,
        size: 14 + Math.random() * 18,
        delay: Math.random() * 0.16,
      }
    })
    setFlyers((current) => [...current, ...born])
    setTimeout(() => {
      const ids = new Set(born.map((flyer) => flyer.id))
      setFlyers((current) => current.filter((flyer) => !ids.has(flyer.id)))
    }, 2000)

    if (count === REVEAL_AT) {
      const rect = event.currentTarget.getBoundingClientRect()
      burstHearts({
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
        count: 40,
        spread: 110,
      })
    }
  }

  return (
    <section id="heart" className="relative px-6 py-24 md:py-32">
      <SectionTitle
        eyebrow="Just For Fun"
        title="Tap My Heart"
        subtitle="Keep going. It grows every time, the way it does around you."
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <div className="relative grid place-items-center">
          {/* Escaping hearts */}
          <AnimatePresence>
            {flyers.map((flyer) => (
              <motion.span
                key={flyer.id}
                initial={{ opacity: 0.95, y: 0, x: 0, scale: 0.5 }}
                animate={{ opacity: 0, y: -240, x: flyer.x, scale: 1, rotate: flyer.rotate }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.9, delay: flyer.delay, ease: 'easeOut' }}
                className="pointer-events-none absolute text-deep-pink"
                style={{ fontSize: flyer.size }}
                aria-hidden="true"
              >
                <FaHeart />
              </motion.span>
            ))}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleClick}
            aria-label={`Tap the heart. Tapped ${clicks} times.`}
            animate={{ scale }}
            whileTap={{ scale: scale * 0.9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            className="group relative grid size-44 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/70 sm:size-52"
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-full bg-deep-pink/30 blur-[60px] transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
            <motion.span
              animate={{ scale: [1, 1.09, 1] }}
              transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
              className="relative grid place-items-center"
            >
              <FaHeart className="text-[7rem] text-deep-pink drop-shadow-[0_0_40px_rgba(255,45,120,0.85)] sm:text-[8.5rem]" />
            </motion.span>
          </motion.button>
        </div>

        <p className="mt-10 font-sans text-[0.6rem] tracking-[0.34em] text-warm-white/45 uppercase">
          {revealed ? `${clicks} taps` : `${clicks} / ${REVEAL_AT} taps`}
        </p>

        <AnimatePresence>
          {revealed && (
            <motion.p
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-romance animate-gradient-pan mt-6 text-center font-script text-4xl leading-tight sm:text-5xl"
            >
              You make my heart beat faster ❤️
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
