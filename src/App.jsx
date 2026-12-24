import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import OrcamentoPage from './pages/OrcamentoPage'
import CriarOrcamentoPage from './pages/CriarOrcamentoPage'
import PropostaPage from './pages/PropostaPage'
import PainelPage from './pages/PainelPage'
import LinksPage from './pages/LinksPage'
import SiteChrome from './components/folio/SiteChrome'
import { projects } from './data/projects'

/*
 * Rotas espelhando a referência: one-page em "/portfolio" e uma rota de estudo de
 * caso por projeto no nível raiz (como ./rsbank e ./crave no original).
 * O chrome fixo persiste entre as páginas; AnimatePresence cuida das
 * transições de rota.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  /* rolagem suave com inércia na roda do mouse */
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true })
    return () => lenis.destroy()
  }, [])

  useEffect(() => {
    const ir = () => {
      const el = hash && document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      return !!el
    }
    if (ir()) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    if (!hash) return
    // vindo de outra página, a seção só existe depois da transição: espera até 3s por ela
    const fim = Date.now() + 3000
    const id = setInterval(() => { if (ir() || Date.now() > fim) clearInterval(id) }, 100)
    return () => clearInterval(id)
  }, [pathname, hash])

  return null
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollManager />
      <SiteChrome />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {/* "/" é o menu de entrada; links antigos como /#work seguem para o portfólio */}
          <Route path="/" element={location.hash ? <Navigate to={{ pathname: '/portfolio', hash: location.hash }} replace /> : <LinksPage />} />
          <Route path="/portfolio" element={<Home />} />
          <Route path="/orcamento" element={<OrcamentoPage />} />
          <Route path="/criar-orcamento" element={<CriarOrcamentoPage />} />
          <Route path="/proposta" element={<PropostaPage />} />
          <Route path="/p/:codigo" element={<PropostaPage />} />
          <Route path="/painel" element={<PainelPage />} />
          {projects.map((project) => (
            <Route
              key={project.slug}
              path={`/${project.slug}`}
              element={<ProjectPage project={project} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
