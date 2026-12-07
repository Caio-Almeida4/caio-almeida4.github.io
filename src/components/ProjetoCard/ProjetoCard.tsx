import "./projetocard.css"

interface ProjetoCardProps {
  number: string
  title: string
  description: string
  technologies: string[]
  hardSkills: string[]
  softSkills: string[]
  experience: string
  label: string
  repositoryUrl: string
}

export function ProjetoCard({
  number,
  title,
  description,
  technologies,
  hardSkills,
  softSkills,
  experience,
  label,
  repositoryUrl,
}: ProjetoCardProps) {
  return (
    <article className="project-card">
      <details className="project-card-details">
        <summary className="project-card-summary">
          <div className="project-card-art" aria-hidden="true">
            <span className="project-art-window">
              <span />
              <span />
              <span />
            </span>
            <span className="project-art-line project-art-line-one" />
            <span className="project-art-line project-art-line-two" />
            <span className="project-art-orbit" />
            <span className="project-art-number">{number}</span>
          </div>
          <div className="project-card-content">
            <div className="project-card-meta">
              <span>{label}</span>
              <span className="project-card-marker" aria-hidden="true">+</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="project-technologies" aria-label="Tecnologias utilizadas">
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <span className="project-card-prompt">Clique para conhecer o que aprendi</span>
          </div>
        </summary>
        <div className="project-card-details-content">
          <section className="project-learning-section" aria-labelledby={`hard-skills-${number}`}>
            <h4 id={`hard-skills-${number}`}>Hard skills</h4>
            <ul>
              {hardSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
          <section className="project-learning-section" aria-labelledby={`soft-skills-${number}`}>
            <h4 id={`soft-skills-${number}`}>Soft skills</h4>
            <ul>
              {softSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
          <section className="project-experience-section" aria-labelledby={`experience-${number}`}>
            <h4 id={`experience-${number}`}>Experiência no projeto</h4>
            <p>{experience}</p>
          </section>
          <a
            className="project-card-link"
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver repositório <span aria-hidden="true">↗</span>
          </a>
        </div>
      </details>
    </article>
  )
}
