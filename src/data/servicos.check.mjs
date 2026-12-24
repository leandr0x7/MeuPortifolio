// Checagem rápida do cálculo de orçamento: node src/data/servicos.check.mjs
import assert from 'node:assert/strict'
import { computeQuote, parseMoney } from './servicos.js'

// site institucional + 3 extras pagos (combo 5%) + à vista (10%)
const q = computeQuote({ base: 'institucional', add: { seo: 1, dominio: 1, pagina: 2 }, pix: true })
// extras: 997 + 297 + 594 = 1888 → combo 94,40 → subtotal 2497 + 1793,60 = 4290,60 → à vista 429,06 → 3861,54
assert.equal(Math.round(q.total * 100), 386154)
// extra incluso no pacote não cobra nem conta para o combo
const loja = computeQuote({ base: 'lojamedida', add: { gateway: 1, frete: 1 }, pix: false })
assert.equal(loja.total, 14997)
// extra exclusivo da loja pronta é ignorado em outro pacote
assert.equal(computeQuote({ base: 'landing', add: { produtos: 3 }, pix: false }).total, 997)
// página de vendas soma o adicional do tipo
assert.equal(computeQuote({ base: 'landing', variant: { landing: 'vendas' }, pix: false }).total, 1494)
assert.equal(parseMoney('2.000,50'), 2000.5)
assert.ok(Number.isNaN(parseMoney('')))
console.log('servicos ok')

// parcelas: até 3x sem juros; 12x repassa a taxa (12,40%) e eu recebo o total cheio
import { installments } from './servicos.js'
const p = installments(1647)
assert.equal(p[2].each, 549) // 3x de 549,00 sem juros
assert.equal(p[2].juros, false)
assert.equal(p[11].each, 156.68) // 1647 / 0,876 / 12, arredondado para cima
assert.ok(p[11].total * (1 - 0.124) >= 1647)
assert.deepEqual(installments(0), [])
console.log('parcelas ok')


// extras da proposta: combinam com o projeto ofertado e vêm na ordem certa
import { ADDONS, BASES, extrasPara } from './servicos.js'
import { modelosAdvocacia } from './modelos.js'
const ids = (itens, projeto) => extrasPara(itens, projeto).map((a) => a.id)
const adv = modelosAdvocacia('Dra. Ana')
assert.deepEqual(ids([...adv.pagina.itens, ...adv.completo.itens]), ['pagina', 'dominio', 'seo', 'treino', 'hora'])
assert.ok(!ids([{ nome: 'Site institucional', pacote: 'institucional' }]).some((id) => ['gateway', 'frete'].includes(id)))
assert.equal(ids([{ nome: 'Site feito à mão' }])[0], 'pagina') // sem pacote: trata como institucional
assert.ok(ids([{ nome: 'Loja da Maria' }]).includes('frete'))
assert.equal(ids([{ nome: 'Loja virtual pronta' }])[0], 'produtos') // proposta antiga, só com o nome
assert.ok(!ids([{ nome: 'Site', pacote: 'institucional' }, { nome: 'Página extra' }]).includes('pagina')) // já orçado
for (const b of BASES) {
  const l = extrasPara([{ nome: b.name, pacote: b.id }])
  assert.ok(l.length && l.every((a) => ADDONS.includes(a) && (!a.only || a.only.includes(b.id)) && !a.inc.includes(b.id)), b.id)
}
console.log('extras ok')
