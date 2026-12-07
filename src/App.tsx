import { useEffect } from "react"
import "./App.css"
import { Sidebar, type PortfolioPage } from "./components/sidebar/Sidebar"
import { Contato } from "./pages/Contato/Contato"
import { Projetos } from "./pages/Projetos/Projetos"
import { SobreMim } from "./pages/SobreMim/SobreMim"

const pageTitles: Record<PortfolioPage, string> = {
  sobre: "Currículo | Caio Rodrigues",
  projetos: "Projetos | Caio Rodrigues",
  contato: "Contato | Caio Rodrigues",
  "nao-encontrada": "Página não encontrada | Caio Rodrigues",
}

function resolvePage(pathname: string): PortfolioPage {
  const path = pathname.replace(/\/+$/, "") || "/"

  if (path === "/") return "projetos"
  if (path === "/sobre") return "sobre"
  if (path === "/projetos") return "projetos"
  if (path === "/contato") return "contato"
  return "nao-encontrada"
}

function NotFound() {
  return (
    <section className="page-intro not-found-page" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · NÃO ENCONTRADA</p>
      <h1 id="not-found-title">Esta página não existe.</h1>
      <a className="primary-link" href="/projetos">
        Ver projetos <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}

function App() {
  const page = resolvePage(window.location.pathname)

  useEffect(() => {
    if (window.location.pathname === "/") {
      window.history.replaceState(null, "", "/projetos")
    }
    document.title = pageTitles[page]
  }, [page])

  return (
    <div className="portfolio-layout">
      <Sidebar activePage={page} />
      <main className="portfolio-main">
        {page === "sobre" && <SobreMim />}
        {page === "projetos" && <Projetos />}
        {page === "contato" && <Contato />}
        {page === "nao-encontrada" && <NotFound />}
        <footer className="site-footer">
        </footer>
      </main>
    </div>
  )
}

export default App
