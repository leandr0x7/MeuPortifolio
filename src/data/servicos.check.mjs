// Checagem rápida do cálculo de orçamento: node src/data/servicos.check.mjs
import assert from 'node:assert/strict'
import { computeQuote, parseMoney } from './servicos.js'

const FORA = new Date('2026-01-01') // fora da campanha: preços cheios

// site institucional + 3 extras pagos (combo 5%) + Pix (5%)
const q = computeQuote({ base: 'institucional', add: { seo: 1, dominio: 1, pagina: 2 }, pix: true, now: FORA })
// extras: 997 + 297 + 594 = 1888 → combo 94,40 → subtotal 2497 + 1793,60 = 4290,60 → Pix 214,53 → 4076,07
assert.equal(Math.round(q.total * 100), 407607)
// extra incluso no pacote não cobra nem conta para o combo
const loja = computeQuote({ base: 'lojamedida', add: { gateway: 1, frete: 1 }, pix: false, now: FORA })
assert.equal(loja.total, 14997)
// extra exclusivo da loja pronta é ignorado em outro pacote
assert.equal(computeQuote({ base: 'landing', add: { produtos: 3 }, pix: false, now: FORA }).total, 997)
// página de vendas soma o adicional do tipo
assert.equal(computeQuote({ base: 'landing', variant: { landing: 'vendas' }, pix: false, now: FORA }).total, 1494)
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

// Black Friday: 10% em landing, vitrine e automação; 15% nos outros; termina em 97 e nunca desconta menos
import { BASES, promoPrice } from './servicos.js'
const BF = new Date('2026-11-27T12:00:00-03:00')
const pb = (id) => promoPrice(BASES.find((b) => b.id === id), BF)
assert.equal(pb('landing'), 897)
assert.equal(pb('sistema'), 25497)
for (const b of BASES) {
  const p = promoPrice(b, BF)
  assert.equal(p % 100, 97, b.id)
  assert.ok(p <= b.price * (1 - (['landing', 'vitrine', 'extensao', 'automacao', 'ferramenta'].includes(b.id) ? 0.1 : 0.15)) + 1e-9, b.id)
}
assert.equal(promoPrice(BASES[0], new Date('2026-12-01T00:00:00-03:00')), 997) // acabou a campanha
const bf = computeQuote({ base: 'landing', pix: false, now: BF })
assert.equal(bf.total, 897)
assert.ok(bf.lines.some((l) => l.disc && /Black Friday/.test(l.t)))
console.log('black friday ok')
