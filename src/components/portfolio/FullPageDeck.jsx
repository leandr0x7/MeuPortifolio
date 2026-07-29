import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const DeckContext = createContext(null)

export function useDeck() {
  return useContext(DeckContext)
}

const EASE = [0.22, 1, 0.36, 1]

/** Varied cinematic exit / enter presets */
const TRANSITIONS = {
  slideUp: {
    initial: (dir) => ({ y: dir > 0 ? '100%' : '-100%', opacity: 1 }),
    animate: { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: (dir) => ({ y: dir > 0 ? '-100%' : '100%', opacity: 1 }),
  },
  slideLeft: {
    initial: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 1 }),
    animate: { x: 0, opacity: 1, scale: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-35%' : '35%', opacity: 0.4, scale: 0.92 }),
  },
  shrink: {
    initial: { opacity: 0, scale: 1.15, filter: 'blur(12px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 0.55, filter: 'blur(8px)' },
  },
  textZoom: {
    initial: { opacity: 0, scale: 1.08 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 2.4, filter: 'blur(6px)' },
  },
  wipe: {
    initial: (dir) => ({
      clipPath: dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)',
      opacity: 1,
    }),
    animate: { clipPath: 'inset(0% 0 0 0)', opacity: 1 },
    exit: (dir) => ({
      clipPath: dir > 0 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)',
      opacity: 1,
    }),
  },
}

function ZoomMaskOverlay({ active, text = 'ENGINEERING' }) {
  if (!active) return null
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.span
        className="font-black text-[#FF4D00] leading-none tracking-tighter whitespace-nowrap select-none"
        style={{ fontSize: 'clamp(4rem, 18vw, 14rem)', textShadow: '0 0 50px rgba(255,77,0,0.4)' }}
        initial={{ scale: 0.6, opacity: 0.8 }}
        animate={{ scale: 18, opacity: 0 }}
        transition={{ duration: 1.05, ease: EASE }}
      >
        {text}
      </motion.span>
    </motion.div>
  )
}

/**
 * FullPageDeck — immersive slide deck.
 * Blocks native page scroll; each wheel/swipe unlocks the next 100vh screen.
 */
export default function FullPageDeck({ sections, onIndexChange, initialIndex = 0, children }) {
  const [index, setIndex] = useState(initialIndex)
  const [direction, setDirection] = useState(1)
  const [animating, setAnimating] = useState(false)
  const [zoomBurst, setZoomBurst] = useState(false)
  const lockRef = useRef(false)
  const touchY = useRef(0)
  const slideScrollRef = useRef(null)
  const wheelLockUntil = useRef(0)

  const total = sections.length
  const current = sections[index]
  const transitionKey = current?.transition ?? 'slideUp'
  const variants = TRANSITIONS[transitionKey] ?? TRANSITIONS.slideUp

  const goTo = useCallback(
    (next, dir) => {
      if (lockRef.current) return
      if (next < 0 || next >= total) return
      if (next === index) return

      lockRef.current = true
      wheelLockUntil.current = performance.now() + 1200
      setAnimating(true)
      setDirection(dir ?? (next > index ? 1 : -1))

      const leaving = sections[index]
      if (leaving?.transition === 'textZoom' && next > index) {
        setZoomBurst(true)
        window.setTimeout(() => setZoomBurst(false), 1100)
      }

      setIndex(next)
      onIndexChange?.(next, sections[next])

      window.setTimeout(() => {
        lockRef.current = false
        setAnimating(false)
      }, 1100)
    },
    [index, total, sections, onIndexChange]
  )

  const goNext = useCallback(() => goTo(index + 1, 1), [goTo, index])
  const goPrev = useCallback(() => goTo(index - 1, -1), [goTo, index])

  const canBubbleFromInnerScroll = useCallback(
    (deltaY) => {
      const el = slideScrollRef.current
      if (!el) return true
      const { scrollTop, scrollHeight, clientHeight } = el
      const max = scrollHeight - clientHeight
      if (max <= 2) return true
      if (deltaY > 0 && scrollTop >= max - 2) return true
      if (deltaY < 0 && scrollTop <= 2) return true
      return false
    },
    []
  )

  useEffect(() => {
    const prevHtml = document.documentElement.style.overflow
    const prevBody = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [])

  useEffect(() => {
    const onWheel = (e) => {
      if (performance.now() < wheelLockUntil.current) {
        e.preventDefault()
        return
      }
      if (Math.abs(e.deltaY) < 12) return

      if (!canBubbleFromInnerScroll(e.deltaY)) {
        return
      }

      e.preventDefault()
      if (lockRef.current) return

      if (e.deltaY > 0) goNext()
      else goPrev()
    }

    const onKey = (e) => {
      if (['ArrowDown', 'PageDown', ' ', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
        goNext()
      }
      if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) {
        e.preventDefault()
        goPrev()
      }
    }

    const onTouchStart = (e) => {
      touchY.current = e.touches[0].clientY
    }
    const onTouchEnd = (e) => {
      const dy = touchY.current - e.changedTouches[0].clientY
      if (Math.abs(dy) < 60) return
      if (!canBubbleFromInnerScroll(dy)) return
      if (dy > 0) goNext()
      else goPrev()
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [goNext, goPrev, canBubbleFromInnerScroll])

  // Reset inner scroll when slide changes
  useEffect(() => {
    if (slideScrollRef.current) slideScrollRef.current.scrollTop = 0
  }, [index])

  const ctx = useMemo(
    () => ({ index, total, goTo, goNext, goPrev, animating, currentId: current?.id }),
    [index, total, goTo, goNext, goPrev, animating, current]
  )

  return (
    <DeckContext.Provider value={ctx}>
      {children}
      <div className="fixed inset-0 h-[100dvh] w-screen overflow-hidden bg-[#050505]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={current.id}
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.95, ease: EASE }}
            className="absolute inset-0 h-[100dvh] w-screen overflow-hidden bg-[#050505]"
            aria-label={current?.label}
          >
            <div
              ref={slideScrollRef}
              data-slide-scroll
              className="h-full w-full overflow-y-auto overflow-x-hidden overscroll-contain"
            >
              <div className="min-h-full w-full">{current?.render?.()}</div>
            </div>
          </motion.section>
        </AnimatePresence>

        <AnimatePresence>{zoomBurst && <ZoomMaskOverlay active text="ENGINEERING" />}</AnimatePresence>

        {/* Progress rail */}
        <div className="pointer-events-none fixed right-5 top-1/2 z-[70] hidden -translate-y-1/2 md:flex md:flex-col gap-2">
          {sections.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="pointer-events-auto h-2 w-2 border border-white/25 transition-colors duration-300"
              style={{
                background: i === index ? '#FF4D00' : 'transparent',
                borderColor: i === index ? '#FF4D00' : 'rgba(255,255,255,0.25)',
              }}
              onClick={() => goTo(i)}
              aria-label={s.label}
            />
          ))}
        </div>

        <div className="pointer-events-none fixed bottom-6 left-6 z-[70] font-mono-tech text-[10px] text-white/30">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          <span className="ml-3 text-white/15">SNAP_DECK</span>
        </div>
      </div>
    </DeckContext.Provider>
  )
}
