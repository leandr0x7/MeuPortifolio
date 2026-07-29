import { motion } from 'framer-motion'

/*
 * Letreiro infinito (marquee) — equivalente à faixa de features da página
 * de projeto da referência ("Customer Reviews, Related Products…").
 * A lista é duplicada e desliza continuamente em loop linear.
 */
export default function FeatureTicker({ items }) {
  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden border-y border-white/10 py-6">
      <motion.div
        className="flex w-max items-center gap-4 pr-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: items.length * 4, ease: 'linear', repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-4">
            <span className="type-label whitespace-nowrap text-grey-light">{item}</span>
            <span aria-hidden className="h-1 w-1 rounded-full bg-white/25" />
          </span>
        ))}
      </motion.div>

      {/* fades laterais para o letreiro "nascer" e "morrer" suavemente */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  )
}
