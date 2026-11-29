// Blog.jsx — sección de artículos/pensamientos personales 📝
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { sortedBlogPosts } from '../../data/blogPosts'
import '../../styles/Blog.css'

// 📦 TUS ARTÍCULOS: contenido real (título y texto en inglés, sin traducir),
// mismo criterio que ya usás en News y WriteUps.
// 📅 date: ajustable a mano, igual que en WriteUps/News.
// ✍️ author: queda en el array por si en el futuro sumás coautores o invitados.
const BLOG_POSTS = [
  {
    id: 'why-your-business-needs-a-website',
    date: '2026-11-29',
    author: 'betoayza',
    image: 'img/blog/why-your-business-needs-a-website.svg',
    imageAlt: 'Why your business needs its own website',
    title: 'Why your business needs its own website',
    excerpt:
      'Relying only on social media for your business is risky: an algorithm change, a banned account or a platform shutdown can wipe out your presence overnight. A website you own gives you control, credibility and a direct channel to your customers.',
  },
]

// 🔽 Del más nuevo al más viejo, mismo patrón que News y WriteUps
const sortedPosts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date))

export const Blog = () => {
  const { t } = useTranslation()

  return (
    <div className="container section-spacing">
      <h1 className="text-center">{t('blog.title')}</h1>
      <p className="text-center">{t('blog.intro')}</p>

      {/* 🔲 d-grid + gap: una tarjeta debajo de otra, con espacio parejo entre ellas */}
      <div className="d-grid gap-4 blog__list">
        {sortedPosts.map(
          ({ id, date, author, image, imageAlt, title, excerpt }) => (
            <article key={id} className="blog__card">
              <img
                src={`${import.meta.env.BASE_URL}${image}`}
                alt={imageAlt}
                className="blog__image"
              />
              <div className="blog__body">
                {/* 📅 ✍️ fecha y autor juntos, en una sola línea discreta */}
                <p className="blog__meta">
                  {date} · {t('blog.by')} {author}
                </p>
                <h2 className="blog__title">{title}</h2>
                <p className="blog__excerpt">{excerpt}</p>
                {/* 🔗 Link interno (no <a>) porque va a otra ruta de la misma app */}
                <Link
                  to={`/blog/${id}`}
                  className="btn btn-sm btn-outline-light"
                >
                  {t('blog.readMore')}
                </Link>
              </div>
            </article>
          ),
        )}
      </div>
    </div>
  )
}
