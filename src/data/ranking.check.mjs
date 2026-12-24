// Checagem rápida: node src/data/ranking.check.mjs
import assert from 'node:assert/strict'
import { projects } from './projects.js'
import { AREAS, areaMaisProcurada, maisCurtido, ordenar } from './ranking.js'

assert.ok(projects.every((p) => AREAS.includes(p.area)), 'todo projeto precisa de uma área')
const slugs = (r) => ordenar(projects, r).map((p) => p.slug)
const original = projects.map((p) => p.slug)
assert.deepEqual(slugs(null), original) // sem banco, ordem normal
const r = { infoplay: { curtidas: 5, visitas: 4 }, 'bell-modas': { curtidas: 2, visitas: 20 }, desconhecido: { curtidas: 99, visitas: 99 } }
assert.deepEqual(slugs(r).slice(0, 3), ['infoplay', 'bell-modas', original[0]])
assert.deepEqual(projects.map((p) => p.slug), original) // não altera a lista original
assert.equal(maisCurtido(projects, r), 'infoplay')
assert.equal(areaMaisProcurada(projects, r), 'Lojas e catálogos')
assert.equal(maisCurtido(projects, { infoplay: { curtidas: 2, visitas: 0 } }), null) // poucos votos
assert.equal(maisCurtido(projects, { infoplay: { curtidas: 4, visitas: 0 }, 'bell-modas': { curtidas: 4, visitas: 0 } }), null) // empate
console.log('ranking ok')
