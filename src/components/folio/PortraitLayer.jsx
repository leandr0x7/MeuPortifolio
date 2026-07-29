import { motion, useScroll, useTransform } from 'framer-motion'

/*
 * Camada fixa da referência ("start"): o retrato fica position:fixed atrás
 * do conteúdo e é a ÚNICA cópia da imagem na página — visível desde o
 * primeiro frame (fade-in no load) e travada durante o scroll (sem scale).
 * Ao rolar, o texto do hero sobe por cima; quando a seção Sobre entra, um
 * véu com backdrop-blur(10px) e rgba(13,13,13,0.8) cobre a foto — exatamente
 * como no site original. Uma textura de ruído fica sobre a imagem (opacity .2).
 */
export default function PortraitLayer({ targetRef }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  })

  const blurOpacity = useTransform(scrollYProgress, [0.5, 0.9], [0, 1])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-bg">
      {/* retrato à direita, fundido ao fundo — imagem travada, sem movimento no scroll */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
        <motion.img
          src="/portrait.png"
          alt="Retrato de Leandro em preto e branco"
          className="h-full w-full select-none object-cover object-top"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          draggable={false}
        />
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-bg to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg to-transparent" />
      </div>
      {/* ruído */}
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-20" />
      {/* véu com blur que entra quando o Sobre aparece */}
      <motion.div
        className="absolute inset-0 backdrop-blur-[10px]"
        style={{ opacity: blurOpacity, backgroundColor: 'rgba(13, 13, 13, 0.8)' }}
      />
    </div>
  )
}
