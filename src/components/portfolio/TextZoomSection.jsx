import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * TextZoomSection — sticky scroll transition.
 * Giant font-black title scales from the center until the viewport
 * passes through a letter; the next section fades in behind it.
 */
export default function TextZoomSection({
  text = 'ENGINEERING',
  children,
}) {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Grows until the screen travels through the letter (center focus)
  const scale = useTransform(scrollYProgress, [0, 0.9], [1, 140])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6, 0.88], [1, 1, 0])

  // Next section: 0 → 1 as type blows past the edges
  const nextOpacity = useTransform(scrollYProgress, [0.28, 0.55, 0.8], [0, 0.65, 1])
  const nextScale = useTransform(scrollYProgress, [0.3, 0.85], [0.92, 1])
  const nextBlur = useTransform(scrollYProgress, [0.3, 0.7], [20, 0])
  const nextFilter = useTransform(nextBlur, (b) => `blur(${b}px)`)

  // Absolute black veil lifts to hand off to the next content
  const veilOpacity = useTransform(scrollYProgress, [0.32, 0.72], [1, 0])
  const vignetteOpacity = useTransform(scrollYProgress, [0, 0.25, 0.55], [0.4, 0.2, 0])

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] bg-black"
      aria-label="Text zoom transition"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Next portfolio content — behind the zooming type */}
        <motion.div
          className="absolute inset-0 z-0 overflow-hidden will-change-transform"
          style={{
            opacity: nextOpacity,
            scale: nextScale,
            filter: nextFilter,
          }}
        >
          {children}
        </motion.div>

        {/* Absolute black background veil */}
        <motion.div
          className="absolute inset-0 z-10 bg-black pointer-events-none"
          style={{ opacity: veilOpacity }}
        />

        {/* Center vignette — reinforces “entering the letter” */}
        <motion.div
          className="absolute inset-0 z-[15] pointer-events-none"
          style={{
            opacity: vignetteOpacity,
            background:
              'radial-gradient(ellipse at center, transparent 18%, rgba(0,0,0,0.7) 100%)',
          }}
        />

        {/* Giant centered title — infinite scale from center */}
        <motion.div
          className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none will-change-transform"
          style={{
            scale,
            opacity: textOpacity,
            transformOrigin: '50% 50%',
          }}
        >
          <h2
            className="font-black text-center leading-none tracking-tighter whitespace-nowrap select-none text-[#FF4D00]"
            style={{
              fontSize: 'clamp(4.5rem, 20vw, 16rem)',
              textShadow: '0 0 60px rgba(255,77,0,0.35)',
            }}
          >
            {text}
          </h2>
        </motion.div>
      </div>
    </section>
  )
}
