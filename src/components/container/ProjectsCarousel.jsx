// ProjectsCarousel.jsx — carrousel propio en React puro (sin el JS de Bootstrap),
// para integrarse mejor con el resto de la app y mostrar manejo real de estado.
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PROJECTS } from '../../data/projects'
import '../../styles/ProjectsCarousel.css'

export const ProjectsCarousel = () => {
  const { t } = useTranslation()
  // 🔢 index: qué proyecto del array se muestra ahora. Arranca en el primero (0).
  const [index, setIndex] = useState(0)

  // ⬅️ Resta 1, y si queda negativo, "da la vuelta" al último (PROJECTS.length - 1)
  const goPrev = () =>
    setIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1))

  // ➡️ Suma 1, y si pasa del final, "da la vuelta" al primero (0)
  // El operador % (módulo) hace ese "dar la vuelta" en una sola línea
  const goNext = () => setIndex((prev) => (prev + 1) % PROJECTS.length)

  const project = PROJECTS[index]

  return (
    <div className="carousel__wrapper">
      <button
        onClick={goPrev}
        className="carousel__arrow carousel__arrow--prev"
        aria-label={t('home.carousel.prev')}
      >
        <i className="bi bi-chevron-left" aria-hidden="true"></i>
      </button>

      <article className="carousel__card">
        <img
          src={project.image}
          alt={project.name}
          className="carousel__image"
        />
        <h3 className="carousel__title">{project.name}</h3>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-outline-light"
        >
          {t('home.carousel.viewProject')}
        </a>
      </article>

      <button
        onClick={goNext}
        className="carousel__arrow carousel__arrow--next"
        aria-label={t('home.carousel.next')}
      >
        <i className="bi bi-chevron-right" aria-hidden="true"></i>
      </button>

      {/* 🔘 Puntitos indicadores: uno por proyecto, el actual resaltado */}
      <div className="carousel__dots">
        {PROJECTS.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => setIndex(i)}
            className={`carousel__dot ${i === index ? 'carousel__dot--active' : ''}`}
            aria-label={`${t('home.carousel.goTo')} ${p.name}`}
          />
        ))}
      </div>
    </div>
  )
}
