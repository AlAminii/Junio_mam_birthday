/** Shared Framer Motion variants so timing feels consistent site-wide. */

export const SILK = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 34, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: SILK },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: SILK } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 18 },
  },
}

export const slideFrom = (direction = 'left') => ({
  hidden: {
    opacity: 0,
    x: direction === 'left' ? -60 : 60,
    filter: 'blur(6px)',
  },
  show: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: SILK },
  },
})

export const stagger = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

/** Standard scroll trigger — fires once, slightly before the element centres. */
export const inViewOnce = { once: true, amount: 0.25, margin: '0px 0px -80px 0px' }
