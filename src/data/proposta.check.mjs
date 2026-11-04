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
