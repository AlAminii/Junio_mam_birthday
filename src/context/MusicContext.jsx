import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

const MusicContext = createContext(null)

const BASE_VOLUME = 0.45
const FINALE_VOLUME = 0.8
const FADE_STEP_MS = 60

/**
 * Owns the single <audio> element so both the floating player and the finale
 * can drive it. Playback always starts from a user gesture — browsers block
 * autoplay, and a surprise site that silently fails to load audio is worse
 * than one that waits to be asked.
 */
export function MusicProvider({ children, src = "/music/music.mp3.mpeg" }) {
  const audioRef = useRef(null)
  const fadeRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)

  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = BASE_VOLUME
    audioRef.current = audio

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onError = () => {
      setIsAvailable(false)
      setIsPlaying(false)
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)

    return () => {
      clearInterval(fadeRef.current)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.pause()
      audioRef.current = null
    }
  }, [src])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return false
    try {
      await audio.play()
      return true
    } catch {
      // Blocked autoplay or a missing file — leave the UI in its paused state.
      return false
    }
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const toggle = useCallback(() => {
    if (audioRef.current?.paused === false) pause()
    else play()
  }, [pause, play])

  /** Eases the volume up for the finale rather than jumping it. */
  const swellVolume = useCallback((target = FINALE_VOLUME, duration = 2600) => {
    const audio = audioRef.current
    if (!audio) return

    clearInterval(fadeRef.current)
    const start = audio.volume
    const steps = Math.max(Math.round(duration / FADE_STEP_MS), 1)
    let step = 0

    fadeRef.current = setInterval(() => {
      step += 1
      const ratio = Math.min(step / steps, 1)
      const next = start + (target - start) * ratio
      audio.volume = Math.min(Math.max(next, 0), 1)
      if (ratio >= 1) clearInterval(fadeRef.current)
    }, FADE_STEP_MS)
  }, [])

  const value = useMemo(
    () => ({ isPlaying, isAvailable, play, pause, toggle, swellVolume }),
    [isPlaying, isAvailable, play, pause, toggle, swellVolume],
  )

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (!context) throw new Error('useMusic must be used inside a MusicProvider')
  return context
}
