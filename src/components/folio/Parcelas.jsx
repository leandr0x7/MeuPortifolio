import { CONFIG, installments } from '../../data/servicos'

const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/* Resumo do parcelamento no cartão + tabela completa ao abrir. */
export function resumoParcelas(total) {
  const p = installments(total)
  if (!p.length) return ''
  const free = p[CONFIG.cardFreeUpTo - 1]
  const last = p[p.length - 1]
  return `até ${free.n}x de ${brl(free.each)} sem juros ou ${last.n}x de ${brl(last.each)}`
}

export default function Parcelas({ total, className = '', cols = 2 }) {
  const p = installments(total)
  if (!p.length) return null
  return (
    <details className={`group text-[14px] ${className}`}>
      <summary className="cursor-pointer list-none text-grey-light">
        <span className="text-ink">No cartão:</span> {resumoParcelas(total)}
        <span className="ml-1 text-accent underline group-open:hidden">ver parcelas</span>
      </summary>
      <ul className={`mt-3 grid gap-x-6 gap-y-1 ${cols === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {p.map((x) => (
          <li key={x.n} className="flex justify-between gap-2 text-grey-light">
            <span>
              {x.n}x de <span className="text-ink">{brl(x.each)}</span>
            </span>
            <span className={x.juros ? '' : 'text-accent'}>{x.juros ? brl(x.total) : 'sem juros'}</span>
          </li>
        ))}
      </ul>
    </details>
  )
}
