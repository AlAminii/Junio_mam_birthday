import { useEffect, useRef, useState } from 'react'

/**
 * Counts from 0 to `target` with an ease-out curve, driven by rAF so the
 * numbers stay smooth on high-refresh displays.
 *
 * @param {number} target   final value
 * @param {boolean} start   begins the animation when it flips to true
 * @param {number} duration milliseconds
 */
export function useCountUp(target, start, duration = 2200) {
  const [value, setValue] = useState(0)
  const frameRef = useRef(0)

  useEffect(() => {
    if (!start) return

    let startedAt = null

    const tick = (now) => {
      if (startedAt === null) startedAt = now
      const progress = Math.min((now - startedAt) / duration, 1)
      // easeOutExpo — fast climb, gentle landing.
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setValue(Math.round(eased * target))
      if (progress < 1) frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [target, start, duration])

  return value
}
