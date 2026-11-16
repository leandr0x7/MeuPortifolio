/*
 * Orçamento avulso (/criar-orcamento → /proposta).
 * Não há banco: o orçamento inteiro viaja comprimido no próprio link.
 * ponytail: quem tiver o link poderia editar os dados; se precisar de garantia
 * contra alteração ou de saber quando o cliente abriu, guardar num banco.
 */
const pipe = async (bytes, stream) =>
  new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())

export async function encodeProposta(data) {
  const bytes = await pipe(new TextEncoder().encode(JSON.stringify(data)), new CompressionStream('deflate-raw'))
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/* link inválido → null */
export async function decodeProposta(code) {
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(await pipe(bytes, new DecompressionStream('deflate-raw'))))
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
