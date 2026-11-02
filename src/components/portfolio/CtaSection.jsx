import { BlurInHeading, FadeUp } from './animations'

export default function CtaSection() {
  return (
    <section id="contato" className="px-6 py-32">
      <div className="mx-auto max-w-[1200px] text-center">
        <BlurInHeading
          as="h2"
          text="Prenda a atenção"
          className="heading-tight text-[clamp(40px,7vw,80px)] text-white"
        />
        <BlurInHeading
          as="h2"
          text="com um site vivo"
          className="heading-tight text-[clamp(40px,7vw,80px)] text-white"
          delay={0.15}
        />

        <FadeUp delay={0.35} className="mt-10 flex items-center justify-center gap-3">
          <a href="mailto:leandro.dev.web1@gmail.com" className="btn-pill-light !px-6 !py-3 !text-sm">
            leandro.dev.web1@gmail.com
          </a>
          <a href="#projetos" className="btn-pill-dark !px-6 !py-3 !text-sm">
            Ver projetos
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
