import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

function LinkedinIcon({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

/*
 * Chrome fixo da referência (drukarov.com):
 * — logo no canto superior esquerdo (link para #start)
 * — menu no canto superior direito com sublinhado branco + hover laranja
 * — ícone do LinkedIn fixo no canto inferior esquerdo
 */
const MENU = [
  { id: 'about', label: 'Sobre' },
  { id: 'work', label: 'Projetos' },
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
  const isHome = pathname === '/'

  /* scroll-spy: marca o item do menu conforme a seção visível */
  useEffect(() => {
    if (!isHome) {
      setActive('')
      return
    }
    const sections = ['start', 'about', 'work', 'contact']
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

  return (
    <>
      {/* logo */}
      <motion.div
        {...appear(0.1)}
        className="fixed left-5 top-5 z-30 md:left-[70px] md:top-[50px]"
      >
        <Link
          to="/#start"
          className="block h-[44px] w-[130px] overflow-hidden opacity-60 transition-opacity duration-300 hover:opacity-100"
        >
          <p className="whitespace-pre font-display text-[18px] font-bold leading-[22px] tracking-tight text-ink">
            {'Leandro\nCartesian®'}
          </p>
        </Link>
      </motion.div>

      {/* menu */}
      <nav className="fixed right-5 top-5 z-30 flex h-[30px] flex-row items-start gap-6 md:right-[70px] md:top-[50px] md:gap-[7vh]">
        {MENU.map((item, i) => (
          <motion.div key={item.id} {...appear(0.15 + i * 0.08)}>
            <Link to={`/#${item.id}`} className="group relative block">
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

      {/* LinkedIn fixo */}
      <motion.a
        {...appear(0.4)}
        href="https://www.linkedin.com/in/leandro"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="fixed bottom-5 left-5 z-30 opacity-60 transition-opacity duration-300 hover:opacity-100 md:bottom-[50px] md:left-[70px]"
      >
        <span className="text-ink">
          <LinkedinIcon size={26} />
        </span>
      </motion.a>
    </>
  )
}
