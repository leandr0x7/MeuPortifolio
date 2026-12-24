import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { BASES } from '../../data/servicos'

/*
 * Serviços + método: cada item tem um desenho em SVG que mostra a ideia em movimento.
 * As animações (classes sv-*) estão em index.css; com "reduzir movimento" ligado, o
 * desenho aparece pronto e parado. `tipo` é o pacote em data/servicos.js: abre o
 * orçamento já nele, e dali vêm os exemplos de cada serviço.
 */
const Desenho = ({ children, w = 104, className }) => (
  <svg viewBox={`0 0 ${w} 48`} fill="none" aria-hidden className={`overflow-visible ${className}`}>{children}</svg>
)
const caixa = { rx: 3, stroke: 'currentColor', strokeWidth: 1.5 }

/* cursor clica no botão e a venda sobe */
const Venda = (p) => (
  <Desenho {...p}>
    <text className="sv-venda" x="36" y="11" textAnchor="middle" fill="var(--color-accent)" fontSize="11" fontWeight="700">+1 venda</text>
    <rect className="sv-botao" x="4" y="18" width="64" height="22" rx="11" fill="currentColor" />
    <path className="sv-cursor" d="M0 0l4.6 13.4 2.7-5.6 5.8-2.2z" fill="var(--color-bg)" stroke="currentColor" strokeWidth="1.2" />
  </Desenho>
)

/* página principal se liga às outras */
const Paginas = (p) => (
  <Desenho {...p}>
    <rect x="40" y="3" width="24" height="13" rx="3" fill="currentColor" />
    <path className="sv-traco" pathLength="1" d="M52 16v8M52 24H15v7M52 24v7M52 24h37v7" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.5" />
    {[3, 40, 77].map((x, i) => <rect key={x} className="sv-surge" style={{ '--i': i }} x={x} y="31" width="24" height="14" {...caixa} />)}
  </Desenho>
)

/* produto cai na sacola e o contador aparece */
const Sacola = (p) => (
  <Desenho {...p}>
    <rect className="sv-produto" x="45" y="2" width="14" height="14" rx="3" fill="var(--color-accent)" />
    <path d="M36 21h32l3 24H33z" fill="var(--color-bg)" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M45 26c0 9 14 9 14 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <g className="sv-conta">
      <circle cx="71" cy="21" r="8" fill="currentColor" />
      <text x="71" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-bg)">1</text>
    </g>
  </Desenho>
)

/* painel com os números subindo */
const Painel = (p) => (
  <Desenho {...p}>
    <rect x="4" y="3" width="96" height="42" {...caixa} />
    <path d="M26 3v42" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5" />
    {[12, 20, 28].map((y) => <rect key={y} x="10" y={y} width="10" height="3" rx="1.5" fill="currentColor" opacity=".5" />)}
    {[14, 21, 17, 29].map((h, i) => (
      <rect key={i} className="sv-barra" style={{ '--i': i }} x={36 + i * 15} y={39 - h} width="9" height={h} rx="2" fill={i === 3 ? 'var(--color-accent)' : 'currentColor'} />
    ))}
  </Desenho>
)

/* o cliente escolhe a peça e a mensagem chega */
const Vitrine = (p) => (
  <Desenho {...p}>
    {[4, 30, 56].map((x) => <g key={x}><rect x={x} y="6" width="21" height="24" {...caixa} /><rect x={x} y="35" width="14" height="3" rx="1.5" fill="currentColor" opacity=".5" /></g>)}
    <g className="sv-conta">
      <path d="M72 24h22a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6H80l-7 5v-5a6 6 0 0 1-5-6v-5a6 6 0 0 1 4-6z" fill="currentColor" stroke="var(--color-bg)" strokeWidth="1.5" />
      <path d="M76 30h16M76 35h10" stroke="var(--color-bg)" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  </Desenho>
)

