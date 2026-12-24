import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

function WhatsappIcon({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5c0-5.19 4.23-9.41 9.42-9.41a9.4 9.4 0 0 1 9.41 9.42c0 5.19-4.23 9.4-9.42 9.4zm8.02-17.42A11.27 11.27 0 0 0 12.04.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.52 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.77 1.47h.01c6.24 0 11.32-5.08 11.32-11.33 0-3.03-1.18-5.87-3.31-8.01z" />
    </svg>
  )
}

/*
 * Chrome fixo da referência (drukarov.com):
 * — logo no canto superior esquerdo (volta ao menu de entrada)
 * — menu no canto superior direito com sublinhado branco + hover prata
 * — ícone do WhatsApp fixo no canto inferior esquerdo
 */
const MENU = [
  { id: 'about', label: 'Sobre' },
  { id: 'work', label: 'Projetos' },
  { id: 'services', label: 'Serviços', className: 'max-md:hidden' }, // no celular não cabe ao lado da marca
  { id: 'contact', label: 'Contato' },
]

const appear = (delay) => ({
  initial: { opacity: 0, y: -16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function SiteChrome() {
  const { pathname } = useLocation()
  const [active, setActive] = useState('start')
  const isHome = pathname === '/portfolio'
  // páginas de orçamento enviadas ao cliente: só a marca, sem links que tirem ele dali
  const semMenu = pathname === '/proposta' || pathname === '/orcamento' || pathname.startsWith('/p/')

  /* scroll-spy: marca o item do menu conforme a seção visível */
  useEffect(() => {
    if (!isHome) {
      setActive('')
      return
    }
    const sections = ['start', 'about', 'work', 'services', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [isHome])

  // o menu de cartões já é a navegação
  if (pathname === '/') return null

  return (
    <>
      {/* logo */}
      <motion.div
        {...appear(0.1)}
        className="fixed left-5 top-5 z-30 md:left-[70px] md:top-[50px]"
      >
        {semMenu ? (
          <p className="whitespace-pre font-display text-[18px] font-bold leading-[22px] tracking-tight text-ink opacity-60">
            {'Leandro\n2x7'}
          </p>
        ) : (
          <Link
            to="/"
            className="block h-[44px] w-[130px] overflow-hidden opacity-60 transition-opacity duration-300 hover:opacity-100"
          >
            <p className="whitespace-pre font-display text-[18px] font-bold leading-[22px] tracking-tight text-ink">
              {'Leandro\n2x7'}
            </p>
          </Link>
        )}
      </motion.div>

      {/* menu */}
      <nav
        hidden={semMenu}
        className="fixed right-5 top-5 z-30 flex h-[30px] flex-row items-start gap-6 md:right-[70px] md:top-[50px] md:gap-[7vh]"
      >
        {MENU.map((item, i) => (
          <motion.div key={item.id} {...appear(0.15 + i * 0.08)} className={item.className}>
            <Link to={item.to || `/portfolio#${item.id}`} className="group relative block">
              <p
                className={`type-h6 transition-colors duration-300 ${
                  active === item.id ? 'text-ink' : 'text-grey-light group-hover:text-ink'
                }`}
              >
                {item.label}
              </p>
              <span className="pointer-events-none absolute -bottom-0.5 left-0 block h-[2px] w-full overflow-hidden">
                <span className="absolute inset-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[102%]" />
                <span className="absolute inset-0 -translate-x-[102%] bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
              </span>
            </Link>
          </motion.div>
        ))}
      </nav>

      {/* WhatsApp fixo */}
      <motion.a
        {...appear(0.4)}
        href="https://wa.me/5581991436201"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 left-5 z-30 opacity-60 transition-opacity duration-300 hover:opacity-100 md:bottom-[50px] md:left-[70px]"
      >
        <span className="text-ink">
          <WhatsappIcon size={26} />
        </span>
      </motion.a>
    </>
  )
}
