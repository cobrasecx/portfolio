// News.jsx — novedades y logros del momento 📰
import { useTranslation } from 'react-i18next'
import { sortedNews } from '../../data/news'
import { NEWS_ES } from '../../data/news.es'

export const News = () => {
  const { t, i18n } = useTranslation()
  const isSpanish = i18n.language === 'es'

  // Si el idioma es español, usar las noticias traducidas; si no, las originales
  const news = isSpanish
    ? [...NEWS_ES].sort((a, b) => b.date.localeCompare(a.date))
    : sortedNews

  return (
    <section className="container py-3">
      <h2 className="text-center mb-4">{t('news.title')}</h2>

      <div className="row row-cols-1 row-cols-md-2 g-3">
        {news.map(({ date, emoji, tag, title, text, link }) => (
          <div className="col" key={`${date}-${title}`}>
            <article className="card border-secondary h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge text-bg-info">
                    {emoji} {t(`news.tags.${tag}`)}
                  </span>
                  <small className="text-secondary">{date}</small>
                </div>
                <h3 className="h5 card-title">{title}</h3>
                <p className="card-text">{text}</p>

                {link && (
                  <a
                    href={link}
                    className="btn btn-sm btn-outline-info"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('news.view')}
                    <i
                      className="bi bi-box-arrow-up-right ms-2"
                      aria-hidden="true"
                    ></i>
                  </a>
                )}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
