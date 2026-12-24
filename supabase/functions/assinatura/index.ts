import { createClient } from 'npm:@supabase/supabase-js@2.86.0'
import { maior, validade } from './validade.js'

/*
 * Assinatura do Arsenal 2x7 (Mercado Pago, cobrança mensal no cartão).
 * Segredo necessário no Supabase (Edge Functions → Secrets): MP_ACCESS_TOKEN.
 * Sem avisos (webhook): a situação é conferida direto no Mercado Pago quando a pessoa
 * volta do pagamento ou quando o acesso vence. Quem decide é sempre a resposta deles.
 * ponytail: estorno feito no painel do Mercado Pago não corta o acesso na hora (vale até valido_ate).
 */
const PRECO = 19.97 // mudou aqui? mude também em public/arsenal/conta.js
const VOLTA = 'https://www.leandro2x7.online/arsenal/index.html?assinatura=retorno'
const ORIGENS = ['https://www.leandro2x7.online', 'https://leandro2x7.online', 'http://localhost:5173']

const env = (k: string) => Deno.env.get(k) ?? ''
const chave = env('SUPABASE_SERVICE_ROLE_KEY') || JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}').default
const db = createClient(env('SUPABASE_URL'), chave, { auth: { persistSession: false } })

class Aviso extends Error {
  status: number
  constructor(msg: string, status = 400) { super(msg); this.status = status }
}

async function mp(caminho: string, method = 'GET', body?: unknown) {
  const r = await fetch(`https://api.mercadopago.com/preapproval${caminho}`, {
    method,
    headers: { Authorization: `Bearer ${env('MP_ACCESS_TOKEN')}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const dados = await r.json().catch(() => ({}))
  if (!r.ok) {
    console.error('mercado pago', method, r.status, dados?.message)
    throw new Aviso('O Mercado Pago não respondeu como esperado. Tente de novo em alguns minutos.', 502)
  }
  return dados
}

/* `antes` = validade já gravada: dias pagos nunca somem ao cancelar ou assinar de novo */
async function guardar(userId: string, p: Record<string, any>, antes: string | null) {
  if (p.external_reference !== userId) throw new Aviso('Assinatura de outra conta.', 403)
  const linha = { user_id: userId, preapproval_id: p.id, status: p.status, valido_ate: maior(antes, validade(p)), atualizado_em: new Date().toISOString() }
  const { error } = await db.from('assinaturas').upsert(linha)
  if (error) throw error
  return { status: linha.status, valido_ate: linha.valido_ate }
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
    if (!env('MP_ACCESS_TOKEN')) throw new Aviso('As assinaturas ainda não abriram. Volte em breve!', 503)

    const { acao, email } = await req.json().catch(() => ({}))
    const { data: atual, error } = await db.from('assinaturas').select('preapproval_id, valido_ate').eq('user_id', user.id).maybeSingle()
    if (error) throw error
    const antes = atual?.valido_ate ?? null
    const mpAtual = atual ? await mp(`/${atual.preapproval_id}`) : null

    if (acao === 'conferir') return Response.json(mpAtual ? await guardar(user.id, mpAtual, antes) : { status: null, valido_ate: null }, { headers })

    if (acao === 'cancelar') {
      if (!mpAtual) throw new Aviso('Você não tem assinatura.', 404)
      if (mpAtual.status !== 'cancelled') await mp(`/${mpAtual.id}`, 'PUT', { status: 'cancelled' })
      return Response.json(await guardar(user.id, await mp(`/${mpAtual.id}`), antes), { headers })
    }

    if (acao === 'assinar') {
      if (mpAtual?.status === 'authorized') return Response.json(await guardar(user.id, mpAtual, antes), { headers })
      const pagador = String(email || user.email).trim().toLowerCase()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pagador) || pagador.length > 200) throw new Aviso('Confira o e-mail do Mercado Pago.')
      // a tentativa anterior sai de cena, para não sobrar um link antigo que ainda cobre
      if (mpAtual && mpAtual.status !== 'cancelled') await mp(`/${mpAtual.id}`, 'PUT', { status: 'cancelled' })
      const nova = await mp('', 'POST', {
        reason: 'Arsenal 2x7 - assinatura mensal',
        external_reference: user.id,
        payer_email: pagador,
        back_url: VOLTA,
        status: 'pending',
        auto_recurring: { frequency: 1, frequency_type: 'months', transaction_amount: PRECO, currency_id: 'BRL' },
      })
      await guardar(user.id, { ...nova, external_reference: user.id }, antes)
      return Response.json({ link: nova.init_point }, { headers })
    }
    throw new Aviso('Pedido inválido.')
  } catch (e) {
    if (!(e instanceof Aviso)) console.error(e)
    return Response.json({ erro: e instanceof Aviso ? e.message : 'Algo deu errado. Tente de novo.' }, { status: e instanceof Aviso ? e.status : 500, headers })
  }
})
