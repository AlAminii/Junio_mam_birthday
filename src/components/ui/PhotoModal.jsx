import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineXMark, HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2'
import { SILK } from '../../lib/motion'

/**
 * Fullscreen photo viewer. Handles Escape, arrow-key navigation, and locks
 * body scroll while open.
 */
export default function PhotoModal({ photos, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null
  const photo = isOpen ? photos[activeIndex] : null

  const goNext = useCallback(
    () => onNavigate((activeIndex + 1) % photos.length),
    [activeIndex, onNavigate, photos.length],
  )
  const goPrev = useCallback(
    () => onNavigate((activeIndex - 1 + photos.length) % photos.length),
    [activeIndex, onNavigate, photos.length],
  )

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') goNext()
      if (event.key === 'ArrowLeft') goPrev()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose, goNext, goPrev])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10"
        >
          <div className="absolute inset-0 bg-ink/88 backdrop-blur-2xl" />

          {/* Close */}
          <motion.button
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ delay: 0.15 }}
            className="glass absolute top-5 right-5 z-20 grid size-11 cursor-pointer place-items-center rounded-full text-lg text-warm-white transition-colors hover:bg-deep-pink/25 md:top-8 md:right-8"
          >
            <HiOutlineXMark />
          </motion.button>

          {/* Prev / Next */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              goPrev()
            }}
            aria-label="Previous photo"
            className="glass absolute left-3 z-20 grid size-11 cursor-pointer place-items-center rounded-full text-lg text-warm-white transition-colors hover:bg-deep-pink/25 md:left-8 md:size-14"
          >
            <HiOutlineChevronLeft />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              goNext()
            }}
            aria-label="Next photo"
            className="glass absolute right-3 z-20 grid size-11 cursor-pointer place-items-center rounded-full text-lg text-warm-white transition-colors hover:bg-deep-pink/25 md:right-8 md:size-14"
          >
            <HiOutlineChevronRight />
          </button>

          {/* Frame */}
          <motion.figure
            key={activeIndex}
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.88, y: 34 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.6, ease: SILK }}
            className="relative z-10 flex max-h-full w-full max-w-3xl flex-col items-center"
          >
            <div className="relative w-full overflow-hidden rounded-[1.75rem] p-px">
              <span className="absolute inset-0 animate-gradient-pan rounded-[1.75rem] bg-[linear-gradient(130deg,#e8b4a0,#ff2d78,#a855f7,#c9b6ff)] bg-[length:220%_auto]" />
              <div className="glass-deep relative overflow-hidden rounded-[1.7rem]">
                {photo.failed ? (
                  <div
                    className="grid aspect-4/3 w-full place-items-center"
                    style={{
                      backgroundImage: `linear-gradient(150deg, ${photo.from}, ${photo.to})`,
                    }}
                  >
                    <div className="flex flex-col items-center gap-4 px-8 text-center">
                      <span className="text-7xl">{photo.emoji}</span>
                      <span className="font-script text-4xl text-warm-white">
                        {photo.title}
                      </span>
                      <span className="font-sans text-[0.6rem] tracking-[0.3em] text-warm-white/60 uppercase">
                        Add your photo at public{photo.src}
                      </span>
                    </div>
                  </div>
                ) : (
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="max-h-[70svh] w-full object-contain"
                  />
                )}
              </div>
            </div>

            <figcaption className="mt-6 text-center">
              <p className="font-script text-3xl text-rose-gold-lift md:text-4xl">
                {photo.title}
              </p>
              <p className="mt-1.5 font-serif text-base text-warm-white/60 italic md:text-lg">
                {photo.caption}
              </p>
              <p className="mt-4 font-sans text-[0.6rem] tracking-[0.32em] text-warm-white/35 uppercase">
                {activeIndex + 1} / {photos.length}
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
