import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { ALL_PROJECTS } from '../../data/projects'
import '../../styles/Projects.css'

export const Projects = () => {
  const { t } = useTranslation()
  const [activeTech, setActiveTech] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Extrae todas las tecnologías únicas para los botones de filtro
  const allTechs = useMemo(() => {
    const set = new Set()
    ALL_PROJECTS.forEach((p) => p.tech.forEach((t) => set.add(t)))
    return ['all', ...Array.from(set).sort()]
  }, [])

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    return ALL_PROJECTS.filter((p) => {
      // 1) Filtro por tecnología
      const matchesTech = activeTech === 'all' || p.tech.includes(activeTech)
      if (!matchesTech) return false

      // 2) Si no hay texto, pasa
      if (!term) return true

      // 3) Filtro por texto: busca en título, descripción y techs
      const haystack =
        `${p.title} ${p.description} ${p.tech.join(' ')}`.toLowerCase()
      return haystack.includes(term)
    })
  }, [activeTech, searchTerm])

  return (
    <div className="container section-spacing">
      <h1 className="text-center">{t('projects.title')}</h1>
      <p className="text-center">{t('projects.intro')}</p>

      {/* Barra de búsqueda */}
      <div className="d-flex justify-content-center mb-3">
        <input
          type="search"
          className="form-control projects__search"
          placeholder={t('projects.searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label={t('projects.searchLabel')}
        />
      </div>

      {/* Filtros */}
      <div className="d-flex flex-wrap justify-content-center gap-2 my-4">
        {allTechs.map((tech) => (
          <button
            key={tech}
            className={`btn btn-sm ${activeTech === tech ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setActiveTech(tech)}
          >
            {tech === 'all' ? t('projects.all') : tech}
          </button>
        ))}
      </div>
      {/* Contador de resultados */}
      <p className="text-center text-muted small">
        {t('projects.showing', {
          count: filtered.length,
          total: ALL_PROJECTS.length,
        })}
      </p>

      {/* Grid de proyectos */}
      <div className="row g-4">
        {filtered.map((project) => (
          <div key={project.id} className="col-12 col-md-6 col-lg-4">
            <article className="card h-100 projects__card">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="card-img-top projects__image"
                  loading="lazy"
                />
              )}
              <div className="card-body d-flex flex-column">
                <h3 className="card-title h5">{project.title}</h3>
                <p className="card-text small flex-grow-1">
                  {project.description}
                </p>
                <div className="d-flex flex-wrap gap-1 mb-2">
                  {project.tech.map((t) => (
                    <span key={t} className="badge text-bg-secondary small">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="d-flex gap-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    {/*t('home.carousel.viewProject')*/}
                    <i className="bi bi-box-arrow-right"></i>
                  </a>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-secondary projects__code-btn"
                    >
                      {/*t('home.carousel.viewCode')*/}
                      <i className="bi bi-code-square"></i>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  )
}
