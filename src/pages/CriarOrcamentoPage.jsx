import { useEffect, useState } from 'react'
import { PropostaView, Noindex } from './PropostaPage'
import { encodeProposta, opcoesDe } from '../data/proposta'
import { ADDONS, BASES, PROMO, promoPrice } from '../data/servicos'

// sugestões do catálogo da página /orcamento: entram como item comum, que dá para editar ou remover
const CATALOGO = Object.fromEntries([
  ...BASES.map((b) => [b.id, { nome: b.name, desc: b.items.join(' · '), qtd: 1, valor: b.price, base: b }]),
  ...ADDONS.map((a) => [a.id, { nome: a.name, desc: a.desc, qtd: 1, valor: a.price, extra: a.id }]),
])

/*
 * Página escondida (sem link no site) para montar um orçamento avulso.
 * Pode ter mais de uma opção (ex.: vitrine e loja completa), que o cliente vê lado a lado.
 * O rascunho fica neste navegador; o link gerado leva o orçamento dentro dele.
 */
const KEY = 'rascunho-orcamento'
const OPCAO = { nome: '', prazo: '', itens: [{ nome: '', desc: '', qtd: 1, valor: '' }], descontos: [] }
const VAZIO = { cliente: '', projeto: '', resumo: '', pagamento: '', validade: '', obs: '', opcoes: [OPCAO] }

const load = () => {
  try {
    const d = JSON.parse(localStorage.getItem(KEY))
    if (!d) return VAZIO
    // rascunho antigo, de antes das opções: itens soltos viram a opção 1
    const { itens, descontos, prazo, ...resto } = d
    return { ...resto, opcoes: opcoesDe({ ...d, itens, descontos, prazo }) }
  } catch {
    return VAZIO
  }
}

const input = 'w-full min-w-0 rounded-md border border-white/15 bg-white/[0.03] px-3 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-grey focus:border-ink'
const btn = 'type-label rounded-full border border-white/20 px-4 py-2 text-ink transition-colors hover:border-ink'
const linha = 'grid grid-cols-[1fr_64px_96px_auto] gap-2'

function Campo({ label, className = '', children }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="type-label-xs text-grey-light">{label}</span>
      {children}
    </label>
  )
}

