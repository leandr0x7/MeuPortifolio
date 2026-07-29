import { FadeUp } from './animations'

const ENTRIES = [
  {
    title: 'Chronos & Luxury Edit no ar',
    description:
      'E-commerce premium de relojoaria com catálogo em tempo real via Supabase e vitrine cinematográfica.',
    date: 'Jul 2026',
  },
  {
    title: 'Stretkat integrado à Shopify API',
    description:
      'Streetwear com carrinho headless: estoque, variantes e checkout sincronizados direto com a Shopify.',
    date: 'Jun 2026',
  },
]

export default function ChangeLog() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1fr_2fr]">
        <FadeUp>
          <p className="font-mono-tech text-sm text-white/40">CHANGE LOG</p>
        </FadeUp>

        <div>
          {ENTRIES.map((entry, i) => (
            <FadeUp key={entry.title} delay={i * 0.1}>
              <div className="hairline-b py-8 first:pt-0">
                <div className="mb-2 flex items-baseline justify-between gap-6">
                  <h3 className="text-lg font-medium tracking-tight text-white">
                    {entry.title}
                  </h3>
                  <span className="font-mono-tech shrink-0 text-xs text-white/35">
                    {entry.date}
                  </span>
                </div>
                <p className="max-w-[560px] text-sm leading-relaxed text-white/50">
                  {entry.description}
                </p>
              </div>
            </FadeUp>
          ))}
          <FadeUp delay={0.25}>
            <a
              href="#projetos"
              className="mt-8 inline-block text-sm text-white/60 transition-colors hover:text-white"
            >
              Ver todos os projetos →
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
