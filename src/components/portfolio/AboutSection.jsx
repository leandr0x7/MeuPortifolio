import { motion } from 'framer-motion'
import { FadeUp } from './animations'

const LINES = ['Desenho.', 'Desenvolvo.', 'Coloco no ar.']

export default function AboutSection() {
  return (
    <section id="sobre" className="px-6 py-16">
      <div className="mx-auto max-w-[1200px] rounded-[20px] border border-line-soft p-6 md:p-12">
        <div className="mb-10 grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            {LINES.map((line, i) => (
              <motion.p
                key={line}
                className="heading-tight text-[clamp(30px,4vw,38px)] text-white"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {line}
              </motion.p>
            ))}
          </div>
          <FadeUp delay={0.3}>
            <p className="font-mono-tech mb-3 text-xs text-white/35">SOBRE — LEANDRO</p>
            <p className="max-w-[420px] text-base leading-relaxed text-white/55">
              Engenheiro de software e web developer em Pernambuco. Cuido do projeto inteiro: da
              direção visual à arquitetura do código, do primeiro wireframe ao
              deploy. Cada interface responde ao usuário — nada aqui é estático.
            </p>
          </FadeUp>
        </div>

        <FadeUp delay={0.15}>
          <div className="overflow-hidden rounded-xl">
            <img
              src="/portrait.png"
              alt="Retrato de Leandro em preto e branco"
              className="h-[360px] w-full object-cover object-center grayscale md:h-[480px]"
            />
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
