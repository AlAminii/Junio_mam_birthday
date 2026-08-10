import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionTitle from './ui/SectionTitle'
import { fadeUp, inViewOnce, stagger } from '../lib/motion'
import { useCountUp } from '../hooks/useCountUp'

const STATS = [
  { label: 'Days Together', value: 1267, suffix: '+', emoji: '📅', tint: '#ff2d78' },
  { label: 'Laughs Shared', value: 4820, suffix: '', emoji: '😄', tint: '#e8b4a0' },
  { label: 'Memories Made', value: 1200, suffix: '+', emoji: '📸', tint: '#a855f7' },
  { label: 'Dreams Ahead', value: 999, suffix: '+', emoji: '🌙', tint: '#c9b6ff' },
]

function StatCard({ stat, start }) {
  const value = useCountUp(stat.value, start, 2400)

  return (
    <motion.li variants={fadeUp} className="group relative">
      <div className="glass-panel relative flex h-full flex-col items-center gap-4 overflow-hidden rounded-[1.75rem] px-6 py-10 text-center">
        <span
          className="pointer-events-none absolute -top-20 left-1/2 size-44 -translate-x-1/2 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
          style={{ backgroundImage: `radial-gradient(circle, ${stat.tint}, transparent 70%)` }}
          aria-hidden="true"
        />

        <span className="relative text-3xl" aria-hidden="true">
          {stat.emoji}
        </span>

        <span
          className="relative font-display text-5xl font-semibold tabular-nums md:text-6xl"
          style={{ color: stat.tint, textShadow: `0 0 34px ${stat.tint}66` }}
        >
          {value.toLocaleString()}
          <span className="text-3xl md:text-4xl">{stat.suffix}</span>
        </span>

        <span className="relative font-sans text-[0.6rem] tracking-[0.34em] text-warm-white/55 uppercase">
          {stat.label}
        </span>
      </div>
    </motion.li>
  )
}

export default function Counters() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  // Freeze the trigger so re-renders can't restart the animation.
  const [started, setStarted] = useState(false)
  if (inView && !started) setStarted(true)

  return (
    <section id="counters" className="relative px-6 py-24 md:py-32">
      <SectionTitle
        eyebrow="By The Numbers"
        title="Us, Counted"
        subtitle="Some of it is measurable. Most of it never will be."
      />

      <motion.ul
        ref={ref}
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} start={started} />
        ))}
      </motion.ul>
    </section>
  )
}
