import "./sobremim.css"

const skillGroups = [
  {
    label: "Linguagens e tecnologias",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "SQL", "HTML5", "CSS3"],
  },
  {
    label: "Frameworks e bibliotecas",
    skills: ["React", "Node.js", "Express", "Bootstrap", "Spring Boot", "Spring Security", "Chart.js"],
  },
  {
    label: "Bancos de dados",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Apache Cassandra", "Neo4j", "NoSQL"],
  },
  {
    label: "Ferramentas e ambientes",
    skills: ["Git", "GitHub", "Docker", "Maven", "JUnit", "Vite", "Scrum/Kanban", "Pacote Office"],
  },
]

const education = [
  {
    institution: "FATEC São José dos Campos – Prof. Jessen Vidal",
    course: "Tecnólogo em Desenvolvimento de Software Multiplataforma",
    period: "Cursando o 3º semestre · conclusão prevista para junho de 2028",
  },
  {
    institution: "ETEC (Escola Técnica Estadual)",
    course: "Técnico em Desenvolvimento de Sistemas",
    period: "Concluído em dezembro de 2022",
  },
]

export function SobreMim() {
  return (
    <article className="resume-page" aria-labelledby="resume-title">
      <header className="page-intro">
        <p className="eyebrow">PERFIL · CURRÍCULO</p>
        <h1 id="resume-title">Currículo</h1>
        <p className="page-intro-copy">
          Estudante de Desenvolvimento de Software Multiplataforma na FATEC,
          com formação técnica em Informática e inglês avançado.
        </p>
      </header>

      <div className="resume-sheet">
        <header className="resume-sheet-header">
          <div>
            <p className="resume-kicker">SÃO JOSÉ DOS CAMPOS, SP</p>
            <h2>Caio Rodrigues</h2>

          </div>
          <span className="resume-monogram" aria-hidden="true">CR</span>
        </header>

        <section className="resume-block" aria-labelledby="profile-heading">
          <h3 id="profile-heading">Resumo profissional</h3>
          <p>
            Estudante de Desenvolvimento de Software Multiplataforma na FATEC
            (3º semestre), com formação técnica em Informática pela ETEC e
            inglês avançado. Experiência prática no desenvolvimento de soluções
            de software por meio de projetos integradores
            (API) em parceria com empresas reais.
          </p>
        </section>

        <section className="resume-block" aria-labelledby="experience-heading">
          <h3 id="experience-heading">Experiência prática</h3>
          <p>
            Desenvolvimento de soluções de software, sistemas web em projetos acadêmicos integradores realizados
            em parceria com empresas.
          </p>
        </section>

        <section className="resume-block" aria-labelledby="education-heading">
          <h3 id="education-heading">Formação acadêmica</h3>
          <div className="resume-entries">
            {education.map((entry) => (
              <div className="resume-entry" key={entry.institution}>
                <h4>{entry.institution}</h4>
                <p>{entry.course}</p>
                <span>{entry.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-block" aria-labelledby="skills-heading">
          <h3 id="skills-heading">Habilidades técnicas</h3>
          <div className="resume-skill-groups">
            {skillGroups.map((group) => (
              <div className="resume-skill-group" key={group.label}>
                <h4>{group.label}</h4>
                <ul className="resume-skills">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="resume-infrastructure">
            <strong>Infraestrutura de TI:</strong> montagem, manutenção e
            diagnóstico preventivo de computadores.
          </p>
        </section>

        <section className="resume-block" aria-labelledby="languages-heading">
          <h3 id="languages-heading">Idiomas</h3>
          <div className="resume-language">
            <strong>Inglês</strong>
            <span>Avançado · Wizard (2022–2025)</span>
          </div>
        </section>
      </div>
    </article>
  )
}
