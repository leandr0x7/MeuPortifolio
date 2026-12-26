import { Heart } from 'lucide-react'
import { alternarCurtida, useCurtidas } from '../../data/curtidas'
import { MIN_CURTIDAS } from '../../data/ranking'

/* Botão de curtir com o total ao lado, a partir de MIN_CURTIDAS. Some se o banco estiver fora do ar. */
export default function BotaoCurtir({ project, className = '' }) {
  const { ranking, minhas } = useCurtidas()
  if (!ranking) return null
  const total = ranking[project.slug]?.curtidas || 0
  const mostra = total >= MIN_CURTIDAS
  const curti = Boolean(minhas[project.slug])
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
    {mostra && (
      <span aria-hidden className="type-label tabular-nums text-ink">
        {total} <span className="hidden text-ink/70 sm:inline">curtidas</span>
      </span>
    )}
    <button
      type="button"
      aria-pressed={curti}
      aria-label={`Curtir o projeto ${project.title}${mostra ? `, ${total} curtidas` : ''}`}
      onClick={() => alternarCurtida(project.slug)}
      className={`type-label inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 py-2.5 sm:px-5 backdrop-blur-sm transition-colors duration-300 ${
        curti ? 'border-accent bg-accent/15 text-ink' : 'border-white/25 bg-bg/40 text-ink hover:border-ink'
      }`}
    >
      <Heart size={16} className={`transition-transform duration-300 ${curti ? 'scale-110 fill-accent text-accent' : ''}`} />
      {curti ? 'Curtido' : 'Curtir'}
    </button>
    </span>
  )
}
