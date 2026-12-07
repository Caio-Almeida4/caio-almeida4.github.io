import "./sidebar.css"
import fotoPerfil from "../../assets/20250806_184316.jpg"

export type PortfolioPage = "sobre" | "projetos" | "contato" | "nao-encontrada"

interface SidebarProps {
  activePage: PortfolioPage
}

const navigation = [
  { label: "Currículo", href: "/sobre", page: "sobre" },
  { label: "Projetos", href: "/projetos", page: "projetos" },
  { label: "Contato", href: "/contato", page: "contato" },
] as const

export function Sidebar({ activePage }: SidebarProps) {
  return (
    <aside className="sidebar">
      <a className="sidebar-home" href="/projetos" aria-label="Caio Rodrigues — projetos">
        <div className="sidebar-header">
          <div className="sidebar-avatar">
            <img src={fotoPerfil} alt="Foto de perfil de Caio Rodrigues" />
          </div>
          <h2>Caio Rodrigues</h2>
          <p className="sidebar-role">PORTFÓLIO PESSOAL</p>
        </div>
      </a>

      <div className="sidebar-content">
        <nav aria-label="Navegação principal">
          <ul>
            {navigation.map(({ label, href, page }) => (
              <li key={page}>
                <a
                  href={href}
                  aria-current={activePage === page ? "page" : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  )
}