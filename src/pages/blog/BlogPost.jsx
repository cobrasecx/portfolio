import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BLOG_POSTS } from '../../data/blogPosts'
import { BLOG_POSTS_ES } from '../../data/blogPosts.es'
import '../../styles/Blog.css'

export const BlogPost = () => {
  const { slug } = useParams() // 🔑 toma el ":slug" de la URL, ej. /blog/why-your-business-needs-a-website
  const { t, i18n } = useTranslation()
  const isSpanish = i18n.language === 'es'
  const posts = isSpanish ? BLOG_POSTS_ES : BLOG_POSTS
  const post = posts.find((p) => p.id === slug)

  // 🛡️ si alguien escribe una URL de un post que no existe, mostramos un aviso en vez de romper
  if (!post) {
    return (
      <div className="container section-spacing text-center">
        <p>{t('blog.notFound')}</p>
        <Link to="/blog">{t('blog.back')}</Link>
      </div>
    )
  }

  const { date, author, image, imageAlt, title, content } = post

  return (
    <article className="container section-spacing">
      <Link to="/blog" className="blog-post__back d-inline-block mb-3">
        {t('blog.back')}
      </Link>
      <div className="blog__card">
        <img
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={imageAlt}
          className="blog__image"
        />
        <div className="blog__body">
          <p className="blog__meta">
            {date} · {t('blog.by')} {author}
          </p>
          <h1 className="blog__title">{title}</h1>
          {/* 🔁 un <p> por cada párrafo del array "content" */}
          {content.map((paragraph, i) => (
            <p key={i} className="blog-post__paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  )
}
