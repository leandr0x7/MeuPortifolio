import { motion } from 'framer-motion'

/*
 * Hero fiel à referência: headline grande à esquerda sobre fundo transparente.
 * O retrato NÃO vive aqui — ele é renderizado uma única vez pela PortraitLayer
 * (fixed, atrás de tudo), então ao rolar apenas o texto sobe e sai da tela.
 */
const LINES = [
  [{ t: 'Olá! Eu sou', grey: true }],
  [{ t: 'um engenheiro' }],
  [{ t: 'de software ' }, { t: 'com', grey: true }],
  [{ t: 'UI impecável', grey: true }],
  [{ t: 'e visão sólida', grey: true }],
  [{ t: 'de produto.', grey: true }],
]

export default function HeroSimple() {
  return (
    <section id="start" className="relative z-10 h-screen min-h-[620px] overflow-hidden">
      {/* Headline — lado esquerdo; o retrato fixo (PortraitLayer) aparece atrás */}
      <div className="relative z-10 flex h-full items-center px-6 md:px-[7vw]">
        <h1
          className="font-display font-bold leading-[1.08]"
          style={{ fontSize: 'clamp(38px, 5.6vw, 72px)', letterSpacing: '-0.02em' }}
        >
          {LINES.map((parts, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {parts.map((part, j) => (
                <span key={j} className={part.grey ? 'text-grey-light' : 'text-ink'}>
                  {part.t}
                </span>
              ))}
            </motion.span>
          ))}
        </h1>
      </div>
    </section>
  )
}
