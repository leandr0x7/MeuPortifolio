import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CONFIG } from '../data/servicos'
import { computeProposta, decodeProposta } from '../data/proposta'
import Parcelas from '../components/folio/Parcelas'

const brl = (n) => (Number(n) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const fmtData = (d) => (d ? new Date(d + 'T12:00').toLocaleDateString('pt-BR') : '')
// desconto com "pix" no nome vale só à vista: o cartão parte do valor sem ele
const cardTotal = (q) => q.total + q.abatimentos.filter((d) => /pix/i.test(d.nome || '')).reduce((s, d) => s + d.total, 0)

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

/* A proposta como o cliente vê; o criador usa a mesma visão na prévia. */
export function PropostaView({ data, comAprovar = true }) {
  const q = computeProposta(data)
  const zap =
    `https://wa.me/${CONFIG.whatsapp}?text=` +
    encodeURIComponent(
      `Olá, ${CONFIG.owner}! Sou ${data.cliente || 'o cliente'} e vi a proposta${data.projeto ? ` "${data.projeto}"` : ''} de ${brl(q.total)}. Quero seguir com o projeto.`,
    )
  const info = [
    ['Prazo', data.prazo],
    ['Pagamento', data.pagamento],
    ['Válida até', fmtData(data.validade)],
  ].filter(([, v]) => v)

  return (
    <div>
      <p className="type-label text-accent">Proposta para {data.cliente || 'você'}</p>
      <h1 className="mt-4 font-display text-[clamp(34px,6vw,64px)] font-bold leading-[1.05] tracking-tight text-ink">
        {data.projeto || 'Seu projeto'}
      </h1>
      {data.resumo && <p className="type-body mt-6 max-w-[680px] whitespace-pre-line text-grey-light">{data.resumo}</p>}

      <div className="mt-10 rounded-lg border border-white/10 bg-white/[0.03] p-6 md:p-8">
        <p className="type-label-xs text-grey">Investimento total</p>
        <p className="mt-2 font-display text-[clamp(36px,7vw,60px)] font-bold leading-none text-ink">{brl(q.total)}</p>
        {q.desconto > 0 && <p className="type-body mt-3 text-accent">Você economiza {brl(q.desconto)}</p>}
        {data.cartao !== false && <Parcelas total={cardTotal(q)} className="mt-4" />}
        {info.length > 0 && (
          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {info.map(([k, v]) => (
              <div key={k}>
                <dt className="type-label-xs text-grey">{k}</dt>
                <dd className="type-body mt-1 text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="mt-12">
        <Bloco titulo="O que está incluído">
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
        </Bloco>

        {data.obs && (
          <Bloco titulo="Observações">
            <p className="type-body whitespace-pre-line text-grey-light">{data.obs}</p>
          </Bloco>
        )}
      </div>

      {comAprovar && (
        <a
          href={zap}
          target="_blank"
          rel="noreferrer"
          className="type-label mt-4 inline-flex rounded-full bg-ink px-8 py-4 text-bg transition-opacity duration-300 hover:opacity-80"
        >
          Quero seguir com o projeto
        </a>
      )}
    </div>
  )
}

export default function PropostaPage() {
  const { hash } = useLocation()
  const [data, setData] = useState(undefined)

  useEffect(() => {
    decodeProposta(hash.slice(1)).then(setData)
  }, [hash])

  return (
    <main className="mx-auto min-h-screen w-full max-w-[860px] px-5 pb-32 pt-32 md:pt-40">
      <Noindex />
      {data === null && <p className="type-h5 text-ink">Este link de proposta não é válido. Peça um novo ao Leandro.</p>}
      {data && <PropostaView data={data} />}
    </main>
  )
}
