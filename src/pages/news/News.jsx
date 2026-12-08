// News.jsx — novedades y logros del momento 📰
import { useTranslation } from 'react-i18next'

// 📝 TUS NOVEDADES: una por objeto. Para agregar una, copiá un bloque y cambiá los datos.
// 📅 date: usá siempre el formato AAAA-MM-DD (ej. 2026-11-07) para que el orden funcione.
// 🏷️ tag: el id de la categoría que aparece en la etiqueta ('achievement', 'project', 'idea'...),
//     se traduce con t(`news.tags.${tag}`). Si agregás una categoría nueva, sumala también
//     a "news.tags" en ambos JSON.
// 🔗 link: opcional. Si no hay link, la tarjeta simplemente no muestra el botón.
const NEWS = [
  {
    date: '2026-11-29',
    emoji: '🚀',
    tag: 'project',
    title: 'Modernizing this portfolio',
    text: 'Migrated deployment to GitHub Actions and keep shipping improvements: dark mode, i18n (EN/ES), and more.',
  },
  {
    date: '2026-12-07',
    emoji: '💡',
    tag: 'idea',
    title: 'Improving game section',
    text: 'Enhancing playground, adding more cool games, improving UX',
  },
  {
    date: '2026-12-08',
    emoji: '🔨',
    tag: 'program',
    title: 'Participating in VDP Program',
    text: 'Gaining real experience in https://vdp.decathlon.net/p/Policy',
  },
  {
    date: '2026-12-05',
    emoji: '📚',
    tag: 'study',
    title: 'Learning OAuth Grand Types in PortSwigger',
    text: 'Adding habilities in https://portswigger.net/web-security/oauth/grant-types',
  },
]

// 🔽 Ordenamos de la más nueva a la más vieja, UNA sola vez, afuera del componente.
// [...NEWS] hace una copia para no modificar el array original.
// localeCompare compara textos; como las fechas son AAAA-MM-DD, el orden alfabético = cronológico.
const sortedNews = [...NEWS].sort((a, b) => b.date.localeCompare(a.date))

export const News = () => {
  const { t } = useTranslation()

  return (
    <section className="container py-3">
      <h2 className="text-center mb-4">{t('news.title')}</h2>

      {/* 🧱 Grilla de Bootstrap: 1 columna en celular, 2 en pantallas medianas y grandes */}
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {sortedNews.map(({ date, emoji, tag, title, text, link }) => (
          // key único: combinamos fecha y título por si dos novedades comparten día
          <div className="col" key={`${date}-${title}`}>
            <article className="card text-bg-dark border-secondary h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge text-bg-info">
                    {emoji} {t(`news.tags.${tag}`)}
                  </span>
                  <small className="text-secondary">{date}</small>
                </div>
                <h3 className="h5 card-title">{title}</h3>
                <p className="card-text">{text}</p>

                {/* ✅ Solo se dibuja el botón si la novedad tiene link */}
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
