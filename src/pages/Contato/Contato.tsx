import "./contato.css"

export function Contato() {
  return (
    <article className="contact-page" aria-labelledby="contact-title">
      <header className="page-intro">
        <p className="eyebrow">VAMOS CONVERSAR</p>
        <h1 id="contact-title">Contato</h1>
        <p className="page-intro-copy">
          Estou em busca de uma oportunidade de estágio em Desenvolvimento de
          Software. Entre em contato por um dos canais abaixo.
        </p>
      </header>

      <div className="contact-card">
        <span className="contact-card-icon" aria-hidden="true">@</span>
        <div>
          <h2>Fale comigo</h2>
          <ul className="contact-methods">
            <li>
              <span>E-mail</span>
              <a href="mailto:contato.caiorodri@gmail.com">
                contato.caiorodri@gmail.com
              </a>
            </li>
            <li>
              <span>Telefone</span>
              <a href="tel:+5512991017404">(12) 99101-7404</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/caio-rodri1/"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/caio-rodri1
              </a>
            </li>
            <li>
              <span>Localização</span>
              <address>São José dos Campos, SP</address>
            </li>
          </ul>
        </div>
      </div>
      <a
        className="text-link contact-project-link"
        href={`${import.meta.env.BASE_URL}#/projetos`}
      >
        Enquanto isso, conheça meus projetos <span aria-hidden="true">↗</span>
      </a>
    </article>
  )
}
