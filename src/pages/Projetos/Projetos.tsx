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
    hardSkills: [
      "Integração entre frontend e API",
      "Autenticação e autorização com JWT",
      "Análise de dados e dashboards",
      "Automação do tratamento de manifestos",
    ],
    softSkills: [
      "Colaboração em equipe multidisciplinar",
      "Comunicação de requisitos",
      "Resolução de problemas",
      "Organização e priorização",
    ],
    experience:
      "Desenvolver a plataforma em equipe foi uma oportunidade de conectar diferentes partes de uma operação real. Trabalhei na construção de uma solução que transforma dados de viagens em informações mais claras para apoiar decisões do dia a dia.",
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
    hardSkills: [
      "Modelagem de dados relacionais",
      "Desenvolvimento e integração de APIs",
      "Persistência com MySQL e Prisma",
      "Organização e rastreabilidade de informações",
    ],
    softSkills: [
      "Atenção aos detalhes",
      "Análise de requisitos",
      "Colaboração e troca de conhecimento",
      "Comunicação clara",
    ],
    experience:
      "O projeto trouxe o desafio de organizar normas técnicas em uma plataforma mais acessível e rastreável. A experiência envolveu compreender as necessidades do contexto aeronáutico e colaborar para transformar informações complexas em uma estrutura útil para consulta e auditoria.",
    repositoryUrl: "https://github.com/Giommn/CodeWave-2DSM-API",
  },
  {
    number: "03",
    title: "Web scraping · Coleta de dados",
    label: "Projeto acadêmico · 1º semestre",
    description:
      "Pipeline de automação em Python para extrair, limpar e modelar conjuntos de dados públicos, facilitando a criação de relatórios e a análise posterior de métricas estratégicas.",
    technologies: ["Python", "Web scraping", "Automação", "Tratamento de dados"],
    hardSkills: [
      "Automação de coleta de dados com Python",
      "Extração de dados públicos",
      "Limpeza e preparação de conjuntos de dados",
      "Modelagem de dados para análise",
    ],
    softSkills: [
      "Pensamento analítico",
      "Autonomia na investigação",
      "Atenção à qualidade dos dados",
      "Persistência na resolução de problemas",
    ],
    experience:
      "Foi uma experiência prática de transformar dados públicos dispersos em uma base organizada para análise. O trabalho exigiu investigar as fontes, lidar com inconsistências e estruturar as informações para que pudessem ser aproveitadas em relatórios.",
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
