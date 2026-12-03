import { useEffect, useRef, useState } from 'react'
import { PropostaView, Noindex } from './PropostaPage'
import { encodeProposta, opcoesDe } from '../data/proposta'
import { ADDONS, BASES } from '../data/servicos'
import { AVISTA, PAGAMENTO_PADRAO, PENDENTE, modelosAdvocacia } from '../data/modelos'
import { linkCurto, supabase } from '../data/supabase'

// sugestões do catálogo da página /orcamento: entram como item comum, que dá para editar ou remover
const CATALOGO = Object.fromEntries([
  ...BASES.map((b) => [b.id, { nome: b.name, desc: b.items.join(' · '), qtd: 1, valor: b.price, base: b }]),
  ...ADDONS.map((a) => [a.id, { nome: a.name, desc: a.desc, qtd: 1, valor: a.price, extra: a.id }]),
])

/*
 * Página escondida (sem link no site) para montar um orçamento avulso.
 * Pode ter mais de uma opção (ex.: vitrine e loja completa), que o cliente vê lado a lado.
 * O rascunho fica neste navegador. Logado (Supabase), o orçamento é salvo no banco e o
 * link vira /p/<codigo>; sem login, o orçamento inteiro vai dentro do link.
 */
const KEY = 'rascunho-orcamento'
// 10% à vista já vem em toda opção nova (dá para remover)
const OPCAO = { nome: '', prazo: '', itens: [{ nome: '', desc: '', qtd: 1, valor: '' }], descontos: [AVISTA] }
const comVista = (descontos = []) => (descontos.some((x) => /vista|pix/i.test(x.nome || '')) ? descontos : [...descontos, AVISTA])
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

