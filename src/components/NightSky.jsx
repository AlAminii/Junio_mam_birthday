import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const STAR_DENSITY = 1 / 5200 // stars per css pixel of viewport area
const PARTICLE_DENSITY = 1 / 42000
const GLOW_TINTS = [
  [255, 45, 120], // deep pink
  [232, 180, 160], // rose gold
  [168, 85, 247], // soft purple
  [201, 182, 255], // lavender
]

const random = (min, max) => Math.random() * (max - min) + min
const pick = (list) => list[Math.floor(Math.random() * list.length)]

/**
 * The fixed backdrop for the whole page: a canvas starfield with drifting
 * glow motes, layered under CSS gradient blobs and a moon.
 *
 * Everything lives in one canvas and one rAF loop — hundreds of animated DOM
 * nodes would stutter badly once the heavier sections mount.
 */
export default function NightSky() {
  const canvasRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let stars = []
    let motes = []
    let frameId = 0
    let elapsed = 0

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const area = width * height
      const starCount = Math.round(area * STAR_DENSITY)
      const moteCount = Math.round(area * PARTICLE_DENSITY)

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: random(0.35, 1.5),
        baseAlpha: random(0.25, 0.9),
        twinkleSpeed: random(0.4, 1.8),
        phase: random(0, Math.PI * 2),
        drift: random(0.004, 0.022),
      }))

      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: random(18, 62),
        alpha: random(0.05, 0.16),
        speedY: random(0.06, 0.24),
        speedX: random(-0.09, 0.09),
        phase: random(0, Math.PI * 2),
        tint: pick(GLOW_TINTS),
      }))
    }

    const drawStars = () => {
      for (const star of stars) {
        const twinkle =
          0.55 + 0.45 * Math.sin(elapsed * star.twinkleSpeed + star.phase)
        const alpha = star.baseAlpha * twinkle

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 246, 240, ${alpha.toFixed(3)})`
        ctx.fill()

        // Only the largest stars earn a halo — keeps the fill rate sane.
        if (star.radius > 1.15) {
          const halo = ctx.createRadialGradient(
            star.x,
            star.y,
            0,
            star.x,
            star.y,
            star.radius * 6,
          )
          halo.addColorStop(0, `rgba(255, 246, 240, ${(alpha * 0.5).toFixed(3)})`)
          halo.addColorStop(1, 'rgba(255, 246, 240, 0)')
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.radius * 6, 0, Math.PI * 2)
          ctx.fillStyle = halo
          ctx.fill()
        }
      }
    }

    const drawMotes = () => {
      for (const mote of motes) {
        const breathe = 0.7 + 0.3 * Math.sin(elapsed * 0.6 + mote.phase)
        const [r, g, b] = mote.tint
        const gradient = ctx.createRadialGradient(
          mote.x,
          mote.y,
          0,
          mote.x,
          mote.y,
          mote.radius,
        )
        gradient.addColorStop(
          0,
          `rgba(${r}, ${g}, ${b}, ${(mote.alpha * breathe).toFixed(3)})`,
        )
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)

        ctx.beginPath()
        ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      }
    }

    const step = (delta) => {
      for (const star of stars) {
        star.y -= star.drift * delta
        if (star.y < -4) {
          star.y = height + 4
          star.x = Math.random() * width
        }
      }

      for (const mote of motes) {
        mote.y -= mote.speedY * (delta / 16)
        mote.x += mote.speedX * (delta / 16)
        if (mote.y + mote.radius < 0) {
          mote.y = height + mote.radius
          mote.x = Math.random() * width
        }
        if (mote.x < -mote.radius) mote.x = width + mote.radius
        if (mote.x > width + mote.radius) mote.x = -mote.radius
      }
    }

    let lastTime = performance.now()

    const render = (now) => {
      const delta = Math.min(now - lastTime, 48) // clamp after tab-switches
      lastTime = now
      elapsed += delta / 1000

      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      drawMotes()
      drawStars()
      ctx.globalCompositeOperation = 'source-over'

      step(delta)
      frameId = requestAnimationFrame(render)
    }

    build()

    if (reducedMotion) {
      // One static frame — the sky is still pretty, just not moving.
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      drawMotes()
      drawStars()
      ctx.globalCompositeOperation = 'source-over'
    } else {
      frameId = requestAnimationFrame(render)
    }

    // Ignore the mobile-browser resize storm from URL-bar show/hide.
    let resizeTimer
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(build, 220)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frameId)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [reducedMotion])

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink"
      aria-hidden="true"
    >
      {/* Deep vertical wash — lighter at the top, like a horizon after dusk. */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#150f2b_0%,#0b0916_45%,#07070f_100%)]" />

      {/* Slow-drifting gradient blobs */}
      <div className="absolute -top-40 -left-32 size-[34rem] rounded-full bg-deep-pink/16 blur-[120px] animate-float-soft" />
      <div
        className="absolute top-1/3 -right-40 size-[38rem] rounded-full bg-soft-purple/16 blur-[130px] animate-float-soft"
        style={{ animationDelay: '-2.5s', animationDuration: '9s' }}
      />
      <div
        className="absolute -bottom-48 left-1/4 size-[32rem] rounded-full bg-lavender/12 blur-[120px] animate-float-soft"
        style={{ animationDelay: '-5s', animationDuration: '11s' }}
      />
      <div
        className="absolute top-2/3 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-rose-gold/10 blur-[110px] animate-float-soft"
        style={{ animationDelay: '-7s', animationDuration: '13s' }}
      />

      {/* Moon and its halo */}
      <div className="absolute top-[8%] right-[10%] md:top-[10%] md:right-[14%]">
        <div className="absolute -inset-24 rounded-full bg-warm-white/8 blur-[70px] animate-pulse-glow" />
        <div className="absolute -inset-10 rounded-full bg-rose-gold/12 blur-3xl" />
        <div className="relative size-16 rounded-full bg-[radial-gradient(circle_at_32%_30%,#fffaf5,#f3ddd0_55%,#d9b7a6)] shadow-[0_0_60px_rgba(255,246,240,0.45)] md:size-24" />
      </div>

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Vignette to keep text legible over the busiest areas */}
      <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_50%,transparent_45%,rgba(7,7,15,0.55)_100%)]" />
    </div>
  )
}
