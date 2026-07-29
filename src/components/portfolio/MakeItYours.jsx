import { Palette, Layers, Rocket } from 'lucide-react'
import { BlurInHeading, FadeUp } from './animations'

const FEATURES = [
  {
    icon: Palette,
    title: 'Sua identidade',
    description:
      'Cada projeto nasce da sua marca — cores, tipografia e tom de voz, até o menor detalhe.',
  },
  {
    icon: Layers,
    title: 'Seu conteúdo',
    description:
      'CMS e painéis sob medida para você trocar textos, fotos e produtos sem depender de ninguém.',
  },
  {
    icon: Rocket,
    title: 'Seu lançamento',
    description:
      'Domínio, hospedagem, analytics e SEO configurados. O site sai do rascunho e vai para o ar.',
  },
]

export default function MakeItYours() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 text-center">
          <BlurInHeading
            as="h2"
            text="Do seu jeito."
            className="heading-tight text-[clamp(32px,4vw,38px)] text-white"
          />
          <FadeUp delay={0.15} className="mt-4">
            <p className="mx-auto max-w-[420px] text-base text-white/50">
              Tudo é personalizável — combinamos o projeto com a sua marca, suas
              cores e o seu estilo.
            </p>
          </FadeUp>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <FadeUp key={feature.title} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-line-soft bg-surface text-accent">
                  <feature.icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className="mb-2 text-lg font-medium tracking-tight text-white">
                  {feature.title}
                </h3>
                <p className="max-w-[300px] text-sm leading-relaxed text-white/50">
                  {feature.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
