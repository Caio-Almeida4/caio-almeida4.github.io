import "./projetocard.css"

interface ProjetoCardProps {
  number: string
  title: string
  description: string
  technologies: string[]
  label: string
  repositoryUrl: string
}

export function ProjetoCard({
  number,
  title,
  description,
  technologies,
  label,
  repositoryUrl,
}: ProjetoCardProps) {
  return (
    <article className="project-card">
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
          <span className="project-card-marker" aria-hidden="true">↗</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="project-technologies" aria-label="Tecnologias utilizadas">
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <a
          className="project-card-link"
          href={repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver repositório <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}
