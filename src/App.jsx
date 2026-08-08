import { useCallback, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import LoadingScreen from './components/LoadingScreen'
import NightSky from './components/NightSky'
import FloatingHearts from './components/FloatingHearts'
import MusicPlayer from './components/MusicPlayer'
import Hero from './components/Hero'
import BirthdayCountdown from './components/BirthdayCountdown'
import LoveStory from './components/LoveStory'
import Gallery from './components/Gallery'
import Reasons from './components/Reasons'
import LoveLetter from './components/LoveLetter'
import Cake from './components/Cake'
import Gift from './components/Gift'
import Counters from './components/Counters'
import InteractiveHeart from './components/InteractiveHeart'
import FinalSection from './components/FinalSection'
import GrandFinale from './components/GrandFinale'
import ScrollProgress from './components/ScrollProgress'
import { MusicProvider, useMusic } from './context/MusicContext'

function Experience() {
  const [isLoading, setIsLoading] = useState(true)
  const [gateOpen, setGateOpen] = useState(false)
  const storyRef = useRef(null)
  const { play } = useMusic()

  const handleLoaded = useCallback(() => {
    setIsLoading(false)
  }, [])

  // Opening the gate is the first real user gesture, so it unlocks audio.
  const handleEnter = useCallback(() => {
    setGateOpen(true)
    document.body.dataset.locked = 'false'
    play()
  }, [play])

  const handleOpenHeart = useCallback(() => {
    play()
    storyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [play])

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onDone={handleLoaded} />}
      </AnimatePresence>

      <NightSky />
      <FloatingHearts count={14} />
      {gateOpen && <ScrollProgress />}

      <AnimatePresence>
        {!isLoading && !gateOpen && <BirthdayCountdown onEnter={handleEnter} />}
      </AnimatePresence>

      <main className="relative z-10">
        <Hero onOpenHeart={handleOpenHeart} />
        <div ref={storyRef}>
          <LoveStory />
        </div>
        <Gallery />
        <Reasons />
        <LoveLetter />
        <Cake />
        <Gift />
        <Counters />
        <InteractiveHeart />
        <FinalSection />
        <GrandFinale />
      </main>

      <MusicPlayer />
    </>
  )
}

export default function App() {
  return (
    <MusicProvider>
      <Experience />
    </MusicProvider>
  )
}
