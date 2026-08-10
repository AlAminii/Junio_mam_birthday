import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import SectionTitle from './ui/SectionTitle'
import { burstHearts, popConfetti } from '../lib/celebrate'

const IDLE = 'idle'
const SHAKING = 'shaking'
const OPENED = 'opened'

export default function Gift() {
  const [stage, setStage] = useState(IDLE)
  const opened = stage === OPENED

  const handleClick = (event) => {
    if (stage !== IDLE) return
    setStage(SHAKING)

    const rect = event.currentTarget.getBoundingClientRect()
    const origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    }

    // Shake first, then burst at the moment the lid lets go.
    setTimeout(() => {
      setStage(OPENED)
      popConfetti(origin)
      burstHearts({ ...origin, count: 34, spread: 100 })
    }, 900)
  }

  return (
    <section id="gift" className="relative px-6 py-24 md:py-32">
      <SectionTitle
        eyebrow="Surprise"
        title="One Little Gift"
        subtitle="It is not wrapped in paper, but it is the truest thing I own."
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label={opened ? 'The gift is open' : 'Open the gift'}
          aria-expanded={opened}
          animate={
            stage === SHAKING
              ? { rotate: [0, -7, 7, -7, 7, -4, 4, 0], y: [0, -6, 0, -6, 0, -3, 0] }
              : { rotate: 0, y: opened ? 0 : [0, -10, 0] }
          }
          transition={
            stage === SHAKING
              ? { duration: 0.9, ease: 'easeInOut' }
              : opened
                ? { duration: 0.4 }
                : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
          }
          whileHover={stage === IDLE ? { scale: 1.04 } : undefined}
          className={`group relative size-56 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/70 sm:size-64 ${
            stage === IDLE ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          <span
            className="pointer-events-none absolute -inset-12 rounded-full bg-soft-purple/25 opacity-60 blur-[80px] transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />

          {/* Box */}
          <span
            className="absolute inset-x-0 bottom-0 top-[26%] overflow-hidden rounded-2xl bg-gradient-to-br from-[#8b1046] via-[#5c0c33] to-[#33071f] ring-1 ring-rose-gold/40 shadow-[0_36px_80px_-30px_rgba(255,45,120,0.6)]"
            aria-hidden="true"
          >
            <span className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-b from-rose-gold/80 to-rose-gold/50" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
          </span>

          {/* Lid — hinges open and lifts away */}
          <motion.span
            animate={
              opened
                ? { y: -74, rotate: -22, opacity: 0 }
                : { y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-[-6%] top-[16%] h-[20%] origin-bottom overflow-hidden rounded-xl bg-gradient-to-br from-[#a3134f] via-[#75103c] to-[#4a0a26] ring-1 ring-rose-gold/45 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.7)]"
            aria-hidden="true"
          >
            <span className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-b from-rose-gold/85 to-rose-gold/55" />
          </motion.span>

          {/* Ribbon bow — unties as the lid leaves */}
          <motion.span
            animate={opened ? { scale: 0.2, opacity: 0, y: -40 } : { scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="absolute top-[3%] left-1/2 z-10 h-[18%] w-[46%] -translate-x-1/2"
            aria-hidden="true"
          >
            <span className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-br from-rose-gold to-deep-pink shadow-[0_0_20px_rgba(255,45,120,0.55)] [transform:rotate(-24deg)]" />
            <span className="absolute inset-y-0 right-0 w-1/2 rounded-full bg-gradient-to-bl from-rose-gold to-deep-pink shadow-[0_0_20px_rgba(255,45,120,0.55)] [transform:rotate(24deg)]" />
            <span className="absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm-white/85 shadow-[0_0_16px_rgba(255,246,240,0.8)]" />
          </motion.span>

          {/* What was inside */}
          <AnimatePresence>
            {opened && (
              <motion.span
                initial={{ opacity: 0, scale: 0.4, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: -34 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-0 top-[24%] z-20 flex flex-col items-center gap-3"
              >
                <motion.span
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="grid place-items-center"
                >
                  <FaHeart className="text-5xl text-deep-pink drop-shadow-[0_0_26px_rgba(255,45,120,0.9)]" />
                </motion.span>
              </motion.span>
            )}
          </AnimatePresence>

          {stage === IDLE && (
            <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 font-sans text-[0.6rem] tracking-[0.3em] text-warm-white/45 uppercase">
              tap to open
            </span>
          )}
        </motion.button>

        <AnimatePresence>
          {opened && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-romance animate-gradient-pan mt-14 font-script text-5xl leading-tight sm:text-6xl"
            >
              Enjoy your every moment ❤️
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
