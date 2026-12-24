import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Reveal from '../components/folio/Reveal'
import BotaoCurtir from '../components/folio/BotaoCurtir'
import Carousel from '../components/folio/Carousel'
import FeatureTicker from '../components/folio/FeatureTicker'
import LaptopMockup from '../components/portfolio/LaptopMockup'
import PhoneMockup from '../components/portfolio/PhoneMockup'
import { getNextProject } from '../data/projects'
import { useVisita } from '../data/curtidas'
import { getCaseStudy } from '../data/caseStudies'

/*
 * Página de estudo de caso — réplica estrutural das páginas de projeto da
 * referência (drukarov.com/crave): hero, overview + meta, estrutura,
 * design system (tipografia + paleta), design visual, features, letreiro,
 * carrossel, mobile, imagem full-bleed com parallax, resultados e
 * rodapé "próximo projeto".
 *
 * Todo o conteúdo vem de src/data/caseStudies.js (edite os textos lá).
 * Seções ausentes nos dados simplesmente não renderizam.
 */

/* wrapper de largura padrão da referência */
function Container({ className = '', children }) {
  return <div className={`mx-auto w-[88%] md:w-[72%] ${className}`}>{children}</div>
}

/* label pequeno + título de seção, padrão repetido na página inteira */
function SectionHeading({ label, title, text }) {
  return (
    <div className="max-w-[720px]">
      <Reveal>
        <p className="type-label text-grey-light">{label}</p>
      </Reveal>
      {title && (
        <Reveal delay={0.06}>
          <h3 className="type-h5 mt-4 text-ink">{title}</h3>
        </Reveal>
      )}
      {text && (
        <Reveal delay={0.12}>
          <p className="type-body mt-6 text-grey-light">{text}</p>
        </Reveal>
      )}
    </div>
  )
}

/* imagem full-bleed com parallax sutil no scroll */
function FullBleed({ src, alt }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <div ref={ref} className="relative aspect-video overflow-hidden md:aspect-auto md:h-[80vh]">
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y }}
        className="absolute inset-0 h-full w-full scale-[1.18] object-cover"
      />
    </div>
  )
}

/* Blocos alternados de texto + mídia (features e processo usam o mesmo formato). */
function FeatureBlocks({ items }) {
  return (
    <>
    {items.map((feature, i) => (
      <div
        key={feature.title}
        className={`grid grid-cols-1 items-center gap-10 md:gap-16 ${
          feature.image || feature.images ? 'md:grid-cols-2' : ''
        } ${
          i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
        }`}
      >
        {feature.images ? (
          /* várias telas do app lado a lado, em molduras de celular */
          <Reveal className="flex flex-wrap justify-center gap-3 md:gap-4">
            {feature.images.map((src) => (
              <PhoneMockup
                key={src}
                src={src}
                alt={feature.title}
                className={feature.images.length > 3 ? 'basis-[45%]' : 'flex-1'}
              />
            ))}
          </Reveal>
        ) : feature.image ? (
          <Reveal className="overflow-hidden rounded-lg">
            {/\.(mp4|webm)$/i.test(feature.image) ? (
              /* gravação de tela: inteira, sem corte; clique abre em tela cheia */
              <video
                src={feature.image}
                aria-label={feature.title}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                onClick={(e) => e.currentTarget.requestFullscreen?.()}
                className="aspect-video w-full cursor-zoom-in object-cover"
              />
            ) : (
            <motion.img
              src={feature.image}
              alt={feature.title}
              loading="lazy"
              className="aspect-video w-full object-cover"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            )}
          </Reveal>
        ) : null}
        <div>
          <Reveal>
            <p className="type-label-xs text-grey">
              {String(i + 1).padStart(2, '0')}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h3 className="type-h5 mt-4 text-ink">{feature.title}</h3>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="type-body mt-6 text-grey-light">{feature.text}</p>
          </Reveal>
        </div>
      </div>
    ))}
    </>
  )
}

