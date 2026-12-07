import "./sidebar.css"
import fotoPerfil from "../../assets/20250806_184316.jpg"

export type PortfolioPage = "sobre" | "projetos" | "contato" | "nao-encontrada"

interface SidebarProps {
  activePage: PortfolioPage
}

const navigation = [
  { label: "Currículo", route: "sobre", page: "sobre" },
  { label: "Projetos", route: "projetos", page: "projetos" },
  { label: "Contato", route: "contato", page: "contato" },
] as const

export function Sidebar({ activePage }: SidebarProps) {
  return (
    <aside className="sidebar">
      <a
        className="sidebar-home"
        href={`${import.meta.env.BASE_URL}#/projetos`}
        aria-label="Caio Rodrigues — projetos"
      >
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
            {navigation.map(({ label, route, page }) => (
              <li key={page}>
                <a
                  href={`${import.meta.env.BASE_URL}#/${route}`}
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