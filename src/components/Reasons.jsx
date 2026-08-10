import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import SectionTitle from './ui/SectionTitle'
import { fadeUp, inViewOnce, stagger } from '../lib/motion'

const REASONS = [
  {
    title: 'Your Smile',
    back: 'It reaches your eyes before it reaches your lips, and it undoes me every time.',
    from: '#ff2d78',
    to: '#a855f7',
  },
  {
    title: 'Your Kindness',
    back: 'You are gentle with people who could never repay you. That is rare.',
    from: '#a855f7',
    to: '#c9b6ff',
  },
  {
    title: 'Your Caring Heart',
    back: 'You notice the small things nobody else does, and you always show up.',
    from: '#e8b4a0',
    to: '#ff7eb3',
  },
  {
    title: 'Your Beautiful Soul',
    back: 'Warm, honest, a little stubborn, completely yours. I would not change a line.',
    from: '#ff7eb3',
    to: '#8b5cf6',
  },
  {
    title: 'Everything About You',
    back: 'Every version of you I have met, I have loved. I am certain of the rest too.',
    from: '#c9b6ff',
    to: '#ff2d78',
  },
]

function ReasonCard({ reason, index }) {
  return (
    <motion.li
      variants={fadeUp}
      className="[perspective:1400px]"
      style={{ zIndex: REASONS.length - index }}
    >
      <div
        tabIndex={0}
        aria-label={`${reason.title} — ${reason.back}`}
        className="group relative h-64 w-full rounded-[1.75rem] transition-transform duration-500 outline-none [transform-style:preserve-3d] hover:[transform:rotateY(180deg)] focus-visible:[transform:rotateY(180deg)] focus-visible:ring-2 focus-visible:ring-rose-gold/70 motion-reduce:transition-none motion-reduce:hover:[transform:none]"
      >
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <div className="glass-panel relative flex h-full flex-col items-center justify-center gap-5 overflow-hidden rounded-[1.75rem] px-6 text-center">
            <span
              className="pointer-events-none absolute -top-16 left-1/2 size-40 -translate-x-1/2 rounded-full opacity-40 blur-3xl"
              style={{
                backgroundImage: `radial-gradient(circle, ${reason.from}, transparent 70%)`,
              }}
              aria-hidden="true"
            />
            <FaHeart
              className="relative text-3xl drop-shadow-[0_0_18px_rgba(255,45,120,0.55)]"
              style={{ color: reason.from }}
              aria-hidden="true"
            />
            <h3 className="relative font-display text-2xl font-medium text-warm-white md:text-[1.7rem]">
              {reason.title}
            </h3>
            <span className="relative font-sans text-[0.55rem] tracking-[0.3em] text-warm-white/40 uppercase">
              hover to read
            </span>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <div
            className="relative flex h-full flex-col items-center justify-center gap-4 overflow-hidden rounded-[1.75rem] px-7 text-center ring-1 ring-warm-white/20"
            style={{
              backgroundImage: `linear-gradient(150deg, ${reason.from}, ${reason.to})`,
            }}
          >
            <span
              className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <FaHeart
              className="relative text-lg text-warm-white/80"
              aria-hidden="true"
            />
            <p className="relative font-serif text-lg leading-relaxed text-warm-white/95 italic">
              {reason.back}
            </p>
          </div>
        </div>
      </div>
    </motion.li>
  )
}

export default function Reasons() {
  return (
    <section id="reasons" className="relative px-6 py-24 md:py-32">
      <SectionTitle
        eyebrow="A Few Things I Remember"
        title="What Made You Special"
        subtitle="There were so many little things about you that made our time together special."
      />

      <motion.ul
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="relative z-10 mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {REASONS.map((reason, index) => (
          <ReasonCard key={reason.title} reason={reason} index={index} />
        ))}
      </motion.ul>
    </section>
  )
}
