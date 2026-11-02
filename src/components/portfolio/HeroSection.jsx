import { motion } from 'framer-motion'
import { BlurInHeading, FadeUp } from './animations'

export default function HeroSection() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        <BlurInHeading
          as="h1"
          text="Design que"
          className="heading-tight text-[clamp(56px,11vw,150px)] leading-[0.95] text-white"
        />
        <h1 className="heading-tight text-[clamp(56px,11vw,150px)] leading-[1.05] text-white">
          <motion.span
            className="serif-accent inline-block"
            initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            respira
          </motion.span>
        </h1>

        <FadeUp delay={0.55} className="mt-8 max-w-[440px]">
          <p className="text-lg leading-relaxed text-white/60">
            Sites e produtos digitais que você sente ao navegar — desenhados e
            programados de ponta a ponta.
          </p>
        </FadeUp>

        <FadeUp delay={0.7} className="mt-10 flex items-center gap-3">
          <a href="#projetos" className="btn-pill-light !px-6 !py-3 !text-sm">
            Ver projetos
          </a>
          <a href="mailto:leandro.dev.web1@gmail.com" className="btn-pill-dark !px-6 !py-3 !text-sm">
            Fale comigo
          </a>
        </FadeUp>

        <FadeUp delay={0.85} className="mt-12">
          <p className="font-mono-tech text-xs text-white/35">
            por Leandro 2x7 — Engenheiro de Software & Web Developer · Pernambuco, BR
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