/* o texto se escreve e é publicado */
const Blog = (p) => (
  <Desenho {...p}>
    <rect x="14" y="2" width="76" height="44" {...caixa} />
    {[[8, 34, 5, 1], [18, 62, 3, 0.55], [25, 62, 3, 0.55], [32, 26, 3, 0.55]].map(([y, w, h, o], i) => (
      <rect key={y} className="sv-encaixa" style={{ '--i': i, '--o': o }} x="21" y={y} width={w} height={h} rx="1.5" fill="currentColor" opacity={o} />
    ))}
    <rect className="sv-botao" x="62" y="33" width="21" height="8" rx="4" fill="currentColor" />
  </Desenho>
)

/* controles se ajustando ao jeito do negócio */
const Ajustes = (p) => (
  <Desenho {...p}>
    {[8, 24, 40].map((y, i) => (
      <g key={y}>
        <path d={`M22 ${y}h60`} stroke="currentColor" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
        <circle className="sv-ajuste" style={{ '--i': i }} cx="52" cy={y} r="6" fill="currentColor" />
      </g>
    ))}
  </Desenho>
)

/* o aviso vai sozinho de um programa para o outro */
const Automacao = (p) => (
  <Desenho {...p}>
    <rect x="4" y="11" width="26" height="26" {...caixa} rx="6" />
    <rect x="74" y="11" width="26" height="26" {...caixa} rx="6" />
    <path d="M34 24h36" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="3 4" />
    <circle cx="17" cy="24" r="4" fill="currentColor" />
    <path d="M81 24l4 4 8-8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <circle className="sv-recado" cx="52" cy="24" r="4.5" fill="currentColor" />
  </Desenho>
)

/* calculadora mostra o resultado */
const Calculadora = (p) => (
  <Desenho {...p}>
    <rect x="33" y="1" width="38" height="46" {...caixa} rx="5" />
    <rect x="38" y="6" width="28" height="11" rx="2" fill="currentColor" opacity=".2" />
    <rect className="sv-campo" style={{ '--i': 0 }} x="42" y="10" width="20" height="3.5" rx="1.75" fill="currentColor" />
    {[22, 30, 38].flatMap((y) => [38, 48.5, 59].map((x) => <rect key={x + '-' + y} x={x} y={y} width="7" height="5" rx="1.5" fill="currentColor" opacity={x === 59 && y === 38 ? 1 : 0.45} />))}
  </Desenho>
)

/* o navegador preenche o formulário */
const Extensao = (p) => (
  <Desenho {...p}>
    <rect x="8" y="2" width="88" height="44" {...caixa} />
    <path d="M8 12h88" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.5" />
    <rect className="sv-botao" x="84" y="4.5" width="7" height="5" rx="1.5" fill="currentColor" />
    {[17, 26, 35].map((y, i) => (
      <g key={y}>
        <rect x="16" y={y} width="72" height="6" rx="2" fill="currentColor" opacity=".16" />
        <rect className="sv-campo" style={{ '--i': i }} x="16" y={y} width={[58, 40, 66][i]} height="6" rx="2" fill="currentColor" />
      </g>
    ))}
  </Desenho>
)

const Conversa = (p) => (
  <Desenho {...p}>
    <rect x="1" y="4" width="54" height="17" rx="8" fill="currentColor" opacity=".3" />
    <g className="sv-resposta">
      <rect x="40" y="27" width="48" height="17" rx="8" fill="currentColor" />
      {[54, 64, 74].map((x, i) => <circle key={x} className="sv-ponto" style={{ '--i': i }} cx={x} cy="35.5" r="2.4" fill="var(--color-bg)" />)}
    </g>
  </Desenho>
)

const Estrutura = (p) => (
  <Desenho {...p}>
    {[[1, 3, 86, 10, 1], [1, 18, 52, 10, 0.9], [58, 18, 29, 10, 0.5], [1, 33, 86, 10, 0.25]].map(([x, y, w, h, o], i) => (
      <rect key={i} className="sv-encaixa" style={{ '--i': i, '--o': o }} x={x} y={y} width={w} height={h} rx="3" fill="currentColor" opacity={o} />
    ))}
  </Desenho>
)

