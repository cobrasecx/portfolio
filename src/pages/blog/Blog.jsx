// Blog.jsx — sección de artículos/pensamientos personales 📝
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { sortedBlogPosts } from '../../data/blogPosts'
import { BLOG_POSTS_ES } from '../../data/blogPosts.es'
import '../../styles/Blog.css'

export const Blog = () => {
  const { t, i18n } = useTranslation()
  const posts =
    i18n.language === 'es'
      ? [...BLOG_POSTS_ES].sort((a, b) => b.date.localeCompare(a.date))
      : sortedBlogPosts

  return (
    <div className="container section-spacing">
      <h1 className="text-center">{t('blog.title')}</h1>
      <p className="text-center">{t('blog.intro')}</p>

      <div className="d-grid gap-4 blog__list">
        {posts.map(({ id, date, author, image, imageAlt, title, excerpt }) => (
          <article key={id} className="blog__card">
            <img
              src={`${import.meta.env.BASE_URL}${image}`}
              alt={imageAlt}
              className="blog__image"
            />
            <div className="blog__body">
              <p className="blog__meta">
                {date} · {t('blog.by')} {author}
              </p>
              <h2 className="blog__title">{title}</h2>
              <p className="blog__excerpt">{excerpt}</p>
              <Link
                to={`/blog/${id}`}
                className="btn btn-sm btn-outline-secondary"
              >
                {t('blog.readMore')}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
