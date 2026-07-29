/*
 * Link com o sublinhado da referência: barra branca fixa que sai para a
 * direita no hover enquanto uma barra laranja (#ba7729) entra pela esquerda.
 */
export default function UnderlineLink({
  href,
  children,
  size = 'h6', // 'h5' | 'h6'
  external = false,
  className = '',
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`group relative inline-block text-ink ${className}`}
    >
      <span className={size === 'h5' ? 'type-h5' : 'type-h6'}>{children}</span>
      <span className="pointer-events-none absolute -bottom-0.5 left-0 block h-[2px] w-full overflow-hidden">
        <span className="absolute inset-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[102%]" />
        <span className="absolute inset-0 -translate-x-[102%] bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
      </span>
    </a>
  )
}