const Criacao = (p) => (
  <Desenho {...p}>
    <rect className="sv-tela" x="2" y="4" width="70" height="38" {...caixa} fill="currentColor" fillOpacity=".14" />
    <rect className="sv-alca" x="68" y="38" width="8" height="8" rx="1" fill="var(--color-accent)" />
  </Desenho>
)

const Entrega = (p) => (
  <Desenho {...p}>
    <circle cx="25" cy="24" r="22" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />
    <path className="sv-volta" pathLength="1" d="M25 2a22 22 0 1 1 0 44a22 22 0 1 1 0-44" stroke="currentColor" strokeWidth="1.5" />
    <path className="sv-certo" pathLength="1" d="M15 25l7 7 13-15" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Desenho>
)

const SERVICOS = [
  {
    grupo: 'Para aparecer e ser escolhido',
    itens: [
      { nome: 'Página de vendas', desc: 'Você paga anúncio e o clique não vira cliente? Uma página só, com um único caminho: te chamar, deixar o contato ou comprar.', tipo: 'landing', D: Venda },
      { nome: 'Site institucional', desc: 'Quem ouve falar de você pesquisa antes de ligar. O site mostra quem você é, o que faz e por que dá para confiar.', tipo: 'institucional', D: Paginas },
      { nome: 'Catálogo com WhatsApp', desc: 'Chega de responder "quanto custa?" o dia todo. O cliente vê as peças, escolhe e já chama com a mensagem pronta.', tipo: 'vitrine', D: Vitrine },
      { nome: 'Site que você mesmo atualiza', desc: 'Publique novidades, fotos e textos com a facilidade de uma rede social, sem depender de programador.', tipo: 'blog', D: Blog },
    ],
  },
  {
    grupo: 'Para vender e organizar',
    itens: [
      { nome: 'Loja virtual', desc: 'A loja física fecha, a venda não. O cliente escolhe, paga por Pix ou cartão e você só separa o pedido.', tipo: 'loja', D: Sacola },
      { nome: 'Loja sob medida', desc: 'Para quem já vende e esbarrou nos limites da loja pronta: preços, estoque e pedidos funcionando do seu jeito.', tipo: 'lojamedida', D: Ajustes },
      { nome: 'Sistema para a sua empresa', desc: 'Clientes, pedidos, agenda e financeiro saem do caderno e das planilhas. Cada pessoa vê só o que pode ver.', tipo: 'sistema', D: Painel },
    ],
  },
  {
    grupo: 'Para ganhar tempo gastando menos',
    itens: [
      { nome: 'Automação de tarefas', desc: 'O pedido chega, a mensagem sai e a planilha atualiza, sem ninguém copiar e colar.', tipo: 'automacao', D: Automacao },
      { nome: 'Calculadoras e geradores', desc: 'O cliente faz a conta ou recebe o orçamento na hora, enquanto o interesse ainda está quente.', tipo: 'ferramenta', D: Calculadora },
      { nome: 'Extensão para o navegador', desc: 'Um botão que preenche, copia e confere por você nos sites que sua equipe usa todo dia.', tipo: 'extensao', D: Extensao },
    ],
  },
]
const exemplos = (tipo, nome) => BASES.find((b) => b.id === tipo).variants.map((v) => v.name).filter((n) => n !== nome)

const TAMBEM = [
  { nome: 'Endereço próprio', desc: 'Site e e-mail com o nome da sua empresa, e não um endereço genérico.' },
  { nome: 'Google', desc: 'Site preparado para ser encontrado por quem já procura o que você vende.' },
  { nome: 'Pagamento e entrega', desc: 'Pix, cartão e cálculo de frete funcionando dentro do site.' },
  { nome: 'Mensagens automáticas', desc: 'Avisos de pedido e respostas no WhatsApp e no e-mail, na hora certa.' },
  { nome: 'Treinamento', desc: 'Aulas práticas para você e sua equipe usarem tudo sem medo.' },
  { nome: 'Cuidado todo mês', desc: 'Site no ar, cópia de segurança e pequenas mudanças, com um plano mensal.' },
]

