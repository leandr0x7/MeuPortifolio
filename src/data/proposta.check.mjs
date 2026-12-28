// Checagem rápida do orçamento avulso: node src/data/proposta.check.mjs
import assert from 'node:assert/strict'
import { computeProposta, decodeProposta, encodeProposta } from './proposta.js'

const data = {
  cliente: 'Ação & Cia',
  itens: [{ nome: 'Site', qtd: 1, valor: 1000 }, { nome: 'Página', qtd: '2', valor: '297' }],
  descontos: [{ nome: 'Pix', tipo: '%', valor: 10 }, { nome: 'Fixo', tipo: 'R$', valor: 100 }],
}
assert.deepEqual(await decodeProposta(await encodeProposta(data)), data)
assert.equal(await decodeProposta('lixo!'), null)
const q = computeProposta(data)
assert.equal(q.subtotal, 1594)
assert.equal(Math.round(q.desconto * 100), 25940)
assert.equal(Math.round(q.total * 100), 133460)
assert.equal(computeProposta({ itens: [{ qtd: 1, valor: 10 }], descontos: [{ tipo: 'R$', valor: 50 }] }).total, 0)
console.log('proposta ok')

// várias opções na mesma proposta; link antigo (itens soltos) vira uma opção só
import { opcoesDe } from './proposta.js'
const antigo = opcoesDe({ prazo: '7 dias', itens: [{ nome: 'Site', qtd: 1, valor: 10 }], descontos: [] })
assert.equal(antigo.length, 1)
assert.equal(antigo[0].prazo, '7 dias')
const duas = { opcoes: [{ nome: 'Vitrine', itens: [{ qtd: 1, valor: 1647 }], descontos: [{ tipo: 'R$', valor: 250 }] }, { nome: 'Loja', itens: [{ qtd: 1, valor: 5497 }], descontos: [] }] }
assert.deepEqual(opcoesDe(await decodeProposta(await encodeProposta(duas))).map((o) => computeProposta(o).total), [1397, 5497])
console.log('opcoes ok')

// item do catálogo viaja só com o id; ao abrir, nome e descrição voltam iguais
const doCat = { cliente: 'X', opcoes: [{ nome: 'Loja', itens: [{ nome: 'Loja virtual pronta', desc: (await import('./servicos.js')).BASES.find((b) => b.id === 'loja').items.join(' · '), qtd: 1, valor: 5497, pacote: 'loja' }], descontos: [] }] }
const curto = await encodeProposta(doCat)
assert.ok(curto.length < 120, 'link com item do catálogo deve ser curto: ' + curto.length)
assert.deepEqual((await decodeProposta(curto)).opcoes[0].itens[0], doCat.opcoes[0].itens[0])
console.log('link curto ok')

// nome da opção, prazo e nome do desconto da Black que o criador gera sozinhos também não viajam
const { BASES: B } = await import('./servicos.js')
const pac = (id) => { const b = B.find((x) => x.id === id); return { nome: b.name, desc: b.items.join(' · '), qtd: 1, valor: b.price, pacote: id } }
const ops = [
  { nome: 'Vitrine para loja', prazo: '7 dias úteis', itens: [pac('vitrine')], descontos: [{ nome: 'Black Friday (15% off) · Vitrine para loja', tipo: 'R$', valor: 250, promo: 'vitrine' }] },
  { nome: 'Minha loja', prazo: '20 dias', itens: [pac('loja')], descontos: [] },
]
const c2 = await encodeProposta({ cliente: 'Espaço Fashion', opcoes: ops })
assert.ok(c2.length < 200, 'duas opções do catálogo: ' + c2.length)
assert.deepEqual((await decodeProposta(c2)).opcoes, ops)
console.log('link mais curto ok')

const { emReais } = await import('./proposta.js')
for (const [a, b] of [['1500', '1.500'], ['1.5000', '15.000'], ['1500,50', '1.500'], ['R$ 900', '900'], ['0', ''], ['abc', ''], ['', '']]) assert.equal(emReais(a), b)
console.log('contraproposta ok')
