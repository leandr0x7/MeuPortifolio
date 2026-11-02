import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="concrete-texture relative overflow-hidden min-h-[100dvh] w-full flex flex-col">
      <div className="absolute inset-0 blueprint-grid pointer-events-none" style={{ opacity: 0.3 }} />

      <div className="relative z-10 flex justify-between items-center px-6 md:px-12 py-4 border-b border-white/5 mt-11">
        <span className="font-mono-tech text-[10px] text-white/20">SECTION_04 / MONOLITHIC_CLOSURE</span>
        <span className="font-mono-tech text-[10px] text-white/20">END_OF_BLUEPRINT</span>
      </div>

      <div className="relative z-10 px-6 md:px-12 pt-12 md:pt-16 pb-8 max-w-[1400px] mx-auto flex-1 flex flex-col justify-center">
        <motion.div
          className="font-mono-tech text-[10px] text-[#FF4D00]/60 mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ── READY_TO_EXECUTE
        </motion.div>

        <motion.h2
          className="font-display font-medium tracking-tighter text-[18vw] md:text-[15vw] leading-[0.85]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block text-white">LET&apos;S</span>
          <span className="block text-[#FF4D00] text-glow-orange">BUILD.</span>
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-8">
          <div className="md:col-span-2">
            <div className="font-mono-tech text-[10px] text-white/20 mb-4">DIRECT_LINE</div>
            <a href="mailto:leandro.dev.web1@gmail.com" className="flex items-center gap-2 group w-fit">
              <span className="font-display font-medium text-xl md:text-2xl text-white group-hover:text-[#FF4D00] transition-colors">
                leandro.dev.web1@gmail.com
              </span>
              <ArrowUpRight
                size={20}
                className="text-white/30 group-hover:text-[#FF4D00] transition-all group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
            <p className="font-mono-tech text-[10px] text-white/20 mt-3 max-w-xs leading-5">
              Disponível para projetos de alto impacto, colaborações estratégicas e posições que exijam excelência
              técnica.
            </p>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] text-white/20 mb-4">CHANNELS</div>
            <div className="flex flex-col gap-2">
              {[
                { label: 'EMAIL', href: 'mailto:leandro.dev.web1@gmail.com' },
                { label: 'INSTAGRAM', href: 'https://www.instagram.com/leandro.2x7' },
                { label: 'WHATSAPP', href: 'https://wa.me/5581991436201' },
              ].map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="font-mono-tech text-[10px] border border-white/10 px-4 py-2.5 text-white/40 hover:border-[#FF4D00]/50 hover:text-[#FF4D00] transition-all duration-300 flex items-center justify-between"
                >
                  {channel.label}
                  <ArrowUpRight size={10} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-10">
          <motion.a
            href="mailto:leandro.dev.web1@gmail.com"
            className="flex items-center gap-2 font-mono-tech text-[11px] px-6 py-4 font-medium bg-[#FF4D00] text-[#050505] hover:bg-white transition-colors duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            INITIATE_PROJECT
            <ArrowUpRight size={14} />
          </motion.a>
        </div>

        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between gap-2">
          <span className="font-mono-tech text-[9px] text-white/20">
            © 2026 LEANDRO 2X7 — ALL RIGHTS RESERVED
          </span>
          <span className="font-mono-tech text-[9px] text-white/20">BUILT WITH PRECISION ● SP / BR</span>
        </div>
      </div>
    </footer>
  )
}
