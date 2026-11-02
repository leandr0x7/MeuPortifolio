import { motion } from 'framer-motion'

const LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contato', href: '#contato' },
]

function StarMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z" />
    </svg>
  )
}

export default function Navbar() {
  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 bg-black/70 backdrop-blur-md"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 text-white transition-opacity hover:opacity-70">
          <StarMark />
          <span className="text-sm font-medium tracking-tight">leandro.dev</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a href="mailto:leandro.dev.web1@gmail.com" className="btn-pill-light !py-2 !px-4">
          Fale comigo
        </a>
      </nav>
      <div className="hairline-b mx-auto max-w-[1200px]" />
    </motion.header>
  )
}
