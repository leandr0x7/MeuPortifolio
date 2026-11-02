import { BlurInHeading, FadeUp } from './animations'
import LaptopMockup from './LaptopMockup'

const PROJECTS = [
  {
    title: 'Kinetic Stride Pro',
    category: 'E-commerce · Performance Esportiva',
    stack: 'react · tailwind · framer-motion · stripe',
    image: '/projects/kinetic-stride.png',
  },
  {
    title: 'Coringa — Tailored Chaos',
    category: 'E-commerce · Editorial',
    stack: 'next.js · tailwind · gsap · sanity',
    image: '/projects/coringa-tailored-chaos.png',
  },
  {
    title: 'Tito Burger Brutal',
    category: 'Food Delivery',
    stack: 'react · tailwind · node.js · pix-api',
    image: '/projects/tito-burger-brutal.png',
  },
  {
    title: 'Chronos & Luxury Edit',
    category: 'E-commerce · Relojoaria Premium',
    stack: 'next.js · tailwind · supabase',
    image: '/projects/chronos-luxury-edit.png',
  },
  {
    title: 'Gluxxa Essence Aura',
    category: 'E-commerce · Perfumaria de Luxo',
    stack: 'react · tailwind · mercado-pago',
    image: '/projects/gluxxa-essence-aura.png',
  },
  {
    title: 'Stretkat Urban Gear',
    category: 'E-commerce · Streetwear',
    stack: 'next.js · tailwind · shopify-api',
    image: '/projects/stretkat-urban-gear.png',
  },
]

function ProjectCard({ project }) {
  return (
    <li className="w-[320px] shrink-0 md:w-[400px]">
      <div className="group relative cursor-pointer rounded-xl border border-line-soft bg-surface p-5 pb-4 transition-colors duration-300 hover:border-white/20">
        {/* Screenshot dentro do notebook */}
        <LaptopMockup
          src={project.image}
          alt={project.title}
          className="transition-transform duration-500 group-hover:scale-[1.03] group-hover:-translate-y-0.5"
        />
        {/* Título que aparece no hover, como na referência */}
        <p className="pointer-events-none absolute left-6 top-5 z-10 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          {project.title}
        </p>
      </div>
      <div className="mt-3 space-y-1 px-1">
        <p className="font-mono-tech text-xs text-white/45">{project.category}</p>
        <p className="font-mono-tech text-xs text-white/30">{project.stack}</p>
      </div>
    </li>
  )
}

export default function ProjectsTicker() {
  const doubled = [...PROJECTS, ...PROJECTS]

  return (
    <section id="projetos" className="py-24">
      <div className="mx-auto mb-14 max-w-[1200px] px-6 text-center">
        <BlurInHeading
          as="h2"
          text="Recém-lançados"
          className="heading-tight text-[clamp(32px,4vw,38px)] text-white"
        />
        <FadeUp delay={0.15} className="mt-4">
          <p className="mx-auto max-w-[420px] text-base text-white/50">
            Uma seleção de projetos reais — e-commerce, delivery e experiências
            editoriais, escolhidos a dedo.
          </p>
        </FadeUp>
      </div>

      <FadeUp className="overflow-hidden">
        <ul className="ticker-track flex w-max gap-6 px-6">
          {doubled.map((project, i) => (
            <ProjectCard key={`${project.title}-${i}`} project={project} />
          ))}
        </ul>
      </FadeUp>

      <FadeUp delay={0.2} className="mt-14 flex justify-center">
        <a href="mailto:leandro.dev.web1@gmail.com" className="btn-pill-dark">
          Quer ver mais? Fale comigo
        </a>
      </FadeUp>
    </section>
  )
}
