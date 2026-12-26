// Checagem rápida: node src/data/ranking.check.mjs
import assert from 'node:assert/strict'
import { projects } from './projects.js'
import { AREAS, areaMaisProcurada, maisCurtido } from './ranking.js'

assert.ok(projects.every((p) => AREAS.includes(p.area)), 'todo projeto precisa de uma área')
const r = { infoplay: { curtidas: 12, visitas: 4 }, 'bell-modas': { curtidas: 2, visitas: 20 }, desconhecido: { curtidas: 99, visitas: 99 } }
assert.equal(maisCurtido(projects, r), 'infoplay')
assert.equal(areaMaisProcurada(projects, r), 'Lojas e catálogos')
assert.equal(maisCurtido(projects, { infoplay: { curtidas: 9, visitas: 0 } }), null) // poucos votos
assert.equal(maisCurtido(projects, { infoplay: { curtidas: 14, visitas: 0 }, 'bell-modas': { curtidas: 14, visitas: 0 } }), null) // empate
console.log('ranking ok')
