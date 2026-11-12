import { useEffect, useMemo, useRef, useState } from 'react'
import Reveal from '../components/folio/Reveal'
import Parcelas, { resumoParcelas } from '../components/folio/Parcelas'
import { ADDONS, BASES, CONFIG, PLANS, PRESETS, PROMO, computeQuote, isAvailable, parseMoney, promoActive, promoPrice } from '../data/servicos'

const fmtDia = (d) => new Date(d + 'T12:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })

/* Faixa da campanha no topo: fundo preto com destaque em laranja. */
function PromoBanner() {
  // maior desconto real (o preço que termina em 97 pode descontar um pouco mais que o prometido)
  const max = Math.max(...BASES.map((b) => Math.round((1 - promoPrice(b) / b.price) * 100)))
  return (
    <div className="relative mt-12 overflow-hidden rounded-lg border border-accent/40 bg-black px-6 py-8 md:px-10">
      <div className="pointer-events-none absolute -right-10 -top-16 font-display text-[160px] font-black leading-none text-white/[0.04] md:text-[220px]">
        BLACK
      </div>
      <p className="type-label-xs text-accent">Campanha por tempo limitado</p>
      <p className="mt-3 font-display text-[clamp(34px,6vw,64px)] font-black uppercase leading-[0.95] tracking-tight text-ink">
        {PROMO.name}
      </p>
      <p className="type-body mt-4 max-w-[560px] text-grey-light">
        Até <b className="text-accent">{max}% de desconto</b> em todos os pacotes, já aplicado nos valores abaixo. Válido até{' '}
        {fmtDia(PROMO.until)}. Pagando no Pix, ainda ganha mais 5%.
      </p>
    </div>
  )
}

/*
 * Catálogo de serviços + calculadora de orçamento.
 * O visitante escolhe pacote, extras e plano; o resumo calcula na hora e
 * envia o orçamento (com contraproposta opcional) para o WhatsApp.
 * Preços e regras: src/data/servicos.js.
 */

const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const fmtLine = (l) => (l.v === 0 ? 'incluso' : (l.v < 0 ? '−' : '') + brl(Math.abs(l.v)))

const card = 'relative flex flex-col gap-3 rounded-lg border p-5 text-left transition-colors duration-300'
const cardState = (on) => (on ? 'border-ink bg-white/[0.06]' : 'border-white/10 bg-white/[0.02] hover:border-white/30')

function StepTitle({ n, title, text }) {
  return (
    <Reveal>
      <p className="type-label-xs text-accent">Passo {n}</p>
      <h2 className="type-h5 mt-2 text-ink">{title}</h2>
      <p className="type-body mt-2 text-grey-light">{text}</p>
    </Reveal>
  )
}

export default function OrcamentoPage() {
  const [base, setBase] = useState('institucional')
  const [variant, setVariant] = useState({})
  const [add, setAdd] = useState({})
  // undefined = ainda não escolheu; null = escolheu "Sem mensalidade" (obrigatório escolher antes de enviar)
  const [plan, setPlan] = useState(undefined)
  const [planError, setPlanError] = useState(false)
  const planRef = useRef(null)
  const [pix, setPix] = useState(true)
  const [offer, setOffer] = useState('')
  const [nome, setNome] = useState('')
  const [obs, setObs] = useState('')
  const [status, setStatus] = useState('')
  const [heroVisible, setHeroVisible] = useState(true)
  const heroRef = useRef(null)
  const resumoRef = useRef(null)

  const q = useMemo(() => computeQuote({ base, variant, add, plan, pix }), [base, variant, add, plan, pix])
  // cartão parte do valor cheio, sem o desconto do Pix
  const cardTotal = useMemo(() => computeQuote({ base, variant, add, plan, pix: false }).total, [base, variant, add, plan])

  // barra de total no celular só depois do topo
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0.1 })
    if (heroRef.current) io.observe(heroRef.current)
    return () => io.disconnect()
  }, [])

  const chooseBase = (id) => {
    setBase(id)
    // extras que só existem em outro pacote saem do orçamento
    setAdd((cur) => Object.fromEntries(Object.entries(cur).filter(([k]) => isAvailable(ADDONS.find((a) => a.id === k), id))))
  }
  const toggleVariant = (baseId, vId) => {
    chooseBase(baseId)
    setVariant((cur) => ({ ...cur, [baseId]: cur[baseId] === vId ? null : vId }))
  }
  const setQty = (id, n) => setAdd((cur) => ({ ...cur, [id]: Math.max(0, Math.min(99, n)) }))
  const applyPreset = (p) => {
    setBase(p.base)
    setVariant({})
    setAdd({ ...p.add })
    document.querySelector(`[data-base="${p.base}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const offerN = parseMoney(offer)
  const hasOffer = !isNaN(offerN) && offerN > 0
  let hint = { text: 'Opcional. Informe o valor que cabe no seu orçamento e eu respondo no WhatsApp.', tone: '' }
  if (offer.trim() && !hasOffer) hint = { text: 'Digite um valor válido, por exemplo 2.000,00.', tone: 'text-accent' }
  else if (hasOffer && offerN >= q.total) hint = { text: 'Seu valor é igual ou maior que o orçamento.', tone: 'text-ink' }
  else if (hasOffer) {
    const pct = Math.round((1 - offerN / q.total) * 100)
    hint = offerN < q.total * CONFIG.minOfferRatio
      ? { text: `${pct}% abaixo do total. Nesse valor talvez eu precise reduzir o escopo, mas envie e conversamos.`, tone: 'text-accent' }
      : { text: `${pct}% abaixo do total (${brl(q.total - offerN)} de diferença).`, tone: '' }
  }

  // mensagem do WhatsApp em blocos (*negrito* é formatação do próprio WhatsApp)
  const message = () => {
    const item = (l) => `• ${l.t} — ${fmtLine(l)}`
    const block = (icon, title, rows) => (rows.length ? ['', `${icon} *${title}*`, ...rows] : [])
    const pct = hasOffer ? Math.round((1 - offerN / q.total) * 100) : 0
    const out = [
      `Olá, ${CONFIG.owner}! 👋`,
      promoActive() ? `Montei um orçamento no seu portfólio com o desconto da *${PROMO.name}* 🖤` : 'Montei um orçamento no seu portfólio.',
    ]
    if (nome.trim()) out.push('', `👤 *Nome:* ${nome.trim()}`)
    out.push(...block('📦', 'PACOTE', q.lines.filter((l) => l.kind === 'base').map(item)))
    out.push(...block('➕', 'EXTRAS', q.lines.filter((l) => l.kind === 'addon').map(item)))
    out.push(...block('🏷️', 'DESCONTOS', q.lines.filter((l) => l.disc).map(item)))
    out.push(
      ...block('💰', 'RESUMO', [
        `Total do projeto: *${brl(q.total)}*${pix ? ' (Pix à vista)' : ''}`,
        ...(cardTotal > 0 ? [`No cartão: ${resumoParcelas(cardTotal)}`] : []),
        `Mensalidade: ${q.plan ? `${q.plan.name} — ${brl(q.plan.price)}/mês` : 'sem mensalidade'}`,
        `Prazo estimado: ${q.days} dias úteis`,
      ]),
    )
    if (hasOffer) out.push(...block('🤝', 'CONTRAPROPOSTA', [`${brl(offerN)}${pct > 0 ? ` (${pct}% abaixo do total)` : ''}`]))
    if (obs.trim()) out.push(...block('📝', 'RECADO', [obs.trim()]))

    return out.join('\n')
  }
  const canTry = q.lines.length > 0 && nome.trim().length > 1
  const ready = canTry && plan !== undefined
  const choosePlan = (id) => {
    setPlan(id)
    setPlanError(false)
  }
  // sem plano escolhido: avisa e leva o visitante até os planos
  const needPlan = () => {
    if (plan !== undefined) return false
    setPlanError(true)
    setStatus('')
    planRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return true
  }
  const sendHref = ready ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message())}` : undefined

  const copy = async () => {
    if (needPlan()) return
    try {
      await navigator.clipboard.writeText(message())
      setStatus('Mensagem copiada. Cole no WhatsApp.')
    } catch {
      setStatus('Não foi possível copiar neste navegador. Use o botão de enviar.')
    }
  }

  const groups = [...new Set(BASES.map((b) => b.group))]
  const suggested = q.base?.plan

  return (
    <main className="pb-40 pt-40 md:pt-52">
      {/* esmaecido atrás do logo/menu fixos: a página é densa e o texto passaria por baixo deles */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-bg via-bg/90 to-transparent md:h-36" />

      {/* ── topo ── */}
      <header ref={heroRef} className="mx-auto w-[88%] md:w-[72%]">
        <Reveal>
          <p className="type-label text-grey-light">Orçamento</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="type-display mt-4 text-ink">Monte seu projeto</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="type-body mt-8 max-w-[720px] text-grey-light">
            Sites, lojas virtuais, sistemas, automações e ferramentas sob medida. Escolha o que o seu negócio precisa,
            veja o valor na hora e, se quiser, envie uma contraproposta direto para o meu WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <ol className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {['Escolha o pacote', 'Some os extras', 'Envie pelo WhatsApp'].map((t, i) => (
              <li key={t} className="type-body flex items-center gap-3 text-ink">
                <span className="type-label-xs flex h-7 w-7 items-center justify-center rounded-full bg-accent text-bg">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </Reveal>
        {promoActive() && (
          <Reveal delay={0.18}>
            <PromoBanner />
          </Reveal>
        )}
        <Reveal delay={0.2} className="mt-14">
          <p className="type-label-xs text-grey">Não sabe por onde começar?</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className="type-body rounded-full border border-white/15 px-4 py-2 text-grey-light transition-colors duration-300 hover:border-ink hover:text-ink"
              >
                {p.label}
              </button>
            ))}
          </div>
        </Reveal>
      </header>

      <div className="mx-auto mt-24 grid w-[92%] max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
        <div className="flex flex-col gap-24">
          {/* ── passo 1: pacote ── */}
          <section>
            <StepTitle n={1} title="Escolha o pacote" text="É o ponto de partida. Os extras do passo 2 se somam a ele." />
            {groups.map((g) => (
              <div key={g} className="mt-12">
                <p className="type-label-xs border-b border-white/10 pb-3 text-grey">{g}</p>
                <div className="mt-5 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                  {BASES.filter((b) => b.group === g).map((b) => {
                    const on = base === b.id
                    return (
                      <div key={b.id} data-base={b.id} className={`${card} ${cardState(on)}`}>
                        <button type="button" onClick={() => chooseBase(b.id)} aria-pressed={on} className="flex flex-col gap-3 text-left">
                          <span className="flex items-start justify-between gap-3">
                            <span className="type-h6 text-ink">{b.name}</span>
                            <span className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${on ? 'border-ink bg-ink' : 'border-white/30'}`} />
                          </span>
                          <span className="text-[15px] leading-relaxed text-grey-light">{b.plain}</span>
                          <ul className="flex flex-col gap-1 text-[14px] text-grey-light">
                            {b.items.map((i) => (
                              <li key={i}>— {i}</li>
                            ))}
                          </ul>
                          <span className="type-label-xs text-grey">
                            {b.days} dias úteis{b.extra ? ` · ${b.extra}` : ''}
                          </span>
                          {promoPrice(b) < b.price && (
                            <span className="flex items-center gap-2">
                              <span className="rounded bg-black px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-accent ring-1 ring-accent/40">
                                {PROMO.name} −{Math.round((1 - promoPrice(b) / b.price) * 100)}%
                              </span>
                              <span className="text-[14px] text-grey line-through">{brl(b.price)}</span>
                            </span>
                          )}
                          <span className="font-display text-2xl font-bold text-ink">
                            {b.from && <span className="mr-1 text-[13px] font-medium text-grey">a partir de</span>}
                            {brl(promoPrice(b))}
                          </span>
                        </button>
                        <details className="group border-t border-dashed border-white/15 pt-3">
                          <summary className="type-label-xs cursor-pointer list-none text-accent">
                            <span className="group-open:hidden">+ </span>
                            <span className="hidden group-open:inline">− </span>
                            Para quem serve e tipos disponíveis
                          </summary>
                          <p className="mt-4 text-[14px] text-grey-light">
                            <span className="text-ink">Para quem serve: </span>
                            {b.who}
                          </p>
                          <div className="mt-4 flex flex-col gap-2">
                            {b.variants.map((v) => {
                              const sel = variant[b.id] === v.id
                              return (
                                <button
                                  key={v.id}
                                  type="button"
                                  aria-pressed={sel}
                                  onClick={() => toggleVariant(b.id, v.id)}
                                  className={`rounded-md border px-3 py-2 text-left transition-colors duration-300 ${sel ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/30'}`}
                                >
                                  <span className="flex justify-between gap-2 text-[14px] font-medium text-ink">
                                    {v.name}
                                    {v.plus && <span className="text-accent">+ {brl(v.plus)}</span>}
                                  </span>
                                  <span className="mt-1 block text-[13px] text-grey-light">{v.d}</span>
                                </button>
                              )
                            })}
                          </div>
                          <p className="mt-4 text-[13px] text-grey">{b.note}</p>
                        </details>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </section>

          {/* ── passo 2: extras ── */}
          <section>
            <StepTitle n={2} title="Adicione extras" text="O que já vem no seu pacote aparece sem custo. Com 3 extras pagos ou mais, você ganha 5% de desconto neles." />
            <div className="mt-12 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
              {ADDONS.map((a) => {
                const qty = add[a.id] || 0
                const ok = isAvailable(a, base)
                const included = q.base && a.inc.includes(q.base.id)
                return (
                  <div key={a.id} className={`${card} ${cardState(qty > 0)} ${ok ? '' : 'opacity-50'}`}>
                    <span className="flex items-start justify-between gap-3">
                      <span className="type-h6 text-ink">{a.name}</span>
                      {included && <span className="type-label-xs rounded-full border border-accent px-2 text-accent">Incluso</span>}
                    </span>
                    <span className="text-[14px] text-grey-light">{a.desc}</span>
                    {!ok && a.why && <span className="text-[13px] text-accent">{a.why}</span>}
                    <span className="mt-auto flex items-center justify-between gap-3 pt-2">
                      <span className="font-display text-lg font-bold text-ink">
                        {included ? brl(0) : brl(a.price)} <span className="text-[12px] font-medium text-grey">/ {a.unit}</span>
                      </span>
                      {a.multi && qty > 0 ? (
                        <span className="flex items-center overflow-hidden rounded-full border border-white/20">
                          <button type="button" aria-label={`Diminuir ${a.name}`} onClick={() => setQty(a.id, qty - 1)} className="h-9 w-9 text-lg text-ink hover:bg-white/10">−</button>
                          <output className="min-w-8 text-center font-bold text-ink">{qty}</output>
                          <button type="button" aria-label={`Aumentar ${a.name}`} onClick={() => setQty(a.id, qty + 1)} className="h-9 w-9 text-lg text-ink hover:bg-white/10">+</button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={!ok}
                          aria-pressed={qty > 0}
                          onClick={() => setQty(a.id, qty ? 0 : 1)}
                          className={`type-label-xs rounded-full px-4 py-2 transition-colors duration-300 disabled:cursor-not-allowed ${qty ? 'bg-ink text-bg' : 'border border-white/20 text-ink hover:border-ink'}`}
                        >
                          {qty ? 'Adicionado' : 'Adicionar'}
                        </button>
                      )}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>

          {/* ── passo 3: plano ── */}
          <section ref={planRef} className="scroll-mt-32">
            <StepTitle n={3} title="Mantenha tudo funcionando" text="Escolha uma opção para continuar, mesmo que seja sem mensalidade. Os planos cobrem hospedagem, backup e suporte depois da entrega." />
            {planError && (
              <p role="alert" className="mt-6 rounded-md border border-accent bg-accent/10 px-4 py-3 text-[15px] text-ink">
                Antes de enviar, escolha como o seu projeto vai ser mantido depois da entrega. Se não quiser plano, marque <b>Sem mensalidade</b>.
              </p>
            )}
            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {[{ id: null, name: 'Sem mensalidade', price: 0, desc: 'Eu entrego e você cuida da hospedagem e da manutenção.' }, ...PLANS].map((p) => {
                const on = plan === p.id
                return (
                  <button key={p.name} type="button" aria-pressed={on} onClick={() => choosePlan(p.id)} className={`${card} ${planError ? 'border-accent/70 bg-accent/5' : cardState(on)}`}>
                    <span className="flex items-start justify-between gap-3">
                      <span className="type-h6 text-ink">{p.name}</span>
                      {p.id && p.id === suggested && <span className="type-label-xs rounded-full border border-accent px-2 text-accent">Sugerido</span>}
                    </span>
                    <span className="text-[14px] text-grey-light">{p.desc}</span>
                    <span className="font-display text-lg font-bold text-ink">
                      {p.price ? <>{brl(p.price)} <span className="text-[12px] font-medium text-grey">/ mês</span></> : 'R$ 0'}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        </div>

        {/* ── resumo ── */}
        <aside ref={resumoRef} id="resumo" className="flex scroll-mt-28 flex-col gap-5 self-start rounded-lg border border-white/10 bg-white/[0.03] p-6 lg:sticky lg:top-28">
          <p className="type-label text-ink">Seu orçamento</p>
          <ul className="flex flex-col gap-2 text-[14px]">
            {q.lines.length ? (
              q.lines.map((l) => (
                <li key={l.t} className="flex justify-between gap-3">
                  <span className={l.disc ? 'text-accent' : 'text-grey-light'}>{l.t}</span>
                  <span className={`shrink-0 ${l.disc ? 'text-accent' : 'text-ink'}`}>{fmtLine(l)}</span>
                </li>
              ))
            ) : (
              <li className="text-grey">Escolha um pacote ou um extra para começar.</li>
            )}
          </ul>
          <span className="hairline" />
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[14px] text-grey-light">{pix ? 'Projeto (Pix à vista)' : 'Projeto'}</span>
            <span className="font-display text-3xl font-bold text-ink">{brl(q.total)}</span>
          </div>
          <div className="flex justify-between text-[14px]">
            <span className="text-grey-light">Mensalidade</span>
            <span className={plan === undefined ? 'text-accent' : 'text-ink'}>{plan === undefined ? 'escolha um plano' : q.plan ? `${brl(q.plan.price)} /mês` : 'sem mensalidade'}</span>
          </div>
          <div className="flex justify-between text-[14px]">
            <span className="text-grey-light">Prazo estimado</span>
            <span className="text-ink">{q.days ? `${q.days} dias úteis` : '—'}</span>
          </div>
          <label className="flex cursor-pointer items-start gap-3 text-[14px] text-grey-light">
            <input type="checkbox" checked={pix} onChange={(e) => setPix(e.target.checked)} className="mt-1 h-4 w-4 accent-[#ba7729]" />
            <span>
              Pagar à vista no Pix e ganhar <b className="text-ink">5% de desconto</b>
            </span>
          </label>
          <Parcelas total={cardTotal} cols={1} />

          <div className="flex flex-col gap-2 rounded-md border border-white/10 p-4">
            <label htmlFor="offer" className="type-label-xs text-ink">Contraproposta</label>
            <span className="text-[13px] text-grey-light">Quanto você acha justo pelo projeto?</span>
            <span className="flex items-center rounded-md border border-white/15 bg-bg pl-3 focus-within:border-ink">
              <span className="text-grey">R$</span>
              <input id="offer" inputMode="decimal" autoComplete="off" placeholder="0,00" value={offer} onChange={(e) => setOffer(e.target.value)} className="w-full bg-transparent px-2 py-2 font-display text-lg font-bold text-ink outline-none" />
            </span>
            <span className={`text-[13px] ${hint.tone || 'text-grey'}`}>{hint.text}</span>
          </div>

          <label className="flex flex-col gap-2">
            <span className="type-label-xs text-ink">Seu nome</span>
            <input autoComplete="name" placeholder="Como posso te chamar?" value={nome} onChange={(e) => setNome(e.target.value)} className="rounded-md border border-white/15 bg-bg px-3 py-2 text-ink outline-none focus:border-ink" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="type-label-xs text-ink">Recado (opcional)</span>
            <textarea placeholder="Prazo desejado, link do seu negócio, dúvidas…" value={obs} onChange={(e) => setObs(e.target.value)} className="min-h-20 rounded-md border border-white/15 bg-bg px-3 py-2 text-ink outline-none focus:border-ink" />
          </label>

          <a
            href={sendHref}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!canTry}
            onClick={(e) => {
              if (!ready) e.preventDefault()
              if (canTry) needPlan()
            }}
            className={`type-label rounded-full bg-ink px-5 py-3 text-center text-bg transition-opacity duration-300 ${canTry ? 'hover:opacity-80' : 'pointer-events-none opacity-40'}`}
          >
            {hasOffer ? 'Enviar com contraproposta' : 'Enviar pelo WhatsApp'}
          </a>
          <button type="button" onClick={copy} disabled={!q.lines.length} className="type-label-xs rounded-full border border-white/20 px-5 py-3 text-ink transition-colors duration-300 hover:border-ink disabled:opacity-40">
            Copiar mensagem
          </button>
          <p role="status" className="min-h-5 text-[13px] text-grey">
            {status || (!canTry && q.lines.length ? 'Informe seu nome para liberar o envio.' : planError ? 'Escolha um plano no passo 3 para enviar.' : '')}
          </p>
        </aside>
      </div>

      <p className="mx-auto mt-24 w-[92%] max-w-[1280px] text-[13px] leading-relaxed text-grey">
        Valores em reais. O orçamento final é confirmado depois que conversarmos sobre o projeto. Domínio, hospedagem, mensalidades de
        plataformas (como Nuvemshop ou Shopify) e taxas de pagamento são pagos diretamente aos fornecedores, quando não indicados como
        incluídos. Itens “a partir de” podem variar conforme a complexidade.
      </p>

      {/* barra fixa com o total no celular */}
      {!heroVisible && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-white/10 bg-bg/95 px-5 py-3 backdrop-blur lg:hidden">
          <span>
            <span className="block text-[12px] text-grey">Projeto</span>
            <span className="font-display text-xl font-bold text-ink">{brl(q.total)}</span>
          </span>
          <button type="button" onClick={() => resumoRef.current?.scrollIntoView({ behavior: 'smooth' })} className="type-label-xs rounded-full bg-ink px-4 py-2 text-bg">
            Ver resumo e enviar
          </button>
        </div>
      )}
    </main>
  )
}
