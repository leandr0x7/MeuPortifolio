import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    name: 'NEXUS LOGISTICS',
    category: 'Plataforma SaaS & Infraestrutura',
    stack: 'React · Tailwind CSS · Supabase · Deno Edge',
    description:
      'Sistema inteligente de otimização de rotas e despacho automatizado para frotas comerciais de alta escala. Algoritmos de roteamento dinâmico com atualizações em tempo real e painel de controle operacional de missão crítica.',
    accent: '#3b82f6',
    tag: 'SYSTEM_MODULE_01',
  },
  {
    id: 2,
    name: 'APEX COMMERCE',
    category: 'E-Commerce Enterprise & High-Conversion',
    stack: 'Next.js · Tailwind CSS · Mercado Pago API',
    description:
      'Experiência de checkout em um clique ultra-rápida, integrada com provador virtual e inteligência preditiva de estoque. Conversão otimizada com fluxo de compra que elimina atrito em cada etapa da jornada.',
    accent: '#FF4D00',
    tag: 'SYSTEM_MODULE_02',
  },
]

const FACE_COUNT = projects.length
const ANGLE_STEP = 360 / FACE_COUNT
const RADIUS = 280

function MockupNexus() {
  return (
    <div className="w-full h-full flex flex-col gap-3 p-4 font-mono-tech">
      <div className="flex gap-1.5 mb-2">
        <div className="w-2.5 h-2.5 bg-white/20" />
        <div className="w-2.5 h-2.5 bg-white/20" />
        <div className="w-2.5 h-2.5" style={{ background: '#3b82f6' }} />
      </div>
      <div className="grid grid-cols-3 gap-2 flex-1">
        <div className="col-span-2 border border-white/5 p-2 flex flex-col gap-1.5">
          {[{ w: '80%', c: '#3b82f6' }, { w: '55%', c: 'white' }, { w: '70%', c: '#3b82f6' }, { w: '40%', c: 'white' }].map((l, i) => (
            <div key={i} className="h-px" style={{ width: l.w, background: l.c, opacity: 0.3 }} />
          ))}
          <div className="mt-auto text-[8px] text-white/20">ROUTE_MATRIX</div>
        </div>
        <div className="flex flex-col gap-2">
          {['FLEETS', 'STOPS', 'ETA'].map((label, i) => (
            <div key={i} className="border border-white/5 p-1.5 flex-1">
              <div className="text-[7px] text-white/30 mb-1">{label}</div>
              <div className="text-[10px]" style={{ color: '#3b82f6' }}>{['24', '847', '2.3h'][i]}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="flex-1 h-4" style={{ background: i % 3 === 0 ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.05)' }} />
        ))}
      </div>
    </div>
  )
}

function MockupApex() {
  return (
    <div className="w-full h-full flex flex-col gap-3 p-4 font-mono-tech">
      <div className="flex gap-1.5 mb-2">
        <div className="w-2.5 h-2.5 bg-white/20" />
        <div className="w-2.5 h-2.5 bg-white/20" />
        <div className="w-2.5 h-2.5 bg-[#FF4D00]" />
      </div>
      <div className="border border-white/5 p-3 flex-1 flex flex-col gap-3">
        <div className="flex gap-3">
          <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center">
            <div className="w-6 h-6 border border-[#FF4D00]/40" />
          </div>
          <div className="flex flex-col gap-1.5 justify-center">
            <div className="h-px w-20 bg-white/20" />
            <div className="h-px w-14 bg-white/10" />
            <div className="text-[10px] text-[#FF4D00]">R$ 2.499</div>
          </div>
        </div>
        <div className="mt-auto bg-[#FF4D00] px-3 py-1.5 flex items-center justify-between">
          <span className="text-[8px] text-[#050505] font-medium">COMPRAR AGORA</span>
          <ArrowUpRight size={10} color="#050505" />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {['PIX', 'CARD', 'PAY'].map((m) => (
            <div key={m} className="border border-white/5 p-1 text-center text-[7px] text-white/30">{m}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

const mockups = [MockupNexus, MockupApex]

export default function ProjectCylinder() {
  const sectionRef = useRef(null)
  const [angle, setAngle] = useState(0)
  const [activeIdx, setActiveIdx] = useState(0)
  const rotationRef = useRef(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const onWheel = (e) => {
      const rect = el.getBoundingClientRect()
      if (rect.top > 0 || rect.bottom < window.innerHeight) return
      const delta = e.deltaY * 0.3
      rotationRef.current += delta
      const newAngle = rotationRef.current
      setAngle(newAngle)
      const idx = Math.round(newAngle / ANGLE_STEP) % FACE_COUNT
      setActiveIdx(((idx % FACE_COUNT) + FACE_COUNT) % FACE_COUNT)
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => window.removeEventListener('wheel', onWheel)
  }, [])

  const project = projects[activeIdx]
  const Mockup = mockups[activeIdx]

  return (
    <section id="cylinder" ref={sectionRef} className="relative min-h-screen bg-[#050505] py-24 overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            className="font-mono-tech text-[10px] text-[#FF4D00]/60 mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            ── SECTION_02 / THE_PROJECT_MATRIX
          </motion.div>
          <motion.div
            className="font-display font-medium"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-white">Projetos como</div>
            <div className="text-white/30">módulos de missão crítica.</div>
          </motion.div>
        </div>

        {/* Layout: cylinder + info panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[500px]">
          {/* Cylinder */}
          <div className="flex justify-center items-center" style={{ minHeight: 400 }}>
            <div
              style={{
                perspective: 1000,
                width: 320,
                height: 360,
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${angle}deg)`,
                  transition: 'transform 0.05s linear',
                }}
              >
                {projects.map((proj, i) => {
                  const faceAngle = i * ANGLE_STEP
                  const Mk = mockups[i]
                  return (
                    <div
                      key={proj.id}
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: `rotateY(${faceAngle}deg) translateZ(${RADIUS}px)`,
                        background: 'rgba(13,13,13,0.95)',
                        border: `1px solid ${proj.accent}33`,
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Mockup area */}
                      <div className="flex-1 overflow-hidden" style={{ borderBottom: `1px solid ${proj.accent}22` }}>
                        <Mk />
                      </div>
                      {/* Card footer */}
                      <div className="p-4">
                        <div className="font-mono-tech text-[8px] mb-1" style={{ color: `${proj.accent}99` }}>{proj.tag}</div>
                        <div className="font-display font-medium text-white text-sm tracking-tight">{proj.name}</div>
                        <button
                          className="mt-3 flex items-center gap-1.5 font-mono-tech text-[9px] border px-3 py-1.5 w-full justify-center transition-all duration-300"
                          style={{ borderColor: `${proj.accent}40`, color: proj.accent }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = proj.accent; e.currentTarget.style.color = '#050505' }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = proj.accent }}
                        >
                          CONHECER PROJETO <ArrowUpRight size={10} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Info panel */}
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="font-mono-tech text-[9px]" style={{ color: project.accent }}>{project.tag}</span>
              <h2 className="font-display font-medium text-3xl md:text-4xl text-white mt-2 tracking-tight">{project.name}</h2>
              <div className="font-mono-tech text-[10px] text-white/30 mt-1">{project.category}</div>
            </div>

            <p className="text-sm text-white/50 font-body leading-relaxed">{project.description}</p>

            <div className="border-t border-white/5 pt-4">
              <div className="font-mono-tech text-[9px] text-white/20 mb-2">STACK_SPEC</div>
              <div className="font-mono-tech text-[10px]" style={{ color: `${project.accent}99` }}>{project.stack}</div>
            </div>

            <div className="flex items-center gap-3 font-mono-tech text-[9px] text-white/20">
              <span>◀ SCROLL</span>
              <div className="flex gap-1">
                {projects.map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-px transition-all duration-300"
                    style={{ background: i === activeIdx ? project.accent : 'rgba(255,255,255,0.1)' }}
                  />
                ))}
              </div>
              <span>SCROLL ▶</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
