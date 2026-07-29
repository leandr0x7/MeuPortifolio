import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/*
  ProjectCylinderShowcase
  ────────────────────────
  Left column (50%)  → vertical 3D cylinder of project cards (CSS 3D transforms).
  Right column (50%) → enlarged live preview of the active project + specs + CTA.

  Data below reflects real shipped projects (screenshots provided by the user).
*/
export const PROJECTS = [
  {
    id: 'kinetic-stride',
    name: 'Kinetic Stride Pro',
    category: 'E-commerce · Performance Esportiva',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Stripe'],
    description:
      'Loja de calçados esportivos com identidade "velocidade & movimento" — hero cinético, prova social e checkout otimizado para conversão.',
    image: '/projects/kinetic-stride.png',
    accent: '#c6f135',
    tag: 'MODULE_01',
  },
  {
    id: 'coringa-tailored-chaos',
    name: 'Coringa — Tailored Chaos',
    category: 'E-commerce Editorial · Alfaiataria Temática',
    stack: ['Next.js', 'Tailwind CSS', 'GSAP', 'Sanity CMS'],
    description:
      'Landing editorial de alfaiataria licenciada DC — grayscale dramático, tipografia serifada e provador virtual como diferencial de UX.',
    image: '/projects/coringa-tailored-chaos.png',
    accent: '#e11d2e',
    tag: 'MODULE_02',
  },
  {
    id: 'tito-burger-brutal',
    name: 'Tito Burger Brutal',
    category: 'Food Delivery · Cardápio Digital',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'PIX API'],
    description:
      'Cardápio digital brutalist para hamburgueria artesanal — foco em apetite visual, prova social (nota 4.9) e pedido em 2 cliques.',
    image: '/projects/tito-burger-brutal.png',
    accent: '#f97316',
    tag: 'MODULE_03',
  },
  {
    id: 'chronos-luxury-edit',
    name: 'Chronos & Luxury Edit',
    category: 'E-commerce Premium · Relojoaria',
    stack: ['Next.js', 'Tailwind CSS', 'Supabase', 'Framer Motion'],
    description:
      'Vitrine de luxo para relógios e joias — paleta preto/dourado, storytelling de precisão micrométrica e checkout white-glove.',
    image: '/projects/chronos-luxury-edit.png',
    accent: '#d4af37',
    tag: 'MODULE_04',
  },
  {
    id: 'gluxxa-essence-aura',
    name: 'Gluxxa Essence Aura',
    category: 'E-commerce de Luxo · Perfumaria & Joias',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Mercado Pago'],
    description:
      'Experiência sensorial para fragrâncias e joias artesanais — macro fotografia, tipografia serifada e microinterações douradas.',
    image: '/projects/gluxxa-essence-aura.png',
    accent: '#caa15d',
    tag: 'MODULE_05',
  },
  {
    id: 'stretkat-urban-gear',
    name: 'Stretkat Urban Gear',
    category: 'E-commerce Streetwear · Cultura Urbana',
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Shopify API'],
    description:
      'Plataforma streetwear de alta atitude — atmosfera industrial, tipografia impactante e coleção 2026 como narrativa central.',
    image: '/projects/stretkat-urban-gear.png',
    accent: '#dc2626',
    tag: 'MODULE_06',
  },
]

const RADIUS = 260

