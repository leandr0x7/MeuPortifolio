/*
 * Regras das curtidas e da área mais procurada (contas puras, sem banco).
 * `ranking` = { slug: { curtidas, visitas } }
 */
export const AREAS = ['Lojas e catálogos', 'Sites', 'Sistemas e apps']

// abaixo disso não aparece nem o número nem o selo: "1 curtida" não diz nada
export const MIN_CURTIDAS = 10
export const MIN_VISITAS = 10

const de = (ranking, p) => ranking?.[p.slug] || { curtidas: 0, visitas: 0 }

/* O primeiro colocado, só se ganhar sozinho e com o mínimo de votos. */
function lider(lista, minimo) {
  const [um, dois] = [...lista].sort((a, b) => b[1] - a[1])
  return um && um[1] >= minimo && um[1] > (dois?.[1] ?? 0) ? um[0] : null
}

export const maisCurtido = (projetos, ranking) =>
  lider(projetos.map((p) => [p.slug, de(ranking, p).curtidas]), MIN_CURTIDAS)

/* Área cujos projetos somam mais visitantes. */
export const areaMaisProcurada = (projetos, ranking) =>
  lider(AREAS.map((a) => [a, projetos.filter((p) => p.area === a).reduce((s, p) => s + de(ranking, p).visitas, 0)]), MIN_VISITAS)
