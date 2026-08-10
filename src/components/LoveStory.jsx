import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import SectionTitle from './ui/SectionTitle'
import { inViewOnce } from '../lib/motion'

const CHAPTERS = [
  {
    icon: '✨',
    title: 'The Day We Met',
    text: 'There was a time when meeting you felt like the beginning of something beautiful. I didn’t know then how much that moment would come to mean to me.',
    quote: 'Some people enter our lives for a reason, and leave behind memories that never truly fade.',
    from: '#ff2d78',
    to: '#a855f7',
  },
  {
    icon: '❤️',
    title: 'Our First Conversation',
    text: 'It started with a few simple words, but somehow those little conversations became a beautiful part of my life.',
    quote: 'I never knew an ordinary conversation could become such a precious memory.',
    from: '#a855f7',
    to: '#c9b6ff',
  },
  {
    icon: '😊',
    title: 'Our Beautiful Memories',
    text: 'We had our share of laughter, little moments, silly conversations, and days that felt special simply because we were together.',
    quote: 'Some memories belong to the past, but they still know how to make us smile',
    from: '#e8b4a0',
    to: '#ff7eb3',
  },
  {
    icon: '🌹',
    title: 'Every Moment With You',
    text: 'A Chapter I’ll Always Remember',
    quote: 'Not every story is meant to last forever. Some are simply meant to become beautiful chapters in our lives—and ours will always be one I’m grateful to have lived.',
    from: '#ff7eb3',
    to: '#8b5cf6',
  },
  {
    icon: '∞',
    title: 'Forever Begins Here',
    text: 'Wherever the years take us, my answer stays the same — you, always and endlessly you.',
    quote: 'Some moments end, some people leave, but the memories remain quietly beautiful.',
    from: '#c9b6ff',
    to: '#ff2d78',
  },
]

export default function LoveStory() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const chapter = CHAPTERS[active]

  const go = useCallback((next) => {
    setDirection(next > active ? 1 : -1)
    setActive((next + CHAPTERS.length) % CHAPTERS.length)
  }, [active])

  // Arrow keys move between chapters once the reader is focused in here.
  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(active + 1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(active - 1) }
  }

  useEffect(() => {
    // Preloading nothing, just resetting direction after the swap settles.
    const id = setTimeout(() => setDirection(1), 700)
    return () => clearTimeout(id)
  }, [active])

  return (
    <section id="story" className="section-shell">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Our Journey"
          title="Our Love Story"
          subtitle="Five chapters. Tap through them at your own pace."
        />

        <div
          role="group"
          aria-label="Love story chapters"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="relative rounded-[2rem] outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/50"
        >
          {/* Chapter selector */}
          <motion.ol
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewOnce}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 md:mb-12 md:justify-center md:overflow-visible"
          >
            {CHAPTERS.map((item, index) => {
              const isActive = index === active
              return (
                <li key={item.title} className="snap-center">
                  <button
                    type="button"
                    onClick={() => go(index)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`Chapter ${index + 1}: ${item.title}`}
                    className={`group relative flex cursor-pointer items-center gap-3 rounded-full px-5 py-3 whitespace-nowrap outline-none transition-colors duration-400 focus-visible:ring-2 focus-visible:ring-rose-gold/70 ${
                      isActive ? 'text-warm-white' : 'text-warm-white/50 hover:text-warm-white/85'
                    }`}
                  >
                    {/* The pill slides between chapters instead of popping */}
                    {isActive && (
                      <motion.span
                        layoutId="chapter-pill"
                        transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                        className="glass absolute inset-0 rounded-full shadow-[0_0_28px_rgba(255,45,120,0.28)]"
                      />
                    )}
                    <span className="relative text-base leading-none">{item.icon}</span>
                    <span className="relative font-sans text-[0.6rem] font-medium tracking-[0.22em] uppercase">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                </li>
              )
            })}
          </motion.ol>

          {/* Stage */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewOnce}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="glass-deep relative min-h-[26rem] overflow-hidden rounded-[2rem] px-6 py-12 sm:min-h-[24rem] sm:px-12 md:px-16 md:py-16"
          >
            {/* Chapter-tinted wash that crossfades with the content */}
            <AnimatePresence mode="wait">
              <motion.span
                key={`wash-${active}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="pointer-events-none absolute -top-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full blur-[90px]"
                style={{
                  backgroundImage: `radial-gradient(circle, ${chapter.from}, transparent 68%)`,
                }}
                aria-hidden="true"
              />
            </AnimatePresence>

            {/* Oversized ghost numeral for depth */}
            <AnimatePresence mode="wait">
              <motion.span
                key={`ghost-${active}`}
                initial={{ opacity: 0, scale: 1.25 }}
                animate={{ opacity: 0.06, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -right-4 -bottom-14 font-display text-[14rem] leading-none font-bold text-warm-white select-none md:text-[20rem]"
                aria-hidden="true"
              >
                {String(active + 1).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={chapter.title}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60, filter: 'blur(10px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: direction * -50, filter: 'blur(10px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 mx-auto max-w-2xl text-center"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -140 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 190, damping: 13, delay: 0.1 }}
                  className="glass relative mx-auto grid size-16 place-items-center rounded-full text-2xl shadow-[0_0_34px_rgba(255,45,120,0.35)] md:size-20 md:text-3xl"
                >
                  <span
                    className="absolute inset-0 animate-pulse-glow rounded-full blur-lg"
                    style={{ backgroundColor: `${chapter.from}44` }}
                    aria-hidden="true"
                  />
                  <span className="relative leading-none">{chapter.icon}</span>
                </motion.span>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.18 }}
                  className="mt-7 font-sans text-[0.55rem] tracking-[0.4em] uppercase"
                  style={{ color: chapter.from }}
                >
                  Chapter {String(active + 1).padStart(2, '0')}
                </motion.p>

                <motion.h3
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.24 }}
                  className="mt-4 font-display text-3xl font-semibold text-warm-white md:text-5xl"
                >
                  {chapter.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.32 }}
                  className="mx-auto mt-6 max-w-xl font-serif text-lg leading-relaxed text-warm-white/70 md:text-xl"
                >
                  {chapter.text}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.44 }}
                  className="mt-8 font-script text-2xl text-rose-gold-lift md:text-3xl"
                >
                  “{chapter.quote}”
                </motion.p>
              </motion.article>
            </AnimatePresence>
          </motion.div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous chapter"
              className="glass grid size-11 cursor-pointer place-items-center rounded-full text-warm-white/70 outline-none transition-all duration-300 hover:scale-110 hover:text-warm-white focus-visible:ring-2 focus-visible:ring-rose-gold/70"
            >
              <FaChevronLeft className="text-xs" />
            </button>

            {/* Progress dots double as a jump target */}
            <div className="flex items-center gap-2.5">
              {CHAPTERS.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => go(index)}
                  aria-label={`Go to chapter ${index + 1}`}
                  className="group cursor-pointer p-1.5 outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      index === active
                        ? 'w-8 bg-[linear-gradient(90deg,#ff2d78,#a855f7)] shadow-[0_0_12px_rgba(255,45,120,0.8)]'
                        : 'w-1.5 bg-warm-white/25 group-hover:bg-warm-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next chapter"
              className="glass grid size-11 cursor-pointer place-items-center rounded-full text-warm-white/70 outline-none transition-all duration-300 hover:scale-110 hover:text-warm-white focus-visible:ring-2 focus-visible:ring-rose-gold/70"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
