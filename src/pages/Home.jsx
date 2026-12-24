import { useRef } from 'react'
import { motion } from 'framer-motion'
import HeroSimple from '../components/folio/HeroSimple'
import PortraitLayer from '../components/folio/PortraitLayer'
import AboutSection from '../components/folio/AboutSection'
import WorkSection from '../components/folio/WorkSection'
import ServicesSection from '../components/folio/ServicesSection'
import ContactSection from '../components/folio/ContactSection'

/*
 * One-page fiel à referência (drukarov.com):
 * hero simples (texto à esquerda, retrato à direita) → retrato fixo →
 * sobre (texto sobre a foto desfocada) → projetos (fundo parallax + linhas
 * com hover) → serviços e método → contato (esfera de partículas + horário local).
 * O chrome fixo (logo, menu, WhatsApp) vive no App.
 */
export default function Home() {
  const startRef = useRef(null)

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="relative bg-bg text-ink"
    >
      <HeroSimple />

      {/* retrato fixo (única cópia da foto, visível desde o load) + espaçador
          que dá o momento em que só a foto fica na tela antes do Sobre */}
      <PortraitLayer targetRef={startRef} />
      <div ref={startRef} aria-hidden className="relative h-screen" />

      <AboutSection />
      <WorkSection />
      <ServicesSection />
      <ContactSection />
    </motion.main>
  )
}
