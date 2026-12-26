import { createClient } from 'npm:@supabase/supabase-js@2.86.0'
import { aprovado } from './acesso.js'

/*
 * Compra do Arsenal 2x7: pagamento único, acesso vitalício (Checkout Pro do Mercado Pago).
 * Segredo necessário no Supabase (Edge Functions → Secrets): MP_ACCESS_TOKEN.
 * Sem avisos (webhook): a situação é conferida direto no Mercado Pago quando a pessoa volta do
 * pagamento, abre "Minha conta" ou tenta abrir um efeito pago. Quem decide é a resposta deles.
 * ponytail: estorno só corta o acesso quando a pessoa abre "Minha conta"; com webhook seria na hora.
 */
const PRECO = 47.9 // mudou aqui? mude também em public/arsenal/conta.js
const VOLTA = 'https://www.leandro2x7.online/arsenal/index.html?compra=retorno'
const ORIGENS = ['https://www.leandro2x7.online', 'https://leandro2x7.online', 'http://localhost:5173']

const env = (k: string) => Deno.env.get(k) ?? ''
const chave = env('SUPABASE_SERVICE_ROLE_KEY') || JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}').default
const db = createClient(env('SUPABASE_URL'), chave, { auth: { persistSession: false } })

class Aviso extends Error {
  status: number
  constructor(msg: string, status = 400) { super(msg); this.status = status }
}

async function mp(caminho: string, body?: unknown) {
  const r = await fetch(`https://api.mercadopago.com${caminho}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${env('MP_ACCESS_TOKEN')}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const dados = await r.json().catch(() => ({}))
  if (!r.ok) {
    console.error('mercado pago', caminho.split('?')[0], r.status, dados?.message)
    throw new Aviso('O Mercado Pago não respondeu como esperado. Tente de novo em alguns minutos.', 502)
  }
  return dados
}

async function gravar(user_id: string, pagamento_id: string | null, pago_em: string | null) {
  const { error } = await db.from('compras').upsert({ user_id, pagamento_id, pago_em, atualizado_em: new Date().toISOString() })
  if (error) throw error
  return { pago_em }
}

async function conferir(userId: string) {
  const { data: atual, error } = await db.from('compras').select('pagamento_id, pago_em').eq('user_id', userId).maybeSingle()
  if (error) throw error
  if (!atual) return { pago_em: null } // nunca foi para o pagamento
  // o que já liberou é conferido pelo número: a busca só alcança o último ano, e o acesso é vitalício
  const guardado = atual.pagamento_id ? await mp(`/v1/payments/${atual.pagamento_id}`) : null
  let p = aprovado([guardado], userId)
  if (!p) {
    const busca = new URLSearchParams({ external_reference: userId, sort: 'date_created', criteria: 'desc', range: 'date_created', begin_date: 'NOW-360DAYS', end_date: 'NOW' })
    p = aprovado((await mp(`/v1/payments/search?${busca}`)).results ?? [], userId)
  }
  return gravar(userId, p ? String(p.id) : atual.pagamento_id, p ? p.date_approved ?? new Date().toISOString() : null)
}

Deno.serve(async (req) => {
  const origem = req.headers.get('origin') ?? ''
  const headers = {
    'Access-Control-Allow-Origin': ORIGENS.includes(origem) ? origem : ORIGENS[0],
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    Vary: 'Origin',
  }
  if (req.method === 'OPTIONS') return new Response(null, { headers })
  try {
    const token = (req.headers.get('authorization') ?? '').replace(/^Bearer /i, '')
    const { data } = token ? await db.auth.getUser(token) : { data: { user: null } }
    const user = data.user
    if (!user) throw new Aviso('Entre na sua conta para continuar.', 401)
    if (!env('MP_ACCESS_TOKEN')) throw new Aviso('As vendas ainda não abriram. Volte em breve!', 503)

    const { acao } = await req.json().catch(() => ({}))
    if (acao !== 'conferir' && acao !== 'comprar') throw new Aviso('Pedido inválido.')

    const atual = await conferir(user.id)
    if (acao === 'conferir' || atual.pago_em) return Response.json(atual, { headers }) // quem já pagou não paga de novo

    const { count, error } = await db.from('arsenal_conteudo').select('id', { count: 'exact', head: true })
    if (error) throw error
    if (!count) throw new Aviso('As vendas ainda não abriram. Volte em breve!', 503) // sem conteúdo enviado, não cobra

    const pref = await mp('/checkout/preferences', {
      items: [{ id: 'arsenal-2x7', title: 'Arsenal 2x7 - acesso vitalício', quantity: 1, unit_price: PRECO, currency_id: 'BRL' }],
      external_reference: user.id,
      payer: { email: user.email },
      back_urls: { success: VOLTA, pending: VOLTA, failure: VOLTA },
      auto_return: 'approved',
      statement_descriptor: 'ARSENAL2X7',
      payment_methods: { excluded_payment_types: [{ id: 'ticket' }] }, // sem boleto: leva dias para compensar
    })
    // marca que a pessoa foi pagar; sem mexer no número de um pagamento antigo
    const { error: e } = await db.from('compras').upsert({ user_id: user.id }, { onConflict: 'user_id', ignoreDuplicates: true })
    if (e) throw e
    return Response.json({ link: pref.init_point }, { headers })
  } catch (e) {
    if (!(e instanceof Aviso)) console.error(e)
    return Response.json({ erro: e instanceof Aviso ? e.message : 'Algo deu errado. Tente de novo.' }, { status: e instanceof Aviso ? e.status : 500, headers })
  }
})
