import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import { popConfetti } from '../lib/celebrate'

/** Her birthday — month is 0-indexed, so 7 is August. */
const BIRTH_MONTH = 7
const BIRTH_DAY = 15

const UNITS = [
  { key: 'days', label: 'Days', tint: '#ff2d78' },
  { key: 'hours', label: 'Hours', tint: '#e8b4a0' },
  { key: 'minutes', label: 'Minutes', tint: '#a855f7' },
  { key: 'seconds', label: 'Seconds', tint: '#c9b6ff' },
]

/**
 * The next 15 August. Once the day itself arrives we stop counting down and
 * hold on "today" until midnight, rather than rolling straight to next year.
 */
function resolveTarget(now) {
  const year = now.getFullYear()
  const startOfDay = new Date(year, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0, 0)
  const endOfDay = new Date(year, BIRTH_MONTH, BIRTH_DAY, 23, 59, 59, 999)

  if (now > endOfDay) {
    return { target: new Date(year + 1, BIRTH_MONTH, BIRTH_DAY), isToday: false }
  }
  return { target: startOfDay, isToday: now >= startOfDay }
}

function remainingUntil(target) {
  const total = Math.max(Math.floor((target.getTime() - Date.now()) / 1000), 0)
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

function Tile({ unit, value }) {
  const padded = String(value).padStart(2, '0')

  return (
    <li className="group relative">
      <div className="glass relative flex min-w-[4.6rem] flex-col items-center gap-2 overflow-hidden rounded-2xl px-4 py-5 sm:min-w-[7rem] sm:px-7 sm:py-7">
        <span
          className="pointer-events-none absolute -top-14 left-1/2 size-32 -translate-x-1/2 rounded-full opacity-40 blur-2xl"
          style={{ backgroundImage: `radial-gradient(circle, ${unit.tint}, transparent 70%)` }}
          aria-hidden="true"
        />

        {/* Only the digit re-mounts, so the tile itself never jumps. */}
        <span className="relative h-[2.7rem] overflow-hidden sm:h-[3.6rem]">
          <motion.span
            key={padded}
            initial={{ y: '-110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="block font-display text-4xl font-semibold tabular-nums sm:text-5xl"
            style={{ color: unit.tint, textShadow: `0 0 30px ${unit.tint}66` }}
          >
            {padded}
          </motion.span>
        </span>

        <span className="relative font-sans text-[0.5rem] tracking-[0.32em] text-warm-white/55 uppercase sm:text-[0.6rem]">
          {unit.label}
        </span>
      </div>
    </li>
  )
}

/**
 * The doorway to the site: a live countdown to 15 August that has to be
 * opened by hand. That tap is also the gesture that unlocks audio.
 */
export default function BirthdayCountdown({ onEnter }) {
  const { target, isToday } = useMemo(() => resolveTarget(new Date()), [])
  const [left, setLeft] = useState(() => remainingUntil(target))

  useEffect(() => {
    const id = setInterval(() => setLeft(remainingUntil(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  // const handleEnter = () => {
  //   popConfetti({ x: 0.5, y: 0.62 })
  //   onEnter()
  // }

  const handleEnter = () => {
  if (!isToday) return

  popConfetti({ x: 0.5, y: 0.62 })
  onEnter()
}

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(14px)' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto px-6 py-16 text-center"
      role="dialog"
      aria-label="Birthday countdown"
    >
      {/* Dim the page behind without hiding the night sky entirely */}
      <span className="absolute inset-0 -z-10 bg-ink/72 backdrop-blur-sm" aria-hidden="true" />
      <span
        className="pointer-events-none absolute top-1/2 left-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,45,120,0.18),transparent_66%)] blur-3xl"
        aria-hidden="true"
      />

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="font-sans text-[0.6rem] tracking-[0.44em] text-rose-gold/85 uppercase sm:text-xs"
      >
        {isToday ? 'The day is finally here' : 'A surprise is waiting for'}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="text-romance animate-gradient-pan mt-5 font-script text-4xl leading-[1.2] sm:text-6xl"
      >
        Joyeata Chakraborty Nabonita
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="mt-7 font-serif text-lg text-warm-white/65 italic sm:text-xl"
      >
        {isToday
          ? 'It is the 15th of August — your day.'
          : 'Counting down to the 15th of August'}
      </motion.p>

      <motion.ul
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
      >
        {UNITS.map((unit) => (
          <Tile key={unit.key} unit={unit} value={left[unit.key]} />
        ))}
      </motion.ul>

      <motion.button
        type="button"
        onClick={handleEnter}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="group relative mt-14 cursor-pointer overflow-hidden rounded-full px-10 py-4 outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/70 sm:px-14 sm:py-5"
      >
        <span className="absolute inset-0 rounded-full bg-[linear-gradient(110deg,#e8b4a0,#ff2d78,#a855f7)] bg-[length:200%_auto] animate-gradient-pan" />
        <span className="absolute inset-0 rounded-full opacity-0 shadow-[0_0_46px_rgba(255,45,120,0.85)] transition-opacity duration-500 group-hover:opacity-100" />
        {/* Light sweeping across the button */}
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute inset-y-0 -left-1/3 w-1/3 animate-shimmer bg-warm-white/35 blur-md" />
        </span>
        <span className="relative flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.3em] text-warm-white uppercase sm:text-sm">
          <FaHeart className="text-sm" aria-hidden="true" />
          {isToday ? 'Open your surprise' : 'Peek early'}
        </span>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="mt-7 font-sans text-[0.55rem] tracking-[0.3em] text-warm-white/35 uppercase"
      >
        {isToday ? 'made only for you' : "you don't have to wait — go on"}
      </motion.p>
    </motion.div>
  )
}