const PASSOS = [
  { nome: 'Conversa', desc: 'Você conta como o negócio funciona e onde está perdendo cliente.', D: Conversa },
  { nome: 'Estrutura', desc: 'Definimos o que cada página precisa dizer, e em que ordem.', D: Estrutura },
  { nome: 'Criação', desc: 'O projeto ganha as cores, as fotos e o jeito da sua marca.', D: Criacao },
  { nome: 'Entrega', desc: 'Tudo testado no celular e no computador, e publicado.', D: Entrega },
]

/* luz que acompanha o mouse dentro do painel */
const seguir = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const titulo = 'mt-3 font-display text-[clamp(34px,5.4vw,64px)] font-bold leading-[1.05] tracking-[-0.03em] text-ink'

export default function ServicesSection() {
  return (
    <section id="services" className="relative z-10 bg-bg py-20 md:py-32">
      <div
        onPointerMove={seguir}
        className="sv-painel relative mx-auto w-[94%] max-w-[1120px] overflow-hidden rounded-[28px] px-5 py-14 text-ink md:w-[82%] md:rounded-[36px] md:px-16 md:py-20"
      >
        <span aria-hidden className="noise-overlay pointer-events-none absolute inset-0 opacity-[.12] mix-blend-overlay" />
        <span aria-hidden className="sv-luz pointer-events-none absolute inset-0" />

        <div className="relative">
          <Reveal>
            <p className="type-label-xs text-ink/70">Serviços</p>
            <h2 className={titulo}>O que eu faço</h2>
          </Reveal>

          {SERVICOS.map(({ grupo, itens }) => (
            <div key={grupo} className="mt-12 md:mt-16">
              <Reveal><h3 className="type-label pb-5 text-accent">{grupo}</h3></Reveal>
              <ul className="border-b border-white/15">
                {itens.map(({ nome, desc, tipo, D }) => (
                  <li key={tipo} className="border-t border-white/15">
                    <Reveal y={20}>
                      <Link to={`/orcamento?tipo=${tipo}`} className="group block py-6 md:py-8">
                        <span className="flex items-center gap-4 md:gap-8">
                          <span className="min-w-0 flex-1 transition-transform duration-500 ease-out group-hover:translate-x-3">
                            <span className="block font-display text-[clamp(20px,2.6vw,30px)] font-bold leading-tight tracking-[-0.02em]">{nome}</span>
                            <span className="mt-2 block max-w-[560px] text-[15px] leading-relaxed text-ink/75">{desc}</span>
                          </span>
                          <D className="w-[76px] shrink-0 md:w-[118px]" />
                          <ArrowUpRight size={20} aria-hidden className="hidden shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent sm:block" />
                        </span>
                        <span className="mt-4 flex flex-wrap gap-2">
                          {exemplos(tipo, nome).map((e) => <span key={e} className="rounded-full border border-white/15 px-3 py-1 text-[13px] text-ink/70">{e}</span>)}
                        </span>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <Reveal className="mt-20 md:mt-28">
            <p className="type-label-xs text-ink/70">Junto com o projeto</p>
            <h2 className={titulo}>Também cuido disso</h2>
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {TAMBEM.map(({ nome, desc }, i) => (
              <li key={nome} className="border-t border-white/20 pt-5">
                <Reveal delay={(i % 3) * 0.08} y={20}>
                  <h3 className="font-display text-[20px] font-bold tracking-[-0.02em]">{nome}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{desc}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-20 md:mt-28">
            <p className="type-label-xs text-ink/70">Como funciona</p>
            <h2 className={titulo}>Da conversa à entrega</h2>
          </Reveal>

          <ol className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {PASSOS.map(({ nome, desc, D }, i) => (
              <li key={nome} className="border-t border-white/20 pt-6">
                <Reveal delay={i * 0.08} y={20}>
                  <D w={90} className="h-[52px]" />
                  <p className="mt-6 text-[13px] text-ink/60">0{i + 1}</p>
                  <h3 className="mt-1 font-display text-[22px] font-bold tracking-[-0.02em]">{nome}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
