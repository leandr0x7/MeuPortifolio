import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import BotaoCurtir from './BotaoCurtir'
import { projects } from '../../data/projects'
import { useCurtidas } from '../../data/curtidas'
import { AREAS, areaMaisProcurada, maisCurtido } from '../../data/ranking'

/*
 * Seção Work da referência: imagem de fundo com parallax + blur progressivo
 * no scroll, título central e lista de projetos em linhas de 420px separadas
 * por hairlines. No hover, o banner do projeto revela atrás do título.
 * A ordem e o selo "Destaque" vêm do projects.js, e dá para filtrar por área.
 */

/* Fundo: workspace (Unsplash — banco gratuito, análogo à foto da referência) */
const WORK_BG =
  'https://images.unsplash.com/photo-1547394765-185e1e68f34e?q=80&w=2400&auto=format&fit=crop'

function WorkRow({ project, index, isLast, selo }) {
  /* no celular não há hover: a linha que passa pelo meio da tela revela o banner */
  const rowRef = useRef(null)
  const [inCenter, setInCenter] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setInCenter(e.isIntersecting), {
      rootMargin: '-50% 0px -50% 0px',
    })
    observer.observe(rowRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Reveal delay={index * 0.05} className="group relative">
      <Link
        ref={rowRef}
        to={`/${project.slug}`}
        className="relative block h-[280px] overflow-hidden md:h-[420px]"
      >
        <span className="hairline absolute left-0 top-0" />
        {isLast && <span className="hairline absolute bottom-0 left-0" />}

        {/* banner do projeto revelado no hover */}
        <div className={`absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 ${inCenter ? 'max-md:opacity-100' : ''}`}>
          <img
            src={project.cover || project.image}
            alt={project.title}
            loading="lazy"
            className={`h-full w-full scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-100 ${inCenter ? 'max-md:scale-100' : ''}`}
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

      {/* fora do link: curtir não abre o projeto */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 mx-auto flex w-[88%] items-center justify-between gap-2 sm:gap-4 md:bottom-8 md:w-[72%]">
        {selo && <span className="type-label-xs whitespace-nowrap rounded-full bg-accent px-3 py-2 text-bg sm:px-4">{selo}</span>}
        <BotaoCurtir project={project} className="pointer-events-auto ml-auto" />
      </div>
    </Reveal>
  )
}

export default function WorkSection() {
  const sectionRef = useRef(null)
  const { ranking } = useCurtidas()
  const [area, setArea] = useState('')
  const lista = projects.filter((p) => !area || p.area === area)
  const campeao = maisCurtido(projects, ranking)
  const procurada = areaMaisProcurada(projects, ranking)

  /* parallax + blur do fundo, dirigidos pelo scroll (como na referência) */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [-120, 120])
  const bgBlur = useTransform(scrollYProgress, [0.25, 0.7], ['blur(0px)', 'blur(10px)'])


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
          <div role="group" aria-label="Filtrar projetos por área" className="mt-8 flex flex-wrap justify-center gap-2 px-5">
            {['', ...AREAS].map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={area === a}
                onClick={() => setArea(a)}
                className={`type-label-xs inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 transition-colors duration-300 ${
                  area === a ? 'border-ink bg-ink text-bg' : 'border-white/20 text-grey-light hover:border-ink hover:text-ink'
                }`}
              >
                {a || 'Todos'}
                {a && a === procurada && <span className={area === a ? '' : 'text-accent'}>· mais procurada</span>}
              </button>
            ))}
          </div>
        </Reveal>

        <div>
          {lista.map((project, i) => (
            <WorkRow
              key={project.slug}
              project={project}
              index={i}
              isLast={i === lista.length - 1}
              selo={project.slug === campeao ? 'Mais curtido' : project.destaque && 'Destaque'}
            />
          ))}
        </div>
      </div>

    </section>
  )
}
