import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Types out `text` one character at a time.
 *
 * Chain instances by feeding one's `isDone` into the next one's `start` to
 * build a multi-line sequence. Honours reduced-motion by revealing instantly.
 *
 * @param {string} text
 * @param {{ start?: boolean, speed?: number, startDelay?: number }} options
 */
export function useTypewriter(text, { start = true, speed = 45, startDelay = 0 } = {}) {
  const reducedMotion = usePrefersReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) {
      setCount(0)
      return
    }

    if (reducedMotion) {
      setCount(text.length)
      return
    }

    let index = 0
    let intervalId
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1
        setCount(index)
        if (index >= text.length) clearInterval(intervalId)
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(timeoutId)
      clearInterval(intervalId)
    }
  }, [text, start, speed, startDelay, reducedMotion])

  return {
    typed: text.slice(0, count),
    isDone: start && count >= text.length,
    isTyping: start && count < text.length,
  }
}
