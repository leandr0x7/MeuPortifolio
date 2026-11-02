const COLUMNS = [
  {
    heading: 'Navegação',
    links: [
      { label: 'Sobre', href: '#sobre' },
      { label: 'Projetos', href: '#projetos' },
      { label: 'Stack', href: '#stack' },
      { label: 'Contato', href: '#contato' },
    ],
  },
  {
    heading: 'Conexões',
    links: [
      { label: 'Email', href: 'mailto:leandro.dev.web1@gmail.com' },
      { label: 'Instagram', href: 'https://www.instagram.com/leandro.2x7', external: true },
      { label: 'WhatsApp', href: 'https://wa.me/5581991436201', external: true },
    ],
  },
  {
    heading: 'Info',
    links: [
      { label: 'Pernambuco — BR', href: null },
      { label: 'Disponível para projetos', href: null },
      { label: 'LEANDRO 2X7', href: null },
    ],
  },
]

function StarMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z" />
    </svg>
  )
}

export default function SiteFooter() {
  return (
    <footer className="hairline-t px-6 py-16">
      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2 text-white transition-opacity hover:opacity-70">
            <StarMark />
            <span className="text-sm font-medium tracking-tight">leandro.dev</span>
          </a>
          <p className="mt-4 text-sm text-white/40">
            © 2026 Leandro 2x7 — Software &amp; Web
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.heading}>
            <p className="font-mono-tech mb-4 text-xs uppercase text-white/35">{col.heading}</p>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span className="text-sm text-white/40">{link.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
