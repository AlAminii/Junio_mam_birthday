import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import SectionTitle from './ui/SectionTitle'
import { useTypewriter } from '../hooks/useTypewriter'
import { burstHearts } from '../lib/celebrate'

const LETTER = `My dearest Joyeata Chakraborty Nabonita,

Happy Birthday! I hope you have a wonderful day today. Wishing you success in every step of your life, and may you always stay healthy and happy.

Write your personal message here...

Forever yours,`

export default function LoveLetter() {
  const [open, setOpen] = useState(false)
  const { typed, isDone, isTyping } = useTypewriter(LETTER, {
    start: open,
    speed: 26,
    startDelay: 1250,
  })

  const handleOpen = (event) => {
    if (open) return
    setOpen(true)

    const rect = event.currentTarget.getBoundingClientRect()
    burstHearts({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 3) / window.innerHeight,
      count: 22,
    })
  }

  return (
    <section id="letter" className="relative px-6 py-24 md:py-32">
      <SectionTitle
        eyebrow="For You"
        title="A Letter, Sealed"
        subtitle="Some things deserve to be written down. Tap the envelope."
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        {/* Envelope */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-expanded={open}
          aria-label={open ? 'The letter is open' : 'Open the love letter'}
          animate={open ? { y: 12, scale: 0.96 } : { y: [0, -8, 0] }}
          transition={
            open
              ? { duration: 0.6, ease: 'easeOut' }
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
          whileHover={open ? undefined : { scale: 1.03 }}
          className={`group relative aspect-[3/2] w-full max-w-md rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/70 ${
            open ? 'cursor-default' : 'cursor-pointer'
          }`}
          style={{ perspective: '1200px' }}
        >
          <span
            className="pointer-events-none absolute -inset-10 rounded-full bg-deep-pink/20 opacity-60 blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />

          {/* Body */}
          <span className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a1730] via-[#1b1226] to-[#140d1e] ring-1 ring-rose-gold/30 shadow-[0_30px_80px_-30px_rgba(255,45,120,0.5)]">
            <span
              className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-deep-pink/12 to-transparent"
              aria-hidden="true"
            />
          </span>

          {/* Paper — slides up out of the envelope */}
          <motion.span
            initial={{ y: '18%', opacity: 0 }}
            animate={open ? { y: '-58%', opacity: 1 } : { y: '18%', opacity: 0 }}
            transition={{ duration: 1.1, delay: open ? 0.5 : 0, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-6 top-4 bottom-6 rounded-lg bg-gradient-to-b from-[#fffaf6] to-[#f7e9e0] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]"
            aria-hidden="true"
          />

          {/* Flap */}
          <motion.span
            initial={false}
            animate={{ rotateX: open ? -172 : 0 }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-1/2 origin-top"
            style={{ transformStyle: 'preserve-3d' }}
            aria-hidden="true"
          >
            <span
              className="absolute inset-0 bg-gradient-to-b from-[#3a1f3f] to-[#25162e] ring-1 ring-rose-gold/25"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
          </motion.span>

          {/* Front pockets, drawn above the paper so it reads as "inside" */}
          <span
            className="absolute inset-0 overflow-hidden rounded-2xl"
            aria-hidden="true"
          >
            <span
              className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-br from-[#321c38] to-[#1d1327]"
              style={{ clipPath: 'polygon(0 100%, 50% 46%, 100% 100%)' }}
            />
            <span
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#2b1832] to-[#231530]"
              style={{ clipPath: 'polygon(0 0, 0 100%, 100% 50%)' }}
            />
            <span
              className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#2b1832] to-[#231530]"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' }}
            />
          </span>

          {/* Wax seal */}
          <motion.span
            animate={open ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="absolute top-1/2 left-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-deep-pink to-[#8b1046] ring-1 ring-warm-white/30 shadow-[0_0_28px_rgba(255,45,120,0.65)]"
            aria-hidden="true"
          >
            <FaHeart className="text-lg text-warm-white/90" />
          </motion.span>

          {!open && (
            <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 font-sans text-[0.6rem] tracking-[0.3em] text-warm-white/45 uppercase">
              tap to open
            </span>
          )}
        </motion.button>

        {/* Letter text */}
        <AnimatePresence>
          {open && (
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-10 w-full overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-[#fffaf6] to-[#f4e4da] px-7 py-10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75)] ring-1 ring-rose-gold/40 sm:px-12 sm:py-14"
            >
              {/* Ruled paper — the rule pitch tracks the script line-height at
                  each breakpoint so text sits on the lines, not between them. */}
              <span
                className="pointer-events-none absolute inset-0 bg-[length:100%_var(--rule)] bg-[position:0_var(--rule-offset)] bg-[image:repeating-linear-gradient(to_bottom,transparent_0,transparent_calc(var(--rule)-1px),#7a4a63_calc(var(--rule)-1px),#7a4a63_var(--rule))] opacity-[0.14] [--rule-offset:2.05rem] [--rule:2.85rem] sm:[--rule-offset:2.6rem] sm:[--rule:3.52rem]"
                aria-hidden="true"
              />
              <FaHeart
                className="absolute top-6 right-7 text-deep-pink/25"
                aria-hidden="true"
              />

              <p className="relative font-script text-2xl leading-[1.9] whitespace-pre-line text-[#48243a] sm:text-[1.85rem]">
                {typed}
                {isTyping && (
                  <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-[#48243a] align-middle" />
                )}
              </p>

              {isDone && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative mt-2"
                >
                  <p className="font-script text-3xl text-deep-pink sm:text-4xl">Me ❤️</p>
                  <p className="mt-4 font-serif text-lg text-[#6b3b52]/80 italic">
                    জুনিয়র ম্যাম।
                  </p>
                </motion.div>
              )}
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
