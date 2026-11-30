import { createClient } from '@supabase/supabase-js'

/*
 * Banco do portfólio (Supabase, projeto "Portifolio"): guarda os orçamentos com link curto.
 * A chave publicável é feita para ficar no navegador; quem decide o acesso são as
 * regras do banco: só administradores gravam, o cliente só lê a proposta pelo código.
 */
export const supabase = createClient(
  'https://aofodhmxmqkpwxqlkeno.supabase.co',
  'sb_publishable_GVDfIggLWQD2VB92VEwpvA_BU_AvG7q',
)

export const linkCurto = (codigo) => `${location.origin}/p/${codigo}`
