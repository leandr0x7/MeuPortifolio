/*
 * Até quando o acesso vale, a partir do que o Mercado Pago responde em GET /preapproval/{id}.
 * Conta a última cobrança paga + 1 mês + 3 dias de folga (cartão recusado tem novas tentativas).
 */
const FOLGA = 3
const mais = (data, dias, meses = 0) => {
  const d = new Date(data)
  const dia = d.getUTCDate()
  d.setUTCMonth(d.getUTCMonth() + meses)
  if (d.getUTCDate() !== dia) d.setUTCDate(0) // 31/01 + 1 mês = 28/02, e não 03/03
  d.setUTCDate(d.getUTCDate() + dias)
  return d.toISOString()
}

export function validade(p) {
  const pago = p.summarized?.last_charged_date
  if (pago && p.summarized?.charged_quantity > 0) return mais(pago, p.status === 'cancelled' ? 0 : FOLGA, 1)
  // cartão aceito, mas a 1ª cobrança ainda não caiu: libera por alguns dias desde a criação
  if (p.status === 'authorized') return mais(p.date_created, FOLGA)
  return null
}

/* A data mais distante; vazio conta como nada. Compara como data: o banco devolve outro formato de texto. */
export const maior = (a, b) => (!a ? b : !b ? a : new Date(a) > new Date(b) ? a : b)
