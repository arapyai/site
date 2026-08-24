import { projects } from './projects.js'

function Arrow() {
  return (
    <svg className="arrow-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d="M6 18 18 6M9 6h9v9" />
    </svg>
  )
}

function ArrowDown() {
  return (
    <svg className="arrow-icon arrow-down" aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 4v16M5 13l7 7 7-7" />
    </svg>
  )
}

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual theme-${project.theme}`}>
      <img
        src={project.image}
        alt={`Tela do projeto ${project.title}`}
        loading="lazy"
        style={{ objectPosition: project.imagePosition ?? 'center' }}
      />
    </div>
  )
}

function ProjectItem({ project, index }) {
  return (
    <article className={`project project-${index + 1} ${index % 2 === 1 ? 'project-reverse' : ''}`}>
      <div className="project-inner">
        <ProjectVisual project={project} />
        <div className="project-copy">
          <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
          {project.eyebrow ? <p className="project-eyebrow">{project.eyebrow}</p> : null}
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <ul className="tags" aria-label="Tecnologias utilizadas">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="project-links">
            {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Visitar projeto <Arrow /></a> : null}
            {project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">Ver repositório <Arrow /></a> : null}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Arapy, início">arapy<span>.</span></a>
        <nav aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">Tecnologia para ideias que precisam <em>existir.</em></h1>
          <div className="hero-bottom">
            <p>Projetamos e desenvolvemos produtos digitais para impacto público, cultura, educação e negócios.</p>
            <a className="hero-link" href="#projetos">Conheça nosso trabalho <ArrowDown /></a>
          </div>
        </section>

        <section className="portfolio" id="projetos" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Projetos selecionados</h2>
          </div>
          <div className="projects-list">
            {projects.map((project, index) => <ProjectItem key={project.title} project={project} index={index} />)}
          </div>
        </section>

        <section className="contact" id="contato" aria-labelledby="contact-title">
          <h2 id="contact-title">Tem uma ideia que merece ganhar forma?</h2>
          <a href="mailto:pedro@markun.com.br">Vamos conversar <Arrow /></a>
        </section>
      </main>

      <footer>
        <a className="wordmark footer-mark" href="#top">arapy<span>.</span></a>
        <p>Tecnologia feita com propósito.</p>
      </footer>
    </>
  )
}