export default function ProjectCylinderShowcase({ projects = PROJECTS }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const rotationRef = useRef(0)
  const [rotation, setRotation] = useState(0)
  const dragStartX = useRef(0)
  const dragStartRotation = useRef(0)
  const wrapRef = useRef(null)
  const rootRef = useRef(null)

  const total = projects.length
  const step = 360 / total
  const active = projects[activeIndex]

  const goTo = useCallback(
    (index) => {
      const clamped = ((index % total) + total) % total
      setActiveIndex(clamped)
      rotationRef.current = -clamped * step
      setRotation(rotationRef.current)
    },
    [total, step]
  )

  const next = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex])
  const prev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex])

  // Wheel-driven rotation, scoped to the whole showcase (both columns)
  // so hovering the preview panel never leaks a scroll to the outer deck.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    let wheelCooldown = false
    const onWheel = (e) => {
      e.preventDefault()
      e.stopPropagation()
      if (wheelCooldown || Math.abs(e.deltaY) < 6) return
      wheelCooldown = true
      window.setTimeout(() => {
        wheelCooldown = false
      }, 220)
      if (e.deltaY > 0) next()
      else prev()
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [next, prev])

  // Drag-to-rotate (mouse)
  const onPointerDown = (e) => {
    setDragging(true)
    dragStartX.current = e.clientX
    dragStartRotation.current = rotationRef.current
  }

  useEffect(() => {
    if (!dragging) return

    const onMove = (e) => {
      const delta = e.clientX - dragStartX.current
      rotationRef.current = dragStartRotation.current + delta * 0.4
      setRotation(rotationRef.current)
    }
    const onUp = () => {
      setDragging(false)
      // Snap to nearest face
      const nearest = Math.round(-rotationRef.current / step)
      goTo(nearest)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [dragging, step, goTo])

  const displayRotation = dragging ? rotation : -activeIndex * step

  return (
    <div ref={rootRef} className="relative h-full w-full bg-black flex flex-col md:flex-row overflow-hidden">
      {/* Ambient grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* ── LEFT: 3D CYLINDER ── */}
      <div
        ref={wrapRef}
        className="relative w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center select-none"
        style={{ perspective: '1400px' }}
        onPointerDown={onPointerDown}
      >
        <div className="absolute top-6 left-6 md:top-10 md:left-10 z-20">
          <span className="font-mono-tech text-[10px] text-white/30">── PROJECT_CYLINDER</span>
          <div className="font-mono-tech text-[10px] text-[#FF4D00]/60 mt-1">
            DRAG_OR_SCROLL_TO_ROTATE
          </div>
        </div>

        <div
          className="relative"
          style={{
            width: 300,
            height: 340,
            transformStyle: 'preserve-3d',
            transform: `rotateY(${displayRotation}deg)`,
            transition: dragging ? 'none' : 'transform 0.7s cubic-bezier(0.22,1,0.36,1)',
            cursor: dragging ? 'grabbing' : 'grab',
          }}
        >
          {projects.map((project, i) => {
            const faceAngle = i * step
            const isActive = i === activeIndex
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goTo(i)}
                className="absolute inset-0 flex flex-col overflow-hidden bg-zinc-900 border border-zinc-800 text-left"
                style={{
                  transform: `rotateY(${faceAngle}deg) translateZ(${RADIUS}px)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  opacity: isActive ? 1 : 0.45,
                  boxShadow: isActive ? `0 0 40px -8px ${project.accent}55` : 'none',
                  borderColor: isActive ? `${project.accent}66` : 'rgb(39 39 42)',
                  transition: 'opacity 0.5s ease, box-shadow 0.5s ease, border-color 0.5s ease',
                }}
              >
                <div
                  className="h-2/3 w-full bg-cover bg-top border-b border-zinc-800"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div>
                    <div
                      className="font-mono-tech text-[8px] mb-1"
                      style={{ color: project.accent }}
                    >
                      {project.tag}
                    </div>
                    <div className="font-display font-medium text-white text-sm leading-tight">
                      {project.name}
                    </div>
                  </div>
                  <div
                    className="w-1.5 h-1.5 self-end"
                    style={{ background: isActive ? project.accent : 'rgba(255,255,255,0.15)' }}
                  />
                </div>
              </button>
            )
          })}
        </div>

        {/* Dot nav under the cylinder */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={p.name}
              className="h-1.5 transition-all duration-300"
              style={{
                width: i === activeIndex ? 22 : 8,
                background: i === activeIndex ? p.accent : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
      </div>

      {/* ── RIGHT: ENLARGED PREVIEW ── */}
      <div className="relative w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center px-6 md:px-14 py-8 border-t md:border-t-0 md:border-l border-white/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, y: -12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Enlarged mockup */}
            <div
              className="relative w-full aspect-[16/10] overflow-hidden border"
              style={{ borderColor: `${active.accent}40` }}
            >
              <motion.img
                key={active.image}
                src={active.image}
                alt={active.name}
                className="w-full h-full object-cover object-top"
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(180deg, transparent 60%, ${active.accent}22 100%)`,
                }}
              />
              <div
                className="absolute top-3 left-3 font-mono-tech text-[9px] px-2 py-1 bg-black/70"
                style={{ color: active.accent }}
              >
                {active.tag}
              </div>
            </div>

            {/* Title + category */}
            <div>
              <div className="font-mono-tech text-[10px] text-white/30 mb-2">{active.category}</div>
              <h3 className="font-display font-medium text-2xl md:text-4xl text-white tracking-tight">
                {active.name}
              </h3>
              <p className="mt-3 text-sm text-white/50 leading-relaxed max-w-md font-body">
                {active.description}
              </p>
            </div>

            {/* Specs */}
            <div className="flex flex-wrap gap-2">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-[9px] text-white/50 border border-white/10 px-2.5 py-1"
                  style={{ borderColor: `${active.accent}30` }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-mono-tech text-[11px] px-6 py-3.5 font-medium transition-all duration-300"
                style={{ background: active.accent, color: '#050505' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'brightness(1.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'brightness(1)'
                }}
              >
                VER PROJETO
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
