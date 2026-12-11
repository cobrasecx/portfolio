import { useTranslation } from 'react-i18next'
import '../../styles/Certifications.css'

const CERTIFICATIONS = [
  {
    id: 'cybersecurity',
    items: [
      {
        title: 'Linux Fundamentals',
        issuer: 'HTB Academy',
        date: '2023-07-22',
        url: 'https://academy.hackthebox.com/achievement/845032/18',
        image: 'img/certs/htb-academy.svg',
      },
      {
        title: 'Using Metasploit Framework',
        issuer: 'HTB Academy',
        date: '2023-08-15',
        url: 'https://academy.hackthebox.com/achievement/845032/39',
        image: 'img/certs/htb-academy.svg',
      },
      {
        title: 'Introduction to Web Applications',
        issuer: 'HTB Academy',
        date: '2023-09-10',
        url: 'https://academy.hackthebox.com/achievement/845032/75',
        image: 'img/certs/htb-academy.svg',
      },
      {
        title: 'Introduction to Networking',
        issuer: 'HTB Academy',
        date: '2023-10-05',
        url: 'https://academy.hackthebox.com/achievement/845032/34',
        image: 'img/certs/htb-academy.svg',
      },
    ],
  },
  {
    id: 'webDev',
    items: [
      {
        title: 'Frontend Development Libraries',
        issuer: 'freeCodeCamp',
        date: '2023-11-20',
        url: 'https://www.freecodecamp.org/certification/betoayza/front-end-development-libraries',
        image: 'img/certs/freecodecamp.svg',
      },
    ],
  },
]

// 🖼️ VISTA: recorre los datos y dibuja una sección por categoría.
export const Certifications = () => {
  const { t } = useTranslation()

  return (
    <div className="container section-spacing">
      <h1 className="text-center mb-5">{t('certifications.title')}</h1>

      {CERTIFICATIONS.map(({ id, items }) => (
        <section key={id} className="mb-5">
          <h3 className="text-center mb-4">
            {t(`certifications.categories.${id}`)}
          </h3>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {items.map(({ title, issuer, date, url, image }) => (
              <div key={url} className="col">
                <article className="card h-100 cert-card">
                  <img
                    src={`${import.meta.env.BASE_URL}${image}`}
                    alt={`${issuer} logo`}
                    className="card-img-top cert-card__logo"
                    loading="lazy"
                  />
                  <div className="card-body d-flex flex-column">
                    <h4 className="card-title h5">{title}</h4>
                    <p className="card-text small mb-1">
                      <strong>{issuer}</strong>
                    </p>
                    <p className="card-text small text-muted mb-3">{date}</p>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-secondary mt-auto"
                    >
                      <i
                        className="bi bi-box-arrow-up-right me-1"
                        aria-hidden="true"
                      ></i>
                      {t('certifications.view')}
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
