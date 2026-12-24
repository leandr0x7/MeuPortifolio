// node supabase/functions/assinatura/validade.check.mjs
import assert from 'node:assert/strict'
import { maior, validade } from './validade.js'
const c = '2026-01-10T12:00:00.000Z'
const pago = (d) => ({ charged_quantity: 1, last_charged_date: d })
assert.equal(validade({ status: 'pending', date_created: c }), null)
assert.equal(validade({ status: 'cancelled', date_created: c }), null) // desistiu sem pagar
assert.equal(validade({ status: 'authorized', date_created: c }), '2026-01-13T12:00:00.000Z')
assert.equal(validade({ status: 'authorized', date_created: c, summarized: pago(c) }), '2026-02-13T12:00:00.000Z')
assert.equal(validade({ status: 'cancelled', date_created: c, summarized: pago(c) }), '2026-02-10T12:00:00.000Z') // usa até o fim do mês pago
assert.equal(validade({ status: 'authorized', date_created: c, summarized: pago('2026-01-31T12:00:00.000Z') }), '2026-03-03T12:00:00.000Z') // 28/02 + 3
assert.equal(maior('2026-02-10T12:00:00+00:00', null), '2026-02-10T12:00:00+00:00') // assinar de novo não apaga dias pagos
assert.equal(maior(null, null), null)
assert.equal(maior('2026-02-10T12:00:00+00:00', '2026-03-10T12:00:00.000Z'), '2026-03-10T12:00:00.000Z')
console.log('validade ok')
