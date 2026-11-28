import { useTranslation } from 'react-i18next'

// 📦 DATOS: separados de la vista.
// Para sumar un logro nuevo solo tocás este array, sin tocar el JSX.
const CERTIFICATIONS = [
  {
    id: 'cybersecurity',
    items: [
      {
        title: 'Linux Fundamentals',
        url: 'https://academy.hackthebox.com/achievement/845032/18',
      },
      {
        title: 'Using Metasploit Framework',
        url: 'https://academy.hackthebox.com/achievement/845032/39',
      },
      {
        title: 'Introduction to Web Applications',
        url: 'https://academy.hackthebox.com/achievement/845032/75',
      },
      {
        title: 'Introduction to Networking',
        url: 'https://academy.hackthebox.com/achievement/845032/34',
      },
    ],
  },
  {
    id: 'webDev',
    items: [
      {
        title: 'Frontend Development Libraries',
        url: 'https://www.freecodecamp.org/certification/betoayza/front-end-development-libraries',
      },
    ],
  },
]

// 🖼️ VISTA: recorre los datos y dibuja una sección por categoría.
export const Certifications = () => {
  const { t } = useTranslation()

  return (
    <div className="text-center container section-spacing">
      <h1>{t('certifications.title')}</h1>
      <div className="bg-dark d-inline-block p-2 rounded border border-3 border-success">
        {/* 🔁 Primer .map(): una <section> por categoría.
            `key` ayuda a React a identificar cada elemento de la lista. */}
        {CERTIFICATIONS.map(({ id, items }) => (
          <section key={id}>
            <h3>{t(`certifications.categories.${id}`)}</h3>
            <ul className="list-unstyled">
              {/* 🔁 Segundo .map() (anidado): un <li> por logro. */}
              {items.map(({ title, url }) => (
                <li key={url}>
                  {/* 🔐 noopener noreferrer: la pestaña nueva no puede
                      manipular esta página ni recibe el referrer. */}
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
