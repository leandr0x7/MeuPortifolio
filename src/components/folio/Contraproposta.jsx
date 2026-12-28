import { useRef, useState } from 'react'
import { MessageSquareText, X } from 'lucide-react'
import { CONFIG } from '../../data/servicos'
import { computeProposta, emReais, opcoesDe } from '../../data/proposta'

const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const campo = 'w-full rounded-lg border border-white/20 bg-bg px-4 py-3 text-[16px] text-ink outline-none focus-visible:border-ink'

/* Botão flutuante da proposta: o cliente diz quanto pode pagar e o pedido vai pronto pelo WhatsApp. */
export default function Contraproposta({ data }) {
  const janela = useRef(null)
  const opcoes = opcoesDe(data)
  const recomendada = opcoes.findIndex((o) => o.recomendada)
  const [qual, setQual] = useState(Math.max(recomendada, 0))
  const [valor, setValor] = useState('')
  const [recado, setRecado] = useState('')
  const nome = (i) => opcoes[i].nome || `Opção ${i + 1}`
  const total = (i) => brl(computeProposta(opcoes[i]).total)

  const enviar = (e) => {
    e.preventDefault()
    const sobre = opcoes.length > 1 ? `a opção "${nome(qual)}"` : `a proposta${data.projeto ? ` "${data.projeto}"` : ''}`
    const texto =
      `Olá, ${CONFIG.owner}! Sou ${data.cliente || 'o cliente'} e quero fazer uma contraproposta para ${sobre}.\n\n` +
      `Valor da proposta: ${total(qual)}\nMinha contraproposta: R$ ${valor}` +
      (recado.trim() ? `\n\n${recado.trim()}` : '')
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
    janela.current.close()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => janela.current.showModal()}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-3 rounded-full border border-white/25 bg-[#1b1b1d] px-5 py-3.5 text-[15px] font-medium text-ink shadow-[0_16px_40px_-12px_#000] transition-colors duration-300 hover:border-ink md:bottom-8 md:right-8"
      >
        <MessageSquareText size={18} aria-hidden="true" />
        Enviar contraproposta
      </button>

      <dialog
        ref={janela}
        aria-labelledby="contra-titulo"
        onClick={(e) => e.target === janela.current && janela.current.close()}
        className="m-auto max-h-[calc(100dvh-24px)] w-[min(460px,calc(100vw-24px))] overflow-auto rounded-2xl border border-white/15 bg-[#141416] text-ink backdrop:bg-black/75"
      >
        <form onSubmit={enviar} className="flex flex-col gap-5 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="contra-titulo" className="type-h5 text-ink">Sua contraproposta</h2>
            <button type="button" aria-label="Fechar" onClick={() => janela.current.close()} className="-mr-2 -mt-1 rounded-full p-2 text-grey-light transition-colors hover:text-ink">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <p className="-mt-2 text-[14px] leading-relaxed text-grey-light">
            Fique à vontade para enviar a sua contraproposta. Vamos analisar com carinho e ver se há possibilidade.
          </p>

          {opcoes.length > 1 ? (
            <label className="flex flex-col gap-2 text-[14px] text-grey-light">
              Para qual opção?
              <select value={qual} onChange={(e) => setQual(Number(e.target.value))} className={campo}>
                {opcoes.map((_, i) => (
                  <option key={i} value={i}>{nome(i)} · {total(i)}</option>
                ))}
              </select>
            </label>
          ) : (
            <p className="flex justify-between gap-4 text-[15px] text-grey-light">
              Valor da proposta <span className="text-ink">{total(0)}</span>
            </p>
          )}

          <label className="flex flex-col gap-2 text-[14px] text-grey-light">
            Quanto você gostaria de pagar?
            <span className="relative block">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[20px] text-grey-light">R$</span>
              <input
                required
                inputMode="numeric"
                autoComplete="off"
                placeholder="0"
                value={valor}
                onChange={(e) => setValor(emReais(e.target.value))}
                className={`${campo} pl-14 text-[24px] font-semibold`}
              />
            </span>
          </label>

          <label className="flex flex-col gap-2 text-[14px] text-grey-light">
            Quer explicar alguma coisa? (opcional)
            <textarea rows={3} maxLength={600} value={recado} onChange={(e) => setRecado(e.target.value)} className={`${campo} resize-none`} />
          </label>

          <button className="type-label inline-flex justify-center rounded-full bg-ink px-8 py-4 text-bg transition-opacity duration-300 hover:opacity-80">
            Enviar pelo WhatsApp
          </button>
        </form>
      </dialog>
    </>
  )
}
