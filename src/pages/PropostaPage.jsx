import { useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { ADDONS, BASES, CONFIG } from '../data/servicos'
import { computeProposta, decodeProposta, opcoesDe } from '../data/proposta'
import Parcelas from '../components/folio/Parcelas'

const brl = (n) => (Number(n) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const UNIDADE = { pág: ' por página', h: ' por hora', '100 produtos': ' a cada 100 produtos' }

/* Extras do catálogo que o cliente pode pedir além do orçado (os que já estão na proposta ficam de fora). */
function Extras({ data, opcoes }) {
  const itens = opcoes.flatMap((o) => o.itens)
  const nomes = new Set(itens.map((i) => (i.nome || '').trim().toLowerCase()))
  // id do pacote: o do catálogo ou, em propostas antigas, pelo nome
  const pacotes = new Set(itens.map((i) => i.pacote || BASES.find((b) => b.name === i.nome)?.id).filter(Boolean))
  const lista = ADDONS.filter((a) => !nomes.has(a.name.toLowerCase()) && (!a.only || a.only.some((id) => pacotes.has(id))))
  const pedir = (a) =>
    `https://wa.me/${CONFIG.whatsapp}?text=` +
    encodeURIComponent(`Olá, ${CONFIG.owner}! Sou ${data.cliente || 'o cliente'} e vi a proposta${data.projeto ? ` "${data.projeto}"` : ''}. Quero incluir: ${a.name}.`)
  return (
    <Bloco titulo="Quer algo a mais no projeto?">
      <p className="type-body -mt-2 mb-6 text-grey-light">Estes extras não estão somados nos valores acima. Se quiser algum, é só pedir que eu incluo.</p>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {lista.map((a) => (
          <li key={a.id} className="flex flex-col gap-2 rounded-lg border border-white/10 p-5">
            <p className="type-h6 text-ink">{a.name}</p>
            <p className="text-[15px] leading-relaxed text-grey-light">{a.desc}</p>
            {a.inc.filter((id) => pacotes.has(id)).map((id) => (
              <p key={id} className="text-[13px] text-accent">Já incluso na {BASES.find((b) => b.id === id).name}</p>
            ))}
            <p className="mt-auto flex items-center justify-between gap-3 pt-2">
              <span className="text-ink">
                {brl(a.price)}
                <span className="text-[13px] text-grey">{UNIDADE[a.unit] || ''}</span>
              </span>
              <a href={pedir(a)} target="_blank" rel="noreferrer" className="type-label-xs text-accent underline underline-offset-4">
                Quero incluir
              </a>
            </p>
          </li>
        ))}
      </ul>
    </Bloco>
  )
}
const fmtData = (d) => (d ? new Date(d + 'T12:00').toLocaleDateString('pt-BR') : '')
// desconto com "pix" ou "à vista" no nome vale só à vista: o cartão parte do valor sem ele
const cardTotal = (q) => q.total + q.abatimentos.filter((d) => /pix|vista/i.test(d.nome || '')).reduce((s, d) => s + d.total, 0)

/* Textos próprios de uma opção (vêm dos modelos prontos): para quem é e a apresentação. */
function Sobre({ o }) {
  return (
    <>
      {o.indicada && <p className="type-body mt-2 text-grey-light">Indicada para: <span className="text-ink">{o.indicada}</span></p>}
      {o.resumo && <p className="type-body mt-4 whitespace-pre-line text-grey-light">{o.resumo}</p>}
    </>
  )
}
/* Observações da opção e o bloco de domínio e hospedagem, em destaque. */
function Notas({ o }) {
  return (
    <>
      {o.obs && <p className="type-body mt-6 whitespace-pre-line text-grey-light">{o.obs}</p>}
      {o.dominio && (
        <div className="mt-6 rounded-lg border border-accent/40 bg-accent/[0.06] p-5">
          <p className="type-label-xs text-accent">Domínio e hospedagem</p>
          <p className="type-body mt-2 whitespace-pre-line text-ink">{o.dominio}</p>
        </div>
      )}
    </>
  )
}

export function Noindex() {
  useEffect(() => {
    const m = document.createElement('meta')
    m.name = 'robots'
    m.content = 'noindex'
    document.head.appendChild(m)
    return () => m.remove()
  }, [])
  return null
}

function Bloco({ titulo, children }) {
  return (
    <section className="border-t border-white/10 py-10">
      <h2 className="type-label mb-6 text-grey-light">{titulo}</h2>
      {children}
    </section>
  )
}

function Info({ pares }) {
  const itens = pares.filter(([, v]) => v)
  if (!itens.length) return null
  return (
    <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {itens.map(([k, v]) => (
        <div key={k}>
          <dt className="type-label-xs text-grey">{k}</dt>
          <dd className="type-body mt-1 text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Lista({ q }) {
  return (
    <ul className="flex flex-col gap-6">
      {q.linhas.map((l, i) => (
        <li key={i}>
          <p className="type-h6 text-ink">
            {Number(l.qtd) > 1 && `${l.qtd}× `}
            {l.nome}
          </p>
          {l.desc && <p className="type-body mt-1 whitespace-pre-line text-grey-light">{l.desc}</p>}
        </li>
      ))}
    </ul>
  )
}

/* Coluna de valores de uma opção: cada item, os descontos dela e o total dela. */
function Valores({ q }) {
  return (
    <div className="flex flex-col gap-2 text-[15px]">
      {q.linhas.map((l, i) => (
        <p key={i} className="flex justify-between gap-4 text-grey-light">
          <span>{l.nome || 'Item'}</span>
          <span className="shrink-0 text-ink">{brl(l.total)}</span>
        </p>
      ))}
      {q.abatimentos.map((d, i) => (
        <p key={i} className="flex justify-between gap-4 text-accent">
          <span>
            {d.nome || 'Desconto'}
            {d.tipo === '%' && ` (${d.valor}%)`}
          </span>
          <span className="shrink-0">−{brl(d.total)}</span>
        </p>
      ))}
    </div>
  )
}

function Itens({ q }) {
  return (
    <>
      <ul className="flex flex-col gap-6">
        {q.linhas.map((l, i) => (
          <li key={i} className="flex items-start justify-between gap-6">
            <div>
              <p className="type-h6 text-ink">
                {Number(l.qtd) > 1 && `${l.qtd}× `}
                {l.nome}
              </p>
              {l.desc && <p className="type-body mt-1 whitespace-pre-line text-grey-light">{l.desc}</p>}
            </div>
            <p className="type-h6 shrink-0 text-ink">{brl(l.total)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6">
        {q.abatimentos.length > 0 && (
          <p className="type-body flex justify-between text-grey-light">
            <span>Subtotal</span> <span>{brl(q.subtotal)}</span>
          </p>
        )}
        {q.abatimentos.map((d, i) => (
          <p key={i} className="type-body flex justify-between gap-6 text-accent">
            <span>
              {d.nome || 'Desconto'}
              {d.tipo === '%' && ` (${d.valor}%)`}
            </span>
            <span className="shrink-0">−{brl(d.total)}</span>
          </p>
        ))}
        <p className="type-h6 flex justify-between text-ink">
          <span>Total</span> <span>{brl(q.total)}</span>
        </p>
      </div>
    </>
  )
}

function zapPara(data, opcao, total) {
  const qual = opcao.nome ? ` a opção "${opcao.nome}"` : ` a proposta${data.projeto ? ` "${data.projeto}"` : ''}`
  return (
    `https://wa.me/${CONFIG.whatsapp}?text=` +
    encodeURIComponent(`Olá, ${CONFIG.owner}! Sou ${data.cliente || 'o cliente'} e escolhi${qual}, de ${brl(total)}. Quero seguir com o projeto.`)
  )
}

const aprovar = 'type-label inline-flex justify-center rounded-full bg-ink px-8 py-4 text-bg transition-opacity duration-300 hover:opacity-80'

/* A proposta como o cliente vê; o criador usa a mesma visão na prévia. */
export function PropostaView({ data, comAprovar = true, compacta = false }) {
  const opcoes = opcoesDe(data)
  const varias = opcoes.length > 1
  const totais = opcoes.map((o) => computeProposta(o))

  return (
    <div>
      <p className="type-label text-accent">Proposta para {data.cliente || 'você'}</p>
      <h1 className="mt-4 font-display text-[clamp(34px,6vw,64px)] font-bold leading-[1.05] tracking-tight text-ink">
        {data.projeto || 'Seu projeto'}
      </h1>
      {data.resumo && <p className="type-body mt-6 max-w-[680px] whitespace-pre-line text-grey-light">{data.resumo}</p>}

      {varias ? (
        <>
          <p className="type-h6 mt-12 text-ink">Escolha a opção que faz mais sentido para você</p>
          <p className="type-body mt-2 text-grey-light">Cada opção tem o próprio valor; os valores não se somam.</p>
          {/* uma opção embaixo da outra: o que vem à esquerda, o valor dela à direita */}
          <div className="mt-6 flex flex-col gap-6">
            {opcoes.map((o, i) => {
              const q = totais[i]
              return (
                <article
                  key={i}
                  className={`grid grid-cols-1 gap-8 rounded-lg border bg-white/[0.03] p-6 md:p-8 ${o.recomendada ? 'border-accent/60' : 'border-white/10'} ${compacta ? '' : 'md:grid-cols-[minmax(0,1fr)_340px] md:gap-10'}`}
                >
                  <div className="min-w-0">
                    <p className="type-label-xs flex flex-wrap items-center gap-3 text-accent">
                      Opção {i + 1}
                      {o.recomendada && <span className="rounded-full bg-accent px-3 py-1 text-bg">Recomendada</span>}
                    </p>
                    <h2 className="type-h5 mt-2 text-ink">{o.nome || `Opção ${i + 1}`}</h2>
                    {o.prazo && <p className="type-body mt-2 text-grey-light">Prazo: <span className="text-ink">{o.prazo}</span></p>}
                    <Sobre o={o} />
                    <div className="mt-6 border-t border-white/10 pt-6">
                      <Lista q={q} />
                    </div>
                    <Notas o={o} />
                  </div>
                  <div className={`flex flex-col gap-5 ${compacta ? 'border-t border-white/10 pt-6' : 'md:border-l md:border-white/10 md:pl-10'}`}>
                    <Valores q={q} />
                    <div className="border-t border-white/10 pt-4">
                      <p className="type-label-xs text-grey">Total desta opção</p>
                      <p className="mt-2 font-display text-[clamp(30px,4vw,42px)] font-bold leading-none text-ink">{brl(q.total)}</p>
                      {q.desconto > 0 && <p className="type-body mt-2 text-accent">Você economiza {brl(q.desconto)}</p>}
                    </div>
                    {data.cartao !== false && <Parcelas total={cardTotal(q)} cols={1} />}
                    {comAprovar && (
                      <a href={zapPara(data, o, q.total)} target="_blank" rel="noreferrer" className={aprovar}>
                        Quero esta opção
                      </a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
          <Info pares={[['Pagamento', data.pagamento], ['Válida até', fmtData(data.validade)]]} />
        </>
      ) : (
        <>
          <Sobre o={opcoes[0]} />
          <div className="mt-10 rounded-lg border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <p className="type-label-xs text-grey">Investimento total</p>
            <p className="mt-2 font-display text-[clamp(36px,7vw,60px)] font-bold leading-none text-ink">{brl(totais[0].total)}</p>
            {totais[0].desconto > 0 && <p className="type-body mt-3 text-accent">Você economiza {brl(totais[0].desconto)}</p>}
            {data.cartao !== false && <Parcelas total={cardTotal(totais[0])} className="mt-4" />}
            <Info pares={[['Prazo', opcoes[0].prazo], ['Pagamento', data.pagamento], ['Válida até', fmtData(data.validade)]]} />
          </div>
          <div className="mt-12">
            <Bloco titulo="O que está incluído">
              <Itens q={totais[0]} />
              <Notas o={opcoes[0]} />
            </Bloco>
          </div>
        </>
      )}

      {data.obs && (
        <div className={varias ? 'mt-10' : ''}>
          <Bloco titulo="Observações">
            <p className="type-body whitespace-pre-line text-grey-light">{data.obs}</p>
          </Bloco>
        </div>
      )}

      {comAprovar && !varias && (
        <a href={zapPara(data, opcoes[0], totais[0].total)} target="_blank" rel="noreferrer" className={`${aprovar} mt-4`}>
          Quero seguir com o projeto
        </a>
      )}
      {data.extras !== false && (
        <div className="mt-12">
          <Extras data={data} opcoes={opcoes} />
        </div>
      )}
    </div>
  )
}

export default function PropostaPage() {
  const { hash } = useLocation()
  const { codigo } = useParams()
  const [data, setData] = useState(undefined)

  useEffect(() => {
    // link curto /p/<codigo> busca no banco; link antigo /proposta#... traz tudo no próprio link
    if (!codigo) {
      decodeProposta(hash.slice(1)).then(setData)
      return
    }
    import('../data/supabase')
      .then(({ supabase }) => supabase.rpc('ver_proposta', { p_codigo: codigo }))
      .then(({ data: dados, error }) => setData(error || !dados ? null : dados))
      .catch(() => setData(null))
  }, [hash, codigo])

  const largo = data && opcoesDe(data).length > 1
  return (
    <main className={`mx-auto min-h-screen w-full px-5 pb-32 pt-32 md:pt-40 ${largo ? 'max-w-[1040px]' : 'max-w-[860px]'}`}>
      <Noindex />
      {data === null && <p className="type-h5 text-ink">Este link de proposta não é válido. Peça um novo ao Leandro.</p>}
      {data && <PropostaView data={data} />}
    </main>
  )
}
