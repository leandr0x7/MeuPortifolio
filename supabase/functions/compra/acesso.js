/* O pagamento que dá o acesso vitalício, entre os que o Mercado Pago devolveu.
   Pendente, recusado, estornado ou contestado (charged_back) não vale; pagamento de outra conta também não. */
export const aprovado = (pagamentos, userId) =>
  pagamentos.find((p) => p?.status === 'approved' && p.external_reference === userId) ?? null