/* Login do Leandro no Supabase + lista dos orçamentos salvos. */
function useConta() {
  const [user, setUser] = useState(null)
  const [admin, setAdmin] = useState(null) // null = ainda verificando a permissão
  const [enviados, setEnviados] = useState([])
  const ultimo = useRef(0) // só vale a resposta da verificação mais recente

  const recarregar = async () => {
    const { data, error } = await supabase
      .from('propostas')
      .select('codigo, cliente, dados, criado_em, atualizado_em, aberta_em, aberturas')
      .order('atualizado_em', { ascending: false })
      .limit(30)
    if (error) console.error('[orçamento] não carregou a lista de salvos', error)
    setEnviados(data || [])
  }

  useEffect(() => {
    const aplicar = async (session) => {
      const vez = ++ultimo.current
      setUser(session?.user ?? null)
      if (!session) return setAdmin(false)
      setAdmin(null)
      const { data, error } = await supabase.rpc('is_admin')
      if (vez !== ultimo.current) return
      if (error) console.error('[orçamento] não deu para verificar a permissão', error)
      else console.info('[orçamento] conta', session.user.email, data ? 'é administradora' : 'não é administradora')
      setAdmin(error ? false : Boolean(data))
      if (data) recarregar()
    }
    // O Supabase trava se fizermos outra chamada a ele dentro deste aviso de login;
    // por isso a verificação roda logo depois, fora dele (setTimeout).
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setTimeout(() => aplicar(session), 0)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  return {
    user,
    admin,
    enviados,
    recarregar,
    entrar: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    sair: async () => {
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      if (error) console.error('[orçamento] erro ao sair', error)
    },
  }
}

function Conta({ conta }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [msg, setMsg] = useState('')
  if (conta.user)
    return (
      <p className="type-body flex flex-wrap items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-grey-light">
        {conta.admin === null ? 'Verificando permissão de' : conta.admin ? 'Links curtos ativos para' : 'Esta conta não tem permissão de salvar orçamentos:'}
        <span className="text-ink">{conta.user.email}</span>
        <button type="button" className="type-label-xs text-grey underline hover:text-ink" onClick={conta.sair}>Sair</button>
      </p>
    )
  return (
    <form
      className="flex flex-col gap-3 rounded-lg border border-white/10 p-4"
      onSubmit={async (e) => {
        e.preventDefault()
        setMsg('')
        const { error } = await conta.entrar(email, senha)
        if (error) setMsg('E-mail ou senha incorretos.')
      }}
    >
      <p className="type-body text-grey-light">Entre com a conta do Supabase para gerar <span className="text-ink">links curtos</span> (leandro2x7.online/p/…) e ver quem abriu. Sem entrar, o link sai longo.</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <input className={input} type="email" autoComplete="username" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={input} type="password" autoComplete="current-password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        <button className={btn}>Entrar</button>
      </div>
      {msg && <p className="type-body text-accent">{msg}</p>}
    </form>
  )
}

const quando = (t) => (t ? new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '')

function Enviados({ lista, abrir }) {
  if (!lista.length) return null
  return (
    <div className="flex flex-col gap-3">
      <h2 className="type-h6 text-ink">Orçamentos salvos</h2>
      <ul className="flex flex-col divide-y divide-white/10 rounded-lg border border-white/10">
        {lista.map((p) => (
          <li key={p.codigo} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="type-body text-ink">{p.cliente || 'Sem nome'} <span className="text-grey">· {p.dados?.projeto || 'Projeto'}</span></p>
              <p className="text-[13px] text-grey">
                Salvo {quando(p.atualizado_em)} ·{' '}
                {p.aberta_em ? <span className="text-accent">aberto {p.aberturas}x, 1ª vez em {quando(p.aberta_em)}</span> : 'ainda não aberto'}
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" className="type-label-xs text-accent underline underline-offset-4" onClick={() => abrir(p)}>Editar</button>
              <a className="type-label-xs text-grey underline underline-offset-4 hover:text-ink" href={linkCurto(p.codigo)} target="_blank" rel="noreferrer">Ver</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function CriarOrcamentoPage() {
  const [d, setD] = useState(load)
  const [ativa, setAtiva] = useState(0)
  const [link, setLink] = useState('')
  const [copiado, setCopiado] = useState('') // o link que foi copiado por último
  const idx = Math.min(ativa, d.opcoes.length - 1)
  const o = d.opcoes[idx]

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(d))
    } catch {
      /* sem rascunho, a página continua funcionando */
    }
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
    // um segundo pacote não soma com o primeiro: vira outra opção, com valor e descontos próprios
    if (base && o.itens.some((i) => i.pacote)) {
      novaOpcao({ nome: base.name, prazo: `${base.days} dias úteis`, itens: [novo], descontos: [AVISTA] })
      return
    }
    // o primeiro item vazio é substituído em vez de ficar sobrando
    const itens = [...o.itens.filter((i) => i.nome.trim() || String(i.valor).trim()), novo]
    setO({ itens, descontos: base ? comVista(o.descontos) : o.descontos, nome: o.nome || (base ? base.name : ''), prazo: o.prazo || (base ? `${base.days} dias úteis` : '') })
  }

  // modelos prontos (advocacia): o nome do cliente define Dr./Dra. e "o senhor"/"a senhora"
  const doModelo = (id) => {
    const m = modelosAdvocacia(d.cliente)
    const vazia = (x) => !x.itens.some((i) => i.nome.trim() || String(i.valor).trim())
    const base = { ...d, projeto: d.projeto || 'Site do escritório', pagamento: d.pagamento || PAGAMENTO_PADRAO, cartao: true, extras: false }
    if (id === 'ambas') {
      if (!d.opcoes.every(vazia) && !window.confirm('Trocar as opções atuais pelas duas opções de advocacia?')) return
      setD({ ...base, opcoes: [m.pagina, m.completo] })
      setAtiva(1)
      return
    }
    // como no catálogo: ocupa a opção vazia ou vira uma nova
    const opcoes = vazia(o) ? d.opcoes.map((x, j) => (j === idx ? m[id] : x)) : [...d.opcoes, m[id]]
    setD({ ...base, opcoes })
    setAtiva(vazia(o) ? idx : d.opcoes.length)
  }
  const faltando = [...new Set(JSON.stringify(d).match(PENDENTE) || [])]

  // logado: o orçamento é salvo no banco e o link vira /p/<codigo>; sem login, link longo
  const conta = useConta()
  const [salvo, setSalvo] = useState(() => JSON.stringify(d)) // o que já está no banco
  // aviso de cada etapa (salvar e copiar) na tela, e o mesmo no console (F12) com o detalhe técnico
  const [status, setStatus] = useState(null) // { tipo: 'info' | 'ok' | 'erro', texto }
  const avisar = (tipo, texto, detalhe) => {
    setStatus({ tipo, texto })
    ;(tipo === 'erro' ? console.error : console.info)('[orçamento]', texto, detalhe ?? '')
  }
  const pendente = Boolean(d.codigo) && JSON.stringify(d) !== salvo
  const linkFinal = d.codigo ? linkCurto(d.codigo) : link

  const salvar = async () => {
    const { codigo, ...dados } = d
    avisar('info', codigo ? 'Salvando as alterações…' : 'Salvando o orçamento…')
    try {
      const res = codigo
        ? await supabase.from('propostas').update({ dados }).eq('codigo', codigo).select('codigo').single()
        : await supabase.from('propostas').insert({ dados }).select('codigo').single()
      if (res.error) {
        const motivo =
          res.status === 401 || /JWT|token/i.test(res.error.message) ? 'sua sessão expirou: saia e entre de novo'
          : res.error.code === '42501' || /row-level security/i.test(res.error.message) ? 'esta conta não tem permissão de salvar'
          : res.error.code === 'PGRST116' ? 'o orçamento não foi encontrado no banco (pode ter sido apagado)'
          : res.error.message
        avisar('erro', `Não foi possível salvar: ${motivo}.`, res.error)
        return null
      }
      const novo = { ...d, codigo: res.data.codigo }
      setD(novo)
      setSalvo(JSON.stringify(novo))
      conta.recarregar()
      return linkCurto(res.data.codigo)
    } catch (e) {
      avisar('erro', 'Não foi possível salvar: sem conexão com o banco. Confira a internet e tente de novo.', e)
      return null
    }
  }
  const copiar = async () => {
    const url = conta.admin ? await salvar() : link
    if (!url) return
    try {
      await navigator.clipboard.writeText(url)
      avisar('ok', conta.admin ? 'Salvo no banco e link copiado. Já pode colar no WhatsApp.' : 'Link copiado.', url)
      setCopiado(url)
    } catch (e) {
      // o navegador às vezes bloqueia a cópia automática: o link fica no campo abaixo para copiar à mão
      avisar('erro', conta.admin ? 'Salvo no banco, mas o navegador não deixou copiar. Copie o link no campo abaixo.' : 'O navegador não deixou copiar. Copie o link no campo abaixo.', e)
    }
  }
  const zap = 'https://wa.me/?text=' + encodeURIComponent(`Olá${d.cliente ? `, ${d.cliente}` : ''}! Segue a sua proposta: ${linkFinal}`)
  const pronto = d.cliente.trim() && d.opcoes.every((x) => x.itens.some((i) => i.nome.trim())) && !faltando.length
  // com conta, WhatsApp e Abrir só liberam depois de salvo (para não mandar link desatualizado)
  const off = pronto && (!conta.admin || (d.codigo && !pendente)) ? '' : 'pointer-events-none opacity-40'
  const varias = d.opcoes.length > 1

  return (
    <main className="mx-auto w-full max-w-[1320px] px-5 pb-32 pt-32 md:px-10 md:pt-40">
      <Noindex />
      <h1 className="font-display text-[clamp(32px,5vw,56px)] font-bold tracking-tight text-ink">Criar orçamento</h1>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-10">
          {/* login primeiro: sem ele, o link sai longo */}
          <Conta conta={conta} />
          <div className="flex flex-col gap-2 rounded-lg border border-accent/30 p-4">
            <label className="flex flex-col gap-1.5">
              <span className="type-label-xs text-grey-light">Modelo pronto</span>
              <select className={input} value="" onChange={(e) => e.target.value && doModelo(e.target.value)}>
                <option className="text-black" value="">Escolher modelo…</option>
                <optgroup className="text-black" label="Advocacia">
                  <option value="ambas">As duas opções (site completo como recomendado)</option>
                  <option value="pagina">Página institucional jurídica (R$ 997, 5 dias)</option>
                  <option value="completo">Site institucional jurídico completo (R$ 2.497, 10 dias)</option>
                </optgroup>
              </select>
            </label>
            <p className="text-[13px] text-grey">Preencha o cliente antes (ex.: "Dra. Fabianna Lins"): o título define Dr./Dra. e "o senhor"/"a senhora". Com dois ou mais advogados, ou várias áreas em destaque, use as duas opções.</p>
          </div>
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
              <Campo label="Indicada para" className="sm:col-span-2"><input className={input} value={o.indicada || ''} onChange={setCampoO('indicada')} placeholder="Opcional" /></Campo>
              <Campo label="Apresentação desta opção" className="sm:col-span-2"><textarea rows={3} className={input} value={o.resumo || ''} onChange={setCampoO('resumo')} placeholder="Opcional" /></Campo>
              <Campo label="Observações desta opção" className="sm:col-span-2"><textarea rows={2} className={input} value={o.obs || ''} onChange={setCampoO('obs')} placeholder="Opcional" /></Campo>
              <Campo label="Domínio e hospedagem (bloco em destaque)" className="sm:col-span-2"><textarea rows={3} className={input} value={o.dominio || ''} onChange={setCampoO('dominio')} placeholder="Opcional" /></Campo>
            </div>
            <label className="type-body flex cursor-pointer items-center gap-3 text-grey-light">
              <input type="checkbox" className="h-4 w-4 accent-[#ba7729]" checked={Boolean(o.recomendada)} onChange={(e) => setO({ recomendada: e.target.checked })} />
              Marcar esta opção como recomendada
            </label>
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
            <button type="button" disabled={!pronto || (conta.user && conta.admin === null)} onClick={copiar} className="type-label rounded-full bg-ink px-6 py-3 text-bg disabled:opacity-40">
              {copiado === linkFinal && !pendente ? 'Link copiado' : conta.admin ? (pendente ? 'Salvar alterações e copiar' : d.codigo ? 'Copiar link' : 'Salvar e copiar link') : 'Copiar link'}
            </button>
            <a href={zap} target="_blank" rel="noreferrer" className={`${btn} ${off}`}>Enviar no WhatsApp</a>
            <a href={linkFinal} target="_blank" rel="noreferrer" className={`${btn} ${off}`}>Abrir</a>
            <button
              type="button"
              className="type-label ml-auto text-grey hover:text-ink"
              onClick={() => window.confirm('Começar um orçamento novo? O atual continua salvo no banco, se já foi salvo.') && (setD(VAZIO), setSalvo(JSON.stringify(VAZIO)), setAtiva(0))}
            >
              Novo
            </button>
          </div>
          {status && (
            <p
              role="status"
              className={`type-body -mt-6 rounded-md border px-3 py-2 ${
                status.tipo === 'erro' ? 'border-red-400/40 text-red-300' : status.tipo === 'ok' ? 'border-emerald-400/40 text-emerald-300' : 'border-white/15 text-grey-light'
              }`}
            >
              {status.texto}
            </p>
          )}
          {pronto && (!conta.admin || d.codigo) && (
            <div className="-mt-6 flex flex-col gap-1.5">
              <span className="type-label-xs text-grey-light">
                {d.codigo ? 'Link curto deste orçamento' : 'Link deste orçamento (longo, porque você não entrou na conta)'}
                {pendente && <span className="text-accent"> · alterações ainda não salvas (o cliente vê a versão anterior)</span>}
              </span>
              <input readOnly className={input} value={linkFinal} onFocus={(e) => e.target.select()} aria-label="Link do orçamento" />
            </div>
          )}
          {faltando.length > 0 && <p className="type-body text-accent">Troque pelos dados reais antes de gerar o link: {faltando.join(', ')}.</p>}
          {!pronto && !faltando.length && <p className="type-body text-grey-light">Preencha o cliente e pelo menos um item em cada opção para gerar o link.</p>}
          {pronto && !conta.user && (
            <p className="type-body -mt-6 text-accent">Você não entrou na sua conta (lá em cima), então este link sai longo.</p>
          )}
          {conta.admin && (
            <Enviados
              lista={conta.enviados}
              abrir={(p) => {
                const novo = { ...p.dados, codigo: p.codigo }
                setD(novo)
                setSalvo(JSON.stringify(novo))
                setAtiva(0)
                scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          )}
        </div>

        <aside className="min-w-0 self-start rounded-lg border border-white/10 p-6 md:p-8 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto" data-lenis-prevent>
          <p className="type-label-xs mb-6 text-grey">Como o cliente vai ver</p>
          <PropostaView data={d} comAprovar={false} compacta />
        </aside>
      </div>
    </main>
  )
}
