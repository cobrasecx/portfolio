// Home.jsx — página de inicio 🏠
import { Link } from 'react-router-dom' // 👈 Link: navega entre rutas sin recargar la página
import { useTranslation } from 'react-i18next'
import '../../styles/Home.css' // 🎨 los estilos salen del JSX y viven en su propio archivo
import { ProjectsCarousel } from '../../components/container/ProjectsCarousel'

export const Home = () => {
  const { t } = useTranslation()

  return (
    <main className="home">
      <header className="home__hero text-center">
        <h1>{t('home.title')}</h1>
        <p className="h3">{t('home.subtitle')}</p>

        {/* 🎯 CTA: los dos botones de acción principal del Home */}
        <div className="home__cta d-flex justify-content-center gap-3 flex-wrap mt-4">
          {/* <a href="#proyectos">: ancla que baja a la sección de proyectos más abajo en la MISMA página */}
          <a href="#proyectos" className="btn btn-lg btn-primary">
            {t('home.cta.projects')}
          </a>
          {/* <Link to="/contact">: cambia de RUTA, por eso usa Link y no <a> */}
          <Link to="/contact" className="btn btn-lg btn-outline-light">
            {t('home.cta.contact')}
          </Link>
        </div>
      </header>

      {/* 🖼️ Placeholder de la sección de proyectos: acá va el carrousel cuando lo armes */}
      <section
        id="proyectos"
        className="home__projects section-spacing text-center"
      >
        <h2>{t('home.cta.projects')}</h2>
        <ProjectsCarousel />
      </section>
    </main>
  )
}