export default function ProjectPage({ project }) {
  const next = getNextProject(project.slug)
  const cs = getCaseStudy(project.slug)
  useVisita(project.slug)
  /* montagens de telas de app não podem ser cortadas: contain sobre o fundo do app */
  const fit = project.device === 'mobile' ? 'object-contain bg-[#13132b]' : 'object-cover'

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen bg-bg text-ink"
    >
      {/* ── hero ── */}
      <header className="mx-auto w-[88%] pb-16 pt-40 md:w-[72%]">
        <Reveal>
          <Link
            to="/portfolio#work"
            className="type-label-xs mb-10 inline-flex items-center gap-2 text-grey-light transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} />
            Voltar aos projetos
          </Link>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="type-label text-grey-light">
            {project.category} · {project.year}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="type-display mt-4 text-ink">{project.title}</h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="type-body mt-8 max-w-[720px] text-grey-light">{project.intro}</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="type-label inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-bg transition-opacity duration-300 hover:opacity-80"
            >
              Ver site online <ArrowUpRight size={16} />
            </a>
          )}
          <BotaoCurtir project={project} />
        </Reveal>
      </header>

      {/* screenshot em destaque — phone para mobile, notebook para web */}
      {project.device === 'mobile' ? (
        <Reveal className="mx-auto flex w-[92%] justify-center md:w-[80%]">
          <PhoneMockup src={project.image} alt={`Screenshot do projeto ${project.title}`} />
        </Reveal>
      ) : (
        <Reveal className="mx-auto w-[92%] max-w-[1100px] md:w-[80%]">
          <LaptopMockup src={project.image} alt={`Screenshot do projeto ${project.title}`} />
        </Reveal>
      )}

      {/* ── overview + meta (papel · timeline · plataforma) ── */}
      {cs?.overview && (
        <Container className="pt-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_280px] md:gap-20">
            <Reveal>
              <p className="type-label text-grey-light">Overview</p>
              <h5 className="type-h5 mt-6 text-ink">{cs.overview.text}</h5>
            </Reveal>
            <div className="flex flex-col gap-8">
              {[
                ['Papel', cs.overview.role],
                ['Timeline', cs.overview.timeline],
                ['Plataforma', cs.overview.platform],
                ['Stack', project.stack.join(' · ')],
              ].map(([label, value], i) => (
                <Reveal key={label} delay={0.05 * i}>
                  <span className="hairline mb-4 block" />
                  <p className="type-label-xs text-grey">{label}</p>
                  <p className="type-body mt-1 text-ink">{value}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      )}

      {/* ── tour em vídeo: só baixa quando o visitante dá play ── */}
      {cs?.tour && (
        <Container className="pt-32">
          <SectionHeading label="Tour" title={cs.tour.title} text={cs.tour.text} />
          <Reveal className="mt-14 overflow-hidden rounded-lg bg-black">
            <video
              src={cs.tour.video}
              poster={cs.tour.poster}
              controls
              preload="none"
              playsInline
              className="block h-auto w-full"
            />
          </Reveal>
        </Container>
      )}

      {/* ── o site inteiro em vídeo, com link para ver online ── */}
      {cs?.siteVideo && (
        <Container className="pt-32">
          <SectionHeading label="Site completo" title={cs.siteVideo.title} text={cs.siteVideo.text} />
          <Reveal className="mt-14 overflow-hidden rounded-lg bg-black">
            <video
              src={cs.siteVideo.video}
              poster={cs.siteVideo.poster}
              controls
              preload="none"
              playsInline
              className="block h-auto w-full"
            />
          </Reveal>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="type-label mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-bg transition-opacity duration-300 hover:opacity-80"
            >
              Ver site online <ArrowUpRight size={16} />
            </a>
          )}
        </Container>
      )}

      {/* ── estrutura (texto + imagem larga) ── */}
      {cs?.structure && (
        <Container className="pt-32">
          <SectionHeading
            label="Estrutura"
            title={cs.structure.title}
            text={cs.structure.text}
          />
          <Reveal className="mt-14 overflow-hidden rounded-lg">
            <img
              src={cs.structure.image}
              alt={`Estrutura do projeto ${project.title}`}
              loading="lazy"
              className={`aspect-video w-full ${fit}`}
            />
          </Reveal>
        </Container>
      )}

      {/* ── design system: tipografia + paleta ── */}
      {cs?.design && (
        <Container className="pt-32">
          <SectionHeading
            label="Design System"
            title="Tipografia e cor"
            text="Os fundamentos visuais que mantêm a consistência do projeto em todas as telas."
          />

          {/* tipografia */}
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
            {cs.design.typography.map((font, i) => (
              <Reveal key={font.name} delay={i * 0.08}>
                <div className="rounded-lg border border-white/10 p-8 md:p-10">
                  <p className="type-label-xs text-grey">{font.role}</p>
                  <p className="mt-6 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
                    {font.name}
                  </p>
                  <p className="type-body mt-4 text-grey-light">
                    AaBbCc · 0123456789
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* paleta principal */}
          <Reveal className="mt-16">
            <p className="type-label-xs text-grey">{cs.design.palette.label}</p>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {cs.design.palette.main.map((color, i) => (
              <Reveal key={color.hex} delay={i * 0.06}>
                <div
                  className="h-32 rounded-lg border border-white/10 md:h-44"
                  style={{ backgroundColor: color.hex }}
                />
                <p className="type-h6 mt-3 text-ink">{color.name}</p>
                <p className="type-label-xs text-grey">{color.hex}</p>
              </Reveal>
            ))}
          </div>

          {/* paleta de apoio (opcional) */}
          {cs.design.palette.support && (
            <>
              <Reveal className="mt-14">
                <p className="type-label-xs text-grey">{cs.design.palette.supportLabel}</p>
              </Reveal>
              <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                {cs.design.palette.support.map((color, i) => (
                  <Reveal key={color.hex} delay={i * 0.06}>
                    <div
                      className="h-20 rounded-lg border border-white/10 md:h-28"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="type-h6 mt-3 text-ink">{color.name}</p>
                    <p className="type-label-xs text-grey">{color.hex}</p>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </Container>
      )}

      {/* ── design visual (texto + grid de telas desktop) ── */}
      {cs?.visual && (
        <Container className="pt-32">
          <SectionHeading label="Design Visual" title={cs.visual.title} text={cs.visual.text} />
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
            {cs.visual.images.map((src, i) => (
              <Reveal key={src} delay={i * 0.08} className="overflow-hidden rounded-lg">
                <motion.img
                  src={src}
                  alt={`Tela do projeto ${project.title}`}
                  loading="lazy"
                  className={`aspect-video w-full ${fit}`}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      )}

      {/* ── o desafio / a solução (dados originais do projeto) ── */}
      <Container className="flex flex-col gap-20 pt-32">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[240px_1fr] md:gap-16">
          <Reveal>
            <p className="type-label text-ink">O desafio</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h5 className="type-h5 text-grey">{project.challenge}</h5>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[240px_1fr] md:gap-16">
          <Reveal>
            <p className="type-label text-ink">A solução</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h5 className="type-h5 text-grey">{project.solution}</h5>
          </Reveal>
        </div>
      </Container>

      {/* ── features (blocos alternados de texto + imagem) ── */}
      {cs?.features && (
        <Container className="flex flex-col gap-24 pt-32">
          <FeatureBlocks items={cs.features} />
        </Container>
      )}

      {/* ── processo em destaque: passo a passo de como o sistema funciona ── */}
      {cs?.process && (
        <Container className="pt-40">
          <SectionHeading label={cs.process.label || 'Como funciona'} title={cs.process.title} text={cs.process.text} />
          <div className="mt-20 flex flex-col gap-24">
            <FeatureBlocks items={cs.process.steps} />
          </div>
        </Container>
      )}

      {/* ── letreiro infinito de features ── */}
      {cs?.ticker && (
        <div className="pt-32">
          <FeatureTicker items={cs.ticker} />
        </div>
      )}

      {/* ── carrossel (drag + autoplay) ── */}
      {cs?.carousel && (
        <Container className="pt-32">
          <SectionHeading
            label="Galeria"
            title={cs.carousel.title}
            text={cs.carousel.text}
          />
          <Reveal className="mt-14">
            <Carousel images={cs.carousel.images} title={project.title} fit={fit} />
          </Reveal>
        </Container>
      )}

      {/* ── mobile (texto + grid de telas verticais) ── */}
      {cs?.mobile && (
        <Container className="pt-32">
          <SectionHeading
            label={cs.mobile.label || (project.device === 'mobile' ? 'App' : 'Responsivo')}
            title={cs.mobile.title}
            text={cs.mobile.text}
          />
          {cs.mobile.video && (
            <Reveal className="mx-auto mt-14 w-full max-w-[320px] overflow-hidden rounded-[28px] border border-white/15 bg-black">
              <video
                src={cs.mobile.video}
                poster={cs.mobile.poster}
                controls
                preload="none"
                playsInline
                className="block aspect-[4/9] w-full"
              />
            </Reveal>
          )}
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {cs.mobile.images.map((src, i) => (
              <Reveal key={src} delay={i * 0.08}>
                {project.device === 'mobile' ? (
                  <PhoneMockup
                    src={src}
                    alt={`Tela do app ${project.title}`}
                    className="max-w-[240px] md:max-w-none"
                  />
                ) : (
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={src}
                      alt={`Tela mobile do projeto ${project.title}`}
                      loading="lazy"
                      className="aspect-[9/19.5] w-full object-cover"
                    />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      )}

      {/* ── imagem full-bleed com parallax ── */}
      {cs?.fullBleed && (
        <div className="pt-32">
          <FullBleed src={cs.fullBleed.image} alt={`Imagem do projeto ${project.title}`} />
        </div>
      )}

      {/* ── resultados + estatísticas ── */}
      {cs?.results && (
        <Container className="pt-32">
          <SectionHeading label="Resultados" text={cs.results.text} />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-white/10 md:grid-cols-3">
            {cs.results.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} className="bg-bg">
                <div className="flex h-full flex-col gap-3 p-10">
                  <p className="font-display text-5xl font-bold tracking-tight text-ink md:text-6xl">
                    {stat.value}
                  </p>
                  <p className="type-body text-grey-light">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      )}

      {/* ── próximo projeto ── */}
      <Link to={`/${next.slug}`} className="group relative mt-32 block overflow-hidden">
        <span className="hairline absolute left-0 top-0" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <img
            src={next.image}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-full w-full scale-110 object-cover transition-transform duration-700 group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-bg/60" />
        </div>
        <div className="relative mx-auto flex w-[88%] flex-col items-center gap-4 py-24 text-center md:w-[72%]">
          <p className="type-label text-grey-light transition-colors duration-500 group-hover:text-ink">
            Próximo projeto
          </p>
          <h2 className="type-display text-ink">{next.title}</h2>
        </div>
      </Link>
    </motion.main>
  )
}
