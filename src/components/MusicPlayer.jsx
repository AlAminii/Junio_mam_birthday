import { AnimatePresence, motion } from 'framer-motion'
import { FaPause, FaPlay } from 'react-icons/fa'
import { HiOutlineMusicalNote } from 'react-icons/hi2'
import { useMusic } from '../context/MusicContext'

const BAR_HEIGHTS = [
  [6, 16, 8],
  [12, 5, 14],
  [8, 18, 7],
  [15, 7, 17],
]

/** Equalizer bars that only animate while audio is actually playing. */
function Equalizer({ active }) {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
      {BAR_HEIGHTS.map((heights, index) => (
        <motion.span
          key={index}
          className="w-[2.5px] rounded-full bg-gradient-to-t from-deep-pink to-lavender"
          animate={active ? { height: heights } : { height: 4 }}
          transition={
            active
              ? {
                  duration: 0.9 + index * 0.14,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </span>
  )
}

/**
 * Floating glass player pinned to the bottom-left. Expands on hover to reveal
 * the track label and an equalizer.
 */
export default function MusicPlayer() {
  const { isPlaying, isAvailable, toggle } = useMusic()

  return (
    <motion.div
      initial={{ opacity: 0, x: -30, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 left-4 z-50 sm:bottom-8 sm:left-8"
    >
      <div className="group relative">
        {/* Pulsing bloom while playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="pointer-events-none absolute -inset-4 rounded-full bg-deep-pink/30 blur-2xl animate-pulse-glow"
            />
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={toggle}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          title={
            isAvailable
              ? isPlaying
                ? 'Pause music'
                : 'Play music'
              : 'Add your song at public/music/romantic.mp3'
          }
          className="glass-deep relative flex cursor-pointer items-center gap-0 rounded-full py-2.5 pr-2.5 pl-2.5 shadow-[0_18px_48px_rgba(0,0,0,0.5)] transition-all duration-500 outline-none group-hover:gap-3.5 group-hover:pr-5 focus-visible:ring-2 focus-visible:ring-lavender/70"
        >
          <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#ff2d78,#a855f7)] text-warm-white shadow-[0_6px_22px_rgba(255,45,120,0.45)]">
            {/* Slow orbit ring so the control feels alive even when paused */}
            <motion.span
              className="absolute inset-0 rounded-full border border-warm-white/25 border-t-warm-white/70"
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={
                isPlaying
                  ? { duration: 3.4, repeat: Infinity, ease: 'linear' }
                  : { duration: 0.6 }
              }
            />
            {isPlaying ? (
              <FaPause className="relative text-[0.8rem]" />
            ) : (
              <FaPlay className="relative ml-0.5 text-[0.8rem]" />
            )}
          </span>

          {/* Collapsed by default, widening on hover */}
          <span className="grid max-w-0 grid-flow-col items-center gap-3 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-w-[13rem] group-hover:opacity-100">
            <span className="flex flex-col items-start whitespace-nowrap text-left">
              <span className="flex items-center gap-1.5 font-sans text-[0.6rem] tracking-[0.3em] text-rose-gold/75 uppercase">
                <HiOutlineMusicalNote className="text-xs" />
                {isAvailable ? 'Our Song' : 'No Track'}
              </span>
              <span className="font-serif text-sm text-warm-white/85 italic">
                {isAvailable ? 'Playing for you' : 'Add romantic.mp3'}
              </span>
            </span>
            <Equalizer active={isPlaying} />
          </span>
        </button>
      </div>
    </motion.div>
  )
}
