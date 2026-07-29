import { motion } from 'framer-motion'

/*
 * Primitivas de animação replicando a referência (mckp.live):
 * - Títulos grandes: reveal letra a letra com blur + translateY (stagger)
 * - Containers: fade-up suave ao entrar na viewport
 */

export function BlurInHeading({ as: Tag = 'h2', text, className = '', delay = 0 }) {
  const words = text.split(' ')
  let letterIndex = 0

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {word.split('').map((char, ci) => {
            const i = letterIndex++
            return (
              <motion.span
                key={ci}
                className="inline-block will-change-transform"
                initial={{ opacity: 0, filter: 'blur(8px)', y: 14 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{
                  duration: 0.5,
                  delay: delay + i * 0.02,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {char}
              </motion.span>
            )
          })}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}

export function FadeUp({ children, className = '', delay = 0, y = 24 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}
