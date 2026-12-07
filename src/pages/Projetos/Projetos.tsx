import { ProjetoCard } from "../../components/ProjetoCard/ProjetoCard"
import "./projetos.css"

const projects = [
  {
    number: "01",
    title: "Newe · Gestão de operações",
    label: "Projeto integrador · 3º semestre",
    description:
      "Sistema web para centralizar o controle de motoristas agregados, acompanhar viagens, disponibilidade, produtividade e rentabilidade. Automatiza a importação e o tratamento de manifestos e oferece dashboards, rankings e relatórios para apoiar decisões operacionais.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Chart.js",
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Supabase",
      "JWT",
      "Docker",
      "Maven",
      "JUnit",
    ],
    repositoryUrl: "https://github.com/FATCK06/ProjectAPI_ThirdSemester",
  },
  {
    number: "02",
    title: "AKAER · Normas aeronáuticas",
    label: "Projeto integrador · 2º semestre",
    description:
      "Plataforma web para centralizar, organizar e relacionar normas técnicas aeronáuticas da AKAER, substituindo processos manuais por uma base rastreável e acessível e facilitando análise e auditoria.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "JWT",
      "MySQL",
      "Prisma ORM",
    ],
    repositoryUrl: "https://github.com/Giommn/CodeWave-2DSM-API",
  },
  {
    number: "03",
    title: "Web scraping · Coleta de dados",
    label: "Projeto acadêmico · 1º semestre",
    description:
      "Pipeline de automação em Python para extrair, limpar e modelar conjuntos de dados públicos, facilitando a criação de relatórios e a análise posterior de métricas estratégicas.",
    technologies: ["Python", "Web scraping", "Automação", "Tratamento de dados"],
    repositoryUrl: "https://github.com/Equipe-CodeLand/API-2023.1",
  },
]

export function Projetos() {
  return (
    <article className="projects-page" aria-labelledby="projects-title">
      <header className="page-intro projects-intro">
        <p className="eyebrow">TRABALHOS SELECIONADOS</p>
        <h1 id="projects-title">Projetos</h1>
        <p className="page-intro-copy">
          Projetos acadêmicos integradores desenvolvidos em parceria com
          empresas e equipes multidisciplinares.
        </p>
      </header>
      <div className="projects-list">
        {projects.map((project) => (
          <ProjetoCard key={project.number} {...project} />
        ))}
      </div>
    </article>
  )
}