export default function CriarOrcamentoPage() {
  const [d, setD] = useState(load)
  const [ativa, setAtiva] = useState(0)
  const [link, setLink] = useState('')
  const [copiado, setCopiado] = useState(false)
  const idx = Math.min(ativa, d.opcoes.length - 1)
  const o = d.opcoes[idx]

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(d))
    } catch {
      /* sem rascunho, a página continua funcionando */
    }
    setCopiado(false)
    let vivo = true
    encodeProposta(d).then((c) => vivo && setLink(`${location.origin}/proposta#${c}`))
    return () => {
      vivo = false
    }
  }, [d])

  const set = (k) => (e) => setD({ ...d, [k]: e.target.value })
  // tudo que é da opção ativa (nome, prazo, itens, descontos)
  const setO = (novo) => setD({ ...d, opcoes: d.opcoes.map((x, j) => (j === idx ? { ...o, ...novo } : x)) })
  const setCampoO = (k) => (e) => setO({ [k]: e.target.value })
  const setLinha = (lista, i, k) => (e) => setO({ [lista]: o[lista].map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)) })
  const add = (lista, novo) => () => setO({ [lista]: [...o[lista], novo] })
  const del = (lista, i) => () => setO({ [lista]: o[lista].filter((_, j) => j !== i) })

  const novaOpcao = (base) => {
    setD({ ...d, opcoes: [...d.opcoes, JSON.parse(JSON.stringify(base))] })
    setAtiva(d.opcoes.length)
  }
  const removerOpcao = () => {
    if (!window.confirm(`Remover a ${o.nome || `opção ${idx + 1}`}?`)) return
    setD({ ...d, opcoes: d.opcoes.filter((_, j) => j !== idx) })
    setAtiva(Math.max(0, idx - 1))
  }

  const doCatalogo = (id) => {
    const { base, ...novo } = CATALOGO[id]
    if (base) novo.pacote = base.id
    const promo = base && promoPrice(base)
    // pacote em campanha já entra com o desconto, em reais, para o cliente ver quanto economiza
    const bf = promo < base?.price ? [{ nome: `${PROMO.name} (${Math.round((1 - promo / base.price) * 100)}% off) · ${base.name}`, tipo: 'R$', valor: base.price - promo, promo: base.id }] : []
    // um segundo pacote não soma com o primeiro: vira outra opção, com valor e descontos próprios
    if (base && o.itens.some((i) => i.pacote)) {
      novaOpcao({ nome: base.name, prazo: `${base.days} dias úteis`, itens: [novo], descontos: bf })
      return
    }
    // o primeiro item vazio é substituído em vez de ficar sobrando
    const itens = [...o.itens.filter((i) => i.nome.trim() || String(i.valor).trim()), novo]
    setO({ itens, descontos: [...o.descontos, ...bf], nome: o.nome || (base ? base.name : ''), prazo: o.prazo || (base ? `${base.days} dias úteis` : '') })
  }

  const copiar = async () => {
    await navigator.clipboard.writeText(link)
    setCopiado(true)
  }
  const zap = 'https://wa.me/?text=' + encodeURIComponent(`Olá${d.cliente ? `, ${d.cliente}` : ''}! Segue a sua proposta: ${link}`)
  const pronto = d.cliente.trim() && d.opcoes.every((x) => x.itens.some((i) => i.nome.trim()))
  const off = pronto ? '' : 'pointer-events-none opacity-40'
  const varias = d.opcoes.length > 1

  return (
    <main className="mx-auto w-full max-w-[1320px] px-5 pb-32 pt-32 md:px-10 md:pt-40">
      <Noindex />
      <h1 className="font-display text-[clamp(32px,5vw,56px)] font-bold tracking-tight text-ink">Criar orçamento</h1>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Campo label="Cliente"><input className={input} value={d.cliente} onChange={set('cliente')} /></Campo>
            <Campo label="Projeto"><input className={input} value={d.projeto} onChange={set('projeto')} placeholder="Site da empresa" /></Campo>
            <Campo label="Apresentação" className="sm:col-span-2"><textarea rows={3} className={input} value={d.resumo} onChange={set('resumo')} /></Campo>
          </div>

          {/* opções: o cliente vê lado a lado e escolhe uma */}
          <div className="flex flex-col gap-4 rounded-lg border border-white/10 p-4">
            <div className="flex flex-wrap items-center gap-2">
              {d.opcoes.map((x, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setAtiva(i)}
                  className={`type-label rounded-full px-4 py-2 ${i === idx ? 'bg-ink text-bg' : 'border border-white/20 text-grey-light hover:text-ink'}`}
                >
                  {x.nome || `Opção ${i + 1}`}
                </button>
              ))}
              <button type="button" className={btn} onClick={() => novaOpcao(OPCAO)}>+ Opção</button>
              <button type="button" className={btn} onClick={() => novaOpcao({ ...o, nome: o.nome ? `${o.nome} (cópia)` : '' })}>Duplicar</button>
              {varias && (
                <button type="button" className="type-label ml-auto text-grey hover:text-ink" onClick={removerOpcao}>Remover opção</button>
              )}
            </div>
            <p className="type-body text-grey-light">
              {varias ? 'O cliente vê as opções lado a lado e escolhe uma.' : 'Quer oferecer duas versões, como vitrine e loja completa? Puxe o segundo pacote do catálogo ou use “+ Opção”: cada uma fica com o próprio valor.'}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Campo label="Nome da opção"><input className={input} value={o.nome} onChange={setCampoO('nome')} placeholder="Ex.: Vitrine online" /></Campo>
              <Campo label="Prazo"><input className={input} value={o.prazo} onChange={setCampoO('prazo')} placeholder="30 dias úteis" /></Campo>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="type-h6 text-ink">O que tem {varias ? `na ${o.nome || `opção ${idx + 1}`}` : 'no projeto'}</h2>
            {o.itens.map((it, i) => (
              <div key={i} className={`${linha} rounded-lg border border-white/10 p-3`}>
                <input aria-label="Item" className={input} placeholder="Item" value={it.nome} onChange={setLinha('itens', i, 'nome')} />
                <input aria-label="Quantidade" type="number" min="1" className={input} value={it.qtd} onChange={setLinha('itens', i, 'qtd')} />
                <input aria-label="Valor unitário" type="number" min="0" step="0.01" className={input} placeholder="R$" value={it.valor} onChange={setLinha('itens', i, 'valor')} />
                <button type="button" aria-label="Remover item" onClick={del('itens', i)} className="px-2 text-grey hover:text-ink">×</button>
                <textarea aria-label="Descrição" rows={2} className={`${input} col-span-4`} placeholder="Descrição (opcional)" value={it.desc} onChange={setLinha('itens', i, 'desc')} />
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className={btn} onClick={add('itens', { nome: '', desc: '', qtd: 1, valor: '' })}>+ Item</button>
              <select aria-label="Adicionar do catálogo" className={`${input} w-auto`} value="" onChange={(e) => doCatalogo(e.target.value)}>
                <option className="text-black" value="">+ Do catálogo…</option>
                <optgroup className="text-black" label="Pacotes">
                  {BASES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                      {promoPrice(b) < b.price ? ` (${PROMO.name})` : ''}
                    </option>
                  ))}
                </optgroup>
                <optgroup className="text-black" label="Extras">
                  {ADDONS.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="type-h6 text-ink">Descontos</h2>
            {o.descontos.map((x, i) => (
              <div key={i} className={linha}>
                <input aria-label="Nome do desconto" className={input} placeholder="Ex.: Pix à vista" value={x.nome} onChange={setLinha('descontos', i, 'nome')} />
                <select aria-label="Tipo de desconto" className={input} value={x.tipo} onChange={setLinha('descontos', i, 'tipo')}>
                  <option className="text-black" value="%">%</option>
                  <option className="text-black" value="R$">R$</option>
                </select>
                <input aria-label="Valor do desconto" type="number" min="0" step="0.01" className={input} value={x.valor} onChange={setLinha('descontos', i, 'valor')} />
                <button type="button" aria-label="Remover desconto" onClick={del('descontos', i)} className="px-2 text-grey hover:text-ink">×</button>
              </div>
            ))}
            <button type="button" className={`${btn} self-start`} onClick={add('descontos', { nome: '', tipo: '%', valor: '' })}>+ Desconto</button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Campo label="Pagamento"><input className={input} value={d.pagamento} onChange={set('pagamento')} placeholder="50% + 50% na entrega" /></Campo>
            <Campo label="Válida até"><input type="date" className={input} value={d.validade} onChange={set('validade')} /></Campo>
            <Campo label="Observações" className="sm:col-span-2"><textarea rows={4} className={input} value={d.obs} onChange={set('obs')} /></Campo>
          </div>
          <label className="type-body flex cursor-pointer items-center gap-3 text-grey-light">
            <input type="checkbox" className="h-4 w-4 accent-[#ba7729]" checked={d.cartao !== false} onChange={(e) => setD({ ...d, cartao: e.target.checked })} />
            Mostrar parcelamento no cartão (até 3x sem juros, até 12x com juros)
          </label>
          <label className="type-body -mt-6 flex cursor-pointer items-center gap-3 text-grey-light">
            <input type="checkbox" className="h-4 w-4 accent-[#ba7729]" checked={d.extras !== false} onChange={(e) => setD({ ...d, extras: e.target.checked })} />
            Mostrar os extras do catálogo, caso o cliente queira algo a mais
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" disabled={!pronto} onClick={copiar} className="type-label rounded-full bg-ink px-6 py-3 text-bg disabled:opacity-40">
              {copiado ? 'Link copiado' : 'Copiar link'}
            </button>
            <a href={zap} target="_blank" rel="noreferrer" className={`${btn} ${off}`}>Enviar no WhatsApp</a>
            <a href={link} target="_blank" rel="noreferrer" className={`${btn} ${off}`}>Abrir</a>
            <button
              type="button"
              className="type-label ml-auto text-grey hover:text-ink"
              onClick={() => window.confirm('Limpar este orçamento?') && (setD(VAZIO), setAtiva(0))}
            >
              Limpar
            </button>
          </div>
          {!pronto && <p className="type-body text-grey-light">Preencha o cliente e pelo menos um item em cada opção para gerar o link.</p>}
        </div>

        <aside className="min-w-0 self-start rounded-lg border border-white/10 p-6 md:p-8 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto" data-lenis-prevent>
          <p className="type-label-xs mb-6 text-grey">Como o cliente vai ver</p>
          <PropostaView data={d} comAprovar={false} compacta />
        </aside>
      </div>
    </main>
  )
}
