// node supabase/functions/compra/acesso.check.mjs
import assert from 'node:assert/strict'
import { aprovado } from './acesso.js'
const p = (id, status, external_reference = 'eu') => ({ id, status, external_reference })
assert.equal(aprovado([], 'eu'), null)
for (const s of ['pending', 'in_process', 'rejected', 'cancelled', 'refunded', 'charged_back']) assert.equal(aprovado([p(1, s)], 'eu'), null)
assert.equal(aprovado([p(1, 'approved', 'outro')], 'eu'), null)
assert.equal(aprovado([p(2, 'refunded'), null, p(1, 'approved')], 'eu').id, 1) // comprou de novo depois do estorno
console.log('acesso ok')
