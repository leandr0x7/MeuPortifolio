import { motion } from 'framer-motion'
import { LampContainer } from '@/components/ui/lamp'

export default function LampSection() {
  return (
    <section id="lab" className="relative min-h-[100dvh] w-full">
      <LampContainer className="bg-[#050505] min-h-[100dvh]">
        <div className="flex flex-col items-center text-center max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease: 'easeInOut' }}
            className="font-mono-tech text-[10px] text-cyan-400/70 mb-4 tracking-widest"
          >
            ── SECTION_02 / THE_LIGHT_LAB
          </motion.span>

          <motion.h2
            initial={{ opacity: 0.5, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: 'easeInOut',
            }}
            className="mt-2 bg-gradient-to-br from-slate-200 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl font-display"
          >
            Precision light.
            <br />
            Structural glow.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: 'easeInOut' }}
            className="mt-4 font-mono-tech text-[11px] text-white/35 max-w-md leading-relaxed"
          >
            Onde design e engenharia convergem — sistemas iluminados por intenção,
            não por decoração.
          </motion.p>
        </div>
      </LampContainer>
    </section>
  )
}
