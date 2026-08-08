import { useCallback, useState } from 'react'
import SectionTitle from './ui/SectionTitle'
import TiltCard from './ui/TiltCard'
import PhotoModal from './ui/PhotoModal'

/**
 * Drop real images at public/images/photo1.jpg … photo4.jpg and they appear
 * automatically. Until then each card renders its gradient stand-in.
 */
const PHOTOS = [
  {
    src: 'https://i.ibb.co.com/pvqg10QD/mam1.jpg',
    title: 'The First Smile',
    caption: 'Where everything quietly began.',
    emoji: '🌸',
    from: '#3d1030',
    to: '#8a2352',
  },
  {
    src: 'https://i.ibb.co.com/RGK52yZM/mam2.jpg',
    title: 'Golden Hours',
    caption: 'Sunlight never suited anyone better.',
    emoji: '🌅',
    from: '#42162a',
    to: '#b3624a',
  },
  {
    src: 'https://i.ibb.co.com/rGp5Kk1B/mam3.jpg',
    title: 'Us, Laughing',
    caption: 'My favourite sound in the world.',
    emoji: '💫',
    from: '#241348',
    to: '#7040b8',
  },
  {
    src: 'https://i.ibb.co.com/chtpWDJD/mam4.jpg',
    title: 'Always You',
    caption: 'Every version of you, endlessly.',
    emoji: '🤍',
    from: '#160f33',
    to: '#4a3a8f',
  },
]

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const [failedSrcs, setFailedSrcs] = useState({})

  const markFailed = useCallback((src) => {
    setFailedSrcs((current) => ({ ...current, [src]: true }))
  }, [])

  const photos = PHOTOS.map((photo) => ({
    ...photo,
    failed: Boolean(failedSrcs[photo.src]),
  }))

  return (
    <section id="gallery" className="section-shell">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Moments"
          title="Our Little Gallery"
          subtitle="A few frames from a story I never want to end."
        />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {photos.map((photo, index) => (
            <TiltCard
              key={photo.src}
              photo={photo}
              index={index}
              failed={photo.failed}
              onError={() => markFailed(photo.src)}
              onOpen={setActiveIndex}
            />
          ))}
        </div>

        <p className="mt-10 text-center font-serif text-base text-warm-white/40 italic">
          Tap any photo to see it full screen.
        </p>
      </div>

      <PhotoModal
        photos={photos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}
