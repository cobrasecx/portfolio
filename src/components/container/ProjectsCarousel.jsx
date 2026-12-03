// ProjectsCarousel.jsx — carrusel de proyectos destacados
import { useTranslation } from 'react-i18next'
import { ALL_PROJECTS } from '../../data/projects'
import '../../styles/ProjectsCarousel.css'

export const ProjectsCarousel = () => {
  const { t } = useTranslation()
  const FEATURED_PROJECTS = ALL_PROJECTS.filter((p) => p.featured === true)

  return (
    <div
      id="projectsCarousel"
      className="carousel slide projects-carousel"
      data-bs-ride="carousel"
    >
      {/* Indicadores (los puntitos de abajo) */}
      <div className="carousel-indicators">
        {FEATURED_PROJECTS.map((project, i) => (
          <button
            key={project.id}
            type="button"
            data-bs-target="#projectsCarousel"
            data-bs-slide-to={i}
            className={i === 0 ? 'active' : ''}
            aria-current={i === 0 ? 'true' : 'false'}
            aria-label={`${t('home.carousel.goTo')} ${i + 1}`}
          />
        ))}
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        {FEATURED_PROJECTS.map((project, i) => (
          <div
            key={project.id}
            className={`carousel-item${i === 0 ? ' active' : ''}`}
          >
            <article className="projects-carousel__card mx-auto">
              <img
                src={project.image}
                alt={project.title}
                className="projects-carousel__image"
                loading="lazy"
              />
              <div className="projects-carousel__body">
                <h3 className="projects-carousel__title">{project.title}</h3>
                <p className="projects-carousel__desc">{project.description}</p>
                <ul className="projects-carousel__tech list-unstyled d-flex flex-wrap gap-2 justify-content-center">
                  {project.tech.map((tech) => (
                    <li key={tech} className="badge text-bg-secondary">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="d-flex justify-content-center gap-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    {t('home.carousel.viewProject')}
                  </a>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-light"
                    >
                      {t('home.carousel.viewCode')}
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      {/* Controles prev/next */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#projectsCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">{t('home.carousel.prev')}</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#projectsCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">{t('home.carousel.next')}</span>
      </button>
    </div>
  )
}
