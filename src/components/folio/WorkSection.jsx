import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { projects } from '../../data/projects'

/*
 * Seção Work da referência: imagem de fundo com parallax + blur progressivo
 * no scroll, título central e lista de projetos em linhas de 240px separadas
 * por hairlines. No hover, o banner do projeto revela atrás do título e um
 * cursor circular branco com seta acompanha o mouse.
 */

/* Fundo: workspace (Unsplash — banco gratuito, análogo à foto da referência) */
const WORK_BG =
  'https://images.unsplash.com/photo-1547394765-185e1e68f34e?q=80&w=2400&auto=format&fit=crop'

function WorkRow({ project, index, isLast }) {
  return (
    <Reveal delay={index * 0.05}>
      <Link
        to={`/${project.slug}`}
        className="group relative block h-[180px] overflow-hidden md:h-[240px]"
      >
        <span className="hairline absolute left-0 top-0" />
        {isLast && <span className="hairline absolute bottom-0 left-0" />}

        {/* banner do projeto revelado no hover */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-bg/55" />
        </div>

        {/* conteúdo da linha */}
        <div className="relative mx-auto flex h-full w-[88%] items-center justify-between gap-8 md:w-[72%]">
          <h2 className="type-display text-ink transition-transform duration-500 ease-out group-hover:translate-x-3">
            {project.title}
          </h2>
          <p className="type-body hidden max-w-[280px] text-right text-grey-light transition-colors duration-500 group-hover:text-ink md:block">
            {project.tagline}
          </p>
        </div>
      </Link>
    </Reveal>
  )
}

export default function WorkSection() {
  const sectionRef = useRef(null)
  const [cursorActive, setCursorActive] = useState(false)

  /* parallax + blur do fundo, dirigidos pelo scroll (como na referência) */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [-120, 120])
  const bgBlur = useTransform(scrollYProgress, [0.25, 0.7], ['blur(0px)', 'blur(10px)'])

  /* cursor circular custom sobre a lista (centralizado via offset de -48px) */
  const cx = useMotionValue(-200)
  const cy = useMotionValue(-200)
  const sx = useSpring(cx, { stiffness: 260, damping: 26 })
  const sy = useSpring(cy, { stiffness: 260, damping: 26 })
  const cursorX = useTransform(sx, (v) => v - 48)
  const cursorY = useTransform(sy, (v) => v - 48)

  const onMove = (e) => {
    cx.set(e.clientX)
    cy.set(e.clientY)
  }

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 overflow-hidden py-32"
    >
      {/* fundo com parallax (inset -200px no topo, como no CSS capturado) */}
      <motion.div
        className="absolute -top-[200px] bottom-0 left-0 right-0"
        style={{ y: bgY, filter: bgBlur }}
      >
        <img
          src={WORK_BG}
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-bg/75" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-bg" />
      </motion.div>

      <div className="relative flex flex-col gap-16">
        <Reveal className="mx-auto">
          <p className="type-label text-center text-ink">Projetos</p>
        </Reveal>

        <div
          className="md:cursor-none"
          onMouseMove={onMove}
          onMouseEnter={() => setCursorActive(true)}
          onMouseLeave={() => setCursorActive(false)}
        >
          {projects.map((project, i) => (
            <WorkRow
              key={project.slug}
              project={project}
              index={i}
              isLast={i === projects.length - 1}
            />
          ))}
        </div>
      </div>

      {/* cursor circular branco com seta (overlay da referência) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ x: cursorX, y: cursorY }}
      >
        <motion.div
          animate={{ scale: cursorActive ? 1 : 0, opacity: cursorActive ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-ink"
        >
          <ArrowUpRight size={30} className="text-bg" />
        </motion.div>
      </motion.div>
    </section>
  )
}
