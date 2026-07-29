import { Atom, Wind, Server, Database, Move3d, Zap } from 'lucide-react'
import { BlurInHeading, FadeUp } from './animations'

const STACK = [
  {
    icon: Atom,
    name: 'React',
    role: 'Interfaces reativas',
    punch: 'Componentes que escalam.',
  },
  {
    icon: Zap,
    name: 'Next.js',
    role: 'SSR & SEO',
    punch: 'Rápido por padrão.',
  },
  {
    icon: Wind,
    name: 'Tailwind CSS',
    role: 'Design system',
    punch: 'Consistência em cada pixel.',
  },
  {
    icon: Move3d,
    name: 'Framer Motion',
    role: 'Animação',
    punch: 'Movimento com física real.',
  },
  {
    icon: Server,
    name: 'Node.js',
    role: 'APIs & integrações',
    punch: 'Back-end direto ao ponto.',
  },
  {
    icon: Database,
    name: 'Supabase',
    role: 'Dados em tempo real',
    punch: 'Postgres sem fricção.',
  },
]

export default function StackGrid() {
  return (
    <section id="stack" className="px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 text-center">
          <BlurInHeading
            as="h2"
            text="Funciona bem"
            className="heading-tight text-[clamp(40px,7vw,80px)] text-white"
          />
          <BlurInHeading
            as="h2"
            text="com a sua stack"
            className="heading-tight text-[clamp(40px,7vw,80px)] text-white"
            delay={0.15}
          />
          <FadeUp delay={0.35} className="mt-6">
            <p className="mx-auto max-w-[500px] text-lg leading-relaxed text-white/55">
              Do e-commerce à landing page: uma base de ferramentas testada em
              produção, para cada superfície onde o seu produto vive.
            </p>
          </FadeUp>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map((tech, i) => (
            <FadeUp key={tech.name} delay={i * 0.06}>
              <div className="ref-card flex h-full flex-col justify-between p-7">
                <div className="mb-12 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line-soft bg-black/40 text-white/80">
                    <tech.icon size={18} strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{tech.name}</p>
                    <p className="font-mono-tech text-xs text-white/40">{tech.role}</p>
                  </div>
                </div>
                <p className="heading-tight text-[22px] text-white/90">{tech.punch}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
