import { BlurInHeading, FadeUp } from './animations'

const CARDS = [
  {
    title: 'Animações prontas para produção',
    description:
      'Entradas, loops, parallax e reveals sob demanda. Movimento aplicado em um clique — sem gambiarra, sem jank.',
    chips: ['Enter', 'Loop', 'Breathe', 'Reveal', 'Parallax'],
    wide: true,
  },
  {
    title: 'Interfaces cientes do cursor',
    description:
      'Efeitos que reagem ao usuário em tempo real: hover, scroll, arraste. Cada cena responde a quem navega.',
    chips: ['Follow', 'Zoom', 'Tilt', 'Magnetic'],
  },
  {
    title: 'Performance medida antes do deploy',
    description:
      'Lighthouse, FPS e peso de bundle monitorados em cada entrega. Você sabe como o site roda antes de qualquer visitante abrir.',
    chips: ['LCP < 1.2s', '60 FPS', 'Score 99'],
  },
  {
    title: 'Pagamentos e integrações reais',
    description:
      'Checkout completo com Stripe, PIX, Mercado Pago ou Shopify. Do carrinho à confirmação, tudo funcionando de verdade.',
    chips: ['Stripe', 'PIX', 'Mercado Pago', 'Shopify'],
    wide: true,
  },
]

export default function ExperienceBento() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 text-center">
          <BlurInHeading
            as="h2"
            text="Mais que visual."
            className="heading-tight text-[clamp(44px,8vw,88px)] text-white"
          />
          <BlurInHeading
            as="h2"
            text="Uma experiência real."
            className="heading-tight text-[clamp(44px,8vw,88px)] text-white"
            delay={0.2}
          />
          <FadeUp delay={0.4} className="mt-6">
            <p className="mx-auto max-w-[460px] text-lg leading-relaxed text-white/55">
              Seus visitantes não apenas olham — eles interagem. Cada movimento é
              natural, cada tela responde. E isso prende a atenção desde o
              primeiro segundo.
            </p>
          </FadeUp>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <FadeUp
              key={card.title}
              delay={i * 0.08}
              className={card.wide ? 'md:col-span-2' : ''}
            >
              <div className="ref-card flex h-full flex-col justify-between p-8">
                <div className="mb-10 flex flex-wrap gap-2">
                  {card.chips.map((chip) => (
                    <span key={chip} className="chip">
                      {chip}
                    </span>
                  ))}
                </div>
                <div>
                  <h3 className="mb-3 text-[22px] font-medium tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/50">{card.description}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
