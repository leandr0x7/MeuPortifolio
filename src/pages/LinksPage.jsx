import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Tecido from '../components/folio/Tecido'
import { CONFIG } from '../data/servicos'

/*
 * Menu de entrada do site (e link da bio do Instagram).
 * Portfólio: foto à esquerda e as telas dos sites passando à direita.
 * Arsenal: efeitos da biblioteca passando, cada um funcionando na sua telinha.
 * Animações: classes mn-* em index.css. Imagens e vídeo: public/links.
 */
const COLUNAS = [
  ['gloria-eliza', 'bell-modas', 'a-pequena-de-ouro'],
  ['lins-perfumaria', 'infoway-pro', 'moveis-planejados'],
]

const cartao = 'group relative block aspect-[1.22/1] w-full overflow-hidden rounded-[20px] border border-white/15 shadow-2xl shadow-black/50 sm:aspect-[2.05/1]'

function Portfolio() {
  return (
    <Link to="/portfolio" className={`${cartao} bg-black text-ink transition-transform duration-300 hover:-translate-y-1`}>
      <span aria-hidden className="mn-telas absolute inset-y-0 right-0 flex w-[58%] justify-end">
        <span className="absolute -inset-y-[18%] right-[-7%] flex w-full rotate-[8deg] gap-2">
          {COLUNAS.map((col, i) => (
            <span key={i} className="block w-1/2">
              {/* lista repetida: ao andar metade, o laço recomeça sem salto */}
              <span className={`block ${i ? 'mn-desce' : 'mn-sobe'}`}>
                {[...col, ...col, ...col, ...col].map((s, k) => (
                  <img key={k} src={`/links/${s}.webp`} alt="" className="mb-2 block w-full rounded-md" />
                ))}
              </span>
            </span>
          ))}
        </span>
      </span>
      <img src="/portrait.png" alt="" className="mn-foto absolute inset-y-0 left-0 h-full w-[56%] object-cover object-[50%_24%] sm:w-[48%]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black via-black/35 via-30% to-transparent to-60%" />
      <span className="absolute bottom-5 left-5 sm:bottom-7 sm:left-8">
        <span className="block font-display text-[34px] font-bold leading-none tracking-[-0.03em] sm:text-[46px]">Portfólio</span>
        <span className="mt-2 block text-[14px] text-ink/80 sm:text-[15px]">Conheça meus projetos</span>
      </span>
    </Link>
  )
}

/* As telinhas do arsenal são 4 vídeos com vários efeitos empilhados em cada, e não 25:
   assim o celular não sofre. Gerados por scripts/menu-arsenal.sh.
   PILHAS: por coluna, [número do vídeo, quantos efeitos ele tem]. */
const PILHAS = [[[1, 6], [3, 6]], [[2, 6], [4, 7]]]

function Arsenal() {
  const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <a href="/arsenal/index.html" className={`${cartao} bg-[#0b0b0d] text-ink transition-transform duration-300 hover:-translate-y-1`}>
      <span aria-hidden className="mn-efeitos absolute inset-y-0 right-0 flex w-full justify-end sm:w-[72%]">
        <span className="absolute -inset-y-[18%] right-[-6%] flex w-[94%] -rotate-[8deg] gap-2 sm:w-full">
          {PILHAS.map((pilha, c) => (
            <span key={c} className="block w-1/2">
              <span className={`block ${c ? 'mn-sobe' : 'mn-desce'}`}>
                {[...pilha, ...pilha].map(([n, q], k) => (
                  <span key={k} className="mn-pilha relative block" style={{ '--n': q }}><video src={`/links/efeitos-${n}.mp4`} poster={`/links/efeitos-${n}.webp`} autoPlay={!parado} muted loop playsInline width="360" height={q * 232} className="block h-auto w-full" /></span>
                ))}
              </span>
            </span>
          ))}
        </span>
      </span>
      <span className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/90 via-32% to-transparent to-65%" />
      <span className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-7">
        <span className="mn-arsenal block whitespace-nowrap">Arsenal <span className="text-[#d4ff3d]">2x7</span></span>
        <span className="mt-3 flex flex-col gap-1 text-[14px] font-medium leading-snug text-ink sm:text-[15px]">
          {/* "validadas": contraste conferido por src/data/paletas.check.mjs */}
          {['Efeitos prontos para usar', 'Paletas de cores validadas', 'Guia de estudos'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </span>
      </span>
    </a>
  )
}

export default function LinksPage() {
  return (
    <main className="relative isolate mx-auto flex min-h-screen w-full max-w-[680px] flex-col justify-center px-5 py-8">
      {/* só as letras usadas, para a fonte pesar quase nada */}
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Syne:wght@800&text=LeandroArsenl27x&display=swap" />
      <Tecido />
      <h1 className="mn-marca text-center">Leandro 2x7</h1>
      <p className="mt-3 text-center text-[12px] font-medium uppercase tracking-[0.34em] text-ink/80">Desenvolvedor web</p>
      <ul className="mt-7 grid gap-4">
        {[Portfolio, Arsenal].map((Cartao, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Cartao />
          </motion.li>
        ))}
      </ul>
      <p className="mt-4 flex justify-center gap-8">
        <a className="type-label inline-flex min-h-11 items-center text-ink/80 hover:text-ink" href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="type-label inline-flex min-h-11 items-center text-ink/80 hover:text-ink" href="https://www.instagram.com/leandro.2x7" target="_blank" rel="noreferrer">Instagram</a>
      </p>
    </main>
  )
}
