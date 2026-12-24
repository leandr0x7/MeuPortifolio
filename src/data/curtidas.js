import { useEffect, useSyncExternalStore } from 'react'
import { supabase } from './supabase'

/* Só no `npm run dev`, para ver o visual com números altos: a lista fica na ordem do
   projects.js e os cliques de teste não vão para o banco.
   O site publicado mostra sempre as curtidas de verdade. */
const EXEMPLO = {
  'gloria-eliza': 117, 'lins-perfumaria': 106, 'bell-modas': 98, 'infoway-pro': 87,
  'a-pequena-de-ouro': 74, 'moveis-planejados': 66, infoplay: 125,
}
const comExemplo = (reais) =>
  Object.fromEntries(Object.entries(EXEMPLO).map(([slug, curtidas]) => [slug, { visitas: 0, ...reais[slug], curtidas }]))

/*
 * Curtidas e visitas dos projetos, guardadas no Supabase (supabase/curtidas.sql).
 * Se o banco falhar, `ranking` fica null: os botões somem e o site segue normal.
 */
let estado = { ranking: null, ordem: null, minhas: {} }
const ouvintes = new Set()
const mudar = (novo) => {
  estado = { ...estado, ...novo }
  ouvintes.forEach((f) => f())
}
const assinar = (f) => {
  ouvintes.add(f)
  return () => ouvintes.delete(f)
}

const ler = (k, padrao) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? padrao
  } catch {
    return padrao
  }
}
const gravar = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v))
  } catch {
    /* navegação privada: vale só nesta visita */
  }
}

let visitante
const quem = () => {
  visitante ??= ler('visitante', null)
  if (!visitante) gravar('visitante', (visitante = crypto.randomUUID()))
  return visitante
}
const marcar = (slug, tipo, ativo = true) =>
  supabase.rpc('marcar_projeto', { p_slug: slug, p_visitante: quem(), p_tipo: tipo, p_ativo: ativo })

let carga
const carregar = () =>
  (carga ??= supabase.rpc('ranking_projetos').then(({ data, error }) => {
    if (error) return console.warn('[curtidas] não carregou', error.message)
    const reais = Object.fromEntries(data.map(({ slug, curtidas, visitas }) => [slug, { curtidas, visitas }]))
    const ranking = import.meta.env.DEV ? comExemplo(reais) : reais
    // `ordem` fica como veio: a lista não pula de lugar quando a pessoa curte
    mudar({ ranking, ordem: import.meta.env.DEV ? null : reais, minhas: ler('curtidas', {}) })
  }))

export function useCurtidas() {
  useEffect(() => {
    carregar()
  }, [])
  return useSyncExternalStore(assinar, () => estado)
}

const enviando = new Set()
export async function alternarCurtida(slug) {
  if (enviando.has(slug)) return
  enviando.add(slug)
  const curtir = !estado.minhas[slug]
  const aplicar = (ativo) => {
    const atual = estado.ranking[slug] || { curtidas: 0, visitas: 0 }
    mudar({
      ranking: { ...estado.ranking, [slug]: { ...atual, curtidas: Math.max(0, atual.curtidas + (ativo ? 1 : -1)) } },
      minhas: { ...estado.minhas, [slug]: ativo },
    })
  }
  aplicar(curtir) // responde na hora; se o banco recusar, volta atrás
  const { error } = import.meta.env.DEV ? {} : await marcar(slug, 'curtida', curtir)
  if (error) {
    console.warn('[curtidas] não salvou', error.message)
    aplicar(!curtir)
  } else gravar('curtidas', estado.minhas)
  enviando.delete(slug)
}

/* Conta a visita à página do projeto, uma vez por navegador. */
export function useVisita(slug) {
  useEffect(() => {
    const vistas = ler('visitas', {})
    if (import.meta.env.DEV || vistas[slug]) return
    marcar(slug, 'visita').then(({ error }) => !error && gravar('visitas', { ...ler('visitas', {}), [slug]: true }))
  }, [slug])
}
