import Reveal from './Reveal'
import UnderlineLink from './UnderlineLink'

/*
 * Seção Sobre da referência: sem fundo próprio — o texto flutua sobre o
 * retrato fixo desfocado. Label branca, statement grande em cinza com
 * destaques brancos, três parágrafos e o link "Download CV" sublinhado.
 */
export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 flex justify-center py-32">
      <div className="flex w-[88%] max-w-[800px] flex-col items-start gap-16 md:w-[60%]">
        <Reveal>
          <p className="type-label text-ink">Sobre mim</p>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal delay={0.05}>
            <h5 className="type-h5 text-grey">
              Sou um engenheiro de&nbsp;software e&nbsp;designer de&nbsp;São Paulo,
              especializado em&nbsp;<span className="text-ink">UI&nbsp;Design</span> e&nbsp;
              <span className="text-ink">Interaction&nbsp;Design</span>, com foco
              em&nbsp;experiências que&nbsp;convertem.
            </h5>
          </Reveal>
          <Reveal delay={0.1}>
            <h5 className="type-h5 text-grey">
              Gosto de&nbsp;criar interfaces pensadas e&nbsp;únicas{' '}
              <span className="text-ink">para&nbsp;mobile e&nbsp;web.</span>
            </h5>
          </Reveal>
        </div>

        <div className="flex flex-col gap-5">
          <Reveal delay={0.05}>
            <p className="type-body text-grey-light">
              Ao&nbsp;longo da&nbsp;carreira construí produtos digitais completos —
              do&nbsp;design system ao&nbsp;deploy — sob o&nbsp;protocolo criativo
              CARTESIAN_PROTOCOL, unindo engenharia e&nbsp;direção de&nbsp;arte
              no&nbsp;mesmo processo.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="type-body text-grey-light">
              Nesse caminho colaborei com marcas de&nbsp;e-commerce, food service, moda
              e&nbsp;relojoaria de&nbsp;luxo, criando lojas como Kinetic Stride, Coringa,
              Tito Burger, Chronos, Gluxxa e&nbsp;Stretkat — cada uma com uma identidade
              digital própria.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="type-body text-grey-light">
              Fora do&nbsp;código, sou apaixonado por tipografia, fotografia
              em&nbsp;preto e&nbsp;branco e&nbsp;música — coisas que sempre acabam
              voltando para o&nbsp;trabalho.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          {/* Substitua /cv.pdf pelo arquivo real do seu currículo em public/ */}
          <UnderlineLink href="/cv.pdf" external>
            Download CV
          </UnderlineLink>
        </Reveal>
      </div>
    </section>
  )
}
