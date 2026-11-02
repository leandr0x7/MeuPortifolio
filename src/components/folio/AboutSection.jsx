import Reveal from './Reveal'

/*
 * Seção Sobre da referência: sem fundo próprio — o texto flutua sobre o
 * retrato fixo desfocado. Label branca, statement grande em cinza com
 * destaques brancos, e três parágrafos.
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
              Sou engenheiro de&nbsp;software e&nbsp;web developer de&nbsp;Pernambuco,
              especializado em&nbsp;<span className="text-ink">desenvolvimento&nbsp;web</span> e&nbsp;
              <span className="text-ink">produtos&nbsp;digitais</span>, com foco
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
              do&nbsp;banco de&nbsp;dados ao&nbsp;deploy —
              unindo engenharia e&nbsp;cuidado com&nbsp;a&nbsp;experiência
              no&nbsp;mesmo processo.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="type-body text-grey-light">
              Nesse caminho criei projetos para escolas, joalherias, perfumarias,
              marcenarias e&nbsp;fotógrafas, como InfoPlay, Infoway Pro, A&nbsp;Pequena
              de&nbsp;Ouro, Lins Perfumaria e&nbsp;Glória Eliza — cada um com uma identidade
              digital própria.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="type-body text-grey-light">
              “Tudo o que fizerem, façam de todo o coração, como para o Senhor.”
              <span className="mt-2 block text-ink">Colossenses 3:23</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
