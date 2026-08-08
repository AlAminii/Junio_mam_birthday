import { motion } from 'framer-motion'
import { fadeUp, inViewOnce } from '../../lib/motion'

/**
 * Scroll-triggered reveal. Defaults to the shared fadeUp curve; pass any
 * variant object to override.
 */
export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className = '',
  as = 'div',
  ...rest
}) {
  const Tag = motion[as] ?? motion.div

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
