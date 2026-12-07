import { useEffect, useState } from "react"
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

function resolvePage(route: string): PortfolioPage {
  const path = route.replace(/^#?\/?/, "").replace(/\/+$/, "")

  if (!path || path === "projetos") return "projetos"
  if (path === "sobre") return "sobre"
  if (path === "contato") return "contato"
  return "nao-encontrada"
}

function NotFound() {
  return (
    <section className="page-intro not-found-page" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · NÃO ENCONTRADA</p>
      <h1 id="not-found-title">Esta página não existe.</h1>
      <a className="primary-link" href={`${import.meta.env.BASE_URL}#/projetos`}>
        Ver projetos <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}

function App() {
  const [page, setPage] = useState(() =>
    resolvePage(window.location.hash || "/projetos"),
  )

  useEffect(() => {
    const updatePage = () => {
      const currentPage = resolvePage(window.location.hash || "/projetos")
      setPage(currentPage)
      document.title = pageTitles[currentPage]
    }

    if (!window.location.hash) {
      window.location.hash = "/projetos"
    }
    updatePage()
    window.addEventListener("hashchange", updatePage)

    return () => window.removeEventListener("hashchange", updatePage)
  }, [])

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
