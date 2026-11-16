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
