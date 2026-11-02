import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, animate } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/*
 * Carrossel no estilo da referência (drukarov.com): trilha arrastável com
 * snap por slide, setas de navegação e autoplay discreto que pausa quando
 * o usuário interage ou tira o mouse/foco da área.
 */
const EASE = [0.22, 1, 0.36, 1]
const AUTOPLAY_MS = 4500

export default function Carousel({ images, title, fit = 'object-cover' }) {
  const viewportRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const x = useMotionValue(0)

  const count = images.length
  const maxIndex = count - 1

  /* largura de um slide (78% do viewport do carrossel + gap) */
  useEffect(() => {
    const measure = () => {
      const el = viewportRef.current
      if (!el) return
      const slide = el.querySelector('[data-slide]')
      if (slide) setStep(slide.offsetWidth + 16)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const goTo = useCallback(
    (next) => {
      const clamped = Math.max(0, Math.min(maxIndex, next))
      setIndex(clamped)
      animate(x, -clamped * step, { duration: 0.7, ease: EASE })
    },
    [maxIndex, step, x],
  )

  /* autoplay em loop, pausado durante interação */
  useEffect(() => {
    if (paused || step === 0) return undefined
    const id = setInterval(() => {
      setIndex((current) => {
        const next = current >= maxIndex ? 0 : current + 1
        animate(x, -next * step, { duration: 0.7, ease: EASE })
        return next
      })
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, step, maxIndex, x])

  const onDragEnd = (_, info) => {
    const projected = -x.get() + -info.velocity.x * 0.2
    goTo(Math.round(projected / step))
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div ref={viewportRef} className="overflow-hidden">
        <motion.div
          className="flex cursor-grab gap-4 active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -maxIndex * step, right: 0 }}
          dragElastic={0.06}
          onDragStart={() => setPaused(true)}
          onDragEnd={onDragEnd}
        >
          {images.map((src, i) => (
            <div
              key={src}
              data-slide
              className="w-[86%] shrink-0 overflow-hidden rounded-lg md:w-[72%]"
            >
              <img
                src={src}
                alt={`${title} — tela ${i + 1}`}
                loading="lazy"
                draggable={false}
                className={`pointer-events-none aspect-video w-full ${fit}`}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* controles: setas + indicador de posição */}
      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Slide anterior"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-ink transition-colors hover:border-white/50 disabled:opacity-30 disabled:hover:border-white/15"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Próximo slide"
            onClick={() => goTo(index + 1)}
            disabled={index === maxIndex}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-ink transition-colors hover:border-white/50 disabled:opacity-30 disabled:hover:border-white/15"
          >
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Ir para o slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? 'w-8 bg-ink' : 'w-1.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
