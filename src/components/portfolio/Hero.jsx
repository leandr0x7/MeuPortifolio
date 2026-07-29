import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useDeck } from './FullPageDeck'

export default function Hero() {
  const deck = useDeck()
  const [tick, setTick] = useState(0)

  // Subtle idle parallax without page scroll
  useEffect(() => {
    let raf
    let t0 = performance.now()
    const loop = (t) => {
      setTick((t - t0) / 1000)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const gridY = Math.sin(tick * 0.15) * 8
  const portraitY = Math.sin(tick * 0.12) * 6

  return (
    <section
      id="hero"
      className="relative h-[100dvh] w-full overflow-hidden bg-[#050505]"
    >
      <div
        className="absolute inset-0 blueprint-grid-fine pointer-events-none"
        style={{ transform: `translateY(${gridY}px)` }}
      />

      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(ellipse at center, transparent 0%, #050505 85%)' }}
      />

      <div
        className="absolute inset-0 z-[2] flex justify-end items-end md:justify-center"
        style={{ transform: `translateY(${portraitY}px)` }}
      >
        <img
          src="/portrait.png"
          alt="Portrait"
          className="h-[85%] md:h-full w-auto max-w-[90%] md:max-w-[55%] object-cover object-top select-none"
          style={{
            mixBlendMode: 'luminosity',
            opacity: 0.85,
            maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          }}
          draggable={false}
        />
      </div>

      <div
        className="absolute inset-y-0 left-0 w-1/2 z-[3] pointer-events-none"
        style={{ background: 'linear-gradient(to right, #050505 0%, #050505 20%, transparent 100%)' }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/4 z-[3] pointer-events-none"
        style={{ background: 'linear-gradient(to left, rgba(5,5,5,0.4) 0%, transparent 100%)' }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-2/5 z-[3] pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050505 0%, transparent 100%)' }}
      />

      <div
        className="scan-line z-[4]"
        style={{ background: '#FF4D00', boxShadow: '0 0 12px 2px rgba(255,77,0,0.3)' }}
      />

      {[
        'top-[72px] left-6 border-t-[1.5px] border-l-[1.5px]',
        'top-[72px] right-6 border-t-[1.5px] border-r-[1.5px]',
        'bottom-6 left-6 border-b-[1.5px] border-l-[1.5px]',
        'bottom-6 right-6 border-b-[1.5px] border-r-[1.5px]',
      ].map((cls, i) => (
        <div key={i} className={`absolute w-6 h-6 border-[#FF4D00] z-[5] pointer-events-none ${cls}`} />
      ))}

      <div className="absolute inset-y-0 left-1/3 w-px bg-white/5 z-[4] pointer-events-none" />
      <div className="absolute inset-y-0 left-2/3 w-px bg-white/5 z-[4] pointer-events-none" />

      <div className="absolute top-16 left-0 right-0 flex justify-between items-start px-6 md:px-12 pt-6 z-10">
        <motion.div
          className="flex flex-col gap-1"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-[#FF4D00] pulse-dot" />
            <span className="font-mono-tech text-[10px] text-[#FF4D00]/70">STATUS: ACTIVE</span>
          </div>
          <span className="font-mono-tech text-[10px] text-white/30">ROLE: SOFTWARE_ENGINEER</span>
          <span className="font-mono-tech text-[10px] text-white/30">STACK: REACT / NODE / DESIGN_SYSTEMS</span>
        </motion.div>

        <div className="hidden md:flex flex-col items-end gap-1">
          <span className="font-mono-tech text-[10px] text-white/20">SECTION_00</span>
          <span className="font-mono-tech text-[10px] text-white/20">HERO_FUSION</span>
          <span className="font-mono-tech text-[10px] text-white/20">DECK_MODE</span>
        </div>
      </div>

      <motion.div
        className="absolute bottom-24 md:bottom-28 left-0 right-0 px-6 md:px-12 z-10"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="font-display font-medium tracking-tighter text-[14vw] md:text-[9vw] lg:text-[8vw] leading-[0.88]">
          <span className="block text-white">DESIGN &amp;</span>
          <span className="block text-[#FF4D00] text-glow-orange">ENGINEERING</span>
        </h1>

        <p className="mt-5 md:mt-6 text-sm md:text-base text-white/40 max-w-md font-body leading-relaxed">
          Arquitetura de software como forma de arte. Interfaces que comunicam
          intenção estrutural. Sistemas que escalam com elegância matemática.
        </p>

        <button
          type="button"
          onClick={() => deck?.goNext()}
          className="mt-8 flex items-center gap-4 group cursor-pointer"
        >
          <div className="h-px w-12 bg-white/10 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[#FF4D00] w-[40%] group-hover:w-full transition-all duration-500"
              style={{ animation: 'progress-pulse 2s ease-in-out infinite' }}
            />
          </div>
          <span className="font-mono-tech text-[10px] text-white/30 group-hover:text-[#FF4D00] transition-colors">
            SCROLL_TO_UNLOCK
          </span>
        </button>
      </motion.div>

      <div className="absolute bottom-8 right-8 z-10">
        <span className="font-mono-tech text-[10px] text-white/20">01 / 06</span>
      </div>
    </section>
  )
}
