import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Noindex } from './PropostaPage'

/*
 * Passagem secreta: abre com 3 cliques seguidos no horário do rodapé (desktop).
 * Não é proteção: quem souber o endereço /painel também entra. As páginas daqui
 * não guardam dados sensíveis, e os painéis de fora pedem login próprio.
 * Para adicionar um atalho, acrescente uma linha em GRUPOS.
 */
// `to` = rota deste app React; `href` = página estática ou outro site (abre recarregando)
const GRUPOS = [
  {
    titulo: 'Arsenal 2x7',
    itens: [
      { nome: 'Arsenal de efeitos', desc: 'Hero sections, componentes e animações com prompt e código.', href: '/arsenal/index.html' },
      { nome: 'Arsenal de cores', desc: 'Paletas prontas por nicho, com prévia e CSS para copiar.', href: '/arsenal/cores.html' },
      { nome: 'Guia de motion', desc: 'Estudo de easing, duração, performance e prompts.', href: '/arsenal/guia.html' },
      { nome: 'Arsenal de slides', desc: 'Estruturas, estilos e elementos de apresentação.', href: '/arsenal-slides/index.html' },
    ],
  },
  {
    titulo: 'Orçamentos',
    itens: [
      { nome: 'Menu de entrada', desc: 'Primeira página do site, com os cartões.', to: '/' },
      { nome: 'Criar orçamento', desc: 'Monta uma proposta avulsa e gera o link para o cliente.', to: '/criar-orcamento' },
      { nome: 'Orçamento (catálogo)', desc: 'Página de pacotes e extras para o cliente montar sozinho.', to: '/orcamento' },
    ],
  },
  {
    titulo: 'InfoPlay · painel da escola',
    itens: [
      { nome: 'Estrutura dos cursos', desc: 'Cursos, trilhas e lições do app.', href: 'https://www.infoplaypro.com/painel/cursos' },
      { nome: 'Questões', desc: 'Banco de perguntas das lições e desafios.', href: 'https://www.infoplaypro.com/painel/questoes' },
      { nome: 'Atividades', desc: 'Atividades práticas enviadas pelos alunos.', href: 'https://www.infoplaypro.com/painel/atividades' },
      { nome: 'Alunos e turmas', desc: 'Visão geral, engajamento e ranking.', href: 'https://www.infoplaypro.com/painel' },
    ],
  },
  {
    titulo: 'Infoway Pro Empresa',
    itens: [
      { nome: 'Apresentação de serviços', desc: 'Portfólio para empresas.', href: '/infoway-empresa/apresentacao.html' },
      { nome: 'Revista', desc: 'Revista Infoway Pro Empresa.', href: '/infoway-empresa/revista.html' },
    ],
  },
  {
    titulo: 'Painéis de clientes',
    itens: [
      { nome: 'Glória Eliza · painel', desc: 'Sessões de fotos, seleção dos clientes e entrega.', href: 'https://www.gloriaelizaphoto.online/admin' },
    ],
  },
  {
    titulo: 'Bastidores',
    itens: [
      { nome: 'Vercel', desc: 'Publicação dos sites, uso e domínios.', href: 'https://vercel.com/dashboard' },
      { nome: 'GitHub · portfólio', desc: 'Código deste site.', href: 'https://github.com/leandr0x7/MeuPortifolio' },
    ],
  },
]

const card = 'group flex items-start justify-between gap-6 rounded-lg border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-accent'

export default function PainelPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1040px] px-5 pb-32 pt-32 md:pt-40">
      <Noindex />
      <p className="type-label text-accent">Passagem secreta</p>
      <h1 className="mt-4 font-display text-[clamp(36px,6vw,64px)] font-bold leading-[1.05] tracking-tight text-ink">Painéis</h1>
      <p className="type-body mt-4 max-w-[560px] text-grey-light">Atalhos para as ferramentas que não aparecem no site.</p>

      {GRUPOS.map((g) => (
        <section key={g.titulo} className="mt-14">
          <h2 className="type-label-xs border-b border-white/10 pb-3 text-grey">{g.titulo}</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {g.itens.map((it) => {
              const corpo = (
                <>
                  <div>
                    <p className="type-h6 text-ink">{it.nome}</p>
                    <p className="type-body mt-1 text-grey-light">{it.desc}</p>
                  </div>
                  <ArrowUpRight size={18} className="mt-1 shrink-0 text-grey transition-colors group-hover:text-accent" />
                </>
              )
              return it.to ? (
                <Link key={it.nome} to={it.to} className={card}>{corpo}</Link>
              ) : (
                <a key={it.nome} href={it.href} target="_blank" rel="noreferrer" className={card}>{corpo}</a>
              )
            })}
          </div>
        </section>
      ))}
    </main>
  )
}
