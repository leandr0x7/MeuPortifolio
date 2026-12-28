/*
 * Orçamento avulso (/criar-orcamento → /proposta).
 * Não há banco: o orçamento inteiro viaja comprimido no próprio link.
 * ponytail: quem tiver o link poderia editar os dados; se precisar de garantia
 * contra alteração ou de saber quando o cliente abriu, guardar num banco.
 */
import { ADDONS, BASES } from './servicos.js'

const pipe = async (bytes, stream) =>
  new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())

/* Item puxado do catálogo viaja só com o id: nome e descrição iguais aos do catálogo
 * saem do link e voltam ao abrir. Texto editado à mão continua indo inteiro. */
const CATALOGO = Object.fromEntries([
  ...BASES.map((b) => [b.id, { nome: b.name, desc: b.items.join(' · ') }]),
  ...ADDONS.map((a) => [a.id, { nome: a.name, desc: a.desc }]),
])
const refDe = (i) => i.pacote || i.extra
// textos que o criador gera sozinho a partir do pacote; se não foram editados, nem viajam
const PROMO_NOME = 'Black Friday'
const nomePromo = (d) => {
  const b = BASES.find((x) => x.id === d.promo)
  return b && `${PROMO_NOME} (${Math.round((Number(d.valor) / b.price) * 100)}% off) · ${b.name}`
}
const padraoOpcao = (o) => {
  const b = BASES.find((x) => x.id === o.itens?.[0]?.pacote)
  return b ? { nome: b.name, prazo: `${b.days} dias úteis` } : { nome: '', prazo: '' }
}

function compactar(data) {
  const limpo = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null))
  const item = (i) => {
    const cat = CATALOGO[refDe(i)]
    const x = { ...i }
    if (cat && x.nome === cat.nome) delete x.nome
    if (cat && x.desc === cat.desc) delete x.desc
    if (Number(x.qtd) === 1) delete x.qtd
    return limpo(x)
  }
  const desconto = (d) => {
    const x = { ...d }
    if (x.promo && x.nome === nomePromo(x)) delete x.nome
    if (x.tipo === 'R$') delete x.tipo
    return limpo(x)
  }
  const opcao = (o) => {
    const p = padraoOpcao(o)
    const x = { ...o, itens: o.itens.map(item), descontos: o.descontos.map(desconto) }
    if (x.nome === p.nome) delete x.nome
    if (x.prazo === p.prazo) delete x.prazo
    if (!x.descontos.length) delete x.descontos
    return limpo(x)
  }
  const out = limpo({ ...data })
  if (data.opcoes) out.opcoes = data.opcoes.map(opcao)
  return out
}

function expandir(data) {
  const item = (i) => ({ qtd: 1, ...CATALOGO[refDe(i)], ...i })
  const desconto = (d) => ({ tipo: 'R$', ...(d.promo ? { nome: nomePromo(d) } : {}), ...d })
  if (data.opcoes)
    data.opcoes = data.opcoes.map((o) => {
      const itens = (o.itens || []).map(item)
      return { ...padraoOpcao({ itens }), ...o, itens, descontos: (o.descontos || []).map(desconto) }
    })
  return data
}

export async function encodeProposta(data) {
  const bytes = await pipe(new TextEncoder().encode(JSON.stringify(compactar(data))), new CompressionStream('deflate-raw'))
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/* link inválido → null */
export async function decodeProposta(code) {
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    return expandir(JSON.parse(new TextDecoder().decode(await pipe(bytes, new DecompressionStream('deflate-raw')))))
  } catch {
    return null
  }
}

const num = (v) => Number(v) || 0

/* Uma proposta tem uma ou mais opções (ex.: vitrine e loja completa lado a lado).
 * Links e rascunhos antigos, com itens direto na proposta, viram uma opção só. */
export function opcoesDe(data) {
  if (data.opcoes?.length) return data.opcoes
  return [{ nome: '', prazo: data.prazo || '', itens: data.itens || [], descontos: data.descontos || [] }]
}

export function computeProposta({ itens = [], descontos = [] }) {
  const linhas = itens.map((i) => ({ ...i, total: num(i.qtd) * num(i.valor) }))
  const subtotal = linhas.reduce((s, l) => s + l.total, 0)
  const abatimentos = descontos.map((d) => ({
    ...d,
    total: d.tipo === '%' ? (subtotal * num(d.valor)) / 100 : num(d.valor),
  }))
  const desconto = abatimentos.reduce((s, d) => s + d.total, 0)
  return { linhas, subtotal, abatimentos, desconto, total: Math.max(subtotal - desconto, 0) }
}

/* Valor digitado na contraproposta, em reais inteiros: "1500,50" → "1.500"; vazio ou zero → "" */
export const emReais = (texto) => {
  const n = Number(texto.split(',')[0].replace(/\D/g, '').slice(0, 7))
  return n ? n.toLocaleString('pt-BR') : ''
}
