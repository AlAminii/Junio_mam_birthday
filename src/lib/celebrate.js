import confetti from 'canvas-confetti'

export const ROMANCE_COLORS = [
  '#ff2d78',
  '#ff7eb3',
  '#e8b4a0',
  '#f6d5c6',
  '#a855f7',
  '#c9b6ff',
  '#fff6f0',
]

/** A heart drawn as a confetti particle instead of the default rectangle. */
let heartShape
function getHeartShape() {
  if (!heartShape) {
    heartShape = confetti.shapeFromPath({
      path: 'M12 21.6C12 21.6 2.4 15.3 2.4 8.9A5.4 5.4 0 0 1 12 6.1a5.4 5.4 0 0 1 9.6 2.8c0 6.4-9.6 12.7-9.6 12.7Z',
    })
  }
  return heartShape
}

const randomInRange = (min, max) => Math.random() * (max - min) + min

/**
 * A burst of hearts from a point in viewport coordinates.
 * @param {{ x?: number, y?: number, count?: number, spread?: number }} options
 */
export function burstHearts({ x = 0.5, y = 0.5, count = 26, spread = 70 } = {}) {
  confetti({
    particleCount: count,
    spread,
    origin: { x, y },
    colors: ROMANCE_COLORS,
    shapes: [getHeartShape()],
    scalar: 1.5,
    gravity: 0.55,
    decay: 0.93,
    ticks: 200,
    disableForReducedMotion: true,
  })
}

/** A two-sided confetti pop — the classic "gift just opened" moment. */
export function popConfetti({ x = 0.5, y = 0.5 } = {}) {
  const shared = {
    origin: { x, y },
    colors: ROMANCE_COLORS,
    disableForReducedMotion: true,
  }

  confetti({ ...shared, particleCount: 90, spread: 80, startVelocity: 45 })
  confetti({
    ...shared,
    particleCount: 45,
    spread: 120,
    startVelocity: 30,
    scalar: 0.85,
    decay: 0.92,
  })
  confetti({
    ...shared,
    particleCount: 30,
    spread: 100,
    shapes: [getHeartShape()],
    scalar: 1.6,
    startVelocity: 38,
  })
}

/**
 * Continuous firework shells launched from random points for `duration` ms.
 * @returns {() => void} stop handle — always call it on unmount.
 */
export function launchFireworks(duration = 9000) {
  const endsAt = Date.now() + duration
  let cancelled = false

  const shell = () => {
    if (cancelled) return

    confetti({
      particleCount: 42,
      startVelocity: randomInRange(28, 42),
      spread: 360,
      ticks: 90,
      gravity: 0.9,
      decay: 0.91,
      scalar: randomInRange(0.8, 1.2),
      origin: { x: randomInRange(0.1, 0.9), y: randomInRange(0.05, 0.55) },
      colors: ROMANCE_COLORS,
      disableForReducedMotion: true,
    })

    if (Date.now() < endsAt) {
      setTimeout(shell, randomInRange(280, 620))
    }
  }

  shell()
  return () => {
    cancelled = true
  }
}

/** Streams confetti in from both edges — used for the grand finale. */
export function sideCannons(duration = 3000) {
  const endsAt = Date.now() + duration
  let cancelled = false

  const frame = () => {
    if (cancelled) return

    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.7 },
      colors: ROMANCE_COLORS,
      disableForReducedMotion: true,
    })
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.7 },
      colors: ROMANCE_COLORS,
      disableForReducedMotion: true,
    })

    if (Date.now() < endsAt) requestAnimationFrame(frame)
  }

  frame()
  return () => {
    cancelled = true
  }
}
