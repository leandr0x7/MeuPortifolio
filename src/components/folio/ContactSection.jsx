import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Copy } from 'lucide-react'
import Reveal from './Reveal'
import UnderlineLink from './UnderlineLink'
import ParticleSphere from './ParticleSphere'

/*
 * Seção Contato da referência: 100vh sobre #0d0d0d, esfera de partículas
 * com mix-blend lighten na direita, lista Email/GitHub/LinkedIn separada
 * por hairlines (com botão "copiar endereço" no e-mail) e o relógio
 * "Horário local" fixado no canto inferior direito da seção.
 */

function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard indisponível — o link mailto continua funcionando */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copiar e-mail"
      className="group/copy relative flex h-[35px] w-8 items-center justify-center"
    >
      <Copy
        size={20}
        className="text-ink opacity-50 transition-opacity duration-300 group-hover/copy:opacity-100"
      />
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="type-label-xs absolute left-10 whitespace-nowrap text-ink"
          >
            Copiado!
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'America/Sao_Paulo',
  }).formatToParts(now)
  const get = (type) => parts.find((p) => p.type === type)?.value ?? ''
  const time = `${get('hour')}:${get('minute')}`
  const period = get('dayPeriod')

  return (
    <div className="absolute bottom-[50px] right-[70px] z-10 hidden flex-col md:flex">
      <p className="type-label-xs pl-1 text-ink opacity-40">Horário local · São Paulo</p>
      <div className="flex items-start gap-2">
        <span className="font-display text-[54px] font-bold leading-none tracking-[-2px] text-ink">
          {time}
        </span>
        <span className="font-display text-[18px] font-bold leading-[140%] text-ink">
          {period}
        </span>
      </div>
    </div>
  )
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 flex min-h-[750px] flex-col justify-center overflow-hidden bg-bg py-32 md:h-screen"
    >
      {/* esfera de partículas (mix-blend lighten, como na referência) */}
      <ParticleSphere className="pointer-events-none absolute bottom-0 left-1/2 aspect-square w-[110vw] max-w-[800px] -translate-x-1/2 mix-blend-lighten md:left-[70%] md:w-[50%]" />

      <div className="relative mx-auto flex w-[88%] flex-col gap-12 md:w-[60%]">
        <Reveal>
          <p className="type-label text-ink">Contato</p>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal delay={0.05}>
            <div className="flex flex-col gap-3">
              <h6 className="type-h6 text-grey-light">Email</h6>
              <div className="flex items-center gap-4">
                <UnderlineLink href="mailto:hello@cartesian.dev" size="h5">
                  hello@cartesian.dev
                </UnderlineLink>
                <CopyEmailButton email="hello@cartesian.dev" />
              </div>
            </div>
          </Reveal>

          <span className="hairline" />

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-3">
              <h6 className="type-h6 text-grey-light">GitHub</h6>
              <UnderlineLink href="https://github.com/leandro" size="h5" external>
                Perfil no GitHub
              </UnderlineLink>
            </div>
          </Reveal>

          <span className="hairline" />

          <Reveal delay={0.15}>
            <div className="flex flex-col gap-3">
              <h6 className="type-h6 text-grey-light">LinkedIn</h6>
              <UnderlineLink href="https://www.linkedin.com/in/leandro" size="h5" external>
                Perfil no LinkedIn
              </UnderlineLink>
            </div>
          </Reveal>
        </div>
      </div>

      <LocalTime />
    </section>
  )
}
